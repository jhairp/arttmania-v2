export interface TeamMember {
  id: string;
  /** Cargo que se muestra en la tarjeta. */
  role: string;
  /** Nombre de la persona (opcional; si falta, solo se muestra el cargo). */
  name?: string;
  /** Descripción corta (opcional). */
  description?: string;
  /** Etiqueta corta bajo el cargo (fundadores). */
  tag?: string;
  /** Lista de responsabilidades principales (fundadores). */
  responsibilities?: string[];
  /**
   * Ruta de la foto. Mientras falte se muestra el espacio "Foto próximamente".
   * Para poner una foto: guárdala en public/images/team/<id>.webp (vertical 4:5, p. ej. 800x1000)
   * y agrega aquí  photo: '/images/team/<id>.webp'
   */
  photo?: string;
}

/** Los fundadores y dueños de la empresa. */
export const TEAM_OWNERS: TeamMember[] = [
  {
    id: 'jose-alave',
    name: 'José C. Alave B.',
    role: 'Director de Producción y Desarrollo Técnico',
    tag: 'Fundador · Dirección técnica',
    responsibilities: [
      'Dirección y supervisión de los procesos de producción.',
      'Desarrollo técnico de sublimación, DTF, vinil textil y serigrafía.',
      'Control de calidad y acabados.',
      'Planificación de materiales, insumos y recursos productivos.',
      'Supervisión del equipo de trabajo y cumplimiento de pedidos.',
      'Innovación y desarrollo de técnicas de impresión.',
      'Optimización de procesos y capacidad productiva.'
    ]
  },
  {
    id: 'lenith-averanga',
    name: 'Lenith Averanga',
    role: 'Directora General y de Desarrollo Creativo',
    tag: 'Fundadora · Dirección estratégica',
    responsibilities: [
      'Dirección general y planificación empresarial.',
      'Desarrollo de marcas y líneas comerciales: Baby Melody y UMBRÍA.',
      'Dirección creativa, diseño y desarrollo de nuevos productos.',
      'Marketing, publicidad y posicionamiento de marca.',
      'Gestión comercial, atención a clientes y desarrollo de oportunidades de negocio.',
      'Organización administrativa y seguimiento de objetivos.',
      'Coordinación de proyectos y alianzas estratégicas.'
    ]
  }
];

/** El resto del equipo, en el orden en que aparece en la página. */
export const TEAM_STAFF: TeamMember[] = [
  {
    id: 'dennis-camacho',
    name: 'Dennis Camacho',
    role: 'Tallerista y apoyo de producción',
    description: 'Prepara, estampa y empaqueta cada pedido, y apoya en todo el taller.'
  },
  {
    id: 'miguel-jauregui',
    name: 'Miguel Jauregui',
    role: 'Costurero y confeccionista',
    description: 'Confecciona y arma las prendas, cuidando cada costura y acabado.'
  },
  {
    id: 'jose-luis-barrios',
    name: 'José Luis Barrios',
    role: 'Ejecutivo comercial e internacional',
    description: 'Atiende a clientes y empresas, dentro y fuera de Bolivia.'
  },
  {
    id: 'nicole-ortega',
    name: 'Nicole Ortega',
    role: 'Diseñadora gráfica',
    description: 'Convierte tus ideas en diseños listos para estampar.'
  },
  {
    id: 'jhair-pinto',
    photo: '/images/team/jhair-pinto.webp',
    name: 'Jhair Pinto',
    role: 'Diseñador web y consultor informático',
    description: 'Crea y mantiene la página web, y da soporte informático a la empresa.'
  }
];
