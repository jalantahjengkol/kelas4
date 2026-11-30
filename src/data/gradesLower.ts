import { GameQuestion, SubjectId } from '../types/game';
import { SubjectSummary } from './curriculumSummaries';

function mc(
  id: string,
  subject: SubjectId,
  topic: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  explanation: string,
  points = 80
): GameQuestion {
  return { id, subject, topic, type: 'multiple_choice', prompt, options, correctIndex, explanation, points };
}

function seq(
  id: string,
  subject: SubjectId,
  topic: string,
  prompt: string,
  correctSequence: string[],
  explanation: string,
  points = 100
): GameQuestion {
  return { id, subject, topic, type: 'sequence_order', prompt, correctSequence, explanation, points };
}

function word(
  id: string,
  subject: SubjectId,
  topic: string,
  prompt: string,
  correctWords: string[],
  explanation: string,
  structureLabel = 'Susun kalimat',
  points = 100
): GameQuestion {
  return { id, subject, topic, type: 'word_order', prompt, correctWords, structureLabel, explanation, points };
}

function frac(
  id: string,
  subject: SubjectId,
  topic: string,
  prompt: string,
  targetNumerator: number,
  targetDenominator: number,
  shape: 'circle' | 'bar',
  explanation: string,
  points = 100
): GameQuestion {
  return { id, subject, topic, type: 'fraction_builder', prompt, targetNumerator, targetDenominator, shape, explanation, points };
}

export const GRADE_1_QUESTIONS: GameQuestion[] = [
  // Matematika (10)
  mc('k1-mat-1', 'matematika', 'Bilangan 1-20', 'Berapakah hasil dari 4 + 3?', ['6', '7', '8', '9'], 1, '4 ditambah 3 sama dengan 7.'),
  mc('k1-mat-2', 'matematika', 'Bilangan 1-20', 'Di keranjang ada 9 apel. Dimakan adik 2 apel. Sisa apel ada:', ['6', '7', '8', '5'], 1, '9 dikurangi 2 sama dengan 7 apel.'),
  mc('k1-mat-3', 'matematika', 'Bilangan 1-20', 'Bilangan yang tepat setelah angka 14 adalah:', ['13', '15', '16', '12'], 1, 'Urutan bilangan: 13, 14, 15.'),
  mc('k1-mat-4', 'matematika', 'Bilangan 1-20', 'Berapakah hasil dari 10 + 5?', ['14', '15', '16', '12'], 1, '10 ditambah 5 sama dengan 15.'),
  mc('k1-mat-5', 'matematika', 'Bangun Datar', 'Benda yang berbentuk lingkaran adalah:', ['Buku tulis', 'Uang koin', 'Pintu kelas', 'Penghapus kotak'], 1, 'Uang koin berbentuk bulat seperti lingkaran.'),
  mc('k1-mat-6', 'matematika', 'Perbandingan', 'Angka manakah yang paling besar?', ['8', '12', '5', '17'], 3, '17 lebih besar daripada 5, 8, dan 12.'),
  mc('k1-mat-7', 'matematika', 'Pengurangan', 'Hasil dari 12 - 4 adalah:', ['7', '8', '9', '6'], 1, '12 dikurangi 4 sama dengan 8.'),
  mc('k1-mat-8', 'matematika', 'Penjumlahan', 'Ada 6 burung di dahan, datang lagi 6 burung. Jumlah seluruh burung adalah:', ['10', '11', '12', '13'], 2, '6 + 6 = 12 burung.'),
  seq('k1-mat-9', 'matematika', 'Urutan Bilangan', 'Urutkan bilangan berikut dari yang paling kecil!', ['5', '9', '13', '18'], 'Urutan dari kecil ke besar adalah 5, 9, 13, 18.'),
  frac('k1-mat-10', 'matematika', 'Mengenal Setengah', 'Warnai setengah (1/2) bagian kue cokelat berikut!', 1, 2, 'bar', 'Setengah artinya 1 bagian dari 2 potongan yang sama besar.'),

  // IPAS / Mengenal Alam & Diri (10)
  mc('k1-ipas-1', 'ipas', 'Pancaindra', 'Anggota tubuh yang digunakan untuk melihat adalah:', ['Telinga', 'Mata', 'Hidung', 'Lidah'], 1, 'Mata adalah indra penglihatan.'),
  mc('k1-ipas-2', 'ipas', 'Kebersihan Diri', 'Sebelum makan, kita harus mencuci tangan dengan:', ['Sabun dan air bersih', 'Pasir', 'Kertas saja', 'Minyak'], 0, 'Sabun dan air mengalir membersihkan kuman dari tangan.'),
  mc('k1-ipas-3', 'ipas', 'Makhluk Hidup', 'Hewan yang hidup di air dan bernapas dengan insang adalah:', ['Kucing', 'Ikan', 'Ayam', 'Kelinci'], 1, 'Ikan hidup di air dan berenang memakai sirip.'),
  mc('k1-ipas-4', 'ipas', 'Bagian Tumbuhan', 'Bagian tumbuhan yang berada di dalam tanah dan menyerap air adalah:', ['Daun', 'Bunga', 'Akar', 'Buah'], 2, 'Akar menyerap air dan zat hara dari dalam tanah.'),
  mc('k1-ipas-5', 'ipas', 'Waktu & Langit', 'Benda langit yang bersinar terang pada siang hari adalah:', ['Bulan', 'Matahari', 'Bintang kecil', 'Lampu'], 1, 'Matahari terbit di pagi hari dan menyinari bumi di siang hari.'),
  mc('k1-ipas-6', 'ipas', 'Pancaindra', 'Kita mendengarkan suara musik menggunakan:', ['Hidung', 'Telinga', 'Kulit', 'Mulut'], 1, 'Telinga adalah indra pendengaran.'),
  mc('k1-ipas-7', 'ipas', 'Merawat Diri', 'Agar gigi tidak berlubang, kita harus rajin:', ['Menggosok gigi', 'Makan permen terus', 'Tidur larut', 'Jarang minum'], 0, 'Menggosok gigi pagi dan malam menjaga gigi tetap sehat.'),
  mc('k1-ipas-8', 'ipas', 'Hewan Peliharaan', 'Hewan yang menghasilkan telur untuk kita makan adalah:', ['Sapi', 'Kambing', 'Ayam', 'Kucing'], 2, 'Ayam bertelur dan bisa dipelihara di pekarangan.'),
  seq('k1-ipas-9', 'ipas', 'Rutinitas Pagi', 'Urutkan kegiatan pagi hari sebelum berangkat sekolah!', ['Bangun tidur', 'Mandi pagi', 'Sarapan sehat', 'Berangkat sekolah'], 'Anak rajin bangun, mandi, sarapan, lalu berangkat ke sekolah.'),
  mc('k1-ipas-10', 'ipas', 'Pancaindra', 'Indra yang berguna untuk mencium aroma bunga adalah:', ['Hidung', 'Lidah', 'Mata', 'Tangan'], 0, 'Hidung digunakan untuk mencium bau dan bernapas.'),

  // Bahasa Indonesia (10)
  mc('k1-bi-1', 'bahasa', 'Huruf Vokal', 'Huruf vokal terdiri dari a, i, u, e, dan:', ['b', 'o', 'k', 'm'], 1, 'Lima huruf vokal adalah a, i, u, e, o.'),
  mc('k1-bi-2', 'bahasa', 'Suku Kata', 'Kata "BUKU" terdiri dari suku kata:', ['bu - ku', 'b - uku', 'buk - u', 'b - u - k - u'], 0, 'Kata buku dipenggal menjadi bu-ku.'),
  mc('k1-bi-3', 'bahasa', 'Membaca Kata', 'Alat yang dipakai untuk menulis di buku tulis adalah:', ['Pensil', 'Sendok', 'Sapu', 'Piring'], 0, 'Pensil digunakan untuk menulis di kertas atau buku.'),
  mc('k1-bi-4', 'bahasa', 'Sopan Santun', 'Jika menerima hadiah dari teman, kita mengucapkan:', ['Tolong', 'Maaf', 'Terima kasih', 'Permisi'], 2, 'Ucapkan terima kasih saat menerima kebaikan orang lain.'),
  mc('k1-bi-5', 'bahasa', 'Suku Kata', 'Kata yang berawalan suku kata "ma-" adalah:', ['Meja', 'Mata', 'Buku', 'Susu'], 1, 'Kata "ma-ta" diawali suku kata ma-.'),
  mc('k1-bi-6', 'bahasa', 'Ungkapan Maaf', 'Jika tidak sengaja menyenggol teman, kita mengucapkan:', ['Terima kasih', 'Maaf', 'Selamat pagi', 'Ayo'], 1, 'Ucapkan maaf jika berbuat salah kepada orang lain.'),
  mc('k1-bi-7', 'bahasa', 'Huruf Awal', 'Kata "Apel" diawali oleh huruf:', ['B', 'A', 'E', 'O'], 1, 'Apel diawali huruf vokal A.'),
  mc('k1-bi-8', 'bahasa', 'Membaca Gambar', 'Benda yang dipakai di kepala untuk melindungi dari panas matahari adalah:', ['Topi', 'Sepatu', 'Kaos kaki', 'Tas'], 0, 'Topi dikenakan di kepala.'),
  word('k1-bi-9', 'bahasa', 'Kalimat Sederhana', 'Susun kata berikut menjadi kalimat yang benar!', ['Ibu', 'memasak', 'nasi'], 'Kalimat yang benar adalah: Ibu memasak nasi.'),
  word('k1-bi-10', 'bahasa', 'Kalimat Sederhana', 'Susun kata berikut menjadi kalimat tentang membaca!', ['Budi', 'membaca', 'buku'], 'Kalimat yang benar adalah: Budi membaca buku.'),

  // Pendidikan Pancasila (10)
  mc('k1-pp-1', 'pancasila', 'Simbol Pancasila', 'Lambang negara Indonesia adalah:', ['Garuda Pancasila', 'Bendera Merah', 'Bunga Melati', 'Harimau'], 0, 'Garuda Pancasila adalah lambang negara kita.'),
  mc('k1-pp-2', 'pancasila', 'Bendera Negara', 'Warna bendera negara Indonesia adalah:', ['Merah dan Putih', 'Biru dan Putih', 'Hijau dan Kuning', 'Merah dan Hitam'], 0, 'Bendera Sang Saka Merah Putih berwarna merah di atas dan putih di bawah.'),
  mc('k1-pp-3', 'pancasila', 'Aturan di Rumah', 'Sebelum berangkat sekolah, anak yang baik harus:', ['Berpamitan kepada orang tua', 'Pergi diam-diam', 'Menangis', 'Marah'], 0, 'Berpamitan dan mencium tangan orang tua adalah sikap santun.'),
  mc('k1-pp-4', 'pancasila', 'Simbol Sila 1', 'Lambang sila pertama Pancasila adalah:', ['Bintang', 'Rantai', 'Pohon Beringin', 'Padi'], 0, 'Bintang emas melambangkan Ketuhanan Yang Maha Esa.'),
  mc('k1-pp-5', 'pancasila', 'Hidup Rukun', 'Bermain bersama adik di rumah sebaiknya dengan sikap:', ['Rukun dan berbagi', 'Berebut mainan', 'Bertengkar', 'Mengejek'], 0, 'Hidup rukun membuat keluarga bahagia.'),
  mc('k1-pp-6', 'pancasila', 'Lagu Kebangsaan', 'Lagu kebangsaan Indonesia berjudul:', ['Indonesia Raya', 'Balonku', 'Pelangi', 'Bintang Kecil'], 0, 'Indonesia Raya diciptakan oleh W.R. Supratman.'),
  mc('k1-pp-7', 'pancasila', 'Aturan Sekolah', 'Saat guru sedang menjelaskan pelajaran di kelas, kita harus:', ['Mendengarkan dengan tenang', 'Berteriak keras', 'Berlari-lari', 'Tidur'], 0, 'Menghormati guru dengan mendengarkan pelajaran dengan tertib.'),
  mc('k1-pp-8', 'pancasila', 'Berbagi', 'Jika ada teman yang lupa membawa pensil, sikap kita adalah:', ['Meminjamkannya dengan ikhlas', 'Menertawakannya', 'Menjauhinya', 'Memarahinya'], 0, 'Tolong-menolong adalah perbuatan terpuji.'),
  seq('k1-pp-9', 'pancasila', 'Kebiasaan Baik', 'Urutkan kegiatan merapikan kamar setelah bangun tidur!', ['Bangun pagi', 'Merapikan bantal', 'Melipat selimut', 'Berdoa syukur'], 'Merapikan tempat tidur melatih tanggung jawab di rumah.'),
  mc('k1-pp-10', 'pancasila', 'Berdoa', 'Sebelum dan sesudah belajar, kita wajib:', ['Berdoa kepada Tuhan', 'Bermain HP', 'Makan permen', 'Keluar kelas'], 0, 'Berdoa mencerminkan pengamalan sila pertama Pancasila.'),

  // Bahasa Inggris (10)
  mc('k1-en-1', 'inggris', 'Colors', 'Warna "Merah" dalam bahasa Inggris adalah:', ['Blue', 'Red', 'Green', 'Yellow'], 1, 'Red artinya merah.'),
  mc('k1-en-2', 'inggris', 'Numbers 1-10', 'Angka "5" dalam bahasa Inggris adalah:', ['Four', 'Five', 'Six', 'Seven'], 1, 'One, two, three, four, five (5).'),
  mc('k1-en-3', 'inggris', 'Animals', '"Cat" dalam bahasa Indonesia artinya:', ['Anjing', 'Kucing', 'Burung', 'Ikan'], 1, 'Cat artinya kucing.'),
  mc('k1-en-4', 'inggris', 'Greetings', 'Saat bertemu guru di pagi hari, kita menyapa:', ['Good morning', 'Good night', 'Goodbye', 'Thank you'], 0, 'Good morning artinya selamat pagi.'),
  mc('k1-en-5', 'inggris', 'Colors', 'Warna langit yang cerah adalah "Blue", artinya:', ['Merah', 'Kuning', 'Biru', 'Hitam'], 2, 'Blue artinya biru.'),
  mc('k1-en-6', 'inggris', 'School', '"Book" artinya:', ['Pensil', 'Buku', 'Meja', 'Kursi'], 1, 'Book artinya buku.'),
  mc('k1-en-7', 'inggris', 'Numbers 1-10', 'Two plus three equals:', ['Four', 'Five', 'Six', 'Three'], 1, '2 + 3 = 5 (Five).'),
  mc('k1-en-8', 'inggris', 'Body Parts', '"Eye" adalah bagian tubuh yaitu:', ['Telinga', 'Hidung', 'Mata', 'Mulut'], 2, 'Eye artinya mata.'),
  seq('k1-en-9', 'inggris', 'Numbers 1-4', 'Urutkan angka bahasa Inggris dari 1 sampai 4!', ['One', 'Two', 'Three', 'Four'], 'Urutan yang benar: One (1), Two (2), Three (3), Four (4).'),
  word('k1-en-10', 'inggris', 'Simple Phrase', 'Susun kata berikut menjadi ucapan selamat pagi!', ['Good', 'morning', 'teacher'], 'Good morning teacher artinya selamat pagi ibu/bapak guru.'),

  // Basa Sunda (10)
  mc('k1-su-1', 'sunda', 'Sasapaan', 'Ucapan "Wilujeng énjing" dina basa Indonésia hartina:', ['Selamat pagi', 'Selamat siang', 'Selamat malam', 'Terima kasih'], 0, 'Wilujeng énjing hartina selamat pagi.'),
  mc('k1-su-2', 'sunda', 'Anggota Badan', 'Kecap "Panon" dina basa Indonésia hartina:', ['Telinga', 'Mata', 'Hidung', 'Kaki'], 1, 'Panon hartina mata.'),
  mc('k1-su-3', 'sunda', 'Sasatoan', '"Ucing" nyaéta sato anu sok disada:', ['Meong', 'Gukguk', 'Kukuruyuk', 'Embe'], 0, 'Ucing dina basa Indonésia nyaéta kucing.'),
  mc('k1-su-4', 'sunda', 'Ngaran Bilangan', 'Angka "Hiji" hartina angka:', ['1', '2', '3', '4'], 0, 'Hiji (1), dua (2), tilu (3), opat (4).'),
  mc('k1-su-5', 'sunda', 'Tatakrama', 'Upami dipasihan jajan ku réréncangan, urang kedah ngucapkeun:', ['Hatur nuhun', 'Punten', 'Mangga', 'Wilujeng'], 0, 'Hatur nuhun hartina terima kasih.'),
  mc('k1-su-6', 'sunda', 'Anggota Badan', 'Leungeun dipaké pikeun:', ['Lumpat', 'Nyepeng barang', 'Ningali', 'Ngadangukeun'], 1, 'Leungeun (tangan) dipaké pikeun nyepeng barang.'),
  mc('k1-su-7', 'sunda', 'Kulawarga', 'Kecap "Indung" dina basa Indonésia hartina:', ['Ayah', 'Ibu', 'Kakak', 'Adik'], 1, 'Indung hartina ibu, bapa hartina ayah.'),
  mc('k1-su-8', 'sunda', 'Sasatoan', '"Lauk" nyaéta sato anu hirupna di:', ['Tangkal', 'Cai', 'Udara', 'Darat'], 1, 'Lauk (ikan) hirupna di cai (air).'),
  seq('k1-su-9', 'sunda', 'Ngitung 1-4', 'Susun angka basa Sunda ti hiji nepi ka opat!', ['Hiji', 'Dua', 'Tilu', 'Opat'], 'Urutan wilangan Sunda: Hiji, Dua, Tilu, Opat.'),
  word('k1-su-10', 'sunda', 'Kalimah Basajan', 'Susun kecap jadi ucapan salam nu sopan!', ['Wilujeng', 'énjing', 'Bapa', 'Guru'], 'Wilujeng énjing Bapa Guru hartina selamat pagi Bapak Guru.'),

  // PJOK (10)
  mc('k1-pjok-1', 'pjok', 'Gerak Jalan', 'Saat berjalan ke depan, pandangan mata harus ke arah:', ['Depan', 'Bawah terus', 'Belakang', 'Samping terus'], 0, 'Melihat ke depan agar tidak tersandung atau menabrak.'),
  mc('k1-pjok-2', 'pjok', 'Pemanasan', 'Sebelum berolahraga kita harus melakukan:', ['Pemanasan', 'Tidur', 'Makan kenyang', 'Duduk diam'], 0, 'Pemanasan melemaskan otot agar tidak cedera.'),
  mc('k1-pjok-3', 'pjok', 'Kebersihan Kuku', 'Kuku tangan dan kaki yang panjang sebaiknya:', ['Dipotong rapi', 'Dibiarkan panjang', 'Digigit', 'Diwarnai spidol'], 0, 'Kuku pendek dan bersih mencegah kotoran dan kuman.'),
  mc('k1-pjok-4', 'pjok', 'Gerak Lari', 'Saat berlari, gerakan tangan dan kaki harus:', ['Seimbang mengayun', 'Kaku diam', 'Dipegangi', 'Melompat mundur'], 0, 'Mengayun tangan membantu keseimbangan saat berlari.'),
  mc('k1-pjok-5', 'pjok', 'Minuman Sehat', 'Minuman paling sehat setelah berolahraga adalah:', ['Air putih bersih', 'Minuman bersoda', 'Sirup kental', 'Es warna pekat'], 0, 'Air putih menggantikan cairan tubuh yang hilang lewat keringat.'),
  mc('k1-pjok-6', 'pjok', 'Keseimbangan', 'Berdiri dengan satu kaki seperti burung bangau melatih:', ['Keseimbangan tubuh', 'Kecepatan lari', 'Kekuatan gigi', 'Suara keras'], 0, 'Sikap kapal terbang atau bangau melatih keseimbangan.'),
  mc('k1-pjok-7', 'pjok', 'Istirahat', 'Anak kelas 1 sebaiknya tidur malam paling lambat pukul:', ['21.00', '01.00', '24.00', '23.30'], 0, 'Tidur cukup membuat tubuh segar dan mudah bangun pagi.'),
  mc('k1-pjok-8', 'pjok', 'Gerak Lempar', 'Menendang bola dilakukan menggunakan anggota tubuh yaitu:', ['Kaki', 'Tangan', 'Kepala', 'Siku'], 0, 'Dalam sepak bola, bola ditendang menggunakan kaki.'),
  seq('k1-pjok-9', 'pjok', 'Urutan Olahraga', 'Urutkan kegiatan berolahraga yang benar!', ['Ganti baju olahraga', 'Pemanasan ringan', 'Permainan inti', 'Pendinginan & minum'], 'Selalu mulai dengan pemanasan dan akhiri dengan pendinginan.'),
  mc('k1-pjok-10', 'pjok', 'Makanan Sehat', 'Agar tubuh kuat dan tumbuh tinggi, kita makan makanan:', ['Bergizi seimbang', 'Jajanan pedas saja', 'Permen saja', 'Kerupuk saja'], 0, 'Nasi, lauk, sayur, dan buah membuat tubuh sehat dan kuat.'),

  // Seni Budaya (10)
  mc('k1-sb-1', 'seni', 'Warna Dasar', 'Warna buah pisang yang sudah matang adalah:', ['Kuning', 'Biru', 'Ungu', 'Hitam'], 0, 'Pisang matang berwarna kuning cerah.'),
  mc('k1-sb-2', 'seni', 'Alat Mewarnai', 'Alat yang digunakan untuk mewarnai gambar adalah:', ['Krayon atau pensil warna', 'Penggaris besi', 'Penghapus', 'Gunting'], 0, 'Krayon dan pensil warna membuat gambar menjadi indah.'),
  mc('k1-sb-3', 'seni', 'Lagu Anak', 'Lagu "Balonku" bercerita tentang balon yang berjumlah:', ['Lima', 'Tiga', 'Sepuluh', 'Dua'], 0, '"Balonku ada lima, rupa-rupa warnanya".'),
  mc('k1-sb-4', 'seni', 'Bentuk Garis', 'Garis yang berbentuk melengkung seperti ombak disebut garis:', ['Lurus', 'Lengkung', 'Putus-putus', 'Tegak'], 1, 'Garis lengkung terlihat pada pelangi dan ombak.'),
  mc('k1-sb-5', 'seni', 'Bunyi Alam', 'Suara rintik air hujan yang jatuh ke atap disebut:', ['Bunyi alam', 'Bunyi mesin', 'Bunyi klakson', 'Bunyi bel'], 0, 'Suara hujan, angin, dan petir adalah bunyi alam.'),
  mc('k1-sb-6', 'seni', 'Bernyanyi', 'Saat menyanyikan lagu "Pelangi-Pelangi", perasaan kita harus:', ['Gembira', 'Sedih', 'Takut', 'Marah'], 0, 'Lagu anak-anak dinyanyikan dengan riang gembira.'),
  mc('k1-sb-7', 'seni', 'Warna Daun', 'Warna daun pohon yang sehat pada umumnya adalah:', ['Hijau', 'Merah muda', 'Hitam', 'Abu-abu'], 0, 'Daun hijau mengandung zat hijau daun.'),
  mc('k1-sb-8', 'seni', 'Kerajinan Tangan', 'Untuk menempelkan potongan kertas warna saat membuat kolase kita memakai:', ['Lem kertas', 'Air', 'Kapur', 'Garam'], 0, 'Lem kertas merekatkan potongan kertas pada gambar.'),
  seq('k1-sb-9', 'seni', 'Urutan Menggambar', 'Urutkan langkah membuat gambar pemandangan sederhana!', ['Siapkan kertas & pensil', 'Buat sketsa gunung', 'Warnai dengan krayon', 'Pajang hasil karya'], 'Membuat gambar dimulai dari sketsa lalu diwarnai dengan rapi.'),
  mc('k1-sb-10', 'seni', 'Gerak Tari', 'Menari menirukan kupu-kupu terbang dilakukan dengan menggerakkan:', ['Kedua tangan ke atas dan bawah', 'Kaki diam kaku', 'Mata tertutup', 'Duduk diam'], 0, 'Gerakan tangan menirukan sayap kupu-kupu yang mengepak.'),
];

export const GRADE_2_QUESTIONS: GameQuestion[] = [
  // Matematika (10)
  mc('k2-mat-1', 'matematika', 'Bilangan Ratusan', 'Angka 3 pada bilangan 345 menempati nilai tempat:', ['Satuan', 'Puluhan', 'Ratusan', 'Ribuan'], 2, 'Pada bilangan 345, angka 3 bernilai 300 (ratusan).'),
  mc('k2-mat-2', 'matematika', 'Penjumlahan', 'Hasil dari 36 + 27 adalah:', ['53', '63', '64', '73'], 1, '36 + 27 = 63 (6+7=13, simpan 1, 3+2+1=6).'),
  mc('k2-mat-3', 'matematika', 'Perkalian Dasar', 'Perkalian 4 × 5 artinya 5 + 5 + 5 + 5, hasilnya adalah:', ['15', '20', '25', '18'], 1, '4 × 5 = 20.'),
  mc('k2-mat-4', 'matematika', 'Pengurangan', 'Hasil dari 75 - 28 adalah:', ['47', '57', '43', '53'], 0, '75 - 28 = 47.'),
  mc('k2-mat-5', 'matematika', 'Uang Rupiah', 'Dua lembar uang Rp2.000 jika digabung nilainya menjadi:', ['Rp3.000', 'Rp4.000', 'Rp5.000', 'Rp2.500'], 1, '2.000 + 2.000 = Rp4.000.'),
  mc('k2-mat-6', 'matematika', 'Waktu & Jam', 'Jarum pendek menunjuk angka 9 dan jarum panjang di angka 12. Sekarang pukul:', ['09.00', '12.00', '09.12', '08.00'], 0, 'Jarum panjang di 12 menandakan tepat pukul 09.00.'),
  mc('k2-mat-7', 'matematika', 'Satuan Panjang', 'Panjang pita 1 meter sama dengan:', ['10 cm', '100 cm', '1.000 cm', '50 cm'], 1, '1 meter (m) = 100 sentimeter (cm).'),
  mc('k2-mat-8', 'matematika', 'Perkalian Dasar', 'Ibu membeli 3 kantong jeruk. Tiap kantong berisi 6 jeruk. Total jeruk Ibu ada:', ['9', '12', '18', '24'], 2, '3 × 6 = 18 buah jeruk.'),
  seq('k2-mat-9', 'matematika', 'Urutan Bilangan', 'Urutkan bilangan dari yang terbesar ke terkecil!', ['420', '385', '290', '145'], 'Urutan dari terbesar: 420, 385, 290, 145.'),
  frac('k2-mat-10', 'matematika', 'Pecahan Seperempat', 'Warnai 1/4 bagian dari kue lingkaran berikut!', 1, 4, 'circle', 'Pecahan 1/4 berarti 1 bagian dari 4 potongan sama besar.'),

  // IPAS / Lingkungan & Benda (10)
  mc('k2-ipas-1', 'ipas', 'Wujud Benda', 'Contoh benda yang berwujud cair adalah:', ['Batu dan kayu', 'Air mineral dan minyak goreng', 'Pensil dan buku', 'Udara dalam balon'], 1, 'Air dan minyak goreng adalah benda cair yang bentuknya mengikuti wadah.'),
  mc('k2-ipas-2', 'ipas', 'Wujud Benda', 'Benda padat memiliki sifat yaitu:', ['Bentuknya tetap walau dipindah tempat', 'Selalu mengalir ke bawah', 'Tidak bisa dilihat', 'Menyesuaikan bentuk gelas'], 0, 'Pensil atau batu bentuknya tetap meski dipindah dari meja ke kotak pensil.'),
  mc('k2-ipas-3', 'ipas', 'Kebutuhan Tumbuhan', 'Agar tanaman di pot tumbuh subur, kita harus rajin:', ['Menyiram dan memberi cahaya matahari', 'Menutupnya di lemari gelap', 'Menyiram dengan minyak', 'Mencabut akarnya'], 0, 'Tanaman butuh air dan sinar matahari untuk tumbuh.'),
  mc('k2-ipas-4', 'ipas', 'Pertumbuhan Hewan', 'Anak katak yang masih hidup di air dan berekor disebut:', ['Berudu / kecebong', 'Ulat', 'Kepompong', 'Larva'], 0, 'Telur katak menetas menjadi berudu (kecebong).'),
  mc('k2-ipas-5', 'ipas', 'Arah Mata Angin', 'Matahari terbit di sebelah:', ['Barat', 'Timur', 'Utara', 'Selatan'], 1, 'Matahari terbit di Timur dan terbenam di Barat.'),
  mc('k2-ipas-6', 'ipas', 'Lingkungan Bersih', 'Membuang sampah ke sungai dapat menyebabkan:', ['Sungai bersih', 'Banjir saat hujan deras', 'Ikan bertambah banyak', 'Air menjadi jernih'], 1, 'Sampah menyumbat aliran sungai dan memicu banjir.'),
  mc('k2-ipas-7', 'ipas', 'Sumber Energi', 'Lampu di rumah dapat menyala karena adanya energi:', ['Listrik', 'Angin', 'Bunyi', 'Gerak'], 0, 'Energi listrik diubah oleh lampu menjadi energi cahaya.'),
  mc('k2-ipas-8', 'ipas', 'Hewan', 'Hewan yang berkembang biak dengan cara melahirkan adalah:', ['Bebek', 'Kucing', 'Penyu', 'Burung'], 1, 'Kucing, sapi, dan kambing berkembang biak dengan melahirkan.'),
  seq('k2-ipas-9', 'ipas', 'Pertumbuhan Kacang', 'Urutkan pertumbuhan tanaman kacang hijau dari awal!', ['Biji ditanam', 'Keluar akar kecil', 'Tumbuh batang & daun', 'Berbunga & berbuah'], 'Biji tumbuh menjadi kecambah lalu tanaman dewasa.'),
  mc('k2-ipas-10', 'ipas', 'Benda Gas', 'Benda gas yang mengisi ban sepeda sehingga menjadi keras adalah:', ['Udara', 'Pasir', 'Air', 'Kapas'], 0, 'Udara adalah benda gas yang mengisi ruang dalam ban.'),

  // Bahasa Indonesia (10)
  mc('k2-bi-1', 'bahasa', 'Huruf Kapital', 'Penulisan nama orang yang benar menggunakan huruf kapital adalah:', ['siti aminah', 'Siti Aminah', 'SITI aminah', 'siti Aminah'], 1, 'Huruf awal nama orang selalu ditulis dengan huruf kapital.'),
  mc('k2-bi-2', 'bahasa', 'Tanda Baca', 'Kalimat tanya diakhiri dengan tanda baca:', ['Tanda titik (.)', 'Tanda seru (!)', 'Tanda tanya (?)', 'Tanda koma (,)'], 2, 'Kalimat tanya selalu diakhiri tanda tanya (?).'),
  mc('k2-bi-3', 'bahasa', 'Kata Tanya', 'Kata tanya yang digunakan untuk menanyakan tempat adalah:', ['Siapa', 'Kapan', 'Di mana', 'Berapa'], 2, '"Di mana" digunakan untuk menanyakan lokasi atau tempat.'),
  mc('k2-bi-4', 'bahasa', 'Lawan Kata', 'Lawan kata dari "bersih" adalah:', ['Rapi', 'Kotor', 'Wangi', 'Indah'], 1, 'Bersih berlawanan arti dengan kotor.'),
  mc('k2-bi-5', 'bahasa', 'Tanda Titik', 'Kalimat berita diakhiri dengan tanda:', ['Titik (.)', 'Tanya (?)', 'Seru (!)', 'Kurung'], 0, 'Kalimat pernyataan atau berita diakhiri tanda titik.'),
  mc('k2-bi-6', 'bahasa', 'Persamaan Kata', 'Persamaan kata dari "senang" adalah:', ['Sedih', 'Gembira', 'Takut', 'Marah'], 1, 'Senang dan gembira memiliki arti yang sama.'),
  mc('k2-bi-7', 'bahasa', 'Huruf Kapital', 'Nama hari yang ditulis benar adalah:', ['senin', 'Senin', 'sEnin', 'SENIN'], 1, 'Huruf pertama nama hari ditulis dengan huruf kapital: Senin.'),
  mc('k2-bi-8', 'bahasa', 'Ungkapan', '"Budi adalah anak yang ringan tangan." Ringan tangan artinya:', ['Suka menolong', 'Suka memukul', 'Pemalas', 'Cepat marah'], 0, 'Ringan tangan adalah ungkapan untuk orang yang suka membantu.'),
  word('k2-bi-9', 'bahasa', 'Kalimat Tanya', 'Susun kata berikut menjadi kalimat tanya yang tepat!', ['Di mana', 'rumah', 'paman', 'kamu?'], 'Kalimat tanya yang benar: Di mana rumah paman kamu?'),
  word('k2-bi-10', 'bahasa', 'Kalimat Lengkap', 'Susun kata berikut menjadi kalimat kegiatan sekolah!', ['Lani', 'menyiram', 'bunga', 'di taman'], 'Kalimat yang benar: Lani menyiram bunga di taman.'),

  // Pendidikan Pancasila (10)
  mc('k2-pp-1', 'pancasila', 'Sila ke-2', 'Lambang sila kedua Pancasila adalah:', ['Bintang', 'Rantai Emas', 'Pohon Beringin', 'Kepala Banteng'], 1, 'Rantai emas melambangkan Kemanusiaan Yang Adil dan Beradab.'),
  mc('k2-pp-2', 'pancasila', 'Piket Kelas', 'Membersihkan kelas bersama teman regu piket adalah contoh sikap:', ['Kerja sama / gotong royong', 'Egois', 'Malas', 'Sombong'], 0, 'Bekerja sama membuat pekerjaan cepat selesai dan ringan.'),
  mc('k2-pp-3', 'pancasila', 'Sila ke-3', 'Bunyi sila ketiga Pancasila adalah:', ['Persatuan Indonesia', 'Ketuhanan Yang Maha Esa', 'Kemanusiaan yang Adil dan Beradab', 'Keadilan Sosial'], 0, 'Sila ke-3 berbunyi Persatuan Indonesia.'),
  mc('k2-pp-4', 'pancasila', 'Tata Tertib', 'Datang ke sekolah tepat waktu sebelum bel berbunyi melatih sikap:', ['Disiplin', 'Ceroboh', 'Takut', 'Lupa'], 0, 'Disiplin berarti patuh pada peraturan dan tepat waktu.'),
  mc('k2-pp-5', 'pancasila', 'Menghargai Perbedaan', 'Jika teman kita berbeda agama sedang beribadah, sikap kita sebaiknya:', ['Menghormati dan tidak mengganggu', 'Mengejeknya', 'Berisik di dekatnya', 'Melarangnya'], 0, 'Toleransi antarumat beragama menjaga kerukunan.'),
  mc('k2-pp-6', 'pancasila', 'Kewajiban Siswa', 'Salah satu kewajiban siswa di sekolah adalah:', ['Memakai seragam rapi dan belajar rajin', 'Mendapat nilai bagus saja', 'Bermain saat jam pelajaran', 'Membolos'], 0, 'Kewajiban adalah sesuatu yang harus dilaksanakan dengan tanggung jawab.'),
  mc('k2-pp-7', 'pancasila', 'Musyawarah', 'Jika kelas akan memilih tujuan karya wisata, cara terbaik memutuskannya adalah:', ['Musyawarah bersama', 'Memaksa pilihan sendiri', 'Bertengkar', 'Mengundi diam-diam'], 0, 'Musyawarah sesuai dengan sila keempat Pancasila.'),
  mc('k2-pp-8', 'pancasila', 'Sila ke-5', 'Lambang sila kelima Pancasila adalah:', ['Padi dan Kapas', 'Bintang', 'Pohon Beringin', 'Rantai'], 0, 'Padi dan kapas melambangkan pangan dan sandang untuk keadilan sosial.'),
  seq('k2-pp-9', 'pancasila', 'Urutan Sila 1-4', 'Urutkan simbol sila 1 sampai sila 4 Pancasila!', ['Bintang', 'Rantai', 'Pohon Beringin', 'Kepala Banteng'], 'Urutan lambang sila 1–4: Bintang, Rantai, Pohon Beringin, Kepala Banteng.'),
  mc('k2-pp-10', 'pancasila', 'Kerukunan', 'Menjenguk teman sekelas yang sedang sakit menunjukkan sikap:', ['Peduli dan kasih sayang', 'Acuh tak acuh', 'Sombong', 'Iri hati'], 0, 'Menjenguk teman sakit menumbuhkan rasa persaudaraan.'),

  // Bahasa Inggris (10)
  mc('k2-en-1', 'inggris', 'Days', 'Hari setelah Monday (Senin) adalah:', ['Sunday', 'Tuesday', 'Friday', 'Wednesday'], 1, 'Monday (Senin), Tuesday (Selasa), Wednesday (Rabu).'),
  mc('k2-en-2', 'inggris', 'Fruits', '"Banana" adalah nama buah yaitu:', ['Mangga', 'Pisang', 'Jeruk', 'Semangka'], 1, 'Banana artinya pisang.'),
  mc('k2-en-3', 'inggris', 'Classroom', 'Papan tulis dalam bahasa Inggris disebut:', ['Whiteboard / Blackboard', 'Table', 'Chair', 'Eraser'], 0, 'Whiteboard (papan putih) atau Blackboard (papan hitam).'),
  mc('k2-en-4', 'inggris', 'Family', '"Father" and "Mother" artinya:', ['Kakek dan Nenek', 'Ayah dan Ibu', 'Paman dan Bibi', 'Kakak dan Adik'], 1, 'Father = Ayah, Mother = Ibu.'),
  mc('k2-en-5', 'inggris', 'Numbers 11-20', 'Angka "15" dalam bahasa Inggris adalah:', ['Five', 'Fifty', 'Fifteen', 'Fourteen'], 2, '15 = Fifteen.'),
  mc('k2-en-6', 'inggris', 'Fruits', 'Buah apel berwarna merah dalam bahasa Inggris disebut:', ['Green mango', 'Red apple', 'Yellow banana', 'Orange'], 1, 'Red apple = apel merah.'),
  mc('k2-en-7', 'inggris', 'Classroom', '"I write with a ..." (Saya menulis memakai ...):', ['Pencil', 'Shoe', 'Plate', 'Pillow'], 0, 'Pencil artinya pensil.'),
  mc('k2-en-8', 'inggris', 'Greetings', '"How are you?" dijawab dengan:', ['I am fine, thank you', 'My name is Budi', 'Good bye', 'I am seven'], 0, '"How are you?" menanyakan kabar, dijawab "I am fine, thank you".'),
  seq('k2-en-9', 'inggris', 'Urutan Hari', 'Urutkan nama hari dari Senin hingga Kamis!', ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], 'Monday (Senin), Tuesday (Selasa), Wednesday (Rabu), Thursday (Kamis).'),
  word('k2-en-10', 'inggris', 'Favorite Fruit', 'Susun kata berikut menjadi kalimat bahasa Inggris!', ['I', 'like', 'sweet', 'mango'], 'I like sweet mango artinya saya suka mangga manis.'),

  // Basa Sunda (10)
  mc('k2-su-1', 'sunda', 'Kaulinan Barudak', 'Kaulinan tradisional anu maké bal leutik jeung siki congklak nyaéta:', ['Congklak', 'Sépak bola', 'Badminton', 'Catur'], 0, 'Congklak mangrupa kaulinan barudak Sunda anu ngalatih ngitung.'),
  mc('k2-su-2', 'sunda', 'Ngaran Sato', 'Sato anu boga tanduk jeung ngahasilkeun susu nyaéta:', ['Sapi', 'Hayam', 'Manuk', 'Oray'], 0, 'Sapi ngahasilkeun susu anu séhat pikeun awak.'),
  mc('k2-su-3', 'sunda', 'Tatakrama', 'Lamun rék ngaliwat di hareupeun jalma kolot, urang kudu ngucapkeun:', ['Punten', 'Hatur nuhun', 'Awas', 'Cicing'], 0, 'Ngucapkeun "punten" tanda hormat ka nu leuwih kolot.'),
  mc('k2-su-4', 'sunda', 'Ngaran Poe', 'Sanggeus poé Senén nyaéta poé:', ['Salasa', 'Rebo', 'Kemis', 'Minggu'], 0, 'Senén, Salasa, Rebo, Kemis, Jumaah, Saptu, Minggu.'),
  mc('k2-su-5', 'sunda', 'Tutuwuhan', 'Buah "Cau" dina basa Indonésia hartina:', ['Gedang', 'Pisang', 'Jambu', 'Kadongdong'], 1, 'Cau dina basa Indonésia nyaéta pisang.'),
  mc('k2-su-6', 'sunda', 'Basa Lemes', 'Basa lemesna "makan" pikeun diri sorangan nyaéta:', ['Neda', 'Sare', 'Lumpat', 'Indit'], 0, 'Neda hartina dahar/makan (basa lemes pikeun sorangan).'),
  mc('k2-su-7', 'sunda', 'Kabersihan', 'Parabot pikeun sasapu buruan imah nyaéta:', ['Sapu nyéré', 'Émbér', 'Gayung', 'Sendok'], 0, 'Sapu nyéré (sapu lidi) dipaké pikeun sasapu buruan.'),
  mc('k2-su-8', 'sunda', 'Kulawarga', 'Anakna indung jeung bapa anu leuwih kolot ti urang disebut:', ['Lanceuk', 'Adi', 'Nini', 'Emang'], 0, 'Lanceuk hartina kakak, ari adi hartina adik.'),
  seq('k2-su-9', 'sunda', 'Ngaran Poe', 'Susun ngaran poé ti Senén nepi ka Kemis!', ['Senén', 'Salasa', 'Rebo', 'Kemis'], 'Urutan poé dina basa Sunda: Senén, Salasa, Rebo, Kemis.'),
  word('k2-su-10', 'sunda', 'Kalimah Basa Sunda', 'Susun kecap jadi kalimah anu merenah!', ['Abdi', 'mios', 'ka', 'sakola'], 'Abdi mios ka sakola hartina saya berangkat ke sekolah.'),

  // PJOK (10)
  mc('k2-pjok-1', 'pjok', 'Gerak Non-lokomotor', 'Gerakan memutar lengan di tempat termasuk gerak:', ['Non-lokomotor', 'Lokomotor', 'Melompat jauh', 'Lari cepat'], 0, 'Non-lokomotor adalah gerak tanpa berpindah tempat.'),
  mc('k2-pjok-2', 'pjok', 'Gerak Lokomotor', 'Contoh gerak lokomotor (berpindah tempat) adalah:', ['Menggelengkan kepala', 'Melompat ke depan', 'Membungkuk diam', 'Meniup balon'], 1, 'Melompat, berjalan, dan berlari membuat tubuh berpindah tempat.'),
  mc('k2-pjok-3', 'pjok', 'Senam Lantai', 'Berguling ke depan (roll depan) sebaiknya dilakukan di atas:', ['Matras empuk', 'Lantai batu', 'Aspal jalan', 'Meja kayu'], 0, 'Matras melindungi kepala dan punggung agar aman saat senam.'),
  mc('k2-pjok-4', 'pjok', 'Kebersihan Lingkungan', 'Ruang kelas yang berventilasi baik membuat udara di dalam kelas terasa:', ['Segar dan sehat', 'Pengap', 'Panas sekali', 'Berdebu'], 0, 'Ventilasi menukar udara kotor dengan udara segar dari luar.'),
  mc('k2-pjok-5', 'pjok', 'Permainan Bola', 'Dalam permainan kasti, bola kecil dilempar dan dipukul memakai:', ['Tangan dan pemukul kayu', 'Kaki', 'Kepala', 'Raket tenis'], 0, 'Permainan kasti melatih ketangkasan melempar dan memukul bola.'),
  mc('k2-pjok-6', 'pjok', 'Sikap Tubuh', 'Saat duduk membaca di kelas, posisi punggung yang baik adalah:', ['Tegak tidak membungkuk', 'Miring ke meja', 'Membungkuk sekali', 'Tiduran'], 0, 'Duduk tegak menjaga tulang belakang tumbuh lurus dan sehat.'),
  mc('k2-pjok-7', 'pjok', 'Pemanasan', 'Setelah berolahraga selesai, kita melakukan gerakan:', ['Pendinginan', 'Lari cepat lagi', 'Tidur di lapangan', 'Loncat tinggi'], 0, 'Pendinginan menenangkan detak jantung dan otot setelah berolahraga.'),
  mc('k2-pjok-8', 'pjok', 'Kesehatan', 'Jajanan yang baik untuk dibeli di kantin sekolah adalah jajanan yang:', ['Tertutup rapi dan bersih', 'Dikerubungi lalat', 'Warnanya terlalu mencolok', 'Basi'], 0, 'Makanan bersih dan tertutup terhindar dari debu dan kuman.'),
  seq('k2-pjok-9', 'pjok', 'Lompat Tali', 'Urutkan cara bermain lompat tali dengan aman!', ['Siapkan tali karet', 'Lakukan pemanasan kaki', 'Lompat saat tali turun', 'Minum air setelah main'], 'Pemanasan sebelum melompat mencegah kram kaki.'),
  mc('k2-pjok-10', 'pjok', 'Kekuatan', 'Mendorong tembok dengan kedua tangan melatih kekuatan otot:', ['Lengan dan bahu', 'Leher', 'Telinga', 'Jari kaki'], 0, 'Latihan mendorong melatih kekuatan otot tangan dan bahu.'),

  // Seni Budaya (10)
  mc('k2-sb-1', 'seni', 'Pola Irama', 'Ketukan yang teratur dalam sebuah lagu disebut:', ['Birama / irama', 'Warna', 'Gambar', 'Patung'], 0, 'Irama mengatur panjang pendek dan ketukan bunyi pada lagu.'),
  mc('k2-sb-2', 'seni', 'Alat Musik Ritmis', 'Alat musik yang dipukul untuk mengatur ketukan lagu adalah:', ['Tamborin / gendang', 'Seruling', 'Pianika', 'Biola'], 0, 'Gendang dan tamborin termasuk alat musik ritmis.'),
  mc('k2-sb-3', 'seni', 'Bahan Alam', 'Kerajinan menempel biji kacang hijau dan jagung pada gambar disebut:', ['Kolase / mozaik biji', 'Lukisan cat air', 'Ukiran batu', 'Anyaman bambu'], 0, 'Biji-bijian adalah bahan alam yang indah untuk membuat kolase.'),
  mc('k2-sb-4', 'seni', 'Origami', 'Seni melipat kertas dari Jepang yang membentuk hewan atau bunga disebut:', ['Origami', 'Patung', 'Batik', 'Ukiran'], 0, 'Origami melatih ketelitian dan kreativitas melipat kertas.'),
  mc('k2-sb-5', 'seni', 'Campuran Warna', 'Jika warna kuning dicampur warna biru, hasilnya menjadi warna:', ['Hijau', 'Ungu', 'Oranye', 'Hitam'], 0, 'Kuning + Biru = Hijau.'),
  mc('k2-sb-6', 'seni', 'Bahan Lunak', 'Bahan lunak buatan yang sering dipakai membuat bentuk buah atau hewan adalah:', ['Plastisin / malam', 'Batu kali', 'Besi', 'Kaca'], 0, 'Plastisin mudah dibentuk dengan tangan anak.'),
  mc('k2-sb-7', 'seni', 'Lagu Daerah', 'Lagu "Ampar-Ampar Pisang" berasal dari daerah:', ['Kalimantan Selatan', 'Jawa Barat', 'Papua', 'Aceh'], 0, 'Ampar-Ampar Pisang adalah lagu daerah ceria dari Kalimantan Selatan.'),
  mc('k2-sb-8', 'seni', 'Gerak Tari', 'Gerak tari meniru pohon tertiup angin dilakukan dengan cara:', ['Meliukkan badan ke kiri dan kanan', 'Berdiri kaku', 'Melompat tinggi', 'Duduk diam'], 0, 'Tubuh meliuk lembut seperti dahan pohon tertiup angin.'),
  seq('k2-sb-9', 'seni', 'Membuat Kolase', 'Urutkan langkah membuat kolase dari daun kering!', ['Kumpulkan daun kering', 'Gambar pola di kertas', 'Olesi lem secukupnya', 'Tempelkan daun rapi'], 'Membuat kolase dimulai dari menggambar pola lalu menempel bahan.'),
  mc('k2-sb-10', 'seni', 'Campuran Warna', 'Campuran warna merah dan kuning menghasilkan warna:', ['Oranye / jingga', 'Hijau', 'Biru tua', 'Abu-abu'], 0, 'Merah + Kuning = Oranye (jingga).'),
];

export const GRADE_3_QUESTIONS: GameQuestion[] = [
  // Matematika (10)
  mc('k3-mat-1', 'matematika', 'Bilangan Ribuan', 'Lambang bilangan dari "empat ribu dua ratus lima puluh" adalah:', ['4.205', '4.250', '4.520', '4.025'], 1, '4 ribuan + 2 ratusan + 5 puluhan + 0 satuan = 4.250.'),
  mc('k3-mat-2', 'matematika', 'Perkalian', 'Hasil dari 14 × 4 adalah:', ['48', '52', '56', '64'], 2, '14 × 4 = (10 × 4) + (4 × 4) = 40 + 16 = 56.'),
  mc('k3-mat-3', 'matematika', 'Pembagian', 'Hasil dari 48 ÷ 6 adalah:', ['7', '8', '9', '6'], 1, 'Karena 6 × 8 = 48, maka 48 ÷ 6 = 8.'),
  mc('k3-mat-4', 'matematika', 'Keliling Persegi', 'Sebuah persegi memiliki panjang sisi 7 cm. Kelilingnya adalah:', ['21 cm', '28 cm', '49 cm', '14 cm'], 1, 'Keliling persegi = 4 × sisi = 4 × 7 = 28 cm.'),
  mc('k3-mat-5', 'matematika', 'Satuan Berat', 'Berat 2 kilogram sama dengan:', ['200 gram', '2.000 gram', '20 gram', '500 gram'], 1, '1 kilogram = 1.000 gram, sehingga 2 kg = 2.000 gram.'),
  mc('k3-mat-6', 'matematika', 'Satuan Waktu', 'Lama waktu 2 jam sama dengan:', ['60 menit', '90 menit', '120 menit', '180 menit'], 2, '1 jam = 60 menit, jadi 2 jam = 2 × 60 = 120 menit.'),
  mc('k3-mat-7', 'matematika', 'Penjumlahan Ribuan', 'Hasil dari 2.350 + 1.425 adalah:', ['3.775', '3.675', '3.785', '3.875'], 0, '2.350 + 1.425 = 3.775.'),
  mc('k3-mat-8', 'matematika', 'Sudut', 'Sudut yang terbentuk pada pojok buku tulis berbentuk sudut:', ['Lancip', 'Siku-siku', 'Tumpul', 'Lurus'], 1, 'Pojok buku tulis berbentuk tegak lurus atau sudut siku-siku (90°).'),
  seq('k3-mat-9', 'matematika', 'Urutan Ribuan', 'Urutkan bilangan berikut dari terkecil ke terbesar!', ['1.890', '2.150', '2.405', '3.100'], 'Urutan naik: 1.890, 2.150, 2.405, 3.100.'),
  frac('k3-mat-10', 'matematika', 'Pecahan 2/5', 'Warnai pecahan 2/5 pada batang cokelat berikut!', 2, 5, 'bar', 'Pecahan 2/5 berarti mewarnai 2 bagian dari 5 bagian sama besar.'),

  // IPAS (10)
  mc('k3-ipas-1', 'ipas', 'Ciri Makhluk Hidup', 'Makhluk hidup bernapas untuk menghirup gas:', ['Oksigen', 'Karbon dioksida', 'Asap', 'Nitrogen murni'], 0, 'Manusia dan hewan menghirup oksigen untuk bernapas.'),
  mc('k3-ipas-2', 'ipas', 'Perkembangbiakan', 'Tumbuhan pisang berkembang biak secara alami menggunakan:', ['Tunas', 'Biji apel', 'Spora', 'Umbi lapis'], 0, 'Pohon pisang menumbuhkan tunas baru di samping induknya.'),
  mc('k3-ipas-3', 'ipas', 'Cuaca', 'Langit tertutup awan kelabu gelap dan bertiup angin kencang menandakan cuaca akan:', ['Cerah', 'Hujan', 'Panas terik', 'Berembun'], 1, 'Awan gelap (mendung) membawa uap air yang akan turun sebagai hujan.'),
  mc('k3-ipas-4', 'ipas', 'Energi Alternatif', 'Sumber energi panas terbesar di bumi adalah:', ['Api kompor', 'Matahari', 'Baterai', 'Lilin'], 1, 'Matahari memancarkan energi panas dan cahaya untuk seluruh bumi.'),
  mc('k3-ipas-5', 'ipas', 'Perubahan Wujud', 'Es batu yang diletakkan di ruang terbuka lama-lama akan:', ['Membeku', 'Mencair', 'Menguap', 'Menyublim'], 1, 'Panas udara membuat es padat berubah menjadi air cair (mencair).'),
  mc('k3-ipas-6', 'ipas', 'Rantai Makanan', 'Hewan pemakan tumbuhan saja disebut:', ['Herbivora', 'Karnivora', 'Omnivora', 'Pengurai'], 0, 'Sapi, kambing, dan kelinci adalah herbivora (pemakan tumbuhan).'),
  mc('k3-ipas-7', 'ipas', 'Gaya & Gerak', 'Energi yang dimanfaatkan oleh kincir angin untuk berputar adalah energi:', ['Gerak angin', 'Listrik', 'Bunyi', 'Kimia'], 0, 'Tiupan angin menggerakkan baling-baling kincir angin.'),
  mc('k3-ipas-8', 'ipas', 'Hemat Energi', 'Cara menghemat energi listrik di rumah adalah:', ['Mematikan lampu dan TV saat tidak dipakai', 'Menyalakan AC seharian', 'Membuka kulkas terus', 'Menyalakan lampu di siang terik'], 0, 'Mematikan alat elektronik yang tidak digunakan menghemat biaya dan energi.'),
  seq('k3-ipas-9', 'ipas', 'Daur Hidup Kupu-kupu', 'Urutkan daur hidup kupu-kupu yang benar!', ['Telur', 'Ulat (larva)', 'Kepompong (pupa)', 'Kupu-kupu dewasa'], 'Kupu-kupu mengalami metamorfosis sempurna: Telur → Ulat → Kepompong → Kupu-kupu.'),
  mc('k3-ipas-10', 'ipas', 'Bagian Tumbuhan', 'Tempat berlangsungnya fotosintesis pada tumbuhan terutama di:', ['Daun', 'Batang kayu', 'Biji', 'Kulit akar'], 0, 'Daun mengandung klorofil untuk menangkap cahaya matahari.'),

  // Bahasa Indonesia (10)
  mc('k3-bi-1', 'bahasa', 'Ide Pokok', 'Gagasan utama yang dibahas dalam sebuah paragraf disebut:', ['Ide pokok', 'Tanda baca', 'Sampul buku', 'Catatan kaki'], 0, 'Ide pokok menjadi inti dari kalimat utama dalam paragraf.'),
  mc('k3-bi-2', 'bahasa', 'Sinonim', 'Sinonim (persamaan kata) dari "hemat" adalah:', ['Boros', 'Cermat / irit', 'Mahal', 'Malas'], 1, 'Hemat bersinonim dengan irit atau tidak boros.'),
  mc('k3-bi-3', 'bahasa', 'Antonim', 'Antonim (lawan kata) dari "ramai" adalah:', ['Bising', 'Sepi', 'Penuh', 'Banyak'], 1, 'Lawan kata ramai adalah sepi atau sunyi.'),
  mc('k3-bi-4', 'bahasa', 'Kata Tanya', 'Untuk menanyakan waktu terjadinya suatu peristiwa digunakan kata tanya:', ['Siapa', 'Mengapa', 'Kapan', 'Bagaimana'], 2, 'Kata tanya "Kapan" menanyakan waktu kejadian.'),
  mc('k3-bi-5', 'bahasa', 'Kalimat Efektif', 'Kalimat yang memiliki pola S-P-O adalah:', ['Adik tidur.', 'Ibu membeli sayur.', 'Di taman bunga mekar.', 'Pagi hari cerah.'], 1, 'Ibu (S) membeli (P) sayur (O).'),
  mc('k3-bi-6', 'bahasa', 'Dongeng', 'Pesan kebaikan yang ingin disampaikan dalam sebuah cerita atau dongeng disebut:', ['Amanat', 'Tokoh', 'Latar', 'Judul'], 0, 'Amanat adalah pesan moral dari cerita untuk pembaca.'),
  mc('k3-bi-7', 'bahasa', 'Tanda Seru', 'Tanda seru (!) digunakan pada akhir kalimat:', ['Perintah atau seruan', 'Berita biasa', 'Pertanyaan', 'Daftar isi'], 0, 'Contoh: "Tutuplah pintu itu!" memakai tanda seru.'),
  mc('k3-bi-8', 'bahasa', 'Kata Baku', 'Penulisan kata baku yang benar sesuai EYD adalah:', ['Apotek', 'Apotik', 'Nopember', 'Aktifitas'], 0, 'Bentuk baku yang benar adalah "Apotek", "November", dan "Aktivitas".'),
  word('k3-bi-9', 'bahasa', 'Susun Kalimat', 'Susun kata berikut menjadi kalimat berpola SPOK!', ['Ani', 'menulis', 'cerita', 'di kelas'], 'Kalimat yang benar: Ani menulis cerita di kelas.'),
  word('k3-bi-10', 'bahasa', 'Kalimat Perintah', 'Susun kata berikut menjadi kalimat ajakan menjaga kebersihan!', ['Ayo', 'buanglah', 'sampah', 'pada tempatnya'], 'Kalimat ajakan yang benar: Ayo buanglah sampah pada tempatnya.'),

  // Pendidikan Pancasila (10)
  mc('k3-pp-1', 'pancasila', 'Sila ke-4', 'Lambang sila keempat Pancasila adalah:', ['Kepala Banteng', 'Pohon Beringin', 'Rantai Emas', 'Padi dan Kapas'], 0, 'Kepala banteng melambangkan musyawarah untuk mufakat.'),
  mc('k3-pp-2', 'pancasila', 'Bhinneka Tunggal Ika', 'Semboyan Bhinneka Tunggal Ika berarti:', ['Berbeda-beda tetapi tetap satu jua', 'Bersama selamanya tanpa aturan', 'Sama semua budayanya', 'Saling bersaing'], 0, 'Walaupun berbeda suku dan budaya, kita tetap satu bangsa Indonesia.'),
  mc('k3-pp-3', 'pancasila', 'Hak & Kewajiban', 'Menjaga kebersihan lingkungan sekolah merupakan:', ['Kewajiban seluruh warga sekolah', 'Hak siswa saja', 'Tugas penjaga saja', 'Larangan'], 0, 'Semua warga sekolah wajib menjaga lingkungan kelas dan halaman.'),
  mc('k3-pp-4', 'pancasila', 'Kerja Bakti', 'Manfaat mengikuti kerja bakti membersihkan selokan warga adalah:', ['Lingkungan bersih dan terhindar penyakit', 'Lingkungan jadi kotor', 'Warga saling bermusuhan', 'Pekerjaan makin berat'], 0, 'Gotong royong mempererat persaudaraan dan menjaga kebersihan.'),
  mc('k3-pp-5', 'pancasila', 'Hak Anak', 'Mendapatkan kasih sayang, makanan sehat, dan pendidikan adalah contoh:', ['Hak anak', 'Hukuman anak', 'Larangan anak', 'Tugas orang lain'], 0, 'Setiap anak berhak memperoleh kasih sayang dan belajar.'),
  mc('k3-pp-6', 'pancasila', 'Musyawarah', 'Jika pendapat kita tidak terpilih saat musyawarah kelas, sikap kita harus:', ['Menerima dengan lapang dada', 'Marah dan keluar kelas', 'Membenci teman', 'Merusak hasil rapat'], 0, 'Hasil keputusan bersama harus diterima dan dilaksanakan bersama.'),
  mc('k3-pp-7', 'pancasila', 'Suku Bangsa', 'Suku Sunda terutama berasal dari provinsi:', ['Jawa Barat', 'Bali', 'Sumatera Utara', 'Papua'], 0, 'Suku Sunda merupakan suku asli di wilayah Jawa Barat dan Banten.'),
  mc('k3-pp-8', 'pancasila', 'Sila ke-1', 'Bersyukur atas nikmat kesehatan dan rezeki dari Tuhan sesuai dengan sila ke:', ['Satu', 'Dua', 'Tiga', 'Empat'], 0, 'Ketuhanan Yang Maha Esa adalah sila pertama Pancasila.'),
  seq('k3-pp-9', 'pancasila', 'Urutan Musyawarah', 'Urutkan langkah bermusyawarah di kelas dengan tertib!', ['Guru membuka diskusi', 'Siswa menyampaikan usul', 'Membahas usul bersama', 'Menyepakati hasil mufakat'], 'Musyawarah berjalan tertib saat setiap orang saling mendengarkan.'),
  mc('k3-pp-10', 'pancasila', 'Keadilan', 'Membagi tugas kelompok secara merata kepada semua anggota mencerminkan sikap:', ['Adil', 'Curang', 'Pilih kasih', 'Pemarah'], 0, 'Adil berarti tidak berat sebelah dan sesuai porsi masing-masing.'),

  // Bahasa Inggris (10)
  mc('k3-en-1', 'inggris', 'Hobbies', '"My hobby is swimming." Swimming artinya:', ['Memasak', 'Berenang', 'Membaca', 'Bernyanyi'], 1, 'Swimming artinya berenang.'),
  mc('k3-en-2', 'inggris', 'Weather', 'Cuaca hujan dalam bahasa Inggris disebut:', ['Sunny', 'Rainy', 'Windy', 'Cloudy'], 1, 'Rainy = hujan, Sunny = cerah, Cloudy = berawan.'),
  mc('k3-en-3', 'inggris', 'Food & Drink', '"Fried rice" dalam bahasa Indonesia artinya:', ['Mi goreng', 'Nasi goreng', 'Roti bakar', 'Sate ayam'], 1, 'Fried rice = nasi goreng.'),
  mc('k3-en-4', 'inggris', 'Months', 'Bulan pertama dalam kalender Masehi adalah:', ['January', 'February', 'March', 'December'], 0, 'January adalah bulan ke-1.'),
  mc('k3-en-5', 'inggris', 'Animals', 'Hewan yang berleher sangat panjang adalah:', ['Giraffe', 'Rabbit', 'Mouse', 'Turtle'], 0, 'Giraffe artinya jerapah.'),
  mc('k3-en-6', 'inggris', 'Daily Habit', '"I drink a glass of ..." (Saya minum segelas ...):', ['Milk', 'Bread', 'Chair', 'Shoes'], 0, 'Milk artinya susu.'),
  mc('k3-en-7', 'inggris', 'Weather', 'Saat cuaca "Sunny", kita melihat:', ['Matahari bersinar cerah', 'Hujan lebat', 'Salju turun', 'Petir menyambar'], 0, 'Sunny artinya cerah berjemur matahari.'),
  mc('k3-en-8', 'inggris', 'Hobbies', '"He likes playing football." Artinya ia suka bermain:', ['Bola basket', 'Sepak bola', 'Bulu tangkis', 'Catur'], 1, 'Football artinya sepak bola.'),
  seq('k3-en-9', 'inggris', 'Months 1-4', 'Urutkan nama bulan ke-1 sampai ke-4 dalam bahasa Inggris!', ['January', 'February', 'March', 'April'], 'Urutan bulan: January, February, March, April.'),
  word('k3-en-10', 'inggris', 'Hobby Sentence', 'Susun kata berikut menjadi kalimat hobi!', ['My', 'hobby', 'is', 'reading'], 'My hobby is reading artinya hobiku adalah membaca.'),

  // Basa Sunda (10)
  mc('k3-su-1', 'sunda', 'Usum-usuman', 'Usum nalika hujan sering turun unggal poé disebut usum:', ['Halodo', 'Ngijih', 'Panas', 'Angin'], 1, 'Usum ngijih hartina musim hujan, ari usum halodo hartina musim kemarau.'),
  mc('k3-su-2', 'sunda', 'Dongéng Sunda', 'Tokoh sato anu pinter tur licik dina dongéng Nusantara nyaéta:', ['Sakadang Kancil', 'Lauk Emas', 'Kukupu', 'Sireum'], 0, 'Dongéng Sakadang Kancil ngajarkeun supaya urang mikir cerdas.'),
  mc('k3-su-3', 'sunda', 'Kecap Sifat', 'Lawan kecap tina "alusan / hadé" nyaéta:', ['Goréng', 'Alit', 'Jangkung', 'Pinter'], 0, 'Hadé (bagus/baik) lawanna goréng (jelek/buruk).'),
  mc('k3-su-4', 'sunda', 'Basa Lemes', 'Basa lemesna "tidur" pikeun kolot nyaéta:', ['Kulem', 'Dahar', 'Nginum', 'Indit'], 0, 'Kulem hartina tidur (basa lemes).'),
  mc('k3-su-5', 'sunda', 'Pakakas Dapur', 'Wadah pikeun masak sangu dina jaman baheula di Sunda nyaéta:', ['Seeng & aseupan', 'Gitar', 'Papan tulis', 'Cangkul'], 0, 'Seeng jeung aseupan dipaké pikeun nyeupan sangu.'),
  mc('k3-su-6', 'sunda', 'Alam Sunda', 'Gunung anu kasohor di Bandung jeung aya dongéng Sangkuriang nyaéta:', ['Gunung Tangkuban Parahu', 'Gunung Bromo', 'Gunung Merapi', 'Gunung Rinjani'], 0, 'Gunung Tangkuban Parahu aya di Jawa Barat.'),
  mc('k3-su-7', 'sunda', 'Sasatoan', '"Manuk japati" dina basa Indonésia nyaéta:', ['Burung merpati', 'Burung elang', 'Ayam jago', 'Bebek'], 0, 'Japati hartina burung merpati.'),
  mc('k3-su-8', 'sunda', 'Kecap Pananya', 'Kecap pananya pikeun nanyakeun jalma nyaéta:', ['Saha', 'Iraha', 'Di mana', 'Sabaraha'], 0, '"Saha" hartina siapa.'),
  seq('k3-su-9', 'sunda', 'Runtuyan Poé', 'Urutkeun poé Jumaah nepi ka Senén!', ['Jumaah', 'Saptu', 'Minggu', 'Senén'], 'Urutan poé: Jumaah, Saptu, Minggu, Senén.'),
  word('k3-su-10', 'sunda', 'Kalimah Sunda', 'Susun kecap jadi kalimah anu bener!', ['Usum', 'ngijih', 'loba', 'hujan'], 'Dina usum ngijih loba turun hujan.'),

  // PJOK (10)
  mc('k3-pjok-1', 'pjok', 'Kebugaran Jasmani', 'Lari bolak-balik memindahkan benda melatih:', ['Kelincahan', 'Keseimbangan tidur', 'Kemalasan', 'Suara'], 0, 'Shuttle run melatih kelincahan mengubah arah gerak.'),
  mc('k3-pjok-2', 'pjok', 'Gerak Kombinasi', 'Berlari lalu melompati peti kecil menggabungkan gerak:', ['Lari dan lompat', 'Duduk dan tidur', 'Makan dan minum', 'Membaca dan menulis'], 0, 'Kombinasi lokomotor memadukan dua gerak berpindah tempat.'),
  mc('k3-pjok-3', 'pjok', 'Istirahat & Tidur', 'Manfaat tidur siang atau malam yang cukup adalah:', ['Memulihkan tenaga dan konsentrasi', 'Membuat badan lemas', 'Menghambat pertumbuhan', 'Membuat lapar'], 0, 'Saat tidur, tubuh memperbaiki sel dan memulihkan energi.'),
  mc('k3-pjok-4', 'pjok', 'P3K Dasar', 'Jika lutut tergores kecil saat bermain bola, langkah awal yang benar adalah:', ['Membersihkan luka dengan air bersih dan obat antiseptik', 'Menggosok dengan tanah', 'Dibiarkan kotor', 'Menangis terus'], 0, 'Membersihkan luka mencegah infeksi kuman.'),
  mc('k3-pjok-5', 'pjok', 'Permainan Tim', 'Dalam permainan sepak bola atau estafet, kunci kemenangan tim adalah:', ['Kerja sama dan sportivitas', 'Bermain sendiri-sendiri', 'Curang saat wasit lengah', 'Menyalahkan teman'], 0, 'Kompak dan jujur membuat permainan berjalan seru.'),
  mc('k3-pjok-6', 'pjok', 'Kekuatan Kaki', 'Melompat dengan dua kaki secara berulang melatih kekuatan otot:', ['Tungkai / kaki', 'Leher', 'Jari tangan', 'Mata'], 0, 'Otot tungkai kaki menjadi kuat melalui latihan lompat.'),
  mc('k3-pjok-7', 'pjok', 'Kesehatan Gigi', 'Waktu terbaik menyikat gigi adalah setelah sarapan pagi dan:', ['Sebelum tidur malam', 'Sebelum makan', 'Saat jam pelajaran', 'Seminggu sekali'], 0, 'Menyikat gigi malam hari mencegah bakteri merusak gigi saat tidur.'),
  mc('k3-pjok-8', 'pjok', 'Pemanasan', 'Peregangan otot leher, lengan, dan kaki dilakukan pada tahap:', ['Pemanasan', 'Penutup', 'Pertandingan final', 'Istirahat makan'], 0, 'Peregangan statis dan dinamis menjaga kelenturan otot.'),
  seq('k3-pjok-9', 'pjok', 'Lomba Estafet', 'Urutkan jalannya lomba lari estafet beregu!', ['Pelari bersiap di garis start', 'Berlari membawa tongkat', 'Oper tongkat ke teman', 'Mencapai garis finis'], 'Kerja sama saat mengoper tongkat menentukan kecepatan tim.'),
  mc('k3-pjok-10', 'pjok', 'Gizi Seimbang', 'Sayuran hijau dan buah-buahan banyak mengandung:', ['Vitamin dan serat', 'Gula berlebih', 'Lemak jenuh', 'Pewarna buatan'], 0, 'Vitamin dan serat menjaga daya tahan tubuh dan pencernaan.'),

  // Seni Budaya (10)
  mc('k3-sb-1', 'seni', 'Unsur Rupa', 'Bentuk persegi, segitiga, dan lingkaran disebut unsur rupa:', ['Bidang geometris', 'Suara tinggi', 'Aroma', 'Rasa'], 0, 'Bidang adalah pertemuan beberapa garis membentuk bangun.'),
  mc('k3-sb-2', 'seni', 'Seni Dekoratif', 'Gambar hiasan bermotif bunga, daun, atau pola batik disebut gambar:', ['Dekoratif', 'Peta jalan', 'Grafik angka', 'Potret KTP'], 0, 'Gambar dekoratif bertujuan menghias bidang permukaan agar indah.'),
  mc('k3-sb-3', 'seni', 'Dinamika Lagu', 'Menyanyi dengan suara keras (forte) atau lembut (piano) disebut:', ['Dinamika lagu', 'Pola lantai', 'Warna primer', 'Anyaman'], 0, 'Dinamika mengatur keras lembutnya suara saat menyanyi.'),
  mc('k3-sb-4', 'seni', 'Tari Nusantara', 'Gerak kaki dan tangan penari yang lemah gemulai menggunakan tenaga:', ['Lembut / ringan', 'Kasar', 'Cepat sekali', 'Kaku'], 0, 'Tari lembut menggambarkan keanggunan atau ketenangan.'),
  mc('k3-sb-5', 'seni', 'Karya 3 Dimensi', 'Contoh karya seni rupa 3 dimensi yang memiliki panjang, lebar, dan tinggi adalah:', ['Patung tanah liat', 'Gambar krayon', 'Lukisan kanvas', 'Poster dinding'], 0, 'Patung dan vas bunga dapat dilihat dari segala arah (3D).'),
  mc('k3-sb-6', 'seni', 'Alat Musik Melodis', 'Alat musik yang bisa membunyikan tangga nada do-re-mi adalah:', ['Pianika / rekorder', 'Drum', 'Kastanyet', 'Marakas'], 0, 'Pianika dan seruling/rekorder adalah alat musik melodis.'),
  mc('k3-sb-7', 'seni', 'Teknik Potong Lipat', 'Membuat hiasan rantai kertas warna menggunakan teknik:', ['Potong, lipat, dan sambung (lem)', 'Pahat batu', 'Cor logam', 'Tenun benang'], 0, 'Kertas dipotong memanjang lalu disambung dengan lem membentuk rantai.'),
  mc('k3-sb-8', 'seni', 'Warna Sekunder', 'Campuran warna merah dan biru menghasilkan warna:', ['Ungu', 'Hijau', 'Kuning', 'Putih'], 0, 'Merah + Biru = Ungu.'),
  seq('k3-sb-9', 'seni', 'Tangga Nada Awal', 'Urutkan 4 nada pertama dalam tangga nada solmisasi!', ['Do', 'Re', 'Mi', 'Fa'], 'Urutan tangga nada dimulai dari Do, Re, Mi, Fa, Sol, La, Si.'),
  mc('k3-sb-10', 'seni', 'Apresiasi Karya', 'Saat melihat hasil gambar teman yang bagus, sikap yang baik adalah:', ['Memuji dan memberi semangat', 'Mencoret-coretnya', 'Mengejeknya', 'Merobeknya'], 0, 'Menghargai karya orang lain termasuk sikap apresiasi seni.'),
];

export const LOWER_SUMMARIES: Record<1 | 2 | 3, Record<SubjectId, SubjectSummary>> = {
  1: {
    matematika: {
      title: 'Inti Materi Matematika Kelas 1',
      keyPoints: [
        'Mengenal dan mengurutkan bilangan 1 sampai 20 dari terkecil hingga terbesar.',
        'Penjumlahan dan pengurangan sederhana menggunakan benda di sekitar (contoh: 4 + 3 = 7, 9 - 2 = 7).',
        'Mengenal bangun datar dasar: lingkaran (uang koin), segitiga, dan segiempat (buku).',
      ],
      quickExamples: [
        { label: 'Penjumlahan', value: '6 + 6 = 12' },
        { label: 'Pengurangan', value: '12 - 4 = 8' },
      ],
    },
    ipas: {
      title: 'Inti Materi Mengenal Diri & Alam Kelas 1',
      keyPoints: [
        'Pancaindra: Mata (melihat), Telinga (mendengar), Hidung (mencium bau), Lidah (mengecap), Kulit (meraba).',
        'Menjaga kebersihan diri: mencuci tangan pakai sabun, menggosok gigi, dan mandi teratur.',
        'Mengenal makhluk hidup di sekitar (tumbuhan berakar/berdaun, ikan di air, ayam bertelur).',
      ],
      quickExamples: [
        { label: 'Indra Penglihat', value: 'Mata' },
        { label: 'Kebiasaan Sehat', value: 'Cuci tangan pakai sabun sebelum makan' },
      ],
    },
    bahasa: {
      title: 'Inti Materi Bahasa Indonesia Kelas 1',
      keyPoints: [
        'Mengenal 5 huruf vokal (a, i, u, e, o) dan huruf konsonan.',
        'Membaca dan memenggal suku kata sederhana (contoh: bu - ku, ma - ta).',
        'Menggunakan kata santun: Tolong, Maaf, Terima kasih, dan Permisi.',
      ],
      quickExamples: [
        { label: 'Suku Kata', value: 'bu - ku = buku' },
        { label: 'Kalimat Sederhana', value: 'Budi membaca buku.' },
      ],
    },
    pancasila: {
      title: 'Inti Materi Pendidikan Pancasila Kelas 1',
      keyPoints: [
        'Mengenal lambang negara Garuda Pancasila dan bendera Merah Putih.',
        'Aturan di rumah & sekolah: berpamitan kepada orang tua, mendengarkan guru, berdoa sebelum belajar.',
        'Hidup rukun bersama adik, kakak, dan teman di sekolah.',
      ],
      quickExamples: [
        { label: 'Sila 1', value: 'Bintang · Rajin berdoa' },
        { label: 'Lagu Kebangsaan', value: 'Indonesia Raya' },
      ],
    },
    inggris: {
      title: 'Inti Materi Bahasa Inggris Kelas 1',
      keyPoints: [
        'Greetings: Good morning (selamat pagi), Thank you (terima kasih).',
        'Colors & Numbers 1–10: Red (merah), Blue (biru), One–Ten (1–10).',
        'Animals & Body Parts: Cat (kucing), Eye (mata), Book (buku).',
      ],
      quickExamples: [
        { label: 'Colors', value: 'Red = Merah · Blue = Biru' },
        { label: 'Numbers', value: 'One (1), Two (2), Three (3), Four (4), Five (5)' },
      ],
    },
    sunda: {
      title: 'Inti Materi Basa Sunda Kelas 1',
      keyPoints: [
        'Sasapaan sopan: Wilujeng énjing (selamat pagi), Hatur nuhun (terima kasih).',
        'Anggota awak: Panon (mata), Leungeun (tangan), Suku (kaki).',
        'Wilangan 1–10: Hiji, Dua, Tilu, Opat, Lima.',
      ],
      quickExamples: [
        { label: 'Sapaan', value: 'Wilujeng énjing = Selamat pagi' },
        { label: 'Sasatoan', value: 'Ucing = Kucing · Lauk = Ikan' },
      ],
    },
    pjok: {
      title: 'Inti Materi PJOK Kelas 1',
      keyPoints: [
        'Gerak berjalan dan berlari dengan pandangan lurus ke depan serta ayunan tangan seimbang.',
        'Pemanasan sebelum olahraga mencegah otot sakit atau cedera.',
        'Menjaga kebersihan kuku, minum air putih cukup, dan tidur tepat waktu.',
      ],
      quickExamples: [
        { label: 'Sikap Bangau', value: 'Berdiri satu kaki melatih keseimbangan' },
        { label: 'Minum Sehat', value: 'Air putih setelah olahraga' },
      ],
    },
    seni: {
      title: 'Inti Materi Seni Budaya Kelas 1',
      keyPoints: [
        'Mengenal warna-warna benda di alam (pisang kuning, daun hijau, langit biru).',
        'Mengenal garis lurus dan garis lengkung untuk membuat sketsa gambar.',
        'Membedakan bunyi alam (hujan, angin) dan menyanyi lagu anak dengan gembira.',
      ],
      quickExamples: [
        { label: 'Bunyi Alam', value: 'Suara rintik hujan dan tiupan angin' },
        { label: 'Lagu Anak', value: 'Balonku Ada Lima' },
      ],
    },
  },
  2: {
    matematika: {
      title: 'Inti Materi Matematika Kelas 2',
      keyPoints: [
        'Nilai tempat ratusan, puluhan, dan satuan (345 = 300 + 40 + 5).',
        'Penjumlahan, pengurangan bersusun, serta konsep perkalian dasar sebagai penjumlahan berulang.',
        'Membaca jam tepat, mengenal uang rupiah, dan 1 meter = 100 cm.',
      ],
      quickExamples: [
        { label: 'Perkalian', value: '3 × 6 = 6 + 6 + 6 = 18' },
        { label: 'Panjang', value: '1 m = 100 cm' },
      ],
    },
    ipas: {
      title: 'Inti Materi Lingkungan & Benda Kelas 2',
      keyPoints: [
        'Wujud benda: Padat (bentuk tetap: batu, pensil), Cair (mengikuti wadah: air, minyak), Gas (mengisi ruang: udara).',
        'Arah mata angin: Matahari terbit di Timur dan terbenam di Barat.',
        'Menjaga kebersihan sungai agar tidak banjir dan merawat tanaman dengan air + cahaya.',
      ],
      quickExamples: [
        { label: 'Benda Cair', value: 'Air mineral dan minyak goreng' },
        { label: 'Daur Katak', value: 'Telur → Berudu → Katak muda → Katak dewasa' },
      ],
    },
    bahasa: {
      title: 'Inti Materi Bahasa Indonesia Kelas 2',
      keyPoints: [
        'Huruf kapital digunakan pada awal kalimat, nama orang, dan nama hari (Senin, Budi).',
        'Tanda baca: Titik (.) untuk kalimat berita, Tanya (?) untuk kalimat tanya.',
        'Sinonim (persamaan kata) dan Antonim (lawan kata), serta arti ungkapan sederhana.',
      ],
      quickExamples: [
        { label: 'Kata Tanya', value: 'Di mana (tempat) · Siapa (orang)' },
        { label: 'Ungkapan', value: 'Ringan tangan = Suka menolong' },
      ],
    },
    pancasila: {
      title: 'Inti Materi Pendidikan Pancasila Kelas 2',
      keyPoints: [
        'Mengenal lambang sila 1–5 (Bintang, Rantai, Beringin, Banteng, Padi & Kapas).',
        'Gotong royong saat piket kelas, disiplin datang tepat waktu, dan menghormati teman berbeda agama.',
        'Melaksanakan kewajiban siswa di rumah dan sekolah dengan tanggung jawab.',
      ],
      quickExamples: [
        { label: 'Sila ke-3', value: 'Persatuan Indonesia' },
        { label: 'Sila ke-4', value: 'Musyawarah memilih keputusan bersama' },
      ],
    },
    inggris: {
      title: 'Inti Materi Bahasa Inggris Kelas 2',
      keyPoints: [
        'Days of the Week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
        'Fruits & Classroom: Banana (pisang), Apple (apel), Whiteboard (papan tulis), Pencil (pensil).',
        'Family & Greetings: Father (ayah), Mother (ibu), "How are you? I am fine".',
      ],
      quickExamples: [
        { label: 'Numbers 11–20', value: '15 = Fifteen' },
        { label: 'Fruits', value: 'Red apple = Apel merah' },
      ],
    },
    sunda: {
      title: 'Inti Materi Basa Sunda Kelas 2',
      keyPoints: [
        'Kaulinan barudak Sunda saperti congklak pikeun ngalatih ngitung jeung sportif.',
        'Tatakrama: ngucapkeun "punten" nalika ngaliwat di hareupeun sepuh.',
        'Ngaran poé: Senén, Salasa, Rebo, Kemis, Jumaah, Saptu, Minggu.',
      ],
      quickExamples: [
        { label: 'Basa Lemes', value: 'Neda = Makan · Mios = Berangkat' },
        { label: 'Tutuwuhan', value: 'Cau = Pisang' },
      ],
    },
    pjok: {
      title: 'Inti Materi PJOK Kelas 2',
      keyPoints: [
        'Gerak lokomotor (berpindah: lompat, lari) dan non-lokomotor (di tempat: memutar lengan).',
        'Senam lantai dilakukan di atas matras agar aman, diakhiri pendinginan setelah olahraga.',
        'Duduk dengan punggung tegak saat belajar dan memilih jajanan bersih tertutup.',
      ],
      quickExamples: [
        { label: 'Non-lokomotor', value: 'Memutar lengan, membungkuk di tempat' },
        { label: 'Latihan Lengan', value: 'Mendorong tembok dengan dua tangan' },
      ],
    },
    seni: {
      title: 'Inti Materi Seni Budaya Kelas 2',
      keyPoints: [
        'Irama mengatur ketukan lagu; alat musik ritmis seperti gendang dan tamborin menjaga ketukan.',
        'Campuran warna: Kuning + Biru = Hijau; Merah + Kuning = Oranye.',
        'Seni melipat kertas (origami), kolase biji-bijian, dan membentuk plastisin.',
      ],
      quickExamples: [
        { label: 'Campuran Warna', value: 'Kuning + Biru = Hijau' },
        { label: 'Lagu Daerah', value: 'Ampar-Ampar Pisang (Kalimantan Selatan)' },
      ],
    },
  },
  3: {
    matematika: {
      title: 'Inti Materi Matematika Kelas 3',
      keyPoints: [
        'Membaca dan mengurutkan bilangan ribuan (4.250) serta penjumlahan bersusun ribuan.',
        'Perkalian & pembagian dua angka (14 × 4 = 56; 48 ÷ 6 = 8) serta pecahan sederhana.',
        'Keliling persegi = 4 × sisi; 1 kg = 1.000 gram; 1 jam = 60 menit.',
      ],
      quickExamples: [
        { label: 'Keliling Persegi', value: 'sisi 7 cm → K = 4 × 7 = 28 cm' },
        { label: 'Konversi Berat', value: '2 kg = 2.000 gram' },
      ],
    },
    ipas: {
      title: 'Inti Materi IPAS Kelas 3',
      keyPoints: [
        'Ciri makhluk hidup: bernapas menghirup oksigen, tumbuh, berkembang biak (tunas pisang, metamorfosis kupu-kupu).',
        'Penggolongan hewan: Herbivora (pemakan tumbuhan), Karnivora, dan Omnivora.',
        'Cuaca, perubahan wujud mencair, energi matahari, dan cara menghemat listrik di rumah.',
      ],
      quickExamples: [
        { label: 'Daur Kupu-kupu', value: 'Telur → Ulat → Kepompong → Kupu-kupu' },
        { label: 'Hemat Listrik', value: 'Matikan lampu & TV bila tidak dipakai' },
      ],
    },
    bahasa: {
      title: 'Inti Materi Bahasa Indonesia Kelas 3',
      keyPoints: [
        'Menemukan ide pokok paragraf dan amanat (pesan moral) dari dongeng atau cerita.',
        'Sinonim (hemat = irit) dan Antonim (ramai ↔ sepi), serta kata baku sesuai EYD (apotek, aktivitas).',
        'Menyusun kalimat efektif pola S-P-O-K serta penggunaan tanda seru (!) untuk kalimat perintah.',
      ],
      quickExamples: [
        { label: 'Kata Baku', value: 'Apotek (bukan apotik)' },
        { label: 'Kalimat SPOK', value: 'Ani (S) menulis (P) cerita (O) di kelas (K)' },
      ],
    },
    pancasila: {
      title: 'Inti Materi Pendidikan Pancasila Kelas 3',
      keyPoints: [
        'Semboyan Bhinneka Tunggal Ika: berbeda-beda suku dan budaya tetap satu bangsa Indonesia.',
        'Keseimbangan hak anak dan kewajiban menjaga kebersihan sekolah/lingkungan.',
        'Menerima hasil musyawarah dengan lapang dada dan bersikap adil dalam kelompok.',
      ],
      quickExamples: [
        { label: 'Suku Sunda', value: 'Berasal dari Jawa Barat & Banten' },
        { label: 'Musyawarah', value: 'Sila ke-4 · Kepala Banteng' },
      ],
    },
    inggris: {
      title: 'Inti Materi Bahasa Inggris Kelas 3',
      keyPoints: [
        'Hobbies: swimming (berenang), reading (membaca), playing football (sepak bola).',
        'Weather & Months: Sunny (cerah), Rainy (hujan), January–December.',
        'Food & Animals: Fried rice (nasi goreng), Milk (susu), Giraffe (jerapah).',
      ],
      quickExamples: [
        { label: 'Weather', value: 'Sunny = Cerah · Rainy = Hujan' },
        { label: 'Sentence', value: 'My hobby is reading.' },
      ],
    },
    sunda: {
      title: 'Inti Materi Basa Sunda Kelas 3',
      keyPoints: [
        'Usum-usuman: usum ngijih (musim hujan) jeung usum halodo (musim kemarau).',
        'Dongéng Nusantara (Sakadang Kancil) jeung Gunung Tangkuban Parahu di Jawa Barat.',
        'Kecap pananya "Saha" (siapa) jeung basa lemes saperti "kulem" (tidur).',
      ],
      quickExamples: [
        { label: 'Usum', value: 'Ngijih = Musim hujan · Halodo = Kemarau' },
        { label: 'Sato', value: 'Japati = Burung merpati' },
      ],
    },
    pjok: {
      title: 'Inti Materi PJOK Kelas 3',
      keyPoints: [
        'Kombinasi gerak lari dan lompat serta lari bolak-balik untuk melatih kelincahan.',
        'Kerja sama tim dan sportivitas dalam permainan bola dan lomba estafet.',
        'Pertolongan pertama luka gores ringan (cuci air bersih + antiseptik) serta gizi vitamin & serat.',
      ],
      quickExamples: [
        { label: 'Kelincahan', value: 'Lari bolak-balik memindahkan benda' },
        { label: 'Sikat Gigi', value: 'Setelah sarapan & sebelum tidur malam' },
      ],
    },
    seni: {
      title: 'Inti Materi Seni Budaya Kelas 3',
      keyPoints: [
        'Gambar dekoratif bermotif tumbuhan/geometris dan karya 3 dimensi (patung tanah liat).',
        'Dinamika lagu (keras-lembut) dan alat musik melodis (pianika, rekorder) dengan tangga nada Do-Re-Mi-Fa.',
        'Campuran warna sekunder (Merah + Biru = Ungu) dan sikap menghargai karya teman.',
      ],
      quickExamples: [
        { label: 'Warna Sekunder', value: 'Merah + Biru = Ungu' },
        { label: 'Karya 3D', value: 'Patung tanah liat & vas gerabah' },
      ],
    },
  },
};
