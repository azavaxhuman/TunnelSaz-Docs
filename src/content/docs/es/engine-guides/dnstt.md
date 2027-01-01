---
title: DNSTT
description: DNSTT es para servicios TCP de un solo puerto.
---

DNSTT es para servicios TCP de un solo puerto. Establece la comunicación entre los dos servidores por la ruta DNS.

## Antes de crear

Ten dos servidores conectados al panel. Ten acceso desde el servidor de destino a la dirección y el puerto de destino del servicio.

Antes de crear, prepara el dominio del túnel y el resolver. La ruta DNS debe llevar las solicitudes de ese dominio al servidor de destino. Los métodos de transporte son `udp`, `doh` y `dot`. Para empezar, elige uno con el que tu resolver responda.

## Diferencia entre los métodos de transporte DNS

| Método | ¿Cómo llega el servidor de origen al resolver? |
| --- | --- |
| `udp` | Consulta DNS normal por UDP |
| `doh` | DNS sobre HTTPS |
| `dot` | DNS sobre TLS |

Esta elección cambia el camino por el que **el servidor de origen llega al resolver**. El **servidor de destino** debe responder por el dominio del túnel en `53/udp`. Así que, incluso con `doh`, primero revisa la ruta DNS y que el puerto `53/udp` esté libre en el servidor de destino. La aplicación de destino sigue teniendo un puerto TCP.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Nombres de los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `DNSTT`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Después conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta de la aplicación de destino.

Si el túnel no arranca, primero comprueba que las solicitudes DNS del dominio del túnel llegan al servidor de destino. Crea el servicio con un puerto TCP.

## Siguiente paso

Para comparar este túnel con otros túneles, mira [Medir la velocidad y la estabilidad](../../performance/).
