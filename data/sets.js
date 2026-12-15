/* ============================================================
   SET SOAL PER TAHUN + KONTEN ANALISIS
   Setiap set mereferensikan soal asli dari file tahun tersebut.
   ============================================================ */
window.IMUP = window.IMUP || {};

IMUP.sets = [
  {
    id:'2018', year:2018, label:'UAS 2018', src:'utama',
    title:'UAS Patologi Klinik 2018',
    desc:'40 soal pilihan ganda: enzim hati, bilirubin, urinalisis, asam-basa, pankreas, dan hematologi dasar.',
    ids:['glukosa_kecuali','hiperfibrinogen_kecuali','urin_pengawet','urin_volume_sg','fip_sel','isoenzim','van_den_bergh','asidosis_urin','silinder_aki','conjugated_kecuali','enzim_substrat','hematuria_hemoglobinuria','hati_fungsi_kecuali','obstruksi_alp','kation','keton_bukan','resp_alkalosis_kompensasi','direct_40s','pk_kecuali','fasiolasis_sdh','hemolisis_bili','keton_nitroprusid','hipertonik','ascites_transudat','buffer_bikarbonat','alp_hidrolase','lipase_indikator','tpp_fibrinogen','hemoglobin_besi','urin_koleksi_darah','diare_asidosis','otot_enzim_kecuali','urin_basa_kecuali','lepto_bili','leukosit_urin_kecuali','enzimologi_peran','enzim_interpretasi','urin_segera','pankreas_endokrin','dm_stadium2']
  },
  {
    id:'2020', year:2020, label:'UAS 2020', src:'utama',
    title:'UAS Patologi Klinik 2020',
    desc:'40 soal dengan pola yang mirip 2018–2021: banyak soal "warisan" yang diulang, plus urinalisis dan ginjal.',
    ids:['hematuria_hemoglobinuria','silinder_aki','hipertonik','resp_alkalosis_kompensasi','fasiolasis_sdh','hemolisis_bili','urin_volume_sg','enzim_substrat','kation','urin_koleksi_darah','urin_basa_kecuali','pankreas_endokrin','urin_pengawet','isoenzim','buffer_bikarbonat','diare_asidosis','fip_sel','enzimologi_peran','keton_nitroprusid','lepto_bili','alp_hidrolase','tpp_fibrinogen','hati_fungsi_kecuali','keton_bukan','van_den_bergh','otot_enzim_kecuali','lipase_indikator','ascites_transudat','obstruksi_alp','dm_stadium2','hiperfibrinogen_kecuali','enzim_interpretasi','asidosis_urin','hemoglobin_besi','conjugated_kecuali','urin_segera','leukosit_urin_kecuali','glukosa_kecuali','pk_kecuali','direct_40s']
  },
  {
    id:'2021', year:2021, label:'UAS 2021', src:'utama',
    title:'UAS Patologi Klinik 2021',
    desc:'36 soal (nomor 11 tidak ada di file sumber). Fokus bilirubin, enzim hati, asam-basa, dan urinalisis.',
    note:'File sumber tidak memuat nomor 11; total 36 soal.',
    ids:['hati_fungsi_kecuali','hemolisis_bili','hemoglobin_besi','conjugated_kecuali','otot_enzim_kecuali','enzimologi_peran','alp_hidrolase','van_den_bergh','direct_40s','asidosis_urin','isoenzim','enzim_substrat','hipertonik','diare_asidosis','resp_alkalosis_kompensasi','hematuria_hemoglobinuria','buffer_bikarbonat','kation','urin_basa_kecuali','urin_segera','leukosit_urin_kecuali','urin_koleksi_darah','urin_volume_sg','silinder_aki','fasiolasis_sdh','lepto_bili','fip_sel','pk_kecuali','enzim_interpretasi','obstruksi_alp','hiperfibrinogen_kecuali','tpp_fibrinogen','ascites_transudat','urin_pengawet','keton_bukan','keton_nitroprusid']
  },
  {
    id:'2022', year:2022, label:'UAS 2022', src:'utama',
    title:'UAS Patologi Klinik 2022',
    desc:'59 soal (nomor 41 tidak ada di file sumber), termasuk urinalisis lanjutan (fanconi, UP/UCr, sedimen) dan 3 soal multi-jawaban.',
    note:'Nomor 41 tidak ada di file sumber. Soal 29–31 aslinya boleh lebih dari satu jawaban.',
    ids:['isoenzim','enzim_substrat','alp_hidrolase','van_den_bergh','direct_40s','conjugated_kecuali','otot_enzim_kecuali','enzimologi_peran','hati_fungsi_kecuali','hemolisis_bili','hemoglobin_besi','hiperfibrinogen_kecuali','tpp_fibrinogen','ascites_transudat','obstruksi_alp','fasiolasis_sdh','lepto_bili','fip_sel','hati_deteksi_kecuali','hati_unit_kecuali','bili_tak_terikat','bili_terikat','bili_asaldari','ikterus_prehepatik','indeks_ikterus','sgpt_hitung','bili_albumin','ikterus_posthepatik','asidosis_multi','enzim_hati_multi','enzim_otot_multi','kation','buffer_bikarbonat','pankreas_endokrin','hipertonik','diare_asidosis','glukosa_kecuali','resp_alkalosis_kompensasi','asidosis_urin','lipase_indikator','isoenzim','van_den_bergh','direct_40s','conjugated_kecuali','hemolisis_bili','tpp_fibrinogen','rasio_115','enzim_interpretasi','fasiolasis_sdh','resp_alkalosis_kompensasi','urea_kreatinin_bj','fanconi','urin_syarat','urin_kimiawi','ketosis_sekunder','proteinuria_kecuali','up_ucr','urin_normal','sedimen_transisional_kecuali']
  },
  {
    id:'2023', year:2023, label:'UAS 2023', src:'utama',
    title:'UAS Patologi Klinik 2023',
    desc:'49 soal (nomor 47 tidak ada di file sumber): enzim & bilirubin, asam-basa, pankreas, plus soal efusi/sitologi.',
    note:'Nomor 47 tidak tercantum di file sumber.',
    ids:['isoenzim','enzim_substrat','alp_hidrolase','van_den_bergh','direct_40s','conjugated_kecuali','otot_enzim_kecuali','enzimologi_peran','hati_fungsi_kecuali','hemolisis_bili','hemoglobin_besi','hiperfibrinogen_kecuali','tpp_fibrinogen','ascites_transudat','pk_kecuali','enzim_interpretasi','obstruksi_alp','fasiolasis_sdh','lepto_bili','fip_sel','hati_deteksi_kecuali','hati_unit_kecuali','bili_tak_terikat','bili_terikat','bili_asaldari','ikterus_prehepatik','indeks_ikterus','sgpt_hitung','bili_albumin','ikterus_posthepatik','kation','buffer_bikarbonat','pankreas_endokrin','hipertonik','diare_asidosis','glukosa_kecuali','resp_alkalosis_kompensasi','asidosis_urin','lipase_indikator','dm_stadium2','efusi_sel_kecuali','mesotelial_lokasi','kreatinin_asal','fip_efusi','transudat_modifikasi','csf_keruh','pandy','eksudat_ciri','makrofag_eritrosit']
  },
  {
    id:'2024-uas', year:2024, label:'UAS 2024', src:'utama',
    title:'UAS Patologi Klinik 2024',
    desc:'50 soal UAS: asam-basa, pankreas, efusi, enzim hati, leukogram, dan imunologi dasar.',
    ids:['kation','buffer_bikarbonat','pankreas_endokrin','hipertonik','diare_asidosis','glukosa_kecuali','resp_alkalosis_kompensasi','asidosis_urin','lipase_indikator','dm_stadium2','efusi_sel_kecuali','mesotelial_lokasi','fip_efusi','transudat_modifikasi','pandy','eksudat_ciri','makrofag_eritrosit','isoenzim','enzim_substrat','alp_hidrolase','van_den_bergh','direct_40s','conjugated_kecuali','otot_enzim_kecuali','enzimologi_peran','hati_fungsi_kecuali','hemolisis_bili','hemoglobin_besi','hiperfibrinogen_kecuali','tpp_fibrinogen','ascites_transudat','pk_kecuali','enzim_interpretasi','obstruksi_alp','fasiolasis_sdh','lepto_bili','fip_sel','enzim_hati_hewan_besar','antikoagulan_kalsium','b_plasma','sapi_leukogram','limfosit_turunan_kecuali','anemia_neoplasia','limfosit_t_kecuali','serum_cara','eosinofilia_kecuali','neutrofilia_bakteri','monositosis_kecuali','esr','kortison_transfusi']
  },
  {
    id:'2024-uts', year:2024, label:'UTS 2024', src:'utama',
    title:'UTS Patologi Klinik 2024',
    desc:'40 soal UTS: hematologi (MCV/MCHC, EDTA, transfusi) dan urinalisis + dasar sitologi.',
    ids:['mcv_faktor','esr','giemsa','eritrosit_abnormal_kecuali','serum_cara','mchc_faktor','edta_kecuali','heparin_sifat','b12_folat','anemia_awal','donor_kecuali','kantong_cpda','cryoprecipitate','dea4','persian_b','domestik_a','transfusi_imun','transfusi_nonimun','whole_blood_10kg','prbc_5kg','urin_pengawet','keton_bukan','keton_nitroprusid','urin_koleksi_darah','urin_volume_sg','silinder_aki','urin_basa_kecuali','urin_segera','leukosit_urin_kecuali','hematuria_hemoglobinuria','squash','sitologi_definisi','sitologi_keuntungan','fna_kelemahan','massa_padat','imprint','abdominocentesis','sinovial','sitologi_buruk','non_aspirasi']
  },
  {
    id:'2025', year:2025, label:'UAS 2025', src:'utama',
    title:'UAS Patologi Klinik 2025',
    desc:'50 soal paling baru: 10 imunologi, pankreas kasus, asam-basa dengan data lab, anemia, otot, hati, dan ginjal.',
    ids:['b_plasma','apc_mhc','il1_pirogen','nk_sel','ifn_gamma','dendritik','epiteloid','m2_makrofag','granuloma_kasus','sitokin_sistemik','epi_mekanisme','pankreatitis_fibrosis','kucing_pankreatitis','epi_kobalamin','tripsinogen','vomit_alkalosis','ckd_asidosis','diare_normal_ag','diuretik_alkalosis','efusi_asidosis_resp','mac_hypo_regen','mchc_artefak','kuda_nonregen','hemolisis_24jam','baso_stippling','mikrositik_besi','nrbc','polikromasia','normo_persisten','makro_tanpa_polikrom','ck_ast_aktif','rhabdo_ginjal','myoglobinuria_combo','albumin_kolesterol','alt_alp','ruminansia_ikterus','pss','alt_ast_fungsi','amonia','sba','kreatinin_tinggi_kecuali','prerenal_kecuali','renal_sebab','postrenal_kecuali','ginjal_cidera_berulang','sdma_kecuali','kuda_urin_normal','glomerulonefritis_protein','ginjal_metode_kecuali','hidronefrosis']
  },
  {
    id:'tambahan', year:2023, label:'Tambahan', src:'tambahan',
    title:'Kumpulan Soal Tambahan',
    desc:'Soal urin, hematologi, dan leukosit dari file "tambahan" — bagus untuk latihan cepat di sela-sela.',
    ids:['leukosit_urin_kecuali','giemsa','monosit_kecuali','eosinofil_kecuali','kortikosteroid_kecuali','neutrofilia_fisiologis_salah','leukopenia_virus_kecuali','limfokin_lisis','sapi_leukogram','b_plasma','limfosit_turunan_kecuali','eosinofilia_kecuali','limfosit_t_kecuali','neutrofilia_bakteri','monositosis_kecuali','esr']
  },
  {
    id:'prediksi-2026', year:2026, label:'Prediksi 2026', src:'prediksi',
    title:'100 Soal Prediksi UAS 2026',
    desc:'Soal orisinal bergaya UAS 2025: kasus dengan data lab, distraktor seimbang, dan pembahasan tiap opsi.',
    ids:[
      'pr1','pr2','pr3','pr4','pr5','pr6','pr7','pr8','pr9','pr10','pr11','pr12','pr13','pr14','pr15','pr16',
      'pr17','pr18','pr19','pr20','pr21','pr22','pr23','pr24','pr25','pr26','pr27','pr28',
      'pr29','pr30','pr31','pr32','pr33','pr34','pr35','pr36','pr37','pr38','pr39','pr40','pr41','pr42','pr43','pr44',
      'pr45','pr46','pr47','pr48','pr49','pr50','pr51','pr52','pr53','pr54','pr55','pr56','pr57','pr58','pr59','pr60',
      'pr61','pr62','pr63','pr64','pr65','pr66','pr67','pr68','pr69','pr70','pr71','pr72',
      'pr73','pr74','pr75','pr76','pr77','pr78','pr79','pr80','pr81','pr82','pr83','pr84','pr85','pr86',
      'pr87','pr88','pr89','pr90','pr91','pr92','pr93','pr94','pr95','pr96','pr97','pr98','pr99','pr100'
    ]
  },
  {
    id:'kasus-2026', year:2026, label:'Kasus 2026', src:'prediksi',
    title:'50 Soal Kasus Prediksi 2026',
    desc:'50 vignette kasus: 21 soal diadaptasi dari contoh kasus materi (diare, hiperventilasi, sepsis, ikterus obstruktif, PSS, lipidosis hati), 29 kasus baru bergaya UAS.',
    ids:[
      'ks01','ks02','ks03','ks04','ks05','ks06','ks07','ks08','ks09','ks10',
      'ks11','ks12','ks13','ks14','ks15','ks16','ks17','ks18','ks19','ks20',
      'ks21','ks22','ks23','ks24','ks25','ks26','ks27','ks28','ks29','ks30',
      'ks31','ks32','ks33','ks34','ks35','ks36','ks37','ks38','ks39','ks40',
      'ks41','ks42','ks43','ks44','ks45','ks46','ks47','ks48','ks49','ks50'
    ]
  }
];

/* ---------------- analisis tipe soal ---------------- */
IMUP.analysis = {
  insights:[
    {icon:'i-chart', title:'Makin ke sini makin kasus', text:'2023–2025 bergeser dari hafalan definisi ke vignette dengan data lab. 2025 hampir seluruhnya kasus.'},
    {icon:'i-flask', title:'7 blok materi resmi', text:'Eritrosit, Leukosit, Ginjal, Hati, Otot, Pankreas, dan Asam-Basa. Imunologi tetap muncul di 2025.'},
    {icon:'i-spark', title:'Soal warisan tetap ada', text:'Isoenzim, Van den Bergh, transudat, diare→asidosis, FIP, dan SDH berulang lintas tahun.'},
    {icon:'i-brain', title:'Titik beda 2026', text:'Prediksi menekankan interpretasi pola enzim, azotemia, dan gangguan asam-basa campuran.'}
  ],
  legacy:[
    {q:'Alat pemisah isoenzim', a:'Elektroforesis', n:'6 tahun'},
    {q:'Uji pembeda bilirubin', a:'Van den Bergh', n:'6 tahun'},
    {q:'Klasifikasi ALP', a:'Hidrolase', n:'6 tahun'},
    {q:'Ascites BJ 1,016 / protein 1,2', a:'Transudat', n:'6 tahun'},
    {q:'Diare akut', a:'Asidosis metabolik', n:'6 tahun'},
    {q:'Efusi FIP', a:'Neutrofil non-degeneratif', n:'6 tahun'},
    {q:'Hepatoseluler sapi (fasiolasis)', a:'SDH meningkat', n:'5 tahun'},
    {q:'Pewarnaan diferensial leukosit', a:'Giemsa', n:'3 tahun'},
    {q:'Diferensiasi limfosit B', a:'Sel plasma', n:'3 tahun'},
    {q:'Kompresi ginjal kronis', a:'SDMA & kreatinin', n:'2 tahun'}
  ],
  plan:[
    {d:'Hari 1', t:'Eritrosit + Leukosit', s:'Baca pola anemia (MCV/MCHC), retikulosit, lalu leukogram: stress vs infeksi vs leukemia.'},
    {d:'Hari 2', t:'Hati + Otot', s:'Kuasai pola ALT/ALP/GGT, bilirubin direct-indirect, CK/AST, dan myoglobinuria.'},
    {d:'Hari 3', t:'Ginjal + Urinalisis', s:'Bedakan pre/renal/post-renal, SDMA vs kreatinin, silinder, dan UP/UCr.'},
    {d:'Hari 4', t:'Pankreas + Asam-Basa', s:'EPI vs pankreatitis vs DM; latihan interpretasi pH, HCO3, PaCO2, anion gap.'},
    {d:'Hari 5', t:'Simulasi', s:'Kerjakan UAS 2025 mode Ujian, lalu 100 soal prediksi 2026. Review yang salah saja.'}
  ],
  traps:[
    {t:'"Enzim tinggi = fungsi hati turun"', d:'Salah. ALT/AST menilai kerusakan sel, bukan kapasitas fungsi. Fungsi dinilai albumin, glukosa, BUN, kolesterol, PT.'},
    {t:'Bilirubin direct vs indirect', d:'Direct = terkonjugasi, larut air, bisa muncul di urin. Indirect = terikat albumin, tidak larut air, tidak muncul di urin.'},
    {t:'Azotemia pre-renal', d:'Urin tetap pekat (BJ tinggi). Kalau isostenuria 1,008–1,012, pikirkan renal.'},
    {t:'MCHC tinggi', d:'Hampir selalu artefak (lipemia/hemolisis in vitro), bukan eritrosit hiperkromik sejati.'},
    {t:'EPI vs pankreatitis', d:'EPI: TLI rendah, kobalamin rendah, folat bisa tinggi. Pankreatitis: lipase/PLI tinggi, nyeri abdomen.'},
    {t:'Anion gap', d:'AG = Na − (Cl + HCO3). High-AG: laktat, keton, uremia. Normal-AG: diare/kehilangan HCO3.'}
  ]
};
