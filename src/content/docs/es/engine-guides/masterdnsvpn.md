---
title: MasterDnsVPN
description: MasterDnsVPN pasa un puerto TCP entre dos servidores a través de DNS.
---

MasterDnsVPN pasa un puerto TCP entre dos servidores a través de DNS. Su método de transporte es `dns`.

MasterDnsVPN está en los planes Pro y Plus.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

Antes de crear, prepara el dominio del túnel y el resolver. Las peticiones DNS de ese dominio deben llegar al servidor de destino y el puerto `53/udp` de ese servidor debe estar disponible para esto.

## Dominio y resolver

En DNS, delega el subdominio del túnel en el nombre del servidor que responde a DNS en el servidor de destino. La dirección registrada para ese nombre debe llegar al servidor de destino. Después comprueba que el resolver envía la consulta del dominio por esa misma ruta.

Reserva el puerto `53/udp` para un túnel DNS. Si otro servicio DNS lo ocupa, primero resuelve el conflicto. En el lado del servicio, define también un solo puerto TCP.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `MasterDnsVPN`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si el túnel no arranca, comprueba que el resolver responde al dominio del túnel y que otro servicio no interfiere con él en el puerto DNS del servidor de destino.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
