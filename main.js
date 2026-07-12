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
	
	const marcarCasilla = function(cas, jug) {
		if (casillas[cas].val == null) {
			casillas[cas].val = jug;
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

const juego = (function() {
	const playerX = jugador("Jugador 1", "X")
	const player0 = jugador("Jugador 2", "0")
	let contadorTurno = 0
	
	const jugadorTurnoActual = () => contadorTurno % 2 == 0 ? playerX : player0

	const turno = function(casilla) {
		const jugadorActual = jugadorTurnoActual();
		const table = tablero.getTablero();
		const casillaMarcada = table.find(cas => cas.pos == casilla);

		if (casilla > 8 || casilla < 0 || casillaMarcada.val != null){
			return 
		}
		const jugada = tablero.marcarCasilla(casilla, jugadorActual.getSimbolo())
		
		contadorTurno++;
	}
	return {turno}
}
)();

juego.turno(15) //se lo salta por no ser valido
juego.turno(4)
juego.turno(7)
juego.turno(7)  //se lo salta por no ser valido
juego.turno(8)
