---
title: GOST ve GOST Reverse
description: GOST’ta bağlantı kaynak sunucudan başlar.
---

GOST’ta bağlantı kaynak sunucudan başlar. GOST Reverse’te varış sunucusu bağlantıyı başlatır ve kontrol portu kaynak sunucudadır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Basit bir bağlantı için `tls` seçeneğini deneyebilirsiniz. `quic`, `h3` ve `kcp` için kontrol portu UDP’dir. `icmp` seçeneğini seçerseniz, bağlantıyı kabul eden her sunucu için bu yöntemle yalnızca bir GOST tüneli oluşturun.

## Taşıma yöntemlerinin farkı

| Yöntem | Farkı nedir? |
| --- | --- |
| `tls` ve `mtls` | İkisi de TLS üzerindedir. `mtls` birden çok bağlantıyı tek bir ortak bağlantı üzerinden taşır. |
| `wss` ve `mwss` | TLS üzerinde WebSocket kullanır. `mwss` çok bağlantılı durumdur. |
| `grpc` ve `h2` | İkisi de TLS üzerinde HTTP/2 kullanır. |
| `phts` | TLS üzerinde birkaç kısa HTTP isteği gönderir. |
| `quic`, `h3` ve `kcp` | Kontrol portuna UDP ile erişilebilmelidir. |
| `icmp` | ICMP paketlerini kullanır. |

GOST ile GOST Reverse’i karşılaştırmak için taşıma yöntemini aynı bırakın ki bağlantı yönünün etkisini ölçün. Tünel etkinse ama hizmet yanıt vermiyorsa önce hedef adresi ve portu varış sunucusundan test edin.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. Tünel türünü ağınızın bağlantı yönüne göre seçin.
3. “Tünel motoru”nda “Doğrudan” için GOST, “Ters” için GOST Reverse seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

İki sunucu da panele bağlıysa ama tünel açılmıyorsa formun önizlemesinde hangi sunucunun kontrol portuna bağlandığına bakın. Aynı sunucudan ve seçtiğiniz yöntemin protokolüyle test edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
