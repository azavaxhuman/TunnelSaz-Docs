---
title: Slipstream
description: Slipstream pasa un puerto TCP entre dos servidores a través de DNS.
---

Slipstream pasa un puerto TCP entre dos servidores a través de DNS. El propio programa que va detrás del túnel debe tener autenticación, porque Slipstream no verifica la identidad de quien conecta.

Slipstream está en los planes Pro y Plus.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

Antes de crear, prepara el dominio del túnel y el resolver. Asegúrate de que las peticiones DNS llegan al servidor de destino y de que el puerto `53/udp` está disponible para este motor.

## Antes de probar con tráfico real

Slipstream también usa `53/udp` en el servidor de destino. Si has puesto en marcha DNSTT o MasterDnsVPN en ese mismo servidor, mira antes de crear qué servicio tiene ese puerto.

Usa para la prueba un programa que compruebe por sí mismo el inicio de sesión del usuario. Después de que el túnel arranque, prueba desde el lado del usuario la recepción de la respuesta y la autenticación del programa.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `Slipstream`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si no obtienes resultado, revisa primero la ruta DNS y después el acceso del propio servidor de destino al puerto del programa.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
