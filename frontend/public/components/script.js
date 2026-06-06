// Información de Goodmanbisnes
const goodmanBisnes = {
    nombre: "Abi Saul Villanueva Hernandez",
    especialidad: "SEO Orgánico",
    nacionalidad: "Mexicana",
    meta: "Intership SWE - Google",
    seccionDatos: function () {
        console.log("Sección para los datos completos de Goodmanbisnes");
    },
    habilidadesBlandas: ["Extrovertido", "Perseverante"],
    datosCompletos: function () {
        console.log(`${this.nombre} - ${this.especialidad}`);
    }
};

goodmanBisnes.datosCompletos();



