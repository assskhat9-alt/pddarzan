// PDD ARZAN — more road signs (used by the redrawn sign-table pictures, sheet.html; also usable in 3D scenes).
import { registerSigns } from './kit-signs.js';

registerSigns(({ arrow, warn, ring, car, RED, BLUE, YEL, WHITE, BLACK, arrowPoly, headTri, strokePath, dashes, bluePanel }) => {
  const LBLUE = '#1a73c9', GREEN = '#178a3e';
  // blue plate with a thin white inner frame, x0..x1 / y0..y1
  const panel = (g, x0, y0, x1, y1, color = LBLUE, frame = WHITE) => {
    g.fillStyle = color; g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, 22); g.fill();
    g.strokeStyle = frame; g.lineWidth = 8; g.beginPath(); g.roundRect(x0 + 12, y0 + 12, x1 - x0 - 24, y1 - y0 - 24, 14); g.stroke();
  };
  const disc = (g, color = LBLUE) => { g.fillStyle = color; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill(); };
  const text = (g, s, x, y, size, color = WHITE, weight = 800, max) => {
    g.fillStyle = color; g.font = `${weight} ${size}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y, max);
  };
  const head = (g, x, y, ang, s = 46, color = WHITE) => {          // triangular arrow head pointing at angle (0 = up)
    g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = color;
    g.beginPath(); g.moveTo(0, -s * 0.9); g.lineTo(s * 0.62, s * 0.2); g.lineTo(-s * 0.62, s * 0.2); g.closePath(); g.fill(); g.restore();
  };
  const stroke = (g, w, color, fn) => { g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'butt'; g.lineJoin = 'round'; g.beginPath(); fn(); g.stroke(); };
  const slash = (g) => { g.strokeStyle = RED; g.lineWidth = 46; g.beginPath(); g.moveTo(92, 92); g.lineTo(420, 420); g.stroke(); };
  const crossed = (g, x0, y0, x1, y1) => { g.strokeStyle = RED; g.lineWidth = 16; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x1, y0); g.stroke(); };
  // a lane-diagram plate: lanes = 'du|u' style string, one char per lane (d = down, u = up, ' ' = none), '|' solid, ':' dashed
  const lanesPlate = (g, spec, { speeds = [], x0 = 20, x1 = 492, y0 = 120, y1 = 392 } = {}) => {
    panel(g, x0, y0, x1, y1);
    const lanes = spec.replace(/[|:]/g, ''), seps = spec.replace(/[^|:]/g, '');
    const n = lanes.length, w = (x1 - x0 - 40) / n;
    for (let i = 0; i < n; i++) {
      const cx = x0 + 20 + w * (i + 0.5);
      if (lanes[i] === 'u') arrow(g, cx, (y0 + y1) / 2, y1 - y0 - 60, 'up', 12, WHITE, 34);
      if (lanes[i] === 'd') arrow(g, cx, (y0 + y1) / 2, y1 - y0 - 60, 'down', 12, WHITE, 34);
      if (speeds[i]) {
        g.fillStyle = WHITE; g.beginPath(); g.arc(cx, (y0 + y1) / 2 + 10, 30, 0, Math.PI * 2); g.fill();
        g.strokeStyle = RED; g.lineWidth = 7; g.stroke();
        text(g, speeds[i], cx, (y0 + y1) / 2 + 12, 26, BLACK);
      }
      if (i < n - 1) {
        const x = x0 + 20 + w * (i + 1);
        g.fillStyle = WHITE;
        if (seps[i] === ':') for (let y = y0 + 30; y < y1 - 30; y += 44) g.fillRect(x - 4, y, 8, 26);
        else g.fillRect(x - 5, y0 + 26, 10, y1 - y0 - 52);
      }
    }
    return 'rect';
  };
  // white board with a black/white text (town names)
  const board = (g, s, { color = WHITE, ink = BLACK, frame = BLACK, end = false } = {}) => {
    g.fillStyle = color; g.beginPath(); g.roundRect(14, 176, 484, 160, 16); g.fill();
    g.strokeStyle = frame; g.lineWidth = 7; g.beginPath(); g.roundRect(24, 186, 464, 140, 10); g.stroke();
    text(g, s, 256, 258, 66, ink, 900, 430);
    if (end) { g.strokeStyle = RED; g.lineWidth = 16; g.beginPath(); g.moveTo(30, 330); g.lineTo(482, 182); g.stroke(); }
    return 'rect';
  };
  const skyline = (g, end) => {
    g.fillStyle = WHITE; g.beginPath(); g.roundRect(14, 176, 484, 160, 16); g.fill();
    g.strokeStyle = BLACK; g.lineWidth = 7; g.beginPath(); g.roundRect(24, 186, 464, 140, 10); g.stroke();
    g.fillStyle = BLACK; g.beginPath(); g.moveTo(34, 316);
    const hs = [40, 70, 55, 95, 60, 110, 70, 50, 85, 60, 100, 45];
    hs.forEach((h, i) => { const x = 34 + i * 37; g.lineTo(x, 316 - h); g.lineTo(x + 30, 316 - h); });
    g.lineTo(478, 316); g.closePath(); g.fill();
    if (end) { g.strokeStyle = RED; g.lineWidth = 16; g.beginPath(); g.moveTo(30, 330); g.lineTo(482, 182); g.stroke(); }
    return 'rect';
  };
  const roadCurve = (g, path) => { stroke(g, 34, BLACK, path); };
  const hammer = (g, x, y, s = 1) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = BLACK; g.lineWidth = 12;
    for (const a of [-0.8, 0.8]) { g.save(); g.rotate(a); g.beginPath(); g.moveTo(0, -46); g.lineTo(0, 46); g.stroke(); g.fillStyle = BLACK; g.fillRect(-22, -56, 44, 18); g.restore(); }
    g.restore();
  };
  const carSide = (g, x, y, s = 1, color = BLACK) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = color;
    g.beginPath(); g.moveTo(-110, 20); g.lineTo(-110, -10); g.lineTo(-70, -16); g.lineTo(-40, -52); g.lineTo(40, -52); g.lineTo(70, -16); g.lineTo(110, -8); g.lineTo(110, 20); g.closePath(); g.fill();
    g.fillStyle = color === WHITE ? LBLUE : WHITE; g.fillRect(-32, -44, 30, 26); g.fillRect(6, -44, 30, 26);
    g.fillStyle = color; for (const wx of [-62, 62]) { g.beginPath(); g.arc(wx, 22, 22, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = WHITE; for (const wx of [-62, 62]) { g.beginPath(); g.arc(wx, 22, 9, 0, Math.PI * 2); g.fill(); }
    g.restore();
  };
  const truckSide = (g, x, y, s = 1, color = BLACK) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = color;
    g.fillRect(-120, -70, 160, 90); g.beginPath(); g.moveTo(48, 20); g.lineTo(48, -50); g.lineTo(96, -50); g.lineTo(120, -18); g.lineTo(120, 20); g.closePath(); g.fill();
    g.fillStyle = WHITE; g.fillRect(62, -42, 30, 22);
    g.fillStyle = color; for (const wx of [-86, -40, 84]) { g.beginPath(); g.arc(wx, 24, 20, 0, Math.PI * 2); g.fill(); }
    g.restore();
  };
  const busFront = (g, x, y, s = 1, color = WHITE) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = color;
    g.beginPath(); g.roundRect(-48, -60, 96, 120, 12); g.fill();
    g.fillStyle = LBLUE; g.fillRect(-38, -48, 76, 40); g.fillStyle = color; g.fillRect(-48, 60, 20, 16); g.fillRect(28, 60, 20, 16);
    g.restore();
  };

  return {
    // ---------------------------------------------------------------- plates (7.x)
    'pl.car': (g) => { g.fillStyle = WHITE; g.fillRect(40, 166, 432, 180); g.strokeStyle = BLACK; g.lineWidth = 10; g.strokeRect(50, 176, 412, 160); carSide(g, 256, 262, 1.05); return 'rect'; },
    'pl.kerb': (g) => {
      g.fillStyle = WHITE; g.fillRect(40, 166, 432, 180); g.strokeStyle = BLACK; g.lineWidth = 10; g.strokeRect(50, 176, 412, 160);
      g.fillStyle = BLACK; g.fillRect(80, 280, 352, 14); g.fillRect(80, 280, 14, 46); g.fillRect(418, 280, 14, 46); carSide(g, 256, 246, 0.78); return 'rect';
    },
    'pl.tools': (g) => { g.fillStyle = WHITE; g.fillRect(100, 166, 312, 180); g.strokeStyle = BLACK; g.lineWidth = 10; g.strokeRect(110, 176, 292, 160); hammer(g, 256, 256, 1.05); return 'rect'; },
    '7.1.500': (g) => { g.fillStyle = WHITE; g.fillRect(40, 176, 432, 160); g.strokeStyle = BLACK; g.lineWidth = 10; g.strokeRect(50, 186, 412, 140); text(g, '500 м', 256, 260, 104, BLACK); return 'rect'; },
    '7.1.300': (g) => { g.fillStyle = WHITE; g.fillRect(40, 176, 432, 160); g.strokeStyle = BLACK; g.lineWidth = 10; g.strokeRect(50, 186, 412, 140); text(g, '300 м', 256, 260, 104, BLACK); return 'rect'; },
    '7.2.zone1km': (g) => {
      g.fillStyle = WHITE; g.fillRect(40, 176, 432, 160); g.strokeStyle = BLACK; g.lineWidth = 10; g.strokeRect(50, 186, 412, 140);
      arrow(g, 96, 256, 110, 'up', 12, BLACK, 32); arrow(g, 416, 256, 110, 'up', 12, BLACK, 32); text(g, '1 км', 256, 260, 96, BLACK); return 'rect';
    },
    'pl.stop': (g) => { g.fillStyle = BLACK; g.beginPath(); g.roundRect(30, 160, 452, 192, 20); g.fill(); g.strokeStyle = WHITE; g.lineWidth = 8; g.beginPath(); g.roundRect(44, 174, 424, 164, 12); g.stroke(); text(g, 'ТОҚТА', 256, 222, 66, WHITE, 900); text(g, 'СТОП', 256, 294, 66, WHITE, 900); return 'rect'; },
    'pl.vert': (g) => { g.fillStyle = BLACK; g.beginPath(); g.roundRect(196, 60, 120, 392, 18); g.fill(); g.strokeStyle = WHITE; g.lineWidth = 8; g.beginPath(); g.roundRect(208, 72, 96, 368, 12); g.stroke(); arrow(g, 256, 200, 220, 'up', 12, WHITE, 40); arrow(g, 256, 312, 220, 'down', 12, WHITE, 40); return 'rect'; },

    // ---------------------------------------------------------------- warning (1.x)
    '1.13': (g, v = '12%') => { warn(g); g.save(); g.beginPath(); g.moveTo(256, 110); g.lineTo(424, 420); g.lineTo(88, 420); g.closePath(); g.clip(); g.fillStyle = BLACK; g.beginPath(); g.moveTo(40, 282); g.lineTo(470, 436); g.lineTo(40, 436); g.closePath(); g.fill(); g.restore(); g.fillStyle = BLACK; g.font = '800 62px Arial'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.save(); g.translate(226, 318); g.rotate(0.34); g.fillText(v, 0, 0); g.restore(); return 'triangle'; },
    '1.14': (g, v = '12%') => { warn(g); g.save(); g.beginPath(); g.moveTo(256, 110); g.lineTo(424, 420); g.lineTo(88, 420); g.closePath(); g.clip(); g.fillStyle = BLACK; g.beginPath(); g.moveTo(472, 282); g.lineTo(42, 436); g.lineTo(472, 436); g.closePath(); g.fill(); g.restore(); g.fillStyle = BLACK; g.font = '800 62px Arial'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.save(); g.translate(286, 318); g.rotate(-0.34); g.fillText(v, 0, 0); g.restore(); return 'triangle'; },
    '1.8': (g) => { warn(g); g.fillStyle = BLACK; g.beginPath(); g.roundRect(214, 190, 84, 210, 18); g.fill(); [[RED, 230], [YEL, 295], ['#1fb35a', 360]].forEach(([c, y]) => { g.fillStyle = c; g.beginPath(); g.arc(256, y, 26, 0, Math.PI * 2); g.fill(); }); return 'triangle'; },
    '1.33': (g) => { warn(g); g.fillStyle = BLACK; g.beginPath(); g.moveTo(232, 180); g.lineTo(280, 180); g.lineTo(268, 330); g.lineTo(244, 330); g.closePath(); g.fill(); g.beginPath(); g.arc(256, 372, 22, 0, Math.PI * 2); g.fill(); return 'triangle'; },
    '1.7': (g) => {
      warn(g); g.strokeStyle = BLACK; g.lineWidth = 22;
      for (let i = 0; i < 3; i++) { const a0 = -Math.PI / 2 + i * 2 * Math.PI / 3 + 0.3, a1 = a0 + 1.4; g.beginPath(); g.arc(256, 315, 66, a1, a0, true); g.stroke(); const hx = 256 + 66 * Math.cos(a0), hy = 315 + 66 * Math.sin(a0); head(g, hx, hy, a0 - Math.PI, 30, BLACK); }
      return 'triangle';
    },
    '1.12': (g) => { warn(g); roadCurve(g, () => { g.moveTo(230, 410); g.lineTo(230, 350); g.bezierCurveTo(230, 300, 300, 310, 300, 260); g.bezierCurveTo(300, 220, 236, 220, 236, 190); }); head(g, 236, 178, 0, 40, BLACK); return 'triangle'; },
    '1.11.1': (g) => { warn(g); roadCurve(g, () => { g.moveTo(220, 410); g.lineTo(220, 300); g.quadraticCurveTo(220, 225, 300, 220); }); head(g, 318, 220, Math.PI / 2, 40, BLACK); return 'triangle'; },
    '1.11.2r': (g) => { warn(g); roadCurve(g, () => { g.moveTo(292, 410); g.lineTo(292, 300); g.quadraticCurveTo(292, 225, 212, 220); }); head(g, 194, 220, -Math.PI / 2, 40, BLACK); return 'triangle'; },
    '1.20.2': (g) => { warn(g); g.fillStyle = BLACK; g.fillRect(186, 200, 30, 210); g.beginPath(); g.moveTo(296, 410); g.lineTo(326, 410); g.lineTo(326, 300); g.lineTo(276, 250); g.lineTo(276, 200); g.lineTo(246, 200); g.lineTo(246, 262); g.lineTo(296, 312); g.closePath(); g.fill(); return 'triangle'; },
    '1.15': (g) => {
      warn(g); g.fillStyle = BLACK; g.beginPath(); g.roundRect(196, 200, 120, 70, 16); g.fill(); g.fillRect(180, 240, 152, 50);
      g.beginPath(); g.arc(206, 296, 16, 0, Math.PI * 2); g.arc(306, 296, 16, 0, Math.PI * 2); g.fill();
      g.strokeStyle = BLACK; g.lineWidth = 12; for (const x of [210, 300]) { g.beginPath(); g.moveTo(x, 320); g.bezierCurveTo(x - 30, 350, x + 30, 370, x - 10, 400); g.stroke(); }
      return 'triangle';
    },
    '1.18': (g) => {
      warn(g); g.save(); g.translate(230, 300); g.rotate(-0.2); g.fillStyle = BLACK; g.beginPath(); g.roundRect(-70, -40, 120, 60, 14); g.fill(); g.fillRect(-84, -12, 150, 40);
      g.beginPath(); g.arc(-60, 32, 14, 0, Math.PI * 2); g.arc(40, 32, 14, 0, Math.PI * 2); g.fill(); g.restore();
      g.fillStyle = BLACK; for (const [x, y, r] of [[320, 300, 14], [350, 268, 10], [345, 330, 11], [380, 300, 9], [372, 352, 8]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
      return 'triangle';
    },
    '1.8emb': (g) => {
      warn(g); g.fillStyle = BLACK; g.beginPath(); g.moveTo(120, 410); g.lineTo(120, 300); g.lineTo(250, 300); g.lineTo(250, 410); g.closePath(); g.fill();
      g.save(); g.translate(290, 270); g.rotate(0.45); g.beginPath(); g.roundRect(-55, -35, 100, 50, 12); g.fill(); g.fillRect(-66, -10, 122, 32); g.restore();
      g.strokeStyle = BLACK; g.lineWidth = 9; for (const y of [372, 398]) { g.beginPath(); g.moveTo(262, y); for (let x = 262; x < 400; x += 24) g.quadraticCurveTo(x + 12, y - 12, x + 24, y); g.stroke(); }
      return 'triangle';
    },
    '1.9': (g) => {
      warn(g); g.fillStyle = BLACK; g.fillRect(120, 330, 120, 26); g.save(); g.translate(250, 330); g.rotate(-0.75); g.fillRect(0, -26, 170, 26); g.restore();
      g.strokeStyle = BLACK; g.lineWidth = 9; for (const y of [380, 404]) { g.beginPath(); g.moveTo(120, y); for (let x = 120; x < 392; x += 24) g.quadraticCurveTo(x + 12, y - 12, x + 24, y); g.stroke(); }
      return 'triangle';
    },
    '2.3.2': (g) => { warn(g); g.fillStyle = BLACK; g.fillRect(232, 170, 48, 230); g.fillRect(256, 268, 106, 26); return 'triangle'; },
    '2.3.3': (g) => { warn(g); g.fillStyle = BLACK; g.fillRect(232, 170, 48, 230); g.fillRect(150, 268, 106, 26); return 'triangle'; },
    '1.4.1': (g) => { g.fillStyle = WHITE; g.beginPath(); g.roundRect(166, 20, 180, 472, 26); g.fill(); g.strokeStyle = BLACK; g.lineWidth = 10; g.stroke(); g.save(); g.beginPath(); g.roundRect(171, 25, 170, 462, 22); g.clip(); g.fillStyle = RED; g.beginPath(); g.moveTo(160, 290); g.lineTo(350, 180); g.lineTo(350, 240); g.lineTo(160, 350); g.closePath(); g.fill(); g.restore(); return 'rect'; },
    '1.4.2': (g) => { g.fillStyle = WHITE; g.beginPath(); g.roundRect(166, 20, 180, 472, 26); g.fill(); g.strokeStyle = BLACK; g.lineWidth = 10; g.stroke(); g.save(); g.beginPath(); g.roundRect(171, 25, 170, 462, 22); g.clip(); g.fillStyle = RED; for (const o of [-50, 50]) { g.beginPath(); g.moveTo(160, 290 + o); g.lineTo(350, 180 + o); g.lineTo(350, 230 + o); g.lineTo(160, 340 + o); g.closePath(); g.fill(); } g.restore(); return 'rect'; },
    '1.4.3': (g) => { g.fillStyle = WHITE; g.beginPath(); g.roundRect(166, 20, 180, 472, 26); g.fill(); g.strokeStyle = BLACK; g.lineWidth = 10; g.stroke(); g.save(); g.beginPath(); g.roundRect(171, 25, 170, 462, 22); g.clip(); g.fillStyle = RED; for (const o of [-90, 0, 90]) { g.beginPath(); g.moveTo(160, 290 + o); g.lineTo(350, 180 + o); g.lineTo(350, 225 + o); g.lineTo(160, 335 + o); g.closePath(); g.fill(); } g.restore(); return 'rect'; },
    '1.3.2': (g) => {
      const bar = (cx, cy, a, len) => { g.save(); g.translate(cx, cy); g.rotate(a); g.fillStyle = WHITE; g.strokeStyle = RED; g.lineWidth = 14; g.beginPath(); g.roundRect(-len / 2, -30, len, 60, 6); g.fill(); g.stroke(); g.restore(); };
      bar(256, 160, 0.52, 330); bar(256, 160, -0.52, 330);
      bar(256 - 70, 372, -0.52, 168); bar(256 + 70, 372, 0.52, 168);
      return 'rect';
    },

    // ---------------------------------------------------------------- prohibitory (3.x)
    '3.18.2': (g) => { ring(g); stroke(g, 46, BLACK, () => { g.moveTo(312, 400); g.lineTo(312, 260); g.quadraticCurveTo(312, 200, 242, 200); g.lineTo(200, 200); }); g.fillStyle = BLACK; g.beginPath(); g.moveTo(112, 200); g.lineTo(202, 140); g.lineTo(202, 260); g.closePath(); g.fill(); slash(g); return 'circle'; },
    '3.17.1': (g) => { ring(g); text(g, 'CUSTOMS', 256, 222, 62, BLACK, 900, 300); g.fillStyle = BLACK; g.fillRect(130, 252, 252, 8); text(g, 'КЕДЕН', 256, 300, 66, BLACK, 900, 300); return 'circle'; },
    '3.17.3': (g) => { ring(g); text(g, 'STOP', 256, 222, 86, BLACK, 900, 300); g.fillStyle = BLACK; g.fillRect(130, 262, 252, 8); text(g, 'БАҚЫЛАУ', 256, 312, 54, BLACK, 900, 300); return 'circle'; },
    '3.4.8t': (g) => { ring(g); truckSide(g, 256, 270, 1.15); text(g, '8 т', 230, 228, 52, WHITE, 900); return 'circle'; },

    // ---------------------------------------------------------------- mandatory (4.x)
    '4.2.1': (g) => { disc(g); g.save(); g.translate(256, 256); g.rotate(-Math.PI / 4); arrow(g, 0, 0, 340, 'down', 46, WHITE, 100); g.restore(); return 'circle'; },
    '4.2.2': (g) => { disc(g); g.save(); g.translate(256, 256); g.rotate(Math.PI / 4); arrow(g, 0, 0, 340, 'down', 46, WHITE, 100); g.restore(); return 'circle'; },
    '4.1.5w': (g) => { disc(g); arrow(g, 290, 270, 330, 'up', 44, WHITE, 90); stroke(g, 44, WHITE, () => { g.moveTo(290, 340); g.quadraticCurveTo(290, 250, 190, 250); }); head(g, 110, 250, -Math.PI / 2, 60); return 'circle'; },

    // ---------------------------------------------------------------- information / special (5.x, 6.x)
    '6.2': (g, v = '50') => { panel(g, 8, 8, 504, 504); text(g, v, 256, 268, 230); return 'square'; },
    '6.3.1': (g) => { panel(g, 8, 8, 504, 504); stroke(g, 40, WHITE, () => { g.moveTo(320, 420); g.lineTo(320, 200); g.arc(256, 200, 64, 0, Math.PI, true); g.lineTo(192, 300); }); head(g, 192, 330, Math.PI, 70); return 'square'; },
    '6.3.2': (g) => {
      bluePanel(g);
      strokePath(g, 40, WHITE, () => { g.moveTo(352, 470); g.lineTo(352, 200); g.bezierCurveTo(352, 110, 280, 88, 196, 108); });
      headTri(g, 280, 88, 196, 108, 86, 54, WHITE);
      strokePath(g, 34, WHITE, () => { g.moveTo(352, 330); g.bezierCurveTo(336, 240, 210, 230, 186, 360); });
      headTri(g, 210, 230, 186, 360, 80, 50, WHITE);
      text(g, '15 м', 130, 232, 54);
      return 'square';
    },
    'twoway': (g) => { panel(g, 8, 70, 504, 442); arrow(g, 160, 256, 220, 'left', 24, WHITE, 64); arrow(g, 352, 256, 220, 'right', 24, WHITE, 64); return 'rect'; },
    'rev': (g) => { panel(g, 8, 8, 504, 504); arrow(g, 256, 170, 240, 'up', 34, WHITE, 90); arrow(g, 256, 342, 240, 'down', 34, WHITE, 90); return 'square'; },
    '5.14': (g) => { panel(g, 8, 8, 504, 504); arrow(g, 256, 140, 200, 'up', 34, WHITE, 80); busFront(g, 256, 340, 1.1); return 'square'; },
    '5.14.two': (g) => { panel(g, 8, 8, 504, 504); g.fillStyle = WHITE; g.fillRect(250, 40, 12, 432); busFront(g, 140, 190, 0.85); arrow(g, 140, 370, 140, 'down', 20, WHITE, 56); arrow(g, 380, 256, 380, 'up', 26, WHITE, 76); return 'square'; },
    '5.14.dn': (g) => { panel(g, 8, 8, 504, 504); g.fillStyle = WHITE; g.fillRect(250, 40, 12, 432); busFront(g, 140, 150, 0.8); arrow(g, 140, 340, 200, 'down', 20, WHITE, 56); arrow(g, 380, 256, 380, 'up', 26, WHITE, 76); return 'square'; },
    'lanes': (g, spec = 'd|u:u') => lanesPlate(g, spec),
    'lanes.speed': (g) => lanesPlate(g, 'u:u:u', { speeds: ['100', '80', '60'] }),
    'lanes.exit': (g) => {
      panel(g, 106, 8, 406, 504);
      arrow(g, 170, 256, 400, 'up', 16, WHITE, 40); arrow(g, 240, 256, 400, 'up', 16, WHITE, 40);
      stroke(g, 16, WHITE, () => { g.moveTo(320, 460); g.lineTo(320, 260); g.quadraticCurveTo(320, 180, 350, 120); }); head(g, 356, 92, 0.35, 36);
      for (const [x, v] of [[170, '80'], [240, '50']]) { g.fillStyle = WHITE; g.beginPath(); g.arc(x, 300, 32, 0, Math.PI * 2); g.fill(); g.strokeStyle = RED; g.lineWidth = 7; g.stroke(); text(g, v, x, 302, 28, BLACK); }
      return 'rect';
    },
    'lane.addL': (g) => {             // left lane bends up-right into the right one (lane ends on the left), right lane straight
      bluePanel(g);
      strokePath(g, 40, WHITE, () => { g.moveTo(156, 504); g.lineTo(156, 250); g.quadraticCurveTo(156, 170, 212, 130); });
      headTri(g, 156, 170, 212, 130, 86, 50, WHITE);
      arrowPoly(g, 346, 70, 504, 20, 50, 92, WHITE);
      dashes(g, 250, 290, 490, WHITE);
      return 'square';
    },
    'lane.exitR': (g) => {            // lane bends off to the upper right, dashed lane lines in the lower part on both sides
      bluePanel(g);
      strokePath(g, 40, WHITE, () => { g.moveTo(236, 504); g.lineTo(236, 330); g.lineTo(380, 150); });
      headTri(g, 236, 330, 380, 150, 90, 54, WHITE);
      dashes(g, 120, 290, 490, WHITE); dashes(g, 392, 290, 490, WHITE);
      return 'square';
    },
    'lane.endR': (g) => { panel(g, 8, 8, 504, 504); arrow(g, 170, 256, 400, 'up', 30, WHITE, 80); stroke(g, 30, WHITE, () => { g.moveTo(330, 470); g.lineTo(330, 250); g.quadraticCurveTo(330, 160, 400, 120); }); head(g, 412, 108, 0.95, 60); g.fillStyle = WHITE; for (let y = 60; y < 470; y += 70) g.fillRect(250, y, 10, 40); return 'square'; },
    'lane.endL': (g) => { panel(g, 8, 8, 504, 504); arrow(g, 360, 256, 400, 'up', 30, WHITE, 80); stroke(g, 30, WHITE, () => { g.moveTo(190, 470); g.lineTo(190, 250); g.quadraticCurveTo(190, 160, 120, 120); }); head(g, 108, 108, -0.95, 60); g.fillStyle = WHITE; for (let y = 60; y < 470; y += 70) g.fillRect(270, y, 10, 40); return 'square'; },
    'lane.uturn': (g) => {            // left lane straight; from it a loop goes right, up and back left (U-turn lane)
      bluePanel(g);
      arrowPoly(g, 140, 62, 504, 18, 46, 84, WHITE);
      strokePath(g, 34, WHITE, () => { g.moveTo(140, 300); g.lineTo(366, 300); g.quadraticCurveTo(396, 300, 396, 270); g.lineTo(396, 190); g.quadraticCurveTo(396, 160, 366, 160); g.lineTo(250, 160); });
      headTri(g, 366, 160, 250, 160, 78, 46, WHITE);
      dashes(g, 84, 320, 490, WHITE); dashes(g, 396, 330, 490, WHITE);
      return 'square';
    },
    'lane.right': (g) => { panel(g, 8, 8, 504, 504); g.fillStyle = WHITE; for (let y = 160; y < 480; y += 70) { g.fillRect(120, y, 10, 40); g.fillRect(380, y, 10, 40); } stroke(g, 30, WHITE, () => { g.moveTo(256, 470); g.lineTo(256, 170); g.quadraticCurveTo(256, 110, 316, 110); g.lineTo(380, 110); }); head(g, 410, 110, Math.PI / 2, 60); return 'square'; },
    '5.34.r': (g) => {
      g.fillStyle = WHITE; g.beginPath(); g.roundRect(96, 4, 320, 504, 18); g.fill();
      g.fillStyle = '#f6d20a'; g.beginPath(); g.roundRect(104, 12, 304, 488, 14); g.fill();
      g.fillStyle = BLACK; g.fillRect(240, 12, 28, 160); g.fillRect(240, 330, 28, 170);
      strokePath(g, 16, BLACK, () => { g.moveTo(340, 504); g.lineTo(340, 336); g.lineTo(262, 226); }); headTri(g, 340, 336, 262, 226, 54, 28, BLACK);
      
      g.fillStyle = WHITE; g.beginPath(); g.arc(340, 92, 44, 0, Math.PI * 2); g.fill(); g.strokeStyle = RED; g.lineWidth = 13; g.stroke();
      return 'rect';
    },
    '5.19.l': (g) => {
      bluePanel(g);
      g.fillStyle = WHITE; g.fillRect(292, 60, 72, 392); g.fillRect(140, 220, 160, 64);
      g.fillStyle = RED; g.fillRect(84, 200, 64, 104);
      return 'square';
    },
    '5.34.r2': (g) => {
      g.fillStyle = WHITE; g.beginPath(); g.roundRect(96, 4, 320, 504, 18); g.fill();
      g.fillStyle = '#f6d20a'; g.beginPath(); g.roundRect(104, 12, 304, 488, 14); g.fill();
      g.fillStyle = BLACK; g.fillRect(240, 12, 28, 160); g.fillRect(240, 330, 28, 170);
      strokePath(g, 16, BLACK, () => { g.moveTo(340, 504); g.lineTo(340, 336); g.lineTo(262, 226); }); headTri(g, 340, 336, 262, 226, 54, 28, BLACK);
      arrowPoly(g, 166, 410, 26, 8, 26, 58, BLACK);
      g.fillStyle = WHITE; g.beginPath(); g.arc(340, 92, 44, 0, Math.PI * 2); g.fill(); g.strokeStyle = RED; g.lineWidth = 13; g.stroke();
      return 'rect';
    },
    '5.34.noentry': (g) => {
      g.fillStyle = WHITE; g.beginPath(); g.roundRect(96, 4, 320, 504, 18); g.fill();
      g.fillStyle = '#f6d20a'; g.beginPath(); g.roundRect(104, 12, 304, 488, 14); g.fill();
      g.fillStyle = BLACK; g.fillRect(240, 12, 28, 160); g.fillRect(240, 330, 28, 170);
      strokePath(g, 16, BLACK, () => { g.moveTo(168, 504); g.lineTo(168, 336); g.lineTo(246, 226); }); headTri(g, 168, 336, 246, 226, 54, 28, BLACK);
      
      g.fillStyle = RED; g.beginPath(); g.arc(172, 92, 46, 0, Math.PI * 2); g.fill(); g.fillStyle = WHITE; g.fillRect(142, 84, 60, 16);
      return 'rect';
    },
    'emerg': (g) => { panel(g, 8, 8, 504, 504); stroke(g, 40, WHITE, () => { g.moveTo(240, 480); g.lineTo(240, 330); g.quadraticCurveTo(240, 230, 130, 120); }); stroke(g, 40, WHITE, () => { g.moveTo(240, 330); g.quadraticCurveTo(250, 250, 300, 220); }); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { g.fillStyle = (i + j) % 2 ? WHITE : RED; g.fillRect(320 + j * 30, 70 + i * 30, 30, 30); } g.fillStyle = WHITE; g.fillRect(300, 70, 12, 200); return 'square'; },
    'svc.repair': (g) => {
      panel(g, 106, 8, 406, 504); g.fillStyle = WHITE; g.fillRect(136, 50, 240, 300);
      g.fillStyle = BLACK;
      g.beginPath(); g.roundRect(234, 150, 40, 170, 20); g.fill();                    // handle
      g.fillRect(226, 120, 56, 50);                                                   // head
      g.fillRect(226, 98, 100, 26); g.fillRect(266, 146, 60, 24);                     // jaws to the right
      g.fillRect(196, 98, 40, 22);                                                    // back of the head
      text(g, '100 м', 222, 420, 56); arrow(g, 352, 420, 70, 'right', 12, WHITE, 30);
      return 'rect';
    },
    '7.fuel': (g) => { panel(g, 106, 8, 406, 504); g.fillStyle = WHITE; g.fillRect(136, 50, 240, 300); g.fillStyle = BLACK; g.fillRect(190, 110, 100, 200); g.fillStyle = WHITE; g.fillRect(206, 130, 68, 50); stroke(g, 12, BLACK, () => { g.moveTo(290, 150); g.lineTo(330, 170); g.lineTo(330, 280); g.lineTo(300, 290); }); text(g, '800 м', 256, 420, 60); return 'rect'; },
    '7.aid': (g) => { panel(g, 106, 8, 406, 504); g.fillStyle = WHITE; g.fillRect(136, 50, 240, 300); g.fillStyle = RED; g.fillRect(226, 110, 60, 180); g.fillRect(166, 170, 180, 60); return 'rect'; },
    '7.taxi': (g) => { panel(g, 106, 8, 406, 504); g.fillStyle = WHITE; g.fillRect(136, 50, 240, 300); text(g, 'TAXI', 256, 110, 54, BLACK, 900); g.fillStyle = BLACK; g.beginPath(); g.roundRect(176, 190, 160, 70, 14); g.fill(); g.fillRect(160, 230, 192, 60); g.fillStyle = WHITE; g.fillRect(196, 202, 50, 40); g.fillRect(266, 202, 50, 40); g.fillStyle = BLACK; g.beginPath(); g.arc(196, 296, 20, 0, Math.PI * 2); g.arc(316, 296, 20, 0, Math.PI * 2); g.fill(); return 'rect'; },
    '7.phone': (g) => {
      panel(g, 106, 8, 406, 504); g.fillStyle = BLACK; g.fillRect(136, 50, 240, 300);
      g.fillStyle = WHITE; g.strokeStyle = WHITE; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(240, 92); g.lineTo(330, 110); g.lineTo(300, 140); g.lineTo(236, 128); g.closePath(); g.fill();   // cap
      g.fillRect(238, 128, 22, 10);
      g.lineWidth = 10; g.beginPath(); g.moveTo(296, 148); g.lineTo(276, 150); g.lineTo(246, 236); g.lineTo(226, 248); g.stroke();   // body outline
      g.beginPath(); g.moveTo(296, 150); g.lineTo(256, 250); g.stroke();
      g.lineWidth = 14; g.beginPath(); g.moveTo(268, 176); g.lineTo(200, 180); g.lineTo(168, 166); g.stroke();                 // arm
      g.fillRect(162, 110, 18, 70);                                                                                         // baton
      g.lineWidth = 8; g.strokeRect(226, 252, 96, 30); g.strokeRect(186, 282, 150, 26);                                    // desk
      return 'rect';
    },
    '7.customs': (g) => { panel(g, 106, 8, 406, 504); g.fillStyle = WHITE; g.fillRect(136, 50, 240, 300); truckSide(g, 256, 150, 0.8); carSide(g, 256, 270, 0.85); return 'rect'; },
    'road.num': (g, s = '1205') => { panel(g, 30, 156, 482, 356); text(g, s, 256, 262, 112, WHITE, 800, 400); return 'rect'; },
    'road.green': (g, s = 'E147') => { panel(g, 30, 156, 482, 356, GREEN); text(g, s, 256, 262, 112, WHITE, 800, 400); return 'rect'; },
    'town.sil': (g) => skyline(g, false),
    'town.sil.end': (g) => skyline(g, true),
    'town.blue': (g, s = 'ТАЛҒАР') => { g.fillStyle = LBLUE; g.beginPath(); g.roundRect(60, 186, 392, 140, 14); g.fill(); text(g, s, 256, 226, 50, WHITE, 900, 340); text(g, s, 256, 290, 50, WHITE, 900, 340); return 'rect'; },
    'town.blue.end': (g, s = 'ТАЛҒАР') => { g.fillStyle = LBLUE; g.beginPath(); g.roundRect(60, 186, 392, 140, 14); g.fill(); text(g, s, 256, 226, 50, WHITE, 900, 340); text(g, s, 256, 290, 50, WHITE, 900, 340); crossed(g, 70, 196, 442, 316); return 'rect'; },
    'town.white2': (g, s = 'МЕРКІ|МЕРКЕ') => { const [a, b] = s.split('|'); g.fillStyle = WHITE; g.beginPath(); g.roundRect(14, 176, 484, 160, 16); g.fill(); g.strokeStyle = BLACK; g.lineWidth = 7; g.beginPath(); g.roundRect(24, 186, 464, 140, 10); g.stroke(); text(g, a, 256, 228, 56, BLACK, 900, 420); text(g, b, 256, 290, 56, BLACK, 900, 420); return 'rect'; },
    'town.white2.end': (g, s = 'МЕРКІ|МЕРКЕ') => { const [a, b] = s.split('|'); g.fillStyle = WHITE; g.beginPath(); g.roundRect(14, 176, 484, 160, 16); g.fill(); g.strokeStyle = BLACK; g.lineWidth = 7; g.beginPath(); g.roundRect(24, 186, 464, 140, 10); g.stroke(); text(g, a, 256, 228, 56, BLACK, 900, 420); text(g, b, 256, 290, 56, BLACK, 900, 420); crossed(g, 30, 186, 482, 326); return 'rect'; },
    'blue.car': (g) => { disc(g); carSide(g, 256, 270, 1.35, WHITE); return 'circle'; },

    // ---------------------------------------------------------------- markings: islands with chevrons (1.16.x), grey asphalt tile
    'mk.1': (g) => { g.fillStyle = '#5a5d61'; g.fillRect(8, 126, 496, 260); g.strokeStyle = WHITE; g.lineWidth = 10; g.beginPath(); g.moveTo(40, 256); g.lineTo(480, 150); g.moveTo(40, 256); g.lineTo(480, 362); g.stroke(); for (let x = 140; x < 470; x += 70) { const dy = (x - 40) * 0.24; g.beginPath(); g.moveTo(x, 256 - dy); g.lineTo(x + 60, 256 + (x + 60 - 40) * 0.24); g.stroke(); } return 'rect'; },
    'mk.2': (g) => { g.fillStyle = '#5a5d61'; g.fillRect(8, 126, 496, 260); g.strokeStyle = WHITE; g.lineWidth = 10; g.beginPath(); g.moveTo(40, 256); g.lineTo(480, 150); g.moveTo(40, 256); g.lineTo(480, 362); g.stroke(); for (let x = 150; x < 470; x += 80) { const dy = (x + 40 - 40) * 0.24; g.beginPath(); g.moveTo(x, 256 - dy); g.lineTo(x + 50, 256); g.lineTo(x, 256 + dy); g.stroke(); } return 'rect'; },
    'mk.3': (g) => { g.fillStyle = '#5a5d61'; g.fillRect(8, 126, 496, 260); g.strokeStyle = WHITE; g.lineWidth = 10; g.beginPath(); g.moveTo(480, 256); g.lineTo(40, 150); g.moveTo(480, 256); g.lineTo(40, 362); g.stroke(); for (let x = 90; x < 400; x += 80) { const dy = (480 - x - 40) * 0.24; g.beginPath(); g.moveTo(x + 50, 256 - dy); g.lineTo(x, 256); g.lineTo(x + 50, 256 + dy); g.stroke(); } return 'rect'; }
  };
});
