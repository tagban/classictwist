{
  // Hyperwake's screenshots: file, what the picture shows, and its caption.
  const shots = [
    ['title', 'The title screen: the Hyperwake logo beside a dark and gold ship flying past the glowing Orion Nebula', 'The title screen. Sky: the Orion Nebula, NASA, STScI, Caltech/IPAC'],
    ['fight', 'A heavy yellow and white warship and two smaller ships trading fire near a planet', 'A warship joins the fight'],
    ['black-hole', 'A small ship in front of a black hole with a glowing ring of bent light', 'Undertow, a black hole with a pull you can feel'],
    ['wormhole', 'A ship flying down a swirling blue wormhole', 'Crossing the Needle to another galaxy'],
    ['port', 'A ship landed on a red desert world beside a smelter, with the port’s menu open', 'In port on Oriel'],
    ['undersea', 'A ship docked on a landing pad under a deep blue sea', 'Nadir, a port under the sea'],
    ['creature', 'A glowing violet creature swimming through space near a planet', 'Some of what’s out there is alive'],
    ['rift', 'A red beam held on a burning crack in space while ships fight round it', 'Sealing the Crimson Rift'],
    ['map', 'A spiral star map with systems coloured by how safe they are', 'The star map fills in as you explore'],
  ];
  const strip = document.querySelector('.strip');
  strip.innerHTML = shots.map(([f, alt, cap]) =>
    `<figure><img src="images/hyperwake-${f}.webp" width="1600" height="900" loading="lazy" alt="${alt}"><figcaption>${cap}</figcaption></figure>`).join('');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const step = d => strip.scrollBy({ left: d * (strip.firstElementChild.offsetWidth + 20), behavior: calm.matches ? 'auto' : 'smooth' });
  document.getElementById('prev').onclick = () => step(-1);
  document.getElementById('next').onclick = () => step(1);
  strip.addEventListener('keydown', e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) { e.preventDefault(); step(d); }
  });

  // The lift shaft beside the three settings: up in orbit, down through the lobby, into the rock.
  const names = [...Array(12).keys()].map(i => 12 - i).concat('L', [...Array(8).keys()].map(i => 'B' + (i + 1)));
  document.querySelector('.floors').innerHTML = names.map(n => `<span>${n}</span>`).join('');
}
