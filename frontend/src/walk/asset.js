// model_T2@358ee06. A different GLB may put the collision mesh or gates in the wrong place.
const SIZE = 50_579_724
const SHA256 = '1101946b02316d03cc19b3260d2fecda88099163beb3b6777d2b172f00829fc4'
const MODEL = '/api/v2/walk/model.glb'

// Bound both HTTP and decompressed data before handing any bytes to Three.js.
async function readModel(stream, progress) {
  const reader = stream.getReader()
  const bytes = new Uint8Array(SIZE)
  let offset = 0
  try {
    while (true) {
      const {value, done} = await reader.read()
      if (done) break
      bytes.set(value, offset) // Throws if the next chunk exceeds the pinned size.
      offset += value.length
      progress(Math.floor(100 * offset / SIZE))
    }
    if (offset !== SIZE) throw Error('Incomplete model')
    return bytes.buffer
  } finally {
    reader.cancel().catch(() => {})
  }
}

async function localModel(file, progress) {
  if (file.size === SIZE) return file.arrayBuffer()
  if (!/\.html$/i.test(file.name) || file.size > 16 * 1024 * 1024) throw Error('Unexpected file')
  // Read only the original bundle.cjs data block. Never render or execute the supplied HTML.
  const html = await file.text()
  const tag = '<script id="data" type="application/octet-stream">'
  const start = html.indexOf(tag)
  const end = html.indexOf('</script>', start + tag.length)
  if (start < 0 || end < 0) throw Error('Missing model')
  const packed = atob(html.slice(start + tag.length, end))
  const bytes = new Uint8Array(packed.length)
  for (let i = 0; i < bytes.length; i++) bytes[i] = packed.charCodeAt(i)
  return readModel(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')), progress)
}

export async function loadModel(node) {
  const status = document.createElement('span')
  status.setAttribute('role', 'status')
  const open = document.createElement('button')
  open.type = 'button'
  open.className = 'primary'
  open.textContent = '打开本地模型'
  const retry = document.createElement('button')
  retry.type = 'button'
  retry.textContent = '重新加载'
  retry.style.marginLeft = '8px'
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.glb,.html'
  input.hidden = true
  const hint = document.createElement('small')
  hint.textContent = '可选 T2-interior.glb 或 GateMate-T2-Walk.html，文件仅在本机读取。'
  status.style.cssText = 'display:block;margin:0 0 16px;color:white'
  node.style.cssText = 'width:min(92vw,480px);font-size:14px;letter-spacing:.03em'
  node.replaceChildren(status, open, retry, input, hint)

  let current
  return new Promise(resolve => {
    async function begin(file) {
      current?.abort()
      const controller = current = new AbortController()
      const {signal} = controller
      retry.hidden = true
      const label = file ? '正在读取本地模型' : '正在加载白云机场 T2'
      status.textContent = label + '…'
      let percent = -1
      function progress(value) {
        if (!signal.aborted && value !== percent) {
          percent = value
          status.textContent = label + '　' + value + '%'
        }
      }
      try {
        let raw, etag
        if (file) {
          raw = await localModel(file, progress)
        } else {
          const response = await fetch(MODEL, {signal})
          if (!response.ok) throw Error('Model unavailable')
          etag = response.headers.get('ETag')
          raw = await readModel(response.body, progress)
        }
        if (signal.aborted) return
        if (crypto.subtle) {
          const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', raw))
          const hex = Array.from(digest, b => b.toString(16).padStart(2, '0')).join('')
          if (hex !== SHA256) throw Error('Model mismatch')
        } else if (etag !== '"' + SHA256 + '"') {
          // Plain HTTP LAN previews can use the server-verified model only.
          throw Error('Secure context required')
        }
        if (signal.aborted) return
        node.textContent = '正在准备出发大厅…'
        resolve(raw)
      } catch {
        if (signal.aborted) return
        retry.hidden = false
        status.textContent = !file ? '暂时无法加载 T2，可打开本地模型或重试。'
          : !crypto.subtle ? '请通过 localhost 或 HTTPS 打开页面以校验本地文件。'
          : '无法校验文件，请选择原版 T2 模型。'
      }
    }
    open.onclick = () => input.click()
    input.onchange = () => {
      const file = input.files[0]
      input.value = ''
      if (file) begin(file)
    }
    retry.onclick = () => begin()
    begin()
  })
}
