document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. SPA ROUTER (Navegación sin recarga)
    // ==========================================
    const navItems = document.querySelectorAll('.nav-item');
    const pageSections = document.querySelectorAll('.page-section');

    navItems.forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            const targetId = item.getAttribute('data-target');

            // Actualizar botón activo en la nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Cambiar de sección con animación
            pageSections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });

            // Scroll hacia arriba en caso de cambiar de tab prolongado
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // ==========================================
    // 2. PORTFOLIO DYNAMIC GALLERY & FILTERING
    // ==========================================
    // Simulación de base de datos de tus proyectos. 
    // *Puedes sustituir 'img' con rutas tipo 'IMG/Ilustraciones/foto1.png'
    // ==========================================
    // 2. PORTFOLIO DYNAMIC GALLERY & FILTERING
    // ==========================================
    const galleryData = [
        // --- SECCIÓN ILUSTRACIONES ---
        { id: 1, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustraciones/Ilustracion1.jpg' },
        { id: 2, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustraciones/ilustracion2.jpg' },
        { id: 3, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustraciones/ilustracion3.jpg' },
        { id: 4, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustraciones/ilustracion4.jpg' },
        { id: 2, title: 'Ilustración amigas', category: 'ilustraciones', img: 'IMG/Ilustraciones/ilustracion5.jpg' },
        { id: 3, title: 'Ilustración amigas', category: 'ilustraciones', img: 'IMG/Ilustraciones/ilustracion6.jpg' },
        { id: 4, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustraciones/ilustracion7.jpg' },
        { id: 4, title: 'Ilustración viaje con amigos', category: 'ilustraciones', img: 'IMG/Ilustraciones/ilustracion8.jpg' },
        { id: 4, title: 'Ilustración familia', category: 'ilustraciones', img: 'IMG/Ilustraciones/ilustracion9.jpg' },

        // --- SECCIÓN LOGOTIPOS  ---
        { id: 7, title: 'Logotipo Corporativo', category: 'logotipos', img: 'IMG/Logotipos/Logotipo1.jpg' },
        { id: 12, title: 'Logotipo Marca Personal', category: 'logotipos', img: 'IMG/Logotipos/Logotipo2.jpg' },
        { id: 13, title: 'Identidad Visual', category: 'logotipos', img: 'IMG/Logotipos/Logotipo3.jpg' },
        { id: 14, title: 'Isotipo Moderno', category: 'logotipos', img: 'IMG/Logotipos/Logotipo4.jpg' },

        // --- CARTELERIA ---
        { id: 5, title: 'Cartel festival rural', category: 'carteleria', img: 'IMG/Carteleria/Cartel1.jpg' },
        { id: 6, title: 'Cartelería Festival', category: 'carteleria', img: 'IMG/Carteleria/Cartel2.jpg' },
        { id: 8, title: 'E-commerce Web', category: 'carteleria', img: 'IMG/Carteleria/Cartel3.jpg' },
        { id: 9, title: 'Feed Instagram', category: 'carteleria', img: 'IMG/Carteleria/Cartel4.jpg' },
        { id: 10, title: 'Papelería Boda', category: 'carteleria', img: 'IMG/Carteleria/Cartel5.jpg' },

        // --- MAQUETACIÓN
        { id: 5, title: 'Revista Corporativa', category: 'maquetacion', img: '' },
        { id: 6, title: 'Cartelería Festival', category: 'maquetacion', img: '' },
        { id: 8, title: 'E-commerce Web', category: 'maquetacion', img: '' },
        { id: 9, title: 'Feed Instagram', category: 'maquetacion', img: '' },
        { id: 10, title: 'Papelería Boda', category: 'maquetacion', img: '' },
        // --- CAMISETAS ---
        { id: 15, title: 'Diseño Camiseta Urban', category: 'camisetas', img: 'IMG/Camisetas/Camiseta1.jpg' },
        { id: 16, title: 'Camiseta Ilustrada 2', category: 'camisetas', img: 'IMG/Camisetas/Camiseta2.jpg' },
        { id: 17, title: 'Diseño Minimalista 3', category: 'camisetas', img: 'IMG/Camisetas/Camiseta3.jpg' },
        { id: 18, title: 'Camiseta Tipográfica 4', category: 'camisetas', img: 'IMG/Camisetas/Camiseta4.jpg' },
        { id: 19, title: 'Edición Limitada 5', category: 'camisetas', img: 'IMG/Camisetas/Camiseta5.jpg' },
    ];
    const galleryContainers = document.querySelectorAll('.gallery-render-target');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Función que construye el HTML agrupado para insertarlo en múltiples contenedores
    const renderGallery = (filter = 'all') => {
        if (galleryContainers.length === 0) return;

        // Filtrar datos
        const filteredData = filter === 'all'
            ? galleryData
            : galleryData.filter(item => item.category === filter);

        let finalHTML = '';

        filteredData.forEach(item => {
            const getIcon = (cat) => {
                const map = {
                    'ilustraciones': 'ph-pen-nib',
                    'maquetacion': 'ph-layout',
                    'carteleria': 'ph-poster',
                    'logotipos': 'ph-swatches',
                    'web': 'ph-browser',
                    'redes': 'ph-instagram-logo',
                    'bodas': 'ph-envelope-simple'
                };
                return map[cat] || 'ph-image';
            };

            const imgHTML = item.img
                ? `<img src="${item.img}" alt="${item.title}">`
                : `<div class="ph-placeholder"><i class="ph-thin ${getIcon(item.category)}"></i></div>`;

            finalHTML += `
                <div class="gallery-item">
                    ${imgHTML}
                    <div class="gallery-overlay">
                        <h3>${item.title}</h3>
                        <span>${item.category.replace('-', ' ')}</span>
                    </div>
                </div>
            `;
        });

        // Inyectar en ambos contenedores (Inicio y Portfolio)
        galleryContainers.forEach(container => {
            container.innerHTML = finalHTML;
        });
    };

    // Inicializar visualización de la galería con "Todos"
    renderGallery();

    // Lógica para botones de filtro sincronizados
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedFilter = btn.dataset.filter;

            // Sincronizar todos los botones que sean del mismo filtro (en ambas secciones)
            filterBtns.forEach(f => {
                if (f.dataset.filter === selectedFilter) {
                    f.classList.add('active');
                } else {
                    f.classList.remove('active');
                }
            });

            // Re-renderizar
            renderGallery(selectedFilter);
        });
    });

    // ==========================================
    // 3. EFECTOS INTERACTIVOS (Tilt & Parallax)
    // ==========================================

    // Tilt Effect para Tarjetas de Habilidad del Inicio
    const cards = document.querySelectorAll('.skill-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            if (window.innerWidth < 850) return; // Evitar conflictos táctiles en iPad/Móviles
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const tiltX = (y / rect.height) * -15;
            const tiltY = (x / rect.width) * 15;

            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = 'none';
            card.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            card.style.zIndex = '1';
        });
    });

    // Parallax Magnético para Imagen Principal
    const heroVisual = document.querySelector('.hero-visual');
    const imageWrapper = document.querySelector('.image-wrapper');
    const floatElements = document.querySelectorAll('.floating-badge');

    if (heroVisual && imageWrapper) {
        heroVisual.addEventListener('mousemove', e => {
            if (window.innerWidth < 850) return;
            const rect = heroVisual.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            imageWrapper.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${y * -12}deg)`;
            imageWrapper.style.transition = 'none';

            floatElements.forEach((el, index) => {
                const depth = index === 0 ? 30 : -20;
                el.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
                el.style.transition = 'none';
            });
        });

        heroVisual.addEventListener('mouseleave', () => {
            imageWrapper.style.transform = '';
            imageWrapper.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';

            floatElements.forEach(el => {
                el.style.transform = '';
                el.style.transition = 'transform 0.4s ease';
            });
        });
    }
});
