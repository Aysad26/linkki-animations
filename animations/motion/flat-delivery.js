import {phase, lerp} from './process-models.js';

const ns = 'http://www.w3.org/2000/svg';
const paper = 'var(--deep, #233e70)';
const line = d => `<path d="${d}" fill="none"/>`;
const silhouette = d => `<path d="${d}" fill="${paper}"/>`;
const rect = (x,y,w,h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${paper}"/>`;
const circle = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${paper}"/>`;
const at = (x,y,art,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${art}</g>`;
const move = (node,x,y,k=1) => node.setAttribute('transform',`translate(${x} ${y}) scale(${k})`);
const opacity = (node,value) => node.setAttribute('opacity', value);
const travel = (a,b,p,start,end) => lerp(a,b,phase(p,start,end));
const label = rect(0,0,18,13) + line('M4 3v7m5-7v7m5-7v7');
const parcel = rect(0,0,54,40) + line('M22 0v11h10V0') + at(30,21,label) + line('M6 33h10');
const floor = line('M32 166h256');
const approval = circle(0,0,9) + line('m-4.5 0 3 3 6-7');
const door = rect(67,43,88,123) + rect(72,48,78,118);
const leaf = rect(0,0,78,118) + line('M60 63h9v3');
const weighingDeck = rect(80,146,140,6) + rect(90,152,120,13) +
  line('M214 146v-34h12') + rect(221,101,46,20);
const waybill = silhouette('M0 0h74l18 18v106H0Z') +
  line('M74 0v18h18M12 24h42M12 38h66M12 47h46M12 56h56') + rect(12,78,34,22);
const stamp = silhouette('M-17 0v-6l12-6v-12a9 9 0 1 1 10 0v12l12 6v6Z') + rect(-19,0,38,4);
const receipt = rect(-15,-6,30,12) + line('m-10 0 2 2 4-5m4 1h8m-8 4h6');
const terminal = rect(54,67,169,78) + rect(50,62,177,5) +
  [65,95,125,155,185].map(x=>rect(x,77,21,9)).join('') +
  [70,137].map(x=>rect(x,99,48,46)+at(x,99,line('M2 9h44M2 16h44M2 23h44'))).join('');
const belt = rect(41,146,229,10) + line('M51 156v10m209-10v10') +
  Array.from({length:14},(_,i)=>circle(49+i*16.25,151,2.2)).join('');
const plane = silhouette('M0-50Q4-47 4-38L6-14 41 8 41 13 6 3 5 27 16 36 16 40 0 35-16 40-16 36-5 27-6 3-41 13-41 8-6-14-4-38Q-4-47 0-50Z') +
  line('M-2.8-34q2.8-2.2 5.6 0M0-27v46');
// A single district in plan. The gaps between the blocks form the streets.
const terrain = `<g transform="rotate(-16 156 103)">` +
  line('M57 91V67l19-16h34v40ZM118 51h46v40h-46ZM172 51h39l24 24v16h-63Z') +
  line('M48 99h62v28H48ZM118 99h46v28h-46ZM172 99h72v28h-72Z') +
  line('M62 135h48v20H82ZM118 135h46v20h-46ZM172 135h64l-20 20h-44Z') + '</g>';
const handheld = silhouette('M0-8h29l8 7v9H18l-6 22H4L9 8H0Z') +
  line('M4-5v10M11 12h5m7-16h6');
const monitor = rect(52,41,145,96)+rect(57,46,135,79)+line('M111 137v14m26-14v14')+
  rect(98,151,53,4)+line('M66 57h116')+rect(70,68,79,12)+rect(70,88,89,12)+rect(70,108,37,9)+
  silhouette('M68 158h109l6 7H62Z');
const wheel = (x,y,r) => circle(x,y,r)+circle(x,y,r*.32);
const forklift = silhouette('M0 0v-16h14l6 7h21l8-9h8v26H2Z') +
  line('M14-16v-36h27l9 35M10-53h34M23-14v-15m0 9h10m3 7 5-12m-3-2 7 3') +
  rect(58,-55,4,62) + wheel(11,9,7)+wheel(48,8,8);
const forks = line('M0-18v19h47');
const freightCarton = rect(0,0,32,19) + line('M13 0v5h6V0M22 14h6');
const load = at(2,-19,freightCarton) + at(2,-38,freightCarton) + rect(0,0,39,3) + line('M3 3v4m32-4v4');
// The open rear hatch and the cargo sill share the same loading opening.
const minivan = silhouette('M21 146v-15l4-6 18-9 19-29 11-7 19-3h84l5 4 2 51v16l-5 4h-9a16 16 0 0 0-32 0H68a16 16 0 0 0-32 0H24Z') +
  silhouette('M49 115l18-25 9-5 12-1v31Z') +
  line('M93 85v57H73m5-21h7M24 131h10l-2 5h-9M97 143h32M102 87h28v29h-28Z') +
  line('M135 84h42v49h-42ZM178 78l29-14 2 3-28 16M181 136h-5v6h6') +
  wheel(52,154,12) + wheel(153,154,12);

// The outline runs from the shoulder to the palm and back to the waist.
function handoverFigure(courier) {
  const body = silhouette(`M-18 43V-10Q-18-26-5-26Q3-26 9-17L20 10Q22 16 27 16H44a4.5 4.5 0 0 1 0 9H25Q16 25 12 18L7 11V43Z`);
  const head = circle(-4,-48,16);
  const visor = courier ? line('M-19.5-52H24') : '';
  return body + head + visor;
}
// Orthographic projection of two box faces. At 90° the side face faces the viewer.
function turningCarton(p) {
  const angle=phase(p,.27,.60)*Math.PI/2;
  const halfWidth=34, halfDepth=24, bottom=travel(95,146,p,.02,.25);
  const left=150-halfWidth*Math.cos(angle)-halfDepth*Math.sin(angle);
  const seam=150-halfWidth*Math.cos(angle)+halfDepth*Math.sin(angle);
  const right=150+halfWidth*Math.cos(angle)+halfDepth*Math.sin(angle);
  const top=bottom-49;
  return silhouette(`M${left} ${top}H${right}V${bottom}H${left}Z`)+
    (angle>0 && angle<Math.PI/2?line(`M${seam} ${top}V${bottom}`):'')+
    (angle<Math.PI/2?line(`M${seam+9*Math.cos(angle)} ${bottom-7}h${10*Math.cos(angle)}`):'');
}

function scene(pieces, draw) {return {pieces,draw};}
const scenes = [
  scene({base:floor+monitor+at(213,126,parcel),fields:'',done:at(176,75,approval)},(n,p)=>{
    n.fields.innerHTML=line(`M76 74h${45*phase(p,.06,.4)}M76 94h${60*phase(p,.30,.64)}`);
    opacity(n.done,phase(p,.66,.86));
  }),
  scene({base:floor+door,cargo:parcel,leaf},(n,p)=>{
    // Initially the leaf covers the parcel. A small floorward move clears the threshold.
    const open=phase(p,.02,.38);
    n.leaf.setAttribute('transform',`translate(72 48) matrix(${1-.88*open} ${-.055*open} 0 1 0 0)`);
    move(n.cargo,travel(84,199,p,.35,.90),travel(117,126,p,.35,.60));
  }),
  scene({base:floor+weighingDeck,cargo:'',sticker:label,tape:rect(0,0,9,13),weight:'<text x="244" y="114.5" text-anchor="middle" fill="white" stroke="none" font-size="8" font-family="monospace"></text>'},(n,p)=>{
    n.cargo.innerHTML=turningCarton(p);
    const stick=phase(p,.62,.78),seal=phase(p,.80,.96);
    move(n.sticker,134,travel(102,123,p,.62,.78));opacity(n.sticker,stick);
    n.tape.setAttribute('transform',`translate(154 97) scale(1 ${seal})`);opacity(n.tape,seal>0?1:0);
    n.weight.firstChild.textContent=(12.4*phase(p,.25,.4)).toFixed(1).replace('.',',')+' кг';
  }),
  scene({base:at(79,34,waybill)+at(197,119,parcel,.97),mark:at(108,123,receipt),stamp},(n,p)=>{
    move(n.stamp,travel(178,108,p,.05,.34)+69*phase(p,.73,.95),74+45*phase(p,.32,.56)-45*phase(p,.64,.85));
    opacity(n.mark,phase(p,.55,.59));
  }),
  scene({base:floor+terminal+belt,cargo:parcel},(n,p)=>{
    move(n.cargo,travel(64,209,p,.08,.91),116,.75);
  }),
  scene({land:terrain,aircraft:plane},(n,p)=>{
    const t=phase(p,.02,.98);
    move(n.land,8-17*t,-10+21*t);
    n.aircraft.setAttribute('transform',`translate(${146+18*t} ${111-16*t}) rotate(16) scale(1.08)`);
  }),
  scene({base:floor+terminal+belt,cargo:parcel,gate:silhouette('M156 146V91h45v7h-38v48Z'),beam:line('M177 99v46')},(n,p)=>{
    move(n.cargo,travel(61,218,p,.09,.90),116,.75);
    opacity(n.beam,phase(p,.43,.49)*(1-phase(p,.60,.66)));
  }),
  scene({base:at(45,56,waybill,.71)+at(132,94,parcel,1.46),scanner:handheld,beam:'',done:at(92,130,approval,.78)},(n,p)=>{
    const faceX=travel(258,236,p,.09,.36),targetY=travel(130,140,p,.38,.69);
    const targetX=132+(30+9)*1.46;
    const angle=Math.atan2(135-targetY,faceX-targetX)*180/Math.PI;
    n.scanner.setAttribute('transform',`translate(${faceX} 135) rotate(${angle})`);
    n.beam.innerHTML=line(`M${faceX} 135 L${targetX} ${targetY}`);
    opacity(n.beam,phase(p,.33,.41)*(1-phase(p,.70,.78)));
    opacity(n.done,phase(p,.74,.94));
  }),
  scene({base:floor+minivan,machine:forklift,forks,load},(n,p)=>{
    const advance=phase(p,.30,.68), retreat=phase(p,.79,.98);
    const x=293-54*advance+50*retreat;
    const level=travel(147,122,p,.06,.29)+4*phase(p,.69,.77);
    const forkHeight=level+3+1.5*phase(p,.76,.80)+16*phase(p,.94,1);
    n.machine.setAttribute('transform',`translate(${x} 150) scale(-1 1)`);
    n.forks.setAttribute('transform',`translate(${x-62} ${forkHeight}) scale(-1 1)`);
    n.load.setAttribute('transform',`translate(${229-54*advance} ${level}) scale(-1 1)`);
  }),
  scene({cargo:parcel,courier:handoverFigure(true),recipient:handoverFigure(false)},(n,p)=>{
    const sender=travel(68,106,p,.05,.77), client=travel(250,207,p,.09,.80);
    const poseY=111, boxScale=.98;
    move(n.cargo,sender+22,poseY+16-40*boxScale,boxScale);
    move(n.courier,sender,poseY);
    n.recipient.setAttribute('transform',`translate(${client} ${poseY}) scale(-1 1)`);
  })
];

export class FlatDeliveryRenderer {
  constructor(canvas) {
    this.svg=document.createElementNS(ns,'svg');
    for(const [key,value] of Object.entries({viewBox:'16 10 288 188','aria-hidden':'true',stroke:'white',
      'stroke-linejoin':'miter','stroke-linecap':'butt',fill:'none'})) this.svg.setAttribute(key,value);
    this.svg.classList.add('flat-route-scene');
    canvas.replaceWith(this.svg);
    this.setScene(0);
  }
  setScene(index) {
    this.scene=scenes[index];
    this.svg.innerHTML=Object.entries(this.scene.pieces).map(([role,art])=>`<g data-layer="${role}">${art}</g>`).join('');
    this.layers=Object.fromEntries([...this.svg.children].map(node=>[node.dataset.layer,node]));
    this.render(0);
  }
  render(progress) {this.scene.draw(this.layers,progress);}
}
