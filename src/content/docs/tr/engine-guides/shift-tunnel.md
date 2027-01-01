---
title: Shift Tunnel ve Shift Tunnel Reverse
description: İki sunucu arasındaki bağlantıyı bir HTTPS sitesi ziyaretine benzeten, TunnelSaz’ın kendi motoru.
---

Shift Tunnel’ı zorlu rotalar için TunnelSaz kendisi yaptı. İki sunucu arasındaki bağlantı dışarıdan, gerçek bir tarayıcının bir HTTPS sitesini ziyaret etmesi gibi görünür. Biri adresi ve kontrol portunu tarayıcıda açarsa yalnızca sıradan bir site görür. TCP ve UDP trafiğinizin tamamı bu tek bağlantıdan geçer.

Shift Tunnel’da bağlantıyı kaynak sunucu, Shift Tunnel Reverse’te varış sunucusu başlatır. Her iki durumda da kullanıcı kaynak sunucuya bağlanır.

Bu motor Pro ve Plus planlarındadır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Bu motorun taşıma yöntemi `https`tir; sertifikayı ve parolayı her tünel için panel oluşturur. Bağlantıyı başlatan sunucuya karşı tarafın adresi alan adı olarak değil, IP olarak gerekir. “Bağlan” adımında kontrol portunu boş bırakın; panel, site görünümüne en uygun olan `443` portunu alır. `443` boş değilse panel başka bir port seçer.

## Size ne sağlar?

- **İki yön:** kaynak ya da varış sunucusu bağlanır, rotanızda hangisi çalışıyorsa. İkisi de çalışıyorsa önce “Doğrudan”ı deneyin. Testlerimizde ters tünelde indirme daha yavaştı.
- **TCP ve UDP birlikte:** birden çok port tek bağlantıyı paylaşır.
- **Hızlı başlangıç:** sunucular arasındaki bağlantı önceden hazırdır, bu yüzden yeni bağlantılar hızlı açılır.
- **Kendiliğinden toparlanma:** rota kopar veya donarsa tünel kendiliğinden yeniden bağlanır.
- **Yabancılara kapalı:** yalnızca hizmette tanımladığınız hedef adreslere bağlanır.

:::note[Neyi gizlemez?]
Bu sitenin sertifikasını panel oluşturur, güvenilir bir kuruluş imzalamamıştır. Porta bağlanıp sertifikaya bakan biri bunu görür, tarayıcı da sertifika uyarısı verir. Hiçbir motor filtreyi aşmanın kesin yolu değildir.
:::

## En iyi hız için

Tüm trafik tek bağlantıdan geçer, bu yüzden iki sunucunun da TCP ayarları önemlidir. [Sunucu optimizasyonu](../../optimize/) sayfasında BBR’yi ve ağ tamponlarını **iki sunucuda da** açın. “Gelişmiş” adımındaki “Eşzamanlı bağlantı sayısı”nı 1’de tutun ve yalnızca rotada kayıp yüksekse artırın.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. Tünel türünü ağınızın bağlantı yönüne göre seçin.
3. “Tünel motoru”nda “Doğrudan” için Shift Tunnel, “Ters” için Shift Tunnel Reverse seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Ters modda bağlanamıyorsanız önce varış sunucusunun kaynak sunucunun kontrol portuna erişimini kontrol edin. Sonra iki sunucunun günlüğünü okuyun.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
