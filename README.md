# Akkaris

Akkaris is an independent game studio based in Morocco.

This repository contains the source for the studio website and the current game pages.

## What’s here

- Studio website
- Game showcase
- Privacy policy for the available games

## Current games

- Darb al-Kalimat (درب الكلمات) — [Google Play](https://play.google.com/store/apps/details?id=site.akkaris.splitline)
- Fruit Quest — [Google Play](https://play.google.com/store/apps/details?id=site.akkaris.fruitquest)
- Flowline — [Google Play](https://play.google.com/store/apps/details?id=site.akkaris.flowline)
- Smoke Streets — [Google Play](https://play.google.com/store/apps/details?id=site.akkaris.smokestreets)

## Links

- Website: [akkaris.site](https://akkaris.site)
- Privacy policy: [akkaris.site/privacy.html](https://akkaris.site/privacy.html)
- Contact: [contact@akkaris.site](mailto:contact@akkaris.site)

## About the studio

Akkaris builds mobile games with tight mechanics, clear feedback, and respect for the player’s time.

## About the games

Darb al-Kalimat (درب الكلمات) is an Arabic word crossword: swipe letters to fill the grid on a journey
through 20 cities, 400 levels, an album of 100 real city photos and a daily puzzle. Version 4.0.0
replaced Splitline on the same Google Play listing (package `site.akkaris.splitline`).

Flowline is a calm "connect the dots, fill the board" puzzle game: 280 hand-made levels across seven
collections, a daily puzzle, three stars per level, hints and optional rewarded ads.

Smoke Streets is a one-thumb car drift game: endless streets through five worlds, chasing the
high score, with boost pads, cones to smash, missions and 15 cars to unlock.

Fruit Quest is an archery puzzle: aim a bow and pop every fruit across 240 levels in eight worlds,
with chain reactions (ropes, boulders, TNT), fire, split and bomb arrows, portals and eight bows to
collect. Version 3.0 replaced the tile-matching game on the same Google Play listing.

## Adding a game

1. Screenshots: 1080×1920 store shots converted with
   `sips -s format jpeg -s formatOptions 82 -Z 960 in.png --out assets/<game>/<name>.jpg` (~60-150 KB each).
   Smoke Streets uses the captioned "popout" store shots (smoke-streets-content/store/screenshots/popout/en);
   Darb al-Kalimat uses the English store shots (splitline_content/marketing/darb/screenshots/en).
2. Icon: the Play listing icon at 192 px, saved as `assets/<game>/icon-192.png`.
3. Copy a `game-card` article in `index.html` (newest game first, with the green `game-badge`;
   give the card an `#id` accent in `style.css`). The `data-shots` strip needs no extra script. Add a
   `privacy-game-block` in `privacy.html`, then add it to the privacy page's quick links.
