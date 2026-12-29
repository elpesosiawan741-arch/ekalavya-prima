// Draws the illustrations in assets/scenes, in the same style as the home page journey.
// Run "node tools/scenes.js" after a change. In every scene the floor is y=0 and a standing person is about 290 tall.
const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'../assets/scenes');
const INK='#17131F',INDIGO='#2A166F',RED='#DA2725',SUN='#ffd264',LILAC='#c9bff4',MINT='#9edbd3',TEAL='#7fc4c0',CORAL='#f29a86',NIGHT='#2b2740';
const skin={a:'#e0a87c',b:'#c98a5e',c:'#8d5a3a',d:'#a96b45'};
const reach=([x,y],deg,l)=>[x+Math.sin(deg*Math.PI/180)*l,y+Math.cos(deg*Math.PI/180)*l].map(v=>+v.toFixed(1));
const shade=(hex,f=.88)=>'#'+hex.replace(/^#(.)(.)(.)$/,'#$1$1$2$2$3$3').match(/[\da-f]{2}/gi).map(h=>Math.round(parseInt(h,16)*f).toString(16).padStart(2,'0')).join('');
const line=(pts,c,w)=>`<path d="M${pts.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const box=(x,y,w,h,c,r=0,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${r?` rx="${r}"`:''} ${more}/>`;
const at=(x,y,s,t='')=>`<g transform="translate(${x} ${y})${t}">${s}</g>`;
const tick=(x,y,c,w=7)=>`<path d="M${x-13} ${y}l9 10 17-20" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const hair={
  short:c=>`<path d="M30-56C22-78-22-76-24-42l3 12 9 1 2-17Q8-46 30-56z" fill="${c}"/>`,
  bun:c=>`<circle cx="-24" cy="-64" r="14" fill="${c}"/><path d="M26-60C10-78-22-74-25-44-26-34-20-26-14-26-12-46 2-56 26-60z" fill="${c}"/>`,
  bob:c=>`<path d="M28-58C14-80-30-76-30-42q0 24 4 34l18 2q-4-26 0-40Q10-46 28-58z" fill="${c}"/>`,
  hijab:c=>`<path d="M22-66C-4-82-32-62-30-36-28-10-34 2-30 14 0 30 26 18 28 8 14 0 2-12 4-34 5-52 14-62 22-66z" fill="${c}"/>`
};
const hats={
  helmet:`<g transform="translate(0 -8)"><path d="M-27-50q0-34 31-34t31 32h8v8h-72z" fill="${SUN}"/><path d="M-2-84h12v32H-2z" fill="#f0ad35"/></g>`,
  chef:`<path d="M-24-58v-22q-22-10-10-28 10-14 24-8 12-14 28-2 18-4 20 14 0 16-10 20v24z" fill="#fff"/><path d="M-24-66h52v10h-52z" fill="#e6e2ee"/>`,
  cap:`<path d="M-25-50q0-28 29-28 26 0 27 24h18v7h-74z" fill="${RED}"/>`
};
// near and far are [upper arm, forearm] angles: 0 hangs down, 90 points forward, 180 points up.
function person({x=0,y=0,flip,s=1,sit,top,arm,leg=NIGHT,tone='b',style='short',hairColor='#221a22',near=[14,30],far=[-8,4],item,farItem,hat,over='',cls=''}){
  const k=skin[tone],up=sit?50:0,sleeve=arm||shade(top);
  const reachArm=(start,[a,b])=>{const e=reach(start,a,46);return [start,e,reach(e,b,42)]};
  const f=reachArm([2,-207+up],far),n=reachArm([-9,-204+up],near);
  const shoe=(sx,sy)=>`<path transform="translate(${sx} ${sy})" d="M-13 12v-15q8-8 16-2l18 8q7 3 7 9z" fill="${INK}"/>`;
  const legs=sit?line([[0,-85],[62,-80],[66,-18]],leg,25)+shoe(66,-12)+line([[0,-85],[61,-74],[57,-12]],leg,25)+shoe(57,-12)
    :line([[0,-135],[-8,-74],[-15,-12]],leg,25)+shoe(-15,-12)+line([[0,-135],[8,-74],[15,-12]],leg,25)+shoe(15,-12);
  const head=(style==='hijab'?'':`<path d="M-7-22h16v28q-8 6-16 0z" fill="${k}"/>`)+`<circle cx="4" cy="-42" r="27" fill="${k}"/><circle cx="31" cy="-39" r="5" fill="${k}"/>${hair[style](hairColor)}<circle cx="17" cy="-44" r="3" fill="${INK}"/><path d="M11-29q7 6 13 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${hat?hats[hat]:''}`;
  return at(x,y,`<g class="${cls}">`+line(f,shade(sleeve,.94),19)+(farItem?at(...f[2],farItem):'')+`<circle cx="${f[2][0]}" cy="${f[2][1]}" r="10" fill="${k}"/>`+legs
    +at(0,up,`<path d="M-25-209q25-16 50 0l3 78h-56z" fill="${top}"/>${over}`)+at(0,up-213,head)
    +line(n,sleeve,20)+(item?at(...n[2],item):'')+`<circle cx="${n[2][0]}" cy="${n[2][1]}" r="10.5" fill="${k}"/></g>`,` scale(${flip?-s:s} ${s})`);
}
const lanyard=`<path d="M-14-215L4-171 18-215" fill="none" stroke="${RED}" stroke-width="5"/><rect x="-8" y="-172" width="26" height="30" rx="4" fill="#fff"/><path d="M-2-162h14M-2-152h9" stroke="${INDIGO}" stroke-width="4"/>`;
const vest=`<path d="M-25-209q12-8 18-8l5 86h-26zM25-209q-6-5-12-7l-2 85h17z" fill="#ff8a3c"/><path d="M-27-164h25v9h-25zM11-164h16v9h-16z" fill="#fff4b8"/>`;
const tie=`<path d="M-6-217L8-161 20-213z" fill="#fff"/><path d="M4-207h8l3 34-6 10-7-10z" fill="${RED}"/>`;
const apron=`<path d="M-14-196h32l8 98h-50z" fill="#fff"/>`;
const clip=`<g transform="rotate(-12)">${box(-8,-52,52,66,'#8a5a38',5)}${box(-2,-44,40,52,'#fff')}<path d="M4-32h28M4-20h28M4-8h18" stroke="#9fb0c8" stroke-width="4"/></g>`;
const plant=(x,c=RED,s=1)=>at(x,0,`<path d="M0-50C-6-100-50-110-54-150-14-146 0-110 0-80 4-120 20-160 56-170 58-120 24-90 6-50z" fill="#4f8a6b"/><path d="M-30-56h60l-8 56h-44z" fill="${c}"/>`,` scale(${s})`);
const chair=(x,c,flip)=>at(x,0,`<path d="M-46-190q0-10 10-10h4q10 0 10 10v140h-24z"/><rect x="-46" y="-62" width="88" height="14" rx="6"/><path d="M-42-50h9v50h-9zM28-50h9v50h-9z"/>`,`${flip?' scale(-1 1)':''}`).replace('<g ',`<g fill="${c}" `);
const stool=(x,c)=>`<path d="M${x-28}-52h56v10h-56zM${x-20}-42h8v42h-8zM${x+12}-42h8v42h-8z" fill="${c}"/>`;
const table=(x,w,h,c)=>`<path d="M${x+16}-${h}h16V0h-16zM${x+w-32}-${h}h16V0h-16z" fill="${shade(c,.72)}"/>`+box(x,-h-10,w,20,c,6);
const laptop=(x,y)=>at(x,y,`<path d="M-44 0l-12-62h84l12 62z" fill="#35314a"/><path d="M-60 0h110v8H-60z" fill="${INK}"/>`);
const face=(tone,style,hc='#221a22')=>`<circle cx="4" cy="-42" r="27" fill="${skin[tone]}"/><circle cx="31" cy="-39" r="5" fill="${skin[tone]}"/>${hair[style](hc)}<circle cx="17" cy="-44" r="3" fill="${INK}"/><path d="M11-29q7 6 13 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
const bubble=(x,y,c,dots,flip)=>at(x,y,`<path d="M-44-30h88q10 0 10 10v34q0 10-10 10h-46l-24 24v-24h-18q-10 0-10-10v-34q0-10 10-10z" fill="${c}"/>`,flip?' scale(-1 1)':'')+at(x,y,`<path d="M-24-3h.1M0-3h.1M24-3h.1" stroke="${dots}" stroke-width="13" stroke-linecap="round"/>`);
const caseItem=(c=RED)=>`<path d="M-2-6v44" stroke="${INK}" stroke-width="5"/>${box(-38,38,72,86,c,8)}<path d="M-20 50v62M0 50v62M18 50v62" stroke="${shade(c,.8)}" stroke-width="5"/><circle cx="-24" cy="128" r="7" fill="${INK}"/><circle cx="20" cy="128" r="7" fill="${INK}"/>`;

// Every scene moves a little, unless the visitor asked for less motion.
const css=`<style>@media (prefers-reduced-motion:no-preference){.nod{animation:nod 5s ease-in-out infinite}.pop{animation:pop 6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.late{animation-delay:-3s}.drift{animation:drift 14s ease-in-out infinite alternate}@keyframes nod{50%{transform:translateY(-3px)}}@keyframes pop{0%,8%,92%,to{transform:none}50%{transform:translateY(-8px)}}@keyframes drift{to{transform:translateX(50px)}}}</style>`;
const scenes={};
const scene=(name,[x,y,w,h],body)=>{scenes[name]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}">${/class="(nod|pop|drift)/.test(body)?css:''}${body}</svg>\n`};
const ROOM=[-500,-520,1000,520];

// 1. Consulting: a team rebuilds its organization chart.
{
  const node=(x,y,c,on=INDIGO)=>box(x-66,y-30,132,60,c,6)+`<circle cx="${x-38}" cy="${y}" r="15" fill="${on}"/><path d="M${x-12} ${y-7}h56M${x-12} ${y+9}h36" stroke="${on}" stroke-width="7" stroke-linecap="round"/>`;
  scene('consulting',ROOM,
    line([[-90,-450],[-90,-388],[-270,-388],[-270,-350]],'#fff',7)+line([[-90,-388],[90,-388],[90,-350]],'#fff',7)+line([[-90,-388],[-90,-350]],'#fff',7)
    +node(-90,-470,INDIGO,'#fff')+node(-270,-326,'#fff')+node(-90,-326,'#fff')
    +`<rect x="24" y="-356" width="132" height="60" rx="6" fill="none" stroke="${INDIGO}" stroke-width="5" stroke-dasharray="11 9"/>`
    +plant(-440)+table(-370,250,118,'#5d7fae')+laptop(-262,-128)+box(-196,-160,30,32,RED,3)
    +person({x:-340,cls:'nod',top:TEAL,tone:'c',near:[52,96],far:[60,82]})
    +person({x:-20,cls:'nod late',top:RED,arm:'#c42321',style:'hijab',hairColor:INDIGO,tone:'a',near:[118,150],far:[100,136],item:`<g transform="translate(44 -34) rotate(-7)">${node(0,0,SUN,INDIGO)}</g>`})
    +person({x:250,flip:1,top:'#fff',arm:'#e7e4ee',tone:'b',near:[42,118],far:[-6,6],over:tie,item:clip})
    +`<path d="M330-300h150v14H330zM330-150h150v14H330z" fill="#5d7fae"/>`+[['#fff',0],[INDIGO,30],[RED,60],[SUN,90]].map(([c,d])=>box(346+d,-390+(d%60?8:0),24,90-(d%60?8:0),c,3)).join('')+box(350,-216,54,66,MINT,3)+box(412,-198,46,48,'#fff',3));
}
// 2. Training: a small class with an exercise on the board.
scene('training',ROOM,
  `<path d="M150-200L120 0M366-200L396 0" stroke="#6d58c4" stroke-width="10"/>`+box(100,-490,316,300,'#fff',10)+box(90,-498,336,18,RED)
  +`<path d="M150-300l52-52 44 28 92-96" fill="none" stroke="${INDIGO}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M296-424h46v46" fill="none" stroke="${INDIGO}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M140-254h236M140-228h150" stroke="#dcd8ea" stroke-width="11" stroke-linecap="round"/>`
  +stool(-420,'#8f7fdb')+person({x:-420,sit:1,cls:'nod',top:'#8f7fdb',leg:'#120840',style:'bun',tone:'a',near:[40,86],far:[36,84],item:box(-10,-6,46,9,'#fff',3)})
  +stool(-290,'#8f7fdb')+person({x:-290,sit:1,top:CORAL,leg:'#120840',style:'hijab',hairColor:'#f3f2f6',tone:'b',near:[40,86],far:[36,84],item:box(-10,-6,46,9,'#fff',3)})
  +stool(-160,'#8f7fdb')+person({x:-160,sit:1,cls:'nod late',top:TEAL,leg:'#120840',tone:'c',near:[190,176],far:[36,84]})
  +`<g class="pop">${at(-290,-300,`<circle r="30" fill="${SUN}"/>${box(-13,24,26,18,'#0f0733')}<path d="M-10-4l10 10 10-10M0 6v18" fill="none" stroke="#a86b00" stroke-width="4"/>`)}</g>`
  +person({x:40,cls:'nod',top:SUN,arm:'#e5bd5a',leg:'#f3f2f6',tone:'d',near:[96,122],far:[-14,2]})
  +at(455,0,box(-26,-70,52,70,'#6d58c4',4)+`<path d="M-14-70v-34M0-70v-46M14-70v-28" stroke="${MINT}" stroke-width="7" stroke-linecap="round"/>`));
// 3. Talent: an assessment interview, with the profiles on the wall.
{
  const card=(x,c,tone,style,hc,bars,on)=>box(x-62,-500,124,210,c,8)+`<g transform="translate(${x-4} -404) scale(.92)">${face(tone,style,hc)}</g>`+bars.map((b,i)=>box(x-44,-366+i*24,88,11,on?'#e5b23e':'#ece7ea',5)+box(x-44,-366+i*24,b,11,INDIGO,5)).join('');
  scene('talent',ROOM,
    card(-210,'#fff','a','bob','#221a22',[50,30,62])+card(-60,SUN,'c','short','#221a22',[80,70,84],1)+card(90,'#fff','b','hijab',TEAL,[36,58,28])
    +`<g class="pop">${at(8,-494,`<circle r="25" fill="${RED}"/>${tick(0,0,'#fff')}`)}</g>`
    +chair(-240,'#b46a55')+person({x:-240,sit:1,cls:'nod',top:'#fff',arm:'#ece6ea',tone:'c',near:[34,92],far:[30,84],over:tie})
    +chair(220,'#b46a55',1)+person({x:220,sit:1,flip:1,cls:'nod late',top:INDIGO,style:'bun',tone:'a',near:[26,96],far:[24,84],item:clip})
    +table(-128,236,112,'#8d4f3d')+box(-70,-126,74,6,'#fff')+box(30,-150,24,28,RED,3)
    +plant(420,INDIGO,1.1)+box(-478,-250,96,250,'#d98a72',4)+[-238,-158,-78].map(y=>box(-468,y,76,66,'#e8a48e')+box(-444,y+26,28,8,'#8d4f3d')).join(''));
}
// 4. Workforce: a candidate arrives at the hotel front desk.
scene('workforce',ROOM,
  box(-450,-500,300,210,'#fff3c9',8)+`<path d="M-450-330q70-50 150-18t150-22v72q0 8-8 8h-284q-8 0-8-8z" fill="#f7dc93"/>`
  +`<g class="drift">${at(-330,-420,`<path d="M-60 4q60-22 112-8 16 5 0 12-50 12-112-4zM-16-2l-24-34h16l34 32zM-52 0l-16-22h12l18 20zM-10 6l-22 26h14l30-24z" fill="${INDIGO}"/>`,' rotate(-8)')}</g>`
  +box(170,-470,240,150,'#e79f27',6)+[0,1,2,3,4,5].map(i=>{const x=208+(i%3)*78,y=-446+Math.floor(i/3)*66;return `<circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>`+(i===4?'':`<path d="M${x} ${y}v14" stroke="${INK}" stroke-width="4"/>`+box(x-9,y+12,18,30,i%2?'#fff':RED,4))}).join('')
  +person({x:290,flip:1,cls:'nod late',top:RED,arm:'#c42321',style:'bun',tone:'a',near:[60,96],far:[40,86],over:`<path d="M-4-216l12 16 12-14v14l-12 4-12-4z" fill="${SUN}"/>`})
  +box(80,-140,340,140,'#8d4f3d',4)+box(64,-156,372,22,'#6b3a2c',5)+`<path d="M120-112h260v84H120z" fill="#9c5b47"/>`
  +at(140,-156,`<path d="M-24-4q0-24 24-24t24 24z" fill="#fff"/>${box(-30,-5,60,6,INK,2)}<circle cy="-31" r="5" fill="${INK}"/>`)+`<path d="M330-156v-20" stroke="#4f8a6b" stroke-width="6"/><path d="M330-170q-34-10-30-44 30 6 30 44 2-40 32-48 4 40-32 48z" fill="#4f8a6b"/>`
  +person({x:-40,cls:'nod',top:'#fff',arm:'#efeae0',leg:INDIGO,tone:'b',near:[66,104],far:[-30,-14],over:lanyard,item:box(-4,-30,30,40,INDIGO,4)+`<circle cx="11" cy="-12" r="7" fill="none" stroke="${SUN}" stroke-width="3"/>`})
  +at(-106,-138,caseItem())+plant(-420,'#fff',1.1));
// Lift cabin for the Solutions page.
scene('lift',[-70,-250,140,262],box(-62,-240,124,250,INDIGO,8)+box(-52,-230,104,232,'#fff3c9',3)+box(-22,-222,44,7,'#fff',3)+person({x:-4,s:.68,top:'#fff',arm:'#ece6ea',tone:'b',near:[30,110],over:lanyard,item:box(-4,-34,34,44,SUN,3)}));

// Rooftop above the Solutions page.
scene('roof',[-420,-400,840,400],
  `<g fill="#f7dc93"><path d="M-400 0v-150h90v-70h80v110h70V0zM40 0v-240h80v-60h70v130h90v-80h90V0z"/></g><circle cx="-60" cy="-300" r="52" fill="${SUN}"/>`
  +`<path d="M-330-110h110V0h-110z" fill="#6d58c4"/><path d="M-340-122h130v16h-130zM-300-84h50V0h-50z" fill="${INDIGO}"/><path d="M-275-84V0" stroke="#6d58c4" stroke-width="4"/>`
  +`<path d="M-128 0v-330" stroke="${INDIGO}" stroke-width="8" stroke-linecap="round"/><g class="pop"><path d="M-124-326q40-18 74 0t70 0v76q-36 18-70 0t-74 0z" fill="${RED}"/></g>`
  +plant(-20,'#fff')+person({x:110,cls:'nod',top:TEAL,style:'hijab',hairColor:'#fff',tone:'b',near:[34,96],far:[-8,6],item:clip})
  +person({x:270,flip:1,cls:'nod late',top:INDIGO,arm:'#3f2a8c',tone:'c',near:[146,168],far:[8,20],over:tie})+box(330,-64,70,64,'#d5d2dd',4)+`<path d="M342-48h46M342-34h46M342-20h46" stroke="#77718a" stroke-width="5"/>`);

// Page headers.
scene('programs',[-620,-430,1240,430],
  `<path d="M-620 0L-440-270-300-170-90-330 120-180 260-250 620-90V0H-620z" fill="#84c9c0"/>`
  // Environmental sampling, by the water.
  +`<path d="M-620 0q40-30 80-26t60 0 60 0 60 6 40 20z" fill="#3b8f9b"/>`
  +person({x:-420,cls:'nod',top:'#fff',arm:'#e7eef0',tone:'a',style:'bob',near:[70,118],far:[30,70],over:`<path d="M-27-140h54l7 46h-68z" fill="#fff"/>`,item:`<path d="M-8-54h20v26l20 36q4 10-8 10h-44q-12 0-8-10l20-36z" fill="#fff" opacity=".85"/><path d="M-17-4h38l7 14q2 6-5 6h-42q-7 0-5-6z" fill="#3b8f9b"/>`})
  +box(-350,-60,92,60,RED,6)+`<path d="M-326-60v-14h44v14" fill="none" stroke="${INK}" stroke-width="6"/>${box(-326,-42,44,24,'#fff',2)}<path d="M-318-34h28M-318-26h18" stroke="#9fb0c8" stroke-width="3"/>`
  // Mining maintenance.
  +at(-10,0,`<path d="M-140-190h190l34 86h-204z" fill="${SUN}"/><path d="M-160-204h226v20h-226z" fill="#f0ad35"/><path d="M60-164h54l26 60v52H60z" fill="#f0ad35"/><path d="M74-150h34l16 42H74z" fill="#e7f6f4"/>${box(-120,-106,250,44,'#4b4860',4)}<circle cx="-72" cy="-42" r="42" fill="${INK}"/><circle cx="-72" cy="-42" r="17" fill="${SUN}"/><circle cx="86" cy="-42" r="42" fill="${INK}"/><circle cx="86" cy="-42" r="17" fill="${SUN}"/>`)
  +person({x:180,flip:1,cls:'nod late',top:INDIGO,tone:'c',hat:'helmet',near:[58,84],far:[30,50],over:vest,item:`<path d="M-2 2l34-34" stroke="#5d576f" stroke-width="10" stroke-linecap="round"/><path d="M26-46q18-10 24 4l-14 2 0 12 12 2q-8 14-24 4z" fill="#5d576f"/>`})
  // HR certification.
  +person({x:290,cls:'nod',top:RED,arm:'#c42321',style:'hijab',hairColor:INDIGO,tone:'b',near:[64,122],far:[40,96],item:`${box(-20,-58,92,66,'#fff',4)}<path d="M-6-42h50M-6-28h34" stroke="#b9b3cc" stroke-width="5"/><circle cx="54" cy="-14" r="11" fill="${SUN}"/><path d="M48-6v18l6-5 6 5V-6z" fill="${RED}"/>`})
  // Hospitality.
  +person({x:452,cls:'nod late',top:'#fff',arm:'#eceaf0',tone:'d',hat:'chef',near:[60,112],far:[-8,6],over:`<path d="M-8-200v60M6-200v60" stroke="#cfcada" stroke-width="5" stroke-dasharray="6 12"/>`,item:`<path d="M-26-12h84v8h-84z" fill="${INK}"/><path d="M-18-14q2-34 34-34t34 34z" fill="#f3f2f6"/><circle cx="16" cy="-52" r="6" fill="${INK}"/>`}));
scene('about',[-620,-470,1240,470],
  `<circle cx="-330" cy="-250" r="190" fill="#e4defb"/><g fill="#a897e6"><path d="M-620 0v-190h80v-60h70V0zM-180 0v-240h64v-50h56V0zM470 0v-250h60v-50h90V0z"/></g>`
  +at(-330,0,`<path d="M-62-104h124l-20 30h-84z" fill="#fff"/><path d="M-30-74h60V0h-60z" fill="#e4defb"/><path d="M-11-104l6-290H5l6 290z" fill="#fff"/><path d="M0-444c20 20 14 37 0 39-14-2-20-18 0-39z" fill="${RED}"/>`)
  +chair(70,'#6d58c4')+person({x:70,sit:1,cls:'nod',top:'#fff',arm:'#ece9f4',tone:'b',near:[44,120],far:[30,84],over:tie})
  +chair(420,'#6d58c4',1)+person({x:420,sit:1,flip:1,cls:'nod late',top:RED,arm:'#c42321',style:'hijab',hairColor:INDIGO,tone:'a',near:[26,96],far:[24,84],item:clip})
  +table(176,140,104,INDIGO)+box(200,-138,24,26,SUN,3)+box(262,-138,24,26,'#fff',3)
  +`<g class="pop">${bubble(170,-330,'#fff',INDIGO)}</g>`+plant(-60,RED,1.1));
scene('contact',[-310,-470,650,470],
  box(-270,-440,190,170,'#fff',6)+`<path d="M-175-440v170M-270-355h190" stroke="#e39c86" stroke-width="7"/>`
  +table(-130,380,118,'#8d4f3d')+laptop(-20,-128)+box(170,-160,28,32,RED,3)
  +person({x:-90,cls:'nod',top:TEAL,style:'bun',tone:'a',near:[70,166],far:[60,92],item:`<g transform="rotate(8)">${box(-7,-36,17,46,INK,4)}</g>`})
  +`<g class="pop">${at(90,-330,`<path d="M-96-58h192q12 0 12 12v78q0 12-12 12h-120l-34 32v-32h-38q-12 0-12-12v-78q0-12 12-12z" fill="${INDIGO}"/><path d="M-78-24h150M-78 2h96" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`)}</g>`+plant(260,INDIGO,.95));
const walker=line([[2,-207],[-26,-170],[-22,-128]],'#e0dcea',19)+line([[0,-135],[-24,-78],[-66,-40]],'#8f7fdb',25)+`<path transform="translate(-68 -34) rotate(38)" d="M-13 12v-15q8-8 16-2l18 8q7 3 7 9z" fill="${INK}"/>`+line([[0,-135],[30,-78],[34,-14]],'#8f7fdb',25)+`<path transform="translate(36 -12)" d="M-13 12v-15q8-8 16-2l18 8q7 3 7 9z" fill="${INK}"/><path d="M-25-209q25-16 50 0l3 78h-56z" fill="#fff"/>${lanyard}`+at(0,-213,`<path d="M-7-22h16v28q-8 6-16 0z" fill="${skin.b}"/>${face('b','short')}`)+line([[-9,-204],[22,-170],[58,-146]],'#ece6ea',20)+at(58,-146,`${box(-6,-34,34,44,SUN)}${box(-6,-34,7,44,'#a86b00')}`)+`<circle cx="58" cy="-146" r="10.5" fill="${skin.b}"/>`;
scene('climber',[-110,-300,220,300],walker);
// Closing band: the next person walks to an open door.
scene('door',[-420,-440,840,440],
  `<path d="M120-400h190V0H120z" fill="#120840"/><path d="M132-388h166V0H132z" fill="${SUN}"/><path d="M132 0L-60 0 132-120z" fill="${SUN}" opacity=".22"/><path d="M298-388l72 34V22l-72-22z" fill="${RED}"/><circle cx="314" cy="-180" r="7" fill="#fff"/>`
  +at(-90,0,walker)
  +plant(-330,RED,1.15));

// Destinations of the internships.
const CARD=[0,0,480,300],wrap=(sky,b)=>box(0,0,480,300,sky)+b;
const palm=(x,y,s=1,c='#1f6b5a')=>at(x,y,`<path d="M-5 0q-8-70 10-140l10 2q-14 70-6 138z" fill="#7a4a35"/><path d="M8-138q-50-34-84 8 44-14 84-8zM8-138q-40 0-54 48 24-34 54-48zM8-138q42-40 82-2-42-10-82 2zM8-138q44 4 52 52-22-36-52-52zM8-138q-10-44 26-58-14 28-26 58z" fill="${c}"/>`,` scale(${s})`);
scene('uae',CARD,wrap('#ffcb57',`<circle cx="120" cy="96" r="46" fill="#fff3c9"/><path d="M0 214h60v-60h30v-40h26v100h50v-74h36v74h278v90H0z" fill="#f0ad35"/><path d="M330 34q96 60 84 200h-96V34z" fill="#fff"/><path d="M330 60q70 62 66 174h-66z" fill="#b9d2f0"/><path d="M330 96h34M330 130h48M330 164h58M330 198h64" stroke="#fff" stroke-width="6"/><path d="M318 18h9v216h-9z" fill="${INDIGO}"/><path d="M0 232h480v68H0z" fill="#3b8f9b"/><path d="M250 232h200v14H250z" fill="#e8c27a"/><path d="M20 262h70M130 280h90M320 270h80" stroke="#7fc4c0" stroke-width="6" stroke-linecap="round"/>`));
scene('taiwan',CARD,wrap('#b9d2f0',`<path d="M0 220q90-110 190-60t290-40v180H0z" fill="#86a8d6"/><path d="M0 250q120-70 240-30t240-20v100H0z" fill="#4f8a6b"/><path d="M322 260V60h36v200z" fill="#2f7f86"/>${[0,1,2,3,4,5].map(i=>`<path d="M${306-i*0} ${96+i*26}h68l-9 26h-50z" fill="${i%2?'#7fc4c0':'#5fb0ad'}"/>`).join('')}<path d="M338 18h4v44h-4zM328 60h24v16h-24z" fill="${INDIGO}"/><path d="M308 252h64l10 48h-84z" fill="#2f7f86"/>${[[30,180,46],[84,210,38],[130,190,44],[186,226,50],[246,206,40],[392,214,40],[438,196,42]].map(([x,y,w],i)=>box(x,y,w,300-y,['#fff',LILAC,'#fff',CORAL,'#fff',LILAC,'#fff'][i])+`<path d="M${x+10} ${y+18}h${w-20}M${x+10} ${y+38}h${w-20}M${x+10} ${y+58}h${w-20}" stroke="#86a8d6" stroke-width="6"/>`).join('')}`));
scene('thailand',CARD,wrap('#c4ecef',`<path d="M0 210C10 90 50 40 90 46s50 60 66 90 30 50 32 74zM230 210c4-90 28-150 62-154s40 60 50 90 20 44 22 64zM366 210c0-70 20-110 48-112s46 40 66 50v62z" fill="#4f8a6b"/><path d="M40 210q4-90 34-120-8 70 6 120zM276 210q-4-70 22-110-2 70 12 110z" fill="#e9dcc4"/><path d="M0 206h480v94H0z" fill="#2fa3a8"/><path d="M0 270q120-24 260 4t220-6v32H0z" fill="#f4dfb0"/><path d="M96 232q90 26 206 4l58-44q-10 66-60 72H150q-40 0-54-32z" fill="#7a4a35"/><path d="M96 232q90 26 206 4l10-8q-120 18-216 0z" fill="${SUN}"/><path d="M352 198l-6 40M360 194l4 42" stroke="${RED}" stroke-width="6" stroke-linecap="round"/><path d="M170 238v-44M250 238v-44" stroke="#4b2d20" stroke-width="6"/><path d="M152 198q58-26 118 0z" fill="#fff"/>`));
scene('phu-quoc',CARD,wrap('#f7c2b0',`<circle cx="250" cy="176" r="66" fill="${SUN}"/><path d="M0 180h480v120H0z" fill="#6d58c4"/><path d="M200 196h100M214 214h72M228 232h44" stroke="${SUN}" stroke-width="7" stroke-linecap="round"/><path d="M0 180q40-34 96-18l34 18z" fill="${INDIGO}"/><path d="M0 262q140-40 280 0t200 4v34H0z" fill="#ffe0a3"/><path d="M330 262h110l-10-46h-90z" fill="#8d4f3d"/><path d="M312 220q72-70 146 0z" fill="#6b3a2c"/>${palm(92,286,1.25,INDIGO)}${palm(152,292,.85,INDIGO)}`));

for(const f of fs.readdirSync(out)) fs.unlinkSync(path.join(out,f));
for(const [n,s] of Object.entries(scenes)) fs.writeFileSync(path.join(out,n+'.svg'),s);
console.log(Object.keys(scenes).join(' '));
