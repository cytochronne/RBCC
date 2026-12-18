// Floor guide in the model's local x-east, y-south coordinate frame.
// All marker IDs refer to spots in the very same export used by the solver.
const symbols = {
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  search: 'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  center:
    'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 2v4M12 18v4M2 12h4M18 12h4M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  fit: 'M3 9V4h6M15 4h6v5M21 15v5h-6M9 20H3v-5',
  route: 'M5 19h12a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 0 1 0-7h10M14 2l4 3-4 3',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  done: 'M4 12l5 5 11-11',
  close: 'M5 5l14 14M5 19L19 5',
  coffee: 'M3 8h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 9h2a3 3 0 0 1 0 6h-2M6 3v2M10 3v2M14 3v2',
  food: 'M4 3v5a3 3 0 0 0 6 0V3M7 3v18M19 3q-5 3-5 10h5zM19 3v18',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  watch: 'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 6l1-4h6l1 4M8 18l1 4h6l1-4M12 8v4l3 1',
  luxury: 'M2 9l5-6h10l5 6-10 12zM2 9h20M9 4L7 9l5 12 5-12-2-5',
  beauty: 'M6 10h12v11H6zM9 10V6h6v4M9 2h6v4M9 15h6',
  travel: 'M5 7h14l2 14H3zM9 10V6a3 3 0 0 1 6 0v4',
  gate: 'M10 9V4a2 2 0 0 1 4 0v5l8 5v2l-8-2v5l3 2v1l-5-1-5 1v-1l3-2v-5l-8 2v-2z',
  lift: 'M3 3h18v18H3zM8 16V8l-2 3M8 8l2 3M16 8v8l2-3M16 16l-2-3',
  door: 'M4 21V3h14v18M2 21h20M12 12h9m-3-3 3 3-3 3',
  walkway: 'M2 19h6L18 9h4M2 14h4l10-10h6M8 4v3M5 6h6',
  check: 'M4 6h16v15H4zM8 6V3h8v3M8 13l3 3 5-6',
  sec: 'M12 2l8 4v6q0 6-8 10-8-4-8-10V6zM8 12l3 3 5-6',
  seat: 'M5 11V7q0-4 4-4h6q4 0 4 4v4M3 11v6h18v-6M5 17v4M19 17v4M3 13h18',
  board: 'M2 4h20v13H2zM12 17v4M8 21h8M6 9h4M14 9h4M6 13h7',
  bag: 'M5 6h14v13H5zM9 6V2h6v4M8 19v2M16 19v2M9 10v5M15 10v5',
  sky: 'M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2z',
}
const icon = (name) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  symbols[name] +
  '"/></svg>'
const glyphs = Object.fromEntries(Object.entries(symbols).map(([k, d]) => [k, new Path2D(d)]))
const groups = {
  all: ['全部', 'map', '#d3deec'],
  food: ['餐饮', 'food', '#ffb472'],
  shop: ['购物', 'travel', '#d3adff'],
  gate: ['登机口', 'gate', '#81c5ff'],
  move: ['交通', 'lift', '#73dccb'],
  help: ['服务', 'sec', '#f3d77e'],
}
const categories = {
  coffee: '咖啡',
  food: '餐厅',
  book: '书店',
  watch: '腕表',
  beauty: '香妆',
  luxury: '奢侈品',
  travel: '旅行用品',
  lift: '电梯',
  door: '出入口',
  walkway: '自动步道',
  gate: '登机口',
  check: '值机',
  sec: '安检',
  seat: '休息区',
  bag: '行李提取',
  board: '航班信息',
  sky: '景观',
}
const terms = {
  coffee: '咖啡厅 咖啡店 coffee',
  food: '饭店 饭馆 餐馆 吃饭 餐饮店 美食 restaurant',
  watch: '手表 手表店 腕表店 名表 钟表 watch',
  beauty: '香水 彩妆 化妆品 香氛 perfume',
  luxury: '奢饰品 奢侈品店 奢侈品 皮包 箱包 精品店 luxury',
  book: '书籍 书店 图书 book',
  door: '进站 航站楼入口 大门 出口',
  walkway: '传送带 传送梯 平地扶梯 移动步道',
  lift: '垂直电梯 升降机',
  seat: '休息 座位',
  sec: '过安检 核验',
  gate: '登机闸口 gate',
}
const zones = { public: '安检前', airside: '安检后', arrival: '到达与中转' }
const clamp = (v, low, high) => Math.max(low, Math.min(high, v))
const face = 'system-ui, "PingFang SC", sans-serif'
const byName = new Intl.Collator('zh-CN', { numeric: true })
function area({ x, y, f }) {
  if (Math.abs(x) > 279)
    return (x < 0 ? '西' : '东') + (y < -157 ? '六' : y > 421 ? '四' : y > 95 && y < 215 ? '五' : '') + '指廊'
  if (y < -116) return '北指廊'
  return f === 3 && y < -46 ? '安检后大厅' : ['', '到达厅', '中转厅', '出发厅', '餐饮平台'][f]
}

function indexFloor(data, floor, pois) {
  const entries = [],
    grouped = new Map()
  // Each desk island, screening line and baggage belt has multiple interaction
  // poses in the viewer. Keep one reachable pose and one directory listing.
  const islands = new Map()
  for (const s of data.spots)
    if (s.t === 'check' && s.n.includes('岛')) islands.set(Math.round(s.x / 35), s.n[0])
  data.spots.forEach((s, i) => {
    if (s.f !== floor) return
    const id = 'p' + i,
      poi = pois[id],
      kind = poi?.category || s.t
    const group = poi
      ? ['coffee', 'food'].includes(kind)
        ? 'food'
        : 'shop'
      : kind === 'gate'
        ? 'gate'
        : ['door', 'lift', 'walkway'].includes(kind)
          ? 'move'
          : 'help'
    let key,
      name = poi?.name || s.n,
      sub = area(s)
    if (s.t === 'check') {
      if (s.n !== '自助值机') return
      name = islands.get(Math.round(s.x / 35)) + ' 岛值机'
      key = name
      sub = '自助值机 · 人工柜台'
    } else if (kind === 'seat') key = kind + Math.round(s.x / 45) + '/' + Math.round(s.y / 45)
    else if (kind === 'board') key = kind + Math.round(s.x) + '/' + Math.round(s.y / 2)
    else if (kind === 'sec' || kind === 'bag') key = name
    if (key && grouped.has(key)) {
      const entry = grouped.get(key)
      entry.count++
      if (kind === 'sec' && (s.x === -111 || s.x === 139)) Object.assign(entry, s, { name, id })
      return
    }
    if (kind === 'gate') name = s.n + ' 登机口'
    if (kind === 'walkway') sub += ' · ' + (s.end > s.y ? '向南' : '向北')
    if (kind === 'door') sub = floor === 3 ? '出发入口' : '到达出口'
    if (kind === 'lift') sub += ' → ' + s.to + 'F' + (Math.abs(s.f - s.to) === 1 ? ' · 可体验模拟扶梯' : '')
    if (poi) sub = zones[poi.zone] + ' · ' + categories[kind] + ' · ' + area(s)
    const entry = { ...s, id, name, sub, group, kind, poi, count: 1, color: groups[group][2] }
    if (key) grouped.set(key, entry)
    entries.push(entry)
  })
  return entries
}

const controls = [
  ['plus', '放大'],
  ['minus', '缩小'],
  ['fit', '整层视图'],
  ['center', '定位到我'],
]
function shell() {
  return `
    <header class="atlas-header">
      <div class="atlas-title">${icon('map')}<div><strong id="atlas-title">楼层地图</strong><small>白云机场 T2 · 模拟导览</small></div></div>
      <div id="levels" role="group" aria-label="切换楼层"></div>
      <button type="button" id="atlas-plan">${icon('route')}<span>路线规划</span></button>
      <button type="button" class="close" aria-label="关闭地图">${icon('close')}</button>
    </header>
    <div class="atlas-body">
      <div class="atlas-left">
        <div class="atlas-stage">
          <canvas id="map" tabindex="0" aria-label="交互地图，可拖动、滚轮或双指缩放，使用方向键平移"></canvas>
          <div id="atlas-level"></div><div class="atlas-north">N<svg width="16" height="19" viewBox="0 0 16 19" aria-hidden="true"><path d="M8 0 16 19 8 14 0 19Z" fill="currentColor"/><path d="M8 0v14l8 5Z" fill="#7b99b6"/></svg></div>
          <div class="atlas-controls">${controls.map(([id, title]) => '<button type="button" data-action="' + id + '" title="' + title + '" aria-label="' + title + '">' + icon(id) + '</button>').join('')}</div>
          <div id="atlas-scale"></div>
          <div id="atlas-detail" hidden></div>
          <div id="atlas-info" role="status"></div>
        </div>
        <div class="atlas-shortcuts"><span>快速前往</span><div id="places"></div></div>
      </div>
      <aside class="atlas-aside">
        <label class="atlas-search">${icon('search')}<input type="search" id="atlas-search" placeholder="搜索全楼商店、设施、登机口" aria-label="搜索全楼商店、设施、登机口" autocomplete="off"/></label>
        <div id="atlas-filters" role="group" aria-label="设施类别"></div>
        <div class="atlas-count"><span id="atlas-count"></span><button type="button" id="atlas-stops"></button></div>
        <div id="atlas-results" tabindex="0" aria-label="设施列表"></div>
      </aside>
    </div>`
}

export function createAtlas({
  picker,
  data,
  pois,
  place,
  labels,
  go,
  gateSpot,
  open,
  state,
  addStop,
  chooseGate,
  chooseEntry,
  planner,
  valid,
}) {
  picker.classList.add('atlas')
  picker.setAttribute('aria-labelledby', 'atlas-title')
  picker.innerHTML = shell()
  const find = (id) => picker.querySelector('#' + id)
  const canvas = find('map'),
    ctx = canvas.getContext('2d'),
    search = find('atlas-search')
  const list = find('atlas-results'),
    detail = find('atlas-detail'),
    info = find('atlas-info')
  const floors = [1, 2, 3, 4]
  const entries = floors.flatMap((f) => indexFloor(data, f, pois))
  const paths = {},
    bounds = {}
  for (const f of floors) {
    const path = (paths[f] = new Path2D()),
      coords = data.maps[f].flat(2)
    for (const group of data.maps[f])
      for (const ring of group) {
        ring.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)))
        path.closePath()
      }
    const xs = coords.map((p) => p[0]),
      ys = coords.map((p) => p[1])
    bounds[f] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
  }

  let floor = 3,
    filter = 'all',
    selected = null,
    hover = null,
    onlyStops = false
  let w = 0,
    h = 0,
    pixel = 1,
    scale = 1,
    cx = 0,
    cy = 0,
    minScale = 1
  let markers = [],
    rows = [],
    timer,
    frame
  const project = (x, y) => [(x - cx) * scale + w / 2, (y - cy) * scale + h / 2]
  const unproject = (x, y) => [(x - w / 2) / scale + cx, (y - h / 2) / scale + cy]
  const note = (text) => {
    clearTimeout(timer)
    info.textContent = text
    timer = setTimeout(() => info.replaceChildren(), 2500)
  }
  const btn = (html, fn, label) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.innerHTML = html
    b.onclick = fn
    if (label) b.setAttribute('aria-label', label)
    return b
  }
  const near = (e) => {
    const s = state()
    return s.floor === e.f ? Math.hypot(e.x - s.x, e.y - s.y) : Infinity
  }
  const picked = (e, s) => s.stops.includes(e.id) || (e.t === 'gate' && e.n === s.gate) || e.id === s.entry
  const blocked = (e, s) =>
    e.poi.zone === 'arrival' || s.stage === 3 || (s.stage === 2 && e.poi.zone === 'public')
  const invalidate = () => {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0
        if (picker.open) draw()
      })
  }
  function centerOn(x, y, zoom = scale) {
    const [a, b, u, v] = bounds[floor]
    cx = clamp(x, a, u)
    cy = clamp(y, b, v)
    scale = clamp(zoom, minScale, Math.max(10, minScale * 10))
    invalidate()
  }
  function resize(fit = false) {
    if (!picker.open) return
    const box = canvas.getBoundingClientRect()
    if (!box.width || !box.height) return
    const [a, b, u, v] = bounds[floor]
    const wasFit = Math.abs(scale - minScale) < 0.001
    w = box.width
    h = box.height
    pixel = Math.min(devicePixelRatio || 1, 2)
    canvas.width = Math.round(w * pixel)
    canvas.height = Math.round(h * pixel)
    minScale = Math.min((w - 52) / (u - a), (h - 62) / (v - b))
    if (fit || wasFit) centerOn((a + u) / 2, (b + v) / 2, minScale)
    else centerOn(cx, cy)
  }
  function zoom(factor, px = w / 2, py = h / 2) {
    const [x, y] = unproject(px, py)
    const z = clamp(scale * factor, minScale, Math.max(10, minScale * 10))
    centerOn(x - (px - w / 2) / z, y - (py - h / 2) / z, z)
  }
  function select(e) {
    const changed = e && floor !== e.f
    selected = e
    if (changed) {
      floor = e.f
      resize(true)
      renderFloor()
    }
    if (e) centerOn(e.x, e.y, Math.max(minScale * 2.4, Math.min(3.2, w / 230), scale))
    for (const row of list.children) row.classList.toggle('atlas-selected', row.dataset.poi === e?.id)
    showDetail()
    invalidate()
  }
  function quick(e) {
    if (e.kind === 'gate') return go(gateSpot(e.n), e.f)
    // Dining seats face a table. Approach from the aisle behind the chair,
    // using the same offset as the model's original dining shortcut.
    if (e.kind === 'seat' && e.n === '餐厅座位')
      return go([e.name, e.x + 0.74, e.y, -Math.PI / 2, -0.25], e.f)
    const back = { walkway: 2, seat: 1.8, check: 2.08, lift: 3.31, sec: 4.29, sky: 3 }[e.kind] || 3.74
    const x = e.x - back * Math.sin(e.a),
      y = e.y + back * Math.cos(e.a)
    if (e.kind === 'board' && valid && !valid(x, y, e.f))
      return go([e.name, e.x - 1.05 * Math.sin(e.a), e.y + 1.05 * Math.cos(e.a), e.a, 0.2], e.f)
    if (go([e.name, x, y, e.a, 0.06], e.f) === false) note('该位置无法落脚，请在地图上选择附近的空地')
  }
  function toggleStop(e) {
    const s = state(),
      adding = !s.stops.includes(e.id)
    if (adding && blocked(e, s)) return note('这家店不在当前出发行程可达范围内')
    if (adding && s.stops.length >= 4) return note('最多选择 4 个途经点，请先移除一站')
    if (addStop(e.id) === false) return note('无法更改途经点，请检查当前行程')
    note((adding ? '已加入 · ' : '已移除 · ') + e.name)
    if (!state().stops.length) onlyStops = false
    refresh(false)
  }
  function showDetail() {
    detail.replaceChildren()
    detail.hidden = !selected
    if (!selected) return
    const e = selected,
      s = state()
    detail.style.setProperty('--accent', e.color)
    detail.innerHTML =
      '<div class="atlas-icon">' +
      icon(e.kind) +
      '</div><div class="atlas-copy"><b>' +
      e.name +
      '</b><span>' +
      e.f +
      'F · ' +
      e.sub +
      '</span></div>'
    const close = btn(icon('close'), () => select(null), '取消选择')
    close.className = 'atlas-dismiss'
    detail.append(close)
    if (e.poi) {
      const desc = document.createElement('div')
      desc.className = 'atlas-merch'
      desc.textContent = e.poi.items.map((i) => i.name).join(' · ') + '　约 ' + e.poi.minutes + ' 分钟'
      detail.append(desc)
    }
    const actions = document.createElement('div')
    actions.className = 'atlas-actions'
    let choice
    if (e.poi) {
      const inTrip = s.stops.includes(e.id),
        disabled = blocked(e, s) && !inTrip
      choice = btn(inTrip ? '移出路线' : disabled ? '仅供漫游' : '加入路线', () => toggleStop(e))
      choice.disabled = disabled
    }
    if (e.kind === 'gate') {
      const locked = s.stage === 3 || (s.stage > 0 && e.n[0] !== s.gate[0])
      choice = btn(e.n === s.gate ? '当前登机口' : locked ? '已锁定出发区' : '设为登机口', () => {
        if (chooseGate(e.n) !== false) {
          note('登机口已更新 · ' + e.n)
          refresh(false)
        }
      })
      choice.disabled = locked || e.n === s.gate
    }
    if (e.kind === 'door' && floor === 3) {
      choice = btn('从这里出发', () => {
        if (chooseEntry(e.id) !== false) picker.close()
      })
      choice.disabled = s.stage !== 0
    }
    if (choice) {
      choice.className = 'atlas-choose'
      actions.append(choice)
    }
    actions.append(btn('快速前往', () => quick(e)))
    detail.append(actions)
  }
  function renderFloor() {
    find('atlas-level').textContent = floor + 'F　' + labels[floor]
    const levels = find('levels'),
      places = find('places')
    const s = state()
    levels.replaceChildren()
    places.replaceChildren()
    for (const f of floors) {
      const b = btn(f + 'F', () => changeFloor(f))
      b.setAttribute('aria-pressed', f === floor)
      b.classList.toggle('atlas-here', f === s.floor)
      b.classList.toggle(
        'atlas-on-route',
        s.steps.some((step) => step.floor === f),
      )
      levels.append(b)
    }
    for (const pt of place[floor]) places.append(btn(pt[0], () => go(pt, floor)))
    places.scrollLeft = 0
  }
  function refresh(reset = true) {
    const query = search.value.toLowerCase().replace(/\s+/g, '')
    const s = state(),
      scroll = list.scrollTop
    const results = entries.filter((e) => {
      if (onlyStops) return s.stops.includes(e.id)
      if (!query) return floor === e.f
      const index = [
        e.name,
        e.sub,
        terms[e.kind],
        categories[e.kind],
        groups[e.group][0],
        e.f + 'F',
        labels[e.f],
        ...(e.poi?.items || []).map((i) => i.name),
      ]
      return index.join(' ').toLowerCase().replace(/\s+/g, '').includes(query)
    })
    const filters = find('atlas-filters')
    filters.replaceChildren()
    for (const [k, [label, glyph, color]] of Object.entries(groups)) {
      const b = btn(
        icon(glyph) + label,
        () => {
          filter = k
          onlyStops = false
          selected = null
          hover = null
          refresh()
        },
        label,
      )
      b.style.setProperty('--accent', color)
      b.setAttribute('aria-pressed', !onlyStops && filter === k)
      b.dataset.group = k
      filters.append(b)
    }
    rows = results.filter((e) => filter === 'all' || e.group === filter)
    const distances = new Map(rows.map((e) => [e, near(e)]))
    // Feature actionable stops first. Keep seating banks and individual
    // display screens from crowding the top of the directory.
    const sort = (e) => {
      const d = distances.get(e)
      const tier = picked(e, s)
        ? -1
        : e.poi
          ? 0
          : e.kind === 'board' || e.kind === 'seat'
            ? 3
            : e.kind === 'gate'
              ? 2
              : 1
      return (d === Infinity ? 10000 + e.f : Math.min(900, d)) + tier * 1000
    }
    rows.sort((a, b) =>
      onlyStops
        ? s.stops.indexOf(a.id) - s.stops.indexOf(b.id)
        : filter === 'gate'
          ? byName.compare(a.name, b.name)
          : sort(a) - sort(b) || byName.compare(a.name, b.name),
    )
    find('atlas-count').textContent =
      (onlyStops ? '已选途经点' : query ? '全楼搜索' : floor + 'F · ' + labels[floor]) + '  /  ' + rows.length
    const stops = find('atlas-stops')
    stops.textContent = onlyStops ? '返回全部' : '途经点 ' + s.stops.length + '/4'
    stops.disabled = !s.stops.length
    list.replaceChildren()
    if (!rows.length) {
      const empty = document.createElement('p')
      empty.textContent = query ? '未找到设施，可尝试其他名称或类别。' : '本层暂无该类设施，试试切换楼层。'
      list.append(empty)
    }
    for (const e of rows) {
      const row = document.createElement('div')
      row.className = 'atlas-row'
      row.dataset.poi = e.id
      row.classList.toggle('atlas-selected', selected === e)
      row.style.setProperty('--accent', e.color)
      const distance = distances.get(e),
        hint = Number.isFinite(distance) ? '约 ' + Math.round(distance) + ' m' : e.f + 'F'
      const suffix = e.poi ? e.poi.minutes + ' 分钟' : e.kind === 'seat' ? e.count + ' 座' : ''
      const subtitle = e.sub + (suffix ? ' · ' + suffix : '')
      const text = btn(
        '<span class="atlas-icon">' +
          icon(e.kind) +
          '</span><span class="atlas-copy"><b>' +
          e.name +
          '</b><span>' +
          subtitle +
          '</span></span><span class="atlas-dist">' +
          hint +
          '</span>',
        () => select(e),
        '地图定位 ' + e.name + ' ' + e.f + 'F ' + e.sub,
      )
      text.className = 'atlas-item'
      text.title = '查看位置 · 距离按直线估算'
      row.append(text)
      if (e.poi && (!blocked(e, s) || s.stops.includes(e.id))) {
        const on = s.stops.includes(e.id)
        const add = btn(
          icon(on ? 'done' : 'plus'),
          () => toggleStop(e),
          (on ? '移除途经点 ' : '加入路线 ') + e.name + ' ' + e.id,
        )
        add.className = 'atlas-add'
        add.title = on ? '移出路线' : '加入路线'
        add.setAttribute('aria-pressed', on)
        row.append(add)
      } else if (picked(e, s))
        row.insertAdjacentHTML('beforeend', '<span class="atlas-mark">' + icon('done') + '</span>')
      list.append(row)
    }
    list.scrollTop = reset ? 0 : scroll
    showDetail()
    invalidate()
  }
  function changeFloor(f) {
    floor = f
    filter = 'all'
    onlyStops = false
    hover = null
    selected = null
    search.value = ''
    info.replaceChildren()
    renderFloor()
    refresh()
    resize(true)
  }

  function draw() {
    const s = state(),
      g = ctx
    g.setTransform(pixel, 0, 0, pixel, 0, 0)
    g.clearRect(0, 0, w, h)
    g.lineCap = 'round'
    g.lineJoin = 'round'
    g.save()
    g.translate(...project(0, 0))
    g.scale(scale, scale)
    const path = paths[floor]
    g.fillStyle = '#2b4966'
    g.fill(path, 'evenodd')
    g.strokeStyle = '#7fa4c4'
    g.lineWidth = 1.35 / scale
    g.stroke(path)
    g.save()
    g.clip(path, 'evenodd')
    g.fillStyle = '#4c6d8c'
    for (const [x, y, a, b, angle] of data.obstacles[floor]) {
      if (angle) {
        g.save()
        g.translate(x, y)
        g.rotate(angle)
        g.fillRect(-a / 2, -b / 2, a, b)
        g.restore()
      } else g.fillRect(x - a / 2, y - b / 2, a, b)
    }
    g.restore()
    for (const step of s.steps)
      if (step.floor === floor) {
        const pts = step === s.steps[0] && s.route ? [[s.x, s.y], ...s.route] : step.path_xy
        if (!pts?.length) continue
        g.beginPath()
        for (const p of pts) g.lineTo(...p)
        g.lineWidth = 6 / scale
        g.strokeStyle = '#0e2038'
        g.stroke()
        g.lineWidth = 3.5 / scale
        g.strokeStyle = '#ffdb70'
        g.stroke()
        if (step.kind === 'walkway' && step.exit_xy) {
          g.beginPath()
          g.moveTo(...pts.at(-1))
          g.lineTo(...step.exit_xy)
          g.setLineDash([4 / scale, 5 / scale])
          g.stroke()
          g.setLineDash([])
        }
        g.beginPath()
        g.arc(...pts.at(-1), 4 / scale, 0, 2 * Math.PI)
        g.fillStyle = '#ffdb70'
        g.fill()
      }
    g.restore()
    const metres = [1, 2, 5, 10, 20, 50, 100, 200, 500].filter((n) => n * scale <= 90).at(-1) || 1
    find('atlas-scale').style.width = metres * scale + 'px'
    find('atlas-scale').textContent = metres + ' m'
    const used = [
      [0, 0, 140, 47],
      [w - 52, 0, w, 55],
      [w - 58, h - 184, w, h],
      [0, h - 43, 108, h],
    ]
    if (!detail.hidden) used.push([0, h - detail.offsetHeight - 21, detail.offsetWidth + 24, h])
    function fits(x, y, u, v) {
      return (
        x > 3 &&
        u < w - 3 &&
        y > 3 &&
        v < h - 3 &&
        !used.some(([a, b, c, d]) => x < c && y < d && u > a && v > b)
      )
    }
    markers = []
    g.font = '600 12px ' + face
    g.textBaseline = 'middle'
    if (floor === s.floor) {
      const [x, y] = project(s.x, s.y)
      used.push([x - 16, y - 16, x + 16, y + 16])
      const label = [
        [x - 30, y + 19],
        [x - 30, y - 39],
        [x + 19, y - 10],
        [x - 79, y - 10],
      ].find(([l, t]) => fits(l - 1, t - 1, l + 61, t + 21))
      if (label) {
        const [l, t] = label
        used.push([l - 1, t - 1, l + 61, t + 21])
        g.fillStyle = '#1769b4'
        g.beginPath()
        g.roundRect(l, t, 60, 20, 6)
        g.fill()
        g.fillStyle = 'white'
        g.fillText('当前位置', l + 6, t + 10)
      }
      g.save()
      g.translate(x, y)
      g.rotate(s.yaw)
      g.fillStyle = '#8acfff45'
      g.beginPath()
      g.moveTo(0, 0)
      g.arc(0, 0, 48, -2.19, -0.96)
      g.fill()
      g.fillStyle = '#1688ff'
      g.strokeStyle = 'white'
      g.lineWidth = 2.5
      g.beginPath()
      g.moveTo(0, -12)
      g.lineTo(9, 9)
      g.lineTo(0, 6)
      g.lineTo(-9, 9)
      g.closePath()
      g.fill()
      g.stroke()
      g.restore()
    }
    const priority = (e) =>
      e === selected
        ? 12
        : e === hover
          ? 11
          : picked(e, s)
            ? 10
            : e.kind === 'sec'
              ? 8
              : e.kind === 'lift'
                ? 7
                : e.poi
                  ? 6
                  : e.kind === 'gate'
                    ? 5
                    : e.kind === 'door'
                      ? 4
                      : e.kind === 'check'
                        ? 3
                        : e.kind === 'seat' || e.kind === 'board'
                          ? 1
                          : 2
    const pins = rows.filter((e) => e.f === floor).sort((a, b) => priority(b) - priority(a))
    // Draw labels only where they fit. The directory always keeps every result.
    for (const e of pins) {
      const [x, y] = project(e.x, e.y)
      if (floor === s.floor && e !== selected && Math.hypot(e.x - s.x, e.y - s.y) * scale < 22) continue
      if (x < 0 || x > w || y < 0 || y > h) continue
      const main = priority(e) >= 10,
        r = main ? 12 : 9
      if (e !== selected && !fits(x - r - 1, y - r - 1, x + r + 1, y + r + 1)) {
        if (fits(x - 2, y - 2, x + 2, y + 2)) {
          g.fillStyle = e.color
          g.beginPath()
          g.arc(x, y, 2.5, 0, Math.PI * 2)
          g.fill()
          markers.push({ e, x, y, r: 5 })
        }
        continue
      }
      const tag = e.kind === 'gate' ? e.n : e.name
      const tw = g.measureText(tag).width + 12
      const accent = main ? '#ffdc78' : e.color
      const marker = { e, x, y, r: r + 2 }
      markers.push(marker)
      used.push([x - r - 1, y - r - 1, x + r + 1, y + r + 1])
      if (main || priority(e) > 1 || filter !== 'all' || scale > minScale * 2) {
        const slots = [
          [x + r + 3, y - 10],
          [x - tw - r - 3, y - 10],
          [x - tw / 2, y - r - 24],
          [x - tw / 2, y + r + 4],
        ]
        const slot = slots.find(([l, t]) => fits(l - 2, t - 2, l + tw + 2, t + 22))
        if (slot) {
          const [l, t] = slot
          marker.rect = [l, t, l + tw, t + 20]
          used.push([l - 2, t - 2, l + tw + 2, t + 22])
          g.fillStyle = main ? accent : '#0a1a2deb'
          g.beginPath()
          g.roundRect(l, t, tw, 20, 6)
          g.fill()
          g.fillStyle = main ? '#0d2033' : '#edf5ff'
          g.fillText(tag, l + 6, t + 10)
        }
      }
      g.save()
      g.translate(x, y)
      g.lineWidth = main ? 2.5 : 1.5
      g.strokeStyle = main ? '#fff' : '#0a192e'
      g.fillStyle = accent
      g.beginPath()
      g.arc(0, 0, r, 0, Math.PI * 2)
      g.fill()
      g.stroke()
      g.scale(r / 16, r / 16)
      g.translate(-12, -12)
      g.strokeStyle = '#10233c'
      g.lineWidth = 2.2
      g.stroke(glyphs[e.kind])
      g.restore()
    }
  }
  function hit(x, y) {
    return markers.find(
      ({ x: a, y: b, r, rect }) =>
        Math.hypot(x - a, y - b) < r + 2 ||
        (rect && x >= rect[0] && y >= rect[1] && x <= rect[2] && y <= rect[3]),
    )?.e
  }
  function tap(x, y) {
    const entry = hit(x, y)
    if (entry) return select(entry)
    if (selected) return select(null)
    const [a, b] = unproject(x, y)
    if (valid && !valid(a, b, floor)) return note('请在可行走区域选择落点')
    if (go(['自由落点', a, b], floor) === false) note('请在可行走区域选择落点')
  }

  const pointers = new Map()
  const toLocal = (e) => {
    const box = canvas.getBoundingClientRect()
    return [e.clientX - box.left, e.clientY - box.top]
  }
  let drag = false
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, toLocal(e))
    drag = pointers.size > 1
    hover = null
  }
  canvas.onpointermove = (e) => {
    const [x, y] = toLocal(e),
      prev = pointers.get(e.pointerId)
    if (!prev) {
      const over = hit(x, y)
      if (over !== hover) {
        hover = over
        canvas.style.cursor = over ? 'pointer' : 'grab'
        canvas.title = over?.name || '拖动平移 · 缩放查看详情 · 点按空地快速前往'
        invalidate()
      }
      return
    }
    if (pointers.size === 2) {
      const [a, b] = Array.from(pointers.values()).find((pt) => pt !== prev)
      zoom(
        Math.hypot(a - x, b - y) / Math.max(1, Math.hypot(a - prev[0], b - prev[1])),
        (a + x) / 2,
        (b + y) / 2,
      )
    } else {
      if (!drag && Math.hypot(x - prev[0], y - prev[1]) < 4) return
      drag = true
      centerOn(cx + (prev[0] - x) / scale, cy + (prev[1] - y) / scale)
    }
    pointers.set(e.pointerId, [x, y])
  }
  canvas.onpointerup = (e) => {
    const had = pointers.delete(e.pointerId)
    if (had && !drag) tap(...toLocal(e))
  }
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => pointers.delete(e.pointerId)
  canvas.onpointerleave = () => {
    hover = null
    invalidate()
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    zoom(Math.exp(clamp(-e.deltaY * 0.002, -0.45, 0.45)), ...toLocal(e))
  }
  canvas.onkeydown = (e) => {
    const v = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
    if (v) {
      e.preventDefault()
      centerOn(cx + (v[0] * 48) / scale, cy + (v[1] * 48) / scale)
    }
    if (e.key === '+' || e.key === '=') zoom(1.6)
    if (e.key === '-') zoom(0.625)
  }
  picker.querySelector('.close').onclick = () => picker.close()
  picker.querySelector('.atlas-controls').onclick = (e) => {
    const name = e.target.closest('button')?.dataset.action
    if (name === 'plus' || name === 'minus') zoom(name === 'plus' ? 1.6 : 0.625)
    if (name === 'fit') {
      select(null)
      resize(true)
    }
    if (name === 'center') {
      const s = state()
      changeFloor(s.floor)
      centerOn(s.x, s.y, Math.max(minScale * 2.2, 2.3))
    }
  }
  search.onkeydown = (e) => {
    e.stopPropagation()
    if (!e.isComposing && e.key === 'Enter' && rows.length) {
      e.preventDefault()
      select(rows[0])
      search.blur()
    }
  }
  search.oninput = () => {
    selected = null
    hover = null
    onlyStops = false
    filter = 'all'
    refresh()
  }
  find('atlas-stops').onclick = () => {
    onlyStops = !onlyStops
    search.value = ''
    filter = 'all'
    selected = null
    hover = null
    refresh()
  }
  find('atlas-plan').onclick = () => {
    picker.close()
    planner()
  }
  picker.addEventListener('close', () => {
    pointers.clear()
    clearTimeout(timer)
  })
  new ResizeObserver(() => resize()).observe(canvas)
  function map() {
    if (picker.open) {
      picker.close()
      return
    }
    document.getElementById('panel')?.close()
    open(picker)
    changeFloor(state().floor)
  }
  map.refresh = () => {
    if (picker.open) invalidate()
  }
  return map
}
