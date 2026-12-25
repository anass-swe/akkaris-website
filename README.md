# Akkaris

Akkaris is an independent game studio based in Morocco.

This repository contains the source for the studio website and the current game pages.

## What’s here

- Studio website
- Game showcase
- Privacy policy for the available games

## Current games

- Cop Panic — [Google Play](https://play.google.com/store/apps/details?id=site.akkaris.splitline)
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

Cop Panic is a police car chase through an endless toy town: one thumb on each side to steer, five
wanted stars from patrol cars to the army, four power-ups and 12 cars to unlock. Version 5.0.0 replaces
the word game Darb al-Kalimat (درب الكلمات) on the same Google Play listing (package
`site.akkaris.splitline`). The privacy page keeps the word game's section for people who still have it.

Flowline is a calm "connect the dots, fill the board" puzzle game: 280 hand-made levels across seven
collections, a daily puzzle, three stars per level, hints and optional rewarded ads.

Smoke Streets is a one-thumb car drift game: endless streets through five worlds, chasing the
high score, with boost pads, cones to smash, missions and 15 cars to unlock.

Fruit Quest is an archery puzzle: aim a bow and pop every fruit across 240 levels in eight worlds,
with chain reactions (ropes, boulders, TNT), fire, split and bomb arrows, portals and eight bows to
collect. Version 3.0 replaced the tile-matching game on the same Google Play listing.

## Cop Panic's page

`cop-panic/` (English) and its `fr`, `es`, `pt` and `ar` folders are written by `cop-panic-content/tools/site_page.py`: change the
texts there and run it again, not the HTML. `cop-panic/page.css` and `cop-panic/page.js` (everything that moves: the spray can scene,
repainting the cars) are by hand. Pictures, clips, trailers and the press kit are in `assets/coppanic/page/`: films and share
pictures by `cop-panic-content/tools/site_media.sh`, everything else by `site_art.py` (Blender) then `site_moving.sh`.
When the texts change, set `UPDATED` in `site_page.py` and `lastmod` in `sitemap.xml`.

## Adding a game

1. Screenshots: 1080×1920 store shots converted with
   `sips -s format jpeg -s formatOptions 82 -Z 960 in.png --out assets/<game>/<name>.jpg` (~60-150 KB each).
   Smoke Streets uses the captioned "popout" store shots (smoke-streets-content/store/screenshots/popout/en);
   Cop Panic uses the English store shots (cop-panic-content/store-listing/en-US/screenshots).
2. Icon: the Play listing icon at 192 px, saved as `assets/<game>/icon-192.png`.
3. Copy a `game-card` article in `index.html` (newest game first, with the green `game-badge`;
   give the card an `#id` accent in `style.css`). The `data-shots` strip needs no extra script. Add a
   `privacy-game-block` in `privacy.html`, then add it to the privacy page's quick links.
4. Header: the newest game. A 432×768, 10 s muted loop without captions (`gameplay.mp4` + `gameplay-poster.jpg`),
   a 720×480 cut-out car (`car.png`, from cop-panic-content/tools/site_car.py), the button, the score sticker
   and `og:image` (the feature graphic).
