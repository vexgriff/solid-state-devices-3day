/* ==========================================================================
   Chapter 3 (Energy Bands & Carriers: 3-1, 3-2, 3-3)
   Chapter 4 (Excess Carriers: 4-1, 4-2, 4-3)
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  /* ========================================================================
     SLIDE 3-1: Direct vs. Indirect E-k & Energy Band Diagram
     ======================================================================== */
  function buildSlide31SVG() {
    const { el, text, badge, standardDefs, doubleArrowV, polylinePath, scaleLinear } = SSD.svg;
    let svg = standardDefs('s31');

    // === LEFT PANEL: Direct Bandgap (GaAs, 1.42 eV) ===
    svg += el('rect', { x: 10, y: 10, width: 314, height: 320, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, '(a) Direct Bandgap (GaAs, InP)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    svg += badge(266, 26, 'LED / Laser ★', 'var(--color-positive-soft)', 'var(--color-positive)', { w: 96, h: 19, fontSize: 9.8 });

    const lx0 = 167;
    const lyMid = 200;
    // Axes E vs k
    svg += el('line', { x1: 44, y1: 296, x2: 294, y2: 296, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s31-arr-axis)' });
    svg += el('line', { x1: lx0, y1: 306, x2: lx0, y2: 56, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s31-arr-axis)' });
    svg += text(292, 312, 'k (Momentum)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(lx0 - 6, 62, 'E', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 11, 'font-weight': 800 });

    // Exact parabolas at k = 0
    const mapKX1 = scaleLinear([-1, 1], [62, 272]);
    const cb1 = [];
    const vb1 = [];
    for (let i = 0; i <= 60; i++) {
      const k = -1 + (2 * i) / 60;
      cb1.push([mapKX1(k), 146 - 78 * k * k]);
      vb1.push([mapKX1(k), 232 + 54 * k * k]);
    }
    svg += el('path', { d: polylinePath(cb1), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.6 });
    svg += el('path', { d: polylinePath(vb1), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.6 });
    svg += text(262, 74, 'CB (Ec)', { fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(262, 286, 'VB (Ev)', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });

    // Vertical radiative transition arrow (Δk = 0)
    svg += el('circle', { cx: lx0, cy: 146, r: 4.5, fill: 'var(--color-electron)' });
    svg += el('circle', { cx: lx0, cy: 232, r: 4.5, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 2 });
    svg += el('line', { x1: lx0, y1: 152, x2: lx0, y2: 224, stroke: 'var(--color-positive)', 'stroke-width': 2.2, 'marker-end': 'url(#s31-arr-pos)' });
    // Wavy photon arrow out
    svg += el('path', { d: `M${lx0 + 6},188 Q${lx0 + 18},180 ${lx0 + 28},188 T${lx0 + 50},188`, fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s31-arr-f)' });
    svg += text(lx0 + 54, 192, 'Photon hν', { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(lx0 - 10, 192, 'Δk = 0', { 'text-anchor': 'end', fill: 'var(--color-positive)', 'font-size': 10, 'font-weight': 800 });
    svg += text(167, 322, 'CBM·VBM 동일 k → 직접 발광 효율 극대화', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 700 });

    // === RIGHT PANEL: Indirect Bandgap (Si, 1.12 eV) ===
    svg += el('rect', { x: 336, y: 10, width: 314, height: 320, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 30, '(b) Indirect Bandgap (Si, Ge)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    svg += badge(596, 26, 'CMOS 주력', 'var(--color-electron-soft)', 'var(--color-electron)', { w: 86, h: 19, fontSize: 9.8 });

    const rx0 = 442;
    svg += el('line', { x1: 368, y1: 296, x2: 626, y2: 296, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s31-arr-axis)' });
    svg += el('line', { x1: rx0, y1: 306, x2: rx0, y2: 56, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s31-arr-axis)' });
    svg += text(624, 312, 'k', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 700 });
    svg += text(rx0 - 6, 62, 'E', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 11, 'font-weight': 800 });

    // VB peak at rx0 (k=0), CB valley shifted to k_min = rx0 + 98!
    const mapKX2 = scaleLinear([-0.6, 1.4], [382, 616]);
    const cb2 = [];
    const vb2 = [];
    for (let i = 0; i <= 70; i++) {
      const k = -0.5 + (1.8 * i) / 70;
      const eCB = 148 - 76 * Math.pow(k - 0.85, 2);
      if (eCB > 56) cb2.push([mapKX2(k), eCB]);
      const eVB = 232 + 82 * k * k;
      if (eVB < 294) vb2.push([mapKX2(k), eVB]);
    }
    const cbmX = mapKX2(0.85);
    svg += el('path', { d: polylinePath(cb2), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.6 });
    svg += el('path', { d: polylinePath(vb2), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.6 });
    svg += el('circle', { cx: cbmX.toFixed(1), cy: 148, r: 4.5, fill: 'var(--color-electron)' });
    svg += el('circle', { cx: rx0, cy: 232, r: 4.5, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 2 });

    // 2-step Phonon (horizontal Δk) + Energy drop (heat)
    svg += el('line', { x1: cbmX - 4, y1: 152, x2: rx0 + 5, y2: 226, stroke: 'var(--color-hole)', 'stroke-width': 2, 'stroke-dasharray': '5 3', 'marker-end': 'url(#s31-arr-h)' });
    svg += el('line', { x1: cbmX - 4, y1: 148, x2: rx0 + 8, y2: 148, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'marker-end': 'url(#s31-arr-f)' });
    svg += text((cbmX + rx0) / 2, 139, 'Phonon (Δk 필요)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(cbmX + 4, 192, '열(Heat) 방출', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(493, 322, 'CBM·VBM 운동량 불일치 → Phonon 동반 (비발광)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 700 });

    // === BOTTOM STRIP: Effective Mass Curvature & E-x Space Band Diagram ===
    svg += el('rect', { x: 10, y: 340, width: 640, height: 88, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 360, '(c) E-k 곡률과 Effective Mass (m*)  →  소자 해석용 공간 Band Diagram (E-x)', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });
    svg += badge(130, 396, '좁고 뾰족한 곡률 → 작은 m* (고속)', 'var(--color-electron-soft)', 'var(--color-electron)', { w: 214, h: 24, fontSize: 10 });
    svg += badge(360, 396, '넓고 완만한 곡률 → 큰 m* (무거움)', 'var(--color-hole-soft)', 'var(--color-hole)', { w: 214, h: 24, fontSize: 10 });
    svg += badge(560, 396, 'E_g = E_c - E_v', 'var(--color-fermi-soft)', 'var(--color-fermi)', { w: 146, h: 24, fontSize: 10.5 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Direct vs Indirect Bandgap E-k Diagrams and Effective Mass">${svg}</svg>`;
  }

  SSD.slides['3-1'] = {
    id: '3-1',
    chapter: 'Ch. 3 Energy Bands & Carriers',
    shortCode: '3-1',
    title: 'Direct vs. Indirect Bandgap & Effective Mass',
    subtitle: 'E-k Dispersion · Photon vs. Phonon · Curvature m*',
    render() {
      const svg = buildSlide31SVG();
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">3-1</span>
            <h1 class="slide-title">Direct vs. Indirect E-k &amp; Band Diagram</h1>
          </div>
          <span class="slide-subtitle">Ch. 3 Energy Bands · Streetman §3.1–3.2</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="3-1 Direct vs Indirect Bandgap E-k Diagrams">${svg}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">GaAs (Direct 1.42 eV) vs. Si (Indirect 1.12 eV)</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Effective Mass &amp; Photon Energy</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="m^* = \\frac{\\hbar^2}{d^2 E / dk^2}"></div>
                <div class="eq-math math" data-tex="E_g = h\\nu = \\frac{1.24\\,\\mu\\text{m}\\cdot\\text{eV}}{\\lambda}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Si (Indirect)</span><span class="metric-v" style="color:var(--color-electron)">1.12 eV</span></div>
              <div class="metric-chip"><span class="metric-k">GaAs (Direct)</span><span class="metric-v" style="color:var(--color-positive)">1.42 eV</span></div>
              <div class="metric-chip"><span class="metric-k">GaN (Blue LED)</span><span class="metric-v" style="color:var(--color-fermi)">3.4 eV</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>Energy Band 형성:</strong> 수많은 원자가 결정으로 가까워지면 Pauli 배타원리에 의해 이산 준위가 쪼개져 <strong>Conduction Band(E_c)</strong>와 <strong>Valence Band(E_v)</strong>를 형성한다.</li>
              <li class="bullet-item accent-pos"><strong>Direct Bandgap (GaAs, GaN):</strong> E_c 최소점과 E_v 최대점이 같은 k에 있어 운동량 변화 없이 <strong>빛(Photon)</strong>을 직접 방출한다 → LED/Laser 소재.</li>
              <li class="bullet-item accent-hole"><strong>Indirect Bandgap (Si, Ge):</strong> 운동량 차이(<span class="math" data-tex="\\Delta k \\neq 0"></span>)를 맞추기 위해 격자 진동(<strong>Phonon</strong>)이 개입하므로 재결합 에너지가 주로 <strong>열</strong>로 소모된다.</li>
              <li class="bullet-item accent-fermi"><strong>Effective Mass (m*):</strong> 결정 주기 퍼텐셜의 영향을 질량으로 흡수한 값이며, E-k 포물선이 <strong>가파를수록(곡률 ↑) m*가 작아져</strong> 캐리어가 빠르게 움직인다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '빛(Photon)은 에너지는 크지만 운동량(k)이 거의 0입니다. 그래서 Direct 반도체는 수직 낙하로 바로 빛을 내지만, Indirect(Si)는 옆으로 이동해야 해서 격자를 흔드는 열(Phonon)이 꼭 필요합니다.',
      pitfalls: [
        '<strong>E-k 다이어그램 vs E-x 다이어그램 구분:</strong> Ch. 3의 포물선은 운동량 공간(k) 그래프이고, Ch. 5~7의 PN/MOSFET 밴드는 소자 위치(x)에 따른 최소값 E_c(x), 최대값 E_v(x)만 평탄하게 그린 것입니다!',
      ],
      qa: [
        { q: 'Q. 실리콘(Si)으로 고효율 LED를 만들기 어려운 근본적인 물리적 이유는?', a: 'Si은 Indirect Bandgap 반도체여서 전자-정공 재결합 시 운동량 보존을 위해 Phonon이 필요하므로, 빛보다 열 방출 확률이 압도적으로 높기 때문입니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 3-2: Fermi-Dirac Distribution & Mass-Action Law
     ======================================================================== */
  function buildSlide32SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, areaPath, scaleLinear } = SSD.svg;
    const efShift = state.efShift; // -0.45 to +0.45 eV relative to Ei
    const tempK = state.tempK; // 200 to 500 K
    const kT_eV = 8.617e-5 * tempK;
    const Eg = 1.12;
    const ni = 1.5e10 * Math.pow(tempK / 300, 1.5) * Math.exp((-Eg / 2) * (1 / kT_eV - 1 / 0.02585));
    const n0 = ni * Math.exp(efShift / kT_eV);
    const p0 = ni * Math.exp(-efShift / kT_eV);

    let svg = standardDefs('s32');

    // Vertical energy scale E in [-0.9, +0.9] eV relative to Ei (Ec = +0.56, Ev = -0.56)
    const yT = 54;
    const yB = 382;
    const mapY = scaleLinear([-0.88, 0.88], [yB, yT]);
    const yEc = mapY(0.56);
    const yEi = mapY(0);
    const yEv = mapY(-0.56);
    const yEF = mapY(efShift);

    // 3 aligned columns: (a) DOS g(E) | (b) Fermi-Dirac f(E) | (c) Carrier Conc n(E), p(E)
    const panels = [
      { x: 10, w: 196, title: '(a) DOS g(E)' },
      { x: 216, w: 204, title: `(b) f(E) @ ${tempK}K` },
      { x: 430, w: 220, title: '(c) n(E) & p(E)' },
    ];
    panels.forEach((p) => {
      svg += el('rect', { x: p.x, y: 10, width: p.w, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
      svg += text(p.x + 12, 30, p.title, { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
      // Common horizontal Ec, Ei, Ev, EF guides across all 3 panels!
      svg += el('line', { x1: p.x + 26, y1: yEc.toFixed(1), x2: p.x + p.w - 14, y2: yEc.toFixed(1), stroke: 'var(--color-electron)', 'stroke-width': 1.2, opacity: 0.55 });
      svg += el('line', { x1: p.x + 26, y1: yEi.toFixed(1), x2: p.x + p.w - 14, y2: yEi.toFixed(1), stroke: 'var(--color-axis)', 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.6 });
      svg += el('line', { x1: p.x + 26, y1: yEv.toFixed(1), x2: p.x + p.w - 14, y2: yEv.toFixed(1), stroke: 'var(--color-hole)', 'stroke-width': 1.2, opacity: 0.55 });
      svg += el('line', { x1: p.x + 26, y1: yEF.toFixed(1), x2: p.x + p.w - 14, y2: yEF.toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '6 3' });
    });

    // Energy labels on left of panel (a)
    svg += text(33, yEc + 4, 'Ec', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(33, yEi + 4, 'Ei', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.8 });
    svg += text(33, yEv + 4, 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += text(33, yEF + 4, 'EF', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });

    // Panel (a): g_c(E) ~ sqrt(E - Ec), g_v(E) ~ sqrt(Ev - E)
    const gx0 = 42;
    const gw = 144;
    svg += el('line', { x1: gx0, y1: yB, x2: gx0, y2: yT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s32-arr-axis)' });
    const gcPts = [];
    const gvPts = [];
    for (let i = 0; i <= 40; i++) {
      const dE = (0.32 * i) / 40;
      const gVal = Math.sqrt(dE / 0.32) * gw;
      gcPts.push([gx0 + gVal, mapY(0.56 + dE)]);
      gvPts.push([gx0 + gVal, mapY(-0.56 - dE)]);
    }
    svg += el('path', { d: polylinePath(gcPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.4 });
    svg += el('path', { d: polylinePath(gvPts), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.4 });
    svg += text(112, yEi + 18, 'Bandgap (g=0)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 700 });

    // Panel (b): Exact Fermi-Dirac f(E) = 1 / (1 + exp((E - EF) / kT_vis))
    const fx0 = 246;
    const fw = 152;
    svg += el('line', { x1: fx0, y1: yB, x2: fx0, y2: yT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s32-arr-axis)' });
    svg += el('line', { x1: fx0, y1: yB, x2: fx0 + fw + 8, y2: yB, stroke: 'var(--color-axis)', 'stroke-width': 1.2 });
    svg += text(fx0, yB + 14, '0', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 9.5 });
    svg += text(fx0 + fw / 2, yB + 14, '0.5', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(fx0 + fw, yB + 14, '1.0', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 9.5 });

    // Use slightly widened thermal visualization scale (2.8x kT) so S-curve tail is clearly visible while mathematically accurate to T!
    const kT_vis = kT_eV * 2.8;
    const fdPts = [];
    for (let i = 0; i <= 90; i++) {
      const E = -0.88 + (1.76 * i) / 90;
      const f = 1 / (1 + Math.exp((E - efShift) / kT_vis));
      fdPts.push([fx0 + f * fw, mapY(E)]);
    }
    svg += el('path', { d: polylinePath(fdPts), fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 2.6 });
    svg += el('circle', { cx: (fx0 + fw * 0.5).toFixed(1), cy: yEF.toFixed(1), r: 4.5, fill: 'var(--color-fermi)' });
    svg += text(322, 412, 'f(E_F) = 1/2 (온도 ↑ → 꼬리 완만)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });

    // Panel (c): Carrier distribution n(E) = g_c * f(E) and p(E) = g_v * (1 - f(E))
    const cx0 = 462;
    const cw = 166;
    svg += el('line', { x1: cx0, y1: yB, x2: cx0, y2: yT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s32-arr-axis)' });

    const nCurve = [];
    const pCurve = [];
    let maxN = 1e-12;
    let maxP = 1e-12;
    const rawN = [];
    const rawP = [];
    for (let i = 0; i <= 40; i++) {
      const dE = (0.32 * i) / 40;
      const en = 0.56 + dE;
      const ep = -0.56 - dE;
      const vn = Math.sqrt(dE) / (1 + Math.exp((en - efShift) / (kT_eV * 2.5)));
      const vp = Math.sqrt(dE) * (1 - 1 / (1 + Math.exp((ep - efShift) / (kT_eV * 2.5))));
      rawN.push([en, vn]);
      rawP.push([ep, vp]);
      if (vn > maxN) maxN = vn;
      if (vp > maxP) maxP = vp;
    }
    const normMax = Math.max(maxN, maxP);
    // Use mild log compression so minority peak remains visible when slightly shifted
    const scaleAmp = (v) => (v <= 0 ? 0 : Math.min(cw, cw * Math.pow(v / normMax, 0.42)));
    rawN.forEach(([E, v]) => nCurve.push([cx0 + scaleAmp(v), mapY(E)]));
    rawP.forEach(([E, v]) => pCurve.push([cx0 + scaleAmp(v), mapY(E)]));

    // Closed shaded polygons against cx0
    const nPoly = `M${cx0},${mapY(0.56).toFixed(1)} ` + nCurve.map((p) => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + ` L${cx0},${mapY(0.88).toFixed(1)} Z`;
    const pPoly = `M${cx0},${mapY(-0.56).toFixed(1)} ` + pCurve.map((p) => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + ` L${cx0},${mapY(-0.88).toFixed(1)} Z`;
    svg += el('path', { d: nPoly, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 2.1 });
    svg += el('path', { d: pPoly, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 2.1 });

    svg += text(cx0 + 10, yEc - 28, 'n(E) = g_c·f(E)', { fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(cx0 + 10, yEv + 38, 'p(E) = g_v·[1-f(E)]', { fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    const typeStr = efShift > 0.04 ? 'n-type (n₀ ≫ p₀)' : efShift < -0.04 ? 'p-type (p₀ ≫ n₀)' : 'Intrinsic (n₀ = p₀ = nᵢ)';
    svg += badge(546, yEi, typeStr, efShift > 0.04 ? 'var(--color-electron-soft)' : efShift < -0.04 ? 'var(--color-hole-soft)' : 'var(--color-fermi-soft)', efShift > 0.04 ? 'var(--color-electron)' : efShift < -0.04 ? 'var(--color-hole)' : 'var(--color-fermi)', { w: 144, h: 20, fontSize: 9.8 });
    svg += text(540, 412, '곱 n₀·p₀ = nᵢ² (도핑 무관 일정!)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Density of States, Fermi-Dirac Distribution, and Equilibrium Carrier Concentration">${svg}</svg>`,
      metrics: { n0: n0.toExponential(1), p0: p0.toExponential(1), ni: ni.toExponential(1) },
    };
  }

  SSD.slides['3-2'] = {
    id: '3-2',
    chapter: 'Ch. 3 Energy Bands & Carriers',
    shortCode: '3-2',
    title: 'Fermi-Dirac & Mass-Action Law',
    subtitle: 'DOS × f(E) = Carrier Concentration · n₀p₀ = nᵢ²',
    defaultState: { efShift: 0.25, tempK: 300 },
    render(state) {
      const { svg, metrics } = buildSlide32SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">3-2</span>
            <h1 class="slide-title">Fermi-Dirac Distribution &amp; Mass-Action Law</h1>
          </div>
          <span class="slide-subtitle">Ch. 3 Energy Bands · Streetman §3.3</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="3-2 DOS, Fermi-Dirac & Carrier Concentration">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s32-ef">E_F - E_i</label>
                <input id="s32-ef" class="ctrl-slider" type="range" min="-0.4" max="0.4" step="0.05" value="${state.efShift}" data-bind="efShift" />
                <span class="ctrl-value">${state.efShift >= 0 ? '+' : ''}${Number(state.efShift).toFixed(2)} eV</span>
              </div>
              <div class="ctrl-group">
                <label class="ctrl-label" for="s32-t">온도 T</label>
                <input id="s32-t" class="ctrl-slider" type="range" min="200" max="500" step="25" value="${state.tempK}" data-bind="tempK" />
                <span class="ctrl-value">${state.tempK} K</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Equilibrium Carrier Concentrations</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="f(E) = \\frac{1}{1 + e^{(E-E_F)/kT}}"></div>
                <div class="eq-math math" data-tex="n_0 p_0 = n_i^2"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="n_0 = n_i e^{(E_F-E_i)/kT}"></div>
                <div class="eq-math math" data-tex="p_0 = n_i e^{(E_i-E_F)/kT}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Electron n₀</span><span class="metric-v" style="color:var(--color-electron)">${metrics.n0}</span></div>
              <div class="metric-chip"><span class="metric-k">Hole p₀</span><span class="metric-v" style="color:var(--color-hole)">${metrics.p0}</span></div>
              <div class="metric-chip"><span class="metric-k">Intrinsic nᵢ</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.ni}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-fermi"><strong>Fermi-Dirac 확률 f(E):</strong> 에너지 E 상태가 전자로 채워질 확률이며, <span class="term-f">E = E_F</span>에서 항상 50%이다. 온도가 오를수록 경계가 완만해진다.</li>
              <li class="bullet-item"><strong>캐리어 농도 적분:</strong> <span class="term-e">전자 농도 n₀</span>는 <span class="math" data-tex="g_c(E)f(E)"></span>의 면적, <span class="term-h">정공 농도 p₀</span>는 <span class="math" data-tex="g_v(E)[1-f(E)]"></span>의 면적이다.</li>
              <li class="bullet-item accent-pos"><strong>Mass-Action Law:</strong> 열평형에서는 도핑 농도(E_F 위치)와 무관하게 <span class="math" data-tex="n_0 p_0 = n_i^2"></span>가 성립하므로, 다수 캐리어가 늘면 소수 캐리어는 반비례해 감소한다.</li>
              <li class="bullet-item accent-hole"><strong>온도 의존성:</strong> <span class="math" data-tex="n_i \\propto T^{3/2} e^{-E_g/2kT}"></span>로 급증하므로 고온에서는 도핑 효과가 묻히는 Intrinsic 영역에 진입한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        'g(E)는 "극장 좌석 수", f(E)는 "좌석에 사람이 앉을 확률"입니다. 두 그래프를 곱한 면적이 실제 관객 수(전자 농도 n₀)입니다!',
      pitfalls: [
        '<strong>"E_F가 Bandgap 한가운데 있으면 거기에 전자가 50% 차 있나요?"</strong> → 아닙니다! f(E)는 50%지만 Bandgap 안에는 좌석(g(E))이 0이므로 실제 전자는 0개입니다.',
      ],
      qa: [
        { q: 'Q. Si(300K, nᵢ=1.5×10¹⁰)에 Donor를 Nd = 1.5×10¹⁶ cm⁻³ 도핑하면 소수 캐리어 p₀는?', a: 'Mass-Action Law로 p₀ = nᵢ² / Nd = (2.25×10²⁰) / (1.5×10¹⁶) = 1.5×10⁴ cm⁻³ 입니다. 전자보다 10¹²배나 적습니다!' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 3-3: Drift, Mobility & Hall Effect
     ======================================================================== */
  function buildSlide33SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const sampleType = state.hallType; // 'ptype' | 'ntype'
    let svg = standardDefs('s33');

    // === LEFT PANEL: Mobility vs. Temperature (Log-Log) ===
    svg += el('rect', { x: 10, y: 10, width: 314, height: 224, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 29, '(a) Mobility μ(T): Impurity vs. Lattice', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const mxL = 52;
    const mxR = 304;
    const myT = 50;
    const myB = 198;
    svg += el('line', { x1: mxL, y1: myB, x2: mxR + 4, y2: myB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s33-arr-axis)' });
    svg += el('line', { x1: mxL, y1: myB, x2: mxL, y2: myT - 6, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s33-arr-axis)' });
    svg += text(mxR, myB + 16, 'log T (Temperature)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(mxL - 5, myT - 2, 'log μ', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 800 });

    // Matthiessen's rule: 1/mu = 1/mu_I + 1/mu_L
    const mapTX = scaleLinear([0, 1], [mxL + 10, mxR - 10]);
    const mapUY = scaleLinear([0, 1], [myB - 10, myT + 14]);
    const impPts = [];
    const latPts = [];
    const totPts = [];
    for (let i = 0; i <= 50; i++) {
      const u = i / 50; // log T normalized
      const muI = Math.pow(10, 0.1 + 1.5 * u);
      const muL = Math.pow(10, 1.55 - 1.45 * u);
      const muT = 1 / (1 / muI + 1 / muL);
      const norm = (m) => Math.max(0, Math.min(1, (Math.log10(m) + 0.1) / 1.45));
      impPts.push([mapTX(u), mapUY(norm(muI))]);
      latPts.push([mapTX(u), mapUY(norm(muL))]);
      totPts.push([mapTX(u), mapUY(norm(muT))]);
    }
    svg += el('path', { d: polylinePath(impPts), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 1.4, 'stroke-dasharray': '4 3', opacity: 0.75 });
    svg += el('path', { d: polylinePath(latPts), fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 1.4, 'stroke-dasharray': '4 3', opacity: 0.75 });
    svg += el('path', { d: polylinePath(totPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.6 });
    svg += text(110, 82, 'Impurity (∝T⁺³/²)', { fill: 'var(--color-hole)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(232, 82, 'Phonon (∝T⁻³/²)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(174, 224, '1/μ = 1/μ_impurity + 1/μ_lattice (Matthiessen)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });

    // === LEFT BOTTOM: Drift Velocity Saturation ===
    svg += el('rect', { x: 10, y: 244, width: 314, height: 184, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 264, '(b) Drift Velocity v_d vs. Electric Field ℰ', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    const vxL = 54;
    const vxR = 304;
    const vyT = 286;
    const vyB = 398;
    svg += el('line', { x1: vxL, y1: vyB, x2: vxR + 4, y2: vyB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s33-arr-axis)' });
    svg += el('line', { x1: vxL, y1: vyB, x2: vxL, y2: vyT - 6, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s33-arr-axis)' });
    svg += el('line', { x1: vxL, y1: vyT + 14, x2: vxR, y2: vyT + 14, stroke: 'var(--color-fermi)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });

    const vdPts = [];
    for (let i = 0; i <= 50; i++) {
      const e = (i / 50) * 6;
      const v = e / (1 + e / 1.6); // v_d = mu*E / (1 + mu*E/vsat)
      vdPts.push([vxL + (i / 50) * (vxR - vxL), vyB - (v / 1.55) * (vyB - vyT - 14)]);
    }
    svg += el('path', { d: polylinePath(vdPts), fill: 'none', stroke: 'var(--color-positive)', 'stroke-width': 2.5 });
    svg += text(vxR - 4, vyT + 10, 'v_sat ≈ 10⁷ cm/s (Si)', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(132, 366, '저전계: v_d = μℰ (선형)', { fill: 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(vxR, vyB + 15, 'Electric Field ℰ', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.8, 'font-weight': 700 });

    // === RIGHT PANEL: Hall Effect 3D Bar (x=336..650, y=10..428) ===
    svg += el('rect', { x: 336, y: 10, width: 314, height: 418, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 30, '(c) Hall Effect Measurement', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    const isP = sampleType === 'ptype';
    svg += badge(578, 26, isP ? 'p-type (V_H > 0)' : 'n-type (V_H < 0)', isP ? 'var(--color-hole-soft)' : 'var(--color-electron-soft)', isP ? 'var(--color-hole)' : 'var(--color-electron)', { w: 122, h: 19, fontSize: 9.8 });

    // 3D Semiconductor Bar
    // Front face: (374,178) to (566,178) to (566,262) to (374,262)
    // Top face shifted (+42, -32)
    svg += el('polygon', { points: '374,178 416,146 608,146 566,178', fill: isP ? 'var(--color-hole-soft)' : 'var(--color-electron-soft)', stroke: 'var(--color-structure)', 'stroke-width': 1.4 });
    svg += el('polygon', { points: '566,178 608,146 608,230 566,262', fill: 'var(--color-structure-soft)', stroke: 'var(--color-structure)', 'stroke-width': 1.4 });
    svg += el('rect', { x: 374, y: 178, width: 192, height: 84, fill: isP ? 'var(--color-hole-soft)' : 'var(--color-electron-soft)', stroke: 'var(--color-structure)', 'stroke-width': 1.6 });

    // Magnetic Field B_z upward
    svg += el('line', { x1: 492, y1: 146, x2: 492, y2: 76, stroke: 'var(--color-oxide)', 'stroke-width': 2.2, 'marker-end': 'url(#s33-arr-axis)' });
    svg += text(500, 92, 'B_z (자기장 ↑)', { fill: 'var(--color-oxide)', 'font-size': 10.5, 'font-weight': 800 });

    // Current I_x flowing right
    svg += el('line', { x1: 348, y1: 220, x2: 416, y2: 220, stroke: 'var(--color-fermi)', 'stroke-width': 2.4, 'marker-end': 'url(#s33-arr-f)' });
    svg += text(364, 208, 'I_x →', { fill: 'var(--color-fermi)', 'font-size': 11, 'font-weight': 800 });

    // Carrier velocity & Lorentz deflection toward front face (+y)!
    // For I_x (+x) and B_z (+z):
    // p-type: holes move +x -> q(v x B) = (+)(+x × +z) = -y (front face accumulates + holes!)
    // n-type: electrons move -x -> q(v x B) = (-)(-x × +z) = -y (front face ALSO accumulates - electrons!)
    const cColor = isP ? 'var(--color-hole)' : 'var(--color-electron)';
    const cSign = isP ? '+' : '−';
    const oppSign = isP ? '−' : '+';
    svg += el('path', { d: isP ? 'M438,214 Q478,224 494,252' : 'M528,214 Q488,224 474,252', fill: 'none', stroke: cColor, 'stroke-width': 2.2, 'marker-end': isP ? 'url(#s33-arr-h)' : 'url(#s33-arr-e)' });
    svg += text(486, 204, isP ? 'h⁺ (v →)' : 'e⁻ (← v)', { 'text-anchor': 'middle', fill: cColor, 'font-size': 10.5, 'font-weight': 800 });

    // Accumulated charges on front face vs back face
    [418, 466, 514].forEach((qx) => {
      svg += text(qx, 256, cSign, { 'text-anchor': 'middle', fill: cColor, 'font-size': 14, 'font-weight': 900 });
      svg += text(qx + 38, 162, oppSign, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 13, 'font-weight': 900 });
    });

    // Voltmeter readout box below bar
    svg += el('rect', { x: 356, y: 294, width: 274, height: 118, rx: 8, fill: 'var(--color-bg-svg)', stroke: cColor, 'stroke-width': 1.4 });
    svg += text(493, 318, isP ? '앞면 (+) 축적 → V_H > 0 (p-type 판별!)' : '앞면 (−) 축적 → V_H < 0 (n-type 판별!)', { 'text-anchor': 'middle', fill: cColor, 'font-size': 10.8, 'font-weight': 800 });
    svg += text(493, 344, '로렌츠 힘 F_L = q(v × B) → 같은 앞면으로 편향', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10 });
    svg += text(493, 366, isP ? '홀 계수 R_H = +1 / (q p₀)' : '홀 계수 R_H = -1 / (q n₀)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.8, 'font-weight': 800 });
    svg += text(493, 392, '측정 결과: 타입(p/n) + 농도 + 이동도(μ = |R_H|/ρ)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 700 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Mobility vs Temperature, Drift Velocity Saturation, and Hall Effect">${svg}</svg>`;
  }

  SSD.slides['3-3'] = {
    id: '3-3',
    chapter: 'Ch. 3 Energy Bands & Carriers',
    shortCode: '3-3',
    title: 'Drift, Mobility & Hall Effect',
    subtitle: 'Scattering Mechanisms · Velocity Saturation · Carrier Type Identification',
    defaultState: { hallType: 'ptype' },
    render(state) {
      const svg = buildSlide33SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">3-3</span>
            <h1 class="slide-title">Drift, Mobility &amp; Hall Effect</h1>
          </div>
          <span class="slide-subtitle">Ch. 3 Energy Bands · Streetman §3.4–3.5</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="3-3 Mobility, Drift Saturation & Hall Effect">${svg}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">Hall 시편 타입</span>
              <div class="seg-group" role="group" aria-label="Hall Sample Type">
                <button type="button" class="seg-btn ${state.hallType === 'ptype' ? 'active' : ''}" data-set="hallType:ptype">p-type (V_H &gt; 0)</button>
                <button type="button" class="seg-btn ${state.hallType === 'ntype' ? 'active' : ''}" data-set="hallType:ntype">n-type (V_H &lt; 0)</button>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Drift Conductivity &amp; Hall Voltage</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\sigma = q(n\\mu_n + p\\mu_p)"></div>
                <div class="eq-math math" data-tex="\\mu = \\frac{q\\bar{t}}{m^*}"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="V_H = \\frac{I_x B_z}{q p_0 t} = R_H \\frac{I_x B_z}{t}"></div>
                <span class="eq-tag">부호로 p/n 판별</span>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Si μ_n (300K)</span><span class="metric-v" style="color:var(--color-electron)">~1350 cm²/Vs</span></div>
              <div class="metric-chip"><span class="metric-k">Si μ_p (300K)</span><span class="metric-v" style="color:var(--color-hole)">~480 cm²/Vs</span></div>
              <div class="metric-chip"><span class="metric-k">Si v_sat</span><span class="metric-v" style="color:var(--color-fermi)">~10⁷ cm/s</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>Drift 전류:</strong> 전기장 ℰ 인가 시 전자(-ℰ 방향)와 정공(+ℰ 방향)이 평균 속도 <span class="math" data-tex="v_d = \\mu \\mathcal{E}"></span>로 이동하며 전류 방향은 둘 다 +ℰ로 합쳐진다.</li>
              <li class="bullet-item accent-fermi"><strong>산란과 Mobility:</strong> 저온에서는 <strong>이온화 불순물 산란</strong>(<span class="math" data-tex="T^{+3/2}"></span>), 상온 이상에서는 <strong>격자(Phonon) 산란</strong>(<span class="math" data-tex="T^{-3/2}"></span>)이 이동도를 지배한다.</li>
              <li class="bullet-item accent-pos"><strong>Velocity Saturation:</strong> 고전계(<span class="math" data-tex=">10^4\\text{ V/cm}"></span>)에서는 광학 포논 방출로 속도가 <span class="math" data-tex="v_{\\text{sat}} \\approx 10^7\\text{ cm/s}"></span>에서 포화된다(Short-Channel MOSFET 핵심).</li>
              <li class="bullet-item accent-hole"><strong>Hall Effect:</strong> 전류와 수직인 자기장 인가 시 발생하는 <strong>Hall Voltage V_H의 부호</strong>로 p/n 타입을, 크기로 캐리어 농도와 이동도를 동시에 측정한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '전류 I_x 방향이 같을 때, p-type은 정공이 오른쪽으로, n-type은 전자가 왼쪽으로 이동합니다. 부호와 속도가 둘 다 반대라서 로렌츠 힘 q(v×B)는 <strong>같은 앞면으로</strong> 밀리지만, 쌓이는 전하 부호가 반대(+) vs (−)가 되어 전압계로 바로 p/n을 구별할 수 있습니다!',
      pitfalls: [
        '<strong>왜 실리콘 nMOS가 pMOS보다 약 2~3배 빠를까요?</strong> → 전자의 유효질량 m*가 정공보다 작아 이동도 μ_n(≈1350)이 μ_p(≈480)보다 약 2.8배 크기 때문입니다.',
      ],
      qa: [
        { q: 'Q. 도핑 농도를 너무 높이면 이동도 μ는 어떻게 변하나요?', a: '이온화된 불순물과의 쿨롱 산란(Impurity Scattering)이 심해져 이동도 μ가 크게 감소합니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 4-1: Recombination & Quasi-Fermi Levels (Fn, Fp)
     ======================================================================== */
  function buildSlide41SVG(state) {
    const { el, text, badge, standardDefs, doubleArrowV } = SSD.svg;
    const logG = state.logExc; // 12 to 17 (excess carrier delta_n = 10^logG cm^-3, n-type Nd = 1e16)
    const Nd = 1e16;
    const ni = 1.5e10;
    const dn = Math.pow(10, logG);
    const nTot = Nd + dn;
    const pTot = (ni * ni) / Nd + dn;
    const VT = 0.02585;
    const Fn_eV = VT * Math.log(nTot / ni); // above Ei
    const Fp_eV = -VT * Math.log(pTot / ni); // below Ei
    const split_eV = Fn_eV - Fp_eV;

    let svg = standardDefs('s41');

    // === LEFT PANEL: 3 Recombination Mechanisms (x=10..336, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 326, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, '(a) 3 Carrier Recombination Mechanisms', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const yEc = 96;
    const yEv = 248;
    const yEt = 172;
    svg += el('line', { x1: 30, y1: yEc, x2: 320, y2: yEc, stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += el('line', { x1: 30, y1: yEv, x2: 320, y2: yEv, stroke: 'var(--color-hole)', 'stroke-width': 2.5 });
    svg += text(24, yEc + 4, 'Ec', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(24, yEv + 4, 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });

    // 1. Direct Radiative (x=76)
    svg += el('circle', { cx: 76, cy: yEc - 8, r: 5, fill: 'var(--color-electron)' });
    svg += el('circle', { cx: 76, cy: yEv + 8, r: 5, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 2 });
    svg += el('line', { x1: 76, y1: yEc + 2, x2: 76, y2: yEv - 4, stroke: 'var(--color-positive)', 'stroke-width': 2.2, 'marker-end': 'url(#s41-arr-pos)' });
    svg += text(76, 68, '1. Radiative', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10, 'font-weight': 800 });
    svg += text(76, 286, '직접 발광 (hν)', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(76, 304, 'GaAs / LED', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.3 });

    // 2. SRH Trap-Assisted (x=176)
    svg += el('line', { x1: 156, y1: yEt, x2: 196, y2: yEt, stroke: 'var(--color-fermi)', 'stroke-width': 2.2 });
    svg += text(202, yEt + 4, 'E_t', { fill: 'var(--color-fermi)', 'font-size': 9.5, 'font-weight': 800 });
    svg += el('circle', { cx: 176, cy: yEc - 8, r: 5, fill: 'var(--color-electron)' });
    svg += el('circle', { cx: 176, cy: yEv + 8, r: 5, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 2 });
    svg += el('line', { x1: 176, y1: yEc + 2, x2: 176, y2: yEt - 4, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s41-arr-f)' });
    svg += el('line', { x1: 176, y1: yEt + 4, x2: 176, y2: yEv - 4, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s41-arr-f)' });
    svg += text(176, 68, '2. SRH (Trap)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    svg += text(176, 286, '결함 준위 경유', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(176, 304, 'Si 지배 (Phonon)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.3 });

    // 3. Auger (x=276)
    svg += el('circle', { cx: 266, cy: yEc - 8, r: 5, fill: 'var(--color-electron)' });
    svg += el('circle', { cx: 288, cy: yEc - 8, r: 5, fill: 'var(--color-electron)' });
    svg += el('circle', { cx: 266, cy: yEv + 8, r: 5, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 2 });
    svg += el('line', { x1: 266, y1: yEc + 2, x2: 266, y2: yEv - 4, stroke: 'var(--color-hole)', 'stroke-width': 2, 'marker-end': 'url(#s41-arr-h)' });
    svg += el('line', { x1: 288, y1: yEc - 14, x2: 288, y2: 52, stroke: 'var(--color-electron)', 'stroke-width': 2, 'marker-end': 'url(#s41-arr-e)' });
    svg += text(276, 68, '3. Auger', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += text(276, 286, '3-캐리어 충돌', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(276, 304, '초고농도 주입 시', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.3 });

    svg += el('rect', { x: 24, y: 330, width: 298, height: 82, rx: 7, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(173, 354, 'Low-Level Injection (Δn ≪ n₀):', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(173, 376, '소수 캐리어만 수명 τₚ로 지수 감쇠: δp(t) = Δp·e⁻ᵗ/τₚ', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10 });
    svg += text(173, 398, '정상 광조사 시: Δn = Δp = g_op · τ', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 700 });

    // === RIGHT PANEL: Quasi-Fermi Levels Fn, Fp under Optical Injection ===
    svg += el('rect', { x: 348, y: 10, width: 302, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(360, 30, '(b) Quasi-Fermi Levels (n-type, Nd=10¹⁶)', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const qx1 = 386;
    const qx2 = 626;
    const qEc = 88;
    const qEi = 204;
    const qEv = 320;
    const eScale = (qEv - qEc) / 1.12; // px per eV
    const yFn = Math.max(qEc + 6, qEi - Fn_eV * eScale);
    const yFp = Math.min(qEv - 6, qEi - Fp_eV * eScale);
    const yEF0 = qEi - (VT * Math.log(Nd / ni)) * eScale;

    // Bands
    svg += el('line', { x1: qx1, y1: qEc, x2: qx2, y2: qEc, stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += el('line', { x1: qx1, y1: qEi, x2: qx2, y2: qEi, stroke: 'var(--color-axis)', 'stroke-width': 1.1, 'stroke-dasharray': '4 4' });
    svg += el('line', { x1: qx1, y1: qEv, x2: qx2, y2: qEv, stroke: 'var(--color-hole)', 'stroke-width': 2.5 });
    // Equilibrium EF0 faint reference
    svg += el('line', { x1: qx1, y1: yEF0.toFixed(1), x2: qx2, y2: yEF0.toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 1.2, 'stroke-dasharray': '2 3', opacity: 0.6 });

    // Split Fn and Fp
    svg += el('line', { x1: qx1, y1: yFn.toFixed(1), x2: qx2, y2: yFn.toFixed(1), stroke: 'var(--color-electron)', 'stroke-width': 2.2, 'stroke-dasharray': '7 3' });
    svg += el('line', { x1: qx1, y1: yFp.toFixed(1), x2: qx2, y2: yFp.toFixed(1), stroke: 'var(--color-hole)', 'stroke-width': 2.2, 'stroke-dasharray': '7 3' });

    svg += text(qx1 - 6, qEc + 4, 'Ec', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(qx1 - 6, qEi + 4, 'Ei', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10 });
    svg += text(qx1 - 6, qEv + 4, 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(qx2 - 4, yFn - 6, `F_n (다수 e⁻ 거의 유지)`, { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(qx2 - 4, yFp + 13, `F_p (소수 h⁺ 급격 이동!)`, { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });

    // Split arrow Fn - Fp
    svg += doubleArrowV(452, yFn + 2, yFp - 2, 'var(--color-fermi)', 's41');
    svg += badge(534, (yFn + yFp) / 2, `F_n - F_p = ${split_eV.toFixed(2)} eV`, 'var(--color-fermi-soft)', 'var(--color-fermi)', { w: 138, h: 20, fontSize: 10 });

    svg += text(499, 360, `주입 농도 Δn = Δp = 10^${logG.toFixed(1)} cm⁻³`, { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(499, 384, '비평형: np = nᵢ² · exp[(F_n - F_p)/kT] > nᵢ²', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    svg += text(499, 408, '소수 캐리어 농도 변화가 F_p를 크게 움직인다', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.6 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Recombination Mechanisms and Quasi-Fermi Level Splitting">${svg}</svg>`,
      metrics: { dn: `10^${logG.toFixed(1)}`, split: `${split_eV.toFixed(2)} eV`, level: logG >= 16 ? 'High-Level' : 'Low-Level' },
    };
  }

  SSD.slides['4-1'] = {
    id: '4-1',
    chapter: 'Ch. 4 Excess Carriers',
    shortCode: '4-1',
    title: 'Recombination & Quasi-Fermi Levels',
    subtitle: 'Radiative / SRH / Auger · Excess Injection · Fn & Fp Splitting',
    defaultState: { logExc: 14.0 },
    render(state) {
      const { svg, metrics } = buildSlide41SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">4-1</span>
            <h1 class="slide-title">Recombination &amp; Quasi-Fermi Levels (F_n, F_p)</h1>
          </div>
          <span class="slide-subtitle">Ch. 4 Excess Carriers · Streetman §4.3</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="4-1 Recombination & Quasi-Fermi Levels">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s41-exc">과잉 주입 log₁₀(Δn)</label>
                <input id="s41-exc" class="ctrl-slider" type="range" min="11" max="17" step="0.5" value="${state.logExc}" data-bind="logExc" />
                <span class="ctrl-value">10^${Number(state.logExc).toFixed(1)}</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Quasi-Fermi Levels &amp; Non-Equilibrium Product</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="n = n_i e^{(F_n - E_i)/kT}"></div>
                <div class="eq-math math" data-tex="p = n_i e^{(E_i - F_p)/kT}"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="np = n_i^2 e^{(F_n - F_p)/kT}"></div>
                <div class="eq-math math" data-tex="R = \\frac{\\Delta p}{\\tau_p}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Excess Δn=Δp</span><span class="metric-v" style="color:var(--color-electron)">${metrics.dn}</span></div>
              <div class="metric-chip"><span class="metric-k">Split F_n-F_p</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.split}</span></div>
              <div class="metric-chip"><span class="metric-k">Injection</span><span class="metric-v">${metrics.level}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>과잉 캐리어(Excess Carriers):</strong> 빛 조사나 순방향 주입으로 EHP가 생성되면 <span class="math" data-tex="np > n_i^2"></span>인 비평형 상태가 되며, 재결합(Recombination)으로 평형에 복귀한다.</li>
              <li class="bullet-item accent-fermi"><strong>3대 재결합:</strong> 직접 발광(<strong>Radiative</strong>, GaAs), Bandgap 내부 결함을 거치는 <strong>SRH</strong>(Si 지배), 고농도 3-입자 충돌 <strong>Auger</strong>로 나뉜다.</li>
              <li class="bullet-item accent-hole"><strong>Quasi-Fermi Level 분리:</strong> 비평형에서는 단일 E_F 대신 전자용 <span class="term-e">F_n</span>과 정공용 <span class="term-h">F_p</span>가 갈라지며, 그 간격 <span class="math" data-tex="F_n - F_p"></span>가 비평형 정도(및 PN 순방향 전압 qV)를 나타낸다.</li>
              <li class="bullet-item accent-pos"><strong>Low-Level Injection:</strong> n-type에 Δn = 10¹⁴를 주입해도 다수 전자(10¹⁶)는 1%만 변해 F_n은 고정되지만, 소수 정공(10⁴→10¹⁴)은 10¹⁰배 뛰어 F_p가 극적으로 이동한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '슬라이더를 11에서 15로 움직여 보세요. 전자용 F_n은 거의 제자리에 있는데 정공용 F_p만 아래로 훅 떨어집니다! 부자(다수 캐리어)에게 1만 원을 줘도 티가 안 나지만, 빈털터리(소수 캐리어)에게 1만 원을 주면 엄청난 변화가 생기기 때문입니다.',
      pitfalls: [
        '<strong>"빛을 쪼이면 전자만 늘어나나요?"</strong> → 밴드 간 광흡수는 항상 전자-정공 쌍(EHP)을 만드므로 항상 <strong>Δn = Δp</strong>입니다.',
      ],
      qa: [
        { q: 'Q. Quasi-Fermi Level 간격 (F_n - F_p)이 0이 된다는 것은 무슨 뜻인가요?', a: 'F_n = F_p = E_F가 되어 np = nᵢ²인 열평형(Thermal Equilibrium) 상태에 도달했다는 뜻입니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 4-2: Drift-Diffusion & Continuity Equations
     ======================================================================== */
  function buildSlide42SVG() {
    const { el, text, badge, standardDefs } = SSD.svg;
    let svg = standardDefs('s42');

    // === TOP PANEL: Drift vs Diffusion Direction & Current Sign Chart ===
    svg += el('rect', { x: 10, y: 10, width: 640, height: 194, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, '(a) Drift vs. Diffusion: 캐리어 이동 방향과 전류 J 부호 총정리', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    // Left sub-box: Drift (E -> right)
    svg += el('rect', { x: 24, y: 42, width: 294, height: 148, rx: 7, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += badge(171, 58, 'Drift (전기장 ℰ → 오른쪽)', 'var(--color-fermi-soft)', 'var(--color-fermi)', { w: 178, h: 19, fontSize: 10 });
    // Hole drift
    svg += el('circle', { cx: 68, cy: 98, r: 9, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 2 });
    svg += text(68, 101.5, 'h⁺', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += el('line', { x1: 86, y1: 98, x2: 150, y2: 98, stroke: 'var(--color-hole)', 'stroke-width': 2.2, 'marker-end': 'url(#s42-arr-h)' });
    svg += text(162, 102, 'v →  |  J_p,drift → (+)', { fill: 'var(--color-hole)', 'font-size': 10.2, 'font-weight': 800 });
    // Electron drift
    svg += el('circle', { cx: 146, cy: 144, r: 9, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 2 });
    svg += text(146, 147.5, 'e⁻', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += el('line', { x1: 128, y1: 144, x2: 64, y2: 144, stroke: 'var(--color-electron)', 'stroke-width': 2.2, 'marker-end': 'url(#s42-arr-e)' });
    svg += text(162, 148, '← v  |  J_n,drift → (+)', { fill: 'var(--color-electron)', 'font-size': 10.2, 'font-weight': 800 });
    svg += text(171, 178, '이동은 반대지만 전하 부호도 반대 → 전류 J는 둘 다 (+)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });

    // Right sub-box: Diffusion (dn/dx < 0, dp/dx < 0)
    svg += el('rect', { x: 342, y: 42, width: 294, height: 148, rx: 7, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += badge(489, 58, 'Diffusion (농도 고→저, 기울기 < 0)', 'var(--color-electron-soft)', 'var(--color-electron)', { w: 204, h: 19, fontSize: 10 });
    // Hole diffusion right
    svg += el('circle', { cx: 386, cy: 98, r: 9, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 2 });
    svg += text(386, 101.5, 'h⁺', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += el('line', { x1: 404, y1: 98, x2: 468, y2: 98, stroke: 'var(--color-hole)', 'stroke-width': 2.2, 'marker-end': 'url(#s42-arr-h)' });
    svg += text(480, 102, '확산 → | J_p → (-qD_p dp/dx)', { fill: 'var(--color-hole)', 'font-size': 9.6, 'font-weight': 800 });
    // Electron diffusion right -> current LEFT!
    svg += el('circle', { cx: 386, cy: 144, r: 9, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 2 });
    svg += text(386, 147.5, 'e⁻', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += el('line', { x1: 404, y1: 144, x2: 468, y2: 144, stroke: 'var(--color-electron)', 'stroke-width': 2.2, 'marker-end': 'url(#s42-arr-e)' });
    svg += text(480, 148, '확산 → | ← J_n (+qD_n dn/dx)', { fill: 'var(--color-electron)', 'font-size': 9.6, 'font-weight': 800 });
    svg += text(489, 178, '같은 방향 확산 시 전자·정공 전류 부호 반대 (+ vs −)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });

    // === BOTTOM PANEL: Continuity Control Volume [x, x + dx] ===
    svg += el('rect', { x: 10, y: 216, width: 640, height: 212, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 236, '(b) Continuity Equation: 미소 체적 [x, x + dx]의 정공(Hole) 수지 보존', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    // Control volume slab
    svg += el('rect', { x: 256, y: 274, width: 148, height: 96, rx: 6, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 2 });
    svg += text(330, 316, 'Control Volume', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 11.5, 'font-weight': 800 });
    svg += text(330, 336, '단면적 A · 두께 dx', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text(256, 386, 'x', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 11, 'font-weight': 800 });
    svg += text(404, 386, 'x + dx', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 11, 'font-weight': 800 });

    // Flux In (left)
    svg += el('line', { x1: 126, y1: 322, x2: 248, y2: 322, stroke: 'var(--color-positive)', 'stroke-width': 2.6, 'marker-end': 'url(#s42-arr-pos)' });
    svg += text(184, 310, '유입 J_p(x) / q', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10.5, 'font-weight': 800 });

    // Flux Out (right)
    svg += el('line', { x1: 412, y1: 322, x2: 534, y2: 322, stroke: 'var(--color-electron)', 'stroke-width': 2.6, 'marker-end': 'url(#s42-arr-e)' });
    svg += text(476, 310, '유출 J_p(x+dx) / q', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });

    // Generation In (top)
    svg += el('line', { x1: 330, y1: 244, x2: 330, y2: 270, stroke: 'var(--color-fermi)', 'stroke-width': 2.2, 'marker-end': 'url(#s42-arr-f)' });
    svg += text(342, 260, '+ 생성 G (g_op)', { fill: 'var(--color-fermi)', 'font-size': 10.2, 'font-weight': 800 });

    // Recombination Out (bottom)
    svg += el('line', { x1: 330, y1: 372, x2: 330, y2: 398, stroke: 'var(--color-hole)', 'stroke-width': 2.2, 'marker-end': 'url(#s42-arr-h)' });
    svg += text(342, 396, '− 재결합 R (δp/τₚ)', { fill: 'var(--color-hole)', 'font-size': 10.2, 'font-weight': 800 });

    svg += text(330, 418, '시간당 농도 변화 ∂p/∂t = (유입 − 유출) + 생성 − 재결합', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 800 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Drift-Diffusion Current Directions and Continuity Equation Control Volume">${svg}</svg>`;
  }

  SSD.slides['4-2'] = {
    id: '4-2',
    chapter: 'Ch. 4 Excess Carriers',
    shortCode: '4-2',
    title: 'Drift-Diffusion & Continuity Equations',
    subtitle: 'Einstein Relation · Particle Conservation · Core Device PDE',
    render() {
      const svg = buildSlide42SVG();
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">4-2</span>
            <h1 class="slide-title">Drift-Diffusion &amp; Continuity Equations</h1>
          </div>
          <span class="slide-subtitle">Ch. 4 Excess Carriers · Streetman §4.4</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="4-2 Drift-Diffusion & Continuity Control Volume">${svg}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">모든 반도체 소자 시뮬레이션(TCAD)의 3대 지배방정식</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Drift-Diffusion, Einstein &amp; Continuity</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="J_n = q\\mu_n n\\mathcal{E} + qD_n\\frac{dn}{dx}"></div>
                <div class="eq-math math" data-tex="J_p = q\\mu_p p\\mathcal{E} - qD_p\\frac{dp}{dx}"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\frac{D_n}{\\mu_n} = \\frac{D_p}{\\mu_p} = \\frac{kT}{q}"></div>
                <div class="eq-math math" data-tex="\\frac{\\partial p}{\\partial t} = -\\frac{1}{q}\\frac{\\partial J_p}{\\partial x} + G - \\frac{\\delta p}{\\tau_p}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Einstein D/μ</span><span class="metric-v" style="color:var(--color-fermi)">25.9 mV</span></div>
              <div class="metric-chip"><span class="metric-k">Si D_n (300K)</span><span class="metric-v" style="color:var(--color-electron)">~35 cm²/s</span></div>
              <div class="metric-chip"><span class="metric-k">Si D_p (300K)</span><span class="metric-v" style="color:var(--color-hole)">~12 cm²/s</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>총 전류 구성:</strong> 반도체의 전류는 전기장에 의한 <strong>Drift</strong>와 농도 기울기에 의한 <strong>Diffusion</strong>의 합으로 표현된다.</li>
              <li class="bullet-item accent-fermi"><strong>Einstein Relation:</strong> 확산계수 D와 이동도 μ는 모두 열운동·산란에 기인하므로 <span class="math" data-tex="D/\\mu = kT/q"></span>로 묶여 있다.</li>
              <li class="bullet-item accent-hole"><strong>연속 방정식 (Continuity):</strong> 미소 체적 내 캐리어 증가율은 (순유입 플럭스) + (생성) − (재결합)과 같으며, <strong>PN 다이오드와 BJT 전류 공식의 직접적 출발점</strong>이다.</li>
              <li class="bullet-item accent-pos"><strong>부호 암기 팁:</strong> 전자 Diffusion 항은 <strong>(+)</strong>, 정공 Diffusion 항은 <strong>(−)</strong>이다(기울기가 음수일 때 정공은 +전류, 전자는 −전류).</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '연속 방정식은 "방 안의 사람 수 변화 = (들어온 사람 − 나간 사람) + (태어난 수 − 사라진 수)"라는 단순한 회계 장부입니다. 여기에 Drift-Diffusion을 대입하면 바로 PN 다이오드와 BJT 공식이 유도됩니다!',
      pitfalls: [
        '<strong>J_n 확산항의 (+) 부호 헷갈림:</strong> 전자가 왼쪽(고농도)에서 오른쪽(저농도)으로 가면 dn/dx < 0입니다. 음전하가 오른쪽으로 가므로 전류는 왼쪽(−)이어야 하고, 따라서 +qD_n(dn/dx)가 음수가 되어 부호가 정확히 맞습니다!',
      ],
      qa: [
        { q: 'Q. 열평형 PN Junction에서 총 전류 J_p = 0일 때, Einstein Relation을 이용해 무엇을 유도할 수 있나요?', a: 'Drift 전류와 Diffusion 전류가 상쇄되는 식을 적분하면 바로 Ch. 5의 Built-in Potential 공식 V₀ = (kT/q)ln(NₐNd/nᵢ²)가 유도됩니다!' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 4-3: Diffusion Length (Ln, Lp) & Haynes-Shockley Experiment
     ======================================================================== */
  function buildSlide43SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, areaPath, scaleLinear } = SSD.svg;
    const tUs = state.hsTime; // 0.5 to 4.0 microseconds
    const mu_E = 1.1; // cm/us scaled visual velocity
    const Dp_vis = 0.065; // cm^2/us visual spread
    const tau_us = 3.2; // us lifetime

    let svg = standardDefs('s43');

    // === TOP PANEL: Steady-State Diffusion Length Lp = sqrt(Dp * tau_p) ===
    svg += el('rect', { x: 10, y: 10, width: 640, height: 176, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 29, '(a) Steady-State Minority Carrier Diffusion: δp(x) = Δp(0) · exp(-x / Lₚ)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const dxL = 64;
    const dxR = 596;
    const dyT = 50;
    const dyB = 158;
    const Lp_px = 148;
    svg += el('line', { x1: dxL, y1: dyB, x2: dxR + 8, y2: dyB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s43-arr-axis)' });
    svg += el('line', { x1: dxL, y1: dyB, x2: dxL, y2: dyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s43-arr-axis)' });

    const expPts = [];
    for (let i = 0; i <= 70; i++) {
      const px = dxL + ((dxR - dxL) * i) / 70;
      const val = Math.exp(-(px - dxL) / Lp_px);
      expPts.push([px, dyB - val * (dyB - dyT - 6)]);
    }
    svg += el('path', { d: areaPath(expPts, dyB), fill: 'var(--color-hole-soft)', stroke: 'none' });
    svg += el('path', { d: polylinePath(expPts), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.5 });

    // 1/e marker at x = Lp
    const xLp = dxL + Lp_px;
    const yLp = dyB - Math.exp(-1) * (dyB - dyT - 6);
    svg += el('line', { x1: xLp, y1: dyB, x2: xLp, y2: yLp.toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
    svg += el('line', { x1: dxL, y1: yLp.toFixed(1), x2: xLp, y2: yLp.toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
    svg += el('circle', { cx: xLp, cy: yLp.toFixed(1), r: 4.5, fill: 'var(--color-fermi)' });
    svg += text(xLp, dyB + 15, 'x = Lₚ = √(Dₚτₚ)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.2, 'font-weight': 800 });
    svg += text(dxL - 6, yLp + 4, '37%', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(dxL - 6, dyT + 8, 'Δp(0)', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += text(436, 92, '재결합 전까지 평균 확산 거리 = Lₚ', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 700 });

    // === BOTTOM PANEL: Live Haynes-Shockley Gaussian Pulse Evolution ===
    svg += el('rect', { x: 10, y: 198, width: 640, height: 230, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 218, '(b) Haynes-Shockley Experiment: Minority Hole Pulse (Drift + Diffusion + Decay)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    svg += badge(578, 215, `t = ${tUs.toFixed(1)} μs`, 'var(--color-electron-soft)', 'var(--color-electron)', { w: 88, h: 19, fontSize: 10 });

    const hxL = 56;
    const hxR = 620;
    const hyT = 248;
    const hyB = 382;
    const mapX = scaleLinear([0, 5.5], [hxL, hxR]);

    svg += el('line', { x1: hxL, y1: hyB, x2: hxR + 6, y2: hyB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s43-arr-axis)' });
    svg += el('line', { x1: hxL, y1: hyB, x2: hxL, y2: hyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s43-arr-axis)' });
    svg += text(hxR, hyB + 16, 'Position x along n-type Bar (ℰ →)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.8, 'font-weight': 700 });

    // Ghost reference pulse at t = 0.5 us
    const makePulse = (t) => {
      const xc = 0.6 + mu_E * t;
      const sigma2 = 2 * Dp_vis * t;
      const amp = (1 / Math.sqrt(4 * Math.PI * Dp_vis * t)) * Math.exp(-t / tau_us);
      const refAmp = (1 / Math.sqrt(4 * Math.PI * Dp_vis * 0.5)) * Math.exp(-0.5 / tau_us);
      const pts = [];
      for (let i = 0; i <= 110; i++) {
        const x = (5.5 * i) / 110;
        const val = (amp / refAmp) * Math.exp(-Math.pow(x - xc, 2) / (2 * sigma2));
        pts.push([mapX(x), hyB - val * (hyB - hyT - 8)]);
      }
      return { pts, xc, peakY: hyB - (amp / refAmp) * (hyB - hyT - 8), fwhm: 2.355 * Math.sqrt(sigma2) };
    };

    const p0 = makePulse(0.5);
    const pNow = makePulse(tUs);

    svg += el('path', { d: polylinePath(p0.pts), fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'stroke-dasharray': '4 3', opacity: 0.65 });
    svg += text(mapX(p0.xc), hyT - 2, 't=0.5μs', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });

    svg += el('path', { d: areaPath(pNow.pts, hyB), fill: 'var(--color-electron-soft)', stroke: 'none' });
    svg += el('path', { d: polylinePath(pNow.pts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.6 });

    // Peak center vertical line
    const xNow = mapX(pNow.xc);
    svg += el('line', { x1: xNow.toFixed(1), y1: hyB, x2: xNow.toFixed(1), y2: pNow.peakY.toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' });
    svg += text(xNow, Math.max(hyT + 10, pNow.peakY - 7), `x_c = μₚℰt`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });

    svg += text(338, 415, '① 중심 이동(Drift → μₚ)  ·  ② 펄스 퍼짐(Diffusion → Dₚ)  ·  ③ 면적 감소(Recombination → τₚ)', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10, 'font-weight': 800 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Diffusion Length Decay and Haynes-Shockley Minority Carrier Pulse">${svg}</svg>`,
      metrics: { pos: `${(mu_E * tUs).toFixed(2)} cm`, fwhm: `${pNow.fwhm.toFixed(2)} cm`, rem: `${(Math.exp(-tUs / tau_us) * 100).toFixed(0)}%` },
    };
  }

  SSD.slides['4-3'] = {
    id: '4-3',
    chapter: 'Ch. 4 Excess Carriers',
    shortCode: '4-3',
    title: 'Diffusion Length & Haynes-Shockley',
    subtitle: 'L = √(Dτ) · Simultaneous Measurement of μ, D & τ',
    defaultState: { hsTime: 2.0 },
    render(state) {
      const { svg, metrics } = buildSlide43SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">4-3</span>
            <h1 class="slide-title">Diffusion Length (L_n, L_p) &amp; Haynes-Shockley</h1>
          </div>
          <span class="slide-subtitle">Ch. 4 Excess Carriers · Streetman §4.4.3–4.4.4</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="4-3 Diffusion Length & Haynes-Shockley Experiment">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s43-t">경과 시간 t</label>
                <input id="s43-t" class="ctrl-slider" type="range" min="0.5" max="3.8" step="0.1" value="${state.hsTime}" data-bind="hsTime" />
                <span class="ctrl-value">${Number(state.hsTime).toFixed(1)} μs</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Diffusion Equation &amp; Pulse Parameters</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="L_p = \\sqrt{D_p \\tau_p}, \\quad L_n = \\sqrt{D_n \\tau_n}"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\mu_p = \\frac{d}{t_d \\mathcal{E}}"></div>
                <div class="eq-math math" data-tex="D_p = \\frac{(\\Delta t)^2 d^2}{16\\,t_d^3}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Drift Distance</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.pos}</span></div>
              <div class="metric-chip"><span class="metric-k">Pulse Width</span><span class="metric-v" style="color:var(--color-electron)">${metrics.fwhm}</span></div>
              <div class="metric-chip"><span class="metric-k">Remaining Q</span><span class="metric-v" style="color:var(--color-hole)">${metrics.rem}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-hole"><strong>Diffusion Length (L_p, L_n):</strong> 주입된 소수 캐리어가 재결합으로 사라지기 전까지 확산하는 평균 거리이며, 농도가 <span class="math" data-tex="1/e"></span>(37%)로 줄어드는 지점이다.</li>
              <li class="bullet-item"><strong>소자 설계 기준:</strong> BJT Base 폭(<span class="math" data-tex="W_B \\ll L_n"></span>)과 태양전지 광전류 수집 범위(<span class="math" data-tex="L_n + L_p + W"></span>)를 결정짓는 핵심 치수이다.</li>
              <li class="bullet-item accent-fermi"><strong>Haynes-Shockley 실험:</strong> n-type 막대에 정공 펄스를 주입해 <strong>도착 시간 t_d로 이동도 μₚ</strong>, <strong>펄스 퍼짐 Δt로 확산계수 Dₚ</strong>, <strong>면적 감소로 수명 τₚ</strong>를 한 번에 측정한다.</li>
              <li class="bullet-item accent-pos"><strong>Einstein 검증:</strong> 독립적으로 구한 <span class="math" data-tex="D_p / \\mu_p"></span> 비율이 실제로 <span class="math" data-tex="kT/q"></span>와 일치함을 실험적으로 입증했다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '흐르는 강물에 잉크 한 방울을 떨어뜨리면, ① 강물을 따라 흘러가고(Drift), ② 동그랗게 퍼지며(Diffusion), ③ 점점 옅어집니다(Recombination). 시간 슬라이더를 밀어 3가지 현상이 동시에 일어나는 모습을 직접 확인해 보세요!',
      pitfalls: [
        '<strong>"Hall Effect와 Haynes-Shockley는 무엇이 다른가요?"</strong> → Hall Effect는 <strong>다수 캐리어</strong>의 타입·농도·이동도를, Haynes-Shockley는 <strong>소수 캐리어</strong>의 이동도·확산계수·수명을 측정합니다!',
      ],
      qa: [
        { q: 'Q. BJT에서 Base 폭 W_B가 Diffusion Length L_n보다 훨씬 얇아야 하는 이유는?', a: 'Emitter에서 주입된 소수 캐리어가 Base를 건너 Collector에 도달하기 전에 재결합하지 않고 거의 100% 통과해야 높은 전류 이득(β)을 얻기 때문입니다.' },
      ],
    },
  };
})(window);
