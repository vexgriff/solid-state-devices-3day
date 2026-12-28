/* ==========================================================================
   3-Day Boot Camp Slide Engine (50 Slides)
   Navigation, Day Pills, Step-by-Step Worked Examples, Interactive Quizzes,
   Dual Themes, KaTeX (+ Offline Fallback), Swipe, Expand Modal & Print PDF
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});

  // Complete 50-Slide 3-Day Curriculum Manifest (16 + 18 + 16 = 50)
  const CURRICULUM = [
    {
      day: 1,
      chapter: 'Day 1 · Cover & Ch. 1–2 기초 (5)',
      items: [
        { id: '0', code: '0', title: 'Cover & 3일 50장 로드맵' },
        { id: '1-1', code: '1-1', title: 'Diamond Lattice & Miller Indices' },
        { id: '1-2', code: '1-2', title: 'Epitaxy & Doping Basics' },
        { id: '2-1', code: '2-1', title: '1D Potential Well & Quantization' },
        { id: '2-2', code: '2-2', title: 'Quantum Tunneling Concept' },
      ],
    },
    {
      day: 1,
      chapter: 'Day 1 · Ch. 3–4 밴드 & 캐리어 수송 (11)',
      items: [
        { id: '3-0', code: '3-0', title: 'Energy Levels in Si (sp³ & Bandgap · 1주차)' },
        { id: '3-1', code: '3-1', title: 'Direct vs. Indirect E-k & Bands' },
        { id: '3-2', code: '3-2', title: 'Fermi-Dirac & Mass-Action Law' },
        { id: '3-2E', code: '3-2E', title: '[예제] n₀, p₀, E_F 수치 계산 (300K Si)' },
        { id: '3-3', code: '3-3', title: 'Drift, Mobility & Hall Effect' },
        { id: '4-1', code: '4-1', title: 'Recombination & Quasi-Fermi Levels' },
        { id: '4-2', code: '4-2', title: 'Drift-Diffusion & Continuity Eq.' },
        { id: '4-2E', code: '4-2E', title: '[예제] Drift vs. Diffusion 부호 & Einstein' },
        { id: '4-3', code: '4-3', title: 'Diffusion Length & Haynes-Shockley' },
        { id: 'D1-S', code: 'D1-S', title: 'Day 1 핵심 연결 맵 (Material→Transport)' },
        { id: 'D1-Q', code: 'D1-Q', title: 'Day 1 실전 퀴즈 (4문항 즉시 채점)' },
      ],
    },
    {
      day: 2,
      chapter: 'Day 2 · Ch. 5 PN & M-S 접합 (8 · 2–5주차)',
      items: [
        { id: '5-1', code: '5-1', title: 'PN Junction Fab & Thermal Equilibrium' },
        { id: '5-1E', code: '5-1E', title: '[예제] p⁺-n 접합 V₀, W, x_p, x_n, |ℰ₀| 계산' },
        { id: '5-2', code: '5-2', title: 'Forward/Reverse Bias & Ideal Diode I-V' },
        { id: '5-2B', code: '5-2B', title: 'Minority Carrier Injection (Δp_n, Δn_p)' },
        { id: '5-2D', code: '5-2D', title: 'Deviations from Simple Theory (5주차)' },
        { id: '5-3', code: '5-3', title: 'Breakdown, Capacitance & Reverse Recovery' },
        { id: '5-3E', code: '5-3E', title: '[예제] Zener 회로 & C_j / t_sd 계산' },
        { id: '5-4', code: '5-4', title: 'Metal-Semiconductor: Schottky vs. Ohmic' },
      ],
    },
    {
      day: 2,
      chapter: 'Day 2 · Ch. 6 MOS & MOSFET (10 · 6–10주차)',
      items: [
        { id: '6-0', code: '6-0', title: 'MOSCAP Work Function Φ_ms & V_FB (6주차)' },
        { id: '6-1', code: '6-1', title: 'MOS Capacitor Bands & High/Low C-V' },
        { id: '6-1E', code: '6-1E', title: '[대표예제] 7주차 φ_F, W_m, C_ox, V_T 풀이' },
        { id: '6-2', code: '6-2', title: 'Threshold V_T & MOSFET I_D–V_DS' },
        { id: '6-2B', code: '6-2B', title: 'Transfer Curve (I_D–V_G), g_m & Body Effect' },
        { id: '6-2E', code: '6-2E', title: '[예제] 10주차 Body Bias V_B → ΔV_T 계산' },
        { id: '6-3', code: '6-3', title: 'Short-Channel Effects (DIBL, v_sat, SS)' },
        { id: '6-4', code: '6-4', title: 'Modern Scaling: HKMG, FinFET & GAA' },
        { id: 'D2-S', code: 'D2-S', title: 'Day 2 핵심 연결 맵 (PN→Schottky→MOS)' },
        { id: 'D2-Q', code: 'D2-Q', title: 'Day 2 실전 퀴즈 (4문항 즉시 채점)' },
      ],
    },
    {
      day: 3,
      chapter: 'Day 3 · Ch. 7 BJT (5 · 11–12주차)',
      items: [
        { id: '7-1', code: '7-1', title: 'NPN Structure, 4 Modes & Minority Profile' },
        { id: '7-1B', code: '7-1B', title: 'BJT 3모드 Energy Band 비교 (Active/Sat/Cut)' },
        { id: '7-2', code: '7-2', title: 'Current Gain (α, β) & Output I_C–V_CE' },
        { id: '7-2E', code: '7-2E', title: '[예제] γ, B, α, β 계산 & PNP/NPN 부호' },
        { id: '7-3', code: '7-3', title: 'Early Effect & MOSFET vs. BJT 비교' },
      ],
    },
    {
      day: 3,
      chapter: 'Day 3 · Ch. 8–10 광소자·IC·최종 정리 (11)',
      items: [
        { id: '8-1', code: '8-1', title: 'Photodiode & Solar Cell 4th-Quad I-V' },
        { id: '8-1E', code: '8-1E', title: '[예제] 13주차 Solar Cell I_op, V_oc, FF 풀이' },
        { id: '8-2', code: '8-2', title: 'Direct-Bandgap LED & Laser Cavity' },
        { id: '8-2B', code: '8-2B', title: '광소자 3총사 한눈 비교 (PD/PV/LED·LD)' },
        { id: '9-1', code: '9-1', title: 'CMOS Inverter Cross-Section & VTC' },
        { id: '9-2', code: '9-2', title: 'Memory: 6T SRAM, 1T1C DRAM, Flash' },
        { id: '9-2B', code: '9-2B', title: '3D V-NAND Flash 동작 & 신뢰성 심화' },
        { id: '10-1', code: '10-1', title: '2D–1D–0D DOS & Emerging Nanoelectronics' },
        { id: 'D3-M', code: 'D3-M', title: '물리전자 1·2 전체 공식 계보도 (1장 요약)' },
        { id: 'D3-Q', code: 'D3-Q', title: 'Day 3 최종 종합 퀴즈 (5문항 즉시 채점)' },
        { id: 'END', code: '50', title: '3일 완주 체크 & 3분 백지 설명 테스트' },
      ],
    },
  ];

  const DAY_STARTS = { 1: '0', 2: '5-1', 3: '7-1' };

  const slideDayMap = {};
  CURRICULUM.forEach((g) => {
    g.items.forEach((it) => {
      slideDayMap[it.id] = g.day;
    });
  });

  const activeSlideIds = CURRICULUM.flatMap((g) => g.items)
    .map((it) => it.id)
    .filter((id) => Boolean(SSD.slides && SSD.slides[id]));

  const slideState = {};
  activeSlideIds.forEach((id) => {
    const def = SSD.slides[id].defaultState;
    slideState[id] = def ? JSON.parse(JSON.stringify(def)) : {};
  });

  let currentIdx = 0;
  let zoomLevel = 1;

  function safeGet(k, fallback) {
    try {
      return localStorage.getItem(k) || fallback;
    } catch (_) {
      return fallback;
    }
  }
  function safeSet(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (_) {}
  }

  function texFallback(tex) {
    return tex
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
      .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
      .replace(/\\ln/g, 'ln')
      .replace(/\\log_\{10\}/g, 'log₁₀')
      .replace(/\\left|\\right|\\!|\\quad/g, ' ')
      .replace(/\\varepsilon_s|\\varepsilon_\{si\}/gi, 'εₛ')
      .replace(/\\varepsilon_\{ox\}/g, 'ε_ox')
      .replace(/\\varepsilon_0/g, 'ε₀')
      .replace(/\\varepsilon_r/g, 'εᵣ')
      .replace(/\\Phi_\{ms\}/g, 'Φ_ms')
      .replace(/\\Phi_B/g, 'Φ_B')
      .replace(/\\Phi_m/g, 'Φₘ')
      .replace(/\\Phi_s/g, 'Φₛ')
      .replace(/\\phi_F/g, 'φ_F')
      .replace(/\\phi_s/g, 'φₛ')
      .replace(/\\chi/g, 'χ')
      .replace(/\\tau_p/g, 'τₚ')
      .replace(/\\tau_n/g, 'τₙ')
      .replace(/\\rho/g, 'ρ')
      .replace(/\\mu/g, 'μ')
      .replace(/\\gamma/g, 'γ')
      .replace(/\\alpha/g, 'α')
      .replace(/\\beta/g, 'β')
      .replace(/\\lambda/g, 'λ')
      .replace(/\\Delta/g, 'Δ')
      .replace(/\\mathcal\{E\}/g, 'ℰ')
      .replace(/\\times/g, '×')
      .replace(/\\propto/g, '∝')
      .replace(/\\approx/g, '≈')
      .replace(/\\lesssim/g, '≲')
      .replace(/\\gtrsim/g, '≳')
      .replace(/\\gg/g, '≫')
      .replace(/\\ll/g, '≪')
      .replace(/\\ge/g, '≥')
      .replace(/\\le/g, '≤')
      .replace(/\\text\{([^}]+)\}/g, '$1')
      .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
      .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
      .replace(/\\/g, '');
  }

  function renderMathIn(root) {
    const nodes = root.querySelectorAll('.math[data-tex]');
    nodes.forEach((node) => {
      const tex = node.getAttribute('data-tex');
      if (!tex) return;
      if (global.katex && typeof global.katex.render === 'function') {
        try {
          global.katex.render(tex, node, { throwOnError: false, displayMode: false });
          return;
        } catch (_) {}
      }
      node.innerHTML = texFallback(tex);
    });
  }

  // Reusable Helpers for Step-by-Step Worked Examples & Interactive Quizzes
  SSD.renderStepExample = function (cfg, state) {
    const step = state.step || 1;
    const total = cfg.steps.length;
    const cardsHtml = cfg.steps
      .map((st, idx) => {
        const num = idx + 1;
        const hidden = num > step;
        const cls = `step-card${hidden ? ' is-hidden' : ''}${num === total && !hidden ? ' is-final' : ''}`;
        return `
          <div class="${cls}" data-reveal-step="${num}">
            <div class="step-head">
              <span>Step ${num}. ${st.title}</span>
              <span>${hidden ? '클릭하여 펼치기 ▾' : num === total ? '최종 결과 ★' : '확인 ✓'}</span>
            </div>
            <div class="step-body">
              ${st.tex ? `<div class="step-formula math" data-tex="${st.tex.replace(/"/g, '&quot;')}"></div>` : ''}
              <div>${st.note}</div>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="step-controls">
        <span class="step-status">풀이 진행: ${step} / ${total} 단계</span>
        <div class="step-btn-row">
          <button type="button" class="step-btn" data-step-action="reset">초기화</button>
          <button type="button" class="step-btn" data-step-action="all">전체 보기</button>
          <button type="button" class="step-btn step-btn-next" data-step-action="next" ${step >= total ? 'disabled' : ''}>다음 단계 ▸</button>
        </div>
      </div>
      <div class="step-list">${cardsHtml}</div>
    `;
  };

  SSD.renderQuizSlide = function (cfg, state) {
    const answers = state.answers || {};
    let correctCount = 0;
    let answeredCount = 0;
    cfg.questions.forEach((q, qi) => {
      if (answers[qi] !== undefined) {
        answeredCount++;
        if (answers[qi] === q.ans) correctCount++;
      }
    });

    const gridCls = cfg.questions.length >= 5 ? 'quiz-grid cols-5' : 'quiz-grid';
    const cardsHtml = cfg.questions
      .map((q, qi) => {
        const picked = answers[qi];
        const isDone = picked !== undefined;
        const optsHtml = q.opts
          .map((opt, oi) => {
            let cls = 'quiz-opt';
            if (isDone) {
              if (oi === q.ans) cls += ' is-correct';
              else if (oi === picked) cls += ' is-wrong';
            }
            return `<button type="button" class="${cls}" data-quiz-q="${qi}" data-quiz-o="${oi}">${opt}</button>`;
          })
          .join('');
        return `
          <div class="quiz-card">
            <p class="quiz-q">Q${qi + 1}. ${q.q}</p>
            <div class="quiz-opts">${optsHtml}</div>
            <p class="quiz-exp" ${isDone ? '' : 'hidden'}><strong>${picked === q.ans ? '정답!' : '오답 — 정답 해설:'}</strong> ${q.exp}</p>
          </div>
        `;
      })
      .join('');

    return `
      <div class="quiz-layout">
        <div class="quiz-scorebar">
          <span>${cfg.subtitle}</span>
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="quiz-score-val">채점: ${correctCount} / ${cfg.questions.length} (${answeredCount}문항 응답)</span>
            <button type="button" class="step-btn quiz-reset-btn" data-quiz-reset="true">다시 풀기</button>
          </div>
        </div>
        <div class="${gridCls}">${cardsHtml}</div>
      </div>
    `;
  };

  // DOM References
  const htmlEl = document.documentElement;
  const slideCanvas = document.getElementById('slide-canvas');
  const printDeck = document.getElementById('print-deck');
  const topbarChapter = document.getElementById('topbar-chapter');
  const progressFill = document.getElementById('progress-fill');
  const slideCounter = document.getElementById('slide-counter');
  const mSlideCode = document.getElementById('m-slide-code');
  const mSlideCounter = document.getElementById('m-slide-counter');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const mBtnPrev = document.getElementById('m-btn-prev');
  const mBtnNext = document.getElementById('m-btn-next');
  const btnTheme = document.getElementById('btn-theme');
  const themeLabel = document.getElementById('theme-label');
  const btnNotes = document.getElementById('btn-notes');
  const mBtnNotes = document.getElementById('m-btn-notes');
  const btnTutor = document.getElementById('btn-tutor');
  const btnMenu = document.getElementById('btn-menu');
  const mBtnMenu = document.getElementById('m-btn-menu');
  const btnCheatsheet = document.getElementById('btn-cheatsheet');
  const btnPrint = document.getElementById('btn-print');

  const backdrop = document.getElementById('drawer-backdrop');
  const chapterDrawer = document.getElementById('chapter-drawer');
  const drawerList = document.getElementById('drawer-list');
  const tutorDrawer = document.getElementById('tutor-drawer');
  const tutorContent = document.getElementById('tutor-content');
  const tutorSlideRef = document.getElementById('tutor-slide-ref');

  const csModal = document.getElementById('cheatsheet-modal');
  const csBody = document.getElementById('cheatsheet-body');
  const dmModal = document.getElementById('diagram-modal');
  const dmTitle = document.getElementById('dm-title');
  const dmStage = document.getElementById('dm-stage');
  const zoomReadout = document.getElementById('zoom-readout');

  function applyTheme(theme) {
    const t = theme === 'light' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', t);
    themeLabel.textContent = t === 'dark' ? 'White' : 'Dark';
    safeSet('ssd3-theme', t);
  }

  function applyNotesMode(on) {
    const enabled = Boolean(on);
    htmlEl.setAttribute('data-notes', enabled ? 'on' : 'off');
    btnNotes.setAttribute('aria-pressed', String(enabled));
    mBtnNotes.setAttribute('aria-pressed', String(enabled));
    if (enabled && htmlEl.getAttribute('data-theme') !== 'light') {
      applyTheme('light');
    }
  }

  function renderCurrentSlide() {
    const id = activeSlideIds[currentIdx];
    const slide = SSD.slides[id];
    const st = slideState[id];
    const dayNum = slideDayMap[id] || 1;

    slideCanvas.innerHTML = slide.render(st);
    // Inject compact Day badge into slide header if not cover
    const headLeft = slideCanvas.querySelector('.slide-head-left');
    if (headLeft && !slide.isCover && !headLeft.querySelector('.slide-day-tag')) {
      const tag = document.createElement('span');
      tag.className = `slide-day-tag d${dayNum}`;
      tag.textContent = `Day ${dayNum}`;
      headLeft.insertBefore(tag, headLeft.firstChild);
    }

    renderMathIn(slideCanvas);

    // Update topbar Day pills
    document.querySelectorAll('.day-pill').forEach((pill) => {
      const pDay = Number(pill.getAttribute('data-day-jump'));
      pill.classList.toggle('is-active', pDay === dayNum);
      pill.classList.toggle(`day-${pDay}`, true);
    });

    topbarChapter.textContent = `Day ${dayNum} · ${slide.shortCode}`;
    const total = activeSlideIds.length;
    const counterStr = `${currentIdx + 1} / ${total}`;
    slideCounter.textContent = counterStr;
    mSlideCode.textContent = slide.shortCode;
    mSlideCounter.textContent = counterStr;
    progressFill.style.width = `${((currentIdx + 1) / total) * 100}%`;

    const isFirst = currentIdx === 0;
    const isLast = currentIdx === total - 1;
    btnPrev.disabled = isFirst;
    mBtnPrev.disabled = isFirst;
    btnNext.disabled = isLast;
    mBtnNext.disabled = isLast;

    bindSlideInteractions(id);
    renderTutorContent(slide);
    buildDrawerMenu();

    try {
      if (global.location.hash !== `#${id}`) {
        global.history.replaceState(null, '', `#${id}`);
      }
    } catch (_) {}
  }

  function bindSlideInteractions(id) {
    slideCanvas.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => goToId(btn.getAttribute('data-jump')));
    });

    slideCanvas.querySelectorAll('[data-action="cheatsheet"]').forEach((btn) => {
      btn.addEventListener('click', openCheatSheet);
    });

    slideCanvas.querySelectorAll('input[type="range"][data-bind]').forEach((slider) => {
      slider.addEventListener('input', (e) => {
        const key = slider.getAttribute('data-bind');
        slideState[id][key] = parseFloat(e.target.value);
        const activeId = slider.id;
        renderCurrentSlide();
        const refocused = document.getElementById(activeId);
        if (refocused) refocused.focus({ preventScroll: true });
      });
    });

    slideCanvas.querySelectorAll('[data-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, v] = btn.getAttribute('data-set').split(':');
        slideState[id][k] = v;
        renderCurrentSlide();
      });
    });

    // Step-by-step worked example controls
    slideCanvas.querySelectorAll('[data-step-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-step-action');
        const total = slideCanvas.querySelectorAll('.step-card').length || 4;
        if (act === 'next') slideState[id].step = Math.min(total, (slideState[id].step || 1) + 1);
        else if (act === 'all') slideState[id].step = total;
        else if (act === 'reset') slideState[id].step = 1;
        renderCurrentSlide();
      });
    });
    slideCanvas.querySelectorAll('.step-card.is-hidden[data-reveal-step]').forEach((card) => {
      card.addEventListener('click', () => {
        const targetStep = parseInt(card.getAttribute('data-reveal-step'), 10);
        slideState[id].step = Math.max(slideState[id].step || 1, targetStep);
        renderCurrentSlide();
      });
    });

    // Interactive quiz handlers
    slideCanvas.querySelectorAll('[data-quiz-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qi = parseInt(btn.getAttribute('data-quiz-q'), 10);
        const oi = parseInt(btn.getAttribute('data-quiz-o'), 10);
        slideState[id].answers = slideState[id].answers || {};
        slideState[id].answers[qi] = oi;
        renderCurrentSlide();
      });
    });
    slideCanvas.querySelectorAll('[data-quiz-reset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        slideState[id].answers = {};
        renderCurrentSlide();
      });
    });

    // Tap-to-expand SVG diagrams
    slideCanvas.querySelectorAll('.diagram-box[data-expand-title]').forEach((box) => {
      box.addEventListener('click', () => {
        const svg = box.querySelector('svg');
        if (!svg) return;
        openDiagramModal(box.getAttribute('data-expand-title'), svg.outerHTML);
      });
    });
    slideCanvas.querySelectorAll('[data-expand-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = slideCanvas.querySelector('.diagram-box[data-expand-title]');
        const svg = box && box.querySelector('svg');
        if (!svg) return;
        openDiagramModal(box.getAttribute('data-expand-title'), svg.outerHTML);
      });
    });
  }

  function renderTutorContent(slide) {
    tutorSlideRef.textContent = `${slide.shortCode} · ${slide.title}`;
    const t = slide.tutor;
    if (!t) {
      tutorContent.innerHTML = '<div class="tutor-card"><p>이 슬라이드의 튜터 노트가 없습니다.</p></div>';
      return;
    }
    const pitfallsHtml = (t.pitfalls || []).map((p) => `<li>${p}</li>`).join('');
    const qaHtml = (t.qa || [])
      .map(
        (item) => `
      <div class="tutor-qa-item">
        <p class="tutor-q">${item.q}</p>
        <details class="tutor-a-details">
          <summary>모범 답안 보기</summary>
          <p>${item.a}</p>
        </details>
      </div>
    `
      )
      .join('');

    tutorContent.innerHTML = `
      <div class="tutor-card">
        <span class="tutor-tag">핵심 직관 비유 (Intuition)</span>
        <p>${t.intuition}</p>
      </div>
      <div class="tutor-card">
        <span class="tutor-tag pitfall">복학생이 자주 헷갈리는 포인트</span>
        <ul>${pitfallsHtml}</ul>
      </div>
      <div class="tutor-card">
        <span class="tutor-tag qa">튜터링 확인 질문 (Check Questions)</span>
        ${qaHtml}
      </div>
    `;
    renderMathIn(tutorContent);
  }

  function buildDrawerMenu() {
    const curId = activeSlideIds[currentIdx];
    drawerList.innerHTML = CURRICULUM.map((group) => {
      const itemsHtml = group.items
        .map((item) => {
          const isLive = Boolean(SSD.slides && SSD.slides[item.id]);
          const isCur = item.id === curId;
          const cls = `drawer-item${isCur ? ' is-current' : ''}`;
          return `
            <button type="button" class="${cls}" ${isLive ? `data-nav="${item.id}"` : 'disabled'}>
              <span class="drawer-code">${item.code}</span>
              <span>${item.title}</span>
            </button>
          `;
        })
        .join('');
      return `
        <div class="drawer-ch-group">
          <div class="drawer-ch-head"><span>${group.chapter}</span></div>
          ${itemsHtml}
        </div>
      `;
    }).join('');

    drawerList.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToId(btn.getAttribute('data-nav'));
        closeAllOverlays();
      });
    });
  }

  function closeAllOverlays() {
    backdrop.hidden = true;
    chapterDrawer.hidden = true;
    tutorDrawer.hidden = true;
    csModal.hidden = true;
    dmModal.hidden = true;
    btnTutor.setAttribute('aria-pressed', 'false');
  }

  function openChapterDrawer() {
    closeAllOverlays();
    backdrop.hidden = false;
    chapterDrawer.hidden = false;
  }

  function toggleTutorDrawer() {
    const willOpen = tutorDrawer.hidden;
    closeAllOverlays();
    if (willOpen) {
      backdrop.hidden = false;
      tutorDrawer.hidden = false;
      btnTutor.setAttribute('aria-pressed', 'true');
    }
  }

  function openCheatSheet() {
    closeAllOverlays();
    if (!csBody.innerHTML.trim()) {
      csBody.innerHTML = SSD.buildCheatSheetHTML();
      renderMathIn(csBody);
    }
    csModal.hidden = false;
  }

  function openDiagramModal(title, svgMarkup) {
    closeAllOverlays();
    dmTitle.textContent = title;
    dmStage.innerHTML = svgMarkup;
    zoomLevel = 1;
    updateZoom();
    dmModal.hidden = false;
  }

  function updateZoom() {
    dmStage.style.transform = `scale(${zoomLevel})`;
    zoomReadout.textContent = `${Math.round(zoomLevel * 100)}%`;
  }

  function buildPrintDeck() {
    printDeck.innerHTML = activeSlideIds
      .map((id) => {
        const slide = SSD.slides[id];
        const printSt = Object.assign({}, slideState[id], { step: 99 });
        return `<div class="print-slide-page">${slide.render(printSt)}</div>`;
      })
      .join('');
    renderMathIn(printDeck);
  }

  function goToIdx(idx) {
    const clamped = Math.max(0, Math.min(activeSlideIds.length - 1, idx));
    if (clamped !== currentIdx) {
      currentIdx = clamped;
      renderCurrentSlide();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function goToId(id) {
    const idx = activeSlideIds.indexOf(id);
    if (idx >= 0) goToIdx(idx);
  }

  function nextSlide() { goToIdx(currentIdx + 1); }
  function prevSlide() { goToIdx(currentIdx - 1); }

  btnPrev.addEventListener('click', prevSlide);
  btnNext.addEventListener('click', nextSlide);
  mBtnPrev.addEventListener('click', prevSlide);
  mBtnNext.addEventListener('click', nextSlide);

  document.querySelectorAll('[data-day-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = Number(btn.getAttribute('data-day-jump'));
      if (DAY_STARTS[d]) goToId(DAY_STARTS[d]);
    });
  });

  btnTheme.addEventListener('click', () => {
    const cur = htmlEl.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  btnNotes.addEventListener('click', () => applyNotesMode(htmlEl.getAttribute('data-notes') !== 'on'));
  mBtnNotes.addEventListener('click', () => applyNotesMode(htmlEl.getAttribute('data-notes') !== 'on'));

  btnMenu.addEventListener('click', openChapterDrawer);
  mBtnMenu.addEventListener('click', openChapterDrawer);
  btnTutor.addEventListener('click', toggleTutorDrawer);
  btnCheatsheet.addEventListener('click', openCheatSheet);
  btnPrint.addEventListener('click', () => {
    buildPrintDeck();
    global.print();
  });
  global.addEventListener('beforeprint', buildPrintDeck);

  backdrop.addEventListener('click', closeAllOverlays);
  document.getElementById('btn-close-drawer').addEventListener('click', closeAllOverlays);
  document.getElementById('btn-close-tutor').addEventListener('click', closeAllOverlays);
  document.getElementById('btn-close-cs').addEventListener('click', closeAllOverlays);
  document.getElementById('btn-close-dm').addEventListener('click', closeAllOverlays);

  csModal.addEventListener('click', (e) => { if (e.target === csModal) closeAllOverlays(); });
  dmModal.addEventListener('click', (e) => { if (e.target === dmModal) closeAllOverlays(); });

  document.getElementById('btn-zoom-in').addEventListener('click', () => {
    zoomLevel = Math.min(2.2, +(zoomLevel + 0.2).toFixed(2));
    updateZoom();
  });
  document.getElementById('btn-zoom-out').addEventListener('click', () => {
    zoomLevel = Math.max(0.8, +(zoomLevel - 0.2).toFixed(2));
    updateZoom();
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'Escape') { closeAllOverlays(); return; }
    const anyModalOpen = !csModal.hidden || !dmModal.hidden || !chapterDrawer.hidden;
    if (anyModalOpen) return;

    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'm' || e.key === 'M') {
      openChapterDrawer();
    } else if (e.key === 'c' || e.key === 'C') {
      openCheatSheet();
    } else if (e.key === 't' || e.key === 'T') {
      toggleTutorDrawer();
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  let touchBlocked = false;

  slideCanvas.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    const t = e.target;
    touchBlocked = Boolean(t && (t.tagName === 'INPUT' || t.closest('.interactive-bar')));
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  slideCanvas.addEventListener('touchend', (e) => {
    if (touchBlocked || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });

  function boot() {
    applyTheme(safeGet('ssd3-theme', 'dark'));
    const initialHash = (global.location.hash || '').replace(/^#/, '');
    if (initialHash && activeSlideIds.includes(initialHash)) {
      currentIdx = activeSlideIds.indexOf(initialHash);
    }
    renderCurrentSlide();
    global.addEventListener('load', () => {
      renderMathIn(slideCanvas);
      renderMathIn(tutorContent);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
