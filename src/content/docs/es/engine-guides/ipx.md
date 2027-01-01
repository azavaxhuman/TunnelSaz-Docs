---
title: IPX
description: En el formulario, IPX aparece con el nombre «IPX (raw IP)».
---

En el formulario, IPX aparece con el nombre «IPX (raw IP)». Sus métodos dependen de los protocolos que la red entre los dos servidores permite pasar.

## Antes de crear

Ten dos servidores conectados al panel. Ten acceso desde el servidor de destino a la dirección y el puerto de destino del servicio.

En el formulario puedes ver los métodos `icmp`, `ipip`, `gre`, `udp` y `tcp`. Elige una opción compatible con las direcciones de los dos servidores y con tu red. Para este motor, la dirección de destino debe ser la dirección local del propio servidor de destino.

## Red y dirección de la aplicación

Si quieres el método `udp`, hace falta acceso UDP entre los dos servidores. El método `icmp` no necesita el puerto TCP ni UDP para la comunicación entre los dos servidores. Un firewall que comprueba el establecimiento de una sesión TCP puede que no acepte el tráfico del método `tcp` de este motor.

El método `ipip` usa un protocolo que algunas redes bloquean, a veces solo en una dirección. Por ejemplo, los paquetes del servidor de origen llegan al servidor de destino, pero las respuestas se pierden en el camino de vuelta. Entonces el panel muestra el túnel como «Desconectado». Ningún ajuste del servidor lo arregla, así que prueba `tcp`, `icmp` o `udp`.

Escribe la dirección de destino según las limitaciones del formulario. Primero conéctate desde el propio servidor de destino a la aplicación local para no confundir un problema de la aplicación con un problema de comunicación entre los dos servidores.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Nombres de los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Cambiar la dirección IP de los paquetes

IPX puede poner otra IPv4 pública en los paquetes que envía en lugar de la dirección real del servidor, por ejemplo una que el firewall deja pasar. Para ello, elige «Personalizada» en la lista «Dirección del servidor de origen» o «Dirección del servidor de destino» y escribe la dirección. Puedes hacerlo en un solo lado o en los dos. Si se queda en «Automático», el túnel funciona con las direcciones reales de los servidores.

Solo funciona si el centro de datos del servidor deja salir esos paquetes. Antes de crear el túnel, abre «Prueba de IP de paquetes» en la página de ese servidor, indica el servidor receptor y las direcciones, y pulsa «Ejecutar prueba». Usa en el túnel solo una dirección con el resultado «Funciona con esta IP». Si pruebas varias direcciones a la vez, mira el número junto a cada una y usa solo una cuyos paquetes hayan llegado.

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige «IPX (raw IP)».
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Después conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta de la aplicación de destino.

Si el firewall rechaza el paso del tráfico o el panel marca un error en la dirección de destino, revisa de nuevo el método de transporte y la dirección registrada para cada servidor.

## Siguiente paso

Para comparar este túnel con otros túneles, mira [Medir la velocidad y la estabilidad](../../performance/).
