---
title: Preguntas frecuentes y glosario
description: Respuestas breves a las preguntas habituales sobre el nodo, la velocidad, la ruta de respaldo y las copias de seguridad, y el significado de los términos de esta guía.
---

Esta página da respuestas breves a las preguntas habituales y cada respuesta enlaza a una página que explica el tema completo. Al final de la página está el glosario de la guía.

## ¿Por qué el servidor está «Conectados» pero el servicio no responde?

«Conectados» solo significa que el panel tiene comunicación con el nodo de ese servidor. Primero envía una petición a la dirección objetivo y el puerto objetivo en el servidor de destino. Después revisa el puerto de entrada, el protocolo del servicio, el estado del túnel y la conexión entre los dos servidores con [Resolver errores de conexión](../troubleshooting/).

## Si el panel se cae, ¿también se cae el túnel?

Los túneles del plan gratuito no. El tráfico no pasa por el panel y los nodos ejecutan los túneles incluso sin el panel. Cuando el panel vuelve, también vuelven la gestión y el estado de los túneles. Los túneles de pago son distintos: si el panel no llega al servicio de licencias durante 4 días, o un servidor se reinicia mientras el panel está apagado, los túneles de pago siguen detenidos hasta que vuelva la conexión. Consulta [Verificación en línea](../license/#verificación-en-línea).

## ¿Qué motor es más rápido?

Depende de la red entre los dos servidores, de la configuración del motor y del tipo de tráfico. Mide la latencia y la velocidad por separado en esa misma ruta real y repite la prueba a distintas horas. El método está en [Medir velocidad y estabilidad](../performance/).

## ¿Cómo funciona la ruta de respaldo automática?

Cuando un servicio tiene varios túneles, el nodo del servidor de origen comprueba cada pocos segundos el estado de los túneles. Si el túnel que lleva el tráfico se cae, el nodo pasa el tráfico al siguiente túnel operativo. Con la configuración predeterminada, una caída se detecta unos 15 segundos después y los usuarios se reconectan una vez. Esto lo hace el propio nodo, así que continúa aunque el panel esté apagado. Esta función está en Pro y Plus. Los detalles están en [Ruta de respaldo automática](../failover/).

## ¿En qué se diferencia la ruta de respaldo del balanceo de carga?

En la ruta de respaldo, un túnel lleva todo el tráfico y los demás están activados y esperando. En el balanceo de carga, todos los túneles operativos trabajan juntos y cada conexión nueva va a uno de ellos. Ninguno de los dos cambia el túnel con el paso del tiempo, por ejemplo cada pocos minutos. Los detalles están en [Balanceo de carga entre túneles](../load-balancing/).

## ¿Qué debo guardar para llevar el panel a otro servidor?

Una copia de seguridad comprobada del panel, con su configuración y su CA. Si la copia tiene contraseña, asegúrate antes de empezar de que puedes abrirla. Los pasos están en [Restaurar](../maintenance/#restauración).

## ¿Dónde encuentro la IP de mi servidor?

La empresa a la que compraste el servidor ha escrito la IP en el correo de compra y en el panel de tu cuenta. En el propio servidor, ejecuta también `hostname -I`. Normalmente el primer número que muestra es la IP. Donde veas `IP_IR` o `IP_KHAREJ` en la guía, pon en su lugar la IP de tu servidor de Irán o de tu servidor extranjero.

## Glosario

| Término | Significado en esta guía |
| --- | --- |
| Panel | La aplicación web de TunnelSaz desde la que gestionas todo |
| Servidor | Cualquier máquina Linux que añades al panel |
| Nodo | El programa de TunnelSaz en cada servidor que ejecuta los túneles |
| Servidor de origen | El servidor cuyo puerto de entrada usan los usuarios para conectarse |
| Servidor de destino | El servidor desde el que el tráfico del túnel llega a la dirección objetivo |
| Túnel | El camino por el que el tráfico va del servidor de origen al servidor de destino |
| Servicio | Un nombre, unos puertos y uno o varios túneles que creas con «Crear túnel» |
| Motor | El programa que crea el túnel, como Rathole o GOST |
| Método de transporte | La forma del tráfico entre los dos servidores, como `tcp` o `wss` |
| Puerto de control | El puerto que el motor usa para conectar los dos servidores entre sí |
| Comprobación de estado | Una prueba que el nodo del servidor de origen hace cada pocos segundos para ver si el túnel está operativo, como tomar el pulso |
| Ruta de respaldo automática | Un túnel lleva el tráfico y, si se cae, el siguiente túnel operativo ocupa su lugar (failover) |
| Balanceo de carga | Todos los túneles operativos trabajan juntos y las conexiones nuevas se reparten entre ellos (load balancing) |
| Cambio | La acción misma de cambiar el túnel que lleva el tráfico del servicio, sea manual o automática |
| Ruta completa | El camino del usuario hasta el final, que se mide con una «Configuración de prueba», no solo el túnel |
| Verificación en línea | La comprobación de 4 días de la licencia de pago que el panel obtiene del servicio de licencias |
| IP | El número de cada servidor en internet, como el número de una casa. IPv4 son cuatro números separados por puntos. IPv6 es más largo y se escribe con `:` |
| `IP_IR` y `IP_KHAREJ` | Un hueco para la IP de tu servidor de Irán y de tu servidor extranjero. Nunca pongas estas palabras mismas en un comando |
| Puerto | El número de una puerta en el servidor. Cada programa espera detrás de una de esas puertas, por ejemplo un sitio web detrás de `443` |
| `127.0.0.1` | Significa «este mismo servidor». Cuando la dirección objetivo es `127.0.0.1`, el servidor de destino da los datos a un programa en él mismo |
| `root` | El usuario administrador total del servidor, que tiene permiso para instalar cualquier programa |
| Terminal y `ssh` | Una ventana para escribir comandos. `ssh root@IP_IR` conecta esa misma ventana al servidor de Irán |
| Cortafuegos | El guardián del servidor que solo permite conexiones a los puertos abiertos |
| Registro | El cuaderno donde un programa escribe cada acción y cada error |
| Reinicio del sistema y del programa | Reiniciar el sistema significa apagar y volver a encender el propio servidor. Reiniciar un programa significa cerrarlo y abrirlo de nuevo |
| Hash y firma | El hash es la huella digital de un archivo. La firma significa que TunnelSaz ha confirmado que esa huella pertenece a su propio archivo |
| Certificado HTTPS | El carné de identidad del panel, con el que el navegador se asegura de que habla con el propio panel |

## Siguiente paso

Si aún no has empezado, lee [¿Qué es TunnelSaz?](../what-is-tunnelsaz/).
