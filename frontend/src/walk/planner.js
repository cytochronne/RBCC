// Model-local metres only. The old 2D overview has a different origin and different gates.
import * as T from 'three'

export async function solve(position, options, signal) {
  const response = await fetch('/api/v2/walk/plan', {
    method:'POST', signal, headers:{'Content-Type':'application/json'},
    body:JSON.stringify({...position, ...options})
  })
  const result = await response.json()
  if (!response.ok) throw Error(result.detail || '暂时无法规划行程')
  if (result.version !== 'T2Walk-358ee06') throw Error('地图版本已更新，请刷新后重试。')
  return result
}

const el = id => document.getElementById(id)
const minutes = s => Math.ceil(Math.abs(s)/60)+' 分钟'
export function describe(step) {
  if (step.kind === 'lift') return step.name+' → '+step.to_floor+'F'
  if (step.kind === 'gate') return step.name+' 登机口'
  return step.name
}

export function showPlanner({position, options, gates, begin, cancel, panel, active}) {
  const content = el('content')
  content.replaceChildren(el('plan-template').content.cloneNode(true))
  const form = el('plan-form'), result = el('plan-result'), button = el('begin-guide')
  for (const gate of gates) {
    const option = new Option(gate.n+'　·　'+gate.f+'F', gate.n)
    // A different departure zone requires going through the other checkpoint.
    option.disabled = position.stage > 0 && gate.n[0] !== options.gate[0]
    el('walk-gate').add(option)
  }
  el('walk-gate').value = options.gate
  el('walk-time').value = options.minutes_left
  el('walk-speed').value = options.speed
  el('walk-coffee').checked = options.coffee
  el('walk-from').textContent = position.floor+'F 当前位置　/　'+['待值机','已值机','已过安检'][position.stage]
  el('end-guide').hidden = !active
  el('end-guide').onclick = () => { panel.close(); cancel() }
  let controller, plan, settings, timer
  const dispose = () => {controller?.abort();clearTimeout(timer)}
  // A ticket action can reopen the same dialog before its queued close event.
  function closePreview() {
    if (panel.open && result.isConnected) return
    panel.removeEventListener('close', closePreview)
    dispose()
  }
  panel.addEventListener('close', closePreview)

  async function preview() {
    const {signal} = controller = new AbortController()
    settings = {
      gate:el('walk-gate').value, minutes_left:Number(el('walk-time').value),
      speed:Number(el('walk-speed').value), coffee:el('walk-coffee').checked,
      buffer_min:options.buffer_min
    }
    try {
      plan = await solve(position, settings, signal)
      if (signal.aborted || !result.isConnected) return
      const {schedule:s, steps} = plan
      const risk = s.status === 'late' ? '预计晚到 '+minutes(s.margin_s) :
        '预计提前 '+Math.floor(s.margin_s/60)+' 分钟'+(s.status==='tight'?'，余量不足':'')
      const headline = document.createElement('div')
      headline.className = 'plan-summary '+s.status
      const stats = document.createElement('strong')
      stats.textContent = 'PAJP　'+Math.round(plan.distance_m)+' m　·　'+minutes(s.elapsed_s)
      const margin = document.createElement('span')
      margin.textContent = risk
      headline.append(stats,margin)
      const list = document.createElement('ol')
      for (const step of steps) {
        const li = document.createElement('li')
        const caption = document.createElement('span')
        caption.textContent = step.floor+'F　'+describe(step)
        const estimate = document.createElement('span')
        estimate.textContent = Math.round(step.distance_m)+' m'+(step.service_s?'　+ '+(step.service_s<60?step.service_s+' 秒':minutes(step.service_s)):'')
        li.append(caption,estimate);list.append(li)
      }
      result.replaceChildren(headline,list)
      if (s.excluded.length) result.append('已略过咖啡停留，优先留出登机时间。')
      button.disabled = false
    } catch (err) {
      if (!signal.aborted) result.textContent = err.message+' 请检查后端后重试。'
    }
  }
  form.oninput = () => {
    dispose()
    button.disabled = true
    result.textContent = form.checkValidity() ? '正在计算路线…' : '请输入 0 至 1440 之间的整数分钟。'
    if (form.checkValidity()) timer = setTimeout(preview,130)
  }
  form.onsubmit = event => {
    event.preventDefault()
    if (button.disabled) return
    panel.close()
    begin(plan,settings)
  }
  preview()
}

// A disposable navigation overlay only. It never modifies the original GLB,
// lighting or floor reflectors. Depth testing hides it behind model geometry.
export function guidanceLine(scene) {
  const material = new T.MeshBasicMaterial({
    color:0xffd260, transparent:true, opacity:.92, side:T.DoubleSide, depthWrite:false
  })
  const line = new T.Mesh(new T.BufferGeometry(), material)
  line.renderOrder = 2
  line.visible = false
  scene.add(line)
  return {
    show(on) {line.visible = on && !!line.geometry.attributes.position},
    set(points) {
      const vertices = []
      for (let i=1;i<points.length;i++) {
        const [x,y]=points[i-1], [u,v]=points[i], len=Math.hypot(u-x,v-y)
        if (len<.005) continue
        const dx=(u-x)/len,dy=(v-y)/len
        const p=(s,r)=>[x+s*dx-r*dy,.038,y+s*dy+r*dx]
        const a=p(0,-.07),b=p(0,.07),c=p(len,-.07),d=p(len,.07)
        vertices.push(...a,...b,...c,...b,...d,...c)
        for (let t=1;t<len;t+=3.25)
          vertices.push(...p(t,0),...p(t-.43,-.24),...p(t-.43,.24))
      }
      line.geometry.dispose()
      line.geometry=new T.BufferGeometry()
      if (vertices.length) line.geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
      this.show(true)
    }
  }
}
