---
title: Privacidad
description: Qué datos envían el panel, los servidores y el bot de TunnelSaz, adónde van y qué se guarda.
---

El panel y los servidores de TunnelSaz se ejecutan en tus propios servidores. Esta página explica qué datos salen de ellos y qué guarda el bot de licencia.

## Lo que se queda en tus servidores

Estos datos no salen de tus servidores:

- La lista de servidores, direcciones, servicios, túneles y reenvíos
- El tráfico de los usuarios y las estadísticas de tráfico
- Las configuraciones y los enlaces de suscripción
- Los registros, las copias de seguridad, las cuentas de administrador y las contraseñas

El servicio de licencia no recibe la lista de tus servidores. Añadir y eliminar un servidor tampoco tiene ningún contacto con él. Pero si el panel llega al servicio a través de uno de sus servidores, la IP de ese servidor se ve y se registra como IP de la solicitud. Cada solicitud también tiene un número aleatorio para cada servidor de pago, así que de ahí se deduce el número aproximado de estos servidores.

## Qué envía el panel al servicio de licencia

Cada pocos minutos, el panel se conecta al servicio de licencia para obtener la licencia y renovar la [verificación en línea](../license/#verificación-en-línea): directamente, a través de un dominio que solo reenvía la solicitud, o a través de uno de sus servidores. Cada solicitud está firmada con la clave del propio panel y lleva estos datos:

- El identificador de instalación del panel, es decir, el mismo código de activación
- La IP del panel. El servicio también ve la IP desde la que llegó la solicitud.
- El hash del identificador de máquina del servidor del panel. El identificador en sí no se envía.
- La versión del panel
- El identificador de la licencia y la verificación en línea que el panel tiene ahora
- La hora de la solicitud y varios números aleatorios de un solo uso para el panel y sus servidores
- Un informe corto y cifrado sobre el estado de la instalación, por ejemplo si los archivos del panel coinciden con la versión publicada o no

La respuesta del servicio de licencia está firmada y también incluye el número de la última versión del panel. Con ella, el panel solo muestra el mensaje de actualización y no descarga ni instala nada por sí mismo.

Para cada panel, el servicio de licencia guarda los lugares desde los que se ha visto, es decir, la IP del panel, la IP de la solicitud y el hash de la máquina, cada uno con la primera y la última hora en que se vio. Esto sirve para la regla de [un panel en cada momento](../license/#un-panel-en-cada-momento) y para encontrar copias de licencias. Un lugar que no se ve en 90 días se borra, pero el hash de la máquina del panel que tiene licencia permanece.

## Qué guarda el bot

El bot [@Tunnelsazbot](https://t.me/Tunnelsazbot) guarda estos datos para emitir y dar soporte a las licencias:

- El identificador, el nombre de usuario y el idioma de tu cuenta de Telegram
- El identificador de instalación y la IP de los paneles que has registrado
- Los pedidos, los pagos, el hash de las transacciones, los recibos que envías y las transacciones del monedero
- Los mensajes, las fotos y los archivos que envías a «Soporte»
- Los días en que miraste los precios o empezaste una compra. Solo se guardan el nombre del paso y su hora, nunca el texto de tus mensajes, y se borran a los 90 días
- Notas breves que el soporte escribe para dar seguimiento a tu caso

Con estos datos el bot también calcula cifras diarias de ventas, como el número de compras de cada día. Son solo números, no contienen el nombre ni el ID de nadie y no se borran.

Los pagos con criptomonedas se registran en la red pública de esa misma criptomoneda y cualquiera puede verlos.

## Otras conexiones

- **Aviso de Telegram:** los avisos se envían con tu propio bot y al ID del chat que tú indicaste, no con nuestro bot. El panel se conecta a `api.telegram.org` directamente o a través de uno de sus servidores.
- **País del servidor:** cada servidor, para mostrar su ubicación en el mapa, pregunta su propio país al servicio trace de Cloudflare.
- **Prueba de configuración y medición de la ruta:** por defecto, estas pruebas usan como descarga de prueba direcciones públicas de Cloudflare y Google. En la configuración de la prueba se puede dar otra dirección.
- **Certificado de Let's Encrypt:** solo si lo eliges tú mismo.
- **Instalación y actualización:** la instalación en línea toma los archivos de la publicación oficial de TunnelSaz. En la instalación del servidor con el «Comando del panel» o con el método sin conexión, el servidor toma el archivo del propio panel o de su propia carpeta.
- **Paquete de soporte:** el archivo que creas en la página «Registros» solo nos llega si lo envías tú. En este archivo, en lugar de las direcciones de los servidores aparecen sus nombres, a menos que actives la opción de incluir direcciones.

## Preguntas

Para cualquier pregunta sobre tus datos, pulsa «Soporte» en el bot.

Este texto puede cambiar en cualquier momento. Seguir usando TunnelSaz significa que aceptas la nueva versión.
