const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const pTxt=v=>String(v??'').replace(/[–—]/g,'-');
function toast(msg,err=false){
const c=$('toastContainer');if(!c)return;
const el=document.createElement('div');
el.className=`toast-enter pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-xs font-medium ${err?'bg-rose-600 text-white border-rose-500':'bg-slate-900 dark:bg-sky-600 text-white border-slate-700 dark:border-sky-500'}`;
el.setAttribute('role','status');
el.innerHTML=`<span class="w-1.5 h-1.5 rounded-full bg-white/90 shrink-0"></span><span>${esc(msg)}</span>`;
c.appendChild(el);
setTimeout(()=>{el.style.opacity='0';el.style.transform='translateY(8px)';el.style.transition='.25s';setTimeout(()=>el.remove(),260)},2800);
}
function markCopied(btn){
if(!btn||btn.dataset.busy==='1')return;
btn.dataset.busy='1';btn.dataset.origHtml=btn.innerHTML;btn.classList.add('is-copied');
btn.innerHTML='<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg><span>Tersalin</span>';
setTimeout(()=>{btn.classList.remove('is-copied');btn.innerHTML=btn.dataset.origHtml;btn.dataset.busy='0'},2000);
}
function copyVal(val,lbl,btn){
let ok=false;
try{const t=document.createElement('textarea');t.value=val;t.setAttribute('readonly','');t.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(t);t.select();ok=document.execCommand('copy');t.remove()}catch{}
if(ok){markCopied(btn);return toast(`${lbl} berhasil disalin!`)}
navigator.clipboard?.writeText?navigator.clipboard.writeText(val).then(()=>{markCopied(btn);toast(`${lbl} berhasil disalin!`)}).catch(()=>toast(`Salin manual: ${val}`,true)):toast(`Salin manual: ${val}`,true);
}
const EXP=[
{id:'byd-2026',co:'PT BYD AUTO INDONESIA - Division 2 YNB Battery',role:'In-Process Quality Control (IPQC)',period:'April 2026 – Sekarang',sec:'ev',lbl:'EV Battery',act:1,
sum:'Bertanggung jawab pada inspeksi pasca-perakitan modul baterai kendaraan listrik, verifikasi hasil pengelasan konektor & nikel, pelaporan real-time via sistem MES, serta final inspection berbasis CMM sesuai standar Kanban.',
grp:[
{h:'1. Inspeksi Pasca-Perakitan Modul (Post-Assembly Module Inspection)',b:[
'Inspeksi Pengelasan Konektor & Nikel: Melakukan pemeriksaan visual dan verifikasi standar kualitas pada hasil pengelasan lembaran konektor serta nikel guna mendeteksi potensi cacat seperti virtual welding (bocor), burr, penyimpangan posisi, lubang, retak, deformasi, maupun ketidaksesuaian pengelasan lainnya.',
'Konfirmasi Pengujian Pengelasan NG: Memastikan mesin dan peralatan pengujian beroperasi secara normal untuk mendeteksi anomali proses serta mengidentifikasi sambungan solder berstatus OK atau NG. Melakukan peninjauan manual dan konfirmasi bersama mesin guna memastikan kualitas efek solder sesuai dengan standar Kanban.',
'Verifikasi Perbaikan Pengelasan: Melaksanakan inspeksi kualitas ulang pasca-perbaikan oleh tim produksi untuk memvalidasi kelayakan produk sebelum diteruskan ke tahap berikutnya atau ditahan apabila belum memenuhi standar Kanban.',
'Pelaporan & Umpan Balik Real-Time: Menginput hasil inspeksi, status kelayakan proses, serta umpan balik perbaikan secara real-time ke dalam sistem MES dan aplikasi internal perusahaan. Mencatat hasil akhir pekerjaan guna menyelaraskan data downtime dengan output produksi sebagai dasar analisis akar masalah (root cause analysis).'
]},
{h:'2. Final Inspection (Inspeksi Akhir)',b:[
'Pengukuran Presisi Berbasis CMM: Melaksanakan pengukuran dan verifikasi dimensi modul jadi menggunakan alat ukur presisi CMM (Coordinate Measuring Machine) untuk memastikan setiap lubang, diameter, kerataan dasar permukaan, serta dimensi panjang dan lebar memenuhi standar Kanban sehingga bebas dari kendala pada proses perakitan berikutnya.',
'Dokumentasi & Rilis Produk: Mendokumentasikan serta mengarsipkan hasil pemeriksaan kualitas untuk disertakan bersama modul siap pasang menuju proses selanjutnya.'
]}],tags:['EV Battery','IPQC','CMM','MES Real-Time','Standar Kanban']},
{id:'kaisar-2025',co:'PT Cahayaputra Asa Keramik (Kaisar)',role:'Quality Sortir',period:'Oktober 2025 – Januari 2026',sec:'ceramic',lbl:'Keramik',act:0,
sum:'Melaksanakan klasifikasi mutu tile (KW1, KW2, Reject) serta penyortiran ulang dan repacking produk jadi guna mencegah pencampuran tipe maupun grade dalam satu kemasan atau nomor lot.',
grp:[{h:'Tanggung Jawab Utama',b:[
'Penentuan Grade Kualitas: Mengklasifikasikan kualitas tile berdasarkan jenis cacat mengacu pada standarisasi produk untuk dipisahkan ke dalam kategori Grade KW1, KW2, maupun Reject.',
'Sortir & Repacking: Melakukan pemilihan ulang produk jadi yang terindikasi mengalami pencampuran tipe, model, ukuran, atau grade (KW1, KW2, atau Reject) dalam satu kemasan maupun satu nomor lot.'
]}],tags:['Grading KW1/KW2/Reject','Sortir Produk','Repacking Lot']},
{id:'hyuntech-2025',co:'PT Hyun Tech Perkasa',role:'Patrol Line Quality Control & Outgoing Quality Control',period:'Mei 2025 – Oktober 2025',sec:'molding',lbl:'Injection Molding',act:0,
sum:'Mengawasi pemeriksaan awal mesin (first-piece check), menyusun trouble report bagi tim Molding Maintenance, dan menjalankan verifikasi akhir quality gate sebelum pengiriman kepada pelanggan.',
grp:[{h:'Tanggung Jawab Utama',b:[
'Pengawasan Awal Produksi: Melakukan pemeriksaan awal operasional mesin (first-piece check) untuk memastikan kesesuaian produk, material, dan parameter setting mesin terhadap master sample serta flowchart produksi.',
'Pelaporan Masalah (Trouble Report): Menyusun laporan kendala produksi akibat machine error maupun human error untuk diserahkan kepada tim Molding Maintenance guna penanganan perbaikan molding injection.',
'Tindak Lanjut & Quality Gate: Berkolaborasi dengan tim setter dalam memperbaiki produk tidak sesuai standar, serta melakukan verifikasi akhir terhadap flowchart, master sample, dan surat jalan sebelum pengiriman ke pelanggan guna mencegah klaim.'
]}],tags:['First-Piece Check','Trouble Report','Quality Gate','Master Sample']},
{id:'gsbattery-2023',co:'PT GS Battery Indonesia',role:'Quality Control, In-Process Inspection & Final Inspection',period:'Mei 2023 – Februari 2025',sec:'ev',lbl:'Baterai Otomotif',act:0,
sum:'Menjalankan inspeksi berkala setelah proses loading, unloading, dan finishing menggunakan alat ukur presisi, menetapkan status part NG, serta menjaga ketertelusuran (traceability) produk baterai.',
grp:[{h:'Tanggung Jawab Utama',b:[
'Inspeksi Berkala & Deteksi Cacat: Memeriksa produk baterai setelah proses loading, unloading, dan finishing menggunakan alat ukur presisi guna mengidentifikasi serta mencegah part non-conforming (NG).',
'Penilaian Status & Pencegahan Klaim: Menetapkan status produk yang terindikasi cacat untuk memudahkan penanganan lebih lanjut serta meminimalkan risiko kesalahan pemesanan (miss order) dan keluhan pelanggan.',
'Pendataan & Ketertelusuran: Menyusun laporan hasil inspeksi untuk mendukung penelusuran masalah produksi (traceability) apabila ditemukan ketidaksesuaian di kemudian hari.'
]}],tags:['Baterai Otomotif','Deteksi NG','Traceability','Final Inspection']}
];
const sv=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5">${d}</svg>`;
const ICO={
cmm:sv('<path stroke-linecap="round" stroke-linejoin="round" d="M4 20h16M7 20V8a1 1 0 011-1h8a1 1 0 011 1v12M12 7V4m-2 8h4m-2-2v4"/>'),
mes:sv('<rect x="3" y="4" width="18" height="12" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 20h8m-4-4v4m-5-9l2-2 2 2 3-3"/>'),
tool:sv('<path stroke-linecap="round" stroke-linejoin="round" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>'),
gauge:sv('<circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 12l4-4M8 16h8"/>'),
bolt:sv('<path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>'),
thermo:sv('<path stroke-linecap="round" stroke-linejoin="round" d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"/>'),
apps:sv('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
ai:sv('<path stroke-linecap="round" stroke-linejoin="round" d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15zM5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6L5 16z"/>'),
soft:sv('<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>'),
globe:sv('<circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>'),
compass:sv('<circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>')
};
const SKILLS=[
{c:'hard',tg:'Alat Ukur Presisi',i:ICO.cmm,t:'CMM (Tingkat Dasar)',d:'Pengoperasian Coordinate Measuring Machine untuk memverifikasi lubang, diameter, kerataan permukaan, serta panjang dan lebar modul baterai sesuai standar Kanban.'},
{c:'hard',tg:'Sistem Digital',i:ICO.mes,t:'Sistem MES (Real-Time)',d:'Pengisian dan pelaporan status inspeksi, kelayakan proses, umpan balik perbaikan, serta sinkronisasi downtime dan output produksi secara real-time.'},
{c:'hard',tg:'Alat Ukur Presisi',i:ICO.gauge,t:'Micrometer & Taper Gauge',d:'Pengukuran presisi dimensi komponen, ketebalan, celah, dan toleransi produk selama inspeksi berkala maupun pemeriksaan akhir.'},
{c:'hard',tg:'Keselamatan & Torsi',i:ICO.bolt,t:'Torque Wrench & ESD Tester',d:'Pengujian kekencangan torsi pengikat mekanis serta verifikasi pengendalian muatan elektrostatik pada area lini produksi baterai.'},
{c:'hard',tg:'Parameter Baterai',i:ICO.thermo,t:'Hydrometer & Thermometer',d:'Pemeriksaan berat jenis serta pemantauan suhu proses guna memastikan kondisi produk dan peralatan sesuai spesifikasi standar.'},
{c:'hard',tg:'Pemeliharaan',i:ICO.tool,t:'Perawatan Mesin & Perkakas',d:'Pemeriksaan rutin dan perawatan dasar mesin pengujian serta perkakas kerja agar tetap normal dan bebas anomali proses.'},
{c:'apps',tg:'Office Suite',i:ICO.apps,t:'Microsoft Office (Word, Excel, PowerPoint)',d:'Pengolahan data laporan inspeksi harian, tabel traceability, dokumen trouble report, dan presentasi evaluasi kualitas.'},
{c:'apps',tg:'Desain Visual',i:ICO.apps,t:'Canva & PicsArt',d:'Perancangan konten visual, dokumentasi panduan kerja yang komunikatif, penyuntingan gambar, serta materi presentasi grafis.'},
{c:'apps',tg:'Teknologi & AI',i:ICO.ai,t:'Operasional & Integrasi AI',d:'Pemanfaatan kecerdasan buatan (AI) untuk efisiensi operasional kerja, penyusunan dan perangkuman laporan mutu, otomatisasi administrasi dokumentasi, serta pembuatan materi visual dan presentasi secara cepat dan akurat.'},
{c:'soft',tg:'Interpersonal',i:ICO.soft,t:'Komunikasi, Tim & Mandiri',d:'Komunikasi efektif lintas tim produksi, setter, dan maintenance. Mampu bekerja sama secara kolaboratif maupun mandiri dengan tanggung jawab penuh.'},
{c:'soft',tg:'Analitis',i:ICO.soft,t:'Analisis & Pemecahan Masalah',d:'Berorientasi pada ketelitian tinggi dalam mendeteksi anomali, menelusuri akar masalah (root cause), serta mendukung tindakan korektif cepat.'},
{c:'soft',tg:'Profesionalisme',i:ICO.soft,t:'Manajemen Waktu & Adaptabilitas',d:'Disiplin mengatur prioritas kerja pada ritme produksi skala besar, mudah beradaptasi, komunikatif saat presentasi, dan beretos kerja profesional.'},
{c:'personal',tg:'Bahasa',i:ICO.globe,t:'Bahasa Indonesia & Inggris',d:'Bahasa Indonesia (Aktif — komunikasi lisan & tulisan profesional) dan Bahasa Inggris (Pasif / Dasar untuk membaca istilah teknis & SOP).'},
{c:'personal',tg:'Hobi & Aktivitas',i:ICO.compass,t:'Touring, Membaca, Sepakbola & Berenang',d:'Menjaga kebugaran fisik, fokus, serta wawasan melalui aktivitas luar ruang, olahraga tim, dan kebiasaan membaca.'}
];
const CERTS=[
{id:'ujikom-tkro-2022',tp:'ujikom',cat:'Kompetensi Teknis',bdg:'Kompeten',yr:'2022',per:'18 April 2022',
t:'Sertifikat Uji Kompetensi — Teknik Kendaraan Ringan Otomotif',iss:'SMKS Plus Laboratorium Indonesia & PT Prabu Pura Motor',ref:'01/S.KOM/TKRO/SMK/PLI/IV/2022',
rec:'Ahmad Yazidul Jihad',ext:'NISN: 0042934569',loc:'Kabupaten Karawang, 18 April 2022',
sum:'Dinyatakan Kompeten dalam uji kompetensi keahlian Teknik Kendaraan Ringan Otomotif pada ruang lingkup pemeliharaan sistem konvensional, servis sasis, kelistrikan, dan sistem AC.',
det:['Pemeliharaan Sistem Konvensional (Conventional System Maintenance)','Pemeliharaan / Servis Sasis (Chassis Maintenance / Service)','Pemeliharaan Sistem Kelistrikan (Electrical System Maintenance)','Pemeliharaan Sistem AC (Air Conditioning System Maintenance)'],
sig:[['Ir. Asnun Zainudin, M.Si., M.M.Pd','Kepala Sekolah — SMKS Plus Laboratorium Indonesia'],['Agus Rahman','After Sales Manager — PT Prabu Pura Motor']]},
{id:'pkl-yogama-2021',tp:'pkl',cat:'Praktik Industri',bdg:'3 Bulan',yr:'2021',per:'23 Agustus – 19 November 2021',
t:'Surat Keterangan Praktek Kerja Lapangan (PKL)',iss:'PT. Yogama Part Manufacturing',ref:'PKL-006/HRD/XI/2021',
rec:'Ahmad Yazidul Jihad',ext:'SMK Plus Laboratorium Indonesia',loc:'Cikarang, 19 November 2021',
sum:'Menyelesaikan Praktek Kerja Lapangan selama 3 bulan dengan sikap yang baik, menjalankan arahan sesuai prosedur perusahaan, serta disiplin mematuhi peraturan kerja.',
det:['Periode pelaksanaan: 23 Agustus 2021 s.d. 19 November 2021 (3 bulan)','Evaluasi kerja: Bersikap baik, patuh prosedur operasional, dan disiplin sesuai Peraturan Perusahaan','Alamat perusahaan: Kampung Kali Ulu No. 101, Jl. Gatot Subroto, Cikarang Utara, Bekasi'],
sig:[['Nur Abadi','Factory Manager — PT. Yogama Part Manufacturing']]},
{id:'piagam-hockey-2017',tp:'piagam',cat:'Prestasi Olahraga',bdg:'Juara III U-15',yr:'2017',per:'18–19 Februari 2017',
t:'Piagam Penghargaan — Juara III U-15 Festival Hockey Outdoor',iss:'PengProv FHI Jawa Barat',ref:'Piala Gubernur Jawa Barat 2017',
rec:'Ahmad Yazidul Jihad',ext:'Peran: Atlet · Kategori U-15',loc:'Bandung, 19 Februari 2017',
sum:'Meraih gelar Juara III kategori U-15 sebagai atlet pada Festival Hockey Outdoor Piala Gubernur Jawa Barat bertema "Generasi Muda Berprestasi melalui Olahraga Hockey".',
det:['Penyelenggara: PengProv Federasi Hockey Indonesia (FHI) Jawa Barat','Tema kegiatan: "Generasi Muda Berprestasi melalui Olahraga Hockey"','Lokasi pertandingan: Lapangan Hockey Si Jalak Harupat, Jalan Cipatik, Soreang, Kabupaten Bandung'],
sig:[['Dra. Erwin Kustyawati N., M.Pd.','Ketua Umum — PengProv FHI Jawa Barat'],['Ketua Pelaksana','Festival Hockey Outdoor — Piala Gubernur Jawa Barat 2017']]}
];
const CST={
ujikom:{ib:'bg-sky-50 dark:bg-sky-950/60 border-sky-200/80 dark:border-sky-800/70 text-sky-700 dark:text-sky-400',bb:'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200/80 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-300',ic:sv('<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>')},
pkl:{ib:'bg-slate-100 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300',bb:'bg-slate-100 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300',ic:sv('<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>')},
piagam:{ib:'bg-amber-50 dark:bg-amber-950/50 border-amber-200/80 dark:border-amber-800/70 text-amber-700 dark:text-amber-400',bb:'bg-amber-50 dark:bg-amber-950/50 border-amber-200/80 dark:border-amber-800/70 text-amber-800 dark:text-amber-300',ic:sv('<path stroke-linecap="round" stroke-linejoin="round" d="M8 21h8m-4-4v4m-5-16h10v4a5 5 0 01-10 0V5zm-3 1h3v3a3 3 0 01-3-3zm16 0h-3v3a3 3 0 003-3z"/>')}
};
const CV={
name:'AHMAD YAZIDUL JIHAD',head:'Quality Control | In-Process Quality Control (IPQC) | Final Inspection',
contact:'0858-8538-0809  |  yazidulahmad01@gmail.com  |  www.linkedin.com/in/ahmad-yazidul-jihad  |  Karawang, Jawa Barat, Indonesia',
sum:'Profesional manufaktur dengan 4 tahun pengalaman solid di sektor produksi skala besar, khususnya di bidang Quality Control, IPQC, dan Final Inspection pada industri baterai dan komponen otomotif. Terampil dalam mengoperasikan instrumen ukur presisi (CMM tingkat dasar, Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, dan ESD Tester), serta terbiasa mengelola pelaporan kualitas secara real-time melalui sistem MES (Manufacturing Execution System). Berorientasi pada ketelitian, kepatuhan standar Kanban, dan pencegahan cacat produk untuk menjaga keandalan lini produksi.',
edu:{sch:'SMK Plus Laboratorium Indonesia',maj:'Teknik Kendaraan Ringan Otomotif',per:'Juli 2019 - Juni 2022',scr:'Nilai Rata-rata: 83,48'},
tbl:[
['Hard Skills','Pengoperasian CMM (Coordinate Measuring Machine) Tingkat Dasar, Pengisian & Pelaporan Sistem MES, Penggunaan Alat Ukur ESD Tester, Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, Perawatan Mesin & Perkakas.'],
['Aplikasi & Perangkat','Microsoft Word, Microsoft Excel, Microsoft PowerPoint, Canva, PicsArt, serta Operasional & Integrasi AI.'],
['Soft Skills','Komunikasi Efektif, Analisis & Pemecahan Masalah, Ketelitian Tinggi, Manajemen Waktu, Kerja Sama Tim & Mandiri, Adaptabilitas, Presentasi, Etos Kerja Profesional.'],
['Bahasa & Hobi','Bahasa Indonesia (Aktif), Bahasa Inggris (Pasif/Dasar) | Hobi: Touring, Membaca, Sepakbola, Berenang.']
]};
const tgModal=(id,on)=>{
const m=$(id);if(!m)return;
m.classList.toggle('hidden',!on);m.classList.toggle('flex',on);
m.style.display=on?'flex':'none';
if(on){m.scrollTop=0;const b=m.querySelector('.modal-box');if(b)b.scrollTop=0}
document.documentElement.style.overflow='';
document.body.style.overflow=on?'hidden':'';
};
const setTab=(bs,act,cls)=>bs.forEach(b=>b.className=`${cls} ${b===act?'tab-on':'tab-off'}`);
function renderExp(f='all'){
const el=$('experienceList');if(!el)return;
const list=f==='all'?EXP:EXP.filter(x=>x.sec===f);
el.innerHTML=list.map(e=>`<article role="button" tabindex="0" data-exp-id="${esc(e.id)}" class="clean-card group rounded-2xl p-5 sm:p-7 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"><div class="flex flex-col md:flex-row md:items-start justify-between gap-4"><div class="space-y-2.5 flex-1"><div class="flex flex-wrap items-center gap-2 text-xs"><span class="px-2.5 py-0.5 rounded-md font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700">${esc(e.lbl)}</span>${e.act?'<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70"><span class="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"></span><span>Aktif</span></span>':''}<span class="font-mono text-slate-500 dark:text-slate-400">${esc(e.period)}</span></div><div><h3 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">${esc(e.co)}</h3><p class="text-sm font-semibold text-sky-700 dark:text-sky-400 mt-0.5">${esc(e.role)}</p></div><p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">${esc(e.sum)}</p><div class="flex flex-wrap gap-2 pt-1">${e.tags.map(t=>`<span class="pill">${esc(t)}</span>`).join('')}</div></div><div class="shrink-0 flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800"><span class="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 group-hover:translate-x-0.5 transition-transform"><span>Lihat rincian</span><span>→</span></span></div></div></article>`).join('');
}
function openExp(id){
const e=EXP.find(x=>x.id===id),el=$('modalContent');if(!e||!el)return;
el.innerHTML=`<div class="pr-8 space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4"><div class="flex flex-wrap items-center gap-2 text-xs"><span class="px-2.5 py-0.5 rounded-md font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700">${esc(e.lbl)}</span><span class="font-mono text-slate-500 dark:text-slate-400">${esc(e.period)}</span></div><h3 id="modalTitle" class="text-xl font-bold text-slate-900 dark:text-white leading-snug">${esc(e.co)}</h3><p class="text-sm font-semibold text-sky-700 dark:text-sky-400">${esc(e.role)}</p></div><div class="space-y-5">${e.grp.map(g=>`<div class="space-y-2.5"><h4 class="text-sm font-bold text-slate-900 dark:text-white">${esc(g.h)}</h4><ul class="space-y-2.5">${g.b.map(b=>`<li class="flex gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-sky-700 dark:bg-sky-400 shrink-0"></span><span>${esc(b)}</span></li>`).join('')}</ul></div>`).join('')}</div>`;
tgModal('experienceModal',true);
}
function renderSkills(c='all'){
const el=$('skillsGrid');if(!el)return;
el.innerHTML=(c==='all'?SKILLS:SKILLS.filter(x=>x.c===c)).map(s=>`<article class="clean-card rounded-2xl p-5 flex flex-col gap-3.5"><div class="flex items-start justify-between gap-3"><div class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">${s.i}</div><span class="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-[10px] font-semibold text-slate-600 dark:text-slate-300 shrink-0">${esc(s.tg)}</span></div><div class="space-y-1.5"><h3 class="text-[15px] font-bold text-slate-900 dark:text-white leading-snug">${esc(s.t)}</h3><p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">${esc(s.d)}</p></div></article>`).join('');
}
function renderCerts(){
const el=$('certificationsContainer');if(!el)return;
el.innerHTML=`<div class="grid grid-cols-1 md:grid-cols-3 gap-5">${CERTS.map(c=>{const s=CST[c.tp]||CST.pkl;return`<article role="button" tabindex="0" data-cert-id="${esc(c.id)}" class="clean-card group rounded-2xl p-5 sm:p-6 flex flex-col h-full gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"><div class="flex items-start justify-between gap-3"><div class="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${s.ib}">${s.ic}</div><div class="flex flex-col items-end gap-1 shrink-0"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] font-semibold ${s.bb}">${esc(c.bdg)}</span><span class="font-mono text-[11px] text-slate-500 dark:text-slate-400">${esc(c.yr)}</span></div></div><div class="flex flex-col flex-1 gap-2"><span class="text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">${esc(c.cat)}</span><h3 class="text-[15px] font-bold text-slate-900 dark:text-white leading-snug group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">${esc(c.t)}</h3><p class="text-xs font-medium text-slate-700 dark:text-slate-300">${esc(c.iss)}</p><p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">${esc(c.sum)}</p><p class="font-mono text-[11px] text-slate-400 dark:text-slate-500 break-all pt-1">${esc(c.ref)}</p></div><div class="pt-3.5 mt-auto border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-sky-700 dark:text-sky-400"><span>Lihat rincian dokumen</span><span class="group-hover:translate-x-0.5 transition-transform">→</span></div></article>`}).join('')}</div>`;
}
function openCert(id){
const c=CERTS.find(x=>x.id===id),el=$('certPreviewContent');if(!c||!el)return;
el.innerHTML=`<div class="pr-8 space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-4"><div class="flex flex-wrap items-center gap-2 text-xs"><span class="font-medium px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700">${esc(c.cat)}</span><span class="font-mono text-slate-500 dark:text-slate-400">${esc(c.per)}</span></div><h3 id="certPreviewTitle" class="text-xl font-bold text-slate-900 dark:text-white leading-snug pt-1">${esc(c.t)}</h3><p class="text-sm font-medium text-slate-600 dark:text-slate-300">${esc(c.iss)}</p></div><div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/60 p-5 sm:p-6 space-y-4"><div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800 text-xs"><div><div class="text-slate-500 dark:text-slate-400">Diberikan kepada</div><div class="text-sm font-bold text-slate-900 dark:text-white mt-0.5">${esc(c.rec)}</div><div class="text-[11px] text-slate-500 dark:text-slate-400">${esc(c.ext)}</div></div><div class="sm:text-right"><div class="inline-flex items-center px-2.5 py-1 rounded-md bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-800/70 text-[11px] font-semibold text-sky-800 dark:text-sky-300">${esc(c.bdg)}</div><div class="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">Ref: ${esc(c.ref)}</div></div></div><p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${esc(c.sum)}</p><ul class="space-y-2 pt-1">${c.det.map(l=>`<li class="flex gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-sky-700 dark:bg-sky-400 shrink-0"></span><span>${esc(l)}</span></li>`).join('')}</ul><div class="pt-4 mt-2 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">${c.sig.map(s=>`<div><div class="font-semibold text-slate-900 dark:text-white">${esc(s[0])}</div><div class="text-slate-500 dark:text-slate-400 mt-0.5">${esc(s[1])}</div></div>`).join('')}</div><div class="text-[11px] font-mono text-slate-400 dark:text-slate-500 pt-1">Diterbitkan di ${esc(c.loc)}</div></div>`;
tgModal('certPreviewModal',true);
}
function downloadCV(){
if(!window.jspdf?.jsPDF)return toast('Pustaka PDF belum siap. Coba lagi atau tekan Ctrl+P.',true);
try{
const doc=new window.jspdf.jsPDF({orientation:'portrait',unit:'pt',format:'a4'});
const pw=doc.internal.pageSize.getWidth(),ph=doc.internal.pageSize.getHeight(),mx=42,cw=pw-mx*2;let y=46;
const brk=h=>{if(y+h>ph-46){doc.addPage();y=46}};
const hdr=t=>{brk(28);doc.setFont('helvetica','bold').setFontSize(10.5).setTextColor(3,105,161).text(t,mx,y);y+=5;doc.setDrawColor(203,213,225);doc.setLineWidth(0.8);doc.line(mx,y,pw-mx,y);y+=14};
const blt=(l,t)=>{doc.setFontSize(9);const ls=doc.splitTextToSize(pTxt(l?`${l}: ${t}`:t),cw-14);brk(ls.length*12.2+4);doc.setTextColor(3,105,161).text('•',mx+2,y);doc.setFont('helvetica','normal').setTextColor(51,65,85).text(ls,mx+12,y);y+=ls.length*12.2+3.5};
doc.setFont('helvetica','bold').setFontSize(18).setTextColor(15,23,42).text(CV.name,mx,y);y+=16;
doc.setFontSize(9.5).setTextColor(3,105,161).text(CV.head,mx,y);y+=14;
doc.setFont('helvetica','normal').setFontSize(8.5).setTextColor(71,85,105);const cl=doc.splitTextToSize(CV.contact,cw);doc.text(cl,mx,y);y+=cl.length*11+8;
doc.setDrawColor(15,23,42);doc.setLineWidth(1.2);doc.line(mx,y,pw-mx,y);y+=16;
doc.setFontSize(9.2).setTextColor(51,65,85);const sl=doc.splitTextToSize(CV.sum,cw);doc.text(sl,mx,y);y+=sl.length*13+10;
hdr('PENGALAMAN KERJA');
EXP.forEach(e=>{brk(42);doc.setFont('helvetica','bold').setFontSize(10).setTextColor(15,23,42).text(pTxt(e.co),mx,y);doc.setFont('helvetica','normal').setFontSize(8.8).setTextColor(71,85,105).text(pTxt(e.period),pw-mx,y,{align:'right'});y+=13;doc.setFont('helvetica','bolditalic').setFontSize(9).setTextColor(3,105,161).text(pTxt(e.role),mx,y);y+=13;e.grp.forEach(g=>{if(e.grp.length>1){brk(18);doc.setFont('helvetica','bold').setFontSize(9).setTextColor(30,41,59).text(pTxt(g.h),mx,y);y+=12}g.b.forEach(it=>{const k=it.indexOf(':');k>0&&k<48?blt(it.slice(0,k),it.slice(k+1).trim()):blt('',it)})});y+=8});
hdr('PENDIDIKAN');brk(36);
doc.setFont('helvetica','bold').setFontSize(10).setTextColor(15,23,42).text(`${CV.edu.sch} - ${CV.edu.maj}`,mx,y);
doc.setFont('helvetica','normal').setFontSize(8.8).setTextColor(71,85,105).text(CV.edu.per,pw-mx,y,{align:'right'});y+=13;doc.text(CV.edu.scr,mx,y);y+=20;
hdr('KEAHLIAN & HOBI');
CV.tbl.forEach(([l,v])=>{doc.setFont('helvetica','normal').setFontSize(8.8);const ls=doc.splitTextToSize(v,cw-142),rh=Math.max(24,ls.length*12+12);brk(rh+4);doc.setFillColor(248,250,252);doc.setDrawColor(226,232,240);doc.rect(mx,y,128,rh,'FD');doc.rect(mx+128,y,cw-128,rh,'D');doc.setFont('helvetica','bold').setTextColor(15,23,42).text(l,mx+8,y+15);doc.setFont('helvetica','normal').setTextColor(51,65,85).text(ls,mx+136,y+15);y+=rh});
y+=14;hdr('SERTIFIKASI, PKL & PENGHARGAAN');
CERTS.forEach(c=>blt(`${c.t} (${c.yr})`,`${c.iss} - ${c.ref}. ${c.sum}`));
const tot=doc.internal.getNumberOfPages();
for(let i=1;i<=tot;i++){doc.setPage(i).setFont('helvetica','normal').setFontSize(8).setTextColor(148,163,184);doc.text('CV - Ahmad Yazidul Jihad',mx,ph-22);doc.text(`Page ${i} of ${tot}`,pw-mx,ph-22,{align:'right'})}
doc.save('CV-Ahmad-Yazidul-Jihad.pdf');toast('CV berhasil diunduh (CV-Ahmad-Yazidul-Jihad.pdf).');
}catch{toast('Terjadi kendala saat membuat PDF. Coba Ctrl+P.',true)}
}
function init(){
$('themeToggleBtn')?.addEventListener('click',()=>{const d=document.documentElement.classList.toggle('dark');try{localStorage.setItem('ayj-theme',d?'dark':'light')}catch{}});
['downloadCvBtn','downloadCvBtnMobile','downloadCvFooterBtn'].forEach(id=>$(id)?.addEventListener('click',downloadCV));
const mb=$('mobileMenuBtn'),mm=$('mobileMenu'),setM=o=>{if(!mm)return;mm.classList.toggle('hidden',!o);mb?.setAttribute('aria-expanded',String(o));$('menuIconOpen')?.classList.toggle('hidden',o);$('menuIconClose')?.classList.toggle('hidden',!o)};
mb?.addEventListener('click',()=>setM(mm.classList.contains('hidden')));
document.querySelectorAll('.mobile-nav-link').forEach(a=>a.addEventListener('click',()=>setM(false)));
const eb=document.querySelectorAll('.exp-filter-btn'),sb=document.querySelectorAll('.skill-tab-btn');
eb.forEach(b=>b.addEventListener('click',()=>{setTab(eb,b,'exp-filter-btn');renderExp(b.dataset.filter||'all')}));
sb.forEach(b=>b.addEventListener('click',()=>{setTab(sb,b,'skill-tab-btn');renderSkills(b.dataset.skillcat||'all')}));
const bind=(id,at,fn)=>{const e=$(id);if(!e)return;e.addEventListener('click',v=>{const k=v.target?.closest?.(`[${at}]`);if(k)fn(k.getAttribute(at))});e.addEventListener('keydown',v=>{if(v.key!=='Enter'&&v.key!==' ')return;const k=v.target?.closest?.(`[${at}]`);if(k){v.preventDefault();fn(k.getAttribute(at))}})};
bind('experienceList','data-exp-id',openExp);bind('certificationsContainer','data-cert-id',openCert);
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyVal(b.dataset.copy,b.dataset.copyLabel||'Teks',b)));
const msg=()=>{const n=($('senderName')?.value||'').trim(),co=($('senderCompany')?.value||'').trim(),tp=($('contactTopic')?.value||'').trim(),ms=($('senderMessage')?.value||'').trim();if(!n||!ms){toast('Mohon lengkapi Nama dan Pesan terlebih dahulu.',true);return null}return{tp,body:`Halo Ahmad Yazidul Jihad,\n\nNama: ${n}${co?`\nPerusahaan/Instansi: ${co}`:''}\nPerihal: ${tp}\n\n${ms}`}};
$('contactForm')?.addEventListener('submit',e=>{e.preventDefault();const p=msg();if(!p)return;window.open(`https://wa.me/6285885380809?text=${encodeURIComponent(p.body)}`,'_blank','noopener,noreferrer');toast('Membuka WhatsApp dengan pesan Anda...')});
$('sendEmailBtn')?.addEventListener('click',()=>{const p=msg();if(!p)return;location.href=`mailto:yazidulahmad01@gmail.com?subject=${encodeURIComponent(p.tp)}&body=${encodeURIComponent(p.body)}`;toast('Membuka aplikasi email Anda...')});
['closeModalBtn','closeCertPreviewBtn'].forEach((id,i)=>$(id)?.addEventListener('click',()=>tgModal(i?'certPreviewModal':'experienceModal',false)));
['experienceModal','certPreviewModal'].forEach(id=>$(id)?.addEventListener('click',e=>{if(e.target.id===id)tgModal(id,false)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){tgModal('experienceModal',false);tgModal('certPreviewModal',false)}});
if($('currentYear'))$('currentYear').textContent=String(new Date().getFullYear());
const bar=$('scrollProgressBar');if(bar){const up=()=>{const h=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=`${h>0?Math.min(100,Math.max(0,(scrollY/h)*100)):0}%`};addEventListener('scroll',up,{passive:true});up()}
}
[()=>renderExp('all'),()=>renderSkills('all'),renderCerts,init].forEach(fn=>{try{fn()}catch{}});