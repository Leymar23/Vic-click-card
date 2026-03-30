// ─── Navigation ──────────────────────────────────────────────────────────────
export interface NavItem {
    readonly label: string;
    readonly href: string;
}

// ─── How It Works ────────────────────────────────────────────────────────────
export interface Step {
    readonly number: string;
    readonly title: string;
    readonly description: string;
}

// ─── Value Proposition ───────────────────────────────────────────────────────
export interface ValueItem {
    readonly icon: string;
    readonly title: string;
    readonly description: string;
}

// ─── Allies / Partners ───────────────────────────────────────────────────────
export const ALLY_CATEGORIES = [
    'Todos',
    'Restaurantes',
    'Servicios',
    'Entretenimiento',
    'Salud & Bienestar',
    'Comercio',
] as const;

export type AllyCategory = (typeof ALLY_CATEGORIES)[number];

export interface Ally {
    readonly id: number;
    readonly name: string;
    readonly category: AllyCategory;
    readonly description: string;
    readonly initials: string;
    readonly accentColor: string;
}

// ─── Promotions ──────────────────────────────────────────────────────────────
export interface Promotion {
    readonly id: number;
    readonly title: string;
    readonly category: string;
    readonly description: string;
    readonly badge?: string;
    readonly gradient: string;
}

// ─── About / Differentiators ─────────────────────────────────────────────────
export interface Differentiator {
    readonly icon: string;
    readonly title: string;
    readonly description: string;
}

// ─── Contact ─────────────────────────────────────────────────────────────────
export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

// ─── UI Variants ─────────────────────────────────────────────────────────────
export type ButtonVariant = 'primary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
