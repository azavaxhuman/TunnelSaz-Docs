---
title: WireGuard
description: WireGuard crea un enlace cifrado entre dos servidores.
---

WireGuard crea un enlace cifrado entre dos servidores. Sobre este enlace puedes tener un servicio TCP o UDP, y el puerto de control del enlace es UDP.

## Antes de crear

Ten dos servidores conectados al panel. Tu programa debe ejecutarse en el propio servidor de destino, así que la dirección de destino del servicio es `127.0.0.1`. Las peticiones llegan por el enlace, así que el programa debe escuchar en todas las direcciones (`0.0.0.0`). Un programa que solo escucha en `127.0.0.1` no responde.

En «Transporte», elige `udp`. Asegúrate de que WireGuard está disponible en el núcleo de los dos servidores y de que el puerto de control UDP del servidor de destino es accesible desde el servidor de origen.

## El enlace entre los dos servidores

El panel configura el enlace WireGuard para este mismo túnel. El usuario se conecta al servidor de origen con el mismo puerto de entrada del servicio. No hace falta instalar WireGuard en el dispositivo del usuario para usar este servicio.

Si hay un error al establecer el enlace, revisa en el registro de los dos servidores que WireGuard esté disponible en el núcleo. Si el enlace funciona pero el programa no responde, revisa el acceso del servidor de destino a la dirección y al puerto de destino.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `WireGuard`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si el túnel da error, comprueba que el núcleo de los dos servidores admite WireGuard y que el firewall no bloquea el puerto de control UDP.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
