import VipButton from '@/components/vip/ui/VipButton';
import { ArrowRight, Play } from 'lucide-react';

const HeroSection = () => {
    return (
        <section className="relative flex min-h-screen items-center overflow-hidden bg-vip-bg vip-dot-pattern">
            {/* Ambient glow blobs */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
            >
                <div className="absolute -top-40 left-1/4 h-[600px] w-[600px] rounded-full bg-vip-emerald/5 blur-[140px]" />
                <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-vip-emerald/8 blur-[120px]" />
            </div>

            <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-32 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-0">
                {/* Text */}
                <div className="text-center lg:text-left">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-vip-emerald/20 bg-vip-emerald/5 px-4 py-1.5 animate-vip-fade-in">
                        <span className="h-1.5 w-1.5 rounded-full bg-vip-emerald animate-vip-glow-pulse" />
                        <span className="text-xs font-semibold text-vip-emerald tracking-wide">
                            La plataforma de acceso exclusivo
                        </span>
                    </div>

                    <h1 className="animate-vip-fade-up opacity-0-anim delay-100 text-4xl font-extrabold leading-tight tracking-tight text-vip-text sm:text-5xl xl:text-6xl">
                        Una nueva forma de{' '}
                        <span className="vip-gradient-text">conectar</span> con lo que realmente importa
                    </h1>

                    <p className="animate-vip-fade-up opacity-0-anim delay-200 mt-6 text-lg leading-relaxed text-vip-muted max-w-xl mx-auto lg:mx-0">
                        Diseñado para quienes buscan experiencias diferentes. Una tarjeta que abre puertas a una red cuidadosamente seleccionada.
                    </p>

                    <div className="animate-vip-fade-up opacity-0-anim delay-300 mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                        <VipButton href="/quienes-somos" size="lg">
                            Conocer más
                            <ArrowRight className="h-5 w-5" />
                        </VipButton>
                        <VipButton href="/aliados" size="lg" variant="outline">
                            Explorar aliados
                        </VipButton>
                    </div>

                    {/* Social proof */}
                    <div className="animate-vip-fade-up opacity-0-anim delay-500 mt-12 flex items-center justify-center gap-8 lg:justify-start">
                        {[
                            { value: '+50', label: 'Aliados' },
                            { value: '+1K', label: 'Miembros' },
                            { value: '5★', label: 'Experiencia' },
                        ].map(({ value, label }) => (
                            <div key={label} className="text-center lg:text-left">
                                <p className="text-2xl font-bold text-vip-emerald">{value}</p>
                                <p className="text-xs text-vip-muted">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Hero Visual */}
                <div className="flex items-center justify-center animate-vip-fade-in delay-200">
                    <div className="relative">
                        {/* Outer glow ring */}
                        <div className="absolute inset-0 rounded-3xl bg-vip-emerald/10 blur-2xl animate-vip-glow-pulse" />

                        {/* Card image */}
                        <div className="relative animate-vip-float rounded-3xl overflow-hidden vip-border-gradient">
                            <img
                                src="/images/VIP_CLICK_CARD.png"
                                alt="Vip Click Card — Tarjeta premium"
                                className="w-full max-w-md rounded-3xl object-cover"
                                loading="eager"
                            />
                        </div>

                        {/* Floating badge — top right */}
                        <div className="absolute -right-6 top-8 hidden animate-vip-fade-in delay-500 rounded-2xl border border-vip-emerald/20 bg-vip-surface/90 px-4 py-3 backdrop-blur-xl shadow-xl sm:flex flex-col gap-1">
                            <p className="text-xs text-vip-muted">Acceso activo</p>
                            <div className="flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-vip-emerald animate-pulse" />
                                <p className="text-sm font-semibold text-vip-text">Red disponible</p>
                            </div>
                        </div>

                        {/* Floating badge — bottom left */}
                        <div className="absolute -left-6 bottom-8 hidden animate-vip-fade-in delay-600 rounded-2xl border border-vip-emerald/20 bg-vip-surface/90 px-4 py-3 backdrop-blur-xl shadow-xl sm:flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-vip-emerald/20">
                                <Play className="h-4 w-4 text-vip-emerald" />
                            </div>
                            <div>
                                <p className="text-xs text-vip-muted">Experiencias</p>
                                <p className="text-sm font-semibold text-vip-text">Listas para ti</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
