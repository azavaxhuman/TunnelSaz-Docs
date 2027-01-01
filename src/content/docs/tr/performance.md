---
title: Hız ve kararlılık ölçümü
description: Tünel seçmek için gecikmeyi, aktarım hızını ve kesintileri ayrı ayrı ölçün.
---

Bu sayfa her ölçüm sayısının neyi gösterdiğini ve iki tüneli nasıl adil biçimde karşılaştıracağınızı anlatır. Okuduktan sonra bir hizmetin iki tüneli arasından işinize yarayanı seçebilirsiniz.

Bir tünel büyük dosyaları hızlı taşıyabilir ama kısa isteklerin yanıtı gecikebilir. Kullanıcının yanıt beklediği hizmetlerde ilk yanıtın gelme süresi daha önemlidir. Dosya aktarımında her saniye ulaşan veri miktarı daha önemlidir.

## Her sayı neyi gösterir?

| Sayı | Neyi ölçer? | Nerede işe yarar? |
| --- | --- | --- |
| Gidiş dönüş süresi (RTT) | Deneme isteğinin gönderilmesinden yanıtın gelmesine kadar geçen süre | Kısa ve art arda istekler |
| Aktarım hızı | Gelen veri miktarı bölü aktarım süresi | İndirme, yükleme ve uzun aktarım |
| Gecikme dalgalanması | Örnekler arasında yanıt süresinin değişimi | Ses, görüntü ve kullanıcının yanıt beklediği hizmetler |
| Hata ve kesinti | Başarısız denemelerin payı ve kesinti süresi | Ara sıra devre dışı kalan tüneli bulmak |

Diyelim ki A tünelinin hızı **42 megabit/saniye**, gecikmesi **62 milisaniye**; B tünelinin ise **76 megabit/saniye** ve **94 milisaniye**. B tüneli saniyede daha fazla veri taşır, A tüneli daha erken yanıt verir. Seçim, kullanıcıların hizmetle ne yaptığına bağlıdır.

:::tip[Megabit ve milisaniyeyi nasıl okurum?]
Her 8 megabit bir megabayttır. Yani 76 megabit/saniye hızındaki bir tünel 100 megabaytlık bir dosyayı yaklaşık 11 saniyede taşır. Milisaniye saniyenin binde biridir: 62 milisaniye gecikme, her ileti ve yanıtının birlikte saniyenin yirmide birinden biraz fazla sürdüğü anlamına gelir. Oyun ve sesli görüşme için 100 milisaniyenin altındaki gecikme iyidir.
:::

## Paneldeki ölçüm araçları

Panelin üç aracı vardır ve her biri bir şeyi ölçer:

| Araç | Neyi ölçer | Nerede |
| --- | --- | --- |
| Performans testi | Sunucunun kendi gücünü ve iki sunucu arasındaki tünelsiz doğrudan rotayı | “Performans testi” menüsü |
| Tünel hız testi | Aynı tünelin içinden bir v2ray yapılandırmasını, kullanıcının gittiği aynı yoldan (Pro ve Plus) | Her tünelin menüsü, [Config’lerim ve tünel testi](../configs/#tünelin-içinden-test-etme) |
| Tünel Bulucu | En iyisini bulmak için iki sunucu arasında birkaç motor ve taşıma yöntemi | “Tünel Bulucu” menüsü, [Tünel Bulucu](../tunnel-finder/) |

Doğru sıra genellikle şöyledir: önce performans testiyle rotanın kendisinin ne kadar gücü olduğunu görün, ardından Tünel Bulucu ile uygun tüneli bulun ve son olarak tünel hız testiyle kullanıcının gerçekte ne aldığını görün.

### Sunucu performans testi

“Sunucu performansı” aynı sunucuda ve ağ olmadan çalışır. Sunucuyu seçin ve “Sunucu testini çalıştır” düğmesine basın. Test yaklaşık 15 saniye sürer. Bu sürede sunucunun CPU’su dolar ve diske 64 megabayt yazılıp sonra silinir; bu yüzden testi yoğun saatte çalıştırmayın.

- **“Tek çekirdekte SHA-256” ve “Tüm çekirdeklerde”:** İşlemcinin hızı. Tüm çekirdeklerin sayısı tek çekirdekten çok büyük değilse çekirdekler birkaç sanal sunucu arasında paylaşılmıştır.
- **“AES-GCM şifrelemesi”:** Tünellerin çoğu trafiği bu yöntemle şifreler. Bu sayı sunucunun internet hızından düşükse işlemci tünel hızının sınırıdır. “Donanımsal AES” karşısında “Hayır, şifreleme daha yavaş” yazıyorsa bu sunucuda şifreleme daha yavaştır.
- **“Bellekte kopyalama”, “Diske yazma” ve “fsync başına süre”:** Bellek ve diskin yavaşlığı. Panelin günlükleri ve veritabanı için önemlidir.

### Rota performans testi

“İki sunucu arasındaki rota kalitesi” kaynak sunucudan doğrudan ve tünel olmadan varış sunucusuna bağlanır. Sonuç, aynı iki sunucu arasında oluşturacağınız her tünelin sınırıdır; çünkü tünel rotanın hızına bir şey eklemez.

1. “Kaynak sunucu” ve “Varış sunucusu” alanlarını seçin. İkisi farklı sunucu olmalıdır.
1. “Protokol” seçeneğini seçin. TCP gecikmeyi ve hızı ölçer. UDP paket kaybını da gösterir; bu UDP ve KCP tünelleri için önemlidir.
1. “Her testin süresi”ni seçin. Daha uzun test daha kesindir ama daha fazla trafik tüketir.
1. “Rota testini çalıştır” düğmesine basın.

Varış sunucusu, test süresi boyunca `29000` ile `29999` arasında bir port açar. Varış sunucusunda güvenlik duvarı açıksa bu aralık kaynak sunucuya açık olmalıdır. Sonuç “Rota testinin bir bölümü çalışmadı” dediyse ve “Bağlan” aşamasında kaldıysa önce bunu kontrol edin.

Yüzde 1’den fazla UDP paket kaybı UDP tünellerini etkiler. “UDP indirme” “TCP indirme”den çok düşükse rota UDP’yi sınırlıyor demektir; TCP tüneller bu iki sunucu için daha iyidir.

### Değişiklik öncesi ve sonrası karşılaştırma

Her çalıştırmanın sonucu, aynı sunucunun ya da aynı rotanın önceki çalıştırmasının yanına gelir. “Karşılaştırılan” ile önceki 10 çalıştırmadan birini seçin. Yeşil sayı iyileştiğini, kırmızı ise kötüleştiğini gösterir. Bu yüzden her değişiklikten önce, örneğin [sunucu optimizasyonu](../optimize/) öncesinde bir kez çalıştırın, sonrasında bir kez daha.

Sonuçlar yalnızca bu tarayıcıda saklanır, panelde değil. Başka bir tarayıcıda ya da site verileri silindikten sonra görünmez. “Görsel olarak paylaş” ile sonucun bir fotoğrafını alabilirsiniz.

## İki tüneli aynı koşullarda ölçün

1. İki tünel için de aynı iki sunucuyu, aynı hedef adresi, aynı test süresini ve aynı aktarım yönünü kullanın. İndirme ve yükleme sonucunu ayrı yazın.
1. Bağlanmayı, uygulamanın yanıtını ve aktarım hızını her tünel için ayrı ölçün.
1. Testi birkaç kez tekrarlayın, yoğun saatler dahil. Gecikmenin medyanını ve 95. yüzdelik dilimini başarısız test sayısının yanına koyun. Medyan, testlerin yarısının ondan düşük olduğu sayıdır. 95. yüzdelik dilim, her 100 testten 95’inin ondan hızlı olduğu anlamına gelir; yani olağan en kötü anlarda ne kadar yavaşladığını gösterir.
1. Seçimden önce kullanıcının ağından kaynak sunucunun giriş portuna istek gönderin ve uygulamanın yanıtına bakın. İki sunucu arasındaki test yalnızca iki sunucu arasındaki mesafeyi ölçer.

## Hızı neler etkiler?

Ağ rotası, bant genişliği (sunucunun internetinin izin verdiği en yüksek hız), işlemci yükü, ağ yoğunluğu ve protokol ek yükü (her taşıma yönteminin asıl verinin yanına paketleme için gönderdiği fazladan veri) sonucu etkiler. Aynı iki sunucuda motoru değiştirmek gecikmeyi düşürebilir ve aynı zamanda aktarım hızını düşürebilir. Hizmetinize uyan motorları aynı hizmet üzerinde karşılaştırın.

## Sonraki adım

Hizmetinizin birkaç tüneli varsa birini diğerinin yedeği yapabilir ya da yükü aralarında dağıtabilirsiniz: [otomatik yedek yol](../failover/) ve [tüneller arasında yük dengeleme](../load-balancing/).
