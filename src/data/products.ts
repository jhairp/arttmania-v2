export interface Product {
  id: string;
  name: string;
  category: 'poleras' | 'tazas' | 'gorras' | 'regalos' | 'sublimacion' | 'textiles' | 'merchandising';
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  price: number; // in Bolivianos (Bs.)
  unit: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  featured?: boolean;
  badge?: string;
  popularity?: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  techniques: string[];
  minQuantity: number;
  image: string;
  gallery: string[];
  specs: { label: string; value: string }[];
}

export const PRODUCTS: Product[] = [
  {
      id: 'polera-personalizada',
      name: 'Polera Clásica',
      category: 'poleras',
      categoryName: 'Poleras',
      shortDescription: 'Algodón peinado 100% 20/1 de alta suavidad. Estampado en DTF textil de máxima definición y elasticidad.',
      fullDescription: 'Confeccionada con tela de algodón peinado suave de 180 gramos, costuras reforzadas en hombros y cuello rib de alta resistencia. Ideal para marcas personales, promociones o eventos familiares con estampado a todo color sin límite de tintas.',
      price: 65,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 38,
      inStock: true,
      featured: true,
      badge: 'Más Vendido',
      popularity: 100,
      colors: [
        { name: 'Negro Grafito', hex: '#141517' },
        { name: 'Blanco Suave', hex: '#F1F1F1' },
        { name: 'Azul Marino', hex: '#16233B' },
        { name: 'Verde Bosque', hex: '#0B3323' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)', 'Serigrafía', 'Bordado'],
      minQuantity: 1,
      image: '/images/products/polera-personalizada.webp',
      gallery: ['/images/products/polera-personalizada.webp'],
      specs: [
        { label: 'Precios Estándar', value: '65 Bs. uno | 120 Bs. el par | Logos medianos a 38 Bs.' },
        { label: 'Tallas', value: 'S, M, L (Tallas superiores consultar para cotizar)' },
        { label: 'Material', value: '100% Algodón Peinado 20/1 (180 g/m²)' },
        { label: 'Cuello', value: 'Rib de algodón elastano reforzado' }
      ]
    },
  {
      id: 'taza-blanca',
      name: 'Taza 11oz',
      category: 'tazas',
      categoryName: 'Tazas',
      shortDescription: 'Cerámica AAA de alto brillo con polímero uniforme apta para microondas y lavavajillas.',
      fullDescription: 'El clásico indiscutible del merchandising personal y de negocios. Nuestra cerámica grado AAA asegura una blancura pura y un recubrimiento de polímero cristalino que capta hasta el último degradado sin zonas borrosas.',
      price: 20,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 88,
      inStock: true,
      featured: true,
      badge: 'Top Ventas',
      popularity: 99,
      colors: [{ name: 'Blanco Cerámico', hex: '#F7F8FA' }],
      sizes: ['11 Onzas (325 ml)'],
      techniques: ['Sublimación Digital', 'Impresión Boca Abajo / Fondo'],
      minQuantity: 1,
      image: '/images/products/taza-blanca.webp',
      gallery: [
        '/images/products/taza-blanca.webp',
        '/images/products/taza-11oz-bob-esponja.webp'
      ],
      specs: [
        { label: 'Precios', value: '20 Bs. Normal / Estándar | 25 Bs. Impresión hasta el fondo (boca abajo)' },
        { label: 'Capacidad', value: '11 onzas / 325 ml' },
        { label: 'Calidad', value: 'Cerámica Premium AAA' },
        { label: 'Apta para', value: 'Microondas y lavavajillas' }
      ]
    },
  {
      id: 'gorra-trucker',
      name: 'Gorra Trucker',
      category: 'gorras',
      categoryName: 'Gorras',
      shortDescription: 'Frontal acolchado de esponja o twill y malla trasera de alta ventilación con broche plástico snapback.',
      fullDescription: 'La gorra publicitaria más solicitada en ferias y eventos masivos. Su panel frontal plano de poliéster acolchado brinda el lienzo perfecto para estampado full color DTF, sublimación nítida o bordado de alta calidad con costos altamente competitivos.',
      price: 20,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 54,
      inStock: true,
      badge: 'Económica',
      popularity: 98,
      colors: [
        { name: 'Frente Blanco / Malla Negra', hex: '#141518' },
        { name: 'Frente Blanco / Malla Azul', hex: '#0C2D5C' },
        { name: 'Negro Total', hex: '#08090A' }
      ],
      sizes: ['Ajustable (54-60cm)'],
      techniques: ['Sublimación Frente Completa (20 Bs.)', 'Bordado Computarizado (35 Bs.)', 'DTF Textil'],
      minQuantity: 1,
      image: '/images/products/gorra-trucker.webp',
      gallery: [
        '/images/products/gorra-trucker.webp',
        '/images/products/gorra-trucker-argentina-10.webp',
        '/images/products/gorra-trucker-fifa-multicolor.png',
        '/images/products/gorra-trucker-inquisivi-bordada.png',
        '/images/products/gorra-trucker-argentina-azul.webp'
      ],
      specs: [
        { label: 'Precios', value: '20 Bs. Sublimación frente completa | 35 Bs. Bordado computarizado' },
        { label: 'Frontal', value: 'Poliéster acolchado alta densidad' },
        { label: 'Malla', value: 'Red de nylon transpirable' },
        { label: 'Cierre', value: 'Broche plástico snapback de 7 puntos' }
      ]
    },
  {
      id: 'sudadera-hoodie',
      name: 'Canguro con Capucha',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Algodón frizado perchado grueso de 320g, ojalillos metálicos y forro interno suave.',
      fullDescription: 'Sudadera pesada con capucha de doble capa y bolsillo canguro reforzado. Su acabado interior perchado abriga manteniendo la transpirabilidad, garantizando una base inmejorable para estampados DTF o bordado.',
      price: 145,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 31,
      inStock: true,
      featured: true,
      popularity: 97,
      colors: [
        { name: 'Negro Profundo', hex: '#0D0E10' },
        { name: 'Gris Jaspe', hex: '#484B52' },
        { name: 'Azul Petróleo', hex: '#142538' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['DTF Textil', 'Bordado Computarizado'],
      minQuantity: 1,
      image: '/images/products/sudadera-hoodie.webp',
      gallery: ['/images/products/sudadera-hoodie.webp'],
      specs: [
        { label: 'Tela', value: 'Franela de Algodón perchado 320g' },
        { label: 'Capucha', value: 'Doble capa con cordón trenzado' },
        { label: 'Herrajes', value: 'Ojalillos de latón niquelado' }
      ]
    },
  {
      id: 'bolsas-ecologicas',
      name: 'Bolsa de Tocuyo Ecológica',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Lienzo de tocuyo 100% algodón crudo ecológico con asas reforzadas y estampado por sublimación full color.',
      fullDescription: 'Sustituto reutilizable ideal para empaques de tiendas, congresos, ferias y regalos de cortesía. Su tejido resistente de algodón crudo soporta hasta 12 kg de peso.',
      price: 15,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 65,
      inStock: true,
      popularity: 96,
      colors: [
        { name: 'Crudo / Beige Natural', hex: '#E2DACE' },
        { name: 'Negro Lona', hex: '#181A1D' }
      ],
      sizes: ['30 x 28 cm'],
      techniques: ['Sublimación 1 lado (15 Bs.)', 'Sublimación 2 lados (18 Bs.)', 'Serigrafía', 'DTF Textil'],
      minQuantity: 1,
      image: '/images/products/bolsas-ecologicas.webp',
      gallery: [
        '/images/products/bolsas-ecologicas.webp',
        '/images/products/bolsa-tocuyo-bolivia.webp'
      ],
      specs: [
        { label: 'Precios', value: '15 Bs. Sublimado 1 lado | 18 Bs. Sublimado 2 lados' },
        { label: 'Medidas', value: '30 x 28 cm' },
        { label: 'Tejido', value: 'Tocuyo 100% Algodón crudo ecológico' },
        { label: 'Asas', value: 'Cinta de algodón reforzada en X' },
        { label: 'Capacidad de carga', value: 'Hasta 12 kg' }
      ]
    },
  {
      id: 'taza-magica',
      name: 'Taza Mágica',
      category: 'tazas',
      categoryName: 'Tazas',
      shortDescription: 'Negra mate en frío; al verter líquido caliente revela el diseño oculto a todo color.',
      fullDescription: 'Sorprende a tus clientes o seres queridos con este efecto visual cautivador. En reposo es una elegante taza negro mate; basta con agregar café o té caliente para que la capa termosensible se aclare y muestre tu arte.',
      price: 35,
      unit: 'unidad',
      rating: 5.0,
      reviewsCount: 64,
      inStock: true,
      featured: true,
      badge: 'Efecto Mágico',
      popularity: 95,
      colors: [{ name: 'Negro Termosensible', hex: '#161719' }],
      sizes: ['11 Onzas (325 ml)'],
      techniques: ['Sublimación Termosensible'],
      minQuantity: 1,
      image: '/images/products/taza-magica.webp',
      gallery: ['/images/products/taza-magica.webp'],
      specs: [
        { label: 'Acabado', value: 'Negro Satinado / Mate' },
        { label: 'Mecanismo', value: 'Pigmento termocrómico reactivo a >45°C' },
        { label: 'Cuidados', value: 'Lavar con esponja suave' }
      ]
    },
  {
      id: 'polera-oversize',
      name: 'Polera Oversize',
      category: 'poleras',
      categoryName: 'Poleras',
      shortDescription: 'Corte amplio drop-shoulder en algodón premium de 240g con cuello grueso de 3cm.',
      fullDescription: 'La silueta moderna favorita de las marcas urbanas. Algodón pesado de calidad superior con caída estructurada y hombro caído, perfecta para colecciones de autor y merch de creadores.',
      price: 85,
      unit: 'unidad',
      rating: 5.0,
      reviewsCount: 42,
      inStock: true,
      featured: true,
      badge: 'Tendencia',
      popularity: 94,
      colors: [
        { name: 'Negro Lavado', hex: '#1C1D20' },
        { name: 'Gris Carbón', hex: '#2B2E32' },
        { name: 'Crema Off-White', hex: '#EAE6DF' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['DTF Textil', 'Serigrafía al agua'],
      minQuantity: 1,
      image: '/images/products/polera-oversize.webp',
      gallery: ['/images/products/polera-oversize.webp'],
      specs: [
        { label: 'Gramaje', value: '240 g/m² Heavyweight' },
        { label: 'Corte', value: 'Boxy / Drop Shoulder' },
        { label: 'Cuello', value: 'Rib tubular de 3.2 cm' }
      ]
    },
  {
      id: 'taza-asa-corazon',
      name: 'Taza con Asa de Corazón',
      category: 'tazas',
      categoryName: 'Tazas',
      shortDescription: 'Cerámica blanca de alto brillo con asa ergonómica en forma de corazón. Sublimación full color brillante.',
      fullDescription: 'La taza perfecta para fechas especiales, aniversarios, San Valentín y detalles de pareja. Su asa modelada en forma de corazón le da un toque único y romántico, con acabado cerámico grado AAA apto para microondas y lavavajillas.',
      price: 30,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 42,
      inStock: true,
      featured: true,
      badge: 'Especial Parejas',
      popularity: 93,
      colors: [{ name: 'Blanco Cerámico', hex: '#FFFFFF' }],
      sizes: ['11 Onzas (325 ml)'],
      techniques: ['Sublimación Digital'],
      minQuantity: 1,
      image: '/images/products/taza-asa-corazon.webp',
      gallery: [
        '/images/products/taza-asa-corazon.webp',
        '/images/products/taza-asa-corazon-pareja.png'
      ],
      specs: [
        { label: 'Precio', value: '30 Bs. con sublimación personalizada' },
        { label: 'Capacidad', value: '11 onzas / 325 ml' },
        { label: 'Asa', value: 'Forma de corazón ergonómica' },
        { label: 'Calidad', value: 'Cerámica AAA alto brillo' },
        { label: 'Apta para', value: 'Microondas y lavavajillas' }
      ]
    },
  {
      id: 'gorra-clasica-curva',
      name: 'Gorra Clásica Curva de Gabardina',
      category: 'gorras',
      categoryName: 'Gorras',
      shortDescription: 'Gorra de gabardina pesada de 6 paneles estructurados con visera curva preformada y broche regulable.',
      fullDescription: 'La silueta clásica tipo béisbol confeccionada en drill de algodón de alta resistencia. Su copa estructurada y visera curva ofrecen un ajuste ergonómico superior, excelente tanto para bordado computarizado en relieve como para estampados en DTF textil de alta precisión.',
      price: 28,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 47,
      inStock: true,
      badge: 'Calidad Premium',
      popularity: 92,
      colors: [
        { name: 'Negro Grafito', hex: '#111215' }
      ],
      sizes: ['Ajustable (54-60cm)'],
      techniques: ['DTF Textil (28 Bs.)', 'Bordado Computarizado (35 Bs.)'],
      minQuantity: 1,
      image: '/images/products/gorra-clasica-negra.png',
      gallery: [
        '/images/products/gorra-clasica-negra.png',
        '/images/products/gorra-clasica-morenada.webp',
        '/images/products/gorra-clasica-nbm.png'
      ],
      specs: [
        { label: 'Precios', value: '28 Bs. DTF Textil | 35 Bs. Bordado computarizado' },
        { label: 'Tejido', value: 'Gabardina Drill 100% Algodón pesada' },
        { label: 'Estructura', value: '6 paneles con ojales bordados de ventilación' },
        { label: 'Visera', value: 'Curva rígida con costuras reforzadas' }
      ]
    },
  {
      id: 'termos',
      name: 'Termo de Acero',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Mantiene bebidas frías por 24 horas y calientes por 12 horas. Tapa hermética y grabado láser o DTF UV.',
      fullDescription: 'Termo metálico de alta gama de 500ml construido en acero quirúrgico 304 libre de BPA con aislamiento al vacío de doble pared. Su exterior negro mate recibe grabado láser plateado brillante o transfer DTF UV a color con relieve.',
      price: 65,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 47,
      inStock: true,
      featured: true,
      popularity: 91,
      colors: [
        { name: 'Negro Mate', hex: '#141517' },
        { name: 'Plata Acero', hex: '#C6C8CB' },
        { name: 'Azul Noche', hex: '#16233B' }
      ],
      sizes: ['500 ml', '750 ml'],
      techniques: ['Grabado Láser', 'DTF UV', 'Sublimación'],
      minQuantity: 1,
      image: '/images/products/termos.webp',
      gallery: ['/images/products/termos.webp'],
      specs: [
        { label: 'Material', value: 'Acero Inoxidable 18/8 grado alimenticio' },
        { label: 'Aislamiento', value: 'Doble pared al vacío ThermalShield' },
        { label: 'Capacidad', value: '500 ml' }
      ]
    },
  {
      id: 'almohada-manta-convertible',
      name: 'Almohada Manta Convertible 2 en 1',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Cojín plegable con cremallera y asa de felpa que al abrirse se transforma en una sábana/manta térmica.',
      fullDescription: 'Innovador producto 2 en 1 ideal para viajes, dormitorios infantiles, salas de estar y regalos premium. Cuando está cerrada funciona como un suave cojín decorativo con práctica asa afelpada; al abrir el cierre perimetral se transforma en una amplia sábana/manta térmica abrigada y suave al tacto con estampado personalizado.',
      price: 120,
      unit: 'unidad',
      rating: 5.0,
      reviewsCount: 19,
      inStock: true,
      featured: true,
      badge: 'Novedad 2 en 1',
      popularity: 90,
      colors: [
        { name: 'Blanco Suave / Textura Nieve', hex: '#FAF9F6' },
        { name: 'Verde Tejido', hex: '#A3B18A' }
      ],
      sizes: ['Cojín 40x40 cm / Sábana 110x150 cm'],
      techniques: ['Sublimación Personalizada', 'Confección Textil'],
      minQuantity: 1,
      image: '/images/products/almohada-manta-blanca.webp',
      gallery: [
        '/images/products/almohada-manta-blanca.webp',
        '/images/products/almohada-manta-osito.webp',
        '/images/products/manta-texturizada-blanca.png',
        '/images/products/manta-texturizada-osito.webp'
      ],
      specs: [
        { label: 'Precio', value: '120 Bs. sublimado personalizado' },
        { label: 'Funcionalidad', value: 'Almohada que al abrir el cierre se convierte en sábana/manta' },
        { label: 'Cojín cerrado', value: '40 x 40 cm con asa de felpa incorporada' },
        { label: 'Sábana abierta', value: '110 x 150 cm con relieve texturizado térmico' },
        { label: 'Estampado', value: 'Sublimación fotográfica full print que no destiñe' }
      ]
    },
  {
      id: 'uniformes-empresariales',
      name: 'Polo Piqué',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Tejido piqué 60% algodón 40% poliéster que no encoge ni desteñe con bordado en pecho.',
      fullDescription: 'Prenda institucional diseñada para uso intensivo en oficinas, sucursales bancarias y fuerzas de ventas. Cuello y puños tejidos que mantienen su forma tras cientos de ciclos de lavado.',
      price: 70,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 39,
      inStock: true,
      popularity: 89,
      colors: [
        { name: 'Grafito Corporativo', hex: '#26292E' },
        { name: 'Azul Marino', hex: '#121D30' },
        { name: 'Blanco Óptico', hex: '#F5F5F7' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['Bordado Computarizado', 'DTF Textil'],
      minQuantity: 6,
      image: '/images/products/uniformes-empresariales.webp',
      gallery: ['/images/products/uniformes-empresariales.webp'],
      specs: [
        { label: 'Tejido', value: 'Piqué peinado 220 g/m²' },
        { label: 'Botones', value: '3 botones nacarados al tono' },
        { label: 'Corte', value: 'Regular Fit para dama y varón' }
      ]
    },
  {
      id: 'poleron-crewneck',
      name: 'Sudadera Cuello Redondo',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Franela de algodón perchado 280g con interior suave y puños acanalados. Perfecto para bordado y DTF.',
      fullDescription: 'Sudadera sin capucha confeccionada en algodón perchado premium con interior afelpado térmico de gran confort. Cuello redondo reforzado con rib 2x1 y costuras overlock de cuatro hilos. Prenda favorita para promociones estudiantiles y merch corporativo minimalista.',
      price: 110,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 32,
      inStock: true,
      featured: true,
      badge: 'Popular',
      popularity: 88,
      colors: [
        { name: 'Negro Profundo', hex: '#0D0E10' },
        { name: 'Gris Melange', hex: '#63676E' },
        { name: 'Azul Marino', hex: '#162235' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['DTF Textil', 'Bordado Computarizado', 'Serigrafía'],
      minQuantity: 6,
      image: '/images/products/poleron-crewneck.webp',
      gallery: ['/images/products/poleron-crewneck.webp'],
      specs: [
        { label: 'Composición', value: '70% Algodón / 30% Poliéster Perchado' },
        { label: 'Gramaje', value: '280 g/m² térmico' },
        { label: 'Acabados', value: 'Puños y basta en rib elástico reforzado' }
      ]
    },
  {
      id: 'almohadas',
      name: 'Cojín Personalizado',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Funda desmontable con cremallera oculta en tela lino o satén con relleno de fibra siliconada.',
      fullDescription: 'Cojín cuadrado de 40x40 cm ideal para salas de espera, habitaciones temáticas o regalos corporativos. Su cremallera oculta facilita el lavado de la funda sin dañar el estampado.',
      price: 45,
      unit: 'unidad',
      rating: 4.7,
      reviewsCount: 26,
      inStock: true,
      popularity: 87,
      colors: [
        { name: 'Lino Natural', hex: '#DDD6CC' },
        { name: 'Blanco Satén', hex: '#F2F2F2' }
      ],
      sizes: ['40 x 40 cm'],
      techniques: ['Sublimación Full Color'],
      minQuantity: 1,
      image: '/images/products/almohadas.webp',
      gallery: ['/images/products/almohadas.webp'],
      specs: [
        { label: 'Funda', value: 'Poliéster tipo lino / satén con cremallera' },
        { label: 'Relleno', value: 'Fibra hueca siliconada hipoalergénica' }
      ]
    },
  {
      id: 'taza-enlozada-vintage',
      name: 'Taza Peltre Vintage Enlozada',
      category: 'tazas',
      categoryName: 'Tazas',
      shortDescription: 'Jarrito enlozado de acero esmaltado con borde plateado. Estilo retro campestre y corporativo de alta durabilidad.',
      fullDescription: 'Taza enlozada metálica de estilo peltre/vintage con borde de acero inoxidable pulido. Resistente a golpes, caídas y uso en exteriores o campamentos. Perfecta para eventos institucionales, ferias mineras, entidades bancarias y marcas que buscan una estética rústica.',
      price: 45,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 35,
      inStock: true,
      badge: 'Premium Vintage',
      popularity: 86,
      colors: [
        { name: 'Blanco Enlozado con Borde Metálico', hex: '#F5F5F7' }
      ],
      sizes: ['10 Onzas (300 ml)'],
      techniques: ['Sublimación Digital'],
      minQuantity: 1,
      image: '/images/products/taza-enlozada-blanca.webp',
      gallery: [
        '/images/products/taza-enlozada-blanca.webp',
        '/images/products/taza-enlozada-jornada-monetaria.webp'
      ],
      specs: [
        { label: 'Precio', value: '45 Bs. sublimado full color' },
        { label: 'Material', value: 'Acero esmaltado / peltre blanco' },
        { label: 'Borde', value: 'Acero inoxidable pulido' },
        { label: 'Capacidad', value: '10 onzas / 300 ml' },
        { label: 'Resistencia', value: 'A prueba de caídas y uso en exteriores' }
      ]
    },
  {
      id: 'llavero-cojin',
      name: 'Llavero Mini Cojín Personalizado',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Mini almohadilla acolchada de tela sublimada con ojal metálico y anilla reforzada. Mínimo 1 docena.',
      fullDescription: 'Souvenir publicitario suave y llamativo. Fabricado en microfibra sublimada por ambas caras, relleno de vellón siliconado esponjoso con ojal metálico inoxidable y arandela plana para llaves, mochilas o carteras.',
      price: 7,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 52,
      inStock: true,
      badge: 'Mínimo Docena',
      popularity: 85,
      colors: [
        { name: 'Blanco Sublimable', hex: '#FFFFFF' },
        { name: 'Amarillo Pastel', hex: '#FFE066' },
        { name: 'Beige Arena', hex: '#EADBC8' }
      ],
      sizes: ['7 x 7 cm'],
      techniques: ['Sublimación Full Color'],
      minQuantity: 12,
      image: '/images/products/llavero-cojin-blanco.webp',
      gallery: [
        '/images/products/llavero-cojin-blanco.webp',
        '/images/products/llavero-cojin-productiva.webp',
        '/images/products/llavero-cojin-personajes.webp'
      ],
      specs: [
        { label: 'Precio', value: '7 Bs. por unidad (Mínimo: 1 docena / 12 uds)' },
        { label: 'Medidas', value: '7 x 7 cm acolchado' },
        { label: 'Herraje', value: 'Ojal metálico remachado con anilla para llaves' },
        { label: 'Relleno', value: 'Fibra de vellón siliconado anti-deformación' }
      ]
    },
  {
      id: 'credenciales',
      name: 'Credencial PVC + Cinta',
      category: 'merchandising',
      categoryName: 'Merchandising Empresarial',
      shortDescription: 'PVC rígido calibre 30 mil con impresión fotográfica doble cara y cinta colgante sublimada.',
      fullDescription: 'Solución integral de identificación corporativa para personal, accesos a plantas y eventos. Resiste agua, alcohol y fricción diaria sin desgastarse.',
      price: 22,
      unit: 'unidad',
      rating: 5.0,
      reviewsCount: 53,
      inStock: true,
      popularity: 84,
      colors: [{ name: 'Lanyard Personalizado Full Color', hex: '#0759E8' }],
      sizes: ['Tarjeta 8.5 x 5.4 cm + Cinta 2 cm x 90 cm'],
      techniques: ['Sublimación en Cinta + Impresión Térmica PVC'],
      minQuantity: 12,
      image: '/images/products/credenciales.webp',
      gallery: ['/images/products/credenciales.webp'],
      specs: [
        { label: 'Tarjeta', value: 'PVC laminado termo-fusionado 0.76 mm' },
        { label: 'Lanyard', value: 'Cinta satinada con mosquetón niquelado' },
        { label: 'Opciones', value: 'Código QR, código de barras, perforación oval' }
      ]
    },
  {
      id: 'polera-deportiva',
      name: 'Polera Deportiva',
      category: 'poleras',
      categoryName: 'Poleras',
      shortDescription: 'Tejido técnico microperforado de secado rápido con protección UV y sublimación full print.',
      fullDescription: 'Prenda deportiva de alto rendimiento fabricada en microfibra poliéster con tecnología de dispersión de humedad. Sublimada con colores vivos que nunca se destiñen ni pierden brillo con el sudor o lavados intensos.',
      price: 55,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 24,
      inStock: true,
      featured: true,
      popularity: 83,
      colors: [
        { name: 'Negro / Azul', hex: '#0F1A2C' },
        { name: 'Verde Deportivo', hex: '#00A878' },
        { name: 'Gris Plata', hex: '#8E9297' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['Sublimación', 'Vinil Textil'],
      minQuantity: 6,
      image: '/images/products/polera-deportiva.webp',
      gallery: ['/images/products/polera-deportiva.webp'],
      specs: [
        { label: 'Composición', value: '100% Microfibra Dry-Fit' },
        { label: 'Propiedades', value: 'Transpirable, anti-bacterial' },
        { label: 'Técnica', value: 'Sublimación digital total' }
      ]
    },
  {
      id: 'cojin-redondo',
      name: 'Cojín Redondo Personalizado',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Cojín circular de 30 cm de diámetro en tela microfibra suave con relleno esponjoso de fibra siliconada.',
      fullDescription: 'Cojín decorativo en formato redondo, ideal para obsequios del Día de la Madre, cumpleaños, celebraciones y recuerdos especiales. Estampado a todo color con sublimación digital que penetra la fibra sin dejar textura plástica.',
      price: 15,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 41,
      inStock: true,
      badge: 'Económico',
      popularity: 82,
      colors: [{ name: 'Blanco Suave', hex: '#FAF9F6' }],
      sizes: ['30 cm diámetro'],
      techniques: ['Sublimación Full Color'],
      minQuantity: 1,
      image: '/images/products/cojin-redondo-blanco.webp',
      gallery: [
        '/images/products/cojin-redondo-blanco.webp',
        '/images/products/cojin-redondo-mama.webp'
      ],
      specs: [
        { label: 'Precio', value: '15 Bs. por unidad' },
        { label: 'Diámetro', value: '30 cm' },
        { label: 'Tela', value: 'Microfibra suave de alta densidad' },
        { label: 'Relleno', value: 'Fibra hueca siliconada hipoalergénica' }
      ]
    },
  {
      id: 'gorras',
      name: 'Gorra Snapback',
      category: 'gorras',
      categoryName: 'Gorras',
      shortDescription: 'Corona alta armada con entretela dura, visera plana o semi-curva y bordado 3D de alto relieve.',
      fullDescription: 'Gorra estilo premium con cierre de plástico regulable a presión, ojales bordados para ventilación y banda interior anti-sudor. Soporta bordado plano, relieve 3D puff o parches de cuero grabados a láser.',
      price: 50,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 52,
      inStock: true,
      popularity: 81,
      colors: [
        { name: 'Negro / Visera Negra', hex: '#141517' },
        { name: 'Negro / Visera Verde', hex: '#00A878' },
        { name: 'Azul Marino', hex: '#0E1E38' }
      ],
      sizes: ['Ajustable (Snapback)'],
      techniques: ['Bordado 3D', 'Parche Láser', 'DTF Textil'],
      minQuantity: 6,
      image: '/images/products/gorras.webp',
      gallery: ['/images/products/gorras.webp'],
      specs: [
        { label: 'Paneles', value: '6 paneles estructurados' },
        { label: 'Material', value: 'Twill de algodón acrílico' },
        { label: 'Cierre', value: 'Broche regulable de 7 puntos' }
      ]
    },
  {
      id: 'placa-metalica',
      name: 'Placa Metálica Decorativa',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Lámina de aluminio sublimable de alto brillo con esquinas redondeadas y orificio superior para colgar.',
      fullDescription: 'Placa metálica rígida de aluminio con tratamiento de polímero brillante que resalta colores con máxima saturación, contraste y nitidez fotográfica. Excelente para carteles decorativos de anime, películas, placas conmemorativas, reconocimientos o señalética exclusiva.',
      price: 20,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 38,
      inStock: true,
      popularity: 80,
      colors: [{ name: 'Aluminio Blanco Brillante', hex: '#F0F2F5' }],
      sizes: ['15 x 20 cm'],
      techniques: ['Sublimación HD'],
      minQuantity: 1,
      image: '/images/products/placa-metalica-blanca.webp',
      gallery: [
        '/images/products/placa-metalica-blanca.webp',
        '/images/products/placa-metalica-anime.webp'
      ],
      specs: [
        { label: 'Precio', value: '20 Bs. sublimado full color' },
        { label: 'Material', value: 'Aluminio esmaltado sublimable ultra brillante' },
        { label: 'Medidas', value: '15 x 20 cm' },
        { label: 'Fijación', value: 'Orificio central superior para colgar' },
        { label: 'Bordes', value: 'Esquinas redondeadas de seguridad' }
      ]
    },
  {
      id: 'lapiceros',
      name: 'Bolígrafo Metálico',
      category: 'merchandising',
      categoryName: 'Merchandising Empresarial',
      shortDescription: 'Cuerpo metálico negro mate con clip plateado cromado y grabado láser de alta precisión.',
      fullDescription: 'Instrumento de escritura de peso equilibrado y tinta gel fluida de secado rápido. Al grabarse a láser, la capa exterior revela el metal plateado subyacente con un brillo impecable.',
      price: 18,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 78,
      inStock: true,
      featured: true,
      popularity: 79,
      colors: [
        { name: 'Negro Mate / Cromo', hex: '#161719' },
        { name: 'Azul Noche / Plata', hex: '#15243C' },
        { name: 'Plata Satinado', hex: '#C6C8CB' }
      ],
      sizes: ['Estándar 14 cm'],
      techniques: ['Grabado Láser de Fibra', 'Tampografía'],
      minQuantity: 25,
      image: '/images/products/lapiceros.webp',
      gallery: ['/images/products/lapiceros.webp'],
      specs: [
        { label: 'Cuerpo', value: 'Aluminio anodizado y latón' },
        { label: 'Tinta', value: 'Carga metálica tipo Parker gel negro 0.7mm' },
        { label: 'Mecanismo', value: 'Retráctil por pulsador o giro' }
      ]
    },
  {
      id: 'tomatodos',
      name: 'Tomatodo Deportivo',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Botella ligera de 600ml con tapa de rosca a prueba de fugas y gancho mosquetón.',
      fullDescription: 'La compañera ideal para gimnasios, paseos de colegio y eventos deportivos al aire libre. Su cuerpo cilíndrico de aluminio permite estampados perimetrales continuos 360 grados.',
      price: 45,
      unit: 'unidad',
      rating: 4.7,
      reviewsCount: 22,
      inStock: true,
      popularity: 78,
      colors: [
        { name: 'Blanco Brillante', hex: '#F7F8FA' },
        { name: 'Aluminio Plata', hex: '#B5B9BE' }
      ],
      sizes: ['600 ml'],
      techniques: ['Sublimación 360°'],
      minQuantity: 3,
      image: '/images/products/tomatodos.webp',
      gallery: ['/images/products/tomatodos.webp'],
      specs: [
        { label: 'Material', value: 'Aluminio anodizado ultraligero' },
        { label: 'Accesorios', value: 'Tapa rosca con junta de silicona y mosquetón' },
        { label: 'Capacidad', value: '600 ml' }
      ]
    },
  {
      id: 'bolsita-lona-lazo',
      name: 'Bolsita Souvenir con Lazo Dorado',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Bolsita de lienzo de algodón / lona con cordón dorado de ajuste y sublimación a todo color. Mínimo 12 unidades.',
      fullDescription: 'Delicado saquito de recuerdos para bodas, bautizos, primeras comuniones, baby showers y eventos sociales. Confeccionada en tela de lienzo crudo suave con ojales metálicos y cinta dorada brillante que frunce la boca con elegancia.',
      price: 2.5,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 68,
      inStock: true,
      badge: 'Super Precio',
      popularity: 77,
      colors: [{ name: 'Lienzo Crudo Natural', hex: '#F4EFEA' }],
      sizes: ['12 x 15 cm'],
      techniques: ['Sublimación Digital'],
      minQuantity: 12,
      image: '/images/products/bolsita-lona-lazo-blanca.webp',
      gallery: [
        '/images/products/bolsita-lona-lazo-blanca.webp',
        '/images/products/bolsita-lona-lazo-boda.webp'
      ],
      specs: [
        { label: 'Precio', value: '2.50 Bs. por unidad (Mínimo: 1 docena / 12 uds)' },
        { label: 'Medidas', value: '12 x 15 cm' },
        { label: 'Cierre', value: 'Lazo y cinta de cordón dorado satinado' },
        { label: 'Tejido', value: 'Lienzo de algodón ecológico transpirable' }
      ]
    },
  {
      id: 'caja-regalo-presentacion',
      name: 'Caja de Regalo y Presentación Plana',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Caja tipo pizza de cartulina microcorrugada rígida con lazo de satén, vinil decorativo, sublimado y stickers.',
      fullDescription: 'Elegante empaque de presentación plana de gran impacto visual. Diseñada para proyectos de grado, tesis de titulación, kits corporativos y regalos ejecutivos. Incluye lazo de satén bicolor y personalización a medida con vinil troquelado, placa sublimada o stickers brillantes.',
      price: 25,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 22,
      inStock: true,
      popularity: 76,
      colors: [{ name: 'Blanco Brillante', hex: '#FFFFFF' }],
      sizes: ['32 x 32 x 5 cm'],
      techniques: ['Vinil Decorativo', 'Sublimado', 'Stickers Personalizados'],
      minQuantity: 1,
      image: '/images/products/caja-regalo-blanca.webp',
      gallery: [
        '/images/products/caja-regalo-blanca.webp',
        '/images/products/caja-regalo-unandes.webp'
      ],
      specs: [
        { label: 'Precio', value: '25 Bs. con personalización completa' },
        { label: 'Medidas', value: '32 x 32 x 5 cm' },
        { label: 'Acabados', value: 'Lazo de satén fino + rotulación en vinil / sticker' },
        { label: 'Uso ideal', value: 'Proyectos de grado universitarios, regalos y eventos VIP' }
      ]
    },
  {
      id: 'taza-colores',
      name: 'Taza Bicolor',
      category: 'tazas',
      categoryName: 'Tazas',
      shortDescription: 'Exterior blanco brillante con asa e interior esmaltados en colores vivos a elección.',
      fullDescription: 'Añade un toque de contraste alineado con la paleta de tu logotipo corporativo. El interior esmaltado aporta sofisticación y resalta sobre cualquier escritorio de trabajo.',
      price: 28,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 35,
      inStock: true,
      popularity: 75,
      colors: [
        { name: 'Interior Verde', hex: '#00A878' },
        { name: 'Interior Azul', hex: '#0759E8' },
        { name: 'Interior Magenta', hex: '#E600A9' },
        { name: 'Interior Amarillo', hex: '#F5B800' },
        { name: 'Interior Negro', hex: '#141517' }
      ],
      sizes: ['11 Onzas (325 ml)'],
      techniques: ['Sublimación Digital'],
      minQuantity: 1,
      image: '/images/products/taza-colores.webp',
      gallery: ['/images/products/taza-colores.webp'],
      specs: [
        { label: 'Capacidad', value: '11 onzas / 325 ml' },
        { label: 'Esmalte interno', value: 'Cerámica vitrificada de color' }
      ]
    },
  {
      id: 'taza-vintage-relieve',
      name: 'Taza Vintage con Relieve Floral',
      category: 'tazas',
      categoryName: 'Tazas',
      shortDescription: 'Cerámica blanca de colección con relieve perimetral tallado y elegante asa curvada de estilo victoriano.',
      fullDescription: 'Una pieza de alta gama pensada para amantes del buen café y vajillas con distinción. Presenta un delicado patrón floral y geométrico en relieve sobre la corona superior y un asa estilizada, ideal para cafeterías de especialidad, obsequios ejecutivos o frases inspiradoras.',
      price: 35,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 29,
      inStock: true,
      popularity: 74,
      colors: [{ name: 'Blanco Porcelana', hex: '#FAF9F6' }],
      sizes: ['10 Onzas (300 ml)'],
      techniques: ['Sublimación', 'Estampado Vitrificable'],
      minQuantity: 1,
      image: '/images/products/taza-vintage-relieve.png',
      gallery: [
        '/images/products/taza-vintage-relieve.png',
        '/images/products/taza-vintage-mensaje-cafetero.webp'
      ],
      specs: [
        { label: 'Precio', value: '35 Bs. con estampado personalizado' },
        { label: 'Diseño', value: 'Relieve geométrico floral tallado en boca' },
        { label: 'Asa', value: 'Curva estilizada tipo clásico victoriano' },
        { label: 'Capacidad', value: '10 onzas / 300 ml' },
        { label: 'Material', value: 'Cerámica vitrificada de alta densidad' }
      ]
    },
  {
      id: 'polera-manga-larga',
      name: 'Polera Manga Larga',
      category: 'poleras',
      categoryName: 'Poleras',
      shortDescription: 'Algodón 100% 20/1 con puños rib elásticos. Excelente para media estación y uniformes de personal.',
      fullDescription: 'Prenda clásica de alta rotación para promociones de invierno y uniformes de trabajo diurno. Tela de algodón peinado suave de 180 gramos con refuerzo de hombro a hombro y puños acanalados que mantienen la manga en su lugar.',
      price: 75,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 33,
      inStock: true,
      popularity: 73,
      colors: [
        { name: 'Negro Grafito', hex: '#141517' },
        { name: 'Blanco Suave', hex: '#F1F1F1' },
        { name: 'Azul Marino', hex: '#16233B' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['DTF Textil', 'Serigrafía', 'Bordado'],
      minQuantity: 6,
      image: '/images/products/polera-manga-larga.webp',
      gallery: ['/images/products/polera-manga-larga.webp'],
      specs: [
        { label: 'Material', value: '100% Algodón Peinado 20/1' },
        { label: 'Gramaje', value: '180 g/m²' },
        { label: 'Mangas', value: 'Puños con rib de algodón elastano' }
      ]
    },
  {
      id: 'mousepads',
      name: 'Mousepad Gamer',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Superficie de tela micro-texturizada con base de goma antideslizante y bordes cosidos reforzados.',
      fullDescription: 'Disponible en tamaño estándar de oficina o tapete extendido para teclado y mouse de 90x40 cm. Deslizamiento suave de baja fricción y base de caucho natural que no se mueve de su lugar.',
      price: 40,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 56,
      inStock: true,
      popularity: 72,
      colors: [{ name: 'Borde Negro', hex: '#121315' }],
      sizes: ['Estándar 22x18 cm', 'XL Gamer 80x30 cm', 'XXL Desk Mat 90x40 cm'],
      techniques: ['Sublimación HD'],
      minQuantity: 1,
      image: '/images/products/mousepads.webp',
      gallery: ['/images/products/mousepads.webp'],
      specs: [
        { label: 'Espesor', value: '3 mm y 4 mm' },
        { label: 'Superficie', value: 'Microfibra Speed/Control' },
        { label: 'Borde', value: 'Overlock anti-deshilachado' }
      ]
    },
  {
      id: 'bolsas-corporativas',
      name: 'Bolsa Corporativa',
      category: 'merchandising',
      categoryName: 'Merchandising Empresarial',
      shortDescription: 'Papel couché pesado de 250g con plastificado mate, asas de cinta grosgrain y detalles en foil plata.',
      fullDescription: 'La presentación final que merece tu marca. Diseñada para entregas VIP, joyería, indumentaria o conferencias de negocios de alto nivel.',
      price: 16,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 29,
      inStock: true,
      popularity: 71,
      colors: [
        { name: 'Negro Mate / Foil Plata', hex: '#141517' },
        { name: 'Blanco / Foil Oro', hex: '#F5F5F7' }
      ],
      sizes: ['Chica (18x22 cm)', 'Mediana (26x32 cm)', 'Grande (35x40 cm)'],
      techniques: ['Foil Metálico (Hot Stamping)', 'Serigrafía UV'],
      minQuantity: 50,
      image: '/images/products/bolsas-corporativas.webp',
      gallery: ['/images/products/bolsas-corporativas.webp'],
      specs: [
        { label: 'Material', value: 'Papel couché 250g con cartón de refuerzo en base y boca' },
        { label: 'Asas', value: 'Cinta de raso o grosgrain de 2.5 cm' }
      ]
    },
  {
      id: 'cortavientos-windbreaker',
      name: 'Chaqueta Cortavientos',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Tela taslán microfibra repelente al agua con forro interior de malla transpirable y capucha oculta.',
      fullDescription: 'Chaqueta liviana para protección contra viento y lluvia ligera, diseñada para equipos de entrega, staff deportivo y personal móvil. Incluye cintura y capucha con tensores elásticos regulables y cierres sellados.',
      price: 125,
      unit: 'unidad',
      rating: 4.7,
      reviewsCount: 22,
      inStock: true,
      popularity: 70,
      colors: [
        { name: 'Negro / Grafito', hex: '#111215' },
        { name: 'Azul Rey', hex: '#0B3A82' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['Bordado Computarizado', 'DTF Textil', 'Vinil Reflectivo'],
      minQuantity: 6,
      image: '/images/products/cortavientos-windbreaker.webp',
      gallery: ['/images/products/cortavientos-windbreaker.webp'],
      specs: [
        { label: 'Exterior', value: 'Taslán 100% poliéster repelente' },
        { label: 'Forro', value: 'Malla transpirable dry-mesh' },
        { label: 'Ajuste', value: 'Cordón elástico con stopper en basta' }
      ]
    },
  {
      id: 'llaveros-mdf',
      name: 'Llavero en MDF',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Madera MDF de 3mm con corte de silueta personalizada, argolla de cadena y grabado indeleble.',
      fullDescription: 'Fabricamos llaveros con la forma exacta de tu logotipo, vehículo o mascota corporativa. El corte láser sella los bordes con un tono tostado rústico y el grabado quema la madera con precisión milimétrica.',
      price: 8,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 46,
      inStock: true,
      popularity: 69,
      colors: [
        { name: 'MDF Natural', hex: '#B8976C' },
        { name: 'MDF Laqueado Negro', hex: '#222427' }
      ],
      sizes: ['5 cm promedio'],
      techniques: ['Corte Láser CNC', 'Grabado Láser', 'Impresión UV'],
      minQuantity: 12,
      image: '/images/products/llaveros-mdf.webp',
      gallery: ['/images/products/llaveros-mdf.webp'],
      specs: [
        { label: 'Espesor', value: '3.0 mm' },
        { label: 'Argolla', value: 'Cadena con eslabón reforzado de 25 mm' },
        { label: 'Personalización', value: 'Grabado a una o dos caras' }
      ]
    },
  {
      id: 'envase-termico-espuma',
      name: 'Envase Térmico de Espuma para Alimentos',
      category: 'merchandising',
      categoryName: 'Merchandising Empresarial',
      shortDescription: 'Caja térmica tipo concha de plastofor de alta densidad con serigrafía a un solo color. Mínimo 100 unidades.',
      fullDescription: 'Empaque térmico desechable para alimentos calientes o fríos, indispensable en eventos festivos, prestes mayores, bodas folclóricas, aniversarios de fraternidades y servicios gastronómicos. Personalizado con serigrafía nítida de 1 color.',
      price: 7,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 30,
      inStock: true,
      badge: 'Mínimo 100 Uds',
      popularity: 68,
      colors: [{ name: 'Blanco Espuma', hex: '#FFFFFF' }],
      sizes: ['Estándar 20 x 20 x 8 cm'],
      techniques: ['Serigrafía a 1 color'],
      minQuantity: 100,
      image: '/images/products/envase-espuma-blanco.webp',
      gallery: [
        '/images/products/envase-espuma-blanco.webp',
        '/images/products/envase-espuma-preste.webp'
      ],
      specs: [
        { label: 'Precio', value: '7 Bs. la unidad (Pedido mínimo: 100 unidades)' },
        { label: 'Impresión', value: 'Serigrafía personalizada a 1 color en tapa' },
        { label: 'Material', value: 'Poliestireno expandido térmico higiénico' },
        { label: 'Cierre', value: 'Pestaña de encaje a presión tipo concha' }
      ]
    },
  {
      id: 'portarretratos',
      name: 'Portarretrato de Roca',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Laja de roca sedimentaria chiseled con bordes rústicos y cara pulida de alto brillo.',
      fullDescription: 'Cada pieza es única gracias a sus bordes fracturados naturalmente a mano. La fotografía se imprime sobre la superficie blanca esmaltada con una profundidad y relieve visual incomparable.',
      price: 70,
      unit: 'unidad',
      rating: 5.0,
      reviewsCount: 33,
      inStock: true,
      popularity: 67,
      colors: [{ name: 'Roca Natural', hex: '#2E3033' }],
      sizes: ['15 x 20 cm', '20 x 30 cm'],
      techniques: ['Sublimación de Alta Presión'],
      minQuantity: 1,
      image: '/images/products/portarretratos.webp',
      gallery: ['/images/products/portarretratos.webp'],
      specs: [
        { label: 'Material', value: 'Pizarra de roca natural' },
        { label: 'Espesor', value: '9 mm a 11 mm' },
        { label: 'Accesorios', value: 'Par de pies plásticos de soporte' }
      ]
    },
  {
      id: 'posavasos-lino',
      name: 'Posavasos Circular de Lino',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Círculo de tela tipo lino de 10 cm con costura reforzada perimetral y base absorbente. Sublimación nítida full color.',
      fullDescription: 'Posavasos y apliques circulares de lino con ribete bordado de seguridad que evita deshilachados. Brindan una textura cálida y artesanal para proteger mesas y escritorios, lavables y reutilizables sin pérdida de color.',
      price: 10,
      unit: 'unidad',
      rating: 4.7,
      reviewsCount: 24,
      inStock: true,
      popularity: 66,
      colors: [{ name: 'Lino Crudo', hex: '#EBE3D5' }],
      sizes: ['10 cm diámetro'],
      techniques: ['Sublimación Full Color'],
      minQuantity: 1,
      image: '/images/products/posavasos-lino-blanco.webp',
      gallery: [
        '/images/products/posavasos-lino-blanco.webp',
        '/images/products/posavasos-lino-diseno.webp'
      ],
      specs: [
        { label: 'Precio', value: '10 Bs. sublimado personalizado' },
        { label: 'Diámetro', value: '10 cm' },
        { label: 'Tejido', value: 'Poliéster con textura tipo lino natural' },
        { label: 'Borde', value: 'Costura perimetral en sobrehilado reforzado' },
        { label: 'Lavable', value: '100% lavable a mano o en ciclo suave' }
      ]
    },
  {
      id: 'chaleco-corporativo',
      name: 'Chaleco Térmico',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Cierre completo, cuello alto y relleno térmico ligero. Ideal para ejecutivos y personal de campo.',
      fullDescription: 'Chaleco impermeable de perfil ejecutivo con acolchado romboidal o lineal de alta densidad. Cuenta con bolsillos laterales con cremallera invisible, forro térmico transpirable y cuello alto que brinda abrigo sin restar movilidad.',
      price: 135,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 19,
      inStock: true,
      popularity: 65,
      colors: [
        { name: 'Negro Mate', hex: '#141517' },
        { name: 'Azul Ejecutivo', hex: '#0F1E38' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['Bordado Computarizado', 'Parche Láser Cuero'],
      minQuantity: 6,
      image: '/images/products/chaleco-corporativo.webp',
      gallery: ['/images/products/chaleco-corporativo.webp'],
      specs: [
        { label: 'Exterior', value: 'Microfibra semi-mate repelente al agua' },
        { label: 'Aislamiento', value: 'Guata siliconada térmica ultraligera' },
        { label: 'Bolsillos', value: '2 laterales con cierre + 1 interno' }
      ]
    },
  {
      id: 'musculosa-deportiva',
      name: 'Musculosa Deportiva',
      category: 'poleras',
      categoryName: 'Poleras',
      shortDescription: 'Sisa amplia y costuras reforzadas para máxima libertad de movimiento. Tejido técnico anti-humedad.',
      fullDescription: 'Camiseta sin mangas diseñada para atletismo, crossfit, gimnasios y competencias de verano. Microfibra deportiva con canales de ventilación y tratamiento antibacterial, personalizable con sublimación fotográfica sin límite de colores.',
      price: 45,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 18,
      inStock: true,
      popularity: 64,
      colors: [
        { name: 'Negro Deportivo', hex: '#101216' },
        { name: 'Verde Flúor', hex: '#00A878' },
        { name: 'Azul Francia', hex: '#0055D4' }
      ],
      sizes: ['S', 'M', 'L'],
      techniques: ['Sublimación Full Print', 'Vinil Textil'],
      minQuantity: 6,
      image: '/images/products/musculosa-deportiva.webp',
      gallery: ['/images/products/musculosa-deportiva.webp'],
      specs: [
        { label: 'Tejido', value: 'Microfibra poliéster con elastano 145g' },
        { label: 'Corte', value: 'Espalda deportiva con sisa holgada' },
        { label: 'Propiedades', value: 'Secado ultra rápido y protección UV' }
      ]
    },
  {
      id: 'pines',
      name: 'Pin Metálico',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Aleación de zinc con baño níquel o dorado, relieve nítido y cierre de mariposa.',
      fullDescription: 'Insignias de colección de alta calidad ideales para clubes, congresos, logotipos de marca o accesorios de moda sobre chaquetas y mochilas.',
      price: 15,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 71,
      inStock: true,
      featured: true,
      popularity: 63,
      colors: [
        { name: 'Plata Níquel', hex: '#C6C8CB' },
        { name: 'Oro Brillante', hex: '#F5B800' },
        { name: 'Negro Mate', hex: '#191A1C' }
      ],
      sizes: ['2.5 cm', '3.0 cm', '3.5 cm'],
      techniques: ['Esmaltado Suave', 'Corte CNC', 'Impresión UV'],
      minQuantity: 12,
      image: '/images/products/pines.webp',
      gallery: ['/images/products/pines.webp'],
      specs: [
        { label: 'Material', value: 'Aleación de zinc fundido' },
        { label: 'Cierre', value: 'Broche de mariposa / broche de goma' },
        { label: 'Acabado', value: 'Baño galvánico brillante o antiguo' }
      ]
    },
  {
      id: 'chapitas',
      name: 'Chapita Publicitaria',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Chapitas redondas de 55mm con base metálica, papel fotográfico y mica protectora de mylar.',
      fullDescription: 'El accesorio publicitario más dinámico y económico para ferias, campañas estudiantiles, conciertos y promociones de alto impacto.',
      price: 5,
      unit: 'unidad',
      rating: 4.7,
      reviewsCount: 94,
      inStock: true,
      popularity: 62,
      colors: [{ name: 'Mica Brillante Transparente', hex: '#EBEBEB' }],
      sizes: ['44 mm', '55 mm', '75 mm'],
      techniques: ['Impresión Fotográfica + Ensamble'],
      minQuantity: 25,
      image: '/images/products/chapitas.webp',
      gallery: ['/images/products/chapitas.webp'],
      specs: [
        { label: 'Diámetro', value: '55 mm estándar' },
        { label: 'Reverso', value: 'Hojalata con alfiler de gancho de seguridad' },
        { label: 'Frente', value: 'Película de mylar transparente impermeable' }
      ]
    },
  {
      id: 'mandiles',
      name: 'Mandil Profesional',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Denim negro pesado con correas de cuero genuino regulables y remaches metálicos de latón.',
      fullDescription: 'El mandil profesional definitivo para cafeterías de especialidad, restaurantes, barberías y talleres creativos. Ofrece bolsillos porta-libreta, porta-lapiceros y tira de colgar repasador con costuras de doble pespunte.',
      price: 95,
      unit: 'unidad',
      rating: 5.0,
      reviewsCount: 28,
      inStock: true,
      popularity: 61,
      colors: [
        { name: 'Denim Negro', hex: '#1C1F24' },
        { name: 'Denim Índigo', hex: '#162235' }
      ],
      sizes: ['Talla Única Ajustable'],
      techniques: ['Grabado Láser en Cuero', 'Bordado', 'DTF Textil'],
      minQuantity: 3,
      image: '/images/products/mandiles.webp',
      gallery: ['/images/products/mandiles.webp'],
      specs: [
        { label: 'Cuerpo', value: 'Denim rígido 12 onzas' },
        { label: 'Arnés', value: 'Cuero genuino desmontable en X' },
        { label: 'Herrajes', value: 'Mosquetones y remaches de latón viejo' }
      ]
    },
  {
      id: 'articulos-publicitarios',
      name: 'Pack para Ferias',
      category: 'merchandising',
      categoryName: 'Merchandising Empresarial',
      shortDescription: 'Combo optimizado para stands: bolsa ecológica, bolígrafo, cuaderno de notas y llavero acrílico.',
      fullDescription: 'La solución llave en mano más rápida para equipar tu stand en ferias internacionales y eventos comerciales sin preocuparte por comprar artículos por separado.',
      price: 45,
      unit: 'pack',
      rating: 4.9,
      reviewsCount: 44,
      inStock: true,
      popularity: 60,
      colors: [{ name: 'Alineado a Paleta de Marca', hex: '#00A878' }],
      sizes: ['Pack de 4 Artículos'],
      techniques: ['Serigrafía', 'Láser', 'DTF UV'],
      minQuantity: 25,
      image: '/images/products/articulos-publicitarios.webp',
      gallery: ['/images/products/articulos-publicitarios.webp'],
      specs: [
        { label: 'Incluye', value: 'Tote Bag + Libreta kraft + Lapicero + Llavero' },
        { label: 'Empaque', value: 'Embolsado individual para entrega directa' }
      ]
    },
  {
      id: 'rompecabezas',
      name: 'Rompecabezas Personalizado',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Piezas troqueladas con precisión y acabado brillante, entregado en caja personalizada.',
      fullDescription: 'Un regalo entrañable para aniversarios, recuerdos institucionales o actividades de integración de equipos de trabajo. Reproduce fotografías con fidelidad de color y encaje milimétrico.',
      price: 35,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 18,
      inStock: true,
      popularity: 59,
      colors: [{ name: 'Base Blanca HD', hex: '#FFFFFF' }],
      sizes: ['A4 (120 piezas)', 'A3 (252 piezas)'],
      techniques: ['Sublimación HD'],
      minQuantity: 1,
      image: '/images/products/rompecabezas.webp',
      gallery: ['/images/products/rompecabezas.webp'],
      specs: [
        { label: 'Material', value: 'Cartón prensado de alta densidad 1.8mm' },
        { label: 'Presentación', value: 'Incluye bolsa sellada y muestra impresa' }
      ]
    },
  {
      id: 'cuadros-personalizados',
      name: 'Cuadro en Lienzo',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Lienzo de algodón 360g montado sobre bastidor oculto de pino cepillado de 3 cm.',
      fullDescription: 'Convierte tus fotos familiares o diseños artísticos en una auténtica pieza de galería. El lienzo envuelve los laterales del bastidor para una vista limpia sin necesidad de marco exterior.',
      price: 90,
      unit: 'unidad',
      rating: 5.0,
      reviewsCount: 29,
      inStock: true,
      featured: true,
      popularity: 58,
      colors: [{ name: 'Lienzo Mate Artístico', hex: '#F0EFEA' }],
      sizes: ['30 x 40 cm', '40 x 60 cm', '60 x 90 cm'],
      techniques: ['Impresión UV / Ecosolvente HD'],
      minQuantity: 1,
      image: '/images/products/cuadros-personalizados.webp',
      gallery: ['/images/products/cuadros-personalizados.webp'],
      specs: [
        { label: 'Lienzo', value: 'Canvas 100% algodón calidad Fine Art' },
        { label: 'Bastidor', value: 'Madera de pino secada en horno de 3 cm' },
        { label: 'Montaje', value: 'Grapado posterior listo para colgar' }
      ]
    },
  {
      id: 'kits-empresariales',
      name: 'Kit Ejecutivo VIP',
      category: 'merchandising',
      categoryName: 'Merchandising Empresarial',
      shortDescription: 'Caja rígida imantada con termo metálico, libreta de cuero, bolígrafo láser y memoria USB.',
      fullDescription: 'Crea una primera impresión inolvidable en nuevos colaboradores y clientes clave. La caja rígida incorpora una cuna de espuma troquelada a medida para cada artículo, personalizada con los colores y valores de la empresa.',
      price: 240,
      unit: 'kit',
      rating: 5.0,
      reviewsCount: 38,
      inStock: true,
      featured: true,
      badge: 'Pack Premium',
      popularity: 57,
      colors: [
        { name: 'Negro Carbón Deluxe', hex: '#16181B' },
        { name: 'Azul Corporativo', hex: '#0E1A2D' }
      ],
      sizes: ['Caja 32 x 26 x 10 cm'],
      techniques: ['Láser', 'DTF UV', 'Hot Stamping'],
      minQuantity: 6,
      image: '/images/products/kits-empresariales.webp',
      gallery: ['/images/products/kits-empresariales.webp'],
      specs: [
        { label: 'Contenido', value: 'Termo 500ml + Libreta A5 PU + Lapicero + Flash USB 32GB' },
        { label: 'Caja', value: 'Cartón piedra forrado con cierre magnético' },
        { label: 'Interior', value: 'Espuma EVA negra fresada con láser' }
      ]
    },
  {
      id: 'chaleco-seguridad',
      name: 'Chaleco Reflectivo',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Tela dril o gabardina de alta visibilidad con múltiples bolsillos y cintas reflectivas 3M homologadas.',
      fullDescription: 'Chaleco técnico para supervisores, prevencionistas e ingenieros en obra. Confeccionado en tela dril de alta resistencia con porta-radio, porta-lapiceros, compartimento para credencial y dos bandas reflectivas 3M de 2 pulgadas cruzadas en espalda y paralelas en pecho.',
      price: 60,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 41,
      inStock: true,
      badge: 'Seguridad',
      popularity: 56,
      colors: [
        { name: 'Naranja Alta Visibilidad', hex: '#FF6B00' },
        { name: 'Amarillo Neón', hex: '#D2FF00' },
        { name: 'Azul Marino', hex: '#132138' }
      ],
      sizes: ['M', 'L', 'XL', 'XXL'],
      techniques: ['DTF Textil', 'Serigrafía', 'Bordado'],
      minQuantity: 12,
      image: '/images/products/chaleco-seguridad.webp',
      gallery: ['/images/products/chaleco-seguridad.webp'],
      specs: [
        { label: 'Material', value: 'Dril nacional 100% algodón / Gabardina' },
        { label: 'Reflectivo', value: 'Cinta 3M clase 2 certificada' },
        { label: 'Compartimentos', value: '4 bolsillos delanteros con fuelle' }
      ]
    },
  {
      id: 'libretas',
      name: 'Libreta Ecológica',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Tapa de cartón kraft rígido, anillado doble cero metálico y bolígrafo ecológico a juego.',
      fullDescription: 'Refuerza la política de sostenibilidad de tu organización con este cuaderno ecológico. Hojas recicladas color tierra con porta-bolígrafo elástico.',
      price: 25,
      unit: 'unidad',
      rating: 4.7,
      reviewsCount: 33,
      inStock: true,
      popularity: 55,
      colors: [
        { name: 'Kraft Natural / Verde', hex: '#00A878' },
        { name: 'Kraft Natural / Azul', hex: '#0759E8' },
        { name: 'Kraft Natural / Negro', hex: '#1E2024' }
      ],
      sizes: ['13 x 18 cm'],
      techniques: ['Serigrafía', 'DTF UV', 'Tampografía'],
      minQuantity: 12,
      image: '/images/products/libretas.webp',
      gallery: ['/images/products/libretas.webp'],
      specs: [
        { label: 'Tapas', value: 'Cartón kraft reciclado de 650g' },
        { label: 'Hojas', value: '70 hojas rayadas de papel reciclado' },
        { label: 'Incluye', value: 'Bolígrafo a juego en tubo de papel' }
      ]
    },
  {
      id: 'agendas',
      name: 'Agenda Ejecutiva',
      category: 'regalos',
      categoryName: 'Regalos y Accesorios',
      shortDescription: 'Encuadernación de lujo con cinta separadora, banda elástica y grabado bajo relieve o láser.',
      fullDescription: 'El regalo de fin de año o bienvenida institucional por excelencia. Hojas en papel ahuesado de 80g suaves al tacto que no traspasan la tinta de pluma.',
      price: 65,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 41,
      inStock: true,
      featured: true,
      popularity: 54,
      colors: [
        { name: 'Negro Ejecutivo', hex: '#16181A' },
        { name: 'Azul Noche', hex: '#16233B' },
        { name: 'Café Caramelo', hex: '#7A4B27' }
      ],
      sizes: ['A5 (15 x 21 cm)'],
      techniques: ['Grabado Láser', 'Bajo Relieve (Hot Stamping)', 'DTF UV'],
      minQuantity: 6,
      image: '/images/products/agendas.webp',
      gallery: ['/images/products/agendas.webp'],
      specs: [
        { label: 'Páginas', value: '192 páginas pautadas papel marfil 80g' },
        { label: 'Cubierta', value: 'Termo-poliuretano suave al tacto' },
        { label: 'Extras', value: 'Bolsillo interior en fuelle trasero' }
      ]
    },
  {
      id: 'ceramicas-personalizadas',
      name: 'Azulejo Cerámico',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Baldosa cerámica brillante de 20x20 cm para murales, cuadros y recuerdos conmemorativos.',
      fullDescription: 'Azulejo cuadrado de arcilla cocida con recubrimiento de polímero cristalino. Puede montarse sobre bastidores de madera, adherirse a paredes interiores o exhibirse con atril de escritorio.',
      price: 35,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 17,
      inStock: true,
      popularity: 53,
      colors: [{ name: 'Blanco Esmaltado', hex: '#FFFFFF' }],
      sizes: ['15 x 15 cm', '20 x 20 cm'],
      techniques: ['Sublimación Térmica'],
      minQuantity: 1,
      image: '/images/products/ceramicas-personalizadas.webp',
      gallery: ['/images/products/ceramicas-personalizadas.webp'],
      specs: [
        { label: 'Dimensiones', value: '200 x 200 x 6 mm' },
        { label: 'Acabado', value: 'Esmalte vidriado reflectante' }
      ]
    },
  {
      id: 'platos-decorativos',
      name: 'Plato Decorativo',
      category: 'sublimacion',
      categoryName: 'Sublimación',
      shortDescription: 'Porcelana vitrificada con ribete metálico y soporte acrílico de exhibición.',
      fullDescription: 'Distinción elegante para homenajes, aniversarios de bodas, reconocimientos por años de servicio y premiaciones de empresas.',
      price: 60,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 12,
      inStock: true,
      popularity: 52,
      colors: [{ name: 'Porcelana / Oro', hex: '#F4F5F7' }],
      sizes: ['20 cm de diámetro'],
      techniques: ['Sublimación Térmica'],
      minQuantity: 1,
      image: '/images/products/platos-decorativos.webp',
      gallery: ['/images/products/platos-decorativos.webp'],
      specs: [
        { label: 'Material', value: 'Porcelana fina vitrificada' },
        { label: 'Ribete', value: 'Lámina dorada horneada' },
        { label: 'Soporte', value: 'Caballete de sobremesa incluido' }
      ]
    },
  {
      id: 'regalos-promocionales',
      name: 'Cargador Portátil + USB',
      category: 'merchandising',
      categoryName: 'Merchandising Empresarial',
      shortDescription: 'Batería portátil de 10.000 mAh con carga Qi inalámbrica y puertos USB-C de carga rápida.',
      fullDescription: 'Gadgets tecnológicos de alta utilidad que mantienen tu marca presente en los viajes y reuniones de tus clientes. Acabado tacto goma con logotipo retroiluminado o grabado láser.',
      price: 110,
      unit: 'unidad',
      rating: 4.8,
      reviewsCount: 25,
      inStock: true,
      popularity: 51,
      colors: [
        { name: 'Negro Mate', hex: '#161719' },
        { name: 'Blanco Nieve', hex: '#F0F2F5' }
      ],
      sizes: ['10.000 mAh'],
      techniques: ['Grabado Láser', 'Impresión UV LED'],
      minQuantity: 6,
      image: '/images/products/regalos-promocionales.webp',
      gallery: ['/images/products/regalos-promocionales.webp'],
      specs: [
        { label: 'Capacidad', value: '10.000 mAh celda Li-polímero' },
        { label: 'Salidas', value: 'USB-C Power Delivery 20W + Qi 15W' },
        { label: 'Certificación', value: 'CE, FCC, RoHS' }
      ]
    },
  {
      id: 'ropa-trabajo',
      name: 'Chaqueta Industrial',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Dril de alta densidad con refuerzos en codos y cinta reflectiva para faenas industriales.',
      fullDescription: 'Chaqueta de seguridad industrial confeccionada bajo estándares normativos con cremallera de uso rudo oculta por solapa con broches. Bolsillos con fuelle y compartimento especial para detectores o radios.',
      price: 160,
      unit: 'unidad',
      rating: 4.9,
      reviewsCount: 15,
      inStock: true,
      popularity: 50,
      colors: [
        { name: 'Azul Petróleo / Amarillo Flúor', hex: '#1A293D' },
        { name: 'Gris Plomo / Naranja', hex: '#34383F' }
      ],
      sizes: ['M', 'L', 'XL', 'XXL'],
      techniques: ['Bordado', 'Vinil Reflectivo'],
      minQuantity: 6,
      image: '/images/products/ropa-trabajo.webp',
      gallery: ['/images/products/ropa-trabajo.webp'],
      specs: [
        { label: 'Tela exterior', value: 'Dril pesado 100% algodón anti-chispas' },
        { label: 'Bandas', value: 'Cinta reflectiva microprismática 3M de 2 pulgadas' },
        { label: 'Cierre', value: 'Cremallera de nylon separable calibre 8' }
      ]
    },
  {
      id: 'overol-industrial',
      name: 'Overol Industrial',
      category: 'textiles',
      categoryName: 'Textiles',
      shortDescription: 'Dril 100% algodón pesado de uso rudo con doble cierre frontal, múltiples bolsillos y cintas reflectivas 3M.',
      fullDescription: 'Traje de protección integral para operarios de minería, mecánica automotriz, hidrocarburos y construcción civil. Elaborado en dril pesado anti-desgarro con triple costura reforzada en tiros y entrepierna, cintura elastizada y bandas reflectivas 3M en brazos, pecho y piernas.',
      price: 180,
      unit: 'unidad',
      rating: 5.0,
      reviewsCount: 16,
      inStock: true,
      badge: 'Industrial',
      popularity: 49,
      colors: [
        { name: 'Azul Marino Industrial', hex: '#131E33' },
        { name: 'Naranja Seguridad', hex: '#E05500' }
      ],
      sizes: ['M', 'L', 'XL', 'XXL', 'XXXL'],
      techniques: ['Bordado Computarizado', 'Serigrafía Textil'],
      minQuantity: 6,
      image: '/images/products/overol-industrial.webp',
      gallery: ['/images/products/overol-industrial.webp'],
      specs: [
        { label: 'Tela', value: 'Dril pesado 100% algodón 310 g/m²' },
        { label: 'Seguridad', value: 'Bandas reflectivas 3M en mangas, pecho y botamangas' },
        { label: 'Cremallera', value: 'Cierre bidireccional metálico de alta resistencia' }
      ]
    }
];
