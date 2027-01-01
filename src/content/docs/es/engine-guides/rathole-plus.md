---
title: "Rathole Plus"
description: "Rathole Plus también funciona así: el servidor de destino inicia la conexión hacia el servidor de origen."
---

Rathole Plus también funciona así: el servidor de destino inicia la conexión hacia el servidor de origen. En la lista de motores lo ves con un nombre aparte.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

Para empezar, elige `tcp` o `noise`. Para `tls`, `ws` y `wss`, ambos servidores deben ser `amd64`.

## Diferencia con Rathole

El puerto de control está en el servidor de origen en las dos versiones. Rathole Plus tiene algunos ajustes más. Por ejemplo, puede ajustar el número de conexiones preparadas según la carga del servicio o comprobar si el programa de destino está disponible antes de enviar el tráfico. Estas opciones se ven en «Ajustes avanzados».

Para comparar la velocidad, usa los mismos dos servidores y un método de transporte común. Si ejecutas `ws` o `wss` detrás de un reverse proxy, pon la misma ruta WebSocket en el formulario y en los ajustes del proxy.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Inverso».
3. En «Motor del túnel», elige `Rathole Plus`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si la opción está desactivada, lee el motivo debajo de su nombre. Si no conecta, comprueba desde el servidor de destino el puerto de control del servidor de origen.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
