/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 * Sources and rights: docs/ASSET_PROVENANCE.md. Every photo is the company's own (old website,
 * Google Business Profile uploads, Facebook page); licence plates were blurred with photos:prepare.
 */
const o = (p) => `source-assets/original/${p}`
const wide = [480, 720, 960, 1280, 1600, 2000]
const mid = [480, 720, 960, 1280]
const small = [400, 640, 900]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 80,
  images: {
    // Work
    'tekninen-tila': { file: o('work/tekninen-tila-putkisto.jpg'), widths: wide },
    'lampokeskus': { file: o('work/lampokeskus-varaajat.jpg'), widths: mid },
    'iv-kanavisto': { file: o('work/iv-kanavisto-katossa.jpg'), widths: wide },
    'ilp-sisayksikko': { file: o('work/ilmalampopumppu-sisayksikko.jpg'), widths: small },
    'peltipaja-kone': { file: o('work/peltipaja-kone-siirto.jpg'), widths: mid },
    'peltipaja-iv-osa': { file: o('work/peltipaja-iv-osa.jpg'), widths: small },
    // Premises
    'toimitila-ilmakuva': { file: o('premises/toimitila-avainkuja-ilmakuva.jpg'), widths: [480, 720, 960, 1280, 1600] },
    'toimitila-panorama': { file: o('premises/toimitila-avainkuja-panorama.jpg'), widths: wide },
    // References
    'ref-rusta': { file: o('references/rusta-joensuu.jpg'), widths: mid },
    'ref-helsingfors': { file: o('references/helsingfors-bulevarden-10.jpg'), widths: mid },
    'ref-artesaani': { file: o('references/as-oy-joensuun-artesaani.jpg'), widths: mid },
    'ref-rauhalinna': { file: o('references/rauhalinna-savonlinna.jpg'), widths: small, crop: [0, 400, 2250, 2600] },
    'ref-onttola': { file: o('references/onttolan-koulu.jpg'), widths: mid },
    'ref-retailpark': { file: o('references/retail-park-joensuu.jpg'), widths: mid },
    'ref-kettuvaarantie': { file: o('facebook/kettuvaarantie-28-ilmakuva.jpg'), widths: small, crop: [0, 0, 1280, 600] },
    // People
    'hlo-jouko': { file: o('people/jouko-mustonen.jpg'), widths: [240, 400, 640], crop: [0, 100, 1536, 1536] },
    'hlo-pasi': { file: o('people/pasi-varonen.jpg'), widths: [240, 400, 640], crop: [86, 0, 1450, 1450] },
    'hlo-janne': { file: o('people/janne-laakkonen.jpg'), widths: [240, 400], crop: [0, 0, 600, 600] },
    'hlo-matias': { file: o('people/matias-mustonen.jpg'), widths: [240, 400, 640], crop: [0, 0, 1963, 1963] },
    'hlo-eetu': { file: o('people/eetu-mustonen.jpg'), widths: [240, 400, 640], crop: [0, 0, 843, 843] },
    // Facebook
    'iv-laitteet-lavoilla': { file: o('facebook/iv-laitteet-lavoilla.jpg'), widths: small },
    'huuva-runko': { file: o('facebook/peltipaja-huuva-runko.jpg'), widths: small, crop: [140, 8, 800, 1064] },
    'huuva-lamelli': { file: o('facebook/peltipaja-huuva-lamelli.jpg'), widths: small, crop: [8, 115, 1064, 850] },
    'kaaritty-laite': { file: o('facebook/peltipaja-kaaritty-laite.jpg'), widths: small, crop: [237, 8, 605, 1064] },
    'iv-osat-pihalla': { file: o('facebook/peltipaja-iv-osat-pihalla.jpg'), widths: small, crop: [8, 145, 1064, 790] },
    'kyltti-portilla': { file: o('facebook/kyltti-portilla.jpg'), widths: small },
  },
}
