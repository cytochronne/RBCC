// Model-local metres only. The 2D overview uses its own origin and gate list.
import * as T from 'three'
import data from '../../../backend/navigation/walk.json'
import stores from '../../../backend/navigation/walk_pois.json'

const el = (id) => document.getElementById(id)
const minutes = (s) => Math.ceil(Math.abs(s) / 60) + ' 分钟'
const categories = {
  all: '全部',
  food: '餐饮',
  coffee: '咖啡',
  luxury: '精品',
  watch: '腕表',
  beauty: '香妆',
  book: '书店',
  travel: '旅行',
}
export const entries = data.spots.flatMap((s, i) =>
  s.t === 'door' && s.f === 3 ? [{ id: 'p' + i, name: s.n, x: s.x, y: s.y - 3.5, floor: 3, stage: 0 }] : [],
)

export async function solve(position, options, signal) {
  const { floor, x, y, stage } = position
  const response = await fetch('/api/v2/walk/plan', {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ floor, x, y, stage, ...options }),
  })
  const result = await response.json()
  if (!response.ok) throw Error(result.detail || '暂时无法规划行程')
  if (result.version !== 'T2Walk-358ee06') throw Error('地图版本已更新，请刷新后重试。')
  return result
}

export function describe(step) {
  if (step.kind === 'lift') return step.name + ' → ' + step.to_floor + 'F'
  if (step.kind === 'gate') return step.name + ' 登机口'
  if (step.kind === 'walkway') return '自动步道 · ' + Math.round(step.ride_m) + ' m'
  return step.name
}

export function missing(plan) {
  const excluded = plan.schedule.excluded
  if (!excluded.length) return ''
  const names = excluded.map((s) =>
    s.id === 'coffee' ? '咖啡停留' : stores[s.id]?.name || s.name || '途经点',
  )
  return '已略过' + names.join('、') + '，优先留出登机时间。'
}

function renderResult(result, plan) {
  const { schedule: s, steps } = plan
  const risk =
    s.status === 'late'
      ? '预计晚到 ' + minutes(s.margin_s)
      : '提前 ' + Math.floor(s.margin_s / 60) + ' 分钟' + (s.status === 'tight' ? '，余量不足' : '')
  const headline = document.createElement('div')
  headline.className = 'plan-summary ' + s.status
  const stats = document.createElement('strong')
  stats.textContent = 'PAJP　步行 ' + Math.round(plan.distance_m) + ' m · ' + minutes(s.elapsed_s)
  const margin = document.createElement('span')
  margin.textContent = risk
  headline.append(stats, margin)
  const list = document.createElement('ol')
  for (const step of steps) {
    const li = document.createElement('li')
    li.dataset.kind = step.kind
    const caption = document.createElement('span')
    caption.textContent = step.floor + 'F　' + describe(step)
    const estimate = document.createElement('span')
    estimate.textContent =
      Math.round(step.distance_m) +
      ' m' +
      (step.service_s
        ? '　+ ' + (step.service_s < 60 ? step.service_s + ' 秒' : minutes(step.service_s))
        : '')
    li.append(caption, estimate)
    list.append(li)
  }
  result.replaceChildren(headline, list)
  if (s.excluded.length) result.append(missing(plan))
}

function stopLabel(id) {
  const s = data.spots[+id.slice(1)]
  const { name, minutes, zone } = stores[id]
  const wing =
    s.x < -280
      ? '西' + (s.y < 0 ? '六' : s.y < 270 ? '五' : '四')
      : s.x > 280
        ? '东' + (s.y < 0 ? '六' : s.y < 270 ? '五' : '四')
        : s.x < 0
          ? '西侧'
          : '东侧'
  return (
    s.f +
    'F ' +
    name +
    ' · ' +
    (zone === 'public' ? '安检前' : '安检后') +
    ' ' +
    wing +
    ' · ' +
    minutes +
    ' 分钟'
  )
}

export function showPlanner({ position, options, gates, begin, cancel, panel, active }) {
  const content = el('content')
  content.replaceChildren(el('plan-template').content.cloneNode(true))
  const form = el('plan-form'),
    result = el('plan-result'),
    button = el('begin-guide')
  for (const gate of gates) {
    const option = new Option(gate.n + '　·　' + gate.f + 'F', gate.n)
    option.disabled = position.stage > 0 && gate.n[0] !== options.gate[0]
    el('walk-gate').add(option)
  }
  const entry = el('walk-entry'),
    coffee = el('walk-coffee'),
    stop = el('walk-stop')
  const here = entries.find((e) => e.x === position.x && e.y === position.y && position.floor === 3)
  entry.add(new Option(here ? here.name + ' · 当前' : '当前位置', ''))
  if (!position.stage) for (const door of entries) entry.add(new Option('3F · ' + door.name, door.id))
  entry.disabled = !!position.stage
  el('walk-gate').value = options.gate
  el('walk-time').value = options.minutes_left
  el('walk-speed').value = options.speed
  el('use-belts').checked = options.walkways
  coffee.checked = options.coffee
  el('end-guide').hidden = !active
  el('end-guide').onclick = () => {
    panel.close()
    cancel()
  }
  let controller,
    plan,
    settings,
    timer,
    start,
    category = 'all'
  const stops = [...options.stops]
  const dispose = () => {
    controller?.abort()
    clearTimeout(timer)
  }
  function closePreview() {
    if (panel.open && result.isConnected) return
    panel.removeEventListener('close', closePreview)
    dispose()
  }
  panel.addEventListener('close', closePreview)
  const available = Object.keys(stores).filter(
    (id) => stores[id].zone === 'airside' || (stores[id].zone === 'public' && position.stage < 2),
  )
  for (const [key, title] of Object.entries(categories)) {
    const chip = document.createElement('button')
    chip.type = 'button'
    chip.dataset.category = key
    chip.textContent = title
    chip.disabled = key !== 'all' && !available.some((id) => stores[id].category === key)
    chip.onclick = () => {
      category = key
      choices()
    }
    el('stop-categories').append(chip)
  }
  function choices() {
    for (const chip of el('stop-categories').children)
      chip.setAttribute('aria-pressed', String(chip.dataset.category === category))
    const choices = available.filter(
      (id) => !stops.includes(id) && (category === 'all' || stores[id].category === category),
    )
    stop.replaceChildren(...choices.map((id) => new Option(stopLabel(id), id)))
    if (!choices.length) stop.add(new Option('已全部添加', ''))
    el('plus-stop').disabled = !choices.length || stops.length >= 4
    stop.disabled = el('plus-stop').disabled
    if (stops.length) coffee.checked = false
    coffee.parentElement.hidden = !!stops.length
    el('visit-count').textContent = stops.length + ' / 4　自动安排顺序'
    const list = el('visit-list')
    list.replaceChildren()
    for (const id of stops) {
      const row = document.createElement('div'),
        del = document.createElement('button'),
        time = document.createElement('small')
      row.dataset.stop = id
      time.textContent = stores[id].minutes + ' 分钟'
      del.type = 'button'
      del.textContent = '×'
      del.setAttribute('aria-label', '移除' + stores[id].name)
      del.onclick = () => {
        stops.splice(stops.indexOf(id), 1)
        choices()
        refresh()
      }
      row.append(stopLabel(id).split(' · ').slice(0, 2).join(' · '), time, del)
      list.append(row)
    }
  }
  el('plus-stop').onclick = () => {
    if (stops.length < 4 && stop.value && !stops.includes(stop.value)) {
      stops.push(stop.value)
      choices()
      refresh()
    }
  }
  async function preview() {
    const { signal } = (controller = new AbortController())
    start = entries.find((s) => s.id === entry.value)
    const minutes_left = Number(el('walk-time').value)
    settings = {
      gate: el('walk-gate').value,
      minutes_left,
      seconds_left: minutes_left === options.minutes_left ? options.seconds_left : minutes_left * 60,
      speed: Number(el('walk-speed').value),
      coffee: coffee.checked,
      stops: [...stops],
      buffer_min: options.buffer_min,
      walkways: el('use-belts').checked,
    }
    el('walk-from').textContent =
      (start ? '3F ' + start.name : position.floor + 'F 当前位置') +
      '　/　' +
      ['待值机', '已值机', '已过安检'][position.stage]
    try {
      plan = await solve(start || position, settings, signal)
      if (signal.aborted || !result.isConnected) return
      renderResult(result, plan)
      button.disabled = false
    } catch (err) {
      if (!signal.aborted) result.textContent = err.message
    }
  }
  function refresh() {
    dispose()
    button.disabled = true
    result.textContent = form.checkValidity() ? '正在计算路线…' : '请输入 0 至 1440 之间的整数分钟。'
    if (form.checkValidity()) timer = setTimeout(preview, 130)
  }
  form.oninput = (e) => {
    if (e.target !== stop) refresh()
  }
  form.onsubmit = (event) => {
    event.preventDefault()
    if (button.disabled) return
    panel.close()
    begin(plan, settings, start)
  }
  choices()
  preview()
}
// A disposable navigation overlay only. It never modifies the original GLB,
// lighting or floor reflectors. Depth testing hides it behind model geometry.
export function guidanceLine(scene) {
  const material = new T.MeshBasicMaterial({
    color: 0xffd260,
    transparent: true,
    opacity: 0.92,
    side: T.DoubleSide,
    depthWrite: false,
  })
  const line = new T.Mesh(new T.BufferGeometry(), material)
  line.renderOrder = 2
  line.visible = false
  scene.add(line)
  return {
    show(on) {
      line.visible = on && !!line.geometry.attributes.position
    },
    set(points) {
      const vertices = []
      for (let i = 1; i < points.length; i++) {
        const [x, y] = points[i - 1],
          [u, v] = points[i],
          len = Math.hypot(u - x, v - y)
        if (len < 0.005) continue
        const dx = (u - x) / len,
          dy = (v - y) / len
        const p = (s, r) => [x + s * dx - r * dy, 0.038, y + s * dy + r * dx]
        const a = p(0, -0.07),
          b = p(0, 0.07),
          c = p(len, -0.07),
          d = p(len, 0.07)
        vertices.push(...a, ...b, ...c, ...b, ...d, ...c)
        for (let t = 1; t < len; t += 3.25)
          vertices.push(...p(t, 0), ...p(t - 0.43, -0.24), ...p(t - 0.43, 0.24))
      }
      line.geometry.dispose()
      line.geometry = new T.BufferGeometry()
      if (vertices.length) line.geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
      this.show(true)
    },
  }
}
