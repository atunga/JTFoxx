// Curved bundles of optical fibres. At the first handoff each curve converges on the projected centre-piece rim.
function current(root){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d'),R=random(717),off=document.createElement('canvas'),blur=off.getContext('2d')
 const fibres=Array.from({length:440},(_,i)=>({x:R()*2-1,b:R(),r:R(),s:R(),f:R(),p:R(),band:i%3}))
 const stars=Array.from({length:190},()=>[R(),R(),R(),R()])
 canvas.className='fibres';root.append(canvas)
 let w,h,m,S,X,Y
 function resize(a,b,portrait){
   w=a;h=b;m=portrait
   const k=Math.min(devicePixelRatio,1.55,2220/w)
   canvas.width=w*k;canvas.height=h*k;c.setTransform(k,0,0,k,0,0)
   off.width=w/5;off.height=h/5
   S=m?Math.min(w*1.16,h*.6):Math.min(w*.58,h*.99)
   X=m?w*.54:w*.772;Y=m?h*.264:h*.502
 }
 function draw(t,q,rim){
   const intensity=1-ramp(q,.302,.418)
   canvas.style.opacity=intensity
   if(!intensity)return
   const u=ramp(q,.009,.156),v=ramp(q,.084,.283)
   c.clearRect(0,0,w,h)
   c.save();c.globalCompositeOperation='lighter'
   const scale=S*(1+.26*u-.4*v),cx=X-(m?.04:.032)*w*u,cy=Y-.012*h*u
   c.translate(cx,cy);c.scale(scale,scale)
   const gradient=c.createLinearGradient(.04,-.4,-.08,.46)
   for(const [n,col] of [[0,'#4d38ab'],[.22,'#7768ff'],[.38,'#418ae0'],[.56,'#3cd8ec'],[.73,'#69f2eb'],[1,'#2465a2']])gradient.addColorStop(n,col)
   const glint=c.createLinearGradient(.3,-.5,-.43,.47)
   glint.addColorStop(0,'#7bb2ff');glint.addColorStop(.5,'#bcffff');glint.addColorStop(.73,'#bcf4fa');glint.addColorStop(1,'#8e75fd')
   let nodes=[]
   const count=m?300:440
   for(let n=0;n<count;n++){
     const {x,b,r,s,f,p,band}=fibres[n]
     const gather=ramp(v,.34*r,1-.23*s),weight=1-.72*gather
     if(gather>.999&&n%4)continue
     let k=x*(band===1?.58:1)*(r<.09?1.6:1),phase=TAU*b,jitter=(s-.5)*.012*(f<.13?5:1)
     let sway=.03*sin(t*.42+band*.73),points=[]
     let bend=.016*sin(t*.6+phase)*r
     const net=[
       [.72+.45*k,-.69],[.28+k*.29,-.41+k*.12],[-.18+.09*k,-.32+k*.156+sway],
       [-.31+k*.1,-.044+.018*k+sway],[-.12+k*.03,.108+.10*k+sway],
       [.205+.095*k,.008+.122*k],[.192+.075*k,-.18+.095*k-sway],
       [-.022+.105*k,-.046+.062*k-sway],[-.122+.12*k,.225-.048*k],[-.39+.19*k,.414-.10*k],[-.95,.73+.29*k]
     ]
     for(let j=0;j<net.length;j++){
       const a=j/10
       const startX=net[j][0]+(band-1)*.039*sin(j+t*.36)+bend+jitter
       const startY=net[j][1]+(band-1)*.044*cos(j*.93+t*.27)+bend-jitter
       const beamX=(.5-a)*1.32,beamY=(a-.46)*.52+sin(a*TAU+.6+t*.35)*.135 + k*(.014+.49*Math.abs(a-.5))*cos(a*4.7+band*1.1+t*.26)+jitter
       points.push([lerp(startX,beamX,u),lerp(startY,beamY,u)])
     }
     c.beginPath()
     const offset=Math.floor(b*24)+12
     const spread=(x*.016+jitter*.48)*(1-.66*gather)
     const target=(index,axis)=>{const pt=rim[(index+offset)%144];return axis===0?(pt.x-cx)/scale+spread:(pt.y-cy)/scale+spread*.76}
     c.moveTo(gather?lerp(points[0][0],target(0,0),gather):points[0][0],gather?lerp(points[0][1],target(0,1),gather):points[0][1])
     let key=(p+t*(.038+.036*r))%1*10
     for(let j=0;j<10;j++){
       const a=points[Math.max(0,j-1)],b=points[j],d=points[j+1],e=points[Math.min(j+2,10)]
       let x1=b[0]+(d[0]-a[0])/6,y1=b[1]+(d[1]-a[1])/6,x2=d[0]-(e[0]-b[0])/6,y2=d[1]-(e[1]-b[1])/6
       if(!gather)c.bezierCurveTo(x1,y1,x2,y2,...d)
       else{
         const start=Math.round(j*14.4),end=Math.round((j+1)*14.4)
         for(let idx=start+1;idx<=end;idx++){
           const z=(idx-start)/(end-start),l=1-z
           const ax=b[0]*l*l*l+3*l*z*(l*x1+z*x2)+d[0]*z*z*z
           const ay=b[1]*l*l*l+3*l*z*(l*y1+z*y2)+d[1]*z*z*z
           c.lineTo(lerp(ax,target(idx,0),gather),lerp(ay,target(idx,1),gather))
         }
       }
       if(key>=j&&key<j+1&&f<.52){
         const z=key-j,l=1-z
         let nx=b[0]*l*l*l+3*l*z*(l*x1+z*x2)+d[0]*z*z*z,ny=b[1]*l*l*l+3*l*z*(l*y1+z*y2)+d[1]*z*z*z
         if(gather){const idx=Math.floor(key*14.4);nx=lerp(nx,target(idx,0),gather);ny=lerp(ny,target(idx,1),gather)}
         nodes.push([nx,ny,r])
       }
     }
     c.strokeStyle=f>.94?glint:gradient;c.lineWidth=(.38+.82*r*r)/scale
     c.globalAlpha=(.055+.33*pow(b,4))*lerp(weight,n%4?0:1.12,ramp(gather,.91,.999))*(m?1.02:Math.min(1,S/680+.1))
     c.stroke()
   }
   for(const [x,y,r] of nodes){
     c.globalAlpha=(.15+.67*r)*(1-.75*v)
     c.fillStyle=y<-.12?'#c7ceff':'#bcffff'
     c.beginPath();c.arc(x,y,(.4+1.27*r*r)/scale,0,TAU);c.fill()
     c.globalAlpha*=.11;c.beginPath();c.arc(x,y,(1+4*r*r)/scale,0,TAU);c.fill()
   }
   for(const [a,b,r,k] of stars){
     c.globalAlpha=(.2+.14*sin(k*66+t))*r
     c.fillStyle='#a8dfff';c.beginPath();c.arc(a*1.1-.55,b-.5+.04*sin(t*.27+k*30),(.5+2*k**7)/scale,0,TAU);c.fill()
   }
   c.restore()
   blur.clearRect(0,0,off.width,off.height);blur.drawImage(c.canvas,0,0,off.width,off.height)
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.42;c.filter='blur(9px)';c.drawImage(off,0,0,w,h);c.restore()
 }
 return {resize,draw}
}
