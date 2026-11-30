/* Aufgaben für das Körper-Training.
   level: 1 = Einfach, 2 = Testniveau.
   Jede Aufgabe: topic, level, type, title, q (Aufgabentext), fig (Zeichnung), tips (Liste), sol (Lösungsweg). */
const AUFGABEN = (function(){
'use strict';

/* ================= Schreibhilfen ================= */
const PI=Math.PI;
const f=(x,d=2)=>String(Math.round((x+Number.EPSILON)*10**d)/10**d).replace('.',',');
const hs='h<sub>s</sub>';
const fr=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;
// Rechnung: Zeilen [links, rechts]; ein dritter Eintrag ersetzt das Gleichheitszeichen
const eq=(...rows)=>`<div class="eq">${rows.map(([l,r,z])=>`<span class="l">${l}</span><span class="z">${z||'='}</span><span class="r">${r}</span>`).join('')}</div>`;
const step=(t,h)=>`<li><b>${t}</b>${h}</li>`;
const weg=(...s)=>`<ol class="weg">${s.join('')}</ol>`;
const res=h=>`<p class="res">${h}</p>`;
const p=h=>`<p>${h}</p>`;
const ul=(...li)=>`<ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const ol=(...li)=>`<ol class="abc">${li.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const figs=(...list)=>`<div class="figs">${list.map(([n,svg])=>`<figure>${svg}${n?`<figcaption>${n}</figcaption>`:''}</figure>`).join('')}</div>`;
const table=(head,...rows)=>`<div class="tw"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const L='<span class="blank"></span>';
const x=t=>`<b class="hl">${t}</b>`;
const kasten=h=>`<p class="note">${h}</p>`;

const {lab,auxLab,quader,prisma,liegend,pyramide,pyrFrei,zylinder,line,poly,text,dot,arc}=Fig;
const S=(solid,extra=[],o={})=>Fig.schraeg(solid,extra,Object.assign({w:260,h:200},o));
const mini=(solid,extra=[])=>Fig.schraeg(solid,extra,{w:120,h:110});
const G=(solid,extra=[])=>Fig.schraeg(solid,extra,{grid:true});
const Z=(solid,extra=[],o={})=>Fig.zwei(solid,extra,Object.assign({grid:true},o));
const N=(shapes,o={})=>Fig.netz(shapes,Object.assign({grid:true},o));
const stufen=(solid,t)=>figs(...Fig.stufen(solid).map((s,i)=>[`Schritt ${i+1}: ${t[i]}`,s]));
const zweiStufen=(solid)=>{
  const teile=Fig.zweiShapes(solid);
  const rahmen=teile.map(s=>Object.assign({},s,{st:s.k==='p'?'none':s.st}));
  const unten=teile.filter(s=>s.k!=='p'||s.pts.every(q=>q[1]<=1e-9));
  const ghost=rahmen.filter(s=>s.k==='p');
  return figs(
    ['Schritt 1: Achse x₁₂ und Grundriss', Fig.render(unten.concat(ghost),{grid:true,px:34})],
    ['Schritt 2: Ordnungslinien, dann Aufriss', Fig.render(teile.concat(Fig.ordnung(solid)),{grid:true,px:34})]);
};
const GITTER='<small>1 Kästchen = 0,5 cm</small>';

/* ================= Häufig gebrauchte Körper ================= */
const dreiecksPrisma = liegend([[0,0],[3,0],[1.5,2]],4);
const A=[];
const add=o=>A.push(o);

/* =====================================================================
   MERKMALE – Einfach
   ===================================================================== */
add({topic:'merkmale',level:1,type:'Zuordnen',title:'Körper erkennen',
q:p('Ordne jedem Bild den richtigen Namen zu. Schreibe zum Beispiel „A – 2“ auf dein Blatt.')
 +p('<b>1</b> Zylinder &nbsp; <b>2</b> quadratische Pyramide &nbsp; <b>3</b> Dreiecksprisma &nbsp; <b>4</b> Quader'),
fig:figs(['A',mini(pyramide(3,3,3.5))],['B',mini(dreiecksPrisma)],['C',mini(quader(3,2,3))],['D',mini(zylinder(1.5,3.5))]),
tips:['Schau dir zuerst an: Hat der Körper eine Spitze, runde Flächen oder nur Ecken und gerade Kanten?',
 'Ein Prisma kann auch liegen. Suche die zwei gleichen, parallelen Flächen – sie müssen nicht unten und oben sein.'],
sol:weg(
 step('A – 2: quadratische Pyramide',p('Die Grundfläche ist ein Quadrat, alle Seitenflächen laufen in einer Spitze zusammen.')),
 step('B – 3: Dreiecksprisma',p('Vorne und hinten liegen zwei deckungsgleiche Dreiecke. Das Prisma liegt auf einer Seitenfläche.')),
 step('C – 4: Quader',p('Er besteht aus 6 Rechtecken. Ein Quader ist auch ein Prisma (mit Rechteck als Grundfläche).')),
 step('D – 1: Zylinder',p('Grund- und Deckfläche sind gleich große, parallele Kreise.')))});

add({topic:'merkmale',level:1,type:'Ergänzen',title:'Lückentext Prisma',
q:p('Schreibe die fehlenden Wörter auf dein Blatt.')
 +kasten('Wortspeicher: Rechtecken · parallel · Abstand · deckungsgleich · Deckfläche · Vieleck')
 +p(`Ein gerades Prisma hat eine Grundfläche und eine <b>(1)</b>${L}. Beide sind <b>(2)</b>${L} und liegen <b>(3)</b>${L} zueinander. Die Grundfläche ist ein <b>(4)</b>${L}. Der Mantel besteht aus <b>(5)</b>${L}. Die Höhe des Prismas ist der <b>(6)</b>${L} zwischen Grund- und Deckfläche.`),
tips:['„Deckungsgleich“ (kongruent) bedeutet: gleiche Form und gleiche Größe.',
 'Stell dir eine Toblerone-Schachtel vor: Welche Form haben die beiden Enden, welche die Seitenflächen?'],
sol:res('(1) Deckfläche &nbsp; (2) deckungsgleich &nbsp; (3) parallel &nbsp; (4) Vieleck &nbsp; (5) Rechtecken &nbsp; (6) Abstand')
 +p('(2) und (3) darfst du auch vertauschen: Die beiden Flächen sind deckungsgleich <i>und</i> parallel.')});

add({topic:'merkmale',level:1,type:'Ergänzen',title:'Flächen, Kanten, Ecken zählen',
q:p('Übertrage die Tabelle auf dein Blatt und fülle sie aus.')
 +table(['Körper','Flächen','Kanten','Ecken'],['A Dreiecksprisma',L,L,L],['B Quader',L,L,L],['C quadratische Pyramide',L,L,L],['D Fünfecksprisma',L,L,L]),
fig:figs(['A',mini(dreiecksPrisma)],['B',mini(quader(3,2,2.5))],['C',mini(pyramide(3,3,3))],['D',mini(prisma([[1,0],[3,0],[4,1.8],[2,3],[0,1.8]],3))]),
tips:['Vergiss die gestrichelten (verdeckten) Kanten nicht.',
 'Zähle beim Prisma geschickt: unten, oben und dazwischen. Beim Fünfecksprisma sind das 5 + 5 + 5 Kanten.'],
sol:table(['Körper','Flächen','Kanten','Ecken'],['A Dreiecksprisma','5','9','6'],['B Quader','6','12','8'],['C quadratische Pyramide','5','8','5'],['D Fünfecksprisma','7','15','10'])
 +weg(step('So zählst du beim Prisma',p('Flächen: 2 (Grund- und Deckfläche) + so viele Rechtecke, wie die Grundfläche Seiten hat. Ecken: Ecken der Grundfläche · 2. Kanten: Ecken der Grundfläche · 3.')),
 step('So zählst du bei der Pyramide',p('Flächen: 1 Grundfläche + 4 Dreiecke. Ecken: 4 unten + 1 Spitze. Kanten: 4 Grundkanten + 4 Seitenkanten.')))});

add({topic:'merkmale',level:1,type:'Wahr oder falsch',title:'Der Zylinder',
q:p('Wahr oder falsch? Verbessere die falschen Sätze.')
 +ol('Grund- und Deckfläche eines Zylinders sind gleich große Kreise.',
     'Die abgerollte Mantelfläche ist ein Rechteck.',
     'Ein Zylinder hat 2 Ecken.',
     'Eine Seite des Mantelrechtecks ist so lang wie der Durchmesser des Kreises.',
     'Ein Zylinder ist ein Prisma.'),
fig:figs(['',S(zylinder(2,4),[],{w:160,h:160})]),
tips:['Denke an eine Konservendose und löse in Gedanken das Etikett ab.',
 'Wie lang muss das Etikett sein, damit es genau einmal um die Dose passt?'],
sol:ol(x('wahr')+' – beide Kreise haben denselben Radius und liegen parallel.',
 x('wahr')+' – schneidet man den Mantel senkrecht auf, entsteht ein Rechteck.',
 x('falsch')+' – ein Zylinder hat <b>keine Ecken</b> (aber 2 kreisförmige Kanten).',
 x('falsch')+' – die Seite ist so lang wie der <b>Umfang</b> des Kreises: u = 2 · π · r = π · d.',
 x('falsch')+' – beim Prisma ist die Grundfläche ein <b>Vieleck</b>. Ein Kreis ist kein Vieleck. (Zylinder und Prisma sind aber verwandt: Für beide gilt V = G · h.)')});

add({topic:'merkmale',level:1,type:'Fehler finden',title:'Finns Steckbrief',
q:p('Finn hat einen Steckbrief zur <b>quadratischen Pyramide</b> geschrieben. Darin stecken <b>drei Fehler</b>. Finde und verbessere sie.')
 +kasten('(1) Sie hat eine quadratische Grundfläche.<br>(2) Sie hat eine Deckfläche, die gleich groß ist wie die Grundfläche.<br>(3) Der Mantel besteht aus 4 Rechtecken.<br>(4) Sie hat 8 Kanten.<br>(5) Sie hat 8 Ecken.<br>(6) Die Körperhöhe steht senkrecht auf der Grundfläche und endet in der Spitze.'),
fig:figs(['',S(pyramide(4,4,4),[],{w:190,h:170})]),
tips:['Vergleiche jeden Satz einzeln mit dem Bild.','Pass auf, dass Finn nicht Merkmale eines Prismas aufgeschrieben hat.'],
sol:ul('<b>Satz (2) ist falsch:</b> Eine Pyramide hat keine Deckfläche, sondern eine <b>Spitze</b>.',
 '<b>Satz (3) ist falsch:</b> Der Mantel besteht aus <b>4 Dreiecken</b>.',
 '<b>Satz (5) ist falsch:</b> Sie hat <b>5 Ecken</b> (4 an der Grundfläche und die Spitze).')
 +p('Die Sätze (1), (4) und (6) sind richtig.')});

const bezFig=()=>{
  const s=pyramide(4,4,4), P=Fig.proj;
  const nr=(q,t,dx,dy)=>text(P(q),t,{dx,dy,bold:true,size:17,color:'#a52a1a'});
  return S(s,[
    Fig.aux([2,2,0],[2,2,4]), Fig.aux([2,0,0],[2,2,4]), line(P([4,0,0]),P([2,2,4]),'mark'), line(P([0,0,0]),P([4,0,0]),'mark'), dot(P([2,2,4])),
    nr([2,0,0],'①',0,20), nr([2,2,.8],'②',12,6), nr([2,1.2,2.4],'③',-13,4), nr([3.4,.6,1.2],'④',14,6), nr([2,2,4],'⑤',0,-10)
  ],{w:260,h:230});
};
add({topic:'merkmale',level:1,type:'Zuordnen',title:'Bezeichnungen an der Pyramide',
q:p('Welche Zahl gehört zu welchem Begriff?')
 +p('<b>A</b> Körperhöhe h &nbsp; <b>B</b> Seitenhöhe '+hs+' &nbsp; <b>C</b> Grundkante a &nbsp; <b>D</b> Seitenkante s &nbsp; <b>E</b> Spitze'),
fig:figs(['',bezFig()]),
tips:['Die Körperhöhe verläuft <i>innen</i> im Körper, von der Mitte der Grundfläche zur Spitze.',
 'Die Seitenhöhe liegt <i>auf</i> einem Seitendreieck: von der Mitte einer Grundkante zur Spitze. Die Seitenkante verbindet eine Ecke mit der Spitze.'],
sol:res('① – C &nbsp; ② – A &nbsp; ③ – B &nbsp; ④ – D &nbsp; ⑤ – E')
 +ul('<b>Körperhöhe h</b> (②): senkrecht von der Mitte der Grundfläche zur Spitze. Du brauchst sie für das <b>Volumen</b>.',
 '<b>Seitenhöhe '+hs+'</b> (③): Höhe im Seitendreieck. Du brauchst sie für die <b>Mantelfläche</b>.',
 '<b>Seitenkante s</b> (④): von einer Ecke der Grundfläche zur Spitze.')});

add({topic:'merkmale',level:1,type:'Sortieren',title:'Körper im Alltag',
q:p('Sortiere: Welche Gegenstände sind (annähernd) ein <b>Prisma</b>, ein <b>Zylinder</b> oder eine <b>Pyramide</b>? Lege dir eine Tabelle mit drei Spalten an.')
 +kasten('Konservendose · Ziegelstein · dreieckige Schokoladenschachtel · Turmdach mit Spitze über quadratischem Turm · Stapel gleich großer Münzen · Aquarium · Dachzelt (Vorder- und Rückseite dreieckig) · Verpackung in Form eines Tetraeders (4 Dreiecke) · Sechskant-Schraubenmutter (ohne Loch gedacht)'),
tips:['Prisma: zwei gleiche Vielecke gegenüber. Zylinder: zwei gleiche Kreise gegenüber. Pyramide: eine Spitze.'],
sol:table(['Prisma','Zylinder','Pyramide'],
 ['Ziegelstein<br>dreieckige Schokoladenschachtel<br>Aquarium<br>Dachzelt<br>Sechskant-Mutter','Konservendose<br>Münzstapel','Turmdach<br>Tetraeder-Verpackung'])
 +p('Beim Tetraeder ist die Grundfläche ein Dreieck – er ist also eine <b>dreiseitige Pyramide</b>.')});

add({topic:'merkmale',level:1,type:'Begründen',title:'Ist ein Würfel ein Prisma?',
q:p('Lina sagt: „Ein Würfel ist doch kein Prisma, er ist ein Würfel!“ Hat Lina recht? Begründe in ganzen Sätzen.'),
fig:figs(['',S(quader(3,3,3),[],{w:160,h:150})]),
tips:['Schreibe zuerst auf, was ein Körper erfüllen muss, um ein Prisma zu sein.','Prüfe jede dieser Bedingungen am Würfel.'],
sol:weg(step('Bedingungen für ein gerades Prisma',ul('Grund- und Deckfläche sind deckungsgleiche Vielecke.','Sie liegen parallel zueinander.','Die Seitenflächen sind Rechtecke.')),
 step('Prüfen am Würfel',ul('Gegenüberliegende Quadrate sind deckungsgleich ✓','Sie sind parallel ✓','Die Seitenflächen sind Quadrate, also besondere Rechtecke ✓')))
 +res('Lina hat nicht recht: Ein Würfel ist ein <b>besonderes Prisma</b> (mit quadratischer Grundfläche und h = a).')});

/* =====================================================================
   MERKMALE – Testniveau
   ===================================================================== */
add({topic:'merkmale',level:2,type:'Wahr oder falsch + Begründen',title:'Aussagen prüfen',
q:p('Entscheide, ob die Aussage wahr oder falsch ist, und <b>begründe</b> jedes Mal.')
 +ol('Jeder Quader ist ein Prisma.','Jedes gerade Prisma ist ein Quader.','Beim geraden Prisma stehen alle Seitenkanten senkrecht auf der Grundfläche.','Bei einer quadratischen Pyramide ist die Seitenhöhe immer länger als die Körperhöhe.','Die Grundfläche eines Prismas liegt immer unten.'),
tips:['Um eine Aussage zu widerlegen, reicht ein einziges Gegenbeispiel.','Bei (4): Zeichne das Dreieck aus Körperhöhe, Seitenhöhe und der halben Grundkante. Wo liegt der rechte Winkel?'],
sol:ol(x('wahr')+' – Gegenüberliegende Rechtecke eines Quaders sind deckungsgleich und parallel, die übrigen Flächen sind Rechtecke.',
 x('falsch')+' – Gegenbeispiel: Ein Dreiecksprisma ist ein Prisma, aber kein Quader.',
 x('wahr')+' – genau das bedeutet „gerade“. Deshalb ist jede Seitenkante so lang wie die Körperhöhe.',
 x('wahr')+' – h, '+fr('a','2')+' und '+hs+' bilden ein rechtwinkliges Dreieck. '+hs+' liegt dem rechten Winkel gegenüber und ist deshalb die längste Seite.',
 x('falsch')+' – ein Prisma kann auch liegen. Grundfläche sind immer die beiden deckungsgleichen, parallelen Vielecke, egal wie der Körper steht.')});

add({topic:'merkmale',level:2,type:'Ergänzen (mit Variablen)',title:'Vom Dreieck zum n-Eck',
q:p('Fülle die Tabelle aus. Finde in der letzten Spalte eine <b>Formel mit n</b> (n = Anzahl der Ecken der Grundfläche).')
 +table(['','Grundfläche 3-Eck','Grundfläche 6-Eck','Grundfläche n-Eck'],
 ['Prisma: Flächen',L,L,L],['Prisma: Kanten',L,L,L],['Prisma: Ecken',L,L,L],['Pyramide: Flächen',L,L,L],['Pyramide: Kanten',L,L,L],['Pyramide: Ecken',L,L,L]),
tips:['Überlege beim n-Eck: Wie viele Kanten gehören zur Grundfläche, wie viele zur Deckfläche, wie viele verbinden beide?',
 'Bei der Pyramide gibt es statt der Deckfläche nur einen einzigen Punkt – die Spitze.'],
sol:table(['','3-Eck','6-Eck','n-Eck'],
 ['Prisma: Flächen','5','8','<b>n + 2</b>'],['Prisma: Kanten','9','18','<b>3n</b>'],['Prisma: Ecken','6','12','<b>2n</b>'],['Pyramide: Flächen','4','7','<b>n + 1</b>'],['Pyramide: Kanten','6','12','<b>2n</b>'],['Pyramide: Ecken','4','7','<b>n + 1</b>'])
 +weg(step('Prisma',p('n Seitenflächen + Grund- und Deckfläche. Kanten: n unten, n oben, n senkrecht. Ecken: n unten, n oben.')),
 step('Pyramide',p('n Seitendreiecke + Grundfläche. Kanten: n Grundkanten + n Seitenkanten. Ecken: n unten + Spitze.')))});

add({topic:'merkmale',level:2,type:'Rätsel',title:'Welcher Körper bin ich?',
q:ol('Ich habe 10 Ecken und 15 Kanten. Zwei meiner Flächen sind deckungsgleich und parallel.',
 'Ich habe 7 Ecken und 12 Kanten und eine Spitze.',
 'Ich habe keine Ecken, 2 Kanten und 3 Flächen.',
 'Ich habe genau 4 Flächen, und alle sind Dreiecke.',
 'Alle meine 6 Flächen sind Rechtecke.'),
tips:['Beim Prisma ist die Eckenzahl 2n, bei der Pyramide n + 1.','Stelle für (1) und (2) jeweils eine Gleichung für n auf.'],
sol:ol('2n = 10, also n = 5 → <b>Fünfecksprisma</b>. Probe: 3 · 5 = 15 Kanten ✓',
 'n + 1 = 7, also n = 6 → <b>sechsseitige Pyramide</b>. Probe: 2 · 6 = 12 Kanten ✓',
 '<b>Zylinder</b>: 2 Kreise und die Mantelfläche, 2 kreisförmige Kanten.',
 '<b>Dreiseitige Pyramide</b> (Tetraeder): 1 Dreieck als Grundfläche + 3 Seitendreiecke.',
 '<b>Quader</b> – also ein Prisma mit rechteckiger Grundfläche (auch der Würfel passt).')});

const trapPr=liegend([[0,0],[5,0],[4,2],[1,2]],6);
add({topic:'merkmale',level:2,type:'Fehler finden',title:'Wo ist die Grundfläche?',
q:p('Tom beschreibt dieses Prisma: „Die Grundfläche ist das große Rechteck unten. Die Körperhöhe ist deshalb 2 cm.“')
 +p('Erkläre Toms Fehler und gib Grundfläche und Körperhöhe richtig an. Welche Formel braucht man für G?'),
fig:figs(['',S(trapPr,[lab([0,0,0],[5,0,0],'5 cm','u'),lab([1,0,2],[4,0,2],'3 cm','u'),auxLab([1,0,0],[1,0,2],'2 cm','r'),lab([5,0,0],[5,6,0],'6 cm','ur')])]),
tips:['Welche zwei Flächen sind deckungsgleich <i>und</i> parallel, und alle anderen Flächen sind Rechtecke?',
 'Das große Rechteck unten hat gegenüber eine kleinere Fläche. Sind die beiden deckungsgleich?'],
sol:weg(step('Fehler',p('Das Rechteck unten (5 cm × 6 cm) und das Rechteck oben (3 cm × 6 cm) sind <b>nicht deckungsgleich</b>. Sie können also nicht Grund- und Deckfläche sein.')),
 step('Richtig',p('Grundfläche ist das <b>Trapez</b> vorne (Deckfläche: das Trapez hinten). Das Prisma liegt.')+p('Die Körperhöhe ist der Abstand der beiden Trapeze: <b>h = 6 cm</b>. Die 2 cm sind nur die Höhe des Trapezes.')),
 step('Formel für G',eq(['G',fr('a + c','2')+' · h<sub>Trapez</sub>'],['',fr('5 cm + 3 cm','2')+' · 2 cm'],['','<b>8 cm²</b>'])))});

add({topic:'merkmale',level:2,type:'Begründen',title:'Gibt es das?',
q:p('Gibt es einen solchen Körper? Begründe mit einer Rechnung oder Überlegung.')
 +ol('ein Prisma mit 14 Ecken','ein Prisma mit 11 Ecken','eine Pyramide mit 11 Kanten','eine Pyramide mit gleich vielen Ecken wie Flächen'),
tips:['Prisma: 2n Ecken, 3n Kanten. Pyramide: n + 1 Ecken, 2n Kanten.','n muss eine natürliche Zahl sein und mindestens 3.'],
sol:ol('<b>Ja:</b> 2n = 14 → n = 7. Es ist ein Siebenecksprisma.',
 '<b>Nein:</b> 2n = 11 → n = 5,5. Ein Prisma hat immer eine gerade Anzahl Ecken.',
 '<b>Nein:</b> 2n = 11 → n = 5,5. Eine Pyramide hat immer eine gerade Anzahl Kanten.',
 '<b>Ja, jede Pyramide:</b> Sie hat n + 1 Ecken und n + 1 Flächen.')});

add({topic:'merkmale',level:2,type:'Zuordnen + Begründen',title:'Formeln den Körpern zuordnen',
q:p('Ordne jeder Formel alle passenden Körper zu: <b>gerades Prisma (P)</b>, <b>Zylinder (Z)</b>, <b>Pyramide (Py)</b>. Manche Formeln passen zu mehreren Körpern.')
 +table(['Nr.','Formel'],['1','V = G · h'],['2','V = '+fr('1','3')+' · G · h'],['3','M = u · h'],['4','O = 2 · G + M'],['5','O = G + M'],['6','M = 2 · π · r · h'],['7','O = 2 · π · r · (r + h)']),
tips:['Hat der Körper zwei Grundflächen (unten und oben) oder nur eine?','u ist der Umfang der Grundfläche. Wie groß ist u beim Kreis?'],
sol:table(['Nr.','passt zu','Begründung'],
 ['1','P, Z','Grundfläche wird über die ganze Höhe „gestapelt“.'],
 ['2','Py','Eine Pyramide fasst nur ein Drittel des passenden Prismas.'],
 ['3','P, Z','Mantel abgewickelt = Rechteck mit den Seiten u und h.'],
 ['4','P, Z','Zwei Grundflächen und der Mantel.'],
 ['5','Py','Nur eine Grundfläche und der Mantel.'],
 ['6','Z','u = 2 · π · r in M = u · h.'],
 ['7','Z','2 · π · r² + 2 · π · r · h, dann 2 · π · r ausgeklammert.'])});

add({topic:'merkmale',level:2,type:'Begründen',title:'Woher kommt O?',
q:p('Erkläre mit eigenen Worten (gern mit einer Skizze), warum beim Prisma <b>O = 2 · G + M</b> gilt, bei der Pyramide aber <b>O = G + M</b>. Erkläre auch, warum beim Prisma <b>M = u · h</b> ist.'),
tips:['Stell dir vor, du schneidest den Körper auf und klappst ihn zum Netz auseinander.','Beim Netz eines Prismas liegen alle Seitenrechtecke nebeneinander. Wie lang ist diese Kette?'],
fig:figs(['Netz eines Dreiecksprismas',Fig.netz(Fig.netzPrisma([[0,0],[3,0],[3,2]],2),{w:230,h:180})]),
sol:weg(step('Oberflächeninhalt',p('Der Oberflächeninhalt ist die Summe <b>aller</b> Flächen des Netzes. Das Prisma hat Grund- <b>und</b> Deckfläche (deckungsgleich, also 2 · G) und dazu den Mantel M. Die Pyramide hat nur <b>eine</b> Grundfläche und den Mantel aus Dreiecken.')),
 step('Mantel beim Prisma',p('Im Netz bilden die Seitenrechtecke zusammen ein großes Rechteck. Seine Höhe ist h. Seine Länge ist die Summe aller Seiten der Grundfläche, also der Umfang u.')+eq(['M','u · h'])))});

add({topic:'merkmale',level:2,type:'Vergleichen',title:'Prisma und Zylinder',
q:p('Nenne <b>drei Gemeinsamkeiten</b> und <b>zwei Unterschiede</b> von geradem Prisma und Zylinder.'),
fig:figs(['',mini(dreiecksPrisma)],['',mini(zylinder(1.5,3.5))]),
tips:['Vergleiche: Grund- und Deckfläche, Mantel, Ecken und Kanten, Formeln.'],
sol:p('<b>Gemeinsamkeiten</b> (Beispiele):')+ul('Grund- und Deckfläche sind deckungsgleich und parallel.','Der abgewickelte Mantel ist ein Rechteck (M = u · h).','V = G · h und O = 2 · G + M.')
 +p('<b>Unterschiede</b> (Beispiele):')+ul('Grundfläche: Vieleck beim Prisma, Kreis beim Zylinder.','Das Prisma hat Ecken und gerade Kanten, der Zylinder keine Ecken und eine gekrümmte Mantelfläche.')});

/* =====================================================================
   PRISMA – Einfach
   ===================================================================== */
add({topic:'prisma',level:1,type:'Berechnen',title:'Quader',
q:p('Berechne <b>Volumen</b>, <b>Mantelfläche</b> und <b>Oberflächeninhalt</b> des Quaders.'),
fig:figs(['',S(quader(5,3,4),[lab([0,0,0],[5,0,0],'a = 5 cm','u'),lab([5,0,0],[5,3,0],'b = 3 cm','ur'),lab([0,0,0],[0,0,4],'c = 4 cm','l')])]),
tips:['Grundfläche ist das Rechteck unten: G = a · b. Die Körperhöhe ist c.','M = u · h mit dem Umfang u = 2 · a + 2 · b.'],
sol:weg(step('Grundfläche',eq(['G','a · b'],['','5 cm · 3 cm'],['','15 cm²'])),
 step('Volumen',eq(['V','G · h'],['','15 cm² · 4 cm'],['','<b>60 cm³</b>'])),
 step('Mantelfläche',eq(['u','2 · 5 cm + 2 · 3 cm = 16 cm'],['M','u · h'],['','16 cm · 4 cm'],['','<b>64 cm²</b>'])),
 step('Oberflächeninhalt',eq(['O','2 · G + M'],['','2 · 15 cm² + 64 cm²'],['','<b>94 cm²</b>'])))});

const pr345=prisma([[0,0],[4,0],[4,3]],6);
add({topic:'prisma',level:1,type:'Berechnen',title:'Dreiecksprisma',
q:p('Die Grundfläche ist ein <b>rechtwinkliges Dreieck</b>. Berechne G, V, M und O.'),
fig:figs(['',S(pr345,[lab([0,0,0],[4,0,0],'4 cm','u'),lab([4,0,0],[4,3,0],'3 cm','ur'),lab([0,0,6],[4,3,6],'5 cm','ol'),lab([0,0,0],[0,0,6],'h = 6 cm','l')])]),
tips:['Beim rechtwinkligen Dreieck stehen die beiden kurzen Seiten senkrecht aufeinander: G = ½ · 4 cm · 3 cm.','Der Umfang besteht aus allen <b>drei</b> Dreiecksseiten.'],
sol:weg(step('Grundfläche',eq(['G',fr('4 cm · 3 cm','2')],['','6 cm²'])),
 step('Volumen',eq(['V','G · h'],['','6 cm² · 6 cm'],['','<b>36 cm³</b>'])),
 step('Mantelfläche',eq(['u','4 cm + 3 cm + 5 cm = 12 cm'],['M','u · h'],['','12 cm · 6 cm'],['','<b>72 cm²</b>'])),
 step('Oberflächeninhalt',eq(['O','2 · G + M'],['','2 · 6 cm² + 72 cm²'],['','<b>84 cm²</b>'])))});

add({topic:'prisma',level:1,type:'Ergänzen',title:'Tabelle ausfüllen',
q:p('Berechne die fehlenden Werte der geraden Prismen.')
 +table(['','G','u','h','V','M'],['A','12 cm²','14 cm','5 cm',L,L],['B',L,'20 cm','8 cm','96 cm³',L],['C','25 cm²','22 cm',L,'200 cm³',L],['D','9 cm²','12 cm',L,L,'84 cm²']),
tips:['Du brauchst nur V = G · h und M = u · h.','Ist G gesucht, stelle um: G = V : h. Ist h gesucht: h = V : G oder h = M : u.'],
sol:table(['','G','u','h','V','M'],['A','12 cm²','14 cm','5 cm','<b>60 cm³</b>','<b>70 cm²</b>'],['B','<b>12 cm²</b>','20 cm','8 cm','96 cm³','<b>160 cm²</b>'],['C','25 cm²','22 cm','<b>8 cm</b>','200 cm³','<b>176 cm²</b>'],['D','9 cm²','12 cm','<b>7 cm</b>','<b>63 cm³</b>','84 cm²'])
 +weg(step('A',eq(['V','12 · 5 = 60'],['M','14 · 5 = 70'])),step('B',eq(['G','V : h = 96 : 8 = 12'],['M','20 · 8 = 160'])),step('C',eq(['h','V : G = 200 : 25 = 8'],['M','22 · 8 = 176'])),step('D',eq(['h','M : u = 84 : 12 = 7'],['V','9 · 7 = 63'])))});

const leaPr=liegend([[0,0],[6,0],[2,4]],10);
add({topic:'prisma',level:1,type:'Fehler finden',title:'Leas Rechnung',
q:p('Lea berechnet das Volumen des Dreiecksprismas. Finde den Fehler und rechne richtig.')
 +kasten('G = g · h<sub>g</sub> = 6 cm · 4 cm = 24 cm²<br>V = G · h = 24 cm² · 10 cm = 240 cm³'),
fig:figs(['',S(leaPr,[lab([0,0,0],[6,0,0],'g = 6 cm','u'),auxLab([2,0,0],[2,0,4],'4 cm','r'),lab([6,0,0],[6,10,0],'h = 10 cm','ur')])]),
tips:['Schau dir die Flächenformel für das Dreieck an.','Ein Dreieck ist halb so groß wie das Rechteck mit gleicher Grundseite und Höhe.'],
sol:weg(step('Fehler',p('Lea hat beim Dreieck den Faktor '+fr('1','2')+' vergessen.')),
 step('Richtige Grundfläche',eq(['G',fr('g · h<sub>g</sub>','2')],['',fr('6 cm · 4 cm','2')],['','12 cm²'])),
 step('Richtiges Volumen',eq(['V','G · h'],['','12 cm² · 10 cm'],['','<b>120 cm³</b>'])))});

const pt5=liegend([[0,0],[6,0],[3,4],[0,4]],8);
add({topic:'prisma',level:1,type:'Berechnen',title:'Liegendes Trapezprisma',
q:p('Vorne liegt ein Trapez. Berechne G, V, M und O.'),
fig:figs(['',S(pt5,[lab([0,0,0],[6,0,0],'6 cm','u'),lab([0,0,4],[3,0,4],'3 cm','u'),lab([0,0,0],[0,0,4],'4 cm','l'),lab([6,0,0],[3,0,4],'5 cm','l'),lab([6,0,0],[6,8,0],'8 cm','ur')],{w:300,h:230})]),
tips:['Die Grundfläche ist das Trapez vorne. Die Körperhöhe ist die Länge nach hinten (8 cm).','Trapez: G = '+fr('a + c','2')+' · h<sub>T</sub>. Hier sind a = 6 cm, c = 3 cm und h<sub>T</sub> = 4 cm.'],
sol:weg(step('Grundfläche',eq(['G',fr('6 cm + 3 cm','2')+' · 4 cm'],['','18 cm²'])),
 step('Volumen',eq(['V','G · h'],['','18 cm² · 8 cm'],['','<b>144 cm³</b>'])),
 step('Mantelfläche',eq(['u','6 cm + 5 cm + 3 cm + 4 cm = 18 cm'],['M','u · h'],['','18 cm · 8 cm'],['','<b>144 cm²</b>'])),
 step('Oberflächeninhalt',eq(['O','2 · G + M'],['','2 · 18 cm² + 144 cm²'],['','<b>180 cm²</b>'])))
 +p('Dass hier V und M dieselbe Zahl haben, ist Zufall – die Einheiten sind verschieden!')});

add({topic:'prisma',level:1,type:'Sachaufgabe',title:'Das Aquarium',
q:p('Ein quaderförmiges Aquarium ist 60 cm lang, 30 cm breit und 40 cm hoch. Es ist oben offen.')
 +ol('Wie viele Liter passen hinein, wenn es randvoll ist?','Wie viel Glas (in cm²) wird für das Aquarium gebraucht?'),
fig:figs(['',S(quader(60,30,40),[lab([0,0,0],[60,0,0],'60 cm','u'),lab([60,0,0],[60,30,0],'30 cm','ur'),lab([0,0,0],[0,0,40],'40 cm','l')])]),
tips:['1 Liter = 1 dm³ = 1000 cm³.','Oben offen: Es gibt nur <b>eine</b> Grundfläche (den Boden) und den Mantel.'],
sol:weg(step('Volumen',eq(['V','a · b · c'],['','60 cm · 30 cm · 40 cm'],['','72 000 cm³ = <b>72 Liter</b>'])),
 step('Mantelfläche (4 Seitenwände)',eq(['M','u · h'],['','(2 · 60 + 2 · 30) cm · 40 cm'],['','7 200 cm²'])),
 step('Glasfläche (ohne Deckel!)',eq(['A','G + M'],['','60 cm · 30 cm + 7 200 cm²'],['','1 800 cm² + 7 200 cm²'],['','<b>9 000 cm²</b> = 0,9 m²'])))});

/* =====================================================================
   PRISMA – Testniveau
   ===================================================================== */
const zelt=liegend([[0,0],[2.4,0],[1.2,1.6]],3);
add({topic:'prisma',level:2,type:'Sachaufgabe',title:'Das Zelt',
q:p('Das Zelt hat die Form eines liegenden Dreiecksprismas.')
 +ol('Wie viel Luft (in m³) ist im Zelt?','Wie viel Stoff braucht man für das Zelt <b>ohne Boden</b>?','Der Stoff kostet 8,50 € pro m². Beim Zuschneiden braucht man 10 % mehr. Was kostet der Stoff?'),
fig:figs(['',S(zelt,[lab([0,0,0],[2.4,0,0],'2,4 m','u'),lab([0,0,0],[1.2,0,1.6],'2 m','l'),auxLab([1.2,0,0],[1.2,0,1.6],'1,6 m','r'),lab([2.4,0,0],[2.4,3,0],'3 m','ur')],{w:290,h:210})]),
tips:['Grundfläche ist das Dreieck vorne, die Körperhöhe ist die Zeltlänge 3 m.','Zum Stoff gehören: Vorderseite, Rückseite und die beiden schrägen Dachflächen.','10 % mehr bedeutet: mit 1,1 multiplizieren.'],
sol:weg(step('Grundfläche',eq(['G',fr('2,4 m · 1,6 m','2')],['','1,92 m²'])),
 step('Volumen',eq(['V','G · h'],['','1,92 m² · 3 m'],['','<b>5,76 m³</b>'])),
 step('Stofffläche',p('Zwei Dreiecke und zwei Rechtecke (2 m × 3 m), der Boden fehlt.')+eq(['A','2 · 1,92 m² + 2 · (2 m · 3 m)'],['','3,84 m² + 12 m²'],['','<b>15,84 m²</b>'])),
 step('Kosten',eq(['Stoff','15,84 m² · 1,1 = 17,424 m²'],['Preis','17,424 · 8,50 € ≈ <b>148,10 €</b>','≈'])))});

add({topic:'prisma',level:2,type:'Symbolisch',title:'Rechnen mit Variablen',
q:p('Ein Prisma hat eine <b>quadratische Grundfläche</b> mit der Seitenlänge a. Seine Höhe ist <b>h = 3a</b>.')
 +ol('Gib Terme für V, M und O an und vereinfache sie.','Berechne V und O für a = 4 cm mit deinen Termen.','Wie verändert sich V, wenn man a verdoppelt?'),
tips:['Setze in die Formeln ein: G = a², u = 4a, h = 3a.','Für (3): Ersetze im Term jedes a durch (2a) und vergiss die Klammer nicht.'],
sol:weg(step('Terme',eq(['V','G · h = a² · 3a = <b>3a³</b>'],['M','u · h = 4a · 3a = <b>12a²</b>'],['O','2 · a² + 12a² = <b>14a²</b>'])),
 step('a = 4 cm',eq(['V','3 · (4 cm)³ = 3 · 64 cm³ = <b>192 cm³</b>'],['O','14 · (4 cm)² = 14 · 16 cm² = <b>224 cm²</b>'])),
 step('a verdoppeln',eq(['V<sub>neu</sub>','3 · (2a)³ = 3 · 8a³ = 24a³'])+p('Das Volumen wird <b>8-mal</b> so groß.')))});

add({topic:'prisma',level:2,type:'Rückwärts rechnen',title:'Gesucht: die fehlende Länge',
q:ol('Ein Dreiecksprisma hat das Volumen V = 210 cm³. Die Grundseite des Dreiecks ist g = 7 cm, die Dreieckshöhe h<sub>g</sub> = 5 cm. Wie hoch ist das Prisma?',
 'Ein Prisma mit quadratischer Grundfläche (a = 6 cm) hat die Mantelfläche M = 192 cm². Berechne Höhe und Volumen.'),
tips:['Rechne zuerst alles aus, was du direkt berechnen kannst (G bzw. u).','Stelle dann die Formel nach h um: h = V : G bzw. h = M : u.'],
sol:weg(step('(1) Grundfläche',eq(['G',fr('7 cm · 5 cm','2')+' = 17,5 cm²'])),
 step('(1) Höhe',eq(['V','G · h','='],['210 cm³','17,5 cm² · h &nbsp; | : 17,5 cm²'],['h','<b>12 cm</b>'])),
 step('(2) Höhe',eq(['u','4 · 6 cm = 24 cm'],['192 cm²','24 cm · h &nbsp; | : 24 cm'],['h','<b>8 cm</b>'])),
 step('(2) Volumen',eq(['V','(6 cm)² · 8 cm = <b>288 cm³</b>'])))});

const lPr=liegend([[0,0],[8,0],[8,2],[3,2],[3,6],[0,6]],10);
add({topic:'prisma',level:2,type:'Berechnen',title:'L-Profil',
q:p('Der Körper ist ein Prisma mit L-förmiger Grundfläche (alle Winkel sind rechte Winkel). Berechne V, M und O.'),
fig:figs(['',S(lPr,[lab([0,0,0],[8,0,0],'8 cm','u'),lab([0,0,0],[0,0,6],'6 cm','l'),lab([0,0,6],[3,0,6],'3 cm','u'),lab([8,0,0],[8,0,2],'2 cm','l'),lab([8,0,0],[8,10,0],'10 cm','ur')],{w:340,h:280})]),
tips:['Zerlege das L in zwei Rechtecke.','Für den Umfang brauchst du alle 6 Seiten. Die beiden fehlenden findest du so: 8 − 3 und 6 − 2.'],
sol:weg(step('Grundfläche zerlegen',p('Unteres Rechteck 8 cm × 2 cm, darauf links ein Rechteck 3 cm × 4 cm.')+eq(['G','8 · 2 cm² + 3 · 4 cm²'],['','28 cm²'])),
 step('Volumen',eq(['V','G · h'],['','28 cm² · 10 cm'],['','<b>280 cm³</b>'])),
 step('Mantelfläche',p('Fehlende Seiten: 8 − 3 = 5 cm und 6 − 2 = 4 cm.')+eq(['u','(8 + 2 + 5 + 4 + 3 + 6) cm = 28 cm'],['M','28 cm · 10 cm = <b>280 cm²</b>'])),
 step('Oberflächeninhalt',eq(['O','2 · 28 cm² + 280 cm²'],['','<b>336 cm²</b>'])))});

add({topic:'prisma',level:2,type:'Fehler finden',title:'Zwei Fehler',
q:p('Gerades Prisma: Grundfläche rechtwinkliges Dreieck mit den Seiten 5 cm, 12 cm und 13 cm (längste Seite), Höhe h = 4 cm. Mara rechnet den Oberflächeninhalt aus. Finde alle Fehler und korrigiere.')
 +kasten('G = (5 cm · 12 cm) : 2 = 30 cm²<br>M = (5 cm + 12 cm) · 4 cm = 68 cm²<br>O = G + M = 30 cm² + 68 cm² = 98 cm²'),
tips:['Prüfe jede Zeile einzeln. Was gehört alles zum Umfang?','Wie viele Dreiecke hat die Oberfläche eines Dreiecksprismas?'],
sol:weg(step('Zeile 1 ist richtig',eq(['G','30 cm²'])),
 step('Fehler 1: Beim Umfang fehlt die dritte Seite',eq(['M','u · h'],['','(5 + 12 + 13) cm · 4 cm'],['','<b>120 cm²</b>'])),
 step('Fehler 2: Das Prisma hat Grund- <u>und</u> Deckfläche',eq(['O','2 · G + M'],['','2 · 30 cm² + 120 cm²'],['','<b>180 cm²</b>'])))});

add({topic:'prisma',level:2,type:'Begründen',title:'Höhe verdoppeln',
q:p('Emil behauptet: „Wenn ich bei einem Prisma die Höhe verdopple, verdoppeln sich Volumen, Mantelfläche und Oberflächeninhalt.“')
 +p('Prüfe die drei Teile der Behauptung. Begründe mit Formeln und mit einem Zahlenbeispiel.'),
tips:['Setze in V = G · h, M = u · h und O = 2 · G + M statt h den Term 2h ein.','Welche Teile der Oberfläche ändern sich gar nicht?'],
sol:weg(step('Volumen – richtig',eq(['V<sub>neu</sub>','G · 2h = 2 · V'])),
 step('Mantelfläche – richtig',eq(['M<sub>neu</sub>','u · 2h = 2 · M'])),
 step('Oberflächeninhalt – falsch',eq(['O<sub>neu</sub>','2 · G + 2 · M'],['2 · O','4 · G + 2 · M'])+p('O<sub>neu</sub> ist um 2 · G kleiner als das Doppelte, weil Grund- und Deckfläche gleich bleiben.')),
 step('Beispiel (Würfel mit a = 1 cm, dann h = 2 cm)',p('V: 1 → 2 cm³ ✓ &nbsp; M: 4 → 8 cm² ✓ &nbsp; O: 6 → <b>10</b> cm² (nicht 12 cm²) ✗')))});

/* =====================================================================
   ZYLINDER – Einfach
   ===================================================================== */
const zFig=(r,h,rText,hText,durch)=>S(zylinder(r,h),[
  durch? Fig.line([-r,h],[r,h],'aux') : Fig.line([0,h],[r,h],'aux'), dot([0,h]),
  text([durch?0:r/2,h],rText,{dy:-6,color:'#a52a1a',bold:true}),
  text([r,h/2],hText,{dx:8,dy:5,anchor:'start'})],{w:200,h:200});
const zyl=(r,h)=>{ const g=PI*r*r, v=g*h, m=2*PI*r*h; return {g,v,m,o:2*g+m,u:2*PI*r}; };
const zylWeg=(r,h,ein='cm')=>{ const w=zyl(r,h); return [
  step('Grundfläche',eq(['G','π · r²'],['',`π · (${f(r)} ${ein})²`],['',`${f(w.g)} ${ein}²`,'≈'])),
  step('Volumen',eq(['V','π · r² · h'],['',`π · (${f(r)} ${ein})² · ${f(h)} ${ein}`],['',`<b>${f(w.v)} ${ein}³</b>`,'≈'])),
  step('Mantelfläche',eq(['M','2 · π · r · h'],['',`2 · π · ${f(r)} ${ein} · ${f(h)} ${ein}`],['',`<b>${f(w.m)} ${ein}²</b>`,'≈'])),
  step('Oberflächeninhalt',eq(['O','2 · G + M'],['',`2 · π · (${f(r)} ${ein})² + 2 · π · ${f(r)} ${ein} · ${f(h)} ${ein}`],['',`<b>${f(w.o)} ${ein}²</b>`,'≈']))]; };
const PITIPP=p('<small>Rechne mit der π-Taste und runde erst das Endergebnis auf zwei Nachkommastellen.</small>');

add({topic:'zylinder',level:1,type:'Berechnen',title:'Zylinder mit Radius',
q:p('Berechne V, M und O des Zylinders.')+PITIPP, fig:figs(['',zFig(3,6,'r = 3 cm','h = 6 cm')]),
tips:['Die Grundfläche ist ein Kreis: G = π · r².','V = G · h, M = 2 · π · r · h, O = 2 · G + M.'],
sol:weg(...zylWeg(3,6))});

add({topic:'zylinder',level:1,type:'Berechnen',title:'Achtung, Durchmesser!',
q:p('Berechne V, M und O des Zylinders.')+PITIPP, fig:figs(['',zFig(5,4,'d = 10 cm','h = 4 cm',true)]),
tips:['Gegeben ist der Durchmesser. Was brauchst du für die Formeln?','r = d : 2'],
sol:weg(step('Radius',eq(['r','d : 2 = 10 cm : 2 = 5 cm'])),...zylWeg(5,4))});

add({topic:'zylinder',level:1,type:'Ergänzen',title:'Lückenrechnung',
q:p('Ein Zylinder hat r = 4 cm und h = 5 cm. Schreibe die Rechnung ab und fülle die Lücken.')
 +kasten(`G = π · (${L})² ≈ ${L} cm²<br>V = G · ${L} ≈ ${L} cm³<br>u = 2 · π · ${L} ≈ ${L} cm<br>M = u · ${L} ≈ ${L} cm²<br>O = ${L} · G + M ≈ ${L} cm²`),
fig:figs(['',zFig(4,5,'r = 4 cm','h = 5 cm')]),
tips:['u ist der Umfang des Kreises.','Der Mantel ist ein Rechteck mit den Seiten u und h.'],
sol:(()=>{ const w=zyl(4,5); return res(`G = π · (${x('4 cm')})² ≈ ${x(f(w.g))} cm²<br>V = G · ${x('5 cm')} ≈ ${x(f(w.v))} cm³<br>u = 2 · π · ${x('4 cm')} ≈ ${x(f(w.u))} cm<br>M = u · ${x('5 cm')} ≈ ${x(f(w.m))} cm²<br>O = ${x('2')} · G + M ≈ ${x(f(w.o))} cm²`)+p('Tipp: Speichere Zwischenergebnisse im Taschenrechner, damit keine Rundungsfehler entstehen.'); })()});

add({topic:'zylinder',level:1,type:'Fehler finden',title:'Bens Zylinder',
q:p('Ein Zylinder hat den <b>Durchmesser d = 8 cm</b> und die Höhe h = 5 cm. Ben rechnet:')
 +kasten('V = π · r² · h = π · (8 cm)² · 5 cm ≈ 1 005,31 cm³')+p('Finde den Fehler und rechne richtig. Um das Wievielfache ist Bens Ergebnis zu groß?'),
tips:['Welche Länge hat Ben für r eingesetzt?','Bedenke: r wird quadriert.'],
sol:weg(step('Fehler',p('Ben hat den Durchmesser statt des Radius eingesetzt. Richtig: r = 8 cm : 2 = 4 cm.')),
 step('Richtige Rechnung',eq(['V','π · (4 cm)² · 5 cm'],['',`<b>${f(PI*16*5)} cm³</b>`,'≈'])),
 step('Vergleich',p('Doppelter Radius wird quadriert: 2² = 4. Bens Ergebnis ist <b>4-mal</b> so groß wie das richtige.')))});

add({topic:'zylinder',level:1,type:'Sachaufgabe',title:'Die Konservendose',
q:p('Eine Dose hat den Durchmesser 7,4 cm und die Höhe 11 cm.')
 +ol('Wie viele Milliliter passen hinein?','Wie groß ist das Etikett, das genau um die ganze Dose herum geht?')+PITIPP,
fig:figs(['',zFig(3.7,11,'d = 7,4 cm','h = 11 cm',true)]),
tips:['1 cm³ = 1 ml.','Das Etikett ist die Mantelfläche.'],
sol:weg(step('Radius',eq(['r','7,4 cm : 2 = 3,7 cm'])),
 step('(1) Volumen',eq(['V','π · (3,7 cm)² · 11 cm'],['',`${f(PI*3.7*3.7*11)} cm³`,'≈'])+p(`In die Dose passen etwa <b>${f(PI*3.7*3.7*11,0)} ml</b>.`)),
 step('(2) Etikett = Mantelfläche',eq(['M','2 · π · 3,7 cm · 11 cm'],['',`<b>${f(2*PI*3.7*11)} cm²</b>`,'≈'])))});

add({topic:'zylinder',level:1,type:'Zuordnen',title:'Wer hat welches Volumen?',
q:p('Ordne jedem Zylinder sein Volumen zu.')
 +table(['Zylinder','r','h'],['A','2 cm','3 cm'],['B','3 cm','2 cm'],['C','1 cm','5 cm'],['D','4 cm','1 cm'])
 +p(`<b>1</b> ≈ ${f(5*PI)} cm³ &nbsp; <b>2</b> ≈ ${f(16*PI)} cm³ &nbsp; <b>3</b> ≈ ${f(12*PI)} cm³ &nbsp; <b>4</b> ≈ ${f(18*PI)} cm³`)
 +p('Zusatz: Warum haben A und B nicht dasselbe Volumen, obwohl dieselben Zahlen vorkommen?'),
tips:['Rechne r² · h im Kopf und vergleiche: Je größer r² · h, desto größer das Volumen.'],
sol:weg(...[['A',2,3,'3'],['B',3,2,'4'],['C',1,5,'1'],['D',4,1,'2']].map(([n,r,h,nr])=>step(`${n} – ${nr}`,eq(['V',`π · ${r}² · ${h} = ${r*r*h} π ≈ ${f(PI*r*r*h)} cm³`]))))
 +p('Zusatz: Der Radius wird <b>quadriert</b>, die Höhe nicht. Deshalb darf man r und h nicht vertauschen.')});

/* =====================================================================
   ZYLINDER – Testniveau
   ===================================================================== */
add({topic:'zylinder',level:2,type:'Sachaufgabe',title:'Die Litfaßsäule',
q:p('Eine Litfaßsäule hat den Durchmesser 1,2 m und ist 2,8 m hoch. Nur die Seitenfläche wird beklebt.')
 +ol('Wie groß ist die Fläche, die man bekleben kann?','85 % dieser Fläche sind mit Plakaten bedeckt. Wie viele m² sind das?','Ein Plakat ist 0,84 m² groß. Wie viele ganze Plakate passen höchstens auf die bedeckte Fläche (ohne Verschnitt gerechnet)?'),
fig:figs(['',zFig(.6,2.8,'d = 1,2 m','h = 2,8 m',true)]),
tips:['Welche Teilfläche des Zylinders ist die Seitenfläche?','85 % von M: M · 0,85'],
sol:(()=>{ const m=PI*1.2*2.8; return weg(
 step('(1) Mantelfläche',eq(['M','π · d · h'],['','π · 1,2 m · 2,8 m'],['',`<b>${f(m)} m²</b>`,'≈'])),
 step('(2) 85 %',eq(['A',`${f(m)} m² · 0,85`],['',`<b>${f(m*.85)} m²</b>`,'≈'])),
 step('(3) Plakate',eq(['',`${f(m*.85)} m² : 0,84 m² ≈ ${f(m*.85/.84)}`,'→'])+p(`Es passen höchstens <b>${Math.floor(m*.85/.84)} ganze Plakate</b> (hier wird abgerundet).`))); })()});

add({topic:'zylinder',level:2,type:'Rückwärts rechnen',title:'500-ml-Dose',
q:p('Eine Dose soll genau 500 cm³ fassen. Ihr Radius ist r = 4 cm.')
 +ol('Wie hoch muss die Dose sein?','Wie viel Blech braucht man (Boden, Deckel und Mantel)?')+PITIPP,
tips:['Stelle V = π · r² · h nach h um.','Rechne mit dem ungerundeten h weiter.'],
sol:(()=>{ const h=500/(PI*16), m=2*PI*4*h, g=PI*16; return weg(
 step('(1) Höhe',eq(['500 cm³','π · (4 cm)² · h &nbsp; | : (π · 16 cm²)'],['h',fr('500 cm³','π · 16 cm²')],['',`<b>${f(h)} cm</b>`,'≈'])),
 step('(2) Mantel und Kreise',eq(['M','2 · π · 4 cm · h'],['',`${f(m)} cm²`,'≈'],['2 · G','2 · π · 16 cm²'],['',`${f(2*g)} cm²`,'≈'])),
 step('(2) Blechbedarf',eq(['O',`<b>${f(m+2*g)} cm²</b>`,'≈']))); })()});

add({topic:'zylinder',level:2,type:'Symbolisch',title:'Zylinder mit h = 2r',
q:p('Bei einem Zylinder ist die Höhe so groß wie der Durchmesser: <b>h = 2r</b>.')
 +ol('Gib Terme für V, M und O in Abhängigkeit von r an. Lass π stehen.','Zeige: M ist doppelt so groß wie beide Kreisflächen zusammen.','Welchen Radius hat so ein Zylinder, wenn O = 150 π cm² ist?'),
fig:figs(['',S(zylinder(2,4),[Fig.line([0,4],[2,4],'aux'),text([1,4],'r',{dy:-6,color:'#a52a1a',bold:true}),text([2,2],'h = 2r',{dx:8,anchor:'start'})],{w:170,h:170})]),
tips:['Ersetze in den Formeln h durch 2r und fasse zusammen.','Für (3): Setze deinen Term für O gleich 150 π und teile durch π.'],
sol:weg(step('(1) Terme',eq(['V','π · r² · 2r = <b>2πr³</b>'],['M','2πr · 2r = <b>4πr²</b>'],['O','2 · πr² + 4πr² = <b>6πr²</b>'])),
 step('(2) Vergleich',eq(['2 · G','2πr²'],['M','4πr² = 2 · (2πr²)'])+p('Also ist M = 2 · (2 · G). ✓')),
 step('(3) Radius',eq(['6πr²','150π cm² &nbsp; | : π'],['6r²','150 cm² &nbsp; | : 6'],['r²','25 cm²'],['r','<b>5 cm</b>'])))});

add({topic:'zylinder',level:2,type:'Begründen',title:'Radius oder Höhe verdoppeln?',
q:p('Was vergrößert das Volumen eines Zylinders stärker: den <b>Radius</b> zu verdoppeln oder die <b>Höhe</b> zu verdoppeln? Begründe allgemein mit der Formel und prüfe mit r = 3 cm, h = 10 cm.')
 +p('Zusatz: Was passiert in beiden Fällen mit der Mantelfläche?'),
tips:['Ersetze r durch 2r und beachte: (2r)² = 4r².'],
sol:weg(step('Allgemein',eq(['V bei 2r','π · (2r)² · h = 4 · π · r² · h = <b>4 · V</b>'],['V bei 2h','π · r² · 2h = <b>2 · V</b>'])),
 step('Beispiel',eq(['V',`π · 9 · 10 ≈ ${f(90*PI)} cm³`,'='],['V bei r = 6',`π · 36 · 10 ≈ ${f(360*PI)} cm³`],['V bei h = 20',`π · 9 · 20 ≈ ${f(180*PI)} cm³`])),
 step('Mantelfläche',p('M = 2 · π · r · h enthält r und h nur einmal: In <b>beiden</b> Fällen verdoppelt sich M.')))
 +res('Den Radius zu verdoppeln wirkt stärker (vierfaches statt doppeltes Volumen).')});

add({topic:'zylinder',level:2,type:'Zusammengesetzter Körper',title:'Das Stahlrohr',
q:p('Ein Stahlrohr ist 2 m lang. Außendurchmesser 10 cm, Innendurchmesser 8 cm.')
 +ol('Wie viel cm³ Stahl enthält das Rohr?','1 cm³ Stahl wiegt 7,8 g. Wie schwer ist das Rohr in kg?'),
fig:figs(['',S(zylinder(5,13),[poly(arc(0,13,4,2)), Fig.line([-5,13],[5,13],'thin'), text([0,15.5],'innen 8 cm · außen 10 cm',{dy:-6}), text([5,6.5],'Länge 2 m',{dx:8,anchor:'start'})],{w:220,h:220})]),
tips:['Rechne zuerst alles in cm um.','Stahlvolumen = großer Zylinder minus kleiner Zylinder (Loch).'],
sol:(()=>{ const a=PI*25*200, i=PI*16*200, v=a-i; return weg(
 step('Einheiten und Radien',p('h = 2 m = 200 cm, r<sub>außen</sub> = 5 cm, r<sub>innen</sub> = 4 cm')),
 step('(1) Außen minus innen',eq(['V<sub>außen</sub>',`π · 5² · 200 ≈ ${f(a)} cm³`,'='],['V<sub>innen</sub>',`π · 4² · 200 ≈ ${f(i)} cm³`,'='],['V<sub>Stahl</sub>',`<b>${f(v)} cm³</b>`,'≈'])),
 step('(2) Masse',eq(['m',`${f(v)} cm³ · 7,8 g/cm³`],['',`${f(v*7.8,0)} g ≈ <b>${f(v*7.8/1000,1)} kg</b>`,'≈']))); })()});

add({topic:'zylinder',level:2,type:'Fehler finden + Sachaufgabe',title:'Das Planschbecken',
q:p('Ein zylinderförmiges Becken hat den Durchmesser 3 m und ist 1 m hoch. Innen sollen Boden und Wand mit Folie ausgekleidet werden. Jonas rechnet:')
 +kasten('O = 2 · π · (1,5 m)² + 2 · π · 1,5 m · 1 m ≈ 23,56 m²')
 +ol('Erkläre Jonas’ Fehler und berechne die richtige Folienfläche.','Das Becken wird 80 cm hoch mit Wasser gefüllt. Wie viele Liter sind das?'),
fig:figs(['',zFig(1.5,1,'d = 3 m','1 m',true)]),
tips:['Hat das Becken einen Deckel?','1 m³ = 1000 Liter.'],
sol:(()=>{ const a=PI*2.25+PI*3, w=PI*2.25*.8; return weg(
 step('(1) Fehler',p('Das Becken ist oben offen. Jonas hat die Kreisfläche zweimal gerechnet, man braucht sie nur <b>einmal</b> (Boden).')),
 step('(1) Richtig',eq(['A','G + M'],['','π · (1,5 m)² + 2 · π · 1,5 m · 1 m'],['',`<b>${f(a)} m²</b>`,'≈'])),
 step('(2) Wasser',eq(['V','π · (1,5 m)² · 0,8 m'],['',`${f(w,3)} m³`,'≈'],['',`<b>${f(w*1000,0)} Liter</b>`,'≈']))); })()});

add({topic:'zylinder',level:2,type:'Begründen + Rechnen',title:'Papier rollen',
q:p('Ein DIN-A4-Blatt (29,7 cm × 21 cm) wird zu einem Zylindermantel gerollt – einmal <b>hochkant</b> (h = 29,7 cm) und einmal <b>quer</b> (h = 21 cm).')
 +p('Vermute zuerst: Haben beide Rollen dasselbe Volumen? Rechne dann nach und begründe das Ergebnis.'),
tips:['Die andere Blattseite ist jeweils der Umfang: u = 2 · π · r, also r = u : (2 · π).'],
sol:(()=>{ const r1=21/(2*PI), v1=PI*r1*r1*29.7, r2=29.7/(2*PI), v2=PI*r2*r2*21; return weg(
 step('Hochkant: u = 21 cm, h = 29,7 cm',eq(['r',`21 : (2π) ≈ ${f(r1)} cm`,'='],['V',`π · r² · 29,7 ≈ <b>${f(v1,0)} cm³</b>`,'='])),
 step('Quer: u = 29,7 cm, h = 21 cm',eq(['r',`29,7 : (2π) ≈ ${f(r2)} cm`,'='],['V',`π · r² · 21 ≈ <b>${f(v2,0)} cm³</b>`,'='])),
 step('Begründung',p('Die Mantelfläche ist in beiden Fällen gleich (das ganze Blatt). Beim Volumen geht der Radius aber <b>quadratisch</b> ein, die Höhe nur einfach. Die breite, niedrige Rolle fasst deshalb mehr.'))); })()});

/* =====================================================================
   PYRAMIDE – Einfach
   ===================================================================== */
const pyrFig=(a,b,h,t={})=>{
  const out=[lab([0,0,0],[a,0,0],t.a||`a = ${f(a)} cm`,'u')];
  if(t.b) out.push(lab([a,0,0],[a,b,0],t.b,'ur'));
  if(t.h) out.push(...auxLab([a/2,b/2,0],[a/2,b/2,h],t.h,'l'));
  if(t.hs) out.push(...auxLab([a,b/2,0],[a/2,b/2,h],t.hs,'r'));
  // Beschriftung der vorderen Seitenhöhe weit unten, damit sie nicht mit h zusammenstößt
  if(t.hf) out.push(Fig.aux([a/2,0,0],[a/2,b/2,h]), Object.assign(lab([a/2,0,0],[a/2,b/4,h/2],t.hf,'l'),{color:'#a52a1a',bold:true}));
  return S(pyramide(a,b,h),out,{w:280,h:220});
};

add({topic:'pyramide',level:1,type:'Berechnen',title:'Quadratische Pyramide',
q:p('Berechne G, V, M und O.'), fig:figs(['',pyrFig(6,6,4,{a:'a = 6 cm',h:'h = 4 cm',hs:hsT(5)})]),
tips:['Volumen: V = ⅓ · G · h (hier die Körperhöhe!).','Mantel: 4 gleiche Dreiecke mit Grundseite a und Höhe '+hs+'.'],
sol:pyrWeg(6,4,5)});

function hsT(v,i='s',e='cm'){ return `h<tspan font-size="11" dy="3">${i}</tspan><tspan dy="-3"> = ${f(v)} ${e}</tspan>`; }
function pyrWeg(a,h,s,e='cm'){
  const g=a*a, m=2*a*s;
  return weg(
    step('Grundfläche',eq(['G','a²'],['',`(${f(a)} ${e})² = ${f(g)} ${e}²`])),
    step('Volumen (mit der Körperhöhe h)',eq(['V',fr('1','3')+' · G · h'],['',fr('1','3')+` · ${f(g)} ${e}² · ${f(h)} ${e}`],['',`<b>${f(g*h/3)} ${e}³</b>`,Math.abs(g*h/3*100-Math.round(g*h/3*100))<1e-6?'=':'≈'])),
    step('Mantelfläche (mit der Seitenhöhe h<sub>s</sub>)',eq(['M',`4 · ${fr('a · '+hs,'2')} = 2 · a · ${hs}`],['',`2 · ${f(a)} ${e} · ${f(s)} ${e}`],['',`<b>${f(m)} ${e}²</b>`])),
    step('Oberflächeninhalt',eq(['O','G + M'],['',`${f(g)} ${e}² + ${f(m)} ${e}²`],['',`<b>${f(g+m)} ${e}²</b>`])));
}

add({topic:'pyramide',level:1,type:'Berechnen',title:'Noch eine Pyramide',
q:p('Eine quadratische Pyramide hat a = 10 cm, h = 12 cm und '+hs+' = 13 cm. Berechne V, M und O.'),
fig:figs(['',pyrFig(10,10,12,{a:'a = 10 cm',h:'h = 12 cm',hs:hsT(13)})]),
tips:['Überlege bei jeder Formel: Brauche ich h oder '+hs+'?'],
sol:pyrWeg(10,12,13)});

add({topic:'pyramide',level:1,type:'Ergänzen',title:'Tabelle ausfüllen',
q:p('Berechne die fehlenden Werte der Pyramiden.')
 +table(['','Grundfläche','h','V'],['A','G = 30 cm²','7 cm',L],['B','quadratisch, a = 3 cm','10 cm',L],['C','G = 24 cm²',L,'40 cm³'],['D',`G = ${L}`,'9 cm','75 cm³']),
tips:['V = ⅓ · G · h. Gehe rückwärts: Zuerst V mal 3 rechnen.','h = 3 · V : G und G = 3 · V : h.'],
sol:table(['','G','h','V'],['A','30 cm²','7 cm','<b>70 cm³</b>'],['B','9 cm²','10 cm','<b>30 cm³</b>'],['C','24 cm²','<b>5 cm</b>','40 cm³'],['D','<b>25 cm²</b>','9 cm','75 cm³'])
 +weg(step('A',eq(['V',fr('1','3')+' · 30 · 7 = 70'])),step('B',eq(['G','3² = 9'],['V',fr('1','3')+' · 9 · 10 = 30'])),step('C',eq(['h','3 · 40 : 24 = 5'])),step('D',eq(['G','3 · 75 : 9 = 25'])))});

add({topic:'pyramide',level:1,type:'Fehler finden',title:'Mias Volumen',
q:p('Eine quadratische Pyramide hat a = 9 cm und h = 10 cm. Mia rechnet:')+kasten('V = a² · h = 81 cm² · 10 cm = 810 cm³')
 +p('Was hat Mia vergessen? Rechne richtig. Welchen Körper hat Mia eigentlich berechnet?'),
fig:figs(['',pyrFig(9,9,10,{a:'a = 9 cm',h:'h = 10 cm'})]),
tips:['Vergleiche die Volumenformeln von Prisma und Pyramide.'],
sol:weg(step('Fehler',p('Der Faktor '+fr('1','3')+' fehlt.')),step('Richtig',eq(['V',fr('1','3')+' · 81 cm² · 10 cm'],['','<b>270 cm³</b>'])),
 step('Mias Körper',p('810 cm³ ist das Volumen eines <b>Quaders</b> (Prismas) mit derselben Grundfläche und Höhe. Die Pyramide füllt nur ein Drittel davon.')))});

add({topic:'pyramide',level:1,type:'Sachaufgabe',title:'Das Turmdach',
q:p('Ein Turmdach hat die Form einer quadratischen Pyramide mit a = 4 m und '+hs+' = 3,5 m.')
 +ol('Wie groß ist die Dachfläche, die mit Ziegeln gedeckt wird?','Für 1 m² braucht man 15 Ziegel. Wie viele Ziegel werden benötigt?'),
fig:figs(['',pyrFig(4,4,2.87,{a:'a = 4 m',hs:hsT(3.5,'s','m')})]),
tips:['Die Dachfläche ist die Mantelfläche – der Boden wird nicht gedeckt.'],
sol:weg(step('(1) Mantelfläche',eq(['M','2 · a · '+hs],['','2 · 4 m · 3,5 m'],['','<b>28 m²</b>'])),step('(2) Ziegel',eq(['','28 · 15 = <b>420 Ziegel</b>','→'])))});

add({topic:'pyramide',level:1,type:'Zuordnen',title:'Gesucht – Formel – Ergebnis',
q:p('Eine quadratische Pyramide hat a = 16 cm, h = 6 cm und '+hs+' = 10 cm. Ordne jeder Größe die passende Formel (A–D) und das passende Ergebnis (1–4) zu.')
 +table(['Größe','Formel','Ergebnis'],['G','A) ⅓ · G · h','1) 576 cm²'],['M','B) a²','2) 512 cm³'],['O','C) G + M','3) 256 cm²'],['V','D) 2 · a · '+hs,'4) 320 cm²']),
fig:figs(['Skizze (nicht maßstäblich)',pyrFig(16,16,13,{a:'a = 16 cm',h:'h = 6 cm',hs:hsT(10)})]),
tips:['Die Zeilen der Tabelle gehören noch nicht zusammen.','Achte auf die Einheiten: Volumen wird in cm³ angegeben.'],
sol:table(['Größe','Formel','Rechnung','Ergebnis'],['G','B','16² = 256','3) 256 cm²'],['M','D','2 · 16 · 10 = 320','4) 320 cm²'],['O','C','256 + 320 = 576','1) 576 cm²'],['V','A','⅓ · 256 · 6 = 512','2) 512 cm³'])});

/* =====================================================================
   PYRAMIDE – Testniveau
   ===================================================================== */
add({topic:'pyramide',level:2,type:'Berechnen',title:'Rechteckige Grundfläche',
q:p('Die Pyramide hat eine rechteckige Grundfläche mit a = 18 cm und b = 10 cm, die Höhe h = 12 cm. Die Seitenhöhe auf a ist h<sub>a</sub> = 13 cm, die Seitenhöhe auf b ist h<sub>b</sub> = 15 cm. Berechne V, M und O.'),
fig:figs(['',pyrFig(18,10,12,{a:'a = 18 cm',b:'b = 10 cm',h:'12 cm',hs:hsT(15,'b'),hf:hsT(13,'a')})]),
tips:['Hier gibt es zwei verschiedene Sorten von Seitendreiecken – je zwei sind gleich.','Zu den Dreiecken mit der Grundseite a gehört h<sub>a</sub>, zu denen mit b gehört h<sub>b</sub>.'],
sol:weg(step('Grundfläche',eq(['G','a · b = 18 cm · 10 cm = 180 cm²'])),
 step('Volumen',eq(['V',fr('1','3')+' · 180 cm² · 12 cm'],['','<b>720 cm³</b>'])),
 step('Mantelfläche',eq(['M',`2 · ${fr('a · h<sub>a</sub>','2')} + 2 · ${fr('b · h<sub>b</sub>','2')}`],['','18 · 13 cm² + 10 · 15 cm²'],['','234 cm² + 150 cm²'],['','<b>384 cm²</b>'])),
 step('Oberflächeninhalt',eq(['O','G + M = 180 cm² + 384 cm² = <b>564 cm²</b>'])))});

add({topic:'pyramide',level:2,type:'Symbolisch',title:'Pyramide mit Variablen',
q:p('Eine quadratische Pyramide hat die Grundkante <b>a = 6x</b>, die Körperhöhe <b>h = 4x</b> und die Seitenhöhe <b>'+hs+' = 5x</b>.')
 +ol('Gib Terme für G, V, M und O an und vereinfache.','Berechne V und O für x = 2 cm.','Für welches x ist O = 24 cm²?'),
tips:['Setze Klammern: G = (6x)².','Für (3): Löse 96x² = … nach x² auf (prüfe dazu deinen Term für O).'],
sol:weg(step('(1) Terme',eq(['G','(6x)² = <b>36x²</b>'],['V',fr('1','3')+' · 36x² · 4x = <b>48x³</b>'],['M','2 · 6x · 5x = <b>60x²</b>'],['O','36x² + 60x² = <b>96x²</b>'])),
 step('(2) x = 2 cm',eq(['V','48 · 8 cm³ = <b>384 cm³</b>'],['O','96 · 4 cm² = <b>384 cm²</b>'])),
 step('(3) O = 24 cm²',eq(['96x²','24 cm² &nbsp; | : 96'],['x²','0,25 cm²'],['x','<b>0,5 cm</b>'])))});

add({topic:'pyramide',level:2,type:'Rückwärts rechnen',title:'Wie lang ist die Grundkante?',
q:p('Eine quadratische Pyramide hat das Volumen V = 400 cm³ und die Höhe h = 12 cm.')
 +ol('Berechne die Grundkante a.','Die Seitenhöhe ist '+hs+' = 13 cm. Berechne den Oberflächeninhalt.'),
tips:['Stelle V = ⅓ · a² · h nach a² um.','a ist die Wurzel aus a².'],
sol:weg(step('(1) Grundfläche',eq(['400 cm³',fr('1','3')+' · a² · 12 cm'],['400 cm³','4 cm · a² &nbsp; | : 4 cm'],['a²','100 cm²'],['a','<b>10 cm</b>'])),
 step('(2) Oberflächeninhalt',eq(['O','a² + 2 · a · '+hs],['','100 cm² + 2 · 10 cm · 13 cm'],['','<b>360 cm²</b>'])))});

add({topic:'pyramide',level:2,type:'Sachaufgabe',title:'Die Glaspyramide',
q:p('Der Eingang eines Museums ist eine quadratische Glaspyramide mit a = 35 m, h = 22 m und '+hs+' = 28,1 m.')
 +ol('Wie viel Glas wird für die Seitenflächen gebraucht?','Welches Volumen hat die Pyramide?','Ein Fensterputzer schafft 80 m² in der Stunde. Wie lange braucht er für die Außenseite?'),
tips:['Entscheide bei jeder Frage zuerst: Mantelfläche, Oberfläche oder Volumen?'],
sol:weg(step('(1) Mantelfläche',eq(['M','2 · 35 m · 28,1 m = <b>1 967 m²</b>'])),
 step('(2) Volumen',eq(['V',fr('1','3')+' · (35 m)² · 22 m'],['',`<b>${f(1225*22/3)} m³</b>`,'≈'])),
 step('(3) Zeit',eq(['t',`1 967 m² : 80 m²/h ≈ <b>${f(1967/80,1)} Stunden</b>`,'='])))});

const turm=(()=>{
  // Skizze: Wände etwas kürzer, Dach etwas höher gezeichnet, damit die Maße lesbar bleiben
  const V=[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[0,0,8],[4,0,8],[4,4,8],[0,4,8],[2,2,12.5]];
  return Fig.netzBody(V,[[0,3,2,1],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,8],[5,6,8],[6,7,8],[7,4,8]]);
})();
add({topic:'pyramide',level:2,type:'Zusammengesetzter Körper',title:'Turm mit Spitzdach',
q:p('Ein Turm besteht aus einem Quader mit quadratischer Grundfläche (a = 4 m, Höhe 10 m) und einem pyramidenförmigen Dach (Höhe 3 m, '+hs+' ≈ 3,6 m).')
 +ol('Berechne den Rauminhalt des ganzen Turms.','Wände und Dach sollen gestrichen werden. Wie groß ist die Fläche?'),
fig:figs(['Skizze (nicht maßstäblich)',S(turm,[lab([0,0,0],[4,0,0],'4 m','u'),lab([0,0,0],[0,0,8],'10 m','l'),...auxLab([2,2,8],[2,2,12.5],'3 m','l'),...auxLab([4,2,8],[2,2,12.5],'3,6 m','r')],{w:240,h:320})]),
tips:['Zerlege den Körper in Quader und Pyramide.','Welche Flächen sieht man außen? Die Fläche zwischen Quader und Dach zählt nicht, der Boden auch nicht.'],
sol:weg(step('(1) Quader',eq(['V<sub>1</sub>','(4 m)² · 10 m = 160 m³'])),
 step('(1) Dachpyramide',eq(['V<sub>2</sub>',fr('1','3')+' · (4 m)² · 3 m = 16 m³'])),
 step('(1) Gesamt',eq(['V','160 m³ + 16 m³ = <b>176 m³</b>'])),
 step('(2) Wände und Dach',eq(['M<sub>Quader</sub>','4 · 4 m · 10 m = 160 m²'],['M<sub>Dach</sub>','2 · 4 m · 3,6 m = 28,8 m²'],['A','<b>188,8 m²</b>'])))});

add({topic:'pyramide',level:2,type:'Fehler finden',title:'h oder h_s?',
q:p('Quadratische Pyramide: a = 12 cm, h = 8 cm, '+hs+' = 10 cm. Eine Gruppe rechnet:')
 +kasten('V = ⅓ · 144 cm² · 10 cm = 480 cm³<br>M = 4 · ½ · 12 cm · 8 cm = 192 cm²<br>O = M + 2 · G = 192 cm² + 288 cm² = 480 cm²')
 +p('Finde alle Fehler, erkläre sie und rechne richtig.'),
fig:figs(['',pyrFig(12,12,8,{a:'a = 12 cm',h:'h = 8 cm',hs:hsT(10)})]),
tips:['Es sind drei Fehler.','Welche Höhe liegt innen im Körper, welche auf dem Seitendreieck?'],
sol:weg(step('Fehler 1: Beim Volumen wurde '+hs+' statt h benutzt',eq(['V',fr('1','3')+' · 144 cm² · 8 cm = <b>384 cm³</b>'])),
 step('Fehler 2: Bei der Mantelfläche wurde h statt '+hs+' benutzt',eq(['M','4 · ½ · 12 cm · 10 cm = <b>240 cm²</b>'])),
 step('Fehler 3: Eine Pyramide hat nur eine Grundfläche',eq(['O','G + M = 144 cm² + 240 cm² = <b>384 cm²</b>'])))});

add({topic:'pyramide',level:2,type:'Begründen',title:'Prisma gegen Pyramide',
q:p('Ein Prisma und eine Pyramide haben dieselbe Grundfläche G und dieselbe Höhe h. Das Prisma hat das Volumen 150 cm³.')
 +ol('Welches Volumen hat die Pyramide? Begründe.','Wie hoch müsste die Pyramide sein (bei gleicher Grundfläche), damit sie genauso viel fasst wie das Prisma? Begründe mit den Formeln.','Wie oft muss man eine mit Wasser gefüllte Pyramide in das Prisma umschütten, bis es voll ist?'),
tips:['Schreibe beide Volumenformeln untereinander und vergleiche.'],
sol:weg(step('(1)',p('V<sub>Py</sub> = ⅓ · G · h ist genau ein Drittel von V<sub>Pr</sub> = G · h.')+eq(['V<sub>Py</sub>','150 cm³ : 3 = <b>50 cm³</b>'])),
 step('(2)',eq([fr('1','3')+' · G · h<sub>Py</sub>','G · h &nbsp; | : G &nbsp; | · 3'],['h<sub>Py</sub>','3 · h'])+p('Die Pyramide müsste <b>dreimal so hoch</b> sein.')),
 step('(3)',p('<b>Dreimal.</b>')))});

/* =====================================================================
   GEMISCHT
   ===================================================================== */
add({topic:'gemischt',level:1,type:'Vergleichen + Ordnen',title:'Wer fasst am meisten?',
q:p('Schätze zuerst, dann rechne: Ordne die drei Körper nach ihrem Volumen.')
 +ul('A: Quader mit a = 4 cm, b = 4 cm, c = 6 cm','B: Zylinder mit r = 2,5 cm, h = 6 cm','C: quadratische Pyramide mit a = 6 cm, h = 9 cm'),
fig:figs(['A',mini(quader(4,4,6))],['B',mini(zylinder(2.5,6))],['C',mini(pyramide(6,6,9))]),
tips:['Jeder Körper hat seine eigene Volumenformel. Bei der Pyramide: ⅓ nicht vergessen.'],
sol:weg(step('A: Quader',eq(['V','4 · 4 · 6 = 96 cm³'])),step('B: Zylinder',eq(['V',`π · 2,5² · 6 ≈ ${f(PI*6.25*6)} cm³`,'='])),step('C: Pyramide',eq(['V',fr('1','3')+' · 36 · 9 = 108 cm³'])))
 +res(`A (96 cm³) &lt; C (108 cm³) &lt; B (${f(PI*6.25*6)} cm³)`)});

add({topic:'gemischt',level:1,type:'Ergänzen',title:'Formel-Baukasten',
q:p('Ergänze die Formeln auf deinem Blatt.')
 +table(['','Volumen V','Mantel M','Oberfläche O'],['Prisma',`G · ${L}`,`${L} · h`,`${L} · G + M`],['Zylinder',`π · ${L} · h`,`2 · π · ${L} · h`,`2 · π · r² + ${L}`],['quadr. Pyramide',`${L} · G · h`,`2 · a · ${L}`,`${L} + M`]),
tips:['Beim Prisma und Zylinder gibt es zwei Grundflächen, bei der Pyramide eine.'],
sol:table(['','Volumen V','Mantel M','Oberfläche O'],['Prisma',`G · ${x('h')}`,`${x('u')} · h`,`${x('2')} · G + M`],['Zylinder',`π · ${x('r²')} · h`,`2 · π · ${x('r')} · h`,`2 · π · r² + ${x('2 · π · r · h')}`],['quadr. Pyramide',`${x('⅓')} · G · h`,`2 · a · ${x(hs)}`,`${x('G')} + M`])});

add({topic:'gemischt',level:2,type:'Sachaufgabe',title:'Kerzen umgießen',
q:p('Eine zylinderförmige Kerze (d = 6 cm, h = 10 cm) wird eingeschmolzen. Aus dem Wachs soll eine Pyramide mit quadratischer Grundfläche (a = 8 cm) gegossen werden. Wie hoch wird die neue Kerze?')+PITIPP,
tips:['Beim Umschmelzen bleibt etwas gleich. Was?','Setze V<sub>Zylinder</sub> = V<sub>Pyramide</sub> und löse nach h auf.'],
sol:(()=>{ const v=PI*9*10; return weg(step('Volumen der alten Kerze',eq(['V',`π · (3 cm)² · 10 cm ≈ ${f(v)} cm³`,'='])),
 step('Gleiches Volumen für die Pyramide',eq([`${f(v)} cm³`,fr('1','3')+' · 64 cm² · h &nbsp; | · 3 &nbsp; | : 64 cm²'],['h',`<b>${f(3*v/64)} cm</b>`,'≈']))); })()});

add({topic:'gemischt',level:2,type:'Vergleichen + Begründen',title:'Die beste Verpackung',
q:p('Ein Liter (1000 cm³) Saft soll verpackt werden. Zur Wahl stehen:')+ul('A: ein Würfel mit a = 10 cm','B: ein Zylinder mit r = 5 cm')
 +p('Berechne für B die nötige Höhe. Welche Verpackung braucht weniger Material? Um wie viel Prozent?'),
tips:['Bei B zuerst h aus V = π · r² · h berechnen.','Material = Oberflächeninhalt.'],
sol:(()=>{ const h=1000/(PI*25), o=2*PI*25+2*PI*5*h; return weg(step('A: Würfel',eq(['O','6 · (10 cm)² = 600 cm²'])),
 step('B: Höhe',eq(['h',`1000 : (π · 25) ≈ ${f(h)} cm`,'='])),step('B: Oberfläche',eq(['O',`2 · π · 25 + 2 · π · 5 · h ≈ ${f(o)} cm²`,'='])),
 step('Vergleich',eq(['Ersparnis',`600 − ${f(o)} = ${f(600-o)} cm²`],['',`${f(600-o)} : 600 ≈ <b>${f((600-o)/6,1)} %</b>`,'→'])))
 +res('Der Zylinder braucht weniger Material.'); })()});

add({topic:'gemischt',level:2,type:'Symbolisch + Begründen',title:'Gleich hoch, gleich breit',
q:p('Ein Zylinder (Radius r, Höhe h) passt genau in einen Quader mit quadratischer Grundfläche (a = 2r, Höhe h).')
 +ol('Gib beide Volumen als Term an.','Welchen Anteil des Quaders füllt der Zylinder aus? Zeige, dass der Anteil nicht von r und h abhängt.'),
tips:['(2r)² = 4r²','Bilde den Quotienten V<sub>Zylinder</sub> : V<sub>Quader</sub> und kürze.'],
sol:weg(step('(1) Terme',eq(['V<sub>Q</sub>','(2r)² · h = 4r²h'],['V<sub>Z</sub>','πr²h'])),
 step('(2) Anteil',eq([fr('V<sub>Z</sub>','V<sub>Q</sub>'),fr('πr²h','4r²h')+' = '+fr('π','4')],['',`${f(PI/4,3)} ≈ <b>${f(PI*25,1)} %</b>`,'≈'])+p('r² und h kürzen sich weg – der Anteil ist immer gleich.')))});

/* =====================================================================
   SCHRÄGBILD – Einfach
   ===================================================================== */
const REGELN=['Alles, was parallel zur Zeichenebene (vorne) liegt, zeichnest du in wahrer Größe.',
 'Kanten nach hinten zeichnest du schräg unter 45° und verkürzt: 1 cm Tiefe = 1 Kästchendiagonale.',
 'Verdeckte Kanten werden gestrichelt.'];

add({topic:'schraegbild',level:1,type:'Zeichnen',title:'Schrägbild eines Quaders',
q:p('Zeichne das Schrägbild eines Quaders mit <b>a = 4 cm</b> (Breite), <b>b = 2 cm</b> (Tiefe) und <b>c = 3 cm</b> (Höhe).')+GITTER,
tips:[REGELN[0],REGELN[1],'2 cm Tiefe sind also 2 Kästchendiagonalen. '+REGELN[2]],
sol:(()=>{ const s=liegend([[0,0],[4,0],[4,3],[0,3]],2); return stufen(s,['Vorderfläche 4 cm × 3 cm in wahrer Größe','4 Tiefenkanten: je 2 Kästchendiagonalen','Hintere Ecken verbinden, Verdecktes gestrichelt'])
 +p('<b>Kontrolliere:</b>')+ul('Vorderfläche: 8 × 6 Kästchen','jede Tiefenkante: 2 Diagonalen nach rechts oben','3 gestrichelte Kanten, die sich hinten links unten treffen'); })()});

add({topic:'schraegbild',level:1,type:'Zeichnen',title:'Liegendes Dreiecksprisma',
q:p('Ein Dreiecksprisma liegt so, dass die Grundfläche vorne ist: ein <b>rechtwinkliges Dreieck</b> mit 3 cm (unten) und 2 cm (links hoch). Das Prisma ist <b>4 cm</b> lang (nach hinten). Zeichne das Schrägbild.')+GITTER,
tips:['Beginne mit dem Dreieck vorne – in wahrer Größe.','Von jeder Dreiecksecke geht eine Kante nach hinten: 4 Kästchendiagonalen.',REGELN[2]],
sol:(()=>{ const s=liegend([[0,0],[3,0],[0,2]],4); return stufen(s,['Dreieck in wahrer Größe','3 Tiefenkanten, je 4 Diagonalen','Hinteres Dreieck, Verdecktes gestrichelt'])
 +p('<b>Kontrolliere:</b> Das hintere Dreieck ist genauso groß wie das vordere. Gestrichelt sind die Kanten an der hinteren linken unteren Ecke.'); })()});

const wuerfelStart=()=>{ const P=Fig.proj; return Fig.render([poly([[0,0],[3,0],[3,3],[0,3]]),line(P([3,0,0]),P([3,3,0])),
  line([-.5,-.5],[-.5,-.5],'none'),line(P([3,3,3]),P([3,3,3]),'none')],{grid:true}); };
add({topic:'schraegbild',level:1,type:'Ergänzen',title:'Würfel vervollständigen',
q:p('Hier ist ein angefangenes Schrägbild eines Würfels mit a = 3 cm. Übertrage es auf dein Blatt und <b>ergänze</b> es.')+GITTER,
fig:figs(['',wuerfelStart()]),
tips:['Die gezeichnete schräge Kante zeigt dir, wie lang jede Tiefenkante wird.','Parallele Kanten bleiben im Schrägbild parallel und gleich lang.','Genau drei Kanten sind verdeckt.'],
sol:figs(['',G(liegend([[0,0],[3,0],[3,3],[0,3]],3))])+p('Alle 4 Tiefenkanten sind 3 Kästchendiagonalen lang. Die drei Kanten an der Ecke hinten links unten sind gestrichelt.')});

const ohne=(a,b,c,{k=.5,sichtbar=false}={})=>{
  const P=([X,y,z])=>[X+k*y,z+k*y], V=[[0,0,0],[a,0,0],[a,b,0],[0,b,0],[0,0,c],[a,0,c],[a,b,c],[0,b,c]];
  const E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  return Fig.render(E.map(([i,j])=>line(P(V[i]),P(V[j]),!sichtbar&&(i===3||j===3)?'dash':'solid')),{grid:true,px:30});
};
add({topic:'schraegbild',level:1,type:'Zuordnen + Fehler finden',title:'Welches Bild ist richtig?',
q:p('Ein Quader ist 3 cm breit, 2 cm tief und 2 cm hoch. Nur <b>ein</b> Bild ist ein richtiges Schrägbild. Welches? Beschreibe bei den anderen den Fehler.')+GITTER,
fig:figs(['A',ohne(3,2,2,{k:1})],['B',ohne(3,2,2)],['C',ohne(3,2,2,{sichtbar:true})],['D',ohne(1.5,2,2)]),
tips:['Prüfe bei jedem Bild: Vorderfläche, Länge der Tiefenkanten, gestrichelte Linien.','Zähle die Kästchen.'],
sol:res('Richtig ist <b>B</b>.')+ul('<b>A:</b> Die Tiefenkanten sind nicht verkürzt (4 Diagonalen statt 2).','<b>C:</b> Die verdeckten Kanten sind nicht gestrichelt.','<b>D:</b> Die Breite der Vorderfläche ist falsch (1,5 cm statt 3 cm).')});

add({topic:'schraegbild',level:1,type:'Zeichnen',title:'Quadratische Pyramide',
q:p('Zeichne das Schrägbild einer quadratischen Pyramide mit <b>a = 4 cm</b> und <b>h = 4 cm</b>.')+GITTER,
tips:['Zeichne zuerst die Grundfläche als Schrägbild: vorne 4 cm, die Tiefenkanten 4 Kästchendiagonalen.','Die Diagonalen der Grundfläche schneiden sich in der Mitte. Dort setzt du die Höhe senkrecht nach oben an.','Verbinde zuletzt die Spitze mit allen vier Ecken.'],
sol:stufen(pyramide(4,4,4),['Grundfläche als Parallelogramm','Diagonalen und Höhe 4 cm ab der Mitte','Spitze mit den Ecken verbinden'])
 +p('<b>Kontrolliere:</b> Die Höhe ist in wahrer Länge (8 Kästchen) gezeichnet. Verdeckt sind die beiden hinteren-linken Grundkanten und die Seitenkante zur Ecke hinten links.')});

add({topic:'schraegbild',level:1,type:'Zeichnen',title:'Schrägbild eines Zylinders',
q:p('Zeichne das Schrägbild eines stehenden Zylinders mit <b>r = 2 cm</b> und <b>h = 4 cm</b>.')+GITTER,
tips:['Der Kreis erscheint im Schrägbild als Ellipse.','Ellipse: waagerecht der ganze Durchmesser (4 cm), nach vorne/hinten nur der halbe (2 cm, also je 1 cm von der Mitte).','Die hintere Hälfte der unteren Ellipse ist verdeckt.'],
sol:stufen(zylinder(2,4),['Untere Ellipse: 4 cm breit, 2 cm hoch','Mittelpunkt 4 cm nach oben, obere Ellipse','Seitenlinien, Verdecktes gestrichelt'])});

add({topic:'schraegbild',level:1,type:'Ergänzen',title:'Zeichenregeln',
q:p('Ergänze die Regeln für Schrägbilder.')
 +kasten(`(1) Die Vorderfläche wird in ${L} Größe gezeichnet.<br>(2) Kanten, die nach hinten gehen, zeichnet man unter einem Winkel von ${L}°.<br>(3) 1 cm Tiefe entspricht ${L}.<br>(4) Parallele Kanten bleiben ${L}.<br>(5) Verdeckte Kanten werden ${L} gezeichnet.`),
tips:['Schau auf eine deiner Zeichnungen aus dem Heft.'],
sol:res(`(1) wahrer &nbsp; (2) 45 &nbsp; (3) einer Kästchendiagonale &nbsp; (4) parallel &nbsp; (5) gestrichelt`)});

/* =====================================================================
   SCHRÄGBILD – Testniveau
   ===================================================================== */
add({topic:'schraegbild',level:2,type:'Fehler finden',title:'Sofias Schrägbild',
q:p('Sofia sollte das Schrägbild eines Quaders (a = 4 cm, b = 3 cm, c = 2 cm) zeichnen. Finde <b>zwei Fehler</b> und zeichne es richtig.')+GITTER,
fig:figs(['Sofias Bild',ohne(4,3,2,{k:1,sichtbar:true})]),
tips:['Miss in Kästchen nach: Wie weit gehen die schrägen Kanten?','Welche Kanten sieht man eigentlich nicht?'],
sol:ul('<b>Fehler 1:</b> Die Tiefenkanten sind doppelt so lang wie erlaubt (6 statt 3 Kästchendiagonalen).','<b>Fehler 2:</b> Die drei verdeckten Kanten sind nicht gestrichelt.')
 +figs(['Richtig',G(liegend([[0,0],[4,0],[4,2],[0,2]],3))])});

add({topic:'schraegbild',level:2,type:'Zeichnen',title:'Trapezprisma',
q:p('Die Grundfläche eines liegenden Prismas ist vorne: ein <b>gleichschenkliges Trapez</b> mit der unteren Seite 4 cm, der oberen Seite 2 cm und der Höhe 2 cm. Das Prisma ist <b>3 cm</b> lang. Zeichne das Schrägbild.')+GITTER,
tips:['Beim gleichschenkligen Trapez steht die kurze Seite mittig über der langen: links und rechts je 1 cm Versatz.','Von jeder Ecke 3 Kästchendiagonalen nach hinten.'],
sol:stufen(liegend([[0,0],[4,0],[3,2],[1,2]],3),['Trapez in wahrer Größe','4 Tiefenkanten, je 3 Diagonalen','Hinteres Trapez, Verdecktes gestrichelt'])});

add({topic:'schraegbild',level:2,type:'Zeichnen',title:'Stehendes Dreiecksprisma',
q:p('Ein Prisma <b>steht</b> auf seiner Grundfläche. Die Grundfläche ist ein gleichschenkliges Dreieck: Die Grundseite (4 cm) liegt vorne, die dritte Ecke liegt <b>3 cm dahinter</b>, genau über der Mitte der Grundseite. Das Prisma ist <b>3 cm</b> hoch.')+GITTER,
tips:['Die Grundfläche liegt jetzt waagerecht – sie wird also verzerrt gezeichnet!','Von der Mitte der Grundseite gehst du 3 Kästchendiagonalen nach hinten: Dort ist die dritte Ecke.','Danach von allen drei Ecken 3 cm senkrecht nach oben.'],
sol:stufen(prisma([[0,0],[4,0],[2,3]],3),['Grundfläche verzerrt zeichnen','Höhen (3 cm) senkrecht nach oben','Deckfläche, Verdecktes gestrichelt'])});

add({topic:'schraegbild',level:2,type:'Zeichnen + Begründen',title:'Zylinder aus dem Durchmesser',
q:p('Zeichne das Schrägbild eines Zylinders mit <b>d = 5 cm</b> und <b>h = 3 cm</b>. Erkläre in einem Satz, warum Grund- und Deckfläche nicht als Kreise gezeichnet werden.')+GITTER,
tips:['Ellipse: 5 cm breit, 2,5 cm von vorne nach hinten.','Denk an die Verkürzung der Tiefenlinien.'],
sol:figs(['',G(zylinder(2.5,3),[line([-2.5,0],[2.5,0],'thin'),line([0,-1.25],[0,1.25],'thin'),dot([0,0]),dot([0,3])])])
 +p('<b>Begründung:</b> Die Kreise liegen waagerecht. Strecken nach hinten werden im Schrägbild verkürzt, Strecken nach rechts und links nicht – so wird aus dem Kreis eine Ellipse.')});

add({topic:'schraegbild',level:2,type:'Zeichnen',title:'Rechteckpyramide',
q:p('Zeichne das Schrägbild einer Pyramide mit rechteckiger Grundfläche: <b>a = 5 cm</b> (vorne), <b>b = 4 cm</b> (Tiefe) und Höhe <b>h = 3 cm</b>. Zeichne die Höhe farbig ein.')+GITTER,
tips:['Mittelpunkt der Grundfläche = Schnittpunkt der Diagonalen.','Die Höhe wird in wahrer Länge senkrecht gezeichnet.'],
sol:stufen(pyramide(5,4,3),['Grundfläche als Parallelogramm','Diagonalen und Höhe','Spitze verbinden, Verdecktes gestrichelt'])});

add({topic:'schraegbild',level:2,type:'Zweitafelbild → Schrägbild',title:'Vom Zweitafelbild zum Körper',
q:p('Hier siehst du das Zweitafelbild eines Körpers.')+ol('Wie heißt der Körper?','Zeichne sein Schrägbild.','Berechne sein Volumen. Entnimm die Maße der Zeichnung.')+GITTER,
fig:figs(['',Z(liegend([[0,0],[4,0],[2,3]],3))]),
tips:['Welche Form siehst du von vorne, welche von oben?','Im Aufriss liest du Breite und Höhe ab, im Grundriss Breite und Tiefe.'],
sol:weg(step('(1) Körper',p('Von vorne ein Dreieck, von oben Rechtecke: ein <b>liegendes Dreiecksprisma</b> (Grundseite 4 cm, Dreieckshöhe 3 cm, Länge 3 cm).')),
 step('(2) Schrägbild',figs(['',G(liegend([[0,0],[4,0],[2,3]],3))])),
 step('(3) Volumen',eq(['V','G · h'],['',fr('4 cm · 3 cm','2')+' · 3 cm'],['','<b>18 cm³</b>'])))});

/* =====================================================================
   NETZ – Einfach
   ===================================================================== */
const FARBEN=p('<small><span class="chip g"></span> Grundfläche(n) &nbsp; <span class="chip m"></span> Mantelfläche</small>');
const mass=(pt,t,o={})=>text(pt,t,Object.assign({size:13},o));

add({topic:'netz',level:1,type:'Zeichnen',title:'Netz eines Quaders',
q:p('Zeichne ein Netz eines Quaders mit <b>a = 3 cm</b>, <b>b = 2 cm</b> und <b>c = 2 cm</b>. Färbe die Mantelfläche.')+GITTER,
tips:['Ein Quader hat 6 Rechtecke – je zwei sind gleich.','Zeichne die 4 Mantelrechtecke nebeneinander: Breiten 3, 2, 3, 2 cm, Höhe 2 cm. Dann oben und unten je eine Grundfläche.'],
sol:figs(['eine mögliche Lösung',N(Fig.netzPrisma([[0,0],[3,0],[3,2],[0,2]],2))])+FARBEN+p('Auch andere Anordnungen sind richtig, wenn sich das Netz lückenlos und ohne Überlappung zum Quader falten lässt.')});

add({topic:'netz',level:1,type:'Zuordnen',title:'Welches Netz gehört wozu?',
q:p('Ordne zu: <b>1</b> Zylinder &nbsp; <b>2</b> quadratische Pyramide &nbsp; <b>3</b> Dreiecksprisma &nbsp; <b>4</b> Quader'),
fig:figs(['A',Fig.netz(Fig.netzPrisma([[0,0],[3,0],[1.5,2.4]],3),{w:150,h:150})],['B',Fig.netz(Fig.netzPrisma([[0,0],[3,0],[3,2],[0,2]],3),{w:150,h:150})],['C',Fig.netz(Fig.netzPyramide(3,3,3),{w:150,h:150})],['D',Fig.netz(Fig.netzZylinder(1,3),{w:150,h:150})]),
tips:['Achte auf die Form der gelben Grundfläche und darauf, wie viele es davon gibt.'],
sol:res('A – 3 &nbsp; B – 4 &nbsp; C – 2 &nbsp; D – 1')+ul('<b>A:</b> zwei Dreiecke und drei Rechtecke','<b>B:</b> sechs Rechtecke','<b>C:</b> ein Quadrat und vier Dreiecke','<b>D:</b> zwei Kreise und ein Rechteck')+FARBEN});

add({topic:'netz',level:1,type:'Zeichnen',title:'Netz eines Dreiecksprismas',
q:p('Die Grundfläche eines Prismas ist ein rechtwinkliges Dreieck mit den Seiten <b>3 cm, 4 cm und 5 cm</b>. Das Prisma ist <b>2 cm</b> hoch. Zeichne ein Netz.')+GITTER,
tips:['Drei Rechtecke nebeneinander – alle 2 cm hoch, die Breiten sind die Dreiecksseiten.','Die Dreiecke setzt du oben und unten an dasselbe Rechteck. Beim 3-cm-Rechteck stehen die anderen Seiten (4 cm senkrecht) im rechten Winkel.'],
sol:figs(['eine mögliche Lösung',N(Fig.netzPrisma([[0,0],[3,0],[3,4]],2))])+FARBEN
 +p('<b>Kontrolliere:</b> Mantelrechtecke 3 cm, 4 cm, 5 cm breit (zusammen u = 12 cm). Die beiden Dreiecke sind spiegelbildlich angesetzt: Gleich lange Kanten treffen beim Falten aufeinander.')});

add({topic:'netz',level:1,type:'Ergänzen + Zeichnen',title:'Netz eines Zylinders',
q:p('Zeichne das Netz eines Zylinders mit <b>r = 1 cm</b> und <b>h = 3 cm</b>.')+p(`Berechne zuerst: Das Mantelrechteck ist ${L} cm hoch und ${L} cm breit.`)+GITTER,
tips:['Das Rechteck muss genau einmal um den Kreis herum passen.','Breite = Umfang u = 2 · π · r'],
sol:weg(step('Maße',eq(['Höhe','3 cm'],['Breite',`2 · π · 1 cm ≈ <b>${f(2*PI)} cm</b>`,'=']))+'')+figs(['',N(Fig.netzZylinder(1,3).concat(mass([PI,1.5],'≈ 6,3 cm × 3 cm')))])+FARBEN
 +p('Die Kreise berühren das Rechteck oben und unten in je einem Punkt.')});

add({topic:'netz',level:1,type:'Zeichnen',title:'Netz einer Pyramide',
q:p('Zeichne das Netz einer quadratischen Pyramide mit <b>a = 3 cm</b> und Seitenhöhe <b>'+hs+' = 3 cm</b>.')+GITTER,
tips:['Zeichne zuerst das Quadrat in die Mitte.','Auf der Mitte jeder Quadratseite trägst du '+hs+' senkrecht nach außen ab. Dort liegt die Spitze des Dreiecks.'],
sol:figs(['',N(Fig.netzPyramide(3,3,3).concat(line([1.5,0],[1.5,-3],'aux'),mass([1.5,-1.5],'3 cm',{dx:6,anchor:'start',color:'#a52a1a'})))])+FARBEN});

const T345=[[0,0],[3,0],[3,4]];
const netzFalsch=Fig.netzPrisma(T345,2,{oben:[0,2],unten:[]});
add({topic:'netz',level:1,type:'Fehler finden',title:'Lässt sich das falten?',
q:p('Welche Netze lassen sich zu einem Körper falten, welche nicht? Begründe.'),
fig:figs(['A',Fig.netz(Fig.netzPrisma(T345,2),{w:190,h:180})],['B',Fig.netz(netzFalsch,{w:190,h:180})],['C',Fig.netz(Fig.netzPyramide(3,3,2.5,2.5,[0,1,2]),{w:160,h:160})],['D',Fig.netz(Fig.netzPrisma(T345,2,{oben:0,unten:1}),{w:190,h:180})]),
tips:['Falte in Gedanken: Wo landen die gelben Flächen?','Beim Prisma braucht man eine Grundfläche „unten“ und eine „oben“ am Mantel.'],
sol:ul('<b>A: ja.</b> Je ein Dreieck auf beiden Seiten des Mantels.','<b>B: nein.</b> Beide Dreiecke hängen an derselben Seite. Beim Falten liegen sie übereinander, die andere Seite bleibt offen.','<b>C: nein.</b> Es fehlt ein Seitendreieck – ein Quadrat braucht 4 Dreiecke.','<b>D: ja.</b> Die Dreiecke dürfen an verschiedenen Rechtecken hängen, solange sie auf gegenüberliegenden Seiten sind und die Kantenlängen passen.')});

/* =====================================================================
   NETZ – Testniveau
   ===================================================================== */
add({topic:'netz',level:2,type:'Fehler finden',title:'Der Mantel passt nicht',
q:p('Paul hat das Netz eines Zylinders mit r = 1,5 cm und h = 3 cm gezeichnet. Warum kann man daraus keinen Zylinder falten? Berechne das richtige Maß.'),
fig:figs(['Pauls Netz',N(Fig.netzZylinder(1.5,3,3).concat(mass([1.5,1.5],'3 cm × 3 cm')))]),
tips:['Vergleiche die Rechtecksbreite mit dem Kreis.','Welche Länge muss einmal um den Kreis passen?'],
sol:weg(step('Fehler',p('Paul hat als Breite den <b>Durchmesser</b> (3 cm) genommen. Der Mantel reicht so nur zu etwa einem Drittel um den Kreis.')),
 step('Richtige Breite',eq(['u','2 · π · 1,5 cm'],['',`<b>${f(3*PI)} cm</b>`,'≈'])))+figs(['Richtig',N(Fig.netzZylinder(1.5,3))])});

add({topic:'netz',level:2,type:'Zeichnen',title:'Netz eines Trapezprismas',
q:p('Grundfläche: rechtwinkliges Trapez mit den parallelen Seiten <b>4 cm</b> und <b>2 cm</b>, der Höhe <b>1,5 cm</b> und der schrägen Seite <b>2,5 cm</b>. Prismenhöhe <b>2 cm</b>.')
 +ol('Zeichne ein Netz.','Berechne mithilfe des Netzes den Oberflächeninhalt.')+GITTER,
tips:['Vier Mantelrechtecke: Breiten 4 cm, 2,5 cm, 2 cm, 1,5 cm.','Setze die Trapeze am 4-cm-Rechteck an.','O = 2 · G + u · h'],
sol:figs(['eine mögliche Lösung',N(Fig.netzPrisma([[0,0],[4,0],[2,1.5],[0,1.5]],2))])+FARBEN
 +weg(step('Grundfläche',eq(['G',fr('4 + 2','2')+' · 1,5 = 4,5 cm²'])),step('Mantel',eq(['M','(4 + 2,5 + 2 + 1,5) · 2 = 20 cm²'])),step('Oberfläche',eq(['O','2 · 4,5 + 20 = <b>29 cm²</b>'])))});

add({topic:'netz',level:2,type:'Ergänzen + Begründen',title:'Eine Fläche fehlt',
q:p('Bei diesem Netz eines Dreiecksprismas fehlt eine Fläche.')+ol('Übertrage das Netz und ergänze die Fläche.','Gibt es mehrere mögliche Stellen? Begründe.')+GITTER,
fig:figs(['',N(Fig.netzPrisma(T345,2,{oben:0,unten:[]}))]),
tips:['Welche Fläche gibt es erst einmal statt zweimal?','Sie muss auf der anderen Seite des Mantels hängen. An welchem Rechteck ist egal – aber die Kanten müssen passen.'],
sol:figs(['Drei Möglichkeiten – im Netz kommt nur eine davon vor',N(Fig.netzPrisma(T345,2,{oben:0,unten:[0,1,2]}).concat(
   [['①',1,-1.4],['②',4.3,-1],['③',9.7,-.9]].map(([t,px,py])=>text([px,py],t,{dy:6,size:20,bold:true}))))])
 +p('<b>Es gibt drei Stellen</b> (① am 3-cm-, ② am 4-cm-, ③ am 5-cm-Rechteck): Das zweite Dreieck kann an der unteren Kante jedes der drei Rechtecke angesetzt werden. Es muss dabei so gedreht und gespiegelt sein, dass die Seite, die am Rechteck liegt, genauso lang ist wie das Rechteck breit ist.')});

add({topic:'netz',level:2,type:'Zeichnen',title:'Netz einer Rechteckpyramide',
q:p('Zeichne das Netz einer Pyramide mit a = 3 cm und b = 2 cm. Die Seitenhöhen sind <b>h<sub>a</sub> = 2,2 cm</b> (auf den 3-cm-Seiten) und <b>h<sub>b</sub> = 2,5 cm</b> (auf den 2-cm-Seiten). Berechne danach den Oberflächeninhalt.')+GITTER,
tips:['Gegenüberliegende Dreiecke sind gleich.','Die Seitenhöhe trägst du in der Mitte der Rechtecksseite senkrecht nach außen ab.'],
sol:figs(['',N(Fig.netzPyramide(3,2,2.2,2.5).concat(line([1.5,0],[1.5,-2.2],'aux'),line([3,1],[5.5,1],'aux'),mass([1.5,-1.1],'2,2',{dx:5,anchor:'start',color:'#a52a1a'}),mass([4.25,1],'2,5',{dy:-5,color:'#a52a1a'})))])+FARBEN
 +weg(step('Oberfläche',eq(['G','3 · 2 = 6 cm²'],['M','3 · 2,2 + 2 · 2,5 = 11,6 cm²'],['O','6 + 11,6 = <b>17,6 cm²</b>'])))});

add({topic:'netz',level:2,type:'Netz → Rechnen',title:'Was entsteht hier?',
q:p('Aus diesem Netz wird ein Körper gefaltet. Die Maße kannst du am Raster ablesen.')+ol('Wie heißt der Körper?','Berechne Volumen und Oberflächeninhalt.')+GITTER,
fig:figs(['',N(Fig.netzPrisma([[0,0],[4,0],[2,1.5]],3))]),
tips:['Die Rechtecke bilden den Mantel. Welche Form haben die anderen Flächen?','Die schrägen Seiten des Dreiecks erkennst du an der Breite der Rechtecke (2,5 cm).'],
sol:weg(step('(1) Körper',p('Ein <b>Dreiecksprisma</b>: Dreieck mit Grundseite 4 cm, Höhe 1,5 cm und zwei Seiten von 2,5 cm; Prismenhöhe 3 cm.')),
 step('(2) Grundfläche und Volumen',eq(['G',fr('4 · 1,5','2')+' = 3 cm²'],['V','3 cm² · 3 cm = <b>9 cm³</b>'])),
 step('(2) Oberfläche',eq(['M','(4 + 2,5 + 2,5) · 3 = 27 cm²'],['O','2 · 3 + 27 = <b>33 cm²</b>'])))});

add({topic:'netz',level:2,type:'Begründen',title:'Passt das Dreieck?',
q:p('Anna möchte das Netz einer quadratischen Pyramide mit <b>a = 6 cm</b> zeichnen und wählt als Seitenhöhe <b>'+hs+' = 2,5 cm</b>.')+p('Kann daraus eine Pyramide entstehen? Begründe. Was passiert bei genau '+hs+' = 3 cm?'),
fig:figs(['Annas Netz',Fig.netz(Fig.netzPyramide(6,6,2.5),{w:220,h:220})]),
tips:['Falte in Gedanken alle Dreiecke nach oben. Wie weit ist es von der Mitte einer Quadratseite bis zur Mitte des Quadrats?'],
sol:weg(step('Überlegung',p('Von der Mitte einer Seite bis zur Mitte der Grundfläche sind es '+fr('a','2')+' = 3 cm.')),
 step(hs+' = 2,5 cm',p('Die Dreiecke sind zu kurz: Ihre Spitzen erreichen sich nicht. <b>Keine Pyramide.</b>')),
 step(hs+' = 3 cm',p('Die Spitzen treffen sich genau in der Mitte der Grundfläche. Der „Körper“ ist flach (h = 0).')))
 +res('Es muss '+hs+' &gt; '+fr('a','2')+' gelten.')});

/* =====================================================================
   ZWEITAFELPROJEKTION – Einfach
   ===================================================================== */
add({topic:'zweitafel',level:1,type:'Ergänzen',title:'Begriffe zur Zweitafelprojektion',
q:p('Ergänze den Lückentext.')+kasten('Wortspeicher: oben · vorne · gestrichelt · Grundriss · Aufriss · senkrecht')
 +p(`Der <b>(1)</b>${L} zeigt den Körper von <b>(2)</b>${L} gesehen und liegt unter der Achse x₁₂. Der <b>(3)</b>${L} zeigt den Körper von <b>(4)</b>${L} gesehen und liegt über der Achse. Zusammengehörige Punkte liegen auf Ordnungslinien, die <b>(5)</b>${L} zur Achse verlaufen. Verdeckte Kanten werden <b>(6)</b>${L} gezeichnet.`),
fig:figs(['',Z(quader(3,2,2.5),Fig.ordnung(quader(3,2,2.5)))]),
tips:['„Grund“ erinnert an den Boden: Auf welche Ebene schaut man von oben?'],
sol:res('(1) Grundriss &nbsp; (2) oben &nbsp; (3) Aufriss &nbsp; (4) vorne &nbsp; (5) senkrecht &nbsp; (6) gestrichelt')});

add({topic:'zweitafel',level:1,type:'Zeichnen',title:'Quader in zwei Ansichten',
q:p('Zeichne die Zweitafelprojektion eines Quaders mit <b>a = 3 cm</b> (Breite), <b>b = 2 cm</b> (Tiefe) und <b>c = 4 cm</b> (Höhe). Der Quader steht 0,5 cm vor der Aufrissebene.')+GITTER,
tips:['Zeichne zuerst die Achse x₁₂ waagerecht.','Grundriss (von oben): Rechteck 3 cm × 2 cm, 0,5 cm unter der Achse.','Aufriss (von vorne): Rechteck 3 cm × 4 cm, direkt auf der Achse – genau über dem Grundriss.'],
sol:zweiStufen(quader(3,2,4))});

add({topic:'zweitafel',level:1,type:'Zuordnen',title:'Welcher Körper ist das?',
q:p('Ordne jedem Zweitafelbild den Körper zu: <b>1</b> Zylinder &nbsp; <b>2</b> quadratische Pyramide &nbsp; <b>3</b> liegendes Dreiecksprisma &nbsp; <b>4</b> stehendes Dreiecksprisma'),
fig:figs(...[['A',prisma([[0,0],[3,0],[1.5,2.5]],3)],['B',zylinder(1.5,3)],['C',liegend([[0,0],[3,0],[1.5,2.5]],2.5)],['D',pyramide(3,3,3)]].map(([n,s])=>[n,Fig.zwei(s,[],{w:200,h:230})])),
tips:['Der Grundriss verrät die Form von oben, der Aufriss die Form von vorne.','Ein Dreieck im Aufriss kann zu einer Pyramide oder zu einem liegenden Prisma gehören – schau in den Grundriss.'],
sol:res('A – 4 &nbsp; B – 1 &nbsp; C – 3 &nbsp; D – 2')+ul('<b>A:</b> von oben ein Dreieck, von vorne Rechtecke → stehendes Prisma','<b>B:</b> von oben ein Kreis, von vorne ein Rechteck → Zylinder','<b>C:</b> von vorne ein Dreieck, von oben Rechtecke → liegendes Prisma','<b>D:</b> von oben ein Quadrat mit Diagonalen, von vorne ein Dreieck → Pyramide')});

add({topic:'zweitafel',level:1,type:'Zeichnen',title:'Zylinder in zwei Ansichten',
q:p('Zeichne die Zweitafelprojektion eines stehenden Zylinders mit <b>d = 3 cm</b> und <b>h = 4 cm</b> (0,5 cm vor der Aufrissebene).')+GITTER,
tips:['Von oben sieht man einen Kreis mit r = 1,5 cm.','Von vorne sieht man ein Rechteck: Breite = d, Höhe = h.','Zeichne die Mittellinien strichpunktiert ein.'],
sol:zweiStufen(zylinder(1.5,4))});

add({topic:'zweitafel',level:1,type:'Zeichnen',title:'Pyramide in zwei Ansichten',
q:p('Zeichne die Zweitafelprojektion einer quadratischen Pyramide mit <b>a = 4 cm</b> und <b>h = 3 cm</b>. Eine Grundkante liegt parallel zur Achse.')+GITTER,
tips:['Grundriss: Quadrat – und die Seitenkanten sieht man von oben als Diagonalen.','Aufriss: Dreieck mit Grundseite 4 cm. Die Spitze liegt 3 cm hoch, genau über der Mitte.'],
sol:zweiStufen(pyramide(4,4,3))});

add({topic:'zweitafel',level:1,type:'Wahr oder falsch',title:'Richtig gesehen?',
q:p('Wahr oder falsch? Betrachte stehende Körper.')+ol('Der Grundriss eines Zylinders ist ein Kreis.','Der Aufriss eines Zylinders ist ein Kreis.','Im Grundriss einer quadratischen Pyramide sieht man die Körperhöhe in wahrer Länge.','Im Aufriss kann man die Höhe eines stehenden Prismas ablesen.'),
tips:['Stell dir vor, du schaust mit einem Auge genau von oben bzw. genau von vorne.'],
sol:ol(x('wahr'),x('falsch')+' – von vorne sieht man ein Rechteck.',x('falsch')+' – von oben erscheint die Höhe nur als Punkt. Man liest sie im <b>Aufriss</b> ab.',x('wahr'))});

/* =====================================================================
   ZWEITAFELPROJEKTION – Testniveau
   ===================================================================== */
add({topic:'zweitafel',level:2,type:'Zeichnen',title:'Verdeckte Kante',
q:p('Ein stehendes Prisma (h = 3 cm) hat als Grundfläche ein Dreieck. Von oben gesehen: Die vordere Seite ist 4 cm lang und parallel zur Achse. Die dritte Ecke liegt <b>2,5 cm dahinter</b>, 1,5 cm vom linken Ende entfernt. Zeichne die Zweitafelprojektion.')+GITTER,
tips:['Beginne mit dem Grundriss. Die dritte Ecke liegt näher an der Achse (weil sie weiter hinten ist).','Zieh Ordnungslinien nach oben. Welche senkrechte Kante sieht man von vorne nicht?'],
sol:zweiStufen(prisma([[0,0],[4,0],[1.5,2.5]],3))+p('Die hintere senkrechte Kante ist im Aufriss <b>gestrichelt</b>.')});

add({topic:'zweitafel',level:2,type:'Zeichnen',title:'Gedrehte Pyramide',
q:p('Eine quadratische Pyramide (h = 3 cm) ist so gedreht, dass eine <b>Diagonale</b> der Grundfläche parallel zur Achse liegt. Die Diagonalen sind 4 cm lang. Zeichne die Zweitafelprojektion.')+GITTER,
tips:['Grundriss: Das Quadrat steht „auf der Spitze“.','Zeichne zuerst die beiden Diagonalen (4 cm, senkrecht zueinander) und verbinde die Endpunkte.','Im Aufriss siehst du auch die vordere Seitenkante.'],
sol:zweiStufen(pyrFrei([[2,0],[4,2],[2,4],[0,2]],[2,2,3]))+p('Die vordere Seitenkante ist im Aufriss als senkrechte Linie sichtbar. Die hintere liegt genau dahinter und wird deshalb nicht extra gestrichelt.')});

const pyrFalsch=()=>Fig.render([poly([[.5,0],[4.5,0],[2.5,3]]), poly([[0,-.5],[4,-.5],[4,-4.5],[0,-4.5]]), ...Fig.achse(0,4.5)],{grid:true});
add({topic:'zweitafel',level:2,type:'Fehler finden',title:'Elifs Pyramide',
q:p('Elif hat eine quadratische Pyramide (a = 4 cm, h = 3 cm) in Zweitafelprojektion gezeichnet. Finde <b>zwei Fehler</b> und zeichne richtig.')+GITTER,
fig:figs(['Elifs Zeichnung',pyrFalsch()]),
tips:['Liegen zusammengehörige Punkte senkrecht übereinander?','Was sieht man von oben außer dem Umriss?'],
sol:ul('<b>Fehler 1:</b> Aufriss und Grundriss sind gegeneinander verschoben. Die Ecken müssen auf denselben Ordnungslinien liegen.','<b>Fehler 2:</b> Im Grundriss fehlen die Seitenkanten (die beiden Diagonalen).')+figs(['Richtig',Z(pyramide(4,4,3),Fig.ordnung(pyramide(4,4,3)))])});

add({topic:'zweitafel',level:2,type:'Zeichnen + Rechnen',title:'Liegendes Trapezprisma',
q:p('Ein liegendes Prisma hat vorne ein gleichschenkliges Trapez (unten 5 cm, oben 3 cm, Höhe 2 cm) und ist 3 cm lang.')+ol('Zeichne die Zweitafelprojektion.','Berechne das Volumen.')+GITTER,
tips:['Der Aufriss ist genau das Trapez.','Von oben sieht man ein Rechteck 5 cm × 3 cm – und die Kanten der oberen Fläche darin.'],
sol:zweiStufen(liegend([[0,0],[5,0],[4,2],[1,2]],3))+weg(step('Volumen',eq(['V',fr('5 + 3','2')+' · 2 · 3'],['','<b>24 cm³</b>'])))});

add({topic:'zweitafel',level:2,type:'Begründen',title:'Reicht eine Ansicht?',
q:p('Der Aufriss eines Körpers ist ein Rechteck (3 cm breit, 4 cm hoch).')+ol('Nenne mindestens drei verschiedene Körper, die diesen Aufriss haben können, und skizziere ihre Grundrisse.','Begründe, warum man mindestens zwei Ansichten braucht.'),
tips:['Denk an runde und eckige Grundflächen.'],
sol:figs(...[['Quader',quader(3,2,4)],['Zylinder',zylinder(1.5,4)],['Dreiecksprisma',prisma([[0,2],[1.5,0],[3,2]],4)]].map(([n,s])=>[n,Fig.zwei(s,[],{w:180,h:240})]))
 +p('<b>Begründung:</b> Im Aufriss sieht man nur Breite und Höhe. Die Tiefe und die Form von oben bleiben unbekannt – erst der Grundriss legt sie fest.')
 +p('Beim Dreiecksprisma mit einer Ecke vorne sieht man im Aufriss zusätzlich diese Kante als Linie in der Mitte.')});

add({topic:'zweitafel',level:2,type:'Zweitafelbild → Rechnen',title:'Lesen und berechnen',
q:p('Entnimm die Maße der Zeichnung.')+ol('Welcher Körper ist dargestellt?','Berechne Volumen und Mantelfläche.')+GITTER,
fig:figs(['',Z(zylinder(2,3))]),
tips:['Zähle die Kästchen: Wie groß ist der Durchmesser, wie hoch der Körper?'],
sol:weg(step('(1) Körper',p('Ein <b>Zylinder</b> mit d = 4 cm (r = 2 cm) und h = 3 cm.')),step('(2) Volumen',eq(['V',`π · 2² · 3 ≈ <b>${f(12*PI)} cm³</b>`,'='])),step('(2) Mantel',eq(['M',`2 · π · 2 · 3 ≈ <b>${f(12*PI)} cm²</b>`,'='])))});

return A;
})();
