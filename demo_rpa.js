(function () {
  "use strict";

  /* =========================================================================
   * 1. Exact Analytical Gaussian-Chain RPA Solver for Arbitrary Acyclic Trees
   *    (Leibler 1980 / Benoit–Benmouna / Read exact multi-block formalism)
   * ========================================================================= */

  function debye(q, f) {
    const qf = q * f;
    if (qf < 1e-4) {
      return f * f * (1 - qf / 3 + (qf * qf) / 12);
    }
    return (2 * (Math.exp(-qf) - 1 + qf)) / (q * q);
  }

  function endFactor(q, f) {
    const qf = q * f;
    if (qf < 1e-4) {
      return f * (1 - qf / 2 + (qf * qf) / 6);
    }
    return (1 - Math.exp(-qf)) / q;
  }

  function scaleBlocks(edges, targetFA) {
    let sumA = 0;
    let sumB = 0;
    for (let i = 0; i < edges.length; i++) {
      if (edges[i].species === "A") sumA += edges[i].w;
      else sumB += edges[i].w;
    }
    if (sumA <= 0 || sumB <= 0) return null;
    return edges.map(function (e) {
      const f = e.species === "A" ? (e.w / sumA) * targetFA : (e.w / sumB) * (1 - targetFA);
      return { u: e.u, v: e.v, species: e.species, f: f, w: e.w };
    });
  }

  // Exact unique-path intermediate block fraction d_ij between any two edges i, j in an acyclic tree
  function computeEdgeDistances(nNodes, scaledEdges) {
    const m = scaledEdges.length;
    const adj = Array.from({ length: nNodes }, function () { return []; });
    for (let i = 0; i < m; i++) {
      const e = scaledEdges[i];
      adj[e.u].push({ to: e.v, ei: i });
      adj[e.v].push({ to: e.u, ei: i });
    }

    // BFS from every node to get shortest path sum of edge fractions between any two nodes
    const nodeDist = Array.from({ length: nNodes }, function () { return new Float64Array(nNodes); });
    for (let s = 0; s < nNodes; s++) {
      const vis = new Uint8Array(nNodes);
      const q = [s];
      vis[s] = 1;
      for (let head = 0; head < q.length; head++) {
        const cur = q[head];
        const nbrs = adj[cur];
        for (let k = 0; k < nbrs.length; k++) {
          const nxt = nbrs[k].to;
          if (!vis[nxt]) {
            vis[nxt] = 1;
            nodeDist[s][nxt] = nodeDist[s][cur] + scaledEdges[nbrs[k].ei].f;
            q.push(nxt);
          }
        }
      }
    }

    // In a tree, distance strictly between edge i=(u1,v1) and edge j=(u2,v2) is min(dist(u1,u2), dist(u1,v2), dist(v1,u2), dist(v1,v2))
    const dMat = Array.from({ length: m }, function () { return new Float64Array(m); });
    for (let i = 0; i < m; i++) {
      const ei = scaledEdges[i];
      for (let j = i + 1; j < m; j++) {
        const ej = scaledEdges[j];
        const d = Math.min(
          nodeDist[ei.u][ej.u],
          nodeDist[ei.u][ej.v],
          nodeDist[ei.v][ej.u],
          nodeDist[ei.v][ej.v]
        );
        dMat[i][j] = d;
        dMat[j][i] = d;
      }
    }
    return dMat;
  }

  function evalChiN(q, scaledEdges, dMat) {
    let saa = 0;
    let sbb = 0;
    let sab = 0;
    const m = scaledEdges.length;
    const ef = new Float64Array(m);

    for (let i = 0; i < m; i++) {
      const fi = scaledEdges[i].f;
      const val = debye(q, fi);
      if (scaledEdges[i].species === "A") saa += val;
      else sbb += val;
      ef[i] = endFactor(q, fi);
    }

    for (let i = 0; i < m; i++) {
      const ti = scaledEdges[i].species;
      const ei = ef[i];
      const row = dMat[i];
      for (let j = i + 1; j < m; j++) {
        const cross = ei * ef[j] * Math.exp(-q * row[j]);
        if (ti === scaledEdges[j].species) {
          if (ti === "A") saa += 2 * cross;
          else sbb += 2 * cross;
        } else {
          sab += cross;
        }
      }
    }

    const denom = saa * sbb - sab * sab;
    if (denom <= 1e-14) return 1e6;
    return (0.5 * (saa + sbb + 2 * sab)) / denom;
  }

  function solveRPAPoint(nNodes, edges, fA) {
    const scaled = scaleBlocks(edges, fA);
    if (!scaled) return null;
    const dMat = computeEdgeDistances(nNodes, scaled);

    let bestQ = 4.0;
    let bestChi = 1e9;
    const steps = 160;
    const qMin = 0.08;
    const qMax = 350.0;
    const logRatio = Math.log(qMax / qMin);

    for (let s = 0; s < steps; s++) {
      const q = qMin * Math.exp((logRatio * s) / (steps - 1));
      const v = evalChiN(q, scaled, dMat);
      if (v < bestChi) {
        bestChi = v;
        bestQ = q;
      }
    }

    // Golden-section refinement around coarse optimum
    let lo = Math.max(0.02, bestQ / 1.28);
    let hi = bestQ * 1.28;
    const phi = (Math.sqrt(5) - 1) / 2;
    for (let iter = 0; iter < 30; iter++) {
      const m1 = hi - phi * (hi - lo);
      const m2 = lo + phi * (hi - lo);
      if (evalChiN(m1, scaled, dMat) < evalChiN(m2, scaled, dMat)) hi = m2;
      else lo = m1;
    }
    const qStar = 0.5 * (lo + hi);
    const chiStar = evalChiN(qStar, scaled, dMat);
    const kStar = Math.sqrt(qStar);
    return {
      chiStar: chiStar,
      qStar: qStar,
      kStar: kStar,
      periodRg: (2 * Math.PI) / kStar,
      scaled: scaled,
      dMat: dMat
    };
  }

  function computeSpinodalCurve(nNodes, edges) {
    const pts = [];
    for (let f = 0.14; f <= 0.861; f += 0.02) {
      const res = solveRPAPoint(nNodes, edges, f);
      if (res && isFinite(res.chiStar) && res.chiStar < 400) {
        pts.push({ f: Number(f.toFixed(2)), chi: res.chiStar, k: res.kStar });
      }
    }
    return pts;
  }

  /* =========================================================================
   * 2. Preset Multiblock Copolymer Topologies (In-Domain 2–5 & OOD 6–10)
   * ========================================================================= */

  const PRESETS = [
    {
      id: "ab",
      nameZh: "AB 二嵌段 (2 块)",
      nameEn: "AB Diblock (2)",
      ood: false,
      nNodes: 3,
      coords: [[100, 145], [250, 145], [400, 145]],
      edges: [
        { u: 0, v: 1, species: "A", w: 1 },
        { u: 1, v: 2, species: "B", w: 1 }
      ]
    },
    {
      id: "aba",
      nameZh: "ABA 三嵌段 (3 块)",
      nameEn: "ABA Triblock (3)",
      ood: false,
      nNodes: 4,
      coords: [[75, 145], [190, 145], [310, 145], [425, 145]],
      edges: [
        { u: 0, v: 1, species: "A", w: 0.5 },
        { u: 1, v: 2, species: "B", w: 1.0 },
        { u: 2, v: 3, species: "A", w: 0.5 }
      ]
    },
    {
      id: "ab2",
      nameZh: "AB₂ 星形 (3 块)",
      nameEn: "AB₂ Star (3)",
      ood: false,
      nNodes: 4,
      coords: [[105, 145], [255, 145], [385, 80], [385, 210]],
      edges: [
        { u: 0, v: 1, species: "A", w: 1.0 },
        { u: 1, v: 2, species: "B", w: 0.5 },
        { u: 1, v: 3, species: "B", w: 0.5 }
      ]
    },
    {
      id: "ab3",
      nameZh: "AB₃ 杂臂星 (4 块)",
      nameEn: "AB₃ Miktoarm (4)",
      ood: false,
      nNodes: 5,
      coords: [[95, 145], [245, 145], [385, 65], [405, 145], [385, 225]],
      edges: [
        { u: 0, v: 1, species: "A", w: 1.0 },
        { u: 1, v: 2, species: "B", w: 0.333 },
        { u: 1, v: 3, species: "B", w: 0.333 },
        { u: 1, v: 4, species: "B", w: 0.334 }
      ]
    },
    {
      id: "abab",
      nameZh: "ABAB 交替 (4 块)",
      nameEn: "ABAB Linear (4)",
      ood: false,
      nNodes: 5,
      coords: [[65, 155], [158, 120], [250, 155], [342, 120], [435, 155]],
      edges: [
        { u: 0, v: 1, species: "A", w: 0.5 },
        { u: 1, v: 2, species: "B", w: 0.5 },
        { u: 2, v: 3, species: "A", w: 0.5 },
        { u: 3, v: 4, species: "B", w: 0.5 }
      ]
    },
    {
      id: "a2b3",
      nameZh: "A₂B₃ 支化 (5 块)",
      nameEn: "A₂B₃ Branched (5)",
      ood: false,
      nNodes: 6,
      coords: [[100, 88], [100, 202], [215, 145], [320, 145], [415, 85], [415, 205]],
      edges: [
        { u: 0, v: 2, species: "A", w: 0.5 },
        { u: 1, v: 2, species: "A", w: 0.5 },
        { u: 2, v: 3, species: "B", w: 0.4 },
        { u: 3, v: 4, species: "B", w: 0.3 },
        { u: 3, v: 5, species: "B", w: 0.3 }
      ]
    },
    {
      id: "comb8",
      nameZh: "8 嵌段梳状 (OOD)",
      nameEn: "8-Block Comb (OOD)",
      ood: true,
      nNodes: 9,
      coords: [
        [65, 175], [148, 175], [235, 175], [325, 175], [418, 175],
        [148, 82], [235, 82], [325, 82], [418, 82]
      ],
      edges: [
        { u: 0, v: 1, species: "A", w: 1 },
        { u: 1, v: 2, species: "A", w: 1 },
        { u: 2, v: 3, species: "A", w: 1 },
        { u: 3, v: 4, species: "A", w: 1 },
        { u: 1, v: 5, species: "B", w: 1 },
        { u: 2, v: 6, species: "B", w: 1 },
        { u: 3, v: 7, species: "B", w: 1 },
        { u: 4, v: 8, species: "B", w: 1 }
      ]
    },
    {
      id: "tree10",
      nameZh: "10 嵌段树状 (OOD)",
      nameEn: "10-Block Tree (OOD)",
      ood: true,
      nNodes: 11,
      coords: [
        [250, 150],
        [165, 105], [165, 195], [335, 105], [335, 195],
        [85, 65], [85, 130], [85, 225],
        [415, 65], [415, 130], [415, 225]
      ],
      edges: [
        { u: 0, v: 1, species: "A", w: 1 },
        { u: 0, v: 2, species: "A", w: 1 },
        { u: 0, v: 3, species: "B", w: 1 },
        { u: 0, v: 4, species: "B", w: 1 },
        { u: 1, v: 5, species: "B", w: 0.7 },
        { u: 1, v: 6, species: "A", w: 0.7 },
        { u: 2, v: 7, species: "B", w: 0.8 },
        { u: 3, v: 8, species: "A", w: 0.7 },
        { u: 3, v: 9, species: "B", w: 0.7 },
        { u: 4, v: 10, species: "A", w: 0.8 }
      ]
    }
  ];

  // Precompute AB diblock reference spinodal curve once
  const AB_REF_CURVE = computeSpinodalCurve(PRESETS[0].nNodes, PRESETS[0].edges);

  function generateRandomOODTree() {
    const nBlocks = 6 + Math.floor(Math.random() * 5); // 6..10 blocks
    const nNodes = nBlocks + 1;
    const edges = [];
    const depth = new Int32Array(nNodes);
    const parent = new Int32Array(nNodes).fill(-1);
    const children = Array.from({ length: nNodes }, function () { return []; });

    for (let i = 1; i < nNodes; i++) {
      // Pick parent with bias toward moderate branching
      const p = Math.floor(Math.random() * i);
      parent[i] = p;
      depth[i] = depth[p] + 1;
      children[p].push(i);
      edges.push({
        u: p,
        v: i,
        species: Math.random() < 0.5 ? "A" : "B",
        w: 0.6 + Math.random() * 0.8
      });
    }
    // Guarantee both A and B exist
    if (!edges.some(function (e) { return e.species === "A"; })) edges[0].species = "A";
    if (!edges.some(function (e) { return e.species === "B"; })) edges[edges.length - 1].species = "B";

    // Tidy layered radial/horizontal tree layout inside [55..445] x [45..225]
    let maxD = 1;
    for (let i = 0; i < nNodes; i++) if (depth[i] > maxD) maxD = depth[i];
    const buckets = Array.from({ length: maxD + 1 }, function () { return []; });
    for (let i = 0; i < nNodes; i++) buckets[depth[i]].push(i);

    const coords = Array.from({ length: nNodes }, function () { return [250, 140]; });
    for (let d = 0; d <= maxD; d++) {
      const arr = buckets[d];
      const x = 68 + (364 * d) / Math.max(1, maxD);
      for (let k = 0; k < arr.length; k++) {
        const y = arr.length === 1 ? 140 : 52 + (176 * k) / (arr.length - 1);
        coords[arr[k]] = [x, y];
      }
    }

    return {
      id: "random",
      nameZh: nBlocks + " 嵌段随机树 (OOD)",
      nameEn: nBlocks + "-Block Random Tree (OOD)",
      ood: true,
      nNodes: nNodes,
      coords: coords,
      edges: edges
    };
  }

  /* =========================================================================
   * 3. Bilingual UI Copy
   * ========================================================================= */

  const TEXT = {
    zh: {
      pageTitle: "高分子拓扑图 × RPA 交互演示 — 张曦月",
      nav: [
        { label: "返回主页", href: "index.html" },
        { label: "交互演示", href: "demos.html", active: true },
        { label: "学术简历 ↗", href: "cv.html" }
      ],
      kicker: "arXiv:2610.20374 · Interactive Polymer Physics Playground",
      title: "嵌段共聚物拓扑图 → GINE 消息传递 → 精确 RPA 失稳曲线",
      sub: "在浏览器中实时探索任意非环 AB 多嵌段共聚物架构：切换预设或随机生成 6–10 嵌段外推树、点击任意链段翻转 A/B 组分、拖动体积分数滑块，同步观察 5 层 GINE + 虚拟节点消息汇聚与解析 RPA 旋节线（(χN)*、k*）的精确响应。",
      backBtn: "← 返回主页",
      randomBtn: "随机生成 6–10 嵌段树 ↻",
      graphTitle: "聚合物拓扑图与 5 层 GINE 消息传递",
      rpaTitle: "实时解析 RPA 失稳极限与散射峰",
      solverTag: "精确高斯链 RPA 求解 (< 2 ms)",
      faLabel: "A 组分总体积分数 f_A",
      clickHint: "提示：点击图中任意链段可翻转 A ↔ B",
      play: "▶ 播放消息传递",
      pause: "⏸ 暂停动画",
      regimeIn: "域内架构 (2–5 嵌段 · GINE 0.42% MAPE)",
      regimeOod: "零样本外推区 (6–10 嵌段 · GINE R² 0.80)",
      readouts: [
        { k: "失稳临界值 (χN)*", sub: "精确 RPA 极小值" },
        { k: "失稳波数 k* R_g", sub: "特征微相分离尺度" },
        { k: "特征周期 D* / R_g", sub: "2π / (k* R_g)" },
        { k: "架构移位 Δ(χN)*", sub: "相对等组分 AB 二嵌段" }
      ],
      spinodalTitle: "旋节线失稳曲线 (χN)*(f_A)",
      spinodalLegCur: "当前拓扑精确 RPA",
      spinodalLegRef: "AB 二嵌段基准",
      scatterTitle: "当前 f_A 下的逆结构因子 S⁻¹(k)/2",
      scatterLeg: "全局极小值决定 (χN)* 与 k*",
      layers: [
        { tag: "l = 0", note: "l = 0（图输入编码）：每个嵌段作为带属性 [f_e, t_e] 的边连接端基/支化点，并引入虚拟节点 v 连通全图。" },
        { tag: "l = 1", note: "l = 1（一跳邻域聚合）：支化节点聚合直接相连嵌段的体积分数与组分类型，感知局部 A/B 界面。" },
        { tag: "l = 2", note: "l = 2（中程拓扑耦合）：消息跨过相邻支化点传递，开始区分 ABA 三嵌段、AB₂ 星形与交替链。" },
        { tag: "l = 3", note: "l = 3（虚拟节点全局交互）：借助虚拟节点 v 实现全链长程上下文同步，捕获全局组分 f_A 约束。" },
        { tag: "l = 4", note: "l = 4（多嵌段长程干涉）：深层 GINE 编码高阶支化与多嵌段序列关联，无需人工固定拓扑描述符。" },
        { tag: "l = 5", note: "l = 5 → Readout：全节点均值池化得到 512 维表征 z，经线性头 Wz + b 与逆对数映射输出 (χN)*，冻结表征可迁移至 k*。" }
      ],
      benchLeadTitle: "arXiv:2610.20374 实测基准",
      benchLeadDesc: "本演示由精确解析 RPA 方程在浏览器实时计算；论文中单模型五层 GINE 替代逐架构解析求解的 5 随机种子实测精度如下：",
      benchStats: [
        { k: "域内精度 (10 万拓扑 · 2–5 嵌段)", v: "0.42% ± 0.09%", sub: "固定描述符 MLP 为 2.21% ± 0.10%" },
        { k: "零样本外推 (未见 6–10 嵌段)", v: "R² = 0.80 ± 0.11", sub: "序列 Transformer 为 -0.17 ± 0.67" },
        { k: "小样本迁移 (仅 100 目标标签)", v: "10.58% → 3.77%", sub: "冻结表征亦可迁移至 k* 预测" }
      ],
      footerLeft: "© 2026 张曦月 (Xiyue Zhang) · Polyorder Lab, Fudan University",
      themeDark: "深色",
      themeLight: "浅色",
      vNodeLabel: "虚拟节点 v"
    },
    en: {
      pageTitle: "Polymer Graph × RPA Interactive Demo — Xiyue Zhang",
      nav: [
        { label: "Homepage", href: "index.html" },
        { label: "Interactive Demo", href: "demos.html", active: true },
        { label: "Full CV ↗", href: "cv.html" }
      ],
      kicker: "arXiv:2610.20374 · Interactive Polymer Physics Playground",
      title: "Block Copolymer Topology Graph → GINE Message Passing → Exact RPA Instability",
      sub: "Explore arbitrary acyclic AB multiblock copolymer architectures live in your browser: switch presets or generate random 6–10 block OOD trees, click any block edge to flip A/B species, drag f_A, and inspect 5-layer GINE + virtual-node message passing alongside exact Gaussian-chain RPA spinodals.",
      backBtn: "← Homepage",
      randomBtn: "Random 6–10 Block Tree ↻",
      graphTitle: "Polymer Topology Graph & 5-Layer GINE",
      rpaTitle: "Live Exact RPA Spinodal & Scattering Peak",
      solverTag: "Exact Gaussian-Chain RPA (< 2 ms)",
      faLabel: "Total A Volume Fraction f_A",
      clickHint: "Tip: Click any block edge to flip A ↔ B",
      play: "▶ Play Message Passing",
      pause: "⏸ Pause",
      regimeIn: "In-Domain (2–5 blocks · GINE 0.42% MAPE)",
      regimeOod: "Zero-Shot OOD (6–10 blocks · GINE R² 0.80)",
      readouts: [
        { k: "Critical (χN)*", sub: "Exact RPA spinodal min" },
        { k: "Wavenumber k* R_g", sub: "Instability wavevector" },
        { k: "Period D* / R_g", sub: "2π / (k* R_g)" },
        { k: "Arch. Shift Δ(χN)*", sub: "vs. AB diblock at same f_A" }
      ],
      spinodalTitle: "Spinodal Stability Curve (χN)*(f_A)",
      spinodalLegCur: "Current Topology (Exact RPA)",
      spinodalLegRef: "AB Diblock Reference",
      scatterTitle: "Inverse Structure Factor S⁻¹(k)/2 at Current f_A",
      scatterLeg: "Global minimum defines (χN)* and k*",
      layers: [
        { tag: "l = 0", note: "l = 0 (Graph Input): Each polymer block is an edge carrying [f_e, t_e] between junctions/ends, augmented with a global virtual node v." },
        { tag: "l = 1", note: "l = 1 (1-Hop Neighborhood): Junction nodes aggregate incident block fractions and species, encoding local A/B connectivity." },
        { tag: "l = 2", note: "l = 2 (Medium-Range Coupling): Messages traverse adjacent junctions, distinguishing ABA triblocks, AB₂ stars, and alternating chains." },
        { tag: "l = 3", note: "l = 3 (Virtual-Node Broadcast): Global virtual node v synchronizes whole-chain composition constraints across distant branches." },
        { tag: "l = 4", note: "l = 4 (Higher-Order Topology): Deeper GINE layers capture long-range branching interference without hand-crafted descriptors." },
        { tag: "l = 5", note: "l = 5 → Readout: Mean pooling yields z ∈ R⁵¹²; linear readout Wz + b + inverse log predicts (χN)* and transfers cleanly to k*." }
      ],
      benchLeadTitle: "arXiv:2610.20374 Published Benchmarks",
      benchLeadDesc: "Curves above are solved analytically in real time; the unified 5-layer GINE surrogate in our paper achieves (5 random seeds):",
      benchStats: [
        { k: "In-Domain (100k graphs · 2–5 blocks)", v: "0.42% ± 0.09%", sub: "vs. Fixed-Descriptor MLP: 2.21% ± 0.10%" },
        { k: "Zero-Shot OOD (Unseen 6–10 blocks)", v: "R² = 0.80 ± 0.11", sub: "vs. Transformer: -0.17 ± 0.67" },
        { k: "Few-Shot Transfer (100 labels)", v: "10.58% → 3.77%", sub: "Frozen z transfers cleanly to k*" }
      ],
      footerLeft: "© 2026 Xiyue Zhang (张曦月) · Polyorder Lab, Fudan University",
      themeDark: "Dark",
      themeLight: "Light",
      vNodeLabel: "Virtual Node v"
    }
  };

  /* =========================================================================
   * 4. Interactive State & Rendering
   * ========================================================================= */

  const state = {
    lang: "zh",
    theme: "light",
    arch: cloneArch(PRESETS[2]), // Start with AB2 Miktoarm Star (visually interesting architectural shift!)
    fA: 0.45,
    layer: 2,
    playing: true,
    spinodalCurve: [],
    lastRpaPoint: null,
    spinodalGeom: null,
    scatterGeom: null
  };

  let animTimer = null;

  function cloneArch(a) {
    return {
      id: a.id,
      nameZh: a.nameZh,
      nameEn: a.nameEn,
      ood: a.ood,
      nNodes: a.nNodes,
      coords: a.coords.map(function (c) { return [c[0], c[1]]; }),
      edges: a.edges.map(function (e) { return { u: e.u, v: e.v, species: e.species, w: e.w }; })
    };
  }

  function initPrefs() {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    const savedLang = localStorage.getItem("hp_lang");
    if (qLang === "en" || qLang === "zh") state.lang = qLang;
    else if (savedLang === "en" || savedLang === "zh") state.lang = savedLang;
    else state.lang = (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";

    const savedTheme = localStorage.getItem("hp_theme");
    if (savedTheme === "dark" || savedTheme === "light") state.theme = savedTheme;
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const t = TEXT[state.lang];
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = state.theme === "dark" ? t.themeLight : t.themeDark;
  }

  function recomputeCurve() {
    state.spinodalCurve = computeSpinodalCurve(state.arch.nNodes, state.arch.edges);
  }

  function getColors() {
    const dark = state.theme === "dark";
    return {
      A: dark ? "#45c7b8" : "#1d8f82",
      B: dark ? "#e86b84" : "#c23652",
      nodeFill: dark ? "#16284c" : "#ffffff",
      nodeStroke: dark ? "#cbd5e1" : "#16284c",
      vLine: dark ? "rgba(147,184,239,0.28)" : "rgba(22,40,76,0.20)",
      vFill: dark ? "#172945" : "#edf2f8",
      vStroke: dark ? "#93b8ef" : "#16284c",
      grid: dark ? "rgba(148,163,184,0.14)" : "rgba(22,40,76,0.09)",
      axisText: dark ? "#94a3b8" : "#64748b",
      refLine: dark ? "rgba(148,163,184,0.5)" : "rgba(100,116,139,0.5)",
      curveMain: dark ? "#e86b84" : "#c23652",
      curveScatter: dark ? "#45c7b8" : "#16284c",
      pulse: dark ? "#fbbf24" : "#c23652"
    };
  }

  function renderGraphSVG(rpaPoint) {
    const svg = document.getElementById("graph-svg");
    const c = getColors();
    const t = TEXT[state.lang];
    const arch = state.arch;
    const vx = 250;
    const vy = 286;

    const scaled = rpaPoint ? rpaPoint.scaled : scaleBlocks(arch.edges, state.fA);
    const l = state.layer;
    const pulseActive = l >= 1;
    const vActive = l >= 3;

    let html = "";

    // Subtle virtual node connections
    for (let i = 0; i < arch.nNodes; i++) {
      const p = arch.coords[i];
      const stroke = vActive ? c.vStroke : c.vLine;
      const op = vActive ? (l === 5 ? 0.55 : 0.42) : 0.65;
      html += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + vx + '" y2="' + vy + '" stroke="' + stroke + '" stroke-width="' + (vActive ? 1.3 : 1) + '" stroke-dasharray="4 4" opacity="' + op + '" />';
    }

    // Polymer block edges (clickable to flip A <-> B!)
    for (let ei = 0; ei < arch.edges.length; ei++) {
      const e = arch.edges[ei];
      const p1 = arch.coords[e.u];
      const p2 = arch.coords[e.v];
      const fVal = scaled ? scaled[ei].f : 1 / arch.edges.length;
      const col = e.species === "A" ? c.A : c.B;
      const strokeW = Math.max(3.2, Math.min(9.5, 3 + fVal * 10));
      const mx = (p1[0] + p2[0]) / 2;
      const my = (p1[1] + p2[1]) / 2;

      html += '<g class="graph-edge" data-edge-idx="' + ei + '">';
      // Wide invisible hit target
      html += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="transparent" stroke-width="18" />';
      html += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="' + col + '" stroke-width="' + strokeW.toFixed(1) + '" stroke-linecap="round" />';

      // Animated message pulse along edge during GINE layers l=1..5 (rendered under label pill so text stays crisp)
      if (pulseActive) {
        const frac = ((l * 0.23 + ei * 0.17) % 1);
        const px = p1[0] + (p2[0] - p1[0]) * frac;
        const py = p1[1] + (p2[1] - p1[1]) * frac;
        html += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.4" fill="' + c.pulse + '" opacity="0.92" />';
      }

      // Edge label pill
      html += '<rect x="' + (mx - 23) + '" y="' + (my - 10) + '" width="46" height="18" rx="3" fill="' + c.nodeFill + '" stroke="' + col + '" stroke-width="1" />';
      html += '<text x="' + mx + '" y="' + (my + 2.5) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9.5" font-weight="700" fill="' + col + '">' + e.species + " " + fVal.toFixed(2) + "</text>";
      html += "</g>";
    }

    // Junction / End Nodes
    for (let i = 0; i < arch.nNodes; i++) {
      const p = arch.coords[i];
      if (l >= 1) {
        html += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (10 + l * 1.4) + '" fill="' + c.A + '" opacity="' + (0.06 + l * 0.025).toFixed(2) + '" />';
      }
      html += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6.5" fill="' + c.nodeFill + '" stroke="' + c.nodeStroke + '" stroke-width="2" />';
    }

    // Virtual Node v
    if (vActive) {
      html += '<circle cx="' + vx + '" cy="' + vy + '" r="22" fill="' + c.vStroke + '" opacity="0.14" />';
    }
    html += '<circle cx="' + vx + '" cy="' + vy + '" r="13" fill="' + c.vFill + '" stroke="' + c.vStroke + '" stroke-width="' + (vActive ? 2.2 : 1.5) + '" />';
    html += '<text x="' + vx + '" y="' + (vy + 4) + '" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="13" font-weight="700" fill="' + c.vStroke + '">v</text>';
    html += '<text x="' + (vx + 22) + '" y="' + (vy + 4) + '" font-family="ui-monospace,monospace" font-size="10.5" fill="' + c.axisText + '">' + t.vNodeLabel + "</text>";

    // Top-left legend A / B
    html += '<circle cx="24" cy="22" r="5" fill="' + c.A + '" /><text x="34" y="26" font-family="ui-monospace,monospace" font-size="11" font-weight="600" fill="' + c.axisText + '">Polymer A</text>';
    html += '<circle cx="118" cy="22" r="5" fill="' + c.B + '" /><text x="128" y="26" font-family="ui-monospace,monospace" font-size="11" font-weight="600" fill="' + c.axisText + '">Polymer B</text>';
    html += '<text x="482" y="26" text-anchor="end" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="' + c.vStroke + '">GINE ' + t.layers[l].tag + "</text>";

    svg.innerHTML = html;

    svg.querySelectorAll("[data-edge-idx]").forEach(function (g) {
      g.addEventListener("click", function () {
        const idx = Number(g.getAttribute("data-edge-idx"));
        const edges = state.arch.edges;
        const nextSpecies = edges[idx].species === "A" ? "B" : "A";
        // Ensure at least 1 A and 1 B remain
        let countCur = 0;
        for (let k = 0; k < edges.length; k++) if (edges[k].species === edges[idx].species) countCur++;
        if (countCur <= 1) return;
        edges[idx].species = nextSpecies;
        recomputeCurve();
        renderDynamicViews();
      });
    });
  }

  function renderSpinodalSVG(rpaPoint) {
    const svg = document.getElementById("spinodal-svg");
    const c = getColors();
    const W = 560, H = 220;
    const padL = 48, padR = 18, padT = 16, padB = 34;
    const pw = W - padL - padR;
    const ph = H - padT - padB;

    const pts = state.spinodalCurve;
    let yMax = 55;
    if (pts.length) {
      const minChi = Math.min.apply(null, pts.map(function (p) { return p.chi; }));
      const maxShown = Math.max(minChi * 3.2, 48);
      yMax = Math.min(240, Math.ceil(maxShown / 10) * 10);
    }
    if (rpaPoint && rpaPoint.chiStar > yMax * 0.92) {
      yMax = Math.min(300, Math.ceil((rpaPoint.chiStar * 1.18) / 10) * 10);
    }
    const yMin = 0;

    function sx(f) { return padL + ((f - 0.1) / 0.8) * pw; }
    function sy(v) { return padT + ph - (Math.min(yMax, Math.max(yMin, v)) - yMin) / (yMax - yMin) * ph; }

    let html = "";
    // Horizontal gridlines
    const nTicks = 4;
    for (let i = 0; i <= nTicks; i++) {
      const v = (yMax * i) / nTicks;
      const y = sy(v);
      html += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="' + c.grid + '" stroke-width="1" />';
      html += '<text x="' + (padL - 7) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end" font-family="ui-monospace,monospace" font-size="10" fill="' + c.axisText + '">' + Math.round(v) + "</text>";
    }
    // Vertical gridlines f_A
    [0.2, 0.35, 0.5, 0.65, 0.8].forEach(function (fv) {
      const x = sx(fv);
      html += '<line x1="' + x.toFixed(1) + '" y1="' + padT + '" x2="' + x.toFixed(1) + '" y2="' + (padT + ph) + '" stroke="' + c.grid + '" stroke-width="1" />';
      html += '<text x="' + x.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="' + c.axisText + '">' + fv.toFixed(2) + "</text>";
    });

    // Axis labels
    html += '<text x="' + (padL + pw / 2) + '" y="' + (H - 1) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="' + c.axisText + '">f_A</text>';
    html += '<text x="13" y="' + (padT + ph / 2) + '" text-anchor="middle" transform="rotate(-90 13 ' + (padT + ph / 2) + ')" font-family="ui-monospace,monospace" font-size="10" fill="' + c.axisText + '">(χN)*</text>';

    // AB diblock reference curve (dashed)
    const refPath = AB_REF_CURVE.filter(function (p) { return p.chi <= yMax; }).map(function (p, i) {
      return (i === 0 ? "M" : "L") + sx(p.f).toFixed(1) + "," + sy(p.chi).toFixed(1);
    }).join(" ");
    if (refPath) {
      html += '<path d="' + refPath + '" fill="none" stroke="' + c.refLine + '" stroke-width="1.5" stroke-dasharray="5 4" />';
    }

    // Current topology exact RPA spinodal curve
    const curPath = pts.filter(function (p) { return p.chi <= yMax; }).map(function (p, i) {
      return (i === 0 ? "M" : "L") + sx(p.f).toFixed(1) + "," + sy(p.chi).toFixed(1);
    }).join(" ");
    if (curPath) {
      html += '<path d="' + curPath + '" fill="none" stroke="' + c.curveMain + '" stroke-width="2.6" stroke-linejoin="round" />';
    }

    // Current fA highlight dot
    if (rpaPoint) {
      const cx = sx(state.fA);
      const cy = sy(rpaPoint.chiStar);
      html += '<line x1="' + cx.toFixed(1) + '" y1="' + padT + '" x2="' + cx.toFixed(1) + '" y2="' + (padT + ph) + '" stroke="' + c.curveMain + '" stroke-width="1" stroke-dasharray="3 3" opacity="0.6" />';
      html += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="8" fill="' + c.curveMain + '" opacity="0.2" />';
      html += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.5" fill="' + c.curveMain + '" stroke="#ffffff" stroke-width="1.5" />';
    }

    // Dynamic hover crosshair layer
    html += '<g id="spinodal-hover-g" style="display:none; pointer-events:none;">' +
      '<line id="spinodal-hx" x1="0" y1="' + padT + '" x2="0" y2="' + (padT + ph) + '" stroke="' + c.vStroke + '" stroke-width="1" stroke-dasharray="3 2" opacity="0.7" />' +
      '<circle id="spinodal-hdot-ref" cx="0" cy="0" r="3.5" fill="' + c.refLine + '" stroke="#ffffff" stroke-width="1.2" />' +
      '<circle id="spinodal-hdot" cx="0" cy="0" r="4.8" fill="' + c.vStroke + '" stroke="#ffffff" stroke-width="1.5" />' +
    "</g>";

    svg.innerHTML = html;
    state.spinodalGeom = { W: W, H: H, padL: padL, padR: padR, padT: padT, padB: padB, pw: pw, ph: ph, yMin: yMin, yMax: yMax };
  }

  function renderScatterSVG(rpaPoint) {
    const svg = document.getElementById("scatter-svg");
    const c = getColors();
    if (!rpaPoint) { svg.innerHTML = ""; return; }

    const W = 560, H = 175;
    const padL = 48, padR = 18, padT = 14, padB = 32;
    const pw = W - padL - padR;
    const ph = H - padT - padB;

    const kMin = 0.5;
    const kMax = Math.max(6.5, Math.ceil(rpaPoint.kStar * 2.1));
    const samples = [];
    for (let i = 0; i <= 110; i++) {
      const k = kMin + ((kMax - kMin) * i) / 110;
      const v = evalChiN(k * k, rpaPoint.scaled, rpaPoint.dMat);
      samples.push({ k: k, v: v });
    }

    const yMin = Math.max(0, Math.floor(rpaPoint.chiStar * 0.7));
    const yMax = Math.ceil(rpaPoint.chiStar * 2.15);

    function sx(k) { return padL + ((k - kMin) / (kMax - kMin)) * pw; }
    function sy(v) { return padT + ph - (Math.min(yMax, Math.max(yMin, v)) - yMin) / (yMax - yMin) * ph; }

    let html = "";
    for (let i = 0; i <= 3; i++) {
      const v = yMin + ((yMax - yMin) * i) / 3;
      const y = sy(v);
      html += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="' + c.grid + '" stroke-width="1" />';
      html += '<text x="' + (padL - 7) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end" font-family="ui-monospace,monospace" font-size="10" fill="' + c.axisText + '">' + Math.round(v) + "</text>";
    }

    for (let i = 0; i <= 4; i++) {
      const kv = kMin + ((kMax - kMin) * i) / 4;
      const x = sx(kv);
      html += '<line x1="' + x.toFixed(1) + '" y1="' + padT + '" x2="' + x.toFixed(1) + '" y2="' + (padT + ph) + '" stroke="' + c.grid + '" stroke-width="1" />';
      html += '<text x="' + x.toFixed(1) + '" y="' + (H - 11) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="' + c.axisText + '">' + kv.toFixed(1) + "</text>";
    }

    html += '<text x="' + (padL + pw / 2) + '" y="' + (H - 1) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="' + c.axisText + '">k R_g</text>';
    html += '<text x="13" y="' + (padT + ph / 2) + '" text-anchor="middle" transform="rotate(-90 13 ' + (padT + ph / 2) + ')" font-family="ui-monospace,monospace" font-size="10" fill="' + c.axisText + '">S⁻¹/2</text>';

    const path = samples.filter(function (p) { return p.v <= yMax; }).map(function (p, i) {
      return (i === 0 ? "M" : "L") + sx(p.k).toFixed(1) + "," + sy(p.v).toFixed(1);
    }).join(" ");
    if (path) {
      html += '<path d="' + path + '" fill="none" stroke="' + c.curveScatter + '" stroke-width="2.2" />';
    }

    const mx = sx(rpaPoint.kStar);
    const my = sy(rpaPoint.chiStar);
    html += '<line x1="' + mx.toFixed(1) + '" y1="' + padT + '" x2="' + mx.toFixed(1) + '" y2="' + (padT + ph) + '" stroke="' + c.A + '" stroke-width="1.2" stroke-dasharray="3 3" />';
    html += '<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="4.5" fill="' + c.A + '" stroke="#ffffff" stroke-width="1.5" />';
    const lblText = "k* = " + rpaPoint.kStar.toFixed(2) + ", (χN)* = " + rpaPoint.chiStar.toFixed(2);
    const boxW = 148;
    const bx = Math.min(W - padR - boxW - 4, Math.max(padL + 6, mx - boxW / 2));
    const by = Math.min(padT + ph - 22, my + 10);
    html += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + boxW + '" height="18" rx="3" fill="' + c.nodeFill + '" stroke="' + c.A + '" stroke-width="1" opacity="0.95" />';
    html += '<text x="' + (bx + boxW / 2).toFixed(1) + '" y="' + (by + 12.5).toFixed(1) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" font-weight="700" fill="' + c.A + '">' + lblText + "</text>";

    // Dynamic hover crosshair layer
    html += '<g id="scatter-hover-g" style="display:none; pointer-events:none;">' +
      '<line id="scatter-hx" x1="0" y1="' + padT + '" x2="0" y2="' + (padT + ph) + '" stroke="' + c.curveMain + '" stroke-width="1" stroke-dasharray="3 2" opacity="0.75" />' +
      '<circle id="scatter-hdot" cx="0" cy="0" r="4.5" fill="' + c.curveMain + '" stroke="#ffffff" stroke-width="1.5" />' +
    "</g>";

    svg.innerHTML = html;
    state.scatterGeom = { W: W, H: H, padL: padL, padR: padR, padT: padT, padB: padB, pw: pw, ph: ph, kMin: kMin, kMax: kMax, yMin: yMin, yMax: yMax };
  }

  function placeTooltip(tipEl, stageEl, px, py) {
    const sw = stageEl.clientWidth;
    const sh = stageEl.clientHeight;
    tipEl.style.display = "block";
    const tw = tipEl.offsetWidth || 160;
    const th = tipEl.offsetHeight || 60;
    let left = px + 14;
    if (left + tw > sw - 8) left = Math.max(8, px - tw - 14);
    let top = py - th - 10;
    if (top < 8) top = Math.min(sh - th - 8, py + 12);
    tipEl.style.left = left + "px";
    tipEl.style.top = top + "px";
  }

  function bindPlotInteractions() {
    const spSvg = document.getElementById("spinodal-svg");
    const spStage = document.getElementById("spinodal-stage");
    const spTip = document.getElementById("spinodal-tip");

    function handleSpinodalMove(clientX, clientY) {
      const g = state.spinodalGeom;
      const pts = state.spinodalCurve;
      if (!g || !pts.length) return;
      const rect = spSvg.getBoundingClientRect();
      const xSvg = ((clientX - rect.left) / rect.width) * g.W;
      const fRaw = 0.1 + ((xSvg - g.padL) / g.pw) * 0.8;
      if (fRaw < 0.12 || fRaw > 0.88) {
        hideSpinodalHover();
        return;
      }

      // Snap to nearest computed point
      let best = pts[0];
      let bestD = Infinity;
      for (let i = 0; i < pts.length; i++) {
        const d = Math.abs(pts[i].f - fRaw);
        if (d < bestD) { bestD = d; best = pts[i]; }
      }
      let refBest = AB_REF_CURVE[0];
      let refD = Infinity;
      for (let i = 0; i < AB_REF_CURVE.length; i++) {
        const d = Math.abs(AB_REF_CURVE[i].f - best.f);
        if (d < refD) { refD = d; refBest = AB_REF_CURVE[i]; }
      }

      const sx = g.padL + ((best.f - 0.1) / 0.8) * g.pw;
      const sy = g.padT + g.ph - ((Math.min(g.yMax, best.chi) - g.yMin) / (g.yMax - g.yMin)) * g.ph;
      const syRef = g.padT + g.ph - ((Math.min(g.yMax, refBest.chi) - g.yMin) / (g.yMax - g.yMin)) * g.ph;

      const hg = document.getElementById("spinodal-hover-g");
      if (hg) {
        hg.style.display = "block";
        const hx = document.getElementById("spinodal-hx");
        hx.setAttribute("x1", sx.toFixed(1));
        hx.setAttribute("x2", sx.toFixed(1));
        const hd = document.getElementById("spinodal-hdot");
        hd.setAttribute("cx", sx.toFixed(1));
        hd.setAttribute("cy", sy.toFixed(1));
        const hr = document.getElementById("spinodal-hdot-ref");
        hr.setAttribute("cx", sx.toFixed(1));
        hr.setAttribute("cy", syRef.toFixed(1));
      }

      const delta = best.chi - refBest.chi;
      const isZh = state.lang === "zh";
      spTip.innerHTML =
        '<div class="tt-hd">f_A = ' + best.f.toFixed(2) + "</div>" +
        "<div>" + (isZh ? "当前 (χN)*: " : "Cur (χN)*: ") + "<strong>" + best.chi.toFixed(2) + "</strong></div>" +
        "<div>" + (isZh ? "失稳波数 k*R_g: " : "k* R_g: ") + "<strong>" + best.k.toFixed(2) + "</strong></div>" +
        '<div class="tt-muted">' + (isZh ? "AB 基准: " : "AB Ref: ") + refBest.chi.toFixed(2) + " (" + (delta >= 0 ? "+" : "") + delta.toFixed(2) + ")</div>" +
        '<div class="tt-muted">' + (isZh ? "点击曲线跳转该 f_A" : "Click to set f_A") + "</div>";

      placeTooltip(spTip, spStage, clientX - rect.left, clientY - rect.top);
    }

    function hideSpinodalHover() {
      const hg = document.getElementById("spinodal-hover-g");
      if (hg) hg.style.display = "none";
      spTip.style.display = "none";
    }

    spSvg.addEventListener("mousemove", function (e) { handleSpinodalMove(e.clientX, e.clientY); });
    spSvg.addEventListener("mouseleave", hideSpinodalHover);
    spSvg.addEventListener("click", function (e) {
      const g = state.spinodalGeom;
      if (!g) return;
      const rect = spSvg.getBoundingClientRect();
      const xSvg = ((e.clientX - rect.left) / rect.width) * g.W;
      const fClicked = 0.1 + ((xSvg - g.padL) / g.pw) * 0.8;
      const clamped = Math.max(0.14, Math.min(0.86, Math.round(fClicked * 100) / 100));
      state.fA = clamped;
      document.getElementById("fa-slider").value = String(clamped);
      renderDynamicViews();
    });

    const scSvg = document.getElementById("scatter-svg");
    const scStage = document.getElementById("scatter-stage");
    const scTip = document.getElementById("scatter-tip");

    function handleScatterMove(clientX, clientY) {
      const g = state.scatterGeom;
      const rpa = state.lastRpaPoint;
      if (!g || !rpa) return;
      const rect = scSvg.getBoundingClientRect();
      const xSvg = ((clientX - rect.left) / rect.width) * g.W;
      const kVal = g.kMin + ((xSvg - g.padL) / g.pw) * (g.kMax - g.kMin);
      if (kVal < g.kMin || kVal > g.kMax) {
        hideScatterHover();
        return;
      }

      const q = kVal * kVal;
      const invS = evalChiN(q, rpa.scaled, rpa.dMat);
      const sx = g.padL + ((kVal - g.kMin) / (g.kMax - g.kMin)) * g.pw;
      const sy = g.padT + g.ph - ((Math.min(g.yMax, Math.max(g.yMin, invS)) - g.yMin) / (g.yMax - g.yMin)) * g.ph;

      const hg = document.getElementById("scatter-hover-g");
      if (hg) {
        hg.style.display = "block";
        const hx = document.getElementById("scatter-hx");
        hx.setAttribute("x1", sx.toFixed(1));
        hx.setAttribute("x2", sx.toFixed(1));
        const hd = document.getElementById("scatter-hdot");
        hd.setAttribute("cx", sx.toFixed(1));
        hd.setAttribute("cy", sy.toFixed(1));
      }

      const isZh = state.lang === "zh";
      scTip.innerHTML =
        '<div class="tt-hd">k R_g = ' + kVal.toFixed(2) + "</div>" +
        "<div>S⁻¹(k)/2 = <strong>" + (invS < 9999 ? invS.toFixed(2) : ">9999") + "</strong></div>" +
        '<div class="tt-muted">' + (isZh ? "q = (kR_g)²: " : "q = (kR_g)²: ") + q.toFixed(2) + "</div>" +
        '<div class="tt-muted">' + (isZh ? "对应尺度 D/R_g: " : "Scale D/R_g: ") + ((2 * Math.PI) / kVal).toFixed(2) + "</div>";

      placeTooltip(scTip, scStage, clientX - rect.left, clientY - rect.top);
    }

    function hideScatterHover() {
      const hg = document.getElementById("scatter-hover-g");
      if (hg) hg.style.display = "none";
      scTip.style.display = "none";
    }

    scSvg.addEventListener("mousemove", function (e) { handleScatterMove(e.clientX, e.clientY); });
    scSvg.addEventListener("mouseleave", hideScatterHover);
  }

  function renderLayerControlsAndGraph() {
    const t = TEXT[state.lang];
    document.getElementById("layer-pills").innerHTML = t.layers.map(function (ly, i) {
      return '<button type="button" class="layer-pill ' + (i === state.layer ? "active" : "") + '" data-layer="' + i + '">' + ly.tag + "</button>";
    }).join("");
    document.querySelectorAll("[data-layer]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.layer = Number(btn.getAttribute("data-layer"));
        renderLayerControlsAndGraph();
      });
    });
    document.getElementById("gine-note").textContent = t.layers[state.layer].note;
    document.getElementById("play-btn").textContent = state.playing ? t.pause : t.play;
    renderGraphSVG(state.lastRpaPoint);
  }

  function renderDynamicViews() {
    const t = TEXT[state.lang];
    const rpaPoint = solveRPAPoint(state.arch.nNodes, state.arch.edges, state.fA);
    state.lastRpaPoint = rpaPoint;
    const refPoint = solveRPAPoint(PRESETS[0].nNodes, PRESETS[0].edges, state.fA);

    document.getElementById("fa-val").textContent = "f_A = " + state.fA.toFixed(2) + " · f_B = " + (1 - state.fA).toFixed(2);
    const nA = state.arch.edges.filter(function (e) { return e.species === "A"; }).length;
    const nB = state.arch.edges.length - nA;
    document.getElementById("block-summary").textContent = state.arch.edges.length + " blocks (" + nA + "A / " + nB + "B)";

    const badge = document.getElementById("regime-badge");
    const isOod = state.arch.edges.length >= 6;
    badge.textContent = isOod ? t.regimeOod : t.regimeIn;
    badge.classList.toggle("ood", isOod);

    // Readout Strip
    const delta = rpaPoint && refPoint ? rpaPoint.chiStar - refPoint.chiStar : 0;
    const vals = rpaPoint
      ? [
          rpaPoint.chiStar.toFixed(2),
          rpaPoint.kStar.toFixed(2),
          rpaPoint.periodRg.toFixed(2),
          (delta >= 0 ? "+" : "") + delta.toFixed(2)
        ]
      : ["--", "--", "--", "--"];

    document.getElementById("readout-grid").innerHTML = t.readouts.map(function (r, i) {
      return (
        '<div class="ro-box">' +
          '<div class="ro-k">' + r.k + "</div>" +
          '<div class="ro-v">' + vals[i] + "</div>" +
          '<div class="ro-sub">' + r.sub + "</div>" +
        "</div>"
      );
    }).join("");

    renderLayerControlsAndGraph();
    renderSpinodalSVG(rpaPoint);
    renderScatterSVG(rpaPoint);
  }

  function renderAll() {
    const t = TEXT[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;
    document.getElementById("lang-en").classList.toggle("active", state.lang === "en");
    document.getElementById("lang-zh").classList.toggle("active", state.lang === "zh");
    applyTheme();

    document.getElementById("demo-nav-links").innerHTML = t.nav.map(function (n) {
      return '<a href="' + n.href + "?lang=" + state.lang + '" class="' + (n.active ? "active" : "") + '">' + n.label + "</a>";
    }).join("");

    document.getElementById("demo-kicker").textContent = t.kicker;
    document.getElementById("demo-title").textContent = t.title;
    document.getElementById("demo-sub").textContent = t.sub;
    const backBtn = document.getElementById("back-home-btn");
    backBtn.textContent = t.backBtn;
    backBtn.href = "index.html?lang=" + state.lang;

    // Presets
    document.getElementById("preset-bar").innerHTML =
      PRESETS.map(function (p) {
        const label = state.lang === "zh" ? p.nameZh : p.nameEn;
        const cls = "preset-btn" + (p.ood ? " ood" : "") + (state.arch.id === p.id ? " active" : "");
        return '<button type="button" class="' + cls + '" data-preset="' + p.id + '">' + label + "</button>";
      }).join("") +
      '<button type="button" class="preset-btn rand-btn" id="rand-tree-btn">' + t.randomBtn + "</button>";

    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-preset");
        const found = PRESETS.find(function (p) { return p.id === id; });
        if (!found) return;
        state.arch = cloneArch(found);
        recomputeCurve();
        renderAll();
      });
    });

    document.getElementById("rand-tree-btn").addEventListener("click", function () {
      state.arch = generateRandomOODTree();
      recomputeCurve();
      renderAll();
    });

    // Panel titles & legends
    document.getElementById("graph-panel-title").textContent = t.graphTitle;
    document.getElementById("rpa-panel-title").textContent = t.rpaTitle;
    document.getElementById("rpa-solver-tag").textContent = t.solverTag;
    document.getElementById("fa-label").textContent = t.faLabel;
    document.getElementById("click-hint").textContent = t.clickHint;
    document.getElementById("spinodal-title").textContent = t.spinodalTitle;
    document.getElementById("spinodal-legend").innerHTML =
      '<span><i class="leg-dot" style="background:var(--crimson);"></i>' + t.spinodalLegCur + "</span>" +
      '<span><i class="leg-dot" style="background:var(--text-muted);"></i>' + t.spinodalLegRef + "</span>";
    document.getElementById("scatter-title").textContent = t.scatterTitle;
    document.getElementById("scatter-legend").textContent = t.scatterLeg;

    // Benchmark Context Strip
    document.getElementById("bench-strip").innerHTML =
      "<div>" +
        '<div style="font-family:var(--serif); font-size:16px; font-weight:700; color:var(--text); margin-bottom:4px;">' + t.benchLeadTitle + "</div>" +
        '<div style="font-size:12.6px; color:var(--text-body); line-height:1.58;">' + t.benchLeadDesc + "</div>" +
      "</div>" +
      t.benchStats.map(function (b) {
        return (
          '<div class="ro-box">' +
            '<div class="ro-k">' + b.k + "</div>" +
            '<div class="ro-v" style="font-size:15.5px;">' + b.v + "</div>" +
            '<div class="ro-sub">' + b.sub + "</div>" +
          "</div>"
        );
      }).join("");

    document.getElementById("demo-footer").innerHTML =
      "<span>" + t.footerLeft + "</span>" +
      '<div class="footer-links">' +
        '<a href="index.html?lang=' + state.lang + '">Homepage ↗</a>' +
        '<a href="cv.html?lang=' + state.lang + '">CV ↗</a>' +
        '<a href="https://arxiv.org/abs/2610.20374" target="_blank" rel="noopener noreferrer">arXiv ↗</a>' +
        '<a href="https://www.yxliu.group/" target="_blank" rel="noopener noreferrer">Polyorder Lab ↗</a>' +
      "</div>";

    renderDynamicViews();
  }

  function startAnim() {
    clearInterval(animTimer);
    animTimer = setInterval(function () {
      if (!state.playing) return;
      state.layer = (state.layer + 1) % 6;
      renderLayerControlsAndGraph();
    }, 1500);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPrefs();
    recomputeCurve();
    renderAll();
    bindPlotInteractions();
    startAnim();

    const slider = document.getElementById("fa-slider");
    slider.value = String(state.fA);
    slider.addEventListener("input", function (e) {
      state.fA = Number(e.target.value);
      renderDynamicViews();
    });

    document.getElementById("play-btn").addEventListener("click", function () {
      state.playing = !state.playing;
      renderLayerControlsAndGraph();
    });

    document.getElementById("lang-en").addEventListener("click", function () {
      state.lang = "en";
      localStorage.setItem("hp_lang", "en");
      renderAll();
    });

    document.getElementById("lang-zh").addEventListener("click", function () {
      state.lang = "zh";
      localStorage.setItem("hp_lang", "zh");
      renderAll();
    });

    document.getElementById("theme-toggle").addEventListener("click", function () {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("hp_theme", state.theme);
      applyTheme();
      renderDynamicViews();
    });
  });
})();
