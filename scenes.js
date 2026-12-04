import {T,half,group,material,mesh,box,disk,tube,polygon,texture,print,paperFibre,grain,word,ease,hinge,join,paperBeam,star} from './paper.js';

export const chapters=[
 {title:'Graduation',short:'Graduation',year:'2007',page:'#ac80ac',ink:'#361e34',ground:'#4b314d',mark:'#e5a9bf',source:'https://poncotan.jp/works/kwmv/',track:{title:'Stronger',file:'stronger.mp3'}},
 {title:'808s & Heartbreak',short:'808s & Heartbreak',year:'2008',page:'#657787',ink:'#e1e1d6',ground:'#303d51',mark:'#efa9a4',source:'https://www.youtube.com/watch?v=Co0tTeuUVhU',track:{title:'Heartless',file:'heartless.mp3'}},
 {title:'My Beautiful Dark Twisted Fantasy',short:'Dark Fantasy',year:'2010',page:'#c33235',ink:'#f3d4a2',ground:'#522025',mark:'#ef9d89',source:'https://www.youtube.com/watch?v=Jg5wkZ-dJXA',track:{title:'Runaway',file:'runaway.mp3'}},
 {title:'Yeezus',short:'Yeezus',year:'2013',page:'#b9b7b6',ink:'#28282d',ground:'#46434a',mark:'#ff9a85',source:'https://esdevlin.com/work/projects/yeezus',track:{title:'Bound 2',file:'bound-2.mp3'}},
 {title:'The Life of Pablo',short:'Pablo',year:'2016',page:'#f08b50',ink:'#22191a',ground:'#664036',mark:'#ffab72',source:'https://www.the-x.nl/kanye-west-y3',track:{title:'Father Stretch My Hands, Pt. 1',file:'father-stretch-my-hands-pt-1.mp3'}},
 {title:'Donda',short:'Donda',year:'2021',page:'#34363d',ink:'#e4cfa8',ground:'#17181d',mark:'#e8c18a',source:'https://productionplus.com/project/donda-chicago/',track:{title:'Come to Life',file:'come-to-life.mp3'}},
 {title:'The Ring Above Earth',short:'Ye Live',year:'2026',page:'#18283e',ink:'#f1d59d',ground:'#121728',mark:'#81cdef',source:'https://www.creatableinflatables.com/post/creatable-inflatables-powers-ye-s-sofi-stadium-spectacle-with-100-foot-custom-sphere',track:{title:'The Ring Above Earth',file:'the-ring-above-earth.wav'}}
];

function graduation(root){
  const aubergine=material(0x38243f),mulberry=material(0x703961),orchid=material(0xa860a2);
  const lilac=material(0xc896c5),peach=material(0xf6a88c),warm=material(0xf2ce93);
  const rawEdge=material(0xc49a80),roseEdge=material(0x7f4c62);
  const shadow=material(0x332138),brown=material(0xb77b46),gold=material(0xedbb60);
  const pink=material(0xe780ab),blue=material(0x9cc9c9);
  const layered=(parent,outline,face,x=0,y=0,z=0)=>{
    polygon(parent,outline,.155,[aubergine,roseEdge],x+.027,y+.010,z-.195,.012);
    polygon(parent,outline,.049,[rawEdge,rawEdge],x-.014,y+.004,z-.060,.010);
    return polygon(parent,outline,.042,[face,rawEdge],x,y,z-.015,.007);
  };
  const coin=(parent,r,mat,x,y,z,depth=.06)=>{
    const disc=disk(parent,r,depth,mat,x,y,z,52);disc.rotation.x=half;return disc;
  };

  // The distant dawn palette, low skyline and upper cloud layer read behind the city gate.
  const dawn=hinge(root,0,-2.57,.02,.46);
  const hill=Array.from({length:31},(_,i)=>{
    const x=-4.94+i*(9.88/30);
    const y=1.25+.34*Math.sin(i*.72)+.2*Math.sin(i*1.58)+.32*(i>17?1:0);
    return [x,y];
  });
  layered(dawn.pivot,[[-4.94,0],...hill,[4.94,0]],orchid);
  const sun=coin(dawn.pivot,1.02,peach,1.12,2.13,-.08,.11);
  const sunrise=group(dawn.pivot,1.12,2.13,-.002);
  for(let i=0;i<6;i++){
    const y=-.62+i*.22;
    const w=Math.sqrt(1.01-y*y);
    box(sunrise,w*1.60,.027,.02,i%2?pink:warm,0,y,0);
  }
  const city=hinge(root,0,-2.18,.11,.55);
  const towers=[
    [-4.28,.73,1.37,1],[-3.49,.60,1.85,0],[-2.86,.75,1.57,0],[-2.14,.58,1.02,0],
    [-.31,.71,1.31,0],[.41,.53,1.72,1],[.97,.7,1.11,0],
    [2.35,.65,1.08,1],[3.18,.83,1.48,0],[4.10,.75,1.85,1]
  ];
  for(const [x,width,height,stepped] of towers){
    const cap=stepped?.20:.03;
    const points=[[-width*.5,0],[-width*.5,height],[-width*.25,height],[-width*.25,height+cap],[width*.31,height+cap],[width*.31,height],[width*.5,height],[width*.5,0]];
    layered(city.pivot,points,x<-1?mulberry:aubergine,x,0,(x>2.0?.11:0));
    for(let y=.28;y<height-.11;y+=.30){
      for(const di of [-1,1]){
        if((Math.round(10*y)+di+Math.round(x))%5!==0)box(city.pivot,.083,.066,.016,y>.9?peach:warm,x+di*width*.23,y,(x>2.0?.11:0)+.040);
      }
    }
  }

  const storm=hinge(root,-3.27,-.98,.19,.72);
  const cloudOutline=[[-1.34,.14],[-1.53,.46],[-1.46,.74],[-1.20,.89],[-.99,.89],[-.98,1.18],[-.67,1.45],[-.32,1.47],[-.08,1.33],[.11,1.66],[.51,1.74],[.83,1.48],[.91,1.2],[1.19,1.22],[1.49,.98],[1.46,.70],[1.22,.48],[.78,.39],[.65,.18],[.28,.08]];
  const cloud=group(storm.pivot,0,.73);
  for(const x of [-.82,.68]){
    box(storm.pivot,.15,.96,.09,aubergine,x,.482,-.128);
    box(storm.pivot,.33,.059,.35,rawEdge,x,.031,-.129);
  }
  layered(cloud,cloudOutline,material(0x625071));
  const jaw=[[-.76,.65],[-.47,.73],[-.08,.71],[.46,.87],[.72,.93],[.57,.53],[.24,.39],[-.34,.38],[-.68,.49]];
  polygon(cloud,jaw,.028,shadow,0,0,.04);
  for(let i=0;i<4;i++)polygon(cloud,[[0,0],[.067,-.13],[.146,.015]],.012,warm,-.49+i*.24,.68+i*.04,.077);
  for(const x of [-.53,.37]){
    const lid=coin(cloud,.142,lilac,x,1.03,.050,.041);lid.scale.z=.65;
    coin(cloud,.065,shadow,x+.025,1.01,.076,.022);
  }
  const bolt=group(storm.pivot,.53,.78,.04);
  layered(bolt,[[0,.12],[-.31,-.24],[-.10,-.22],[-.29,-.58],[.22,-.16],[.05,-.18],[.34,.12]],gold);

  const railway=hinge(root,-2.89,.46,.28,.80);
  box(railway.pivot,3.86,.128,.34,aubergine,0,.276,-.038);
  box(railway.pivot,3.86,.035,.31,lilac,0,.348,-.037);
  for(const x of [-1.40,-.22,1.38]){
    box(railway.pivot,.14,.265,.24,rawEdge,x,.133,-.008);
    box(railway.pivot,.31,.064,.39,mulberry,x,.03,-.008);
  }
  const train=group(railway.pivot,-.25,.365,.012);
  const car=[[-.532,0],[-.557,.39],[-.426,.51],[.447,.51],[.548,.425],[.55,.031],[.46,0]];
  for(let i=0;i<3;i++){
    const x=i*1.10-1.10;
    polygon(train,car,.178,[i===0?warm:lilac,rawEdge],x,0,-.076,.011);
    box(train,.985,.104,.028,i===1?blue:pink,x,.105,.11);
    for(const [dx,dy] of [[-.29,.317],[-.02,.317],[.255,.317]]){
      box(train,.17,.188,.031,mulberry,x+dx,dy,.113);
      box(train,.122,.132,.02,i===1?peach:blue,x+dx,dy+.011,.139);
    }
    box(train,.074,.066,.034,gold,x-.466,.087,.136);
  }

  const campus=hinge(root,-.94,-.69,.24,.76);
  const portal=[[-1.36,0],[-1.36,1.39],[-.81,1.61],[-.62,1.80],[-.40,1.80],[0,2.22],[.41,1.80],[.63,1.80],[.82,1.59],[1.36,1.39],[1.36,0],[.91,0],[.91,.99],[.63,1.18],[.37,1.26],[0,1.38],[-.37,1.26],[-.62,1.18],[-.91,.99],[-.91,0]];
  layered(campus.pivot,portal,lilac);
  for(const x of [-1.12,1.12]){
    box(campus.pivot,.40,.24,.40,mulberry,x,.123,-.04);
    box(campus.pivot,.07,.88,.04,warm,x,.686,.061);
  }
  const sign=texture(500,100,(ctx,w,h)=>{
    ctx.fillStyle='#eec298';ctx.fillRect(0,0,w,h);
    paperFibre(ctx,w,h,534,1.2);
    word(ctx,'UNIVERSE CITY',41,64,49,'#49283f','Arial',900);
  });
  box(campus.pivot,1.96,.32,.067,aubergine,0,1.22,.052);
  print(campus.pivot,1.88,.275,sign,0,1.22,.088);
  coin(campus.pivot,.166,roseEdge,0,1.73,.032);
  coin(campus.pivot,.134,warm,0,1.73,.065,.03);
  const clockHands=group(campus.pivot,0,1.73,.089);
  for(const [length,angle] of [[.082,1.18],[.10,-.12]]){
    const hand=box(clockHands,.016,length,.012,aubergine,0,length*.5,0);hand.rotation.z=angle;hand.position.x=-Math.sin(angle)*length*.5;
  }

  const certificate=hinge(root,-2.10,1.68,.39,.85);
  const parchment=[[-.97,.04],[-.84,.13],[-.73,.08],[.83,.08],[.92,.17],[.95,.79],[.85,.88],[-.78,.85],[-.90,.95],[-.98,.77]];
  layered(certificate.pivot,parchment,warm);
  const diploma=texture(400,176,(ctx,w,h)=>{
    ctx.fillStyle='#e8c591';ctx.fillRect(0,0,w,h);paperFibre(ctx,w,h,90,1.45);
    ctx.strokeStyle='#654043';ctx.strokeRect(8,8,w-16,h-16);
    word(ctx,'DIPLOMA',22,78,44,'#563342','Georgia',700);
    ctx.fillStyle='#79504c';ctx.fillRect(24,112,209,3);ctx.fillRect(24,124,129,3);
  });
  print(certificate.pivot,1.55,.65,diploma,-.02,.49,.035);
  coin(certificate.pivot,.159,mulberry,.61,.32,.063,.045);
  star(certificate.pivot,.094,gold,.61,.32,.096);

  const ascent=hinge(root,.53,.14,.32,.79);
  const trailCurve=new T.CatmullRomCurve3([
    new T.Vector3(.09,.15,0),new T.Vector3(.74,.70,0),
    new T.Vector3(1.49,1.77,0),new T.Vector3(2.38,2.56,0)
  ]);
  const trail=group(ascent.pivot,0,0,-.069);
  for(const [shift,color] of [[-.13,blue],[0,warm],[.125,pink]]){
    const edge=Array.from({length:13},(_,i)=>trailCurve.getPoint(i/12));
    const points=edge.map(p=>[p.x-shift-.073,p.y]);
    points.push(...edge.reverse().map(p=>[p.x-shift+.079,p.y]));
    polygon(trail,points,.038,color);
  }
  const launch=group(ascent.pivot,.28,.55,0);
  launch.rotation.z=-.57;
  layered(launch,[[-.40,-.32],[-.40,.39],[-.30,.46],[.30,.46],[.40,.39],[.40,-.32]],mulberry);
  coin(launch,.40,rawEdge,0,.42,.002,.054).scale.z=.42;
  coin(launch,.34,aubergine,0,.425,.038,.042).scale.z=.35;
  for(const x of [-.25,.24])box(launch,.075,.63,.033,pink,x,.005,.041);

  const bear=group(ascent.pivot);
  polygon(bear,[[-.33,-.07],[.32,-.07],[.40,-.59],[.20,-.75],[-.24,-.75],[-.39,-.53]],.14,[orchid,roseEdge],0,0,-.07,.014);
  polygon(bear,[[-.27,-.12],[.02,-.29],[.27,-.12],[.21,-.46],[.01,-.54],[-.21,-.44]],.032,lilac,0,0,.071);
  for(const x of [-.31,.31]){
    coin(bear,.165,brown,x,.53,0,.114);
    coin(bear,.078,peach,x,.55,.062,.044);
  }
  coin(bear,.40,brown,0,.28,.028,.138);
  coin(bear,.180,warm,0,.18,.113,.066);
  coin(bear,.050,shadow,0,.235,.156,.033);
  for(const x of [-.143,.143]){
    coin(bear,.059,warm,x,.37,.107,.035);
    coin(bear,.031,shadow,x+.008,.367,.126,.02);
  }
  box(bear,.100,.025,.026,peach,0,.372,.159);
  for(const x of [-.161,.161]){
    box(bear,.26,.157,.025,mulberry,x,.374,.151);
    for(let slat=0;slat<5;slat++)box(bear,.268,.015,.026,warm,x,.315+slat*.03,.168);
    for(const trim of [-.126,.126])box(bear,.025,.17,.023,peach,x+trim,.374,.169);
  }
  polygon(bear,[[-.49,.62],[0,.77],[.48,.62],[.02,.44]],.062,[shadow,roseEdge],0,0,.069,.008);
  box(bear,.03,.223,.034,gold,.38,.54,.14);
  const halo=hinge(root,3.51,-.87,.32,.79);
  const orbit=group(halo.pivot,.41,2.11,-.04);
  coin(orbit,.489,blue,0,0,0,.081);
  const ring=mesh(orbit,new T.TorusGeometry(.635,.025,6,42),warm,0,0,.048);
  ring.rotation.set(.98,0,-.49);
  for(const [x,y,r] of [[-1.17,1.42,.22],[-.34,2.60,.14],[.95,1.42,.26],[.96,2.53,.17],[.26,3.13,.135]])star(halo.pivot,r,gold,x,y,0);

  const stronger=hinge(root,2.42,1.53,.42,.91);
  const label=texture(448,100,(ctx,w,h)=>{
    ctx.fillStyle='#43283b';ctx.fillRect(0,0,w,h);
    paperFibre(ctx,w,h,187,.72);
    ctx.strokeStyle='#b98565';ctx.strokeRect(9,9,w-18,h-18);
    ctx.textAlign='center';
    word(ctx,'STRONGER',w/2,70,63,'#f2cd99','Arial',900);
  });
  box(stronger.pivot,2.24,.35,.139,aubergine,0,.176,-.035);
  box(stronger.pivot,2.26,.048,.19,rawEdge,0,.023,-.043);
  print(stronger.pivot,2.14,.297,label,0,.178,.038);

  const studio=texture(512,256,(ctx,w,h)=>{
    const tones=ctx.createLinearGradient(0,0,0,h);
    for(const [position,color] of [[0,'#d1d5e1'],[.29,'#776e86'],[.51,'#1d1a26'],[.64,'#59424e'],[1,'#342c40']]){
      tones.addColorStop(position,color);
    }
    ctx.fillStyle=tones;ctx.fillRect(0,0,w,h);
    for(const [x,y,width,height,color] of [[24,45,92,49,'#fff5e5'],[129,71,31,103,'#d3e2fa'],[263,31,73,78,'#ffefe0'],[374,89,20,63,'#bacde5'],[438,41,49,95,'#fff8ee']]){
      ctx.save();
      ctx.shadowBlur=16;
      ctx.shadowColor=color;
      ctx.fillStyle=color;
      ctx.fillRect(x,y,width,height);
      ctx.restore();
    }
  });
  studio.mapping=T.EquirectangularReflectionMapping;
  const reflective=(color,metalness,roughness)=>material(color,{metalness,roughness,envMap:studio,envMapIntensity:1.85,fibre:0});
  const visorGlass=new T.MeshPhysicalMaterial({
    color:0x171420,metalness:.20,roughness:.16,clearcoat:1,clearcoatRoughness:.13,
    envMap:studio,envMapIntensity:.86
  });
  const goldShell=reflective(0xdca34a,.93,.24),goldTrim=reflective(0xf6c46b,.88,.19);
  const silverShell=reflective(0xc5cfdd,.94,.20),silverTrim=reflective(0xe0e2e9,.90,.24);
  const darkTrim=reflective(0x55536a,.73,.28);

  function helmet(x,yaw,profile,shell){
    const model=group(stronger.pivot,x,.362,-.16);
    model.rotation.y=yaw;
    model.scale.z=.78;
    const sections=new T.SplineCurve(profile.map(([r,y])=>new T.Vector2(r,y)))
      .getPoints(48).map(p=>new T.Vector2(Math.max(0,p.x),p.y));
    mesh(model,new T.LatheGeometry(sections,56),shell);
    const radius=y=>{
      const i=sections.findIndex((p,j)=>j>0&&p.y>=y);
      const from=sections[Math.max(i-1,0)],to=sections[Math.max(i,1)];
      return T.MathUtils.lerp(from.x,to.x,T.MathUtils.clamp((y-from.y)/(to.y-from.y||1),0,1));
    };
    function panel(mat,span,lower,upper,offset){
      const positions=[],indices=[],columns=37,rows=13;
      for(let j=0;j<rows;j++){
        for(let i=0;i<columns;i++){
          const s=2*i/(columns-1)-1,theta=s*span;
          const y=T.MathUtils.lerp(lower(s*s),upper(s*s),j/(rows-1));
          const r=radius(y)+offset;
          positions.push(r*Math.sin(theta),y,r*Math.cos(theta));
          if(i<columns-1&&j<rows-1){
            const a=j*columns+i;
            indices.push(a,a+1,a+columns,a+1,a+columns+1,a+columns);
          }
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      mesh(model,geo,mat);
    }
    return {model,panel};
  }

  const golden=helmet(-.58,-.18,[
    [0,0],[.32,0],[.422,.07],[.483,.23],[.520,.47],
    [.493,.73],[.427,.92],[.305,1.06],[.162,1.123],[0,1.143]
  ],goldShell);
  golden.panel(goldTrim,1.20,s=>.115+.164*s,s=>.994-.231*s,.016);
  golden.panel(visorGlass,1.12,s=>.165+.148*s,s=>.940-.190*s,.029);
  for(const side of [-1,1]){
    const housing=disk(golden.model,.111,.057,goldTrim,side*.478,.423,-.027,40);
    housing.rotation.z=half;
    const inset=disk(golden.model,.074,.016,darkTrim,side*.512,.423,-.027,32);
    inset.rotation.z=half;
  }

  const silver=helmet(.59,.16,[
    [0,0],[.334,0],[.439,.073],[.489,.23],[.507,.48],[.503,.73],
    [.451,.91],[.340,1.018],[.185,1.078],[0,1.096]
  ],silverShell);
  silver.panel(darkTrim,1.19,s=>.502+.048*s,s=>.797-.068*s,.015);
  silver.panel(visorGlass,1.13,s=>.536+.043*s,s=>.768-.056*s,.027);
  silver.panel(silverTrim,1.04,s=>.091+.082*s,s=>.489-.042*s,.022);
  silver.panel(darkTrim,.37,s=>.234+.009*s,s=>.264-.002*s,.029);
  const ear=disk(silver.model,.104,.064,reflective(0xaebbd1,.93,.19),.478,.465,-.06,40);
  ear.rotation.z=half;
  const pin=disk(silver.model,.040,.015,darkTrim,.515,.465,-.06,32);
  pin.rotation.z=half;

  const confetti=group(root);
  confetti.visible=false;
  const colors=[0xe883a9,0xf0bd65,0x85cbc6,0xbe9fd4,0xf9dab3].map(color=>material(color));
  const ribbons=Array.from({length:60},(_,i)=>{
    const strip=polygon(confetti,[[-.027,-.105],[.035,-.095],[.055,.024],[.027,.114],[-.031,.095],[-.006,-.015]],.010,colors[i%colors.length],0,0,-.005);
    strip.castShadow=false;strip.receiveShadow=false;
    return {strip,x:-3.98+7.8*((i*37)%61)/60,z:-1.26+3.08*((i*17)%59)/58,delay:.36*((i*11)%29)/28,spin:.75+(i%6)*.22,seed:i*1.83};
  });
  const pose=join(dawn.pose,city.pose,storm.pose,railway.pose,campus.pose,certificate.pose,ascent.pose,halo.pose,stronger.pose,t=>{
    const flight=ease(.56,1,t),breeze=ease(.41,.82,t);
    const point=trailCurve.getPoint(.26+.74*flight);
    bear.position.set(point.x,point.y+.11,.129);
    bear.rotation.z=-.06-.42*flight;
    bolt.rotation.z=-.12+.21*breeze;
    cloud.rotation.z=.035-.08*breeze;
    train.position.x=-.25+.50*ease(.51,.93,t);
    trail.scale.y=.15+.85*flight;
    sun.position.y=1.61+.54*ease(.18,.68,t);
    sunrise.position.y=sun.position.y;
  });
  const rainAngle=new T.Euler();
  return (t,effect,phase,celebration=0)=>{
    pose(t);
    confetti.visible=celebration>0&&celebration<1;
    if(!confetti.visible)return;
    for(const {strip,x,z,delay,spin,seed} of ribbons){
      const fall=(celebration-delay)/.62;
      strip.visible=fall>0&&fall<1;
      if(!strip.visible)continue;
      const flutter=Math.sin(seed+fall*11);
      strip.position.set(x+.26*flutter,3.51-(3.22+(seed%3)*.05)*fall,z+.20*Math.sin(seed+fall*7));
      rainAngle.set(seed+fall*13*spin,fall*10*spin,flutter*.62+seed);
      strip.rotation.copy(rainAngle);
      strip.scale.setScalar(ease(0,.09,fall)*(1-ease(.86,1,fall)));
    }
  };
}

function heartbreak(root){
  const rows=hinge(root,-2.55,1.31,.19,.53);
  const strips=['#ceb9cb','#6f9295','#e8bc87','#af7068','#9e9ac3'];
  const concrete=material(0x67757f),cutEdge=material(0xb4a68e),glass=material(0x7dc1c6),deep=material(0x242d48);
  const blockFace=material(0x39475a), lamp=material(0xaed8cf), sill=material(0x9e9293), black=material(0x26263b);
  const horizon=hinge(root,0,-2.55,.03,.41), back=hinge(root,0,-1.86,.07,.47);
  for(const [x,width,h] of [[-4.54,.75,2.24],[-3.7,.79,1.81],[-2.67,1.08,2.69],[-1.67,.95,2.11],[-.54,1.25,2.84],[.63,1.01,1.96],[1.61,.89,2.18],[2.57,1.0,2.65],[3.52,.77,1.96],[4.42,.89,2.29]]){
    box(horizon.pivot,width,h,.19,deep,x,h/2,-.06);
    for(let i=0;i<3;i++)box(horizon.pivot,width*.56,.061,.031,i%2?lamp:glass,x,h-.38-i*.31,.054);
  }
  for(const [x,w,h] of [[-4.23,1.44,1.72],[-2.61,1.62,2.02],[.05,1.07,1.51],[3.12,1.23,1.82]]){
    polygon(back.pivot,[[-w*.5,0],[-w*.5,h-.19],[-w*.25,h],[w*.35,h],[w*.5,h-.20],[w*.5,0]],.33,[blockFace,cutEdge],x,0,-.27,.012);
    for(const dx of [-.31,.24])box(back.pivot,w*.22,.51,.05,glass,x+dx,h-.62,.09);
    box(back.pivot,w,.059,.09,sill,x,h*.41,.064);
  }
  for(let i=0;i<strips.length;i++)box(rows.pivot,.33,.085,.043,material(strips[i]),-.66+i*.34,.129,0);
  box(rows.pivot,1.90,.18,.05,cutEdge,0,.09,-.028);

  const wall=hinge(root,0,-.68,.22,.66);
  const windows=[];
  for(const direction of [-1,1]){
    const frame=group(wall.pivot,direction*.16,0,0);
    const width=1.99,center=direction*width/2;
    for(const x of [0,direction*width])box(frame,.13,2.36,.21,concrete,x,1.18,0);
    for(const y of [.13,1.33,2.24])box(frame,2.02,.14,.24,cutEdge,center,y,0);
    box(frame,1.86,2.08,.038,material(0x91c9c9,{transparent:true,opacity:.20,depthWrite:false}),center,1.19,-.043);
    windows.push(frame);
  }
  const figure=hinge(root,-1.58,.15,.34,.72);
  polygon(figure.pivot,[[-.29,0],[-.28,.58],[-.48,.95],[-.37,1.31],[-.11,1.43],[.03,1.67],[.22,1.65],[.30,1.44],[.43,1.23],[.29,.65],[.24,.03],[.08,.02],[.05,.60],[-.12,.64],[-.14,0]],.146,[black,glass],0,0,-.099,.008);
  const reflection=box(root,2.16,.018,.24,material(0x95b2bb,{transparent:true,opacity:.28,depthWrite:false}),.45,.054,1.95);
  const fold=hinge(root,1.30,.42,.45,.84);
  fold.pivot.scale.setScalar(.80);
  const halves=[group(fold.pivot),group(fold.pivot)];
  const shapes=[
    [[0,2.64],[-.62,3.17],[-1.48,3.15],[-2.14,2.52],[-2.0,1.67],[-1.37,.93],[0,.08],[-.25,.85],[.11,1.4],[-.12,2.0]],
    [[0,2.64],[.68,3.1],[1.59,3.04],[2.12,2.38],[1.84,1.48],[1.24,.82],[0,.08],[-.25,.85],[.11,1.4],[-.12,2.0]]
  ];
  shapes.forEach((shape,i)=>{
    polygon(halves[i],shape,.28,[material(i?0xa22436:0xc73d46),material(i?0x5c2635:0x782f40)],0,0,-.247,.008);
    const ridge=material(i?0xdc5558:0xed7171);
    const edge=i?[[0,2.64],[.68,3.1],[1.59,3.04],[1.38,2.75],[.61,2.64],[-.12,2.0]]:[[0,2.64],[-.62,3.17],[-1.48,3.15],[-1.79,2.73],[-.76,2.82],[-.12,2.0]];
    polygon(halves[i],edge,.012,ridge,0,0,.047);
    const crimp=i?[[.06,.07],[1.2,.85],[1.87,1.48],[2.11,2.35],[1.44,1.63],[.76,1.33]]:[[0,.07],[-1.41,.93],[-2.04,1.67],[-1.89,2.49],[-1.46,1.65],[-.63,1.02]];
    polygon(halves[i],crimp,.008,material(i?0x671a29:0x9c2637),0,0,.052);
    polygon(halves[i],i?[[.68,3.1],[1.38,2.75],[1.82,2.54],[1.58,2.85]]:[[-1.45,3.05],[-1.79,2.73],[-1.28,2.9],[-.72,2.91]],.006,material(0xff9893),0,0,.055);
  });
  const crease=polygon(fold.pivot,[[0,.14],[-.22,.86],[.05,1.39],[-.10,2.01],[0,2.58],[.25,2.0],[.20,1.39],[.19,.86]],.044,material(0x6d2d43),0,0,-.155,.007);
  const debris=group(root);
  const tornEdge=material(0x712c3d);
  const paperColors=[
    [0xc73d46,0xe36761,0xaf3347,0x9c2637].map(color=>material(color)),
    [0xa22436,0xd64e53,0x8e2336,0x671a29].map(color=>material(color))
  ];
  const fragments=shapes.flatMap((shape,side)=>
    T.ShapeUtils.triangulateShape(shape.map(([x,y])=>new T.Vector2(x,y)),[]).map((indices,i)=>{
      const triangle=indices.map(index=>shape[index]);
      const x=(triangle[0][0]+triangle[1][0]+triangle[2][0])/3;
      const y=(triangle[0][1]+triangle[1][1]+triangle[2][1])/3;
      const piece=polygon(debris,triangle.map(([px,py])=>[px-x,py-y]),.22,[paperColors[side][i%4],tornEdge],0,0,-.11,.007);
      const slot=i%4,row=Math.floor(i/4);
      const landing=new T.Vector3(.44+1.32*side+.25*slot+.11*row,.143+.026*(i%3),.49+.91*row+.22*((i*3)%4));
      const settled=new T.Quaternion().setFromEuler(new T.Euler(-half,0,(side?-.42:.31)+.29*(i%4)));
      return {piece,side,center:new T.Vector3(x,y,-.10),landing,settled,delay:.105+.025*(i%4)};
    })
  );
  const start=new T.Vector3(),spin=new T.Quaternion(),spinAngle=new T.Euler(),pieceBounds=new T.Box3();
  const pose=join(rows.pose,horizon.pose,back.pose,wall.pose,figure.pose,fold.pose,t=>{
    const wings=ease(.25,.67,t),open=ease(.51,.86,t),deflate=ease(.82,1,t);
    windows.forEach((frame,i)=>{frame.rotation.y=(i?1:-1)*(.05+.78*wings)});
    halves.forEach((leaf,i)=>{
      const sign=i?1:-1;
      leaf.rotation.y=sign*(1.24-.98*open+.19*deflate);
      leaf.position.x=sign*.11*open;
      leaf.rotation.z=sign*.046*deflate;
    });
    crease.scale.x=.55+.45*open;
    fold.pivot.scale.y=.80-.075*deflate;
    reflection.material.opacity=.28*ease(.30,.64,t);
  });
  return (t,effect=0,phase=0)=>{
    pose(t);
    const broken=phase>.105;
    halves.forEach(leaf=>{leaf.visible=!broken});
    crease.visible=!broken;
    debris.visible=broken;
    if(!broken)return;
    fold.pivot.updateMatrix();
    halves.forEach(leaf=>leaf.updateMatrix());
    for(const {piece,side,center,landing,settled,delay} of fragments){
      const travel=ease(delay,.78+delay,phase);
      const air=4*travel*(1-travel);
      const leaf=halves[side];
      start.copy(center).applyMatrix4(leaf.matrix).applyMatrix4(fold.pivot.matrix);
      piece.position.copy(start).lerp(landing,travel);
      const spread=ease(.105,.21,phase)*(1-travel);
      piece.position.x+=(side===0?-.33:.40)*spread;
      piece.position.y+=.14*spread+.24*air;
      piece.position.z+=.28*spread+.35*air;
      piece.quaternion.copy(fold.pivot.quaternion).multiply(leaf.quaternion).slerp(settled,travel);
      spin.setFromEuler(spinAngle.set(.66*air,(side===0?-.82:1.04)*air,.42*air));
      piece.quaternion.multiply(spin);
      piece.scale.setScalar(.725);
      piece.updateMatrix();
      if(!piece.geometry.boundingBox)piece.geometry.computeBoundingBox();
      pieceBounds.copy(piece.geometry.boundingBox).applyMatrix4(piece.matrix);
      piece.position.y+=Math.max(0,.045-pieceBounds.min.y);
    }
  };
}

function dancerTexture(){
  return texture(240,360,(ctx)=>{
    ctx.fillStyle='#1b151b';ctx.strokeStyle='#211721';ctx.lineCap='round';ctx.lineWidth=12;
    ctx.beginPath();ctx.arc(120,56,18,0,2*Math.PI);ctx.fill();ctx.beginPath();ctx.arc(127,36,8,0,2*Math.PI);ctx.fill();
    ctx.beginPath();ctx.moveTo(116,78);ctx.bezierCurveTo(94,90,97,118,109,144);ctx.lineTo(120,167);ctx.lineTo(136,151);ctx.bezierCurveTo(143,120,142,94,125,80);ctx.fill();
    [[109,111,73,91,47,45],[134,110,167,83,178,36],[122,178,121,224,118,328],[133,177,157,221,181,298]].forEach(([a,b,c,d,e,f])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.quadraticCurveTo(c,d,e,f);ctx.stroke()});
    ctx.beginPath();ctx.moveTo(112,136);ctx.bezierCurveTo(84,144,50,151,25,183);ctx.bezierCurveTo(70,202,175,198,215,181);ctx.bezierCurveTo(175,149,145,143,127,134);ctx.fill();
    ctx.strokeStyle='#553740';ctx.lineWidth=1.6;
    for(let i=0;i<15;i++){ctx.beginPath();ctx.moveTo(119,146);ctx.lineTo(32+i*12,181+Math.sin(i*.64)*3);ctx.stroke()}
  });
}
function fantasy(root){
  const red=material(0x871b29),gold=material(0xe7ad5a),liner=material(0xf8d898),black=material(0x1b1520),ivory=material(0xf2e9d3);
  const backdrop=hinge(root,0,-2.35,.02,.55);
  box(backdrop.pivot,8.77,3.2,.24,black,0,1.59,-.127);
  box(backdrop.pivot,8.7,3.18,.15,red,0,1.59,-.036);
  const printRoom=texture(800,340,(ctx,w,h)=>{
    const light=ctx.createRadialGradient(400,149,5,400,170,510);light.addColorStop(0,'#c84e44');light.addColorStop(1,'#4b1727');ctx.fillStyle=light;ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#bd804f';ctx.lineWidth=2;
    for(let i=0;i<9;i++){ctx.strokeRect(24+i*19,18+i*13,w-48-i*38,h-36-i*26)}
    grain(ctx,w,h,33,34000,.6);
  });
  print(backdrop.pivot,8.66,3.14,printRoom,0,1.59,.043);
  const frame=hinge(root,0,-1.1,.14,.67);
  for(const x of [-3.36,3.36]){
    box(frame.pivot,.38,3.12,.39,red,x,1.55,-.11);
    box(frame.pivot,.29,3.12,.22,gold,x,1.55);
    box(frame.pivot,.077,3.12,.039,liner,x+Math.sign(x)*.071,1.55,.12);
    box(frame.pivot,.54,.25,.55,red,x,.14,-.08);
  }
  box(frame.pivot,7.02,.41,.35,red,0,3.14,-.073);
  box(frame.pivot,6.96,.28,.22,gold,0,3.14);
  box(frame.pivot,6.43,.065,.033,liner,0,3.04,.128);
  const pianoLeaf=hinge(root,-1.28,.38,.27,.72);
  const piano=group(pianoLeaf.pivot);
  for(const [x,z] of [[-.65,-.23],[.54,-.15],[-.62,.38],[.58,.36]])box(piano,.075,.55,.075,black,x,.30,z);
  polygon(piano,[[-.78,.55],[.61,.55],[.94,.76],[.55,1.02],[-.76,.91]],.75,black,-.04,0,-.41);
  const lid=group(piano,-.78,.94,-.34);box(lid,1.56,.05,.83,black,.78,0,.4);
  box(piano,1.24,.11,.28,ivory,-.08,.606,.47);
  for(let i=0;i<11;i++)box(piano,.038,.02,.15,black,-.60+i*.098,.674,.43);
  const dancers=dancerTexture(),dancerHinges=[];
  for(let i=0;i<5;i++){
    const leaf=hinge(root,-4.04+i*1.89,.74+(i===2?-.42:Math.abs(2-i)*.10),.31+i*.035,.77+i*.043);
    const d=print(leaf.pivot,1.13,1.7,dancers,0,.85,.03);d.scale.x=i%2?-1:1;d.castShadow=true;
    dancerHinges.push(leaf);
  }
  const phoenix=hinge(root,0,-1.76,.46,.80);
  const firePaper=material(0xb34938),copper=material(0xd17b49),amber=material(0xf0bb72),featherEdge=material(0x713644);
  const body=group(phoenix.pivot,0,2.18,.07);
  polygon(body,[[0,-.69],[-.19,-.17],[-.40,.22],[-.16,.68],[.08,.83],[.20,1.12],[.40,1.12],[.47,.95],[.33,.91],[.22,.61],[.23,.20],[.16,-.17]],.105,[copper,featherEdge],0,0,-.07,.010);
  const feathers=[];
  for(const direction of [-1,1]){
    for(let i=0;i<7;i++){
      const mount=group(body,direction*.15,.46,-i*.048-.12);
      mount.scale.x=direction;
      const length=2.65-i*.19;
      polygon(mount,[[0,0],[length*.22,.12],[length*.70,.18],[length,.29],[length*.85,.015],[length*.62,-.19],[length*.26,-.16]],.10,[i%3===1?copper:firePaper,featherEdge],0,0,0,.009);
      polygon(mount,[[.11,.012],[length*.76,.12],[length*.94,.25],[length*.73,.062],[length*.29,-.040]],.017,amber,0,0,.112);
      feathers.push({mount,index:i,direction});
    }
  }
  const looseFeathers=group(root);
  const fallingFeathers=[[-.36,-.63,.39],[.41,.25,.44],[.87,1.43,.49]].map(([x,landingX,delay],i)=>{
    const piece=polygon(looseFeathers,[[0,-.23],[-.083,-.09],[-.095,.087],[-.044,.23],[.052,.15],[.075,.004],[.045,-.13]],
      .019,[i===1?amber:copper,featherEdge],0,0,-.009,.004);
    return {piece,x,landingX,delay};
  });
  return (t,effect=0,phase=0)=>{
    backdrop.pose(t);
    frame.pose(t);
    pianoLeaf.pose(t);
    phoenix.pose(t);
    const spread=ease(.64,1,t);
    const flight=ease(.33,.92,phase),distance=ease(.62,.98,phase);
    const flap=ease(.13,.31,phase)-1.54*ease(.31,.49,phase)+.54*ease(.49,.66,phase);
    body.position.set(.88*flight,1.53+1.51*spread+1.06*flight,.07-.62*flight);
    body.rotation.z=-.17*flight;
    body.scale.setScalar(1-.97*distance);
    body.visible=phase<.98;
    feathers.forEach(({mount,index,direction})=>{
      mount.rotation.z=direction*(-1.36+spread*(1.98-.159*index)+(.76-.047*index)*flap);
      mount.rotation.y=direction*(.22*(1-spread)+.36*flight);
    });
    dancerHinges.forEach((leaf,i)=>{
      leaf.pose(t);
      const bow=ease(.16+i*.058,.50+i*.058,phase);
      leaf.pivot.rotation.x+=(half-leaf.pivot.rotation.x)*.73*bow;
    });
    lid.rotation.z=.46*ease(.57,.96,t)*(1-ease(.04,.39,phase));
    looseFeathers.visible=phase>.39&&phase<1;
    if(looseFeathers.visible)fallingFeathers.forEach(({piece,x,landingX,delay},i)=>{
      const fall=ease(delay,.95+i*.02,phase);
      piece.visible=phase>delay;
      piece.position.set(x+(landingX-x)*fall+.17*Math.sin(fall*7+i)*fall,3.87-(3.39-.10*i)*fall,-1.39+2.42*fall);
      piece.rotation.set(.23+1.6*fall,1.5*fall,-.32+i*.3+fall*(i%2?-2.3:1.8));
      piece.scale.setScalar(ease(delay,delay+.09,phase)*(1-ease(.91,1,phase)));
    });
  };
}

function compactDisc(){
  return texture(700,700,(ctx,w)=>{
    const mid=w/2,colors=['#b2bedb','#e2e0ca','#a9a9d3','#f5d19c','#94c5bf','#d3ddd5','#b0accb','#7893a0'];
    const gradient=ctx.createConicGradient(.5,mid,mid);
    colors.concat(colors[0]).forEach((c,i)=>gradient.addColorStop(i/colors.length,c));
    ctx.fillStyle=gradient;ctx.fillRect(0,0,w,w);
    for(let r=41;r<351;r+=2.1){ctx.strokeStyle=r%6<3?'#ebe8dd55':'#39425c29';ctx.beginPath();ctx.arc(mid,mid,r,0,Math.PI*2);ctx.stroke()}
    ctx.strokeStyle='#fbf2d7';ctx.lineWidth=6;ctx.beginPath();ctx.arc(mid,mid,337,0,Math.PI*2);ctx.stroke();
    ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(mid,mid,47,0,Math.PI*2);ctx.fill();
  });
}

function yeezus(root){
  const spread=root;
  root=group(spread,-2.37,.012,.50);
  root.scale.setScalar(.70);root.rotation.y=.12;
  const plastic=material(0x777783),edge=material(0xc3c5ce,{metalness:.15,roughness:.38});
  box(root,5.42,.23,4.62,plastic,-.1,.123,.23);
  box(root,5.39,.047,4.58,edge,-.1,.25,.23);
  box(root,5.23,.07,4.44,material(0x303137),-.1,.286,.23);
  const disc=group(root,-.34,.324,.25);
  disk(disc,1.91,.055,edge);disk(disc,.27,.071,material(0x494a53));
  const cd=compactDisc(),label=print(disc,3.82,3.82,cd,0,.033,0,true);
  // The cylinder receives the rainbow finish; the paper label uses the circular cut as alpha.
  const cnv=cd.image,ctx=cnv.getContext('2d');
  ctx.globalCompositeOperation='destination-in';ctx.beginPath();ctx.arc(350,350,349,0,Math.PI*2);ctx.fill();cd.needsUpdate=true;
  const lid=hinge(root,-.10,-2.05,.18,.88,half);
  lid.pivot.position.y=.42;
  const acrylic=material(0xb4c3d8,{transparent:true,opacity:.22,roughness:.22,depthWrite:false,side:T.DoubleSide});
  box(lid.pivot,5.42,4.58,.076,acrylic,0,2.29);
  for(const x of [-2.7,2.7])box(lid.pivot,.069,4.58,.126,edge,x,2.29);
  for(const y of [0,4.57])box(lid.pivot,5.41,.070,.118,edge,0,y);
  for(const x of [-2.62,2.62]){box(lid.pivot,.091,.66,.127,plastic,x,.45);box(lid.pivot,.091,.66,.127,plastic,x,4.05)}
  const tape=material(0xe83a27,{roughness:.79});
  box(lid.pivot,1.12,.82,.010,tape,1.95,2.51,.043);
  const mountain=hinge(spread,1.67,-1.86,.27,.79);
  const charcoal=material(0x4a4c5a),basalt=material(0x777c89),stoneEdge=material(0xaaa3a3),shade=material(0x302e39),ice=material(0xaaaeb5);
  const ridge=[[-2.43,0],[-2.02,.65],[-1.48,1.1],[-.97,2.24],[-.51,2.55],[-.19,3.34],[.11,3.34],[.17,3.07],[.56,2.95],[1.03,2.07],[1.57,1.25],[2.36,0]];
  polygon(mountain.pivot,ridge,.34,[charcoal,stoneEdge],0,0,-.26,.019);
  polygon(mountain.pivot,[[-.11,3.29],[-.78,1.37],[-.88,.53],[-.50,.78],[-.16,.42],[.28,.87],[.30,1.54],[.58,2.68],[.17,3.07]],.09,basalt,0,0,.094,.005);
  const slopes=[group(mountain.pivot,-.39,0,.13),group(mountain.pivot,.52,0,.13)];
  polygon(slopes[0],[[0,0],[-2.0,0],[-1.53,.38],[-1.11,1.21],[-.71,1.30],[-.43,2.23],[.06,1.90],[.54,.65]],.19,[shade,stoneEdge],0,0,-.105,.012);
  polygon(slopes[1],[[0,0],[-.50,.65],[-.47,2.10],[.04,2.70],[.45,2.11],[.68,1.71],[1.44,1.10],[1.93,0]],.27,[basalt,stoneEdge],0,0,-.17,.012);
  polygon(mountain.pivot,[[-.05,3.32],[-.32,2.63],[-.69,2.05],[-.21,2.32],[.06,2.75],[.38,2.69],[.53,2.92],[.17,3.07]],.026,ice,0,0,.124,.006);
  const performer=group(mountain.pivot,-.044,3.333,.021);
  performer.scale.setScalar(.76);
  polygon(performer,[[-.13,0],[-.09,.38],[-.19,.49],[-.08,.68],[-.06,.82],[.10,.84],[.14,.66],[.20,.48],[.14,.32],[.15,0],[.04,0],[0,.31],[-.035,0]],.064,material(0x211e26),0,0,-.016);

  const sky=hinge(spread,1.84,-2.56,.14,.66);
  const silk=texture(448,448,(ctx,w,h)=>{
    ctx.beginPath();ctx.arc(w/2,h/2,w*.492,0,2*Math.PI);ctx.clip();
    const skyGradient=ctx.createLinearGradient(0,0,0,h);
    for(const [pos,color] of [[0,'#525968'],[.30,'#8994a6'],[.61,'#d8dce0'],[1,'#9e98a5']])skyGradient.addColorStop(pos,color);
    ctx.fillStyle=skyGradient;ctx.fillRect(0,0,w,h);
    for(let i=0;i<24;i++){
      const x=((i*113)%521)-40,y=134+((i*59)%241);
      ctx.fillStyle=i%3===0?'#f6f1eb2b':'#43485627';
      ctx.beginPath();ctx.ellipse(x,y,40+(i%6)*9,5+(i%5)*3,-.12,0,2*Math.PI);ctx.fill();
    }
    paperFibre(ctx,w,h,607,1);
  });
  for(const x of [-.53,.56])box(sky.pivot,.053,3.48,.11,shade,x,1.73,-.08);
  const screen=group(sky.pivot,0,3.43,-.032);
  screen.rotation.x=-.86;
  const shell=disk(screen,1.20,.102,shade,0,0,-.023);
  shell.rotation.x=half;
  const rim=disk(screen,1.17,.034,ice,0,0,.04);
  rim.rotation.x=half;
  const projection=print(screen,2.29,2.29,silk,0,0,.059,false,true);
  const blackSun=mesh(screen,new T.CircleGeometry(1.10,64),new T.MeshBasicMaterial({color:0x0b0e16}),0,0,.078);
  blackSun.castShadow=false;
  const halo=new T.MeshBasicMaterial({color:0xdce9ff,transparent:true,opacity:0,depthWrite:false});
  const corona=mesh(screen,new T.RingGeometry(1.098,1.151,64),halo,0,0,.082);

  const runway=hinge(spread,1.41,-1.18,.57,.92);
  const thrust=[[-.68,0],[.52,0],[1.08,1.72],[1.34,1.80],[.86,2.45],[-.14,1.82],[.17,1.71]];
  polygon(runway.pivot,thrust,.084,shade,0,0,-.044);
  polygon(runway.pivot,[[-.04,.05],[.018,.05],[.63,2.21],[.588,2.16]],.016,basalt,0,0,-.053);
  const robe=material(0xe8e4df),robeEdge=material(0x8e8993),foldShade=material(0xb9b3be),face=material(0xa77862),hair=material(0x493642);
  const garments=[[-.23,0],[-.20,.24],[-.15,.44],[-.22,.48],[-.22,.65],[-.15,.75],[-.08,.79],[.09,.79],[.17,.75],[.24,.63],[.18,.44],[.14,.47],[.19,.23],[.25,.015],[.11,-.015],[-.06,.01]];
  const circleX=2.10,circleZ=.42,walkerCount=8;
  const walkers=[];
  for(let i=0;i<walkerCount;i++){
    const angle=(i+.5)*2*Math.PI/walkerCount;
    const side=Math.sin(angle),depth=Math.cos(angle);
    const walker=hinge(spread,circleX+1.13*side,circleZ+.94*depth,.53,.91);
    walker.pivot.rotation.y=-.46*side;
    walker.pivot.scale.setScalar(.82-.12*depth);
    polygon(walker.pivot,garments,.079,[robe,robeEdge],0,0,-.044,.007);
    polygon(walker.pivot,[[-.14,.014],[-.096,.248],[-.029,.57],[.023,.61],[.0,.26],[.05,.008]],.019,foldShade,0,0,.043);
    const head=disk(walker.pivot,.103,.079,robeEdge,0,.802,.008,24);
    head.rotation.x=half;
    const veil=disk(walker.pivot,.094,.025,robe,0,.816,.063,24);
    veil.rotation.x=half;
    walkers.push(walker);
  }
  const appearance=hinge(spread,circleX,circleZ,.59,.97);
  const actor=group(appearance.pivot,0,.064,0);
  polygon(actor,[[-.34,.017],[-.26,.32],[-.18,.69],[-.27,.53],[-.44,.65],[-.36,.79],[-.24,.70],[-.16,.95],[-.06,1.04],[.12,1.01],[.24,.92],[.31,.68],[.43,.73],[.48,.63],[.28,.49],[.17,.64],[.25,.29],[.34,.016],[.09,-.02],[-.08,.012]],.106,[robe,robeEdge],0,0,-.038,.014);
  polygon(actor,[[-.24,.027],[-.133,.34],[-.068,.70],[.015,.92],[.098,.92],[.030,.62],[-.018,.31],[.023,.02]],.020,foldShade,0,0,.081);
  polygon(actor,[[-.148,.95],[-.156,1.136],[-.113,1.282],[-.015,1.303],[.102,1.26],[.156,1.139],[.175,.945],[.077,.983],[-.042,.964]],.067,hair,0,0,.024,.008);
  polygon(actor,[[-.087,1.119],[-.077,1.232],[.002,1.260],[.084,1.208],[.104,1.140],[.055,1.076],[-.043,1.070]],.035,face,0,0,.095,.005);
  polygon(actor,[[-.090,1.116],[-.037,1.106],[.007,1.087],[.102,1.137],[.070,1.035],[.012,1.002],[-.056,1.029]],.018,hair,0,0,.138);

  return (t,effect=0,phase=0)=>{
    sky.pose(t);
    mountain.pose(t);
    appearance.pose(t);
    const reveal=ease(.15,.78,t),rock=ease(.32,.88,t);
    lid.pivot.rotation.x=half-1.15*reveal;
    label.rotation.z=.44*reveal;
    slopes[0].rotation.y=-.96*rock;slopes[1].rotation.y=.83*rock;
    runway.pivot.rotation.x=half+(1-ease(.57,.92,t))*.85;
    runway.pivot.position.y=.091;
    const eclipse=ease(.06,.69,phase);
    const blackout=ease(.77,1,phase);
    blackSun.visible=eclipse>.001;
    blackSun.scale.setScalar(eclipse);
    blackSun.position.x=1.10*(1-eclipse);
    projection.material.color.setScalar(1-.94*blackout);
    halo.opacity=ease(.42,.73,phase)*(1-blackout);
    corona.visible=halo.opacity>.001;
    for(const walker of walkers){
      walker.pose(t);
      const delay=.37-.14*Math.abs(walker.pivot.position.x-circleX)/1.13;
      const bow=ease(delay,delay+.34,phase);
      walker.pivot.rotation.x+=(half-walker.pivot.rotation.x)*.79*bow;
    }
  };
}

function pabloPanel(i){
  return texture(540,450,(ctx,w,h)=>{
    ctx.fillStyle=['#f59963','#e98751','#f89963','#e18855','#f69b66'][i];ctx.fillRect(0,0,w,h);
    const dark='#241a18';
    const titles=['THE LIFE OF PABLO','THE LIFE OF PABLO','WHICH / ONE','THE LIFE OF PABLO','WHICH / ONE'];
    for(let j=0;j<7;j++){const size=i===2?53:49;word(ctx,titles[i],21+(j%3)*4,68+j*50,size,dark,'Arial',900)}
    if(i===0||i===2||i===4){
      const x=i===4?40:265,y=i===2?120:247;
      ctx.fillStyle='#eed6ba';ctx.fillRect(x,y,226,148);ctx.fillStyle='#8d8074';ctx.fillRect(x+8,y+8,210,132);
      ctx.fillStyle='#4d5351';ctx.fillRect(x+8,y+94,210,46);
      for(let n=0;n<5;n++){const cx=x+41+n*34,cy=y+54+(n%2)*8;ctx.fillStyle='#3f3933';ctx.beginPath();ctx.arc(cx,cy,10,0,2*Math.PI);ctx.fill();ctx.fillStyle=n===2?'#eee3cd':'#423d39';ctx.beginPath();ctx.moveTo(cx-8,cy+8);ctx.lineTo(cx+9,cy+8);ctx.lineTo(cx+19,y+117);ctx.lineTo(cx-20,y+117);ctx.fill()}
    }
    grain(ctx,w,h,64+i,22000,.42);
  });
}
function pabloPerformer(root){
  const stand=group(root,-2.91,.038,.12);
  const figure=hinge(stand,0,0,.38,.89);
  const pose=figure.pivot;
  pose.scale.setScalar(.39);
  pose.rotation.y=.05;
  const trouser=material(0x302824),seam=material(0x51403c);
  const red=material(0xb44d44),redSide=material(0x753731),redLight=material(0xd16e5c);
  const skin=material(0xa96d51),skinShade=material(0x774633),skinLight=material(0xc48968);
  const beard=material(0x3f2926),cap=material(0x302b2a),capHit=material(0x65605c);
  const gold=material(0xdbad71,{metalness:.29,roughness:.46});
  const riser=group(stand);
  const stepSide=material(0x51413c),stepTop=material(0x72574a);
  box(riser,.65,.098,.53,stepSide,0,.049,.07);
  box(riser,.57,.109,.39,stepSide,0,.152,-.015);
  box(riser,.58,.018,.40,stepTop,0,.216,-.015);
  polygon(pose,[[-.36,.95],[-.30,.54],[-.32,.10],[-.095,.10],[-.033,.58],[.06,.65],[.115,.14],[.33,.14],[.36,.55],[.38,.95]],.16,[trouser,seam],0,0,-.09,.012);
  for(const [x,z] of [[-.23,.035],[.22,.005]]){
    box(pose,.245,.112,.36,cap,x,.064,z);
    box(pose,.254,.037,.37,capHit,x,.020,z);
  }
  polygon(pose,[[-.40,.84],[-.39,1.08],[-.44,1.30],[-.51,1.51],[-.35,1.62],[-.19,1.66],[-.12,1.57],[.13,1.57],[.21,1.64],[.38,1.61],[.48,1.52],[.41,1.29],[.39,1.05],[.42,.83],[.18,.78],[-.11,.80]],.15,[red,redSide],0,0,-.058,.014);
  polygon(pose,[[-.38,1.48],[-.26,1.42],[-.30,1.16],[-.14,.93],[-.26,1.03],[-.38,1.19]],.018,redSide,0,0,.097);
  polygon(pose,[[.38,1.49],[.23,1.43],[.18,1.18],[.13,1.15],[.27,1.28]],.014,redLight,0,0,.100);
  polygon(pose,[[-.18,1.61],[-.11,1.55],[.03,1.51],[.17,1.54],[.22,1.62],[.18,1.59],[.08,1.56],[-.05,1.57]],.029,redSide,0,0,.096);
  const chestMark=texture(160,112,(ctx,w)=>{
    ctx.textAlign='center';
    ['I FEEL','LIKE','PABLO'].forEach((line,i)=>word(ctx,line,w/2,28+i*33,26,'#e6b478','Georgia',700));
  });
  print(pose,.20,.14,chestMark,.225,1.31,.119);

  const sleeve=[[.32,1.57],[.47,1.66],[.61,1.74],[.72,1.98],[.79,2.24],[.96,2.25],[.98,2.06],[.94,1.83],[.86,1.66],[.73,1.49],[.53,1.33],[.40,1.31]];
  const openHand=[[-.054,0],[-.084,.082],[-.142,.164],[-.149,.197],[-.119,.206],[-.078,.153],[-.10,.280],[-.094,.315],[-.072,.311],[-.033,.202],[-.045,.337],[-.033,.367],[-.010,.363],[.009,.233],[.020,.350],[.033,.367],[.055,.354],[.061,.226],[.096,.313],[.120,.310],[.125,.290],[.091,.156],[.071,.088],[.055,0]];
  for(const side of [-1,1]){
    const arm=group(pose,side===1?.018:-.012,0,-.029);
    arm.scale.x=side;
    arm.rotation.z=side===1?-.033:-.074;
    polygon(arm,sleeve,.130,[red,redSide],0,0,-.036,.012);
    polygon(arm,[[.47,1.57],[.62,1.69],[.74,1.99],[.80,2.23],[.835,2.21],[.80,1.99],[.71,1.73],[.58,1.60]],.016,redLight,0,0,.098);
    polygon(arm,[[.778,2.196],[.96,2.207],[.968,2.274],[.792,2.278]],.035,redSide,0,0,.095,.004);
    const hand=group(arm,.88,2.251,.069);
    hand.rotation.z=side===1?-.09:.06;
    polygon(hand,openHand,.067,[skin,skinShade],0,0,0,.007);
    polygon(hand,[[-.049,.121],[-.019,.138],[.047,.126],[.014,.119],[-.025,.124]],.008,skinShade,0,0,.071);
    if(side===1)box(hand,.116,.033,.084,gold,0,.024,.039);
  }
  const head=group(pose,-.024,1.56,.052);
  head.rotation.set(.02,-.13,.036);
  polygon(head,[[-.12,-.12],[-.13,.07],[.12,.065],[.14,-.11],[.06,-.16],[-.051,-.15]],.138,skinShade,0,0,-.05,.008);
  polygon(head,[[-.213,.30],[-.205,.44],[-.16,.51],[.08,.52],[.19,.46],[.223,.35],[.192,.18],[.153,.086],[.073,.013],[-.045,.010],[-.152,.084],[-.198,.18]],.158,[skin,skinShade],0,0,-.066,.018);
  polygon(head,[[-.214,.313],[-.241,.289],[-.229,.206],[-.188,.195],[-.185,.276]],.054,skinShade,0,0,.012,.01);
  polygon(head,[[.19,.312],[.223,.306],[.231,.272],[.202,.214],[.181,.203]],.063,skinLight,0,0,.009,.01);
  polygon(head,[[-.185,.209],[-.131,.178],[-.068,.139],[-.015,.152],[.054,.141],[.114,.155],[.178,.208],[.161,.094],[.073,.029],[-.04,.015],[-.112,.053],[-.161,.091]],.022,beard,0,0,.095,.005);
  polygon(head,[[-.07,.14],[-.022,.124],[.015,.129],[.055,.147],[.026,.101],[-.036,.099]],.012,skinLight,0,0,.119);
  polygon(head,[[.019,.316],[.058,.233],[.034,.207],[-.016,.215],[-.02,.235],[.004,.244]],.034,skinLight,0,0,.101,.004);
  for(const x of [-.119,.094]){
    polygon(head,[[-.045,.306],[.027,.302],[.045,.319],[.005,.315],[-.035,.319]],.012,beard,x,0,.104);
    polygon(head,[[-.051,.344],[-.018,.361],[.041,.345],[.028,.332],[-.023,.344]],.011,skinShade,x,0,.101);
  }
  polygon(head,[[-.223,.438],[-.207,.53],[-.143,.608],[-.049,.645],[.070,.639],[.170,.587],[.221,.505],[.228,.436],[.112,.472],[-.044,.49],[-.15,.461]],.210,[cap,capHit],0,0,-.118,.013);
  polygon(head,[[-.206,.454],[-.141,.49],[-.03,.515],[.113,.504],[.249,.458],[.277,.423],[.235,.409],[.107,.451],[-.031,.466],[-.130,.452],[-.211,.424]],.133,cap,0,0,.053,.008);
  polygon(head,[[-.178,.546],[-.107,.604],[-.019,.624],[.032,.619],[-.069,.588],[-.128,.556]],.014,capHit,0,0,.097);
  const focus=group(head,0,.27,.13);
  return {focus,pose(t){
    figure.pose(t);
    riser.scale.y=.08+.92*ease(.26,.75,t);
    pose.position.y=.225*riser.scale.y;
  }};
}

function pabloSpotlight(root,face){
  const lamp=new T.SpotLight(0xffddb0,0,6,.23,.65,2);
  lamp.position.set(-2.20,3.10,1.32);
  root.add(lamp,lamp.target);
  const shaft=group(root);
  const vertical=new T.Vector3(0,1,0),direction=new T.Vector3();
  const beam=paperBeam(shaft,vertical,new T.Vector3(),.64,0xffdda9,0);
  return (t,intensity=0,phase=0)=>{
    const light=intensity*ease(.61,.99,t);
    shaft.visible=lamp.visible=light>.002;
    lamp.intensity=22*light;
    beam.value=.36*light;
    if(!lamp.visible)return;
    const lock=ease(.10,.60,phase);
    face.getWorldPosition(shaft.position);
    root.worldToLocal(shaft.position);
    shaft.position.x+=2.15*(1-lock);
    lamp.target.position.copy(shaft.position);
    shaft.position.z-=.18*lock;
    lamp.angle=.37-.17*lock;
    direction.subVectors(lamp.position,shaft.position);
    shaft.scale.set(1.25-.54*lock,direction.length(),1);
    shaft.quaternion.setFromUnitVectors(vertical,direction.normalize());
  };
}

function pabloDesk(root){
  const desk=group(root,-2.79,.035,1.41);
  desk.scale.set(.75,.58,.67);
  const tabletop=group(desk);
  const dark=material(0x30292d),edge=material(0x60515a),metal=material(0x8a8280,{metalness:.30});
  const keys=material(0x3e373c),screenGlass=material(0x292b35,{metalness:.12,roughness:.38});
  box(tabletop,2.72,.115,.98,dark);
  box(tabletop,2.73,.031,.99,edge,0,-.036);
  const laptop=group(tabletop,.21,.079,.030);
  box(laptop,1.05,.044,.63,metal,0,0,-.10);
  box(laptop,.90,.013,.24,keys,0,.026,-.094);
  for(let row=0;row<4;row++)for(let key=0;key<12;key++){
    box(laptop,.053,.009,.035,edge,-.379+key*.069,.034,-.181+row*.052);
  }
  box(laptop,.29,.011,.133,dark,0,.027,-.289);
  const lid=group(laptop,0,.023,.215);
  box(lid,1.047,.647,.038,metal,0,.322);
  box(lid,.962,.555,.012,screenGlass,0,.322,-.022);
  box(lid,.29,.006,.003,edge,0,.601,-.029);
  const lead=new T.CatmullRomCurve3([
    new T.Vector3(.73,.083,-.16),new T.Vector3(1.05,.073,-.17),
    new T.Vector3(1.21,.067,.05),new T.Vector3(1.37,.004,.25),
    new T.Vector3(1.38,-.12,.26)
  ]);
  mesh(tabletop,new T.TubeGeometry(lead,20,.013,6,false),dark);
  const legs=[];
  for(const x of [-1.03,1.03])for(const side of [-1,1]){
    legs.push({x:x+side*.038,side,leg:box(desk,.056,1,.060,edge)});
  }
  const vertical=new T.Vector3(0,1,0),legLine=new T.Vector3();
  return t=>{
    const rise=ease(.43,.92,t);
    tabletop.position.y=.119+.760*rise;
    lid.rotation.x=-half+(half+.23)*ease(.62,.98,t);
    const top=tabletop.position.y-.063,bottom=.008;
    const foot=Math.sqrt(1.02**2-(top-bottom)**2)-.285;
    for(const {x,side,leg} of legs){
      leg.position.set(x,(top+bottom)*.5,side*(foot-.285)*.5);
      legLine.set(0,top-bottom,-side*(foot+.285));
      leg.scale.y=legLine.length();
      leg.quaternion.setFromUnitVectors(vertical,legLine.normalize());
    }
  };
}

function pablo(root){
  const back=hinge(root,0,-1.92,.13,.69);
  const strips=[],panelWidth=2.00,panelHeight=3.55;
  const panelAngles=[1,-.85,1,-.85,1];
  for(let i=0;i<panelAngles.length;i++){
    const panel=group(back.pivot);strips.push(panel);
    box(panel,panelWidth-.024,panelHeight,.27,material(i%2?0x9c5338:0xbe7147),panelWidth/2,panelHeight/2,-.141);
    box(panel,panelWidth-.046,panelHeight-.05,.065,material(i%2?0xd2784a:0xf3a56c),panelWidth/2,panelHeight/2,.008);
    print(panel,panelWidth-.094,panelHeight-.10,pabloPanel(i),panelWidth/2,panelHeight/2,.044);
  }
  const performer=pabloPerformer(root);
  const deskPose=pabloDesk(root);

  const crowd=hinge(root,1.76,-1.08,.34,.84);
  const stands=material(0x714633),standing=[material(0x946246),material(0x927660),material(0x853c48),material(0xbca679),material(0x593d48)];
  const silhouettes=[
    [[-.20,0],[-.15,.59],[-.30,.78],[-.30,1.04],[-.12,1.16],[-.10,1.38],[.10,1.39],[.15,1.16],[.33,1.05],[.27,.63],[.18,.58],[.21,0],[.03,0],[.013,.56],[-.044,0]],
    [[-.22,0],[-.24,.36],[-.22,.89],[-.12,1.03],[-.13,1.23],[.07,1.28],[.14,1.09],[.28,.94],[.34,.39],[.19,.34],[.15,0],[.001,0],[-.03,.39],[-.09,0]]
  ];
  const rows=[];
  for(let i=0;i<2;i++){
    const row=group(crowd.pivot,.10*i,.075+i*.09,.80-i*.71);
    box(row,5.42-i*.81,.063,.24,stands,0,-.052,-.041);
    const count=6-i;
    for(let j=0;j<count;j++){
      const shape=silhouettes[(i+j)%2];
      const figure=polygon(row,shape,.075,standing[(j+2*i)%5],(j-(count-1)/2)*.95,0,-.03+(j%2)*.09);
      figure.scale.setScalar(1.08*(.54+((i+j*2)%4)*.045));
      figure.rotation.y=-.20;
    }
    rows.push(row);
  }
  const curtain=hinge(root,1.76,-.12,.21,.63);
  const cloth=[material(0x877662),material(0x5c4e43),material(0x9f8d77)];
  const folds=[];
  for(let i=0;i<12;i++){
    const flap=group(curtain.pivot);folds.push(flap);
    polygon(flap,[[-.231,0],[-.231,1.08],[-.02,1.16],[.231,1.10],[.231,.04],[0,.075]],.057,[cloth[i%3],cloth[1]],0,0,-.033,.007);
  }
  const foreground=hinge(root,.68,.61,.43,.88);
  const noteMap=texture(420,80,(ctx,w)=>{
    ctx.fillStyle='#ee9b68';ctx.fillRect(0,0,w,80);
    ctx.textAlign='center';word(ctx,'WHICH / ONE',w/2,59,53,'#241916');
  });
  box(foreground.pivot,2.18,.34,.13,material(0xa75c37),0,.18,-.050);
  print(foreground.pivot,2.12,.30,noteMap,0,.18,.018);
  const spotlight=pabloSpotlight(root,performer.focus);
  const pose=join(back.pose,performer.pose,deskPose,crowd.pose,curtain.pose,foreground.pose,t=>{
    const amp=.94-.70*ease(.10,.72,t);
    let x=-panelWidth*panelAngles.reduce((sum,angle)=>sum+Math.cos(angle*amp),0)/2,z=0;
    strips.forEach((g,i)=>{const angle=panelAngles[i]*amp;g.position.set(x,0,z);g.rotation.y=angle;x+=panelWidth*Math.cos(angle);z-=panelWidth*Math.sin(angle)});
    const pull=ease(.37,.86,t);
    folds.forEach((flap,i)=>{
      const start=-2.61+i*.47,end=2.77+i*.045;
      flap.position.set(start+(end-start)*pull,0,-i*.006+Math.sin(i*1.1)*.095*pull);
      flap.rotation.y=(i%2?-1:1)*(.05+1.27*pull);
      flap.scale.x=1-.55*pull;
    });
    rows.forEach((row,i)=>{row.scale.y=.12+.88*ease(.45+i*.065,.84+i*.05,t)});
  });
  return (t,intensity,phase)=>{
    pose(t);
    spotlight(t,intensity,phase);
  };
}

function donda(root){
  const clap=material(0x4f5052),trim=material(0x8b8173),roof=material(0x282b31),wood=material(0x3d3937),light=material(0xf7b862,{emissive:0xf8a744,emissiveIntensity:0});
  const front=hinge(root,0,.60,.20,.67,-half),rear=hinge(root,0,-1.46,.06,.52,half);
  const plan=[[-2.19,0],[-2.19,1.86],[-2.01,1.86],[0,2.86],[2.01,1.86],[2.19,1.86],[2.19,0]];
  const wallEdge=material(0x29282c);
  polygon(front.pivot,plan,.24,[clap,wallEdge],0,0,-.16,.008);
  polygon(rear.pivot,plan,.23,[clap,wallEdge],0,0,-.15,.008);
  for(let i=0;i<15;i++)box(front.pivot,4.32,.022,.03,trim,0,.18+i*.111,.079);
  for(const x of [-1.36,1.36]){
    box(front.pivot,.65,.83,.035,wood,x,1.06,.102);
    box(front.pivot,.47,.64,.034,light,x,1.06,.126);
    box(front.pivot,.036,.68,.041,trim,x,1.06,.15);
    box(front.pivot,.5,.034,.042,trim,x,1.08,.15);
  }
  box(front.pivot,.71,1.34,.04,trim,0,.69,.10);
  box(front.pivot,.55,1.23,.04,wood,0,.65,.135);
  box(front.pivot,.35,.43,.023,light,0,.95,.166);
  box(front.pivot,.63,.48,.037,wood,0,2.13,.10);
  box(front.pivot,.42,.28,.04,light,0,2.13,.137);
  const porch=hinge(root,0,1.35,.37,.79,-half);
  for(const x of [-1.93,-.83,.83,1.93])box(porch.pivot,.09,1.43,.1,trim,x,.71);
  for(const x of [-1.36,1.36]){
    box(porch.pivot,1.16,.07,.08,trim,x,.48);
    for(let i=0;i<8;i++)box(porch.pivot,.025,.43,.04,trim,x-.47+i*.134,.24);
  }
  box(porch.pivot,4.45,.145,.76,roof,0,1.46,-.365);
  box(root,4.66,.13,2.63,wallEdge,0,.071,-.41);
  box(root,4.50,.065,2.49,wood,0,.147,-.41);
  for(let i=0;i<3;i++)box(root,1.91-i*.12,.083,1.04-i*.22,wood,0,.045+i*.072,1.53-i*.15);
  const sideLeft=group(root,-2.19,.035,-.43),sideRight=group(root,2.19,.035,-.43);
  for(const side of [sideLeft,sideRight])box(side,.186,1.87,2.05,clap,0,.93);
  const top=group(root,0,.08,-.43);
  for(const dir of [-1,1]){
    const slope=group(top);slope.rotation.z=dir*-.461;
    box(slope,2.48,.18,2.33,roof,dir*1.22,0,0);
    box(slope,2.51,.055,2.35,wood,dir*1.22,-.085,0);
    for(let i=0;i<9;i++)box(slope,.019,.021,2.35,trim,dir*(.23+i*.247),.095,0);
  }
  const cross=group(top,0,.045,-.28);
  box(cross,.076,.62,.07,trim,0,.30);box(cross,.41,.071,.072,trim,0,.41);
  const field=group(root);
  const groundInk=material(0x292a34),lane=material(0x6d6366);
  const foundation=disk(field,3.22,.13,groundInk,0,.017,-.22);
  foundation.scale.z=.82;
  for(const radius of [2.78,3.02,3.15]){
    const line=tube(field,radius,.010,lane,0,.085,-.22);line.scale.y=.79;
  }
  const screen=hinge(root,-3.41,-2.24,.09,.61);
  const portrait=texture(325,355,(ctx,w,h)=>{
    ctx.fillStyle='#28262e';ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#6d554f';ctx.beginPath();ctx.ellipse(166,148,76,113,0,0,2*Math.PI);ctx.fill();
    ctx.fillStyle='#332934';ctx.beginPath();ctx.moveTo(34,347);ctx.quadraticCurveTo(59,246,132,244);ctx.lineTo(210,244);ctx.quadraticCurveTo(287,263,305,347);ctx.fill();
    ctx.fillStyle='#b38b76';ctx.beginPath();ctx.ellipse(176,167,56,75,-.14,0,2*Math.PI);ctx.fill();
    ctx.fillStyle='#393039';ctx.beginPath();ctx.moveTo(105,162);ctx.quadraticCurveTo(112,68,172,83);ctx.quadraticCurveTo(218,87,236,145);ctx.quadraticCurveTo(197,121,172,124);ctx.quadraticCurveTo(140,137,105,162);ctx.fill();
    paperFibre(ctx,w,h,282,.83);
  });
  box(screen.pivot,1.56,1.74,.17,wallEdge,0,.87,-.048);
  print(screen.pivot,1.39,1.55,portrait,0,.89,.052);
  const fire=group(root);
  const flamePalette=[0x9a251b,0xea5524,0xffb253].map(color=>material(color,{emissive:color,emissiveIntensity:.48}));
  const outline=[[-.49,0],[-.59,.31],[-.43,.60],[-.46,.82],[-.18,.65],[-.04,1.31],[.085,.97],[.27,.74],[.47,1.04],[.48,.74],[.62,.39],[.43,.07],[.19,0]];
  const flames=[];
  for(const [x,y,z,size] of [[-1.34,.72,.79,.59],[1.36,.66,.79,.65],[0,.33,.85,.46],[-1.81,1.42,.73,.77],[-1.18,2.00,.60,.86],[1.68,1.53,.70,.76],[1.24,2.08,.49,.83],[.06,2.65,-.29,.76]]){
    const stack=group(fire,x,y,z);
    stack.rotation.y=x*.09;
    for(let layer=0;layer<3;layer++){
      const slice=polygon(stack,outline,.018,flamePalette[layer],layer*.025,0,layer*.063);
      const inset=1-layer*.214;
      slice.scale.set(inset,inset,1);
    }
    flames.push({stack,size,y});
  }
  const smoke=material(0x4e3b42,{transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide});
  const veils=[];
  for(let i=0;i<3;i++){
    const plume=polygon(fire,[[-.84,0],[-1.04,.47],[-.69,.96],[-.14,.79],[.31,1.11],[.8,.83],[.96,.45],[.54,.19],[.16,0]],.012,smoke,0,0);
    veils.push(plume);
  }
  const ashPositions=new Float32Array(42*3),ashGeo=new T.BufferGeometry();
  ashGeo.setAttribute('position',new T.BufferAttribute(ashPositions,3));
  const ashMat=new T.PointsMaterial({color:0xffa46a,size:.072,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending});
  const ash=new T.Points(ashGeo,ashMat);ash.frustumCulled=false;fire.add(ash);
  const glow=new T.PointLight(0xff6633,0,7,2);glow.position.set(0,1.8,1.17);root.add(glow);
  const shine=material(0xca593a,{transparent:true,opacity:0,roughness:1,depthWrite:false});
  const reflection=disk(fire,1.63,.009,shine,0,.096,1.54);reflection.scale.z=.52;
  return (t,firelight=0,phase=0)=>{
    front.pose(t);rear.pose(t);porch.pose(t);screen.pose(t);
    const fold=ease(.13,.68,t),raise=ease(.32,.88,t);
    sideLeft.rotation.z=-half*(1-fold);sideRight.rotation.z=half*(1-fold);
    top.position.y=.09+2.81*raise;top.scale.x=.29+.71*raise;top.scale.y=.12+.88*raise;
    cross.rotation.x=-half*(1-ease(.67,.93,t));light.emissiveIntensity=1.02*ease(.72,1,t);
    field.scale.y=.48+.52*ease(.03,.42,t);
    fire.visible=firelight>.002;
    if(!fire.visible){glow.intensity=0;return}
    const strength=firelight*(.24+.76*t);
    flames.forEach(({stack,size,y},i)=>{
      const reach=ease(i<3?.03:.18,i<3?.34:.68,phase);
      const flutter=1+.085*Math.sin(phase*39+i*2.23);
      const height=(.02+.98*strength)*reach*size*flutter;
      stack.scale.set(.31+height*.72,height,.76);
      stack.position.y=y*(.70+.30*t);
      stack.rotation.z=.14*Math.sin(phase*19+i*1.56);
    });
    veils.forEach((plume,i)=>{
      plume.position.set(-.91+i*.64+.31*phase,2.61+i*.20+phase*.37,-.43-i*.15);
      plume.scale.set(1+phase*.41,.56+.51*strength,1);
    });
    smoke.opacity=.19*strength*ease(.28,.74,phase);
    glow.intensity=12*strength;
    shine.opacity=.30*strength;
    light.emissiveIntensity+=2*strength;
    ashMat.opacity=.82*firelight*ease(.22,.71,phase);
    for(let i=0;i<42;i++){
      const start=((i*83)%41)/41;
      const lift=(start+phase*.95)%1;
      ashPositions[3*i]=(-1.83+3.66*((i*31)%43)/43)*(1+.24*lift)+.28*lift;
      ashPositions[3*i+1]=1.38+lift*2.56;
      ashPositions[3*i+2]=.46+Math.sin(i*1.5)*.73;
    }
    ashGeo.attributes.position.needsUpdate=true;
  };
}

function barBetween(parent,a,b,r,mat){
  const delta=b.clone().sub(a),mid=a.clone().add(b).multiplyScalar(.5);
  const strut=mesh(parent,new T.CylinderGeometry(r,r,delta.length(),5),mat,mid.x,mid.y,mid.z);
  strut.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
}

function concert(root,assets){
  const radius=2.62,midZ=.39,black=material(0x151820),metal=material(0x7f7270,{metalness:.28}),silver=material(0xcab29b,{metalness:.24});
  const platform=material(0x262939),rim=material(0x736b79,{metalness:.16});
  disk(root,radius+.20,.17,platform,0,.085,midZ);
  disk(root,radius+.16,.052,rim,0,.174,midZ);
  disk(root,radius+.075,.073,metal,0,.222,midZ);
  const earth=group(root,0,.255,midZ);
  const globe=group(earth);
  const surface=material(0xffffff,{map:assets.earth,roughness:.92,emissive:0x627caa,emissiveMap:assets.earth,emissiveIntensity:.43});
  const panels=[],count=14,sweep=2*Math.PI/count;
  for(let i=0;i<count;i++){
    const shape=new T.SphereGeometry(radius,8,23,i*sweep+.002,sweep-.004,0,half);
    const uvs=shape.attributes.uv;
    for(let j=0;j<uvs.count;j++)uvs.setXY(j,(i+uvs.getX(j))/count,.5+.5*uvs.getY(j));
    panels.push(mesh(globe,shape,surface));
  }
  globe.rotation.y=1.38;
  const seams=material(0x88a3ab,{transparent:true,opacity:.0,depthWrite:false});
  for(let j=0;j<count;j++){
    const a=j*Math.PI/7,arc=[];
    for(let i=0;i<=20;i++){const t=i*Math.PI/40,r=radius+.009;arc.push(new T.Vector3(r*Math.sin(t)*Math.cos(a),r*Math.cos(t),r*Math.sin(t)*Math.sin(a)))}
    mesh(globe,new T.TubeGeometry(new T.CatmullRomCurve3(arc),20,.012,4,false),seams);
  }
  const person=group(earth,0,radius+.018,.024);
  polygon(person,[[-.065,0],[-.13,0],[-.13,.06],[-.085,.23],[-.11,.40],[-.06,.44],[.045,.44],[.089,.34],[.069,.22],[.102,0],[.043,0],[.008,.21],[-.027,.22]],.065,black);
  mesh(person,new T.SphereGeometry(.057,12,10),black,-.01,.482,.03);
  const rig=group(root,0,.13,-.30);
  const ring=group(rig);ring.scale.z=.62;
  const arcRadius=2.14,tubeWidth=.048;
  tube(ring,arcRadius,tubeWidth,metal,0,.05);
  tube(ring,arcRadius-.10,tubeWidth,silver,0,-.085);
  const lamps=material(0xffd38b,{emissive:0xffbd73,emissiveIntensity:0});
  for(let i=0;i<36;i++){
    const a=i*Math.PI/18,q=(i+1)*Math.PI/18;
    barBetween(ring,new T.Vector3(Math.cos(a)*arcRadius,.04,Math.sin(a)*arcRadius),new T.Vector3(Math.cos(q)*(arcRadius-.1),-.08,Math.sin(q)*(arcRadius-.1)),.022,silver);
    if(i%2===0)box(ring,.095,.10,.095,lamps,2.01*Math.cos(a),-.135,2.01*Math.sin(a));
  }
  const foldout=hinge(root,0,-2.46,.12,.71);
  const sky=texture(900,430,(ctx,w,h)=>{
    const grad=ctx.createRadialGradient(460,234,24,470,209,490);
    grad.addColorStop(0,'#30334d');grad.addColorStop(.45,'#171b2c');grad.addColorStop(1,'#15171f');
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    for(let i=0;i<76;i++){const x=(i*153.173)%w,y=(i*83.8)%h;ctx.fillStyle=i%11===0?'#b8a789':'#535978';ctx.fillRect(x,y,1.3+i%3*.31,1.2+i%4*.31)}
    grain(ctx,w,h,42,39000,.4);
  });
  box(foldout.pivot,9.93,4.48,.21,platform,0,2.24,-.107);
  print(foldout.pivot,9.9,4.45,sky,0,2.225,.005,false,true);
  const rearArms=[];
  for(const dir of [-1,1]){
    const arm=group(root,dir*2.02,.065,-1.84);
    box(arm,.095,4.66,.155,black,0,2.32,0);rearArms.push(arm);
  }
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const gold=paperBeam(root,v(0,4.75,-.21),v(0,2.49,1.14),1.58,0xffd7a8,0,v(0,3.77,.38));
  const blue=paperBeam(root,v(-4.55,.87,-.66),v(-1.10,1.36,1.61),1.12,0x74d3ff,0);
  const stalls=hinge(root,0,-2.72,.07,.51);
  const crowdInk=material(0x2b3243),crowdEdge=material(0x454856);
  const silhouettes=Array.from({length:42},(_,i)=>[-4.65+i*.23,.30+((i*41)%7)/35]);
  polygon(stalls.pivot,[[-4.70,0],...silhouettes,[4.83,0]],.13,[crowdInk,crowdEdge],0,0,-.085);
  return join(foldout.pose,stalls.pose,t=>{
    const globeLift=ease(.12,.68,t),rigLift=ease(.25,.86,t),light=ease(.65,1,t);
    earth.scale.y=.015+.985*globeLift;
    panels.forEach((panel,i)=>{
      const delay=Math.min(i,count-i)*.023;
      const spread=ease(.11+delay,.58+delay,t);
      panel.scale.y=.14+.86*spread;
      panel.rotation.y=(i-(count-1)/2)*sweep*.24*(1-spread);
    });
    seams.opacity=.66*ease(.42,.82,t);
    rig.position.y=.14+4.7*rigLift;rig.rotation.x=.79*(1-rigLift);
    rearArms.forEach(arm=>{arm.rotation.x=half*(1-rigLift)});
    globe.rotation.y=1.38-globeLift*.33;
    gold.value=.68*light;blue.value=.58*ease(.54,.86,t);
    lamps.emissiveIntensity=light*2.2;
  });
}

export const scenes=[graduation,heartbreak,fantasy,yeezus,pablo,donda,concert];

