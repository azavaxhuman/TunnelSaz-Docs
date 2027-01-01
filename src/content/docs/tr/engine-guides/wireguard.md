---
title: WireGuard
description: WireGuard, iki sunucu arasında şifreli bir bağlantı oluşturur.
---

WireGuard, iki sunucu arasında şifreli bir bağlantı oluşturur. Bu bağlantı üzerinde TCP ya da UDP hizmetiniz olabilir ve bağlantının kontrol portu UDP’dir.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Uygulamanız varış sunucusunun kendisinde çalışmalıdır, bu yüzden hizmetin hedef adresi `127.0.0.1` olur. İstekler bağlantıdan gelir, bu yüzden uygulama tüm adresleri (`0.0.0.0`) dinlemelidir. Yalnızca `127.0.0.1` adresini dinleyen uygulama yanıt vermez.

“Taşıma yöntemi”nde `udp` seçeneğini seçin. WireGuard’ın iki sunucunun çekirdeğinde de kullanılabilir olduğundan ve varış sunucusunun UDP kontrol portuna kaynak sunucudan erişilebildiğinden emin olun.

## İki sunucu arasındaki bağlantı

Panel WireGuard bağlantısını aynı tünel için ayarlar. Kullanıcı, hizmetin aynı giriş portuyla kaynak sunucuya bağlanır. Bu hizmeti kullanmak için kullanıcının cihazına WireGuard kurmak gerekmez.

Hata bağlantı kurulurken oluyorsa iki sunucunun günlüğünden WireGuard’ın çekirdekte kullanılabilir olduğunu kontrol edin. Bağlantı kuruldu ama uygulama yanıt vermiyorsa varış sunucusunun hedef adrese ve portuna erişimini kontrol edin.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `WireGuard` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Tünelde hata varsa iki sunucunun çekirdeğinin WireGuard’ı desteklediğini ve güvenlik duvarının UDP kontrol portunu kapatmadığını kontrol edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
