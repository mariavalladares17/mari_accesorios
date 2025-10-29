document.addEventListener('DOMContentLoaded', function() {
    
    /* --- CÓDIGO PARA ANIMACIONES AL HACER SCROLL (Scroll Reveal) --- */
    
    var sections = document.querySelectorAll('section');

    function checkVisibility() {
        sections.forEach(function(section) {
            // Animación cuando el 85% de la sección está visible
            var rect = section.getBoundingClientRect();
            if (rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85) {
                section.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', checkVisibility);
    checkVisibility();
    
    
    /* --- CÓDIGO PARA MENÚ HAMBURGUESA --- */
    
    const hamburger = document.getElementById('hamburger-icon');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    const navLinks = document.querySelectorAll('#nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
});

/* --- NUEVA FUNCIÓN DE COMPRA DIRECTA A WHATSAPP --- 
    Recibe el nombre del producto y genera el enlace.
*/
function comprarWhatsApp(productName) {
    const phoneNumber = '50378181382'; 
    
    // Mensaje predefinido, pide adjuntar la imagen
    const message = `Hola, estoy interesado en el producto: "${productName}". Por favor,podria enseñarme los estilos y el precio.`;
    
    // Codifica el mensaje para la URL
    const encodedMessage = encodeURIComponent(message);
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Abre el enlace en una nueva pestaña (o la aplicación en móvil)
    window.open(whatsappUrl, '_blank');
}

// Nota: Las funciones openModal y closeModal han sido eliminadas.