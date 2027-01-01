---
title: Frp
description: Frp’de varış sunucusu kontrol bağlantısını kaynak sunucuya başlatır.
---

Frp’de varış sunucusu kontrol bağlantısını kaynak sunucuya başlatır. Kullanıcılar kaynak sunucudaki hizmetin aynı giriş portundan girer.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

İlk test için `tls` seçeneğini seçebilirsiniz. `quic` ve `kcp` için kaynak sunucunun güvenlik duvarı, kontrol portuna UDP girişine de izin vermelidir.

## Taşıma yöntemlerinin farkı

| Yöntem | İki sunucu arasındaki bağlantı |
| --- | --- |
| `tls` | Varış sunucusu TLS ile kaynak sunucunun kontrol portuna bağlanır. |
| `ws` | Aynı kontrol bağlantısı TLS üzerinde WebSocket ile kurulur. |
| `quic` ve `kcp` | UDP’yi de kullanır. Kaynak sunucudaki kontrol portu için `TCP` ve `UDP` erişimini kontrol edin. |

Frp, kullanıcının IP adresini PROXY protocol ile uygulamaya iletebilir. Bu seçeneği, alıcı uygulama PROXY protocol’ü kabul ettiğinde açın. Uygulama onu almayı beklemiyorsa, tünel etkin olsa bile isteğe yanıt vermeyebilir.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Ters” seçeneğini seçin.
3. “Tünel motoru”nda `Frp` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Hizmet yanıt vermiyorsa giriş portunu ve kontrol portunu ayrı ayrı kontrol edin. Kontrol portuna erişim testini varış sunucusundan yapın.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
