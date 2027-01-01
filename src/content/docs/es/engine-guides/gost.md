---
title: GOST y GOST Reverse
description: Con GOST, la conexión empieza en el servidor de origen.
---

Con GOST, la conexión empieza en el servidor de origen. Con GOST Reverse, el servidor de destino inicia la conexión y el puerto de control está en el servidor de origen.

## Antes de crear

Ten dos servidores conectados al panel. Ten acceso desde el servidor de destino a la dirección y el puerto de destino del servicio.

Para una conexión sencilla puedes probar `tls`. Para `quic`, `h3` y `kcp`, el puerto de control es UDP. Si eliges `icmp`, crea solo un túnel GOST con este método para cada servidor que acepta la conexión.

## Diferencia entre los métodos de transporte

| Método | ¿Qué diferencia tiene? |
| --- | --- |
| `tls` y `mtls` | Los dos van sobre TLS. `mtls` lleva varias conexiones por una comunicación común. |
| `wss` y `mwss` | Usan WebSocket sobre TLS. `mwss` es el modo de varias conexiones. |
| `grpc` y `h2` | Los dos usan HTTP/2 sobre TLS. |
| `phts` | Envía varias solicitudes HTTP cortas sobre TLS. |
| `quic`, `h3` y `kcp` | El puerto de control debe estar accesible con UDP. |
| `icmp` | Usa paquetes ICMP. |

Para comparar GOST y GOST Reverse, deja el método de transporte igual para medir el efecto de la dirección de la conexión. Si el túnel está activo pero el servicio no responde, primero prueba la dirección y el puerto de destino desde el servidor de destino.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Nombres de los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. Elige el tipo de túnel según la dirección de conexión de tu red.
3. En «Motor del túnel», elige GOST para «Directo» y GOST Reverse para «Inverso».
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Después conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta de la aplicación de destino.

Si los dos servidores están conectados al panel pero el túnel no arranca, mira en la revisión del formulario qué servidor se conecta al puerto de control. Prueba después desde ese mismo servidor y con el protocolo del método elegido.

## Siguiente paso

Para comparar este túnel con otros túneles, mira [Medir la velocidad y la estabilidad](../../performance/).
