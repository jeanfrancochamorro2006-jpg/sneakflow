export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  author: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  relatedIds: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'tendencias-zapatillas-2026',
    title: 'Tendencias de zapatillas para el 2026: ¿Qué se usará en las calles?',
    author: 'Renzo Fuster',
    date: '15 de Mayo, 2026',
    category: 'Tendencias',
    excerpt: 'Desde colores fluorescentes hasta la reinvención de los clásicos de los ochenta. Descubre los estilos que dominarán la moda urbana global este año.',
    content: `
      <p>El año 2026 está marcando un hito en la moda urbana global, trayendo de vuelta la audacia de los ochenta con toques tecnológicos futuristas. Las calles de las principales capitales de la moda muestran una clara inclinación por siluetas atrevidas que no temen destacar.</p>
      
      <h3>1. El Retorno de la Estética Retro de Baloncesto</h3>
      <p>Las zapatillas de perfil medio y alto inspiradas en las canchas de básquet de los años 80 están regresando con fuerza inusitada. Cuero envejecido, suelas color caramelo vulcanizadas y combinaciones de colores nostálgicos como el naranja vibrante, el azul marino y el verde bosque dominan el street style.</p>
      
      <h3>2. Elementos Fluorescentes y Materiales Reflectantes</h3>
      <p>Correr o caminar por la noche ya no es la única razón para usar reflectores. Los hilos de fibra de neón integrados en el tejido principal (Primeknit) y los detalles que brillan en la oscuridad o bajo la luz ultravioleta se han convertido en sellos distintivos de la alta costura urbana.</p>
      
      <h3>3. Materiales Sostenibles de Alta Performance</h3>
      <p>La preocupación por el medio ambiente ya no compromete el rendimiento ni la durabilidad. Marcas de renombre están utilizando poliéster reciclado del océano, cueros de origen vegetal (como el cuero de piña o nopal) y espumas de entresuela derivadas de algas para crear zapatillas sumamente ligeras y duraderas.</p>
      
      <p>En resumen, este año la tendencia es la combinación perfecta entre nostalgia e innovación tecnológica. Ya sea que elijas una silueta clásica de perfil retro o un modelo moderno reflectante, el objetivo es caminar con confianza y personalidad.</p>
    `,
    image: '/images/blog/blog-1.png',
    relatedIds: ['3', '4']
  },
  {
    id: '2',
    slug: 'como-elegir-zapatillas-ideales',
    title: 'Cómo elegir tus zapatillas ideales según tu tipo de pisada',
    author: 'Dra. Elena Ramos',
    date: '28 de Abril, 2026',
    category: 'Guía de Compra',
    excerpt: '¿Supinador, pronador o neutro? Aprende a identificar tus necesidades ergonómicas para evitar lesiones y asegurar la máxima comodidad en cada paso.',
    content: `
      <p>Elegir el calzado correcto va mucho más allá de seleccionar la estética o el color que más te guste. La anatomía de tu pie y la forma en que distribuyes el peso al caminar o correr son factores clave que determinan tu salud muscular a largo plazo.</p>
      
      <h3>¿Qué es la Pronación y la Supinación?</h3>
      <p>La pisada humana se clasifica principalmente en tres tipos según la inclinación del pie al tocar el suelo:</p>
      <ul>
        <li><strong>Pisada Pronadora:</strong> El pie tiende a inclinarse hacia la zona interna al caminar. Esto requiere zapatillas con soporte extra en la entresuela media para estabilizar la pisada y evitar dolores en las rodillas.</li>
        <li><strong>Pisada Supinadora:</strong> El pie se inclina hacia el exterior, lo que suele ocurrir en personas con arcos altos. Este tipo de pie necesita una amortiguación muy blanda y flexible que absorba las fuerzas de impacto verticales.</li>
        <li><strong>Pisada Neutra:</strong> El pie realiza un movimiento lineal y equilibrado. Quienes gozan de esta pisada pueden utilizar prácticamente cualquier tipo de calzado sin requerir soportes correctivos específicos, priorizando el confort general.</li>
      </ul>
      
      <h3>¿Cómo descubrir tu tipo de pisada?</h3>
      <p>Un truco casero simple es la prueba de la huella húmeda. Moja la planta de tu pie y párate sobre una cartulina o cemento seco. Si la huella muestra casi toda la planta de forma ancha, eres probablemente pronador. Si solo se marca el talón y la punta con una línea delgada en el exterior, eres supinador.</p>
      
      <p>Invertir en unas zapatillas con la amortiguación adaptada a tu tipo de pisada previene lesiones de tobillo, fascitis plantar y desgaste prematuro de tus articulaciones. No dudes en consultarnos por WhatsApp para recibir asesoría personalizada sobre tu talla y modelo ideal.</p>
    `,
    image: '/images/blog/blog-2.png',
    relatedIds: ['1', '3']
  },
  {
    id: '3',
    slug: 'guia-limpiar-cuidar-sneakers',
    title: 'Guía definitiva para limpiar y cuidar tus sneakers de cuero y gamuza',
    author: 'Sneaker Care Team',
    date: '10 de Abril, 2026',
    category: 'Cuidado',
    excerpt: 'Conserva el color y la textura de tus zapatillas favoritas por años. Te revelamos los trucos de limpieza profesional que puedes aplicar en casa sin dañarlas.',
    content: `
      <p>Tus zapatillas favoritas merecen un cuidado especial. Mantenerlas limpias no solo mejora tu presencia, sino que extiende la vida útil de los materiales manteniéndolos suaves y elásticos.</p>
      
      <h3>1. Limpieza de Zapatillas de Cuero Liso</h3>
      <p>El cuero es uno de los materiales más agradecidos y fáciles de mantener si se sigue el método correcto:</p>
      <ul>
        <li>Utiliza un cepillo de cerdas suaves para quitar el polvo superficial.</li>
        <li>Prepara una mezcla de agua tibia con unas gotas de jabón neutro o especializado.</li>
        <li>Frota suavemente con un paño de microfibra humedecido (nunca empapado) en círculos.</li>
        <li>Seca de inmediato con una toalla seca y deja airear a la sombra. Nunca uses secadoras ni sol directo.</li>
      </ul>
      
      <h3>2. El Desafío de la Gamuza (Suede/Nobuk)</h3>
      <p>La gamuza es un material delicado y altamente sensible a la humedad. Nunca apliques agua de forma directa:</p>
      <ul>
        <li>Usa un cepillo especial para gamuza, peinando siempre en la misma dirección para levantar las fibras.</li>
        <li>Para manchas difíciles, utiliza una goma de borrar de calzado (o una goma escolar limpia de color blanco).</li>
        <li>Aplica un protector repelente contra líquidos una vez al mes para evitar manchas de lluvia o salpicaduras accidentales.</li>
      </ul>
      
      <p>Seguir estos sencillos pasos evitará que los materiales se agrieten o pierdan su color original, permitiéndote disfrutar de tu colección como el primer día.</p>
    `,
    image: '/images/blog/blog-3.png',
    relatedIds: ['2', '4']
  },
  {
    id: '4',
    slug: 'mejores-zapatillas-urbanas-outfits',
    title: 'Las mejores zapatillas urbanas para combinar con outfits casuales',
    author: 'Sofía Montiel',
    date: '02 de Marzo, 2026',
    category: 'Estilo',
    excerpt: 'Encuentra el equilibrio perfecto entre elegancia informal y confort. Analizamos las siluetas clave que combinan a la perfección con trajes, jeans y joggers.',
    content: `
      <p>La delgada línea que separaba la ropa deportiva del vestir formal se ha disuelto por completo. Hoy en día, combinar unas zapatillas urbanas con trajes sastres, faldas midi o pantalones de vestir es un sinónimo de modernidad y estilo inteligente.</p>
      
      <h3>La Regla de Oro: Simplicidad y Contraste</h3>
      <p>Para lograr un look exitoso en la oficina o eventos sociales semi-formales, la clave reside en la elección de siluetas minimalistas de perfil bajo. Las zapatillas completamente blancas o con pequeños detalles en gamuza gris son las campeonas indiscutibles de la versatilidad.</p>
      
      <h3>Combinaciones Ganadoras:</h3>
      <ul>
        <li><strong>Zapatillas Blancas + Traje de Sastre:</strong> Resta rigidez al traje formal y añade frescura. Opta por un traje azul marino o gris carbón con zapatillas de suela delgada.</li>
        <li><strong>Zapatillas Retro + Jeans Rectos:</strong> El look clásico de fin de semana. Combínalo con una camiseta básica blanca y una casaca de cuero o denim.</li>
        <li><strong>Zapatillas Negras/Street + Joggers Técnicos:</strong> Un estilo atlético y relajado perfecto para vuelos largos, caminatas o domingos relajados.</li>
      </ul>
      
      <p>No tengas miedo de experimentar. Recuerda que la comodidad es la máxima expresión de la elegancia moderna. Elige siluetas con las que te sientas cómodo y camina con estilo a donde quiera que vayas.</p>
    `,
    image: '/images/blog/blog-4.png',
    relatedIds: ['1', '3']
  }
];
