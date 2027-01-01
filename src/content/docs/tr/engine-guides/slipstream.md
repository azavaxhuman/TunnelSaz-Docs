---
title: Slipstream
description: Slipstream, bir TCP portunu DNS üzerinden iki sunucu arasında geçirir.
---

Slipstream, bir TCP portunu DNS üzerinden iki sunucu arasında geçirir. Tünelin arkasındaki uygulamanın kendisi kimlik doğrulamaya sahip olmalıdır, çünkü Slipstream bağlanan tarafın kimliğini kontrol etmez.

Slipstream, Pro ve Plus planlarındadır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Oluşturmadan önce tünelin alan adını ve resolver’ı hazırlayın. DNS isteklerinin varış sunucusuna ulaştığından ve `53/udp` portunun bu motor için kullanılabilir olduğundan emin olun.

## Gerçek trafikle test etmeden önce

Slipstream da varış sunucusunda `53/udp`yi kullanır. Aynı sunucuda DNSTT ya da MasterDnsVPN kurduysanız oluşturmadan önce bu portun hangi hizmette olduğuna bakın.

Test için kullanıcı girişini kendisi kontrol eden bir uygulama kullanın. Tünel açıldıktan sonra kullanıcı tarafından yanıt almayı ve uygulamanın kimlik doğrulamasını deneyin.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `Slipstream` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Sonuç alamıyorsanız önce DNS yolunu, sonra varış sunucusunun kendisinin uygulamanın portuna erişimini kontrol edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
