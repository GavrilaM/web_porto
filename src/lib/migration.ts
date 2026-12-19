import traces from '../data/genesis-policy.json'

// Each key describes the memory capacity and whether A1, A2–8 and B meet
// the 80% threshold. scripts/genesis-policy.cs samples the actual C# policy.
export function journey(first: number, later: number, across: number, capacity: number) {
  const flags = [first, later, across].map((value) => Number(value >= 80)).join('')
  const trace = traces[(capacity + '-' + flags) as keyof typeof traces]
  let location = 'A'
  let crossings = 0
  const frames = trace.map((action, i) => {
    const source = location
    const exit = source === 'A' ? 'B' : 'A'
    const ration = source === 'B' ? across : i === 0 ? first : later
    const reasons: Record<string, string> = {
      fed: 'The ration meets the 80% threshold.',
      wait: 'One lean month in this valley. P1 waits until next month.',
      avoid: 'P1 remembers a shortage in ' + exit + ' and avoids the pass.',
      cross:
        crossings === 0
          ? 'Two lean months in A. Food in B is still unknown.'
          : 'Two lean months here. P1 has forgotten the shortage in ' + exit + '.',
    }
    if (action === 'cross') {
      location = exit
      crossings++
    }
    return { month: i + 1, source, ration, destination: location, action, reason: reasons[action] }
  })
  return { frames, crossings }
}
