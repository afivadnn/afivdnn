/**
 * BPSDA PREMIUM SYSTEM - MULTI-LEVEL (RECURSIVE)
 * Support Infinite Nesting Menus, Custom Icons, & Mixed Content (Image+Table)
 */

// ==========================================
// 1. ICON LIBRARY (DIPERLENGKAP)
// ==========================================
const iconLibrary = {
    // Navigasi & Umum
    'map': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    'map-pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    
    // Data & Statistik
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    'bar-chart': '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    'trending-up': '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    'activity': '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    'calendar': '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    
    // Kantor & Dokumen
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>',
    'folder': '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    'clipboard': '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>',
    'inbox': '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    'send': '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    'users': '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'briefcase': '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    'hierarchy': '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M5 17v-4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"/><line x1="12" y1="7" x2="12" y2="11"/>',
    
    // Infrastruktur & Alam
    'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    'box': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    'layout': '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
    'tool': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    'settings': '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    
    // Cuaca, Air & Bencana
    'wind': '<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>',
    'cloud-rain': '<line x1="16" y1="13" x2="16" y2="21"/><line x1="8" y1="13" x2="8" y2="21"/><line x1="12" y1="15" x2="12" y2="23"/><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/>',
    'droplet': '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
    'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    'alert-triangle': '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    'radio': '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>',
    
    // Lainnya
    'info': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    'package': '<line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
};

const getIcon = (name) => iconLibrary[name] || iconLibrary['box'];


// Daftar 13 Daerah Irigasi
const daftarDI = [
    'Andongbang', 'Arca', 'Banjaran', 'Bodag', 'Buniayu', 'Cijalu', 
    'Cilemeuh', 'Dwicupaksari', 'Pribadi', 'Kalisapi', 'Kebasen', 'Krenceng', 'Piasa'
];

const korpokla = [
    'Serayu', 'Tajum', 'Singomerto', 'Banjarcahyana'
];

// Fungsi Helper untuk Menu D.I.
const getMenusForDI = (di_id) => {
    const content = dbContent[di_id] || dbContent['default'];

    return [
        { 
            id: 'data_irigasi', label: 'Data Irigasi', icon: 'database',
            subMenus: [
                { 
                    id: 'peta_irigasi', 
                    label: 'Peta Irigasi', 
                    icon: 'map', 
                    customImage: content.peta_img, 
                    customData: content.peta_data,
                    mapsUrl: content.maps_url
                },
                { id: 'sistem_irigasi', label: 'Sistem Irigasi', icon: 'layers', customHtml: content.sistem_irigasi_html },
                { 
                    id: 'skema_bangunan', 
                    label: 'Skema Bangunan', 
                    icon: 'layout', // Skema Layout
                    customImage: content.skema_img,
                    customData: content.skema_data
                },
                { id: 'inventaris_bangunan', label: 'Inventaris Bangunan', icon: 'box' },
                { id: 'intek_irigasi', label: 'Intek Irigasi', icon: 'target' } 
            ]
        },
        { 
            id: 'pola_tanam', label: 'Pola Tanam', icon: 'calendar',
            subMenus: [
                { id: 'rencana_tanam', label: 'Rencana Tanam', icon: 'file-text' },
                { 
                    id: 'realisasi_tanam', 
                    label: 'Realisasi Tanam', 
                    icon: 'check-circle',
                    customData: content.data_tanam 
                }
            ]
        },
        { 
            id: 'realisasi_tanam_menu', label: 'Realisasi Tanam', icon: 'check-circle',
            subMenus: [
                { id: 'bagan_realisasi', label: 'Bagan Realisasi', icon: 'bar-chart' },
                { id: 'data_realisasi', label: 'Data Realisasi', icon: 'database' }
            ]
        },
        { 
            id: 'produktivitas', label: 'Produktivitas', icon: 'trending-up',
            subMenus: [
                { id: 'hasil_pertanian', label: 'Hasil Pertanian', icon: 'package' },
                { id: 'realisasi_prod', label: 'Realisasi Tanam', icon: 'check-circle' },
                { id: 'indeks_pertanaman', label: 'Indeks Pertanaman', icon: 'activity' }
            ]
        },
        { 
            id: 'iksi', label: 'IKSI & Kondisi Fisik', icon: 'activity',
            subMenus: [
                { id: 'sistem_irigasi_iksi', label: 'Sistem Irigasi', icon: 'layers' }
            ]
        },
        { 
            id: 'inventarisasi_tanaman', label: 'Inventarisasi Tanaman', icon: 'clipboard',
            subMenus: [
                { id: 'kerusakan_irigasi', label: 'Kerusakan Irigasi', icon: 'alert-triangle' }
            ]
        }
    ];
};

const diThumbnails = {
    'andongbang': './img_bendung/bendung andongbang.jpg', 
    'arca': './img_bendung/bendung arca.jpg',
    'banjaran': './img_bendung/banjaran.jpg',
    'bodag': './img_bendung/bendung bodag.jpg',
    'buniayu': './img_bendung/bendung buniayu.jpg',
    'cijalu': './img_bendung/bendung cijalu.jpg',
    'cilemeuh': './img_bendung/bendung cilemeuh.jpg',
    'dwicupaksari': './img_bendung/bendung cupak.jpg',
    'pribadi': './img_bendung/bendung pribadi.jpg',
    'kalisapi': './img_bendung/bendung kalsap.jpg',
    'kebasen': './img_bendung/bendung kebasen.jpg',
    'krenceng': './img_bendung/bendung krenceng.jpg',
    'piasa': './img_bendung/bendung piasa.jpg',

    //DI Pusat
    'serayu': './img_bendung/bendung serayu.jpg',
    'tajum': './img_bendung/bendung tajum.jpg',
    'singomerto': './img_bendung/bendung singomerto.jpg',
    'banjarcahyana': './img_bendung/bendung bc.jpg'

};
const defaultDiImg = 'https://placehold.co/400x250/e2e8f0/64748b?text=No+Image';

const generateDIMenus = () => {
    return daftarDI.map((nama) => {
        const cleanID = nama.toLowerCase().replace(/\s+/g, '_');
        
        // Ambil gambar dari mapping, atau pakai default
        const imgUrl = diThumbnails[cleanID] || defaultDiImg;

        return {
            id: cleanID,
            label: `D.I. ${nama}`,
            // Masukkan properti image
            image: imgUrl, 
            // Icon tetap ada sebagai fallback (opsional)
            icon: 'map-pin',
            subMenus: getMenusForDI(cleanID) 
        };
    });
};

// Fungsi Generator Menu TP-OP (Agar bisa inject gambar & tabel)
const getMenusForTPOP = (tpop_id) => {
    // Ambil data dari dbContent berdasarkan ID (misal: 'tr_serayu')
    const content = dbContent[tpop_id] || dbContent['default'];

    return [
        { 
            id: 'data_irigasi', label: 'Data Irigasi', icon: 'database',
            subMenus: [
                { 
                    id: 'peta_irigasi', 
                    label: 'Peta Irigasi', 
                    icon: 'map',
                    // === INJECT DATA DI SINI ===
                    customImage: content.peta_img, 
                    customData: content.peta_data,
                    mapsUrl: content.maps_url
                    // ===========================
                },
                { id: 'sistem_irigasi', label: 'Sistem Irigasi', icon: 'layers' , customHtml: content.sistem_irigasi_html},
                { id: 'skema_bangunan', label: 'Skema Bangunan', icon: 'layout' },
                { id: 'inventaris_bangunan', label: 'Inventaris Bangunan', icon: 'box' },
                { id: 'intek_irigasi', label: 'Intek Irigasi', icon: 'target' } 
            ]
        },
        { 
            id: 'pola_tanam', label: 'Pola Tanam', icon: 'calendar',
            subMenus: [
                { id: 'rencana_tanam', label: 'Rencana Tanam', icon: 'file-text' },
                { id: 'realisasi_tanam', label: 'Realisasi Tanam', icon: 'check-circle' }
            ]
        },
        { 
            id: 'realisasi_tanam_menu', label: 'Realisasi Tanam', icon: 'check-circle',
            subMenus: [
                { id: 'bagan_realisasi', label: 'Bagan Realisasi', icon: 'bar-chart' },
                { id: 'data_realisasi', label: 'Data Realisasi', icon: 'database' }
            ]
        },
        { 
            id: 'produktivitas', label: 'Produktivitas', icon: 'trending-up',
            subMenus: [
                { id: 'hasil_pertanian', label: 'Hasil Pertanian', icon: 'package' },
                { id: 'realisasi_prod', label: 'Realisasi Tanam', icon: 'check-circle' },
                { id: 'indeks_pertanaman', label: 'Indeks Pertanaman', icon: 'activity' }
            ]
        },
        { 
            id: 'iksi', label: 'IKSI & Kondisi Fisik', icon: 'activity',
            subMenus: [
                { id: 'sistem_irigasi_iksi', label: 'Sistem Irigasi', icon: 'layers' }
            ]
        },
        { 
            id: 'inventarisasi_tanaman', label: 'Inventarisasi Tanaman', icon: 'clipboard',
            subMenus: [
                { id: 'kerusakan_irigasi', label: 'Kerusakan Irigasi', icon: 'alert-triangle' }
            ]
        }
    ];
};

// ==========================================
// 3. DATABASE CONFIGURATION (NESTED)
// ==========================================
const db = {
    // === OP (OPERASI & PEMELIHARAAN) ===
    op: {
        id: 'op',
        title: 'OP',
        fullName: 'Operasi & Pemeliharaan',
        desc: 'Manajemen 13 Daerah Irigasi & Infrastruktur.',
        theme: 'op',
        icon: iconLibrary['settings'], // Icon Gear/Pengaturan
        subMenus: generateDIMenus() 
    },

    // === DALGUNA (PENGENDALIAN & PENGGUNAAN) ===
    dalguna: {
        id: 'dalguna',
        title: 'DALGUNA',
        fullName: 'Pengendalian & Penggunaan',
        desc: 'Perijinan, Rekomtek & Kebencanaan.',
        theme: 'dalguna',
        icon: iconLibrary['shield'], // Icon Perisai/Kontrol
        subMenus: [
            { 
                id: 'inv_bencana', label: 'Inventarisasi Bencana', icon: 'alert-triangle',
                subMenus: [
                    { 
                        id: 'kejadianBencana', label: 'Kejadian Bencana', icon: 'zap', // Icon Petir
                        subMenus: [
                            { id: '2020', label: '2020', icon: 'calendar' },
                            { id: '2023', label: '2023 ', icon: 'calendar' },
                            { id: '2024', label: '2024 ', icon: 'check-circle' }
                        ]
                    },                  
                    { id: 'penangananBencana', label: 'Penanganan Bencana', icon: 'tool' } // Icon Alat/Perbaikan
                ]
            },
            { 
                id: 'hidrologi', label: 'Hidrologi', icon: 'droplet', // Icon Air
                subMenus: [
                    { id: 'debit', label: 'Debit Air', icon: 'trending-up' },
                    { id: 'pdab', label: 'PDAB', icon: 'database' },
                    { id: 'curah_hujan', label: 'Curah Hujan', icon: 'cloud-rain' },
                    { id: 'kualitas_air', label: 'Kualitas Air', icon: 'droplet' }
                ]
            },
            { id: 'perizinan', label: 'Perizinan', icon: 'file-text' },
            { id: 'tata_ruang', label: 'Tata Ruang', icon: 'map' },
            { id: 'rawanBencana', label: 'Daerah Rawan Bencana', icon: 'alert-triangle' },
        ]
    },

    // === TU (TATA USAHA) ===
    tu: {
        id: 'tu',
        title: 'TATA USAHA',
        fullName: 'Tata Usaha & Kepegawaian',
        desc: 'Administrasi, Kepegawaian & Aset.',
        theme: 'tu',
        icon: iconLibrary['briefcase'], // Icon Tas Kerja/Kantor
        subMenus: [
            { id: 'pegawai', label: 'Data Pegawai', icon: 'users' },
            { id: 'profil', label: 'Profil Balai', icon: 'info' },
            { id: 'barang', label: 'Inventarisasi Barang', icon: 'package' },
            { id: 'struktur', label: 'Struktur Organisasi', icon: 'hierarchy' } // Icon Struktur
        ]
    },

 // === TP-OP ===
    tp_op: {
        id: 'tp_op',
        title: 'TP-OP',
        fullName: 'Tugas Pembantuan OP',
        desc: 'Administrasi, Kepegawaian & Aset.',
        theme: 'tp_op',
        icon: iconLibrary['clipboard'], 
        
        subMenus: korpokla.map(nama => {
            const cleanID = nama.toLowerCase().replace(/\s+/g, '_');
            const fullID = `tr_${cleanID}`; // ID menjadi tr_serayu, tr_tajum, dll
            
            // Ambil thumbnail untuk menu utama TP-OP (Kartu Foto)
            const imgUrl = diThumbnails[cleanID] || 'https://placehold.co/400x250/e2e8f0/64748b?text=No+Image';

            return {
                id: fullID,
                label: `${nama}`,
                image: imgUrl, 
                icon: 'map-pin',
                // PANGGIL FUNGSI GENERATOR BARU DI SINI
                subMenus: getMenusForTPOP(fullID) 
            };
        })
    },

    // === PETA GIS ===
    peta: {
        id: 'peta',
        title: 'PETA LIVE',
        fullName: 'Sistem Informasi Geografis',
        desc: 'Peta Tematik & Sebaran Aset.',
        theme: 'peta',
        icon: iconLibrary['globe'], // Icon Globe
        isMapParent: true,
        subMenus: [
            { id: 'map_irigasi', label: 'Peta Irigasi', icon: 'map' , url:'https://www.google.co.id/maps/@-7.509285,109.215832,13.5z/data=!4m2!6m1!1s1ZFuJSR-8T7a-oi5WYOtCfz1mTi-It2o'},
            { id: 'map_sungai', label: 'Peta Sungai', icon: 'wind' },
            { id: 'map_hidro', label: 'Peta Hidrologi', icon: 'droplet' },
            { id: 'inv_asset', label: 'Inventarisasi Aset', icon: 'target' },
            { id: 'peta_tr', label: 'Peta Tata Ruang ', icon: 'map' },
            { id: 'ppa_apbd', label: 'Ploting PPA APBD', icon: 'users' },
            { id: 'ppa_apbn', label: 'Ploting PPA APBN ', icon: 'users' }
        ]
    },

    // === ARSIP ===
    arsip: {
        id: 'arsip',
        title: 'ARSIP BALAI',
        fullName: 'E-Arsip Digital',
        desc: 'Penyimpanan & Manajemen Dokumen.',
        theme: 'arsip',
        icon: iconLibrary['folder'], // Icon Folder
        url: './arsip/index.php'
    },

    // === EWS ===
    ews: {
        id: 'ews',
        title: 'EWS',
        fullName: 'Early Warning System',
        desc: 'Peringatan Dini Bencana.',
        theme: 'ews',
        icon: iconLibrary['radio'], // Icon Sinyal/Radio
        url: 'https://sisdasercit.com/cpoint/peta_publik.php'
    }
};

// ==========================================
// 4. APPLICATION LOGIC
// ==========================================
const app = {
    state: {
        currentView: 'dashboard', 
        historyStack: [], 
        mapInstance: null
    },

    els: {},

    init() {
        this.els = {
            dashSection: document.getElementById('view-dashboard'),
            subSection: document.getElementById('view-subag'),
            nav: document.getElementById('nav-controls'),
            breadcrumb: document.getElementById('breadcrumb-active'),
            subagListContainer: document.getElementById('subag-list-container'),
            subagMenuContainer: document.getElementById('subag-menu-container'),
            mapContainer: document.getElementById('map-container'),
            dashboardGrid: document.getElementById('dashboard-grid'),
            modal: document.getElementById('modal-detail'),
            modalTitle: document.getElementById('modal-title'),
            modalBody: document.getElementById('modal-body')
        };

        this.initScrollObserver();

        if (!this.els.dashSection) return;

        this.handleRouting();
        window.addEventListener('popstate', () => this.handleRouting());
        this.updateDateBadge();
    },

    initScrollObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        const els = document.querySelectorAll('.card, .hero-card');
        els.forEach(el => {
            el.classList.add('reveal-on-scroll');
            observer.observe(el);
        });
        
        this.state.observer = observer;
    },

    handleRouting() {
        const params = new URLSearchParams(window.location.search);
        const path = params.get('path');

        if (!path) {
            this.renderDashboard();
            return;
        }

        const keys = path.split('/');
        const rootKey = keys[0];
        const rootData = db[rootKey];

        if (!rootData) {
            this.renderDashboard();
            return;
        }

        let currentItem = rootData;
        let breadcrumbs = [rootData.fullName];
        let found = true;

        for (let i = 1; i < keys.length; i++) {
            if (currentItem.subMenus) {
                const nextItem = currentItem.subMenus.find(m => m.id === keys[i]);
                if (nextItem) {
                    currentItem = nextItem;
                    breadcrumbs.push(nextItem.label);
                } else {
                    found = false;
                    break;
                }
            } else {
                found = false;
                break;
            }
        }

        if (found) {
            if (currentItem.subMenus) {
                this.renderSubMenuGrid(currentItem, breadcrumbs, rootData.theme);
            } else {
                if (rootData.isMapParent) {
                    this.renderMap(currentItem, breadcrumbs);
                } else {
                    this.renderDataTable(currentItem, breadcrumbs);
                }
            }
        } else {
            this.renderDashboard();
        }
    },

    navigateTo(newPath) {
        const url = `${window.location.pathname}?path=${newPath}`;
        window.history.pushState({ path: newPath }, '', url);
        this.handleRouting();
    },

    goBack() {
        window.history.back();
    },

    renderDashboard() {
        this.state.currentView = 'dashboard';
        this.els.dashSection.classList.add('active');
        this.els.subSection.classList.remove('active');
        this.els.nav.classList.remove('active');
        this.els.breadcrumb.textContent = 'Dashboard';

        const grid = this.els.dashboardGrid;
        grid.innerHTML = '';

        Object.values(db).forEach((item, index) => {
            const card = document.createElement('div');
            card.className = `card ${item.theme} reveal-on-scroll`;
            card.style.animationDelay = `${index * 100}ms`;
            
            let countLabel = item.subMenus ? `${item.subMenus.length} Menu` : 'Data';
            if (item.id === 'op') countLabel = '13 D.I.';

            card.innerHTML = `
                <div class="card-header-logo">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
                </div>
                <div class="card-content">
                    <div class="card-icon-box">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${item.icon}</svg>
                    </div>
                    <div class="card-meta">
                        <h3>${item.title}</h3>
                        <span style="opacity: 0.8;">${countLabel}</span>
                    </div>
                </div>
                <div class="card-arrow">→</div>
            `;
            card.onclick = () => {
                if (item.url) {
                    window.location.href = item.url;
                } else {
                    this.navigateTo(item.id);
                }
            };
            grid.appendChild(card);
            
            if(this.state.observer) this.state.observer.observe(card);
        });
    },

   renderSubMenuGrid(item, breadcrumbs, theme) {
        this.state.currentView = 'submenu';
        this.els.dashSection.classList.remove('active');
        this.els.subSection.classList.add('active');
        this.els.nav.classList.add('active');
        
        this.els.breadcrumb.innerHTML = breadcrumbs.map((txt, i) => 
            i === breadcrumbs.length - 1 ? txt : `<span style="opacity:0.6">${txt}</span>`
        ).join(' <span style="margin:0 6px; opacity:0.4">/</span> ');

        this.els.subagMenuContainer.style.display = 'grid';
        this.els.subagListContainer.style.display = 'none';
        this.els.mapContainer.style.display = 'none';
        
        this.els.subagMenuContainer.innerHTML = '';
        
        let classList = `submenu-grid ${theme}`;
        if (item.id === 'op') classList += ' op-di-list';
        this.els.subagMenuContainer.className = classList;

        const params = new URLSearchParams(window.location.search);
        const currentPath = params.get('path');

        item.subMenus.forEach((sub, idx) => {
            const el = document.createElement('div');
            
            // Cek apakah ini Card dengan Gambar (D.I.) atau Card Icon biasa
            if (sub.image) {
                // === STYLE KARTU DENGAN GAMBAR (PHOTO CARD) ===
                el.className = 'submenu-card photo-card reveal-on-scroll';
                el.style.animationDelay = `${idx * 50}ms`;
                el.innerHTML = `
                    <div class="card-img-wrapper">
                        <img src="${sub.image}" alt="${sub.label}" loading="lazy">
                        <div class="card-img-overlay"></div>
                    </div>
                    <div class="card-label-wrapper">
                        <span>${sub.label}</span>
                    </div>
                `;
            } else {
                // === STYLE KARTU ICON BIASA (STANDARD) ===
                el.className = 'submenu-card reveal-on-scroll';
                el.style.animationDelay = `${idx * 50}ms`;
                el.innerHTML = `
                    <div class="submenu-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${getIcon(sub.icon)}</svg>
                    </div>
                    <span>${sub.label}</span>
                `;
            }

            el.onclick = () => {
                if (sub.url) {
                    window.location.href = sub.url; 
                } else {
                    this.navigateTo(`${currentPath}/${sub.id}`);
                }
            };
            
            this.els.subagMenuContainer.appendChild(el);
            if(this.state.observer) this.state.observer.observe(el);
        });
    },

    renderDataTable(item, breadcrumbs) {
        this.state.currentView = 'list';
        this.els.dashSection.classList.remove('active');
        this.els.subSection.classList.add('active');
        this.els.nav.classList.add('active');

        // Update Breadcrumb
        this.els.breadcrumb.innerHTML = breadcrumbs.map((txt, i) => 
            i === breadcrumbs.length - 1 ? txt : `<span style="opacity:0.6">${txt}</span>`
        ).join(' <span style="margin:0 6px; opacity:0.4">/</span> ');

        // Reset Container
        this.els.subagMenuContainer.style.display = 'none';
        this.els.mapContainer.style.display = 'none';
        this.els.subagListContainer.style.display = 'block'; 
        this.els.subagListContainer.innerHTML = '';

        // ============================================================
        // SKENARIO 1: JIKA MENU MEMILIKI CUSTOM HTML (Tabel Kompleks)
        // (Contoh: Menu Sistem Irigasi)
        // ============================================================
        if (item.customHtml) {
            const tableWrapper = document.createElement('div');
            // Class ini menggunakan CSS 'table-responsive-wrapper' untuk scroll horizontal
            tableWrapper.className = 'table-responsive-wrapper reveal-on-scroll delay-100';
            tableWrapper.innerHTML = item.customHtml; 
            this.els.subagListContainer.appendChild(tableWrapper);
            
            if(this.state.observer) this.state.observer.observe(tableWrapper);
            
            // Jika ada tombol maps di menu tipe ini, render terpisah di bawahnya
            if (item.mapsUrl) {
                const btnContainer = document.createElement('div');
                btnContainer.className = 'maps-btn-container reveal-on-scroll delay-200';
                btnContainer.innerHTML = `
                    <a href="${item.mapsUrl}" target="_blank" class="btn-maps-premium">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-right:8px">
                           <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                        </svg>
                        Buka Lokasi di Google Maps
                    </a>
                `;
                this.els.subagListContainer.appendChild(btnContainer);
                if(this.state.observer) this.state.observer.observe(btnContainer);
            }
            return; // Stop render di sini jika ini adalah custom HTML
        }

        // ============================================================
        // SKENARIO 2: TAMPILAN DETAIL STANDAR (Gambar + Info + List)
        // (Contoh: Peta Irigasi, Pola Tanam, dll)
        // ============================================================
        
        // Buat Wrapper Kartu Utama
        const wrapper = document.createElement('div');
        wrapper.className = 'detail-wrapper';

        // A. BAGIAN GAMBAR (IMAGE AREA)
        if (item.customImage) {
            const imageArea = document.createElement('div');
            imageArea.className = 'detail-image-area';
            
            const imgEl = document.createElement('img');
            imgEl.src = item.customImage;
            imgEl.alt = `Visualisasi ${item.label}`;
            imgEl.className = 'detail-image';
            
            // FITUR: Klik gambar untuk Preview Besar (Lightbox)
            imgEl.onclick = () => this.openImagePreview(item.customImage, item.label);
            
            imageArea.appendChild(imgEl);
            wrapper.appendChild(imageArea);

            // B. BAGIAN INFO (CAPTION & TOMBOL)
            // Bagian ini dirender MENYATU di dalam wrapper, tepat di bawah gambar
            const infoArea = document.createElement('div');
            infoArea.className = 'detail-info-area';
            
            let infoHtml = `<span class="image-caption-text">Visualisasi ${item.label}</span>`;
            
            // Jika ada link Maps, tambahkan tombolnya disini
            if (item.mapsUrl) {
                infoHtml += `
                    <a href="${item.mapsUrl}" target="_blank" class="btn-maps-premium">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                           <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                        </svg>
                        Buka Lokasi di Google Maps
                    </a>
                `;
            }
            infoArea.innerHTML = infoHtml;
            wrapper.appendChild(infoArea);
        }

        // C. BAGIAN DATA LIST (TABEL KEY-VALUE ATAU STANDAR)
        // Cek data custom
        let tableData = [];
        if (item.customData && Array.isArray(item.customData) && item.customData.length > 0) {
            tableData = item.customData;
        } else {
            // Jika tidak ada gambar DAN tidak ada data, baru tampilkan pesan kosong
            if (!item.customImage) {
                tableData = [{ col1: 'Data Belum Tersedia', col2: '-', col3: '-', col4: '-', col5: 'Pending' }];
            }
        }

        if (tableData.length > 0) {
            const listGrid = document.createElement('div');
            listGrid.className = 'list-grid-seamless';
            
            tableData.forEach((row, idx) => {
                // Deteksi apakah ini baris detail (hanya ada col1 dan col2)
                const isDetailRow = (!row.col3 && !row.col4 && !row.col5) || (row.col3 === '' && row.col4 === '' && row.col5 === '');
                
                const el = document.createElement('div');
                el.className = 'list-item-seamless';
                
                if (isDetailRow) {
                    // Tampilan Rapi Key-Value (Label kiri, Isi kanan)
                    el.innerHTML = `
                        <div class="detail-row-flex">
                            <div class="list-key">${row.col1}</div>
                            <div class="list-value">${row.col2}</div>
                        </div>
                    `;
                } else {
                    // Tampilan List Standar 5 Kolom
                    const statusClass = this.getStatusBadgeClass(row.col5);
                    el.innerHTML = `
                        <div class="list-item-table">
                            <div class="list-main"><h4>${row.col1}</h4><span class="list-subtitle">${row.col2}</span></div>
                            <div>${row.col3 || '-'}</div>
                            <div>${row.col4 || '-'}</div>
                            <div><span class="status-badge ${statusClass}">${row.col5 || 'N/A'}</span></div>
                        </div>
                    `;
                }
                
                // Hanya bisa diklik untuk detail popup jika BUKAN baris key-value sederhana
                if (!isDetailRow) el.onclick = () => this.openDetailModal(row);
                
                listGrid.appendChild(el);
            });

            wrapper.appendChild(listGrid);
        }

        this.els.subagListContainer.appendChild(wrapper);
    },

    renderMap(item, breadcrumbs) {
        this.state.currentView = 'map';
        this.els.breadcrumb.innerHTML = breadcrumbs.join(' / ');
        this.els.subagMenuContainer.style.display = 'none';
        this.els.subagListContainer.style.display = 'none';
        this.els.mapContainer.style.display = 'block';

        if (!this.state.mapInstance && typeof L !== 'undefined') {
            this.state.mapInstance = L.map('map-container').setView([-7.424, 109.230], 10);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.state.mapInstance);
        }
        
        if(this.state.mapInstance) {
            setTimeout(() => this.state.mapInstance.invalidateSize(), 200);
            this.state.mapInstance.closePopup();
            L.popup()
                .setLatLng([-7.424, 109.230])
                .setContent(`<b>Layer Aktif:</b><br>${item.label}`)
                .openOn(this.state.mapInstance);
        }
    },

    updateDateBadge() {
        const badge = document.querySelector('.date-badge span');
        if(badge) {
            const date = new Date();
            badge.textContent = date.toLocaleDateString('id-ID', { weekday:'long', day:'2-digit', month:'long', year:'numeric' });
        }
    },

    getStatusBadgeClass(status) {
        if (!status) return '';
        const s = status.toLowerCase();
        if (s.includes('aktif') || s.includes('baik')) return 'status-aktif';
        if (s.includes('perbaikan') || s.includes('rusak')) return 'status-perbaikan';
        return 'status-kritis';
    },

    openDetailModal(item) {
        if(this.els.modal) {
            this.els.modalTitle.textContent = item.col1;
            this.els.modalBody.innerHTML = `Detail data untuk ${item.col1} di lokasi ${item.col2}. Kondisi saat ini ${item.col3}.`;
            this.els.modal.classList.add('active');
        }
    },

    closeModal(e) {
        if (this.els.modal) this.els.modal.classList.remove('active');
    },

    openImagePreview(imgSrc, captionText) {
        const overlay = document.getElementById('image-preview-overlay');
        const imgFull = document.getElementById('preview-img-full');
        const caption = document.getElementById('preview-caption');

        if(overlay && imgFull) {
            imgFull.src = imgSrc;
            caption.textContent = captionText ? `Visualisasi ${captionText}` : '';
            
            overlay.style.display = 'flex';
            // Sedikit delay agar transisi CSS opacity jalan
            setTimeout(() => overlay.classList.add('active'), 10);
        }
    },

    closeImagePreview() {
        const overlay = document.getElementById('image-preview-overlay');
        if(overlay) {
            overlay.classList.remove('active');
            setTimeout(() => {
                overlay.style.display = 'none';
            }, 300); // Sesuaikan dengan durasi transisi CSS
        }
    }
};

window.addEventListener('click', (e) => {
    if (app.els.modal && e.target === app.els.modal) app.closeModal(e);
});

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}