// =============================================================
// PORTOFOLIO AHMAD YAZIDUL JIHAD — BILINGUAL (ID | EN)
// =============================================================

let LANG = 'id';
let currentExpFilter = 'all';
let currentSkillCat = 'all';
let activeExpId = null;
let activeCertId = null;

const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const pTxt = v => String(v ?? '')
    .replace(/[–—]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/…/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/·/g, '|');
const pick = val => (val && typeof val === 'object' && !Array.isArray(val)) ? (val[LANG] ?? val.id) : val;

// Token kelas Tailwind agar konsisten & ringan
const CARD = 'rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md transition-all';
const PILL = 'px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300';
const TAB_ON = 'px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm ring-1 ring-slate-200/70 dark:ring-slate-700 cursor-pointer transition-all';
const TAB_OFF = 'px-3.5 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-900/40 cursor-pointer transition-all';
const NAV_ON = 'nav-link px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm transition-all';
const NAV_OFF = 'nav-link px-3 py-1.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-900/60 transition-all';

// 1. KAMUS ANTARMUKA BILINGUAL (BAHASA INDONESIA & ENGLISH)
const UI = {
    id: {
        metaTitle: 'Ahmad Yazidul Jihad — EV Battery Specialist',
        metaDesc: 'Portofolio profesional Ahmad Yazidul Jihad — EV Battery Specialist dengan 4 tahun pengalaman di industri baterai kendaraan listrik dan manufaktur otomotif di Karawang, Jawa Barat.',
        'nav.home': 'Beranda',
        'nav.exp': 'Pengalaman',
        'nav.skills': 'Keahlian',
        'nav.certs': 'Sertifikasi',
        'nav.edu': 'Pendidikan',
        'nav.contact': 'Kontak',
        'nav.m_heading': 'Navigasi Portofolio',
        'nav.m_lang': 'Bahasa',
        'nav.m_exp': 'Pengalaman Kerja',
        'nav.m_skills': 'Keahlian & Instrumen',
        'nav.m_certs': 'Sertifikasi & Penghargaan',
        'btn.dl_cv': 'Unduh CV',
        'btn.dl_cv_pdf': 'Unduh CV (PDF)',
        'btn.top': 'Ke Atas ↑',
        'btn.copy': 'Salin',
        'btn.visit': 'Kunjungi',
        'hero.badge': 'EV Battery Specialist · Karawang, Jawa Barat',
        'hero.summary': 'Profesional manufaktur dengan <strong class="text-slate-900 dark:text-white">4 tahun pengalaman solid</strong> di sektor produksi skala besar, khususnya pada industri baterai kendaraan listrik dan komponen otomotif. Terampil dalam mengoperasikan instrumen ukur presisi (CMM tingkat dasar, Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, dan ESD Tester), mengelola pelaporan kualitas secara <em>real-time</em> melalui sistem <strong class="text-slate-900 dark:text-white">MES</strong>, serta berorientasi pada ketelitian, kepatuhan standar <strong class="text-slate-900 dark:text-white">Kanban</strong>, dan pencegahan cacat produk untuk menjaga keandalan lini produksi.',
        'hero.cta_exp': 'Lihat Pengalaman Kerja',
        'hero.cta_contact': 'Hubungi Saya',
        'hero.loc': 'Karawang, Jawa Barat, Indonesia',
        'hero.now': 'Saat ini: PT BYD Auto Indonesia',
        'card.kicker': 'Ringkasan Profil',
        'card.sub': 'Otomotif, Baterai EV & Manufaktur Presisi',
        'card.years': 'Tahun Pengalaman',
        'card.companies': 'Perusahaan Industri',
        'card.tools': 'Alat Ukur Presisi',
        'card.kanban': '& Standar Kanban',
        'card.focus': 'Fokus Kompetensi Utama',
        'card.cmm': 'CMM Tingkat Dasar',
        'card.mes': 'Sistem MES',
        'card.kbn': 'Standar Kanban',
        'card.ai': 'Operasional AI',
        'card.link': 'Telusuri daftar lengkap keahlian & instrumen',
        'exp.kicker': 'Rekam Jejak Karier',
        'exp.title': 'Pengalaman Kerja',
        'exp.desc': 'Pengalaman nyata di lini produksi baterai kendaraan listrik, komponen otomotif, injection molding, dan industri keramik skala besar.',
        'exp.f_all': 'Semua',
        'exp.f_ev': 'EV & Baterai',
        'exp.f_mold': 'Molding',
        'exp.f_cer': 'Keramik',
        'sk.kicker': 'Kompetensi',
        'sk.title': 'Keahlian & Instrumen Ukur',
        'sk.desc': 'Penguasaan alat ukur presisi laboratorium industri, sistem pelaporan digital, aplikasi visual, operasional & integrasi AI, serta kemampuan kerja kolaboratif.',
        'sk.t_all': 'Semua',
        'sk.t_hard': 'Alat & Teknis',
        'sk.t_apps': 'Aplikasi & AI',
        'sk.t_soft': 'Soft Skills',
        'sk.t_pers': 'Bahasa & Hobi',
        'cert.kicker': 'Kredensial',
        'cert.title': 'Sertifikasi & Penghargaan',
        'cert.desc': 'Dokumentasi sertifikat uji kompetensi keahlian otomotif, surat keterangan praktik kerja industri, dan piagam penghargaan tingkat provinsi.',
        'cert.count': '3 Dokumen Resmi',
        'edu.kicker': 'Akademik',
        'edu.title': 'Pendidikan',
        'edu.desc': 'Latar belakang pendidikan kejuruan otomotif yang menjadi fondasi kuat di dunia manufaktur presisi dan sistem baterai kendaraan listrik.',
        'edu.period': 'Juli 2019 – Juni 2022',
        'edu.major': 'Teknik Kendaraan Ringan Otomotif',
        'edu.score_lbl': 'Nilai Rata-rata',
        'edu.score_val': '83,48',
        'ct.kicker': 'Hubungi Saya',
        'ct.title': 'Terbuka untuk Diskusi & Peluang Karier',
        'ct.desc': 'Silakan terhubung melalui email, WhatsApp, atau LinkedIn untuk peluang posisi <strong class="text-slate-900 dark:text-white">EV Battery Specialist</strong>, kolaborasi profesional, maupun informasi tambahan.',
        'ct.email_sub': 'Kirim undangan & dokumen resmi',
        'ct.wa_lbl': 'WhatsApp & Telepon',
        'ct.wa_sub': 'Respons cepat untuk diskusi kerja',
        'ct.li_sub': 'Profil profesional & jejaring',
        'ct.avail': 'Berdomisili di <strong class="text-slate-900 dark:text-white">Karawang, Jawa Barat</strong> — siap berdiskusi untuk peluang profesional.',
        'fm.title': 'Kirim Pesan Langsung',
        'fm.desc': 'Isi formulir singkat berikut untuk langsung menyiapkan pesan rapi di WhatsApp atau email Anda.',
        'fm.name': 'Nama Anda',
        'fm.req': 'Wajib',
        'fm.opt': 'Opsional',
        'fm.company': 'Perusahaan / Instansi',
        'fm.topic': 'Keperluan',
        'fm.msg': 'Pesan',
        'fm.wa': 'Kirim via WhatsApp',
        'fm.mail': 'Kirim via Email',
        'fm.note': 'Pesan otomatis diarahkan ke WhatsApp atau aplikasi email Anda tanpa menyimpan data di server.',
        'ft.loc': 'Karawang, Jawa Barat, Indonesia.',
        'ph.name': 'Contoh: Budi Santoso',
        'ph.company': 'Nama perusahaan atau divisi',
        'ph.msg': 'Tuliskan detail pesan, posisi, atau jadwal diskusi Anda...',
        'aria.theme': 'Ganti Tema Warna',
        'aria.menu': 'Buka Menu',
        'aria.copy_email': 'Salin alamat email',
        'aria.copy_wa': 'Salin nomor WhatsApp',
        'aria.close_exp': 'Tutup Detail',
        'aria.close_cert': 'Tutup Rincian Sertifikat',
        topics: [
            'Peluang Kerja — EV Battery Specialist',
            'Diskusi Pengendalian Mutu & Manufaktur',
            'Undangan Wawancara Kerja',
            'Kolaborasi & Lainnya'
        ],
        dyn: {
            active: 'Aktif',
            expDetail: 'Lihat rincian',
            certDetail: 'Lihat rincian dokumen',
            awarded: 'Diberikan kepada',
            issuedIn: 'Diterbitkan di',
            copied: 'Tersalin',
            copyOk: lbl => `${lbl} berhasil disalin!`,
            copyManual: val => `Salin manual: ${val}`,
            lblEmail: 'Email',
            lblPhone: 'Nomor HP',
            emptyExp: 'Tidak ada riwayat pada kategori ini.',
            pdfLoading: 'Pustaka PDF belum siap. Coba lagi sebentar atau tekan Ctrl+P.',
            pdfOk: file => `CV PDF format ATS-Friendly berhasil diunduh (${file}).`,
            pdfErr: 'Terjadi kendala saat membuat PDF. Coba gunakan Ctrl+P.',
            formReq: 'Mohon lengkapi Nama dan Pesan terlebih dahulu.',
            openWa: 'Membuka WhatsApp dengan pesan Anda...',
            openMail: 'Membuka aplikasi email Anda...',
            langSwitched: 'Bahasa diubah ke Bahasa Indonesia.',
            greeting: 'Halo Ahmad Yazidul Jihad,',
            fName: 'Nama',
            fCo: 'Perusahaan/Instansi',
            fSubj: 'Perihal',
            cvFile: 'CV-Ahmad-Yazidul-Jihad-ATS.pdf',
            cvFooter: 'Ahmad Yazidul Jihad',
            cvPageLbl: (i, t) => `Halaman ${i} dari ${t}`
        }
    },
    en: {
        metaTitle: 'Ahmad Yazidul Jihad — EV Battery Specialist',
        metaDesc: 'Professional portfolio of Ahmad Yazidul Jihad — EV Battery Specialist with 4 years of experience in electric vehicle battery and automotive manufacturing in Karawang, West Java.',
        'nav.home': 'Home',
        'nav.exp': 'Experience',
        'nav.skills': 'Skills',
        'nav.certs': 'Certifications',
        'nav.edu': 'Education',
        'nav.contact': 'Contact',
        'nav.m_heading': 'Portfolio Navigation',
        'nav.m_lang': 'Language',
        'nav.m_exp': 'Work Experience',
        'nav.m_skills': 'Skills & Instruments',
        'nav.m_certs': 'Certifications & Awards',
        'btn.dl_cv': 'Download CV',
        'btn.dl_cv_pdf': 'Download CV (PDF)',
        'btn.top': 'Back to Top ↑',
        'btn.copy': 'Copy',
        'btn.visit': 'Visit',
        'hero.badge': 'EV Battery Specialist · Karawang, West Java',
        'hero.summary': 'Manufacturing professional with <strong class="text-slate-900 dark:text-white">4 years of solid experience</strong> in large-scale production, specializing in the electric vehicle battery and automotive component industries. Skilled in operating precision measuring instruments (basic CMM, Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, and ESD Tester), managing <em>real-time</em> quality reporting via the <strong class="text-slate-900 dark:text-white">MES</strong> system, and focused on accuracy, <strong class="text-slate-900 dark:text-white">Kanban</strong> standard compliance, and defect prevention to ensure production line reliability.',
        'hero.cta_exp': 'View Work Experience',
        'hero.cta_contact': 'Contact Me',
        'hero.loc': 'Karawang, West Java, Indonesia',
        'hero.now': 'Currently: PT BYD Auto Indonesia',
        'card.kicker': 'Profile Summary',
        'card.sub': 'Automotive, EV Battery & Precision Manufacturing',
        'card.years': 'Years Experience',
        'card.companies': 'Industrial Companies',
        'card.tools': 'Precision Tools',
        'card.kanban': '& Kanban Standards',
        'card.focus': 'Core Competencies',
        'card.cmm': 'Basic CMM',
        'card.mes': 'MES System',
        'card.kbn': 'Kanban Standards',
        'card.ai': 'AI Operations',
        'card.link': 'Explore full list of skills & instruments',
        'exp.kicker': 'Career Track Record',
        'exp.title': 'Work Experience',
        'exp.desc': 'Hands-on experience across electric vehicle battery, automotive component, injection molding, and large-scale ceramic production lines.',
        'exp.f_all': 'All',
        'exp.f_ev': 'EV & Battery',
        'exp.f_mold': 'Molding',
        'exp.f_cer': 'Ceramics',
        'sk.kicker': 'Competencies',
        'sk.title': 'Skills & Measuring Instruments',
        'sk.desc': 'Proficiency in industrial laboratory precision instruments, digital reporting systems, visual applications, AI operations & integration, and collaborative work skills.',
        'sk.t_all': 'All',
        'sk.t_hard': 'Tools & Technical',
        'sk.t_apps': 'Apps & AI',
        'sk.t_soft': 'Soft Skills',
        'sk.t_pers': 'Languages & Hobbies',
        'cert.kicker': 'Credentials',
        'cert.title': 'Certifications & Awards',
        'cert.desc': 'Official documentation of automotive competency certificates, industrial internship reference letters, and provincial-level achievement awards.',
        'cert.count': '3 Official Documents',
        'edu.kicker': 'Academic Background',
        'edu.title': 'Education',
        'edu.desc': 'Vocational automotive engineering background forming a strong foundation in precision manufacturing and electric vehicle battery systems.',
        'edu.period': 'July 2019 – June 2022',
        'edu.major': 'Light Vehicle Automotive Engineering',
        'edu.score_lbl': 'Average Score',
        'edu.score_val': '83.48',
        'ct.kicker': 'Contact Me',
        'ct.title': 'Open for Discussions & Career Opportunities',
        'ct.desc': 'Feel free to connect via email, WhatsApp, or LinkedIn regarding <strong class="text-slate-900 dark:text-white">EV Battery Specialist</strong> opportunities, professional collaboration, or additional information.',
        'ct.email_sub': 'Send invitations & official documents',
        'ct.wa_lbl': 'WhatsApp & Phone',
        'ct.wa_sub': 'Fast response for work inquiries',
        'ct.li_sub': 'Professional profile & networking',
        'ct.avail': 'Based in <strong class="text-slate-900 dark:text-white">Karawang, West Java</strong> — ready to discuss professional opportunities.',
        'fm.title': 'Send a Direct Message',
        'fm.desc': 'Complete this brief form to prepare a formatted message directly in your WhatsApp or email app.',
        'fm.name': 'Your Name',
        'fm.req': 'Required',
        'fm.opt': 'Optional',
        'fm.company': 'Company / Organization',
        'fm.topic': 'Subject',
        'fm.msg': 'Message',
        'fm.wa': 'Send via WhatsApp',
        'fm.mail': 'Send via Email',
        'fm.note': 'Messages open directly in your WhatsApp or email app without storing any data on a server.',
        'ft.loc': 'Karawang, West Java, Indonesia.',
        'ph.name': 'e.g., John Doe',
        'ph.company': 'Company or department name',
        'ph.msg': 'Write your message details, role, or preferred schedule...',
        'aria.theme': 'Toggle Color Theme',
        'aria.menu': 'Open Menu',
        'aria.copy_email': 'Copy email address',
        'aria.copy_wa': 'Copy WhatsApp number',
        'aria.close_exp': 'Close Details',
        'aria.close_cert': 'Close Certificate Details',
        topics: [
            'Job Opportunity — EV Battery Specialist',
            'Quality Control & Manufacturing Discussion',
            'Job Interview Invitation',
            'Collaboration & Other'
        ],
        dyn: {
            active: 'Active',
            expDetail: 'View details',
            certDetail: 'View document details',
            awarded: 'Awarded to',
            issuedIn: 'Issued in',
            copied: 'Copied',
            copyOk: lbl => `${lbl} copied to clipboard!`,
            copyManual: val => `Please copy manually: ${val}`,
            lblEmail: 'Email',
            lblPhone: 'Phone number',
            emptyExp: 'No experience records in this category.',
            pdfLoading: 'PDF library is not ready yet. Please try again shortly or press Ctrl+P.',
            pdfOk: file => `ATS-Friendly CV PDF downloaded (${file}).`,
            pdfErr: 'Could not generate PDF. Please try Ctrl+P.',
            formReq: 'Please fill in your Name and Message first.',
            openWa: 'Opening WhatsApp with your message...',
            openMail: 'Opening your email app...',
            langSwitched: 'Language switched to English.',
            greeting: 'Hello Ahmad Yazidul Jihad,',
            fName: 'Name',
            fCo: 'Company/Organization',
            fSubj: 'Subject',
            cvFile: 'CV-Ahmad-Yazidul-Jihad-ATS-EN.pdf',
            cvFooter: 'Ahmad Yazidul Jihad',
            cvPageLbl: (i, t) => `Page ${i} of ${t}`
        }
    }
};

// 2. DATA PENGALAMAN KERJA BILINGUAL
const EXP = [
    {
        id: 'byd-2026',
        co: 'PT BYD AUTO INDONESIA - Division 2 YNB Battery',
        role: 'In-Process Quality Control (IPQC)',
        sec: 'ev',
        act: 1,
        period: { id: 'April 2026 – Sekarang', en: 'April 2026 – Present' },
        lbl: { id: 'EV Battery', en: 'EV Battery' },
        sum: {
            id: 'Bertanggung jawab pada inspeksi pasca-perakitan modul baterai kendaraan listrik, verifikasi hasil pengelasan konektor & nikel, pelaporan real-time via sistem MES, serta final inspection berbasis CMM sesuai standar Kanban.',
            en: 'Responsible for post-assembly EV battery module inspection, connector & nickel welding verification, real-time MES reporting, and CMM-based final inspection in compliance with Kanban standards.'
        },
        grp: {
            id: [
                {
                    h: '1. Inspeksi Pasca-Perakitan Modul (Post-Assembly Module Inspection)',
                    b: [
                        'Inspeksi Pengelasan Konektor & Nikel: Melakukan pemeriksaan visual dan verifikasi standar kualitas pada hasil pengelasan lembaran konektor serta nikel guna mendeteksi potensi cacat seperti virtual welding (bocor), burr, penyimpangan posisi, lubang, retak, deformasi, maupun ketidaksesuaian pengelasan lainnya.',
                        'Konfirmasi Pengujian Pengelasan NG: Memastikan mesin dan peralatan pengujian beroperasi secara normal untuk mendeteksi anomali proses serta mengidentifikasi sambungan solder berstatus OK atau NG. Melakukan peninjauan manual dan konfirmasi bersama mesin guna memastikan kualitas efek solder sesuai dengan standar Kanban.',
                        'Verifikasi Perbaikan Pengelasan: Melaksanakan inspeksi kualitas ulang pasca-perbaikan oleh tim produksi untuk memvalidasi kelayakan produk sebelum diteruskan ke tahap berikutnya atau ditahan apabila belum memenuhi standar Kanban.',
                        'Pelaporan & Umpan Balik Real-Time: Menginput hasil inspeksi, status kelayakan proses, serta umpan balik perbaikan secara real-time ke dalam sistem MES dan aplikasi internal perusahaan. Mencatat hasil akhir pekerjaan guna menyelaraskan data downtime dengan output produksi sebagai dasar analisis akar masalah (root cause analysis).'
                    ]
                },
                {
                    h: '2. Final Inspection (Inspeksi Akhir)',
                    b: [
                        'Pengukuran Presisi Berbasis CMM: Melaksanakan pengukuran dan verifikasi dimensi modul jadi menggunakan alat ukur presisi CMM (Coordinate Measuring Machine) untuk memastikan setiap lubang, diameter, kerataan dasar permukaan, serta dimensi panjang dan lebar memenuhi standar Kanban sehingga bebas dari kendala pada proses perakitan berikutnya.',
                        'Dokumentasi & Rilis Produk: Mendokumentasikan serta mengarsipkan hasil pemeriksaan kualitas untuk disertakan bersama modul siap pasang menuju proses selanjutnya.'
                    ]
                }
            ],
            en: [
                {
                    h: '1. Post-Assembly Module Inspection',
                    b: [
                        'Connector & Nickel Welding Inspection: Conducted visual inspections and quality standard verification on connector and nickel sheet welds to detect defects such as virtual welding (leaks), burrs, positional deviations, holes, cracks, deformation, and other welding non-conformities.',
                        'NG Welding Test Confirmation: Ensured testing machines and equipment operated normally to detect process anomalies and identify OK or NG solder joints. Performed manual reviews and machine cross-confirmation to verify soldering quality met Kanban standards.',
                        'Welding Rework Verification: Executed post-repair quality re-inspections after production rework to validate product conformance before releasing units to the next stage or holding non-conforming modules.',
                        'Real-Time Reporting & Feedback: Entered inspection results, process status, and rework feedback in real time into the MES system and internal company applications. Logged final shift output to align downtime data with production output as a basis for root cause analysis.'
                    ]
                },
                {
                    h: '2. Final Inspection',
                    b: [
                        'CMM-Based Precision Measurement: Performed dimensional measurement and verification of finished modules using a CMM (Coordinate Measuring Machine) to ensure holes, diameters, base flatness, length, and width complied with Kanban standards for issue-free downstream assembly.',
                        'Documentation & Product Release: Documented and archived quality inspection records to accompany ready-to-assemble modules into the next production process.'
                    ]
                }
            ]
        },
        tags: {
            id: ['EV Battery', 'IPQC', 'CMM', 'MES Real-Time', 'Standar Kanban'],
            en: ['EV Battery', 'IPQC', 'CMM', 'MES Real-Time', 'Kanban Standards']
        }
    },
    {
        id: 'kaisar-2025',
        co: 'PT Cahayaputra Asa Keramik (Kaisar)',
        role: { id: 'Quality Sortir', en: 'Quality Sorter' },
        sec: 'ceramic',
        act: 0,
        period: { id: 'Oktober 2025 – Januari 2026', en: 'October 2025 – January 2026' },
        lbl: { id: 'Keramik', en: 'Ceramics' },
        sum: {
            id: 'Melaksanakan klasifikasi mutu tile (KW1, KW2, Reject) serta penyortiran ulang dan repacking produk jadi guna mencegah pencampuran tipe maupun grade dalam satu kemasan atau nomor lot.',
            en: 'Performed tile quality grading (KW1, KW2, Reject) along with re-sorting and repacking of finished goods to prevent mixing of types or grades within a single carton or lot number.'
        },
        grp: {
            id: [
                {
                    h: 'Tanggung Jawab Utama',
                    b: [
                        'Penentuan Grade Kualitas: Mengklasifikasikan kualitas tile berdasarkan jenis cacat mengacu pada standarisasi produk untuk dipisahkan ke dalam kategori Grade KW1, KW2, maupun Reject.',
                        'Sortir & Repacking: Melakukan pemilihan ulang produk jadi yang terindikasi mengalami pencampuran tipe, model, ukuran, atau grade (KW1, KW2, atau Reject) dalam satu kemasan maupun satu nomor lot.'
                    ]
                }
            ],
            en: [
                {
                    h: 'Key Responsibilities',
                    b: [
                        'Quality Grading: Classified ceramic tile quality by defect type according to product standards into Grade KW1, KW2, and Reject categories.',
                        'Sorting & Repacking: Re-sorted finished goods suspected of mixed types, models, dimensions, or grades (KW1, KW2, or Reject) within the same box or lot number.'
                    ]
                }
            ]
        },
        tags: {
            id: ['Grading KW1/KW2/Reject', 'Sortir Produk', 'Repacking Lot'],
            en: ['KW1/KW2/Reject Grading', 'Product Sorting', 'Lot Repacking']
        }
    },
    {
        id: 'hyuntech-2025',
        co: 'PT Hyun Tech Perkasa',
        role: 'Patrol Line Quality Control & Outgoing Quality Control',
        sec: 'molding',
        act: 0,
        period: { id: 'Mei 2025 – Oktober 2025', en: 'May 2025 – October 2025' },
        lbl: { id: 'Injection Molding', en: 'Injection Molding' },
        sum: {
            id: 'Mengawasi pemeriksaan awal mesin (first-piece check), menyusun trouble report bagi tim Molding Maintenance, dan menjalankan verifikasi akhir quality gate sebelum pengiriman kepada pelanggan.',
            en: 'Oversaw first-piece machine checks, compiled trouble reports for Molding Maintenance, and executed final quality gate verification prior to customer shipment.'
        },
        grp: {
            id: [
                {
                    h: 'Tanggung Jawab Utama',
                    b: [
                        'Pengawasan Awal Produksi: Melakukan pemeriksaan awal operasional mesin (first-piece check) untuk memastikan kesesuaian produk, material, dan parameter setting mesin terhadap master sample serta flowchart produksi.',
                        'Pelaporan Masalah (Trouble Report): Menyusun laporan kendala produksi akibat machine error maupun human error untuk diserahkan kepada tim Molding Maintenance guna penanganan perbaikan molding injection.',
                        'Tindak Lanjut & Quality Gate: Berkolaborasi dengan tim setter dalam memperbaiki produk tidak sesuai standar, serta melakukan verifikasi akhir terhadap flowchart, master sample, dan surat jalan sebelum pengiriman ke pelanggan guna mencegah klaim.'
                    ]
                }
            ],
            en: [
                {
                    h: 'Key Responsibilities',
                    b: [
                        'First-Piece Inspection: Conducted initial machine operation checks (first-piece check) to verify product, material, and machine parameter compliance against master samples and production flowcharts.',
                        'Trouble Reporting: Prepared trouble reports covering machine and human errors for the Molding Maintenance team to expedite injection mold repairs.',
                        'Follow-Up & Quality Gate: Collaborated with setter teams to correct non-conforming products and performed final verification against flowcharts, master samples, and delivery orders before shipping to prevent customer claims.'
                    ]
                }
            ]
        },
        tags: {
            id: ['First-Piece Check', 'Trouble Report', 'Quality Gate', 'Master Sample'],
            en: ['First-Piece Check', 'Trouble Report', 'Quality Gate', 'Master Sample']
        }
    },
    {
        id: 'gsbattery-2023',
        co: 'PT GS Battery Indonesia',
        role: 'Quality Control, In-Process Inspection & Final Inspection',
        sec: 'ev',
        act: 0,
        period: { id: 'Mei 2023 – Februari 2025', en: 'May 2023 – February 2025' },
        lbl: { id: 'Baterai Otomotif', en: 'Automotive Battery' },
        sum: {
            id: 'Menjalankan inspeksi berkala setelah proses loading, unloading, dan finishing menggunakan alat ukur presisi, menetapkan status part NG, serta menjaga ketertelusuran (traceability) produk baterai.',
            en: 'Carried out periodic inspections after loading, unloading, and finishing using precision instruments, assigned NG part statuses, and maintained battery product traceability.'
        },
        grp: {
            id: [
                {
                    h: 'Tanggung Jawab Utama',
                    b: [
                        'Inspeksi Berkala & Deteksi Cacat: Memeriksa produk baterai setelah proses loading, unloading, dan finishing menggunakan alat ukur presisi guna mengidentifikasi serta mencegah part non-conforming (NG).',
                        'Penilaian Status & Pencegahan Klaim: Menetapkan status produk yang terindikasi cacat untuk memudahkan penanganan lebih lanjut serta meminimalkan risiko kesalahan pemesanan (miss order) dan keluhan pelanggan.',
                        'Pendataan & Ketertelusuran: Menyusun laporan hasil inspeksi untuk mendukung penelusuran masalah produksi (traceability) apabila ditemukan ketidaksesuaian di kemudian hari.'
                    ]
                }
            ],
            en: [
                {
                    h: 'Key Responsibilities',
                    b: [
                        'Periodic Inspection & Defect Detection: Inspected battery products after loading, unloading, and finishing using precision measuring tools to identify and prevent non-conforming (NG) parts.',
                        'Status Disposition & Claim Prevention: Assigned clear statuses to suspected defective units to streamline containment and minimize miss-order risks and customer complaints.',
                        'Recordkeeping & Traceability: Compiled inspection reports to support production issue traceability whenever non-conformities were identified later.'
                    ]
                }
            ]
        },
        tags: {
            id: ['Baterai Otomotif', 'Deteksi NG', 'Traceability', 'Final Inspection'],
            en: ['Automotive Battery', 'NG Detection', 'Traceability', 'Final Inspection']
        }
    }
];

// 3. DATA KEAHLIAN & INSTRUMEN UKUR BILINGUAL
const sv = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5 shrink-0">${d}</svg>`;
const ICO = {
    cmm: sv('<path stroke-linecap="round" stroke-linejoin="round" d="M4 20h16M7 20V8a1 1 0 011-1h8a1 1 0 011 1v12M12 7V4m-2 8h4m-2-2v4"/>'),
    mes: sv('<rect x="3" y="4" width="18" height="12" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 20h8m-4-4v4m-5-9l2-2 2 2 3-3"/>'),
    tool: sv('<path stroke-linecap="round" stroke-linejoin="round" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>'),
    gauge: sv('<circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 12l4-4M8 16h8"/>'),
    bolt: sv('<path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>'),
    thermo: sv('<path stroke-linecap="round" stroke-linejoin="round" d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"/>'),
    apps: sv('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    ai: sv('<path stroke-linecap="round" stroke-linejoin="round" d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15zM5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6L5 16z"/>'),
    soft: sv('<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>'),
    globe: sv('<circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>'),
    compass: sv('<circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>')
};

const SKILLS = [
    {
        c: 'hard', i: ICO.cmm,
        tg: { id: 'Alat Ukur Presisi', en: 'Precision Instrument' },
        t: { id: 'CMM (Tingkat Dasar)', en: 'CMM (Basic Level)' },
        d: {
            id: 'Pengoperasian Coordinate Measuring Machine untuk memverifikasi lubang, diameter, kerataan permukaan, serta panjang dan lebar modul baterai sesuai standar Kanban.',
            en: 'Operating a Coordinate Measuring Machine to verify holes, diameters, surface flatness, and battery module length and width against Kanban standards.'
        }
    },
    {
        c: 'hard', i: ICO.mes,
        tg: { id: 'Sistem Digital', en: 'Digital System' },
        t: { id: 'Sistem MES (Real-Time)', en: 'MES System (Real-Time)' },
        d: {
            id: 'Pengisian dan pelaporan status inspeksi, kelayakan proses, umpan balik perbaikan, serta sinkronisasi downtime dan output produksi secara real-time.',
            en: 'Real-time entry and reporting of inspection status, process readiness, rework feedback, and synchronization of downtime with production output.'
        }
    },
    {
        c: 'hard', i: ICO.gauge,
        tg: { id: 'Alat Ukur Presisi', en: 'Precision Instrument' },
        t: { id: 'Micrometer & Taper Gauge', en: 'Micrometer & Taper Gauge' },
        d: {
            id: 'Pengukuran presisi dimensi komponen, ketebalan, celah, dan toleransi produk selama inspeksi berkala maupun pemeriksaan akhir.',
            en: 'Precision measurement of component dimensions, thickness, clearances, and tolerances during both periodic and final inspections.'
        }
    },
    {
        c: 'hard', i: ICO.bolt,
        tg: { id: 'Keselamatan & Torsi', en: 'Safety & Torque' },
        t: { id: 'Torque Wrench & ESD Tester', en: 'Torque Wrench & ESD Tester' },
        d: {
            id: 'Pengujian kekencangan torsi pengikat mekanis serta verifikasi pengendalian muatan elektrostatik pada area lini produksi baterai.',
            en: 'Mechanical fastener torque verification and electrostatic discharge control testing across battery production line areas.'
        }
    },
    {
        c: 'hard', i: ICO.thermo,
        tg: { id: 'Parameter Baterai', en: 'Battery Parameters' },
        t: { id: 'Hydrometer & Thermometer', en: 'Hydrometer & Thermometer' },
        d: {
            id: 'Pemeriksaan berat jenis serta pemantauan suhu proses guna memastikan kondisi produk dan peralatan sesuai spesifikasi standar.',
            en: 'Specific gravity checks and process temperature monitoring to ensure products and equipment remain within standard specifications.'
        }
    },
    {
        c: 'hard', i: ICO.tool,
        tg: { id: 'Pemeliharaan', en: 'Maintenance' },
        t: { id: 'Perawatan Mesin & Perkakas', en: 'Machine & Tool Care' },
        d: {
            id: 'Pemeriksaan rutin dan perawatan dasar mesin pengujian serta perkakas kerja agar tetap normal dan bebas anomali proses.',
            en: 'Routine checks and basic maintenance of testing machines and tools to keep operations normal and free from process anomalies.'
        }
    },
    {
        c: 'apps', i: ICO.apps,
        tg: { id: 'Office Suite', en: 'Office Suite' },
        t: { id: 'Microsoft Office (Word, Excel, PowerPoint)', en: 'Microsoft Office (Word, Excel, PowerPoint)' },
        d: {
            id: 'Pengolahan data laporan inspeksi harian, tabel traceability, dokumen trouble report, dan presentasi evaluasi kualitas.',
            en: 'Daily inspection report data processing, traceability spreadsheets, trouble report documentation, and quality review presentations.'
        }
    },
    {
        c: 'apps', i: ICO.apps,
        tg: { id: 'Desain Visual', en: 'Visual Design' },
        t: { id: 'Canva & PicsArt', en: 'Canva & PicsArt' },
        d: {
            id: 'Perancangan konten visual, dokumentasi panduan kerja yang komunikatif, penyuntingan gambar, serta materi presentasi grafis.',
            en: 'Visual content design, clear work instruction graphics, image editing, and presentation visual materials.'
        }
    },
    {
        c: 'apps', i: ICO.ai,
        tg: { id: 'Teknologi & AI', en: 'Technology & AI' },
        t: { id: 'Operasional & Integrasi AI', en: 'AI Operations & Integration' },
        d: {
            id: 'Pemanfaatan kecerdasan buatan (AI) untuk efisiensi operasional kerja, penyusunan dan perangkuman laporan mutu, otomatisasi administrasi dokumentasi, serta pembuatan materi visual dan presentasi secara cepat dan akurat.',
            en: 'Applying artificial intelligence (AI) to improve operational efficiency, draft and summarize quality reports, automate documentation admin, and create accurate visual and presentation materials rapidly.'
        }
    },
    {
        c: 'soft', i: ICO.soft,
        tg: { id: 'Interpersonal', en: 'Interpersonal' },
        t: { id: 'Komunikasi, Tim & Mandiri', en: 'Communication, Teamwork & Autonomy' },
        d: {
            id: 'Komunikasi efektif lintas tim produksi, setter, dan maintenance. Mampu bekerja sama secara kolaboratif maupun mandiri dengan tanggung jawab penuh.',
            en: 'Effective communication across production, setter, and maintenance teams. Able to work collaboratively or independently with full accountability.'
        }
    },
    {
        c: 'soft', i: ICO.soft,
        tg: { id: 'Analitis', en: 'Analytical' },
        t: { id: 'Analisis & Pemecahan Masalah', en: 'Analysis & Problem Solving' },
        d: {
            id: 'Berorientasi pada ketelitian tinggi dalam mendeteksi anomali, menelusuri akar masalah (root cause), serta mendukung tindakan korektif cepat.',
            en: 'Highly detail-oriented in detecting anomalies, tracing root causes, and supporting rapid corrective actions.'
        }
    },
    {
        c: 'soft', i: ICO.soft,
        tg: { id: 'Profesionalisme', en: 'Professionalism' },
        t: { id: 'Manajemen Waktu & Adaptabilitas', en: 'Time Management & Adaptability' },
        d: {
            id: 'Disiplin mengatur prioritas kerja pada ritme produksi skala besar, mudah beradaptasi, komunikatif saat presentasi, dan beretos kerja profesional.',
            en: 'Disciplined in prioritizing tasks within high-volume production paces, highly adaptable, clear in presentations, and driven by strong work ethics.'
        }
    },
    {
        c: 'personal', i: ICO.globe,
        tg: { id: 'Bahasa', en: 'Languages' },
        t: { id: 'Bahasa Indonesia & Inggris', en: 'Indonesian & English' },
        d: {
            id: 'Bahasa Indonesia (Aktif — komunikasi lisan & tulisan profesional) dan Bahasa Inggris (Pasif / Dasar untuk membaca istilah teknis & SOP).',
            en: 'Indonesian (Fluent — professional spoken & written communication) and English (Basic / Passive for technical terminology & SOPs).'
        }
    },
    {
        c: 'personal', i: ICO.compass,
        tg: { id: 'Hobi & Aktivitas', en: 'Hobbies & Activities' },
        t: { id: 'Touring, Membaca, Sepakbola & Berenang', en: 'Touring, Reading, Football & Swimming' },
        d: {
            id: 'Menjaga kebugaran fisik, fokus, serta wawasan melalui aktivitas luar ruang, olahraga tim, dan kebiasaan membaca.',
            en: 'Maintaining physical fitness, focus, and broad perspective through outdoor activities, team sports, and regular reading.'
        }
    }
];

// 4. DATA SERTIFIKASI & PENGHARGAAN BILINGUAL
const CERTS = [
    {
        id: 'ujikom-tkro-2022',
        tp: 'ujikom',
        yr: '2022',
        ref: '01/S.KOM/TKRO/SMK/PLI/IV/2022',
        rec: 'Ahmad Yazidul Jihad',
        ext: 'NISN: 0042934569',
        iss: 'SMKS Plus Laboratorium Indonesia & PT Prabu Pura Motor',
        cat: { id: 'Kompetensi Teknis', en: 'Technical Competency' },
        bdg: { id: 'Kompeten', en: 'Competent' },
        per: { id: '18 April 2022', en: 'April 18, 2022' },
        loc: { id: 'Kabupaten Karawang, 18 April 2022', en: 'Karawang Regency, April 18, 2022' },
        t: {
            id: 'Sertifikat Uji Kompetensi — Teknik Kendaraan Ringan Otomotif',
            en: 'Competency Test Certificate — Light Vehicle Automotive Engineering'
        },
        sum: {
            id: 'Dinyatakan Kompeten dalam uji kompetensi keahlian Teknik Kendaraan Ringan Otomotif pada ruang lingkup pemeliharaan sistem konvensional, servis sasis, kelistrikan, dan sistem AC.',
            en: 'Certified Competent in the Light Vehicle Automotive Engineering competency test covering conventional systems, chassis service, electrical systems, and air conditioning maintenance.'
        },
        det: {
            id: [
                'Pemeliharaan Sistem Konvensional (Conventional System Maintenance)',
                'Pemeliharaan / Servis Sasis (Chassis Maintenance / Service)',
                'Pemeliharaan Sistem Kelistrikan (Electrical System Maintenance)',
                'Pemeliharaan Sistem AC (Air Conditioning System Maintenance)'
            ],
            en: [
                'Conventional System Maintenance',
                'Chassis Maintenance / Service',
                'Electrical System Maintenance',
                'Air Conditioning System Maintenance'
            ]
        },
        sig: {
            id: [
                ['Ir. Asnun Zainudin, M.Si., M.M.Pd', 'Kepala Sekolah — SMKS Plus Laboratorium Indonesia'],
                ['Agus Rahman', 'After Sales Manager — PT Prabu Pura Motor']
            ],
            en: [
                ['Ir. Asnun Zainudin, M.Si., M.M.Pd', 'Principal — SMKS Plus Laboratorium Indonesia'],
                ['Agus Rahman', 'After Sales Manager — PT Prabu Pura Motor']
            ]
        }
    },
    {
        id: 'pkl-yogama-2021',
        tp: 'pkl',
        yr: '2021',
        ref: 'PKL-006/HRD/XI/2021',
        rec: 'Ahmad Yazidul Jihad',
        ext: 'SMK Plus Laboratorium Indonesia',
        iss: 'PT. Yogama Part Manufacturing',
        cat: { id: 'Praktik Industri', en: 'Industrial Internship' },
        bdg: { id: '3 Bulan', en: '3 Months' },
        per: { id: '23 Agustus – 19 November 2021', en: 'August 23 – November 19, 2021' },
        loc: { id: 'Cikarang, 19 November 2021', en: 'Cikarang, November 19, 2021' },
        t: {
            id: 'Surat Keterangan Praktek Kerja Lapangan (PKL)',
            en: 'Industrial Internship Reference Letter (PKL)'
        },
        sum: {
            id: 'Menyelesaikan Praktek Kerja Lapangan selama 3 bulan dengan sikap yang baik, menjalankan arahan sesuai prosedur perusahaan, serta disiplin mematuhi peraturan kerja.',
            en: 'Successfully completed a 3-month industrial internship with good conduct, following instructions in compliance with company procedures and maintaining strong workplace discipline.'
        },
        det: {
            id: [
                'Periode pelaksanaan: 23 Agustus 2021 s.d. 19 November 2021 (3 bulan)',
                'Evaluasi kerja: Bersikap baik, patuh prosedur operasional, dan disiplin sesuai Peraturan Perusahaan',
                'Alamat perusahaan: Kampung Kali Ulu No. 101, Jl. Gatot Subroto, Cikarang Utara, Bekasi'
            ],
            en: [
                'Duration: August 23, 2021 to November 19, 2021 (3 months)',
                'Evaluation: Good conduct, compliant with operational procedures and Company Regulations',
                'Company address: Kampung Kali Ulu No. 101, Jl. Gatot Subroto, Cikarang Utara, Bekasi'
            ]
        },
        sig: {
            id: [['Nur Abadi', 'Factory Manager — PT. Yogama Part Manufacturing']],
            en: [['Nur Abadi', 'Factory Manager — PT. Yogama Part Manufacturing']]
        }
    },
    {
        id: 'piagam-hockey-2017',
        tp: 'piagam',
        yr: '2017',
        ref: 'Piala Gubernur Jawa Barat 2017',
        rec: 'Ahmad Yazidul Jihad',
        ext: 'Atlet · U-15',
        iss: 'PengProv FHI Jawa Barat',
        cat: { id: 'Prestasi Olahraga', en: 'Sports Achievement' },
        bdg: { id: 'Juara III U-15', en: '3rd Place U-15' },
        per: { id: '18–19 Februari 2017', en: 'February 18–19, 2017' },
        loc: { id: 'Bandung, 19 Februari 2017', en: 'Bandung, February 19, 2017' },
        t: {
            id: 'Piagam Penghargaan — Juara III U-15 Festival Hockey Outdoor',
            en: 'Certificate of Achievement — 3rd Place U-15 Outdoor Hockey Festival'
        },
        sum: {
            id: 'Meraih gelar Juara III kategori U-15 sebagai atlet pada Festival Hockey Outdoor Piala Gubernur Jawa Barat bertema "Generasi Muda Berprestasi melalui Olahraga Hockey".',
            en: 'Achieved 3rd Place in the U-15 category as an athlete at the West Java Governor’s Cup Outdoor Hockey Festival themed "Achieving Youth Generation through Hockey".'
        },
        det: {
            id: [
                'Penyelenggara: PengProv Federasi Hockey Indonesia (FHI) Jawa Barat',
                'Tema kegiatan: "Generasi Muda Berprestasi melalui Olahraga Hockey"',
                'Lokasi pertandingan: Lapangan Hockey Si Jalak Harupat, Jalan Cipatik, Soreang, Kabupaten Bandung'
            ],
            en: [
                'Organizer: Provincial Board of Indonesian Hockey Federation (FHI) West Java',
                'Event theme: "Achieving Youth Generation through Hockey"',
                'Venue: Si Jalak Harupat Hockey Field, Jalan Cipatik, Soreang, Bandung Regency'
            ]
        },
        sig: {
            id: [
                ['Dra. Erwin Kustyawati N., M.Pd.', 'Ketua Umum — PengProv FHI Jawa Barat'],
                ['Ketua Pelaksana', 'Festival Hockey Outdoor — Piala Gubernur Jawa Barat 2017']
            ],
            en: [
                ['Dra. Erwin Kustyawati N., M.Pd.', 'Chairperson — PengProv FHI West Java'],
                ['Event Chairperson', 'Outdoor Hockey Festival — West Java Governor’s Cup 2017']
            ]
        }
    }
];

const CST = {
    ujikom: {
        ib: 'bg-sky-50 dark:bg-sky-950/60 border-sky-200/80 dark:border-sky-800/70 text-sky-700 dark:text-sky-400',
        bb: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200/80 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-300',
        ic: sv('<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>')
    },
    pkl: {
        ib: 'bg-slate-100 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300',
        bb: 'bg-slate-100 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300',
        ic: sv('<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>')
    },
    piagam: {
        ib: 'bg-amber-50 dark:bg-amber-950/50 border-amber-200/80 dark:border-amber-800/70 text-amber-700 dark:text-amber-400',
        bb: 'bg-amber-50 dark:bg-amber-950/50 border-amber-200/80 dark:border-amber-800/70 text-amber-800 dark:text-amber-300',
        ic: sv('<path stroke-linecap="round" stroke-linejoin="round" d="M8 21h8m-4-4v4m-5-16h10v4a5 5 0 01-10 0V5zm-3 1h3v3a3 3 0 01-3-3zm16 0h-3v3a3 3 0 003-3z"/>')
    }
};

// 5. DOKUMEN CV PDF BILINGUAL (STRUKTUR 100% ATS-FRIENDLY)
const CV = {
    id: {
        name: 'AHMAD YAZIDUL JIHAD',
        head: 'EV Battery Specialist | In-Process Quality Control (IPQC) | Final Inspection',
        loc: 'Karawang, Jawa Barat, Indonesia',
        phone: '+62 858-8538-0809',
        email: 'yazidulahmad01@gmail.com',
        linkedin: 'https://www.linkedin.com/in/ahmad-yazidul-jihad',
        metaTitle: 'CV Ahmad Yazidul Jihad - EV Battery Specialist (ATS)',
        metaSubject: 'Curriculum Vitae - EV Battery Specialist, IPQC, Quality Control, Final Inspection',
        metaKeywords: 'EV Battery Specialist, IPQC, In-Process Quality Control, Final Inspection, OQC, Quality Control, CMM, Coordinate Measuring Machine, MES, Manufacturing Execution System, Kanban, ESD Tester, Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, Traceability, Root Cause Analysis, Automotive Manufacturing, Karawang',
        hSum: 'RINGKASAN PROFESIONAL',
        sum: 'Profesional manufaktur dengan 4 tahun pengalaman solid di sektor produksi skala besar, khususnya pada Quality Control, In-Process Quality Control (IPQC), Outgoing Quality Control (OQC), dan Final Inspection di industri baterai kendaraan listrik dan komponen otomotif. Terampil mengoperasikan instrumen ukur presisi (CMM tingkat dasar, Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, dan ESD Tester), serta terbiasa mengelola pelaporan kualitas secara real-time melalui sistem MES (Manufacturing Execution System). Berorientasi pada ketelitian, kepatuhan standar Kanban, analisis akar masalah (root cause analysis), ketertelusuran (traceability), dan pencegahan cacat produk untuk menjaga keandalan lini produksi.',
        hExp: 'PENGALAMAN KERJA',
        hSkill: 'KEAHLIAN TEKNIS & KOMPETENSI',
        hEdu: 'PENDIDIKAN',
        hCert: 'SERTIFIKASI & PENGHARGAAN',
        hLang: 'BAHASA & INFORMASI TAMBAHAN',
        eduSch: 'SMK Plus Laboratorium Indonesia',
        eduMaj: 'Teknik Kendaraan Ringan Otomotif',
        eduPer: 'Juli 2019 - Juni 2022',
        eduLoc: 'Karawang, Jawa Barat, Indonesia',
        eduScr: 'Nilai Rata-rata: 83,48',
        skills: [
            ['Pengendalian Mutu & Proses', 'In-Process Quality Control (IPQC), Outgoing Quality Control (OQC), Final Inspection, Inspeksi Visual & Pengelasan, First-Piece Check, Trouble Report, Quality Gate, Traceability, Root Cause Analysis (RCA), Grading Produk (KW1/KW2/Reject), Standar Kanban, Pencegahan Cacat Produk.'],
            ['Instrumen Ukur & Peralatan', 'CMM (Coordinate Measuring Machine) Tingkat Dasar, Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, ESD Tester, Verifikasi Mesin Pengujian, Perawatan Dasar Mesin & Perkakas.'],
            ['Sistem Digital, Software & AI', 'Manufacturing Execution System (MES) Real-Time Reporting, Microsoft Office (Word, Excel, PowerPoint), Canva, PicsArt, Operasional & Integrasi AI (laporan, dokumentasi, dan efisiensi kerja).'],
            ['Kompetensi Kerja (Soft Skills)', 'Komunikasi Efektif, Analisis & Pemecahan Masalah, Ketelitian Tinggi, Manajemen Waktu, Kerja Sama Tim & Mandiri, Adaptabilitas, Presentasi, Etos Kerja Profesional.']
        ],
        langs: [
            ['Bahasa', 'Bahasa Indonesia (Aktif - lisan dan tulisan profesional), Bahasa Inggris (Dasar/Pasif - pemahaman istilah teknis dan SOP).'],
            ['Minat & Aktivitas', 'Touring, Membaca, Sepakbola, Berenang.']
        ]
    },
    en: {
        name: 'AHMAD YAZIDUL JIHAD',
        head: 'EV Battery Specialist | In-Process Quality Control (IPQC) | Final Inspection',
        loc: 'Karawang, West Java, Indonesia',
        phone: '+62 858-8538-0809',
        email: 'yazidulahmad01@gmail.com',
        linkedin: 'https://www.linkedin.com/in/ahmad-yazidul-jihad',
        metaTitle: 'CV Ahmad Yazidul Jihad - EV Battery Specialist (ATS)',
        metaSubject: 'Resume - EV Battery Specialist, IPQC, Quality Control, Final Inspection',
        metaKeywords: 'EV Battery Specialist, IPQC, In-Process Quality Control, Final Inspection, OQC, Outgoing Quality Control, Quality Control, CMM, Coordinate Measuring Machine, MES, Manufacturing Execution System, Kanban, ESD Tester, Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, Traceability, Root Cause Analysis, Automotive Manufacturing, Karawang, Indonesia',
        hSum: 'PROFESSIONAL SUMMARY',
        sum: 'Manufacturing professional with 4 years of solid experience in large-scale production, specializing in Quality Control, In-Process Quality Control (IPQC), Outgoing Quality Control (OQC), and Final Inspection across the electric vehicle battery and automotive component industries. Skilled in operating precision measuring instruments (basic CMM, Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, and ESD Tester), and experienced in real-time quality reporting through MES (Manufacturing Execution System). Focused on accuracy, Kanban standard compliance, root cause analysis, traceability, and defect prevention to ensure production line reliability.',
        hExp: 'WORK EXPERIENCE',
        hSkill: 'TECHNICAL SKILLS & COMPETENCIES',
        hEdu: 'EDUCATION',
        hCert: 'CERTIFICATIONS & AWARDS',
        hLang: 'LANGUAGES & ADDITIONAL INFORMATION',
        eduSch: 'SMK Plus Laboratorium Indonesia',
        eduMaj: 'Light Vehicle Automotive Engineering',
        eduPer: 'July 2019 - June 2022',
        eduLoc: 'Karawang, West Java, Indonesia',
        eduScr: 'Average Score: 83.48',
        skills: [
            ['Quality Control & Process', 'In-Process Quality Control (IPQC), Outgoing Quality Control (OQC), Final Inspection, Visual & Welding Inspection, First-Piece Check, Trouble Reporting, Quality Gate, Traceability, Root Cause Analysis (RCA), Product Grading (KW1/KW2/Reject), Kanban Standards, Defect Prevention.'],
            ['Measuring Instruments & Tools', 'Basic CMM (Coordinate Measuring Machine), Micrometer, Taper Gauge, Torque Wrench, Hydrometer, Thermometer, ESD Tester, Testing Machine Verification, Basic Machine & Tool Maintenance.'],
            ['Digital Systems, Software & AI', 'Manufacturing Execution System (MES) Real-Time Reporting, Microsoft Office (Word, Excel, PowerPoint), Canva, PicsArt, AI Operations & Integration (reporting, documentation, and workflow efficiency).'],
            ['Core Soft Skills', 'Effective Communication, Analytical Thinking & Problem Solving, High Attention to Detail, Time Management, Teamwork & Independent Work, Adaptability, Presentation, Professional Work Ethics.']
        ],
        langs: [
            ['Languages', 'Indonesian (Fluent - professional spoken and written), English (Basic/Passive - technical terminology and SOP comprehension).'],
            ['Interests & Activities', 'Touring, Reading, Football, Swimming.']
        ]
    }
};

// 6. TOAST & CLIPBOARD
function toast(msg, isErr = false) {
    const c = $('toastContainer');
    if (!c) return;
    const el = document.createElement('div');
    el.className = `toast-enter pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-xs font-medium ${isErr ? 'bg-rose-600 text-white border-rose-500' : 'bg-slate-900 dark:bg-sky-600 text-white border-slate-700 dark:border-sky-500'}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-white/90 shrink-0"></span><span>${esc(msg)}</span>`;
    c.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(8px)';
        el.style.transition = '.25s';
        setTimeout(() => el.remove(), 260);
    }, 2800);
}

function setCopyBtnState(btn, copied) {
    if (!btn) return;
    btn.classList.toggle('is-copied', copied);
    const path = copied
        ? '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>'
        : '<path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>';
    const label = copied ? UI[LANG].dyn.copied : UI[LANG]['btn.copy'];
    btn.innerHTML = `<svg class="w-3.5 h-3.5 shrink-0" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="${copied ? '2.5' : '2'}">${path}</svg><span data-i18n="btn.copy">${esc(label)}</span>`;
}

function copyVal(val, kind, btn) {
    const d = UI[LANG].dyn;
    const lbl = kind === 'email' ? d.lblEmail : d.lblPhone;
    const done = () => {
        setCopyBtnState(btn, true);
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => setCopyBtnState(btn, false), 2000);
        toast(d.copyOk(lbl));
    };
    let ok = false;
    try {
        const t = document.createElement('textarea');
        t.value = val;
        t.setAttribute('readonly', '');
        t.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.appendChild(t);
        t.select();
        ok = document.execCommand('copy');
        t.remove();
    } catch {}
    if (ok) return done();
    navigator.clipboard?.writeText
        ? navigator.clipboard.writeText(val).then(done).catch(() => toast(d.copyManual(val), true))
        : toast(d.copyManual(val), true);
}

// 7. MODAL & TAB HELPERS
function tgModal(id, on) {
    const m = $(id);
    if (!m) return;
    m.classList.toggle('hidden', !on);
    m.classList.toggle('flex', on);
    m.style.display = on ? 'flex' : 'none';
    if (on) {
        m.scrollTop = 0;
        const b = m.querySelector('.modal-box');
        if (b) b.scrollTop = 0;
    } else {
        if (id === 'experienceModal') activeExpId = null;
        if (id === 'certPreviewModal') activeCertId = null;
    }
    document.documentElement.style.overflow = '';
    document.body.style.overflow = on ? 'hidden' : '';
}

const setTab = (bs, act, cls) => bs.forEach(b => { b.className = `${cls} ${b === act ? TAB_ON : TAB_OFF}`; });

// 8. RENDER PENGALAMAN, KEAHLIAN, & SERTIFIKASI
function renderExp(f = currentExpFilter) {
    currentExpFilter = f;
    const el = $('experienceList');
    if (!el) return;
    const d = UI[LANG].dyn;
    const items = f === 'all' ? EXP : EXP.filter(x => x.sec === f);
    if (!items.length) {
        el.innerHTML = `<div class="${CARD} p-6 text-sm text-slate-500 dark:text-slate-400">${esc(d.emptyExp)}</div>`;
        return;
    }
    el.innerHTML = items.map(e => `
        <article role="button" tabindex="0" data-exp-id="${esc(e.id)}"
            class="${CARD} group p-5 sm:p-7 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
            <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div class="space-y-2.5 flex-1">
                    <div class="flex flex-wrap items-center gap-2 text-xs">
                        <span class="px-2.5 py-0.5 rounded-md font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700">${esc(pick(e.lbl))}</span>
                        ${e.act ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70"><span class="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"></span><span>${esc(d.active)}</span></span>` : ''}
                        <span class="font-mono text-slate-500 dark:text-slate-400">${esc(pick(e.period))}</span>
                    </div>
                    <div>
                        <h3 class="font-sans text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">${esc(e.co)}</h3>
                        <p class="text-sm font-semibold text-sky-700 dark:text-sky-400 mt-0.5">${esc(pick(e.role))}</p>
                    </div>
                    <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">${esc(pick(e.sum))}</p>
                    <div class="flex flex-wrap gap-2 pt-1">${pick(e.tags).map(t => `<span class="${PILL}">${esc(t)}</span>`).join('')}</div>
                </div>
                <div class="shrink-0 flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200/70 dark:border-sky-800/60 text-xs font-semibold text-sky-700 dark:text-sky-300 group-hover:bg-sky-600 group-hover:border-sky-600 group-hover:text-white transition-all">
                        <span>${esc(d.expDetail)}</span><span>→</span>
                    </span>
                </div>
            </div>
        </article>
    `).join('');
}

function openExp(id) {
    const e = EXP.find(x => x.id === id);
    const el = $('modalContent');
    if (!e || !el) return;
    activeExpId = id;
    el.innerHTML = `
        <div class="pr-8 space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="px-2.5 py-0.5 rounded-md font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700">${esc(pick(e.lbl))}</span>
                <span class="font-mono text-slate-500 dark:text-slate-400">${esc(pick(e.period))}</span>
            </div>
            <h3 id="modalTitle" class="font-sans text-xl font-bold text-slate-900 dark:text-white leading-snug">${esc(e.co)}</h3>
            <p class="text-sm font-semibold text-sky-700 dark:text-sky-400">${esc(pick(e.role))}</p>
        </div>
        <div class="space-y-5">
            ${pick(e.grp).map(g => `
                <div class="space-y-2.5">
                    <h4 class="font-sans text-sm font-bold text-slate-900 dark:text-white">${esc(g.h)}</h4>
                    <ul class="space-y-2.5">
                        ${g.b.map(b => `<li class="flex gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-sky-700 dark:bg-sky-400 shrink-0"></span><span>${esc(b)}</span></li>`).join('')}
                    </ul>
                </div>
            `).join('')}
        </div>
    `;
    tgModal('experienceModal', true);
}

function renderSkills(c = currentSkillCat) {
    currentSkillCat = c;
    const el = $('skillsGrid');
    if (!el) return;
    const items = c === 'all' ? SKILLS : SKILLS.filter(x => x.c === c);
    el.innerHTML = items.map(s => `
        <article class="${CARD} p-5 flex flex-col gap-3.5">
            <div class="flex items-start justify-between gap-3">
                <div class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">${s.i}</div>
                <span class="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-[10px] font-semibold text-slate-600 dark:text-slate-300 shrink-0">${esc(pick(s.tg))}</span>
            </div>
            <div class="space-y-1.5">
                <h3 class="font-sans text-[15px] font-bold text-slate-900 dark:text-white leading-snug">${esc(pick(s.t))}</h3>
                <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">${esc(pick(s.d))}</p>
            </div>
        </article>
    `).join('');
}

function renderCerts() {
    const el = $('certificationsContainer');
    if (!el) return;
    const d = UI[LANG].dyn;
    el.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            ${CERTS.map(c => {
                const s = CST[c.tp] || CST.pkl;
                return `
                    <article role="button" tabindex="0" data-cert-id="${esc(c.id)}"
                        class="${CARD} group p-5 sm:p-6 flex flex-col h-full gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
                        <div class="flex items-start justify-between gap-3">
                            <div class="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${s.ib}">${s.ic}</div>
                            <div class="flex flex-col items-end gap-1 shrink-0">
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] font-semibold ${s.bb}">${esc(pick(c.bdg))}</span>
                                <span class="font-mono text-[11px] text-slate-500 dark:text-slate-400">${esc(c.yr)}</span>
                            </div>
                        </div>
                        <div class="flex flex-col flex-1 gap-2">
                            <span class="text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">${esc(pick(c.cat))}</span>
                            <h3 class="font-sans text-[15px] font-bold text-slate-900 dark:text-white leading-snug group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">${esc(pick(c.t))}</h3>
                            <p class="text-xs font-medium text-slate-700 dark:text-slate-300">${esc(c.iss)}</p>
                            <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">${esc(pick(c.sum))}</p>
                            <p class="font-mono text-[11px] text-slate-400 dark:text-slate-500 break-all pt-1">${esc(c.ref)}</p>
                        </div>
                        <div class="pt-3.5 mt-auto border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-sky-700 dark:text-sky-400">
                            <span>${esc(d.certDetail)}</span><span class="group-hover:translate-x-0.5 transition-transform">→</span>
                        </div>
                    </article>
                `;
            }).join('')}
        </div>
    `;
}

function openCert(id) {
    const c = CERTS.find(x => x.id === id);
    const el = $('certPreviewContent');
    if (!c || !el) return;
    activeCertId = id;
    const d = UI[LANG].dyn;
    el.innerHTML = `
        <div class="pr-8 space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="font-medium px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700">${esc(pick(c.cat))}</span>
                <span class="font-mono text-slate-500 dark:text-slate-400">${esc(pick(c.per))}</span>
            </div>
            <h3 id="certPreviewTitle" class="font-sans text-xl font-bold text-slate-900 dark:text-white leading-snug pt-1">${esc(pick(c.t))}</h3>
            <p class="text-sm font-medium text-slate-600 dark:text-slate-300">${esc(c.iss)}</p>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/60 p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800 text-xs">
                <div>
                    <div class="text-slate-500 dark:text-slate-400">${esc(d.awarded)}</div>
                    <div class="text-sm font-bold text-slate-900 dark:text-white mt-0.5">${esc(c.rec)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400">${esc(c.ext)}</div>
                </div>
                <div class="sm:text-right">
                    <div class="inline-flex items-center px-2.5 py-1 rounded-md bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-800/70 text-[11px] font-semibold text-sky-800 dark:text-sky-300">${esc(pick(c.bdg))}</div>
                    <div class="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">Ref: ${esc(c.ref)}</div>
                </div>
            </div>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${esc(pick(c.sum))}</p>
            <ul class="space-y-2 pt-1">
                ${pick(c.det).map(l => `<li class="flex gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-sky-700 dark:bg-sky-400 shrink-0"></span><span>${esc(l)}</span></li>`).join('')}
            </ul>
            <div class="pt-4 mt-2 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                ${pick(c.sig).map(s => `<div><div class="font-semibold text-slate-900 dark:text-white">${esc(s[0])}</div><div class="text-slate-500 dark:text-slate-400 mt-0.5">${esc(s[1])}</div></div>`).join('')}
            </div>
            <div class="text-[11px] font-mono text-slate-400 dark:text-slate-500 pt-1">${esc(d.issuedIn)} ${esc(pick(c.loc))}</div>
        </div>
    `;
    tgModal('certPreviewModal', true);
}

// 9. ALIH BAHASA (ID | EN)
function syncLangButtons() {
    const dOn = 'lang-btn px-2 sm:px-2.5 h-full rounded-[9px] text-[10.5px] sm:text-[11px] font-bold tracking-wide bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm cursor-pointer transition-all';
    const dOff = 'lang-btn px-2 sm:px-2.5 h-full rounded-[9px] text-[10.5px] sm:text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-all';
    const mOn = 'lang-btn-mobile px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm cursor-pointer transition-all';
    const mOff = 'lang-btn-mobile px-2.5 py-1 rounded-md text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 cursor-pointer transition-all';

    document.querySelectorAll('.lang-btn').forEach(b => {
        const on = b.dataset.langBtn === LANG;
        b.className = on ? dOn : dOff;
        b.setAttribute('aria-pressed', String(on));
    });
    document.querySelectorAll('.lang-btn-mobile').forEach(b => {
        const on = b.dataset.langBtn === LANG;
        b.className = on ? mOn : mOff;
        b.setAttribute('aria-pressed', String(on));
    });
}

function applyLanguage(lang, notify = false) {
    LANG = lang === 'en' ? 'en' : 'id';
    const dict = UI[LANG];
    document.documentElement.lang = LANG;
    document.title = dict.metaTitle;
    $('metaDescription')?.setAttribute('content', dict.metaDesc);
    try { localStorage.setItem('ayj-lang', LANG); } catch {}

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.getAttribute('data-i18n');
        if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const k = el.getAttribute('data-i18n-html');
        if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const k = el.getAttribute('data-i18n-ph');
        if (dict[k] !== undefined) el.setAttribute('placeholder', dict[k]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const k = el.getAttribute('data-i18n-aria');
        if (dict[k] !== undefined) el.setAttribute('aria-label', dict[k]);
    });

    const sel = $('contactTopic');
    if (sel && Array.isArray(dict.topics)) {
        const idx = sel.selectedIndex >= 0 ? sel.selectedIndex : 0;
        sel.innerHTML = dict.topics.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
        sel.selectedIndex = Math.min(idx, dict.topics.length - 1);
    }

    document.querySelectorAll('.copy-btn-pro').forEach(b => {
        if (b.classList.contains('is-copied')) setCopyBtnState(b, true);
    });

    syncLangButtons();
    renderExp(currentExpFilter);
    renderSkills(currentSkillCat);
    renderCerts();

    if (activeExpId) openExp(activeExpId);
    if (activeCertId) openCert(activeCertId);

    if (notify) toast(dict.dyn.langSwitched);
}

// 10. UNDUH CV PDF 100% ATS-FRIENDLY (LINEAR 1-KOLOM, TANPA TABEL/GAMBAR)
function downloadCV() {
    const d = UI[LANG].dyn;
    const cv = CV[LANG];
    if (!window.jspdf?.jsPDF) return toast(d.pdfLoading, true);
    try {
        const doc = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
        const pw = doc.internal.pageSize.getWidth();
        const ph = doc.internal.pageSize.getHeight();
        const mx = 42;
        const mt = 42;
        const mb = 42;
        const cw = pw - mx * 2;
        let y = mt;

        if (typeof doc.setProperties === 'function') {
            doc.setProperties({
                title: cv.metaTitle,
                subject: cv.metaSubject,
                author: 'Ahmad Yazidul Jihad',
                keywords: cv.metaKeywords,
                creator: 'Ahmad Yazidul Jihad - ATS Resume PDF'
            });
        }

        const brk = need => { if (y + need > ph - mb) { doc.addPage(); y = mt; } };

        const secHdr = t => {
            brk(52);
            y += 4;
            doc.setFont('helvetica', 'bold').setFontSize(10).setTextColor(15, 61, 102);
            doc.text(pTxt(t), mx, y);
            y += 4.5;
            doc.setDrawColor(15, 61, 102).setLineWidth(0.75).line(mx, y, pw - mx, y);
            y += 13;
        };

        const drawBullet = (raw, plain = false) => {
            const clean = pTxt(raw);
            doc.setFont('helvetica', 'normal').setFontSize(8.9).setTextColor(30, 41, 59);
            const ls = doc.splitTextToSize(clean, cw - 10);
            const lh = 1.32;
            const step = 8.9 * lh;
            brk(ls.length * step + 3);
            const out = plain ? ls : ls.map((ln, idx) => (idx === 0 ? `- ${ln}` : `  ${ln}`));
            doc.text(out, mx, y, { lineHeightFactor: lh });
            y += ls.length * step + 2.6;
        };

        const drawKV = (l, v) => {
            const txt = pTxt(`${l}: ${v}`);
            doc.setFont('helvetica', 'normal').setFontSize(8.9).setTextColor(30, 41, 59);
            const ls = doc.splitTextToSize(txt, cw);
            const lh = 1.34;
            const step = 8.9 * lh;
            brk(ls.length * step + 4);
            doc.text(ls, mx, y, { lineHeightFactor: lh });
            y += ls.length * step + 4;
        };

        // Header Kontak (1 kolom, tautan email & LinkedIn aktif)
        doc.setFont('helvetica', 'bold').setFontSize(17.5).setTextColor(15, 23, 42);
        doc.text(pTxt(cv.name), mx, y);
        y += 15;

        doc.setFont('helvetica', 'bold').setFontSize(9.8).setTextColor(15, 61, 102);
        doc.text(pTxt(cv.head), mx, y);
        y += 13;

        doc.setFont('helvetica', 'normal').setFontSize(8.8).setTextColor(51, 65, 85);
        const seg = `${pTxt(cv.loc)}  |  ${pTxt(cv.phone)}  |  `;
        doc.text(seg, mx, y);
        const ex = mx + doc.getTextWidth(seg);
        doc.setTextColor(15, 61, 102);
        typeof doc.textWithLink === 'function'
            ? doc.textWithLink(cv.email, ex, y, { url: `mailto:${cv.email}` })
            : doc.text(cv.email, ex, y);
        y += 12;

        doc.setTextColor(51, 65, 85);
        const lip = 'LinkedIn: ';
        doc.text(lip, mx, y);
        const lix = mx + doc.getTextWidth(lip);
        doc.setTextColor(15, 61, 102);
        typeof doc.textWithLink === 'function'
            ? doc.textWithLink(cv.linkedin, lix, y, { url: cv.linkedin })
            : doc.text(cv.linkedin, lix, y);
        y += 9;

        doc.setDrawColor(15, 23, 42).setLineWidth(1.1).line(mx, y, pw - mx, y);
        y += 12;

        // Ringkasan Profesional
        secHdr(cv.hSum);
        doc.setFont('helvetica', 'normal').setFontSize(9).setTextColor(30, 41, 59);
        const sl = doc.splitTextToSize(pTxt(cv.sum), cw);
        doc.text(sl, mx, y, { lineHeightFactor: 1.35 });
        y += sl.length * (9 * 1.35) + 6;

        // Pengalaman Kerja (baris terpisah agar zero column collision)
        secHdr(cv.hExp);
        EXP.forEach(e => {
            brk(70);
            doc.setFont('helvetica', 'bold').setFontSize(9.8).setTextColor(15, 23, 42);
            doc.text(pTxt(pick(e.role)), mx, y);
            y += 12;

            doc.setFont('helvetica', 'bold').setFontSize(9.1).setTextColor(15, 61, 102);
            doc.text(pTxt(e.co), mx, y);
            y += 11.5;

            doc.setFont('helvetica', 'normal').setFontSize(8.5).setTextColor(71, 85, 105);
            doc.text(pTxt(pick(e.period)), mx, y);
            y += 12.5;

            const grps = pick(e.grp);
            grps.forEach(g => {
                if (grps.length > 1) {
                    brk(32);
                    doc.setFont('helvetica', 'bold').setFontSize(8.9).setTextColor(30, 41, 59);
                    doc.text(pTxt(g.h), mx, y);
                    y += 11.5;
                }
                g.b.forEach(it => drawBullet(it));
                y += 2;
            });
            y += 5;
        });

        // Keahlian Teknis & Kompetensi (format inline bebas tabel)
        secHdr(cv.hSkill);
        cv.skills.forEach(([l, v]) => drawKV(l, v));
        y += 3;

        // Pendidikan
        secHdr(cv.hEdu);
        brk(42);
        doc.setFont('helvetica', 'bold').setFontSize(9.6).setTextColor(15, 23, 42);
        doc.text(pTxt(cv.eduSch), mx, y);
        y += 12;
        doc.setFont('helvetica', 'bold').setFontSize(9).setTextColor(15, 61, 102);
        doc.text(pTxt(cv.eduMaj), mx, y);
        y += 11.5;
        doc.setFont('helvetica', 'normal').setFontSize(8.6).setTextColor(71, 85, 105);
        doc.text(pTxt(`${cv.eduPer} | ${cv.eduLoc} | ${cv.eduScr}`), mx, y);
        y += 14;

        // Sertifikasi & Penghargaan
        secHdr(cv.hCert);
        CERTS.forEach(c => {
            brk(34);
            doc.setFont('helvetica', 'bold').setFontSize(9).setTextColor(15, 23, 42);
            const tl = doc.splitTextToSize(pTxt(`${pick(c.t)} (${c.yr})`), cw);
            doc.text(tl, mx, y, { lineHeightFactor: 1.28 });
            y += tl.length * (9 * 1.28) + 1.5;

            drawBullet(`${c.iss} | Ref: ${c.ref} | ${pick(c.sum)}`, true);
            y += 2.5;
        });

        // Bahasa & Informasi Tambahan
        secHdr(cv.hLang);
        cv.langs.forEach(([l, v]) => drawKV(l, v));

        const tot = doc.internal.getNumberOfPages();
        for (let i = 1; i <= tot; i++) {
            doc.setPage(i);
            doc.setFont('helvetica', 'normal').setFontSize(7.8).setTextColor(100, 116, 139);
            doc.text(pTxt(`${d.cvFooter} | ${d.cvPageLbl(i, tot)}`), pw - mx, ph - 22, { align: 'right' });
        }

        doc.save(d.cvFile);
        toast(d.pdfOk(d.cvFile));
    } catch {
        toast(d.pdfErr, true);
    }
}

// 11. INISIALISASI EVENT & SCROLLSPY
function init() {
    $('themeToggleBtn')?.addEventListener('click', () => {
        const d = document.documentElement.classList.toggle('dark');
        try { localStorage.setItem('ayj-theme', d ? 'dark' : 'light'); } catch {}
    });

    ['downloadCvBtn', 'downloadCvBtnMobile', 'downloadCvFooterBtn'].forEach(id => $(id)?.addEventListener('click', downloadCV));

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-lang-btn');
            if (target && target !== LANG) applyLanguage(target, true);
        });
    });

    const mb = $('mobileMenuBtn');
    const mm = $('mobileMenu');
    const setM = o => {
        if (!mm) return;
        mm.classList.toggle('hidden', !o);
        mb?.setAttribute('aria-expanded', String(o));
        $('menuIconOpen')?.classList.toggle('hidden', o);
        $('menuIconClose')?.classList.toggle('hidden', !o);
    };
    mb?.addEventListener('click', () => setM(mm.classList.contains('hidden')));
    document.querySelectorAll('.mobile-nav-link').forEach(a => a.addEventListener('click', () => setM(false)));

    const eb = document.querySelectorAll('.exp-filter-btn');
    const sb = document.querySelectorAll('.skill-tab-btn');
    eb.forEach(b => b.addEventListener('click', () => { setTab(eb, b, 'exp-filter-btn'); renderExp(b.dataset.filter || 'all'); }));
    sb.forEach(b => b.addEventListener('click', () => { setTab(sb, b, 'skill-tab-btn'); renderSkills(b.dataset.skillcat || 'all'); }));

    const bind = (id, at, fn) => {
        const e = $(id);
        if (!e) return;
        e.addEventListener('click', v => {
            const k = v.target?.closest?.(`[${at}]`);
            if (k) fn(k.getAttribute(at));
        });
        e.addEventListener('keydown', v => {
            if (v.key !== 'Enter' && v.key !== ' ') return;
            const k = v.target?.closest?.(`[${at}]`);
            if (k) { v.preventDefault(); fn(k.getAttribute(at)); }
        });
    };
    bind('experienceList', 'data-exp-id', openExp);
    bind('certificationsContainer', 'data-cert-id', openCert);

    document.querySelectorAll('[data-copy]').forEach(b => {
        b.addEventListener('click', () => copyVal(b.dataset.copy, b.dataset.copyKind || 'email', b));
    });

    const buildMsg = () => {
        const d = UI[LANG].dyn;
        const n = ($('senderName')?.value || '').trim();
        const co = ($('senderCompany')?.value || '').trim();
        const tp = ($('contactTopic')?.value || '').trim();
        const ms = ($('senderMessage')?.value || '').trim();
        if (!n || !ms) {
            toast(d.formReq, true);
            return null;
        }
        return { tp, body: `${d.greeting}\n\n${d.fName}: ${n}${co ? `\n${d.fCo}: ${co}` : ''}\n${d.fSubj}: ${tp}\n\n${ms}` };
    };

    $('contactForm')?.addEventListener('submit', e => {
        e.preventDefault();
        const p = buildMsg();
        if (!p) return;
        window.open(`https://wa.me/6285885380809?text=${encodeURIComponent(p.body)}`, '_blank', 'noopener,noreferrer');
        toast(UI[LANG].dyn.openWa);
    });

    $('sendEmailBtn')?.addEventListener('click', () => {
        const p = buildMsg();
        if (!p) return;
        location.href = `mailto:yazidulahmad01@gmail.com?subject=${encodeURIComponent(p.tp)}&body=${encodeURIComponent(p.body)}`;
        toast(UI[LANG].dyn.openMail);
    });

    $('closeModalBtn')?.addEventListener('click', () => tgModal('experienceModal', false));
    $('closeCertPreviewBtn')?.addEventListener('click', () => tgModal('certPreviewModal', false));
    ['experienceModal', 'certPreviewModal'].forEach(id => {
        $(id)?.addEventListener('click', e => { if (e.target.id === id) tgModal(id, false); });
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            tgModal('experienceModal', false);
            tgModal('certPreviewModal', false);
        }
    });

    if ($('currentYear')) $('currentYear').textContent = String(new Date().getFullYear());

    const navs = document.querySelectorAll('[data-nav]');
    const secs = ['beranda', 'pengalaman', 'keahlian', 'sertifikasi', 'pendidikan', 'kontak'];
    const bar = $('scrollProgressBar');
    const onScroll = () => {
        if (bar) {
            const h = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.width = `${h > 0 ? Math.min(100, Math.max(0, (scrollY / h) * 100)) : 0}%`;
        }
        let cur = 'beranda';
        secs.forEach(s => {
            const el = $(s);
            if (el && el.getBoundingClientRect().top <= 130) cur = s;
        });
        navs.forEach(n => { n.className = n.dataset.nav === cur ? NAV_ON : NAV_OFF; });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

function boot() {
    let savedLang = 'id';
    try {
        const s = localStorage.getItem('ayj-lang');
        if (s === 'en' || s === 'id') savedLang = s;
    } catch {}
    [() => applyLanguage(savedLang, false), init].forEach(fn => {
        try { fn(); } catch (err) { console.error(err); }
    });
}

boot();