import { SubjectId } from '../types/game';
import { ACTIVE_GRADE } from '../config/grade';
import { LOWER_SUMMARIES } from './gradesLower';
import { UPPER_SUMMARIES } from './gradesUpper';

export interface SubjectSummary {
  title: string;
  keyPoints: string[];
  quickExamples: { label: string; value: string }[];
}

const GRADE_4_SUMMARIES: Record<SubjectId, SubjectSummary> = {
  matematika: {
    title: 'Inti Materi Matematika Kelas 4',
    keyPoints: [
      'Pecahan senilai diperoleh dengan mengali atau membagi pembilang dan penyebut dengan angka yang sama (misal 1/2 = 2/4 = 3/6).',
      'KPK adalah kelipatan persekutuan terkecil, sedangkan FPB adalah faktor persekutuan terbesar dari dua bilangan.',
      'Keliling persegi = 4 × sisi; Luas persegi = sisi × sisi. Keliling persegi panjang = 2 × (p + l); Luas = p × l.',
      'Sudut siku-siku besarnya tepat 90°, sudut lancip kurang dari 90°, dan sudut tumpul lebih dari 90° hingga 180°.',
    ],
    quickExamples: [
      { label: 'Pecahan Senilai', value: '2/3 = 4/6 = 6/9' },
      { label: 'Luas Persegi Panjang', value: 'p = 8 cm, l = 5 cm → L = 40 cm²' },
    ],
  },
  ipas: {
    title: 'Inti Materi IPAS Kelas 4',
    keyPoints: [
      'Tumbuhan melakukan fotosintesis di daun dengan bantuan cahaya matahari, air, dan karbon dioksida untuk menghasilkan makanan & oksigen.',
      'Perubahan wujud benda: Mencair (padat → cair), Membeku (cair → padat), Menguap (cair → gas), Mengembun (gas → cair), Menyublim (padat → gas).',
      'Gaya dapat mengubah arah, kecepatan, dan bentuk benda (gaya otot, gaya gesek, gaya magnet, dan gaya gravitasi).',
      'Rantai makanan menggambarkan perpindahan energi dari produsen (tumbuhan) → konsumen I → konsumen II → pengurai.',
    ],
    quickExamples: [
      { label: 'Proses Fotosintesis', value: 'Air + CO₂ + Cahaya → Glukosa + O₂' },
      { label: 'Contoh Perubahan Energi', value: 'Setrika: Energi Listrik → Panas' },
    ],
  },
  bahasa: {
    title: 'Inti Materi Bahasa Indonesia Kelas 4',
    keyPoints: [
      'Kalimat efektif memiliki struktur jelas: Subjek (S) + Predikat (P) + Objek (O) + Keterangan (K).',
      'Ide pokok adalah gagasan utama yang menjadi inti pembahasan di dalam satu paragraf.',
      'Kalimat transitif membutuhkan objek (contoh: Adik membaca buku), sedangkan intransitif tidak membutuhkan objek (contoh: Adik tidur).',
      'Majas personifikasi mengumpamakan benda mati seolah-olah memiliki sifat atau kegiatan seperti manusia.',
    ],
    quickExamples: [
      { label: 'Pola SPOK', value: 'Siti (S) menulis (P) surat (O) di kamar (K)' },
      { label: 'Antonim & Sinonim', value: 'Rajin ↔ Malas · Cerdas = Pintar' },
    ],
  },
  pancasila: {
    title: 'Inti Materi Pendidikan Pancasila Kelas 4',
    keyPoints: [
      'Sila 1 (Bintang): Ketuhanan · Sila 2 (Rantai): Kemanusiaan · Sila 3 (Pohon Beringin): Persatuan · Sila 4 (Kepala Banteng): Musyawarah · Sila 5 (Padi & Kapas): Keadilan.',
      'Bhinneka Tunggal Ika berarti berbeda-beda suku, bahasa, dan budaya, tetapi tetap satu jua dalam NKRI.',
      'Keputusan bersama di sekolah maupun di lingkungan masyarakat sebaiknya diambil melalui musyawarah untuk mufakat.',
      'Hak dan kewajiban harus dijalankan secara seimbang di rumah, sekolah, maupun masyarakat.',
    ],
    quickExamples: [
      { label: 'Musyawarah', value: 'Mengutamakan kepentingan bersama & mufakat' },
      { label: 'Semboyan Negara', value: 'Bhinneka Tunggal Ika' },
    ],
  },
  inggris: {
    title: 'Inti Materi Bahasa Inggris Kelas 4',
    keyPoints: [
      'Numbers & Telling Time: "It is seven o’clock" (jam 7 tepat), "Half past seven" (jam 07.30).',
      'Daily Activities (Present Continuous / Simple): "I am reading a book", "She goes to school at 06.30".',
      'Rooms in the House & Prepositions: Kitchen (dapur), Bedroom (kamar tidur), Living room (ruang tamu); in, on, under, beside.',
      'Transportation & Polite Requests: "May I borrow your pencil, please?" · "Thank you / You are welcome".',
    ],
    quickExamples: [
      { label: 'Telling Time', value: '08.30 = Half past eight' },
      { label: 'Polite Phrase', value: 'Excuse me, may I wash my hands?' },
    ],
  },
  sunda: {
    title: 'Inti Materi Basa Sunda Kelas 4',
    keyPoints: [
      'Undak-usuk basa (Tatakrama): gunakan basa lemes untuk orang tua/guru (misal: "abdi" = saya, "tuang" / "neda" = makan, "angkat" = pergi).',
      'Ngaran sasatoan jeung tutuwuhan: ucing (kucing), manuk (burung), lauk (ikan), tangkal kalapa (pohon kelapa).',
      'Paguneman nyaéta obrolan dua urang atawa leuwih anu sopan tur merenah.',
      'Pupuh jeung kaulinan barudak Sunda saperti congklak, oray-orayan, jeung angklung ngajarkeun hirup sauyunan.',
    ],
    quickExamples: [
      { label: 'Basa Lemes', value: 'Wilujeng énjing = Selamat pagi' },
      { label: 'Sapaan Sopan', value: 'Hatur nuhun = Terima kasih' },
    ],
  },
  pjok: {
    title: 'Inti Materi PJOK Kelas 4',
    keyPoints: [
      'Gerak dasar dibagi 3: Lokomotor (berpindah tempat: lari, lompat), Non-lokomotor (di tempat: menekuk, memutar), dan Manipulatif (memakai alat: menendang bola).',
      'Pemanasan sebelum olahraga penting untuk menyiapkan otot agar tidak cedera.',
      'Pola hidup sehat meliputi makanan bergizi seimbang (4 sehat 5 sempurna), minum air cukup, istirahat 8–9 jam, dan menjaga kebersihan.',
      'Sportivitas berarti jujur, mematuhi aturan permainan, dan menghargai lawan maupun teman satu tim.',
    ],
    quickExamples: [
      { label: 'Gerak Lokomotor', value: 'Berjalan, berlari, melompat' },
      { label: 'Kebugaran', value: 'Push-up melatih kekuatan otot lengan' },
    ],
  },
  seni: {
    title: 'Inti Materi Seni Budaya (SBdP) Kelas 4',
    keyPoints: [
      'Warna primer terdiri dari Merah, Kuning, dan Biru. Campuran dua warna primer menghasilkan warna sekunder (Oranye, Hijau, Ungu).',
      'Seni rupa 2 dimensi hanya punya panjang & lebar (lukisan, kolase, batik), sedangkan 3 dimensi punya ruang/volume (patung, gerabah).',
      'Alat musik ritmis (tidak bernada: gendang, rebana, marakas) menjaga ketukan, sedangkan melodis (bernadanya: angklung, pianika, seruling) membawakan lagu.',
      'Tari daerah Indonesia kaya ragam pola lantai (lurus, melengkung, zig-zag) sesuai makna tarian.',
    ],
    quickExamples: [
      { label: 'Campuran Warna', value: 'Biru + Kuning = Hijau · Merah + Biru = Ungu' },
      { label: 'Alat Musik Jabar', value: 'Angklung (melodis dari bambu)' },
    ],
  },
};

const ALL_SUMMARIES: Record<1 | 2 | 3 | 4 | 5 | 6, Record<SubjectId, SubjectSummary>> = {
  1: LOWER_SUMMARIES[1],
  2: LOWER_SUMMARIES[2],
  3: LOWER_SUMMARIES[3],
  4: GRADE_4_SUMMARIES,
  5: UPPER_SUMMARIES[5],
  6: UPPER_SUMMARIES[6],
};

export const SUBJECT_SUMMARIES: Record<SubjectId, SubjectSummary> = ALL_SUMMARIES[ACTIVE_GRADE];

export interface AvatarDef {
  id: string;
  name: string;
  role: string;
  cost: number; // 0 = gratis bawaan
  bgHex: string;
  accentHex: string;
  symbol: string;
}

export const AVATAR_CATALOG: AvatarDef[] = [
  {
    id: 'garuda_muda',
    name: 'Garuda Muda',
    role: 'Pelajar Pancasila',
    cost: 0,
    bgHex: '#EFF6FF',
    accentHex: '#2563EB',
    symbol: '★',
  },
  {
    id: 'bintang_sains',
    name: 'Peneliti Cilik',
    role: 'Jagoan IPAS',
    cost: 40,
    bgHex: '#ECFDF5',
    accentHex: '#059669',
    symbol: '⚗',
  },
  {
    id: 'kujang_sunda',
    name: 'Putra Sunda',
    role: 'Lestari Budaya',
    cost: 60,
    bgHex: '#F0FDFA',
    accentHex: '#0D9488',
    symbol: '♫',
  },
  {
    id: 'kapten_bola',
    name: 'Kapten Sehat',
    role: 'Atlet SD Hebat',
    cost: 80,
    bgHex: '#FEF3C7',
    accentHex: '#D97706',
    symbol: '⚡',
  },
  {
    id: 'pelukis_cilik',
    name: 'Seniman Nusantara',
    role: 'Kreatif Berkarya',
    cost: 100,
    bgHex: '#F5F3FF',
    accentHex: '#7C3AED',
    symbol: '✿',
  },
  {
    id: 'mahkota_juara',
    name: 'Juara Putrajawa',
    role: 'Bintang Sekolah',
    cost: 150,
    bgHex: '#FEF2F2',
    accentHex: '#DC2626',
    symbol: '♛',
  },
];

export interface DailyQuestDef {
  id: string;
  title: string;
  target: number;
  rewardCoins: number;
  rewardXp: number;
}

export const DAILY_QUESTS: DailyQuestDef[] = [
  {
    id: 'dq_mission',
    title: 'Selesaikan 1 misi belajar',
    target: 1,
    rewardCoins: 30,
    rewardXp: 50,
  },
  {
    id: 'dq_game',
    title: 'Mainkan 1 game di Zona Main',
    target: 1,
    rewardCoins: 25,
    rewardXp: 40,
  },
  {
    id: 'dq_streak',
    title: 'Raih kombo 3x jawaban benar',
    target: 1,
    rewardCoins: 35,
    rewardXp: 60,
  },
];
