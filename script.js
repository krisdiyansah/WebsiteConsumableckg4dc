// MASTER DATA CONSUMABLE & KARYAWAN AWAL
const consumableMaster = [
    {"code": "C-001", "name": "KARUNG PUTIH 90 X 130 CM"},
    {"code": "C-002", "name": "PLASTIK PE 60 X 100 X 0.4"},
    {"code": "C-003", "name": "BARCODE LABEL 100 X 100"},
    {"code": "C-004", "name": "CABLE TIES 4.8 X 300"},
    {"code": "C-009", "name": "BARCODE LABEL 100 X 50"},
    {"code": "C-010", "name": "CABLE TIES - PINK (4.8 mm x 25mm)"},
    {"code": "C-011", "name": "CABLE TIES - BLUE (4.8 mm x 25mm)"},
    {"code": "C-012", "name": "KERTAS A4"},
    {"code": "C-013", "name": "FLOOR MARKING TAPE 2 INCH - BLUE"},
    {"code": "C-014", "name": "FLOOR MARKING TAPE 2 INCH - YELLOW"},
    {"code": "C-015", "name": "FLOOR MARKING TAPE 2 INCH - GREEN"},
    {"code": "C-016", "name": "FLOOR MARKING TAPE 2 INCH - ORANGE"},
    {"code": "C-017", "name": "FLOOR MARKING TAPE 2 INCH - RED"},
    {"code": "C-018", "name": "FLOOR TAPE KUNING & HITAM ZEBRA"},
    {"code": "C-019", "name": "BARCODE LABEL 100 X 120"},
    {"code": "C-020", "name": "PLASTIK PE HITAM 90 X 120 X 0.5"},
    {"code": "C-021", "name": "TINTA PRINTER EPSON BLACK"},
    {"code": "C-022", "name": "DELI PLASTIC CUTTING NIPPERS / TANG POTONG 6 INCH"},
    {"code": "C-023", "name": "TALI RAFIA 0.5KG"},
    {"code": "C-024", "name": "PULPEN FASTER C6"},
    {"code": "C-025", "name": "SPIDOL PERMANENT"},
    {"code": "C-026", "name": "SPIDOL BOARDMARKER"},
    {"code": "C-027", "name": "TONER"},
    {"code": "C-028", "name": "GOSAVE V SCOTLIGHT - ORANGE"},
    {"code": "C-029", "name": "GOSAVE V SCOTLIGHT - HIJAU"},
    {"code": "C-030", "name": "LAKBAN ANTI SLIP KUNING HITAM"},
    {"code": "C-031", "name": "TINTA PRINTER EPSON CYAN"},
    {"code": "C-032", "name": "TINTA PRINTER EPSON MAGENTA"},
    {"code": "C-033", "name": "TINTA PRINTER EPSON YELLOW"},
    {"code": "C-034", "name": "FLOOR TAPE MERAH & PUTIH"},
    {"code": "C-035", "name": "TINTA SPIDOL FASTER"},
    {"code": "C-036", "name": "SEAL TRUCK DRAGON SEAL 250 HP"},
    {"code": "C-037", "name": "OXYCAN"},
    {"code": "C-038", "name": "GOSAVE V SCOTLIGHT - PINK"},
    {"code": "C-039", "name": "GOSAVE V SCOTLIGHT - YELLOW"},
    {"code": "C-040", "name": "SARUNG TANGAN KARET"},
    {"code": "C-041", "name": "REFILL SPIDOL PERMANENT FASTER"},
    {"code": "C-042", "name": "Dispenser Tape Lakban"},
    {"code": "HH-15", "name": "PEMBERSIH KACA CLING"},
    {"code": "HH-16", "name": "Batteri (Double A)"},
    {"code": "HH-17", "name": "SAFETY NET 50 x 100 CM"},
    {"code": "HH-18", "name": "THINNER 1 L"},
    {"code": "HH-001", "name": "SUNLIGHT"},
    {"code": "HH-002", "name": "VIXAL/WPS/PORSELIN"},
    {"code": "HH-003", "name": "SOS KARBOL"},
    {"code": "HH-004", "name": "PENGKI FLORENCE DRAGON"},
    {"code": "HH-005", "name": "SAPU LIDI JUMBO"},
    {"code": "HH-006", "name": "KAPUS BARUS TOILET"},
    {"code": "HH-007", "name": "SAPU SAKURA DRAGON"},
    {"code": "HH-008", "name": "SIKAT WC"},
    {"code": "HH-009", "name": "KEMOCENG MICROFIBER"},
    {"code": "HH-010", "name": "MOP PEL MULTI DRAGON"},
    {"code": "HH-011", "name": "EMBER 5 LITER"},
    {"code": "HH-012", "name": "LUSCA PEL LEBAR 60 CM"},
    {"code": "HH-013", "name": "PAD HOLDER MESIN POLISHER 17 INCH"},
    {"code": "HH-014", "name": "Wiper Lantai"},
    {"code": "HH-020", "name": "KAIN LAP MICROFIBER"},
    {"code": "HH-021", "name": "REFILL HANDSOAP"},
    {"code": "HH-022", "name": "Tempat Sampah Besar Orange"},
    {"code": "HH-023", "name": "Tempat Sampah 40 L"},
    {"code": "HH-024", "name": "PENGKI FLORENCE DRAGON"},
    {"code": "HH-025", "name": "TANG POTONG"},
    {"code": "HSE-001", "name": "MINYAK KAYU PUTIH"},
    {"code": "HSE-002", "name": "PANADOL BIRU"},
    {"code": "HSE-003", "name": "PANADOL MERAH"},
    {"code": "HSE-004", "name": "BETADINE 15ML"}
];

const sampleEmployees = [
    {"fms_id": "Ops330056", "name": "Irmansyah Malik", "title": "ADMIN LEAD"},
    {"fms_id": "Ops327", "name": "Aulia Tarmizi", "title": "SOC ADMIN"},
    {"fms_id": "Ops1228522", "name": "M.Sopian", "title": "SOC ADMIN"},
    {"fms_id": "Ops1228506", "name": "Muhammad Hasbiallah", "title": "SOC ADMIN"},
    {"fms_id": "Ops1241173", "name": "Imron Rosadi", "title": "SOC ADMIN"},
    {"fms_id": "Ops1463133", "name": "Try Saputra", "title": "SOC ADMIN"},
    {"fms_id": "Ops1647705", "name": "Faldy Apri Andoyo", "title": "SOC ADMIN"},
    {"fms_id": "Ops288503", "name": "Krisdiyansah", "title": "SOC ADMIN"},
    {"fms_id": "Ops1228466", "name": "Fauzan Ferdiansyah", "title": "SOC ADMIN"},
    {"fms_id": "Ops1241227", "name": "Yudatama Nugroho", "title": "SOC ADMIN"},
    {"fms_id": "Ops1474087", "name": "Kurniawan 8", "title": "SOC ADMIN"}
];

// Database Karyawan hasil rapihan
const databaseKaryawan = [
  { id: "Ops330056", nama: "Irmansyah Malik", title: "ADMIN LEAD" },
  { id: "Ops327", nama: "Aulia Tarmizi", title: "SOC ADMIN" },
  { id: "Ops1228522", nama: "M.Sopian", title: "SOC ADMIN" },
  { id: "Ops1228506", nama: "Muhammad Hasbiallah", title: "SOC ADMIN" },
  { id: "Ops1241173", nama: "Imron Rosadi", title: "SOC ADMIN" },
  { id: "Ops1463133", nama: "Try Saputra", title: "SOC ADMIN" },
  { id: "Ops1647705", nama: "Faldy Apri Andoyo", title: "SOC ADMIN" },
  { id: "Ops288503", nama: "Krisdiyansah", title: "SOC ADMIN" },
  { id: "Ops1228466", nama: "Fauzan Ferdiansyah", title: "SOC ADMIN" },
  { id: "Ops1241227", nama: "Yudatama Nugroho", title: "SOC ADMIN" },
  { id: "Ops1474087", nama: "Kurniawan 8", title: "SOC ADMIN" },
  { id: "Ops1494826", nama: "Anas Fauzi", title: "SOC ADMIN" },
  { id: "Ops1492994", nama: "Chandra Enri Lesmana", title: "SOC ADMIN" },
  { id: "Ops1620104", nama: "Dhia Zulfikar Bintoro", title: "SOC ADMIN" },
  { id: "Ops1606883", nama: "Maoulana Ahmad Mahesa", title: "SOC ADMIN" },
  { id: "Ops378821", nama: "Riki Kurniawan (SPX)", title: "CACHE TEAM LEAD" },
  { id: "Ops48", nama: "Farel Azza Giona", title: "CACHE TEAM LEAD" },
  { id: "Ops74", nama: "Harianto Lubis", title: "CACHE TEAM LEAD" },
  { id: "Ops122", nama: "Kenomulyo", title: "CACHE TEAM LEAD" },
  { id: "Ops862", nama: "Muhamad Ramli", title: "EHA TEAM LEAD" },
  { id: "Ops259464", nama: "Fahruddin Abdul Jalal", title: "CAPTAIN PIC CACHE" },
  { id: "Ops831086", nama: "Singgih", title: "CAPTAIN PIC CACHE" },
  { id: "Ops736181", nama: "Anri Parluhutan", title: "CAPTAIN PIC CACHE" },
  { id: "Ops260", nama: "Lalu Hadi Sukma", title: "CAPTAIN PIC CACHE" },
  { id: "Ops4503", nama: "Muhammad Berlando Rizqi Riani", title: "CAPTAIN PIC CACHE" },
  { id: "Ops259525", nama: "Rudi Siburian", title: "CAPTAIN PIC CACHE" },
  { id: "Ops463951", nama: "Nurjaya", title: "CAPTAIN PIC CACHE" },
  { id: "Ops41", nama: "Muhtian Okriansyah", title: "CAPTAIN PIC CACHE" },
  { id: "Ops259402", nama: "Suhendra 2", title: "PIC CACHE" },
  { id: "Ops273084", nama: "Djoko Widodo", title: "Operator Cache" },
  { id: "Ops260147", nama: "Dodi Suryadi", title: "PIC CACHE" },
  { id: "Ops1228508", nama: "Muhamad Sadewo", title: "PIC CACHE" },
  { id: "Ops831077", nama: "Ahmad Fajri 2", title: "PIC CACHE" },
  { id: "Ops1228461", nama: "Fachrul Rohman", title: "PIC CACHE" },
  { id: "Ops1228595", nama: "Abdul Latif Nur Syahid", title: "PIC CACHE" },
  { id: "Ops831087", nama: "Muhammad Sulton Sudrajat", title: "PIC CACHE" },
  { id: "Ops1228499", nama: "Paulus Meikel Uitia", title: "PIC CACHE" },
  { id: "Ops1241860", nama: "Maulana Yusuf 8", title: "PIC CACHE" },
  { id: "Ops1228521", nama: "Putra Aditiya", title: "PIC CACHE" },
  { id: "Ops1228524", nama: "Sebastianus Ngilo", title: "PIC CACHE" },
  { id: "Ops1241163", nama: "Fikra Rizky Julian", title: "PIC CACHE" },
  { id: "Ops1248929", nama: "Sulaiman 10", title: "PIC CACHE" },
  { id: "Ops694", nama: "Alri Hermawan", title: "PIC CACHE" },
  { id: "Ops719", nama: "Dhika Bagus Pangestu", title: "PIC CACHE" },
  { id: "Ops747", nama: "Rosi Maulana", title: "PIC CACHE" },
  { id: "Ops2172", nama: "Aji Prasetio", title: "PIC CACHE" },
  { id: "Ops314", nama: "Fikir Refairman Zebua", title: "PIC CACHE" },
  { id: "Ops259863", nama: "Saeful Rohman", title: "PIC CACHE" },
  { id: "Ops259971", nama: "Herman", title: "PIC CACHE" },
  { id: "Ops259653", nama: "Muhammad Arief Nawawi", title: "PIC CACHE" },
  { id: "Ops288500", nama: "Ramdan", title: "PIC CACHE" },
  { id: "Ops259930", nama: "Agus Sulaeman", title: "PIC CACHE" },
  { id: "Ops1255901", nama: "Muhamad Rizki Fauzi", title: "PIC EHA" },
  { id: "Ops1255900", nama: "Egi Gunawan", title: "EHA Operator" },
  { id: "Ops1255898", nama: "Yogi Nurhidayat", title: "PIC EHA" },
  { id: "Ops1256609", nama: "Muhammad Hoirus Sholeh", title: "PIC EHA" },
  { id: "Ops1241196", nama: "Sahril", title: "Operator Cache" },
  { id: "Ops1241198", nama: "Boni Eka Putra", title: "Operator Cache" },
  { id: "Ops1230829", nama: "Rama Putra Raditiyansyah", title: "Operator Cache" },
  { id: "Ops831059", nama: "Nopis", title: "Operator Cache" },
  { id: "Ops1241226", nama: "Muhamad Ripki", title: "Operator Cache" },
  { id: "Ops1241863", nama: "Ramadhian Syah Kurniawan", title: "Operator Cache" },
  { id: "Ops1241155", nama: "Agus Dwi Purwanto", title: "Operator Cache" },
  { id: "Ops1241154", nama: "Adytia Bagus Wicaksono", title: "Operator Cache" },
  { id: "Ops1241153", nama: "Irwansa", title: "Operator Cache" },
  { id: "Ops1241169", nama: "M Aldo Rizki", title: "Operator Cache" },
  { id: "Ops1241180", nama: "Egi Daniar", title: "Operator Cache" },
  { id: "Ops1241172", nama: "Febrianto", title: "Operator Cache" },
  { id: "Ops1241205", nama: "Dimas Mujianto", title: "Operator Cache" },
  { id: "Ops1241200", nama: "Diki Restu", title: "Operator Cache" },
  { id: "Ops1241195", nama: "Adam Arrahman", title: "Operator Cache" },
  { id: "Ops1241178", nama: "Muhammad Syarif Hidayat", title: "Operator Cache" },
  { id: "Ops1241204", nama: "Deni Sutisna", title: "Operator Cache" },
  { id: "Ops1241203", nama: "Dwi Santoso 2", title: "Operator Cache" },
  { id: "Ops1241202", nama: "Rizal Muslim", title: "Operator Cache" },
  { id: "Ops1241866", nama: "Soyad", title: "Operator Cache" },
  { id: "Ops1241193", nama: "Abdullah Faqih Zidan", title: "Operator Cache" },
  { id: "Ops1241190", nama: "Riki Kurni Almaki", title: "Operator Cache" },
  { id: "Ops1241210", nama: "Surya Saputra", title: "Operator Cache" },
  { id: "Ops1243305", nama: "Valen Artama Manullang", title: "Operator Cache" },
  { id: "Ops1241867", nama: "Ahmad Murdianto", title: "Operator Cache" },
  { id: "Ops1241870", nama: "Faid Nawasul", title: "Operator Cache" },
  { id: "Ops1241223", nama: "Sudirman 6", title: "Operator Cache" },
  { id: "Ops1241222", nama: "Ahmad Bustomi Zuhari", title: "PIC CACHE" },
  { id: "Ops1248916", nama: "Nendi Krismanto", title: "Operator Cache" },
  { id: "Ops1228497", nama: "Muhamad Reza 2", title: "Operator Cache" },
  { id: "Ops1241225", nama: "Marulloh", title: "Operator Cache" },
  { id: "Ops1241224", nama: "Imam Tahrudin", title: "Operator Cache" },
  { id: "Ops1248917", nama: "Heri Perdi", title: "Operator Cache" },
  { id: "Ops1248918", nama: "Syafico Fazri Pratama", title: "Operator Cache" },
  { id: "Ops1248928", nama: "Jajang Muttakin", title: "Operator Cache" },
  { id: "Ops1248922", nama: "Johan Gustian", title: "Operator Cache" },
  { id: "Ops1248923", nama: "Yudi Permana", title: "Operator Cache" },
  { id: "Ops1228638", nama: "Risnandar Halimudin", title: "Operator Cache" },
  { id: "Ops1228505", nama: "Lutfi Ramdhan", title: "PIC CACHE" },
  { id: "Ops1228507", nama: "Denis Rifyal Kabah", title: "Operator Cache" },
  { id: "Ops1228520", nama: "Andri Arif Darmawan", title: "Operator Cache" },
  { id: "Ops1241221", nama: "Aldo 2", title: "Operator Cache" },
  { id: "Ops1241220", nama: "Candra 5", title: "Operator Cache" },
  { id: "Ops1241217", nama: "Rolan Topan Wibowo", title: "Operator Cache" },
  { id: "Ops1241215", nama: "Fredi Yuswantoro", title: "Operator Cache" },
  { id: "Ops1241214", nama: "Markus Kale", title: "Operator Cache" },
  { id: "Ops1241212", nama: "Septiano Pratama Ramadhan", title: "Operator Cache" },
  { id: "Ops1241211", nama: "Agus Riyadi 2", title: "Operator Cache" },
  { id: "Ops1241156", nama: "Muhammad Alfa Romadhon", title: "Operator Cache" },
  { id: "Ops1241856", nama: "Aryanto 3", title: "Operator Cache" },
  { id: "Ops1241186", nama: "Galih Suzan Wahiddin", title: "Operator Cache" },
  { id: "Ops1241185", nama: "Panca Sukmawijaya", title: "Operator Cache" },
  { id: "Ops1241181", nama: "Rezka Ramadhana", title: "Operator Cache" },
  { id: "Ops1241872", nama: "Rusnandi", title: "Operator Cache" },
  { id: "Ops1241861", nama: "Arifin 8", title: "Operator Cache" },
  { id: "Ops1255910", nama: "Muhammad Arif Alfalaq Suwanda", title: "Operator Cache" },
  { id: "Ops1395066", nama: "Nifih Mahendra", title: "Operator Cache" },
  { id: "Ops1395078", nama: "Muh. Indra Amirulloh", title: "Operator Cache" },
  { id: "Ops1395050", nama: "Rendi Rahmadan", title: "Operator Cache" },
  { id: "Ops1395035", nama: "Angga Muraki", title: "Operator Cache" },
  { id: "Ops1395023", nama: "Imam 3", title: "Operator Cache" },
  { id: "Ops1395015", nama: "Faiq Aqil Naufal Alwan", title: "Operator Cache" },
  { id: "Ops1395063", nama: "Waviq Vauzia", title: "Operator Cache" },
  { id: "Ops1396683", nama: "Ahmad Riyanto", title: "Operator Cache" },
  { id: "Ops1395086", nama: "Muhammad Moreno Rachmanto", title: "Operator Cache" },
  { id: "Ops1395071", nama: "Junaedi", title: "Operator Cache" },
  { id: "Ops1395012", nama: "Erlangga Rafi Adi Saputra", title: "Operator Cache" },
  { id: "Ops1395058", nama: "Septian Saputra", title: "Operator Cache" },
  { id: "Ops1395018", nama: "Hafid Abdillah", title: "Operator Cache" },
  { id: "Ops1395039", nama: "Aqmal Saputra", title: "Operator Cache" },
  { id: "Ops1395085", nama: "Muhammad Kelvin", title: "Operator Cache" },
  { id: "Ops1395068", nama: "Jiko Pransido Marbun", title: "Operator Cache" },
  { id: "Ops1395065", nama: "Agus Sobirin", title: "Operator Cache" },
  { id: "Ops1395098", nama: "Adho Setyawan", title: "Operator Cache" },
  { id: "Ops1395096", nama: "Abdul Rahman 7", title: "Operator Cache" },
  { id: "Ops1395033", nama: "Andika Saputra 6", title: "Operator Cache" },
  { id: "Ops1396685", nama: "Indra Praja Surya", title: "Operator Cache" },
  { id: "Ops1395053", nama: "Rifqi Fauzan", title: "Operator Cache" },
  { id: "Ops1395061", nama: "Uche Siang", title: "Operator Cache" },
  { id: "Ops1395089", nama: "Agung Eka Rahayu", title: "Operator Cache" },
  { id: "Ops1395055", nama: "Rudi Hastin", title: "Operator Cache" },
  { id: "Ops1395038", nama: "Anto", title: "Operator Cache" },
  { id: "Ops1395067", nama: "Nawika", title: "Operator Cache" },
  { id: "Ops1396686", nama: "Ali Usman 2", title: "Operator Cache" },
  { id: "Ops1395031", nama: "Amas Syaifullah Hasibuan B", title: "Operator Cache" },
  { id: "Ops1395025", nama: "Gagah Prakoso", title: "Operator Cache" },
  { id: "Ops1395043", nama: "Damon Surya Tanjung", title: "Operator Cache" },
  { id: "Ops1395049", nama: "Renaldy Munawir Rozali", title: "Operator Cache" },
  { id: "Ops1395082", nama: "Muhamad Taufik Hidayat", title: "Operator Cache" },
  { id: "Ops1395056", nama: "Safa Reza Adi Chandra", title: "Operator Cache" },
  { id: "Ops1395014", nama: "Fahri Al Misri Romadon", title: "Operator Cache" },
  { id: "Ops1396688", nama: "Dede Sulaeman", title: "Operator Cache" },
  { id: "Ops1395074", nama: "Ludovikus Mau", title: "Operator Cache" },
  { id: "Ops1395013", nama: "Fadli Herlambang", title: "Operator Cache" },
  { id: "Ops1395059", nama: "Supriyadi Suhendra", title: "Operator Cache" },
  { id: "Ops1395008", nama: "Diva Wijayanto", title: "Operator Cache" },
  { id: "Ops1395009", nama: "Doni Luisandro Kution", title: "Operator Cache" },
  { id: "Ops1395054", nama: "Rivan Maulana Sahri", title: "Operator Cache" },
  { id: "Ops1395084", nama: "Muhammad Gymnastiar Ilham", title: "Operator Cache" },
  { id: "Ops1395087", nama: "Ndoni", title: "Operator Cache" },
  { id: "Ops1395032", nama: "Andika 6", title: "Operator Cache" },
  { id: "Ops1395094", nama: "Anwar Baharudin Zen", title: "Operator Cache" },
  { id: "Ops1395019", nama: "Hamdan Nasrudin", title: "Operator Cache" },
  { id: "Ops1396689", nama: "Rafli Okti Rahardi", title: "Operator Cache" },
  { id: "Ops1395027", nama: "Ahmad Bayihaki", title: "Operator Cache" },
  { id: "Ops1395097", nama: "Ade Syafrudin Saputra", title: "Operator Cache" },
  { id: "Ops1395042", nama: "Cunda Suminto Luisandra Ballu", title: "Operator Cache" },
  { id: "Ops1395093", nama: "Agam", title: "Operator Cache" },
  { id: "Ops1395052", nama: "Rifki Alpian Nurrahman", title: "Operator Cache" },
  { id: "Ops1395076", nama: "Marcelo Rahman", title: "Operator Cache" },
  { id: "Ops1395073", nama: "Khoeru Ridwan", title: "Operator Cache" },
  { id: "Ops1395079", nama: "Muhamad Akbar Riandy", title: "Operator Cache" },
  { id: "Ops1395036", nama: "Anggi 4", title: "Operator Cache" },
  { id: "Ops1395021", nama: "Ibn Syehab", title: "Operator Cache" },
  { id: "Ops1395041", nama: "Bagus Diaswara Ilham", title: "Operator Cache" },
  { id: "Ops1395017", nama: "Fajar Awal Lazuardi", title: "Operator Cache" },
  { id: "Ops1395037", nama: "Anjar Setiyadi", title: "Operator Cache" },
  { id: "Ops1395029", nama: "Alfian Rizqi Aditya", title: "Operator Cache" },
  { id: "Ops1395081", nama: "Muhamad Haidir", title: "Operator Cache" },
  { id: "Ops1395095", nama: "Abdul Gani Sumbara", title: "Operator Cache" },
  { id: "Ops1395030", nama: "Alvin Maulana", title: "Operator Cache" },
  { id: "Ops1395077", nama: "Mochamad Gilang Saputra", title: "Operator Cache" },
  { id: "Ops1395057", nama: "Satria Permana", title: "Operator Cache" },
  { id: "Ops1396687", nama: "Daru Novianto", title: "Operator Cache" },
  { id: "Ops1395048", nama: "Ramdan Nuryawan", title: "Operator Cache" },
  { id: "Ops1395022", nama: "Idham Zhari Yahya", title: "Operator Cache" },
  { id: "Ops1395020", nama: "Hansdioto Ibrahimsyah", title: "Operator Cache" },
  { id: "Ops1395064", nama: "Piyan Afriyana", title: "Operator Cache" },
  { id: "Ops1395028", nama: "Akbar Rohmatul Arsad", title: "Operator Cache" },
  { id: "Ops1395083", nama: "Muhammad Abdur Rafie Permana", title: "Operator Cache" },
  { id: "Ops1395099", nama: "Yuda Maulana", title: "Operator Cache" },
  { id: "Ops1395080", nama: "Muhamad Alfajri", title: "Operator Cache" },
  { id: "Ops1395024", nama: "Indra Gunawan 5", title: "Operator Cache" },
  { id: "Ops1395045", nama: "Yusuf Choirudin", title: "Operator Cache" },
  { id: "Ops1395016", nama: "Dimas Anggara Pratama Putra", title: "Operator Cache" },
  { id: "Ops1395069", nama: "Juhari 2", title: "EHA Operator" },
  { id: "Ops1407467", nama: "Rayhan Avrilyansyah", title: "EHA Operator" },
  { id: "Ops1407178", nama: "Arih Setiawan", title: "Operator Cache" },
  { id: "Ops1407175", nama: "Roviki Fazrin", title: "Operator Cache" },
  { id: "Ops1407171", nama: "Alex Sander", title: "Operator Cache" },
  { id: "Ops1407170", nama: "Silvius Ruben Kota Bhoko", title: "Operator Cache" },
  { id: "Ops1407169", nama: "Muhammad Yusuf 10", title: "Operator Cache" },
  { id: "Ops1407166", nama: "Hisyamuddin Ma'Sum Sidik", title: "Operator Cache" },
  { id: "Ops1407164", nama: "Rizki Wahyudi", title: "Operator Cache" },
  { id: "Ops1407160", nama: "Kurniawan Purwanto", title: "Operator Cache" },
  { id: "Ops1407159", nama: "Sandi 7", title: "Operator Cache" },
  { id: "Ops1407181", nama: "Wisnu Prastiyo", title: "EHA Operator" },
  { id: "Ops1407156", nama: "Ray Abdul Gafur", title: "Operator Cache" },
  { id: "Ops1407154", nama: "Nanda Ragil Utomo", title: "Operator Cache" },
  { id: "Ops1407184", nama: "Wahyu Romadon", title: "Operator Cache" },
  { id: "Ops1407213", nama: "Abdul Majid 5", title: "Operator Cache" },
  { id: "Ops1407212", nama: "Muhammad Irfan 13", title: "Operator Cache" },
  { id: "Ops1407211", nama: "Muhamad Arjun", title: "Operator Cache" },
  { id: "Ops1407210", nama: "Arifin 9", title: "Operator Cache" },
  { id: "Ops1407209", nama: "Abdul Kadir Siwasiwan", title: "Operator Cache" },
  { id: "Ops1407208", nama: "Apriyansah", title: "Operator Cache" },
  { id: "Ops1407206", nama: "Ilham 10", title: "Operator Cache" },
  { id: "Ops1407204", nama: "Zidan Fauzi", title: "Operator Cache" },
  { id: "Ops1407203", nama: "Aditya 8", title: "Operator Cache" },
  { id: "Ops1407202", nama: "Muhamad Zagar", title: "Operator Cache" },
  { id: "Ops1407200", nama: "Muhammad Muzakir Asyarif", title: "Operator Cache" },
  { id: "Ops1407198", nama: "Handy Kusuma", title: "Operator Cache" },
  { id: "Ops1407196", nama: "Heriyanto 9", title: "Operator Cache" },
  { id: "Ops1407195", nama: "Fahmi 4", title: "Operator Cache" },
  { id: "Ops1407192", nama: "Dedi Cahayadi", title: "Operator Cache" },
  { id: "Ops1407190", nama: "Nizar", title: "Operator Cache" },
  { id: "Ops1407188", nama: "Ramdani 10", title: "Operator Cache" },
  { id: "Ops1407152", nama: "Dani Mulya Priyatna", title: "Operator Cache" },
  { id: "Ops1407187", nama: "Hilal Hariri Agustin", title: "Operator Cache" },
  { id: "Ops1407153", nama: "Muhammad Rofik", title: "Operator Cache" },
  { id: "Ops1407114", nama: "Hedi Herdiansah", title: "Operator Cache" },
  { id: "Ops1407180", nama: "Christian Josia Lumban Toruan", title: "Operator Cache" },
  { id: "Ops1407157", nama: "Anggi Agus Shaputra", title: "Operator Cache" },
  { id: "Ops1407112", nama: "Muhammad Fiqri Apriansyah", title: "Operator Cache" },
  { id: "Ops1407111", nama: "Muhammad Fadli 5", title: "Operator Cache" },
  { id: "Ops1407110", nama: "Athallah Joelio Akhiru", title: "Operator Cache" },
  { id: "Ops1407109", nama: "Robi Awal", title: "Operator Cache" },
  { id: "Ops1407104", nama: "Aditya Mustopa", title: "Operator Cache" },
  { id: "Ops1407107", nama: "Dany Pratama", title: "Operator Cache" },
  { id: "Ops1407106", nama: "Maulana Yusuf 9", title: "Operator Cache" },
  { id: "Ops1407105", nama: "Abdul Rochman", title: "Operator Cache" },
  { id: "Ops1407118", nama: "Mohamad Agus Soleh", title: "Operator Cache" },
  { id: "Ops1407103", nama: "Angga Priyatna Putra", title: "Operator Cache" },
  { id: "Ops1407099", nama: "Padli Padilah", title: "Operator Cache" },
  { id: "Ops1407090", nama: "Triyanto 4", title: "Operator Cache" },
  { id: "Ops1407091", nama: "Ahmad Nurfauzan", title: "Operator Cache" },
  { id: "Ops1407093", nama: "Nastiar Izeldin Mujahid", title: "Operator Cache" },
  { id: "Ops1407094", nama: "Daloh", title: "Operator Cache" },
  { id: "Ops1407095", nama: "Alpi Gunawan", title: "Operator Cache" },
  { id: "Ops1407102", nama: "Pajar Pala", title: "Operator Cache" },
  { id: "Ops1407097", nama: "Muhammad Arya", title: "Operator Cache" },
  { id: "Ops1407098", nama: "Zul Padli", title: "Operator Cache" },
  { id: "Ops1474082", nama: "Rendi Pahlovi", title: "EHA Operator" },
  { id: "Ops1474083", nama: "Fahmi Khalid", title: "Operator Cache" },
  { id: "Ops1474084", nama: "Nanang Mutaal Saputra", title: "Operator Cache" },
  { id: "Ops1474105", nama: "Mirza Ananda", title: "Operator Cache" },
  { id: "Ops1474088", nama: "Anjar Imana", title: "Operator Cache" },
  { id: "Ops1474089", nama: "Arman Haryanto", title: "Operator Cache" },
  { id: "Ops1474090", nama: "Muhammad Ajiansyah Siregar", title: "Operator Cache" },
  { id: "Ops1474091", nama: "M Agung Kurniawan", title: "Operator Cache" },
  { id: "Ops1474092", nama: "Eka Saputra 2", title: "Operator Cache" },
  { id: "Ops1474093", nama: "Asep Abdurohchman", title: "Operator Cache" },
  { id: "Ops1474094", nama: "Mohammad Taufik", title: "Operator Cache" },
  { id: "Ops1474095", nama: "Rian Firdiansyah", title: "Operator Cache" },
  { id: "Ops1474096", nama: "Dudun Alpian", title: "Operator Cache" },
  { id: "Ops1474106", nama: "Adit Maryanto", title: "Operator Cache" },
  { id: "Ops1474097", nama: "Riski Ramadan", title: "Operator Cache" },
  { id: "Ops1474098", nama: "Akmal Mufid", title: "Operator Cache" },
  { id: "Ops1474081", nama: "Rino Hidayat", title: "Operator Cache" },
  { id: "Ops1474099", nama: "Rizky Akbar 2", title: "Operator Cache" },
  { id: "Ops1474080", nama: "M. Fathul Bari", title: "Operator Cache" },
  { id: "Ops1474078", nama: "Gusti Sanda Muhammad Putra", title: "Operator Cache" },
  { id: "Ops1474103", nama: "Ade Saputra 4", title: "Operator Cache" },
  { id: "Ops1474062", nama: "Bayu Rekso", title: "Operator Cache" },
  { id: "Ops1474064", nama: "Sukron Azis", title: "Operator Cache" },
  { id: "Ops1474065", nama: "Ardi Ferdiansyah", title: "Operator Cache" },
  { id: "Ops1474068", nama: "Muhammad Irwan Alamsyah", title: "PIC CACHE" },
  { id: "Ops1474079", nama: "Syarifudin Mahfud", title: "Operator Cache" },
  { id: "Ops1474070", nama: "Andi Permana", title: "Operator Cache" },
  { id: "Ops1474072", nama: "Muhammad Safei", title: "Operator Cache" },
  { id: "Ops1474073", nama: "Febrianto 3", title: "Operator Cache" },
  { id: "Ops1474104", nama: "Laskar Ndruru", title: "Operator Cache" },
  { id: "Ops1474074", nama: "Muhamad Aby Dzar Al'Gifary", title: "Operator Cache" },
  { id: "Ops1474075", nama: "Darito", title: "Operator Cache" },
  { id: "Ops1474076", nama: "Frido Alfriand", title: "Operator Cache" },
  { id: "Ops1474077", nama: "Radja Afrizal", title: "Operator Cache" },
  { id: "Ops1474069", nama: "Ibnu Nur Rafid", title: "Operator Cache" },
  { id: "Ops1474100", nama: "Alfian Rizki", title: "Operator Cache" },
  { id: "Ops1559151", nama: "MUHAMMAD ALFANSYAH", title: "Operator Cache" },
  { id: "Ops1559149", nama: "RISKI", title: "Operator Cache" },
  { id: "Ops1559148", nama: "AYUB BASARI", title: "Operator Cache" },
  { id: "Ops1559147", nama: "UDAN", title: "Operator Cache" },
  { id: "Ops1559146", nama: "NASROI", title: "Operator Cache" },
  { id: "Ops1559152", nama: "ANTON WIJAYA", title: "Operator Cache" },
  { id: "Ops1559145", nama: "ALI ROFIK", title: "Operator Cache" },
  { id: "Ops1559144", nama: "ANDI SOFIAN", title: "Operator Cache" },
  { id: "Ops1559143", nama: "ANDRY SYAIPUTRA", title: "Operator Cache" },
  { id: "Ops1559142", nama: "ARDIANSYAH PERMANA", title: "Operator Cache" },
  { id: "Ops1559141", nama: "RIAN NURCAHYA", title: "Operator Cache" },
  { id: "Ops1559139", nama: "ROMBI", title: "Operator Cache" },
  { id: "Ops1559138", nama: "IMRON JAMALUDIN", title: "Operator Cache" },
  { id: "Ops1559137", nama: "HASANNUDIN", title: "Operator Cache" },
  { id: "Ops1559153", nama: "SAJIIL", title: "Operator Cache" },
  { id: "Ops1606852", nama: "Eko Setyo Iswanto", title: "Operator Cache" },
  { id: "Ops1606853", nama: "Hery Arianto", title: "Operator Cache" },
  { id: "Ops1606854", nama: "AJI AANG KURNIAWAN", title: "Operator Cache" },
  { id: "Ops1606855", nama: "NASRUL", title: "Operator Cache" },
  { id: "Ops1606856", nama: "ADE LIANDI", title: "Operator Cache" },
  { id: "Ops1606846", nama: "RAJA SUHERMAN", title: "Operator Cache" },
  { id: "Ops1606881", nama: "FAHRIYANSYAH ANANDA", title: "Operator Cache" },
  { id: "Ops1627116", nama: "Muhammad Azka", title: "Operator Cache" },
  { id: "Ops1797867", nama: "Alimin", title: "Operator Cache" },
  { id: "Ops1797868", nama: "ANANG ARIZAL", title: "Operator Cache" },
  { id: "Ops1797869", nama: "Bagus Supriyanto", title: "Operator Cache" },
  { id: "Ops1797870", nama: "Nova gustiar", title: "Operator Cache" },
  { id: "Ops1797872", nama: "ALDO ALVIAN RAMADHAN", title: "Operator Cache" },
  { id: "Ops1797880", nama: "KHAFID TRIAJI", title: "Operator Cache" },
  { id: "Ops1797873", nama: "RIVAL APRIANSAH", title: "Operator Cache" },
  { id: "Ops1797856", nama: "MUHAMMAD YUQI SAELIADNAN", title: "Operator Cache" },
  { id: "Ops1797874", nama: "Robi fajarudin", title: "Operator Cache" },
  { id: "Ops1797875", nama: "Muhammad alfiansyah", title: "Operator Cache" },
  { id: "Ops1797877", nama: "FAHRUL ROZI", title: "Operator Cache" },
  { id: "Ops1797878", nama: "ADI SUPRIYANTO", title: "Operator Cache" },
  { id: "Ops1797879", nama: "TONIKO", title: "Operator Cache" },
  { id: "Ops1797863", nama: "CHARLY JAKSON MUNTHE", title: "Operator Cache" },
  { id: "Ops1797871", nama: "Amri tohid", title: "Operator Cache" },
  { id: "Ops1797862", nama: "MUHAMAD IQBAL", title: "Operator Cache" },
  { id: "Ops1797857", nama: "Rangga mulyo saputra", title: "Operator Cache" },
  { id: "Ops1797851", nama: "vio sunanto harja", title: "Operator Cache" },
  { id: "Ops1797844", nama: "Syamsul Arifin", title: "Operator Cache" },
  { id: "Ops1797846", nama: "ABDUL BAKAR", title: "Operator Cache" },
  { id: "Ops1797847", nama: "JORDI", title: "Operator Cache" },
  { id: "Ops1797848", nama: "Muhammad rafli", title: "Operator Cache" },
  { id: "Ops1797849", nama: "ARI KUSUMA", title: "Operator Cache" },
  { id: "Ops1797850", nama: "NUR FIRMANSYAH", title: "Operator Cache" },
  { id: "Ops1797860", nama: "MUHAMMAD SAHRUL", title: "Operator Cache" },
  { id: "Ops1797852", nama: "MUHAMAD NURDIANSAH", title: "Operator Cache" },
  { id: "Ops1797858", nama: "SYAMSUL YULIANTO", title: "Operator Cache" },
  { id: "Ops1797859", nama: "ABINAIM", title: "Operator Cache" },
  { id: "Ops1797853", nama: "ARIH", title: "Operator Cache" },
  { id: "Ops1797854", nama: "AZIZ AHMAD ZEIN", title: "Operator Cache" },
  { id: "Ops1797855", nama: "Aditya Ramadhani", title: "Operator Cache" },
  { id: "Ops1797861", nama: "RENDIYANTO", title: "Operator Cache" },
  { id: "Ops1797881", nama: "ADAM KURNAEN", title: "Operator Cache" },
  { id: "Ops1932776", nama: "CASDIRAH", title: "Operator Cache" },
  { id: "Ops1932775", nama: "SYAMSUL MUARIF", title: "Operator Cache" },
  { id: "Ops1932774", nama: "NUDIN", title: "Operator Cache" },
  { id: "Ops1932773", nama: "AHMAD RIDWAN", title: "Operator Cache" },
  { id: "Ops1932772", nama: "MAWARDIO", title: "Operator Cache" },
  { id: "Ops1932771", nama: "MUHAMAD RAYHAN SAPUTRA", title: "Operator Cache" },
  { id: "Ops1932770", nama: "HERMAWAN SUSANTO", title: "Operator Cache" },
  { id: "Ops1932777", nama: "DEDE IRAWAN", title: "Operator Cache" },
  { id: "Ops1932768", nama: "GIRI NURYAMAN", title: "Operator Cache" },
  { id: "Ops1932762", nama: "YUDIO", title: "Operator Cache" },
  { id: "Ops1932767", nama: "RAHMAT AGUS ASARIO", title: "Operator Cache" },
  { id: "Ops1932766", nama: "IQBAL ALDI SAPUTRA", title: "Operator Cache" },
  { id: "Ops1932765", nama: "AFID PURNAMA", title: "Operator Cache" },
  { id: "Ops1932764", nama: "ANDA JAYA", title: "Operator Cache" },
  { id: "Ops1932763", nama: "EGI ARIF BUDIMAN", title: "Operator Cache" },
  { id: "Ops1932769", nama: "DENNY OCTORA", title: "EHA Operator" },
  { id: "Ops1932778", nama: "MUHAMMAD ARIEL SAPUTRA", title: "EHA Operator" }
];


const input = document.getElementById("opsidInput");
const listContainer = document.getElementById("autocomplete-list");


// Logika mendeteksi ketikan user
input.addEventListener("input", function() {
  const val = this.value.toLowerCase();
  closeAllLists();
  if (!val) return false;

  let matches = databaseKaryawan.filter(karyawan => 
    karyawan.id.toLowerCase().includes(val) || 
    karyawan.nama.toLowerCase().includes(val)
  );

  // Tampilkan max 10 saran teratas agar tidak menutupi layar
  matches.slice(0, 10).forEach(match => {
    const item = document.createElement("div");
    item.className = "autocomplete-item";
    
    // Format teks dropdown: "FMS_ID - Nama (Title)"
    item.innerHTML = `<strong>${match.id}</strong> - ${match.nama} <small style="color: #888;">(${match.title})</small>`;
    
    // Saat item diklik, isi otomatis ke input dan simpan data tambahan jika perlu
    item.addEventListener("click", function() {
      // Format yang dimasukkan ke form: "FMS_ID - Nama (Title)"
      input.value = `${match.id} - ${match.nama} (${match.title})`;
      closeAllLists();
    });
    
    listContainer.appendChild(item);
  });
});

// Fungsi untuk menutup daftar saran
function closeAllLists() {
  listContainer.innerHTML = "";
}

// Tutup daftar saran jika klik di luar input
document.addEventListener("click", function (e) {
  if (e.target !== input) {
    closeAllLists();
  }
});

// STATE CORE DATA
let dbTransactions = {};
let auditLogs = [];

// CORE SYSTEM INITIALIZATION
document.addEventListener("DOMContentLoaded", function() {
    checkLoginSession();

    // Setup Employee Datalist Autofill
    const empList = document.getElementById("employeeList");
    sampleEmployees.forEach(emp => {
        let opt = document.createElement("option");
        opt.value = emp.fms_id;
        opt.label = `${emp.name} (${emp.title})`;
        empList.appendChild(opt);
    });

    document.getElementById("regFmsId").addEventListener("input", function(e) {
        const matched = sampleEmployees.find(emp => emp.fms_id.toLowerCase() === e.target.value.trim().toLowerCase());
        if (matched) {
            document.getElementById("regName").value = matched.name;
            document.getElementById("regRole").value = matched.title;
        }
    });

    // Populate Item Dropdown
    const selectItem = document.getElementById("txItem");
    consumableMaster.forEach(item => {
        let opt = document.createElement("option");
        opt.value = item.code;
        opt.textContent = `[${item.code}] ${item.name}`;
        selectItem.appendChild(opt);
    });

    // Load Main Transaction Data
    if (localStorage.getItem("dbTransactions")) {
        dbTransactions = JSON.parse(localStorage.getItem("dbTransactions"));
    } else {
        // Init default stock agar tidak kosong saat pertama kali run
        consumableMaster.forEach(item => {
            dbTransactions[item.code] = { stockIn: 100, stockOut: 0, notes: "Initial Setup Gudang" };
        });
        localStorage.setItem("dbTransactions", JSON.stringify(dbTransactions));
    }

    // Load Audit Logs Data
    if (localStorage.getItem("auditLogs")) {
        auditLogs = JSON.parse(localStorage.getItem("auditLogs"));
    }

    updateDashboardUI();
    renderLogsUI();
});

// AUTHENTICATION LOGIC (ANTI-RESET ON REFRESH)
function checkLoginSession() {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const activeUser = localStorage.getItem("activeUser");

    if (isLoggedIn === "true" && activeUser) {
        document.getElementById("registerSection").classList.add("hidden");
        document.getElementById("loginSection").classList.add("hidden");
        document.getElementById("mainNavbar").classList.remove("hidden");
        document.getElementById("dashboardSection").classList.remove("hidden");
        document.getElementById("userDisplay").textContent = activeUser;
    } else {
        showRegister();
    }
}

function showLogin() {
    document.getElementById("registerSection").classList.add("hidden");
    document.getElementById("loginSection").classList.remove("hidden");
}

function showRegister() {
    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("registerSection").classList.remove("hidden");
}

function handleRegister(e) {
    e.preventDefault();
    const fmsId = document.getElementById("regFmsId").value.trim();
    const name = document.getElementById("regName").value.trim();
    const role = document.getElementById("regRole").value.trim();
    const pass = document.getElementById("regPassword").value.trim();

    let users = JSON.parse(localStorage.getItem("registeredUsers")) || {};
    users[fmsId.toLowerCase()] = { name, role, pass };
    localStorage.setItem("registeredUsers", JSON.stringify(users));

    alert("Registrasi Berhasil! Silakan Login.");
    document.getElementById("registerForm").reset();
    showLogin();
}

function handleLogin(e) {
    e.preventDefault();
    const fmsId = document.getElementById("loginFms").value.trim().toLowerCase();
    const pass = document.getElementById("loginPassword").value.trim();

    let users = JSON.parse(localStorage.getItem("registeredUsers")) || {};
    
    // Superadmin bypass account
    if(fmsId === "ops288503" && pass === "cakung4dc") {
        executeLogin("Krisdiyansah (SOC ADMIN)");
        return;
    }

    if (users[fmsId] && users[fmsId].pass === pass) {
        executeLogin(`${users[fmsId].name} (${users[fmsId].role})`);
    } else {
        alert("FMS ID atau Password salah!");
    }
}

function executeLogin(userLabel) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("activeUser", userLabel);
    checkLoginSession();
}

function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("activeUser");
    document.getElementById("mainNavbar").classList.add("hidden");
    document.getElementById("dashboardSection").classList.add("hidden");
    showLogin();
}

// INVENTORY STOCK TRANSACTION
function handleTransactionSubmit(e) {
    e.preventDefault();
    const code = document.getElementById("txItem").value;
    const newIn = parseInt(document.getElementById("txStockIn").value) || 0;
    const newOut = parseInt(document.getElementById("txStockOut").value) || 0;
    const notes = document.getElementById("txNotes").value.trim();
    const activeUser = localStorage.getItem("activeUser") || "Admin System";

    if (!code) return alert("Pilih barang terlebih dahulu!");
    if (newIn === 0 && newOut === 0) return alert("Masukkan kuantitas barang masuk atau keluar!");

    if (!dbTransactions[code]) {
        dbTransactions[code] = { stockIn: 0, stockOut: 0, notes: "" };
    }

    const currentActual = dbTransactions[code].stockIn - dbTransactions[code].stockOut;
    if (currentActual + newIn - newOut < 0) {
        alert("Transaksi Ditolak! Stok aktual di gudang tidak mencukupi.");
        return;
    }

    // Hitung Akumulasi
    dbTransactions[code].stockIn += newIn;
    dbTransactions[code].stockOut += newOut;
    dbTransactions[code].notes = notes;

    // AMBIL DATA INFORMASI PRODUK
    const targetProduct = consumableMaster.find(item => item.code === code);
    const timestamp = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }) + " WIB";

    // TAMBAH KE TRACKING LOGS (BILA KEDUANYA DIISI SECARA BERSAMAAN ATAU SATU PER SATU)
    if (newIn > 0) {
        auditLogs.unshift({ timestamp, code, name: targetProduct.name, type: "MASUK", qty: newIn, pic: activeUser, notes });
    }
    if (newOut > 0) {
        auditLogs.unshift({ timestamp, code, name: targetProduct.name, type: "KELUAR", qty: newOut, pic: activeUser, notes });
    }
    

    // Save To Storage
    localStorage.setItem("dbTransactions", JSON.stringify(dbTransactions));
    localStorage.setItem("auditLogs", JSON.stringify(auditLogs));

    // Reset Form Input & Refresh UI
    document.getElementById("txStockIn").value = 0;
    document.getElementById("txStockOut").value = 0;
    document.getElementById("txNotes").value = "";
    
    updateDashboardUI();
    renderLogsUI();
    alert("Stok Aktual Berhasil Diperbarui & Tercatat di Audit Log!");
}


// RENDERING UI DATABASE UTAMA
function updateDashboardUI() {
    const tbody = document.getElementById("inventoryTableBody");
    tbody.innerHTML = "";

    let totalIn = 0, totalOut = 0, totalActual = 0, totalVarianCount = 0;

    consumableMaster.forEach(item => {
        const tx = dbTransactions[item.code] || { stockIn: 0, stockOut: 0, notes: "-" };
        const actual = tx.stockIn - tx.stockOut;

        totalIn += tx.stockIn;
        totalOut += tx.stockOut;
        totalActual += actual;
        totalVarianCount++;

        let statusBadge = `<span class="badge badge-success">Aman</span>`;
        if (actual === 0) statusBadge = `<span class="badge badge-danger">Habis</span>`;
        else if (actual < 15) statusBadge = `<span class="badge badge-warning">Low</span>`;

        let row = `<tr>
            <td><strong>${item.code}</strong></td>
            <td>${item.name}</td>
            <td>${tx.stockIn}</td>
            <td>${tx.stockOut}</td>
            <td style="font-weight: bold; color: ${actual === 0 ? 'var(--danger-color)' : 'inherit'}">${actual}</td>
            <td>${statusBadge}</td>
            <td style="color:var(--text-muted); font-style:italic;">${tx.notes}</td>
        </tr>`;
        tbody.innerHTML += row;
    });

    document.getElementById("statTotalItems").textContent = totalVarianCount + " Varian";
    document.getElementById("statTotalIn").textContent = totalIn.toLocaleString('id-ID') + " Pcs";
    document.getElementById("statTotalOut").textContent = totalOut.toLocaleString('id-ID') + " Pcs";
    document.getElementById("statActualStock").textContent = totalActual.toLocaleString('id-ID') + " Pcs";
}

// RENDERING TRACKING LOG VIEW WITH TIMESTAMPS
function renderLogsUI() {
    const logTbody = document.getElementById("logTableBody");
    logTbody.innerHTML = "";

    if (auditLogs.length === 0) {
        logTbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">Belum ada jejak transaksi log saat ini.</td></tr>`;
        return;
    }

    auditLogs.forEach(log => {
        const typeClass = log.type === "MASUK" ? "text-in" : "text-out";
        let row = `<tr>
            <td style="color: #444; font-weight: 500;">${log.timestamp}</td>
            <td><strong>${log.code}</strong></td>
            <td>${log.name}</td>
            <td><span class="${typeClass}">${log.type}</span></td>
            <td class="${typeClass}">${log.type === "MASUK" ? "+" : "-"}${log.qty} Pcs</td>
            <td>${log.pic}</td>
            <td style="color:var(--text-muted);">${log.notes}</td>
        </tr>`;
        logTbody.innerHTML += row;
    });
}


function clearLogs() {
    if(confirm("Apakah Anda yakin ingin menghapus seluruh jejak riwayat transaksi audit log di halaman ini?")) {
        auditLogs = [];
        localStorage.removeItem("auditLogs");
        renderLogsUI();
    }
}

// SEARCH FILTER TABLE
function filterTable() {
    const input = document.getElementById("tableSearch").value.toUpperCase();
    const rows = document.getElementById("inventoryTableBody").getElementsByTagName("tr");
    
    for (let i = 0; i < rows.length; i++) {
        const codeCell = rows[i].getElementsByTagName("td")[0];
        const nameCell = rows[i].getElementsByTagName("td")[1];
        if (codeCell || nameCell) {
            const text = (codeCell.textContent + " " + nameCell.textContent).toUpperCase();
            rows[i].style.display = text.indexOf(input) > -1 ? "" : "none";
        }
    }
}


// 1. Ambil data dari elemen input Form di sebelah kiri
const opsidPengambilanInput = document.getElementById('opsid_pengambilan').value; // Contoh: "Ops259464 -"
const alokasiAreaInput = document.getElementById('alokasi_area').value;         // Contoh: " Fahruddin Abdul Jalal (CAPTA)"

// 2. Logika pemetaan data saat membuat baris tabel baru
const dataLogBaru = {
    timestamp: new Date().toLocaleString('id-ID'), // Mengambil waktu real-time
    kodeBarang: kodeBarangPilihan, 
    namaBarang: namaBarangPilihan,
    tipeAktivitas: "KELUAR",
    jumlahQty: `-${qtyInput} Pcs`,
    picAdmin: "Krisdiyansah (SOC ADMIN)", // Mengambil data admin yang login
    
    // PEMETAAN YANG KAMU MAKSUD:
    pengambilConsumable: opsidPengambilanInput, // Kolom Pengambil hasil dari OPSID Pengambilan
    keteranganKeperluan: alokasiAreaInput      // Kolom Keterangan hasil dari Keterangan / Alokasi Area
};

// 3. Fungsi untuk memasukkan ke dalam tabel HTML (Contoh Append Row)
function tambahKeTabel(log) {
    const tableBody = document.getElementById('logTableBody');
    const row = `
        <tr>
            <td>${log.timestamp} WIB</td>
            <td>${log.kodeBarang}</td>
            <td>${log.namaBarang}</td>
            <td class="text-danger">${log.tipeAktivitas}</td>
            <td class="text-danger">${log.jumlahQty}</td>
            <td>${log.picAdmin}</td>
            <td>${log.pengambilConsumable}</td> 
            <td>${log.keteranganKeperluan}</td> </tr>
    `;
    tableBody.innerHTML += row;
}