/* ==========================================================================
   Day 2 Extra Slides (10 New Slides):
   5-1E, 5-2B, 5-2D, 5-3E, 6-0, 6-1E, 6-2B, 6-2E, D2-S, D2-Q
   Closely aligned with Prof. Hamin Park Weeks 2–10
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  /* ========================================================================
     SLIDE 5-1E: Worked Example — Abrupt p+-n Junction (V0, W, xp, xn, |E0|)
     ======================================================================== */
  function buildSlide51ESVG() {
    const { el, text, badge, standardDefs, doubleArrowH } = SSD.svg;
    let svg = standardDefs('s51e');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(24, 32, 'Problem: Si Abrupt p⁺-n Junction (T = 300 K, Nₐ = 10¹⁸, Nd = 10¹⁶ cm⁻³)', { fill: 'var(--color-fermi)', 'font-size': 11.6, 'font-weight': 800 });

    // Visual asymmetric depletion schematic (p+ narrow, n wide — 100:1 ratio!)
    svg += el('rect', { x: 44, y: 66, width: 170, height: 118, rx: 4, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.6 });
    svg += el('rect', { x: 214, y: 66, width: 402, height: 118, rx: 4, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.6 });
    // Tiny xp slice (6px) vs huge xn slice (240px)
    svg += el('rect', { x: 208, y: 66, width: 6, height: 118, fill: 'var(--color-depletion)', stroke: 'var(--color-hole)', 'stroke-width': 1.2 });
    svg += el('rect', { x: 214, y: 66, width: 244, height: 118, fill: 'var(--color-depletion)', stroke: 'var(--color-fermi)', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });

    svg += text(126, 118, 'p⁺-side', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 13, 'font-weight': 800 });
    svg += text(126, 138, 'Nₐ = 10¹⁸ cm⁻³', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text(336, 118, 'Depletion Region (거의 전부 n-side!)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 11, 'font-weight': 800 });
    svg += text(336, 140, '+ + + + + + + + +', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 12, 'font-weight': 800 });
    svg += text(536, 118, 'Neutral n-side', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 11.5, 'font-weight': 800 });
    svg += text(536, 138, 'Nd = 10¹⁶ cm⁻³', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 700 });

    svg += doubleArrowH(210, 456, 202, 'var(--color-fermi)', 's51e');
    svg += text(333, 222, 'W ≈ 0.326 μm, xₙ ≈ 0.323 μm  (xₚ ≈ 0.0032 μm = 3.2 nm!)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.6, 'font-weight': 800 });

    // Key constants & unit-trap warning card
    svg += el('rect', { x: 34, y: 248, width: 592, height: 160, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(50, 274, 'One-Sided Abrupt Junction (Nₐ ≫ Nd) 핵심 단축 공식:', { fill: 'var(--color-electron)', 'font-size': 11.5, 'font-weight': 800 });
    svg += text(50, 302, '• 1/Nₐ + 1/Nd ≈ 1/Nd  →  공핍층 폭 W는 도핑이 약한 쪽(Nd)이 99% 결정!', { fill: 'var(--color-text)', 'font-size': 10.8, 'font-weight': 700 });
    svg += text(50, 330, '• 상수 체크: εₛ = 11.8 × 8.854×10⁻¹⁴ = 1.045×10⁻¹² F/cm', { fill: 'var(--color-text-sub)', 'font-size': 10.5 });
    svg += text(50, 358, '• 단위 주의: 결과를 cm로 구한 뒤 × 10⁴ 하면 μm 단위!', { fill: 'var(--color-fermi)', 'font-size': 10.8, 'font-weight': 800 });
    svg += text(50, 386, '• 최대 전기장 검산: 삼각형 면적 V₀ = ½ · |ℰ₀| · W  →  |ℰ₀| = 2V₀ / W', { fill: 'var(--color-positive)', 'font-size': 10.8, 'font-weight': 800 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Abrupt p+ n Junction Worked Example Setup">${svg}</svg>`;
  }

  SSD.slides['5-1E'] = {
    id: '5-1E',
    chapter: 'Ch. 5 Worked Example',
    shortCode: '5-1E',
    title: '[단계별 예제] p⁺-n 접합 V₀, W, xₚ, xₙ, |ℰ₀| 계산',
    subtitle: '박하민 2–3주차 핵심 계산 · One-Sided Abrupt Junction',
    defaultState: { step: 1 },
    render(state) {
      const stepsHtml = SSD.renderStepExample(
        {
          steps: [
            {
              title: 'Contact Potential V₀ 계산',
              tex: 'V_0 = 0.0259\\ln\\!\\left(\\frac{10^{18}\\cdot 10^{16}}{(1.5\\times 10^{10})^2}\\right) = 0.0259\\ln(4.44\\times 10^{13}) \\approx 0.814\\,\\text{V}',
              note: '암산 검산: 10¹⁸/nᵢ(≈8 dec) + 10¹⁶/nᵢ(≈6 dec) ≈ 13.6 dec × 0.06 V ≈ 0.82 V!',
            },
            {
              title: 'Depletion Width W 계산 (Nₐ ≫ Nd 근사)',
              tex: 'W \\approx \\sqrt{\\frac{2\\varepsilon_s V_0}{q N_d}} = \\sqrt{\\frac{2(1.045\\times 10^{-12})(0.814)}{(1.6\\times 10^{-19})(10^{16})}} = 3.26\\times 10^{-5}\\,\\text{cm}',
              note: 'μm로 환산하면 W ≈ 0.326 μm (326 nm)입니다.',
            },
            {
              title: '양쪽 침투 폭 xₙ, xₚ 분리 (xₚNₐ = xₙNd)',
              tex: 'x_n = W\\frac{N_a}{N_a+N_d} \\approx 0.323\\,\\mu\\text{m}, \\quad x_p = \\frac{N_d}{N_a}x_n = 3.2\\,\\text{nm}',
              note: '도핑이 100배 높은 p⁺ 쪽은 1/100 두께(3.2 nm)만 공핍됩니다!',
            },
            {
              title: '최대 내부 전기장 |ℰ₀| 계산 (삼각형 면적 공식)',
              tex: '|\\mathcal{E}_0| = \\frac{2V_0}{W} = \\frac{2(0.814\\,\\text{V})}{3.26\\times 10^{-5}\\,\\text{cm}} \\approx 4.99\\times 10^4\\,\\text{V/cm} = 49.9\\,\\text{kV/cm}',
              note: 'Si 항복 임계 전기장(~300 kV/cm)보다 낮아 열평형에서 안정합니다.',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">5-1E</span>
            <h1 class="slide-title">[단계별 예제] p⁺-n 접합 V₀, W, xₚ, xₙ, |ℰ₀| 계산</h1>
          </div>
          <span class="slide-subtitle">Ch. 5 Practice · 박하민 2–3주차 시험 단골 유형</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="5-1E Abrupt p+-n Junction Worked Example">${buildSlide51ESVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">Step 4의 |ℰ₀| = 2V₀/W 공식은 시험장에서 10초 만에 검산하는 꿀팁!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">${stepsHtml}</div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '시험에서 p⁺-n(한쪽 도핑이 100배 이상)이 나오면 <strong>"무조건 약하게 도핑된 쪽이 공핍층을 다 먹는다"</strong>고 먼저 외치고 시작하면 실수가 0%가 됩니다.',
      pitfalls: ['<strong>|ℰ₀| = 2V₀ / W 이유:</strong> 전기장 그래프가 밑변 W, 높이 |ℰ₀|인 삼각형이고, 전기장을 적분한 넓이가 곧 V₀(= ½·W·|ℰ₀|)이기 때문입니다!'],
      qa: [{ q: 'Q. 여기에 역방향 전압 V_R = 4.0 V를 걸면 공핍층 폭 W는 약 몇 배가 될까요?', a: 'W ∝ √(V₀ + V_R) 이므로 √((0.814 + 4.0) / 0.814) ≈ √5.9 ≈ 2.43배 넓어집니다.' }],
    },
  };

  /* ========================================================================
     SLIDE 5-2B: Minority Carrier Injection Profile (Δp_n(x), Δn_p(x))
     ======================================================================== */
  function buildSlide52BSVG(state) {
    const { el, text, badge, standardDefs, polylinePath, areaPath } = SSD.svg;
    const va = state.injV; // 0.30 to 0.70 V
    const ampScale = Math.min(1.0, Math.exp((va - 0.70) / 0.14)); // smooth visual exponential scale

    let svg = standardDefs('s52b');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 286, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 29, `(a) Forward Bias (V = +${va.toFixed(2)} V) Excess Minority Carrier Profile`, { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const xL = 44;
    const xP = 282;
    const xN = 378;
    const xR = 626;
    const yB = 252;
    const yT = 62;

    // Depletion column
    svg += el('rect', { x: xP, y: yT, width: xN - xP, height: yB - yT, fill: 'var(--color-depletion)', stroke: 'var(--color-depletion-stroke)', 'stroke-width': 1, 'stroke-dasharray': '4 3' });
    svg += text((xP + xN) / 2, yT + 18, 'Depletion W', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });

    // Baseline
    svg += el('line', { x1: xL, y1: yB, x2: xR + 6, y2: yB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s52b-arr-axis)' });
    svg += text(xP, yB + 16, '-xₚ', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(xN, yB + 16, '+xₙ', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });

    // Injected excess holes in n-side (right of xN): Δp_n(x_n) = p_n0*(e^(qV/kT)-1) decaying with L_p
    const hPeak = Math.max(12, ampScale * 158);
    const pPts = [];
    for (let i = 0; i <= 50; i++) {
      const u = i / 50;
      const px = xN + u * (xR - xN);
      const val = hPeak * Math.exp(-u * 3.4);
      pPts.push([px, yB - val]);
    }
    svg += el('path', { d: areaPath(pPts, yB), fill: 'var(--color-hole-soft)', stroke: 'none' });
    svg += el('path', { d: polylinePath(pPts), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.6 });
    svg += el('circle', { cx: xN, cy: (yB - hPeak).toFixed(1), r: 4.5, fill: 'var(--color-hole)' });
    svg += text(xN + 12, Math.max(88, Math.min(182, yB - hPeak - 10)), 'Δp(xₙ) = p_n0(e^(qV/kT)-1)', { fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += text(530, 236, 'e^(-x/Lₚ) 확산·재결합', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 700 });

    // Injected excess electrons in p-side (left of xP): Δn_p(-x_p) decaying with L_n (smaller if p+ > n)
    const ePeak = Math.max(8, hPeak * 0.62);
    const nPts = [];
    for (let i = 0; i <= 50; i++) {
      const u = i / 50;
      const px = xP - u * (xP - xL);
      const val = ePeak * Math.exp(-u * 3.2);
      nPts.push([px, yB - val]);
    }
    svg += el('path', { d: areaPath(nPts.slice().reverse(), yB), fill: 'var(--color-electron-soft)', stroke: 'none' });
    svg += el('path', { d: polylinePath(nPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.6 });
    svg += el('circle', { cx: xP, cy: (yB - ePeak).toFixed(1), r: 4.5, fill: 'var(--color-electron)' });
    svg += text(xP - 10, Math.max(106, Math.min(182, yB - ePeak - 10)), 'Δn(-xₚ) = n_p0(e^(qV/kT)-1)', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(124, 236, 'e^(x/Lₙ) 확산·재결합', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 700 });

    // === BOTTOM PANEL: How Total Diode Current I is Constant Everywhere ===
    svg += el('rect', { x: 10, y: 308, width: 640, height: 120, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 326, '(b) 총 전류 I = I_p(xₙ) + I_n(-xₚ): 소수 캐리어 확산 → 재결합 → 다수 캐리어 보충!', { fill: 'var(--color-text-sub)', 'font-size': 10.6, 'font-weight': 800 });

    // Show constant I_total = I_n(x) + I_p(x)
    const cyT = 344;
    const cyB = 412;
    svg += el('line', { x1: 60, y1: cyT, x2: 610, y2: cyT, stroke: 'var(--color-fermi)', 'stroke-width': 2.4 });
    svg += text(335, cyT - 5, 'I_total = I_n(x) + I_p(x) = const (전 구간 일정!)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    // Hole current dominant in p-side, decays exponentially in n-side
    svg += el('path', { d: `M60,${cyT + 4} L282,${cyT + 14} L378,${cyT + 14} Q450,${cyB - 14} 610,${cyB - 3}`, fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.2 });
    // Electron current dominant in n-side, decays exponentially in p-side
    svg += el('path', { d: `M610,${cyT + 4} L378,${cyB - 14} L282,${cyB - 14} Q200,${cyB - 8} 60,${cyB - 3}`, fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.2 });
    svg += text(130, 386, 'p-side: 정공 다수전류 지배', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(536, 386, 'n-side: 전자 다수전류 지배', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.5, 'font-weight': 800 });

    const boost = Math.exp(va / 0.02585).toExponential(1);
    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Forward Bias Minority Carrier Injection Profile and Current Continuity">${svg}</svg>`,
      metrics: { va: `+${va.toFixed(2)} V`, factor: `${boost}×`, area: 'Q_p ∝ I·τₚ' },
    };
  }

  SSD.slides['5-2B'] = {
    id: '5-2B',
    chapter: 'Ch. 5 Deep Dive (3–4주차)',
    shortCode: '5-2B',
    title: 'Minority Carrier Injection & I₀ 유도 직관',
    subtitle: '박하민 3–4주차 핵심 · Law of the Junction · 전류 연속성',
    defaultState: { injV: 0.60 },
    render(state) {
      const { svg, metrics } = buildSlide52BSVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">5-2B</span>
            <h1 class="slide-title">Minority Carrier Injection &amp; Ideal Diode 유도</h1>
          </div>
          <span class="slide-subtitle">Ch. 5 Deep Dive · 박하민 3주차 · Streetman §5.3.2</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="5-2B Minority Carrier Injection & Current Continuity">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s52b-v">Forward Bias V</label>
                <input id="s52b-v" class="ctrl-slider" type="range" min="0.30" max="0.70" step="0.02" value="${state.injV}" data-bind="injV" />
                <span class="ctrl-value">${metrics.va}</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Law of the Junction &amp; Saturation Current I₀</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\Delta p(x_n) = p_{n0}\\!\\left(e^{qV/kT} - 1\\right)"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="I_0 = qA\\!\\left(\\frac{D_p}{L_p}p_{n0} + \\frac{D_n}{L_n}n_{p0}\\right) = qA n_i^2\\!\\left(\\frac{D_p}{L_p N_d} + \\frac{D_n}{L_n N_a}\\right)"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Forward V</span><span class="metric-v" style="color:var(--color-positive)">${metrics.va}</span></div>
              <div class="metric-chip"><span class="metric-k">exp(qV/kT)</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.factor}</span></div>
              <div class="metric-chip"><span class="metric-k">Stored Charge</span><span class="metric-v" style="color:var(--color-hole)">${metrics.area}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-hole"><strong>Law of the Junction:</strong> 순방향 전압 V가 걸리면 공핍층 경계(+xₙ, -xₚ)의 소수 캐리어 농도가 평형값의 <span class="math" data-tex="e^{qV/kT}"></span>배로 솟구친다.</li>
              <li class="bullet-item"><strong>지수 감쇠 확산:</strong> 경계에 쌓인 소수 캐리어는 중성 영역으로 <span class="math" data-tex="e^{-x/L_p}"></span> 형태로 퍼지며 재결합하고, 경계면의 <strong>농도 기울기</strong>가 곧 확산 전류가 된다.</li>
              <li class="bullet-item accent-fermi"><strong>I₀의 도핑 반비례:</strong> <span class="math" data-tex="p_{n0}=n_i^2/N_d"></span>이므로, <strong>p⁺-n 접합(Nₐ ≫ Nd)</strong>에서는 거의 모든 순방향 전류가 <strong>p⁺→n 정공 주입</strong>으로 구성된다(BJT 설계의 핵심!).</li>
              <li class="bullet-item accent-pos"><strong>축적 전하 면적:</strong> 그래프 아래 색칠된 면적(Q_p)이 바로 5-3의 <strong>Diffusion Capacitance C_d</strong>와 <strong>Reverse Recovery t_sd</strong>의 정체다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '왜 Ideal Diode 식 앞에 복잡한 $I_0 = qA(\\frac{D_p}{L_p}p_{n0} + \\frac{D_n}{L_n}n_{p0})$가 붙는지 한눈에 이해시키는 슬라이드입니다. 공핍층 끝에서 소수 캐리어 둑을 $e^{qV/kT}$만큼 쌓아놓으니, 그 경사면($\\Delta p / L_p$)을 타고 확산 전류가 흘러내리는 것입니다!',
      pitfalls: ['<strong>"중성 영역에서 소수 캐리어가 재결합해 사라지면 전류가 줄어드나요?"</strong> → 절대 아닙니다! 사라진 정공만큼 오른쪽 전극에서 다수 전자가 공급되어 <em>모든 단면에서 총 전류 I = I_p + I_n은 완벽히 일정</em>합니다.'],
      qa: [{ q: 'Q. p⁺-n 다이오드에서 순방향 전류의 대부분은 전자 전류일까요, 정공 전류일까요?', a: '정공 전류입니다! p_n0 = nᵢ²/Nd가 n_p0 = nᵢ²/Nₐ보다 훨씬 크므로 도핑이 높은 p⁺에서 낮은 n쪽으로 주입되는 정공이 압도적입니다.' }],
    },
  };

  /* ========================================================================
     SLIDE 5-2D: Deviations from Simple Theory (Prof. Hamin Park Week 5!)
     ======================================================================== */
  function buildSlide52DSVG() {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    let svg = standardDefs('s52d');

    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, 'Real vs. Ideal Semi-Log Forward I-V: 4 Physical Regimes (박하민 5주차 핵심!)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const pxL = 78;
    const pxR = 626;
    const pyT = 58;
    const pyB = 342;
    const mapX = scaleLinear([0, 1.0], [pxL, pxR]);
    const mapY = scaleLinear([-12, -1], [pyB, pyT]);

    // 4 vertical regime bands!
    const bands = [
      { v1: 0, v2: 0.28, label: '① Recomb (n≈2)', color: 'var(--color-oxide)', bg: 'var(--color-oxide-soft)' },
      { v1: 0.28, v2: 0.62, label: '② Ideal (n≈1)', color: 'var(--color-positive)', bg: 'var(--color-positive-soft)' },
      { v1: 0.62, v2: 0.80, label: '③ High-Inj (n≈2)', color: 'var(--color-fermi)', bg: 'var(--color-fermi-soft)' },
      { v1: 0.80, v2: 1.0, label: '④ Ohmic Loss', color: 'var(--color-hole)', bg: 'var(--color-hole-soft)' },
    ];
    bands.forEach((b) => {
      const x1 = mapX(b.v1);
      const x2 = mapX(b.v2);
      svg += el('rect', { x: x1.toFixed(1), y: pyT, width: (x2 - x1).toFixed(1), height: pyB - pyT, fill: b.bg, opacity: 0.35 });
      svg += text((x1 + x2) / 2, pyT + 16, b.label, { 'text-anchor': 'middle', fill: b.color, 'font-size': 9.8, 'font-weight': 800 });
    });

    // Axes & ticks
    svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 6, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s52d-arr-axis)' });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxL, y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s52d-arr-axis)' });
    [0.2, 0.4, 0.6, 0.8, 1.0].forEach((v) => {
      svg += text(mapX(v), pyB + 15, `${v.toFixed(1)}V`, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5 });
    });
    [-11, -9, -7, -5, -3, -1].forEach((e) => {
      svg += text(pxL - 6, mapY(e) + 3.5, `10^${e}`, { 'text-anchor': 'end', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    });
    svg += text(pxR, pyB + 30, 'Applied Forward Voltage V_a (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 700 });
    svg += text(pxL + 6, pyT - 4, 'log₁₀ I (A)', { fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 800 });

    // Ideal n=1 straight dashed line (slope 1/0.0595 dec/V)
    const idealPts = [];
    for (let i = 0; i <= 60; i++) {
      const v = (0.72 * i) / 60;
      const logI = -12 + v / 0.06;
      if (logI <= -1) idealPts.push([mapX(v), mapY(logI)]);
    }
    svg += el('path', { d: polylinePath(idealPts), fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' });

    // Realistic 4-regime composite curve:
    // Recombination (n=2, larger prefactor 1e-10) + Ideal Diffusion (n=1, 1e-12) limited by High-level injection (n=2) + Series R=15 ohm!
    const realPts = [];
    for (let i = 0; i <= 120; i++) {
      const vj = (0.86 * i) / 120;
      const iRec = 2e-10 * Math.exp(vj / (2 * 0.02585));
      const iDiffLow = 1e-12 * Math.exp(vj / 0.02585);
      const iHigh = 1e-7 * Math.exp(vj / (2 * 0.02585));
      const iDiff = (iDiffLow * iHigh) / (iDiffLow + iHigh); // smooth knee from n=1 to n=2
      const iTot = iRec + iDiff;
      const va = vj + iTot * 4.5; // Ohmic series resistance voltage drop I*(Rp+Rn)!
      if (va <= 1.0 && Math.log10(iTot) <= -1.05) {
        realPts.push([mapX(va), mapY(Math.log10(iTot))]);
      }
    }
    svg += el('path', { d: polylinePath(realPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.8 });

    // Annotations along curve
    svg += text(mapX(0.14), mapY(-7.7), '공핍층 재결합\n(120mV/dec)', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9.2, 'font-weight': 800 });
    svg += text(mapX(0.47), mapY(-4.5), '이상 확산 (60mV/dec)', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(mapX(0.90), mapY(-2.3), '직렬 저항\nV=Vₐ-I·R_s', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.4, 'font-weight': 800 });

    // Bottom Strip: Limiting V_F < Eg/q & Reverse Generation
    svg += el('rect', { x: 24, y: 374, width: 612, height: 42, rx: 7, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(330, 392, '① 순방향 한계 전압 < E_g/q (Ge 0.7V · Si 1.1V · GaAs 1.4V)   |   ② 역방향 누설: 공핍층 생성 → I_R ∝ W ∝ √|V|', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(330, 409, '③ Graded(확산) 접합: 선형 도핑 → C_j ∝ (V₀-V)⁻¹/³ (Abrupt는 -1/2승)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Real Diode Semi-Log IV 4 Regimes: Recombination, Ideal, High-Level Injection, and Ohmic Loss">${svg}</svg>`;
  }

  SSD.slides['5-2D'] = {
    id: '5-2D',
    chapter: 'Ch. 5 Deep Dive (5주차)',
    shortCode: '5-2D',
    title: 'Deviations from Simple Theory (실제 다이오드)',
    subtitle: '박하민 5주차 3–11p · Ideality Factor n · High-Level · Ohmic Loss',
    render() {
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">5-2D</span>
            <h1 class="slide-title">Deviations from Simple Theory (실제 다이오드 편차)</h1>
          </div>
          <span class="slide-subtitle">박하민 5주차 3–11p · Streetman §5.6</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="5-2D Real Diode 4-Regime Semi-Log I-V">${buildSlide52DSVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">Semi-Log 그래프에서 기울기가 n=2 → n=1 → n=2 → 포화로 변하는 4구간!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Non-Ideal Diode Equation &amp; Series Resistance</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="I = I_0'\\!\\left(e^{qV/nkT} - 1\\right), \\quad n = 1 \\sim 2"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="V = V_a - I(R_p + R_n)"></div>
                <span class="eq-tag">High-Inj: Δnₚ = nᵢ e^(qV/2kT)</span>
              </div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>① 저전압 공핍층 재결합 (n ≈ 2):</strong> 중성 영역 확산보다 공핍층(W) 내부 재결합이 커져 <span class="math" data-tex="I \\propto e^{qV/2kT}"></span> (120 mV/dec)로 완만하다.</li>
              <li class="bullet-item accent-pos"><strong>② 중간 전압 이상 영역 (n ≈ 1):</strong> 정상 확산 전류가 지배하며 교과서적인 <strong>60 mV/dec</strong> 직선을 그린다.</li>
              <li class="bullet-item accent-fermi"><strong>③ High-Level Injection (n ≈ 2):</strong> 주입 농도가 다수 캐리어에 필적하면(<span class="math" data-tex="\\Delta n \\approx \\Delta p \\gg p_0"></span>) 다시 <span class="math" data-tex="e^{qV/2kT}"></span>로 꺾인다.</li>
              <li class="bullet-item accent-hole"><strong>④ Ohmic Loss &amp; 역방향 생성:</strong> 고전류에서는 직렬 저항 <span class="math" data-tex="I(R_p+R_n)"></span> 전압 강하로 곡선이 눕고, 역방향에서는 공핍층 열생성 때문에 누설 전류가 <span class="math" data-tex="W \\propto \\sqrt{|V|}"></span>에 비례해 증가한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '박하민 교수님 5주차 강의의 절반이 바로 이 "이상적 공식이 실제 다이오드에서 왜 어긋나는가"입니다. 4개 구간의 원인(저전압=공핍층 재결합, 중전압=이상확산, 고전압=High-level 주입, 초고전류=직렬저항)을 순서대로 짚어주면 시험 서술형 완벽 대비!',
      pitfalls: ['<strong>왜 High-Level Injection에서 갑자기 2kT가 되나요?</strong> → $pn = n_i^2 e^{qV/kT}$에서 고주입이면 $p \\approx n \\approx \\Delta n$이므로 $(\\Delta n)^2 = n_i^2 e^{qV/kT} \\Rightarrow \\Delta n = n_i e^{qV/2kT}$로 루트가 씌워지기 때문입니다! (5주차 5p 유도)'],
      qa: [{ q: 'Q. 실리콘 다이오드 양단에 순방향 전압을 아무리 높여도 접합 전압 V가 1.1 V를 넘기 어려운 이유는?', a: '내부 장벽 V₀가 최대 E_g/q(Si ≈ 1.1 V) 수준이므로, V가 V₀에 근접하면 장벽이 평탄해져 남은 외부 전압은 전부 중성 영역의 직렬 저항(Ohmic Loss)에 걸리기 때문입니다.' }],
    },
  };

  /* ========================================================================
     SLIDE 5-3E: Worked Example — Zener Regulator & Cj / tsd Calculation
     ======================================================================== */
  function buildSlide53ESVG() {
    const { el, text, badge, standardDefs } = SSD.svg;
    let svg = standardDefs('s53e');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(24, 32, 'Application Example: Zener Voltage Regulator (4주차 3p) & Junction C_j', { fill: 'var(--color-fermi)', 'font-size': 11.6, 'font-weight': 800 });

    // Zener Circuit Schematic (top half)
    svg += el('rect', { x: 26, y: 48, width: 608, height: 184, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    // Source E = 12V -> Resistor R = 1 kOhm -> Zener Diode (Vbr = 5.0 V) in reverse -> GND
    svg += el('circle', { cx: 112, cy: 142, r: 24, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 2 });
    svg += text(112, 138, 'E = 12 V', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(112, 152, '(+ / −)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });

    svg += el('path', { d: 'M112,118 L112,86 L216,86', fill: 'none', stroke: 'var(--color-text)', 'stroke-width': 2 });
    // Resistor box R = 1 kOhm
    svg += el('rect', { x: 216, y: 74, width: 88, height: 24, rx: 4, fill: 'var(--color-fermi-soft)', stroke: 'var(--color-fermi)', 'stroke-width': 1.8 });
    svg += text(260, 90, 'R = 1 kΩ', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += el('path', { d: 'M304,86 L432,86 L432,120', fill: 'none', stroke: 'var(--color-text)', 'stroke-width': 2 });

    // Zener diode symbol pointing UP (reverse biased!)
    svg += el('polygon', { points: '416,154 448,154 432,124', fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 2 });
    svg += el('path', { d: 'M412,118 L418,124 L446,124 L452,130', fill: 'none', stroke: 'var(--color-oxide)', 'stroke-width': 2.2 });
    svg += el('path', { d: 'M432,154 L432,196 L112,196 L112,166', fill: 'none', stroke: 'var(--color-text)', 'stroke-width': 2 });

    // Output V_out node
    svg += el('line', { x1: 432, y1: 86, x2: 530, y2: 86, stroke: 'var(--color-positive)', 'stroke-width': 2 });
    svg += el('circle', { cx: 530, cy: 86, r: 4, fill: 'var(--color-positive)' });
    svg += text(538, 90, 'V_out = 5.0 V', { fill: 'var(--color-positive)', 'font-size': 11, 'font-weight': 800 });
    svg += text(486, 144, 'Zener\nV_br = 5.0 V', { fill: 'var(--color-oxide)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(364, 76, 'I_Z →', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });

    // Bottom: Varactor Cj & Reverse Recovery given values
    svg += el('rect', { x: 26, y: 248, width: 608, height: 160, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(42, 274, '연계 계산 2가지 (박하민 4주차 핵심 공식 적용):', { fill: 'var(--color-electron)', 'font-size': 11.2, 'font-weight': 800 });
    svg += text(42, 304, '• Part A (Zener 회로): 입력 E = 12 V, 직렬저항 R = 1 kΩ, Zener V_br = 5.0 V 일 때 역전류 I_Z?', { fill: 'var(--color-text)', 'font-size': 10.4, 'font-weight': 700 });
    svg += text(42, 334, '• Part B (Varactor C_j): V = 0 V일 때 C_j0 = 20 pF (V₀ = 0.8 V). V = -7.2 V 인가 시 C_j는?', { fill: 'var(--color-text)', 'font-size': 10.4, 'font-weight': 700 });
    svg += text(42, 364, '• Part C (Switching t_sd): 정공 수명 τₚ = 10 ns, I_F = I_R 조건으로 급격히 껐을 때 t_sd는?', { fill: 'var(--color-text)', 'font-size': 10.4, 'font-weight': 700 });
    svg += text(42, 394, '→ 세 문제 모두 공식의 비례 관계만 정확히 알면 1분 안에 깔끔하게 풀립니다!', { fill: 'var(--color-positive)', 'font-size': 10.4, 'font-weight': 800 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Zener Voltage Regulator Circuit and Capacitance/Recovery Practice">${svg}</svg>`;
  }

  SSD.slides['5-3E'] = {
    id: '5-3E',
    chapter: 'Ch. 5 Worked Example',
    shortCode: '5-3E',
    title: '[단계별 예제] Zener 회로 · C_j(V) · t_sd 계산',
    subtitle: '박하민 4주차 응용 3종 세트',
    defaultState: { step: 1 },
    render(state) {
      const stepsHtml = SSD.renderStepExample(
        {
          steps: [
            {
              title: 'Part A: Zener 정전압 회로 전류 (4주차 3p 공식)',
              tex: 'I_Z = \\frac{E - V_{br}}{R} = \\frac{12 - 5.0}{1\\,\\text{k}\\Omega} = 7.0\\,\\text{mA}',
              note: '저항 R이 없으면 항복 시 과전류로 소자가 타버리므로 직렬 제한 저항 R이 필수입니다!',
            },
            {
              title: 'Part B: 역방향 전압에 따른 C_j 비율 계산',
              tex: 'C_j(V) = \\frac{C_{j0}}{\\sqrt{1 - V/V_0}} = \\frac{20\\,\\text{pF}}{\\sqrt{1 - (-7.2)/0.8}} = \\frac{20}{\\sqrt{10}} \\approx 6.32\\,\\text{pF}',
              note: '부호 주의! 역방향이므로 V = -7.2 V를 대입해야 (1 + 9 = 10)으로 C_j가 감소합니다.',
            },
            {
              title: 'Part C: Step Turn-Off Storage Delay Time (t_sd)',
              tex: 't_{sd} \\approx \\tau_p \\ln\\!\\left(1 + \\frac{I_F}{I_R}\\right) = (10\\,\\text{ns})\\ln(1+1) = 6.93\\,\\text{ns}',
              note: '축적 전하를 빼내는 시간 t_sd는 수명 τₚ에 비례합니다(고속 스위칭엔 τₚ를 줄임).',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">5-3E</span>
            <h1 class="slide-title">[단계별 예제] Zener 회로 · C_j(V) · Reverse Recovery</h1>
          </div>
          <span class="slide-subtitle">Ch. 5 Practice · 박하민 4주차 공식 3종 적용</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="5-3E Zener Regulator & Cj/tsd Practice">${buildSlide53ESVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">Part B에서 V에 음수(-7.2V)를 넣는 부호 실수에 꼭 주의하세요!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">${stepsHtml}</div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: 'Zener는 "역방향에서 5V 댐을 고정해 주는 전압 안정기", Varactor는 "전압으로 용량을 바꾸는 튜닝 커패시터"라는 회로 응용을 짚어주면 물리전자가 전자회로와 연결됩니다!',
      pitfalls: ['<strong>C_j 공식 부호 함정:</strong> $C_j \\propto (V_0 - V)^{-1/2}$에서 역방향 전압 $V_R > 0$을 쓸 때는 $(V_0 + V_R)^{-1/2}$가 됩니다.'],
      qa: [{ q: 'Q. 입력 전압 E가 12 V에서 15 V로 흔들려도 출력 V_out은 왜 5.0 V로 유지되나요?', a: 'Zener 항복 구간은 I-V가 거의 수직이어서 전류만 7mA→10mA로 늘어나고 양단 전압은 5.0 V에 고정되기 때문입니다.' }],
    },
  };

  /* ========================================================================
     SLIDE 6-0: MOSCAP Work Function (Phi_ms), V_FB & Band Guidelines (Week 6!)
     ======================================================================== */
  function buildSlide60SVG(state) {
    const { el, text, badge, standardDefs, doubleArrowV } = SSD.svg;
    const mode = state.mosStep; // 'before' | 'eq' | 'flatband'
    let svg = standardDefs('s60');

    svg += el('rect', { x: 10, y: 10, width: 640, height: 294, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    const titleMap = {
      before: '(a) 접촉 전 (Before Contact): Φ_m < Φ_s (n⁺-Poly on p-Si, Φ_ms = -0.95 eV)',
      eq: '(b) 열평형 접촉 (V_G = 0): E_F 수평 정렬 → Si 표면이 저절로 아래로 굽음(공핍)!',
      flatband: '(c) Flat-Band 인가 (V_G = V_FB = Φ_ms < 0): 반도체 밴드가 완전히 평평해짐!',
    };
    svg += text(22, 29, titleMap[mode], { fill: 'var(--color-fermi)', 'font-size': 10.6, 'font-weight': 800 });

    const mxL = 56;
    const mxR = 176;
    const oxL = mode === 'before' ? 206 : 176;
    const oxR = mode === 'before' ? 306 : 276;
    const sxL = mode === 'before' ? 336 : 276;
    const sxR = 594;

    // Vacuum level reference at top (y=58 when flat)
    if (mode === 'before') {
      svg += el('line', { x1: mxL, y1: 58, x2: sxR, y2: 58, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
      svg += text(mxL - 6, 62, 'E_vac', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.8, 'font-weight': 700 });
      // Metal (Phi_m = 4.05 eV -> yEFm = 160)
      svg += el('rect', { x: mxL, y: 160, width: mxR - mxL, height: 122, fill: 'url(#s60-hatch-metal)', stroke: 'var(--color-metal)', 'stroke-width': 1.5 });
      svg += el('line', { x1: mxL, y1: 160, x2: mxR, y2: 160, stroke: 'var(--color-fermi)', 'stroke-width': 2.2 });
      svg += doubleArrowV(116, 60, 158, 'var(--color-fermi)', 's60');
      svg += text(124, 114, 'qΦₘ', { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(116, 272, 'Gate (n⁺-Poly)', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10, 'font-weight': 800 });

      // Oxide (q*chi_ox = 0.95 eV -> yOxTop = 82, Eg_ox = 9 eV -> yOxBot = 282)
      svg += el('rect', { x: oxL, y: 82, width: oxR - oxL, height: 200, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.8 });
      svg += text((oxL + oxR) / 2, 182, 'SiO₂\n(Eg=9eV)', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text((oxL + oxR) / 2, 74, 'qχ=0.95eV', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9, 'font-weight': 700 });

      // p-Si (q*chi_si = 4.05 eV -> yEc = 160, yEi = 198, yEFs = 224, yEv = 236)
      svg += el('line', { x1: sxL, y1: 160, x2: sxR, y2: 160, stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
      svg += el('line', { x1: sxL, y1: 198, x2: sxR, y2: 198, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
      svg += el('line', { x1: sxL, y1: 224, x2: sxR, y2: 224, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'stroke-dasharray': '6 3' });
      svg += el('line', { x1: sxL, y1: 236, x2: sxR, y2: 236, stroke: 'var(--color-hole)', 'stroke-width': 2.5 });
      svg += doubleArrowV(402, 60, 158, 'var(--color-electron)', 's60');
      svg += text(410, 114, 'qχ_Si=4.05eV', { fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });
      svg += doubleArrowV(518, 60, 222, 'var(--color-hole)', 's60');
      svg += text(526, 136, 'qΦₛ', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(sxR + 6, 164, 'Ec', { fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(sxR + 6, 228, 'EFs', { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(sxR + 6, 240, 'Ev', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    } else if (mode === 'eq') {
      // Equilibrium V_G = 0: EF flat at y=206 across M and S -> Oxide slopes steeply down right, Si bands bend down near interface!
      const yEF = 206;
      svg += el('rect', { x: mxL, y: yEF, width: mxR - mxL, height: 82, fill: 'url(#s60-hatch-metal)', stroke: 'var(--color-metal)', 'stroke-width': 1.5 });
      svg += el('line', { x1: mxL, y1: yEF, x2: sxR, y2: yEF, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'stroke-dasharray': '7 4' });
      // Slanted Oxide (steep slope ~ 3x Si surface slope!)
      svg += el('polygon', { points: `${oxL},86 ${oxR},122 ${oxR},286 ${oxL},250`, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.8 });
      svg += text((oxL + oxR) / 2, 186, 'SiO₂\nℰ_ox ≈ 3ℰ_Si', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9.8, 'font-weight': 800 });
      // Bent Si bands (downward at interface by 36px)
      svg += el('path', { d: `M${sxL},182 Q${sxL + 60},148 ${sxL + 150},146 L${sxR},146`, fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
      svg += el('path', { d: `M${sxL},220 Q${sxL + 60},186 ${sxL + 150},184 L${sxR},184`, fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
      svg += el('path', { d: `M${sxL},258 Q${sxL + 60},224 ${sxL + 150},222 L${sxR},222`, fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.5 });
      svg += text(116, 198, 'E_Fm = E_Fs (V_G = 0)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
      svg += text(446, 128, 'Φ_ms < 0 때문에 V_G=0에서도 자동 공핍!', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10.2, 'font-weight': 800 });
      svg += text(sxR + 6, 150, 'Ec', { fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(sxR + 6, 210, 'EF', { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(sxR + 6, 226, 'Ev', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    } else {
      // Flat-band: Apply negative V_G = V_FB = Phi_ms (-0.95V) -> lifts Metal E_Fm UP so Oxide & Si are 100% FLAT!
      const yEFm = 148;
      const yEFs = 216;
      svg += el('rect', { x: mxL, y: yEFm, width: mxR - mxL, height: 140, fill: 'url(#s60-hatch-metal)', stroke: 'var(--color-metal)', 'stroke-width': 1.5 });
      svg += el('line', { x1: mxL, y1: yEFm, x2: mxR, y2: yEFm, stroke: 'var(--color-fermi)', 'stroke-width': 2.2 });
      svg += el('rect', { x: oxL, y: 74, width: oxR - oxL, height: 214, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.8 });
      svg += text((oxL + oxR) / 2, 180, 'SiO₂\n(ℰ_ox = 0)', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 10.2, 'font-weight': 800 });

      // Flat Si bands!
      svg += el('line', { x1: sxL, y1: 148, x2: sxR, y2: 148, stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
      svg += el('line', { x1: sxL, y1: 186, x2: sxR, y2: 186, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
      svg += el('line', { x1: sxL, y1: yEFs, x2: sxR, y2: yEFs, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'stroke-dasharray': '6 3' });
      svg += el('line', { x1: sxL, y1: 226, x2: sxR, y2: 226, stroke: 'var(--color-hole)', 'stroke-width': 2.5 });

      // q*V_FB arrow showing E_Fm lifted above E_Fs by q|V_FB|
      svg += el('line', { x1: mxR, y1: yEFm, x2: 332, y2: yEFm, stroke: 'var(--color-fermi)', 'stroke-width': 1, 'stroke-dasharray': '3 2' });
      svg += doubleArrowV(316, yEFm + 2, yEFs - 2, 'var(--color-positive)', 's60');
      svg += text(326, (yEFm + yEFs) / 2 + 4, 'q|V_FB| = q|Φ_ms|', { fill: 'var(--color-positive)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(sxR + 6, 152, 'Ec (Flat!)', { fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
      svg += text(sxR + 6, yEFs + 4, 'EFs', { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(sxR + 6, 230, 'Ev', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    }

    // === BOTTOM STRIP: Prof. Park Week 6 p.11-12 Exact MOS Band Drawing Guidelines ===
    svg += el('rect', { x: 10, y: 314, width: 640, height: 114, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 334, '(d) 박하민 6주차 11–12p MOS Band Diagram 필수 4대 원칙', { fill: 'var(--color-electron)', 'font-size': 10.8, 'font-weight': 800 });
    svg += text(26, 358, '1. Si 내부 E_Fs는 항상 수평(전류 0)   |   2. Oxide 내부 전하 0 → 밴드는 직선 기울기', { fill: 'var(--color-text)', 'font-size': 10, 'font-weight': 700 });
    svg += text(26, 382, '3. Gauss 법칙: ε_ox·ℰ_ox = ε_Si·ℰ_Si  →  ℰ_ox ≈ 3·ℰ_Si (산화막 기울기가 3배 가파름!)', { fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    svg += text(26, 406, '4. Si–SiO₂ 장벽: 전자 3.1 eV, 정공 4.8 eV   |   게이트 전압: E_Fs - E_Fm = qV_G', { fill: 'var(--color-positive)', 'font-size': 10, 'font-weight': 800 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="MOSCAP Work Function, Equilibrium Band Bending, and Flat-Band Condition">${svg}</svg>`;
  }

  SSD.slides['6-0'] = {
    id: '6-0',
    chapter: 'Ch. 6 Deep Dive (6주차)',
    shortCode: '6-0',
    title: 'MOSCAP Work Function Φ_ms & Flat-Band V_FB',
    subtitle: '박하민 6주차 6–12p · 3.1eV/4.8eV 장벽 · ℰ_ox ≈ 3ℰ_Si',
    defaultState: { mosStep: 'flatband' },
    render(state) {
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">6-0</span>
            <h1 class="slide-title">MOSCAP Work Function (Φ_ms) &amp; Flat-Band (V_FB)</h1>
          </div>
          <span class="slide-subtitle">박하민 6주차 6–12p · Streetman §6.4.2</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="6-0 MOSCAP Work Function & Flat-Band Condition">${buildSlide60SVG(state)}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">MOS 밴드 단계</span>
              <div class="seg-group" role="group" aria-label="MOS Band Step">
                <button type="button" class="seg-btn ${state.mosStep === 'before' ? 'active' : ''}" data-set="mosStep:before">① 접촉 전</button>
                <button type="button" class="seg-btn ${state.mosStep === 'eq' ? 'active' : ''}" data-set="mosStep:eq">② V_G=0 열평형</button>
                <button type="button" class="seg-btn ${state.mosStep === 'flatband' ? 'active' : ''}" data-set="mosStep:flatband">③ V_G=V_FB 평탄</button>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Flat-Band Voltage &amp; Bulk Potential φ_F</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="V_{FB} = \\Phi_{ms} - \\frac{Q_f}{C_{ox}} = (\\Phi_m - \\Phi_s) - \\frac{Q_f}{C_{ox}}"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\phi_F = \\frac{kT}{q}\\ln\\!\\left(\\frac{N_a}{n_i}\\right)"></div>
                <div class="eq-math math" data-tex="\\mathcal{E}_{ox} = \\frac{\\varepsilon_{Si}}{\\varepsilon_{ox}}\\mathcal{E}_{Si} \\approx 3\\,\\mathcal{E}_{Si}"></div>
              </div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-fermi"><strong>Work Function 차이 (Φ_ms):</strong> 게이트 금속(또는 n⁺-Poly)과 p-Si의 일함수 차이 때문에 <span class="math" data-tex="V_G = 0"></span>에서도 반도체 표면이 미리 휘어 있다.</li>
              <li class="bullet-item accent-pos"><strong>Flat-Band Voltage (V_FB):</strong> 휘어진 반도체 밴드를 <strong>완전히 수평(Flat)</strong>으로 펴기 위해 게이트에 걸어주어야 하는 기준점 전압이다(<span class="math" data-tex="Q_f=0"></span>이면 <span class="math" data-tex="V_{FB} = \\Phi_{ms}"></span>).</li>
              <li class="bullet-item"><strong>Oxide 고정 전하 Q_f:</strong> 실제 Si–SiO₂ 계면에는 양전하 <span class="term-e">+Q_f</span>가 존재해 V_FB와 V_T를 음(-)의 방향으로 이동시킨다(<span class="math" data-tex="-Q_f/C_{ox}"></span>).</li>
              <li class="bullet-item accent-hole"><strong>유전율 3배 법칙:</strong> <span class="math" data-tex="\\varepsilon_{Si}/\\varepsilon_{ox} = 11.8/3.9 \\approx 3"></span>이므로 게이트 산화막 내부 전기장과 밴드 기울기는 Si 표면보다 항상 약 3배 가파르다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '체중계에 올라가기 전에 영점 조절(Tare)을 하듯, MOSCAP에서 <strong>"표면이 딱 평평해지는 영점 전압"이 바로 V_FB</strong>입니다! 그래서 바로 다음 6-1E의 $V_T$ 공식이 무조건 $V_{FB} + \\cdots$로 시작합니다.',
      pitfalls: ['<strong>게이트 전압 부호 규칙 (6주차 12p):</strong> $E_{Fs} - E_{Fm} = qV_G$! 양(+) 전압을 걸면 금속 $E_{Fm}$이 <em>아래</em>로 내려가고, 음(-) 전압($V_{FB} = -0.95\\text{ V}$)을 걸면 $E_{Fm}$이 <em>위</em>로 올라갑니다.'],
      qa: [{ q: 'Q. SiO₂ 계면에 양의 고정 전하(+Q_f)가 많아지면 nMOSFET의 문턱전압 V_T는 올라갈까요, 내려갈까요?', a: '내려갑니다(-Q_f/C_ox). 계면의 (+) 전하가 게이트 대신 미리 전자를 표면으로 끌어당겨 놓기 때문입니다!' }],
    },
  };

  /* ========================================================================
     SLIDE 6-1E: Prof. Hamin Park Week 7 Page 3 EXACT Worked Example!
     ======================================================================== */
  function buildSlide61ESVG() {
    const { el, text, badge, standardDefs } = SSD.svg;
    let svg = standardDefs('s61e');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, '★ 박하민 교수님 7주차 3페이지 대표 시험 예제 (그대로 풀이!)', { fill: 'var(--color-fermi)', 'font-size': 11.8, 'font-weight': 800 });

    // MOS cross-section with exact given parameters
    svg += el('rect', { x: 46, y: 54, width: 256, height: 42, rx: 4, fill: 'var(--color-metal-soft)', stroke: 'var(--color-metal)', 'stroke-width': 1.8 });
    svg += text(174, 79, 'n⁺-Polysilicon Gate (Φ_ms = -0.95 eV)', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 800 });

    svg += el('rect', { x: 46, y: 96, width: 256, height: 24, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.6 });
    svg += text(174, 112, 'SiO₂:  t_ox = 100 Å = 10⁻⁶ cm  (ε_ox = 3.9 ε₀)', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9.8, 'font-weight': 800 });

    svg += el('rect', { x: 46, y: 120, width: 256, height: 112, rx: 4, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.6 });
    svg += el('rect', { x: 46, y: 120, width: 256, height: 48, fill: 'var(--color-depletion)', stroke: 'var(--color-fermi)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
    svg += text(174, 148, 'Max Depletion W_m = ? (구하기)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(174, 198, 'p-type Si Substrate', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 800 });
    svg += text(174, 218, 'Nₐ = 5 × 10¹⁵ cm⁻³,  ε_si = 11.8 ε₀', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.2, 'font-weight': 700 });

    // Right side: Parameter & Unit Conversion Checklist
    svg += el('rect', { x: 324, y: 54, width: 310, height: 178, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(338, 78, '주어진 조건 & 필수 단위 변환 (cm 통일!):', { fill: 'var(--color-electron)', 'font-size': 11, 'font-weight': 800 });
    svg += text(338, 104, '• t_ox = 100 Å = 100 × 10⁻⁸ cm = 10⁻⁶ cm', { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(338, 128, '• Q_f = 0 (Assume no interface charges)', { fill: 'var(--color-text)', 'font-size': 10.4 });
    svg += text(338, 152, '• Φ_ms = -0.95 V  →  V_FB = -0.95 V', { fill: 'var(--color-text)', 'font-size': 10.4 });
    svg += text(338, 176, '• nᵢ = 1.5 × 10¹⁰ cm⁻³,  kT/q = 0.0259 V', { fill: 'var(--color-text-sub)', 'font-size': 10.2 });
    svg += text(338, 206, '구할 것: ① φ_F  ② W_m  ③ C_ox  ④ V_T', { fill: 'var(--color-positive)', 'font-size': 10.8, 'font-weight': 800 });

    // Bottom: Why V_T came out NEGATIVE (-0.20 V) insight!
    svg += el('rect', { x: 30, y: 250, width: 604, height: 160, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--color-positive)', 'stroke-width': 1.3 });
    svg += text(46, 276, '계산 전 물리적 직관 미리보기 (V_T 공식 3항 분해):', { fill: 'var(--color-positive)', 'font-size': 11.2, 'font-weight': 800 });
    svg += text(46, 304, 'V_T  =   V_FB (-0.95 V)   +   2φ_F (+0.658 V)   +   Q_d / C_ox (+0.097 V)', { fill: 'var(--color-fermi)', 'font-size': 11, 'font-weight': 800 });
    svg += text(46, 334, '• V_FB가 -0.95 V로 매우 크고 도핑(5×10¹⁵)이 낮아 최종 V_T = -0.20 V (음수!)가 됩니다.', { fill: 'var(--color-text)', 'font-size': 10.4, 'font-weight': 700 });
    svg += text(46, 360, '• 즉 V_G = 0 V에서도 이미 켜져 있는 Depletion-mode nMOS!', { fill: 'var(--color-hole)', 'font-size': 10.4, 'font-weight': 800 });
    svg += text(46, 388, '• 실무에서 양수(+0.4 V)로 올리려면 → 채널에 Boron(p-type) V_T Adjust Implant 추가!', { fill: 'var(--color-electron)', 'font-size': 10.4, 'font-weight': 800 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Prof Hamin Park Week 7 Worked Example Threshold Voltage Calculation">${svg}</svg>`;
  }

  SSD.slides['6-1E'] = {
    id: '6-1E',
    chapter: 'Ch. 6 Worked Example (7주차 3p)',
    shortCode: '6-1E',
    title: '[대표 예제] 박하민 7주차 V_T 5단계 완벽 풀이',
    subtitle: 'n⁺-Poly Gate nMOSFET · φ_F, W_m, C_ox, V_T 계산',
    defaultState: { step: 1 },
    render(state) {
      const stepsHtml = SSD.renderStepExample(
        {
          steps: [
            {
              title: 'Bulk Potential φ_F 계산',
              tex: '\\phi_F = \\frac{kT}{q}\\ln\\!\\left(\\frac{N_a}{n_i}\\right) = 0.0259\\ln\\!\\left(\\frac{5\\times 10^{15}}{1.5\\times 10^{10}}\\right) = 0.329\\,\\text{V}',
              note: 'Strong Inversion 표면 굽힘은 2φ_F = 0.658 V 입니다.',
            },
            {
              title: '최대 공핍층 폭 W_m 계산',
              tex: 'W_m = \\sqrt{\\frac{2\\varepsilon_{si}(2\\phi_F)}{q N_a}} = \\sqrt{\\frac{2(11.8)(8.85\\times 10^{-14})(0.658)}{(1.6\\times 10^{-19})(5\\times 10^{15})}} = 0.415\\,\\mu\\text{m}',
              note: '결과 4.15×10⁻⁵ cm = 0.415 μm (교수님 슬라이드와 소수점 셋째 자리까지 일치!).',
            },
            {
              title: '단위 면적당 산화막 정전용량 C_ox 계산',
              tex: 'C_{ox} = \\frac{\\varepsilon_{ox}}{t_{ox}} = \\frac{3.9\\times 8.85\\times 10^{-14}}{100\\times 10^{-8}\\,\\text{cm}} = 3.45\\times 10^{-7}\\,\\text{F/cm}^2',
              note: '가장 흔한 실수 포인트: 100 Å = 10 nm = 10⁻⁶ cm!',
            },
            {
              title: '공핍 전하 지지 전압 Q_d / C_ox 계산',
              tex: '\\frac{q N_a W_m}{C_{ox}} = \\frac{\\sqrt{2q\\varepsilon_{si}N_a(2\\phi_F)}}{C_{ox}} = \\frac{3.32\\times 10^{-8}}{3.45\\times 10^{-7}} \\approx 0.096\\,\\text{V}',
              note: 'W_m을 이미 구했다면 q·Nₐ·W_m / C_ox로 넣으면 계산이 훨씬 빠릅니다!',
            },
            {
              title: '최종 Threshold Voltage V_T 합산',
              tex: 'V_T = V_{FB} + 2\\phi_F + \\frac{qN_a W_m}{C_{ox}} = -0.95 + 0.658 + 0.096 = \\mathbf{-0.20\\,\\text{V}}',
              note: '박하민 7주차 3p 정답 V_T = -0.20 V 완벽 일치! (향후 Nₐ를 높여 양수 V_T로 조정)',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">6-1E</span>
            <h1 class="slide-title">[대표 예제] 박하민 7주차 V_T 단계별 풀이</h1>
          </div>
          <span class="slide-subtitle">물리전자2 7주차 3p 원문 예제 · 단위 변환 훈련</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="6-1E Prof. Park Week 7 Threshold Voltage Example">${buildSlide61ESVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">중간고사 1순위 단골 문제! 계산기로 직접 5단계를 눌러보며 검산해 보세요.</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">${stepsHtml}</div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '이 한 문제만 스스로 끝까지 풀 수 있으면 MOSFET 챕터 계산 문제의 80%는 끝난 셈입니다! Step 4에서 √(2qεNₐ·2φ_F)를 다시 계산하지 않고 <strong>q·Nₐ·W_m</strong>으로 쓰는 요령을 꼭 익혀두세요.',
      pitfalls: ['<strong>Å(옹스트롬) → cm 변환:</strong> $1\\text{ Å} = 10^{-8}\\text{ cm}$, $100\\text{ Å} = 10\\text{ nm} = 10^{-6}\\text{ cm}$!'],
      qa: [{ q: 'Q. 이 소자의 V_T(-0.20 V)를 +0.50 V(Enhancement-mode)로 올리려면 어떤 불순물을 채널에 주입해야 할까요?', a: 'p-type 불순물인 Boron(B)을 채널에 추가 주입(V_T Adjust Implant)해 Nₐ를 키우면 2φ_F와 Q_d/C_ox가 커져 V_T가 양수로 올라갑니다.' }],
    },
  };

  /* ========================================================================
     SLIDE 6-2B: Transfer Curve (I_D-V_G), g_m & Body Effect (Weeks 9-10)
     ======================================================================== */
  function buildSlide62BSVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const vg = state.trVg; // 0 to 2.0 V
    const Vt = 0.55;
    const kn = 2.0; // mA/V^2

    const idLin = vg > Vt ? kn * (vg - Vt) * 0.25 : 0; // low V_DS = 0.25 V
    const idSat = vg > Vt ? 0.5 * kn * Math.pow(vg - Vt, 2) : 0; // high V_DS = 1.8 V
    const gmSat = vg > Vt ? kn * (vg - Vt) : 0; // mS

    let svg = standardDefs('s62b');

    // === LEFT PANEL: Linear Transfer Curve I_D vs V_GS & Transconductance g_m ===
    svg += el('rect', { x: 10, y: 10, width: 314, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 29, '(a) Transfer Curve I_D–V_GS (Linear Scale)', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const lxL = 54;
    const lxR = 304;
    const lyT = 62;
    const lyB = 344;
    const mapX = scaleLinear([0, 2.0], [lxL, lxR]);
    const mapY = scaleLinear([0, 2.3], [lyB, lyT]);

    [0.5, 1.0, 1.5, 2.0].forEach((v) => {
      svg += el('line', { x1: mapX(v).toFixed(1), y1: lyT, x2: mapX(v).toFixed(1), y2: lyB, stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(mapX(v), lyB + 14, `${v.toFixed(1)}V`, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    });
    svg += el('line', { x1: lxL, y1: lyB, x2: lxR + 6, y2: lyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s62b-arr-axis)' });
    svg += el('line', { x1: lxL, y1: lyB, x2: lxL, y2: lyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s62b-arr-axis)' });
    svg += text(lxR, lyB + 28, 'V_GS (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 700 });
    svg += text(lxL + 6, lyT - 4, 'I_D (mA)', { fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 800 });

    const satPts = [];
    const linPts = [];
    for (let i = 0; i <= 70; i++) {
      const v = (2.0 * i) / 70;
      const isat = v > Vt ? 0.5 * kn * Math.pow(v - Vt, 2) : 0;
      const ilin = v > Vt ? kn * (v - Vt) * 0.25 : 0;
      satPts.push([mapX(v), mapY(Math.min(2.25, isat))]);
      linPts.push([mapX(v), mapY(Math.min(2.25, ilin))]);
    }
    svg += el('path', { d: polylinePath(satPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.6 });
    svg += el('path', { d: polylinePath(linPts), fill: 'none', stroke: 'var(--color-positive)', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' });

    // V_T extraction marker
    svg += el('circle', { cx: mapX(Vt).toFixed(1), cy: lyB, r: 4.5, fill: 'var(--color-fermi)' });
    svg += text(mapX(Vt), lyB - 10, 'V_T = 0.55V', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(mapX(1.52), mapY(1.85), 'Saturation\n∝(V_GS-V_T)²', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.6, 'font-weight': 800 });
    svg += text(mapX(1.68), mapY(0.45), 'Linear (저 V_DS)', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.4, 'font-weight': 800 });

    // Operating point
    svg += el('circle', { cx: mapX(vg).toFixed(1), cy: mapY(Math.min(2.25, idSat)).toFixed(1), r: 5.5, fill: 'var(--color-fermi)', stroke: 'var(--color-bg-svg)', 'stroke-width': 1.8 });
    svg += text(167, 408, `기울기 ∂I_D/∂V_GS = g_m = ${gmSat.toFixed(2)} mS`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.2, 'font-weight': 800 });

    // === RIGHT PANEL: Body Effect Plot (V_T vs sqrt(2*phi_F - V_B)) — Week 10 p.3! ===
    svg += el('rect', { x: 336, y: 10, width: 314, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 29, '(b) Body Effect 직선 그래프 (박하민 10주차 3p)', { fill: 'var(--color-text-sub)', 'font-size': 10.5, 'font-weight': 800 });

    const rxL = 382;
    const rxR = 632;
    const ryT = 66;
    const ryB = 336;
    const mapBX = scaleLinear([0.7, 2.2], [rxL, rxR]);
    const mapBY = scaleLinear([0.3, 1.3], [ryB, ryT]);

    svg += el('line', { x1: rxL, y1: ryB, x2: rxR + 6, y2: ryB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s62b-arr-axis)' });
    svg += el('line', { x1: rxL, y1: ryB, x2: rxL, y2: ryT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s62b-arr-axis)' });
    svg += text(rxR, ryB + 26, '√(2φ_F − V_B)  [V¹/²]', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(rxL + 6, ryT - 4, 'V_T (V)', { fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 800 });

    // Exact linear relation V_T = V_T0 + gamma * (x - sqrt(2*phi_F))!
    const gamma = 0.45;
    const x0 = Math.sqrt(0.66); // ~0.812
    const p1 = [mapBX(x0), mapBY(0.50)];
    const p2 = [mapBX(2.1), mapBY(0.50 + gamma * (2.1 - x0))];
    svg += el('line', { x1: p1[0].toFixed(1), y1: p1[1].toFixed(1), x2: p2[0].toFixed(1), y2: p2[1].toFixed(1), stroke: 'var(--color-hole)', 'stroke-width': 2.8 });
    svg += el('circle', { cx: p1[0].toFixed(1), cy: p1[1].toFixed(1), r: 5, fill: 'var(--color-electron)' });
    svg += text(p1[0] + 8, p1[1] + 14, 'V_B=0 (V_T0)', { fill: 'var(--color-electron)', 'font-size': 9.6, 'font-weight': 800 });

    // Slope triangle showing gamma!
    const mx1 = mapBX(1.25);
    const my1 = mapBY(0.50 + gamma * (1.25 - x0));
    const mx2 = mapBX(1.85);
    const my2 = mapBY(0.50 + gamma * (1.85 - x0));
    svg += el('line', { x1: mx1.toFixed(1), y1: my1.toFixed(1), x2: mx2.toFixed(1), y2: my1.toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 1.5, 'stroke-dasharray': '3 2' });
    svg += el('line', { x1: mx2.toFixed(1), y1: my1.toFixed(1), x2: mx2.toFixed(1), y2: my2.toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 1.5, 'stroke-dasharray': '3 2' });
    svg += text(mx2 - 4, (my1 + my2) / 2 + 4, 'Slope = γ', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });

    svg += text(493, 388, 'Body Effect 계수 γ = √(2qε_si Nₐ) / C_ox', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += text(493, 408, '기판 도핑 Nₐ ↑ 또는 t_ox ↑ → Body Effect 심화!', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="MOSFET Transfer Curve ID-VGS and Body Effect Linear Slope Gamma">${svg}</svg>`,
      metrics: { idSat: `${idSat.toFixed(2)} mA`, gm: `${gmSat.toFixed(2)} mS`, idLin: `${idLin.toFixed(2)} mA` },
    };
  }

  SSD.slides['6-2B'] = {
    id: '6-2B',
    chapter: 'Ch. 6 Deep Dive (9–10주차)',
    shortCode: '6-2B',
    title: 'Transfer Curve (I_D–V_G), g_m & Body Effect',
    subtitle: '박하민 9–10주차 · Field-Effect Mobility · Body Coefficient γ',
    defaultState: { trVg: 1.4 },
    render(state) {
      const { svg, metrics } = buildSlide62BSVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">6-2B</span>
            <h1 class="slide-title">Transfer Curve (I_D–V_G), g_m &amp; Body Effect (γ)</h1>
          </div>
          <span class="slide-subtitle">박하민 9–10주차 · Streetman §6.5</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="6-2B Transfer Curve & Body Effect Slope Gamma">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s62b-vg">Gate V_GS</label>
                <input id="s62b-vg" class="ctrl-slider" type="range" min="0" max="2.0" step="0.05" value="${state.trVg}" data-bind="trVg" />
                <span class="ctrl-value">${Number(state.trVg).toFixed(2)} V</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Transconductance g_m &amp; Body Effect</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="g_m = \\frac{\\partial I_{D,\\text{sat}}}{\\partial V_{GS}} = \\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_T)"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\Delta V_T = \\gamma\\!\\left(\\sqrt{2\\phi_F - V_B} - \\sqrt{2\\phi_F}\\right), \\quad \\gamma = \\frac{\\sqrt{2q\\varepsilon_{si}N_a}}{C_{ox}}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Sat I_D</span><span class="metric-v" style="color:var(--color-electron)">${metrics.idSat}</span></div>
              <div class="metric-chip"><span class="metric-k">Slope g_m</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.gm}</span></div>
              <div class="metric-chip"><span class="metric-k">Lin I_D</span><span class="metric-v" style="color:var(--color-positive)">${metrics.idLin}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>Transfer Curve (I_D–V_G):</strong> 실험에서 가장 먼저 찍는 그래프! 저 V_DS 직선 외삽으로 <strong>V_T</strong>를, 기울기로 <strong>전달 컨덕턴스 g_m</strong>과 이동도 μ_FE를 추출한다.</li>
              <li class="bullet-item accent-fermi"><strong>g_m의 의미:</strong> 입력 게이트 전압 변화가 출력 전류를 얼마나 크게 증폭시키는가(아날로그 증폭률의 핵심 지표).</li>
              <li class="bullet-item accent-hole"><strong>Body Effect 직선성 (10주차 3p):</strong> V_T를 <span class="math" data-tex="\\sqrt{2\\phi_F - V_B}"></span>에 대해 그리면 완벽한 직선이 되며, 그 기울기가 곧 <strong>Body Factor γ</strong>이다.</li>
              <li class="bullet-item accent-pos"><strong>γ를 줄이려면:</strong> 기판 도핑 Nₐ를 낮추거나 산화막을 얇게(C_ox ↑) 만들면 기판의 방해가 줄어든다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: 'Output Curve($I_D$-$V_{DS}$)는 "수도꼭지를 고정해 두고 수압을 바꾼 그래프", Transfer Curve($I_D$-$V_{GS}$)는 "수도꼭지를 돌릴 때 물줄기가 얼마나 커지는지 보는 그래프"입니다!',
      pitfalls: ['<strong>10주차 Body Effect 부호 주의:</strong> nMOSFET에서 역방향 기판 바이어스는 $V_B < 0$ (예: $-2\\text{ V}$)이므로 루트 안 $(2\\phi_F - V_B)$는 <strong>덧셈($2\\phi_F + |V_B|$)</strong>이 되어 $V_T$가 반드시 커집니다!'],
      qa: [{ q: 'Q. V_T vs √(2φ_F - V_B) 그래프의 기울기 γ를 측정하면 반도체 내부의 어떤 미지 파라미터를 알아낼 수 있나요?', a: 'γ = √(2qε_si Nₐ) / C_ox 이므로 C_ox를 알면 기판 도핑 농도 Nₐ를 역산할 수 있습니다!' }],
    },
  };

  /* ========================================================================
     SLIDE 6-2E: Worked Example — Body Bias V_B = -2V -> ΔV_T & I_D,sat
     ======================================================================== */
  function buildSlide62ESVG() {
    const { el, text, standardDefs } = SSD.svg;
    let svg = standardDefs('s62e');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(24, 32, 'Problem (박하민 10주차): nMOSFET에 V_B = -2.0 V 인가 시 ΔV_T와 I_D,sat 변화', { fill: 'var(--color-fermi)', 'font-size': 11.4, 'font-weight': 800 });

    svg += el('rect', { x: 28, y: 54, width: 604, height: 156, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(44, 80, '주어진 소자 파라미터:', { fill: 'var(--color-electron)', 'font-size': 11.5, 'font-weight': 800 });
    svg += text(44, 108, '• V_T0 = 0.50 V (V_B = 0 V 기준),   2φ_F = 0.66 V', { fill: 'var(--color-text)', 'font-size': 11 });
    svg += text(44, 134, '• Body Factor γ = 0.45 V¹/²,   k_n = μ_n C_ox (W/L) = 2.0 mA/V²', { fill: 'var(--color-text)', 'font-size': 11 });
    svg += text(44, 160, '• 동작 조건: V_GS = 1.8 V,  V_DS = 2.0 V (Saturation),  V_B = -2.0 V 인가', { fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 700 });
    svg += text(44, 190, '구할 것: ① ΔV_T 및 새 V_T   ② V_B=0 vs V_B=-2V 포화 전류 I_D,sat 비교', { fill: 'var(--color-fermi)', 'font-size': 11, 'font-weight': 800 });

    // Visual comparison bar chart (Before vs After Body Bias)
    svg += el('rect', { x: 28, y: 230, width: 604, height: 178, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(44, 256, '시각 비교: V_B = 0 V  vs.  V_B = -2.0 V (전류 감소 효과)', { fill: 'var(--color-positive)', 'font-size': 11, 'font-weight': 800 });

    // Bar 1: V_B = 0 -> V_T = 0.50 V, I_D = 1.69 mA
    svg += text(48, 304, 'V_B = 0 V (V_T = 0.50 V)', { fill: 'var(--color-electron)', 'font-size': 10.8, 'font-weight': 800 });
    svg += el('rect', { x: 232, y: 288, width: 320, height: 24, rx: 5, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.6 });
    svg += text(392, 304, 'I_D = 1.69 mA (100%)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.8, 'font-weight': 800 });

    // Bar 2: V_B = -2.0 V -> V_T = 0.87 V, I_D = 0.86 mA
    svg += text(48, 356, 'V_B = -2 V (V_T = 0.87 V)', { fill: 'var(--color-hole)', 'font-size': 10.8, 'font-weight': 800 });
    svg += el('rect', { x: 232, y: 340, width: 163, height: 24, rx: 5, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.6 });
    svg += text(406, 356, 'I_D = 0.86 mA (약 절반으로 감소!)', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });

    svg += text(330, 394, '직렬 적층된 CMOS 논리 게이트(NAND)에서 상단 TR의 V_SB > 0 때문에 반드시 고려해야 함!', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 700 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Body Bias Worked Example Comparing ID Before and After VB=-2V">${svg}</svg>`;
  }

  SSD.slides['6-2E'] = {
    id: '6-2E',
    chapter: 'Ch. 6 Worked Example (10주차)',
    shortCode: '6-2E',
    title: '[단계별 예제] Body Bias V_B → ΔV_T & I_D 변화',
    subtitle: '박하민 10주차 2–3p 공식 적용 · 제곱 법칙 민감도 체감',
    defaultState: { step: 1 },
    render(state) {
      const stepsHtml = SSD.renderStepExample(
        {
          steps: [
            {
              title: 'Body Effect에 의한 ΔV_T 계산',
              tex: '\\Delta V_T = 0.45\\left(\\sqrt{0.66 - (-2.0)} - \\sqrt{0.66}\\right) = 0.45(1.631 - 0.812) = +0.369\\,\\text{V}',
              note: 'V_B = -2.0 V이므로 0.66 - (-2.0) = 2.66 V가 됩니다!',
            },
            {
              title: '새로운 문턱전압 V_T 확인',
              tex: 'V_T = V_{T0} + \\Delta V_T = 0.50 + 0.37 = 0.87\\,\\text{V}',
              note: 'V_T가 0.37 V나 올라가면서 Overdrive 전압 (V_GS - V_T)이 크게 줄어듭니다.',
            },
            {
              title: 'V_B = 0 V 일 때의 기준 포화 전류',
              tex: 'I_{D0} = \\frac{1}{2}(2.0)(1.8 - 0.50)^2 = (1.0)(1.30)^2 = 1.69\\,\\text{mA}',
              note: 'Saturation 조건 검증: V_DS(2.0 V) ≥ V_GS - V_T(1.30 V) OK!',
            },
            {
              title: 'V_B = -2.0 V 인가 후 포화 전류 비교',
              tex: 'I_{D1} = \\frac{1}{2}(2.0)(1.8 - 0.87)^2 = (1.0)(0.93)^2 = \\mathbf{0.865\\,\\text{mA}}',
              note: 'V_T가 0.37 V 올랐을 뿐인데 제곱 법칙 때문에 전류가 49% 급감합니다!',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">6-2E</span>
            <h1 class="slide-title">[단계별 예제] Body Bias (V_B = -2V) → ΔV_T &amp; I_D</h1>
          </div>
          <span class="slide-subtitle">Ch. 6 Practice · 박하민 10주차 Body Effect</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="6-2E Body Effect Worked Example">${buildSlide62ESVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">제곱 법칙 때문에 작은 ΔV_T도 전류와 스위칭 속도에 큰 영향을 줍니다!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">${stepsHtml}</div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '실제 저전력 모바일 AP(스마트폰 칩)에서는 대기 모드일 때 일부러 <strong>Reverse Body Bias($V_B < 0$)</strong>를 걸어 $V_T$를 높임으로써 대기 누설전류를 확 줄이는 기술로도 적극 활용합니다!',
      pitfalls: ['<strong>Saturation 조건 체크 습관:</strong> 공식을 쓰기 전에 반드시 $V_{DS} \\ge V_{GS} - V_T$인지 확인해야 Linear 공식을 쓸지 Saturation 공식을 쓸지 틀리지 않습니다.'],
      qa: [{ q: 'Q. 만약 V_B를 양수(+0.3 V, Forward Body Bias)로 살짝 걸면 V_T와 누설전류는 어떻게 될까요?', a: 'V_T가 낮아져 구동 전류가 커지고(고속 동작), 대신 꺼졌을 때 누설전류 I_off가 증가합니다.' }],
    },
  };

  /* ========================================================================
     SLIDE D2-S: Day 2 Core Connection Map (PN -> Schottky -> MOS -> MOSFET)
     ======================================================================== */
  SSD.slides['D2-S'] = {
    id: 'D2-S',
    chapter: 'Day 2 Summary Map',
    shortCode: 'D2-S',
    title: 'Day 2 핵심 연결 맵 (PN → Schottky → MOSFET)',
    subtitle: '물리전자2 중간고사 범위(2–10주차) 1장 총정리',
    render() {
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">D2-S</span>
            <h1 class="slide-title">Day 2 핵심 연결 맵: 접합(Ch. 5)에서 MOSFET(Ch. 6)까지</h1>
          </div>
          <span class="slide-subtitle">Day 2 마무리 요약 · 다음 슬라이드 실전 퀴즈</span>
        </div>
        <div class="summary-grid">
          <div class="summary-card">
            <h3>1. PN Junction 핵심 3단 논리 (5-1 ~ 5-2)</h3>
            <ul>
              <li>열평형 <span class="math" data-tex="E_F"></span> 수평 → <span class="math" data-tex="V_0 = \\frac{kT}{q}\\ln\\frac{N_a N_d}{n_i^2}"></span>, 공핍층은 <strong>저도핑 쪽으로 넓어짐</strong>(<span class="math" data-tex="x_p N_a = x_n N_d"></span>).</li>
              <li>Forward(<span class="math" data-tex="q(V_0-V)"></span> ↓): 소수캐리어 주입 확산 폭증(<span class="math" data-tex="I=I_0(e^{qV/kT}-1)"></span>).</li>
              <li>실제 소자 편차(5주차): <span class="math" data-tex="n\\approx 2"></span>(재결합) → <span class="math" data-tex="n\\approx 1"></span> → <span class="math" data-tex="n\\approx 2"></span>(고주입) → 직렬저항.</li>
            </ul>
          </div>
          <div class="summary-card">
            <h3>2. 항복·용량·금속 접합 (5-3 ~ 5-4)</h3>
            <ul>
              <li><strong>Zener</strong>(고도핑·터널링, ≤5V) vs <strong>Avalanche</strong>(저도핑·충돌이온화, ≥6V).</li>
              <li>역방향 <span class="math" data-tex="C_j \\propto (V_0-V)^{-1/2}"></span> / 순방향 <span class="math" data-tex="C_d \\propto \\tau_p I"></span> → 스위칭 지연 <span class="math" data-tex="t_{sd}"></span>.</li>
              <li><strong>Schottky:</strong> 다수 캐리어 방출(초고속) / <strong>Ohmic:</strong> 실무에선 <span class="math" data-tex="n^{++}"></span> 터널링 구현.</li>
            </ul>
          </div>
          <div class="summary-card">
            <h3>3. MOSCAP &amp; 문턱전압 V_T (6-0 ~ 6-2)</h3>
            <ul>
              <li>Acc(<span class="math" data-tex="C_{ox}"></span>) → Dep(직렬 감소) → Strong Inv(<span class="math" data-tex="\\phi_s = 2\\phi_F"></span>, LF 회복 / HF <span class="math" data-tex="C_{\\min}"></span>).</li>
              <li><strong>7주차 핵심식:</strong> <span class="math" data-tex="V_T = V_{FB} + 2\\phi_F + \\frac{\\sqrt{2q\\varepsilon_{si}N_a(2\\phi_F-V_B)}}{C_{ox}}"></span>.</li>
              <li>Pinch-off(<span class="math" data-tex="V_{DS}=V_{GS}-V_T"></span>) 이후 Saturation, <span class="math" data-tex="V_B<0"></span>이면 <span class="math" data-tex="V_T"></span> 상승(Body Effect).</li>
            </ul>
          </div>
          <div class="summary-card">
            <h3>4. Short-Channel &amp; 3D 스케일링 (6-3 ~ 6-4)</h3>
            <ul>
              <li>짧은 L → <strong>DIBL</strong>·<strong>V_T Roll-Off</strong>·<strong>Velocity Saturation</strong>(<span class="math" data-tex="I_D \\propto (V_{GS}-V_T)"></span> 선형화).</li>
              <li><strong>SS 한계:</strong> 상온에서 <span class="math" data-tex="60(1+C_d/C_{ox}) \\ge 60\\text{ mV/dec}"></span>.</li>
              <li>돌파구: <strong>HKMG</strong>(HfO₂ 누설 억제) → <strong>FinFET(3면)</strong> → <strong>GAA Nanosheet(4면)</strong>.</li>
            </ul>
          </div>
        </div>
      `;
    },
    tutor: {
      intuition: 'Day 2를 끝내셨다면 물리전자2 전체의 가장 큰 산을 넘으신 것입니다! 내일 Day 3(BJT·광소자·IC)는 오늘 배운 PN 접합과 MOSFET 개념을 그대로 조립해 쓰는 응용편이라 훨씬 가볍게 느껴질 것입니다.',
      pitfalls: ['Day 3를 시작하기 전에 6-1E의 $V_T$ 3항 구조($V_{FB} + 2\\phi_F + Q_d/C_{ox}$)만 백지에 한 번 직접 써보세요.'],
      qa: [{ q: 'Q. PN 다이오드와 Schottky 다이오드 중 스위칭 속도가 훨씬 빠른 소자와 그 이유는?', a: 'Schottky 다이오드! 다수 캐리어만 흘러 소수 캐리어 축적 시간(t_sd)이 없기 때문입니다.' }],
    },
  };

  /* ========================================================================
     SLIDE D2-Q: Day 2 Interactive 4-Question Self-Check Quiz
     ======================================================================== */
  SSD.slides['D2-Q'] = {
    id: 'D2-Q',
    chapter: 'Day 2 Final Quiz',
    shortCode: 'D2-Q',
    title: 'Day 2 실전 체크 퀴즈 (Ch. 5–6)',
    subtitle: '물리전자2 중간고사 핵심 4문항 즉시 채점',
    defaultState: { answers: {} },
    render(state) {
      const quizHtml = SSD.renderQuizSlide(
        {
          subtitle: 'Day 2 (Ch. 5–6) 핵심 확인 — 목표: 4문항 중 3문항 이상!',
          questions: [
            {
              q: 'p⁺-n 접합(Nₐ = 10¹⁸, Nd = 10¹⁶ cm⁻³)에서 공핍층 폭의 비율 xₙ / xₚ 는?',
              opts: ['1 / 100', '1 / 10', '10', '100'],
              ans: 3,
              exp: '전하 중성 조건 xₚNₐ = xₙNd 에 의해 xₙ/xₚ = Nₐ/Nd = 100 입니다. 공핍층은 도핑이 약한 n쪽으로 100배 넓게 퍼집니다.',
            },
            {
              q: '실제 Metal-Si Ohmic Contact을 만들 때 계면 아래를 n⁺⁺ (>10¹⁹ cm⁻³)로 고도핑하는 물리적 이유는?',
              opts: ['Schottky 장벽 높이 Φ_B를 0으로 만들려고', '공핍층 폭 W를 ~2 nm로 줄여 터널링 시키려고', '전자 이동도를 높이려고', '항복 전압을 높이려고'],
              ans: 1,
              exp: 'W ∝ Nd⁻¹/² 이므로 초고농도 도핑 시 장벽이 2 nm 수준으로 얇아져 전자가 양방향으로 자유롭게 Quantum Tunneling 합니다.',
            },
            {
              q: 'p-기판 MOSCAP의 고주파(High-Frequency) C-V 측정에서 Strong Inversion 영역의 정전용량이 C_min으로 유지되는 이유는?',
              opts: ['산화막이 파괴되어서', '고주파 AC 신호에 소수 전자 생성 속도가 못 따라가서', '다수 정공이 표면에 축적되어서', '게이트 전압이 0이 되어서'],
              ans: 1,
              exp: 'MOSCAP에는 S/D가 없어 소수 전자가 열생성으로만 공급되므로 빠른 고주파 신호에는 응답하지 못해 C_min을 유지합니다.',
            },
            {
              q: 'nMOSFET에서 기판에 역방향 전압 V_B = -2 V를 걸었을 때(Body Effect) 나타나는 변화로 옳은 것은?',
              opts: ['V_T 감소, I_D 증가', 'V_T 증가, I_D 감소', 'V_T 불변, I_D 증가', 'V_T 감소, SS = 30 mV/dec'],
              ans: 1,
              exp: 'V_B < 0이면 기판 공핍층이 넓어져 더 많은 고정 음이온 전하를 게이트가 지지해야 하므로 V_T가 상승하고 I_D가 감소합니다.',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">D2-Q</span>
            <h1 class="slide-title">Day 2 실전 체크 퀴즈 (Ch. 5–6)</h1>
          </div>
          <span class="slide-subtitle">즉시 채점 · 완료 후 Day 3 (7-1)로 이동</span>
        </div>
        ${quizHtml}
      `;
    },
    tutor: {
      intuition: '4문항 모두 박하민 교수님 2~10주차 중간고사에서 형태만 바꿔 반복 출제되는 핵심 개념들입니다!',
      pitfalls: ['Q2(Ohmic = Tunneling)와 Q3(HF C-V = 소수캐리어 생성 지연)는 복학생들이 면접·시험에서 가장 많이 헷갈리는 베스트 2입니다.'],
      qa: [{ q: 'Q. Day 2에서 가장 중요한 공식 2개만 꼽는다면?', a: 'PN 접합 V₀ = (kT/q)ln(NₐNd/nᵢ²) 와 MOSFET V_T = V_FB + 2φ_F + √(2qεNₐ(2φ_F-V_B))/C_ox 입니다.' }],
    },
  };
})(window);
