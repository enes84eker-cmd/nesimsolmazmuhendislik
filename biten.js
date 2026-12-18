/* Tamamlanan projeler (yeniden eskiye). Yeni proje: listeye bir satır ekleyin, fotoğrafları biten/ klasörüne yükleyin.
   foto boş olan proje sitede gösterilmez ama "ev sahibi oldu" toplamına sayılır. konum: [enlem, boylam] */
window.BITEN=[
  {id:'panorama',mah:'Cumhuriyet',ad:'Cumhuriyet Panorama Sitesi',yil:2026,blok:2,daire:24,konum:[37.2950,27.7852],foto:['biten/panorama-1.jpg','biten/panorama-2.jpg']},
  {id:'artun',mah:'Cumhuriyet',ad:'Artun Soycan Apartmanı',yil:2026,blok:1,daire:16,konum:[37.2932,27.7822],foto:['biten/artun-1.jpg','biten/artun-2.jpg']},
  {id:'pelin',ad:'Pelin Sitesi',yil:2025,blok:3,daire:21,foto:[]},
  {id:'asel',mah:'Aydınlıkevler',ad:'Asel Apartmanı',yil:2025,blok:2,daire:18,konum:[37.325109,27.774564],foto:['biten/asel-1.jpg','biten/asel-2.jpg']},
  {id:'buketevler',mah:'Hacıabdi',ad:'Buketevler Sitesi',yil:2024,blok:5,daire:57,konum:[37.315983,27.793453],foto:['biten/buketevler-1.jpg','biten/buketevler-2.jpg']},
  {id:'egekent',mah:'Aydınlıkevler',ad:'Egekent Residence',yil:2022,blok:3,daire:55,konum:[37.324515,27.773732],foto:['biten/egekent-1.jpg','biten/egekent-2.jpg']},
  {id:'yesilvadi',mah:'Aydınlıkevler',ad:'Yeşilvadi Sitesi',yil:2020,blok:2,daire:24,konum:[37.324102,27.771266],foto:['biten/yesilvadi-1.jpg']},
  {id:'palmiye',mah:'Emek',ad:'Palmiye Park Sitesi',yil:2018,blok:2,daire:48,konum:[37.288708,27.771087],foto:['biten/palmiye-1.jpg','biten/palmiye-2.jpg']},
  {id:'bahcesehir',mah:'Cumhuriyet',ad:'Bahçeşehir Residence',yil:2017,blok:5,daire:120,konum:[37.290328,27.782703],foto:['biten/bahcesehir-1.jpg','biten/bahcesehir-2.jpg','biten/ortak-4.jpg','biten/ortak-3.jpg']},
  {id:'mavisehir',mah:'Cumhuriyet',ad:'Mavişehir Residence',yil:2014,blok:4,daire:96,konum:[37.29020,27.78497],foto:['biten/mavisehir-1.jpg','biten/mavisehir-2.jpg','biten/ortak-4.jpg','biten/ortak-3.jpg']},
  {id:'atakent',mah:'Aydınlıkevler',ad:'Atakent Sitesi',yil:2010,blok:18,daire:180,konum:[37.324656,27.771046],foto:['biten/atakent-1.jpg','biten/atakent-2.jpg']}
];
/* Devam eden + yakında başlayacak projelerdeki konut toplamı:
   Devam eden: Çizgi 38, Yamaç Evler 15, Ali İhsan Karadeveci 21, Nevin Birlik 11, Ayşe Kocabaş 11 = 96
   Gelecek: Tema Park Residence 500, Mercan Sitesi 30 villa = 530 */
window.BEKLENEN=626;
