const UPSTREAM = "https://doraselectionway.edgeone.dev";
const UA = "Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";

const BATCH_INDEX = {"683def9c2f4523ef6c8b18ae":[1,28,16103],"683def9c2f4523ef6c8b18b7":[1,16131,25069],"683def9c2f4523ef6c8b18bd":[1,25097,26580],"683def9c2f4523ef6c8b18c5":[1,26608,42786],"684050f55db342bb13da8211":[1,42814,54307],"68a6be03a741c9fd7187fca3":[1,54335,57294],"68bc5b80a721af475c9ac115":[1,57322,1366541],"68bc5ba8a721af475c9ac19b":[1,1366569,1377615],"68bc5bc8a721af475c9ac21f":[1,1377643,1384457],"68bc5c26a721af475c9ac2a5":[1,1384485,1395611],"68be7de9a721af475c9b04b4":[1,1395639,1406335],"68ce5fe8bb3c8f24bb3d4f77":[1,1406363,2009133],"68d6550a99a6043c5d2dbca1":[1,2009161,2015493],"68d7a797209cc08d6e31f672":[1,2015521,3324893],"68dbd51563a1698bf4194573":[1,3324921,3712685],"68dbd603f975d67976534e12":[1,3712713,5331878],"68dbd66763a1698bf4194574":[1,5331906,5541257],"68dbd69163a1698bf4194575":[1,5541285,5724425],"68dbdf3a63a1698bf4194576":[1,5724453,5788782],"68e27174dfde12332485c494":[1,5788810,6292243],"68e7b6e6aaf4383d1192dfb6":[1,6292271,6480428],"68e7b92dd191c00e5c8d713e":[1,6480456,6566152],"68ef76338b84905b84eebde7":[1,6566180,6662366],"690afc8bf48d1caffd0c0319":[1,6662394,6842731],"690b0cdc6aeca24e9397ab6f":[1,6842759,8490822],"690b0e556aeca24e9398c340":[1,8490850,8723046],"690b0ee719fedfd663790697":[2,28,387869],"690b0fa65085387730114664":[2,387897,991071],"69150be0932c0deb70330767":[2,991099,1591445],"691d6de4dd258fd32356421a":[2,1591473,1653282],"69204816dd258fd323a45956":[2,1653310,2610339],"69204beb39642e9188a548b9":[2,2610367,2848529],"69329844dd258fd3230f50d7":[2,2848557,3315339],"6933f35cdd258fd32320c55d":[2,3315367,3749119],"6933f618dd258fd3232fcf33":[2,3749147,3858343],"69367c0233d222e80e32ab9a":[2,3858371,4038659],"69367e9933d222e80e32c6c9":[2,4038687,4642538],"69367ea133d222e80e32c6ce":[2,4642566,6396707],"69367ea733d222e80e32c6d9":[2,6396735,6929369],"69367eb033d222e80e32c6de":[2,6929397,7125996],"693aa8016385517afa84329d":[2,7126024,7298841],"693ff2801f7d472f7eeac163":[2,7298869,7315223],"69416bb56385517afa46f6fe":[2,7315251,7316443],"6943f10fcd0a679bc1207d93":[2,7316471,8414464],"6943f165cd0a679bc120abf4":[2,8414492,8491212],"694403528b3dd15b95906023":[2,8491240,8631855],"6946ab747610406230d5e1b8":[2,8631883,8837284],"695b8c182feca20f81c25e42":[3,28,605177],"695b8c1e2feca20f81c25e48":[3,605205,795662],"695b8c232feca20f81c25e4f":[3,795690,1328531],"695b8c282feca20f81c25e55":[3,1328559,1529580],"695b8c2d2feca20f81c25e5b":[3,1529608,3300167],"69622fc8027f25d29ebca4f6":[3,3300195,3496248],"697df3954ca8c7fbe8f501ee":[3,3496276,4568960],"698481c9fdd21a8a2d18ac5b":[3,4568988,6393441],"698481cefdd21a8a2d18ac6a":[3,6393469,6606613],"698481d5fdd21a8a2d18ac70":[3,6606641,6801448],"698481d9fdd21a8a2d18ac76":[3,6801476,7400798],"698481ddfdd21a8a2d18ac80":[3,7400826,7934516],"698487d5fdd21a8a2d1a5270":[3,7934544,8000097],"69904a6f466e8361a4fb8066":[3,8000125,8593856],"699eb686a2b1ae04330b857f":[4,28,1166497],"69ad2434a2b1ae0433673e61":[4,1166525,1297130],"69ae9d8fa2b1ae04337a8875":[4,1297158,1485636],"69ae9d95a2b1ae04337ad475":[4,1485664,1673748],"69ae9da2a2b1ae04337afa76":[4,1673776,2201062],"69ae9da7a2b1ae04337afa89":[4,2201090,2552109],"69ae9daca2b1ae04337afa9a":[4,2552137,4091561],"69b3caab9d14466cd0cb01f6":[4,4091589,4188365],"69bbb54302b07cbc32f33240":[4,4188393,5740290],"69c212d658a075a6c9aef2a6":[4,5740318,6329726],"69c212d958a075a6c9aef2ab":[4,6329754,6719146],"69ce5531059a63537911ff23":[4,6719174,7010563],"69d3ccb430735a1ba7ee7fe6":[4,7010591,7012217],"69d4b8a822cc6f4d5f00837b":[4,7012245,7172937],"69d4b8af22cc6f4d5f008380":[4,7172965,7356538],"69d4b8b422cc6f4d5f008386":[4,7356566,7883661],"69d4b8ba22cc6f4d5f008399":[4,7883689,8188828],"69d4b8c322cc6f4d5f00839f":[5,28,1318040],"69e0c897e59683658c6e86e9":[5,1318068,1319240],"69eb26c022cc6f4d5fd1b02e":[5,1319268,2403691],"69f990e0b927c1a84afcbfed":[5,2403719,2541224],"69f990e6b927c1a84afcbff2":[5,2541252,2694134],"69f990eeb927c1a84afcbff8":[5,2694162,3220481],"69f990f3b927c1a84afcf32f":[5,3220509,3477731],"69f990f7b927c1a84afd2673":[5,3477759,4691023],"6a06e470b927c1a84a90a804":[5,4691051,5285728],"6a06e47eb927c1a84a90a809":[5,5285756,5675149],"6a06e488b927c1a84a90a818":[5,5675177,7243351],"6a1d6b27b927c1a84a934528":[5,7243379,8426272],"6a1fe6acb927c1a84abc603d":[6,28,1587435],"6a1fe6b3b927c1a84abc6046":[6,1587463,2185088],"6a1fe6b6b927c1a84abc604b":[6,2185116,2574523],"6a1fe6b8b927c1a84abc6051":[6,2574551,3883371],"6a1fe6bbb927c1a84abc606f":[6,3883399,4019498],"6a268a1bb927c1a84afff91b":[6,4019526,4121721],"6a268a23b927c1a84afff921":[6,4121749,4237002],"6a268a2bb927c1a84afff927":[6,4237030,4763762],"6a268a30b927c1a84afff930":[6,4763790,4982734],"6a268a36b927c1a84afff936":[6,4982762,6086487],"6a268ce8b927c1a84a018468":[6,6086515,6153020],"6a3fe6b8b927c1a84a453df2":[6,6153048,6160919],"6a462e48b927c1a84a8b7846":[6,6160947,6235719],"6a462e4eb927c1a84a8b784c":[6,6235747,6305398],"6a462e56b927c1a84a8b7852":[6,6305426,6709057],"6a462e5db927c1a84a8b7858":[6,6709085,6928746],"6a462e62b927c1a84a8b7879":[6,6928774,7789360],"6a4e35315bac0ae4bab52444":[6,7789388,7849247],"6a4e376d5bac0ae4bab5a040":[6,7849275,8192528],"6a5a11608eefdd1ae57e6ae1":[6,8192556,8373691],"6a5a11668eefdd1ae57e6ae7":[6,8373719,8427836],"6a5a116e8eefdd1ae57e6aec":[7,28,621337],"6a5a117b8eefdd1ae57e6b09":[7,621365,2226153],"6a5a11838eefdd1ae57e6b1e":[7,2226181,2615607],"6a5e38ca8eefdd1ae59a2a2f":[7,2615635,2625546],"6a673b434700100f9d394486":[7,2625574,2797068],"6a673b7e4700100f9d39452d":[7,2797096,3619423],"6a673b824700100f9d394545":[7,3619451,3776602],"6a673b854700100f9d39454b":[7,3776630,4181490],"6a673b894700100f9d394551":[7,4181518,4227529],"6a747d2d8c3766ca13017a97":[7,4227557,4257532],"6a747d308c3766ca13017a9c":[7,4257560,4310300],"6a79b650bf0cd1e453764d46":[7,4310328,4339718],"6a79b653bf0cd1e453764d4b":[7,4339746,4587851],"6a79b656bf0cd1e453764d62":[7,4587879,4623051],"6a7b12ffb50d9d2997e30125":[7,4623079,4945289],"6a8313e14691f0ed5fe23501":[7,4945317,4974662],"6a8313e74691f0ed5fe23507":[7,4974690,5186113],"6a8afd9184792b4078b5f41d":[7,5186141,5418678],"6a8afeacb81ad24d70be0414":[7,5418706,5444702],"6a8d68256a1aff889c4cace7":[7,5444730,5616212],"6a8d686d6a1aff889c4cad17":[7,5616240,5797399],"6a8d694c6a1aff889c4dccdb":[7,5797427,6182415],"6a8d69566a1aff889c4dcce0":[7,6182443,6799939],"6a8d695d6a1aff889c4dccf2":[7,6799967,8577443],"6a9c19044d63c7a671047074":[7,8577471,8588433],"6a9c19224d63c7a671047094":[7,8588461,8598811],"6a9c1a484d63c7a671047177":[7,8598839,8603143],"6a9c1a594d63c7a67104719d":[7,8603171,8619701],"6a9c1a6b4d63c7a6710471a3":[8,28,403567],"6a9c1a754d63c7a6710471af":[8,403595,562628],"6a9c1a854d63c7a67104bba6":[8,562656,1156375],"6aabf366b861d1748aede9fe":[8,1156403,1175609],"6aabf36eb861d1748aedea09":[8,1175637,1179061],"6ab25547b2d758e23476cd2f":[8,1179089,2546733],"6ab25556b2d758e23476cd48":[8,2546761,2716993],"6ab2555bb2d758e23476cd58":[8,2717021,2898151],"6ab2555fb2d758e23476cd5d":[8,2898179,3283161],"6ab25570b2d758e23476cd66":[8,3283189,3900681],"6ab9209e04d63dccd41ed518":[8,3900709,4183271],"6abdfa6804d63dccd4d8a256":[8,4183299,4183938],"6abe39db8bf8e8c5e32cc3d6":[8,4183966,4184605],"6abe39ea8bf8e8c5e32cc3df":[8,4184633,4185278],"6abe72418bf8e8c5e33c8191":[8,4185306,4185953],"6ac36cca8bf8e8c5e3cfb12d":[8,4185981,4186681],"6ac4fe748bf8e8c5e3310736":[8,4186709,4187343],"6ac4ff3c8bf8e8c5e331abf2":[8,4187371,4187999],"6ac4ff498bf8e8c5e3325043":[8,4188027,4188703],"6ac4ff5e8bf8e8c5e332504e":[8,4188731,4189378],"6ac4ff708bf8e8c5e3325054":[8,4189406,4190053],"6ac4ff7f8bf8e8c5e332506a":[8,4190081,4190721],"6ac4ff938bf8e8c5e33250a2":[8,4190749,4675764],"6ac6461f8bf8e8c5e38d1027":[8,4675792,4676447],"english-special-140":[8,4676470,5147244],"gs-special-140":[8,5147262,5432607],"maths-speacial-140":[8,5432629,6716500],"reasoning-special-140":[8,6716525,6717180],"selection-batch-140":[8,6717203,7198342]};
const THUMB_INDEX = {"t_022c0faa8c81.jpg":[0,19728],"t_027e8b589e93.webp":[19728,23158],"t_02ff5c896adb.webp":[23158,29654],"t_030c50a352d7.webp":[29654,34008],"t_0334f93572a8.webp":[34008,40824],"t_0421350a3cd7.webp":[40824,46586],"t_04c1b58f9996.webp":[46586,53372],"t_062cd8b9e88d.webp":[53372,61176],"t_07fafb53d45a.webp":[61176,64670],"t_0a897566cbc7.webp":[64670,69432],"t_0cd5c498aee4.webp":[69432,75634],"t_0ce133d32277.jpg":[75634,99345],"t_0ce133d32277.webp":[99345,103985],"t_0eceb5affaca.webp":[103985,107941],"t_0f5c7b2dafc0.webp":[107941,111897],"t_118ba22dca31.jpg":[111897,131746],"t_161fff886cc5.webp":[131746,136910],"t_1717834a93b8.webp":[136910,143936],"t_18f661d8ab7c.webp":[143936,153356],"t_192667bb13cf.webp":[153356,163380],"t_1bbb4045fc4c.webp":[163380,167234],"t_1eeb0e49b6d6.jpg":[167234,177246],"t_238c3ec8292d.webp":[177246,181782],"t_26ea44609623.webp":[181782,206074],"t_28ecfed0066f.webp":[206074,210250],"t_2be710bd7bd2.webp":[210250,217810],"t_2e8344ae8ed3.jpg":[217810,227554],"t_367d23712a92.webp":[227554,236940],"t_374b14ec3801.webp":[236940,240432],"t_38fc5468783a.jpg":[240432,265376],"t_38fc5468783a.webp":[265376,268624],"t_398cd7753dbd.webp":[268624,272778],"t_399904cc3171.webp":[272778,276864],"t_3fb568661eba.webp":[276864,281656],"t_403689e7e039.webp":[281656,290978],"t_4190734bfc1a.webp":[290978,299526],"t_45662ca4a4ef.webp":[299526,309514],"t_46ec9e538bd2.webp":[309514,317470],"t_47155996a621.webp":[317470,322272],"t_4718ae53851d.webp":[322272,329826],"t_4720e4aa2885.webp":[329826,333324],"t_4a060e754245.webp":[333324,340102],"t_4b70d2f6c3f3.webp":[340102,344164],"t_4fe192e26f58.webp":[344164,349342],"t_5299ccf79e09.webp":[349342,353572],"t_558bb0b230ff.webp":[353572,358098],"t_563b7b5437e3.webp":[358098,361344],"t_56f409ddf53f.webp":[361344,369242],"t_57bdf9924357.webp":[369242,375968],"t_59a819b6bc45.webp":[375968,380722],"t_5ae1a9ee6154.webp":[380722,385184],"t_5c49268b8124.webp":[385184,389360],"t_5dead131b237.webp":[389360,396204],"t_5f121d3e952b.webp":[396204,400484],"t_60dc987d84ed.webp":[400484,405408],"t_62f995412019.webp":[405408,408080],"t_66ae98c41b12.webp":[408080,412898],"t_66bd7b7db308.webp":[412898,428710],"t_68a74596eafd.webp":[428710,433140],"t_68d14dd761f0.webp":[433140,439620],"t_69f681289e4e.webp":[439620,449614],"t_6a9d7b7addcb.webp":[449614,453244],"t_6c2027baebc0.webp":[453244,466092],"t_6d7a24e9acc5.webp":[466092,498722],"t_6f0f4425c9c6.webp":[498722,503584],"t_7055ff31aafd.webp":[503584,507020],"t_71402ba94732.webp":[507020,519534],"t_723a14647cbe.jpg":[519534,530620],"t_754bce1cac8c.webp":[530620,537140],"t_7573b42b7052.webp":[537140,545096],"t_75e5496561e6.webp":[545096,551912],"t_780e954934b2.webp":[551912,554718],"t_7bbd9f661e57.webp":[554718,558998],"t_7eb7e3fd1ee2.jpg":[558998,568827],"t_7f4c8e605557.webp":[568827,574911],"t_7fb8ca82cbba.jpg":[574911,586775],"t_812a922b3ee3.webp":[586775,591813],"t_813e8c933b11.webp":[591813,600873],"t_852a44c6fbb9.webp":[600873,610673],"t_87538c413142.webp":[610673,615371],"t_8c48cc1d4c1c.webp":[615371,622247],"t_8d090b5c59b4.webp":[622247,626617],"t_8d3df589776c.webp":[626617,633433],"t_8f56cfc74f36.webp":[633433,642589],"t_9073b6607b42.webp":[642589,651051],"t_968dc061a3ef.webp":[651051,653707],"t_9691fe2095fd.webp":[653707,671277],"t_98fab41eba83.webp":[671277,678597],"t_9920fd76e297.webp":[678597,685699],"t_9a263d39d595.webp":[685699,688343],"t_9aabdf772896.webp":[688343,692657],"t_9d7adc2439c2.jpg":[692657,715514],"t_9d7adc2439c2.webp":[715514,719638],"t_9da20c444c5e.jpg":[719638,729680],"t_a2199f4638cc.webp":[729680,733258],"t_a2f641fff6ae.webp":[733258,735944],"t_a3e295331e08.webp":[735944,745886],"t_a54b9fc49e58.webp":[745886,750918],"t_a75ef75cfdbe.webp":[750918,758220],"t_a9c1b2ca7666.jpg":[758220,781931],"t_a9c1b2ca7666.webp":[781931,786571],"t_b11a8a46189c.webp":[786571,793179],"t_b146fde67ede.jpg":[793179,806287],"t_b1908f0b36a1.webp":[806287,814353],"t_b1b99fecdf1c.webp":[814353,822677],"t_b5a851d0f7b2.webp":[822677,826903],"t_b651927b6e09.webp":[826903,834531],"t_b81273ba259e.webp":[834531,844151],"t_ba2da14240f4.webp":[844151,850983],"t_bb270bf41c1b.webp":[850983,856877],"t_bd797d21bd73.webp":[856877,861397],"t_c05e8df91848.webp":[861397,866177],"t_c248f45df4d7.webp":[866177,871599],"t_c4ae04e8e398.webp":[871599,879241],"t_c63a4f09aeec.webp":[879241,890625],"t_c68f44d25996.webp":[890625,895965],"t_c725d30698e4.webp":[895965,901653],"t_c8f928ca8e0a.webp":[901653,908029],"t_c9b7b5b7b622.jpg":[908029,921552],"t_cae9f36cab79.webp":[921552,940812],"t_cb318d9cd2a4.webp":[940812,968582],"t_cbe7c71ce016.webp":[968582,973408],"t_d0ac64535f9c.webp":[973408,977282],"t_d0ec73457431.webp":[977282,982192],"t_d243d21482bd.webp":[982192,994392],"t_d249af1783d3.webp":[994392,1001042],"t_d5da25885eec.webp":[1001042,1010076],"t_d75a85b88fb4.webp":[1010076,1013522],"t_d77596d00a33.jpg":[1013522,1023758],"t_da55de42001e.jpg":[1023758,1033394],"t_dc2f2d790662.jpg":[1033394,1058318],"t_dc2f2d790662.webp":[1058318,1063420],"t_dc34d9a1cf51.webp":[1063420,1070412],"t_dd05c2745ef0.jpg":[1070412,1077396],"t_e22fdd76553a.webp":[1077396,1085222],"t_e5ffdee68d3a.webp":[1085222,1089896],"t_e6da204ff57e.jpg":[1089896,1102107],"t_eb61b2424581.webp":[1102107,1111271],"t_ecb9a5e4ca91.webp":[1111271,1116905],"t_f044887bd496.webp":[1116905,1121219],"t_f0dff4dc1f5f.webp":[1121219,1128005],"t_f0f86196ec59.webp":[1128005,1134639],"t_f2b2b6be9531.webp":[1134639,1153759],"t_f676c09b65de.jpg":[1153759,1173935],"t_f735cf917fd3.webp":[1173935,1182917],"t_fb3db5b1d311.webp":[1182917,1190905],"t_fbee4961d4e5.webp":[1190905,1197951],"t_fc28e433c3fa.webp":[1197951,1206305],"t_fd7556959263.webp":[1206305,1214951],"t_fe835b3fdfad.webp":[1214951,1222789],"t_ff20224d720c.jpg":[1222789,1246416],"t_ff20224d720c.webp":[1246416,1250548]};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Range, Origin, Accept, Content-Type",
  "Access-Control-Expose-Headers": "Content-Length, Content-Range, Accept-Ranges",
};

function withCors(headers = {}) {
  return Object.assign({}, CORS_HEADERS, headers);
}

function guessThumbMime(fn) {
  const f = fn.toLowerCase();
  if (f.endsWith(".webp")) return "image/webp";
  if (f.endsWith(".png")) return "image/png";
  if (f.endsWith(".jpg") || f.endsWith(".jpeg")) return "image/jpeg";
  if (f.endsWith(".svg")) return "image/svg+xml";
  return "image/webp";
}

function decodeToken(tok) {
  if (!tok) return null;
  try {
    let t = tok.replace(/-/g, "+").replace(/_/g, "/");
    while (t.length % 4) t += "=";
    const bin = atob(t);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i) ^ 0x5a;
    const raw = new TextDecoder().decode(bytes);
    try {
      const j = JSON.parse(raw);
      if (typeof j === "string" && j.startsWith("http")) return j.replace(/ /g, "%20");
      if (j && typeof j === "object") {
        for (const k of ["u", "v", "url", "src", "link", "file"]) {
          if (typeof j[k] === "string" && j[k].startsWith("http")) return j[k].replace(/ /g, "%20");
        }
      }
    } catch (_) {
      if (raw.startsWith("http")) return raw.replace(/ /g, "%20");
    }
  } catch (_) {}
  return null;
}

function unwrapDirect(urlStr) {
  try {
    const u = new URL(urlStr);
    const t = u.searchParams.get("t");
    if (t) {
      const dec = decodeToken(t);
      if (dec && dec.startsWith("http")) return dec;
    }
    for (const k of ["u", "url", "src"]) {
      const v = u.searchParams.get(k);
      if (v && v.startsWith("http")) return v.replace(/ /g, "%20");
    }
  } catch (_) {}
  return null;
}

function buildCandidates(u) {
  const cands = [];
  const seen = new Set();
  const add = (cu, ref) => {
    if (!cu || !cu.startsWith("http")) return;
    cu = cu.replace(/ /g, "%20");
    const key = cu + "|" + (ref || "");
    if (seen.has(key)) return;
    seen.add(key);
    const h = { "User-Agent": UA, "Accept": "*/*" };
    if (ref) h["Referer"] = ref;
    cands.push({ url: cu, headers: h });
  };

  const unw = unwrapDirect(u);
  for (const cu of [unw, u].filter(Boolean)) {
    let host = "";
    try { host = new URL(cu).hostname.toLowerCase(); } catch (_) {}
    if (host.endsWith("edgeone.dev")) {
      add(cu, UPSTREAM + "/");
      add(cu, null);
    } else if (host.endsWith("hranker.com")) {
      add(cu, "https://hranker.com/");
      add(cu, "https://selectionway.hranker.com/");
      add(cu, null);
    } else {
      add(cu, "https://hranker.com/");
      add(cu, UPSTREAM + "/");
      add(cu, null);
    }
  }
  return cands;
}

function makeProxyUrl(absUrl) {
  const target = unwrapDirect(absUrl) || absUrl;
  return "/api/rawproxy?u=" + encodeURIComponent(target);
}

function rewriteM3u8(text, baseUrl) {
  return text.split(/\r?\n/).map(line => {
    const s = line.trim();
    if (!s) return "";
    if (s.startsWith("#")) {
      if (s.includes('URI="')) {
        return s.replace(/URI="([^"]+)"/g, (_, rawU) => {
          try {
            const absU = new URL(rawU.trim(), baseUrl).toString().replace(/ /g, "%20");
            return 'URI="' + makeProxyUrl(absU) + '"';
          } catch (_) {
            return 'URI="' + rawU + '"';
          }
        });
      }
      return s;
    }
    try {
      const absU = new URL(s, baseUrl).toString().replace(/ /g, "%20");
      return makeProxyUrl(absU);
    } catch (_) {
      return s;
    }
  }).join("\n") + "\n";
}

async function fetchRaceText(cands, requireM3u8) {
  const tryOne = async (c) => {
    const r = await fetch(c.url, { headers: c.headers, redirect: "follow" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const txt = await r.text();
    if (requireM3u8 && !txt.slice(0, 64).includes("#EXTM3U")) throw new Error("Not M3U8");
    return {
      status: r.status,
      ct: r.headers.get("content-type") || "application/vnd.apple.mpegurl; charset=utf-8",
      text: txt,
      finalUrl: r.url || c.url,
    };
  };

  try {
    return await Promise.any(cands.slice(0, 3).map(tryOne));
  } catch (_) {}

  for (const c of cands.slice(3)) {
    try { return await tryOne(c); } catch (_) {}
  }
  return null;
}

async function streamFirstWorking(cands, request, params) {
  const range = request.headers.get("Range");
  const isHead = request.method === "HEAD";

  for (const c of cands) {
    const hdrs = Object.assign({}, c.headers);
    if (range) hdrs["Range"] = range;
    try {
      const r = await fetch(c.url, { method: isHead ? "HEAD" : "GET", headers: hdrs, redirect: "follow" });
      if (r.status === 200 || r.status === 206) {
        const outH = withCors({
          "Content-Type": r.headers.get("content-type") || "application/octet-stream",
          "Accept-Ranges": r.headers.get("accept-ranges") || "bytes",
        });
        const cr = r.headers.get("content-range");
        const cl = r.headers.get("content-length");
        if (cr) outH["Content-Range"] = cr;
        if (cl) outH["Content-Length"] = cl;
        if (params.get("download") === "1") {
          const fname = (params.get("name") || "file.mp4").replace(/"/g, "");
          outH["Content-Disposition"] = `attachment; filename="${fname}"`;
        }
        return new Response(isHead ? null : r.body, { status: r.status, headers: outH });
      }
    } catch (_) {}
  }
  return new Response("Media upstream unavailable", { status: 502, headers: withCors({ "Content-Type": "text/plain" }) });
}

async function sliceAssetBytes(assetPath, start, end, url, env) {
  const needLen = end - start;
  const assetUrl = new URL(assetPath, url.origin);
  try {
    const r = await env.ASSETS.fetch(new Request(assetUrl, {
      headers: { Range: `bytes=${start}-${end - 1}` },
    }));
    if (r.status === 206) {
      const buf = await r.arrayBuffer();
      if (buf.byteLength === needLen) return buf;
    } else if (r.status === 200) {
      const full = await r.arrayBuffer();
      if (full.byteLength >= end) return full.slice(start, end);
    }
  } catch (_) {}

  const r2 = await env.ASSETS.fetch(new Request(assetUrl));
  if (r2.ok) {
    const full = await r2.arrayBuffer();
    if (full.byteLength >= end) return full.slice(start, end);
  }
  return null;
}

async function serveEdgeCached(cacheKeyUrl, ctx, producer) {
  const cache = caches.default;
  const cacheReq = new Request(cacheKeyUrl, { method: "GET" });
  const hit = await cache.match(cacheReq);
  if (hit) return hit;
  const resp = await producer();
  if (resp && resp.status === 200) {
    ctx.waitUntil(cache.put(cacheReq, resp.clone()));
  }
  return resp;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: withCors() });
    }

    const url = new URL(request.url);
    let path = url.pathname;
    let qs = url.searchParams;

    if (path.endsWith("/api_proxy.php") && qs.get("__p")) {
      const fake = new URL(qs.get("__p"), url.origin);
      path = fake.pathname;
      qs = fake.searchParams;
    }

    // Fast Zero-Parse Thumbnail Serving from flat thumbs.bin + Edge Cache
    if (path.startsWith("/assets/thumbs/")) {
      const fname = decodeURIComponent(path.slice("/assets/thumbs/".length));
      const entry = THUMB_INDEX[fname];
      if (!entry) return new Response("Not Found", { status: 404, headers: withCors() });
      return serveEdgeCached(url.origin + "/_c/t/" + encodeURIComponent(fname), ctx, async () => {
        const buf = await sliceAssetBytes("/thumbs.bin", entry[0], entry[1], url, env);
        if (!buf) return new Response("Not Found", { status: 404, headers: withCors() });
        return new Response(buf, {
          status: 200,
          headers: withCors({
            "Content-Type": guessThumbMime(fname),
            "Cache-Control": "public, max-age=31536000, immutable",
          }),
        });
      });
    }

    if (path === "/api/ping") {
      return new Response('{"ok":true,"engine":"cloudflare-workers-v3-fast"}', {
        status: 200,
        headers: withCors({ "Content-Type": "application/json", "Cache-Control": "no-store" }),
      });
    }

    if (path === "/api/warm" || path === "/api/warm-batch" || path === "/api/warm-segs") {
      return new Response('{"ok":true}', {
        status: 200,
        headers: withCors({ "Content-Type": "application/json", "Cache-Control": "no-store" }),
      });
    }

    if (path === "/api/batches" || path === "/api/batches/" || path === "/api/batches.json") {
      return serveEdgeCached(url.origin + "/_c/batches_v3", ctx, async () => {
        const asset = await env.ASSETS.fetch(new Request(new URL("/batches.json", url.origin)));
        if (!asset.ok) {
          return new Response('{"state":"error","message":"batches.json missing"}', {
            status: 404,
            headers: withCors({ "Content-Type": "application/json" }),
          });
        }
        return new Response(asset.body, {
          status: 200,
          headers: withCors({
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=600",
          }),
        });
      });
    }

    const mCls =
      path.match(/^\/api\/batches\/([^/]+)\/classes\/?$/) ||
      path.match(/^\/api\/batches\/([^/]+)\/?$/) ||
      path.match(/^\/api\/batch\/([^/]+)(?:\/classes)?\/?$/) ||
      path.match(/^\/api\/classes\/([^/]+?)(?:\.json)?\/?$/);
    if (mCls) {
      const bid = decodeURIComponent(mCls[1]).replace(/[^a-zA-Z0-9_-]/g, "");
      const entry = BATCH_INDEX[bid];
      if (entry) {
        return serveEdgeCached(url.origin + "/_c/cls_v3/" + encodeURIComponent(bid), ctx, async () => {
          const buf = await sliceAssetBytes(`/classes_chunk_${entry[0]}.json`, entry[1], entry[2], url, env);
          if (!buf) return new Response('{"state":"error"}', { status: 404, headers: withCors() });
          return new Response(buf, {
            status: 200,
            headers: withCors({
              "Content-Type": "application/json; charset=utf-8",
              "Cache-Control": "public, max-age=600",
            }),
          });
        });
      }
    }

    if (path === "/api/stream") {
      const tok = qs.get("t") || "";
      const srv = (qs.get("srv") === "2" || qs.get("proxy") === "1") ? "2" : "1";
      if (!tok) return new Response("Missing token", { status: 400, headers: withCors() });

      const direct = decodeToken(tok);
      const edge = `${UPSTREAM}/api/stream?t=${encodeURIComponent(tok)}`;
      const rawList = srv === "2" ? [edge, direct] : [direct, edge];
      const cands = [];
      for (const u of rawList.filter(Boolean)) cands.push(...buildCandidates(u));

      const primary = direct || edge;
      if (primary.toLowerCase().includes("m3u8")) {
        const hit = await fetchRaceText(cands, true);
        if (hit) {
          const rewritten = rewriteM3u8(hit.text, hit.finalUrl);
          return new Response(rewritten, {
            status: 200,
            headers: withCors({ "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8", "Cache-Control": "no-cache" }),
          });
        }
        return new Response("HLS upstream unavailable", { status: 502, headers: withCors() });
      }
      return streamFirstWorking(cands, request, qs);
    }

    if (path === "/api/rawproxy") {
      const u = qs.get("u") || "";
      if (!u.startsWith("http")) return new Response("Bad URL", { status: 400, headers: withCors() });
      const targetU = unwrapDirect(u) || u;
      const cands = buildCandidates(targetU);
      const isM3u8 = targetU.toLowerCase().includes(".m3u8") || targetU.toLowerCase().includes("/api/stream");

      if (isM3u8) {
        const hit = await fetchRaceText(cands, true);
        if (hit) {
          const rewritten = rewriteM3u8(hit.text, hit.finalUrl);
          return new Response(rewritten, {
            status: 200,
            headers: withCors({ "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8", "Cache-Control": "no-cache" }),
          });
        }
      }
      return streamFirstWorking(cands, request, qs);
    }

    if (path === "/api/file") {
      const tok = qs.get("t") || "";
      const dec = decodeToken(tok);
      const edgeFile = `${UPSTREAM}${path}${url.search}`;
      const cands = [];
      for (const u of [dec, edgeFile].filter(Boolean)) cands.push(...buildCandidates(u));
      return streamFirstWorking(cands, request, qs);
    }

    if (path.startsWith("/api/")) {
      const r = await fetch(UPSTREAM + path + url.search, {
        headers: { "User-Agent": UA, "Referer": UPSTREAM + "/" },
        redirect: "follow",
      });
      return new Response(r.body, {
        status: r.status,
        headers: withCors({
          "Content-Type": r.headers.get("content-type") || "application/octet-stream",
          "Cache-Control": "public, max-age=300",
        }),
      });
    }

    return env.ASSETS.fetch(request);
  },
};
