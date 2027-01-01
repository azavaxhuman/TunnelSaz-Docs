---
title: Xray ve Xray Reverse
description: Xray’de bağlantıyı kaynak sunucu başlatır.
---

Xray’de bağlantıyı kaynak sunucu başlatır. Xray Reverse’te bu işi varış sunucusu yapar. Her iki durumda da kullanıcı kaynak sunucuya bağlanır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

“Taşıma yöntemi”nde rotanıza göre `reality`, `xhttp`, `ws` ya da `grpc` seçeneğini seçebilirsiniz. Sıradan bir TLS rotası için `ws` iyi bir başlangıç seçeneğidir. Gelişmiş ayarları ilk test için önerilen değerde bırakın.

## Taşıma yöntemlerinin farkı

| Yöntem | Farkı nedir? |
| --- | --- |
| `ws` | Bağlantı TLS üzerinde WebSocket’ten geçer. Reverse proxy’niz varsa WebSocket yolu panelde ve proxy’de aynı olmalıdır. |
| `xhttp` | Bağlantı XHTTP istekleriyle kurulur. |
| `grpc` | Bağlantı TLS üzerinde gRPC’den geçer. İki sunucu arasında proxy varsa gRPC’yi desteklemelidir. |
| `reality` | VLESS ile bağlantı kurmanın başka bir yoludur ve tünelin kendisi için ayrı bir TLS sertifikası istemez. |

Hata sertifikayla ya da SNI ile ilgiliyse aynı tünelin alan adını ve sertifika ayarlarını kontrol edin. Panelin kendi sertifikası tarayıcının panele bağlanması içindir.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. Tünel türünü ağınızın bağlantı yönüne göre seçin.
3. “Tünel motoru”nda “Doğrudan” için Xray, “Ters” için Xray Reverse seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Ters modda bağlanamıyorsanız önce varış sunucusunun kaynak sunucunun kontrol portuna erişimini kontrol edin. Sonra iki sunucunun günlüğünü okuyun.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
