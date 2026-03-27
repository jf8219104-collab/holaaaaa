// Función para cambiar entre secciones del menú
function mostrarSeccion(id) {
    // Ocultar todas las secciones
    document.querySelectorAll('.menu-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar la sección seleccionada
    document.getElementById(id).classList.add('active');
}

// Movimiento del fondo (Efecto Didáctico)
document.addEventListener('mousemove', (e) => {
    const bg = document.querySelector('.parallax-bg');
    const x = (window.innerWidth - e.pageX * 2) / 90;
    const y = (window.innerHeight - e.pageY * 2) / 90;

    bg.style.transform = `translateX(${x}px) translateY(${y}px)`;
});