---
title: Puerta de enlace SOCKS5
description: Abre el puerto de un servicio o de un reenvío solo a quien tiene el nombre de usuario y la contraseña de SOCKS5.
---

La puerta de enlace SOCKS5 es como un guardia en la entrada del puerto. El puerto tiene el mismo destino de siempre, pero solo deja pasar a quien entra con el nombre de usuario y la contraseña correctos. Esta página explica cuándo se usa la puerta de enlace y cómo activarla. Esta opción está en los planes Pro y Plus ([Planes](../plans/)).

SOCKS5 es un protocolo antiguo y sencillo de proxy que muchos programas, entre ellos Xray, conocen. La puerta de enlace de TunnelSaz solo usa su parte de inicio de sesión:

- La dirección que el programa pide en la solicitud SOCKS5 no se lee. Después de un inicio de sesión correcto, la conexión siempre va a la misma dirección de destino y al puerto de destino de ese puerto. Así que este puerto no sirve como un proxy normal para abrir sitios web.
- Una conexión cuyo inicio de sesión se rechaza nunca llega al túnel ni a la dirección de destino. Desde una IP, después de 5 intentos de inicio de sesión fallidos en 10 minutos, no se acepta ninguna conexión durante 15 minutos.
- Solo pasan las conexiones TCP. UDP no funciona a través de SOCKS5.

:::caution[SOCKS5 no cifra nada]
El nombre de usuario, la contraseña y el tráfico se envían en SOCKS5 sin cifrado. Cualquiera que vea la ruta de la conexión puede leerlos, y este protocolo se identifica con facilidad. La puerta de enlace sirve para que los extraños no pasen por tu puerto, no para ocultar el tráfico.
:::

## Activar la puerta de enlace

La puerta de enlace es independiente en cada fila de puerto, tanto en los puertos de un servicio como en el [Reenvío de puertos](../port-forward/).

1. En el formulario «Crear túnel» o «Editar servicio y puertos», o en el formulario de reenvío de puertos, activa el interruptor «Inicio de sesión solo con SOCKS(5)» debajo de la fila del puerto.
1. Escribe «Nombre de usuario de SOCKS(5)» y «Contraseña de SOCKS(5)», o pulsa «Generar nueva contraseña».
1. Si solo deben conectarse unas IP concretas, escríbelas en «Solo estas direcciones (opcional)», una IP o una red por línea, hasta 32 entradas. Si se queda vacío, se conecta cualquiera que tenga la contraseña.
1. Guarda.

Al activar la puerta de enlace, si no has elegido tú la dirección de escucha del puerto, el panel la pone en `127.0.0.1`. Es decir, el puerto solo es accesible desde dentro del propio servidor de origen. Si el puerto debe ser accesible también desde fuera del servidor, cambia la dirección de escucha. En ese caso el panel dice «Este puerto también es accesible desde fuera del servidor...» y el nombre de usuario y la contraseña pasan a ser obligatorios.

Un puerto que tiene puerta de enlace recibe en el panel la etiqueta «SOCKS(5)». El botón «Conexión SOCKS(5)» que hay junto a él ofrece «Copiar enlace SOCKS(5)» y «Copiar ejemplo de Xray».

La puerta de enlace funciona con todos los motores. La única excepción es Kernel Forward sobre IPv6.

## ¿Cuándo se usa?

La ventana «Conexión SOCKS(5)» explica tres casos:

- **Xray en este mismo servidor:** Xray funciona en el servidor de Irán y tiene un outbound hacia el servidor de destino, por ejemplo VLESS hacia un inbound en 3x-ui. Haz pasar el tráfico de ese mismo outbound por este SOCKS5. El puerto se queda en `127.0.0.1` y no se ve desde fuera. Un outbound socks sencillo que abra sitios web directamente no sirve, porque el inbound que está detrás del túnel no entiende SOCKS5.
- **Un programa de usuario desde fuera:** el puerto está abierto en la dirección pública. El programa del usuario debe enviar el protocolo de su propio inbound dentro de este mismo SOCKS5, por ejemplo con una cadena de proxies o con `dialerProxy` en el programa.
- **Reenvío a un servidor sin TunnelSaz:** el destino del reenvío sigue siendo el mismo (por ejemplo 3x-ui en otro servidor), pero solo pasa por este puerto quien tiene la contraseña de SOCKS5.

[Prueba de configuración desde dentro del túnel](../configs/#probar-desde-dentro-del-túnel) de momento no funciona en un puerto que tiene puerta de enlace.

## Siguiente paso

Para ver el formulario completo de los puertos de un servicio, mira [Gestión de servicios y túneles](../services/#editar-el-servicio-y-los-puertos).
