/** The drawings and what each one shows (its alt text). File names stay neutral: every page's files share one folder. */
const files = import.meta.glob<string>('../assets/art/*.svg', { eager: true, query: '?url', import: 'default' });

const alts = {
  'about-tree': 'Drawing of a tree with small houses in its branches and two people standing below it',
  'acute-care': 'Drawing of a doctor holding an umbrella over a person in the rain',
  admission: 'Drawing of a doctor showing a family member with a bag to a hospital bed',
  arriving: 'Drawing of a visitor walking through an open door to the reception desk',
  'assess-child': 'Drawing of a child playing with a toy train while a counsellor takes notes',
  'bedside-care': 'Drawing of a person resting in a hospital bed while a doctor checks on them',
  'care-assessment': 'Drawing of a doctor taking notes while a person talks across the table',
  'care-breathing': 'Drawing of a person sitting quietly outdoors',
  'care-family': 'Drawing of a family and a counsellor talking around a table',
  'care-group': 'Drawing of four people talking in a circle',
  'care-play': 'Drawing of a child painting on an easel beside a counsellor sitting on the floor',
  'care-review': 'Drawing of a person at a desk looking at a calendar',
  'care-school': 'Drawing of a parent and a child outside a school',
  'care-work': 'Drawing of a person leaving for work outside a shop while a family member waves',
  'close-to-home': 'Drawing of a hospital building among houses, with a person on the road outside',
  'coping-plan': 'Drawing of a counsellor and a doctor looking at a rising line on a board',
  'counselling-and-therapy': 'Drawing of two people talking in armchairs',
  'day-care': 'Drawing of a person walking between home and the hospital during the day',
  'emergency-psychiatry': 'Drawing of the hospital at night with its lights on and an ambulance outside',
  families: 'Drawing of a family on a sofa with a doctor beside them',
  faqs: 'Drawing of two people talking, one asking a question and one answering it',
  'home-care': 'Drawing of two people on a sofa at home with their doctor on a screen',
  'money-jar': 'Drawing of two people at a table with a jar of coins between them',
  'not-found': 'Drawing of a person with a map beside a signpost',
  'out-of-the-mist': 'Drawing of a person walking out of the mist towards the sun',
  privacy: 'Drawing of a person putting a folder into a locked cabinet',
  'psychiatry-consultation': 'Drawing of a psychiatrist and a patient talking in armchairs by a window',
  routine: 'Drawing of a person stretching in the morning and eating in the evening, with a clock between',
  'services-hub': 'Drawing of a hospital building with doctors and visitors at the door',
  'step-call': 'Drawing of a person on the phone beside a calendar',
  'step-card': 'Drawing of a visitor talking to the front desk',
  'step-plan': 'Drawing of a patient and a doctor looking at a written plan',
  terms: 'Drawing of a person signing a paper at a desk',
  'therapy-cbt': 'Drawing of two people looking at three linked pictures: a cloud, a heart and footprints',
  'therapy-dbt': 'Drawing of a person riding a wave on a surfboard',
  'therapy-person-centred': 'Drawing of a person writing on a large open book as a butterfly flies out',
} as const;

export type ArtName = keyof typeof alts;

export function art(name: ArtName): { src: string; alt: string } {
  const src = files[`../assets/art/${name}.svg`];
  if (!src) throw new Error(`No drawing called "${name}" in src/assets/art`);
  return { src, alt: alts[name] };
}
