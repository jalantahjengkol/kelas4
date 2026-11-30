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
  points = 100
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
  points = 120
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
  structureLabel = 'Susun kalimat dengan tepat',
  points = 120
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
  points = 110
): GameQuestion {
  return { id, subject, topic, type: 'fraction_builder', prompt, targetNumerator, targetDenominator, shape, explanation, points };
}

export const GRADE_5_QUESTIONS: GameQuestion[] = [
  // Matematika Kelas 5 (10)
  mc('k5-mat-1', 'matematika', 'Pecahan Campuran', 'Hasil penjumlahan dari 1/2 + 1/4 adalah:', ['2/6', '3/4', '2/4', '1/8'], 1, 'Samakan penyebut menjadi 4: 2/4 + 1/4 = 3/4.'),
  mc('k5-mat-2', 'matematika', 'Volume Balok', 'Sebuah akuarium berbentuk balok berukuran panjang 10 cm, lebar 5 cm, dan tinggi 4 cm. Volumenya adalah:', ['100 cm³', '150 cm³', '200 cm³', '250 cm³'], 2, 'Volume balok = p × l × t = 10 × 5 × 4 = 200 cm³.'),
  mc('k5-mat-3', 'matematika', 'Kecepatan', 'Sebuah sepeda motor melaju menempuh jarak 120 km dalam waktu 2 jam. Kecepatan rata-ratanya adalah:', ['40 km/jam', '50 km/jam', '60 km/jam', '80 km/jam'], 2, 'Kecepatan = Jarak ÷ Waktu = 120 ÷ 2 = 60 km/jam.'),
  mc('k5-mat-4', 'matematika', 'Bilangan Desimal', 'Bentuk desimal dari pecahan 3/4 adalah:', ['0,25', '0,50', '0,75', '0,80'], 2, '3 ÷ 4 = 0,75 (atau 75/100).'),
  mc('k5-mat-5', 'matematika', 'Skala Denah', 'Pada peta berskala 1 : 100.000, jarak 3 cm pada peta mewakili jarak sebenarnya sejauh:', ['300 meter', '3 km', '30 km', '300 km'], 1, '3 × 100.000 cm = 300.000 cm = 3 km.'),
  mc('k5-mat-6', 'matematika', 'KPK & FPB', 'KPK dari bilangan 12 dan 18 adalah:', ['24', '36', '48', '72'], 1, 'Kelipatan 12 (12, 24, 36) dan 18 (18, 36) bertemu paling kecil di 36.'),
  mc('k5-mat-7', 'matematika', 'Sudut Segitiga', 'Jumlah besar ketiga sudut dalam bangun datar segitiga selalu:', ['90°', '180°', '270°', '360°'], 1, 'Setiap segitiga memiliki jumlah ketiga sudut tepat 180°.'),
  mc('k5-mat-8', 'matematika', 'Persentase', '25% dari 200 butir kelereng adalah:', ['25 butir', '40 butir', '50 butir', '75 butir'], 2, '25% = 1/4, sehingga 1/4 × 200 = 50 butir.'),
  seq('k5-mat-9', 'matematika', 'Urutan Pecahan', 'Urutkan bilangan berikut dari nilai yang paling kecil!', ['0,25', '1/2', '3/4', '1,0'], '0,25 (25%) < 1/2 (50%) < 3/4 (75%) < 1,0 (100%).'),
  frac('k5-mat-10', 'matematika', 'Penjumlahan Pecahan', 'Warnai hasil dari 1/3 + 1/3 pada batang pecahan berikut!', 2, 3, 'bar', '1/3 + 1/3 = 2/3, warnai 2 dari 3 bagian.'),

  // IPAS Kelas 5 (10)
  mc('k5-ipas-1', 'ipas', 'Sistem Pernapasan', 'Organ tempat terjadinya pertukaran oksigen dan karbon dioksida di paru-paru adalah:', ['Trakea', 'Alveolus', 'Kerongkongan', 'Diafragma'], 1, 'Alveolus berupa gelembung halus di paru-paru tempat pertukaran O₂ dan CO₂.'),
  mc('k5-ipas-2', 'ipas', 'Sistem Pencernaan', 'Bagian saluran pencernaan yang berfungsi menyerap sari-sari makanan ke dalam darah adalah:', ['Lambung', 'Usus halus', 'Usus besar', 'Kerongkongan'], 1, 'Usus halus menyerap nutrisi makanan, sedangkan usus besar menyerap air.'),
  mc('k5-ipas-3', 'ipas', 'Sifat Cahaya', 'Pelangi yang muncul setelah hujan terjadi karena peristiwa:', ['Cahaya merambat lurus', 'Pembiasan dan penguraian cahaya', 'Penyerapan cahaya', 'Bayangan benda'], 1, 'Tetesan air hujan membiaskan dan menguraikan cahaya matahari menjadi spektrum pelangi.'),
  mc('k5-ipas-4', 'ipas', 'Perpindahan Kalor', 'Panas matahari sampai ke permukaan bumi melalui ruang hampa dengan cara:', ['Konduksi', 'Konveksi', 'Radiasi', 'Kondensasi'], 2, 'Radiasi adalah perpindahan panas tanpa memerlukan zat perantara.'),
  mc('k5-ipas-5', 'ipas', 'Rantai Makanan', 'Pada ekosistem sawah: Padi → Belalang → Katak → Ular. Jika katak punah, yang kemungkinan terjadi adalah:', ['Belalang meningkat pesat', 'Padi bertambah subur', 'Ular bertambah banyak', 'Tikus menghilang'], 0, 'Tanpa katak sebagai pemangsa, populasi belalang akan melonjak.'),
  mc('k5-ipas-6', 'ipas', 'Letak Geografis', 'Indonesia disebut negara maritim karena sebagian besar wilayahnya berupa:', ['Pegunungan es', 'Gurun pasir', 'Perairan laut dan kepulauan', 'Hutan salju'], 2, 'Indonesia memiliki ribuan pulau dan wilayah laut yang sangat luas.'),
  mc('k5-ipas-7', 'ipas', 'Bunyi & Pendengaran', 'Bunyi tidak dapat merambat melalui:', ['Benda padat', 'Zat cair', 'Udara', 'Ruang hampa udara'], 3, 'Bunyi membutuhkan medium (padat, cair, atau gas) untuk merambat.'),
  mc('k5-ipas-8', 'ipas', 'Sejarah Perjuangan', 'Peristiwa pembacaan teks Proklamasi Kemerdekaan Indonesia terjadi pada tanggal:', ['17 Agustus 1945', '28 Oktober 1928', '10 November 1945', '1 Juni 1945'], 0, 'Proklamasi Kemerdekaan RI dibacakan Soekarno-Hatta pada 17 Agustus 1945.'),
  seq('k5-ipas-9', 'ipas', 'Alur Pencernaan', 'Urutkan perjalanan makanan dalam sistem pencernaan manusia!', ['Mulut', 'Kerongkongan', 'Lambung', 'Usus halus'], 'Makanan dikunyah di mulut, ditelan lewat kerongkongan, dicerna lambung, lalu diserap usus halus.'),
  mc('k5-ipas-10', 'ipas', 'Pelestarian Alam', 'Usaha mencegah banjir dan tanah longsor di daerah lereng perbukitan adalah:', ['Menebang habis pohon', 'Reboisasi atau penanaman kembali hutan', 'Membuang sampah ke sungai', 'Membakar semak belukar'], 1, 'Akar pepohonan hasil reboisasi menyerap air hujan dan menahan tanah.'),

  // Bahasa Indonesia Kelas 5 (10)
  mc('k5-ind-1', 'bahasa', 'Majas Hiperbola', '"Suara sorak penonton di stadion membelah angkasa." Kalimat tersebut menggunakan majas:', ['Personifikasi', 'Hiperbola', 'Metafora', 'Litotes'], 1, 'Hiperbola adalah majas yang melebih-lebihkan sesuatu untuk memberi kesan kuat.'),
  mc('k5-ind-2', 'bahasa', 'Kalimat Langsung', 'Penulisan kalimat langsung yang tepat di bawah ini adalah:', ['Ibu berkata, "Jangan lupa sarapan pagi!"', 'Ibu berkata Jangan lupa sarapan pagi.', '"Ibu berkata" jangan lupa sarapan pagi.', 'Ibu berkata: jangan lupa sarapan pagi!'], 0, 'Kalimat langsung diapit tanda petik ganda ("...") dan dipisahkan tanda koma.'),
  mc('k5-ind-3', 'bahasa', 'Kalimat Majemuk', 'Kata hubung yang menyatakan hubungan sebab-akibat adalah:', ['Dan', 'Atau', 'Sehingga', 'Sedangkan'], 2, '"Sehingga" atau "karena" menghubungkan sebab dan akibat dalam kalimat majemuk.'),
  mc('k5-ind-4', 'bahasa', 'Teks Eksplanasi', 'Teks yang menjelaskan proses terjadinya suatu fenomena alam atau sosial secara ilmiah disebut teks:', ['Eksplanasi', 'Puisi', 'Pantun', 'Fabel'], 0, 'Teks eksplanasi menguraikan sebab dan proses terjadinya fenomena.'),
  mc('k5-ind-5', 'bahasa', 'Surat Resmi', 'Bagian surat resmi yang berisi alamat dan nama instansi pengirim di bagian paling atas disebut:', ['Kop surat', 'Salam penutup', 'Tembusan', 'Lampiran'], 0, 'Kop atau kepala surat memuat identitas lembaga pengirim surat resmi.'),
  mc('k5-ind-6', 'bahasa', 'Makna Imbuhan', 'Imbuhan "pe-" pada kata "pelukis" menyatakan makna:', ['Tempat melakukan', 'Alat untuk', 'Orang yang melakukan pekerjaan', 'Sifat seseorang'], 2, 'Pelukis berarti orang yang pekerjaannya melukis.'),
  mc('k5-ind-7', 'bahasa', 'Pantun', 'Dalam satu bait pantun, baris ke-1 dan ke-2 disebut:', ['Isi', 'Sampiran', 'Judul', 'Amanat'], 1, 'Baris 1–2 pantun adalah sampiran, sedangkan baris 3–4 adalah isi.'),
  mc('k5-ind-8', 'bahasa', 'Fakta dan Opini', 'Kalimat berikut yang merupakan FAKTA adalah:', ['Bakso buatan Pak Budi paling enak sedunia.', 'Indonesia merdeka pada tanggal 17 Agustus 1945.', 'Pelajaran menggambar lebih seru daripada berhitung.', 'Sebaiknya kita pergi berlibur ke pantai besok.'], 1, 'Fakta dapat dibuktikan kebenarannya secara objektif dan tercatat sejarah.'),
  word('k5-ind-9', 'bahasa', 'Kalimat Majemuk', 'Susun kalimat majemuk setara berikut dengan tepat!', ['Raka', 'gemar', 'membaca', 'sedangkan', 'adiknya', 'gemar', 'melukis.'], 'Kata hubung "sedangkan" membandingkan dua kegiatan yang setara.'),
  seq('k5-ind-10', 'bahasa', 'Menulis Ringkasan', 'Urutkan langkah membuat ringkasan bacaan yang baik!', ['Membaca teks asli dengan saksama', 'Mencatat gagasan pokok tiap paragraf', 'Menyusun gagasan pokok menjadi kalimat baru', 'Memeriksa ejaan ringkasan'], 'Ringkasan dibuat dengan memahami isi, mencatat ide pokok, merangkainya, dan menyunting ejaan.'),

  // Pendidikan Pancasila Kelas 5 (10)
  mc('k5-pkn-1', 'pancasila', 'Sejarah Pancasila', 'Istilah "Pancasila" pertama kali disampaikan oleh Ir. Soekarno dalam sidang BPUPKI pada tanggal:', ['1 Juni 1945', '17 Agustus 1945', '18 Agustus 1945', '28 Oktober 1928'], 0, 'Tanggal 1 Juni diperingati sebagai Hari Lahir Pancasila.'),
  mc('k5-pkn-2', 'pancasila', 'Norma Masyarakat', 'Aturan yang bersumber dari hati nurani manusia tentang baik dan buruk disebut norma:', ['Hukum', 'Kesusilaan', 'Kesopanan', 'Lalu lintas'], 1, 'Norma kesusilaan berasal dari bisikan hati nurani (kejujuran, rasa bersalah).'),
  mc('k5-pkn-3', 'pancasila', 'Norma Hukum', 'Ciri khas norma hukum dibandingkan norma lainnya adalah:', ['Sanksinya berupa teguran ringan saja', 'Memiliki sanksi tegas dan memaksa dari negara', 'Hanya berlaku di dalam rumah', 'Tidak tertulis di mana pun'], 1, 'Norma hukum bersifat mengikat dengan sanksi tegas seperti denda atau pidana.'),
  mc('k5-pkn-4', 'pancasila', 'Gotong Royong', 'Semangat bekerja bersama secara sukarela untuk kepentingan umum di masyarakat disebut:', ['Individualisme', 'Gotong royong', 'Persaingan bebas', 'Acuh tak acuh'], 1, 'Gotong royong merupakan nilai luhur budaya bangsa Indonesia.'),
  mc('k5-pkn-5', 'pancasila', 'Musyawarah Mufakat', 'Jika usulan kita tidak disetujui dalam musyawarah kelas, sikap yang mencerminkan Sila ke-4 adalah:', ['Meninggalkan rapat dengan marah', 'Menerima keputusan bersama dengan lapang dada', 'Menolak melaksanakan hasil rapat', 'Memaksakan pendapat sendiri'], 1, 'Keputusan musyawarah mufakat harus diterima dan dilaksanakan bersama dengan ikhlas.'),
  mc('k5-pkn-6', 'pancasila', 'Keberagaman Budaya', 'Rumah adat Tongkonan berasal dari provinsi:', ['Sumatera Barat', 'Jawa Barat', 'Sulawesi Selatan', 'Papua'], 2, 'Tongkonan adalah rumah adat suku Toraja di Sulawesi Selatan.'),
  mc('k5-pkn-7', 'pancasila', 'Hak & Kewajiban', 'Contoh kewajiban siswa dalam menjaga persatuan di sekolah adalah:', ['Berteman tanpa membeda-bedakan suku dan agama', 'Menuntut nilai tinggi tanpa belajar', 'Memilih teman yang kaya saja', 'Mengejek logat bahasa daerah lain'], 0, 'Menghargai semua teman tanpa diskriminasi memperkuat persatuan.'),
  mc('k5-pkn-8', 'pancasila', 'NKRI', 'Sikap membela tanah air bagi seorang pelajar kelas 5 diwujudkan dengan cara:', ['Rajin belajar dan berprestasi mengharumkan nama bangsa', 'Membolos sekolah', 'Merusak fasilitas umum', 'Mengabaikan upacara bendera'], 0, 'Belajar sungguh-sungguh dan berakhlak baik adalah bela negara bagi pelajar.'),
  seq('k5-pkn-9', 'pancasila', 'Musyawarah Pemilihan Ketua', 'Urutkan tahapan musyawarah pemilihan ketua kelas yang demokratis!', ['Mengusulkan calon ketua kelas', 'Berdiskusi dan menyampaikan alasan', 'Mencapai mufakat atau pemungutan suara', 'Melaksanakan hasil keputusan bersama'], 'Pemilihan ketua kelas berjalan tertib dari pengusulan calon hingga pelaksanaan hasil.'),
  mc('k5-pkn-10', 'pancasila', 'Sila ke-5', 'Menghargai hasil karya teman dan bersikap adil dalam membagi tugas piket adalah pengamalan:', ['Sila ke-1', 'Sila ke-3', 'Sila ke-4', 'Sila ke-5'], 3, 'Keadilan sosial dan menghargai karya orang lain merupakan nilai Sila ke-5.'),

  // Bahasa Inggris Kelas 5 (10)
  mc('k5-eng-1', 'inggris', 'Parts of Body', 'The part of our body used for smelling flowers is the:', ['Ear', 'Nose', 'Mouth', 'Hand'], 1, 'Nose artinya hidung yang digunakan untuk mencium bau.'),
  mc('k5-eng-2', 'inggris', 'Taste of Food', 'Lemon tastes very sour. The Indonesian meaning of "sour" is:', ['Manis', 'Asin', 'Asam', 'Pahit'], 2, 'Sour = asam, sweet = manis, salty = asin, bitter = pahit.'),
  mc('k5-eng-3', 'inggris', 'Prices & Shopping', '"How much is a bowl of meatball?" — Kalimat tersebut menanyakan:', ['Rasa makanan', 'Harga semangkuk bakso', 'Jumlah piring', 'Warna mangkuk'], 1, '"How much" digunakan untuk menanyakan harga barang.'),
  mc('k5-eng-4', 'inggris', 'Health Problems', 'Rina has a toothache. She should go to see a:', ['Dentist', 'Pilot', 'Chef', 'Farmer'], 0, 'Dentist adalah dokter gigi yang menangani sakit gigi (toothache).'),
  mc('k5-eng-5', 'inggris', 'Comparison', 'An elephant is ______ than a rabbit.', ['smaller', 'bigger', 'shorter', 'thinner'], 1, 'Gajah lebih besar (bigger) dibandingkan kelinci.'),
  mc('k5-eng-6', 'inggris', 'Clothes', 'When it is raining outside, we usually wear a:', ['Swimsuit', 'Raincoat', 'Sunglasses', 'Sandals'], 1, 'Raincoat adalah jas hujan yang dipakai saat hujan.'),
  mc('k5-eng-7', 'inggris', 'Public Places', 'People save and withdraw money at the:', ['Library', 'Bank', 'Hospital', 'Post office'], 1, 'Bank adalah tempat menyimpan dan mengambil uang.'),
  mc('k5-eng-8', 'inggris', 'Months & Dates', 'The month after August is:', ['July', 'October', 'September', 'November'], 2, 'Urutan bulan: July, August, September, October.'),
  word('k5-eng-9', 'inggris', 'Comparing Objects', 'Susun kata menjadi kalimat perbandingan yang benar!', ['A', 'giraffe', 'is', 'taller', 'than', 'a', 'goat.'], '"Seekor jerapah lebih tinggi daripada seekor kambing."'),
  seq('k5-eng-10', 'inggris', 'Ordinal Numbers', 'Urutkan bilangan bertingkat dari pertama sampai keempat!', ['First (1st)', 'Second (2nd)', 'Third (3rd)', 'Fourth (4th)'], 'Urutan ordinal numbers: First, Second, Third, Fourth.'),

  // Basa Sunda Kelas 5 (10)
  mc('k5-sun-1', 'sunda', 'Kawih & Kakawihan', 'Lagu Sunda bebas anu henteu kaiket ku aturan pupuh disebut:', ['Kawih', 'Pupuh', 'Biantara', 'Wawacan'], 0, 'Kawih nyaéta lalaguan Sunda anu rumpakana bébas teu kaiket ku guru lagu jeung guru wilangan.'),
  mc('k5-sun-2', 'sunda', 'Panyawat & Kaséhatan', 'Kecap basa lemes pikeun "gering" (sakit) anu dipaké keur batur nyaéta:', ['Udur', 'Damang', 'Cageur', 'Sare'], 0, 'Udur nyaéta basa lemes pikeun gering, ari damang hartina séhat.'),
  mc('k5-sun-3', 'sunda', 'Paribasa Sunda', 'Paribasa "Cikaracak ninggang batu, laun-laun jadi legok" ngajarkeun urang sangkan:', ['Getol jeung sabar dina diajar', 'Gampang nyerah', 'Loba ulin', 'Sombong ku pangabisa'], 0, 'Sagala hal anu hésé ogé bakal bisa lamun ditekunan terus-terusan.'),
  mc('k5-sun-4', 'sunda', 'Aksara & Éjaan', 'Kecap "tiasa" dina kalimah "Abdi tiasa maca aksara Sunda" hartina:', ['Bisa', 'Hayang', 'Kudu', 'Teu bisa'], 0, 'Tiasa hartina bisa atawa sanggup (basa lemes).'),
  mc('k5-sun-5', 'sunda', 'Pupuh', 'Pupuh anu watekna ngagambarkeun kanyaah jeung silih asih nyaéta:', ['Pupuh Kinanti', 'Pupuh Asmarandana', 'Pupuh Maskumambang', 'Pupuh Durma'], 1, 'Pupuh Asmarandana mibanda watek silih asih jeung nyaah.'),
  mc('k5-sun-6', 'sunda', 'Kalimah Pananya', 'Kecap pananya pikeun nanyakeun kaayaan atawa cara nyaéta:', ['Saha', 'Kumaha', 'Iraha', 'Di mana'], 1, 'Kumaha (bagaimana) dipaké pikeun nanyakeun kaayaan atawa cara.'),
  mc('k5-sun-7', 'sunda', 'Kadaharan Tradisional', 'Kadaharan khas Sunda tina sampeu anu difermentasi rasana amis disebut:', ['Peuyeum', 'Colénak', 'Surabi', 'Dodol'], 0, 'Peuyeum Bandung dijieun tina sampeu anu maké ragi.'),
  mc('k5-sun-8', 'sunda', 'Ngaran Tempat', 'Patempatan pikeun neundeun paré tradisional di lembur Sunda disebut:', ['Leuit', 'Masigit', 'Bale desa', 'Pasar'], 0, 'Leuit nyaéta gudang paré tradisional masarakat Sunda.'),
  word('k5-sun-9', 'sunda', 'Nyusun Kalimah', 'Susun kecap-kecap di handap jadi kalimah Sunda anu merenah!', ['Barudak', 'kelas', 'lima', 'keur', 'ngapalkeun', 'di', 'perpustakaan.'], '"Anak-anak kelas lima sedang belajar di perpustakaan."'),
  seq('k5-sun-10', 'sunda', 'Tatakrama Bertamu', 'Susun urutan adab nganjang ka imah babaturan!', ['Ngetrok panto jeung ngucapkeun salam', 'Diuk sanggeus dipersilahkeun', 'Ngobrol kalawan sopan', 'Amittan balik bari nganuhunkeun'], 'Tatakrama bertamu ngajarkeun sopan santun ti mimiti datang nepi ka mulang.'),

  // PJOK Kelas 5 (10)
  mc('k5-pjok-1', 'pjok', 'Permainan Bola Besar', 'Teknik dasar menendang bola menggunakan kaki bagian dalam dalam sepak bola bertujuan untuk:', ['Tendangan melambung jauh', 'Mengoper bola secara akurat ke teman', 'Menghentikan bola di udara', 'Melempar bola ke dalam'], 1, 'Kaki bagian dalam memberikan bidang sentuh luas sehingga operan lebih akurat.'),
  mc('k5-pjok-2', 'pjok', 'Bola Voli Mini', 'Teknik menerima dan mengoper bola dari arah bawah dengan kedua lengan dirapatkan disebut:', ['Servis atas', 'Passing bawah', 'Smash', 'Blocking'], 1, 'Passing bawah dipakai untuk menerima servis dan mengoper bola rendah.'),
  mc('k5-pjok-3', 'pjok', 'Atletik Lari Jarak Pendek', 'Start yang digunakan pada perlombaan lari jarak pendek (sprint) adalah:', ['Start berdiri', 'Start melayang', 'Start jongkok', 'Start duduk'], 2, 'Lari jarak pendek 60–100 meter selalu memakai start jongkok untuk tolakan kuat.'),
  mc('k5-pjok-4', 'pjok', 'Pencak Silat', 'Sikap dasar berdiri kokoh dengan menapakkan kedua kaki dalam pencak silat disebut:', ['Kuda-kuda', 'Tendangan lurus', 'Elakan samping', 'Pukulan depan'], 0, 'Kuda-kuda menjaga keseimbangan tubuh saat menyerang maupun bertahan.'),
  mc('k5-pjok-5', 'pjok', 'Kebugaran Jasmani', 'Latihan lari pelan dalam waktu agak lama (jogging) sangat baik untuk melatih daya tahan:', ['Otot jari', 'Jantung dan paru-paru', 'Kelenturan leher', 'Pendengaran'], 1, 'Jogging meningkatkan daya tahan kardiorespirasi (jantung dan paru-paru).'),
  mc('k5-pjok-6', 'pjok', 'Senam Lantai', 'Saat melakukan gerak guling depan (forward roll) di matras, bagian tubuh yang pertama menyentuh matras setelah tangan adalah:', ['Dahi', 'Tengkuk (leher belakang)', 'Lutut', 'Perut'], 1, 'Tengkuk diletakkan di matras agar gerakan berguling aman bagi kepala.'),
  mc('k5-pjok-7', 'pjok', 'Bahaya Rokok', 'Zat beracun dalam asap rokok yang menyebabkan ketergantungan dan merusak paru-paru adalah:', ['Vitamin C', 'Nikotin dan tar', 'Oksigen', 'Kalsium'], 1, 'Nikotin menimbulkan kecanduan dan tar merusak jaringan paru-paru.'),
  mc('k5-pjok-8', 'pjok', 'Renang Gaya Dada', 'Pengambilan napas pada renang gaya dada dilakukan ketika:', ['Kepala menunduk dalam air', 'Kepala terangkat ke permukaan air', 'Kaki menendang ke belakang', 'Meluncur di dasar kolam'], 1, 'Napas diambil melalui mulut saat kepala terangkat di atas permukaan air.'),
  seq('k5-pjok-9', 'pjok', 'Teknik Lompat Jauh', 'Urutkan rangkaian gerakan dalam olahraga lompat jauh!', ['Awalan berlari cepat', 'Tolakan satu kaki di papan tumpu', 'Melayang di udara', 'Mendarat dengan kedua kaki di bak pasir'], 'Empat fase lompat jauh: awalan, tolakan, melayang, dan mendarat.'),
  mc('k5-pjok-10', 'pjok', 'Pendinginan', 'Manfaat melakukan gerakan pendinginan (cooling down) setelah berolahraga adalah:', ['Menurunkan detak jantung secara bertahap dan mencegah kram', 'Membuat tubuh cepat lelah', 'Menambah cedera otot', 'Menghentikan keringat seketika'], 0, 'Pendinginan mengembalikan kondisi otot dan denyut jantung ke keadaan normal.'),

  // Seni Budaya Kelas 5 (10)
  mc('k5-seni-1', 'seni', 'Prinsip Seni Rupa', 'Pengulangan unsur garis, bentuk, atau warna secara teratur pada motif kain disebut:', ['Ritme atau irama visual', 'Perspektif', 'Gelap terang', 'Sketsa kasar'], 0, 'Ritme dalam seni rupa tercipta lewat pengulangan unsur secara harmonis.'),
  mc('k5-seni-2', 'seni', 'Ikatan & Simpul', 'Seni kerajinan tangan membuat hiasan atau tas dengan teknik menyimpul tali disebut:', ['Makrame', 'Anyaman bambu', 'Batik tulis', 'Sablon'], 0, 'Makrame adalah karya seni tekstil menggunakan berbagai variasi simpul tali.'),
  mc('k5-seni-3', 'seni', 'Tangga Nada', 'Tangga nada diatonis mayor memiliki kesan lagu yang:', ['Sedih dan sendu', 'Gembira dan bersemangat', 'Menakutkan', 'Sunyi tanpa irama'], 1, 'Contoh lagu mayor: Halo-Halo Bandung, Garuda Pancasila, Berkibarlah Benderaku.'),
  mc('k5-seni-4', 'seni', 'Tangga Nada Minor', 'Lagu wajib nasional yang bertangga nada minor dan khidmat adalah:', ['Garuda Pancasila', 'Mengheningkan Cipta', 'Maju Tak Gentar', 'Hari Merdeka'], 1, 'Mengheningkan Cipta memiliki tempo lambat dan suasana khidmat (minor).'),
  mc('k5-seni-5', 'seni', 'Tari Tradisional', 'Properti utama yang dibawa penari dalam Tari Piring dari Sumatera Barat adalah:', ['Payung', 'Piring', 'Kipas bulu', 'Topeng kayu'], 1, 'Penari Tari Piring menari lincah sambil mengayunkan piring di kedua telapak tangan.'),
  mc('k5-seni-6', 'seni', 'Gambar Cerita', 'Cerita bergambar berseri yang dilengkapi balon kata percakapan tokoh disebut:', ['Komik', 'Kaligrafi', 'Mozaik', 'Relief'], 0, 'Komik memadukan ilustrasi visual panel demi panel dengan balon kata.'),
  mc('k5-seni-7', 'seni', 'Batik Nusantara', 'Alat tradisional yang digunakan untuk melukis malam/lilin cair pada kain batik tulis adalah:', ['Canting', 'Kuas cat air', 'Pahat kayu', 'Jarum rajut'], 0, 'Canting bercucuk dipakai untuk menorehkan malam cair di atas kain mori.'),
  mc('k5-seni-8', 'seni', 'Pola Lantai Tari', 'Formasi penari yang berbaris lurus membentuk huruf V atau segitiga disebut pola lantai:', ['Garis lurus / diagonal', 'Lingkaran penuh', 'Spiral bebas', 'Acak'], 0, 'Formasi V merupakan pengembangan pola lantai garis lurus dan diagonal.'),
  seq('k5-seni-9', 'seni', 'Membuat Anyaman Kertas', 'Urutkan langkah membuat karya anyaman sederhana dari kertas warna!', ['Menyiapkan kertas lungsin dan pakan', 'Menggaris dan memotong jalur anyaman rapi', 'Menyusun anyaman selang-seling atas-bawah', 'Merapikan dan mengelem bagian tepi'], 'Anyaman dibuat dengan menjalin jalur pakan dan lungsin lalu merekatkan tepinya.'),
  mc('k5-seni-10', 'seni', 'Ansambel Musik', 'Bermain musik secara bersama-sama menggunakan beberapa alat musik yang berbeda disebut:', ['Solo vokal', 'Musik ansambel', 'Monolog', 'Deklamasi'], 1, 'Ansambel merupakan sajian musik terpadu oleh sekelompok pemain musik.'),
];

export const GRADE_6_QUESTIONS: GameQuestion[] = [
  // Matematika Kelas 6 (10)
  mc('k6-mat-1', 'matematika', 'Bilangan Bulat', 'Suhu di puncak gunung pagi hari adalah -4°C, lalu siang hari naik sebesar 11°C. Suhunya sekarang adalah:', ['7°C', '15°C', '-7°C', '-15°C'], 0, '-4 + 11 = 7°C.'),
  mc('k6-mat-2', 'matematika', 'Operasi Hitung Campuran', 'Hasil dari 24 + 12 × 3 adalah:', ['108', '60', '39', '72'], 1, 'Perkalian dikerjakan lebih dulu: 12 × 3 = 36, lalu 24 + 36 = 60.'),
  mc('k6-mat-3', 'matematika', 'Keliling Lingkaran', 'Sebuah roda berjari-jari 14 cm (π = 22/7). Berapakah keliling roda tersebut?', ['44 cm', '88 cm', '154 cm', '616 cm'], 1, 'Diameter d = 2 × 14 = 28 cm. Keliling = 22/7 × 28 = 88 cm.'),
  mc('k6-mat-4', 'matematika', 'Luas Lingkaran', 'Hitunglah luas lingkaran dengan jari-jari 7 cm (gunakan π = 22/7)!', ['44 cm²', '154 cm²', '308 cm²', '49 cm²'], 1, 'Luas = π × r × r = 22/7 × 7 × 7 = 154 cm².'),
  mc('k6-mat-5', 'matematika', 'Volume Tabung', 'Sebuah kaleng berbentuk tabung memiliki luas alas 50 cm² dan tinggi 12 cm. Volumenya adalah:', ['60 cm³', '600 cm³', '300 cm³', '120 cm³'], 1, 'Volume tabung = Luas alas × tinggi = 50 × 12 = 600 cm³.'),
  mc('k6-mat-6', 'matematika', 'Statistika (Mean)', 'Nilai ulangan Dino adalah 70, 80, 90, 80, dan 80. Rata-rata (mean) nilai Dino adalah:', ['75', '80', '82', '85'], 1, 'Jumlah = 70+80+90+80+80 = 400. Rata-rata = 400 ÷ 5 = 80.'),
  mc('k6-mat-7', 'matematika', 'Rasio / Perbandingan', 'Perbandingan jumlah kelereng Budi dan Andi adalah 3 : 5. Jika kelereng Budi 18 butir, kelereng Andi ada:', ['25 butir', '30 butir', '35 butir', '24 butir'], 1, '1 bagian = 18 ÷ 3 = 6 butir, maka kelereng Andi = 5 × 6 = 30 butir.'),
  mc('k6-mat-8', 'matematika', 'Operasi Bilangan Negatif', 'Hasil dari (-15) - (-5) adalah:', ['-20', '-10', '10', '20'], 1, 'Mengurangi bilangan negatif sama dengan menambah: -15 + 5 = -10.'),
  seq('k6-mat-9', 'matematika', 'Garis Bilangan Bulat', 'Urutkan bilangan bulat berikut dari yang nilainya paling kecil!', ['-12', '-3', '0', '5'], 'Pada garis bilangan, bilangan negatif makin ke kiri nilainya makin kecil (-12 < -3 < 0 < 5).'),
  frac('k6-mat-10', 'matematika', 'Persen & Pecahan', 'Warnai pecahan yang senilai dengan 60% pada batang 5 bagian!', 3, 5, 'bar', '60% = 60/100 = 3/5. Warnai 3 dari 5 kotak.'),

  // IPAS Kelas 6 (10)
  mc('k6-ipas-1', 'ipas', 'Sistem Gerak', 'Sendi yang memungkinkan gerakan ke segala arah, seperti pada pangkal bahu dan panggul, adalah:', ['Sendi engsel', 'Sendi peluru', 'Sendi putar', 'Sendi geser'], 1, 'Sendi peluru menghubungkan tulang lengan atas dan bahu sehingga leluasa bergerak ke segala arah.'),
  mc('k6-ipas-2', 'ipas', 'Rangkaian Listrik', 'Kelebihan rangkaian listrik paralel dibandingkan rangkaian seri di rumah adalah:', ['Hemat kabel', 'Jika satu lampu padam, lampu lain tetap menyala', 'Semua lampu menyala redup', 'Tidak membutuhkan sakelar'], 1, 'Setiap cabang rangkaian paralel terhubung langsung ke sumber listrik secara mandiri.'),
  mc('k6-ipas-3', 'ipas', 'Tata Surya', 'Planet terbesar dalam sistem tata surya kita adalah:', ['Bumi', 'Mars', 'Jupiter', 'Saturnus'], 2, 'Jupiter merupakan planet raksasa gas terbesar di tata surya.'),
  mc('k6-ipas-4', 'ipas', 'Rotasi Bumi', 'Peristiwa pergantian siang dan malam di bumi disebabkan oleh:', ['Revolusi bumi mengelilingi matahari', 'Rotasi bumi pada porosnya', 'Gerakan bulan mengelilingi bumi', 'Pasang surut air laut'], 1, 'Bumi berputar pada porosnya (rotasi) selama sekitar 24 jam menimbulkan siang dan malam.'),
  mc('k6-ipas-5', 'ipas', 'Gerhana Matahari', 'Gerhana matahari terjadi ketika posisi benda langit berurutan sebagai berikut:', ['Matahari - Bumi - Bulan', 'Matahari - Bulan - Bumi', 'Bumi - Matahari - Bulan', 'Bulan - Matahari - Bumi'], 1, 'Bulan berada tepat di antara Matahari dan Bumi sehingga cahaya matahari terhalang.'),
  mc('k6-ipas-6', 'ipas', 'Energi Terbarukan', 'Sumber energi ramah lingkungan yang tidak akan habis dipakai adalah:', ['Batu bara', 'Minyak bumi', 'Panel surya dan turbin angin', 'Gas alam'], 2, 'Sinar matahari dan angin termasuk energi terbarukan yang berkelanjutan.'),
  mc('k6-ipas-7', 'ipas', 'Adaptasi Tumbuhan', 'Tumbuhan kaktus memiliki daun berbentuk duri di gurun pasir dengan tujuan untuk:', ['Menarik serangga', 'Mengurangi penguapan air', 'Mempercepat pertumbuhan buah', 'Menyerap suara'], 1, 'Daun kecil/duri memperkecil penguapan sehingga kaktus bertahan di lingkungan kering.'),
  mc('k6-ipas-8', 'ipas', 'Sejarah Pergerakan', 'Kongres Pemuda II tanggal 28 Oktober 1928 melahirkan ikrar persatuan bangsa yaitu:', ['Piagam Jakarta', 'Sumpah Pemuda', 'Perjanjian Renville', 'Dekrit Presiden'], 1, 'Sumpah Pemuda menegaskan satu tanah air, satu bangsa, dan satu bahasa Indonesia.'),
  seq('k6-ipas-9', 'ipas', 'Urutan Planet', 'Urutkan 4 planet bagian dalam tata surya mulai dari yang terdekat dengan Matahari!', ['Merkurius', 'Venus', 'Bumi', 'Mars'], 'Empat planet dalam terdekat dari Matahari: Merkurius, Venus, Bumi, Mars.'),
  mc('k6-ipas-10', 'ipas', 'Globalisasi', 'Sikap bijak pelajar menghadapi arus informasi internet dan globalisasi adalah:', ['Meniru semua budaya asing tanpa menyaring', 'Menyaring informasi dan tetap mencintai budaya bangsa', 'Berhenti belajar teknologi', 'Menyebarkan berita tanpa mengecek kebenaran'], 1, 'Kita harus kritis memilih informasi positif sambil melestarikan jati diri bangsa.'),

  // Bahasa Indonesia Kelas 6 (10)
  mc('k6-ind-1', 'bahasa', 'Teks Pidato', 'Bagian awal pidato yang berisi ucapan penghormatan kepada hadirin dan rasa syukur disebut:', ['Pembukaan pidato', 'Isi pidato', 'Penutup pidato', 'Daftar pustaka'], 0, 'Struktur pidato terdiri dari pembukaan (salam & sapaan), isi, dan penutup.'),
  mc('k6-ind-2', 'bahasa', 'Teks Laporan', 'Teks laporan hasil pengamatan harus disusun berdasarkan:', ['Khayalan penulis', 'Fakta nyata hasil observasi', 'Desas-desus teman', 'Cerita dongeng'], 1, 'Laporan hasil pengamatan wajib objektif sesuai fakta di lapangan.'),
  mc('k6-ind-3', 'bahasa', 'Formulir', 'Hal utama yang perlu diperhatikan saat mengisi formulir pendaftaran lomba adalah:', ['Mengisi dengan data yang jujur, lengkap, dan jelas', 'Menulis dengan warna-warni acak', 'Mengosongkan nama lengkap', 'Mengarang tanggal lahir'], 0, 'Formulir resmi membutuhkan data asli yang valid dan mudah dibaca.'),
  mc('k6-ind-4', 'bahasa', 'Kalimat Efektif', 'Kalimat yang hemat kata dan tidak bertele-tele di bawah ini adalah:', ['Para hadirin sekalian dimohon berdiri.', 'Hadirin dimohon berdiri.', 'Semua para tamu-tamu sekalian dipersilakan masuk.', 'Dia masuk ke dalam ruangan kelas itu.'], 1, '"Para hadirin sekalian" bersifat pleonasme (berlebihan); cukup "Hadirin dimohon berdiri."'),
  mc('k6-ind-5', 'bahasa', 'Kata Baku', 'Manakah penulisan kata baku yang benar sesuai KBBI?', ['Nasehat, ijin, apotik', 'Nasihat, izin, apotek', 'Nasihat, ijin, apotik', 'Nasehat, izin, apotek'], 1, 'Bentuk baku yang benar menurut KBBI adalah nasihat, izin, dan apotek.'),
  mc('k6-ind-6', 'bahasa', 'Unsur Cerita', 'Pesan moral yang ingin disampaikan pengarang kepada pembaca cerita disebut:', ['Latar', 'Tokoh', 'Amanat', 'Alur'], 2, 'Amanat adalah nilai kebaikan atau pelajaran hidup di balik cerita.'),
  mc('k6-ind-7', 'bahasa', 'Ungkapan (Idiom)', '"Ayah membanting tulang demi membiayai sekolah anak-anaknya." Arti ungkapan "membanting tulang" adalah:', ['Berolahraga pagi', 'Bekerja sangat keras', 'Beristirahat siang', 'Menulis surat'], 1, 'Membanting tulang adalah idiom yang berarti bekerja keras.'),
  mc('k6-ind-8', 'bahasa', 'Sinonim', 'Persamaan kata (sinonim) dari "kolaborasi" adalah:', ['Pertentangan', 'Kerja sama', 'Perpisahan', 'Persaingan'], 1, 'Kolaborasi berarti kerja sama untuk mencapai tujuan bersama.'),
  word('k6-ind-9', 'bahasa', 'Kalimat Efektif', 'Susun kata berikut menjadi kalimat efektif!', ['Seluruh', 'siswa', 'kelas', 'enam', 'mengikuti', 'ujian', 'dengan', 'tertib.'], 'Kalimat lengkap berpola Subjek - Predikat - Objek - Keterangan.'),
  seq('k6-ind-10', 'bahasa', 'Struktur Pidato', 'Urutkan susunan teks pidato persuasif yang sistematis!', ['Salam pembuka dan ucapan syukur', 'Penyampaian gagasan utama dan argumen', 'Ajakan positif kepada pendengar', 'Kesimpulan dan salam penutup'], 'Pidato dimulai dari salam pembuka, isi argumen, ajakan, lalu penutup.'),

  // Pendidikan Pancasila Kelas 6 (10)
  mc('k6-pkn-1', 'pancasila', 'Nilai Pancasila', 'Pancasila sebagai dasar negara tercantum secara resmi di dalam Pembukaan UUD 1945 alinea ke:', ['Pertama', 'Kedua', 'Ketiga', 'Keempat'], 3, 'Rumusan kelima sila Pancasila tercantum pada alinea ke-4 Pembukaan UUD 1945.'),
  mc('k6-pkn-2', 'pancasila', 'Toleransi Beragama', 'Menghormati teman yang sedang beribadah dan menjaga ketenangan lingkungan merupakan wujud Sila ke:', ['Sila ke-1', 'Sila ke-2', 'Sila ke-3', 'Sila ke-5'], 0, 'Sila Ketuhanan Yang Maha Esa mengajarkan toleransi antarumat beragama.'),
  mc('k6-pkn-3', 'pancasila', 'Persatuan Bangsa', 'Salah satu peran Indonesia dalam organisasi negara-negara Asia Tenggara (ASEAN) adalah:', ['Menjajah negara tetangga', 'Ikut memprakarsai berdirinya ASEAN tahun 1967', 'Menutup hubungan dagang luar negeri', 'Melarang pertukaran pelajar'], 1, 'Indonesia bersama 4 negara lain mendirikan ASEAN demi perdamaian dan kerja sama kawasan.'),
  mc('k6-pkn-4', 'pancasila', 'Hak Asasi Anak', 'Hak anak untuk memperoleh pendidikan yang layak dijamin oleh negara dalam:', ['Peraturan permainan', 'UUD Negara Republik Indonesia Tahun 1945', 'Jadwal piket', 'Buku cerita'], 1, 'Pasal 31 UUD 1945 menjamin setiap warga negara berhak mendapat pendidikan.'),
  mc('k6-pkn-5', 'pancasila', 'Kewajiban Warga', 'Membayar pajak tepat waktu dan menaati rambu lalu lintas adalah contoh kewajiban:', ['Warga negara yang bertanggung jawab', 'Wisatawan asing saja', 'Anak balita', 'Penjaga toko saja'], 0, 'Setiap warga negara wajib mematuhi hukum yang berlaku di negaranya.'),
  mc('k6-pkn-6', 'pancasila', 'Kepemimpinan', 'Pemimpin yang adil dan bijaksana selalu mengutamakan:', ['Kepentingan pribadinya', 'Kepentingan rakyat dan kebaikan bersama', 'Keluarganya saja', 'Keuntungan sepihak'], 1, 'Pemimpin amanah mendahulukan kepentingan umum di atas kepentingan pribadi.'),
  mc('k6-pkn-7', 'pancasila', 'Cinta Produk Lokal', 'Menggunakan batik tulis karya perajin lokal merupakan bentuk cinta tanah air sesuai nilai:', ['Sila ke-3', 'Sila ke-1', 'Sila ke-4', 'Sila ke-2'], 0, 'Bangga memakai produk buatan bangsa sendiri memperkuat persatuan dan ekonomi nasional.'),
  mc('k6-pkn-8', 'pancasila', 'Musyawarah', 'Dalam demokrasi, jika musyawarah belum mencapai mufakat setelah dibahas panjang, cara terakhir yang sah adalah:', ['Membatalkan acara', 'Pemungutan suara terbanyak (voting)', 'Bertengkar di luar ruangan', 'Membiarkan ketua memilih sendiri diam-diam'], 1, 'Voting ditempuh secara tertib bila musyawarah mufakat tidak tercapai.'),
  seq('k6-pkn-9', 'pancasila', 'Lambang Sila Pancasila', 'Urutkan lambang sila Pancasila dari Sila ke-2 hingga Sila ke-5!', ['Rantai Emas', 'Pohon Beringin', 'Kepala Banteng', 'Padi dan Kapas'], 'Urutan lambang sila 2–5: Rantai (2), Pohon Beringin (3), Kepala Banteng (4), Padi & Kapas (5).'),
  mc('k6-pkn-10', 'pancasila', 'Sila ke-2', 'Menggalang dana kemanusiaan untuk membantu korban bencana alam mengamalkan nilai:', ['Kemanusiaan yang adil dan beradab', 'Ketuhanan', 'Kerakyatan', 'Persatuan'], 0, 'Empati dan tolong-menolong sesama manusia adalah inti Sila ke-2.'),

  // Bahasa Inggris Kelas 6 (10)
  mc('k6-eng-1', 'inggris', 'Simple Past Tense', 'Yesterday, Siti ______ her grandmother in Bandung.', ['visit', 'visited', 'visiting', 'visits'], 1, 'Kata keterangan waktu "Yesterday" menggunakan bentuk lampau (verb 2): visited.'),
  mc('k6-eng-2', 'inggris', 'Simple Future Tense', 'Tomorrow morning, we ______ go to the museum together.', ['was', 'will', 'did', 'were'], 1, '"Tomorrow" (besok) menggunakan auxiliary "will" untuk masa depan.'),
  mc('k6-eng-3', 'inggris', 'Past Tense Irregular', '"I went to the library two days ago." Kata "went" adalah bentuk lampau dari:', ['go', 'come', 'run', 'read'], 0, 'Verb 1: go → Verb 2 (lampau): went.'),
  mc('k6-eng-4', 'inggris', 'Professions & Dreams', 'Budi likes designing tall buildings and bridges. He wants to be an:', ['Architect', 'Doctor', 'Librarian', 'Tailor'], 0, 'Architect artinya arsitek yang merancang bangunan.'),
  mc('k6-eng-5', 'inggris', 'Asking Directions', '"Excuse me, could you tell me the way to the post office?" Kalimat ini untuk:', ['Menanyakan harga buku', 'Menanyakan arah menuju kantor pos', 'Memesan makanan', 'Memperkenalkan teman'], 1, '"The way to..." digunakan untuk menanyakan arah jalan.'),
  mc('k6-eng-6', 'inggris', 'Feelings', 'Dina won the first prize in the science competition. She feels very:', ['Sad', 'Proud and happy', 'Angry', 'Sleepy'], 1, 'Menang lomba membuat seseorang merasa bangga dan bahagia (proud and happy).'),
  mc('k6-eng-7', 'inggris', 'Question Words', '______ did you buy those new pencils? "At the bookstore."', ['Who', 'Where', 'When', 'Why'], 1, 'Jawaban berupa tempat ("At the bookstore") ditanyakan dengan "Where" (di mana).'),
  mc('k6-eng-8', 'inggris', 'Imperative Notice', 'When you see a sign "Keep Quiet" in the library, you must:', ['Sing loudly', 'Not make noise', 'Run around', 'Eat snacks'], 1, '"Keep Quiet" berarti harap tenang dan tidak membuat kegaduhan.'),
  word('k6-eng-9', 'inggris', 'Past Tense Sentence', 'Susun kata menjadi kalimat bentuk lampau yang benar!', ['We', 'played', 'badminton', 'in', 'the', 'yard', 'yesterday.'], '"Kami bermain bulu tangkis di halaman kemarin."'),
  seq('k6-eng-10', 'inggris', 'Time Sequence', 'Urutkan kata keterangan waktu mulai dari yang sudah lewat hingga yang akan datang!', ['Last week', 'Yesterday', 'Today', 'Tomorrow'], 'Urutan waktu: Minggu lalu, Kemarin, Hari ini, Besok.'),

  // Basa Sunda Kelas 6 (10)
  mc('k6-sun-1', 'sunda', 'Biantara (Pidato)', 'Naskah atawa kagiatan nyarita di hareupeun jalma réa pikeun nepikeun hiji hal disebut:', ['Biantara', 'Carpon', 'Dongéng', 'Pupujian'], 0, 'Biantara dina basa Indonésia hartina pidato.'),
  mc('k6-sun-2', 'sunda', 'Globalisasi & Téknologi', 'Sikep urang dina ngagunakeun telepon sélulér jeung internét kuduna:', ['Dipaké pikeun néangan élmu jeung komunikasi anu hadé', 'Dipaké ulin nepi ka poho diajar', 'Dipaké nyebarkeun béja bohong', 'Teu perlu diajar nanaon'], 0, 'Téknologi kudu dimangpaatkeun pikeun hal positif jeung diajar.'),
  mc('k6-sun-3', 'sunda', 'Wirausaha', 'Jalma anu ngajalankeun usaha sorangan kalawan kréatif jeung jujur disebut:', ['Wirausahawan', 'Pamilon', 'Panénjo', 'Pangunjung'], 0, 'Wirausaha ngalatih kamandirian jeung kréativitas.'),
  mc('k6-sun-4', 'sunda', 'Basa Lemes', 'Kecap "ningali" (melihat) basa lemesna keur batur nyaéta:', ['Ningali', 'Ningal', 'Nénjo', 'Ningali pisan'], 1, 'Ningal atawa ningali; dina tata krama Sunda lemes keur sorangan "ningal", keur batur "ningali" / "merhatoskeun".'),
  mc('k6-sun-5', 'sunda', 'Kalimah Aktif & Pasif', 'Kalimah "Buku dibaca ku Sari" kaasup kana wangun kalimah:', ['Aktif', 'Pasif', 'Pananya', 'Paréntah'], 1, 'Cirina maké rarangkén "di-" (dibaca), nuduhkeun kalimah pasif.'),
  mc('k6-sun-6', 'sunda', 'Babasan Sunda', 'Hartina babasan "gedé hulu" nyaéta:', ['Sombong atawa adigung', 'Sirahna gedé', 'Pinter pisan', 'Bageur ka batur'], 0, 'Gedé hulu hartina sombong, ari "handap asor" hartina rendah hati.'),
  mc('k6-sun-7', 'sunda', 'Pahlawan Sunda', 'Pahlawan nasional ti Jawa Barat anu ngadegkeun sakola pikeun kaom wanoja nyaéta:', ['R.A. Kartini', 'Dewi Sartika', 'Cut Nyak Dien', 'Martha Christina Tiahahu'], 1, 'Raden Dewi Sartika ngadegkeun Sakola Istri di Bandung pikeun ngamajukeun pendidikan wanoja.'),
  mc('k6-sun-8', 'sunda', 'Lingkungan Bersih', 'Ngarawat tatangkalan jeung miceun runtah kana tempatna ngajadikeun lingkungan:', ['Kotor', 'Asri jeung séhat', 'Ruksak', 'Banjir'], 1, 'Lingkungan anu asri ngajaga kaséhatan sakabéh warga.'),
  word('k6-sun-9', 'sunda', 'Kalimah Biantara', 'Susun kalimah bubuka biantara Sunda anu sopan!', ['Hadirin', 'anu', 'dipikahormat,', 'hayu', 'urang', 'muji', 'syukur', 'ka', 'Gusti.'], '"Hadirin yang terhormat, mari kita memanjatkan syukur kepada Tuhan."'),
  seq('k6-sun-10', 'sunda', 'Susunan Biantara', 'Susun bagian-bagian biantara Sunda anu bener!', ['Salam bubuka jeung muji syukur', 'Eusi biantara ngeunaan téma', 'Harepan jeung ajakan kahadéan', 'Salam panutup (Wassalamualaikum / Hatur nuhun)'], 'Runtuyan biantara: bubuka, eusi, ajakan, tuluy panutup.'),

  // PJOK Kelas 6 (10)
  mc('k6-pjok-1', 'pjok', 'Permainan Invasi (Basket)', 'Teknik memantul-mantulkan bola ke lantai sambil berjalan atau berlari dalam bola basket disebut:', ['Passing', 'Dribbling', 'Shooting', 'Pivot'], 1, 'Dribbling atau menggiring bola membawa bola bergerak menuju ring lawan.'),
  mc('k6-pjok-2', 'pjok', 'Permainan Net (Bulu Tangkis)', 'Pukulan keras dan menukik tajam ke area lawan untuk mematikan permainan dalam bulu tangkis disebut:', ['Servis pendek', 'Lob', 'Smash', 'Dropshot'], 2, 'Smash adalah pukulan serangan tercepat dan menukik tajam.'),
  mc('k6-pjok-3', 'pjok', 'Kebugaran Jasmani', 'Bentuk latihan untuk melatih kekuatan otot perut dengan posisi tidur telentang menekuk lutut adalah:', ['Push-up', 'Sit-up', 'Pull-up', 'Squat jump'], 1, 'Sit-up melatih otot perut, sedangkan push-up melatih otot lengan dan dada.'),
  mc('k6-pjok-4', 'pjok', 'Atletik Lari Estafet', 'Dalam perlombaan lari estafet 4 × 100 meter, alat yang dipindahkan dari satu pelari ke pelari berikutnya adalah:', ['Bola kasti', 'Tongkat estafet', 'Simpai', 'Bendera'], 1, 'Pelari estafet mengoper tongkat estafet di zona pergantian.'),
  mc('k6-pjok-5', 'pjok', 'Senam Irama', 'Hal terpenting yang menyatukan gerakan dalam senam irama adalah kesesuaian antara gerak tubuh dan:', ['Ketukan musik/irama', 'Tinggi matras', 'Berat bola', 'Lebar lapangan'], 0, 'Senam ritmik/irama mengutamakan keluwesan dan ketepatan gerak mengikuti irama.'),
  mc('k6-pjok-6', 'pjok', 'Kesehatan Reproduksi', 'Menjaga kebersihan tubuh dan mengganti pakaian dalam secara rutin minimal dua kali sehari bertujuan untuk:', ['Menjaga kesehatan kulit dan mencegah penyakit infeksi', 'Membuat tubuh cepat mengantuk', 'Mengurangi tinggi badan', 'Memboroskan air'], 0, 'Kebersihan diri sangat penting terutama pada masa pubertas agar terhindar dari kuman.'),
  mc('k6-pjok-7', 'pjok', 'Bola Kasti / Rounders', 'Dalam permainan rounders, seorang pemukul yang berhasil memukul bola dan lari melewati semua base hingga ruang bebas tanpa mati mendapat poin:', ['Home run', 'Offside', 'Throw in', 'Corner kick'], 0, 'Home run memberikan nilai tertinggi saat pelari kembali ke home base dalam satu pukulan.'),
  mc('k6-pjok-8', 'pjok', 'Keselamatan Air', 'Tindakan paling aman saat melihat teman kesulitan berenang di kolam yang dalam bagi siswa kelas 6 adalah:', ['Langsung melompat tanpa bisa berenang', 'Menjulurkan galah/pelampung dari tepi kolam dan memanggil pengawas', 'Menonton dari jauh saja', 'Pergi meninggalkan lokasi'], 1, 'Pertolongan dari tepi dengan pelampung atau memanggil penjaga pantai/kolam menghindari korban tambahan.'),
  seq('k6-pjok-9', 'pjok', 'Siklus Latihan Olahraga', 'Urutkan tahapan sesi olahraga yang sehat dan aman!', ['Berdoa dan cek kondisi tubuh', 'Pemanasan dan peregangan otot', 'Latihan inti / permainan', 'Pendinginan untuk pemulihan'], 'Urutan latihan benar mencegah cedera: persiapan, pemanasan, inti, pendinginan.'),
  mc('k6-pjok-10', 'pjok', 'Pencegahan Cedera', 'Penanganan awal pada cedera keseleo ringan di pergelangan kaki adalah mengistirahatkan kaki dan:', ['Mengompres dengan es yang dibungkus kain', 'Mengurut dengan keras secara paksa', 'Dipakai lari cepat terus', 'Disiram air mendidih'], 0, 'Metode RICE (Rest, Ice, Compression, Elevation) meredakan pembengkakan cedera keseleo.'),

  // Seni Budaya Kelas 6 (10)
  mc('k6-seni-1', 'seni', 'Reklame Visual', 'Media visual berupa gambar dan tulisan menarik di tempat umum untuk menawarkan produk atau ajakan disebut:', ['Reklame / Poster', 'Kaligrafi', 'Relief candi', 'Sketsa pensil'], 0, 'Reklame bertujuan menginformasikan sekaligus mengajak masyarakat.'),
  mc('k6-seni-2', 'seni', 'Patung 3 Dimensi', 'Teknik membuat patung dengan cara mengurangi bagian bahan yang keras seperti kayu atau batu menggunakan pahat disebut:', ['Teknik butsir', 'Teknik pahat/ukir', 'Teknik cor/cetak', 'Teknik lipat'], 1, 'Memahat mengurangi bahan sedikit demi sedikit hingga terbentuk patung.'),
  mc('k6-seni-3', 'seni', 'Interval Nada', 'Jarak antara satu nada dengan nada lainnya dalam musik disebut:', ['Tempo', 'Interval nada', 'Dinamika', 'Birama'], 1, 'Interval nada menentukan keharmonisan melodi dan akor dalam musik.'),
  mc('k6-seni-4', 'seni', 'Tari Kreasi Daerah', 'Tari kreasi daerah adalah tarian yang:', ['Menghapus seluruh budaya bangsa', 'Dikembangkan dari gerak tari tradisional dengan sentuhan baru yang segar', 'Hanya boleh ditarikan sendiri', 'Tidak memiliki iringan musik'], 1, 'Tari kreasi memadukan akar tradisi Nusantara dengan pola gerak dan busana inovatif.'),
  mc('k6-seni-5', 'seni', 'Pameran Karya Seni', 'Tujuan diadakannya pameran karya seni rupa di sekolah adalah:', ['Menyembunyikan gambar siswa', 'Mengapresiasi dan memamerkan hasil kreativitas siswa kepada warga sekolah', 'Membuang bahan bekas', 'Menggantikan pelajaran olahraga'], 1, 'Pameran menumbuhkan rasa percaya diri pencipta karya dan apresiasi penonton.'),
  mc('k6-seni-6', 'seni', 'Unsur Poster', 'Ciri kalimat yang efektif pada poster layanan masyarakat adalah:', ['Panjang berparagraf-paragraf', 'Singkat, jelas, padat, dan mudah diingat', 'Memakai huruf sangat kecil', 'Tanpa judul sama sekali'], 1, 'Poster dibaca sambil lalu, sehingga teksnya harus ringkas dan mencolok.'),
  mc('k6-seni-7', 'seni', 'Daur Ulang Kreatif', 'Mengubah botol plastik bekas menjadi pot tanaman hias gantung merupakan prinsip:', ['Reduce', 'Recycle (daur ulang kreatif)', 'Pembakaran sampah', 'Penimbunan'], 1, 'Recycle mengolah barang bekas menjadi benda baru yang bernilai guna dan estetis.'),
  mc('k6-seni-8', 'seni', 'Musik Daerah', 'Alat musik Sasando yang berdawai unik dan berasal dari Nusa Tenggara Timur dimainkan dengan cara:', ['Ditiup', 'Dipetik', 'Digesek', 'Dipukul'], 1, 'Sasando terbuat dari bambu dan daun lontar yang dimainkan dengan dipetik.'),
  seq('k6-seni-9', 'seni', 'Membuat Poster', 'Urutkan langkah merancang poster kampanye menjaga lingkungan sekolah!', ['Menentukan tema dan pesan utama poster', 'Membuat sketsa tata letak gambar dan judul', 'Mewarnai ilustrasi dengan kontras yang jelas', 'Menulis kalimat ajakan yang singkat dan tegas'], 'Poster yang kuat disusun dari tema, sketsa layout, pewarnaan kontras, dan pesan singkat.'),
  mc('k6-seni-10', 'seni', 'Apresiasi Seni', 'Sikap menghargai karya seni teman di kelas dapat ditunjukkan dengan cara:', ['Mencoret-coret gambar teman', 'Memberi pujian dan masukan yang membangun dengan sopan', 'Menertawakan kekurangan karya', 'Merobek poster kelompok lain'], 1, 'Apresiasi seni menumbuhkan semangat berkarya bersama.'),
];

export const UPPER_SUMMARIES: Record<5 | 6, Record<SubjectId, SubjectSummary>> = {
  5: {
    matematika: {
      title: 'Inti Materi Matematika Kelas 5',
      keyPoints: [
        'Penjumlahan dan pengurangan pecahan dilakukan dengan menyamakan penyebut terlebih dahulu.',
        'Volume balok = p × l × t, sedangkan Volume kubus = s × s × s.',
        'Kecepatan = Jarak ÷ Waktu · Skala = Jarak Peta ÷ Jarak Sebenarnya.',
      ],
      quickExamples: [
        { label: 'Pecahan & Desimal', value: '3/4 = 0,75 = 75%' },
        { label: 'Kecepatan', value: '120 km ÷ 2 jam = 60 km/jam' },
      ],
    },
    ipas: {
      title: 'Inti Materi IPAS Kelas 5',
      keyPoints: [
        'Alveolus di paru-paru adalah tempat pertukaran oksigen (O₂) dan karbon dioksida (CO₂).',
        'Sifat cahaya (merambat lurus, dipantulkan, dibiaskan) dan perpindahan kalor (konduksi, konveksi, radiasi).',
        'Indonesia adalah negara maritim sekaligus agraris; Proklamasi Kemerdekaan diperingati setiap 17 Agustus 1945.',
      ],
      quickExamples: [
        { label: 'Pencernaan', value: 'Usus halus menyerap sari makanan' },
        { label: 'Kalor Radiasi', value: 'Panas matahari sampai ke bumi tanpa perantara' },
      ],
    },
    bahasa: {
      title: 'Inti Materi Bahasa Indonesia Kelas 5',
      keyPoints: [
        'Majas hiperbola melebih-lebihkan pernyataan; kalimat langsung diapit tanda petik ("...").',
        'Teks eksplanasi menjelaskan proses terjadinya peristiwa alam atau sosial berdasarkan fakta.',
        'Pantun memiliki 4 baris: baris 1–2 sampiran dan baris 3–4 isi.',
      ],
      quickExamples: [
        { label: 'Fakta', value: 'Dapat dibuktikan nyata (contoh: tanggal sejarah)' },
        { label: 'Surat Resmi', value: 'Diawali Kop Surat lembaga pengirim' },
      ],
    },
    pancasila: {
      title: 'Inti Materi Pendidikan Pancasila Kelas 5',
      keyPoints: [
        'Hari Lahir Pancasila diperingati setiap tanggal 1 Juni.',
        'Empat norma di masyarakat: Agama, Kesusilaan (hati nurani), Kesopanan, dan Hukum (sanksi tegas negara).',
        'Keberagaman suku dan rumah adat (misal Tongkonan Toraja) memperkaya persatuan NKRI.',
      ],
      quickExamples: [
        { label: 'Musyawarah', value: 'Menerima hasil keputusan bersama dengan lapang dada' },
        { label: 'Sila ke-5', value: 'Adil dan menghargai karya orang lain' },
      ],
    },
    inggris: {
      title: 'Inti Materi Bahasa Inggris Kelas 5',
      keyPoints: [
        'Tastes: sweet (manis), sour (asam), salty (asin), bitter (pahit).',
        'Comparative degree: bigger (lebih besar), taller (lebih tinggi), smaller (lebih kecil).',
        'Prices & Health: "How much is...?" untuk harga; Dentist (dokter gigi) untuk sakit gigi (toothache).',
      ],
      quickExamples: [
        { label: 'Perbandingan', value: 'A giraffe is taller than a goat.' },
        { label: 'Ordinal', value: '1st (First), 2nd (Second), 3rd (Third)' },
      ],
    },
    sunda: {
      title: 'Inti Materi Basa Sunda Kelas 5',
      keyPoints: [
        'Kawih nyaéta lagu Sunda bébas, ari pupuh kaiket ku guru lagu jeung guru wilangan (contona Asmarandana).',
        'Paribasa "Cikaracak ninggang batu" ngajarkeun katetepan haté jeung kasabaran.',
        'Leuit nyaéta tempat nyimpen paré tradisional; Peuyeum nyaéta kadaharan tina sampeu.',
      ],
      quickExamples: [
        { label: 'Basa Lemes', value: 'Udur = Sakit · Tiasa = Bisa' },
        { label: 'Kecap Pananya', value: 'Kumaha = Bagaimana' },
      ],
    },
    pjok: {
      title: 'Inti Materi PJOK Kelas 5',
      keyPoints: [
        'Sepak bola (mengoper dengan kaki bagian dalam) & Voli mini (passing bawah).',
        'Lari jarak pendek memakai start jongkok; lompat jauh melalui fase awalan, tolakan, melayang, mendarat.',
        'Bahaya nikotin dan tar dalam rokok merusak kesehatan jantung serta paru-paru.',
      ],
      quickExamples: [
        { label: 'Pencak Silat', value: 'Kuda-kuda menjaga keseimbangan tubuh' },
        { label: 'Pendinginan', value: 'Menurunkan detak jantung & cegah kram otot' },
      ],
    },
    seni: {
      title: 'Inti Materi Seni Budaya Kelas 5',
      keyPoints: [
        'Tangga nada diatonis mayor bernuansa gembira; minor bernuansa khidmat atau sedih.',
        'Makrame (seni simpul tali), batik tulis (memakai canting), dan anyaman (jalinan lungsin-pakan).',
        'Musik ansambel dimainkan berkelompok dengan ragam alat musik berbeda.',
      ],
      quickExamples: [
        { label: 'Lagu Minor', value: 'Mengheningkan Cipta' },
        { label: 'Tari Piring', value: 'Berasal dari Sumatera Barat' },
      ],
    },
  },
  6: {
    matematika: {
      title: 'Inti Materi Matematika Kelas 6',
      keyPoints: [
        'Operasi bilangan bulat negatif dan positif, serta urutan hitung campuran (× dan ÷ lebih dulu daripada + dan -).',
        'Lingkaran: Keliling = π × d (atau 2 × π × r) dan Luas = π × r × r (π = 22/7 atau 3,14).',
        'Volume tabung = Luas alas × tinggi · Rata-rata (Mean) = Jumlah seluruh data ÷ Banyak data.',
      ],
      quickExamples: [
        { label: 'Bilangan Bulat', value: '-4 + 11 = 7 · -15 - (-5) = -10' },
        { label: 'Lingkaran r=7', value: 'Luas = 22/7 × 7 × 7 = 154 cm²' },
      ],
    },
    ipas: {
      title: 'Inti Materi IPAS Kelas 6',
      keyPoints: [
        'Sendi peluru bergerak ke segala arah; rangkaian listrik paralel menjaga lampu lain tetap menyala bila satu mati.',
        'Rotasi bumi menyebabkan siang-malam; Gerhana matahari terjadi saat posisi Matahari – Bulan – Bumi segaris.',
        'Tata surya: Merkurius, Venus, Bumi, Mars, Jupiter (terbesar), Saturnus, Uranus, Neptunus.',
      ],
      quickExamples: [
        { label: 'Sumpah Pemuda', value: '28 Oktober 1928 (Kongres Pemuda II)' },
        { label: 'Energi Terbarukan', value: 'Panel surya & turbin angin' },
      ],
    },
    bahasa: {
      title: 'Inti Materi Bahasa Indonesia Kelas 6',
      keyPoints: [
        'Pidato persuasif tersusun dari salam pembuka, isi argumen, ajakan, dan salam penutup.',
        'Kalimat efektif tidak boros kata (hindari "para hadirin sekalian", cukup "hadirin").',
        'Kata baku sesuai KBBI: nasihat, izin, apotek. Ungkapan "membanting tulang" berarti bekerja keras.',
      ],
      quickExamples: [
        { label: 'Formulir Resmi', value: 'Diisi jujur, lengkap, dan sesuai data asli' },
        { label: 'Sinonim', value: 'Kolaborasi = Kerja sama' },
      ],
    },
    pancasila: {
      title: 'Inti Materi Pendidikan Pancasila Kelas 6',
      keyPoints: [
        'Pancasila tercantum resmi dalam Pembukaan UUD 1945 alinea keempat; hak pendidikan dijamin Pasal 31 UUD 1945.',
        'Indonesia turut memprakarsai berdirinya ASEAN tahun 1967 untuk kerja sama damai di Asia Tenggara.',
        'Pemimpin amanah mengutamakan kepentingan bersama; voting dilakukan bila musyawarah belum mencapai mufakat.',
      ],
      quickExamples: [
        { label: 'Sila ke-1', value: 'Toleransi menghormati ibadah umat lain' },
        { label: 'Sila ke-3', value: 'Bangga memakai produk lokal Indonesia' },
      ],
    },
    inggris: {
      title: 'Inti Materi Bahasa Inggris Kelas 6',
      keyPoints: [
        'Simple Past Tense (masa lampau): menggunakan Verb 2 (visited, went, played) dengan penanda "yesterday / ago".',
        'Simple Future Tense (masa depan): menggunakan "will + Verb 1" untuk "tomorrow / next week".',
        'Asking directions ("the way to...") dan membaca tanda peringatan ("Keep Quiet").',
      ],
      quickExamples: [
        { label: 'Past Tense', value: 'go → went · visit → visited' },
        { label: 'Question Word', value: 'Where = menanyakan tempat' },
      ],
    },
    sunda: {
      title: 'Inti Materi Basa Sunda Kelas 6',
      keyPoints: [
        'Biantara (pidato Sunda) ngawengku salam bubuka, eusi, ajakan kahadéan, jeung salam panutup.',
        'Babasan "gedé hulu" hartina sombong, ari "handap asor" hartina rendah hati.',
        'Raden Dewi Sartika pahlawan pendidikan wanoja ti Jawa Barat; kalimah pasif maké rarangkén "di-".',
      ],
      quickExamples: [
        { label: 'Kalimah Pasif', value: 'Buku dibaca ku Sari' },
        { label: 'Téknologi', value: 'Internét pikeun néangan élmu positif' },
      ],
    },
    pjok: {
      title: 'Inti Materi PJOK Kelas 6',
      keyPoints: [
        'Basket (dribbling = menggiring bola), Bulu tangkis (smash = pukulan menukik tajam), Rounders (home run).',
        'Sit-up melatih kekuatan otot perut; lari estafet mengoper tongkat antar pelari.',
        'Penanganan awal keseleo memakai prinsip RICE (istirahat & kompres es dibungkus kain) serta menjaga kebersihan diri.',
      ],
      quickExamples: [
        { label: 'Tahap Latihan', value: 'Pemanasan → Latihan Inti → Pendinginan' },
        { label: 'Keselamatan Air', value: 'Beri pelampung dari tepi & panggil pengawas' },
      ],
    },
    seni: {
      title: 'Inti Materi Seni Budaya Kelas 6',
      keyPoints: [
        'Poster/reklame harus memiliki kalimat singkat, jelas, padat, dan warna kontras yang menarik perhatian.',
        'Teknik pahat/ukir mengurangi bahan keras seperti kayu/batu; Recycle mendaur ulang barang bekas menjadi karya.',
        'Interval nada mengukur jarak antar nada; Sasando adalah alat musik petik tradisional dari NTT.',
      ],
      quickExamples: [
        { label: 'Tari Kreasi', value: 'Mengembangkan gerak tradisional secara inovatif' },
        { label: 'Pameran Sekolah', value: 'Melatih apresiasi & percaya diri siswa' },
      ],
    },
  },
};
