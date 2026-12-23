// 首页光路图的计算：光纤端面上的潜望式微透镜，二维光线追迹。
//
// 光从纤芯发散出来 → 打到 45° 反射面 → 向上 → 经过出射面折射 → 聚焦。
// 折射按斯涅尔定律（n₁ sinθ₁ = n₂ sinθ₂）真实计算，不是手画的示意线。
// 构建时用它画出静态图；浏览器里拖滑块时用同一份代码重算。

export type Surface = 'freeform' | 'sphere';

type Point = [number, number];

/** 图的几何（SVG 坐标，y 向下；非实际比例） */
export const geo = {
  n: 1.5, // 打印树脂的折射率（近似）
  source: [130, 270] as Point, // 纤芯出光点
  apex: [250, 190] as Point, // 出射面顶点
  mirrorSum: 520, // 45° 反射面所在直线：x + y = 520
  aperture: 25, // 出射面半口径
  halfAngle: Math.asin(0.14 / 1.5), // 单模光纤 NA ≈ 0.14 对应的树脂内发散角
  top: -10, // 光线画到这个高度为止
  focus: { min: 110, max: 170, initial: 140 },
};

/** 光源关于反射面的镜像点：折叠光路"展开"后，光就像从这里直着射上来 */
const virtual: Point = [geo.mirrorSum - geo.source[1], geo.mirrorSum - geo.source[0]];
const s = virtual[1] - geo.apex[1]; // 物距

/** 从镜像点以角度 a（偏离竖直方向）出发，到出射面的距离 */
function hitDistance(a: number, f: number, surface: Surface): number {
  const { n } = geo;
  if (surface === 'sphere') {
    // 近轴公式 n/s + 1/f = (n-1)/R 给出与自由曲面同焦点的球面半径
    const R = (n - 1) / (n / s + 1 / f);
    const d = s - R; // 镜像点到球心
    return d * Math.cos(a) + Math.sqrt(R * R - (d * Math.sin(a)) ** 2);
  }
  // 理想面：每条光线到焦点的光程相等，n·t + |焦点 - P| = n·s + f，用二分法解 t
  const total = n * s + f;
  const path = (t: number) => n * t + Math.hypot(t * Math.sin(a), s + f - t * Math.cos(a));
  let lo = s * 0.7;
  let hi = s * 1.1;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (path(mid) < total) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function surfacePoint(a: number, f: number, surface: Surface): Point {
  const t = hitDistance(a, f, surface);
  return [virtual[0] + t * Math.sin(a), virtual[1] - t * Math.cos(a)];
}

const fmt = (p: Point) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;

/** 一条光线的完整折线路径 */
function rayPath(a: number, f: number, surface: Surface): string {
  const hit = surfacePoint(a, f, surface);

  // 表面法线：取相邻两点求切线，再转 90°，朝上
  const e = 1e-4;
  const p1 = surfacePoint(a - e, f, surface);
  const p2 = surfacePoint(a + e, f, surface);
  const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
  const normal: Point = [(p2[1] - p1[1]) / len, -(p2[0] - p1[0]) / len];

  // 斯涅尔定律（向量形式）：从树脂进入空气
  const dir: Point = [Math.sin(a), -Math.cos(a)];
  const cosI = dir[0] * normal[0] + dir[1] * normal[1];
  const sin2T = geo.n ** 2 * (1 - cosI ** 2);
  const k = Math.sqrt(Math.max(0, 1 - sin2T)) - geo.n * cosI;
  const out: Point = [geo.n * dir[0] + k * normal[0], geo.n * dir[1] + k * normal[1]];

  // 反射面上的转折点：镜像光路与 x + y = 520 的交点
  const u = (geo.mirrorSum - virtual[0] - virtual[1]) / (Math.sin(a) - Math.cos(a));
  const fold: Point = [virtual[0] + u * Math.sin(a), virtual[1] - u * Math.cos(a)];

  const v = (geo.top - hit[1]) / out[1];
  const end: Point = [hit[0] + v * out[0], geo.top];
  return `M${fmt(geo.source)}L${fmt(fold)}L${fmt(hit)}L${fmt(end)}`;
}

/** 给定焦距和面型，返回画图需要的全部路径 */
export function trace(f: number, surface: Surface, rayCount = 9) {
  const rays = Array.from({ length: rayCount }, (_, i) =>
    rayPath(geo.halfAngle * ((2 * i) / (rayCount - 1) - 1), f, surface),
  );

  // 微透镜外形：光纤端面 → 出射面 → 45° 反射面 → 回到光纤端面
  const edge = Math.atan(geo.aperture / (s - 8));
  const lens: Point[] = [];
  for (let i = 0; i <= 24; i++) lens.push(surfacePoint(edge * (i / 12 - 1), f, surface));
  const left = lens[0][0];
  const right = lens[lens.length - 1][0];
  const body: Point[] = [
    [130, 240],
    [left, 240],
    ...lens,
    [right, geo.mirrorSum - right],
    [220, 300],
    [130, 300],
  ];

  return {
    rays,
    body: `M${body.map(fmt).join('L')}Z`,
    mirror: `M${fmt([right, geo.mirrorSum - right])}L220 300`,
    focus: [geo.apex[0], geo.apex[1] - f] as Point,
  };
}
