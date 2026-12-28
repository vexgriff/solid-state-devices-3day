/* ==========================================================================
   Chapter 6: Field-Effect Transistors (4 Slides)
   Aligned with Streetman 7th Ed. & Prof. Hamin Park Weeks 6–10
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  /* ========================================================================
     SLIDE 6-1: MOS Capacitor Bands (Acc/Dep/Inv) & High/Low-Freq C-V
     ======================================================================== */
  function buildSlide61SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const vg = state.mosVg; // -2.0 to +2.0 V (Vfb = -0.5V, Vt = +0.7V)
    const Vfb = -0.5;
    const Vt = 0.7;

    let regime = 'Depletion';
    let regColor = 'var(--color-fermi)';
    let regBg = 'var(--color-fermi-soft)';
    if (vg < Vfb - 0.08) {
      regime = 'Accumulation (V_G < V_FB)';
      regColor = 'var(--color-hole)';
      regBg = 'var(--color-hole-soft)';
    } else if (vg >= Vt) {
      regime = 'Strong Inversion (V_G ≥ V_T)';
      regColor = 'var(--color-electron)';
      regBg = 'var(--color-electron-soft)';
    } else if (Math.abs(vg - Vfb) <= 0.08) {
      regime = 'Flat-Band (V_G = V_FB)';
    } else {
      regime = 'Depletion (0 < φₛ < 2φ_F)';
    }

    let svg = standardDefs('s61');

    // === LEFT PANEL: Live p-Substrate MOS Energy Band Diagram (x=10..344, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 334, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 29, '(a) p-Sub MOSCAP Band', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    svg += badge(250, 26, regime, regBg, regColor, { w: 168, h: 19, fontSize: 9.6 });

    const mxL = 24;
    const oxL = 82;
    const oxR = 132;
    const sxR = 328;

    // Surface band bending in px: negative (upward) in Acc, positive (downward) in Dep/Inv
    // Bulk p-type: yEFs = 236, yEvB = 252, yEiB = 204, yEcB = 156 (Eg = 96px, q*phi_F = 32px -> 2*q*phi_F = 64px)
    const yEFs = 236;
    const yEvB = 254;
    const yEiB = 204;
    const yEcB = 154;
    const phiF_px = yEFs - yEiB; // 32 px

    let bendPx = 0; // positive = downward band bending at Si-SiO2 interface
    if (vg < Vfb) {
      bendPx = Math.max(-34, (vg - Vfb) * 24);
    } else if (vg < Vt) {
      bendPx = ((vg - Vfb) / (Vt - Vfb)) * (2 * phiF_px); // 0 to 64 px
    } else {
      bendPx = 2 * phiF_px + Math.min(20, (vg - Vt) * 14); // pinned near 2*phi_F + slight overdrive
    }

    // Oxide tilt matches Vg - Vfb
    const oxTiltPx = Math.max(-44, Math.min(54, (vg - Vfb) * 28));
    const yEFm = yEFs + oxTiltPx;

    // Metal block
    svg += el('rect', { x: mxL, y: 58, width: oxL - mxL, height: 316, fill: 'var(--color-metal-soft)', opacity: 0.45 });
    svg += el('rect', { x: mxL, y: Math.max(66, Math.min(340, yEFm)), width: oxL - mxL, height: Math.max(20, 374 - Math.max(66, Math.min(340, yEFm))), fill: 'url(#s61-hatch-metal)' });
    svg += el('line', { x1: mxL, y1: yEFm.toFixed(1), x2: oxL, y2: yEFm.toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 2.2 });
    svg += text(52, 74, 'Gate', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(52, yEFm - 6, 'E_Fm', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });

    // Oxide trapezoid (SiO2)
    const yOxTopR = 86 + bendPx * 0.45;
    const yOxTopL = yOxTopR + oxTiltPx * 0.85;
    const yOxBotR = 328 + bendPx * 0.35;
    const yOxBotL = yOxBotR + oxTiltPx * 0.7;
    svg += el('polygon', {
      points: `${oxL},${yOxTopL.toFixed(1)} ${oxR},${yOxTopR.toFixed(1)} ${oxR},${yOxBotR.toFixed(1)} ${oxL},${yOxBotL.toFixed(1)}`,
      fill: 'var(--color-oxide-soft)',
      stroke: 'var(--color-oxide)',
      'stroke-width': 1.8,
    });
    svg += text((oxL + oxR) / 2, 118, 'SiO₂', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 10.5, 'font-weight': 800 });

    // Semiconductor bands bending across depletion depth W_d
    const wdPx = vg <= Vfb ? 56 : Math.min(132, 46 + Math.sqrt(Math.max(0, bendPx) / 64) * 78);
    const makeMOSBand = (yBulk) => {
      const ySurf = yBulk + bendPx;
      const pts = [];
      for (let i = 0; i <= 50; i++) {
        const px = oxR + ((sxR - oxR) * i) / 50;
        const u = Math.min(1, (px - oxR) / wdPx);
        const frac = (1 - u) * (1 - u);
        pts.push([px, yBulk + frac * (ySurf - yBulk)]);
      }
      return polylinePath(pts);
    };

    if (vg > Vfb) {
      svg += el('rect', { x: oxR, y: 58, width: wdPx.toFixed(1), height: 316, fill: 'var(--color-depletion)' });
    }
    svg += el('path', { d: makeMOSBand(yEcB), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += el('path', { d: makeMOSBand(yEiB), fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
    svg += el('path', { d: makeMOSBand(yEvB), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.5 });
    svg += el('line', { x1: oxR, y1: yEFs, x2: sxR, y2: yEFs, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '6 3' });

    svg += text(sxR - 2, yEcB - 6, 'Ec', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(sxR - 2, yEiB - 5, 'Ei', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10 });
    svg += text(sxR - 2, yEFs - 5, 'E_Fs', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    svg += text(sxR - 2, yEvB + 14, 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });

    // Surface carrier indicator (accumulated holes vs inversion electrons)
    if (vg < Vfb - 0.1) {
      [0, 1, 2].forEach((k) => {
        svg += text(oxR + 10, yEvB + bendPx + 14 + k * 14, '+', { fill: 'var(--color-hole)', 'font-size': 12, 'font-weight': 900 });
      });
      svg += text(226, 396, '표면에 다수 정공(+) 축적 → C ≈ C_ox', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    } else if (vg >= Vt) {
      [0, 1, 2].forEach((k) => {
        svg += text(oxR + 10, yEcB + bendPx - 4 - k * 15, '−', { fill: 'var(--color-electron)', 'font-size': 12.5, 'font-weight': 900 });
      });
      svg += text(226, 396, 'Ei < E_Fs (φₛ ≥ 2φ_F): 표면에 전자(n-채널) 반전!', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });
    } else {
      svg += text(226, 396, '표면 정공 밀려남 → 고정 음이온(−) 공핍층 W_d 형성', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    }

    // === RIGHT PANEL: High-Frequency vs. Low-Frequency C-V Curve (x=356..650, y=10..426) ===
    svg += el('rect', { x: 356, y: 10, width: 294, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(368, 29, '(b) MOS C-V (Low vs. High Freq)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const cxL = 402;
    const cxR = 634;
    const cyT = 68;
    const cyB = 342;
    const mapVX = scaleLinear([-2.0, 2.0], [cxL, cxR]);
    const mapCY = scaleLinear([0, 1.15], [cyB, cyT]);

    // Regime background bands
    svg += el('rect', { x: cxL, y: cyT, width: (mapVX(Vfb) - cxL).toFixed(1), height: cyB - cyT, fill: 'var(--color-hole-soft)', opacity: 0.35 });
    svg += el('rect', { x: mapVX(Vfb).toFixed(1), y: cyT, width: (mapVX(Vt) - mapVX(Vfb)).toFixed(1), height: cyB - cyT, fill: 'var(--color-fermi-soft)', opacity: 0.35 });
    svg += el('rect', { x: mapVX(Vt).toFixed(1), y: cyT, width: (cxR - mapVX(Vt)).toFixed(1), height: cyB - cyT, fill: 'var(--color-electron-soft)', opacity: 0.35 });

    // Axes & ticks
    svg += el('line', { x1: cxL, y1: cyB, x2: cxR + 6, y2: cyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s61-arr-axis)' });
    svg += el('line', { x1: cxL, y1: cyB, x2: cxL, y2: cyT - 10, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s61-arr-axis)' });
    [-2, -1, 0, 1, 2].forEach((v) => {
      const gx = mapVX(v);
      svg += text(gx, cyB + 14, `${v}V`, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    });
    svg += text(cxL - 6, mapCY(1.0) + 4, 'C_ox', { 'text-anchor': 'end', fill: 'var(--color-text)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(cxL - 6, mapCY(0.35) + 4, 'C_min', { 'text-anchor': 'end', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    svg += text(cxR, cyB + 28, 'Gate Voltage V_G (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 700 });

    // Mathematical C-V curves (normalized C/Cox)
    const calcHF = (v) => {
      if (v <= Vfb) return 1.0 - 0.04 / (1 + Math.exp(-(v - Vfb) * 5));
      if (v < Vt) {
        const u = (v - Vfb) / (Vt - Vfb);
        return 1 / (1 + 1.85 * Math.sqrt(u));
      }
      return 1 / (1 + 1.85); // C_min ≈ 0.35 Cox
    };
    const calcLF = (v) => {
      const hf = calcHF(v);
      if (v <= Vt - 0.15) return hf;
      const rec = 1 / (1 + Math.exp(-(v - (Vt + 0.12)) * 7));
      return hf + (1.0 - hf) * rec;
    };

    const hfPts = [];
    const lfPts = [];
    for (let i = 0; i <= 100; i++) {
      const v = -2.0 + (4.0 * i) / 100;
      hfPts.push([mapVX(v), mapCY(calcHF(v))]);
      lfPts.push([mapVX(v), mapCY(calcLF(v))]);
    }
    svg += el('path', { d: polylinePath(lfPts), fill: 'none', stroke: 'var(--color-positive)', 'stroke-width': 2.5 });
    svg += el('path', { d: polylinePath(hfPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5, 'stroke-dasharray': '6 3' });

    // Regime labels top of chart
    svg += text((cxL + mapVX(Vfb)) / 2, cyT + 14, 'Acc', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += text((mapVX(Vfb) + mapVX(Vt)) / 2, cyT + 14, 'Dep', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    svg += text((mapVX(Vt) + cxR) / 2, cyT + 14, 'Inv', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });

    svg += text(mapVX(1.45), mapCY(0.88), 'Low-Freq', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(mapVX(1.45), mapCY(0.24), 'High-Freq', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });

    // Live operating dots on both LF and HF curves
    const curX = mapVX(vg);
    svg += el('line', { x1: curX.toFixed(1), y1: cyT, x2: curX.toFixed(1), y2: cyB, stroke: regColor, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' });
    svg += el('circle', { cx: curX.toFixed(1), cy: mapCY(calcLF(vg)).toFixed(1), r: 5, fill: 'var(--color-positive)', stroke: 'var(--color-bg-svg)', 'stroke-width': 1.8 });
    svg += el('circle', { cx: curX.toFixed(1), cy: mapCY(calcHF(vg)).toFixed(1), r: 5, fill: 'var(--color-electron)', stroke: 'var(--color-bg-svg)', 'stroke-width': 1.8 });

    svg += text(504, 394, '고주파(HF): 소수 캐리어 생성 지연 → C_min 유지', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.6, 'font-weight': 700 });
    svg += text(504, 412, '저주파(LF): 반전 전자 즉각 응답 → C_ox 회복', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.6, 'font-weight': 700 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="MOS Capacitor Energy Bands and High/Low Frequency C-V Characteristics">${svg}</svg>`,
      metrics: {
        vg: `${vg >= 0 ? '+' : ''}${vg.toFixed(2)} V`,
        cLF: `${(calcLF(vg) * 100).toFixed(0)}% C_ox`,
        cHF: `${(calcHF(vg) * 100).toFixed(0)}% C_ox`,
      },
    };
  }

  SSD.slides['6-1'] = {
    id: '6-1',
    chapter: 'Ch. 6 Field-Effect Transistors',
    shortCode: '6-1',
    title: 'MOS Capacitor Bands & High/Low-Freq C-V',
    subtitle: 'Accumulation · Depletion · Strong Inversion (φₛ = 2φ_F)',
    defaultState: { mosVg: 1.1 },
    render(state) {
      const { svg, metrics } = buildSlide61SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">6-1</span>
            <h1 class="slide-title">MOS Capacitor Bands &amp; High/Low-Freq C-V</h1>
          </div>
          <span class="slide-subtitle">Ch. 6 FETs · Streetman §6.4 · 박하민 6–7주차</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="6-1 MOS Capacitor Bands & High/Low-Freq C-V">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s61-vg">Gate Bias V_G</label>
                <input id="s61-vg" class="ctrl-slider" type="range" min="-2.0" max="2.0" step="0.1" value="${state.mosVg}" data-bind="mosVg" />
                <span class="ctrl-value">${metrics.vg}</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Strong Inversion &amp; MOS Capacitance</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\phi_s = 2\\phi_F = 2\\frac{kT}{q}\\ln\\!\\left(\\frac{N_a}{n_i}\\right)"></div>
                <span class="eq-tag">반전 조건</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\frac{1}{C} = \\frac{1}{C_{ox}} + \\frac{1}{C_d}"></div>
                <div class="eq-math math" data-tex="W_m = \\sqrt{\\frac{4\\varepsilon_s \\phi_F}{q N_a}}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Gate V_G</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.vg}</span></div>
              <div class="metric-chip"><span class="metric-k">Low-Freq C</span><span class="metric-v" style="color:var(--color-positive)">${metrics.cLF}</span></div>
              <div class="metric-chip"><span class="metric-k">High-Freq C</span><span class="metric-v" style="color:var(--color-electron)">${metrics.cHF}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-hole"><strong>Accumulation (V_G &lt; V_FB):</strong> p-기판 표면에 다수 정공이 모여 도체판처럼 작용하므로 전체 정전용량은 산화막 정전용량 <span class="math" data-tex="C_{ox} = \\varepsilon_{ox}/t_{ox}"></span>와 같다.</li>
              <li class="bullet-item accent-fermi"><strong>Depletion:</strong> 정공이 밀려나며 공핍층 <span class="math" data-tex="W_d"></span>가 넓어지고, <span class="math" data-tex="C_{ox}"></span>와 <span class="math" data-tex="C_d"></span>가 직렬 연결되어 총 C가 감소한다.</li>
              <li class="bullet-item"><strong>Strong Inversion (<span class="math" data-tex="\\phi_s = 2\\phi_F"></span>):</strong> 표면 전자 농도가 벌크 정공 농도와 같아지며 <strong>전도 채널(n-channel)</strong>이 형성되고 공핍층 폭은 <span class="math" data-tex="W_m"></span>에서 고정된다.</li>
              <li class="bullet-item accent-pos"><strong>High vs. Low-Freq C-V:</strong> 고주파 AC 신호에는 소수 전자 생성이 따라가지 못해 <span class="term-e">C_min</span>을 유지하지만, 저주파에서는 반전 전자가 응답해 <span class="term-f">C_ox</span>로 회복된다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        'MOSCAP은 MOSFET의 "엔진 심장부"입니다. 슬라이더를 음수 → 0 → 양수로 천천히 올리면서 표면의 $E_i$가 $E_F$ 아래로 내려가는 순간(p형 표면이 n형으로 뒤집히는 Inversion!)을 함께 관찰해 보세요.',
      pitfalls: [
        '<strong>왜 High-Frequency C-V는 반전 영역에서 올라오지 않나요?</strong> → MOSCAP에는 Source/Drain이 없어서 반전 전자를 열생성(느림)으로만 공급해야 합니다. 1 MHz 같은 빠른 AC 신호에는 못 따라갑니다(단, MOSFET은 S/D가 전자를 즉시 공급!).',
      ],
      qa: [
        { q: 'Q. 산화막 두께 t_ox가 얇아지면 C_ox와 게이트 제어력은 어떻게 변할까요?', a: 'C_ox = ε_ox / t_ox가 커져 같은 V_G로 더 많은 채널 전하를 유도할 수 있으므로 게이트 제어력이 강해집니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 6-2: Threshold Voltage (V_T), Body Effect & MOSFET I_D-V_DS
     ======================================================================== */
  function buildSlide62SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const vb = state.bodyVb; // -2.0 to 0.0 V (reverse body bias!)
    const gamma = 0.42; // V^(1/2)
    const twoPhiF = 0.66; // V (Prof. Park Week 7 example!)
    const VT0 = 0.50;
    const VT = VT0 + gamma * (Math.sqrt(twoPhiF - vb) - Math.sqrt(twoPhiF));
    const k_n = 1.6; // mA/V^2 (mu_n * Cox * W/L)
    const lambda = 0.05; // CLM parameter 1/V

    let svg = standardDefs('s62');

    // === LEFT PANEL: nMOSFET Cross-Section & Channel Pinch-Off (x=10..314, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 304, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 29, '(a) nMOSFET Pinch-Off (V_DS ≥ V_GS - V_T)', { fill: 'var(--color-text-sub)', 'font-size': 10.6, 'font-weight': 800 });

    // p-type substrate
    svg += el('rect', { x: 24, y: 122, width: 276, height: 158, rx: 4, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.4 });
    svg += text(162, 248, 'p-type Si Body (V_B)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 800 });

    // Depletion envelope around channel & drain (expands when V_B < 0!)
    const depDepth = 188 + Math.abs(vb) * 14;
    svg += el('path', {
      d: `M46,122 L46,168 Q84,180 162,${depDepth.toFixed(0)} Q244,${(depDepth + 24).toFixed(0)} 280,174 L280,122 Z`,
      fill: 'var(--color-depletion)',
      stroke: 'var(--color-depletion-stroke)',
      'stroke-width': 1.2,
      'stroke-dasharray': '4 3',
    });

    // Source n+ & Drain n+
    svg += el('rect', { x: 34, y: 122, width: 52, height: 42, rx: 4, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.8 });
    svg += text(60, 148, 'n⁺ (S)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += el('rect', { x: 238, y: 122, width: 52, height: 42, rx: 4, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.8 });
    svg += text(264, 148, 'n⁺ (D)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });

    // Gate Oxide + Metal Gate
    svg += el('rect', { x: 84, y: 106, width: 156, height: 16, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.5 });
    svg += text(162, 118, 'Gate Oxide (t_ox)', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9.2, 'font-weight': 800 });
    svg += el('rect', { x: 84, y: 78, width: 156, height: 28, rx: 3, fill: 'var(--color-metal-soft)', stroke: 'var(--color-metal)', 'stroke-width': 1.6 });
    svg += text(162, 96, 'Gate (V_GS > V_T)', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 800 });

    // Tapered Inversion Channel tapering to Pinch-Off point!
    svg += el('polygon', { points: '86,122 216,122 86,144', fill: 'var(--color-electron)', opacity: 0.78 });
    svg += el('circle', { cx: 216, cy: 124, r: 4.5, fill: 'var(--color-fermi)', stroke: 'var(--color-bg-svg)', 'stroke-width': 1.5 });
    svg += el('line', { x1: 216, y1: 129, x2: 216, y2: 162, stroke: 'var(--color-fermi)', 'stroke-width': 1.2, 'stroke-dasharray': '3 2' });
    svg += text(198, 174, 'Pinch-off (ΔL)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });

    // Terminal pins S, G, D, B
    svg += el('line', { x1: 60, y1: 122, x2: 60, y2: 60, stroke: 'var(--color-structure)', 'stroke-width': 2 });
    svg += text(60, 54, 'Source (0V)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });
    svg += el('line', { x1: 162, y1: 78, x2: 162, y2: 56, stroke: 'var(--color-structure)', 'stroke-width': 2 });
    svg += text(162, 50, 'G', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += el('line', { x1: 264, y1: 122, x2: 264, y2: 60, stroke: 'var(--color-structure)', 'stroke-width': 2 });
    svg += text(264, 54, 'Drain (+V_DS)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.5, 'font-weight': 700 });

    // Body effect explanation box at bottom-left
    svg += el('rect', { x: 22, y: 294, width: 280, height: 118, rx: 8, fill: 'var(--color-bg-svg)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(162, 316, `Body Bias V_B = ${vb.toFixed(1)} V  →  V_T = ${VT.toFixed(2)} V`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.8, 'font-weight': 800 });
    svg += text(162, 340, 'V_B < 0 인가 → 기판 공핍층 확장 (Q_d ↑)', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10 });
    svg += text(162, 362, '→ 더 높은 V_G 필요 → V_T 상승 (Body Effect)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 700 });
    svg += text(162, 392, 'Saturation에서 V_DS ↑ → ΔL 증가 → I_D 완만 상승 (CLM)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.4 });

    // === RIGHT PANEL: Quantitative I_D - V_DS Family Curves (x=326..650, y=10..426) ===
    svg += el('rect', { x: 326, y: 10, width: 324, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(338, 29, '(b) MOSFET I_D – V_DS Output Family Curves', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const pxL = 374;
    const pxR = 632;
    const pyT = 58;
    const pyB = 368;
    const mapX = scaleLinear([0, 3.0], [pxL, pxR]);
    const mapY = scaleLinear([0, 4.2], [pyB, pyT]);

    // Gridlines
    [0.5, 1.0, 1.5, 2.0, 2.5, 3.0].forEach((v) => {
      const gx = mapX(v);
      svg += el('line', { x1: gx.toFixed(1), y1: pyT, x2: gx.toFixed(1), y2: pyB, stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(gx, pyB + 14, v.toFixed(1), { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    });
    [1, 2, 3, 4].forEach((iVal) => {
      const gy = mapY(iVal);
      svg += el('line', { x1: pxL, y1: gy.toFixed(1), x2: pxR, y2: gy.toFixed(1), stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(pxL - 6, gy + 3.5, `${iVal}`, { 'text-anchor': 'end', fill: 'var(--color-text-sub)', 'font-size': 9.2 });
    });

    svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 6, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s62-arr-axis)' });
    svg += el('line', { x1: pxL, y1: pyB, x2: pxL, y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s62-arr-axis)' });
    svg += text(pxR, pyB + 28, 'Drain-Source Voltage V_DS (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 700 });
    svg += text(pxL + 6, pyT - 4, 'I_D (mA)', { fill: 'var(--color-axis)', 'font-size': 10, 'font-weight': 800 });

    // Pinch-off parabola locus: I_D = 0.5 * k_n * V_DS^2
    const locusPts = [];
    for (let i = 0; i <= 50; i++) {
      const vds = (2.25 * i) / 50;
      const id = 0.5 * k_n * vds * vds;
      if (id <= 4.15) locusPts.push([mapX(vds), mapY(id)]);
    }
    svg += el('path', { d: polylinePath(locusPts), fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 1.6, 'stroke-dasharray': '5 3' });
    svg += text(mapX(1.38), mapY(3.35), 'Pinch-Off 경계', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 9.6, 'font-weight': 800 });
    svg += text(mapX(0.45), mapY(3.85), 'Linear', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10, 'font-weight': 800 });
    svg += text(mapX(2.25), mapY(3.85), 'Saturation (증폭/스위치)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });

    // 4 V_GS curves
    const vgsList = [1.2, 1.7, 2.2, 2.7];
    const colors = ['var(--color-axis)', 'var(--color-positive)', 'var(--color-electron)', 'var(--color-hole)'];
    vgsList.forEach((vgs, idx) => {
      const vov = Math.max(0, vgs - VT);
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const vds = (3.0 * i) / 80;
        let id = 0;
        if (vov > 0) {
          if (vds < vov) {
            id = k_n * (vov * vds - 0.5 * vds * vds);
          } else {
            id = 0.5 * k_n * vov * vov * (1 + lambda * (vds - vov));
          }
        }
        pts.push([mapX(vds), mapY(Math.min(4.15, id))]);
      }
      svg += el('path', { d: polylinePath(pts), fill: 'none', stroke: colors[idx], 'stroke-width': 2.3 });
      const endY = pts[pts.length - 1][1];
      svg += text(pxR - 3, endY - 5, `V_GS=${vgs.toFixed(1)}V`, { 'text-anchor': 'end', fill: colors[idx], 'font-size': 9.2, 'font-weight': 800 });
    });

    svg += text(488, 412, `I_D,sat ∝ (V_GS - V_T)²  ·  V_B 조절 시 V_T 이동 확인`, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.6, 'font-weight': 700 });

    const idMax = 0.5 * k_n * Math.pow(Math.max(0, 2.7 - VT), 2);
    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="nMOSFET Pinch-Off Cross-Section and Quantitative ID-VDS Curves">${svg}</svg>`,
      metrics: { vt: `${VT.toFixed(2)} V`, dvt: `+${(VT - VT0).toFixed(2)} V`, idmax: `${idMax.toFixed(2)} mA` },
    };
  }

  SSD.slides['6-2'] = {
    id: '6-2',
    chapter: 'Ch. 6 Field-Effect Transistors',
    shortCode: '6-2',
    title: 'Threshold Voltage V_T & MOSFET I_D–V_DS',
    subtitle: 'Square-Law Model · Pinch-Off · Body Effect (박하민 7–10주차)',
    defaultState: { bodyVb: 0.0 },
    render(state) {
      const { svg, metrics } = buildSlide62SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">6-2</span>
            <h1 class="slide-title">Threshold Voltage (V_T) &amp; MOSFET I_D–V_DS</h1>
          </div>
          <span class="slide-subtitle">Ch. 6 FETs · Streetman §6.5 · 박하민 7–10주차</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="6-2 MOSFET Pinch-Off & ID-VDS Family Curves">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s62-vb">Body Bias V_B</label>
                <input id="s62-vb" class="ctrl-slider" type="range" min="-2.0" max="0.0" step="0.2" value="${state.bodyVb}" data-bind="bodyVb" />
                <span class="ctrl-value">${Number(state.bodyVb).toFixed(1)} V</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Threshold Voltage &amp; Square-Law I_D</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="V_T = V_{FB} + 2\\phi_F + \\frac{\\sqrt{2q\\varepsilon_s N_a(2\\phi_F - V_B)}}{C_{ox}}"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="I_{D,\\text{sat}} = \\frac{1}{2}\\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_T)^2(1+\\lambda V_{DS})"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Threshold V_T</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.vt}</span></div>
              <div class="metric-chip"><span class="metric-k">Body ΔV_T</span><span class="metric-v" style="color:var(--color-hole)">${metrics.dvt}</span></div>
              <div class="metric-chip"><span class="metric-k">I_D (@2.7V)</span><span class="metric-v" style="color:var(--color-electron)">${metrics.idmax}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-fermi"><strong>Threshold Voltage (V_T):</strong> Flat-band 전압 + 표면 굽힘(<span class="math" data-tex="2\\phi_F"></span>) + 공핍층 전하 지지 전압의 합이며, 도핑 N_a와 t_ox로 설계한다.</li>
              <li class="bullet-item accent-pos"><strong>Linear (Triode) 영역:</strong> <span class="math" data-tex="V_{DS} < V_{GS} - V_T"></span>에서는 채널이 균일하게 연결되어 저항처럼 <span class="math" data-tex="V_{DS}"></span>에 비례해 전류가 증가한다.</li>
              <li class="bullet-item"><strong>Pinch-off &amp; Saturation:</strong> <span class="math" data-tex="V_{DS} \\ge V_{GS}-V_T"></span>가 되면 드레인 측 채널이 끊기며(Pinch-off) 전류가 포화되고, 유효 채널 단축(<strong>CLM, λ</strong>)만큼 미세하게 우상향한다.</li>
              <li class="bullet-item accent-hole"><strong>Body Effect:</strong> 기판에 역방향 전압(<span class="math" data-tex="V_B < 0"></span>)을 걸면 공핍층 전하가 늘어 <span class="math" data-tex="V_T"></span>가 증가하고 전체 <span class="math" data-tex="I_D"></span>가 감소한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        'Pinch-off 때 드레인 쪽 채널이 끊기는데 왜 전류가 0이 아니라 최대로 흐를까요? 수도 호스 끝을 좁게 누르면 물이 멈추는 게 아니라, 남은 구간에 걸린 일정한 압력(V_GS - V_T) 때문에 <strong>일정한 속도로 계속 뿜어져 나가는 것</strong>과 같습니다!',
      pitfalls: [
        '<strong>시험 단골 계산(박하민 7주차 예제):</strong> $V_T = V_{FB} + 2\\phi_F + \\frac{\\sqrt{2q\\varepsilon_s N_a(2\\phi_F)}}{C_{ox}}$에서 $C_{ox} = \\varepsilon_{ox}/t_{ox}$ 단위($\\text{cm}$ 통일: $100\\text{ \\AA} = 10^{-6}\\text{ cm}$) 실수가 가장 많습니다!',
      ],
      qa: [
        { q: 'Q. 같은 크기에서 MOSFET 전류 구동력(I_D)을 2배 높이려면 W/L 비율을 어떻게 바꾸나요?', a: '채널 폭 W를 2배로 넓히거나 채널 길이 L을 절반으로 줄이면 I_D ∝ W/L에 의해 전류가 2배가 됩니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 6-3: Short-Channel Effects (DIBL, V_T Roll-Off, Velocity Sat, SS)
     ======================================================================== */
  function buildSlide63SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const vds = state.sceVds; // 0.1 to 1.8 V
    const diblShift = (vds - 0.1) * 0.14; // V barrier lowering

    let svg = standardDefs('s63');

    // === TOP-LEFT: DIBL Surface Energy Barrier Lowering (x=10..324, y=8..216) ===
    svg += el('rect', { x: 10, y: 8, width: 314, height: 208, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 26, '(a) DIBL: Drain-Induced Barrier Lowering', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const bxL = 38;
    const bxR = 304;
    const byS = 148;
    // Reference low V_DS barrier (dashed) vs high V_DS lowered barrier (solid)
    const makeBarrier = (vd) => {
      const peakY = 72 + (vd - 0.1) * 20;
      const drainY = byS + vd * 28;
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const u = i / 60;
        let y;
        if (u < 0.2) y = byS;
        else if (u > 0.8) y = drainY;
        else {
          const s = (u - 0.2) / 0.6;
          const hump = Math.max(0, Math.sin(Math.PI * s));
          const base = byS + (drainY - byS) * s;
          y = base - (base - peakY) * Math.pow(hump, 0.9);
        }
        pts.push([bxL + u * (bxR - bxL), Math.min(204, y)]);
      }
      return { pts, peakY };
    };
    const lowB = makeBarrier(0.1);
    const curB = makeBarrier(vds);
    svg += el('path', { d: polylinePath(lowB.pts), fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
    svg += el('path', { d: polylinePath(curB.pts), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.5 });
    svg += text(bxL + 16, byS - 8, 'Source', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(bxR - 18, Math.min(198, byS + vds * 28 - 8), 'Drain', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });
    svg += badge(170, 52, `V_DS = ${vds.toFixed(1)}V → ΔV_T ≈ -${(diblShift * 1000).toFixed(0)} mV`, 'var(--color-hole-soft)', 'var(--color-hole)', { w: 196, h: 19, fontSize: 9.6 });
    svg += text(167, 206, '짧은 L에서 Drain 전계가 Source 장벽을 끌어내림', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.4, 'font-weight': 700 });

    // === TOP-RIGHT: Transfer Curve log(I_D)-V_G (Subthreshold Swing & DIBL Shift) ===
    svg += el('rect', { x: 336, y: 8, width: 314, height: 208, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 26, '(b) Subthreshold Swing & DIBL Shift', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const sxL = 376;
    const sxR = 634;
    const syT = 46;
    const syB = 182;
    const mapVG = scaleLinear([0, 1.4], [sxL, sxR]);
    const mapLogI = scaleLinear([-10, -2], [syB, syT]);

    svg += el('line', { x1: sxL, y1: syB, x2: sxR + 4, y2: syB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s63-arr-axis)' });
    svg += el('line', { x1: sxL, y1: syB, x2: sxL, y2: syT - 6, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s63-arr-axis)' });
    svg += text(sxR, syB + 14, 'V_GS (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.5, 'font-weight': 700 });
    svg += text(sxL + 5, syT + 2, 'log I_D', { fill: 'var(--color-axis)', 'font-size': 9.5, 'font-weight': 800 });

    const makeSubCurve = (vtShift, ss_mV) => {
      const pts = [];
      const vt = 0.65 - vtShift;
      for (let i = 0; i <= 60; i++) {
        const vg = (1.4 * i) / 60;
        let logI;
        if (vg < vt) {
          logI = -4.0 - ((vt - vg) * 1000) / ss_mV;
        } else {
          logI = -4.0 + Math.log10(1 + 45 * Math.pow(vg - vt, 1.5));
        }
        pts.push([mapVG(vg), mapLogI(Math.max(-10, Math.min(-2, logI)))]);
      }
      return polylinePath(pts);
    };
    svg += el('path', { d: makeSubCurve(0, 75), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.2 });
    svg += el('path', { d: makeSubCurve(diblShift, 82), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.4 });
    svg += text(548, 86, 'SS ≥ 60 mV/dec', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(436, 166, 'I_off 누설 폭증 ↑', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(493, 206, '파란선: 저 V_DS  |  빨간선: 고 V_DS (좌측 이동)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.3, 'font-weight': 700 });

    // === BOTTOM PANEL: V_T Roll-Off (Left) & Velocity Saturation Effect (Right) ===
    svg += el('rect', { x: 10, y: 228, width: 314, height: 200, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 246, '(c) V_T Roll-Off vs. Channel Length L', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const rxL = 50;
    const rxR = 304;
    const ryT = 266;
    const ryB = 392;
    svg += el('line', { x1: rxL, y1: ryB, x2: rxR + 4, y2: ryB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s63-arr-axis)' });
    svg += el('line', { x1: rxL, y1: ryB, x2: rxL, y2: ryT - 6, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s63-arr-axis)' });
    svg += text(rxR, ryB + 15, 'Channel Length L (short ← → long)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.2 });
    svg += text(rxL - 5, ryT + 4, 'V_T', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.8, 'font-weight': 800 });

    const roPts = [];
    for (let i = 0; i <= 50; i++) {
      const u = i / 50; // 0 = very short L, 1 = long L
      const vt = 0.82 - 0.55 * Math.exp(-u * 5.2);
      roPts.push([rxL + 8 + u * (rxR - rxL - 12), ryB - vt * (ryB - ryT - 8)]);
    }
    svg += el('path', { d: polylinePath(roPts), fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 2.5 });
    svg += text(132, 344, 'Charge Sharing → V_T 급락', { fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });

    // Bottom-Right: Velocity Saturation (Quadratic vs Linear spacing)
    svg += el('rect', { x: 336, y: 228, width: 314, height: 200, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 246, '(d) Velocity Saturation: Linear I_D Spacing', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const vxL = 376;
    const vxR = 630;
    const vyT = 266;
    const vyB = 392;
    svg += el('line', { x1: vxL, y1: vyB, x2: vxR + 4, y2: vyB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s63-arr-axis)' });
    svg += el('line', { x1: vxL, y1: vyB, x2: vxL, y2: vyT - 6, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s63-arr-axis)' });
    svg += text(vxR, vyB + 15, 'V_GS - V_T', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.5, 'font-weight': 700 });
    svg += text(vxL + 5, vyT + 2, 'I_D,sat', { fill: 'var(--color-axis)', 'font-size': 9.5, 'font-weight': 800 });

    const qPts = [];
    const lPts = [];
    for (let i = 0; i <= 50; i++) {
      const u = i / 50;
      const px = vxL + u * (vxR - vxL - 10);
      qPts.push([px, vyB - Math.min(1, u * u) * (vyB - vyT - 10)]);
      lPts.push([px, vyB - Math.min(1, (u * u) / (0.35 + 1.15 * u)) * (vyB - vyT - 10)]);
    }
    svg += el('path', { d: polylinePath(qPts), fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
    svg += el('path', { d: polylinePath(lPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += text(536, 294, 'Long: ∝(V_GS-V_T)²', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });
    svg += text(558, 354, 'Short: ∝(V_GS-V_T)', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(493, 418, 'I_D,sat = W · C_ox · (V_GS - V_T) · v_sat (전류 포화)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.5, 'font-weight': 800 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Short-Channel Effects: DIBL, Subthreshold Swing, VT Roll-Off, and Velocity Saturation">${svg}</svg>`,
      metrics: { vds: `${vds.toFixed(1)} V`, dibl: `-${(diblShift * 1000).toFixed(0)} mV`, ss: '≥ 60 mV/dec' },
    };
  }

  SSD.slides['6-3'] = {
    id: '6-3',
    chapter: 'Ch. 6 Field-Effect Transistors',
    shortCode: '6-3',
    title: 'Short-Channel Effects (DIBL & Velocity Sat)',
    subtitle: 'V_T Roll-Off · Subthreshold Swing · Hot Carrier (박하민 10–11주차)',
    defaultState: { sceVds: 1.2 },
    render(state) {
      const { svg, metrics } = buildSlide63SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">6-3</span>
            <h1 class="slide-title">Short-Channel Effects (DIBL, V_T Roll-Off, v_sat)</h1>
          </div>
          <span class="slide-subtitle">Ch. 6 FETs · Streetman §6.5.5 · 박하민 10–11주차</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="6-3 Short-Channel Effects Overview">${svg}</div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s63-vds">Drain Bias V_DS</label>
                <input id="s63-vds" class="ctrl-slider" type="range" min="0.1" max="1.8" step="0.1" value="${state.sceVds}" data-bind="sceVds" />
                <span class="ctrl-value">${metrics.vds}</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Velocity Saturation &amp; Subthreshold Swing</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="I_{D,\\text{sat}} \\approx W C_{ox}(V_{GS}-V_T)v_{\\text{sat}}"></div>
                <span class="eq-tag">선형 비례</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="SS = \\left(\\frac{d\\log_{10}I_D}{dV_G}\\right)^{-1} = 60\\!\\left(1+\\frac{C_d}{C_{ox}}\\right)\\,\\text{mV/dec}"></div>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Drain V_DS</span><span class="metric-v" style="color:var(--color-electron)">${metrics.vds}</span></div>
              <div class="metric-chip"><span class="metric-k">DIBL ΔV_T</span><span class="metric-v" style="color:var(--color-hole)">${metrics.dibl}</span></div>
              <div class="metric-chip"><span class="metric-k">SS Limit (300K)</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.ss}</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-hole"><strong>DIBL &amp; V_T Roll-Off:</strong> 채널 길이 L이 짧아지면 Drain 공핍층이 Source 에너지 장벽을 끌어내려 <span class="term-h">V_T가 급락</span>하고 꺼진 상태 누설전류(<span class="math" data-tex="I_{\\text{off}}"></span>)가 폭증한다.</li>
              <li class="bullet-item"><strong>Velocity Saturation:</strong> 수평 전계가 강해져 전자가 <span class="math" data-tex="v_{\\text{sat}}"></span>에 도달하면 포화 전류가 제곱 법칙이 아닌 <span class="math" data-tex="(V_{GS}-V_T)"></span>의 <strong>1차 선형</strong>으로 제한된다.</li>
              <li class="bullet-item accent-fermi"><strong>Subthreshold Swing (SS):</strong> 열방출(Boltzmann Tyranny) 한계로 상온에서 <strong>60 mV/dec</strong>보다 가파르게 끄기 어려워 저전력 스케일링의 벽이 된다.</li>
              <li class="bullet-item accent-pos"><strong>Hot Carrier &amp; GIDL:</strong> 드레인 끝단 고전계에서 가속된 전자가 SiO₂로 주입되어 <span class="math" data-tex="V_T"></span>를 열화시키며, <strong>LDD 구조</strong>와 3D FinFET으로 억제한다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '게이트(Gate)가 댐 수문을 통제해야 하는데, 채널 길이 L이 너무 짧아지면 드레인(Drain)의 거센 물살이 수문 아래를 파고들어 게이트가 잠가도 물이 줄줄 새는 현상이 바로 <strong>DIBL</strong>입니다.',
      pitfalls: [
        '<strong>SS(Subthreshold Swing) 숫자는 작을수록 좋다!</strong> 60 mV/dec에 가까울수록 아주 적은 V_G 변화로 전류를 10배씩 확 끌 수 있는 "칼같은 스위치"입니다.',
      ],
      qa: [
        { q: 'Q. Short-Channel MOSFET에서 왜 Gate 산화막을 얇게(C_ox ↑) 만들수록 SS와 DIBL이 개선될까요?', a: 'SS = 60(1 + C_d/C_ox)에서 C_ox가 커지면 게이트가 채널을 꽉 쥐게 되어 60 mV/dec에 가까워지고 Drain 전계의 침투를 막아주기 때문입니다.' },
      ],
    },
  };

  /* ========================================================================
     SLIDE 6-4: Modern Scaling (HKMG, FinFET, GAA Nanosheet)
     ======================================================================== */
  function buildSlide64SVG() {
    const { el, text, badge, standardDefs } = SSD.svg;
    let svg = standardDefs('s64');

    // 3 Evolutionary Architecture Cards side by side (y=10..312)
    // Card 1: Planar HKMG (1-side Gate)
    svg += el('rect', { x: 10, y: 10, width: 204, height: 304, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += badge(112, 30, '1. Planar HKMG (~45nm)', 'var(--color-structure-soft)', 'var(--color-text)', { w: 178, h: 20, fontSize: 10 });
    // Substrate + Channel + High-k + Metal Gate (1-side top control)
    svg += el('rect', { x: 28, y: 162, width: 168, height: 84, rx: 4, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.4 });
    svg += el('rect', { x: 54, y: 162, width: 116, height: 14, fill: 'var(--color-electron)', opacity: 0.8 });
    svg += el('rect', { x: 54, y: 146, width: 116, height: 16, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.6 });
    svg += el('rect', { x: 54, y: 114, width: 116, height: 32, rx: 3, fill: 'var(--color-metal-soft)', stroke: 'var(--color-metal)', 'stroke-width': 1.6 });
    svg += text(112, 134, 'Metal Gate', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10, 'font-weight': 800 });
    svg += text(112, 157, 'HfO₂ (High-k)', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9.2, 'font-weight': 800 });
    svg += text(112, 212, 'Si Bulk (1-면 제어)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 700 });
    // Single downward arrow
    svg += el('line', { x1: 112, y1: 86, x2: 112, y2: 108, stroke: 'var(--color-fermi)', 'stroke-width': 2.2, 'marker-end': 'url(#s64-arr-f)' });
    svg += text(112, 80, '1-Side Control', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(112, 274, '두꺼운 물리 두께 + 높은 ε', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(112, 294, '→ 게이트 터널링 누설 억제', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.4 });

    // Card 2: 3D FinFET (3-side Tri-Gate)
    svg += el('rect', { x: 228, y: 10, width: 204, height: 304, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--color-electron)', 'stroke-width': 1.5 });
    svg += badge(330, 30, '2. 3D FinFET (22~4nm)', 'var(--color-electron-soft)', 'var(--color-electron)', { w: 178, h: 20, fontSize: 10 });
    // Cross-section showing Gate wrapping 3 sides of narrow Si Fin
    svg += el('rect', { x: 246, y: 214, width: 168, height: 32, rx: 3, fill: 'var(--color-structure-soft)', stroke: 'var(--color-structure)', 'stroke-width': 1.2 });
    svg += text(330, 234, 'STI Oxide / Substrate', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });
    // U-shaped Gate wrapping Fin on Left, Top, Right
    svg += el('path', { d: 'M278,214 L278,108 L382,108 L382,214 L356,214 L356,134 L304,134 L304,214 Z', fill: 'var(--color-metal-soft)', stroke: 'var(--color-metal)', 'stroke-width': 1.6 });
    // High-k U-liner
    svg += el('path', { d: 'M304,214 L304,134 L356,134 L356,214 L348,214 L348,142 L312,142 L312,214 Z', fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.4 });
    // Vertical Si Fin
    svg += el('rect', { x: 312, y: 142, width: 36, height: 72, fill: 'var(--color-electron)', opacity: 0.82 });
    svg += text(330, 182, 'Fin', { 'text-anchor': 'middle', fill: '#0B1120', 'font-size': 11, 'font-weight': 900 });
    // 3 control arrows (left, top, right)
    svg += el('line', { x1: 330, y1: 86, x2: 330, y2: 104, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s64-arr-f)' });
    svg += el('line', { x1: 254, y1: 166, x2: 274, y2: 166, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s64-arr-f)' });
    svg += el('line', { x1: 406, y1: 166, x2: 386, y2: 166, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s64-arr-f)' });
    svg += text(330, 80, '3-Side Tri-Gate', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(330, 274, '수직 Fin 3면을 Gate로 감쌈', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(330, 294, '→ DIBL·누설 대폭 억제', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.4, 'font-weight': 700 });

    // Card 3: GAA Nanosheet (4-side All-Around)
    svg += el('rect', { x: 446, y: 10, width: 204, height: 304, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--color-positive)', 'stroke-width': 1.8 });
    svg += badge(548, 30, '3. GAA Nanosheet (≤3nm)', 'var(--color-positive-soft)', 'var(--color-positive)', { w: 184, h: 20, fontSize: 9.8 });
    // All-around Metal Gate block surrounding 3 stacked Si nanosheets!
    svg += el('rect', { x: 486, y: 108, width: 124, height: 130, rx: 6, fill: 'var(--color-metal-soft)', stroke: 'var(--color-metal)', 'stroke-width': 1.6 });
    [126, 162, 198].forEach((sy) => {
      svg += el('rect', { x: 504, y: sy - 4, width: 88, height: 24, rx: 4, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.3 });
      svg += el('rect', { x: 510, y: sy, width: 76, height: 16, rx: 3, fill: 'var(--color-positive)', opacity: 0.9 });
      svg += text(548, sy + 11.5, 'Si Sheet', { 'text-anchor': 'middle', fill: '#0B1120', 'font-size': 9.2, 'font-weight': 900 });
    });
    // 4-side arrows (top, bottom, left, right)
    svg += el('line', { x1: 548, y1: 86, x2: 548, y2: 104, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s64-arr-f)' });
    svg += el('line', { x1: 548, y1: 256, x2: 548, y2: 242, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s64-arr-f)' });
    svg += el('line', { x1: 462, y1: 173, x2: 482, y2: 173, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s64-arr-f)' });
    svg += el('line', { x1: 634, y1: 173, x2: 614, y2: 173, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'marker-end': 'url(#s64-arr-f)' });
    svg += text(548, 80, '4-Side Gate-All-Around', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text(548, 274, '채널 4면 완전 포위 + 다층 적층', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 9.8, 'font-weight': 700 });
    svg += text(548, 294, '→ 최강 정전기 제어 & W_eff 조절', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.4, 'font-weight': 700 });

    // === BOTTOM STRIP: Scaling Progression Summary Bar (y=326..428) ===
    svg += el('rect', { x: 10, y: 326, width: 640, height: 102, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 346, '(b) 정전기 제어력(Electrostatic Control) & EOT 진화 요약', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const bars = [
      { y: 360, label: 'Planar HKMG (1-면)', w: 180, val: 'EOT ↓ (HfO₂, κ≈25)', color: 'var(--color-structure)' },
      { y: 382, label: 'FinFET (3-면)', w: 280, val: 'SS ≈ 68 mV/dec · 저누설', color: 'var(--color-electron)' },
      { y: 404, label: 'GAA MBCFET (4-면)', w: 370, val: 'SS ≈ 62 mV/dec · 3nm/2nm 표준', color: 'var(--color-positive)' },
    ];
    bars.forEach((b) => {
      svg += text(22, b.y + 12, b.label, { fill: 'var(--color-text)', 'font-size': 10, 'font-weight': 700 });
      svg += el('rect', { x: 154, y: b.y + 1, width: b.w, height: 14, rx: 4, fill: b.color, opacity: 0.85 });
      svg += text(162 + b.w, b.y + 12, b.val, { fill: b.color, 'font-size': 9.6, 'font-weight': 800 });
    });

    return `<svg viewBox="0 0 660 436" role="img" aria-label="Modern Transistor Scaling: Planar HKMG, 3D FinFET, and GAA Nanosheet">${svg}</svg>`;
  }

  SSD.slides['6-4'] = {
    id: '6-4',
    chapter: 'Ch. 6 Field-Effect Transistors',
    shortCode: '6-4',
    title: 'Modern Scaling: HKMG, FinFET & GAA',
    subtitle: 'EOT Reduction · 3D Electrostatic Control · 3nm/2nm Nanosheet',
    render() {
      const svg = buildSlide64SVG();
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">6-4</span>
            <h1 class="slide-title">Modern Scaling: HKMG, FinFET &amp; GAA</h1>
          </div>
          <span class="slide-subtitle">Ch. 6 FETs · Streetman §6.5.6 · Modern CMOS</span>
        </div>
        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="6-4 HKMG, FinFET & GAA Nanosheet Evolution">${svg}</div>
            <div class="interactive-bar">
              <span class="ctrl-label">1-Side (Planar) → 3-Side (FinFET) → 4-Side (GAA)</span>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true">확대 ⤢</button>
            </div>
          </div>
          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Equivalent Oxide Thickness (EOT) &amp; Natural Length</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="\\text{EOT} = t_{\\text{high-}k}\\frac{\\varepsilon_{\\text{SiO}_2}}{\\varepsilon_{\\text{high-}k}}"></div>
                <span class="eq-tag">HfO₂: εᵣ ≈ 25</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="L_{\\min} \\approx (5\\sim 6)\\,\\lambda"></div>
                <span class="eq-tag">감싸는 면 수 ↑ → λ ↓</span>
              </div>
            </div>
            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">SiO₂ εᵣ</span><span class="metric-v">3.9</span></div>
              <div class="metric-chip"><span class="metric-k">HfO₂ εᵣ</span><span class="metric-v" style="color:var(--color-oxide)">~25 (6× 두껍게)</span></div>
              <div class="metric-chip"><span class="metric-k">3nm/2nm 표준</span><span class="metric-v" style="color:var(--color-positive)">GAA Nanosheet</span></div>
            </div>
            <ul class="bullet-list">
              <li class="bullet-item accent-fermi"><strong>HKMG (High-k / Metal Gate):</strong> <span class="math" data-tex="\\text{SiO}_2"></span>가 1.2 nm 이하로 얇아져 터널링 누설이 폭증하자, 고유전율 <span class="term-e">HfO₂</span>로 물리적 두께를 키우고 Metal Gate로 Poly-depletion을 제거했다.</li>
              <li class="bullet-item"><strong>3D FinFET (Tri-Gate):</strong> 채널을 수직 지느러미(Fin)로 세워 게이트가 <strong>3면</strong>을 감싸게 함으로써 22 nm 이하의 DIBL·누설 문제를 돌파했다.</li>
              <li class="bullet-item accent-pos"><strong>GAA (Gate-All-Around) Nanosheet:</strong> 얇은 Si 시트 여러 장을 쌓고 게이트가 <strong>4면 전체</strong>를 감싸(삼성 MBCFET 등) 3nm/2nm 공정에서 최적의 SS와 자유로운 채널 폭(W) 설계를 달성했다.</li>
              <li class="bullet-item accent-hole"><strong>핵심 원리 요약:</strong> 모든 최신 트랜지스터 진화의 본질은 <strong>"게이트가 채널 전위를 Drain보다 압도적으로 강하게 통제하는 것"</strong>이다.</li>
            </ul>
          </div>
          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '뉴스에서 자주 나오는 "삼성 3나노 GAA, TSMC 2나노 FinFET→GAA 전환"이 바로 Ch. 6-3의 DIBL 누설을 막기 위해 게이트를 1면 → 3면 → 4면으로 감싼 이야기입니다! 학부 전공과 현업 뉴스를 단번에 연결해 이해할 수 있는 핵심 포인트입니다.',
      pitfalls: [
        '<strong>"High-k를 쓰면 산화막이 더 얇아지나요?"</strong> → 반대입니다! 같은 정전용량(EOT)을 유지하면서도 <strong>물리적 두께(t_high-k)를 5~6배 두껍게</strong> 만들어 Ch. 2의 Quantum Tunneling 누설을 막는 것입니다.',
      ],
      qa: [
        { q: 'Q. FinFET에서 GAA Nanosheet로 넘어가면 채널 폭(W) 설계가 왜 유리해지나요?', a: 'FinFET은 Fin 개수를 정수(1개, 2개…)로만 늘려야 해서 폭 조절이 불연속적이지만, GAA Nanosheet는 수평 시트 폭을 연속적으로 넓히거나 좁혀 전력/성능을 정밀 튜닝할 수 있습니다.' },
      ],
    },
  };
})(window);
