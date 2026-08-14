# Tres en Raya

Un juego de **Tres en Raya** desarrollado con JavaScript como parte del curso de JavaScript de **The Odin Project**.

Este proyecto fue uno de los ejercicios que más me costó durante mi aprendizaje de JavaScript, pero también uno de los que más me ayudó a entender cómo estructurar una aplicación y no limitarme simplemente a escribir código que funcione.

## ¿En qué consiste?

Es una implementación sencilla del clásico Tres en Raya para dos jugadores.

El tablero tiene 9 casillas y cada jugador dispone de un símbolo:

* Jugador 1 -> X
* Jugador 2 -> O

Los jugadores se alternan los turnos y el programa comprueba después de cada jugada si existe una combinación ganadora. Cuando un jugador consigue una combinación ganadora, el juego muestra quién ha ganado.

## El objetivo real del proyecto

Aunque el resultado sea un Tres en Raya bastante sencillo, el objetivo principal de este proyecto no era hacer un juego complejo. Sino que era aprender a estructurar JavaScript.

Venía de proyectos anteriores donde había aprendido a manipular el DOM, utilizar eventos y escribir funciones, pero todavía me faltaba entender cómo organizar todo eso cuando una aplicación empezaba a tener más lógica. The Odin Project me ayudó mucho precisamente en este punto.

Este proyecto fue la primera vez que tuve que enfrentarme de verdad a conceptos como:

* Separación de responsabilidades.
* Separación de funciones.
* **Module Pattern**.
* **IIFE (Immediately Invoked Function Expression)**.
* Closures.
* Encapsulación del estado.
* Factory functions.
* Comunicación entre diferentes partes de una aplicación.
* Gestión del estado del juego.

Y la verdad es que **me costó bastante**.

La dificultad no estaba simplemente en saber qué era cada concepto individualmente, sino en entender cuándo utilizarlo y cómo combinarlo con los demás.

Con este ejercicio empecé a pensar más en términos de:

> **¿Qué responsabilidad tiene cada parte de mi aplicación?**

Puede parecer algo bastante básico ahora, pero en aquel momento fue una de las primeras veces que tuve que pensar realmente en la arquitectura de mi código.

## Conceptos principales

### Module Pattern

Utilicé el Module Pattern para encapsular el estado de partes importantes del juego y exponer únicamente las funciones necesarias.

### IIFE

Los módulos `tablero` y `juego` se crean mediante funciones autoejecutadas:

```javascript
(function () {
    // ...
})();
```

Esto permite crear un ámbito privado para las variables internas.

### Closures

Los métodos de los módulos mantienen acceso a las variables definidas dentro de sus funciones aunque estas ya hayan terminado de ejecutarse.

Fue una de las primeras situaciones en las que pude ver un **closure utilizado en una aplicación real** en lugar de simplemente leer sobre él.

### Factory Functions

Los jugadores se crean mediante una función fábrica, permitiendo generar diferentes objetos jugador a partir de la misma estructura.

### Separación de responsabilidades

El proyecto intenta mantener separadas tres partes principales, las cuales reflejan el **modelo de diseño MVC (Model-View-Controller)**:

```text
Datos (Model)
  ↓
Lógica del juego (Controller)
  ↓
Interfaz (View)
```

Esta idea fue probablemente una de las enseñanzas más importantes del proyecto.

## Diseño

El CSS utiliza una estética inspirada en **Frutiger Aero**, con degradados azules, transparencias, burbujas y efectos de brillo.

Para la parte visual utilicé IA como ayuda; **la lógica y la implementación de JavaScript fueron realizadas por mí**.

---
**Beckham I. Lawrence -- 2026**

Proyecto realizado como parte de mi aprendizaje de JavaScript con The Odin Project.
