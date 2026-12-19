// Editorial samples for the portfolio. These are not logged model responses.
export const tones = ['Sarcastic', 'Friendly', 'Professional'] as const
type Mood = 'Alert' | 'Idle' | 'Amused' | 'Happy' | 'Worried'
type Scene = {
  id: string
  label: string
  context: string
  lines: Record<(typeof tones)[number], [Mood, string]>
}

export const scenes: Scene[] = [
  {
    id: 'food',
    label: 'Empty pantry',
    context: '3 hungry colonists · 0 meals',
    lines: {
      Sarcastic: [
        'Amused',
        'Three people, zero meals. Bold menu. Remember that nutrient paste research?',
      ],
      Friendly: [
        'Worried',
        'I’m worried about Ileana. Can we get the paste dispenser running before she goes to bed?',
      ],
      Professional: [
        'Worried',
        'No prepared meals remain. Check the dispenser and its hoppers. All three colonists need food.',
      ],
    },
  },
  {
    id: 'raid',
    label: 'Raid',
    context: 'Hostiles approaching · East gate',
    lines: {
      Sarcastic: [
        'Alert',
        'Visitors at the east gate. Judging by the rifles, they’re skipping the gift exchange.',
      ],
      Friendly: [
        'Alert',
        'Leon’s still outside the east gate. Let’s get him back inside before the raiders reach him.',
      ],
      Professional: [
        'Alert',
        'Raiders approaching from the east. Recall the outdoor crew and move defenders to cover.',
      ],
    },
  },
  {
    id: 'research',
    label: 'Research done',
    context: 'Battery research · Complete',
    lines: {
      Sarcastic: [
        'Amused',
        'We can store electricity now. The wind turbine is free to take weekends off.',
      ],
      Friendly: [
        'Happy',
        'We did it! Let’s tuck a battery under a roof so the freezer can keep running on calm nights.',
      ],
      Professional: [
        'Happy',
        'Battery research complete. Add covered storage to the grid before expanding the freezer.',
      ],
    },
  },
  {
    id: 'weather',
    label: 'Clear skies',
    context: '12°C · Clear skies',
    lines: {
      Sarcastic: [
        'Amused',
        'Clear skies, twelve degrees. Even the weather has its act together today.',
      ],
      Friendly: [
        'Idle',
        'Look at that sky. If Arielle still wants to take a walk, this might be her chance.',
      ],
      Professional: [
        'Idle',
        'Clear conditions. Outdoor temperature is 12°C. A good window for roof repairs.',
      ],
    },
  },
]
