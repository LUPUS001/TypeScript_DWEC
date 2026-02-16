// Definición de la clase Alumno 
class Alumno {
    // Propiedades con los tipos de datos de TypeScript 
    public nombre: string;
    public edad: number;
    public curso: string; // Representa el $Curso=1CFSJ$ 

    constructor(nombre: string, edad: number, curso: string) {
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
    }

    // Método para mostrar los datos en consola
    public imprimirDatos(): void {
        console.log("Nombre: " + this.nombre);
        console.log("Edad: " + this.edad);
        console.log("Curso: " + this.curso);
    }
}

// Instanciamos el objeto con los datos del enunciado 
let miAlumno = new Alumno("Pedro López", 18, "1CFSJ");
miAlumno.imprimirDatos();