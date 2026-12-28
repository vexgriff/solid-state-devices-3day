/* ==========================================================================
   Chapter 1 (Crystal Properties: 1-1, 1-2) & Chapter 2 (Quantum: 2-1, 2-2)
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  /* ========================================================================
     SLIDE 1-1: Diamond Lattice & Miller Indices
     ======================================================================== */
  function buildSlide11SVG(state) {
    const { el, text, badge, standardDefs } = SSD.svg;
    const plane = state.plane; // '100' | '110' | '111'
    let svg = standardDefs('s11');

    // === LEFT PANEL: Silicon Diamond Cubic Unit Cell (x=10..332, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 322, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, '(a) Si Diamond Cubic Unit Cell (a = 5.43 Å)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    // Clean oblique 3D projection: origin (0,0,0) at bottom-left-front
    const ox = 86;
    const oy = 328;
    const L = 144;
    const dx = 62;
    const dy = -48;
    const proj = (u, v, w) => [ox + u * L + v * dx, oy - w * L + v * dy];

    // Cube wireframe edges (back edges dashed, front edges solid)
    const backEdges = [
      [[0, 1, 0], [1, 1, 0]],
      [[0, 1, 0], [0, 1, 1]],
      [[0, 0, 0], [0, 1, 0]],
    ];
    const frontEdges = [
      [[0, 0, 0], [1, 0, 0]],
      [[1, 0, 0], [1, 0, 1]],
      [[1, 0, 1], [0, 0, 1]],
      [[0, 0, 1], [0, 0, 0]],
      [[0, 1, 1], [1, 1, 1]],
      [[1, 1, 1], [1, 1, 0]],
      [[1, 0, 0], [1, 1, 0]],
      [[1, 0, 1], [1, 1, 1]],
      [[0, 0, 1], [0, 1, 1]],
    ];

    backEdges.forEach(([a, b]) => {
      const [x1, y1] = proj(...a);
      const [x2, y2] = proj(...b);
      svg += el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3', opacity: 0.65 });
    });
    frontEdges.forEach(([a, b]) => {
      const [x1, y1] = proj(...a);
      const [x2, y2] = proj(...b);
      svg += el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: 'var(--color-structure)', 'stroke-width': 1.4, opacity: 0.85 });
    });

    // Tetrahedral bonds from one interior atom (0.25, 0.25, 0.25) to its 4 nearest neighbors
    const tetCenter = [0.25, 0.25, 0.25];
    const tetNeighbors = [[0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5]];
    const [tcx, tcy] = proj(...tetCenter);
    tetNeighbors.forEach((nb) => {
      const [nx, ny] = proj(...nb);
      svg += el('line', { x1: tcx.toFixed(1), y1: tcy.toFixed(1), x2: nx.toFixed(1), y2: ny.toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 2.2 });
    });

    // FCC Corner + Face atoms
    const fccAtoms = [
      [0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1],
      [0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5],
    ];
    // 4 Interior Diamond sub-lattice atoms
    const innerAtoms = [
      [0.25, 0.25, 0.25], [0.75, 0.75, 0.25], [0.75, 0.25, 0.75], [0.25, 0.75, 0.75],
    ];

    fccAtoms.forEach((pt) => {
      const [x, y] = proj(...pt);
      svg += el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 6.2, fill: 'var(--color-electron)', stroke: 'var(--color-bg-svg)', 'stroke-width': 1.5 });
    });
    innerAtoms.forEach((pt) => {
      const [x, y] = proj(...pt);
      svg += el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 6.8, fill: 'var(--color-fermi)', stroke: 'var(--color-bg-svg)', 'stroke-width': 1.6 });
    });

    // Legend below unit cell
    svg += el('circle', { cx: 36, cy: 368, r: 5.5, fill: 'var(--color-electron)' });
    svg += text(48, 372, 'FCC Lattice (4 atoms/cell)', { fill: 'var(--color-text-sub)', 'font-size': 10.5 });
    svg += el('circle', { cx: 36, cy: 392, r: 5.5, fill: 'var(--color-fermi)' });
    svg += text(48, 396, '내부 4면체 서브격자 (+4 → 총 8 atoms/cell)', { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text(171, 416, '1개 원자가 4개와 공유결합 (109.5° Tetrahedral)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 10 });

    // === RIGHT PANEL: Miller Indices Planes (x=344..650, y=10..426) ===
    svg += el('rect', { x: 344, y: 10, width: 306, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(356, 30, '(b) Crystal Planes & Miller Indices (hkl)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const px0 = 424;
    const py0 = 248;
    const Lp = 126;
    const pdx = 56;
    const pdy = -42;
    const pProj = (u, v, w) => [px0 + u * Lp + v * pdx, py0 - w * Lp + v * pdy];

    // Axes x, y, z
    const [axO, ayO] = pProj(0, 0, 0);
    const [axX, ayX] = pProj(1.22, 0, 0);
    const [axY, ayY] = pProj(0, 1.32, 0);
    const [axZ, ayZ] = pProj(0, 0, 1.25);
    svg += el('line', { x1: axO, y1: ayO, x2: axX, y2: ayX, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s11-arr-axis)' });
    svg += el('line', { x1: axO, y1: ayO, x2: axY, y2: ayY, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s11-arr-axis)' });
    svg += el('line', { x1: axO, y1: ayO, x2: axZ, y2: ayZ, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s11-arr-axis)' });
    svg += text(axX + 5, ayX + 4, 'x', { fill: 'var(--color-axis)', 'font-size': 11, 'font-weight': 800 });
    svg += text(axY + 5, ayY + 2, 'y', { fill: 'var(--color-axis)', 'font-size': 11, 'font-weight': 800 });
    svg += text(axZ - 4, ayZ - 5, 'z', { fill: 'var(--color-axis)', 'font-size': 11, 'font-weight': 800 });

    // Unit cube wireframe
    backEdges.concat(frontEdges).forEach(([a, b]) => {
      const [x1, y1] = pProj(...a);
      const [x2, y2] = pProj(...b);
      svg += el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: 'var(--color-structure)', 'stroke-width': 1.1, opacity: 0.5 });
    });

    // Active Miller plane polygon + normal direction vector [hkl]
    const planeMeta = {
      '100': {
        pts: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]],
        color: 'var(--color-electron)',
        fill: 'var(--color-electron-soft)',
        intercept: '(1, ∞, ∞) → 역수 → (100)',
        note: 'CMOS 표준 Si 웨이퍼 면 (계면 결함 최소)',
        density: '6.78 × 10¹⁴ atoms/cm²',
      },
      '110': {
        pts: [[1, 0, 0], [0, 1, 0], [0, 1, 1], [1, 0, 1]],
        color: 'var(--color-fermi)',
        fill: 'var(--color-fermi-soft)',
        intercept: '(1, 1, ∞) → 역수 → (110)',
        note: '벽개면(Cleavage Plane) · FinFET 측벽 채널',
        density: '9.59 × 10¹⁴ atoms/cm²',
      },
      '111': {
        pts: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
        color: 'var(--color-hole)',
        fill: 'var(--color-hole-soft)',
        intercept: '(1, 1, 1) → 역수 → (111)',
        note: '가장 조밀한 원자 배열 · BJT / 에피택시 활용',
        density: '7.83 × 10¹⁴ atoms/cm² (이중층)',
      },
    };
    const pm = planeMeta[plane];
    const polyStr = pm.pts.map((pt) => pProj(...pt).map((n) => n.toFixed(1)).join(',')).join(' ');
    svg += el('polygon', { points: polyStr, fill: pm.fill, stroke: pm.color, 'stroke-width': 2.5 });
    svg += badge(497, 56, `Active Plane: (${plane})`, pm.fill, pm.color, { w: 146, h: 20, fontSize: 10.5 });

    // Info box below Miller cube
    svg += el('rect', { x: 358, y: 294, width: 278, height: 118, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(370, 316, '절편 → 역수 → 최소정수:', { fill: 'var(--color-text-sub)', 'font-size': 10, 'font-weight': 700 });
    svg += text(370, 336, pm.intercept, { fill: pm.color, 'font-size': 11.5, 'font-weight': 800 });
    svg += text(370, 360, `표면 원자 밀도: ${pm.density}`, { fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text(370, 382, pm.note, { fill: 'var(--color-text-sub)', 'font-size': 10.2, 'font-weight': 600 });
    svg += text(370, 402, '입방정계(Cubic)에서는 [hkl] 방향 ⊥ (hkl) 면', { fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 700 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Silicon Diamond Cubic Lattice and Miller Indices Crystal Planes">${svg}</svg>`,
      meta: pm,
    };
  }

  SSD.slides['1-1'] = {
    id: '1-1',
    chapter: 'Ch. 1 Crystal Properties',
    shortCode: '1-1',
    title: 'Diamond Lattice & Miller Indices',
    subtitle: 'Si Crystal Structure · Principal Planes (100), (110), (111)',
    defaultState: { plane: '100' },
    render(state) {
      const { svg, meta } = buildSlide11SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">1-1</span>
            <h1 class="slide-title">Diamond Lattice &amp; Miller Indices</h1>
          </div>
          <span class="slide-subtitle">Ch. 1 Crystal Properties · Streetman §1.2</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="1-1 Si Diamond Lattice & Miller Indices">${svg}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">결정면 선택 (hkl)</span>
              <div class="seg-group" role="group" aria-label="Miller Index Plane">
                <button type="button" class="seg-btn ${state.plane === '100' ? 'active' : ''}" data-set="plane:100">(100) CMOS</button>
                <button type="button" class="seg-btn ${state.plane === '110' ? 'active' : ''}" data-set="plane:110">(110) FinFET</button>
                <button type="button" class="seg-btn ${state.plane === '111' ? 'active' : ''}" data-set="plane:111">(111) Dense</button>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Silicon Unit Cell &amp; Plane Density</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="a_{\\text{Si}} = 5.43\\,\\text{\\AA}, \\quad N_{\\text{Si}} = \\frac{8}{a^3} \\approx 5.0\\times 10^{22}\\,\\text{cm}^{-3}"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="(hkl) = \\text{LCM}\\!\\left(\\frac{1}{x_0},\\frac{1}{y_0},\\frac{1}{z_0}\\right)"></div>
                <span class="eq-tag">[hkl] ⊥ (hkl)</span>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Active Plane</span><span class="metric-v" style="color:var(--color-electron)">(${state.plane})</span></div>
              <div class="metric-chip"><span class="metric-k">Atoms / Cell</span><span class="metric-v">8 (FCC+4)</span></div>
              <div class="metric-chip"><span class="metric-k">Lattice a</span><span class="metric-v" style="color:var(--color-fermi)">5.43 Å</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>Diamond 구조:</strong> 2개의 FCC 격자가 대각선으로 <span class="math" data-tex="(\\frac{1}{4},\\frac{1}{4},\\frac{1}{4})"></span>만큼 겹쳐 있으며, 각 Si 원자는 4개 이웃과 정사면체 <strong>Covalent Bond</strong>를 이룬다.</li>
              <li class="bullet-item accent-fermi"><strong>Zincblende (화합물):</strong> GaAs, InP 등은 2개의 FCC 서브격자에 서로 다른 원소(III족, V족)가 배치된 구조이다.</li>
              <li class="bullet-item accent-hole"><strong>Miller Indices (hkl):</strong> 결정면의 축 절편의 역수를 최소 정수로 표기하며, 표기법은 면 <strong>(hkl)</strong>·등가면 <strong>{hkl}</strong>·방향 <strong>[hkl]</strong>을 구분한다.</li>
              <li class="bullet-item accent-pos"><strong>공정 선택 이유:</strong> <strong>(100) Si 웨이퍼</strong>는 Si–SiO₂ 계면 댕글링 본드가 가장 적어 MOSFET 이동도가 우수하므로 표준 기판으로 쓰인다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '반도체 소자는 단결정(Single Crystal) 위에 원자 단위로 정밀하게 쌓아 올립니다. 같은 실리콘이라도 어느 면으로 자르느냐((100) vs (111))에 따라 표면 원자 밀도와 산화막 품질이 달라집니다.',
      pitfalls: [
        '<strong>괄호 표기 혼동:</strong> (100)은 특정 면 하나, {100}은 대칭인 6개 면 전체, [100]은 방향 벡터입니다.',
        '<strong>실리콘 원자 밀도 감각:</strong> Si 원자는 $5\\times 10^{22}\\text{ cm}^{-3}$이고, 도핑 농도는 보통 $10^{15}\\sim 10^{18}\\text{ cm}^{-3}$이므로 실리콘 원자 수만~수천만 개당 불순물 1개 비율입니다!',
      ],
      qa: [
        { q: 'Q. 왜 모든 CMOS 칩은 (111)이 아니라 (100) 웨이퍼 위에 만들까요?', a: '(100) 면이 SiO₂ 게이트 산화막을 키울 때 계면 트랩(Interface Trap) 밀도가 가장 낮아 트랜지스터 문턱전압 안정성과 전자 이동도가 뛰어나기 때문입니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 1-2: Epitaxy & Substitutional Doping Basics
     ======================================================================== */
  function buildSlide12SVG(state) {
    const { el, text, badge, standardDefs } = SSD.svg;
    const mode = state.dopeMode; // 'intrinsic' | 'ntype' | 'ptype'
    let svg = standardDefs('s12');

    // === LEFT PANEL: 2D Silicon Covalent Bond Lattice (x=10..352, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 342, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, '(a) Si 2D Covalent Lattice & Doping', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const modeBadge =
      mode === 'ntype'
        ? badge(282, 26, 'n-type (Donor P)', 'var(--color-electron-soft)', 'var(--color-electron)', { w: 118, h: 19, fontSize: 9.8 })
        : mode === 'ptype'
        ? badge(282, 26, 'p-type (Acceptor B)', 'var(--color-hole-soft)', 'var(--color-hole)', { w: 124, h: 19, fontSize: 9.8 })
        : badge(282, 26, 'Intrinsic Si', 'var(--color-structure-soft)', 'var(--color-structure)', { w: 96, h: 19, fontSize: 9.8 });
    svg += modeBadge;

    const cols = [86, 181, 276];
    const rows = [110, 205, 300];

    // Draw double covalent bonds between neighboring atoms
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cx = cols[c];
        const cy = rows[r];
        if (c < 2) {
          svg += el('line', { x1: cx + 22, y1: cy - 4, x2: cols[c + 1] - 22, y2: cy - 4, stroke: 'var(--color-axis)', 'stroke-width': 1.5 });
          svg += el('line', { x1: cx + 22, y1: cy + 4, x2: cols[c + 1] - 22, y2: cy + 4, stroke: 'var(--color-axis)', 'stroke-width': 1.5 });
        }
        if (r < 2) {
          svg += el('line', { x1: cx - 4, y1: cy + 22, x2: cx - 4, y2: rows[r + 1] - 22, stroke: 'var(--color-axis)', 'stroke-width': 1.5 });
          svg += el('line', { x1: cx + 4, y1: cy + 22, x2: cx + 4, y2: rows[r + 1] - 22, stroke: 'var(--color-axis)', 'stroke-width': 1.5 });
        }
      }
    }

    // Draw atoms (center atom r=1, c=1 changes based on doping mode!)
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cx = cols[c];
        const cy = rows[r];
        const isCenter = r === 1 && c === 1;
        let fill = 'var(--color-structure-soft)';
        let stroke = 'var(--color-structure)';
        let lbl = 'Si';
        let fg = 'var(--color-text)';
        if (isCenter && mode === 'ntype') {
          fill = 'var(--color-electron-soft)';
          stroke = 'var(--color-electron)';
          lbl = 'P⁺';
          fg = 'var(--color-electron)';
        } else if (isCenter && mode === 'ptype') {
          fill = 'var(--color-hole-soft)';
          stroke = 'var(--color-hole)';
          lbl = 'B⁻';
          fg = 'var(--color-hole)';
        }
        svg += el('circle', { cx, cy, r: 21, fill, stroke, 'stroke-width': isCenter ? 2.4 : 1.5 });
        svg += text(cx, cy + 4.5, lbl, { 'text-anchor': 'middle', fill: fg, 'font-size': 13, 'font-weight': 800 });
      }
    }

    // Extra free electron (n-type) or missing bond hole (p-type)
    if (mode === 'ntype') {
      svg += el('circle', { cx: 228, cy: 162, r: 8, fill: 'var(--color-electron)', stroke: 'var(--color-bg-svg)', 'stroke-width': 1.5 });
      svg += text(228, 165.5, 'e⁻', { 'text-anchor': 'middle', fill: '#0B1120', 'font-size': 9.5, 'font-weight': 900 });
      svg += el('path', { d: 'M199,189 Q214,175 221,169', fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 1.8, 'stroke-dasharray': '3 2', 'marker-end': 'url(#s12-arr-e)' });
      svg += text(181, 368, '5족(P, As) 원소: 5번째 전자가 쉽게 이온화 → 자유 전자 제공', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.3, 'font-weight': 800 });
      svg += text(181, 390, '고정 양이온(P⁺) 형성 · 상온에서 거의 100% 이온화 (n₀ ≈ Nd)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8 });
    } else if (mode === 'ptype') {
      // Hollow circle for Hole on right bond of B-
      svg += el('circle', { cx: 228, cy: 205, r: 7.5, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 2.4 });
      svg += text(228, 190, 'h⁺ (Hole)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });
      svg += text(181, 368, '3족(B) 원소: 결합 전자 1개 부족 → 빈자리(Hole) 형성', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10.3, 'font-weight': 800 });
      svg += text(181, 390, '고정 음이온(B⁻) 형성 · 상온에서 거의 100% 이온화 (p₀ ≈ Nₐ)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8 });
    } else {
      svg += text(181, 368, '순수 4족 Si: 모든 원자가 4개의 공유결합 완성', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(181, 390, '열에너지로 끊어진 소수 EHP만 전도 (nᵢ ≈ 1.5×10¹⁰ cm⁻³)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8 });
    }

    // === RIGHT TOP PANEL: Energy Band Impurity Level (x=364..650, y=10..216) ===
    svg += el('rect', { x: 364, y: 10, width: 286, height: 206, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(376, 30, '(b) Shallow Impurity Energy Level', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const bx1 = 392;
    const bx2 = 626;
    const yEc = 66;
    const yEi = 118;
    const yEv = 170;

    svg += el('line', { x1: bx1, y1: yEc, x2: bx2, y2: yEc, stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += el('line', { x1: bx1, y1: yEi, x2: bx2, y2: yEi, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
    svg += el('line', { x1: bx1, y1: yEv, x2: bx2, y2: yEv, stroke: 'var(--color-hole)', 'stroke-width': 2.5 });
    svg += text(bx1 - 6, yEc + 4, 'Ec', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 11, 'font-weight': 800 });
    svg += text(bx1 - 6, yEi + 4, 'Ei', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10.5 });
    svg += text(bx1 - 6, yEv + 4, 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 800 });

    if (mode === 'ntype') {
      const yEd = yEc + 14;
      svg += el('line', { x1: bx1 + 24, y1: yEd, x2: bx2 - 24, y2: yEd, stroke: 'var(--color-electron)', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' });
      svg += el('line', { x1: bx1, y1: yEc + 26, x2: bx2, y2: yEc + 26, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });
      svg += el('line', { x1: 508, y1: yEd - 1, x2: 508, y2: yEc + 3, stroke: 'var(--color-electron)', 'stroke-width': 1.8, 'marker-end': 'url(#s12-arr-e)' });
      svg += text(bx2 - 4, yEd - 3, 'Ed (Ec-0.045eV)', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 9.5, 'font-weight': 800 });
      svg += text(bx2 - 4, yEc + 39, 'EF (Ec 근처로 상승)', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    } else if (mode === 'ptype') {
      const yEa = yEv - 14;
      svg += el('line', { x1: bx1 + 24, y1: yEa, x2: bx2 - 24, y2: yEa, stroke: 'var(--color-hole)', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' });
      svg += el('line', { x1: bx1, y1: yEv - 26, x2: bx2, y2: yEv - 26, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });
      svg += el('line', { x1: 508, y1: yEv - 2, x2: 508, y2: yEa + 3, stroke: 'var(--color-hole)', 'stroke-width': 1.8, 'marker-end': 'url(#s12-arr-h)' });
      svg += text(bx2 - 4, yEa + 12, 'Ea (Ev+0.045eV)', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 9.5, 'font-weight': 800 });
      svg += text(bx2 - 4, yEv - 31, 'EF (Ev 근처로 하강)', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    } else {
      svg += el('line', { x1: bx1, y1: yEi, x2: bx2, y2: yEi, stroke: 'var(--color-fermi)', 'stroke-width': 2 });
      svg += text(bx2 - 4, yEi - 6, 'EF = Ei (중앙)', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    }
    svg += text(507, 202, 'E_g(Si) = 1.12 eV  vs.  이온화 에너지 ≈ 0.045 eV', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.6, 'font-weight': 700 });

    // === RIGHT BOTTOM PANEL: Wafer & Epitaxy Process (x=364..650, y=228..426) ===
    svg += el('rect', { x: 364, y: 228, width: 286, height: 198, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(376, 248, '(c) Epitaxial Growth & Ion Implantation', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    // Substrate + Epi layer + Implant arrows
    svg += el('rect', { x: 386, y: 342, width: 242, height: 42, rx: 3, fill: 'var(--color-structure-soft)', stroke: 'var(--color-structure)', 'stroke-width': 1.4 });
    svg += text(507, 367, 'Czochralski (CZ) Si Substrate (p⁺ or n⁺)', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10, 'font-weight': 700 });

    svg += el('rect', { x: 386, y: 304, width: 242, height: 38, rx: 3, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.5 });
    svg += text(507, 327, 'Epitaxial Layer (CVD / MBE — 기판 결정 방향 계승)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });

    [432, 482, 532, 582].forEach((ix) => {
      svg += el('line', { x1: ix, y1: 266, x2: ix, y2: 298, stroke: 'var(--color-fermi)', 'stroke-width': 1.6, 'marker-end': 'url(#s12-arr-f)' });
    });
    svg += text(507, 262, 'Gas Precursor (Epi) / Accelerated Dopant Ions', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.6, 'font-weight': 700 });
    svg += text(507, 408, 'Ion Implantation → 정밀 농도·깊이 제어 + RTA(열처리 복구)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.6, 'font-weight': 700 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Silicon Covalent Doping Lattice, Impurity Energy Levels, and Epitaxial Growth">${svg}</svg>`;
  }

  SSD.slides['1-2'] = {
    id: '1-2',
    chapter: 'Ch. 1 Crystal Properties',
    shortCode: '1-2',
    title: 'Epitaxy & Substitutional Doping Basics',
    subtitle: 'CZ Wafer · CVD/MBE Epitaxy · n-type & p-type Doping',
    defaultState: { dopeMode: 'ntype' },
    render(state) {
      const svg = buildSlide12SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">1-2</span>
            <h1 class="slide-title">Epitaxy &amp; Doping Basics</h1>
          </div>
          <span class="slide-subtitle">Ch. 1 Crystal Properties · Streetman §1.3–1.4</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="1-2 Silicon Doping & Epitaxial Growth">${svg}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">도핑 상태</span>
              <div class="seg-group" role="group" aria-label="Doping Mode">
                <button type="button" class="seg-btn ${state.dopeMode === 'intrinsic' ? 'active' : ''}" data-set="dopeMode:intrinsic">Intrinsic</button>
                <button type="button" class="seg-btn ${state.dopeMode === 'ntype' ? 'active' : ''}" data-set="dopeMode:ntype">n-type (P)</button>
                <button type="button" class="seg-btn ${state.dopeMode === 'ptype' ? 'active' : ''}" data-set="dopeMode:ptype">p-type (B)</button>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Complete Ionization &amp; Charge Neutrality (300 K)</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="n_0 + N_a^- = p_0 + N_d^+"></div>
                <span class="eq-tag">전기적 중성</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="n\\text{-type: } n_0 \\approx N_d, \\quad p\\text{-type: } p_0 \\approx N_a"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Donor (n)</span><span class="metric-v" style="color:var(--color-electron)">P, As (V족)</span></div>
              <div class="metric-chip"><span class="metric-k">Acceptor (p)</span><span class="metric-v" style="color:var(--color-hole)">B (III족)</span></div>
              <div class="metric-chip"><span class="metric-k">Ionization ΔE</span><span class="metric-v" style="color:var(--color-fermi)">≈ 0.045 eV</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>단결정 웨이퍼 성장:</strong> 용융 Si에서 Seed Crystal을 끌어올리는 <strong>Czochralski (CZ)</strong> 법으로 대구경 단결정 Ingot을 제작한다.</li>
              <li class="bullet-item accent-fermi"><strong>Epitaxy (CVD / MBE):</strong> 기판의 결정 격자를 그대로 이어받아 고순도·정밀 도핑된 얇은 단결정 박막을 성장시킨다.</li>
              <li class="bullet-item"><strong>Substitutional Doping:</strong> Si 자리에 <strong>V족 Donor</strong>(<span class="term-e">P, As</span>)를 넣으면 n-type, <strong>III족 Acceptor</strong>(<span class="term-h">B</span>)를 넣으면 p-type이 되며 상온 열에너지(26 meV)로 거의 완전 이온화된다.</li>
              <li class="bullet-item accent-hole"><strong>Ion Implantation &amp; Anneal:</strong> 불순물 이온을 가속 주입해 깊이와 농도를 정밀 제어하고, <strong>RTA 열처리</strong>로 격자 손상을 복구·활성화한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '순수 Si는 부도체에 가깝지만, 100만 개당 1개꼴로 P(전자 1개 남음)나 B(전자 1개 부족)를 끼워 넣으면 전기전도도를 수만 배 이상 정밀하게 설계할 수 있습니다.',
      pitfalls: [
        '<strong>"n-type 반도체는 전체적으로 음전하(-)를 띠나요?"</strong> → 절대 아닙니다! 여분의 자유 전자(-)와 이온화된 Donor 이온(P⁺) 개수가 같으므로 <strong>반도체 덩어리 전체는 항상 전기적으로 중성</strong>입니다.',
      ],
      qa: [
        { q: 'Q. Ion Implantation 직후에 반드시 Anneal(열처리) 공정을 거치는 두 가지 이유는?', a: '① 고에너지 이온 충돌로 깨진 Si 결정 격자를 복구(Recrystallization)하고, ② 격자 틈새에 박힌 불순물 원자를 정식 치환 자리(Substitutional Site)로 이동시켜 전기적으로 활성화(Activation)하기 위해서입니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 2-1: 1D Infinite Potential Well & Energy Quantization
     ======================================================================== */
  function buildSlide21SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, areaPath, scaleLinear } = SSD.svg;
    const nSel = Math.round(state.qn); // 1..4
    const L_nm = state.wellL; // 1.0..4.0 nm

    // E_n = hbar^2 * pi^2 * n^2 / (2 m0 L^2) in eV -> 0.376 * n^2 / L_nm^2 eV (free electron mass)
    const E_of = (n) => (0.376 * n * n) / (L_nm * L_nm);
    const E_sel = E_of(nSel);
    const E_max_plot = Math.max(1.8, E_of(4) * 1.15);

    let svg = standardDefs('s21');

    // === LEFT PANEL: 1D Potential Well, Energy Levels & psi_n(x) (x=10..396, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 386, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, `(a) 1D Infinite Potential Well (L = ${L_nm.toFixed(1)} nm)`, { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const wxL = 78;
    const wxR = 336;
    const wyT = 56;
    const wyB = 384;
    const mapY = scaleLinear([0, E_max_plot], [wyB, wyT]);

    // Infinite barrier walls (hatched)
    svg += el('rect', { x: 26, y: wyT, width: wxL - 26, height: wyB - wyT, fill: 'url(#s21-hatch-metal)', stroke: 'none' });
    svg += el('rect', { x: wxR, y: wyT, width: 48, height: wyB - wyT, fill: 'url(#s21-hatch-metal)', stroke: 'none' });
    svg += el('path', { d: `M${wxL},${wyT} L${wxL},${wyB} L${wxR},${wyB} L${wxR},${wyT}`, fill: 'none', stroke: 'var(--color-structure)', 'stroke-width': 2.6 });
    svg += text(52, wyT - 6, 'V = ∞', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 10.2, 'font-weight': 800 });
    svg += text(360, wyT - 6, 'V = ∞', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 10.2, 'font-weight': 800 });
    svg += text(wxL, wyB + 16, '0', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text(wxR, wyB + 16, `L = ${L_nm.toFixed(1)} nm`, { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text((wxL + wxR) / 2, wyB + 32, 'Position x (V = 0 inside well)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 10 });

    // Plot n = 1..4 levels + exact sin(n pi x / L) wavefunctions
    for (let n = 1; n <= 4; n++) {
      const En = E_of(n);
      const yBase = mapY(En);
      const isSel = n === nSel;
      const amp = isSel ? 24 : 14;
      const stroke = isSel ? 'var(--color-electron)' : 'var(--color-axis)';

      // Baseline level
      svg += el('line', { x1: wxL, y1: yBase.toFixed(1), x2: wxR, y2: yBase.toFixed(1), stroke: isSel ? 'var(--color-fermi)' : 'var(--border-strong)', 'stroke-width': isSel ? 1.8 : 1, 'stroke-dasharray': isSel ? '5 3' : '3 3' });

      // Exact psi_n(x) sine curve
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const u = i / 80;
        const px = wxL + u * (wxR - wxL);
        const py = yBase - amp * Math.sin(n * Math.PI * u);
        pts.push([px, py]);
      }
      svg += el('path', { d: polylinePath(pts), fill: 'none', stroke, 'stroke-width': isSel ? 2.6 : 1.4, opacity: isSel ? 1 : 0.65 });
      svg += text(wxR + 6, yBase + 4, `n=${n}`, { fill: isSel ? 'var(--color-fermi)' : 'var(--color-text-sub)', 'font-size': 10.5, 'font-weight': isSel ? 800 : 600 });
    }

    // === RIGHT PANEL: |psi_n(x)|^2 Probability Density & Energy Scaling (x=408..650, y=10..426) ===
    svg += el('rect', { x: 408, y: 10, width: 242, height: 212, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(420, 30, `(b) Probability |ψ_${nSel}(x)|²`, { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const pxL = 432;
    const pxR = 630;
    const pyB = 186;
    const pyT = 62;
    svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 4, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.3 });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxL, y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s21-arr-axis)' });

    const probPts = [];
    for (let i = 0; i <= 90; i++) {
      const u = i / 90;
      const val = Math.pow(Math.sin(nSel * Math.PI * u), 2);
      probPts.push([pxL + u * (pxR - pxL), pyB - val * (pyB - pyT - 10)]);
    }
    svg += el('path', { d: areaPath(probPts, pyB), fill: 'var(--color-electron-soft)', stroke: 'none' });
    svg += el('path', { d: polylinePath(probPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.4 });
    svg += text(531, 206, `노드(확률 0 지점) 개수 = n - 1 = ${nSel - 1}개`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });

    // Bottom-Right: E_n vs n^2 scaling bar/readout
    svg += el('rect', { x: 408, y: 234, width: 242, height: 192, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(420, 254, '(c) Quantization E_n ∝ n² / L²', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    [1, 2, 3, 4].forEach((n, idx) => {
      const yRow = 282 + idx * 32;
      const En = E_of(n);
      const barW = Math.max(8, Math.min(138, (En / E_of(4)) * 138));
      const isSel = n === nSel;
      svg += text(422, yRow + 11, `E_${n}`, { fill: isSel ? 'var(--color-fermi)' : 'var(--color-text-sub)', 'font-size': 10.5, 'font-weight': 800 });
      svg += el('rect', { x: 446, y: yRow, width: barW.toFixed(1), height: 15, rx: 3, fill: isSel ? 'var(--color-fermi)' : 'var(--color-electron-soft)', stroke: isSel ? 'var(--color-fermi)' : 'var(--color-electron)', 'stroke-width': 1.2 });
      svg += text(452 + barW, yRow + 11, `${En.toFixed(2)} eV`, { fill: isSel ? 'var(--color-fermi)' : 'var(--color-text)', 'font-size': 9.8, 'font-weight': 700 });
    });
    svg += text(529, 414, '우물 폭 L ↓ → 양자화 간격 급증 (Quantum Well)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="1D Infinite Potential Well Wavefunctions and Quantized Energy Levels">${svg}</svg>`,
      metrics: { En: `${E_sel.toFixed(2)} eV`, E1: `${E_of(1).toFixed(2)} eV`, nodes: `${nSel - 1}개` },
    };
  }

  SSD.slides['2-1'] = {
    id: '2-1',
    chapter: 'Ch. 2 Atoms & Electrons',
    shortCode: '2-1',
    title: '1D Potential Well & Energy Quantization',
    subtitle: 'Schrödinger Equation · Standing Waves · Quantum Confinement',
    defaultState: { qn: 2, wellL: 2.0 },
    render(state) {
      const { svg, metrics } = buildSlide21SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">2-1</span>
            <h1 class="slide-title">1D Potential Well &amp; Energy Quantization</h1>
          </div>
          <span class="slide-subtitle">Ch. 2 Atoms &amp; Electrons · Streetman §2.4</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="2-1 1D Potential Well & Energy Quantization">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s21-n">양자수 n</label>
                <input id="s21-n" class="ctrl-slider" type="range" min="1" max="4" step="1" value="${state.qn}" data-bind="qn" />
                <span class="ctrl-value">n = ${state.qn}</span>
              </div>
              <div class="ctrl-group">
                <label class="ctrl-label" for="s21-l">폭 L</label>
                <input id="s21-l" class="ctrl-slider" type="range" min="1.0" max="4.0" step="0.2" value="${state.wellL}" data-bind="wellL" />
                <span class="ctrl-value">${Number(state.wellL).toFixed(1)} nm</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Time-Independent Schrödinger Solution</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + V(x)\\psi = E\\psi"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="E_n = \\frac{\\hbar^2 \\pi^2 n^2}{2m L^2}"></div>
                <div class="eq-math math" data-tex="\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Selected E_n</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.En}</span></div>
              <div class="metric-chip"><span class="metric-k">Ground E₁</span><span class="metric-v" style="color:var(--color-electron)">${metrics.E1}</span></div>
              <div class="metric-chip"><span class="metric-k">Nodes</span><span class="metric-v">${metrics.nodes}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>경계 조건과 양자화:</strong> 벽면(<span class="math" data-tex="x=0, L"></span>)에서 파동함수 <span class="math" data-tex="\\psi = 0"></span>이 되어야 하므로 <strong>정상파(Standing Wave)</strong>만 허용되어 에너지가 불연속 값 <span class="math" data-tex="E_n"></span>으로 양자화된다.</li>
              <li class="bullet-item accent-fermi"><strong>Zero-Point Energy:</strong> 바닥 상태(<span class="math" data-tex="n=1"></span>)에서도 에너지가 0이 아니다(<span class="math" data-tex="E_1 > 0"></span>, 불확정성 원리 결과).</li>
              <li class="bullet-item accent-hole"><strong>확률 밀도 해석:</strong> 파동함수 자체보다 제곱 <span class="math" data-tex="|\\psi_n(x)|^2"></span>가 해당 위치에서 전자를 발견할 <strong>확률 밀도</strong>를 의미한다.</li>
              <li class="bullet-item accent-pos"><strong>나노소자 직결 (Quantum Confinement):</strong> 우물 폭 <span class="term-e">L</span>이 나노미터로 줄어들면 <span class="math" data-tex="E_n \\propto 1/L^2"></span>로 준위 간격이 벌어져 LED 색 조절·양자점 소자에 응용된다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '양 끝이 고정된 기타 줄을 튕기면 정수 배의 진동수(1배음, 2배음…)만 울리는 것과 100% 같은 원리입니다. 전자가 우물에 갇히면 파동 성질 때문에 특정 에너지만 허용됩니다.',
      pitfalls: [
        '<strong>"왜 n=2일 때 우물 정중앙에서 전자를 발견할 확률이 0인가요?"</strong> → 입자가 아니라 파동으로 존재하기 때문입니다. n=2 정상파의 마디(Node)에서는 확률밀도 |ψ|² = 0이 됩니다.',
      ],
      qa: [
        { q: 'Q. 양자우물(Quantum Well)의 폭 L을 절반(L/2)으로 줄이면 바닥 에너지 E₁은 몇 배가 되나요?', a: 'E₁ ∝ 1/L² 이므로 정확히 4배가 됩니다. 슬라이더로 L을 2.0 nm에서 1.0 nm로 줄여 직접 확인해 보세요!' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 2-2: Quantum Tunneling Concept
     ======================================================================== */
  function buildSlide22SVG(state) {
    const { el, text, badge, standardDefs, doubleArrowH, polylinePath } = SSD.svg;
    const thickNm = state.barrierNm; // 0.5 to 2.8 nm
    // Barrier height V0 - E = 1.0 eV -> kappa = sqrt(2m*(V0-E))/hbar ≈ 5.12 nm^-1 (scaled visually to 1.6 nm^-1 for clear e^-2ka range across 0.5~2.8nm)
    const kappaVis = 1.45; // nm^-1 illustrative effective mass barrier
    const T_prob = Math.exp(-2 * kappaVis * thickNm);

    let svg = standardDefs('s22');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 280, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, `(a) Wavefunction Tunneling through Finite Barrier (V₀ > E, a = ${thickNm.toFixed(1)} nm)`, { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const xL = 44;
    const xR = 626;
    const yBase = 236;
    const yE = 164;
    const yV0 = 76;

    const bx1 = 266;
    const bwPx = Math.max(36, Math.min(182, thickNm * 62));
    const bx2 = bx1 + bwPx;

    // Barrier rectangle
    svg += el('rect', { x: bx1, y: yV0, width: bwPx.toFixed(1), height: yBase - yV0, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 2 });
    svg += text((bx1 + bx2) / 2, yV0 + 22, 'Potential Barrier V₀', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 10.5, 'font-weight': 800 });

    // Energy axis & E line
    svg += el('line', { x1: xL, y1: yBase, x2: xR + 6, y2: yBase, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s22-arr-axis)' });
    svg += el('line', { x1: xL, y1: yBase, x2: xL, y2: 52, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s22-arr-axis)' });
    svg += el('line', { x1: xL, y1: yE, x2: xR, y2: yE, stroke: 'var(--color-fermi)', 'stroke-width': 1.3, 'stroke-dasharray': '5 4' });
    svg += text(xL - 5, yE + 4, 'E', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 11.5, 'font-weight': 800 });
    svg += text(xL - 5, yV0 + 4, 'V₀', { 'text-anchor': 'end', fill: 'var(--color-oxide)', 'font-size': 11, 'font-weight': 800 });

    // Region I: Incident + Reflected wave
    const ampIn = 34;
    const r1Pts = [];
    for (let i = 0; i <= 90; i++) {
      const px = xL + ((bx1 - xL) * i) / 90;
      const phase = ((px - xL) / 24) * Math.PI;
      r1Pts.push([px, yE - ampIn * Math.sin(phase)]);
    }
    const yAtBx1 = r1Pts[r1Pts.length - 1][1];
    // Ensure continuity at bx1 by starting exponential from ampIn * 0.85
    const envStart = ampIn * 0.82;
    const r1Clean = [];
    for (let i = 0; i <= 90; i++) {
      const u = i / 90;
      const px = xL + u * (bx1 - xL);
      const val = ampIn * Math.cos((1 - u) * 5.2 * Math.PI) * 0.82;
      r1Clean.push([px, yE - val]);
    }
    svg += el('path', { d: polylinePath(r1Clean), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5 });

    // Region II: Exponential decay e^(-kappa * x) inside barrier
    const r2Pts = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const px = bx1 + u * bwPx;
      const decay = envStart * Math.exp(-kappaVis * thickNm * u);
      r2Pts.push([px, yE - decay]);
    }
    svg += el('path', { d: polylinePath(r2Pts), fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 2.6 });

    // Region III: Transmitted wave with reduced amplitude sqrt(T)
    const ampOut = envStart * Math.exp(-kappaVis * thickNm);
    const r3Pts = [];
    for (let i = 0; i <= 80; i++) {
      const px = bx2 + ((xR - bx2) * i) / 80;
      const val = ampOut * Math.cos(((px - bx2) / 22) * Math.PI);
      r3Pts.push([px, yE - val]);
    }
    svg += el('path', { d: polylinePath(r3Pts), fill: 'none', stroke: 'var(--color-positive)', 'stroke-width': 2.4 });

    // Region Labels & width arrow
    svg += text((xL + bx1) / 2, 110, 'Region I: 입사 + 반사파', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text((bx1 + bx2) / 2, yE + 32, 'e⁻ᵏˣ 감쇠', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text((bx2 + xR) / 2, 110, 'Region III: 투과파 (Tunneling)', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10.5, 'font-weight': 800 });
    svg += doubleArrowH(bx1 + 2, bx2 - 2, yBase + 16, 'var(--color-oxide)', 's22');
    svg += text((bx1 + bx2) / 2, yBase + 34, `장벽 두께 a = ${thickNm.toFixed(1)} nm`, { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 10.5, 'font-weight': 800 });

    // === BOTTOM PANEL: Real-World Device Applications of Tunneling (y=302..426) ===
    svg += el('rect', { x: 10, y: 302, width: 640, height: 124, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 322, '(b) 반도체 소자에서의 Quantum Tunneling 핵심 응용 & 한계', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const apps = [
      { x: 24, title: 'Zener Diode (Ch.5)', desc: '고농도 p⁺n⁺ 얇은 장벽\n역방향 정전압 항복', color: 'var(--color-oxide)', bg: 'var(--color-oxide-soft)' },
      { x: 180, title: 'Ohmic Contact (Ch.5)', desc: 'Metal–n⁺⁺ (W≈2nm)\n저저항 전극 터널링', color: 'var(--color-positive)', bg: 'var(--color-positive-soft)' },
      { x: 336, title: 'Gate Leakage (Ch.6)', desc: '초박막 SiO₂(<2nm) 누설\n→ High-k 도입 원인', color: 'var(--color-hole)', bg: 'var(--color-hole-soft)' },
      { x: 492, title: 'NAND Flash (Ch.9)', desc: 'FN Tunneling으로 전하\n주입/소거 (비휘발성)', color: 'var(--color-electron)', bg: 'var(--color-electron-soft)' },
    ];
    apps.forEach((a) => {
      svg += el('rect', { x: a.x, y: 336, width: 144, height: 76, rx: 7, fill: a.bg, stroke: a.color, 'stroke-width': 1.3 });
      svg += text(a.x + 72, 357, a.title, { 'text-anchor': 'middle', fill: a.color, 'font-size': 10.2, 'font-weight': 800 });
      const lines = a.desc.split('\n');
      svg += text(a.x + 72, 378, lines[0], { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.6, 'font-weight': 600 });
      svg += text(a.x + 72, 396, lines[1], { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.4 });
    });

    const tPct = T_prob >= 0.01 ? `${(T_prob * 100).toFixed(1)}%` : `${T_prob.toExponential(1)}`;
    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Quantum Tunneling through Finite Potential Barrier and Device Applications">${svg}</svg>`,
      metrics: { T: tPct, thick: `${thickNm.toFixed(1)} nm`, regime: T_prob > 0.08 ? '강한 터널링' : '약한 터널링' },
    };
  }

  SSD.slides['2-2'] = {
    id: '2-2',
    chapter: 'Ch. 2 Atoms & Electrons',
    shortCode: '2-2',
    title: 'Quantum Tunneling Concept',
    subtitle: 'Evanescent Wave · Exponential Thickness Dependence · Device Impact',
    defaultState: { barrierNm: 1.0 },
    render(state) {
      const { svg, metrics } = buildSlide22SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">2-2</span>
            <h1 class="slide-title">Quantum Tunneling Concept</h1>
          </div>
          <span class="slide-subtitle">Ch. 2 Atoms &amp; Electrons · Streetman §2.4.4</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="2-2 Quantum Tunneling Wavefunction & Applications">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s22-a">장벽 두께 a</label>
                <input id="s22-a" class="ctrl-slider" type="range" min="0.5" max="2.6" step="0.1" value="${state.barrierNm}" data-bind="barrierNm" />
                <span class="ctrl-value">${Number(state.barrierNm).toFixed(1)} nm</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Tunneling Transmission Probability (WKB)</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="T \\approx \\exp\\!\\left(-2\\kappa a\\right)"></div>
                <div class="eq-math math" data-tex="\\kappa = \\frac{\\sqrt{2m^*(V_0 - E)}}{\\hbar}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Transmission T</span><span class="metric-v" style="color:var(--color-positive)">${metrics.T}</span></div>
              <div class="metric-chip"><span class="metric-k">Barrier a</span><span class="metric-v">${metrics.thick}</span></div>
              <div class="metric-chip"><span class="metric-k">Status</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.regime}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>고전 vs 양자:</strong> 고전역학에서는 <span class="math" data-tex="E < V_0"></span>이면 100% 반사되지만, 양자 파동함수는 장벽 내부에서 <span class="math" data-tex="e^{-\\kappa x}"></span>로 지수 감쇠하며 반대편으로 <strong>투과(Tunneling)</strong>한다.</li>
              <li class="bullet-item accent-fermi"><strong>두께 민감도:</strong> 투과 확률 <span class="math" data-tex="T \\propto e^{-2\\kappa a}"></span>이므로 장벽 두께 <span class="term-f">a</span>가 겨우 수 Å만 얇아져도 터널링 전류는 수십~수백 배 급증한다.</li>
              <li class="bullet-item accent-hole"><strong>유용한 활용:</strong> Ch. 5의 <strong>Zener Diode</strong>·<strong>n⁺⁺ Ohmic Contact</strong>, Ch. 9의 <strong>NAND Flash</strong> 쓰기/지우기가 모두 터널링을 적극 활용한다.</li>
              <li class="bullet-item accent-pos"><strong>미세화 한계:</strong> MOSFET 게이트 산화막(<span class="math" data-tex="\\text{SiO}_2"></span>)이 2 nm 이하로 얇아지면 게이트 누설전류가 폭증해 <strong>High-k 유전체</strong>가 필수화되었다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '전자가 벽을 뚫고 순간이동하는 것이 아니라, 파동이 얇은 벽을 통과하며 진폭이 줄어든 채 반대편에 살아남는 현상입니다. 벽이 얇을수록 살아남는 확률이 기하급수적으로 커집니다.',
      pitfalls: [
        '<strong>"터널링할 때 전자 에너지가 줄어드나요?"</strong> → 아니요! 탄성 터널링(Elastic Tunneling)에서는 장벽을 통과한 뒤에도 전자 에너지 E는 그대로이며(수평 이동), 오직 <strong>확률(파동 진폭)</strong>만 줄어듭니다.',
      ],
      qa: [
        { q: 'Q. 터널링 확률 T를 크게 높이려면 장벽 두께 a와 높이 (V₀-E)를 어떻게 해야 할까요?', a: '둘 다 줄여야 합니다. 특히 두께 a는 지수 안에 선형으로 들어가므로 얇은 장벽이 가장 극적인 효과를 냅니다.' },
      ],
    },
  };
})(window);
