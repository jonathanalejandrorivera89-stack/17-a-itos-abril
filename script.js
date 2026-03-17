let indexActual = 0;
const paginas = document.querySelectorAll('.page');
const controles = document.getElementById('controles');
const musica = document.getElementById('musica');

function iniciarRegalo() {
    musica.play();
    controles.style.display = 'flex';
    cambiarPagina(1);
}

function cambiarPagina(direccion) {
    // Ocultar página actual
    paginas[indexActual].classList.remove('active');
    
    // Calcular nueva página
    indexActual += direccion;
    
    // Evitar salirse de los límites
    if (indexActual < 0) indexActual = 0;
    if (indexActual >= paginas.length) indexActual = paginas.length - 1;
    
    // Mostrar nueva página
    paginas[indexActual].classList.add('active');
}