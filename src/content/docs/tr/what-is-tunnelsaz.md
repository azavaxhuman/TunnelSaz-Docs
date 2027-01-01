---
title: TunnelSaz nedir?
description: TunnelSaz’ın ne yaptığını, hangi parçalardan oluştuğunu ve başlamak için neler gerektiğini öğrenin.
---

Bu sayfa TunnelSaz’ın ne olduğunu ve hangi parçalardan oluştuğunu anlatır. Okuduktan sonra başlamak için nelere ihtiyacınız olduğunu ve hangi sayfadan devam edeceğinizi bilirsiniz.

## Kısa yanıt

TunnelSaz, kullanıcıların trafiğini bir tünel üzerinden bir sunucudan diğerine taşıyan programdır. Trafik, kullanıcı ile program arasında gidip gelen tüm verilerdir; örneğin kullanıcının açtığı bir site sayfası. Tüneli kurmaktan durumunu görmeye kadar her iş, panel adlı bir web sayfasından yapılır.

## Bir benzetme: iki bina ve bir koridor

Şehrin iki ucunda iki bina düşünün. Konuklar ilk binanın kapısından girer, ama görmeleri gereken kişi ikinci binadadır. TunnelSaz bu iki bina arasında özel bir koridor yapar. Konuk ilk binanın kapısından girer, koridordan geçer ve ikinci binada doğru odaya ulaşır. Yanıt da aynı koridordan geri döner.

Bu benzetmede binalar sizin sunucularınızdır, ilk binada bir port vardır ve koridor tünelin kendisidir. Bu sayfanın geri kalanı da aynı iki bina ile ilerler.

## Örnek: İran sunucusu ve yurt dışı sunucusu

Bu kılavuzun tüm sayfalarının bir örneği vardır:

- `IP_IR` adresli “İran sunucusu”. Panel bu sunucuya kuruludur.
- `IP_KHAREJ` adresli “Yurt dışı sunucusu”. Üzerinde `8080` portunda yanıt veren bir program çalışır; örneğin bir site ya da kullanıcıların İran’dan erişmesi gereken herhangi bir program.

:::tip[`IP_IR` ve `IP_KHAREJ` ne demek?]
Bu iki adres gerçek değildir. Onları her gördüğünüz yerde kendi sunucularınızın IP adresini yerine koyun. IP, her sunucunun internetteki numarasıdır; bir evin kapı numarası gibi. Çoğu noktayla ayrılmış dört sayıdır (IPv4). IPv6 daha uzundur ve `:` ile yazılır. Her sunucunun IP adresini sunucuyu satın aldığınız şirket satın alma e-postasında ya da hesap panelinizde yazmıştır.

Kılavuzda `IP_IR` gördüğünüz her yere kendi İran sunucunuzun IP adresini, `IP_KHAREJ` gördüğünüz her yere kendi yurt dışı sunucunuzun IP adresini koyun. Bir komutu hiçbir zaman `IP_IR`ın kendisiyle çalıştırmayın, çünkü öyle bir sunucu yoktur ve komut hata verir.
:::

:::tip[Port ne demek?]
Her sunucunun her biri bir numara taşıyan binlerce kapısı vardır. Bu kapılara port (port) denir ve her program bunlardan birinin arkasında bekler. “Program `8080` portunda yanıt verir” demek, o programın yurt dışı sunucusunun `8080` numaralı kapısının arkasında oturduğu anlamına gelir. Bu yüzden bir programın tam adresi IP ve portun birlikte yazılmasıdır: `IP_IR:18080`, İran sunucusu, `18080` numaralı kapı demektir.
:::

<figure style="max-width:640px;margin-inline:auto">
<svg viewBox="0 0 640 170" role="img" aria-label="Kullanıcı İran sunucusunun 18080 portuna bağlanır, trafik tünelden yurt dışı sunucusuna gider ve 8080 portundaki programa ulaşır." style="width:100%;height:auto;font-family:inherit" fill="none" stroke="currentColor" stroke-width="2">
  <defs><marker id="ts-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" stroke="none"/></marker></defs>
  <rect x="20" y="40" width="150" height="90" rx="12"/>
  <rect x="250" y="40" width="190" height="90" rx="12"/>
  <rect x="520" y="62" width="100" height="46" rx="23"/>
  <path d="M520 85 H444" marker-end="url(#ts-arrow)"/>
  <path d="M170 75 H250 M170 95 H250" stroke-width="3"/>
  <g fill="currentColor" stroke="none" text-anchor="middle" font-size="15">
    <text x="570" y="90">Kullanıcı</text>
    <text x="345" y="68">İran sunucusu</text>
    <text x="345" y="92" font-size="12" direction="ltr">IP_IR:18080</text>
    <text x="345" y="115" font-size="12">Panel + düğüm</text>
    <text x="210" y="64" font-size="13">Tünel</text>
    <text x="95" y="68">Yurt dışı sunucusu</text>
    <text x="95" y="92" font-size="12" direction="ltr">IP_KHAREJ</text>
    <text x="95" y="115" font-size="12">Düğüm + program (8080)</text>
  </g>
</svg>
</figure>

Bir isteğin yolu şöyledir:

1. Kullanıcı İran sunucusunun `18080` giriş portuna bağlanır. Bu, ilk binadaki kapıdır.
1. İran sunucusundaki TunnelSaz o bağlantıyı alır ve tünel üzerinden yurt dışı sunucusuna gönderir.
1. Yurt dışı sunucusundaki TunnelSaz veriyi `8080` hedef portundaki programa teslim eder.
1. Programın yanıtı aynı tünelden İran sunucusuna ve sonra kullanıcıya geri döner.

Kullanıcı yalnızca İran sunucusunun adresini görür ve bir şey kurması gerekmez.

Panel bu iki sunucuya rollerinin adını verir: İran sunucusu “Kaynak sunucu”dur, çünkü kullanıcılar ona bağlanır; yurt dışı sunucusu da “Varış sunucusu”dur, çünkü program oradadır. İki adı da tünel oluşturma formunda görürsünüz.

## Üç parça: panel, düğüm ve motor

**Panel**, her şeyi yönettiğiniz web sayfasıdır. Örneğimizde İran sunucusuna kuruludur ve tarayıcıyla açarsınız. Sunucuları panelde eklersiniz, tünel kurarsınız ve herkesin durumunu görürsünüz. Benzetmemizde panel, hangi kapının ve hangi koridorun olacağına karar veren yöneticinin ofisidir.

**Düğüm** her sunucuya kurulan küçük bir programdır. Panelde “Sunucu ekle” düğmesine bastığınızda panel size düğüm kurulum komutunu verir. Panelin kurulum programı da kendi sunucusuna bir düğüm koyar. Düğüm panelin komutlarını yerine getirir ve tünelleri açık tutar. Düğüm her binanın bekçisidir. Düğümü olan her sunucu panelin “Sunucular” sayfasında görünür.

**Motor**, tünelin kendisini oluşturan programdır, örneğin Rathole ya da GOST. Düğüm motoru her iki sunucuda çalıştırır. Motor, koridorun malzemesi ve yapım yöntemidir.

**Hizmet**, tünelle kullanıcılara ulaştırdığınız programın kendisidir; örneğimizdeki `8080` portundaki program gibi. Her hizmetin en az bir tüneli vardır. Panelde “Tünel oluştur” formu ilk tüneliyle birlikte bir hizmet oluşturur.

## Neden birkaç motor?

Her motor trafiği iki sunucu arasında başka bir biçimde taşır. Bir rotada biri daha hızlı, başka bir rotada biri daha kararlıdır. Bu yüzden TunnelSaz’ın birkaç motoru ve aralarında seçim yapmak için birkaç aracı vardır:

- **Tünel Bulucu**, birkaç motoru ve taşıma yöntemini iki sunucunuz arasında dener ve hangisinin çalıştığını gösterir. [Tünel Bulucu](../tunnel-finder/) bölümüne bakın.
- **Performans testi** (panelde bu adla) tünellerin hızını, gecikmesini ve kararlılığını ölçer ki en iyisini tutasınız. Çalışma biçimi [hız ve kararlılık ölçümü](../performance/) sayfasındadır.
- **Otomatik yedek yol**, ücretli planlarda bir hizmet için birkaç tünel tutar. Bir tünel trafiği taşır ve devre dışı kalırsa İran sunucusundaki düğüm trafiği sıradaki sağlıklı tünele taşır; panel kapalıyken bile. [Otomatik yedek yol](../failover/) bölümüne bakın.
- **Tüneller arasında yük dengeleme**, bir hizmetin sağlıklı tünellerinin hepsini birlikte kullanır ve kullanıcıların yeni bağlantılarını aralarında paylaştırır. [Tüneller arasında yük dengeleme](../load-balancing/) bölümüne bakın.

Motorların farkı [tünel türleri ve motor seçimi](../engines/) bölümünde verilmiştir.

## Lisans

Panel lisans (license) olmadan hiçbir tünel çalıştırmaz. Ücretsiz lisansı TunnelSaz’ın Telegram botundan, [@Tunnelsazbot](https://t.me/Tunnelsazbot), alırsınız ve basit bir hizmet için yeterlidir. Ücretli Pro ve Plus planlarının daha yüksek sınırları ve daha çok özelliği vardır. Ücretsiz tüneller panel kapalıyken bile çalışır. Ücretli tüneller yalnızca geçerli bir “Çevrimiçi doğrulama” olduğu sürece çalışır. Lisans hizmeti, lisansları veren TunnelSaz sunucusudur. Her çevrimiçi doğrulama 4 gün geçerlidir ve panel her birkaç dakikada bir kendisi onu lisans hizmetinden yeniler. Ayrıntılar [lisans ve çevrimiçi doğrulama](../license/) bölümündedir.

## TunnelSaz ne yapmaz

- Telefon ya da bilgisayar için bir VPN uygulaması değildir. TunnelSaz kullanıcı cihazına değil, sunuculara kurulur.
- Sunucu vermez. Sunucuları kendiniz bir barındırma şirketinden alırsınız.
- Tek sunucuyla çalışmaz. En az iki sunucu gerekir: biri kaynak sunucu, biri varış sunucusu için. Örneğimizde bunlar İran sunucusu ve yurt dışı sunucusudur.

## Sonraki adım

İki Linux sunucunuz varsa [hızlı başlangıç](../getting-started/) bölümünden başlayın.
