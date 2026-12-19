"""Create the offline WebView APK from a built Yuntu project. No network or Expo account required."""
import argparse
from hashlib import sha256
import json
import os
from pathlib import Path
import secrets
import shutil
import subprocess
import tempfile
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED

HERE = Path(__file__).resolve().parent
ECJ_HASH = '05cc22a24e7982970f63a405fc6c820bc80b806f27f3c5a6236fc475f8f7152b'


def run(*args, env=None):
    subprocess.run([str(x) for x in args], check=True, env=env)


def build(args, temp):
    tools = args.tools.resolve()
    android = args.platform.resolve() / 'android.jar'
    bundle = args.project / 'mobile' / 'bundle'
    model = args.project / 'frontend/public/app/t2.glb.gz'
    html = json.loads((bundle / 'phone.json').read_text('utf-8'))['html']
    if '<head>' not in html or 'yuntuTab' not in html or 'yuntuModelPart' not in html:
        raise SystemExit('Rebuild mobile/bundle/phone.json with pnpm build:mobile in frontend first.')
    html = html.replace('<head>', '<head><script>window.yuntuOffline=true;</script>', 1)

    res = temp / 'res'
    (res / 'drawable').mkdir(parents=True)
    shutil.copyfile(args.project / 'mobile' / 'icon.png', res / 'drawable/icon.png')
    resources = temp / 'res.zip'
    unsigned = temp / 'base.apk'
    run(tools / 'aapt2', 'compile', '--dir', res, '-o', resources)
    run(tools / 'aapt2', 'link', '-o', unsigned, '-I', android,
        '--manifest', HERE / 'AndroidManifest.xml', resources)

    classes = temp / 'classes'
    classes.mkdir()
    if args.ecj:
        if sha256(args.ecj.read_bytes()).hexdigest() != ECJ_HASH:
            raise SystemExit('Expected Eclipse Compiler for Java 3.40.0. See README.md.')
        compiler = ['java', '-jar', args.ecj, '-nowarn']
    else:
        compiler = ['javac']
    run(*compiler, '-source', '8', '-target', '8', '-encoding', 'UTF-8',
        '-bootclasspath', str(android) + os.pathsep + str(tools / 'core-lambda-stubs.jar'), '-d', classes, HERE / 'MainActivity.java')
    jar = temp / 'app.jar'
    with ZipFile(jar, 'w') as out:
        for item in classes.rglob('*.class'):
            out.write(item, item.relative_to(classes))
    run(tools / 'd8', '--release', '--lib', android, '--min-api', '26',
        '--output', temp, jar)
    with ZipFile(unsigned, 'a') as out:
        out.write(temp / 'classes.dex', 'classes.dex', ZIP_STORED)
        out.writestr('assets/phone.html', html, ZIP_DEFLATED)
        out.write(model, 'assets/t2.glb.gz', ZIP_STORED)
        out.write(bundle / 'three.LICENSE.txt', 'assets/three.LICENSE.txt', ZIP_DEFLATED)

    aligned = temp / 'aligned.apk'
    run(tools / 'zipalign', '-f', '4', unsigned, aligned)
    # This trial signature exists only for this build. Never read or reuse a personal signing key.
    store = temp / 'trial.p12'
    env = dict(os.environ, YUNTU_BUILD_PASSWORD=secrets.token_hex(24))
    run('keytool', '-genkeypair', '-keystore', store, '-storetype', 'PKCS12',
        '-storepass:env', 'YUNTU_BUILD_PASSWORD', '-alias', 'trial',
        '-keyalg', 'RSA', '-keysize', '2048', '-validity', '3650',
        '-dname', 'CN=Yuntu Offline Local Trial', env=env)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    run(tools / 'apksigner', 'sign', '--ks', store, '--ks-pass', 'env:YUNTU_BUILD_PASSWORD',
        '--v4-signing-enabled', 'false', '--out', args.out, aligned, env=env)
    print('Offline trial APK:', args.out.resolve())


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project', type=Path, required=True, help='Yuntu repository root')
    parser.add_argument('--platform', type=Path, required=True, help='Platform folder containing Android 35 android.jar')
    parser.add_argument('--tools', type=Path, required=True, help='Android 35 build-tools folder')
    parser.add_argument('--out', type=Path, required=True, help='Destination APK filename')
    parser.add_argument('--ecj', type=Path, help='Optional ECJ jar, replaces javac')
    with tempfile.TemporaryDirectory(prefix='yuntu-offline-') as tmp:
        build(parser.parse_args(), Path(tmp))
