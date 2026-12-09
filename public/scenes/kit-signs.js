// PDD ARZAN — road signs drawn on canvas (Kazakhstan / GOST style).
// makeSign(code, opts) → Group with pole + plate(s). Codes used so far are listed in DRAW.
import * as THREE from 'three';
import { mat } from './kit.js';

const RED = '#d4202a', BLUE = '#1f5fbf', YEL = '#f6c400', WHITE = '#ffffff', BLACK = '#111111';

function arrow(g, x, y, len, dir, w = 22, color = BLACK, head = 46) {
  // dir: 'up' | 'down' | 'left' | 'right'
  g.save();
  g.translate(x, y);
  g.rotate({ up: 0, right: Math.PI / 2, down: Math.PI, left: -Math.PI / 2 }[dir]);
  g.fillStyle = color;
  g.fillRect(-w / 2, -len / 2 + head * 0.8, w, len - head * 0.8);
  g.beginPath();
  g.moveTo(0, -len / 2); g.lineTo(head * 0.62, -len / 2 + head); g.lineTo(-head * 0.62, -len / 2 + head);
  g.closePath(); g.fill();
  g.restore();
}

// 7.13 "main road direction" plate: thin lines = the whole junction, thick = the main road through it.
// arms: 'up' | 'down' | 'left' | 'right' (down = our approach). Lines are bold so the plate reads from afar.
function plate713(g, a, b) {
  g.fillStyle = WHITE; g.fillRect(8, 100, 496, 312);
  g.strokeStyle = BLACK; g.lineWidth = 10; g.strokeRect(15, 107, 482, 298);
  const cx = 256, cy = 256, thin = 24, thick = 58, T = 116, L = 198;
  g.fillStyle = BLACK;
  g.fillRect(cx - thin / 2, cy - T, thin, 2 * T);    // thin cross: the junction
  g.fillRect(cx - L, cy - thin / 2, 2 * L, thin);
  const arm = (d) => {
    if (d === 'down') g.fillRect(cx - thick / 2, cy - thick / 2, thick, T + thick / 2);
    if (d === 'up') g.fillRect(cx - thick / 2, cy - T, thick, T + thick / 2);
    if (d === 'left') g.fillRect(cx - L, cy - thick / 2, L + thick / 2, thick);
    if (d === 'right') g.fillRect(cx - thick / 2, cy - thick / 2, L + thick / 2, thick);
  };
  arm(a); arm(b);
  return 'rect';
}

// arrow polygon: tip at (x, tipY), tail at tailY; shaft half-width sh, head half-width hw, head length hl
function arrowPoly(g, x, tipY, tailY, sh, hw, hl, color) {
  const d = tailY > tipY ? 1 : -1;
  g.fillStyle = color; g.beginPath();
  g.moveTo(x, tipY);
  g.lineTo(x + hw, tipY + d * hl); g.lineTo(x + sh, tipY + d * hl);
  g.lineTo(x + sh, tailY); g.lineTo(x - sh, tailY);
  g.lineTo(x - sh, tipY + d * hl); g.lineTo(x - hw, tipY + d * hl);
  g.closePath(); g.fill();
}

// curved arrow: stroke a path, then a triangular head at (x, y) pointing at angle ang (0 = up, clockwise)
function headTri(g, px, py, ex, ey, len, halfW, color) {   // head on a line that arrives at (ex, ey) from (px, py)
  const L = Math.hypot(ex - px, ey - py) || 1, dx = (ex - px) / L, dy = (ey - py) / L;
  g.fillStyle = color; g.beginPath();
  g.moveTo(ex + dx * len, ey + dy * len);
  g.lineTo(ex - dy * halfW, ey + dx * halfW); g.lineTo(ex + dy * halfW, ey - dx * halfW);
  g.closePath(); g.fill();
}
function strokePath(g, w, color, fn) {
  g.save(); g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'butt'; g.lineJoin = 'round'; g.beginPath(); fn(); g.stroke(); g.restore();
}
function dashes(g, x, y0, y1, color, w = 12, dash = 34, gap = 26) {
  g.fillStyle = color; for (let y = y1 - dash; y >= y0; y -= dash + gap) g.fillRect(x - w / 2, y, w, dash);
}
function bluePanel(g, x0 = 8, y0 = 8, x1 = 504, y1 = 504) {
  g.fillStyle = WHITE; g.beginPath(); g.roundRect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8, 22); g.fill();
  g.fillStyle = BLUE; g.beginPath(); g.roundRect(x0 + 6, y0 + 6, x1 - x0 - 12, y1 - y0 - 12, 16); g.fill();
}

// drawing functions on a 512×512 canvas; return shape: 'circle' | 'diamond' | 'triangle' | 'square' | 'rect' | 'invtriangle'
const DRAW = {
  // 2.1 Main road
  '2.1': (g) => {
    g.fillStyle = WHITE; g.beginPath(); g.moveTo(256, 8); g.lineTo(504, 256); g.lineTo(256, 504); g.lineTo(8, 256); g.closePath(); g.fill();
    g.strokeStyle = '#333'; g.lineWidth = 6; g.stroke();
    g.fillStyle = YEL; g.beginPath(); g.moveTo(256, 70); g.lineTo(442, 256); g.lineTo(256, 442); g.lineTo(70, 256); g.closePath(); g.fill();
    return 'diamond';
  },
  // 2.4 Give way
  '2.4': (g) => {
    g.fillStyle = RED; g.beginPath(); g.moveTo(20, 40); g.lineTo(492, 40); g.lineTo(256, 470); g.closePath(); g.fill();
    g.fillStyle = WHITE; g.beginPath(); g.moveTo(92, 80); g.lineTo(420, 80); g.lineTo(256, 380); g.closePath(); g.fill();
    return 'invtriangle';
  },
  // 2.5 Stop
  '2.5': (g) => {
    g.fillStyle = RED; g.beginPath();
    for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(256 + 246 * Math.cos(a), 256 + 246 * Math.sin(a)); }
    g.closePath(); g.fill();
    g.fillStyle = WHITE; g.font = '800 150px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', 256, 262);
    return 'circle';
  },
  // 2.6 Priority of oncoming traffic (red arrow up, black arrow down, red ring)
  '2.6': (g) => {
    ring(g);
    g.save(); g.beginPath(); g.arc(256, 256, 186, 0, Math.PI * 2); g.clip();
    arrowPoly(g, 214, 330, 40, 21, 50, 84, BLACK);
    arrowPoly(g, 298, 244, 470, 13, 39, 68, RED);
    g.restore();
    return 'circle';
  },
  // 2.7 Priority over oncoming traffic (blue square, white arrow up, red arrow down)
  '2.7': (g) => {
    g.fillStyle = WHITE; g.beginPath(); g.roundRect(4, 4, 504, 504, 22); g.fill();
    g.fillStyle = BLUE; g.beginPath(); g.roundRect(14, 14, 484, 484, 16); g.fill();
    g.save(); g.beginPath(); g.roundRect(14, 14, 484, 484, 16); g.clip();
    arrowPoly(g, 212, 226, 0, 15, 42, 72, RED);
    arrowPoly(g, 284, 168, 512, 31, 68, 112, WHITE);
    g.restore();
    return 'square';
  },
  // 1.23 Children (warning)
  '5.38': (g) => {                        // Residential zone: car + block of flats on top, adult + child with a ball below
    g.fillStyle = BLUE; g.fillRect(70, 8, 372, 496);
    g.fillStyle = WHITE; g.fillRect(82, 20, 348, 472);
    g.fillStyle = BLUE; g.fillRect(94, 32, 324, 448);
    g.fillStyle = WHITE;
    // car (top left)
    g.beginPath(); g.moveTo(112, 170); g.lineTo(112, 140); g.lineTo(134, 136); g.lineTo(152, 104); g.lineTo(212, 104);
    g.lineTo(232, 136); g.lineTo(250, 140); g.lineTo(250, 170); g.closePath(); g.fill();
    g.fillStyle = BLUE; g.fillRect(158, 112, 22, 22); g.fillRect(186, 112, 22, 22);
    g.beginPath(); g.arc(140, 172, 14, 0, Math.PI * 2); g.arc(222, 172, 14, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.beginPath(); g.arc(140, 172, 9, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(222, 172, 9, 0, Math.PI * 2); g.fill();
    // block of flats (top right): white tower with a grid of blue windows
    g.fillStyle = WHITE; g.fillRect(286, 52, 110, 152);
    g.fillStyle = BLUE;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) g.fillRect(298 + c * 34, 62 + r * 28, 20, 18);
    g.fillStyle = WHITE;
    // ground line
    g.fillRect(104, 214, 304, 8);
    // walking adult (bottom left)
    g.beginPath(); g.arc(172, 262, 20, 0, Math.PI * 2); g.fill();
    g.lineCap = 'round'; g.strokeStyle = WHITE;
    const limb = (w, pts) => { g.lineWidth = w; g.beginPath(); g.moveTo(pts[0], pts[1]); for (let n = 2; n < pts.length; n += 2) g.lineTo(pts[n], pts[n + 1]); g.stroke(); };
    limb(30, [168, 292, 160, 372]);                  // body
    limb(16, [166, 302, 134, 344, 128, 372]);        // back arm
    limb(16, [170, 302, 200, 338, 214, 360]);        // front arm
    limb(20, [160, 370, 130, 420, 116, 456]);        // back leg
    limb(20, [162, 370, 190, 414, 206, 456]);        // front leg
    // child kicking a ball (bottom right)
    g.beginPath(); g.arc(330, 300, 16, 0, Math.PI * 2); g.fill();
    limb(24, [326, 324, 318, 384]);
    limb(12, [322, 332, 296, 360]);
    limb(12, [326, 332, 354, 352]);
    limb(15, [316, 382, 298, 424, 292, 456]);
    limb(15, [320, 382, 348, 410, 372, 412]);
    g.beginPath(); g.arc(392, 440, 16, 0, Math.PI * 2); g.fill();   // ball
    return 'rect';
  },
  // 5.8.1 Lane directions (3 lanes: left-turn+U, straight, straight)
  '5.8.1': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 108, 496, 296);
    g.strokeStyle = WHITE; g.lineWidth = 6; g.strokeRect(20, 120, 472, 272);
    g.fillStyle = WHITE;
    // lane 1: U-turn + left
    g.fillRect(118, 230, 22, 140);
    g.lineWidth = 22; g.strokeStyle = WHITE;
    g.beginPath(); g.arc(98, 230, 31, 0, Math.PI, true); g.stroke();
    arrow(g, 67, 262, 70, 'down', 22, WHITE, 40);
    arrow(g, 152, 198, 62, 'up', 22, WHITE, 40);
    // lanes 2,3 straight
    arrow(g, 256, 256, 230, 'up', 22, WHITE, 52);
    arrow(g, 390, 256, 230, 'up', 22, WHITE, 52);
    g.fillRect(320, 140, 6, 232); g.fillRect(186, 140, 6, 232);
    return 'rect';
  },
  // 7.13 Main road direction plate (main road turns left)
  '7.13-left': (g) => {
    return plate713(g, 'down', 'left');
  },
  // 3.24 Speed limit — '3.24-70' etc.
  '3.24': (g, v = '60') => {
    ring(g);
    g.fillStyle = BLACK; g.font = '800 230px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(v, 256, 270);
    return 'circle';
  },
  // 3.20 No overtaking
  '3.20': (g) => {
    ring(g);
    car(g, 175, 256, RED); car(g, 337, 256, BLACK);
    return 'circle';
  },
  // 3.21 end of the no-overtaking zone: grey cars crossed by thin black diagonals
  '3.21': (g) => {
    g.fillStyle = WHITE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#555'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 238, 0, Math.PI * 2); g.stroke();
    car(g, 175, 256, '#9a9a9a'); car(g, 337, 256, '#9a9a9a');
    g.save(); g.beginPath(); g.arc(256, 256, 230, 0, Math.PI * 2); g.clip();
    g.strokeStyle = BLACK; g.lineWidth = 7;
    for (let o = -60; o <= 60; o += 20) { g.beginPath(); g.moveTo(40 + o, 472 + o); g.lineTo(472 + o, 40 + o); g.stroke(); }
    g.restore();
    return 'circle';
  },
  // 1.2 Level crossing without barrier (warning triangle with a locomotive)
  '1.2': (g) => {
    warn(g);
    // steam locomotive facing left: flared chimney, dome, boiler, cab with a window, wheels, cowcatcher, rail
    g.fillStyle = BLACK;
    g.beginPath(); g.roundRect(168, 298, 150, 54, 10); g.fill();                       // boiler
    g.fillRect(152, 304, 22, 48);                                                       // smokebox front
    g.beginPath(); g.moveTo(174, 300); g.lineTo(180, 266); g.lineTo(168, 250); g.lineTo(212, 250);
    g.lineTo(200, 266); g.lineTo(206, 300); g.closePath(); g.fill();                    // chimney
    g.beginPath(); g.arc(250, 300, 17, Math.PI, 0); g.fill();                           // dome
    g.fillRect(300, 238, 64, 116); g.fillRect(292, 228, 80, 14);                        // cab + roof
    g.fillStyle = WHITE; g.fillRect(316, 256, 32, 30); g.fillStyle = BLACK;             // cab window
    g.fillRect(150, 350, 218, 14);                                                      // frame
    g.beginPath(); g.moveTo(152, 362); g.lineTo(136, 388); g.lineTo(166, 388); g.closePath(); g.fill();   // cowcatcher
    for (const [x, r] of [[192, 21], [242, 21], [334, 22]]) { g.beginPath(); g.arc(x, 370, r, 0, Math.PI * 2); g.fill(); }
    g.fillRect(132, 394, 248, 10);                                                      // rail
    return 'triangle';
  },
  // 1.1 Level crossing with barrier (fence)
  '1.1': (g) => {
    warn(g);
    g.fillStyle = BLACK;
    for (const x of [180, 230, 280, 330]) g.fillRect(x - 8, 260, 16, 140);
    g.fillRect(160, 290, 192, 18); g.fillRect(160, 350, 192, 18);
    return 'triangle';
  },
  // 1.3.1 Single-track railway (St Andrew's cross)
  '1.3.1': (g) => {
    g.save(); g.translate(256, 256);
    for (const a of [Math.PI / 4, -Math.PI / 4]) {
      g.save(); g.rotate(a);
      g.fillStyle = WHITE; g.strokeStyle = RED; g.lineWidth = 16;
      g.beginPath(); g.roundRect(-236, -44, 472, 88, 8); g.fill(); g.stroke();
      g.restore();
    }
    g.restore();
    return 'square';
  },
  // 1.4.x Approach to a level crossing (red diagonal stripes on white, 3/2/1)
  '1.4': (g, n = '3') => {
    // white plate with a rounded black edge; stripes rise to the right, centred as on the real plates
    g.fillStyle = WHITE; g.beginPath(); g.roundRect(166, 20, 180, 472, 26); g.fill();
    g.strokeStyle = BLACK; g.lineWidth = 10; g.stroke();
    g.save(); g.beginPath(); g.roundRect(171, 25, 170, 462, 22); g.clip();
    g.fillStyle = RED;
    const offs = { 1: [0], 2: [-50, 50], 3: [-90, 0, 90] }[+n] || [0];
    for (const o of offs) {
      g.beginPath(); g.moveTo(160, 290 + o); g.lineTo(350, 180 + o); g.lineTo(350, 230 + o); g.lineTo(160, 340 + o); g.closePath(); g.fill();
    }
    g.restore();
    return 'rect';
  },
  // 5.1 Motorway (green)
  '5.1': (g) => {
    g.fillStyle = '#1b8a3c'; g.fillRect(8, 8, 496, 496);
    g.fillStyle = WHITE;
    g.beginPath(); g.moveTo(140, 460); g.lineTo(225, 150); g.lineTo(245, 150); g.lineTo(220, 460); g.fill();
    g.beginPath(); g.moveTo(372, 460); g.lineTo(287, 150); g.lineTo(267, 150); g.lineTo(292, 460); g.fill();
    g.fillRect(130, 110, 252, 36);
    return 'square';
  },
  // 4.3 roundabout: three white arrows chasing each other counter-clockwise on a blue disc
  '4.3': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.strokeStyle = WHITE; g.fillStyle = WHITE; g.lineWidth = 40;
    for (let i = 0; i < 3; i++) {
      const a0 = -Math.PI / 2 + i * 2 * Math.PI / 3 + 0.35, a1 = a0 + 1.35;
      g.beginPath(); g.arc(256, 256, 135, a1, a0, true); g.stroke();
      const hx = 256 + 135 * Math.cos(a0), hy = 256 + 135 * Math.sin(a0), tx = Math.sin(a0), ty = -Math.cos(a0);
      g.beginPath(); g.moveTo(hx + tx * 62, hy + ty * 62); g.lineTo(hx + Math.cos(a0) * 46, hy + Math.sin(a0) * 46); g.lineTo(hx - Math.cos(a0) * 46, hy - Math.sin(a0) * 46); g.closePath(); g.fill();
    }
    return 'circle';
  },
  // 3.18.1 no right turn
  '3.18.1': (g) => {
    ring(g);
    g.strokeStyle = BLACK; g.lineWidth = 46; g.beginPath(); g.moveTo(200, 400); g.lineTo(200, 260); g.quadraticCurveTo(200, 200, 270, 200); g.lineTo(320, 200); g.stroke();
    g.fillStyle = BLACK; g.beginPath(); g.moveTo(400, 200); g.lineTo(310, 140); g.lineTo(310, 260); g.closePath(); g.fill();
    g.strokeStyle = RED; g.lineWidth = 40; g.beginPath(); g.moveTo(100, 100); g.lineTo(412, 412); g.stroke();
    return 'circle';
  },
  // 5.2 end of motorway: 5.1 crossed by a red diagonal
  '5.2': (g) => {
    DRAW['5.1'](g);
    g.strokeStyle = RED; g.lineWidth = 34; g.beginPath(); g.moveTo(40, 472); g.lineTo(472, 40); g.stroke();
    return 'square';
  },
  // minimum speed limit: white number on a blue disc (arg = speed)
  'minspeed': (g, v = '50') => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.font = '900 230px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v, 256, 268);
    return 'circle';
  },
  // 6.4 parking place: white P on blue
  '6.4': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 8, 496, 496);
    g.fillStyle = WHITE; g.font = '900 400px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 256, 280);
    return 'square';
  },
  // 7.4 plate with a bus
  '7.4.bus': (g) => {
    g.fillStyle = WHITE; g.fillRect(8, 108, 496, 296);
    g.strokeStyle = BLACK; g.lineWidth = 8; g.strokeRect(14, 114, 484, 284);
    g.fillStyle = BLACK; g.beginPath(); g.roundRect(80, 180, 352, 130, 20); g.fill();
    g.fillStyle = WHITE; for (let x = 110; x < 400; x += 70) g.fillRect(x, 200, 50, 44);
    g.fillStyle = BLACK; for (const x of [150, 362]) { g.beginPath(); g.arc(x, 320, 34, 0, Math.PI * 2); g.fill(); }
    return 'rect';
  },
  // 5.12 Bus stop
  '5.12': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 8, 496, 496);
    g.fillStyle = WHITE; g.fillRect(40, 40, 432, 432);
    g.fillStyle = BLACK;
    g.beginPath(); g.roundRect(110, 150, 292, 200, 24); g.fill();
    g.fillStyle = WHITE; for (const x of [140, 210, 280]) g.fillRect(x, 175, 55, 70);
    g.fillRect(345, 175, 35, 140);
    g.fillStyle = BLACK; for (const x of [170, 340]) { g.beginPath(); g.arc(x, 360, 30, 0, Math.PI * 2); g.fill(); }
    return 'square';
  },
  // 7.16 Wet surface plate
  '7.16': (g) => {
    g.fillStyle = WHITE; g.fillRect(8, 148, 496, 216);
    g.strokeStyle = BLACK; g.lineWidth = 8; g.strokeRect(14, 154, 484, 204);
    car(g, 256, 230, BLACK);
    g.lineWidth = 10;
    for (const dy of [0, 26]) { g.beginPath(); for (let x = 120; x <= 392; x += 8) g.lineTo(x, 320 + dy + Math.sin(x / 14) * 7); g.stroke(); }
    return 'rect';
  },
  // 4.1.2 Turn right only (blue circle)
  '4.1.2': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.strokeStyle = WHITE; g.lineWidth = 46; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(200, 420); g.lineTo(200, 260); g.arc(290, 260, 90, Math.PI, Math.PI * 1.5); g.stroke();
    g.fillStyle = WHITE; g.beginPath(); g.moveTo(410, 170); g.lineTo(320, 100); g.lineTo(320, 240); g.closePath(); g.fill();
    return 'circle';
  },
  // 5.11.2 U-turn zone (with "15 м")
  '5.11.2': (g) => {
    g.fillStyle = BLUE; g.fillRect(108, 8, 296, 496);
    g.strokeStyle = WHITE; g.lineWidth = 30;
    g.beginPath(); g.moveTo(300, 440); g.lineTo(300, 190); g.arc(250, 190, 50, 0, Math.PI, true); g.lineTo(200, 260); g.stroke();
    g.fillStyle = WHITE; g.beginPath(); g.moveTo(200, 320); g.lineTo(160, 250); g.lineTo(240, 250); g.closePath(); g.fill();
    g.font = '800 64px Arial'; g.textAlign = 'center'; g.fillText('15 м', 256, 90);
    return 'rect';
  },
  // 1.23 Road works (warning)
  '1.23': (g) => {
    warn(g);
    g.fillStyle = BLACK;
    g.beginPath(); g.arc(250, 220, 22, 0, Math.PI * 2); g.fill();
    g.lineWidth = 22; g.strokeStyle = BLACK; g.lineCap = 'round';
    g.beginPath(); g.moveTo(245, 250); g.lineTo(225, 320); g.lineTo(195, 380); g.moveTo(225, 320); g.lineTo(260, 380); g.stroke();
    g.beginPath(); g.moveTo(240, 262); g.lineTo(300, 300); g.lineTo(330, 345); g.stroke();
    g.fillRect(300, 350, 70, 34);
    return 'triangle';
  },
  // 3.1 No entry
  '3.1': (g) => {
    g.fillStyle = RED; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.fillRect(70, 216, 372, 80);
    return 'circle';
  },
  // 3.2 No vehicles
  '3.2': (g) => { ring(g); return 'circle'; },
  // 5.19.1 Pedestrian crossing (blue square, white triangle, pedestrian) with yellow-green frame
  '5.19.1': (g) => {
    g.fillStyle = '#e8e51c'; g.fillRect(0, 0, 512, 512);
    g.fillStyle = BLUE; g.fillRect(40, 40, 432, 432);
    g.fillStyle = WHITE; g.beginPath(); g.moveTo(256, 80); g.lineTo(440, 430); g.lineTo(72, 430); g.closePath(); g.fill();
    g.fillStyle = BLACK;
    for (let i = 0; i < 4; i++) g.fillRect(120 + i * 70, 400, 45, 18);
    g.beginPath(); g.arc(270, 210, 20, 0, Math.PI * 2); g.fill();
    g.lineWidth = 18; g.strokeStyle = BLACK; g.lineCap = 'round';
    g.beginPath(); g.moveTo(262, 235); g.lineTo(245, 310); g.lineTo(215, 375); g.moveTo(245, 310); g.lineTo(285, 370); g.moveTo(258, 255); g.lineTo(225, 300); g.moveTo(258, 255); g.lineTo(300, 290); g.stroke();
    return 'square';
  },
  // 5.34.1 Detour to the other carriageway (yellow)
  '5.34.1': (g) => {
    g.fillStyle = '#f6d20a'; g.fillRect(118, 8, 276, 496);
    g.fillStyle = BLACK;
    g.fillRect(150, 30, 14, 460); g.fillRect(348, 30, 14, 460);
    g.fillRect(250, 30, 12, 120);
    g.lineWidth = 34; g.strokeStyle = BLACK;
    g.beginPath(); g.moveTo(300, 470); g.lineTo(300, 330); g.bezierCurveTo(300, 270, 205, 270, 205, 210); g.lineTo(205, 170); g.stroke();
    g.beginPath(); g.moveTo(205, 120); g.lineTo(165, 190); g.lineTo(245, 190); g.closePath(); g.fill();
    g.fillStyle = RED; g.beginPath(); g.arc(310, 90, 40, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.beginPath(); g.arc(310, 90, 26, 0, Math.PI * 2); g.fill();
    return 'rect';
  },
  // 5.15.6 End of lane (right lane ends)
  '5.15.6': (g) => {
    bluePanel(g);
    arrowPoly(g, 166, 70, 504, 20, 50, 92, WHITE);
    strokePath(g, 40, WHITE, () => { g.moveTo(356, 504); g.lineTo(356, 250); g.quadraticCurveTo(356, 170, 300, 130); });
    headTri(g, 356, 170, 300, 130, 86, 50, WHITE);
    dashes(g, 262, 290, 490, WHITE);
    return 'square';
  },
  // 7.13 Main road direction plate (main road from us turns right)
  '7.13-right': (g) => {
    return plate713(g, 'down', 'right');
  },
  // 7.13 main road goes from the left to the right, we come from below (secondary): main = left + right... variant: main road from left turning towards us
  '7.13-left-up': (g) => {
    return plate713(g, 'down', 'left');
  },
  // 7.13 main road runs from the oncoming side (top) to the right; we are on the secondary road
  '7.13-up-right': (g) => {
    return plate713(g, 'up', 'right');
  },
  // plate: road with a contraflow bus lane (bus arrow down on the left, our arrow up)
  'buslane': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 108, 496, 296);
    g.strokeStyle = WHITE; g.lineWidth = 8; g.strokeRect(18, 118, 476, 276);
    g.fillStyle = WHITE; g.fillRect(252, 135, 8, 242);
    g.fillRect(90, 150, 96, 90); g.fillStyle = BLUE; g.fillRect(100, 162, 76, 34); g.fillStyle = WHITE; g.fillRect(96, 240, 22, 20); g.fillRect(158, 240, 22, 20);
    g.fillRect(124, 270, 28, 62); g.beginPath(); g.moveTo(138, 378); g.lineTo(96, 322); g.lineTo(180, 322); g.closePath(); g.fill();
    g.fillRect(362, 196, 30, 176); g.beginPath(); g.moveTo(377, 138); g.lineTo(334, 204); g.lineTo(420, 204); g.closePath(); g.fill();
    return 'rect';
  },
  // 7.4 "trucks" plate
  '7.4.truck': (g) => {
    g.fillStyle = WHITE; g.fillRect(8, 108, 496, 296);
    g.strokeStyle = BLACK; g.lineWidth = 8; g.strokeRect(14, 114, 484, 284);
    g.fillStyle = BLACK; g.fillRect(90, 190, 230, 130); g.fillRect(332, 225, 100, 95);
    g.fillStyle = WHITE; g.fillRect(372, 238, 44, 34);
    g.fillStyle = BLACK; for (const x of [150, 250, 385]) { g.beginPath(); g.arc(x, 330, 34, 0, Math.PI * 2); g.fill(); }
    return 'rect';
  },
  // 5.13: exit onto a one-way road (to the left) that has a contraflow bus lane (to the right)
  '5.13.bus': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 108, 496, 296);
    g.strokeStyle = WHITE; g.lineWidth = 8; g.strokeRect(18, 118, 476, 276);
    g.fillStyle = WHITE; g.fillRect(150, 178, 300, 44); g.beginPath(); g.moveTo(60, 200); g.lineTo(165, 145); g.lineTo(165, 255); g.closePath(); g.fill();
    g.fillRect(40, 256, 432, 6);
    g.fillRect(80, 295, 150, 62); g.fillStyle = BLUE; g.fillRect(92, 305, 126, 22);
    g.fillStyle = WHITE; for (const x of [112, 198]) { g.beginPath(); g.arc(x, 364, 15, 0, Math.PI * 2); g.fill(); }
    g.fillRect(265, 312, 110, 36); g.beginPath(); g.moveTo(450, 330); g.lineTo(365, 282); g.lineTo(365, 378); g.closePath(); g.fill();
    return 'rect';
  },
  // 1.13 steep descent: the slope falls from left to right
  '1.13': (g) => {
    warn(g); g.save(); g.beginPath(); g.moveTo(256, 110); g.lineTo(424, 420); g.lineTo(88, 420); g.closePath(); g.clip(); g.fillStyle = BLACK; g.beginPath(); g.moveTo(40, 282); g.lineTo(470, 436); g.lineTo(40, 436); g.closePath(); g.fill(); g.restore(); g.fillStyle = BLACK; g.font = '800 62px Arial'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.save(); g.translate(226, 318); g.rotate(0.34); g.fillText('12%', 0, 0); g.restore(); return 'triangle';
  },
  // 1.20 pedestrian crossing ahead (warning)
  '1.20': (g) => {
    warn(g);
    g.fillStyle = BLACK; g.beginPath(); g.arc(270, 175, 24, 0, Math.PI * 2); g.fill();
    g.strokeStyle = BLACK; g.lineCap = 'round'; g.lineWidth = 24;
    g.beginPath(); g.moveTo(262, 210); g.lineTo(245, 290); g.lineTo(200, 365); g.moveTo(245, 290); g.lineTo(295, 330); g.lineTo(305, 372);
    g.moveTo(255, 225); g.lineTo(205, 275); g.moveTo(260, 228); g.lineTo(312, 268); g.stroke();
    for (let x = 140; x < 380; x += 48) g.fillRect(x, 388, 26, 30);
    return 'triangle';
  },
  // 4.1.5 straight or left (mirror image of 4.1.4)
  '4.1.5': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.save(); g.translate(512, 0); g.scale(-1, 1);
    arrow(g, 210, 270, 330, 'up', 44, WHITE, 90);
    g.strokeStyle = WHITE; g.lineWidth = 44; g.beginPath(); g.moveTo(210, 330); g.quadraticCurveTo(210, 250, 320, 250); g.stroke();
    g.fillStyle = WHITE; g.beginPath(); g.moveTo(420, 250); g.lineTo(330, 190); g.lineTo(330, 310); g.closePath(); g.fill();
    g.restore();
    return 'circle';
  },
  // 1.25 road works: worker digging beside a heap
  '1.25': (g) => {
    warn(g);
    g.fillStyle = BLACK; g.beginPath(); g.arc(230, 205, 24, 0, Math.PI * 2); g.fill();
    g.strokeStyle = BLACK; g.lineCap = 'round'; g.lineWidth = 24;
    g.beginPath(); g.moveTo(222, 238); g.lineTo(205, 320); g.lineTo(165, 395); g.moveTo(205, 320); g.lineTo(245, 395);
    g.moveTo(218, 255); g.lineTo(285, 300); g.stroke();
    g.lineWidth = 12; g.beginPath(); g.moveTo(250, 250); g.lineTo(325, 375); g.stroke();
    g.beginPath(); g.moveTo(290, 420); g.quadraticCurveTo(350, 330, 410, 420); g.closePath(); g.fill();
    return 'triangle';
  },
  // end of a built-up area: white name board crossed by a red stripe (arg = name)
  'townend': (g, s = '') => {
    g.fillStyle = WHITE; g.fillRect(8, 150, 496, 212);
    g.strokeStyle = BLACK; g.lineWidth = 8; g.strokeRect(16, 158, 480, 196);
    g.fillStyle = BLACK; g.font = '800 72px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 256, 256, 440);
    g.strokeStyle = RED; g.lineWidth = 26; g.beginPath(); g.moveTo(30, 345); g.lineTo(482, 167); g.stroke();
    return 'rect';
  },
  // 3.26 no horn
  '3.26': (g) => {
    ring(g);
    g.fillStyle = BLACK; g.beginPath(); g.moveTo(150, 230); g.lineTo(300, 230); g.lineTo(390, 160); g.lineTo(390, 350); g.lineTo(300, 285); g.lineTo(150, 285); g.closePath(); g.fill();
    g.beginPath(); g.arc(150, 258, 34, 0, Math.PI * 2); g.fill();
    g.strokeStyle = RED; g.lineWidth = 44; g.beginPath(); g.moveTo(120, 120); g.lineTo(392, 392); g.stroke();
    return 'circle';
  },
  // lane board: oncoming lane, middle lane with "no overtaking by trucks" (3.22), right lane
  'lanes.notruck': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 108, 496, 296);
    g.fillStyle = WHITE;
    const up = (x, y0, y1) => { g.fillRect(x - 12, y0 + 50, 24, y1 - y0 - 50); g.beginPath(); g.moveTo(x, y0); g.lineTo(x - 38, y0 + 62); g.lineTo(x + 38, y0 + 62); g.closePath(); g.fill(); };
    g.fillRect(88, 130, 24, 190); g.beginPath(); g.moveTo(100, 384); g.lineTo(62, 316); g.lineTo(138, 316); g.closePath(); g.fill();
    up(256, 126, 388); up(412, 130, 384);
    for (const x of [178, 334]) for (let y = 130; y < 380; y += 44) g.fillRect(x - 3, y, 6, 26);
    g.beginPath(); g.arc(256, 280, 62, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill(); g.strokeStyle = RED; g.lineWidth = 16; g.stroke();
    g.fillStyle = RED; g.fillRect(214, 262, 30, 28); g.fillRect(248, 270, 18, 20); g.fillStyle = BLACK; g.fillRect(272, 258, 32, 32);
    return 'rect';
  },
  // 3.22 no overtaking by trucks
  '3.22': (g) => {
    ring(g);
    g.fillStyle = RED; g.fillRect(100, 205, 110, 80); g.fillRect(218, 232, 46, 53);
    g.fillStyle = BLACK; g.beginPath(); g.moveTo(290, 285); g.lineTo(300, 240); g.lineTo(380, 235); g.lineTo(412, 262); g.lineTo(412, 285); g.closePath(); g.fill();
    for (const x of [125, 235, 312, 388]) { g.beginPath(); g.arc(x, 292, 20, 0, Math.PI * 2); g.fill(); }
    return 'circle';
  },
  // 3.7 no movement with a trailer
  '3.7': (g) => {
    ring(g);
    g.fillStyle = BLACK; g.fillRect(96, 200, 150, 95); g.fillRect(256, 235, 40, 60);
    g.fillRect(296, 278, 30, 10); g.fillRect(326, 215, 96, 80);
    for (const x of [130, 215, 355, 400]) { g.beginPath(); g.arc(x, 305, 22, 0, Math.PI * 2); g.fill(); }
    return 'circle';
  },
  // 5.22 start of a built-up area: white name board
  'townstart': (g, s = '') => {
    g.fillStyle = WHITE; g.fillRect(8, 150, 496, 212);
    g.strokeStyle = BLACK; g.lineWidth = 8; g.strokeRect(16, 158, 480, 196);
    g.fillStyle = BLACK; g.font = '800 72px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 256, 256, 440);
    return 'rect';
  },
  // 3.23 end of the "no overtaking by trucks" zone
  '3.23': (g) => {
    g.fillStyle = WHITE; g.beginPath(); g.arc(256, 256, 246, 0, Math.PI * 2); g.fill();
    g.strokeStyle = BLACK; g.lineWidth = 10; g.stroke();
    g.fillStyle = '#9a9a9a'; g.fillRect(100, 205, 110, 80); g.fillRect(218, 232, 46, 53); g.fillRect(300, 240, 110, 45);
    for (const x of [125, 235, 322, 388]) { g.beginPath(); g.arc(x, 292, 20, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = BLACK; g.lineWidth = 12;
    for (let k = -50; k <= 50; k += 25) { g.beginPath(); g.moveTo(96 + k, 416 + k); g.lineTo(416 + k, 96 + k); g.stroke(); }
    return 'circle';
  },
  // 1.24 cycle path crossing (warning)
  '1.24': (g) => {
    warn(g);
    g.strokeStyle = BLACK; g.lineWidth = 18; g.lineCap = 'round';
    for (const x of [175, 337]) { g.beginPath(); g.arc(x, 345, 55, 0, Math.PI * 2); g.stroke(); }
    g.beginPath(); g.moveTo(175, 345); g.lineTo(235, 265); g.lineTo(315, 265); g.lineTo(337, 345); g.moveTo(235, 265); g.lineTo(262, 345); g.lineTo(315, 265); g.moveTo(315, 265); g.lineTo(300, 225); g.lineTo(330, 222); g.stroke();
    return 'triangle';
  },
  // 5.8.1 three lanes: straight+left, straight, right
  '5.8.1.three': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 108, 496, 296);
    g.strokeStyle = WHITE; g.fillStyle = WHITE; g.lineWidth = 24; g.lineCap = 'butt';
    const head = (x, y, dx, dy) => { g.beginPath(); g.moveTo(x + dx * 44, y + dy * 44); g.lineTo(x - dy * 32, y + dx * 32); g.lineTo(x + dy * 32, y - dx * 32); g.closePath(); g.fill(); };
    g.beginPath(); g.moveTo(120, 380); g.lineTo(120, 180); g.moveTo(120, 285); g.lineTo(70, 285); g.stroke(); head(120, 182, 0, -1); head(75, 285, -1, 0);
    g.beginPath(); g.moveTo(256, 380); g.lineTo(256, 180); g.stroke(); head(256, 182, 0, -1);
    g.beginPath(); g.moveTo(380, 380); g.lineTo(380, 230); g.lineTo(430, 230); g.stroke(); head(428, 230, 1, 0);
    g.lineWidth = 6; g.setLineDash([24, 18]); for (const x of [188, 326]) { g.beginPath(); g.moveTo(x, 130); g.lineTo(x, 385); g.stroke(); } g.setLineDash([]);
    return 'rect';
  },
  // 3.29 / 3.30 no parking on odd / even days
  '3.29': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 246, 0, Math.PI * 2); g.fill();
    g.strokeStyle = RED; g.lineWidth = 56; g.beginPath(); g.arc(256, 256, 218, 0, Math.PI * 2); g.moveTo(105, 105); g.lineTo(407, 407); g.stroke();
    g.fillStyle = WHITE; g.fillRect(238, 150, 36, 212);
    return 'circle';
  },
  '3.30': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 246, 0, Math.PI * 2); g.fill();
    g.strokeStyle = RED; g.lineWidth = 56; g.beginPath(); g.arc(256, 256, 218, 0, Math.PI * 2); g.moveTo(105, 105); g.lineTo(407, 407); g.stroke();
    g.fillStyle = WHITE; g.fillRect(196, 150, 34, 212); g.fillRect(282, 150, 34, 212);
    return 'circle';
  },
  // 4.1.3 turn left only
  '4.1.3': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.strokeStyle = WHITE; g.lineWidth = 46; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(312, 420); g.lineTo(312, 260); g.arc(222, 260, 90, 0, Math.PI * 1.5, true); g.stroke();
    g.fillStyle = WHITE; g.beginPath(); g.moveTo(102, 170); g.lineTo(192, 100); g.lineTo(192, 240); g.closePath(); g.fill();
    return 'circle';
  },
  // 4.2.3 pass the obstacle on either side
  '4.2.3': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.strokeStyle = WHITE; g.lineWidth = 42;
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(256, 150); g.lineTo(256 + s * 90, 290); g.stroke();
      g.beginPath(); g.moveTo(256 + s * 150, 385); g.lineTo(256 + s * 40, 325); g.lineTo(256 + s * 140, 250); g.closePath(); g.fill();
    }
    return 'circle';
  },
  // 4.4 motor road for light cars
  '4.4': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.beginPath(); g.moveTo(110, 300); g.lineTo(130, 240); g.lineTo(185, 232); g.lineTo(225, 180); g.lineTo(335, 180); g.lineTo(385, 235); g.lineTo(405, 245); g.lineTo(405, 300); g.closePath(); g.fill();
    for (const x of [170, 345]) { g.beginPath(); g.arc(x, 310, 34, 0, Math.PI * 2); g.fill(); }
    return 'circle';
  },
  // 5.3 road for motor vehicles
  '5.3': (g) => {
    bluePanel(g, 100, 8, 412, 504);
    g.fillStyle = WHITE;
    g.beginPath(); g.moveTo(192, 214); g.lineTo(212, 150); g.lineTo(300, 150); g.lineTo(320, 214); g.closePath(); g.fill();   // cabin
    g.beginPath(); g.roundRect(166, 206, 180, 104, 22); g.fill();                                                          // body
    g.fillRect(178, 300, 40, 40); g.fillRect(294, 300, 40, 40);                                                            // wheels
    g.fillStyle = BLUE;
    g.beginPath(); g.moveTo(208, 206); g.lineTo(222, 164); g.lineTo(290, 164); g.lineTo(304, 206); g.closePath(); g.fill(); // windscreen
    g.beginPath(); g.arc(196, 248, 15, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(316, 248, 15, 0, Math.PI * 2); g.fill();
    g.fillRect(226, 270, 60, 12);
    return 'rect';
  },
  // 3.13-3.15 size limits: red ring with a value (arg like '3,5 м')
  'limit': (g, s = '') => {
    ring(g);
    g.fillStyle = BLACK; g.font = '800 128px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 256, 262, 340);
    return 'circle';
  },
  // 4.5 cycle path
  '4.5': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.strokeStyle = WHITE; g.lineWidth = 20; g.lineCap = 'round';
    for (const x of [160, 352]) { g.beginPath(); g.arc(x, 320, 70, 0, Math.PI * 2); g.stroke(); }
    g.beginPath(); g.moveTo(160, 320); g.lineTo(230, 220); g.lineTo(320, 220); g.lineTo(352, 320); g.moveTo(230, 220); g.lineTo(262, 320); g.lineTo(320, 220); g.lineTo(305, 170); g.lineTo(345, 166); g.stroke();
    return 'circle';
  },
  // 4.6 footpath
  '4.6': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.beginPath(); g.arc(275, 110, 38, 0, Math.PI * 2); g.fill();
    g.strokeStyle = WHITE; g.lineWidth = 40; g.lineCap = 'round';
    g.beginPath(); g.moveTo(262, 165); g.lineTo(240, 285); g.lineTo(185, 400); g.moveTo(240, 285); g.lineTo(305, 335); g.lineTo(318, 410);
    g.moveTo(255, 185); g.lineTo(190, 255); g.moveTo(265, 190); g.lineTo(330, 260); g.stroke();
    return 'circle';
  },
  // 3.31 end of all restrictions
  '3.31': (g) => {
    g.fillStyle = WHITE; g.beginPath(); g.arc(256, 256, 246, 0, Math.PI * 2); g.fill();
    g.strokeStyle = BLACK; g.lineWidth = 10; g.stroke(); g.lineWidth = 14;
    for (let k = -50; k <= 50; k += 25) { g.beginPath(); g.moveTo(96 + k, 416 + k); g.lineTo(416 + k, 96 + k); g.stroke(); }
    return 'circle';
  },
  'dir.green': (g) => {
    g.fillStyle = '#0a7a3b'; g.fillRect(8, 108, 496, 296);
    g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(18, 118, 476, 276);
    g.fillStyle = '#fff'; g.fillRect(70, 220, 34, 160); g.beginPath(); g.moveTo(87, 140); g.lineTo(42, 230); g.lineTo(132, 230); g.closePath(); g.fill();
    g.font = '800 46px Arial'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText('М36 ҚАРАҒАНДЫ', 150, 190, 330); g.fillText('ТЕМІРТАУ', 150, 300, 330);
    return 'rect';
  },
  'dir.blue': (g) => {
    g.fillStyle = '#0a57a8'; g.fillRect(8, 108, 496, 296);
    g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(18, 118, 476, 276);
    g.fillStyle = '#fff'; g.fillRect(70, 220, 34, 160); g.beginPath(); g.moveTo(87, 140); g.lineTo(42, 230); g.lineTo(132, 230); g.closePath(); g.fill();
    g.font = '800 46px Arial'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText('М36 ҚАРАҒАНДЫ', 150, 190, 330); g.fillText('ТЕМІРТАУ', 150, 300, 330);
    return 'rect';
  },
  // 5.8.3a-like: lane directions with minimum speed 60 on the left lane
  '5.8.min60': (g) => {
    g.fillStyle = BLUE; g.fillRect(108, 8, 296, 496);
    arrow(g, 190, 256, 380, 'up', 30, WHITE, 70);
    arrow(g, 322, 256, 380, 'up', 30, WHITE, 70);
    g.fillStyle = BLUE; g.beginPath(); g.arc(190, 330, 52, 0, Math.PI * 2); g.fill();
    g.strokeStyle = WHITE; g.lineWidth = 8; g.stroke();
    g.fillStyle = WHITE; g.font = '800 54px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('60', 190, 333);
    return 'rect';
  },
  // 3.19 No U-turn
  '3.19': (g) => {
    ring(g);
    g.strokeStyle = BLACK; g.lineWidth = 40; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(300, 400); g.lineTo(300, 230); g.arc(240, 230, 60, 0, Math.PI, true); g.lineTo(180, 290); g.stroke();
    g.fillStyle = BLACK; g.beginPath(); g.moveTo(180, 360); g.lineTo(130, 280); g.lineTo(230, 280); g.closePath(); g.fill();
    g.strokeStyle = RED; g.lineWidth = 50; g.beginPath(); g.moveTo(105, 105); g.lineTo(407, 407); g.stroke();
    return 'circle';
  },
  // 2.3.1 Crossing with a secondary road
  '2.3.1': (g) => {
    warn(g);
    g.fillStyle = BLACK; g.fillRect(232, 170, 48, 230); g.fillRect(150, 268, 212, 26);
    return 'triangle';
  },
  // 1.6 Crossing of equal roads
  '1.6': (g) => {
    warn(g);
    g.strokeStyle = BLACK; g.lineWidth = 34; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(180, 220); g.lineTo(332, 372); g.moveTo(332, 220); g.lineTo(180, 372); g.stroke();
    return 'triangle';
  },
  // 1.14 Steep climb (12 %)
  '1.14': (g) => {
    warn(g); g.save(); g.beginPath(); g.moveTo(256, 110); g.lineTo(424, 420); g.lineTo(88, 420); g.closePath(); g.clip(); g.fillStyle = BLACK; g.beginPath(); g.moveTo(472, 282); g.lineTo(42, 436); g.lineTo(472, 436); g.closePath(); g.fill(); g.restore(); g.fillStyle = BLACK; g.font = '800 62px Arial'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.save(); g.translate(286, 318); g.rotate(-0.34); g.fillText('12%', 0, 0); g.restore(); return 'triangle';
  },
  // 1.34 Traffic jam (warning: three cars)
  '1.34': (g) => {
    warn(g);
    const c = (x, y, s) => { g.fillStyle = BLACK; g.beginPath(); g.roundRect(x - 40 * s, y - 14 * s, 80 * s, 38 * s, 8 * s); g.fill(); g.beginPath(); g.roundRect(x - 26 * s, y - 40 * s, 52 * s, 30 * s, 8 * s); g.fill(); };
    c(256, 230, 0.8); c(196, 330, 1.0); c(316, 330, 1.0);
    return 'triangle';
  },
  // 1.19 Two-way traffic
  '1.19': (g) => {
    warn(g);
    arrow(g, 220, 320, 180, 'down', 24, BLACK, 50);
    arrow(g, 292, 320, 180, 'up', 24, BLACK, 50);
    return 'triangle';
  },
  // 5.19 Dead end (blue square, white T with red end)
  '5.19': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 8, 496, 496);
    g.fillStyle = WHITE; g.fillRect(220, 60, 72, 400); g.fillRect(292, 220, 160, 64);
    g.fillStyle = RED; g.fillRect(380, 210, 72, 84);
    return 'square';
  },
  // 5.6 End of one-way road
  '5.6': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 8, 496, 496);
    arrow(g, 256, 256, 380, 'up', 60, WHITE, 120);
    g.strokeStyle = RED; g.lineWidth = 40; g.beginPath(); g.moveTo(60, 450); g.lineTo(450, 60); g.stroke();
    return 'square';
  },
  // 3.4 No trucks
  '3.4': (g) => {
    ring(g);
    g.fillStyle = BLACK;
    g.fillRect(150, 210, 150, 90); g.fillRect(305, 235, 60, 65); g.fillRect(140, 300, 230, 18);
    for (const x of [185, 330]) { g.beginPath(); g.arc(x, 330, 24, 0, Math.PI * 2); g.fill(); }
    return 'circle';
  },
  // 1.11.2 Dangerous curve to the left
  '1.11.2': (g) => {
    warn(g);
    g.strokeStyle = BLACK; g.lineWidth = 30; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(290, 410); g.lineTo(290, 300); g.quadraticCurveTo(290, 230, 210, 220); g.stroke();
    g.fillStyle = BLACK; g.beginPath(); g.moveTo(160, 220); g.lineTo(220, 180); g.lineTo(220, 260); g.closePath(); g.fill();
    return 'triangle';
  },
  // 4.1.1 Straight only
  '4.1.1': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    arrow(g, 256, 256, 360, 'up', 60, WHITE, 120);
    return 'circle';
  },
  // 4.1.6 Right or left
  '4.1.6': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.fillRect(232, 250, 48, 190);
    g.strokeStyle = WHITE; g.lineWidth = 48;
    g.beginPath(); g.moveTo(256, 270); g.quadraticCurveTo(256, 200, 170, 190); g.moveTo(256, 270); g.quadraticCurveTo(256, 200, 342, 190); g.stroke();
    g.fillStyle = WHITE;
    g.beginPath(); g.moveTo(100, 190); g.lineTo(175, 130); g.lineTo(175, 250); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(412, 190); g.lineTo(337, 130); g.lineTo(337, 250); g.closePath(); g.fill();
    return 'circle';
  },
  // 5.7.1 Exit onto a one-way road (traffic goes to the right)
  '5.7.1': (g) => {
    g.fillStyle = BLUE; g.fillRect(8, 186, 496, 140);
    g.fillStyle = WHITE; g.fillRect(30, 206, 452, 100);
    arrow(g, 256, 256, 420, 'right', 30, BLUE, 70);
    return 'rect';
  },
  // 3.27 No stopping (blue disc, red ring, red cross)
  '3.27': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.strokeStyle = RED; g.lineWidth = 50; g.beginPath(); g.arc(256, 256, 214, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(105, 105); g.lineTo(407, 407); g.moveTo(407, 105); g.lineTo(105, 407); g.stroke();
    return 'circle';
  },
  // 3.28 No parking (blue disc, red ring, one red diagonal)
  '3.28': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.strokeStyle = RED; g.lineWidth = 50; g.beginPath(); g.arc(256, 256, 214, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(105, 105); g.lineTo(407, 407); g.stroke();
    return 'circle';
  },
  // 4.1.4 Straight or right
  '4.1.4': (g) => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    arrow(g, 210, 270, 330, 'up', 44, WHITE, 90);
    g.strokeStyle = WHITE; g.lineWidth = 44; g.beginPath(); g.moveTo(210, 330); g.quadraticCurveTo(210, 250, 320, 250); g.stroke();
    g.fillStyle = WHITE; g.beginPath(); g.moveTo(420, 250); g.lineTo(330, 190); g.lineTo(330, 310); g.closePath(); g.fill();
    return 'circle';
  },
  // 7.2.4 plate: zone in front of the sign (arrow down)
  'arrowdown': (g) => {
    g.fillStyle = WHITE; g.fillRect(176, 108, 160, 296);
    g.strokeStyle = BLACK; g.lineWidth = 8; g.strokeRect(182, 114, 148, 284);
    arrow(g, 256, 256, 240, 'down', 26, BLACK, 60);
    return 'rect';
  },
  // 5.5 One-way road
  '5.5': (g) => {
    g.fillStyle = WHITE; g.beginPath(); g.roundRect(4, 4, 504, 504, 22); g.fill();
    g.fillStyle = BLUE; g.beginPath(); g.roundRect(14, 14, 484, 484, 16); g.fill();
    g.save(); g.beginPath(); g.roundRect(14, 14, 484, 484, 16); g.clip();
    arrowPoly(g, 256, 112, 512, 56, 128, 196, WHITE);
    g.restore();
    return 'square';
  },
  // 4.7 Minimum speed (blue disc with number)
  '4.7': (g, v = '50') => {
    g.fillStyle = BLUE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.font = '800 220px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v, 256, 268);
    return 'circle';
  },
  // 5.8.2 Lane direction (single lane: straight)
  '5.8.2': (g) => {
    g.fillStyle = BLUE; g.fillRect(108, 8, 296, 496);
    arrow(g, 256, 256, 400, 'up', 50, WHITE, 100);
    return 'rect';
  },
  // plain text plate, e.g. '70 м'
  'text': (g, s = '') => {
    // plate width follows the text (never wider than the sign), font shrinks to fit
    let fs = 110;
    g.font = `800 ${fs}px Arial`;
    const tw = s === '↔' ? 230 : g.measureText(s).width;
    if (tw > 420) { fs = Math.floor(fs * 420 / tw); g.font = `800 ${fs}px Arial`; }
    const w = Math.max(250, Math.min(496, Math.min(tw, 420) + 76));
    const x0 = 256 - w / 2;
    g.fillStyle = WHITE; g.fillRect(x0, 172, w, 168);
    g.strokeStyle = BLACK; g.lineWidth = 10; g.strokeRect(x0 + 8, 180, w - 16, 152);
    g.fillStyle = BLACK;
    if (s === '↔') {                                   // drawn arrows: the glyph is too thin to read
      arrow(g, 196, 256, 140, 'left', 22, BLACK, 50);
      arrow(g, 316, 256, 140, 'right', 22, BLACK, 50);
    } else {
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 256, 262);
    }
    return 'rect';
  },
  // 5.15.x reversible lane indicator over the road (blue with up/down arrow)
  '5.15.7': (g) => {
    g.fillStyle = BLUE; g.fillRect(108, 8, 296, 496);
    arrow(g, 256, 160, 260, 'up', 30, WHITE, 70);
    arrow(g, 256, 350, 260, 'down', 30, WHITE, 70);
    return 'rect';
  }
};

function warn(g) {
  g.fillStyle = RED; g.beginPath(); g.moveTo(256, 20); g.lineTo(496, 470); g.lineTo(16, 470); g.closePath(); g.fill();
  g.fillStyle = WHITE; g.beginPath(); g.moveTo(256, 110); g.lineTo(424, 420); g.lineTo(88, 420); g.closePath(); g.fill();
}
function ring(g) {
  g.fillStyle = WHITE; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fill();
  g.strokeStyle = RED; g.lineWidth = 58; g.beginPath(); g.arc(256, 256, 214, 0, Math.PI * 2); g.stroke();
}
function car(g, x, y, c) {
  g.fillStyle = c;
  g.beginPath(); g.roundRect(x - 52, y - 20, 104, 70, 14); g.fill();
  g.beginPath(); g.roundRect(x - 36, y - 62, 72, 50, 14); g.fill();
}

const cache = new Map();
function signTexture(code, arg) {
  const key = code + '|' + (arg || '');
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  const shape = DRAW[code](g, arg);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const r = { t, shape };
  cache.set(key, r);
  return r;
}

/**
 * makeSign('2.1') or makeSign('3.24', { arg: '70' }) or with plates: makeSign('2.1', { plates: ['7.13-left'] }).
 * size: plate size in metres (0.7 typical in town). Faces +Z (towards drivers coming from +Z).
 */
export function makeSign(code, { arg, plates = [], size = 0.75, poleH = 2.3, overhead = false } = {}) {
  const g = new THREE.Group();
  const grey = mat.std(0x9aa0a6, 0.45, 0.6);
  const all = [{ code, arg }, ...plates.map(p => (typeof p === 'string' ? { code: p } : p))];
  let y = poleH + size * 0.5 + (all.length - 1) * size * 0.62 + (all.length > 1 ? size * 0.12 : 0);
  const top = y + size * 0.42;
  if (!overhead) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, top, 8), grey);
    pole.position.set(0, top / 2, -0.06);            // behind the sign faces (they sit at z 0.02-0.03), never through them
    pole.castShadow = true;
    g.add(pole);
  }
  for (const [i, s] of all.entries()) {
    const { t } = signTexture(s.code, s.arg);
    const isPlate = i > 0;
    const w = size, h = isPlate ? size * 0.6 : size;
    const front = new THREE.Mesh(new THREE.PlaneGeometry(w, isPlate ? w : h), new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.5, roughness: 0.5 }));
    front.position.set(0, y, 0.03);
    if (!isPlate) front.userData.signFace = s.code;   // used by check.html (sign size on screen)
    g.add(front);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.96, (isPlate ? w : h) * 0.96), mat.std(0x8d9297, 0.6, 0.4));
    back.rotation.y = Math.PI;
    back.position.set(0, y, 0.02);
    g.add(back);
    y -= size * (isPlate ? 0.62 : 0.74);
    front.castShadow = true;
  }
  return g;
}

/** Overhead gantry across the road at z, from x0 to x1, with sign codes hanging over lanes: [{x, code, arg}]. */
export function makeGantry({ x0 = -8, x1 = 8, h = 6.2, items = [] } = {}) {
  const g = new THREE.Group();
  const grey = mat.std(0xa7adb3, 0.45, 0.6);
  for (const x of [x0, x1]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, h, 10), grey);
    p.position.set(x, h / 2, 0);
    p.castShadow = true;
    g.add(p);
  }
  for (const dy of [0, 0.7]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.1, 0.1), grey);
    beam.position.set((x0 + x1) / 2, h - dy, 0);
    g.add(beam);
  }
  for (let x = x0 + 0.5; x < x1; x += 0.9) {          // lattice
    const d = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.85, 0.05), grey);
    d.position.set(x, h - 0.35, 0);
    d.rotation.z = 0.7;
    g.add(d);
  }
  for (const it of items) {
    const s = makeSign(it.code, { arg: it.arg, size: it.size || 1.0, overhead: true, poleH: h - 1.65 });
    s.position.x = it.x;
    g.add(s);
  }
  return g;
}

/** Reversible lane signal (shows red ✕ or green ↓). set('x' | 'down' | 'off'). Faces +Z. */
export function makeLaneSignal() {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.22), mat.std(0x15171a, 0.6));
  g.add(box);
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.54), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
  face.position.z = 0.115;
  g.add(face);
  const api = {
    group: g,
    set(state) {
      x.fillStyle = '#050505'; x.fillRect(0, 0, 256, 256);
      x.lineCap = 'round'; x.lineWidth = 30;
      if (state === 'x') {
        x.strokeStyle = '#ff2a1a';
        x.beginPath(); x.moveTo(60, 60); x.lineTo(196, 196); x.moveTo(196, 60); x.lineTo(60, 196); x.stroke();
      } else if (state === 'down') {
        x.strokeStyle = '#2bf07a'; x.fillStyle = '#2bf07a';
        x.beginPath(); x.moveTo(128, 40); x.lineTo(128, 170); x.stroke();
        x.beginPath(); x.moveTo(70, 150); x.lineTo(186, 150); x.lineTo(128, 220); x.closePath(); x.fill();
      }
      t.needsUpdate = true;
    }
  };
  api.set('off');
  return api;
}

/** Draws a sign on its own 512×512 canvas (transparent outside the sign) — used by the 2D sign sheets. */
export function drawSignCanvas(code, arg) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  if (!DRAW[code]) throw new Error('no sign ' + code);
  const shape = DRAW[code](g, arg);
  return { canvas: c, shape };
}
export function signCodes() { return Object.keys(DRAW); }
/** Lets extra modules (kit-signs-more.js) add sign drawings; they get the same helpers. */
export function registerSigns(make) { Object.assign(DRAW, make({ arrow, warn, ring, car, RED, BLUE, YEL, WHITE, BLACK, arrowPoly, headTri, strokePath, dashes, bluePanel })); }
