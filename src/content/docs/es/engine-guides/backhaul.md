---
title: Backhaul
description: En Backhaul, el servidor de destino se conecta al servidor de origen y el método de transporte determina qué protocolo pasa por el servicio.
---

En Backhaul, el servidor de destino se conecta al servidor de origen y la elección del método de transporte determina qué protocolo pasa por el servicio.

## Antes de crear

Ten dos servidores conectados al panel. Ten acceso desde el servidor de destino a la dirección y el puerto de destino del servicio.

Para un servicio que tiene TCP y UDP a la vez, elige `tcp`. Para un servicio solo UDP, también puedes probar `udp`. `wss` y `wssmux` están disponibles para el servicio TCP.

## Método de transporte y protocolo del servicio

| Método | Protocolo del servicio | Explicación |
| --- | --- | --- |
| `tcp` | `TCP` o la combinación de `TCP` y `UDP` | Si la aplicación necesita ambos protocolos, elige este método. |
| `udp` | Solo `UDP` | Para la comunicación entre los dos servidores, revisa el acceso al puerto de control con `TCP` y `UDP`. |
| `tcpmux`, `ws`, `wsmux`, `wss` y `wssmux` | `TCP` | Los métodos `mux` llevan varias conexiones por una conexión común. |

`wss` y `wssmux` cifran el tráfico, pero no verifican la identidad del servidor de origen. Si el túnel arranca pero solo la parte UDP del servicio no responde, revisa por separado el método de transporte y el puerto de destino de la aplicación.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Nombres de los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Inverso».
3. En «Motor del túnel», elige `Backhaul`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Después conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta de la aplicación de destino.

Si uno de los métodos no se puede elegir, revisa el «Protocolo» del servicio. En el método `udp`, prueba desde el servidor de destino el acceso UDP al puerto de control.

## Siguiente paso

Para comparar este túnel con otros túneles, mira [Medir la velocidad y la estabilidad](../../performance/).
