// The camera's zero yaw is north. Both its positive yaw and a positive turn
// point clockwise in local (east, south) metres.
const angle = ([x, y], [u, v]) => Math.atan2(u - x, y - v)
const delta = (radians) => Math.atan2(Math.sin(radians), Math.cos(radians))
const distance = ([x, y], [u, v]) => Math.hypot(u - x, v - y)
const metres = (n) => Math.ceil(n) + ' m'

function place(step) {
  if (step.kind === 'gate') return step.name + ' 登机口'
  if (step.kind === 'lift') return step.name + ' → ' + step.to_floor + 'F'
  return step.name
}

function instructions({ x, y, yaw, active, route, auto }) {
  const here = [x, y]
  const facing = delta((route.length ? angle(here, route[0]) : active.yaw) - yaw)
  if (!route.length) {
    const align = Math.abs(facing) > 0.8
    return {
      icon: align ? 'straight' : 'arrived',
      rotation: align ? facing : 0,
      cue: align ? '点击对准设施' : '已到达',
      remaining: 0,
    }
  }

  // Use the planned approach to classify a bend. A small sideways step near
  // the corner must not turn a left instruction into a right instruction.
  let remaining = distance(here, route[0]),
    turn
  const origin = active.path_xy[active.path_xy.length - route.length - 1] || here
  for (let i = 0; i < route.length - 1; i++) {
    const a = i ? route[i - 1] : origin,
      b = route[i],
      c = route[i + 1]
    const change = delta(angle(b, c) - angle(a, b))
    // Suppress minor bends around fixtures. The floor ribbon still shows them.
    if (!turn && Math.abs(change) > 0.43 && distance(a, b) > 0.3 && distance(b, c) > 0.3) {
      turn = { at: remaining, direction: change > 0 ? 'right' : 'left' }
    }
    remaining += distance(b, c)
  }
  if (!auto && Math.abs(facing) > 0.6) {
    const cue = Math.abs(facing) > 2.5 ? '请转身' : facing > 0 ? '请向右转' : '请向左转'
    return { icon: 'straight', rotation: facing, cue, remaining }
  }
  if (turn) {
    const cue =
      (turn.at < 1.5 ? '前方' : metres(turn.at) + ' 后') + (turn.direction === 'right' ? '右转' : '左转')
    return { icon: turn.direction, rotation: 0, cue, remaining }
  }
  return {
    icon: 'straight',
    rotation: auto ? 0 : facing,
    remaining,
    cue: remaining < 2 ? '即将到达' : '沿金线前进 ' + metres(remaining),
    direct: remaining >= 2,
  }
}

function write(node, value) {
  if (node.textContent !== value) node.textContent = value
}

// Keep the same DOM nodes while the camera moves. The viewer owns activation
// and cancellation and calls paint(null) to fully clear the target.
export function createWayfinding(target) {
  const card = document.createElement('span')
  card.className = 'wf-card'
  card.innerHTML = `
    <span class="wf-icon" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">
        <path class="wf-straight" d="M16 26V6m-9 9 9-9 9 9"/>
        <path class="wf-bend" d="M8 26v-9q0-6 6-6h11m-7-7 7 7-7 7"/>
        <path class="wf-arrived" d="m6 16 7 7 13-14"/>
      </svg>
    </span>
    <span class="wf-main">
      <span class="wf-instruction"><span class="wf-cue"></span><span class="wf-action"><kbd>E</kbd><span>互动</span></span></span>
      <span class="wf-location"><span class="wf-floor"></span><span class="wf-stop"></span><span class="wf-distance"></span></span>
    </span>
    <span class="wf-next"><span class="wf-after"></span><span class="wf-upcoming"></span></span>
    <span class="wf-meter" aria-hidden="true"></span>`
  const find = (cls) => card.querySelector('.wf-' + cls)
  const arrow = find('straight'),
    cue = find('cue'),
    stop = find('stop'),
    floor = find('floor')
  const left = find('distance'),
    next = find('next'),
    after = find('after'),
    upcoming = find('upcoming')
  const meter = find('meter')
  target.classList.add('wf')
  target.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      event.stopPropagation()
      if (!event.repeat) target.click()
    }
  })
  return function paint(state) {
    if (!state?.active) {
      target.replaceChildren()
      target.removeAttribute('tabindex')
      return
    }
    if (card.parentNode !== target) {
      target.replaceChildren(card)
      target.tabIndex = 0
    }
    const { active, steps, auto } = state
    const nav = instructions(state)
    if (card.dataset.icon !== nav.icon) card.dataset.icon = nav.icon
    arrow.style.transform = 'rotate(' + nav.rotation + 'rad)'
    write(cue, nav.cue)
    write(floor, active.floor + 'F')
    write(stop, place(active))
    write(left, nav.direct || !nav.remaining ? '' : '· ' + metres(nav.remaining))
    const following = steps?.[1]
    next.hidden = !following
    if (following) {
      write(after, (auto && nav.remaining ? '自动行走 · ' : '') + '下一站')
      write(upcoming, following.floor + 'F ' + place(following))
    }
    const progress = 1 - Math.min(1, nav.remaining / (active.distance_m || 1))
    meter.style.transform = 'scaleX(' + progress + ')'
  }
}
