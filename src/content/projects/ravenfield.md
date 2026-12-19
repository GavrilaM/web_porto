---
title: Ravenfield Chat Reborn
slug: ravenfield
category: Game mod
year: 2026
order: 2
featured: true
caption: "An offline chat system where bots remember rivals and check sightings before speaking."
planning:
  title: Catch a stale warning
  decision: A tank can disappear while a bot types. I check the sighting again just before sending and drop the warning if the bot has lost sight of it.
  anchor: lobby
related:
  slug: claudia
  note: "Compare Ravenfield’s scripted dialogue with a companion that answers questions about a colony."
draft: false
demo: false
status: v0.3
tags: [Ravenscript, Lua, Unity, Game AI]
shortDescription: One player. All the noise of a full lobby. This offline Ravenfield mod gives bots a memory for rivals, a reason to speak and a chance to talk back.
repository: https://github.com/GavrilaM/ravenfield-bot-communication-mod
liveUrl: https://github.com/GavrilaM/ravenfield-bot-communication-mod/raw/refs/heads/main/ChatReborn.rfc
cover:
  src: /work/ravenfield/cover.webp
  alt: A blue radio operator looks across a bay at a red flag above a coastal outpost.
---

## Giving a name a history

Ravenfield already gives each bot a name on the scoreboard. I wanted a player to recognize that name the next time it appeared. I started with a question the game could answer reliably. Who keeps sending this particular bot back to spawn?

Ravenscript listens for damage, kills, orders, captures and vehicle losses. A bot’s identity follows the actor, so two bots with the same name have separate histories. A respawn clears the killstreak but preserves personality and recent encounters. A new match clears the history.

Each identity keeps **six encounters for up to 90 seconds** and **four completed exchanges for up to 60 seconds**. That gives a bot time to remember a rival without carrying every event through the match.

## Who gets to speak?

A competitive bot is more likely to react to a rematch. A tactical one favors objectives. A casual one might laugh at a mistake, while a quiet one waits longer between messages. Eight writing styles give bots with similar priorities different voices.

The Chat Director checks urgency, audience, cooldowns and recent wording before picking an authored line. It applies typing quirks before inserting names and locations, keeping those details intact. The whole system runs locally without a language model.

A bot can lose sight of a tank while typing. The director checks again just before sending. Only a delivered opener can trigger a reply, and each opener gets at most one.

## Keeping the feed readable

Starting at 48 bots, the director can divide the lobby into regular speakers, short-message writers, responders and listeners. The queue holds eight messages, while the overlay shows at most seven. A burst of kills can change who gets the next line without filling the screen.

Most work starts with a game event. The remaining checks run in small batches, and Unity UI updates when the text or visibility changes. These are limits on work and screen space. Their effect on in-game frame rate still needs measurement.

## Shipping one file

Python assembles the Ravenscript modules into one Unity TextAsset. A C# editor tool wires the overlay to the mutator prefab, checks configuration and reopens the exported package for validation. The public repository distributes the packaged mod and installation notes.
