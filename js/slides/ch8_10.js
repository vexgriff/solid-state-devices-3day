/* ==========================================================================
   Chapter 8 (Optoelectronics: 8-1, 8-2)
   Chapter 9 (Integrated Circuits: 9-1, 9-2)
   Chapter 10 (High-Freq, Power & Nano: 10-1)
   Aligned with Streetman 7th Ed. & Prof. Hamin Park Weeks 13–14
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  /* ========================================================================
     SLIDE 8-1: Photodiode & Solar Cell 4th-Quadrant I-V (V_oc, I_sc)
     ======================================================================== */
  function buildSlide81SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const Iop_mA = state.lightIop; // 0 to 35 mA (optical photocurrent)
    const Ith_mA = 1e-9; // mA (1 pA dark saturation)
    const VT = 0.02585;

    const Voc = Iop_mA > 0.05 ? VT * Math.log(Iop_mA / Ith_mA + 1) : 0; // ~0.62 V at 25 mA (strictly < V0!)
    // Numerically find Maximum Power Point (Vm, Im) in 4th quadrant (0 < V < Voc)
    let bestP = 0;
    let Vm = 0;
    let Im = 0;
    if (Iop_mA > 0.1) {
      for (let i = 1; i <= 120; i++) {
        const v = (Voc * i) / 120;
        const curr = Ith_mA * (Math.exp(v / VT) - 1) - Iop_mA; // negative
        const p = v * (-curr);
        if (p > bestP) {
          bestP = p;
          Vm = v;
          Im = -curr;
        }
      }
    }
    const FF = Iop_mA > 0.1 && Voc > 0 ? bestP / (Voc * Iop_mA) : 0;

    let svg = standardDefs('s81');

    // === LEFT PANEL: Illuminated PN Junction & EHP Sweep (x=10..274, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 264, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 29, '(a) Photovoltaic EHP Sweep', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    // Energy Band under illumination (tilted barrier V0 - Voc)
    const bxL = 24;
    const bxP = 96;
    const bxN = 178;
    const bxR = 260;
    svg += el('rect', { x: bxP, y: 62, width: bxN - bxP, height: 222, fill: 'var(--color-depletion)' });
    svg += el('path', { d: `M${bxL},96 L${bxP},96 Q137,138 ${bxN},170 L${bxR},170`, fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += el('path', { d: `M${bxL},196 L${bxP},196 Q137,238 ${bxN},270 L${bxR},270`, fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.5 });
    svg += text(bxL + 4, 90, 'p', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(bxR - 10, 164, 'n', { fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });

    // Incoming photons hν >= Eg
    [118, 144].forEach((px) => {
      svg += el('line', { x1: px, y1: 52, x2: px, y2: 112, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '3 2', 'marker-end': 'url(#s81-arr-f)' });
    });
    svg += text(132, 46, 'Photon hν ≥ E_g', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });

    // Generated electron sliding down to n-side, hole floating up to p-side!
    svg += el('circle', { cx: 136, cy: 136, r: 5, fill: 'var(--color-electron)' });
    svg += el('circle', { cx: 136, cy: 234, r: 5, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 2 });
    svg += el('line', { x1: 136, y1: 228, x2: 136, y2: 144, stroke: 'var(--color-fermi)', 'stroke-width': 1.6, 'marker-end': 'url(#s81-arr-f)' });
    svg += el('line', { x1: 144, y1: 142, x2: 196, y2: 164, stroke: 'var(--color-electron)', 'stroke-width': 2.2, 'marker-end': 'url(#s81-arr-e)' });
    svg += el('line', { x1: 128, y1: 228, x2: 80, y2: 204, stroke: 'var(--color-hole)', 'stroke-width': 2.2, 'marker-end': 'url(#s81-arr-h)' });

    svg += text(210, 152, 'e⁻ → n', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(68, 222, 'p ← h⁺', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });

    // Collection zone summary box
    svg += el('rect', { x: 22, y: 298, width: 240, height: 114, rx: 7, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(142, 320, '광전류 수집 구간 = L_p + W + L_n', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.2, 'font-weight': 800 });
    svg += text(142, 344, '내부 전기장이 EHP를 즉시 분리', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.8 });
    svg += text(142, 366, '→ 외부 전원 없이 발전 (4사분면)', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(142, 392, 'Photodiode: 3사분면(역방향) 고속 검출', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.3 });

    // === RIGHT PANEL: Quantitative 4th-Quadrant Solar Cell I-V (x=286..650, y=10..426) ===
    svg += el('rect', { x: 286, y: 10, width: 364, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(298, 29, '(b) Illuminated Diode & Solar Cell 4th-Quad I-V', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const pxL = 326;
    const pxR = 632;
    const pyT = 56;
    const pyB = 376;
    const mapX = scaleLinear([-0.25, 0.8], [pxL, pxR]);
    const mapY = scaleLinear([-40, 15], [pyB, pyT]);
    const xZero = mapX(0);
    const yZero = mapY(0);

    // 4th quadrant highlight background
    svg += el('rect', { x: xZero.toFixed(1), y: yZero.toFixed(1), width: (pxR - xZero).toFixed(1), height: (pyB - yZero).toFixed(1), fill: 'var(--color-positive-soft)', opacity: 0.25 });

    // Gridlines
    [0.2, 0.4, 0.6].forEach((v) => {
      const gx = mapX(v);
      svg += el('line', { x1: gx.toFixed(1), y1: pyT, x2: gx.toFixed(1), y2: pyB, stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(gx, yZero - 6, `${v.toFixed(1)}V`, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9 });
    });
    [-30, -20, -10].forEach((im) => {
      const gy = mapY(im);
      svg += el('line', { x1: pxL, y1: gy.toFixed(1), x2: pxR, y2: gy.toFixed(1), stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(xZero - 6, gy + 3.5, `${im}`, { 'text-anchor': 'end', fill: 'var(--color-text-sub)', 'font-size': 9 });
    });

    // Axes
    svg += el('line', { x1: pxL, y1: yZero.toFixed(1), x2: pxR + 6, y2: yZero.toFixed(1), stroke: 'var(--color-axis)', 'stroke-width': 1.5, 'marker-end': 'url(#s81-arr-axis)' });
    svg += el('line', { x1: xZero.toFixed(1), y1: pyB, x2: xZero.toFixed(1), y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.5, 'marker-end': 'url(#s81-arr-axis)' });
    svg += text(pxR + 2, yZero - 7, 'V (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 800 });
    svg += text(xZero + 7, pyT - 2, 'I (mA)', { fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 800 });

    // Dark diode curve (dashed reference)
    const darkPts = [];
    for (let i = 0; i <= 70; i++) {
      const v = -0.25 + (0.98 * i) / 70;
      const val = Ith_mA * (Math.exp(v / VT) - 1);
      if (val > 15) break;
      darkPts.push([mapX(v), mapY(val)]);
    }
    svg += el('path', { d: polylinePath(darkPts), fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
    svg += text(mapX(0.55), mapY(10), 'Dark (I_op=0)', { 'text-anchor': 'end', fill: 'var(--color-text-sub)', 'font-size': 9.4 });

    // Illuminated curve shifted down by -Iop
    const illPts = [];
    for (let i = 0; i <= 90; i++) {
      const v = -0.25 + (1.02 * i) / 90;
      const val = Ith_mA * (Math.exp(v / VT) - 1) - Iop_mA;
      if (val > 15) break;
      illPts.push([mapX(v), mapY(Math.max(-40, val))]);
    }
    svg += el('path', { d: polylinePath(illPts), fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 2.6 });

    // Max Power Rectangle (Vm * Im) inside 4th quadrant!
    if (Iop_mA > 0.5) {
      const xVm = mapX(Vm);
      const yIm = mapY(-Im);
      svg += el('rect', {
        x: xZero.toFixed(1),
        y: yZero.toFixed(1),
        width: (xVm - xZero).toFixed(1),
        height: (yIm - yZero).toFixed(1),
        fill: 'var(--color-positive-soft)',
        stroke: 'var(--color-positive)',
        'stroke-width': 1.6,
        'stroke-dasharray': '4 2',
      });
      svg += el('circle', { cx: xVm.toFixed(1), cy: yIm.toFixed(1), r: 5.5, fill: 'var(--color-positive)', stroke: 'var(--color-bg-svg)', 'stroke-width': 1.8 });
      svg += text((xZero + xVm) / 2, (yZero + yIm) / 2 + 4, `P_max = ${bestP.toFixed(1)} mW`, { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10.5, 'font-weight': 800 });

      // I_sc and V_oc markers
      svg += el('circle', { cx: xZero.toFixed(1), cy: mapY(-Iop_mA).toFixed(1), r: 4.5, fill: 'var(--color-hole)' });
      svg += text(xZero - 8, mapY(-Iop_mA) + 14, `-I_sc`, { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });
      svg += el('circle', { cx: mapX(Voc).toFixed(1), cy: yZero.toFixed(1), r: 4.5, fill: 'var(--color-electron)' });
      svg += text(mapX(Voc) + 4, yZero + 14, `V_oc`, { fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });
    }

    svg += text(468, 408, `4사분면 (V > 0, I < 0): 전력 생산 (P = V·I < 0) · FF = ${(FF * 100).toFixed(1)}%`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Solar Cell Photovoltaic EHP Sweep and 4th-Quadrant I-V Curve">${svg}</svg>`,
      metrics: { voc: `${Voc.toFixed(2)} V`, isc: `${Iop_mA.toFixed(0)} mA`, pmax: `${bestP.toFixed(1)} mW` },
    };
  }

  SSD.slides['8-1'] = {
    id: '8-1',
    chapter: 'Ch. 8 Optoelectronics',
    shortCode: '8-1',
    title: 'Photodiode & Solar Cell 4th-Quadrant I-V',
    subtitle: 'Photovoltaic Effect · V_oc, I_sc & Fill Factor (박하민 13주차)',
    defaultState: { lightIop: 26 },
    render(state) {
      const { svg, metrics } = buildSlide81SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">8-1</span>
            <h1 class="slide-title">Photodiode &amp; Solar Cell 4th-Quadrant I-V</h1>
          </div>
          <span class="slide-subtitle">Ch. 8 Optoelectronics · Streetman §8.1 · 박하민 13주차</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="8-1 Solar Cell 4th-Quadrant I-V & Max Power">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s81-iop">광세기 I_op</label>
                <input id="s81-iop" class="ctrl-slider" type="range" min="0" max="35" step="1" value="${state.lightIop}" data-bind="lightIop" />
                <span class="ctrl-value">${state.lightIop} mA</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Illuminated PN Diode &amp; Open-Circuit Voltage</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="I = I_{th}\\!\\left(e^{qV/kT} - 1\\right) - I_{op}"></div>
                <div class="eq-math math" data-tex="I_{op} = qAg_{op}(L_p + W + L_n)"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="V_{oc} = \\frac{kT}{q}\\ln\\!\\left(\\frac{I_{op}}{I_{th}} + 1\\right) < V_0"></div>
                <div class="eq-math math" data-tex="FF = \\frac{V_m I_m}{V_{oc} I_{sc}}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Open-Circuit V_oc</span><span class="metric-v" style="color:var(--color-electron)">${metrics.voc}</span></div>
              <div class="metric-chip"><span class="metric-k">Short-Circuit I_sc</span><span class="metric-v" style="color:var(--color-hole)">${metrics.isc}</span></div>
              <div class="metric-chip"><span class="metric-k">Max Power P_m</span><span class="metric-v" style="color:var(--color-positive)">${metrics.pmax}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-fermi"><strong>광생성 전류 I_op:</strong> <span class="math" data-tex="h\\nu \\ge E_g"></span>인 빛이 공핍층과 양쪽 확산거리(<span class="math" data-tex="L_p+W+L_n"></span>)에서 EHP를 만들면 내부 전기장이 분리해 I-V 곡선을 아래로 평행 이동시킨다.</li>
              <li class="bullet-item accent-pos"><strong>Solar Cell (4사분면):</strong> 외부 전원 없이 <span class="math" data-tex="V > 0, I < 0"></span> 영역에서 전력을 생산하며, 내접 최대 사각형 면적 <span class="math" data-tex="P_m = V_m I_m"></span>과 <strong>Fill Factor(FF)</strong>가 효율을 결정한다.</li>
              <li class="bullet-item"><strong>V_oc의 물리적 한계:</strong> 빛을 아무리 강하게 비춰도 개방전압 <span class="term-e">V_oc</span>는 열평형 장벽 <span class="term-f">Contact Potential V₀</span>를 넘을 수 없다(박하민 13주차 핵심!).</li>
              <li class="bullet-item accent-hole"><strong>Photodiode (3사분면):</strong> 역방향 바이어스를 걸어 W를 넓히면(p-i-n 구조) 정전용량 Cⱼ가 줄어 광통신용 초고속 광센서로 동작한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '일반 다이오드 I-V 곡선에 빛을 비추면 <strong>곡선 모양은 그대로 두고 통째로 아래(-I_op)로 끌어내린 것</strong>과 같습니다! 슬라이더로 빛을 0에서 35 mA로 올려 4사분면에 녹색 발전 사각형(P_max)이 커지는 모습을 확인해 보세요.',
      pitfalls: [
        '<strong>"왜 V_oc는 빛이 강해져도 천천히 증가하다가 V₀ 이하에서 멈추나요?"</strong> → V_oc는 로그 함수 ln(I_op/I_th)이고, 순방향 전압이 V₀에 가까워지면 밴드 장벽이 평평해져 더 이상 EHP를 분리할 전기장이 사라지기 때문입니다.',
      ],
      qa: [
        { q: 'Q. p-i-n Photodiode에서 가운데에 도핑 없는 Intrinsic(i) 층을 넓게 끼워 넣는 두 가지 이유는?', a: '① 빛을 흡수하는 공핍층 폭 W가 넓어져 광전류(양자 효율)가 커지고, ② Cⱼ = εA/W가 작아져 RC 지연이 줄어들므로 고속 응답이 가능하기 때문입니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 8-2: Direct-Bandgap LED & Semiconductor Laser Cavity
     ======================================================================== */
  function buildSlide82SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const I_mA = state.laserI; // 0 to 80 mA (Threshold I_th = 30 mA)
    const Ith = 30;
    const isLasing = I_mA > Ith;

    let svg = standardDefs('s82');

    // === LEFT PANEL: Double Heterojunction (DH) Band & Carrier Confinement ===
    svg += el('rect', { x: 10, y: 10, width: 314, height: 224, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 29, '(a) Double Heterojunction (DH) Active Well', { fill: 'var(--color-text-sub)', 'font-size': 10.6, 'font-weight': 800 });

    // Wide-gap p-AlGaAs | Narrow-gap GaAs Active | Wide-gap n-AlGaAs
    svg += el('path', { d: 'M26,76 L112,76 L112,116 L216,116 L216,86 L308,86', fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += el('path', { d: 'M26,204 L112,204 L112,172 L216,172 L216,210 L308,210', fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.5 });
    svg += el('rect', { x: 112, y: 116, width: 104, height: 56, fill: 'var(--color-fermi-soft)', opacity: 0.45 });

    // Confined electrons & holes recombining in active well
    [140, 164, 188].forEach((cx) => {
      svg += el('circle', { cx, cy: 124, r: 4, fill: 'var(--color-electron)' });
      svg += el('circle', { cx, cy: 164, r: 4, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 1.8 });
      svg += el('line', { x1: cx, y1: 129, x2: cx, y2: 158, stroke: isLasing ? 'var(--color-positive)' : 'var(--color-fermi)', 'stroke-width': 1.8, 'marker-end': isLasing ? 'url(#s82-arr-pos)' : 'url(#s82-arr-f)' });
    });

    svg += text(68, 66, 'p-AlGaAs', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(164, 108, 'Active GaAs (E_g 작음)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(262, 76, 'n-AlGaAs', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(164, 224, '캐리어 가둠(Confinement) → Population Inversion 달성', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });

    // === LEFT BOTTOM: Fabry-Perot Optical Laser Cavity ===
    svg += el('rect', { x: 10, y: 246, width: 314, height: 182, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 265, '(b) Fabry-Pérot Laser Cavity (Optical Feedback)', { fill: 'var(--color-text-sub)', 'font-size': 10.6, 'font-weight': 800 });

    // Mirrors + Active Gain Cavity
    svg += el('rect', { x: 42, y: 294, width: 12, height: 82, fill: 'var(--color-metal)', stroke: 'var(--color-structure)', 'stroke-width': 1.2 });
    svg += el('rect', { x: 54, y: 318, width: 176, height: 34, fill: isLasing ? 'var(--color-positive-soft)' : 'var(--color-fermi-soft)', stroke: isLasing ? 'var(--color-positive)' : 'var(--color-fermi)', 'stroke-width': 1.8 });
    svg += el('rect', { x: 230, y: 294, width: 10, height: 82, fill: 'var(--color-metal-soft)', stroke: 'var(--color-structure)', 'stroke-width': 1.4, 'stroke-dasharray': '3 2' });
    svg += text(48, 392, 'R≈100%', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 8.8, 'font-weight': 700 });
    svg += text(235, 392, '반투과 거울', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 8.8, 'font-weight': 700 });

    // Coherent laser beam bouncing & exiting right when I > Ith!
    if (isLasing) {
      svg += el('line', { x1: 66, y1: 330, x2: 222, y2: 330, stroke: 'var(--color-positive)', 'stroke-width': 2.2, 'marker-end': 'url(#s82-arr-pos)' });
      svg += el('line', { x1: 222, y1: 340, x2: 66, y2: 340, stroke: 'var(--color-positive)', 'stroke-width': 2.2, 'marker-end': 'url(#s82-arr-pos)' });
      svg += el('line', { x1: 242, y1: 335, x2: 312, y2: 335, stroke: 'var(--color-positive)', 'stroke-width': 4, 'marker-end': 'url(#s82-arr-pos)' });
      svg += text(278, 322, 'Coherent', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.6, 'font-weight': 800 });
    } else {
      svg += text(142, 339, 'Spontaneous (LED 발광)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    }
    svg += text(167, 416, '공진 조건: m(λ/2n) = L_cav  →  단일 파장 유도 방출', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.4, 'font-weight': 700 });

    // === RIGHT PANEL: Laser L-I Curve (Light Output vs Drive Current) ===
    svg += el('rect', { x: 336, y: 10, width: 314, height: 418, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 29, '(c) Light Output (L) vs. Current (I)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    svg += badge(578, 26, isLasing ? 'LASING (유도방출)' : 'LED (자발방출)', isLasing ? 'var(--color-positive-soft)' : 'var(--color-fermi-soft)', isLasing ? 'var(--color-positive)' : 'var(--color-fermi)', { w: 120, h: 19, fontSize: 9.6 });

    const pxL = 382;
    const pxR = 632;
    const pyT = 64;
    const pyB = 368;
    const mapX = scaleLinear([0, 80], [pxL, pxR]);
    const mapY = scaleLinear([0, 26], [pyB, pyT]);

    // Grid & axes
    [20, 40, 60, 80].forEach((c) => {
      const gx = mapX(c);
      svg += el('line', { x1: gx.toFixed(1), y1: pyT, x2: gx.toFixed(1), y2: pyB, stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(gx, pyB + 14, `${c}mA`, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9 });
    });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 6, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s82-arr-axis)' });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxL, y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s82-arr-axis)' });
    svg += text(pxR, pyB + 28, 'Drive Current I (mA)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 700 });
    svg += text(pxL + 6, pyT - 4, 'Optical Power (mW)', { fill: 'var(--color-axis)', 'font-size': 9.8, 'font-weight': 800 });

    // Threshold line I_th = 30 mA
    const xIth = mapX(Ith);
    svg += el('line', { x1: xIth.toFixed(1), y1: pyT, x2: xIth.toFixed(1), y2: pyB, stroke: 'var(--color-hole)', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' });
    svg += text(xIth + 4, pyT + 14, 'I_th = 30mA', { fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });

    const powerOf = (cur) => (cur <= Ith ? cur * 0.04 : Ith * 0.04 + (cur - Ith) * 0.48);
    const liPts = [];
    for (let i = 0; i <= 80; i++) {
      const c = i;
      liPts.push([mapX(c), mapY(powerOf(c))]);
    }
    svg += el('path', { d: polylinePath(liPts), fill: 'none', stroke: 'var(--color-positive)', 'stroke-width': 2.6 });

    // Operating dot
    const opP = powerOf(I_mA);
    svg += el('circle', { cx: mapX(I_mA).toFixed(1), cy: mapY(opP).toFixed(1), r: 6, fill: isLasing ? 'var(--color-positive)' : 'var(--color-fermi)', stroke: 'var(--color-bg-svg)', 'stroke-width': 2 });

    svg += text(mapX(15), mapY(5.2), 'LED 영역', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(mapX(60), mapY(19.5), 'Laser 급상승!', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10, 'font-weight': 800 });
    svg += text(493, 412, `I = ${I_mA} mA  →  광출력 = ${opP.toFixed(1)} mW`, { 'text-anchor': 'middle', fill: isLasing ? 'var(--color-positive)' : 'var(--color-fermi)', 'font-size': 10.2, 'font-weight': 800 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Double Heterojunction LED, Fabry-Perot Laser Cavity, and L-I Curve">${svg}</svg>`,
      metrics: { cur: `${I_mA} mA`, pwr: `${opP.toFixed(1)} mW`, mode: isLasing ? 'Stimulated' : 'Spontaneous' },
    };
  }

  SSD.slides['8-2'] = {
    id: '8-2',
    chapter: 'Ch. 8 Optoelectronics',
    shortCode: '8-2',
    title: 'Direct-Bandgap LED & Semiconductor Laser',
    subtitle: 'Electroluminescence · Population Inversion · Fabry-Pérot Cavity',
    defaultState: { laserI: 52 },
    render(state) {
      const { svg, metrics } = buildSlide82SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">8-2</span>
            <h1 class="slide-title">Direct-Bandgap LED &amp; Semiconductor Laser</h1>
          </div>
          <span class="slide-subtitle">Ch. 8 Optoelectronics · Streetman §8.2–8.4 · 박하민 14주차</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="8-2 LED & Semiconductor Laser Cavity">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s82-i">구동 전류 I</label>
                <input id="s82-i" class="ctrl-slider" type="range" min="0" max="80" step="2" value="${state.laserI}" data-bind="laserI" />
                <span class="ctrl-value">${state.laserI} mA</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Emission Wavelength &amp; Lasing Condition</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\lambda(\\mu\\text{m}) = \\frac{1.24}{E_g(\\text{eV})}"></div>
                <div class="eq-math math" data-tex="F_n - F_p > E_g"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="m\\frac{\\lambda}{2n} = L_{\\text{cav}}"></div>
                <span class="eq-tag">Population Inversion &amp; 공진</span>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Current I</span><span class="metric-v" style="color:var(--color-electron)">${metrics.cur}</span></div>
              <div class="metric-chip"><span class="metric-k">Output L</span><span class="metric-v" style="color:var(--color-positive)">${metrics.pwr}</span></div>
              <div class="metric-chip"><span class="metric-k">Emission</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.mode}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-fermi"><strong>LED (Spontaneous Emission):</strong> Direct Bandgap(GaAs, GaN) 순방향 주입 시 전자-정공이 직접 재결합하며 <span class="math" data-tex="h\\nu \\approx E_g"></span>의 빛을 방출한다(박하민 14주차).</li>
              <li class="bullet-item"><strong>이중 이종접합 (Double Heterojunction):</strong> Bandgap이 좁은 활성층 양쪽을 넓은 층으로 감싸 캐리어와 빛을 동시에 가둬 효율을 극대화한다.</li>
              <li class="bullet-item accent-pos"><strong>Laser 3요소:</strong> ① <strong>Population Inversion</strong>(<span class="math" data-tex="F_n - F_p > E_g"></span>), ② <strong>유도 방출(Stimulated Emission)</strong>, ③ 양단 거울의 <strong>Fabry-Pérot 공진기</strong>.</li>
              <li class="bullet-item accent-hole"><strong>문턱 전류 (I_th):</strong> <span class="math" data-tex="I > I_{th}"></span>에서 광이득이 손실을 이기며 단일 파장·고지향성 레이저 출력이 급격히 솟구친다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        'LED는 태양전지(8-1)의 정확히 정반대입니다! 태양전지는 "빛 → 전류", LED는 "전류 → 빛"이며, LED에 양쪽 거울(공진기)을 달아 빛이 왕복 증폭되게 만든 것이 바로 반도체 Laser입니다.',
      pitfalls: [
        '<strong>파란색 LED(GaN)가 노벨 물리학상을 받은 이유:</strong> Bandgap이 3.4 eV로 넓은 고품질 Direct 반도체(GaN) 성장이 수십 년간 난제였기 때문이며, 청색 LED 완성으로 백색 조명과 디스플레이 시대가 열렸습니다.',
      ],
      qa: [
        { q: 'Q. GaAs (E_g = 1.42 eV) LED에서 나오는 빛의 파장은 가시광선일까요, 적외선일까요?', a: 'λ = 1.24 / 1.42 ≈ 0.87 μm (870 nm)이므로 가시광선(400~700 nm) 밖의 근적외선(리모컨·광통신용)입니다!' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 9-1: CMOS Inverter Cross-Section & VTC
     ======================================================================== */
  function buildSlide91SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const vin = state.cmosVin; // 0.0 to 1.8 V (VDD = 1.8V, Vtn = |Vtp| = 0.45V)
    const VDD = 1.8;
    // Smooth realistic matched CMOS VTC
    const vout = VDD / (1 + Math.exp((vin - VDD / 2) * 14));
    const idd = Math.exp(-Math.pow((vin - VDD / 2) / 0.16, 2)); // normalized switching current spike (0 at 0V & VDD!)

    const pState = vin < 0.45 ? 'ON (Lin)' : vin > 1.35 ? 'OFF' : 'Sat';
    const nState = vin < 0.45 ? 'OFF' : vin > 1.35 ? 'ON (Lin)' : 'Sat';

    let svg = standardDefs('s91');

    // === LEFT PANEL: CMOS Twin-Well Cross-Section (x=10..332, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 322, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 29, '(a) CMOS Inverter Cross-Section', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    // p-Substrate + n-Well (right half for pMOS)
    svg += el('rect', { x: 22, y: 120, width: 298, height: 144, rx: 4, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.3 });
    svg += el('rect', { x: 174, y: 120, width: 142, height: 112, rx: 4, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.4 });
    svg += text(96, 248, 'p-Substrate (GND)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(245, 222, 'n-Well (V_DD)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });

    // nMOS (left: n+ S, Gate, n+ D)
    svg += el('rect', { x: 34, y: 120, width: 34, height: 34, rx: 3, fill: 'var(--color-electron)', opacity: 0.78 });
    svg += el('rect', { x: 118, y: 120, width: 34, height: 34, rx: 3, fill: 'var(--color-electron)', opacity: 0.78 });
    svg += el('rect', { x: 68, y: 108, width: 50, height: 12, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.3 });
    svg += el('rect', { x: 68, y: 86, width: 50, height: 22, rx: 2, fill: 'var(--color-metal-soft)', stroke: 'var(--color-metal)', 'stroke-width': 1.5 });
    svg += text(51, 141, 'n⁺', { 'text-anchor': 'middle', fill: '#0B1120', 'font-size': 10, 'font-weight': 900 });
    svg += text(135, 141, 'n⁺', { 'text-anchor': 'middle', fill: '#0B1120', 'font-size': 10, 'font-weight': 900 });
    svg += text(93, 178, `nMOS: ${nState}`, { 'text-anchor': 'middle', fill: nState === 'OFF' ? 'var(--color-text-sub)' : 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });

    // pMOS (right: p+ D, Gate, p+ S)
    svg += el('rect', { x: 186, y: 120, width: 34, height: 34, rx: 3, fill: 'var(--color-hole)', opacity: 0.8 });
    svg += el('rect', { x: 270, y: 120, width: 34, height: 34, rx: 3, fill: 'var(--color-hole)', opacity: 0.8 });
    svg += el('rect', { x: 220, y: 108, width: 50, height: 12, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.3 });
    svg += el('rect', { x: 220, y: 86, width: 50, height: 22, rx: 2, fill: 'var(--color-metal-soft)', stroke: 'var(--color-metal)', 'stroke-width': 1.5 });
    svg += text(203, 141, 'p⁺', { 'text-anchor': 'middle', fill: '#FFFFFF', 'font-size': 10, 'font-weight': 900 });
    svg += text(287, 141, 'p⁺', { 'text-anchor': 'middle', fill: '#FFFFFF', 'font-size': 10, 'font-weight': 900 });
    svg += text(245, 178, `pMOS: ${pState}`, { 'text-anchor': 'middle', fill: pState === 'OFF' ? 'var(--color-text-sub)' : 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });

    // Shared Wiring: V_in connects both Gates; V_out connects both Drains
    svg += el('path', { d: 'M93,86 L93,56 L245,56 L245,86', fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 2.2 });
    svg += text(169, 50, `V_in = ${vin.toFixed(2)} V (공통 Gate)`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });

    svg += el('path', { d: 'M135,120 L135,72 L203,72 L203,120', fill: 'none', stroke: 'var(--color-positive)', 'stroke-width': 2.2 });
    svg += text(169, 68, 'V_out', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 800 });

    svg += text(51, 114, 'GND', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2, 'font-weight': 800 });
    svg += text(287, 114, 'V_DD', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.2, 'font-weight': 800 });

    // Logic status box at bottom-left
    svg += el('rect', { x: 22, y: 284, width: 298, height: 128, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    const logicMsg = vin < 0.6 ? '입력 LOW (0) → pMOS ON / nMOS OFF → 출력 HIGH (1)' : vin > 1.2 ? '입력 HIGH (1) → pMOS OFF / nMOS ON → 출력 LOW (0)' : '천이 구간 (Transition): 둘 다 Saturation → 순간 전류 흐름';
    svg += text(171, 312, '상보적(Complementary) 스위치 동작:', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(171, 338, logicMsg, { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.6, 'font-weight': 700 });
    svg += text(171, 368, '정적(Static) 상태에서 한쪽이 반드시 OFF', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10.2, 'font-weight': 800 });
    svg += text(171, 392, '→ 대기 전력 ≈ 0 (수십억 개 집적 가능!)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 700 });

    // === RIGHT PANEL: Quantitative VTC & Switching Current I_DD ===
    svg += el('rect', { x: 344, y: 10, width: 306, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(356, 29, '(b) Voltage Transfer Curve (VTC) & I_DD', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const pxL = 388;
    const pxR = 632;
    const pyT = 62;
    const pyB = 360;
    const mapX = scaleLinear([0, VDD], [pxL, pxR]);
    const mapY = scaleLinear([0, VDD], [pyB, pyT]);

    // Grid & axes
    [0, 0.45, 0.9, 1.35, 1.8].forEach((v) => {
      const gx = mapX(v);
      svg += el('line', { x1: gx.toFixed(1), y1: pyT, x2: gx.toFixed(1), y2: pyB, stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(gx, pyB + 14, v.toFixed(2), { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 8.8 });
    });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 6, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s91-arr-axis)' });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxL, y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s91-arr-axis)' });
    svg += text(pxL - 5, mapY(VDD) + 4, 'V_DD', { 'text-anchor': 'end', fill: 'var(--color-text)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(pxR, pyB + 28, 'Input V_in (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 700 });
    svg += text(pxL + 6, pyT - 4, 'V_out (V)', { fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 800 });

    // VTC curve + switching I_DD spike curve
    const vtcPts = [];
    const iddPts = [];
    for (let i = 0; i <= 90; i++) {
      const v = (VDD * i) / 90;
      const vo = VDD / (1 + Math.exp((v - VDD / 2) * 14));
      const cur = 1.15 * Math.exp(-Math.pow((v - VDD / 2) / 0.16, 2));
      vtcPts.push([mapX(v), mapY(vo)]);
      iddPts.push([mapX(v), mapY(cur)]);
    }
    svg += el('path', { d: polylinePath(iddPts), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });
    svg += el('path', { d: polylinePath(vtcPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.8 });

    svg += text(mapX(0.32), mapY(1.62), 'V_out ≈ V_DD', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.6, 'font-weight': 800 });
    svg += text(mapX(1.36), mapY(0.95), '스위칭 전류 I_DD', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(mapX(1.48), mapY(0.22), 'V_out ≈ 0V', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.6, 'font-weight': 800 });

    // Operating point on VTC
    svg += el('circle', { cx: mapX(vin).toFixed(1), cy: mapY(vout).toFixed(1), r: 6, fill: 'var(--color-positive)', stroke: 'var(--color-bg-svg)', 'stroke-width': 2 });
    svg += text(497, 412, `V_in = ${vin.toFixed(2)}V  →  V_out = ${vout.toFixed(2)}V  (I_DD = ${(idd * 100).toFixed(0)}%)`, { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10, 'font-weight': 800 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="CMOS Inverter Cross-Section and Voltage Transfer Characteristic">${svg}</svg>`,
      metrics: { vout: `${vout.toFixed(2)} V`, pmos: pState, nmos: nState },
    };
  }

  SSD.slides['9-1'] = {
    id: '9-1',
    chapter: 'Ch. 9 Integrated Circuits',
    shortCode: '9-1',
    title: 'CMOS Inverter Cross-Section & VTC',
    subtitle: 'Complementary Pull-Up/Pull-Down · Near-Zero Static Power',
    defaultState: { cmosVin: 0.9 },
    render(state) {
      const { svg, metrics } = buildSlide91SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">9-1</span>
            <h1 class="slide-title">CMOS Inverter Cross-Section &amp; VTC</h1>
          </div>
          <span class="slide-subtitle">Ch. 9 Integrated Circuits · Streetman §9.5</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="9-1 CMOS Inverter Cross-Section & VTC">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s91-vin">Input V_in</label>
                <input id="s91-vin" class="ctrl-slider" type="range" min="0" max="1.8" step="0.05" value="${state.cmosVin}" data-bind="cmosVin" />
                <span class="ctrl-value">${Number(state.cmosVin).toFixed(2)} V</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">CMOS Dynamic Switching Power &amp; Delay</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f"></div>
                <span class="eq-tag">P_static ≈ 0 (이상적)</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\tau_p \\propto \\frac{C_L V_{DD}}{I_{D,\\text{sat}}}"></div>
                <span class="eq-tag">Full Rail-to-Rail Swing</span>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Output V_out</span><span class="metric-v" style="color:var(--color-positive)">${metrics.vout}</span></div>
              <div class="metric-chip"><span class="metric-k">pMOS</span><span class="metric-v" style="color:var(--color-hole)">${metrics.pmos}</span></div>
              <div class="metric-chip"><span class="metric-k">nMOS</span><span class="metric-v" style="color:var(--color-electron)">${metrics.nmos}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>상보적 구조 (Complementary):</strong> pMOS(Pull-up to V_DD)와 nMOS(Pull-down to GND)가 Gate(<span class="term-f">V_in</span>)와 Drain(<span class="term-e">V_out</span>)을 공유한다.</li>
              <li class="bullet-item accent-pos"><strong>초저 정적 전력:</strong> 논리 0 또는 1 유지 시 둘 중 하나가 반드시 꺼져(OFF) V_DD→GND 관통 전류가 흐르지 않으므로 초고집적 CPU/GPU 구현이 가능하다.</li>
              <li class="bullet-item accent-fermi"><strong>가파른 VTC &amp; 노이즈 마진:</strong> 천이점(<span class="math" data-tex="V_{DD}/2"></span>)에서 두 소자가 모두 Saturation으로 동작해 큰 이득과 넓은 <strong>Noise Margin</strong>, 완전한 Rail-to-Rail 출력을 얻는다.</li>
              <li class="bullet-item accent-hole"><strong>동적 전력 지배:</strong> 스위칭할 때 부하 커패시터 C_L 충·방전 전력 <span class="math" data-tex="C_L V_{DD}^2 f"></span>가 주된 발열 원인이므로 <span class="math" data-tex="V_{DD}"></span>를 낮추는 것이 핵심이다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '슬라이더를 0V → 0.9V → 1.8V로 옮겨 보세요. 0V와 1.8V에서는 빨간 점선 전류 $I_{DD}$가 바닥(0)이고, 딱 스위칭되는 순간(0.9V)에만 전기가 쓰입니다. 이것이 전 세계 모든 디지털 칩이 CMOS인 이유입니다!',
      pitfalls: [
        '<strong>왜 CMOS에서 pMOS 폭(W_p)을 nMOS(W_n)보다 약 2배 넓게 그리나요?</strong> → Ch. 3에서 배웠듯 정공 이동도 μ_p가 전자 이동도 μ_n의 절반 이하이기 때문에, 상승/하강 속도와 VTC 대칭을 맞추려고 W_p ≈ 2~2.5 W_n으로 설계합니다.',
      ],
      qa: [
        { q: 'Q. CPU 동작 전압 V_DD를 1.2V에서 0.9V로 25% 낮추면 동적 소비전력 P_dyn은 얼마나 줄어드나요?', a: 'P_dyn ∝ V_DD² 이므로 (0.75)² = 0.5625, 즉 약 44%나 전력 소모가 줄어듭니다!' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 9-2: Memory Architectures (6T SRAM, 1T1C DRAM, NAND Flash)
     ======================================================================== */
  function buildSlide92SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const flashState = state.flashMode; // 'erased' | 'programmed'
    const isProg = flashState === 'programmed';

    let svg = standardDefs('s92');

    // === CARD 1: 6T SRAM (x=10..216, y=10..274) ===
    svg += el('rect', { x: 10, y: 10, width: 206, height: 264, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += badge(113, 30, '1. 6T SRAM (CPU 캐시)', 'var(--color-electron-soft)', 'var(--color-electron)', { w: 176, h: 20, fontSize: 10 });

    // Cross-coupled inverter latch diagram
    svg += el('polygon', { points: '78,86 122,104 78,122', fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.8 });
    svg += el('circle', { cx: 126, cy: 104, r: 4, fill: 'var(--color-bg-svg)', stroke: 'var(--color-electron)', 'stroke-width': 1.8 });
    svg += el('polygon', { points: '148,144 104,162 148,180', fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.8 });
    svg += el('circle', { cx: 100, cy: 162, r: 4, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 1.8 });
    // Feedback loop wires
    svg += el('path', { d: 'M130,104 L164,104 L164,162 L148,162', fill: 'none', stroke: 'var(--color-text-sub)', 'stroke-width': 1.6 });
    svg += el('path', { d: 'M96,162 L62,162 L62,104 L78,104', fill: 'none', stroke: 'var(--color-text-sub)', 'stroke-width': 1.6 });
    // Access transistors to BL / BLb
    svg += el('line', { x1: 28, y1: 134, x2: 62, y2: 134, stroke: 'var(--color-fermi)', 'stroke-width': 1.8 });
    svg += el('line', { x1: 164, y1: 134, x2: 198, y2: 134, stroke: 'var(--color-fermi)', 'stroke-width': 1.8 });
    svg += text(34, 126, 'BL', { fill: 'var(--color-fermi)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(180, 126, 'BL̄', { fill: 'var(--color-fermi)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(62, 92, 'Q', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(164, 92, 'Q̄', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });

    svg += text(113, 212, '교차 인버터 2개 + 접근 TR 2개', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(113, 232, '• 초고속 (Refresh 불필요)', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.6, 'font-weight': 700 });
    svg += text(113, 252, '• 6 TR → 셀 면적 큼 · 휘발성', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.4 });

    // === CARD 2: 1T1C DRAM (x=226..434, y=10..274) ===
    svg += el('rect', { x: 226, y: 10, width: 208, height: 264, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += badge(330, 30, '2. 1T1C DRAM (메인 메모리)', 'var(--color-fermi-soft)', 'var(--color-fermi)', { w: 182, h: 20, fontSize: 10 });

    // Bitline -> Access nMOS (Wordline gate) -> Storage Capacitor -> GND
    svg += el('line', { x1: 256, y1: 118, x2: 298, y2: 118, stroke: 'var(--color-electron)', 'stroke-width': 2.2 });
    svg += text(254, 108, 'Bitline', { fill: 'var(--color-electron)', 'font-size': 9.5, 'font-weight': 800 });
    // Simple transistor symbol
    svg += el('line', { x1: 298, y1: 118, x2: 298, y2: 102, stroke: 'var(--color-text)', 'stroke-width': 2 });
    svg += el('line', { x1: 334, y1: 118, x2: 334, y2: 102, stroke: 'var(--color-text)', 'stroke-width': 2 });
    svg += el('line', { x1: 292, y1: 102, x2: 340, y2: 102, stroke: 'var(--color-text)', 'stroke-width': 2.2 });
    svg += el('line', { x1: 294, y1: 94, x2: 338, y2: 94, stroke: 'var(--color-oxide)', 'stroke-width': 2 });
    svg += el('line', { x1: 316, y1: 94, x2: 316, y2: 68, stroke: 'var(--color-fermi)', 'stroke-width': 2 });
    svg += text(316, 62, 'Wordline (WL)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.6, 'font-weight': 800 });
    // Capacitor
    svg += el('line', { x1: 334, y1: 118, x2: 374, y2: 118, stroke: 'var(--color-text)', 'stroke-width': 2 });
    svg += el('line', { x1: 374, y1: 118, x2: 374, y2: 142, stroke: 'var(--color-text)', 'stroke-width': 2 });
    svg += el('line', { x1: 354, y1: 142, x2: 394, y2: 142, stroke: 'var(--color-hole)', 'stroke-width': 2.8 });
    svg += el('line', { x1: 354, y1: 152, x2: 394, y2: 152, stroke: 'var(--color-hole)', 'stroke-width': 2.8 });
    svg += el('line', { x1: 374, y1: 152, x2: 374, y2: 174, stroke: 'var(--color-text)', 'stroke-width': 2 });
    svg += el('line', { x1: 362, y1: 174, x2: 386, y2: 174, stroke: 'var(--color-axis)', 'stroke-width': 2 });
    svg += text(374, 190, 'C_s (전하 저장)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.6, 'font-weight': 800 });

    svg += text(330, 212, 'TR 1개 + 초고종횡비 커패시터 1개', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(330, 232, '• 초고집적 · 저비용 메인 메모리', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.6, 'font-weight': 700 });
    svg += text(330, 252, '• 누설 전류 → 주기적 Refresh 필수', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.4, 'font-weight': 700 });

    // === CARD 3: NAND Flash Cell (x=444..650, y=10..274) ===
    svg += el('rect', { x: 444, y: 10, width: 206, height: 264, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--color-positive)', 'stroke-width': 1.5 });
    svg += badge(547, 30, '3. NAND Flash (비휘발성)', 'var(--color-positive-soft)', 'var(--color-positive)', { w: 178, h: 20, fontSize: 10 });

    // Stacked Gate: Control Gate / Blocking Oxide / Charge Trap (Floating Gate) / Tunnel Oxide / Channel
    svg += el('rect', { x: 484, y: 58, width: 126, height: 22, rx: 2, fill: 'var(--color-metal-soft)', stroke: 'var(--color-metal)', 'stroke-width': 1.5 });
    svg += text(547, 73, 'Control Gate (V_CG)', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.5, 'font-weight': 800 });
    svg += el('rect', { x: 484, y: 80, width: 126, height: 12, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1 });
    svg += el('rect', { x: 484, y: 92, width: 126, height: 28, rx: 3, fill: isProg ? 'var(--color-electron-soft)' : 'var(--color-bg-svg)', stroke: isProg ? 'var(--color-electron)' : 'var(--color-fermi)', 'stroke-width': 2 });
    svg += text(547, 109, isProg ? 'e⁻ e⁻ e⁻ (전하 포획)' : 'Charge Trap / FG (비어있음)', { 'text-anchor': 'middle', fill: isProg ? 'var(--color-electron)' : 'var(--color-text-sub)', 'font-size': 9.1, 'font-weight': 800 });
    svg += el('rect', { x: 484, y: 120, width: 126, height: 12, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1 });
    svg += text(547, 129, 'Tunnel Oxide', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 8.2, 'font-weight': 700 });
    svg += el('rect', { x: 462, y: 132, width: 170, height: 42, rx: 3, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.3 });
    svg += el('rect', { x: 462, y: 132, width: 32, height: 22, fill: 'var(--color-electron)', opacity: 0.8 });
    svg += el('rect', { x: 600, y: 132, width: 32, height: 22, fill: 'var(--color-electron)', opacity: 0.8 });
    svg += text(547, 162, 'Si Channel', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.5, 'font-weight': 700 });

    // FN Tunneling arrow
    if (isProg) {
      svg += el('line', { x1: 547, y1: 146, x2: 547, y2: 118, stroke: 'var(--color-electron)', 'stroke-width': 2.2, 'marker-end': 'url(#s92-arr-e)' });
    } else {
      svg += el('line', { x1: 547, y1: 114, x2: 547, y2: 142, stroke: 'var(--color-hole)', 'stroke-width': 2.2, 'marker-end': 'url(#s92-arr-h)' });
    }
    svg += text(547, 200, isProg ? 'Program ("0"): 전자 주입 → V_T ↑' : 'Erase ("1"): 전자 방출 → V_T ↓', { 'text-anchor': 'middle', fill: isProg ? 'var(--color-electron)' : 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(547, 224, '• 전원 꺼도 전하 유지 (10년+)', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.5, 'font-weight': 700 });
    svg += text(547, 248, '• 3D V-NAND (200~300단 적층)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.4, 'font-weight': 700 });

    // === BOTTOM FULL-WIDTH PANEL: Flash V_T Shift Readout Curve (y=286..428) ===
    svg += el('rect', { x: 10, y: 286, width: 640, height: 142, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 306, '(b) NAND Flash 데이터 판별 원리: Charge Trapping에 의한 Threshold Voltage (V_T) 이동', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const fxL = 62;
    const fxR = 408;
    const fyT = 324;
    const fyB = 404;
    const mapVX = scaleLinear([0, 6], [fxL, fxR]);
    const mapIY = scaleLinear([0, 1], [fyB, fyT]);
    svg += el('line', { x1: fxL, y1: fyB, x2: fxR + 6, y2: fyB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s92-arr-axis)' });
    svg += el('line', { x1: fxL, y1: fyB, x2: fxL, y2: fyT - 6, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s92-arr-axis)' });
    svg += text(fxR, fyB + 15, 'Control Gate V_CG', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.4, 'font-weight': 700 });
    svg += text(fxL - 6, fyT + 4, 'I_D', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.8, 'font-weight': 800 });

    const makeFlashCurve = (vt) => {
      const pts = [];
      for (let i = 0; i <= 50; i++) {
        const v = (6 * i) / 50;
        const val = v <= vt ? 0 : Math.min(1, Math.pow((v - vt) / 1.8, 1.5));
        pts.push([mapVX(v), mapIY(val)]);
      }
      return polylinePath(pts);
    };
    svg += el('path', { d: makeFlashCurve(1.2), fill: 'none', stroke: 'var(--color-positive)', 'stroke-width': isProg ? 1.6 : 2.8, opacity: isProg ? 0.55 : 1 });
    svg += el('path', { d: makeFlashCurve(3.8), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': isProg ? 2.8 : 1.6, opacity: isProg ? 1 : 0.55 });

    // Read voltage V_read line in between!
    const xRead = mapVX(2.8);
    svg += el('line', { x1: xRead.toFixed(1), y1: fyT, x2: xRead.toFixed(1), y2: fyB, stroke: 'var(--color-fermi)', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
    svg += text(xRead, fyB + 15, 'V_read', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.6, 'font-weight': 800 });
    svg += text(mapVX(1.6), fyT + 14, 'Erased ("1")', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.6, 'font-weight': 800 });
    svg += text(mapVX(4.7), fyT + 14, 'Programmed ("0")', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.6, 'font-weight': 800 });

    // Summary box on right of bottom panel
    svg += el('rect', { x: 432, y: 320, width: 204, height: 94, rx: 7, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(534, 342, 'V_read 인가 시 읽기 결과:', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    svg += text(534, 366, isProg ? '상태 "0" (Programmed):' : '상태 "1" (Erased):', { 'text-anchor': 'middle', fill: isProg ? 'var(--color-electron)' : 'var(--color-positive)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(534, 386, isProg ? 'V_T > V_read → 채널 OFF (I_D = 0)' : 'V_T < V_read → 채널 ON (I_D 흐름)', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.6, 'font-weight': 700 });
    svg += text(534, 405, 'ΔV_T = -Q_FG / C_CG (MLC/TLC 확장)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Memory Architectures: 6T SRAM, 1T1C DRAM, and NAND Flash VT Shift">${svg}</svg>`;
  }

  SSD.slides['9-2'] = {
    id: '9-2',
    chapter: 'Ch. 9 Integrated Circuits',
    shortCode: '9-2',
    title: 'Memory Architectures: SRAM, DRAM & Flash',
    subtitle: '6T Latch · 1T1C Capacitor · Charge-Trap NAND Flash',
    defaultState: { flashMode: 'programmed' },
    render(state) {
      const svg = buildSlide92SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">9-2</span>
            <h1 class="slide-title">Memory: 6T SRAM, 1T1C DRAM &amp; NAND Flash</h1>
          </div>
          <span class="slide-subtitle">Ch. 9 Integrated Circuits · Streetman §9.6</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="9-2 SRAM, DRAM & NAND Flash Comparison">${svg}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">NAND Flash 셀 상태</span>
              <div class="seg-group" role="group" aria-label="Flash Cell State">
                <button type="button" class="seg-btn ${state.flashMode === 'erased' ? 'active' : ''}" data-set="flashMode:erased">Erase ("1", V_T↓)</button>
                <button type="button" class="seg-btn ${state.flashMode === 'programmed' ? 'active' : ''}" data-set="flashMode:programmed">Program ("0", V_T↑)</button>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Flash V_T Shift &amp; Memory Hierarchy</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\Delta V_T = -\\frac{Q_{\\text{stored}}}{C_{\\text{CG}}}"></div>
                <span class="eq-tag">전자(-) 주입 → V_T 상승</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\text{속도: SRAM} > \\text{DRAM} > \\text{Flash}"></div>
                <span class="eq-tag">집적도는 역순</span>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">6T SRAM</span><span class="metric-v" style="color:var(--color-electron)">L1/L2 캐시</span></div>
              <div class="metric-chip"><span class="metric-k">1T1C DRAM</span><span class="metric-v" style="color:var(--color-fermi)">메인 RAM/HBM</span></div>
              <div class="metric-chip"><span class="metric-k">3D NAND</span><span class="metric-v" style="color:var(--color-positive)">SSD (비휘발성)</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>6T SRAM:</strong> 2개의 CMOS 인버터를 맞물려(Latch) 전원이 켜진 동안 데이터를 초고속 유지하나, 6개 TR이 필요해 면적이 크다.</li>
              <li class="bullet-item accent-fermi"><strong>1T1C DRAM:</strong> Access TR 1개와 커패시터 1개로 초고집적을 달성하지만, 접합 누설로 전하가 빠지므로 수십 ms마다 <strong>Refresh</strong>가 필요하다.</li>
              <li class="bullet-item accent-pos"><strong>NAND Flash (비휘발성):</strong> 얇은 Tunnel Oxide를 통해 <strong>Fowler-Nordheim Tunneling</strong>으로 전자를 가두어 MOSFET의 <span class="term-e">V_T를 이동</span>시켜 0/1을 영구 저장한다.</li>
              <li class="bullet-item accent-hole"><strong>3D V-NAND 확장:</strong> 전하량을 8~16단계(TLC/QLC)로 세분화하고 수직으로 200~300단 이상 쌓아 테라바이트 SSD를 구현한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '박하민 교수님이 삼성전자에서 연구·개발하신 3D V-NAND Flash의 핵심 원리가 바로 이 한 장입니다! 전자를 게이트 속 트랩층에 가두면(Program) 음전하 반발력 때문에 채널을 켜기 어려워져 $V_T$가 오른쪽으로 이동합니다.',
      pitfalls: [
        '<strong>"Flash 메모리는 왜 쓰기/지우기 수명(Endurance)에 한계가 있나요?"</strong> → 높은 전압으로 Tunnel Oxide를 수천~수만 번 뚫고 전자를 통과시키면 산화막 내부에 결함이 쌓여 전하 보존력(Retention)이 떨어지기 때문입니다.',
      ],
      qa: [
        { q: 'Q. 컴퓨터가 SRAM 하나로만 메모리를 다 만들지 않고 SRAM + DRAM + SSD 계층을 쓰는 이유는?', a: '속도(SRAM)와 면적·가격(DRAM)·비휘발성(NAND Flash) 사이에 근본적인 물리적 Trade-off가 존재하기 때문입니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 10-1: 2D-1D-0D Density of States (DOS) & Emerging Nanoelectronics
     ======================================================================== */
  function buildSlide101SVG() {
    const { el, text, badge, standardDefs, polylinePath, areaPath, scaleLinear } = SSD.svg;
    let svg = standardDefs('s101');

    // === TOP: 4 Quantitative DOS Panels (3D Bulk, 2D Well, 1D Wire, 0D Dot) ===
    const cards = [
      { x: 10, title: '3D Bulk', sub: 'g(E) ∝ √E', color: 'var(--color-structure)', soft: 'var(--color-structure-soft)', kind: '3d' },
      { x: 172, title: '2D Quantum Well', sub: '계단 함수 (Step)', color: 'var(--color-electron)', soft: 'var(--color-electron-soft)', kind: '2d' },
      { x: 334, title: '1D Nanowire', sub: '∝ 1/√(E-E_n)', color: 'var(--color-fermi)', soft: 'var(--color-fermi-soft)', kind: '1d' },
      { x: 496, title: '0D Quantum Dot', sub: 'δ(E-E_n) 이산', color: 'var(--color-hole)', soft: 'var(--color-hole-soft)', kind: '0d' },
    ];

    cards.forEach((c) => {
      svg += el('rect', { x: c.x, y: 10, width: 154, height: 248, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
      svg += badge(c.x + 77, 29, c.title, c.soft, c.color, { w: 132, h: 19, fontSize: 10 });

      const axL = c.x + 24;
      const axR = c.x + 142;
      const ayT = 56;
      const ayB = 210;
      const mapX = scaleLinear([0, 3.4], [axL, axR]);
      const mapY = scaleLinear([0, 1.15], [ayB, ayT]);

      svg += el('line', { x1: axL, y1: ayB, x2: axR + 4, y2: ayB, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'marker-end': 'url(#s101-arr-axis)' });
      svg += el('line', { x1: axL, y1: ayB, x2: axL, y2: ayT - 6, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'marker-end': 'url(#s101-arr-axis)' });
      svg += text(axR, ayB + 14, 'E', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.5, 'font-weight': 800 });
      svg += text(axL + 4, ayT - 2, 'g(E)', { fill: 'var(--color-axis)', 'font-size': 9, 'font-weight': 700 });

      if (c.kind === '3d') {
        const pts = [];
        for (let i = 0; i <= 50; i++) {
          const e = (3.3 * i) / 50;
          pts.push([mapX(e), mapY(0.55 * Math.sqrt(e))]);
        }
        svg += el('path', { d: areaPath(pts, ayB), fill: c.soft, stroke: 'none' });
        svg += el('path', { d: polylinePath(pts), fill: 'none', stroke: c.color, 'stroke-width': 2.4 });
      } else if (c.kind === '2d') {
        // Exact staircase steps at E = 0.5, 1.5, 2.5
        const pts = [
          [mapX(0.5), mapY(0)],
          [mapX(0.5), mapY(0.32)],
          [mapX(1.5), mapY(0.32)],
          [mapX(1.5), mapY(0.64)],
          [mapX(2.5), mapY(0.64)],
          [mapX(2.5), mapY(0.96)],
          [mapX(3.3), mapY(0.96)],
        ];
        svg += el('path', { d: areaPath(pts, ayB), fill: c.soft, stroke: 'none' });
        svg += el('path', { d: polylinePath(pts), fill: 'none', stroke: c.color, 'stroke-width': 2.4 });
      } else if (c.kind === '1d') {
        // Exact sum of 1/sqrt(E - En) van Hove singularities at En = 0.5, 1.5, 2.5
        const subbands = [0.5, 1.5, 2.5];
        const pts = [];
        for (let i = 0; i <= 120; i++) {
          const e = 0.51 + (2.79 * i) / 120;
          let sum = 0;
          subbands.forEach((en) => {
            if (e > en) sum += 0.16 / Math.sqrt(Math.max(0.025, e - en));
          });
          pts.push([mapX(e), mapY(Math.min(1.08, sum))]);
        }
        svg += el('path', { d: polylinePath(pts), fill: 'none', stroke: c.color, 'stroke-width': 2.3 });
      } else {
        // 0D Delta spikes at E1, E2, E3 (artificial atom!)
        [0.7, 1.6, 2.6].forEach((en, idx) => {
          const sx = mapX(en);
          svg += el('line', { x1: sx.toFixed(1), y1: ayB, x2: sx.toFixed(1), y2: mapY(0.95).toFixed(1), stroke: c.color, 'stroke-width': 2.6, 'marker-end': 'url(#s101-arr-h)' });
          svg += text(sx, ayB + 13, `E_${idx + 1}`, { 'text-anchor': 'middle', fill: c.color, 'font-size': 8.8, 'font-weight': 800 });
        });
      }
      svg += text(c.x + 77, 246, c.sub, { 'text-anchor': 'middle', fill: c.color, 'font-size': 10, 'font-weight': 800 });
    });

    // === BOTTOM PANEL: High-Freq, Power & Emerging Nanoelectronics Roadmap ===
    svg += el('rect', { x: 10, y: 270, width: 640, height: 158, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 290, '(b) 차세대 반도체 3대 프런티어: 고주파 · 전력 · 나노/AI 소자', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const frontiers = [
      {
        x: 24,
        title: '고주파 RF (HEMT)',
        color: 'var(--color-electron)',
        bg: 'var(--color-electron-soft)',
        l1: 'AlGaAs/GaAs, AlGaN/GaN',
        l2: '2DEG (2D 전자 가스) 형성',
        l3: '불순물 산란 ↓ → 5G/6G 통신',
      },
      {
        x: 234,
        title: '전력 반도체 (WBG)',
        color: 'var(--color-fermi)',
        bg: 'var(--color-fermi-soft)',
        l1: 'SiC (3.3eV), GaN (3.4eV)',
        l2: '항복전압 10× · 고온 동작',
        l3: '전기차 인버터 · 고속 충전기',
      },
      {
        x: 444,
        title: 'Emerging Nano / AI',
        color: 'var(--color-positive)',
        bg: 'var(--color-positive-soft)',
        l1: '2D 소재 (MoS₂) · TFET (SS<60)',
        l2: 'FeFET / RRAM (In-Memory)',
        l3: '저전력 AI 뉴로모픽 컴퓨팅',
      },
    ];
    frontiers.forEach((f) => {
      svg += el('rect', { x: f.x, y: 304, width: 194, height: 110, rx: 8, fill: f.bg, stroke: f.color, 'stroke-width': 1.4 });
      svg += text(f.x + 97, 326, f.title, { 'text-anchor': 'middle', fill: f.color, 'font-size': 10.8, 'font-weight': 800 });
      svg += text(f.x + 97, 352, f.l1, { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.6, 'font-weight': 700 });
      svg += text(f.x + 97, 374, f.l2, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5 });
      svg += text(f.x + 97, 396, f.l3, { 'text-anchor': 'middle', fill: f.color, 'font-size': 9.5, 'font-weight': 700 });
    });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="3D, 2D, 1D, 0D Density of States and Emerging Nanoelectronics">${svg}</svg>`;
  }

  SSD.slides['10-1'] = {
    id: '10-1',
    chapter: 'Ch. 10 High-Freq, Power & Nano',
    shortCode: '10-1',
    title: '2D–1D–0D DOS & Emerging Nanoelectronics',
    subtitle: 'Quantum Confinement · HEMT · SiC/GaN Power · Beyond-CMOS',
    render() {
      const svg = buildSlide101SVG();
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">10-1</span>
            <h1 class="slide-title">2D–1D–0D DOS &amp; Emerging Nanoelectronics</h1>
          </div>
          <span class="slide-subtitle">Ch. 10 Advanced Devices · Streetman Ch. 10</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="10-1 3D-2D-1D-0D Density of States & Nanoelectronics">${svg}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">자유 차원 축소(3D → 0D)에 따른 상태밀도 g(E) 집중화</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Dimensional Density of States Scaling</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="g_{3D} \\propto E^{1/2}, \\quad g_{2D} = \\text{const (Step)}"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="g_{1D} \\propto (E-E_n)^{-1/2}, \\quad g_{0D} \\propto \\delta(E-E_n)"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">High-Freq</span><span class="metric-v" style="color:var(--color-electron)">GaN HEMT</span></div>
              <div class="metric-chip"><span class="metric-k">EV Power</span><span class="metric-v" style="color:var(--color-fermi)">SiC / GaN</span></div>
              <div class="metric-chip"><span class="metric-k">Beyond-Si</span><span class="metric-v" style="color:var(--color-positive)">2D / TFET / AI</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>차원 축소와 DOS 집중:</strong> 전자를 나노 스케일로 가두면(3D→2D→1D→0D) 에너지 상태밀도가 특정 준위에 뾰족하게 집중되어 <strong>양자점 디스플레이(QLED)</strong>와 고효율 레이저에 쓰인다.</li>
              <li class="bullet-item accent-fermi"><strong>고주파 HEMT (2DEG):</strong> 이종접합 계면에 도핑 없는 <strong>2차원 전자 가스(2DEG)</strong> 채널을 형성해 불순물 산란 없이 초고속 동작한다.</li>
              <li class="bullet-item accent-hole"><strong>Wide-Bandgap 전력소자:</strong> SiC(3.3 eV)·GaN(3.4 eV)은 큰 Bandgap 덕분에 임계 항복 전기장이 Si의 ~10배여서 전기차·고효율 전력 변환을 주도한다.</li>
              <li class="bullet-item accent-pos"><strong>Beyond-CMOS &amp; AI:</strong> 60 mV/dec 한계를 깨는 <strong>TFET(Tunnel FET)</strong>, 원자층 2D 반도체(<span class="math" data-tex="\\text{MoS}_2"></span>), 메모리 연산 융합 소자(RRAM/FeFET)로 확장 중이다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '마지막 슬라이드입니다! Ch. 2에서 배운 1D Potential Well 양자화가 결국 2D 우물(HEMT/LED), 1D 나노와이어(GAA), 0D 양자점(QLED TV)으로 이어지며, 물리전자 전 챕터가 하나의 지도로 완성됩니다.',
      pitfalls: [
        '<strong>복습 마무리 체크:</strong> 이제 Cover 로드맵으로 돌아가 "Material → Transport → Junction → Transistor → IC/Nano" 5단계 흐름을 말로 3분 안에 직접 설명해 보면 복습 효과가 극대화됩니다!',
      ],
      qa: [
        { q: 'Q. 왜 Bandgap이 넓은 SiC, GaN이 전기차용 고전압 전력 반도체에 유리할까요?', a: 'Bandgap이 크면 Avalanche 항복이 일어나기 위한 임계 전기장(ℰ_crit)이 훨씬 크고, 고온에서도 Intrinsic 농도 nᵢ가 낮게 유지되어 고전압·고온 환경에서 안정적으로 동작하기 때문입니다.' },
      ],
    },
  };
})(window);
