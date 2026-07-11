/* crear un juego de tres en raya que funcione de la siguiente manera:
 * 	hay un tablero, el tablero tiene 9 casillas en una matriz,
 * 	tablero solo hay uno, tablero puede ver sus casillas.
 * 	
 * 	hay dos jugadores, cada jugador tiene un nombre que se puede ver y cambiar,
 * 	jugador tiene un simbolo X o 0 que una vez asignado, no se puede cambiar*/

//PURE DATA
const tablero = (function() {
	let casillas = [
		[null,null ,null],
		[null,null ,null],
		[null,null ,null]
	];

	const getTablero = function() {
		return casillas;
	}
	
	return {getTablero}
}
)();

const jugador = function(nombre, simbolo) {
	const setNombre = function(x) {
		nombre = x;
	}
	
	const getNombre = function() {
		return nombre;
	}
	const getSimbolo = function() {
		return simbolo;
	}
	return {getNombre, setNombre, getSimbolo}
}


// EMPEZAR A CREAR LA LOGICA
/* LOGICA para insetar en casilla FUNCIONAL
console.log(tablero.getTablero())
table = tablero.getTablero()
for (let rows = 0; rows < table.length; rows++) {
	for (let  casilla = 0; casilla < table[rows].length; casilla++) {
		if (rows == 1 && casilla == 1) {
			table[rows][casilla] = "X";
		}
	}
}

console.log(tablero.getTablero())
VIENDO LA LOGICA NECESITO ENTONCES UNA FUNCION QUE COJA (row, column, simbolo)
*/
