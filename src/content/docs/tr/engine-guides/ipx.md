---
title: IPX
description: Formda IPX’i “IPX (raw IP)” adıyla görürsünüz.
---

Formda IPX’i “IPX (raw IP)” adıyla görürsünüz. Yöntemleri, iki sunucu arasındaki ağın geçirdiği protokollere bağlıdır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

`icmp`, `ipip`, `gre`, `udp` ve `tcp` yöntemlerini formda görebilirsiniz. İki sunucunun adresleriyle ve ağınızla uyumlu olan seçeneği seçin. Bu motorda hedef adres, varış sunucusunun kendi yerel adresi olmalıdır.

## Ağ ve uygulama adresi

`udp` yöntemini istiyorsanız iki sunucu arasında UDP erişimi gerekir. `icmp` yöntemi, iki sunucu arasındaki bağlantı için TCP ya da UDP portuna ihtiyaç duymaz. Bir TCP oturumunun kurulmasını kontrol eden güvenlik duvarı, bu motorun `tcp` yönteminin trafiğini kabul etmeyebilir.

`ipip` yöntemi, bazı ağların bazen yalnızca tek yönde engellediği bir protokol kullanır. Örneğin paketler kaynak sunucudan varış sunucusuna ulaşır, ama yanıtlar dönüş yolunda kaybolur. Bu durumda panel tüneli “Bağlantı kesildi” olarak gösterir. Hiçbir sunucu ayarı bunu düzeltmez, bu yüzden `tcp`, `icmp` ya da `udp` deneyin.

Hedef adresi formun sınırına göre girin. Önce varış sunucusunun kendisinden yerel uygulamaya bağlanın ki uygulama sorunu ile iki sunucu arasındaki bağlantı sorunu karışmasın.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Paketlerin IP adresini değiştirme

IPX, gönderdiği paketlere sunucunun gerçek adresi yerine başka bir genel IPv4 koyabilir. Örneğin güvenlik duvarının geçmesine izin verdiği bir adres. Bunun için “Kaynak sunucu adresi” veya “Varış sunucusu adresi” listesinde “Özel” seçeneğini seçip adresi yazın. Bunu yalnızca bir taraf için veya iki taraf için de yapabilirsiniz. “Otomatik” olarak kalırsa tünel sunucuların gerçek adresleriyle çalışır.

Bu yalnızca sunucunun veri merkezi böyle paketlerin çıkmasına izin veriyorsa çalışır. Tüneli oluşturmadan önce o sunucunun sayfasında “Paket IP testi”ni açın, alıcı sunucuyu ve adresleri girin, “Testi çalıştır” düğmesine basın. Tünelde yalnızca sonucu “Bu IP ile çalışıyor” olan adresi kullanın. Birden çok adresi birlikte deniyorsanız her adresin yanındaki sayıya bakın ve yalnızca paketi ulaşan adresi kullanın.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda “IPX (raw IP)” seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Güvenlik duvarı trafiğin geçişini reddediyorsa ya da panel hedef adrese itiraz ediyorsa taşıma yöntemini ve her sunucu için kayıtlı adresi yeniden kontrol edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
