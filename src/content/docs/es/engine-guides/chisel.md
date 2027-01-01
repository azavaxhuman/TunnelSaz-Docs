---
title: Chisel
description: Chisel usa SSH sobre WebSocket y TLS para establecer el túnel.
---

Chisel usa SSH sobre WebSocket y TLS para establecer el túnel. El panel muestra el método `wss` para este motor.

## Antes de crear

Ten dos servidores conectados al panel. Ten acceso desde el servidor de destino a la dirección y el puerto de destino del servicio.

En «Transporte», elige la opción `wss`. Deja abierto el puerto de control en el servidor de destino para la conexión TCP desde el lado del servidor de origen.

## Certificado y puerto de control

Chisel usa SSH dentro de WebSocket y TLS. Si el error es sobre el certificado, mira el registro de ese mismo túnel y revisa los ajustes de la ruta entre los dos servidores.

El puerto de control `TCP` es para la conexión del servidor de origen. Elige el protocolo del puerto de entrada según la aplicación. Si tienes un servicio UDP, que WebSocket funcione solo indica la comunicación entre los dos servidores. Prueba también la respuesta de la propia aplicación desde el lado del usuario.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Nombres de los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `Chisel`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Después conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta de la aplicación de destino.

Si el túnel no arranca, primero comprueba el acceso al puerto de control TCP. Si el puerto responde, mira el mensaje de error y el registro de los dos servidores.

## Siguiente paso

Para comparar este túnel con otros túneles, mira [Medir la velocidad y la estabilidad](../../performance/).
