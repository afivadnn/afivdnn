<?php
// views/arsip/edit.php
require_once '../../utils/functions.php';
require_once '../../config/database.php';
require_once '../../models/Arsip.php';

checkLogin();

if (!isset($_GET['id'])) redirect('views/arsip/index.php');
$id = $_GET['id'];

$db = (new Database())->getConnection();
$arsipModel = new Arsip($db);

// Ambil data arsip berdasarkan ID (String arsip-xxxx)
$data = $arsipModel->getById($id);

if (!$data) {
    setFlash('danger', 'Data arsip tidak ditemukan.');
    redirect('views/arsip/index.php');
}

// AMBIL DATA MASTER
// 1. Subag
$subags = $db->query("SELECT * FROM subag ORDER BY kode_subag ASC")->fetchAll(PDO::FETCH_ASSOC);

// 2. Kategori
$kategoris = $db->query("SELECT * FROM kategori_arsip")->fetchAll(PDO::FETCH_ASSOC);

// 3. Lokasi (Ambil dari tabel data_arsip yang baru)
$lokasis = $db->query("SELECT DISTINCT lokasi_simpan FROM data_arsip WHERE lokasi_simpan != '' AND lokasi_simpan IS NOT NULL ORDER BY lokasi_simpan ASC")->fetchAll(PDO::FETCH_ASSOC);

$page_title = "Edit Arsip";
include '../../includes/header.php';
include '../../includes/sidebar.php';
include '../../includes/navbar.php';
?>

<div class="max-w-4xl mx-auto p-6">
    <a href="index.php" class="inline-flex items-center text-gray-500 hover:text-blue-900 mb-6 transition">
        <i class="fas fa-arrow-left mr-2"></i> Kembali ke Daftar
    </a>

    <div class="bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl shadow-xl p-8 text-white mb-8 relative overflow-hidden">
        <div class="relative z-10 flex justify-between items-center">
            <div>
                <h1 class="text-3xl font-extrabold mb-2">Edit Map Arsip</h1>
                <p class="text-orange-100">Anda sedang mengubah data arsip berikut:</p>
                <div class="mt-4 bg-white/20 backdrop-blur-sm inline-block px-4 py-2 rounded-xl border border-white/30">
                    <span class="font-mono text-2xl font-bold"><?= htmlspecialchars($data['kode_jenis']) ?></span>
                </div>
                <div class="mt-1 text-sm text-orange-50 opacity-90"><?= htmlspecialchars($data['nama_jenis']) ?></div>
            </div>
            <div class="hidden md:block opacity-20 transform rotate-12">
                <i class="fas fa-edit text-9xl"></i>
            </div>
        </div>
    </div>

    <div class="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden">
        <div class="p-8 lg:p-12 space-y-8">
            
            <?php if (isset($_SESSION['flash'])): ?>
                <div class="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-xl flex items-center gap-3">
                    <i class="fas fa-exclamation-circle"></i>
                    <?= $_SESSION['flash']['message'] ?>
                </div>
                <?php unset($_SESSION['flash']); ?>
            <?php endif; ?>

            <form action="<?= BASE_URL ?>controllers/ArsipController.php" method="POST">
                <input type="hidden" name="action" value="update">
                <input type="hidden" name="id" value="<?= $data['id'] ?>">
                
                <input type="hidden" name="subag_id" value="<?= $data['subag_id'] ?>">
                <input type="hidden" name="tahun" value="<?= $data['tahun'] ?>"> <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    <div>
                        <label class="block text-gray-700 font-bold mb-2 text-sm">Sub Bagian <span class="text-xs text-gray-400">(Tidak dapat diubah)</span></label>
                        <select disabled class="w-full px-5 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed font-medium">
                            <?php foreach($subags as $s): ?>
                                <option value="<?= $s['id'] ?>" <?= $data['subag_id'] == $s['id'] ? 'selected' : '' ?>>
                                    <?= $s['kode_subag'] ?> - <?= htmlspecialchars($s['nama_subag']) ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </div>

                    <div>
                        <label class="block text-gray-700 font-bold mb-2 text-sm">Tahun Arsip <span class="text-xs text-gray-400">(Tidak dapat diubah)</span></label>
                        <input type="text" value="<?= $data['tahun'] ?>" disabled class="w-full px-5 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed font-medium">
                    </div>
                </div>

                <div class="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                    <label class="block text-amber-900 font-bold mb-3 text-lg text-center">Kode Map / Nomor Arsip</label>
                    <div class="relative max-w-lg mx-auto">
                        <input type="text" name="kode_jenis" value="<?= htmlspecialchars($data['kode_jenis']) ?>" 
                               class="w-full px-6 py-4 text-center text-2xl font-mono font-bold text-gray-800 bg-white border-2 border-amber-300 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-200 transition-all uppercase"
                               placeholder="CONTOH: TU-IV-01">
                        <p class="text-xs text-center text-amber-700 mt-2">Silakan edit kode map di sini jika ada kesalahan penulisan.</p>
                    </div>
                </div>

                <div>
                    <label class="block text-gray-700 font-bold mb-3">Kategori Arsip</label>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <?php foreach($kategoris as $k): ?>
                        <label class="relative flex items-center p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-orange-50 transition-all border-2 border-transparent has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50">
                            <input type="radio" name="kategori_id" value="<?= $k['id'] ?>" class="sr-only" <?= $data['kategori_id'] == $k['id'] ? 'checked' : '' ?>>
                            <div class="flex items-center gap-3 w-full">
                                <div class="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white shadow-md">
                                    <?php 
                                        $icon = 'fa-folder'; 
                                        if(stripos($k['nama_kategori'], 'keuangan') !== false) $icon = 'fa-file-invoice-dollar';
                                        elseif(stripos($k['nama_kategori'], 'teknis') !== false) $icon = 'fa-cogs';
                                    ?>
                                    <i class="fas <?= $icon ?>"></i>
                                </div>
                                <span class="font-bold text-gray-700 text-sm"><?= htmlspecialchars($k['nama_kategori']) ?></span>
                            </div>
                            <i class="fas fa-check absolute top-3 right-3 text-orange-500 opacity-0 has-[:checked]:opacity-100 transition"></i>
                        </label>
                        <?php endforeach; ?>
                    </div>
                </div>

                <div class="space-y-6">
                    <div>
                        <label class="block text-gray-700 font-bold mb-2">Judul / Uraian Arsip</label>
                        <input type="text" name="nama_jenis" value="<?= htmlspecialchars($data['nama_jenis']) ?>" class="w-full px-5 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100 transition-all">
                    </div>
                    
                    <div>
                        <label class="block text-gray-700 font-bold mb-2">Lokasi Simpan Fisik</label>
                        <div class="relative">
                            <input type="text" name="lokasi_simpan" value="<?= htmlspecialchars($data['lokasi_simpan']) ?>" list="list_lokasi" 
                                   class="w-full px-5 py-3 pl-12 bg-gray-50 border border-gray-300 rounded-xl focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100 transition-all">
                            <i class="fas fa-map-marker-alt absolute left-4 top-3.5 text-gray-400 text-lg"></i>
                            
                            <datalist id="list_lokasi">
                                <?php foreach($lokasis as $l): ?>
                                    <option value="<?= htmlspecialchars($l['lokasi_simpan']) ?>">
                                <?php endforeach; ?>
                            </datalist>
                        </div>
                    </div>

                    <div>
                        <label class="block text-gray-700 font-bold mb-2">Deskripsi</label>
                        <textarea name="deskripsi" class="w-full px-5 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100 transition-all" rows="3"><?= htmlspecialchars($data['deskripsi']) ?></textarea>
                    </div>
                </div>

                <div class="flex items-center justify-end gap-4 pt-6 border-t border-gray-100">
                    <a href="index.php" class="text-gray-500 hover:text-gray-800 font-bold px-4 py-2 transition">Batal</a>
                    <button type="submit" class="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transform hover:-translate-y-1 transition duration-200 flex items-center gap-2">
                        <i class="fas fa-save"></i> SIMPAN PERUBAHAN
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

<?php include '../../includes/footer.php'; ?>