const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ===== DATA ===== */
const UNITS=[
{t:"Mengenal Bumi sebagai Ruang Kehidupan",g:"Menjelaskan karakteristik Bumi dan hubungannya dengan keberlangsungan makhluk hidup.",q:"Mengapa Bumi satu-satunya planet yang kita kenal berpenghuni?",
 s:"Bumi: planet terestrial ketiga, berair cair, beratmosfer, di zona laik huni.",
 b:["Bumi adalah planet terestrial (berbatuan) ketiga dari Matahari, berjarak rata-rata ±150 juta km (1 satuan astronomi). Jari-jari rata-rata ±6.371 km, dan massa jenisnya (±5,5 g/cm³) tertinggi di antara planet tata surya. Bumi memiliki satu satelit alami, Bulan.","Sekitar 71% permukaan Bumi tertutup air. Air cair di permukaan mungkin karena suhu dan tekanan atmosfer berada pada kisaran yang tepat, sehingga Bumi berada di zona laik huni.","Atmosfer menahan sebagian panas Matahari (efek rumah kaca alami). Tanpa efek ini suhu rata-rata permukaan sekitar -18 °C; dengan efek ini menjadi ±15 °C.","Kondisi fisik (air, atmosfer, suhu, medan magnet) menentukan di mana dan bagaimana makhluk hidup dapat bertahan. Itulah sebabnya Bumi disebut ruang kehidupan."],
 ex:"Indonesia berada di wilayah tropis dengan sinar Matahari melimpah dan curah hujan tinggi, sehingga mendukung hutan hujan tropis dengan keanekaragaman hayati sangat tinggi. Sebaliknya, gurun dan wilayah kutub menunjukkan bagaimana kondisi fisik membatasi kehidupan.",
 f:"Mars dan Venus juga terestrial, tetapi Venus terlalu panas (efek rumah kaca ekstrem) dan Mars terlalu dingin dengan atmosfer tipis.",
 l:["Sebutkan tiga kondisi fisik Bumi yang mendukung kehidupan!","Air cair, atmosfer dengan efek rumah kaca alami, dan jarak yang sesuai dari Matahari (juga medan magnet)."]},
{t:"Teori Pembentukan Planet Bumi",g:"Membandingkan teori pembentukan tata surya dan menjelaskan proses terbentuknya Bumi.",q:"Bagaimana Bumi yang panas membara berkembang menjadi planet layak huni?",
 s:"Bumi terbentuk ±4,54 miliar tahun lalu melalui akresi, lalu terdiferensiasi.",
 b:["Teori Nebula diajukan Immanuel Kant (1755) dan dikembangkan Pierre-Simon Laplace (1796): tata surya berasal dari kabut gas dan debu yang berputar, memipih, dan memadat. Model nebula surya modern masih menjadi dasar pemahaman kita.","Teori Planetesimal (Chamberlin dan Moulton, awal abad ke-20) dan Teori Pasang Surut (Jeans dan Jeffreys) melibatkan bintang lain yang melintas dekat Matahari. Teori Awan Debu/Protoplanet (Weizsäcker dan Kuiper) menjelaskan pemadatan debu menjadi protoplanet, dan paling dekat dengan model akresi modern.","Proses akresi: partikel debu saling menempel menjadi benda lebih besar (planetesimal), lalu protoplanet. Bumi terbentuk ±4,54 miliar tahun lalu. Energi tumbukan dan peluruhan radioaktif membuat Bumi muda sangat panas.","Diferensiasi: material berat (besi dan nikel) tenggelam membentuk inti, material ringan naik membentuk mantel dan kerak. Dari sini terbentuk lapisan internal Bumi.","Menurut hipotesis tumbukan raksasa, Bulan terbentuk ±4,5 miliar tahun lalu ketika benda seukuran Mars (disebut Theia) menabrak Bumi muda. Atmosfer awal terbentuk antara lain dari gas yang dilepas gunung api. Setelah Bumi mendingin, uap air mengembun menjadi hujan dan membentuk samudra (hidrosfer awal)."],
 tab:[["Nebula","Kabut gas dan debu berputar lalu memadat menjadi Matahari dan planet. Kekuatan: menjelaskan orbit planet yang searah dan hampir sebidang. Keterbatasan: versi awal belum menjelaskan distribusi momentum sudut."],["Planetesimal","Bintang lain melintas dekat Matahari dan menarik material yang memadat menjadi planetesimal. Keterbatasan: peristiwa seperti itu sangat jarang, sehingga teori ini kini tidak lagi dominan."],["Pasang Surut","Tarikan bintang menarik gas panas dari Matahari. Keterbatasan: gas panas cenderung menyebar, bukan memadat menjadi planet."],["Protoplanet","Awan debu memadat menjadi protoplanet yang tumbuh lewat akresi. Kekuatan: sejalan dengan pengamatan cakram debu di sekitar bintang muda dan data meteorit."]],
 ex:"Meteorit tertua yang dianalisis memberi penanda usia tata surya ±4,57 miliar tahun. Gunung api di Indonesia (cincin api) masih melepaskan gas yang mengingatkan kita pada proses pembentukan atmosfer awal.",
 f:"Hadean dinamai dari Hades (dunia bawah) karena kondisi Bumi muda yang sangat panas.",
 l:["Apa perbedaan akresi dan diferensiasi?","Akresi: penggabungan material menjadi benda besar. Diferensiasi: pemisahan material menurut kerapatan menjadi inti, mantel, kerak."]},
{t:"Skala Waktu Geologi",g:"Menguraikan eon, era, dan peristiwa penting sejarah geologi Bumi.",q:"Seberapa panjang usia Bumi bila dipadatkan menjadi satu tahun?",
 s:"Waktu geologi: 4 eon (Hadean, Arkean, Proterozoikum, Fanerozoikum).",
 b:["Skala waktu geologi menyusun sejarah Bumi berdasarkan batuan, fosil, dan penanggalan radiometrik. Tingkatannya dari terbesar: eon, era, periode, epos (zaman), dan kala.","Empat eon: Hadean (±4,57–4,0 miliar tahun lalu, sebelum catatan fosil yang andal), Arkean (4,0–2,5 miliar), Proterozoikum (2,5 miliar–±539 juta), dan Fanerozoikum (±539 juta tahun lalu–kini). Batas angka dapat disempurnakan seiring penelitian baru.","Fanerozoikum terbagi menjadi era Paleozoikum, Mesozoikum, dan Kenozoikum. Batas awalnya ditandai munculnya fosil hewan bercangkang seperti trilobita.","Benua dan samudra terbentuk bertahap: kerak awal, kemudian pergerakan lempeng membentuk dan memecah superbenua berulang kali. Pelajari rangkaian peristiwanya di Lab, tab Timeline.","Analogi: jika usia Bumi diumpamakan satu tahun, Ledakan Kambrium terjadi sekitar pertengahan November, dinosaurus non-unggas punah sekitar 26 Desember, dan Homo sapiens muncul sekitar 35 menit terakhir sebelum tengah malam 31 Desember."],
 ex:"Karst Gunungsewu (Gunungkidul–Wonogiri) berasal dari batugamping yang terbentuk di laut dangkal jutaan tahun lalu, lalu terangkat. Situs Sangiran di Jawa Tengah menyimpan fosil manusia purba dan fauna dari Kala Pleistosen.",
 f:"Prakambrium (Hadean, Arkean, Proterozoikum) mencakup sekitar 88% seluruh waktu geologi.",
 l:["Urutkan eon dari yang tertua!","Hadean, Arkean, Proterozoikum, Fanerozoikum."]},
{t:"Perkembangan Kehidupan di Bumi",g:"Menghubungkan perkembangan kehidupan dengan perubahan lingkungan Bumi.",q:"Bagaimana oksigen yang kita hirup bisa muncul?",
 s:"Kehidupan berkembang dari prokariota, oksigen meningkat, hingga manusia.",
 b:["Bukti kehidupan paling awal berupa mikroba prokariotik (bakteri dan arkea) berumur ±3,5 miliar tahun, sering terawetkan sebagai stromatolit. Mereka hidup di lingkungan tanpa oksigen bebas.","Sianobakteri melakukan fotosintesis dan melepas oksigen. Oksigen mula-mula terserap batuan dan laut, lalu menumpuk di atmosfer pada Peristiwa Oksidasi Besar (±2,4 miliar tahun lalu), yang mengubah lingkungan dan kehidupan.","Sel eukariotik (berinti) berkembang kemudian, melalui hubungan simbiosis dengan bakteri yang menjadi mitokondria dan kloroplas. Organisme multiseluler muncul, antara lain biota Ediakara (±570 juta tahun lalu).","Ledakan Kambrium (±539 juta tahun lalu) adalah diversifikasi cepat kelompok hewan di laut. Tumbuhan, lalu hewan, menaklukkan darat (tumbuhan darat ±470 juta tahun lalu), didukung lapisan ozon yang terbentuk dari oksigen.","Era Mesozoikum didominasi reptil dan dinosaurus. Kepunahan massal Permian–Trias (±252 juta tahun lalu) menghapus sebagian besar spesies laut; kepunahan akhir Kapur (±66 juta tahun lalu) dikaitkan dengan tumbukan asteroid Chicxulub dan mengakhiri dinosaurus non-unggas. Mamalia kemudian berkembang pesat, dan Homo sapiens muncul ±300 ribu tahun lalu."],
 ex:"Batubara dan minyak bumi Indonesia berasal dari sisa tumbuhan dan organisme purba. Terumbu karang Segitiga Terumbu Karang menunjukkan keberlanjutan evolusi kehidupan laut.",
 f:"Kehidupan mengubah Bumi: oksigen atmosfer hampir seluruhnya hasil aktivitas organisme fotosintetik.",
 l:["Mengapa lapisan ozon penting bagi kehidupan darat?","Ozon menyerap sebagian besar sinar ultraviolet berbahaya."]},
{t:"Rotasi Bumi",g:"Menjelaskan rotasi Bumi serta dampaknya terhadap kehidupan.",q:"Mengapa Jakarta sudah malam saat London masih siang?",
 s:"Rotasi: siang-malam, zona waktu, gerak semu harian, efek Coriolis.",
 b:["Rotasi adalah perputaran Bumi pada porosnya dari barat ke timur (berlawanan arah jarum jam dilihat dari kutub utara). Satu rotasi penuh terhadap bintang ±23 jam 56 menit; hari Matahari 24 jam. Kecepatan di ekuator ±1.670 km/jam dan menurun ke kutub.","Bukti rotasi: pendulum Foucault (1851) yang bidang ayunannya bergeser, bentuk Bumi yang pepat di kutub, efek Coriolis, serta gerak semu harian Matahari dan bintang (terbit di timur, terbenam di barat).","Pergantian siang dan malam terjadi karena sebagian Bumi menghadap Matahari. Karena Bumi berputar 360° dalam 24 jam, setiap 15° bujur berbeda 1 jam. Indonesia memiliki tiga zona: WIB (UTC+7), WITA (UTC+8), dan WIT (UTC+9). Garis Tanggal Internasional berada di sekitar 180° BT/BB.","Efek Coriolis membelokkan gerak angin dan arus laut ke kanan di belahan Bumi utara dan ke kiri di belahan selatan. Efek ini membentuk pola angin pasat dan pusaran arus laut besar.","Rotasi memengaruhi ritme biologis (siklus sirkadian), jadwal kerja dan sekolah, penerbangan dan komunikasi lintas zona waktu."],
 ex:"Siaran langsung sepak bola Eropa ditayangkan malam atau dini hari di Indonesia karena beda zona waktu. Angin pasat dan arus laut di Samudra Pasifik memengaruhi iklim Indonesia.",
 f:"Pendulum Foucault di Panthéon, Paris, menunjukkan rotasi Bumi tanpa melihat langit.",
 l:["Jika di Jakarta pukul 12.00 WIB, pukul berapa di Jayapura (WIT)?","14.00 WIT (selisih +2 jam)."]},
{t:"Revolusi Bumi",g:"Menjelaskan revolusi, kemiringan sumbu, dan pergantian musim.",q:"Mengapa Indonesia hanya dua musim, sedangkan negara lain empat?",
 s:"Revolusi + kemiringan sumbu 23,4° menyebabkan musim dan perubahan lama siang.",
 b:["Revolusi adalah peredaran Bumi mengelilingi Matahari dalam orbit elips yang hampir lingkaran, selama ±365,25 hari dengan kecepatan ±30 km/s. Sumbu rotasi Bumi miring ±23,4° terhadap bidang orbit dan arahnya relatif tetap.","Perihelion (terdekat) terjadi sekitar 3 Januari dan aphelion (terjauh) sekitar 4 Juli. Karena Bumi justru paling dekat saat musim dingin di belahan utara, jarak bukan penyebab musim. Musim terutama disebabkan oleh kemiringan sumbu dan revolusi.","Akibat kemiringan sumbu, Matahari tampak bergeser antara 23,4° LU dan 23,4° LS sepanjang tahun (gerak semu tahunan). Saat solstis Juni (±21 Juni) belahan utara miring ke Matahari: siang terpanjang dan musim panas. Saat solstis Desember (±22 Desember) terjadi sebaliknya. Saat ekuinoks (±21 Maret dan ±23 September) siang dan malam hampir sama panjang.","Di dekat ekuator, lama siang hampir tetap sepanjang tahun, sedangkan di lintang tinggi variasinya besar (matahari tengah malam di kutub). Di Indonesia, pergantian musim kemarau dan hujan terutama dipengaruhi angin monsun, bukan perubahan suhu seperti empat musim.","Revolusi mendasari kalender. Satu tahun tropis ±365,2422 hari, sehingga ada tahun kabisat setiap empat tahun (dengan penyesuaian)."],
 ex:"Jepang, Eropa, dan Amerika Utara memiliki empat musim. Indonesia, yang berada pada 6° LU–11° LS, mengalami dua musim yang digerakkan monsun. Petani Indonesia menyesuaikan masa tanam dengan musim hujan.",
 f:"Di Kutub Utara, Matahari tidak terbenam selama berbulan-bulan di sekitar solstis Juni.",
 l:["Mengapa jarak Bumi–Matahari bukan penyebab utama musim?","Karena Bumi justru paling dekat di Januari (musim dingin belahan utara); penyebab utama adalah kemiringan sumbu."]},
{t:"Bumi sebagai Planet yang Mendukung Kehidupan",g:"Menganalisis keterkaitan litosfer, hidrosfer, atmosfer, dan biosfer.",q:"Apa yang terjadi bila atmosfer Bumi menipis?",
 s:"Air, atmosfer, suhu, jarak, medan magnet, dan interaksi sfer menopang kehidupan.",
 b:["Air cair berperan sebagai pelarut, pengatur suhu, dan media reaksi kehidupan. Siklus air menghubungkan hidrosfer, atmosfer, litosfer, dan biosfer.","Atmosfer terdiri dari ±78% nitrogen, ±21% oksigen, ±0,9% argon, dan sedikit karbon dioksida (±0,04%) serta gas lain. Lapisan ozon menyerap sebagian besar sinar UV, dan gas rumah kaca menjaga suhu hangat.","Medan magnet Bumi (dari inti luar yang cair) membentuk magnetosfer yang membelokkan partikel bermuatan angin Matahari. Matahari adalah sumber energi hampir seluruh proses di permukaan Bumi, dari fotosintesis hingga cuaca.","Keempat sfer saling memengaruhi: litosfer melepas gas dan mineral, hidrosfer mengatur iklim, atmosfer melindungi, dan biosfer mengubah komposisi gas. Gangguan pada satu komponen merambat ke yang lain.","Tantangan keberlanjutan: perubahan iklim akibat emisi gas rumah kaca, kerusakan hutan, pencemaran air dan udara, serta hilangnya keanekaragaman hayati."],
 ex:"Letusan Gunung Tambora (1815) melepas banyak aerosol ke atmosfer dan menurunkan suhu global sehingga 1816 dikenal sebagai tahun tanpa musim panas di Eropa dan Amerika Utara. Kebakaran hutan dan lahan di Sumatra dan Kalimantan memengaruhi kualitas udara lintas negara.",
 f:"Bumi menerima energi Matahari dalam jumlah yang jauh lebih besar daripada kebutuhan energi manusia, tetapi sebagian besar dipantulkan atau diserap sistem Bumi.",
 l:["Berikan contoh hubungan dua sfer yang saling memengaruhi!","Contoh: hutan (biosfer) menyerap CO2 dari atmosfer; letusan gunung api (litosfer) memengaruhi iklim (atmosfer)."]},
{t:"Rangkuman dan Evaluasi",g:"Merangkum satu bab dan merefleksikan pembelajaran.",q:"Bagaimana semua unit membentuk satu cerita tentang Bumi?",
 b:["Bumi terbentuk dari nebula surya, berkembang melalui waktu geologi, ditempati dan diubah oleh kehidupan, lalu dipengaruhi rotasi dan revolusi. Semua unsur ini saling terkait dalam menopang kehidupan.","Gunakan peta konsep di bawah untuk menelusuri hubungan antarunit, lalu isi refleksi dan kerjakan Kuis 20 soal."]}
];
const EVENTS=[
["±4,54 miliar th lalu","Bumi terbentuk melalui akresi dari nebula surya."],
["±4,5 miliar th lalu","Hipotesis tumbukan raksasa: Bulan terbentuk."],
["±4,4–4,0 miliar th lalu","Bumi mendingin, kerak dan samudra awal terbentuk (Hadean)."],
["±3,5 miliar th lalu","Bukti kehidupan prokariotik awal (Arkean)."],
["±2,4 miliar th lalu","Peristiwa Oksidasi Besar: oksigen atmosfer naik."],
["±570 juta th lalu","Biota multiseluler Ediakara."],
["±539 juta th lalu","Ledakan Kambrium: keanekaragaman hewan laut."],
["±470 juta th lalu","Tumbuhan mulai menghuni darat."],
["±252 juta th lalu","Kepunahan massal Permian–Trias."],
["±230 juta th lalu","Dinosaurus berkembang (Mesozoikum)."],
["±66 juta th lalu","Kepunahan akhir Kapur; mamalia berkembang."],
["±300 ribu th lalu","Kemunculan Homo sapiens."]
];
const GLOS=[["Akresi","Penggabungan material kecil menjadi benda besar."],["Atmosfer","Lapisan gas yang menyelimuti Bumi."],["Biosfer","Seluruh kehidupan dan ruang hidupnya."],["Deklinasi Matahari","Sudut posisi Matahari terhadap ekuator langit."],["Diferensiasi","Pemisahan material menurut kerapatan menjadi inti, mantel, kerak."],["Efek Coriolis","Pembelokan gerak benda akibat rotasi Bumi."],["Eon","Satuan terbesar waktu geologi."],["Ekuinoks","Saat siang dan malam hampir sama panjang."],["Hidrosfer","Seluruh air di Bumi."],["Litosfer","Lapisan batuan terluar Bumi."],["Magnetosfer","Daerah yang dipengaruhi medan magnet Bumi."],["Perihelion","Titik orbit terdekat dengan Matahari."],["Prokariota","Organisme bersel tanpa inti sejati."],["Solstis","Saat Matahari berada paling jauh dari ekuator."],["Zona laik huni","Rentang jarak dari bintang yang memungkinkan air cair."]];
const QS=[
["Bumi diperkirakan terbentuk sekitar...",["540 juta tahun lalu","4,54 miliar tahun lalu","66 juta tahun lalu"],1,"Usia Bumi ±4,54 miliar tahun.",1],
["Planet Bumi berada pada urutan ke-... dari Matahari",["Kedua","Ketiga","Keempat"],1,"Bumi planet ketiga setelah Merkurius dan Venus.",0],
["Syarat utama zona laik huni adalah...",["Adanya air cair","Tidak ada atmosfer","Suhu di bawah -50 °C"],0,"Air cair penting bagi kehidupan.",0],
["Teori Nebula dikemukakan oleh...",["Kant dan Laplace","Jeans dan Jeffreys","Chamberlin dan Moulton"],0,"Kant (1755) dan Laplace (1796).",1],
["Proses penggabungan partikel kecil menjadi benda besar disebut...",["Diferensiasi","Akresi","Erosi"],1,"Akresi adalah penggabungan material.",1],
["Diferensiasi Bumi menghasilkan...",["Inti, mantel, dan kerak","Hanya kerak","Hanya atmosfer"],0,"Material berat tenggelam, ringan naik.",1],
["Hipotesis tumbukan raksasa menjelaskan terbentuknya...",["Bulan","Matahari","Mars"],0,"Benda bernama Theia diduga menabrak Bumi muda.",1],
["Eon tertua dalam skala waktu geologi adalah...",["Hadean","Arkean","Fanerozoikum"],0,"Hadean berawal dari pembentukan Bumi.",2],
["Fanerozoikum dimulai sekitar...",["4 miliar tahun lalu","539 juta tahun lalu","66 juta tahun lalu"],1,"Ditandai munculnya fosil hewan bercangkang.",2],
["Peningkatan oksigen atmosfer awal terutama berkat...",["Gunung api","Sianobakteri","Dinosaurus"],1,"Sianobakteri berfotosintesis.",3],
["Ledakan Kambrium adalah...",["Letusan gunung api besar","Diversifikasi cepat hewan laut","Jatuhnya asteroid"],1,"Banyak kelompok hewan muncul dalam waktu relatif singkat.",3],
["Dinosaurus non-unggas punah sekitar...",["252 juta tahun lalu","66 juta tahun lalu","2 juta tahun lalu"],1,"Akhir Kapur, dikaitkan dengan tumbukan asteroid.",3],
["Rotasi Bumi berlangsung dari...",["Barat ke timur","Timur ke barat","Utara ke selatan"],0,"Matahari tampak terbit di timur.",4],
["Satu zona waktu mencakup bujur sebesar...",["10°","15°","30°"],1,"360°/24 jam = 15° per jam.",4],
["Efek Coriolis di belahan utara membelokkan angin ke...",["Kanan","Kiri","Atas"],0,"Ke kanan di utara, ke kiri di selatan.",4],
["Penyebab utama pergantian musim adalah...",["Jarak Bumi ke Matahari","Kemiringan sumbu dan revolusi","Rotasi Bumi"],1,"Kemiringan 23,4° memengaruhi penyinaran.",5],
["Pada solstis Juni, belahan utara mengalami...",["Siang terpanjang","Siang malam sama","Malam terpanjang"],0,"Belahan utara miring ke Matahari.",5],
["Indonesia umumnya mengalami dua musim karena...",["Dekat ekuator dan dipengaruhi monsun","Jauh dari Matahari","Tidak ada kemiringan sumbu"],0,"Penyinaran stabil; musim dipengaruhi angin monsun.",5],
["Gas penyusun terbesar atmosfer Bumi adalah...",["Oksigen","Nitrogen","Karbon dioksida"],1,"Nitrogen ±78%.",6],
["Medan magnet Bumi berfungsi...",["Menahan partikel bermuatan angin Matahari","Menghasilkan hujan","Menggerakkan lempeng"],0,"Magnetosfer membelokkan partikel bermuatan.",6]
];


/* ===== TAMBAHAN MATERI & GAMBAR ===== */
const IMG=[['Bumi dari angkasa: sisi siang dan sisi malam dengan cahaya kota.'],['Ilustrasi Bumi muda yang membara dan dihujani material (akresi).'],['Infografis peristiwa penting sejarah Bumi (miliar tahun lalu). Hak cipta: Encyclopaedia Britannica, Inc.'],['Ilustrasi kehidupan laut purba: trilobita dan hewan bercangkang.'],['Rotasi Bumi pada sumbunya (Earth’s Rotation).'],['Bumi mengelilingi Matahari dengan sumbu yang miring.']];
const rb=x=>Array.isArray(x)?`<div class="tw"><table>${x.map((r,i)=>'<tr>'+r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')+'</tr>').join('')}</table></div>`:x.startsWith('## ')?`<h3>${x.slice(3)}</h3>`:`<p>${x}</p>`;
const fig=i=>IMG[i]?`<figure class="fig"><img src="assets/unit${i+1}.jpg" alt="${IMG[i][0]}" loading="lazy" onerror="this.parentNode.remove()"><figcaption>${IMG[i][0]}</figcaption></figure>`:'';
const PRE={0:['## Pengertian ruang kehidupan','Bumi disebut ruang kehidupan karena menjadi wadah bagi seluruh aktivitas makhluk hidup dan menyediakan kondisi pendukungnya: air, udara, suhu yang sesuai, tanah, dan sumber daya alam. Ruang ini terbatas sehingga harus dijaga kelestariannya.','## Karakteristik umum planet Bumi']};
const POST={
0:['## Tanah dan sumber daya alam','Tanah terbentuk dari pelapukan batuan dan bahan organik, dan menjadi media tumbuh tanaman penghasil pangan. Sumber daya alam terdiri atas yang dapat diperbarui (air, hutan, ikan) dan yang tidak dapat diperbarui (mineral, minyak bumi, batu bara).','## Komponen penyusun Bumi',[['Komponen','Pengertian','Fungsi bagi kehidupan'],['Atmosfer','Lapisan udara yang menyelimuti Bumi (troposfer, stratosfer, mesosfer, termosfer, eksosfer).','Menyediakan oksigen, melindungi dari radiasi dan benda langit, mengatur suhu serta cuaca dan iklim.'],['Litosfer','Lapisan batuan terluar Bumi (kerak dan bagian atas mantel).','Tempat tinggal dan aktivitas, sumber mineral dan bahan tambang, tempat terbentuknya tanah.'],['Hidrosfer','Seluruh air di Bumi: laut, sungai, danau, air tanah, es, dan uap air.','Sumber air minum, pertanian, perikanan, transportasi, bagian dari siklus air.'],['Biosfer','Wilayah tempat hidup makhluk hidup (mencakup bagian atmosfer, litosfer, dan hidrosfer).','Menyediakan pangan, menjaga keanekaragaman hayati, membentuk rantai makanan.']],'Keempat komponen ini saling berhubungan; hubungan lengkapnya dibahas pada Unit 7.'],
1:['## Tahapan pembentukan Bumi','Bumi tumbuh selama puluhan juta tahun melalui akresi: debu menjadi planetesimal (berukuran kilometer), lalu protoplanet. Setelah diferensiasi terbentuk lapisan internal: kerak (±5–10 km di bawah samudra dan ±30–50 km di bawah benua), mantel (tebal ±2.900 km), inti luar yang cair, dan inti dalam yang padat.','## Mengapa planet dalam berbatu?','Di dekat Matahari hanya logam dan silikat yang tahan panas yang dapat memadat, sehingga Merkurius, Venus, Bumi, dan Mars berbatu (terestrial). Di bagian luar, gas dan es dapat memadat sehingga terbentuk planet-planet raksasa.','## Bukti ilmiah','Matahari menyimpan ±99,8% massa tata surya dan sebagian besar planet mengorbit searah pada bidang yang hampir sama. Pengamatan cakram debu di sekitar bintang muda mendukung model nebula. Zirkon tertua di Bumi (Jack Hills, Australia) berumur ±4,4 miliar tahun; sebagian peneliti menafsirkannya sebagai petunjuk adanya air cair sangat awal. Asal air Bumi masih dibahas: gas vulkanik dan material asteroid atau komet sama-sama diduga berperan.'],
2:['## Bagaimana umur ditentukan?','Urutan lapisan batuan (lapisan bawah lebih tua), fosil penanda, dan penanggalan radiometrik (peluruhan unsur radioaktif) dipakai untuk menyusun skala waktu geologi.','## Era pada Fanerozoikum','Paleozoikum (±539–252 juta tahun lalu), Mesozoikum (±252–66 juta tahun lalu; Trias, Jura, Kapur), dan Kenozoikum (±66 juta tahun lalu–kini).','## Benua dan samudra berubah','Lempeng tektonik membuat benua bergerak. Pangea terbentuk ±300 juta tahun lalu dan mulai terpecah ±175 juta tahun lalu; sejak itu Samudra Atlantik melebar.','## Zaman es purba','Pada akhir Proterozoikum (±720–635 juta tahun lalu) sebagian besar Bumi diduga tertutup es, dikenal sebagai hipotesis Bumi bola salju (snowball Earth).'],
3:['## Dari mana kehidupan berasal?','Asal-usul kehidupan masih berupa hipotesis; di antaranya kehidupan muncul di lautan purba atau di sekitar ventilasi hidrotermal di dasar laut.','## Laut Paleozoikum','Pada Kambrium hewan bercangkang seperti trilobita melimpah. Ikan berkembang pada Ordovisium–Devon, dan vertebrata bertungkai empat mulai naik ke darat pada Devon (±375 juta tahun lalu).','## Hutan Karbon dan batubara','Sebagian besar batubara dunia berasal dari hutan rawa pada Karbon (±359–299 juta tahun lalu). Batubara Indonesia umumnya lebih muda (Kenozoikum), tetapi terbentuk dari proses yang serupa.','## Zaman reptil dan mamalia','Dinosaurus muncul pada Trias dan mendominasi hingga akhir Kapur; burung masa kini adalah keturunan dinosaurus kecil. Setelah ±66 juta tahun lalu mamalia menempati relung yang ditinggalkan dan berkembang pesat.'],
4:['## Bentuk Bumi','Rotasi membuat Bumi sedikit pepat: jari-jari di ekuator (±6.378 km) lebih besar daripada di kutub (±6.357 km).','## Hari sideris dan hari Matahari','Satu rotasi penuh (hari sideris) ±23 jam 56 menit. Karena Bumi juga bergerak di orbitnya, Matahari butuh ±24 jam untuk tampak kembali ke posisi yang sama (hari Matahari).','## Zona waktu di Indonesia','Meridian standar WIB ±105° BT, WITA ±120° BT, dan WIT ±135° BT. Contoh: pukul 12.00 WIB sama dengan pukul 05.00 UTC (Greenwich) dan pukul 14.00 WIT.','## Efek Coriolis','Efek Coriolis nol di ekuator dan membesar ke arah kutub. Karena itu siklon tropis berputar berlawanan arah jarum jam di belahan utara dan searah jarum jam di belahan selatan.'],
5:['## Rotasi dan revolusi dibandingkan',[['Aspek','Rotasi','Revolusi'],['Gerak','Berputar pada porosnya','Mengelilingi Matahari'],['Periode','±23 jam 56 menit (sideris); 24 jam (hari Matahari)','±365,25 hari'],['Arah','Barat ke timur','Berlawanan arah jarum jam dilihat dari kutub utara'],['Akibat utama','Siang–malam, zona waktu, gerak semu harian, Coriolis','Gerak semu tahunan Matahari, perubahan lama siang, musim, kalender']],'## Jarak ke Matahari hanya berubah sedikit','Jarak Bumi–Matahari berkisar ±147,1 juta km (perihelion) hingga ±152,1 juta km (aphelion), selisih sekitar 3%.','## Garis balik dan daerah tropis','Matahari tepat di atas 23,4° LU (Garis Balik Cancer) saat solstis Juni dan 23,4° LS (Garis Balik Capricorn) saat solstis Desember. Indonesia berada di wilayah tropis sehingga Matahari melintas di atas kepala dua kali setahun.','## Monsun','Monsun barat (kira-kira Oktober–Maret) membawa musim hujan, sedangkan monsun timur (kira-kira April–September) membawa musim kemarau.'],
6:['## Siklus air','Air laut dan danau menguap (evaporasi), uap mengembun membentuk awan (kondensasi), turun sebagai hujan (presipitasi), lalu meresap ke tanah atau mengalir di permukaan menuju sungai dan laut.','## Lapisan atmosfer','Troposfer (hingga ±8–17 km) adalah tempat cuaca; stratosfer (hingga ±50 km) berisi lapisan ozon; di atasnya terdapat mesosfer, termosfer, dan eksosfer.','## Keseimbangan energi','Sekitar 30% sinar Matahari yang tiba dipantulkan kembali ke angkasa oleh awan, es, dan permukaan Bumi; sisanya diserap dan dipancarkan kembali sebagai panas.','## Hubungan manusia dan Bumi','Bumi menyediakan air, udara, tanah, pangan, dan sumber energi. Sebaliknya, pencemaran air dan udara, penebangan hutan, dan pemanfaatan sumber daya secara berlebihan dapat merusak kondisi Bumi.','## Tindakan nyata menjaga Bumi','Menghemat air, menanam dan merawat pohon, mengelola sampah, mengurangi pencemaran udara, dan memanfaatkan sumber daya alam secara bijak.']};
Object.keys(PRE).forEach(k=>UNITS[k].b=PRE[k].concat(UNITS[k].b));
Object.keys(POST).forEach(k=>UNITS[k].b=UNITS[k].b.concat(POST[k]));
GLOS.push(['Aerosol','Partikel sangat halus di atmosfer, mis. dari letusan gunung api.'],['Efek rumah kaca','Penahanan sebagian panas oleh gas tertentu di atmosfer.'],['Ozon','Gas di stratosfer yang menyerap sebagian besar sinar ultraviolet.'],['Planetesimal','Benda kecil (berukuran kilometer) tahap awal pembentukan planet.'],['Siklus air','Perpindahan air antara hidrosfer, atmosfer, litosfer, dan biosfer.'],['Stromatolit','Struktur berlapis hasil aktivitas mikroba purba.'],['Zona waktu','Wilayah dengan waktu standar yang sama (±15° bujur per jam).']);

/* ===== NAVIGATION ===== */
function go(p){$$('.page').forEach(e=>e.classList.toggle('on',e.id===p));$$('nav a').forEach(a=>a.classList.toggle('on',a.dataset.p===p));$('#nav').classList.remove('open');scrollTo(0,0);if(p==='materi'&&!cur)openUnit(0);reveal();}
$$('nav a').forEach(a=>a.onclick=()=>go(a.dataset.p));
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
addEventListener('scroll',()=>{const h=document.documentElement;$('#readbar').style.width=(scrollY/(h.scrollHeight-innerHeight||1)*100)+'%';$('#top').style.display=scrollY>300?'block':'none';});
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* ===== UNITS & PROGRESS ===== */
let cur=null;const done=new Set(store.get('done',[]));
function progress(){const p=Math.round(done.size/UNITS.length*100);$('#pct').textContent=p+'%';$('#pfill').style.width=p+'%';store.set('done',[...done]);renderDash();}
function renderDash(){$('#dash').innerHTML=UNITS.map((u,i)=>`<button type="button" class="unit ${done.has(i)?'done':''}" data-i="${i}"><span class="uh"><span class="un">Unit ${String(i+1).padStart(2,'0')}</span><span class="uc" aria-label="${done.has(i)?'Sudah dibuka':'Belum dibuka'}"></span></span><span class="ut">${u.t}</span><span class="ug">${u.g}</span><span class="ua">${done.has(i)?'Buka lagi':'Mulai belajar'} <span aria-hidden="true">→</span></span></button>`).join('');$$('.unit').forEach(e=>e.onclick=()=>{go('materi');openUnit(+e.dataset.i)});}
function renderSide(q=''){q=q.toLowerCase();$('#side').innerHTML=UNITS.map((u,i)=>[i,u]).filter(([i,u])=>(u.t+u.b.join(' ')+u.q).toLowerCase().includes(q)).map(([i,u])=>`<li data-i="${i}" class="${i===cur?'on':''}">${i+1}. ${u.t}</li>`).join('')||'<li>Tidak ditemukan</li>';$$('#side li[data-i]').forEach(l=>l.onclick=()=>openUnit(+l.dataset.i));}
$('#search').oninput=e=>renderSide(e.target.value);
function recap(){return `<h3>Peta Konsep</h3><div class="chips">${UNITS.slice(0,7).map((u,k)=>`<button class="chip" data-u="${k}">${k+1}. ${u.t}</button>`).join('<span>→</span>')}</div><h3>Ringkasan</h3><ul>${UNITS.slice(0,7).map(u=>`<li>${u.s}</li>`).join('')}</ul><h3>Refleksi Pembelajaran</h3>${['Konsep apa yang paling mengubah cara pandangmu tentang Bumi?','Fenomena apa di sekitarmu yang kini bisa kamu jelaskan?','Bagian mana yang masih membingungkan?'].map((q,k)=>`<label>${q}<textarea data-r="${k}" rows="2"></textarea></label>`).join('')}<button class="btn" id="rk" type="button">Kirim refleksi ke guru</button><p id="rs" class="gold"></p>`;}
function openUnit(i){cur=i;const u=UNITS[i];
 let h=`<h2>Unit ${i+1}. ${u.t}</h2><div class="note"><b>Tujuan:</b> ${u.g}</div><p class="gold">${u.q}</p>`+fig(i)+u.b.map(rb).join('');
 if(u.tab)h+=`<h3>Perbandingan Teori</h3><div class="tabs">${u.tab.map((t,k)=>`<button data-k="${k}" class="${k?'':'on'}">${t[0]}</button>`).join('')}</div><div class="card" id="tabc">${u.tab[0][1]}</div>`;
 if(u.ex)h+=`<div class="card"><b> Contoh di Indonesia dan dunia</b><p>${u.ex}</p></div>`;
 if(u.f)h+=`<details><summary> Fakta menarik</summary>${u.f}</details>`;
 if(u.l)h+=`<details><summary> Latihan singkat</summary><p>${u.l[0]}</p><button class="btn" id="chk">Lihat jawaban</button><p id="ans" hidden>${u.l[1]}</p></details>`;
 if(i===7)h+=recap();
 h+=`<div class="nav2"><button class="btn" id="prev" ${i?'':'disabled'}>← Kembali</button><button class="btn" id="next">${i<UNITS.length-1?'Lanjut →':'Ke Kuis'}</button></div>`;
 $('#content').innerHTML=h;
 $$('#content .tabs button').forEach(b=>b.onclick=()=>{$$('#content .tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#tabc').textContent=u.tab[b.dataset.k][1]});
 if($('#chk'))$('#chk').onclick=()=>{$('#ans').hidden=!$('#ans').hidden};
 $$('.chip').forEach(c=>c.onclick=()=>openUnit(+c.dataset.u));
 const R=store.get('refl',{});$$('textarea[data-r]').forEach(t=>{t.value=R[t.dataset.r]||'';t.oninput=()=>{R[t.dataset.r]=t.value;store.set('refl',R);$('#rs').textContent='Tersimpan di perangkat ini.'}});
 if($('#rk'))$('#rk').onclick=async()=>{if(!ident()){$('#rs').textContent='Isi namamu dulu di halaman Kuis.';return}const R=store.get('refl',{});$('#rs').textContent='Mengirim…';const st=await kirim({tipe:'refleksi',refleksi:[0,1,2].map(k=>R[k]||'').join(' | ')});$('#rs').textContent=st==='ok'?'Refleksi terkirim ke guru.':st==='gagal'?'Belum terkirim; akan dicoba lagi otomatis.':'Tersimpan di perangkat ini.'};
 $('#prev').onclick=()=>openUnit(i-1);$('#next').onclick=()=>i<UNITS.length-1?openUnit(i+1):go('quiz');
 done.add(i);renderSide($('#search').value);progress();scrollTo(0,0);reveal();}

/* ===== LAB ===== */
$$('.tabs [data-t]').forEach(b=>b.onclick=()=>{$$('.tabs [data-t]').forEach(x=>x.classList.toggle('on',x===b));$$('.tab').forEach(t=>t.hidden=t.id!==b.dataset.t);});
function rotDraw(){const c=$('#cr'),x=c.getContext('2d'),a=+$('#ra').value*Math.PI/180,R=130,cx=180,cy=180;
 x.clearRect(0,0,360,360);x.fillStyle='#E7D8B9';x.beginPath();x.arc(350,180,10,0,7);x.fill();
 x.fillStyle='#315575';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
 x.fillStyle='rgba(5,10,28,.75)';x.beginPath();x.arc(cx,cy,R,Math.PI/2,Math.PI*1.5);x.fill();
 const px=cx+R*.8*Math.cos(a),py=cy+R*.8*Math.sin(a);
 x.fillStyle='#C89B58';x.beginPath();x.arc(px,py,7,0,7);x.fill();
 const day=Math.cos(a)>0,h=((12+(((a*180/Math.PI)%360)/15))%24);
 $('#rt').textContent=`Jakarta: ${day?'siang ':'malam '} · ±${String(Math.floor(h)).padStart(2,'0')}:00 waktu lokal (ilustrasi)`;}
$('#ra').oninput=rotDraw;
function revDraw(){const d=+$('#rv').value,c=$('#cv'),x=c.getContext('2d'),ang=2*Math.PI*(d-79)/365,ex=210+110*Math.cos(ang),ey=150+90*Math.sin(ang);
 x.clearRect(0,0,420,300);x.strokeStyle='#667C91';x.beginPath();x.ellipse(210,150,110,90,0,0,7);x.stroke();
 x.fillStyle='#E7D8B9';x.beginPath();x.arc(210,150,16,0,7);x.fill();
 x.fillStyle='#315575';x.beginPath();x.arc(ex,ey,10,0,7);x.fill();
 x.strokeStyle='#C89B58';x.beginPath();x.moveTo(ex-9,ey+22);x.lineTo(ex+9,ey-22);x.stroke();
 const dec=23.44*Math.sin(2*Math.PI*(d-80)/365),r=Math.PI/180,len=lat=>{const v=-Math.tan(lat*r)*Math.tan(dec*r);return v>=1?0:v<=-1?24:24/Math.PI*Math.acos(v)};
 $('#rvt').textContent=`Hari ke-${d+1} · deklinasi ${dec.toFixed(1)}° · siang di 6°LS ${len(-6).toFixed(1)} jam · di 45°LU ${len(45).toFixed(1)} jam`;}
$('#rv').oninput=revDraw;
function renderTL(){$('#tlist').innerHTML=EVENTS.map((e,i)=>`<button data-i="${i}">${e[0]}</button>`).join('');$$('#tlist button').forEach(b=>b.onclick=()=>{$$('#tlist button').forEach(x=>x.classList.toggle('on',x===b));const e=EVENTS[b.dataset.i];$('#tinfo').innerHTML=`<b class="gold">${e[0]}</b><p>${e[1]}</p>`});$('#tlist button').click();}

/* ===== VIDEO ===== */
const VIDEO_URL='https://youtu.be/3JdpD3X2Md8?si=SnnqSCZFVSDfp8NC'; // isi tautan YouTube di sini agar video langsung tampil, contoh: 'https://www.youtube.com/watch?v=xxxxxxxxxxx'
function ytId(u){u=(u||'').replace(/[\s\u200b\ufeff]/g,'');const m=u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/)||u.match(/^([\w-]{11})$/);return m?m[1]:null}
function setVideo(u){const id=ytId(u),w=$('#vwrap');if(!id){w.innerHTML='<p>Tautan YouTube tidak valid. Contoh: https://www.youtube.com/watch?v=xxxxxxxxxxx</p>';return}
 w.innerHTML=`<button class="cover" id="vcover" aria-label="Putar video"><img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="Sampul video pembelajaran" onerror="this.remove()"><span class="play">▶</span></button>`;
 $('#vcover').onclick=()=>openVideo(id);store.set('vid',u)}
function openVideo(id){const m=$('#vmodal');m.querySelector('.vbox').innerHTML=`<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Video pembelajaran"></iframe>`;m.classList.add('open');document.body.style.overflow='hidden'}
function closeVideo(){const m=$('#vmodal');m.classList.remove('open');m.querySelector('.vbox').innerHTML='';document.body.style.overflow=''}
$('#vbtn').onclick=()=>setVideo($('#vurl').value);
$('#vmodal').onclick=e=>{if(e.target.id==='vmodal'||e.target.closest('.vx'))closeVideo()};
addEventListener('keydown',e=>{if(e.key==='Escape')closeVideo()});
{const v0=VIDEO_URL||store.get('vid','');if(v0){$('#vurl').value=v0;setVideo(v0)}}


/* ===== PENCATATAN KE GOOGLE SHEETS ===== */
const SHEET_URL='https://script.google.com/macros/s/AKfycbx8pIMypDSA_d5qq9fqrjXdlEPtlwf5tdmXlLRg6nHUfonDtUicf-ayQZvW24dwaoNCFg/exec';
const SHEET_TOKEN='earthverse-kelompok8'; // harus sama dengan KUNCI di Code.gs
const ident=()=>store.get('ident',null);
async function push(rec){if(!SHEET_URL)return 'lokal';try{const r=await fetch(SHEET_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(rec)});const j=await r.json();if(!j.ok)throw 0;return 'ok'}catch(e){const q=store.get('outbox',[]);if(!q.some(x=>x.id===rec.id)){q.push(rec);store.set('outbox',q)}return 'gagal'}}
function kirim(d){const I=ident()||{};return push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),token:SHEET_TOKEN,waktu:new Date().toLocaleString('id-ID',{timeZone:'Asia/Jakarta'}),nama:I.nama||'',kelas:I.kelas||'',progres:done.size+'/'+UNITS.length,perangkat:/Mobi/i.test(navigator.userAgent)?'HP':'Laptop',...d})}
async function flush(){const q=store.get('outbox',[]);if(!q.length||!SHEET_URL)return;store.set('outbox',[]);for(const r of q)await push(r)}
addEventListener('online',flush);

/* ===== QUIZ ===== */
let qi=0,score=0,wrong=[],started=false;
function renderQ(){const b=$('#qbox');
 if(!started){const I=ident()||{},ea=v=>(v||'').replace(/"/g,'&quot;');b.innerHTML=`<h3>Sebelum mulai</h3><p>Isi identitasmu. Hasil kuis dan refleksimu akan dicatat oleh guru.</p><label>Nama<input id="qn" autocomplete="name" maxlength="60" value="${ea(I.nama)}"></label><label>Kelas / kelompok<input id="qk" maxlength="40" value="${ea(I.kelas)}"></label><p id="qe" class="gold"></p><button class="btn" id="qs" type="button">Mulai Kuis</button>`;$('#qs').onclick=()=>{const n=$('#qn').value.trim(),k=$('#qk').value.trim();if(n.length<2){$('#qe').textContent='Isi namamu dulu.';return}store.set('ident',{nama:n,kelas:k});started=true;renderQ()};return}
 if(qi>=QS.length){const pc=Math.round(score/QS.length*100),rv=[...new Set(wrong)].sort();b.innerHTML=`<div class="score-big">${pc}%</div><h3>Skor: ${score}/${QS.length}</h3><p>${pc>=80?'Sangat baik! Kamu menguasai bab ini.':pc>=60?'Cukup baik. Ulas lagi bagian yang masih keliru.':'Ayo pelajari kembali materinya.'}</p>${rv.length?'<p>Ulas unit: '+rv.map(k=>`<button class="chip" data-u="${k}">Unit ${k+1}</button>`).join(' ')+'</p>':''}<p id="ks" class="gold"></p><button class="btn" id="re">Ulangi Kuis</button> <button class="chip" id="gn" type="button">Ganti nama</button>`;$$('.chip[data-u]').forEach(c=>c.onclick=()=>{go('materi');openUnit(+c.dataset.u)});$('#re').onclick=()=>{qi=0;score=0;wrong=[];renderQ()};$('#gn').onclick=()=>{started=false;qi=0;score=0;wrong=[];renderQ()};
  kirim({tipe:'kuis',skor:score,total:QS.length,persen:pc,unitUlas:rv.map(k=>k+1).join(', ')}).then(st=>{const e=$('#ks');if(e)e.textContent=st==='ok'?'Hasil terkirim ke guru.':st==='gagal'?'Hasil belum terkirim; akan dicoba lagi otomatis saat kamu online.':''});return;}
 const q=QS[qi];$('#qprog i').style.width=(qi/QS.length*100)+'%';b.innerHTML=`<small>Soal ${qi+1}/${QS.length}</small><h3>${q[0]}</h3>`+q[1].map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')+'<p id="fb"></p>';
 $$('.opt').forEach(o=>o.onclick=()=>{const k=+o.dataset.i,ok=k===q[2];if(ok)score++;else wrong.push(q[4]);$$('.opt').forEach((x,i)=>{x.disabled=true;if(i===q[2])x.classList.add('ok')});if(!ok)o.classList.add('no');$('#qprog i').style.width=((qi+1)/QS.length*100)+'%';
  $('#fb').innerHTML=`${ok?' Benar.':' Kurang tepat.'} ${q[3]}<br><button class="btn" id="nx">Lanjut</button>`;$('#nx').onclick=()=>{qi++;renderQ()};});}

/* ===== ANIMATION ===== */
[['ra',360,rotDraw,2],['rv',365,revDraw,1]].forEach(([id,max,fn,st])=>{const r=$('#'+id),b=document.createElement('button');b.className='btn';b.textContent='▶ Putar otomatis';let on=0;b.onclick=()=>{on=!on;b.textContent=on?'⏸ Jeda':'▶ Putar otomatis'};r.before(b);setInterval(()=>{if(on){r.value=(+r.value+st)%max;fn()}},40)});
const bg=$('#bg'),bx=bg.getContext('2d'),sp=$('#space'),sx=sp.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,DPR=Math.min(devicePixelRatio||1,2);
let W=0,H=0,SW=0,SH=0,tx=0,ty=0;
const ST=Array.from({length:150},()=>({x:Math.random(),y:Math.random(),r:.3+Math.random()*1.2,o:.3+Math.random()*.7,p:Math.random()*6,d:Math.random()})),PA=Array.from({length:20},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2,v:2e-5+Math.random()*4e-5,p:Math.random()*6}));
const PL=[{r:.11,s:4,c:'#B8A98F',v:4.15},{r:.17,s:6.5,c:'#E7D8B9',v:1.63},{r:.24,s:7.5,c:'#4f86c6',v:1,e:1},{r:.31,s:5.5,c:'#C0684A',v:.53},{r:.4,s:13,c:'#D8B07A',v:.084},{r:.49,s:11,c:'#C9B28A',v:.034,ring:1}];
function size(){W=innerWidth;H=innerHeight;bg.width=W*DPR;bg.height=H*DPR;bx.setTransform(DPR,0,0,DPR,0,0);const b=sp.getBoundingClientRect();SW=b.width;SH=b.height;sp.width=SW*DPR;sp.height=SH*DPR;sx.setTransform(DPR,0,0,DPR,0,0)}
addEventListener('resize',()=>{size();if(RM)loop(0)});
if(!RM)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5});
function drawBG(t){bx.clearRect(0,0,W,H);ST.forEach(s=>{const tw=.5+.5*Math.sin(t/(700+s.d*1600)+s.p);bx.globalAlpha=s.o*(.15+.85*tw*tw);bx.fillStyle=s.d>.85?'#E7D8B9':'#cfe0f2';const X=s.x*W,Y=s.y*H;bx.beginPath();bx.arc(X,Y,s.r,0,7);bx.fill();if(s.r>1.2&&tw>.8){bx.globalAlpha=s.o*(tw-.8)*2.5;bx.fillRect(X-s.r*3,Y-.3,s.r*6,.6);bx.fillRect(X-.3,Y-s.r*3,.6,s.r*6)}});
 PA.forEach(p=>{const X=p.x*W,Y=p.y*H;bx.globalAlpha=.12+.2*(.5+.5*Math.sin(t/1400+p.p));const g=bx.createRadialGradient(X,Y,0,X,Y,p.r*5);g.addColorStop(0,'rgba(231,216,185,.7)');g.addColorStop(1,'rgba(231,216,185,0)');bx.fillStyle=g;bx.beginPath();bx.arc(X,Y,p.r*5,0,7);bx.fill()});bx.globalAlpha=1}
function ball(x,y,r,c,lx,ly){const hx=x+lx*r*.5,hy=y+ly*r*.5,g=sx.createRadialGradient(hx,hy,r*.1,hx,hy,r*1.8);g.addColorStop(0,c);g.addColorStop(1,'#04080f');sx.fillStyle=g;sx.beginPath();sx.arc(x,y,r,0,7);sx.fill()}
function drawHero(t){sx.clearRect(0,0,SW,SH);const m=SW<760,HB=document.querySelector('.ht'),TR=(HB&&!m)?HB.getBoundingClientRect().right-sp.getBoundingClientRect().left+40:0,cx=(m?SW*.5:SW*.78)+tx*10,cy=SH*.5+ty*6,sc=m?SW*.86:Math.min(SW*.62,Math.max(SW*.3,(SW*.78-TR)/.5)),k=m?.28:.3,rot=-.12,co=Math.cos(rot),si=Math.sin(rot),q=m?.75:1;
 sx.lineWidth=1;sx.strokeStyle='rgba(165,139,98,.22)';PL.forEach(p=>{sx.beginPath();sx.ellipse(cx,cy,p.r*sc,p.r*sc*k,rot,0,7);sx.stroke()});
 let g=sx.createRadialGradient(cx,cy,0,cx,cy,sc*.5);g.addColorStop(0,'rgba(231,216,185,.5)');g.addColorStop(.12,'rgba(200,155,88,.26)');g.addColorStop(1,'rgba(200,155,88,0)');sx.fillStyle=g;sx.fillRect(0,0,SW,SH);
 const L=PL.map((p,i)=>{const a=t/5000*p.v+i*1.9,ox=Math.cos(a)*p.r*sc,oy=Math.sin(a)*p.r*sc*k;return{p,d:Math.sin(a),x:cx+ox*co-oy*si+tx*(6+i*3),y:cy+ox*si+oy*co+ty*(3+i*2)}}).sort((a,b)=>a.d-b.d);
 const pl=o=>{const p=o.p,r=p.s*q*(1+.18*o.d),dx=cx-o.x,dy=cy-o.y,dl=Math.hypot(dx,dy)||1;
  if(p.ring){sx.strokeStyle='rgba(231,216,185,.5)';sx.lineWidth=2;sx.beginPath();sx.ellipse(o.x,o.y,r*2,r*.6,-.35,Math.PI,0);sx.stroke()}
  if(p.e){sx.shadowColor='rgba(120,180,255,.8)';sx.shadowBlur=14}
  ball(o.x,o.y,r,p.c,dx/dl,dy/dl);sx.shadowBlur=0;
  if(p.ring){sx.beginPath();sx.ellipse(o.x,o.y,r*2,r*.6,-.35,0,Math.PI);sx.stroke();sx.lineWidth=1}
  if(p.e){const a=t/600;sx.fillStyle='#d8d8d8';sx.beginPath();sx.arc(o.x+r*2*Math.cos(a),o.y+r*.8*Math.sin(a),1.8,0,7);sx.fill();sx.fillStyle='rgba(231,216,185,.85)';sx.font='11px Inter,sans-serif';sx.fillText('Bumi',o.x+r+6,o.y-r-4)}};
 L.filter(o=>o.d<0).forEach(pl);
 const sr=m?20:30;g=sx.createRadialGradient(cx,cy,2,cx,cy,sr);g.addColorStop(0,'#fff8e3');g.addColorStop(.6,'#E7D8B9');g.addColorStop(1,'#C89B58');sx.fillStyle=g;sx.beginPath();sx.arc(cx,cy,sr,0,7);sx.fill();
 L.filter(o=>o.d>=0).forEach(pl)}
function loop(t){if(!document.hidden){drawBG(t);if($('#home').classList.contains('on')){const b=sp.getBoundingClientRect();if(b.width&&(Math.abs(b.width-SW)>1||Math.abs(b.height-SH)>1))size();if(SW>10)drawHero(t)}}if(!RM)requestAnimationFrame(loop)}
size();requestAnimationFrame(loop);
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08}):null;
function reveal(){$$('.page.on h2,.page.on .card,.page.on .unit,#content>*,.page.on .tlist').forEach(e=>{if(e.classList.contains('rv'))return;e.classList.add('rv');io?io.observe(e):e.classList.add('in')})}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.opt,.chip,.tabs button,.tlist button');if(!b||b.disabled)return;const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='rip';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';b.appendChild(s);setTimeout(()=>s.remove(),600)});
/* ===== INIT ===== */
flush();
$('#gl').innerHTML=[...GLOS].sort((a,b)=>a[0].localeCompare(b[0],'id')).map(g=>`<dt>${g[0]}</dt><dd>${g[1]}</dd>`).join('');
renderDash();renderSide();progress();rotDraw();revDraw();renderTL();renderQ();go('home');
