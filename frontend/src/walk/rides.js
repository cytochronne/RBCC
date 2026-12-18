// Transient, camera-scale effects. The supplied model, walk polygons, and door
// locations are immutable. Remove the effect and release its buffers on arrival.
import * as T from 'three'

const pi = Math.PI
const clamp = (n) => Math.max(0, Math.min(1, n))
const mix = (a, b, t) => a + (b - a) * t
const turn = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t
function smooth(t, a, b) {
  const f = clamp((t - a) / (b - a))
  return f * f * (3 - 2 * f)
}

function effect(scene) {
  const root = new T.Group(),
    box = new T.BoxGeometry(),
    materials = new Map()
  root.name = 'T2 • ride'
  root.visible = false
  scene.add(root)
  function material(color) {
    if (!materials.has(color)) {
      const params = color.isTexture ? { map: color } : { color }
      materials.set(color, new T.MeshBasicMaterial(params))
    }
    return materials.get(color)
  }
  function block(color, x, y, z, w, h, d, parent = root) {
    const part = new T.Mesh(box, material(color))
    part.scale.set(w, h, d)
    part.position.set(x, y, z)
    parent.add(part)
    return part
  }
  function repeat(color, count, w, h, d, offset) {
    const parts = new T.InstancedMesh(box, material(color), count)
    const m = new T.Matrix4()
    for (let i = 0; i < count; i++) parts.setMatrixAt(i, m.makeScale(w, h, d).setPosition(...offset(i)))
    root.add(parts)
    return parts
  }
  function dispose() {
    root.removeFromParent()
    root.traverse((m) => {
      if (m.isInstancedMesh) m.dispose()
    })
    box.dispose()
    for (const m of materials.values()) {
      m.map?.dispose()
      m.dispose()
    }
  }
  return { root, block, repeat, dispose }
}

function surface(paint, w = 768, h = 192) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  paint(ctx, w, h)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}

function brushed(ctx, w, h) {
  const metal = ctx.createLinearGradient(0, 0, w, 0)
  const shades = ['#687786', '#8f9caa', '#ccd2d3', '#8797a4', '#657481', '#98a1aa', '#667684']
  shades.forEach((c, i) => metal.addColorStop(i / (shades.length - 1), c))
  ctx.fillStyle = metal
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#1a252f14'
  for (let i = 0; i < h; i += 3) ctx.fillRect(0, i, w, 1)
  const edge = ctx.createLinearGradient(0, 0, 0, h)
  edge.addColorStop(0, '#ffffff55')
  edge.addColorStop(0.25, '#ffffff00')
  edge.addColorStop(1, '#122238a0')
  ctx.fillStyle = edge
  ctx.fillRect(0, 0, w, h)
}

const labels = ['', '到达大厅', '候机与中转', '出发大厅', '餐饮与候机']
function indicator(floor, direction) {
  return surface((c, w, h) => {
    c.fillStyle = '#101a27'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#ffe08a'
    c.font = 'bold 109px sans-serif'
    c.fillText(direction + ' ' + floor + 'F', 36, 137)
    c.fillStyle = 'white'
    c.font = '600 54px sans-serif'
    c.fillText(labels[floor], 357, 98)
    c.font = '500 27px sans-serif'
    c.fillStyle = '#acc4da'
    c.fillText('CAN    /    TERMINAL 2', 357, 144)
  })
}

// The lift is modelled as a sealed facade. Close a temporary cabin around the
// landing, change decks while the doors are closed, then reveal the actual hall.
function lift(fx, ride, setPose, land) {
  const { root, block } = fx
  const {
    from,
    to_floor: to,
    exit_xy: [x, z],
  } = ride
  const metal = surface(brushed, 384, 768),
    dark = '#1a2837',
    gold = '#fff1bc'
  root.rotation.y = pi
  const doors = []
  for (const side of [-1, 1]) {
    const group = new T.Group()
    root.add(group)
    block(metal, 0, 1.16, 0, 1.11, 2.32, 0.049, group)
    block(dark, -side * 0.545, 1.16, 0.026, 0.025, 2.32, 0.012, group)
    doors.push({ side, group })
    block(metal, side * 1.65, 1.5, -2.01, 1.05, 3, 0.105)
    block(dark, side * 1.123, 1.17, -1.96, 0.038, 2.37, 0.14)
    block(gold, side * 1.16, 1.22, -1.944, 0.025, 2.2, 0.025)
    block(metal, side * 2.09, 1.5, -0.36, 0.08, 3, 3.4)
    block(dark, side * 2.04, 0.79, -0.36, 0.04, 0.07, 3.4)
    block(gold, side * 2.04, 2.82, -0.36, 0.04, 0.04, 3.4)
    block('#d0d8df', side * 1.98, 0.865, -0.36, 0.068, 0.07, 3.4)
    block(dark, side * 1.82, 1.51, -1.95, 0.021, 3, 0.018)
  }
  block(metal, 0, 2.65, -1.99, 2.26, 0.67, 0.08)
  block(dark, 0, 2.325, -1.93, 2.26, 0.025, 0.06)
  block('#c8ccd2', 0, 2.975, 0, 4.25, 0.08, 4.2)
  block('#fff7da', 0, 2.924, -0.59, 2.92, 0.025, 1.31)
  block('#495565', 0, 0.015, -0.36, 4.18, 0.03, 3.4)
  block(gold, 0, 0.039, -1.93, 2.22, 0.01, 0.038)
  block(dark, 1.476, 1.335, -1.931, 0.295, 0.8, 0.048)
  for (let i = 0; i < 4; i++)
    block(i === 4 - to ? gold : '#718290', 1.476, 1.58 - 0.156 * i, -1.903, 0.109, 0.061, 0.01)
  const screens = [from.floor, to].map((k) =>
    block(indicator(k, to > from.floor ? '↑' : '↓'), 0, 2.595, -1.925, 1.63, 0.412, 0.038),
  )
  return (t, ui) => {
    const travel = smooth(t, 0.34, 0.7)
    const open = 1 - smooth(t, 0.14, 0.34) + smooth(t, 0.71, 0.91)
    ui.shade.style.opacity = smooth(t, 0, 0.09) - smooth(t, 0.1, 0.18)
    if (t < 0.09) return
    if (t >= 0.67) land()
    screens[0].visible = t < 0.56
    screens[1].visible = t >= 0.56
    root.visible = true
    root.position.set(x, 0, z - 2.4 * smooth(t, 0.83, 1))
    doors.forEach(({ side, group }) => group.position.set(side * (0.555 + open * 1.09), 0, -2.055))
    setPose({
      x,
      y: z,
      yaw: pi,
      pitch: 0.09 - 0.1 * smooth(t, 0.65, 0.95),
      eye: 1.66 - 0.035 * Math.sin(travel * 2 * pi) * Math.sign(to - from.floor),
    })
    ui.status.textContent =
      t < 0.34
        ? '正在关门'
        : t < 0.71
          ? (to > from.floor ? '上行' : '下行') + '　·　即将到达 ' + to + 'F'
          : to + 'F　·　开门，请出梯'
  }
}

// A self-contained ride vignette; the current GLB has no physical escalator
// shafts. Its endpoints remain the two existing, paired elevator landings.
function escalator(fx, ride, setPose, land) {
  const { root, block, repeat } = fx
  const {
    from,
    to_floor: to,
    exit_xy: [x, z],
  } = ride
  const sign = Math.sign(to - from.floor)
  const run = 12.8,
    rise = sign * 6.4,
    steps = 32
  const angle = Math.atan2(rise, run),
    length = Math.hypot(run, rise)
  const steel = '#738496',
    gold = '#ffde74',
    white = '#fff6e4'
  // Isolate the temporary shot above the model so no unrelated mesh cuts it.
  const level = 60
  root.position.set(x, level, z)
  root.rotation.y = pi
  const rails = (color, side, width, height, thickness) => {
    const b = block(color, side, height + rise / 2, -run / 2, width, thickness, length + 0.04)
    b.rotation.x = angle
  }
  const stairs = new T.Group()
  root.add(stairs)
  const tread = surface(
    (c, w, h) => {
      c.fillStyle = '#192633'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#394853'
      for (let i = 0; i < w; i += 8) c.fillRect(i, 0, 3, h)
    },
    512,
    16,
  )
  const steelPanel = surface(
    (c, w, h) => {
      const light = c.createLinearGradient(0, 0, 0, h)
      light.addColorStop(0, '#536374')
      light.addColorStop(0.22, '#d9e5ee')
      light.addColorStop(0.5, '#8b9fac')
      light.addColorStop(0.8, '#30455a')
      light.addColorStop(1, '#0b1421')
      c.fillStyle = light
      c.fillRect(0, 0, w, h)
    },
    16,
    256,
  )
  const treads = repeat(tread, steps, 1.2, 0.22, 0.396, (i) => [
    0,
    (rise * i) / steps - 0.11,
    (-(i + 0.5) * run) / steps,
  ])
  const edges = repeat(gold, steps, 1.2, 0.022, 0.04, (i) => [
    0,
    (rise * i) / steps + 0.004,
    (-(i + (sign > 0 ? 0.04 : 0.96)) * run) / steps,
  ])
  stairs.add(treads, edges)
  for (const side of [-1, 1]) {
    rails('#677c89', side * 0.66, 0.125, -0.045, 0.42)
    rails('#bad6dc', side * 0.659, 0.086, 0.343, 0.46)
    rails('#537180', side * 0.659, 0.086, 0.694, 0.265)
    rails(white, side * 0.655, 0.098, 0.85, 0.028)
    rails('#192530', side * 0.658, 0.132, 0.916, 0.084)
    rails(steelPanel, side * 2.16, 0.2, 1.52, 5.29)
    rails('#edf3f8', side * 2.041, 0.08, 2.77, 0.056)
    rails('#455d74', side * 2.041, 0.08, 1.18, 0.02)
    repeat('#4f6878', 15, 0.034, 7, 0.036, (i) => [side * 2.04, 1.67 + (rise * i) / 12, (-i * run) / 12])
    repeat('#b0c5cf', 14, 0.046, 1.12, 0.041, (i) => [side * 0.71, 0.44 + (rise * i) / 13, (-i * run) / 13])
  }
  rails('#b9c7cf', 0, 4.36, 3.32, 0.14)
  rails('#384554', 0, 4.35, -0.39, 0.24)
  repeat(white, 11, 3.88, 0.045, 0.165, (i) => [0, 3.17 + (rise * i) / 10, (-i * run) / 10])
  block('#aab8c3', 0, rise - 0.09, -run - 3.2, 5, 0.16, 6.4)
  block('#36475b', 0, rise + 2, -run - 6.1, 6, 6, 0.17)
  block('#97a4b3', 0, rise + 3.71, -run - 4, 5, 0.13, 7.8)
  block(indicator(to, sign > 0 ? '↑' : '↓'), 0, rise + 2.42, -run + 0.22, 3.04, 0.76, 0.08)
  for (const side of [-1, 1]) block(steel, side * 2.17, rise + 1, -run - 3.21, 0.28, 7, 6.43)
  return (t, ui) => {
    ui.shade.style.opacity =
      smooth(t, 0, 0.082) - smooth(t, 0.085, 0.16) + smooth(t, 0.81, 0.91) - smooth(t, 0.925, 1)
    root.visible = t >= 0.082 && t < 0.91
    if (t >= 0.91) {
      land()
      return
    }
    if (!root.visible) return
    const p = clamp((t - 0.085) / 0.81)
    const shift = (p * steps) % 1
    stairs.position.set(0, (shift * rise) / steps, (-shift * run) / steps)
    setPose({
      x,
      y: z + p * run,
      eye: level + 1.66 + p * rise,
      yaw: pi,
      pitch: angle * 0.85 - 0.16 - 0.36 * angle * smooth(p, 0.58, 1),
    })
    ui.status.textContent =
      p < 0.82 ? (sign > 0 ? '扶梯上行' : '扶梯下行') + '　·　请握好扶手' : to + 'F　·　即将到达，注意脚下'
  }
}

// Both ends of a moving walk are explicit in walk.json. The moving arrows
// follow the original tread, never an artificial straight line to the gate.
function walkway(fx, ride, setPose) {
  const { root, repeat } = fx
  const {
    from,
    exit_xy: [x, z],
  } = ride
  const sign = Math.sign(z - from.y)
  const yaw = sign === 1 ? pi : 0
  const start = z - sign * 72
  const distance = Math.abs(z - from.y)
  root.position.set(x, 0, start)
  root.rotation.y = yaw
  root.visible = true
  const markings = []
  for (const side of [-1, 1]) {
    repeat('#ffe196', 35, 0.028, 0.012, 0.96, (i) => [side * 1.23, 0.155, -(2 * i + 0.55)])
    const marks = repeat('#faecbe', 13, 0.49, 0.012, 0.054, (i) => [side * 0.186, 0.156, -5 * i])
    markings.push({ side, marks })
  }
  const transform = new T.Matrix4(),
    scale = new T.Vector3(0.49, 0.012, 0.054)
  return (t, ui) => {
    const s = smooth(t, 0, 0.09)
    const y = mix(from.y, z, t)
    const left = Math.abs(z - y)
    const offset = (t * distance * 0.38) % 5
    for (const { side, marks } of markings) {
      for (let i = 0; i < marks.count; i++) {
        transform.makeRotationY(-side * 0.62).scale(scale)
        transform.setPosition(side * 0.186, 0.156, -0.36 - 5 * i - offset)
        marks.setMatrixAt(i, transform)
      }
      marks.instanceMatrix.needsUpdate = true
    }
    setPose({
      x: mix(from.x, x, smooth(t, 0, 0.035)),
      y,
      yaw: turn(from.yaw, yaw, s),
      eye: 1.66 + 0.15 * (smooth(t, 0.012, 0.048) - smooth(t, 0.961, 1)),
      pitch: mix(from.pitch, -0.28, s) + 0.24 * smooth(t, 0.85, 1),
    })
    ui.status.textContent = (left < 6 ? '即将离开步道　·　' : '自动步道　·　') + Math.ceil(left) + ' m'
  }
}

function screening(fx, ride, setPose) {
  const {
    from,
    exit_xy: [x, z],
  } = ride
  const { root, block } = fx
  root.position.set(x, 0, -45)
  const beam = block('#59eddb', 0, 2.2, 0.39, 1.55, 0.018, 0.07)
  for (const side of [-1, 1]) block('#5ffbc4', side * 0.84, 1.2, 0.53, 0.057, 2.28, 0.053)
  return (t, ui) => {
    root.visible = t > 0.08 && t < 0.85
    beam.position.y = 2.32 - 2.22 * smooth(t, 0.08, 0.47)
    const p = smooth(t, 0.38, 1)
    setPose({
      x: mix(from.x, x, smooth(t, 0.03, 0.45)),
      y: mix(from.y, z, p),
      yaw: turn(from.yaw, 0, smooth(t, 0, 0.43)),
      pitch: mix(from.pitch, 0.018, smooth(t, 0, 0.46)),
      eye: 1.66 + 0.016 * Math.sin(p * 6 * pi),
    })
    ui.status.textContent =
      t < 0.47 ? '核对航班与登机牌' : t < 0.78 ? '核验通过　·　正在通行' : '已进入候机区'
  }
}

const actions = {
  lift: ['电梯换层', 'LIFT', 4.8, lift],
  escalator: ['扶梯换层 · 模拟体验', 'ESCALATOR', 5, escalator],
  walkway: ['自动步道', 'MOVING WALK', 18.5, walkway],
  sec: ['安检通行', 'SECURITY', 2.4, screening],
  check: ['自助值机', 'CHECK-IN', 1.6, null, '正在打印登机牌', '值机完成　·　已出票'],
  shop: ['模拟选购', 'COLLECTION', 1.6, null, '正在准备物品', '已领取　·　未发生实际扣款'],
  gate: ['登机核验', 'BOARDING', 1.6, null, '正在扫描登机牌', '核验通过　·　登机完成'],
}

function controls() {
  const layer = document.createElement('div')
  layer.id = 'ride-overlay'
  layer.hidden = true
  layer.innerHTML = `
    <div class="ride-shade"></div>
    <div class="ride-header">
      <div><span class="ride-deck"></span><b class="ride-title"></b></div>
      <small class="ride-tag"></small>
    </div>
    <button type="button" id="ride-skip">跳过动画 <span>››</span></button>
    <div class="ride-stub" aria-hidden="true">
      <div><span>GATEMATE</span><span class="ride-kind"></span></div>
      <strong class="ride-label"></strong>
      <div class="ride-item"></div>
      <div class="ride-bars"></div>
      <div class="ride-mark">✓</div>
    </div>
    <div class="ride-panel">
      <div class="ride-status" role="status"></div>
      <div class="ride-detail"></div>
      <div class="ride-meter"><i></i></div>
    </div>`
  document.body.append(layer)
  const ui = { layer, skip: layer.querySelector('#ride-skip') }
  for (const key of ['shade', 'title', 'deck', 'tag', 'kind', 'label', 'item', 'status', 'detail', 'meter']) {
    ui[key] = layer.querySelector('.ride-' + key)
  }
  return ui
}

export function createRides({ scene, pose, setPose, speed }) {
  const ui = controls()
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let ride = null
  function finish() {
    if (!ride) return
    const current = ride
    ride = null
    current.fx?.dispose()
    ui.layer.hidden = true
    document.body.classList.remove('gm-riding')
    setPose({ eye: 1.66 })
    current.onArrive()
  }
  function start(opts) {
    if (ride || !actions[opts.kind]) return false
    if (document.pointerLockElement) document.exitPointerLock()
    const [title, english, seconds, build] = actions[opts.kind]
    const from = { ...pose() },
      to = opts.to_floor
    ride = { ...opts, from, seconds, elapsed: 0 }
    const detail = opts.detail || ''
    ui.deck.textContent = from.floor + 'F' + (to && to !== from.floor ? ' → ' + to + 'F' : '')
    ui.title.textContent = title
    ui.tag.textContent = 'CAN  T2　/　' + english
    ui.kind.textContent = english
    ui.label.textContent = opts.name || title
    ui.item.textContent = detail
    const duration = opts.service_s
    const cost = duration ? (duration % 60 === 0 ? duration / 60 + ' 分钟' : duration + ' 秒') : ''
    ui.detail.textContent = [
      build ? (opts.name === title ? '' : opts.name) : detail,
      cost && '模拟用时 ' + cost,
    ]
      .filter(Boolean)
      .join('　·　')
    ui.layer.dataset.kind = opts.kind
    ui.layer.classList.toggle('ride-transaction', !build)
    ui.layer.classList.remove('ride-done')
    ui.status.textContent = title
    ui.shade.style.opacity = '0'
    ui.layer.hidden = false
    document.body.classList.add('gm-riding')
    if (build && !reduced.matches) {
      const fx = (ride.fx = effect(scene))
      const land = () => {
        if (!ride.landed) {
          ride.landed = true
          opts.onLanding?.()
        }
      }
      ride.animate = build(fx, ride, setPose, land)
    }
    update(0)
    return true
  }
  function update(dt) {
    if (!ride) return
    const rate = Math.max(1, speed() || 1)
    // Keep transaction feedback readable at high playback speeds.
    const seconds = reduced.matches ? 0.55 : Math.max(ride.animate ? 0.9 : 0.74, ride.seconds / rate)
    ride.elapsed += dt / seconds
    const t = clamp(ride.elapsed)
    if (t >= 1) {
      finish()
      return
    }
    ui.meter.firstElementChild.style.transform = 'scaleX(' + t + ')'
    if (ride.animate) ride.animate(t, ui)
    else if (!actions[ride.kind][3]) {
      const done = t >= 0.59
      ui.layer.classList.toggle('ride-done', done)
      ui.layer.style.setProperty('--scan', Math.round(100 * smooth(t, 0.05, 0.58)) + '%')
      ui.status.textContent = actions[ride.kind][done ? 5 : 4]
    }
  }
  ui.skip.onclick = finish
  return {
    start,
    update,
    get busy() {
      return !!ride
    },
    skip: finish,
  }
}
