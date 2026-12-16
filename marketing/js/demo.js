// Demonstration: mail goes in, the measured gap shortens, and the door frame gets a mark at that height.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const FLOOR = 448, SENSOR = 94, MAX = 290;
  const KINDS = {
    letter:  { h: 20, w: 170, one: 'letter', many: 'letters' },
    catalog: { h: 40, w: 210, one: 'catalog', many: 'catalogs' },
    parcel:  { h: 96, w: 150, one: 'parcel', many: 'parcels' },
  };
  const $ = (id) => document.getElementById(id);
  const svg = $('cutaway'), ruler = $('ruler'), live = $('livemark'), status = $('status');
  const collect = document.querySelector('[data-collect]');
  const adders = [...document.querySelectorAll('[data-add]')];
  let items = [];

  const height = () => items.reduce((sum, kind) => sum + KINDS[kind].h, 0);

  const fits = (kind) => height() + KINDS[kind].h <= MAX;
  // aria-disabled keeps the pressed button focusable, so keyboard users never lose their place.
  const setOff = (button, off) => button.setAttribute('aria-disabled', String(off));

  function shape(kind, y, i) {
    const { h, w } = KINDS[kind], x = 200 - w / 2 + (i % 2 ? 9 : -7);
    const g = document.createElementNS(NS, 'g');
    const base = 'stroke="#14244a" stroke-width="4" stroke-linejoin="round"';
    g.innerHTML = {
      letter: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fcf2d9" ${base}/><path d="M${x + 10} ${y + h / 2}h${w - 20}" ${base} stroke-width="3"/>`,
      catalog: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" ${base}/><path d="M${x + 4} ${y + 13}h${w - 16}M${x + 4} ${y + 26}h${w - 16}" ${base} stroke-width="2.5"/><path d="M${x + w - 14} ${y + 2}h12v${h - 4}h-12z" fill="#e2483a"/>`,
      parcel: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c99662" ${base}/><path d="M${x + w / 2 - 14} ${y + 2}h28v${h - 4}h-28z" fill="#f3dca6"/>`,
    }[kind];
    return g;
  }

  function describe(joiner = ', ') {
    const parts = Object.keys(KINDS).map((kind) => {
      const n = items.filter((item) => item === kind).length;
      return n && `${n === 1 ? 'one' : n} ${n === 1 ? KINDS[kind].one : KINDS[kind].many}`;
    }).filter(Boolean);
    return parts.length ? parts.join(joiner) : 'empty';
  }

  function measure() {
    const top = FLOOR - height();
    $('gapline').setAttribute('d', `M200 ${SENSOR + 8}V${top - 8}`);
    $('gapend').setAttribute('d', `M182 ${top - 8}h36`);
    $('beam').setAttribute('d', `M186 ${SENSOR}h28L${250} ${top}H150z`);
    const box = svg.getBoundingClientRect();
    const y = box.top - ruler.getBoundingClientRect().top + (top / 640) * box.height;
    live.style.transform = `translateY(${y}px)`;
    return y;
  }

  function draw(message) {
    const pile = $('pile');
    pile.textContent = '';
    let y = FLOOR;
    items.forEach((kind, i) => { y -= KINDS[kind].h; pile.append(shape(kind, y, i)); });
    live.firstElementChild.textContent = describe(',\n');
    $('screen').textContent = items.length ? 'Mail waiting' : 'Empty';
    setOff(collect, !items.length);
    adders.forEach((b) => setOff(b, !fits(b.dataset.add)));
    measure();
    if (message) {
      status.textContent = message;
      live.classList.remove('fresh'); svg.classList.remove('bump');
      void svg.getBoundingClientRect();
      live.classList.add('fresh'); svg.classList.add('bump');
    }
  }

  // Leave the previous mark behind, the way a door frame keeps them.
  function keepMark() {
    const old = document.createElement('p');
    old.className = 'mark old';
    old.style.cssText = `--w:34%;top:${measure()}px`;
    old.append(document.createElement('span'));
    ruler.prepend(old);
  }

  adders.forEach((button) => button.addEventListener('click', () => {
    const kind = button.dataset.add;
    if (!fits(kind)) {
      status.textContent = `There’s no room for another ${kind}. Collect the mail to start again.`;
      return;
    }
    keepMark();
    items.push(kind);
    draw(`The door opened and the distance got shorter. You’ve got mail! In the box: ${describe()}.`);
  }));
  collect.addEventListener('click', () => {
    if (!items.length) return;
    items = [];
    ruler.querySelectorAll('.old').forEach((mark) => mark.remove());
    draw('The door opened and the box is empty again. You collected the mail.');
  });

  new ResizeObserver(() => {
    ruler.querySelectorAll('.old').forEach((mark) => mark.remove());
    measure();
  }).observe(svg);
  $('controls').hidden = false;
  draw();
})();
