---
title: Shift Tunnel y Shift Tunnel Reverse
description: El motor propio de TunnelSaz, que hace que la conexión entre dos servidores parezca una visita a un sitio HTTPS.
---

TunnelSaz creó Shift Tunnel para las rutas difíciles. Desde fuera, la conexión entre los dos servidores parece un navegador real que visita un sitio HTTPS. Si alguien abre la dirección y el puerto de control en un navegador, solo ve una web normal. Tu tráfico, tanto TCP como UDP, pasa por esa única conexión.

Con Shift Tunnel inicia la conexión el servidor de origen, y con Shift Tunnel Reverse, el de destino. En los dos casos, el usuario se conecta al servidor de origen.

Este motor está en los planes Pro y Plus.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

El transporte de este motor es `https`, y el panel crea el certificado y la contraseña de cada túnel. El servidor que inicia la conexión necesita la dirección del otro lado como IP, no como dominio. En el paso «Conectar», deja vacío el puerto de control para que el panel tome el `443`, el que mejor encaja con la apariencia de una web. Si el `443` no está libre, el panel elige otro.

## ¿Qué te ofrece?

- **Las dos direcciones:** se conecta el servidor de origen o el de destino, el que funcione en tu ruta. Si funcionan los dos, prueba primero «Directo». En nuestras pruebas, la descarga fue más lenta con el túnel inverso.
- **TCP y UDP juntos:** varios puertos comparten una conexión.
- **Inicio rápido:** la conexión entre los servidores está lista de antemano, por eso las conexiones nuevas se abren rápido.
- **Recuperación automática:** si la ruta se corta o se congela, el túnel se reconecta solo.
- **Cerrado para extraños:** solo se conecta a las direcciones de destino que definiste en el servicio.

:::note[¿Qué no oculta?]
El certificado de esta web lo crea el panel y no lo ha firmado una entidad de confianza. Quien se conecte al puerto y mire el certificado lo verá, y el navegador muestra un aviso. Ningún motor garantiza superar el filtrado.
:::

## Para la mejor velocidad

Todo el tráfico va por una sola conexión, así que importan los ajustes TCP de los dos servidores. En [Optimización del servidor](../../optimize/), activa BBR y los búferes de red en **ambos servidores**. Deja «Conexiones simultáneas» del paso «Avanzado» en 1 y súbelo solo si la ruta tiene mucha pérdida.

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. Elige el tipo de túnel según la dirección de la conexión de tu red.
3. En «Motor del túnel», elige Shift Tunnel para «Directo» y Shift Tunnel Reverse para «Inverso».
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si en el modo inverso no conecta, comprueba primero el acceso del servidor de destino al puerto de control del servidor de origen. Después lee el registro de los dos servidores.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
