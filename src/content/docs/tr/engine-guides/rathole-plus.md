---
title: Rathole Plus
description: Rathole Plus da varış sunucusunun bağlantıyı kaynak sunucuya başlatmasıyla çalışır.
---

Rathole Plus da varış sunucusunun bağlantıyı kaynak sunucuya başlatmasıyla çalışır. Motorlar listesinde onu ayrı bir adla görürsünüz.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Başlamak için `tcp` ya da `noise` seçeneğini seçin. `tls`, `ws` ve `wss` için iki sunucu da `amd64` olmalıdır.

## Rathole’dan farkı

Kontrol portu her iki sürümde de kaynak sunucudadır. Rathole Plus’ın birkaç ek ayarı vardır. Örneğin hazır bağlantı sayısını hizmet yüküne göre ayarlayabilir ya da trafiği göndermeden önce hedef uygulamanın kullanılabilirliğini kontrol edebilir. Bu seçenekler “Gelişmiş ayarlar” bölümünde görünür.

Hız karşılaştırması için aynı iki sunucuyu ve ortak bir taşıma yöntemini kullanın. `ws` ya da `wss` yöntemini reverse proxy arkasında çalıştırıyorsanız WebSocket yolunu formda ve proxy ayarlarında aynı bırakın.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Ters” seçeneğini seçin.
3. “Tünel motoru”nda `Rathole Plus` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Seçenek devre dışıysa adının altındaki nedeni okuyun. Bağlanmadıysa varış sunucusundan kaynak sunucunun kontrol portunu kontrol edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
