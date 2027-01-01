---
title: Tünel
description: “Başlatılıyor” durumunda kalan, “Hata” ya da “Port kullanımda” veren, “Bağlantı kesildi” olan veya hedef adrese ulaşamayan tünel ve sağlıklı olup kullanıcının bağlanamadığı tünel.
sidebar:
  order: 2
---

“Tüneller” sayfasında bir hizmetin ayrıntılarını açın. Her tünelin kartı iki şeyi ayrı gösterir:

- **Çalışma durumu** kaynak sunucuda ve varış sunucusunda: “Etkin”, “Beklemede”, “Başlatılıyor”, “Hata”, “Port kullanımda” ya da “Durduruldu”. Bu, tünel programının o sunucuda açık olup olmadığını söyler.
- **Sağlık:** “Sağlıklı”, “Bağlantı kesildi”, “Hedef adrese erişilemiyor”, “Kontrol ediliyor” ya da “Durum ölçülmüyor”. Bu, trafiğin gerçekten tünelden geçip hedef adrese ulaşıp ulaşmadığını söyler.

Bir tünel “Etkin” olup yine de “Bağlantı kesildi” olabilir. Yani program açıktır, ama tünelin iki ucu birbirine ulaşamaz. Bu yüzden önce sorunun hangisinde olduğuna bakın.

Kartta “Tünel sunucuda çalıştırılamadı:” yazıyorsa altındaki İngilizce metin sunucunun kendi hatasıdır. Bu metin genellikle en kesin ipucudur. “Günlüğü görüntüle” ya da kartın menüsündeki “Günlükler”, o tünelin günlüğünü her iki sunucuda gösterir.

## Tünel “Başlatılıyor” durumunda kaldı

**Belirti:** Tünelin durumu iki sunucudan birinde bir iki dakikadan uzun süre “Başlatılıyor” olarak kalır.

**Neden olur:** “Başlatılıyor”, düğümün tünel programını açtığı ama kurulum işinin henüz bitmediği anlamına gelir. Çoğu tünelde bu yalnızca bir iki saniye sürer. Başlamadan önce Linux çekirdeğinde bir şey oluşturan tüneller, örneğin GRE ve IPIP, ya da başlamadan önce kendi güvenlik duvarı kuralını koyan tüneller biraz daha uzun sürer. Bu aşama takılırsa tünel burada kalır. Tünel programı sürekli kapanıp yeniden açılıyorsa durum “Hata” olur, “Başlatılıyor” değil.

**Ne yapmalı:**

1. Tünel kartının menüsünde “Durumu yenile” düğmesine basın. Yeni durum henüz gelmemiş olabilir.
1. Tünel günlüğüne “Günlükler” ile bakın. Bir hata varsa onu izleyin.
1. Kartın menüsünden “Yeniden başlat” düğmesine basın ve tünelin takıldığı sunucuyu seçin. Yeniden başlatma bir ayarı değiştirmez, yalnızca tünel programını yeniden çalıştırır.
1. Yine kalırsa aynı sunucuda TunnelSaz programlarının durumuna bakın:

   ```sh
   systemctl list-units 'tunnelsaz-*' --all
   ```

   Her tünelin bir `tunnelsaz-tunnel-…` satırı vardır. Üçüncü sütununda `activating` yazan satır, takılan tünelin kendisidir. Bu çıktıyı [desteğe](../#yardım-alma) gönderin.

**Düzeldiğini nereden anlarsınız:** Tünelin durumu her iki sunucuda “Etkin” ya da “Beklemede” olur.

## Tünelde “Hata” var

**Belirti:** Tünelin durumu iki sunucudan birinde “Hata”dır ve kartta “Tünel sunucuda çalıştırılamadı:” yazar.

**Neden olur:**

1. Tünel programı açılır ve hemen kapanır. Düğüm onu her 2 saniyede bir yeniden açar ve kapanma sürdükçe durum “Hata” kalır. Nedeni genellikle tünel günlüğündedir: sunucuyla uyuşmayan bir ayar, örneğin IPv6’sı olmayan bir sunucuda IPv6 adresi.
1. Sunucudaki motor dosyası kayıtlı dosyayla uyuşmaz ve düğüm onu çalıştırmaz.
1. Sunucuda önceden aynı hizmet adıyla bir program vardır ve TunnelSaz onu oluşturmamıştır. Düğüm ona dokunmaz ve hata metni şudur: `tunnelsaz-tunnel-… exists and is not managed by TunnelSaz`.

**Ne yapmalı:**

1. Karttaki hata metnini ve tünel günlüğünü okuyun.
1. Hata ayarla ilgiliyse karttaki “Bu tüneli düzenle” düğmesine basın ve aynı ayarı düzeltin.
1. Hata motor dosyasıyla ilgiliyse motor dosyası sunucuda değişmiş demektir. Siz kendiniz bir şeyi değiştirmeyin ve hata metnini [desteğe](../#yardım-alma) gönderin.
1. Hata `not managed by TunnelSaz` ise o eski hizmeti sunucudan silin. Nereden geldiğini bilmiyorsanız silmeden önce destekten sorun.

**Düzeldiğini nereden anlarsınız:** Durum “Etkin” olur ve hata metni karttan kalkar.

## “Port kullanımda”

**Belirti:** Tünelin durumu “Port kullanımda”dır. Kartta şöyle bir hata yazar:

```text
port 8080/tcp is in use by another program
```

Telegram bildirimi açıksa şöyle bir ileti de gelir: “Tünel 1 (rathole/tcp): 8080 portunu başka bir program kullanıyor.”

**Neden olur:** Düğüm her tüneli açmadan önce portlarını dener. Aynı sunucuda başka bir program o portlardan birini kullanıyorsa tüneli açmaz. Bu port kaynak sunucudaki hizmet portlarından biri ya da tünelin kontrol portu olabilir. Diğer program genellikle şunlardan biridir:

1. Aynı portta çalışan başka bir web sunucusu ya da panel, örneğin `443` üzerinde nginx.
1. TunnelSaz’dan önce başka bir araçla oluşturduğunuz ve hâlâ açık olan tünel ya da program.
1. Bu panelde aynı porta sahip başka bir hizmet.

Hata `address … is not on this server` ise sorun portta değildir. Yani dinlemek için verdiğiniz adres bu sunucuda yoktur.

**Ne yapmalı:**

1. Aynı sunucuda hangi programın portu kullandığına bakın. `8080` yerine hatadaki sayıyı yazın:

   ```sh
   sudo ss -ltnup 'sport = :8080'
   ```

   Son sütun programın adını gösterir, örneğin `users:(("nginx",pid=812,fd=6))`. Çıktıda yalnızca başlık satırı varsa şu anda portu kimse kullanmıyordur ve tünel bir sonraki kontrolde kendisi açılır.

1. Birini seçin: o programı kapatın ya da portu TunnelSaz’da değiştirin. Hizmet portları “Hizmeti düzenle” penceresinde, kontrol portu “Tüneli düzenle” penceresinde değişir.

**Düzeldiğini nereden anlarsınız:** Düğüm her 30 saniyede bir yeniden dener. Bu yüzden port boşaldıktan sonra en fazla yaklaşık 30 saniye içinde tünel kendisi “Etkin” olur. Acele ediyorsanız “Durumu yenile” düğmesine basın.

## Tünel “Bağlantı kesildi” durumunda

**Belirti:** Çalışma durumu her iki sunucuda “Etkin”tir, ama tünelin sağlığı “Bağlantı kesildi”dir. Altında şu açıklama yazar:

> Kaynak sunucu “…” her 5 saniyede tünel üzerinden varış sunucusu “…” sunucusuna ileti gönderir ve yanıt alamaz. Tünel günlüğüne iki sunucuda da bakın.

Bazen “Son hata … bağlantısında …” satırı da yazar.

**Neden olur:** Tünelin iki ucu birbirine ulaşamaz. Yani bir tarafın programı diğer tarafın kontrol portuna bağlanamaz, ya da bağlanır ama trafik yolda kaybolur. Olasılık sırasına göre:

1. **Kontrol portuna erişilemiyor.** Kontrol portunun açık olduğu sunucunun güvenlik duvarı onu kapatmış, ya da iki ülke arasındaki filtre bu portu veya bu protokolü kapatıyor. Doğrudan tünelde kontrol portu varış sunucusunda, ters tünelde kaynak sunucuda açıktır. Tünel kartı “Kontrol portu” altında numarasını gösterir.
1. **Protokol kapalı.** Port açıktır, ama ağ bu tür trafiği kapatır. Örneğin UDP bazı rotalarda sınırlıdır ve QUIC, KCP, Hysteria ve WireGuard tünelleri ona ihtiyaç duyar.
1. **İki tarafın ayarı uyuşmaz.** Örneğin “Yeni anahtar”tan sonra iki sunucudan biri yeni ayarı henüz almamıştır, çünkü panelde “Erişilemiyor”dur.

**Ne yapmalı:**

1. İki sunucunun da “Sunucular” sayfasında “Bağlı” olup olmadığına bakın. Değilse önce [sunucu ve düğüm](../servers/) bölümüne bakın.
1. Bağlantıyı başlatan sunucudan kontrol portunu ölçün. `2333` yerine tünelin kontrol portunu yazın.

   Doğrudan tünelde kaynak sunucuda (İran) çalıştırın ve `IP_KHAREJ` yerine varış sunucusunun adresini yazın:

   ```sh
   nc -vz -w 5 IP_KHAREJ 2333
   ```

   Ters tünelde varış sunucusunda (yurt dışı) çalıştırın ve `IP_IR` yerine kaynak sunucunun adresini yazın:

   ```sh
   nc -vz -w 5 IP_IR 2333
   ```

   `timed out` yolun kapalı olduğu anlamına gelir. Bu komut yalnızca TCP kontrol portu için doğru yanıt verir.

1. Kontrol portunun açık olduğu sunucuda güvenlik duvarına bakın. ufw açıksa portu açın. UDP kontrol portu için `tcp` yerine `udp` yazın:

   ```sh
   sudo ufw allow 2333/tcp
   ```

   Panelde o sunucunun sayfası, güvenlik duvarı açıkken “«…” sunucusunda … güvenlik duvarı etkin” başlıklı bir kutu gösterir ve açmanız gereken tüm portları listeler. Panel güvenlik duvarını kendisi değiştirmez.

1. Port açıksa ve bağlantı yine kesikse belki filtre bu tünel türünü kapatıyordur. [Tünel Bulucu](../../tunnel-finder/) ile aynı iki sunucu arasında birkaç tünel türü deneyin ve çalışan tüneli hizmete ekleyin.

**Düzeldiğini nereden anlarsınız:** Arka arkaya 2 doğru yanıttan sonra, yani yaklaşık 10 saniyede, tünelin sağlığı “Sağlıklı” olur.

## “Hedef adrese erişilemiyor”

**Belirti:** Tünel “Etkin”tir ama sağlığı “Hedef adrese erişilemiyor”dur. Açıklaması şudur:

> Varış sunucusu “…” her 5 saniyede … adresine bağlanır ve yanıt alamaz. Tünelin kendisi çalışıyor; hedef programın açık olup olmadığına ve varış sunucusundan bu adrese yol olup olmadığına bakın.

Hedef adres varış sunucusunun kendisindeyse panel çoğunlukla nedeni de söyler: ya o portu dinleyen program yoktur ya da program yalnızca başka bir adresi dinliyordur. Aynı iletideki “Hedef adresi düzenle” ile adresi veya portu düzeltin.

**Neden olur:** Tünelin kendisi sağlıklıdır, ama trafiğin sonunda ulaşması gereken program yanıt vermiyordur. Olasılık sırasına göre:

1. Program varış sunucusunda kapalıdır. 3x-ui gibi panellerde Xray çekirdeği durmuşken panel sayfası açılabilir ve inbound etkin görünebilir. Xray durumuna o panelin ilk sayfasından bakın.
1. Program başka bir adres veya portta dinliyordur. Örneğin `127.0.0.1:8080` üzerindedir, ama siz hizmete `8081` yazmışsınızdır.
1. Hedef adres başka bir sunucudur ve varış sunucusunun oraya yolu yoktur.

**Ne yapmalı:** Varış sunucusunda programın kendisini deneyin. `127.0.0.1` ve `8080` yerine hizmetin “Hedef adres” ve “Hedef port”unu yazın:

```sh
curl --max-time 5 http://127.0.0.1:8080/
```

Yanıt gelirse, hata sayfası bile olsa program açıktır. `Connection refused` gelirse program bu portta değildir. Bu komutla programın hangi portlarda dinlediğine bakın:

```sh
sudo ss -ltnp
```

HTTP olmayan bir program, örneğin bir VPN sunucusu, `curl`e doğru yanıt vermez. Onun için `curl` yerine `nc -vz -w 5 127.0.0.1 8080` yazın.

**Düzeldiğini nereden anlarsınız:** Program açıldıktan birkaç saniye sonra tünelin sağlığı “Sağlıklı” olur.

## “Durum ölçülmüyor”

**Belirti:** tünel ya da yönlendirme “Etkin”, ama “Sağlıklı” ya da “Bağlantı kesildi” yerine “Durum ölçülmüyor” yazıyor.

Bu bir hata değildir ve tünel sorunsuz çalışıyor olabilir. Yalnızca panelin bundan emin olmasının bir yolu yoktur. Panel tahmin yürütmek yerine bunu söyler.

**Nerede olur:** yalnızca iki durumda, ikisi de protokol yalnızca UDP iken:

- Hedef adresi varış sunucusunun kendisinde değil, üçüncü bir sunucuda olan Kernel Forward tüneli.
- [Port yönlendirme](../../port-forward/).

**Neden ölçülemez:**

1. **Karşı tarafta bize yanıt verecek kimse yok.** Ölçüm, “orada mısın?” diye sorup “evet” duymaya benzer. Diğer tünellerde bu yanıtı varış sunucusundaki düğümümüz verir. Bu iki durumda paketler, üzerinde TunnelSaz düğümü olmayan bir adrese doğrudan gider.
1. **UDP teslimi onaylamaz.** TCP'de iki taraf veriden önce selamlaşır, birinin açması gereken bir telefon görüşmesi gibi. Bu yüzden düğüm olmasa da uygulamanın çalıştığı anlaşılır. UDP ise posta kutusuna mektup atmaya benzer: gönderen, mektubun ulaşıp ulaşmadığını bilmez.
1. **UDP uygulamaları yabancılara yanıt vermez.** Örneğin WireGuard, doğru anahtarı olmayan mesajı bilerek yanıtsız bırakır. Bu yüzden yanıt gelmediğinde üç durum dışarıdan aynı görünür: uygulama kapalıdır, uygulama açıktır ama sessizdir ya da ağ paketi atmıştır.

Bu sınır UDP'nin kendisinden gelir ve başka hiçbir araç da dışarıdan kesin bir yanıt alamaz.

**Ne yapmalı:**

1. Kullanıcının kendi uygulamasıyla bağlanın. En güvenilir deneme budur.
1. “İndirme” ve “Yükleme” sayılarına bakın. İkisi de artıyorsa uygulamanın yanıtları dönüyor demektir. Yalnızca yükleme artıyorsa paketler gidiyor ama yanıt gelmiyordur.
1. Tünelin ölçülmesini istiyorsanız uygulamayı varış sunucusunda çalıştırın ya da başka bir motor seçin. Diğer motorlarda varış sunucusuna kadar olan yol her zaman ölçülür.
1. Uygulama TCP de kullanıyorsa protokolü “TCP + UDP” yapın, böylece TCP üzerinden ölçülür.

## Tünel sağlıklı, ama kullanıcı bağlanamıyor

**Belirti:** Tünel “Etkin” ve “Sağlıklı”dır, ama kullanıcı telefonundan ya da bilgisayarından hizmete bağlanamaz.

**Neden olur:** Sağlık ölçümü sunucuların kendi içinden yapılır. Kullanıcı dışarıdan kaynak sunucudaki hizmet portuna bağlanır ve sağlık ölçümü bu yolu görmez. Olasılık sırasına göre:

1. Kaynak sunucunun güvenlik duvarı veya onun barındırma şirketinin güvenlik duvarı hizmet portunu kapatmıştır.
1. Kullanıcı yanlış adrese veya port bağlanıyordur, örneğin kaynak sunucu yerine varış sunucusuna.
1. Hizmet yalnızca TCP ya da yalnızca UDP'dir, ama kullanıcının programı diğerini kullanıyordur.
1. Hedef program bağlantıyı kabul eder ama kullanıcıyı reddeder; örneğin kullanıcının yapılandırmasındaki adres veya anahtar sunucuyla uyuşmadığı için.

**Ne yapmalı:**

1. Kaynak sunucuda güvenlik duvarına bakın:

   ```sh
   sudo ufw status
   ```

   `Status: active` ise ve hizmet portu listede yoksa onu açın. `443` yerine hizmet portunu yazın:

   ```sh
   sudo ufw allow 443/tcp
   ```

   UDP hizmeti için aynısını `udp` ile çalıştırın. Barındırma şirketinin de güvenlik duvarı varsa orada da portu açın.

1. Bu iki sunucunun dışındaki bir bilgisayardan, örneğin kendi bilgisayarınızdan, hizmet portunu ölçün. `IP_IR` yerine kaynak sunucunun adresini yazın:

   ```sh
   nc -vz -w 5 IP_IR 443
   ```

   Windows’ta aynısını PowerShell’de `Test-NetConnection IP_IR -Port 443` ile çalıştırın ve `TcpTestSucceeded : True` arayın.

1. Kullanıcının yapılandırmasına bakın: adresi kaynak sunucu, portu hizmet portu olmalıdır.

**Düzeldiğini nereden anlarsınız:** 2. adımın komutu dışarıdan `succeeded` verir ve tünel kartındaki “Son 24 saatin trafiği” yükselir.

## Yavaşlık, kesilme ve yeniden bağlanma

**Belirti:** Kullanıcılar bağlanır ama hız düşüktür, sayfalar geç açılır ya da bağlantı her birkaç dakikada bir düşer. Belki tünelin sağlığı bazen “Bağlantı kesildi” ve yeniden “Sağlıklı” olur.

**Neden olur:**

1. İki ülke arasındaki rota tam bu saatte yoğundur ya da paket kaybediyordur. Bu en sık nedendir ve çoğu akşamın yoğun saatlerinde olur.
1. Filtre bu tünel türünü yavaşlatıyor ya da arada bir bağlantısını kesiyordur.
1. İki sunucudan birinin bant genişliği düşük ya da işlemcisi zayıftır.
1. Hizmetin yedek rotası varsa ve ana tünel bazen kesiliyorsa, her geçiş açık bağlantıları bir kez keser.

**Ne yapmalı:**

1. Tünel kartının menüsünden “Hız testi” düğmesine basın ve sonucu [hız ve kararlılık ölçümü](../../performance/) bölümüne göre okuyun.
1. Aynı testi birkaç saat sonra da çalıştırın. Yalnızca yoğun saatlerde yavaşsa sorun rotadadır, tünelde değil.
1. [Tünel Bulucu](../../tunnel-finder/) ile aynı iki sunucu arasında birkaç başka tünel türü deneyin. Bu rotada daha kararlı olan tüneli hizmete ekleyin.
1. Kesilip yeniden bağlanma arka arkaya geçişlerden oluyorsa [hizmet sürekli geçiş yapıyor](../failover/#hizmet-sürekli-geçiş-yapıyor) bölümüne bakın.

**Düzeldiğini nereden anlarsınız:** Hız testi farklı saatlerde birbirine yakın sayılar verir ve “Geçiş geçmişi”nde yeni bir geçiş görünmez.

## Tünel “Durduruldu” ve “Plan sınırı dışında”

**Belirti:** Tünelin durumu “Durduruldu”dur ve kartında “Plan sınırı dışında” yazar.

**Neden olur:** Bu tünel, geçerli lisansın sahip olmadığı bir özelliği ya da sınırı kullanır. Örneğin motor ücretlidir ve plan ücretsizdir, ya da tünel sayısı plan sınırından fazladır. Lisans ücretli olup çevrimiçi doğrulaması bitmişse ücretli tüneller de aynı şekilde durdurulur.

**Ne yapmalı:** Paneldeki “Lisans” sayfasına bakın ve [lisans sorun giderme](../license/) bölümünü izleyin.

**Düzeldiğini nereden anlarsınız:** Doğru lisans etkinleştikten sonra tünel kendisi “Etkin” olur.

## Sonraki adım

Hizmetin yedek rotası ya da yük dengelemesi varsa ve sorun tüneller arasındaki geçişten geliyorsa [yedek ve yük dengeleme sorun giderme](../failover/) bölümüne bakın.
