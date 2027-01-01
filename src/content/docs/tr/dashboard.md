---
title: Pano ve istatistikler
description: Sunucuların ve tünellerin sağlıklı olup olmadığını ve her hizmetin trafiğinin ne kadar olduğunu tek bakışta görün.
---

Pano (dashboard), panele girdikten sonra gördüğünüz ilk sayfadır. Bu sayfa, panonun her bölümünün ve “İstatistikler” sayfasının ne gösterdiğini anlatır. Okuduktan sonra birkaç saniye içinde her şeyin yolunda olup olmadığını ya da nereye gitmeniz gerektiğini anlarsınız.

## Sayfanın üstündeki dört sayı

| Sayı | Anlamı |
| --- | --- |
| Bağlı sunucular | Tüm sunuculardan kaçı şu anda panele bağlı. Örneğin “2 / 3” biri bağlı değil demektir |
| Etkin tüneller | Kaç tünel şu anda kullanıcı trafiğini taşıyor |
| Sağlıklı hizmetler | Kaç hizmetin şu anda trafiğini taşıyan en az bir etkin tüneli var ve geçerli planla durdurulmamış |
| Son 24 saatin trafiği | Son 24 saatte tüm hizmetlerin ilettiği trafik hacmi |

## Yolunda mı, değil mi?

Sayıların altında şu iki başlıktan biri gelir:

- **“Her şey çalışıyor”:** Hiçbir sunucu çevrimdışı değil ve hiçbir tünelde hata yok. Yapılacak bir şey yok.
- **“Kontrol edilmesi gereken öğeler var”:** Sorunların listesi gelir; örneğin “1 sunucu bağlı değil”, “1 hizmetin etkin tüneli yok” ya da “1 tünelde hata var”. Her öğenin yanındaki “Kontrol et” düğmesi sizi o sunucuya ya da hizmete götürür.

Burada gördüğünüz her sorunu, aynı panel metniyle [sorun giderme](../troubleshooting/) bölümünde bulun.

## Trafik grafiği

“Trafik” grafiği tüm hizmetlerin trafik hacmini, üstünden seçtiğiniz aralıkta gösterir: “1 saat”, “24 saat”, “7 gün” ya da “30 gün”. “Zirve”, o aralıkta görülen en yüksek hızdır. İki ayrı çizgisi vardır: “İndirme” kullanıcılara ulaşan veri, “Yükleme” kullanıcıların gönderdiği veridir.

Grafiğin altında “Hizmet başına trafik” listesi gelir. “Trafiği gruplandır” seçeneğiyle bunun yerine “Kaynak sunucu başına trafik”i görebilirsiniz; yani her kaynak sunucuda oluşturduğunuz tüm hizmetlerin trafiği, toplu olarak.

:::note[Trafik ne kadar saklanır?]
Panel son 24 saatin trafiğini dakika dakika, son 30 günün trafiğini ise saat saat saklar. Ondan sonra yalnızca her günün toplamı kalır ve yaklaşık iki yıl saklanır. 30 günden uzun aralıklar “İstatistikler” sayfasındadır.
:::

## Harita ve tünel rotaları

Haritada her sunucu bir noktadır: “Panel sunucusu”, “Diğer sunucu” ve “Bağlantı kesildi” durumundaki sunucuların her birinin kendi rengi vardır. Ülkesi bilinmeyen sunucu haritada görünmez. Her sunucunun ülkesini o sunucunun sayfasındaki “Düzenle” ile seçin ([sunucuları yönetme](../servers/#sunucuyu-düzenleme)).

“Tünel rotaları” bölümü her tüneli kaynak sunucudan varış sunucusuna bir çizgi olarak çizer. Dolu çizgi o tünelin şu anda hizmet verdiğini gösterir ve “Etkin” etiketi taşır. Hazır olup bekleyen tünel “Yedek” etiketi taşır, çalışmayan tünel ise kırmızıdır.

## Son olaylar

“Son olaylar” son geçişleri ve yük dengeleme değişikliklerini söyler; örneğin “Tünel devre dışı kaldığı için otomatik geçiş yapıldı” ya da “Yük dengeleme: tünel yeniden sağlıklı”. Her olayın yanında sonucu da vardır: “Tamam”, “Geri alındı” ya da “Başarısız”. Her sonucun anlamı [yedek ve yük dengeleme sorun giderme](../troubleshooting/failover/) bölümünde verilmiştir.

## “İstatistikler” sayfası

“Tüm istatistikler” düğmesi ya da “İstatistikler” menüsü daha ayrıntılı bir sayfa açar. Sayfanın üç bölümü vardır.

- **“Zaman içinde kullanım”:** Bir saatten bir yıla kadar bir aralık ya da takvimden iki gün seçin. Grafik hizmete, tünele, kaynak sunucuya, motora ya da port yönlendirmeye göre bölünebilir ve “Sütun”, “Alan” ya da “Halka” olarak gösterilebilir. “Önceki dönemle karşılaştır” ile kullanımın önceki aynı uzunluktaki döneme göre artıp azaldığını görürsünüz. Her tünelin payını görmek için bir hizmete dokunun.
- **“Hizmet kullanımı ve kotaları”:** Her hizmetin ve tünelin son sıfırlamadan beri kullandığı miktar ve varsa veri kotası. [Veri kotası ve kullanımı sıfırlama](../services/#veri-kotası-ve-kullanımı-sıfırlama) bölümüne bakın.
- **“Port yönlendirmeleri”:** Her [port yönlendirme](../port-forward/)nin kullanımı, veri kotasının ne kadarını tükettiğine göre sıralı. Grafiğini açmak için birine dokunun.

Bir sayının tam değerini 1024’lük ve 1000’lik birimlerle görmek için imleci üzerinde tutun. Panel 1024 ile sayar; bu yüzden bir sitenin “262 MB” dediği dosya panelde 250 MB’dir.

## Sonraki adım

Her sunucudaki günlük işler için [sunucuları yönetme](../servers/) bölümünü okuyun.
