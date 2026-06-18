export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  stars: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Carlos Mendoza',
    role: 'Coleccionista & Entusiasta',
    comment: 'La calidad del cuero en las Retro Court es excepcional. El envío fue súper rápido a Lima y la atención por WhatsApp fue muy personalizada. ¡100% recomendados!',
    stars: 5,
    avatar: '/images/testimonials/avatar-1.jpg'
  },
  {
    id: '2',
    name: 'Andrea Ruiz',
    role: 'Diseñadora de Modas',
    comment: 'Buscaba unas zapatillas urbanas que combinaran con todo pero que tuvieran personalidad. Las Zenith White superaron mis expectativas. Estilo y comodidad garantizados.',
    stars: 5,
    avatar: '/images/testimonials/avatar-2.jpg'
  },
  {
    id: '3',
    name: 'Sebastián Prado',
    role: 'Corredor Amateur',
    comment: 'Increíble amortiguación en las Air Horizon. Las uso tanto para mis entrenamientos diarios como para salir los fines de semana. Gran soporte en el talón.',
    stars: 5,
    avatar: '/images/testimonials/avatar-3.jpg'
  },
  {
    id: '4',
    name: 'Valeria Espinoza',
    role: 'Creadora de Contenido',
    comment: 'Me encantó la atención inmediata. Escribí un domingo por la noche y en 5 minutos ya me habían ayudado a elegir mi talla. Las Hyperion Gold son una obra de arte.',
    stars: 5,
    avatar: '/images/testimonials/avatar-4.jpg'
  },
  {
    id: '5',
    name: 'Mateo Delgado',
    role: 'Arquitecto',
    comment: 'Excelente minimalismo. Las Street Stealth son sumamente cómodas para largas jornadas de trabajo donde necesito estar parado o caminando bastante tiempo.',
    stars: 4,
    avatar: '/images/testimonials/avatar-5.jpg'
  },
  {
    id: '6',
    name: 'Camila Torres',
    role: 'Estudiante de Educación Física',
    comment: 'Relación calidad-precio inmejorable. He comprado 2 pares ya (las Neon Pulse y las Maverick) y ambas siguen intactas tras meses de uso intenso. ¡Volveré a comprar!',
    stars: 5,
    avatar: '/images/testimonials/avatar-6.jpg'
  }
];
