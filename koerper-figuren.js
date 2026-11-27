/* Zeichenfunktionen für das Körper-Training.
   Alle Maße in cm, x nach rechts, y nach hinten, z nach oben.
   Schrägbild: Tiefenkanten unter 45°, 1 cm Tiefe = 1 Kästchendiagonale (1 Kästchen = 0,5 cm). */
const Fig = (function(){
'use strict';

const K = 0.5;                       // Verschiebung je cm Tiefe nach rechts und nach oben
const EPS = 1e-9;

/* ================= Formen (2D, y nach oben) ================= */
const line  = (a,b,st='solid') => ({k:'p', pts:[a,b], st});
const poly  = (pts,fill=null,st='solid') => ({k:'p', pts, st, fill, closed:true});
const path  = (pts,st='solid') => ({k:'p', pts, st});
const text  = (p,t,o={}) => Object.assign({k:'t', p, t}, o);
const dot   = p => ({k:'d', p});

function arc(cx,cy,rx,ry,a0=0,a1=360){
  const pts=[], n=Math.max(8,Math.ceil(Math.abs(a1-a0)/4));
  for(let i=0;i<=n;i++){ const a=(a0+(a1-a0)*i/n)*Math.PI/180; pts.push([cx+rx*Math.cos(a), cy+ry*Math.sin(a)]); }
  return pts;
}
const circle = (c,r,fill=null,st='solid') => poly(arc(c[0],c[1],r,r),fill,st);
const move = (shapes,dx,dy) => shapes.map(s=>{
  const o=Object.assign({},s);
  if(o.pts) o.pts=o.pts.map(p=>[p[0]+dx,p[1]+dy]);
  if(o.p) o.p=[o.p[0]+dx,o.p[1]+dy];
  return o;
});

/* ================= Ausgabe als SVG ================= */
const STYLES = {
  solid:  'stroke="#111" stroke-width="2.2"',
  dash:   'stroke="#111" stroke-width="1.7" stroke-dasharray="7 5"',
  aux:    'stroke="#c0392b" stroke-width="1.8" stroke-dasharray="5 3"',
  mark:   'stroke="#c0392b" stroke-width="2.4"',
  center: 'stroke="#555" stroke-width="1" stroke-dasharray="12 3 2 3"',
  thin:   'stroke="#8a97a5" stroke-width="1"',
  axis:   'stroke="#111" stroke-width="1.2"',
  none:   'stroke="none"',
};
const FILLS = { G:'#ffe9a8', M:'#cfe6f5', neu:'#d8efd3' };

/* o: grid (Kästchenpapier), px (Pixel je cm), w/h (Zielgröße ohne Raster), label (Beschreibung) */
function render(shapes,o={}){
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  const add=(x,y)=>{ x0=Math.min(x0,x); y0=Math.min(y0,y); x1=Math.max(x1,x); y1=Math.max(y1,y); };
  shapes.forEach(s=>{ (s.pts||[s.p]).forEach(p=>add(p[0],p[1])); });
  const bw=Math.max(x1-x0,.1), bh=Math.max(y1-y0,.1);
  const px = o.px || (o.grid ? 40 : Math.min((o.w||250)/bw, (o.h||190)/bh));

  // Grenzen in Pixeln (y nach unten), Beschriftungen mitgerechnet
  let L=x0*px, R=x1*px, T=-y1*px, B=-y0*px;
  shapes.forEach(s=>{
    if(s.k!=='t') return;
    const size=s.size||15, wid=String(s.t).replace(/<[^>]*>/g,'').length*size*.56;
    const X=s.p[0]*px+(s.dx||0), Y=-s.p[1]*px+(s.dy||0);
    const l = s.anchor==='end'?X-wid : s.anchor==='start'?X : X-wid/2;
    L=Math.min(L,l); R=Math.max(R,l+wid); T=Math.min(T,Y-size); B=Math.max(B,Y+size*.35);
  });
  if(o.grid){
    const q=px/2;
    L=Math.floor(L/q-.99)*q; R=Math.ceil(R/q+.99)*q; T=Math.floor(T/q-.99)*q; B=Math.ceil(B/q+.99)*q;
  }else{ L-=10; R+=10; T-=10; B+=10; }

  let out='';
  if(o.grid){
    const q=px/2; let d='';
    for(let x=L;x<=R+EPS;x+=q) d+=`M${x} ${T}V${B}`;
    for(let y=T;y<=B+EPS;y+=q) d+=`M${L} ${y}H${R}`;
    out+=`<path d="${d}" stroke="#c3ceda" stroke-width=".8" fill="none"/>`;
  }
  const P=p=>`${+(p[0]*px).toFixed(2)} ${+(-p[1]*px).toFixed(2)}`;
  // erst Flächen, dann Linien, dann Punkte und Schrift
  shapes.forEach(s=>{ if(s.k==='p'&&s.fill) out+=`<path d="M${s.pts.map(P).join('L')}Z" fill="${FILLS[s.fill]||s.fill}" fill-opacity=".8" stroke="none"/>`; });
  const order={thin:0,center:1,dash:2,axis:3,solid:4,aux:5,mark:6};
  shapes.filter(s=>s.k==='p'&&s.st!=='none').sort((a,b)=>order[a.st]-order[b.st]).forEach(s=>{
    out+=`<path d="M${s.pts.map(P).join('L')}${s.closed?'Z':''}" fill="none" ${STYLES[s.st]} stroke-linejoin="round" stroke-linecap="butt"/>`;
  });
  shapes.forEach(s=>{ if(s.k==='d') out+=`<circle cx="${s.p[0]*px}" cy="${-s.p[1]*px}" r="3.2" fill="#111"/>`; });
  shapes.forEach(s=>{
    if(s.k!=='t') return;
    out+=`<text x="${s.p[0]*px+(s.dx||0)}" y="${-s.p[1]*px+(s.dy||0)}" font-size="${s.size||15}" text-anchor="${s.anchor||'middle'}" `
      +`fill="${s.color||'#111'}" font-weight="${s.bold?700:500}" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke">${s.t}</text>`;
  });
  const W=R-L, H=B-T;
  return `<svg viewBox="${L} ${T} ${W} ${H}" style="width:${Math.round(W)}px" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" role="img" aria-label="${o.label||'Zeichnung'}">${out}</svg>`;
}

/* ================= Körper ================= */
// Prisma: base = Eckpunkte der Grundfläche, gegen den Uhrzeigersinn
const prisma  = (base,h)      => ({type:'prisma', base, h});            // steht auf der Grundfläche
const liegend = (base,h)      => ({type:'liegend', base, h});           // Grundfläche vorne, h = Länge nach hinten
const quader  = (a,b,c)       => prisma([[0,0],[a,0],[a,b],[0,b]],c);
const pyramide= (a,b,h)       => ({type:'pyramide', base:[[0,0],[a,0],[a,b],[0,b]], apex:[a/2,b/2,h]});
const pyrFrei = (base,apex)   => ({type:'pyramide', base, apex});
const zylinder= (r,h)         => ({type:'zylinder', r, h});
const netzBody= (V,faces)     => ({type:'mesh', V, faces});

const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];

// Ecken und Flächen (mit nach außen zeigender Normale)
function mesh(s){
  if(s.type==='mesh') return { V:s.V, faces:s.faces.map(f=>({i:f, n:cross(sub(s.V[f[1]],s.V[f[0]]), sub(s.V[f[2]],s.V[f[0]]))})) };
  const n=s.base.length, ids=[...Array(n).keys()], faces=[];
  if(s.type==='pyramide'){
    const V=s.base.map(p=>[p[0],p[1],0]).concat([s.apex]);
    faces.push({i:ids, n:[0,0,-1]});
    ids.forEach(i=>{ const j=(i+1)%n; faces.push({i:[i,j,n], n:cross(sub(V[j],V[i]), sub(V[n],V[i]))}); });
    return {V,faces};
  }
  const lie=s.type==='liegend';
  const V=s.base.map(p=>lie?[p[0],0,p[1]]:[p[0],p[1],0]).concat(s.base.map(p=>lie?[p[0],s.h,p[1]]:[p[0],p[1],s.h]));
  faces.push({i:ids, n:lie?[0,-1,0]:[0,0,-1]});
  faces.push({i:ids.map(i=>i+n), n:lie?[0,1,0]:[0,0,1]});
  ids.forEach(i=>{
    const j=(i+1)%n, du=s.base[j][0]-s.base[i][0], dv=s.base[j][1]-s.base[i][1];
    faces.push({i:[i,j,j+n,i+n], n:lie?[dv,0,-du]:[dv,-du,0]});
  });
  return {V,faces};
}

// Kanten mit Sichtbarkeit bei Blickrichtung v
function edges(s,view){
  const {V,faces}=mesh(s), map=new Map();
  faces.forEach(f=>{
    const vis=dot3(f.n,view)<-EPS;
    f.i.forEach((a,k)=>{
      const b=f.i[(k+1)%f.i.length], key=Math.min(a,b)+'-'+Math.max(a,b);
      const e=map.get(key)||{a:V[a],b:V[b],vis:false};
      e.vis=e.vis||vis; map.set(key,e);
    });
  });
  return [...map.values()];
}

const proj = p => [p[0]+K*p[1], p[2]+K*p[1]];

/* ---------- Schrägbild ---------- */
function schraegShapes(s,o={}){
  if(s.type==='zylinder'){
    const {r,h}=s, ry=r/2, out=[];
    if(o.fill) out.push(poly(arc(0,0,r,ry,180,360).concat(arc(0,h,r,ry,0,-180)),'M','none'), poly(arc(0,h,r,ry),'G','none'));
    out.push(path(arc(0,0,r,ry,0,180), o.alleSichtbar?'solid':'dash'), path(arc(0,0,r,ry,180,360)),
      poly(arc(0,h,r,ry)), line([-r,0],[-r,h]), line([r,0],[r,h]));
    return out;
  }
  return edges(s,[-K,1,-K]).map(e=>line(proj(e.a),proj(e.b), e.vis||o.alleSichtbar?'solid':'dash'));
}
// Beschriftung an der Strecke p–q (3D). seite: u(nten), o(ben), l(inks), r(echts), ur, ol …
const OFF = { u:[0,18,'middle'], o:[0,-8,'middle'], l:[-8,5,'end'], r:[8,5,'start'], ur:[7,15,'start'], ul:[-7,15,'end'], or:[7,-5,'start'], ol:[-7,-5,'end'], m:[0,5,'middle'] };
function lab(p,q,t,seite='u'){
  const a=proj(p), b=proj(q), o=OFF[seite];
  return text([(a[0]+b[0])/2,(a[1]+b[1])/2], t, {dx:o[0], dy:o[1], anchor:o[2]});
}
const aux = (p,q) => line(proj(p),proj(q),'aux');
const auxLab = (p,q,t,seite='r') => [aux(p,q), Object.assign(lab(p,q,t,seite),{color:'#a52a1a', bold:true})];

function schraeg(s,extra=[],o={}){
  return render(schraegShapes(s,o).concat(extra.flat()), Object.assign({label:'Schrägbild'},o));
}

/* ---------- Netz ---------- */
// Grundfläche (2D) so legen, dass ihre Kante k auf dem Mantelrechteck liegt
function basisAn(base,k,X,h,unten){
  const n=base.length, p=base[k], q=base[(k+1)%n], L=Math.hypot(q[0]-p[0],q[1]-p[1]);
  const e=[(q[0]-p[0])/L,(q[1]-p[1])/L];
  return base.map(P=>{
    const rx=P[0]-p[0], ry=P[1]-p[1], u=rx*e[0]+ry*e[1], w=e[0]*ry-e[1]*rx;
    return [X+u, unten?-w:h+w];
  });
}
// o.oben / o.unten: Nummer des Mantelrechtecks (oder Liste), an dem die Grundfläche hängt
function netzPrisma(base,h,o={}){
  const n=base.length, out=[], X=[0];
  base.forEach((p,i)=>{ const q=base[(i+1)%n]; X.push(X[i]+Math.hypot(q[0]-p[0],q[1]-p[1])); });
  for(let i=0;i<n;i++) out.push(poly([[X[i],0],[X[i+1],0],[X[i+1],h],[X[i],h]],'M'));
  [].concat(o.oben===undefined?0:o.oben).forEach(k=>out.push(poly(basisAn(base,k,X[k],h,false),'G')));
  [].concat(o.unten===undefined?0:o.unten).forEach(k=>out.push(poly(basisAn(base,k,X[k],h,true),'G')));
  return out;
}
function netzZylinder(r,h,breite){
  const w=breite===undefined?2*Math.PI*r:breite;
  return [poly([[0,0],[w,0],[w,h],[0,h]],'M'), circle([w/2,h+r],r,'G'), circle([w/2,-r],r,'G'), dot([w/2,h+r]), dot([w/2,-r])];
}
// Rechteckpyramide: ha steht auf den Seiten der Länge a, hb auf denen der Länge b
function netzPyramide(a,b,ha,hb=ha,seiten=[0,1,2,3]){
  const T=[ [[0,0],[a/2,-ha],[a,0]], [[a,0],[a+hb,b/2],[a,b]], [[a,b],[a/2,b+ha],[0,b]], [[0,b],[-hb,b/2],[0,0]] ];
  return [poly([[0,0],[a,0],[a,b],[0,b]],'G')].concat(seiten.map(i=>poly(T[i],'M')));
}
const netz = (shapes,o={}) => render(shapes, Object.assign({label:'Netz'},o));

/* ---------- Zweitafelprojektion ---------- */
// Teile der Strecke e, die von keiner der Strecken in „über“ verdeckt werden
function rest(e,ueber){
  const dx=e.b[0]-e.a[0], dy=e.b[1]-e.a[1], L2=dx*dx+dy*dy;
  const quer=p=>Math.abs((p[0]-e.a[0])*dy-(p[1]-e.a[1])*dx);
  const t=p=>((p[0]-e.a[0])*dx+(p[1]-e.a[1])*dy)/L2;
  let frei=[[0,1]];
  ueber.forEach(u=>{
    if(quer(u.a)>1e-6||quer(u.b)>1e-6) return;
    const von=Math.min(t(u.a),t(u.b)), bis=Math.max(t(u.a),t(u.b));
    frei=frei.flatMap(([a,b])=>[[a,Math.min(b,von)],[Math.max(a,bis),b]].filter(([c,d])=>d-c>1e-6));
  });
  const punkt=k=>[e.a[0]+k*dx, e.a[1]+k*dy];
  return frei.map(([a,b])=>[punkt(a),punkt(b)]);
}

// Der Körper steht auf der Grundrisstafel, 0,5 cm vor der Aufrisstafel.
function zweiShapes(s,o={}){
  const gap=o.gap===undefined?.5:o.gap, out=[];
  let xa,xb,tiefe;
  if(s.type==='zylinder'){
    const r=s.r, cy=-gap-r;
    out.push(poly([[-r,0],[r,0],[r,s.h],[-r,s.h]]), circle([0,cy],r),
      line([0,-.25],[0,s.h+.4],'center'), line([0,cy-r-.4],[0,cy+r+.4],'center'), line([-r-.4,cy],[r+.4,cy],'center'));
    xa=-r; xb=r; tiefe=2*r;
  }else{
    const {V}=mesh(s), xs=V.map(v=>v[0]), ys=V.map(v=>v[1]);
    xa=Math.min(...xs); xb=Math.max(...xs);
    const yMax=Math.max(...ys); tiefe=yMax-Math.min(...ys);
    const ansicht=(view,f)=>{
      const alle=edges(s,view).map(e=>({a:f(e.a), b:f(e.b), vis:e.vis}))
        .filter(e=>Math.hypot(e.a[0]-e.b[0],e.a[1]-e.b[1])>1e-6);
      const sichtbar=alle.filter(e=>e.vis);
      sichtbar.forEach(e=>out.push(line(e.a,e.b)));
      // verdeckte Kanten nur dort zeichnen, wo keine sichtbare Kante darüberliegt
      alle.filter(e=>!e.vis).forEach(e=>rest(e,sichtbar).forEach(([a,b])=>out.push(line(a,b,'dash'))));
    };
    ansicht([0,1,0], p=>[p[0],p[2]]);
    ansicht([0,0,-1], p=>[p[0],p[1]-yMax-gap]);
  }
  return out.concat(achse(xa,xb));
}
function achse(xa,xb){
  return [line([xa-1.5,0],[xb+1.5,0],'axis'),
    text([xb+1.5,0],'x₁₂',{dx:-2,dy:-5,anchor:'end',size:13}),
    text([xa-1.5,0],'Aufriss',{dx:2,dy:-7,anchor:'start',size:12,color:'#555'}),
    text([xa-1.5,0],'Grundriss',{dx:2,dy:15,anchor:'start',size:12,color:'#555'})];
}
const zwei = (s,extra=[],o={}) => render(zweiShapes(s,o).concat(extra.flat()), Object.assign({label:'Zweitafelbild'},o));

// Ordnungslinien: senkrechte Hilfslinien zwischen Grundriss und Aufriss
function ordnung(s,gap=.5){
  if(s.type==='zylinder') return [-s.r,s.r].map(x=>line([x,-gap-s.r],[x,0],'thin'));
  const {V}=mesh(s), yMax=Math.max(...V.map(v=>v[1])), map=new Map();
  V.forEach(v=>{
    const e=map.get(v[0])||[0,0];
    map.set(v[0],[Math.min(e[0],v[1]-yMax-gap), Math.max(e[1],v[2])]);
  });
  return [...map].map(([x,[u,o]])=>line([x,u],[x,o],'thin'));
}

/* ---------- Schrägbild Schritt für Schritt (3 Bilder) ---------- */
function stufen(s){
  const voll=schraegShapes(s);
  const rahmen=voll.map(x=>Object.assign({},x,{st:'none',fill:null}));
  const bild=shapes=>render(rahmen.concat(shapes),{grid:true, px:34, label:'Zeichenschritt'});
  if(s.type==='zylinder'){
    const {r,h}=s, ry=r/2;
    const unten=[path(arc(0,0,r,ry,0,180),'dash'), path(arc(0,0,r,ry,180,360)), line([-r,0],[r,0],'thin'), line([0,-ry],[0,ry],'thin'), dot([0,0])];
    return [bild(unten), bild(unten.concat(line([0,0],[0,h],'aux'), poly(arc(0,h,r,ry)), dot([0,h]))), bild(voll)];
  }
  const alle=edges(s,[-K,1,-K]);
  const zeichne=f=>alle.filter(f).map(e=>line(proj(e.a),proj(e.b), e.vis?'solid':'dash'));
  if(s.type==='liegend'){
    const vorne=e=>e.a[1]===0&&e.b[1]===0;
    return [bild(zeichne(vorne)), bild(zeichne(e=>vorne(e)||e.a[1]!==e.b[1])), bild(voll)];
  }
  const grund=e=>e.a[2]===0&&e.b[2]===0, g=zeichne(grund);
  if(s.type==='pyramide'){
    const B=s.base.map(p=>proj([p[0],p[1],0])), S=s.apex;
    const hilfe=[line(B[0],B[2],'thin'), line(B[1],B[3],'thin'), line(proj([S[0],S[1],0]),proj(S),'aux'), dot(proj(S))];
    return [bild(g), bild(g.concat(hilfe)), bild(voll)];
  }
  return [bild(g), bild(zeichne(e=>grund(e)||e.a[2]!==e.b[2])), bild(voll)];
}

return { line, poly, path, text, dot, arc, circle, move, render,
  prisma, liegend, quader, pyramide, pyrFrei, zylinder, netzBody,
  proj, lab, aux, auxLab, schraegShapes, schraeg, netzPrisma, netzZylinder, netzPyramide, netz, zweiShapes, achse, zwei, ordnung, stufen };
})();
