---
title: WatTunnel
description: WatTunnel, trafiği varış sunucusunun kendisinde çalışan bir uygulamaya ulaştırır.
---

WatTunnel, trafiği varış sunucusunun kendisinde çalışan bir uygulamaya ulaştırır. Bu motorda hedef adres, aynı sunucunun yerel adresi olmalıdır.

WatTunnel, Pro ve Plus planlarındadır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Önce uygulamanın varış sunucusundan yerel adresle yanıt verdiğinden emin olun. İlk test için `tcp` seçeneğini seçebilirsiniz. `tls`, `wss`, `grpc`, `udp` ve `icmp` seçenekleri de hizmet ayarına göre kullanılabilir.

## Uygulama nerede çalışmalı?

Varış sunucusunun kendisinden uygulamaya yerel adresle bağlanın. Uygulama yalnızca başka bir adreste dinliyorsa ya da ayrı bir sunucudaysa bu motor onun için uygun değildir.

`tcp`, `tls`, `wss` ve `grpc` yöntemleri TCP kontrol portuna ihtiyaç duyar. `udp` için UDP erişimini kontrol edin. `icmp` yöntemi iki sunucu arasındaki bağlantı için ICMP paketlerini kullanır.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `WatTunnel` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Form hedef adresi kabul etmiyorsa uygulamanın varış sunucusunun kendisinde mi yoksa başka bir sunucuda mı çalıştığına bakın.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
