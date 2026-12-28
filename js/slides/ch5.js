/* ==========================================================================
   Chapter 5: Junctions (4 Core Slides — Prototype Target)
   5-1: PN Junction Fabrication, Equilibrium Band, Charge & Electric Field
   5-2: Forward vs Reverse Bias Bands & Quantitative Ideal Diode I-V
   5-3: Breakdown (Zener vs Avalanche), Capacitance (Cj vs Cd) & Reverse Recovery
   5-4: Metal-Semiconductor Junctions (Schottky Barrier vs Ohmic Contact)
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});
  SSD.slides = SSD.slides || {};

  // Shared Si 300K constants
  const Q_CHARGE = 1.602e-19; // C
  const VT = 0.02585; // kT/q at 300K (V)
  const EPS_SI = 11.8 * 8.854e-14; // F/cm (Streetman 7th Ed. & Prof. Park standard)
  const NI_SI = 1.5e10; // cm^-3

  /* ========================================================================
     SLIDE 5-1: PN Junction Structure, Fab Flow & Thermal Equilibrium
     ======================================================================== */
  function buildSlide51SVG(state) {
    const { el, text, badge, standardDefs, doubleArrowV, doubleArrowH, polylinePath, pnBandFraction } = SSD.svg;
    // ratioExp in [-1.0, +1.0]: log10(Na / Nd), keeping Na * Nd = 1e33 (so e.g. 1e17 / 1e16 at +1)
    const ratioExp = state.ratioExp;
    const Na = Math.pow(10, 16.5 + ratioExp / 2);
    const Nd = Math.pow(10, 16.5 - ratioExp / 2);
    const V0 = VT * Math.log((Na * Nd) / (NI_SI * NI_SI));
    const W_cm = Math.sqrt(((2 * EPS_SI * V0) / Q_CHARGE) * (1 / Na + 1 / Nd));
    const xp_cm = W_cm * (Nd / (Na + Nd));
    const xn_cm = W_cm * (Na / (Na + Nd));
    const Emax_kVcm = ((Q_CHARGE * Nd * xn_cm) / EPS_SI) / 1000;

    // Visual pixel coordinates for x = 0 junction and [-xp, +xn]
    const xLeft = 64;
    const xRight = 612;
    const x0 = 338;
    const totalW_px = 148; // fixed clean visual total width scale * sqrt(W/W_ref)
    const W_ref = Math.sqrt(((2 * EPS_SI * 0.77) / Q_CHARGE) * (2 / Math.pow(10, 16.5)));
    const W_px = Math.max(112, Math.min(204, totalW_px * Math.min(1.42, Math.pow(W_cm / W_ref, 0.55))));
    const xp_px = Math.max(16, Math.min(W_px - 16, W_px * (Nd / (Na + Nd))));
    const xn_px = Math.max(16, W_px - xp_px);
    const xP = x0 - xp_px;
    const xN = x0 + xn_px;

    let svg = standardDefs('s51');

    // --- TOP STRIP: Planar Fabrication Flow (y = 8..74) ---
    svg += el('rect', { x: 10, y: 6, width: 640, height: 68, rx: 8, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 22, 'Planar Fab Flow', { fill: 'var(--color-text-sub)', 'font-size': 10.5, 'font-weight': 800 });

    const steps = [
      { x: 118, title: '1. Thermal Oxidation', draw: (bx) =>
        el('rect', { x: bx, y: 36, width: 88, height: 24, rx: 2, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.1 }) +
        el('rect', { x: bx, y: 27, width: 88, height: 9, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.1 }) +
        text(bx + 44, 52, 'n-Si Substrate', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.5 }) +
        text(bx + 44, 34, 'SiO₂', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 8.5, 'font-weight': 800 })
      },
      { x: 254, title: '2. Litho & Window Etch', draw: (bx) =>
        el('rect', { x: bx, y: 36, width: 88, height: 24, rx: 2, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.1 }) +
        el('rect', { x: bx, y: 27, width: 22, height: 9, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.1 }) +
        el('rect', { x: bx + 66, y: 27, width: 22, height: 9, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.1 }) +
        text(bx + 44, 34, 'Window', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 8.5, 'font-weight': 700 }) +
        text(bx + 44, 52, 'n-Si', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 9.5 })
      },
      { x: 390, title: '3. Ion Implant (B⁺) & Anneal', draw: (bx) =>
        el('rect', { x: bx, y: 36, width: 88, height: 24, rx: 2, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.1 }) +
        el('rect', { x: bx, y: 27, width: 22, height: 9, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.1 }) +
        el('rect', { x: bx + 66, y: 27, width: 22, height: 9, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.1 }) +
        el('path', { d: `M${bx + 22},36 L${bx + 66},36 L${bx + 66},48 Q${bx + 44},55 ${bx + 22},48 Z`, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.2 }) +
        el('line', { x1: bx + 36, y1: 21, x2: bx + 36, y2: 33, stroke: 'var(--color-hole)', 'stroke-width': 1.3, 'marker-end': 'url(#s51-arr-h)' }) +
        el('line', { x1: bx + 52, y1: 21, x2: bx + 52, y2: 33, stroke: 'var(--color-hole)', 'stroke-width': 1.3, 'marker-end': 'url(#s51-arr-h)' }) +
        text(bx + 44, 47, 'p', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 })
      },
      { x: 526, title: '4. Metal Contact', draw: (bx) =>
        el('rect', { x: bx, y: 36, width: 88, height: 24, rx: 2, fill: 'var(--color-electron-soft)', stroke: 'var(--color-electron)', 'stroke-width': 1.1 }) +
        el('rect', { x: bx, y: 27, width: 22, height: 9, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.1 }) +
        el('rect', { x: bx + 66, y: 27, width: 22, height: 9, fill: 'var(--color-oxide-soft)', stroke: 'var(--color-oxide)', 'stroke-width': 1.1 }) +
        el('path', { d: `M${bx + 22},36 L${bx + 66},36 L${bx + 66},49 Q${bx + 44},56 ${bx + 22},49 Z`, fill: 'var(--color-hole-soft)', stroke: 'var(--color-hole)', 'stroke-width': 1.2 }) +
        el('rect', { x: bx + 20, y: 24, width: 48, height: 12, rx: 1.5, fill: 'var(--color-metal-soft)', stroke: 'var(--color-metal)', 'stroke-width': 1.2 }) +
        text(bx + 44, 33, 'Al', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 8.5, 'font-weight': 800 }) +
        text(bx + 44, 48, 'p-n', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.5, 'font-weight': 800 })
      },
    ];

    steps.forEach((st, i) => {
      svg += text(st.x + 44, 19, st.title, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });
      svg += st.draw(st.x);
      if (i < steps.length - 1) {
        svg += el('line', { x1: st.x + 94, y1: 44, x2: st.x + 126, y2: 44, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s51-arr-axis)' });
      }
    });

    // --- VERTICAL ALIGNMENT GUIDES (-xp, 0, +xn) across Band, rho(x), E(x) ---
    const yBandTop = 84;
    const yBandBot = 232;
    const yRhoTop = 244;
    const yRhoBot = 330;
    const yEfieldTop = 342;
    const yEfieldBot = 428;

    // Shaded Depletion Column spanning all 3 aligned graphs
    svg += el('rect', { x: xP.toFixed(1), y: yBandTop, width: (xN - xP).toFixed(1), height: yEfieldBot - yBandTop, fill: 'var(--color-depletion)' });
    svg += el('line', { x1: xP.toFixed(1), y1: yBandTop, x2: xP.toFixed(1), y2: yEfieldBot, stroke: 'var(--color-depletion-stroke)', 'stroke-width': 1, 'stroke-dasharray': '4 3' });
    svg += el('line', { x1: x0, y1: yBandTop, x2: x0, y2: yEfieldBot, stroke: 'var(--color-axis)', 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.7 });
    svg += el('line', { x1: xN.toFixed(1), y1: yBandTop, x2: xN.toFixed(1), y2: yEfieldBot, stroke: 'var(--color-depletion-stroke)', 'stroke-width': 1, 'stroke-dasharray': '4 3' });

    // --- TIER 1: Thermal Equilibrium Energy Band Diagram ---
    svg += el('rect', { x: 10, y: yBandTop, width: 640, height: yBandBot - yBandTop, rx: 8, fill: 'none', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, yBandTop + 15, '(a) Thermal Equilibrium Band', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    // Energy Upward Arrow
    svg += el('line', { x1: 30, y1: yBandBot - 14, x2: 30, y2: yBandTop + 28, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s51-arr-axis)' });
    svg += text(21, yBandTop + 42, 'E', { fill: 'var(--color-axis)', 'font-size': 11.5, 'font-weight': 800 });

    // Region tags p-type / n-type positioned cleanly right of title (zero overlap!)
    const supDigits = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    const fmtDoping = (val) => {
      let exp = Math.floor(Math.log10(val));
      let mant = val / Math.pow(10, exp);
      if (Number(mant.toFixed(1)) >= 10) {
        mant = 1.0;
        exp += 1;
      }
      const expStr = String(exp).split('').map((c) => supDigits[c] || c).join('');
      return `${mant.toFixed(1)}×10${expStr}`;
    };
    svg += badge(282, yBandTop + 14, `p-type (Na=${fmtDoping(Na)})`, 'var(--color-hole-soft)', 'var(--color-hole)', { w: 138, h: 17, fontSize: 9.8 });
    svg += badge(548, yBandTop + 14, `n-type (Nd=${fmtDoping(Nd)})`, 'var(--color-electron-soft)', 'var(--color-electron)', { w: 138, h: 17, fontSize: 9.8 });

    // Flat Fermi level yEF
    const yEF = 164;
    const Eg_px = 54;
    // Distance from Ef to Ev on p-side, and Ec to Ef on n-side (reflecting doping ratio!)
    const efToEvP = Math.max(8, Math.min(20, 14 - ratioExp * 4.5));
    const ecToEfN = Math.max(8, Math.min(20, 14 + ratioExp * 4.5));
    const yEvP = yEF + efToEvP;
    const yEcP = yEvP - Eg_px;
    const yEiP = (yEcP + yEvP) / 2;

    const yEcN = yEF - ecToEfN;
    const yEvN = yEcN + Eg_px;
    const yEiN = (yEcN + yEvN) / 2;
    const qV0_px = yEcN - yEcP; // strictly positive downward shift

    const makeBandPts = (yP, yN) => {
      const pts = [];
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const px = xLeft + ((xRight - xLeft) * i) / steps;
        const xRel = px - x0;
        const frac = pnBandFraction(xRel, xp_px, xn_px);
        pts.push([px, yP + frac * (yN - yP)]);
      }
      return polylinePath(pts);
    };

    // Ec, Ei, Ev curves
    svg += el('path', { d: makeBandPts(yEcP, yEcN), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += el('path', { d: makeBandPts(yEiP, yEiN), fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '5 4' });
    svg += el('path', { d: makeBandPts(yEvP, yEvN), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.5 });

    // Flat E_F line (Thermal Equilibrium!)
    svg += el('line', { x1: xLeft, y1: yEF, x2: xRight, y2: yEF, stroke: 'var(--color-fermi)', 'stroke-width': 2, 'stroke-dasharray': '7 4' });

    // Band Labels (placed neatly outside curves, zero overlap)
    svg += text(xLeft - 4, yEcP + 4, 'Ec', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 11.5, 'font-weight': 800 });
    svg += text(xLeft - 4, yEiP + 4, 'Ei', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10.5 });
    svg += text(xLeft - 4, yEvP + 4, 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 11.5, 'font-weight': 800 });
    svg += text(xRight + 6, yEF + 4, 'EF', { fill: 'var(--color-fermi)', 'font-size': 12, 'font-weight': 800 });
    svg += text(xRight + 6, yEcN + 3, 'Ec', { fill: 'var(--color-electron)', 'font-size': 11, 'font-weight': 700 });
    svg += text(xRight + 6, yEvN + 4, 'Ev', { fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 700 });

    // qV0 Barrier Height Arrow on the right side of depletion
    const qvX = Math.min(xRight - 55, xN + 28);
    svg += el('line', { x1: xP, y1: yEcP, x2: qvX + 6, y2: yEcP, stroke: 'var(--color-fermi)', 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.7 });
    svg += doubleArrowV(qvX, yEcP + 2, yEcN - 2, 'var(--color-fermi)', 's51');
    svg += text(qvX + 7, (yEcP + yEcN) / 2 + 4, `qV₀=${V0.toFixed(2)}eV`, { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });

    // Depletion Width W arrow
    svg += doubleArrowH(xP + 2, xN - 2, yBandBot - 11, 'var(--color-fermi)', 's51');
    svg += text((xP + xN) / 2, yBandBot - 15, `W = ${(W_cm * 1e4).toFixed(2)} μm`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });

    // --- TIER 2: Space Charge Density rho(x) ---
    const yRhoZero = (yRhoTop + yRhoBot) / 2 + 2;
    svg += el('rect', { x: 10, y: yRhoTop, width: 640, height: yRhoBot - yRhoTop, rx: 8, fill: 'none', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, yRhoTop + 16, '(b) Space Charge ρ(x)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    // Axis
    svg += el('line', { x1: xLeft, y1: yRhoZero, x2: xRight, y2: yRhoZero, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'marker-end': 'url(#s51-arr-axis)' });

    // Strictly area-balanced heights! hP * xp_px = hN * xn_px = const
    const maxBoxH = 30;
    const hP = Math.max(8, Math.min(maxBoxH, maxBoxH * Math.min(1, Na / Math.max(Na, Nd))));
    const hN = Math.max(8, Math.min(maxBoxH, maxBoxH * Math.min(1, Nd / Math.max(Na, Nd))));

    // Negative acceptor ions box [-xp, 0]
    svg += el('rect', {
      x: xP.toFixed(1),
      y: yRhoZero,
      width: (x0 - xP).toFixed(1),
      height: hP.toFixed(1),
      fill: 'var(--color-hole-soft)',
      stroke: 'var(--color-hole)',
      'stroke-width': 1.8,
    });
    // Positive donor ions box [0, +xn]
    svg += el('rect', {
      x: x0,
      y: (yRhoZero - hN).toFixed(1),
      width: (xN - x0).toFixed(1),
      height: hN.toFixed(1),
      fill: 'var(--color-electron-soft)',
      stroke: 'var(--color-electron)',
      'stroke-width': 1.8,
    });

    svg += text(xP - 6, yRhoZero + Math.max(13, hP * 0.7), '-qNₐ', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 800 });
    svg += text(xN + 6, yRhoZero - Math.max(6, hN * 0.45), '+qNd', { fill: 'var(--color-electron)', 'font-size': 11, 'font-weight': 800 });
    svg += text((xP + x0) / 2, yRhoZero + Math.min(hP - 3, 15), '− −', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += text((x0 + xN) / 2, yRhoZero - Math.max(3, hN / 2 - 4), '+ +', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });

    // --- TIER 3: Electric Field E(x) ---
    const yEZero = yEfieldTop + 20;
    const ePeakH = Math.max(28, Math.min(54, 42 * (Emax_kVcm / 68)));
    svg += el('rect', { x: 10, y: yEfieldTop, width: 640, height: yEfieldBot - yEfieldTop, rx: 8, fill: 'none', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, yEfieldTop + 16, '(c) Electric Field ℰ(x)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    svg += el('line', { x1: xLeft, y1: yEZero, x2: xRight, y2: yEZero, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'marker-end': 'url(#s51-arr-axis)' });

    const triPath = `M${xP.toFixed(1)},${yEZero} L${x0},${(yEZero + ePeakH).toFixed(1)} L${xN.toFixed(1)},${yEZero} Z`;
    svg += el('path', { d: triPath, fill: 'var(--color-fermi-soft)', stroke: 'var(--color-fermi)', 'stroke-width': 2 });
    svg += el('circle', { cx: x0, cy: (yEZero + ePeakH).toFixed(1), r: 3.5, fill: 'var(--color-fermi)' });

    // Axis markers -xp, 0, +xn
    svg += text(xP, yEZero - 5, '-xₚ', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(x0, yEZero - 5, '0', { 'text-anchor': 'middle', fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text(xN, yEZero - 5, '+xₙ', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(x0 + 10, yEZero + ePeakH + 2, `ℰ₀ = -${Emax_kVcm.toFixed(1)} kV/cm (n→p)`, { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(xRight + 6, yEZero + 4, 'x', { fill: 'var(--color-axis)', 'font-size': 11, 'font-weight': 700 });

    const ratioNum = Na / Nd;
    const ratioLabel =
      ratioExp >= 0.95
        ? `p⁺-n (${Math.round(ratioNum)}:1)`
        : ratioExp <= -0.95
        ? `p-n⁺ (1:${Math.round(1 / ratioNum)})`
        : ratioExp > 0.15
        ? `p > n (${ratioNum.toFixed(1)}:1)`
        : ratioExp < -0.15
        ? `n > p (1:${(1 / ratioNum).toFixed(1)})`
        : 'Na = Nd (1:1)';

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="PN Junction Fabrication Flow and Thermal Equilibrium Band, Space Charge, and Electric Field">${svg}</svg>`,
      metrics: {
        V0: `${V0.toFixed(2)} V`,
        W: `${(W_cm * 1e4).toFixed(2)} μm`,
        Emax: `${Emax_kVcm.toFixed(1)} kV/cm`,
        ratioLabel,
      },
    };
  }

  SSD.slides['5-1'] = {
    id: '5-1',
    chapter: 'Ch. 5 Junctions',
    shortCode: '5-1',
    title: 'PN Junction: Fabrication & Thermal Equilibrium',
    subtitle: 'Space Charge Region · Built-in Potential V₀ · Aligned Profiles',
    defaultState: { ratioExp: 1.0 },
    render(state) {
      const { svg, metrics } = buildSlide51SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">5-1</span>
            <h1 class="slide-title">PN Junction 구조, 공정 &amp; Thermal Equilibrium</h1>
          </div>
          <span class="slide-subtitle">Ch. 5 Junctions · Streetman §5.1–5.2</span>
        </div>

        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="5-1 PN Junction Thermal Equilibrium Profiles">
              ${svg}
            </div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s51-ratio">도핑 비 log₁₀(Nₐ/Nd)</label>
                <input id="s51-ratio" class="ctrl-slider" type="range" min="-2" max="2" step="0.2" value="${state.ratioExp}" data-bind="ratioExp" />
                <span class="ctrl-value">${metrics.ratioLabel}</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true" aria-label="다이어그램 크게 보기">확대 ⤢</button>
            </div>
          </div>

          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Governing Equations (Thermal Equilibrium)</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="V_0 = \\frac{kT}{q}\\ln\\!\\left(\\frac{N_a N_d}{n_i^2}\\right)"></div>
                <span class="eq-tag">Contact Potential</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="W = \\sqrt{\\frac{2\\varepsilon_s V_0}{q}\\!\\left(\\frac{1}{N_a}+\\frac{1}{N_d}\\right)}"></div>
                <div class="eq-math math" data-tex="x_p N_a = x_n N_d"></div>
              </div>
            </div>

            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Built-in V₀</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.V0}</span></div>
              <div class="metric-chip"><span class="metric-k">Depletion W</span><span class="metric-v">${metrics.W}</span></div>
              <div class="metric-chip"><span class="metric-k">Peak |ℰ₀|</span><span class="metric-v" style="color:var(--color-electron)">${metrics.Emax}</span></div>
            </div>

            <ul class="bullet-list">
              <li class="bullet-item"><strong>Planar 공정:</strong> Thermal Oxidation(<span class="term-f">SiO₂</span>) → Lithography Window → <span class="term-h">Ion Implantation</span> &amp; Anneal로 웨이퍼 내부에 PN Junction을 형성한다.</li>
              <li class="bullet-item accent-fermi"><strong>열평형 조건:</strong> <span class="term-f">Fermi Level (E_F)</span>은 접합 전체에서 수평이며, 농도 차에 의한 Diffusion과 내부 전기장 ℰ₀에 의한 Drift가 정확히 상쇄된다.</li>
              <li class="bullet-item accent-hole"><strong>Charge Neutrality:</strong> 노출된 고정 이온(<span class="term-h">-qNₐ</span>, <span class="term-e">+qNd</span>) 총량이 같아야 하므로(<span class="math" data-tex="x_p N_a = x_n N_d"></span>) Depletion Region은 <strong>도핑이 약한 쪽</strong>으로 더 넓게 퍼진다.</li>
              <li class="bullet-item"><strong>Poisson 적분 관계:</strong> <span class="math" data-tex="\\rho(x)"></span> → 적분 → 삼각형 <span class="math" data-tex="\\mathcal{E}(x)"></span> → 적분 → 포물선형 Band Bending(<span class="math" data-tex="qV_0"></span>)으로 수직 정렬된다.</li>
            </ul>
          </div>

          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '접합 직후 전자(n)와 정공(p)이 농도 차이로 건너가 재결합하면서 경계면에 <strong>움직이지 못하는 이온(Space Charge)</strong>만 남습니다. 이 이온들이 만드는 전기장 ℰ₀(n→p 방향)가 더 이상의 확산을 막아주는 댐(장벽 qV₀) 역할을 합니다.',
      pitfalls: [
        '<strong>"왜 p-side 밴드가 더 위에 있나요?"</strong> → 세로축은 <em>전자</em>의 에너지입니다. p-side가 음이온(-qNₐ) 때문에 전위가 낮고, 전자는 음전하이므로 전위가 낮을수록 에너지(E = -qV)가 높아집니다!',
        '<strong>"p⁺-n 접합에서 공핍층은 어디가 넓은가요?"</strong> → 슬라이더를 오른쪽(+1.0)으로 밀어보세요. Na가 10배 크면 면적(Na·xp = Nd·xn)을 맞추기 위해 <strong>도핑이 약한 n-side</strong>가 10배 넓어집니다(One-sided abrupt junction).',
      ],
      qa: [
        {
          q: 'Q1. 열평형 상태에서 접합 양단에 전압계를 대면 V₀(약 0.77 V)가 측정될까요?',
          a: '아니요, 0 V가 측정됩니다. 금속 리드선과 반도체 접점의 Contact Potential들이 모두 상쇄되어 열평형에서는 외부로 전류나 전압을 뽑아낼 수 없습니다.',
        },
        {
          q: 'Q2. 온도가 올라가면 Built-in Potential V₀는 커질까요, 작아질까요?',
          a: '작아집니다. 온도가 오르면 Intrinsic 농도 nᵢ가 지수적으로 급증해 ln(NaNd/nᵢ²) 항이 빠르게 줄어들기 때문입니다.',
        },
      ],
    },
  };

  /* ========================================================================
     SLIDE 5-2: Forward vs. Reverse Bias Bands & Ideal Diode I-V
     ======================================================================== */
  function buildSlide52SVG(state) {
    const { el, text, badge, standardDefs, doubleArrowV, doubleArrowH, polylinePath, scaleLinear, scaleLog10, pnBandFraction } = SSD.svg;

    const Va = state.biasV; // -2.0 to +0.68 V
    const scaleMode = state.scaleMode; // 'linear' | 'semilog'
    const V0 = 0.78;
    const I0 = 5e-14; // A (0.05 pA — realistic Si signal diode: 0.62V -> 1.30 mA, 0.65V -> 4.16 mA, 0.68V -> 13.28 mA)
    const I_A = I0 * (Math.exp(Va / VT) - 1);
    const I_mA = I_A * 1e3;

    const barrierV = Math.max(0.05, V0 - Va);
    const wRatio = Math.sqrt(barrierV / V0); // W(Va)/W0

    let svg = standardDefs('s52');

    // === LEFT PANEL: Live Energy Band under Bias (x=10..346, y=10..426) ===
    svg += el('rect', { x: 10, y: 10, width: 336, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    const biasTag = Va > 0.04 ? `Forward Bias (V = +${Va.toFixed(2)} V)` : Va < -0.04 ? `Reverse Bias (V = ${Va.toFixed(2)} V)` : 'Thermal Equilibrium (V = 0 V)';
    const biasColor = Va > 0.04 ? 'var(--color-positive)' : Va < -0.04 ? 'var(--color-hole)' : 'var(--color-fermi)';
    const biasBg = Va > 0.04 ? 'var(--color-positive-soft)' : Va < -0.04 ? 'var(--color-hole-soft)' : 'var(--color-fermi-soft)';

    svg += text(20, 28, '(a) Biased Energy Band', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    svg += badge(256, 25, biasTag, biasBg, biasColor, { w: 158, h: 19, fontSize: 9.8 });

    // Energy axis
    svg += el('line', { x1: 28, y1: 355, x2: 28, y2: 56, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s52-arr-axis)' });
    svg += text(21, 70, 'E', { fill: 'var(--color-axis)', 'font-size': 11.5, 'font-weight': 800 });

    const bxL = 44;
    const bxR = 326;
    const bx0 = 185;
    const halfW_px = Math.max(18, Math.min(76, 36 * wRatio));
    const bxP = bx0 - halfW_px;
    const bxN = bx0 + halfW_px;

    // Depletion shaded band
    svg += el('rect', { x: bxP.toFixed(1), y: 48, width: (bxN - bxP).toFixed(1), height: 320, fill: 'var(--color-depletion)' });
    svg += el('line', { x1: bxP.toFixed(1), y1: 48, x2: bxP.toFixed(1), y2: 368, stroke: 'var(--color-depletion-stroke)', 'stroke-width': 1, 'stroke-dasharray': '4 3' });
    svg += el('line', { x1: bxN.toFixed(1), y1: 48, x2: bxN.toFixed(1), y2: 368, stroke: 'var(--color-depletion-stroke)', 'stroke-width': 1, 'stroke-dasharray': '4 3' });

    // P-side fixed vertically so student clearly sees n-side move UP (+Va) or DOWN (-Va)!
    const Eg_px = 78;
    const yEcP = 78;
    const yEvP = yEcP + Eg_px;
    const yEiP = (yEcP + yEvP) / 2;
    const yFp = yEvP - 14;

    // Barrier scale: 1 V = 68 px (capped cleanly inside panel)
    const barrierPx = Math.max(8, Math.min(168, barrierV * 68));
    const yEcN = yEcP + barrierPx;
    const yEvN = yEcN + Eg_px;
    const yEiN = (yEcN + yEvN) / 2;
    const yFn = yEcN + 14;

    const makeBand = (y1, y2) => {
      const pts = [];
      for (let i = 0; i <= 70; i++) {
        const px = bxL + ((bxR - bxL) * i) / 70;
        const frac = pnBandFraction(px - bx0, halfW_px, halfW_px);
        pts.push([px, y1 + frac * (y2 - y1)]);
      }
      return polylinePath(pts);
    };

    // Draw bands
    svg += el('path', { d: makeBand(yEcP, yEcN), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.6 });
    svg += el('path', { d: makeBand(yEiP, yEiN), fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.1, 'stroke-dasharray': '4 4' });
    svg += el('path', { d: makeBand(yEvP, yEvN), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.6 });

    // Quasi-Fermi Levels Fn, Fp (strictly split by qVa across depletion!)
    svg += el('line', { x1: bxL, y1: yFp, x2: bxN, y2: yFp, stroke: 'var(--color-hole)', 'stroke-width': 1.7, 'stroke-dasharray': '6 3', opacity: 0.9 });
    svg += el('line', { x1: bxP, y1: yFn, x2: bxR, y2: yFn, stroke: 'var(--color-electron)', 'stroke-width': 1.7, 'stroke-dasharray': '6 3', opacity: 0.9 });

    // Labels for Ec, Ev, Fp, Fn
    svg += text(bxL + 4, yEcP - 6, 'Ec (p)', { fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(bxL + 4, yEvP + 13, 'Ev (p)', { fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(bxL + 4, yFp - 5, 'Fp', { fill: 'var(--color-hole)', 'font-size': 11, 'font-weight': 800 });

    svg += text(bxR - 4, yEcN - 6, 'Ec (n)', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(bxR - 4, yEvN + 13, 'Ev (n)', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(bxR - 4, yFn + 13, 'Fn', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 11, 'font-weight': 800 });

    // Barrier q(V0 - Va) arrow
    const barrX = Math.min(bxR - 58, bxN + 16);
    if (barrierPx > 16) {
      svg += el('line', { x1: bxP, y1: yEcP, x2: barrX + 5, y2: yEcP, stroke: 'var(--color-fermi)', 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.7 });
      svg += doubleArrowV(barrX, yEcP + 2, yEcN - 2, 'var(--color-fermi)', 's52');
      svg += text(barrX + 6, (yEcP + yEcN) / 2 + 4, `q(V₀-V)`, { fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    }

    // Quasi-Fermi split qVa arrow
    if (Math.abs(yFp - yFn) > 14) {
      const qvSplitX = bx0;
      svg += doubleArrowV(qvSplitX, Math.min(yFp, yFn) + 2, Math.max(yFp, yFn) - 2, biasColor, 's52');
      svg += text(qvSplitX + 6, (yFp + yFn) / 2 + 4, `q|V|`, { fill: biasColor, 'font-size': 10.5, 'font-weight': 800 });
    }

    // Carrier flow visual cue (Forward Diffusion surge vs Reverse tiny Drift)
    if (Va > 0.15) {
      // Electrons diffusing n -> p over lowered barrier
      svg += el('path', { d: `M${bxN + 10},${yEcN - 14} Q${bx0},${yEcP - 18} ${bxP - 14},${yEcP - 14}`, fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.2, 'marker-end': 'url(#s52-arr-e)' });
      svg += text(bx0, yEcP - 20, 'e⁻ Diffusion ↑↑', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
      // Holes diffusing p -> n
      svg += el('path', { d: `M${bxP - 10},${yEvP + 16} Q${bx0},${yEvN + 20} ${bxN + 14},${yEvN + 16}`, fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.2, 'marker-end': 'url(#s52-arr-h)' });
    } else if (Va < -0.15) {
      svg += text(192, yEcP - 12, '장벽 ↑ → Diffusion 차단 (Drift I₀만)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.6, 'font-weight': 700 });
    }

    // Depletion width arrow at bottom of band panel
    svg += doubleArrowH(bxP + 2, bxN - 2, 384, 'var(--color-fermi)', 's52');
    svg += text(bx0, 404, `W(V) = ${wRatio.toFixed(2)} W₀`, { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 11, 'font-weight': 800 });

    // === RIGHT PANEL: Quantitative Diode I-V Plot (x=358..650, y=10..426) ===
    svg += el('rect', { x: 358, y: 10, width: 292, height: 416, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(370, 30, scaleMode === 'linear' ? '(b) Diode I-V (Linear Scale)' : '(b) Diode |I|-V (Semi-Log Scale)', { fill: 'var(--color-text-sub)', 'font-size': 11.5, 'font-weight': 800 });

    const pxL = 408;
    const pxR = 634;
    const pyT = 56;
    const pyB = 368;

    const mapX = scaleLinear([-2.0, 0.8], [pxL, pxR]);
    const xZero = mapX(0);

    if (scaleMode === 'linear') {
      const yMax = 15; // mA
      const yMin = -3.3; // mA (extra visual room below axis for reverse label)
      const mapY = scaleLinear([yMin, yMax], [pyB, pyT]);
      const yZero = mapY(0);

      // Grid lines
      [-1.5, -1.0, -0.5, 0.5].forEach((vx) => {
        const gx = mapX(vx);
        svg += el('line', { x1: gx.toFixed(1), y1: pyT, x2: gx.toFixed(1), y2: pyB, stroke: 'var(--color-grid)', 'stroke-width': 1 });
        svg += text(gx, yZero + 14, vx.toFixed(1), { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5 });
      });
      [3, 6, 9, 12, 15].forEach((im) => {
        const gy = mapY(im);
        svg += el('line', { x1: pxL, y1: gy.toFixed(1), x2: pxR, y2: gy.toFixed(1), stroke: 'var(--color-grid)', 'stroke-width': 1 });
        svg += text(xZero - 6, gy + 3.5, `${im}`, { 'text-anchor': 'end', fill: 'var(--color-text-sub)', 'font-size': 9.5 });
      });

      // Axes
      svg += el('line', { x1: pxL, y1: yZero.toFixed(1), x2: pxR + 6, y2: yZero.toFixed(1), stroke: 'var(--color-axis)', 'stroke-width': 1.5, 'marker-end': 'url(#s52-arr-axis)' });
      svg += el('line', { x1: xZero.toFixed(1), y1: pyB, x2: xZero.toFixed(1), y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.5, 'marker-end': 'url(#s52-arr-axis)' });
      svg += text(pxR + 4, yZero - 7, 'V (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(xZero + 7, pyT - 4, 'I (mA)', { 'text-anchor': 'start', fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 800 });

      // Exact exponential curve (identical I0 = 5e-14 A as operating readout!)
      const pts = [];
      for (let i = 0; i <= 180; i++) {
        const v = -2.0 + (2.70 * i) / 180;
        const curr_mA = I0 * (Math.exp(v / VT) - 1) * 1e3;
        if (curr_mA > yMax) break;
        const plottedY = v < 0 ? -0.2 : curr_mA;
        pts.push([mapX(v), mapY(plottedY)]);
      }
      svg += el('path', { d: polylinePath(pts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.6 });

      // Turn-on knee annotation
      const kneeX = mapX(0.65);
      const kneeI = I0 * (Math.exp(0.65 / VT) - 1) * 1e3; // 4.16 mA
      svg += el('line', { x1: kneeX.toFixed(1), y1: yZero.toFixed(1), x2: kneeX.toFixed(1), y2: mapY(kneeI).toFixed(1), stroke: 'var(--color-fermi)', 'stroke-width': 1.2, 'stroke-dasharray': '3 3' });
      svg += text(kneeX - 6, yZero + 28, 'V_on ≈ 0.65 V', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
      svg += text(mapX(-1.05), yZero + 28, 'Reverse: I ≈ -I₀ (-0.05 pA)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 700 });

      // Live Operating Point (exact match with I_mA!)
      const opY = Va < 0 ? -0.2 : Math.min(yMax, I_mA);
      const cx = mapX(Va);
      const cy = mapY(opY);
      svg += el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 6.5, fill: biasColor, stroke: 'var(--color-bg-svg)', 'stroke-width': 2 });
    } else {
      // Semi-Log Plot: log10(|I| in A) from 1e-14 to 1e-1
      const mapY = scaleLog10([1e-14, 1e-1], [pyB, pyT]);
      [-14, -12, -10, -8, -6, -4, -2].forEach((exp) => {
        const gy = mapY(Math.pow(10, exp));
        svg += el('line', { x1: pxL, y1: gy.toFixed(1), x2: pxR, y2: gy.toFixed(1), stroke: 'var(--color-grid)', 'stroke-width': 1 });
        svg += text(pxL - 5, gy + 3.5, `10^${exp}`, { 'text-anchor': 'end', fill: 'var(--color-text-sub)', 'font-size': 8.8 });
      });
      [-1.5, -1.0, -0.5, 0, 0.5].forEach((vx) => {
        const gx = mapX(vx);
        svg += el('line', { x1: gx.toFixed(1), y1: pyT, x2: gx.toFixed(1), y2: pyB, stroke: 'var(--color-grid)', 'stroke-width': 1 });
        svg += text(gx, pyB + 14, vx.toFixed(1), { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5 });
      });

      // Axes
      svg += el('line', { x1: pxL, y1: pyB, x2: pxR + 6, y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1.5, 'marker-end': 'url(#s52-arr-axis)' });
      svg += el('line', { x1: pxL, y1: pyB, x2: pxL, y2: pyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.5, 'marker-end': 'url(#s52-arr-axis)' });
      svg += el('line', { x1: xZero.toFixed(1), y1: pyT, x2: xZero.toFixed(1), y2: pyB, stroke: 'var(--color-axis)', 'stroke-width': 1, 'stroke-dasharray': '4 3', opacity: 0.7 });
      svg += text(pxR + 2, pyB + 28, 'Bias V (V)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 800 });
      svg += text(pxL + 4, pyT - 4, '|I| (A, log)', { fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 800 });

      // Reverse branch (-2 to -0.02) and Forward branch (+0.02 to +0.72)
      const revPts = [];
      for (let i = 0; i <= 40; i++) {
        const v = -2.0 + (1.98 * i) / 40;
        revPts.push([mapX(v), mapY(Math.max(1e-14, Math.abs(I0 * (Math.exp(v / VT) - 1))))]);
      }
      const fwdPts = [];
      for (let i = 0; i <= 80; i++) {
        const v = 0.02 + (0.70 * i) / 80;
        const val = I0 * (Math.exp(v / VT) - 1);
        if (val > 1e-1) break;
        fwdPts.push([mapX(v), mapY(Math.max(1e-14, val))]);
      }
      svg += el('path', { d: polylinePath(revPts), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.4 });
      svg += el('path', { d: polylinePath(fwdPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.6 });

      // 60 mV/decade slope callout
      svg += text(mapX(0.32), mapY(5e-6), 'Slope = 60 mV/dec', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
      svg += text(mapX(-1.05), mapY(3e-13), '|I| ≈ I₀ = 5×10⁻¹⁴ A', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });

      // Live operating point
      const opAbs = Math.max(1e-14, Math.min(1e-1, Math.abs(I_A)));
      const cx = mapX(Va);
      const cy = mapY(opAbs);
      svg += el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 6.5, fill: biasColor, stroke: 'var(--color-bg-svg)', 'stroke-width': 2 });
    }

    // Bottom readout inside I-V card
    const currStr =
      Math.abs(I_A) >= 1e-3
        ? `${I_mA.toFixed(2)} mA`
        : Math.abs(I_A) >= 1e-6
        ? `${(I_A * 1e6).toFixed(2)} μA`
        : Math.abs(I_A) >= 1e-9
        ? `${(I_A * 1e9).toFixed(2)} nA`
        : `${(I_A * 1e12).toFixed(2)} pA`;
    svg += text(504, 412, `Operating Point: V = ${Va >= 0 ? '+' : ''}${Va.toFixed(2)} V,  I = ${currStr}`, {
      'text-anchor': 'middle',
      fill: biasColor,
      'font-size': 10.5,
      'font-weight': 800,
    });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Forward and Reverse Bias Energy Band Comparison and Quantitative Diode I-V Curve">${svg}</svg>`,
      metrics: {
        barrier: `${barrierV.toFixed(2)} eV`,
        current: currStr,
        width: `${wRatio.toFixed(2)} W₀`,
      },
    };
  }

  SSD.slides['5-2'] = {
    id: '5-2',
    chapter: 'Ch. 5 Junctions',
    shortCode: '5-2',
    title: 'Forward vs. Reverse Bias & Ideal Diode Equation',
    subtitle: 'Quasi-Fermi Splitting · Barrier Modulation · Linear & Semi-Log I-V',
    defaultState: { biasV: 0.62, scaleMode: 'linear' },
    render(state) {
      const { svg, metrics } = buildSlide52SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">5-2</span>
            <h1 class="slide-title">Forward vs. Reverse Bias &amp; Ideal Diode I-V</h1>
          </div>
          <span class="slide-subtitle">Ch. 5 Junctions · Streetman §5.3</span>
        </div>

        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="5-2 Biased Energy Band & Quantitative Diode I-V">
              ${svg}
            </div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s52-bias">Bias V</label>
                <input id="s52-bias" class="ctrl-slider" type="range" min="-2.0" max="0.68" step="0.01" value="${state.biasV}" data-bind="biasV" />
                <span class="ctrl-value">${state.biasV >= 0 ? '+' : ''}${Number(state.biasV).toFixed(2)} V</span>
              </div>
              <div class="seg-group" role="group" aria-label="I-V 축 스케일">
                <button type="button" class="seg-btn ${state.scaleMode === 'linear' ? 'active' : ''}" data-set="scaleMode:linear">Linear</button>
                <button type="button" class="seg-btn ${state.scaleMode === 'semilog' ? 'active' : ''}" data-set="scaleMode:semilog">Semi-Log</button>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true" aria-label="다이어그램 크게 보기">확대 ⤢</button>
            </div>
          </div>

          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Ideal Diode Equation (Shockley)</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="I = I_0\\!\\left(e^{qV/kT} - 1\\right)"></div>
                <span class="eq-tag">60 mV/dec @ 300 K</span>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="F_n - F_p = qV"></div>
                <div class="eq-math math" data-tex="W(V) = W_0\\sqrt{1 - V/V_0}"></div>
              </div>
            </div>

            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Barrier q(V₀-V)</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.barrier}</span></div>
              <div class="metric-chip"><span class="metric-k">Diode I</span><span class="metric-v" style="color:var(--color-electron)">${metrics.current}</span></div>
              <div class="metric-chip"><span class="metric-k">Depletion W</span><span class="metric-v">${metrics.width}</span></div>
            </div>

            <ul class="bullet-list">
              <li class="bullet-item accent-pos"><strong>Forward Bias (V &gt; 0):</strong> 장벽이 <span class="math" data-tex="q(V_0 - V)"></span>로 낮아지고 Depletion Region이 좁아져 <strong>Minority Carrier Injection (Diffusion)</strong> 전류가 지수적으로 급증한다.</li>
              <li class="bullet-item accent-hole"><strong>Reverse Bias (V &lt; 0):</strong> 장벽이 <span class="math" data-tex="q(V_0 + |V|)"></span>로 높아져 Diffusion이 차단되고, 열생성된 소수 캐리어의 <strong>Drift 전류(-I₀)</strong>만 미세하게 흐른다.</li>
              <li class="bullet-item accent-fermi"><strong>Quasi-Fermi Level 분리:</strong> 비평형 상태에서 단일 E_F가 <span class="term-e">F_n</span>, <span class="term-h">F_p</span>로 갈라지며 그 에너지 차이는 정확히 인가 전압 <span class="math" data-tex="qV"></span>와 같다.</li>
              <li class="bullet-item"><strong>실제 소자 편차 (Deviations):</strong> 상온 기울기는 60 mV/dec이나, 고전류에서는 <strong>High-level Injection</strong>·직렬 저항(Ohmic Loss)이 나타나며 순방향 한계 전압은 <span class="math" data-tex="E_g/q"></span>보다 약간 작다.</li>
            </ul>
          </div>

          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        'Forward Bias는 p쪽에 (+), n쪽에 (−)를 걸어 <strong>n쪽 전자의 에너지를 위로 밀어 올려주는 것</strong>입니다. 댐의 수위가 올라가 장벽 q(V₀-V)가 낮아지므로 전자가 한꺼번에 쏟아져 넘어갑니다.',
      pitfalls: [
        '<strong>"Reverse Bias에서도 전류가 흐르나요?"</strong> → 네! 공핍층 근처에서 열로 생성된 소수 캐리어는 높은 전기장 언덕을 <em>미끄러져 내려오기만</em> 하면 되므로, 전압을 아무리 높여도 생성 속도 한계인 일정한 -I₀가 흐릅니다.',
        '<strong>Linear vs Semi-Log 전환 시연:</strong> 슬라이더 옆 <strong>Semi-Log 버튼</strong>을 눌러보세요. Linear에서는 0.6 V 이하가 전부 0처럼 보이지만, Semi-Log에서는 0.1 V부터 지수적으로 커지는 직선(60 mV/dec)이 선명하게 보입니다.',
      ],
      qa: [
        {
          q: 'Q1. 실리콘 다이오드의 Turn-on Voltage가 대략 0.6~0.7 V인 이유는?',
          a: 'I₀가 약 10⁻¹¹~10⁻¹⁴ A로 매우 작아, 전류가 mA 수준까지 10⁸~10¹¹배 커지려면 60 mV × (10~11 decade) ≈ 0.65 V의 순방향 전압이 필요하기 때문입니다.',
        },
        {
          q: 'Q2. Reverse Bias에서 W가 넓어지는 물리적 이유는?',
          a: '더 큰 역방향 전압을 버티려면 공핍층 내부에 더 많은 고정 이온 전하(∫ρ dx)가 노출되어야 하므로 공핍층 폭이 √(1+|V|/V₀)에 비례해 넓어집니다.',
        },
      ],
    },
  };

  /* ========================================================================
     SLIDE 5-3: Breakdown Mechanisms, Junction Capacitance & Reverse Recovery
     ======================================================================== */
  function buildSlide53SVG(state) {
    const { el, text, badge, standardDefs, polylinePath, scaleLinear } = SSD.svg;
    const Vcap = state.capV; // -5.0 to +0.55 V
    const V0 = 0.78;
    const Cj0 = 20; // pF at V=0
    const Cj = Cj0 / Math.sqrt(Math.max(0.08, 1 - Vcap / V0));
    const Cd = Vcap > 0.15 ? 0.008 * Math.exp(Vcap / (1.5 * VT)) : 0; // pF illustrative diffusion cap
    const Ctot = Cj + Cd;

    let svg = standardDefs('s53');

    // === TOP-LEFT PANEL: Zener vs Avalanche Breakdown (x=10..324, y=8..214) ===
    svg += el('rect', { x: 10, y: 8, width: 314, height: 206, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 26, '(a) Reverse Breakdown Mechanisms', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    // Sub-box 1: Zener Tunneling (x=18..162)
    svg += badge(90, 44, 'Zener (p⁺n⁺, Vbr≲5V)', 'var(--color-oxide-soft)', 'var(--color-oxide)', { w: 136, h: 18, fontSize: 9.5 });
    // Steep narrow bands
    svg += el('path', { d: 'M22,74 L76,74 L102,136 L156,136', fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.1 });
    svg += el('path', { d: 'M22,126 L76,126 L102,188 L156,188', fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.1 });
    // Horizontal Quantum Tunneling arrow from Ev(p) into Ec(n)
    svg += el('line', { x1: 72, y1: 146, x2: 112, y2: 146, stroke: 'var(--color-oxide)', 'stroke-width': 2.2, 'stroke-dasharray': '3 2', 'marker-end': 'url(#s53-arr-e)' });
    svg += text(90, 165, 'Direct Tunneling', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(90, 202, '얇은 W · 강한 ℰ (>10⁶ V/cm)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });

    // Divider
    svg += el('line', { x1: 168, y1: 38, x2: 168, y2: 204, stroke: 'var(--border-subtle)', 'stroke-width': 1 });

    // Sub-box 2: Avalanche Multiplication (x=174..318)
    svg += badge(246, 44, 'Avalanche (Vbr≳6V)', 'var(--color-hole-soft)', 'var(--color-hole)', { w: 132, h: 18, fontSize: 9.5 });
    // Wider tilted bands
    svg += el('path', { d: 'M178,68 L200,68 L294,142 L316,142', fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.1 });
    svg += el('path', { d: 'M178,120 L200,120 L294,194 L316,194', fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.1 });
    // Accelerating electron + impact ionization e-h pair creation
    svg += el('line', { x1: 204, y1: 78, x2: 246, y2: 111, stroke: 'var(--color-electron)', 'stroke-width': 1.8, 'marker-end': 'url(#s53-arr-e)' });
    svg += el('circle', { cx: 249, cy: 114, r: 4, fill: 'var(--color-fermi)' });
    svg += el('line', { x1: 249, y1: 158, x2: 249, y2: 121, stroke: 'var(--color-fermi)', 'stroke-width': 1.5, 'stroke-dasharray': '2 2', 'marker-end': 'url(#s53-arr-f)' });
    svg += el('line', { x1: 254, y1: 116, x2: 288, y2: 141, stroke: 'var(--color-electron)', 'stroke-width': 1.6, 'marker-end': 'url(#s53-arr-e)' });
    svg += el('line', { x1: 245, y1: 158, x2: 215, y2: 135, stroke: 'var(--color-hole)', 'stroke-width': 1.6, 'marker-end': 'url(#s53-arr-h)' });
    svg += text(246, 202, 'Impact Ionization (눈사태 증폭)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.2 });

    // === TOP-RIGHT PANEL: Junction Cj & Diffusion Cd Plot (x=336..650, y=8..214) ===
    svg += el('rect', { x: 336, y: 8, width: 314, height: 206, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 26, '(b) Junction Cⱼ vs. Diffusion C_d', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    const cxL = 376;
    const cxR = 634;
    const cyT = 42;
    const cyB = 172;
    const mapVX = scaleLinear([-5.0, 0.7], [cxL, cxR]);
    const mapCY = scaleLinear([0, 90], [cyB, cyT]);
    const vxZero = mapVX(0);

    // Grid & axes
    [-4, -2, 0].forEach((v) => {
      const gx = mapVX(v);
      svg += el('line', { x1: gx.toFixed(1), y1: cyT, x2: gx.toFixed(1), y2: cyB, stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(gx, cyB + 12, `${v}V`, { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9 });
    });
    [20, 40, 60, 80].forEach((c) => {
      const gy = mapCY(c);
      svg += el('line', { x1: cxL, y1: gy.toFixed(1), x2: cxR, y2: gy.toFixed(1), stroke: 'var(--color-grid)', 'stroke-width': 1 });
      svg += text(cxL - 4, gy + 3, `${c}`, { 'text-anchor': 'end', fill: 'var(--color-text-sub)', 'font-size': 8.5 });
    });
    svg += el('line', { x1: cxL, y1: cyB, x2: cxR + 5, y2: cyB, stroke: 'var(--color-axis)', 'stroke-width': 1.4, 'marker-end': 'url(#s53-arr-axis)' });
    svg += el('line', { x1: vxZero.toFixed(1), y1: cyB, x2: vxZero.toFixed(1), y2: cyT - 6, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s53-arr-axis)' });
    svg += text(vxZero - 5, cyT - 2, 'C (pF)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.5, 'font-weight': 700 });

    // Cj curve (-5 to +0.55V)
    const cjPts = [];
    for (let i = 0; i <= 100; i++) {
      const v = -5.0 + (5.55 * i) / 100;
      const val = Math.min(88, Cj0 / Math.sqrt(Math.max(0.08, 1 - v / V0)));
      cjPts.push([mapVX(v), mapCY(val)]);
    }
    svg += el('path', { d: polylinePath(cjPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.2 });

    // Cd curve (+0.15 to +0.58V)
    const cdPts = [];
    for (let i = 0; i <= 50; i++) {
      const v = 0.12 + (0.46 * i) / 50;
      const val = Math.min(88, 0.008 * Math.exp(v / (1.5 * VT)));
      cdPts.push([mapVX(v), mapCY(val)]);
    }
    svg += el('path', { d: polylinePath(cdPts), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.2, 'stroke-dasharray': '5 2' });

    svg += text(mapVX(-2.6), mapCY(22), 'Cⱼ ∝ (V₀-V)⁻¹/²', { 'text-anchor': 'middle', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(mapVX(-0.65), mapCY(66), 'C_d (Forward)', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });

    // Live operating point on total C
    const opX = mapVX(Vcap);
    const opY = mapCY(Math.min(88, Ctot));
    svg += el('circle', { cx: opX.toFixed(1), cy: opY.toFixed(1), r: 5.5, fill: 'var(--color-fermi)', stroke: 'var(--color-bg-svg)', 'stroke-width': 2 });
    svg += text(640, 206, `V=${Vcap >= 0 ? '+' : ''}${Vcap.toFixed(2)}V → Cⱼ=${Cj.toFixed(1)}pF, C_d=${Cd.toFixed(1)}pF`, { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 9.4, 'font-weight': 800 });

    // === BOTTOM FULL-WIDTH PANEL: Reverse-Recovery Transient (x=10..650, y=226..428) ===
    svg += el('rect', { x: 10, y: 226, width: 640, height: 202, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 245, '(c) Reverse-Recovery Switching Transient (Forward → Reverse Switch at t = 0)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    // Left graph: Current i(t) (x=54..356)
    const txL = 56;
    const txR = 354;
    const tyZero = 326;
    const tyIF = 276;
    const tyIR = 378;
    const t0X = 122;
    const tsdX = 214;
    const trrX = 304;

    // Shaded tsd and tr intervals
    svg += el('rect', { x: t0X, y: 262, width: tsdX - t0X, height: 132, fill: 'var(--color-hole-soft)', opacity: 0.55 });
    svg += el('rect', { x: tsdX, y: 262, width: trrX - tsdX, height: 132, fill: 'var(--color-fermi-soft)', opacity: 0.45 });

    // Axes
    svg += el('line', { x1: txL, y1: tyZero, x2: txR + 6, y2: tyZero, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s53-arr-axis)' });
    svg += el('line', { x1: t0X, y1: 398, x2: t0X, y2: 258, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'marker-end': 'url(#s53-arr-axis)' });

    // Exact waveform i(t): +IF for t<0, drops to -IR during [0, tsd], then exponential decay to 0
    const iPts = [
      [txL, tyIF],
      [t0X, tyIF],
      [t0X, tyIR],
      [tsdX, tyIR],
    ];
    for (let i = 1; i <= 40; i++) {
      const frac = i / 40;
      const px = tsdX + frac * (txR - tsdX);
      const decay = Math.exp(-frac * 4.2);
      iPts.push([px, tyZero + (tyIR - tyZero) * decay]);
    }
    svg += el('path', { d: polylinePath(iPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += text(txL - 4, tyIF + 4, '+I_F', { 'text-anchor': 'end', fill: 'var(--color-positive)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(t0X - 6, tyIR + 4, '-I_R', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(txR + 4, tyZero - 5, 't', { fill: 'var(--color-axis)', 'font-size': 10.5, 'font-weight': 700 });
    svg += text((t0X + tsdX) / 2, 274, 't_sd (Storage)', { 'text-anchor': 'middle', fill: 'var(--color-hole)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text((tsdX + trrX) / 2, 274, 't_r (Decay)', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 9.8, 'font-weight': 800 });
    svg += text((t0X + trrX) / 2, 414, 'Reverse Recovery Time  t_rr = t_sd + t_r', { 'text-anchor': 'middle', fill: 'var(--color-text)', 'font-size': 10.5, 'font-weight': 800 });

    // Right mini-visual: Stored Minority Charge Δp(x) Sweeping Out (x=394..632)
    const qxL = 408;
    const qxR = 626;
    const qyB = 388;
    const qyT = 276;
    svg += el('line', { x1: qxL, y1: qyB, x2: qxR + 4, y2: qyB, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s53-arr-axis)' });
    svg += el('line', { x1: qxL, y1: qyB, x2: qxL, y2: qyT - 8, stroke: 'var(--color-axis)', 'stroke-width': 1.3, 'marker-end': 'url(#s53-arr-axis)' });
    svg += text(qxL + 6, qyT - 4, 'Stored Δp(x) in n-side', { fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += text(qxR, qyB + 14, 'x (n-side)', { 'text-anchor': 'end', fill: 'var(--color-axis)', 'font-size': 9.5 });

    // t=0 exponential profile, t=tsd/2 profile, t=tsd profile
    const makeExpProfile = (amp, dip) => {
      const pts = [];
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const val = Math.max(0, amp * Math.exp(-u * 3.0) - dip * Math.exp(-u * 9.0));
        pts.push([qxL + u * (qxR - qxL), qyB - val * (qyB - qyT)]);
      }
      return polylinePath(pts);
    };
    svg += el('path', { d: makeExpProfile(0.95, 0), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.2 });
    svg += el('path', { d: makeExpProfile(0.75, 0.42), fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });
    svg += el('path', { d: makeExpProfile(0.50, 0.50), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 1.8, 'stroke-dasharray': '2 2' });
    svg += text(qxL + 46, 294, 't = 0', { fill: 'var(--color-hole)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(qxL + 72, 338, 't = t_sd (Δp(0)=0)', { fill: 'var(--color-electron)', 'font-size': 9.5, 'font-weight': 800 });
    svg += text(518, 414, '축적된 소수 캐리어 Q_p 제거 시간 → 스위칭 속도 제한', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.8, 'font-weight': 700 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Zener and Avalanche Breakdown, Junction and Diffusion Capacitance, and Reverse Recovery Transient">${svg}</svg>`,
      metrics: {
        Cj: `${Cj.toFixed(1)} pF`,
        Cd: `${Cd.toFixed(1)} pF`,
        dominant: Vcap > 0.35 ? 'Diffusion C_d' : 'Depletion Cⱼ',
      },
    };
  }

  SSD.slides['5-3'] = {
    id: '5-3',
    chapter: 'Ch. 5 Junctions',
    shortCode: '5-3',
    title: 'Breakdown, Capacitance & Reverse Recovery',
    subtitle: 'Zener vs. Avalanche · Cⱼ vs. C_d · Minority Charge Storage',
    defaultState: { capV: -1.5 },
    render(state) {
      const { svg, metrics } = buildSlide53SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">5-3</span>
            <h1 class="slide-title">Breakdown, Junction Capacitance &amp; Reverse Recovery</h1>
          </div>
          <span class="slide-subtitle">Ch. 5 Junctions · Streetman §5.4–5.5</span>
        </div>

        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="5-3 Breakdown, C-V & Reverse-Recovery Transient">
              ${svg}
            </div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s53-capv">C-V Bias V</label>
                <input id="s53-capv" class="ctrl-slider" type="range" min="-5.0" max="0.52" step="0.04" value="${state.capV}" data-bind="capV" />
                <span class="ctrl-value">${state.capV >= 0 ? '+' : ''}${Number(state.capV).toFixed(2)} V</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true" aria-label="다이어그램 크게 보기">확대 ⤢</button>
            </div>
          </div>

          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Capacitance &amp; Switching Speed</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="C_j = \\frac{\\varepsilon_s A}{W} = A\\sqrt{\\frac{q\\varepsilon_s}{2(V_0-V)}\\frac{N_a N_d}{N_a+N_d}}"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="C_d = \\frac{q}{kT}\\tau_p I"></div>
                <div class="eq-math math" data-tex="t_{sd} \\approx \\tau_p \\ln\\!\\left(1+\\frac{I_F}{I_R}\\right)"></div>
              </div>
            </div>

            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Depletion Cⱼ</span><span class="metric-v" style="color:var(--color-electron)">${metrics.Cj}</span></div>
              <div class="metric-chip"><span class="metric-k">Diffusion C_d</span><span class="metric-v" style="color:var(--color-hole)">${metrics.Cd}</span></div>
              <div class="metric-chip"><span class="metric-k">Dominant</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.dominant}</span></div>
            </div>

            <ul class="bullet-list">
              <li class="bullet-item"><strong>Zener Breakdown:</strong> 고농도 도핑(<span class="math" data-tex="p^+n^+"></span>)의 얇은 장벽에서 전자가 Valence → Conduction Band로 <strong>Quantum Tunneling</strong>한다(<span class="math" data-tex="V_{br} \\lesssim 5\\text{ V}"></span>).</li>
              <li class="bullet-item accent-hole"><strong>Avalanche Breakdown:</strong> 넓은 공핍층에서 가속된 캐리어가 격자와 충돌해 <strong>Impact Ionization</strong>으로 연쇄 증폭된다(<span class="math" data-tex="V_{br} \\gtrsim 6\\text{ V}"></span>).</li>
              <li class="bullet-item accent-fermi"><strong>Cⱼ vs. C_d:</strong> 역방향에서는 평행판 커패시터(<span class="term-e">Cⱼ</span>, Varactor 응용)가, 순방향에서는 주입된 소수 캐리어 축적(<span class="term-h">C_d</span>)이 지배적이다.</li>
              <li class="bullet-item"><strong>Reverse Recovery:</strong> Forward → Reverse 전환 시 축적 전하 Q_p가 빠지는 동안(<span class="math" data-tex="t_{sd}"></span>) 역전류 -I_R이 유지되어 스위칭 속도를 제한한다.</li>
            </ul>
          </div>

          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        '순방향 PN 다이오드는 켜져 있는 동안 중성 영역에 소수 캐리어(물)를 잔뜩 채워둡니다. 갑자기 스위치를 꺼도(역방향) <strong>채워둔 물을 다 퍼낼 때까지(t_sd)</strong> 꺼지지 않는 것이 Reverse Recovery이며, 이것이 바로 다음 장(5-4) Schottky Diode가 빠른 이유입니다!',
      pitfalls: [
        '<strong>Zener vs Avalanche 온도 계수:</strong> Zener는 온도가 오르면 Bandgap E_g가 줄어 V_br이 <em>감소</em>(음의 온도계수), Avalanche는 격자 산란이 늘어 가속이 방해받아 V_br이 <em>증가</em>(양의 온도계수)합니다. 시험 단골 문제!',
        '<strong>Cⱼ 공식 직관:</strong> 역방향 전압을 키우면 공핍층 폭 W(커패시터 판 간격 d)가 넓어지므로 Cⱼ = εA/W는 <em>감소</em>합니다.',
      ],
      qa: [
        {
          q: 'Q1. 도핑 농도가 높을수록 Breakdown Voltage V_br은 커질까요, 작아질까요?',
          a: '작아집니다. 도핑이 높으면 W가 얇아져 적은 전압에도 임계 전기장 ℰ_crit에 빨리 도달하고, 극고농도에서는 Zener Tunneling이 발생합니다.',
        },
        {
          q: 'Q2. 고속 스위칭 PN 다이오드를 만들려면 수명 τ_p를 길게 해야 할까요, 짧게 해야 할까요?',
          a: '짧게 해야 합니다(예: Au 도핑으로 재결합 중심 추가). τ_p가 짧을수록 축적 전하 Q_p = I·τ_p와 Storage Delay Time t_sd가 줄어듭니다.',
        },
      ],
    },
  };

  /* ========================================================================
     SLIDE 5-4: Metal-Semiconductor Junctions (Schottky vs. Ohmic)
     ======================================================================== */
  function buildSlide54SVG(state) {
    const { el, text, badge, standardDefs, doubleArrowV, polylinePath, scaleLinear } = SSD.svg;
    const Va = state.msBiasV; // -1.2 to +0.45 V
    const V0 = 0.55;
    const barrierSemi = Math.max(0.08, V0 - Va);
    const wFactor = Math.sqrt(barrierSemi / V0);

    let svg = standardDefs('s54');

    // === LEFT PANEL: Schottky Barrier (Rectifying, n-type, Phi_m > Phi_s) ===
    svg += el('rect', { x: 10, y: 8, width: 314, height: 326, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(20, 26, '(a) Schottky Barrier (n-type, Φₘ > Φₛ)', { fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });
    const msTag = Va > 0.03 ? `Forward (+${Va.toFixed(2)}V)` : Va < -0.03 ? `Reverse (${Va.toFixed(2)}V)` : 'Equilibrium (0V)';
    svg += badge(264, 23, msTag, Va > 0.03 ? 'var(--color-positive-soft)' : Va < -0.03 ? 'var(--color-hole-soft)' : 'var(--color-fermi-soft)', Va > 0.03 ? 'var(--color-positive)' : Va < -0.03 ? 'var(--color-hole)' : 'var(--color-fermi)', { w: 104, h: 18, fontSize: 9.5 });

    const mxL = 24;
    const mxInt = 112;
    const sxR = 310;
    const wPx = Math.max(38, Math.min(138, 86 * wFactor));
    const sxW = mxInt + wPx;

    // Metal filled region (yEFm downward)
    const yEFm = 166;
    const yVacM = 62;
    const yEcInt = 104; // Fixed Schottky barrier height q*Phi_B = yEFm - yEcInt = 62 px!
    const ySemiDrop = Math.max(10, Math.min(118, barrierSemi * 96));
    const yEcBulk = yEcInt + ySemiDrop;
    const yEFs = yEcBulk + 14;
    const yEvInt = yEcInt + 84;
    const yEvBulk = yEcBulk + 84;

    // Metal hatched block
    svg += el('rect', { x: mxL, y: yEFm, width: mxInt - mxL, height: 152, fill: 'url(#s54-hatch-metal)', stroke: 'none' });
    svg += el('rect', { x: mxL, y: 44, width: mxInt - mxL, height: 274, fill: 'var(--color-metal-soft)', opacity: 0.45 });
    svg += el('line', { x1: mxInt, y1: 44, x2: mxInt, y2: 318, stroke: 'var(--color-structure)', 'stroke-width': 2 });

    // Depletion shading in semiconductor
    svg += el('rect', { x: mxInt, y: 44, width: wPx.toFixed(1), height: 274, fill: 'var(--color-depletion)' });
    svg += el('line', { x1: sxW.toFixed(1), y1: 44, x2: sxW.toFixed(1), y2: 318, stroke: 'var(--color-depletion-stroke)', 'stroke-width': 1, 'stroke-dasharray': '4 3' });

    // Vacuum level E_vac (bends parallel to Ec in semiconductor)
    const makeMSBand = (yInt, yBulk) => {
      const pts = [];
      for (let i = 0; i <= 50; i++) {
        const px = mxInt + ((sxR - mxInt) * i) / 50;
        const u = Math.min(1, (px - mxInt) / wPx);
        const frac = 1 - (1 - u) * (1 - u); // exact 1-sided Schottky parabola!
        pts.push([px, yInt + frac * (yBulk - yInt)]);
      }
      return polylinePath(pts);
    };

    svg += el('line', { x1: mxL, y1: yVacM, x2: mxInt, y2: yVacM, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
    svg += el('path', { d: makeMSBand(yVacM, yVacM + ySemiDrop), fill: 'none', stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
    svg += text(mxL + 4, yVacM - 5, 'E_vac', { fill: 'var(--color-axis)', 'font-size': 9.5, 'font-weight': 700 });

    // Metal EFm
    svg += el('line', { x1: mxL, y1: yEFm, x2: mxInt, y2: yEFm, stroke: 'var(--color-fermi)', 'stroke-width': 2.2 });
    svg += text(mxL + 5, yEFm - 5, 'E_Fm', { fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text((mxL + mxInt) / 2, 294, 'Metal', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 11, 'font-weight': 800 });

    // Semiconductor Ec, Ev, EFs
    svg += el('path', { d: makeMSBand(yEcInt, yEcBulk), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.5 });
    svg += el('path', { d: makeMSBand(yEvInt, yEvBulk), fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.3 });
    svg += el('line', { x1: mxInt, y1: yEFs, x2: sxR, y2: yEFs, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });

    svg += text(sxR - 3, yEcBulk - 5, 'Ec', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10.5, 'font-weight': 800 });
    svg += text(sxR - 3, yEFs + 12, 'E_Fs', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    svg += text(sxR - 3, Math.min(314, yEvBulk + 12), 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10.5, 'font-weight': 800 });

    // Fixed q*Phi_B arrow right at interface!
    svg += doubleArrowV(mxInt - 10, yEcInt + 2, yEFm - 2, 'var(--color-fermi)', 's54');
    svg += text(mxInt - 15, (yEcInt + yEFm) / 2 + 4, 'qΦ_B', { 'text-anchor': 'end', fill: 'var(--color-fermi)', 'font-size': 10.5, 'font-weight': 800 });

    // Modulated q(V0 - V) arrow on semiconductor side
    if (ySemiDrop > 18) {
      const qvX = Math.min(sxR - 58, sxW + 10);
      svg += el('line', { x1: mxInt, y1: yEcInt, x2: qvX + 4, y2: yEcInt, stroke: 'var(--color-electron)', 'stroke-width': 1, 'stroke-dasharray': '2 2', opacity: 0.7 });
      svg += doubleArrowV(qvX, yEcInt + 2, yEcBulk - 2, 'var(--color-electron)', 's54');
      svg += text(qvX + 5, (yEcInt + yEcBulk) / 2 + 4, 'q(V₀-V)', { fill: 'var(--color-electron)', 'font-size': 9.8, 'font-weight': 800 });
    }

    // Majority electron emission arrow under forward bias
    if (Va > 0.1) {
      svg += el('path', { d: `M${mxInt + 55},${yEcBulk - 10} Q${mxInt + 18},${yEcInt - 16} ${mxInt - 18},${yEcInt - 10}`, fill: 'none', stroke: 'var(--color-positive)', 'stroke-width': 2.2, 'marker-end': 'url(#s54-arr-pos)' });
      svg += text(mxInt + 34, yEcInt - 18, 'Majority e⁻ 방출', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 800 });
    }
    svg += text(212, 326, '정류(Rectifying) · 고속 스위칭 (소수캐리어 축적 없음)', { 'text-anchor': 'middle', fill: 'var(--color-text-sub)', 'font-size': 9.5, 'font-weight': 700 });

    // === RIGHT PANEL: Ohmic Contacts (Ideal + Practical Tunneling) ===
    // Top-right (y=8..164): Ideal Ohmic (Phi_m < Phi_s)
    svg += el('rect', { x: 336, y: 8, width: 314, height: 158, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 26, '(b) Ideal Ohmic Contact (n-type, Φₘ < Φₛ)', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const oxL = 350;
    const oxInt = 426;
    const oxR = 634;
    const oyEF = 92;
    svg += el('rect', { x: oxL, y: oyEF, width: oxInt - oxL, height: 64, fill: 'url(#s54-hatch-metal)' });
    svg += el('rect', { x: oxL, y: 38, width: oxInt - oxL, height: 118, fill: 'var(--color-metal-soft)', opacity: 0.45 });
    svg += el('line', { x1: oxInt, y1: 38, x2: oxInt, y2: 156, stroke: 'var(--color-structure)', 'stroke-width': 2 });
    svg += el('line', { x1: oxL, y1: oyEF, x2: oxR, y2: oyEF, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });

    // Downward band bending near interface (electron accumulation -> zero barrier!)
    svg += el('path', { d: `M${oxInt},98 Q${oxInt + 32},72 ${oxInt + 85},70 L${oxR},70`, fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.4 });
    svg += el('path', { d: `M${oxInt},152 Q${oxInt + 32},126 ${oxInt + 85},124 L${oxR},124`, fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.2 });
    svg += text(oxL + 6, oyEF - 6, 'Metal', { fill: 'var(--color-text-sub)', 'font-size': 10, 'font-weight': 800 });
    svg += text(oxR - 4, 65, 'Ec (장벽 없음)', { 'text-anchor': 'end', fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 800 });
    svg += text(oxR - 4, 140, 'Ev', { 'text-anchor': 'end', fill: 'var(--color-hole)', 'font-size': 10, 'font-weight': 800 });
    svg += el('line', { x1: oxInt - 18, y1: 82, x2: oxInt + 24, y2: 82, stroke: 'var(--color-positive)', 'stroke-width': 2, 'marker-start': 'url(#s54-arr-pos)', 'marker-end': 'url(#s54-arr-pos)' });
    svg += text(536, 152, '양방향 자유 이동 (Accumulation)', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 9.8, 'font-weight': 700 });

    // Mid-right (y=174..334): Practical Tunneling Ohmic (M - n++)
    svg += el('rect', { x: 336, y: 174, width: 314, height: 160, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(348, 192, '(c) Practical Ohmic: Heavy n⁺⁺ Tunneling', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    const tyEF = 266;
    svg += el('rect', { x: oxL, y: tyEF, width: oxInt - oxL, height: 58, fill: 'url(#s54-hatch-metal)' });
    svg += el('rect', { x: oxL, y: 204, width: oxInt - oxL, height: 120, fill: 'var(--color-metal-soft)', opacity: 0.45 });
    svg += el('line', { x1: oxInt, y1: 204, x2: oxInt, y2: 324, stroke: 'var(--color-structure)', 'stroke-width': 2 });
    svg += el('line', { x1: oxL, y1: tyEF, x2: oxR, y2: tyEF, stroke: 'var(--color-fermi)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });

    // Ultra-thin sharp barrier spike (W ~ 2 nm)
    svg += el('path', { d: `M${oxInt},214 Q${oxInt + 10},256 ${oxInt + 26},260 L${oxR},260`, fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 2.4 });
    svg += el('path', { d: `M${oxInt},276 Q${oxInt + 10},312 ${oxInt + 26},316 L${oxR},316`, fill: 'none', stroke: 'var(--color-hole)', 'stroke-width': 2.2 });
    // Tunneling bidirectional arrow right through thin barrier
    svg += el('line', { x1: oxInt - 16, y1: 256, x2: oxInt + 34, y2: 256, stroke: 'var(--color-oxide)', 'stroke-width': 2.2, 'stroke-dasharray': '3 2', 'marker-start': 'url(#s54-arr-e)', 'marker-end': 'url(#s54-arr-e)' });
    svg += badge(548, 232, 'W ∝ Nd⁻¹/² ≈ 2 nm', 'var(--color-oxide-soft)', 'var(--color-oxide)', { w: 120, h: 19, fontSize: 9.8 });
    svg += text(536, 300, 'n⁺⁺ (>10¹⁹ cm⁻³) → Tunneling Ohmic', { 'text-anchor': 'middle', fill: 'var(--color-oxide)', 'font-size': 9.8, 'font-weight': 800 });

    // === BOTTOM STRIP: I-V Signature Comparison (Schottky vs PN vs Ohmic) ===
    svg += el('rect', { x: 10, y: 344, width: 640, height: 84, rx: 9, fill: 'var(--color-svg-panel)', stroke: 'var(--border-subtle)', 'stroke-width': 1 });
    svg += text(22, 362, '(d) I-V Characteristic Comparison', { fill: 'var(--color-text-sub)', 'font-size': 10.8, 'font-weight': 800 });

    // Mini I-V axes
    const ivX0 = 338;
    const ivY0 = 398;
    const mapIVX = scaleLinear([-1.0, 1.0], [218, 458]);
    const mapIVY = scaleLinear([-1.0, 1.4], [420, 356]);
    svg += el('line', { x1: 214, y1: ivY0, x2: 466, y2: ivY0, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'marker-end': 'url(#s54-arr-axis)' });
    svg += el('line', { x1: ivX0, y1: 422, x2: ivX0, y2: 353, stroke: 'var(--color-axis)', 'stroke-width': 1.2, 'marker-end': 'url(#s54-arr-axis)' });

    // Ohmic linear line
    svg += el('line', { x1: mapIVX(-0.7), y1: mapIVY(-0.85), x2: mapIVX(0.7), y2: mapIVY(0.85), stroke: 'var(--color-positive)', 'stroke-width': 2 });
    // Schottky low-Von (~0.3V) curve
    const schPts = [];
    for (let i = 0; i <= 50; i++) {
      const v = -0.9 + (1.35 * i) / 50;
      const y = v < 0 ? -0.04 : Math.min(1.3, 0.008 * (Math.exp(v / 0.088) - 1));
      schPts.push([mapIVX(v), mapIVY(y)]);
    }
    svg += el('path', { d: polylinePath(schPts), fill: 'none', stroke: 'var(--color-fermi)', 'stroke-width': 2.3 });
    // PN higher-Von (~0.65V) reference curve
    const pnPts = [];
    for (let i = 0; i <= 50; i++) {
      const v = -0.9 + (1.68 * i) / 50;
      const y = v < 0 ? -0.02 : Math.min(1.3, 0.0005 * (Math.exp(v / 0.095) - 1));
      pnPts.push([mapIVX(v), mapIVY(y)]);
    }
    svg += el('path', { d: polylinePath(pnPts), fill: 'none', stroke: 'var(--color-electron)', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' });

    // Crisp Legend on right
    svg += el('line', { x1: 486, y1: 368, x2: 506, y2: 368, stroke: 'var(--color-fermi)', 'stroke-width': 2.4 });
    svg += text(512, 372, 'Schottky (V_on ≈ 0.3V)', { fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 800 });
    svg += el('line', { x1: 486, y1: 390, x2: 506, y2: 390, stroke: 'var(--color-electron)', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' });
    svg += text(512, 394, 'PN Diode (V_on ≈ 0.7V)', { fill: 'var(--color-electron)', 'font-size': 10, 'font-weight': 700 });
    svg += el('line', { x1: 486, y1: 412, x2: 506, y2: 412, stroke: 'var(--color-positive)', 'stroke-width': 2.2 });
    svg += text(512, 416, 'Ohmic (선형 I = V/R_c)', { fill: 'var(--color-positive)', 'font-size': 10, 'font-weight': 800 });

    svg += text(110, 386, 'Schottky: 정류·고속 클램프', { 'text-anchor': 'middle', fill: 'var(--color-fermi)', 'font-size': 10, 'font-weight': 700 });
    svg += text(110, 408, 'Ohmic: IC 배선·전극 접촉', { 'text-anchor': 'middle', fill: 'var(--color-positive)', 'font-size': 10, 'font-weight': 700 });

    return {
      svg: `<svg viewBox="0 0 660 436" role="img" aria-label="Metal-Semiconductor Schottky Barrier and Ohmic Contact Energy Band Diagrams">${svg}</svg>`,
      metrics: {
        phiB: '0.75 eV (고정)',
        semiB: `${barrierSemi.toFixed(2)} eV`,
        wRatio: `${wFactor.toFixed(2)} W₀`,
      },
    };
  }

  SSD.slides['5-4'] = {
    id: '5-4',
    chapter: 'Ch. 5 Junctions',
    shortCode: '5-4',
    title: 'Metal-Semiconductor: Schottky vs. Ohmic',
    subtitle: 'Work Function Φₘ · Barrier Height Φ_B · Practical Tunneling Contact',
    defaultState: { msBiasV: 0.25 },
    render(state) {
      const { svg, metrics } = buildSlide54SVG(state);
      return `
        <div class="slide-head">
          <div class="slide-head-left">
            <span class="slide-id-badge">5-4</span>
            <h1 class="slide-title">Metal-Semiconductor: Schottky vs. Ohmic Contact</h1>
          </div>
          <span class="slide-subtitle">Ch. 5 Junctions · Streetman §5.7</span>
        </div>

        <div class="slide-body">
          <div class="visual-col">
            <div class="diagram-box" data-expand-title="5-4 Schottky Barrier vs. Ohmic Contact Energy Bands">
              ${svg}
            </div>
            <div class="interactive-bar">
              <div class="ctrl-group">
                <label class="ctrl-label" for="s54-bias">Schottky Bias V</label>
                <input id="s54-bias" class="ctrl-slider" type="range" min="-1.0" max="0.45" step="0.05" value="${state.msBiasV}" data-bind="msBiasV" />
                <span class="ctrl-value">${state.msBiasV >= 0 ? '+' : ''}${Number(state.msBiasV).toFixed(2)} V</span>
              </div>
              <button type="button" class="expand-inline-btn" data-expand-trigger="true" aria-label="다이어그램 크게 보기">확대 ⤢</button>
            </div>
          </div>

          <div class="content-col">
            <div class="eq-card">
              <div class="eq-card-title">Schottky-Mott Rule (n-type)</div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="q\\Phi_B = q(\\Phi_m - \\chi)"></div>
                <div class="eq-math math" data-tex="qV_0 = q(\\Phi_m - \\Phi_s)"></div>
              </div>
              <div class="eq-row">
                <div class="eq-math math" data-tex="J = A^* T^2 e^{-q\\Phi_B/kT}\\!\\left(e^{qV/kT} - 1\\right)"></div>
              </div>
            </div>

            <div class="live-metrics">
              <div class="metric-chip"><span class="metric-k">Metal→Semi qΦ_B</span><span class="metric-v" style="color:var(--color-fermi)">${metrics.phiB}</span></div>
              <div class="metric-chip"><span class="metric-k">Semi→Metal q(V₀-V)</span><span class="metric-v" style="color:var(--color-electron)">${metrics.semiB}</span></div>
              <div class="metric-chip"><span class="metric-k">Depletion W</span><span class="metric-v">${metrics.wRatio}</span></div>
            </div>

            <ul class="bullet-list">
              <li class="bullet-item accent-fermi"><strong>Schottky Barrier (Rectifying):</strong> n-type에서 <span class="math" data-tex="\\Phi_m > \\Phi_s"></span>이면 계면 장벽 <span class="term-f">qΦ_B</span>는 고정되고 반도체 측 장벽 <span class="math" data-tex="q(V_0 - V)"></span>만 변해 정류 작용을 한다.</li>
              <li class="bullet-item"><strong>초고속 Majority Device:</strong> 다수 캐리어(전자)의 Thermionic Emission으로 동작해 <strong>소수 캐리어 축적(t_sd)이 없어</strong> PN보다 훨씬 빠르고 Turn-on 전압(≈0.3 V)이 낮다.</li>
              <li class="bullet-item accent-pos"><strong>Ohmic Contact 역할:</strong> 모든 반도체 칩의 전극(Source/Drain/Gate 배선)은 전압 강하와 정류 없이 양방향 선형 전류(<span class="math" data-tex="I=V/R_c"></span>)를 흘려야 한다.</li>
              <li class="bullet-item accent-hole"><strong>실제 공정의 Tunneling Ohmic:</strong> <span class="math" data-tex="\\Phi_m < \\Phi_s"></span> 금속 선택이 어려우므로 접합 직하를 <span class="term-e">n⁺⁺ (&gt;10¹⁹ cm⁻³)</span>로 고도핑해 W를 ~2 nm로 줄여 <strong>Tunneling</strong>으로 Ohmic을 구현한다.</li>
            </ul>
          </div>

          <div class="note-pad"><span class="note-pad-title">Study Notes</span></div>
        </div>
      `;
    },
    tutor: {
      intuition:
        'Schottky 슬라이더를 움직여보면 <strong>금속→반도체 장벽(qΦ_B)은 꿈쩍도 안 하는데, 반도체→금속 장벽(q(V₀-V))만 오르락내리락</strong>합니다. 그래서 한쪽 방향으로만 전자가 넘어가는 정류기가 됩니다!',
      pitfalls: [
        '<strong>"Ohmic Contact을 만들려면 무조건 Φₘ < Φₛ인 금속을 쓰나요?"</strong> → 이론상 그렇지만 실제 Si 표면에서는 Fermi Level Pinning 때문에 거의 항상 장벽이 생깁니다. 그래서 실무에서는 <strong>계면만 n⁺⁺ 또는 p⁺⁺로 초고농도 도핑</strong>해 전자가 장벽을 뚫고(Tunneling) 지나가게 만듭니다.',
        '<strong>p-type에서는 부등호가 반대!</strong> n-type은 Φₘ > Φₛ가 Schottky이지만, p-type은 정공 장벽이 생기는 <strong>Φₘ < Φₛ</strong>가 Schottky, Φₘ > Φₛ가 Ohmic입니다.',
      ],
      qa: [
        {
          q: 'Q1. Schottky Diode가 일반 PN Diode보다 스위칭 속도가 월등히 빠른 이유는?',
          a: 'Schottky는 다수 캐리어(n-type의 전자)만 이동하는 Majority Carrier Device이므로, 전류를 끌 때 빼내야 할 소수 캐리어 축적 전하(Storage Delay Time t_sd)가 거의 없기 때문입니다.',
        },
        {
          q: 'Q2. MOSFET Source/Drain 금속 전극이 Schottky가 되면 어떤 문제가 생길까요?',
          a: '전극 자체에 원치 않는 다이오드 장벽과 전압 강하가 생겨 전류가 제대로 흐르지 못합니다. 그래서 S/D 컨택에는 반드시 저저항 Tunneling Ohmic Contact이 필요합니다.',
        },
      ],
    },
  };
})(window);
