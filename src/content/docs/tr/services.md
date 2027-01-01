---
title: Hizmet ve tünel yönetimi
description: Hizmeti ve tüneli düzenleme, ikinci tünel ekleme, yeni anahtar, yeniden başlatma, test ve silme.
---

Bu sayfa, [ilk tüneli oluşturduktan](../quickstart/) sonra hizmetleriniz ve tünellerinizle yaptığınız işleri anlatır. Okuduktan sonra bir hizmetin portunu nasıl değiştireceğinizi, ikinci tüneli nasıl ekleyeceğinizi ve tünel menüsündeki her düğmenin ne yaptığını bilirsiniz.

Hatırlatma: **Hizmet**, “Tünel oluştur” ile oluşturduğunuz şeydir: bir ad, portları ve bir ya da birkaç tünel. **Tünel**, o hizmetin trafiğinin kaynak sunucudan varış sunucusuna gittiği yoldur. Her hizmetin birkaç tüneli olabilir; iki şehir arasındaki birkaç yol gibi.

## “Tüneller” sayfası

“Tüneller” sayfası tüm hizmetleri listeler. “Durum” filtresiyle yalnızca “Kontrol edilmeli” ya da “Sağlıklı” olan hizmetleri görün. Sunucu filtresiyle yalnızca bir kaynak sunucudaki hizmetleri görün. Her hizmete dokununca açılır ve tünellerini görürsünüz.

Her hizmette renkli tünel, trafiğin şu anki rotasıdır ve “Geçerli rota” etiketi taşır. Diğer tüneller beklemededir. Diğer etiketler şunları anlatır:

- **“Tercih edilen tünel”:** Sıradaki ilk tünel; [otomatik yedek yol](../failover/) bölümünde trafik önce ona gider.
- **“Yük dengelemede” ve “Yük dengeleme dışında”:** Yalnızca [yük dengeleme](../load-balancing/) yapan hizmette.
- **“Plan sınırı dışında”:** Geçerli plan bu tüneli tutmaz ([planlar](../plans/)).

### Her hizmetin ve tünelin trafiği

Her hizmetin yanında ve her tünelin kartında son 24 saatin “İndirme” ve “Yükleme” miktarı ayrı yazılır. İndirme kullanıcıya ulaşan veri, yükleme kullanıcının gönderdiği veridir.

Kaynak sunucu bunu hizmetin portlarında, bütün motorlar için aynı biçimde sayar. Yalnızca kullanıcının kendi verisi sayılır: tünelin şifrelemesi, ölçüm mesajları ve ağın yeniden gönderdiği paketler bu sayıda yoktur. Bu yüzden sunucu sağlayıcınızın sayısı biraz daha yüksek olabilir, çünkü o bunların hepsini de sayar.

### Veri kotası ve kullanımı sıfırlama

Panel her hizmetin ve tünelin son sıfırlamadan beri ne kadar kullandığını gösterir. Bunun için üç seçenek vardır. “Kullanım grafiği”nin tünel kartında kendi düğmesi vardır, diğerleri hizmetin ve tünelin ⋯ menüsündedir:

- **“Kullanım grafiği”:** O hizmetin ya da tünelin zaman içindeki grafiği.
- **“Veri kotası”:** Kotayı gigabayt olarak yazın; isterseniz kullanım her gün, hafta ya da ay kendiliğinden sıfırlansın. Kota Pro ve Plus planlarındadır, dönemsel sıfırlama ise her planda çalışır.
- **“Kullanımı sıfırla”:** Kullanım bu andan itibaren sıfırdan sayılır. “Grafikleri de sil” seçeneğini de açmadıkça grafikler kalır. Bir hizmeti sıfırlamak tünellerini de sıfırlar.

Kota dolunca “Kota nedeniyle kapalı” etiketini görürsünüz ve şu olur:

- **Hizmetin kotası:** Hizmetin bütün tünelleri kapanır.
- **Tünelin kotası:** [Otomatik yedek](../failover/) ve [yük dengeleme](../load-balancing/) modunda yalnızca o tünel kapanır, diğerleri çalışır. Elle modda ya da hizmetin tek tüneli varsa hizmet kapanır.

Bir tünelin kotası dolunca bütün hizmetin kapanması için hizmet menüsünden hizmet modu penceresini açın ve “Bir tünel veri kotasını doldurunca” altında “Hizmetin tamamını kapat” seçeneğini işaretleyin. Yeniden açmak için kotayı yükseltin ya da kullanımı sıfırlayın. Kotayı kaynak sunucunun kendisi tutar, bu yüzden panel kapalıyken de çalışır.

## Hizmeti ve portları düzenleme

Hizmet kartında “Bu servisi düzenle” düğmesine basın. Burada hizmetin adını, protokolünü (`TCP`, `UDP` ya da `TCP+UDP`) ve portları değiştirirsiniz. Her port satırının kaynak sunucuda bir giriş portu, bir de hedef adresi ve portu vardır. Hedef adresi ve portu boş bırakırsanız `127.0.0.1` ve giriş portuyla aynı numara kullanılır.

Varış sunucusu tam olarak buraya yazdığınız adrese ve porta bağlanır. Program varış sunucusunun kendisindeyse ve yalnızca `127.0.0.1` üzerinde dinliyorsa hedef adresi de `127.0.0.1` yapın. Yalnızca başka bir IP üzerinde dinliyorsa o IP’yi yazın.

Kaydettikten sonra değişiklikler kaynak sunucuya ve varış sunucularına gönderilir ve etkin tünel birkaç saniye kesilir.

Bir portu kaynak sunucuda başka bir program tutuyorsa form o satırın altına “Bu port kaynak sunucuda açık. Başka bir program bu portu kullanıyor olabilir.” yazar. Başka bir port seçin ya da [port kullanımda](../troubleshooting/tunnels/) bölümüne bakın.

## Bir hizmete ikinci tünel ekleme

Her hizmetin tünel listesinin altında “Tünel ekle” düğmesi vardır. “Tünel ekle” penceresi varış sunucusunu, motoru ve ayarlarını sorar. Portları sormaz; çünkü portlar hizmetin kendisine aittir.

Yeni tünel, siz şunlardan birini yapana kadar beklemede kalır ve trafik taşımaz:

- Kartındaki “Bu tünele geç” düğmesine basın (“Manuel” modda).
- [Hizmet modunu](../failover/) “Otomatik yedek yol” ya da “Tüneller arasında yük dengeleme” yapın; böylece ikinci tünel de işe yarar.

Her hizmetin tünel sayısı plana bağlıdır. Ücretsiz plan her hizmette 2 tünel içerir. Tam tablo [planlar](../plans/) bölümünde verilmiştir.

## Başka bir tünele geçme

“Manuel” modda her hazır tünelin kartında “Bu tünele geç” düğmesi vardır. Panel geçişten önce şunu söyler:

> Açık bağlantılar kesilir ve kullanıcılar yeniden bağlanır. Yeni tünel açılmazsa kaynak sunucu kendisi önceki tünele geri döner.

Geçişten sonra şu üç iletiden birini görürsünüz: “Geçiş tamamlandı. Trafik artık yeni tünelden geçiyor.”, “Kaynak sunucu yeni tüneli başlatamadı ve önceki tünele geri döndü.” ya da “Geçiş sonucu bilinmiyor. Panel önceki tüneli etkin bıraktı.” Son iki iletiden birini gördüyseniz [elle geçiş yapılamadı](../troubleshooting/failover/) bölümüne bakın.

“Otomatik yedek yol” modunda bu düğme yoktur; çünkü kararı kaynak sunucunun kendisi verir. Elle ve otomatik tüm geçişler hizmetin menüsündeki “Geçiş geçmişi”nde kaydedilir.

## Her tünelin menüsü

Her tünel kartında, tünelin yeni günlük satırlarını kaynak sunucuda ya da varış sunucusunda gösteren “Günlükler” düğmesi vardır ([günlükler](../logs/)). Yanında “Kullanım grafiği” ve “Bu tüneli düzenle” vardır. Diğer işlemler kartın ⋯ menüsündedir:

| Seçenek | Ne yapar |
| --- | --- |
| Hız testi | [Yapılandırmalarınızdan](../configs/#tünelin-içinden-test-etme) birini aynı tünelin içinden test eder. Yalnızca TCP hizmetinde ve Pro ile Plus planlarında |
| Yeniden başlat | Tünel programını yeniden çalıştırır |
| Zamanlanmış yeniden başlatma | Aynı işi belirli dakika aralıklarıyla yineler |
| Tüneli sil | Tüneli kaldırır |

**“Bu tüneli düzenle”:** Motoru, taşıma yöntemini ve tünel ayarlarını değiştirir. Değişiklikler her iki sunucuya gönderilir ve tünel etkinse yeniden açılır.

Sağlık kontrolü bir tüneli bozuk görürse kartında nedeni belirten sarı bir kutu gösterir. Aynı kutudaki “Durumu yenile” düğmesi tünelin durumunu hemen yeniden sorar.

### Yeni anahtar

Motorların, yalnızca sizin iki sunucunuzun birbirine bağlanabilmesi için panelin kendisinin oluşturduğu bir anahtarı ya da parolası vardır. Bu anahtarın bir yerde sızdığını düşünüyorsanız “Tüneli düzenle” içindeki “Yeni anahtar” düğmesine basın. Panel şunu söyler:

> Panelin tünel 1 için oluşturduğu tüm anahtarlar ve parolalar baştan oluşturulur ve her iki sunucuya gönderilir. Tünel birkaç saniyeliğine bir kez kesilip yeniden bağlanır. Sizin girdiğiniz portlar ve ayarlar değişmez.

### Yeniden başlatma

Yeniden başlatma, tünel programını kapatıp yeniden açmaktır; internet takıldığında modemi kapatıp açmak gibi. “Tünel 1’i yeniden başlat” penceresinde “Her iki sunucu” üzerinde mi, yoksa yalnızca “Kaynak sunucu”da ya da “Varış sunucusu”nda mı çalışacağını seçin. O tünelin açık bağlantıları birkaç saniye kesilir ve ayarlar değişmez.

Yeniden başlatma, o sunucuda çalışmayan bir tüneli açmaz. Bir hizmetin tüm tünellerini birlikte yeniden başlatmak için hizmetin menüsünden “Hizmeti yeniden başlat” düğmesine basın.

### Zamanlanmış yeniden başlatma

Bazı motorlar birkaç saat çalıştıktan sonra yavaşlar ve bir yeniden başlatma onları düzeltir. “Zamanlanmış yeniden başlatma” bunu otomatik yapar. Tünel ya da hizmet menüsünde “Kaç dakikada bir” alanına 10 ile 10080 dakika (bir hafta) arasında bir sayı yazın ve “Zamanlamayı kaydet” düğmesine basın.

- Tünelde her seferinde yalnızca o tünel kaynak sunucuda ve varış sunucusunda yeniden başlar.
- Hizmette her seferinde hizmetin tüm tünelleri yeniden başlar ve açık olmayan tünel atlanır.
- Zamanlamayı düğüm değil panelin kendisi çalıştırır. Panel kapalıysa yeniden başlatmalar da yapılmaz.
- Pencere “Sonraki çalıştırma”yı ve “Son çalıştırma”nın sonucunu gösterir.

Kısa aralık kullanıcıların bağlantısını kararsız yapar. Önce birkaç saatle başlayın ve yalnızca gerekirse kısaltın.

## Tüneli ya da hizmeti silme

- **“Tüneli sil”:** Menüde yalnızca şu an trafiğin geçerli rotası olmayan tünel için çıkar. Etkin tüneli silmek istiyorsanız önce başka bir tünele geçin. Silmeyle tünelin kontrol portu da boşalır.
- **“Hizmeti sil”:** Hizmetin menüsünden. Hizmet ve tüm tünelleri silinir ve trafiği kesilir.
- **“Hizmetleri sil”:** “Toplu işlemler” ile “Tüneller” sayfasında birkaç hizmeti birlikte silin. Tünelleri her iki sunucudan da kaldırılır.

## Panel sunucu durumunun daha yeni olduğunu söylüyorsa

Paneli eski bir yedekten geri yüklediyseniz sunucularda o yedekten sonra oluşturulmuş ya da değiştirilmiş tüneller olabilir. Bu durumda panel sunucuda hiçbir şeyi değiştirmez ve hizmetin üzerine şunu yazar: “Sunucu durumu panel durumundan daha yeni (örneğin bir yedek geri yükledikten sonra). Siz onaylayana kadar panel onu değiştirmez.”

Yedek durumunun geçerli olmasını istiyorsanız “Panel durumuyla değiştir” düğmesine basın. O sunucuda yedekten sonra uygulanmış her değişiklik kaybolur. Yeni değişikliklere ihtiyacınız varsa düğmeye basmayın ve aynı değişiklikleri panelde yeniden oluşturun.

## Gelişmiş

### Kaynak sunucu bağlı değilse

Bir hizmetin kaynak sunucusu panele bağlı değilse panel o hizmetin üzerine şunu yazar: “Kaynak sunucu İran sunucusu bağlı değil. Tüneller sunucularda çalışır, ama yeni durum görünmez ve geçiş yapılamaz.” Tüneller çalışır; çünkü [düğüm](../what-is-a-node/) panel olmadan da onları açık tutar. Yalnızca yeni bir değişiklik gönderemezsiniz.

## Sonraki adım

İkinci tünelin otomatik olarak işe yaraması için [otomatik yedek yol](../failover/) bölümünü okuyun.
