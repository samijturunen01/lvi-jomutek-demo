/**
 * Photos to prepare (npm run photos:prepare): copies the chosen raw photos to source-assets/original/
 * with descriptive names, blurring licence plates first (Prompt.md §2 and §8).
 *
 * Raw folders (git-ignored): source-assets/facebook-raw (Facebook bundle) and source-assets/web-raw
 * (old website media + Google Business Profile photos). Regions are [x0, y0, x1, y1] in source pixels.
 */
const web = (file) => `../web-raw/${file}`

export default {
  from: 'source-assets/facebook-raw',
  to: 'source-assets/original',
  photos: [
    // Company work (old website)
    { from: web('272bf0_062f2e74bcfe46cfb1b29133aef37855~mv2.jpg'), to: 'work/tekninen-tila-putkisto.jpg' },
    { from: web('272bf0_7cecb0a65a5b4216bac1a8ee4356ef58~mv2.jpg'), to: 'work/lampokeskus-varaajat.jpg' },
    { from: web('272bf0_9db4170724164668ac0e08c8da498c72~mv2.jpg'), to: 'work/iv-kanavisto-katossa.jpg' },
    { from: web('272bf0_f4cf887a19a445c9ad43f5d408af6c11~mv2.jpg'), to: 'work/ilmalampopumppu-sisayksikko.jpg' },
    { from: web('272bf0_6cbcfe9d0a124faeaf2564d8dcce4626~mv2.png'), to: 'work/peltipaja-kone-siirto.jpg' },
    { from: web('272bf0_ee4c8e2361994de6a512142c718de551~mv2.jpg'), to: 'work/peltipaja-iv-osa.jpg' },
    // Premises
    {
      from: web('gmb-toimitila-ilmakuva.png'),
      to: 'premises/toimitila-avainkuja-ilmakuva.jpg',
      blur: [
        [2020, 715, 2085, 785],
        [2045, 760, 2105, 820],
        [2072, 825, 2135, 885],
        [2110, 895, 2170, 960],
        [2245, 1060, 2305, 1120],
      ],
    },
    { from: web('272bf0_60d61021973d44c5ad8fbc8f318eb9f7~mv2.jpg'), to: 'premises/toimitila-avainkuja-panorama.jpg', blur: [[1700, 760, 2090, 810]] },
    // References (old website)
    {
      from: web('272bf0_9d9e354894d94e6abb09155327fb59e6~mv2.png'),
      to: 'references/rusta-joensuu.jpg',
      blur: [
        [1635, 1460, 1735, 1510],
        [1840, 1445, 1930, 1490],
        [2030, 1455, 2120, 1502],
        [2280, 1458, 2370, 1505],
        [2875, 1440, 2975, 1485],
      ],
    },
    {
      from: web('272bf0_cc2aa84565b345c7a32f56e6945a93a4~mv2.png'),
      to: 'references/helsingfors-bulevarden-10.jpg',
      blur: [
        [550, 1930, 670, 2040],
        [2820, 1755, 2950, 1825],
        [3390, 1725, 3520, 1810],
        [880, 1985, 1010, 2090],
        [3940, 1850, 4032, 2000],
      ],
    },
    { from: web('272bf0_cd22f2c23c834b1081b41a9a7e065454~mv2.jpg'), to: 'references/as-oy-joensuun-artesaani.jpg' },
    { from: web('272bf0_6e5ce438c69e43e98ad37434c07c8f29~mv2.jpg'), to: 'references/rauhalinna-savonlinna.jpg', blur: [[370, 2190, 550, 2330]] },
    { from: web('272bf0_d2eefe595fd24bf083ed0c7b795d85e3~mv2.png'), to: 'references/onttolan-koulu.jpg' },
    { from: web('272bf0_d39058560021415da38caadcdbddfe21~mv2.png'), to: 'references/retail-park-joensuu.jpg' },
    // People (old website contact page)
    { from: web('272bf0_fd499f3420a24e1fa7f66129fae27c26~mv2.png'), to: 'people/jouko-mustonen.jpg' },
    { from: web('272bf0_05c27cd01fe743a2bb33eeb621681d54~mv2.png'), to: 'people/pasi-varonen.jpg' },
    { from: web('6242b5_54cb600ed036463ba57dbcda3953c4f5~mv2.png'), to: 'people/janne-laakkonen.jpg' },
    { from: web('6242b5_a199f9d1af0c4c768a6180d056410b1c~mv2.png'), to: 'people/matias-mustonen.jpg' },
    { from: web('272bf0_aa4d4f4b096742118f28f54bedb64afc~mv2.png'), to: 'people/eetu-mustonen.jpg' },
    // Facebook (company's own posts)
    { from: 'jomutek-fb-004.jpg', to: 'facebook/kettuvaarantie-28-ilmakuva.jpg' },
    { from: 'jomutek-fb-008.jpg', to: 'facebook/iv-laitteet-lavoilla.jpg' },
    { from: 'jomutek-fb-011.jpg', to: 'facebook/peltipaja-huuva-runko.jpg' },
    { from: 'jomutek-fb-012.jpg', to: 'facebook/peltipaja-huuva-lamelli.jpg' },
    { from: 'jomutek-fb-013.jpg', to: 'facebook/peltipaja-kaaritty-laite.jpg' },
    { from: 'jomutek-fb-015.jpg', to: 'facebook/peltipaja-iv-osat-pihalla.jpg' },
    { from: 'jomutek-fb-016.jpg', to: 'facebook/kyltti-portilla.jpg' },
  ],
}
