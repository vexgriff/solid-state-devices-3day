/* ==========================================================================
   Day 3 Extra Slides (8 New Slides):
   7-1B, 7-2E, 8-1E, 8-2B, 9-2B, D3-M, D3-Q, END (50)
   Aligned with Streetman 7th Ed. & Prof. Hamin Park Weeks 11–14
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  /* ========================================================================
     SLIDE 7-1B: BJT 3 Operating Modes Energy Band Comparison (NPN)
     ======================================================================== */
  function buildSlide71BSVG(state) {
    const { el, text, badge, standardDefs } = SSD.svg;
    const mode = state.bjtMode; // 'active' | 'sat' | 'cutoff'
    let svg = standardDefs('s71b');

    svg += el('rect', { x: 10, y: 10, width: 640, height: 310, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    const modeMeta = {
      active: {
        title: '(a) Forward Active Mode (E-B Forward, C-B Reverse) — 선형 증폭 ★',
        badge: 'E-B 낮음 · C-B 급경사',
        color: 'var(--color-positive)',
        bg: 'var(--color-positive-soft)',
        // E(n++) on left, B(p) middle, C(n) right (electron energy UP!)
        // In Forward Active: E lifted up (small E-B barrier!), C pulled far down (huge C-B drop!)
        yEcE: 144, yEcB: 106, yEcC: 224,
        note: '전자가 낮은 E-B 언덕을 넘어 Base를 확산한 뒤, C-B 절벽으로 99% 쏟아져 내려감!',
      },
      sat: {
        title: '(b) Saturation Mode (E-B Forward, C-B Forward) — 스위치 ON',
        badge: '양쪽 장벽 모두 낮음',
        color: 'var(--color-fermi)',
        bg: 'var(--color-fermi-soft)',
        // Both E and C lifted up near B -> both junctions forward biased!
        yEcE: 138, yEcB: 104, yEcC: 142,
        note: 'C-B도 순방향 → Collector에서도 전자가 역주입되어 V_CE ≈ 0.2 V 포화 (스위치 ON)',
      },
      cutoff: {
        title: '(c) Cutoff Mode (E-B Reverse, C-B Reverse) — 스위치 OFF',
        badge: '양쪽 장벽 모두 높음',
        color: 'var(--color-hole)',
        bg: 'var(--color-hole-soft)',
        // Base lifted high relative to both E and C -> high barriers on both sides!
        yEcE: 196, yEcB: 78, yEcC: 214,
        note: 'E-B와 C-B 모두 역방향 → 전자 주입 완전 차단 (I_C ≈ 0, 스위치 OFF)',
      },
    };
    const m = modeMeta[mode];
    svg += text(22, 29, m.title, { fill: m.color, 'font-size': 10.8, 'font-weight': 800 });

    const exL = 44;
    const xEB = 236;
    const xCB = 398;
    const cxR = 616;
    const Eg = 72;

    // Region backgrounds
    svg += el('rect', { x: exL, y: 46, width: xEB - exL, height: 254, fill: 'var(--color-electron-soft)', opacity: 0.22 });
    svg += el('rect', { x: xEB, y: 46, width: xCB - xEB, height: 254, fill: 'var(--color-hole-soft)', opacity: 0.22 });
    svg += el('rect', { x: xCB, y: 46, width: cxR - xCB, height: 254, fill: 'var(--color-electron-soft)', opacity: 0.18 });
    svg += text((exL + xEB) / 2, 64, 'Emitter (n⁺⁺)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 11, 'font-weight': 800 });
    svg += text((xEB + xCB) / 2, 64, 'Base (p, 얇음)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 800 });
    svg += text((xCB + cxR) / 2, 64, 'Collector (n)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 11, 'font-weight': 800 });

    // Smooth Ec & Ev across E - B - C
    const makeBJTPath = (yE, yB, yC) =>
      `M${exL},${yE} L${xEB - 22},${yE} C${xEB},${yE} ${xEB + 6},${yB} ${xEB + 26},${yB} L${xCB - 26},${yB} C${xCB},${yB} ${xCB + 14},${yC} ${xCB + 46},${yC} L${cxR},${yC}`;

    svg += el('path', { d: makeBJTPath(m.yEcE, m.yEcB, m.yEcC), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.8 });
    svg += el('path', { d: makeBJTPath(m.yEcE + Eg, m.yEcB + Eg, m.yEcC + Eg), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.6 });

    // Quasi-Fermi lines in E, B, C
    svg += el('line', { x1: exL, y1: m.yEcE + 10, x2: xEB - 12, y2: m.yEcE + 10, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });
    svg += el('line', { x1: xEB + 18, y1: m.yEcB + Eg - 12, x2: xCB - 18, y2: m.yEcB + Eg - 12, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });
    svg += el('line', { x1: xCB + 36, y1: m.yEcC + 18, x2: cxR, y2: m.yEcC + 18, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });

    svg += text(exL - 6, m.yEcE + 4, 'Ec', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(exL - 6, m.yEcE + Eg + 4, 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });

    // Carrier motion arrows!
    if (mode === 'active') {
      svg += el('path', { d: `M168,${m.yEcE - 12} Q238,${m.yEcB - 20} 388,${m.yEcB - 12} Q436,${m.yEcB + 32} 492,${m.yEcC - 12}`, fill: 'none', stroke: 'var(--color-positive)', 'stroke-width': 2.6, 'marker-end': 'url(#s71b-arr-pos)' });
      svg += text(316, m.yEcB - 22, 'e⁻ 대량 주입 → Base 통과 → Collector 폭포 낙하!', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10.2, 'font-weight': 800 });
    } else if (mode === 'sat') {
      svg += el('path', { d: `M176,${m.yEcE - 12} Q246,${m.yEcB - 18} 302,${m.yEcB - 10}`, fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.2, 'marker-end': 'url(#s71b-arr-e)' });
      svg += el('path', { d: `M468,${m.yEcC - 12} Q404,${m.yEcB - 18} 348,${m.yEcB - 10}`, fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 2.2, 'marker-end': 'url(#s71b-arr-f)' });
      svg += text(316, m.yEcB - 22, '양쪽(E & C)에서 Base로 전자 동시 주입!', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.2, 'font-weight': 800 });
    } else {
      svg += text(316, m.yEcB + 42, '높은 장벽으로 양방향 전자 이동 차단 (OFF)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10.2, 'font-weight': 800 });
    }

    // Bottom Explanation Card
    svg += el('rect', { x: 10, y: 332, width: 640, height: 96, rx: 9, fill: 'var(--color-svg-panel)', stroke: m.color, 'stroke-width': 1.4 });
    svg += text(24, 356, `현재 모드 핵심 직관 (${m.badge}):`, { fill: m.color, 'font-size': 11, 'font-weight': 800 });
    svg += text(24, 382, m.note, { fill: 'var(--color-text)', 'font-size': 10.8, 'font-weight': 700 });
    svg += text(24, 410, '기억 팁: 전자는 공처럼 아래로 굴러간다! Active에서 C-B 절벽이 크니까 전자가 한 방에 빨려 들어간다.', { fill: 'var(--color-text-sub)', 'font-size': 10, 'font-weight': 600 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="NPN BJT Energy Band Diagrams for Active, Saturation, and Cutoff Modes">${svg}</svg>`;
  }

  SSD.slides['7-1B'] = {
    id: '7-1B',
    chapter: 'Ch. 7 Deep Dive (11–12주차)',
    shortCode: '7-1B',
    title: 'BJT 3모드 Energy Band 비교 (Active / Sat / Cutoff)',
    subtitle: '박하민 11–12주차 · 전자 에너지 관점으로 동작 모드 직관 이해',
    defaultState: { bjtMode: 'active' },
    render(state) {
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">7-1B</span>
            <h1 class="slide-title">BJT 3모드 Energy Band 비교 (Active / Sat / Cutoff)</h1>
          </div>
          <span class="slide-subtitle">박하민 11–12주차 · Streetman §7.2</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="7-1B BJT 3 Operating Modes Energy Bands">${buildSlide71BSVG(state)}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">동작 모드 전환</span>
              <div class="seg-group" role="group" aria-label="BJT Operating Mode">
                <button type="button" class="seg-btn ${state.bjtMode === 'active' ? 'active' : ''}" data-set="bjtMode:active">Forward Active</button>
                <button type="button" class="seg-btn ${state.bjtMode === 'sat' ? 'active' : ''}" data-set="bjtMode:sat">Saturation (ON)</button>
                <button type="button" class="seg-btn ${state.bjtMode === 'cutoff' ? 'active' : ''}" data-set="bjtMode:cutoff">Cutoff (OFF)</button>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Bias Conditions for NPN BJT</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\text{Active: } V_{BE} > 0, \\; V_{BC} < 0"></div>
                <span class="eq-tag">선형 증폭</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\text{Sat: } V_{BE}>0, V_{BC}>0 \\quad|\\quad \\text{Cut: } V_{BE}<0, V_{BC}<0"></div>
              </div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-pos"><strong>Forward Active (증폭):</strong> E-B 순방향으로 왼쪽 장벽을 낮추고, C-B 역방향으로 오른쪽에 깊은 내리막을 만들어 전자를 일방통행으로 수집한다.</li>
              <li class="bullet-item accent-fermi"><strong>Saturation (스위치 ON):</strong> <span class="math" data-tex="V_{CE} \\approx 0.2\\text{ V}"></span>까지 떨어지면 C-B도 순방향이 되어 Base에 과잉 전하가 잔뜩 쌓인다(스위치 끌 때 지연 발생).</li>
              <li class="bullet-item accent-hole"><strong>Cutoff (스위치 OFF):</strong> 양쪽 접합이 모두 역방향 장벽을 세워 전류가 완전히 차단된다.</li>
              <li class="bullet-item"><strong>밴드 하나로 끝내기:</strong> E-B는 "밸브(주입량 조절)", C-B는 "폭포(수집)"로 기억하면 4가지 모드를 암기할 필요가 없다!</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '3개 버튼을 순서대로 눌러보세요! Active에서 오른쪽 Collector가 절벽처럼 뚝 떨어져 있는 걸 눈으로 보면 "아, 역방향 C-B가 전자를 막는 게 아니라 오히려 빨아들이는 거구나!"가 1초 만에 해결됩니다.',
      pitfalls: ['<strong>Saturation에 빠지면 스위칭이 느려지는 이유:</strong> C-B도 순방향이 되어 Base와 Collector에 소수 캐리어가 과잉 축적되기 때문입니다(그래서 고속 BJT 회로는 Schottky Clamp로 Saturation을 방지합니다!).'],
      qa: [{ q: 'Q. NPN BJT에서 V_E = 0 V, V_B = 0.7 V, V_C = 5.0 V가 걸려 있다면 어느 동작 모드일까요?', a: 'V_BE = +0.7 V (Forward), V_BC = 0.7 - 5.0 = -4.3 V (Reverse)이므로 Forward Active 모드입니다!' }],
    },
  };

  /* ========================================================================
     SLIDE 7-2E: Worked Example — BJT γ, B, α, β & PNP vs NPN Sign Table
     ======================================================================== */
  function buildSlide72ESVG() {
    const { el, text, standardDefs } = SSD.svg;
    let svg = standardDefs('s72e');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(24, 32, 'Problem: NPN BJT 내부 전류 성분으로 γ, B, α, β 계산 + PNP vs NPN 부호 비교', { fill: 'var(--color-fermi)', 'font-size': 11.4, 'font-weight': 800 });

    svg += el('rect', { x: 26, y: 50, width: 608, height: 146, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(42, 76, '주어진 Forward Active NPN BJT 내부 전류 측정값:', { fill: 'var(--color-electron)', 'font-size': 11.2, 'font-weight': 800 });
    svg += text(42, 104, '• Emitter→Base 주입 전자 전류:  I_En = 4.975 mA', { fill: 'var(--color-electron)', 'font-size': 10.8, 'font-weight': 700 });
    svg += text(42, 130, '• Base→Emitter 역주입 정공 전류: I_Ep = 0.025 mA  (총 I_E = 5.000 mA)', { fill: 'var(--color-hole)', 'font-size': 10.8, 'font-weight': 700 });
    svg += text(42, 156, '• Collector 도달 전자 전류:      I_C  = 4.950 mA  (Base 재결합 I_Br = 0.025 mA)', { fill: 'var(--color-positive)', 'font-size': 10.8, 'font-weight': 700 });
    svg += text(42, 182, '구할 것: ① γ (주입효율)  ② B (수송인자)  ③ α, β  ④ Base 전류 I_B', { fill: 'var(--color-fermi)', 'font-size': 10.8, 'font-weight': 800 });

    // Bottom: NPN vs PNP Sign & Carrier Quick Reference Table (Prof. Park Week 12 uses PNP notation!)
    svg += el('rect', { x: 26, y: 214, width: 608, height: 196, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(42, 238, '박하민 12주차 주의 포인트: 교과서 PNP 표기 ↔ 회로 NPN 표기 변환표', { fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 800 });

    const rows = [
      ['구분', 'NPN BJT (회로 주력)', 'PNP BJT (Streetman/12주차 유도)', true],
      ['주 캐리어 (E→C)', '전자 (Electron, e⁻)', '정공 (Hole, h⁺)'],
      ['Active 바이어스', 'V_BE > 0,  V_CB > 0 (V_C > V_B > V_E)', 'V_EB > 0,  V_BC > 0 (V_E > V_B > V_C)'],
      ['외부 전류 방향', 'I_C, I_B 들어감 / I_E 나감', 'I_E 들어감 / I_B, I_C 나감'],
      ['전류 크기 관계', 'I_E = I_B + I_C,  I_C = βI_B (완벽 동일!)', 'I_E = I_B + I_C,  I_C = βI_B (완벽 동일!)'],
    ];
    rows.forEach((r, idx) => {
      const ry = 250 + idx * 30;
      const hd = Boolean(r[3]);
      svg += el('line', { x1: 36, y1: ry + 26, x2: 624, y2: ry + 26, stroke: 'var(--border-subtle)', 'stroke-width': 0.9 });
      svg += text(42, ry + 18, r[0], { fill: hd ? 'var(--color-text)' : 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 800 });
      svg += text(172, ry + 18, r[1], { fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': hd ? 800 : 700 });
      svg += text(404, ry + 18, r[2], { fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': hd ? 800 : 700 });
    });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="BJT Gain Worked Example and NPN vs PNP Conversion Table">${svg}</svg>`;
  }

  SSD.slides['7-2E'] = {
    id: '7-2E',
    chapter: 'Ch. 7 Worked Example (12주차)',
    shortCode: '7-2E',
    title: '[단계별 예제] BJT γ, B, α, β 계산 & PNP/NPN 변환',
    subtitle: '박하민 12주차 3p PNP 표기 ↔ NPN 완벽 매핑',
    defaultState: { step: 1 },
    render(state) {
      const stepsHtml = SSD.renderStepExample(
        {
          steps: [
            {
              title: 'Emitter 주입 효율 γ (주입된 전자 / 전체 Emitter 전류)',
              tex: '\\gamma = \\frac{I_{En}}{I_{En} + I_{Ep}} = \\frac{4.975}{5.000} = 0.9950',
              note: '손실 0.5%는 Base→Emitter 역주입 정공 I_Ep 때문입니다.',
            },
            {
              title: 'Base 수송 인자 B (Collector 도달 / Emitter 주입 전자)',
              tex: 'B = \\frac{I_C}{I_{En}} = \\frac{4.950}{4.975} = 0.9950',
              note: '손실 0.5%는 Base를 건너다 재결합한 I_Br 때문입니다.',
            },
            {
              title: '공통 베이스 이득 α = γ · B 계산',
              tex: '\\alpha = \\gamma B = 0.9950 \\times 0.9950 \\approx 0.9900 = \\frac{4.950}{5.000}',
              note: '전체 Emitter 전류의 정확히 99.0%가 Collector로 출력됩니다!',
            },
            {
              title: '공통 이미터 전류 이득 β 및 Base 전류 I_B 확인',
              tex: '\\beta = \\frac{\\alpha}{1 - \\alpha} = \\frac{0.990}{0.010} = \\mathbf{99}, \\quad I_B = I_E - I_C = 0.050\\,\\text{mA} = 50\\,\\mu\\text{A}',
              note: '검산: β · I_B = 99 × 50 μA = 4.95 mA = I_C 완벽 일치!',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">7-2E</span>
            <h1 class="slide-title">[단계별 예제] BJT γ, B, α, β 계산 &amp; PNP/NPN 부호</h1>
          </div>
          <span class="slide-subtitle">Ch. 7 Practice · 박하민 12주차</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="7-2E BJT Gain Calculation & NPN/PNP Table">${buildSlide72ESVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">교과서(Streetman)는 PNP로 유도하므로 왼쪽 변환표를 꼭 익혀두세요!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">${stepsHtml}</div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '교과서(Streetman)와 박하민 교수님 12주차 3p는 정공 흐름이 양전하라 직관적이라서 <strong>PNP</strong>로 공식을 유도합니다. 하지만 원리는 NPN과 100% 대칭이므로, 아래 표처럼 "전압 부호만 뒤집으면 된다"고 정리해 주면 혼란이 사라집니다.',
      pitfalls: ['<strong>I_B = I_Ep + I_Br:</strong> Base 단자로 공급되는 작은 전류 50 μA는 정확히 "역주입 손실(25 μA) + Base 재결합 손실(25 μA)"의 합입니다!'],
      qa: [{ q: 'Q. 만약 Base 폭 W_B를 더 줄여 Base 재결합(I_Br)을 절반으로 줄이면 β는 어떻게 변할까요?', a: 'B가 0.9975로 올라가 α ≈ 0.9925가 되고, β = 0.9925 / 0.0075 ≈ 132로 무려 33%나 껑충 뜁니다!' }],
    },
  };

  /* ========================================================================
     SLIDE 8-1E: Worked Example — Solar Cell I_op, V_oc & Fill Factor (Week 13!)
     ======================================================================== */
  function buildSlide81ESVG() {
    const { el, text, standardDefs, doubleArrowH } = SSD.svg;
    let svg = standardDefs('s81e');
    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(24, 32, 'Problem (박하민 13주차 3p): Si Solar Cell의 I_op, V_oc 및 최대 출력 계산', { fill: 'var(--color-fermi)', 'font-size': 11.4, 'font-weight': 800 });

    // Collection volume visual: L_n + W + L_p
    svg += el('rect', { x: 36, y: 58, width: 588, height: 146, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += el('rect', { x: 86, y: 84, width: 170, height: 74, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.4 });
    svg += el('rect', { x: 256, y: 84, width: 112, height: 74, fill: 'var(--color-depletion)', stroke: 'var(--color-fermi)', 'stroke-width': 1.6 });
    svg += el('rect', { x: 368, y: 84, width: 204, height: 74, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.4 });
    svg += text(171, 118, 'p-side 수집 영역', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(171, 138, 'L_n = 15 μm', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.2, 'font-weight': 700 });
    svg += text(312, 118, 'Depletion W', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(312, 138, 'W = 1 μm', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.2, 'font-weight': 700 });
    svg += text(470, 118, 'n-side 수집 영역', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(470, 138, 'L_p = 14 μm', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.2, 'font-weight': 700 });
    svg += doubleArrowH(88, 570, 178, 'var(--color-positive)', 's81e');
    svg += text(329, 195, '유효 광전류 수집 폭: L_n + W + L_p = 30 μm = 3.0 × 10⁻³ cm', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10.5, 'font-weight': 800 });

    // Given parameters box
    svg += el('rect', { x: 36, y: 222, width: 588, height: 186, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(52, 248, '주어진 조건 (300 K Si Solar Cell):', { fill: 'var(--color-electron)', 'font-size': 11.2, 'font-weight': 800 });
    svg += text(52, 276, '• 소자 면적: A = 4.0 cm²  (2 cm × 2 cm)', { fill: 'var(--color-text)', 'font-size': 10.8 });
    svg += text(52, 302, '• 광생성률: g_op = 5.0 × 10¹⁹ EHP/(cm³·s)', { fill: 'var(--color-fermi)', 'font-size': 10.8, 'font-weight': 700 });
    svg += text(52, 328, '• 암포화전류: I_th = 1.0 × 10⁻¹¹ A,   Fill Factor FF = 0.80', { fill: 'var(--color-text)', 'font-size': 10.8 });
    svg += text(52, 354, '• 입사 태양광 전력 밀도: P_in = 100 mW/cm² (AM1.5 표준)', { fill: 'var(--color-text-sub)', 'font-size': 10.5 });
    svg += text(52, 386, '구할 것: ① 단락전류 I_sc (= I_op)  ② 개방전압 V_oc  ③ 최대전력 P_max & 효율 η', { fill: 'var(--color-positive)', 'font-size': 10.6, 'font-weight': 800 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Solar Cell Worked Example Collection Length and Parameters">${svg}</svg>`;
  }

  SSD.slides['8-1E'] = {
    id: '8-1E',
    chapter: 'Ch. 8 Worked Example (13주차 3p)',
    shortCode: '8-1E',
    title: '[단계별 예제] Solar Cell I_op, V_oc & 효율 η 계산',
    subtitle: '박하민 13주차 3p 핵심 공식 직접 적용',
    defaultState: { step: 1 },
    render(state) {
      const stepsHtml = SSD.renderStepExample(
        {
          steps: [
            {
              title: '광생성 단락전류 I_sc (= I_op) 계산 (반드시 cm 통일!)',
              tex: 'I_{op} = q A g_{op}(L_n + W + L_p) = (1.6\\times 10^{-19})(4)(5\\times 10^{19})(3\\times 10^{-3}) = 0.096\\,\\text{A} = 96\\,\\text{mA}',
              note: '10⁻¹⁹과 10¹⁹가 깔끔히 약분됩니다! 단락(V=0) 시 I_sc = 96 mA.',
            },
            {
              title: '개방전압 V_oc 계산 (I = 0 조건)',
              tex: 'V_{oc} = \\frac{kT}{q}\\ln\\!\\left(\\frac{I_{op}}{I_{th}} + 1\\right) = 0.0259\\ln\\!\\left(\\frac{9.6\\times 10^{-2}}{10^{-11}}\\right) = 0.0259\\ln(9.6\\times 10^{9}) = 0.595\\,\\text{V}',
              note: '암산 검산: 약 10¹⁰배 → 10 dec × 0.06 V ≈ 0.60 V! (실제 Si 태양전지 전형값!)',
            },
            {
              title: '최대 출력 전력 P_max = FF · V_oc · I_sc',
              tex: 'P_{\\max} = 0.80 \\times 0.595\\,\\text{V} \\times 96\\,\\text{mA} = 45.7\\,\\text{mW}',
              note: '4사분면 I-V 곡선 아래 내접하는 최대 사각형의 면적입니다.',
            },
            {
              title: '광전 변환 효율 η 계산',
              tex: '\\eta = \\frac{P_{\\max}}{P_{\\text{in}} \\cdot A} = \\frac{45.7\\,\\text{mW}}{100\\,\\text{mW/cm}^2 \\times 4\\,\\text{cm}^2} = \\mathbf{11.4\\%}',
              note: '효율을 높이려면 반사방지막(I_op ↑)과 결함 감소(τ↑ → L↑, I_th↓ → V_oc↑)가 필수!',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">8-1E</span>
            <h1 class="slide-title">[단계별 예제] Solar Cell I_op, V_oc &amp; 변환 효율 η</h1>
          </div>
          <span class="slide-subtitle">Ch. 8 Practice · 박하민 13주차 3p 공식 실전 풀이</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="8-1E Solar Cell Worked Example">${buildSlide81ESVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">60 mV/dec 암산 법칙이 Ch. 3 → Ch. 5 → Ch. 8 V_oc까지 그대로 통합니다!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">${stepsHtml}</div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '태양전지 효율이 왜 100%가 못 될까요? ① $h\\nu < E_g$인 빛은 그냥 통과(투과 손실), ② $h\\nu > E_g$인 빛의 남는 에너지는 열로 날아감(열화 손실) → Si 최적 Bandgap(1.12 eV)의 단일 접합 이론 한계(Shockley-Queisser Limit)가 약 33%입니다!',
      pitfalls: ['<strong>V_oc는 면적 A와 무관!</strong> I_op와 I_th 둘 다 면적 A에 비례하므로 비 I_op/I_th에서 A가 약분됩니다. 그래서 태양전지 판을 크게 만들어도 전압은 0.6 V 그대로이고 전류(I_sc)만 커집니다(전압을 높이려면 직렬 연결!).'],
      qa: [{ q: 'Q. 태양전지 셀 1장(V_oc = 0.6 V)을 12 V 충전용 패널로 쓰려면 어떻게 연결해야 할까요?', a: '약 20~24장을 직렬(Series)로 연결해 전압을 더해야 합니다!' }],
    },
  };

  /* ========================================================================
     SLIDE 8-2B: Optoelectronic Devices 3-Way Comparison (PD / Solar / LED-LD)
     ======================================================================== */
  function buildSlide82BSVG() {
    const { el, text, badge, standardDefs } = SSD.svg;
    let svg = standardDefs('s82b');

    const cols = [
      {
        x: 10, title: 'Photodiode (광검출기)', color: 'var(--color-electron)', bg: 'var(--color-electron-soft)',
        dir: '빛 (hν) → 전기 신호 (I)',
        quad: '3사분면 (역방향 바이어스)',
        gap: 'Si, InGaAs (직/간접 모두 가능)',
        key: 'p-i-n 구조로 W ↑ → C_j ↓ (초고속)',
        app: '광통신 수신기 · 이미지 센서(CIS)',
      },
      {
        x: 228, title: 'Solar Cell (태양전지)', color: 'var(--color-positive)', bg: 'var(--color-positive-soft)',
        dir: '빛 (hν) → 전력 생산 (P)',
        quad: '4사분면 (외부 전원 0V~V_oc)',
        gap: 'Si (1.12 eV) · GaAs · Perovskite',
        key: '최대 면적 P_m = FF · V_oc · I_sc',
        app: '친환경 발전 · 우주 위성 전원',
      },
      {
        x: 446, title: 'LED & Laser (발광소자)', color: 'var(--color-fermi)', bg: 'var(--color-fermi-soft)',
        dir: '전기 (I) → 빛 (hν ≈ E_g)',
        quad: '1사분면 (순방향 바이어스)',
        gap: '반드시 Direct Bandgap! (GaAs, GaN)',
        key: 'LED: 자발방출 / Laser: 유도방출+공진기',
        app: '디스플레이 · 조명 · 광통신 광원',
      },
    ];

    cols.forEach((c) => {
      svg += el('rect', { x: c.x, y: 10, width: 204, height: 318, rx: 9, fill: 'var(--color-svg-panel)', stroke: c.color, 'stroke-width': 1.6 });
      svg += badge(c.x + 102, 32, c.title, c.bg, c.color, { w: 184, h: 22, fontSize: 10.2 });

      const items = [
        ['에너지 변환', c.dir],
        ['동작 사분면', c.quad],
        ['반도체 소재', c.gap],
        ['설계 핵심', c.key],
        ['대표 응용', c.app],
      ];
      items.forEach(([k, v], idx) => {
        const y = 66 + idx * 52;
        svg += el('rect', { x: c.x + 10, y: y - 12, width: 184, height: 44, rx: 6, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 0.9 });
        svg += text(c.x + 18, y + 3, k, { fill: 'var(--color-text-sub)', 'font-size': 9.2, 'font-weight': 800 });
        svg += text(c.x + 18, y + 21, v, { fill: idx === 0 ? c.color : 'var(--color-text)', 'font-size': 9.4, 'font-weight': 700 });
      });
    });

    // Bottom: Single I-V plane showing all 3 quadrants at once!
    svg += el('rect', { x: 10, y: 340, width: 640, height: 88, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 360, 'PN 접합 I-V 평면 사분면별 광소자 총정리 (박하민 14주차 3p 요약)', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });
    svg += badge(120, 396, '1사분면 (+V, +I): LED / Laser', 'var(--color-fermi-soft)', 'var(--color-fermi)', { w: 190, h: 24, fontSize: 10 });
    svg += badge(334, 396, '3사분면 (-V, -I): Photodiode', 'var(--color-electron-soft)', 'var(--color-electron)', { w: 194, h: 24, fontSize: 10 });
    svg += badge(544, 396, '4사분면 (+V, -I): Solar Cell', 'var(--color-positive-soft)', 'var(--color-positive)', { w: 182, h: 24, fontSize: 10 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Comparison of Photodiode, Solar Cell, and LED/Laser across I-V Quadrants">${svg}</svg>`;
  }

  SSD.slides['8-2B'] = {
    id: '8-2B',
    chapter: 'Ch. 8 Summary (14주차)',
    shortCode: '8-2B',
    title: '광소자 3총사 한눈 비교 (PD / Solar / LED·LD)',
    subtitle: '박하민 14주차 3p · 사분면·에너지 변환·소재 총정리',
    render() {
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">8-2B</span>
            <h1 class="slide-title">광소자 3총사 한눈 비교: Photodiode · Solar Cell · LED/LD</h1>
          </div>
          <span class="slide-subtitle">박하민 13–14주차 통합 정리</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="8-2B Optoelectronic Devices 3-Way Comparison">${buildSlide82BSVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">같은 PN 접합이지만 어느 사분면에서 쓰느냐에 따라 3가지 완전히 다른 소자가 됩니다!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Absorption vs. Emission Condition</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\text{흡수(PD/PV): } h\\nu \\ge E_g"></div>
                <div class="eq-math math" data-tex="\\text{발광(LED/LD): } h\\nu \\approx E_g"></div>
              </div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item"><strong>1사분면 (LED/Laser):</strong> 전력을 소모해 전자를 주입하고 <strong>Direct Bandgap</strong> 재결합으로 빛을 방출한다(Si 불가, GaAs/GaN 필수).</li>
              <li class="bullet-item accent-hole"><strong>3사분면 (Photodiode):</strong> 역방향 전압으로 공핍층을 넓혀 광신호 변화에 초고속으로 반응하는 센서다(빛 흡수는 Si도 충분!).</li>
              <li class="bullet-item accent-pos"><strong>4사분면 (Solar Cell):</strong> 바이어스 없이 스스로 전압(+V)과 역방향 광전류(-I)를 내어 전력을 공급하는 발전기다.</li>
              <li class="bullet-item accent-fermi"><strong>파장 튜닝:</strong> 화합물 반도체 합금 비율(예: <span class="math" data-tex="\\text{In}_x\\text{Ga}_{1-x}\\text{N}"></span>)로 <span class="math" data-tex="E_g"></span>를 조절하면 적외선~가시광~자외선까지 원하는 색을 설계한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '기말고사 단골 비교 문제입니다! <strong>"Si은 태양전지(흡수)로는 최고지만, LED(발광)로는 못 쓰는 이유"</strong>를 스스로 설명할 수 있으면 Ch. 8은 졸업입니다.',
      pitfalls: ['흡수는 광자 에너지가 E_g보다 크기만 하면 포논 도움을 받아 Indirect Si에서도 잘 일어나지만, 발광은 재결합 경쟁에서 열(SRH)이 압도해 Direct 소재가 필수입니다.'],
      qa: [{ q: 'Q. I-V 평면의 1, 3, 4사분면이 각각 어떤 광소자 영역인가요?', a: '1사분면 = LED/Laser, 3사분면 = Photodiode, 4사분면 = Solar Cell!' }],
    },
  };

  /* ========================================================================
     SLIDE 9-2B: 3D V-NAND Flash Deep Dive (Prof. Hamin Park's Research Area!)
     ======================================================================== */
  function buildSlide92BSVG() {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    let svg = standardDefs('s92b');

    // === LEFT PANEL: 3D Vertical Channel (V-NAND) Cylinder Stack ===
    svg += el('rect', { x: 10, y: 10, width: 314, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 29, '(a) 3D V-NAND 수직 적층 구조 (280~300단+)', { fill: 'var(--color-text-sub)', 'font-size': 10.6, 'font-weight': 800 });

    // Vertical Macaroni Poly-Si Channel Pillar in center (x=136..196)
    svg += el('rect', { x: 146, y: 66, width: 40, height: 266, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.8 });
    svg += el('rect', { x: 158, y: 66, width: 16, height: 266, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1 });
    // ONO (Blocking / Charge-Trap SiN / Tunnel Oxide) sleeve
    svg += el('rect', { x: 136, y: 66, width: 10, height: 266, fill: 'var(--color-fermi-soft)', stroke: 'var(--color-fermi)', 'stroke-width': 1.2 });
    svg += el('rect', { x: 186, y: 66, width: 10, height: 266, fill: 'var(--color-fermi-soft)', stroke: 'var(--color-fermi)', 'stroke-width': 1.2 });

    // 6 Stacked Wordline Metal Gates left & right
    [82, 124, 166, 208, 250, 292].forEach((gy, idx) => {
      svg += el('rect', { x: 42, y: gy, width: 92, height: 24, rx: 3, fill: idx === 2 ? 'var(--color-hole-soft)' : 'var(--color-metal-soft)', stroke: idx === 2 ? 'var(--color-hole)' : 'var(--color-metal)', 'stroke-width': 1.5 });
      svg += el('rect', { x: 198, y: gy, width: 92, height: 24, rx: 3, fill: idx === 2 ? 'var(--color-hole-soft)' : 'var(--color-metal-soft)', stroke: idx === 2 ? 'var(--color-hole)' : 'var(--color-metal)', 'stroke-width': 1.5 });
      svg += text(88, gy + 15.5, idx === 2 ? `WL_${idx + 1} (V_pgm=20V)` : `WL_${idx + 1} (Wordline)`, { 'text-anchor': 'middle', fill: idx === 2 ? 'var(--color-hole)' : 'var(--color-text)', 'font-size': 8.8, 'font-weight': 800 });
    });

    svg += text(166, 56, 'Bitline (BL) ↑', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(166, 352, 'Common Source Line (CSL)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 800 });
    svg += badge(166, 384, 'Charge Trap (Si₃N₄) + GAA 수직 채널', 'var(--color-fermi-soft)', 'var(--color-fermi)', { w: 230, h: 21, fontSize: 9.8 });
    svg += text(166, 412, '평면 미세화 한계(셀 간섭) → 수직 적층으로 돌파!', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.6, 'font-weight': 800 });

    // === RIGHT PANEL: TLC (3-bit, 8-Level V_T) Distribution & Reliability ===
    svg += el('rect', { x: 336, y: 10, width: 314, height: 224, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 29, '(b) TLC (3-bit/cell) 8-Level V_T 분포', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const vxL = 356;
    const vxR = 634;
    const vyB = 194;
    const vyT = 66;
    svg += el('line', { x1: vxL, y1: vyB, x2: vxR + 4, y2: vyB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s92b-arr-axis)' });
    svg += text(vxR, vyB + 15, 'Cell V_T (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.5, 'font-weight': 700 });

    // 8 Gaussian V_T peaks: E, P1..P7
    const labels = ['E', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7'];
    labels.forEach((lb, idx) => {
      const cx = vxL + 18 + idx * 33;
      const pts = [];
      for (let i = -14; i <= 14; i++) {
        const u = i / 6.5;
        pts.push([cx + i, vyB - 94 * Math.exp(-u * u)]);
      }
      const col = idx === 0 ? 'var(--color-positive)' : 'var(--color-electron)';
      svg += el('path', { d: polylinePath(pts), fill: 'none', stroke: col, 'stroke-width': 2.1 });
      svg += text(cx, vyB - 100, lb, { 'text-anchor': 'middle', fill: col, 'font-size': 8.8, 'font-weight': 800 });
    });
    svg += text(495, 224, '전하량 정밀 제어(ISPP)로 1셀에 3비트(8상태) 저장!', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.6, 'font-weight': 800 });

    // Bottom-Right: Reliability Degradation Box (Retention vs Endurance)
    svg += el('rect', { x: 336, y: 246, width: 314, height: 180, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 266, '(c) NAND Flash 2대 신뢰성 지표', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    svg += el('rect', { x: 350, y: 280, width: 286, height: 62, rx: 7, fill: 'var(--color-bg-svg)', stroke: 'var(--color-hole)', 'stroke-width': 1.2 });
    svg += text(362, 300, '1. Endurance (P/E Cycle 수명)', { fill: 'var(--color-hole)', 'font-size': 10.2, 'font-weight': 800 });
    svg += text(362, 320, '고전압 FN 터널링 반복 → Tunnel Oxide 트랩 누적', { fill: 'var(--color-text)', 'font-size': 9.5 });
    svg += text(362, 335, '→ V_T 창이 좁아지고 읽기 오류 증가', { fill: 'var(--color-text-sub)', 'font-size': 9.2 });

    svg += el('rect', { x: 350, y: 352, width: 286, height: 62, rx: 7, fill: 'var(--color-bg-svg)', stroke: 'var(--color-electron)', 'stroke-width': 1.2 });
    svg += text(362, 372, '2. Data Retention (전하 보존 수명)', { fill: 'var(--color-electron)', 'font-size': 10.2, 'font-weight': 800 });
    svg += text(362, 392, '포획 전자가 결함(SILC) 통해 서서히 누설 → V_T 하락', { fill: 'var(--color-text)', 'font-size': 9.5 });
    svg += text(362, 407, '→ 고온에서 가속 (ECC 오류정정 코드 필수)', { fill: 'var(--color-text-sub)', 'font-size': 9.2 });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="3D V-NAND Vertical Channel Structure, TLC 8-Level VT Distribution, and Reliability">${svg}</svg>`;
  }

  SSD.slides['9-2B'] = {
    id: '9-2B',
    chapter: 'Ch. 9 Deep Dive (3D V-NAND)',
    shortCode: '9-2B',
    title: '3D V-NAND Flash 구조 & 신뢰성 심화',
    subtitle: '박하민 교수님 전공 분야 · Charge-Trap · TLC · Retention/Endurance',
    render() {
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">9-2B</span>
            <h1 class="slide-title">3D V-NAND Flash: 수직 적층 · TLC · 신뢰성</h1>
          </div>
          <span class="slide-subtitle">Ch. 9 Advanced · 최신 280~300단+ 3D V-NAND 원리 직결</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="9-2B 3D V-NAND Structure, TLC & Reliability">${buildSlide92BSVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">Ch. 2 터널링 + Ch. 6 GAA MOSFET가 결합된 대한민국 반도체 주력 기술!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Fowler-Nordheim (FN) Tunneling &amp; Multi-Bit</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="J_{FN} \\propto \\mathcal{E}_{ox}^2 \\exp\\!\\left(-\\frac{B}{\\mathcal{E}_{ox}}\\right)"></div>
                <span class="eq-tag">고전계 삼각장벽 투과</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\text{SLC}(2) \\to \\text{MLC}(4) \\to \\text{TLC}(8) \\to \\text{QLC}(16\\text{ states})"></div>
              </div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-fermi"><strong>CTF (Charge Trap Flash):</strong> 도체 Floating Gate 대신 절연체 <span class="term-f">Si₃N₄</span> 트랩층에 전자를 국소 포획해 결함 1개에 전하가 다 빠져나가는 문제를 해결했다.</li>
              <li class="bullet-item"><strong>3D 수직 적층 (V-NAND):</strong> 원통형 Poly-Si 채널을 수직으로 뚫고 최신 세대 기준 <strong>280~300단 이상</strong> Wordline이 <strong>GAA 형태</strong>로 감싸 셀 간 간섭을 줄이고 용량을 극대화한다.</li>
              <li class="bullet-item accent-pos"><strong>멀티비트 (TLC/QLC):</strong> 주입 전하량을 세밀하게 조절해 <span class="math" data-tex="V_T"></span> 분포를 8~16개 구간으로 나누어 1셀에 3~4비트를 저장한다.</li>
              <li class="bullet-item accent-hole"><strong>신뢰성 Trade-off:</strong> P/E 반복(<strong>Endurance</strong>)으로 Tunnel Oxide 결함이 쌓이면 전하 보존(<strong>Retention</strong>)이 저하되므로 얇지만 튼튼한 산화막 공정이 핵심이다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition: '박하민 교수님이 삼성전자에서 연구·개발하신 분야(당시 V8 236단, 현재는 9~10세대 280~300단 이상으로 진화!)가 바로 이 3D V-NAND입니다. 학부 물리전자에서 배운 Quantum Tunneling + MOS V_T 공식이 현업 최첨단 SSD에 그대로 쓰입니다.',
      pitfalls: ['<strong>왜 Floating Gate(도체)에서 Charge Trap(절연체 Si₃N₄)으로 바꿨나요?</strong> → 도체는 산화막에 핀홀(구멍)이 하나만 뚫려도 저장된 전자가 한꺼번에 다 새어 버리지만, 절연체 트랩은 국소 전하만 빠져 신뢰성이 훨씬 높습니다.'],
      qa: [{ q: 'Q. SLC(1-bit)보다 QLC(4-bit, 16상태) SSD가 가격은 싸지만 수명과 속도가 불리한 이유는?', a: '같은 V_T 전압 범위 안에 16개 분포를 빽빽하게 끼워 넣어야 하므로, 아주 작은 전하 누설이나 노이즈에도 인접 상태와 겹쳐 오류가 나기 쉬워 정밀 쓰기와 강한 ECC가 필요하기 때문입니다.' }],
    },
  };

  /* ========================================================================
     SLIDE D3-M: Complete Formula Lineage Map (1-Page Master Cheat Map)
     ======================================================================== */
  function buildSlideD3MSVG() {
    const { el, text, standardDefs } = SSD.svg;
    let svg = standardDefs('d3m');

    svg += el('rect', { x: 10, y: 10, width: 640, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 30, '물리전자 1·2 핵심 공식 계보도: 딱 5개의 뿌리에서 모든 소자 공식이 나온다!', { fill: 'var(--color-fermi)', 'font-size': 11.2, 'font-weight': 800 });

    const boxes = [
      { x: 24, y: 48, w: 190, h: 86, title: 'ROOT 1 · 평형 통계 (Ch.3)', col: 'var(--color-electron)', bg: 'var(--color-electron-soft)', l1: 'n₀ p₀ = nᵢ²', l2: 'n₀ = nᵢ exp[(E_F-E_i)/kT]', l3: '→ 60 mV / decade 법칙' },
      { x: 235, y: 48, w: 190, h: 86, title: 'ROOT 2 · 수송 방정식 (Ch.4)', col: 'var(--color-hole)', bg: 'var(--color-hole-soft)', l1: 'J = qμnℰ + qD(dn/dx)', l2: 'D/μ = kT/q,  L = √(Dτ)', l3: '→ Continuity 방정식' },
      { x: 446, y: 48, w: 190, h: 86, title: 'ROOT 3 · Poisson & 양자', col: 'var(--color-oxide)', bg: 'var(--color-oxide-soft)', l1: 'dℰ/dx = ρ/εₛ,  V = -∫ℰ dx', l2: 'T ≈ exp(-2κa) (터널링)', l3: '→ 공핍층 W & C = εA/W' },

      { x: 24, y: 174, w: 294, h: 104, title: 'DEVICE 1 · PN & M-S 접합 (Ch.5)', col: 'var(--color-fermi)', bg: 'var(--color-fermi-soft)', l1: 'V₀ = (kT/q)ln(NₐNd/nᵢ²),   xₚNₐ = xₙNd', l2: 'I = I₀(e^(qV/kT) - 1),   W(V) = W₀√(1 - V/V₀)', l3: 'Schottky: Φ_B = Φₘ - χ   |   Ohmic: n⁺⁺ Tunneling' },
      { x: 342, y: 174, w: 294, h: 104, title: 'DEVICE 2 · MOS & MOSFET (Ch.6)', col: 'var(--color-electron)', bg: 'var(--color-electron-soft)', l1: 'V_T = V_FB + 2φ_F + √(2qεNₐ(2φ_F-V_B))/C_ox', l2: 'I_D,sat = ½ μ C_ox (W/L)(V_GS - V_T)²(1 + λV_DS)', l3: 'Short-L: I_D ∝ (V_GS-V_T)v_sat,  SS ≥ 60mV/dec' },

      { x: 24, y: 312, w: 294, h: 98, title: 'DEVICE 3 · BJT & 광소자 (Ch.7–8)', col: 'var(--color-positive)', bg: 'var(--color-positive-soft)', l1: 'BJT: I_C = βI_B = I_S e^(qV_BE/kT)(1 + V_CE/V_A)', l2: 'Solar: I = I_th(e^(qV/kT)-1) - I_op,  V_oc < V₀', l3: 'LED/Laser: Direct Bandgap, λ(μm) = 1.24 / E_g(eV)' },
      { x: 342, y: 312, w: 294, h: 98, title: 'SYSTEM · CMOS, Memory & Nano (Ch.9–10)', col: 'var(--color-hole)', bg: 'var(--color-hole-soft)', l1: 'CMOS: P_dyn = α C_L V_DD² f  (정적 전력 ≈ 0)', l2: 'Flash: ΔV_T = -Q_stored / C_CG (FN Tunneling)', l3: 'DOS: 3D(√E) → 2D(Step) → 1D(1/√E) → 0D(δ)' },
    ];

    // Connecting arrows from Roots to Devices
    svg += el('line', { x1: 119, y1: 136, x2: 119, y2: 170, stroke: 'var(--color-axis)', 'stroke-width': 1.6, 'marker-end': 'url(#d3m-arr-axis)' });
    svg += el('line', { x1: 330, y1: 136, x2: 240, y2: 170, stroke: 'var(--color-axis)', 'stroke-width': 1.6, 'marker-end': 'url(#d3m-arr-axis)' });
    svg += el('line', { x1: 541, y1: 136, x2: 490, y2: 170, stroke: 'var(--color-axis)', 'stroke-width': 1.6, 'marker-end': 'url(#d3m-arr-axis)' });
    svg += el('line', { x1: 171, y1: 280, x2: 171, y2: 308, stroke: 'var(--color-axis)', 'stroke-width': 1.6, 'marker-end': 'url(#d3m-arr-axis)' });
    svg += el('line', { x1: 489, y1: 280, x2: 489, y2: 308, stroke: 'var(--color-axis)', 'stroke-width': 1.6, 'marker-end': 'url(#d3m-arr-axis)' });

    boxes.forEach((b) => {
      svg += el('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: 8, fill: b.bg, stroke: b.col, 'stroke-width': 1.5 });
      svg += text(b.x + 10, b.y + 18, b.title, { fill: b.col, 'font-size': 9.8, 'font-weight': 800 });
      svg += text(b.x + 10, b.y + 40, b.l1, { fill: 'var(--color-text)', 'font-size': 9.4, 'font-weight': 700 });
      svg += text(b.x + 10, b.y + 60, b.l2, { fill: 'var(--color-text)', 'font-size': 9.2, 'font-weight': 600 });
      svg += text(b.x + 10, b.y + 78, b.l3, { fill: 'var(--color-text-sub)', 'font-size': 9.0, 'font-weight': 700 });
    });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Master Formula Lineage Map from Root Physics to Devices and Systems">${svg}</svg>`;
  }

  SSD.slides['D3-M'] = {
    id: 'D3-M',
    chapter: 'Master Formula Map',
    shortCode: 'D3-M',
    title: '물리전자 1·2 전체 공식 계보도 (1장 요약)',
    subtitle: '시험 직전 인쇄해 들고 갈 수 있는 1페이지 핵심 수식 지도',
    render() {
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">D3-M</span>
            <h1 class="slide-title">물리전자 1·2 전체 공식 계보도 (Master Formula Map)</h1>
          </div>
          <span class="slide-subtitle">3일 완주 정리 · 확대/인쇄용 1페이지 치트맵</span>
        </div>
        <div class="slide-body" style="grid-template-columns: 1fr;">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="D3-M 물리전자 1·2 전체 공식 계보도">${buildSlideD3MSVG()}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">ROOT 3개(통계·수송·Poisson)에서 모든 소자 공식이 파생되는 흐름을 한눈에 확인하세요!</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">크게 보기 ⤢</button>
            </div>
          </div>
        </div>
      `;
    },
    tutor: {
      intuition: '이 한 장만 인쇄(White Academic PDF)해서 책상 앞에 붙여두면, 중간·기말고사 때 공식들이 서로 따로 노는 게 아니라 하나의 나무로 연결되어 있음을 계속 상기할 수 있습니다!',
      pitfalls: ['외워야 할 공식이 50개처럼 보이지만, 실제로는 <strong>상단 ROOT 3개</strong>의 변형일 뿐입니다.'],
      qa: [{ q: 'Q. PN 다이오드 I-V, BJT I_C, Solar Cell V_oc 공식에 공통으로 들어 있는 마법의 지수항은?', a: 'exp(qV / kT) 입니다! 열에너지 kT 대비 장벽 높이 변화 qV가 모든 접합 소자의 지수 법칙을 지배합니다.' }],
    },
  };

  /* ========================================================================
     SLIDE D3-Q: Day 3 & Final Comprehensive 5-Question Quiz
     ======================================================================== */
  SSD.slides['D3-Q'] = {
    id: 'D3-Q',
    chapter: 'Final Comprehensive Quiz',
    shortCode: 'D3-Q',
    title: 'Day 3 & 최종 종합 실전 퀴즈 (5문항)',
    subtitle: 'BJT · 광소자 · CMOS · 3D NAND 기말 핵심 즉시 채점',
    defaultState: { answers: {} },
    render(state) {
      const quizHtml = SSD.renderQuizSlide(
        {
          subtitle: 'Day 3 & 종합 마무리 — 목표: 5문항 중 4문항 이상!',
          questions: [
            {
              q: 'NPN BJT가 Forward Active 모드로 동작할 때 E-B와 C-B 접합의 바이어스는?',
              opts: ['E-B 순방향, C-B 역방향', 'E-B 역방향, C-B 순방향', '둘 다 순방향', '둘 다 역방향'],
              ans: 0,
              exp: 'Forward Active는 E-B 순방향으로 전자를 주입하고, C-B 역방향 전기장으로 전자를 99% 이상 수집하는 증폭 모드입니다.',
            },
            {
              q: 'BJT의 Early Effect(Base-Width Modulation)와 물리적으로 대응되는 MOSFET 현상은?',
              opts: ['Body Effect', 'Channel Length Modulation (CLM)', 'Zener Breakdown', 'Hall Effect'],
              ans: 1,
              exp: '둘 다 출력 전압(V_CE 또는 V_DS) 증가 시 공핍층이 유효 길이를 갉아먹어 출력 전류가 완만히 상승하는 현상입니다 (λ ↔ 1/V_A).',
            },
            {
              q: '태양전지(Solar Cell)에 빛을 매우 강하게 비추었을 때 개방전압 V_oc의 이론적 상한은?',
              opts: ['무한대로 증가한다', '항상 0 V이다', '열평형 장벽 V₀를 넘을 수 없다', '항복 전압 V_br과 같다'],
              ans: 2,
              exp: '순방향 전압이 V₀에 가까워지면 내부 전기장이 사라져 더 이상 광생성 EHP를 분리할 수 없으므로 V_oc < V₀가 물리적 상한입니다.',
            },
            {
              q: 'CMOS 인버터가 논리 "0" 또는 "1"을 유지할 때 정적(Static) 소비전력이 거의 0인 이유는?',
              opts: ['V_DD가 0 V라서', 'pMOS와 nMOS 중 하나가 항상 OFF라서', 'BJT를 사용해서', '커패시터가 없어서'],
              ans: 1,
              exp: '입력 HIGH/LOW에서 Pull-up(pMOS)과 Pull-down(nMOS) 중 한쪽이 반드시 꺼지므로 V_DD→GND 관통 전류 경로가 차단됩니다.',
            },
            {
              q: 'NAND Flash 셀에 전자(e⁻)를 주입(Program)하면 MOSFET의 문턱전압 V_T는 어떻게 변하는가?',
              opts: ['V_T가 상승한다 (오른쪽 이동)', 'V_T가 하강한다 (왼쪽 이동)', 'V_T는 변하지 않는다', 'V_T가 항상 0 V가 된다'],
              ans: 0,
              exp: 'ΔV_T = -Q_stored / C_CG 에서 저장된 전하 Q가 음수(-)이므로 ΔV_T > 0, 즉 V_T가 상승해 V_read에서 꺼짐("0")으로 읽힙니다.',
            },
          ],
        },
        state
      );
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">D3-Q</span>
            <h1 class="slide-title">Day 3 &amp; 최종 종합 실전 퀴즈 (5문항)</h1>
          </div>
          <span class="slide-subtitle">즉시 채점 · 완료 후 마지막 50번 완주 체크로 이동</span>
        </div>
        ${quizHtml}
      `;
    },
    tutor: {
      intuition: '5문항 중 4문항 이상 맞췄다면 3일 부트캠프 대성공입니다! 마지막 50번 슬라이드의 "3분 백지 설명 테스트"로 최종 마무리해 보세요.',
      pitfalls: ['Q5(NAND Flash 전하 주입 → V_T 상승)는 박하민 교수님 수업에서 매우 자주 강조되는 실무 연결 개념입니다.'],
      qa: [{ q: 'Q. 틀린 문항이 있다면 어떻게 복습할까요?', a: '목차(M)에서 해당 단원으로 바로 점프해 슬라이더를 한 번 더 조작해 보시면 2분 만에 완전히 자기 것이 됩니다!' }],
    },
  };

  /* ========================================================================
     SLIDE END (50): 3-Day Completion & 3-Minute Whiteboard Oral Test
     ======================================================================== */
  SSD.slides['END'] = {
    id: 'END',
    chapter: '3-Day Completion',
    shortCode: '50',
    title: '3일 완주! 3분 백지 설명 & 시험 직전 체크리스트',
    subtitle: '50 / 50 완주 축하합니다 · 튜터링 최종 구두 점검',
    render() {
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">50</span>
            <h1 class="slide-title">3일 완주! 스스로 해보는 3분 백지 설명 테스트</h1>
          </div>
          <span class="slide-subtitle">50 / 50 완료 · 설명할 수 있으면 진짜 아는 것!</span>
        </div>
        <div class="summary-grid">
          <div class="summary-card">
            <h3>Step 1 · 3분 스토리텔링 체크 (말로 설명해 보기)</h3>
            <ul>
              <li><strong>① Material:</strong> Si 3s+3p가 sp³ 혼성으로 왜 Bandgap(1.12 eV)을 만드는가?</li>
              <li><strong>② Transport:</strong> n₀p₀ = nᵢ²와 Drift vs Diffusion 부호를 헷갈리지 않고 설명할 수 있는가?</li>
              <li><strong>③ Junction:</strong> PN 접합 열평형(E_F 수평, 저도핑 쪽 넓은 W)과 Forward/Reverse 장벽 변화를 그릴 수 있는가?</li>
              <li><strong>④ Transistor:</strong> MOS Strong Inversion(2φ_F), V_T 3항, BJT Active 모드 밴드를 그릴 수 있는가?</li>
              <li><strong>⑤ System:</strong> CMOS 저전력 이유, Solar 4사분면, NAND Flash V_T 이동을 한 문장으로 말할 수 있는가?</li>
            </ul>
          </div>
          <div class="summary-card">
            <h3>Step 2 · 시험장 계산 실수 방지 TOP 5</h3>
            <ul>
              <li><strong>단위 통일:</strong> 모든 길이는 무조건 <strong>cm</strong>! (<span class="math" data-tex="1\\,\\mu\\text{m}=10^{-4}\\text{ cm},\\; 100\\,\\text{\\AA}=10^{-6}\\text{ cm}"></span>)</li>
              <li><strong>로그 구분:</strong> <span class="math" data-tex="0.0259\\ln(\\cdot)"></span> vs <span class="math" data-tex="0.060\\log_{10}(\\cdot)"></span> 혼동 금지!</li>
              <li><strong>부호 검산:</strong> 역방향 전압 <span class="math" data-tex="V<0"></span>이면 <span class="math" data-tex="W"></span>는 커지고 <span class="math" data-tex="C_j"></span>는 작아진다.</li>
              <li><strong>Body Effect:</strong> nMOS 역방향 <span class="math" data-tex="V_B<0"></span>이면 <span class="math" data-tex="\\sqrt{2\\phi_F - V_B}"></span>는 커지고 <span class="math" data-tex="V_T"></span> 상승!</li>
              <li><strong>Saturation 용어:</strong> MOSFET Sat = 증폭 / BJT Sat = 스위치 ON(<span class="math" data-tex="V_{CE}\\approx 0.2\\text{ V}"></span>).</li>
            </ul>
          </div>
          <div class="summary-card">
            <h3>Step 3 · 추천 복습 루틴 (개강 후)</h3>
            <ul>
              <li>매주 수업 전날, 해당 챕터 슬라이드 3~4장만 스마트폰으로 <strong>5분 예습</strong>.</li>
              <li>중간고사 직전: <strong>Day 2 (5-1 ~ D2-Q)</strong> + White Academic <strong>PDF 출력</strong>으로 예제 4문제 백지 재풀이.</li>
              <li>기말고사 직전: <strong>Day 3 (7-1 ~ D3-Q)</strong> + <strong>D3-M 공식 계보도</strong> 1장 암기.</li>
            </ul>
          </div>
          <div class="summary-card">
            <h3>바로 이동 (복습 바로가기)</h3>
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:4px;">
              <button type="button" class="cta-secondary" data-jump="0">Cover 로드맵</button>
              <button type="button" class="cta-secondary" data-jump="3-0">1주차 Si sp³</button>
              <button type="button" class="cta-secondary" data-jump="6-1E">7주차 V_T 대표예제</button>
              <button type="button" class="cta-secondary" data-jump="D3-M">전체 공식 계보도</button>
              <button type="button" class="cta-primary" data-jump="D1-Q">퀴즈 다시 풀기</button>
            </div>
          </div>
        </div>
      `;
    },
    tutor: {
      intuition: '3일 동안 정말 고생 많았습니다! 파인만 학습법처럼 5단계를 백지에 그리며 직접 소리 내어 "누군가에게 가르치듯 설명해 보는 3분"이 가장 강력한 장기 기억 고정 장치입니다.',
      pitfalls: ['모르는 부분이 나와도 괜찮습니다 — 그 지점만 다시 짚어주면 시험에서 절대 안 틀립니다!'],
      qa: [{ q: 'Q. 복학 후 첫 물리전자 시험, 가장 중요한 자신감 포인트는?', a: '이제 Energy Band Diagram이 외계어가 아니라 "전자가 굴러가고 정공이 뜨는 지도"로 보인다는 것! 절반 이상 이미 이긴 겁니다.' }],
    },
  };
})(window);
