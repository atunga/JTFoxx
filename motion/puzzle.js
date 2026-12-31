// A solid, bevelled nine-part puzzle. Opposite edges use complementary profiles.
function puzzle(root){
 const T=THREE, canvas=document.createElement('canvas')
 let gl
 try{
   const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
   if(context)gl=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true})
 }catch(err){gl=null}
 const ctx=gl?null:canvas.getContext('2d')
 canvas.className='pieces'
 root.append(canvas)
 const scene=new T.Scene(), cam=new T.PerspectiveCamera(32,1,.1,60),group=new T.Group()
 cam.position.z=10;scene.add(group)
 const pieces=[],R=random(282),geos=[],mats=[],marks=[]
 const vertexShader=`varying vec3 n,pos,local;
 void main(){local=position;vec4 p=modelViewMatrix*vec4(position,1.);pos=p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}`
 const fragmentShader=`varying vec3 n,pos,local;
 uniform float core, pulse, t, reveal;
 float panel(float k,float y,float width){return 1.-smoothstep(width,width+.055,abs(k-y));}
 void main(){
 vec3 N=normalize(n),V=normalize(-pos),R=reflect(-V,N);
 float f=pow(max(0.,1.-abs(dot(N,V))),3.);
 float strip=panel(R.x+.46*R.y,.55,.042)+panel(R.y,-.54,.092)+panel(R.x,.84,.027);
 float ref=pow(max(0.,dot(R,normalize(vec3(-.53,.33,.76)))),12.);
 float sheen=pow(max(0.,dot(R,normalize(vec3(.2,.87,.37)))),16.);
 float brushed=.018*fract(sin(dot(floor(local.xy*vec2(15.,955.)),vec2(13.321,47.231)))*33113.);
 vec3 ice=vec3(.29,.81,.94);
 vec3 chrome=vec3(.055,.088,.14)+vec3(.09,.14,.195)*ref+sheen*.18;
 vec3 teal=vec3(.018,.12,.17)+vec3(.03,.21,.29)*ref+vec3(.02,.09,.11)*R.y+ice*(.18+.12*sin(4.*local.x+6.*local.y+t*.57));
 vec3 color=mix(chrome,teal,core);
 color*=.83+.17*cos(local.y*5.+local.x*3.);
 float side=1.-smoothstep(-.084,.088,local.z);
 color*=1.-side*.46;
 color+=brushed+(ice*.75+.23)*strip*(.21+.36*side)+f*(.45+.35*core)*ice;
 color+=.32*panel(R.x+.32*R.z,-.77,.2)*ice+.14*max(.0,R.y);
 color+=vec3(.11,.69,.86)*pulse+.115*ice*core*panel(R.x+.33*local.y,.78*sin(t*.38),.12);
 color+=vec3(.005,.054,.08)*sin(local.x*3.+t*.8)*core;
 gl_FragColor=vec4(color,reveal);
 }`
 const glow=new T.MeshBasicMaterial({color:0xafffff}),chip=new T.MeshBasicMaterial({color:0x081626}),wire=new T.LineBasicMaterial({color:0x9cffff,transparent:true,opacity:.78})
 mats.push(glow,chip,wire)
 // Glyphs on the surrounding pieces stand for the data sources and actions in the example.
 const icons=[
   'M4 4h16v16H4z M8 9h8M8 13h6M8 17h4',
   'M3 5h18v14H3z M3 6l9 7 9-7',
   'M12 3l9 5v9l-9 5-9-5V8z M3 8l9 5 9-5M12 13v9',
   'M20 20v-1a6 6 0 0 0-6-5h-4a6 6 0 0 0-6 5v1 M16 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0',
   'M3 10a9 9 0 1 1 2 8 M3 4v6h6 M12 7v5l4 2',
   'M4 4h11l5 5v12H4z M14 4v6h6 M8 15l3 3 5-6',
   'M3 4h10l9 9-9 9-10-10z M10 9a1 1 0 1 1-2 0a1 1 0 1 1 2 0',
   'M3 5h18v16H3z M7 3v5M17 3v5M3 11h18 M8 16l3 2 5-4'
 ]
 function engrave(part){
   const sign=document.createElement('canvas')
   sign.width=sign.height=160
   const brush=sign.getContext('2d')
   brush.scale(160/24,160/24)
   brush.lineWidth=1.35;brush.strokeStyle='#d6f5ff';brush.lineCap='round';brush.lineJoin='round'
   brush.stroke(new Path2D(icons[marks.length]))
   part.sign=sign;marks.push(part)
   if(!gl)return
   const texture=new T.CanvasTexture(sign)
   const ink=new T.MeshBasicMaterial({map:texture,transparent:true,opacity:0,depthWrite:false})
   mats.push(texture,ink)
   part.symbol=mesh(new T.PlaneGeometry(.282,.282),ink,part.tile,0,0,.116)
 }
 function profile(x,y){
   const path=new T.Shape(),r=.065
   path.moveTo(-.5+r,-.5)
   const dirs=[0,x===1?0:(x===0?-1:1),0,x===-1?0:(x===0?-1:1)]
   // Vertically the middle tile has a socket on its lower edge and a tab on top.
   dirs[0]=y===-1?0:-1;dirs[2]=y===1?0:1
   for(let j=0;j<4;j++){
     const k=dirs[j],a=j*PI/2
     const p=(x,y)=>[cos(a)*x-sin(a)*y,sin(a)*x+cos(a)*y]
     if(k){
       path.lineTo(...p(-.14,-.5))
       path.bezierCurveTo(...p(-.017,-.5),...p(-.144,-.5-.065*k),...p(-.144,-.5-.15*k))
       path.bezierCurveTo(...p(-.144,-.5-.34*k),...p(.144,-.5-.34*k),...p(.144,-.5-.15*k))
       path.bezierCurveTo(...p(.144,-.5-.065*k),...p(.017,-.5),...p(.14,-.5))
     }
     path.lineTo(...p(.5-r,-.5));path.quadraticCurveTo(...p(.5,-.5),...p(.5,-.5+r))
   }
   path.closePath();return path
 }
 function mesh(geo,mat,parent,x=0,y=0,z=0){
   const obj=new T.Mesh(geo,mat);geos.push(geo);parent.add(obj);obj.position.set(x,y,z);return obj
 }
 for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){
   const main=x===0&&y===0
   const mat=new T.ShaderMaterial({vertexShader,fragmentShader,transparent:!main,uniforms:{reveal:{value:1},core:{value:+main},pulse:{value:0},t:{value:0}}})
   mats.push(mat)
   const shape=profile(x,y)
   const geo=new T.ExtrudeGeometry(shape,{curveSegments:13,depth:.165,bevelEnabled:true,bevelThickness:.028,bevelSize:.021,bevelSegments:5})
   geo.translate(0,0,-.0825)
   const tile=mesh(geo,mat,group)
   const outline=shape.getSpacedPoints(144).map(p=>new T.Vector3(p.x,p.y,.111))
   const projected=outline.map(()=>new T.Vector3())
   const part={x,y,tile,main,outline,projected,phase:R()*TAU,spin:R()-.5}
   pieces.push(part)
   if(!main)engrave(part)
   if(main){
     mesh(new T.BoxGeometry(.27,.27,.046),glow,tile,0,0,.119)
     mesh(new T.BoxGeometry(.253,.253,.044),chip,tile,0,0,.132)
     mesh(new T.BoxGeometry(.195,.195,.014),mat,tile,0,0,.157)
     for(let j=-4;j<=4;j++)for(let r=0;r<4;r++){
       const theta=r*PI/2
       const stripe=mesh(new T.BoxGeometry(.007,.033,.007),glow,tile,.144*cos(theta)-j*.024*sin(theta),.144*sin(theta)+j*.024*cos(theta),.127)
       stripe.rotation.z=theta+PI/2
     }
     for(let k=0;k<4;k++)for(let j=-3;j<=3;j++){
       const a=k*PI/2,point=(x,y)=>new T.Vector3(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),.114)
       let l=k===0&&Math.abs(j)<2?(j===0?.64:.555):(Math.abs(j)>=2?.32+.053*(Math.abs(j)-2):.153+.015*Math.abs(j))
       const pts=[point(j*.032,.13),point(j*.032,.16),point(j*.115,j===0?.19:l-.04),point(j*.115,l)]
       if(Math.abs(j)<2&&!(k===0&&j===0))pts.splice(1,2)
       if(k===0&&Math.abs(j)<2)pts.splice(1,pts.length-2,point(j*.032,.39),point(j*.062,.46),point(j*.062,l))
       const g=new T.BufferGeometry().setFromPoints(pts);geos.push(g);tile.add(new T.Line(g,wire))
       mesh(new T.SphereGeometry(.012,10,8),glow,tile,...pts.at(-1).toArray())
     }
   }
 }
 // Soft halo underneath the interlocking pieces.
 const plane=new T.PlaneGeometry(8,8),aura=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{on:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float on;void main(){gl_FragColor=vec4(.08,.63,1.,exp(-18.*dot(v-.5,v-.5))*(.13+.19*on));}'})
 mats.push(aura);mesh(plane,aura,group,0,0,-.45)
 let w,h,m
 const core=pieces.find(p=>p.main)
 function resize(a,b,portrait){
   w=a;h=b;m=portrait
   const pixelRatio=Math.min(1.6,devicePixelRatio,2400/w)
   if(gl){gl.setPixelRatio(pixelRatio);gl.setSize(w,h,false)}
   else{canvas.width=w*pixelRatio;canvas.height=h*pixelRatio;ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0)}
   cam.aspect=w/h;cam.updateProjectionMatrix()
 }
 const transform=new T.Matrix4()
 function project(part){
   transform.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(part.tile.matrixWorld)
   part.outline.forEach((pt,i)=>{
     const p=part.projected[i].copy(pt).applyMatrix4(transform)
     p.x=(1+p.x)*w/2;p.y=(1-p.y)*h/2
   })
 }
 // A browser without WebGL still gets the same geometry and scroll choreography.
 function flatDraw(){
   ctx.clearRect(0,0,w,h)
   for(const part of [...marks,core]){
     const {tile,main,projected}=part
     if(!tile.visible)continue
     if(!main)project(part)
     ctx.globalAlpha=tile.material.uniforms.reveal.value
     const path=new Path2D()
     for(const p of projected)path.lineTo(p.x,p.y)
     path.closePath()
     const point=(x,y)=>new T.Vector3(x,y,.111).applyMatrix4(tile.matrixWorld).project(cam)
     const a=point(0,0),b=point(.5,0),c=point(0,-.5)
     const x=(a.x+1)*w/2,y=(1-a.y)*h/2,r=(b.x-a.x)*w/2
     const color=ctx.createLinearGradient(x-r,y-r,x+r,y+r)
     color.addColorStop(0,main?'#36c0d8':'#57758c');color.addColorStop(.6,main?'#094262':'#203447');color.addColorStop(1,main?'#218699':'#172332')
     ctx.save();ctx.translate(0,r*.11);ctx.fillStyle='#0e283f';ctx.fill(path);ctx.restore()
     ctx.fillStyle=color;ctx.fill(path);ctx.strokeStyle=main?'#a1f8ff':'#7297ac';ctx.stroke(path)
     ctx.save()
     ctx.transform((b.x-a.x)*w,(a.y-b.y)*h,(c.x-a.x)*w,(a.y-c.y)*h,x,y)
     if(main){
       ctx.strokeStyle='#a4eeff';ctx.lineWidth=.006;ctx.strokeRect(-.115,-.115,.23,.23)
       for(let n=0;n<4;n++){
         ctx.rotate(PI/2)
         for(let j=-2;j<=2;j++){ctx.beginPath();ctx.moveTo(j*.044,.116);ctx.lineTo(j*.17,.17+Math.abs(j)*.06);ctx.stroke()}
       }
     }else ctx.drawImage(part.sign,-.14,-.14,.28,.28)
     ctx.restore()
   }
 }
 function draw(t,u,v,q,op){
   canvas.style.opacity=op
   if(q<.07)return null
   const fw=20*Math.tan(16*PI/180),ratio=w/h
   const cy=m?(h<745?.275:.287):.517
   cam.setViewOffset(w,h,w*(m?0:-.253),h*(.5-cy+.032*v),w,h)
   const size=m?Math.min(.32,.76*ratio):Math.min(.62,.38*ratio)
   const zoom=lerp(lerp(2.22,.66,u),.90,v)
   group.scale.setScalar(size*fw/3.37*zoom)
   group.rotation.set(-.27-.4*u+.25*v+.055*sin(t*.6),-.41+.51*u-.21*v+.10*sin(t*.46),-.23+.79*u-.76*v+.035*cos(t*.8))
   group.position.y=.029*cos(t*.8)
   aura.uniforms.on.value=v
   for(const {tile,x,y,main,phase,spin,symbol} of pieces){
     const lag=(2-x-y)*.04
     const f=main?ramp(v,.34,.99):ramp(v,.01+lag,.78+lag)
     const gap=1.06+.58*u*(1-f)+(1-u)*1.22
     const drift=sin(t*.65+phase)
     tile.position.set(x*gap,y*gap,main?(1-f)*(.018+.75*u+.026*drift):(1-f)*(.25*drift-1.48*(1-u)))
     tile.rotation.set((1-f)*(main?.12:.42*spin),(1-f)*(main?.09*cos(t*.67):.24*drift),(1-f)*spin*.18)
     const uni=tile.material.uniforms
     uni.reveal.value=main?1:ramp(u,.39+lag,.91+lag*.4)
     tile.visible=uni.reveal.value>.01
     if(symbol)symbol.material.opacity=uni.reveal.value*.88
     uni.t.value=t
     uni.pulse.value=Math.exp(-Math.pow((q-.888-.017*(x-y))*46,2))*.36+v*.025*(1+sin(t*1.8-x-y))
   }
   if(gl&&op>0)gl.render(scene,cam)
   else{cam.updateMatrixWorld();group.updateMatrixWorld(true)}
   if(q<.425||!gl)project(core)
   if(!gl&&op>0)flatDraw()
   return core.projected
 }
 return {resize,draw,dispose(){for(const x of [...geos,...mats])x.dispose();gl?.dispose();gl?.forceContextLoss()}}
}
