// Artwork is drawn once in millimetre-like surface coordinates. Orthographic
// transforms keep the label, tape and print attached to their respective faces.
const svgNS = 'http://www.w3.org/2000/svg';
const width = 440, depth = 304, height = 300;
const tapeWidth = 67;
const logo = 'animations/home/assets/logo.svg';
const tilt = 22 * Math.PI / 180;
const initialYaw = -.56;
const ink = '#274673';
const paper = '#eef3f7';

function barcode(x, y, w, h) {
  const runs = [2,1,1,2,3,1,2,1,1,3,2,2,1,1,3,2,1,2,3,1,1,2,1,2,2,1,3,1,2,2,1,1,3,1,1,2,2,2,1,2,3,1,2,1,1];
  let cursor = 0;
  const bars = runs.map((run, i) => {
    const left = cursor;
    cursor += run;
    return i % 2 === 0 ? 'M' + left + ' 0h' + run + 'v1h-' + run + 'z' : '';
  }).join('');
  return `<path transform="translate(${x} ${y}) scale(${w / cursor} ${h})" d="${bars}" fill="${ink}"/>`;
}

function waybill(x, y, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="${ink}">
    <rect width="171" height="114" fill="${paper}"/>
    <image x="11" y="10" width="55" height="9" href="${logo}"/>
    <path d="M10 27H161M10 84H161" stroke="#9baec3" stroke-width="1"/>
    <text x="11" y="47" font-size="13" font-weight="700">INTL · 04</text>
    <text x="160" y="46" font-size="9" text-anchor="end">01 / 01</text>
    ${barcode(11,55,148,23)}
    <text x="11" y="101" font-size="9" letter-spacing="1.5">LK 0417 2609</text>
  </g>`;
}

function handling(x, y) {
  return `<g transform="translate(${x} ${y})" fill="none" stroke="#dae5f1" stroke-width="3.3">
    <path d="M2 34h39M11 27V3m-7 8 7-8 7 8m13 16V3m-7 8 7-8 7 8"/>
  </g>`;
}

function seal(faceWidth) {
  const left = (faceWidth - tapeWidth) / 2;
  return `<path d="M${left} 0h${tapeWidth}v46l-6-2-5 3-6-2-5 2-6-3-5 3-7-2-6 2-6-3-5 2-10-2z" fill="url(#parcel-seal)"/>
    <path d="M${faceWidth/2} 0v44" stroke="#8199b5" stroke-width="1.5"/>`;
}

function faceArt(name, w, h) {
  let print;
  if (name === 'top') {
    print = `<rect x="${(w-tapeWidth)/2}" width="${tapeWidth}" height="${h}" fill="url(#parcel-seal)"/>
      <path d="M${w/2} 0v${h}" stroke="#8098b5" stroke-width="1.8"/>
      <path d="M0 4h${w}M0 ${h-4}h${w}" stroke="#d4e1ed" opacity=".34" stroke-width="2"/>
      ${waybill(31,54,.74)}`;
  } else if (name === 'front' || name === 'back') {
    print = seal(w) + (name === 'front' ? waybill(29,97,1.17) : waybill(216,109,.92))
      + handling(name === 'front' ? w-68 : 28,h-61);
  } else {
    print = `<g opacity=".88" transform="translate(33 105)"><use href="#parcel-wordmark" width="167" height="28"/></g>
      <path d="M34 151h80" stroke="#c3d3e4" stroke-width="2"/>`
      + handling(w-64,h-62);
  }
  return `<rect width="${w}" height="${h}" fill="url(#${name === 'top' ? 'parcel-lid' : 'parcel-board'})"/>
    <rect width="${w}" height="${h}" fill="url(#parcel-grain)"/>
    <rect data-shade width="${w}" height="${h}" fill="#142d55" opacity="0"/>
    ${print}
    <path d="M0 .9H${w}M.9 0V${h}" fill="none" stroke="#c6d7e8" opacity=".4" stroke-width="1.6"/>
    <path d="M0 ${h-1}H${w}V0" fill="none" stroke="#233e65" opacity=".48" stroke-width="2"/>`;
}

export function mountHeroParcel(group) {
  group.innerHTML = `<defs>
    <linearGradient id="parcel-board" x2=".82" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#6886aa"/><stop offset=".58" stop-color="#55759e"/><stop offset="1" stop-color="#44648d"/>
    </linearGradient>
    <linearGradient id="parcel-lid" x2="1" y2=".65"><stop stop-color="#a7bcd3"/><stop offset="1" stop-color="#829fbe"/></linearGradient>
    <linearGradient id="parcel-seal" x2="1" y2=".15"><stop stop-color="#cad9e8"/><stop offset=".45" stop-color="#bed0e1"/><stop offset="1" stop-color="#aebfd4"/></linearGradient>
    <pattern id="parcel-grain" width="31" height="27" patternUnits="userSpaceOnUse">
      <path d="M1 3h3m9 7h2m8-9h1m-18 18h2m14 3h3m-10 4h2" stroke="#fff" stroke-opacity=".15" stroke-width="1"/>
      <path d="M7 8h3m8 6h2m8 2h2m-21 7h3" stroke="#243e60" stroke-opacity=".13"/>
    </pattern>
    <symbol id="parcel-wordmark" viewBox="0 0 158 26"><path d="M10.0224 0.337663C10.0224 5.85281 10.0224 11.4805 10.0224 16.9957H25.2328C25.2328 17.7836 25.2328 25.6623 25.2328 25.8874C20.5164 25.8874 16.1537 25.8874 11.5552 25.8874C10.9657 25.8874 10.7298 25.8874 10.1403 25.8874H0V18.684C0 18.4589 0 17.8961 0 17.5584V14.1818V13.9567V0.337663H10.0224ZM158 25.8874H147.86H147.624C147.624 24.7619 147.624 23.4113 147.624 22.2857C147.624 15.0823 147.624 7.54113 147.624 0.337663H147.86H158V25.8874ZM28.0627 0.337663C31.6 0.337663 35.0194 0.337663 38.5567 0.337663V25.8874H28.0627V0.337663ZM87.8433 0.337663C87.8433 3.71429 87.8433 7.31602 87.8433 10.5801C90.791 7.20346 93.9746 3.93939 97.1582 0.337663H110.6C109.775 1.4632 108.242 3.15152 107.063 4.27706L99.1627 12.9437L106.119 20.4848C107.888 22.3983 109.657 24.0866 111.072 26C106.709 26 102.346 26 97.9836 26C94.4463 22.3983 91.2627 18.7965 88.0791 15.4199C88.0791 19.0216 88.0791 22.6234 88.0791 26H77.5851C77.5851 17.3333 77.5851 9.00433 77.5851 0.450217H88.0791H87.8433V0.337663ZM64.497 13.3939V0.337663H74.1657V25.8874H62.8463L50.9373 12.8312V25.8874H41.2687V0.337663H52.3522L64.2612 13.3939H64.497ZM112.604 0.337663C115.788 0.337663 119.561 0.337663 122.745 0.337663V10.5801C125.339 7.54112 129.112 3.37662 132.06 0.337663H145.148C144.322 1.68831 141.964 3.71429 140.785 4.83983L133.239 12.9437C135.243 15.1948 137.601 17.671 139.606 19.9221C141.375 21.8355 143.379 23.8615 145.148 25.7749C140.785 25.7749 136.422 25.7749 132.06 25.7749C129.701 23.2987 127.107 20.4848 124.749 17.671C123.924 16.8831 123.334 15.9827 122.391 15.1948C122.391 18.7965 122.391 22.1732 122.391 25.7749H112.251V0L112.604 0.337663Z" fill="#e5edf5"/></symbol>
  </defs>`;
  group.style.fontFamily = "Arial, sans-serif";
  const X = width / 2, Y = height / 2, Z = depth / 2;
  const faces = [
    ['back',  X,-Y,-Z, -1,0,0, 0,1,0, 0,-1,width,height],
    ['left', -X,-Y,-Z,  0,0,1, 0,1,0,-1, 0,depth,height],
    ['right', X,-Y, Z,  0,0,-1,0,1,0, 1, 0,depth,height],
    ['front',-X,-Y, Z,  1,0,0, 0,1,0, 0, 1,width,height],
    ['top',  -X,-Y,-Z,  1,0,0, 0,0,1, 0, 0,width,depth],
  ].map(([name,x,y,z,ux,uy,uz,vx,vy,vz,nx,nz,w,h]) => {
    const node = document.createElementNS(svgNS,'g');
    node.innerHTML = faceArt(name,w,h);
    group.append(node);
    return {name,x,y,z,ux,uy,uz,vx,vy,vz,nx,nz,node,shade:node.querySelector('[data-shade]')};
  });

  const st = Math.sin(tilt), ct = Math.cos(tilt);
  function draw(yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const px = (x,z) => c*x + s*z;
    const py = (x,y,z) => ct*y + st*(-s*x+c*z);
    for (const face of faces) {
      const {name,x,y,z,ux,uy,uz,vx,vy,vz,nx,nz,node,shade} = face;
      const visible = name === 'top' || -s*nx+c*nz > .0001;
      node.style.display = visible ? '' : 'none';
      if (!visible) continue;
      node.setAttribute('transform',`matrix(${px(ux,uz)} ${py(ux,uy,uz)} ${px(vx,vz)} ${py(vx,vy,vz)} ${755+px(x,z)} ${471+py(x,y,z)})`);
      if (name !== 'top') shade.setAttribute('opacity',String(.23+.21*px(nx,nz)));
    }
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed = 0, previous = 0, frame = 0, inView = false;
  function tick(now) {
    if (previous) elapsed += Math.min(now-previous,100);
    previous = now;
    draw(initialYaw + elapsed * Math.PI * 2 / 34000);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (reduced.matches) draw(initialYaw);
    else if (inView && !document.hidden) frame = requestAnimationFrame(tick);
  }
  draw(initialYaw);
  const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
  observer.observe(group.ownerSVGElement);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    document.removeEventListener('visibilitychange',sync);
    reduced.removeEventListener('change',sync);
  };
}
