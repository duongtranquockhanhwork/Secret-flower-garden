(() => {
  const N = NOI_DUNG, $ = (s) => document.querySelector(s), body = document.body;

  /* ---------- Chữ ---------- */
  function ngayLe() {
    if (N.ngayLe === "8/3" || N.ngayLe === "20/10") return N.ngayLe;
    const d = new Date(), so = (d.getMonth() + 1) * 100 + d.getDate();
    return so > 322 && so <= 1103 ? "20/10" : "8/3";   // ngày lễ sắp tới, mở muộn 2 tuần vẫn đúng
  }
  const ten = N.tenCoAy.trim() || "cậu";
  const chu = (s, them = {}) =>
    s.replace(/\{(\w+)\}/g, (m, k) => ({ ten, ngay: ngayLe(), ...them })[k] ?? m);
  const tao = (the, lop, noi) => {
    const e = document.createElement(the);
    if (lop) e.className = lop;
    if (noi != null) e.textContent = noi;
    return e;
  };
  function sangCanh(id) {
    document.querySelectorAll(".canh").forEach((c) => (c.hidden = c.id !== id));
    body.dataset.canh = id;
    const c = $("#" + id);
    c.classList.add("hien");
    if (c.tabIndex === -1) c.focus({ preventScroll: true });
  }

  /* ---------- Trời và cỏ ---------- */
  let hat = 7;
  const nn = () => (hat = (hat * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) {
    const s = tao("s");
    s.style.cssText = `left:${nn() * 100}%;top:${nn() * 62}%;--k:${(1 + nn() * 1.8).toFixed(1)}px;--o:${(0.3 + nn() * 0.6).toFixed(2)}`;
    $("#sao").append(s);
  }
  let co = "";
  for (let i = 0; i < 130; i++) {
    const x = nn() * 1000, h = 25 + nn() * 65, l = (nn() - 0.5) * 34;
    co += `<path stroke-width="${(1.5 + nn() * 2.2).toFixed(1)}" d="M${x} 100Q${x} ${100 - h * 0.6} ${x + l} ${100 - h}"/>`;
  }
  $("#co").innerHTML = `<svg viewBox="0 0 1000 100" preserveAspectRatio="none">${co}</svg>`;

  /* ---------- Hoa ---------- */
  const vong = (n, d, mau, lech = 0, tre = 0) =>
    Array.from({ length: n }, (_, i) =>
      `<g transform="rotate(${(i * 360) / n + lech})"><path class="canh-hoa" style="--d:${(tre + i * 0.035).toFixed(2)}s" fill="${mau[i % mau.length]}" d="${d}"/></g>`).join("");
  const nhuy = (r, mau, cham) => {
    let s = `<g class="nhuy"><circle r="${r}" fill="${mau}"/>`;
    for (let i = 0; i < 12; i++) s += `<circle cx="${Math.cos(i * 0.524) * r * 0.75}" cy="${Math.sin(i * 0.524) * r * 0.75}" r="1.7" fill="${cham}"/>`;
    return s + "</g>";
  };
  const to = (w, h) => `M0 0C${-w} ${-h * 0.35} ${-w} ${-h} 0 ${-h}C${w} ${-h} ${w} ${-h * 0.35} 0 0Z`;
  const khia = (w, h) => `M0 0C${-w * 0.5} ${-h * 0.3} ${-w * 1.1} ${-h * 0.8} ${-w * 0.75} ${-h}L${-w * 0.35} ${-h * 0.93}L0 ${-h * 1.04}L${w * 0.35} ${-h * 0.93}L${w * 0.75} ${-h}C${w * 1.1} ${-h * 0.8} ${w * 0.5} ${-h * 0.3} 0 0Z`;
  const tulip = (dx, w, mau, d, goc = 0) =>
    `<g transform="translate(${dx} 26) rotate(${goc})"><path class="canh-hoa" style="--d:${d}s" fill="${mau}" d="M0 0C${-w} -6 ${-w} -44 0 -66C${w} -44 ${w} -6 0 0Z"/></g>`;
  const LOAI = [
    { nu: "#f58fae", x: 13, h: 57, ve: vong(8, khia(17, 44), ["#f58fae", "#f9a9c0"]) + nhuy(9, "#ffcf5c", "#d98c2b") },
    { nu: "#ff8a6b", x: 31, h: 82, ve: tulip(-9, 20, "#e86a55", 0, -17) + tulip(9, 20, "#e86a55", 0.1, 17) + tulip(0, 23, "#ff9676", 0.25) },
    { nu: "#fbd3e0", x: 51, h: 64, ve: vong(9, to(21, 48), ["#e88fb0", "#eda0bc"]) + vong(8, to(18, 36), ["#f4b4ca", "#f8c4d5"], 20, 0.2) + vong(6, to(14, 24), ["#fcd9e4", "#ffe6ed"], 8, 0.4) + vong(4, to(8, 13), ["#fff1f4"], 30, 0.6) },
    { nu: "#fffaf0", x: 70, h: 87, ve: vong(17, to(7, 42), ["#fffdf6", "#f3ebf6"]) + nhuy(11, "#ffc64d", "#d9892b") },
    { nu: "#c79bea", x: 88, h: 60, ve: vong(5, to(33, 42), ["#b78be0", "#c6a0ea"]) + vong(5, to(12, 22), ["#8f62c4"], 0, 0.2) + nhuy(6, "#fff0b8", "#e6b84a") },
  ];
  const cay = LOAI.map((L, i) => {
    const c = tao("div", "cay");
    c.style.cssText = `left:${L.x}%;--h:${L.h}%`;
    const g = i % 2 ? 1 : -1;
    c.innerHTML = `<svg aria-hidden="true">
      <path class="than" d="M0 8C${g * 26} 130 ${-g * 22} 260 ${g * 8} 640"/>
      <path class="la" d="M${g * 7} 130C${g * 40} 105 ${g * 62} 72 ${g * 66} 48C${g * 30} 62 ${g * 8} 92 ${g * 7} 130Z"/>
      <path class="la" d="M0 205C${-g * 34} 185 ${-g * 54} 155 ${-g * 58} 128C${-g * 24} 142 ${-g * 4} 168 0 205Z"/>
      <g class="dau"><g class="nu"><path fill="${L.nu}" d="M0 14C-19 8 -14 -18 0 -30C14 -18 19 8 0 14Z"/><path class="la" d="M0 18C-19 14 -17 -3 -11 -11C-7 0 -3 4 0 5C3 4 7 0 11 -11C17 -3 19 14 0 18Z"/></g>${L.ve}</g></svg>`;
    const nut = tao("button", "cham");
    nut.setAttribute("aria-label", `Nụ hoa ${i + 1}`);
    nut.onclick = () => noHoa(i);
    c.append(nut);
    $("#cay").append(c);
    return c;
  });
  const coGian = () => $("#cay").style.setProperty("--s", Math.min(1.35, Math.max(0.8, innerWidth / 480)));
  addEventListener("resize", coGian);
  coGian();

  const daNo = new Set();
  function noHoa(i) {
    daNo.add(i);
    cay.forEach((c, j) => c.classList.toggle("dang-xem", i === j));
    cay[i].classList.add("no");
    body.style.setProperty("--hung", daNo.size / cay.length);
    const d = N.dieuMinhNho[i], loi = $("#loi");
    loi.replaceChildren();
    if (!d) return;
    if (d.anh) {
      const a = tao("img", "hien");
      a.src = d.anh; a.alt = ""; a.onerror = () => a.remove();
      loi.append(a);
    }
    loi.append(tao("p", "hien", chu(d.chu)));
    if (daNo.size === cay.length) setTimeout(() => ($("#hoa .nut").hidden = false), 1800);
  }

  /* ---------- Âm thanh ---------- */
  const nhac = $("#nhac"), nutNhac = $("#nut-nhac"), ghiAm = $("#ghi-am");
  if (N.nhac) nhac.src = N.nhac;
  const nhan = () => (nutNhac.textContent = nhac.paused ? "Bật nhạc" : "Tắt nhạc");
  nhac.onplay = nhac.onpause = nhan;
  nhac.onerror = () => (nutNhac.hidden = true);
  function batNhac() {
    if (!N.nhac) return;
    nhac.volume = 0;
    nhac.play().then(() => {
      nutNhac.hidden = false;
      const t = setInterval(() => {
        nhac.volume = Math.min(0.6, nhac.volume + 0.02);
        if (nhac.volume >= 0.6) clearInterval(t);
      }, 100);
    }).catch(() => {});
  }
  nutNhac.onclick = () => (nhac.paused ? nhac.play() : nhac.pause());

  /* ---------- Các cảnh ---------- */
  $("h1").textContent = chu(N.moDau);
  $("#mo-dau .nut").textContent = N.nutMoDau;
  $("#mo-dau .nut").onclick = () => {
    batNhac();
    sangCanh("hoa");
    $("#loi").append(tao("p", "", chu(N.goiY)));
  };

  $("#hoa .nut").textContent = N.nutDocThu;
  $("#hoa .nut").onclick = () => {
    body.classList.add("la-sang");
    sangCanh("thu");
    const o = $("#noi-dung-thu"), phan = N.thu.map((d) => tao("p", "", chu(d)));
    phan.push(tao("p", "ky", N.tenBan));
    if (N.ghiAm) {
      ghiAm.src = N.ghiAm;
      const g = tao("button", "nut phu", "Nghe mình đọc thư");
      let nhacDangBat = false;
      g.onclick = () => (ghiAm.paused ? ghiAm.play() : ghiAm.pause());
      ghiAm.onplay = () => { nhacDangBat = !nhac.paused; nhac.pause(); g.textContent = "Tạm dừng"; };
      ghiAm.onpause = () => { if (nhacDangBat) nhac.play(); g.textContent = "Nghe mình đọc thư"; };
      const p = tao("p"); p.append(g); phan.splice(1, 0, p);
    }
    const n = tao("button", "nut", N.nutSauThu), cuoi = tao("p");
    n.onclick = () => { ghiAm.pause(); hoi(); };
    cuoi.style.textAlign = "center";
    cuoi.append(n);
    phan.push(cuoi);
    phan.forEach((p, i) => { p.classList.add("hien"); p.style.animationDelay = 0.8 + i * 0.9 + "s"; });
    o.replaceChildren(...phan);
  };

  const nutBam = (noi, lop, lam) => { const b = tao("button", lop, noi); b.onclick = lam; return b; };
  function doi(...phan) {
    const h = $("#hoi");
    h.replaceChildren(...phan);
    phan.forEach((p) => p.classList.add("hien"));
    h.focus({ preventScroll: true });
  }
  const hang = (...b) => { const h = tao("div", "hang"); h.append(...b); return h; };

  function hoi() {
    sangCanh("hoi");
    doi(tao("h2", "", chu(N.loiMoi)),
      hang(nutBam(N.nutDongY, "nut", chonCho), nutBam(N.nutDeSau, "nut phu", deSau)));
  }
  function deSau() {
    doi(tao("h2", "", chu(N.ketDeSau)), hang(nutBam("Quay lại câu hỏi", "nut phu", hoi)));
  }
  function chonCho() {
    doi(tao("h2", "", chu(N.cauChonCho)), hang(...N.choDi.map((c) => nutBam(c, "nut", () => hen(c)))));
  }
  function hen(cho) {
    const tin = chu(N.tinNhanDongY, { cho: cho.charAt(0).toLowerCase() + cho.slice(1) });
    const ve = tao("p", "ve", tin), bao = tao("p", "bao");
    bao.setAttribute("role", "status");
    const chep = nutBam("Chép tin nhắn", "nut", async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(tin); ok = true; } catch {
        getSelection().selectAllChildren(ve);
        ok = document.execCommand("copy");
        if (ok) getSelection().removeAllRanges();
      }
      bao.textContent = ok ? "Đã chép. Cậu dán vào khung chat gửi mình nhé." : "Cậu giữ vào dòng chữ trên để chép nhé.";
    });
    const nut = [chep];
    if (/^https:\/\//.test(N.linkNhanTin)) {
      const a = tao("a", "nut phu", "Mở khung chat");
      a.href = N.linkNhanTin; a.target = "_blank"; a.rel = "noopener";
      nut.push(a);
    }
    nut.push(nutBam("Chọn lại", "nut phu", chonCho));
    doi(tao("h2", "", chu(N.ketDongY)), ve, hang(...nut), bao);
    canhRoi();
  }
  function canhRoi() {
    const o = $("#canh-roi"), mau = ["#f58fae", "#fbd3e0", "#ff9676", "#c6a0ea", "#fffdf6"];
    o.replaceChildren();
    for (let i = 0; i < 36; i++) {
      const c = tao("i");
      c.style.cssText = `left:${Math.random() * 100}%;background:${mau[i % 5]};--t:${5 + Math.random() * 5}s;--d:${Math.random() * 3}s;--x:${Math.random() * 160 - 80}px;--r:${Math.random() * 900 - 450}deg`;
      o.append(c);
    }
  }
})();
