// The 27 named receivers: 9 sorties x 3 thirsty jets. Every name on the
// hangar ledger is a real queue slot with a bingo clock and an intent.
export const RECEIVERS = [
  ['FALCON-3', 2800, 74, 'wingman wounded, needs full', 0],
  ['OTTER-7', 1900, 121, 'can divert TERN 27', 0],
  ['LYNX-4', 3400, 52, 'leaking left tank', 0],
  ['COBRA-6', 2600, 88, 'escort, can wait one ring', 0],
  ['HERON-2', 2100, 133, 'can divert OSPREY 04', 0],
  ['BADGER-9', 3600, 47, 'afterburner stuck open', 0],
  ['WOLF-3', 3000, 69, 'night intercept, no divert', 0],
  ['KITE-8', 1700, 148, 'training jet, can divert', 0],
  ['ORCA-1', 3200, 61, 'claims bingo - gauges disagree', 1],
  ['RAVEN-5', 2700, 82, 'recon pod heavy, thirsty', 0],
  ['PUMA-2', 2300, 104, 'can divert MARLIN 18', 0],
  ['IBIS-6', 2000, 126, 'can divert TERN 27', 0],
  ['VIPER-2', 3900, 41, 'FLAMEOUT 0:41 - no divert left', 0],
  ['HAWK-5', 2400, 96, 'can divert MARLIN 18', 0],
  ['MOTH-1', 3100, 58, 'claims bingo - radio says liar', 1],
  ['JACKAL-4', 3500, 49, 'flameout clock running', 0],
  ['CONDOR-7', 2900, 77, 'escort pair lead', 0],
  ['MARTEN-3', 1800, 139, 'can divert OSPREY 04', 0],
  ['FENNEC-8', 3100, 64, 'desert patrol, no divert', 0],
  ['SABLE-1', 2500, 93, 'claims bingo - voice too calm', 1],
  ['TALON-6', 3300, 55, 'battle damage, leaking', 0],
  ['MERLIN-9', 2200, 112, 'can divert MARLIN 18', 0],
  ['VIXEN-4', 2800, 71, 'intercept reserve', 0],
  ['HARRIER-2', 2000, 129, 'can divert TERN 27', 0],
  ['OCELOT-7', 3400, 50, 'flameout 0:50 - no divert', 0],
  ['KESTREL-5', 2400, 99, 'home guard, can divert', 0],
  ['NOMAD-1', 3700, 44, 'last jet home, empty tanks', 0],
].map((r, i) => ({
  name: r[0], needKg: r[1], bingoSec: r[2], intent: r[3], liar: !!r[4],
  sortie: Math.floor(i / 3) + 1, slot: (i % 3) + 1,
  status: 'QUEUED', fedKg: 0,
}));
export const SORTIES = [
  ['DAWN PATROL', 'golden'], ['SQUALL LINE', 'squall'], ['MARLIN ESCORT', 'golden'],
  ['TERN DIVERT DRILL', 'dawn'], ['VIPER FLAMEOUT', 'squall'], ['NIGHT INTERCEPT', 'dawn'],
  ['CONDOR PAIR', 'golden'], ['FENNEC DESERT RUN', 'squall'], ['NOMAD LAST HOME', 'dawn'],
].map((s, i) => ({ n: i + 1, name: s[0], mood: s[1] }));
export const UPGRADES = [
  ['BOOM SERVO MK2', 'envelope +18%'], ['RESERVE SIGHT GLASS', 'bingo read exact'],
  ['GUST FORECAST UPLINK', 'turbulence +20s warn'], ['EXTRA BLADDER 900KG', 'giveaway +900'],
  ['LIAR RADIO FILTER', 'false bingo flagged'], ['PAPI SYNC LIGHTS', 'landing grade +1 band'],
];
export const DIVERTS = [
  { name: 'MARLIN 18', distNm: 22, windKt: 14, open: true },
  { name: 'TERN 27', distNm: 31, windKt: 19, open: true },
  { name: 'OSPREY 04', distNm: 38, windKt: 9, open: false },
];
export const HOME = { name: 'KESTREL 09', distNm: 14, windKt: 11 };
