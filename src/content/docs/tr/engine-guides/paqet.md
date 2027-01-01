---
title: Paqet ve Paqet Plus
description: Paqet ve Paqet Plus, ikisi de kcp kullanır.
---

Paqet ve Paqet Plus, ikisi de `kcp` kullanır. Paqet Plus’ın bağlantı için daha fazla ayarı vardır. Panel bu iki motoru deneysel olarak tanıtır.

Paqet her planda, Paqet Plus ise Pro ve Plus planlarındadır.

## Oluşturmadan önce

Panele bağlı iki sunucunuz olsun. Varış sunucusundan hizmetin hedef adresine ve portuna erişiminiz olsun.

“Tünel motoru”nda `Paqet` ya da `Paqet Plus`, “Taşıma yöntemi”nde `kcp` seçeneğini seçin. Karşılaştırma için aynı hizmeti varsayılan ayarlarla bir deneme rotasında deneyin.

## Paqet ile Paqet Plus farkı

Paqet Plus, birden çok paralel bağlantı ve `MTU` gibi daha fazla ayar için seçeneklere sahiptir. Karşılaştırma için aynı iki sunucuda özdeş bir deneme hizmetiyle başlayın ve önce her sürümün varsayılan değerlerini ölçün.

Kontrol portu boş ve en az `1024` olmalıdır. IP sürümünü `IPv4` yaptıysanız varış sunucusunun adresi de IPv4 olmalıdır. Hız ayarlarını değiştirmeden önce bu iki durumu kontrol edin.

Bu motorun sahip olduğu taşıma yöntemlerinin adları size yabancıysa basit anlamlarını [taşıma yöntemi adları sade bir dille](../../engines/#taşıma-yöntemi-adları-sade-bir-dille) bölümünde görün.

## Tünel oluşturma

1. “Tüneller”de “Tünel oluştur” düğmesine basın ve iki sunucuyu belirleyin.
2. “Tünel türü”nde “Doğrudan” seçeneğini seçin.
3. “Tünel motoru”nda Paqet ya da Paqet Plus seçeneğini seçin.
4. Taşıma yöntemini, giriş portunu, hedef adresi ve portu kontrol edin. Panel bu yöntem için kontrol portu istiyorsa onu “Bağlan” adımında kontrol edin.
5. “Önizleme”de “Tünel oluştur” düğmesine basın.

Her adımın ayrıntısı [ilk tüneli oluşturma](../../quickstart/) bölümünde verilmiştir.

## Sonucu kontrol etme

“Tüneller”de tünelin durumunu görün. Ardından kullanıcı tarafından kaynak sunucunun giriş portuna bağlanın ve hedef uygulamanın yanıtını kontrol edin.

Seçeneklerden biri bağlanmıyorsa günlüğü her iki sunucuda kontrol edin. Sıradan bir TCP bağlantısıyla erişim, tek başına bu rotanın sağlıklı olduğunun ölçütü değildir.

## Sonraki adım

Bu tüneli diğer tünellerle karşılaştırmak için [hız ve kararlılık ölçümü](../../performance/) bölümüne bakın.
