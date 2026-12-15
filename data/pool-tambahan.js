/* ============================================================
   POOL TAMBAHAN — soal yang hanya muncul sekali + soal multi
   ============================================================ */
window.IMUP = window.IMUP || {};
IMUP.pool = IMUP.pool || {};
Object.assign(IMUP.pool, {

enzimologi_peran:{
  t:'Hati',
  q:'Enzimologi klinik mempunyai peran dalam diagnostik, karena fungsinya sebagai:',
  o:['Memonitor aktivitas penyakit','Semua pernyataan benar','Biomarker dalam diagnosis penyakit','Evaluasi respon pengobatan'],
  a:1,
  e:'Enzim klinik berperan sebagai **biomarker diagnosis, pemantau aktivitas penyakit, dan evaluasi respons terapi**. Ketiganya benar.',
  w:['Monitoring adalah salah satu perannya.','Benar — semua pernyataan tepat.','Biomarker diagnosis termasuk.','Evaluasi terapi termasuk.']
},
enzim_hati_hewan_besar:{
  t:'Hati',
  q:'Enzim yang paling spesifik untuk hati pada hewan besar adalah:',
  o:['SGPT (ALT)','SDH','ALP','SGOT (AST)'],
  a:1,
  e:'Pada ruminansia dan kuda, **SDH** lebih spesifik untuk kerusakan hepatoseluler; ALT kurang sensitif/spesifik pada hewan besar.',
  w:['ALT kurang sensitif pada hewan besar.','Benar — SDH penanda hati hewan besar.','ALP juga berasal dari tulang/usus.','AST juga berasal dari otot.']
},
antikoagulan_kalsium:{
  t:'Eritrosit',
  q:'Antikoagulan yang cocok dipakai untuk pemeriksaan konsentrasi kalsium darah adalah:',
  o:['Lithium heparin','Natrium sitrat','Magnesium sulfat','Sodium fluoride'],
  a:0,
  e:'**Lithium heparin** tidak mengikat kalsium, sehingga kadar kalsium darah tetap terukur. EDTA dan sitrat mengikat kalsium sehingga tidak cocok.',
  w:['Benar — heparin tidak mengikat kalsium.','Sitrat mengikat kalsium.','Magnesium sulfat bukan antikoagulan rutin.','Fluorida mengganggu beberapa uji.']
},
kuda_urin_normal:{
  t:'Urinalisis',
  q:'Pernyataan yang paling tepat tentang urin adalah:',
  o:['Ruminansia dan unggas sama-sama menghasilkan asam urat sehingga BUN tidak relevan','Urea merupakan produk metabolisme otot sehingga aktivitas berat menaikkan BUN','Kuda normal dapat memiliki kristal urat dan mucus dalam urinnya','Hewan kurus atau tua dapat memiliki kadar kreatinin yang rendah'],
  a:2,
  e:'Kuda normal memang dapat menunjukkan **kristal urat dan mukus** dalam urin. Unggas menghasilkan asam urat, tetapi ruminansia menghasilkan urea (BUN relevan); urea berasal dari metabolisme protein, bukan otot.',
  w:['Ruminansia menghasilkan urea, bukan asam urat.','Urea berasal dari metabolisme protein hati.','Benar — kuda normal boleh ada kristal urat dan mukus.','Pernyataan ini juga benar secara fisiologi, tetapi yang dimaksud soal adalah urin kuda.']
},
asidosis_multi:{
  t:'Asam-Basa',
  q:'Penjelasan yang paling tepat untuk kasus metabolik asidosis adalah (pada file asli jawaban bisa lebih dari satu):',
  o:['Kompensasi yang timbul adalah hipoventilasi untuk menahan karbondioksida','Kompensasi yang timbul adalah hiperventilasi untuk menghembuskan karbon dioksida','Terjadi peningkatan asam karbonat','Terjadi penurunan ion bikarbonat'],
  a:[1,3],
  m:true,
  e:'Metabolik asidosis ditandai **penurunan HCO3** dan dikompensasi dengan **hiperventilasi** untuk membuang CO2. Asam karbonat tidak meningkat (itu asidosis respiratorik).',
  w:['Hipoventilasi justru memperburuk asidosis.','Benar — hiperventilasi menurunkan CO2.','Asam karbonat meningkat pada asidosis respiratorik.','Benar — bikarbonat menurun.']
},
enzim_hati_multi:{
  t:'Hati',
  q:'Enzim yang dapat diukur aktivitasnya untuk mendeteksi kerusakan sel hati adalah (pada file asli jawaban bisa lebih dari satu):',
  o:['Serum Alkaline Phosphatase (SAP)','Alanine Amino Transferase (ALT)','Sorbitol Dehydrogenase (SDH)','Aspartate Transaminase (AST)'],
  a:[0,1,2,3],
  m:true,
  e:'ALT, AST, SDH, dan ALP dapat meningkat pada kerusakan/penyakit hati. **ALT dan SDH** paling mencerminkan kerusakan hepatoseluler; ALP lebih ke kolestasis; AST juga dari otot.',
  w:['ALP meningkat pada kolestasis/kerusakan hati.','Benar — ALT penanda hepatoseluler.','Benar — SDH spesifik hepatoseluler.','Benar — AST dapat meningkat pada kerusakan hati.']
},
urea_kreatinin_bj:{
  t:'Ginjal',
  q:'Hubungan antara berat jenis urin, konsentrasi urea dan kreatinin serum; pernyataan yang benar adalah:',
  o:['Bila perbandingan urea dengan kreatinin serum lebih kecil dari berat jenis urin, penyebabnya prerenal yang berlanjut ke ginjal','Bila BJ urin anjing 1,030 dan perbandingan ureum:kreatinin serum 1, kemungkinan karena penyakit hati','Bila BJ urin kuda 1,025 dan perbandingan ureum:kreatinin 1,5, dapat disimpulkan gangguan ginjal','Bila BJ urin kucing 1,035 dan perbandingan ureum:kreatinin 1,5, dapat disimpulkan penyakit ginjal sebagai penyebab utama','Bila perbandingan urea dengan kreatinin serum lebih besar dari berat jenis urin, penyebabnya prerenal yang selanjutnya berpengaruh ke ginjal'],
  a:4,
  e:'Pada azotemia pre-renal, **BUN meningkat lebih besar daripada kreatinin** sehingga rasio urea:kreatinin melebihi angka berat jenis urin; urin juga masih terkonsentrasi.',
  w:['Arah perbandingan terbalik.','Rasio 1 dengan BJ tinggi tidak menunjukkan penyakit hati.','BJ 1,025 pada kuda belum tentu gangguan ginjal.','BJ 1,035 justru menunjukkan ginjal mampu memekatkan.','Benar — rasio urea/kreatinin tinggi = pre-renal.']
},
enzim_otot_multi:{
  t:'Otot',
  q:'Enzim yang dapat diukur aktivitasnya untuk menguji fungsi otot adalah (pada file asli jawaban bisa lebih dari satu):',
  o:['Aspartate Transaminase (AST)','Lactic dehydrogenase (LDH)','Serum Alkaline Phosphatase (SAP)','Creatine Phosphokinase (CPK)'],
  a:[0,1,3],
  m:true,
  e:'Penanda otot: **AST, LDH, dan CPK**. SAP/ALP bukan enzim otot, melainkan penanda bilier/tulang.',
  w:['Benar — AST terdapat di otot.','Benar — LDH meningkat pada kerusakan otot.','SAP bukan penanda otot.','Benar — CPK paling spesifik otot.']
}
});
