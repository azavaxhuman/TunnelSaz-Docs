---
title: PingTunnel
description: PingTunnel, bir TCP ya da UDP portunun trafiğini ICMP üzerinden sunucular arasında taşır.
---

PingTunnel, bir TCP ya da UDP portunun trafiğini ICMP üzerinden sunucular arasında taşır. Hizmetinizde birden çok port varsa başka bir motor seçmelisiniz.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

“Taşıma yöntemi”nde `icmp` seçeneğini seçin. Oluşturmadan önce iki sunucu arasında ICMP bağlantısının kurulu olduğundan emin olun.

## Hizmet protokolü

Aynı tek port için `TCP` ve `UDP` seçeneklerinden birini seçin. Uygulama çalışmak için iki protokole ya da birden çok porta aynı anda ihtiyaç duyuyorsa [tünel türleri ve motor seçimi](../../engines/) bölümünde başka bir seçenek bulun.

UDP testi için deneme isteğine belirgin bir yanıt veren bir uygulama seçin. Sıradan ping yanıtı, bağlantı kontrolünün yalnızca bir parçasıdır.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `PingTunnel` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Ping yanıtı alıyorsanız ama hizmet yanıt vermiyorsa tünelin durumunu ve hedef uygulamanın yanıtını ayrı ayrı kontrol edin. Ping yanıtı tek başına hizmet trafiğinin geçtiğini doğrulamaz.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
