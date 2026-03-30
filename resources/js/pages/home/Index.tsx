import { Head } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import {
    HeroSection,
    HowItWorks,
    ValueCards,
    AlliesScroll,
    FeaturedPromos,
    CtaSection,
} from '@/components/vip';
import SectionTitle from '@/components/vip/ui/SectionTitle';
import { USER_VALUES, BUSINESS_VALUES, ALLIES, PROMOTIONS } from '@/data/vip-data';

// ─── Intro Section ────────────────────────────────────────────────────────────
const IntroSection = () => (
    <section className="bg-vip-surface/20 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <SectionTitle
                label="Qué es"
                title="Una plataforma construida para experiencias con propósito"
                subtitle="Vip Click Card es el puente entre personas que valoran la calidad y los negocios que la ofrecen. No es un programa más; es un ecosistema de conexiones con significado."
                centered
            />
        </div>
    </section>
);

// ─── Vision Section ───────────────────────────────────────────────────────────
const VisionSection = () => (
    <section className="bg-vip-bg py-24 vip-grid-pattern">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-vip-emerald">
                Nuestra visión
            </p>
            <blockquote className="text-2xl font-light leading-relaxed text-vip-text sm:text-3xl">
                "Ser la plataforma de referencia que conecta personas con experiencias que transforman
                su forma de{' '}
                <span className="vip-gradient-text font-semibold">vivir y relacionarse.</span>"
            </blockquote>
            <p className="mt-8 text-base leading-relaxed text-vip-muted max-w-2xl mx-auto">
                Construimos una red donde cada interacción es una oportunidad de crecer, conectar y
                descubrir algo nuevo. La tecnología al servicio de lo que realmente importa: las personas.
            </p>
        </div>
    </section>
);

// ─── Page ────────────────────────────────────────────────────────────────────
const Index = () => {
    return (
        <>
            <Head>
                <title>Vip Click Card — Acceso exclusivo a experiencias seleccionadas</title>
                <meta
                    name="description"
                    content="Vip Click Card es la plataforma que conecta personas con experiencias únicas y negocios de calidad. Únete y descubre un mundo diferente."
                />
            </Head>

            <HeroSection />
            <IntroSection />
            <HowItWorks />
            <ValueCards userValues={USER_VALUES} businessValues={BUSINESS_VALUES} />
            <AlliesScroll allies={ALLIES.slice(0, 8)} />
            <FeaturedPromos promotions={PROMOTIONS} limit={3} />
            <VisionSection />
            <CtaSection />
        </>
    );
};

Index.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

export default Index;
