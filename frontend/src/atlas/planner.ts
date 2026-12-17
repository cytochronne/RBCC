import {
  node,
  places,
  adj,
  links,
  search,
  terminalOf,
  sceneName,
  type Mode,
  type Link,
  type Scene,
  type Place,
} from "./network";

export type Options = {
  from: string;
  to: string;
  via: string;
  accessible: boolean;
  checked: boolean;
  bag: boolean;
  transfer: "fast" | "shuttle" | "train";
  counter: string;
  window: number;
  closed: string[];
};
export const sample: Options = {
  from: "metro",
  to: "T3-gate-E02",
  via: "",
  accessible: false,
  checked: false,
  bag: true,
  transfer: "shuttle",
  counter: "",
  window: 1,
  closed: [],
};
export type Step = {
  name: string;
  detail: string;
  mode: Mode;
  s: Scene;
  point: string;
  minutes: number;
  edges: Link[];
};
export type Trip = { steps: Step[]; edges: Link[]; time: number; error: string };
export function allowed(e: Link, o: Options) {
  if (e.system && o.closed.includes(e.system)) return false;
  if (o.accessible && !e.stepFree) return false;
  if (e.mode === "shuttle" && o.transfer === "train") return false;
  if (
    ((e.a === "east" && e.b === "north") || (e.b === "east" && e.a === "north")) &&
    o.transfer === "shuttle"
  )
    return false;
  // Do not send a passenger out of the airport to change terminals.
  const boundary = ["localBus", "metroCity", "coachCity", "highway", "huadu", "pazhou"];
  if (boundary.includes(e.b) && ![o.to, o.via].includes(e.b)) return false;
  if (e.mode === "belt" && o.closed.includes("belts")) return false;
  return true;
}
function cost(e: Link, o: Options) {
  return e.min * (o.accessible && e.mode === "walk" ? 1.33 : 1);
}
// Nonnegative weights, direction and same-node cut points are preserved across changes of floor.
function shortest(from: string, to: string, o: Options) {
  if (!node[from] || !node[to]) return;
  const dist = new Map([[from, 0]]),
    prev = new Map<string, Link>(),
    queue = new Set([from]);
  while (queue.size) {
    let id = "",
      best = Infinity;
    for (const q of queue)
      if (dist.get(q)! < best) {
        best = dist.get(q)!;
        id = q;
      }
    queue.delete(id);
    if (id === to) {
      const path: Link[] = [];
      while (id !== from) {
        const e = prev.get(id)!;
        path.unshift(e);
        id = e.a;
      }
      return path;
    }
    for (const e of adj[id]) {
      if (!allowed(e, o)) continue;
      const time = best + cost(e, o);
      if (time < (dist.get(e.b) ?? Infinity)) {
        dist.set(e.b, time);
        prev.set(e.b, e);
        queue.add(e.b);
      }
    }
  }
}
export function getBank(o: Options) {
  const goal = node[o.to],
    origin = node[o.from];
  if (
    !goal ||
    goal.k !== "gate" ||
    !origin ||
    origin.s.endsWith("-air") ||
    origin.k === "security" ||
    origin.k === "border"
  )
    return;
  const t = terminalOf(goal.s);
  if (!goal.intl && o.checked && !o.bag) return;
  const possible = (p?: Place) =>
    p?.k === "counter" && p.intl === goal.intl && terminalOf(p.s) === t;
  const chosen = [node[o.counter], node[o.via], origin].find(possible);
  return chosen ?? node[t + "-" + (goal.intl ? "J" : "D")];
}
export function windows(o: Options) {
  if (o.accessible) return [15, 16];
  if (o.checked && o.bag && !node[o.to]?.intl) return [9, 10, 11, 12];
  return [1, 2, 3, 4, 5, 6, 7, 8];
}
export function route(o: Options): Trip {
  const fail = (error: string): Trip => ({ steps: [], edges: [], time: 0, error });
  const start = node[o.from],
    goal = node[o.to],
    via = node[o.via];
  if (!start || !goal || (o.via && !via))
    return fail("点位不在当前路网。T1 已停用，请选择 T2 或 T3。");
  if (o.from === o.to && !via) return fail("已在目的地，请选择另一个起点或终点。");
  if (start.k === "gate" && goal.s !== start.s)
    return fail("登机口属于安检后区域。要模拟落地离场，请选择对应航站楼的“到达”作为起点。");
  const bank = getBank(o),
    steps: Step[] = [],
    edges: Link[] = [];
  let time = 0,
    at = o.from;
  const tasks = [via, bank, goal].filter((p): p is Place => !!p);
  if (via && bank && (via.s.endsWith("-air") || via.k === "security" || via.k === "border"))
    tasks.splice(0, 2, bank, via);
  const seen = new Set<string>();
  for (const target of tasks) {
    if (seen.has(target.id)) continue;
    seen.add(target.id);
    const part = shortest(at, target.id, o);
    if (!part && o.transfer === "shuttle" && o.closed.includes("bus"))
      return fail("接驳巴士已停用。请在偏好设置中改选城际列车或用时优先。");
    if (!part)
      return fail(
        "无法到达「" + target.name + "」。请检查安检分区、单向通行、换乘方式或设备停用设置。",
      );
    at = target.id;
    for (const e of part) {
      const a = node[e.a],
        b = node[e.b],
        last = steps.at(-1);
      const duration = cost(e, o);
      time += duration;
      edges.push(e);
      if (
        last &&
        last.mode === e.mode &&
        a.s === b.s &&
        last.s === a.s &&
        (e.mode === "walk" || (e.mode === "belt" && last.name === e.title))
      ) {
        last.edges.push(e);
        last.minutes += duration;
        last.point = b.id;
        if (b.k !== "path" && e.mode === "walk") last.name = "步行至" + b.name;
        continue;
      }
      let name = e.title || "沿通道步行";
      if (e.mode === "walk" && b.k !== "path" && !e.title) name = "步行至" + b.name;
      if (e.mode === "bus")
        name =
          (e.title.startsWith("公交") ? "公交接驳" : "机场大巴") +
          "至" +
          b.name.replace("机场大巴", "").trim();
      if (e.mode === "metro") name = "地铁 3 号线至" + b.name.split(" · ")[0];
      if (e.mode === "train") name = "城际至" + b.name.split(" · ")[0];
      if (e.mode === "shuttle") name = "接驳巴士至 " + b.name.slice(0, 2);
      if (e.mode === "lift" || e.mode === "escalator")
        name = e.title + " → " + sceneName(b.s).split(" · ")[1];
      if (e.mode === "security" && o.accessible) name += " · 宽通道";
      steps.push({
        name,
        mode: e.mode,
        point: b.id,
        s: b.s,
        minutes: duration,
        edges: [e],
        detail: a.s === b.s ? sceneName(b.s) : sceneName(a.s) + " → " + sceneName(b.s),
      });
    }
    if (target === bank) {
      const range = windows(o),
        w = range.includes(o.window) ? o.window : range[0];
      const min = (o.checked ? 3 : 7) + (o.bag ? 4 : 0);
      const name =
        target.bank +
        String(w).padStart(2, "0") +
        " " +
        (o.accessible
          ? "低位服务"
          : o.checked
            ? goal.intl
              ? "证件核验"
              : "行李托运"
            : "人工值机") +
        (o.bag && (!o.checked || goal.intl || o.accessible) ? "与托运" : "");
      steps.push({
        name,
        detail: sceneName(target.s),
        mode: "check",
        s: target.s,
        point: target.id,
        minutes: min,
        edges: [],
      });
      time += min;
    }
    if (target === via && target !== bank && target !== goal) {
      const min = target.k === "cafe" ? 8 : target.k === "lounge" ? 15 : 4;
      steps.push({
        name: "停留 · " + target.name,
        mode: "check",
        point: target.id,
        s: target.s,
        minutes: min,
        edges: [],
        detail: "途经点 · 模拟停留",
      });
      time += min;
    }
  }
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i],
      next = steps[i + 1];
    if (st.name === "沿通道步行" && next)
      st.name = "步行至" + (next.mode === "border" ? "出境检查区" : next.name);
    if (st.mode === "walk" && node[st.point].k === "counter")
      st.name = "步行至 " + node[st.point].name;
  }
  return { steps, edges, time, error: "" };
}

export function localAnswer(text: string, o: Options, r: Trip) {
  const q = text.trim();
  if (/T1|一号航站楼/i.test(q))
    return { message: "T1 当前按停用处理。请核对机票上标注的航站楼，使用 T2 或 T3。", results: [] };
  if (/多久|多少时间|几分钟|路线|下一步|怎么走/.test(q) && !/(咖啡|母婴|厕所|电梯|安检)/.test(q)) {
    return {
      message:
        r.error ||
        "全程模拟约 " + Math.ceil(r.time) + " 分钟。" + r.steps.map((s) => s.name).join(" → "),
      results: [],
    };
  }
  const key = [
    "无障碍卫生间",
    "卫生间",
    "母婴",
    "轮椅",
    "咖啡",
    "免税",
    "值机",
    "安检",
    "出租车",
    "充电",
    "电梯",
    "步道",
    "接驳",
    "城际",
    "饮水",
    "急救",
    "厕所",
    "登机口",
    "休息室",
    "机场北",
    "地铁",
  ].find((k) => q.includes(k));
  const t = q.toUpperCase().match(/T[23]/)?.[0];
  const match = search((t && key ? t + " " : "") + (key || t || q));
  const ranked = match
    .map((p) => ({ p, time: route({ ...o, to: p.id, via: "" }).time || Infinity }))
    .filter((item) => isFinite(item.time))
    .sort((a, b) => a.time - b.time)
    .slice(0, 5);
  return {
    message: ranked.length
      ? "从「" + node[o.from].name + "」出发，按模拟用时排序。点选结果可定位或改路线。"
      : "从当前起点没有找到可达结果。可以试试“最近的无障碍卫生间”或“路线怎么走”。",
    results: ranked,
  };
}
export const exported = () => ({
  version: 1,
  scope: "CAN 2D simulation only",
  width: 1200,
  height: 800,
  places,
  links,
});
