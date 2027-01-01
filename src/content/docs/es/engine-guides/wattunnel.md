---
title: WatTunnel
description: WatTunnel lleva el tráfico a un programa que se ejecuta en el propio servidor de destino.
---

WatTunnel lleva el tráfico a un programa que se ejecuta en el propio servidor de destino. En este motor, la dirección de destino debe ser la dirección local de ese mismo servidor.

WatTunnel está en los planes Pro y Plus.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

Primero asegúrate de que el programa responde con la dirección local desde el propio servidor de destino. Para la primera prueba puedes elegir `tcp`. Las opciones `tls`, `wss`, `grpc`, `udp` e `icmp` también están disponibles según la configuración del servicio.

## ¿Dónde debe ejecutarse el programa?

Conéctate al programa desde el propio servidor de destino con la dirección local. Si el programa solo escucha en otra dirección o está en otro servidor, este motor no sirve para él.

Los métodos `tcp`, `tls`, `wss` y `grpc` necesitan un puerto de control TCP. Para `udp`, revisa el acceso UDP. El método `icmp` usa paquetes ICMP para la comunicación entre los dos servidores.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `WatTunnel`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si el formulario no acepta la dirección de destino, mira si el programa se ejecuta en el propio servidor de destino o en otro servidor.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
