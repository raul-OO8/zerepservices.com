export type DivisionId = 'construccion' | 'maquinaria' | 'diseno';

export interface Division {
  id: DivisionId;
  name: string;
  tagline: string;
  summary: string;
  logo: string;
  logoAlt: string;
  image: string;
  imageAlt: string;
  accentHex: string;
  accentBgClass: string;
  accentTextClass: string;
  accentSoftClass: string;
  capabilities: string[];
  deliverable: string;
}

export const COMPANY = {
  brandName: 'Zerep Services',
  legalName: 'Zerep Kramer Service S.L.',
  domain: 'zerepservices.com',
  email: 'info@zerepservices.com',
  street: 'Calle Julio, 33-B',
  postalCode: '28022',
  city: 'Madrid',
  country: 'España',
  fullAddress: 'Calle Julio, 33-B, 28022 Madrid, España',
  schedule: 'Lunes a viernes · 08:00 – 19:00',
  coverage: 'Madrid y Comunidad de Madrid',
  // Sustituir por el número oficial en formato internacional sin "+" (ej. 34600123456)
  whatsappPhone: '',
};

export function buildWhatsAppUrl(text: string): string {
  const encoded = encodeURIComponent(text);
  if (COMPANY.whatsappPhone) {
    return `https://wa.me/${COMPANY.whatsappPhone}?text=${encoded}`;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}

export const DIVISIONS: Division[] = [
  {
    id: 'construccion',
    name: 'Construcción',
    tagline: 'Edificación y obra civil en Madrid.',
    summary:
      'Ejecutamos proyectos de construcción y rehabilitación con control técnico en cada fase: estructura, acabados, urbanización e instalaciones, cumpliendo plazos y presupuesto cerrado.',
    logo: '/logos/zerep-construccion.svg',
    logoAlt: 'Logotipo oficial de Zerep Construcción',
    image: '/images/construccion.jpg',
    imageAlt: 'Obra de edificación moderna en hormigón y acero ejecutada en Madrid',
    accentHex: '#eb730f',
    accentBgClass: 'bg-brand-yellow',
    accentTextClass: 'text-[#1c1306]',
    accentSoftClass: 'bg-[#fdf3e7]',
    capabilities: [
      'Obra nueva, edificación residencial y naves industriales',
      'Obras de urbanización e ingeniería civil',
      'Reformas integrales de locales, oficinas y viviendas',
      'Dirección de ejecución, coordinación de gremios y entregas llave en mano',
    ],
    deliverable: 'Presupuesto desglosado por partidas y planificación de obra.',
  },
  {
    id: 'maquinaria',
    name: 'Maquinaria',
    tagline: 'Alquiler y operación de maquinaria.',
    summary:
      'Ponemos a disposición de tu obra equipos de movimiento de tierras, carga y construcción en estado óptimo, con opción de operador especializado y soporte técnico directo en obra.',
    logo: '/logos/zerep-maquinaria.svg',
    logoAlt: 'Logotipo oficial de Zerep Maquinaria',
    image: '/images/maquinaria.jpg',
    imageAlt: 'Excavadora hidráulica y cargadora articulada operando en obra civil en Madrid',
    accentHex: '#1f64a1',
    accentBgClass: 'bg-[#1f64a1]',
    accentTextClass: 'text-white',
    accentSoftClass: 'bg-[#edf5fb]',
    capabilities: [
      'Suministro y alquiler de maquinaria pesada y compacta para construcción',
      'Operación en obra con técnicos cualificados y certificados',
      'Mantenimiento preventivo y asistencia rápida en la Comunidad de Madrid',
      'Logística y puesta en marcha coordinada con el calendario de obra',
    ],
    deliverable: 'Disponibilidad inmediata, transporte a obra y soporte técnico continuo.',
  },
  {
    id: 'diseno',
    name: 'Diseño',
    tagline: 'Diseño arquitectónico para obra real.',
    summary:
      'Proyectamos espacios funcionales, contemporáneos y técnicamente viables desde el primer plano: distribución, materiales, renders y documentación técnica lista para pasar a obra sin desvíos.',
    logo: '/logos/zerep-diseno.svg',
    logoAlt: 'Logotipo oficial de Zerep Diseño',
    image: '/images/diseno.jpg',
    imageAlt: 'Mesa de estudio de arquitectura en Madrid con planos técnicos y muestras de madera y piedra',
    accentHex: '#6fb62c',
    accentBgClass: 'bg-brand-green',
    accentTextClass: 'text-[#111f07]',
    accentSoftClass: 'bg-[#f1f8ea]',
    capabilities: [
      'Diseño arquitectónico y redistribución integral de espacios',
      'Selección de materiales, iluminación y acabados constructivos',
      'Planos técnicos de ejecución y modelado espacial',
      'Coordinación directa con el equipo de construcción para evitar sobrecostes',
    ],
    deliverable: 'Proyecto técnico, memoria de calidades y acompañamiento de diseño en obra.',
  },
];

export function describeCombination(selected: DivisionId[]): {
  headline: string;
  detail: string;
  steps: string[];
  subjectLabel: string;
} {
  const hasC = selected.includes('construccion');
  const hasM = selected.includes('maquinaria');
  const hasD = selected.includes('diseno');

  if (hasC && hasM && hasD) {
    return {
      headline: 'Proyecto integral llave en mano',
      detail:
        'Unimos nuestras tres divisiones bajo un único interlocutor en Madrid: diseñamos el espacio, movilizamos la maquinaria necesaria y ejecutamos la obra sin fricciones entre contratas.',
      steps: [
        'Estudio previo en Madrid y diseño técnico con presupuesto cerrado',
        'Planificación de maquinaria propia y arranque coordinado de obra',
        'Ejecución integral, control de calidad y entrega llave en mano',
      ],
      subjectLabel: 'Proyecto integral (Construcción + Maquinaria + Diseño)',
    };
  }
  if (hasC && hasM) {
    return {
      headline: 'Obra y maquinaria en un solo contrato',
      detail:
        'Ejecutamos la obra civil o edificación aportando directamente la maquinaria y los operarios, eliminando tiempos muertos y sobrecostes de subcontratación.',
      steps: [
        'Valoración técnica en obra y dimensionamiento de equipos',
        'Despliegue simultáneo de cuadrillas y maquinaria',
        'Seguimiento continuo hasta la certificación final',
      ],
      subjectLabel: 'Construcción + Maquinaria',
    };
  }
  if (hasC && hasD) {
    return {
      headline: 'Diseño y ejecución constructiva alineados',
      detail:
        'Lo que se dibuja en el plano es exactamente lo que se construye: diseñamos pensando en la realidad de obra, los costes reales y los plazos de entrega.',
      steps: [
        'Definición del proyecto, planos y selección de materiales',
        'Presupuesto cerrado por partidas antes de empezar',
        'Ejecución de obra dirigida por el mismo equipo',
      ],
      subjectLabel: 'Construcción + Diseño',
    };
  }
  if (hasM && hasD) {
    return {
      headline: 'Planificación técnica y soporte de maquinaria',
      detail:
        'Preparamos la solución técnica y el despliegue de maquinaria adecuado para tu emplazamiento en Madrid.',
      steps: [
        'Análisis del espacio y requisitos técnicos de acceso',
        'Propuesta de diseño y planificación de equipos',
        'Suministro y operación coordinada en obra',
      ],
      subjectLabel: 'Maquinaria + Diseño',
    };
  }
  if (hasC) {
    return {
      headline: 'División Zerep Construcción',
      detail:
        'Ejecución de obra nueva, obra civil o reforma integral en Madrid con rigor técnico y un único responsable de obra.',
      steps: [
        'Visita técnica y toma de mediciones en Madrid',
        'Presupuesto detallado y calendario realista',
        'Ejecución, supervisión y entrega garantizada',
      ],
      subjectLabel: 'Construcción',
    };
  }
  if (hasM) {
    return {
      headline: 'División Zerep Maquinaria',
      detail:
        'Alquiler y operación de maquinaria pesada e industrial revisada y lista para entrar en obra en la Comunidad de Madrid.',
      steps: [
        'Definición del tipo de maquinaria y duración',
        'Entrega en obra con o sin operador especializado',
        'Mantenimiento preventivo y asistencia técnica directa',
      ],
      subjectLabel: 'Maquinaria',
    };
  }
  return {
    headline: 'División Zerep Diseño',
    detail:
      'Diseño arquitectónico y de interiores orientado a resultados reales, con documentación técnica lista para construir.',
    steps: [
      'Reunión inicial para entender uso, estética y presupuesto',
      'Desarrollo de distribución, materiales y planos técnicos',
      'Entrega de proyecto listo para licitar o ejecutar',
    ],
    subjectLabel: 'Diseño',
  };
}
