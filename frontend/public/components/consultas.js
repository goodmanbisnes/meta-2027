// Consultas con JS

// Gestor de Usuarios
let gestorUsuarios = [
    { nombre: "usu1", tipoUsuario: "Usuario" },
    { nombre: "usu2", tipoUsuario: "Admin" },
    { nombre: "usu3", tipoUsuario: "Usuario" },
    { nombre: "usu4", tipoUsuario: "Usuario" },
    { nombre: "usu5", tipoUsuario: "Admin" },
    { nombre: "usu6", tipoUsuario: "Usuario" },
    { nombre: "usu7", tipoUsuario: "Usuario" },
];

// DOM - Iniciar Contenido
document.addEventListener('DOMContentLoaded', () => {
    let contenedor = document.getElementById("datos-gestor-usuarios-copilot");
    if (!contenedor) {
        console.warn("No se encontró el contenedor de gestor de usuarios");
        return;
    }

    let dataContenedor = gestorUsuarios
        .map((usuario, index) => `${index + 1}. ${usuario.nombre} - ${usuario.tipoUsuario}`)
        .join('\n');

    contenedor.textContent = dataContenedor;
    console.log(dataContenedor);
});


document.addEventListener('DOMContentLoaded', () => {
    // Indicar el contenedor
    let container = document.getElementById("datos-gestor-usuarios-goodmanbisnes");

    // Se confirma la identificación del contenedor
    if (!container) return console.warn("Error 400: No se identificó el contenedor");

    // Se le da formato a la data con barrido con map()
    let data = gestorUsuarios
        .map((usuario, index) => `${index + 1}. ${usuario.nombre} - ${usuario.tipoUsuario}`)
        .join(`\n`);

    container.textContent = data;
    console.log(data);
    console.log(data.length);
});