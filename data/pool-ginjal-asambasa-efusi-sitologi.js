/* ============================================================
   POOL SOAL — GINJAL, URINALISIS, ASAM-BASA, EFUSI, SITOLOGI
   Sumber: UAS 2018–2025 + UTS/UAS 2024
   ============================================================ */
window.IMUP = window.IMUP || {};
IMUP.pool = IMUP.pool || {};
Object.assign(IMUP.pool, {

/* ---------------- GINJAL ---------------- */
kreatinin_asal:{
  t:'Ginjal',
  q:'Kreatinin adalah produk akhir metabolisme yang dibentuk oleh otot skelet dari:',
  o:['Protein','Glukosa','Fosfolipid','Kreatin dan fosfokreatin'],
  a:3,
  e:'Kreatinin dibentuk dari pemecahan **kreatin dan fosfokreatin** di otot skelet dengan laju relatif konstan, lalu difiltrasi ginjal. Karena itu kadar kreatinin dipengaruhi massa otot.',
  w:['Protein bukan prekursor langsung kreatinin.','Glukosa bukan sumber kreatinin.','Fosfolipid bukan sumber kreatinin.','Benar — kreatin/fosfokreatin otot.']
},
prerenal_kecuali:{
  t:'Ginjal',
  q:'Berikut ini adalah penyebab pre-renal azotemia, kecuali:',
  o:['Congestive heart failure','Dehidrasi berat','Urolithiasis pada ureter','Penurunan perfusi ginjal'],
  a:2,
  e:'Azotemia pre-renal terjadi karena **penurunan perfusi** ginjal: dehidrasi, gagal jantung, syok. Batu di ureter menghambat aliran urin → **post-renal**.',
  w:['CHF menurunkan perfusi ginjal.','Dehidrasi menurunkan volume sirkulasi.','Benar sebagai pengecualian — urolit ureter = post-renal.','Penurunan perfusi adalah definisi pre-renal.']
},
renal_sebab:{
  t:'Ginjal',
  q:'Salah satu penyebab dari renal azotemia adalah:',
  o:['Kristal pada vesica urinaria','Kerusakan nefron','Penurunan perfusi darah ke ginjal','Massa pada prostat'],
  a:1,
  e:'Azotemia renal terjadi karena **kerusakan nefron** (nefritis, glomerulonefritis, toksin). Kristal di vesika, massa prostat, dan penurunan perfusi bukan kerusakan nefron langsung.',
  w:['Kristal di vesika = post-renal.','Benar — kerusakan nefron = renal.','Penurunan perfusi = pre-renal.','Massa prostat = post-renal.']
},
postrenal_kecuali:{
  t:'Ginjal',
  q:'Berikut ini adalah penyebab post-renal azotemia, kecuali:',
  o:['Urolith pada uretra','Tumor vesica urinaria','Ruptur vesica urinaria','Glomerulonefritis'],
  a:3,
  e:'Post-renal = hambatan aliran urin setelah ginjal (uretra, vesika, ruptur). **Glomerulonefritis adalah penyakit renal** (kerusakan glomerulus).',
  w:['Urolit uretra menghambat aliran.','Tumor vesika menghambat aliran.','Ruptur vesika menyebabkan retensi/azotemia.','Benar sebagai pengecualian — glomerulonefritis renal.']
},
kreatinin_tinggi_kecuali:{
  t:'Ginjal',
  q:'Salah satu faktor yang memengaruhi tingginya kreatinin, kecuali:',
  o:['Dehidrasi berat','Penurunan GFR','Massa otot rendah','Chronic kidney disease'],
  a:2,
  e:'Kreatinin naik bila GFR turun (CKD), dehidrasi, atau massa otot besar. **Massa otot rendah justru menurunkan** kreatinin sehingga dapat menyamarkan penyakit ginjal.',
  w:['Dehidrasi menaikkan kreatinin.','GFR turun menaikkan kreatinin.','Benar sebagai pengecualian — massa otot rendah menurunkan kreatinin.','CKD menaikkan kreatinin.']
},
sdma_kecuali:{
  t:'Ginjal',
  q:'Berikut adalah pernyataan tentang SDMA yang tepat, kecuali:',
  o:['Mampu mendeteksi kerusakan ginjal saat terjadi penurunan fungsi 25%','Tidak dipengaruhi oleh massa otot','Hanya diproduksi di ginjal, sehingga sangat spesifik','Dapat mendeteksi penurunan fungsi ginjal secara subklinis'],
  a:2,
  e:'SDMA diproduksi oleh **semua sel berinti** (bukan hanya ginjal) dan diekskresikan ginjal. Keunggulannya: tidak dipengaruhi massa otot dan sensitif mendeteksi penurunan fungsi ±25–40%.',
  w:['SDMA sensitif pada penurunan fungsi 25–40%.','SDMA tidak dipengaruhi massa otot.','Benar sebagai pengecualian — SDMA tidak hanya dari ginjal.','SDMA dapat mendeteksi gangguan subklinis.']
},
ginjal_cidera_berulang:{
  t:'Ginjal',
  q:'Pernyataan yang paling tepat tentang fungsi ginjal adalah:',
  o:['Serum cystatin C tidak dapat menilai kondisi ginjal','Pelvis renis merupakan lokasi utama filtrasi ginjal','Cidera berulang pada ginjal mempercepat turunnya fungsi ginjal','Eritropoietin diproduksi pada kapsula ginjal'],
  a:2,
  e:'Cedera berulang menyebabkan **fibrosis dan kehilangan nefron progresif**, sehingga fungsi ginjal menurun lebih cepat. Filtrasi terjadi di glomerulus, bukan pelvis renis.',
  w:['Cystatin C justru dapat menilai fungsi ginjal.','Filtrasi di glomerulus, bukan pelvis renis.','Benar — cedera berulang mempercepat penurunan fungsi.','Eritropoietin dari sel interstisial korteks, bukan kapsula.']
},
glomerulonefritis_protein:{
  t:'Ginjal',
  q:'Pada pasien yang mengalami glomerulonephritis dapat ditemukan:',
  o:['Glikosuria','Bilirubinuria','Myoglobinuria','Proteinuria'],
  a:3,
  e:'Glomerulonefritis merusak sawar filtrasi glomerulus sehingga **protein (albumin) lolos ke urin** → proteinuria. Glikosuria bukan tanda khas.',
  w:['Glikosuria terjadi bila glukosa melebihi ambang.','Bilirubinuria menandakan kolestasis.','Mioglobinuria berasal dari kerusakan otot.','Benar — proteinuria adalah tanda utama.']
},
ginjal_metode_kecuali:{
  t:'Ginjal',
  q:'Berikut ini metode yang dapat digunakan untuk mendeteksi abnormalitas ginjal, kecuali:',
  o:['Pemeriksaan cystatin C','Pemeriksaan ultrasonografi','Pemeriksaan creatine kinase','Pemeriksaan urin'],
  a:2,
  e:'Fungsi/abnormalitas ginjal dinilai dengan cystatin C, USG, urinalisis, BUN/kreatinin/SDMA. **Creatine kinase (CK) adalah penanda otot**, bukan ginjal.',
  w:['Cystatin C menilai GFR.','USG menilai struktur ginjal.','Benar sebagai pengecualian — CK penanda otot.','Urinalisis menilai ginjal.']
},
hidronefrosis:{
  t:'Ginjal',
  q:'Hidronefrosis dapat terjadi karena adanya:',
  o:['Obstruksi enterolith','Obstruksi uretra','Obstruksi ureter unilateral','Semua jawaban benar'],
  a:3,
  e:'Hidronefrosis adalah dilatasi pelvis renalis akibat **obstruksi aliran urin**. Obstruksi ureter, uretra, bahkan massa/enterolith yang menekan saluran kemih dapat menyebabkannya.',
  w:['Enterolith dapat menekan/menyumbat saluran kemih.','Obstruksi uretra menyebabkan retensi dan hidronefrosis.','Obstruksi ureter unilateral menyebabkan hidronefrosis ipsilateral.','Benar — semua dapat menjadi penyebab.']
},
bun_kreatinin:{
  t:'Ginjal',
  q:'Pernyataan yang paling tepat tentang BUN dan kreatinin adalah:',
  o:['BUN lebih spesifik ginjal daripada kreatinin','Kreatinin dipengaruhi massa otot, BUN dipengaruhi diet protein','Kreatinin meningkat lebih awal daripada SDMA','BUN tidak dipengaruhi hidrasi'],
  a:1,
  e:'Kreatinin dipengaruhi **massa otot**, sedangkan BUN dipengaruhi **diet protein, perdarahan GI, dan hidrasi**. BUN kurang spesifik ginjal.',
  w:['BUN justru kurang spesifik.','Benar — keduanya punya faktor perancu berbeda.','SDMA meningkat lebih awal.','BUN sangat dipengaruhi hidrasi.']
},
prerenal_sg:{
  t:'Ginjal',
  q:'Pada azotemia pre-renal, gambaran urin yang paling khas adalah:',
  o:['Berat jenis urin tinggi (terkonsentrasi)','Berat jenis urin rendah (isostenuria)','Urin selalu glukosuria','Silinder eritrosit'],
  a:0,
  e:'Pada pre-renal, ginjal masih mampu mereabsorpsi air → urin **terkonsentrasi dengan BJ tinggi**. Isostenuria menandakan gangguan renal.',
  w:['Benar — pre-renal → urin pekat.','Isostenuria menandakan kerusakan tubulus.','Glikosuria bukan tanda pre-renal.','Silinder eritrosit menandakan glomerulonefritis.']
},
fanconi:{
  t:'Ginjal',
  q:'Pernyataan terkait Fanconi syndrome adalah benar, kecuali:',
  o:['Pemicunya antara lain defisiensi vitamin, nekrosis tubulus, keracunan logam berat','Bukan suatu penyakit tetapi sindrom akibat gangguan tubulus ginjal','Gejala klinis yang dijumpai adalah diuresis osmotik','Biasanya karena gangguan reabsorpsi tubulus proksimal ginjal karena patologis','Kejadian yang sering dijumpai pada anjing'],
  a:4,
  e:'Fanconi adalah **sindrom disfungsi tubulus proksimal** (glikosuria, aminoasiduria, fosfaturia) yang jarang dijumpai; pada anjing terutama Basenji. Pernyataan "sering pada anjing" yang salah.',
  w:['Toksin/nekrosis tubulus dapat mencetuskan.','Fanconi memang sindrom, bukan penyakit tunggal.','Diuresis osmotik terjadi.','Gangguan reabsorpsi proksimal adalah intinya.','Benar sebagai pengecualian — kejadiannya jarang.']
},
up_ucr:{
  t:'Ginjal',
  q:'Pernyataan berikut berkaitan dengan evaluasi fungsi ginjal, kecuali:',
  o:['Ratio UP/UCr untuk anjing tidak lebih dari 1 atau kucing tidak lebih dari 0,7','Ratio UP/UCr digunakan sebagai pedoman menghitung kreatinin yang hilang secara signifikan dari ginjal','Dapat didukung dari pemeriksaan kadar BUN dan kreatinin serum','Ratio UP/UCr yang melebihi normal menandakan penyakit ginjal/radang saluran urinaria','Perlu penetapan berat jenis dan laju filtrasi glomerulus'],
  a:1,
  e:'UP/UCr menilai **derajat proteinuria**, bukan menghitung kreatinin yang hilang. Rasio ini membantu membedakan proteinuria ginjal dari pre/post-renal.',
  w:['Nilai rujukan UP/UCr <1 (anjing) dan <0,7 (kucing).','Benar sebagai pengecualian — bukan untuk menghitung kreatinin hilang.','BUN/kreatinin mendukung evaluasi.','UP/UCr tinggi menandakan penyakit ginjal.','BJ dan GFR memang diperlukan.']
},

/* ---------------- URINALISIS ---------------- */
urin_pengawet:{
  t:'Urinalisis',
  q:'Yang bukan merupakan bahan pengawet urin adalah:',
  o:['Chloroform','Thymol','Cupric sulphate','Toluene'],
  a:2,
  e:'Pengawet urin: **kloroform, timol, toluena**. Cupric sulphate adalah reagen uji gula/protein, bukan pengawet.',
  w:['Kloroform dapat mengawetkan urin.','Timol adalah pengawet urin.','Benar sebagai pengecualian — cupric sulphate reagen.','Toluena adalah pengawet urin.']
},
keton_bukan:{
  t:'Urinalisis',
  q:'Yang bukan merupakan benda keton adalah:',
  o:['Asam beta hidroksi butirat','Asam asetoasetat','Aseton','Asam asetat'],
  a:3,
  e:'Tiga badan keton: **beta-hidroksibutirat, asetoasetat, dan aseton**. Asam asetat bukan badan keton.',
  w:['Beta-hidroksibutirat adalah badan keton.','Asetoasetat adalah badan keton.','Aseton adalah badan keton.','Benar sebagai pengecualian.']
},
keton_nitroprusid:{
  t:'Urinalisis',
  q:'Salah satu metode untuk mengetahui adanya ketonuria adalah dengan:',
  o:['Nitroprusid','Cupric sulphate','Uji benzidine','Asam asetat glasial'],
  a:0,
  e:'Uji **nitroprusid (Rothera)** mendeteksi asetoasetat dan aseton. Cupric sulphate untuk glukosa/protein; benzidin untuk darah.',
  w:['Benar — nitroprusid untuk keton.','Cupric sulphate untuk glukosa.','Benzidin untuk darah.','Asam asetat bukan reagen keton.']
},
urin_koleksi_darah:{
  t:'Urinalisis',
  q:'Beberapa cara pengambilan urin yang paling berisiko terkontaminasi darah adalah:',
  o:['Kateter dan pancaran langsung','Kandang metabolisme dan pancaran langsung','Kandang metabolisme dan cystocentesis','Cystocentesis dan kateter'],
  a:0,
  e:'**Kateterisasi** dapat melukai uretra dan **pancaran langsung** mudah terkontaminasi darah dari vulva/preputium. Cystocentesis paling bersih.',
  w:['Benar — kateter dan pancaran langsung paling berisiko.','Kandang metabolisme relatif bersih dari darah.','Cystocentesis paling minimal kontaminasi.','Cystocentesis tidak berisiko darah tinggi.']
},
urin_volume_sg:{
  t:'Urinalisis',
  q:'Kenaikan volume urin akan diikuti dengan penurunan BJ, kecuali pada kasus:',
  o:['Diabetes insipidus','Nefritis akut','Diabetes mellitus','Hyperadrenocorticism'],
  a:1,
  e:'Poliuria biasanya mengencerkan urin (BJ turun). Pada **nefritis akut**, ginjal kehilangan kemampuan mengencerkan/memekatkan sehingga urin tetap/isostenuria, bukan poliuria encer khas.',
  w:['Diabetes insipidus → urin sangat encer.','Benar sebagai pengecualian — nefritis akut tidak mengikuti pola itu.','DM → poliuria encer.','Hyperadrenocorticism → poliuria.']
},
silinder_aki:{
  t:'Urinalisis',
  q:'Ditemukannya silinder/cast dalam urin dapat menjadi salah satu petunjuk adanya:',
  o:['Bakteri dalam urin','Acute kidney injury','Gangguan hepar','Obstruksi saluran urinaria'],
  a:1,
  e:'Silinder terbentuk di **tubulus ginjal** dari protein/Tamm-Horsfall; silinder granular/sel menandakan kerusakan tubulus → AKI.',
  w:['Bakteri tidak membentuk silinder.','Benar — silinder menandakan kerusakan tubulus/AKI.','Hati tidak menghasilkan silinder urin.','Obstruksi tidak khas silinder.']
},
urin_basa_kecuali:{
  t:'Urinalisis',
  q:'Urin yang lebih basa terjadi pada hal di bawah ini, kecuali:',
  o:['Alkalosis metabolik','Retensio urin','Herbivora','Asidosis respiratorik'],
  a:3,
  e:'Urin basa pada alkalosis metabolik, retensio urin (urea diurai bakteri), dan herbivora. **Asidosis respiratorik** menyebabkan urin cenderung asam karena kompensasi ginjal mengeluarkan H+.',
  w:['Alkalosis metabolik → urin basa.','Retensio urin → amonia → basa.','Herbivora normal urin basa.','Benar sebagai pengecualian — asidosis respiratorik → urin asam.']
},
urin_segera:{
  t:'Urinalisis',
  q:'Alasan mengapa pemeriksaan urin harus segera dilakukan adalah:',
  o:['Bakteri anaerob dapat berkembang biak jika urin dibiarkan','Urea akan diurai oleh bakteri sehingga pH turun','Sel dapat mengalami autolisis','Silinder akan larut jika urin menjadi asam'],
  a:2,
  e:'Sel epitel dan leukosit dalam urin cepat **mengalami autolisis** setelah pengambilan, sehingga sedimen bisa salah dinilai bila diperiksa terlambat.',
  w:['Bakteri anaerob bukan alasan utama.','Urea diurai bakteri justru menaikkan pH.','Benar — sel cepat lisis.','Silinder tidak larut karena asam.']
},
leukosit_urin_kecuali:{
  t:'Urinalisis',
  q:'Yang bukan merupakan penyebab ditemukannya leukosit dalam urin adalah:',
  o:['Infeksi saluran urinaria','Kontaminasi sekresi vagina/uterus','Obstruksi saluran urinari','Kateter urin yang dipasang dalam jangka waktu lama'],
  a:2,
  e:'Leukosituria disebabkan infeksi, kontaminasi sekret genital, atau iritasi kateter. **Obstruksi saja tidak menimbulkan leukosituria** tanpa inflamasi/infeksi.',
  w:['ISK adalah penyebab utama.','Kontaminasi genital menaikkan leukosit.','Benar sebagai pengecualian — obstruksi bukan penyebab langsung.','Kateter lama mengiritasi → leukosit.']
},
hematuria_hemoglobinuria:{
  t:'Urinalisis',
  q:'Pernyataan yang benar adalah:',
  o:['Hematuria jika disentrifus tidak ditemukan sedimen mengendap','Hemoglobinuria jika disentrifus supernatan berwarna bening','Mioglobinuria jika disentrifus supernatan berwarna merah','Hemoglobinuria disebabkan karena kerusakan otot'],
  a:2,
  e:'Hematuria → eritrosit mengendap sebagai sedimen. Hemoglobinuria/myoglobinuria → **supernatan merah** karena pigmen larut. Hemoglobinuria berasal dari hemolisis, bukan kerusakan otot.',
  w:['Hematuria justru meninggalkan sedimen eritrosit.','Hemoglobinuria supernatant merah.','Benar — mioglobinuria supernatant merah.','Hemoglobinuria dari hemolisis, bukan otot.']
},
sedimen_transisional_kecuali:{
  t:'Urinalisis',
  q:'Keberadaan sel epitel transisional pada ulas sedimen urin menandakan penyakit/kerusakan sistem urinaria berikut, kecuali:',
  o:['Glomerulonephritis','Cystitis','Pyelonephritis','Uretritis'],
  a:0,
  e:'Sel transisional melapisi **vesika, ureter, uretra, dan pelvis renalis**. Glomerulonefritis mengenai glomerulus dan tidak melepaskan sel transisional.',
  w:['Benar sebagai pengecualian — glomerulonephritis bukan asal sel transisional.','Cystitis melepaskan sel transisional.','Pyelonephritis dapat melepaskan sel transisional.','Uretritis melepaskan sel transisional.']
},
urin_kimiawi:{
  t:'Urinalisis',
  q:'Termasuk pada pemeriksaan kimiawi urin:',
  o:['Pemeriksaan darah, benda keton, glukosa dan kebasaan urin','Pemeriksaan keasaman, berat jenis, kandungan empedu dan sedimen urin','Pemeriksaan warna, berat jenis, bau dan buih urin','Pemeriksaan glukosa, empedu, berat jenis dan benda keton urin'],
  a:0,
  e:'Pemeriksaan kimiawi mencakup **pH, protein, glukosa, keton, bilirubin, darah, nitrit**. Berat jenis, warna, bau, dan sedimen termasuk fisik/mikroskopis.',
  w:['Benar — semuanya parameter kimiawi.','Berat jenis dan sedimen bukan kimiawi murni.','Warna/bau/buih adalah pemeriksaan fisik.','Berat jenis bukan pemeriksaan kimiawi.']
},
proteinuria_kecuali:{
  t:'Urinalisis',
  q:'Proteinuria patologis bisa terjadi karena sebab-sebab ini, kecuali karena:',
  o:['Konsumsi antibiotika atau analgesia terus menerus','Amyloidosis ginjal','Kenaikan permeabilitas kapiler ginjal sementara','Agen patogen yang menyebabkan radang saluran kencing dan glomerulus','Kongesti ginjal sehingga terjadi nefrosis'],
  a:0,
  e:'Proteinuria patologis disebabkan kerusakan glomerulus/tubulus (amiloidosis, nefrosis, radang). **Obat-obatan** dapat menyebabkan proteinuria ringan/transien, tetapi bukan penyebab klasik proteinuria patologis.',
  w:['Benar sebagai pengecualian — obat bukan penyebab klasik.','Amiloidosis menyebabkan proteinuria.','Peningkatan permeabilitas menyebabkan proteinuria.','Infeksi/radang menyebabkan proteinuria.','Kongesti/nefrosis menyebabkan proteinuria.']
},
urin_syarat:{
  t:'Urinalisis',
  q:'Syarat pertama yang perlu diperhatikan ketika melakukan sampling urin adalah:',
  o:['Urin disimpan dalam refrigerator akan meningkatkan berat jenis','Pemeriksaan transparansi urin dilakukan secara manual','Urin diawetkan dengan toluene akan mempengaruhi kualitas sedimen','Urin normal dapat berbau karena perubahan asam organik volatil','Urin segar dalam wadah yang bersih'],
  a:4,
  e:'Syarat utama: **urin segar dalam wadah bersih**. Penyimpanan/pengawet dapat mengubah sel, kristal, dan berat jenis.',
  w:['Pendinginan dapat mengubah BJ.','Transparansi bukan syarat pertama.','Toluena dapat memengaruhi sedimen.','Bau bukan syarat sampling.','Benar — segar dan wadah bersih.']
},
urin_normal:{
  t:'Urinalisis',
  q:'Yang seharusnya tidak ditemukan dalam urin normal:',
  o:['Sedikit mikroorganisme/bakteri','Sedikit leukosit (<0–3 sel/hpf)','Sedikit silinder hyalin (0–2/hpf)','Sedikit mucus dan kristal','Sedikit sedimen'],
  a:0,
  e:'Urin normal **steril** (bakteri hanya dari kontaminasi). Sedikit leukosit, silinder hialin, mukus, kristal, dan sedimen masih dapat dianggap normal.',
  w:['Benar sebagai pengecualian — bakteri tidak normal.','Leukosit sedikit bisa normal.','Silinder hialin sedikit normal.','Mukus dan kristal sedikit normal.','Sedimen sedikit dapat berasal dari saluran kemih normal.']
},
ketosis_sekunder:{
  t:'Urinalisis',
  q:'Ketosis yang merupakan indikasi penyakit sekunder:',
  o:['Ketosis pada pasien gangguan fungsi hati','Ketosis pada induk menyusui','Ketosis karena kelaparan','Ketosis pada induk bunting kembar'],
  a:0,
  e:'Ketosis sekunder terjadi akibat **penyakit lain**, misalnya gangguan fungsi hati yang mengganggu metabolisme energi. Ketosis menyusui/bunting kembar/kelaparan bersifat primer (energi kurang).',
  w:['Benar — gangguan hati menyebabkan ketosis sekunder.','Ketosis laktasi bersifat primer.','Ketosis kelaparan bersifat primer.','Ketosis bunting kembar bersifat primer.']
},

/* ---------------- ASAM-BASA ---------------- */
kation:{
  t:'Asam-Basa',
  q:'Pernyataan yang benar tentang kation adalah:',
  o:['Ion negatif yang bermigrasi ke elektroda positif','Ion positif yang bermigrasi ke elektroda negatif','Sodium merupakan kation utama cairan intraseluler','Chloride merupakan kation utama cairan ekstraseluler'],
  a:1,
  e:'Kation adalah **ion bermuatan positif** yang bermigrasi ke **katode (elektroda negatif)**. Natrium adalah kation utama ekstraseluler, sedangkan kalium kation utama intraseluler.',
  w:['Ion negatif adalah anion.','Benar — kation positif menuju elektroda negatif.','Natrium justru kation utama ekstrasel.','Klorida adalah anion.']
},
buffer_bikarbonat:{
  t:'Asam-Basa',
  q:'Sistem buffer yang menentukan pH darah adalah:',
  o:['Sistem fosfat','Sistem bikarbonat','Plasma protein','Semua benar'],
  a:1,
  e:'**Sistem bikarbonat (H2CO3/HCO3−)** adalah buffer utama darah karena konsentrasinya besar dan CO2 dapat diatur paru, HCO3 diatur ginjal.',
  w:['Fosfat berperan di intrasel/urin.','Benar — bikarbonat buffer utama darah.','Protein berperan, tetapi bukan penentu utama.','Bukan semua sistem.']
},
hipertonik:{
  t:'Asam-Basa',
  q:'Pada kondisi cairan ekstraseluler yang hipertonis, maka akan terjadi:',
  o:['Penurunan cairan intrasel dan ekstrasel','Tidak ada perubahan pada cairan intrasel dan ekstrasel','Pergeseran cairan ekstrasel ke intrasel','Pergeseran cairan intrasel ke ekstrasel'],
  a:3,
  e:'ECF hipertonis menarik air keluar dari sel melalui osmosis → **cairan intrasel bergeser ke ekstrasel**, sel menyusut.',
  w:['Volume total tidak turun dua-duanya.','Ada pergeseran osmotik.','Arahnya justru keluar sel.','Benar — ICF → ECF.']
},
diare_asidosis:{
  t:'Asam-Basa',
  q:'Anjing yang mengalami diare akut akan mengalami perubahan keseimbangan asam-basa yang tersifat dengan:',
  o:['Metabolik alkalosis','Metabolik asidosis','Alkalosis respiratorik','Asidosis respiratorik'],
  a:1,
  e:'Diare akut menyebabkan kehilangan **bikarbonat** lewat usus dan penumpukan asam laktat → **asidosis metabolik**.',
  w:['Bikarbonat hilang, bukan bertambah.','Benar — kehilangan HCO3 = asidosis metabolik.','Bukan gangguan paru.','Bukan gangguan ventilasi.']
},
resp_alkalosis_kompensasi:{
  t:'Asam-Basa',
  q:'Anjing yang mengalami respiratorik alkalosis selama 5 hari, kompensasi tubuh yang timbul adalah:',
  o:['Tubulus ginjal mengekskresikan ion bikarbonat','Tubulus ginjal mereabsorpsi ion bikarbonat','Tubulus ginjal mereabsorpsi asam karbonat','Tubulus ginjal mengekskresikan ion H+'],
  a:0,
  e:'Pada alkalosis respiratorik, CO2 terlalu banyak dibuang sehingga pH naik. Kompensasi ginjal (lambat) adalah **mengekskresikan bikarbonat** agar pH turun.',
  w:['Benar — ekskresi HCO3 menurunkan pH.','Reabsorpsi HCO3 justru memperburuk alkalosis.','Asam karbonat bukan yang direabsorpsi.','Ekskresi H+ justru menaikkan pH.']
},
asidosis_urin:{
  t:'Asam-Basa',
  q:'Akibat kompensasi ginjal untuk menaikkan pH darah pada kondisi metabolik asidosis, pH urin akan bersifat:',
  o:['Tidak bisa ditentukan','Netral','Basa','Asam'],
  a:3,
  e:'Ginjal mengkompensasi asidosis metabolik dengan **mengekskresikan H+ dan mereabsorpsi HCO3**, sehingga urin menjadi **asam**.',
  w:['pH urin dapat ditentukan.','Netral bukan respons kompensasi.','Basa justru memperburuk asidosis.','Benar — urin asam.']
},
rasio_115:{
  t:'Asam-Basa',
  q:'Jika ratio H2CO3 : HCO3 = 1 : 15, maka kemungkinan anjing mengalami gangguan:',
  o:['Alkalosis respiratorik','Metabolik alkalosis','Metabolik asidosis','Asidosis respiratorik'],
  a:2,
  e:'Rasio normal H2CO3:HCO3 adalah 1:20. Rasio 1:15 berarti **HCO3 menurun** → **asidosis metabolik**.',
  w:['Alkalosis respiratorik menurunkan H2CO3.','Metabolik alkalosis menaikkan HCO3.','Benar — HCO3 turun = asidosis metabolik.','Asidosis respiratorik menaikkan H2CO3.']
},
vomit_alkalosis:{
  t:'Asam-Basa',
  q:'Anjing Poodle muntah hebat 3 hari, dehidrasi, Na 150, Cl 88, K 3,0, pH 7,54, HCO3 36. Diagnosis yang paling sesuai:',
  o:['Alkalosis metabolik akibat kehilangan H+ lambung','Asidosis metabolik dengan kompensasi respiratorik','Alkalosis respiratorik akibat hiperventilasi','Asidosis metabolik dengan anion gap tinggi'],
  a:0,
  e:'Muntah kehilangan **H+ dan Cl−** → alkalosis metabolik (pH dan HCO3 tinggi, Cl dan K rendah), disertai dehidrasi.',
  w:['Benar — kehilangan H+ lambung = alkalosis metabolik.','pH tinggi, bukan asidosis.','PaCO2 tidak menurun primer di sini.','Anion gap tidak tinggi.']
},
ckd_asidosis:{
  t:'Asam-Basa',
  q:'Kucing gagal ginjal kronis: pH 7,18, HCO3 13, PaCO2 28, anion gap meningkat, K 5,8. Gangguan yang paling mungkin:',
  o:['Asidosis metabolik high-anion gap dengan kompensasi respiratorik','Alkalosis metabolik dengan hiperkalemia sekunder','Asidosis respiratorik berat','Asidosis metabolik normal anion gap'],
  a:0,
  e:'Retensi asam uremik menaikkan **anion gap** dan menurunkan HCO3 → asidosis metabolik high-AG. PaCO2 rendah menunjukkan **kompensasi respiratorik** (hiperventilasi).',
  w:['Benar — high AG + kompensasi napas.','pH rendah, bukan alkalosis.','PaCO2 rendah, bukan asidosis respiratorik.','Anion gap meningkat, bukan normal.']
},
diare_normal_ag:{
  t:'Asam-Basa',
  q:'Labrador diare hebat 5 hari: Na 142, Cl 118, HCO3 13, pH 7,22, anion gap normal, K 3,1. Gangguan paling tepat:',
  o:['Mixed metabolic alkalosis + acidosis','Alkalosis respiratorik','Asidosis metabolik normal anion gap','Asidosis metabolik high-anion gap akibat laktat'],
  a:2,
  e:'Kehilangan **bikarbonat** lewat diare menurunkan HCO3 tanpa menaikkan anion gap → **asidosis metabolik normal anion gap** (hiperkloremik).',
  w:['Tidak ada alkalosis dominan.','pH rendah menandakan asidosis.','Benar — HCO3 rendah, AG normal, Cl tinggi.','AG normal, bukan high.']
},
diuretik_alkalosis:{
  t:'Asam-Basa',
  q:'Kucing gagal jantung kongestif dengan diuretik jangka panjang: pH 7,55, HCO3 tinggi, K rendah, Cl rendah. Mekanisme utama gangguan asam-basa:',
  o:['Kehilangan bikarbonat renal','Peningkatan retensi klorida','Kehilangan Cl− dan K+ menyebabkan alkalosis metabolik','Retensi CO2 karena hipoventilasi'],
  a:2,
  e:'Diuretik loop menyebabkan kehilangan **Cl−, K+, dan H+** → **alkalosis metabolik** hipokloremik/hipokalemik.',
  w:['Bikarbonat justru meningkat.','Klorida rendah, bukan retensi.','Benar — kehilangan Cl/K → alkalosis metabolik.','CO2 tidak retensi.']
},
efusi_asidosis_resp:{
  t:'Asam-Basa',
  q:'Kucing dengan efusi pleura, napas cepat: pH 7,28, PaCO2 55, HCO3 25, Na 148, Cl 110. Interpretasi terdekat:',
  o:['Asidosis respiratorik kronis dengan kompensasi metabolik','Asidosis metabolik murni','Mixed asidosis respiratorik + metabolik','Asidosis respiratorik akut'],
  a:3,
  e:'PaCO2 tinggi dengan HCO3 masih normal (25) dan pH rendah menunjukkan **asidosis respiratorik akut**; kompensasi metabolik belum terjadi (butuh beberapa hari).',
  w:['Kronis akan disertai HCO3 meningkat sebagai kompensasi.','HCO3 normal, bukan asidosis metabolik.','Tidak ada komponen metabolik.','Benar — akut, kompensasi belum ada.']
},

/* ---------------- EFUSI ---------------- */
efusi_sel_kecuali:{
  t:'Efusi',
  q:'Berikut ini merupakan sel-sel yang dapat ditemukan dalam cairan efusi, kecuali:',
  o:['Makrofag','Mesotelial','Limfosit','Osteoblast','Sel tumor'],
  a:3,
  e:'Cairan efusi dapat mengandung makrofag, sel mesotelial, limfosit, neutrofil, dan sel tumor. **Osteoblast** berasal dari tulang, bukan rongga tubuh.',
  w:['Makrofag umum di efusi.','Sel mesotelial melapisi rongga.','Limfosit umum di efusi.','Benar sebagai pengecualian.','Sel tumor dapat ditemukan.']
},
mesotelial_lokasi:{
  t:'Efusi',
  q:'Sel mesotelial dapat ditemukan pada lokasi berikut, kecuali:',
  o:['Perikardium','Perineum','Pleura','Peritoneum'],
  a:1,
  e:'Sel mesotelial melapisi **pleura, peritoneum, dan perikardium**. Perineum adalah area kulit/perineal, bukan rongga bersel mesotelial.',
  w:['Perikardium memiliki mesotel.','Benar sebagai pengecualian — perineum bukan rongga mesotelial.','Pleura memiliki mesotel.','Peritoneum memiliki mesotel.']
},
fip_efusi:{
  t:'Efusi',
  q:'Salah satu karakteristik efusi pada kasus FIP adalah:',
  o:['Hemoragik','Kental, kuning kehijauan, keruh dengan fibrin','Merupakan transudat','Neutrofil degenerasi'],
  a:1,
  e:'Efusi FIP khas berupa **eksudat kental, kuning kehijauan, keruh, kaya fibrin**, dengan neutrofil non-degeneratif dan protein tinggi.',
  w:['Hemoragik bukan ciri khas FIP.','Benar — kental, kuning kehijauan, berfibrin.','FIP menghasilkan eksudat, bukan transudat.','Neutrofilnya non-degeneratif.']
},
transudat_modifikasi:{
  t:'Efusi',
  q:'Berikut ini bukan merupakan transudat modifikasi:',
  o:['Peritonitis','Ascites','Chylothorax','Pseudochylus effusion'],
  a:0,
  e:'Transudat modifikasi (protein lebih tinggi dari transudat murni) meliputi asites kardiogenik, kilotoraks, dan efusi pseudokilus. **Peritonitis menghasilkan eksudat** karena inflamasi.',
  w:['Benar sebagai pengecualian — peritonitis = eksudat.','Asites dapat berupa transudat modifikasi.','Kilotoraks termasuk transudat modifikasi.','Efusi pseudokilus termasuk transudat modifikasi.']
},
pandy:{
  t:'Efusi',
  q:'Pandy test merupakan pengujian untuk:',
  o:['Menentukan adanya pendarahan dalam cairan efusi','Melihat viskositas cairan efusi','Melihat ada atau tidaknya protein (globulin) dalam cairan cerebrospinal','Membedakan eksudat dan transudat'],
  a:2,
  e:'**Pandy test** memakai asam karbol untuk mendeteksi **globulin** dalam cairan serebrospinal; hasil positif berupa kekeruhan.',
  w:['Perdarahan dinilai dari eritrosit.','Viskositas bukan tujuan Pandy.','Benar — Pandy mendeteksi globulin CSF.','Pandy bukan uji utama eksudat/transudat.']
},
eksudat_ciri:{
  t:'Efusi',
  q:'Ciri-ciri cairan eksudat adalah:',
  o:['Ditemukan sel mesothelial','Ditemukan neutrofil, limfosit, makrofag','BJ <1,017 dan protein <3 g/dL','Berwarna jernih dan biasanya tidak ada bakteri'],
  a:1,
  e:'Eksudat kaya **sel inflamasi (neutrofil, limfosit, makrofag)**, protein >3 g/dL, BJ >1,017, sering keruh dan mengandung bakteri.',
  w:['Sel mesotelial juga ada di transudat.','Benar — eksudat kaya sel inflamasi.','Itu kriteria transudat.','Eksudat biasanya keruh, bisa ada bakteri.']
},
makrofag_eritrosit:{
  t:'Efusi',
  q:'Apabila dalam apus sitologi cairan efusi ditemukan makrofag yang memfagositosis eritrosit, menandakan adanya:',
  o:['Hemoragi yang bersifat kronis (lama)','Hemoragi yang terjadi bersifat akut','Anemia regeneratif','Anemia non-regeneratif'],
  a:0,
  e:'Makrofag yang sudah memfagosit eritrosit (eritrofagositosis) menunjukkan **perdarahan lama/kronis**; pada perdarahan akut eritrosit masih bebas.',
  w:['Benar — eritrofagositosis = perdarahan kronis.','Akut belum ada fagositosis.','Ini temuan lokal rongga, bukan anemia.','Bukan penanda anemia non-regeneratif.']
},
csf_keruh:{
  t:'Efusi',
  q:'Sel-sel yang ditemukan dalam cairan cerebrospinal biasanya ... menyebabkan cairan berwarna keruh:',
  o:['>500/uL','<500/uL','Berisi sel plasma','Tidak ditemukan sel apapun'],
  a:0,
  e:'CSF normal sangat jernih dengan <5 sel/µL. **Pleositosis >500 sel/µL** membuat CSF tampak keruh.',
  w:['Benar — >500/µL menyebabkan kekeruhan.','<500/µL masih bisa jernih.','Sel plasma tidak menentukan kekeruhan.','Tanpa sel justru jernih.']
},
fip_sel:{
  t:'Efusi',
  q:'Kucing yang mengalami feline infectious peritonitis (FIP), sel yang dominan ditemukan dalam cairan peritoneum adalah:',
  o:['Neutrofil non-degeneratif','Neutrofil','Neutrofil degeneratif','Eosinofil'],
  a:0,
  e:'Efusi FIP didominasi **neutrofil non-degeneratif** dengan protein tinggi, khas eksudat steril imunologis.',
  w:['Benar — neutrofil non-degeneratif dominan.','Terlalu umum.','Degeneratif lebih ke infeksi bakteri.','Eosinofil bukan dominan pada FIP.']
},

/* ---------------- SITOLOGI ---------------- */
sitologi_definisi:{
  t:'Sitologi',
  q:'Apa definisi sitologi?',
  o:['Ilmu yang mempelajari struktur organ tubuh','Analisis kimia darah','Ilmu yang mempelajari jaringan tubuh','Teknik bedah untuk mengidentifikasi tumor','Pemeriksaan mikroskopis sel'],
  a:4,
  e:'Sitologi adalah **pemeriksaan mikroskopis sel** yang dikumpulkan dari jaringan/cairan, bukan pemeriksaan jaringan utuh (itu histologi).',
  w:['Struktur organ = anatomi.','Kimia darah = biokimia klinik.','Jaringan tubuh = histologi.','Sitologi bukan tindakan bedah.','Benar — evaluasi sel secara mikroskopis.']
},
sitologi_keuntungan:{
  t:'Sitologi',
  q:'Keuntungan dari penggunaan sitologi adalah, kecuali:',
  o:['Cepat dan mudah dilakukan','Dapat membantu memilih prosedur diagnostik selanjutnya','Memiliki risiko kecil terhadap pasien','Biayanya mahal','Hasilnya bisa digunakan untuk prognosis'],
  a:3,
  e:'Sitologi **cepat, minim invasif, murah**, dan membantu menentukan langkah diagnostik. Pernyataan "biayanya mahal" adalah pengecualian yang salah.',
  w:['Sitologi memang cepat.','Membantu memilih prosedur lanjutan.','Risiko kecil.','Benar sebagai pengecualian — sitologi relatif murah.','Dapat memberi informasi prognosis.']
},
fna_kelemahan:{
  t:'Sitologi',
  q:'Apa kelemahan utama dari aspirasi jarum halus (FNA)?',
  o:['Prosedur yang kompleks','Menggunakan jarum terlalu besar','Memerlukan peralatan mahal','Risiko tinggi bagi pasien','Sel yang diperoleh mungkin sedikit'],
  a:4,
  e:'Kelemahan FNA adalah jumlah sel yang didapat **sedikit** dan tidak menunjukkan arsitektur jaringan, sehingga kadang tidak diagnostik.',
  w:['FNA justru sederhana.','FNA memakai jarum halus (22–25G).','Peralatan murah.','Risiko rendah.','Benar — sel sedikit.']
},
massa_padat:{
  t:'Sitologi',
  q:'Teknik apa yang paling disarankan untuk mengambil sampel dari massa padat?',
  o:['Vaginal wall technique','Fine Needle Aspirate (FNA)','Solid mass imprinting','Nasal flush','Thoracocentesis'],
  a:1,
  e:'Massa padat paling sering disampling dengan **FNA** karena minimal invasif dan menghasilkan sel dari dalam massa.',
  w:['Vaginal wall untuk sitologi vagina.','Benar — FNA untuk massa padat.','Imprint hanya untuk permukaan massa.','Nasal flush untuk rongga hidung.','Thoracocentesis untuk cairan pleura.']
},
imprint:{
  t:'Sitologi',
  q:'Apa keuntungan dari teknik imprints pada sitologi?',
  o:['Meminimalisir kontaminasi','Dapat digunakan untuk jaringan superfisial dan internal','Mengumpulkan banyak sel','Mudah dikoleksi','Mengurangi risiko komplikasi'],
  a:2,
  e:'Imprint (touch prep) menempelkan permukaan jaringan ke kaca dan **mengumpulkan banyak sel** dengan cepat; teknik ini terbatas untuk jaringan yang dapat diakses.',
  w:['Kontaminasi tetap bisa terjadi.','Imprint terutama untuk permukaan, bukan organ internal.','Benar — banyak sel terkumpul.','Mudah, tetapi keunggulan utamanya jumlah sel.','Bukan keunggulan utama.']
},
abdominocentesis:{
  t:'Sitologi',
  q:'Teknik apa yang digunakan untuk mengumpulkan cairan dari rongga perut?',
  o:['FNA','Abdominocentesis','Cerebrospinal fluid analysis','Thoracocentesis','Vaginal smear'],
  a:1,
  e:'**Abdominocentesis** adalah pungsi rongga abdomen untuk mengumpulkan cairan asites/efusi.',
  w:['FNA mengambil sel dari massa.','Benar — pungsi abdomen.','CSA untuk cairan spinal.','Thoracocentesis untuk rongga dada.','Vaginal smear untuk sitologi vagina.']
},
sinovial:{
  t:'Sitologi',
  q:'Teknik apa yang paling cocok untuk mengevaluasi cairan sinovial?',
  o:['FNA','Synovial fluid analysis','Nasal flush','Thoracocentesis','Vaginal wall technique'],
  a:1,
  e:'Cairan sendi dievaluasi dengan **analisis cairan sinovial** (arthrocentesis): volume, warna, kekentalan, sel, dan protein.',
  w:['FNA untuk massa.','Benar — analisis cairan sinovial.','Nasal flush untuk hidung.','Thoracocentesis untuk pleura.','Vaginal wall untuk vagina.']
},
sitologi_buruk:{
  t:'Sitologi',
  q:'Faktor apa yang bisa menyebabkan hasil sitologi buruk?',
  o:['Semua jawaban benar','Ukuran jarum yang terlalu kecil','Kontaminasi darah','Terlalu banyak negatif tekanan','Jumlah sel yang rendah'],
  a:0,
  e:'Hasil sitologi buruk dapat disebabkan **jarum terlalu kecil, kontaminasi darah, tekanan negatif berlebih, dan sel sedikit** — semuanya mengganggu evaluasi.',
  w:['Benar — semua faktor tersebut berpengaruh.','Jarum kecil memberi sel sedikit.','Darah mengaburkan sel.','Tekanan berlebih merusak sel.','Sel sedikit tidak representatif.']
},
non_aspirasi:{
  t:'Sitologi',
  q:'Kapan teknik non-aspirasi lebih baik digunakan dalam FNA?',
  o:['Saat massa sulit untuk diaspirasi','Saat menghindari penggunaan jarum','Saat massa terlalu besar','Saat sel yang diperoleh sangat banyak','Saat mengumpulkan sel dari organ dalam'],
  a:0,
  e:'Teknik non-aspirasi dipakai bila massa **sulit diaspirasi** (padat/fibrotik) atau mudah berdarah; jarum dimasukkan tanpa tarikan lalu sel didorong ke kaca.',
  w:['Benar — massa sulit diaspirasi.','Tetap memakai jarum.','Ukuran massa bukan alasan utama.','Sel banyak justru tidak perlu non-aspirasi.','Organ dalam bukan indikasi utama.']
},
squash:{
  t:'Sitologi',
  q:'Apa tujuan dari teknik "squash preparation" pada sitologi?',
  o:['Menghapus sel abnormal','Memisahkan darah dari sampel','Menyebarkan sel untuk evaluasi','Mencegah kontaminasi','Membentuk struktur jaringan'],
  a:2,
  e:'Squash preparation menyebarkan sel di antara dua kaca agar diperoleh **lapisan sel tipis** yang mudah dievaluasi.',
  w:['Squash tidak menghapus sel.','Bukan untuk memisahkan darah.','Benar — menyebarkan sel untuk evaluasi.','Squash bukan tindakan aseptik.','Squash justru merusak arsitektur jaringan.']
}
});
