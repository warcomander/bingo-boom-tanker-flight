# BINGO BOOM: YOU ARE THE FUEL, NOT THE FIGHTER

[![make.fun competition](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/warcomander/bingo-boom-tanker-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/warcomander/bingo-boom-tanker-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

Every kilogram you give away is your own landing reserve. You fly the
tanker over the Kestrel coast: 9 sorties × 3 receivers = 27 named jets,
3 divert runways, 6 upgrades, 18,000 kg to give away, and a bingo
reserve of 4,200 kg that is also your own way home. Feed a flameout
jet in full and breach your bingo; split the feed and both of you limp;
send it to a divert runway and lose the contract. Then land the tanker
yourself on KESTREL 09 with whatever reserve you refused to give away.

## Play

Static files, no build step, no network. Serve the folder and open the
game, or open `game/index.html` in desktop Chrome:

```
node serve.ts --port 8080
```

- WASD / arrow keys: pitch and roll
- Shift / Ctrl: throttle up / down
- Mouse: boom-envelope trim; click a YOUR CALL option
- 1 / 2 / 3: feed full / split feed / send to divert
- Space: feed through the boom while contact is held
- C: cockpit view · H: hangar ledger · Enter: next sortie

## Structure

`main.ts` (Node 22) copies `game/` and `screenshots/` to `/output` and
writes `dossier.json` with the kit's `buildDossier`. The game source is
split by system: `bingo-reserve-ledger` (feedOrBreachReserve),
`boom-contact-envelope` (holdBoomEnvelope), `rendezvous-ring-envelope`
(holdRingEnvelope), receiver triage and the liar-bingo radio, divert
forecasts, the tanker flight model, priced YOUR CALL decisions, the
cockpit interior, the hangar ledger of all 27 receivers, and the
touchdown debrief grade.

Entered in [Make the best flight game](https://make.fun/bounty/best-flight-game-20261220-1200) on make.fun.
