---
title: Wstunnel
description: Wstunnel tiene varios métodos de transporte.
---

Wstunnel tiene varios métodos de transporte. La opción más sencilla para empezar es `wss`.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

Para `h2` necesitas una ruta de red directa entre los dos servidores y no debe haber un proxy ni un CDN entre ellos. Si eliges `wts`, el puerto de control UDP del servidor de destino debe ser accesible desde el servidor de origen.

## Comparación de los tres métodos

| Método | ¿Qué ruta necesita? |
| --- | --- |
| `wss` | WebSocket sobre TLS. Si el puerto de control TCP está accesible, prueba este método para empezar. |
| `h2` | HTTP/2 sobre TLS. Entre los dos servidores no debe haber un proxy ni un CDN. |
| `wts` | WebTransport sobre HTTP/3. El puerto de control debe ser accesible por UDP. |

Abrir el panel en el navegador solo muestra el acceso al propio panel. Revisa el puerto de control de Wstunnel desde el servidor de origen.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `Wstunnel`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si con `h2` no conectas, revisa la ruta de red y si hay un proxy o un CDN. Para `wts`, prueba por separado el acceso UDP.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
