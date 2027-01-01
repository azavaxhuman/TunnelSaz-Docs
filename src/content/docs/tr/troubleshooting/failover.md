---
title: Yedek ve yük dengeleme
description: Sürekli tüneller arasında gidip gelen bir hizmet, “Geri alındı” diyen ya da yapılamayan bir geçiş ve yük dengelemeden çıkmış bir tünel.
sidebar:
  order: 3
---

Bu sayfa [otomatik yedek yol](../../failover/) ya da [tüneller arasında yük dengeleme](../../load-balancing/) yapan hizmetler içindir. Unutmayın: ikisini de panel değil kaynak sunucunun düğümü yapar ve ikisi de her tünelin tek tek sağlığına bağlıdır. Bir tünelin kendisi “Bağlantı kesildi” ise önce [tünel sorun giderme](../tunnels/#tünel-bağlantı-kesildi-durumunda) bölümüne bakın.

Her geçiş o hizmetin “Geçiş geçmişi”nde ayrıntısıyla kaydedilir: hangi tünelden hangi tünele, neden ve sonucu ne oldu. Bu sayfadaki bölümlerin çoğu bu geçmişten başlar.

## Hizmet sürekli geçiş yapıyor

**Belirti:** “Geçiş geçmişi”nde arka arkaya “Tünel devre dışı kaldığı için otomatik geçiş yapıldı” ve “Otomatik geçiş: tercih edilen tünele dönüldü” gelir ve kullanıcılar her seferinde bir an bağlantılarını kaybeder. Telegram bildirimi açıksa arka arkaya geçiş iletileri gelir.

**Neden olur:**

1. **Ana tünel kararlı değil.** Birkaç dakika çalışır, birkaç saniye kesilir ve yeniden çalışır. Her kesinti hizmeti yedeğe götürür ve 5 dakikalık sağlık kontrolünü geri getirir.
1. **“Sağlık kontrolü”nün sayıları bu rota için çok hassas.** Örneğin “Kontrol aralığı” 3 saniye ve “Devre dışı saymak için başarısız kontrol sayısı” 1. Bu sayılarla kısa bir gecikme bile tünelin “Bağlantı kesildi” sayılmasına yeter.
1. **“Ana tünele dönmeden önce bekleme süresi” kısa.** Hizmet erken ana tünele döner ve ana tünel hâlâ kararlı olmadığı için yeniden kesilir.

Düğüm bir hizmetin iki otomatik geçişini en az bir dakika aralıkla yapar. Yani sürekli geçiş, her birkaç saniyede değil, her bir iki dakikada bir demektir.

**Ne yapmalı:** Şunlardan biri ya da birkaçı, kolaydan zora:

1. “Hizmet modu”nda “Devre dışı saymak için başarısız kontrol sayısı”nı yükseltin, örneğin 5’e. “Kontrol aralığı” 5 ile tünel ancak 25 saniye arka arkaya yanıt vermezse “Bağlantı kesildi” olur.
1. “Ana tünele dönmeden önce bekleme süresi”ni artırın, örneğin 1800 saniyeye, yani yarım saate. Ya da “Yedek tünele geçtikten sonra ana tünele dönme” seçeneğini açın; böylece hizmet yedekte kalır ve istediğiniz zaman kendiniz geri alırsınız.
1. Tünel sırasını değiştirin ve bu rotada daha kararlı olan tüneli ilk sıraya koyun. [Tünel Bulucu](../../tunnel-finder/) ile aynı iki sunucu arasında birkaç tünel türünü karşılaştırabilirsiniz.
1. İki tünel de iyiyse ve yalnızca kullanıcının bağlantısının kesilmemesini istiyorsanız [yük dengeleme](../../load-balancing/) bölümünü deneyin. Yük dengelemede bozuk tünel, tüneller yeniden başlatılmadan kenara çekilir; bu yüzden sağlıklı tünellerdeki bağlantılara dokunulmaz.

**Düzeldiğini nereden anlarsınız:** Birkaç saat sonra “Geçiş geçmişi” yalnızca az sayıda ve nedenli geçiş gösterir.

## Geçiş “Geri alındı”

**Belirti:** “Geçiş geçmişi”nde bir geçişin sonucu “Geri alındı”dır. Telegram’da da şöyle bir ileti gelmiş olabilir: “Tünel 1 (rathole/tcp) → Tünel 2 (gost/tls) otomatik geçişi yapılamadı ve geri alındı.”

**Neden olur:** Düğüm hizmeti yeni tünele taşımıştır ama yeni tünel sunucuda açılmamıştır. Bu yüzden düğüm, hizmet tünelsiz kalmasın diye önceki tünele döner. Nedenler olasılık sırasına göre:

1. Yeni tünelin ihtiyaç duyduğu portu başka bir program tutuyor.
1. Yeni tünelin iki sunucudan birinde “Hata”sı var.

**Ne yapmalı:**

1. Yeni tünelin kartına bakın. Durumu ve hata metni nedeni söyler.
1. Aynısını [tünel sorun giderme](../tunnels/) bölümüyle düzeltin, örneğin [“Port kullanımda”](../tunnels/#port-kullanımda) bölümüyle.
1. Geçişi elle yinelemek gerekmez. Düğüm en az 5 dakika sonra kendisi yeniden dener. Beklemek istemiyorsanız aynı tüneldeki “Bu tünele geç” düğmesine basın.

Hizmetin “Test yapılandırması” varsa geçiş Linux çekirdeğindeki bir kuralla yapılır ve tünel yeniden başlatılmaz. Bu yüzden o hizmetlerde “Geri alındı” görülmez.

**Düzeldiğini nereden anlarsınız:** Geçmişteki sonraki geçiş “Tamam” ile görünür.

## Elle geçiş yapılamadı

**Belirti:** “Bu tünele geç” düğmesine bastınız ve şunlardan biri oldu:

- Düğme çalışmıyor ve yanında şöyle yazıyor: “Kaynak sunucu bağlı değil ve geçiş aynı sunucuda yapılır.”
- Ya da: “… henüz … üzerine kurulmadı.”
- Ya da geçiş geçmişe “Başarısız” ya da “Geri alındı” olarak kaydedildi.

**Neden olur:**

1. Geçişi kaynak sunucunun düğümü yapar. Panel o sunucuya ulaşamıyorsa elle geçiş yapılamaz. Tüneller çalışsa bile.
1. Yeni tünelin motoru iki sunucudan birine henüz kurulmadı. Genellikle o sunucunun düğümü eski olduğu ya da motoru henüz indirmediği için.
1. “Başarısız”, panelin komutu düğüme iletemediği anlamına gelir. “Geri alındı”, düğümün komutu aldığı ama yeni tünelin açılmadığı anlamına gelir.

**Ne yapmalı:**

1. Kaynak sunucu “Sunucular”da “Bağlı” değilse önce [sunucu ve düğüm](../servers/) bölümüne bakın.
1. Motor kurulu değilse birkaç dakika bekleyin ya da o sunucunun düğümünü güncelleyin. [Düğüm güncellemeleri](../../maintenance/#düğümleri-güncelleme) bölümüne bakın.
1. “Geri alındı” için [Geçiş “Geri alındı”](#geçiş-geri-alındı) bölümüne bakın.

Otomatik yedek yolda “Bu tünele geç” düğmesi yoktur. Orada tercih edilen tüneli “Tünel sırası”nı “Hizmet modu”nda değiştirerek değiştirin.

**Düzeldiğini nereden anlarsınız:** Yeni tünelde “Geçerli rota” etiketi gelir ve geçmiş “Tamam” gösterir.

## Tünel kesildi ama hizmet yedeğe geçmedi

**Belirti:** Tercih edilen tünel “Bağlantı kesildi”, ama hizmet hâlâ aynı tünelde ve “Geçiş geçmişi”nde yeni bir şey yok.

**Neden olur:**

1. **Yedek tünel de sağlıklı değil.** Düğüm yalnızca “Sağlıklı” olan tünele geçer. Yedek de “Bağlantı kesildi” ya da hâlâ “Kontrol ediliyor” ise hizmetin gidecek yeri yoktur.
1. **Henüz zamanı gelmedi.** Varsayılan sayılarla tünelin kesilmesi yaklaşık 15 saniye sonra görülür. Önceki geçiş bir dakikadan kısa süre önce olduysa düğüm bu bir dakikanın sonuna kadar bekler. Önceki geçiş “Geri alındı” ise düğüm 5 dakika bekler.
1. **Lisansın yedek yol izni yok.** Panel şunu söyler: “Otomatik yedek yol açık, ama geçerli lisans bunu içermiyor. Kaynak sunucu manuel moddaki gibi yalnızca tercih edilen tüneli tutar.”
1. **Hizmet modu “Manuel”.** Manuel modda sağlık ölçülür ve gösterilir, ama tünel otomatik değişmez.

**Ne yapmalı:** Yedek tünelin durumuna bakın ve sağlıklı değilse onu [tünel sorun giderme](../tunnels/) bölümüyle düzeltin. Lisans iletisi geldiyse [lisans sorun giderme](../license/) bölümüne bakın. Hizmet adının yanında da “Mod: Otomatik yedek yol” yazdığına bakın.

**Düzeldiğini nereden anlarsınız:** Yedek tünel “Sağlıklı” olduğunda ve tercih edilen tünel hâlâ “Bağlantı kesildi” olduğunda en fazla bir dakika sonra geçmişte bir geçiş görünür.

## Bir tünel yük dengelemeden çıktı

**Belirti:** Bir tünelin kartında “Yük dengeleme dışında” çıktı ve panel şunu söylüyor: “... tüneli sağlıksız ve yük dengelemeden çıkarıldı. Sağlıklı olduğunda kendisi geri döner.” Telegram’da da şöyle bir ileti gelmiş olabilir: “Tünel 2 (gost/tls), web hizmetinin yük dengelemesinden çıkarıldı (sağlıklı değildi).”

**Neden olur:** Düğüm bu tüneli “Bağlantı kesildi” ya da “Hedef adrese erişilemiyor” olarak görmüştür ve ona yeni bağlantı vermez. Bu yük dengelemenin doğru çalışmasıdır, bozulması değil. Tünelin kendisi bozuktur. (“En düşük gecikme”de en hızlı olmayan sağlıklı tünel “Beklemede” gösterilir, “Yük dengeleme dışında” değil, ve bir sorunu yoktur.)

**Ne yapmalı:** Aynı tüneli [tünel sorun giderme](../tunnels/) bölümüyle düzeltin. “Hizmet modu”nda bir şey değiştirmek gerekmez.

**Düzeldiğini nereden anlarsınız:** Arka arkaya 2 doğru yanıttan sonra tünelin etiketi “Yük dengelemede” olur ve Telegram bildirimi açıksa “Tünel 2 (gost/tls), web hizmetinin yük dengelemesine geri döndü.” gibi bir ileti gelir.

## “Sağlıklı tünel yok”

**Belirti:** Yük dengeleme yapan bir hizmetin ayrıntılarında şu yazar: “Sağlıklı tünel olmadığı için hizmetin trafiği iletilmiyor.”

**Neden olur:** Hizmetin tüm tünelleri “Bağlantı kesildi” ya da “Hedef adrese erişilemiyor” durumundadır. Hepsi “Hedef adrese erişilemiyor” diyorsa sorun tünellerde değildir. Varış sunucusundaki uygulama yanıt vermiyordur. Bu durumda düğüm, hizmet tünelsiz kalmasın diye tünellerin önceki listesini tutar.

**Ne yapmalı:** Hepsi “Hedef adrese erişilemiyor” diyorsa [“Hedef adrese erişilemiyor”](../tunnels/#hedef-adrese-erişilemiyor) bölümüne bakın. Değilse önce kaynak sunucunun ve varış sunucusunun “Bağlı” olduğuna bakın, sonra her tüneli ayrı ayrı [tünel sorun giderme](../tunnels/#tünel-bağlantı-kesildi-durumunda) bölümüyle ölçün.

**Düzeldiğini nereden anlarsınız:** İleti hizmetin ayrıntılarından kalkar ve en az bir tünel “Yük dengelemede” olur.

## Bir tünel döndükten sonra kullanıcıların bağlantısı kesiliyor

**Belirti:** Hizmette “IP’ye göre sabit” vardır. Bir tünel yük dengelemeden çıktıktan ya da geri döndükten sonra bazı kullanıcıların uygulamaya yeniden girmesi gerekir; örneğin bir siteden hesaptan çıkarlar.

**Neden olur:** “IP’ye göre sabit”te düğüm, kullanıcının IP adresinden ve sağlıklı tünel sayısından her kullanıcının hangi tünele gideceğini hesaplar. Bu sayı değiştiğinde IP adreslerinin çoğu başka bir tünel alır. Kullanıcının girişini IP adresine ya da tünelin arkasındaki sunucuya bağlayan uygulamalar bu yerdeğiştirmeyi yeni bir giriş olarak görür.

**Ne yapmalı:** Bu, bu yöntemin doğal davranışıdır. Önce kararsız tüneli düzeltin ki sağlıklı tünel sayısı daha az değişsin. Yük dengelemeyi yalnızca olağanüstü gün için istiyorsanız “Otomatik yedek yol”u seçin: tüm kullanıcılar tek bir tünelde kalır ve yalnızca o tünel bozulduğunda taşınır. [Hangi yöntemi seçmeliyim?](../../load-balancing/#hangi-yöntemi-seçeyim) bölümüne bakın.

**Düzeldiğini nereden anlarsınız:** “Geçiş geçmişi” tünellerin daha az gidip gelmesini gösterir.

## Sonraki adım

Sorun bir tünelin kendisindeyse [tünel sorun giderme](../tunnels/) bölümüne bakın.
