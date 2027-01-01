---
title: Rathole
description: Rathole, varış sunucusunun kaynak sunucunun kontrol portuna bağlanabildiği durumlar için uygundur.
---

Rathole, varış sunucusunun kaynak sunucunun kontrol portuna bağlanabildiği durumlar için uygundur. Hizmet TCP ya da UDP trafiği taşıyabilir.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Basit bir test için `tcp` yöntemiyle başlayın. Bu tünel için şifreleme istiyorsanız `noise` seçeneğini seçebilirsiniz. `tls`, `ws` ve `wss` yöntemleri yalnızca `amd64` için kullanılabilir.

## Taşıma yöntemi seçimi

| Yöntem | Farkı nedir? |
| --- | --- |
| `tcp` | İki sunucu arasında sade bir TCP bağlantısıdır. Bu yöntem kendisi trafiği şifrelemez. |
| `noise` | İki sunucu arasındaki trafiği Noise ile şifreler. `amd64` ve `arm64` üzerinde kullanılabilir. |
| `tls` | İki sunucu arasındaki bağlantı TLS kullanır. |
| `ws` ve `wss` | İkisi de WebSocket kullanır. `wss` TLS üzerindedir. |

Test için taşıma yöntemini değiştirdiyseniz kaynak sunucudaki kontrol portunu yeniden kontrol edin. Sonra aynı önceki isteği giriş portuna gönderin ki sonuç karşılaştırılabilir olsun.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Ters” seçeneğini seçin.
3. “Tünel motoru”nda `Rathole` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Tünel açılmadıysa önce varış sunucusundan kaynak sunucunun kontrol portuna erişimi kontrol edin. Yöntemlerden biri devre dışıysa her iki sunucunun mimarisine bakın.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
