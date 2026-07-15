/* crear un juego de tres en raya que funcione de la siguiente manera:
 * 	hay un tablero, el tablero tiene 9 casillas en una matriz,
 * 	tablero solo hay uno, tablero puede ver sus casillas.
 * 	
 * 	hay dos jugadores, cada jugador tiene un nombre que se puede ver y cambiar,
 * 	jugador tiene un simbolo X o 0 que una vez asignado, no se puede cambiar*/

//PURE DATA
const tablero = (function () {
    let casillas = [
        { pos: 0, val: null }, { pos: 1, val: null }, { pos: 2, val: null },
        { pos: 3, val: null }, { pos: 4, val: null }, { pos: 5, val: null },
        { pos: 6, val: null }, { pos: 7, val: null }, { pos: 8, val: null },
    ];

    const getTablero = function () {
        return casillas.map(function (c) {
            return { pos: c.pos, val: c.val };
        });
    } //asi retorna una copia y no la original

    const marcarCasilla = function (cas, jug) {
        if (casillas[cas].val == null) {
            casillas[cas].val = jug;
            return true;
        }
        return false;
    }
    return { getTablero, marcarCasilla }
}
)();

const jugador = function (nombre, simbolo) {
    const setNombre = function (n) {
        nombre = n;
    }

    const getNombre = function () {
        return nombre;
    }
    const getSimbolo = function () {
        return simbolo;
    }
    return { getNombre, setNombre, getSimbolo }
}

// Logica del juego: empieza un turno donde salen todas las casillas,
// se elige en cada turno que jugador tiene la capacidad de modificar casilla,
// jugador turno actual modifica la casilla, se lee el tablero despues de
// la jugada a ver si alguien a ganado, si no se intercambia el jugador 
// de turno y se pasa al siguiente turno.
// COSAS QUE VEO A PRIMERAS:
// 	- El controlador del juego es unico y es un objeto con objetos y funciones
// 	- while hayganador false o haya valores null en tablero que sigua el juego 
// 	- ^ este while pertenece mas bien a al interfaz, juego solamente checkea ganador
// 	cada vez que sea llamado
// 	- 2 objetos jugadores
// 	- var contadorturno = 0
// 		- elegir jugador turno (si es par J1, si es impar J2) 
// 		- meter casilla y simbolo jugador en tablero.marcarCasilla()
// 		y guardar el resultado de la funcion en variable
//		- hayganador() (si true > break loop, else > contador++)
// 	- un objeto para checkear ganador
// 		- posibles combos ganadores {}
// 		- hayganador() true or false (por defecto false)
// 		- quienganador

const juego = (function () {
    const playerX = jugador("Jugador 1", "X")
    const player0 = jugador("Jugador 2", "0")
    let contadorTurno = 0
    const jugadorTurnoActual = () => contadorTurno % 2 == 0 ? playerX : player0

    const ganador = { //honestly yhh... this part na 50% AI 
        indicesCombosGanar: [
            [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
        ],
        checkGanador: function(tablero) {
            for(let combo of this.indicesCombosGanar) {
                const [x,y,z] = combo;

                const valorX = tablero[x].val;
                const valorY = tablero[y].val;
                const valorZ = tablero[z].val;

                if (valorX && valorX === valorY && valorX === valorZ) {
                    return valorX;
                }
            }
            return null;
        }, 
    }
    const turno = function (casilla) {
        const casillaMarcada = tablero.getTablero().find(cas => cas.pos == casilla);
        if (casilla > 8 || casilla < 0 || casillaMarcada.val != null) {
            return
        }

        const jugadorActual = jugadorTurnoActual();
        const jugada = tablero.marcarCasilla(casilla, jugadorActual.getSimbolo())
        const valorGanador = ganador.checkGanador(tablero.getTablero());
        if (valorGanador != null) {
           console.log("Ha ganado", jugadorActual.getNombre()) 
            return true;
        }
        contadorTurno++;
    }
    return { turno, jugadorTurnoActual }
}
)();

//UI - no se como lo he hecho sin IA pero he hecho magia
const all_divs = document.querySelectorAll(".casillas");
const h2 = document.querySelector("h2")
all_divs.forEach(div => div.addEventListener("click", function() {
    const ganador = juego.turno(this.id);
    updateDivs();
    renderH2(ganador); 
}))
function renderH2(ganador) {
    if (ganador) {
        h2.textContent = "Ha Ganado " + juego.jugadorTurnoActual().getNombre() + "!";
    } else {
        h2.textContent = "Turno de " + juego.jugadorTurnoActual().getNombre();
    }
}
function updateDivs () {
    all_divs.forEach(function (div) {
        const casillaDiv = tablero.getTablero().find(casilla => casilla.pos == div.id);
        div.textContent = casillaDiv.val;
        }
    )
}
