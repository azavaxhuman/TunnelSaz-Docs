---
title: Phantun
description: Phantun es para un puerto UDP.
---

Phantun es para un puerto UDP. El método de transporte es `faketcp` y no cifra el tráfico.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

Al crear, pon el protocolo del servicio en UDP y elige `faketcp`. Si el tráfico debe ir cifrado, usa un programa que cifre el tráfico por sí mismo o elige otro motor.

## Requisitos de red

El servidor de destino debe tener una dirección `IPv4` para este método. El puerto de control debe estar libre y ser al menos `1024`. El panel usa la función `TUN` y ajustes del firewall en los servidores para ponerlo en marcha. Si el proveedor ha limitado estos accesos, mira el error del servidor en los detalles del túnel.

Phantun tampoco verifica la identidad de la parte que conecta. Si el programa tiene datos sensibles, revisa el cifrado y la autenticación del propio programa.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `Phantun`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si el panel muestra una advertencia sobre las reglas del firewall del servidor, primero lee esa advertencia. Después comprueba desde el servidor de destino la respuesta del programa UDP.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
