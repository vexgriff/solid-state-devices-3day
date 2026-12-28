/* ==========================================================================
   Returning-Student Cheat Sheet: Constants, Si Parameters & Core Formulas
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});

  SSD.buildCheatSheetHTML = function () {
    return `
      <div class="cs-section">
        <h3>1. 기본 물리 상수 (300 K 기준)</h3>
        <table class="cs-table">
          <tr><td class="cs-sym">기본 전하량 <span class="math" data-tex="q"></span></td><td class="cs-val">1.602 × 10⁻¹⁹ C</td></tr>
          <tr><td class="cs-sym">열전압 <span class="math" data-tex="kT/q"></span></td><td class="cs-val">0.0259 V (≈ 26 mV)</td></tr>
          <tr><td class="cs-sym">진공 유전율 <span class="math" data-tex="\\varepsilon_0"></span></td><td class="cs-val">8.854 × 10⁻¹⁴ F/cm</td></tr>
          <tr><td class="cs-sym">볼츠만 상수 <span class="math" data-tex="k"></span></td><td class="cs-val">8.617 × 10⁻⁵ eV/K</td></tr>
          <tr><td class="cs-sym">10배 변화 전압 <span class="math" data-tex="2.303\\,kT/q"></span></td><td class="cs-val">≈ 60 mV / decade</td></tr>
        </table>
      </div>

      <div class="cs-section">
        <h3>2. Silicon (Si, 300 K) 대표 물성</h3>
        <table class="cs-table">
          <tr><td class="cs-sym">Bandgap <span class="math" data-tex="E_g"></span></td><td class="cs-val">1.12 eV (Indirect)</td></tr>
          <tr><td class="cs-sym">Intrinsic 농도 <span class="math" data-tex="n_i"></span></td><td class="cs-val">1.5 × 10¹⁰ cm⁻³</td></tr>
          <tr><td class="cs-sym">상대 유전율 <span class="math" data-tex="\\varepsilon_r"></span></td><td class="cs-val">11.8 (SiO₂: 3.9)</td></tr>
          <tr><td class="cs-sym">Electron Affinity <span class="math" data-tex="q\\chi"></span></td><td class="cs-val">4.05 eV</td></tr>
          <tr><td class="cs-sym">유효 상태밀도 <span class="math" data-tex="N_c, N_v"></span></td><td class="cs-val">2.8×10¹⁹, 1.04×10¹⁹ cm⁻³</td></tr>
        </table>
      </div>

      <div class="cs-section">
        <h3>3. Ch. 3–4 필수 선수 공식</h3>
        <table class="cs-table">
          <tr><td class="cs-sym">Mass-Action Law</td><td class="cs-val"><span class="math" data-tex="n_0 p_0 = n_i^2"></span></td></tr>
          <tr><td class="cs-sym">Boltzmann 근사</td><td class="cs-val"><span class="math" data-tex="n_0 = n_i e^{(E_F - E_i)/kT}"></span></td></tr>
          <tr><td class="cs-sym">Einstein Relation</td><td class="cs-val"><span class="math" data-tex="D / \\mu = kT / q"></span></td></tr>
          <tr><td class="cs-sym">Diffusion Length</td><td class="cs-val"><span class="math" data-tex="L_p = \\sqrt{D_p \\tau_p}"></span></td></tr>
        </table>
      </div>

      <div class="cs-section">
        <h3>4. Energy Band Diagram 읽는 법 (필수 직관)</h3>
        <table class="cs-table">
          <tr><td class="cs-sym">세로축 방향</td><td class="cs-val">전자 에너지(↑) / 정공 에너지(↓)</td></tr>
          <tr><td class="cs-sym">전자 이동 경향</td><td class="cs-val">공처럼 아래로 굴러감 (↓)</td></tr>
          <tr><td class="cs-sym">정공(Hole) 이동</td><td class="cs-val">물속 거품처럼 위로 떠오름 (↑)</td></tr>
          <tr><td class="cs-sym">전압과 밴드</td><td class="cs-val">+V 인가 → 밴드 아래로 이동</td></tr>
          <tr><td class="cs-sym">열평형 조건</td><td class="cs-val">Fermi Level E_F 항상 수평</td></tr>
        </table>
      </div>
    `;
  };
})(window);
