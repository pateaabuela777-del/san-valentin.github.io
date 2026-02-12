document.addEventListener('DOMContentLoaded', function() {
    const backBtn = document.getElementById('back-btn');

    // Evento para el botón "Volver"
    backBtn.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
});
