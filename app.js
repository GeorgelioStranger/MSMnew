/**
 * MSM de Mérida - Main Javascript Interaction File
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Service Detail Panel ---
    const SERVICES = {
        'instalacion': {
            name: 'Instalación',
            icon: 'settings',
            image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200',
            description: 'Contamos con técnicos certificados para el despliegue profesional de infraestructura tecnológica en todo tipo de ambientes: oficinas corporativas, plantas industriales, hospitales y centros de datos. Instalamos cableado estructurado, equipos de red, sistemas de vigilancia, centrales telefónicas y puntos de acceso inalámbrico garantizando cumplimiento de normativas y acabados de primera calidad. Cada proyecto incluye documentación técnica, pruebas de funcionamiento y capacitación al usuario final.'
        },
        'mantenimiento': {
            name: 'Mantenimiento',
            icon: 'shield',
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200',
            description: 'Ofrecemos programas de mantenimiento preventivo y correctivo diseñados a la medida de cada organización. Nuestros contratos incluyen visitas periódicas, monitoreo remoto de red, limpieza y actualización de equipos, revisión de configuraciones de seguridad y reporte ejecutivo mensual. La continuidad operativa de tu empresa es nuestra prioridad: respondemos en menos de 4 horas ante cualquier incidente crítico, con técnicos disponibles los 365 días del año.'
        },
        'reparacion': {
            name: 'Reparación',
            icon: 'wrench',
            image: 'https://images.unsplash.com/photo-1597524678053-5c1e89d1a53d?auto=format&fit=crop&q=80&w=1200',
            description: 'Realizamos diagnóstico y reparación especializada de equipos informáticos, servidores, switches, routers, cámaras IP y sistemas de telecomunicaciones. Nuestro laboratorio cuenta con herramientas de diagnóstico avanzado que permiten identificar fallas a nivel de componente, reduciendo los tiempos de reparación y los costos frente a la reposición de equipos. Todos los trabajos tienen garantía por escrito y entrega documentada del estado del equipo.'
        },
        'computo': {
            name: 'Cómputo & Servidores',
            icon: 'laptop-2',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
            description: 'Suministramos, configuramos e integramos equipos de cómputo, estaciones de trabajo de alto rendimiento y servidores empresariales de las marcas líderes del mercado. Diseñamos la arquitectura de TI ideal para tu organización: desde un servidor de archivos básico hasta infraestructuras de virtualización, almacenamiento en red (NAS/SAN) y soluciones en la nube híbrida. Cada solución incluye garantía extendida, soporte post-venta y plan de escalabilidad.'
        },
        'seguridad': {
            name: 'Seguridad y Biometría',
            icon: 'shield-check',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=1200',
            description: 'Diseñamos e instalamos sistemas integrales de seguridad física y electrónica: videovigilancia IP con almacenamiento en nube o NVR local, control de acceso biométrico (huella, reconocimiento facial, tarjeta RFID), alarmas perimetrales y barreras vehiculares. Todos nuestros sistemas son administrables de forma remota desde teléfono o computadora, con alertas en tiempo real y registros de auditoría. Protege tu patrimonio, personal e información con tecnología de clase enterprise.'
        },
        'redes': {
            name: 'Redes y Conectividad',
            icon: 'wifi',
            image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200',
            description: 'Somos especialistas en el diseño, instalación y optimización de redes de datos alámbricas e inalámbricas para empresas de cualquier tamaño. Implementamos cableado estructurado Cat6/Cat6A y fibra óptica, redes Wi-Fi empresarial con cobertura total, enlaces punto a punto y punto a multipunto para interconectar sucursales, y soluciones de radiocomunicación profesional. Todas las instalaciones cumplen estándares TIA/EIA y se entregan con certificación de rendimiento.'
        }
    };

    const detailOverlay = document.getElementById('serviceDetail');
    const detailBack    = document.getElementById('serviceDetailBack');
    const detailImg     = document.getElementById('serviceDetailImg');
    const detailIconEl  = document.getElementById('serviceDetailIconEl');
    const detailTitle   = document.getElementById('serviceDetailTitle');
    const detailDesc    = document.getElementById('serviceDetailDesc');
    const detailCta     = document.getElementById('serviceDetailCta');

    function openService(slug) {
        const svc = SERVICES[slug];
        if (!svc) return;

        detailImg.src = svc.image;
        detailImg.alt = svc.name;
        detailIconEl.setAttribute('data-lucide', svc.icon);
        detailTitle.textContent = svc.name;
        detailDesc.textContent  = svc.description;

        detailOverlay.classList.add('active');
        detailOverlay.setAttribute('aria-hidden', 'false');
        detailOverlay.scrollTop = 0;
        document.body.style.overflow = 'hidden';

        history.pushState({ service: slug }, '', `#servicio/${slug}`);
        lucide.createIcons();
    }

    function closeService() {
        detailOverlay.classList.remove('active');
        detailOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        history.pushState(null, '', '#servicios');
    }

    // Open on service card click (but not on the catalog link inside)
    document.querySelectorAll('[data-service]').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.service-catalog-link')) return;
            openService(card.dataset.service);
        });
    });

    if (detailBack) detailBack.addEventListener('click', closeService);

    // Browser back/forward button (handles both service and product overlays)
    window.addEventListener('popstate', () => {
        if (!location.hash.startsWith('#servicio/')) {
            detailOverlay.classList.remove('active');
            detailOverlay.setAttribute('aria-hidden', 'true');
            if (!location.hash.startsWith('#producto/')) document.body.style.overflow = '';
        }
        if (typeof prodOverlay !== 'undefined' && !location.hash.startsWith('#producto/')) {
            prodOverlay.classList.remove('active');
            prodOverlay.setAttribute('aria-hidden', 'true');
            if (!location.hash.startsWith('#servicio/')) document.body.style.overflow = '';
        }
    });

    // "Solicitar este servicio" CTA — close panel, then scroll to contact form
    if (detailCta) {
        detailCta.addEventListener('click', (e) => {
            e.preventDefault();
            closeService();
            setTimeout(() => {
                const contacto = document.getElementById('contacto');
                if (contacto) {
                    const offsetTop = contacto.getBoundingClientRect().top + window.pageYOffset - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            }, 460);
        });
    }

    // Deep-link: auto-open if URL arrives as #servicio/slug
    if (location.hash.startsWith('#servicio/')) {
        openService(location.hash.replace('#servicio/', ''));
    }

    // --- Product Detail Panel ---
    const PRODUCTS = {
        // --- COMUNICACIONES ---
        'fibra-optica': {
            name: 'Fibra Óptica',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1200',
            description: 'Transmisión de datos a la velocidad de la luz mediante hilos de vidrio ultrafinos. Ofrecemos soluciones de fibra monomodo y multimodo para distancias cortas y largas, con capacidades de hasta 100 Gbps. Ideal para backbone de red, interconexión de edificios y enlace al proveedor de internet. Instalación certificada y pruebas OTDR incluidas.'
        },
        'cableado-estructurado': {
            name: 'Cableado Estructurado',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=1200',
            description: 'Infraestructura de cableado de cobre Cat5e, Cat6 y Cat6A para redes de datos y voz en interiores. Cada instalación sigue la norma TIA-568 e incluye etiquetado, certificación Fluke y documentación del plano de red. Soporta velocidades de hasta 10 Gbps con Cat6A. Trabajamos con canaletas, ductos y cableado en plafón o piso falso.'
        },
        'site': {
            name: 'SITE (Centro de Datos)',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
            description: 'Diseño e instalación de cuartos de telecomunicaciones y centros de datos con control de temperatura, humedad y acceso. Incluye racks abiertos o cerrados, gestión de cableado, sistema de tierra física, UPS dedicado y monitoreo ambiental. Cumplimos estándares ANSI/TIA-942 para garantizar la disponibilidad y seguridad de tus equipos críticos.'
        },
        'telefonia': {
            name: 'Telefonía',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1553484771-047a44eab596?auto=format&fit=crop&q=80&w=1200',
            description: 'Instalación y configuración de sistemas telefónicos IP (VoIP) y analógicos para empresas. Trabajamos con centrales PBX físicas y soluciones en la nube, integrando extensiones internas, buzón de voz, IVR y grabación de llamadas. Reducimos hasta un 60% los costos de llamadas en comparación con líneas tradicionales.'
        },
        'nodos-red': {
            name: 'Nodos de Red',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200',
            description: 'Suministro e instalación de switches, routers y equipos de distribución de red para crear infraestructuras escalables y redundantes. Configuramos VLANs, QoS, Spanning Tree y alta disponibilidad con LAG/LACP. Marcas disponibles: Cisco, HP/Aruba, MikroTik, Ubiquiti y TP-Link empresarial.'
        },
        'accespoint': {
            name: 'Access Point',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&q=80&w=1200',
            description: 'Puntos de acceso inalámbrico Wi-Fi 5 y Wi-Fi 6 para cobertura total en oficinas, bodegas, plantas y espacios abiertos. Realizamos un levantamiento de RF previo para garantizar cobertura sin zonas muertas. Administración centralizada mediante controlador en la nube o físico. Soporte para hasta 500 clientes simultáneos por AP.'
        },
        'enlace-punto-multipunto': {
            name: 'Enlace Punto a Multipunto',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1520869309377-88c9274a27c7?auto=format&fit=crop&q=80&w=1200',
            description: 'Solución de conectividad inalámbrica para distribuir internet o red privada desde un punto central a múltiples sucursales o edificios. Utilizamos tecnología PTMP en bandas licenciadas y no licenciadas (5 GHz, 11 GHz, 80 GHz). Ideal para parques industriales, condominios empresariales y ranchos. Velocidades de hasta 1 Gbps por enlace.'
        },
        'enlace-punto-punto': {
            name: 'Enlace Punto a Punto',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=1200',
            description: 'Interconexión inalámbrica de alta velocidad entre dos puntos fijos: edificios, plantas o sucursales. Trabajamos con radioenlaces en frecuencias licenciadas para garantizar latencias menores a 1 ms y disponibilidad del 99.99%. Distancias de hasta 50 km. Alternativa más rápida y económica que tender fibra cuando la topografía lo permite.'
        },
        'antenas': {
            name: 'Antenas',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=1200',
            description: 'Amplio catálogo de antenas direccionales, omnidireccionales y sectoriales para redes inalámbricas, radiocomunicación y televisión. Suministramos antenas Yagi, panel, parabólicas y de fibra de vidrio para aplicaciones indoor y outdoor. Asesoría técnica para seleccionar la ganancia y patrón de radiación adecuados para cada proyecto.'
        },
        'repetidoras': {
            name: 'Repetidoras',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1520869309377-88c9274a27c7?auto=format&fit=crop&q=80&w=1200',
            description: 'Equipos de retransmisión de señal para extender la cobertura de redes de radio y telecomunicaciones en zonas rurales, áreas industriales o edificios con obstáculos. Ofrecemos repetidores analógicos y digitales en bandas VHF, UHF y 900 MHz. Instalación en torre, mástil o azotea con fuente de respaldo solar o UPS.'
        },
        'amplificador': {
            name: 'Amplificador RF',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&q=80&w=1200',
            description: 'Amplificadores de radiofrecuencia para mejorar la cobertura de señales celulares, de radio y de televisión en interiores. Útiles en bodegas metálicas, sótanos, hospitales y cualquier espacio con señal débil. Selección de modelos por banda de frecuencia y ganancia requerida. Instalación incluye cable coaxial de baja pérdida y conectores de calidad.'
        },
        'radios-moviles': {
            name: 'Radios Móviles',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1609706343226-5e754e97b4df?auto=format&fit=crop&q=80&w=1200',
            description: 'Radios vehiculares y de base para comunicación de largo alcance en flotas, construcción, seguridad y logística. Modelos analógicos y digitales (DMR/P25) con encriptación, GPS y conectividad a redes IP. Marcas disponibles: Motorola Solutions, Kenwood, Hytera. Programación y soporte técnico incluidos en cada equipo.'
        },
        'walkie-talkies': {
            name: 'Walkie Talkies',
            category: 'Comunicaciones',
            image: 'https://images.unsplash.com/photo-1609706343226-5e754e97b4df?auto=format&fit=crop&q=80&w=1200',
            description: 'Radios portátiles profesionales para comunicación inmediata en hoteles, eventos, manufactura, seguridad y servicios. Modelos resistentes a polvo y agua (IP67), con batería de larga duración (hasta 16 horas), pantalla y teclado. Disponibles en bandas VHF y UHF. Kits desde 2 hasta 50 unidades con cargadores múltiples.'
        },
        // --- CÓMPUTO ---
        'servidores': {
            name: 'Servidores',
            category: 'Cómputo',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
            description: 'Servidores rack, torre y blade de las marcas HPE, Dell, Lenovo e IBM para aplicaciones críticas de negocio: ERP, bases de datos, virtualización y almacenamiento. Configuración a medida con procesadores Intel Xeon / AMD EPYC, memoria ECC, discos NVMe y RAID configurado. Incluimos instalación del sistema operativo, activación de garantía on-site y capacitación al administrador.'
        },
        'notebooks': {
            name: 'Notebooks',
            category: 'Cómputo',
            image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1200',
            description: 'Laptops empresariales con garantía extendida y soporte local de marcas como Lenovo ThinkPad, HP EliteBook y Dell Latitude. Configuraciones desde equipos de productividad básica hasta modelos con GPU dedicada para diseño y análisis de datos. Disponibles con Windows 11 Pro, licencias Office incluidas. Entrega corporativa con inventario de activos y configuración inicial.'
        },
        'workstation': {
            name: 'WorkStation',
            category: 'Cómputo',
            image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=1200',
            description: 'Estaciones de trabajo de alto rendimiento para ingeniería, arquitectura, animación, edición de video y cálculo científico. Procesadores multi-núcleo Intel Core i9 / Xeon W o AMD Ryzen Threadripper, GPUs NVIDIA Quadro / RTX y memoria ECC de gran capacidad. Certificadas para software profesional (AutoCAD, SolidWorks, Adobe CC). Configuración personalizada según el flujo de trabajo del cliente.'
        },
        // --- VIDEO VIGILANCIA ---
        'cables-camaras': {
            name: 'Cables para Cámaras',
            category: 'Video Vigilancia',
            image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=1200',
            description: 'Cable coaxial RG59, UTP Cat5e/Cat6 y cable de par trenzado para instalaciones de videovigilancia analógica e IP. Disponibles en bobinas de 100m, 200m y 305m, en colores blanco y negro para instalación visible o en canaleta. También ofrecemos cable HDCVI, HDTVI y AHD de alta velocidad para resoluciones 4K. Todos con revestimiento UV para instalación exterior.'
        },
        'fuentes-poder-vigilancia': {
            name: 'Fuentes de Poder',
            category: 'Video Vigilancia',
            image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
            description: 'Fuentes de alimentación para cámaras de videovigilancia en formatos individuales (12V DC) y distribuidas (cajas de 4, 8, 16 y 32 salidas). Modelos con respaldo de batería integrado para mantener las cámaras operativas ante cortes de energía. También distribuidores PoE y switches PoE+ para instalaciones IP. Protección contra cortocircuito y sobrecarga.'
        },
        'camaras-ip': {
            name: 'Cámaras IP',
            category: 'Video Vigilancia',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
            description: 'Cámaras de red con resoluciones de 2MP a 12MP, visión nocturna hasta 60 metros, detección de movimiento por IA y clasificación de objetos (personas/vehículos). Modelos domo, bala, PTZ y fisheye para interiores y exteriores (IP67/IK10). Compatibles con NVR de múltiples marcas vía ONVIF. Marcas: Hikvision, Dahua, Axis, Hanwha.'
        },
        'nvr': {
            name: "NVR's",
            category: 'Video Vigilancia',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
            description: 'Grabadores de video en red (Network Video Recorder) para almacenamiento y gestión de cámaras IP. Modelos de 4 a 128 canales con soporte para resolución 4K, compresión H.265+ y almacenamiento en discos SATA o NAS. Incluyen software de administración con acceso remoto desde PC y smartphone. Configuración RAID disponible para protección de datos.'
        },
        'dvr': {
            name: "DVR's",
            category: 'Video Vigilancia',
            image: 'https://images.unsplash.com/photo-1551808525-99a2cfdb5e8a?auto=format&fit=crop&q=80&w=1200',
            description: 'Grabadores de video digital (Digital Video Recorder) para sistemas de cámaras analógicas HD (AHD, HDTVI, HDCVI, CVBS). De 4 a 32 canales, resolución hasta 8MP, compresión H.265, acceso remoto y detección de movimiento. Compatibles con discos duros de hasta 10 TB por bahía. Ideales para modernizar instalaciones analógicas existentes sin cambiar el cableado coaxial.'
        },
        // --- CONSUMIBLES ---
        'dvds': {
            name: "DVD's",
            category: 'Consumibles',
            image: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=1200',
            description: 'Discos DVD-R, DVD+R, DVD-RW y DVD DL (doble capa) de marcas Verbatim, Imation y Sony para respaldo de datos, distribución de contenido y archivo. Disponibles en presentaciones de 25, 50 y 100 discos en caja tipo Cake o Jewel Case. También DVD para impresión con superficie inkjet printable. Capacidad estándar 4.7 GB y DL 8.5 GB.'
        },
        'cds': {
            name: "CD's",
            category: 'Consumibles',
            image: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=1200',
            description: 'Discos CD-R y CD-RW de 700 MB / 80 min para respaldo de datos, distribución de software y grabación de audio. Marcas Verbatim e Imation con tasa de grabación de hasta 52x. Presentaciones de 25, 50 y 100 unidades. Disponibles con superficie printable para personalización. Compatibles con todas las grabadoras ópticas actuales.'
        },
        'toners': {
            name: 'Toners de Impresora',
            category: 'Consumibles',
            image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=1200',
            description: 'Cartuchos de tóner originales y compatibles de alta calidad para impresoras láser HP, Canon, Lexmark, Xerox, Brother y Samsung. Disponibles en versión estándar y de alto rendimiento (high yield) para reducir el costo por página. Colores negro, cian, magenta y amarillo para impresoras monocromáticas y a color. Garantizamos calidad de impresión y compatibilidad con el equipo.'
        },
        'cintas-impresora': {
            name: 'Cintas de Impresora',
            category: 'Consumibles',
            image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=1200',
            description: 'Cintas de impresión para impresoras matriciales, de transferencia térmica y de punto. Compatibles con Epson, OKI, Olivetti, Printronix y otras marcas industriales. Disponibles en negro, negro/rojo y colores para equipos de etiquetado y punto de venta. Ideal para facturas, tickets, etiquetas y documentos de almacén. Alta durabilidad y resistencia a condiciones de bodega.'
        },
        'cartuchos-tinta': {
            name: 'Cartuchos de Tinta',
            category: 'Consumibles',
            image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=1200',
            description: 'Cartuchos de tinta originales y compatibles para impresoras inkjet HP, Epson, Canon y Brother. Líneas disponibles: estándar, XL (alta capacidad) y supertank/EcoTank. Colores individuales y sets combinados. Para uso en oficina, fotografía y gran formato. También ofrecemos servicio de rellenado y remanufactura de cartuchos para reducir costos operativos.'
        },
        'limpiador-pantallas': {
            name: 'Limpiador de Pantallas',
            category: 'Consumibles',
            image: 'https://images.unsplash.com/photo-1520509414578-d9cbf09933a1?auto=format&fit=crop&q=80&w=1200',
            description: 'Solución limpiadora antiestática y paño de microfibra para pantallas LCD, OLED, monitores, laptops, tablets y televisores. Fórmula libre de alcohol y amoniaco que elimina huellas, polvo y grasa sin dañar recubrimientos antirreflejo. Presentaciones de spray 200 ml y kit con toallitas individuales. Aprobado para superficies táctiles y revestimientos AR.'
        },
        'espuma-limpiadora': {
            name: 'Espuma Limpiadora',
            category: 'Consumibles',
            image: 'https://images.unsplash.com/photo-1583947219765-f3d97caedab0?auto=format&fit=crop&q=80&w=1200',
            description: 'Espuma limpiadora para superficies plásticas de equipos informáticos: gabinetes de PC, chasis de laptops, teclados y carcasas de equipos. Fórmula de acción rápida que disuelve grasa y polvo incrustado sin dejar residuos. Segura para plástico ABS, policarbonato y caucho. Envase de 200 ml con aplicador de espuma. También disponible en toallitas impregnadas de 30 unidades.'
        },
        'aire-comprimido': {
            name: 'Aire Comprimido',
            category: 'Consumibles',
            image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=1200',
            description: 'Botes de aire comprimido para limpieza de teclados, impresoras, ventiladores de PC, ranuras de expansión, conectores y cualquier área de difícil acceso. Sin propelentes dañinos, gas inerte certificado para equipos electrónicos. Presentaciones de 200 ml y 400 ml con boquilla flexible. Indispensable para el mantenimiento preventivo y reducir fallas por sobrecalentamiento.'
        },
        // --- ENERGÍA ---
        'plantas-energia': {
            name: 'Plantas de Energía',
            category: 'Energía',
            image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=1200',
            description: 'Generadores eléctricos a gasolina, diésel y gas natural para respaldo de energía en data centers, hospitales, industria y comercio. Potencias desde 5 kVA hasta 2,000 kVA. Modelos silenciosos, a prueba de intemperie y con transferencia automática (ATS) para conmutación sin interrupción. Marcas: Cummins, Kohler, Caterpillar y Generac. Mantenimiento preventivo y correctivo disponible.'
        },
        'fuente-poder': {
            name: 'Fuente de Poder',
            category: 'Energía',
            image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=1200',
            description: 'Fuentes de alimentación ATX para PC de escritorio y servidores, con certificación 80 Plus Bronze, Silver, Gold y Platinum para mayor eficiencia energética. Potencias de 450W a 1600W, modelos modulares y semimodulares para gestión de cables. También fuentes redundantes para servidores con soporte hot-swap. Marcas: Corsair, EVGA, Seasonic, FSP, Delta.'
        },
        'regulador-voltaje': {
            name: 'Regulador de Voltaje',
            category: 'Energía',
            image: 'https://images.unsplash.com/photo-1606857521015-7f9eadc28ce8?auto=format&fit=crop&q=80&w=1200',
            description: 'Reguladores de voltaje automáticos (AVR) para proteger equipos sensibles contra variaciones de la red eléctrica: bajo voltaje, sobrevoltaje y fluctuaciones. Capacidades de 500 VA a 20 kVA para computadoras individuales, racks completos o maquinaria industrial. Tiempo de respuesta inferior a 20 ms. Con supresión de picos y filtro de línea integrados. Marcas: Sola/Hevi-Duty, Forza, Koblenz.'
        },
        'supresor-picos': {
            name: 'Supresor de Picos',
            category: 'Energía',
            image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
            description: 'Protectores contra sobretensiones transitorias causados por rayos, arranque de motores y conmutaciones en la red. Modelos de regleta para escritorio (4 a 12 tomas), rack-mount para servidores y DIN-rail para tableros eléctricos. Capacidad de supresión desde 480 a 40,000 joules. Indicador de estado y relé de corte automático ante falla del MOV.'
        },
        'no-break': {
            name: 'No-Break (UPS)',
            category: 'Energía',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
            description: 'Sistemas de alimentación ininterrumpida (UPS) de tecnología Off-Line, Línea Interactiva y On-Line doble conversión para proteger equipos de cómputo, servidores y telecomunicaciones. Capacidades de 500 VA a 20 kVA. Con regulación de voltaje, filtro de ruido, comunicación USB/RS232/SNMP y software de gestión. Marcas: APC by Schneider, Eaton, Forza, CyberPower.'
        },
        // --- SEGURIDAD BIOMÉTRICA ---
        'barreras-vehiculares': {
            name: 'Barreras Vehiculares',
            category: 'Seguridad Biométrica',
            image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200',
            description: 'Plumas y barreras vehiculares para control de acceso en estacionamientos, plantas industriales y fraccionamientos. Modelos con apertura de 1 a 6 metros, tiempo de ciclo de 1.5 a 3 segundos y estructura de aluminio o acero inoxidable. Integración con lectores RFID, cámaras LPR (reconocimiento de placas), intercomunicadores y software de gestión.'
        },
        'control-asistencias': {
            name: 'Control de Asistencias',
            category: 'Seguridad Biométrica',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=1200',
            description: 'Terminales de control de asistencia biométrico con huella dactilar, reconocimiento facial y tarjeta RFID. Software de gestión incluido para registro de entradas/salidas, cálculo automático de horas trabajadas, horas extra y ausencias. Reportes exportables a Excel e integración con sistemas de nómina (SAP, ADP, SIGO). Hasta 10,000 usuarios registrados por equipo.'
        },
        'cerraduras-inteligentes': {
            name: 'Cerraduras Inteligentes',
            category: 'Seguridad Biométrica',
            image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&q=80&w=1200',
            description: 'Cerraduras electrónicas con apertura por código PIN, tarjeta RFID, huella dactilar y app móvil. Para puertas de madera, metal y vidrio en oficinas, laboratorios, cuartos de servidores y almacenes. Registro de accesos con fecha y hora, bloqueo automático y notificaciones en tiempo real. Compatible con sistemas de control de acceso centralizado.'
        },
        'lectores-tarjetas': {
            name: 'Lectores de Tarjetas',
            category: 'Seguridad Biométrica',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=1200',
            description: 'Lectores de tarjetas RFID, Mifare, iClass y magnéticas para control de acceso y asistencia. Modelos para instalación en pared, sobreponer o empotrar, con salida Wiegand 26/34, RS-485 o TCP/IP. Funcionan con tarjetas de proximidad, llaveros y stickers. Resistentes a intemperie (IP65) para instalación exterior.'
        },
        'sensores-proximidad': {
            name: 'Sensores de Proximidad',
            category: 'Seguridad Biométrica',
            image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0b0f?auto=format&fit=crop&q=80&w=1200',
            description: 'Detectores de presencia y movimiento para automatización de puertas, iluminación y sistemas de alarma. Tecnologías disponibles: infrarrojo pasivo (PIR), microondas, ultrasónico y dual-tecnología para reducir falsas alarmas. Modelos para interior y exterior, con rango de detección de 6 a 30 metros. Salida por relé, Wiegand o protocolo RS-485.'
        },
        'lectores-biometricos': {
            name: 'Lectores Biométricos',
            category: 'Seguridad Biométrica',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=1200',
            description: 'Dispositivos de identificación por huella dactilar, reconocimiento facial 3D, geometría de mano y vena palmar para acceso de alta seguridad. Tiempo de verificación inferior a 1 segundo, FAR < 0.0001% y FRR < 0.1%. Funcionan en condiciones de poca luz y con huellas parciales. Salida Wiegand, RS-485 y TCP/IP. Marcas: ZKTeco, Suprema, HID, Idemia.'
        }
    };

    const prodOverlay = document.getElementById('productDetail');
    const prodBack    = document.getElementById('productDetailBack');
    const prodImg     = document.getElementById('productDetailImg');
    const prodBadge   = document.getElementById('productDetailBadge');
    const prodTitle   = document.getElementById('productDetailTitle');
    const prodDesc    = document.getElementById('productDetailDesc');
    const prodCta     = document.getElementById('productDetailCta');

    function openProduct(slug) {
        const prod = PRODUCTS[slug];
        if (!prod) return;

        prodImg.src           = prod.image;
        prodImg.alt           = prod.name;
        prodBadge.textContent = prod.category;
        prodTitle.textContent = prod.name;
        prodDesc.textContent  = prod.description;

        prodOverlay.classList.add('active');
        prodOverlay.setAttribute('aria-hidden', 'false');
        prodOverlay.scrollTop = 0;
        document.body.style.overflow = 'hidden';

        history.pushState({ product: slug }, '', `#producto/${slug}`);
        lucide.createIcons();
    }

    function closeProduct() {
        prodOverlay.classList.remove('active');
        prodOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        history.pushState(null, '', '#catalogo');
    }

    document.querySelectorAll('[data-product]').forEach(item => {
        item.addEventListener('click', () => openProduct(item.dataset.product));
    });

    if (prodBack) prodBack.addEventListener('click', closeProduct);

    if (prodCta) {
        prodCta.addEventListener('click', (e) => {
            e.preventDefault();
            closeProduct();
            setTimeout(() => {
                const contacto = document.getElementById('contacto');
                if (contacto) {
                    const offsetTop = contacto.getBoundingClientRect().top + window.pageYOffset - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            }, 460);
        });
    }

    // Deep-link: auto-open if URL arrives as #producto/slug
    if (location.hash.startsWith('#producto/')) {
        openProduct(location.hash.replace('#producto/', ''));
    }

    // --- Mobile Menu Toggle ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    let isMenuOpen = false;

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            if (isMenuOpen) {
                mobileMenu.classList.add('active');
                mobileBtn.innerHTML = '<i data-lucide="x"></i>';
            } else {
                mobileMenu.classList.remove('active');
                mobileBtn.innerHTML = '<i data-lucide="menu"></i>';
            }
            lucide.createIcons();
        });

        // Close menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                isMenuOpen = false;
                mobileBtn.innerHTML = '<i data-lucide="menu"></i>';
                lucide.createIcons();
            });
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Scroll Smooth for Anchors ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Offset for fixed navbar
                const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Scroll Reveal Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing to animate only once
                // revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Catalog Tab Filtering ---
    const catalogTabs = document.querySelectorAll('.catalog-tab');
    const catalogCards = document.querySelectorAll('.catalog-category-card');

    function filterCatalog(category) {
        catalogTabs.forEach(tab =>
            tab.classList.toggle('active', tab.dataset.category === category));
        catalogCards.forEach(card => {
            const match = category === 'all' || card.dataset.category === category;
            card.style.display = match ? '' : 'none';
            if (match) {
                requestAnimationFrame(() => {
                    card.classList.remove('visible');
                    requestAnimationFrame(() => card.classList.add('visible'));
                });
            }
        });
        lucide.createIcons();
    }

    catalogTabs.forEach(tab =>
        tab.addEventListener('click', () => filterCatalog(tab.dataset.category)));

    // Cross-links: service cards + footer links with data-filter activate catalog tab
    document.querySelectorAll('[data-filter]').forEach(link => {
        link.addEventListener('click', function () {
            const filter = this.dataset.filter;
            if (filter) setTimeout(() => filterCatalog(filter), 650);
        });
    });

    // --- EmailJS Configuration ---
    // Para cambiar el correo destino, edita RECIPIENT_EMAIL aquí abajo.
    const EMAILJS_CONFIG = {
        PUBLIC_KEY: 'P37qwvkaTioroPFDI',    // Paso 1 de la guía
        SERVICE_ID: 'service_g2539e7',    // Paso 2 de la guía
        TEMPLATE_ID: 'template_z432rx9',   // Paso 3 de la guía
        RECIPIENT_EMAIL: 'jorgeluis.9421450@gmail.com'  // ← Cambia aquí el correo destino
    };

    emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });

    // --- Contact Form Submit ---
    const contactForm = document.getElementById('contactForm');
    const submitBtn = contactForm ? contactForm.querySelector('.submit-btn') : null;

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Remove any previous feedback
            const prevMsg = contactForm.querySelector('.form-feedback');
            if (prevMsg) prevMsg.remove();

            // Loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Enviando…';
            lucide.createIcons();

            const templateParams = {
                from_name: contactForm.nombre.value,
                from_email: contactForm.email.value,
                phone: contactForm.telefono.value || 'No proporcionado',
                message: contactForm.mensaje.value,
                to_email: EMAILJS_CONFIG.RECIPIENT_EMAIL
            };

            emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, templateParams)
                .then(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Enviar Mensaje <i data-lucide="send" style="width:18px;"></i>';
                    lucide.createIcons();

                    const success = document.createElement('div');
                    success.className = 'form-feedback form-success';
                    success.innerHTML = '<i data-lucide="check-circle-2"></i> ¡Mensaje enviado! Un asesor se pondrá en contacto contigo pronto.';
                    contactForm.appendChild(success);
                    lucide.createIcons();

                    contactForm.reset();
                })
                .catch((error) => {
                    console.error('EmailJS error:', error);
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Enviar Mensaje <i data-lucide="send" style="width:18px;"></i>';
                    lucide.createIcons();

                    const errMsg = document.createElement('div');
                    errMsg.className = 'form-feedback form-error';
                    errMsg.innerHTML = '<i data-lucide="alert-circle"></i> Ocurrió un error al enviar. Inténtalo de nuevo o escríbenos directamente.';
                    contactForm.appendChild(errMsg);
                    lucide.createIcons();
                });
        });
    }

});
