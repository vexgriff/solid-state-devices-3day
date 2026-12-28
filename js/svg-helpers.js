/* ==========================================================================
   Programmatic Inline SVG Helpers & Quantitative Math Plotter
   All strokes, fills, and text reference CSS Custom Properties for theme sync.
   ========================================================================== */

(function (global) {
  'use strict';
  const SSD = (global.SSD = global.SSD || {});

  function attrsToStr(attrs) {
    if (!attrs) return '';
    return Object.entries(attrs)
      .filter(([, v]) => v !== undefined && v !== null)
      .map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`)
      .join(' ');
  }

  function el(tag, attrs, inner = '') {
    const a = attrsToStr(attrs);
    const open = a ? `<${tag} ${a}>` : `<${tag}>`;
    if (inner === null) return open.slice(0, -1) + '/>';
    return `${open}${inner}</${tag}>`;
  }

  function scaleLinear(domain, range) {
    const [d0, d1] = domain;
    const [r0, r1] = range;
    const span = d1 - d0 || 1;
    return (v) => r0 + ((v - d0) / span) * (r1 - r0);
  }

  function scaleLog10(domain, range) {
    const l0 = Math.log10(domain[0]);
    const l1 = Math.log10(domain[1]);
    const [r0, r1] = range;
    const span = l1 - l0 || 1;
    return (v) => {
      const lv = Math.log10(Math.max(v, domain[0]));
      return r0 + ((lv - l0) / span) * (r1 - r0);
    };
  }

  function polylinePath(points) {
    if (!points || !points.length) return '';
    return points
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(2)},${p[1].toFixed(2)}`)
      .join(' ');
  }

  function areaPath(points, baselineY) {
    if (!points || points.length < 2) return '';
    const line = polylinePath(points);
    const first = points[0];
    const last = points[points.length - 1];
    return `${line} L${last[0].toFixed(2)},${baselineY.toFixed(2)} L${first[0].toFixed(2)},${baselineY.toFixed(2)} Z`;
  }

  function sampleCurve(fn, xMin, xMax, steps, mapX, mapY, clampY) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      let y = fn(x);
      if (!Number.isFinite(y)) continue;
      if (clampY) {
        y = Math.max(clampY[0], Math.min(clampY[1], y));
      }
      pts.push([mapX(x), mapY(y)]);
    }
    return pts;
  }

  function standardDefs(prefix = 'g') {
    const marker = (id, color) =>
      `<marker id="${prefix}-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1,1.5 L8.5,5 L1,8.5 z" fill="${color}" />
      </marker>`;

    return `<defs>
      ${marker('arr-axis', 'var(--color-axis)')}
      ${marker('arr-e', 'var(--color-electron)')}
      ${marker('arr-h', 'var(--color-hole)')}
      ${marker('arr-f', 'var(--color-fermi)')}
      ${marker('arr-s', 'var(--color-structure)')}
      ${marker('arr-pos', 'var(--color-positive)')}
      <pattern id="${prefix}-hatch-dep" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="var(--color-depletion-stroke)" stroke-width="1.2" opacity="0.55" />
      </pattern>
      <pattern id="${prefix}-hatch-metal" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-structure)" stroke-width="1.2" opacity="0.32" />
      </pattern>
    </defs>`;
  }

  function doubleArrowV(x, y1, y2, color, prefix = 'g') {
    const mk =
      color === 'var(--color-fermi)'
        ? `${prefix}-arr-f`
        : color === 'var(--color-electron)'
        ? `${prefix}-arr-e`
        : color === 'var(--color-hole)'
        ? `${prefix}-arr-h`
        : color === 'var(--color-positive)'
        ? `${prefix}-arr-pos`
        : `${prefix}-arr-axis`;
    return el('line', {
      x1: x.toFixed(1),
      y1: y1.toFixed(1),
      x2: x.toFixed(1),
      y2: y2.toFixed(1),
      stroke: color,
      'stroke-width': 1.5,
      'marker-start': `url(#${mk})`,
      'marker-end': `url(#${mk})`,
    });
  }

  function doubleArrowH(x1, x2, y, color, prefix = 'g') {
    const mk =
      color === 'var(--color-fermi)'
        ? `${prefix}-arr-f`
        : color === 'var(--color-electron)'
        ? `${prefix}-arr-e`
        : color === 'var(--color-hole)'
        ? `${prefix}-arr-h`
        : `${prefix}-arr-axis`;
    return el('line', {
      x1: x1.toFixed(1),
      y1: y.toFixed(1),
      x2: x2.toFixed(1),
      y2: y.toFixed(1),
      stroke: color,
      'stroke-width': 1.5,
      'marker-start': `url(#${mk})`,
      'marker-end': `url(#${mk})`,
    });
  }

  function text(x, y, content, opts = {}) {
    return el(
      'text',
      Object.assign(
        {
          x: Number(x).toFixed(1),
          y: Number(y).toFixed(1),
          fill: 'var(--color-text)',
          'font-family': 'inherit',
          'font-size': 12,
          'font-weight': 600,
        },
        opts
      ),
      content
    );
  }

  function badge(x, y, label, bgVar, fgVar, opts = {}) {
    const w = opts.w || Math.max(46, label.length * 7.6 + 14);
    const h = opts.h || 20;
    const rx = opts.rx || 5;
    return (
      el('rect', {
        x: (x - w / 2).toFixed(1),
        y: (y - h / 2).toFixed(1),
        width: w.toFixed(1),
        height: h.toFixed(1),
        rx,
        fill: bgVar,
        stroke: fgVar,
        'stroke-width': 1,
        opacity: opts.opacity || 0.96,
      }) +
      text(x, y + 4, label, {
        'text-anchor': 'middle',
        fill: fgVar,
        'font-size': opts.fontSize || 11,
        'font-weight': 700,
      })
    );
  }

  /**
   * Generate smooth parabolic transition profile for Band Bending across [-xp, +xn].
   * Ensures C1 continuity (zero slope at -xp and +xn, continuous slope at x=0)
   * matching Poisson's equation d^2V/dx^2 = -rho/eps strictly!
   * Returns y(x) normalized in [0, 1] where 0 = p-side level (higher energy), 1 = n-side level (lower energy).
   */
  function pnBandFraction(x, xp, xn) {
    if (x <= -xp) return 0;
    if (x >= xn) return 1;
    const W = xp + xn;
    if (x <= 0) {
      // V(x) - V(-xp) = (q Na / 2eps) (x + xp)^2
      // Fraction = (x + xp)^2 / (xp * W)
      return ((x + xp) * (x + xp)) / (xp * W);
    } else {
      // 1 - (xn - x)^2 / (xn * W)
      return 1 - ((xn - x) * (xn - x)) / (xn * W);
    }
  }

  SSD.svg = {
    el,
    scaleLinear,
    scaleLog10,
    polylinePath,
    areaPath,
    sampleCurve,
    standardDefs,
    doubleArrowV,
    doubleArrowH,
    text,
    badge,
    pnBandFraction,
  };
})(window);
