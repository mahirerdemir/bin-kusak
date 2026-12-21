// Bin Kuşak: bütün oyun içeriği. Yeni kanun, düşünce ya da ikilem eklemek için yalnızca data.js ve events.js değişir.
// Göstergeler: F geçim, S birlik, A adalet, H özgürlük, E doğa (hepsi 0-100, yüksek iyi). M rıza (sonuç), D devlet gücü.
// Kanun etkisi, göstergenin GİDECEĞİ DÜZEYİ değiştirir. İkilem etkisi (events.js) o anki değeri bir kez sarsar.
// Ek harfler: B bilgi (çağa ilerleme), K toprağın beslediği nüfus çarpanı, N nüfus %, r komşularla ilişki, w savaş gücü çarpanı, C ısınma.
const ERAS=[
 {n:'Ateş Çağı',x:'Küçük topluluklar, taş aletler, ateş başında anlatılan hikâyeler.'},
 {n:'Tohum Çağı',x:'Bitkiler ve hayvanlar evcilleşiyor. Yerleşen insan biriktirmeye başlıyor.'},
 {n:'Yazı Çağı',x:'Kentler, tapınaklar ve vergi kayıtları. Töre artık kanun oluyor.'},
 {n:'Bilgelik Çağı',x:'İmparatorluklar büyürken düşünürler iyi yönetimi sorguluyor.'},
 {n:'Kervan Çağı',x:'Büyük inançlar, uzun ticaret yolları, loncalar ve medreseler.'},
 {n:'Makine Çağı',x:'Matbaa, buhar ve devrimler. Halk artık kendini söz sahibi sayıyor.'},
 {n:'Ağ Çağı',x:'Kitle toplumu, bilgisayarlar ve bütün dünyayı saran sorunlar.'},
 {n:'Ufuk Çağı',x:'Yapay zekâ, değişen iklim ve insanın kendini yeniden tanımlaması.'}];
// Takvim: her turun başlangıç yılı. Çağa girişiniz takvimden önce ya da sonra olabilir.
const CAL=[[-70000,10000,6],[-10000,6500/12,12],[-3500,225,12],[-800,1300/12,12],[500,1000/12,12],[1500,45.5,10],[1955,10,10],[2055,30,6]];
// CAL2: Aralık 2026 ortasına kadarki 73 turluk takvim (eski kayıtları taşımak için)
const CAL2=[[-70000,10000,6],[-10000,6500/12,12],[-3500,225,12],[-800,1300/12,12],[500,1000/12,12],[1500,45.5,10],[1955,20,5],[2055,45,4]];
/* Model 50 turluk eski takvimle ayarlandı. Kısa turlar bu takvime oranlanır (zOf), böylece tur sayısı tarihi hızlandırmaz. */
const CAL0=[[-70000,10000,6],[-10000,812,8],[-3500,385,7],[-800,185,7],[500,165,6],[1500,65,7],[1955,20,5],[2055,45,4]];
const yearsOf=C=>C.flatMap(([a,d,n])=>Array.from({length:n},(_,i)=>{const y=a+i*d;return Math.abs(y)>2000&&y<0?Math.round(y/50)*50:Math.round(y/5)*5})).concat(2235),eraOf=C=>C.flatMap(([,,n],i)=>Array(n).fill(i)),YEARS=yearsOf(CAL),CALERA=eraOf(CAL),YEARS0=yearsOf(CAL0),YEARS2=yearsOf(CAL2),CALERA0=eraOf(CAL0);
// OT: bir yılın eski takvimdeki (kesirli) tur sırası. Y0L: o yılda eski turun kaç yıl sürdüğü.
const i0=y=>{let i=0;while(i<YEARS0.length-2&&YEARS0[i+1]<=y)i++;return i},OT=y=>{const i=i0(y);return i+Math.max(0,Math.min(1,(y-YEARS0[i])/(YEARS0[i+1]-YEARS0[i])))},Y0L=y=>{const i=i0(y);return YEARS0[i+1]-YEARS0[i]};
// dT: iki tur arasındaki süre, eski tur cinsinden
const dT=(s,t0)=>OT(YEARS[s.t]??2235)-OT(YEARS[t0]??2235);
const TURNS=CALERA.length;
const VN={F:'Geçim',S:'Birlik',A:'Adalet',H:'Özgürlük',E:'Doğa',D:'Devlet',M:'Rıza'};
// Hangi gösterge hangi çağda ekrana gelir
const SHOW={F:0,S:0,A:0,H:0,E:1,D:1};
const INFO={F:'İnsanlar ne kadar rahat geçiniyor? Nüfus toprağın gücüne yaklaştıkça düşer. 25 altında kıtlık olur.',S:'Birlikte davranma gücü, İbn Haldun’un asabiyyesi. Savaşı, ortak kuralları ve zor günleri taşır. Kalabalık ve rahat toplumda kendiliğinden zayıflar.',A:'Servet ve ayrıcalık ne kadar dengeli? Fazla üretimin birikmesi her çağda adaleti aşağı çeker.',H:'Söz, inanç ve hareket özgürlüğü. Bilgiyi hızlandırır. İnsanların bundan beklentisi çağlar ilerledikçe artar.',E:'Toprağın, ormanın ve suyun sağlığı. Düştükçe aynı toprak daha az insanı besler.',D:'Vergi toplama, kayıt tutma, yol ve ordu kurma gücü. Kaç bölge yönetebileceğinizi ve düzenin rızasızlığa ne kadar dayanacağını belirler.',M:'Halkın bu düzeni haklı bulması. Geçim, adalet, birlik ve özgürlükten doğar. Yaygın düşüncelere uyan kanunlar yükseltir, çelişkili kanunlar düşürür.'};
// Alanlar: anahtar, kısa ad, uzun ad, açıldığı çağ
const SLOTS=[['pay','Bölüşüm','Bölüşüm: üretilen kime gider?',0],['yon','Yönetim','Yönetim: kararı kim verir?',0],['ina','İnanç','İnanç ve söz: neye inanılır, ne söylenir?',0],['gec','Geçim','Geçim: nasıl üretilir?',1],['dog','Doğa','Doğa: kim ne kadar kullanır?',1],['sin','Sınır','Sınır: komşu ve savunma',1],['hak','Haklar','Haklar: kim neyin sahibi?',2],['hiz','Hizmet','Ortak hizmet: okul, su, sağlık',2]];
// alan, kimlik, ad (a|b: avcı|çiftçi), ilk çağ, son çağ, etki, açıklama, süresi dolunca yerine geçen, gereken düşünce
const LAWS=[
['pay','esit','Eşit bölünür',0,1,'S+8 A+12 F-3','Herkes payını alır, övünen alay konusu olur.','ortakmal'],
['pay','alan','Yakalayan alır|Eken alır',0,1,'F+4 A-8 H+4','Becerikli olan çok alır.','ailet'],
['pay','onder','Önder dağıtır',0,1,'D+8 F+3 A-10','Fazlalık önderde toplanır, bir kısmı orada kalır.','asar'],
['pay','ortakmal','Ortak toprak ve ambar',1,3,'A+10 S+7 F-3 D-2','Toprak sırayla işlenir, kötü yıl için birlikte biriktirilir.','lonca'],
['pay','ailet','Aile toprağı',1,4,'H+5 F+4 A-3','Her hane kendi tarlasını işler ve miras bırakır.','ozel'],
['pay','asar','Vergi ve saray ambarı|Vergi ve hazine düzeni',2,5,'D+13 A-6 H-4','Harmanın bir kısmı merkeze gider, yol ve ordu kurulur.','artan'],
['pay','kole','Köleci düzen',2,5,'F+8 A-20 H-18 S-6','İnsanlar mal sayılır. Zenginlik getirir, toplumu derinden yaralar.','ozel'],
['pay','hayir','Vakıf ve sadaka',3,4,'A+7 S+6 D-4','Yoksula yardım, gönüllü ve dinî kurumlarla yürür.','artan'],
['pay','lonca','Lonca düzeni',4,5,'S+7 F+3 A+2 B-1','Meslek birlikleri fiyatı, kaliteyi ve çıraklığı belirler.','koop'],
['pay','ozel','Serbest piyasa',5,7,'F+10 H+6 A-12 S-5','Rekabet ve kâr üretimi hızlandırır, farkı büyütür.'],
['pay','artan','Sosyal devlet',5,7,'A+13 D+6 F-4','Çok kazanan çok öder, gelir hizmete döner.'],
['pay','kamu','Devlet mülkiyeti',5,7,'A+12 D+10 H-14 F-6','Üretim araçları kamuya geçer, plan merkezden yapılır.','','sosyalizm'],
['pay','koop','Çalışan ortaklığı',6,7,'A+9 S+7 F-2','Çalışanlar iş yerinin sahibi ve yöneticisidir.'],
['pay','temel','Temel gelir',7,7,'A+14 S+3 D-5 F-3','Herkese koşulsuz, düzenli ödeme.'],

['yon','meclis','Yaşlılar meclisi',0,1,'H+6 A+5 S+4 D-3','Uzun konuşmalar, ortak karar.','kral'],
['yon','beceri','En iyi avcı|En becerikli',0,1,'F+3 D+2','Önderlik duruma göre el değiştirir.','kral'],
['yon','soy','Soydan şeflik',1,1,'D+9 A-7 H-4','Önderlik kuşaktan kuşağa aynı ailede kalır.','kral'],
['yon','rahip','Rahip-kral',2,3,'D+9 S+8 A-6 H-10','Yöneten, tanrıların sözcüsü sayılır.','imparator'],
['yon','kral','Krallık',2,4,'D+11 A-6 H-6','Ordu, hazine ve yargı bir hanedandadır.','mutlak'],
['yon','yurttas','Yurttaş meclisi',3,4,'H+14 A+4 S+3 D-4','Yurttaş sayılanlar meydanda oy verir.','anayasa','demos'],
['yon','imparator','Bürokratik imparatorluk',3,5,'D+16 H-9 S-3','Atanan memurlar geniş toprakları tek kuralla yönetir.','uzman'],
['yon','sura','Şûra ve danışma',4,4,'D+6 H+4 A+3','Hükümdar karar almadan önce danışmak zorundadır.','anayasa'],
['yon','mutlak','Mutlak monarşi',5,5,'D+15 H-14 A-6','Hükümdar kanunun üstündedir.','parti'],
['yon','anayasa','Anayasal cumhuriyet',5,7,'H+14 A+4 D+3','Güçler ayrılır, yöneten de kanuna bağlıdır.','','sozlesme'],
['yon','parti','Tek parti',5,7,'D+15 S+4 H-20','Muhalefet yasaktır, kararlar hızlı alınır.'],
['yon','demok','Katılımcı demokrasi',6,7,'H+15 S+5 A+5 D-4','Seçimlerin yanında yurttaş meclisleri ve halk oylaması.','','sozlesme'],
['yon','uzman','Uzman yönetimi',6,7,'D+9 B+2 H-5','Kararları seçilmişler değil, uzman kurullar verir.'],
['yon','algoritma','Algoritmik yönetim',7,7,'D+15 F+6 H-16','Bütçeyi, cezayı ve önceliği yapay zekâ belirler.'],

['ina','ata','Atalar ve ruhlar',0,2,'S+9','Ormanın, derenin ve ölülerin ruhuyla konuşulur.','cok'],
['ina','kendi','Herkesin kendi düşü',0,1,'H+8 S-3','Ortak bir tören ve rahip yoktur.','cok'],
['ina','tapinak','Tapınak ve rahipler',1,3,'S+7 D+6 A-5','İnancı uzmanlaşmış bir zümre yürütür.','resmi'],
['ina','cok','Çok tanrılı hoşgörü',2,3,'H+6 S+2','Komşunun tanrısına da yer vardır.','millet'],
['ina','resmi','Resmî inanç',3,5,'S+11 D+4 H-12','Devletin tek inancı vardır, diğerleri kısıtlanır.','bayrak'],
['ina','millet','Cemaatlere özerklik',3,5,'H+6 A+2 S-2','Her topluluk kendi inancını ve aile hukukunu yürütür.','laik'],
['ina','sansur','Sansür',3,7,'D+8 H-16 B-4','Tehlikeli sayılan düşünce ve kitap yasaktır.'],
['ina','laik','Laik devlet, inanç özgürlüğü',5,7,'H+10 B+2 S-4','Devlet inançtan ayrılır, her inanç eşit korunur.'],
['ina','bayrak','Ulus ve bayrak',5,7,'S+12 D+4 H-6','Törenlerin merkezinde ulusun kendisi vardır.'],
['ina','cogul','Çoğulcu kamusal yaşam',6,7,'H+8 S+4 D-3','Farklı yaşam biçimleri aynı meydanda konuşur.'],

['gec','avci','Avcı-toplayıcı',0,1,'K*.25 E+10 A+8 H+6 D-6','Doğaya yükü en az, beslediği nüfus en düşük yol.','tahil'],
['gec','kok','Kök bitki ve bahçe',1,2,'K*.8 A+6 E+2 D-4','Ürün toprakta bekler. Saklaması da el koyması da zordur.','tahil'],
['gec','coban','Göçer çobanlık',1,2,'K*.5 S+8 H+6 D-6 w*1.25','Az nüfus, hızlı atlar, gevşek yönetim.','tahil'],
['gec','tahil','Tahıl tarlası',1,3,'K*1 D+6 A-5','Saklanır, sayılır, vergilenir. Devletin yolunu açar.','nobet'],
['gec','sulama','Sulu tarım',2,3,'K*1.35 D+8 A-7 E-6','Kanallar bereket getirir, ortak emek ve yönetim ister.','nobet'],
['gec','nobet','Nöbetleşe ekim',3,4,'K*1.1 E+5','Tarlalar sırayla dinlenir, verim uzun süre korunur.','kucuk'],
['gec','malikane','Büyük çiftlikler',3,4,'K*1.2 F+3 A-12 H-6','Köylü, büyük toprak sahibine bağlanır.','kucuk'],
['gec','ticaret','Ticaret ve zanaat',4,5,'K*1 F+8 H+4 B+2 A-4','Kentler çarşıyla büyür, servet de çarşıda toplanır.','petrol'],
['gec','kucuk','Atölye ve küçük çiftlik',5,6,'K*.8 A+5 E+4 S+3','Yavaş büyür, doğayı ve toplumu az sarsar.','temiz'],
['gec','fabrika','Kömürlü sanayi',5,6,'K*1.5 F+8 D+4 A-9 E-14 C+.16','Büyük üretim, dumanlı gökyüzü, kalabalık işçi mahalleleri.','temiz'],
['gec','petrol','Petrol ve tüketim',6,6,'K*1.6 F+13 E-14 C+.3','Ucuz enerji ve bolluk. Faturası gelecek kuşaklara kalır.','temiz'],
['gec','temiz','Yenilenebilir enerji',6,7,'K*1.1 E+6 F+4 C-.06','Kurulumu pahalı, uzun vadede temiz.'],
['gec','dongu','Döngüsel ekonomi',7,7,'K*.95 E+14 S+4 F-3 C-.1','Atık yok, aşırı büyüme de yok.'],
['gec','yildiz','Füzyon ve uzay madeni',7,7,'K*1.6 F+14 A-10','Enerji sınırı kalkar, kazanç az elde toplanabilir.'],

['dog','serbest','Herkese serbest',0,7,'F+4 E-5','Bugün kolaydır, yükü toprak taşır.'],
['dog','ortakk','Ortak kural',1,7,'S>39?E+11 F-2:E+2','Kullananlar sınırı birlikte koyar. Birlik 40 altındaysa kimse uymaz.'],
['dog','kutsal','Kutsal yasak',1,4,'E+13 F-6 H-3','Koruya girilmez, hayvanına dokunulmaz.','park'],
['dog','park','Koruma alanları',5,7,'E+12 F-5','Bazı yerler üretime kapatılır.'],
['dog','karbon','Emisyon sınırı',6,7,'E+18 F-9 C-.2','Havaya bırakılan her ton hesaba yazılır.','','cevre'],

['sin','evlilik','Akrabalık ve armağan',0,2,'S+2 r+2 w*.95','Yabancı akraba olur, barış armağanla korunur.','tuccar'],
['sin','savasci','Savaşçı zümre',1,4,'D+7 A-7 w*1.35 r-1','Savaş soylu bir meslektir.','prof'],
['sin','kapali','Kapalı sınır',1,7,'S+6 F-3 B-3 r-2 w*1.1','Dışarıdan kimse alınmaz.'],
['sin','tuccar','Açık pazar',2,5,'F+5 B+2 S-4 r+2 w*.95','Mal, insan ve haber girer. Eski bağlar gevşer.','acikk'],
['sin','yurtordu','Yurttaş ordusu',3,5,'S+6 D+3 F-3 w*1.3','Sözü olan, kalkan da taşır.','zorunluas'],
['sin','acikk','Açık sınır',5,7,'F+4 B+3 H+3 S-7 r+2 w*.95','Gelen kuralları kabul edince sizden sayılır.'],
['sin','zorunluas','Zorunlu askerlik',5,7,'D+8 S+4 H-6 F-4 w*1.5','Her genç belli süre orduya katılır.'],
['sin','prof','Profesyonel ordu',5,7,'D+4 F-3 w*1.35','Küçük, eğitimli ve pahalı.'],
['sin','nukleer','Nükleer caydırıcılık',6,7,'D+9 F-4 w*3 r-2','Kimse saldıramaz, yanlış bir karar her şeyi bitirebilir.'],

['hak','tore','Töre ve kan bedeli',0,2,'S+4 D-2','Suçu aile öder, barışı yaşlılar sağlar.','kisas'],
['hak','kisas','Yazılı kanun',2,3,'D+5 A+3','Kural herkesin göreceği yere kazınır.','yurth'],
['hak','baba','Baba ve bey otoritesi',2,5,'D+3 S+2 A-8 H-9','Mal, evlilik ve söz hakkı hane reisinindir.','esithak'],
['hak','agir','Ağır ceza',3,4,'D+9 H-12','Küçük suça da sert karşılık verilir.','olagan'],
['hak','dinh','Dinî hukuk',3,4,'S+8 D+3 H-5','Kural kutsal metinlere ve yorumculara dayanır.','esithak'],
['hak','yurth','Yurttaş hukuku',3,5,'H+8 A+3','Yurttaşın mahkemede savunma hakkı vardır.','esithak'],
['hak','esithak','Kanun önünde eşitlik',5,7,'H+10 A+8 S-2','Soy, servet ve inanç yargıda ayrıcalık sayılmaz.'],
['hak','esitkad','Kadın erkek tam eşitlik',5,7,'H+12 A+12 S-4','Söz, miras, iş ve oy hakkı herkes için aynıdır.','','esitlik'],
['hak','olagan','Olağanüstü hal',5,7,'D+10 H-18','Haklar güvenlik gerekçesiyle askıya alınır.'],
['hak','veri','Veri ve beden hakları',7,7,'H+14 A+2 D-4','Verisi ve bedeni üzerinde son söz kişinindir.'],

['hiz','usta','Usta ve çırak',0,4,'F+2','Bilgi el becerisiyle birlikte geçer.','okul'],
['hiz','yazman','Yazman okulu',2,4,'D+6 B+4 A-4','Okuma yazma küçük bir zümrenin işidir.','okul'],
['hiz','su','Su yolu ve lağım',2,5,'F+5 S+2 D-2','Temiz su, hekimden çok hayat kurtarır.','saglik'],
['hiz','medrese','Okul ve kitaplık',3,4,'B+6 H+2 F-2','Metinler toplanır, çevrilir ve tartışılır.','universite'],
['hiz','hastane','Vakıf hastanesi',4,5,'S+5 A+4 F-2','Yoksul da yatar, hekim de yetişir.','saglik'],
['hiz','universite','Özerk üniversite',4,6,'B+7 H+4 F-2','Bilginler kendi kurallarını koyar.','acik'],
['hiz','okul','Zorunlu eğitim',5,7,'A+6 B+5 F-3','Her çocuk okula gider.'],
['hiz','saglik','Herkese sağlık',5,7,'A+8 S+4 F-4','Aşı, hekim ve bakım yurttaşlık hakkıdır.'],
['hiz','acik','Açık bilim',6,7,'B+8 H+3 F-3','Araştırma herkese açıktır, kamu öder.'],
['hiz','gen','Gen tedavisi',7,7,'F+6 B+3 A-9','Hastalık doğmadan düzeltilir. Önce parası olan yararlanır.']];
const HEALTH=['su','hastane','saglik','gen'];
// Birbiriyle çelişen kanunlar: düzen kendi içinde tutarsızsa rıza düşer
const CLASH=[['kole','esithak','Kanun önünde eşitlik varken insanlar mal sayılıyor.'],['kole','esitkad','Tam eşitlik ilan edildi, ama kölelik sürüyor.'],['kole','anayasa','Anayasa özgürlük diyor, ülke köleyle çalışıyor.'],['kole','yurtordu','Köleyle çalışan ordu, yurttaştan fedakârlık istiyor.'],['kole','yurttas','Meydanda özgürlük konuşulurken tarlada zincir var.'],['meclis','onder','Kararı meclis veriyor, ama payı tek kişi dağıtıyor.'],['soy','esit','Önderlik soydan geçerken eşit pay kâğıt üstünde kalıyor.'],['coban','asar','Göçerden düzenli vergi toplanmaz.'],['malikane','ortakmal','Toprak hem ortak hem beyin olamaz.'],['malikane','yurttas','Beye bağlı köylü özgürce oy veremez.'],['yurttas','agir','Yurttaş meclisi kendi üyesini ezen cezalarla yönetiyor.'],['mutlak','esithak','Hükümdar kanunun üstündeyken kanun önünde eşitlik yok.'],['parti','esithak','Muhalefet yasakken kanun herkese eşit değil.'],['anayasa','olagan','Anayasa var, ama haklar askıda.'],['demok','olagan','Sandık var, ama haklar askıda.'],['anayasa','sansur','Cumhuriyet, yurttaşının sözünü yasaklıyor.'],['demok','sansur','Halk karar verecek, ama her şeyi öğrenemiyor.'],['sansur','medrese','Okul soru soruyor, sansür cevabı yasaklıyor.'],['sansur','universite','Üniversite özerk, kitaplar yasak.'],['sansur','acik','Bilim açık, sonuçları yasak.'],['resmi','acikk','Kapı herkese açık, inanç tek.'],['bayrak','acikk','Tek ulus anlatısı ile açık sınır birbirini zorluyor.'],['fabrika','karbon','Kömürle üretip emisyonu sınırlamak çelişiyor.'],['petrol','karbon','Petrole dayanıp emisyonu sınırlamak çelişiyor.'],['petrol','park','Koruma alanlarının altında petrol aranıyor.'],['algoritma','veri','Herkesi ölçen yönetim ile veri hakkı bir arada durmuyor.']];
// Birbirini besleyen kanunlar
const FIT=[['esit','meclis','Eşit pay ile ortak söz birbirini besliyor.'],['tahil','asar','Sayılabilen ürün, vergiyi kolaylaştırıyor.'],['sulama','yazman','Kanalları ve payları yazmanlar düzenliyor.'],['tapinak','rahip','Taht ile tapınak aynı elde.'],['savasci','malikane','Bey toprağı, toprak savaşçıyı besliyor.'],['yurttas','yurtordu','Oy veren, savunan da oluyor.'],['imparator','yazman','İmparatorluğu yazılı kayıt ayakta tutuyor.'],['lonca','ticaret','Çarşının kuralını çarşı koyuyor.'],['hayir','hastane','Vakıflar hastaneyi yaşatıyor.'],['resmi','dinh','İnanç ile hukuk aynı dili konuşuyor.'],['laik','universite','Özgür araştırma, tarafsız devlet.'],['anayasa','esithak','Anayasa herkese aynı ölçüyle uygulanıyor.'],['artan','saglik','Vergi, herkesin gördüğü hizmete dönüşüyor.'],['okul','bayrak','Okul ortak bir kimlik öğretiyor.'],['demok','cogul','Farklı sesler aynı mecliste.'],['demok','esitkad','Herkesin oyu, herkesin sözü.'],['ortakk','koop','Ortak iş, ortak doğa.'],['temiz','karbon','Temiz enerji, sınırın bedelini hafifletiyor.'],['dongu','park','Üretim doğanın hızına uyuyor.'],['ata','kutsal','Ataların ormanına kimse dokunmuyor.']];

// Düşünce akımları: kimlik, ad, ilk çağ, istediği kanunlar, karşı olduğu kanunlar, doğuş koşulu, metin, düşünürler
const IDEAS=[
['alay','Övünene gülmek',0,'esit meclis ortakmal','soy onder asar',s=>s.A>70,'Kimse kendini ötekinden büyük sayamaz.','Christopher Boehm buna ters hâkimiyet düzeni der: çoğunluk, güçlenmek isteyeni dizginler. Yaygınlığı tartışmalıdır.'],
['armagan','Armağan ahlakı',0,'evlilik acikk tuccar','kapali savasci',s=>1,'Vermek, almak ve karşılık vermek bağ kurar.','Marcel Mauss armağanın karşılıksız olmadığını gösterdi.'],
['atalar','Ataların sözü',0,'ata kutsal tore tapinak','kendi acikk',s=>s.S>50,'Eskiden beri nasılsa öyle yapılmalı.','Émile Durkheim’a göre kutsal olan, topluluğun kendi gücünün simgesidir.'],
['toprak','Toprak ana',1,'ortakk kutsal nobet kok','serbest',s=>s.E<75,'Toprak bizim değil, biz toprağın.','Birçok tarım toplumunda toprağın kutsallığı, kullanım sınırlarıyla birlikte görülür.'],
['gok','Göksel düzen',2,'rahip tapinak asar imparator','yurttas kendi',s=>s.D>25,'Yerdeki düzen göktekinin yansımasıdır.','Mısır’da Maat, Çin’de Göğün Buyruğu yöneteni hem yüceltir hem de adaletle yükümlü kılar.'],
['yazili','Yazılı adalet',2,'kisas yurth','tore agir',s=>1,'Kural herkesin göreceği yere yazılsın.','Hammurabi Kanunları en ünlü örnektir, ama daha eski Sümer kanunları da bilinir.'],
['erdem','Erdemli yönetici',3,'imparator yazman medrese sura','agir',s=>1,'Yöneten önce kendini yönetmeli.','Konfüçyüs, Platon ve Farabi iyi devleti yöneticinin erdemine ve eğitimine bağladı.'],
['yasaci','Kanun her şeyin üstünde',3,'agir imparator asar kisas','hayir meclis',s=>s.S<52||s.D>45,'İnsan iyi değildir, ödül ve ceza iyidir.','Han Feizi düzeni erdeme değil, açık ve sert kurallara dayandırdı.'],
['devletakli','Devlet aklı',3,'kral savasci asar mutlak','yurttas',s=>s.D>35,'Önce devlet ayakta kalmalı.','Kautilya, Nizamülmülk ve Machiavelli yönetmeyi bir beceri olarak inceledi.'],
['demos','Yurttaşlık',3,'yurttas yurth medrese yurtordu anayasa','kral rahip kole mutlak',s=>s.H>42,'Kanuna uyan, kanunu yapmalı.','Aristoteles yurttaşı yöneten ve yönetilen kişi olarak tanımlar. Atina’da kadınlar, köleler ve yabancılar bunun dışındaydı.'],
['kardes','Evrensel kardeşlik',3,'hayir acikk hastane millet','kole savasci',s=>s.A<65,'Soyu ne olursa olsun insan insandır.','Stoacılar, Budizm, Hristiyanlık ve İslam farklı yollardan evrensel bir topluluk fikri kurdu.'],
['asabiyye','Devletlerin ömrü',4,'sura yurtordu hayir','malikane',s=>s.S<55,'Rahatlık dayanışmayı, dayanışmanın kaybı devleti çözer.','İbn Haldun hanedanların yükseliş ve çöküşünü asabiyye ile açıkladı.'],
['esnaf','Esnaf ahlakı',4,'lonca hayir ticaret','malikane',s=>1,'Kazanç helal, terazi doğru olmalı.','Anadolu’da Ahilik, Avrupa’da loncalar mesleği ahlakla birleştirdi.'],
['akil','Akıl ve deney',4,'universite medrese su saglik laik acik','sansur resmi',s=>s.H>38,'Eski kitapta yazması yetmez, denemek gerekir.','İbn Heysem optikte deneyi sistemli kullandı, Francis Bacon yöntemi savundu.'],
['sozlesme','Toplum sözleşmesi',5,'anayasa esithak demok laik','mutlak kral parti olagan',s=>s.H>30||s.A<55,'İktidar yönetilenlerin rızasından doğar.','Hobbes, Locke ve Rousseau aynı benzetmeden farklı sonuçlar çıkardı. Montesquieu güçlerin ayrılmasını savundu.'],
['piyasa','Görünmez el',5,'ozel ticaret tuccar','lonca kamu',s=>1,'Herkes kendi çıkarını gözetirken toplum da kazanır.','Adam Smith serbest değişimi savundu, tekelleri ve tüccar birliklerini de eleştirdi.'],
['sosyalizm','Sınıf bilinci',5,'kamu koop artan saglik','ozel fabrika kole',s=>s.A<62,'Üreten biziz, yöneten de biz olmalıyız.','Marx ve Engels tarihi sınıf mücadelesiyle okudu. Uygulamaları ve sonuçları bugün de tartışılır.'],
['ulus','Ulus fikri',5,'bayrak zorunluas okul','imparator acikk millet',s=>1,'Aynı dili konuşan bir devlet kurmalı.','Ernest Renan ulusu birlikte yaşama isteği, Benedict Anderson hayal edilmiş cemaat olarak tanımlar.'],
['esitlik','Kadınların hakları',5,'esitkad okul saglik esithak','baba',s=>1,'Aklın cinsiyeti yoktur.','Mary Wollstonecraft eğitimde eşitliği savundu. Simone de Beauvoir kadınlığın toplumca kurulduğunu yazdı.'],
['kaldirma','Köleliğe son',4,'esithak ozel koop','kole malikane',s=>s.laws.pay=='kole'||s.laws.pay=='malikane'||s.laws.gec=='malikane','Hiçbir insan mal değildir.','Frederick Douglass köleliği kendi yaşamından anlattı. Haiti Devrimi köleliği isyanla yıktı.'],
['fayda','En çok kişinin iyiliği',5,'saglik okul su artan','sansur agir',s=>1,'Bir kanunun ölçüsü ürettiği mutluluktur.','Bentham hazzın hesabını önerdi. Mill buna bireysel özgürlüğün korunmasını ekledi.'],
['gelenek','Geleneğin hikmeti',5,'kral baba hayir resmi lonca','kamu sansur algoritma',s=>s.S>40,'Kuşakların kurduğunu bir gecede yıkmayın.','Edmund Burke toplumu yaşayanlar, ölüler ve doğacaklar arasında bir ortaklık saydı.'],
['devletsiz','Devletsiz düzen',5,'koop ortakk','parti mutlak olagan zorunluas',s=>s.D>55,'İnsanlar emir almadan da dayanışır.','Pyotr Kropotkin karşılıklı yardımın evrimde rol oynadığını savundu.'],
['cevre','Çevre bilinci',6,'karbon park temiz dongu ortakk','petrol fabrika serbest',s=>s.E<65||s.C>.6,'Sınırlı bir gezegende sınırsız büyüme olmaz.','Rachel Carson tarım ilaçlarının zararını halka anlattı. Elinor Ostrom ortak kaynakların korunabildiğini gösterdi.'],
['sosyaldevlet','Hakkaniyet olarak adalet',6,'artan saglik temel','ozel',s=>1,'Nerede doğacağını bilmesen nasıl bir düzen seçerdin?','John Rawls eşitsizliğin ancak en kötü durumdakinin yararınaysa haklı olduğunu savundu.'],
['asgari','Asgari devlet',6,'ozel','artan kamu temel zorunluas',s=>s.D>45,'Hakkıyla kazanılana kimse el koyamaz.','Robert Nozick ve Friedrich Hayek, farklı gerekçelerle devletin dağıtım yapmasına karşı çıktı.'],
['somurge','Sömürgeye son',6,'acikk esithak','savasci resmi olagan',s=>s.conq>0,'Başkasının efendisi olan özgür olamaz.','Frantz Fanon sömürgeciliğin iki tarafı da nasıl bozduğunu inceledi.'],
['gozetim','Gözetim eleştirisi',6,'veri esithak','algoritma parti sansur olagan',s=>s.H<55||s.D>55,'Sürekli izlenen insan kendi gardiyanı olur.','Michel Foucault gözetimin nasıl disiplin ürettiğini, Hannah Arendt totalitarizmin köklerini inceledi.'],
['kamusal','Kamusal akıl',6,'demok acik esithak','uzman algoritma sansur',s=>s.H>45,'Doğru karar, herkesin konuşabildiği yerde çıkar.','Jürgen Habermas meşruiyeti açık ve eşit tartışmaya dayandırır.'],
['otesi','İnsan ötesi',7,'gen algoritma yildiz','dongu veri',s=>1,'Beden ve ölüm aşılacak birer sınırdır.','Transhümanistler insanı teknolojiyle geliştirmeyi savunur. Eleştirenler eşitsizlik ve kimlik kaybından korkar.'],
['yarin','Gelecek kuşakların hakkı',7,'dongu karbon temiz park','petrol yildiz nukleer',s=>1,'Henüz doğmamış olanların da oyu sayılsın.','Hans Jonas teknoloji çağında sorumluluğun geleceğe uzanması gerektiğini yazdı.']];
// Modern düşüncelerin dünyada ortaya çıktığı yıl: düşünce notunda adı geçen eserin ya da olayın yılı.
// Bu yıldan sonra düşünce komşular ve ticaret yoluyla toplumlara yayılır (Gleditsch ve Ward, 2006). Ekranda gösterilmez.
const IDEAY={sozlesme:1651/* Hobbes, Leviathan */,piyasa:1776/* Smith, Ulusların Zenginliği */,sosyalizm:1848/* Marx ve Engels, Manifesto */,ulus:1789/* Fransız Devrimi */,esitlik:1792/* Wollstonecraft */,kaldirma:1791/* Haiti Devrimi */,fayda:1789/* Bentham */,gelenek:1790/* Burke */,devletsiz:1902/* Kropotkin */,cevre:1962/* Carson */,sosyaldevlet:1971/* Rawls */,asgari:1944/* Hayek */,somurge:1961/* Fanon */,gozetim:1951/* Arendt */,kamusal:1962/* Habermas */,yarin:1979/* Jonas */};
// Ülküler: oyuncunun kendi zafer tanımı
const AIMS=[['adil','Adil toplum','En yoksulun da karnı tok, başı dik olsun','Adalet ve Geçim'],['ozgur','Özgür toplum','Kimse kimsenin kulu olmasın','Özgürlük'],['kalici','Kalıcı düzen','Düzen kuşaklar boyu çökmesin','Rıza, Birlik ve çöküş yaşamamak'],['bilge','Bilgi uygarlığı','Bilinmeyen bilinir olsun','çağlara erken ulaşmak'],['doga','Doğayla denge','Dünya bulunduğu gibi bırakılsın','Doğa ve az ısınma'],['buyuk','Büyük güç','Adımızı dünya bilsin','bölge sayısı, nüfus ve Devlet']];

// Oyuncusuz sınamanın sonucu (hind.js ile üretilir, model değişince elle güncellenir) ve dayanılan kaynaklar
const HIND={n:'2.000',r:[
 ['Yönetimin ömrü','Ortalama 209, ortanca 170 yıl','41 imparatorlukta ortalama 220 yıl, 324 devlette en sık yaklaşık 200 yıl'],
 ['Demokrasi','1890’da %6, 1955’te %22, 1995’te %48','1900 öncesinde %10’un altında, 1960-1990 arasında %30-40, 2000’de yaklaşık %50'],
 ['Demokrasi yıkılışı','Toplumların yaklaşık %80’inde en az bir kez','Yoksul ülkede sık, zengin ülkede çok nadir. Oyunda da geçim ve okul korur'],
 ['Fetih','Toplumların %68’i en az bir kez fethedildi','Doğrudan karşılaştırılabilecek bir oran bulamadık'],
 ['Kadın erkek tam eşitlik','1995’te %8','2022’de 190 ekonominin 14’ü, yani %7'],
 ['Özgür olmayanlar','İmparatorluk çağında nüfusun yaklaşık %12-17’si, sanayiyle birlikte azalır','Kölelik yakın dönem toplum kayıtlarında Afrika’da %80, Akdeniz çevresinde %61, Güney Amerika’da %27 oranında görülür. Nüfus payı için genel bir ölçüm yok'],
 ['Eşitsizlik','Avcıda 12, ilk çiftçide 17, imparatorlukta 72 (0-100 oyun puanı)','Ev büyüklüğü Gini ortancası: avcıda 0,17, bahçecide 0,27, çiftçide 0,35. Yön aynı, ölçekler farklı'],
 ['Avcı nüfusu','km² başına 0,14 kişi','0,01 ile 1 arası, çevreye göre değişir']]};
const SRC=[
 ['Tilly, 1985','https://www.cambridge.org/core/books/bringing-the-state-back-in/war-making-and-state-making-as-organized-crime/7A7B3B6577A060D76224F54A4DD0DA4C','Savaş, haraç ve devlet kurmanın birbirini beslemesi. Haraç isteyen komşu olayı buna dayanır.'],
 ['Walt, 1985','https://muse.jhu.edu/article/446108/summary','Devletler tehdide karşı birleşir. İttifak teklifi olayı.'],
 ['Fearon, 1995','https://doi.org/10.1017/S0020818300033324','Savaş pahalı olduğundan pazarlık hep mümkündür. Sınır anlaşmazlığı olayı.'],
 ['Russett ve Oneal, 2001','https://www.cambridge.org/core/journals/perspectives-on-politics/article/triangulating-peace-democracy-interdependence-and-international-organizations-by-bruce-russett-and-john-oneal-new-york-norton-2001-393p-2270-paper/F22E05D5FE3942DB2295312148C159B6','Ticaret yapan devletler arasında çatışma daha seyrek. Tüccar olayı.'],
 ['ABD Ulusal Akademileri, 2017','https://doi.org/10.17226/23550','Göçün ekonomik etkileri. Kaçanlar olayı.'],
 ['Scheffer ve ark., 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10691336/','Devletlerin yıkılma riski ilk iki yüzyılda artar, sonra sabitlenir. İktidarın el değiştirmesi buna dayanır.'],
 ['Arbesman, 2011','https://www.gwern.net/doc/history/2011-arbesman.pdf','İmparatorlukların ömür dağılımı. Oyunda iktidar hesabı onar yıllık adımlarla yapılır.'],
 ['Boix, Miller ve Rosato, 2013','https://www.princeton.edu/~cboix/Boix_Miller_Rosato%20--%20Final_CPS.pdf','1800’den bugüne demokratik ülkelerin payı.'],
 ['Boix, 2011','https://www.princeton.edu/~cboix/apsr%20-%20democracy,%20development%20and%20the%20international%20system.pdf','Gelir hem demokrasiye geçişi hem de kalıcılığını etkiler. Demokrasinin yıkılma riski buna dayanır.'],
 ['Dünya Bankası, 2023','https://wbl.worldbank.org/content/dam/sites/wbl/documents/2023/Executive%20Summary.pdf','Kadınların yasal hakları, 190 ekonomi.'],
 ['Hrnčíř ve Květina, 2017','https://hraf.yale.edu/hypotheses/3677','Kölelik karmaşıklıkla artar, en karmaşık toplumlarda azalır.'],
 ['Acemoğlu ve Jackson, 2014','https://www.nber.org/papers/w20369','Normla çatışan kanun ters tepebilir, adım adım sıkılaştırmak daha etkilidir. Uygulanma yüzdesi buna dayanır.'],
 ['Kohler ve ark., 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5714260','Servet farkı evcilleştirme ve siyasi ölçekle birlikte büyür.'],
 ['Bogaard ve ark., 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12036991','Tarıma geçiş tek başına hemen eşitsizlik doğurmaz. Oyunda da ilk çiftçiler uzun süre eşit kalır.'],
 ['Turchin ve ark., 2013','https://pmc.ncbi.nlm.nih.gov/articles/PMC3799307','Toplumlar arası savaş büyük ölçekli kurumları yayar. Komşu baskısı buna dayanır.'],
 ['North, Wallis ve Weingast, 2006','https://www.nber.org/papers/w12795','Düzen çoğu zaman seçkinlerin ayrıcalık paylaşımıyla kurulur. Güç dengesi buna dayanır.'],
 ['4,2 bin yıl olayı, 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC11297131','Bu kuraklık küresel değildir. Oyunda da iklim şokları bölgeye göre farklı vurur.'],
 ['Demokrasi verileri, Our World in Data','https://ourworldindata.org/democracy','Yönetim biçimlerinin son iki yüzyıldaki yayılışı.']];
// Kurucu soruların notlarında adı geçen ölçümler. Her biri yayımlanmış kaynakla tek tek karşılaştırıldı (Aralık 2026).
const SRCQ=[
 ['Hansen, 1991','https://search.worldcat.org/search?q=The+Athenian+Democracy+in+the+Age+of+Demosthenes','Atina demokrasisinde kura ve seçim.'],
 ['Forsdyke, 2005','https://doi.org/10.1515/9781400826865','Sürgün, çömlek oyu (ostrakismos) ve demokrasi.'],
 ['Dalgaard ve ark., 2022','https://econpapers.repec.org/RePEc:eee:jcecon:v:50:y:2022:i:4:p:896-916','Roma yollarının kalıcı ve kalıcı olmayan etkisi.'],
 ['Scheve ve Stasavage, 2016','https://news.stanford.edu/stories/2016/04/higher-taxes-rich-driven-mass-mobilizations-changing-beliefs-stanford-expert-says','Zenginin vergisini kitlesel savaş yükseltti (Taxing the Rich).'],
 ['Freeman ve Medoff, 1984','https://www.nber.org/papers/w0364','Sendikanın iki yüzü: tekel ve ortak ses.'],
 ['Moser, 2005','https://www.nber.org/papers/w9909','Patent yasaları buluşun miktarını değil yönünü değiştirdi.'],
 ['Cutler ve Miller, 2005','https://pubmed.ncbi.nlm.nih.gov/15782893/','Temiz su ve ölümlerin düşüşü (düzeltilmiş rakamlarla).'],
 ['Alesina ve Summers, 1993','https://econpapers.repec.org/RePEc:mcb:jmoncb:v:25:y:1993:i:2:p:151-62','Merkez bankası bağımsızlığı ve enflasyon.'],
 ['Andersson, 2019','https://doi.org/10.1257/pol.20170144','İsveç karbon vergisi ve ulaşım salımı.'],
 ['Zuboff, 2019','https://www.sfu.ca/~palys/Zuboff-2018-Ch03-TheDiscoveryOfBehavioralSurplus.pdf','Gözetim kapitalizmi ve davranış artığı (tartışmalı).'],
 ['Kangas ve ark., 2020','https://stm.fi/en/-/perustulokokeilun-tulokset-tyollisyysvaikutukset-vahaisia-toimeentulo-ja-psyykkinen-terveys-koettiin-paremmaksi','Finlandiya temel gelir deneyi.'],
 ['Dış Uzay Antlaşması, 1967','https://www.nasa.gov/history/SP-4225/documentation/cooperation/treaty.htm','Gök cisimleri hiçbir devletin egemenliğine geçemez (2. madde).'],
 ['Bentley ve ark., 2012','https://doi.org/10.1073/pnas.1113710109','İlk Avrupa çiftçilerinde kadınların başka yerlerden gelmesi; erkek soyuna bağlı yerleşim.'],
 ['Kuijt ve Finlayson, 2009','https://doi.org/10.1073/pnas.0812764106','Dhra’da tarımdan önce yapılmış ortak ambarlar.'],
 ['Dietrich ve ark., 2012','https://doi.org/10.1017/S0003598X00047840','Göbekli Tepe’de şölen ve ortak kutsal yapı.'],
 ['Hayden, 2014','https://doi.org/10.1017/CBO9781107337688','Şölenle itibar ve borç kurarak eşitsizliğin doğması.'],
 ['Kohler ve ark., 2017','https://doi.org/10.1038/nature24646','Ev büyüklüğünden eşitsizlik; büyük evcil hayvanların etkisi.'],
 ['Wittfogel, 1957','https://yalebooks.yale.edu/','Oriental Despotism: büyük sulama ve despotizm (karşı görüşle birlikte verildi).'],
 ['Lansing, 1991','https://press.princeton.edu/books/paperback/9780691130668/priests-and-programmers','Bali’de su tapınaklarıyla merkezsiz sulama yönetimi.'],
 ['Mayshar, Moav ve Pascali, 2022','https://doi.org/10.1086/718372','Devletin kaynağı: toprak verimi değil, el konulabilir tahıl.'],
 ['Ialongo, Hermann ve Rahmstorf, 2021','https://doi.org/10.1073/pnas.2105873118','Tunç Çağı ağırlık birimlerinin aşağıdan yukarı yayılması.'],
 ['Ogilvie, 2019','https://press.princeton.edu/books/hardcover/9780691137544/the-european-guilds','Avrupa loncaları: tekel kârı ve dışlama.'],
 ['Kuran, 2001','https://doi.org/10.2307/3185418','Vakıf: kamu hizmeti, güvence ve katılık.'],
 ['Rubin, 2017','https://doi.org/10.1017/9781139568272','Faiz yasağı ve yöneticilerin dinî meşruiyete dayanması.'],
 ['Stasavage, 2014','https://doi.org/10.1017/S0003055414000173','Özerk kentlerin önce hızlı, sonra yavaş büyümesi.'],
 ['Cantoni ve Yuchtman, 2014','https://doi.org/10.1093/qje/qju007','Ortaçağ üniversiteleri ve pazarların çoğalması.'],
 ['Fehr ve Gächter, 2002','https://doi.org/10.1038/415137a','Bedavacıyı cezalandırma olanağı iş birliğini ayakta tutar.'],
 ['Herrmann, Thöni ve Gächter, 2008','https://doi.org/10.1126/science.1153808','16 kentte bazı katılımcılar iş birliği yapanı da cezalandırdı.'],
 ['Alberti, 2014','https://doi.org/10.1371/journal.pone.0091510','Grup büyüklüğü ve ölçek sıkıntısı: 127 kişide kritik eşik (Johnson 1982 kuramı üzerine).'],
 ['Woodburn, 1982','https://www.jstor.org/stable/2801707','Hemen tüketen ve depolayan avcı-toplayıcılar; eşitlikçilik.'],
 ['Hill ve ark., 2011','https://doi.org/10.1126/science.1199071','32 avcı-toplayıcı toplumda aynı obada yaşayanların çoğu akraba değil.'],
 ['Dal Bó, Foster ve Putterman, 2010','https://doi.org/10.1257/aer.100.5.2205','Oyla seçilen kural, dayatılandan daha çok iş birliği sağladı.'],
 ['Mayshar, Moav ve Pascali, 2022','https://doi.org/10.1086/718372','Devlet verimli topraktan çok, el konabilen tahıldan doğdu.'],
 ['Borgerhoff Mulder ve ark., 2009','https://doi.org/10.1126/science.1178336','21 küçük ölçekli toplumda servet aktarımı ve eşitsizlik.'],
 ['Alesina, Giuliano ve Nunn, 2013','https://doi.org/10.1093/qje/qjt005','Saban tarımı ve bugünkü cinsiyet rolleri.'],
 ['Turchin ve ark., 2022','https://doi.org/10.1126/sciadv.abn3517','Toplumsal karmaşıklığın iki ana etkeni: tarım ve savaş teknolojisi.'],
 ['Cox, Arnold ve Villamayor Tomás, 2010','https://www.ecologyandsociety.org/vol15/iss4/art38/','Ostrom ilkelerini sınayan 91 çalışmanın derlemesi.'],
 ['Blanton ve Fargher, 2008','https://link.springer.com/book/9780387738765','Halkından gelir toplayan modern öncesi devletler daha çok kamu hizmeti verdi.'],
 ['Big Gods çalışmasının geri çekilmesi, 2021','https://www.nature.com/articles/s41586-021-03656-3','Ahlaki tanrılar ve büyük toplumlar tartışması.'],
 ['Schulz ve ark., 2019','https://doi.org/10.1126/science.aau5141','Akraba evliliği yasakları ve yabancıya güven.'],
 ['Allen, 2009','https://www.nuffield.ox.ac.uk/Users/Allen/engelspause.pdf','Engels duraklaması: 1780–1840 arasında üretim ve ücret.'],
 ['Goldin, 1995','https://www.nber.org/papers/w4707','Kalkınma boyunca kadın istihdamının U biçimi.'],
 ['Pettigrew ve Tropp, 2006','https://doi.org/10.1037/0022-3514.90.5.751','Temas kuramı: 500’den fazla çalışmanın derlemesi.'],
 ['Davenport, 2007','https://doi.org/10.1146/annurev.polisci.10.101405.143216','Baskının muhalefete etkisi tutarsız çıkıyor.'],
 ['Hickel ve Kallis, 2020','https://doi.org/10.1080/13563467.2019.1598964','Yeşil büyümenin hızı tartışması.'],
 ['OECD, 2020','https://doi.org/10.1787/339306da-en','Kurayla seçilen yurttaş meclislerinin yaklaşık 300 örneği.']];
