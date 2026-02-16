class AlumnoBase {
    constructor(public nombre: string, public edad: number, public cursoSiglas: string) {}
}

// Creamos la clase Curso que extiende de AlumnoBase [cite: 38]
class Curso extends AlumnoBase {
    public nombreCompletoCurso: string;

    constructor(nombre: string, edad: number, cursoSiglas: string, nombreCompletoCurso: string) {
        super(nombre, edad, cursoSiglas); // Llama al constructor del padre [cite: 26]
        this.nombreCompletoCurso = nombreCompletoCurso;
    }

    // Método que muestra la alerta con el formato exacto del PDF [cite: 41, 42, 43, 44]
    public mostrarAlert(): void {
        const mensaje = `Mi nombre es ${this.nombre}
Tengo ${this.edad} años
Estoy en ${this.cursoSiglas} ${this.nombreCompletoCurso}`;
        
        // El PDF pide usar un alert 
        // Nota: El alert solo funcionará si ejecutas esto en un navegador (HTML)
        alert(mensaje);
        
        // También lo sacamos por consola por si lo pruebas con Node.js
        console.log(mensaje);
    }
}

// Datos proporcionados por la práctica [cite: 37, 40]
let miMatricula = new Curso(
    "Pedro López", 
    18, 
    "1CFSJ", 
    "Primer curso de grado superior de DAW"
);

miMatricula.mostrarAlert();