document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener los elementos clave del DOM
    const envelopeContainer = document.querySelector('.envelope-container');
    const envelopeClosed = document.querySelector('.envelope-closed');
    const coupons = document.querySelectorAll('.coupon');
    
    // 2. Escuchar el evento de clic en el sobre cerrado
    envelopeClosed.addEventListener('click', () => {
        
        // 3. Abrir el sobre (activa las transiciones CSS)
        envelopeContainer.classList.add('open');
        
        // 4. Mostrar los cupones con un pequeño retraso
        // Esto crea el efecto de que aparecen después de la introducción
        setTimeout(() => {
            coupons.forEach(coupon => {
                coupon.classList.add('show');
            });
        }, 1000); // Espera 1 segundo para que la animación del sobre empiece/termine.
    });
});