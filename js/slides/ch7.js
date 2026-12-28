/* ==========================================================================
   Chapter 7: Bipolar Junction Transistors (3 Slides)
   Aligned with Streetman 7th Ed. & Prof. Hamin Park Weeks 11–12
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  /* ========================================================================
     SLIDE 7-1: NPN BJT Structure, Operating Modes & Active-Mode Minority Profile
     ======================================================================== */
  function buildSlide71SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, areaPath } = SSD.svg;
    const wbRel = state.wbWidth; // 0.35 (very thin) to 1.0 (wide)
    const wbPx = Math.round(48 + wbRel * 74); // 74..122 px

    let svg = standardDefs('s71');

    // === TOP PANEL: NPN Cross-Section (Left) + 4-Mode Bias Table (Right) ===
    svg += el('rect', { x: 10, y: 10, width: 356, height: 174, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 29, '(a) NPN BJT Structure (Forward Active Mode)', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const exL = 32;
    const bxL = 136;
    const bxR = bxL + wbPx;
    const cxR = 348;
    const yS = 54;
    const hS = 84;

    // E (n++), B (p), C (n)
    svg += el('rect', { x: exL, y: yS, width: bxL - exL, height: hS, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.6 });
    svg += el('rect', { x: bxL, y: yS, width: wbPx, height: hS, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.6 });
    svg += el('rect', { x: bxR, y: yS, width: cxR - bxR, height: hS, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.4, opacity: 0.75 });

    // Depletion strips (EB narrow, CB wide!)
    svg += el('rect', { x: bxL - 4, y: yS, width: 10, height: hS, fill: 'var(--color-depletion)', stroke: 'var(--color-depletion-stroke)', 'stroke-width': 0.9 });
    svg += el('rect', { x: bxR - 8, y: yS, width: 26, height: hS, fill: 'var(--color-depletion)', stroke: 'var(--color-depletion-stroke)', 'stroke-width': 0.9 });

    svg += text((exL + bxL) / 2, 92, 'Emitter (n⁺⁺)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text((exL + bxL) / 2, 110, '고농도 주입', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    svg += text((bxL + bxR) / 2, 92, 'Base (p)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += text((bxL + bxR) / 2, 110, 'W_B ≪ L_n', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.2, 'font-weight': 800 });
    svg += text((bxR + cxR) / 2, 92, 'Collector (n)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text((bxR + cxR) / 2, 110, '저농도 수집', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });

    // Electron injection arrow E -> B -> C
    svg += el('line', { x1: 96, y1: 126, x2: bxR + 36, y2: 126, stroke: 'var(--color-positive)', 'stroke-width': 2.4, 'marker-end': 'url(#s71-arr-pos)' });
    svg += text(bxL, 158, 'E-B: Forward', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.6, 'font-weight': 800 });
    svg += text(bxR + 4, 158, 'C-B: Reverse', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.6, 'font-weight': 800 });
    svg += text(188, 176, '도핑 크기: N_E ≫ N_B > N_C', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });

    // Top-Right: 4 Operating Modes Table (Prof. Park Week 12!)
    svg += el('rect', { x: 376, y: 10, width: 274, height: 174, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(388, 29, '(b) BJT 4 Operating Modes', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });
    const rows = [
      { mode: 'Mode', eb: 'E-B Jct', cb: 'C-B Jct', head: true },
      { mode: 'Forward Active ★', eb: 'Forward', cb: 'Reverse', hi: true },
      { mode: 'Saturation (ON)', eb: 'Forward', cb: 'Forward' },
      { mode: 'Cutoff (OFF)', eb: 'Reverse', cb: 'Reverse' },
      { mode: 'Reverse Active', eb: 'Reverse', cb: 'Forward' },
    ];
    rows.forEach((r, idx) => {
      const ry = 42 + idx * 27;
      if (r.hi) {
        svg += el('rect', { x: 384, y: ry, width: 258, height: 24, rx: 5, fill: 'var(--color-positive-soft)', stroke: 'var(--color-positive)', 'stroke-width': 1.1 });
      }
      const fg = r.head ? 'var(--color-text-sub)' : r.hi ? 'var(--color-positive)' : 'var(--color-text)';
      svg += text(392, ry + 16, r.mode, { fill: fg, 'font-size': r.head ? 9.6 : 10, 'font-weight': r.head || r.hi ? 800 : 600 });
      svg += text(534, ry + 16, r.eb, { 'text-anchor': 'middle', fill: r.eb === 'Forward' ? 'var(--color-electron)' : r.head ? 'var(--color-text-sub)' : 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 700 });
      svg += text(608, ry + 16, r.cb, { 'text-anchor': 'middle', fill: r.cb === 'Forward' ? 'var(--color-electron)' : r.head ? 'var(--color-text-sub)' : 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 700 });
    });

    // === BOTTOM FULL-WIDTH PANEL: Active-Mode Minority Carrier Profile ===
    svg += el('rect', { x: 10, y: 196, width: 640, height: 232, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 216, '(c) Forward Active-Mode Minority Carrier Distribution (Δn_B(x) in Base)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const pxL = 52;
    const pEB = 232;
    const pCB = pEB + Math.round(wbPx * 1.45);
    const pxR = 626;
    const pyB = 382;
    const pyPeak = 248;

    // Region dividers
    svg += el('rect', { x: pEB, y: 230, width: pCB - pEB, height: pyB - 230, fill: 'var(--color-hole-soft)', opacity: 0.35 });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 6, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s71-arr-axis)' });
    svg += el('line', { x1: pEB, y1: 230, x2: pEB, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
    svg += el('line', { x1: pCB, y1: 230, x2: pCB, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });

    // Emitter minority holes p_E(x) (small because N_E >> N_B!)
    const ePts = [];
    for (let i = 0; i <= 30; i++) {
      const u = i / 30;
      const px = pxL + u * (pEB - pxL);
      const val = 0.16 * Math.exp(-(1 - u) * 3.8);
      ePts.push([px, pyB - val * (pyB - pyPeak)]);
    }
    svg += el('path', { d: polylinePath(ePts), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.2 });
    svg += text(154, 354, '소수 정공 Δp_E (매우 작음)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });

    // Base minority electrons n_B(x): exact sinh((WB - x)/Ln) / sinh(WB/Ln) -> almost linear when WB << Ln!
    const ratio = wbRel * 0.9; // W_B / L_n
    const bPts = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const val = Math.sinh(ratio * (1 - u)) / Math.sinh(ratio);
      bPts.push([pEB + u * (pCB - pEB), pyB - val * (pyB - pyPeak)]);
    }
    svg += el('path', { d: areaPath(bPts, pyB), fill: 'var(--color-electron-soft)', stroke: 'none' });
    svg += el('path', { d: polylinePath(bPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.8 });

    // Collector extraction: n_C = 0 at CB reverse junction
    svg += el('line', { x1: pCB, y1: pyB - 2, x2: pxR, y2: pyB - 2, stroke: 'var(--color-electron)', 'stroke-width': 2, 'stroke-dasharray': '4 2' });
    svg += text((pCB + pxR) / 2, 342, 'C-B 역방향 전기장이 전자를', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text((pCB + pxR) / 2, 360, '즉시 쓸어감 → Δn_B(W_B) ≈ 0', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 700 });

    // Peak & slope annotations
    svg += el('circle', { cx: pEB, cy: pyPeak, r: 4.5, fill: 'var(--color-fermi)' });
    svg += text(pEB - 8, pyPeak + 4, 'n_B0·e^(qV_BE/kT)', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text((pEB + pCB) / 2, 260, '기울기 ∝ I_C!', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });

    svg += text(pEB, pyB + 15, '0 (E-B)', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 9.6, 'font-weight': 700 });
    svg += text(pCB, pyB + 15, 'W_B (C-B)', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 9.6, 'font-weight': 700 });
    svg += text(330, 416, 'Base 폭 W_B가 얇을수록 농도 기울기(|dn/dx|)가 가팔라져 I_C와 이득 β가 급증!', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });

    const relGain = Math.round(115 / (wbRel * wbRel + 0.15));
    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="NPN BJT Structure, Operating Modes Table, and Active-Mode Minority Carrier Profile">${svg}</svg>`,
      metrics: { wb: `${(wbRel * 1.0).toFixed(2)} μm`, slope: `${(1 / wbRel).toFixed(1)}×`, beta: `≈ ${relGain}` },
    };
  }

  SSD.slides['7-1'] = {
    id: '7-1',
    chapter: 'Ch. 7 Bipolar Junction Transistors',
    shortCode: '7-1',
    title: 'NPN Structure & Active-Mode Minority Profile',
    subtitle: '4 Operating Modes · Narrow Base Diffusion · 박하민 11–12주차',
    defaultState: { wbWidth: 0.45 },
    render(state) {
      const { svg, metrics } = buildSlide71SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">7-1</span>
            <h1 class="slide-title">NPN BJT 구조 &amp; Active-Mode Minority Profile</h1>
          </div>
          <span class="slide-subtitle">Ch. 7 BJTs · Streetman §7.1–7.3 · 박하민 11–12주차</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="7-1 NPN BJT Structure & Active-Mode Minority Profile">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s71-wb">Base 폭 W_B</label>
                <input id="s71-wb" class="ctrl-slider" type="range" min="0.3" max="1.0" step="0.05" value="${state.wbWidth}" data-bind="wbWidth" />
                <span class="ctrl-value">${metrics.wb}</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Active-Mode Collector Diffusion Current</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\Delta n_B(x) \\approx n_{B0}e^{qV_{BE}/kT}\\!\\left(1 - \\frac{x}{W_B}\\right)"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="I_C \\approx qA\\frac{D_n n_{B0}}{W_B}e^{qV_{BE}/kT} = I_S e^{qV_{BE}/kT}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Base Width W_B</span><span class="metric-v" style="color:var(--color-hole)">${metrics.wb}</span></div>
              <div class="metric-chip"><span class="metric-k">Rel. |dn/dx|</span><span class="metric-v" style="color:var(--color-electron)">${metrics.slope}</span></div>
              <div class="metric-chip"><span class="metric-k">Est. Gain β</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.beta}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>Bipolar 의미:</strong> 전자와 정공 두 종류 캐리어가 모두 동작에 관여하며, 두 PN 접합을 <strong>Base 폭 <span class="math" data-tex="W_B \\ll L_n"></span></strong>으로 맞붙인 소자이다.</li>
              <li class="bullet-item accent-pos"><strong>Forward Active 증폭 모드:</strong> E-B는 <strong>Forward</strong>(전자 대량 주입), C-B는 <strong>Reverse</strong>(도달 전자 즉시 수집)로 바이어스한다.</li>
              <li class="bullet-item accent-fermi"><strong>삼각형 농도 분포:</strong> Base가 매우 얇아(<span class="math" data-tex="W_B \\ll L_n"></span>) 재결합이 거의 없고, 소수 전자 농도가 직선 삼각형으로 떨어지며 그 기울기가 곧 <strong>Collector 전류 I_C</strong>를 결정한다.</li>
              <li class="bullet-item accent-hole"><strong>비대칭 도핑 (<span class="math" data-tex="N_E \\gg N_B"></span>):</strong> Base→Emitter 역주입 정공을 억제해 주입 효율을 극대화한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        'BJT는 "그냥 다이오드 2개를 등 대고 붙인 것"이 아닙니다! 가운데 Base가 확산거리 $L_n$보다 훨씬 얇기 때문에, E-B 순방향으로 넘어온 전자가 재결합할 새도 없이 반대편 C-B 역방향 폭포(전기장)로 99% 이상 빨려 들어가는 것이 핵심입니다.',
      pitfalls: [
        '<strong>"C-B가 역방향(Reverse)인데 왜 거기로 큰 전류 I_C가 흐르나요?"</strong> → 소수 캐리어(p-Base의 전자) 입장에서는 역방향 전기장이 <em>오히려 도와주는 내리막길</em>입니다!',
      ],
      qa: [
        { q: 'Q. BJT를 Emitter와 Collector를 거꾸로 연결(Reverse Active)하면 왜 증폭률 β가 형편없이 작아지나요?', a: 'Emitter는 초고농도(n⁺⁺), Collector는 저농도(n)로 비대칭 설계되어 있어 거꾸로 쓰면 주입 효율 γ가 급격히 떨어지기 때문입니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 7-2: Current Gain (alpha, beta) & Common-Emitter Output I_C - V_CE
     ======================================================================== */
  function buildSlide72SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const beta = Math.round(state.bjtBeta); // 40 to 160
    const alpha = beta / (beta + 1);

    let svg = standardDefs('s72');

    // === LEFT PANEL: Internal Current Components & Gain Flow (x=10..308, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 298, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 29, '(a) Internal Carrier Currents (NPN)', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    // E / B / C blocks
    svg += el('rect', { x: 24, y: 66, width: 78, height: 158, rx: 4, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.5 });
    svg += el('rect', { x: 102, y: 66, width: 88, height: 158, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.5 });
    svg += el('rect', { x: 190, y: 66, width: 104, height: 158, rx: 4, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.4, opacity: 0.78 });
    svg += text(63, 86, 'E (n⁺⁺)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(146, 86, 'B (p)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(242, 86, 'C (n)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });

    // Thick main electron stream I_En -> I_Cn (99%)
    svg += el('line', { x1: 42, y1: 126, x2: 274, y2: 126, stroke: 'var(--color-electron)', 'stroke-width': 5.5, 'marker-end': 'url(#s72-arr-e)' });
    svg += text(158, 114, `주전자 흐름 I_En → I_C (${(alpha * 100).toFixed(1)}%)`, { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });

    // Tiny Base recombination branch (1 - B)
    svg += el('path', { d: 'M146,129 Q146,162 146,246', fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 2, 'stroke-dasharray': '4 2', 'marker-end': 'url(#s72-arr-f)' });
    svg += text(154, 174, '재결합 I_Br', { fill: 'var(--color-fermi)', 'font-size': 9.2, 'font-weight': 800 });

    // Tiny reverse hole injection I_Ep (1 - gamma)
    svg += el('path', { d: 'M126,246 L126,196 L52,196', fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2, 'marker-end': 'url(#s72-arr-h)' });
    svg += text(76, 188, '역주입 I_Ep', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.2, 'font-weight': 800 });
    svg += text(146, 266, 'Base 전류 I_B = I_Br + I_Ep (~1%)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10.2, 'font-weight': 800 });

    // Gain decomposition card
    svg += el('rect', { x: 22, y: 286, width: 274, height: 126, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(159, 308, `α = γ · B = ${alpha.toFixed(4)}   →   β = ${beta}`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 11, 'font-weight': 800 });
    svg += text(34, 334, '• Emitter 주입 효율 γ = I_En / (I_En + I_Ep)', { fill: 'var(--color-text)', 'font-size': 9.6, 'font-weight': 600 });
    svg += text(42, 351, '→ N_E ≫ N_B 로 1에 가깝게 유지', { fill: 'var(--color-electron)', 'font-size': 9.3, 'font-weight': 700 });
    svg += text(34, 374, '• Base 수송 인자 B = I_Cn / I_En', { fill: 'var(--color-text)', 'font-size': 9.6, 'font-weight': 600 });
    svg += text(42, 391, '→ W_B ≪ L_n (얇은 Base)으로 재결합 최소', { fill: 'var(--color-positive)', 'font-size': 9.3, 'font-weight': 700 });

    // === RIGHT PANEL: Common-Emitter Output Characteristics I_C vs V_CE ===
    svg += el('rect', { x: 320, y: 10, width: 330, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(332, 29, '(b) Common-Emitter Output (I_C – V_CE)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const pxL = 372;
    const pxR = 632;
    const pyT = 58;
    const pyB = 368;
    const maxIC = 8.0; // mA
    const mapX = scaleLinear([0, 6.0], [pxL, pxR]);
    const mapY = scaleLinear([0, maxIC], [pyB, pyT]);

    // Saturation & Cutoff shaded zones
    svg += el('rect', { x: pxL, y: pyT, width: (mapX(0.35) - pxL).toFixed(1), height: pyB - pyT, fill: 'var(--color-hole-soft)', opacity: 0.42 });
    svg += el('rect', { x: pxL, y: mapY(0.45).toFixed(1), width: pxR - pxL, height: (pyB - mapY(0.45)).toFixed(1), fill: 'var(--color-structure-soft)', opacity: 0.45 });

    // Gridlines
    [1, 2, 3, 4, 5, 6].forEach((v) => {
      const gx = mapX(v);
      svg += el('line', { x1: gx.toFixed(1), y1: pyT, x2: gx.toFixed(1), y2: pyB, stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(gx, pyB + 14, `${v}V`, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    });
    [2, 4, 6, 8].forEach((ic) => {
      const gy = mapY(ic);
      svg += el('line', { x1: pxL, y1: gy.toFixed(1), x2: pxR, y2: gy.toFixed(1), stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(pxL - 6, gy + 3.5, `${ic}`, { 'text-anchor': 'end', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    });

    svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 6, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s72-arr-axis)' });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxL, y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s72-arr-axis)' });
    svg += text(pxR, pyB + 28, 'V_CE (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 700 });
    svg += text(pxL + 6, pyT - 4, 'I_C (mA)', { fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 800 });

    // Stepped I_B curves: 10, 20, 30, 40 uA
    const ibList = [10, 20, 30, 40]; // uA
    const cols = ['var(--color-axis)', 'var(--color-positive)', 'var(--color-electron)', 'var(--color-fermi)'];
    ibList.forEach((ib_uA, idx) => {
      const icSat = (beta * ib_uA) / 1000; // mA
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const vce = (6.0 * i) / 80;
        const knee = 1 - Math.exp(-vce / 0.12);
        const ic = icSat * knee * (1 + 0.015 * vce);
        pts.push([mapX(vce), mapY(Math.min(maxIC, ic))]);
      }
      svg += el('path', { d: polylinePath(pts), fill: 'none', stroke: cols[idx], 'stroke-width': 2.3 });
      const ey = pts[pts.length - 1][1];
      svg += text(pxR - 4, Math.max(pyT + 14, ey - 5), `I_B=${ib_uA}μA`, { 'text-anchor': 'end', fill: cols[idx], 'font-size': 9.2, 'font-weight': 800 });
    });

    svg += text(mapX(0.45), mapY(6.95), 'Sat (≈0.2V)', { fill: 'var(--color-hole)', 'font-size': 9.2, 'font-weight': 800 });
    svg += text(mapX(3.85), mapY(7.58), 'Active Region (I_C = β·I_B)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(mapX(3.3), mapY(0.16), 'Cutoff (I_B = 0)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2, 'font-weight': 700 });
    svg += text(486, 412, `β = ${beta}  →  I_B = 40 μA 일 때 I_C = ${((beta * 40) / 1000).toFixed(2)} mA`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="BJT Current Gain Decomposition and Common-Emitter IC-VCE Curves">${svg}</svg>`,
      metrics: { alpha: alpha.toFixed(4), beta: `${beta}`, ic40: `${((beta * 40) / 1000).toFixed(2)} mA` },
    };
  }

  SSD.slides['7-2'] = {
    id: '7-2',
    chapter: 'Ch. 7 Bipolar Junction Transistors',
    shortCode: '7-2',
    title: 'Current Gain (α, β) & Output Characteristics',
    subtitle: 'Injection Efficiency γ · Transport Factor B · I_C–V_CE Curves',
    defaultState: { bjtBeta: 100 },
    render(state) {
      const { svg, metrics } = buildSlide72SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">7-2</span>
            <h1 class="slide-title">Current Gain (α, β) &amp; Output Characteristics</h1>
          </div>
          <span class="slide-subtitle">Ch. 7 BJTs · Streetman §7.4 · 박하민 12주차</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="7-2 BJT Current Gain & Output Curves">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s72-beta">전류 이득 β</label>
                <input id="s72-beta" class="ctrl-slider" type="range" min="40" max="160" step="10" value="${state.bjtBeta}" data-bind="bjtBeta" />
                <span class="ctrl-value">β = ${state.bjtBeta}</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">BJT Current Relations &amp; Gain</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="I_E = I_B + I_C"></div>
                <div class="eq-math math" data-tex="\\alpha = \\frac{I_C}{I_E} = \\gamma B"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\beta = \\frac{I_C}{I_B} = \\frac{\\alpha}{1 - \\alpha}"></div>
                <span class="eq-tag">α=0.99 → β=99</span>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Common-Base α</span><span class="metric-v" style="color:var(--color-electron)">${metrics.alpha}</span></div>
              <div class="metric-chip"><span class="metric-k">Common-Emit β</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.beta}</span></div>
              <div class="metric-chip"><span class="metric-k">I_C (@40μA)</span><span class="metric-v" style="color:var(--color-positive)">${metrics.ic40}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>공통 베이스 이득 α:</strong> Emitter 전류 중 Collector에 도달하는 비율(<span class="math" data-tex="\\alpha = \\gamma B \\approx 0.99"></span>)이며, <strong>주입 효율 γ</strong>와 <strong>Base 수송 인자 B</strong>의 곱이다.</li>
              <li class="bullet-item accent-fermi"><strong>공통 이미터 이득 β:</strong> 미세한 Base 전류(<span class="math" data-tex="I_B"></span>)로 큰 Collector 전류(<span class="math" data-tex="I_C = \\beta I_B"></span>)를 제어하며, α가 0.99→0.995만 되어도 β는 99→199로 2배 뛴다.</li>
              <li class="bullet-item accent-hole"><strong>Saturation 영역 (<span class="math" data-tex="V_{CE} \\lesssim 0.2\\text{ V}"></span>):</strong> C-B 접합도 순방향이 되어 전류 제어가 풀리고 스위치 ON 상태가 된다.</li>
              <li class="bullet-item accent-pos"><strong>Active 영역:</strong> <span class="math" data-tex="I_C"></span>가 <span class="math" data-tex="V_{CE}"></span>에 거의 무관하고 <span class="math" data-tex="I_B"></span>(또는 <span class="math" data-tex="V_{BE}"></span>)에만 비례해 이상적인 전류원/선형 증폭기로 동작한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        'α = 0.99는 "100명 중 99명이 무사히 Collector에 도착하고 1명만 Base에서 잃어버린다"는 뜻입니다. 따라서 손실분 1명(I_B)을 보충해 주면 99명(I_C)이 통과하는 99배 증폭기(β=99)가 됩니다!',
      pitfalls: [
        '<strong>용어 함정 (MOSFET vs BJT "Saturation")!</strong> MOSFET의 Saturation은 전류가 평탄한 <em>증폭 영역</em>이지만, BJT의 Saturation은 $V_{CE} \\approx 0.2\\text{ V}$인 <em>스위치 ON 영역</em>입니다! (BJT의 증폭 영역은 Active Mode)',
      ],
      qa: [
        { q: 'Q. α = 0.98일 때와 α = 0.99일 때 β 값은 각각 얼마인가요?', a: 'α = 0.98 → β = 0.98 / 0.02 = 49, α = 0.99 → β = 0.99 / 0.01 = 99입니다. α의 1% 차이가 β를 2배로 바꿉니다!' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 7-3: Early Effect & MOSFET vs. BJT Comparison Table
     ======================================================================== */
  function buildSlide73SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const VA = Math.round(state.earlyVa); // 15 to 80 V

    let svg = standardDefs('s73');

    // === LEFT PANEL: Early Effect (Base-Width Modulation & -V_A Extrapolation) ===
    svg += el('rect', { x: 10, y: 10, width: 326, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 29, `(a) Early Effect (Base-Width Modulation)`, { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    // Top mini-diagram: Collector depletion encroaching into W_B
    svg += el('rect', { x: 24, y: 42, width: 298, height: 94, rx: 7, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(173, 58, 'V_CE ↑ → C-B 공핍층 확장 → 유효 Base 폭 W_B′ ↓', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    // Mini triangular base profile shrinking from W_B to W_B'
    const bx0 = 78;
    const bOrig = 220;
    const shrink = Math.round(20 + ((80 - VA) / 65) * 44);
    const bNew = bOrig - shrink;
    svg += el('line', { x1: bx0, y1: 120, x2: 268, y2: 120, stroke: 'var(--color-axis)', 'stroke-width': 1.2 });
    svg += el('line', { x1: bx0, y1: 72, x2: bOrig, y2: 120, stroke: 'var(--color-axis)', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
    svg += el('line', { x1: bx0, y1: 72, x2: bNew, y2: 120, stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += el('rect', { x: bNew, y: 70, width: bOrig - bNew, height: 50, fill: 'var(--color-hole-soft)', opacity: 0.65 });
    svg += text(bNew, 131, 'W_B′', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(bOrig + 4, 131, 'W_B', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 9.5 });
    svg += text(132, 92, '기울기 ↑ → I_C ↑', { fill: 'var(--color-electron)', 'font-size': 9.5, 'font-weight': 800 });

    // Bottom graph: I_C vs V_CE with dashed linear extrapolations meeting at -V_A!
    const pxL = 32;
    const pxR = 320;
    const pyT = 162;
    const pyB = 374;
    const mapX = scaleLinear([-85, 25], [pxL, pxR]);
    const mapY = scaleLinear([0, 6.2], [pyB, pyT]);
    const xZero = mapX(0);

    svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 4, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s73-arr-axis)' });
    svg += el('line', { x1: xZero.toFixed(1), y1: pyB, x2: xZero.toFixed(1), y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s73-arr-axis)' });
    svg += text(pxR, pyB + 16, 'V_CE (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.6, 'font-weight': 700 });
    svg += text(xZero + 6, pyT - 4, 'I_C (mA)', { fill: 'var(--color-axis)', 'font-size': 9.6, 'font-weight': 800 });

    const xVA = mapX(-VA);
    svg += el('circle', { cx: xVA.toFixed(1), cy: pyB, r: 5, fill: 'var(--color-hole)', stroke: 'var(--color-bg-svg)', 'stroke-width': 1.6 });
    svg += text(xVA, pyB + 17, `-V_A = -${VA}V`, { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });

    const ic0List = [1.4, 2.8, 4.2];
    const cols = ['var(--color-positive)', 'var(--color-electron)', 'var(--color-fermi)'];
    ic0List.forEach((ic0, idx) => {
      // Dashed extrapolation from (-VA, 0) to (0, ic0)
      svg += el('line', { x1: xVA.toFixed(1), y1: pyB, x2: xZero.toFixed(1), y2: mapY(ic0).toFixed(1), stroke: cols[idx], 'stroke-width': 1.3, 'stroke-dasharray': '4 3', opacity: 0.7 });
      // Actual forward curve for V_CE in [0, 22]
      const pts = [];
      for (let i = 0; i <= 50; i++) {
        const vce = (22 * i) / 50;
        const knee = 1 - Math.exp(-vce / 0.5);
        const ic = ic0 * knee * (1 + vce / VA);
        pts.push([mapX(vce), mapY(Math.min(6.1, ic))]);
      }
      svg += el('path', { d: polylinePath(pts), fill: 'none', stroke: cols[idx], 'stroke-width': 2.3 });
    });

    svg += text(173, 412, `출력 저항 r_o = V_A / I_C  (V_A 클수록 이상적 전류원)`, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.6, 'font-weight': 800 });

    // === RIGHT PANEL: MOSFET vs. BJT Comprehensive Comparison Card ===
    svg += el('rect', { x: 348, y: 10, width: 302, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(360, 29, '(b) MOSFET vs. BJT 핵심 비교표', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const cmpRows = [
      ['항목', 'MOSFET', 'BJT', true],
      ['캐리어', 'Unipolar (다수만)', 'Bipolar (전자+정공)'],
      ['제어 방식', '전압 제어 (V_GS)', '전류/전압 (I_B, V_BE)'],
      ['입력 저항', '매우 큼 (SiO₂ 절연)', '중간 (순방향 다이오드)'],
      ['전달 컨덕턴스', 'g_m ∝ (V_GS-V_T)', 'g_m = I_C/(kT/q) (큼)'],
      ['고주파/잡음', '디지털·RF CMOS', '아날로그·저잡음·고출력'],
      ['집적도/전력', '초고집적 · 초저전력 ★', '높은 정적 전력 소모'],
      ['채널 길이 변조', 'CLM (1 + λV_DS)', 'Early (1 + V_CE/V_A)'],
    ];

    cmpRows.forEach((r, idx) => {
      const ry = 44 + idx * 45;
      const isHead = Boolean(r[3]);
      svg += el('rect', {
        x: 358,
        y: ry,
        width: 282,
        height: 40,
        rx: 6,
        fill: isHead ? 'var(--color-structure-soft)' : idx % 2 === 1 ? 'var(--color-bg-svg)' : 'transparent',
        stroke: isHead ? 'var(--border-strong)' : 'var(--border-subtle)',
        'stroke-width': 0.9,
      });
      svg += text(364, ry + 24, r[0], { fill: isHead ? 'var(--color-text)' : 'var(--color-text-sub)', 'font-size': 9.4, 'font-weight': 800 });
      svg += text(440, ry + 24, r[1], { fill: 'var(--color-electron)', 'font-size': 9.2, 'font-weight': isHead ? 800 : 700 });
      svg += text(538, ry + 24, r[2], { fill: 'var(--color-hole)', 'font-size': 9.2, 'font-weight': isHead ? 800 : 700 });
    });

    const ro_kOhm = (VA / 2.8).toFixed(1);
    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="BJT Early Effect Extrapolation and MOSFET vs BJT Comparison Table">${svg}</svg>`,
      metrics: { va: `${VA} V`, ro: `${ro_kOhm} kΩ`, ideal: VA >= 60 ? '높은 r_o' : '기울기 큼' },
    };
  }

  SSD.slides['7-3'] = {
    id: '7-3',
    chapter: 'Ch. 7 Bipolar Junction Transistors',
    shortCode: '7-3',
    title: 'Early Effect & MOSFET vs. BJT Comparison',
    subtitle: 'Base-Width Modulation · Output Resistance r_o · Device Selection',
    defaultState: { earlyVa: 45 },
    render(state) {
      const { svg, metrics } = buildSlide73SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">7-3</span>
            <h1 class="slide-title">Early Effect &amp; MOSFET vs. BJT 비교</h1>
          </div>
          <span class="slide-subtitle">Ch. 7 BJTs · Streetman §7.5 · Ch. 6–7 총정리</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="7-3 Early Effect & MOSFET vs BJT Comparison">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s73-va">Early Voltage V_A</label>
                <input id="s73-va" class="ctrl-slider" type="range" min="15" max="80" step="5" value="${state.earlyVa}" data-bind="earlyVa" />
                <span class="ctrl-value">${metrics.va}</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Early Effect &amp; Output Resistance</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="I_C = I_S e^{qV_{BE}/kT}\\!\\left(1 + \\frac{V_{CE}}{V_A}\\right)"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="r_o = \\left(\\frac{\\partial I_C}{\\partial V_{CE}}\\right)^{-1} \\approx \\frac{V_A}{I_C}"></div>
                <div class="eq-math math" data-tex="g_m = \\frac{I_C}{kT/q}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Early V_A</span><span class="metric-v" style="color:var(--color-hole)">${metrics.va}</span></div>
              <div class="metric-chip"><span class="metric-k">r_o (@2.8mA)</span><span class="metric-v" style="color:var(--color-electron)">${metrics.ro}</span></div>
              <div class="metric-chip"><span class="metric-k">Behavior</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.ideal}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-hole"><strong>Early Effect (Base-Width Modulation):</strong> <span class="math" data-tex="V_{CE}"></span>가 커지면 C-B 공핍층이 Base 안으로 파고들어 유효 폭 <span class="math" data-tex="W_B'"></span>가 줄고, <span class="math" data-tex="I_C"></span>가 완만히 상승한다.</li>
              <li class="bullet-item accent-fermi"><strong>Early Voltage (V_A):</strong> Active 영역 직선을 음의 전압축으로 연장하면 한 점 <span class="term-h">-V_A</span>에서 만나며, MOSFET의 <strong>CLM (1/λ)</strong>과 완벽히 대응되는 물리 현상이다.</li>
              <li class="bullet-item"><strong>왜 디지털 IC는 MOSFET인가:</strong> 산화막 절연 덕분에 입력 전류가 0이고, 스케일링·저전력 CMOS 구현에 압도적으로 유리하다.</li>
              <li class="bullet-item accent-pos"><strong>BJT가 살아남은 분야:</strong> 지수적 I-V 덕분에 같은 전류에서 <strong>g_m이 훨씬 크고</strong> 잡음이 낮아 정밀 아날로그·RF·전력 증폭에 활용된다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        'MOSFET의 <strong>Channel Length Modulation(CLM)</strong>과 BJT의 <strong>Early Effect</strong>는 이름만 다를 뿐 원리가 똑같습니다! 둘 다 출력 전압($V_{DS}$ 또는 $V_{CE}$)이 커지면서 드레인/컬렉터 공핍층이 유효 길이를 갉아먹어 전류가 살짝 우상향하는 현상입니다.',
      pitfalls: [
        '<strong>"Base 도핑 N_B를 높이면 V_A가 커질까요, 작아질까요?"</strong> → 커집니다! Base 도핑이 높으면 C-B 공핍층이 Base 쪽으로 덜 파고들므로(5-1 원리!) Early Effect가 약해져 V_A가 커집니다. 단, β와의 Trade-off가 존재합니다.',
      ],
      qa: [
        { q: 'Q. BJT와 MOSFET의 출력 저항 공식 r_o = V_A/I_C 와 r_o = 1/(λI_D)가 닮은 이유는?', a: '둘 다 (1 + V_out / V_char) 형태의 1차 근사를 미분해 역수를 취했기 때문이며, λ = 1/V_A 대응 관계입니다.' },
      ],
    },
  };
})(window);
