// Home page journey. The scroll position moves one person through five scenes and up the stairs between them.
(()=>{
  const root=document.querySelector('.jr');
  if(!root) return;
  const one=q=>root.querySelector(q);
  const all=(q,from=root)=>[...from.querySelectorAll(q)];

  // World sizes, in drawing units. Scenes are 1000 wide and the person is about 290 tall.
  const GAP=1700, STAIRS=480, TREAD=92, RISER=46, COUNT=8, CLIMB=RISER*COUNT;
  const DWELL=.6;            // share of each leg spent in a scene; the rest is the walk to the next one
  const ARRIVE=.2, LEAVE=.88; // inside a scene the person walks in, stands, then walks on

  // How the person looks and stands in each stage. Angles are in degrees, 0 is straight down.
  const looks=[
    {arm:'#7b768b',top:'#8a8599',leg:'#4b4860',lean:9,head:13,near:[24,142],far:[-4,4]},   // scratching the head
    {arm:'#7b768b',top:'#8a8599',leg:'#4b4860',lean:3,head:2,near:[30,84],far:[24,70],legs:[[86,82],[80,84]]}, // sitting in an interview
    {arm:'#e2deef',top:'#ffffff',leg:'#8f7fdb',lean:0,head:-4,near:[14,74],far:[150,172]}, // hand up, with a notebook
    {arm:'#ece6ea',top:'#ffffff',leg:'#35314a',lean:0,head:-2,near:[62,104],far:[-10,6]},  // moving a task card
    {arm:'#3f2a8c',top:'#2A166F',leg:'#1f1057',lean:-2,head:-4,near:[50,96],far:[-24,28]}  // explaining to others
  ];

  const track=one('.jr-track'), stage=one('.jr-stage'), canvas=one('.jr-ground'), ctx=canvas.getContext('2d');
  const steps=all('.jr-step'), scenes=all('.jr-scene'), dots=all('.jr-rail button');
  const parts=steps.map(s=>all('[data-at]',s).map(el=>({el,at:+el.dataset.at,to:+(el.dataset.to||2)})));
  const hex=(s,name)=>s.style.getPropertyValue(name).match(/[\da-f]{2}/gi).map(h=>parseInt(h,16));
  const skies=steps.map(s=>hex(s,'--c')), grounds=steps.map(s=>hex(s,'--g'));
  const walker=one('.jr-walker'), me=one('.jr-me'), body=one('.jr-body'), head=one('.jr-head'), tangle=one('.jr-tangle');
  const legs=all('.jr-leg'), shoes=all('.jr-shoe'), far=one('.jr-far'), near=one('.jr-near');
  const outfits=all('.jr-o').map(el=>({el,stages:el.dataset.o.split(' ').map(Number)}));
  const calm=matchMedia('(prefers-reduced-motion:reduce)');
  const last=steps.length-1, length=last+DWELL;

  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
  const lerp=(a,b,t)=>a+(b-a)*t;
  const blend=(a,b,t)=>`rgb(${a.map((v,k)=>Math.round(lerp(v,b[k],t))).join(',')})`;
  const reach=(x,y,deg,l)=>[x+Math.sin(deg*Math.PI/180)*l,y+Math.cos(deg*Math.PI/180)*l];

  let width=0,height=0,scale=1,focus=0,floor=0,shown=-1,frame=0,active=-1,facing=1;

  // Height the person stands at: they step up just before each stair.
  function footing(x){
    const i=clamp(Math.floor(x/GAP),0,last), along=x-i*GAP-STAIRS;
    if(i===last||along<-TREAD) return i*CLIMB;
    const n=Math.floor(along/TREAD);
    if(n>=COUNT-1) return (i+1)*CLIMB;
    return i*CLIMB+RISER*(n+1+smooth(.3,1,along/TREAD-n));
  }
  // Corners of the ground from x0 to x1, following the stairs.
  function surface(x0,x1){
    const pts=[];
    let y=0;
    const level=x=>{const i=clamp(Math.floor(x/GAP),0,last);return i===last?last*CLIMB:i*CLIMB+RISER*clamp(Math.floor((x-i*GAP-STAIRS)/TREAD)+1,0,COUNT)};
    y=level(x0);
    pts.push([x0,y]);
    for(let i=0;i<last;i++) for(let n=0;n<COUNT;n++){
      const x=i*GAP+STAIRS+n*TREAD;
      if(x<=x0||x>=x1) continue;
      pts.push([x,y],[x,y+=RISER]);
    }
    pts.push([x1,y]);
    return pts;
  }

  function pose(x,walk,stage,next,mix){
    const a=looks[stage], b=looks[next], swing=x/58;
    const lean=lerp(a.lean,b.lean,mix)+walk*3;
    const feet=[0,Math.PI].map((shift,k)=>{
      const rest=looks[mix>.5?next:stage].legs?.[k]||[k?7:-7,0]; // thigh and knee when not walking
      const thigh=lerp(rest[0],27*Math.sin(swing+shift),walk);
      const knee=lerp(rest[1],6+44*Math.max(0,Math.cos(swing+shift)),walk);
      const bend=reach(0,0,thigh,62);
      return {bend,foot:reach(...bend,thigh-knee,62),tilt:walk*walk*knee*.6};
    });
    const hip=-Math.max(...feet.map(f=>f.foot[1]))-12;
    feet.forEach((f,k)=>{
      legs[k].setAttribute('d',`M0 ${hip}L${f.bend[0]} ${hip+f.bend[1]}L${f.foot[0]} ${hip+f.foot[1]}`);
      shoes[k].setAttribute('transform',`translate(${f.foot[0]} ${hip+f.foot[1]}) rotate(${f.tilt})`);
    });
    body.setAttribute('transform',`translate(0 ${hip}) rotate(${lean})`);
    head.setAttribute('transform',`rotate(${lerp(a.head,b.head,mix)} 0 -90)`);
    const shoulder=reach(0,hip,180-lean,74);
    [[far,'far',Math.PI,2],[near,'near',0,-11]].forEach(([el,key,shift,dx])=>{
      const s=-26*Math.sin(swing+shift);
      const p=[lerp(a[key][0],b[key][0],mix),lerp(a[key][1],b[key][1],mix)];
      const start=[shoulder[0]+dx,shoulder[1]];
      const elbow=reach(...start,lerp(p[0],s,walk),46), hand=reach(...elbow,lerp(p[1],s+24,walk),42);
      el.querySelector('.jr-arm').setAttribute('d',`M${start}L${elbow}L${hand}`);
      el.querySelector('.jr-hand').setAttribute('transform',`translate(${hand})`);
      el.querySelector('.jr-item')?.setAttribute('transform',`translate(${hand})`);
    });
    const crown=reach(0,hip,180-lean,200);
    tangle.setAttribute('transform',`translate(${crown[0]+6} ${crown[1]})`);
  }
  function dress(stage){
    me.style.setProperty('--top',looks[stage].top);
    me.style.setProperty('--arm',looks[stage].arm);
    me.style.setProperty('--leg',looks[stage].leg);
    outfits.forEach(o=>o.el.classList.toggle('in',o.stages.includes(stage)));
  }

  const target=()=>clamp((parseFloat(getComputedStyle(stage).top)-track.getBoundingClientRect().top)/(track.offsetHeight-height))*length;

  function draw(raw){
    const i=Math.min(last,Math.floor(raw)), local=clamp((raw-i)/DWELL), travel=clamp((raw-i-DWELL)/(1-DWELL));
    const next=Math.min(i+1,last);
    const enter=i?-150:0, leave=i===last?0:150;
    const x=travel>0?i*GAP+150+travel*(GAP-300)
      :i*GAP+(local<ARRIVE?enter*(1-local/ARRIVE):local>LEAVE?leave*(local-LEAVE)/(1-LEAVE):0);
    const sits=!!looks[i].legs; // sitting down and getting up take longer than stopping
    const still=sits?smooth(ARRIVE-.02,ARRIVE+.09,local)*(1-smooth(LEAVE-.1,LEAVE+.01,local)):Math.min(i?smooth(ARRIVE-.06,ARRIVE+.05,local):1,i===last?1:1-smooth(LEAVE-.03,LEAVE+.06,local));
    const walk=travel>0?1:1-still;
    const eased=travel*.5+smooth(0,1,travel)*.5;
    const camera=(i+eased)*GAP, lift=(i+smooth(.2,.8,travel))*CLIMB;
    const toX=v=>focus+(v-camera)*scale, toY=v=>floor-(v-lift)*scale;

    const mix=smooth(.3,.7,travel);
    stage.style.backgroundColor=blend(skies[i],skies[next],mix);
    scenes.forEach((s,k)=>{
      const sx=toX(k*GAP), seen=Math.abs(sx-width/2)<width/2+560*scale;
      s.style.visibility=seen?'visible':'hidden';
      if(seen) s.style.transform=`translate3d(${sx-500*scale}px,${toY(k*CLIMB)-600*scale}px,0)`;
    });
    steps.forEach((s,k)=>{
      s.classList.toggle('on',(k===i&&travel<.16)||(k===i+1&&travel>.86));
      const p=k<i?1:k>i?0:local;
      parts[k].forEach(part=>part.el.classList.toggle('in',p>=part.at&&p<part.to));
    });

    // Ground, then the path: a solid line behind the person and dots ahead.
    ctx.clearRect(0,0,width,height);
    const left=camera-focus/scale-30, right=camera+(width-focus)/scale+30;
    const trace=(a,b)=>{ctx.beginPath();surface(a,b).forEach(([px,py])=>ctx.lineTo(toX(px),toY(py)))};
    trace(left,right);
    ctx.lineTo(width+40,height+40);ctx.lineTo(-40,height+40);
    ctx.fillStyle=blend(grounds[i],grounds[next],mix);
    ctx.fill();
    ctx.lineJoin=ctx.lineCap='round';
    if(right>x){
      trace(Math.max(x,left),right);
      ctx.setLineDash([1,16*scale+4]);ctx.lineWidth=5*scale+1;ctx.strokeStyle='rgba(255,255,255,.75)';ctx.stroke();ctx.setLineDash([]);
    }
    trace(left,Math.max(x,left));
    ctx.lineWidth=15*scale;ctx.strokeStyle='#fff';ctx.stroke();
    ctx.lineWidth=8*scale;ctx.strokeStyle='#DA2725';ctx.stroke();

    const stageNow=travel>.5?next:i;
    pose(x,walk,i,next,smooth(.35,.65,travel));
    dress(stageNow);
    // The knot of confusion starts to unwind during the assessment and is gone after training.
    const undone=i===0?0:i===1?smooth(.45,.95,local)*.55:i===2?.55+smooth(.3,.75,local)*.45:1;
    tangle.style.strokeDashoffset=undone;
    tangle.style.visibility=undone>.995?'hidden':'visible';
    walker.style.transform=`translate3d(${toX(x)-200*scale}px,${toY(footing(x))-400*scale-4*scale}px,0) scaleX(${walk>.5?facing:1})`;

    if(stageNow!==active){
      active=stageNow;
      dots.forEach((d,k)=>{
        d.className=k<active?'done':k===active?'now':'';
        if(k===active) d.setAttribute('aria-current','step'); else d.removeAttribute('aria-current');
      });
    }
  }

  // Follow the scroll position with a little easing, so a mouse wheel does not make the person jump.
  function tick(){
    frame=0;
    if(!root.classList.contains('jr-live')) return;
    const to=target(), gap=to-shown;
    if(Math.abs(gap)>.004) facing=gap<0?-1:1;
    shown=shown<0||Math.abs(gap)<.0008?to:shown+gap*.16;
    draw(shown);
    if(shown!==to) wake();
  }
  function wake(){if(!frame) frame=requestAnimationFrame(tick)}

  function measure(){
    if(!root.classList.contains('jr-live')) return;
    width=stage.clientWidth;height=stage.clientHeight;
    const narrow=width<=860;
    floor=height-Math.max(86,height*.14);
    scale=Math.min(height/800,width/(narrow?640:1420));
    if(narrow){
      const text=Math.max(...all('.jr-say').map(s=>s.offsetHeight));
      scale=Math.max(.24,Math.min(scale,(floor-text-34)/580));
    }
    // Narrow screens keep the person left of centre, because each scene's story happens on their right.
    focus=narrow?Math.max(width*.34,width-460*scale):width-Math.max(500*scale,width*.33);
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=width*dpr;canvas.height=height*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    root.style.setProperty('--s',scale);
    shown=target();
    draw(shown);
  }
  function setMode(){
    root.classList.toggle('jr-live',!calm.matches);
    if(calm.matches){
      stage.removeAttribute('style');
      scenes.forEach((s,k)=>{
        s.removeAttribute('style');
        // Give every stacked scene its own still copy of the person.
        if(s.querySelector('.jr-me')) return;
        pose(k*GAP,0,k,k,0);dress(k);
        tangle.style.strokeDashoffset=[0,.3,1,1,1][k];
        tangle.style.visibility=k>1?'hidden':'visible';
        s.append(me.cloneNode(true));
      });
    }else{
      scenes.forEach(s=>s.querySelector('.jr-me')?.remove());
      measure();
    }
  }

  one('.jr-rail').addEventListener('click',e=>{
    const k=dots.indexOf(e.target.closest('button'));
    if(k<0) return;
    const start=track.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(stage).top);
    scrollTo({top:start+(track.offsetHeight-height)*(k&&k+DWELL*.75)/length,behavior:'smooth'});
  });
  new ResizeObserver(measure).observe(stage);
  document.fonts?.ready.then(measure);
  addEventListener('scroll',wake,{passive:true});
  calm.addEventListener('change',setMode);
  setMode();
})();
