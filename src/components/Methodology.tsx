import { Eyebrow } from './ui/Eyebrow';
import {
  Calculator,
  PieChart as PieChartIcon,
  UtensilsCrossed,
  Smartphone,
  Target
} from 'lucide-react';
import catProteinas from '../assets/cat-proteinas.jpg';
import catCarbohidratos from '../assets/cat-carbohidratos.jpg';
import catGrasas from '../assets/cat-grasas.jpg';
import heroPlato from '../assets/hero-plato.jpg';
import bannerPlato from '../assets/banner-plato.jpg';

const LEARNING_STEPS = [
  {
    step: '01',
    title: 'Cálculo de calorías',
    icon: Calculator,
    thumb: heroPlato
  },
  {
    step: '02',
    title: 'Distribución de calorías en macros',
    icon: PieChartIcon,
    thumb: catProteinas
  },
  {
    step: '03',
    title: 'Registro en app',
    icon: Smartphone,
    thumb: catCarbohidratos
  },
  {
    step: '04',
    title: 'Adapta tus calorías a tu objetivo',
    icon: Target,
    thumb: catGrasas
  },
  {
    step: '05',
    title: 'Pesaje crudo vs. cocido',
    icon: UtensilsCrossed,
    thumb: bannerPlato
  }
];

export function Methodology() {
  return (
    <section id="metodologia" className="relative scroll-mt-24 overflow-hidden bg-cream-50 py-16 sm:py-20">
      <div
        className="pointer-events-none absolute -left-24 top-16 h-64 w-64 rounded-full bg-lime-brand/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-forest-300/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Eyebrow>Temario oficial</Eyebrow>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold uppercase tracking-tight text-forest-950 sm:text-4xl lg:text-[2.75rem]">
            ¿Qué aprenderás acá?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Los 5 pilares clave para calcular, medir y ajustar tu alimentación con precisión.
          </p>
        </div>

        {/* Tarjetas con animaciones suaves y miniaturas discretas */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6">
          {LEARNING_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group relative flex w-[calc(50%-0.6rem)] flex-col items-center justify-between overflow-hidden rounded-2xl border border-cream-200 bg-white p-6 text-center shadow-[0_10px_25px_-12px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 hover:border-forest-900 hover:shadow-card hover:ring-2 hover:ring-lime-brand/40 sm:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]"
              >
                {/* Miniatura sutil y discreta en la esquina */}
                <img
                  src={item.thumb}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute right-2.5 top-2.5 h-8 w-8 rounded-full object-cover opacity-35 grayscale-[40%] ring-1 ring-forest-900/10 transition-all duration-300 group-hover:scale-110 group-hover:opacity-75 group-hover:grayscale-0"
                />

                {/* Pill de parte */}
                <span className="mb-3 rounded-full bg-cream-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-forest-700 transition-colors duration-300 group-hover:bg-forest-950 group-hover:text-lime-brand">
                  Parte {item.step}
                </span>

                {/* Ícono circular con animación */}
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-forest-950 bg-cream-50 text-forest-950 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-lime-brand group-hover:shadow-glow sm:h-24 sm:w-24">
                  <Icon className="h-10 w-10 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11" strokeWidth={1.8} aria-hidden="true" />
                </div>

                {/* Texto claro y directo */}
                <div className="flex flex-1 flex-col justify-center">
                  <h3 className="text-xs font-black uppercase tracking-wider text-forest-950 transition-colors duration-300 group-hover:text-forest-800 sm:text-sm">
                    {item.title}
                  </h3>
                </div>

                {/* Barra inferior animada */}
                <span
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime-brand transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
