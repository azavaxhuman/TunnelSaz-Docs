---
title: Panele giriş
description: Tarayıcıda açılmayan panel, kabul edilmeyen parola ya da giriş kodu ve yalnızca görüntülemeye izin veren panel.
sidebar:
  order: 5
---

Bu sayfadaki tüm komutları panel sunucusunda `root` kullanıcısıyla ya da `sudo` ile çalıştırın.

## Panel sayfası hiç açılmıyor

**Belirti:** Tarayıcı bir süre bekler ve sonra `ERR_CONNECTION_TIMED_OUT` ya da `This site can't be reached` gibi bir hata verir.

**Neden olur:**

1. Panel sunucusunun güvenlik duvarı ya da barındırma şirketinin güvenlik duvarı, panelin HTTPS portunu kapatmıştır.
1. Panel kapalıdır.
1. Adresi ya da portu yanlış yazmışsınızdır.

**Ne yapmalı:**

1. Panelin açık olup olmadığına ve doğru adresinin ne olduğuna bakın:

   ```sh
   sudo tunnelsaz-panel status
   ```

   `Panel:` satırı `active` olmalıdır. `URL:` satırları panelin tam adresini gösterir. Onu olduğu gibi kopyalayın.

1. `Panel:` satırı `active` dışında bir şeyse panel günlüğüne bakın:

   ```sh
   sudo tunnelsaz-panel logs
   ```

1. Panel portuna bakın ve ufw açıksa portun açık olduğundan emin olun:

   ```sh
   sudo tunnelsaz-panel port show
   sudo ufw status
   ```

   Barındırma şirketinin de güvenlik duvarı varsa aynı portu orada da açın.

**Düzeldiğini nereden anlarsınız:** “TunnelSaz’da oturum aç” sayfası açılır.

## Tarayıcı `404` veriyor

**Belirti:** Sayfa açılır ama yalnızca `404` ya da `Not Found` görürsünüz.

**Neden olur:** Panel yalnızca gizli bir yolun altında açılır; örneğin `https://IP_IR:PORT/PATH/`; burada `PATH` “Gizli yol”dur. Bu yolu, yalnızca sunucunun IP adresini bilen biri giriş sayfasını bulamasın diye bilerek gizli tutar. Adresi yolsuz ya da eski yolla açarsanız `404` alırsınız.

**Ne yapmalı:** Tam adresi panel sunucusunda görün ve onu açın:

```sh
sudo tunnelsaz-panel path show
```

**Düzeldiğini nereden anlarsınız:** “TunnelSaz’da oturum aç” sayfası açılır.

## Tarayıcı güvenlik uyarısı veriyor

**Belirti:** Chrome `Your connection is not private` der ya da başka bir tarayıcı benzer bir uyarı verir.

**Neden olur:** Panelin varsayılan sertifikası kendinden imzalıdır; yani panel onu kendi oluşturmuştur ve hiçbir şirket onaylamamıştır. Kendi paneliniz için bunun sakıncası yoktur.

**Ne yapmalı:** [Kurulumdan sonra](../../install-panel/#kurulumdan-sonra) adımlarını izleyin: sertifika parmak izini kurulum çıktısıyla karşılaştırın ve sonra `Advanced` ile `Proceed` düğmesine basın. Alan adınız varsa ve bu uyarıyı görmek istemiyorsanız panele o alan adının geçerli sertifikasını verin. [Ayarlar](../../configuration/#panel-adresini-ya-da-httpsyi-değiştirme) bölümüne bakın.

**Düzeldiğini nereden anlarsınız:** Giriş sayfası açılır.

## “Kullanıcı adı veya parola hatalı.”

**Belirti:** Giriş sayfasında bu ileti gelir.

**Neden olur:** Parolayı ya da kullanıcı adını yanlış yazmışsınızdır. Parola alanının altında “Caps Lock açık.” yazıyorsa nedeni budur.

**Ne yapmalı:** Parolayı unuttuysanız panel sunucusunda yeni bir parola koyun:

```sh
sudo tunnelsaz-panel admin reset-password
```

Birkaç yöneticiniz varsa yöneticinin adını `--user NAME` ile verin. Yöneticilerin adlarını bu komut gösterir:

```sh
sudo tunnelsaz-panel admin list
```

**Düzeldiğini nereden anlarsınız:** Yeni parolayla panele girersiniz.

## “Çok fazla başarısız deneme yapıldı.”

**Belirti:** Giriş sayfasında bu ileti gelir: “Çok fazla başarısız deneme yapıldı. Birkaç dakika sonra yeniden deneyin.”

**Neden olur:** Panel, birkaç başarısız girişten sonra girişi bir süre kapatır ki kimse parolaları tek tek deneyemesin.

**Ne yapmalı:** Birkaç dakika bekleyin ve doğru parolayla yeniden deneyin. Parolayı bilmiyorsanız yukarıdaki bölüme bakın.

**Düzeldiğini nereden anlarsınız:** Birkaç dakika sonra ileti gelmez ve giriş yaparsınız.

## Kimlik doğrulama uygulamasının kodu kabul edilmiyor

**Belirti:** Kullanıcı adı ve paroladan sonra “Kod yanlış ya da daha önce kullanıldı. Uygulamadaki yeni kodu girin.” gelir. Ya da kimlik doğrulama uygulamasının olduğu telefon kaybolmuştur.

**Neden olur:**

1. Telefonun saati doğru değildir. Uygulamanın kodu saate göre üretilir.
1. Önceki kodu yeniden girmişsinizdir. Her kod yalnızca bir kez kabul edilir.
1. Telefon kaybolmuştur ya da uygulama silinmiştir.

**Ne yapmalı:** Önce uygulamanın sonraki kodunu bekleyin ve onu girin. Telefonun saatini “Otomatik”e ayarlayın. Telefon kaybolduysa o yöneticinin iki adımlı girişini panel sunucusunda kapatın. `USER` yerine yöneticinin adını yazın:

```sh
sudo tunnelsaz-panel second-factor off USER
```

Girdikten sonra iki adımlı girişi yeni telefonla yeniden açın. [Görünüm ve hesap](../../account/) bölümüne bakın.

**Düzeldiğini nereden anlarsınız:** Kullanıcı adı ve parolayla, yeniden açtıysanız yeni kodla girersiniz.

## “Bu sunucunun saati geri kalmış”

**Belirti:** Panelin üstünde “Bu sunucunun saati geri kalmış” görünür ve her değişiklik bu iletiyi verir: “Bu sunucunun saati geri kalmış. Saati düzeltmedikçe panelde yalnızca görüntüleme yapılabilir, hiçbir şey değiştirilemez.”

**Neden olur:** Panel sunucusunun saati gerçek zamandan geridedir. Genellikle sunucuda otomatik saat eşitleme (NTP) kapalı olduğu için.

**Ne yapmalı:** Panel sunucusunda otomatik saat eşitlemeyi açın:

```sh
sudo timedatectl set-ntp true
```

Bu komut NTP hatası verirse önce şunu çalıştırın, sonra yukarıdaki komutu yeniden çalıştırın:

```sh
sudo apt install systemd-timesyncd
```

**Düzeldiğini nereden anlarsınız:** `timedatectl` çıktısında `System clock synchronized:` karşısında `yes` yazar. Birkaç dakika sonra panel sayfasını yenileyin ve ileti kalkar.

## Sonraki adım

Girdiyseniz ama “Lisans” sayfasında uyarı varsa [lisans sorun giderme](../license/) bölümüne bakın.
