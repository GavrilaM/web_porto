// Illustrative branches based on the public v0.3 rules. Names are examples.
export const moments = [
  {
    id: 'squad',
    name: 'Double kill',
    headline: 'Who gets the credit?',
    alt: 'Two blue squadmates in a trench. One raises two fingers above the ridgeline.',
    event: 'Miller takes down two different opponents in one life, less than twelve seconds apart.',
    change: 'Make Miller the human player',
    lines: [
      ['Jackson', 'wait Miller was that two?'],
      ['Miller', 'both mine lol'],
    ],
    channel: 'All',
    rule: 'The squad can recognize the double. Once Jackson’s message appears, Miller can answer it.',
    alternate:
      'Jackson can still call out the double. The mod leaves the human player’s reply to them.',
    kept: 1,
  },
  {
    id: 'rival',
    name: 'Payback',
    headline: 'A rivalry survives respawn.',
    alt: 'Blue and red rivals face each other across a narrow strip of coast.',
    event: 'Miller has beaten Reed twice recently. Reed finally wins their next encounter.',
    change: 'Clear their encounter history',
    lines: [['Reed', 'one back, Miller. keep the change']],
    channel: 'All',
    rule: 'Reed’s record connects both losses to the same opponent. That makes a payback line eligible.',
    alternate:
      'With no earlier loss on record, there’s no evidence for a rematch. A generic reaction is still possible.',
    kept: 0,
  },
  {
    id: 'scout',
    name: 'Tank sighting',
    headline: 'Is that warning still true?',
    alt: 'A blue scout spots a red tank on a road near a hilltop windmill.',
    event: 'Parker spots an occupied enemy tank near West and starts typing a team warning.',
    change: 'Lose sight of the tank while typing',
    lines: [['Parker', 'enemy tank near West']],
    channel: 'Team',
    rule: 'Parker still sees the tank at delivery. The director can send the warning to teammates.',
    alternate:
      'The sighting fails its final check. The director drops the warning before anyone can act on stale information.',
    kept: 0,
  },
] as const
