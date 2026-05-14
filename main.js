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
        // --- ILUSTRACIONES ---
        { id: 1, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustracion/Ilustracion1.jpg' },
        { id: 2, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustracion/ilustracion2.jpg' },
        { id: 3, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustracion/ilustracion3.jpg' },
        { id: 4, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustracion/ilustracion4.jpg' },
        { id: 5, title: 'Ilustración amigas', category: 'ilustraciones', img: 'IMG/Ilustracion/Ilustracion5.jpg' },
        { id: 6, title: 'Ilustración amigas', category: 'ilustraciones', img: 'IMG/Ilustracion/Ilustracion6.jpg' },
        { id: 7, title: 'Ilustración pareja', category: 'ilustraciones', img: 'IMG/Ilustracion/Ilustracion7.jpg' },
        { id: 8, title: 'Ilustración viaje', category: 'ilustraciones', img: 'IMG/Ilustracion/Ilustracion8.jpg' },
        { id: 9, title: 'Ilustración familia', category: 'ilustraciones', img: 'IMG/Ilustracion/Ilustracion9.jpg' },
        { id: 10, title: 'Infografía Mockup', category: 'ilustraciones', img: 'IMG/Ilustracion/Infograf_a/Mock_up_infografia.jpg' },
        { id: 11, title: 'Mockup Ilustración', category: 'ilustraciones', img: 'IMG/Ilustracion/Mock_up.jpg' },

        // --- MAQUETACIÓN ---
        { id: 20, title: 'Revista Air Jordan 1', category: 'maquetacion', img: 'IMG/Editorial/Maquetacion/Revista_Air_Jordan/Revista_Air_Jordan__1_.jpg' },
        { id: 21, title: 'Libro Piel y Mente', category: 'maquetacion', img: 'IMG/Editorial/Maquetacion/Piel_y_Mente/Libro_Piel_y_Mente.jpg' },
        { id: 22, title: 'Calendario Diseño', category: 'maquetacion', img: 'IMG/Editorial/Maquetacion/Calendario/Calendario.jpg' },
        { id: 23, title: 'Dossier Sual', category: 'maquetacion', img: 'IMG/Branding/Dossieres_empresas/Sual/sual.png' },
        { id: 24, title: 'Dossier Corporativo', category: 'maquetacion', img: 'IMG/Branding/Dossieres_empresas/Sual/sual1.png' },

        // --- CARTELERÍA ---
        { id: 30, title: 'Cartel Festival 1', category: 'carteleria', img: 'IMG/Editorial/Carteleria/Cartel1.jpg' },
        { id: 31, title: 'Cartel Publicitario', category: 'carteleria', img: 'IMG/Editorial/Carteleria/Cartel2.jpg' },
        { id: 32, title: 'Cartel Evento', category: 'carteleria', img: 'IMG/Editorial/Carteleria/Cartel3.jpg' },
        { id: 33, title: 'Cartelera Cine', category: 'carteleria', img: 'IMG/Editorial/Carteleria/Cartel4.jpg' },
        { id: 34, title: 'Cartel Diseño', category: 'carteleria', img: 'IMG/Editorial/Carteleria/Cartel5.jpg' },

        // --- LOGOTIPOS ---
        { id: 40, title: 'Logotipo Corporativo 1', category: 'logotipos', img: 'IMG/Branding/Logotipos/Logotipo1.jpg' },
        { id: 41, title: 'Logotipo Marca Personal', category: 'logotipos', img: 'IMG/Branding/Logotipos/Logotipo2.jpg' },
        { id: 42, title: 'Identidad Visual', category: 'logotipos', img: 'IMG/Branding/Logotipos/Logotipo3.jpg' },
        { id: 43, title: 'Isotipo Moderno', category: 'logotipos', img: 'IMG/Branding/Logotipos/Logotipo4.jpg' },

        // --- WEB ---
        { id: 50, title: 'Web Artegur', category: 'web', img: 'IMG/Digital/P_gina_Web_Artegur.jpeg' },

        // --- REDES SOCIALES ---
        { id: 60, title: 'Feed Instagram Artegur', category: 'redes', img: 'IMG/Digital/Redes_Sociales/Mock_up_instagram_Artegur.jpg' },
        { id: 61, title: 'Mockup Instagram', category: 'redes', img: 'IMG/Digital/Redes_Sociales/mock_up_instagram.jpg' },

        // --- BODAS ---
        { id: 70, title: 'Menú Boda 1', category: 'bodas', img: 'IMG/Bodas/Papeleria/menu1.jpg' },
        { id: 71, title: 'Menú Boda 2', category: 'bodas', img: 'IMG/Bodas/Papeleria/menu2.jpg' },
        { id: 72, title: 'Ilustración Ermita', category: 'bodas', img: 'IMG/Bodas/ilustraci_n_ermita.png' },

        // --- PRODUCTO (Camisetas) ---
        { id: 80, title: 'Camiseta Urban', category: 'camisetas', img: 'IMG/Producto/Camisetas/Camiseta1.jpg' },
        { id: 81, title: 'Camiseta Ilustrada', category: 'camisetas', img: 'IMG/Producto/Camisetas/Camiseta2.jpg' },
        { id: 82, title: 'Diseño Camiseta 3', category: 'camisetas', img: 'IMG/Producto/Camisetas/Camiseta3.jpg' },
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
