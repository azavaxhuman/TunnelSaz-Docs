---
title: Rathole
description: Rathole sirve cuando el servidor de destino puede conectarse al puerto de control del servidor de origen.
---

Rathole sirve cuando el servidor de destino puede conectarse al puerto de control del servidor de origen. El servicio puede llevar tráfico TCP o UDP.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

Empieza con el método `tcp` para una prueba sencilla. Si quieres cifrado para este túnel, puedes elegir `noise`. Los métodos `tls`, `ws` y `wss` solo están disponibles para `amd64`.

## Elegir el método de transporte

| Método | ¿En qué se diferencia? |
| --- | --- |
| `tcp` | Es una conexión TCP sencilla entre los dos servidores. Este método no cifra el tráfico por sí mismo. |
| `noise` | Cifra el tráfico entre los dos servidores con Noise. Está disponible en `amd64` y `arm64`. |
| `tls` | La comunicación entre los dos servidores usa TLS. |
| `ws` y `wss` | Los dos usan WebSocket. `wss` va sobre TLS. |

Si cambias el método de transporte para la prueba, vuelve a revisar el puerto de control en el servidor de origen. Después envía la misma petición anterior al puerto de entrada para que el resultado sea comparable.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Inverso».
3. En «Motor del túnel», elige `Rathole`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si el túnel no arranca, comprueba primero desde el servidor de destino el acceso al puerto de control del servidor de origen. Si uno de los métodos está desactivado, mira la arquitectura de los dos servidores.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
