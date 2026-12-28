/* ==========================================================================
   Day 1 Extra Slides (5 New Slides): 3-0, 3-2E, 4-2E, D1-S, D1-Q
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  /* ========================================================================
     SLIDE 3-0: Energy Levels in Si (sp3 Hybridization & Metal/Semi/Insulator)
     Directly matching Prof. Hamin Park Week 1 pp. 23–24
     ======================================================================== */
  function buildSlide30SVG(state) {
    const { el, text, badge, standardDefs, doubleArrowV } = SSD.svg;
    const sp = state.atomSpace; // 0 (close) to 100 (far)
    const curX = 96 + (sp / 100) * (542 - 96);

    let svg = standardDefs('s30');

    // === TOP PANEL: Silicon Band Formation vs Atomic Spacing (y=8..286) ===
    svg += el('rect', { x: 10, y: 8, width: 640, height: 278, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 26, '(a) Energy Levels in Si vs. Relative Spacing of Atoms (오른쪽 → 왼쪽으로 읽음)', { fill: 'var(--color-text-sub)', 'font-size': 10.6, 'font-weight': 800 });

    // Axes
    svg += el('line', { x1: 68, y1: 42, x2: 556, y2: 42, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'marker-end': 'url(#s30-arr-axis)' });
    svg += text(312, 38, 'Relative spacing of atoms (멀어짐 →)', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 9.5, 'font-weight': 700 });
    svg += el('line', { x1: 52, y1: 266, x2: 52, y2: 52, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s30-arr-axis)' });
    svg += text(42, 66, 'E', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 11, 'font-weight': 800 });

    // Shaded upper (CB/3p) and lower (VB/3s) envelopes
    svg += el('path', { d: 'M98,56 C122,88 158,116 248,136 C322,108 424,96 544,96 L544,96 C424,96 322,86 266,56 Z', fill: 'var(--color-electron-soft)' });
    svg += el('path', { d: 'M98,176 C138,200 198,204 248,144 C326,170 426,172 544,172 L544,172 C426,172 338,194 248,210 C176,222 126,220 98,202 Z', fill: 'var(--color-hole-soft)' });

    // Boundary curves
    svg += el('path', { d: 'M544,96 C426,96 330,86 264,56', fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.2 });
    svg += el('path', { d: 'M544,96 C422,96 320,112 248,140 C196,166 138,172 96,164', fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.3 });
    svg += el('path', { d: 'M544,172 C422,172 320,160 248,140 C200,122 150,92 122,56', fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.3 });
    svg += el('path', { d: 'M544,172 C422,172 332,194 248,208 C182,220 128,220 96,194', fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.3 });

    // Inner shells (1s, 2s, 2p) flat
    svg += el('line', { x1: 102, y1: 238, x2: 544, y2: 238, stroke: 'var(--color-axis)', 'stroke-width': 1.4, opacity: 0.7 });
    svg += el('line', { x1: 102, y1: 254, x2: 544, y2: 254, stroke: 'var(--color-axis)', 'stroke-width': 1.4, opacity: 0.6 });

    // Actual Si spacing dashed line + Band gap arrow
    const xSi = 166;
    svg += el('line', { x1: xSi, y1: 52, x2: xSi, y2: 268, stroke: 'var(--color-electron)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3', opacity: 0.75 });
    svg += doubleArrowV(xSi, 102, 166, 'var(--color-fermi)', 's30');
    svg += badge(208, 134, 'Eg=1.12eV', 'var(--color-fermi-soft)', 'var(--color-fermi)', { w: 72, h: 18, fontSize: 9.2 });

    // Labels
    svg += text(xSi, 279, 'Actual Si (a₀)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.6, 'font-weight': 800 });
    svg += text(254, 279, '8N 교차', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.4 });
    svg += text(550, 96, '3p (6N, 2N e⁻)', { fill: 'var(--color-electron)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(550, 174, '3s (2N, 2N e⁻)', { fill: 'var(--color-hole)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(550, 242, '2s,2p (가득 참)', { fill: 'var(--color-text-sub)', 'font-size': 9 });
    svg += text(550, 258, '1s (안쪽 껍질)', { fill: 'var(--color-text-sub)', 'font-size': 9 });
    svg += text(124, 82, 'CB: 4N(0e⁻)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.4, 'font-weight': 800 });
    svg += text(126, 206, 'VB: 4N(4Ne⁻)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.4, 'font-weight': 800 });

    // Live cursor
    svg += el('line', { x1: curX.toFixed(1), y1: 48, x2: curX.toFixed(1), y2: 266, stroke: 'var(--color-fermi)', 'stroke-width': 2.2 });
    svg += el('circle', { cx: curX.toFixed(1), cy: 48, r: 4.5, fill: 'var(--color-fermi)' });

    // === BOTTOM PANEL: Insulator vs Semiconductor vs Metal (Week 1 p.24) ===
    svg += el('rect', { x: 10, y: 298, width: 640, height: 130, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 316, '(b) Insulator vs. Semiconductor vs. Metal (빈 좌석 유무로 전도도 결정 · 1주차 24p)', { fill: 'var(--color-text-sub)', 'font-size': 10.6, 'font-weight': 800 });

    // Insulator (SiO2: 9 eV)
    svg += el('rect', { x: 48, y: 328, width: 120, height: 22, rx: 3, fill: 'var(--color-bg-svg)', stroke: 'var(--color-oxide)', 'stroke-width': 1.4 });
    svg += text(108, 343, 'Empty CB', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    svg += el('rect', { x: 48, y: 386, width: 120, height: 22, rx: 3, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.4 });
    svg += text(108, 401, 'Filled VB', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9.2, 'font-weight': 800 });
    svg += text(108, 372, 'Insulator (SiO₂: 9 eV)', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9.8, 'font-weight': 800 });

    // Semiconductor (Si: 1.12 eV)
    svg += el('rect', { x: 268, y: 336, width: 120, height: 22, rx: 3, fill: 'var(--color-bg-svg)', stroke: 'var(--color-electron)', 'stroke-width': 1.5 });
    svg += text(328, 351, 'Empty CB (0K)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.2, 'font-weight': 700 });
    svg += el('rect', { x: 268, y: 382, width: 120, height: 22, rx: 3, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.5 });
    svg += text(328, 397, 'Filled VB (열여기 ↑)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.2, 'font-weight': 800 });
    svg += text(328, 374, 'Si (1.12 eV)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });

    // Metal (Overlap / Partially filled)
    svg += el('rect', { x: 488, y: 334, width: 120, height: 34, rx: 3, fill: 'var(--color-positive-soft)', stroke: 'var(--color-positive)', 'stroke-width': 1.5 });
    svg += el('rect', { x: 488, y: 356, width: 120, height: 48, rx: 3, fill: 'var(--color-positive-soft)', stroke: 'var(--color-positive)', 'stroke-width': 1.5 });
    svg += text(548, 352, 'Overlap / 부분 채움', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.2, 'font-weight': 800 });
    svg += text(548, 386, 'Metal (Eg = 0)', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 800 });

    svg += text(108, 422, '점프 불가능 → 절연체', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    svg += text(328, 422, '열·도핑 제어 → 반도체', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.2, 'font-weight': 700 });
    svg += text(548, 422, '빈 좌석 풍부 → 도체', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.2, 'font-weight': 700 });

    const stage = sp >= 80 ? '① 고립 원자' : sp >= 48 ? '② 띠 분리' : sp >= 28 ? '③ 8N 겹침' : '④ 실제 Si (sp³)';
    const budget = sp >= 48 ? '3p(6N/2e⁻) 3s(2N/2e⁻)' : sp >= 28 ? '8N / 4N e⁻ (금속성)' : 'CB 4N(0) | VB 4N(4)';
    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Silicon sp3 Band Formation and Insulator, Semiconductor, Metal Comparison">${svg}</svg>`,
      metrics: { stage, budget, eg: sp < 28 ? '1.12 eV' : '0 eV' },
    };
  }

  SSD.slides['3-0'] = {
    id: '3-0',
    chapter: 'Ch. 3 Energy Bands (1주차 23–24p)',
    shortCode: '3-0',
    title: 'Energy Levels in Si (sp³ & Bandgap 탄생)',
    subtitle: '박하민 1주차 23–24p · 3s+3p → 8N → 4N/4N sp³ 분리',
    defaultState: { atomSpace: 16 },
    render(state) {
      const { svg, metrics } = buildSlide30SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">3-0</span>
            <h1 class="slide-title">Energy Levels in Si (sp³ 혼성 &amp; Band Gap)</h1>
          </div>
          <span class="slide-subtitle">박하민 1주차 23–24p · Streetman Fig. 3-4</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="3-0 Energy Levels in Si (sp3 Hybridization)">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s30-sp">원자 간격 (좌:실제Si ↔ 우:멀음)</label>
                <input id="s30-sp" class="ctrl-slider" type="range" min="4" max="98" step="2" value="${state.atomSpace}" data-bind="atomSpace" />
                <span class="ctrl-value">${metrics.stage}</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Silicon Outer Shell State Budget (N Atoms)</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\text{Si}(14): 1s^2 2s^2 2p^6 \\mathbf{3s^2 3p^2}"></div>
                <span class="eq-tag">최외각 전자 4N개</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="3s(2N)+3p(6N) \\to 8N \\xrightarrow{sp^3} \\text{CB}(4N,0e^-) + \\text{VB}(4N,4Ne^-)"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">현재 단계</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.stage}</span></div>
              <div class="metric-chip"><span class="metric-k">좌석/전자</span><span class="metric-v" style="color:var(--color-electron)">${metrics.budget}</span></div>
              <div class="metric-chip"><span class="metric-k">Band Gap</span><span class="metric-v" style="color:var(--color-positive)">${metrics.eg}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>이산 준위 → 띠(Band):</strong> N개 원자가 가까워지면 파울리 배타원리로 외각 <span class="math" data-tex="3s, 3p"></span>가 쪼개져 연속 띠를 이루며, 안쪽 껍질(<span class="math" data-tex="1s,2s,2p"></span>)은 겹치지 않아 수평 유지된다.</li>
              <li class="bullet-item accent-fermi"><strong>sp³ 혼성 재편:</strong> 교차점(<span class="term-f">8N states, 4N e⁻</span>)을 지나 실제 Si 간격에 도달하면 결합(VB, 4N 만석)과 반결합(CB, 4N 공석)으로 갈라지며 <strong>Band Gap E_g</strong>가 열린다.</li>
              <li class="bullet-item accent-hole"><strong>전도 조건 (24p):</strong> 전류가 흐르려면 전자가 이동할 <strong>빈 좌석(Empty State)</strong>이 필수이다. 0 K Si는 VB 만석·CB 공석이라 절연체와 같다.</li>
              <li class="bullet-item accent-pos"><strong>반도체 vs 절연체:</strong> SiO₂(9 eV)는 상온 열에너지로 넘을 수 없지만, Si(1.12 eV)는 열여기(Thermal Excitation)와 도핑으로 전도도를 정밀 제어한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '슬라이더를 오른쪽(98)에서 왼쪽(16)으로 밀면서 "원자들이 모였다가 → 8N으로 뭉치고 → sp³ 공유결합을 위해 4N/4N으로 쩍 갈라지는 순간"을 직접 눈으로 확인하면 1주차 23p 전체가 1분 만에 이해됩니다!',
      pitfalls: [
        '<strong>가로축 방향 실수:</strong> 왼쪽이 0(가까움), 오른쪽이 ∞(멀음)이므로 반드시 <em>오른쪽에서 왼쪽으로</em> 읽어야 합니다.',
      ],
      qa: [
        { q: 'Q. 만약 Si가 8N 교차점 간격에서 멈췄다면 도체/반도체/절연체 중 무엇이 되었을까요?', a: '8N 자리에 전자가 4N개(절반)만 차서 빈 자리가 넘쳐나므로 금속(도체)이 되었을 것입니다!' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 3-2E: Worked Example — Equilibrium n0, p0, EF - Ei (300 K Si)
     ======================================================================== */
  function buildSlide32ESVG() {
    const { el, text, badge, standardDefs, doubleArrowV } = SSD.svg;
    let svg = standardDefs('s32e');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(24, 32, 'Problem Setup: n-type Si (T = 300 K, Nd = 1.5 × 10¹⁶ cm⁻³)', { fill: 'var(--color-fermi)', 'font-size': 12, 'font-weight': 800 });

    // Problem card on left
    svg += el('rect', { x: 26, y: 50, width: 294, height: 170, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(40, 74, '주어진 조건 (Given):', { fill: 'var(--color-electron)', 'font-size': 11.5, 'font-weight': 800 });
    svg += text(40, 100, '• 반도체: Silicon (T = 300 K)', { fill: 'var(--color-text)', 'font-size': 11 });
    svg += text(40, 124, '• Donor 농도: Nd = 1.5 × 10¹⁶ cm⁻³', { fill: 'var(--color-electron)', 'font-size': 11, 'font-weight': 700 });
    svg += text(40, 148, '• nᵢ = 1.5 × 10¹⁰ cm⁻³,  E_g = 1.12 eV', { fill: 'var(--color-text-sub)', 'font-size': 10.5 });
    svg += text(40, 172, '• kT = 0.0259 eV (25.9 meV)', { fill: 'var(--color-text-sub)', 'font-size': 10.5 });
    svg += text(40, 202, '구할 것: ① n₀, ② p₀, ③ E_F - E_i 위치', { fill: 'var(--color-fermi)', 'font-size': 11, 'font-weight': 800 });

    // 60 mV/decade rule quick intuition box bottom-left
    svg += el('rect', { x: 26, y: 238, width: 294, height: 170, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(40, 264, '복학생 암산 치트키 (60 mV/decade 법칙):', { fill: 'var(--color-positive)', 'font-size': 11, 'font-weight': 800 });
    svg += text(40, 290, '• n₀ / nᵢ = 10⁶ 배 (6 decades!)', { fill: 'var(--color-text)', 'font-size': 11, 'font-weight': 700 });
    svg += text(40, 316, '• 10배(1 dec)당 약 0.06 eV 상승', { fill: 'var(--color-text-sub)', 'font-size': 10.8 });
    svg += text(40, 342, '• 6 × 0.06 eV ≈ +0.36 eV 즉시 암산!', { fill: 'var(--color-fermi)', 'font-size': 11.5, 'font-weight': 800 });
    svg += text(40, 372, '→ 계산기 없이도 E_F가 E_c 아래', { fill: 'var(--color-text-sub)', 'font-size': 10.5 });
    svg += text(40, 392, '   약 0.20 eV에 있음을 바로 검산 가능', { fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 700 });

    // Energy Band Diagram on right showing exact scaled positions!
    const bx1 = 382;
    const bx2 = 620;
    const yEc = 84;
    const yEi = 234;
    const yEv = 384;
    // Eg = 1.12 eV -> 300 px (267.8 px/eV), 0.358 eV -> 96 px above Ei -> yEF = 138!
    const yEF = 138;
    svg += el('line', { x1: bx1, y1: yEc, x2: bx2, y2: yEc, stroke: 'var(--color-electron)', 'stroke-width': 2.8 });
    svg += el('line', { x1: bx1, y1: yEi, x2: bx2, y2: yEi, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' });
    svg += el('line', { x1: bx1, y1: yEv, x2: bx2, y2: yEv, stroke: 'var(--color-hole)', 'stroke-width': 2.8 });
    svg += el('line', { x1: bx1, y1: yEF, x2: bx2, y2: yEF, stroke: 'var(--color-fermi)', 'stroke-width': 2.4, 'stroke-dasharray': '7 4' });

    svg += text(bx1 - 8, yEc + 4, 'Ec', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 12, 'font-weight': 800 });
    svg += text(bx1 - 8, yEF + 4, 'EF', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 12, 'font-weight': 800 });
    svg += text(bx1 - 8, yEi + 4, 'Ei', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 11.5 });
    svg += text(bx1 - 8, yEv + 4, 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 12, 'font-weight': 800 });

    svg += doubleArrowV(440, yEF + 2, yEi - 2, 'var(--color-fermi)', 's32e');
    svg += text(450, (yEF + yEi) / 2 + 4, '0.358 eV', { fill: 'var(--color-fermi)', 'font-size': 11.5, 'font-weight': 800 });

    svg += doubleArrowV(552, yEc + 2, yEF - 2, 'var(--color-electron)', 's32e');
    svg += text(560, (yEc + yEF) / 2 + 4, '0.202 eV', { fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });

    svg += doubleArrowV(552, yEi + 2, yEv - 2, 'var(--color-hole)', 's32e');
    svg += text(560, (yEi + yEv) / 2 + 4, '0.56 eV', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 700 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Worked Example Silicon Carrier Concentration and Fermi Level Diagram">${svg}</svg>`;
  }

  SSD.slides['3-2E'] = {
    id: '3-2E',
    chapter: 'Ch. 3 Worked Example',
    shortCode: '3-2E',
    title: '[단계별 예제] n₀, p₀ 및 E_F 위치 계산',
    subtitle: '300 K Si · Mass-Action Law · 60 mV/dec 암산 검산',
    defaultState: { step: 1 },
    render(state) {
      const stepsHtml = SSD.renderStepExample(
        {
          steps: [
            {
              title: '다수 캐리어 농도 n₀ 구하기 (완전 이온화)',
              tex: 'n_0 \\approx N_d = 1.5 \\times 10^{16}\\,\\text{cm}^{-3}',
              note: '상온(300 K)에서 얕은 Donor는 거의 100% 이온화되며 N_d ≫ n_i이므로 n₀ ≈ N_d.',
            },
            {
              title: '소수 캐리어 농도 p₀ 구하기 (Mass-Action Law)',
              tex: 'p_0 = \\frac{n_i^2}{n_0} = \\frac{(1.5\\times 10^{10})^2}{1.5\\times 10^{16}} = 1.5\\times 10^{4}\\,\\text{cm}^{-3}',
              note: '전자가 10⁶배 늘어난 만큼 정공은 정확히 10⁶배 줄어듭니다 (n₀가 p₀보다 10¹²배 많음!).',
            },
            {
              title: 'Fermi Level 위치 E_F - E_i 계산',
              tex: 'E_F - E_i = kT\\ln\\!\\left(\\frac{n_0}{n_i}\\right) = 0.0259\\ln(10^6) = 0.358\\,\\text{eV}',
              note: '팁: ln(10⁶) = 6 × 2.303 = 13.82. 60 mV/dec × 6 = 0.36 eV 암산과 일치!',
            },
            {
              title: 'Conduction Band와의 거리 검산 (Non-degenerate 확인)',
              tex: 'E_c - E_F = \\frac{E_g}{2} - (E_F - E_i) = 0.56 - 0.358 = 0.202\\,\\text{eV} \\gg 3kT',
              note: '3kT(≈0.078 eV)보다 충분히 떨어져 있으므로 Boltzmann 근사 적용이 타당합니다!',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">3-2E</span>
            <h1 class="slide-title">[단계별 예제] 300 K Si의 n₀, p₀ &amp; E_F 계산</h1>
          </div>
          <span class="slide-subtitle">Ch. 3 Practice · 단계별로 클릭하며 직접 풀이</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="3-2E Worked Example Setup & Band Positions">${buildSlide32ESVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">우측 [다음 단계 ▸]를 누르기 전에 먼저 암산으로 추정해 보세요!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">${stepsHtml}</div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '이 4단계 계산은 앞으로 Day 2의 PN Junction V₀와 MOSCAP φ_F 계산의 <strong>그대로 기초 재료</strong>가 됩니다! 특히 "10배당 0.06 eV" 암산법을 익히면 물리전자 감각이 확 살아납니다.',
      pitfalls: [
        '<strong>ln(자연로그) vs log₁₀(상용로그) 혼동:</strong> 0.0259는 자연로그 ln 앞 계수, 0.060(60 mV)는 상용로그 log₁₀ 앞 계수입니다!',
      ],
      qa: [
        { q: 'Q. 만약 Donor 대신 Acceptor를 Nₐ = 1.5×10¹⁶ cm⁻³ 도핑했다면 E_F는 어디에 위치할까요?', a: '대칭적으로 E_i보다 0.358 eV 아래(E_v 위 0.202 eV)에 위치하며 p₀ = 1.5×10¹⁶, n₀ = 1.5×10⁴ cm⁻³가 됩니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 4-2E: Worked Example — Drift vs Diffusion Sign & Einstein Relation
     ======================================================================== */
  function buildSlide42ESVG() {
    const { el, text, badge, standardDefs } = SSD.svg;
    let svg = standardDefs('s42e');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(24, 32, 'Problem: 선형 도핑 분포를 가진 n-type Si 막대의 확산 전류 & 비저항', { fill: 'var(--color-fermi)', 'font-size': 11.8, 'font-weight': 800 });

    // Linear electron concentration profile n(x) dropping from 1e17 at x=0 to 1e16 at x=10 um
    const pxL = 82;
    const pxR = 590;
    const pyT = 76;
    const pyB = 266;
    svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 10, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s42e-arr-axis)' });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxL, y2: pyT - 12, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s42e-arr-axis)' });

    svg += el('line', { x1: pxL, y1: pyT + 14, x2: pxR - 40, y2: pyB - 24, stroke: 'var(--color-electron)', 'stroke-width': 3 });
    svg += el('circle', { cx: pxL, cy: pyT + 14, r: 5, fill: 'var(--color-electron)' });
    svg += el('circle', { cx: pxR - 40, cy: pyB - 24, r: 5, fill: 'var(--color-electron)' });

    svg += text(pxL - 8, pyT + 18, '10¹⁷', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(pxL - 8, pyB - 20, '10¹⁶', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(pxL, pyB + 18, 'x = 0', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text(pxR - 40, pyB + 18, 'x = 10 μm (10⁻³ cm)', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text(pxL + 10, pyT - 6, 'n(x) [cm⁻³]', { fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 800 });

    // Diffusion particle flux arrow (right) vs Current arrow (LEFT!)
    svg += el('line', { x1: 240, y1: 126, x2: 380, y2: 126, stroke: 'var(--color-electron)', 'stroke-width': 2.4, 'marker-end': 'url(#s42e-arr-e)' });
    svg += text(310, 116, '전자(e⁻) 확산 이동 → (+x)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.8, 'font-weight': 800 });

    svg += el('line', { x1: 380, y1: 196, x2: 240, y2: 196, stroke: 'var(--color-hole)', 'stroke-width': 2.6, 'marker-end': 'url(#s42e-arr-h)' });
    svg += text(310, 218, '← 확산 전류 J_n,diff (−x 방향!)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 800 });

    // Given box below graph
    svg += el('rect', { x: 30, y: 304, width: 600, height: 106, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(46, 330, '주어진 조건: μ_n = 1350 cm²/V·s,  T = 300 K (kT/q = 0.0259 V),  ℰ = 0', { fill: 'var(--color-text)', 'font-size': 11, 'font-weight': 700 });
    svg += text(46, 358, '핵심 체크 1: 단위 통일!  10 μm = 10 × 10⁻⁴ cm = 1.0 × 10⁻³ cm', { fill: 'var(--color-fermi)', 'font-size': 11, 'font-weight': 800 });
    svg += text(46, 386, '핵심 체크 2: 전자가 +x로 흐르면, 전류 J_n은 반드시 음수(−x 방향)!', { fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 800 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Worked Example Electron Diffusion Current and Sign Check">${svg}</svg>`;
  }

  SSD.slides['4-2E'] = {
    id: '4-2E',
    chapter: 'Ch. 4 Worked Example',
    shortCode: '4-2E',
    title: '[단계별 예제] 확산 전류 부호 & Einstein 계산',
    subtitle: '단위 변환(μm → cm) · J_n 방향 직관 판별',
    defaultState: { step: 1 },
    render(state) {
      const stepsHtml = SSD.renderStepExample(
        {
          steps: [
            {
              title: 'Einstein Relation으로 확산계수 D_n 구하기',
              tex: 'D_n = \\mu_n\\frac{kT}{q} = 1350 \\times 0.0259 \\approx 35.0\\,\\text{cm}^2/\\text{s}',
              note: '실리콘 상온에서 D_n ≈ 35, D_p ≈ 12 cm²/s는 기준값으로 익혀두면 좋습니다.',
            },
            {
              title: '농도 기울기 dn/dx 계산 (반드시 cm 단위!)',
              tex: '\\frac{dn}{dx} = \\frac{10^{16} - 10^{17}}{1.0\\times 10^{-3}\\,\\text{cm}} = -9.0\\times 10^{19}\\,\\text{cm}^{-4}',
              note: 'x가 커질수록 농도가 감소하므로 기울기 dn/dx는 음수입니다.',
            },
            {
              title: '전자 확산 전류 밀도 J_n,diff 대입',
              tex: 'J_n = +q D_n \\frac{dn}{dx} = (1.6\\times 10^{-19})(35)(-9.0\\times 10^{19}) = -504\\,\\text{A/cm}^2',
              note: '결과가 음수(−) → 전류는 −x 방향! 전자 이동(+x)과 정확히 반대입니다.',
            },
            {
              title: '만약 외부 회로가 열려(J_total = 0) 있다면?',
              tex: 'q\\mu_n n\\mathcal{E} + qD_n\\frac{dn}{dx} = 0 \\implies \\mathcal{E} = -\\frac{kT}{q}\\frac{1}{n}\\frac{dn}{dx} > 0',
              note: '확산을 막기 위해 내부 전기장 ℰ(+x 방향)가 저절로 생깁니다 → 이것이 바로 Day 2 PN 접합 V₀의 원리!',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">4-2E</span>
            <h1 class="slide-title">[단계별 예제] 확산 전류 부호 &amp; Einstein Relation</h1>
          </div>
          <span class="slide-subtitle">Ch. 4 Practice · μm→cm 단위 변환 &amp; 부호 검증</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="4-2E Electron Diffusion Current Example">${buildSlide42ESVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">Step 4가 내일 배울 Day 2 PN Junction 전기장 ℰ₀의 예고편입니다!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">${stepsHtml}</div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '반도체 문제 풀이에서 <strong>모든 길이는 cm</strong>로 통일하는 습관이 90%의 계산 실수를 막아줍니다 ($1\\text{ μm} = 10^{-4}\\text{ cm}$, $100\\text{ Å} = 10^{-6}\\text{ cm}$).',
      pitfalls: [
        '<strong>공식 부호 외우지 말고 직관으로 검산:</strong> 음전하(전자)가 오른쪽으로 가면 전류는 무조건 왼쪽(−)입니다. 수식 계산 결과와 물리적 직관의 부호가 일치하는지 매번 확인하세요.',
      ],
      qa: [
        { q: 'Q. 같은 농도 기울기(감소)를 가진 것이 전자가 아니라 정공(Hole)이었다면 전류 방향은?', a: '양전하가 +x로 확산하므로 전류도 +x 방향(양수)이 됩니다. J_p = -q D_p (dp/dx) > 0.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE D1-S: Day 1 Core Connection Map (Material -> Band -> Transport)
     ======================================================================== */
  SSD.slides['D1-S'] = {
    id: 'D1-S',
    chapter: 'Day 1 Summary Map',
    shortCode: 'D1-S',
    title: 'Day 1 핵심 연결 맵 (Material → Transport)',
    subtitle: '내일 Day 2(PN·MOSFET)로 넘어가기 전 1장 정리',
    render() {
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">D1-S</span>
            <h1 class="slide-title">Day 1 핵심 연결 맵: 결정 → 밴드 → 캐리어 수송</h1>
          </div>
          <span class="slide-subtitle">Day 1 마무리 요약 · 다음 슬라이드 실전 퀴즈</span>
        </div>
        <div class="summary-grid">
          <div class="summary-card">
            <h3>1. 결정 &amp; 도핑 (Ch. 1)</h3>
            <ul>
              <li>Si Diamond 격자(<span class="math" data-tex="a=5.43\\,\\text{\\AA}"></span>), CMOS 표준면은 <strong>(100)</strong>.</li>
              <li><strong>V족 Donor(P, As)</strong> → n-type(<span class="math" data-tex="n_0 \\approx N_d"></span>), <strong>III족 Acceptor(B)</strong> → p-type(<span class="math" data-tex="p_0 \\approx N_a"></span>).</li>
              <li>반도체 덩어리는 도핑해도 항상 <strong>전기적 중성</strong>(<span class="math" data-tex="n_0+N_a^- = p_0+N_d^+"></span>).</li>
            </ul>
          </div>
          <div class="summary-card">
            <h3>2. 양자 기초 &amp; 밴드 탄생 (Ch. 2–3)</h3>
            <ul>
              <li>우물 폭 L↓ → 양자화 간격 <span class="math" data-tex="E_n \\propto 1/L^2"></span> 급증.</li>
              <li><strong>Quantum Tunneling:</strong> <span class="math" data-tex="T \\propto e^{-2\\kappa a}"></span> → Zener, Ohmic, Flash, Gate 누설의 원리.</li>
              <li>Si 외각 <span class="math" data-tex="3s+3p"></span>가 <strong>sp³ 혼성</strong>으로 CB(4N 빈 띠) + VB(4N 가득 참) 분리 → <span class="math" data-tex="E_g=1.12\\text{ eV}"></span>.</li>
              <li>Direct(GaAs) → 빛(LED/Laser) / Indirect(Si) → Phonon(열).</li>
            </ul>
          </div>
          <div class="summary-card">
            <h3>3. 평형 농도 &amp; 이동도 (Ch. 3)</h3>
            <ul>
              <li><strong>Mass-Action Law:</strong> 열평형에서 항상 <span class="math" data-tex="n_0 p_0 = n_i^2"></span> (10배당 E_F ±60 meV).</li>
              <li>저온: 불순물 산란(<span class="math" data-tex="T^{+3/2}"></span>) / 고온: 격자 산란(<span class="math" data-tex="T^{-3/2}"></span>) / 고전계: <span class="math" data-tex="v_{\\text{sat}} \\approx 10^7\\text{ cm/s}"></span>.</li>
              <li><strong>Hall Effect:</strong> V_H의 부호로 다수 캐리어 타입(p/n)과 농도·이동도 동시 측정.</li>
            </ul>
          </div>
          <div class="summary-card">
            <h3>4. 비평형 &amp; 수송 방정식 (Ch. 4)</h3>
            <ul>
              <li>비평형 주입 시 단일 E_F가 <strong>Quasi-Fermi Level (F_n, F_p)</strong>로 분리(<span class="math" data-tex="np = n_i^2 e^{(F_n-F_p)/kT}"></span>).</li>
              <li><strong>Einstein:</strong> <span class="math" data-tex="D/\\mu = kT/q \\approx 26\\text{ mV}"></span> · <strong>Diffusion Length:</strong> <span class="math" data-tex="L = \\sqrt{D\\tau}"></span>.</li>
              <li><strong>Haynes-Shockley:</strong> 소수 캐리어의 μ, D, τ 동시 측정.</li>
            </ul>
          </div>
        </div>
      `;
    },
    tutor: {
      intuition: 'Day 1의 목표는 단 하나입니다: <strong>"Band Diagram을 보면 E_F 위치로 p/n을 읽고, 기울기로 전기장과 확산 방향을 떠올리는 것"</strong>. 이것만 되면 Day 2가 술술 풀립니다!',
      pitfalls: ['무작정 외우지 말고 각 카드에서 키워드 1개씩만 소리 내어 직접 설명해 보세요.'],
      qa: [{ q: 'Q. Hall Effect와 Haynes-Shockley의 결정적 차이 한 줄 요약?', a: 'Hall Effect는 다수 캐리어 측정, Haynes-Shockley는 소수 캐리어(μ, D, τ) 측정!' }],
    },
  };

  /* ========================================================================
     SLIDE D1-Q: Day 1 Interactive 4-Question Self-Check Quiz
     ======================================================================== */
  SSD.slides['D1-Q'] = {
    id: 'D1-Q',
    chapter: 'Day 1 Final Quiz',
    shortCode: 'D1-Q',
    title: 'Day 1 실전 체크 퀴즈 (즉시 채점)',
    subtitle: '선택지를 클릭하면 즉시 채점과 해설이 표시됩니다',
    defaultState: { answers: {} },
    render(state) {
      const quizHtml = SSD.renderQuizSlide(
        {
          subtitle: 'Day 1 (Ch. 1–4) 핵심 확인 — 목표: 4문항 중 3문항 이상!',
          questions: [
            {
              q: '실리콘(Si) 원자들이 실제 격자 간격에 도달할 때 sp³ 혼성으로 나뉘는 CB와 VB의 상태/전자 수는? (0 K, N개 원자)',
              opts: ['CB 6N(0e⁻), VB 2N(2Ne⁻)', 'CB 4N(0e⁻), VB 4N(4Ne⁻)', 'CB 8N(4Ne⁻), VB 없음', 'CB 4N(2Ne⁻), VB 4N(2Ne⁻)'],
              ans: 1,
              exp: '3s(2N)+3p(6N)=8N이 sp³ 혼성으로 반반 갈라져 CB 4N(빈 띠), VB 4N(4N 전자 만석)이 되며 Eg=1.12 eV가 열립니다.',
            },
            {
              q: '300 K Si(nᵢ = 1.5×10¹⁰ cm⁻³)에 Acceptor를 Nₐ = 1.5×10¹⁷ cm⁻³ 도핑했다. 평형 전자 농도 n₀는?',
              opts: ['1.5 × 10¹⁷ cm⁻³', '1.5 × 10¹⁰ cm⁻³', '1.5 × 10³ cm⁻³', '1.5 × 10⁻⁷ cm⁻³'],
              ans: 2,
              exp: 'Mass-Action Law: n₀ = nᵢ² / p₀ = (2.25×10²⁰) / (1.5×10¹⁷) = 1.5×10³ cm⁻³ 입니다.',
            },
            {
              q: 'n-type Si에 빛을 약하게(Low-level injection) 쪼였을 때 Quasi-Fermi Level의 변화로 옳은 것은?',
              opts: ['F_n만 크게 올라간다', 'F_p만 크게 내려간다', 'F_n과 F_p 모두 변화 없다', 'F_n과 F_p가 같은 값으로 이동한다'],
              ans: 1,
              exp: '다수 전자(n₀)는 상대 변화가 미미해 F_n은 거의 고정되지만, 소수 정공(p₀)은 수만 배 이상 급증해 F_p가 크게 내려갑니다.',
            },
            {
              q: 'Direct Bandgap(GaAs)이 Indirect Bandgap(Si)보다 LED 발광 효율이 압도적으로 높은 이유는?',
              opts: ['유효질량 m*가 훨씬 커서', 'Bandgap이 0 eV에 가까워서', 'Phonon(운동량 변화) 없이 직접 빛 방출 가능', '실리콘보다 이동도가 낮아서'],
              ans: 2,
              exp: 'Direct Bandgap은 CB 최소점과 VB 최대점이 같은 k에 있어 운동량 보존을 위한 Phonon 없이 수직 재결합으로 빛(Photon)을 직접 냅니다.',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">D1-Q</span>
            <h1 class="slide-title">Day 1 실전 체크 퀴즈 (Ch. 1–4)</h1>
          </div>
          <span class="slide-subtitle">즉시 채점 · 완료 후 Day 2 (5-1)로 이동</span>
        </div>
        ${quizHtml}
      `;
    },
    tutor: {
      intuition: '4문항을 직접 클릭해 풀어본 뒤, 틀린 문항은 왜 헷갈렸는지 해당 슬라이드로 잠깐 돌아가 확인하면 기억이 3배 오래 갑니다!',
      pitfalls: ['Q2의 지수 계산($10^{20}/10^{17}=10^3$)과 Q3의 소수 캐리어 Quasi-Fermi 이동은 시험에 매 학기 나오는 단골 개념입니다.'],
      qa: [{ q: 'Q. Day 1을 마쳤다면 내일 Day 2를 위해 딱 하나만 기억할 것은?', a: 'n₀p₀ = nᵢ² 와 Energy Band에서 전자는 아래로, 정공은 위로 가려 한다는 직관!' }],
    },
  };
})(window);
