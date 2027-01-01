---
title: Phantun
description: Phantun bir UDP portu içindir.
---

Phantun bir UDP portu içindir. Taşıma yöntemi `faketcp`tir ve trafiği şifrelemez.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Oluştururken hizmet protokolünü UDP yapın ve `faketcp` seçeneğini seçin. Trafiğin şifrelenmesi gerekiyorsa trafiği kendisi şifreleyen bir uygulama kullanın ya da başka bir motor seçin.

## Ağ koşulları

Varış sunucusunun bu yöntem için `IPv4` adresi olmalıdır. Kontrol portu boş ve en az `1024` olmalıdır. Panel kurulum için sunucularda `TUN` yeteneğini ve güvenlik duvarı ayarlarını kullanır. Hizmet sağlayıcınız bu erişimleri kısıtladıysa sunucu hatasını tünel ayrıntılarında görün.

Phantun, bağlantının diğer tarafının kimliğini de doğrulamaz. Uygulamanın hassas verisi varsa uygulamanın kendi şifrelemesini ve kimlik doğrulamasını kontrol edin.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `Phantun` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Panel sunucunun güvenlik duvarı kuralları hakkında uyarı verdiyse önce o uyarıyı okuyun. Sonra varış sunucusundan uygulamanın UDP yanıtını kontrol edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
