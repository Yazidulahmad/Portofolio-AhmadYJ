```javascript
const $ = id => document.getElementById(id);

const escapeHtml = val => String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const toPdfText = val => String(val ?? '').replace(/[–—]/g, '-');

function showToast(message, type = 'success') {
    const container = $('toastContainer');
    if (!container) return;
    const tone = type === 'error'
        ? 'bg-rose-600 text-white border-rose-500'
        : 'bg-slate-900 dark:bg-sky-600 text-white border-slate-700 dark:border-sky-500';
    const el = document.createElement('div');
    el.className = `toast-enter pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-xs font-medium ${tone}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-white/90 shrink-0"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(8px)';
        el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        setTimeout(() => el.remove(), 260);
    }, 2800);
}

function copyText(value, label) {
    let copied = false;
    try {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
    } catch {}
    if (copied) return showToast(`${label} berhasil disalin!`);
    if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(value)
            .then(() => showToast(`${label} berhasil disalin!`))
            .catch(() => showToast(`Silakan salin manual: ${value}`, 'error'));
    } else {
        showToast(`Silakan salin manual: ${value}`, 'error');
    }
}

const EXPERIENCES = [
    {
        id: 'byd-2026',
        company: 'PT BYD AUTO INDONESIA - Division 2 YNB Battery',
        role: 'In-Process Quality Control (IPQC)',
        period: 'April 2026 – Sekarang',
        sector: 'ev',
        sectorLabel: 'EV Battery',
        current: true,
        summary: 'Bertanggung jawab pada inspeksi pasca-perakitan modul baterai kendaraan listrik, verifikasi hasil pengelasan konektor & nikel, pelaporan real-time via sistem MES, serta final inspection berbasis CMM sesuai standar Kanban.',
        groups: [
            {
                heading: '1. Inspeksi Pasca-Perakitan Modul (Post-Assembly Module Inspection)',
                bullets: [
                    'Inspeksi Pengelasan Konektor & Nikel: Melakukan pemeriksaan visual dan verifikasi standar kualitas pada hasil pengelasan lembaran konektor serta nikel guna mendeteksi potensi cacat seperti virtual welding (bocor), burr, penyimpangan posisi, lubang, retak, deformasi, maupun ketidaksesuaian pengelasan lainnya.',
                    'Konfirmasi Pengujian Pengelasan NG: Memastikan mesin dan peralatan pengujian beroperasi secara normal untuk mendeteksi anomali proses serta mengidentifikasi sambungan solder berstatus OK atau NG. Melakukan peninjauan manual dan konfirmasi bersama mesin guna memastikan kualitas efek solder sesuai dengan standar Kanban.',
                    'Verifikasi Perbaikan Pengelasan: Melaksanakan inspeksi kualitas ulang pasca-perbaikan oleh tim produksi untuk memvalidasi kelayakan produk sebelum diteruskan ke tahap berikutnya atau ditahan apabila belum memenuhi standar Kanban.',
                    'Pelaporan & Umpan Balik Real-Time: Menginput hasil inspeksi, status kelayakan proses, serta umpan balik perbaikan secara real-time ke dalam sistem MES dan aplikasi internal perusahaan. Mencatat hasil akhir pekerjaan guna menyelaraskan data downtime dengan output produksi sebagai dasar analisis akar masalah (root cause analysis).'
                ]
            },
            {
                heading: '2. Final Inspection (Inspeksi Akhir)',
                bullets: [
                    'Pengukuran Presisi Berbasis CMM: Melaksanakan pengukuran dan verifikasi dimensi modul jadi menggunakan alat ukur presisi CMM (Coordinate Measuring Machine) untuk memastikan setiap lubang, diameter, kerataan dasar permukaan, serta dimensi panjang dan lebar memenuhi standar Kanban sehingga bebas dari kendala pada proses perakitan berikutnya.',
                    'Dokumentasi & Rilis Produk: Mendokumentasikan serta mengarsipkan hasil pemeriksaan kualitas untuk disertakan bersama modul siap pasang menuju proses selanjutnya.'
                ]
            }
        ],
        tags: ['EV Battery', 'IPQC', 'CMM', 'MES Real-Time', 'Standar Kanban']
    },
    {
        id: 'kaisar-2025',
        company: 'PT Cahayaputra Asa Keramik (Kaisar)',
        role: 'Quality Sortir',
        period: 'Oktober 2025 – Januari 2026',
        sector: 'ceramic',
        sectorLabel: 'Keramik',
        current: false,
        summary: 'Melaksanakan klasifikasi mutu tile (KW1, KW2, Reject) serta penyortiran ulang dan repacking produk jadi guna mencegah pencampuran tipe maupun grade dalam satu kemasan atau nomor lot.',
        groups: [
            {
                heading: 'Tanggung Jawab Utama',
                bullets: [
                    'Penentuan Grade Kualitas: Mengklasifikasikan kualitas tile berdasarkan jenis cacat mengacu pada standarisasi produk untuk dipisahkan ke dalam kategori Grade KW1, KW2, maupun Reject.',
                    'Sortir & Repacking: Melakukan pemilihan ulang produk jadi yang terindikasi mengalami pencampuran tipe, model, ukuran, atau grade (KW1, KW2, atau Reject) dalam satu kemasan maupun satu nomor lot.'
                ]
            }
        ],
        tags: ['Grading KW1/KW2/Reject', 'Sortir Produk', 'Repacking Lot']
    },
    {
        id: 'hyuntech-2025',
        company: 'PT Hyun Tech Perkasa',
        role: 'Patrol Line Quality Control & Outgoing Quality Control',
        period: 'Mei 2025 – Oktober 2025',
        sector: 'molding',
        sectorLabel: 'Injection Molding',
        current: false,
        summary: 'Mengawasi pemeriksaan awal mesin (first-piece check), menyusun trouble report bagi tim Molding Maintenance, dan menjalankan verifikasi akhir quality gate sebelum pengiriman kepada pelanggan.',
        groups: [
            {
                heading: 'Tanggung Jawab Utama',
                bullets: [
                    'Pengawasan Awal Produksi: Melakukan pemeriksaan awal operasional mesin (first-piece check) untuk memastikan kesesuaian produk, material, dan parameter setting mesin terhadap master sample serta flowchart produksi.',
                    'Pelaporan Masalah (Trouble Report): Menyusun laporan kendala produksi akibat machine error maupun human error untuk diserahkan kepada tim Molding Maintenance guna penanganan perbaikan molding injection.',
                    'Tindak Lanjut & Quality Gate: Berkolaborasi dengan tim setter dalam memperbaiki produk tidak sesuai standar, serta melakukan verifikasi akhir terhadap flowchart, master sample, dan surat jalan sebelum pengiriman ke pelanggan guna mencegah klaim.'
                ]
            }
        ],
        tags: ['First-Piece Check', 'Trouble Report', 'Quality Gate', 'Master Sample']
    },
    {
        id: 'gsbattery-2023',
        company: 'PT GS Battery Indonesia',
        role: 'Quality Control, In-Process Inspection & Final Inspection',
        period: 'Mei 2023 – Februari 2025',
        sector: 'ev',
        sectorLabel: 'Baterai Otomotif',
        current: false,
        summary: 'Menjalankan inspeksi berkala setelah proses loading, unloading, dan finishing menggunakan alat ukur presisi, menetapkan status part NG, serta menjaga ketertelusuran (traceability) produk baterai.',
        groups: [
            {
                heading: 'Tanggung Jawab Utama',
                bullets: [
                    'Inspeksi Berkala & Deteksi Cacat: Memeriksa produk baterai setelah proses loading, unloading, dan finishing menggunakan alat ukur presisi guna mengidentifikasi serta mencegah part non-conforming (NG).',
                    'Penilaian Status & Pencegahan Klaim: Menetapkan status produk yang terindikasi cacat untuk memudahkan penanganan lebih lanjut serta meminimalkan risiko kesalahan pemesanan (miss order) dan keluhan pelanggan.',
                    'Pendataan & Ketertelusuran: Menyusun laporan hasil inspeksi untuk mendukung penelusuran masalah produksi (traceability) apabila ditemukan ketidaksesuaian di kemudian hari.'
                ]
            }
        ],
        tags: ['Baterai Otomotif', 'Deteksi NG', 'Traceability', 'Final Inspection']
    }
];

const ICONS = {
    cmm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M4 20h16M7 20V8a1 1 0 011-1h8a1 1 0 011 1v12M12 7V4m-2 8h4m-2-2v4"/></svg>',
    mes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><rect x="3" y="4" width="18" height="12" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 20h8m-4-4v4m-5-9l2-2 2 2 3-3"/></svg>',
    tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>',
    gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 12l4-4M8 16h8"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
    thermo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"/></svg>',
    apps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15zM5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6L5 16z"/></svg>',
    soft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/></svg>'
};

const SKILLS = [
    { cat: 'hard', tag: 'Alat Ukur Presisi', icon: ICONS.cmm, title: 'CMM (Tingkat Dasar)', desc: 'Pengoperasian Coordinate Measuring Machine untuk memverifikasi lubang, diameter, kerataan permukaan, serta panjang dan lebar modul baterai sesuai standar Kanban.' },
    { cat: 'hard', tag: 'Sistem Digital', icon: ICONS.mes, title: 'Sistem MES (Real-Time)', desc: 'Pengisian dan pelaporan status inspeksi, kelayakan proses, umpan balik perbaikan, serta sinkronisasi downtime dan output produksi secara real-time.' },
    { cat: 'hard', tag: 'Alat Ukur Presisi', icon: ICONS.gauge, title: 'Micrometer & Taper Gauge', desc: 'Pengukuran presisi dimensi komponen, ketebalan, celah, dan toleransi produk selama inspeksi berkala maupun pemeriksaan akhir.' },
    { cat: 'hard', tag: 'Keselamatan & Torsi', icon: ICONS.bolt, title: 'Torque Wrench & ESD Tester', desc: 'Pengujian kekencangan torsi pengikat mekanis serta verifikasi pengendalian muatan elektrostatik pada area lini produksi baterai.' },
    { cat: 'hard', tag: 'Parameter Baterai', icon: ICONS.thermo, title: 'Hydrometer & Thermometer', desc: 'Pemeriksaan berat jenis serta pemantauan suhu proses guna memastikan kondisi produk dan peralatan sesuai spesifikasi standar.' },
    { cat: 'hard', tag: 'Pemeliharaan', icon: ICONS.tool, title: 'Perawatan Mesin & Perkakas', desc: 'Pemeriksaan rutin dan perawatan dasar mesin pengujian serta perkakas kerja agar tetap normal dan bebas anomali proses.' },
    { cat: 'apps', tag: 'Office Suite', icon: ICONS.apps, title: 'Microsoft Office (Word, Excel, PowerPoint)', desc: 'Pengolahan data laporan inspeksi harian, tabel traceability, dokumen trouble report, dan presentasi evaluasi kualitas.' },
    { cat: 'apps', tag: 'Desain Visual', icon: ICONS.apps, title: 'Canva & PicsArt', desc: 'Perancangan konten visual, dokumentasi panduan kerja yang komunikatif, penyuntingan gambar, serta materi presentasi grafis.' },
    { cat: 'apps', tag: 'Teknologi & AI', icon: ICONS.ai, title: 'Operasional & Integrasi AI', desc: 'Pemanfaatan kecerdasan buatan (AI) untuk efisiensi operasional kerja, penyusunan dan perangkuman laporan mutu, otomatisasi administrasi dokumentasi, serta pembuatan materi visual dan presentasi secara cepat dan akurat.' },
    { cat: 'soft', tag: 'Interpersonal', icon: ICONS.soft, title: 'Komunikasi, Tim & Mandiri', desc: 'Komunikasi efektif lintas tim produksi, setter, dan maintenance. Mampu bekerja sama secara kolaboratif maupun mandiri dengan tanggung jawab penuh.' },
    { cat: 'soft', tag: 'Analitis', icon: ICONS.soft, title: 'Analisis & Pemecahan Masalah', desc: 'Berorientasi pada ketelitian tinggi dalam mendeteksi anomali, menelusuri akar masalah (root cause), serta mendukung tindakan korektif cepat.' },
    { cat: 'soft', tag: 'Profesionalisme', icon: ICONS.soft, title: 'Manajemen Waktu & Adaptabilitas', desc: 'Disiplin mengatur prioritas kerja pada ritme produksi skala besar, mudah beradaptasi, komunikatif saat presentasi, dan beretos kerja profesional.' },
    { cat: 'personal', tag: 'Bahasa', icon: ICONS.globe, title: 'Bahasa Indonesia & Inggris', desc: 'Bahasa Indonesia (Aktif — komunikasi lisan & tulisan profesional) dan Bahasa Inggris (Pasif / Dasar untuk membaca istilah teknis & SOP).' },
    { cat: 'personal', tag: 'Hobi & Aktivitas', icon: ICONS.compass, title: 'Touring, Membaca, Sepakbola & Berenang', desc: 'Menjaga kebugaran fisik, fokus, serta wawasan melalui aktivitas luar ruang, olahraga tim, dan kebiasaan membaca.' }
];

const CERTIFICATIONS = [
    {
        id: 'ujikom-tkro-2022',
        docType: 'ujikom',
        category: 'Kompetensi Teknis',
        badge: 'Kompeten',
        year: '2022',
        period: '18 April 2022',
        title: 'Sertifikat Uji Kompetensi — Teknik Kendaraan Ringan Otomotif',
        issuer: 'SMKS Plus Laboratorium Indonesia & PT Prabu Pura Motor',
        credentialId: '01/S.KOM/TKRO/SMK/PLI/IV/2022',
        recipient: 'Ahmad Yazidul Jihad',
        metaExtra: 'NISN: 0042934569',
        location: 'Kabupaten Karawang, 18 April 2022',
        summary: 'Dinyatakan Kompeten dalam uji kompetensi keahlian Teknik Kendaraan Ringan Otomotif pada ruang lingkup pemeliharaan sistem konvensional, servis sasis, kelistrikan, dan sistem AC.',
        details: [
            'Pemeliharaan Sistem Konvensional (Conventional System Maintenance)',
            'Pemeliharaan / Servis Sasis (Chassis Maintenance / Service)',
            'Pemeliharaan Sistem Kelistrikan (Electrical System Maintenance)',
            'Pemeliharaan Sistem AC (Air Conditioning System Maintenance)'
        ],
        signatories: [
            { name: 'Ir. Asnun Zainudin, M.Si., M.M.Pd', role: 'Kepala Sekolah — SMKS Plus Laboratorium Indonesia' },
            { name: 'Agus Rahman', role: 'After Sales Manager — PT Prabu Pura Motor' }
        ]
    },
    {
        id: 'pkl-yogama-2021',
        docType: 'pkl',
        category: 'Praktik Industri',
        badge: '3 Bulan',
        year: '2021',
        period: '23 Agustus – 19 November 2021',
        title: 'Surat Keterangan Praktek Kerja Lapangan (PKL)',
        issuer: 'PT. Yogama Part Manufacturing',
        credentialId: 'PKL-006/HRD/XI/2021',
        recipient: 'Ahmad Yazidul Jihad',
        metaExtra: 'SMK Plus Laboratorium Indonesia',
        location: 'Cikarang, 19 November 2021',
        summary: 'Menyelesaikan Praktek Kerja Lapangan selama 3 bulan dengan sikap yang baik, menjalankan arahan sesuai prosedur perusahaan, serta disiplin mematuhi peraturan kerja.',
        details: [
            'Periode pelaksanaan: 23 Agustus 2021 s.d. 19 November 2021 (3 bulan)',
            'Evaluasi kerja: Bersikap baik, patuh prosedur operasional, dan disiplin sesuai Peraturan Perusahaan',
            'Alamat perusahaan: Kampung Kali Ulu No. 101, Jl. Gatot Subroto, Cikarang Utara, Bekasi'
        ],
        signatories: [
            { name: 'Nur Abadi', role: 'Factory Manager — PT. Yogama Part Manufacturing' }
        ]
    },
    {
        id: 'piagam-hockey-2017',
        docType: 'piagam',
        category: 'Prestasi Olahraga',
        badge: 'Juara III U-15',
        year: '2017',
        period: '18–19 Februari 2017',
        title: 'Piagam Penghargaan — Juara III U-15 Festival Hockey Outdoor',
        issuer: 'PengProv FHI Jawa Barat',
        credentialId: 'Piala Gubernur Jawa Barat 2017',
        recipient: 'Ahmad Yazidul Jihad',
        metaExtra: 'Peran: Atlet · Kategori U-15',
        location: 'Bandung, 19 Februari 2017',
        summary: 'Meraih gelar Juara III kategori U-15 sebagai atlet pada Festival Hockey Outdoor Piala Gubernur Jawa Barat bertema "Generasi Muda Berprestasi melalui Olahraga Hockey".',
        details: [
            'Penyelenggara: PengProv Federasi Hockey Indonesia (FHI) Jawa Barat',
            'Tema kegiatan: "Generasi Muda Berprestasi melalui Olahraga Hockey"',
            'Lokasi pertandingan: Lapangan Hockey Si Jalak Harupat, Jalan Cipatik, Soreang, Kabupaten Bandung'
        ],
        signatories: [
            { name: 'Dra. Erwin Kustyawati N., M.Pd.', role: 'Ketua Umum — PengProv FHI Jawa Barat' },
            { name: 'Ketua Pelaksana', role: 'Festival Hockey Outdoor — Piala Gubernur Jawa Barat 2017' }
        ]
    }
];

const CERT_STYLES = {
    ujikom: {
        iconBox: 'bg-sky-50 dark:bg-sky-950/60 border-sky-200/80 dark:border-sky-800/70 text-sky-700 dark:text-sky-400',
        badgeBox: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200/80 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-300',
        icon: '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>'
    },
    pkl: {
        iconBox: 'bg-slate-100 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300',
        badgeBox: 'bg-slate-100 dark:bg-slate-800 bor===
const ICONS = {
    cmm: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M4 20h16M7 20V8a1 1 0 011-1h8a1 1 0 011 1v12M12 7V4m-2 8h4m-2-2v4"/></svg>`,
    mes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><rect x="3" y="4" width="18" height="12" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 20h8m-4-4v4m-5-9l2-2 2 2 3-3"/></svg>`,
    tool: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`,
    gauge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 12l4-4M8 16h8"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
    thermo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"/></svg>`,
    apps: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15zM5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6L5 16z"/></svg>`,
    soft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/></svg>`
};

const SKILLS = [
    // Alat & Teknis (Hard Skills)
    { cat: 'hard', tag: 'Alat Ukur Presisi', icon: ICONS.cmm, title: 'CMM (Tingkat Dasar)', desc: 'Pengoperasian Coordinate Measuring Machine untuk memverifikasi lubang, diameter, kerataan permukaan, serta panjang dan lebar modul baterai sesuai standar Kanban.' },
    { cat: 'hard', tag: 'Sistem Digital', icon: ICONS.mes, title: 'Sistem MES (Real-Time)', desc: 'Pengisian dan pelaporan status inspeksi, kelayakan proses, umpan balik perbaikan, serta sinkronisasi downtime dan output produksi secara real-time.' },
    { cat: 'hard', tag: 'Alat Ukur Presisi', icon: ICONS.gauge, title: 'Micrometer & Taper Gauge', desc: 'Pengukuran presisi dimensi komponen, ketebalan, celah, dan toleransi produk selama inspeksi berkala maupun pemeriksaan akhir.' },
    { cat: 'hard', tag: 'Keselamatan & Torsi', icon: ICONS.bolt, title: 'Torque Wrench & ESD Tester', desc: 'Pengujian kekencangan torsi pengikat mekanis serta verifikasi pengendalian muatan elektrostatik pada area lini produksi baterai.' },
    { cat: 'hard', tag: 'Parameter Baterai', icon: ICONS.thermo, title: 'Hydrometer & Thermometer', desc: 'Pemeriksaan berat jenis serta pemantauan suhu proses guna memastikan kondisi produk dan peralatan sesuai spesifikasi standar.' },
    { cat: 'hard', tag: 'Pemeliharaan', icon: ICONS.tool, title: 'Perawatan Mesin & Perkakas', desc: 'Pemeriksaan rutin dan perawatan dasar mesin pengujian serta perkakas kerja agar tetap normal dan bebas anomali proses.' },

    // Aplikasi & AI
    { cat: 'apps', tag: 'Office Suite', icon: ICONS.apps, title: 'Microsoft Office (Word, Excel, PowerPoint)', desc: 'Pengolahan data laporan inspeksi harian, tabel traceability, dokumen trouble report, dan presentasi evaluasi kualitas.' },
    { cat: 'apps', tag: 'Desain Visual', icon: ICONS.apps, title: 'Canva & PicsArt', desc: 'Perancangan konten visual, dokumentasi panduan kerja yang komunikatif, penyuntingan gambar, serta materi presentasi grafis.' },
    { cat: 'apps', tag: 'Teknologi & AI', icon: ICONS.ai, title: 'Operasional & Integrasi AI', desc: 'Pemanfaatan kecerdasan buatan (AI) untuk efisiensi operasional kerja, penyusunan dan perangkuman laporan mutu, otomatisasi administrasi dokumentasi, serta pembuatan materi visual dan presentasi secara cepat dan akurat.' },

    // Soft Skills
    { cat: 'soft', tag: 'Interpersonal', icon: ICONS.soft, title: 'Komunikasi, Tim & Mandiri', desc: 'Komunikasi efektif lintas tim produksi, setter, dan maintenance. Mampu bekerja sama secara kolaboratif maupun mandiri dengan tanggung jawab penuh.' },
    { cat: 'soft', tag: 'Analitis', icon: ICONS.soft, title: 'Analisis & Pemecahan Masalah', desc: 'Berorientasi pada ketelitian tinggi dalam mendeteksi anomali, menelusuri akar masalah (root cause), serta mendukung tindakan korektif cepat.' },
    { cat: 'soft', tag: 'Profesionalisme', icon: ICONS.soft, title: 'Manajemen Waktu & Adaptabilitas', desc: 'Disiplin mengatur prioritas kerja pada ritme produksi skala besar, mudah beradaptasi, komunikatif saat presentasi, dan beretos kerja profesional.' },

    // Bahasa & Hobi
    { cat: 'personal', tag: 'Bahasa', icon: ICONS.globe, title: 'Bahasa Indonesia & Inggris', desc: 'Bahasa Indonesia (Aktif — komunikasi lisan & tulisan profesional) dan Bahasa Inggris (Pasif / Dasar untuk membaca istilah teknis & SOP).' },
    { cat: 'personal', tag: 'Hobi & Aktivitas', icon: ICONS.compass, title: 'Touring, Membaca, Sepakbola & Berenang', desc: 'Menjaga kebugaran fisik, fokus, serta wawasan melalui aktivitas luar ruang, olahraga tim, dan kebiasaan membaca.' }
];

// =============================================================
// 4. DATA SERTIFIKASI & PENGHARGAAN (TANPA GAMBAR — FORMAL)
// =============================================================
// Catatan GitHub: Jika nanti ingin menampilkan scan dokumen asli setelah
// di-hosting, simpan gambar di folder "assets/" pada repositori GitHub Anda
// lalu sesuaikan renderCertifications() / openCertPreview().
const CERTIFICATIONS = [
    {
        id: 'ujikom-tkro-2022',
        docType: 'ujikom',
        category: 'Kompetensi Teknis',
        badge: 'Kompeten',
        year: '2022',
        period: '18 April 2022',
        title: 'Sertifikat Uji Kompetensi — Teknik Kendaraan Ringan Otomotif',
        issuer: 'SMKS Plus Laboratorium Indonesia & PT Prabu Pura Motor',
        credentialId: '01/S.KOM/TKRO/SMK/PLI/IV/2022',
        recipient: 'Ahmad Yazidul Jihad',
        metaExtra: 'NISN: 0042934569',
        location: 'Kabupaten Karawang, 18 April 2022',
        summary: 'Dinyatakan Kompeten dalam uji kompetensi keahlian Teknik Kendaraan Ringan Otomotif pada ruang lingkup pemeliharaan sistem konvensional, servis sasis, kelistrikan, dan sistem AC.',
        details: [
            'Pemeliharaan Sistem Konvensional (Conventional System Maintenance)',
            'Pemeliharaan / Servis Sasis (Chassis Maintenance / Service)',
            'Pemeliharaan Sistem Kelistrikan (Electrical System Maintenance)',
            'Pemeliharaan Sistem AC (Air Conditioning System Maintenance)'
        ],
        signatories: [
            { name: 'Ir. Asnun Zainudin, M.Si., M.M.Pd', role: 'Kepala Sekolah — SMKS Plus Laboratorium Indonesia' },
            { name: 'Agus Rahman', role: 'After Sales Manager — PT Prabu Pura Motor' }
        ]
    },
    {
        id: 'pkl-yogama-2021',
        docType: 'pkl',
        category: 'Praktik Industri',
        badge: '3 Bulan',
        year: '2021',
        period: '23 Agustus – 19 November 2021',
        title: 'Surat Keterangan Praktek Kerja Lapangan (PKL)',
        issuer: 'PT. Yogama Part Manufacturing',
        credentialId: 'PKL-006/HRD/XI/2021',
        recipient: 'Ahmad Yazidul Jihad',
        metaExtra: 'SMK Plus Laboratorium Indonesia',
        location: 'Cikarang, 19 November 2021',
        summary: 'Menyelesaikan Praktek Kerja Lapangan selama 3 bulan dengan sikap yang baik, menjalankan arahan sesuai prosedur perusahaan, serta disiplin mematuhi peraturan kerja.',
        details: [
            'Periode pelaksanaan: 23 Agustus 2021 s.d. 19 November 2021 (3 bulan)',
            'Evaluasi kerja: Bersikap baik, patuh prosedur operasional, dan disiplin sesuai Peraturan Perusahaan',
            'Alamat perusahaan: Kampung Kali 
