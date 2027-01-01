---
title: MasterDnsVPN
description: MasterDnsVPN, bir TCP portunu DNS üzerinden iki sunucu arasında geçirir.
---

MasterDnsVPN, bir TCP portunu DNS üzerinden iki sunucu arasında geçirir. Taşıma yöntemi `dns`tir.

MasterDnsVPN, Pro ve Plus planlarındadır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

Oluşturmadan önce tünelin alan adını ve resolver’ı hazırlayın. O alan adına ait DNS istekleri varış sunucusuna ulaşmalı ve o sunucunun `53/udp` portu bu iş için kullanılabilir olmalıdır.

## Alan adı ve resolver

DNS’te tünelin alt alan adını, varış sunucusunda DNS’e yanıt veren sunucunun adına devredin. O ad için kayıtlı adres varış sunucusuna ulaşmalıdır. Sonra resolver’ın alan adı sorgusunu aynı yola gönderdiğini kontrol edin.

Bir DNS tüneli için `53/udp` portunu ayırın. Başka bir DNS hizmeti onu kullanıyorsa önce çakışmayı giderin. Hizmet tarafında da yalnızca bir TCP portu tanımlayın.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda `MasterDnsVPN` seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Tünel başlamıyorsa resolver’ın tünelin alan adına yanıt verdiğini ve varış sunucusunun DNS portunda başka bir hizmetin onunla çakışmadığını kontrol edin.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
