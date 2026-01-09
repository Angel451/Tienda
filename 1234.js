document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simulación de envío
    const btn = document.querySelector('.btn-send');
    btn.innerText = '¡Enviando...!';
    btn.style.opacity = '0.7';

    setTimeout(() => {
        btn.innerText = '¡Mensaje Enviado con Éxito!';
        btn.style.background = '#28a745'; // Color verde de éxito
        this.reset(); // Limpia el formulario
    }, 2000);
});