// 1. LISTA DE VIDEOS (Asegúrate de que coincidan con los nombres en tu carpeta media)
const listaVideos = [
    { archivo: "video1.mp4", titulo: "Clip 01: Trazado" },
    { archivo: "video2.mp4", titulo: "Clip 02: Medición" },
    { archivo: "video3.mp4", titulo: "Clip 03: Corte" },
    { archivo: "video4.mp4", titulo: "Clip 04: Desbaste" },
    { archivo: "video5.mp4", titulo: "Clip 05: Morsa" },
    { archivo: "video6.mp4", titulo: "Clip 06: Limado" },
    { archivo: "video7.mp4", titulo: "Clip 07: Terminación" },
    { archivo: "video8.mp4", titulo: "Clip 08: Escuadra" },
    { archivo: "video9.mp4", titulo: "Clip 09: Plegado" },
    { archivo: "video10.mp4", titulo: "Clip 10: Marcado" },
    { archivo: "video11.mp4", titulo: "Clip 11: Taladro" },
    { archivo: "video12.mp4", titulo: "Clip 12: Mango" },
    { archivo: "video13.mp4", titulo: "Clip 13: Soldadura/Remache" },
    { archivo: "video14.mp4", titulo: "Clip 14: Pulido" },
   
];

document.addEventListener("DOMContentLoaded", () => {
    // Cargar grilla de videos
    const grid = document.getElementById("videoGrid");
    if (grid) {
        listaVideos.forEach((vid, index) => {
            const num = String(index + 1).padStart(2, '0');
            const card = document.createElement("div");
            card.className = "video-card";
            card.innerHTML = `
                <video src="media/${vid.archivo}#t=0.5" controls playsinline preload="metadata"></video>
                <div class="video-info">
                    <span class="clip-num">#${num}</span>
                    <span class="clip-title">${vid.titulo}</span>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Iniciar eventos táctiles y de mouse del comparador
    initComparador();
});

// 2. CAMBIAR ENTRE PESTAÑAS
function openTab(tabId, btn) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');

    // Pausar videos si cambia de pestaña
    document.querySelectorAll('video').forEach(v => v.pause());

    // Recalcular el tamaño de la foto cuando se abre el comparador
    if (tabId === 'comparador') {
        setTimeout(ajustarAnchoComparador, 50);
    }
}

// 3. LÓGICA DEL DESLIZADOR ANTES / DESPUÉS
function initComparador() {
    const box = document.getElementById('compareBox');
    const beforeWrap = document.getElementById('beforeWrap');
    const handle = document.getElementById('sliderHandle');
    if (!box || !beforeWrap || !handle) return;

    let arrastrando = false;

    const mover = (clientX) => {
        const rect = box.getBoundingClientRect();
        if (rect.width === 0) return;
        let pos = ((clientX - rect.left) / rect.width) * 100;
        pos = Math.max(0, Math.min(100, pos));
        beforeWrap.style.width = pos + '%';
        handle.style.left = pos + '%';
    };

    // Eventos para computadora (Mouse)
    box.addEventListener('mousedown', (e) => {
        arrastrando = true;
        mover(e.clientX);
    });
    window.addEventListener('mouseup', () => arrastrando = false);
    window.addEventListener('mousemove', (e) => {
        if (arrastrando) mover(e.clientX);
    });

    // Eventos para celular (Pantalla táctil)
    box.addEventListener('touchstart', (e) => {
        arrastrando = true;
        if (e.touches[0]) mover(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', () => arrastrando = false);
    window.addEventListener('touchmove', (e) => {
        if (arrastrando && e.touches[0]) mover(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('resize', ajustarAnchoComparador);
}

function ajustarAnchoComparador() {
    const box = document.getElementById('compareBox');
    const beforeImg = document.getElementById('beforeImg');
    if (box && beforeImg && box.offsetWidth > 0) {
        beforeImg.style.width = box.offsetWidth + 'px';
    }
}

/// Activar ampliación automática en TODAS las fotos de las etapas
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.step-gallery img').forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            openModal(img.src, img.alt || 'Vista detallada del taller');
        });
    });
});

function openModal(src, caption) {
    const modal = document.getElementById('imgModal');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    
    if (modal && modalImg) {
        modalImg.src = src;
        if (modalCaption) modalCaption.textContent = caption || '';
        modal.style.display = 'flex';
    }
}

function closeModal() {
    const modal = document.getElementById('imgModal');
    if (modal) modal.style.display = 'none';
}

