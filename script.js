// Cargar razones desde JSON
async function cargarRazones() {
    try {
        const response = await fetch('razones.json');
        const data = await response.json();
        
        // Cargar razones de cine
        const cineContainer = document.getElementById('cine-reasons');
        data.cine.razones.forEach((item, index) => {
            const reasonDiv = document.createElement('div');
            reasonDiv.className = 'reason cine';
            reasonDiv.style.animationDelay = `${index * 0.12}s`;
            reasonDiv.innerHTML = `
                <span class="reason-number">${item.numero}</span>
                <div class="reason-content">
                    <p class="reason-text">${item.razon}</p>
                </div>
            `;
            reasonDiv.addEventListener('click', () => {
                reasonDiv.style.transform = 'scale(1.03)';
                setTimeout(() => {
                    reasonDiv.style.transform = 'scale(1)';
                }, 200);
            });
            cineContainer.appendChild(reasonDiv);
        });
        
        // Cargar razones de sushi
        const sushiContainer = document.getElementById('sushi-reasons');
        data.sushi.razones.forEach((item, index) => {
            const reasonDiv = document.createElement('div');
            reasonDiv.className = 'reason sushi';
            reasonDiv.style.animationDelay = `${index * 0.12}s`;
            reasonDiv.innerHTML = `
                <span class="reason-number">${item.numero}</span>
                <div class="reason-content">
                    <p class="reason-text">${item.razon}</p>
                </div>
            `;
            reasonDiv.addEventListener('click', () => {
                reasonDiv.style.transform = 'scale(1.03)';
                setTimeout(() => {
                    reasonDiv.style.transform = 'scale(1)';
                }, 200);
            });
            sushiContainer.appendChild(reasonDiv);
        });
        
    } catch (error) {
        console.error('Error cargando razones:', error);
    }
}

// Toggle de razones
function toggleRazones(tipo) {
    const container = tipo === 'cine' 
        ? document.getElementById('cine-reasons') 
        : document.getElementById('sushi-reasons');
    
    container.classList.toggle('visible');
}

// Mostrar modal con respuesta
function mostrarRespuesta(tipo) {
    if (tipo === 'si') {
        const modal = document.getElementById('modal-si');
        modal.classList.add('show');
        crearConfetti();
    } else if (tipo === 'no') {
        const modal = document.getElementById('modal-no');
        modal.classList.add('show');
    }
}

// Cerrar modal
function cerrarModal(tipo) {
    if (tipo === 'si') {
        const modal = document.getElementById('modal-si');
        modal.classList.remove('show');
    } else if (tipo === 'no') {
        const modal = document.getElementById('modal-no');
        modal.classList.remove('show');
    }
}

// Reconsiderar después de decir que no
function reconsiderar() {
    cerrarModal('no');
}

// Crear efecto confetti
function crearConfetti() {
    const container = document.getElementById('confetti-container');
    container.innerHTML = ''; // Limpiar confetti anterior
    
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#AA96DA'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        container.appendChild(confetti);
    }
}

// Cerrar modal al hacer click fuera
window.addEventListener('click', (event) => {
    const modalSi = document.getElementById('modal-si');
    const modalNo = document.getElementById('modal-no');
    if (event.target === modalSi) {
        cerrarModal('si');
    }
    if (event.target === modalNo) {
        cerrarModal('no');
    }
});

// Efecto de cambio de cursor al pasar por los botones
document.addEventListener('DOMContentLoaded', () => {
    cargarRazones();
    
    // Agregar interactividad adicional
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
    
    // Agregar efecto de respiración a los sparkles
    const sparkles = document.querySelectorAll('.sparkle');
    sparkles.forEach(sparkle => {
        sparkle.addEventListener('mouseover', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'sparkleAnimation 1s ease-in-out infinite';
            }, 10);
        });
    });
});

// Tecla ESC para cerrar modal
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        cerrarModal('si');
        cerrarModal('no');
    }
});

// Agregar animación extra al hacer scroll
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.section-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100;
        
        if (isVisible) {
            card.style.opacity = '1';
        }
    });
});
