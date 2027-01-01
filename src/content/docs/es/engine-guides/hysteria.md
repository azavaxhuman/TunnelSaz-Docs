---
title: Hysteria 2
description: Hysteria 2 usa QUIC sobre UDP para la comunicación entre los dos servidores.
---

Hysteria 2 usa QUIC sobre UDP para la comunicación entre los dos servidores. El puerto de control está en el servidor de destino, incluso cuando el protocolo del servicio es TCP.

## Antes de crear

Ten dos servidores conectados al panel. Ten acceso desde el servidor de destino a la dirección y el puerto de destino del servicio.

Para la primera prueba elige `quic`. Si en el formulario también ves `salamander`, este método sigue necesitando acceso UDP al puerto de control.

## Si se corta y se vuelve a conectar

Primero haz una conexión de prueba con los ajustes por defecto. Si en las «Ajustes avanzados» pones un valor manual para la velocidad de envío y recepción, cambia uno cada vez y repite la misma prueba. Un número mayor no aumenta la capacidad de la red.

Si la conexión no se establece en absoluto, primero revisa el puerto de control UDP desde el servidor de origen. Si el túnel está activo pero el servicio no responde, conéctate desde el servidor de destino a la propia aplicación.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Nombres de los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `Hysteria 2`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Después conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta de la aplicación de destino.

Si el servicio no arranca, revisa desde el servidor de origen el acceso UDP al puerto de control. Que el puerto TCP esté abierto por sí solo no permite concluir que UDP también pase por ese mismo número de puerto.

## Siguiente paso

Para comparar este túnel con otros túneles, mira [Medir la velocidad y la estabilidad](../../performance/).
