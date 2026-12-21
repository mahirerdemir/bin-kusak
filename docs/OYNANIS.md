# Oynanabilirlik analizi ve yol haritası (Aralık 2026)

Başarı ölçütü: çok satmak değil, **hayran kitlesinin bağlılığı** (oyunu yeniden oynamak, anlatmak, paylaşmak, geri dönmek).

## 1. Dayanaklar

| Kaynak | Ne diyor | Bizim için anlamı |
|---|---|---|
| Ryan, Rigby, Przybylski 2006, *Motivation and Emotion* 30:347 (https://doi.org/10.1007/s11031-006-9051-8) | Özerklik, yeterlik ve ilişkililik duyguları oyundan keyif almayı ve yeniden oynamayı bağımsız olarak yordar. Yeterlik ve özerklik algısı kontrollerin sezgiselliğiyle de ilişkili. | Üç ihtiyacı ayrı ayrı besle. İlişkililik şu an hiç yok (tek oyunculu, paylaşım yok). |
| Sid Meier, GDC 2012 (https://gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions) | İlginç karar: bedeli olan, duruma bağlı, oyun tarzını yansıtan, kısa/uzun vade çatışması içeren, bilgisi yeterli ve **geri bildirimi olan** karar. "En kötüsü karardan sonra öylece devam etmek." Karmaşık kararlar art arda gelirse kontrol kaybı, sakin anda önemsiz karar sıkıcılık. | Kurucu sorular bu ölçütlere uyuyor. Eksik olan: kararın birkaç tur sonraki sonucunu oyuncuya geri göstermek. |
| Tynan Sylvester, *The Simulation Dream* (https://gamedeveloper.com/design/the-simulation-dream) | Oyunun değeri oyuncunun zihnindeki modeldir; algılanmayan sistem bir şey katmaz. Birbirine dolanmış karmaşıklık neden-sonucu gömer. Hikâyenin duygusunu oyuncu ekler (apofeni): tanıdık roller, isimler, insani değerler. Ayrıntı için "tüy karmaşıklığı": ana sisteme geri dönmeyen renk. | Modeli basitleştirme, **okunur** yap. İsimli kişiler ve hanedanlar ekle; bunlar modele yeni değişken eklemeden hikâye üretir. |
| Crusader Kings III geliştirici notları (https://forum.paradoxplaza.com/forum/threads/ck3-dev-diary-0-the-vision.1265472/) ve eğitim yenilemesi (https://gamedeveloper.com/design/deep-dive-refreshing-the-crusader-kings-iii-tutorial-mode-through-optimized-ux) | Olaylar alttaki simülasyona bağlı olmalı ki oyuncu "kendi hikâyesini" hatırlasın. Eğitim tutundurmayı etkiliyordu; 67 metin kutusu üçte bire indirildi. İlkeler: kademeli açılım, basitleştirme değil açıklık, oyuncunun zamanına saygı, dışarıdan test edenler. | Gerçekçilikten taviz vermeden açıklık. Metinleri kısalt, ayrıntıyı katlanır yap. Dışarıdan oyuncu testi yap. |
| Frostpunk incelemeleri (ör. https://gamespot.com/reviews/frostpunk-review-damned-if-you-do-damned-if-you-do/1900-6416899/) | Hiçbir seçenek kesin iyi değil; şefkatli seçim çoğu zaman kısa vadede bedel. Oyuncuya seçimlerinin bedelini hatırlatmak güçlü etki yaratıyor; oyun sonunda "Değdi mi?" diye soruyor. | Oyun sonu bilançosunu oyuncunun kendi kararlarıyla yüzleşmesine çevir. |
| Democracy 4, Cliff Harris (https://www.positech.co.uk/cliffsblog/2023/02/) | Aşırı karmaşıklık bilinçli: oyuncu bunalıp sezgiyle karar versin; bazı oyuncuların kaçmasını göze alıyor. | Karşı görüş. Bizim hedefimiz (telefon, bağlılık) Sylvester ve CK3 çizgisine daha yakın; gerçekçilik modelde kalır, ekranda okunurluk öncelikli. |

## 2. Oyunun şu anki durumu (ölçüm)

- 66 kurucu soru, 46 sarsıntı. Karar penceresi, etki satırları hariç ortanca 55 kelime (43–87). Etkiler, destekleyenler ve direnenlerle birlikte yaklaşık 120–150 kelime.
- 80 tur. Oyuncusuz oyunda tur başına ortalama 2 haber, tur özeti ortalama 27 kelime (en çok 98).
- Ses yok. Paylaşım yok. İsimli kişi yok: toplum yalnız sayılar ve gruplarla anlatılıyor.
- Telefon düzeni Aralık 2026'da düzeltildi: harita alanı ~130 pikselden ~480 piksele çıktı.

## 3. Yol haritası

Aralık 2026: sekiz maddenin hepsi ilk sürümüyle uygulandı (isimler `src/names.js`, geri dönüş `fbLine` `src/u3.js`, kronik/kart/dünya kodu/bedel/ses/paket `src/u5.js`, harita `src/map.js`). Sıradaki iş: 3–5 kişilik dışarıdan oyuncu testi ve bulgulara göre ayar. Ertelenenler: commit geçmişinden kullanıcı adının temizlenmesi ve kısa alan adı (binkusak.com gibi).


1. **İsimli tarih (apofeni):** Hanedan ve yönetici adları, dört grubun önde gelen kişileri, komşu hükümdarları. Olaylar bu kişiler üzerinden anlatılır ("Hanedanın dördüncü kuşağı..."). Modele değişken eklemez, yalnız anlatım katmanı. *İlişkili ihtiyaç: özerklik, apofeni.*
2. **Kararın geri dönüşü:** Bir kurucu karar 3–6 tur sonra belirgin bir sonuç doğurunca tur özetinde "Kararınızın sonucu" olarak gösterilir. *Meier: geri bildirim. SDT: yeterlik.*
3. **Kronik ve paylaşım:** Oyun içinde kendi tarihinizin okunur anlatısı (dönüm noktaları seçilerek: ilk devlet, en uzun hanedan, fetih, devrim). Oyun sonunda tek sayfalık sonuç kartı ve **dünya kodu**: arkadaşınız aynı başlangıçla oynayıp tarihlerinizi karşılaştırır. *SDT: ilişkililik. Sadık topluluk paylaşılan hikâyelerden beslenir.*
4. **Haritada okunur kanunlar:** Kölelik, sansür, meclis, haraç, sanayi gibi düzenler haritada görünür. *Sylvester: algılanmayan sistem yok sayılır.*
5. **Okuma yükü:** Karar penceresinde kanıt notu ve destek/direnç satırları katlanır; ilk bakışta soru, seçenekler ve tek satır etki. *CK3: kademeli açılım.*
6. **Oyun sonu yüzleşmesi:** Bilançoda ülküye ek olarak kararlarınızın bedeli ("Kimin pahasına?").
7. **Ses:** Çağa göre ortam sesi, önemli olaylarda kısa işaret sesi.
8. **İçerik paketleri (modlanabilirlik):** Soru ve kanunlar zaten veride; oyuncunun kendi paketini yükleyebilmesi uzun vadeli topluluk için.

Ölçüm: Telemetri yok ve gizlilik nedeniyle eklenmeyecek. Her büyük adımdan sonra 3–5 kişilik dışarıdan oyuncu testi önerilir (CK3 ekibi de dışarıdan test edenler kullandı).

Not: Ödül, başarım gibi dış ödüller bilinçli olarak listede yok. Bağlılık hedefi iç motivasyon (özerklik, yeterlik, ilişkililik) üzerinden kuruluyor.
