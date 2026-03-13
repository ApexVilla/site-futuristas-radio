import { Course, Graduate } from './types';

export const courses: Course[] = [
    {
        id: '1',
        title: 'Locución, Oratoria y Producción', // Shortened title for card, long one in modal maybe? Or just use long one.
        description: 'Curso completo, redactado y preparado estilo universitario, con la finalidad de que el alumno aprenda conceptos y técnicas importantes de Comunicación Social, Locución, Oratoria, Dicción, Periodismo y Comunicación Efectiva.',
        icon: 'Mic',
        image: '/course-locution.png',
        rating: 5.0,
        students: 1500,
        price: 0,
        isPromo: true,
        benefits: [
            'Mejora tu comunicación al hablar frente al público y ante el micrófono',
            'Desarrollo de habilidades expresivas en el ámbito de la locución y comunicación personal',
            'Modalidad: Online',
            'Certificación de alto nivel'
        ],
        learningOutcomes: [
            'Técnicas avanzadas de locución y manejo de voz',
            'Dominio del miedo escénico y oratoria persuasiva',
            'Producción y dirección de programas radiales',
            'Desarrollo de marca personal en medios'
        ],
        pensum: [
            'Locución.',
            'Oratoria, Dicción.',
            'Inadecuaciones Léxicas al Hablar.',
            'Cómo Utilizar Conectores al Hablar.',
            'La Improvisación.',
            'Identificaciones de la Radio.',
            'Leer Correctamente en lo Personal y en Radio (Práctica y Corrección).',
            'Decodificación de La Lectura.',
            'Hablar Correctamente y con Elocuencia (Palabras Correctas e Incorrectas).',
            'Corregir y Perfeccionar las inadecuaciones léxicas al hablar (Ejercicios, Audios y Práctica).',
            'Periodismo: Tipos de Noticiarios en Radio y Narración de Noticias (Práctica).',
            'Redactar y Grabar varias formas de Spot Publicitario para Radio.',
            'Producción y Redacción de Diferentes Tipos de Programas de Radio.',
            'Redactar, producir y grabar un programa de Radio.',
            'Ética de un Comunicador y Locutor(a) Profesional.',
            'Legislación de la Radio en Venezuela.',
            'Práctica de Ejercicios de Lectura, Dicción, Articulación, Oratoria, Respiración Diafragmática, Tips y Mucho Más.'
        ],
        observations: [
            'El alumno trabajará con cada guía en físico por materia enviada digitalmente.',
            'Se enviarán audios con explicación de cada punto por materias y ejemplos grabados por el Profesor Jhonny Gutiérrez.',
            'Utilizamos material audiovisual: Videos explicativos y diapositivas.',
            'Al final del curso, el alumno debe realizar y entregar 2 asignaciones como proyecto final para graduarse.'
        ]
    },
    {
        id: '2',
        title: 'Oratoria, Dicción y Conferencias',
        description: 'Domina el arte de hablar en público con excelente dicción y estructura discursos impactantes.',
        icon: 'Speech',
        image: '/course-oratory.png',
        rating: 4.8,
        students: 890,
        price: 0,
        benefits: [
            'Seguridad escénica total',
            'Dicción perfecta y sin vicios',
            'Capacidad para dar conferencias',
            'Liderazgo comunicacional'
        ],
        learningOutcomes: [
            'Eliminación de muletillas y vicios fonéticos',
            'Estructura de disursos y storytelling',
            'Lenguaje corporal para conferencistas',
            'Técnicas de respiración y proyección'
        ]
    },
    {
        id: '7',
        title: 'Podcast',
        description: 'Crea, produce y monetiza tu propio contenido en audio con estándares profesionales.',
        icon: 'Podcast',
        image: '/course-podcast.png',
        rating: 4.8,
        students: 1100,
        price: 0,
        benefits: [
            'Tu propio canal de comunicación',
            'Estrategias de monetización',
            'Edición y montaje de audio',
            'Distribución en Spotify y plataformas'
        ],
        learningOutcomes: [
            'Concepto y nicho de mercado',
            'Grabación y edición con software profesional',
            'Marketing para Podcasters',
            'Entrevistas y guiones para audio'
        ]
    },
    {
        id: '6',
        title: 'Spot Publicitario',
        description: 'Técnicas de interpretación comercial para Radio, TV y Redes Sociales.',
        icon: 'Tv',
        image: '/course-spot.png',
        rating: 4.7,
        students: 340,
        price: 0,
        benefits: [
            'Portafolio de demos comerciales',
            'Trabajo como talento de voz freelance',
            'Versatilidad de estilos (Promo, Institucional, Caracterización)',
            'Manejo de intenciones de venta'
        ],
        learningOutcomes: [
            'Interpretación de guiones publicitarios',
            'Matices y colores de la voz',
            'Sincronización (Lip-sync)',
            'Grabación de demos de alta calidad'
        ]
    },
    {
        id: '8',
        title: 'Periodismo',
        description: 'Fundamentos de investigación, redacción y presentación de noticias para medios actuales.',
        icon: 'Newspaper',
        image: '/course-journalism.png',
        rating: 4.6,
        students: 580,
        price: 0,
        benefits: [
            'Credibilidad periodística',
            'Técnicas de entrevista avanzadas',
            'Redacción para web y redes',
            'Cobertura de eventos en vivo'
        ],
        learningOutcomes: [
            'Géneros periodísticos (Noticia, Crónica, Reportaje)',
            'Ética y verificación de fuentes',
            'Periodismo móvil (MoJo)',
            'Presentación de noticieros en radio y TV'
        ]
    }
];

export const initialGraduates: Graduate[] = [
    {
        id: '3',
        name: 'Edgardo Cordero',
        courseId: '1',
        graduationDate: '2016-03-15',
        comment: 'Orgulloso de formar parte de la familia de Futuristas de la Radio.',
        image: '/graduado-edgardo.png'
    },
    {
        id: '4',
        name: 'Nuevo Graduado',
        courseId: '1',
        graduationDate: '2024-04-20',
        comment: 'Gracias por las herramientas brindadas.',
        image: '/graduado-nuevo.jpg'
    },
    {
        id: '5',
        name: 'Egresado',
        courseId: '1',
        graduationDate: '2018-12-15',
        comment: 'Una experiencia transformadora.',
        image: '/graduado-1.jpg'
    },
    {
        id: '6',
        name: 'Egresado',
        courseId: '2',
        graduationDate: '2022-11-20',
        comment: 'La mejor decisión para mi carrera profesional.',
        image: '/graduado-2.png'
    },
    {
        id: '7',
        name: 'Egresado',
        courseId: '1',
        graduationDate: '2018-03-15',
        comment: 'Excelentes profesores y ambiente de aprendizaje.',
        image: '/graduado-3.png'
    },
    {
        id: '8',
        name: 'Graduado',
        courseId: '1',
        graduationDate: '2025-01-15',
        comment: 'Una experiencia única que transformó mi carrera.',
        image: '/9b562520-ea63-48d5-ac2e-eb784b8031f5.jpeg'
    },
];
