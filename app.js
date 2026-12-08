/* =====================================================================
   BUSINESS DEVELOPMENT AREA — Arpin Hamonangan Pasaribu
   Alur audit pengerucutan 6 level: Area Manager → Outlet Manager →
   Fitness / Sales Manager → PT & MC.  Upload 1–3 bulan per tahap.
   ===================================================================== */
(function () {
'use strict';

// ---------------------------------------------------------------------
// 1. KONFIGURASI 6 LEVEL
// ---------------------------------------------------------------------
const ROLE_CONFIG = [
  { id:'area',    step:1, title:'Area Manager',               shortTitle:'Area Manager',    subtitle:'Upload 1–3 Excel Area Manager untuk menemukan area & club bermasalah', nextRole:'outlet', nextLabel:'Lanjut Bedah Outlet', entityLabel:'Area Manager & Wilayah' },
  { id:'outlet',  step:2, title:'Outlet Manager',             shortTitle:'Outlet Manager',  subtitle:'Upload 1–3 Excel club/outlet untuk mengisolasi divisi penyumbang drop', parentRole:'area', nextRole:'fitness', nextLabel:'Cek Fitness & Sales Manager', entityLabel:'Club & Outlet Manager' },
  { id:'fitness', step:3, title:'Fitness Manager',            shortTitle:'Fitness Manager', subtitle:'Upload 1–3 Excel divisi Fitness untuk mengecek pencapaian PT & conduct sesi', parentRole:'outlet', nextRole:'pt', nextLabel:'Lanjut Audit Individu PT', entityLabel:'Fitness Manager & Club' },
  { id:'sales',   step:4, title:'Sales Manager',              shortTitle:'Sales Manager',   subtitle:'Upload 1–3 Excel divisi Sales untuk mengecek closing NJM & renewal rate', parentRole:'outlet', nextRole:'mc', nextLabel:'Lanjut Audit Individu MC', entityLabel:'Sales Manager & Club' },
  { id:'pt',      step:5, title:'PT (Personal Trainer)',      shortTitle:'PT',              subtitle:'Titik akhir Fitness: upload 1–3 Excel individu PT untuk menemukan sumber drop', parentRole:'fitness', isLeaf:true, entityLabel:'Personal Trainer & Club' },
  { id:'mc',      step:6, title:'MC (Membership Consultant)', shortTitle:'MC',              subtitle:'Titik akhir Sales: upload 1–3 Excel individu MC untuk menemukan sumber drop', parentRole:'sales', isLeaf:true, entityLabel:'Membership Consultant & Club' }
];
const ROLE = id => ROLE_CONFIG.find(r => r.id === id);

// Data contoh (fiktif) — diganti otomatis saat Anda upload Excel
const SAMPLE = {
  area: [
    { ID_Key:'AREA-01', Nama:'Area Manager A', Unit:'Jabodetabek Barat & Selatan (4 club)', Target:4200, M1_Label:'Bulan 1', M1_Val:3920, M2_Label:'Bulan 2', M2_Val:3610, M3_Label:'Bulan 3', M3_Val:3180, Metrik_Extra:'Club drop: FTL Arjuna Utara & Alam Sutera' },
    { ID_Key:'AREA-02', Nama:'Area Manager B', Unit:'Jakarta Pusat & Sudirman (3 club)',   Target:3800, M1_Label:'Bulan 1', M1_Val:3650, M2_Label:'Bulan 2', M2_Val:3690, M3_Label:'Bulan 3', M3_Val:3740, Metrik_Extra:'Club drop: tidak ada' },
    { ID_Key:'AREA-03', Nama:'Area Manager C', Unit:'Bekasi & Cikarang (3 club)',          Target:2900, M1_Label:'Bulan 1', M1_Val:2680, M2_Label:'Bulan 2', M2_Val:2410, M3_Label:'Bulan 3', M3_Val:2150, Metrik_Extra:'Club drop: FTL Summarecon Bekasi' }
  ],
  outlet: [
    { ID_Key:'OUT-101', Parent_Key:'AREA-01', Nama:'FTL - Arjuna Utara',      Unit:'OM: Kevin',  Target:1200, M1_Label:'Bulan 1', M1_Val:1050, M2_Label:'Bulan 2', M2_Val:920, M3_Label:'Bulan 3', M3_Val:780, Metrik_Extra:'Fokus drop: Sales & Fitness' },
    { ID_Key:'OUT-102', Parent_Key:'AREA-01', Nama:'FTL - Alam Sutera',       Unit:'OM: Bima',   Target:1100, M1_Label:'Bulan 1', M1_Val:980,  M2_Label:'Bulan 2', M2_Val:860, M3_Label:'Bulan 3', M3_Val:740, Metrik_Extra:'Fokus drop: Divisi Sales (closing)' },
    { ID_Key:'OUT-103', Parent_Key:'AREA-01', Nama:'FTL - Sukora BSD',        Unit:'OM: Dimas',  Target:1000, M1_Label:'Bulan 1', M1_Val:930,  M2_Label:'Bulan 2', M2_Val:950, M3_Label:'Bulan 3', M3_Val:970, Metrik_Extra:'On track' },
    { ID_Key:'OUT-301', Parent_Key:'AREA-03', Nama:'FTL - Summarecon Bekasi', Unit:'OM: Fajar',  Target:1150, M1_Label:'Bulan 1', M1_Val:1020, M2_Label:'Bulan 2', M2_Val:910, M3_Label:'Bulan 3', M3_Val:810, Metrik_Extra:'Fokus drop: Fitness & Sales' }
  ],
  fitness: [
    { ID_Key:'FM-01', Parent_Key:'OUT-101', Nama:'Coach Taufik', Unit:'FTL - Arjuna Utara',      Target:500, M1_Label:'Bulan 1', M1_Val:440, M2_Label:'Bulan 2', M2_Val:380, M3_Label:'Bulan 3', M3_Val:310, Metrik_Extra:'Conduct sesi: 62%' },
    { ID_Key:'FM-02', Parent_Key:'OUT-103', Nama:'Coach Hendra', Unit:'FTL - Sukora BSD',        Target:420, M1_Label:'Bulan 1', M1_Val:400, M2_Label:'Bulan 2', M2_Val:410, M3_Label:'Bulan 3', M3_Val:425, Metrik_Extra:'Conduct sesi: 96%' },
    { ID_Key:'FM-03', Parent_Key:'OUT-301', Nama:'Coach Siska',  Unit:'FTL - Summarecon Bekasi', Target:480, M1_Label:'Bulan 1', M1_Val:430, M2_Label:'Bulan 2', M2_Val:375, M3_Label:'Bulan 3', M3_Val:320, Metrik_Extra:'Conduct sesi: 64%' }
  ],
  sales: [
    { ID_Key:'SM-01', Parent_Key:'OUT-101', Nama:'Rina',  Unit:'FTL - Arjuna Utara', Target:700, M1_Label:'Bulan 1', M1_Val:610, M2_Label:'Bulan 2', M2_Val:540, M3_Label:'Bulan 3', M3_Val:470, Metrik_Extra:'Closing 11.2% | Renewal 14%' },
    { ID_Key:'SM-02', Parent_Key:'OUT-102', Nama:'Dina',  Unit:'FTL - Alam Sutera',  Target:650, M1_Label:'Bulan 1', M1_Val:570, M2_Label:'Bulan 2', M2_Val:460, M3_Label:'Bulan 3', M3_Val:360, Metrik_Extra:'Closing 9.4% | Renewal 10.5%' },
    { ID_Key:'SM-03', Parent_Key:'OUT-103', Nama:'Aldi',  Unit:'FTL - Sukora BSD',   Target:580, M1_Label:'Bulan 1', M1_Val:550, M2_Label:'Bulan 2', M2_Val:565, M3_Label:'Bulan 3', M3_Val:575, Metrik_Extra:'Closing 21.5% | Renewal 28%' }
  ],
  pt: [
    { ID_Key:'PT-01', Parent_Key:'OUT-101', Nama:'Andi (PT)',   Unit:'FTL - Arjuna Utara • Senior PT',      Target:180, M1_Label:'Bulan 1', M1_Val:145, M2_Label:'Bulan 2', M2_Val:110, M3_Label:'Bulan 3', M3_Val:75,  Metrik_Extra:'Sesi 38/bln' },
    { ID_Key:'PT-02', Parent_Key:'OUT-101', Nama:'Budi (PT)',   Unit:'FTL - Arjuna Utara • Master PT',      Target:200, M1_Label:'Bulan 1', M1_Val:175, M2_Label:'Bulan 2', M2_Val:155, M3_Label:'Bulan 3', M3_Val:135, Metrik_Extra:'Sesi 64/bln' },
    { ID_Key:'PT-03', Parent_Key:'OUT-101', Nama:'Citra (PT)',  Unit:'FTL - Arjuna Utara • Junior PT',      Target:120, M1_Label:'Bulan 1', M1_Val:105, M2_Label:'Bulan 2', M2_Val:102, M3_Label:'Bulan 3', M3_Val:100, Metrik_Extra:'Sesi 58/bln' },
    { ID_Key:'PT-04', Parent_Key:'OUT-301', Nama:'Farhan (PT)', Unit:'FTL - Summarecon Bekasi • Senior PT', Target:180, M1_Label:'Bulan 1', M1_Val:140, M2_Label:'Bulan 2', M2_Val:112, M3_Label:'Bulan 3', M3_Val:88,  Metrik_Extra:'Sesi 44/bln' }
  ],
  mc: [
    { ID_Key:'MC-01', Parent_Key:'OUT-101', Nama:'Bagas',  Unit:'FTL - Arjuna Utara • Tenure 9 bln',  Target:250, M1_Label:'Bulan 1', M1_Val:195, M2_Label:'Bulan 2', M2_Val:150, M3_Label:'Bulan 3', M3_Val:110, Metrik_Extra:'Leads 95 | Closing NJM 7' },
    { ID_Key:'MC-02', Parent_Key:'OUT-102', Nama:'Farhan', Unit:'FTL - Alam Sutera • Tenure 14 bln', Target:260, M1_Label:'Bulan 1', M1_Val:210, M2_Label:'Bulan 2', M2_Val:155, M3_Label:'Bulan 3', M3_Val:98,  Metrik_Extra:'Leads 110 | Closing NJM 6' },
    { ID_Key:'MC-03', Parent_Key:'OUT-102', Nama:'Novi',   Unit:'FTL - Alam Sutera • Tenure 8 bln',  Target:220, M1_Label:'Bulan 1', M1_Val:185, M2_Label:'Bulan 2', M2_Val:162, M3_Label:'Bulan 3', M3_Val:140, Metrik_Extra:'Leads 82 | Closing NJM 9' },
    { ID_Key:'MC-04', Parent_Key:'OUT-103', Nama:'Tania',  Unit:'FTL - Sukora BSD • Tenure 11 bln',  Target:240, M1_Label:'Bulan 1', M1_Val:230, M2_Label:'Bulan 2', M2_Val:240, M3_Label:'Bulan 3', M3_Val:248, Metrik_Extra:'Leads 96 | Closing NJM 22' }
  ]
};
const clone = o => JSON.parse(JSON.stringify(o));
const defaultMeta = () => Object.fromEntries(ROLE_CONFIG.map(r => [r.id, { uploaded:false, monthsCount:3, fileNames:['Data contoh'], monthLabels:['Bulan 1','Bulan 2','Bulan 3'] }]));

// ---------------------------------------------------------------------
// 2. STATE + PENYIMPANAN DI BROWSER
// ---------------------------------------------------------------------
const LS_KEY = 'bdArea.v2';
let appData, uploadMeta;
let activeTab = 'area';
let cascade = { ID_Area:null, Area_Label:null, ID_Outlet:null, Outlet_Label:null };
let searchQuery = '';
const charts = {};

function loadState(){
  try{ const s = JSON.parse(localStorage.getItem(LS_KEY)); if (s && s.appData && s.uploadMeta){ appData = s.appData; uploadMeta = Object.assign(defaultMeta(), s.uploadMeta); return; } }catch(e){}
  appData = clone(SAMPLE); uploadMeta = defaultMeta();
}
function saveState(){ try{ localStorage.setItem(LS_KEY, JSON.stringify({ appData, uploadMeta })); }catch(e){ toast('Penyimpanan browser penuh — data hanya bertahan sampai halaman ditutup.', true); } }

// ---------------------------------------------------------------------
// 3. UTIL
// ---------------------------------------------------------------------
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NF = new Intl.NumberFormat('id-ID', { maximumFractionDigits:1 });
const fmt = n => (n == null || isNaN(n)) ? '–' : NF.format(n);
const pct = n => (n == null || isNaN(n)) ? '–' : `${n.toFixed(1)}%`;
const sgn = n => (n == null || isNaN(n)) ? '–' : `${n >= 0 ? '+' : ''}${n.toFixed(1)}%`;
const norm = s => String(s ?? '').toLowerCase().replace(/^\s*ftl\s*-\s*/, '').replace(/[^a-z0-9]+/g, ' ').trim();
const slug = s => norm(s).replace(/\s+/g, '-').toUpperCase() || 'X';
const MON = { jan:1,januari:1,january:1, feb:2,februari:2,february:2, mar:3,maret:3,march:3, apr:4,april:4, mei:5,may:5, jun:6,juni:6,june:6, jul:7,juli:7,july:7,
  agu:8,agt:8,agustus:8,aug:8,august:8, sep:9,sept:9,september:9, okt:10,oktober:10,oct:10,october:10, nov:11,november:11, des:12,desember:12,dec:12,december:12 };
const MON_ID = ['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'];
const MRX = /(\d{1,2})?[\s_\-.]*\b(jan(?:uari|uary)?|feb(?:ruari|ruary)?|mar(?:et|ch)?|apr(?:il)?|mei|may|jun[ie]?|jul[iy]?|agu(?:stus)?|agt|aug(?:ust)?|sept?(?:ember)?|okt(?:ober)?|oct(?:ober)?|nov(?:ember)?|des(?:ember)?|dec(?:ember)?)\b[\s_\-.]*(\d{4}|\d{2})?/i;
function monthInfo(text){
  const m = String(text || '').replace(/_/g, ' ').match(MRX); if (!m) return null;
  const mo = MON[m[2].toLowerCase()] || MON[m[2].slice(0,3).toLowerCase()]; if (!mo) return null;
  let y = m[3] ? +m[3] : null; if (y && y < 100) y += 2000;
  const day = m[1] ? +m[1] : null;
  return { key:(y || 0) * 12 + mo, y, mo, day, label:`${MON_ID[mo-1]}${y ? ' ' + y : ''}` };
}
function parseNumeric(val, fallback = 0){
  if (typeof val === 'number') return isNaN(val) ? fallback : val;
  if (val == null || String(val).trim() === '') return fallback;
  let str = String(val).trim().replace(/[^0-9.,-]/g, '');
  if (!str || str === '-') return fallback;
  if (str.includes('.') && str.includes(',')){
    str = str.lastIndexOf(',') > str.lastIndexOf('.') ? str.replace(/\./g,'').replace(',', '.') : str.replace(/,/g,'');
  } else if (str.includes(',')){
    const parts = str.split(','); str = parts.length === 2 && parts[1].length === 3 ? str.replace(/,/g,'') : str.replace(',', '.');
  } else if ((str.match(/\./g) || []).length > 1){ str = str.replace(/\./g, ''); }
  const n = parseFloat(str); return isNaN(n) ? fallback : n;
}
function toast(msg, err){
  const el = document.createElement('div'); el.className = 'toast' + (err ? ' err' : ''); el.textContent = msg;
  $('#toasts').appendChild(el); setTimeout(() => el.remove(), 4200);
}
const SCRIPTS = {};
function loadScript(src){ return SCRIPTS[src] || (SCRIPTS[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete SCRIPTS[src]; rej(new Error(src)); }; document.head.appendChild(s); })); }
const needXLSX = () => window.XLSX ? Promise.resolve() : loadScript('vendor/xlsx.full.min.js');
const needPDF = async () => { if (!window.jspdf) await loadScript('vendor/jspdf.umd.min.js'); if (!window.jspdf?.jsPDF?.API?.autoTable) await loadScript('vendor/jspdf.plugin.autotable.min.js'); };

// ---------------------------------------------------------------------
// 4. MESIN ANALISIS 1–3 BULAN
// ---------------------------------------------------------------------
function analyzeRow(roleId, row){
  const target = Number(row.Target || 0);
  const valid = [];
  [1,2,3].forEach(i => { const v = row[`M${i}_Val`]; if (v !== null && v !== undefined && v !== '' && !isNaN(Number(v))) valid.push({ label: row[`M${i}_Label`] || `Bulan ${i}`, val: Number(v) }); });
  const latest = valid[valid.length - 1] || { label:'Actual', val:0 };
  const prev = valid.length >= 2 ? valid[valid.length - 2] : null;
  const first = valid.length === 3 ? valid[0] : null;
  const actual = latest.val;
  const achv = target > 0 ? actual / target * 100 : null;
  const pace = row.Pace > 0 && row.Pace < 1 ? row.Pace : null;          // data month-to-date (mis. s/d tgl 8)
  const achvPace = achv != null && pace ? achv / pace : achv;            // pencapaian dibanding laju waktu
  const mom = prev ? (prev.val > 0 ? (actual - prev.val) / prev.val * 100 : (actual > 0 ? 100 : 0)) : null;
  const span = first && first.val > 0 ? (actual - first.val) / first.val * 100 : null;
  const isRed = (achvPace != null && achvPace < 80) || (mom != null && mom <= -10) || (span != null && span <= -15);
  const isWarn = !isRed && ((achvPace != null && achvPace < 92) || (mom != null && mom < 0));
  const statusType = isRed ? 'red' : isWarn ? 'warn' : 'good';
  const statusLabel = isRed ? 'ZONA MERAH' : isWarn ? 'WASPADA' : 'ON TARGET';
  const periodDesc = valid.length > 1
    ? `tren ${valid.length} bulan (${valid.map(m => `${m.label}: ${fmt(m.val)}`).join(' → ')})`
    : `periode ${latest.label} (${fmt(actual)}${target ? ' dari target ' + fmt(target) : ''})`;
  const achTxt = achv == null ? 'tanpa target' : `${achv.toFixed(1)}% dari target${pace ? ` (${achvPace.toFixed(0)}% dari laju s/d tgl ${row.CutDay})` : ''}`;
  const name = String(row.Nama || 'Tanpa Nama');
  let rootCause;
  if (isRed){
    rootCause = {
      area:   `Area ${name} di zona merah — ${achTxt}, ${periodDesc}. Lanjut bedah outlet untuk mengisolasi club bermasalah.`,
      outlet: `Club ${name} — ${achTxt}, ${periodDesc}. ${row.Metrik_Extra || 'Perlu audit divisi Fitness & Sales'}.`,
      fitness:`Divisi Fitness ${name} — ${achTxt}, ${periodDesc}. Lanjut ke tahap PT untuk menemukan trainer yang drop.`,
      sales:  `Divisi Sales ${name} — ${achTxt}, ${periodDesc}. Lanjut ke tahap MC untuk mengecek konversi leads individu.`,
      pt:     `Titik akar masalah (PT): ${name} — ${achTxt}, ${periodDesc}. Wajib coaching sesi & audit paket renewal member.`,
      mc:     `Titik akar masalah (MC): ${name} — ${achTxt}, ${periodDesc}. Wajib audit kecepatan follow-up leads & closing NJM.`
    }[roleId];
  } else {
    rootCause = `Performa ${name} ${isWarn ? 'perlu diwaspadai' : 'terjaga'} — ${achTxt}, ${periodDesc}.`;
  }
  return { ...row, _name:name, _unit:String(row.Unit || '-'), _extra:String(row.Metrik_Extra || row.Catatan || ''),
    _target:target, _actual:actual, _latest:latest.label, _months:valid, _achv:achv, _achvPace:achvPace, _pace:pace,
    _mom:mom, _span:span, _isRed:isRed, _type:statusType, _status:statusLabel, _root:rootCause };
}
const analyzed = id => (appData[id] || []).map(r => analyzeRow(id, r));

function getFilteredData(roleId, opts = {}){
  let list = analyzed(roleId);
  if (roleId === 'outlet' && cascade.ID_Area){
    const m = list.filter(r => norm(r.Parent_Key) === norm(cascade.ID_Area));
    if (m.length) list = m;
  }
  if (['fitness','sales','pt','mc'].includes(roleId) && cascade.ID_Outlet){
    const club = norm(cascade.Outlet_Label);
    const m = list.filter(r => norm(r.Parent_Key) === norm(cascade.ID_Outlet) || (club && (norm(r.Unit).includes(club) || norm(r.Club).includes(club))));
    if (m.length) list = m;
  }
  if (!opts.ignoreUI){
    if ($('#redOnly').checked) list = list.filter(r => r._isRed);
    if (searchQuery.trim()){
      const q = searchQuery.toLowerCase();
      list = list.filter(r => r._name.toLowerCase().includes(q) || r._unit.toLowerCase().includes(q) || r._extra.toLowerCase().includes(q));
    }
  }
  return list;
}

// ---------------------------------------------------------------------
// 5. RENDER: HEADER, TRAIL, KIRI, TENGAH, KANAN
// ---------------------------------------------------------------------
function renderClock(){
  const d = new Date();
  $('#clockDate').textContent = d.toLocaleDateString('id-ID', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  $('#clockTime').textContent = d.toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' });
}

function renderTrail(){
  const c = [`<span class="lab">ALUR AUDIT</span>`, `<button class="crumb" data-tab="area">1. Area</button>`];
  if (cascade.ID_Area) c.push(`<span class="sep">→</span><span class="crumb area">Area: ${esc(cascade.Area_Label)} <button data-clear="area" aria-label="Hapus filter area">×</button></span>`);
  if (cascade.ID_Outlet) c.push(`<span class="sep">→</span><span class="crumb club">Club: ${esc(cascade.Outlet_Label)} <button data-clear="outlet" aria-label="Hapus filter club">×</button></span>`);
  if (!cascade.ID_Area && !cascade.ID_Outlet) c.push(`<span class="crumb-hint">Upload Excel di tahap aktif → temukan yang bermasalah → lanjut ke tahap berikutnya</span>`);
  c.push(`<button class="crumb" data-reset="1">Reset filter</button>`);
  $('#trail').innerHTML = c.join(' ');
}

function renderFlow(){
  $('#flowList').innerHTML = ROLE_CONFIG.map(r => {
    const a = analyzed(r.id), red = a.filter(x => x._isRed).length, ok = a.length ? Math.round((a.length - red) / a.length * 100) : 0;
    const m = uploadMeta[r.id];
    return `<button type="button" class="fl ${activeTab === r.id ? 'on' : ''}" data-tab="${r.id}">
      <span class="n">${r.step}</span>
      <span class="nm">${esc(r.shortTitle)}${red ? `<span class="rb">${red}</span>` : ''}<span class="src">${m.uploaded ? `Excel ${m.monthsCount} bln` : 'contoh'}</span></span>
      <span class="pc">${a.length ? ok + '%' : '–'}</span>
      <span class="bar"><i style="width:${ok}%"></i></span>
    </button>`;
  }).join('');
  $('#btnSummary').classList.toggle('on', activeTab === 'summary');
}

// Chart.js tema HUD
if (window.Chart){
  Chart.defaults.color = '#7fa6c6';
  Chart.defaults.font.family = '"Exo 2", system-ui, sans-serif';
  Chart.defaults.borderColor = 'rgba(56,189,248,.12)';
}
const STATUS_COLORS = { red:'#ff5d73', warn:'#fbbf24', good:'#22d3ee' };

function renderDonut(items){
  const n = { red:0, warn:0, good:0 }; items.forEach(i => n[i._type]++);
  $('#donutNum').textContent = items.length;
  $('#donutLegend').innerHTML = [['red','Zona Merah'],['warn','Waspada'],['good','On Target']]
    .map(([k,l]) => `<li><i style="background:${STATUS_COLORS[k]};color:${STATUS_COLORS[k]}"></i>${l}<b>${n[k]}</b></li>`).join('');
  if (!window.Chart) return;
  const data = [n.red, n.warn, n.good];
  if (charts.donut){ charts.donut.data.datasets[0].data = data; charts.donut.update(); return; }
  charts.donut = new Chart($('#donutChart'), { type:'doughnut',
    data:{ labels:['Zona Merah','Waspada','On Target'], datasets:[{ data, backgroundColor:[STATUS_COLORS.red, STATUS_COLORS.warn, STATUS_COLORS.good], borderColor:'#041427', borderWidth:3, hoverOffset:4 }] },
    options:{ cutout:'70%', responsive:false, plugins:{ legend:{ display:false } }, animation:{ duration:500 } } });
}

function renderCloud(items){
  const red = items.filter(i => i._isRed).sort((a,b) => (a._achvPace ?? 999) - (b._achvPace ?? 999) || (a._mom ?? 0) - (b._mom ?? 0)).slice(0, 8);
  if (!red.length){ $('#cloud').innerHTML = `<span class="empty">Tidak ada entitas zona merah di tampilan ini.</span>`; return; }
  const sizes = [26, 21, 18, 16, 14, 13, 12, 12], cols = ['#ff5d73','#ff8fa0','#7dd3fc','#38bdf8','#bae6fd','#7dd3fc','#93c5fd','#bae6fd'];
  const order = [4,2,0,1,3,5,6,7].filter(i => i < red.length);
  $('#cloud').innerHTML = order.map(i => `<button type="button" data-search="${esc(red[i]._name)}" title="${esc(red[i]._root)}" style="font-size:${sizes[i]}px;color:${cols[i]};text-shadow:0 0 10px ${cols[i]}88">${esc(red[i]._name.replace(/^FTL\s*-\s*/i,''))}</button>`).join('');
}

function renderCore(role, items){
  const isSum = !role;
  $('#stepTag').textContent = isSum ? 'RINGKASAN PENGERUCUTAN' : `TAHAP ${role.step} / 6`;
  $('#viewTitle').textContent = isSum ? 'Full Funnel Root-Cause' : role.title;
  $('#viewSub').textContent = isSum ? 'Rekap zona merah dari Area sampai PT & MC' : role.subtitle;
  const tT = items.reduce((s,r) => s + r._target, 0), tA = items.reduce((s,r) => s + r._actual, 0);
  const paceIt = items.find(i => i._pace);
  const ach = tT > 0 ? tA / tT * 100 / (paceIt ? paceIt._pace : 1) : 0;
  $('.gauge-c small').textContent = paceIt ? `LAJU TGL ${paceIt.CutDay}` : 'ACHV';
  $('#sTarget').textContent = fmt(tT);
  $('#sActual').textContent = fmt(tA);
  const lastLbl = items.find(i => i._months.length)?._latest;
  $('#sActualLbl').textContent = isSum ? 'Actual (semua tahap)' : `Actual ${lastLbl || 'terakhir'}`;
  const C = 2 * Math.PI * 44;
  $('#gaugeArc').setAttribute('stroke-dasharray', `${Math.min(100, ach) / 100 * C} ${C}`);
  $('#gaugeArc').style.stroke = ach >= 90 ? '#6ee7a0' : ach >= 80 ? '#fbbf24' : '#ff5d73';
  $('#gaugeNum').textContent = tT > 0 ? `${Math.round(ach)}%` : '–';
  $('#gaugeNum').style.color = ach >= 90 ? '#6ee7a0' : ach >= 80 ? '#fbbf24' : '#ff5d73';
  const moms = items.filter(i => i._mom != null);
  const avg = moms.length ? moms.reduce((s,i) => s + i._mom, 0) / moms.length : null;
  const sm = $('#sMom'); sm.textContent = avg == null ? '1 bulan' : sgn(avg); sm.className = avg == null ? '' : avg >= 0 ? 'up' : 'dn';
  $('#sMomNote').textContent = avg == null ? 'Upload ≥2 bulan' : 'bulan terakhir vs sebelumnya';
  $('#pTotal').textContent = items.length;
  $('#pRed').textContent = items.filter(i => i._type === 'red').length;
  $('#pWarn').textContent = items.filter(i => i._type === 'warn').length;
  // radar blips: jarak dari pusat = pencapaian (lingkar hijau = 100%); tanpa target → berdasarkan tren
  const n = items.length, list = items.slice(0, 60);
  $('#blips').innerHTML = list.map((it, i) => {
    const score = it._achvPace != null ? it._achvPace : (it._mom != null ? 100 + it._mom : 100);
    const r = Math.max(6, Math.min(48, score / 100 * 25 + (score > 100 ? (score - 100) / 100 * 10 : 0)));
    const ang = (i / Math.max(1, Math.min(n, 60))) * Math.PI * 2 - Math.PI / 2 + 0.35;
    const x = 50 + Math.cos(ang) * r, y = 50 + Math.sin(ang) * r;
    const lbl = it._isRed && i < 12 ? `<span class="blip-l" style="left:${x}%;top:${y}%">${esc(it._name.replace(/^FTL\s*-\s*/i,'').slice(0,18))}</span>` : '';
    return `<button type="button" class="blip ${it._type}" style="left:${x}%;top:${y}%" data-search="${esc(it._name)}" title="${esc(it._name)} — ${it._status}${it._achv != null ? ' · ' + pct(it._achv) : ''}"></button>${lbl}`;
  }).join('');
}

function renderFunnel(){
  const W = 360, layerH = 30, gap = 5, top = 220, bot = 70;
  const rows = ROLE_CONFIG.map((r, i) => { const a = analyzed(r.id); return { r, i, n:a.length, red:a.filter(x => x._isRed).length }; });
  const totalRed = rows.reduce((s,x) => s + x.red, 0) || 1;
  const svg = rows.map(({ r, i, n, red }) => {
    const y = i * (layerH + gap), w1 = top - (top - bot) * (i / 6), w2 = top - (top - bot) * ((i + 1) / 6), cx = 120;
    const share = red / totalRed;
    const fill = red ? `rgba(255,${Math.round(93 + (1 - share) * 120)},${Math.round(115 + (1 - share) * 100)},.85)` : ['#bae6fd','#7dd3fc','#38bdf8','#0ea5e9','#0284c7','#0369a1'][i];
    const on = activeTab === r.id;
    return `<g data-tab="${r.id}" role="button" tabindex="0" aria-label="${esc(r.title)}: ${red} zona merah">
      <path d="M${cx - w1/2} ${y} H${cx + w1/2} L${cx + w2/2} ${y + layerH} H${cx - w2/2} Z" fill="${fill}" stroke="${on ? '#fff' : 'rgba(186,230,253,.5)'}" stroke-width="${on ? 2 : 1}" style="filter:drop-shadow(0 0 ${on ? 8 : 3}px ${red ? '#ff5d73' : '#38bdf8'})"/>
      <text x="${cx}" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="#02121f">${r.step}</text>
      <line x1="${cx + w1/2 - 6}" y1="${y + layerH/2}" x2="236" y2="${y + layerH/2}" stroke="rgba(186,230,253,.45)" stroke-dasharray="2 3"/>
      <text x="240" y="${y + 13}" font-size="11.5" font-weight="600" fill="${on ? '#fff' : '#d6ecff'}">${esc(r.shortTitle)}</text>
      <text x="240" y="${y + 26}" font-size="10.5" fill="${red ? '#ff8fa0' : '#7fa6c6'}">${red} merah / ${n}</text>
    </g>`;
  }).join('');
  $('#funnel').innerHTML = `<svg viewBox="0 0 ${W} ${6 * (layerH + gap)}" role="img" aria-label="Funnel jumlah zona merah per level">${svg}</svg>`;
}

function renderTrend(items, role){
  const meta = role ? uploadMeta[role.id] : null;
  const maxM = Math.max(0, ...items.map(i => i._months.length));
  const labels = []; for (let k = 0; k < maxM; k++) labels.push(items.find(i => i._months[k])?._months[k].label || `Bulan ${k+1}`);
  const actual = labels.map((_, k) => items.reduce((s, i) => s + (i._months[k]?.val || 0), 0));
  const target = labels.map(() => items.reduce((s, i) => s + i._target, 0));
  const L = actual.length;
  $('#tcPrevL').textContent = L >= 2 ? `Actual ${labels[L-2]}` : 'Bulan sebelumnya';
  $('#tcLastL').textContent = L ? `Actual ${labels[L-1]}` : 'Bulan terakhir';
  $('#tcPrev').textContent = L >= 2 ? fmt(actual[L-2]) : '—';
  $('#tcLast').textContent = L ? fmt(actual[L-1]) : '—';
  if (!window.Chart) return;
  const ctx = $('#trendChart').getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, 'rgba(34,211,238,.35)'); g.addColorStop(1, 'rgba(34,211,238,0)');
  const ds = [
    { label:'Actual', data:actual, borderColor:'#22d3ee', backgroundColor:g, fill:true, tension:.35, pointRadius:3, pointBackgroundColor:'#bae6fd', borderWidth:2 },
    { label:'Target', data:target, borderColor:'#6ee7a0', borderDash:[5,4], pointRadius:0, borderWidth:1.5, fill:false }
  ];
  if (charts.trend){ charts.trend.data.labels = labels; charts.trend.data.datasets = ds; charts.trend.update(); return; }
  charts.trend = new Chart($('#trendChart'), { type:'line', data:{ labels, datasets:ds },
    options:{ responsive:true, maintainAspectRatio:false, interaction:{ mode:'index', intersect:false },
      plugins:{ legend:{ labels:{ boxWidth:10, font:{ size:11 } } }, tooltip:{ callbacks:{ label:c => `${c.dataset.label}: ${fmt(c.parsed.y)}` } } },
      scales:{ x:{ grid:{ display:false }, ticks:{ font:{ size:10 } } }, y:{ ticks:{ font:{ size:10 }, callback:v => NF.format(v) } } } } });
}

function renderBubbles(items){
  const list = items.filter(i => i._actual > 0).sort((a,b) => b._actual - a._actual).slice(0, 12);
  const svg = $('#bubbleSvg');
  if (!list.length){ svg.innerHTML = `<text x="50%" y="50%" text-anchor="middle" fill="#4f7593" font-size="12">Belum ada nilai actual</text>`; svg.removeAttribute('viewBox'); $('#bubLegend').innerHTML = ''; return; }
  const max = list[0]._actual, placed = [];
  list.forEach(it => {
    const r = 12 + Math.sqrt(it._actual / max) * 34;
    let x = 0, y = 0, t = 0;
    if (placed.length){
      for (t = 0; t < 2000; t += 0.12){ x = Math.cos(t) * t * 2.2; y = Math.sin(t) * t * 1.4; if (placed.every(p => Math.hypot(p.x - x, p.y - y) >= p.r + r + 2)) break; }
    }
    placed.push({ x, y, r, it });
  });
  const minX = Math.min(...placed.map(p => p.x - p.r)), maxX = Math.max(...placed.map(p => p.x + p.r));
  const minY = Math.min(...placed.map(p => p.y - p.r)), maxY = Math.max(...placed.map(p => p.y + p.r));
  svg.setAttribute('viewBox', `${minX - 4} ${minY - 4} ${maxX - minX + 8} ${maxY - minY + 8}`);
  const col = t => t === 'red' ? ['#ff5d73','#7f1d2d'] : t === 'warn' ? ['#fbbf24','#78350f'] : ['#7dd3fc','#075985'];
  svg.innerHTML = `<defs>${['red','warn','good'].map(t => `<radialGradient id="bg-${t}" cx="35%" cy="30%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${col(t)[0]}"/><stop offset="1" stop-color="${col(t)[1]}"/></radialGradient>`).join('')}</defs>` +
    placed.map(p => `<g><title>${esc(p.it._name)} — actual ${fmt(p.it._actual)} (${p.it._status})</title>
      <circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="url(#bg-${p.it._type})" style="filter:drop-shadow(0 0 6px ${col(p.it._type)[0]}99)"/>
      ${p.r > 20 ? `<text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="${Math.min(13, p.r / 2.6)}" font-weight="700" fill="#02121f" font-family="Orbitron, sans-serif">${esc(shortNum(p.it._actual))}</text>` : ''}
    </g>`).join('');
  $('#bubLegend').innerHTML = list.slice(0, 10).map(it => `<li title="${esc(it._name)}"><i style="background:${col(it._type)[0]}"></i>${esc(it._name.replace(/^FTL\s*-\s*/i,''))}</li>`).join('');
}
const shortNum = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0','') + 'jt' : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace('.0','') + 'rb' : String(Math.round(n));

// ---------------------------------------------------------------------
// 6. WORKSPACE: UPLOAD + TEMUAN + TABEL / RINGKASAN
// ---------------------------------------------------------------------
const ICON = {
  up:'<svg viewBox="0 0 24 24"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>',
  bolt:'<svg viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
  search:'<svg viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>'
};
const panel = (inner, cls = '') => `<article class="hud ${cls}">${inner}</article>`;

function renderWork(role, items){
  if (!role){ renderSummaryWork(); return; }
  const meta = uploadMeta[role.id];
  const RANK = { red:0, warn:1, good:2 };
  items = [...items].sort((a,b) => RANK[a._type] - RANK[b._type] || (a._achvPace ?? 999) - (b._achvPace ?? 999) || (a._mom ?? 0) - (b._mom ?? 0));
  const red = items.filter(r => r._isRed);
  const worst = [...red].sort((a,b) => (a._achvPace ?? 999) - (b._achvPace ?? 999) || (a._mom ?? 0) - (b._mom ?? 0))[0];
  const paceNote = items.some(i => i._pace) ? ` Data s/d tgl ${items.find(i => i._pace).CutDay}: status dinilai dari laju (pencapaian ÷ hari berjalan).` : '';
  $('#work').innerHTML =
    panel(`<div class="up-panel">
      <div>
        <div class="chips"><span class="chip amber">MODE ISOLASI TAHAP ${role.step}: ${esc(role.shortTitle.toUpperCase())}</span>
          <span class="chip ${meta.uploaded ? 'green' : ''}">${meta.uploaded ? `✓ ${esc(meta.fileNames.join(', '))} · ${meta.monthsCount} bulan` : 'DATA CONTOH (3 BULAN)'}</span></div>
        <h3>Upload Excel ${esc(role.title)} — 1 bulan atau 3 bulan sekaligus</h3>
        <p>Pilih 1 file (1 bulan, atau 1 file yang sudah berisi kolom 3 bulan) atau blok hingga 3 file sekaligus untuk bulan apa saja. Urutan bulan dibaca otomatis dari nama file. File "Data Area Manager" langsung mengisi Tahap 1 &amp; 2. Bisa juga seret file ke halaman ini.${paceNote}</p>
      </div>
      <div class="up-actions">
        <label class="btn pri">${ICON.up}<span>Upload Excel (1–3 file)</span><input type="file" id="fileIn" accept=".xlsx,.xls,.csv" multiple hidden></label>
        <button class="btn" type="button" data-sample="${role.id}">Reset ke contoh</button>
      </div>
    </div>`) +
    panel(`<div class="finding ${worst ? 'bad' : ''}">
      <div class="ico">${ICON.bolt}</div>
      <div><small>HASIL ANALISIS TAHAP ${role.step} • ${esc(role.title.toUpperCase())}</small>
        <h3>${worst ? `Temuan utama: ${esc(worst._name)} (${esc(worst._unit)}) — ${worst._achv != null ? 'pencapaian ' + pct(worst._achv) : 'MoM ' + sgn(worst._mom)}` : `Seluruh data ${esc(role.title)} di tahap ini sehat.`}</h3>
        <p>${worst ? esc(worst._root) : 'Laporan bisa diekspor ke Excel atau PDF dari tombol di kanan atas.'}</p></div>
      ${worst && !role.isLeaf ? `<button class="btn danger" type="button" data-drill="${role.id}" data-key="${esc(worst.ID_Key || worst._name)}" data-name="${esc(worst._name)}" data-parent="${esc(worst.Parent_Key || '')}" data-unit="${esc(worst._unit)}">${esc(role.nextLabel)} →</button>` : ''}
    </div>`) +
    panel(`<div class="tbl-head"><div><h2 class="hud-h" style="margin:0">Tabel Analisis ${esc(role.title)}</h2><p>Klik tombol aksi untuk lanjut ke tahap berikutnya. Zona merah: achv &lt; 80% (atau &lt; 80% dari laju), turun ≥10% MoM, atau turun ≥15% dalam 3 bulan.</p></div>
      <label class="search">${ICON.search}<input type="search" id="searchIn" placeholder="Cari nama atau unit…" value="${esc(searchQuery)}" aria-label="Cari"></label></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>${esc(role.entityLabel)}</th><th class="num">Target</th><th>Rekam jejak (1–3 bulan)</th><th class="ctr">Achv %</th><th class="ctr">Status</th><th class="num">Tahap lanjut</th></tr></thead>
        <tbody>${items.length ? items.map(r => rowHTML(role, r)).join('') : `<tr><td colspan="6" class="empty-row">Tidak ada data yang cocok dengan filter. <button type="button" class="linkbtn" data-reset="1">Reset filter</button> atau upload Excel baru.</td></tr>`}</tbody>
      </table></div>`);
}

function rowHTML(role, r){
  const ac = r._achv == null ? '' : r._achvPace >= 90 ? 'c-good' : r._achvPace >= 80 ? 'c-warn' : 'c-red';
  const barCol = r._achv == null ? '#4f7593' : r._achvPace >= 90 ? '#6ee7a0' : r._achvPace >= 80 ? '#fbbf24' : '#ff5d73';
  return `<tr class="${r._isRed ? 'redrow' : ''}">
    <td data-l="${esc(role.entityLabel)}"><div class="ename">${esc(r._name)}</div><div class="eunit">${esc(r._unit)}</div>${r._extra ? `<div class="extra">${esc(r._extra)}</div>` : ''}<div class="diag">${esc(r._root)}</div></td>
    <td class="num" data-l="Target">${r._target ? fmt(r._target) : '–'}</td>
    <td data-l="Rekam jejak"><div class="months">${r._months.map((m, i) => `<div class="mo ${i === r._months.length - 1 ? 'last' : ''}"><small>${esc(m.label)}</small><b>${fmt(m.val)}</b></div>`).join('')}</div>
      ${r._mom != null ? `<div class="momline ${r._mom >= 0 ? 'c-good' : 'c-red'}">MoM ${sgn(r._mom)}${r._span != null ? ` <span>(3 bln ${sgn(r._span)})</span>` : ''}</div>` : ''}</td>
    <td class="ctr" data-l="Achv %"><span class="achv ${ac}">${r._achv == null ? '–' : pct(r._achv)}${r._pace ? `<small>laju ${Math.round(r._achvPace)}%</small>` : ''}</span>
      <div class="abar"><i style="width:${Math.min(100, r._achvPace || 0)}%;background:${barCol};box-shadow:0 0 6px ${barCol}"></i></div></td>
    <td class="ctr" data-l="Status"><span class="pill ${r._type}">${r._status}</span></td>
    <td class="num" data-l="Tahap lanjut">${actionHTML(role, r)}</td>
  </tr>`;
}

function actionHTML(role, r){
  const d = `data-key="${esc(r.ID_Key || r._name)}" data-name="${esc(r._name)}" data-parent="${esc(r.Parent_Key || '')}" data-unit="${esc(r._unit)}"`;
  if (role.id === 'area') return `<button class="btn sm" type="button" data-drill="area" ${d}>Bedah Outlet →</button>`;
  if (role.id === 'outlet') return `<div class="acts"><button class="btn sm cy" type="button" data-drill="outlet_fitness" ${d}>Cek Fitness Mgr →</button><button class="btn sm vi" type="button" data-drill="outlet_sales" ${d}>Cek Sales Mgr →</button></div>`;
  if (role.id === 'fitness') return `<button class="btn sm cy" type="button" data-drill="fitness" ${d}>Audit Individu PT →</button>`;
  if (role.id === 'sales') return `<button class="btn sm vi" type="button" data-drill="sales" ${d}>Audit Individu MC →</button>`;
  return `<span class="tag-root ${r._isRed ? 'red' : ''}">${r._isRed ? 'AKAR MASALAH' : 'TERVERIFIKASI'}</span>`;
}

function renderSummaryWork(){
  const tiers = [['1. Area Manager bermasalah','area'],['2. Outlet Manager bermasalah','outlet'],['3. Fitness Manager bermasalah','fitness'],
                 ['4. Sales Manager bermasalah','sales'],['5. Titik akhir: PT bermasalah','pt'],['6. Titik akhir: MC bermasalah','mc']];
  const redPT = getFilteredData('pt').filter(r => r._isRed).length, redMC = getFilteredData('mc').filter(r => r._isRed).length;
  $('#work').innerHTML = panel(`<div class="finding bad"><div class="ico">${ICON.bolt}</div><div><small>EXECUTIVE ROOT-CAUSE SYNTHESIS</small>
      <h3>Peta hasil audit bertahap (Tahap 1 → Tahap 6)</h3><p>Temuan individu: <b>${redPT} PT</b> dan <b>${redMC} MC</b> di zona merah, dari data yang sudah diupload di masing-masing tahap.</p></div></div>`) +
    `<div class="tiers">${tiers.map(([t, id]) => {
      const list = getFilteredData(id).filter(r => r._isRed);
      return panel(`<h2 class="hud-h">${esc(t)}<span class="cnt">${list.length} drop</span></h2>
        <div class="list">${list.length ? list.map(it => `<div class="it"><header><b>${esc(it._name)}</b><em>${it._achv != null ? pct(it._achv) : sgn(it._mom)}</em></header><small>${esc(it._unit)}</small><p>${esc(it._root)}</p></div>`).join('') : '<p class="none">Tidak ada entitas zona merah.</p>'}</div>
        <button class="btn sm" type="button" data-tab="${id}" style="margin-top:12px;width:100%">Buka tahap ${esc(ROLE(id).shortTitle)} →</button>`, 'tier');
    }).join('')}</div>`;
}

// ---------------------------------------------------------------------
// 7. RENDER UTAMA + NAVIGASI KASKADE
// ---------------------------------------------------------------------
function render(){
  renderTrail(); renderFlow(); renderFunnel();
  const role = activeTab === 'summary' ? null : ROLE(activeTab);
  const items = role ? getFilteredData(role.id) : ROLE_CONFIG.flatMap(r => getFilteredData(r.id).filter(x => x._isRed));
  const all = role ? items : ROLE_CONFIG.flatMap(r => getFilteredData(r.id));
  renderCore(role, role ? items : all);
  renderDonut(role ? items : all);
  renderCloud(role ? items : all);
  renderTrend(role ? items : getFilteredData('area'), role);
  renderBubbles(role ? items : all);
  renderWork(role, items);
}
function selectTab(id){ activeTab = id; searchQuery = ''; render(); if (innerWidth < 1200) $('.core').scrollIntoView({ behavior:'smooth', block:'start' }); }

function drill(type, ds){
  if (type === 'area'){ cascade = { ID_Area:ds.key, Area_Label:ds.name, ID_Outlet:null, Outlet_Label:null }; selectTab('outlet'); toast(`Tahap 2 (Outlet Manager) — fokus: ${ds.name}. Upload Excel outlet bila ada.`); }
  else if (type === 'outlet_fitness' || type === 'outlet_sales'){
    cascade.ID_Outlet = ds.key; cascade.Outlet_Label = ds.name;
    const t = type === 'outlet_fitness' ? 'fitness' : 'sales'; selectTab(t); toast(`Tahap ${ROLE(t).step} (${ROLE(t).title}) — fokus: ${ds.name}.`);
  } else if (type === 'fitness' || type === 'sales'){
    cascade.ID_Outlet = ds.parent || ds.key; cascade.Outlet_Label = (ds.unit || ds.name).split('•')[0].trim();
    const t = type === 'fitness' ? 'pt' : 'mc'; selectTab(t); toast(`Tahap ${ROLE(t).step} (Individu ${ROLE(t).shortTitle}) — upload Excel ${ROLE(t).shortTitle} untuk ${cascade.Outlet_Label}.`);
  }
}
function resetFilters(){ cascade = { ID_Area:null, Area_Label:null, ID_Outlet:null, Outlet_Label:null }; searchQuery = ''; $('#redOnly').checked = false; render(); toast('Filter tampilan di-reset'); }

// ---------------------------------------------------------------------
// 8. PARSER EXCEL (1–3 FILE, DETEKSI BULAN OTOMATIS)
// ---------------------------------------------------------------------
async function readWorkbook(file){
  await needXLSX();
  const wb = XLSX.read(await file.arrayBuffer(), { type:'array', cellDates:true });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const aoa = XLSX.utils.sheet_to_json(ws, { header:1, defval:'', raw:true, blankrows:false });
  const top = aoa.slice(0, 2).flat().join(' ');
  return { fileName:file.name, aoa, month: monthInfo(file.name.replace(/\.(xlsx|xls|csv)$/i, '')) || monthInfo(wb.SheetNames[0]) || monthInfo(top) };
}
const isAreaKPI = aoa => aoa.slice(0, 4).some(r => r.some(c => /data area manager|poin \(keseluruhan\)/i.test(String(c))));

// Format resmi "Data Area Manager" (baris club, kolom POIN/RENEWAL/NJM/CLOSING/PT) → Tahap 1 & 2
function importAreaKPI(files){
  files.sort((a,b) => (a.month?.key || 0) - (b.month?.key || 0));
  const use = files.slice(-3);
  const clubs = new Map(), areas = new Map();
  use.forEach((f, idx) => {
    const k = idx + 1 + (3 - use.length > 0 ? 0 : 0);
    const label = f.month ? f.month.label : `Bulan ${idx + 1}`;
    const dim = f.month?.y ? new Date(f.month.y, f.month.mo, 0).getDate() : 31;
    const pace = f.month?.day && f.month.day < dim ? f.month.day / dim : null;
    f.aoa.slice(3).forEach(r => {
      if (!r[1] || /^total/i.test(String(r[0]))) return;
      const club = String(r[1]).trim(), am = String(r[2] || 'Area Manager').trim();
      const ck = norm(club), ak = 'AM-' + slug(am);
      const target = parseNumeric(r[4]), act = parseNumeric(r[5]);
      const renew = parseNumeric(r[8]), exp = parseNumeric(r[9]), njm = parseNumeric(r[15]), leads = parseNumeric(r[18]), ptb = parseNumeric(r[23]);
      if (!clubs.has(ck)) clubs.set(ck, { ID_Key:'CLUB-' + slug(club), Parent_Key:ak, Nama:/^ftl/i.test(club) ? club : 'FTL - ' + club, Unit:'Area: ' + am, Target:0 });
      const c = clubs.get(ck);
      c[`M${k}_Label`] = label; c[`M${k}_Val`] = act; c.Target = target; c.Pace = pace; c.CutDay = f.month?.day || null;
      c.Metrik_Extra = `Renewal ${renew}/${exp} (${exp ? (renew / exp * 100).toFixed(1) : 0}%) · NJM ${njm} · Leads ${leads} · Closing ${leads ? (njm / leads * 100).toFixed(1) : 0}% · NJM beli PT ${ptb}`;
      c._last = k;
      if (!areas.has(ak)) areas.set(ak, { ID_Key:ak, Nama:am, Unit:'', Target:0, _clubs:new Set() });
      const a = areas.get(ak);
      a[`M${k}_Label`] = label; a[`M${k}_Val`] = (a[`M${k}_Val`] || 0) + act; a.Pace = pace; a.CutDay = f.month?.day || null;
      if (k === use.length) a._clubs.add(ck);
    });
  });
  // hanya club yang masih ada di bulan terakhir (daftar club terbaru); area dihitung ulang dari club tsb (like-for-like)
  const outlet = [...clubs.values()].filter(c => c._last === use.length).map(c => { delete c._last; return c; });
  // tren area dihitung dari club yang ada di SEMUA bulan yang diupload, supaya perbandingannya setara
  areas.forEach(a => {
    const mine = outlet.filter(o => o.Parent_Key === a.ID_Key);
    const lfl = mine.filter(o => { for (let i = 1; i <= use.length; i++) if (o[`M${i}_Val`] == null) return false; return true; });
    const base = lfl.length ? lfl : mine;
    for (let i = 1; i <= use.length; i++){ const v = base.filter(o => o[`M${i}_Val`] != null); a[`M${i}_Val`] = v.length ? v.reduce((s, o) => s + o[`M${i}_Val`], 0) : null; }
    a.Target = base.reduce((s, o) => s + (o.Target || 0), 0);
    a._lfl = `Tren dihitung dari ${base.length} dari ${mine.length} club yang ada di semua bulan`;
  });
  const outA = outlet.map(r => analyzeRow('outlet', r));
  const area = [...areas.values()].filter(a => a._clubs.size).map(a => {
    const drops = outA.filter(o => o.Parent_Key === a.ID_Key && o._isRed).map(o => o._name.replace(/^FTL\s*-\s*/i, ''));
    const out = { ...a, Unit:`${a._clubs.size} club aktif`, Metrik_Extra: (drops.length ? `Club drop: ${drops.join(', ')}` : 'Club drop: tidak ada') + ` · ${a._lfl}` };
    delete out._clubs; delete out._lfl; return out;
  });
  const labels = use.map((f, i) => f.month ? f.month.label : `Bulan ${i + 1}`);
  appData.area = area; appData.outlet = outlet;
  const m = { uploaded:true, monthsCount:use.length, fileNames:use.map(f => f.fileName), monthLabels:labels };
  uploadMeta.area = clone(m); uploadMeta.outlet = clone(m);
  return `${use.length} bulan (${labels.join(', ')}) — ${area.length} area & ${outlet.length} club aktif. Tahap 1 dan 2 terisi otomatis.`;
}

// Ubah sheet (baris array) menjadi objek: cari baris header, dukung header 2 baris (grup bulan + sub-kolom)
function aoaToObjects(aoa){
  let h = aoa.findIndex(r => r.some(c => /^(nama|name|club|outlet|id_key|area manager)\b/i.test(String(c).trim())));
  if (h < 0) h = 0;
  let H = aoa[h].map(c => String(c ?? '').trim()), start = h + 1;
  const nx = (aoa[h + 1] || []).map(c => String(c ?? '').trim());
  const nameCol = H.findIndex(x => /^(nama|name)/i.test(x));
  const strs = nx.filter(x => x && isNaN(parseNumeric(x, NaN))).length;
  if (strs >= 2 && (nameCol < 0 || !nx[nameCol])){
    let last = '';
    H = H.map((g, j) => { if (g) last = g; const s = nx[j]; return s ? `${g || last} | ${s}` : g; });
    start = h + 2;
  }
  const objs = aoa.slice(start).filter(r => r.some(c => c !== '' && c != null)).map(r => { const o = {}; H.forEach((k, j) => { if (k && !(k in o)) o[k] = r[j]; }); return o; });
  const nk = H.find(x => /^(nama|name)/i.test(x)) || H.find(x => x);
  return objs.filter(o => !/^(total|jumlah|grand)/i.test(String(o[nk] ?? '').trim()) && String(o[nk] ?? '').trim() !== '');
}
// Kolom berbulan (mis. "OCT 2026 | TOTAL", "C (PT-REG) Oct 2026") → satu nilai per bulan
function collapseMonthColumns(objs){
  if (!objs.length) return { objs, months:[] };
  const keys = Object.keys(objs[0]);
  const groups = new Map();
  keys.forEach(k => {
    if (/avg|average|rata/i.test(k)) return;
    const mi = monthInfo(k); if (!mi || !mi.y) return;
    if (!groups.has(mi.key)) groups.set(mi.key, { info:mi, cols:[] });
    groups.get(mi.key).cols.push(k);
  });
  if (!groups.size) return { objs, months:[] };
  const months = [...groups.values()].sort((a,b) => a.info.key - b.info.key);
  const out = objs.map(o => {
    const r = {}; Object.keys(o).forEach(k => { if (!months.some(g => g.cols.includes(k)) && !/avg|average|rata/i.test(k)) r[k] = o[k]; });
    months.forEach(g => {
      const sub = k => k.replace(MRX, ' ').replace(/[|]/g, ' ').trim();
      const tot = g.cols.find(k => /\b(total|actual|realisasi|aktual)\b/i.test(sub(k)) && !/target/i.test(sub(k)));
      const tgt = g.cols.find(k => /target/i.test(sub(k)));
      let v;
      if (tot) v = parseNumeric(o[tot], 0);
      else v = g.cols.filter(k => !/target|achiev|%|rate/i.test(sub(k))).reduce((s, k) => s + (/potongan|deduct/i.test(sub(k)) ? -1 : 1) * parseNumeric(o[k], 0), 0);
      r[g.info.label] = v;
      if (tgt) r.Target = parseNumeric(o[tgt], 0);
    });
    return r;
  });
  return { objs:out, months:months.map(g => g.info.label) };
}

function extractBase(roleId, raw, idx){
  const keys = Object.keys(raw);
  const findVal = (cands, fb = '') => {
    for (const c of cands){ const k = keys.find(x => x.trim().toLowerCase() === c.toLowerCase()); if (k !== undefined && String(raw[k]).trim() !== '') return raw[k]; }
    for (const c of cands){ const k = keys.find(x => x.trim().toLowerCase().includes(c.toLowerCase())); if (k !== undefined && String(raw[k]).trim() !== '') return raw[k]; }
    return fb;
  };
  const nama = String(findVal(['Nama','Nama MC','Nama PT','Nama_Area_Manager','Area Manager','Nama_Club','Nama Club','Fitness Manager','Sales Manager','Name','Club','Outlet'], `Entitas ${idx + 1}`)).replace(/\s+/g, ' ').trim();
  const club = String(findVal(['Club','Nama_Club','Outlet'], ''));
  const unitRaw = findVal(['Unit','Wilayah','Region','Outlet Manager','Nama_Outlet_Manager','Club','Level_PT','Jabatan'], '');
  const join = findVal(['Join Date','Join','Tgl Join'], '');
  let unit = String(unitRaw || ROLE(roleId).title);
  if (join){ const jd = join instanceof Date ? join.toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' }) : String(join); unit += ` • Join ${jd}`; }
  const target = parseNumeric(findVal(['Target','Target_Revenue','Target_Club','Target_PT','Target_MC','Target Poin','Quota'], 0), 0);
  const actual = parseNumeric(findVal(['Actual','Actual_Revenue','Actual_Club','Actual_PT','Actual_MC','Total','Total Poin','Realisasi','Poin','Revenue'], 0), 0);
  const extra = String(findVal(['Metrik_Extra','Keterangan','Catatan','Closing_Rate_Pct','Session_Conduct_Pct'], ''));
  return { ID_Key:String(findVal(['ID_Key','ID','Kode'], `${roleId.toUpperCase()}-${slug(nama)}`)), Parent_Key:String(findVal(['Parent_Key','Kode_Parent'], '')), Nama:nama, Unit:unit, Club:club, Target:target, Actual:actual, Metrik_Extra:extra };
}

function importGeneric(roleId, files){
  // 1 file: bisa 1 bulan, atau berisi kolom beberapa bulan
  if (files.length === 1){
    const f = files[0];
    const { objs, months } = collapseMonthColumns(aoaToObjects(f.aoa));
    if (!objs.length) throw new Error('kosong');
    const bulanCols = months.length ? months : Object.keys(objs[0]).filter(k => /^(m[123]_val|bulan[\s_]*[123])$/i.test(k.trim()));
    const use = bulanCols.slice(-3);
    const rows = objs.map((o, i) => {
      const b = extractBase(roleId, o, i);
      const row = { ID_Key:b.ID_Key, Parent_Key:b.Parent_Key, Nama:b.Nama, Unit:b.Unit, Club:b.Club, Target:b.Target, Metrik_Extra:b.Metrik_Extra };
      if (use.length >= 1 && (months.length || use.length >= 2)) use.forEach((k, j) => { row[`M${j+1}_Label`] = /^m\d_val$/i.test(k) ? (o[k.replace(/_val/i, '_Label')] || `Bulan ${j+1}`) : k.replace(/_/g, ' '); row[`M${j+1}_Val`] = parseNumeric(o[k], 0); });
      else { row.M1_Label = f.month ? f.month.label : 'Bulan berjalan'; row.M1_Val = b.Actual; }
      return row;
    });
    appData[roleId] = rows;
    const n = rows[0].M3_Val != null ? 3 : rows[0].M2_Val != null ? 2 : 1;
    uploadMeta[roleId] = { uploaded:true, monthsCount:n, fileNames:[f.fileName], monthLabels:[rows[0].M1_Label, rows[0].M2_Label, rows[0].M3_Label].filter(Boolean) };
    return `${rows.length} baris, ${n} bulan.`;
  }
  // 2–3 file: 1 file per bulan, digabung per nama
  files.sort((a,b) => (a.month?.key || 0) - (b.month?.key || 0));
  const use = files.slice(-3), map = new Map(), labels = [];
  use.forEach((f, fi) => {
    const label = f.month ? f.month.label : `Bulan ${fi + 1}`; labels.push(label);
    const { objs } = collapseMonthColumns(aoaToObjects(f.aoa));
    objs.forEach((o, ri) => {
      const b = extractBase(roleId, o, ri); const key = norm(b.Nama) + '|' + norm(b.Club);
      if (!map.has(key)) map.set(key, { ID_Key:b.ID_Key, Parent_Key:b.Parent_Key, Nama:b.Nama, Unit:b.Unit, Club:b.Club, Target:b.Target, Metrik_Extra:b.Metrik_Extra });
      const e = map.get(key);
      if (b.Target > 0) e.Target = b.Target;
      if (b.Metrik_Extra) e.Metrik_Extra = b.Metrik_Extra;
      e[`M${fi+1}_Label`] = label; e[`M${fi+1}_Val`] = b.Actual;
    });
  });
  const rows = [...map.values()];
  if (!rows.length) throw new Error('kosong');
  rows.forEach(r => use.forEach((_, fi) => { if (r[`M${fi+1}_Label`] == null){ r[`M${fi+1}_Label`] = labels[fi]; r[`M${fi+1}_Val`] = null; } }));
  appData[roleId] = rows;
  uploadMeta[roleId] = { uploaded:true, monthsCount:use.length, fileNames:use.map(f => f.fileName), monthLabels:labels };
  return `${rows.length} baris digabung dari ${use.length} file (${labels.join(', ')}).`;
}

async function handleFiles(fileList, roleId){
  const files = [...fileList].filter(f => /\.(xlsx|xls|csv)$/i.test(f.name));
  if (!files.length) return;
  if (roleId === 'summary') roleId = 'area';
  try{
    toast(`Membaca ${files.length} file…`);
    const parsed = await Promise.all(files.map(readWorkbook));
    let msg;
    if (parsed.every(p => isAreaKPI(p.aoa))){ msg = importAreaKPI(parsed); if (activeTab !== 'outlet') activeTab = 'area'; }
    else {
      if (files.length > 3) toast('Hanya 3 bulan terbaru yang dipakai.');
      msg = importGeneric(roleId, parsed);
    }
    saveState(); render(); toast('Berhasil: ' + msg);
  }catch(err){ console.error(err); toast('Gagal membaca file Excel. Pastikan formatnya .xlsx / .xls / .csv dan ada kolom Nama.', true); }
}

function restoreSample(roleId){
  appData[roleId] = clone(SAMPLE[roleId]); uploadMeta[roleId] = defaultMeta()[roleId];
  saveState(); render(); toast(`Data ${ROLE(roleId).title} dikembalikan ke contoh.`);
}

// ---------------------------------------------------------------------
// 9. TEMPLATE, EXPORT EXCEL & PDF
// ---------------------------------------------------------------------
async function downloadTemplate(){
  await needXLSX();
  const role = ROLE(activeTab === 'summary' ? 'area' : activeTab);
  const rows = [
    { ID_Key:`${role.id.toUpperCase()}-01`, Parent_Key:'', Nama:`Contoh ${role.shortTitle} 1`, Unit:'Nama club / wilayah', Target:1000, Bulan_1:950, Bulan_2:880, Bulan_3:760, Metrik_Extra:'Keterangan KPI' },
    { ID_Key:`${role.id.toUpperCase()}-02`, Parent_Key:'', Nama:`Contoh ${role.shortTitle} 2`, Unit:'Nama club / wilayah', Target:1000, Bulan_1:960, Bulan_2:980, Bulan_3:1010, Metrik_Extra:'On track' }
  ];
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), role.shortTitle.slice(0, 28));
  XLSX.writeFile(wb, `Template_3_Bulan_${role.shortTitle.replace(/\s+/g, '_')}.xlsx`);
  toast(`Template Excel ${role.title} diunduh.`);
}
function sheetRows(roleId){
  return getFilteredData(roleId).map(r => {
    const o = { Nama:r._name, Unit_Wilayah:r._unit, Target:r._target || null };
    r._months.forEach((m, i) => { o[m.label || `Bulan_${i+1}`] = m.val; });
    o.Pencapaian_Pct = r._achv == null ? null : +r._achv.toFixed(1);
    if (r._pace) o.Pencapaian_vs_Laju_Pct = +r._achvPace.toFixed(1);
    o.Tren_MoM_Pct = r._mom == null ? null : +r._mom.toFixed(1);
    o.Status = r._status; o.Metrik = r._extra; o.Diagnosis = r._root;
    return o;
  });
}
async function exportExcel(){
  await needXLSX();
  const wb = XLSX.utils.book_new(), ts = new Date().toLocaleDateString('id-ID').replace(/\//g, '-');
  const ids = activeTab === 'summary' ? ROLE_CONFIG.map(r => r.id) : [activeTab];
  ids.forEach(id => { const ws = XLSX.utils.json_to_sheet(sheetRows(id)); ws['!cols'] = [{ wch:28 },{ wch:30 },{ wch:12 },{ wch:12 },{ wch:12 },{ wch:12 },{ wch:12 },{ wch:12 },{ wch:13 },{ wch:50 },{ wch:80 }]; XLSX.utils.book_append_sheet(wb, ws, ROLE(id).shortTitle.slice(0, 28)); });
  XLSX.writeFile(wb, activeTab === 'summary' ? `Peta_Audit_BD_${ts}.xlsx` : `Audit_${ROLE(activeTab).shortTitle.replace(/\s+/g,'_')}_${ts}.xlsx`);
  toast('Export Excel berhasil.');
}
async function exportPDF(){
  try{ await needPDF(); }catch(e){ toast('Modul PDF gagal dimuat.', true); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation:'landscape', unit:'mm', format:'a4' });
  const now = new Date().toLocaleString('id-ID', { dateStyle:'medium', timeStyle:'short' });
  const head = () => {
    doc.setFillColor(2, 11, 24); doc.rect(0, 0, 297, 24, 'F');
    doc.setDrawColor(34, 211, 238); doc.setLineWidth(.6); doc.line(0, 24, 297, 24);
    doc.setTextColor(224, 242, 254); doc.setFont('helvetica', 'bold'); doc.setFontSize(14);
    doc.text('BUSINESS DEVELOPMENT AREA', 14, 11);
    doc.setTextColor(110, 231, 160); doc.setFontSize(10); doc.text('Arpin Hamonangan Pasaribu', 14, 18);
    doc.setTextColor(127, 166, 198); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
    doc.text(`${activeTab === 'summary' ? 'Peta hasil audit bertahap (Area → PT & MC)' : `Laporan audit tahap ${ROLE(activeTab).step}: ${ROLE(activeTab).title}`}  •  Dicetak ${now}`, 283, 18, { align:'right' });
  };
  head();
  const table = (role, startY) => {
    const body = getFilteredData(role.id).map(i => [i._name, i._unit, i._target ? fmt(i._target) : '–', i._months.map(m => `${m.label}: ${fmt(m.val)}`).join(' | '), i._achv == null ? '–' : pct(i._achv), i._status, i._root]);
    doc.autoTable({ startY, head:[[`Nama (${role.shortTitle})`, 'Unit / wilayah', 'Target', 'Rekam jejak (1–3 bulan)', 'Achv %', 'Status', 'Diagnosis']], body, theme:'grid',
      styles:{ fontSize:7.4, cellPadding:2, textColor:[30,41,59], lineColor:[203,213,225] },
      headStyles:{ fillColor:[4,32,58], textColor:[125,211,252], fontStyle:'bold' },
      columnStyles:{ 0:{ cellWidth:36, fontStyle:'bold' }, 1:{ cellWidth:34 }, 2:{ halign:'right', cellWidth:17 }, 3:{ cellWidth:48 }, 4:{ halign:'center', cellWidth:15 }, 5:{ halign:'center', cellWidth:22 }, 6:{ cellWidth:'auto' } },
      didParseCell:d => { if (d.section === 'body' && d.column.index === 5){ if (d.cell.raw === 'ZONA MERAH'){ d.cell.styles.textColor = [225,29,72]; d.cell.styles.fontStyle = 'bold'; } else if (d.cell.raw === 'ON TARGET') d.cell.styles.textColor = [5,150,105]; else d.cell.styles.textColor = [180,83,9]; } },
      didDrawPage:d => { if (d.pageNumber > 1 && d.cursor && d.settings.startY !== 30) {} }
    });
    return doc.lastAutoTable.finalY + 8;
  };
  if (activeTab === 'summary'){
    let y = 31;
    ROLE_CONFIG.forEach(r => { if (y > 170){ doc.addPage(); y = 16; } doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(4, 32, 58); doc.text(`Tahap ${r.step}: ${r.title}`, 14, y); y = table(r, y + 2); });
    doc.save('Peta_Audit_BD.pdf');
  } else { table(ROLE(activeTab), 30); doc.save(`Laporan_Audit_${ROLE(activeTab).shortTitle.replace(/\s+/g,'_')}.pdf`); }
  toast('Laporan PDF diunduh.');
}

// ---------------------------------------------------------------------
// 10. EVENT & BOOT
// ---------------------------------------------------------------------
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tab],[data-drill],[data-clear],[data-reset],[data-sample],[data-search]');
  if (!t) return;
  if (t.dataset.tab) selectTab(t.dataset.tab);
  else if (t.dataset.drill) drill(t.dataset.drill, t.dataset);
  else if (t.dataset.clear === 'area'){ cascade = { ID_Area:null, Area_Label:null, ID_Outlet:null, Outlet_Label:null }; render(); }
  else if (t.dataset.clear === 'outlet'){ cascade.ID_Outlet = null; cascade.Outlet_Label = null; render(); }
  else if (t.dataset.reset) resetFilters();
  else if (t.dataset.sample) restoreSample(t.dataset.sample);
  else if (t.dataset.search){ if (activeTab === 'summary') return; searchQuery = t.dataset.search; render(); $('#searchIn')?.scrollIntoView({ behavior:'smooth', block:'center' }); }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('g[data-tab]')){ e.preventDefault(); selectTab(e.target.dataset.tab); } });
document.addEventListener('change', e => { if (e.target.id === 'fileIn'){ handleFiles(e.target.files, activeTab); e.target.value = ''; } });
let searchT;
document.addEventListener('input', e => {
  if (e.target.id !== 'searchIn') return;
  searchQuery = e.target.value; clearTimeout(searchT);
  searchT = setTimeout(() => { const pos = e.target.selectionStart; render(); const i = $('#searchIn'); i.focus(); i.setSelectionRange(pos, pos); }, 250);
});
$('#redOnly').addEventListener('change', render);
$('#btnSummary').addEventListener('click', () => selectTab('summary'));
$('#btnTemplate').addEventListener('click', downloadTemplate);
$('#btnXlsx').addEventListener('click', exportExcel);
$('#btnPdf').addEventListener('click', exportPDF);

// drag & drop file ke seluruh halaman
let dragN = 0;
addEventListener('dragenter', e => { if ([...(e.dataTransfer?.types || [])].includes('Files')){ dragN++; $('#dropOverlay').hidden = false; } });
addEventListener('dragleave', () => { if (--dragN <= 0){ dragN = 0; $('#dropOverlay').hidden = true; } });
addEventListener('dragover', e => { if ([...(e.dataTransfer?.types || [])].includes('Files')) e.preventDefault(); });
addEventListener('drop', e => { if (!e.dataTransfer?.files?.length) return; e.preventDefault(); dragN = 0; $('#dropOverlay').hidden = true; handleFiles(e.dataTransfer.files, activeTab); });

// PWA: install & service worker
let deferredPrompt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; $('#btnInstall').hidden = false; });
$('#btnInstall').addEventListener('click', async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $('#btnInstall').hidden = true; });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

loadState();
renderClock(); setInterval(renderClock, 15000);
render();
})();
