/* PureSpace 3D engine — CSS 3D rooms, units in cm. x right, y down (floor y=0), z toward viewer. */
const S = 600, RH = 280, N = 6;
function shade(hex, p) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = p < 0 ? 0 : 255, a = Math.abs(p);
  r = Math.round(r + (t - r) * a); g = Math.round(g + (t - g) * a); b = Math.round(b + (t - b) * a);
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}
const WALLFX = 'linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,0) 40%,rgba(0,0,0,.07) 85%,rgba(0,0,0,.14))';
const SKY = 'linear-gradient(180deg,#9cc6df 0%,#d8eaf2 55%,#c7dbc0 56%,#a9c49a 100%)';
const GLOW = (c, a) => 'radial-gradient(closest-side,rgba(' + c + ',' + a + '),rgba(' + c + ',0))';
const WARM = '255,214,160';

class Room {
  constructor(i) { this.ox = i * S; this.o = []; }
  face(w, h, x, y, z, rot, bg, extra) {
    this.o.push('<i class="f' + (this.cls || '') + '" style="width:' + w + 'px;height:' + h + 'px;margin:' + (-h / 2) + 'px 0 0 ' + (-w / 2) + 'px;background:' + bg + ';transform:translate3d(' + (x + this.ox) + 'px,' + y + 'px,' + z + 'px) ' + (rot || '') + ';' + (extra || '') + '"></i>');
  }
  tface(w, h, x, y, z, rot, bg, tw, th) {
    const nx = Math.ceil(w / tw), ny = Math.ceil(h / th), cw = w / nx, ch = h / ny;
    for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) {
      const lx = -w / 2 + cw * (a + .5), ly = -h / 2 + ch * (b + .5);
      let dx = lx, dy = ly, dz = 0;
      if (rot === 'rotateY(180deg)') dx = -lx; else if (rot === 'rotateY(90deg)') { dx = 0; dz = -lx; } else if (rot === 'rotateY(-90deg)') { dx = 0; dz = lx; }
      else if (rot === 'rotateX(90deg)') { dy = 0; dz = ly; } else if (rot === 'rotateX(-90deg)') { dy = 0; dz = -ly; }
      this.face(cw + .6, ch + .6, x + dx, y + dy, z + dz, rot, bg, 'background-position:' + (-cw * a) + 'px ' + (-ch * b) + 'px;background-size:' + (ny > 1 ? 'auto' : w + 'px ' + h + 'px'));
    }
  }
  floor(x, z, w, d, bg, y, extra) { this.face(w, d, x, y === undefined ? 0 : y, z, 'rotateX(90deg)', bg, extra); }
  ceil(x, z, w, d, bg) { this.face(w, d, x, -RH, z, 'rotateX(-90deg)', bg); }
  back(x, y, w, h, bg, z, extra) { this.face(w, h, x, y, z === undefined ? -249 : z, '', bg, extra); }
  front(x, y, w, h, bg, z) { this.face(w, h, x, y, z === undefined ? 249 : z, 'rotateY(180deg)', bg); }
  left(z, y, w, h, bg, x, extra) { this.face(w, h, x === undefined ? -299 : x, y, z, 'rotateY(90deg)', bg, extra); }
  right(z, y, w, h, bg, x, extra) { this.face(w, h, x === undefined ? 299 : x, y, z, 'rotateY(-90deg)', bg, extra); }
  box(cx, cz, w, h, d, col, e, opt) {
    e = e || 0; opt = opt || {}; const y0 = -e, cy = y0 - h / 2;
    this.face(w, d, cx, y0 - h, cz, 'rotateX(90deg)', opt.top || shade(col, .16));
    this.face(w, h, cx, cy, cz + d / 2, '', opt.front || col);
    this.face(w, h, cx, cy, cz - d / 2, 'rotateY(180deg)', opt.back || shade(col, -.3));
    this.face(d, h, cx - w / 2, cy, cz, 'rotateY(-90deg)', opt.left || shade(col, -.14));
    this.face(d, h, cx + w / 2, cy, cz, 'rotateY(90deg)', opt.right || shade(col, -.22));
    if (e > 4 || opt.bottom) this.face(w, d, cx, y0, cz, 'rotateX(-90deg)', shade(col, -.35));
  }
  shadow(cx, cz, w, d, a) { this.floor(cx, cz, w, d, 'radial-gradient(closest-side,rgba(20,16,12,' + (a || .32) + '),rgba(20,16,12,0))', -0.6); }
  glow(x, z, w, d, a, y) { this.floor(x, z, w, d, GLOW(WARM, a || .35), y === undefined ? -0.8 : y); }
  spot(x, z) { this.ceil(x, z, 70, 70, 'radial-gradient(circle,#fff 0 9px,rgba(255,240,215,.75) 11px,rgba(255,240,215,0) 34px)'); }
  plant(cx, cz, s, e) {
    s = s || 1; e = e || 0;
    this.box(cx, cz, 34 * s, 34 * s, 34 * s, '#d8d2c8', e);
    const h = 90 * s, y = -e - 34 * s - h / 2 + 8;
    const leaf = 'radial-gradient(ellipse 30% 22% at 30% 30%,#6f9158 60%,transparent 62%),radial-gradient(ellipse 26% 30% at 68% 26%,#4f6b3f 60%,transparent 62%),radial-gradient(ellipse 34% 24% at 50% 55%,#5d7d4a 60%,transparent 62%),radial-gradient(ellipse 22% 26% at 24% 70%,#3f5a32 60%,transparent 62%),radial-gradient(ellipse 24% 22% at 76% 66%,#6a8c52 60%,transparent 62%)';
    this.face(80 * s, h, cx, y, cz, '', leaf, 'backface-visibility:visible');
    this.face(80 * s, h, cx, y, cz, 'rotateY(90deg)', leaf, 'backface-visibility:visible');
    this.shadow(cx, cz, 70 * s, 70 * s, .25);
  }
  win(face, a, y, w, h, x) {
    const bg = 'linear-gradient(90deg,transparent calc(50% - 3px),#2b2f33 calc(50% - 3px) calc(50% + 3px),transparent calc(50% + 3px)),' + SKY;
    const ex = 'border:7px solid #2b2f33;box-sizing:border-box;box-shadow:0 0 0 4px #f4f1ec';
    this[face](a, y, w, h, bg, x, ex);
  }
  walls(i, o) {
    const wall = o.wall, wb = WALLFX + ',' + (o.wallTex ? o.wallTex + ',' : '') + wall, base = 'linear-gradient(0deg,' + (o.trim || '#d8d0c3') + ' 0 9px,transparent 9px),';
    this.tface(600, 500, 0, 0, 0, 'rotateX(90deg)', o.floor, 100, 100);
    if (!o.noCeil) this.tface(600, 500, 0, -RH, 0, 'rotateX(-90deg)', '#f3f0ea', 150, 125);
    if (!o.noBack) this.tface(600, 280, 0, -140, -249, '', base + WALLFX + ',' + (o.backTex ? o.backTex + ',' : '') + (o.backWall || wall), 100, 280);
    this.tface(600, 280, 0, -140, 249, 'rotateY(180deg)', base + wb, 100, 280);
    const side = (fn, door, col) => {
      const bg = base + WALLFX + ',' + (o.wallTex ? o.wallTex + ',' : '') + col, X = fn === 'left' ? -299 : 299, R = fn === 'left' ? 'rotateY(90deg)' : 'rotateY(-90deg)';
      if (!door) { this.tface(500, 280, X, -140, 0, R, bg, 100, 280); return; }
      this.tface(375, 280, X, -140, -62.5, R, bg, 100, 280); this.face(15, 280, X, -140, 242.5, R, bg);
      this.face(110, 70, X, -245, 180, R, WALLFX + ',' + col);
    };
    if (!o.noDoor) {
      this.front(-190, -105, 100, 210, 'linear-gradient(90deg,transparent 84%,#c9b9a6 84% 86%,transparent 86%),repeating-linear-gradient(0deg,#9a6a40 0 4px,#8f6139 4px 5px)', 248.5);
      this.front(-190, -108, 116, 218, '#2b2f33', 248.8);
      this.front(-115, -120, 8, 12, '#f4f1ec', 248.5);
      this.front(120, -150, 150, 100, 'linear-gradient(135deg,' + (o.art || '#c98a52') + ',#efe9df 70%)', 248.5);
      this.front(120, -150, 160, 110, '#2b2f33', 248.8);
    }
    side('left', i > 0, o.leftWall || wall); side('right', i < N - 1, o.rightWall || wall);
  }
  html() { return this.o.join(''); }
}

const OAK = 'repeating-linear-gradient(0deg,transparent 0 118px,rgba(60,35,15,.12) 118px 120px),repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 28px,rgba(60,35,15,.16) 28px 30px,transparent 30px 58px,rgba(60,35,15,.16) 58px 60px),';
const ROOMS = [
  { key: 'living', name: 'Living room', title: 'Timber & charcoal living room', text: 'A slatted oak feature wall, low charcoal sofa and soft daylight from a wide window — calm, warm and made for long evenings.', palette: ['#3a3f44', '#9a6a40', '#ece5da', '#4f6b3f'], materials: ['Oak slat feature wall', 'Performance-fabric sofa', 'Matte charcoal TV unit', 'Warm 2700K layered lighting'],
    build(r, i) {
      r.walls(i, { wall: '#ece5da', floor: OAK + '#b88a5f' });
      r.back(-190, -140, 160, 280, 'repeating-linear-gradient(90deg,#9a6a40 0 9px,#5e3f25 9px 15px)', -248.5);
      r.glow(-190, -230, 220, 70, .45); r.back(-190, -150, 200, 260, GLOW(WARM, .3), -248);
      r.win('back', 90, -155, 210, 140); r.glow(90, -120, 260, 200, .3);
      r.floor(0, -40, 330, 210, 'linear-gradient(#cfc3b2,#cfc3b2) 50%/88% 84% no-repeat,#e6ddcf', -0.5);
      r.shadow(0, -195, 310, 130); r.box(0, -195, 260, 40, 95, '#3a3f44'); r.box(0, -236, 260, 95, 22, '#33383d');
      r.box(-141, -195, 22, 60, 95, '#30353a'); r.box(141, -195, 22, 60, 95, '#30353a');
      r.box(-64, -186, 124, 12, 76, '#474d53', 40); r.box(64, -186, 124, 12, 76, '#474d53', 40);
      r.box(-64, -218, 118, 44, 16, '#4d535a', 52); r.box(64, -218, 118, 44, 16, '#4d535a', 52);
      r.box(-100, -204, 34, 30, 10, '#c98a52', 52); r.box(100, -204, 34, 30, 10, '#8f9e86', 52);
      r.shadow(0, -40, 170, 100); r.box(0, -40, 130, 28, 64, '#6e4a2c'); r.box(0, -40, 146, 5, 78, '#b07a49', 28);
      r.box(-34, -40, 22, 20, 22, '#efece6', 33); r.box(26, -40, 44, 6, 30, '#4f6b3f', 33);
      r.shadow(-272, -20, 80, 260); r.box(-272, -20, 46, 42, 230, '#2b2f33', 0, { right: 'repeating-linear-gradient(90deg,#2b2f33 0 75px,#1d2023 75px 77px)' });
      r.left(-20, -135, 170, 96, 'linear-gradient(135deg,#1b1f23,#0e1012 60%,#22272c)', -298.5, 'border:3px solid #0b0c0d;box-sizing:border-box');
      r.shadow(205, 20, 120, 120); r.box(205, 20, 80, 40, 82, '#9a5a2a'); r.box(238, 20, 16, 86, 82, '#87491f');
      r.plant(252, -205, 1.25);
      r.shadow(-252, -218, 60, 60); r.box(-252, -218, 4, 160, 4, '#2b2f33'); r.box(-252, -218, 44, 32, 44, '#f6ead6', 150);
      r.right(-60, -165, 120, 84, 'radial-gradient(circle at 30% 60%,#c98a52 0 22%,transparent 23%),radial-gradient(circle at 68% 38%,#4f6b3f 0 18%,transparent 19%),#efe9df', 298.5, 'border:5px solid #2b2f33;box-sizing:border-box');
      [[-150, -100], [150, -100], [-150, 120], [150, 120]].forEach(([x, z]) => r.spot(x, z));
    } },
  { key: 'kitchen', name: 'Kitchen', title: 'Matte black modular kitchen', text: 'Handle-less charcoal cabinets, a timber island with breakfast seating and warm pendants over the worktop.', palette: ['#2b2f33', '#9a6a40', '#efece6', '#c98a52'], materials: ['Handle-less matte shutters', 'Quartz-look counters', 'Island with breakfast seating', 'Pendant task lighting'],
    build(r, i) {
      r.walls(i, { wall: '#e8e6e2', floor: 'repeating-conic-gradient(#d4cfc7 0 25%,#c8c2b9 0 50%) 0 0/60px 60px' });
      r.back(0, -141, 580, 97, 'repeating-linear-gradient(0deg,#e2dbd0 0 22px,#cabfae 22px 24px),#e2dbd0', -248.5);
      r.win('back', 35, -215, 150, 92);
      const shut = 'repeating-linear-gradient(90deg,#2b2f33 0 70px,#1c1f22 70px 72px)';
      r.shadow(0, -215, 600, 90); r.box(0, -218, 580, 88, 60, '#2b2f33', 0, { front: shut });
      r.box(0, -216, 586, 5, 66, '#ebe7e0', 88, { top: 'linear-gradient(90deg,#efece6,#e3ded5)' });
      r.floor(-150, -220, 62, 46, 'repeating-linear-gradient(90deg,#1c1f22 0 29px,#3a3f44 29px 31px)', -93.5);
      r.floor(130, -222, 64, 40, 'linear-gradient(#9aa0a6,#c9ccd0)', -93.5, 'border-radius:6px');
      r.box(-185, -232, 220, 80, 36, '#2b2f33', 190, { front: shut }); r.box(205, -232, 170, 80, 36, '#2b2f33', 190, { front: shut });
      r.back(35, -120, 440, 60, GLOW(WARM, .35), -247.5);
      r.shadow(255, 40, 110, 110); r.box(255, 40, 80, 210, 76, '#c9ccd0', 0, { left: 'linear-gradient(0deg,transparent 0 64%,#9aa0a6 64% 65%,transparent 65%),linear-gradient(90deg,#d7dade,#bfc3c8)' });
      r.shadow(0, -10, 300, 160); r.box(0, -10, 240, 86, 110, '#9a6a40', 0, { front: 'repeating-linear-gradient(90deg,#9a6a40 0 10px,#7d5532 10px 14px)' });
      r.box(0, -10, 264, 5, 128, '#efece6', 86, { top: 'linear-gradient(135deg,#f4f1ec,#e3ded5)' });
      [-70, 70].forEach((x) => { r.box(x, -10, 1.5, 96, 1.5, '#2b2f33', 184); r.box(x, -10, 32, 24, 32, '#c98a52', 160); r.glow(x, -10, 130, 110, .5, -91.6); });
      r.box(-24, -10, 34, 12, 34, '#4f6b3f', 91); r.box(40, -10, 40, 4, 26, '#2b2f33', 91);
      [-80, 0, 80].forEach((x) => { r.shadow(x, 78, 50, 50, .25); r.box(x, 78, 6, 56, 6, '#2b2f33'); r.box(x, 78, 36, 6, 36, '#3a3f44', 56); });
      r.plant(-262, -226, .55, 93);
      [[-150, -60], [150, -60], [-150, 140], [150, 140]].forEach(([x, z]) => r.spot(x, z));
    } },
  { key: 'bedroom', name: 'Bedroom', title: 'Quiet master suite', text: 'A sage feature wall, upholstered headboard, linen layers and a full-height timber wardrobe that hides the clutter.', palette: ['#8f9e86', '#5c636a', '#b98a5e', '#f4f1ec'], materials: ['Upholstered headboard', 'Full-height oak wardrobe', 'Linen and wool textures', 'Bedside reading lamps'],
    build(r, i) {
      r.walls(i, { wall: '#e6e0d8', backWall: '#8f9e86', floor: OAK + '#a87d55' });
      r.win('left', -60, -150, 180, 140); r.glow(-200, -60, 200, 240, .28);
      r.floor(0, -90, 330, 260, 'repeating-linear-gradient(90deg,#c9b9a6 0 12px,#bfae99 12px 14px)', -0.5);
      r.box(0, -243, 262, 140, 12, '#5c636a', 0, { front: 'repeating-linear-gradient(90deg,#5c636a 0 40px,#4d545a 40px 43px)' });
      r.shadow(0, -130, 270, 260); r.box(0, -130, 222, 38, 222, '#d8cfc2'); r.box(0, -130, 212, 20, 212, '#f4f1ec', 38);
      r.box(0, -80, 218, 8, 130, '#4f6b3f', 58, { top: 'repeating-linear-gradient(0deg,#56744a 0 8px,#4f6b3f 8px 10px)' });
      r.box(-50, -214, 80, 15, 38, '#ffffff', 58); r.box(50, -214, 80, 15, 38, '#ffffff', 58);
      [-168, 168].forEach((x) => { r.shadow(x, -225, 70, 60); r.box(x, -225, 50, 48, 44, '#9a6a40'); r.box(x, -225, 6, 18, 6, '#2b2f33', 48); r.box(x, -225, 28, 24, 28, '#f6ead6', 66); r.back(x, -100, 170, 190, GLOW(WARM, .42), -248); });
      r.back(0, -205, 120, 70, 'linear-gradient(135deg,#c98a52,#e9dcc8 60%,#f4f1ec)', -248.5, 'border:4px solid #f4f1ec;box-sizing:border-box');
      r.shadow(266, 60, 90, 260); r.box(266, 60, 64, 240, 240, '#b98a5e', 0, { left: 'linear-gradient(90deg,transparent calc(50% - 1px),#7d5532 calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px)),repeating-linear-gradient(90deg,#b98a5e 0 6px,#ad7f53 6px 7px)' });
      r.shadow(0, 40, 180, 60); r.box(0, 40, 150, 40, 40, '#9a5a2a');
      r.plant(-255, 150, 1);
      [[-150, 0], [150, 0]].forEach(([x, z]) => r.spot(x, z));
    } },
  { key: 'bathroom', name: 'Bathroom', title: 'Stone & timber bathroom', text: 'Floating timber vanity, a walk-in glass shower and stacked tiles in warm stone tones.', palette: ['#f1efea', '#9a6a40', '#bdb7ae', '#2b2f33'], materials: ['Floating oak vanity', 'Frameless glass shower', 'Stacked stone-look tiles', 'Anti-fog backlit mirror'],
    build(r, i) {
      const tile = 'repeating-linear-gradient(0deg,transparent 0 29px,#d4cec5 29px 30px),repeating-linear-gradient(90deg,transparent 0 89px,#d4cec5 89px 90px)';
      r.walls(i, { wall: '#f1efea', wallTex: tile, backTex: tile, floor: 'repeating-linear-gradient(0deg,transparent 0 59px,#aaa398 59px 60px),repeating-linear-gradient(90deg,transparent 0 59px,#aaa398 59px 60px),#bdb7ae', trim: '#bdb7ae' });
      r.left(-150, -215, 120, 50, 'linear-gradient(#f4f7f8,#dde6ea)', -298.5, 'border:5px solid #2b2f33;box-sizing:border-box');
      r.shadow(-130, -225, 190, 70, .2); r.box(-130, -225, 160, 48, 50, '#9a6a40', 34, { front: 'linear-gradient(90deg,transparent calc(50% - 1px),#6e4a2c calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px)),#9a6a40' });
      r.box(-130, -224, 166, 5, 54, '#f4f1ec', 82); r.box(-130, -228, 52, 10, 36, '#ffffff', 87);
      r.back(-130, -175, 120, 92, 'linear-gradient(135deg,#e7ecee,#b9c3c8 45%,#f3f6f7 52%,#c7d0d4)', -248.5, 'border-radius:12px;box-shadow:0 0 26px 6px rgba(255,236,200,.55)');
      r.shadow(30, -215, 60, 80, .2); r.box(30, -222, 40, 38, 50, '#ffffff'); r.box(30, -240, 42, 40, 16, '#ffffff', 38);
      r.floor(210, -160, 170, 170, 'repeating-linear-gradient(0deg,#9a948a 0 3px,#a8a297 3px 20px)', -0.5);
      r.face(180, 220, 125, -110, -160, 'rotateY(90deg)', 'linear-gradient(110deg,rgba(220,236,240,.28),rgba(255,255,255,.5) 40%,rgba(220,236,240,.22) 60%)', 'backface-visibility:visible;border-top:4px solid #2b2f33;box-sizing:border-box');
      r.box(250, -232, 4, 70, 4, '#9aa0a6', 175); r.box(250, -215, 30, 4, 30, '#9aa0a6', 205);
      r.left(40, -130, 70, 6, '#9aa0a6', -297); r.left(40, -95, 54, 70, 'linear-gradient(#c98a52,#b77a45)', -296);
      r.floor(-130, -150, 110, 60, '#4f6b3f', -0.5, 'border-radius:8px');
      r.plant(-262, 160, .8);
      [[-120, -60], [120, 60]].forEach(([x, z]) => r.spot(x, z));
    } },
  { key: 'office', name: 'Home office', title: 'Focused home studio', text: 'A deep blue-grey wall, built-in oak desk, felt acoustic panels and a tall library shelf.', palette: ['#3d4a52', '#b07a49', '#e8e3da', '#c98a52'], materials: ['Built-in oak desk', 'Felt acoustic panels', 'Cable-managed storage', 'Task + ambient lighting'],
    build(r, i) {
      r.walls(i, { wall: '#eae6df', backWall: '#3d4a52', floor: OAK + '#c29a6e' });
      r.win('right', -180, -150, 100, 140); r.glow(200, -180, 160, 200, .25);
      r.floor(0, -110, 250, 190, 'linear-gradient(#cfc5b6,#cfc5b6) 50%/86% 80% no-repeat,#e8e3da', -0.5);
      r.shadow(0, -215, 300, 90); r.box(-135, -215, 6, 74, 64, '#2b2f33'); r.box(135, -215, 6, 74, 64, '#2b2f33');
      r.box(95, -215, 60, 62, 60, '#e8e3da'); r.box(0, -215, 284, 5, 72, '#b07a49', 74);
      r.box(0, -232, 8, 24, 8, '#2b2f33', 79); r.box(0, -232, 96, 54, 4, '#15181b', 100, { front: 'linear-gradient(135deg,#2a3a48,#14181c 60%,#253038)' });
      r.box(-75, -205, 36, 2, 24, '#9aa0a6', 79);
      r.box(-122, -228, 4, 40, 4, '#2b2f33', 79); r.box(-122, -228, 22, 12, 22, '#c98a52', 119); r.glow(-122, -215, 110, 80, .5, -79.5);
      r.shadow(0, -140, 80, 80, .3); r.box(0, -140, 8, 42, 8, '#5c636a'); r.box(0, -140, 56, 10, 52, '#2b2f33', 42); r.box(0, -115, 52, 62, 8, '#2b2f33', 52);
      [[-200, 150], [-200, 195]].forEach(([x, e]) => r.box(x, -238, 120, 4, 22, '#b07a49', e));
      [['#c98a52', -235, 20], ['#efece6', -218, 26], ['#4f6b3f', -204, 22], ['#9a5a2a', -170, 30]].forEach(([c, x, h]) => r.box(x, -238, 12, h, 18, c, 154));
      const fp = ['#c98a52', '#8f9e86', '#d8cfc2'];
      [-150, -90, -30, 30].forEach((z, a) => [-200, -140].forEach((y, b) => r.left(z, y, 54, 54, fp[(a + b) % 3], -298.5, 'border-radius:4px')));
      r.shadow(266, 40, 90, 200); r.box(266, 40, 60, 210, 170, '#efece6', 0, { left: 'repeating-linear-gradient(0deg,#efece6 0 6px,transparent 6px 52px),repeating-linear-gradient(90deg,#c98a52 0 14px,#4f6b3f 14px 26px,#3d4a52 26px 36px,#e3d6c4 36px 50px,#9a5a2a 50px 60px)' });
      r.plant(-255, 150, 1.1);
      [[-150, -40], [150, -40], [0, 140]].forEach(([x, z]) => r.spot(x, z));
    } },
  { key: 'balcony', name: 'Balcony', title: 'Planted balcony lounge', text: 'Timber decking, a frameless glass railing, built-in planters and an open pergola — an outdoor room for slow mornings.', palette: ['#2b2f33', '#8a5a34', '#4f6b3f', '#efece6'], materials: ['Weatherproof timber deck', 'Frameless glass railing', 'Built-in planters', 'Pergola with string lights'],
    build(r, i) {
      r.walls(i, { wall: '#2b2f33', rightWall: '#2b2f33', floor: 'repeating-linear-gradient(90deg,#8a5a34 0 18px,#6e4529 18px 20px)', noBack: true, noCeil: true, trim: '#1c1f22' });
      r.left(-150, -140, 180, 280, 'repeating-linear-gradient(0deg,#b07a49 0 16px,#8a5a34 16px 18px)', -298.5);
      r.cls = ' bd';
      r.back(0, -300, 1500, 900, 'radial-gradient(ellipse 16% 12% at 14% 66%,#58794a 60%,transparent 62%),radial-gradient(ellipse 12% 10% at 30% 67%,#4f6b3f 60%,transparent 62%),radial-gradient(ellipse 18% 11% at 70% 66%,#5d7d4a 60%,transparent 62%),radial-gradient(ellipse 12% 9% at 86% 67%,#6f9158 60%,transparent 62%),radial-gradient(ellipse 60% 14% at 50% 74%,#8fb07c 60%,transparent 62%),linear-gradient(180deg,#8fbedb 0%,#cfe5ef 58%,#e8efe6 64%,#9fbf8e 72%,#7fa36e 100%)', -700, 'backface-visibility:visible');
      r.face(1500, 1400, 0, -620, -100, 'rotateX(-90deg)', 'radial-gradient(ellipse at 50% 80%,#d6eaf3,#9cc6df 70%)', 'backface-visibility:visible');
      r.cls = '';
      r.face(600, 105, 0, -52, -250, '', 'linear-gradient(110deg,rgba(220,236,240,.25),rgba(255,255,255,.45) 45%,rgba(220,236,240,.2) 60%)', 'backface-visibility:visible');
      r.box(0, -250, 600, 5, 8, '#2b2f33', 105);
      for (let x = -270; x <= 270; x += 60) r.box(x, 0, 8, 10, 500, '#6e4529', 268);
      for (let x = -240; x <= 240; x += 80) r.face(14, 14, x, -258, -60 + (x % 160 === 0 ? 40 : 0), '', 'radial-gradient(circle,#fff6d8 0 3px,rgba(255,220,150,.7) 4px,rgba(255,220,150,0) 7px)', 'border-radius:50%;backface-visibility:visible');
      [-200, 200].forEach((x) => { r.shadow(x, -215, 150, 60); r.box(x, -215, 120, 48, 40, '#2b2f33'); r.plant(x - 30, -215, .9, 14); r.plant(x + 30, -215, .7, 14); });
      r.floor(0, -30, 300, 200, 'repeating-linear-gradient(90deg,#efece6 0 22px,#d9cfc0 22px 44px)', -0.5);
      [-110, 110].forEach((x) => { r.shadow(x, -20, 90, 150); r.box(x, -20, 70, 28, 130, '#efece6'); r.box(x, -80, 70, 40, 12, '#e3ded5', 28); });
      r.shadow(0, -20, 70, 70); r.box(0, -20, 50, 38, 50, '#b07a49'); r.box(0, -20, 18, 12, 18, '#4f6b3f', 38);
      r.plant(255, 160, 1.15);
    } }
];

function buildWorld(world) {
  ROOMS.forEach((rm, i) => {
    const r = new Room(i); rm.build(r, i);
    const d = document.createElement('div'); d.className = 'rm'; d.dataset.i = i; d.innerHTML = r.html(); world.appendChild(d);
  });
  return [...world.children];
}

class Cam {
  constructor(stage, world) {
    this.stage = stage; this.world = world; this.rooms = buildWorld(world);
    this.x = 0; this.y = -160; this.z = 100; this.yaw = 0; this.pitch = -4; this.fov = 1; this.vis = -1;
  }
  persp() { const w = this.stage.clientWidth || 800, h = this.stage.clientHeight || 600; return Math.max(w * (this.base || .55), h * .4) * this.fov; }
  show(set) {
    const key = set.join(',');
    if (key === this.vis) return; this.vis = key;
    this.rooms.forEach((el, i) => { el.style.display = set.includes(i) ? '' : 'none'; });
  }
  apply() {
    const sky = this.x > 4 * S + 240;
    if (sky !== this.sky) { this.sky = sky; this.world.querySelectorAll('.bd').forEach((e) => { e.style.visibility = sky ? '' : 'hidden'; }); }
    const P = this.persp();
    this.stage.style.perspective = P + 'px';
    this.world.style.transform = 'translateZ(' + P + 'px) rotateX(' + this.pitch + 'deg) rotateY(' + this.yaw + 'deg) translate3d(' + (-this.x) + 'px,' + (-this.y) + 'px,' + (-this.z) + 'px)';
  }
}
