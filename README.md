# Camino más corto en grafos

Trabajo de Matemática Computacional (UPC). Es una aplicación web para dibujar un grafo sobre un plano cartesiano y encontrar el camino más corto entre dos nodos. El peso de cada arista es la distancia entre los nodos que conecta.

![Grafo con el camino más corto resaltado](docs/captura.png)

## Cómo ejecutarlo

Necesitas Node.js 20.19 o superior (o 22.12 en adelante).

```bash
npm install
npm run dev
```

## Cómo usarlo

La barra de herramientas tiene cuatro opciones:

- **Cursor:** selecciona y mueve nodos, o arrastra el plano. El zoom es con la rueda del mouse.
- **Agregar nodo:** haz clic en el plano (máximo 16 nodos).
- **Agregar arista:** arrastra de un nodo a otro. Las aristas son dirigidas; para que vaya en ambos sentidos, crea también la inversa.
- **Eliminar:** haz clic en un nodo para borrarlo junto con sus aristas.

También puedes usar **Generar aleatoriamente** para crear un grafo de 8 a 16 nodos.

Para calcular el camino, elige el nodo de **Inicio** y el **Final** en el panel de detalles. Se muestran la distancia, la cantidad de caminos más cortos y el recorrido resaltado en el grafo. Con las flechas puedes ver el algoritmo paso a paso.

El cálculo solo funciona con grafos de 8 nodos o más.

## Etiquetas de los nodos

Cada nodo muestra etiquetas con la forma `[anterior, distancia] (iteración)`: el nodo desde el que se llega, la distancia acumulada desde el inicio y la iteración en que se calculó.

## Tecnologías

React, TypeScript, Vite y Canvas. El algoritmo está en `src/common/utils/dijkstra.ts`.
