# Hold Your Ground

Practice difficult conversations. Someone is upset with you, and you talk your way through it in your own words. They react to everything you say, and when the conversation ends you get a report card on how you handled it.

**Play it:** https://synslick.github.io/hold-your-ground/

## Features

- **228 settings in 15 groups**, from work and family to travel and online, with search
- **6 difficulties**, from Easygoing to Nightmare
- **Graded on 12 skills**: composure, empathy, active listening, curiosity, clarity, assertiveness, respect, accountability, problem-solving, persuasion, de-escalation and resolution
- **Report card** with your best line, a better version of your weakest one, and what the other person really needed
- **Endless mode**: back-to-back rounds, rising difficulty, three lives
- **Guided tutorial** from one of ten coaches, each with their own personality
- **Read aloud** with a different voice for each person, plus optional [ElevenLabs](https://elevenlabs.io) voices using your own API key
- **Background music** that gets tenser as the conversation heats up
- **Story mode**, a year in a new city where people remember what you said
- **A practice room, boss conversations and lightning drills** for building one skill at a time
- **Challenge links** to send a friend the scene you just played
- **A daily challenge**: the same scene and rule for everyone each day, with a calendar
- **Play together on one device**: take turns, team up, or have one person play the other side
- **Online rooms and a daily leaderboard**, in the claude.ai version only
- **105 awards**, a few of them hidden
- **Turning points** on every report card, and **What if I'd said…** to try a different line without changing your score
- **Journal, phrasebook and calm-down kit** for before, during and after a hard conversation
- **Find anything** with Ctrl+K or ⌘K
- **Prep sheets** for a real conversation you have coming up
- **Comfort settings**: text size, easier lettering, high contrast, reduced motion, and a relaxed mode with no timers
- **Backups** of your progress in one file, without your API keys
- **Installs as an app** and opens without a connection, using a built-in conversation partner

## Running it

It's a single file with no build step. Open `index.html` in a browser, or visit the GitHub Pages link above.

`sw.js`, `manifest.webmanifest` and the icons are only needed for installing it as an app from the web.

When the page is opened as a Claude artifact on claude.ai, it can also use **Claude AI** to play the other person and grade you. Everywhere else it uses the built-in **Offline** partner, unless you connect Claude with your own Anthropic API key.

## ElevenLabs voices

Under "Who plays the other person", open **Lifelike voices with ElevenLabs** and paste your ElevenLabs API key. The key stays in your browser and is only sent to ElevenLabs. Using it spends your ElevenLabs credits.
