---
title: Hysteria 2
description: Hysteria 2, iki sunucu arasındaki bağlantı için UDP üzerinde QUIC kullanır.
---

Hysteria 2, iki sunucu arasındaki bağlantı için UDP üzerinde QUIC kullanır. Hizmet protokolü TCP olsa bile kontrol portu varış sunucusundadır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

İlk test için `quic` seçeneğini seçin. Formda `salamander`u da görüyorsanız bu yöntem yine de kontrol portuna UDP erişimine ihtiyaç duyar.

## Bağlantı kesilip yeniden kuruluyorsa

Önce varsayılan ayarlarla bir deneme bağlantısı kurun. “Gelişmiş ayarlar”nda gönderim ve alım hızı için elle bir değer koyuyorsanız her seferinde yalnızca birini değiştirin ve aynı testi yeniden çalıştırın. Daha büyük bir sayı ağ kapasitesini artırmaz.

Bağlantı hiç kurulmuyorsa önce UDP kontrol portunu kaynak sunucudan kontrol edin. Tünel etkinse ama hizmet yanıt vermiyorsa varış sunucusundan uygulamanın kendisine bağlanın.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `Hysteria 2` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Hizmet açılmadıysa kaynak sunucudan kontrol portuna UDP erişimini kontrol edin. TCP portunun açık olmasından, aynı port numarasından UDP’nin de geçtiği sonucu çıkmaz.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
