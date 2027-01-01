---
title: Avisos de Telegram del panel
description: Conecta tu propio bot de avisos al panel y comprueba con un mensaje de prueba que los mensajes llegan.
---

El panel puede enviarte noticias como el inicio de sesión en el panel o la caída de un servicio mediante tu propio bot de Telegram. Después de esta página, el bot está conectado y has recibido un mensaje de prueba. Los tipos de aviso que puedes activar dependen de tu [plan](../plans/).

## Configuración

1. En Telegram, abre [@BotFather](https://t.me/BotFather) y crea un bot con el comando `/newbot`. BotFather es el bot oficial del propio Telegram para crear bots. Primero pide un nombre visible y después un nombre de usuario que debe terminar en `bot`.
2. Abre el chat de tu bot y envía `/start`.
3. En el panel, abre «Configuración» y después «Aviso de Telegram».
4. Introduce «Token del bot» y «ID del chat». El token del bot es un texto largo parecido a `123456789:AAH...` que BotFather envía después de crear el bot. Guárdalo como un secreto, porque cualquiera que lo tenga puede enviar mensajes en nombre de tu bot. El chat id es el número de tu cuenta de Telegram y el bot lo usa para saber a quién enviar el mensaje.
5. Activa «Enviar avisos».
6. En la sección «Tipos de aviso», activa las opciones que necesites.
7. Pulsa «Guardar».

## Comprobar el resultado

Pulsa «Mensaje de prueba» y mira Telegram. El mensaje debe llegar del mismo bot que has puesto en el panel.

Si el mensaje no llega, comprueba que has abierto el chat del bot con `/start` y que has escrito bien el «ID del chat» y el token. Después de cada cambio, pulsa «Guardar» y envía de nuevo el mensaje de prueba.

## Mensajes de servidor caído

Si «Servidor caído» está activado, el bot te avisa cuando el panel no puede conectarse a uno de los servidores. Que el panel pierda un servidor no significa que los túneles estén caídos, porque los túneles funcionan también sin el panel.

Un servidor se considera recuperado cuando responde cinco minutos seguidos. El mensaje dice desde qué hora hasta qué hora de Irán duró el corte, cuántas veces se perdió la conexión y si los túneles siguieron funcionando. Si la conexión va y viene durante más de media hora, recibes un único mensaje que dice que es inestable.

## Siguiente paso

Para proteger mejor la cuenta del panel, [activa el inicio de sesión en dos pasos](../account/#activar-el-inicio-de-sesión-en-dos-pasos).
