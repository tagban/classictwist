{
  // Hyperwake's screenshots: file, what the picture shows, and its caption.
  const shots = [
    ['title', 'The title screen: the Hyperwake logo beside a dark and gold ship flying past the glowing Orion Nebula', 'The title screen. Sky: the Orion Nebula, NASA, STScI, Caltech/IPAC'],
    ['earth', 'Earth split in two, its halves cracked and glowing with fire, as a small ship flies past', 'What’s left of Earth, in the Milky Way'],
    ['hyperspace', 'A ship racing through streaks of light with raiders behind it', 'Chased through hyperspace'],
    ['port', 'A ship landed beside a calm sea under pink palm trees, with the port’s menu open', 'In port on Sela'],
    ['fighter', 'A small white fighter with its engines lit, a larger ship behind it', 'Launch a fighter from your own ship'],
    ['black-hole', 'A small ship above a black hole with a glowing ring of bent light', 'Undertow, a black hole with a pull you can feel'],
    ['comet', 'A comet with a long bright tail between a red planet and a grey moon', 'Halley’s Comet on its way through'],
    ['war', 'Ships trading streams of fire across a dark red nebula', 'Caught in the middle of a war'],
    ['galaxies', 'A map with two spiral galaxies joined by a curved line', 'Wormholes join one galaxy to the next'],
    ['touch', 'The game on a phone, with fire buttons, a small map and gauges at the side for touch', 'Touch controls, in the Android test build'],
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
