# Dice Chess Daily site

An English-language Astro project site for the Reddit game. It uses the original
Dice Chess Daily portraits and a short replay rendered with the game's engine.

## Preview and build

Use Node.js 26.8.2 or newer in the 26.x line.

```sh
npm ci
npm run dev
npm run build
```

The static output is in `dist/`. The target custom domain is
`dicechess-daily.fortemate.com`. For a GitHub Pages project subdirectory, set
`DICECHESS_DAILY_SITE_BASE` (for example `/dicechess-daily/`) at build time.

The judging link points to the exact contest post and describes its current
access requirement. Swap the link and label once there is a public game post in
r/Fortemate. The site does not use Reddit APIs or write to the game.

## Media

Character artwork comes from the original Dice Chess Daily project. The pawn,
knight and rook use the RhosGFX Vector Chess Pieces Pack under CC0 1.0.
The gameplay video uses legal turns played locally.

[Dice Chess Daily asset notices](https://github.com/fortemate/dicechess-reddit/blob/main/THIRD_PARTY_NOTICES.md)
