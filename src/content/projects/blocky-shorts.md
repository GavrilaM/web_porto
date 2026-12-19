---
title: Blocky Shorts
slug: blocky-shorts
category: Animation
year: 2026
order: 4
featured: true
caption: "A voice track sets the timing for each shot. Revisions only need the frames that changed."
related:
  slug: gardambg
  note: "A voice track keeps shots in sync. In GardaMBG, one ingredient list keeps menu costs and nutrition in sync."
draft: false
demo: false
status: Production pipeline
tags: [Blender, Three.js, Remotion, Python, FFmpeg]
shortDescription: I use Three.js and Remotion to animate shorts. I time shots to the voice track, reuse character rigs across episodes and rerender only the frames a revision affects.
cover:
  src: /work/blocky-shorts/exam-cover.webp
  alt: Sakura grabs Naruto’s sleeve as he leans across their exam desk.
---

## Separate speech from direction

I write each beat as a spoken line and a set of actions for the camera, hands and props. Two local agent skills help me review the script. **studio-story-engine** checks what the audience needs to see for a line to land. **studio-animation-engine** checks the poses, contact points and framing. Only the spoken lines go into the voice track.

## Time the edit to the recording

The brief for *POV Guling Waifu* EP03 estimated 106 seconds. I kept the raw ElevenLabs take and used the edited **98.06-second** WAV as my clock. Matching word timestamps to the script let me correct the captions and set the cuts before rendering at full resolution. A Python mixer lowers the music under speech.

## Share one clock

For EP03, I divide the Remotion frame number by 24 to get the time in seconds. `shotAt(t)` picks the scene and camera, and the caption lookup selects the line. I can check a single frame in isolation. Three.js caches each scene by shot ID so it can reuse the set between frames.
