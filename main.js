import {T,half,clamp,group,material,mesh,box,texture,print,printedPaper,paperFibre,grain,word,ease} from './paper.js';
import {chapters,scenes} from './scenes.js';

const $=id=>document.getElementById(id);
const scene=new T.Scene();
const area=$('scene');
const indexMenu=$('index');
const folio=$('folio');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const params=new URLSearchParams(location.search);

function start(){
  let renderer;
  try {renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});}
  catch { $('fault').hidden=false;return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.55));
  renderer.setClearColor(0,0);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.localClippingEnabled=true;
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.08;
  renderer.domElement.setAttribute('aria-hidden','true');
  area.append(renderer.domElement);

  const camera=new T.PerspectiveCamera(34,1,.1,85);
  const fillIntensity=1.62,keyIntensity=3.28,edgeIntensity=1.42;
  const fill=new T.HemisphereLight(0xffecdc,0x9a88a8,fillIntensity);
  scene.add(fill);
  const key=new T.DirectionalLight(0xffe3b5,keyIntensity);
  key.position.set(-7,9,4);
  key.castShadow=true;
  key.shadow.camera.left=-8;key.shadow.camera.right=8;key.shadow.camera.top=7;key.shadow.camera.bottom=-8;
  key.shadow.camera.near=.1;key.shadow.camera.far=26;
  key.shadow.mapSize.set(1280,1280);key.shadow.normalBias=.035;key.shadow.bias=-.0002;
  scene.add(key);
  const edge=new T.DirectionalLight(0xa9badb,edgeIntensity);edge.position.set(6,6,-6);scene.add(edge);
  const ambientFloor=mesh(scene,new T.PlaneGeometry(200,200),new T.ShadowMaterial({opacity:.62}),0,-1.1,0);
  ambientFloor.rotation.x=-half;ambientFloor.receiveShadow=true;ambientFloor.castShadow=false;

  const book=group(scene);
  const sides=[group(book),group(book)];
  const cloth=texture(384,384,(ctx,w,h)=>{
    ctx.fillStyle='#33242b';ctx.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=3){ctx.fillStyle=x%9===0?'#b98a7833':'#130f244a';ctx.fillRect(x,0,1,h)}
    for(let y=0;y<h;y+=3){ctx.fillStyle=y%12===0?'#ce9d8147':'#16142555';ctx.fillRect(0,y,w,1)}
    grain(ctx,w,h,411,42000,.36);
  });
  const pageEdges=(height,lines)=>texture(768,height,(ctx,w,h)=>{
    ctx.fillStyle='#d0af85';ctx.fillRect(0,0,w,h);
    paperFibre(ctx,w,h,381,1.5);
    for(let i=0;i<lines;i++){
      const y=(i+.5)*h/lines;
      for(const offset of [0,2.7]){
        ctx.beginPath();
        ctx.strokeStyle=offset>0?'#ffedc7b0':i%5===0?'#6c442bba':'#76503987';
        ctx.lineWidth=offset>0?1.5:i%5===0?2.6:1.7;
        for(let x=0;x<=w;x+=5){
          const mark=y+offset+1.15*Math.sin(x*.026+i*1.33)+.50*Math.sin(x*.45+i*3.41);
          if(x===0)ctx.moveTo(x,mark);else ctx.lineTo(x,mark);
        }
        ctx.stroke();
      }
    }
    const edgeDust=ctx.createLinearGradient(0,0,w,0);
    edgeDust.addColorStop(0,'#4127');
    edgeDust.addColorStop(.11,'#3b20221a');
    edgeDust.addColorStop(.91,'#3b202207');
    edgeDust.addColorStop(1,'#4128');
    ctx.fillStyle=edgeDust;ctx.fillRect(0,0,w,h);
  });
  const signatures=pageEdges(240,30);
  const binding=material(0xe8c9ab,{map:cloth}),edges=material(0xffffff,{map:signatures});
  const boardCore=material(0x896047),lip=material(0x57404a),endpaper=material(0x817080);
  const boardInset=.17;
  const boardWidth=5.52,boardLength=6.87,boardThickness=.153,boardBaseY=-.155;
  const paperWidth=5.26,paperLength=6.51,paperCenter=2.687,paperSurface=-.013;
  const blocks=[],covers=[],depths=[.49,.93];
  for(let i=0;i<2;i++){
    const side=i?1:-1;
    const block=group(sides[i],0,paperSurface),cover=group(sides[i]);
    blocks.push(block);covers.push(cover);
    box(block,paperWidth,1,paperLength,edges,side*paperCenter,-.50);
    const coverLayer=(outer,h,length,y,mat)=>box(cover,outer-boardInset,h,length,mat,side*(outer+boardInset)*.5,y);
    coverLayer(boardWidth,boardThickness,boardLength,boardBaseY,binding);
    coverLayer(5.50,.055,6.82,-.060,boardCore);
    coverLayer(5.488,.036,6.80,-.019,lip);
    coverLayer(5.415,.026,6.65,.009,endpaper);
  }
  const closedPaper=box(book,paperWidth,1,paperLength,material(0xffffff,{map:pageEdges(480,60)}),paperCenter);
  closedPaper.visible=false;
  const inkedCover=texture(768,960,(ctx,w,h)=>{
    const dye=ctx.createLinearGradient(0,0,w,h);
    dye.addColorStop(0,'#4a2c48');dye.addColorStop(1,'#292133');
    ctx.fillStyle=dye;ctx.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=3){
      ctx.fillStyle=x%9===0?'#d6a67b20':'#160c211f';ctx.fillRect(x,0,1,h);
    }
    for(let y=0;y<h;y+=3){
      ctx.fillStyle=y%9===0?'#e0bd9a18':'#1a142423';ctx.fillRect(0,y,w,1);
    }
    grain(ctx,w,h,349,46000,.33);
    ctx.strokeStyle='#bb9163';ctx.lineWidth=2;ctx.strokeRect(37,42,w-74,h-84);
    ctx.strokeStyle='#8d685e';ctx.lineWidth=1;ctx.strokeRect(49,54,w-98,h-108);
    ctx.textAlign='center';
    word(ctx,'Kanye West',w/2,354,88,'#f0d3a2','Georgia',700);
    ctx.strokeStyle='#bc9267';ctx.lineWidth=2.5;
    for(const radius of [48,71,97,125]){
      ctx.beginPath();ctx.arc(w/2,535,radius,0,Math.PI*2);ctx.stroke();
    }
    ctx.fillStyle='#e8c998';
    ctx.beginPath();ctx.arc(w/2,535,11,0,Math.PI*2);ctx.fill();
  });
  const coverPrint=print(covers[0],5.28,6.73,inkedCover,-(boardWidth+boardInset)*.5,boardBaseY-boardThickness*.5-.004,0,true);
  coverPrint.rotation.set(half,0,Math.PI);
  // The cloth spine is a flexible strip anchored beneath the two board edges.
  const spineSteps=24;
  const spineShape=new T.BufferGeometry();
  const spinePosition=new T.Float32BufferAttribute(new Float32Array((spineSteps+1)*12),3);
  const spineUV=new T.Float32BufferAttribute(new Float32Array((spineSteps+1)*8),2);
  const spineFaces=[];
  for(let i=0;i<=spineSteps;i++){
    for(let edge=0;edge<4;edge++)spineUV.setXY(i*4+edge,i/spineSteps,edge===1||edge===2?1:0);
    if(i===spineSteps)break;
    for(let edge=0;edge<4;edge++){
      const a=i*4+edge,b=i*4+(edge+1)%4;
      spineFaces.push(a,b,a+4,b,b+4,a+4);
    }
  }
  spineFaces.push(0,2,1,0,3,2);
  const last=spineSteps*4;
  spineFaces.push(last,last+1,last+2,last,last+2,last+3);
  spineShape.setAttribute('position',spinePosition);
  spineShape.setAttribute('uv',spineUV);
  spineShape.setIndex(spineFaces);
  const spine=mesh(book,spineShape,binding.clone());
  spine.material.side=T.DoubleSide;
  spine.frustumCulled=false;
  let boundAngle,boundDepth,boundOpening;

  function fitSpine(angle,index,opening){
    if(angle===boundAngle&&index===boundDepth&&opening===boundOpening)return;
    boundAngle=angle;
    boundDepth=index;
    boundOpening=opening;
    const sine=Math.sin(angle),cosine=Math.cos(angle);
    const openingClearance=.105*sine;
    const seat=boardInset+.016;
    const leftCover=covers[0].position.y-.214,rightCover=covers[1].position.y-.214;
    const leftAngle=sides[0].rotation.z;
    const leftSin=Math.sin(leftAngle),leftCos=Math.cos(leftAngle);
    const closed=1-ease(0,.88,opening);
    const hingeRise=.115*ease(0,.24,opening)*(1-ease(.54,1,opening))
      +2*paperSurface*(1-ease(0,.16,opening));
    sides[0].position.set(-openingClearance,hingeRise,0);
    sides[1].position.x=openingClearance;
    const leftX=sides[0].position.x-seat*leftCos-leftCover*leftSin;
    const rightX=openingClearance+seat*cosine-rightCover*sine;
    const leftY=hingeRise-seat*leftSin+leftCover*leftCos,rightY=seat*sine+rightCover*cosine;
    const sag=.097+.034*sine;
    let lowest=-Math.max(.75,(Math.max(...depths)+.25)*cosine);
    for(let i=0;i<=spineSteps;i++){
      const u=i/spineSteps;
      const bend=Math.sin(Math.PI*u);
      const x=leftX+(rightX-leftX)*u-.38*closed*bend;
      const y=leftY+(rightY-leftY)*u-sag*bend*(1-closed);
      const bottomX=x-.044*closed;
      const bottomY=y-.040*(1-closed);
      const offset=i*4;
      spinePosition.setXYZ(offset,x,y,-3.355);
      spinePosition.setXYZ(offset+1,x,y,3.355);
      spinePosition.setXYZ(offset+2,bottomX,bottomY,3.355);
      spinePosition.setXYZ(offset+3,bottomX,bottomY,-3.355);
      lowest=Math.min(lowest,bottomY);
    }
    spinePosition.needsUpdate=true;
    spineShape.computeVertexNormals();
    ambientFloor.position.y=lowest-.018;
  }
  const turnColumns=35;
  // Keep more vertices near the front edge so the small corner bend stays smooth.
  const turnRows=[0,.125,.25,.375,.50,.625,.75,.875,.90625,.9375,.96875,1];
  const turnGeo=new T.PlaneGeometry(5.34,6.49,turnColumns-1,turnRows.length-1);
  const turnUV=turnGeo.attributes.uv;
  for(let row=0;row<turnRows.length;row++){
    for(let col=0;col<turnColumns;col++)turnUV.setY(row*turnColumns+col,1-turnRows[row]);
  }
  const turnMats=[material(0xffffff,{side:T.FrontSide,fibre:0}),material(0xffffff,{side:T.BackSide,fibre:0})];
  const turning=group(book,0,.091,0);
  turnMats.forEach(mat=>{const sheet=mesh(turning,turnGeo,mat);sheet.frustumCulled=false;sheet.receiveShadow=false});
  const reverseUV=turnGeo.attributes.uv.clone();
  for(let i=0;i<reverseUV.count;i++)reverseUV.setX(i,1-reverseUV.getX(i));
  const reverseLeaf=new T.BufferGeometry();
  reverseLeaf.setAttribute('position',turnGeo.attributes.position);
  reverseLeaf.setAttribute('uv',reverseUV);
  reverseLeaf.setIndex(turnGeo.index);
  function decorationMaterial(side=T.FrontSide){
    return new T.MeshBasicMaterial({
      side,transparent:true,alphaTest:.015,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
    });
  }
  const turnDecor=[decorationMaterial(),decorationMaterial(T.BackSide)];
  turnDecor.forEach((mat,i)=>{
    const layer=mesh(turning,i?reverseLeaf:turnGeo,mat);
    layer.castShadow=false;layer.receiveShadow=false;layer.frustumCulled=false;
  });
  turning.visible=false;
  const projectedPoint=new T.Vector3();

  const loader=new T.TextureLoader();
  const assets={};
  const assetURL=name=>globalThis.soundArchiveAssets?.[name]??'assets/'+name;
  const load=name=>{const image=loader.load(assetURL(name),()=>requestFrame());image.colorSpace=T.SRGBColorSpace;image.anisotropy=8;return image};
  const sleeves=Array.from({length:6},(_,i)=>load('sleeve-'+(i+1)+'.webp'));
  const sleevePositions=[[1.54,1.97],[1.37,1.92],[1.37,1.92],[1.37,1.92],[1.37,1.76],[1.77,-1.97]];
  assets.earth=load('earth.webp');
  const spreads=new Map();
  const bakeScene=new T.Scene();
  const bakeCamera=new T.OrthographicCamera(-2.66,2.66,3.25,-3.25,.2,30);
  bakeCamera.up.set(0,0,-1);
  const bakeKey=key.clone();
  bakeKey.castShadow=false;
  bakeScene.add(new T.HemisphereLight(0xffecdc,0x9a88a8,1.62),bakeKey,edge.clone());

  const tabButtons=chapters.map((c,i)=>{
    const b=document.createElement('button'),y=document.createElement('small'),label=document.createElement('span');
    y.textContent=c.year;label.textContent=c.short;b.append(y,label);
    b.addEventListener('click',()=>{
      indexMenu.hidePopover();
      area.focus({preventScroll:true});
      turn(i);
    });
    indexMenu.append(b);
    return b;
  });

  const requested=Number(params.get('page'));
  const directPage=Number.isInteger(requested)&&requested>=1&&requested<=chapters.length;
  let waitingForCover=!directPage;
  let page=directPage?requested-1:0;
  const coverButton=$('open-book');
  let cameraX=-.33,cameraY=.48,cameraTargetX=cameraX,cameraTargetY=cameraY;
  let fold=reduced.matches?1:0, motion=null, queued=null, drag=null, frame=null, frameTime=null;
  let hoverSide=0, hoverLift=0, hoverTarget=0;
  let bentPaper=null;
  let drawing=null, thicknessIndex=page, turnDepth=0;
  let coverOpening=waitingForCover?0:1;
  function requestFrame(){if(frame===null)frame=requestAnimationFrame(tick)}
  function layout(){
    const w=area.clientWidth,h=area.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();requestFrame();
  }

  function pagePrint(chapter,i){
    return texture(650,800,(ctx,w,h)=>{
      ctx.fillStyle=chapter.page;ctx.fillRect(0,0,w,h);
      paperFibre(ctx,w,h,84+i*9,1.58);
      grain(ctx,w,h,114+i*9,11000,.67);
      const shade=ctx.createLinearGradient(0,0,w,0);
      if(i){shade.addColorStop(0,'#16101b68');shade.addColorStop(.12,'#2c162300');shade.addColorStop(1,'#ffffff00')}
      else {shade.addColorStop(0,'#ffffff00');shade.addColorStop(.88,'#2c162300');shade.addColorStop(1,'#25202b70')}
      ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
      const edge=ctx.createLinearGradient(0,0,0,h);
      edge.addColorStop(0,'#2d1f292e');edge.addColorStop(.085,'#2d1f2900');
      edge.addColorStop(.90,'#59403e00');edge.addColorStop(1,'#59403e66');
      ctx.fillStyle=edge;ctx.fillRect(0,0,w,h);
      ctx.strokeStyle=chapter.ink;ctx.globalAlpha=.44;ctx.lineWidth=1.2;ctx.strokeRect(28,28,w-56,h-56);
      ctx.beginPath();ctx.moveTo(33,725);ctx.lineTo(616,725);ctx.stroke();ctx.globalAlpha=1;
      if(i===0){
        word(ctx,chapter.short.toUpperCase(),41,759,25,chapter.ink,'Arial',900);
        word(ctx,chapter.year,40,69,20,chapter.ink,'Consolas');
      }else{
        word(ctx,'SOUND ARCHIVE',435,756,17,chapter.ink,'Consolas');
      }
    });
  }

  function prepare(index){
    if(spreads.has(index))return spreads.get(index);
    const chapter=chapters[index],art=group(book),flaps=[],maps=[],decor=[],papers=[];
    let sleeve=null;
    art.visible=false;
    for(let side=0;side<2;side++){
      const right=side===1;
      const flap=group(sides[side],(right?1:-1)*2.678,.010,0);
      flap.visible=false;
      const board=box(flap,5.32,.038,6.50,material(chapter.page),0,-.015,0);
      board.castShadow=false;
      const map=pagePrint(chapter,side);maps.push(map);
      const sheet=printedPaper(flap,5.32,6.50,map,right?-1:1);
      papers.push({geometry:sheet.geometry,rest:sheet.geometry.attributes.position.array.slice(),lift:0});
      const layer=mesh(flap,sheet.geometry,decorationMaterial(),0,.009,0);
      layer.rotation.copy(sheet.rotation);
      layer.castShadow=false;layer.receiveShadow=false;layer.visible=false;
      decor.push(layer);
      if(right&&sleevePositions[index]){
        const [x,z]=sleevePositions[index];
        const mount=group(flap,x,.046,z);mount.rotation.y=-.09;
        box(mount,1.34,.075,1.34,material(0xab927a));
        box(mount,1.27,.027,1.27,material(0xe3ceb2),0,.035);
        print(mount,1.18,1.18,sleeves[index],0,.052,0,true);
        sleeve=mount;
      }
      flaps.push(flap);
    }
    const gutterClip=new T.Plane(new T.Vector3(1,0,0),24);
    const spread={index,art,flaps,maps,decor,papers,sleeve,gutterClip,pose:scenes[index](art,assets),lastPose:[0,0,0]};
    art.traverse(part=>{
      if(!part.material)return;
      const materials=Array.isArray(part.material)?part.material:[part.material];
      materials.forEach(mat=>{
        if(mat.isShaderMaterial)return;
        mat.clippingPlanes=[gutterClip];
        mat.clipShadows=true;
      });
    });
    spread.pose(0);
    spreads.set(index,spread);
    return spread;
  }

  function bakeFoldedPages(spread,exitPose=false){
    const asset=spread.index===6?assets.earth:sleeves[spread.index];
    const ready=!!asset.image;
    const variant=exitPose?'exitFold':'folded';
    let baked=spread[variant];
    if(baked&&(!ready||baked.ready))return baked.targets;
    const art=spread.art;
    const oldTarget=renderer.getRenderTarget();
    const oldVisible=art.visible,oldY=art.position.y,oldScale=art.scale.y;
    const oldClip=spread.gutterClip.constant;
    const cover=spread.sleeve?.clone();
    if(cover){
      cover.position.x+=2.678;
      cover.position.y+=.010;
      cover.visible=true;
      bakeScene.add(cover);
    }
    if(!baked){
      baked={targets:spread.flaps.map(()=>new T.WebGLRenderTarget(608,744,{depthBuffer:true})),ready:false};
      spread[variant]=baked;
    }
    try{
      bakeScene.add(art);
      art.visible=true;
      art.position.y=.099;
      art.scale.y=.021;
      spread.gutterClip.constant=24;
      spread.pose(0,0,exitPose?1:0);
      for(let i=0;i<2;i++){
        const x=i===0?-2.678:2.678;
        bakeCamera.position.set(x,10,0);
        bakeCamera.lookAt(x,0,0);
        const target=baked.targets[i];
        renderer.setRenderTarget(target);
        renderer.render(bakeScene,bakeCamera);
      }
      baked.ready=ready;
    }finally{
      renderer.setRenderTarget(oldTarget);
      cover?.removeFromParent();
      book.add(art);
      art.visible=oldVisible;
      art.position.y=oldY;
      art.scale.y=oldScale;
      spread.gutterClip.constant=oldClip;
      spread.pose(...spread.lastPose);
    }
    return baked.targets;
  }

  function displayFolded(spread,side,opacity,exitPose=false){
    const layer=spread.decor[side];
    const baked=exitPose?spread.exitFold:spread.folded;
    layer.visible=!!baked&&opacity>.004;
    if(layer.visible){
      const texture=baked.targets[side].texture;
      if(layer.material.map!==texture){
        layer.material.map=texture;
        layer.material.needsUpdate=true;
      }
      layer.material.opacity=opacity;
    }
    if(side===1&&spread.sleeve)spread.sleeve.visible=!layer.visible||opacity<.55;
  }

  function show(next){
    if(drawing){
      drawing.art.visible=false;
      drawing.flaps.forEach(flap=>{flap.visible=false});
    }
    drawing=next;
    page=next.index;
    const chapter=chapters[page];
    drawing.flaps.forEach(flap=>{flap.visible=true});
    displayFolded(drawing,0,0);
    displayFolded(drawing,1,0);
    $('title').textContent=chapter.title;
    folio.textContent=String(page+1).padStart(2,'0')+' / 07';
    folio.setAttribute('aria-label',chapter.title+', page '+(page+1)+' of '+chapters.length+'. Open chapter index');
    $('source').href=chapter.source;
    document.documentElement.style.setProperty('--mark',chapter.mark);
    area.parentElement.style.setProperty('--stage-ground',chapter.ground);
    tabButtons.forEach((button,i)=>{
      if(i===page)button.setAttribute('aria-current','page');
      else button.removeAttribute('aria-current');
    });
  }

  function showCover(){
    waitingForCover=true;
    fold=0;
    coverOpening=0;
    $('title').textContent='Kanye West';
    $('source').hidden=true;
    folio.hidden=true;
    area.tabIndex=-1;
    coverButton.hidden=false;
    area.parentElement.setAttribute('data-cover','');
    area.parentElement.style.setProperty('--stage-ground','#332739');
  }

  function beginReading(){
    if(!waitingForCover)return;
    waitingForCover=false;
    coverButton.hidden=true;
    area.parentElement.removeAttribute('data-cover');
    $('source').hidden=false;
    folio.hidden=false;
    area.tabIndex=0;
    area.focus({preventScroll:true});
    show(drawing);
    if(reduced.matches){
      coverOpening=1;
      fold=1;
      requestFrame();
    }else{
      openIntro(true);
    }
  }

  function showCoverPose(opening,art=0,celebration=0){
    coverOpening=opening;
    fold=opening;
    drawing.flaps[0].visible=drawing.flaps[1].visible=opening>0;
    bookPose(0,art,0,0,opening>.78&&art<.009,0,false,celebration);
  }

  function thickness(index){
    depths[0]=.44+.48*index/6;
    depths[1]=.92-.48*index/6;
    blocks.forEach((block,i)=>{
      block.visible=coverOpening>0;
      block.scale.y=depths[i];
      covers[i].position.y=-depths[i]-.015;
    });
    closedPaper.visible=coverOpening===0;
    if(closedPaper.visible){
      closedPaper.position.y=paperSurface+(depths[0]-depths[1])*.5;
      closedPaper.scale.y=depths[0]+depths[1];
    }
  }

  function bookPose(coverAngle,artProgress,effect=0,effectPhase=0,revealFolded=false,revealSide=0,exitPose=false,celebration=0){
    thickness(thicknessIndex);
    sides[0].rotation.z=-Math.PI*(1-coverOpening)-coverAngle;
    sides[1].rotation.z=coverAngle;
    fitSpine(coverAngle,thicknessIndex,coverOpening);
    const opacity=revealFolded?1-ease(.009,.065,artProgress):0;
    if(opacity>0)bakeFoldedPages(drawing,exitPose);
    displayFolded(drawing,0,opacity,exitPose);
    displayFolded(drawing,1,opacity,exitPose);
    const lightReady=ease(.61,.99,artProgress);
    const dim=drawing.index===4?effect*lightReady:drawing.index===3?.90*ease(.30,.96,effectPhase)*lightReady:0;
    fill.intensity=fillIntensity*(1-.50*dim);
    key.intensity=keyIntensity*(1-.62*dim);
    edge.intensity=edgeIntensity*(1-.57*dim);
    drawing.art.visible=artProgress>.009 || effect>.002;
    if(drawing.art.visible){
      drawing.art.position.y=revealFolded?.099*(1-ease(0,.22,artProgress)):0;
      drawing.gutterClip.normal.x=revealSide||1;
      drawing.gutterClip.constant=revealSide?0:24;
      drawing.art.scale.y=.021+.979*ease(0,.22,artProgress);
      drawing.lastPose=[artProgress,effect,effectPhase,celebration];
      drawing.pose(...drawing.lastPose);
    }
  }

  const coverFor=opening=>(1-ease(0,.47,opening))*1.34;
  const paperFor=opening=>ease(.39,1,opening);
  const turnHeight=(index)=>index===6?1.36:index===2?.99:.37;

  const viewTarget=new T.Vector3(),viewAxis=new T.Vector3(),viewRight=new T.Vector3(),viewUp=new T.Vector3();
  const framePoint=new T.Vector3();
  const viewSlope=Math.tan(T.MathUtils.degToRad(camera.fov*.5));
  const boardEnds=[-boardLength*.5,boardLength*.5];
  const boardSpans=[[-boardWidth,0],[0,boardWidth]];

  function frameBook(focus){
    const closed=sides[1].rotation.z/1.34;
    const ratio=Math.max(.75,camera.aspect);
    let distance=16.6+Math.max(0,1.35-ratio)*10
      +closed*1.3+Math.max(0,cameraY-.67)*4.4+turnDepth*.96;
    const jacketFocus=1-ease(.28,.95,coverOpening);
    const jacketLift=Math.sin(Math.PI*coverOpening);
    const offset=2.65*jacketFocus;
    distance=distance*(1-.21*jacketFocus)+1.45*jacketLift;
    const centerY=focus+(-.38-focus)*jacketFocus;
    viewTarget.set(offset,centerY+1.2*closed+turnDepth*.62+.69*jacketLift,0);
    const yaw=cameraX,pitch=cameraY+.27*ease(.12,.48,cameraY)*jacketFocus;
    const sinYaw=Math.sin(yaw),cosYaw=Math.cos(yaw),cosPitch=Math.cos(pitch);
    viewAxis.set(sinYaw*cosPitch,Math.sin(pitch),cosYaw*cosPitch);
    viewRight.set(cosYaw,0,-sinYaw);
    viewUp.crossVectors(viewAxis,viewRight);
    const limitY=viewSlope*.91,limitX=limitY*camera.aspect;

    // Fit the covers in the current view, including the change in thickness from page to page.
    for(let i=0;i<sides.length;i++){
      const side=sides[i];
      if(!side.visible)continue;
      side.updateWorldMatrix(true,false);
      const bottom=covers[i].position.y+boardBaseY-boardThickness*.5;
      for(const x of boardSpans[i])for(const z of boardEnds)for(const y of [bottom,.10]){
        framePoint.set(x,y,z).applyMatrix4(side.matrixWorld).sub(viewTarget);
        const depth=framePoint.dot(viewAxis);
        const fitX=Math.abs(framePoint.dot(viewRight))/limitX;
        const fitY=Math.abs(framePoint.dot(viewUp))/limitY;
        distance=Math.max(distance,depth+Math.max(fitX,fitY));
      }
    }
    camera.position.copy(viewTarget).addScaledVector(viewAxis,distance);
    camera.lookAt(viewTarget);
  }

  const leftCorner={width:.92,depth:.57,shiftX:.24,shiftZ:.10,height:.52};
  const rightCorner={width:1.48,depth:.89,shiftX:.37,shiftZ:.17,height:.86};

  function edgeBend(fromOuterEdge,fromFrontEdge,lift,shape){
    const corner=clamp(1-fromOuterEdge/shape.width-fromFrontEdge/shape.depth);
    return lift*corner*corner;
  }

  function bendPageEdge(paper,direction,lift){
    if(paper.lift===lift)return;
    paper.lift=lift;
    const {geometry,rest}=paper;
    const pos=geometry.attributes.position;
    if(lift===0){
      pos.array.set(rest);
    }else{
      const shape=direction>0?rightCorner:leftCorner;
      for(let i=0;i<pos.count;i++){
        const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2];
        const bend=edgeBend(2.66-direction*x,3.25+y,lift,shape);
        pos.setXYZ(i,x-direction*shape.shiftX*bend,y+shape.shiftZ*bend,z+shape.height*bend);
      }
    }
    pos.needsUpdate=true;
    geometry.computeVertexNormals();
  }

  function showBentEdge(spread,direction,lift){
    const paper=lift>0?spread.papers[direction>0?1:0]:null;
    if(bentPaper&&bentPaper!==paper)bendPageEdge(bentPaper,0,0);
    if(paper)bendPageEdge(paper,direction,lift);
    bentPaper=paper;
  }

  function curl(progress,direction,lift){
    const pos=turnGeo.attributes.position,span=5.31;
    const shape=direction>0?rightCorner:leftCorner;
    const swing=progress*Math.PI,curlAmount=1.56*Math.sin(swing);
    for(let row=0;row<turnRows.length;row++){
      const v=turnRows[row];
      let x=0,y=0;
      for(let column=0;column<turnColumns;column++){
        const u=column/(turnColumns-1),i=row*turnColumns+column;
        if(column){
          const bend=swing+curlAmount*(.27-.79*u+.072*(v-.5));
          x+=(span/(turnColumns-1))*Math.cos(bend);
          y+=(span/(turnColumns-1))*Math.sin(bend);
        }
        const corner=.058*Math.sin(Math.PI*v)*u*Math.sin(swing);
        const bend=edgeBend((1-u)*span,(1-v)*6.49,lift,shape);
        pos.setXYZ(i,(x-shape.shiftX*bend)*direction,Math.max(.003,y)+corner+shape.height*bend,-3.245+v*6.49-shape.shiftZ*bend);
      }
    }
    pos.needsUpdate=true;
    turnGeo.computeVertexNormals();
  }

  function sheetMaps(oldSpread,newSpread,direction,exitPose){
    const oldArt=bakeFoldedPages(oldSpread,exitPose);
    const newArt=bakeFoldedPages(newSpread);
    const front=direction>0?oldSpread:newSpread;
    const back=direction>0?newSpread:oldSpread;
    const faces=[front.maps[1],back.maps[0]];
    const decoration=direction>0?[oldArt[1].texture,newArt[0].texture]:[newArt[1].texture,oldArt[0].texture];
    turnMats.forEach((mat,i)=>{
      mat.map?.dispose();
      mat.map=faces[i].clone();
      const reversed=i===1;
      mat.map.repeat.x=reversed?-1:1;
      mat.map.offset.x=reversed?1:0;
      mat.map.needsUpdate=true;
      mat.needsUpdate=true;
      turnDecor[i].map=decoration[i];
      turnDecor[i].needsUpdate=true;
    });
  }

  function clearMotion(){
    showBentEdge(drawing,0,0);
    if(motion?.cover){
      coverOpening=1;
    }
    if(motion?.type==='turn'){
      for(const spread of [motion.previous,motion.next]){
        spread.flaps.forEach(flap=>{flap.visible=spread===drawing});
        displayFolded(spread,0,0);
        displayFolded(spread,1,0);
      }
    }
    motion=null;
    queued=null;
    turning.visible=false;
    turnDepth=0;
    thicknessIndex=page;
    area.removeAttribute('aria-busy');
  }

  const sceneLeadMs=[0,670,870,820,890,1120,0];
  function createTurn(next,mode){
    const destination=prepare(next);
    const direction=next>page?1:-1;
    const lead=next===page+1?sceneLeadMs[page]:0;
    const exitPose=lead>0&&page>=1&&page<=3;
    sheetMaps(drawing,destination,direction,exitPose);
    const grabLift=mode==='drag'&&hoverSide===direction?hoverLift*.26:0;
    hoverTarget=0;
    hoverLift=0;
    if(mode!=='drag')delete area.dataset.edge;
    area.setAttribute('aria-busy','true');
    return {type:'turn',mode,start:null,direction,from:fold,previous:drawing,next:destination,lead,exitPose,phase:0,target:0,grabLift};
  }

  function turn(next){
    if(waitingForCover)return;
    if(next===-1&&page===0&&!motion){
      if(reduced.matches){
        showCover();
        coverButton.focus({preventScroll:true});
        requestFrame();
      }else{
        closeCover('auto');
      }
      return;
    }
    if(next<0||next>=chapters.length)return;
    if(motion?.cover){
      if(next!==page)queued=next;
      return;
    }
    if(motion?.type==='turn'){
      if(motion.mode!=='drag')queued=next===motion.next.index?null:next;
      return;
    }
    if(next===page)return;
    dismissNote();
    if(reduced.matches){
      clearMotion();fold=1;show(prepare(next));thicknessIndex=page;requestFrame();return;
    }
    motion=createTurn(next,'auto');
    requestFrame();
  }

  function openIntro(cover=false){
    motion={type:'replay',start:null,duration:cover?2580:1470,cover};
    area.setAttribute('aria-busy','true');
    requestFrame();
  }

  function closeCover(mode){
    motion={type:'cover-close',cover:true,mode,start:null,phase:0,target:0};
    hoverTarget=hoverLift=0;
    showBentEdge(drawing,0,0);
    area.setAttribute('aria-busy','true');
    requestFrame();
  }

  function stopTurn(active,commit,velocity){
    const destination=commit?1:0;
    const distance=Math.abs(destination-active.phase);
    const length=(commit?260:150)+distance*(commit?690:280);
    const extra=commit&&active.lead&&active.phase<.28?375:0;
    const duration=length+extra;
    const slope=clamp(velocity*duration,-3*distance,3*distance);
    active.mode='settle';
    active.settle={start:null,from:active.phase,destination,duration,slope:commit?Math.max(0,slope):Math.min(0,slope)};
    requestFrame();
  }

  function followTurn(active,now,step){
    if(active.mode==='drag'){
      active.phase+=(active.target-active.phase)*(1-Math.exp(-step/22));
      if(Math.abs(active.target-active.phase)<.0008)active.phase=active.target;
      return false;
    }
    const m=active.settle;
    if(m.start===null)m.start=now;
    const x=clamp((now-m.start)/m.duration);
    active.phase=m.from+(m.destination-m.from)*x*x*(3-2*x)+m.slope*x*(1-x)*(1-x);
    return x>=1;
  }

  function setTurningPages(active,swapped,inFlight){
    const next=swapped?active.next:active.previous;
    if(drawing!==next)show(next);
    const landingSide=active.direction>0?0:1;
    for(let i=0;i<2;i++){
      const stays=i===landingSide;
      active.previous.flaps[i].visible=inFlight?stays:!swapped;
      active.next.flaps[i].visible=inFlight?!stays:swapped;
      if(drawing!==active.previous)displayFolded(active.previous,i,inFlight&&stays?1:0,active.exitPose);
      if(drawing!==active.next)displayFolded(active.next,i,inFlight&&!stays?1:0);
    }
  }

  const leafTimelineMs=1460;
  const landingPoint=.81;
  const landingMs=landingPoint*leafTimelineMs;
  const riseMs=.28*leafTimelineMs;
  const turnDurationMs=landingMs+riseMs;

  function renderTurn(active,elapsed,edgeLift){
    const lead=active.lead;
    if(elapsed<lead){
      const phase=clamp(elapsed/lead);
      if(drawing!==active.previous)setTurningPages(active,false,false);
      fold=active.from+(1-active.from)*ease(0,.27,phase);
      const effect=ease(.05,.52,phase)*(1-.74*ease(.67,1,phase));
      bookPose(coverFor(fold),paperFor(fold),effect,phase);
      showBentEdge(active.previous,active.direction,edgeLift);
      turning.visible=false;
      turnDepth=0;
      return turnHeight(active.previous.index);
    }
    const turnElapsed=elapsed-lead;
    const t=clamp(turnElapsed/leafTimelineMs);
    const sheet=ease(.28,landingPoint,t);
    const swapped=t>=.54;
    const inFlight=sheet>.0005&&sheet<.9995;
    setTurningPages(active,swapped,inFlight);
    const from=lead?1:active.from;
    // The folded art on both sides gives way to one full-spread pose after landing.
    const art=swapped?ease(landingMs,turnDurationMs,turnElapsed):paperFor(from)*(1-ease(.025,.32,t));
    fold=1-(1-from)*(1-ease(0,.24,t));
    const cover=coverFor(from)*(1-ease(0,.195,t));
    const finishing=lead>0&&!swapped;
    const fade=finishing&&!active.exitPose?.26*(1-ease(0,.23,t)):0;
    thicknessIndex=active.previous.index+(active.next.index-active.previous.index)*ease(.1,.92,t);
    const returningToGraduation=swapped&&active.next.index===0;
    const celebration=returningToGraduation?clamp((art-.27)/.73):0;
    bookPose(cover,art,fade,finishing?1:0,cover<.022,inFlight?(swapped?active.direction:-active.direction):0,active.exitPose&&!swapped,celebration);
    showBentEdge(active.previous,active.direction,!inFlight&&!swapped?edgeLift:0);
    turning.visible=inFlight;
    if(inFlight)curl(sheet,active.direction,edgeLift*(1-ease(0,.28,sheet)));
    turnDepth=Math.sin(sheet*Math.PI);
    const a=turnHeight(active.previous.index),b=turnHeight(active.next.index);
    return a+(b-a)*ease(.27,.85,t);
  }

  function paintTurn(now,step){
    const active=motion;
    let elapsed,edgeLift=0,ended=false;
    if(active.mode==='auto'){
      elapsed=now-active.start;
      ended=elapsed>=active.lead+turnDurationMs;
    }else{
      ended=followTurn(active,now,step);
      const weight=active.lead?.24:0;
      elapsed=active.phase<weight
        ? active.lead*active.phase/weight
        : active.lead+turnDurationMs*(active.phase-weight)/(1-weight);
      // Lift the outer corner with the pointer while the spread is still folding down.
      const pull=clamp(active.phase/.16);
      const grab=active.settle?.destination===0
        ? active.grabLift*ease(0,active.settle.from||1,active.phase)
        : active.grabLift;
      edgeLift=1-(1-grab)*(1-pull)**2;
    }
    const focus=renderTurn(active,elapsed,edgeLift);
    if(ended){
    const following=queued;
      clearMotion();
      fold=1;
      if(following!==null&&following!==page)turn(following);
    }
    return focus;
  }

  function tick(now){
    frame=null;
    const elapsed=frameTime===null?16:Math.min(48,Math.max(0,now-frameTime));
    frameTime=now;
    let focus=turnHeight(page);
    if(motion&&motion.start===null)motion.start=now;
    if(waitingForCover){
      showCoverPose(0);
    }else if(motion?.type==='turn'){
      focus=paintTurn(now,elapsed);
    }else if(motion?.type==='cover-close'){
      const active=motion;
      const ended=active.mode==='auto'?(now-active.start)>=1120:followTurn(active,now,elapsed);
      const progress=active.mode==='auto'?ease(0,1120,now-active.start):active.phase;
      const opening=1-.004*ease(0,.28,progress)-.996*ease(.28,1,progress);
      showCoverPose(opening,1-ease(0,.26,progress));
      if(ended){
        clearMotion();
        if(progress>=.999){
          showCover();
          coverButton.focus({preventScroll:true});
          showCoverPose(0);
        }else{
          fold=1;
          bookPose(0,1,0,0,true);
        }
      }
    }else{
      if(motion){
        const t=clamp((now-motion.start)/motion.duration);
        const following=t>=1?queued:null;
        let celebration=0;
        if(motion.cover){
          celebration=clamp((t-.52)/.48);
          const opening=.972*ease(0,.43,t)+.028*ease(.43,.58,t);
          showCoverPose(opening,ease(.46,.73,t),celebration);
        }else{
          fold=ease(0,1,t);
          if(page===0)celebration=clamp((t-.43)/.57);
          const angle=coverFor(fold);
          bookPose(angle,paperFor(fold),0,0,angle<.022,0,false,celebration);
        }
        if(t>=1){
          clearMotion();
          if(following!==null)turn(following);
        }
      }else{
        bookPose(0,paperFor(fold),0,0,true);
      }
      hoverLift+=(hoverTarget-hoverLift)*(1-Math.exp(-elapsed/78));
      if(Math.abs(hoverTarget-hoverLift)<.004)hoverLift=hoverTarget;
      showBentEdge(drawing,hoverSide,.26*hoverLift);
    }
    const tracking=1-Math.exp(-elapsed/77);
    cameraX+=(cameraTargetX-cameraX)*tracking;
    cameraY+=(cameraTargetY-cameraY)*tracking;
    frameBook(focus);
    renderer.render(scene,camera);
    const turningMoves=motion&&(motion.mode!=='drag'||motion.phase!==motion.target);
    if(turningMoves||Math.abs(hoverTarget-hoverLift)>.004||Math.abs(cameraX-cameraTargetX)+Math.abs(cameraY-cameraTargetY)>.001)requestFrame();
    else frameTime=null;
  }

  function projectEdge(index,z,rect){
    const x=index===0?-5.32:5.32;
    projectedPoint.set(x,.042,z);
    sides[index].localToWorld(projectedPoint).project(camera);
    return {x:rect.left+(.5+.5*projectedPoint.x)*rect.width,y:rect.top+(.5-.5*projectedPoint.y)*rect.height};
  }

  function candidate(event){
    if(waitingForCover||motion||fold<.98||!area.clientWidth)return null;
    const bounds=area.getBoundingClientRect();
    const corners=sides.map((_,i)=>projectEdge(i,3.21,bounds));
    const range=event.pointerType==='touch'?43:30;
    let hit=null;
    for(let i=0;i<sides.length;i++){
      const direction=i===0?-1:1,destination=page+direction;
      if(destination>=chapters.length)continue;
      const front=corners[i],back=projectEdge(i,-3.14,bounds);
      const sx=back.x-front.x,sy=back.y-front.y;
      const px=event.clientX-front.x,py=event.clientY-front.y;
      const cornerDistance=Math.hypot(px,py);
      const projection=clamp((px*sx+py*sy)/(sx*sx+sy*sy||1));
      const edgeDistance=Math.hypot(px-projection*sx,py-projection*sy);
      const grab=cornerDistance<range+10;
      const other=corners[1-i],dx=other.x-front.x,dy=other.y-front.y;
      const span=Math.hypot(dx,dy)||1;
      const score=grab?edgeDistance*.78:edgeDistance;
      if((grab||edgeDistance<range)&&(!hit||score<hit.score)){
        hit={direction,grab,score,axisX:dx/span,axisY:dy/span,length:Math.max(125,span*.86)};
      }
    }
    return hit;
  }

  function dismissNote(){
    $('gesture-note').classList.add('is-dismissed');
  }

  function paintHover(hit){
    if(hit)area.dataset.edge=hit.grab?'corner':'tap';
    else delete area.dataset.edge;
    if(reduced.matches||motion||drag)return;
    if(hit&&hoverSide!==hit.direction){
      hoverSide=hit.direction;
      hoverLift=0;
    }
    const target=hit?(hit.grab?.69:.45):0;
    if(hoverTarget!==target){hoverTarget=target;requestFrame()}
  }

  function sampleEdge(pointer,dx,dy,now){
    const main=dx*pointer.axisX+dy*pointer.axisY;
    const value=clamp(main/pointer.length);
    const elapsed=now-pointer.last;
    if(elapsed>0){
      const velocity=(value-pointer.lastValue)/elapsed;
      pointer.velocity=.45*pointer.velocity+.55*velocity;
      pointer.last=now;
      pointer.lastValue=value;
    }
    pointer.value=value;
  }

  function placeIndex(){
    const box=folio.getBoundingClientRect();
    indexMenu.style.bottom=Math.max(10,window.innerHeight-box.top+5)+'px';
  }
  indexMenu.addEventListener('beforetoggle',event=>{
    if(event.newState==='open')placeIndex();
  });
  window.addEventListener('resize',placeIndex);
  window.addEventListener('scroll',()=>{
    if(indexMenu.matches(':popover-open'))placeIndex();
  },{passive:true});

  const intended=()=>queued??motion?.next?.index??page;
  document.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||indexMenu.matches(':popover-open'))return;
    if(waitingForCover){
      if(event.key==='ArrowRight'){
        event.preventDefault();
        beginReading();
      }
      return;
    }
    if(motion?.cover&&(event.key==='ArrowLeft'||event.key==='ArrowRight')){
      event.preventDefault();
      return;
    }
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();
      turn(intended()+(event.key==='ArrowLeft'?-1:1));
    }
  });

  area.addEventListener('pointerdown',event=>{
    if(event.button!==0||drag)return;
    const hit=candidate(event);
    if(!waitingForCover)area.focus({preventScroll:true});
    area.setPointerCapture(event.pointerId);
    drag={kind:waitingForCover?'cover':hit?'edge':'camera',id:event.pointerId,x:event.clientX,y:event.clientY,
      ...(hit??{}),lastX:cameraTargetX,lastY:cameraTargetY,last:event.timeStamp,lastValue:0,value:0,velocity:0,moved:false};
    if(hit?.grab)area.dataset.edge='drag';
  });

  area.addEventListener('pointermove',event=>{
    if(!drag){
      if(event.pointerType==='mouse')paintHover(candidate(event));
      return;
    }
    if(event.pointerId!==drag.id)return;
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
    if(Math.hypot(dx,dy)>6)drag.moved=true;
    if(drag.kind!=='edge'){
      if(drag.kind==='cover'&&!drag.moved)return;
      cameraTargetX=clamp(drag.lastX-dx*.006,-1,1);
      cameraTargetY=clamp(drag.lastY+dy*.006,.12,1.14);
      if(drag.kind==='camera'&&drag.moved)dismissNote();
      requestFrame();
      return;
    }
    const inward=dx*drag.axisX+dy*drag.axisY;
    if(!drag.grab||!drag.moved||(!motion&&inward<4))return;
    const next=page+drag.direction;
    if(reduced.matches){
      if(next===-1)sampleEdge(drag,dx,dy,event.timeStamp);
      return;
    }
    if(!motion){
      dismissNote();
      if(next===-1)closeCover('drag');
      else motion=createTurn(next,'drag');
    }
    if(motion.mode==='drag'){
      sampleEdge(drag,dx,dy,event.timeStamp);
      motion.target=drag.value;
      requestFrame();
    }
  });

  function endDrag(event,cancelled){
    if(!drag||event.pointerId!==drag.id)return;
    const pointer=drag;
    drag=null;
    delete area.dataset.edge;
    hoverTarget=0;
    if(pointer.kind==='cover'){
      if(!cancelled&&!pointer.moved&&Math.hypot(event.clientX-pointer.x,event.clientY-pointer.y)<=6)beginReading();
      return;
    }
    if(pointer.kind==='edge'&&motion?.mode==='drag'){
      const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;
      if(!cancelled&&Math.abs(dx*pointer.axisX+dy*pointer.axisY-pointer.value*pointer.length)>1){
        sampleEdge(pointer,dx,dy,event.timeStamp);
      }
      const velocity=event.timeStamp-pointer.last<92?pointer.velocity:0;
      const commit=!cancelled&&(pointer.value>=.43||(pointer.value>.08&&velocity>.00105));
      stopTurn(motion,commit,velocity);
    }else if(pointer.kind==='edge'&&!cancelled&&!pointer.moved){
      turn(page+pointer.direction);
    }else if(pointer.kind==='edge'&&!cancelled&&reduced.matches&&page===0&&pointer.direction<0&&pointer.value>=.43){
      turn(-1);
    }else if(hoverLift>.004)requestFrame();
  }
  area.addEventListener('pointerup',event=>endDrag(event,false));
  area.addEventListener('pointercancel',event=>endDrag(event,true));
  area.addEventListener('lostpointercapture',event=>endDrag(event,true));
  area.addEventListener('pointerleave',()=>{
    if(!drag)paintHover(null);
  });
  coverButton.addEventListener('click',beginReading);
  show(prepare(page));new ResizeObserver(layout).observe(area);layout();
  if(waitingForCover){
    showCover();
  }else{
    if(!reduced.matches)openIntro();
  }
  const preload=(()=>{
    const order=chapters.map((_,i)=>i).filter(i=>i!==page).sort((a,b)=>Math.abs(a-page)-Math.abs(b-page));
    const next=()=>{
      if(!order.length)return;
      if(!motion)bakeFoldedPages(prepare(order.shift()));
      if(order.length)window.requestIdleCallback(next,{timeout:900});
    };
    return next;
  })();
  if('requestIdleCallback' in window)window.requestIdleCallback(preload,{timeout:1600});
}
start();

