---
title: Sık sorulan sorular ve sözlük
description: Düğüm, hız, yedek rota ve yedekleme hakkında sık sorulanlara kısa yanıtlar ve bu kılavuzdaki terimlerin anlamı.
---

Bu sayfa sık sorulan sorulara kısa yanıtlar verir ve her yanıt konuyu tam olarak anlatan bir sayfaya bağlantı verir. Sayfanın sonunda kılavuzun sözlüğü vardır.

## Sunucu neden “Bağlı” ama hizmet yanıt vermiyor?

“Bağlı” yalnızca panelin o sunucunun düğümüyle bağlantısı olduğu anlamına gelir. Önce varış sunucusunda hedef adrese ve hedef porta bir istek gönderin. Sonra giriş portunu, hizmet protokolünü, tünelin durumunu ve iki sunucu arasındaki bağlantıyı [bağlantı sorun giderme](../troubleshooting/) bölümüyle kontrol edin.

## Panel kesilirse tünel de kesilir mi?

Ücretsiz planın tünelleri hayır. Trafik panelden geçmez ve düğümler tünelleri panelsiz de çalıştırır. Panel geri geldiğinde tünellerin yönetimi ve durumu da geri gelir. Ücretli tüneller farklıdır: Panel lisans servisine 4 gün boyunca ulaşamazsa ya da panel kapalıyken bir sunucu yeniden başlarsa, ücretli tüneller bağlantı geri gelene kadar durur. [Çevrimiçi doğrulama](../license/#çevrimiçi-doğrulama) bölümüne bakın.

## Hangi motor daha hızlı?

İki sunucu arasındaki ağa, motorun ayarlarına ve trafik türüne bağlıdır. Gecikmeyi ve hızı aynı gerçek rotada ayrı ayrı ölçün ve deneyi farklı saatlerde yineleyin. Yöntemi [hız ve kararlılık ölçümü](../performance/) bölümünde verilmiştir.

## Otomatik yedek yol nasıl çalışır?

Bir hizmetin birkaç tüneli olduğunda kaynak sunucunun düğümü her kaç saniyede tünellerin sağlığını ölçer. Trafiği taşıyan tünel kesilirse düğüm trafiği bir sonraki sağlıklı tünele taşır. Varsayılan ayarlarla kesilme yaklaşık 15 saniye sonra görülür ve kullanıcılar bir kez yeniden bağlanır. Bu işi düğümün kendisi yapar, bu yüzden panel kapalıyken de sürer. Bu özellik Pro ve Plus’tadır. Ayrıntılar [otomatik yedek rota](../failover/) bölümündedir.

## Yedek rotanın yük dengelemeden farkı nedir?

Yedek rotada tek bir tünel tüm trafiği taşır, diğerleri açık ve bekler. Yük dengelemede tüm sağlıklı tüneller birlikte çalışır ve her yeni bağlantı birine gider. Hiçbiri tüneli zamanla, örneğin her kaç dakikada bir, değiştirmez. Ayrıntılar [tüneller arasında yük dengeleme](../load-balancing/) bölümündedir.

## Paneli başka bir sunucuya taşımak için neyi saklamalıyım?

Panelden ayarları ve CA’sıyla birlikte denetlenmiş bir yedek. Yedeğin parolası varsa başlamadan önce açabildiğinizden emin olun. Adımlar [geri yükleme](../maintenance/#geri-yükleme) bölümünde verilmiştir.

## Sunucumun IP’sini nereden bulurum?

Sunucuyu satın aldığınız şirket IP’yi satın alma e-postasına ve hesap panelinize yazmıştır. Sunucunun kendisinde de `hostname -I` komutunu çalıştırın. Genellikle gösterdiği ilk sayı aynı IP’dir. Kılavuzda herhangi bir yerde `IP_IR` ya da `IP_KHAREJ` gördüğünüzde yerine kendi İran sunucunuzun ya da yurt dışı sunucunuzun IP’sini koyun.

## Sözlük

| Terim | Bu kılavuzdaki anlamı |
| --- | --- |
| Panel | Her şeyi ondan yönettiğiniz TunnelSaz web uygulaması |
| Sunucu | Panele eklediğiniz her Linux makinesi |
| Düğüm | Her sunucuda tünelleri çalıştıran TunnelSaz programı |
| Kaynak sunucu | Kullanıcıların giriş portuna bağlandığı sunucu |
| Varış sunucusu | Tünel trafiğinin hedef adrese ulaştığı sunucu |
| Tünel | Trafiğin kaynak sunucudan varış sunucusuna gittiği yol |
| Hizmet | “Tünel oluştur” ile oluşturduğunuz bir ad, portlar ve bir ya da birkaç tünel |
| Motor | Tüneli oluşturan program, örneğin Rathole ya da GOST |
| Taşıma yöntemi | İki sunucu arasındaki trafiğin biçimi, örneğin `tcp` ya da `wss` |
| Kontrol portu | Motorun iki sunucuyu birbirine bağlamak için kullandığı port |
| Sağlık kontrolü | Kaynak sunucunun düğümünün tünelin sağlıklı olup olmadığını görmek için her kaç saniyede yaptığı deneme, nabız yoklamak gibi |
| Otomatik yedek yol | Bir tünel trafiği taşır ve kesilirse bir sonraki sağlıklı tünel yerini alır (failover) |
| Yük dengeleme | Tüm sağlıklı tüneller birlikte çalışır ve yeni bağlantılar aralarında dağıtılır (load balancing) |
| Geçiş | Hizmetin trafiğini taşıyan tünelin değişmesi eyleminin kendisi, ister manuel ister otomatik |
| Uçtan uca rota | Kullanıcının sona kadar giden yolu; yalnızca tünelin kendisi değil, “Test yapılandırması” ile ölçülür |
| Çevrimiçi doğrulama | Panelin lisans servisinden aldığı ücretli lisansın 4 günlük doğrulaması |
| IP | Her sunucunun internetteki numarası, evin kapı numarası gibi. IPv4 noktayla ayrılmış dört sayıdır. IPv6 daha uzundur ve `:` ile yazılır |
| `IP_IR` ve `IP_KHAREJ` | Kendi İran sunucunuzun ve yurt dışı sunucunuzun IP’si için boşluk. Bu kelimelerin kendisini asla komuta koymayın |
| Port | Sunucuda bir kapının numarası. Her program bu kapılardan birinin arkasında bekler, örneğin web sitesi `443`ün arkasında |
| `127.0.0.1` | “Tam da bu sunucu” demek. Hedef adres `127.0.0.1` olduğunda varış sunucusu veriyi kendi üzerindeki bir uygulamaya verir |
| `root` | Her programı kurma izni olan tam yetkili sunucu kullanıcısı |
| Terminal ve `ssh` | Komut yazmak için bir pencere. `ssh root@IP_IR` bu pencerenin aynısını İran sunucusuna bağlar |
| Güvenlik duvarı | Sunucudaki bekçi; yalnızca açık portlara bağlantı izni verir |
| Günlük | Programın her işini ve her hatasını yazdığı defter |
| Reboot ve yeniden başlatma | Reboot, sunucunun kendisinin kapanıp açılmasıdır. Yeniden başlatma, bir programın kapanıp yeniden açılmasıdır |
| Hash ve imza | Hash bir dosyanın parmak izidir. İmza, TunnelSaz’ın o parmak izinin kendi dosyasına ait olduğunu doğruladığı anlamına gelir |
| HTTPS sertifikası | Panelin kimlik kartı; tarayıcı onunla gerçekten panelin kendisiyle konuştuğundan emin olur |

## Sonraki adım

Henüz başlamadıysanız [TunnelSaz nedir?](../what-is-tunnelsaz/) bölümünü okuyun.
