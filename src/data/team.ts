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

/** Los dos empresarios, dueños de la empresa. */
export const TEAM_OWNERS: TeamMember[] = [
  {
    id: 'empresario-1',
    role: 'Empresario y dueño',
    description: 'Dirige ARTTMANIA y acompaña cada proyecto, desde la idea hasta la entrega.'
  },
  {
    id: 'empresario-2',
    role: 'Empresario y dueño',
    description: 'Coordina la producción y cuida la calidad de cada pedido.'
  }
];

/** El resto del equipo, en el orden en que aparece en la página. */
export const TEAM_STAFF: TeamMember[] = [
  { id: 'disenador-grafico', role: 'Diseñador gráfico' },
  { id: 'costurero', role: 'Costurero' },
  { id: 'consultor-web', role: 'Consultor web e informático' }
];
