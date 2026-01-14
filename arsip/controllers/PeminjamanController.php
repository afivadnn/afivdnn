<?php
// controllers/PeminjamanController.php
require_once '../config/database.php';
require_once '../models/Peminjaman.php';
require_once '../utils/functions.php';

checkLogin();

$db = (new Database())->getConnection();
$pinjamModel = new Peminjaman($db);

// --- 1. SIMPAN BARU ---
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['action']) && $_POST['action'] == 'store') {
    
    // Validasi input
    if (empty($_POST['data_arsip_id']) || empty($_POST['nama_peminjam'])) {
        setFlash('danger', 'Data arsip dan nama peminjam wajib diisi!');
        redirect('views/peminjaman/form.php');
    }

    $data = [
        'data_arsip_id'         => $_POST['data_arsip_id'], // ID Arsip (String)
        'nama_peminjam_luar'    => cleanInput($_POST['nama_peminjam']),
        'kontak_peminjam'       => cleanInput($_POST['kontak']),
        'tanggal_pinjam'        => $_POST['tanggal_pinjam'],
        'tanggal_kembali_rencana'=> $_POST['tanggal_kembali'],
        'catatan_keperluan'     => cleanInput($_POST['keperluan']),
        'petugas_pinjam_id'     => $_SESSION['user_id']
    ];

    if ($pinjamModel->create($data)) {
        setFlash('success', 'Peminjaman berhasil dicatat.');
        redirect('views/peminjaman/index.php');
    } else {
        setFlash('danger', 'Gagal menyimpan data.');
        redirect('views/peminjaman/form.php');
    }
}

// --- 2. PROSES PENGEMBALIAN ---
elseif (isset($_GET['action']) && $_GET['action'] == 'kembali') {
    $id = $_GET['id'];
    $petugas = $_SESSION['user_id'];

    if ($pinjamModel->kembalikan($id, $petugas)) {
        setFlash('success', 'Berkas berhasil dikembalikan.');
    } else {
        setFlash('danger', 'Gagal memproses pengembalian.');
    }
    redirect('views/peminjaman/index.php');
}
?>