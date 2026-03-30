import type { Ally, NavItem, Promotion, Step, ValueItem, Differentiator } from '@/types/vip';

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
    { label: 'Inicio', href: '/' },
    { label: 'Quiénes somos', href: '/quienes-somos' },
    { label: 'Aliados', href: '/aliados' },
    { label: 'Promociones', href: '/promociones' },
    { label: 'Contacto', href: '/contacto' },
];

// ─── How It Works ────────────────────────────────────────────────────────────
export const STEPS: Step[] = [
    {
        number: '01',
        title: 'Obtén tu tarjeta',
        description: 'Solicita tu Vip Click Card y únete a una red de acceso exclusivo diseñada para ti.',
    },
    {
        number: '02',
        title: 'Preséntala',
        description: 'Identifícate con tu tarjeta en cualquiera de nuestros aliados estratégicos.',
    },
    {
        number: '03',
        title: 'Vive la experiencia',
        description: 'Disfruta de experiencias cuidadosamente seleccionadas para elevar tu estilo de vida.',
    },
];

// ─── User Value Proposition ──────────────────────────────────────────────────
export const USER_VALUES: ValueItem[] = [
    {
        icon: 'KeyRound',
        title: 'Acceso exclusivo',
        description: 'Puertas que se abren para ti. Experiencias que no están al alcance de todos.',
    },
    {
        icon: 'Star',
        title: 'Experiencias seleccionadas',
        description: 'Cada aliado en nuestra red ha pasado por un riguroso proceso de selección.',
    },
    {
        icon: 'Zap',
        title: 'Simplicidad total',
        description: 'Una tarjeta. Infinitas posibilidades. Sin complicaciones, sin barreras.',
    },
    {
        icon: 'Globe',
        title: 'Red en crecimiento',
        description: 'Nuestra red de aliados se expande constantemente. Siempre hay algo nuevo.',
    },
];

// ─── Business Value Proposition ──────────────────────────────────────────────
export const BUSINESS_VALUES: ValueItem[] = [
    {
        icon: 'TrendingUp',
        title: 'Mayor visibilidad',
        description: 'Posiciona tu negocio frente a clientes premium y comprometidos con la calidad.',
    },
    {
        icon: 'RefreshCw',
        title: 'Clientes recurrentes',
        description: 'Genera vínculos duraderos con clientes que regresan por la experiencia.',
    },
    {
        icon: 'Heart',
        title: 'Fidelización real',
        description: 'Construye relaciones auténticas basadas en valor, no en transacciones.',
    },
    {
        icon: 'BarChart3',
        title: 'Información estratégica',
        description: 'Accede a datos valiosos sobre el comportamiento de tus mejores clientes.',
    },
];

// ─── Allies ──────────────────────────────────────────────────────────────────
export const ALLIES: Ally[] = [
    { id: 1, name: 'La Hacienda', category: 'Restaurantes', description: 'Gastronomía auténtica con ingredientes de temporada', initials: 'LH', accentColor: '#f59e0b' },
    { id: 2, name: 'Vida Plena Spa', category: 'Salud & Bienestar', description: 'Rituales de bienestar y relajación profunda', initials: 'VP', accentColor: '#a78bfa' },
    { id: 3, name: 'Cinemax Premium', category: 'Entretenimiento', description: 'Cine de autor y estrenos exclusivos', initials: 'CP', accentColor: '#f43f5e' },
    { id: 4, name: 'Club Elite Sport', category: 'Salud & Bienestar', description: 'Instalaciones de alto rendimiento', initials: 'CE', accentColor: '#38bdf8' },
    { id: 5, name: 'Hotel Boutique Nexus', category: 'Servicios', description: 'Hospitalidad de lujo en el corazón de la ciudad', initials: 'HN', accentColor: '#10b981' },
    { id: 6, name: 'Sorriso Dental', category: 'Salud & Bienestar', description: 'Odontología estética y especializada', initials: 'SD', accentColor: '#22d3ee' },
    { id: 7, name: 'Sky Lounge 360', category: 'Entretenimiento', description: 'Coctelería artesanal y vistas panorámicas', initials: 'SL', accentColor: '#fb7185' },
    { id: 8, name: 'Origen Café', category: 'Restaurantes', description: 'Café de especialidad y gastronomía local', initials: 'OC', accentColor: '#d97706' },
    { id: 9, name: 'LinguaViva', category: 'Servicios', description: 'Aprendizaje de idiomas con metodología premium', initials: 'LV', accentColor: '#6366f1' },
    { id: 10, name: 'Florecita Boutique', category: 'Comercio', description: 'Arte floral y diseño para momentos especiales', initials: 'FB', accentColor: '#ec4899' },
    { id: 11, name: 'Studio Frame', category: 'Servicios', description: 'Fotografía y video de autor', initials: 'SF', accentColor: '#f97316' },
    { id: 12, name: 'Dulce Artisan', category: 'Comercio', description: 'Pastelería de autor y chocolatería premium', initials: 'DA', accentColor: '#84cc16' },
];

// ─── Promotions ──────────────────────────────────────────────────────────────
export const PROMOTIONS: Promotion[] = [
    {
        id: 1,
        title: 'Noche de Alta Cocina',
        category: 'Gastronomía',
        description: 'Menú degustación de 7 tiempos con maridaje seleccionado. Una experiencia culinaria de autor.',
        badge: 'Exclusivo',
        gradient: 'from-amber-500/20 to-orange-600/10',
    },
    {
        id: 2,
        title: 'Ritual de Bienestar Total',
        category: 'Wellness',
        description: 'Jornada completa de relajación. Acceso total a instalaciones más tratamiento personalizado.',
        badge: 'Limitado',
        gradient: 'from-purple-500/20 to-pink-600/10',
    },
    {
        id: 3,
        title: 'Clase Magistral de Sommelier',
        category: 'Cultura & Arte',
        description: 'Descubre el mundo del vino con expertos. Cata guiada de etiquetas seleccionadas.',
        gradient: 'from-red-500/20 to-rose-600/10',
    },
    {
        id: 4,
        title: 'Brunch Panorámico Dominical',
        category: 'Gastronomía',
        description: 'Los mejores ingredientes, una vista inigualable y la mejor compañía. Solo domingos.',
        badge: 'Nuevo',
        gradient: 'from-emerald-500/20 to-teal-600/10',
    },
    {
        id: 5,
        title: 'Sesión Fotográfica Premium',
        category: 'Arte & Creatividad',
        description: 'Captura tu mejor versión con un fotógrafo profesional en locaciones exclusivas.',
        gradient: 'from-blue-500/20 to-indigo-600/10',
    },
    {
        id: 6,
        title: 'Tarde de Golf & Networking',
        category: 'Lifestyle',
        description: 'Conecta con personas afines mientras disfrutas una tarde en las mejores instalaciones.',
        badge: 'Exclusivo',
        gradient: 'from-green-500/20 to-emerald-600/10',
    },
];

// ─── Differentiators (About Page) ────────────────────────────────────────────
export const DIFFERENTIATORS: Differentiator[] = [
    {
        icon: 'Shield',
        title: 'Selección rigurosa',
        description: 'Cada aliado es evaluado para garantizar que cumple con los estándares de calidad Vip Click Card.',
    },
    {
        icon: 'Layers',
        title: 'Tecnología al servicio',
        description: 'Plataforma digital moderna que conecta a usuarios y comercios de forma inteligente y eficiente.',
    },
    {
        icon: 'Users',
        title: 'Comunidad exclusiva',
        description: 'Ser parte de Vip Click Card es pertenecer a una comunidad que valora las experiencias con propósito.',
    },
    {
        icon: 'LineChart',
        title: 'Datos que transforman',
        description: 'Insights estratégicos que permiten a los aliados tomar decisiones basadas en información real.',
    },
];
