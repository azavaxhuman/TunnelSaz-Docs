---
title: Chisel
description: Chisel, tünel kurmak için WebSocket ve TLS üzerinde SSH kullanır.
---

Chisel, tünel kurmak için WebSocket ve TLS üzerinde SSH kullanır. Panel bu motor için `wss` yöntemini gösterir.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

“Taşıma yöntemi” bölümünde `wss` seçeneğini seçin. Varış sunucusundaki kontrol portunu, kaynak sunucudan TCP bağlantısına açık bırakın.

## Sertifika ve kontrol portu

Chisel, WebSocket ve TLS içinde SSH kullanır. Hata sertifikayla ilgiliyse aynı tünelin günlüğüne bakın ve iki sunucu arasındaki rota ayarlarını kontrol edin.

Kontrol portu, kaynak sunucunun bağlantısı için `TCP`dir. Giriş portunun protokolünü uygulamaya göre seçin. UDP hizmetiniz varsa WebSocket’in açık olması yalnızca iki sunucu arasındaki bağlantıyı gösterir. Uygulamanın kendi yanıtını da kullanıcı tarafından test edin.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `Chisel` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Tünel açılmadıysa önce TCP kontrol portuna erişimi kontrol edin. Port yanıt veriyorsa her iki sunucunun hata iletisine ve günlüğüne bakın.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
