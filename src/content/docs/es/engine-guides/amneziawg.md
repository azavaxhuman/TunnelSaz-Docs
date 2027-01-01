---
title: AmneziaWG
description: AmneziaWG crea un enlace cifrado como WireGuard, con paquetes más difíciles de reconocer.
---

AmneziaWG crea un enlace cifrado entre dos servidores. El cifrado es el mismo que el de WireGuard, pero la forma y el tamaño de sus paquetes cambian en cada túnel, así que a los filtros les cuesta más reconocerlo. Sobre este enlace puedes tener un servicio TCP o UDP, y el puerto de control del enlace es UDP.

Este motor está en los planes Pro y Plus.

## Antes de crear

Ten dos servidores conectados al panel. Tu programa debe ejecutarse en el propio servidor de destino, así que la dirección de destino del servicio es `127.0.0.1`. Las peticiones llegan por el enlace, así que el programa debe escuchar en todas las direcciones (`0.0.0.0`). Un programa que solo escucha en `127.0.0.1` no responde.

En «Transporte», elige `udp`. El puerto de control UDP del servidor de destino debe ser accesible desde el servidor de origen. AmneziaWG no necesita ningún módulo del núcleo, pero `/dev/net/tun` debe existir en los dos servidores. Algunos servidores virtuales baratos (OpenVZ y LXC) no lo tienen.

## ¿AmneziaWG o WireGuard?

WireGuard funciona dentro del núcleo y es más ligero. AmneziaWG funciona fuera del núcleo y consume más CPU, pero sus paquetes son más difíciles de reconocer. Si WireGuard está abierto en tu ruta, elígelo. Si no conecta o se corta al cabo de un tiempo, prueba AmneziaWG. Ninguno está garantizado, y el [Buscador de túneles](../../tunnel-finder/) muestra cuál funciona entre tus dos servidores.

El panel configura el enlace para este túnel y crea las claves. No hace falta instalar AmneziaWG en el dispositivo del usuario.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `AmneziaWG`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si el túnel da error, comprueba que el firewall no bloquea el puerto de control UDP y que `/dev/net/tun` existe en los dos servidores.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
