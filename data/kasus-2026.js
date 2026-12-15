/* ============================================================
   TAMBAHAN 50 SOAL KASUS — UAS 2026
   21 soal diadaptasi dari contoh kasus materi:
   - Diare akut (asam-basa)
   - Nyeri + hiperventilasi (asam-basa)
   - Sepsis + tachypnea (asam-basa campuran)
   - Ikterus + feses warna lumpur (hepatobiliari)
   - Anak anjing PU/PD + mikrositosis (PSS)
   - Kucing anoreksia + ikterus (hepatic lipidosis)
   ============================================================ */
window.IMUP = window.IMUP || {};
IMUP.pool = IMUP.pool || {};
Object.assign(IMUP.pool, {

/* ---------------- KASUS MATERI: DIARE AKUT (3) ---------------- */
ks01:{
  t:'Asam-Basa', pred:true, materi:true,
  q:'Anjing 3 tahun diare berair melimpah 2 hari, lemas, dan dehidrasi. pH 7,24; PaCO2 28 mmHg; HCO3 12 mmol/L. Gangguan asam-basa primernya adalah:',
  o:['Asidosis metabolik','Alkalosis metabolik','Asidosis respiratorik','Alkalosis respiratorik'],
  a:0,
  e:'pH rendah dengan HCO3 rendah menunjukkan **asidosis metabolik**. PaCO2 rendah bukan penyebab, melainkan kompensasi respiratorik.',
  w:['Benar — HCO3 rendah menjelaskan asidemia.','Alkalosis metabolik akan HCO3 tinggi.','PaCO2 rendah justru menurunkan asam, bukan penyebab asidosis.','pH rendah menunjukkan asidosis.']
},
ks02:{
  t:'Asam-Basa', pred:true, materi:true,
  q:'Pada anjing dengan diare berair tersebut, mekanisme utama asidosis metabolik adalah:',
  o:['Kehilangan bikarbonat melalui feses','Retensi CO2 karena hipoventilasi','Kehilangan HCl lambung','Peningkatan produksi bikarbonat ginjal'],
  a:0,
  e:'Diare membuang sekret usus yang kaya **bikarbonat**, sehingga HCO3 serum turun dan timbul asidosis metabolik normal anion gap.',
  w:['Benar — bikarbonat hilang lewat feses.','PaCO2 justru turun karena hiperventilasi kompensasi.','Kehilangan HCl menyebabkan alkalosis metabolik.','Ginjal tidak meningkatkan bikarbonat pada diare.']
},
ks03:{
  t:'Asam-Basa', pred:true, materi:true,
  q:'PaCO2 28 mmHg pada kasus diare ini menunjukkan:',
  o:['Kompensasi respiratorik melalui hiperventilasi','Asidosis respiratorik primer','Alkalosis respiratorik primer','Kegagalan ginjal mengompensasi'],
  a:0,
  e:'PaCO2 turun karena hiperventilasi mengompensasi asidosis metabolik. Nilainya juga sesuai rumus Winter: 1,5 × 12 + 8 ± 2 = 24–28 mmHg.',
  w:['Benar — kompensasi respiratorik.','Asidosis respiratorik akan PaCO2 tinggi.','Alkalosis respiratorik primer akan pH tinggi.','Ginjal mengompensasi metabolik, bukan menurunkan PaCO2.']
},

/* ---------------- KASUS MATERI: HIPERVENTILASI (3) ---------------- */
ks04:{
  t:'Asam-Basa', pred:true, materi:true,
  q:'Anjing setelah trauma tampak cemas, nyeri, dan bernapas cepat serta dalam. pH 7,51; PaCO2 26 mmHg; HCO3 20 mmol/L. Gangguan primernya adalah:',
  o:['Alkalosis respiratorik','Alkalosis metabolik','Asidosis respiratorik','Asidosis metabolik'],
  a:0,
  e:'pH tinggi dengan PaCO2 rendah menunjukkan **alkalosis respiratorik** akibat hiperventilasi; HCO3 sedikit turun sebagai kompensasi awal.',
  w:['Benar — PaCO2 rendah menjelaskan alkalemia.','HCO3 tidak tinggi.','PaCO2 rendah, bukan tinggi.','pH tinggi menunjukkan alkalosis.']
},
ks05:{
  t:'Asam-Basa', pred:true, materi:true,
  q:'Hiperventilasi pada anjing ini menyebabkan alkalemia karena:',
  o:['CO2 dibuang berlebih sehingga asam karbonat menurun','Bikarbonat dibuang berlebih oleh paru','H+ ditahan secara aktif oleh paru','Laktat menurun drastis'],
  a:0,
  e:'Paru membuang CO2 berlebih → H2CO3 dan H+ turun → pH naik. Ginjal baru mengompensasi lebih lambat dengan menurunkan HCO3.',
  w:['Benar — CO2 turun menurunkan asam karbonat.','Paru tidak membuang bikarbonat.','Paru tidak menahan H+ secara aktif.','Penurunan laktat bukan mekanisme utama.']
},
ks06:{
  t:'Asam-Basa', pred:true, materi:true,
  q:'Kompensasi ginjal yang diharapkan pada alkalosis respiratorik adalah:',
  o:['Ekskresi HCO3 meningkat dan sekresi H+ menurun','Retensi HCO3 dan ekskresi H+ meningkat','Peningkatan produksi CO2 oleh ginjal','Penurunan ventilasi sebagai kompensasi'],
  a:0,
  e:'Ginjal mengompensasi alkalosis dengan **mengurangi reabsorpsi HCO3** dan menurunkan sekresi H+, sehingga HCO3 serum turun mendekati normal.',
  w:['Benar — bikarbonat diekskresikan.','Retensi HCO3 memperberat alkalosis.','Ginjal tidak menghasilkan CO2 dalam jumlah berarti.','Penurunan ventilasi adalah kompensasi respiratorik, bukan ginjal.']
},

/* ---------------- KASUS MATERI: SEPSIS CAMPURAN (3) ---------------- */
ks07:{
  t:'Asam-Basa', pred:true, materi:true,
  q:'Anjing demam dengan dugaan sepsis, perfusi buruk, napas cepat, dan laktat tinggi. pH 7,40; PaCO2 22 mmHg; HCO3 13 mmol/L. Apakah gas darahnya normal?',
  o:['Tidak — HCO3 dan PaCO2 sama-sama sangat rendah menunjukkan gangguan campuran','Ya — pH 7,40 berarti asam-basa normal','Tidak — ini asidosis respiratorik murni','Ya — kompensasi sempurna selalu menghasilkan pH normal'],
  a:0,
  e:'pH normal bisa menyamarkan dua gangguan berlawanan. **HCO3 13** menunjukkan asidosis metabolik, sedangkan **PaCO2 22** menunjukkan alkalosis respiratorik.',
  w:['Benar — dua gangguan saling menutupi.','pH normal tidak menyingkirkan gangguan campuran.','PaCO2 rendah, bukan tinggi.','Kompensasi jarang benar-benar sempurna; nilai HCO3 tetap sangat abnormal.']
},
ks08:{
  t:'Asam-Basa', pred:true, materi:true,
  q:'Gangguan campuran yang paling mungkin pada anjing sepsis tersebut adalah:',
  o:['Asidosis metabolik laktat + alkalosis respiratorik','Asidosis metabolik + asidosis respiratorik','Alkalosis metabolik + asidosis respiratorik','Asidosis respiratorik murni'],
  a:0,
  e:'Laktat tinggi dan HCO3 rendah = **asidosis metabolik**; napas cepat menurunkan PaCO2 = **alkalosis respiratorik**. Keduanya menyeimbangkan pH.',
  w:['Benar — pola campuran yang khas sepsis.','PaCO2 rendah, bukan tinggi.','HCO3 rendah, bukan tinggi.','HCO3 sangat rendah menunjukkan komponen metabolik.']
},
ks09:{
  t:'Asam-Basa', pred:true, materi:true,
  q:'Pada sepsis dengan laktat tinggi, anion gap biasanya:',
  o:['Meningkat karena laktat menambah anion tak terukur','Menurun karena klorida meningkat','Normal karena laktat bukan anion','Tidak dapat dihitung pada sepsis'],
  a:0,
  e:'Asam laktat menambah anion yang tidak diukur dalam rumus AG, sehingga **anion gap meningkat** (asidosis metabolik high-AG).',
  w:['Benar — laktat menaikkan anion gap.','Klorida tidak menjelaskan peningkatan laktat.','Laktat adalah anion.','AG tetap bisa dihitung dari Na, Cl, dan HCO3.']
},

/* ---------------- KASUS MATERI: IKTERUS + FESES LUMPUR (4) ---------------- */
ks10:{
  t:'Hati', pred:true, materi:true,
  q:'Anjing betina 14 tahun muntah dan anoreksia 2 hari, sklera dan kulit sangat ikterik, feses pucat seperti lumpur, hematologi normal. Ikterus paling mungkin berasal dari:',
  o:['Hepatobiliari/posthepatik, bukan prehepatik','Hemolisis prehepatik','Anemia hemolitik imunomediated','Defisiensi besi'],
  a:0,
  e:'Hematologi normal membuat hemolisis berat tidak mungkin. Feses pucat seperti lumpur menunjukkan **berkurangnya pigmen empedu** ke usus → masalah hepatobiliari/posthepatik.',
  w:['Benar — pola ikterus hepatobiliari/posthepatik.','Hemolisis biasanya anemia dan bilirubin indirect dominan.','AIHA akan anemia dan sferosit.','Defisiensi besi tidak menyebabkan ikterus berat.']
},
ks11:{
  t:'Hati', pred:true, materi:true,
  q:'Kombinasi hiperbilirubinemia, hiperkolesterolemia, dan ALP tinggi pada anjing ini paling menunjukkan:',
  o:['Kolestasis','Hemolisis','Rabdomiolisis','Diabetes mellitus'],
  a:0,
  e:'Bilirubin dan kolesterol yang tak dapat diekskresikan menumpuk saat aliran empedu terganggu; **ALP tinggi** mendukung kolestasis.',
  w:['Benar — pola kolestatik.','Hemolisis tidak khas menaikkan kolesterol dan ALP.','Rabdomiolisis menaikkan CK, bukan bilirubin.','DM tidak menyebabkan ikterus kolestatik.']
},
ks12:{
  t:'Hati', pred:true, materi:true,
  q:'Peningkatan berat ALT dan GLDH pada kasus ini menunjukkan:',
  o:['Kerusakan hepatoseluler','Obstruksi bilier murni tanpa kerusakan sel','Kerusakan otot rangka','Penyakit ginjal primer'],
  a:0,
  e:'ALT berada di sitoplasma hepatosit dan GLDH di mitokondria hepatosit; peningkatan berat keduanya menandakan **kerusakan hepatoseluler**.',
  w:['Benar — pola hepatoseluler.','Obstruksi murni lebih menonjolkan ALP/GGT.','ALT bukan enzim otot utama; CK yang menilai otot.','GLDH bukan penanda ginjal.']
},
ks13:{
  t:'Hati', pred:true, materi:true,
  q:'Pemeriksaan lanjutan paling tepat untuk menentukan penyebab pada anjing dengan ikterus dan feses lumpur ini adalah:',
  o:['Laparotomi dan biopsi hati, pankreas, serta usus; pertimbangkan leptospirosis','Cukup USG abdomen tanpa biopsi','Tes kulit dan kerokan kulit','Transfusi darah segera tanpa evaluasi'],
  a:0,
  e:'Untuk membedakan obstruksi ekstrahepatik, hepatitis, dan pankreatitis diperlukan **biopsi/laparotomi**; leptospirosis juga harus disingkirkan sebagai penyebab hepatitis.',
  w:['Benar — biopsi/laparotomi plus cek leptospirosis.','USG membantu lokasi, tetapi tidak selalu memberi diagnosis pasti.','Kelainan kulit bukan penyebab ikterus.','Transfusi tidak menangani penyebab ikterus.']
},

/* ---------------- KASUS MATERI: PSS ANAK ANJING (4) ---------------- */
ks14:{
  t:'Hati', pred:true, materi:true,
  q:'Anak anjing Miniature Schnauzer-cross 3 bulan, anoreksia intermiten, lemas, poliuria-polidipsia berat. USG 1,003–1,025; protein plasma, urea, kolesterol, dan albumin rendah; asam empedu tinggi; kristal biurat. Diagnosis paling mungkin:',
  o:['Portosystemic shunt (PSS)','Diabetes mellitus','Displasia ginjal','Anemia defisiensi besi'],
  a:0,
  e:'Anak anjing dengan PU/PD, **asam empedu tinggi**, urea/albumin/kolesterol rendah, dan kristal biurat sangat khas untuk **PSS**.',
  w:['Benar — PSS.','DM memberi hiperglikemia persisten dan glukosuria.','Displasia ginjal lebih menonjolkan azotemia dan USG rendah tanpa asam empedu tinggi.','Defisiensi besi tidak menjelaskan asam empedu tinggi.']
},
ks15:{
  t:'Ginjal', pred:true, materi:true,
  q:'Mengapa USG urine anak anjing dengan PSS ini bisa turun sampai 1,003?',
  o:['Efek washout gradien medula karena urea rendah','Kelebihan ADH','Osmotic diuresis karena glukosa tinggi','Polidipsia primer tanpa kelainan hati'],
  a:0,
  e:'Urea rendah menurunkan gradien osmotik medula ginjal, sehingga kemampuan memekatkan urine berkurang (**washout effect**).',
  w:['Benar — gradien medula turun karena urea rendah.','ADH berlebih justru memekatkan urine.','Glukosa tidak selalu tinggi; pada kasus ini hiperglikemia ringan akibat stres.','Polidipsia primer tidak menjelaskan asam empedu tinggi.']
},
ks16:{
  t:'Eritrosit', pred:true, materi:true,
  q:'Anak anjing tersebut menunjukkan mikrositosis ringan dan hipokromasia tanpa anemia. Interpretasi paling tepat:',
  o:['Belum tentu defisiensi besi; perlu evaluasi besi dan dapat terkait penyakit hati/PSS','Pasti defisiensi besi akibat perdarahan kronis','Pasti thalassemia','Merupakan artefak tanpa makna'],
  a:0,
  e:'Pada PSS, mikrositosis dapat muncul tanpa anemia jelas. **Defisiensi besi tetap harus disingkirkan** dengan kadar besi serum, tetapi gambaran ini tidak otomatis berarti perdarahan kronis.',
  w:['Benar — evaluasi besi, pertimbangkan PSS.','Belum ada bukti perdarahan kronis.','Thalassemia bukan diagnosis umum pada anjing.','Mikrositosis konsisten, bukan artefak.']
},
ks17:{
  t:'Hati', pred:true, materi:true,
  q:'Pemeriksaan paling kuat untuk mengonfirmasi gangguan fungsi hati pada anak anjing dengan kecurigaan PSS adalah:',
  o:['Asam empedu puasa dan postprandial','ALT tunggal','Bilirubin total','USG ginjal'],
  a:0,
  e:'**Asam empedu puasa + postprandial** paling sensitif mendeteksi gangguan aliran empedu/PSS; kenaikan setelah makan sangat sugestif.',
  w:['Benar — uji asam empedu berpasangan.','ALT bisa normal pada PSS.','Bilirubin sering normal pada PSS.','USG ginjal tidak menilai fungsi hati.']
},

/* ---------------- KASUS MATERI: HEPATIC LIPIDOSIS (4) ---------------- */
ks18:{
  t:'Hati', pred:true, materi:true,
  q:'Kucing domestik 8 tahun menolak makan 6 hari setelah ganti pakan, BCS 8/9, BB turun, lemas, muntah 2 kali, dan ikterus. Diagnosis paling mungkin:',
  o:['Hepatic lipidosis','Anemia hemolitik','Pankreatitis akut','Kolestasis ekstrahepatik'],
  a:0,
  e:'Kucing **obes yang anoreksia** lalu ikterik adalah pola klasik hepatic lipidosis; mobilisasi lemak berlebih menumpuk sebagai trigliserida di hepatosit.',
  w:['Benar — hepatic lipidosis.','HCT normal membuat hemolisis berat tidak mungkin.','Pankreatitis bisa menyertai, tetapi anoreksia 6 hari pada kucing obes lebih khas lipidosis.','Tidak ada bukti obstruksi ekstrahepatik.']
},
ks19:{
  t:'Hati', pred:true, materi:true,
  q:'Hasil kucing tersebut: ALT 210 U/L, ALP 420 U/L, GGT 2 U/L, bilirubin total 5,4 mg/dL, albumin 3,4 g/dL. Pola ini paling mendukung:',
  o:['Kolestasis intrahepatik akibat lipidosis','Obstruksi ekstrahepatik','Hemolisis','Rabdomiolisis'],
  a:0,
  e:'ALP sangat tinggi dengan **GGT normal** dan USG yang mendukung perubahan parenkim lebih sesuai **kolestasis intrahepatik**; bilirubin tinggi memperberat ikterus.',
  w:['Benar — kolestasis intrahepatik.','Obstruksi ekstrahepatik biasanya GGT ikut meningkat dan duktus melebar.','HCT normal dan bilirubin tidak dominan indirect.','CK tidak diperiksa dan tidak ada tanda otot.']
},
ks20:{
  t:'Eritrosit', pred:true, materi:true,
  q:'Mengapa HCT 36% penting pada kucing dengan ikterus ini?',
  o:['Membantu menyingkirkan hemolisis berat sebagai penyebab ikterus','Membuktikan adanya anemia berat','Menunjukkan dehidrasi berat','Menunjukkan kegagalan sumsum tulang'],
  a:0,
  e:'HCT 36% masih dalam rentang normal, sehingga **hemolisis berat** sebagai penyebab ikterus menjadi tidak mungkin; ikterus lebih diarahkan ke hepatobiliari.',
  w:['Benar — menyingkirkan hemolisis berat.','36% bukan anemia.','HCT normal tidak menunjukkan dehidrasi berat.','Tidak ada pansitopenia.']
},
ks21:{
  t:'Hati', pred:true, materi:true,
  q:'Mekanisme utama hepatic lipidosis pada kucing ini adalah:',
  o:['Anoreksia menyebabkan mobilisasi lemak berlebih dan trigliserida menumpuk di hepatosit','Infeksi virus merusak hepatosit secara langsung','Defisiensi besi menyebabkan penumpukan lemak','Batu empedu menyumbat duktus sistikus'],
  a:0,
  e:'Keseimbangan energi negatif meningkatkan mobilisasi lemak; hati kucing terbatas mengoksidasi atau mengekspor trigliserida, sehingga **lipid menumpuk** dan hepatosit membengkak.',
  w:['Benar — anoreksia → mobilisasi lemak → steatosis.','Tidak ada bukti infeksi virus sebagai penyebab utama.','Defisiensi besi tidak menyebabkan steatosis.','Tidak ada bukti obstruksi batu empedu.']
},

/* ---------------- KASUS BARU: ANEMIA (6) ---------------- */
ks22:{
  t:'Eritrosit', pred:true,
  q:'Anjing 2 tahun lemas dan pucat. PCV 18%, retikulosit 0,5%, MCV 60 fL (rendah), MCHC 31 g/dL (rendah), trombosit 600.000/µL, fecal occult blood positif. Pola anemia paling tepat:',
  o:['Mikrositik hipokromik non-regeneratif akibat perdarahan kronis','Makrositik regeneratif akibat hemolisis','Normositik non-regeneratif akibat CKD','Hemolitik oksidatif akibat Heinz body'],
  a:0,
  e:'Mikrositosis + hipokromasia + retikulosit rendah + trombositosis adalah pola klasik **defisiensi besi karena perdarahan kronis**; faecal occult blood positif mendukung sumber perdarahan saluran cerna.',
  w:['Benar — defisiensi besi akibat perdarahan kronis.','MCV rendah, bukan tinggi.','Normositik tidak sesuai dengan MCV 60.','Tidak ada Heinz body atau bukti hemolisis.']
},
ks23:{
  t:'Eritrosit', pred:true,
  q:'Kucing 4 tahun, PCV 15%, retikulosit 6%, banyak Heinz body, riwayat makan bawang. Mekanisme anemia paling tepat:',
  o:['Hemolisis oksidatif karena hemoglobin terdenaturasi','Defisiensi besi karena perdarahan kronis','Autoantibodi terhadap eritrosit','Defisiensi eritropoietin'],
  a:0,
  e:'Bawang mengandung oksidan yang mendenaturasi hemoglobin → **Heinz body** → eritrosit mudah lisis. Retikulositosis menunjukkan regenerasi.',
  w:['Benar — hemolisis oksidatif.','Defisiensi besi tidak membentuk Heinz body.','AIHA tidak khas Heinz body.','Defisiensi EPO memberi anemia non-regeneratif.']
},
ks24:{
  t:'Eritrosit', pred:true,
  q:'Anjing 6 tahun ikterik, PCV 20%, banyak sferosit, uji saline aglutinasi positif, bilirubin indirect dominan. Diagnosis paling mungkin:',
  o:['Anemia hemolitik imunomediated (AIHA)','Anemia defisiensi besi','Penyakit hati kolestatik','Anemia non-regeneratif akibat sumsum'],
  a:0,
  e:'Sferosit + autoaglutinasi + ikterus + bilirubin indirect dominan adalah trias **AIHA**; antibodi menyerang eritrosit sendiri.',
  w:['Benar — AIHA.','Defisiensi besi memberi mikrositik hipokromik.','Kolestasis memberi bilirubin direct dan bilirubinuria.','Tidak ada bukti sumsum tertekan; justru hemolisis.']
},
ks25:{
  t:'Eritrosit', pred:true,
  q:'Kucing 10 tahun, BB turun, PU/PD, PCV 24%, retikulosit rendah, MCV dan MCHC normal, BUN 70 mg/dL, kreatinin 3,5 mg/dL, USG 1,012. Penyebab anemia paling mungkin:',
  o:['Penurunan produksi eritropoietin akibat CKD','Defisiensi besi akibat perdarahan','Hemolisis imunomediated','Kehilangan darah akut'],
  a:0,
  e:'CKD mengurangi produksi **eritropoietin** sehingga sumsum kurang terstimulasi; hasilnya anemia non-regeneratif normositik normokromik.',
  w:['Benar — defisiensi EPO.','Tidak ada mikrositosis atau perdarahan.','Hemolisis akan retikulositosis dan ikterus.','Perdarahan akut tidak sesuai dengan retikulosit rendah dan azotemia kronis.']
},
ks26:{
  t:'Eritrosit', pred:true,
  q:'Kuda 5 tahun lemas. PCV 28%, retikulosit tidak ditemukan, MCV/MCHC normal, total protein normal. Interpretasi paling tepat:',
  o:['Anemia non-regeneratif; kuda normalnya tidak melepas retikulosit','Anemia regeneratif dengan kompensasi penuh','Hemokonsentrasi akibat dehidrasi','Polisitemia relatif'],
  a:0,
  e:'Kuda tidak melepaskan retikulosit ke darah perifer, sehingga anemia pada kuda **selalu tampak non-regeneratif**. Nilai PCV dan parameter lain dipakai menilai keparahan.',
  w:['Benar — kuda tidak menunjukkan retikulositosis.','Regenerasi tidak dapat dinilai dari retikulosit pada kuda.','PCV rendah, bukan tinggi.','PCV rendah menunjukkan anemia, bukan polisitemia.']
},
ks27:{
  t:'Eritrosit', pred:true,
  q:'Anjing 1 tahun 12 jam pasca tabrakan. PCV 42%, total protein 4,0 g/dL (rendah), retikulosit 0,5%, mukosa pucat. Interpretasi paling tepat:',
  o:['Perdarahan akut; PCV belum turun tetapi protein sudah turun','Anemia regeneratif sudah mencapai puncak','Hemokonsentrasi karena dehidrasi','Anemia non-regeneratif kronis'],
  a:0,
  e:'Pada perdarahan akut, eritrosit dan plasma hilang bersama. **PCV baru turun setelah cairan tubuh masuk kembali (24–48 jam)**, sedangkan protein sudah turun lebih awal. Retikulosit baru naik 3–5 hari.',
  w:['Benar — PCV belum mencerminkan kehilangan darah.','Retikulosit belum meningkat pada 12 jam.','PCV tinggi tidak disertai protein tinggi.','Kejadiannya akut, bukan kronis.']
},

/* ---------------- KASUS BARU: TRANSFUSI (2) ---------------- */
ks28:{
  t:'Transfusi', pred:true,
  q:'Anjing dengan AIHA, PCV 14%, takikardia, takipnea, dan lemas. Produk transfusi paling tepat adalah:',
  o:['Packed red blood cell 5–10 mL/kg','Whole blood 20 mL/kg','Fresh frozen plasma 10–15 mL/kg','Platelet concentrate 1 unit'],
  a:0,
  e:'Anemia berat **disertai tanda hipoksia** merupakan indikasi PRBC. Dosis 5–10 mL/kg dinaikkan perlahan; crossmatch tetap penting.',
  w:['Benar — PRBC untuk anemia simtomatik.','Whole blood lebih untuk perdarahan masif dengan kehilangan plasma.','FFP untuk koagulopati, bukan anemia.','Trombosit tidak mengatasi anemia.']
},
ks29:{
  t:'Transfusi', pred:true,
  q:'Kucing 3 tahun dengan anemia berat memerlukan transfusi ulang setelah transfusi sebelumnya. Tindakan pencegahan paling penting adalah:',
  o:['Crossmatch dan konfirmasi golongan darah A/B sebelum transfusi','Berikan FFP sebagai pengganti eritrosit','Berikan platelet concentrate','Tidak perlu pemeriksaan karena sesama kucing'],
  a:0,
  e:'Kucing memiliki **alloantibodi alami** terhadap golongan darah lain; transfusi berulang meningkatkan risiko reaksi hemolitik. Crossmatch dan typing wajib.',
  w:['Benar — crossmatch dan golongan darah.','FFP bukan pengganti eritrosit.','Platelet bukan terapi anemia.','Risiko reaksi tetap ada dan bisa fatal.']
},

/* ---------------- KASUS BARU: LEUKOGRAM (4) ---------------- */
ks30:{
  t:'Leukosit', pred:true,
  q:'Anjing 8 tahun, leleran vulva purulen, demam. WBC 35.000/µL, neutrofilia dengan left shift, neutrofil toksik, dan monositosis. Interpretasi paling tepat:',
  o:['Inflamasi/infeksi bakteri akut dengan neutrofilia dan left shift','Stress leukogram murni','Leukemia limfositik kronis','Anemia regeneratif'],
  a:0,
  e:'Neutrofilia + left shift + perubahan toksik + monositosis menunjukkan **inflamasi/infeksi bakteri akut**; gambaran ini khas pyometra.',
  w:['Benar — inflamasi bakteri akut.','Stress leukogram biasanya limfopenia/eosinopenia tanpa left shift toksik.','Leukemia limfositik didominasi limfosit.','Tidak ada data anemia regeneratif.']
},
ks31:{
  t:'Leukosit', pred:true,
  q:'Kucing 12 tahun, BB turun, lemas. WBC 45.000/µL dengan limfositosis, PCV 22%, trombosit 80.000/µL, dan massa mediastinal. Interpretasi paling tepat:',
  o:['Neoplasia limfoid dengan infiltrasi sumsum tulang','Stress leukogram','Infeksi bakteri akut','Anemia defisiensi besi'],
  a:0,
  e:'Limfositosis mencolok + massa mediastinal + sitopenia lain menunjukkan **limfoma** dengan kemungkinan infiltrasi sumsum; pemeriksaan FeLV dan sitologi massa diperlukan.',
  w:['Benar — limfoma dengan keterlibatan sumsum.','Stress leukogram menurunkan limfosit.','Infeksi bakteri memberi neutrofilia.','Defisiensi besi tidak menyebabkan massa mediastinal dan limfositosis.']
},
ks32:{
  t:'Leukosit', pred:true,
  q:'Anjing 7 tahun, perut buncit, PU/PD, alopesia, ALP tinggi. WBC 18.000/µL dengan neutrofilia, limfopenia, eosinopenia, dan monositosis. Pola ini disebut:',
  o:['Stress leukogram akibat hiperadrenokortisisme','Left shift degeneratif','Leukemia neutrofilik','Sindrom hiperviskositas'],
  a:0,
  e:'Kombinasi **neutrofilia + limfopenia + eosinopenia + monositosis** adalah stress leukogram; pada anjing dengan tanda Cushing, kortisol berlebih menjadi penyebabnya.',
  w:['Benar — stress leukogram.','Left shift berarti peningkatan band.','Leukemia neutrofilik jauh lebih jarang dan tidak khas.','Hiperviskositas tidak menjelaskan pola leukogram ini.']
},
ks33:{
  t:'Leukosit', pred:true,
  q:'Kucing 3 tahun demam dan ikterik. Neutrofil 1.200/µL, band 800/µL, neutrofil toksik, trombosit 90.000/µL. Interpretasi paling tepat:',
  o:['Neutropenia dengan left shift degeneratif dan toksik menandakan sepsis berat','Stress leukogram ringan','Leukemia limfositik','Reaksi alergi'],
  a:0,
  e:'Neutropenia + band tinggi + perubahan toksik menunjukkan **kebutuhan neutrofil melebihi produksi sumsum**, khas sepsis berat; trombositopenia mendukung konsumsi perifer.',
  w:['Benar — sepsis berat dengan left shift degeneratif.','Stress leukogram tidak menyebabkan neutropenia berat dan toksik.','Leukemia limfositik didominasi limfosit.','Alergi lebih terkait eosinofilia.']
},

/* ---------------- KASUS BARU: GINJAL & URIN (6) ---------------- */
ks34:{
  t:'Ginjal', pred:true,
  q:'Kucing 9 tahun, PU/PD, BB turun, USG 1,010, BUN 60 mg/dL, kreatinin 3,2 mg/dL, PCV 24% dengan retikulosit rendah. Diagnosis paling tepat:',
  o:['CKD dengan anemia non-regeneratif','Azotemia prerenal','Azotemia postrenal','Diabetes insipidus'],
  a:0,
  e:'Azotemia + **isosthenuria** + anemia non-regeneratif pada kucing tua adalah gambaran CKD; ginjal gagal memekatkan urine dan memproduksi EPO.',
  w:['Benar — CKD.','Prerenal biasanya USG tinggi dan membaik setelah cairan.','Postrenal disertai obstruksi/ruptur saluran kemih.','Diabetes insipidus tidak menyebabkan azotemia.']
},
ks35:{
  t:'Ginjal', pred:true,
  q:'Anjing 3 tahun muntah 2 hari dan dehidrasi. BUN 80 mg/dL, kreatinin 2,8 mg/dL, USG 1,050; setelah rehidrasi nilai turun drastis. Diagnosis paling tepat:',
  o:['Azotemia prerenal','CKD','Azotemia postrenal','Glomerulonefritis'],
  a:0,
  e:'Urine pekat + respons cepat terhadap cairan menunjukkan **azotemia prerenal** akibat penurunan perfusi ginjal, bukan kerusakan parenkim.',
  w:['Benar — prerenal.','CKD tidak membaik drastis hanya dengan cairan.','Postrenal disertai obstruksi.','Glomerulonefritis biasanya proteinuria, bukan azotemia responsif cairan.']
},
ks36:{
  t:'Ginjal', pred:true,
  q:'Kucing jantan 2 tahun stranguria, kandung kemih sangat penuh, BUN 90 mg/dL, kreatinin 4,0 mg/dL, kalium 7,0 mmol/L. Diagnosis paling tepat:',
  o:['Obstruksi uretra postrenal dengan hiperkalemia','Azotemia prerenal murni','CKD stadium awal','Diabetes mellitus'],
  a:0,
  e:'Stranguria + kandung kemih penuh + azotemia berat menunjukkan **obstruksi uretra postrenal**; retensi urine menyebabkan hiperkalemia yang mengancam nyawa.',
  w:['Benar — postrenal dengan hiperkalemia.','Prerenal tidak menyebabkan kandung kemih penuh.','CKD biasanya poliuria, bukan stranguria.','DM tidak menyebabkan obstruksi dan hiperkalemia seperti ini.']
},
ks37:{
  t:'Ginjal', pred:true,
  q:'Anjing 5 tahun edema, albumin 1,8 g/dL, proteinuria persisten, UPC 3,5, dan kolesterol tinggi. Diagnosis paling tepat:',
  o:['Protein-losing nephropathy/glomerulonefritis','Protein-losing enteropathy','Gagal hati','Azotemia prerenal'],
  a:0,
  e:'UPC > 2 + hipoalbuminemia + hiperkolesterolemia menunjukkan kehilangan protein melalui glomerulus (**protein-losing nephropathy**).',
  w:['Benar — PLN/glomerulonefritis.','PLE biasanya disertai diare dan tidak selalu UPC tinggi.','Gagal hati menurunkan albumin tetapi tidak menyebabkan proteinuria berat.','Prerenal tidak menyebabkan hipoalbuminemia dan UPC tinggi.']
},
ks38:{
  t:'Urinalisis', pred:true,
  q:'Anjing 4 tahun stranguria. Urin pH 8, ditemukan kristal struvite, nitrit positif, dan bakteri pemecah urea. Interpretasi paling tepat:',
  o:['Urolitiasis struvite terkait infeksi bakteri urease','Urolitiasis kalsium oksalat','Urolitiasis urat','Urolitiasis sistin'],
  a:0,
  e:'Bakteri urease mengubah urea menjadi amonia → urin basa → struvite (magnesium ammonium fosfat) mengendap. **Infeksi saluran kemih** harus diobati.',
  w:['Benar — struvite terkait infeksi urease.','Kalsium oksalat lebih pada urin asam/netral.','Urat terkait metabolisme purin, bukan urin basa infeksi.','Sistin terkait defek tubulus, bukan infeksi urease.']
},
ks39:{
  t:'Urinalisis', pred:true,
  q:'Anjing 6 tahun PU/PD. Glukosa darah normal, tetapi urin glukosa positif, disertai aminoaciduria dan fosfaturia. Diagnosis paling tepat:',
  o:['Sindrom Fanconi (disfungsi tubulus proksimal)','Diabetes mellitus','CKD','Diabetes insipidus'],
  a:0,
  e:'Glukosuria **tanpa hiperglikemia** disertai aminoaciduria dan fosfaturia menunjukkan gangguan reabsorpsi tubulus proksimal (Fanconi).',
  w:['Benar — disfungsi tubulus proksimal.','DM memerlukan hiperglikemia.','CKD tidak khas menyebabkan glukosuria normoglikemik.','Diabetes insipidus tidak menyebabkan glukosuria.']
},
ks40:{
  t:'Otot', pred:true,
  q:'Anjing 3 tahun setelah aktivitas berat: urin merah, dipstick darah positif, sedimen tidak ditemukan eritrosit, plasma merah, CK 25.000 U/L. Penyebab paling tepat:',
  o:['Mioglobinuria akibat rhabdomyolysis','Hematuria akibat batu kemih','Bilirubinuria akibat kolestasis','Porfiria'],
  a:0,
  e:'Dipstick darah positif tanpa eritrosit di sedimen + **CK sangat tinggi** menunjukkan mioglobinuria dari kerusakan otot; mioglobin juga dapat memicu AKI.',
  w:['Benar — mioglobinuria akibat rhabdomyolysis.','Hematuria akan menunjukkan eritrosit di sedimen.','Bilirubinuria memberi urin gelap kecokelatan, bukan merah, dan CK normal.','Porfiria sangat jarang dan tidak terkait CK tinggi.']
},

/* ---------------- KASUS BARU: PANKREAS (4) ---------------- */
ks41:{
  t:'Pankreas', pred:true,
  q:'Anjing 8 tahun muntah, nyeri perut kranial, lipase 5 kali batas atas, PLI positif, dan kalsium 7,5 mg/dL. Interpretasi paling tepat:',
  o:['Pankreatitis akut dengan hipokalsemia akibat saponifikasi','EPI dengan maldigesti','Diabetes mellitus','Hepatitis kronis'],
  a:0,
  e:'Nyeri perut + muntah + **PLI positif** mendukung pankreatitis; asam lemak yang dilepas mengikat kalsium (saponifikasi) sehingga kalsium turun.',
  w:['Benar — pankreatitis dengan hipokalsemia.','EPI memberi feses berlemak dan TLI rendah.','DM memberi hiperglikemia persisten.','Hepatitis tidak khas menaikkan PLI.']
},
ks42:{
  t:'Pankreas', pred:true,
  q:'Anjing German Shepherd 5 tahun BB turun, feses banyak, pucat, berlemak, dan bau. TLI rendah, cobalamin rendah. Diagnosis paling tepat:',
  o:['Insufisiensi pankreas eksokrin (EPI)','Pankreatitis akut','Diabetes mellitus','Protein-losing enteropathy'],
  a:0,
  e:'Feses berlemak + **TLI rendah** menandakan kekurangan enzim pankreas (EPI); cobalamin rendah akibat malabsorpsi dan disbiosis usus.',
  w:['Benar — EPI.','Pankreatitis akut lebih muntah/nyeri dan PLI tinggi.','DM tidak menyebabkan steatorrhea khas.','PLE bisa mirip, tetapi TLI rendah menunjuk pankreas.']
},
ks43:{
  t:'Pankreas', pred:true,
  q:'Kucing 10 tahun polifagia, BB turun, PU/PD. Glukosa 400 mg/dL, fruktosamin tinggi, keton urin negatif. Diagnosis paling tepat:',
  o:['Diabetes mellitus','Hiperglikemia stres','Insulinoma','EPI'],
  a:0,
  e:'Hiperglikemia persisten + **fruktosamin tinggi** + polifagia dengan BB turun menunjukkan diabetes mellitus; keton negatif berarti belum DKA.',
  w:['Benar — diabetes mellitus.','Stres hanya menaikkan glukosa sementara, fruktosamin normal.','Insulinoma menyebabkan hipoglikemia.','EPI menyebabkan BB turun tetapi glukosa normal.']
},
ks44:{
  t:'Pankreas', pred:true,
  q:'Anjing 12 tahun kejang dan lemas. Glukosa 35 mg/dL, insulin serum tinggi. Diagnosis paling tepat:',
  o:['Insulinoma','Diabetes mellitus','Hipoadrenokortisisme','Gagal hati'],
  a:0,
  e:'Hipoglikemia dengan **insulin tinggi** yang tidak sesuai adalah ciri insulinoma; glukosa rendah seharusnya menekan insulin.',
  w:['Benar — insulinoma.','DM memberi glukosa tinggi.','Hipoadrenokortisisme bisa hipoglikemia, tetapi insulin tidak tinggi.','Gagal hati bisa hipoglikemia, tetapi insulin biasanya rendah.']
},

/* ---------------- KASUS BARU: HATI & ASAM-BASA (6) ---------------- */
ks45:{
  t:'Hati', pred:true,
  q:'Kucing 9 tahun anoreksia, ikterus, muntah, dan nyeri perut. PLI tinggi, ALT dan ALP meningkat, USG menunjukkan perubahan pankreas dan hati. Diagnosis paling tepat:',
  o:['Triaditis: pankreatitis + kolangitis + inflammatory bowel disease','Hepatic lipidosis murni','Diabetes mellitus','Anemia hemolitik'],
  a:0,
  e:'Kucing dengan **pankreatitis, penyakit bilier, dan IBD** bersamaan disebut triaditis; ketiganya sering saling memicu melalui inflamasi dan translokasi bakteri.',
  w:['Benar — triaditis.','Lipidosis bisa menyertai, tetapi PLI tinggi dan nyeri perut menunjukkan pankreatitis.','DM tidak menjelaskan ikterus dan PLI tinggi.','Tidak ada anemia hemolitik.']
},
ks46:{
  t:'Otot', pred:true,
  q:'Anjing 4 tahun setelah lari jauh: lemah, urin gelap, CK 25.000 U/L, AST 1.200 U/L, kreatinin 2,5 mg/dL. Komplikasi yang paling mungkin:',
  o:['Acute kidney injury akibat mioglobinuria','Hemolisis imunomediated','Hepatitis akut','Diabetes mellitus'],
  a:0,
  e:'Rhabdomyolysis melepaskan **mioglobin** yang menyumbat tubulus dan bersifat toksik → AKI; CK sangat tinggi menegakkan kerusakan otot.',
  w:['Benar — AKI akibat mioglobin.','Hemolisis tidak menyebabkan CK 25.000.','Hepatitis tidak menjelaskan urin gelap dan CK tinggi.','DM tidak terkait CK dan mioglobinuria.']
},
ks47:{
  t:'Otot', pred:true,
  q:'Kuda 2 tahun setelah latihan berat tampak kaku, berkeringat, dan enggan bergerak. CK 15.000 U/L dan AST 900 U/L. Diagnosis paling tepat:',
  o:['Exertional rhabdomyolysis (tying-up)','Laminitis akut','Kolik sederhana','Miositis ossifikans'],
  a:0,
  e:'Latihan berat diikuti kekakuan otot dan **CK/AST sangat tinggi** adalah gambaran exertional rhabdomyolysis; istirahat dan terapi suportif diperlukan.',
  w:['Benar — exertional rhabdomyolysis.','Laminitis lebih menonjolkan kuku dan postur, bukan CK tinggi.','Kolik tidak menyebabkan CK 15.000.','Miositis ossifikans kronis dan tidak akut setelah latihan.']
},
ks48:{
  t:'Hati', pred:true,
  q:'Anjing 5 tahun ikterus. Bilirubin direct 8 mg/dL, bilirubinuria, ALP 700 U/L, GGT 120 U/L, kolesterol tinggi. Pola ini menunjukkan:',
  o:['Kolestasis dengan bilirubinuria','Hemolisis prehepatik','Defisiensi besi','Rabdomiolisis'],
  a:0,
  e:'Bilirubin **direct** larut air sehingga muncul di urin; ALP dan GGT tinggi menandakan kolestasis. Kolesterol ikut menumpuk karena ekskresi empedu terganggu.',
  w:['Benar — kolestasis.','Hemolisis memberi bilirubin indirect dan tidak bilirubinuria.','Defisiensi besi tidak menaikkan ALP/GGT.','Rabdomiolisis menaikkan CK, bukan bilirubin direct.']
},
ks49:{
  t:'Hati', pred:true,
  q:'Anjing 3 tahun ascites. Albumin 1,5 g/dL, BUN 8 mg/dL, kolesterol 90 mg/dL, bilirubin 3,0 mg/dL, amonia tinggi, glukosa 50 mg/dL. Interpretasi paling tepat:',
  o:['Gagal hati dengan penurunan sintesis dan ensefalopati hepatik','CKD dengan azotemia','Protein-losing enteropathy','Diabetes mellitus'],
  a:0,
  e:'Albumin, BUN, kolesterol, dan glukosa rendah menunjukkan **penurunan fungsi sintesis hati**; amonia tinggi mendukung ensefalopati hepatik.',
  w:['Benar — gagal hati.','CKD akan menaikkan BUN/kreatinin, bukan menurunkannya.','PLE bisa menurunkan albumin, tetapi amonia tinggi dan tes hati lain tidak khas.','DM memberi glukosa tinggi.']
},
ks50:{
  t:'Asam-Basa', pred:true,
  q:'Kucing 7 tahun muntah 3 hari. pH 7,55; HCO3 32 mmol/L; PaCO2 50 mmHg; Cl 92 mmol/L; K 3,0 mmol/L. Diagnosis paling tepat:',
  o:['Alkalosis metabolik hipokloremik dan hipokalemik','Asidosis metabolik','Alkalosis respiratorik','Asidosis respiratorik'],
  a:0,
  e:'Muntah membuang **H+ dan Cl−** → alkalosis metabolik; K+ juga hilang. PaCO2 tinggi merupakan kompensasi hipoventilasi.',
  w:['Benar — alkalosis metabolik hipokloremik/hipokalemik.','pH tinggi menunjukkan alkalosis, bukan asidosis.','PaCO2 tinggi, bukan rendah.','pH tinggi menunjukkan alkalosis.']
}

});
