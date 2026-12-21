# İçerik paketi biçimi

Oyuncular kendi kurucu sorularını bir JSON paketiyle ekleyebilir: başlangıç ekranında ya da Halkınız sekmesinde **İçerik paketi**.
Paket yalnızca soru ekler. Modelin tarih ayarını korumak için:

- Kanun değiştiren etki (`L:`) yoktur.
- Etkiler yalnız göstergelere yazılır: `F` geçim, `S` birlik, `A` adalet, `H` özgürlük, `E` doğa, `D` devlet, `M` rıza.
- Her etki en çok ±8'dir.
- Paket soruları oyunda "oyuncu paketi, bilimsel dayanağı doğrulanmadı" diye işaretlenir.
- Aynı anda tek paket yüklü olabilir, en çok 60 soru.
- Paket değişince oyunun gidişatı da değişir; dünya koduyla karşılaştırma yapan arkadaşlar aynı paketi kullanmalı.

## Örnek

```json
{
  "ad": "Örnek paket",
  "yazar": "Adınız",
  "sorular": [
    {
      "id": "su_hakki",
      "tema": "ortak",
      "cagdan": 2,
      "caga": 5,
      "soru": "Kuraklıkta kuyu kimin?",
      "metin": "Yağmur iki yıldır yağmadı. Köyün tek derin kuyusu bir ailenin tarlasında.",
      "neden": "Kuraklık uzadı.",
      "agirlik": 1.2,
      "secenekler": [
        { "ad": "Herkes sırayla çeker", "kalici": "S+3 A+2", "bir_kez": "F-2" },
        { "ad": "Sahibi satar", "kalici": "F+2 A-4", "bir_kez": "" },
        { "ad": "Yönetim dağıtır", "kalici": "D+3 H-2", "bir_kez": "" }
      ],
      "arastirma": "Elinor Ostrom ortak kaynakların, kullananların kendi koyduğu kurallarla uzun süre yönetilebildiğini gösterdi (Governing the Commons, 1990).",
      "kanit": "Güçlü: çok sayıda saha çalışması"
    }
  ]
}
```

## Alanlar

| Alan | Zorunlu | Açıklama |
|---|---|---|
| `ad` | evet | Paketin adı (en çok 40 harf) |
| `yazar` | hayır | Yazarın adı |
| `sorular[].id` | evet | Harf, rakam ve alt çizgi; paket içinde tekil |
| `tema` | evet | `isbirligi`, `olcek`, `miras`, `siddet`, `itaat`, `akraba`, `bilgi`, `ortak`, `emek`, `seckin`, `biz`, `denge`, `gelecek`. Aynı temadaki yeni karar eskisinin kalıcı etkisini değiştirir |
| `cagdan`, `caga` | evet | 0 Ateş, 1 Tohum, 2 Yazı, 3 Bilgelik, 4 Kervan, 5 Makine, 6 Ağ, 7 Ufuk |
| `soru`, `metin` | evet | Başlık ve durum anlatımı |
| `neden` | hayır | "Neden şimdi?" satırı |
| `agirlik` | hayır | Gündeme gelme ağırlığı, 0,2–3 (varsayılan 1) |
| `secenekler` | evet | 2–4 seçenek. `kalici`: düzene işleyen etki; `bir_kez`: yalnız o tur |
| `arastirma`, `kanit` | hayır | Dayandığınız çalışma ve kanıtın gücü. Gerçek bir yayın yazın |
