/* crear un juego de tres en raya que funcione de la siguiente manera:
 * 	hay un tablero, el tablero tiene 9 casillas en una matriz,
 * 	tablero solo hay uno, tablero puede ver sus casillas.
 * 	
 * 	hay dos jugadores, cada jugador tiene un nombre que se puede ver y cambiar,
 * 	jugador tiene un simbolo X o 0 que una vez asignado, no se puede cambiar*/

//PURE DATA
const tablero = (function() {
	let casillas = [
		{pos: 0, val: null},
		{pos: 1, val: null},
		{pos: 2, val: null},
		{pos: 3, val: null},
		{pos: 4, val: null},
		{pos: 4, val: null},
		{pos: 5, val: null},
		{pos: 6, val: null},
		{pos: 7, val: null},
		{pos: 8, val: null},
	];

	const getTablero = function() {
		return casillas.map(function(c) {
			return {pos: c.pos, val: c.val};	
		});
	} //asi retorna una copia y no la original
	
	const marcarCasilla = function(pos, jug) {
		if (casillas[pos].val == null) {
			casillas[pos].val = jug;
			return true;
		}
		return false;
	}
	return {getTablero, marcarCasilla}
}
)();

const jugador = function(nombre, simbolo) {
	const setNombre = function(n) {
		nombre = n;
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
