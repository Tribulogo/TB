export const ESPECIALIDADES_DEFAULT = [
  "Sonidos del Habla",
  "Dificultades de aprendizaje",
  "Retraso del lenguaje",
  "Deglución",
  "Neurologopedia",
  "Atención temprana",
  "TEA",
  "Voz",
  "Adultos",
  "OTRA",
] as const;

export type Especialidad = string;

export const CIUDADES = [
  "Madrid",
  "Barcelona",
  "Valencia",
  "Sevilla",
  "Zaragoza",
  "Málaga",
  "Bilbao",
  "Granada",
  "Murcia",
  "Palma",
] as const;

export type Modalidad = "Presencial" | "Online" | "Ambas";

export interface Resena {
  autor: string;
  fecha: string;
  puntuacion: number;
  texto: string;
}

export interface Logopeda {
  id: string;
  nombre: string;
  foto: string;
  ciudad: string;
  especialidades: Especialidad[];
  modalidad: Modalidad;
  experiencia: number;
  colegiado: string;
  verificado: boolean;
  bio: string;
  tarifa: number;
  resenas: Resena[];
}

const fotos = [
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80",
  "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80",
  "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=600&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80",
  "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&q=80",
];

export const LOGOPEDAS: Logopeda[] = [
  {
    id: "laura-mendez",
    nombre: "Laura Méndez",
    foto: fotos[0],
    ciudad: "Madrid",
    especialidades: ["Sonidos del Habla", "Dificultades de aprendizaje"],
    modalidad: "Ambas",
    experiencia: 12,
    colegiado: "28/1234",
    verificado: true,
    tarifa: 45,
    bio: "Especialista en dificultades de aprendizaje y lectoescritura en edad escolar. Trabajo en equipo con familias y centros educativos.",
    resenas: [
      {
        autor: "Ana G.",
        fecha: "Mar 2025",
        puntuacion: 5,
        texto: "Laura ha sido un apoyo enorme para mi hijo con dislexia.",
      },
      {
        autor: "Carlos R.",
        fecha: "Feb 2025",
        puntuacion: 5,
        texto: "Profesional, cercana y muy preparada.",
      },
    ],
  },
  {
    id: "javier-soler",
    nombre: "Javier Soler",
    foto: fotos[1],
    ciudad: "Barcelona",
    especialidades: ["Voz", "Motricidad orofacial"],
    modalidad: "Presencial",
    experiencia: 8,
    colegiado: "08/5678",
    verificado: true,
    tarifa: 50,
    bio: "Rehabilitación vocal para profesionales de la voz y terapia miofuncional.",
    resenas: [
      {
        autor: "Marta L.",
        fecha: "Ene 2025",
        puntuacion: 5,
        texto: "Recuperé mi voz en pocas sesiones.",
      },
    ],
  },
  {
    id: "lucia-fernandez",
    nombre: "Lucía Fernández",
    foto: fotos[2],
    ciudad: "Valencia",
    especialidades: ["Atención temprana", "Retraso del lenguaje"],
    modalidad: "Ambas",
    experiencia: 6,
    colegiado: "46/2233",
    verificado: true,
    tarifa: 40,
    bio: "Atención temprana 0-6 años. Estimulación del lenguaje con enfoque lúdico y familiar.",
    resenas: [
      {
        autor: "Sara P.",
        fecha: "Abr 2025",
        puntuacion: 5,
        texto: "Mi hija ha avanzado muchísimo.",
      },
    ],
  },
  {
    id: "pablo-ruiz",
    nombre: "Pablo Ruiz",
    foto: fotos[3],
    ciudad: "Sevilla",
    especialidades: ["TEA", "Retraso del lenguaje"],
    modalidad: "Presencial",
    experiencia: 10,
    colegiado: "41/0987",
    verificado: true,
    tarifa: 48,
    bio: "Intervención en TEA con metodología naturalista. Coordinación con colegios.",
    resenas: [],
  },
  {
    id: "elena-castro",
    nombre: "Elena Castro",
    foto: fotos[4],
    ciudad: "Bilbao",
    especialidades: ["Deglución", "Voz"],
    modalidad: "Presencial",
    experiencia: 15,
    colegiado: "48/1010",
    verificado: true,
    tarifa: 55,
    bio: "Disfagia neurológica y rehabilitación vocal en adultos.",
    resenas: [
      {
        autor: "Miguel A.",
        fecha: "Mar 2025",
        puntuacion: 5,
        texto: "Excelente trato y resultados.",
      },
    ],
  },
  {
    id: "andrea-gomez",
    nombre: "Andrea Gómez",
    foto: fotos[5],
    ciudad: "Málaga",
    especialidades: ["Sonidos del Habla", "Dificultades de aprendizaje", "TEA"],
    modalidad: "Online",
    experiencia: 7,
    colegiado: "29/4567",
    verificado: true,
    tarifa: 38,
    bio: "Terapia online con materiales personalizados. Seguimiento semanal con familias.",
    resenas: [],
  },
  {
    id: "david-perez",
    nombre: "David Pérez",
    foto: fotos[6],
    ciudad: "Zaragoza",
    especialidades: ["Neurologopedia", "Deglución"],
    modalidad: "Ambas",
    experiencia: 9,
    colegiado: "50/2211",
    verificado: false,
    tarifa: 42,
    bio: "Terapia miofuncional y orofacial en todas las edades.",
    resenas: [],
  },
  {
    id: "carmen-vidal",
    nombre: "Carmen Vidal",
    foto: fotos[7],
    ciudad: "Granada",
    especialidades: ["Atención temprana", "TEA"],
    modalidad: "Ambas",
    experiencia: 11,
    colegiado: "18/3344",
    verificado: true,
    tarifa: 46,
    bio: "Atención temprana y acompañamiento familiar. Especializada en TEA.",
    resenas: [
      { autor: "Laura M.", fecha: "May 2025", puntuacion: 5, texto: "Cariño y profesionalidad." },
    ],
  },
];

export function promedio(r: Resena[]) {
  if (!r.length) return 0;
  return r.reduce((a, b) => a + b.puntuacion, 0) / r.length;
}
