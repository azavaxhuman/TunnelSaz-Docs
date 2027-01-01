---
title: Wstunnel
description: Wstunnel’ın birkaç taşıma yöntemi vardır.
---

Wstunnel’ın birkaç taşıma yöntemi vardır. Başlamak için en sade seçenek `wss`tir.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

`h2` için iki sunucu arasında doğrudan bir ağ rotası gerekir ve aralarında proxy ya da CDN olmamalıdır. `wts` seçeneğini seçiyorsanız varış sunucusundaki UDP kontrol portuna kaynak sunucudan erişilebilmelidir.

## Üç yöntemin karşılaştırması

| Yöntem | Hangi rotayı ister? |
| --- | --- |
| `wss` | TLS üzerinde WebSocket. TCP kontrol portuna erişilebiliyorsa başlamak için bu yöntemi deneyin. |
| `h2` | TLS üzerinde HTTP/2. İki sunucu arasında proxy ya da CDN olmamalıdır. |
| `wts` | HTTP/3 üzerinde WebTransport. Kontrol portuna UDP ile erişilebilmelidir. |

Panelin tarayıcıda açılması yalnızca panelin kendisine erişimi gösterir. Wstunnel’ın kontrol portunu kaynak sunucudan kontrol edin.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `Wstunnel` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

`h2` ile bağlanamıyorsanız ağ rotasını ve proxy ya da CDN olup olmadığını kontrol edin. `wts` için UDP erişimini ayrıca deneyin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
