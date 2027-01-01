---
title: WaterWall
description: WaterWall, iki sunucu arasındaki trafiği tek bir TCP bağlantısı üzerinde şifreler.
---

WaterWall, iki sunucu arasındaki trafiği tek bir TCP bağlantısı üzerinde şifreler. Hizmetin UDP trafiği de aynı TCP kontrol portundan geçebilir.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

“Taşıma yöntemi”nde `tcp` seçeneğini seçin. Kaynak sunucudan varış sunucusunun TCP kontrol portuna erişilebildiğini kontrol edin.

## Kontrol portu ve hizmet portu

UDP hizmetiniz varsa sunucular arasındaki bağlantı için yine aynı TCP kontrol portunu kontrol edin. Kullanıcı tarafında ve hedef uygulamada hizmet portlarına UDP erişimini ölçün.

WaterWall iki sunucu arasındaki trafiği şifreler. Kullanıcılar uygulamaya HTTPS ile bağlanıyorsa HTTPS’yi uygulamanın kendisinde ya da reverse proxy’sinde de ayarlayın.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `WaterWall` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

UDP hizmeti çalışmıyorsa ama tünel kuruluysa varış sunucusunun uygulamanın UDP portuna erişimini ayrıca kontrol edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
