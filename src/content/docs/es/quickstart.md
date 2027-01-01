---
title: Crear el primer túnel
description: Crea un servicio con un túnel para una aplicación en el servidor extranjero y comprueba desde el lado del usuario que el tráfico pasa por él.
---

Con esta página creas tu primer servicio con un túnel y compruebas desde el lado del usuario que funciona. Después sabrás qué pide cada paso del formulario «Crear túnel». Este formulario crea un servicio con su primer túnel.

El ejemplo es el ejemplo fijo de la guía: una aplicación en el servidor extranjero (`IP_KHAREJ`) responde en el puerto `8080` y los usuarios deben llegar a ella desde el puerto `18080` del servidor de Irán (`IP_IR`).

## Requisitos previos

- En la página «Servidores», tanto el servidor de Irán como el servidor extranjero deben estar «Conectados». Si aún no lo están, mira [Instalar el panel](../install-panel/) y [Instalar el nodo](../install-node/).
- La licencia del panel debe estar activa. Si no lo está, [coge la licencia gratuita](../license/#obtener-una-licencia-gratuita).
- La aplicación debe ejecutarse en el servidor extranjero y responder en ese mismo servidor en el puerto `8080`.
- El puerto `18080` debe estar libre en el servidor de Irán y los usuarios deben poder conectarse a él.

:::tip[¿Aún no tienes ninguna aplicación en el servidor extranjero?]
Para probar basta con un sitio de prueba sencillo. Entra al servidor extranjero con `ssh` y ejecuta este comando. Mientras la ventana de la terminal esté abierta, el servidor extranjero en el puerto `8080` solo muestra la frase `TunnelSaz test OK`. Este sitio solo está abierto en `127.0.0.1`, así que desde fuera solo se llega a él a través del túnel. Cuando termines, apágalo con `Ctrl+C`.

```sh
mkdir -p /tmp/tunnelsaz-test && cd /tmp/tunnelsaz-test && echo "TunnelSaz test OK" > index.html && python3 -m http.server 8080 --bind 127.0.0.1
```
:::

:::tip[¿Cómo sé si el puerto `18080` está libre?]
Ejecuta este comando en el servidor de Irán. Si no da ninguna salida, el puerto está libre. Si muestra una línea, otro programa está usando este puerto y debes elegir otro número, por ejemplo `18081`.

```sh
ss -ltn | grep ':18080 '
```
:::

## Crear el túnel

1. En la página «Túneles», pulsa «Crear túnel».
1. En el paso «Protocolo», elige `TCP`.
1. En el paso «Servidores», pon el servidor de Irán como «Servidor de origen» y el servidor extranjero como «Servidor de destino». El servidor de origen es el lugar al que se conectan los usuarios.
1. En el paso «Tipo de túnel», elige «Inverso». Los dos servidores se conectan entre sí mediante un puerto aparte para crear el túnel, que se llama «Puerto de control». En un túnel «Directo», el servidor de Irán se conecta al puerto de control del servidor extranjero, y en un túnel «Inverso», el servidor extranjero se conecta al puerto de control del servidor de Irán. Si el cortafuegos del servidor de Irán no permite esta conexión, prueba «Directo». El cortafuegos (firewall) es el guardián del servidor y solo deja pasar las conexiones a los puertos que se le han abierto. La diferencia entre los dos tipos está en [Tipos de túnel y elección del motor](../engines/).
1. En el paso «Motor del túnel», elige el motor `Rathole` en «Motores gratuitos».
1. En el paso «Conectar», elige el método de transporte `tcp`. El método de transporte (transport) significa cómo se empaqueta el tráfico entre dos servidores. Es distinto del «Protocolo» del primer paso: aquel era el protocolo de tu aplicación y este es la forma de conectar los dos servidores entre sí. Después mira el puerto de control. En un túnel inverso, el servidor extranjero debe poder conectarse a este puerto en el servidor de Irán. Este puerto es distinto del «Puerto del nodo» (`28443`): el puerto del nodo lo usa el panel para hablar con el nodo y el puerto de control lo usa el propio túnel.
1. En el paso «Avanzado», no cambies nada. Los valores predeterminados sirven para empezar.
1. En el paso «Puertos», pon el puerto de entrada `18080`. Deja la dirección objetivo en ese mismo `127.0.0.1` predeterminado y pon el puerto objetivo `8080`. `127.0.0.1` significa «este mismo servidor». Como la aplicación está en el propio servidor extranjero, el servidor extranjero se entrega los datos a sí mismo.
1. En el paso «Revisar», mira el «Nombre del servicio». El panel lo sugiere a partir de los servidores y el puerto. Si quieres un nombre más corto para encontrar el servicio más fácilmente después en la lista «Túneles», cámbialo. Después pulsa «Crear túnel».

![Página «Crear túnel» con el paso «Revisar», puerto de entrada 18080 y destino 127.0.0.1 con puerto 8080](../../../assets/shots/es/quickstart.png)

## Comprobar el resultado

En la página «Túneles», el estado del túnel debe estar «Activo». Ahora ejecuta este comando desde un equipo fuera de estos dos servidores, por ejemplo tu propio equipo. Solo cambia `IP_IR` por la IP de tu servidor de Irán. `curl` está en la terminal de Linux y macOS y en el Command Prompt de Windows 10 y 11. En PowerShell de Windows escribe `curl.exe` en lugar de `curl`. Este comando pide la página como un navegador, pero muestra la respuesta en forma de texto.

```sh
curl --fail --show-error --max-time 10 http://IP_IR:18080/
```

Si ves la misma respuesta que da la aplicación en el servidor extranjero, el túnel funciona. Si has encendido la aplicación de prueba de arriba, verás la frase `TunnelSaz test OK`. Puedes abrir esta misma dirección en el navegador. Este comando es solo para una aplicación que responde con HTTP, es decir, el lenguaje de los sitios web. Si tu aplicación no es HTTP, conéctate a `IP_IR` y al puerto `18080` con la misma aplicación que usan los usuarios.

## Si el servicio no responde

1. Entra al servidor extranjero con `ssh` y mira si la aplicación responde en el propio servidor. Si aquí no obtienes respuesta, el problema no es del túnel. Primero corrige la aplicación.

   ```sh
   curl --max-time 5 http://127.0.0.1:8080/
   ```

1. En el panel, abre los detalles del túnel y lee el mensaje de error y el registro de ambos servidores. El registro (log) es un cuaderno en el que el programa escribe todo lo que ha hecho y cada error que ha tenido.
1. Si el túnel está «Activo» y solo los usuarios no llegan a él, revisa el puerto de entrada y el cortafuegos del servidor de Irán.

Para separar el error del puerto de control del error de la dirección objetivo, mira [Solución de errores de conexión](../troubleshooting/).

## Siguiente paso

Mira qué motor funciona mejor en la ruta entre el servidor de Irán y el servidor extranjero: [Buscador de túneles](../tunnel-finder/). Para editar, reiniciar o añadir un segundo túnel a este mismo servicio, mira [Gestión del servicio y de los túneles](../services/).
