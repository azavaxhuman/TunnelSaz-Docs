---
title: PingTunnel
description: PingTunnel lleva el tráfico de un puerto TCP o UDP entre servidores a través de ICMP.
---

PingTunnel lleva el tráfico de un puerto TCP o UDP entre servidores a través de ICMP. Si tu servicio tiene varios puertos, debes elegir otro motor.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

En «Transporte», elige `icmp`. Antes de crear, asegúrate de que la comunicación ICMP entre los dos servidores funciona.

## Protocolo del servicio

Para ese mismo puerto, elige `TCP` o `UDP`. Si el programa necesita los dos protocolos o varios puertos a la vez para funcionar, busca otra opción en [Tipos de túnel y elección del motor](../../engines/).

Para probar UDP, elige un programa que dé una respuesta clara a la petición de prueba. La respuesta normal de ping solo es una parte de la comprobación de la comunicación.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `PingTunnel`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si tienes respuesta de ping pero el servicio no responde, revisa por separado el estado del túnel y la respuesta del programa de destino. La respuesta de ping por sí sola no confirma que el tráfico del servicio pase.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
