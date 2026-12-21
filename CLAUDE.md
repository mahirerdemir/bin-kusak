# Bin Kuşak — Claude Code için proje notları

Kullanıcıyla Türkçe konuş. Oyundaki bütün metinler Türkçedir; yeni metni de Türkçe yaz.

## Oyun ne?
İlk insandan (MÖ 70.000) geleceğe (2235) uzanan, 80 turluk, kanun koymaya dayalı bir toplum simülasyonu.
Civilization gibi tarih boyunca ilerler ama oyuncu bina ya da asker seçmez; Democracy serisi gibi kural koyar.
Toplum oyuncu olmadan da kendi kendine yürür: gruplar, iklim, salgın, fetih ve seçkin rekabeti düzeni değiştirir.
Oyuncu "deus ex machina" gibidir: en çok dört **ana kural** koyar; kuralın ne kadar uygulanacağını toplum belirler.
Net bir zafer yoktur; oyuncu bir **ülkü** (kendi zafer tanımı) seçer. Ayrıntı: `docs/TASARIM.md`.

## Kullanıcının kesin istekleri
- **Gerçekçilik en önemli ölçüt.** Model tarihten daha iyimser ya da nazik olmamalı. Bir sapma görürsen not düşüp
  bırakma, düzelt. Her ayardan sonra `npm run tarih` çalıştır ve sonucu `docs/TASARIM.md` içindeki tarih tablosuyla karşılaştır.
- **Kaynak uydurma.** Oyundaki her araştırma notu gerçek, doğrulanmış bir yayına dayanmalı. Doğrulayamadığını "doğrulanmadı" diye işaretle.
- Önemsiz, anekdot gibi kararlar istemiyor ("övünen avcı" kaldırıldı). Kararlar toplumu kuran yapısal sorular olmalı.
- Her oyun farklı açılmalı; sabit sıralı olay yok.
- Az ama anlamlı parametre. Gösterge sayısını artırmadan önce sor.
- Değişikliğe onay adımı, geri alma ve tur özeti zorunlu. Arayüz telefonda (390 px) da rahat kullanılmalı.

## Yapı
Derleme adımı ve kütüphane yok: düz HTML, CSS ve JavaScript. `build.mjs` her derlemede betiklere `?v=` sürümü ekler (önbellek eski kodu tutmasın) ve sağ alttaki sürüm etiketine (`#surum`) derleme tarihini ve commit kısaltmasını yazar. Yazı tipleri Google Fonts'tan (Gabarito, Figtree).
`src/` parçaları `node build.mjs` ile `dist/` klasörüne birleşir. **Yalnızca `src/` düzenlenir, `dist/` üretilir.**

| dist dosyası | src parçaları | İçerik |
|---|---|---|
| `data.js` | `data.js` | Göstergeler, kanunlar (LAWS), düşünceler (IDEAS), çağlar, takvim, çelişki ve uyumlar, ülküler, kaynakça (SRC), tarih tablosu (HIND) |
| `model.js` | `m1.js` + `worldgen.js` + `names.js` + `m2.js` | Simülasyon. Ekrandan bağımsız, Node'da da çalışır. `names.js` isimleri tohumdan karma ile üretir, `rnd(s)`'e dokunmaz |
| `events.js` | `shocks.js` + `qs.js` | Sarsıntılar (39) ve araştırmaya dayalı kurucu sorular (41) |
| `ui.js` | `u1.js` `p_draw.js` `u2.js` `p_chart.js` `u3.js` `u5.js` `p_inp.js` `u4.js` | Ekranlar, harita çizimi, grafik, dokunma. `u5.js`: kronik, sonuç kartı, dünya kodu, kararın geri dönüşü dışındaki yeni ekranlar, oyun sonu bedeli, ses (WebAudio, dosyasız), içerik paketleri (`docs/PAKET.md`) |
| `map.js`, `index.html` | aynı adla | Altıgen harita, sayfa ve CSS |

### Modelin çekirdeği
- Göstergeler: F geçim, S birlik, A adalet, H özgürlük, E doğa, D devlet, M rıza (sonuç); ayrıca N nüfus, B bilgi, C ısınma.
- `target(s)` her göstergenin gidişatını (hedef düzeyini) üretir; gösterge her tur farkın bir kısmını kapatır.
  Ekrandaki bütün öngörüler `after()` ve `target()` üzerinden gelir: arayüz ile model çelişmesin diye **öngörüyü başka yerde hesaplama**.
- Toplum: `GRP` (üretenler, varlıklılar, inanç ve bilgi çevresi, asker ve memurlar), `power()` güç dengesi,
  `util()` grubun bir etkiden kazancı, `stand()` bir alandaki seçeneklere toplumun desteği, `expect()` uygulanma yüzdesi,
  `leaning()` oyuncu karışmazsa sorunun nasıl çözüleceği.
- Kanun durumu: `s.laws` kâğıttaki kural, `s.prac` sahadaki eski uygulama, `s.imp` uygulanma yüzdesi, `s.guard` oyuncunun ana kuralları (en çok `MAXG`=4), `s.hab` alışkanlık.
- `step(s)` bir tur, `run(s)` önemli bir şey olana kadar en çok 5 tur ilerletir.
- Takvim (`CAL`) 80 tur, ama model 50 turluk eski takvimle (`CAL0`) ayarlı. Adım başına işleyen her olasılık ve artış `zOf(s)` (kısa turun eski tura oranı) ile ölçeklenir; tur farkı gereken yerde `dT()` eski tur cinsinden süre verir. **Yeni bir süreç eklerken tur sayma: `zP`, `dT` ya da `yrs` kullan.** Oyuncusuz toplum soruları eski sıklıkta çözer (`qK`), oyuncunun kararı her tur işler.
- Tarihsel süreçler `m2.js` içinde: iklim takvimi (`CLIM`), iktidar değişimi (onar yıllık adımlar), demokrasinin yıkılması (`demR`),
  zorla çalıştırılanlar (`kulT`), fetih ve haraç (`s.vas`), salgın, seçkin birikimi (`s.el`), demografik dönüşüm.
- Rastgelelik `rnd(s)` ile tohumludur; aynı tohum aynı tarihi verir.

### İçerik biçimi
Etki dizileri: `F+5 S-3 A*1.2`, kanun getirme `L:kanun1,kanun2` (çağa uyan ilki), düşünce `i:demos+6`, koşul `S>50?F+8:F-6`.
Komşu olaylarında (`shocks.js` sonundaki `nb` listesi) olayın geldiği komşuya: `p+10` ilişki, `w+1` savaş, `t+1` ticaret, `y+1` ittifak.
Çekiliş (`draw`): her oyun başında Ateş Çağı sonrası soruların %30u gündemden çıkar (`s.evw`), yanıtlanan soru iki çağ dönmez, soru kalmazsa komşu olayı ya da `sakin` tur gelir.
Yeni kanun, soru ya da sarsıntı eklemek için çoğu zaman yalnızca `src/data.js`, `src/qs.js` ya da `src/shocks.js` değişir.

## Çalışma düzeni: tek kaynak GitHub
Bu projenin tek doğru kaynağı GitHub'daki `main` dalıdır (`mahirerdemir/bin-kusak`). Kullanıcı projeye farklı yerlerden
(PC'de Claude Code, telefonda Claude sohbeti) müdahale eder; geçerli olan her zaman GitHub'ın son halidir.
- Claude Code açılırken `.claude/settings.json` içindeki SessionStart kancası `git pull --ff-only` çalıştırır; çıktısında hata ya da "behind/ahead" görürsen önce onu çöz. Kanca çalışmadıysa da işe başlamadan önce `git pull` ile `main`'in son halini al. Yerelde gönderilmemiş eski değişiklik varsa GitHub'dakinin üstüne yazma; önce kullanıcıya sor.
- Her iş biriminden sonra `npm test` geçince commit at ve hemen `main`'e gönder (`git push`). Gönderilmemiş iş bırakma.
- `main`'e her gönderide GitHub Actions (`.github/workflows/pages.yml`) oyunu derleyip sabit linke yayımlar: https://mahirerdemir.github.io/bin-kusak/ . Gönderiden sonra yayımın başarılı olduğunu kontrol et.
- Çakışma olursa GitHub'daki hali esas al, kendi değişikliğini onun üstüne yeniden uygula.

## Komutlar
```
npm run build    # dist/ üret
npm test         # içerik doğrulama + 8 bot stratejisiyle 60'ar oyun. "içerik []" çıkmalı
npm run tarih    # oyuncusuz 1000 tarih: yıllara göre ortanca değerler, yönetim ömrü, demokrasi payı, fetih
npm run oyna     # tarayıcıda telefon ve masaüstü boyunda bütün oyunu (80 tur) oynar, ekran görüntüleri tests/ekran/ içine
npm run eski     # eski kayıtların açıldığını sınar
```
Tarayıcı testleri için bir kez: `pip install playwright` ve `python -m playwright install chromium`.
Oyunu denemek için `dist/index.html` dosyasını tarayıcıda açmak yeter.

## Kurallar
- Her değişiklikten sonra `npm test` ve arayüz değiştiyse `npm run oyna`. JS hatası sıfır olmalı.
- Takvim değişirse eski takvimi saklayıp (`CAL2` gibi) `u4.js` içindeki `toCal` ile yıl üzerinden taşı, `cal` sürümünü artır. Kayıt anahtarı `localStorage['bin-kusak-2']`. Durum nesnesine alan eklerken `u4.js` içindeki yükleme kodunda varsayılan değer ver; eski kayıtlar açılmaya devam etmeli (`npm run eski`).
- Ekranda tarihsel bir iddia gösteriyorsan kaynağını `SRC` listesine ekle.
- Puan büyüklükleri oyun ayarıdır; araştırma yalnızca etkinin yönünü destekler. Oyuncuya da böyle söyleniyor, öyle kalmalı.
