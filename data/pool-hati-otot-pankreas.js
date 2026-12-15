/* ============================================================
   POOL SOAL — HATI, OTOT, PANKREAS
   Teks soal & opsi diambil dari file soal UAS 2018–2025.
   Kunci & pembahasan disusun dari materi gabungan + patologi
   klinik veteriner standar (untuk blok Fungsi Otot).
   ============================================================ */
window.IMUP = window.IMUP || {};
IMUP.pool = IMUP.pool || {};
Object.assign(IMUP.pool, {

/* ---------------- HATI ---------------- */
isoenzim:{
  t:'Hati',
  q:'Alat yang digunakan untuk menentukan isoenzim atau memisahkan isoenzim adalah:',
  o:['Spectrophotometer','Electrophoresis','Refractometer','Haemocytometer'],
  a:1,
  e:'Isoenzim adalah bentuk berbeda dari enzim yang sama (mis. LDH1–LDH5). Pemisahannya dilakukan dengan **elektroforesis**, karena tiap isoenzim punya muatan/ukuran berbeda sehingga bergerak dengan kecepatan berbeda dalam medan listrik.',
  w:['Spektrofotometer mengukur absorbansi cahaya, tidak memisahkan protein.','Benar — elektroforesis memisahkan isoenzim berdasarkan muatan dan ukuran.','Refraktometer mengukur indeks refraksi untuk protein total.','Haemocytometer dipakai menghitung sel, bukan memisahkan enzim.']
},
enzim_substrat:{
  t:'Hati',
  q:'Enzim yang diukur berdasarkan menghilangnya substrat atau perubahan konsentrasi substrat adalah:',
  o:['SAP','LDH','Amilase','ALT'],
  a:2,
  e:'**Amilase** diukur dari berkurangnya substrat (pati) yang dihidrolisis. ALT, AST, dan LDH diukur dari perubahan absorbansi NADH/NAD+ pada reaksi substrat→produk, bukan dari hilangnya substrat secara langsung.',
  w:['SAP diukur dari pelepasan fosfat dari substrat (produk), bukan hilangnya substrat.','LDH diukur dari perubahan NADH.','Benar — aktivitas amilase dinilai dari penurunan substrat pati.','ALT diukur dari perubahan NADH pada reaksi piruvat→alanin.']
},
alp_hidrolase:{
  t:'Hati',
  q:'Berdasarkan tipe reaksinya, Alkaline Phosphatase termasuk enzim dalam klasifikasi:',
  o:['Transferase','Hidrolase','Dehidrogenase','Lyase'],
  a:1,
  e:'ALP memecah ikatan fosfat organik dengan bantuan air (hidrolisis), sehingga termasuk **hidrolase**. Enzim ini banyak di membran hepatosit dan epitel saluran empedu.',
  w:['Transferase memindahkan gugus kimia (mis. ALT, AST).','Benar — ALP menghidrolisis ikatan fosfat.','Dehidrogenase memindahkan hidrogen (mis. LDH).','Lyase memecah ikatan tanpa air (mis. aldolase).']
},
van_den_bergh:{
  t:'Hati',
  q:'Untuk membedakan antara conjugated dan unconjugated bilirubin dalam serum dapat dilakukan uji:',
  o:['Sahli','Van den Bergh','Van Lange','Benzidin'],
  a:1,
  e:'Uji **Van den Bergh** memakai reaksi diazo: bilirubin terkonjugasi (direct) langsung bereaksi dalam ±1 menit, sedangkan bilirubin tak terkonjugasi (indirect) baru bereaksi setelah ditambah alkohol/kafein.',
  w:['Sahli mengukur hemoglobin.','Benar — Van den Bergh membedakan bilirubin direct dan indirect.','Van Lange bukan uji bilirubin.','Benzidin mendeteksi darah/hemoglobin.']
},
direct_40s:{
  t:'Hati',
  q:'Perubahan warna menjadi merah muda pada sampel serum kucing dalam waktu 40 detik pemberian asam diazo sulfanilat memberikan interpretasi positif terhadap:',
  o:['Unconjugated bilirubin','SAP','Direct bilirubin','Indirect bilirubin'],
  a:2,
  e:'Reaksi diazo yang langsung (dalam hitungan detik) menunjukkan bilirubin yang sudah terkonjugasi, yaitu **direct bilirubin**. Bilirubin indirect baru bereaksi setelah ditambah akselerator.',
  w:['Unconjugated perlu akselerator (alkohol/kafein) agar bereaksi.','SAP adalah enzim, bukan bilirubin.','Benar — reaksi cepat = bilirubin terkonjugasi/direct.','Indirect butuh waktu/aferen lebih lama.']
},
conjugated_kecuali:{
  t:'Hati',
  q:'Conjugated bilirubin disebut pula dengan istilah berikut, kecuali:',
  o:['Direct bilirubin','Bilirubin glucoronida','Van den Bergh positif','Bilirubin tidak larut air'],
  a:3,
  e:'Bilirubin terkonjugasi **larut air** karena sudah diglukuronidasi di hati, sehingga bisa diekskresikan ke empedu. Istilah "tidak larut air" justru milik unconjugated bilirubin.',
  w:['Direct bilirubin = nama lain bilirubin terkonjugasi.','Bilirubin diglukuronida = bentuk terkonjugasi.','Memberi reaksi Van den Bergh positif langsung.','Benar sebagai pengecualian — yang tidak larut air adalah unconjugated.']
},
hati_fungsi_kecuali:{
  t:'Hati',
  q:'Hati memiliki beberapa fungsi utama di bawah ini, kecuali:',
  o:['Sekresi empedu','Produksi globulin','Sintesis plasma protein','Produksi imunoglobulin'],
  a:3,
  e:'Hati menyintesis albumin, fibrinogen, dan sebagian globulin, serta menyekresikan empedu. **Imunoglobulin (antibodi) diproduksi sel plasma**, bukan hepatosit.',
  w:['Sekresi empedu memang fungsi hati.','Globulin (α dan β) sebagian disintesis hati.','Albumin dan protein plasma lain disintesis hati.','Benar sebagai pengecualian — imunoglobulin berasal dari sel plasma.']
},
hemolisis_bili:{
  t:'Hati',
  q:'Peningkatan nilai total bilirubin yang tinggi disertai dengan adanya peningkatan unconjugated bilirubin yang lebih tinggi daripada conjugated bilirubin mengarahkan diagnosa:',
  o:['Penyakit hemolisis','Cholestasis parsial','Nekrosis hati','Cholestasis total'],
  a:0,
  e:'Hemolisis menghasilkan **bilirubin unconjugated (indirect) berlebih** yang melebihi kapasitas konjugasi hati, sehingga unconjugated > conjugated. Cholestasis justru menaikkan bilirubin conjugated/direct.',
  w:['Benar — hemolisis → produksi bilirubin indirect meningkat.','Cholestasis parsial menaikkan bilirubin direct.','Nekrosis hati menaikkan keduanya, tidak khas unconjugated dominan.','Cholestasis total menaikkan direct bilirubin jelas.']
},
hemoglobin_besi:{
  t:'Hati',
  q:'Komponen utama yang akan dipecah menjadi Fe dan free bilirubin adalah:',
  o:['Stercobilinogen','Hemoglobin','Eritrosit','Leukosit'],
  a:1,
  e:'Hemoglobin dipecah oleh makrofag menjadi **heme** (melepas Fe) dan biliverdin → bilirubin. Jadi komponen yang langsung dipecah menjadi Fe + bilirubin bebas adalah hemoglobin.',
  w:['Stercobilinogen adalah produk akhir di usus.','Benar — hemoglobin → Fe + biliverdin → bilirubin.','Eritrosit adalah sel pembawa hemoglobin, bukan komponen yang dipecah.','Leukosit tidak mengandung hemoglobin.']
},
hiperfibrinogen_kecuali:{
  t:'Hati',
  q:'Kejadian hiperfibrinogenemia disebabkan karena berikut ini, kecuali:',
  o:['Dehidrasi','Peningkatan fibrinolisis','Neoplasia','Keradangan'],
  a:1,
  e:'Fibrinogen adalah protein fase akut, meningkat pada **radang, neoplasia, dan dehidrasi** (hemokonsentrasi). Peningkatan fibrinolisis justru memecah fibrin/fibrinogen sehingga menurunkannya.',
  w:['Dehidrasi memekatkan plasma → fibrinogen tampak tinggi.','Benar sebagai pengecualian — fibrinolisis menurunkan fibrinogen.','Neoplasia memicu respons fase akut.','Radang adalah penyebab klasik hiperfibrinogenemia.']
},
tpp_fibrinogen:{
  t:'Hati',
  q:'Jika ratio perbandingan kadar TPP dan Fibrinogen 15 : 1, maka kenaikan fibrinogen dapat disebabkan oleh:',
  o:['Bilirubinemia','Keradangan','Cholestasis','Dehidrasi'],
  a:1,
  e:'Fibrinogen adalah protein fase akut; rasionya terhadap TPP dipakai untuk menilai **inflamasi**. Dehidrasi menaikkan TPP dan fibrinogen bersama-sama sehingga rasio relatif tetap.',
  w:['Bilirubinemia tidak menaikkan fibrinogen.','Benar — radang menaikkan fibrinogen relatif terhadap TPP.','Cholestasis bukan pemicu utama fibrinogen.','Dehidrasi menaikkan keduanya proporsional.']
},
ascites_transudat:{
  t:'Efusi',
  q:'Pada pemeriksaan sampel cairan ascites kucing menunjukkan transparansi jernih kekuningan, berat jenis 1,016 dan kadar protein 1,2 mg/dL. Hasil ini menunjukkan cairan ascites tersebut:',
  o:['Musin','Transudat','Hemoragi','Eksudat'],
  a:1,
  e:'Transudat murni: **jernih, BJ < 1,017, protein < 3 g/dL**, sedikit sel. Eksudat lebih keruh, BJ > 1,017 dan protein > 3 g/dL karena peningkatan permeabilitas vaskular.',
  w:['Musin adalah bahan mukoid, bukan klasifikasi efusi.','Benar — BJ 1,016 dan protein rendah = transudat.','Hemoragi ditandai darah/sedimen eritrosit.','Eksudat protein dan BJ-nya lebih tinggi.']
},
enzim_interpretasi:{
  t:'Hati',
  q:'Interpretasi kenaikan enzim dalam serum, dapat dipertimbangkan berdasarkan:',
  o:['Enzim banyak meningkat pada kondisi focal nekrosis','Tingkat kenaikan berbanding langsung dengan jumlah sel yang terkena','Tingkat kenaikan ada hubungannya dengan reversibilitasnya','Enzim hanya sedikit meningkat pada kondisi hipoksia (akibat shock)'],
  a:1,
  e:'Kadar enzim serum mencerminkan **jumlah sel yang rusak/terkena**, bukan berat-ringannya nekrosis per sel. Nekrosis fokal sedikit menaikkan enzim; hipoksia ringan juga dapat menaikkan enzim.',
  w:['Nekrosis fokal justru hanya sedikit menaikkan enzim.','Benar — makin banyak sel rusak, makin tinggi kenaikan enzim.','Reversibilitas bukan dasar utama interpretasi kadar enzim.','Hipoksia tetap dapat menaikkan enzim, tidak selalu sedikit.']
},
obstruksi_alp:{
  t:'Hati',
  q:'Dalam keadaan obstruksi ductus biliverus, enzim berikut ini akan meningkat sangat tinggi:',
  o:['Lipase','Cholinesterase','Amilase','Alkaline Phosphatase'],
  a:3,
  e:'Obstruksi saluran empedu merangsang sintesis **ALP** di membran sel epitel bilier, sehingga ALP meningkat sangat tinggi (pola kolestatik), disertai GGT dan bilirubin direct.',
  w:['Lipase menandakan kerusakan pankreas.','Cholinesterase justru menurun pada kerusakan hati.','Amilase meningkat pada pankreatitis/ginjal.','Benar — ALP adalah penanda kolestasis utama.']
},
fasiolasis_sdh:{
  t:'Hati',
  q:'Adanya gangguan hepatoseluler pada sapi yang mengalami fasiolasis, ditandai dengan:',
  o:['Peningkatan LDH','Peningkatan ALT','Peningkatan SDH','Peningkatan AST'],
  a:2,
  e:'**SDH (sorbitol dehydrogenase)** adalah enzim hati yang relatif spesifik pada hewan besar (ruminansia/kuda); peningkatannya menandakan kerusakan hepatoseluler akut, seperti pada fasiolasis.',
  w:['LDH tidak spesifik (otot, eritrosit).','ALT kurang sensitif pada ruminansia.','Benar — SDH penanda hepatoseluler spesifik hewan besar.','AST juga berasal dari otot, kurang spesifik.']
},
lepto_bili:{
  t:'Hati',
  q:'Anjing Boxer jantan umur 8 minggu mengalami leptospirosis akut, hasil pemeriksaan serum:',
  o:['Penurunan indirect bilirubin','Penurunan direct bilirubin','Penurunan conjugated bilirubin','Peningkatan unconjugated bilirubin'],
  a:3,
  e:'Leptospirosis akut menyebabkan **hemolisis dan kerusakan hepatoseluler**, sehingga bilirubin unconjugated (indirect) meningkat karena produksi berlebih dan konjugasi terganggu.',
  w:['Indirect justru meningkat, bukan menurun.','Direct juga bisa meningkat, bukan turun.','Conjugated tidak menurun pada fase akut.','Benar — hemolisis menaikkan unconjugated bilirubin.']
},
hati_deteksi_kecuali:{
  t:'Hati',
  q:'Substansi yang dapat digunakan untuk mendeteksi penyakit hati, kecuali:',
  o:['SGPT','SGOT','SDH','Chymotrypsin','Arginase'],
  a:3,
  e:'SGPT (ALT), SGOT (AST), SDH, dan arginase merupakan enzim/penanda yang dapat menilai kerusakan hati. **Chymotrypsin adalah enzim pankreas**, bukan penanda hati.',
  w:['ALT/SGPT penanda hepatoseluler.','AST/SGOT dapat meningkat pada penyakit hati.','SDH spesifik hepatoseluler hewan besar.','Benar sebagai pengecualian — chymotrypsin berasal dari pankreas.','Arginase dilepas saat nekrosis hati.']
},
hati_unit_kecuali:{
  t:'Hati',
  q:'4 unit fungsional hati adalah, kecuali:',
  o:['Sistem empedu','Langerhans','Sel Kupffer','Sistem vaskuler','Sel Hati'],
  a:1,
  e:'Unit fungsional hati mencakup **hepatosit (sel hati), sistem empedu, sistem vaskuler, dan sel Kupffer**. Pulau Langerhans adalah struktur pankreas (endokrin).',
  w:['Sistem empedu termasuk unit fungsional hati.','Benar sebagai pengecualian — Langerhans ada di pankreas.','Sel Kupffer (makrofag hati) termasuk.','Sistem vaskuler hati termasuk.','Hepatosit adalah unit utama.']
},
bili_tak_terikat:{
  t:'Hati',
  q:'Bilirubin yang bersifat tidak terikat protein adalah:',
  o:['Conjugated Bilirubin','Ikterus Prehepatik','Unconjugated Bilirubin','Ikterus Posthepatik','Indirect Bilirubin'],
  a:0,
  e:'Bilirubin **terkonjugasi (conjugated/direct)** larut air dan tidak terikat albumin, sehingga bisa difiltrasi ginjal. Unconjugated justru terikat albumin dan tidak larut air.',
  w:['Benar — conjugated bilirubin tidak terikat protein.','Ikterus prehepatik adalah diagnosis, bukan jenis bilirubin.','Unconjugated justru terikat albumin.','Ikterus posthepatik adalah diagnosis.','Indirect = unconjugated, terikat albumin.']
},
bili_terikat:{
  t:'Hati',
  q:'Bilirubin yang bersifat terikat protein adalah:',
  o:['Unconjugated Bilirubin','Ikterus Intrahepatik','Conjugated Bilirubin','Ikterus Posthepatik','Direct Bilirubin'],
  a:0,
  e:'**Unconjugated bilirubin** tidak larut air sehingga harus diangkut dengan albumin menuju hati. Setelah dikonjugasi, bilirubin menjadi larut air dan tidak lagi terikat albumin.',
  w:['Benar — unconjugated terikat albumin.','Ikterus intrahepatik adalah diagnosis.','Conjugated larut air dan tidak terikat protein.','Ikterus posthepatik adalah diagnosis.','Direct = conjugated, tidak terikat albumin.']
},
bili_asaldari:{
  t:'Hati',
  q:'Bilirubin merupakan hasil destruksi dari:',
  o:['Eritrosit','Leukosit','Makrofag','Monosit','Limfosit'],
  a:0,
  e:'Bilirubin berasal dari pemecahan **hemoglobin eritrosit** yang sudah tua/rusak oleh makrofag. Leukosit, monosit, dan limfosit tidak menjadi sumber bilirubin.',
  w:['Benar — eritrosit (hemoglobin) adalah sumber bilirubin.','Leukosit tidak mengandung hemoglobin.','Makrofag adalah sel yang memecah, bukan bahan yang dipecah.','Monosit bukan sumber bilirubin.','Limfosit bukan sumber bilirubin.']
},
ikterus_prehepatik:{
  t:'Hati',
  q:'Berikut merupakan penyebab terjadinya ikhterus prehepatik:',
  o:['Gallbladder disease','Hepatitis','Pankreatitis','Hemolisis','Sirosis'],
  a:3,
  e:'Ikterus prehepatik terjadi sebelum hati: **hemolisis** berlebihan menghasilkan bilirubin unconjugated melebihi kapasitas hati. Gangguan kandung empedu, hepatitis, dan sirosis bersifat hepatik/posthepatik.',
  w:['Penyakit kandung empedu → posthepatik.','Hepatitis → hepatoseluler.','Pankreatitis dapat menyumbat duktus → posthepatik.','Benar — hemolisis menyebabkan ikterus prehepatik.','Sirosis → hepatoseluler/posthepatik.']
},
indeks_ikterus:{
  t:'Hati',
  q:'Reagen yang digunakan dalam uji penetapan indeks ikterus adalah:',
  o:['Asam asetat glasial','Natrium nitrat','Buffer fosfat','Ammonia','Perhidrol'],
  a:1,
  e:'Uji bilirubin/ikterus memakai reagen diazo yang dibentuk dari asam sulfanilat dan **natrium nitrit/nitrat** dalam suasana asam. Reaksi diazo inilah yang menghasilkan warna merah muda.',
  w:['Asam asetat glasial dipakai untuk pengawet/uji lain.','Benar — komponen diazo untuk reaksi warna bilirubin.','Buffer fosfat menjaga pH, bukan reagen warna.','Ammonia bukan reagen indeks ikterus.','Perhidrol (H2O2) bukan reagen bilirubin.']
},
sgpt_hitung:{
  t:'Hati',
  q:'Diketahui nilai yang terbaca pada spektrofotometer untuk pengukuran SGPT: menit 1 = 0,75; menit 2 = 0,78; menit 3 = 0,79; menit 4 = 0,79. Jika faktor SGPT 3971, berapakah kadar SGPT yang terukur?',
  o:['53,95 U/L','539,55 U/L','52,80 U/L','529,5 U/L','52,95 U/L'],
  a:4,
  e:'Perubahan absorbansi total = 0,79 − 0,75 = 0,04 selama 3 menit → ΔA/menit = 0,0133. Aktivitas = 0,0133 × 3971 = **52,95 U/L**.',
  w:['53,95 terlalu tinggi (pembulatan faktor salah).','539,55 salah faktor desimal.','52,80 memakai ΔA yang keliru.','529,5 salah desimal.','Benar — 0,0133 × 3971 ≈ 52,95 U/L.']
},
bili_albumin:{
  t:'Hati',
  q:'Bilirubin unconjugated akan berikatan dengan ... agar dapat masuk ke dalam hati:',
  o:['Asam glukorat','Asam amino','Glucoronidase','Albumin','Urobilinogen'],
  a:3,
  e:'Bilirubin unconjugated tidak larut air sehingga diangkut **albumin** dalam plasma menuju hepatosit. Di hati bilirubin dikonjugasi oleh enzim glukuronil transferase.',
  w:['Asam glukoronat dipakai saat konjugasi, bukan transport.','Asam amino bukan karier bilirubin.','Glukuronidase adalah enzim konjugasi.','Benar — albumin mengangkut bilirubin unconjugated.','Urobilinogen adalah produk di usus.']
},
ikterus_posthepatik:{
  t:'Hati',
  q:'Obstruksi pada saluran empedu yang disebabkan oleh parasit dapat menyebabkan terjadinya:',
  o:['Ikhterus Intrahepatik','Ikhterus Posthepatik','Semua benar','Semua salah','Ikhterus Prehepatik'],
  a:1,
  e:'Parasit yang menyumbat saluran empedu menghambat ekskresi bilirubin terkonjugasi → **ikterus posthepatik (kolestatik)** dengan bilirubin direct dominan.',
  w:['Intrahepatik berarti gangguan di dalam sel hati.','Benar — obstruksi duktus = posthepatik.','Tidak semua jenis ikterus disebabkan obstruksi.','Ada jawaban yang benar.','Prehepatik disebabkan hemolisis.']
},
alt_ast_fungsi:{
  t:'Hati',
  q:'Apakah peningkatan ALT dan AST mencerminkan tidak berfungsinya hati?',
  o:['Ya, peningkatan ALT dan AST berhubungan langsung dengan fungsi hati','Ya, karena ALT dan AST adalah marker sintesis hati','Tidak, ALT dan AST menilai kerusakan sel hati, bukan kapasitas fungsional','Tidak, karena ALT dan AST hanya meningkat pada kasus yang berat'],
  a:2,
  e:'ALT dan AST adalah penanda **kerusakan hepatosit**, bukan penanda kapasitas fungsi hati. Fungsi hati dinilai dari albumin, glukosa, BUN, kolesterol, dan waktu pembekuan.',
  w:['Kenaikan enzim tidak setara dengan penurunan fungsi.','ALT/AST bukan protein yang disintesis untuk fungsi.','Benar — enzim = kerusakan, bukan fungsi.','ALT/AST bisa meningkat pada kerusakan ringan.']
},
pss:{
  t:'Hati',
  q:'Manakah kombinasi temuan laboratorium yang paling konsisten dengan portosystemic shunt?',
  o:['BUN rendah, albumin rendah, kolesterol rendah, ammonia meningkat','ALT dan AST sangat tinggi, bilirubin direct meningkat, SBA normal','ALT tinggi, AST rendah, ammonia normal, PCV meningkat','BUN tinggi, albumin normal, kolesterol tinggi, ammonia normal'],
  a:0,
  e:'Pada PSS, darah portal (kaya amonia dan nutrisi) melewati hati. Hasilnya **amonia tinggi**, sedangkan sintesis protein dan urea menurun → **BUN, albumin, dan kolesterol rendah**; SBA biasanya meningkat.',
  w:['Benar — amonia naik, BUN/albumin/kolesterol turun.','SBA justru meningkat pada PSS.','Ammonia tidak normal pada PSS.','BUN justru rendah, bukan tinggi.']
},
albumin_kolesterol:{
  t:'Hati',
  q:'Kombinasi albumin rendah dan kolesterol rendah paling menggambarkan gangguan pada:',
  o:['Fungsi eksokrin pancreas','Fungsi ekskresi bilirubin','Fungsi sintesis hati','Fungsi detoksifikasi hati'],
  a:2,
  e:'Albumin dan kolesterol (sebagian besar) disintesis hati. Keduanya rendah menunjukkan **penurunan kapasitas sintesis hati**, bukan gangguan ekskresi atau detoksifikasi.',
  w:['Eksokrin pankreas memengaruhi pencernaan, bukan albumin.','Ekskresi bilirubin tidak menurunkan albumin.','Benar — albumin + kolesterol = penanda sintesis hati.','Detoksifikasi dinilai dari amonia, bukan albumin.']
},
alt_alp:{
  t:'Hati',
  q:'Pola peningkatan ALT yang jauh lebih tinggi dibanding ALP, disertai AST meningkat, paling konsisten dengan:',
  o:['Kolestasis ekstrahepatik','Hepatik lipidosis','Kerusakan sel-sel hati','Cholelithiasis'],
  a:2,
  e:'ALT adalah enzim sitoplasma hepatosit; peningkatan ALT >> ALP menunjukkan **kerusakan hepatoseluler**. Kolestasis dan batu empedu justru menaikkan ALP lebih dominan.',
  w:['Kolestasis ekstrahepatik → ALP dominan.','Lipidosis hati bisa menaikkan ALP/ALT, tetapi pola ALT>>ALP tidak khas.','Benar — ALT dominan = kerusakan hepatosit.','Cholelithiasis → pola kolestatik (ALP).']
},
ruminansia_ikterus:{
  t:'Hati',
  q:'Hasil pemeriksaan pada seekor kambing menunjukkan ALT dan AST dalam kisaran normal meskipun terjadi peningkatan bilirubin dan ikterus berat. Temuan ini mendukung bahwa jenis ikterus yang terjadi adalah:',
  o:['Ikterus kolestatik post hepatik karena obstruksi bilier','Ikterus hepatoseluler akibat nekrosis sel hati','Ikterus akibat kegagalan sintesis hati','Ikterus prehepatik akibat peningkatan destruksi eritrosit'],
  a:3,
  e:'Enzim hati ruminansia kurang sensitif, tetapi **enzim normal + bilirubin tinggi** menyingkirkan nekrosis/kolestasis berat dan mendukung **ikterus prehepatik (hemolisis)**.',
  w:['Obstruksi bilier biasanya menaikkan ALP/GGT.','Nekrosis hati akan menaikkan enzim.','Gagal sintesis tidak menyebabkan ikterus berat.','Benar — hemolisis menaikkan bilirubin tanpa kerusakan enzim hati.']
},
amonia:{
  t:'Hati',
  q:'Apa tujuan utama mengukur kadar amonia dalam darah sebagai bagian dari evaluasi fungsi hati?',
  o:['Menilai fungsi detoksifikasi hati','Menilai kemampuan hati mensintesis protein','Menilai derajat kerusakan hepatosit','Menilai kapasitas ekskresi'],
  a:0,
  e:'Ammonia berasal dari metabolisme protein di usus dan didetoksifikasi hati menjadi urea. Kadar amonia tinggi menandakan **gangguan detoksifikasi** (mis. PSS, gagal hati).',
  w:['Benar — amonia menilai detoksifikasi.','Sintesis protein dinilai albumin.','Kerusakan hepatosit dinilai ALT/SDH.','Ekskresi dinilai bilirubin/SBA.']
},
sba:{
  t:'Hati',
  q:'Serum bile acids (SBA) terutama digunakan untuk menilai fungsi apa pada hati?',
  o:['Fungsi metabolisme hepatik','Fungsi sintesis protein','Fungsi detoksifikasi hati','Fungsi aliran dan sirkulasi'],
  a:3,
  e:'SBA menilai **aliran empedu dan sirkulasi enterohepatik**. Jika aliran empedu terganggu atau ada shunt, SBA meningkat; SBA tidak menilai sintesis protein.',
  w:['Metabolisme tidak dinilai langsung oleh SBA.','Sintesis protein dinilai albumin.','Detoksifikasi dinilai amonia.','Benar — SBA mencerminkan aliran/sirkulasi empedu.']
},

/* ---------------- OTOT ---------------- */
otot_enzim_kecuali:{
  t:'Otot',
  q:'Gangguan otot ditentukan berdasarkan aktivitas enzim berikut ini, kecuali:',
  o:['Serum Glutamic Pyruvic Transaminase (ALT/SGPT)','Creatine Phosphokinase (CPK/CK)','Lactic Dehydrogenase (LDH)','Serum Glutamic Oxaloacetic Transaminase (AST/SGOT)'],
  a:0,
  e:'Penanda kerusakan otot adalah **CK, AST, dan LDH**. ALT (SGPT) relatif spesifik untuk hati dan hanya sedikit terdapat di otot, sehingga bukan penanda otot.',
  w:['Benar sebagai pengecualian — ALT adalah penanda hati, bukan otot.','CK sangat spesifik otot.','LDH meningkat pada kerusakan otot.','AST terdapat di otot dan hati.']
},
ck_ast_aktif:{
  t:'Otot',
  q:'CK dan AST meningkat bersamaan. Interpretasi terbaik dari pola ini adalah:',
  o:['Cedera otot kronis yang hampir pulih','Cedera otot dan hepatoseluler','Cedera otot yang aktif dan baru terjadi','Gagal jantung dan gagal hati akut'],
  a:2,
  e:'CK adalah penanda **kerusakan otot akut dan aktif**; AST menyertainya karena juga terdapat di otot. CK cepat turun setelah cedera berhenti, sehingga kenaikan bersamaan menunjukkan cedera baru.',
  w:['Cedera lama biasanya CK sudah normal.','Tanpa bukti hati, AST dapat berasal dari otot.','Benar — CK + AST = cedera otot aktif.','Tidak ada penanda jantung spesifik di sini.']
},
rhabdo_ginjal:{
  t:'Otot',
  q:'Mekanisme yang paling menjelaskan mengapa kasus rhabdomyolysis berat memiliki risiko tinggi kerusakan ginjal akut adalah:',
  o:['Myoglobin memblok reabsorpsi mineral tubulus sehingga terjadi obstruksi tubuler berat','Myoglobin meningkatkan tekanan osmotik plasma sehingga aliran darah ginjal menurun','Myoglobin merangsang peningkatan sintesis eritrosit sehingga keseimbangan perfusi ginjal terganggu','Myoglobin mengalami presipitasi dalam tubulus ginjal, menyebabkan obstruksi dan kerusakan pada sel tubular'],
  a:3,
  e:'Myoglobin difiltrasi ginjal dan **mengendap di tubulus** (terutama saat urin asam/konsentrasi), menyebabkan obstruksi dan toksisitas langsung pada sel tubulus → AKI.',
  w:['Bukan blokade reabsorpsi mineral, melainkan presipitasi protein.','Tekanan osmotik bukan mekanisme utama.','Myoglobin tidak merangsang eritropoiesis.','Benar — presipitasi myoglobin di tubulus merusak ginjal.']
},
myoglobinuria_combo:{
  t:'Otot',
  q:'Pada kasus kerusakan otot berat, manakah kombinasi hasil yang paling mendukung myoglobinuria?',
  o:['Urine coklat, serum jernih, CK normal','Urine coklat, serum jernih, CK tinggi','Urine coklat, serum merah, CK normal','Urine jernih, serum merah, CK tinggi'],
  a:1,
  e:'Myoglobinuria: **urin coklat tua + serum jernih + CK tinggi**. Serum jernih membedakannya dari hemoglobinuria/intravaskular hemolisis yang serumnya merah.',
  w:['CK normal tidak mendukung kerusakan otot.','Benar — urin coklat, serum jernih, CK tinggi.','Serum merah menunjukkan hemolisis.','Urin jernih tidak sesuai mioglobinuria.']
},
ck_spesifik:{
  t:'Otot',
  q:'Enzim yang paling spesifik untuk mendeteksi kerusakan otot skelet adalah:',
  o:['ALT','CK (creatine kinase)','ALP','GGT'],
  a:1,
  e:'**CK** paling spesifik untuk otot karena konsentrasinya di otot jauh lebih tinggi daripada organ lain. ALT = hati, ALP/GGT = saluran empedu.',
  w:['ALT lebih spesifik hati.','Benar — CK adalah penanda otot paling spesifik.','ALP berasal dari hati/tulang/usus.','GGT berasal dari saluran empedu.']
},
ast_lama:{
  t:'Otot',
  q:'Pada cedera otot, enzim yang tetap tinggi lebih lama dibanding CK adalah:',
  o:['CK','AST','ALT','Amilase'],
  a:1,
  e:'CK memiliki waktu paruh pendek (±2 jam), sedangkan **AST** lebih lama (beberapa hari). Karena itu AST dipakai untuk mendeteksi cedera otot yang sudah berlangsung beberapa hari.',
  w:['CK cepat kembali normal.','Benar — AST bertahan lebih lama.','ALT bukan penanda otot.','Amilase penanda pankreas.']
},
otot_penyebab:{
  t:'Otot',
  q:'Berikut ini yang BUKAN penyebab peningkatan enzim otot adalah:',
  o:['Trauma dan injeksi intramuskular','Aktivitas fisik berat / kejang','Hipotiroidisme yang terkontrol baik','Rhabdomyolysis akibat miopati'],
  a:2,
  e:'Trauma, injeksi IM, aktivitas berat/kejang, dan miopati merusak miosit sehingga CK/AST naik. **Hipotiroidisme terkontrol** tidak menyebabkan kerusakan otot akut.',
  w:['Trauma/injeksi IM memang merusak otot.','Aktivitas berat/kejang menaikkan CK.','Benar sebagai pengecualian.','Rhabdomyolysis jelas menaikkan enzim otot.']
},
ldh_otot:{
  t:'Otot',
  q:'Pernyataan yang tepat tentang LDH pada evaluasi otot adalah:',
  o:['Sangat spesifik untuk otot skelet','Meningkat pada kerusakan otot tetapi juga pada hemolisis dan organ lain','Hanya terdapat di otot jantung','Selalu menurun pada miopati'],
  a:1,
  e:'LDH terdapat di banyak jaringan (otot, hati, eritrosit), sehingga **tidak spesifik**; peningkatannya harus dibaca bersama CK dan AST.',
  w:['LDH tidak spesifik otot.','Benar — LDH meningkat pada banyak kondisi.','LDH ada di banyak organ, bukan hanya jantung.','LDH justru meningkat pada miopati.']
},
ctni:{
  t:'Otot',
  q:'Penanda biokimia yang paling spesifik untuk cedera miokardium adalah:',
  o:['CK total','Troponin I (cTnI)','AST','LDH'],
  a:1,
  e:'**Troponin I** (cTnI) spesifik untuk kardiomiosit; CK total, AST, dan LDH juga meningkat pada cedera otot skelet sehingga kurang spesifik.',
  w:['CK total juga berasal dari otot skelet.','Benar — cTnI spesifik miokardium.','AST tidak spesifik jantung.','LDH tidak spesifik jantung.']
},
myoglobin_clearance:{
  t:'Otot',
  q:'Myoglobin yang dilepas dari otot yang rusak akan difiltrasi ginjal dan dapat menyebabkan:',
  o:['Glikosuria','Proteinuria ringan karena beban filtrasi','Pigmenuria dan nekrosis tubulus','Bilirubinuria'],
  a:2,
  e:'Myoglobin adalah pigmen kecil yang lolos filtrasi; dalam tubulus ia **mengendapkan pigmen** dan merusak sel tubulus → pigmenuria + AKI.',
  w:['Glikosuria bukan akibat myoglobin.','Bukan proteinuria ringan yang menjadi masalah utama.','Benar — pigmenuria dan nekrosis tubulus.','Bilirubinuria berasal dari bilirubin, bukan myoglobin.']
},

/* ---------------- PANKREAS ---------------- */
pankreas_endokrin:{
  t:'Pankreas',
  q:'Pernyataan yang benar tentang Fungsi Endokrin Pankreas adalah:',
  o:['Dilakukan oleh Sel Acini','Produk sekresi ditransport melalui pembuluh darah','Produksi enzim pencernaan untuk pencernaan kimiawi makanan','Produk sekresi ditransport melalui ductus'],
  a:1,
  e:'Fungsi endokrin dilakukan **pulau Langerhans** dan hormonnya (insulin, glukagon) masuk langsung ke **pembuluh darah**. Sel asini dan duktus termasuk fungsi eksokrin.',
  w:['Sel asini = eksokrin.','Benar — hormon endokrin masuk aliran darah.','Enzim pencernaan = eksokrin.','Duktus = jalur eksokrin.']
},
lipase_indikator:{
  t:'Pankreas',
  q:'Indikator kerusakan sel pankreas adalah:',
  o:['Hiperkalsemia','Peningkatan serum lipase','Penurunan serum kolesterol','Hipoglikemia'],
  a:1,
  e:'Kerusakan sel asinar melepaskan **lipase** ke darah, sehingga lipase serum meningkat dan menjadi penanda pankreatitis. Hipokalsemia (bukan hiperkalsemia) dapat terjadi pada pankreatitis berat.',
  w:['Pankreatitis justru dapat menurunkan kalsium.','Benar — lipase menandakan kerusakan pankreas.','Kolesterol tidak menurun khas.','Hipoglikemia bukan penanda utama.']
},
dm_stadium2:{
  t:'Pankreas',
  q:'Pada kasus Diabetes Mellitus stadium 2, indikator pemeriksaan yang dapat diamati adalah:',
  o:['Hiperglikosuria di atas renal threshold dan tanpa disertai ketonuria','Hiperglikemia di atas renal threshold dan disertai glikosuria','Hiperglikosuria di bawah renal threshold dan disertai glikosuria','Hiperglikemia di bawah renal threshold dan tanpa disertai glikosuria'],
  a:1,
  e:'DM stadium 2 ditandai **hiperglikemia melebihi ambang ginjal** sehingga glukosa lolos ke urin (**glikosuria**). Ketonuria menunjukkan ketoasidosis, bukan stadium ini.',
  w:['Ketonuria bukan penanda stadium 2.','Benar — glukosa darah di atas ambang + glikosuria.','Di bawah ambang tidak menyebabkan glikosuria.','Di bawah ambang tidak sesuai DM.']
},
glukosa_kecuali:{
  t:'Pankreas',
  q:'Faktor-faktor yang menyebabkan peningkatan konsentrasi glukosa darah adalah, kecuali:',
  o:['Naiknya hormon glukagon','Digesti dan absorbsi intestinal','Stres','Naiknya hormon insulin'],
  a:3,
  e:'Glukagon, asupan makanan, dan stres (kortisol/adrenalin) **menaikkan** glukosa. **Insulin menurunkan** glukosa dengan memasukkan glukosa ke sel.',
  w:['Glukagon menaikkan glikogenolisis.','Absorpsi usus menaikkan glukosa darah.','Stres menaikkan glukosa.','Benar sebagai pengecualian — insulin menurunkan glukosa.']
},
epi_mekanisme:{
  t:'Pankreas',
  q:'Anjing German Shepherd dengan diare kronis berlemak, berat badan turun, nafsu makan meningkat, folat tinggi, kobalamin rendah, dan TLI sangat rendah. Mekanisme fisiologis paling sesuai adalah:',
  o:['Penurunan sekresi insulin menyebabkan glukosa tidak dapat masuk jaringan perifer','Kerusakan sel acinar menyebabkan penurunan sekresi enzim proteolitik, lipolitik, dan amilolitik','Penurunan sekresi glukagon menyebabkan gangguan mobilisasi energi','Overgrowth bakteri usus besar menghambat absorpsi lemak'],
  a:1,
  e:'EPI adalah **kerusakan sel asinar** yang menurunkan enzim pencernaan (protease, lipase, amilase) → maldigesti lemak/protein, steatorea, dan penurunan berat badan meski nafsu makan naik.',
  w:['Itu mekanisme diabetes, bukan EPI.','Benar — destruksi asinar menurunkan enzim pencernaan.','Glukagon bukan masalah utama EPI.','SIBO bisa menyertai, tetapi bukan mekanisme utama EPI.']
},
pankreatitis_fibrosis:{
  t:'Pankreas',
  q:'Anjing Miniature Schnauzer dengan pankreatitis berulang, hiperlipidemia, peningkatan ALP, muntah episodik, dan mulai intoleransi glukosa. Patofisiologi paling mungkin akibat pankreatitis kronis adalah:',
  o:['Fibrosis pankreas merusak sel beta menyebabkan berkurangnya sekresi insulin','Aktivasi berlebihan sel delta menyebabkan peningkatan somatostatin','Overaktivasi sel acinar meningkatkan sekresi enzim amilase','Gangguan transport GLUT-4 di otot menyebabkan peningkatan sekresi insulin'],
  a:0,
  e:'Pankreatitis kronis menyebabkan **fibrosis dan destruksi sel beta** → sekresi insulin menurun → intoleransi glukosa/DM sekunder.',
  w:['Benar — fibrosis merusak sel beta.','Sel delta/somatostatin bukan mekanisme utama.','Amilase bukan penyebab intoleransi glukosa.','GLUT-4 di otot bukan akibat pankreatitis kronis.']
},
tripsinogen:{
  t:'Pankreas',
  q:'Aktivasi prematur tripsinogen di dalam pankreas akan menyebabkan:',
  o:['Penurunan sekresi bikarbonat oleh sel duktus','Hambatan penyerapan lemak di usus','Autodigesti jaringan pankreas dan inflamasi','Peningkatan produksi glukagon'],
  a:2,
  e:'Tripsinogen yang aktif terlalu dini (menjadi tripsin) mencerna jaringan pankreas sendiri → **autodigesti** dan memicu kaskade inflamasi pankreatitis.',
  w:['Bikarbonat bukan akibat utama aktivasi tripsin.','Malabsorpsi lemak terjadi pada EPI, bukan akut.','Benar — autodigesti pankreas.','Glukagon tidak meningkat karena tripsin.']
},
epi_kobalamin:{
  t:'Pankreas',
  q:'Pada Exocrine Pancreatic Insufficiency (EPI), defisiensi kobalamin umum terjadi. Apa penyebab paling fisiologis?',
  o:['Bakteri usus besar menghambat absorpsi B12','Fungsi hati terganggu sehingga B12 tidak diaktifkan','Produksi faktor intrinsik dari lambung sangat rendah','Pankreas gagal mensekresikan protease yang melepaskan B12 dari ikatan protein'],
  a:3,
  e:'B12 terikat protein makanan; **protease pankreas** diperlukan untuk melepaskannya agar bisa berikatan dengan faktor intrinsik. Pada EPI protease kurang, sehingga B12 tidak terabsorpsi. (Pada anjing/kucing faktor intrinsik juga berasal dari pankreas.)',
  w:['Bakteri bukan penyebab utama defisiensi B12 pada EPI.','Hati tidak mengaktifkan B12.','Faktor intrinsik hewan ini berasal dari pankreas, bukan lambung.','Benar — defisiensi protease mengganggu pelepasan B12.']
},
kucing_pankreatitis:{
  t:'Pankreas',
  q:'Kucing dengan pankreatitis kronis mengalami hiperglikemia intermiten. Mekanisme mana yang paling mungkin?',
  o:['Kerusakan sel beta menyebabkan menurunnya sekresi insulin','Kerusakan sel delta menyebabkan penurunan somatostatin','Peningkatan sekresi VIP menyebabkan resistensi insulin','Overaktivasi sel acinar menyebabkan peningkatan glukoneogenesis'],
  a:0,
  e:'Inflamasi kronis pankreas merusak **sel beta** secara progresif → insulin tidak cukup → hiperglikemia intermiten.',
  w:['Benar — kerusakan sel beta menurunkan insulin.','Somatostatin bukan mekanisme utama.','VIP bukan penyebab resistensi insulin di sini.','Glukoneogenesis bukan akibat overaktivasi asinar.']
},
epi_folat:{
  t:'Pankreas',
  q:'Pada anjing dengan EPI, folat serum sering meningkat. Penyebab yang paling mungkin adalah:',
  o:['Kerusakan hati menurunkan ekskresi folat','Bacterial overgrowth (SIBO) meningkatkan sintesis folat di usus','Peningkatan absorpsi folat akibat defisiensi protease','Hemolisis melepaskan folat dari eritrosit'],
  a:1,
  e:'Pada EPI sering terjadi **SIBO**; bakteri usus menyintesis folat sehingga kadar folat serum meningkat, sedangkan kobalamin menurun karena dipakai bakteri.',
  w:['Hati bukan penyebab utama.','Benar — SIBO meningkatkan folat.','Defisiensi protease tidak meningkatkan absorpsi folat.','Hemolisis bukan mekanisme khas.']
},
tli:{
  t:'Pankreas',
  q:'Pemeriksaan TLI (trypsin-like immunoreactivity) sangat rendah paling mendukung diagnosis:',
  o:['Pankreatitis akut','Exocrine pancreatic insufficiency (EPI)','Diabetes mellitus','Hepatitis kronis'],
  a:1,
  e:'TLI mengukur tripsinogen yang disekresikan pankreas. Kadar **sangat rendah** menandakan massa asinar berkurang → **EPI**; pankreatitis akut justru menaikkan TLI.',
  w:['Pankreatitis akut menaikkan TLI/PLI.','Benar — TLI rendah = EPI.','DM tidak didiagnosis dengan TLI.','Hepatitis bukan indikasi TLI.']
},
dka:{
  t:'Pankreas',
  q:'Kucing diabetes dengan anoreksia, muntah, dehidrasi, pH 7,15, HCO3 rendah, dan urin positif keton. Kondisi ini adalah:',
  o:['Ketoasidosis diabetik','Hipoglikemia','Alkalosis metabolik','Diabetes insipidus'],
  a:0,
  e:'Kekurangan insulin → lipolisis berlebihan → badan keton (asam) menumpuk → **asidosis metabolik dengan ketonuria** = ketoasidosis diabetik (DKA).',
  w:['Benar — keton + asidosis = DKA.','Hipoglikemia tidak menyebabkan ketonuria.','pH rendah menunjukkan asidosis.','Diabetes insipidus tidak menghasilkan keton.']
},
fruktosamin:{
  t:'Pankreas',
  q:'Parameter yang paling baik untuk menilai kontrol glikemik jangka menengah (2–3 minggu terakhir) adalah:',
  o:['Glukosa darah puasa','Fruktosamin','HbA1c','Insulin'],
  a:1,
  e:'**Fruktosamin** mencerminkan rata-rata glukosa 2–3 minggu terakhir, lebih stabil daripada glukosa sewaktu yang mudah dipengaruhi stres.',
  w:['Glukosa puasa hanya gambaran sesaat.','Benar — fruktosamin = kontrol 2–3 minggu.','HbA1c lebih lama dan jarang dipakai rutin pada hewan.','Insulin tidak menilai kontrol glikemik.']
},
insulinoma:{
  t:'Pankreas',
  q:'Anjing dengan kelemahan, kejang, glukosa darah rendah, dan insulin tetap tinggi paling mungkin mengalami:',
  o:['Diabetes mellitus','Insulinoma','Hipoadrenokortisisme','EPI'],
  a:1,
  e:'Hipoglikemia disertai **insulin yang tidak sesuai (tinggi/normal)** menunjukkan sekresi insulin otonom → insulinoma.',
  w:['DM ditandai hiperglikemia.','Benar — insulinoma mensekresi insulin berlebih.','Hipoadrenokortisisme bisa hipoglikemia tetapi insulin rendah.','EPI tidak menyebabkan hipoglikemia berat.']
},
amilase_ginjal:{
  t:'Pankreas',
  q:'Peningkatan amilase serum TIDAK selalu berarti pankreatitis karena amilase juga dapat meningkat pada:',
  o:['Gagal ginjal','Diabetes insipidus','Hipertiroidisme','Anemia hemolitik'],
  a:0,
  e:'Amilase diekskresikan ginjal; pada **gagal ginjal** ekskresinya menurun sehingga kadarnya naik. Karena itu amilase kurang spesifik dibanding lipase.',
  w:['Benar — penurunan ekskresi ginjal menaikkan amilase.','Diabetes insipidus tidak menaikkan amilase.','Hipertiroidisme bukan penyebab.','Anemia hemolitik bukan penyebab.']
},
enzim_pankreas:{
  t:'Pankreas',
  q:'Enzim yang paling spesifik untuk pankreatitis pada anjing dan kucing adalah:',
  o:['Amilase','Lipase (dan PLI)','ALP','AST'],
  a:1,
  e:'**Lipase** lebih spesifik daripada amilase karena amilase juga berasal dari usus dan diekskresikan ginjal. PLI (pancreatic lipase immunoreactivity) paling spesifik.',
  w:['Amilase kurang spesifik (usus/ginjal).','Benar — lipase/PLI paling spesifik.','ALP bisa meningkat pada banyak kondisi.','AST bukan penanda pankreas.']
}
});
