---
title: Panel Telegram bildirimi
description: Kendi bildirim botunuzu panele bağlayın ve bir test iletisiyle iletilerin ulaştığından emin olun.
---

Panel, panele giriş ya da hizmetin kesilmesi gibi haberleri kendi Telegram botunuz üzerinden size gönderebilir. Bu sayfadan sonra bot bağlıdır ve bir test iletisi almış olursunuz. Açabileceğiniz haber türleri [planınıza](../plans/) bağlıdır.

## Kurulum

1. Telegram’da [@BotFather](https://t.me/BotFather) adresini açın ve `/newbot` komutuyla bir bot oluşturun. BotFather, Telegram’ın bot oluşturmak için kendi resmi botudur. Önce bir görünen ad, sonra `bot` ile bitmesi gereken bir kullanıcı adı sorar.
2. Kendi botunuzun sohbetini açın ve `/start` gönderin.
3. Panelde “Yapılandırma” bölümünü, ardından “Telegram bildirimi” seçeneğini açın.
4. “Bot token’ı” ve “Sohbet kimliği” alanlarını girin. Bot token’ı, BotFather’ın botu oluşturduktan sonra gönderdiği `123456789:AAH...` gibi uzun bir metindir. Onu parola gibi gizli tutun; çünkü elinde olan herkes botunuz adına ileti gönderebilir. Sohbet kimliği Telegram hesabınızın numarasıdır; bot onunla iletinin kime gönderileceğini anlar.
5. “Bildirim gönder” seçeneğini açın.
6. “Bildirim türleri” bölümünde ihtiyacınız olan seçenekleri açın.
7. “Kaydet” düğmesine basın.

## Sonucu kontrol etme

“Test iletisi” düğmesine basın ve Telegram’a bakın. İleti, panele koyduğunuz botun aynısından gelmelidir.

İleti gelmediyse botun sohbetini `/start` ile açtığınızdan ve “Sohbet kimliği” ile token’ı doğru girdiğinizden emin olun. Her değişiklikten sonra “Kaydet” düğmesine basın ve yeniden test iletisi gönderin.

## Sunucu çevrimdışı iletileri

“Sunucu çevrimdışı” açıksa panel sunuculardan birine bağlanamadığında bot size haber verir. Panelin bir sunucuya ulaşamaması tünellerin kesildiği anlamına gelmez, çünkü tüneller panel olmadan da çalışır.

Sunucu beş dakika kesintisiz yanıt verince geri gelmiş sayılır. İletide kesintinin İran saatiyle ne zaman başlayıp bittiği, bağlantının kaç kez koptuğu ve bu sürede tünellerin çalışıp çalışmadığı yazar. Bağlantı yarım saatten uzun süre kopup geri gelirse bağlantının kararsız olduğunu söyleyen tek bir ileti alırsınız.

## Sonraki adım

Panel hesabınızı daha güvenli yapmak için [iki adımlı girişi açın](../account/#i̇ki-adımlı-girişi-açma).
