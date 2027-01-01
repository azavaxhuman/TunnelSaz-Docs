---
title: İlk tüneli oluşturma
description: Yurt dışı sunucusundaki bir uygulama için tek tünelle bir hizmet oluşturun ve kullanıcı tarafından trafiğin oradan geçtiğini görün.
---

Bu sayfayla ilk hizmetinizi (service) tek bir tünelle (tunnel) oluşturur ve kullanıcı tarafından çalıştığını kontrol edersiniz. Bundan sonra “Tünel oluştur” formunun her adımda ne sorduğunu bilirsiniz. Bu form bir hizmeti ilk tüneliyle birlikte oluşturur.

Örnek, kılavuzun aynı sabit örneğidir: yurt dışı sunucusunda (`IP_KHAREJ`) bir uygulama `8080` portuna yanıt verir ve kullanıcılar İran sunucusunun `18080` portundan (`IP_IR`) ona ulaşmalıdır.

## Ön koşullar

- “Sunucular” sayfasında İran sunucusu ve yurt dışı sunucusunun ikisi de “Bağlı” olsun. Henüz değillerse [panel kurulumu](../install-panel/) ve [düğüm kurulumu](../install-node/) bölümlerine bakın.
- Panelin lisansı etkin olsun. Değilse [ücretsiz lisansı alın](../license/#ücretsiz-lisans-alma).
- Uygulama yurt dışı sunucusunda çalışsın ve aynı sunucuda `8080` portuna yanıt versin.
- `18080` portu İran sunucusunda boş olsun ve kullanıcılar ona bağlanabilsin.

:::tip[Yurt dışı sunucusunda henüz bir uygulamanız yok mu?]
Denemek için basit bir test sitesi yeterlidir. `ssh` ile yurt dışı sunucusuna girin ve bu komutu çalıştırın. Terminal penceresi açık olduğu sürece yurt dışı sunucusu `8080` portunda yalnızca `TunnelSaz test OK` cümlesini gösterir. Bu site yalnızca `127.0.0.1` üzerinde açıktır; yani dışarıdan ona yalnızca tünel üzerinden ulaşılır. İşiniz bitince `Ctrl+C` ile kapatın.

```sh
mkdir -p /tmp/tunnelsaz-test && cd /tmp/tunnelsaz-test && echo "TunnelSaz test OK" > index.html && python3 -m http.server 8080 --bind 127.0.0.1
```
:::

:::tip[`18080` portunun boş olduğunu nereden anlarım?]
İran sunucusunda bu komutu çalıştırın. Hiçbir çıktı vermediyse port boştur. Bir satır gösterdiyse başka bir program bu portu kullanıyordur ve başka bir sayı, örneğin `18081`, seçmelisiniz.

```sh
ss -ltn | grep ':18080 '
```
:::

## Tünel oluşturma

1. “Tüneller” sayfasında “Tünel oluştur” düğmesine basın.
1. “Protokol” adımında `TCP` seçeneğini seçin.
1. “Sunucular” adımında İran sunucusunu “Kaynak sunucu”, yurt dışı sunucusunu “Varış sunucusu” yapın. Kaynak sunucu, kullanıcıların bağlandığı yerdir.
1. “Tünel türü” adımında “Ters” seçeneğini seçin. İki sunucu tünel kurmak için birbirine ayrı bir porttan bağlanır; bunun adı “Kontrol portu”dur. “Doğrudan” tünelde İran sunucusu yurt dışı sunucusunun kontrol portuna bağlanır, “Ters” tünelde ise yurt dışı sunucusu İran sunucusunun kontrol portuna. İran sunucusunun güvenlik duvarı bu bağlantıya izin vermiyorsa “Doğrudan” seçeneğini deneyin. Güvenlik duvarı (firewall) sunucudaki bekçidir ve yalnızca kendisi için açılmış portlara bağlantıya izin verir. İki türün farkı [tünel türleri ve motor seçimi](../engines/) bölümünde verilmiştir.
1. “Tünel motoru” adımında “Ücretsiz motorlar”dan `Rathole` motorunu seçin.
1. “Bağlan” adımında `tcp` taşıma yöntemini seçin. Taşıma yöntemi (transport), iki sunucu arasındaki trafiğin nasıl paketleneceğidir. İlk adımın “Protokol”ünden farklıdır: o sizin uygulamanızın protokolüydü, bu ise iki sunucunun birbirine bağlanma yöntemidir. Sonra kontrol portuna bakın. Ters tünelde yurt dışı sunucusu İran sunucusundaki bu porta bağlanabilmelidir. Bu port “Düğüm portu”ndan (`28443`) farklıdır: düğüm portunu panel düğümle konuşmak için kullanır, kontrol portunu ise tünelin kendisi.
1. “Gelişmiş” adımında hiçbir şeyi değiştirmeyin. Varsayılan değerler başlangıç için uygundur.
1. “Portlar” adımında giriş portunu `18080` yapın. Hedef adresi aynı varsayılan `127.0.0.1` bırakın ve hedef portu `8080` yapın. `127.0.0.1` “bu sunucunun kendisi” demektir. Uygulama yurt dışı sunucusunun kendisinde olduğu için yurt dışı sunucusu veriyi kendisine teslim eder.
1. “Önizleme” adımında “Hizmet adı”na bakın. Panel onu sunuculara ve porta göre önerir. Hizmeti sonra “Tüneller” listesinde kolay bulmak için daha kısa bir ad istiyorsanız değiştirin. Sonra “Tünel oluştur” düğmesine basın.

![“Tünel oluştur” sayfası, “Önizleme” adımı, giriş portu 18080 ve hedef 127.0.0.1 port 8080](../../../assets/shots/tr/quickstart.png)

## Sonucu kontrol etme

“Tüneller” sayfasında tünelin durumu “Etkin” olmalıdır. Şimdi bu iki sunucunun dışındaki bir bilgisayardan, örneğin kendi bilgisayarınızdan bu komutu çalıştırın. Yalnızca `IP_IR` yerine kendi İran sunucunuzun IP adresini yazın. `curl`, Linux ve macOS terminalinde ve Windows 10 ve 11’in Command Prompt’unda vardır. Windows PowerShell’de `curl` yerine `curl.exe` yazın. Bu komut tarayıcı gibi sayfayı ister, ama yanıtı metin olarak gösterir.

```sh
curl --fail --show-error --max-time 10 http://IP_IR:18080/
```

Yurt dışı sunucusundaki uygulamanın verdiği aynı yanıtı gördüyseniz tünel çalışıyor. Yukarıdaki test uygulamasını açtıysanız `TunnelSaz test OK` cümlesini görürsünüz. Aynı adresi tarayıcıda da açabilirsiniz. Bu komut yalnızca HTTP, yani sitelerin diliyle yanıt veren bir uygulama içindir. Uygulamanız HTTP değilse kullanıcıların kullandığı aynı uygulamayla `IP_IR` adresine ve `18080` portuna bağlanın.

## Hizmet yanıt vermezse

1. `ssh` ile yurt dışı sunucusuna girin ve uygulamanın sunucunun kendisinde yanıt verip vermediğine bakın. Burada bile yanıt alamıyorsanız sorun tünelde değildir. Önce uygulamayı düzeltin.

   ```sh
   curl --max-time 5 http://127.0.0.1:8080/
   ```

1. Panelde tünelin ayrıntılarını açın ve her iki sunucunun hata iletisini ve günlüğünü okuyun. Günlük (log), programın yaptığı her işi ve aldığı her hatayı yazdığı defterdir.
1. Tünel “Etkin”se ve kullanıcılar yalnızca ona ulaşamıyorsa İran sunucusunun giriş portunu ve güvenlik duvarını kontrol edin.

Kontrol portu hatasını hedef adres hatasından ayırmak için [bağlantı sorun giderme](../troubleshooting/) bölümüne bakın.

## Sonraki adım

İran sunucusu ile yurt dışı sunucusu arasındaki rotada hangi motorun daha iyi çalıştığını görün: [Tünel Bulucu](../tunnel-finder/). Düzenlemek, yeniden başlatmak ya da aynı hizmete ikinci bir tünel eklemek için [hizmet ve tünel yönetimi](../services/) bölümüne bakın.
