/**
 * Color "tones" used to give cards and groups their own accent.
 * Class names are written out in full so Tailwind can find them.
 */
export type Tone = 'teal' | 'indigo' | 'violet' | 'amber' | 'rose' | 'sky';

export interface ToneClasses {
  text: string;
  soft: string;
  border: string;
  bar: string;
  glow: string;
  dot: string;
}

export const tones: Record<Tone, ToneClasses> = {
  teal: {
    text: 'text-accent',
    soft: 'bg-accent/10',
    border: 'hover:border-accent/50',
    bar: 'from-accent to-sky',
    glow: 'hover:shadow-accent/15',
    dot: 'bg-accent',
  },
  indigo: {
    text: 'text-indigo',
    soft: 'bg-indigo/10',
    border: 'hover:border-indigo/50',
    bar: 'from-indigo to-violet',
    glow: 'hover:shadow-indigo/15',
    dot: 'bg-indigo',
  },
  violet: {
    text: 'text-violet',
    soft: 'bg-violet/10',
    border: 'hover:border-violet/50',
    bar: 'from-violet to-rose',
    glow: 'hover:shadow-violet/15',
    dot: 'bg-violet',
  },
  amber: {
    text: 'text-amber',
    soft: 'bg-amber/10',
    border: 'hover:border-amber/50',
    bar: 'from-amber to-rose',
    glow: 'hover:shadow-amber/15',
    dot: 'bg-amber',
  },
  rose: {
    text: 'text-rose',
    soft: 'bg-rose/10',
    border: 'hover:border-rose/50',
    bar: 'from-rose to-violet',
    glow: 'hover:shadow-rose/15',
    dot: 'bg-rose',
  },
  sky: {
    text: 'text-sky',
    soft: 'bg-sky/10',
    border: 'hover:border-sky/50',
    bar: 'from-sky to-indigo',
    glow: 'hover:shadow-sky/15',
    dot: 'bg-sky',
  },
};

const order: Tone[] = ['teal', 'indigo', 'violet', 'amber', 'rose', 'sky'];

/** Cycle through tones by index so neighbors always differ. */
export const toneAt = (i: number): Tone => order[i % order.length]!;
