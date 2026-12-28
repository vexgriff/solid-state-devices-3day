/* ==========================================================================
   Slide 0: Cover & 3-Day 50-Slide Boot Camp Roadmap
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  function renderRoadmapPipelineSVG() {
    const { el, text, standardDefs } = SSD.svg;
    const stages = [
      { x: 16, w: 196, title: 'Day 1 · 16 Slides', sub: '기초 · 밴드 · 캐리어 수송', color: 'var(--color-electron)', bg: 'var(--color-electron-soft)' },
      { x: 232, w: 196, title: 'Day 2 · 18 Slides ★', sub: 'PN 접합 · MOSFET (핵심)', color: 'var(--color-fermi)', bg: 'var(--color-fermi-soft)' },
      { x: 448, w: 196, title: 'Day 3 · 16 Slides', sub: 'BJT · 광소자 · IC · 총정리', color: 'var(--color-positive)', bg: 'var(--color-positive-soft)' },
    ];
    let inner = standardDefs('cov3');
    stages.forEach((s, i) => {
      inner += el('rect', { x: s.x, y: 16, width: s.w, height: 64, rx: 10, fill: s.bg, stroke: s.color, 'stroke-width': 2 });
      inner += text(s.x + s.w / 2, 42, s.title, { 'text-anchor': 'middle', fill: s.color, 'font-size': 13, 'font-weight': 800 });
      inner += text(s.x + s.w / 2, 64, s.sub, { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 11, 'font-weight': 700 });
      if (i < 2) {
        inner += el('line', { x1: s.x + s.w + 3, y1: 48, x2: stages[i + 1].x - 3, y2: 48, stroke: 'var(--color-axis)', 'stroke-width': 1.8, 'marker-end': 'url(#cov3-arr-axis)' });
      }
    });
    return `<svg viewBox="0 0 660 96" role="img" aria-label="3-Day 50-Slide Boot Camp Roadmap">${inner}</svg>`;
  }

  SSD.slides['0'] = {
    id: '0',
    chapter: 'Cover & 3-Day Roadmap',
    shortCode: 'Cover',
    title: '물리전자 3일 완성 50장 부트캠프',
    subtitle: 'Streetman 7th Ed. + 박하민 교수님 물리전자2 (1~14주차)',
    isCover: true,
    render() {
      return `
        <div class="cover-layout">
          <div class="cover-hero">
            <span class="cover-kicker">3-Day Boot Camp · 50 Slides · 단계별 예제 &amp; 즉시 채점 퀴즈</span>
            <h1 class="cover-title">반도체 소자 물리<br/>3일 완성 50장 튜터링 덱</h1>
            <p class="cover-desc">
              하루 3~4시간씩 3일 동안 <strong>핵심 직관(슬라이더) → 대표 계산 예제(단계별 펼치기) → 마무리 퀴즈</strong>
              리듬으로 물리전자 1·2 전체를 완전 정복하도록 설계했습니다.
            </p>
            <div class="cover-cta-row">
              <button type="button" class="cta-primary" data-jump="1-1">
                <span>Day 1 시작하기 (1-1)</span>
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" class="cta-secondary" data-jump="5-1">
                <span>Day 2 핵심 바로가기 (Ch.5)</span>
              </button>
              <button type="button" class="cta-secondary" data-action="cheatsheet">
                <span>상수·공식 치트시트</span>
              </button>
            </div>
          </div>

          <div class="cover-map-panel">
            <div class="diagram-box" style="flex:none; min-height:auto; cursor:default; padding:6px;">
              ${renderRoadmapPipelineSVG()}
            </div>
            <div class="day-roadmap-grid">
              <button type="button" class="day-rm-card d1" data-jump="1-1">
                <div class="day-rm-title"><span>Day 1 (16장)</span><span>→</span></div>
                <div class="day-rm-sub">Ch. 1–4 · 기초·밴드·수송</div>
                <div class="day-rm-list">• 결정·도핑·양자터널링<br/>• <strong>1주차 23p Si sp³ 밴드</strong><br/>• n₀/p₀ &amp; Drift-Diffusion 예제<br/>• Day 1 요약 + 4문항 퀴즈</div>
              </button>
              <button type="button" class="day-rm-card d2" data-jump="5-1">
                <div class="day-rm-title"><span>Day 2 (18장)</span><span>→</span></div>
                <div class="day-rm-sub">Ch. 5–6 · PN &amp; MOSFET ★</div>
                <div class="day-rm-list">• PN 열평형·V₀/W 예제·5주차 편차<br/>• Schottky/Ohmic &amp; <strong>6주차 V_FB</strong><br/>• <strong>7주차 V_T &amp; 10주차 Body 예제</strong><br/>• Short-Channel·GAA + 퀴즈</div>
              </button>
              <button type="button" class="day-rm-card d3" data-jump="7-1">
                <div class="day-rm-title"><span>Day 3 (16장)</span><span>→</span></div>
                <div class="day-rm-sub">Ch. 7–10 · BJT·광소자·IC</div>
                <div class="day-rm-list">• BJT 3모드 밴드·α/β 예제<br/>• <strong>13주차 Solar V_oc 예제</strong>·LED<br/>• CMOS·DRAM·3D V-NAND<br/>• 공식 계보도 + 최종 퀴즈</div>
              </button>
            </div>
          </div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '하루에 16~18장씩(오전 8장 + 오후 8장 + 마무리 퀴즈) 진행하면 3일 만에 물리전자 전체의 뼈대와 시험 계산 감각이 완벽히 복원됩니다.',
      pitfalls: [
        '<strong>계산 예제 슬라이드 활용법:</strong> 우측 [다음 단계 ▸] 버튼을 누르기 전에, 단위 변환(cm, Å, eV)과 대입 식을 먼저 종이에 직접 적어본 뒤 답을 확인해 보세요.',
        '<strong>상단 [Day 1 / Day 2 / Day 3] 버튼</strong>으로 매일 시작 위치로 바로 이동할 수 있습니다.',
      ],
      qa: [
        { q: 'Q. 3일 중 가장 중요한 날은 언제인가요?', a: 'Day 2(Ch. 5 PN 접합 & Ch. 6 MOSFET)가 물리전자2 전체 비중의 절반 이상이자 가장 많은 시험 문제가 출제되는 핵심 승부처입니다.' },
      ],
    },
  };
})(window);
