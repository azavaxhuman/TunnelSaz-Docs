---
title: Kernel Link
description: Kernel Link, Linux çekirdeğinde bir bağlantı oluşturur.
---

Kernel Link, Linux çekirdeğinde bir bağlantı oluşturur. Bu bağlantı trafiğe şifreleme eklemez.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

`gre`, `ipip`, `gre-udp`, `ipip-udp`, `sit` ve `ip6ip6` yöntemleri IP sürümüne göre kullanılabilir. `ip6ip6` için iki sunucunun da genel IPv6 adresi olmalıdır. `gre-udp` ve `ipip-udp` yöntemlerinde UDP kontrol portunu kontrol edin.

## IP sürümüne göre yöntem seçimi

| Yöntem | İki sunucunun dış adresi |
| --- | --- |
| `gre` ve `ipip` | İki sunucunun da IPv4 adresi olmalı ve ağ seçilen protokolü geçirmelidir. |
| `gre-udp` ve `ipip-udp` | İki sunucunun da IPv4 adresi olmalıdır. İki sunucu arasındaki bağlantı UDP kullanır. |
| `sit` | Bağlantı, iki sunucu arasındaki bir IPv4 yolu üzerinde kurulur. |
| `ip6ip6` | İki sunucunun da genel IPv6 adresi olmalıdır. |

Panel bağlantının iki ucuna iç adres koyar. Uygulama varış sunucusunun kendisinde çalışmalı ve bağlantıdan gelen istekleri kabul etmelidir. Yalnızca aynı sunucunun yerel adresinden yanıt veriyorsa uygulamanın dinleme adresini kontrol edin.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `Kernel Link` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Seçenek devre dışıysa tünelin IP sürümünü ve iki sunucunun adresini kontrol edin. Tünel hata veriyorsa her iki sunucunun güvenlik duvarının ve çekirdeğinin seçilen yöntemi kabul ettiğine bakın.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
