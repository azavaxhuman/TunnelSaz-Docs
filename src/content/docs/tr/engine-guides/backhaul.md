---
title: Backhaul
description: Backhaul’da varış sunucusu kaynak sunucuya bağlanır ve taşıma yöntemi, hizmetten hangi protokolün geçeceğini belirler.
---

Backhaul’da varış sunucusu kaynak sunucuya bağlanır ve taşıma yöntemi seçimi, hizmetten hangi protokolün geçeceğini belirler.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Hem TCP hem de UDP içeren bir hizmet için `tcp` seçin. Yalnızca UDP hizmeti için `udp`yu da deneyebilirsiniz. `wss` ve `wssmux`, TCP hizmeti için kullanılabilir.

## Taşıma yöntemi ve hizmet protokolü

| Yöntem | Hizmet protokolü | Açıklama |
| --- | --- | --- |
| `tcp` | `TCP` ya da `TCP` ve `UDP` birleşimi | Uygulama iki protokole de ihtiyaç duyuyorsa bu yöntemi seçin. |
| `udp` | Yalnızca `UDP` | İki sunucu arasındaki bağlantı için kontrol portuna `TCP` ve `UDP` ile erişimi kontrol edin. |
| `tcpmux`, `ws`, `wsmux`, `wss` ve `wssmux` | `TCP` | `mux` yöntemleri birden çok bağlantıyı tek bir ortak bağlantı üzerinden taşır. |

`wss` ve `wssmux` trafiği şifreler, ama kaynak sunucunun kimliğini doğrulamaz. Tünel açıldı ama hizmetin yalnızca UDP bölümü yanıt vermiyorsa taşıma yöntemini ve uygulamanın hedef portunu ayrı ayrı kontrol edin.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Ters” seçeneğini seçin.
3. “Tünel motoru”nda `Backhaul` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Yöntemlerden biri seçilemiyorsa hizmetin “protokolünü” kontrol edin. `udp` yönteminde, varış sunucusundan kontrol portuna UDP erişimini test edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
