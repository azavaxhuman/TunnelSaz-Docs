---
title: WaterWall
description: WaterWall cifra el tráfico entre dos servidores sobre una conexión TCP.
---

WaterWall cifra el tráfico entre dos servidores sobre una conexión TCP. El tráfico UDP del servicio también puede pasar por ese mismo puerto de control TCP.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

En «Transporte», elige `tcp`. Comprueba desde el servidor de origen que el puerto de control TCP del servidor de destino está accesible.

## Puerto de control y puerto del servicio

Si tienes un servicio UDP, revisa ese mismo puerto de control TCP para la comunicación entre los servidores. En el lado del usuario y del programa de destino, mide el acceso UDP a los puertos del servicio.

WaterWall cifra el tráfico entre los dos servidores. Si los usuarios se conectan al programa con HTTPS, configura HTTPS también en el propio programa o en su reverse proxy.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `WaterWall`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si el servicio UDP no funciona pero el túnel está establecido, revisa por separado el acceso del servidor de destino al puerto UDP del programa.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
