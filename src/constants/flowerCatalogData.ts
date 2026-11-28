/**
 * @file flowerCatalogData.ts
 * Dataset awal ensiklopedia bunga, pilar sains evolusi, dan kisah personal About.
 * Menggunakan deklarasi const ketat (ES6+) dan readonly assertion (as const).
 * Seluruh foto bunga secara ketat hanya menampilkan gambar objek bunga itu sendiri (close-up/macro).
 */

import { FlowerItem, EvolutionPillar, StoryPhilosophy } from '../types/flower.types';

export const FLOWER_CATALOG: readonly FlowerItem[] = [
  {
    id: 'mawar-damask',
    name: 'Mawar Damask',
    scientificName: 'Rosa × damascena',
    originPlace: 'Dataran Tinggi Persia & Lembah Damaskus (Suriah / Timur Tengah)',
    region: 'Timur Tengah',
    historicalEra: 'Dibudidayakan sejak ~3.000 SM di taman kuno Persia',
    historyStory:
      'Tumbuh subur di lembah sejuk berpasir Persia dan Damaskus. Dipercaya sebagai salah satu kultivar mawar tertua di dunia yang dibawa oleh para peziarah dan saudagar Jalur Sutra ke Eropa pada abad ke-13. Kelopaknya pertama kali disuling oleh alkemis legendaris Ibnu Sina (Avicenna) untuk menghasilkan minyak mawar (attar of rose) murni yang menjadi lambang cinta sejati dan kemurnian jiwa.',
    unifiedStory:
      'Mawar Damask (Rosa × damascena) berakar dari dataran tinggi Persia dan lembah Damaskus (Suriah / Timur Tengah), tempat ia telah dibudidayakan sejak ~3.000 SM di taman-taman kuno. Tumbuh subur di tanah berpasir yang sejuk, kelopaknya pertama kali disuling oleh ilmuwan Ibnu Sina menjadi air mawar murni dan dibawa para saudagar Jalur Sutra ke Eropa pada abad ke-13 sebagai lambang abadi cinta sejati, rasa syukur mendalam, dan kemurnian jiwa.',
    bloomingTrait: 'Aroma manis berlapis dengan 30+ kelopak bertekstur beludru merah muda hangat yang mekar saat fajar.',
    symbolicMeaning: 'Cinta sejati yang abadi, rasa syukur mendalam, dan kelembutan jiwa.',
    imageUrl: '/images/flowers/mawar-damask.jpg',
    imageCaption: 'Objek kelopak merah muda Mawar Damask (Rosa × damascena) mekar merekah.',
    accentColorTag: '#E07A5F',
    botanicalFamily: 'Rosaceae',
    pollinators: ['Lebah Madu', 'Kumbang Bunga'],
  },
  {
    id: 'tulip-kerajaan',
    name: 'Tulip Kerajaan',
    scientificName: 'Tulipa gesneriana',
    originPlace: 'Pegunungan Pamir & Tien Shan (Asia Tengah) hingga Anatolia (Turki)',
    region: 'Asia Tengah',
    historicalEra: 'Abad ke-11 di Kesultanan Seljuk/Ottoman • Abad ke-17 di Belanda',
    historyStory:
      'Sebelum mendominasi taman-taman Eropa, tulip adalah bunga liar pegunungan berangin beku di Asia Tengah. Bunga ini dipuja oleh Sultan Ottoman dan menghiasi keramik Iznik istana Topkapi di Istanbul. Ketika dibawa ke Belanda oleh Carolus Clusius pada akhir abad ke-16, keindahannya yang simetris memicu fenomena ekonomi pertama di dunia: Tulip Mania (1634–1637).',
    unifiedStory:
      'Tulip Kerajaan (Tulipa gesneriana) mulanya tumbuh liar di lereng bebatuan bersalju Pegunungan Pamir dan Tien Shan (Asia Tengah) hingga dataran Anatolia (Turki), sebelum dipuja dan dibudidayakan di istana Kesultanan Ottoman pada abad ke-11 hingga akhirnya memicu fenomena legendaris "Tulip Mania" di Belanda pada tahun 1634. Bunga berpiala simetris ini membutuhkan masa adaptasi musim dingin di bawah tanah beku sebelum memekarkan kuncup merah anggunnya sebagai perlambang kelahiran kembali harapan dan martabat ningrat.',
    bloomingTrait: 'Membutuhkan tidur musim dingin (vernalisasi) di bawah tanah sebelum meletupkan kuncup tegak berpiala anggun.',
    symbolicMeaning: 'Keanggunan ningrat, kelahiran kembali harapan, dan ketenangan batin.',
    imageUrl: '/images/flowers/tulip-kerajaan.webp',
    imageCaption: 'Objek kuncup bunga tulip (Tulipa gesneriana) merah segar yang mekar anggun.',
    accentColorTag: '#D64545',
    botanicalFamily: 'Liliaceae',
    pollinators: ['Lebah Soliter', 'Lalat Bunga'],
  },
  {
    id: 'sakura-yoshino',
    name: 'Sakura Somei Yoshino',
    scientificName: 'Prunus × yedoensis',
    originPlace: 'Kepulauan Jepang (Berawal dari wilayah Yoshino & Edo/Tokyo)',
    region: 'Asia Timur',
    historicalEra: 'Tradisi Hanami sejak Abad ke-8 (Periode Nara & Heian)',
    historyStory:
      'Awalnya tumbuh di lereng pegunungan sebagai penanda kalender alami bagi para petani kuno bahwa musim menanam padi telah tiba. Para bangsawan Kyoto mulai mengadakan perjamuan di bawah naungan pohon sakura (Hanami). Bunga ini menjadi perwujudan filosofi Jepang "Mono no Aware"—kesadaran mendalam akan keindahan hidup yang singkat namun luar biasa berharga.',
    unifiedStory:
      'Sakura Somei Yoshino (Prunus × yedoensis) berakar dari kawasan pegunungan Yoshino dan distrik Edo di Kepulauan Jepang, di mana mekarnya kelopak bunga ini telah dirayakan sejak abad ke-8 periode Nara dan Heian melalui tradisi Hanami. Awalnya menjadi penanda waktu bagi petani kuno untuk mulai menanam padi, kelopak merah muda lembutnya mekar serentak selama 7–14 hari di awal musim semi dan menjadi lambang filosofi "Mono no Aware"—kesadaran puitis akan keindahan hidup yang sesaat namun abadi dalam sanubari.',
    bloomingTrait: 'Mekar serentak tanpa daun selama 7–14 hari di awal musim semi sebelum gugur bagai hujan salju merah muda pucat.',
    symbolicMeaning: 'Awal baru, ketulusan momen saat ini, dan kedamaian hati.',
    imageUrl: '/images/flowers/sakura-yoshino.jpg',
    imageCaption: 'Objek kuntum bunga sakura (Prunus × yedoensis) merah muda merekah merona.',
    accentColorTag: '#F4A7B9',
    botanicalFamily: 'Rosaceae',
    pollinators: ['Lebah Madu Jepang', 'Burung Mejiro'],
  },
  {
    id: 'anggrek-bulan',
    name: 'Anggrek Bulan Nusantara',
    scientificName: 'Phalaenopsis amabilis',
    originPlace: 'Hutan Hujan Tropis Nusantara (Jawa, Maluku, Kalimantan, hingga Papua)',
    region: 'Nusantara',
    historicalEra: 'Diidentifikasi oleh Georgius Everhardus Rumphius & Carl Linnaeus (1753)',
    historyStory:
      'Tumbuh bersahaja sebagai epifit pada batang-batang pohon rindang di hutan hujan kepulauan Indonesia. Anggrek Bulan tidak parasit; akarnya hanya memeluk kulit kayu sambil menyerap kelembapan kabut fajar dan nutrisi humus hujan tropis. Dikukuhkan secara resmi oleh pemerintah Indonesia sebagai "Puspa Pesona" karena keanggunan bentuknya yang menyerupai sayap kupu-kupu putih melayang.',
    unifiedStory:
      'Anggrek Bulan Nusantara (Phalaenopsis amabilis) tumbuh alami secara epifit menempel pada dahan pepohonan lembap kanopi hutan hujan tropis Jawa, Maluku, Kalimantan, hingga Papua, dan pertama kali diidentifikasi secara ilmiah oleh Carl Linnaeus pada tahun 1753. Ditetapkan sebagai "Puspa Pesona" Indonesia, bunga anggun ini hidup bersahaja menyerap kelembapan kabut fajar dan menghasilkan susunan kelopak putih bersih menyerupai kepakan kupu-kupu yang mampu bertahan mekar segar hingga 3 bulan lamanya.',
    bloomingTrait: 'Rangkaian kuntum mekar bertahap dari pangkal tangkai dan dapat bertahan segar hingga 2–3 bulan di kanopi teduh.',
    symbolicMeaning: 'Ketahanan cinta yang anggun, pesona kesucian, dan keanggunan tropis.',
    imageUrl: '/images/flowers/anggrek-bulan.jpg',
    imageCaption: 'Objek bunga anggrek bulan (Phalaenopsis amabilis) putih bersih dengan mahkota anggun.',
    accentColorTag: '#4A7C59',
    botanicalFamily: 'Orchidaceae',
    pollinators: ['Lebah Kayu (Xylocopa)', 'Kupu-kupu Hutan'],
  },
  {
    id: 'edelweis-jawa',
    name: 'Edelweis Jawa',
    scientificName: 'Anaphalis javanica',
    originPlace: 'Zona Alpin Pegunungan Tinggi Jawa (Merbabu, Lawu, Sindoro, Sumbing, Bromo, Rinjani)',
    region: 'Nusantara',
    historicalEra: 'Evolusi Zaman Es Pleistosen • Dicatat ilmiah oleh Reinwardt (1819)',
    historyStory:
      'Kerabat tumbuhan pegunungan yang bermigrasi dari kawasan Himalaya jutaan tahun lalu dan teradaptasi sempurna di kawah-kawah vulkanik Jawa. Edelweis adalah tumbuhan pionir di tanah tandus bebatuan kawah gunung api pada ketinggian 2.000–3.000 mdpl. Dijuluki "Bunga Abadi" oleh masyarakat lokal dan pendaki karena hormon etilen pada kelopaknya mencegah bunga gugur meski telah mengering.',
    unifiedStory:
      'Edelweis Jawa (Anaphalis javanica) berevolusi dari tumbuhan pegunungan Zaman Es Pleistosen dan tumbuh secara tangguh di zona alpin bibir kawah gunung berapi Jawa (Merbabu, Lawu, Sindoro, Sumbing, hingga Rinjani) pada ketinggian di atas 2.000 mdpl sebelum dicatat ilmiah oleh Georg Karl Reinwardt pada tahun 1819. Bunga majemuk mungil berwarna putih ini diselimuti bulu wol halus pelindung terpaan angin beku, serta dijuluki "Bunga Abadi" karena hormon etilennya membuat kelopak tidak layu meski mengering, melambangkan keteguhan janji dan cinta yang tak lekang waktu.',
    bloomingTrait: 'Bunga majemuk kecil berwarna putih kekuningan yang diselimuti bulu halus tebal untuk menahan terpaan angin beku alpin.',
    symbolicMeaning: 'Keteguhan janji, keberanian melangkah di masa sulit, dan keabadian cinta.',
    imageUrl: '/images/flowers/edelweis-jawa.jpg',
    imageCaption: 'Objek kuntum bunga edelweis jawa (Anaphalis javanica) putih berbulu halus khas pegunungan alpin.',
    accentColorTag: '#C2A649',
    botanicalFamily: 'Asteraceae',
    pollinators: ['Lalat Gunung Alpin', 'Kumbang Endemik'],
  },
  {
    id: 'lavender-provence',
    name: 'Lavender Provence',
    scientificName: 'Lavandula angustifolia',
    originPlace: 'Pesisir & Perbukitan Berbatu Mediterania Barat (Prancis Selatan, Spanyol, Italia)',
    region: 'Eropa',
    historicalEra: 'Digunakan sejak Era Yunani & Romawi Kuno (~500 SM)',
    historyStory:
      'Tumbuh alami di tanah kapur kering berangin yang dimandikan sinar mentari Mediterania. Nama Lavender berasal dari kata kerja Latin "lavare" yang berarti "membersihkan / mencuci", karena bangsa Romawi Kuno menggunakan kuntum keringnya di pemandian air hangat mereka. Kandungan linalool dan linalyl asetat di dalam kelopak ungunya telah terbukti secara ilmiah menenangkan sistem saraf manusia.',
    unifiedStory:
      'Lavender Provence (Lavandula angustifolia) tumbuh secara alami di lereng tanah kapur kering berangin pesisir Mediterania Barat (Prancis Selatan, Spanyol, dan Italia) dan telah dimanfaatkan sejak peradaban Yunani dan Romawi Kuno sekitar 500 SM (asal kata Latin "lavare" yang berarti membasuh). Kuntum bunganya yang ramping berwarna ungu keperakan melepaskan minyak atsiri manis beraroma linalool alami yang mampu menenangkan detak jantung, meredakan ketegangan jiwa, serta melambangkan kesetiaan dan ketenteraman batin.',
    bloomingTrait: 'Bulir bunga ungu bertumpuk ramping dengan aroma herbal manis yang menyengat lembut saat tersentuh jemari.',
    symbolicMeaning: 'Ketenangan batin, perlindungan yang lembut, dan kesetiaan tanpa syarat.',
    imageUrl: '/images/flowers/lavender-provence.jpg',
    imageCaption: 'Objek bulir bunga lavender ungu (Lavandula angustifolia) segar bermandikan cahaya.',
    accentColorTag: '#83677B',
    botanicalFamily: 'Lamiaceae',
    pollinators: ['Lebah Madu Liar', 'Kupu-kupu Biru'],
  },
  {
    id: 'teratai-suci',
    name: 'Teratai Suci',
    scientificName: 'Nelumbo nucifera',
    originPlace: 'Lembah Sungai Nil, Anak Benua India, hingga Danau Tropis Asia Tenggara',
    region: 'Asia Timur',
    historicalEra: 'Fosil biji 1.300 tahun masih berkecambah • Relief candi abad ke-7',
    historyStory:
      'Salah satu tanaman air paling dihormati dalam sejarah spiritual manusia. Mengakar di lumpur dasar danau yang gelap dan berair keruh, namun tangkainya yang kokoh menembus permukaan air untuk memekarkan bunga suci yang wangi dan bersih tanpa noda. Fenomena ini dimungkinkan oleh struktur mikroskopis kelopak berlilin nanometer yang dikenal sebagai "efek daun teratai" (lotus effect).',
    unifiedStory:
      'Teratai Suci (Nelumbo nucifera) berakar kokoh di lumpur dasar danau tenang kawasan Lembah Sungai Nil, Anak Benua India, hingga kepulauan tropis Nusantara, dengan catatan fosil biji ribuan tahun yang masih mampu berkecambah dan terukir indah pada relief candi abad ke-7. Tangkainya yang lentur menembus air keruh untuk memekarkan mahkota bunga merah muda suci yang senantiasa bersih tanpa noda berkat keajaiban struktur mikroskopis "efek daun teratai", menjadikannya simbol agung kemurnian hati, ketabahan hidup, dan pencerahan batin.',
    bloomingTrait: 'Membuka kelopak lebar-lebar di pagi hari untuk menyerap kehangatan surya dan menutup rapat kembali saat petang menjelang.',
    symbolicMeaning: 'Kemurnian yang tak ternodai lingkungan, pencerahan jiwa, dan ketabahan.',
    imageUrl: '/images/flowers/teratai-suci.jpg',
    imageCaption: 'Objek kuncup bunga teratai merah muda suci (Nelumbo nucifera) merekah di atas air.',
    accentColorTag: '#D9777F',
    botanicalFamily: 'Nelumbonaceae',
    pollinators: ['Kumbang Air', 'Lebah Air'],
  },
  {
    id: 'bunga-matahari',
    name: 'Bunga Matahari',
    scientificName: 'Helianthus annuus',
    originPlace: 'Lembah & Padang Rumput Amerika Utara (Meksiko & AS Barat Daya)',
    region: 'Amerika',
    historicalEra: 'Didomestikasi penduduk asli Amerika >4.500 tahun lalu • Dibawa ke Eropa 1510',
    historyStory:
      'Suku-suku asli Amerika seperti Hopi dan Cherokee membudidayakan bunga matahari sebagai tanaman sakral penjelmaan dewa matahari jauh sebelum tanaman jagung tersebar luas. Bunga mudanya memperlihatkan fenomena heliotropisme yang menakjubkan: menghadap ke timur di waktu fajar, menatap lurus ke atas di tengah hari, dan memalingkan kelopak ke barat saat senja untuk menyerap panas maksimum bagi serangga.',
    unifiedStory:
      'Bunga Matahari (Helianthus annuus) pertama kali didomestikasi oleh suku-suku asli Amerika di lembah padang rumput hangat Amerika Utara (Meksiko dan AS Barat Daya) lebih dari 4.500 tahun silam sebelum dibawa para penjelajah ke Eropa pada tahun 1510. Dihormati sebagai simbol dewa matahari, kuncup mudanya memperlihatkan fenomena heliotropisme yang setia mengikuti pergerakan sang surya dari timur ke barat, memekarkan piringan kelopak emas dengan susunan biji berpola fraktal spiral Fibonacci yang memancarkan optimisme, kesetiaan, dan kehangatan tulus.',
    bloomingTrait: 'Piringan kepala bunga raksasa berdiameter hingga 30 cm dengan susunan biji berpola spiral matematika Fibonacci sempurna.',
    symbolicMeaning: 'Keanggunan yang tak pernah pudar, optimisme hidup, dan kesetiaan pandangan.',
    imageUrl: '/images/flowers/bunga-matahari.jpg',
    imageCaption: 'Objek piringan kepala bunga matahari (Helianthus annuus) kuning cerah.',
    accentColorTag: '#DDA15E',
    botanicalFamily: 'Asteraceae',
    pollinators: ['Lebah Madu Liar', 'Kupu-kupu Monarch'],
  },
  {
    id: 'melati-putih',
    name: 'Melati Putih Nusantara',
    scientificName: 'Jasminum sambac',
    originPlace: 'Asia Selatan & Kepulauan Nusantara (Indonesia & Filipina)',
    region: 'Nusantara',
    historicalEra: 'Digunakan dalam ritual sakral kerajaan Nusantara sejak Abad ke-8',
    historyStory:
      'Ditetapkan sebagai "Puspa Bangsa" Indonesia. Melati melambangkan kesederhanaan, ketulusan budi pekerti, dan kesucian hati. Bunga mungil ini selalu hadir dalam upacara adat penting, mulai dari hiasan rambut mempelai pengantin Jawa dan Sunda hingga upacara kenegaraan. Aromanya yang semerbak di malam hari menjadikannya bahan teh melati tradisional yang menenangkan.',
    unifiedStory:
      'Melati Putih Nusantara (Jasminum sambac) tumbuh subur di iklim tropis Asia Selatan dan kepulauan Nusantara, di mana keharumannya telah disakralkan dalam upacara adat penting dan ritual pernikahan kerajaan sejak abad ke-8 sebelum dikukuhkan resmi sebagai "Puspa Bangsa" Indonesia. Kuntum bintang mungil berwarna putih bersih ini melepaskan aroma wangi yang sangat semerbak menjelang senja dan malam hari, menjadi lambang ketulusan budi pekerti luhur, kesucian cinta yang bersahaja, dan kerendahan hati.',
    bloomingTrait: 'Kuncup kecil bintang dengan kelopak putih bersih yang melepaskan aroma harum pekat menjelang senja dan malam.',
    symbolicMeaning: 'Kesucian hati, kerendahan hati, dan ketulusan cinta sejati.',
    imageUrl: '/images/flowers/melati-putih.jpg',
    imageCaption: 'Objek kelopak melati putih (Jasminum sambac) mungil dengan aroma semerbak.',
    accentColorTag: '#588157',
    botanicalFamily: 'Oleaceae',
    pollinators: ['Ngengat Malam (Sphingidae)', 'Kupu-kupu'],
  },
  {
    id: 'peony-kaisar',
    name: 'Peony Kaisar Tiongkok',
    scientificName: 'Paeonia suffruticosa',
    originPlace: 'Lembah Sungai Kuning & Pegunungan Qinling (Tiongkok Kuno)',
    region: 'Asia Timur',
    historicalEra: 'Dinasti Sui & Tang (618–907 M) di Kota Kuno Luoyang',
    historyStory:
      'Dijuluki sebagai "Raja Segala Bunga" (Flower of Riches and Honor) dalam kebudayaan Tiongkok kuno. Pada masa Dinasti Tang, seluruh kota Luoyang merayakan festival mekarnya peony. Penyair legendaris Li Bai mengabadikan kecantikan bunga peony dalam bait-bait sajak istananya untuk menggambarkan keanggunan seorang permaisuri.',
    unifiedStory:
      'Peony Kaisar (Paeonia suffruticosa) berakar dari lembah Sungai Kuning dan lereng pegunungan Qinling di Tiongkok Kuno, di mana mekarnya bunga ini dirayakan meriah di seantero kota kuno Luoyang pada era keemasan Dinasti Tang (618–907 M) dan diabadikan dalam sajak-sajak klasik pujangga Li Bai. Mahkota kelopaknya yang bertumpuk mewah bergelombang menyerupai gaun sutra kaisar mekar megah hingga berdiameter 20 cm, menyematkan gelar agung "Raja Segala Bunga" sebagai lambang kemakmuran, martabat ningrat, dan kebahagiaan abadi.',
    bloomingTrait: 'Kelopak bertumpuk mewah bergelombang seperti gaun sutra dengan diameter bunga mencapai 15–20 cm.',
    symbolicMeaning: 'Kemakmuran, martabat luhur, dan kebahagiaan pernikahan yang langgeng.',
    imageUrl: '/images/flowers/peony-kaisar.jpg',
    imageCaption: 'Objek mahkota bunga peony (Paeonia suffruticosa) merah muda mewah berlapis.',
    accentColorTag: '#C97A7E',
    botanicalFamily: 'Paeoniaceae',
    pollinators: ['Lebah Madu', 'Kumbang Mawar'],
  },
] as const;

export const EVOLUTION_PILLARS: readonly EvolutionPillar[] = [
  {
    id: 'pigment-evolution',
    number: '01',
    title: 'Keajaiban Pigmen Alami',
    subtitle: 'Seni Kimia di Balik Kelopak',
    description:
      'Bunga tidak semata-mata berwarna indah; setiap rona adalah molekul pertahanan dan sinyal visual. Antosianin meramu spektrum merah lembayung hingga biru ungu, sementara karotenoid menghadirkan spektrum kuning mentari dan oranye hangat.',
    scientificDetails:
      'Pigmen ini sekaligus berfungsi sebagai tabir surya alami bagi sel reproduksi bunga dari paparan sinar ultraviolet berlebih, sembari memantulkan cahaya pada panjang gelombang khusus yang cocok dengan spektrum penglihatan mata serangga penyerbuk.',
    iconName: 'palette',
    tag: 'Biokimia Tanaman',
  },
  {
    id: 'fibonacci-geometry',
    number: '02',
    title: 'Arsitektur Geometri & Simetri',
    subtitle: 'Deret Matematika Fibonacci di Alam',
    description:
      'Perhatikan susunan kelopak mawar atau pusaran biji bunga matahari: semuanya mematuhi rasio emas (Golden Ratio 1.618) dan deret angka Fibonacci. Simetri radial dan bilateral ini bukan kebetulan artistik.',
    scientificDetails:
      'Geometri presisi ini menyediakan "helipad" pendaratan yang stabil bagi lebah dan memandu mereka langsung menuju saluran nektar terdalam melalui garis-garis petunjuk (nectar guides) yang memikat.',
    iconName: 'sparkles',
    tag: 'Matematika Botani',
  },
  {
    id: 'co-evolution-love',
    number: '03',
    title: 'Aroma, Nektar & Bahasa Kasih',
    subtitle: 'Kemitraan 130 Juta Tahun dengan Mahluk Bumi',
    description:
      'Bunga berevolusi bersama serangga dan burung penyerbuk (ko-evolusi). Mereka menawarkan nektar manis bergizi dan minyak atsiri harum semerbak sebagai imbalan atas bantuan membawa serbuk sari ke tempat yang baru.',
    scientificDetails:
      'Ketika manusia hadir, kita mengenali harmoni warna dan aroma ini bukan sekadar alat bertahan hidup tumbuhan, melainkan bahasa universal untuk mengungkapkan cinta, syukur, dan penghormatan hidup.',
    iconName: 'heart-handshake',
    tag: 'Ko-Evolusi Ekologis',
  },
] as const;

export const STORY_PHILOSOPHIES: readonly StoryPhilosophy[] = [
  {
    title: 'Belajar Memperlambat Langkah',
    description:
      'Dulu aku selalu terburu-buru mengejar target harian. Bersamanya, aku belajar berhenti sejenak di tepi jalan hanya untuk mengagumi kuntum kuncup yang perlahan membuka kelopaknya.',
    icon: 'compass',
  },
  {
    title: 'Setiap Bunga Punya Waktunya Sendiri',
    description:
      'Edelweis butuh dinginnya puncak gunung, teratai butuh ketenangan air kolam, dan sakura hanya mekar beberapa hari. Seperti kehidupan kita, tidak ada bunga yang terlambat mekar.',
    icon: 'hourglass',
  },
  {
    title: 'Cinta yang Merawat Tanpa Menuntut',
    description:
      'Bunga tidak menuntut untuk dipetik; ia paling indah saat dirawat di tanah tempatnya bertumbuh. Begitu pula caraku belajar mencintai seseorang dengan rasa hormat dan ketulusan.',
    icon: 'heart',
  },
] as const;
