function mostrarAlbum(idAlbum) {
    // 1. Ocultar el mensaje de bienvenida inicial
    const placeholder = document.getElementById('placeholder-message');
    if (placeholder) {
        placeholder.style.display = 'none';
    }

    // 2. Ocultar cualquier otra información de álbum activa
    const todosLosContenidos = document.querySelectorAll('.album-content');
    todosLosContenidos.forEach(bloque => {
        bloque.style.display = 'none';
        const audio = bloque.querySelector('audio');
        if (audio) audio.pause();
    });

    // 3. Convertimos el idAlbum a minúsculas por seguridad
    const idLimpio = idAlbum.toLowerCase();

    // 4. Mostrar el bloque del álbum
    const bloqueSeleccionado = document.getElementById('info-' + idLimpio);
    if (bloqueSeleccionado) {
        bloqueSeleccionado.style.display = 'block';
    }

    // 5. Scroll suave automático en móviles
    const visor = document.getElementById('album-details');
    if (window.innerWidth <= 768 && visor) {
        visor.scrollIntoView({ behavior: 'smooth' });
    }
    // Añade esto al final de la función mostrarAlbum:
window.scrollTo({ top: 0, behavior: 'smooth' });
}
// Detecta cuando se reproduce cualquier audio en la página
document.addEventListener('play', function(e) {
    // Busca todos los elementos de audio que existen
    const todosLosAudios = document.querySelectorAll('audio');
    
    // Pausa todos los audios, excepto el que se acaba de encender
    todosLosAudios.forEach(audio => {
        if (audio !== e.target) {
            audio.pause();
        }
    });
}, true);