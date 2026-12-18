import './experience.css'
import './wayfinding.css'
import './atlas.css'
import './rides.css'
import { createAtlas } from './atlas.js'
import { shopfronts } from './shopfronts.js'
import { createWayfinding } from './wayfinding.js'
import { createRides } from './rides.js'
import pois from '../../../backend/navigation/walk_pois.json'
import { shot, duration } from './tour.js'
import { life } from './life.js'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import data from '../../../backend/navigation/walk.json'
import { loadModel } from './asset.js'
import { solve, describe, showPlanner, guidanceLine, entries, missing } from './planner.js'
import { prepare } from './optics.js'
const $ = (q) => document.querySelector(q),
  el = (id) => $('#' + id),
  cv = el('view'),
  pi = Math.PI,
  { sin, cos, hypot } = Math
const keys = new Set(),
  panel = el('panel'),
  picker = el('picker'),
  cam = new T.PerspectiveCamera(68, 1, 0.065, 1000)
let actors,
  env,
  render,
  scene = new T.Scene(),
  x,
  y,
  f = 0,
  yaw,
  pitch,
  focus,
  trip = 0,
  bag = false,
  sit = false,
  light = false,
  stamp = 0,
  walk = 0,
  hide = false,
  noticeId,
  last = 0,
  playing = false
const queues = {},
  blocks = {},
  inside = {}
for (let i = 1; i <= 4; i++) {
  queues[i] = data.spots.filter((s) => s.f === i)
  blocks[i] = data.obstacles[i].map(([a, b, w, d, r]) => [a, b, w / 2 + 0.25, d / 2 + 0.25, cos(r), sin(r)])
  inside[i] = new Path2D()
  for (let p of data.maps[i])
    for (let r of p) {
      r.forEach(([a, b], j) => (j ? inside[i].lineTo(a, b) : inside[i].moveTo(a, b)))
      inside[i].closePath()
    }
}
const can = document.createElement('canvas').getContext('2d')
function valid(a, b, k = f) {
  if (!can.isPointInPath(inside[k], a, b, 'evenodd')) return false
  for (let [u, v, w, h, c, s] of blocks[k]) {
    let r = a - u,
      t = b - v
    if (Math.abs(r * c + t * s) < w && Math.abs(t * c - r * s) < h) return false
  }
  return true
}
function safe(a, b, k) {
  if (valid(a, b, k)) return [a, b]
  for (let r = 0.42; r <= 12; r += 0.42)
    for (let v = 0; v < 6.25; v += 0.35)
      if (valid(a + r * cos(v), b + r * sin(v), k)) return [a + r * cos(v), b + r * sin(v)]
}
function jump(k, a, b, d = 0, p = 0.055) {
  const pt = safe(a, b, k)
  if (!pt) {
    toast('该位置无法落脚')
    return false
  }
  if (f !== k) env.level(k)
  cancel()
  f = k
  ;[x, y] = pt
  el('notice').style.opacity = 0
  yaw = d
  pitch = p
  sit = false
  keys.clear()
  focus = null
  panel.close()
  picker.close()
  stamp = 0
  return true
}
function fit() {
  cam.aspect = innerWidth / innerHeight
  cam.updateProjectionMatrix()
  render.setPixelRatio(Math.min(1.65, devicePixelRatio, Math.sqrt(2700000 / (innerWidth * innerHeight))))
  render.setSize(innerWidth, innerHeight, false)
}
async function start() {
  render = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' })
  fit()
  const raw = await loadModel(el('progress'))
  let model = await new GLTFLoader().parseAsync(raw, '')
  env = prepare(model, scene)
  actors = life(scene)
  model = null
  arrow = guidanceLine(scene)
  paint = createWayfinding(el('target'))
  shops = shopfronts(scene, data.spots, pois)
  rides = createRides({ scene, pose: () => ({ ...pose(), eye }), setPose, speed: () => rate })
  map = createAtlas({
    picker,
    data,
    pois,
    place,
    labels,
    go,
    gateSpot,
    open,
    state: () => ({ ...pose(), gate: settings.gate, steps, route, stops: settings.stops, entry: entry.id }),
    addStop,
    chooseGate,
    chooseEntry,
    planner,
    toast,
    valid,
  })
  light = env.light()
  atEntry(entry)
  setRate(1)
  if (requested && !selected) toast('这个登机口未收录，当前按 B253 预演')
  else if (invalidStops) toast('链接中的途经店铺无效，请在路线规划里重新选择。')
  else if (initial.stops.length) replan()
  wire()
  requestAnimationFrame(update)
}
let tourStart = 0,
  before,
  eye = 1.66
function tour() {
  if (playing) {
    stopTour()
    return
  }
  if (document.pointerLockElement) document.exitPointerLock()
  panel.close()
  picker.close()
  keys.clear()
  before = sit ? [f, ...stand] : [f, x, y, yaw, pitch]
  returnGuide = !!(pending || active)
  cancel()
  playing = true
  tourStart = performance.now()
  $('.hud').style.display = 'none'
  el('cinema').style.display = 'block'
}
function stopTour() {
  if (!playing) return
  playing = false
  eye = 1.66
  cv.style.opacity = 1
  el('cinema').style.display = 'none'
  hide = false
  $('.hud').style.display = ''
  jump(...before)
  if (returnGuide) replan()
}
function seek(t) {
  const record = shot(t)
  if (!record) {
    stopTour()
    return
  }
  const [k, name, alpha, u, v, d, p, h] = record
  if (f !== k) env.level(k)
  f = k
  x = u
  y = v
  yaw = d
  pitch = p
  eye = h
  cv.style.opacity = alpha
  el('chapter').textContent = name
  el('chapter').style.opacity = alpha
  el('timeline').style.width = (100 * t) / duration + '%'
}

// Advance at the chosen playback rate, checking small substeps even at 16×.
// Only the simulated journey clock advances. The original tour stays at 1×.
function update(ms) {
  if (playing) seek(Math.max(0, (ms - tourStart) * 0.001))
  const delta = Math.max(0, (ms - last) * 0.001),
    dt = Math.min(delta, auto ? 0.45 : 0.15)
  last = ms
  // Keep the map and travel forms responsive while the 3D view is stationary.
  if ((panel.open || picker.open) && !rides.busy && !playing && ms - stamp < 480) {
    requestAnimationFrame(update)
    return
  }
  let moved = 0
  if (rides.busy) rides.update(Math.min(0.5, delta))
  else if (!panel.open && !picker.open && !sit && !playing && !document.hidden) {
    if (keys.has('ArrowLeft')) yaw -= dt * 1.4
    if (keys.has('ArrowRight')) yaw += dt * 1.4
    const u = +keys.has('KeyD') - keys.has('KeyA')
    const v = +(keys.has('KeyW') || keys.has('ArrowUp')) - (keys.has('KeyS') || keys.has('ArrowDown'))
    const advance = dt * rate * settings.speed
    if (u || v) {
      const amount = (advance * (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 1.85 : 1)) / hypot(u, v)
      const n = Math.ceil((amount * hypot(u, v)) / 0.16)
      const a = ((u * cos(yaw) + v * sin(yaw)) * amount) / n,
        b = ((u * sin(yaw) - v * cos(yaw)) * amount) / n
      for (let i = 0; i < n; i++) {
        const ox = x,
          oy = y
        if (valid(x + a, y)) x += a
        if (valid(x, y + b)) y += b
        moved += hypot(x - ox, y - oy)
        advanceWaypoint()
      }
    } else if (auto && active && !pending) moved = autoStep(advance, dt)
    if (moved) {
      walk += moved * 3
      spend(moved / settings.speed)
    }
  }
  cam.position.set(
    x,
    (playing || rides.busy ? eye : sit ? 1.15 : 1.66) + (moved ? (0.022 * sin(walk)) / Math.sqrt(rate) : 0),
    y,
  )
  cam.rotation.set(pitch, -yaw, 0, 'YXZ')
  env.update(cam, ms * 0.001)
  actors(f, cam.position, ms * 0.001, bag)
  shops(f, cam, playing || rides.busy)
  if (!playing && !rides.busy && (ms - stamp > 100 || !stamp)) {
    hud()
    stamp = ms
  }
  render.render(scene, cam)
  if (el('loading')) {
    el('loading').remove()
    cv.dataset.ready = 'yes'
  }
  requestAnimationFrame(update)
}

function autoStep(amount, dt) {
  let moved = 0
  while (route.length && amount > 1e-7) {
    const [a, b] = route[0],
      dx = a - x,
      dy = b - y,
      len = hypot(dx, dy)
    if (len < 1e-6) {
      consume()
      continue
    }
    const step = Math.min(0.16, len, amount),
      tx = x + (dx * step) / len,
      ty = y + (dy * step) / len
    if (!valid(tx, ty)) {
      setAuto(false)
      toast('前方有障碍，已暂停并重新规划')
      replan()
      break
    }
    x = tx
    y = ty
    moved += step
    amount -= step
    if (step >= len - 1e-6) consume()
  }
  if (route.length) {
    // Look ahead through small bends and turn smoothly at the next corner.
    const [a, b] = route[0],
      target = Math.atan2(a - x, y - b)
    yaw += Math.atan2(sin(target - yaw), cos(target - yaw)) * (1 - Math.exp(-dt * 6))
    pitch += (-0.065 - pitch) * (1 - Math.exp(-dt * 4))
  }
  return moved
}
function consume() {
  origin = route.shift()
  if (!route.length) {
    if (auto) {
      yaw = active.yaw
      pitch = -0.035
    }
    setAuto(false)
    stamp = 0
  }
  arrow.set([origin, ...route])
  arrow.show(!hide && !!route.length)
}
function advanceWaypoint() {
  if (!active || auto) return
  while (route.length && hypot(x - route[0][0], y - route[0][1]) < (route.length === 1 ? 0.6 : 0.25))
    consume()
}

function toast(s) {
  el('notice').textContent = s
  el('notice').style.opacity = 1
  clearTimeout(noticeId)
  noticeId = setTimeout(() => (el('notice').style.opacity = 0), 3100)
}
const place = {
  1: [
    ['35 号行李转盘', -125, 48.3, 0, 0.09],
    ['国际行李提取', 105, 48, 0, 0.1],
    ['到达出口', -115, 95, pi, 0.08],
    ['国内电梯', -35, 73, 0, 0.14],
    ['交通中心方向', 0, 134, pi, 0.08],
  ],
  2: [
    ['B253 登机口', -511, 175.6, pi, 0.17],
    ['候机座椅', -505.2, 172.8, pi, 0.03],
    ['国内出发电梯', -270, -97, 0, 0.12],
    ['自动步道', -297, 181, pi, 0.01],
    ['中转大厅', 0, -17, 0, 0.06],
    ['下行至行李厅', -35, 73, 0, 0.16],
  ],
  3: [
    ['出发大厅', -49, 146, 0.56, 0.18],
    ['H 岛自助值机', -35.65, 131.95, 0, -0.1],
    ['人工柜台', -43.06, 92, pi / 2, 0.23],
    ['航班大屏', -29.5, 157.95, 0, 0.085],
    ['国内安检', -111, -40.3, 0, 0.11],
    ['换乘 2F 电梯', -270, -97, 0, 0.12],
    ['天空舞台', 0, 42, 0, 0.75],
    ['餐饮层电梯', 0, 10, 0, 0.13],
    ['45 号门', -14, 161.9, pi, 0.13],
    ['国际联检', 139, -40.2, 0, 0.1],
  ],
  4: [
    ['云间咖啡', 84, -18.7, 0, 0.24],
    ['餐厅座位', 22.95, 4, -pi / 2, -0.25],
    ['下行至出发厅', 0, 10, 0, 0.12],
    ['北指廊', 0, -142, pi / 2, 0.075],
    ['A168 登机口', 202, -146.5, 0, 0.15],
  ],
}
const labels = ['', '到达层', '候机与中转', '出发大厅', '餐饮与候机']
function go(pt, k) {
  return jump(k, ...pt.slice(1))
}

function gateSpot(n) {
  const s = data.spots.find((q) => q.t === 'gate' && q.n === n)
  return [s.n, s.x - 3.74 * sin(s.a), s.y + 3.74 * cos(s.a), s.a, 0.16]
}
let route = [],
  stand = null
function next() {
  if (active) {
    const [a, b] = active.path_xy.at(-1)
    const name = active.kind === 'lift' ? '换乘 ' + active.to_floor + 'F 电梯' : describe(active)
    return [active.floor, [name, a, b, active.yaw, 0.08]]
  }
  if (!trip) return [3, place[3][1]]
  if (trip === 1) return [3, security()]
  if (trip === 2 && f === 3 && x > -321 && x < 284 && y > -48.5)
    return [3, ['安检后区域', security()[1], -49, 0, 0.04]]
  if (trip === 2 && f === 3 && gateFloor() === 2) return [3, place[3][5]]
  if (trip === 2 && f === 3 && gateFloor() === 4) return [3, ['换乘 4F 电梯', 267, -97, 0, 0.12]]
  if (trip === 2 && gateFloor() === 1 && f !== 1) {
    if (!international() && f === 3) return [3, place[3][5]]
    if ((international() && f === 3) || (!international() && f === 2))
      return [f, ['换乘 1F 电梯', international() ? 422 : -422, 164, 0, 0.12]]
  }
  const pose = gateSpot(settings.gate)
  pose[0] += ' 登机口'
  return [gateFloor(), pose]
}
function journey() {
  const [k, pt] = next(),
    resume = !!active
  go(pt, k)
  if (resume) replan()
}
function radar(c, k) {
  let g = c.getContext('2d'),
    w = c.width,
    h = c.height,
    scale = 2.5,
    dx = w / 2 - x * scale,
    dy = h / 2 - y * scale
  g.resetTransform()
  g.clearRect(0, 0, w, h)
  g.setTransform(scale, 0, 0, scale, dx, dy)
  g.fillStyle = '#29435d'
  g.fill(inside[k], 'evenodd')
  g.lineWidth = 1.5 / scale
  g.strokeStyle = '#9abbd2'
  g.stroke(inside[k])
  g.fillStyle = '#577189'
  for (let [u, v, w, h, a] of data.obstacles[k]) {
    if (Math.abs(u - x) > 90 || Math.abs(v - y) > 90) continue
    if (a) {
      g.save()
      g.translate(u, v)
      g.rotate(a)
      g.fillRect(-w / 2, -h / 2, w, h)
      g.restore()
    } else g.fillRect(u - w / 2, v - h / 2, w, h)
  }
  g.fillStyle = '#93dae8'
  for (const s of queues[k]) {
    if (s.t === 'seat' || (s.t === 'check' && s.n !== '自助值机')) continue
    if (Math.abs(s.x - x) > 65 || Math.abs(s.y - y) > 65) continue
    g.fillStyle =
      { shop: '#ffe199', lift: '#9dd2fd', walkway: '#86ebd2', sec: '#ffaf83', gate: '#ffffff' }[s.t] ||
      '#93b9d2'
    g.beginPath()
    g.arc(s.x, s.y, (['lift', 'shop', 'gate'].includes(s.t) ? 4.8 : 2.1) / scale, 0, 2 * pi)
    g.fill()
  }
  if (k === f) {
    if (route.length) {
      g.strokeStyle = '#ffe088'
      g.lineWidth = 4 / scale
      g.beginPath()
      g.moveTo(x, y)
      for (let p of route) g.lineTo(...p)
      g.stroke()
    }
    g.save()
    g.translate(x, y)
    g.rotate(yaw)
    g.scale(1 / scale, 1 / scale)
    g.fillStyle = '#ffe17e40'
    g.beginPath()
    g.moveTo(0, 0)
    g.arc(0, 0, 107, -2.27, -0.87)
    g.fill()
    g.fillStyle = '#ffdb65'
    g.strokeStyle = '#0a1a29'
    g.lineWidth = 2
    g.beginPath()
    g.moveTo(0, -17)
    g.lineTo(12, 13)
    g.lineTo(0, 8)
    g.lineTo(-12, 13)
    g.closePath()
    g.fill()
    g.stroke()
    g.restore()
  }
  g.resetTransform()
  g.fillStyle = '#fff'
  g.font = 'bold 20px sans-serif'
  g.textAlign = 'center'
  g.fillText('N', w / 2, 27)
}
function btn(root, s, fn, cls = '') {
  const b = document.createElement('button')
  b.className = cls
  b.textContent = s
  b.onclick = fn
  root.append(b)
  return b
}
function open(d) {
  keys.clear()
  setAuto(false)
  if (document.pointerLockElement) document.exitPointerLock()
  if (!d.open) d.showModal()
}

function modal(title, body, actions = []) {
  el('content').innerHTML = '<h2>' + title + '</h2>' + body + '<div class="list" id="actions"></div>'
  actions.forEach(([s, fn], i) =>
    btn(
      el('actions'),
      s,
      () => {
        panel.close()
        fn()
      },
      i === 0 ? 'primary' : '',
    ),
  )
  open(panel)
}
function ticket() {
  const destination = international() ? '东京' : '上海虹桥'
  return (
    '<div class="ticket"><small>GATEMATE　 ·　 模拟登机牌</small><b>CAN　✈　' +
    (international() ? 'TYO' : 'SHA') +
    '</b><br>广州白云　　　　' +
    destination +
    '<div><span>' +
    flight() +
    '</span><span>登机口 ' +
    settings.gate +
    '</span><span>座位 12A</span></div><small>计划起飞 ' +
    departure() +
    '　　　仅限场景体验</small></div>'
  )
}
function journal() {
  if (!history.length) return ''
  const total = history.reduce((sum, h) => sum + (h.price || 0), 0)
  return (
    '<details id="journal" open><summary>行程记录 · ' +
    history.length +
    ' 项' +
    (total ? '　模拟消费 ¥' + total : '') +
    '</summary>' +
    [...history]
      .reverse()
      .map(
        (h) =>
          '<div class="journal-row"><span>' +
          h.floor +
          'F　' +
          h.name +
          (h.item ? ' · ' + h.item : '') +
          '</span><span>' +
          (h.price ? '¥' + h.price + '　' : '') +
          (h.duration ? durationText(h.duration) : '完成') +
          '</span></div>',
      )
      .join('') +
    '</details>'
  )
}
function itinerary() {
  const state = [
    '请先到 H 岛自助机或值机柜台办理值机。',
    '值机成功，下一步前往' + security()[0] + '。',
    '核验通过，请按路线前往 ' + gateFloor() + 'F 的 ' + settings.gate + ' 登机口。',
    '登机牌扫描成功。可前往 1F 的 35 号转盘提取行李。',
  ][trip]
  const status = active
    ? '<div class="next-stop">下一站　' + active.floor + 'F　' + describe(active) + '</div>'
    : ''
  const actions =
    trip === 3
      ? [
          ['前往 35 号转盘', () => go(place[1][0], 1)],
          ['重置体验', resetTrip],
        ]
      : [
          ['继续行走', toggleWalk],
          ['前往' + next()[1][0], journey],
          [active ? '结束指引' : '步行指引', guide],
          ['路线规划', planner],
        ]
  modal(
    ['出发 · 广州至' + (international() ? '东京' : '上海'), '已值机', '已完成安检', '已完成登机'][trip],
    (trip
      ? ticket()
      : '<p>体验航班　' + flight() + '　·　' + settings.gate + '　·　' + departure() + ' 起飞</p>') +
      '<p>' +
      state +
      (bag ? ' 已取到橙色行李箱。' : '') +
      '</p>' +
      status +
      journal(),
    actions,
  )
}

// The planner prices the whole simulated service, even when the visual
// transition is skipped. Commit the action only once, on arrival.
function perform(
  kind,
  name,
  detail,
  duration,
  { to_floor, exit_xy, item, price, complete, showTicket = false } = {},
) {
  if (rides.busy) return
  const floor = f,
    resume =
      !!(active || pending) || (trip === 2 && (kind === 'lift' || kind === 'escalator' || kind === 'walkway'))
  keys.clear()
  cancel()
  if (kind === 'check') journeyStarted = true
  rides.start({
    kind,
    name,
    detail,
    to_floor,
    exit_xy,
    service_s: duration,
    onLanding() {
      env.level(to_floor)
      setPose({ x: exit_xy[0], y: exit_xy[1], yaw: pi, pitch: 0 })
    },
    async onArrive() {
      spend(duration)
      if (exit_xy) jump(to_floor || floor, ...exit_xy, to_floor ? pi : kind === 'sec' ? 0 : yaw, 0.025)
      complete?.()
      history.push({ name, floor, duration, item, price })
      stamp = 0
      feedback(
        name + ' · 已完成',
        [detail, duration ? durationText(duration) : ''].filter(Boolean).join('　·　'),
      )
      if (showTicket) itinerary()
      if (resume && trip < 3) {
        const ticket = el('actions')
        await replan()
        // A previous close event or manual action must not reopen the ticket.
        if (showTicket && panel.open && ticket === el('actions') && ticket) itinerary()
      }
    },
  })
}
function purchase(s) {
  const id = byId.get(s),
    store = pois[id]
  const planned = settings.stops.includes(id) || active?.poi_id === id
  const where = { public: '安检前', airside: '安检后', arrival: '到达区' }[store.zone]
  const cost = store.minutes * 60
  const tight = active && active.poi_id !== id && seconds - eta - cost < settings.buffer_min * 60
  const action = planned
    ? [
        [
          '跳过本站',
          () => {
            settings.stops = settings.stops.filter((k) => k !== id)
            if (store.category === 'coffee') settings.coffee = false
            cancel()
            replan()
            toast('已移除 ' + store.name + '，正在重算')
          },
        ],
      ]
    : []
  modal(
    store.name,
    '<div class="subhead">' +
      f +
      'F　·　' +
      where +
      '　·　预计停留 ' +
      store.minutes +
      ' 分钟</div>' +
      '<div id="shop-items"></div><p class="shop-description">点选一件商品完成模拟购买，仅计入本次行程，不会实际扣款。</p>' +
      (tight ? '<div class="next-stop">此时停留可能影响登机，建议先前往登机口。</div>' : ''),
    action,
  )
  for (const product of store.items) {
    const b = btn(
      el('shop-items'),
      '',
      () => {
        panel.close()
        perform('shop', store.name, product.name + '　¥' + product.price, cost, {
          item: product.name,
          price: product.price,
          complete() {
            settings.stops = settings.stops.filter((k) => k !== id)
            if (store.category === 'coffee') settings.coffee = false
          },
        })
      },
      'purchase-row',
    )
    b.setAttribute('aria-label', product.name)
    const title = document.createElement('span'),
      price = document.createElement('span')
    title.textContent = product.name
    price.textContent = '¥' + product.price
    b.append(title, price)
  }
}
function interact() {
  setAuto(false)
  if (sit) {
    ;[x, y, yaw, pitch] = stand
    sit = false
    toast('已起身')
    return
  }
  const s = focus
  if (!s) {
    toast('靠近设施并将视线转向它')
    return
  }
  const name = s.n
  const pop = (u, msg, act) => modal(u, '<p>' + msg + '</p>', act)
  switch (s.t) {
    case 'check':
      if (trip) return itinerary()
      pop(
        name,
        '广州白云 → ' +
          (international() ? '东京' : '上海虹桥') +
          '<br>' +
          flight() +
          '　·　经济舱　·　12A 靠窗<br>' +
          departure() +
          ' 起飞　　' +
          gateFloor() +
          'F ' +
          settings.gate +
          '<br>模拟办理约 2 分钟',
        [
          [
            '确认值机',
            () => {
              perform('check', '办理值机', flight() + ' · 座位 12A', 120, {
                complete() {
                  trip = 1
                },
                showTicket: true,
              })
            },
          ],
        ],
      )
      break
    case 'sec':
      if (name !== security()[0])
        pop(name, '请持模拟登机牌前往' + security()[0] + '。', [
          ['前往' + security()[0], () => go(security(), 3)],
        ])
      else if (!trip) itinerary()
      else if (trip > 1) toast('登机牌已核验')
      else {
        const unvisited = settings.stops.filter((id) => pois[id].zone === 'public')
        const warning = unvisited.length
          ? '<p>通过后将跳过安检前的' + unvisited.map((id) => pois[id].name).join('、') + '。</p>'
          : ''
        modal(
          name + ' · 核验登机牌',
          ticket() + warning + '<p>模拟排队与查验约 6 分钟。通过后进入候机区。</p>',
          [
            [
              '模拟核验',
              () => {
                perform('sec', name, flight() + ' · 核验通过', 360, {
                  exit_xy: [s.x, -49],
                  complete() {
                    trip = 2
                    settings.stops = settings.stops.filter((id) => pois[id].zone === 'airside')
                  },
                  showTicket: true,
                })
              },
            ],
          ],
        )
      }
      break
    case 'gate':
      if (name === settings.gate && trip === 2)
        modal(
          name + '　正在登机',
          ticket() + (seconds <= 0 ? '<p>已超过模拟登机截止时间，仅可继续体验扫描。</p>' : ''),
          [
            [
              '扫描登机牌',
              () =>
                perform('gate', name + ' 登机口', flight() + ' · 12A', 0, {
                  complete() {
                    trip = 3
                    settings.stops = []
                  },
                  showTicket: true,
                }),
            ],
          ],
        )
      else
        pop(
          name + '　登机口',
          name !== settings.gate
            ? '当前模拟航班 ' + flight() + ' 在 ' + settings.gate + ' 登机。'
            : trip === 3
              ? '已完成模拟登机。'
              : '请先完成值机及安检。',
          [['查看行程', itinerary]],
        )
      break

    case 'board':
      modal(
        '出发航班　Departures',
        '<table>' +
          [
            '21:00 GM201 上海 ' + (international() ? 'B253' : settings.gate) + ' 登机',
            '21:10 GM205 北京 B243 登机',
            '21:20 GM209 杭州 B172 值机',
            '21:30 GM213 东京 ' + (international() ? settings.gate : 'A145') + ' 值机',
            '21:40 GM217 成都 B259 值机',
            '21:50 GM221 昆明 B267 值机',
            '22:00 GM225 海口 B173 值机',
            '22:10 GM229 新加坡 A136 值机',
            '22:20 GM233 西安 B241 值机',
          ]
            .map((t) => '<tr><td>' + t.split(' ').join('</td><td>') + '</td></tr>')
            .join('') +
          '</table><p>仅为模拟数据，不提供实时航班信息。</p>',
        [['我的行程', itinerary]],
      )
      break
    case 'seat':
      cancel()
      stand = [x, y, yaw, pitch]
      sit = true
      x = s.x - 0.09 * sin(s.a)
      y = s.y + 0.09 * cos(s.a)
      yaw = s.a + pi
      pitch = 0.02
      keys.clear()
      toast('已坐下　·　按 E 起身')
      break
    case 'lift': {
      const end = [s.x, s.y + 3.31]
      const board = (kind) =>
        perform(kind, kind === 'lift' ? name : '模拟扶梯', f + 'F → ' + s.to + 'F', 45, {
          to_floor: s.to,
          exit_xy: end,
        })
      const actions = [['乘梯至 ' + s.to + 'F', () => board('lift')]]
      const adjacent = Math.abs(s.to - f) === 1
      if (adjacent) actions.push(['体验模拟扶梯', () => board('escalator')])
      pop(
        name,
        f +
          'F　' +
          labels[f] +
          '　→　' +
          s.to +
          'F　' +
          labels[s.to] +
          '<br>换层约 45 秒。' +
          (adjacent ? '扶梯为此换层点的模拟体验。' : ''),
        actions,
      )
      break
    }
    case 'shop':
      purchase(s)
      break
    case 'walkway': {
      const duration = Math.ceil(74 / (settings.speed + 0.8)) + 2
      pop(
        name,
        '沿' +
          (s.end > s.y ? '南' : '北') +
          '向加速通行 74 米 · 预计 ' +
          duration +
          ' 秒<br>步行速度额外增加 0.8 m/s。',
        [
          [
            '踏上自动步道',
            () => {
              perform('walkway', name, '加速通行 74 米', duration, { exit_xy: [s.x, s.end] })
            },
          ],
        ],
      )
      break
    }

    case 'sky':
      toast(env.stage() ? '天空舞台　·　灯球表演已开启' : '天空舞台　·　灯球表演已暂停')
      break
    case 'bag':
      if (s.belt !== 35)
        pop(name, '您的模拟行李在 35 号转盘。', [['前往 35 号转盘', () => go(place[1][0], 1)]])
      else if (bag) toast('行李已经领取')
      else
        pop(name, '行李标识 ' + flight() + '　·　橙色拉杆箱', [
          [
            '确认提取',
            () => {
              bag = true
              toast('行李已领取　·　祝您旅途愉快')
            },
          ],
        ])
      break
    case 'door':
      if (f === 3 && !trip)
        pop(name, '选择路线后，从这个出发入口开始步行。', [
          ['从这里出发', () => chooseEntry(byId.get(s))],
          ['查看地图', map],
        ])
      else pop(name, '可用楼层地图前往其他出入口、值机岛或登机口。', [['查看地图', map]])
      break
  }
}
function hud() {
  const wing =
    Math.abs(x) > 279
      ? (x < 0 ? '西' : '东') + (y < -157 ? '六' : y > 421 ? '四' : y > 95 && y < 215 ? '五' : '') + '指廊'
      : y < -116
        ? '北指廊'
        : f === 3 && y < -46
          ? '安检后区域'
          : f === 3 && Math.abs(x) < 43 && y > 19 && y < 55
            ? '天空舞台'
            : labels[f]
  el('loc').textContent = '白云机场 T2　' + f + 'F · ' + wing
  updateDock()
  let best = Infinity
  focus = null
  for (let s of queues[f]) {
    const u = s.x - x,
      v = s.y - y,
      d = hypot(u, v)
    if (d > ({ sky: 12, gate: 6, shop: 6, board: 6, seat: 2.85, bag: 6, sec: 5, door: 5 }[s.t] || 4.8))
      continue
    let dot = (u * sin(yaw) - v * cos(yaw)) / (d + 0.001)
    if (dot < 0.51 && s.t !== 'sky') continue
    if (s.t !== 'sky' && s.t !== 'seat' && -u * sin(s.a) + v * cos(s.a) > 0.28) continue
    const w = active?.poi_id === byId.get(s) ? -1 : d * (1.28 - dot)
    if (w < best) {
      best = w
      focus = s
    }
  }
  let action = sit
    ? '起身'
    : focus
      ? {
          check: '办理值机',
          gate: '查看登机口',
          board: '查询航班',
          shop: '选购',
          sky: '切换灯光表演',
          seat: '坐下',
          bag: '查找行李',
          lift: '乘梯',
          door: '查看入口',
          walkway: '乘坐',
          sec: '核验',
        }[focus.t] +
        '　·　' +
        (pois[byId.get(focus)]?.name || focus.n)
      : ''
  el('focus').style.display = action ? 'block' : 'none'
  el('focus').innerHTML = '<kbd>E</kbd>　' + action
  el('scope').style.background = action ? '#ffdc78' : 'white'
  follow()
  radar(el('radar'), f)
}
function wire() {
  addEventListener('resize', fit)
  panel.querySelector('.close').onclick = () => panel.close()
  el('tour').onclick = tour
  el('end').onclick = stopTour
  el('open').onclick = el('radar').onclick = map
  el('ticket').onclick = itinerary
  el('night').onclick = () => {
    light = env.light()
    el('night').textContent = light ? '日间' : '雨夜'
  }
  el('focus').onclick = interact
  el('route-plan').onclick = planner
  el('autowalk').onclick = () => {
    el('autowalk').blur()
    toggleWalk()
  }
  el('target').onclick = () => {
    turn()
    hud()
    if (active && !route.length && focus && active.poi_id === byId.get(focus)) interact()
  }
  for (const b of document.querySelectorAll('[data-rate]'))
    b.onclick = () => {
      setRate(+b.dataset.rate)
      b.blur()
    }
  el('help').onclick = () =>
    modal(
      '漫游操作',
      '<p>从 3F 出发门厅开始。左下角可调整行走倍速，空格键沿规划路线自动走到下一站。到站后按 E 互动，完成后再次按空格继续。</p><p>按 M 查找设施、选择入口和途经店铺。按 G 开关导航，R 对准路线。按数字 1–4 自由切层，T 漫游，H 隐藏界面。Esc 跳过换层动画或解除鼠标锁定。</p><p>WASD、方向键或触屏方向键可接管行走，Shift 快走。拖动画面环视。倍速只压缩体验时间，模拟时间按步速和服务计时，停下即暂停。</p><p>商铺、订单和服务用时均为演示。模型未经现场测绘，请勿用于真实导航。</p>',
      [
        ['查看楼层地图', map],
        ['返回漫游', () => {}],
      ],
    )
  document.addEventListener('keydown', (e) => {
    if (rides.busy) {
      if (e.code === 'Escape') rides.skip()
      return
    }
    if (playing) {
      stopTour()
      return
    }
    if (e.target.closest('select,input,textarea')) return
    if (e.code === 'KeyT' && !e.repeat) {
      tour()
      return
    }
    if (e.code === 'KeyM' && !e.repeat) {
      map()
      return
    }
    if (picker.open || panel.open) return
    if (e.code === 'Space') {
      e.preventDefault()
      if (!e.repeat) toggleWalk()
      return
    }
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code))
      setAuto(false)
    keys.add(e.code)
    if (e.repeat) return
    if (e.code === 'KeyE') interact()
    if (e.code === 'KeyG') guide()
    if (e.code === 'KeyR') turn()
    if (e.code === 'KeyH') {
      $('.hud').style.display = (hide = !hide) ? 'none' : ''
      arrow.show(!!active && !hide)
    }
    if (/^Digit[1-4]$/.test(e.code)) {
      let k = +e.code.at(-1)
      go(place[k][0], k)
    }
  })
  addEventListener('blur', () => {
    keys.clear()
    setAuto(false)
  })
  addEventListener('keyup', (e) => keys.delete(e.code))
  let drag, travel
  cv.onpointerdown = (e) => {
    if (rides.busy) return
    if (playing) {
      stopTour()
      return
    }
    if (!document.pointerLockElement) {
      drag = [e.clientX, e.clientY]
      travel = 0
      cv.setPointerCapture(e.pointerId)
    }
  }
  document.addEventListener('pointermove', (e) => {
    if (playing || rides.busy || (!drag && !document.pointerLockElement) || picker.open || panel.open) return
    let a = drag ? e.clientX - drag[0] : e.movementX,
      b = drag ? e.clientY - drag[1] : e.movementY
    if (drag) {
      drag = [e.clientX, e.clientY]
      travel += Math.abs(a) + Math.abs(b)
    }
    if (auto && Math.abs(a) + Math.abs(b) > 2) setAuto(false)
    yaw += a * (drag ? 0.004 : 0.00225)
    pitch = T.MathUtils.clamp(pitch - b * (drag ? 0.004 : 0.00225), -1.43, 1.48)
  })
  cv.onpointerup = (e) => {
    const click = drag && travel < 4
    drag = null
    if (click && !playing && !rides.busy && e.pointerType === 'mouse')
      cv.requestPointerLock?.()?.catch(() => {})
  }
  cv.onpointercancel = () => (drag = null)
  document.querySelectorAll('[data-k]').forEach((b) => {
    b.onpointerdown = (e) => {
      setAuto(false)
      b.setPointerCapture(e.pointerId)
      keys.add(b.dataset.k)
    }
    b.onpointerup = b.onlostpointercapture = () => keys.delete(b.dataset.k)
  })
}

const gates = data.spots
  .filter((s) => s.t === 'gate')
  .sort((a, b) => a.n.localeCompare(b.n, 'en', { numeric: true }))
// Shared routes describe preferences only. Start landside and always ask
// PAJP for a fresh route. A link cannot set a position or clear security.
const query = new URLSearchParams(location.search)
const requested = query.get('gate')
const selected = gates.find((s) => s.n === requested)
const door = entries.find((e) => e.name === query.get('entry') + ' 号门')
const minutes = Number(query.get('minutes'))
const stops = query.get('stops')?.split(',') || []
const invalidStops =
  stops.length > 4 ||
  new Set(stops).size !== stops.length ||
  stops.some((id) => !Object.hasOwn(pois, id) || pois[id].zone === 'arrival')
const initial = {
  gate: selected?.n || 'B253',
  coffee: false,
  speed: 1.2,
  minutes_left: Number.isInteger(minutes) && minutes > 0 && minutes <= 1440 ? minutes : 90,
  buffer_min: 10,
  walkways: true,
  stops: invalidStops ? [] : stops,
}
let settings = { ...initial },
  steps = [],
  auto = false,
  rate = 1,
  entry = door || entries.find((e) => e.name === '44 号门')
let active = null,
  pending = null,
  origin = null,
  arrow,
  returnGuide = false,
  seconds = initial.minutes_left * 60,
  eta = 0,
  spent = 0
let rides,
  shops,
  map,
  paint,
  noticeReceipt,
  journeyStarted = false,
  history = []
const international = () => settings.gate.startsWith('A')
const security = () => (international() ? place[3][9] : place[3][4])
const flight = () => (international() ? 'GM 213' : 'GM 201')
const departure = () => (international() ? '21:30' : '21:00')
const gateFloor = () => gates.find((s) => s.n === settings.gate).f
const position = () => ({ floor: f, x, y, stage: trip })
const pose = () => ({ ...position(), yaw, pitch })
function setPose(next) {
  x = next.x ?? x
  y = next.y ?? y
  yaw = next.yaw ?? yaw
  pitch = next.pitch ?? pitch
  eye = next.eye ?? eye
}
const byId = new Map(data.spots.map((s, i) => [s, 'p' + i]))
function options() {
  const v = Math.max(0, Math.floor(seconds))
  return { ...settings, minutes_left: Math.ceil(v / 60), seconds_left: v }
}
function spend(duration) {
  if (!journeyStarted || trip === 3) return
  seconds -= duration
  spent += duration
  if (active) eta = Math.max(0, eta - duration)
}
const durationText = (s) => (s % 60 === 0 ? s / 60 + ' 分钟' : s + ' 秒')
function feedback(title, description) {
  const root = el('receipt')
  const label = document.createElement('strong'),
    info = document.createElement('span')
  label.textContent = '✓　' + title
  info.textContent = description
  root.replaceChildren(label, info)
  root.hidden = false
  clearTimeout(noticeReceipt)
  noticeReceipt = setTimeout(() => {
    root.hidden = true
  }, 4700)
}
function setAuto(value) {
  auto = value
  el('autowalk').setAttribute('aria-pressed', String(auto))
  el('autowalk').querySelector('span').textContent = auto ? '暂停行走' : '自动行走'
  stamp = 0
}
function setRate(value) {
  rate = value
  for (const b of document.querySelectorAll('[data-rate]'))
    b.setAttribute('aria-pressed', String(+b.dataset.rate === value))
}
function cancel() {
  pending?.abort()
  pending = null
  active = null
  route = []
  origin = null
  steps = []
  map?.refresh()
  setAuto(false)
  paint?.(null)
  el('route-name').textContent = '路线规划'
  arrow?.show(false)
}
function displayPlan(plan, config, start, walking = false) {
  if (start) atEntry(start)
  cancel()
  if (config) {
    // Changing only the route must preserve fractional seconds and overruns.
    if (config.seconds_left !== options().seconds_left) seconds = config.seconds_left
    const { seconds_left, ...saved } = config
    settings = saved
  }
  journeyStarted = true
  steps = plan.steps
  active = steps[0]
  map.refresh()
  origin = active.path_xy[0]
  route = active.path_xy.slice(1)
  eta = plan.schedule.elapsed_s
  arrow.set(active.path_xy)
  arrow.show(!hide)
  el('route-name').textContent = '调整路线'
  if (plan.schedule.status === 'late')
    toast('预计晚到 ' + Math.ceil(-plan.schedule.margin_s / 60) + ' 分钟 · 请查看路线规划')
  else if (plan.schedule.excluded.length) toast(missing(plan))
  setAuto(walking)
  advanceWaypoint()
  if (!route.length) turn()
  stamp = 0
}
function planner() {
  if (trip === 3) {
    itinerary()
    return
  }
  if (sit) {
    toast('请先按 E 起身')
    return
  }
  const guiding = !!(active || pending)
  pending?.abort()
  pending = null
  open(panel)
  showPlanner({
    position: position(),
    options: options(),
    gates,
    panel,
    begin: displayPlan,
    cancel,
    active: guiding,
  })
}
async function replan(walking = false) {
  if (playing || trip === 3 || sit || rides.busy) return
  pending?.abort()
  const request = (pending = new AbortController())
  const start = position()
  if (walking) setAuto(true)
  if (!active) el('route-name').textContent = '规划中…'
  try {
    const result = await solve(start, options(), request.signal)
    if (request.signal.aborted || playing || sit || rides.busy) return
    displayPlan(result, null, null, walking && auto)
  } catch (error) {
    if (!request.signal.aborted) {
      cancel()
      toast(error.message || '路线计算失败，请重试')
    }
  } finally {
    if (request === pending) pending = null
  }
}
function guide() {
  if (active || pending) {
    cancel()
    toast('已取消步行指引')
    return
  }
  if (trip === 3) {
    itinerary()
    return
  }
  if (sit) {
    toast('请先按 E 起身')
    return
  }
  replan()
}
function toggleWalk() {
  if (auto) {
    setAuto(false)
    return
  }
  if (trip === 3) {
    itinerary()
    return
  }
  if (sit) {
    toast('请先按 E 起身')
    return
  }
  if (active && !route.length) {
    turn()
    hud()
    if (focus) interact()
    return
  }
  // Recompute at the live position when resuming after manual exploration.
  if (!active || pending || distanceToSegment(origin, route[0]) > 0.025) replan(true)
  else setAuto(true)
}
function turn() {
  if (!active) return
  yaw = route.length ? Math.atan2(route[0][0] - x, y - route[0][1]) : active.yaw
  pitch = route.length ? -0.13 : -0.035
  stamp = 0
}
function distanceToSegment([a, b], [u, v]) {
  const dx = u - a,
    dy = v - b
  const t = Math.max(0, Math.min(1, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy || 1)))
  return hypot(x - a - t * dx, y - b - t * dy)
}
function follow() {
  if (!active || sit) return
  advanceWaypoint()
  paint({ x, y, yaw, active, route, steps, auto })
  if (!pending && !panel.open && !picker.open && !auto && distanceToSegment(origin, route[0] || origin) > 2.4)
    replan()
}
function updateDock() {
  const count = settings.stops.length
  el('step').textContent = flight() + '　·　' + settings.gate + (count ? '　·　' + count + ' 站' : '')
  const idle = f === 3 && hypot(x - entry.x, y - entry.y) < 8 ? entry.name + '出发' : f + 'F · 自由漫游'
  const step =
    trip === 3 ? '已登机' : active ? active.name : trip === 2 ? '已通过安检' : trip === 1 ? '已值机' : idle
  el('stage-title').textContent = step
  const clock = el('trip-clock')
  const mins = Math.ceil(Math.abs(seconds) / 60)
  const remaining = seconds >= 0 ? '距截止 ' + mins + ' 分钟' : '已超时 ' + mins + ' 分钟'
  const gap = seconds - eta
  const expected = active
    ? (gap < 0 ? '预计晚到 ' + Math.ceil(-gap / 60) : '预计提前 ' + Math.floor(gap / 60)) + ' 分钟'
    : '已用 ' + Math.ceil(spent / 60) + ' 分钟'
  const display = journeyStarted && trip < 3 ? remaining + expected : ''
  if (clock.textContent !== display) {
    clock.replaceChildren()
    if (display) {
      const detail = document.createElement('strong')
      detail.textContent = expected
      clock.append(remaining, detail)
      clock.dataset.risk = String(gap < settings.buffer_min * 60)
    }
  }
  if (!auto)
    el('autowalk').querySelector('span').textContent =
      trip === 3 ? '查看行程' : active && !route.length ? '到站互动' : '自动行走'
}
function atEntry(door) {
  // All eight departure doors have an interior landing in the model.
  if (!jump(3, door.x, door.y, 0.22, 0.105)) return false
  entry = door
  return true
}
function chooseEntry(id) {
  const door = entries.find((e) => e.id === id)
  if (!door || trip !== 0 || !atEntry(door)) return false
  replan()
  return true
}
function chooseGate(name) {
  if (trip === 3 || !gates.some((g) => g.n === name) || (trip > 0 && name[0] !== settings.gate[0]))
    return false
  settings.gate = name
  cancel()
  replan()
  return true
}
function addStop(id) {
  const poi = pois[id]
  if (!poi || trip === 3 || poi.zone === 'arrival' || (trip === 2 && poi.zone === 'public')) return false
  const remove = settings.stops.includes(id)
  if (!remove && settings.stops.length >= 4) return false
  settings.stops = remove ? settings.stops.filter((p) => p !== id) : [...settings.stops, id]
  settings.coffee = false
  cancel()
  replan()
  return true
}
function resetTrip() {
  trip = 0
  bag = false
  history = []
  journeyStarted = false
  spent = 0
  seconds = initial.minutes_left * 60
  settings = { ...initial }
  el('receipt').hidden = true
  atEntry(entry)
}

start().catch((e) => {
  console.error(e.stack)
  el('progress').textContent = '请使用新版 Chrome 并启用硬件加速。' + e.message
})
