export interface TeamMember {
  id: string;
  /** Cargo que se muestra en la tarjeta. */
  role: string;
  /** Nombre de la persona (opcional; si falta, solo se muestra el cargo). */
  name?: string;
  /** Descripción corta (opcional). */
  description?: string;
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
    name: 'José Alave',
    role: 'Fundador',
    description: 'Dirige ARTTMANIA y acompaña cada proyecto, desde la idea hasta la entrega.'
  },
  {
    id: 'lenith-averanga',
    name: 'Lenith Averanga',
    role: 'Fundadora',
    description: 'Coordina la producción y cuida la calidad de cada pedido.'
  }
];

/** El resto del equipo, en el orden en que aparece en la página. */
export const TEAM_STAFF: TeamMember[] = [
  {
    id: 'nicole-ortega',
    name: 'Nicole Ortega',
    role: 'Diseñadora gráfica',
    description: 'Convierte tus ideas en diseños listos para estampar.'
  },
  {
    id: 'miguel-jauregui',
    name: 'Miguel Jauregui',
    role: 'Costurero y confeccionista',
    description: 'Confecciona y arma las prendas, cuidando cada costura y acabado.'
  },
  {
    id: 'dennis-camacho',
    name: 'Dennis Camacho',
    role: 'Tallerista y apoyo de producción',
    description: 'Prepara, plancha y embolsa cada pedido, y apoya en todo el taller.'
  },
  {
    id: 'jhair-pinto',
    name: 'Jhair Pinto',
    role: 'Diseñador web y consultor informático',
    description: 'Crea y mantiene la página web, y da soporte informático a la empresa.'
  }
];
