---
title: Genesis
slug: genesis
category: Simulation
year: 2026
order: 0
featured: true
openingPrint: true
caption: "A C# simulation that tracks one traveller without counting them twice."
planning:
  title: Count people once
  decision: I give one traveller an identity inside the group. That leaves 19 anonymous people and one named traveller sharing the same food.
  anchor: replay
related:
  slug: ravenfield
  note: "A traveller remembers a food shortage. A bot remembers a rival. See how that memory shapes a reply."
draft: false
demo: false
status: Prototype 0.5.0
tags: ["C#", .NET 10, xUnit, CLI]
shortDescription: I built a population simulator in C# to follow one person through a world of thousands. Can the engine track someone without changing what happens to them?
repository: https://github.com/GavrilaM/genesis/tree/codex/genesis-prototype-001
cover:
  src: /work/genesis/cover-960.webp
  alt: A lone traveller in a vermilion cloak looks across a winding river valley.
  responsive: true
---

## Twenty people, one identity

Start with twenty people in one region. Give one of them a name, a memory and a choice. If the simulation adds that person to the existing group, there are suddenly twenty-one mouths to feed.

Genesis gives P1 an identity **within** the original twenty. The group shares ten rations. When the engine accepts P1’s move, it reserves that person before moving anyone else. Nineteen remain in A, one arrives in B, and nobody eats twice.

## What can P1 actually know?

The map shows both regions. P1 knows only the local food supply, a route out and the cost of taking it. The decision rule, `survival-v1`, keeps up to eight dated feeding records. Two consecutive months below 80% in the same place can prompt a move.

In this experiment there’s only one exit. P1 takes it without knowing what grows across the pass. The next feeding record is the first evidence that the move paid off.

## Replaying the decision

Genesis runs from the command line. The `cognition-demo` command records two runs with births, mortality pressures and ordinary migration switched off. That leaves one difference to inspect. In **Decide**, P1 can act on a memory. In **Observe only**, the engine records the same early shortage without taking action.

The [recorded decision](https://github.com/GavrilaM/genesis/blob/79f439004fddf9311003b177a24488b091630e7e/docs/results/phase1b/demo.json) links the observation, earlier memory and accepted move. The landscape is an illustration. The counts and food shares come from the simulation.
