---
title: AmneziaWG
description: AmneziaWG, WireGuard gibi şifreli bir bağlantı oluşturur, paketlerini tanımak daha zordur.
---

AmneziaWG, iki sunucu arasında şifreli bir bağlantı oluşturur. Şifreleme WireGuard ile aynıdır, ama paketlerinin biçimi ve boyutu her tünelde farklıdır. Bu yüzden filtrelerin onu tanıması zorlaşır. Bu bağlantı üzerinde TCP ya da UDP hizmetiniz olabilir ve bağlantının kontrol portu UDP’dir.

Bu motor Pro ve Plus planlarındadır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Uygulamanız varış sunucusunun kendisinde çalışmalıdır, bu yüzden hizmetin hedef adresi `127.0.0.1` olur. İstekler bağlantıdan gelir, bu yüzden uygulama tüm adresleri (`0.0.0.0`) dinlemelidir. Yalnızca `127.0.0.1` adresini dinleyen uygulama yanıt vermez.

“Taşıma yöntemi”nde `udp` seçeneğini seçin. Varış sunucusunun UDP kontrol portuna kaynak sunucudan erişilebilmelidir. AmneziaWG çekirdek modülü istemez, ama iki sunucuda da `/dev/net/tun` bulunmalıdır. Bazı ucuz sanal sunucularda (OpenVZ ve LXC) bu yoktur.

## AmneziaWG mi, WireGuard mı?

WireGuard çekirdeğin içinde çalışır ve daha hafiftir. AmneziaWG çekirdeğin dışında çalışır ve daha fazla CPU kullanır, ama paketlerini tanımak daha zordur. WireGuard yolunuzda açıksa onu seçin. Bağlanmıyorsa ya da bir süre sonra kesiliyorsa AmneziaWG’yi deneyin. İkisi için de kesin söz verilemez, [Tünel Bulucu](../../tunnel-finder/) iki sunucunuz arasında hangisinin çalıştığını gösterir.

Panel bağlantıyı bu tünel için ayarlar ve anahtarları kendisi oluşturur. Kullanıcının cihazına AmneziaWG kurmak gerekmez.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `AmneziaWG` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Tünelde hata varsa güvenlik duvarının UDP kontrol portunu kapatmadığını ve iki sunucuda da `/dev/net/tun` bulunduğunu kontrol edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
