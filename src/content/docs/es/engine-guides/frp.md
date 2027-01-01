---
title: Frp
description: En Frp, el servidor de destino inicia la conexión de control hacia el servidor de origen.
---

En Frp, el servidor de destino inicia la conexión de control hacia el servidor de origen. Los usuarios entran por el mismo puerto de entrada del servicio en el servidor de origen.

## Antes de crear

Ten dos servidores conectados al panel. Ten acceso desde el servidor de destino a la dirección y el puerto de destino del servicio.

Para la primera prueba puedes elegir `tls`. Para `quic` y `kcp`, el firewall del servidor de origen también debe permitir la entrada UDP al puerto de control.

## Diferencia entre los métodos de transporte

| Método | Comunicación entre los dos servidores |
| --- | --- |
| `tls` | El servidor de destino se conecta con TLS al puerto de control del servidor de origen. |
| `ws` | Esa misma conexión de control se establece por WebSocket sobre TLS. |
| `quic` y `kcp` | También usan UDP. Para el puerto de control en el servidor de origen, revisa el acceso `TCP` y `UDP`. |

Frp puede llevar la IP del usuario a la aplicación con PROXY protocol. Activa esta opción cuando la aplicación receptora acepta PROXY protocol. Si la aplicación no espera recibirlo, puede que ni siquiera con el túnel activo responda a las solicitudes.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Nombres de los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Inverso».
3. En «Motor del túnel», elige `Frp`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Después conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta de la aplicación de destino.

Si el servicio no responde, revisa por separado el puerto de entrada y el puerto de control. Haz la prueba de acceso al puerto de control desde el servidor de destino.

## Siguiente paso

Para comparar este túnel con otros túneles, mira [Medir la velocidad y la estabilidad](../../performance/).
