import Link from 'next/link';
import { Metadata } from 'next';
import { generateMeta } from '@/lib/metadata';

export const metadata: Metadata = generateMeta({
  title: 'Kebijakan Privasi',
  description:
    'Kebijakan privasi Kalkuloka untuk situs web dan aplikasi Android: data apa yang dikumpulkan, bagaimana digunakan, dan hak Anda.',
  slug: 'kebijakan-privasi',
  keywords: ['kebijakan privasi', 'privasi', 'data pribadi'],
});

const CONTACT_EMAIL = 'ashlinecreative@gmail.com';
const UPDATED = '18 Desember 2026';

const h2 = { fontSize: '1.2rem', margin: '2rem 0 0.6rem' } as const;
const p = { color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '0.75rem' } as const;
const ul = { color: 'var(--text-secondary)', lineHeight: 1.75, paddingLeft: '1.25rem', marginBottom: '0.75rem' } as const;

export default function KebijakanPrivasiPage() {
  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 5rem', maxWidth: 820 }}>
      <Link href="/" style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-block', marginBottom: '0.75rem' }}>
        ← Beranda
      </Link>
      <h1 style={{ marginBottom: '0.5rem' }}>Kebijakan Privasi</h1>
      <p style={{ ...p, color: 'var(--text-muted)', fontSize: '0.85rem' }}>Terakhir diperbarui: {UPDATED}</p>

      <p style={p}>
        Kebijakan ini berlaku untuk situs web Kalkuloka (kalkuloka.id) dan aplikasi Android KALKULOKA
        (id.kalkuloka). Kami merancang Kalkuloka agar bisa dipakai tanpa akun dan tanpa menyerahkan data pribadi.
      </p>

      <h2 style={h2}>1. Perhitungan Anda tetap di perangkat Anda</h2>
      <p style={p}>
        Semua angka yang Anda masukkan ke kalkulator diproses langsung di browser atau di ponsel Anda. Kami tidak
        mengirim, menyimpan, atau melihat nilai-nilai tersebut di server kami.
      </p>

      <h2 style={h2}>2. Aplikasi Android</h2>
      <ul style={ul}>
        <li>Tidak ada pendaftaran, login, atau pengumpulan nama, email, nomor telepon, maupun lokasi.</li>
        <li>Tidak ada iklan dan tidak ada SDK analitik atau pelacak pihak ketiga di dalam aplikasi.</li>
        <li>
          Aplikasi menyimpan di perangkat Anda saja: pilihan tema, status akses premium, dan riwayat perhitungan
          kalkulator Classic dan Scientific. Data ini tidak dikirim ke server kami. Menghapus data aplikasi atau
          mencopot pemasangan akan menghapusnya, dan riwayat bisa dihapus lewat tombol hapus riwayat.
        </li>
        <li>
          Akses premium dibeli sekali bayar lewat Google Play. Pembayaran sepenuhnya diproses oleh Google. Kami tidak
          menerima nomor kartu atau data pembayaran Anda, hanya konfirmasi dari Google bahwa pembelian berhasil.
          Lihat <a href="https://policies.google.com/privacy" rel="noopener noreferrer">Kebijakan Privasi Google</a>.
        </li>
      </ul>

      <h2 style={h2}>3. Situs web</h2>
      <ul style={ul}>
        <li>
          Kami memakai layanan analitik Ahrefs Analytics untuk mengetahui jumlah kunjungan dan halaman yang populer
          secara agregat. Layanan ini tidak dipakai untuk mengenali Anda secara pribadi.
        </li>
        <li>
          Situs memuat font dari Google Fonts, sehingga alamat IP Anda dapat terlihat oleh Google saat font diunduh.
        </li>
        <li>
          Server hosting kami (Vercel) dapat mencatat data teknis standar seperti alamat IP, jenis browser, dan waktu
          akses untuk keamanan dan kelancaran layanan.
        </li>
        <li>Kami tidak menjual atau membagikan data pengunjung untuk tujuan periklanan.</li>
      </ul>

      <h2 style={h2}>4. Berbagi data</h2>
      <p style={p}>
        Kami tidak menjual data pribadi. Data hanya melewati penyedia layanan yang disebut di atas (Google Play untuk
        pembayaran, Ahrefs untuk analitik situs, Google Fonts, dan Vercel untuk hosting), sebatas yang diperlukan
        agar layanan berjalan, atau jika diwajibkan oleh hukum yang berlaku.
      </p>

      <h2 style={h2}>5. Anak-anak</h2>
      <p style={p}>
        Kalkuloka tidak ditujukan khusus untuk anak di bawah 13 tahun dan tidak dengan sengaja mengumpulkan data
        pribadi dari mereka.
      </p>

      <h2 style={h2}>6. Hak Anda</h2>
      <p style={p}>
        Karena kami tidak menyimpan data pribadi Anda di server, tidak ada akun yang perlu dihapus. Data di aplikasi
        dapat Anda hapus sendiri lewat pengaturan Android (Info aplikasi → Penyimpanan → Hapus data). Untuk
        pertanyaan terkait data Anda, hubungi kami di alamat di bawah.
      </p>

      <h2 style={h2}>7. Perubahan kebijakan</h2>
      <p style={p}>
        Jika kebijakan ini berubah, versi terbaru akan dipublikasikan di halaman ini dengan tanggal pembaruan yang
        baru.
      </p>

      <h2 style={h2}>8. Kontak</h2>
      <p style={p}>
        Pertanyaan tentang kebijakan ini dapat dikirim ke{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <p style={{ ...p, fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2rem' }}>
        Hasil kalkulasi bersifat estimasi dan bukan nasihat keuangan, hukum, atau pajak.
      </p>
    </div>
  );
}
