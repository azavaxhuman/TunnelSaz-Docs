---
title: DNSTT
description: DNSTT, tek portlu bir TCP hizmeti içindir.
---

DNSTT, tek portlu bir TCP hizmeti içindir. İki sunucu arasındaki bağlantıyı DNS yolundan kurar.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Oluşturmadan önce tünelin alan adını ve resolver’ı hazırlayın. DNS yolu, o alan adının isteklerini varış sunucusuna ulaştırmalıdır. Taşıma yöntemleri `udp`, `doh` ve `dot`tur. Başlamak için resolver’ınızın yanıt verdiği yöntemi seçin.

## DNS taşıma yöntemlerinin farkı

| Yöntem | Kaynak sunucu resolver’a nasıl ulaşır? |
| --- | --- |
| `udp` | UDP üzerinden sıradan DNS sorgusu |
| `doh` | HTTPS üzerinden DNS |
| `dot` | TLS üzerinden DNS |

Bu seçim, **kaynak sunucunun resolver’a** ulaşma yolunu değiştirir. **Varış sunucusunun** kendisi tünelin alan adı için `53/udp` üzerinden yanıt vermelidir. Yani `doh` ile bile önce DNS yolunu ve varış sunucusunda `53/udp` portunun açık olup olmadığını kontrol edin. Hedef uygulamanın hâlâ bir TCP portu vardır.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `DNSTT` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Tünel açılmadıysa önce tünelin alan adına ait DNS isteklerinin varış sunucusuna ulaştığını kontrol edin. Hizmeti tek bir TCP portuyla oluşturun.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
