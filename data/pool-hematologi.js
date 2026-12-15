/* ============================================================
   POOL SOAL — ERITROSIT, TRANSFUSI, LEUKOSIT, IMUNOLOGI
   Sumber: UAS 2018–2025 + UTS/UAS 2024
   ============================================================ */
window.IMUP = window.IMUP || {};
IMUP.pool = IMUP.pool || {};
Object.assign(IMUP.pool, {

/* ---------------- ERITROSIT / HEMATOLOGI UMUM ---------------- */
mcv_faktor:{
  t:'Eritrosit',
  q:'Faktor-faktor yang diperlukan untuk menghitung nilai mean corpuscular volume (MCV) adalah:',
  o:['Jumlah total eritrosit dan nilai hematokrit dan faktor perkalian 100','Kadar hemoglobin dan jumlah total eritrosit dan faktor perkalian 100','Nilai hematokrit dan kadar hemoglobin dan faktor perkalian 10','Nilai hematokrit dan kadar hemoglobin dan faktor perkalian 100','Nilai hematokrit dan jumlah total eritrosit dan faktor perkalian 10'],
  a:4,
  e:'MCV = (hematokrit ÷ jumlah eritrosit) × 10, satuannya fL. Jadi yang dibutuhkan hanya **Hct dan jumlah eritrosit dengan faktor 10**.',
  w:['Faktor 100 salah dan Hb tidak dipakai.','Itu rumus MCH, bukan MCV.','Hb tidak dipakai untuk MCV.','Itu rumus MCHC.','Benar — Hct/RBC × 10.']
},
mchc_faktor:{
  t:'Eritrosit',
  q:'Faktor-faktor yang diperlukan untuk menghitung nilai mean corpuscular hemoglobin concentration (MCHC) adalah:',
  o:['Nilai hematokrit dan kadar hemoglobin dan faktor perkalian 10','Kadar hemoglobin dan jumlah total eritrosit dan faktor perkalian 100','Jumlah total eritrosit dan nilai hematokrit dan faktor perkalian 10','Kadar hemoglobin dan nilai hematokrit dan faktor perkalian 10','Nilai hematokrit dan kadar hemoglobin dan faktor perkalian 100'],
  a:4,
  e:'MCHC = (Hb ÷ Hct) × 100, satuannya g/dL. MCHC menggambarkan **konsentrasi** hemoglobin di dalam eritrosit, bukan jumlah per sel.',
  w:['Faktor 10 salah untuk MCHC.','Itu rumus MCH (Hb/RBC × 100).','Itu rumus MCV (Hct/RBC × 10).','Faktor 10 salah untuk MCHC.','Benar — Hb/Hct × 100.']
},
esr:{
  t:'Eritrosit',
  q:'Keadaan patologis mempengaruhi kecepatan pengendapan darah (LED/ESR). Pernyataan paling tepat untuk faktor-faktor yang berpengaruh pada ESR adalah:',
  o:['Semua jawaban benar','Peningkatan kadar kolesterol mempercepat ESR','Peningkatan kadar albumin memperlambat ESR','Perubahan bentuk eritrosit menjadi irregular memperlambat ESR','Peningkatan acute phase protein mempercepat ESR'],
  a:0,
  e:'ESR dipercepat oleh **protein fase akut (fibrinogen), kolesterol, dan anemia**, serta diperlambat oleh albumin tinggi dan bentuk eritrosit irregular (sferosit). Karena semua opsi benar, jawabannya "semua jawaban benar".',
  w:['Benar — seluruh pernyataan sesuai.','Kolesterol memang mempercepat ESR.','Albumin memperlambat ESR.','Bentuk irregular memperlambat ESR.','APP/fibrinogen mempercepat ESR.']
},
giemsa:{
  t:'Eritrosit',
  q:'Pewarnaan yang umum digunakan dan mudah dikerjakan untuk mewarnai preparat apus darah guna pemeriksaan diferensial leukosit adalah:',
  o:['Safranin','Giemsa','Rees Ecker','Turk','HE (Hematoksilin Eosin)'],
  a:1,
  e:'**Giemsa** (atau Wright) mewarnai inti biru-ungu dan sitoplasma merah muda sehingga morfologi leukosit mudah dibedakan. Turk dan Rees Ecker dipakai untuk menghitung leukosit, bukan diferensial.',
  w:['Safranin bukan pewarna apus darah rutin.','Benar — Giemsa untuk diferensial leukosit.','Rees Ecker untuk menghitung leukosit.','Turk untuk menghitung leukosit.','HE untuk sediaan jaringan.','']
},
eritrosit_abnormal_kecuali:{
  t:'Eritrosit',
  q:'Salah satu jenis abnormalitas eritrosit ini bisa dijumpai di dalam darah, kecuali:',
  o:['Akantosit','Spherosit','Ekinosit','Monosit','Eliptosit'],
  a:3,
  e:'Akantosit, spherosit, ekinosit, dan eliptosit adalah **kelainan bentuk eritrosit (poikilosit)**. Monosit adalah leukosit, bukan abnormalitas eritrosit.',
  w:['Akantosit = eritrosit berduri.','Spherosit = eritrosit bulat tanpa bikonkav.','Ekinosit = eritrosit bergerigi.','Benar sebagai pengecualian — monosit adalah leukosit.','Eliptosit = eritrosit lonjong.']
},
serum_cara:{
  t:'Eritrosit',
  q:'Cara mendapatkan serum darah:',
  o:['Darah dikoleksi dan ditampung tanpa antikoagulan lalu disentrifus','Darah menggunakan antikoagulan disentrifus lalu didiamkan posisi miring','Darah diambil lalu disimpan dalam suhu nol derajat Celcius','Darah dikoleksi khusus dari vena jugularis lalu disentrifus','Darah diambil lalu ditampung dalam vacutainer bertutup ungu lalu disentrifus'],
  a:0,
  e:'Serum = plasma **tanpa fibrinogen**. Darah dibiarkan membeku tanpa antikoagulan, lalu disentrifus; cairan bening di atasnya adalah serum.',
  w:['Benar — tanpa antikoagulan, biarkan membeku, sentrifus.','Antikoagulan menghasilkan plasma, bukan serum.','Pembekuan tidak menghasilkan serum.','Asal vena tidak menentukan serum.','Tutup ungu = EDTA → plasma.']
},
edta_kecuali:{
  t:'Eritrosit',
  q:'Salah satu sifat EDTA sebagai antikoagulan tertulis di bawah ini, kecuali:',
  o:['Mempengaruhi basophilic stippling eritrosit','Pada eritrosit menyebabkan krenasi','Tidak menyebabkan perubahan morfologi trombosit','Tidak menimbulkan efek samping signifikan pada pemeriksaan hematologi rutin','Kemungkinan perubahan degeneratif pada neutrofil'],
  a:2,
  e:'EDTA mengikat kalsium. Efek sampingnya: **krenasi eritrosit, memengaruhi basophilic stippling, degenerasi neutrofil, dan agregasi trombosit**. Jadi pernyataan bahwa EDTA tidak mengubah morfologi trombosit adalah yang salah.',
  w:['EDTA memang memengaruhi basophilic stippling.','EDTA menyebabkan krenasi.','Benar sebagai pengecualian — EDTA dapat menyebabkan agregasi trombosit.','Efeknya minimal untuk hematologi rutin.','EDTA dapat menyebabkan perubahan degeneratif neutrofil.']
},
heparin_sifat:{
  t:'Eritrosit',
  q:'Berikut adalah sifat-sifat heparin sebagai antikoagulan:',
  o:['Dosis 1 mg/mL darah','Tidak mempunyai efek samping','Bagus untuk pengecekan waktu penjendalan darah','Bekerja mencegah pembentukan trombin atau tromboplastin','Mempengaruhi morfologi sel darah'],
  a:3,
  e:'Heparin bekerja dengan **menghambat pembentukan trombin/tromboplastin** (memperkuat antitrombin III). Heparin tidak ideal untuk morfologi karena memberi warna kebiruan pada apusan.',
  w:['Dosis heparin ±0,1 mg/mL, bukan 1 mg/mL.','Heparin tetap punya efek samping.','Heparin justru mengganggu uji pembekuan.','Benar — heparin menghambat trombin/tromboplastin.','Heparin memang memengaruhi morfologi (warna biru).']
},
b12_folat:{
  t:'Eritrosit',
  q:'Kekurangan vitamin B12 dan folic acid dapat menyebabkan anemia. Tipe anemia yang terjadi biasanya adalah:',
  o:['Makrositik hipokromik','Mikrositik normokromik','Normositik normokromik','Mikrositik hipokromik','Makrositik normokromik'],
  a:4,
  e:'Defisiensi B12/folat mengganggu sintesis DNA → pematangan inti tertunda tetapi sitoplasma terus berkembang → eritrosit **makrositik normokromik**.',
  w:['Hipokromik khas defisiensi besi.','Mikrositik bukan gambaran defisiensi B12.','Normositik normokromik bukan khas.','Mikrositik hipokromik = defisiensi besi.','Benar — makrositik normokromik.']
},
anemia_awal:{
  t:'Eritrosit',
  q:'Kesimpulan awal anemia dapat ditetapkan dari hasil pemeriksaan:',
  o:['Nilai pack cell volume dan jumlah trombosit','Kadar PCV dan fibrinogen','Kadar hemoglobin dan nilai hematokrit','Jumlah leukosit dan eritrosit','Jumlah total eritrosit dan trombosit'],
  a:2,
  e:'Anemia = penurunan **hemoglobin dan/atau hematokrit (PCV)** di bawah nilai rujukan. Trombosit dan leukosit tidak dipakai menegakkan anemia.',
  w:['Trombosit tidak menentukan anemia.','Fibrinogen bukan parameter anemia.','Benar — Hb dan Hct adalah dasar diagnosis anemia.','Leukosit tidak menentukan anemia.','Trombosit tidak menentukan anemia.']
},
pk_kecuali:{
  t:'Eritrosit',
  q:'Anjing jenis berikut ini lebih sering mengalami defisiensi piruvat kinase, kecuali:',
  o:['Dalmatian','Basenji','Beagle','Beagle cross'],
  a:0,
  e:'Defisiensi piruvat kinase (PK) herediter klasik pada **Basenji, Beagle, dan Beagle cross**. Dalmatian lebih dikaitkan dengan defisiensi enzim lain/urikolit, bukan PK.',
  w:['Benar sebagai pengecualian — Dalmatian bukan ras khas PK.','Basenji ras klasik PK deficiency.','Beagle ras klasik PK deficiency.','Beagle cross juga berisiko.']
},
anemia_neoplasia:{
  t:'Eritrosit',
  q:'Pada kasus neoplasia, biasanya akan ditemukan anemia tipe:',
  o:['Makrositik Hipokromik','Mikrositik Normokromik','Normositik Normokromik','Makrositik Normokromik','Mikrositik Hipokromik'],
  a:2,
  e:'Anemia pada neoplasia umumnya **anemia penyakit kronis**: normositik normokromik dan non-regeneratif karena inflamasi mengganggu penggunaan besi.',
  w:['Makrositik hipokromik tidak khas.','Mikrositik normokromik tidak khas.','Benar — normositik normokromik (anemia penyakit kronis).','Makrositik normokromik khas defisiensi B12.','Mikrositik hipokromik khas defisiensi besi.']
},
mac_hypo_regen:{
  t:'Eritrosit',
  q:'Anemia makrositik hipokromik dengan retikulositosis tinggi pada anjing paling tepat mencerminkan:',
  o:['Anemia regeneratif akibat pelepasan retikulosit besar','Anemia non-regeneratif awal','Anemia defisiensi besi','Anemia aplastik'],
  a:0,
  e:'Retikulosit lebih besar dan kurang hemoglobin sehingga **makrositik hipokromik**. Retikulositosis tinggi menandakan sumsum tulang merespons → anemia regeneratif.',
  w:['Benar — retikulosit besar = makrositik hipokromik regeneratif.','Non-regeneratif tidak disertai retikulositosis.','Defisiensi besi memberi mikrositik hipokromik.','Aplastik justru non-regeneratif.']
},
mchc_artefak:{
  t:'Eritrosit',
  q:'Jika MCHC tampak meningkat pada anjing anemia, interpretasi yang paling benar adalah:',
  o:['Retikulositosis ekstrem','Hemolisis intravaskular masif','Eritrosit hiperkromik sejati','Artefak pengukuran hemoglobin'],
  a:3,
  e:'MCHC sangat jarang benar-benar tinggi; nilai tinggi biasanya **artefak** akibat lipemia, hemolisis in vitro, Heinz bodies, atau kesalahan Hb. Eritrosit tidak bisa "terlalu penuh" hemoglobin.',
  w:['Retikulositosis menurunkan MCHC.','Hemolisis in vivo tidak menaikkan MCHC sejati.','Hiperkromik sejati praktis tidak ada.','Benar — MCHC tinggi hampir selalu artefak.']
},
kuda_nonregen:{
  t:'Eritrosit',
  q:'Kuda dengan anemia tetap normositik normokromik tanpa makrosit pada apusan darah paling mungkin mengalami:',
  o:['Hemoragik eksternal','Hemolisis akut','Anemia regeneratif','Penurunan produksi eritrosit di sumsum'],
  a:3,
  e:'Kuda tidak melepaskan retikulosit ke darah perifer secara bermakna, sehingga respons regeneratif tidak tampak sebagai makrositosis. Gambaran **normositik normokromik persisten** mengarah pada penurunan produksi.',
  w:['Hemoragi akut bisa normositik, tetapi bukan kesimpulan utama tanpa retikulosit.','Hemolisis akut biasanya disertai tanda regenerasi lain.','Anemia regeneratif sulit dinilai dari morfologi pada kuda.','Benar — produksi eritrosit menurun.']
},
hemolisis_24jam:{
  t:'Eritrosit',
  q:'Tahap anemia hemolitik akut dalam 24 jam pertama biasanya tampak sebagai:',
  o:['Makrositik hipokromik','Regeneratif kuat','Mikrositik normokromik','Non-regeneratif sementara'],
  a:3,
  e:'Pada 24 jam pertama, sumsum tulang belum sempat melepas retikulosit, sehingga anemia hemolitik akut tampak **non-regeneratif sementara**; regenerasi baru terlihat setelah 3–5 hari.',
  w:['Makrositik hipokromik muncul setelah retikulositosis.','Regenerasi kuat belum terjadi dalam 24 jam.','Mikrositik bukan gambaran akut.','Benar — non-regeneratif sementara.']
},
baso_stippling:{
  t:'Eritrosit',
  q:'Basophilic stippling pada eritrosit ruminansia terutama merupakan tanda:',
  o:['Kerusakan membran eritrosit','Aglomerasi hemoglobin','Defisiensi besi','Regenerasi eritrosit yang kuat'],
  a:3,
  e:'Basophilic stippling adalah sisa ribosom; pada ruminansia sering menyertai **regenerasi eritrosit kuat** (juga keracunan timbal).',
  w:['Bukan penanda utama kerusakan membran.','Bukan aglomerasi hemoglobin.','Defisiensi besi lebih ke mikrositosis.','Benar — tanda regenerasi pada ruminansia.']
},
mikrositik_besi:{
  t:'Eritrosit',
  q:'Anemia mikrositik hipokromik paling khas terjadi akibat:',
  o:['Splenic sequestration','Defisiensi besi','Pelepasan retikulosit','Anemia fisiologis hewan muda'],
  a:1,
  e:'Kekurangan besi menghambat sintesis hemoglobin → eritrosit **kecil (mikrositik) dan pucat (hipokromik)**.',
  w:['Sequestrasi limpa tidak menyebabkan mikrositosis.','Benar — defisiensi besi = mikrositik hipokromik.','Retikulosit justru makrositik.','Anemia fisiologis muda biasanya normositik.']
},
nrbc:{
  t:'Eritrosit',
  q:'Pelepasan nRBC tanpa peningkatan retikulosit pada anjing anemia paling menunjukkan:',
  o:['Gangguan pematangan eritroid','Hemoragik eksternal','Anemia fisiologis juvenil','Regenerasi aktif'],
  a:0,
  e:'nRBC (eritrosit berinti) tanpa retikulositosis menunjukkan **diseritropoiesis/gangguan pematangan** di sumsum tulang, bukan regenerasi.',
  w:['Benar — nRBC tanpa retikulosit = gangguan pematangan.','Hemoragi akan disertai retikulositosis.','Anemia juvenil bukan gambaran ini.','Regenerasi aktif disertai retikulositosis.']
},
polikromasia:{
  t:'Eritrosit',
  q:'Polikromatofilia pada apusan darah merupakan indikasi langsung dari:',
  o:['Sferosit','Eritrosit hiperkromik','Eritrosit tua','Retikulosit berwarna kebiruan'],
  a:3,
  e:'Polikromasia adalah eritrosit muda yang masih mengandung RNA dan **berwarna kebiruan**; ini setara dengan retikulosit pada pewarnaan rutin.',
  w:['Sferosit bulat padat, bukan polikromasia.','Hiperkromik bukan polikromasia.','Eritrosit tua tidak kebiruan.','Benar — retikulosit tampak kebiruan.']
},
normo_persisten:{
  t:'Eritrosit',
  q:'Anemia normositik normokromik yang persisten tanpa retikulositosis pada anjing mengarah pada:',
  o:['Hemolisis ekstravaskular aktif','Regenerasi awal','Defisiensi besi','Gangguan produksi eritrosit'],
  a:3,
  e:'Tanpa retikulositosis, sumsum tulang tidak merespons → **gangguan produksi** (hipoplasia/aplastik, penyakit kronis, ginjal).',
  w:['Hemolisis aktif akan regeneratif.','Regenerasi awal disertai retikulosit.','Defisiensi besi memberi mikrositik hipokromik.','Benar — produksi eritrosit terganggu.']
},
makro_tanpa_polikrom:{
  t:'Eritrosit',
  q:'Pada kasus anemia berat, ditemukannya makrosit tanpa polikromasia paling mungkin menandakan:',
  o:['Regenerasi yang sangat kuat','Hemoragik akut','Penyimpanan eritroid di limpa','Diseritropoiesis / kelainan pematangan eritroid'],
  a:3,
  e:'Makrosit yang **tidak** diikuti polikromasia bukan retikulosit; ini menandakan **diseritropoiesis** (pematangan abnormal) seperti pada defisiensi B12/folat atau mielodisplasia.',
  w:['Regenerasi kuat disertai polikromasia.','Hemoragi akut tidak langsung makrositik.','Sequestrasi limpa tidak menyebabkan makrositosis.','Benar — makrosit tanpa polikromasia = diseritropoiesis.']
},
kortison_transfusi:{
  t:'Transfusi',
  q:'Tujuan pemberian cortisone saat akan dilakukan transfusi darah pada anjing, paling tepat adalah untuk:',
  o:['Mencegah dampak reaksi anafilaksis','Menghilangkan rasa sakit','Mencegah terjadinya koagulasi darah saat transfusi','Meningkatkan imunitas pasien','Meningkatkan nafsu makan setelah transfusi'],
  a:0,
  e:'Kortikosteroid diberikan premedikasi untuk **menekan reaksi imun/alergi (anafilaksis, urtikaria)** terhadap transfusi, bukan untuk analgesia atau antikoagulasi.',
  w:['Benar — mencegah reaksi anafilaksis/alergi.','Kortison bukan analgesik.','Antikoagulan ada di kantong darah.','Kortison justru imunosupresif.','Nafsu makan bukan tujuan utama.']
},

/* ---------------- TRANSFUSI ---------------- */
donor_kecuali:{
  t:'Transfusi',
  q:'Syarat anjing untuk bisa menjadi donor transfusi darah adalah, kecuali:',
  o:['Memiliki hemogram yang normal','Bebas dari parasit Babesia canis','Memiliki riwayat vaksinasi yang lengkap','Sudah diobati untuk pencegahan heartworm','Anjing harus berkelamin jantan'],
  a:4,
  e:'Donor harus sehat, hemogram normal, bebas Babesia, tervaksinasi, dan bebas heartworm. **Jenis kelamin bukan syarat**; anjing betina maupun jantan bisa menjadi donor.',
  w:['Hemogram normal syarat wajib.','Bebas Babesia mencegah penularan.','Vaksinasi lengkap syarat wajib.','Pencegahan heartworm syarat wajib.','Benar sebagai pengecualian — bukan syarat.','']
},
kantong_cpda:{
  t:'Transfusi',
  q:'Prinsip koleksi darah untuk transfusi adalah darah hewan dikoleksi menggunakan kantung darah yang mengandung:',
  o:['Litium sitrat','Citrate phosphate dextrose (CPD/CPDA)','Ethylenediaminetetraacetic acid (EDTA)','Ammonium dan kalium oksalat','Natrium fluorida'],
  a:1,
  e:'Kantong darah memakai **CPD/CPDA**: sitrat mencegah pembekuan, fosfat dan dekstrosa menjaga energi eritrosit sehingga darah bisa disimpan.',
  w:['Litium sitrat bukan antikoagulan kantong darah.','Benar — CPDA adalah preservatif darah.','EDTA hanya untuk sampel hematologi.','Oksalat bersifat toksik untuk transfusi.','Natrium fluorida untuk glukosa, bukan darah.']
},
cryoprecipitate:{
  t:'Transfusi',
  q:'Anjing dengan transfusi komponen darah cryoprecipitate biasanya digunakan untuk mengobati indikasi:',
  o:['Hemofilia A','Acute hemolysis','Autoimune hemolytic anemia','Hemofilia B','Babesiosis'],
  a:0,
  e:'Cryoprecipitate kaya **faktor VIII, fibrinogen, dan vWF**, sehingga diindikasikan untuk hemofilia A (defisiensi faktor VIII) dan defisiensi fibrinogen.',
  w:['Benar — hemofilia A (faktor VIII).','Hemolisis akut tidak diobati cryoprecipitate.','AIHA tidak diobati komponen ini.','Hemofilia B butuh faktor IX.','Babesiosis butuh antiprotozoa.']
},
dea4:{
  t:'Transfusi',
  q:'Golongan darah anjing yang merupakan resipien umum adalah:',
  o:['DEA 1.2','DEA 4','Dal','DEA 3','DEA 1.1'],
  a:1,
  e:'**DEA 4** dianggap resipien universal karena hampir semua anjing memiliki antigen ini; donor universal adalah DEA 1.1 negatif.',
  w:['DEA 1.2 bisa memicu reaksi.','Benar — DEA 4 resipien universal.','Dal adalah antigen kucing.','DEA 3 kurang relevan sebagai resipien universal.','DEA 1.1 adalah antigen donor utama.']
},
persian_b:{
  t:'Transfusi',
  q:'Golongan darah yang umum pada kucing persian adalah:',
  o:['A','AB','Kai-1','Mik','B'],
  a:4,
  e:'Kucing Persian dan beberapa ras murni lain memiliki prevalensi **golongan B** lebih tinggi; kucing domestik didominasi golongan A.',
  w:['A lebih umum pada kucing domestik.','AB sangat jarang.','Kai-1 antigen kucing lain.','Mik antigen kucing lain.','Benar — Persian sering golongan B.']
},
domestik_a:{
  t:'Transfusi',
  q:'Sedangkan golongan darah pada kucing domestik yang umum adalah:',
  o:['B','Kai-1','AB','Mik','A'],
  a:4,
  e:'Sebagian besar kucing domestik (sekitar 70–90%) bergolongan **A**. Golongan B lebih sering pada ras tertentu seperti Persian.',
  w:['B lebih umum pada ras tertentu.','Kai-1 bukan golongan dominan.','AB sangat jarang.','Mik bukan golongan dominan.','Benar — domestik umumnya golongan A.']
},
transfusi_imun:{
  t:'Transfusi',
  q:'Komplikasi akibat dari transfusi darah yang bersifat immune mediated adalah:',
  o:['Hemolysis','Hyperammonemia','Sepsis','Citrate toxicity','Febrile reaction'],
  a:0,
  e:'Reaksi **hemolitik** terjadi karena antibodi resipien menyerang eritrosit donor → immune-mediated. Hiperamonemia, sepsis, dan toksisitas sitrat bukan imunologis.',
  w:['Benar — hemolisis diperantarai antibodi.','Hiperamonemia akibat penyimpanan darah.','Sepsis akibat kontaminasi bakteri.','Toksisitas sitrat bersifat metabolik.','Febrile reaction juga imun, tetapi hemolisis adalah jawaban klasik.']
},
transfusi_nonimun:{
  t:'Transfusi',
  q:'Komplikasi akibat dari transfusi darah yang bersifat non-immune mediated adalah:',
  o:['Circulatory overload','Urticarial reaction','Noncardiogenic pulmonary edema','Febrile reaction','Hemolytic transfusion'],
  a:0,
  e:'**Circulatory overload** (kelebihan volume) adalah komplikasi mekanis/non-imun. Urtikaria, febris, edema paru non-kardiogenik, dan hemolisis merupakan reaksi imun.',
  w:['Benar — overload volume bukan imun.','Urtikaria adalah reaksi alergi/imun.','TRALI bersifat imun.','Febrile reaction bersifat imun.','Hemolisis bersifat imun.']
},
whole_blood_10kg:{
  t:'Transfusi',
  q:'Anjing dengan berat badan 10 kg dengan indikasi anemia berat dapat diberikan terapi whole blood sebanyak:',
  o:['80–90 mL','90–100 mL','200–250 mL','120–200 mL','100–120 mL'],
  a:3,
  e:'Dosis whole blood 12–20 mL/kg. Untuk 10 kg → **120–200 mL**; dosis 10–20 mL/kg adalah rentang baku.',
  w:['Terlalu rendah untuk 10 kg.','Terlalu rendah.','Terlalu tinggi.','Benar — 12–20 mL/kg × 10 kg.','Hanya mencakup dosis minimal.']
},
prbc_5kg:{
  t:'Transfusi',
  q:'Anjing dengan berat badan 5 kg dengan indikasi anemia berat dapat diberikan terapi komponen darah packed red blood cells (pRBC) dengan dosis:',
  o:['20–30 mL','90–100 mL','10–20 mL','30–50 mL','70–80 mL'],
  a:3,
  e:'pRBC diberikan 10 mL/kg, sehingga untuk 5 kg ≈ **30–50 mL**. pRBC lebih pekat sehingga volumenya lebih kecil dari whole blood.',
  w:['Terlalu rendah.','Terlalu tinggi.','Terlalu rendah.','Benar — 10 mL/kg × 5 kg.','Terlalu tinggi.']
},

/* ---------------- LEUKOSIT ---------------- */
sapi_leukogram:{
  t:'Leukosit',
  q:'Data hematologi sapi: leukosit 15.500/mm³ (normal 4.000–12.000), neutrofil segmen 7.750 (600–4.000), band 155 (0–120), eosinofil 155, basofil 0, limfosit 6.200, monosit 1.240 (25–840). Kesimpulan:',
  o:['Leukopenia, basopenia, monositosis','Leukositosis, neutropenia left shift, basopenia','Leukositosis, neutropenia left shift, monositosis','Leukositosis, neutrofilia left shift, monositosis','Leukositosis, neutrofilia, monositosis'],
  a:3,
  e:'Leukosit 15.500 → **leukositosis**; neutrofil segmen 7.750 → **neutrofilia**; band 155 (>120) → **left shift**; monosit 1.240 → **monositosis**.',
  w:['Leukosit justru tinggi.','Neutrofil segmen tinggi, bukan netropenia.','Neutrofil tinggi, bukan netropenia.','Benar — leukositosis + neutrofilia left shift + monositosis.','Kurang lengkap karena left shift ada.']
},
limfosit_turunan_kecuali:{
  t:'Leukosit',
  q:'Semua jenis sel di sini termasuk limfosit dan/atau turunan limfosit yang kita kenal, kecuali:',
  o:['Thymocyte','Immunocyte','B-cell','Natural killer cell','Monocyte'],
  a:4,
  e:'Timosit, imunosit, sel B, dan sel NK berasal dari garis limfoid. **Monosit** berasal dari garis mieloid dan menjadi makrofag.',
  w:['Timosit adalah limfosit T muda.','Imunosit adalah sebutan sel limfoid.','Sel B adalah limfosit.','Sel NK termasuk limfoid.','Benar sebagai pengecualian — monosit mieloid.']
},
limfosit_t_kecuali:{
  t:'Leukosit',
  q:'Dinamika limfosit T dalam darah perifer terkait erat dengan fungsinya. Pernyataan di bawah ini benar, kecuali:',
  o:['Berdiferensiasi menjadi sel plasma dan memori','Sistem pengawas kekebalan tubuh','Mengontrol perkembangan limfosit B','Berjalan di sepanjang sistem sirkulasi dan sistem limfatik','Dibuat dan disediakan di organ limfoid primer dan sekunder'],
  a:0,
  e:'Limfosit T berdiferensiasi menjadi **sel T efektor dan memori**, bukan sel plasma. Sel plasma berasal dari diferensiasi limfosit B.',
  w:['Benar sebagai pengecualian — sel plasma berasal dari sel B.','Sel T berperan sebagai pengawas imun.','Sel T helper mengontrol sel B.','Sel T bersirkulasi dan masuk limfoid.','Sel T diproduksi di timus dan organ limfoid.']
},
eosinofilia_kecuali:{
  t:'Leukosit',
  q:'Beberapa faktor kejadian di bawah ini menyebabkan gambaran hematologi eosinofilia, kecuali:',
  o:['Kasus gangguan eosinofilogenik karena terapi kortikosteroid dalam waktu lama','Kasus hospes yang sensitif terhadap infeksi parasit','Kasus keradangan otot sekitar mulut (eosinophilic myositis)','Kasus leukemia granulositik','Kasus intoksikasi kronis tembaga-sulfat'],
  a:0,
  e:'Kortikosteroid menyebabkan **eosinopenia**, bukan eosinofilia. Parasit, eosinophilic myositis, leukemia granulositik, dan intoksikasi tembaga dapat menaikkan eosinofil.',
  w:['Benar sebagai pengecualian — kortikosteroid menurunkan eosinofil.','Parasit memicu eosinofilia.','Eosinophilic myositis menaikkan eosinofil.','Leukemia granulositik dapat eosinofilia.','Intoksikasi tembaga dapat eosinofilia.']
},
neutrofilia_bakteri:{
  t:'Leukosit',
  q:'Kasus infeksi bakteri biasanya disertai neutrofilia pada periode tertentu. Hal ini dapat terjadi karena:',
  o:['Neutrofil pada awalnya terpengaruh oleh produk kimiawi yang dihasilkan bakteri','Bakteri merangsang leukopoiesis sehingga kecepatan produksi neutrofil di hepar meningkat','Neutrofil harus banyak diproduksi agar antibodi meningkat','Neutrofil menghasilkan bakterisidal properties yang terstimulasi adanya ikatan antigen antibodi','Respon pembentukan leukosit yang lain didepres oleh saraf pusat'],
  a:0,
  e:'Produk kimiawi bakteri (kemotaksin, endotoksin, sitokin) mengaktifkan dan **memobilisasi neutrofil** dari sumsum/margin, sehingga terjadi neutrofilia.',
  w:['Benar — produk bakteri memicu mobilisasi neutrofil.','Produksi neutrofil terjadi di sumsum tulang, bukan hepar.','Antibodi dibuat sel plasma, bukan neutrofil.','Bakterisidal bukan mekanisme neutrofilia.','Leukopoiesis tidak didepres saraf pusat.']
},
monositosis_kecuali:{
  t:'Leukosit',
  q:'Monositosis biasanya berhubungan dengan situasi sebagai berikut, kecuali:',
  o:['Apabila disertai neutropenia artinya ada hipoplasia granulopoietik','Bila pasien sehat maka pada 72 jam setelah pemberian kortikosteroid eksogen, respon monosit menuju normal','Kondisi patologis terutama dibutuhkan untuk fagositosis makromolekul, debris dan partikulat','Keadaan stress karena dijumpai juga neutrofilia left shift, eosinopenia dan limfopenia','Segala sesuatu jika itu berkaitan dengan imunitas seluler'],
  a:1,
  e:'Kortikosteroid justru **menyebabkan monositosis** yang dapat bertahan lebih dari 72 jam; pernyataan bahwa monosit kembali normal dalam 72 jam adalah yang salah.',
  w:['Monositosis + neutropenia dapat menandakan hipoplasia granulopoietik.','Benar sebagai pengecualian — kortikosteroid mempertahankan monositosis.','Monosit memfagosit debris dan partikulat.','Stres disertai neutrofilia, eosinopenia, limfopenia.','Monosit berperan pada imunitas seluler.']
},
b_plasma:{
  t:'Imunologi',
  q:'Limfosit B akan berdiferensiasi menjadi sel efektor utama yaitu:',
  o:['Makrofag','Sel NK','Sel plasma','Neutrofil'],
  a:2,
  e:'Limfosit B yang teraktivasi antigen berdiferensiasi menjadi **sel plasma** yang memproduksi antibodi (dan sebagian menjadi sel B memori).',
  w:['Makrofag berasal dari monosit.','Sel NK bukan turunan sel B.','Benar — sel plasma adalah efektor humoral.','Neutrofil adalah granulosit.']
},
apc_mhc:{
  t:'Imunologi',
  q:'Molekul yang digunakan antigen presenting cell (APC) untuk menampilkan antigen kepada sel T adalah:',
  o:['Fc reseptor','CD4','CD8','MHC'],
  a:3,
  e:'APC menampilkan peptida antigen pada **MHC** (MHC I/II). Sel T mengenali kompleks antigen–MHC melalui reseptor TCR.',
  w:['Fc reseptor mengikat antibodi.','CD4 adalah reseptor sel T helper.','CD8 adalah reseptor sel T sitotoksik.','Benar — MHC mempresentasikan antigen.']
},
il1_pirogen:{
  t:'Imunologi',
  q:'Sitokin utama yang berperan sebagai pirogen endogen adalah:',
  o:['IL-10','IL-1','TNF-β','IL-4'],
  a:1,
  e:'**IL-1** (juga IL-6 dan TNF-α) adalah pirogen endogen yang bekerja pada hipotalamus menaikkan set point suhu → demam.',
  w:['IL-10 bersifat anti-inflamasi.','Benar — IL-1 adalah pirogen endogen.','TNF-β bukan pirogen utama.','IL-4 mengarahkan respons Th2.']
},
nk_sel:{
  t:'Imunologi',
  q:'Sel yang berperan dalam kekebalan bawaan dan membunuh sel terinfeksi virus tanpa paparan sebelumnya adalah:',
  o:['Neutrofil','Basofil','Sel plasma','Sel NK'],
  a:3,
  e:'**Sel NK** termasuk imunitas bawaan; membunuh sel terinfeksi virus/tumor tanpa perlu paparan antigen sebelumnya (tidak memerlukan MHC).',
  w:['Neutrofil terutama fagosit bakteri.','Basofil berperan pada alergi.','Sel plasma membuat antibodi.','Benar — sel NK membunuh tanpa sensitisasi.']
},
ifn_gamma:{
  t:'Imunologi',
  q:'Sitokin yang berfungsi mengaktivasi makrofag secara kuat melalui respons Th1 adalah:',
  o:['TGF-β','IL-5','IFN-γ','IL-2'],
  a:2,
  e:'**IFN-γ** dari sel Th1 dan NK mengaktifkan makrofag (M1) secara kuat, meningkatkan fagositosis dan pembunuhan intraseluler.',
  w:['TGF-β bersifat imunosupresif.','IL-5 mengaktifkan eosinofil.','Benar — IFN-γ activator makrofag utama.','IL-2 memicu proliferasi sel T.']
},
dendritik:{
  t:'Imunologi',
  q:'Sel dendritik berbeda dari makrofag karena:',
  o:['Tidak menghasilkan sitokin','Tidak bermigrasi ke jaringan limfoid','Tidak dapat memproses antigen','Merupakan APC paling potent untuk mengaktifkan limfosit T'],
  a:3,
  e:'Sel dendritik adalah **APC paling poten**: menangkap antigen di jaringan, bermigrasi ke kelenjar limfe, dan mengaktifkan sel T naif.',
  w:['Sel dendritik menghasilkan sitokin.','Sel dendritik justru bermigrasi ke limfoid.','Sel dendritik memproses antigen.','Benar — APC paling potent.']
},
epiteloid:{
  t:'Imunologi',
  q:'Pada pembentukan granuloma, sel epiteloid terbentuk dari:',
  o:['Makrofag yang mengalami aktivasi kronis','Sel dendritik yang mengalami maturasi','Neutrofil yang mengalami degenerasi','Sel mast yang berfusi'],
  a:0,
  e:'Sel epiteloid adalah **makrofag teraktivasi kronis** yang berubah bentuk menyerupai epitel dan menyatu membentuk giant cell pada granuloma.',
  w:['Benar — epiteloid berasal dari makrofag.','Dendritik tidak menjadi epiteloid.','Neutrofil degenerasi menjadi pus.','Sel mast tidak berfusi menjadi epiteloid.']
},
m2_makrofag:{
  t:'Imunologi',
  q:'Makrofag M2 berperan penting dalam:',
  o:['Inflamasi akut','Eliminasi patogen melalui NO','Induksi demam','Penyembuhan jaringan dan fibrosis'],
  a:3,
  e:'Makrofag **M2** bersifat anti-inflamasi dan mendukung penyembuhan jaringan, angiogenesis, serta fibrosis. M1 bersifat proinflamasi.',
  w:['Inflamasi akut lebih ke M1.','NO diproduksi M1.','Demam dipicu sitokin proinflamasi.','Benar — M2 mendukung penyembuhan/fibrosis.']
},
granuloma_kasus:{
  t:'Imunologi',
  q:'Kucing 4 tahun demam tidak jelas, radiologi menunjukkan lesi granuloma di paru, dan monositosis. Interpretasi yang tepat adalah:',
  o:['Keracunan obat','Reaksi alergi akut','Infeksi kronis dengan pembentukan granuloma','Infeksi virus akut'],
  a:2,
  e:'Granuloma + monositosis menunjukkan **inflamasi kronis** dengan aktivasi makrofag, seperti pada infeksi intraseluler (mis. Mycobacteria, FIP).',
  w:['Keracunan obat tidak khas granuloma.','Alergi akut bukan granuloma.','Benar — infeksi kronis granulomatosa.','Infeksi virus akut tidak membentuk granuloma.']
},
sitokin_sistemik:{
  t:'Imunologi',
  q:'Anjing dengan infeksi bakteri sistemik menunjukkan peningkatan IL-1, IL-6, dan TNF-α. Temuan ini mengindikasikan:',
  o:['Penurunan respons makrofag','Gangguan produksi antibodi','Respon anti-inflamasi awal','Aktivasi sitokin proinflamasi sistemik'],
  a:3,
  e:'IL-1, IL-6, dan TNF-α adalah **sitokin proinflamasi** yang meningkat pada sepsis/SIRS, menyebabkan demam dan respons fase akut.',
  w:['Justru terjadi aktivasi makrofag.','Bukan gangguan antibodi.','Sitokin tersebut proinflamasi, bukan anti.','Benar — aktivasi sitokin proinflamasi sistemik.']
},
monosit_kecuali:{
  t:'Leukosit',
  q:'Komponen yang disintesis monosit untuk mendukung fungsi ragawi, kecuali:',
  o:['Lysozyme','Transferrin','Endogenous pyrogen','Interferon','Immunoglobulin'],
  a:4,
  e:'Monosit/makrofag menghasilkan lisozim, transferin, pirogen endogen, dan interferon. **Imunoglobulin** disintesis sel plasma, bukan monosit.',
  w:['Lisozim dihasilkan monosit.','Transferin disintesis monosit/hepatosit.','Pirogen endogen dari monosit.','Interferon dihasilkan monosit.','Benar sebagai pengecualian — imunoglobulin dari sel plasma.']
},
kortikosteroid_kecuali:{
  t:'Leukosit',
  q:'Kortikosteroid (eksogen/endogen) memacu perubahan jumlah leukosit berikut, kecuali:',
  o:['Eosinofilia','Eosinopenia','Monositosis','Limfopenia','Neutropenia'],
  a:0,
  e:'Kortikosteroid menyebabkan **eosinopenia, limfopenia, monositosis, dan neutrofilia** (bukan neutropenia). Eosinofilia bukan efek kortikosteroid.',
  w:['Benar sebagai pengecualian — kortikosteroid menurunkan eosinofil.','Eosinopenia khas steroid.','Monositosis khas steroid.','Limfopenia khas steroid.','Neutropenia bukan efek steroid (biasanya neutrofilia).']
},
neutrofilia_fisiologis_salah:{
  t:'Leukosit',
  q:'Pernyataan yang salah berkaitan dengan neutrofilia fisiologik adalah:',
  o:['Terjadi mobilisasi sel dari marginal pool (MNP) menuju circulating pool (CNP)','Jika penyebab dihilangkan, jumlahnya kembali normal','Respon pseudoneutrofilia terjadi hanya pada hewan sehat','Penurunan neutrofil muncul akibat takut, exercise, kegelisahan, penanganan kasar, takikardia, hipertensi, parturisi','Setelah pelepasan epinefrin endogen, kenaikan neutrofil berlangsung 20–30 menit'],
  a:2,
  e:'Pseudoneutrofilia (pergeseran dari marginal pool) bisa terjadi pada **hewan sehat maupun sakit**, misalnya stres atau eksitasi. Pernyataan "hanya pada hewan sehat" salah.',
  w:['Mobilisasi MNP→CNP benar.','Neutrofilia fisiologis bersifat sementara.','Benar sebagai pernyataan salah — pseudoneutrofilia tidak hanya pada hewan sehat.','Stres/olahraga dapat mengubah hitung neutrofil.','Efek epinefrin singkat 20–30 menit.']
},
leukopenia_virus_kecuali:{
  t:'Leukosit',
  q:'Leukopenia sering mengikuti infeksi virus. Pernyataan di bawah ini semua benar, kecuali:',
  o:['Apabila tidak diikuti leukositosis maka biasanya menandakan perkembangan baik','Menunjukkan kesembuhan/prognosa baik apabila jumlah leukosit dan diferensial normal','Leukopenia menunjukkan kebutuhan leukosit di jaringan lebih banyak daripada yang mampu diproduksi sumsum tulang','Leukopenia adalah profil leukosit biasa pada jam-jam awal pertama kasus','Menandakan efek kortikosteroid karena stress'],
  a:0,
  e:'Leukopenia yang **tidak** diikuti leukositosis justru menandakan prognosis buruk (sumsum tidak mampu merespons). Frasa "perkembangan baik" adalah yang salah.',
  w:['Benar sebagai pernyataan salah — seharusnya prognosis buruk.','Leukosit normal kembali menandakan kesembuhan.','Leukopenia = kebutuhan jaringan melebihi produksi.','Leukopenia memang sering pada awal infeksi virus.','Stres dapat menurunkan leukosit.']
},
eosinofil_kecuali:{
  t:'Leukosit',
  q:'Di bawah ini adalah gambaran eosinofil, kecuali:',
  o:['Memiliki kemampuan fagositik dan bakterisidal menyerupai neutrofil','Berperan mencerna semua sel dan makromolekul yang sudah mati','Memiliki parasitidal properties','Leukosit bergranula sitoplasmik berwarna oranye hingga pink','Fungsi utama dalam reaksi anafilaksis dan alergi'],
  a:1,
  e:'Eosinofil memiliki granula oranye-pink, bersifat parasitidal, dan berperan pada alergi/anafilaksis. **Mencerna semua sel mati dan makromolekul adalah fungsi makrofag**, bukan eosinofil.',
  w:['Eosinofil memang fagositik.','Benar sebagai pengecualian — itu fungsi makrofag.','Eosinofil bersifat parasitidal.','Granula eosinofil oranye-pink.','Eosinofil berperan pada alergi.']
},
limfokin_lisis:{
  t:'Leukosit',
  q:'Limfokin dibebaskan setelah stimulasi antigenik. Limfokin yang menyebabkan lisis sel target adalah limfokin yang berperan menimbulkan efek:',
  o:['Mitogenik','Penghambatan','Proliferasi','Stimulasi','Peradangan'],
  a:1,
  e:'Limfokin yang melisis sel target bersifat **inhibitorik/sitotoksik** (mis. limfotoxin). Efek mitogenik dan stimulasi justru memicu proliferasi.',
  w:['Mitogenik memicu pembelahan sel.','Benar — efek inhibisi/sitotoksik melisis target.','Proliferasi bukan lisis.','Stimulasi bukan lisis.','Peradangan bukan efek lisis langsung.']
}
});
