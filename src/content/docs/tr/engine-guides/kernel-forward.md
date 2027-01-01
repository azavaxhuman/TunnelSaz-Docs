---
title: Kernel Forward
description: Kernel Forward, tünel formunda nat yöntemiyle kullanılabilir.
---

Kernel Forward, tünel formunda `nat` yöntemiyle kullanılabilir. `nftables` kullanır ve kendisi ek şifreleme yapmaz.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Oluşturmadan önce kaynak sunucuda `nftables`ın kullanılabilir olduğunu kontrol edin.

## Kernel Link ve port yönlendirmeden farkı

Kernel Forward, kaynak sunucuda port yönlendirme kuralları koyar. Varış sunucusu bu yöntem için tünele özel bir program çalıştırmaz. Bu yüzden hedef adres ve port **doğrudan kaynak sunucudan** erişilebilir olmalıdır. Bu durumu oluşturmadan önce kontrol edin.

Kernel Link iki sunucu arasında bir ağ bağlantısı oluşturur. Yalnızca tek bir sunucuyla yönetmek istiyorsanız [port yönlendirme](../../port-forward/) kullanın.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `Kernel Forward` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Hizmet yanıt vermiyorsa önce varış sunucusundan uygulamanın adresine ve portuna bağlanın. Sonra kullanıcının kaynak sunucunun giriş portuna erişimini kontrol edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
