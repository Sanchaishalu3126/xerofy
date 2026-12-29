/* ==========================================================================
   XEROFY — Smart Printing Platform Prototype Engine
   Tagline: Upload. Customize. Print. Collect.
   Modular Frontend-Only Demo with localStorage Persistence
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'xerofy_demo_state_v1';
  const API_BASE = 'http://10.67.225.249:8000';
  async function api(path, options = {}) {
    const token = localStorage.getItem('xerofy_api_token');
    const headers = { ...(options.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
    const response = await fetch(API_BASE + path, { ...options, headers });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.detail || 'Backend request failed');
    return data;
  }

  /* ------------------------------------------------------------------------
     1. INLINE SVG ICON LIBRARY (Zero External Dependencies)
     ------------------------------------------------------------------------ */
  const ICONS = {
    home: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>`,
    orders: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    profile: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    upload: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
    shop: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    qr: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3"/></svg>`,
    printer: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>`,
    price: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
    inbox: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`,
    pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    star: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    heart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    heartFill: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    eye: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/></svg>`,
    check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    download: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    share: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    chevron: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    clock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    wallet: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h.01M2 10h20"/></svg>`,
    store: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    spark: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
  };

  /* ------------------------------------------------------------------------
     2. PURE-JS SCANNABLE QR CODE GENERATOR (Byte Mode, ECC-L, Versions 1–6)
     Generates genuine ISO/IEC 18004 QR matrices with zero external deps!
     ------------------------------------------------------------------------ */
  const QR = (() => {
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);
    const polyMul = (p, q) => {
      const r = new Uint8Array(p.length + q.length - 1);
      for (let i = 0; i < p.length; i++)
        for (let j = 0; j < q.length; j++) r[i + j] ^= gfMul(p[i], q[j]);
      return r;
    };
    const rsGen = (deg) => {
      let g = new Uint8Array([1]);
      for (let i = 0; i < deg; i++) g = polyMul(g, new Uint8Array([1, EXP[i]]));
      return g;
    };
    const rsEncode = (data, ecLen) => {
      const gen = rsGen(ecLen);
      const buf = new Uint8Array(data.length + ecLen);
      buf.set(data);
      for (let i = 0; i < data.length; i++) {
        const f = buf[i];
        if (f !== 0) for (let j = 0; j < gen.length; j++) buf[i + j] ^= gfMul(gen[j], f);
      }
      return buf.slice(data.length);
    };

    // Version table for ECC Level L (single block up to V5, 2 blocks on V6)
    const SPECS = {
      1: { size: 21, dataBytes: 19, ecBytes: 7, blocks: 1, align: [] },
      2: { size: 25, dataBytes: 34, ecBytes: 10, blocks: 1, align: [6, 18] },
      3: { size: 29, dataBytes: 55, ecBytes: 15, blocks: 1, align: [6, 22] },
      4: { size: 33, dataBytes: 80, ecBytes: 20, blocks: 1, align: [6, 26] },
      5: { size: 37, dataBytes: 108, ecBytes: 26, blocks: 1, align: [6, 30] },
      6: { size: 41, dataBytes: 136, ecBytes: 18, blocks: 2, align: [6, 34] }
    };

    const getBchFormat = (data) => {
      let d = data << 10;
      const g = 0b10100110111;
      for (let i = 14; i >= 10; i--) if ((d >> i) & 1) d ^= g << (i - 10);
      return ((data << 10) | d) ^ 0b101010000010010;
    };

    function encode(text) {
      const bytes = Array.from(new TextEncoder().encode(text));
      let ver = 1;
      while (ver <= 6 && bytes.length + 2 > SPECS[ver].dataBytes) ver++;
      if (ver > 6) {
        // Trim overly long URLs gracefully for prototype
        return encode(text.slice(0, 120));
      }
      const spec = SPECS[ver];
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
      };
      pushBits(0b0100, 4); // Byte mode
      pushBits(bytes.length, 8);
      bytes.forEach((b) => pushBits(b, 8));
      const maxBits = spec.dataBytes * 8;
      pushBits(0, Math.min(4, maxBits - bits.length));
      while (bits.length % 8 !== 0) bits.push(0);
      const data = [];
      for (let i = 0; i < bits.length; i += 8) {
        let b = 0;
        for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
        data.push(b);
      }
      const pads = [0xec, 0x11];
      let pi = 0;
      while (data.length < spec.dataBytes) data.push(pads[pi++ % 2]);

      // Split into RS blocks & interleave
      const blockSize = spec.dataBytes / spec.blocks;
      const dBlocks = [];
      const eBlocks = [];
      for (let b = 0; b < spec.blocks; b++) {
        const slice = new Uint8Array(data.slice(b * blockSize, (b + 1) * blockSize));
        dBlocks.push(slice);
        eBlocks.push(rsEncode(slice, spec.ecBytes));
      }
      const stream = [];
      for (let i = 0; i < blockSize; i++) dBlocks.forEach((blk) => stream.push(blk[i]));
      for (let i = 0; i < spec.ecBytes; i++) eBlocks.forEach((blk) => stream.push(blk[i]));

      const N = spec.size;
      const mat = Array.from({ length: N }, () => new Int8Array(N).fill(-1));
      const res = Array.from({ length: N }, () => new Uint8Array(N));

      const setMod = (r, c, v, isRes = true) => {
        if (r < 0 || r >= N || c < 0 || c >= N) return;
        mat[r][c] = v ? 1 : 0;
        if (isRes) res[r][c] = 1;
      };

      const placeFinder = (r0, c0) => {
        for (let r = -1; r <= 7; r++) {
          for (let c = -1; c <= 7; c++) {
            const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
            const dark =
              inside &&
              (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
            setMod(r0 + r, c0 + c, dark ? 1 : 0, true);
          }
        }
      };

      placeFinder(0, 0);
      placeFinder(0, N - 7);
      placeFinder(N - 7, 0);

      // Alignment patterns
      const ap = spec.align;
      for (let i = 0; i < ap.length; i++) {
        for (let j = 0; j < ap.length; j++) {
          const ar = ap[i], ac = ap[j];
          if ((ar === 6 && ac === 6) || (ar === 6 && ac === N - 7) || (ar === N - 7 && ac === 6)) continue;
          for (let r = -2; r <= 2; r++)
            for (let c = -2; c <= 2; c++)
              setMod(ar + r, ac + c, Math.max(Math.abs(r), Math.abs(c)) !== 1 ? 1 : 0, true);
        }
      }

      // Timing patterns
      for (let i = 8; i < N - 8; i++) {
        setMod(6, i, i % 2 === 0 ? 1 : 0, true);
        setMod(i, 6, i % 2 === 0 ? 1 : 0, true);
      }

      // Dark module + reserve format info
      setMod(N - 8, 8, 1, true);
      for (let i = 0; i < 9; i++) {
        if (!res[8][i]) setMod(8, i, 0, true);
        if (!res[i][8]) setMod(i, 8, 0, true);
      }
      for (let i = 0; i < 8; i++) {
        if (!res[8][N - 1 - i]) setMod(8, N - 1 - i, 0, true);
        if (!res[N - 1 - i][8]) setMod(N - 1 - i, 8, 0, true);
      }

      // Place data bits in zig-zag
      const allBits = [];
      stream.forEach((byte) => {
        for (let i = 7; i >= 0; i--) allBits.push((byte >> i) & 1);
      });
      let bitIdx = 0;
      let upward = true;
      for (let col = N - 1; col >= 1; col -= 2) {
        if (col === 6) col--;
        for (let i = 0; i < N; i++) {
          const row = upward ? N - 1 - i : i;
          for (let dc = 0; dc < 2; dc++) {
            const c = col - dc;
            if (!res[row][c]) {
              const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
              // Apply mask 0: (row + col) % 2 === 0
              mat[row][c] = bit ^ ((row + c) % 2 === 0 ? 1 : 0);
            }
          }
        }
        upward = !upward;
      }

      // Format info for ECC Level L (01) + Mask 0 (000) -> 01000
      const fmt = getBchFormat(0b01000);
      for (let i = 0; i < 15; i++) {
        const bit = (fmt >> i) & 1;
        if (i < 6) mat[i][8] = bit;
        else if (i < 8) mat[i + 1][8] = bit;
        else mat[N - 15 + i][8] = bit;

        if (i < 8) mat[8][N - 1 - i] = bit;
        else if (i < 9) mat[8][15 - i] = bit;
        else mat[8][14 - i] = bit;
      }
      return mat;
    }

    function toSVG(text, fg = '#2E1065', bg = '#FFFFFF', quiet = 3) {
      const m = encode(text);
      const n = m.length;
      const total = n + quiet * 2;
      let rects = '';
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (m[r][c] === 1) {
            rects += `<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1" rx="0.16"/>`;
          }
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="geometricPrecision"><rect width="${total}" height="${total}" fill="${bg}"/><g fill="${fg}">${rects}</g></svg>`;
    }

    return { encode, toSVG };
  })();

  /* ------------------------------------------------------------------------
     3. SHOP BANNER SVG ARTWORK (Offline-Safe, High-Craft Illustrations)
     ------------------------------------------------------------------------ */
  const SHOP_THEMES = [
    { id: 'violet', label: 'Royal Violet', c1: '#4C1D95', c2: '#7C3AED', c3: '#DDD6FE', tag: '24/7 Campus Print' },
    { id: 'indigo', label: 'Indigo Studio', c1: '#312E81', c2: '#6366F1', c3: '#E0E7FF', tag: 'Laser Precision' },
    { id: 'orchid', label: 'Orchid Express', c1: '#6B21A8', c2: '#A855F7', c3: '#F3E8FF', tag: 'Instant Queue' },
    { id: 'plum', label: 'Deep Plum', c1: '#581C87', c2: '#9333EA', c3: '#FAE8FF', tag: 'Thesis & Binding' }
  ];

  function shopArtwork(shop, height = 110, variant = 'card') {
    if (shop.customImage) {
      return `<img src="${shop.customImage}" alt="${esc(shop.name)}" style="width:100%;height:${height}px;object-fit:cover"/>`;
    }
    const t = SHOP_THEMES.find((x) => x.id === shop.theme) || SHOP_THEMES[0];
    const grad = `linear-gradient(135deg, ${t.c1} 0%, ${t.c2} 65%, #A78BFA 100%)`;
    const printerEmblem = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>`;

    if (variant === 'mini') {
      return `
        <div class="shop-art-card mini" style="background:${grad};height:${height}px">
          <div class="shop-art-text">
            <div class="shop-art-id" style="font-size:13px">${esc(shop.id)}</div>
          </div>
          <div class="shop-art-emblem" style="width:36px;height:34px;border-radius:10px">${printerEmblem.replace('28','18').replace('28','18')}</div>
        </div>`;
    }
    if (variant === 'guest') {
      return `
        <div class="shop-art-card compact" style="background:${grad}">
          <div class="shop-art-emblem">${printerEmblem}</div>
          <div class="shop-art-text">
            <div class="shop-art-id" style="font-size:17px">${esc(shop.id)}</div>
            <span class="shop-art-tag">${esc(t.tag)}</span>
          </div>
        </div>`;
    }
    return `
      <div class="shop-art-card" style="background:${grad};height:${height}px;align-items:flex-end">
        <div class="shop-art-text">
          <div class="shop-art-id">${esc(shop.id)}</div>
          <span class="shop-art-tag">${esc(t.tag)}</span>
        </div>
        <div class="shop-art-emblem">${printerEmblem}</div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     4. PRINTER CATALOG (Single Printer Per Shop Only!)
     ------------------------------------------------------------------------ */
  const PRINTER_MODELS = [
    { name: 'HP Color LaserJet Pro MFP M479', sizes: ['A4', 'Legal', 'Letter'], colors: ['bw', 'color'], modes: ['single', 'double'] },
    { name: 'Canon imageCLASS MF644Cdw', sizes: ['A4', 'A3', 'Letter'], colors: ['bw', 'color'], modes: ['single', 'double'] },
    { name: 'Epson WorkForce Pro WF-C5790', sizes: ['A4', 'A3', 'Legal', 'Letter'], colors: ['bw', 'color'], modes: ['single', 'double'] },
    { name: 'Brother HL-L2395DW (B&W Only)', sizes: ['A4', 'Legal', 'Letter'], colors: ['bw'], modes: ['single', 'double'] }
  ];

  const ORDER_STAGES = [
    { key: 'submitted', label: 'Order Submitted', desc: 'Waiting for shop owner to confirm.' },
    { key: 'accepted', label: 'Order Accepted', desc: 'Confirmed! Ready to send to printer.' },
    { key: 'printing', label: 'Printing', desc: 'Your pages are actively printing now.' },
    { key: 'ready', label: 'Ready for Collection', desc: 'Show your queue number at the counter.' },
    { key: 'collected', label: 'Collected', desc: 'Picked up. Thank you for using XEROFY!' }
  ];

  const DEMO_SCREENS = {
    customer: [
      { id: 'splash', num: '1', label: 'Splash' },
      { id: 'main', num: '2', label: 'Main Screen' },
      { id: 'customer-register', num: '3', label: 'Register' },
      { id: 'customer-dashboard', num: '4', label: 'Dashboard' },
      { id: 'shops', num: '5', label: 'Nearby Shops' },
      { id: 'upload', num: '6', label: 'Doc Upload' },
      { id: 'customize', num: '7', label: 'Customize' },
      { id: 'price-summary', num: '8', label: 'Price Summary' },
      { id: 'order-tracking', num: '9', label: 'Tracking' }
    ],
    owner: [
      { id: 'shop-login', num: '10', label: 'Owner Login' },
      { id: 'shop-register', num: '11', label: 'Shop Register' },
      { id: 'shop-dashboard', num: '12', label: 'Owner Dash' },
      { id: 'print-request', num: '13', label: 'Print Request' },
      { id: 'printer-settings', num: '14', label: 'Printer Setup' },
      { id: 'price-settings', num: '15', label: 'Price Setup' },
      { id: 'qr-code', num: '16', label: 'Shop QR' }
    ]
  };

  /* ------------------------------------------------------------------------
     5. DEFAULT SAMPLE DATA & LOCALSTORAGE STORE
     ------------------------------------------------------------------------ */
  function createDefaultState() {
    const sampleDocs1 = [
      {
        id: 'doc-101',
        name: 'Final_Year_Project_Report.pdf',
        type: 'pdf',
        sizeLabel: '2.4 MB',
        pageCount: 12,
        copies: 1,
        pages: buildDefaultPages(12, { coverColorThick: true })
      }
    ];
    return {
      customers: [
        { id: 'CUST-1', name: 'Aarav Sharma', mobile: '9123456780', password: 'demo123' }
      ],
      currentCustomerId: 'CUST-1',
      currentOwnerShopId: 'XRF-1042',
      favoriteShopIds: ['XRF-1042', 'XRF-2088'],
      nextQueueNum: 45,
      shops: [
        {
          id: 'XRF-1042',
          name: 'Campus Print Hub',
          ownerName: 'Rohan Kulkarni',
          mobile: '9876543210',
          password: 'demo123',
          address: 'Shop 4, Opposite Main Gate, Engineering College Rd',
          gps: { lat: 18.5204, lng: 73.8567 },
          mapPos: { x: 24, y: 36 },
          distance: '0.3 km',
          rating: 4.9,
          reviews: 214,
          online: true,
          waitTime: '5 mins',
          theme: 'violet',
          customImage: null,
          prices: {
            bwSingle: 2,
            bwDouble: 1.5,
            colorSingle: 10,
            colorDouble: 8,
            normalPaper: 0.5,
            thickPaper: 4
          },
          printer: {
            connected: true,
            status: 'Ready',
            model: 'HP Color LaserJet Pro MFP M479',
            paperSizes: ['A4', 'Legal', 'Letter'],
            colorModes: ['bw', 'color'],
            printModes: ['single', 'double']
          }
        },
        {
          id: 'XRF-2088',
          name: 'QuickCopy Digital Studio',
          ownerName: 'Meera Nair',
          mobile: '9822001122',
          password: 'demo123',
          address: '1st Floor, Library Arcade, Knowledge Park',
          gps: { lat: 18.5238, lng: 73.8592 },
          mapPos: { x: 66, y: 30 },
          distance: '0.7 km',
          rating: 4.8,
          reviews: 168,
          online: true,
          waitTime: '8 mins',
          theme: 'indigo',
          customImage: null,
          prices: {
            bwSingle: 2.5,
            bwDouble: 2,
            colorSingle: 12,
            colorDouble: 9,
            normalPaper: 0.5,
            thickPaper: 5
          },
          printer: {
            connected: true,
            status: 'Ready',
            model: 'Canon imageCLASS MF644Cdw',
            paperSizes: ['A4', 'A3', 'Letter'],
            colorModes: ['bw', 'color'],
            printModes: ['single', 'double']
          }
        },
        {
          id: 'XRF-3105',
          name: 'Vertex Xerox & Binding',
          ownerName: 'Vikram Patel',
          mobile: '9890123456',
          password: 'demo123',
          address: 'Near Hostel Block C, University Avenue',
          gps: { lat: 18.5179, lng: 73.8541 },
          mapPos: { x: 78, y: 46 },
          distance: '1.1 km',
          rating: 4.6,
          reviews: 95,
          online: true,
          waitTime: '12 mins',
          theme: 'orchid',
          customImage: null,
          prices: {
            bwSingle: 1.5,
            bwDouble: 1.2,
            colorSingle: 10,
            colorDouble: 8,
            normalPaper: 0.5,
            thickPaper: 3.5
          },
          printer: {
            connected: true,
            status: 'Ready',
            model: 'Brother HL-L2395DW (B&W Only)',
            paperSizes: ['A4', 'Legal'],
            colorModes: ['bw'],
            printModes: ['single', 'double']
          }
        },
        {
          id: 'XRF-4190',
          name: 'Scholar Print Express',
          ownerName: 'Ananya Deshmukh',
          mobile: '9765432109',
          password: 'demo123',
          address: 'Plot 12, Tech Plaza, South Campus',
          gps: { lat: 18.5152, lng: 73.8615 },
          mapPos: { x: 24, y: 49 },
          distance: '1.5 km',
          rating: 4.7,
          reviews: 129,
          online: false,
          waitTime: 'Opens 9 AM',
          theme: 'plum',
          customImage: null,
          prices: {
            bwSingle: 2,
            bwDouble: 1.5,
            colorSingle: 9,
            colorDouble: 7,
            normalPaper: 0.5,
            thickPaper: 4
          },
          printer: {
            connected: false,
            status: 'Offline',
            model: 'Epson WorkForce Pro WF-C5790',
            paperSizes: ['A4', 'A3', 'Legal', 'Letter'],
            colorModes: ['bw', 'color'],
            printModes: ['single', 'double']
          }
        }
      ],
      orders: [
        {
          id: 'ORD-9044',
          queueNo: 'Q-044',
          shopId: 'XRF-1042',
          customerName: 'Aarav Sharma',
          customerMobile: '9123456780',
          source: 'app',
          status: 'submitted',
          paymentMethod: 'online',
          paymentStatus: 'Paid Online',
          createdAt: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
          docs: sampleDocs1,
          copies: 1,
          pricing: computePricing(sampleDocs1, 1, {
            bwSingle: 2, bwDouble: 1.5, colorSingle: 10, colorDouble: 8, normalPaper: 0.5, thickPaper: 4
          })
        },
        {
          id: 'ORD-9041',
          queueNo: 'Q-041',
          shopId: 'XRF-1042',
          customerName: 'Priya Verma',
          customerMobile: '9811223344',
          source: 'guest-qr',
          status: 'accepted',
          paymentMethod: 'offline',
          paymentStatus: 'Pay at Shop',
          createdAt: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
          docs: [
            {
              id: 'doc-102',
              name: 'DBMS_Lab_Manual_Sem6.docx',
              type: 'doc',
              sizeLabel: '1.1 MB',
              pageCount: 8,
              copies: 2,
              pages: buildDefaultPages(8, { defaultSides: 'double' })
            }
          ],
          copies: 2,
          pricing: computePricing(
            [{ id: 'doc-102', name: 'DBMS_Lab_Manual_Sem6.docx', pageCount: 8, pages: buildDefaultPages(8, { defaultSides: 'double' }) }],
            2,
            { bwSingle: 2, bwDouble: 1.5, colorSingle: 10, colorDouble: 8, normalPaper: 0.5, thickPaper: 4 }
          )
        },
        {
          id: 'ORD-9037',
          queueNo: 'Q-037',
          shopId: 'XRF-1042',
          customerName: 'Aarav Sharma',
          customerMobile: '9123456780',
          source: 'app',
          status: 'ready',
          paymentMethod: 'online',
          paymentStatus: 'Paid Online',
          createdAt: new Date(Date.now() - 62 * 60 * 1000).toISOString(),
          docs: [
            {
              id: 'doc-103',
              name: 'OS_Unit3_Notes.pdf',
              type: 'pdf',
              sizeLabel: '840 KB',
              pageCount: 6,
              copies: 1,
              pages: buildDefaultPages(6, { defaultSides: 'single' })
            }
          ],
          copies: 1,
          pricing: computePricing(
            [{ id: 'doc-103', name: 'OS_Unit3_Notes.pdf', pageCount: 6, pages: buildDefaultPages(6, { defaultSides: 'single' }) }],
            1,
            { bwSingle: 2, bwDouble: 1.5, colorSingle: 10, colorDouble: 8, normalPaper: 0.5, thickPaper: 4 }
          )
        }
      ],
      notifications: [
        { id: 'N-1', title: 'Order #Q-037 Ready!', msg: 'Your OS_Unit3_Notes.pdf is ready at Campus Print Hub.', time: '10m ago', unread: true },
        { id: 'N-2', title: 'Order #Q-044 Submitted', msg: 'Sent to Campus Print Hub. Waiting for owner acceptance.', time: '4m ago', unread: true },
        { id: 'N-3', title: 'Welcome to XEROFY', msg: 'Upload PDFs or Word docs and customize every page.', time: '2d ago', unread: false }
      ],
      settings: {
        notifications: true,
        compactMode: false
      }
    };
  }

  function buildDefaultPages(count, opts = {}) {
    const arr = [];
    for (let i = 1; i <= count; i++) {
      const isCover = opts.coverColorThick && i === 1;
      arr.push({
        page: i,
        color: isCover ? 'color' : (opts.defaultColor || 'bw'),
        paper: isCover ? 'thick' : (opts.defaultPaper || 'normal'),
        sides: isCover ? 'single' : (opts.defaultSides || 'single'),
        removed: false
      });
    }
    return arr;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.shops) && Array.isArray(parsed.orders)) {
          return parsed;
        }
      }
    } catch (_) {}
    const fresh = createDefaultState();
    saveState(fresh);
    return fresh;
  }

  function saveState(s = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch (e) {
      console.warn('localStorage save warning:', e);
    }
  }

  let state = loadState();

  /* ------------------------------------------------------------------------
     6. SHARED PRICING & PAGE GROUPING ENGINE
     ------------------------------------------------------------------------ */
  function computePricing(docs, copies, prices) {
    let bwSingle = 0, bwDouble = 0, colorSingle = 0, colorDouble = 0;
    let normalSheets = 0, thickSheets = 0;
    let activePages = 0, removedPages = 0;

    // Separate sheet tracking for single vs double sided
    let normSingle = 0, normDoublePages = 0;
    let thickSingle = 0, thickDoublePages = 0;

    docs.forEach((doc) => {
      (doc.pages || []).forEach((p) => {
        if (p.removed) {
          removedPages++;
          return;
        }
        activePages++;
        if (p.color === 'color') {
          if (p.sides === 'double') colorDouble++;
          else colorSingle++;
        } else {
          if (p.sides === 'double') bwDouble++;
          else bwSingle++;
        }
        if (p.paper === 'thick') {
          if (p.sides === 'double') thickDoublePages++;
          else thickSingle++;
        } else {
          if (p.sides === 'double') normDoublePages++;
          else normSingle++;
        }
      });
    });

    normalSheets = normSingle + Math.ceil(normDoublePages / 2);
    thickSheets = thickSingle + Math.ceil(thickDoublePages / 2);

    const safeCopies = Math.max(1, Number(copies) || 1);
    const items = [];
    if (bwSingle > 0) items.push({ label: 'B&W Single-Sided', detail: `${bwSingle} pg × ₹${prices.bwSingle}`, unit: prices.bwSingle, qty: bwSingle, sub: bwSingle * prices.bwSingle });
    if (bwDouble > 0) items.push({ label: 'B&W Double-Sided', detail: `${bwDouble} pg × ₹${prices.bwDouble}`, unit: prices.bwDouble, qty: bwDouble, sub: bwDouble * prices.bwDouble });
    if (colorSingle > 0) items.push({ label: 'Colour Single-Sided', detail: `${colorSingle} pg × ₹${prices.colorSingle}`, unit: prices.colorSingle, qty: colorSingle, sub: colorSingle * prices.colorSingle });
    if (colorDouble > 0) items.push({ label: 'Colour Double-Sided', detail: `${colorDouble} pg × ₹${prices.colorDouble}`, unit: prices.colorDouble, qty: colorDouble, sub: colorDouble * prices.colorDouble });
    if (normalSheets > 0) items.push({ label: 'Normal A4 Paper', detail: `${normalSheets} sheet${normalSheets > 1 ? 's' : ''} × ₹${prices.normalPaper}`, unit: prices.normalPaper, qty: normalSheets, sub: normalSheets * prices.normalPaper });
    if (thickSheets > 0) items.push({ label: 'Thick Paper (160 GSM)', detail: `${thickSheets} sheet${thickSheets > 1 ? 's' : ''} × ₹${prices.thickPaper}`, unit: prices.thickPaper, qty: thickSheets, sub: thickSheets * prices.thickPaper });

    const perCopy = items.reduce((sum, it) => sum + it.sub, 0);
    const total = +(perCopy * safeCopies).toFixed(2);

    const paperLabel = normalSheets > 0 && thickSheets > 0 ? 'Mixed (A4 + Thick)' : thickSheets > 0 ? 'Thick Paper (160 GSM)' : 'Normal A4 Paper';
    const hasSingle = bwSingle + colorSingle > 0;
    const hasDouble = bwDouble + colorDouble > 0;
    const modeLabel = hasSingle && hasDouble ? 'Mixed (Single + Double)' : hasDouble ? 'Double-Sided' : 'Single-Sided';
    const colorLabel = (colorSingle + colorDouble > 0) && (bwSingle + bwDouble > 0) ? 'Mixed (B&W + Colour)' : (colorSingle + colorDouble > 0) ? 'Colour' : 'Black & White';

    return {
      activePages, removedPages,
      bwSingle, bwDouble, colorSingle, colorDouble,
      normalSheets, thickSheets,
      copies: safeCopies,
      items,
      perCopy: +perCopy.toFixed(2),
      total,
      paperLabel,
      modeLabel,
      colorLabel
    };
  }

  function groupPageRanges(pages) {
    if (!pages || !pages.length) return [];
    const groups = [];
    let cur = null;
    for (const p of pages) {
      const sig = p.removed ? 'removed' : `${p.color}|${p.paper}|${p.sides}`;
      if (cur && cur.sig === sig) {
        cur.end = p.page;
      } else {
        cur = { start: p.page, end: p.page, sig, p };
        groups.push(cur);
      }
    }
    return groups.map((g) => {
      const range = g.start === g.end ? `Page ${g.start}` : `Pages ${g.start}–${g.end}`;
      if (g.sig === 'removed') return { range, text: 'Removed', removed: true };
      const c = g.p.color === 'color' ? 'Colour' : 'B&W';
      const pa = g.p.paper === 'thick' ? 'Thick Paper' : 'Normal A4';
      const si = g.p.sides === 'double' ? 'Double-sided' : 'Single-sided';
      return { range, text: `${c} • ${pa} • ${si}`, removed: false, color: g.p.color, paper: g.p.paper };
    });
  }

  /* ------------------------------------------------------------------------
     7. UTILITIES
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const money = (n) => `₹${Number(n || 0).toFixed(Number(n) % 1 === 0 ? 0 : 2)}`;
  const fmtTime = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + d.toLocaleDateString([], { day: 'numeric', month: 'short' });
    } catch {
      return 'Just now';
    }
  };
  const getShop = (id) => state.shops.find((s) => s.id === id) || state.shops[0];
  const getCustomer = () => state.customers.find((c) => c.id === state.currentCustomerId) || state.customers[0];
  const getOwnerShop = () => state.shops.find((s) => s.id === state.currentOwnerShopId) || state.shops[0];
  const getGuestURL = (shopId) => {
    const loc = window.location;
    if (loc.protocol === 'http:' || loc.protocol === 'https:') {
      const base = loc.href.substring(0, loc.href.lastIndexOf('/') + 1);
      return `${base}guest.html?shop=${encodeURIComponent(shopId)}`;
    }
    return `guest.html?shop=${encodeURIComponent(shopId)}`;
  };

  function statusBadge(status) {
    const map = {
      submitted: { cls: 'badge-warning', lbl: 'Submitted' },
      accepted: { cls: 'badge-info', lbl: 'Accepted' },
      printing: { cls: 'badge-purple', lbl: 'Printing...' },
      ready: { cls: 'badge-success', lbl: 'Ready' },
      collected: { cls: 'badge-purple', lbl: 'Collected' },
      rejected: { cls: 'badge-danger', lbl: 'Rejected' }
    };
    const m = map[status] || map.submitted;
    const pulse = status === 'printing' || status === 'ready' ? '<span class="status-dot pulse"></span>' : '';
    return `<span class="badge ${m.cls}">${pulse}${m.lbl}</span>`;
  }

  function toast(msg, type = 'default') {
    const c = $('#toast-container');
    if (!c) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '!' : '●'}</span><span>${esc(msg)}</span>`;
    c.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      el.style.transition = 'all 220ms ease';
      setTimeout(() => el.remove(), 240);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     8. RUNTIME DRAFT / UI STATE (Customer Draft & Owner Selection)
     ------------------------------------------------------------------------ */
  const ui = {
    currentScreen: 'splash',
    splashTimer: null,
    selectedShopId: state.shops[0]?.id || 'XRF-1042',
    mapSelectedShopId: state.shops[0]?.id || 'XRF-1042',
    shopFilter: 'all',
    shopSearch: '',
    onlyFavorites: false,
    draftDocs: [],
    draftCopies: 1,
    activeDocIdx: 0,
    selectedPageNums: [1],
    rangeFrom: 2,
    rangeTo: 12,
    paymentMethod: 'online',
    trackingOrderId: state.orders[0]?.id || null,
    selectedRequestOrderId: state.orders.find((o) => o.shopId === 'XRF-1042' && o.status === 'submitted')?.id || state.orders[0]?.id || null,
    ownerOrdersTab: 'active',
    regShopTheme: 'violet',
    regShopImage: null,
    regGps: { lat: 18.5215, lng: 73.8578 },
    printingSim: {},
    guest: {
      shopId: null,
      docs: [],
      copies: 1,
      activeDocIdx: 0,
      selectedPageNums: [1],
      rangeFrom: 2,
      rangeTo: 12,
      paymentMethod: 'offline',
      customerName: '',
      customerMobile: '',
      submittedOrderId: null
    }
  };

  // Detect rough PDF page count client-side
  function detectPdfPageCount(file) {
    return new Promise((resolve) => {
      if (!file.name.toLowerCase().endsWith('.pdf')) {
        // Estimate Word pages from file size smoothly
        const est = Math.max(1, Math.min(40, Math.round(file.size / 42000) || 4));
        return resolve(est);
      }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const text = new TextDecoder('latin1').decode(reader.result);
          const matches = text.match(/\/Type\s*\/Page[^s]/g);
          const count = matches && matches.length > 0 ? Math.min(100, matches.length) : 5;
          resolve(count);
        } catch {
          resolve(5);
        }
      };
      reader.onerror = () => resolve(5);
      reader.readAsArrayBuffer(file.slice(0, 2 * 1024 * 1024));
    });
  }

  function formatBytes(b) {
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toFixed(0) + ' KB';
    return (b / 1048576).toFixed(1) + ' MB';
  }

  /* ------------------------------------------------------------------------
     9. MAIN APP CONTROLLER (index.html)
     ------------------------------------------------------------------------ */
  const App = {
    init() {
      const mode = document.body.dataset.mode;
      if (mode === 'guest') {
        GuestApp.init();
        return;
      }

      this.updateClock();
      setInterval(() => this.updateClock(), 30000);
      this.buildDemoNav();
      this.renderAllNavs();

      // Auto-advance splash after 2.2s
      ui.splashTimer = setTimeout(() => {
        if (ui.currentScreen === 'splash') this.go('main');
      }, 2200);

      // Live cross-tab sync (guest.html -> Owner Dashboard & Customer Tracking)
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) {
          state = loadState();
          this.refreshCurrentScreen();
          toast('Synced live update from another tab!', 'success');
        }
      });

      this.updateStatusBarStyle('splash');
      this.updateDemoGuestLink();
    },

    updateClock() {
      const el = $('#status-clock');
      if (!el) return;
      const now = new Date();
      el.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    },

    updateStatusBarStyle(screenId) {
      const bar = $('#android-status-bar');
      if (!bar) return;
      const darkScreens = ['splash', 'customer-profile', 'shop-login', 'shop-register', 'shop-dashboard', 'customer-register'];
      bar.classList.toggle('dark', darkScreens.includes(screenId));
    },

    buildDemoNav() {
      const cBox = $('#demo-nav-customer');
      const oBox = $('#demo-nav-owner');
      if (cBox) {
        cBox.innerHTML = DEMO_SCREENS.customer
          .map((s) => `<button class="demo-jump-btn" data-jump="${s.id}" onclick="App.go('${s.id}')"><span class="num">${s.num}</span><span>${s.label}</span></button>`)
          .join('');
      }
      if (oBox) {
        oBox.innerHTML = DEMO_SCREENS.owner
          .map((s) => `<button class="demo-jump-btn" data-jump="${s.id}" onclick="App.go('${s.id}')"><span class="num">${s.num}</span><span>${s.label}</span></button>`)
          .join('');
      }
    },

    updateDemoGuestLink() {
      const a = $('#demo-guest-link');
      if (a) a.href = getGuestURL(getOwnerShop().id);
    },

    highlightDemoNav(screenId) {
      document.querySelectorAll('.demo-jump-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.jump === screenId);
      });
    },

    toggleExpandView() {
      document.body.classList.toggle('expanded-view');
    },

    openDemoDrawer() {
      const body = `
        <div class="demo-group-label">Customer Screens (1–9)</div>
        <div class="demo-nav-grid mb-12">
          ${DEMO_SCREENS.customer.map((s) => `<button class="demo-jump-btn ${ui.currentScreen === s.id ? 'active' : ''}" onclick="App.closeModal();App.go('${s.id}')"><span class="num">${s.num}</span><span>${s.label}</span></button>`).join('')}
        </div>
        <div class="demo-group-label">Shop Owner Screens (10–16)</div>
        <div class="demo-nav-grid mb-12">
          ${DEMO_SCREENS.owner.map((s) => `<button class="demo-jump-btn ${ui.currentScreen === s.id ? 'active' : ''}" onclick="App.closeModal();App.go('${s.id}')"><span class="num">${s.num}</span><span>${s.label}</span></button>`).join('')}
        </div>
        <a href="${getGuestURL(getOwnerShop().id)}" target="_blank" class="btn btn-primary btn-block btn-sm mb-8">${ICONS.external} Open QR Guest Webpage</a>
        <button class="btn btn-danger btn-block btn-sm" onclick="App.closeModal();App.resetDemoData()">Reset Demo Data</button>`;
      this.openModal('Demo Navigator', body);
    },

    resetDemoData() {
      localStorage.removeItem(STORAGE_KEY);
      state = createDefaultState();
      saveState();
      ui.draftDocs = [];
      ui.draftCopies = 1;
      ui.selectedShopId = state.shops[0].id;
      ui.mapSelectedShopId = state.shops[0].id;
      ui.trackingOrderId = state.orders[0].id;
      ui.selectedRequestOrderId = state.orders[0].id;
      this.updateDemoGuestLink();
      this.refreshCurrentScreen();
      toast('Demo data reset to defaults', 'success');
    },

    go(screenId, opts = {}) {
      if (ui.splashTimer) {
        clearTimeout(ui.splashTimer);
        ui.splashTimer = null;
      }

      if (opts.authTab) this.switchCustomerAuthTab(opts.authTab);
      if (opts.onlyFavorites !== undefined) ui.onlyFavorites = opts.onlyFavorites;
      if (opts.orderId) {
        if (screenId === 'order-tracking') ui.trackingOrderId = opts.orderId;
        if (screenId === 'print-request') ui.selectedRequestOrderId = opts.orderId;
      }

      api('/api/events', {
        method: 'POST',
        body: JSON.stringify({ event_name: 'screen_view', page: screenId })
      }).catch((error) => console.warn('Analytics event failed:', error.message));

      // Ensure splash bar replays if jumped back to
      if (screenId === 'splash') {
        const bar = $('#splash-loader-bar');
        if (bar) {
          bar.style.animation = 'none';
          void bar.offsetWidth;
          bar.style.animation = 'loadFill 2.2s var(--ease) forwards';
        }
      }

      // Ensure draft doc exists if faculty jumps straight to customize/price summary
      if ((screenId === 'customize' || screenId === 'price-summary') && ui.draftDocs.length === 0) {
        this.loadSampleDraftDocs(false);
      }

      document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
      const target = $(`#screen-${screenId}`);
      if (!target) return;
      target.classList.add('active');
      ui.currentScreen = screenId;

      this.updateStatusBarStyle(screenId);
      this.highlightDemoNav(screenId);
      this.renderScreen(screenId);
      this.renderAllNavs();

      // Scroll target screen to top
      const scroller = target.querySelector('.screen-scroll');
      if (scroller && !opts.keepScroll) scroller.scrollTop = 0;
    },

    refreshCurrentScreen() {
      if (document.body.dataset.mode === 'guest') {
        GuestApp.render();
        return;
      }
      this.renderScreen(ui.currentScreen);
      this.renderAllNavs();
      this.updateDemoGuestLink();
    },

    renderScreen(id) {
      switch (id) {
        case 'customer-dashboard': this.renderCustomerDashboard(); break;
        case 'customer-orders': this.renderCustomerOrders(); break;
        case 'customer-profile': this.renderCustomerProfile(); break;
        case 'shops': this.renderShops(); break;
        case 'upload': this.renderUpload(); break;
        case 'customize': this.renderCustomize(); break;
        case 'price-summary': this.renderPriceSummary(); break;
        case 'order-tracking': this.renderOrderTracking(); break;
        case 'shop-register': this.renderShopRegister(); break;
        case 'shop-dashboard': this.renderOwnerDashboard(); break;
        case 'print-request': this.renderPrintRequests(); break;
        case 'printer-settings': this.renderPrinterSettings(); break;
        case 'price-settings': this.renderPriceSettings(); break;
        case 'qr-code': this.renderQRCodeScreen(); break;
      }
    },

    renderAllNavs() {
      const custNavHTML = (active) => `
        <button class="nav-item ${active === 'home' ? 'active' : ''}" onclick="App.go('customer-dashboard')">
          <span class="nav-pill">${ICONS.home}</span><span>Home</span>
        </button>
        <button class="nav-item ${active === 'orders' ? 'active' : ''}" onclick="App.go('customer-orders')">
          <span class="nav-pill">${ICONS.orders}</span><span>Orders</span>
          ${state.orders.filter((o) => o.status === 'ready').length > 0 ? `<span class="nav-badge">${state.orders.filter((o) => o.status === 'ready').length}</span>` : ''}
        </button>
        <button class="nav-item ${active === 'profile' ? 'active' : ''}" onclick="App.go('customer-profile')">
          <span class="nav-pill">${ICONS.profile}</span><span>Profile</span>
        </button>`;
      if ($('#cust-bottom-nav-home')) $('#cust-bottom-nav-home').innerHTML = custNavHTML('home');
      if ($('#cust-bottom-nav-orders')) $('#cust-bottom-nav-orders').innerHTML = custNavHTML('orders');
      if ($('#cust-bottom-nav-profile')) $('#cust-bottom-nav-profile').innerHTML = custNavHTML('profile');

      const ownerShop = getOwnerShop();
      const pendingCount = state.orders.filter((o) => o.shopId === ownerShop.id && o.status === 'submitted').length;
      const ownerNavHTML = (active) => `
        <button class="nav-item ${active === 'dash' ? 'active' : ''}" onclick="App.go('shop-dashboard')">
          <span class="nav-pill">${ICONS.home}</span><span>Home</span>
        </button>
        <button class="nav-item ${active === 'req' ? 'active' : ''}" onclick="App.go('print-request')">
          <span class="nav-pill">${ICONS.inbox}</span><span>Orders</span>
          ${pendingCount > 0 ? `<span class="nav-badge">${pendingCount}</span>` : ''}
        </button>
        <button class="nav-item ${active === 'printer' ? 'active' : ''}" onclick="App.go('printer-settings')">
          <span class="nav-pill">${ICONS.printer}</span><span>Printer</span>
        </button>
        <button class="nav-item ${active === 'price' ? 'active' : ''}" onclick="App.go('price-settings')">
          <span class="nav-pill">${ICONS.price}</span><span>Prices</span>
        </button>
        <button class="nav-item ${active === 'qr' ? 'active' : ''}" onclick="App.go('qr-code')">
          <span class="nav-pill">${ICONS.qr}</span><span>QR</span>
        </button>`;
      if ($('#owner-bottom-nav-dash')) $('#owner-bottom-nav-dash').innerHTML = ownerNavHTML('dash');
      if ($('#owner-bottom-nav-req')) $('#owner-bottom-nav-req').innerHTML = ownerNavHTML('req');
      if ($('#owner-bottom-nav-printer')) $('#owner-bottom-nav-printer').innerHTML = ownerNavHTML('printer');
      if ($('#owner-bottom-nav-price')) $('#owner-bottom-nav-price').innerHTML = ownerNavHTML('price');
      if ($('#owner-bottom-nav-qr')) $('#owner-bottom-nav-qr').innerHTML = ownerNavHTML('qr');
    },

    /* ---- Auth Handlers ---- */
    togglePw(id) {
      const inp = $(`#${id}`);
      if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
    },

    switchCustomerAuthTab(tab) {
      const isReg = tab === 'register';
      $('#tab-cust-reg')?.classList.toggle('active', isReg);
      $('#tab-cust-login')?.classList.toggle('active', !isReg);
      if ($('#form-cust-register')) $('#form-cust-register').style.display = isReg ? 'block' : 'none';
      if ($('#form-cust-login')) $('#form-cust-login').style.display = isReg ? 'none' : 'block';
      if ($('#cust-auth-heading')) $('#cust-auth-heading').textContent = isReg ? 'Create Account' : 'Welcome Back';
      if ($('#cust-auth-sub')) $('#cust-auth-sub').textContent = isReg ? 'Register once to upload, customize & track your prints.' : 'Login to continue printing with XEROFY.';
    },

    async handleCustomerRegister(e) {
      e.preventDefault();
      const name = $('#reg-name').value.trim();
      const mobile = $('#reg-mobile').value.trim();
      const pass = $('#reg-pass').value;
      const confirm = $('#reg-confirm').value;
      const err = $('#reg-error');
      err.classList.remove('show');

      if (!/^\d{10}$/.test(mobile)) {
        err.textContent = 'Please enter a valid 10-digit mobile number.';
        err.classList.add('show');
        return;
      }
      if (pass.length < 4) {
        err.textContent = 'Password must be at least 4 characters.';
        err.classList.add('show');
        return;
      }
      if (pass !== confirm) {
        err.textContent = 'Passwords do not match.';
        err.classList.add('show');
        return;
      }

      try {
        const result = await api('/api/auth/register', { method: 'POST', body: JSON.stringify({ full_name: name, mobile, password: pass }) });
        localStorage.setItem('xerofy_api_token', result.token);
        const id = 'CUST-' + result.user.id;
        state.customers = state.customers.filter((c) => c.mobile !== mobile);
        state.customers.push({ id, name: result.user.full_name, mobile: result.user.mobile, password: '' });
        state.currentCustomerId = id;
        saveState();
        toast(`Welcome, ${name}! Account created.`, 'success');
        this.go('customer-dashboard');
      } catch (error) {
        err.textContent = error.message;
        err.classList.add('show');
      }
    },

    async handleCustomerLogin(e) {
      e.preventDefault();
      const mobile = $('#login-mobile').value.trim();
      const pass = $('#login-pass').value;
      const err = $('#login-error');
      err.classList.remove('show');

      try {
        const result = await api('/api/auth/login', { method: 'POST', body: JSON.stringify({ mobile, password: pass }) });
        localStorage.setItem('xerofy_api_token', result.token);
        const id = 'CUST-' + result.user.id;
        state.customers = state.customers.filter((c) => c.mobile !== mobile);
        state.customers.push({ id, name: result.user.full_name, mobile: result.user.mobile, password: '' });
        state.currentCustomerId = id;
        saveState();
        toast(`Logged in as ${result.user.full_name}`, 'success');
        this.go('customer-dashboard');
      } catch (error) {
        err.textContent = error.message;
        err.classList.add('show');
      }
    },

    handleShopLogin(e) {
      e.preventDefault();
      const mobile = $('#shop-login-mobile').value.trim();
      const pass = $('#shop-login-pass').value;
      const err = $('#shop-login-error');
      err.classList.remove('show');

      const shop = state.shops.find((s) => s.mobile === mobile && s.password === pass);
      if (!shop) {
        err.textContent = 'Invalid credentials. Try demo shop: 9876543210 / demo123.';
        err.classList.add('show');
        return;
      }
      state.currentOwnerShopId = shop.id;
      saveState();
      this.updateDemoGuestLink();
      toast(`Signed in to ${shop.name}`, 'success');
      this.go('shop-dashboard');
    },

    ownerLogout() {
      toast('Switched to Main Screen');
      this.go('main');
    },

    async submitContact(e) {
      e.preventDefault();
      const form = e.currentTarget;
      const data = Object.fromEntries(new FormData(form));
      if (!data.mobile) delete data.mobile;
      if (!data.email) delete data.email;
      try {
        await api('/api/contact', { method: 'POST', body: JSON.stringify(data) });
        form.reset();
        toast('Message received. We will contact you soon.', 'success');
      } catch (error) {
        toast(error.message, 'error');
      }
    },

    /* ---- Screen 4: Customer Dashboard ---- */
    renderCustomerDashboard() {
      const cust = getCustomer();
      const unread = state.notifications.some((n) => n.unread);
      const dot = $('#cust-notif-dot');
      if (dot) dot.style.display = unread ? 'block' : 'none';

      const activeOrder = state.orders.find((o) => o.status !== 'collected' && o.status !== 'rejected');
      const mapShop = getShop(ui.mapSelectedShopId);

      const html = `
        <div class="dash-greeting-banner">
          <div class="row-between mb-8">
            <span class="badge badge-light">${ICONS.spark} Smart Queue</span>
            <span class="fs-11" style="opacity:.86">${state.shops.filter((s) => s.online).length} shops online</span>
          </div>
          <h3>Hi, ${esc(cust.name.split(' ')[0])}! Ready to print?</h3>
          <p>Upload PDF or Word docs, customize each page & skip the queue.</p>
          <button class="btn btn-sm" style="background:#fff;color:var(--purple-900)" onclick="App.go('upload')">
            ${ICONS.upload} Upload Document Now
          </button>
        </div>

        ${activeOrder ? `
          <div class="active-order-banner" onclick="App.go('order-tracking',{orderId:'${activeOrder.id}'})">
            <div class="row" style="gap:10px;min-width:0">
              <div class="brand-icon" style="width:40px;height:40px;border-radius:12px;font-weight:800;font-size:11px;color:#fff">#${activeOrder.queueNo.replace('Q-','')}</div>
              <div style="min-width:0">
                <div class="fs-12 fw-800" style="color:var(--purple-900)">Active Order • ${esc(activeOrder.queueNo)}</div>
                <div class="fs-11 text-secondary" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(getShop(activeOrder.shopId).name)}</div>
              </div>
            </div>
            <div class="row" style="gap:6px">${statusBadge(activeOrder.status)}${ICONS.chevron}</div>
          </div>` : ''}

        <div class="quick-actions-grid">
          <button class="quick-action" onclick="App.go('upload')">
            <div class="qa-icon c1">${ICONS.upload}</div>
            <span>Upload<br/>Document</span>
          </button>
          <button class="quick-action" onclick="App.go('customer-orders')">
            <div class="qa-icon c2">${ICONS.orders}</div>
            <span>My<br/>Orders</span>
          </button>
          <button class="quick-action" onclick="App.go('shops',{onlyFavorites:true})">
            <div class="qa-icon c3">${ICONS.shop}</div>
            <span>My<br/>Shops</span>
          </button>
          <button class="quick-action" onclick="App.openQRScanner()">
            <div class="qa-icon c4">${ICONS.qr}</div>
            <span>Scan<br/>QR</span>
          </button>
        </div>

        <div class="section-header">
          <span class="section-title">Shops Map Preview</span>
          <button class="section-link" onclick="App.go('shops',{onlyFavorites:false})">View All</button>
        </div>
        <div class="map-card">
          <svg class="map-svg" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="200" fill="#efeafd"/>
            <rect x="0" y="0" width="120" height="70" rx="8" fill="#e2f4ea" opacity="0.8"/>
            <rect x="270" y="120" width="130" height="80" rx="10" fill="#e2f4ea" opacity="0.75"/>
            <path d="M-10 140 Q120 110 220 130 T410 95" fill="none" stroke="#c7d2fe" stroke-width="16" opacity="0.6"/>
            <path d="M0 78 L400 62" stroke="#ffffff" stroke-width="10"/>
            <path d="M0 155 L400 132" stroke="#ffffff" stroke-width="7"/>
            <path d="M168 0 L195 200" stroke="#ffffff" stroke-width="11"/>
            <path d="M90 0 L72 200" stroke="#ffffff" stroke-width="6"/>
            <path d="M298 0 L315 200" stroke="#ffffff" stroke-width="6"/>
            <rect x="112" y="20" width="44" height="36" rx="5" fill="#e4dcfa"/>
            <rect x="208" y="88" width="52" height="34" rx="5" fill="#e4dcfa"/>
            <rect x="328" y="26" width="56" height="28" rx="5" fill="#e4dcfa"/>
            <rect x="18" y="102" width="46" height="36" rx="5" fill="#e4dcfa"/>
            <text x="20" y="26" fill="#166534" font-size="9" font-weight="700" font-family="Plus Jakarta Sans">Campus Park</text>
            <text x="285" y="190" fill="#4c1d95" font-size="8.5" font-weight="700" font-family="Plus Jakarta Sans">Tech Plaza</text>
          </svg>
          <div class="map-overlay-chip">${ICONS.pin} ${state.shops.filter((s) => s.online).length} Open Nearby</div>
          <div class="map-user-dot" style="left:46%;top:50%" title="You are here"></div>
          ${state.shops.map((s) => `
            <button class="map-pin ${s.online ? '' : 'offline'} ${s.id === mapShop.id ? 'active' : ''}"
                    style="left:${s.mapPos.x}%;top:${s.mapPos.y}%"
                    onclick="App.selectMapPin('${s.id}')">
              <div class="pin-bubble">${ICONS.printer.replace('20','10').replace('20','10')} ${esc(s.distance)}</div>
              <div class="pin-tail"></div>
            </button>`).join('')}
          <div class="map-popup">
            <div style="min-width:0">
              <div class="fs-12 fw-800" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(mapShop.name)}</div>
              <div class="fs-11 text-secondary">${mapShop.rating} ★ • ${esc(mapShop.distance)} • ${mapShop.online ? 'Open' : 'Offline'}</div>
            </div>
            <button class="btn btn-xs btn-primary" ${mapShop.online ? '' : 'disabled'} onclick="App.selectShop('${mapShop.id}')">Select</button>
          </div>
        </div>

        <div class="section-header">
          <span class="section-title">Nearby Printing Shops</span>
          <button class="section-link" onclick="App.go('shops',{onlyFavorites:false})">See All (${state.shops.length})</button>
        </div>
        <div class="shop-h-scroll">
          ${state.shops.slice(0, 4).map((s) => `
            <div class="shop-mini-card">
              <div class="banner">
                ${shopArtwork(s, 76, 'mini')}
                <span class="shop-card-status badge ${s.online ? 'badge-success' : 'badge-danger'}" style="font-size:9.5px;padding:3px 7px;top:7px;left:7px">${s.online ? 'Open' : 'Offline'}</span>
              </div>
              <div class="body">
                <div class="fs-13 fw-800" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.name)}</div>
                <div class="fs-11 text-secondary mt-8" style="margin-top:3px">${esc(s.distance)} • ${s.rating} ★ • B&W from ₹${s.prices.bwSingle}</div>
                <button class="btn btn-xs btn-secondary btn-block mt-8" ${s.online ? '' : 'disabled'} onclick="App.selectShop('${s.id}')">${s.online ? 'Select Shop' : 'Currently Closed'}</button>
              </div>
            </div>`).join('')}
        </div>`;

      $('#customer-dashboard-body').innerHTML = html;
    },

    selectMapPin(shopId) {
      ui.mapSelectedShopId = shopId;
      this.renderCustomerDashboard();
    },

    /* ---- Screen 5: Nearby Printing Shops ---- */
    renderShops() {
      const titleEl = $('#shops-screen-title');
      if (titleEl) titleEl.textContent = ui.onlyFavorites ? 'My Saved Shops' : 'Nearby Printing Shops';

      let list = [...state.shops];
      if (ui.onlyFavorites) list = list.filter((s) => state.favoriteShopIds.includes(s.id));
      if (ui.shopFilter === 'open') list = list.filter((s) => s.online);
      if (ui.shopFilter === 'color') list = list.filter((s) => s.printer.colorModes.includes('color'));
      if (ui.shopFilter === 'nearest') list.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
      if (ui.shopSearch.trim()) {
        const q = ui.shopSearch.toLowerCase();
        list = list.filter((s) => s.name.toLowerCase().includes(q) || s.address.toLowerCase().includes(q) || s.id.toLowerCase().includes(q));
      }

      const filters = [
        { k: 'all', lbl: 'All Shops' },
        { k: 'open', lbl: 'Open Now' },
        { k: 'color', lbl: 'Colour Print' },
        { k: 'nearest', lbl: 'Nearest' }
      ];

      $('#shops-body').innerHTML = `
        <div class="input-wrap mb-12">
          <span class="input-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>
          <input class="form-input has-icon" type="search" placeholder="Search shop name or Shop ID..." value="${esc(ui.shopSearch)}" oninput="App.onShopSearch(this.value)" />
        </div>
        <div class="chip-row">
          <button class="filter-chip ${ui.onlyFavorites ? 'active' : ''}" onclick="App.toggleFavFilter()">♥ Saved (${state.favoriteShopIds.length})</button>
          ${filters.map((f) => `<button class="filter-chip ${!ui.onlyFavorites && ui.shopFilter === f.k ? 'active' : ''}" onclick="App.setShopFilter('${f.k}')">${f.lbl}</button>`).join('')}
        </div>
        <div class="shop-list">
          ${list.length === 0 ? `<div class="card empty-state"><div class="es-icon">${ICONS.shop}</div><h4>No matching shops</h4><p>Try clearing filters or search terms.</p><button class="btn btn-sm btn-secondary" onclick="App.clearShopFilters()">Show All Shops</button></div>` : ''}
          ${list.map((s) => {
            const isFav = state.favoriteShopIds.includes(s.id);
            const supportsColor = s.printer.colorModes.includes('color');
            return `
              <div class="shop-card">
                <div class="shop-card-banner">
                  ${shopArtwork(s, 110)}
                  <span class="shop-card-status badge ${s.online ? 'badge-success' : 'badge-danger'}">
                    <span class="status-dot ${s.online ? 'pulse' : ''}"></span>${s.online ? `Available • ${esc(s.waitTime)}` : 'Offline'}
                  </span>
                  <button class="shop-fav-btn ${isFav ? 'active' : ''}" onclick="App.toggleFavShop('${s.id}')" title="Save shop">
                    ${isFav ? ICONS.heartFill : ICONS.heart}
                  </button>
                </div>
                <div class="shop-card-body">
                  <div class="shop-card-top">
                    <div>
                      <div class="shop-name">${esc(s.name)}</div>
                      <div class="fs-11 text-muted">${esc(s.id)} • ${esc(s.address)}</div>
                    </div>
                    <span class="shop-rating">${ICONS.star} ${s.rating} (${s.reviews})</span>
                  </div>
                  <div class="shop-meta">
                    <span>${ICONS.pin} ${esc(s.distance)}</span>
                    <span>${ICONS.printer.replace('20','13').replace('20','13')} ${supportsColor ? 'Colour & B&W' : 'B&W Only'}</span>
                    <span>${s.printer.connected ? 'Printer Online' : 'Printer Offline'}</span>
                  </div>
                  <div class="shop-card-footer">
                    <div class="shop-rate-pill">B&W ₹${s.prices.bwSingle} • Colour ${supportsColor ? `₹${s.prices.colorSingle}` : 'N/A'}</div>
                    <button class="btn btn-sm btn-primary" ${s.online ? '' : 'disabled'} onclick="App.selectShop('${s.id}')">Select Shop</button>
                  </div>
                </div>
              </div>`;
          }).join('')}
        </div>`;
    },

    onShopSearch(v) { ui.shopSearch = v; this.renderShops(); },
    setShopFilter(f) { ui.onlyFavorites = false; ui.shopFilter = f; this.renderShops(); },
    toggleFavFilter() { ui.onlyFavorites = !ui.onlyFavorites; this.renderShops(); },
    clearShopFilters() { ui.onlyFavorites = false; ui.shopFilter = 'all'; ui.shopSearch = ''; this.renderShops(); },
    toggleFavShop(id) {
      const i = state.favoriteShopIds.indexOf(id);
      if (i >= 0) state.favoriteShopIds.splice(i, 1);
      else state.favoriteShopIds.push(id);
      saveState();
      this.renderShops();
    },
    selectShop(shopId) {
      ui.selectedShopId = shopId;
      const shop = getShop(shopId);
      // Enforce B&W capability on existing draft docs if shop printer is B&W only
      if (!shop.printer.colorModes.includes('color')) {
        ui.draftDocs.forEach((d) => d.pages.forEach((p) => { p.color = 'bw'; }));
      }
      toast(`Selected ${shop.name}`, 'success');
      this.go('upload');
    },

    /* ---- Screen 6: Document Upload ---- */
    loadSampleDraftDocs(notify = true) {
      ui.draftDocs = [
        {
          id: 'doc-demo-1',
          name: 'Seminar_Thesis_Report.pdf',
          type: 'pdf',
          sizeLabel: '2.1 MB',
          pageCount: 12,
          pages: buildDefaultPages(12, { coverColorThick: true })
        },
        {
          id: 'doc-demo-2',
          name: 'Lab_Assignment_3.docx',
          type: 'doc',
          sizeLabel: '640 KB',
          pageCount: 4,
          pages: buildDefaultPages(4, { defaultColor: 'bw', defaultPaper: 'normal', defaultSides: 'single' })
        }
      ];
      ui.activeDocIdx = 0;
      ui.selectedPageNums = [1];
      ui.rangeFrom = 2;
      ui.rangeTo = 12;
      if (notify) {
        this.renderUpload();
        toast('Loaded 2 sample documents (16 pages)', 'success');
      }
    },

    async handleFilesSelected(fileList, isGuest = false) {
      const files = Array.from(fileList || []);
      if (!files.length) return;
      const targetDocs = isGuest ? ui.guest.docs : ui.draftDocs;
      for (const f of files) {
        const ext = f.name.split('.').pop().toLowerCase();
        const type = ext === 'doc' || ext === 'docx' ? 'doc' : 'pdf';
        const pageCount = await detectPdfPageCount(f);
        targetDocs.push({
          id: 'doc-' + Date.now() + '-' + Math.floor(Math.random() * 999),
          name: f.name,
          type,
          sizeLabel: formatBytes(f.size),
          pageCount,
          pages: buildDefaultPages(pageCount, { coverColorThick: false })
        });
      }
      if (isGuest) {
        ui.guest.activeDocIdx = Math.max(0, ui.guest.docs.length - 1);
        ui.guest.selectedPageNums = [1];
        ui.guest.rangeFrom = 2;
        ui.guest.rangeTo = ui.guest.docs[ui.guest.activeDocIdx].pageCount;
        GuestApp.render();
      } else {
        ui.activeDocIdx = 0;
        ui.selectedPageNums = [1];
        ui.rangeFrom = 2;
        ui.rangeTo = ui.draftDocs[0].pageCount;
        this.renderUpload();
      }
      toast(`Added ${files.length} document${files.length > 1 ? 's' : ''}`, 'success');
    },

    changeDocPageCount(idx, delta, isGuest = false) {
      const docs = isGuest ? ui.guest.docs : ui.draftDocs;
      const d = docs[idx];
      if (!d) return;
      const next = Math.max(1, Math.min(100, d.pageCount + delta));
      if (next > d.pageCount) {
        for (let p = d.pageCount + 1; p <= next; p++) {
          d.pages.push({ page: p, color: 'bw', paper: 'normal', sides: 'single', removed: false });
        }
      } else if (next < d.pageCount) {
        d.pages = d.pages.slice(0, next);
      }
      d.pageCount = next;
      if (isGuest) GuestApp.render();
      else this.renderUpload();
    },

    removeDoc(idx, isGuest = false) {
      const docs = isGuest ? ui.guest.docs : ui.draftDocs;
      docs.splice(idx, 1);
      if (isGuest) {
        ui.guest.activeDocIdx = 0;
        GuestApp.render();
      } else {
        ui.activeDocIdx = 0;
        this.renderUpload();
      }
    },

    renderUpload() {
      const shop = getShop(ui.selectedShopId);
      const totalPages = ui.draftDocs.reduce((s, d) => s + d.pageCount, 0);
      if ($('#upload-count-badge')) $('#upload-count-badge').textContent = `${ui.draftDocs.length} file${ui.draftDocs.length === 1 ? '' : 's'}`;

      $('#upload-body').innerHTML = `
        <div class="selected-shop-bar">
          <div style="min-width:0">
            <div class="fs-11 fw-700 text-purple">Selected Printing Shop</div>
            <div class="fs-13 fw-800">${esc(shop.name)} <span class="text-muted fs-11">(${esc(shop.distance)})</span></div>
          </div>
          <button class="btn btn-xs btn-outline" onclick="App.go('shops')">Change</button>
        </div>

        <label class="upload-dropzone" style="display:block"
               ondragover="event.preventDefault();this.classList.add('dragover')"
               ondragleave="this.classList.remove('dragover')"
               ondrop="event.preventDefault();this.classList.remove('dragover');App.handleFilesSelected(event.dataTransfer.files,false)">
          <input type="file" multiple accept=".pdf,.doc,.docx" style="display:none" onchange="App.handleFilesSelected(this.files,false);this.value=''" />
          <div class="upload-icon-circle">${ICONS.upload}</div>
          <h4>Tap to Upload PDF or Word Files</h4>
          <p>Multiple documents supported (.pdf, .doc, .docx)</p>
          <span class="btn btn-sm btn-primary" style="pointer-events:none">Choose Files</span>
        </label>

        <div class="row-between mb-12">
          <span class="fs-12 fw-700 text-secondary">Uploaded Documents (${ui.draftDocs.length})</span>
          <button class="btn btn-xs btn-secondary" onclick="App.loadSampleDraftDocs(true)">${ICONS.spark} Load Sample Docs</button>
        </div>

        ${ui.draftDocs.length === 0 ? `
          <div class="card empty-state">
            <div class="es-icon">${ICONS.orders}</div>
            <h4>No documents yet</h4>
            <p>Upload your own PDF/Word files or tap "Load Sample Docs" to preview the full customization flow.</p>
          </div>` : ui.draftDocs.map((d, i) => `
          <div class="doc-item">
            <div class="doc-item-top">
              <div class="file-type-badge ${d.type}">${d.type.toUpperCase()}</div>
              <div class="doc-info">
                <div class="doc-name">${esc(d.name)}</div>
                <div class="doc-meta">${esc(d.sizeLabel)} • <strong>${d.pageCount} page${d.pageCount > 1 ? 's' : ''}</strong></div>
              </div>
              <button class="icon-btn" style="width:32px;height:32px;color:var(--danger);background:var(--danger-bg)" onclick="App.removeDoc(${i},false)" title="Remove">${ICONS.trash}</button>
            </div>
            <div class="doc-item-actions">
              <div class="row" style="gap:7px">
                <span class="fs-11 fw-700 text-secondary">Pages:</span>
                <div class="stepper">
                  <button onclick="App.changeDocPageCount(${i},-1,false)">−</button>
                  <span class="val">${d.pageCount}</span>
                  <button onclick="App.changeDocPageCount(${i},1,false)">+</button>
                </div>
              </div>
              <button class="btn btn-xs btn-outline" onclick="App.openDocPreview(${i},1,false)">${ICONS.eye} Preview</button>
            </div>
          </div>`).join('')}`;

      $('#upload-footer').innerHTML = `
        <div style="flex:1">
          <div class="fs-11 text-secondary fw-700">Total Selected</div>
          <div class="fs-13 fw-800 text-purple">${ui.draftDocs.length} file${ui.draftDocs.length === 1 ? '' : 's'} • ${totalPages} pages</div>
        </div>
        <button class="btn btn-primary" ${ui.draftDocs.length === 0 ? 'disabled' : ''} onclick="App.go('customize')">Continue ${ICONS.chevron}</button>`;
    },

    /* ---- Screen 7: Document Customization (Reusable Widget) ---- */
    buildCustomizerHTML(docs, activeDocIdx, selectedPageNums, rangeFrom, rangeTo, copies, shop, scope = 'app') {
      const prefix = scope === 'guest' ? 'GuestApp' : 'App';
      const doc = docs[activeDocIdx] || docs[0];
      if (!doc) return '';
      const canColor = shop.printer.colorModes.includes('color');
      const canDouble = shop.printer.printModes.includes('double');
      const samplePage = doc.pages.find((p) => p.page === selectedPageNums[0]) || doc.pages[0];
      const ranges = groupPageRanges(doc.pages);
      const pricing = computePricing(docs, copies, shop.prices);

      return `
        <div class="printer-single-banner">
          <div class="p-icon">${ICONS.printer}</div>
          <div style="min-width:0;flex:1">
            <div class="fs-12 fw-800" style="color:var(--purple-900)">${esc(shop.printer.model)}</div>
            <div class="fs-11 text-secondary">Single shop printer • ${canColor ? 'B&W & Colour' : 'B&W Only'} • ${canDouble ? 'Single & Double-sided' : 'Single-sided'}</div>
          </div>
          <span class="badge ${shop.printer.connected ? 'badge-success' : 'badge-danger'}">${shop.printer.connected ? 'Ready' : 'Offline'}</span>
        </div>

        ${docs.length > 1 ? `
          <div class="chip-row mb-8">
            ${docs.map((d, i) => `<button class="filter-chip ${i === activeDocIdx ? 'active' : ''}" onclick="${prefix}.setActiveDoc(${i})">${esc(d.name.length > 20 ? d.name.slice(0, 18) + '…' : d.name)} (${d.pageCount}p)</button>`).join('')}
          </div>` : ''}

        <div class="card mb-12">
          <div class="row-between mb-8">
            <span class="fs-12 fw-800">Select Page(s) — ${doc.pageCount} total</span>
            <button class="btn btn-xs btn-secondary" onclick="${prefix}.applyCoverPreset()">${ICONS.spark} Cover Colour + Rest B&W</button>
          </div>
          <div class="page-strip">
            ${doc.pages.slice(0, 60).map((p) => `
              <button class="page-thumb ${selectedPageNums.includes(p.page) ? 'selected' : ''} ${p.color === 'color' ? 'color-mode' : ''} ${p.paper === 'thick' ? 'thick-paper' : ''} ${p.removed ? 'removed' : ''}"
                      onclick="${prefix}.togglePageSelect(${p.page})">
                <span class="pt-num">P${p.page}</span>
                <span class="pt-lines"><i style="width:90%"></i><i style="width:65%"></i><i style="width:80%"></i></span>
                <span class="pt-tags">
                  <span class="pt-dot ${p.color === 'color' ? 'c' : ''}">${p.color === 'color' ? 'C' : 'B'}</span>
                  ${p.paper === 'thick' ? '<span class="pt-dot t">T</span>' : ''}
                  ${p.sides === 'double' ? '<span class="pt-dot d">2×</span>' : ''}
                </span>
              </button>`).join('')}
          </div>
          <div class="range-inputs">
            <span class="fs-11 fw-700 text-secondary" style="white-space:nowrap">Range:</span>
            <input class="form-input" type="number" min="1" max="${doc.pageCount}" value="${rangeFrom}" onchange="${prefix}.setRange('from',this.value)" />
            <span class="fs-12 fw-700 text-muted">to</span>
            <input class="form-input" type="number" min="1" max="${doc.pageCount}" value="${Math.min(rangeTo, doc.pageCount)}" onchange="${prefix}.setRange('to',this.value)" />
            <button class="btn btn-xs btn-outline" onclick="${prefix}.selectPageRange()">Select</button>
            <button class="btn btn-xs btn-ghost" onclick="${prefix}.selectAllPages()">All</button>
          </div>
          <div class="fs-11 text-purple fw-700">Editing: ${selectedPageNums.length === 1 ? `Page ${selectedPageNums[0]}` : selectedPageNums.length === doc.pageCount ? `All Pages (1–${doc.pageCount})` : `${selectedPageNums.length} pages selected (${selectedPageNums.slice(0, 5).join(', ')}${selectedPageNums.length > 5 ? '…' : ''})`}</div>
        </div>

        <div class="card mb-12">
          <div class="fs-12 fw-800 mb-8">Colour Mode</div>
          <div class="option-grid mb-12">
            <button class="option-tile ${samplePage.color === 'bw' ? 'active' : ''}" onclick="${prefix}.applyPageProp('color','bw')">
              <span class="ot-icon" style="font-size:11px;font-weight:800">B&W</span>
              <div><strong>Black & White</strong><small>₹${shop.prices.bwSingle}/pg single</small></div>
            </button>
            <button class="option-tile ${samplePage.color === 'color' ? 'active' : ''}" ${canColor ? '' : 'disabled'} onclick="${prefix}.applyPageProp('color','color')">
              <span class="ot-icon" style="background:${samplePage.color === 'color' ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : ''};font-size:11px;font-weight:800">CLR</span>
              <div><strong>Colour</strong><small>${canColor ? `₹${shop.prices.colorSingle}/pg single` : 'Not supported'}</small></div>
            </button>
          </div>

          <div class="fs-12 fw-800 mb-8">Paper Type</div>
          <div class="option-grid mb-12">
            <button class="option-tile ${samplePage.paper === 'normal' ? 'active' : ''}" onclick="${prefix}.applyPageProp('paper','normal')">
              <span class="ot-icon">A4</span>
              <div><strong>Normal A4</strong><small>+₹${shop.prices.normalPaper}/sheet</small></div>
            </button>
            <button class="option-tile ${samplePage.paper === 'thick' ? 'active' : ''}" onclick="${prefix}.applyPageProp('paper','thick')">
              <span class="ot-icon">160</span>
              <div><strong>Thick Paper</strong><small>+₹${shop.prices.thickPaper}/sheet</small></div>
            </button>
          </div>

          <div class="fs-12 fw-800 mb-8">Printing Sides</div>
          <div class="option-grid mb-12">
            <button class="option-tile ${samplePage.sides === 'single' ? 'active' : ''}" onclick="${prefix}.applyPageProp('sides','single')">
              <span class="ot-icon">1×</span>
              <div><strong>Single-sided</strong><small>One side per sheet</small></div>
            </button>
            <button class="option-tile ${samplePage.sides === 'double' ? 'active' : ''}" ${canDouble ? '' : 'disabled'} onclick="${prefix}.applyPageProp('sides','double')">
              <span class="ot-icon">2×</span>
              <div><strong>Double-sided</strong><small>${canDouble ? 'Front & back' : 'Not supported'}</small></div>
            </button>
          </div>

          <div class="row-between" style="padding-top:10px;border-top:1px solid var(--border)">
            <div class="row" style="gap:8px">
              <span class="fs-12 fw-800">Copies</span>
              <div class="stepper">
                <button onclick="${prefix}.changeCopies(-1)">−</button>
                <span class="val">${copies}</span>
                <button onclick="${prefix}.changeCopies(1)">+</button>
              </div>
            </div>
            <button class="btn btn-xs ${samplePage.removed ? 'btn-success' : 'btn-danger'}" onclick="${prefix}.toggleRemoveSelected()">
              ${samplePage.removed ? 'Restore Page(s)' : `${ICONS.trash} Remove Page(s)`}
            </button>
          </div>
        </div>

        <div class="card lavender">
          <div class="row-between mb-8">
            <span class="fs-12 fw-800 text-purple">Page Configuration Summary</span>
            <button class="fs-11 fw-800 text-purple" onclick="${prefix}.openDocPreview(${activeDocIdx},${selectedPageNums[0] || 1})">${ICONS.eye} Preview Page</button>
          </div>
          <div class="range-summary-list">
            ${ranges.map((r) => `
              <div class="range-summary-row">
                <strong>${r.range}</strong>
                <span class="${r.removed ? 'text-muted' : ''}" style="${r.removed ? 'text-decoration:line-through' : ''}">${r.text}</span>
              </div>`).join('')}
          </div>
          <div class="fs-11 text-secondary mt-8">Active: <strong>${pricing.activePages} pages</strong>${pricing.removedPages ? ` • ${pricing.removedPages} removed` : ''} • Est. <strong>${money(pricing.total)}</strong></div>
        </div>`;
    },

    renderCustomize() {
      const shop = getShop(ui.selectedShopId);
      const pricing = computePricing(ui.draftDocs, ui.draftCopies, shop.prices);
      $('#customize-body').innerHTML = this.buildCustomizerHTML(
        ui.draftDocs, ui.activeDocIdx, ui.selectedPageNums, ui.rangeFrom, ui.rangeTo, ui.draftCopies, shop, 'app'
      );
      $('#customize-footer').innerHTML = `
        <div style="flex:1">
          <div class="fs-11 text-secondary fw-700">${pricing.activePages} pg × ${ui.draftCopies} cop${ui.draftCopies > 1 ? 'ies' : 'y'}</div>
          <div class="fw-800 text-purple" style="font-size:19px">${money(pricing.total)}</div>
        </div>
        <button class="btn btn-primary" ${pricing.activePages === 0 ? 'disabled' : ''} onclick="App.go('price-summary')">Price Summary ${ICONS.chevron}</button>`;
    },

    setActiveDoc(i) {
      ui.activeDocIdx = i;
      ui.selectedPageNums = [1];
      ui.rangeFrom = 1;
      ui.rangeTo = ui.draftDocs[i]?.pageCount || 1;
      this.renderCustomize();
    },
    togglePageSelect(pNum) {
      ui.selectedPageNums = [pNum];
      this.renderCustomize();
    },
    setRange(which, val) {
      const n = Math.max(1, parseInt(val, 10) || 1);
      if (which === 'from') ui.rangeFrom = n;
      else ui.rangeTo = n;
    },
    selectPageRange() {
      const doc = ui.draftDocs[ui.activeDocIdx];
      if (!doc) return;
      const a = Math.max(1, Math.min(doc.pageCount, ui.rangeFrom));
      const b = Math.max(a, Math.min(doc.pageCount, ui.rangeTo));
      ui.selectedPageNums = [];
      for (let p = a; p <= b; p++) ui.selectedPageNums.push(p);
      this.renderCustomize();
      toast(`Selected pages ${a}–${b}`);
    },
    selectAllPages() {
      const doc = ui.draftDocs[ui.activeDocIdx];
      if (!doc) return;
      ui.selectedPageNums = doc.pages.map((p) => p.page);
      this.renderCustomize();
    },
    applyPageProp(prop, val) {
      const doc = ui.draftDocs[ui.activeDocIdx];
      if (!doc) return;
      doc.pages.forEach((p) => {
        if (ui.selectedPageNums.includes(p.page)) {
          p[prop] = val;
          p.removed = false;
        }
      });
      this.renderCustomize();
    },
    toggleRemoveSelected() {
      const doc = ui.draftDocs[ui.activeDocIdx];
      if (!doc) return;
      const first = doc.pages.find((p) => p.page === ui.selectedPageNums[0]);
      const targetVal = first ? !first.removed : true;
      doc.pages.forEach((p) => {
        if (ui.selectedPageNums.includes(p.page)) p.removed = targetVal;
      });
      this.renderCustomize();
    },
    changeCopies(d) {
      ui.draftCopies = Math.max(1, Math.min(50, ui.draftCopies + d));
      this.renderCustomize();
    },
    applyCoverPreset() {
      const shop = getShop(ui.selectedShopId);
      const doc = ui.draftDocs[ui.activeDocIdx];
      if (!doc) return;
      const canColor = shop.printer.colorModes.includes('color');
      doc.pages.forEach((p) => {
        p.removed = false;
        if (p.page === 1) {
          p.color = canColor ? 'color' : 'bw';
          p.paper = 'thick';
          p.sides = 'single';
        } else {
          p.color = 'bw';
          p.paper = 'normal';
          p.sides = 'single';
        }
      });
      ui.selectedPageNums = [1];
      this.renderCustomize();
      toast('Applied: Page 1 Colour + Thick, rest B&W + Normal A4', 'success');
    },

    /* ---- Screen 8: Price Summary ---- */
    renderPriceSummary() {
      const shop = getShop(ui.selectedShopId);
      const pricing = computePricing(ui.draftDocs, ui.draftCopies, shop.prices);

      $('#price-summary-body').innerHTML = `
        <div class="card elevated mb-12">
          <div class="row-between mb-8">
            <span class="badge badge-purple">${ICONS.shop.replace('20','13').replace('20','13')} Selected Shop</span>
            <span class="badge badge-success">${esc(shop.distance)}</span>
          </div>
          <div class="fs-15 fw-800">${esc(shop.name)}</div>
          <div class="fs-11 text-secondary">${esc(shop.id)} • ${esc(shop.address)}</div>
          <div class="fs-11 text-purple fw-700 mt-8">Single Printer: ${esc(shop.printer.model)}</div>
        </div>

        <div class="card mb-12">
          <div class="row-between mb-8">
            <span class="fs-13 fw-800">Print Specifications</span>
            <span class="badge badge-purple">Shop-Set Prices</span>
          </div>
          <div class="breakdown-row"><span class="lbl">Documents</span><span class="amt">${ui.draftDocs.length} file${ui.draftDocs.length > 1 ? 's' : ''}</span></div>
          <div class="breakdown-row"><span class="lbl">Total Active Pages</span><span class="amt">${pricing.activePages} pages${pricing.removedPages ? ` (${pricing.removedPages} removed)` : ''}</span></div>
          <div class="breakdown-row"><span class="lbl">Colour Mode</span><span class="amt">${pricing.colorLabel}</span></div>
          <div class="breakdown-row"><span class="lbl">Paper Type</span><span class="amt">${pricing.paperLabel}</span></div>
          <div class="breakdown-row"><span class="lbl">Printing Mode</span><span class="amt">${pricing.modeLabel}</span></div>
          <div class="breakdown-row"><span class="lbl">Number of Copies</span><span class="amt">${pricing.copies}</span></div>
        </div>

        <div class="card elevated mb-12">
          <div class="fs-13 fw-800 mb-8">Price Breakdown</div>
          ${pricing.items.map((it) => `
            <div class="breakdown-row">
              <span class="lbl">${it.label}<small>${it.detail}</small></span>
              <span class="amt">${money(it.sub)}</span>
            </div>`).join('')}
          ${pricing.copies > 1 ? `
            <div class="breakdown-row">
              <span class="lbl">Per Copy Subtotal<small>Multiplied by ${pricing.copies} copies</small></span>
              <span class="amt">${money(pricing.perCopy)} × ${pricing.copies}</span>
            </div>` : ''}
          <div class="total-row">
            <span class="lbl">Total Amount</span>
            <span class="amt">${money(pricing.total)}</span>
          </div>
        </div>

        <div class="fs-13 fw-800 mb-8">Payment Method</div>
        <div class="payment-option ${ui.paymentMethod === 'online' ? 'active' : ''}" onclick="App.setPaymentMethod('online')">
          <span class="pay-radio"></span>
          <div class="qa-icon c1" style="width:36px;height:36px;border-radius:10px">${ICONS.wallet}</div>
          <div style="flex:1">
            <div class="fs-13 fw-800">Pay Now (Online)</div>
            <div class="fs-11 text-secondary">UPI / Card / NetBanking (Simulated)</div>
          </div>
        </div>
        <div class="payment-option ${ui.paymentMethod === 'offline' ? 'active' : ''}" onclick="App.setPaymentMethod('offline')">
          <span class="pay-radio"></span>
          <div class="qa-icon c4" style="width:36px;height:36px;border-radius:10px">${ICONS.store}</div>
          <div style="flex:1">
            <div class="fs-13 fw-800">Pay Offline at Shop</div>
            <div class="fs-11 text-secondary">Pay cash or UPI when collecting prints</div>
          </div>
        </div>`;

      $('#price-summary-footer').innerHTML = `
        <div style="flex:1">
          <div class="fs-11 text-secondary fw-700">To Pay</div>
          <div class="fw-800 text-purple" style="font-size:20px">${money(pricing.total)}</div>
        </div>
        <button class="btn btn-primary" onclick="App.submitOrder()">Submit Order ${ICONS.check}</button>`;
    },

    setPaymentMethod(m) {
      ui.paymentMethod = m;
      this.renderPriceSummary();
    },

    submitOrder() {
      const shop = getShop(ui.selectedShopId);
      const pricing = computePricing(ui.draftDocs, ui.draftCopies, shop.prices);
      if (ui.paymentMethod === 'online') {
        const body = `
          <div class="text-center">
            <div class="upload-icon-circle" style="background:var(--grad-primary)">${ICONS.wallet}</div>
            <div class="fs-13 text-secondary">Simulated UPI / Card Payment</div>
            <div style="font-size:32px;font-weight:800;color:var(--purple-800);margin:8px 0">${money(pricing.total)}</div>
            <div class="fs-12 text-muted mb-12">Paying to <strong>${esc(shop.name)}</strong></div>
            <div class="card lavender fs-11 mb-12">No real money is charged in this frontend demo.</div>
          </div>`;
        this.openModal('Complete Online Payment', body, `
          <button class="btn btn-outline" style="flex:1" onclick="App.closeModal()">Cancel</button>
          <button class="btn btn-success" style="flex:1.4" onclick="App.closeModal();App.finalizeOrder('Paid Online')">Pay & Submit</button>`);
      } else {
        this.finalizeOrder('Pay at Shop');
      }
    },

    finalizeOrder(paymentStatus) {
      const cust = getCustomer();
      const shop = getShop(ui.selectedShopId);
      const qNo = 'Q-' + String(state.nextQueueNum++).padStart(3, '0');
      const id = 'ORD-' + Math.floor(9100 + Math.random() * 899);
      const docsClone = JSON.parse(JSON.stringify(ui.draftDocs));
      const pricing = computePricing(docsClone, ui.draftCopies, shop.prices);

      const order = {
        id,
        queueNo: qNo,
        shopId: shop.id,
        customerName: cust.name,
        customerMobile: cust.mobile,
        source: 'app',
        status: 'submitted',
        paymentMethod: ui.paymentMethod,
        paymentStatus,
        createdAt: new Date().toISOString(),
        docs: docsClone,
        copies: ui.draftCopies,
        pricing
      };

      state.orders.unshift(order);
      state.notifications.unshift({
        id: 'N-' + Date.now(),
        title: `Order #${qNo} Submitted`,
        msg: `Sent to ${shop.name} (${money(pricing.total)}).`,
        time: 'Just now',
        unread: true
      });
      saveState();

      ui.trackingOrderId = order.id;
      ui.selectedRequestOrderId = order.id;
      ui.draftDocs = [];
      ui.draftCopies = 1;
      toast(`Order submitted! Queue #${qNo}`, 'success');
      this.go('order-tracking', { orderId: order.id });
    },

    /* ---- Screen 9: Order Tracking ---- */
    renderOrderTracking() {
      const order = state.orders.find((o) => o.id === ui.trackingOrderId) || state.orders[0];
      if (!order) {
        $('#order-tracking-body').innerHTML = `<div class="card empty-state"><h4>No orders yet</h4><button class="btn btn-primary btn-sm" onclick="App.go('upload')">Upload Document</button></div>`;
        return;
      }
      const shop = getShop(order.shopId);
      const stageIdx = ORDER_STAGES.findIndex((s) => s.key === order.status);
      const isRejected = order.status === 'rejected';

      $('#order-tracking-body').innerHTML = `
        <div class="queue-hero" style="${isRejected ? 'background:linear-gradient(135deg,#991b1b,#dc2626)' : ''}">
          <div class="queue-label">Your Queue Number</div>
          <div class="queue-number">${esc(order.queueNo)}</div>
          <div class="queue-sub">${esc(shop.name)} • ${isRejected ? 'Order Rejected by Shop' : esc(ORDER_STAGES[Math.max(0, stageIdx)].label)}</div>
          <div class="mt-8">${statusBadge(order.status)}</div>
        </div>

        ${isRejected ? `
          <div class="card mb-12" style="border-color:var(--danger-border);background:var(--danger-bg)">
            <div class="fs-13 fw-800" style="color:var(--danger)">Order Could Not Be Processed</div>
            <div class="fs-12 text-secondary mt-8">Reason: ${esc(order.rejectReason || 'Shop printer unavailable. Please select another nearby shop.')}</div>
            <button class="btn btn-sm btn-primary mt-12" onclick="App.go('shops')">Choose Another Shop</button>
          </div>` : `
          <div class="card elevated mb-12">
            <div class="row-between mb-12">
              <span class="fs-14 fw-800">Progress Timeline</span>
              <span class="fs-11 text-purple fw-700">${Math.min(5, Math.max(1, stageIdx + 1))}/5</span>
            </div>
            <div class="timeline">
              ${ORDER_STAGES.map((st, idx) => {
                const cls = idx < stageIdx ? 'done' : idx === stageIdx ? 'done current' : 'pending';
                return `
                  <div class="tl-step ${cls}">
                    <div class="tl-node">${idx <= stageIdx ? ICONS.check : idx + 1}</div>
                    <div class="tl-content">
                      <h4>${st.label}</h4>
                      <p>${st.desc}</p>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>`}

        <div class="card mb-12">
          <div class="fs-13 fw-800 mb-8">Order Details</div>
          <div class="breakdown-row"><span class="lbl">Order ID</span><span class="amt">${esc(order.id)}</span></div>
          <div class="breakdown-row"><span class="lbl">Files</span><span class="amt" style="text-align:right">${order.docs.map((d) => esc(d.name)).join('<br/>')}</span></div>
          <div class="breakdown-row"><span class="lbl">Pages × Copies</span><span class="amt">${order.pricing.activePages} pg × ${order.copies}</span></div>
          <div class="breakdown-row"><span class="lbl">Paper / Mode</span><span class="amt">${esc(order.pricing.paperLabel)}</span></div>
          <div class="breakdown-row"><span class="lbl">Payment</span><span class="amt">${esc(order.paymentStatus)}</span></div>
          <div class="breakdown-row"><span class="lbl">Total Amount</span><span class="amt text-purple">${money(order.pricing.total)}</span></div>
          <div class="breakdown-row"><span class="lbl">Placed On</span><span class="amt fs-11">${fmtTime(order.createdAt)}</span></div>
        </div>

        <button class="btn btn-outline btn-block btn-sm" onclick="App.go('print-request',{orderId:'${order.id}'})">
          Switch to Shop Owner to Update Status ${ICONS.chevron}
        </button>`;
    },

    /* ---- Customer Orders Tab & Profile Tab ---- */
    renderCustomerOrders() {
      const orders = state.orders;
      $('#customer-orders-body').innerHTML = orders.length === 0
        ? `<div class="card empty-state"><div class="es-icon">${ICONS.orders}</div><h4>No print orders</h4><p>Start by uploading your first document.</p><button class="btn btn-primary btn-sm" onclick="App.go('upload')">Upload Document</button></div>`
        : orders.map((o) => {
          const s = getShop(o.shopId);
          return `
            <div class="order-card" onclick="App.go('order-tracking',{orderId:'${o.id}'})">
              <div class="row-between mb-8">
                <div class="row" style="gap:8px">
                  <span class="badge badge-purple fw-800">${esc(o.queueNo)}</span>
                  <span class="fs-11 text-muted">${fmtTime(o.createdAt)}</span>
                </div>
                ${statusBadge(o.status)}
              </div>
              <div class="fs-14 fw-800">${esc(s.name)}</div>
              <div class="fs-12 text-secondary mt-8" style="margin-top:3px">${esc(o.docs[0]?.name || 'Document')}${o.docs.length > 1 ? ` +${o.docs.length - 1} more` : ''} • ${o.pricing.activePages} pg × ${o.copies}</div>
              <div class="row-between mt-8" style="padding-top:8px;border-top:1px solid var(--border)">
                <span class="fs-12 fw-700 text-secondary">${esc(o.paymentStatus)}</span>
                <span class="fs-14 fw-800 text-purple">${money(o.pricing.total)}</span>
              </div>
            </div>`;
        }).join('');
    },

    renderCustomerProfile() {
      const cust = getCustomer();
      const totalSpent = state.orders.reduce((s, o) => s + (o.status === 'rejected' ? 0 : o.pricing.total), 0);
      $('#customer-profile-body').innerHTML = `
        <div class="card gradient-card text-center mb-12">
          <div style="width:66px;height:66px;border-radius:22px;background:rgba(255,255,255,.22);margin:0 auto 10px;display:grid;place-items:center;font-size:26px;font-weight:800">${esc(cust.name.charAt(0).toUpperCase())}</div>
          <div class="fs-16 fw-800" style="font-size:18px">${esc(cust.name)}</div>
          <div class="fs-12" style="opacity:.86">+91 ${esc(cust.mobile)} • ${esc(cust.id)}</div>
        </div>
        <div class="owner-stats-grid">
          <div class="stat-tile"><div class="val">${state.orders.length}</div><div class="lbl">Orders</div></div>
          <div class="stat-tile"><div class="val">${state.favoriteShopIds.length}</div><div class="lbl">My Shops</div></div>
          <div class="stat-tile"><div class="val">${money(totalSpent)}</div><div class="lbl">Total</div></div>
        </div>
        <div class="menu-list">
          <button class="menu-row" onclick="App.go('shops',{onlyFavorites:true})">
            <span class="menu-row-left"><span class="m-icon">${ICONS.heartFill}</span>My Saved Printing Shops</span>${ICONS.chevron}
          </button>
          <button class="menu-row" onclick="App.openQRScanner()">
            <span class="menu-row-left"><span class="m-icon">${ICONS.qr}</span>Scan Shop QR Code</span>${ICONS.chevron}
          </button>
          <button class="menu-row" onclick="App.go('shop-login')">
            <span class="menu-row-left"><span class="m-icon">${ICONS.store}</span>Switch to Shop Owner Mode</span>${ICONS.chevron}
          </button>
          <button class="menu-row" onclick="App.openSettingsModal()">
            <span class="menu-row-left"><span class="m-icon">${ICONS.printer}</span>App Settings</span>${ICONS.chevron}
          </button>
          <button class="menu-row" onclick="App.go('main')" style="color:var(--danger)">
            <span class="menu-row-left"><span class="m-icon" style="background:var(--danger-bg);color:var(--danger)">↩</span>Logout to Main Screen</span>${ICONS.chevron}
          </button>
        </div>`;
    },

    /* ---- Screen 11: Shop Registration (Instant ID & QR, NO Admin Approval) ---- */
    renderShopRegister() {
      $('#shop-register-body').innerHTML = `
        <form class="card elevated" onsubmit="App.handleShopRegister(event)">
          <div class="fs-12 text-secondary mb-12">Register your shop to receive an instant <strong>Shop ID</strong> and <strong>QR Code</strong> — no approval wait required.</div>
          <div class="form-group">
            <label class="form-label">Shop Name</label>
            <input class="form-input" id="sr-name" placeholder="e.g. Zenith Digital Printers" required />
          </div>
          <div class="form-group">
            <label class="form-label">Owner Name</label>
            <input class="form-input" id="sr-owner" placeholder="e.g. Siddharth Joshi" required />
          </div>
          <div class="form-group">
            <label class="form-label">Mobile Number</label>
            <input class="form-input" id="sr-mobile" type="tel" maxlength="10" placeholder="10-digit mobile number" required />
          </div>
          <div class="form-group">
            <label class="form-label">Shop Address</label>
            <textarea class="form-textarea" id="sr-address" placeholder="Street, landmark, floor..." required></textarea>
          </div>
          <div class="form-group">
            <div class="row-between mb-8" style="margin-bottom:5px">
              <label class="form-label" style="margin:0">GPS Location</label>
              <button type="button" class="btn btn-xs btn-secondary" onclick="App.detectShopGPS()">${ICONS.pin} Auto-Detect GPS</button>
            </div>
            <input class="form-input" id="sr-gps" value="${ui.regGps.lat.toFixed(4)}, ${ui.regGps.lng.toFixed(4)}" readonly />
          </div>
          <div class="form-group">
            <label class="form-label">Shop Image</label>
            <div class="img-preset-row mb-8" id="sr-presets">
              ${SHOP_THEMES.map((t) => `
                <div class="img-preset ${ui.regShopTheme === t.id && !ui.regShopImage ? 'active' : ''}" onclick="App.pickShopTheme('${t.id}')" style="background:linear-gradient(135deg,${t.c1},${t.c2});display:grid;place-items:center;color:#fff;font-size:9px;font-weight:800">${t.label.split(' ')[0]}</div>`).join('')}
            </div>
            <label class="btn btn-xs btn-outline">
              ${ICONS.upload} Upload Custom Photo
              <input type="file" accept="image/*" style="display:none" onchange="App.handleShopPhoto(this.files[0])" />
            </label>
            ${ui.regShopImage ? `<span class="badge badge-success" style="margin-left:8px">Photo Selected ✓</span>` : ''}
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input class="form-input" id="sr-pass" type="password" placeholder="Create login password" required />
            <div class="form-error" id="sr-error"></div>
          </div>
          <button type="submit" class="btn btn-primary btn-block mt-8">Register Shop & Generate QR</button>
        </form>`;
    },

    detectShopGPS() {
      const setVal = (lat, lng) => {
        ui.regGps = { lat, lng };
        const el = $('#sr-gps');
        if (el) el.value = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        toast('GPS coordinates captured!', 'success');
      };
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => setVal(pos.coords.latitude, pos.coords.longitude),
          () => setVal(18.5204 + (Math.random() - 0.5) * 0.01, 73.8567 + (Math.random() - 0.5) * 0.01),
          { timeout: 2500 }
        );
      } else {
        setVal(18.5218, 73.8581);
      }
    },

    pickShopTheme(t) {
      ui.regShopTheme = t;
      ui.regShopImage = null;
      this.renderShopRegister();
    },

    handleShopPhoto(file) {
      if (!file) return;
      const r = new FileReader();
      r.onload = () => {
        ui.regShopImage = r.result;
        toast('Shop image attached!', 'success');
        this.renderShopRegister();
      };
      r.readAsDataURL(file);
    },

    handleShopRegister(e) {
      e.preventDefault();
      const name = $('#sr-name').value.trim();
      const ownerName = $('#sr-owner').value.trim();
      const mobile = $('#sr-mobile').value.trim();
      const address = $('#sr-address').value.trim();
      const password = $('#sr-pass').value;
      const err = $('#sr-error');
      err.classList.remove('show');

      if (!/^\d{10}$/.test(mobile)) {
        err.textContent = 'Enter a valid 10-digit mobile number.';
        err.classList.add('show');
        return;
      }

      const id = 'XRF-' + Math.floor(5000 + Math.random() * 4900);
      const newShop = {
        id,
        name,
        ownerName,
        mobile,
        password,
        address,
        gps: { ...ui.regGps },
        mapPos: { x: 20 + Math.floor(Math.random() * 60), y: 25 + Math.floor(Math.random() * 50) },
        distance: '0.4 km',
        rating: 5.0,
        reviews: 1,
        online: true,
        waitTime: '2 mins',
        theme: ui.regShopTheme,
        customImage: ui.regShopImage,
        prices: { bwSingle: 2, bwDouble: 1.5, colorSingle: 10, colorDouble: 8, normalPaper: 0.5, thickPaper: 4 },
        printer: {
          connected: true,
          status: 'Ready',
          model: 'HP Color LaserJet Pro MFP M479',
          paperSizes: ['A4', 'Legal', 'Letter'],
          colorModes: ['bw', 'color'],
          printModes: ['single', 'double']
        }
      };

      state.shops.unshift(newShop);
      state.currentOwnerShopId = newShop.id;
      ui.regShopImage = null;
      saveState();
      this.updateDemoGuestLink();

      // Instant Shop ID + QR celebration modal (NO admin approval wait!)
      const qrSvg = QR.toSVG(getGuestURL(newShop.id), '#4C1D95', '#FFFFFF', 2);
      const body = `
        <div class="text-center">
          <span class="badge badge-success mb-8">Shop Live Immediately</span>
          <div class="fs-15 fw-800">${esc(newShop.name)}</div>
          <div class="fs-12 text-purple fw-800 mt-8" style="margin-top:4px">Unique Shop ID: ${esc(newShop.id)}</div>
          <div class="qr-frame" style="padding:10px;margin:12px auto">${qrSvg.replace('<svg ', '<svg style="width:150px;height:150px" ')}</div>
          <div class="fs-11 text-secondary">Customers can scan this QR right away to print — no app needed!</div>
        </div>`;
      this.openModal('Shop Registered!', body, `
        <button class="btn btn-outline" style="flex:1" onclick="App.closeModal();App.go('shop-dashboard')">Dashboard</button>
        <button class="btn btn-primary" style="flex:1" onclick="App.closeModal();App.go('qr-code')">View QR Screen</button>`);
    },

    /* ---- Screen 12: Shop Owner Dashboard ---- */
    renderOwnerDashboard() {
      const shop = getOwnerShop();
      if ($('#owner-header-shopid')) $('#owner-header-shopid').textContent = `${shop.id} • ${shop.online ? 'Online' : 'Offline'}`;
      const shopOrders = state.orders.filter((o) => o.shopId === shop.id);
      const newOrders = shopOrders.filter((o) => o.status === 'submitted');
      const historyOrders = shopOrders.filter((o) => o.status !== 'submitted');
      const revenue = shopOrders.filter((o) => o.status !== 'rejected').reduce((sum, o) => sum + o.pricing.total, 0);
      const miniQR = QR.toSVG(getGuestURL(shop.id), '#4C1D95', '#FFFFFF', 2);

      $('#shop-dashboard-body').innerHTML = `
        <div class="owner-shop-hero">
          <div class="row-between">
            <div style="min-width:0">
              <div class="badge badge-light mb-8">${esc(shop.id)}</div>
              <div style="font-size:19px;font-weight:800;line-height:1.15">${esc(shop.name)}</div>
              <div class="fs-11" style="opacity:.86;margin-top:3px">Owner: ${esc(shop.ownerName)}</div>
            </div>
            <div class="col" style="align-items:flex-end;gap:4px">
              <label class="toggle-switch">
                <input type="checkbox" ${shop.online ? 'checked' : ''} onchange="App.toggleShopOnline(this.checked)" />
                <span class="toggle-slider"></span>
              </label>
              <span class="fs-11 fw-800">${shop.online ? 'ONLINE' : 'OFFLINE'}</span>
            </div>
          </div>
          <div class="row mt-12" style="padding-top:10px;border-top:1px solid rgba(255,255,255,.22);font-size:11.5px;justify-content:space-between">
            <span>Single Printer: <strong>${shop.printer.connected ? 'Connected' : 'Offline'}</strong></span>
            <span>${esc(shop.printer.model.split(' ')[0])} ${esc(shop.printer.model.split(' ')[1] || '')}</span>
          </div>
        </div>

        <div class="owner-stats-grid">
          <div class="stat-tile" onclick="App.go('print-request')" style="cursor:pointer">
            <div class="val" style="color:var(--warning)">${newOrders.length}</div>
            <div class="lbl">New Orders</div>
          </div>
          <div class="stat-tile">
            <div class="val">${shopOrders.length}</div>
            <div class="lbl">Total Jobs</div>
          </div>
          <div class="stat-tile">
            <div class="val" style="color:var(--success)">${money(revenue)}</div>
            <div class="lbl">Revenue</div>
          </div>
        </div>

        <div class="card lavender row-between mb-12" onclick="App.go('qr-code')" style="cursor:pointer">
          <div class="row" style="gap:12px">
            <div style="width:54px;height:54px;background:#fff;border-radius:10px;padding:4px;border:1.5px solid var(--purple-300);flex-shrink:0">${miniQR}</div>
            <div>
              <div class="fs-13 fw-800 text-purple">Shop QR Code</div>
              <div class="fs-11 text-secondary">Share or print for walk-in no-app orders</div>
            </div>
          </div>
          ${ICONS.chevron}
        </div>

        <div class="owner-menu-grid">
          <button class="owner-menu-tile" onclick="App.go('print-request')">
            <div class="om-icon">${ICONS.inbox}</div>
            <strong>New Requests</strong>
            <small>${newOrders.length} awaiting action</small>
          </button>
          <button class="owner-menu-tile" onclick="App.go('printer-settings')">
            <div class="om-icon">${ICONS.printer}</div>
            <strong>Printer Settings</strong>
            <small>${shop.printer.connected ? '1 Printer Ready' : 'Disconnected'}</small>
          </button>
          <button class="owner-menu-tile" onclick="App.go('price-settings')">
            <div class="om-icon">${ICONS.price}</div>
            <strong>Price Settings</strong>
            <small>B&W ₹${shop.prices.bwSingle} • Col ₹${shop.prices.colorSingle}</small>
          </button>
          <button class="owner-menu-tile" onclick="App.go('qr-code')">
            <div class="om-icon">${ICONS.qr}</div>
            <strong>QR Code</strong>
            <small>Download & Share</small>
          </button>
        </div>

        <div class="section-header">
          <span class="section-title">Order History</span>
          <button class="section-link" onclick="App.go('print-request')">Manage All</button>
        </div>
        ${historyOrders.length === 0 ? `<div class="card empty-state fs-12">No completed or active jobs yet.</div>` : historyOrders.slice(0, 5).map((o) => `
          <div class="order-card" onclick="App.go('print-request',{orderId:'${o.id}'})">
            <div class="row-between">
              <div class="row" style="gap:8px">
                <span class="badge badge-purple">${esc(o.queueNo)}</span>
                <strong class="fs-13">${esc(o.customerName)}</strong>
              </div>
              ${statusBadge(o.status)}
            </div>
            <div class="row-between fs-11 text-secondary mt-8">
              <span>${o.pricing.activePages} pg × ${o.copies} • ${esc(o.paymentStatus)}${o.source === 'guest-qr' ? ' • QR Guest' : ''}</span>
              <strong class="text-purple">${money(o.pricing.total)}</strong>
            </div>
          </div>`).join('')}`;
    },

    toggleShopOnline(isOnline) {
      const shop = getOwnerShop();
      shop.online = isOnline;
      shop.waitTime = isOnline ? '5 mins' : 'Closed';
      saveState();
      this.renderOwnerDashboard();
      toast(`${shop.name} is now ${isOnline ? 'ONLINE' : 'OFFLINE'}`, isOnline ? 'success' : 'default');
    },

    /* ---- Screen 13: New Print Request ---- */
    renderPrintRequests() {
      const shop = getOwnerShop();
      const all = state.orders.filter((o) => o.shopId === shop.id);
      const pendingCount = all.filter((o) => o.status === 'submitted').length;
      if ($('#owner-pending-badge')) $('#owner-pending-badge').textContent = `${pendingCount} New`;

      const selected = all.find((o) => o.id === ui.selectedRequestOrderId) || all[0];
      const sim = selected ? ui.printingSim[selected.id] : null;

      let detailHTML = '';
      if (!selected) {
        detailHTML = `<div class="card empty-state"><div class="es-icon">${ICONS.inbox}</div><h4>No print requests yet</h4><p>Submit an order from the Customer app or QR Guest page to see it here.</p></div>`;
      } else {
        const doc = selected.docs[0];
        const ranges = doc ? groupPageRanges(doc.pages) : [];
        detailHTML = `
          <div class="card elevated mb-12" style="border-top:4px solid var(--purple-700)">
            <div class="row-between mb-8">
              <div class="row" style="gap:8px">
                <span class="badge badge-purple" style="font-size:12px">${esc(selected.queueNo)}</span>
                ${selected.source === 'guest-qr' ? '<span class="badge badge-info">QR Guest</span>' : ''}
              </div>
              ${statusBadge(selected.status)}
            </div>
            <div class="fs-16 fw-800" style="font-size:17px">${esc(selected.customerName)}</div>
            <div class="fs-11 text-secondary mb-12">+91 ${esc(selected.customerMobile)} • ${fmtTime(selected.createdAt)}</div>

            <div class="card lavender mb-12" style="padding:10px 12px">
              <div class="row-between">
                <div style="min-width:0">
                  <div class="fs-11 fw-700 text-purple">Uploaded Document(s)</div>
                  ${selected.docs.map((d) => `<div class="fs-12 fw-800" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">📄 ${esc(d.name)} (${d.pageCount}p)</div>`).join('')}
                </div>
                <button class="btn btn-xs btn-outline" onclick="App.previewOrderDoc('${selected.id}')">${ICONS.eye} View</button>
              </div>
            </div>

            <div class="breakdown-row"><span class="lbl">Pages</span><span class="amt">${selected.pricing.activePages} active${selected.pricing.removedPages ? ` (${selected.pricing.removedPages} removed)` : ''}</span></div>
            <div class="breakdown-row"><span class="lbl">Copies</span><span class="amt">${selected.copies}</span></div>
            <div class="breakdown-row"><span class="lbl">Paper Type</span><span class="amt">${esc(selected.pricing.paperLabel)}</span></div>
            <div class="breakdown-row"><span class="lbl">Printing Mode</span><span class="amt">${esc(selected.pricing.colorLabel)} • ${esc(selected.pricing.modeLabel)}</span></div>
            <div class="breakdown-row"><span class="lbl">Payment Status</span><span class="amt"><span class="badge ${selected.paymentStatus === 'Paid Online' ? 'badge-success' : 'badge-warning'}">${esc(selected.paymentStatus)}</span></span></div>
            <div class="breakdown-row"><span class="lbl">Total Amount</span><span class="amt text-purple" style="font-size:16px">${money(selected.pricing.total)}</span></div>

            ${ranges.length ? `
              <div class="mt-8">
                <div class="fs-11 fw-800 text-secondary mb-8">Page-by-Page Instructions</div>
                <div class="range-summary-list">
                  ${ranges.map((r) => `<div class="range-summary-row"><strong>${r.range}</strong><span>${r.text}</span></div>`).join('')}
                </div>
              </div>` : ''}

            <div class="mt-16">
              ${selected.status === 'submitted' ? `
                <div class="row" style="gap:10px">
                  <button class="btn btn-danger" style="flex:1" onclick="App.rejectOrder('${selected.id}')">Reject Order</button>
                  <button class="btn btn-success" style="flex:1.4" onclick="App.acceptOrder('${selected.id}')">${ICONS.check} Accept Order</button>
                </div>` : ''}

              ${selected.status === 'accepted' ? `
                <button class="btn-print-big" onclick="App.startPrintJob('${selected.id}')">
                  ${ICONS.printer} PRINT NOW
                </button>
                <div class="fs-11 text-center text-secondary mt-8">Sends directly to single printer: <strong>${esc(shop.printer.model)}</strong></div>` : ''}

              ${selected.status === 'printing' ? `
                <div class="card lavender text-center">
                  <div class="fs-13 fw-800 text-purple">Printing on ${esc(shop.printer.model)}…</div>
                  <div class="progress-track"><div class="progress-fill" style="width:${sim ? sim.pct : 55}%"></div></div>
                  <div class="fs-11 fw-700 text-secondary">${sim ? sim.label : 'Processing spool queue…'}</div>
                </div>` : ''}

              ${selected.status === 'ready' ? `
                <button class="btn btn-success btn-block" onclick="App.markOrderCollected('${selected.id}')">
                  ${ICONS.check} Mark as Collected
                </button>` : ''}

              ${selected.status === 'collected' ? `
                <div class="card text-center" style="background:var(--success-bg);border-color:var(--success-border);color:var(--success);font-size:13px;font-weight:800">
                  ✓ Order Completed & Collected
                </div>` : ''}

              ${selected.status === 'rejected' ? `
                <div class="card text-center" style="background:var(--danger-bg);border-color:var(--danger-border);color:var(--danger);font-size:12.5px;font-weight:700">
                  Order Rejected
                </div>` : ''}
            </div>
          </div>`;
      }

      $('#print-request-body').innerHTML = `
        <div class="section-header" style="margin-top:0">
          <span class="section-title">Select Job (${all.length})</span>
        </div>
        <div class="chip-row">
          ${all.map((o) => `
            <button class="filter-chip ${selected && o.id === selected.id ? 'active' : ''}" onclick="App.selectRequestOrder('${o.id}')">
              ${esc(o.queueNo)} • ${esc(o.status)}
            </button>`).join('')}
        </div>
        ${detailHTML}`;
    },

    selectRequestOrder(id) {
      ui.selectedRequestOrderId = id;
      this.renderPrintRequests();
    },

    acceptOrder(id) {
      const o = state.orders.find((x) => x.id === id);
      if (!o) return;
      o.status = 'accepted';
      state.notifications.unshift({
        id: 'N-' + Date.now(),
        title: `Order #${o.queueNo} Accepted`,
        msg: `${getShop(o.shopId).name} accepted your print job.`,
        time: 'Just now',
        unread: true
      });
      saveState();
      this.refreshCurrentScreen();
      toast(`Accepted ${o.queueNo}! Ready to print.`, 'success');
    },

    rejectOrder(id) {
      const o = state.orders.find((x) => x.id === id);
      if (!o) return;
      o.status = 'rejected';
      o.rejectReason = 'Declined by shop owner (paper/printer busy).';
      state.notifications.unshift({
        id: 'N-' + Date.now(),
        title: `Order #${o.queueNo} Rejected`,
        msg: 'Shop owner declined the order. Please choose another shop.',
        time: 'Just now',
        unread: true
      });
      saveState();
      this.refreshCurrentScreen();
      toast(`Rejected ${o.queueNo}`, 'error');
    },

    startPrintJob(id) {
      const shop = getOwnerShop();
      const o = state.orders.find((x) => x.id === id);
      if (!o) return;
      if (!shop.printer.connected) {
        toast('Printer is disconnected! Connect it in Printer Settings.', 'error');
        return;
      }
      o.status = 'printing';
      shop.printer.status = 'Printing';
      const totalPages = Math.max(1, o.pricing.activePages * o.copies);
      ui.printingSim[id] = { pct: 10, label: `Sending ${totalPages} pages to printer…` };
      saveState();
      this.refreshCurrentScreen();

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const pct = Math.min(100, step * 20);
        const printed = Math.min(totalPages, Math.round((pct / 100) * totalPages));
        ui.printingSim[id] = { pct, label: `Printed ${printed} of ${totalPages} pages (${pct}%)` };
        if (ui.currentScreen === 'print-request') this.renderPrintRequests();
        if (pct >= 100) {
          clearInterval(timer);
          o.status = 'ready';
          shop.printer.status = 'Ready';
          state.notifications.unshift({
            id: 'N-' + Date.now(),
            title: `Order #${o.queueNo} Ready for Collection!`,
            msg: `Pick up at ${shop.name} with queue number ${o.queueNo}.`,
            time: 'Just now',
            unread: true
          });
          saveState();
          delete ui.printingSim[id];
          this.refreshCurrentScreen();
          toast(`${o.queueNo} finished printing! Ready for collection.`, 'success');
        }
      }, 650);
    },

    markOrderCollected(id) {
      const o = state.orders.find((x) => x.id === id);
      if (!o) return;
      o.status = 'collected';
      state.notifications.unshift({
        id: 'N-' + Date.now(),
        title: `Order #${o.queueNo} Collected`,
        msg: 'Thanks for printing with XEROFY!',
        time: 'Just now',
        unread: true
      });
      saveState();
      this.refreshCurrentScreen();
      toast(`${o.queueNo} marked as Collected!`, 'success');
    },

    /* ---- Screen 14: Printer Settings (SINGLE PRINTER ONLY) ---- */
    renderPrinterSettings() {
      const shop = getOwnerShop();
      const pr = shop.printer;
      const allSizes = ['A4', 'A3', 'Legal', 'Letter'];

      $('#printer-settings-body').innerHTML = `
        <div class="printer-device-card">
          <div class="printer-graphic ${pr.connected ? 'connected' : ''} ${pr.status === 'Printing' ? 'printing' : ''}">
            ${ICONS.printer.replace('width="20" height="20"', 'width="38" height="38"')}
          </div>
          <span class="badge ${pr.connected ? 'badge-success' : 'badge-danger'} mb-8">
            <span class="status-dot ${pr.connected ? 'pulse' : ''}"></span>
            ${pr.connected ? `Connected • ${esc(pr.status)}` : 'Disconnected'}
          </span>
          <div class="fs-15 fw-800" style="font-size:16px">${esc(pr.model)}</div>
          <div class="fs-11 text-secondary mt-8" style="margin-top:4px">1 unified printer handles all B&W, Colour, A4 & Thick paper jobs supported below.</div>
          <div class="row mt-12" style="gap:9px">
            <button class="btn btn-sm ${pr.connected ? 'btn-danger' : 'btn-success'}" style="flex:1" onclick="App.togglePrinterConnect()">
              ${pr.connected ? 'Disconnect' : 'Connect Printer'}
            </button>
            <button class="btn btn-sm btn-outline" style="flex:1" onclick="App.openPrinterPicker()">Change Model</button>
          </div>
        </div>

        <div class="card mb-12">
          <div class="fs-13 fw-800 mb-8">Supported Paper Sizes</div>
          <div class="cap-pills">
            ${allSizes.map((sz) => `<button class="cap-pill ${pr.paperSizes.includes(sz) ? 'active' : ''}" onclick="App.togglePrinterSize('${sz}')">${pr.paperSizes.includes(sz) ? '✓' : '+'} ${sz}</button>`).join('')}
          </div>
        </div>

        <div class="card mb-12">
          <div class="fs-13 fw-800 mb-8">Supported Colour Modes</div>
          <div class="cap-pills">
            <button class="cap-pill ${pr.colorModes.includes('bw') ? 'active' : ''}" onclick="App.togglePrinterColor('bw')">✓ Black & White</button>
            <button class="cap-pill ${pr.colorModes.includes('color') ? 'active' : ''}" onclick="App.togglePrinterColor('color')">${pr.colorModes.includes('color') ? '✓' : '+'} Colour Printing</button>
          </div>
        </div>

        <div class="card mb-12">
          <div class="fs-13 fw-800 mb-8">Supported Printing Modes</div>
          <div class="cap-pills">
            <button class="cap-pill ${pr.printModes.includes('single') ? 'active' : ''}" onclick="App.togglePrinterMode('single')">✓ Single-Sided</button>
            <button class="cap-pill ${pr.printModes.includes('double') ? 'active' : ''}" onclick="App.togglePrinterMode('double')">${pr.printModes.includes('double') ? '✓' : '+'} Double-Sided (Duplex)</button>
          </div>
        </div>

        <button class="btn btn-primary btn-block" id="btn-test-printer" ${pr.connected ? '' : 'disabled'} onclick="App.testPrinter()">
          ${ICONS.printer} Test Printer
        </button>
        <div id="test-printer-log" class="mt-8"></div>`;
    },

    togglePrinterConnect() {
      const shop = getOwnerShop();
      shop.printer.connected = !shop.printer.connected;
      shop.printer.status = shop.printer.connected ? 'Ready' : 'Offline';
      saveState();
      this.renderPrinterSettings();
      toast(shop.printer.connected ? 'Single printer connected!' : 'Printer disconnected', shop.printer.connected ? 'success' : 'default');
    },

    openPrinterPicker() {
      const shop = getOwnerShop();
      const body = `
        <div class="fs-12 text-secondary mb-12">Select your shop's <strong>one</strong> primary printer. (Single printer mode)</div>
        <div class="col">
          ${PRINTER_MODELS.map((m, idx) => `
            <button class="payment-option ${shop.printer.model === m.name ? 'active' : ''}" style="margin:0;text-align:left" onclick="App.selectPrinterModel(${idx})">
              <span class="pay-radio"></span>
              <div>
                <div class="fs-13 fw-800">${esc(m.name)}</div>
                <div class="fs-11 text-secondary">${m.sizes.join(', ')} • ${m.colors.includes('color') ? 'B&W + Colour' : 'B&W Only'} • Duplex</div>
              </div>
            </button>`).join('')}
        </div>`;
      this.openModal('Select Single Printer', body);
    },

    selectPrinterModel(idx) {
      const m = PRINTER_MODELS[idx];
      const shop = getOwnerShop();
      shop.printer = {
        connected: true,
        status: 'Ready',
        model: m.name,
        paperSizes: [...m.sizes],
        colorModes: [...m.colors],
        printModes: [...m.modes]
      };
      saveState();
      this.closeModal();
      this.renderPrinterSettings();
      toast(`Connected to ${m.name}`, 'success');
    },

    togglePrinterSize(sz) {
      const shop = getOwnerShop();
      const arr = shop.printer.paperSizes;
      const i = arr.indexOf(sz);
      if (i >= 0 && arr.length > 1) arr.splice(i, 1);
      else if (i < 0) arr.push(sz);
      saveState();
      this.renderPrinterSettings();
    },

    togglePrinterColor(c) {
      const shop = getOwnerShop();
      if (c === 'bw') return; // B&W always supported
      const arr = shop.printer.colorModes;
      const i = arr.indexOf('color');
      if (i >= 0) arr.splice(i, 1);
      else arr.push('color');
      saveState();
      this.renderPrinterSettings();
    },

    togglePrinterMode(m) {
      const shop = getOwnerShop();
      if (m === 'single') return;
      const arr = shop.printer.printModes;
      const i = arr.indexOf('double');
      if (i >= 0) arr.splice(i, 1);
      else arr.push('double');
      saveState();
      this.renderPrinterSettings();
    },

    testPrinter() {
      const shop = getOwnerShop();
      const log = $('#test-printer-log');
      const btn = $('#btn-test-printer');
      if (!log || !btn) return;
      btn.disabled = true;
      shop.printer.status = 'Printing';
      log.innerHTML = `<div class="card lavender"><div class="fs-12 fw-800 text-purple">Sending XEROFY Diagnostic Page…</div><div class="progress-track"><div class="progress-fill" id="tp-fill" style="width:15%"></div></div><div class="fs-11 text-secondary" id="tp-msg">Connecting to ${esc(shop.printer.model)}…</div></div>`;
      setTimeout(() => { $('#tp-fill') && ($('#tp-fill').style.width = '60%'); $('#tp-msg') && ($('#tp-msg').textContent = 'Checking toner, rollers & A4 tray…'); }, 550);
      setTimeout(() => {
        shop.printer.status = 'Ready';
        saveState();
        $('#tp-fill') && ($('#tp-fill').style.width = '100%');
        $('#tp-msg') && ($('#tp-msg').innerHTML = '<strong style="color:var(--success)">✓ Test page printed successfully! All systems OK.</strong>');
        btn.disabled = false;
        toast('Test page printed successfully!', 'success');
      }, 1350);
    },

    /* ---- Screen 15: Price Settings ---- */
    renderPriceSettings() {
      const shop = getOwnerShop();
      const p = shop.prices;
      const sample10 = (1 * (p.colorSingle + p.thickPaper)) + (9 * (p.bwSingle + p.normalPaper));

      $('#price-settings-body').innerHTML = `
        <form onsubmit="App.savePriceSettings(event)">
          <div class="card elevated mb-12">
            <div class="fs-13 fw-800 mb-8">Printing Rates (per page side)</div>
            <div class="price-grid">
              <div class="price-input-box">
                <label>B&W Single-Sided</label>
                <div class="currency-input"><span>₹</span><input id="pr-bw-s" type="number" step="0.1" min="0" value="${p.bwSingle}" oninput="App.updateLivePriceQuote()" required /></div>
              </div>
              <div class="price-input-box">
                <label>B&W Double-Sided</label>
                <div class="currency-input"><span>₹</span><input id="pr-bw-d" type="number" step="0.1" min="0" value="${p.bwDouble}" oninput="App.updateLivePriceQuote()" required /></div>
              </div>
              <div class="price-input-box">
                <label>Colour Single-Sided</label>
                <div class="currency-input"><span>₹</span><input id="pr-col-s" type="number" step="0.1" min="0" value="${p.colorSingle}" oninput="App.updateLivePriceQuote()" required /></div>
              </div>
              <div class="price-input-box">
                <label>Colour Double-Sided</label>
                <div class="currency-input"><span>₹</span><input id="pr-col-d" type="number" step="0.1" min="0" value="${p.colorDouble}" oninput="App.updateLivePriceQuote()" required /></div>
              </div>
            </div>
          </div>

          <div class="card elevated mb-12">
            <div class="fs-13 fw-800 mb-8">Paper Rates (per sheet)</div>
            <div class="price-grid">
              <div class="price-input-box">
                <label>Normal A4 Paper</label>
                <div class="currency-input"><span>₹</span><input id="pr-pap-n" type="number" step="0.1" min="0" value="${p.normalPaper}" oninput="App.updateLivePriceQuote()" required /></div>
              </div>
              <div class="price-input-box">
                <label>Thick Paper (160 GSM)</label>
                <div class="currency-input"><span>₹</span><input id="pr-pap-t" type="number" step="0.1" min="0" value="${p.thickPaper}" oninput="App.updateLivePriceQuote()" required /></div>
              </div>
            </div>
          </div>

          <div class="card lavender mb-16">
            <div class="fs-11 fw-800 text-purple">Live Sample Quote Preview</div>
            <div class="row-between mt-8">
              <span class="fs-12 text-secondary">1 Colour Thick + 9 B&W Normal A4</span>
              <strong class="fs-16 text-purple" id="live-price-quote">${money(sample10)}</strong>
            </div>
            <div class="fs-11 text-muted mt-8">Changes instantly apply to Customer Price Summary & QR Guest Page for ${esc(shop.name)}.</div>
          </div>

          <button type="submit" class="btn btn-primary btn-block">Save Changes</button>
        </form>`;
    },

    updateLivePriceQuote() {
      const colS = parseFloat($('#pr-col-s')?.value) || 0;
      const bwS = parseFloat($('#pr-bw-s')?.value) || 0;
      const papN = parseFloat($('#pr-pap-n')?.value) || 0;
      const papT = parseFloat($('#pr-pap-t')?.value) || 0;
      const est = (colS + papT) + 9 * (bwS + papN);
      if ($('#live-price-quote')) $('#live-price-quote').textContent = money(est);
    },

    savePriceSettings(e) {
      e.preventDefault();
      const shop = getOwnerShop();
      shop.prices = {
        bwSingle: parseFloat($('#pr-bw-s').value) || 0,
        bwDouble: parseFloat($('#pr-bw-d').value) || 0,
        colorSingle: parseFloat($('#pr-col-s').value) || 0,
        colorDouble: parseFloat($('#pr-col-d').value) || 0,
        normalPaper: parseFloat($('#pr-pap-n').value) || 0,
        thickPaper: parseFloat($('#pr-pap-t').value) || 0
      };
      saveState();
      toast('Shop prices saved & live for customers!', 'success');
    },

    /* ---- Screen 16: QR Code Screen ---- */
    renderQRCodeScreen() {
      const shop = getOwnerShop();
      const url = getGuestURL(shop.id);
      const qrSvg = QR.toSVG(url, '#2E1065', '#FFFFFF', 3);

      $('#qr-code-body').innerHTML = `
        <div class="qr-poster-card">
          <div class="brand-lockup" style="justify-content:center;margin-bottom:6px">
            <div class="brand-icon" style="width:28px;height:28px">${ICONS.printer.replace('20','15').replace('20','15')}</div>
            <span class="brand-text" style="font-size:16px">XEROFY</span>
          </div>
          <div style="font-size:19px;font-weight:800;color:var(--purple-900)">${esc(shop.name)}</div>
          <span class="badge badge-purple mt-8">Shop ID: ${esc(shop.id)}</span>
          <div>
            <div class="qr-frame" id="shop-qr-svg-wrap">${qrSvg}</div>
          </div>
          <div class="fs-12 fw-700 text-secondary">Scan to Upload & Print — No App Required!</div>
          <div class="fs-11 text-muted mt-8" style="word-break:break-all">${esc(url)}</div>
        </div>

        <div class="row mb-12" style="gap:10px">
          <button class="btn btn-primary" style="flex:1" onclick="App.downloadShopQR()">${ICONS.download} Download QR</button>
          <button class="btn btn-outline" style="flex:1" onclick="App.shareShopQR()">${ICONS.share} Share QR</button>
        </div>

        <a href="${esc(url)}" target="_blank" class="btn btn-secondary btn-block mb-12">
          ${ICONS.external} Open Guest Printing Webpage
        </a>

        <div class="card lavender fs-12 text-secondary">
          <strong class="text-purple">How it works:</strong> Print this poster and stick it at your counter. Walk-in customers without the XEROFY app can scan the QR code, upload files, customize pages, and receive a live queue number straight into your dashboard!
        </div>`;
    },

    downloadShopQR() {
      const shop = getOwnerShop();
      const url = getGuestURL(shop.id);
      const matrix = QR.encode(url);
      const n = matrix.length;

      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 820;
      const ctx = canvas.getContext('2d');

      // White poster background + purple border
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 640, 820);
      const grad = ctx.createLinearGradient(0, 0, 640, 140);
      grad.addColorStop(0, '#4C1D95');
      grad.addColorStop(1, '#7C3AED');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 640, 140);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 44px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('XEROFY', 320, 74);
      ctx.font = '600 18px sans-serif';
      ctx.fillText('Upload. Customize. Print. Collect.', 320, 110);

      ctx.fillStyle = '#1C1532';
      ctx.font = '800 28px sans-serif';
      ctx.fillText(shop.name, 320, 200);
      ctx.fillStyle = '#6D28D9';
      ctx.font = '700 20px sans-serif';
      ctx.fillText('Shop ID: ' + shop.id, 320, 234);

      // Draw crisp QR matrix
      const qrBox = 420;
      const quiet = 3;
      const cell = qrBox / (n + quiet * 2);
      const ox = (640 - qrBox) / 2;
      const oy = 266;
      ctx.strokeStyle = '#6D28D9';
      ctx.lineWidth = 6;
      ctx.strokeRect(ox - 10, oy - 10, qrBox + 20, qrBox + 20);
      ctx.fillStyle = '#2E1065';
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (matrix[r][c] === 1) {
            ctx.fillRect(ox + (c + quiet) * cell, oy + (r + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
          }
        }
      }

      ctx.fillStyle = '#4C1D95';
      ctx.font = '800 22px sans-serif';
      ctx.fillText('Scan to Print — No App Needed', 320, 748);
      ctx.fillStyle = '#64748B';
      ctx.font = '500 14px sans-serif';
      ctx.fillText(shop.address.slice(0, 56), 320, 780);

      const link = document.createElement('a');
      link.download = `XEROFY-QR-${shop.id}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast(`Downloaded XEROFY-QR-${shop.id}.png`, 'success');
    },

    async shareShopQR() {
      const shop = getOwnerShop();
      const url = getGuestURL(shop.id);
      try {
        if (navigator.share) {
          await navigator.share({ title: `Print at ${shop.name} — XEROFY`, text: `Scan or open this link to upload & print at ${shop.name} (${shop.id}):`, url });
          return;
        }
      } catch (_) {}
      try {
        await navigator.clipboard.writeText(url);
        toast('Shop QR link copied to clipboard!', 'success');
      } catch {
        toast(`Link ready: ${url}`, 'default');
      }
    },

    /* ---- Reusable Modals: Preview, QR Scanner, Notifications, Settings ---- */
    openModal(title, bodyHTML, footerHTML = '') {
      $('#modal-title').textContent = title;
      $('#modal-body').innerHTML = bodyHTML;
      const ft = $('#modal-footer');
      if (footerHTML) {
        ft.innerHTML = footerHTML;
        ft.style.display = 'flex';
      } else {
        ft.style.display = 'none';
      }
      $('#modal-backdrop').classList.add('open');
    },

    closeModal() {
      $('#modal-backdrop').classList.remove('open');
    },

    openDocPreview(docIdx = ui.activeDocIdx, pageNum = ui.selectedPageNums[0] || 1, isGuest = false) {
      const docs = isGuest ? ui.guest.docs : ui.draftDocs;
      const doc = docs[docIdx] || docs[0];
      if (!doc) {
        toast('Upload a document first to preview', 'default');
        return;
      }
      const p = doc.pages.find((x) => x.page === pageNum) || doc.pages[0];
      this.renderPreviewModal(doc, p, docIdx, isGuest);
    },

    previewOrderDoc(orderId) {
      const order = state.orders.find((o) => o.id === orderId);
      if (!order || !order.docs[0]) return;
      this.renderPreviewModal(order.docs[0], order.docs[0].pages[0], 0, false, true);
    },

    renderPreviewModal(doc, p, docIdx, isGuest, readOnly = false) {
      const prefix = isGuest ? 'GuestApp' : 'App';
      const isBW = p.color === 'bw';
      const isThick = p.paper === 'thick';
      const body = `
        <div class="row-between mb-8">
          <span class="badge badge-purple">Page ${p.page} of ${doc.pageCount}</span>
          <div class="row" style="gap:4px">
            <span class="badge ${isBW ? 'badge-purple' : 'badge-info'}">${isBW ? 'B&W' : 'Colour'}</span>
            <span class="badge ${isThick ? 'badge-warning' : 'badge-purple'}">${isThick ? 'Thick' : 'A4'}</span>
            ${p.sides === 'double' ? '<span class="badge badge-info">Duplex</span>' : ''}
          </div>
        </div>
        <div class="preview-sheet ${isBW ? 'bw' : ''} ${isThick ? 'thick' : ''}">
          <div class="preview-sheet-bar"></div>
          <div class="fs-13 fw-800" style="color:#4c1d95;margin-bottom:4px">${p.page === 1 ? esc(doc.name.replace(/\.[^.]+$/, '').replace(/_/g, ' ')) : `Section ${p.page - 1} — Detailed Analysis`}</div>
          <div class="fs-11 text-secondary mb-12">XEROFY Live Print Preview • ${p.sides === 'double' ? 'Front/Back Duplex Sheet' : 'Single-Sided Sheet'}</div>
          <div class="preview-line accent" style="width:92%"></div>
          <div class="preview-line" style="width:100%"></div>
          <div class="preview-line" style="width:88%"></div>
          <div class="preview-chart">
            <span style="height:40%;background:#a78bfa"></span>
            <span style="height:75%;background:#7c3aed"></span>
            <span style="height:58%;background:#38bdf8"></span>
            <span style="height:92%;background:#ec4899"></span>
            <span style="height:68%;background:#10b981"></span>
          </div>
          <div class="preview-line" style="width:96%"></div>
          <div class="preview-line" style="width:84%"></div>
          <div class="preview-line" style="width:90%"></div>
          <div class="preview-line accent" style="width:52%;margin-top:14px"></div>
          <div style="position:absolute;bottom:10px;right:14px;font-size:10px;color:#94a3b8;font-weight:700">Page ${p.page} / ${doc.pageCount}</div>
        </div>
        ${!readOnly ? `
          <div class="row-between mt-12">
            <button class="btn btn-xs btn-outline" ${p.page <= 1 ? 'disabled' : ''} onclick="${prefix}.openDocPreview(${docIdx},${p.page - 1})">← Prev</button>
            <span class="fs-11 text-secondary fw-700">${p.removed ? '⚠ Marked Removed' : 'Ready to print'}</span>
            <button class="btn btn-xs btn-outline" ${p.page >= doc.pageCount ? 'disabled' : ''} onclick="${prefix}.openDocPreview(${docIdx},${p.page + 1})">Next →</button>
          </div>` : ''}`;
      this.openModal(doc.name, body);
    },

    openQRScanner() {
      const body = `
        <div class="text-center">
          <div class="scanner-box">
            <div class="scanner-corners"></div>
            <div class="scanner-laser"></div>
            <div style="color:#c4b5fd;font-size:12px;font-weight:700;padding:0 36px">Align Shop QR Code inside frame</div>
          </div>
          <div class="fs-12 text-secondary mb-12">Simulated scanner — pick a shop QR to open its Guest Print Page or select it directly:</div>
          <div class="col">
            ${state.shops.slice(0, 3).map((s) => `
              <div class="card row-between" style="padding:10px 12px;text-align:left">
                <div>
                  <div class="fs-12 fw-800">${esc(s.name)}</div>
                  <div class="fs-11 text-muted">${esc(s.id)}</div>
                </div>
                <div class="row" style="gap:5px">
                  <button class="btn btn-xs btn-primary" onclick="App.closeModal();App.selectShop('${s.id}')">Use App</button>
                  <a href="${esc(getGuestURL(s.id))}" target="_blank" class="btn btn-xs btn-outline" onclick="App.closeModal()">Guest Web</a>
                </div>
              </div>`).join('')}
          </div>
        </div>`;
      this.openModal('Scan Shop QR Code', body);
    },

    openNotifications() {
      state.notifications.forEach((n) => { n.unread = false; });
      saveState();
      const dot = $('#cust-notif-dot');
      if (dot) dot.style.display = 'none';
      const body = state.notifications.length === 0
        ? `<div class="empty-state fs-12">No notifications yet.</div>`
        : `<div class="col">${state.notifications.map((n) => `
            <div class="card lavender" style="padding:11px 12px">
              <div class="row-between"><strong class="fs-12 text-purple">${esc(n.title)}</strong><span class="fs-11 text-muted">${esc(n.time)}</span></div>
              <div class="fs-12 text-secondary mt-8" style="margin-top:3px">${esc(n.msg)}</div>
            </div>`).join('')}</div>`;
      this.openModal('Notifications', body);
    },

    openSettingsModal() {
      const body = `
        <div class="col">
          <div class="card row-between" style="padding:12px">
            <div><div class="fs-13 fw-800">Push Notifications</div><div class="fs-11 text-secondary">Order status & ready alerts</div></div>
            <label class="toggle-switch purple">
              <input type="checkbox" ${state.settings.notifications ? 'checked' : ''} onchange="App.toggleSetting('notifications',this.checked)" />
              <span class="toggle-slider"></span>
            </label>
          </div>
          <button class="menu-row" onclick="App.closeModal();App.toggleExpandView()">
            <span class="menu-row-left"><span class="m-icon">⛶</span>Toggle Full-Width / Phone View</span>${ICONS.chevron}
          </button>
          <a href="${esc(getGuestURL(getOwnerShop().id))}" target="_blank" class="menu-row">
            <span class="menu-row-left"><span class="m-icon">${ICONS.qr}</span>Open Guest QR Webpage</span>${ICONS.external}
          </a>
          <form class="card elevated" onsubmit="App.submitContact(event)">
            <div class="fs-13 fw-800 mb-8">Contact XEROFY</div>
            <input class="form-input mb-8" name="name" placeholder="Your name" required />
            <input class="form-input mb-8" name="mobile" pattern="[0-9]{10}" placeholder="10-digit mobile" />
            <input class="form-input mb-8" name="email" type="email" placeholder="Email (optional)" />
            <textarea class="form-input mb-8" name="message" placeholder="How can we help?" required></textarea>
            <button class="btn btn-primary btn-block" type="submit">Send Message</button>
          </form>
          <button class="menu-row" onclick="App.closeModal();App.resetDemoData()" style="color:var(--danger)">
            <span class="menu-row-left"><span class="m-icon" style="background:var(--danger-bg);color:var(--danger)">↺</span>Reset Local Demo Data</span>${ICONS.chevron}
          </button>
          <div class="text-center fs-11 text-muted mt-8">XEROFY Smart Printing Prototype v1.0<br/>Frontend Demo • localStorage Sync Enabled</div>
        </div>`;
      this.openModal('Settings', body);
    },

    toggleSetting(key, val) {
      state.settings[key] = val;
      saveState();
      toast('Setting updated');
    }
  };

  /* ------------------------------------------------------------------------
     10. GUEST QR PRINTING WEBPAGE CONTROLLER (guest.html)
     ------------------------------------------------------------------------ */
  const GuestApp = {
    init() {
      const params = new URLSearchParams(window.location.search);
      const qShop = params.get('shop');
      const found = state.shops.find((s) => s.id === qShop);
      ui.guest.shopId = found ? found.id : state.shops[0].id;

      // Seed 1 sample doc if empty so page feels rich? Start clean with easy 1-click button
      this.render();

      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) {
          state = loadState();
          this.render();
        }
      });
    },

    getShop() {
      return getShop(ui.guest.shopId);
    },

    switchShop(id) {
      ui.guest.shopId = id;
      ui.guest.submittedOrderId = null;
      this.render();
    },

    loadSamples() {
      ui.guest.docs = [
        {
          id: 'gdoc-1',
          name: 'Assignment_Cover_and_Report.pdf',
          type: 'pdf',
          sizeLabel: '1.6 MB',
          pageCount: 10,
          pages: buildDefaultPages(10, { coverColorThick: true })
        }
      ];
      ui.guest.activeDocIdx = 0;
      ui.guest.selectedPageNums = [1];
      ui.guest.rangeFrom = 2;
      ui.guest.rangeTo = 10;
      this.render();
      toast('Loaded sample document (10 pages)', 'success');
    },

    setActiveDoc(i) { ui.guest.activeDocIdx = i; ui.guest.selectedPageNums = [1]; this.render(); },
    togglePageSelect(p) { ui.guest.selectedPageNums = [p]; this.render(); },
    setRange(w, v) { const n = Math.max(1, parseInt(v, 10) || 1); if (w === 'from') ui.guest.rangeFrom = n; else ui.guest.rangeTo = n; },
    selectPageRange() {
      const doc = ui.guest.docs[ui.guest.activeDocIdx];
      if (!doc) return;
      const a = Math.max(1, Math.min(doc.pageCount, ui.guest.rangeFrom));
      const b = Math.max(a, Math.min(doc.pageCount, ui.guest.rangeTo));
      ui.guest.selectedPageNums = [];
      for (let p = a; p <= b; p++) ui.guest.selectedPageNums.push(p);
      this.render();
    },
    selectAllPages() {
      const doc = ui.guest.docs[ui.guest.activeDocIdx];
      if (!doc) return;
      ui.guest.selectedPageNums = doc.pages.map((p) => p.page);
      this.render();
    },
    applyPageProp(prop, val) {
      const doc = ui.guest.docs[ui.guest.activeDocIdx];
      if (!doc) return;
      doc.pages.forEach((p) => { if (ui.guest.selectedPageNums.includes(p.page)) { p[prop] = val; p.removed = false; } });
      this.render();
    },
    toggleRemoveSelected() {
      const doc = ui.guest.docs[ui.guest.activeDocIdx];
      if (!doc) return;
      const first = doc.pages.find((p) => p.page === ui.guest.selectedPageNums[0]);
      const val = first ? !first.removed : true;
      doc.pages.forEach((p) => { if (ui.guest.selectedPageNums.includes(p.page)) p.removed = val; });
      this.render();
    },
    changeCopies(d) { ui.guest.copies = Math.max(1, Math.min(50, ui.guest.copies + d)); this.render(); },
    applyCoverPreset() {
      const shop = this.getShop();
      const doc = ui.guest.docs[ui.guest.activeDocIdx];
      if (!doc) return;
      const canColor = shop.printer.colorModes.includes('color');
      doc.pages.forEach((p) => {
        p.removed = false;
        if (p.page === 1) { p.color = canColor ? 'color' : 'bw'; p.paper = 'thick'; p.sides = 'single'; }
        else { p.color = 'bw'; p.paper = 'normal'; p.sides = 'single'; }
      });
      this.render();
      toast('Preset applied: Page 1 Colour + Thick, rest B&W', 'success');
    },
    openDocPreview(idx = ui.guest.activeDocIdx, p = ui.guest.selectedPageNums[0] || 1) {
      App.openDocPreview(idx, p, true);
    },
    setPayment(m) { ui.guest.paymentMethod = m; this.render(); },
    setCustomerField(field, val) { ui.guest[field] = val; },

    submitGuestOrder() {
      const shop = this.getShop();
      if (ui.guest.docs.length === 0) {
        toast('Please upload at least one document first', 'error');
        return;
      }
      const name = (ui.guest.customerName || $('#g-name')?.value || 'Walk-in Guest').trim() || 'Walk-in Guest';
      const mobile = (ui.guest.customerMobile || $('#g-mobile')?.value || '0000000000').trim();
      const qNo = 'Q-' + String(state.nextQueueNum++).padStart(3, '0');
      const id = 'ORD-' + Math.floor(9100 + Math.random() * 899);
      const docsClone = JSON.parse(JSON.stringify(ui.guest.docs));
      const pricing = computePricing(docsClone, ui.guest.copies, shop.prices);

      const order = {
        id,
        queueNo: qNo,
        shopId: shop.id,
        customerName: name,
        customerMobile: mobile,
        source: 'guest-qr',
        status: 'submitted',
        paymentMethod: ui.guest.paymentMethod,
        paymentStatus: ui.guest.paymentMethod === 'online' ? 'Paid Online' : 'Pay at Shop',
        createdAt: new Date().toISOString(),
        docs: docsClone,
        copies: ui.guest.copies,
        pricing
      };

      state.orders.unshift(order);
      saveState();
      ui.guest.submittedOrderId = order.id;
      this.render();
      toast(`Order submitted! Queue #${qNo}`, 'success');
    },

    newOrder() {
      ui.guest.submittedOrderId = null;
      ui.guest.docs = [];
      ui.guest.copies = 1;
      this.render();
    },

    render() {
      const root = $('#guest-app-root');
      if (!root) return;
      const shop = this.getShop();

      // Post-submission confirmation screen with live queue tracker
      if (ui.guest.submittedOrderId) {
        const order = state.orders.find((o) => o.id === ui.guest.submittedOrderId);
        if (order) {
          const stageIdx = ORDER_STAGES.findIndex((s) => s.key === order.status);
          root.innerHTML = `
            <div style="max-width:560px;margin:0 auto">
              <div class="queue-hero">
                <div class="queue-label">Guest Order Confirmed • No App Needed</div>
                <div class="queue-number">${esc(order.queueNo)}</div>
                <div class="queue-sub">${esc(shop.name)} (${esc(shop.id)})</div>
                <div class="mt-8">${statusBadge(order.status)}</div>
              </div>
              <div class="card elevated mb-12">
                <div class="fs-14 fw-800 mb-12">Live Order Status</div>
                <div class="timeline">
                  ${ORDER_STAGES.map((st, idx) => `
                    <div class="tl-step ${idx < stageIdx ? 'done' : idx === stageIdx ? 'done current' : 'pending'}">
                      <div class="tl-node">${idx <= stageIdx ? ICONS.check : idx + 1}</div>
                      <div class="tl-content"><h4>${st.label}</h4><p>${st.desc}</p></div>
                    </div>`).join('')}
                </div>
              </div>
              <div class="card mb-16">
                <div class="breakdown-row"><span class="lbl">Customer</span><span class="amt">${esc(order.customerName)}</span></div>
                <div class="breakdown-row"><span class="lbl">Pages × Copies</span><span class="amt">${order.pricing.activePages} pg × ${order.copies}</span></div>
                <div class="breakdown-row"><span class="lbl">Payment</span><span class="amt">${esc(order.paymentStatus)}</span></div>
                <div class="breakdown-row"><span class="lbl">Total</span><span class="amt text-purple" style="font-size:17px">${money(order.pricing.total)}</span></div>
              </div>
              <div class="row" style="gap:10px">
                <button class="btn btn-primary" style="flex:1" onclick="GuestApp.newOrder()">Print Another Document</button>
                <a href="index.html" class="btn btn-outline">Open Shop App</a>
              </div>
            </div>`;
          return;
        }
      }

      const pricing = computePricing(ui.guest.docs, ui.guest.copies, shop.prices);

      root.innerHTML = `
        <div class="guest-shop-banner">
          <div class="g-art">${shopArtwork(shop, 140, 'guest')}</div>
          <div class="g-info">
            <div class="row" style="flex-wrap:wrap;gap:6px">
              <span class="badge ${shop.online ? 'badge-success' : 'badge-danger'}">${shop.online ? 'Open Now' : 'Offline'}</span>
              <span class="badge badge-purple">${esc(shop.id)}</span>
              <span class="shop-rating">${ICONS.star} ${shop.rating}</span>
            </div>
            <h1 style="font-size:21px;font-weight:800;color:var(--purple-900)">${esc(shop.name)}</h1>
            <div class="guest-address-line">${ICONS.pin}<span>${esc(shop.address)}</span></div>
            <div class="row-between mt-8" style="flex-wrap:wrap;gap:8px">
              <span class="fs-11 fw-700 text-purple">Printer: ${esc(shop.printer.model)} • B&W ₹${shop.prices.bwSingle} • Colour ${shop.printer.colorModes.includes('color') ? `₹${shop.prices.colorSingle}` : 'N/A'}</span>
              <select class="form-select" style="width:auto;padding:5px 10px;font-size:11.5px" onchange="GuestApp.switchShop(this.value)">
                ${state.shops.map((s) => `<option value="${s.id}" ${s.id === shop.id ? 'selected' : ''}>Switch: ${esc(s.name)}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        <div class="guest-grid">
          <div class="col" style="gap:14px">
            <div class="card elevated">
              <div class="row-between mb-12" style="flex-wrap:wrap;gap:8px">
                <h2 class="fs-14 fw-800">1. Upload Documents</h2>
                <button class="btn btn-xs btn-secondary" onclick="GuestApp.loadSamples()">${ICONS.spark} Load Sample PDF</button>
              </div>
              <label class="upload-dropzone" style="display:block;padding:20px 14px">
                <input type="file" multiple accept=".pdf,.doc,.docx" style="display:none" onchange="App.handleFilesSelected(this.files,true);this.value=''" />
                <div class="upload-icon-circle" style="width:46px;height:46px">${ICONS.upload}</div>
                <h4>Upload PDF or Word Documents</h4>
                <p>No login or app download required</p>
              </label>
              ${ui.guest.docs.map((d, i) => `
                <div class="doc-item" style="margin-bottom:8px">
                  <div class="doc-item-top" style="flex-wrap:wrap">
                    <div class="file-type-badge ${d.type}">${d.type.toUpperCase()}</div>
                    <div class="doc-info">
                      <div class="doc-name">${esc(d.name)}</div>
                      <div class="doc-meta">${esc(d.sizeLabel)} • ${d.pageCount} pages</div>
                    </div>
                    <div class="row" style="gap:6px;flex-shrink:0">
                      <button class="btn btn-xs btn-outline" onclick="GuestApp.openDocPreview(${i},1)">${ICONS.eye} Preview</button>
                      <button class="icon-btn" style="width:30px;height:30px;color:var(--danger);background:var(--danger-bg)" onclick="App.removeDoc(${i},true)">${ICONS.trash}</button>
                    </div>
                  </div>
                </div>`).join('')}
            </div>

            <div class="card elevated">
              <h2 class="fs-14 fw-800 mb-12">2. Customize Pages & Print Options</h2>
              ${ui.guest.docs.length > 0
                ? App.buildCustomizerHTML(ui.guest.docs, ui.guest.activeDocIdx, ui.guest.selectedPageNums, ui.guest.rangeFrom, ui.guest.rangeTo, ui.guest.copies, shop, 'guest')
                : `<div class="card lavender text-center fs-12 text-secondary" style="padding:16px">Upload a document above (or click <strong>Load Sample PDF</strong>) to choose B&amp;W / Colour, paper thickness, sides, copies &amp; remove pages.</div>`}
            </div>
          </div>

          <div class="card elevated" style="position:sticky;top:82px">
            <h2 class="fs-14 fw-800 mb-12">3. Price Summary & Submit</h2>
            <div class="form-group">
              <label class="form-label">Your Name (for counter pickup)</label>
              <input class="form-input" id="g-name" placeholder="e.g. Kabir Mehta" value="${esc(ui.guest.customerName)}" oninput="GuestApp.setCustomerField('customerName',this.value)" />
            </div>
            <div class="form-group">
              <label class="form-label">Mobile Number (optional)</label>
              <input class="form-input" id="g-mobile" maxlength="10" placeholder="10-digit number" value="${esc(ui.guest.customerMobile)}" oninput="GuestApp.setCustomerField('customerMobile',this.value)" />
            </div>

            ${pricing.items.length === 0 ? `<div class="card lavender text-center fs-12 text-secondary mb-12">Upload a document to see itemized pricing from <strong>${esc(shop.name)}</strong>.</div>` : `
              <div class="mb-12">
                ${pricing.items.map((it) => `<div class="breakdown-row"><span class="lbl">${it.label}<small>${it.detail}</small></span><span class="amt">${money(it.sub)}</span></div>`).join('')}
                ${pricing.copies > 1 ? `<div class="breakdown-row"><span class="lbl">Copies</span><span class="amt">× ${pricing.copies}</span></div>` : ''}
                <div class="total-row"><span class="lbl">Total</span><span class="amt">${money(pricing.total)}</span></div>
              </div>`}

            <div class="seg-tabs mb-12">
              <button class="seg-tab ${ui.guest.paymentMethod === 'offline' ? 'active' : ''}" onclick="GuestApp.setPayment('offline')">Pay at Shop</button>
              <button class="seg-tab ${ui.guest.paymentMethod === 'online' ? 'active' : ''}" onclick="GuestApp.setPayment('online')">Pay Online</button>
            </div>

            <button class="btn btn-primary btn-block" ${ui.guest.docs.length === 0 || !shop.online ? 'disabled' : ''} onclick="GuestApp.submitGuestOrder()">
              ${!shop.online ? 'Shop Currently Offline' : `Submit Order & Get Queue # ${ICONS.check}`}
            </button>
            <div class="fs-11 text-center text-muted mt-8">Your order sends straight to ${esc(shop.name)}'s XEROFY dashboard.</div>
          </div>
        </div>`;
    }
  };

  window.App = App;
  window.GuestApp = GuestApp;
  window.XerofyQR = QR;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
  } else {
    App.init();
  }
})();
