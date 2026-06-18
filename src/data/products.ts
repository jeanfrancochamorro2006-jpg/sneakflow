export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: 'Urban' | 'Sport' | 'Casual' | 'Retro';
  price: number;
  originalPrice?: number;
  image: string;
  gallery: string[];
  description: string;
  fullDescription: string;
  features: string[];
  benefits: string[];
  stock: number;
  rating: number;
  tag?: 'Nuevo' | 'Popular' | 'Oferta' | 'Edición Limitada';
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'sneakflow-air-horizon',
    name: 'SneakFlow Air Horizon',
    brand: 'SneakFlow',
    category: 'Sport',
    price: 129.99,
    originalPrice: 159.99,
    image: '/images/products/product-1.png',
    gallery: [
      '/images/products/product-1.png',
      '/images/hero-sneaker.png',
      '/images/products/product-5.png'
    ],
    description: 'Amortiguación reactiva de última generación y malla transpirable para corredores urbanos.',
    fullDescription: 'Las SneakFlow Air Horizon redefinen el rendimiento urbano. Diseñadas con una suela con amortiguación reactiva de nitrógeno inyectado y un upper de tejido ultraligero y flexible, ofrecen un retorno de energía insuperable y ventilación óptima para mantener tus pies frescos durante largas jornadas de actividad física o caminatas.',
    features: [
      'Suela reactiva con amortiguación inyectada',
      'Malla sintética transpirable de triple capa',
      'Soporte reforzado en talón de TPU rígido',
      'Cierre de pasadores elásticos de ajuste rápido'
    ],
    benefits: [
      'Reduce la fatiga muscular en caminatas largas',
      'Excelente tracción en superficies húmedas',
      'Diseño ligero que pesa menos de 300 gramos'
    ],
    stock: 15,
    rating: 4.8,
    tag: 'Oferta'
  },
  {
    id: '2',
    slug: 'sneakflow-street-stealth',
    name: 'SneakFlow Street Stealth',
    brand: 'SneakFlow',
    category: 'Urban',
    price: 110.00,
    image: '/images/products/product-2.png',
    gallery: [
      '/images/products/product-2.png',
      '/images/products/product-6.png',
      '/images/hero-sneaker.png'
    ],
    description: 'Diseño minimalista completamente negro con suela ultra flexible, ideal para tu día a día en la ciudad.',
    fullDescription: 'Las SneakFlow Street Stealth combinan el estilo sigiloso con la máxima comodidad. Su diseño totalmente negro mate y líneas limpias te permiten combinarlas con cualquier outfit casual o formal. Fabricadas con una suela de goma flexible que copia el movimiento natural del pie.',
    features: [
      'Capellada de lona de alta densidad reforzada',
      'Suela de goma vulcanizada de alta flexibilidad',
      'Plantilla ergonómica de espuma viscoelástica',
      'Detalles reflectantes de seguridad en el talón'
    ],
    benefits: [
      'Combina fácilmente con jeans, joggers y shorts',
      'Gran flexibilidad que imita el caminar descalzo',
      'Fácil mantenimiento y limpieza'
    ],
    stock: 8,
    rating: 4.6,
    tag: 'Popular'
  },
  {
    id: '3',
    slug: 'sneakflow-retro-court',
    name: 'SneakFlow Retro Court',
    brand: 'Nike Retro',
    category: 'Retro',
    price: 95.00,
    originalPrice: 120.00,
    image: '/images/products/product-3.png',
    gallery: [
      '/images/products/product-3.png',
      '/images/hero-sneaker.png',
      '/images/products/product-4.png'
    ],
    description: 'Un homenaje a los clásicos del básquetbol de los 80s, reinventado con cuero premium ecológico.',
    fullDescription: 'Las Retro Court rescatan el espíritu dorado del básquetbol de los años 80. Construidas con cuero sintético reciclado de alta durabilidad y detalles en costuras de contraste, ofrecen un soporte de tobillo medio y un acolchado interno clásico que proporciona comodidad vintage instantánea.',
    features: [
      'Construcción de cuero sintético premium reciclado',
      'Suela tipo cupsole de goma cosida de alta durabilidad',
      'Cuello de tobillo medio acolchado con espuma densa',
      'Perforaciones de ventilación en la puntera'
    ],
    benefits: [
      'Estilo icónico retro clásico que nunca pasa de moda',
      'Protección extra para el tobillo frente a torceduras',
      'Estructura robusta resistente al desgaste diario'
    ],
    stock: 5,
    rating: 4.5,
    tag: 'Oferta'
  },
  {
    id: '4',
    slug: 'sneakflow-zenith-white',
    name: 'SneakFlow Zenith White',
    brand: 'Adidas Casual',
    category: 'Casual',
    price: 140.00,
    image: '/images/products/product-4.png',
    gallery: [
      '/images/products/product-4.png',
      '/images/products/product-7.png',
      '/images/hero-sneaker.png'
    ],
    description: 'Zapatillas de perfil bajo con detalles sutiles en gamuza gris y diseño ergonómico de alta costura.',
    fullDescription: 'Un calzado que destila elegancia silenciosa. Las SneakFlow Zenith White presentan una estructura de cuero liso de alta calidad combinada con capas superpuestas de gamuza suave en tonos grises. Su perfil bajo y silueta ergonómica la convierten en la opción perfecta para looks casuales limpios.',
    features: [
      'Gamuza premium seleccionada y cuero de grano entero',
      'Interior de microfibra absorbente y suave',
      'Suela de caucho color caramelo antideslizante',
      'Pasadores planos de algodón encerado'
    ],
    benefits: [
      'Aspecto sofisticado e ideal para la oficina o eventos',
      'Forro transpirable que evita la humedad en el pie',
      'Gran agarre en pisos lisos y pulidos'
    ],
    stock: 12,
    rating: 4.9,
    tag: 'Nuevo'
  },
  {
    id: '5',
    slug: 'sneakflow-neon-pulse',
    name: 'SneakFlow Neon Pulse',
    brand: 'SneakFlow',
    category: 'Sport',
    price: 135.00,
    image: '/images/products/product-5.png',
    gallery: [
      '/images/products/product-5.png',
      '/images/products/product-1.png',
      '/images/hero-sneaker.png'
    ],
    description: 'Llama la atención con detalles fluorescentes y un retorno de energía superior en cada zancada.',
    fullDescription: 'Destaca de noche o de día. Las Neon Pulse cuentan con hilos de fibra fluorescente que brillan con luz negra y reflejan la luz natural de forma intensa. Su amortiguación con burbuja de aire encapsulada absorbe los impactos para un confort extremo en actividades deportivas exigentes.',
    features: [
      'Tejido Primeknit reactivo con filamentos fluorescentes',
      'Cámara de aire visible de 180 grados en el talón',
      'Plantilla antimicrobiana Ortholite extraíble',
      'Construcción tipo calcetín para ajuste ergonómico'
    ],
    benefits: [
      'Visibilidad aumentada de noche para corredores urbanos',
      'Máxima amortiguación en saltos y caídas duras',
      'Evita los malos olores gracias a su plantilla ventilada'
    ],
    stock: 7,
    rating: 4.7,
    tag: 'Nuevo'
  },
  {
    id: '6',
    slug: 'sneakflow-carbon-shadow',
    name: 'SneakFlow Carbon Shadow',
    brand: 'Puma',
    category: 'Urban',
    price: 125.00,
    originalPrice: 145.00,
    image: '/images/products/product-6.png',
    gallery: [
      '/images/products/product-6.png',
      '/images/products/product-2.png',
      '/images/hero-sneaker.png'
    ],
    description: 'Confeccionada con fibra de carbono ligera en el talón para máxima estabilidad y soporte.',
    fullDescription: 'Inspirada en el automovilismo de alta gama. Las Carbon Shadow incorporan estabilizadores laterales de fibra de carbono real que proporcionan rigidez en el talón sin aumentar el peso del calzado. Ideales para movimientos laterales rápidos y uso urbano intenso.',
    features: [
      'Inserciones genuinas de fibra de carbono ligera',
      'Entresuela de espuma EVA de alta densidad',
      'Suela de tracción con patrón de neumático deportivo',
      'Lengüeta de neopreno acolchada e integrada'
    ],
    benefits: [
      'Estabiliza el talón evitando torceduras laterales',
      'Diseño aerodinámico y moderno',
      'Gran tracción inspirada en llantas de carreras'
    ],
    stock: 4,
    rating: 4.4,
    tag: 'Oferta'
  },
  {
    id: '7',
    slug: 'sneakflow-maverick-brown',
    name: 'SneakFlow Maverick Brown',
    brand: 'SneakFlow',
    category: 'Casual',
    price: 115.00,
    image: '/images/products/product-7.png',
    gallery: [
      '/images/products/product-7.png',
      '/images/products/product-4.png',
      '/images/hero-sneaker.png'
    ],
    description: 'Tonos tierra elegantes y forro interno acolchado que garantizan comodidad térmica en climas fríos.',
    fullDescription: 'Las Maverick Brown están pensadas para las temporadas más frías o expediciones urbanas casuales. Confeccionadas con cuero de nobuk de color marrón tierra y un interior afelpado que resguarda la temperatura sin hacer sudar los pies, garantizando el confort térmico diario.',
    features: [
      'Capellada de cuero Nobuk repelente al agua',
      'Forro interno térmico afelpado y suave',
      'Suela robusta de caucho natural vulcanizado',
      'Ojalillos metálicos de alta durabilidad para pasadores'
    ],
    benefits: [
      'Resiste lluvias ligeras sin filtrar humedad',
      'Mantiene los pies abrigados en invierno',
      'Aspecto rústico pero refinado'
    ],
    stock: 9,
    rating: 4.6,
    tag: 'Popular'
  },
  {
    id: '8',
    slug: 'sneakflow-hyperion-gold',
    name: 'SneakFlow Hyperion Gold',
    brand: 'Nike Premium',
    category: 'Retro',
    price: 180.00,
    image: '/images/products/product-8.png',
    gallery: [
      '/images/products/product-8.png',
      '/images/hero-sneaker.png',
      '/images/products/product-1.png'
    ],
    description: 'Lanzamiento exclusivo con acentos dorados metálicos y número de serie único grabado en el talón.',
    fullDescription: 'Nuestra joya de la corona. Las SneakFlow Hyperion Gold son un lanzamiento estrictamente limitado. Destacan por sus inserciones de cuero metalizado dorado de alto brillo y detalles cosidos a mano. Cada par cuenta con un número de edición grabado con láser en la parte lateral del talón.',
    features: [
      'Acentos de cuero con acabado de oro metálico',
      'Costuras de refuerzo realizadas a mano por artesanos',
      'Caja conmemorativa premium y bolsa para polvo incluidas',
      'Número de lote único grabado con láser'
    ],
    benefits: [
      'Pieza de colección exclusiva con alto valor de reventa',
      'Materiales de la más alta calidad en el mercado global',
      'Llama la atención en cualquier lugar con estilo imponente'
    ],
    stock: 3,
    rating: 5.0,
    tag: 'Edición Limitada'
  }
];
