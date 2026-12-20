import { Leaf, ListOrdered, Shuffle, Truck } from 'lucide-react';
import { RULES, STEPS } from '../data/breakData';
import Section from './Section';

const ruleIcons = [ListOrdered, Shuffle, Truck];

export default function HowItWorks() {
  return (
    <Section
      id="como-funciona"
      theme="cream"
      edge="wave"
      title="Como funciona"
      subtitle="Três passos para entrar e as regras do break."
      decoration={
        <Leaf
          className="pointer-events-none absolute -right-2 top-4 hidden h-44 w-44 origin-bottom animate-sway text-leaf lg:block"
          strokeWidth={1}
          aria-hidden
        />
      }
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="mb-6 font-display text-xl font-extrabold">Passo a passo</h3>
          <ol className="relative ml-5 space-y-8 border-l-2 border-dashed border-night/30 pl-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="absolute -left-[53px] top-0 flex h-10 w-10 -skew-x-6 items-center justify-center bg-night font-display text-xl font-black text-leaf">
                  {i + 1}
                </span>
                <p className="font-display text-lg font-extrabold">{step.title}</p>
                <p className="mt-1 text-night/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="mb-6 font-display text-xl font-extrabold">Regras do break</h3>
          <ul className="space-y-3">
            {RULES.map((rule, i) => {
              const Icon = ruleIcons[i % ruleIcons.length];
              return (
                <li key={rule.title} className="flex gap-4 rounded-2xl border-2 border-night/10 bg-white/60 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-moss text-leaf-light">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-lg font-extrabold">{rule.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-night/75">{rule.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
