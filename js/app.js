/*!
 * Taller de stickers — app web para crear stickers con fotos.
 * Código libre bajo licencia MIT (ver LICENSE).
 * El archivo está organizado en bloques marcados con "---------- nombre" en comentarios.
 * Busca esos marcadores para encontrar cada parte (ver docs/ARQUITECTURA.md).
 */

{

const $=id=>document.getElementById(id);
const S={shape:'circle',tpl:'sello',zoom:1,ox:0,oy:0,rot:0,flip:false,img:null,view:'plancha'};
const SHAPES=[['circle','Círculo','<circle cx="12" cy="12" r="9"/>'],['scallop','Sello ondulado','<path d="M12 3l2 1.6 2.5-.4 1 2.3 2.3 1-.4 2.5L21 12l-1.6 2 .4 2.5-2.3 1-1 2.3-2.5-.4L12 21l-2-1.6-2.5.4-1-2.3-2.3-1 .4-2.5L3 12l1.6-2-.4-2.5 2.3-1 1-2.3 2.5.4z"/>'],['oval','Óvalo','<ellipse cx="12" cy="12" rx="7" ry="9.5"/>'],['arch','Arco','<path d="M5 21V10a7 7 0 0 1 14 0v11z"/>'],['square','Cuadrado','<rect x="3.5" y="3.5" width="17" height="17" rx="4"/>'],['hex','Hexágono','<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/>'],['card','Tarjeta','<rect x="2.5" y="6" width="19" height="12" rx="2"/>'],['heart','Corazón','<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'],['burst','Estallido','<path d="M12 2l2 3.4 3.8-1.1-.4 3.9 3.6 1.6-2.6 2.9 2.2 3.2-3.8.9-.2 3.9L12 18.8l-3.6 1.9-.2-3.9-3.8-.9 2.2-3.2L4 9.8l3.6-1.6-.4-3.9 3.8 1.1z"/>'],['portrait','Retrato','<rect x="5" y="2.5" width="14" height="19" rx="1.5"/>'],['silueta','Silueta','<path d="M12 3.5a4 4 0 0 1 4 4c0 2-1 3.2-2 3.8 3.6.8 6 3.4 6 7.2v2H4v-2c0-3.8 2.4-6.4 6-7.2-1-.6-2-1.8-2-3.8a4 4 0 0 1 4-4z"/>']];
const TPLS=[['sello','Etiqueta a sangre'],['aro','Aro mate'],['marco','Marco color'],['vinilo','Vinilo completo'],['burst','Estallido'],['glitch','Glitch'],['halftone','Halftone tinta'],['duo','Duotono'],['troquel','Troquel'],['sil','Silueta borde blanco'],['silsin','Silueta sin borde'],['sildoble','Silueta doble borde'],['licencia','Licencia de DJ'],['vip','Pase VIP'],['ticket','Boleta'],['hello','Hola, me llamo'],['carta','Carta coleccionable'],['polaroid','Polaroid'],['fotomaton','Fotomatón'],['postal','Sello postal'],['sebusca','Se busca'],['revista','Portada de revista'],['editorial','Editorial'],['corazon','Corazón']];
const FORCE={sil:'silueta',silsin:'silueta',sildoble:'silueta',licencia:'card',vip:'pass',ticket:'ticket',hello:'hello',carta:'portrait',polaroid:'portrait',fotomaton:'strip',postal:'stamp',sebusca:'portrait',revista:'portrait',corazon:'heart',burst:'burst',vinilo:'circle'};
const BASE={side:'A',top:'Lado A — Stereo — 33 1/3 RPM',bot:'© 2026 All rights reserved',name:'Nombre',num:'001',a:'#e3261c',b:'#0e0d0d',tc:'#ffffff',tf:'500|Montserrat',tcase:'up',ts:100,tk:100,tr:0,rings:true,nf:'i400|"Instrument Serif"',ns:100,ny:0,bd:0,bcSel:'w'};
const CATS=[['circ','Círculos'],['sil','Siluetas'],['pase','Tarjetas y pases'],['retro','Retro'],['forma','Formas']];
const PRESETS=[
 ['Lado A','Tu etiqueta a sangre','circ',{tpl:'sello',shape:'circle'}],
 ['Noir','Aro negro mate','circ',{tpl:'aro',shape:'circle',top:'Sesiones de estudio',bot:'Vol. 01 — 2026'}],
 ['Cara troquelada','Silueta con borde blanco','sil',{tpl:'sil',shape:'silueta',bd:3.5,ns:0}],
 ['Licencia de DJ','Tarjeta tipo licencia','pase',{tpl:'licencia',shape:'card',a:'#2d4f9e',top:'Club de DJs',bot:'2026',bd:3}],
 ['Halftone azul','Cara en puntos, una tinta','sil',{tpl:'halftone',shape:'silueta',a:'#1b3fb5',bd:3,ns:0}],
 ['Pase VIP','All access backstage','pase',{tpl:'vip',shape:'pass',a:'#e3261c',b:'#141213',top:'Tu evento',bot:'2026',bd:2.5}],
 ['Polaroid','Foto instantánea','retro',{tpl:'polaroid',shape:'portrait',bd:0}],
 ['Vinilo completo','Disco con tu foto','circ',{tpl:'vinilo',shape:'circle',top:'Lado A — Stereo',bot:'Side A — 33 1/3',bd:2.5}],
 ['Boleta','Entrada con talón','pase',{tpl:'ticket',shape:'ticket',a:'#e3261c',b:'#141213',top:'Tu evento',bot:'Sábado · 10 p. m.',bd:2.5}],
 ['Sello postal','Estampilla dentada','retro',{tpl:'postal',shape:'stamp',a:'#1b3fb5',top:'Correo de stickers'}],
 ['Crema','Aro claro, texto tinta','circ',{tpl:'aro',shape:'circle',b:'#efe8da',tc:'#1b1716',top:'Edición limitada',bot:'Hecho a mano — 2026',nf:'400|"Archivo Black"',ns:70}],
 ['Sello dorado','Ondas y marco','circ',{tpl:'marco',shape:'scallop',a:'#b8902b',top:'Original',bot:'Certificado — 2026',tf:'400|"Archivo Black"',tk:180}],
 ['Estallido','Starburst con cinta','forma',{tpl:'burst',shape:'burst',a:'#ffd23f',b:'#141213',top:'¡En vivo!',bd:2.5}],
 ['Glitch','Señal RGB','circ',{tpl:'glitch',shape:'circle',bd:2.5}],
 ['Silueta sin borde','Solo el recorte','sil',{tpl:'silsin',shape:'silueta',ns:0}],
 ['Doble borde','Blanco + color','sil',{tpl:'sildoble',shape:'silueta',a:'#e3261c',bd:3,ns:0}],
 ['Duotono silueta','Dos tintas','sil',{tpl:'duo',shape:'silueta',a:'#ff8fc7',b:'#2a0d3a',bd:3,ns:0}],
 ['Hola, me llamo','Etiqueta de nombre','pase',{tpl:'hello',shape:'hello',a:'#e3261c',bd:2}],
 ['Carta coleccionable','Con estadísticas','pase',{tpl:'carta',shape:'portrait',a:'#2d4f9e',b:'#141213',top:'DJ de la noche',bot:'Edición 2026',bd:2}],
 ['Fotomatón','Tira de 4 fotos','retro',{tpl:'fotomaton',shape:'strip',bot:'Fotomatón · 2026'}],
 ['Se busca','Cartel del viejo oeste','retro',{tpl:'sebusca',shape:'portrait',a:'#8c1c2b',bot:'$1.000.000',bd:2}],
 ['Portada de revista','Tu cara en portada','retro',{tpl:'revista',shape:'portrait',a:'#ff2b2b',top:'BEAT',bot:'Nov 2026',bd:2}],
 ['Arco editorial','Foto en arco tipo revista','retro',{tpl:'editorial',shape:'arch',top:'Edición de noviembre',bd:2}],
 ['Corazón','Foto en corazón','forma',{tpl:'corazon',shape:'heart',bd:3}],
 ['Halftone círculo','Puntos en círculo','circ',{tpl:'halftone',shape:'circle',a:'#e3261c',ns:0}],
 ['Duotono','Rosa y violeta','circ',{tpl:'duo',shape:'circle',a:'#ff8fc7',b:'#2a0d3a',nf:'400|"Archivo Black"',top:'Club de fans'}],
 ['Cromo','Aro plateado ondulado','circ',{tpl:'aro',shape:'scallop',b:'#9aa0a8',tc:'#101214',top:'Y2K — Sound system',bot:'Limited — 2026',tf:'700|"Space Grotesk"'}],
 ['Marco hexágono','Marco color','forma',{tpl:'marco',shape:'hex',a:'#2f7a4f',top:'Hecho a mano',bot:'2026'}]];
const PALS=[['Rojo sesión','#e3261c','#0e0d0d','#ffffff'],['Noir','#ffffff','#0e0d0d','#ffffff'],['Crema','#e3261c','#efe8da','#1b1716'],['Azul tinta','#1b3fb5','#0e1a3d','#ffffff'],['Oro','#b8902b','#141210','#f6e7c1'],['Chicle','#ff8fc7','#2a0d3a','#ffffff'],['Lima','#b6f36a','#13240c','#ffffff'],['Plata','#c9ced6','#9aa0a8','#101214']];
const FIELDS=['side','top','bot','name','num','a','b','tc','tf','tcase','ts','tk','tr','nf','ns','ny','bd','bcSel'];const IDS={side:'tSide',bd:'bd',bcSel:'bcSel',top:'tTop',bot:'tBot',name:'tName',num:'tNum',a:'cA',b:'cB',tc:'tc',tf:'tf',tcase:'tcase',ts:'ts',tk:'tk',tr:'tr',nf:'nf',ns:'ns',ny:'ny'};
function setFields(o){FIELDS.forEach(k=>{if(o[k]!==undefined)$(IDS[k]).value=o[k]});if(o.rings!==undefined)$('rings').checked=o.rings;outs()}

/* ---------- geometry */
const CH=.63;
function box(sh,N,i){if(XB[sh]){const[x,y,w,h]=XB[sh];return[x*N+i,y*N+i,w*N-2*i,h*N-2*i]}if(sh==='card')return[i,N*(1-CH)/2+i,N-2*i,N*CH-2*i];if(sh==='oval')return[N*.11+i,i,N*.78-2*i,N-2*i];if(sh==='arch')return[N*.12+i,i,N*.76-2*i,N-2*i];return[i,i,N-2*i,N-2*i]}
function path(c,sh,N,i){c.beginPath();const m=N/2;
 if(XP[sh]){const P=xpts(sh),[bx,by,bw,bh]=XB[sh],cx=(bx+bw/2)*N,cy=(by+bh/2)*N,k=i?1-2*i/(Math.min(bw,bh)*N):1;P.forEach(([x,y],j)=>{const X=cx+(x*N-cx)*k,Y=cy+(y*N-cy)*k;j?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();return}
 if(sh==='circle')c.arc(m,m,m-i,0,Math.PI*2);
 else if(sh==='oval')c.ellipse(m,m,N*.39-i,m-i,0,0,Math.PI*2);
 else if(sh==='card'){const[x,y,w,h]=box(sh,N,i);c.roundRect(x,y,w,h,Math.max(N*.045-i*.5,2))}
 else if(sh==='silueta')c.rect(0,0,N,N);
 else if(sh==='square')c.roundRect(i,i,N-2*i,N-2*i,Math.max(N*.15-i*.6,2));
 else if(sh==='arch'){const x0=N*.12+i,x1=N*.88-i,rw=(x1-x0)/2,cr=N*.05,yb=N-i;c.moveTo(x0,yb-cr);c.lineTo(x0,i+rw);c.arc(m,i+rw,rw,Math.PI,0);c.lineTo(x1,yb-cr);c.quadraticCurveTo(x1,yb,x1-cr,yb);c.lineTo(x0+cr,yb);c.quadraticCurveTo(x0,yb,x0,yb-cr)}
 else if(sh==='scallop'){const R=m-i,a=N*.024,n=24;for(let k=0;k<=720;k++){const t=k/720*Math.PI*2,r=R-a*(.5-.5*Math.cos(n*t));k?c.lineTo(m+r*Math.cos(t),m+r*Math.sin(t)):c.moveTo(m+r*Math.cos(t),m+r*Math.sin(t))}}
 else if(sh==='hex'){const R=m-i;for(let k=0;k<6;k++){const t=Math.PI/3*k-Math.PI/2;k?c.lineTo(m+R*Math.cos(t),m+R*Math.sin(t)):c.moveTo(m+R*Math.cos(t),m+R*Math.sin(t))}}
 c.closePath()}
const round=sh=>sh==='circle'||sh==='scallop';
/* formas extra como lista de puntos (0..1), sirven para dibujar y para la línea de corte del PDF */
function rrP(x,y,w,h,r,f){const P=[],n=Math.max(80,Math.round((w+h)*400));const per=2*(w+h);for(let k=0;k<n;k++){let s=k/n*per,px,py,nx,ny;if(s<w){px=x+s;py=y;nx=0;ny=1}else if(s<w+h){px=x+w;py=y+s-w;nx=-1;ny=0}else if(s<2*w+h){px=x+w-(s-w-h);py=y+h;nx=0;ny=-1}else{px=x;py=y+h-(s-2*w-h);nx=1;ny=0}
 const cx=Math.min(Math.max(px,x+r),x+w-r),cy=Math.min(Math.max(py,y+r),y+h-r),dx=px-cx,dy=py-cy,d=Math.hypot(dx,dy);if(d>r){px=cx+dx/d*r;py=cy+dy/d*r}const m=f?f(s,px,py):0;P.push([px+nx*m,py+ny*m])}return P}
const XP={
 pass:()=>rrP(.19,.02,.62,.96,.05),portrait:()=>rrP(.11,.02,.78,.96,.03),strip:()=>rrP(.3,.01,.4,.98,.02),hello:()=>rrP(.03,.18,.94,.64,.06),
 ticket:()=>{const y=.27,h=.46,R=.05;return rrP(.02,y,.96,h,.02,(s,px,py)=>{const yc=y+h/2;if((px<.03||px>.97)&&Math.abs(py-yc)<R)return Math.sqrt(R*R-(py-yc)**2);return 0})},
 stamp:()=>rrP(.1,.03,.8,.94,.005,s=>.016*Math.pow(.5+.5*Math.cos(2*Math.PI*s/.04),6)),
 heart:()=>{const P=[];for(let k=0;k<240;k++){const t=k/240*Math.PI*2,x=16*Math.sin(t)**3,y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);P.push([.5+x/34.5,.47-y/34.5])}return P},
 burst:()=>{const P=[];for(let k=0;k<48;k++){const t=k/48*Math.PI*2-Math.PI/2,r=k%2?.43:.5;P.push([.5+r*Math.cos(t),.5+r*Math.sin(t)])}return P}};
const XB={pass:[.19,.02,.62,.96],portrait:[.11,.02,.78,.96],strip:[.3,.01,.4,.98],hello:[.03,.18,.94,.64],ticket:[.02,.27,.96,.46],stamp:[.1,.03,.8,.94],heart:[.02,.02,.96,.9],burst:[0,0,1,1]};
const XC={};const xpts=sh=>XC[sh]||(XC[sh]=XP[sh]());
const mk=N=>{const t=document.createElement('canvas');t.width=t.height=N;return t};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const font=(spec,px)=>{const[w,f]=spec.split('|');return w[0]==='i'?`italic ${w.slice(1)} ${px}px ${f}`:`${w} ${px}px ${f}`};

/* ---------- drawing helpers */
function place(c,o,cx,cy,dw,dh){c.save();c.translate(cx,cy);c.rotate((o.rot||0)*Math.PI/180);if(o.flip)c.scale(-1,1);c.drawImage(o.img,-dw/2,-dh/2,dw,dh);c.restore()}
function photo(c,N,b,o){if(!o.img)return;c.save();c.fillStyle=o.pf||o.a;c.fillRect(b[0],b[1],b[2],b[3]);c.restore();const[x,y,w,h]=b,iw=o.img.naturalWidth,ih=o.img.naturalHeight,s=Math.max(w/iw,h/ih)*o.zoom;place(c,o,x+w/2+o.ox*w,y+h/2+o.oy*h,iw*s,ih*s)}
function subject(N,o){const t=mk(N),g=t.getContext('2d');if(!o.img)return t;const m=N*.075,w=N-2*m,iw=o.img.naturalWidth,ih=o.img.naturalHeight,s=Math.min(w/iw,w/ih)*o.zoom;place(g,o,N/2+o.ox*w,N/2+o.oy*w,iw*s,ih*s);return t}
let noise=null;function grain(c,N,a){if(!noise){noise=mk(160);const g=noise.getContext('2d'),d=g.createImageData(160,160);for(let k=0;k<d.data.length;k+=4){const v=Math.random()*255;d.data[k]=d.data[k+1]=d.data[k+2]=v;d.data[k+3]=255}g.putImageData(d,0,0)}c.save();c.globalAlpha=a;c.globalCompositeOperation='overlay';c.fillStyle=c.createPattern(noise,'repeat');c.fillRect(0,0,N,N);c.restore()}
function vignette(c,N,a){const g=c.createRadialGradient(N/2,N/2,N*.25,N/2,N/2,N*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);c.fillStyle=g;c.fillRect(0,0,N,N)}
const cap=(o,t)=>o.tcase==='up'?t.toUpperCase():t;
function arcText(c,t,N,r,top,px,col,track,spec){c.save();c.font=font(spec,px);c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';const ch=[...t],ws=ch.map(x=>c.measureText(x).width),tot=ws.reduce((a,b)=>a+b,0)+track*(ch.length-1),m=N/2;let th=top?-Math.PI/2-tot/(2*r):Math.PI/2+tot/(2*r);ch.forEach((x,k)=>{const w=ws[k],a=top?th+w/2/r:th-w/2/r;c.save();c.translate(m+r*Math.cos(a),m+r*Math.sin(a));c.rotate(top?a+Math.PI/2:a-Math.PI/2);c.fillText(x,0,0);c.restore();th+=top?(w+track)/r:-(w+track)/r});c.restore()}
function lineText(c,t,x,y,px,col,track,spec){c.save();c.font=font(spec,px);c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';try{c.letterSpacing=track+'px'}catch(e){}c.fillText(t,x,y);c.restore()}
function texts(c,N,o,r,col,inner){const px=N*.021*o.ts/100,tr=N*.009*o.tk/100,rr=r-o.tr*N/1000;if(round(o.shape)){arcText(c,cap(o,o.top),N,rr,true,px,col,tr,o.tf);arcText(c,cap(o,o.bot),N,rr,false,px,col,tr,o.tf)}else{const[x,y,w,h]=box(o.shape,N,inner);const d=o.tr*N/1000;lineText(c,cap(o,o.top),N/2,y+h*(o.shape==='arch'?.2:.075)+d,px,col,tr,o.tf);lineText(c,cap(o,o.bot),N/2,y+h*.93-d,px,col,tr,o.tf)}}
function nameText(c,N,o,y,px,col,shadow=true){if(!o.ns||!o.name)return;c.save();c.font=font(o.nf,px*o.ns/100);c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';if(shadow){c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=N*.02}c.fillText(o.name,N/2,y+o.ny*N/200);c.restore()}
function grow(src,N,r,col){const t=mk(N),g=t.getContext('2d');for(let k=0;k<36;k++){const a=k/36*Math.PI*2;g.drawImage(src,r*Math.cos(a),r*Math.sin(a))}g.drawImage(src,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,N,N);return t}
function halftone(src,N,ink,paper){const G=Math.min(N,260),sm=mk(G),sg=sm.getContext('2d');sg.drawImage(src,0,0,G,G);const d=sg.getImageData(0,0,G,G).data;const t=mk(N),g=t.getContext('2d');g.drawImage(src,0,0);g.globalCompositeOperation='source-in';g.fillStyle=paper;g.fillRect(0,0,N,N);g.globalCompositeOperation='source-atop';g.fillStyle=ink;const cell=N/100,ca=Math.SQRT1_2,L=N*1.5;for(let u=-L;u<L;u+=cell)for(let v=-L;v<L;v+=cell){const x=N/2+(u-v)*ca,y=N/2+(u+v)*ca;if(x<0||y<0||x>=N||y>=N)continue;const k=(Math.floor(y/N*G)*G+Math.floor(x/N*G))*4;if(d[k+3]<20)continue;let l=(.3*d[k]+.59*d[k+1]+.11*d[k+2])/255;l=Math.min(1,Math.max(0,(l-.12)*1.35));const r=cell*.62*Math.sqrt(1-l);if(r<.25)continue;g.beginPath();g.arc(x,y,r,0,7);g.fill()}return t}
function duoize(src,N,o){const g=src.getContext('2d'),d=g.getImageData(0,0,N,N),p=d.data,A=hex(o.b),B=hex(o.a);for(let k=0;k<p.length;k+=4){let l=(.3*p[k]+.59*p[k+1]+.11*p[k+2])/255;l=Math.min(1,Math.max(0,(l-.08)*1.25));p[k]=A[0]+(B[0]-A[0])*l;p[k+1]=A[1]+(B[1]-A[1])*l;p[k+2]=A[2]+(B[2]-A[2])*l}g.putImageData(d,0,0);return src}
function shapePhoto(N,o){const t=mk(N),g=t.getContext('2d');path(g,o.shape,N,0);g.clip();photo(g,N,box(o.shape,N,0),o);return t}
function bars(c,x,y,w,h,seed){let s=0;for(const ch of seed)s=(s*31+ch.charCodeAt(0))>>>0;let p=x;c.fillStyle='#141213';while(p<x+w){s=(s*1103515245+12345)>>>0;const bw=w*(.006+(s%5)*.004);if((s>>3)%3)c.fillRect(p,y,bw,h);p+=bw+w*.007}}
function carnet(c,N,o){const[x,y,w,h]=box('card',N,0);path(c,'card',N,0);c.clip();c.fillStyle='#fff';c.fillRect(x,y,w,h);
 ['#e3261c','#f28c28','#f5d33b','#5cc16b','#3a7be0','#8a52d6'].forEach((col,k)=>{c.save();c.globalAlpha=.22;c.strokeStyle=col;c.lineWidth=h*.055;c.beginPath();c.arc(x+w*1.02,y+h*1.25,h*(.95-k*.055),Math.PI*1.02,Math.PI*1.5);c.stroke();c.restore()});
 const px=x+w*.05,py=y+h*.15,pw=w*.29,ph=h*.6;c.save();c.beginPath();c.rect(px,py,pw,ph);c.clip();c.fillStyle='#ddd';c.fillRect(px,py,pw,ph);photo(c,N,[px,py,pw,ph],o);c.restore();
 lineText(c,cap(o,o.top),x+w*.67,y+h*.13,h*.085*o.ts/100,o.a,0,'700|"Inter Tight"');lineText(c,'CARNET DE MIEMBRO',x+w*.67,y+h*.22,h*.04,'#5e5a57',h*.008,'500|Montserrat');
 [['NOMBRE',o.name],['NÚMERO',o.num],['EMISIÓN',o.bot]].forEach(([l,v],k)=>{const yy=y+h*(.36+k*.14);c.textAlign='left';c.textBaseline='alphabetic';c.font=`600 ${h*.032}px "Inter Tight"`;c.fillStyle=o.a;c.fillText(l,x+w*.39,yy);c.font=`600 ${h*.06}px "Inter Tight"`;c.fillStyle='#141213';c.fillText(v,x+w*.39,yy+h*.07)});
 bars(c,px,y+h*.79,pw,h*.09,o.name+o.num);c.font=`italic ${h*.11}px "Instrument Serif"`;c.fillStyle='#1d2a6b';c.textAlign='center';c.fillText(o.name,x+w*.75,y+h*.9);
 c.strokeStyle='rgba(0,0,0,.12)';c.lineWidth=N*.002;path(c,'card',N,N*.001);c.stroke()}

/* ---------- templates */
function rawSticker(c,N,o){if(!o.img)return;const m=N*.04,w=N-2*m,iw=o.img.naturalWidth,ih=o.img.naturalHeight;
 if(o.shape==='silueta'){const t=mk(N),g=t.getContext('2d'),s=Math.min(w/iw,w/ih);g.drawImage(o.img,N/2-iw*s/2,N/2-ih*s/2,iw*s,ih*s);if(o.bd>0)c.drawImage(grow(t,N,N*o.bd/100,'#fff'),0,0);c.drawImage(t,0,0);return}
 c.save();c.fillStyle='#fff';path(c,o.shape,N,0);c.fill();path(c,o.shape,N,N*o.bd/100);c.clip();const b=box(o.shape,N,N*o.bd/100),s=Math.min(b[2]/iw,b[3]/ih)*(o.shape==='circle'||o.shape==='oval'?.92:1);c.drawImage(o.img,b[0]+b[2]/2-iw*s/2,b[1]+b[3]/2-ih*s/2,iw*s,ih*s);c.restore()}
/* ---------- diseños con layout propio */
function clipRect(c,x,y,w,h,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.clip()}
function photoIn(c,N,o,x,y,w,h,r=0,z=1){c.save();clipRect(c,x,y,w,h,r);photo(c,N,[x,y,w,h],{...o,zoom:o.zoom*z});c.restore()}
function T(c,t,x,y,px,col,spec,al='center',track=0){c.save();c.font=font(spec,px);c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';try{c.letterSpacing=track+'px'}catch(e){}c.fillText(t,x,y);c.restore()}
function fitT(c,t,x,y,px,maxW,col,spec,al='center',track=0){c.save();c.font=font(spec,px);const w=c.measureText(t).width;c.restore();T(c,t,x,y,w>maxW?px*maxW/w:px,col,spec,al,track)}
const AB='400|"Archivo Black"',IT='700|"Inter Tight"',IS='i400|"Instrument Serif"',MO='600|Montserrat';
const X2={
 licencia(c,N,o){const[x,y,w,h]=box('card',N,0);path(c,'card',N,0);c.clip();c.fillStyle='#fbfbf8';c.fillRect(x,y,w,h);
  ['#e3261c','#f28c28','#f5d33b','#5cc16b','#3a7be0','#8a52d6'].forEach((col,k)=>{c.save();c.globalAlpha=.32;c.strokeStyle=col;c.lineWidth=h*.06;c.beginPath();c.arc(x+w*.95,y+h*1.55,h*(1.25-k*.06),Math.PI*1.08,Math.PI*1.62);c.stroke();c.restore()});
  photoIn(c,N,o,x+w*.04,y+h*.12,w*.27,h*.55,0);bars(c,x+w*.04,y+h*.71,w*.27,h*.08,o.name+o.num);
  fitT(c,cap(o,o.top),x+w*.35,y+h*.11,h*.13,w*.42,o.a,AB,'left');T(c,'LICENCIA',x+w*.96,y+h*.08,h*.05,o.a,IT,'right');T(c,'DE DJ',x+w*.96,y+h*.145,h*.05,o.a,IT,'right');
  T(c,'NÚMERO',x+w*.35,y+h*.255,h*.035,'#141213',IT,'left');T(c,o.num,x+w*.5,y+h*.255,h*.065,'#141213',IT,'left');
  const F=[['CAT','PRO'],['BPM','128'],['FLOW','10/10'],['EXP',o.bot]];F.forEach(([l,v],k)=>{const xx=x+w*(.35+k*.155);T(c,l,xx,y+h*.4,h*.04,o.a,IT,'left');T(c,v,xx,y+h*.47,h*.045,'#141213',IT,'left')});
  T(c,'ESTILO',x+w*.35,y+h*.6,h*.04,o.a,IT,'left');T(c,'CLASE',x+w*.55,y+h*.6,h*.04,o.a,IT,'left');T(c,'HOUSE',x+w*.35,y+h*.67,h*.045,'#141213',IT,'left');T(c,'A',x+w*.55,y+h*.67,h*.045,'#141213',IT,'left');
  T(c,o.name.toUpperCase(),x+w*.04,y+h*.86,h*.05,'#141213',IT,'left');T(c,'CLUB DE STICKERS · '+o.bot,x+w*.04,y+h*.93,h*.035,'#141213',MO,'left');
  T(c,o.name,x+w*.7,y+h*.84,h*.12,'#1d2a6b',IS)},
 vip(c,N,o){const[x,y,w,h]=box('pass',N,0);path(c,'pass',N,0);c.clip();c.fillStyle='#fff';c.fillRect(x,y,w,h);c.fillStyle=o.a;c.fillRect(x,y,w,h*.24);
  c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.roundRect(x+w*.36,y+h*.035,w*.28,h*.025,h*.0125);c.fill();
  fitT(c,'ALL ACCESS',x+w/2,y+h*.13,h*.075,w*.86,'#fff',AB);T(c,cap(o,o.top),x+w/2,y+h*.2,h*.025,'#fff',MO,'center',h*.004);
  photoIn(c,N,o,x+w*.08,y+h*.28,w*.84,h*.42,w*.03);fitT(c,o.name.toUpperCase(),x+w/2,y+h*.76,h*.05,w*.86,'#141213',AB);T(c,'BACKSTAGE · VIP',x+w/2,y+h*.81,h*.026,o.a,IT,'center',h*.006);
  c.save();c.beginPath();c.rect(x,y+h*.85,w,h*.15);c.clip();c.fillStyle=o.b;c.fillRect(x,y+h*.85,w,h*.15);c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=h*.012;for(let k=-10;k<20;k++){c.beginPath();c.moveTo(x+k*w*.08,y+h);c.lineTo(x+k*w*.08+h*.15,y+h*.85);c.stroke()}c.restore();
  T(c,'N° '+o.num+' · '+o.bot,x+w/2,y+h*.925,h*.03,'#fff',IT)},
 ticket(c,N,o){const[x,y,w,h]=box('ticket',N,0);path(c,'ticket',N,0);c.clip();c.fillStyle='#f3ead8';c.fillRect(x,y,w,h);grain(c,N,.06);
  c.fillStyle=o.a;c.fillRect(x,y,w*.74,h*.16);T(c,cap(o,o.top),x+w*.37,y+h*.08,h*.08,'#fff',AB,'center',h*.01);
  photoIn(c,N,o,x+w*.04,y+h*.24,h*.66,h*.66,h*.03);const tx=x+w*.04+h*.72;
  T(c,'ENTRADA',tx,y+h*.33,h*.07,o.b,IT,'left',h*.01);fitT(c,o.name.toUpperCase(),tx,y+h*.49,h*.14,w*.74-(tx-x)-w*.02,'#141213',AB,'left');T(c,o.bot,tx,y+h*.65,h*.06,'#141213',MO,'left');T(c,'ADMITE UNO',tx,y+h*.8,h*.05,o.a,IT,'left',h*.01);
  c.save();c.setLineDash([h*.03,h*.025]);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=N*.002;c.beginPath();c.moveTo(x+w*.76,y);c.lineTo(x+w*.76,y+h);c.stroke();c.restore();
  c.save();c.translate(x+w*.875,y+h/2);c.rotate(-Math.PI/2);T(c,'N° '+o.num,0,-h*.02,h*.11,'#141213',AB);T(c,'TALÓN',0,h*.1,h*.05,o.a,IT,'center',h*.01);c.restore()},
 hello(c,N,o){const[x,y,w,h]=box('hello',N,0);path(c,'hello',N,0);c.clip();c.fillStyle=o.a;c.fillRect(x,y,w,h);
  fitT(c,'HOLA',x+w/2,y+h*.15,h*.17,w*.8,'#fff',AB,'center',h*.01);T(c,'me llamo',x+w/2,y+h*.29,h*.07,'#fff',IT);
  c.fillStyle='#fff';c.fillRect(x,y+h*.38,w,h*.48);photoIn(c,N,o,x+w*.05,y+h*.42,h*.4,h*.4,h*.2);fitT(c,o.name,x+w*.05+h*.45+(w*.9-h*.45)/2,y+h*.62,h*.2,w*.9-h*.5,'#141213',IS)},
 carta(c,N,o){const[x,y,w,h]=box('portrait',N,0);path(c,'portrait',N,0);c.clip();c.fillStyle=o.a;c.fillRect(x,y,w,h);c.fillStyle='rgba(255,255,255,.12)';for(let k=0;k<14;k++)c.fillRect(x+k*w*.08,y,w*.02,h);
  c.fillStyle='#f6f1e6';c.beginPath();c.roundRect(x+w*.05,y+h*.03,w*.9,h*.94,w*.03);c.fill();
  fitT(c,o.name,x+w*.09,y+h*.075,h*.05,w*.6,'#141213',AB,'left');T(c,'NV 99',x+w*.91,y+h*.075,h*.04,o.a,AB,'right');
  photoIn(c,N,o,x+w*.09,y+h*.12,w*.82,h*.46,w*.02);c.strokeStyle=o.b;c.lineWidth=N*.006;c.strokeRect(x+w*.09,y+h*.12,w*.82,h*.46);
  T(c,cap(o,o.top),x+w/2,y+h*.62,h*.026,'#5e5a57',IT,'center',h*.004);
  [['FLOW',.92],['BEAT',.85],['SCRATCH',.74],['ACTITUD',.99]].forEach(([l,v],k)=>{const yy=y+h*(.69+k*.065);T(c,l,x+w*.1,yy,h*.03,'#141213',IT,'left');c.fillStyle='rgba(0,0,0,.1)';c.fillRect(x+w*.38,yy-h*.012,w*.5,h*.024);c.fillStyle=o.a;c.fillRect(x+w*.38,yy-h*.012,w*.5*v,h*.024)});
  T(c,o.bot+' · '+o.num,x+w/2,y+h*.95,h*.024,'#5e5a57',MO)},
 polaroid(c,N,o){const[x,y,w,h]=box('portrait',N,0);path(c,'portrait',N,0);c.clip();c.fillStyle='#fbfaf6';c.fillRect(x,y,w,h);photoIn(c,N,o,x+w*.07,y+w*.07,w*.86,w*.98);grain(c,N,.04);
  fitT(c,o.name,x+w/2,y+h*.89,h*.075,w*.84,'#1c1a33',IS)},
 fotomaton(c,N,o){const[x,y,w,h]=box('strip',N,0);path(c,'strip',N,0);c.clip();c.fillStyle='#fff';c.fillRect(x,y,w,h);const fh=(h*.86-w*.08*3)/4;
  for(let k=0;k<4;k++)photoIn(c,N,{...o,ox:o.ox+[0,.04,-.04,0][k],oy:o.oy+[0,0,.03,-.02][k],rot:(o.rot||0)+[0,-3,3,0][k]},x+w*.08,y+w*.08+k*(fh+w*.08),w*.84,fh,0,[1,1.1,1.05,1.2][k]);
  fitT(c,o.name,x+w/2,y+h*.93,h*.035,w*.84,'#141213',IS);T(c,o.bot,x+w/2,y+h*.97,h*.014,'#5e5a57',MO,'center',h*.003)},
 postal(c,N,o){const[x,y,w,h]=box('stamp',N,0);path(c,'stamp',N,0);c.clip();c.fillStyle='#fff';c.fillRect(x,y,w,h);c.fillStyle=o.a;c.fillRect(x+w*.07,y+w*.07,w*.86,h-w*.14);
  photoIn(c,N,o,x+w*.11,y+w*.11,w*.78,h*.72);T(c,'$2.026',x+w*.15,y+w*.17,h*.05,'#fff',AB,'left');
  fitT(c,cap(o,o.top),x+w/2,y+h*.85,h*.045,w*.74,'#fff',AB,'center',h*.004);T(c,o.name,x+w/2,y+h*.905,h*.035,'#fff',IS)},
 sebusca(c,N,o){const[x,y,w,h]=box('portrait',N,0);path(c,'portrait',N,0);c.clip();c.fillStyle='#e9d9b4';c.fillRect(x,y,w,h);grain(c,N,.16);vignette(c,N,.28);
  fitT(c,'SE BUSCA',x+w/2,y+h*.09,h*.11,w*.88,'#2b1d12',AB);T(c,'VIVO O BAILANDO',x+w/2,y+h*.16,h*.03,'#2b1d12',IT,'center',h*.008);
  c.fillStyle='#2b1d12';c.fillRect(x+w*.1,y+h*.19,w*.8,h*.5);const t=mk(N);photoIn(t.getContext('2d'),N,o,x+w*.12,y+h*.2,w*.76,h*.48);c.save();c.filter='sepia(.7) contrast(1.1)';c.drawImage(t,0,0);c.restore();
  fitT(c,o.name.toUpperCase(),x+w/2,y+h*.76,h*.07,w*.84,'#2b1d12',AB);T(c,'RECOMPENSA',x+w/2,y+h*.84,h*.03,'#2b1d12',IT,'center',h*.008);fitT(c,o.bot,x+w/2,y+h*.9,h*.06,w*.84,o.a,AB)},
 revista(c,N,o){const[x,y,w,h]=box('portrait',N,0);path(c,'portrait',N,0);c.clip();photo(c,N,[x,y,w,h],o);const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.3,'rgba(0,0,0,0)');g.addColorStop(.75,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(x,y,w,h);
  fitT(c,cap(o,o.top),x+w/2,y+h*.1,h*.15,w*.92,o.a,AB);T(c,'EDICIÓN '+o.num+' · '+o.bot,x+w/2,y+h*.185,h*.022,'#fff',IT,'center',h*.006);
  T(c,'EXCLUSIVA',x+w*.06,y+h*.62,h*.026,o.a,IT,'left',h*.006);fitT(c,o.name,x+w*.06,y+h*.68,h*.08,w*.6,'#fff',IS,'left');T(c,'El set de la noche',x+w*.06,y+h*.74,h*.03,'#fff',MO,'left');
  c.fillStyle='#fff';c.fillRect(x+w*.72,y+h*.86,w*.22,h*.09);bars(c,x+w*.74,y+h*.87,w*.18,h*.06,o.name)},
 vinilo(c,N,o){path(c,'circle',N,0);c.clip();c.fillStyle='#0b0b0c';c.fillRect(0,0,N,N);c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=N*.0012;for(let r=N*.18;r<N*.49;r+=N*.006){c.beginPath();c.arc(N/2,N/2,r,0,7);c.stroke()}
  const g=c.createConicGradient(.6,N/2,N/2);[[0,0],[.08,.1],[.16,0],[.58,0],[.66,.08],[.74,0]].forEach(([p,a])=>g.addColorStop(p,`rgba(255,255,255,${a})`));c.fillStyle=g;c.fillRect(0,0,N,N);
  c.save();c.beginPath();c.arc(N/2,N/2,N*.17,0,7);c.clip();photo(c,N,[N*.33,N*.33,N*.34,N*.34],o);c.restore();c.fillStyle='#0b0b0c';c.beginPath();c.arc(N/2,N/2,N*.012,0,7);c.fill();
  arcText(c,cap(o,o.top),N,N*.4,true,N*.026*o.ts/100,o.tc,N*.008*o.tk/100,o.tf);arcText(c,cap(o,o.bot),N,N*.4,false,N*.026*o.ts/100,o.tc,N*.008*o.tk/100,o.tf)},
 burst(c,N,o){path(c,'burst',N,0);c.clip();c.fillStyle=o.a;c.fillRect(0,0,N,N);grain(c,N,.1);c.save();c.beginPath();c.arc(N/2,N/2,N*.33,0,7);c.clip();photo(c,N,[N*.17,N*.17,N*.66,N*.66],o);c.restore();
  c.strokeStyle='#fff';c.lineWidth=N*.012;c.beginPath();c.arc(N/2,N/2,N*.33,0,7);c.stroke();c.fillStyle=o.b;c.beginPath();c.roundRect(N*.24,N*.74,N*.52,N*.1,N*.05);c.fill();fitT(c,cap(o,o.top),N/2,N*.79,N*.05,N*.46,'#fff',AB)},
 glitch(c,N,o){path(c,o.shape,N,0);c.clip();c.fillStyle='#000';c.fillRect(0,0,N,N);const b=box(o.shape,N,0);
  [['#ff0040',-1],['#00ffd0',1]].forEach(([col,d])=>{const t=mk(N),g=t.getContext('2d');photo(g,N,b,o);g.globalCompositeOperation='multiply';g.fillStyle=col;g.fillRect(0,0,N,N);c.save();c.globalCompositeOperation='lighter';c.drawImage(t,d*N*.012,0);c.restore()});
  c.save();c.globalAlpha=.55;photo(c,N,b,o);c.restore();c.fillStyle='rgba(0,0,0,.22)';for(let yy=0;yy<N;yy+=N*.008)c.fillRect(0,yy,N,N*.003);
  for(let k=0;k<5;k++){const yy=N*(.2+k*.14),hh=N*.025;c.drawImage(c.canvas,0,yy,N,hh,N*.03*(k%2?1:-1),yy,N,hh)}nameText(c,N,{...o,nf:'400|"Archivo Black"'},N*.82,N*.07,'#fff',false)},
 corazon(c,N,o){path(c,'heart',N,0);c.clip();photo(c,N,box('heart',N,0),o);vignette(c,N,.2);nameText(c,N,{...o,ns:o.name==='Nombre'?0:o.ns},N*.7,N*.07,'#fff')}
};
function render(c,N,o){if(o.shape==='silueta'||!o.bd){renderCore(c,N,o);return}const b=o.bd/100,t=mk(N);renderCore(t.getContext('2d'),N,o);c.clearRect(0,0,N,N);c.save();c.fillStyle=o.bc;path(c,o.shape,N,0);c.fill();const k=1-2*b;c.drawImage(t,N*b,N*b,N*k,N*k);c.restore()}

function renderCore(c,N,o){
 c.clearRect(0,0,N,N);if(o.tpl==='raw'){rawSticker(c,N,o);return}if(X2[o.tpl]&&o.shape!=='silueta'){c.save();X2[o.tpl](c,N,o);c.restore();return}const clip=i=>{path(c,o.shape,N,i);c.clip()};c.save();
 if(o.shape==='silueta'){const sub=subject(N,o),r1=N*(o.tpl==='silsin'?0:o.bd)/100;if(o.tpl==='sildoble')c.drawImage(grow(sub,N,r1+N*.028,o.a),0,0);if(r1>0)c.drawImage(grow(sub,N,r1,o.bc),0,0);
  if(o.tpl==='halftone')c.drawImage(halftone(sub,N,o.a,'#fff'),0,0);else if(o.tpl==='duo')c.drawImage(duoize(sub,N,o),0,0);else c.drawImage(sub,0,0);
  if(o.ns&&o.name&&(o.tpl==='troquel'||o.tpl==='editorial')){c.font=font(o.nf,N*.034*o.ns/100);const tw=c.measureText(o.name).width+N*.08,ph=N*.07*o.ns/100,y=N*.9+o.ny*N/200;c.fillStyle='#141213';c.beginPath();c.roundRect(N/2-tw/2,y-ph/2,tw,ph,ph/2);c.fill();nameText(c,N,o,N*.9,N*.034,'#fff',false)}
  c.restore();return}
 if(o.tpl==='carnet'){carnet(c,N,o);c.restore();return}
 if(o.tpl==='halftone'||o.tpl==='recorte'){clip(0);c.fillStyle='#fff';c.fillRect(0,0,N,N);c.save();clip(N*.03);c.drawImage(o.tpl==='halftone'?halftone(shapePhoto(N,{...o,pf:'#fff'}),N,o.a,'#fff'):shapePhoto(N,o),0,0);c.restore();
  if(o.tpl==='halftone'){const[,by,,bh]=box(o.shape,N,0);nameText(c,N,o,by+bh*.88,N*.06,o.a,false);if(o.rings){c.strokeStyle=o.a;c.lineWidth=N*.004;path(c,o.shape,N,N*.03);c.stroke()}}c.restore();return}
 if(o.tpl==='sello'){clip(0);photo(c,N,box(o.shape,N,0),o);vignette(c,N,.38);grain(c,N,.08);
  if(o.rings){c.strokeStyle=o.tc;c.globalAlpha=.9;c.lineWidth=N*.003;path(c,o.shape,N,N*.06);c.stroke();c.globalAlpha=.4;c.lineWidth=N*.0015;path(c,o.shape,N,N*.15);c.stroke();c.globalAlpha=1}
  texts(c,N,o,N/2-N*.105,o.tc,N*.06);if(round(o.shape)){lineText(c,o.side,N*.17,N/2,N*.035*o.ts/100,o.tc,0,o.tf);lineText(c,o.num,N*.83,N/2,N*.024*o.ts/100,o.tc,N*.004,o.tf)}nameText(c,N,{...o,ns:o.name==='Nombre'?0:o.ns},N*.8,N*.075,o.tc)}
 else if(o.tpl==='aro'){const RI=N*.085;clip(0);c.fillStyle=o.b;c.fillRect(0,0,N,N);grain(c,N,.12);c.save();clip(RI);photo(c,N,box(o.shape,N,RI),o);vignette(c,N,.3);grain(c,N,.07);c.restore();
  if(o.rings){c.strokeStyle=o.tc;c.globalAlpha=.75;c.lineWidth=N*.002;path(c,o.shape,N,RI);c.stroke();c.globalAlpha=.3;path(c,o.shape,N,N*.01);c.stroke();c.globalAlpha=1}
  texts(c,N,o,N/2-RI/2-N*.005,o.tc,RI*.45);if(round(o.shape)){c.fillStyle=o.a;[N*.0425,N-N*.0425].forEach(x=>{c.beginPath();c.arc(x,N/2,N*.0045,0,7);c.fill()})}nameText(c,N,o,N*.8,N*.075,'#fff')}
 else if(o.tpl==='marco'){clip(0);c.fillStyle=o.a;c.fillRect(0,0,N,N);grain(c,N,.1);const RI=N*.11;c.save();clip(RI);photo(c,N,box(o.shape,N,RI),o);vignette(c,N,.25);c.restore();
  if(o.rings){c.strokeStyle=o.tc;c.lineWidth=N*.012;path(c,o.shape,N,RI);c.stroke()}texts(c,N,o,N/2-RI/2,o.tc,RI*.5);nameText(c,N,{...o,ns:o.name==='Nombre'?0:o.ns},N*.8,N*.075,'#fff')}
 else if(o.tpl==='troquel'){const m=N*.035;clip(0);c.fillStyle='#fff';c.fillRect(0,0,N,N);c.save();clip(m);photo(c,N,box(o.shape,N,m),o);grain(c,N,.05);c.restore();
  if(o.ns&&o.name){c.font=font(o.nf,N*.034*o.ns/100);const tw=c.measureText(o.name).width+N*.08,ph=N*.07*o.ns/100,y=N*.84+o.ny*N/200;c.fillStyle='#fff';c.beginPath();c.roundRect(N/2-tw/2,y-ph/2,tw,ph,ph/2);c.fill();nameText(c,N,o,N*.84,N*.034,'#141213',false)}}
 else if(o.tpl==='editorial'){clip(0);photo(c,N,box(o.shape,N,0),o);const g=c.createLinearGradient(0,N*.5,0,N);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.72)');c.fillStyle=g;c.fillRect(0,0,N,N);grain(c,N,.08);
  nameText(c,N,o,N*.76,N*.12,'#fff');lineText(c,cap(o,o.top),N/2,N*.85-o.tr*N/1000,N*.02*o.ts/100,o.tc,N*.008*o.tk/100,o.tf);c.fillStyle=o.a;c.fillRect(N/2-N*.03,N*.68,N*.06,N*.004)}
 else if(o.tpl==='duo'){clip(0);const t=mk(N);photo(t.getContext('2d'),N,box(o.shape,N,0),o);c.drawImage(duoize(t,N,o),0,0);grain(c,N,.1);nameText(c,N,o,N*.84,N*.07,o.tc,false);texts(c,N,o,N/2-N*.07,o.tc,N*.04)}
 c.restore()}

/* ---------- UI */
const main=$('main'),mc=main.getContext('2d');
const val=id=>$(id).value;
const opts=()=>({shape:S.shape,tpl:S.tpl,img:S.img,zoom:S.zoom,ox:S.ox,oy:S.oy,rot:S.rot,flip:S.flip,top:val('tTop'),side:val('tSide'),bot:val('tBot'),name:val('tName'),num:val('tNum'),a:val('cA'),b:val('cB'),tc:val('tc'),tf:val('tf'),tcase:val('tcase'),ts:+val('ts'),tk:+val('tk'),tr:+val('tr'),rings:$('rings').checked,nf:val('nf'),ns:+val('ns'),ny:+val('ny'),bd:+val('bd'),bc:({w:'#ffffff',k:'#0e0d0d',a:val('cA')})[val('bcSel')]});
$('shapes').innerHTML=SHAPES.map(([k,n,s])=>`<button class="chip" type="button" data-k="${k}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>${n}</button>`).join('');
$('cat').innerHTML=TPLS.map(([k,n])=>`<button class="tpl" type="button" data-k="${k}" aria-pressed="false"><canvas width="240" height="240"></canvas>${n}</button>`).join('');
$('strip').innerHTML=PRESETS.slice(0,10).map(([n,d],i)=>`<button class="preset" type="button" data-i="${i}"><canvas width="380" height="380"></canvas>${n}<small>${d}</small></button>`).join('');
$('pals').innerHTML=PALS.map(([n,a,b,t],i)=>`<button class="chip" type="button" data-i="${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="${b}" stroke="none"/><circle cx="12" cy="12" r="5" fill="${a}" stroke="none"/></svg>${n}</button>`).join('');
let raf=0,thT=0;
function vinyl(c,N){c.clearRect(0,0,N,N);const D=12,R=N*.45,cx=N/2,cy=N*.47,pc=R*2/D,free=+val('free')/2*pc;
 c.fillStyle='rgba(225,235,240,.16)';c.beginPath();c.arc(cx,cy,R,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=N*.003;c.stroke();
 c.strokeStyle='rgba(255,255,255,.13)';c.lineWidth=1;for(let r=free+N*.006;r<R-N*.01;r+=N*.0055){c.beginPath();c.arc(cx,cy,r,0,7);c.stroke()}
 c.save();c.setLineDash([N*.01,N*.008]);c.strokeStyle='rgba(120,255,200,.8)';c.lineWidth=N*.002;c.beginPath();c.arc(cx,cy,free,0,7);c.stroke();c.restore();
 c.save();c.strokeStyle='#cfe3d8';c.fillStyle='#cfe3d8';c.lineWidth=N*.002;const y=cy+R+N*.035;c.beginPath();c.moveTo(cx-R,y);c.lineTo(cx+R,y);c.moveTo(cx-R,y-N*.01);c.lineTo(cx-R,y+N*.01);c.moveTo(cx+R,y-N*.01);c.lineTo(cx+R,y+N*.01);c.stroke();
 c.font=`500 ${N*.022}px "Inter Tight"`;c.textAlign='center';c.textBaseline='bottom';c.fillText('12 cm',cx,y-N*.008);c.restore();return{cx,cy,pc}}
function guides(c,N,sh){c.save();c.setLineDash([N*.012,N*.008]);c.lineWidth=N*.0025;c.strokeStyle='#ff2bd6';path(c,sh==='silueta'?'square':sh,N,N*.002);c.stroke();c.strokeStyle='rgba(120,255,200,.9)';path(c,sh==='silueta'?'square':sh,N,N*.06);c.stroke();c.setLineDash([]);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.beginPath();c.moveTo(N/2,N*.47);c.lineTo(N/2,N*.53);c.moveTo(N*.47,N/2);c.lineTo(N*.53,N/2);c.stroke();c.restore()}
/* acabado solo de vista previa: brillo o holográfico que sigue el cursor */
S.hx=.3;S.hy=.3;
function finishFx(t,N){const f=val('finish');if(f==='mate')return;const ov=mk(N),g=ov.getContext('2d');
 if(f==='gloss'){const gr=g.createLinearGradient(N*(S.hx-.5),N*(S.hy-.5),N*(S.hx+.3),N*(S.hy+.3));gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.45,'rgba(255,255,255,.55)');gr.addColorStop(.55,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,N,N)}
 else{const gr=g.createLinearGradient(0,0,N,N),sh=S.hx*.6;['#ff7ad9','#7afcff','#fffb7a','#a07aff','#7affb2','#ff7ad9'].forEach((c,i)=>gr.addColorStop(Math.min(1,Math.max(0,(i/5+sh)%1)),c));g.fillStyle=gr;g.fillRect(0,0,N,N);
  const rg=g.createRadialGradient(N*S.hx,N*S.hy,0,N*S.hx,N*S.hy,N*.5);rg.addColorStop(0,'rgba(255,255,255,.7)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(0,0,N,N)}
 g.globalCompositeOperation='destination-in';g.drawImage(t,0,0);const c=t.getContext('2d');c.save();c.globalCompositeOperation=f==='holo'?'overlay':'soft-light';c.globalAlpha=f==='holo'?.75:1;c.drawImage(ov,0,0);c.restore()}
function draw(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const N=main.width,o=opts();
 const t=mk(N);render(t.getContext('2d'),N,o);finishFx(t,N);
 if(S.view==='vinilo'){const V=vinyl(mc,N);const s=cm()*V.pc;mc.drawImage(t,V.cx-s/2,V.cy-s/2,s,s);}
 else{mc.clearRect(0,0,N,N);mc.drawImage(t,0,0);if($('guides').checked)guides(mc,N,o.shape)}});clearTimeout(thT);thT=setTimeout(thumbs,140);info()}
function thumbs(){const o=opts();document.querySelectorAll('.tpl').forEach(b=>{const cv=b.querySelector('canvas'),k=b.dataset.k;render(cv.getContext('2d'),cv.width,{...o,tpl:k,shape:FORCE[k]||(SPECIAL.includes(S.shape)?'circle':S.shape)})})}
async function presets(){const o0=opts();const HS=[0,3,5,7];document.querySelectorAll('#heroStack canvas').forEach((cv,i)=>{const p=PRESETS[HS[i]][3];render(cv.getContext('2d'),cv.width,{...o0,...BASE,name:o0.name,...p,zoom:S.zoom,ox:S.ox,oy:S.oy,rot:S.rot,flip:S.flip,img:S.img})});const cvs=document.querySelectorAll('.preset canvas');for(let i=0;i<Math.min(10,PRESETS.length);i++){const p=PRESETS[i][3];render(cvs[i].getContext('2d'),cvs[i].width,{...o0,...BASE,name:o0.name,...p,zoom:S.zoom,ox:S.ox,oy:S.oy,rot:S.rot,flip:S.flip,img:S.img});await new Promise(r=>setTimeout(r))}gallerySoon()}
const cm=()=>val('size')==='custom'?Math.max(2,+val('cm')||10):+val('size'),px=()=>Math.round(cm()/2.54*300);
function info(){try{preflight()}catch(e){}const t=TPLS.find(t=>t[0]===S.tpl);let m=`${String(cm()).replace('.',',')} cm · ${px()} × ${px()} px · ${t?t[1]:''}`;if(S.view==='vinilo'&&cm()>+val('free'))m+=' · ojo: se sale de la zona libre';$('info').textContent=m}
function outs(){$('oZoom').textContent=Math.round(S.zoom*100)+' %';$('oRot').textContent=S.rot+'°';$('oX').textContent=(S.ox*100).toFixed(1).replace('.0','')+' %';$('oY').textContent=(S.oy*100).toFixed(1).replace('.0','')+' %';$('oTs').textContent=val('ts')+' %';$('oTk').textContent=val('tk')+' %';$('oTr').textContent=val('tr');$('oNs').textContent=val('ns')+' %';$('oNy').textContent=val('ny');$('oBd').textContent=(+val('bd')?String(Math.round(+val('bd')*cm()*10/100*10)/10).replace('.',',')+' mm':'Sin borde')}
function syncPhoto(){$('zoom').value=Math.round(S.zoom*100);$('rot').value=S.rot;$('px').value=S.ox*100;$('py').value=S.oy*100;outs()}
function pick(sel,v){document.querySelectorAll(sel).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===v))}
const SPECIAL=['card','pass','ticket','hello','strip','stamp','portrait'];function setTpl(k){S.tpl=k;pick('.tpl',k);if(FORCE[k])S.shape=FORCE[k];else if(SPECIAL.includes(S.shape)||S.shape==='silueta'&&!['halftone','duo','troquel','marco'].includes(k))S.shape='circle';pick('.chip[data-k]',S.shape)}
$('shapes').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;S.shape=b.dataset.k;pick('.chip[data-k]',S.shape);draw()});
$('cat').addEventListener('click',e=>{const b=e.target.closest('.tpl');if(!b)return;setTpl(b.dataset.k);draw()});
$('strip').addEventListener('click',e=>{const b=e.target.closest('.preset');if(!b)return;const p=PRESETS[+b.dataset.i][3];const nm=val('tName');setFields({...BASE,...p,name:p.name||nm});setTpl(p.tpl);S.shape=p.shape;pick('.chip[data-k]',S.shape);draw();go('estudio')});
$('prev').addEventListener('click',()=>$('strip').scrollBy({left:-420,behavior:'smooth'}));$('next').addEventListener('click',()=>$('strip').scrollBy({left:420,behavior:'smooth'}));
$('pals').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;const[,a,bb,t]=PALS[+b.dataset.i];setFields({a,b:bb,tc:t});draw()});
$('stTabs').addEventListener('click',e=>{const b=e.target.closest('[role=tab]');if(!b)return;document.querySelectorAll('#stTabs [role=tab]').forEach(t=>{const on=t===b;t.setAttribute('aria-selected',on);$(t.dataset.p).hidden=!on})});
document.querySelector('.viewbar .seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.view=b.dataset.v;$('vinOpts').hidden=S.view!=='vinilo';document.querySelectorAll('.viewbar .seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
$('guides').addEventListener('change',draw);$('finish').addEventListener('change',draw);$('free').addEventListener('input',()=>{$('oFree').textContent=val('free').replace('.',',')+' cm';draw()});$('size').addEventListener('change',draw);
['tTop','tBot','tName','tNum','tSide','cA','cB','tc','tf','tcase','ts','tk','tr','nf','ns','ny','rings','bd','bcSel'].forEach(id=>$(id).addEventListener('input',()=>{outs();draw()}));
let prT=0;const presetsSoon=()=>{clearTimeout(prT);prT=setTimeout(presets,250)};
['tName'].forEach(id=>$(id).addEventListener('input',presetsSoon));
$('zoom').addEventListener('input',e=>{S.zoom=e.target.value/100;outs();draw();presetsSoon()});
$('rot').addEventListener('input',e=>{S.rot=+e.target.value;outs();draw();presetsSoon()});
$('px').addEventListener('input',e=>{S.ox=e.target.value/100;outs();draw();presetsSoon()});
$('py').addEventListener('input',e=>{S.oy=e.target.value/100;outs();draw();presetsSoon()});
$('center').addEventListener('click',()=>{S.ox=S.oy=0;S.zoom=1;S.rot=0;syncPhoto();draw();presetsSoon()});
$('flip').addEventListener('click',()=>{S.flip=!S.flip;draw();presetsSoon()});
$('fitTop').addEventListener('click',()=>{S.zoom=1.25;S.oy=.08;S.ox=0;syncPhoto();draw();presetsSoon()});
$('size').addEventListener('change',()=>{$('cmL').hidden=val('size')!=='custom';draw()});$('cm').addEventListener('input',info);
/* mover la foto: arrastre con mouse o dedo (en plancha y en vinilo), pellizco para zoom, flechas del teclado */
const ptrs=new Map();let drag=null,pinch=null;main.tabIndex=0;
const stickerPx=()=>{const r=main.getBoundingClientRect();if(S.view!=='vinilo')return r.width;const R=main.width*.45,pc=R*2/12;return r.width*cm()*pc/main.width};
main.addEventListener('pointerdown',e=>{main.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:S.zoom,ang:Math.atan2(b[1]-a[1],b[0]-a[0]),rot:S.rot};drag=null}
 else drag={x:e.clientX,y:e.clientY,ox:S.ox,oy:S.oy,sp:stickerPx()}});
main.addEventListener('pointermove',e=>{const rr=main.getBoundingClientRect();S.hx=(e.clientX-rr.left)/rr.width;S.hy=(e.clientY-rr.top)/rr.height;if(val('finish')!=='mate'&&!ptrs.size)draw();if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
 if(pinch&&ptrs.size===2){const[a,b]=[...ptrs.values()];S.zoom=Math.min(6,Math.max(.2,pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d));S.rot=Math.round(pinch.rot+(Math.atan2(b[1]-a[1],b[0]-a[0])-pinch.ang)*180/Math.PI);syncPhoto();draw();return}
 if(!drag)return;S.ox=drag.ox+(e.clientX-drag.x)/drag.sp;S.oy=drag.oy+(e.clientY-drag.y)/drag.sp;syncPhoto();draw()});
['pointerup','pointercancel','pointerleave'].forEach(t=>main.addEventListener(t,e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!ptrs.size&&drag){drag=null;presetsSoon()}}));
main.addEventListener('wheel',e=>{e.preventDefault();if(e.shiftKey){S.rot=Math.max(-180,Math.min(180,S.rot+(e.deltaY>0?2:-2)))}else S.zoom=Math.min(6,Math.max(.2,S.zoom*(1-e.deltaY*.0012)));syncPhoto();draw()},{passive:false});
main.addEventListener('dblclick',()=>{S.ox=S.oy=0;S.zoom=1;S.rot=0;syncPhoto();draw();presetsSoon()});
main.addEventListener('keydown',e=>{const st=e.shiftKey?.05:.01,m={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];if(m){e.preventDefault();S.ox+=m[0];S.oy+=m[1]}else if(e.key==='+'||e.key==='='){S.zoom=Math.min(6,S.zoom*1.05)}else if(e.key==='-'){S.zoom=Math.max(.2,S.zoom/1.05)}else return;syncPhoto();draw()});
function load(src,isSample){const im=new Image();im.onload=()=>{S.img=im;S.ox=S.oy=0;S.zoom=1;S.rot=0;S.flip=false;syncPhoto();$('sampleNote').textContent=isSample?'Ilustración de ejemplo: sube tu foto en Foto':'Arrastra la foto para encuadrarla';draw();presets()};im.src=src}
function useFile(f){if(!f||!f.type.startsWith('image/'))return;const r=new FileReader();r.onload=()=>{load(r.result,false);if($('rememberRef').checked)setRef(r.result)};r.readAsDataURL(f)}
const drop=$('drop');drop.addEventListener('click',()=>$('file').click());drop.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('file').click()}});
$('file').addEventListener('change',e=>useFile(e.target.files[0]));
['dragover','dragenter'].forEach(t=>drop.addEventListener(t,e=>{e.preventDefault();drop.classList.add('over')}));['dragleave','drop'].forEach(t=>drop.addEventListener(t,e=>{e.preventDefault();drop.classList.remove('over')}));drop.addEventListener('drop',e=>useFile(e.dataTransfer.files[0]));
let dls=null;(async()=>{try{dls=window.claude?await window.claude.use('downloads'):null}catch(e){dls=null}})();
async function saveBlob(blob,name,msgEl){if(!dls&&!window.claude){try{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);msgEl.textContent='Descargado: '+name;return true}catch(e){}}if(dls){try{await dls.save({filename:name,data:blob});msgEl.textContent=`Listo: ${name}`;return true}catch(err){if(err&&err.code==='declined'){msgEl.textContent='Descarga cancelada.';return true}}}return false}
$('dl').addEventListener('click',async()=>{const N=px(),cv=mk(N);render(cv.getContext('2d'),N,opts());const name=`sticker-${S.tpl}-${S.shape}-${String(cm()).replace('.',',')}cm.png`;const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
 if(await saveBlob(blob,name,$('msg')))return;$('fbImg').src=URL.createObjectURL(blob);$('fallback').style.display='block';$('msg').textContent=''});
$('clearTxt').addEventListener('click',()=>{['tTop','tBot','tSide','tNum','tName'].forEach(id=>$(id).value='');draw();presetsSoon()});
document.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.preset');if(!b)return;const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;const cv=b.querySelector('canvas');cv.style.setProperty('--ry',(x*18).toFixed(1)+'deg');cv.style.setProperty('--rx',(-y*18).toFixed(1)+'deg')});
document.addEventListener('pointerout',e=>{const b=e.target.closest&&e.target.closest('.preset');if(b&&!b.contains(e.relatedTarget)){const cv=b.querySelector('canvas');cv.style.setProperty('--ry','0deg');cv.style.setProperty('--rx','0deg')}});
/* revisión antes de imprimir */
function preflight(){const L=[],o=opts(),need=px();
 if(o.img){const eff=Math.min(o.img.naturalWidth,o.img.naturalHeight)/o.zoom;L.push(eff>=need*.95?['ok',`La foto alcanza para ${String(cm()).replace('.',',')} cm a 300 ppp.`]:['wa',`La foto da unos ${Math.round(eff/need*300)} ppp a este tamaño y zoom: puede verse borrosa. Usa la foto original o baja el zoom.`])}
 if(o.zoom<1&&o.shape!=='silueta')L.push(['wa','Con zoom menor a 100 % la foto no cubre toda la forma: el hueco sale en color acento.']);
 if(o.tr<-30)L.push(['wa','El texto alrededor quedó muy cerca del borde: podría cortarse.']);else L.push(['ok','Los textos están dentro de la zona segura.']);
 {const f=+val('free'),sob=Math.round((f-cm())*10/2*10)/10;if(cm()>f)L.push(['wa',`Mide más que la zona libre del vinilo (${val('free').replace('.',',')} cm): tapará surcos.`]);else if(sob<1)L.push(['wa',`Queda muy justo: solo ${String(sob).replace('.',',')} mm de margen por lado. Si el corte se corre, puede tocar un surco. Usa 5,8 cm.`]);else L.push(['ok',`Cabe en el centro libre del vinilo con ${String(sob).replace('.',',')} mm de margen por lado.`])}
 if(o.shape==='silueta')L.push(['wa','Silueta: el PDF va sin línea de corte; la imprenta traza el contorno.']);else L.push(['ok','Línea de corte vectorial incluida en el PDF.']);
 $('preflight').innerHTML=L.map(([k,t])=>`<li><span class="${k}">${k==='ok'?'✓':'!'}</span>${esc(t)}</li>`).join('')}
/* ---------- lote */
const MANY=[];const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('ckT').innerHTML=TPLS.map(([k,n])=>`<label><input type="checkbox" value="${k}" ${k==='sello'||k==='aro'?'checked':''}>${n}</label>`).join('');
$('ckS').innerHTML=SHAPES.filter(s=>!['card','portrait'].includes(s[0])).map(([k,n])=>`<label><input type="checkbox" value="${k}" ${k==='circle'?'checked':''}>${n}</label>`).join('');
const checked=id=>[...document.querySelectorAll(`#${id} input:checked`)].map(i=>i.value);
function combos(){const out=[],T=checked('ckT'),Sh=checked('ckS');MANY.forEach((p,pi)=>T.forEach(t=>{(FORCE[t]?[FORCE[t]]:Sh).forEach(s=>out.push({pi,t,s}))}));return out}
function lotOpts(x){const p=MANY[x.pi],o=opts();return{...o,img:p.img,zoom:1,ox:0,oy:0,rot:0,flip:false,tpl:x.t,shape:x.s,name:$('useFile').checked?p.name:o.name}}
function updCombo(){$('combo').textContent=MANY.length?`${combos().length} stickers (${MANY.length} fotos)`:''}
['ckT','ckS'].forEach(id=>$(id).addEventListener('change',updCombo));
function addMany(list){[...list].filter(f=>f.type.startsWith('image/')).forEach(f=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{MANY.push({img:im,name:f.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ')});$('manyCount').textContent=`${MANY.length} fotos cargadas`;updCombo()};im.src=r.result};r.readAsDataURL(f)})}
const dm=$('dropMany');dm.addEventListener('click',()=>$('files').click());dm.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('files').click()}});
$('files').addEventListener('change',e=>addMany(e.target.files));
['dragover','dragenter'].forEach(t=>dm.addEventListener(t,e=>{e.preventDefault();dm.classList.add('over')}));['dragleave','drop'].forEach(t=>dm.addEventListener(t,e=>{e.preventDefault();dm.classList.remove('over')}));dm.addEventListener('drop',e=>addMany(e.dataTransfer.files));
const tName=k=>(TPLS.find(t=>t[0]===k)||[,''])[1],sName=k=>(SHAPES.find(t=>t[0]===k)||[,''])[1];
$('gen').addEventListener('click',async()=>{const C=combos();if(!C.length){$('msg2').textContent='Sube fotos y marca al menos un estilo y una forma.';return}
 const max=Math.min(C.length,300);$('sheet').innerHTML=C.slice(0,max).map((x,i)=>`<button type="button" data-i="${i}"><canvas width="300" height="300"></canvas>${esc(MANY[x.pi].name)} · ${esc(tName(x.t))}</button>`).join('');
 const cvs=$('sheet').querySelectorAll('canvas');for(let i=0;i<max;i++){render(cvs[i].getContext('2d'),300,lotOpts(C[i]));if(i%12===11)await new Promise(r=>setTimeout(r))}
 $('msg2').textContent=C.length>max?`Mostrando ${max} de ${C.length}. El .zip incluye todos.`:`${C.length} stickers listos.`});
$('sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const x=combos()[+b.dataset.i];if(!x)return;const p=MANY[x.pi];S.img=p.img;S.zoom=1;S.ox=S.oy=0;S.rot=0;S.flip=false;syncPhoto();if($('useFile').checked)$('tName').value=p.name;setTpl(x.t);S.shape=x.s;pick('.chip[data-k]',S.shape);$('sampleNote').textContent='Arrastra la foto para encuadrarla';draw();presets();go('estudio')});
$('zip').addEventListener('click',async()=>{const C=combos();if(!C.length){$('msg2').textContent='Sube fotos y marca al menos un estilo y una forma.';return}
 if(!window.JSZip){$('msg2').textContent='No se pudo cargar el compresor. Recarga la página.';return}
 const z=new JSZip(),N=px(),cv=mk(N),ctx=cv.getContext('2d');
 for(let i=0;i<C.length;i++){render(ctx,N,lotOpts(C[i]));const b=await new Promise(r=>cv.toBlob(r,'image/png'));z.file(`${String(i+1).padStart(3,'0')}-${MANY[C[i].pi].name}-${C[i].t}-${C[i].s}.png`.replace(/[^\w.\- áéíóúñÁÉÍÓÚÑ]/g,''),b);$('msg2').textContent=`Generando ${i+1} de ${C.length}…`;await new Promise(r=>setTimeout(r))}
 const blob=await z.generateAsync({type:'blob'});if(await saveBlob(blob,`stickers-${C.length}.zip`,$('msg2')))return;
 $('msg2').textContent='Esta vista no tiene permiso de descargas. Pídele a Claude que lo active para bajar el .zip; mientras tanto abre cada sticker y descárgalo desde Exportar.'});
/* ---------- referencias */
const REFS=[['Etiqueta de vinilo','Círculo con aro y texto curvo, como el centro de un disco.','record label design'],['Foto troquelada','Persona recortada con borde blanco grueso que sigue la silueta.','die cut photo sticker white border'],['Halftone una tinta','Retrato en puntos de un solo color sobre blanco.','halftone portrait sticker'],['Carnet / ID','Tarjeta de miembro con foto, datos y código de barras, siempre ficticia.','membership card sticker design'],['Duotono','Foto en dos colores planos, de póster de concierto.','duotone portrait sticker'],['Riso print','Colores de risografía, grano y desfase de tintas.','risograph portrait print'],['Sello ondulado','Badge con borde de ondas, tipo sello de calidad.','scalloped badge sticker design'],['Arco editorial','Foto en arco con tipografía serif, estilo revista.','arch photo frame editorial design'],['Holográfico','Vinilo tornasol con foto y texto mínimo.','holographic photo sticker'],['Cromado Y2K','Letras y marcos cromados, degradados plateados.','y2k chrome sticker']];
$('refList').innerHTML=REFS.map(([t,d,q])=>`<div class="ref"><h4>${t}</h4><p>${d}</p><a href="https://www.pinterest.com/search/pins/?q=${encodeURIComponent(q)}">Pinterest</a><a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q)}">Google Imágenes</a></div>`).join('');
/* ---------- catálogo curado */
const CAT=PRESETS.map(([n,d,f,p])=>({n,d,f,p}));
$('catCount').textContent=`${CAT.length} tipos de sticker distintos, todos con tu foto. Tócalo para abrirlo en el estudio y editarlo.`;
let catF='all',catN=60;
$('catFilter').innerHTML=[['all','Todos'],...CATS].map(([k,n])=>`<button class="chip" type="button" data-f="${k}" aria-pressed="${k==='all'}">${n}</button>`).join('');
const visibleCat=()=>CAT.filter(x=>catF==='all'||x.f===catF);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const cv=e.target,x=CAT[+cv.dataset.c];io.unobserve(cv);const o=opts();render(cv.getContext('2d'),cv.width,{...o,...BASE,name:o.name,...x.p,img:S.img,zoom:S.zoom,ox:S.ox,oy:S.oy,rot:S.rot,flip:S.flip})}),{rootMargin:'200px'});
function gallery(){const L=visibleCat();$('gal').innerHTML=L.slice(0,catN).map(x=>`<button class="preset" type="button" data-c="${CAT.indexOf(x)}"><canvas width="320" height="320" data-c="${CAT.indexOf(x)}"></canvas>${esc(x.n)}<small>${esc(x.d)}</small></button>`).join('');$('gal').querySelectorAll('canvas').forEach(c=>io.observe(c));$('more').hidden=L.length<=catN;$('more').textContent=`Ver más diseños (${L.length-catN} más)`}
$('catFilter').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;catF=b.dataset.f;catN=36;$('catFilter').querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));gallery()});
$('more').addEventListener('click',()=>{catN+=36;gallery()});
$('gal').addEventListener('click',e=>{const b=e.target.closest('.preset');if(!b)return;const p=CAT[+b.dataset.c].p;setFields({...BASE,...p,name:val('tName')});setTpl(p.tpl);S.shape=p.shape;pick('.chip[data-k]',S.shape);draw();go('estudio')});
let galT=0;const gallerySoon=()=>{clearTimeout(galT);galT=setTimeout(gallery,400)};

/* ---------- PDF para imprenta: foto 300 ppp + línea de corte vectorial */
function cutPts(sh,x,y,s){const N=1,P=[];const add=(px,py)=>P.push([x+px*s,y+py*s]);
 if(sh==='scallop'){for(let k=0;k<240;k++){const t=k/240*Math.PI*2,r=.5-.024*(.5-.5*Math.cos(24*t));add(.5+r*Math.cos(t),.5+r*Math.sin(t))}}
 else if(sh==='hex'){for(let k=0;k<6;k++){const t=Math.PI/3*k-Math.PI/2;add(.5+.5*Math.cos(t),.5+.5*Math.sin(t))}}
 else if(sh==='arch'){const x0=.12,x1=.88,rw=.38;add(x0,1);add(x0,rw);for(let k=0;k<=60;k++){const t=Math.PI+k/60*Math.PI;add(.5+rw*Math.cos(t),rw+rw*Math.sin(t))}add(x1,1)}
 return P}
/* contorno vectorial de un dibujo: borde exterior de lo que no es transparente (o no es blanco), simplificado; puntos en fracción del lado */
function traceOutline(cv,grow){const G=360,t=mk(G),g=t.getContext('2d');g.drawImage(cv,0,0,G,G);const d=g.getImageData(0,0,G,G).data;let tr=0;for(let i=3;i<d.length;i+=4)if(d[i]<20)tr++;const useA=tr>G*G*.02;
 const M=new Uint8Array((G+2)*(G+2)),W=G+2;for(let y=0;y<G;y++)for(let x=0;x<G;x++){const i=(y*G+x)*4;const on=d[i+3]>40&&(d[i]<238||d[i+1]<238||d[i+2]<238);if(on)M[(y+1)*W+x+1]=1}
 const r=Math.round((grow||0)*G);if(r>0){const src=M.slice();const off=[];for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(dx*dx+dy*dy<=r*r)off.push(dy*W+dx);for(let y=1;y<=G;y++)for(let x=1;x<=G;x++){const k=y*W+x;if(src[k])continue;for(const o of off){const q=k+o;if(q>0&&q<W*W&&src[q]){M[k]=1;break}}}}
 for(let k=0;k<W;k++){M[k]=0;M[(W-1)*W+k]=0;M[k*W]=0;M[k*W+W-1]=0}
 const out=new Uint8Array(W*W),st=[0];out[0]=1;while(st.length){const k=st.pop(),x=k%W,y=(k/W)|0;for(const n of[k-1,k+1,k-W,k+W]){const nx=n%W,ny=(n/W)|0;if(nx<0||ny<0||nx>=W||ny>=W||Math.abs(nx-x)+Math.abs(ny-y)!==1)continue;if(!out[n]&&!M[n]){out[n]=1;st.push(n)}}}
 let start=-1;for(let k=0;k<W*W;k++)if(!out[k]&&(out[k-1]||out[k-W])){start=k;break}if(start<0)return null;
 const solid=k=>k>=0&&k<W*W&&!out[k],dirs=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];let cx=start%W,cy=(start/W)|0,dir=6;const pts=[[cx,cy]];
 for(let it=0;it<G*40;it++){let found=false;for(let j=0;j<8;j++){const dd=(dir+6+j)%8,nx=cx+dirs[dd][0],ny=cy+dirs[dd][1];if(solid(ny*W+nx)){cx=nx;cy=ny;dir=dd;found=true;break}}if(!found)break;if(cx===pts[0][0]&&cy===pts[0][1])break;pts.push([cx,cy])}
 const rdp=(P,e)=>{if(P.length<3)return P;let mi=0,md=0;const[a,b]=[P[0],P[P.length-1]];for(let i=1;i<P.length-1;i++){const p=P[i],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,dd=Math.abs(dy*p[0]-dx*p[1]+b[0]*a[1]-b[1]*a[0])/L;if(dd>md){md=dd;mi=i}}return md>e?rdp(P.slice(0,mi+1),e).slice(0,-1).concat(rdp(P.slice(mi),e)):[a,b]};
 const h=Math.floor(pts.length/2),Q=rdp(pts.slice(0,h+1),.6).slice(0,-1).concat(rdp(pts.slice(h),.6));return Q.map(([x,y])=>[(x-1+.5)/G,(y-1+.5)/G])}
let outline=null;
function cutLine(doc,sh,x,y,s){doc.setDrawColor(255,0,255);doc.setLineWidth(.25);const m=s/2;
 if(sh==='circle')doc.circle(x+m,y+m,m,'S');else if(sh==='oval')doc.ellipse(x+m,y+m,s*.39,m,'S');
 else if(sh==='square')doc.roundedRect(x,y,s,s,s*.15,s*.15,'S');else if(sh==='card')doc.roundedRect(x,y+s*(1-CH)/2,s,s*CH,s*.045,s*.045,'S');
 else if(sh==='silueta'){const P=outline;if(!P||P.length<3)return;doc.lines(P.slice(1).map((p,i)=>[(p[0]-P[i][0])*s,(p[1]-P[i][1])*s]),x+P[0][0]*s,y+P[0][1]*s,[1,1],'S',true)}else{const P=cutPts(sh,x,y,s);const seg=P.slice(1).map((p,i)=>[p[0]-P[i][0],p[1]-P[i][1]]);doc.lines(seg,P[0][0],P[0][1],[1,1],'S',true)}}
function stickerJPG(o,N,bleed,bmm,smm){const t=mk(N);render(t.getContext('2d'),N,o);const B=bleed&&o.shape!=='silueta'?Math.round(N*bmm/smm):0,M=N+2*B,out=mk(M),g=out.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,M,M);if(B){const k=M/N*1.02;g.drawImage(t,(M-N*k)/2,(M-N*k)/2,N*k,N*k)}g.drawImage(t,B,B);return{url:out.toDataURL('image/jpeg',.93),b:B?bmm:0}}
async function makePDF(list,msgEl){if(!window.jspdf){msgEl.textContent='No se pudo cargar el generador de PDF. Recarga la página.';return}
 const[W,H]=val('sheetSize').split('x').map(Number),s=cm()*10,bleed=$('bleed').checked,BL=2,g=Math.max(bleed?2*BL+1:2,+val('gap')||4),m=10;
 const cols=Math.floor((W-2*m+g)/(s+g)),rows=Math.floor((H-2*m+g)/(s+g));if(cols<1||rows<1){msgEl.textContent='El sticker no cabe en esa hoja: elige una hoja más grande o un tamaño menor.';return}
 const per=cols*rows,doc=new jspdf.jsPDF({unit:'mm',format:[W,H],orientation:W>H?'l':'p'}),N=px();const ox=(W-(cols*s+(cols-1)*g))/2,oy=(H-(rows*s+(rows-1)*g))/2;const cache=new Map();let sil=false;
 for(let i=0;i<list.length;i++){if(i&&i%per===0)doc.addPage([W,H],W>H?'l':'p');const k=i%per,x=ox+(k%cols)*(s+g),y=oy+Math.floor(k/cols)*(s+g),o=list[i],key=list[i].key;
  let img=key&&cache.get(key);if(!img){img=stickerJPG(o,N,bleed,BL,s);if(o.shape==='silueta'){const t=mk(N);render(t.getContext('2d'),N,o);img.outline=traceOutline(t,(+o.bd||0)/100)}if(key)cache.set(key,img)}outline=img.outline||null;
  doc.addImage(img.url,'JPEG',x-img.b,y-img.b,s+2*img.b,s+2*img.b,key||undefined,'FAST');cutLine(doc,o.shape,x,y,s);if(o.shape==='silueta')sil=true;
  if(k===0){const bdmm=Math.round((+o.bd||0)*s/100*10)/10;doc.setFontSize(6);doc.setTextColor(120);doc.text(`Corte final: ${String(cm()).replace('.',',')} cm exactos${bdmm?` (incluye borde de ${String(bdmm).replace('.',',')} mm)`:''} - magenta = linea de corte - imprimir al 100 %, sin ajustar a la pagina`,m,H-3);doc.setDrawColor(0);doc.setLineWidth(.2);doc.line(m,H-6.5,m+50,H-6.5);for(let t=0;t<=50;t+=10)doc.line(m+t,H-7.5,m+t,H-5.5);doc.text('control: 5 cm',m+52,H-5.8)}
  msgEl.textContent=`Armando PDF: ${i+1} de ${list.length}…`;if(i%4===3)await new Promise(r=>setTimeout(r))}
 const pages=Math.ceil(list.length/per),blob=doc.output('blob'),name=`hoja-stickers-${list.length}u-${String(cm()).replace('.',',')}cm.pdf`;
 if(await saveBlob(blob,name,msgEl)){msgEl.textContent+=` · ${pages} hoja${pages>1?'s':''}, ${per} por hoja.`+(sil?' Las siluetas llevan su línea de corte por el contorno del dibujo.':'');return}
 msgEl.textContent=`PDF listo (${pages} hoja${pages>1?'s':''}), pero esta vista no tiene permiso de descargas. Pídele a Claude que lo active.`}
$('pdf1').addEventListener('click',()=>{const o=opts(),n=Math.max(1,Math.min(500,+val('copies')||1));makePDF(Array.from({length:n},()=>({...o,key:'one'})),$('msg3'))});
$('pdfAll').addEventListener('click',()=>{const C=combos();if(!C.length){$('msg2').textContent='Sube fotos y marca al menos un estilo y una forma.';return}makePDF(C.map(x=>lotOpts(x)),$('msg2'))});

/* ---------- stickers propios */
const OWN=[];const ownOpts=x=>({...opts(),tpl:'raw',img:x.img,shape:val('ownCut'),bd:+val('ownBd'),key:'own'+x.id+val('ownCut')+val('ownBd')});
function ownPreview(){$('ownSheet').innerHTML=OWN.map((x,i)=>`<button type="button" data-i="${i}" aria-label="Quitar ${esc(x.name)}"><canvas width="240" height="240"></canvas>${esc(x.name)} · quitar</button>`).join('');$('ownSheet').querySelectorAll('canvas').forEach((cv,i)=>render(cv.getContext('2d'),240,{...ownOpts(OWN[i]),key:undefined}));$('ownCount').textContent=OWN.length?`${OWN.length} archivos cargados`:'Ningún archivo cargado';$('oOwnBd').textContent=val('ownBd')}
let oid=0;function addOwn(list){[...list].filter(f=>f.type.startsWith('image/')).forEach(f=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{OWN.push({img:im,name:f.name.replace(/\.[^.]+$/,''),id:oid++});ownPreview()};im.src=r.result};r.readAsDataURL(f)})}
const dOwn=$('dropOwn');dOwn.addEventListener('click',()=>$('ownFiles').click());dOwn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('ownFiles').click()}});
$('ownFiles').addEventListener('change',e=>addOwn(e.target.files));['dragover','dragenter'].forEach(t=>dOwn.addEventListener(t,e=>{e.preventDefault();dOwn.classList.add('over')}));['dragleave','drop'].forEach(t=>dOwn.addEventListener(t,e=>{e.preventDefault();dOwn.classList.remove('over')}));dOwn.addEventListener('drop',e=>addOwn(e.dataTransfer.files));
['ownCut','ownBd'].forEach(id=>$(id).addEventListener('input',ownPreview));
$('ownSheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;OWN.splice(+b.dataset.i,1);ownPreview()});
$('ownPdf').addEventListener('click',()=>{if(!OWN.length){$('msg4').textContent='Sube al menos un archivo.';return}const n=Math.max(1,Math.min(200,+val('ownCopies')||1)),L=[];OWN.forEach(x=>{for(let k=0;k<n;k++)L.push(ownOpts(x))});makePDF(L,$('msg4'))});

/* ---------- lienzo (Canva × Shuffles) */
const ED=$('ed'),ec=ED.getContext('2d');
const E={items:[],sel:-1,mode:'mover',W:1000,H:1000,lib:[]};let edDrag=null;
const NEON=['#d7ff1f','#2448ff','#7b6cff','#ff4a1c','#18e0ff','#ff9cf2','#111111','#f3f0e8','#ffd400','#0f5c3a'];
const RATIOS=[['1:1 sticker',1],['3:4 póster',4/3],['4:5',5/4],['9:16 historia',16/9],['Carta',279.4/215.9]];
$('ratios').innerHTML=RATIOS.map(([n,r],i)=>`<button class="chip" type="button" data-i="${i}" aria-pressed="${i===0}">${n}</button>`).join('');
$('sw').innerHTML=NEON.map(c=>`<button type="button" style="background:${c}" data-c="${c}" aria-label="Color ${c}"></button>`).join('');
function setRatio(r){E.H=Math.round(1000*r);ED.height=E.H;ED.style.aspectRatio=`1000 / ${E.H}`;edDraw()}
$('ratios').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;$('ratios').querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));setRatio(RATIOS[+b.dataset.i][1])});
$('sw').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;$('eDc').value=b.dataset.c;const it=E.items[E.sel];if(it&&it.c!==undefined){it.c=b.dataset.c;$('sCol').value=b.dataset.c;edDraw()}});
const DECOS={sparkle:'Destello',star:'Estrella',burst:'Estallido',bolt:'Rayo',heart:'Corazón',ring:'Aro',disc:'Disco',note:'Nota',squig:'Garabato',arrow:'Flecha',chamfer:'Etiqueta vacía',dots:'Puntos halftone'};
$('decos').innerHTML=Object.entries(DECOS).map(([k,n])=>`<button class="chip" type="button" data-d="${k}">${n}</button>`).join('');
function decoPath(g,k,r){g.beginPath();const P=(pts)=>pts.forEach(([x,y],i)=>i?g.lineTo(x*r,y*r):g.moveTo(x*r,y*r));
 if(k==='sparkle'){for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,rr=i%2?r*.22:r;i?g.lineTo(rr*Math.cos(a),rr*Math.sin(a)):g.moveTo(rr*Math.cos(a),rr*Math.sin(a))}}
 else if(k==='star'){for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.42:r;i?g.lineTo(rr*Math.cos(a),rr*Math.sin(a)):g.moveTo(rr*Math.cos(a),rr*Math.sin(a))}}
 else if(k==='burst'){for(let i=0;i<24;i++){const a=i*Math.PI/12,rr=i%2?r*.62:r;i?g.lineTo(rr*Math.cos(a),rr*Math.sin(a)):g.moveTo(rr*Math.cos(a),rr*Math.sin(a))}}
 else if(k==='heart'){for(let i=0;i<=60;i++){const t=i/60*Math.PI*2,x=16*Math.sin(t)**3,y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);g.lineTo(x*r/17,-y*r/17)}}
 else if(k==='bolt')P([[.15,-1],[-.55,.1],[-.05,.1],[-.2,1],[.55,-.15],[.05,-.15],[.3,-1]]);
 else if(k==='arrow')P([[-1,-.2],[.3,-.2],[.3,-.55],[1,0],[.3,.55],[.3,.2],[-1,.2]]);
 else if(k==='chamfer')P([[-1,-.55],[.8,-.55],[1,-.35],[1,.55],[-.8,.55],[-1,.35]]);
 else if(k==='ring'){g.arc(0,0,r,0,7);g.arc(0,0,r*.72,0,7,true)}
 else if(k==='disc'){g.arc(0,0,r,0,7);g.arc(0,0,r*.12,0,7,true)}
 else if(k==='note'){g.ellipse(-r*.35,r*.6,r*.32,r*.24,-.4,0,7);g.rect(-r*.08,-r*.9,r*.14,r*1.5);g.moveTo(-r*.08,-r*.9);g.lineTo(r*.6,-r*.6);g.lineTo(r*.6,-r*.4);g.lineTo(-r*.08,-r*.7)}
 else if(k==='dots'){for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.hypot(x,y)/5.7;if(d>1)continue;const rr=r*.1*(1-d);g.moveTo(x*r*.22+rr,y*r*.22);g.arc(x*r*.22,y*r*.22,rr,0,7)}}
 g.closePath()}
const nm=it=>({img:it.name||'Foto',text:'Texto: '+it.txt,arc:'Arco: '+it.txt,label:'Etiqueta: '+it.txt,deco:DECOS[it.k]||'Gráfico'})[it.t];
function labelBox(g,it,k){g.font=font(it.f,it.px*it.s*k);const w=g.measureText(it.txt.toUpperCase()).width,pd=it.px*it.s*k*.28;return[w+pd*2,it.px*it.s*k*1.15]}
function itemSize(it){if(it.t==='img')return[it.cut.width*it.s,it.cut.height*it.s];if(it.t==='deco')return[200*it.s,(it.k==='chamfer'?110:200)*it.s];if(it.t==='arc'){const d=2*it.rad*it.s+it.px*it.s;return[d,d]}if(it.t==='label')return labelBox(ec,it,1);ec.font=font(it.f,it.px*it.s);return[ec.measureText(it.txt).width+it.px*it.s*.4,it.px*it.s*1.2]}
function fxCanvas(it){if(it._fxKey===it.fx+it.cut._v&&it._fx)return it._fx;let t=document.createElement('canvas');t.width=it.cut.width;t.height=it.cut.height;const g=t.getContext('2d');g.drawImage(it.cut,0,0);
 if(it.fx==='bw'||it.fx==='duo'||it.fx==='neg'){const d=g.getImageData(0,0,t.width,t.height),p=d.data,A=hex(it.fx==='duo'?'#2448ff':'#000000'),B=hex(it.fx==='duo'?'#d7ff1f':'#ffffff');for(let i=0;i<p.length;i+=4){let l=(.3*p[i]+.59*p[i+1]+.11*p[i+2])/255;if(it.fx==='neg'){p[i]=255-p[i];p[i+1]=255-p[i+1];p[i+2]=255-p[i+2];continue}l=Math.min(1,Math.max(0,(l-.05)*1.2));p[i]=A[0]+(B[0]-A[0])*l;p[i+1]=A[1]+(B[1]-A[1])*l;p[i+2]=A[2]+(B[2]-A[2])*l}g.putImageData(d,0,0)}
 else if(it.fx==='halftone'){const M=Math.max(t.width,t.height),sq=mk(M);sq.getContext('2d').drawImage(t,0,0);const h=halftone(sq,M,it.ink||'#2448ff','#fff');t=document.createElement('canvas');t.width=it.cut.width;t.height=it.cut.height;t.getContext('2d').drawImage(h,0,0)}
 it._fx=t;it._fxKey=it.fx+it.cut._v;return t}
function drawItem(g,it,k=1){if(it.hid)return;g.save();g.globalAlpha=it.op??1;g.translate(it.x*k,it.y*k);g.rotate(it.r*Math.PI/180);if(it.fl)g.scale(-1,1);
 if(it.t==='img'){const src=it.fx&&it.fx!=='none'?fxCanvas(it):it.cut,w=it.cut.width*it.s*k,h=it.cut.height*it.s*k;
  if(it.bd>0){const pad=Math.ceil(it.bd/100*Math.max(it.cut.width,it.cut.height))+4,M=document.createElement('canvas');M.width=it.cut.width+pad*2;M.height=it.cut.height+pad*2;const mg=M.getContext('2d');mg.drawImage(it.cut,pad,pad);
   const O=document.createElement('canvas');O.width=M.width;O.height=M.height;const og=O.getContext('2d'),r=pad-4;for(let a=0;a<24;a++){const t=a/24*Math.PI*2;og.drawImage(M,r*Math.cos(t),r*Math.sin(t))}og.globalCompositeOperation='source-in';og.fillStyle=it.bc||'#fff';og.fillRect(0,0,O.width,O.height);
   const ps=pad*it.s*k;g.drawImage(O,-w/2-ps,-h/2-ps,w+2*ps,h+2*ps)}
  g.drawImage(src,-w/2,-h/2,w,h)}
 else if(it.t==='deco'){g.fillStyle=it.c;decoPath(g,it.k,100*it.s*k);if(it.k==='squig'){g.beginPath();const r=100*it.s*k;g.moveTo(-r,0);g.bezierCurveTo(-r*.6,-r*.9,-r*.3,r*.9,0,0);g.bezierCurveTo(r*.3,-r*.9,r*.6,r*.9,r,0);g.strokeStyle=it.c;g.lineWidth=r*.16;g.lineCap='round';g.stroke()}else g.fill('evenodd')}
 else if(it.t==='label'){const[w,h]=labelBox(g,it,k),c=Math.min(w,h)*.22;g.fillStyle=it.sc;g.beginPath();g.moveTo(-w/2,-h/2);g.lineTo(w/2-c,-h/2);g.lineTo(w/2,-h/2+c);g.lineTo(w/2,h/2);g.lineTo(-w/2+c,h/2);g.lineTo(-w/2,h/2-c);g.closePath();g.fill();g.font=font(it.f,it.px*it.s*k);g.fillStyle=it.c;g.textAlign='center';g.textBaseline='middle';g.fillText(it.txt.toUpperCase(),0,h*.04)}
 else if(it.t==='text'){g.font=font(it.f,it.px*it.s*k);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=it.px*it.s*k*.16;g.strokeStyle=it.sc;g.strokeText(it.txt,0,0);g.fillStyle=it.c;g.fillText(it.txt,0,0)}
 else if(it.t==='arc'){const px=it.px*it.s*k,r=it.rad*it.s*k;g.font=font(it.f,px);const ch=[...it.txt],ws=ch.map(x=>g.measureText(x).width),tot=ws.reduce((a,b)=>a+b,0)+px*.1*(ch.length-1);let th=-Math.PI/2-tot/(2*r);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=px*.16;
  ch.forEach((x,i)=>{const a=th+ws[i]/2/r;g.save();g.translate(r*Math.cos(a),r*Math.sin(a));g.rotate(a+Math.PI/2);g.strokeStyle=it.sc;g.strokeText(x,0,0);g.fillStyle=it.c;g.fillText(x,0,0);g.restore();th+=(ws[i]+px*.1)/r})}
 g.restore()}
function compose(Wout){const k=Wout/E.W,W=Math.round(E.W*k),H=Math.round(E.H*k),content=document.createElement('canvas');content.width=W;content.height=H;const g=content.getContext('2d'),sh=val('bgShape'),M=Math.min(W,H);
 if(sh==='full'){g.fillStyle=val('bgCol');g.fillRect(0,0,W,H)}else if(sh!=='none'){g.save();g.translate((W-M)/2,(H-M)/2);g.fillStyle=val('bgCol');path(g,sh,M,M*.08);g.fill();g.restore()}
 E.items.forEach(it=>drawItem(g,it,k));
 if($('eGrain').checked&&sh!=='none'){const t=document.createElement('canvas');t.width=W;t.height=H;const tg=t.getContext('2d');tg.drawImage(content,0,0);grain(tg,Math.max(W,H),.09);tg.globalCompositeOperation='destination-in';tg.drawImage(content,0,0);g.clearRect(0,0,W,H);g.drawImage(t,0,0)}
 const out=document.createElement('canvas');out.width=W;out.height=H;const o=out.getContext('2d'),b=M*val('eBd')/100;
 const gr=(src,r,col)=>{const t=document.createElement('canvas');t.width=W;t.height=H;const tg=t.getContext('2d');for(let a=0;a<36;a++){const q=a/36*Math.PI*2;tg.drawImage(src,r*Math.cos(q),r*Math.sin(q))}tg.drawImage(src,0,0);tg.globalCompositeOperation='source-in';tg.fillStyle=col;tg.fillRect(0,0,W,H);return t};
 if(sh!=='full'){if($('eDbl').checked&&b>0)o.drawImage(gr(content,b+M*.025,val('eBc2')),0,0);if(b>0)o.drawImage(gr(content,b,val('eBc')),0,0)}o.drawImage(content,0,0);return out}
function edDraw(){cancelAnimationFrame(edDraw.r);edDraw.r=requestAnimationFrame(()=>{ec.clearRect(0,0,E.W,E.H);if(!E.items.length){ec.fillStyle='#bdb9ae';ec.font='500 30px "Inter Tight"';ec.textAlign='center';ec.fillText('Sube fotos o elige una plantilla',E.W/2,E.H/2);layers();return}
 ec.drawImage(compose(E.W),0,0);const it=E.items[E.sel];
 if(it&&E.mode==='mover'){const[w,h]=itemSize(it);ec.save();ec.translate(it.x,it.y);ec.rotate(it.r*Math.PI/180);ec.setLineDash([10,8]);ec.strokeStyle='#d7ff1f';ec.lineWidth=3;ec.strokeRect(-w/2,-h/2,w,h);ec.restore()}
 overlay();layers()})}
function activeImg(){const it=E.items[E.sel];return it&&it.t==='img'?it:E.items.slice().reverse().find(i=>i.t==='img')}
function selUI(){const it=E.items[E.sel];$('selName').textContent=it?nm(it):'Nada seleccionado';['cBd','cFx'].forEach(id=>$(id).hidden=!(it&&it.t==='img'));$('cCol').hidden=!(it&&it.c!==undefined);$('cTxt').hidden=!(it&&it.txt!==undefined);if(!it)return;
 $('sS').value=Math.round(it.s*(it.t==='img'?it.base?100/it.base:100:100));$('oSs').textContent=$('sS').value+' %';$('sR').value=it.r;$('oSr').textContent=it.r+'°';$('sO').value=Math.round((it.op??1)*100);$('oSo').textContent=$('sO').value+' %';if(it.t==='img'){$('sB').value=it.bd||0;$('oSb').textContent=it.bd||0;$('sFx').value=it.fx||'none'}if(it.c)$('sCol').value=it.c;$('sText').value=it.txt||''}
function layers(){$('layers').innerHTML=E.items.map((it,i)=>({it,i})).reverse().map(({it,i})=>`<li><button type="button" class="lyr" data-i="${i}" aria-pressed="${i===E.sel}">${esc(nm(it))}</button><button type="button" class="eye" data-h="${i}" aria-label="Mostrar u ocultar">${it.hid?'○':'●'}</button></li>`).join('')||'<li class="note">Vacío</li>'}
$('layers').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.h!==undefined){const it=E.items[+b.dataset.h];it.hid=!it.hid}else{E.sel=+b.dataset.i;selUI()}edDraw()});
function newImg(canvas,name,orig){const it={t:'img',name,orig:orig||canvas,cut:canvas,undo:[],rect:null,hint:null,x:E.W/2,y:E.H/2,r:0,op:1,bd:0,bc:'#ffffff',fx:'none'};const fit=Math.min(E.W*.8/canvas.width,E.H*.8/canvas.height);it.s=fit;it.base=fit;canvas._v=canvas._v||1;return it}
function cv2(im,M=1400){const s=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}
function addImage(src,name='Foto'){return new Promise(res=>{const im=new Image();im.onload=()=>{const o=cv2(im),c=document.createElement('canvas');c.width=o.width;c.height=o.height;c.getContext('2d').drawImage(o,0,0);const it=newImg(c,name,o);E.items.push(it);E.sel=E.items.length-1;selUI();edDraw();res(it)};im.src=src})}
const loadEd=src=>addImage(src,'Foto');
const ed=$('edDrop');ed.addEventListener('click',()=>$('edFile').click());ed.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('edFile').click()}});
function readFiles(list){[...list].filter(f=>f.type.startsWith('image/')).forEach(f=>{const r=new FileReader();r.onload=()=>addImage(r.result,f.name.replace(/\.[^.]+$/,''));r.readAsDataURL(f)});openPane('pRec')}
$('edFile').addEventListener('change',e=>readFiles(e.target.files));
['dragover','dragenter'].forEach(t=>ed.addEventListener(t,e=>{e.preventDefault();ed.classList.add('over')}));['dragleave','drop'].forEach(t=>ed.addEventListener(t,e=>{e.preventDefault();ed.classList.remove('over')}));ed.addEventListener('drop',e=>readFiles(e.dataTransfer.files));
ED.addEventListener('dragover',e=>e.preventDefault());ED.addEventListener('drop',e=>{e.preventDefault();readFiles(e.dataTransfer.files)});
function openPane(p){$('rail').querySelectorAll('button').forEach(b=>{const on=b.dataset.p===p;b.setAttribute('aria-pressed',on);$(b.dataset.p).hidden=!on})}
$('rail').addEventListener('click',e=>{const b=e.target.closest('button');if(b)openPane(b.dataset.p)});
/* recorte: trabaja sobre la imagen activa */
function snapA(A){A.undo.push(A.cut.getContext('2d').getImageData(0,0,A.cut.width,A.cut.height));if(A.undo.length>15)A.undo.shift()}
function bump(A){A.cut._v=(A.cut._v||1)+1}
function flood(A,seeds,tol){const W=A.cut.width,H=A.cut.height,g=A.cut.getContext('2d'),d=g.getImageData(0,0,W,H),p=d.data,O=A.orig.getContext('2d').getImageData(0,0,W,H).data,seen=new Uint8Array(W*H),st=[];const t2=tol*tol*3;
 seeds.forEach(([x,y])=>{const i=y*W+x;if(!seen[i]){seen[i]=1;st.push(i,i)}});
 while(st.length){const ref=st.pop(),i=st.pop();const a=i*4,b=ref*4;const dr=O[a]-O[b],dg=O[a+1]-O[b+1],db=O[a+2]-O[b+2];if(dr*dr+dg*dg+db*db>t2)continue;p[a+3]=0;const x=i%W,y=(i-x)/W;for(const n of[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1])if(n>=0&&!seen[n]){seen[n]=1;st.push(n,ref)}}
 g.putImageData(d,0,0);bump(A)}
$('autoBg').addEventListener('click',()=>{const A=activeImg();if(!A)return;snapA(A);const W=A.cut.width,H=A.cut.height,S=[];for(let x=0;x<W;x+=4)S.push([x,0],[x,H-1]);for(let y=0;y<H;y+=4)S.push([0,y],[W-1,y]);flood(A,S,+val('tol'));edDraw()});
$('edUndo').addEventListener('click',()=>{const A=activeImg();const d=A&&A.undo.pop();if(d){A.cut.getContext('2d').putImageData(d,0,0);bump(A);edDraw()}});
$('edReset').addEventListener('click',()=>{const A=activeImg();if(!A)return;snapA(A);const g=A.cut.getContext('2d');g.clearRect(0,0,A.cut.width,A.cut.height);g.drawImage(A.orig,0,0);bump(A);edDraw()});
function setMode(m){E.mode=m;$('edModes').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.m===m));$('edInfo').textContent='Modo: '+({rect:'recuadro',keep:'conservar',drop:'quitar'}[m]||m);edDraw()}
$('edModes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m!=='mover'){const A=activeImg();if(A)E.sel=E.items.indexOf(A)}setMode(b.dataset.m)});
['br','tol'].forEach(id=>$(id).addEventListener('input',()=>{$('oBr').textContent=val('br');$('oTol').textContent=val('tol')}));
const cpos=e=>{const r=ED.getBoundingClientRect();return[(e.clientX-r.left)/r.width*E.W,(e.clientY-r.top)/r.height*E.H]};
function toLocal(it,x,y){const a=-it.r*Math.PI/180,dx=x-it.x,dy=y-it.y;let lx=dx*Math.cos(a)-dy*Math.sin(a),ly=dx*Math.sin(a)+dy*Math.cos(a);if(it.fl)lx=-lx;return[lx,ly]}
const toPx=(A,x,y)=>{const[lx,ly]=toLocal(A,x,y);return[lx/A.s+A.cut.width/2,ly/A.s+A.cut.height/2]};
function hit(x,y){for(let i=E.items.length-1;i>=0;i--){const it=E.items[i];if(it.hid)continue;const[w,h]=itemSize(it),[lx,ly]=toLocal(it,x,y);if(Math.abs(lx)<=w/2&&Math.abs(ly)<=h/2)return i}return -1}
function brush(A,x,y){const[px,py]=toPx(A,x,y),r=+val('br')/A.s/2,g=A.cut.getContext('2d');g.save();g.beginPath();g.arc(px,py,r,0,7);if(E.mode==='borrar'){g.globalCompositeOperation='destination-out';g.fill()}else{g.clip();g.clearRect(px-r,py-r,2*r,2*r);g.drawImage(A.orig,0,0)}g.restore();bump(A)}
function hintPaint(A,x,y){if(!A.hint){A.hint=document.createElement('canvas');A.hint.width=A.orig.width;A.hint.height=A.orig.height}const[px,py]=toPx(A,x,y),g=A.hint.getContext('2d');g.fillStyle=E.mode==='keep'?'rgb(0,255,0)':'rgb(255,0,0)';g.beginPath();g.arc(px,py,+val('br')/A.s/2,0,7);g.fill()}
function overlay(){const A=activeImg();if(!A)return;if(edDrag&&edDrag.rect){ec.save();ec.setLineDash([12,8]);ec.strokeStyle='#18e0ff';ec.lineWidth=4;ec.strokeRect(Math.min(edDrag.x0,edDrag.x1),Math.min(edDrag.y0,edDrag.y1),Math.abs(edDrag.x1-edDrag.x0),Math.abs(edDrag.y1-edDrag.y0));ec.restore()}
 if(['keep','drop','rect'].includes(E.mode)){ec.save();ec.translate(A.x,A.y);ec.rotate(A.r*Math.PI/180);if(A.fl)ec.scale(-1,1);const w=A.orig.width*A.s,h=A.orig.height*A.s;ec.globalAlpha=.25;ec.drawImage(A.orig,-w/2,-h/2,w,h);if(A.hint){ec.globalAlpha=.45;ec.drawImage(A.hint,-w/2,-h/2,w,h)}ec.restore()}}
/* recorte inteligente */
let cvP=null;
function loadCV(){if(cvP)return cvP;cvP=new Promise(res=>{const tm=setTimeout(()=>res(null),25000);const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@techstark/opencv-js@4.10.0-release.1/dist/opencv.js';sc.async=true;sc.onerror=()=>{clearTimeout(tm);res(null)};sc.onload=async()=>{try{let c=window.cv;if(c&&typeof c.then==='function')c=await c;if(c&&!c.Mat)await new Promise(r=>{c.onRuntimeInitialized=r});clearTimeout(tm);res(c&&c.Mat?c:null)}catch(e){clearTimeout(tm);res(null)}};document.head.appendChild(sc)});return cvP}
function kmeans(pts,k,it=8){if(!pts.length)return[];let C=[];for(let i=0;i<k;i++)C.push(pts[Math.floor(i*pts.length/k)].slice());for(let t=0;t<it;t++){const S=C.map(()=>[0,0,0,0]);for(const p of pts){let b=0,bd=1e9;C.forEach((c,i)=>{const d=(p[0]-c[0])**2+(p[1]-c[1])**2+(p[2]-c[2])**2;if(d<bd){bd=d;b=i}});const s=S[b];s[0]+=p[0];s[1]+=p[1];s[2]+=p[2];s[3]++}C=S.map((s,i)=>s[3]?[s[0]/s[3],s[1]/s[3],s[2]/s[3]]:C[i])}return C}
const nearest=(C,r,g,b)=>{let bd=1e9;for(const c of C){const d=(r-c[0])**2+(g-c[1])**2+(b-c[2])**2;if(d<bd)bd=d}return bd};
function colorCut(W,H,px,rect,hint){const[rx,ry,rw,rh]=rect,F=[],B=[],m=new Uint8Array(W*H);const step=Math.max(1,Math.floor(Math.sqrt(W*H/6000)));
 for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step){const i=y*W+x,p=[px[i*4],px[i*4+1],px[i*4+2]],hk=hint?hint[i]:0;const inR=x>=rx&&x<rx+rw&&y>=ry&&y<ry+rh,core=x>rx+rw*.3&&x<rx+rw*.7&&y>ry+rh*.2&&y<ry+rh*.75;if(hk===2||!inR)B.push(p);else if(hk===1||core)F.push(p)}
 const CF=kmeans(F,6),CB=kmeans(B,6);
 for(let y=ry;y<ry+rh;y++)for(let x=rx;x<rx+rw;x++){const i=y*W+x;if(hint&&hint[i]){m[i]=hint[i]===1?1:0;continue}m[i]=nearest(CF,px[i*4],px[i*4+1],px[i*4+2])<nearest(CB,px[i*4],px[i*4+1],px[i*4+2])?1:0}
 const seen=new Uint8Array(W*H),st=[],cx=rx+(rw>>1),cy=ry+(rh>>1);let seed=-1;for(let d=0;d<Math.min(rw,rh)/2&&seed<0;d+=2)for(const[dx,dy]of[[0,0],[d,0],[-d,0],[0,d],[0,-d]]){const i=(cy+dy)*W+cx+dx;if(m[i]){seed=i;break}}
 const keep=new Uint8Array(W*H);if(seed>=0){st.push(seed);seen[seed]=1;while(st.length){const i=st.pop();keep[i]=1;const x=i%W,y=(i-x)/W;for(const n of[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1])if(n>=0&&!seen[n]&&m[n]){seen[n]=1;st.push(n)}}}
 if(hint)for(let i=0;i<W*H;i++)if(hint[i]===1)keep[i]=1;
 const out=new Uint8Array(W*H),s2=new Uint8Array(W*H),q=[];for(let x=0;x<W;x++)q.push(x,(H-1)*W+x);for(let y=0;y<H;y++)q.push(y*W,y*W+W-1);q.forEach(i=>s2[i]=1);
 while(q.length){const i=q.pop();if(keep[i])continue;const x=i%W,y=(i-x)/W;for(const n of[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1])if(n>=0&&!s2[n]){s2[n]=1;q.push(n)}}
 for(let i=0;i<W*H;i++)out[i]=s2[i]&&!keep[i]?0:1;return out}
async function smartCut(A){if(!A||!A.rect)return;$('msg6').textContent='Recortando…';await new Promise(r=>setTimeout(r,30));
 const ow=A.orig.width,oh=A.orig.height,sc=Math.min(1,420/Math.max(ow,oh)),W=Math.round(ow*sc),H=Math.round(oh*sc);const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');sg.drawImage(A.orig,0,0,W,H);const px=sg.getImageData(0,0,W,H).data;
 let rect=A.rect.map(v=>Math.round(v*sc));rect[0]=Math.max(1,rect[0]);rect[1]=Math.max(1,rect[1]);rect[2]=Math.min(W-rect[0]-1,rect[2]);rect[3]=Math.min(H-rect[1]-1,rect[3]);
 let hint=null;if(A.hint){const hc=document.createElement('canvas');hc.width=W;hc.height=H;const hg=hc.getContext('2d');hg.drawImage(A.hint,0,0,W,H);const hd=hg.getImageData(0,0,W,H).data;hint=new Uint8Array(W*H);for(let i=0;i<W*H;i++)if(hd[i*4+3]>60)hint[i]=hd[i*4+1]>hd[i*4]?1:2}
 let mask=null,engine='color';
 if($('useCV').checked){$('msg6').textContent='Cargando el motor de recorte (la primera vez tarda)…';const cv=await loadCV();if(cv){try{const src=cv.matFromImageData(sg.getImageData(0,0,W,H));cv.cvtColor(src,src,cv.COLOR_RGBA2RGB);const m2=new cv.Mat(H,W,cv.CV_8UC1,new cv.Scalar(0)),bg=new cv.Mat(),fg=new cv.Mat(),R=new cv.Rect(rect[0],rect[1],rect[2],rect[3]);cv.grabCut(src,m2,R,bg,fg,4,cv.GC_INIT_WITH_RECT);if(hint){const d=m2.data;for(let i=0;i<W*H;i++){if(hint[i]===1)d[i]=cv.GC_FGD;else if(hint[i]===2)d[i]=cv.GC_BGD}cv.grabCut(src,m2,R,bg,fg,3,cv.GC_INIT_WITH_MASK)}const d=m2.data;mask=new Uint8Array(W*H);for(let i=0;i<W*H;i++)mask[i]=(d[i]===1||d[i]===3)?1:0;[src,m2,bg,fg].forEach(m=>m.delete());engine='ia'}catch(e){mask=null}}}
 if(!mask)mask=colorCut(W,H,px,rect,hint);
 const mc2=document.createElement('canvas');mc2.width=W;mc2.height=H;const mg=mc2.getContext('2d'),md=mg.createImageData(W,H);for(let i=0;i<W*H;i++)md.data[i*4+3]=mask[i]?255:0;mg.putImageData(md,0,0);
 snapA(A);const g=A.cut.getContext('2d');g.save();g.clearRect(0,0,ow,oh);g.filter=`blur(${Math.max(.6,.6/sc)}px)`;g.drawImage(mc2,0,0,ow,oh);g.filter='none';g.globalCompositeOperation='source-in';g.drawImage(A.orig,0,0);g.restore();bump(A);if(!A.bd)A.bd=2.5;
 $('msg6').textContent=(engine==='ia'?'Listo.':'Listo (modo por color).')+' Ajusta con Pintar conservar o quitar y Recalcular. Luego guárdalo en tu biblioteca.';selUI();edDraw()}
$('rectMode').addEventListener('click',()=>{const A=activeImg();if(!A){$('msg6').textContent='Sube una foto primero.';return}E.sel=E.items.indexOf(A);snapA(A);const g=A.cut.getContext('2d');g.clearRect(0,0,A.cut.width,A.cut.height);g.drawImage(A.orig,0,0);bump(A);A.hint=null;setMode('rect');$('msg6').textContent='Arrastra un rectángulo sobre la foto.'});
$('keepMode').addEventListener('click',()=>{const A=activeImg();if(!A||!A.rect){$('msg6').textContent='Primero marca con recuadro.';return}setMode('keep')});
$('dropMode').addEventListener('click',()=>{const A=activeImg();if(!A||!A.rect){$('msg6').textContent='Primero marca con recuadro.';return}setMode('drop')});
$('recalc').addEventListener('click',()=>{const A=activeImg();if(!A||!A.rect){$('msg6').textContent='Primero marca con recuadro.';return}setMode('mover');smartCut(A)});
/* biblioteca de recortes */
function trimCanvas(c){const g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=0,y1=0;for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>20){if(x<x0)x0=x;if(y<y0)y0=y;if(x>x1)x1=x;if(y>y1)y1=y}if(x1<=x0)return c;const t=document.createElement('canvas');t.width=x1-x0+4;t.height=y1-y0+4;t.getContext('2d').drawImage(c,-x0+2,-y0+2);return t}
function renderLib(){$('libGrid').innerHTML=E.lib.length?E.lib.map((l,i)=>`<button type="button" data-i="${i}" title="${esc(l.name)}"><img alt="${esc(l.name)}" src="${l.url}"></button>`).join(''):'<p class="note">Aún no tienes recortes guardados.</p>'}
$('toLib').addEventListener('click',()=>{const A=activeImg();if(!A)return;const t=trimCanvas(A.cut);E.lib.push({name:A.name,c:t,url:t.toDataURL('image/png')});renderLib();openPane('pBib')});
$('libGrid').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b)return;const l=E.lib[+b.dataset.i],c=document.createElement('canvas');c.width=l.c.width;c.height=l.c.height;c.getContext('2d').drawImage(l.c,0,0);const it=newImg(c,l.name,c);it.s*=.6;it.bd=2.5;it.x=E.W*(.3+Math.random()*.4);it.y=E.H*(.3+Math.random()*.4);it.r=Math.round(Math.random()*16-8);E.items.push(it);E.sel=E.items.length-1;selUI();edDraw()});
/* puntero: mover, recuadro, pincel, varita, pellizco */
const eP=new Map();let ePin=null;
ED.addEventListener('pointerdown',e=>{eP.set(e.pointerId,[e.clientX,e.clientY]);ED.setPointerCapture(e.pointerId);const[x,y]=cpos(e);const A=activeImg();
 if(eP.size===2){const it=E.items[E.sel];if(it){const[a,b]=[...eP.values()];ePin={d:Math.hypot(a[0]-b[0],a[1]-b[1]),s:it.s,ang:Math.atan2(b[1]-a[1],b[0]-a[0]),r:it.r};edDrag=null}return}
 if(E.mode==='rect'){edDrag={rect:true,x0:x,y0:y,x1:x,y1:y};return}
 if((E.mode==='keep'||E.mode==='drop')&&A){edDrag={hint:true};hintPaint(A,x,y);edDraw();return}
 if(E.mode==='varita'&&A){const[px,py]=toPx(A,x,y).map(Math.round);if(px>=0&&py>=0&&px<A.cut.width&&py<A.cut.height){snapA(A);flood(A,[[px,py]],+val('tol'));edDraw()}return}
 if((E.mode==='borrar'||E.mode==='restaurar')&&A){snapA(A);edDrag={brush:true};brush(A,x,y);edDraw();return}
 const i=hit(x,y);E.sel=i;selUI();if(i>=0){const it=E.items[i];edDrag={x,y,ox:it.x,oy:it.y}}edDraw()});
ED.addEventListener('pointermove',e=>{if(!eP.has(e.pointerId))return;eP.set(e.pointerId,[e.clientX,e.clientY]);const it=E.items[E.sel];
 if(ePin&&eP.size===2&&it){const[a,b]=[...eP.values()];it.s=Math.max(.02,ePin.s*Math.hypot(a[0]-b[0],a[1]-b[1])/ePin.d);it.r=Math.round(ePin.r+(Math.atan2(b[1]-a[1],b[0]-a[0])-ePin.ang)*180/Math.PI);selUI();edDraw();return}
 if(!edDrag)return;const[x,y]=cpos(e),A=activeImg();if(edDrag.rect){edDrag.x1=x;edDrag.y1=y;edDraw();return}if(edDrag.hint){hintPaint(A,x,y);edDraw();return}if(edDrag.brush){brush(A,x,y);edDraw();return}if(!it)return;it.x=edDrag.ox+x-edDrag.x;it.y=edDrag.oy+y-edDrag.y;edDraw()});
['pointerup','pointercancel'].forEach(t=>ED.addEventListener(t,e=>{eP.delete(e.pointerId);if(eP.size<2)ePin=null;
 if(edDrag&&edDrag.rect){const A=activeImg();const a=toPx(A,edDrag.x0,edDrag.y0),b=toPx(A,edDrag.x1,edDrag.y1),W=A.cut.width,H=A.cut.height,x0=Math.max(0,Math.min(a[0],b[0])),y0=Math.max(0,Math.min(a[1],b[1])),x1=Math.min(W,Math.max(a[0],b[0])),y1=Math.min(H,Math.max(a[1],b[1]));edDrag=null;if(x1-x0>20&&y1-y0>20){A.rect=[x0,y0,x1-x0,y1-y0];A.hint=null;setMode('mover');smartCut(A)}else edDraw();return}edDrag=null}));
ED.addEventListener('wheel',e=>{const it=E.items[E.sel];if(!it||E.mode!=='mover')return;e.preventDefault();if(e.shiftKey)it.r=Math.max(-180,Math.min(180,it.r+(e.deltaY>0?2:-2)));else it.s=Math.max(.02,it.s*(1-e.deltaY*.001));selUI();edDraw()},{passive:false});
document.addEventListener('keydown',e=>{if((e.key==='Delete'||e.key==='Backspace')&&E.sel>=0&&document.activeElement===document.body){E.items.splice(E.sel,1);E.sel=-1;selUI();edDraw()}});
/* agregar */
function addItem(it){E.items.push({r:0,op:1,s:1,x:E.W/2,y:E.H/2,...it});E.sel=E.items.length-1;selUI();edDraw()}
$('addLabel').addEventListener('click',()=>addItem({t:'label',txt:val('eTxt'),f:val('eFont'),c:val('eTc'),sc:val('eTs'),px:90,y:E.H*.82}));
$('addTxt').addEventListener('click',()=>addItem({t:'text',txt:val('eTxt'),f:val('eFont'),c:val('eTc'),sc:val('eTs'),px:90,y:E.H*.82}));
$('addArc').addEventListener('click',()=>addItem({t:'arc',txt:val('eTxt'),f:val('eFont'),c:val('eTc'),sc:val('eTs'),px:60,rad:Math.min(E.W,E.H)*.38}));
$('decos').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)addItem({t:'deco',k:b.dataset.d,c:val('eDc'),x:E.W*(.2+Math.random()*.6),y:E.H*(.15+Math.random()*.4),s:.6})});
/* seleccionado */
$('sS').addEventListener('input',e=>{const it=E.items[E.sel];if(!it)return;it.s=e.target.value/100*(it.base||1);$('oSs').textContent=e.target.value+' %';edDraw()});
$('sR').addEventListener('input',e=>{const it=E.items[E.sel];if(!it)return;it.r=+e.target.value;$('oSr').textContent=it.r+'°';edDraw()});
$('sO').addEventListener('input',e=>{const it=E.items[E.sel];if(!it)return;it.op=e.target.value/100;$('oSo').textContent=e.target.value+' %';edDraw()});
$('sB').addEventListener('input',e=>{const it=E.items[E.sel];if(!it||it.t!=='img')return;it.bd=+e.target.value;$('oSb').textContent=it.bd;edDraw()});
$('sFx').addEventListener('input',e=>{const it=E.items[E.sel];if(!it||it.t!=='img')return;it.fx=e.target.value;edDraw()});
$('sCol').addEventListener('input',e=>{const it=E.items[E.sel];if(it&&it.c!==undefined){it.c=e.target.value;edDraw()}});
$('sText').addEventListener('input',e=>{const it=E.items[E.sel];if(it&&it.txt!==undefined){it.txt=e.target.value;edDraw()}});
$('flipH').addEventListener('click',()=>{const it=E.items[E.sel];if(it){it.fl=!it.fl;edDraw()}});
$('up').addEventListener('click',()=>{const i=E.sel;if(i<0||i>=E.items.length-1)return;[E.items[i],E.items[i+1]]=[E.items[i+1],E.items[i]];E.sel=i+1;edDraw()});
$('down').addEventListener('click',()=>{const i=E.sel;if(i<=0)return;[E.items[i],E.items[i-1]]=[E.items[i-1],E.items[i]];E.sel=i-1;edDraw()});
$('dup').addEventListener('click',()=>{const it=E.items[E.sel];if(!it)return;const c={...it,x:it.x+40,y:it.y+40,_fx:null,_fxKey:null};if(it.t==='img'){c.cut=document.createElement('canvas');c.cut.width=it.cut.width;c.cut.height=it.cut.height;c.cut.getContext('2d').drawImage(it.cut,0,0);c.undo=[]}E.items.push(c);E.sel=E.items.length-1;selUI();edDraw()});
$('del').addEventListener('click',()=>{if(E.sel<0)return;E.items.splice(E.sel,1);E.sel=-1;selUI();edDraw()});
['bgShape','bgCol','eBd','eBc','eDbl','eBc2','eGrain'].forEach(id=>$(id).addEventListener('input',()=>{$('oEb').textContent=val('eBd');edDraw()}));
/* barajar (Shuffles) */
$('shuffle').addEventListener('click',()=>{E.items.forEach(it=>{if(it.t==='arc')return;it.x=E.W*(.15+Math.random()*.7);it.y=E.H*(.15+Math.random()*.7);it.r=Math.round(Math.random()*30-15)});for(let i=E.items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[E.items[i],E.items[j]]=[E.items[j],E.items[i]]}E.sel=-1;selUI();edDraw()});
/* plantillas del lienzo */
async function ensureImgs(){if(!E.items.some(i=>i.t==='img'))await addImage(refSrc(),'Foto de referencia');return E.items.filter(i=>i.t==='img')}
function setBg(sh,col,bd){$('bgShape').value=sh;$('bgCol').value=col;$('eBd').value=bd;$('oEb').textContent=bd}
const LTPL=[
 ['Collage Shuffles','Recortes regados con etiquetas y gráficos',async()=>{const I=await ensureImgs();E.items=E.items.filter(i=>i.t==='img');I.forEach((it,i)=>{it.s=it.base*(I.length>1?.55:.7);it.x=E.W*(.3+(i%3)*.2);it.y=E.H*(.4+Math.floor(i/3)*.2);it.r=Math.round(Math.random()*16-8);it.bd=2.5;it.bc='#ffffff'});setBg('none','#111111',0);
  addItem({t:'label',txt:'Club de stickers',f:'400|Anton',c:'#111111',sc:'#d7ff1f',px:80,x:E.W*.32,y:E.H*.16,r:-6});addItem({t:'label',txt:'Lado A',f:'400|Anton',c:'#ffffff',sc:'#2448ff',px:60,x:E.W*.74,y:E.H*.86,r:5});addItem({t:'deco',k:'burst',c:'#ff4a1c',x:E.W*.82,y:E.H*.2,s:.7});addItem({t:'deco',k:'squig',c:'#d7ff1f',x:E.W*.25,y:E.H*.84,s:.9});E.sel=-1;selUI();edDraw()}],
 ['Póster en bloques','Tipografía gigante y tu recorte encima',async()=>{const I=await ensureImgs();setRatio(4/3);$('ratios').querySelectorAll('.chip').forEach((x,i)=>x.setAttribute('aria-pressed',i===1));E.items=[];setBg('full','#141414',0);
  [['Haz','#ff4a1c',.17],['Tu','#7b6cff',.36],['Propio','#d7ff1f',.55],['Sticker','#2448ff',.74]].forEach(([t,c,y],k)=>addItem({t:'label',txt:t,f:'400|Anton',c:'#111111',sc:c,px:200,x:E.W*(k%2?.58:.42),y:E.H*y}));
  const it=I[0];it.s=it.base*.75;it.x=E.W*.5;it.y=E.H*.58;it.r=0;it.bd=3;E.items.push(it);addItem({t:'deco',k:'squig',c:'#d7ff1f',x:E.W*.3,y:E.H*.3,s:.8});E.sel=-1;selUI();edDraw()}],
 ['Etiqueta de vinilo','Círculo con texto en arco',async()=>{const I=await ensureImgs();setRatio(1);E.items=[];setBg('circle','#2448ff',3);const it=I[0];it.s=it.base*.62;it.x=E.W/2;it.y=E.H*.55;it.r=0;it.bd=0;E.items.push(it);
  addItem({t:'arc',txt:'EDICIÓN LIMITADA · LADO A',f:'400|Anton',c:'#d7ff1f',sc:'#111111',px:62,rad:350});addItem({t:'deco',k:'sparkle',c:'#d7ff1f',x:E.W*.2,y:E.H*.3,s:.4});E.sel=-1;selUI();edDraw()}],
 ['Hoja de recortes','Tus recortes en fila, listos para imprimir',async()=>{const I=await ensureImgs();setRatio(279.4/215.9);E.items=[];setBg('none','#111111',0);const n=Math.max(6,I.length);for(let k=0;k<n;k++){const src=I[k%I.length],c=document.createElement('canvas');c.width=src.cut.width;c.height=src.cut.height;c.getContext('2d').drawImage(src.cut,0,0);const it=newImg(c,src.name,src.orig);it.s=Math.min(E.W*.3/c.width,E.H*.28/c.height);it.x=E.W*(.2+(k%3)*.3);it.y=E.H*(.18+Math.floor(k/3)*.32);it.bd=3;E.items.push(it)}E.sel=-1;selUI();edDraw()}],
 ['Sticker etiqueta neón','Bloque de esquina cortada con foto',async()=>{const I=await ensureImgs();setRatio(1);E.items=[];setBg('none','#111111',3);addItem({t:'deco',k:'chamfer',c:'#d7ff1f',s:4.3,y:E.H*.5});const it=I[0];it.s=it.base*.6;it.x=E.W*.5;it.y=E.H*.45;it.r=0;it.bd=0;E.items.push(it);addItem({t:'label',txt:'Lado A · 2026',f:'400|Anton',c:'#ffffff',sc:'#2448ff',px:70,y:E.H*.76,r:-3});E.sel=-1;selUI();edDraw()}]];
$('tplL').innerHTML=LTPL.map(([n,d],i)=>`<button type="button" class="ltpl" data-i="${i}"><b>${n}</b><small>${d}</small></button>`).join('');
$('tplL').addEventListener('click',e=>{const b=e.target.closest('.ltpl');if(b)LTPL[+b.dataset.i][2]()});
/* guardar */
$('edPng').addEventListener('click',async()=>{if(!E.items.length){$('msg5').textContent='El lienzo está vacío.';return}const out=compose(px()),blob=await new Promise(r=>out.toBlob(r,'image/png'));if(await saveBlob(blob,`lienzo-${String(cm()).replace('.',',')}cm.png`,$('msg5')))return;$('edFbImg').src=URL.createObjectURL(blob);$('edFb').style.display='block'});
$('edToSheet').addEventListener('click',()=>{if(!E.items.length){$('msg5').textContent='El lienzo está vacío.';return}const out=compose(1500),im=new Image();im.onload=()=>{OWN.push({img:im,name:'Lienzo '+(OWN.length+1),id:oid++});ownPreview();$('msg5').textContent='Agregado a “Imprimir stickers que ya tienes”.'};im.src=out.toDataURL('image/png')});
selUI();edDraw();

/* ---------- laboratorio IA: Claude dibuja stickers en SVG */
const L_STY=['Retro','Y2K','Punk','Grunge','Underground','Editorial','Minimalista','Surrealista','Psicodélico','Pop art','Comic book','Vintage','Brutalista','Cyberpunk','Vaporwave','Memphis','Art déco','Collage','Ilustración vectorial','Pixel art','Holográfico','Riso print','Tipográfico'];
const L_TEC=['Halftone','Grain','Distress','Glitch','Fotocopia','Serigrafía','Risografía','Grabado','Cromado','Degradados','Contorno grueso','Sombra dura','Texturas de papel'];
const L_TEM=['Animales','Objetos cotidianos','Comida y bebidas','Música y cultura DJ','Instrumentos musicales','Tecnología','Cultura de internet','Anatomía','Naturaleza','Arquitectura','Moda','Motos y carros','Skate','Cultura urbana','Símbolos y emblemas','Surrealismo','Nostalgia retro','Ciencia ficción'];
const L_CON=['una cámara','una medusa','un casete','una empanada','un teléfono vintage','un pulpo','unos audífonos','una calavera','un cactus','un tornamesa','un ojo','una mano','una moto','un corazón anatómico','una lata de gaseosa','un control de videojuego','una planta carnívora','un disco de vinilo'];
const L_PAL=[['Libre (la elige Claude)',''],['Rojo sesión: rojo, negro, blanco','#e3261c,#141213,#ffffff'],['Y2K: plata, rosa chicle, azul hielo','#c9ced6,#ff8fc7,#7fd3ff,#141213'],['Riso: rosa fluor, azul, amarillo','#ff48b0,#0078bf,#ffe800,#141213'],['Punk: negro, amarillo ácido, blanco','#141213,#e8ff3a,#ffffff'],['Vaporwave: lila, cian, durazno','#b79cff,#5ef2ff,#ffb38a,#2a0d3a'],['Editorial: crema, tinta, rojo','#efe8da,#1b1716,#c8321e'],['Bosque: verde, ocre, crema','#2f7a4f,#c9962b,#f3ead8']];
const L_ACA=['vinilo mate','vinilo brillante','holográfico','cromado','transparente'];
const pick1=a=>a[Math.floor(Math.random()*a.length)];
$('lStyles').innerHTML=L_STY.map(s=>`<button class="chip" type="button" aria-pressed="${s==='Y2K'}">${s}</button>`).join('');
$('lTech').innerHTML=L_TEC.map(s=>`<button class="chip" type="button" aria-pressed="${s==='Contorno grueso'}">${s}</button>`).join('');
$('lPal').innerHTML=L_PAL.map(([n],i)=>`<option value="${i}">${n}</option>`).join('');
['lStyles','lTech'].forEach(id=>$(id).addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}));
const chosen=id=>[...$(id).querySelectorAll('[aria-pressed=true]')].map(b=>b.textContent);
let DICE={};function roll(){DICE={tema:pick1(L_TEM),concepto:pick1(L_CON),estilo:pick1(L_STY),paleta:pick1(L_PAL.slice(1))[0],tecnica:pick1(L_TEC),composicion:pick1(['centrada y simétrica','diagonal dinámica','objeto gigante saliendo del borde','varios elementos en collage','silueta compacta tipo emblema']),acabado:pick1(L_ACA)};$('dice').innerHTML=Object.entries(DICE).map(([k,v])=>`<div class="die"><small>${k}</small><b>${esc(v)}</b></div>`).join('')}
roll();$('reroll').addEventListener('click',roll);
let labTab='lText';
document.querySelector('#labTabs').addEventListener('click',e=>{const b=e.target.closest('[role=tab]');if(!b)return;labTab=b.dataset.p;document.querySelectorAll('#labTabs [role=tab]').forEach(t=>{const on=t===b;t.setAttribute('aria-selected',on);$(t.dataset.p).hidden=!on});$('labOpts').hidden=labTab==='lDir'});
let SMP=null;(async()=>{try{SMP=window.claude?await window.claude.use('sample'):null}catch(e){SMP=null}if(!SMP)$('msg7').textContent='Esta vista no puede usar a Claude. Abre la página en claude.ai y acepta el permiso cuando lo pida.'})();
const errCopy=c=>({not_granted:'No diste permiso para usar a Claude en esta página.',rate_limited:'Demasiadas solicitudes seguidas. Espera un momento y vuelve a intentar.',refused:'Claude no quiso hacer esa idea. Cámbiala un poco.',invalid_json:'La respuesta llegó incompleta. Toca crear otra vez.',session_expired:'Tu sesión expiró: vuelve a iniciar sesión.'}[c]||'Algo falló. Intenta de nuevo.');
function brief(){if(labTab==='lRand')return`Combinación aleatoria → tema: ${DICE.tema}; concepto: ${DICE.concepto}; estilo: ${DICE.estilo}; paleta: ${DICE.paleta}; técnica: ${DICE.tecnica}; composición: ${DICE.composicion}; acabado imaginado: ${DICE.acabado}.`;
 if(labTab==='lFuse'){const c=[...$('fuseIn').querySelectorAll('input')].map(i=>i.value.trim()).filter(Boolean);return`Fusiona en UNA sola pieza coherente y sorprendente estos conceptos: ${c.join(' + ')}. No los pongas lado a lado: intégralos en un solo objeto o personaje.`}
 return'Idea del usuario: '+$('lIdea').value.trim()}
const SVG_RULES=`Eres director de arte de un estudio de stickers independiente (cultura underground, editorial, Y2K, punk, ilustración de autor; adulto y contemporáneo, NUNCA kawaii ni infantil).
Dibuja stickers como SVG vectorial puro:
- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">, fondo transparente.
- Silueta compacta con CONTORNO TROQUELADO: un trazo exterior blanco grueso (stroke #fff, 14-20 de ancho, stroke-linejoin round) alrededor de toda la figura, y una sombra dura sutil.
- Formas planas y audaces, pocos colores, detalles gráficos ricos (texturas con patrones, puntos halftone con <pattern>, líneas). Máximo ~6000 caracteres por SVG.
- Prohibido: <script>, <image>, <foreignObject>, enlaces externos, fuentes web. Para texto usa font-family="Arial Black, Impact, sans-serif" y escríbelo sin errores.
- Nada de personajes, logos o marcas de terceros. Solo ideas originales.`;
let labCtl=null;
async function createLab(){if(!SMP){$('msg7').textContent='Esta vista no puede usar a Claude.';return}
 const sty=chosen('lStyles'),tec=chosen('lTech'),pal=L_PAL[+val('lPal')],txt=val('lTxt').trim();
 const ask=`${SVG_RULES}

${brief()}
Estilos elegidos: ${sty.join(', ')||'libre'}. Técnicas: ${tec.join(', ')||'libre'}. Paleta: ${pal[1]?pal[1]:'elige una paleta con carácter'}.${txt?` Incluye el texto "${txt}" escrito exactamente así.`:' No incluyas texto salvo que la idea lo pida.'}

Haz 4 stickers: el #1 es la idea tal cual; #2, #3 y #4 son "happy accidents": interpretaciones inesperadas y distintas entre sí (cambia composición, metáfora o tratamiento).
Responde solo JSON: {"stickers":[{"titulo":"2-4 palabras","idea":"una frase en español","svg":"<svg ...>...</svg>"}]}`;
 labCtl=new AbortController();$('labStop').hidden=false;$('labGo').disabled=true;$('msg7').textContent='Claude está dibujando tus stickers… (puede tardar uno o dos minutos)';
 try{const r=await SMP.json(ask,{signal:labCtl.signal,cache:false});const L=(r&&r.stickers)||[];if(!L.length)throw{code:'invalid_json'};showLab(L);$('msg7').textContent='Listo. Toca uno para llevarlo al Editor libre o mándalo a la hoja de impresión.'}
 catch(e){if(e.code!=='cancelled')$('msg7').textContent=errCopy(e.code);else $('msg7').textContent='Detenido.'}
 finally{$('labStop').hidden=true;$('labGo').disabled=false}}
const cleanSvg=s=>String(s||'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,'').replace(/\son\w+="[^"]*"/gi,'').replace(/(href|xlink:href)="(?!#)[^"]*"/gi,'');
const LABS=[];
function showLab(L){$('labRes').innerHTML='';L.slice(0,4).forEach((s,i)=>{const svg=cleanSvg(s.svg);if(!/^\s*<svg[\s>]/i.test(svg))return;const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const id=LABS.push({svg,url,t:String(s.titulo||'Sticker')})-1;
 const card=document.createElement('div');card.className='labcard';card.innerHTML=`<img alt=""><b></b><small></small><div class="row" style="margin-top:6px"><button class="btn" type="button" data-a="ed">Editar</button><button class="btn" type="button" data-a="sheet">A la hoja</button><button class="btn" type="button" data-a="svg">SVG</button><button class="btn" type="button" data-a="mut">Mutar</button></div>`;
 card.querySelector('img').src=url;card.querySelector('img').alt=String(s.titulo||'');card.querySelector('b').textContent=(i?'Happy accident · ':'')+String(s.titulo||'');card.querySelector('small').textContent=String(s.idea||'');card.dataset.id=id;$('labRes').appendChild(card)})}
function svgToImg(id,size=1500){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const c=mk(size);c.getContext('2d').drawImage(im,0,0,size,size);const o=new Image();o.onload=()=>res(o);o.src=c.toDataURL('image/png')};im.onerror=rej;im.src=LABS[id].url})}
$('labRes').addEventListener('click',async e=>{const b=e.target.closest('button[data-a]');if(!b)return;const id=+b.closest('.labcard').dataset.id,x=LABS[id];
 if(b.dataset.a==='ed'){const im=await svgToImg(id);await addImage(im.src,x.t);go('libre')}
 else if(b.dataset.a==='sheet'){const im=await svgToImg(id);OWN.push({img:im,name:x.t,id:oid++});ownPreview();$('msg7').textContent=`“${x.t}” quedó en Imprimir stickers que ya tienes.`}
 else if(b.dataset.a==='svg'){if(!(await saveBlob(new Blob([x.svg],{type:'image/svg+xml'}),x.t.replace(/[^\wáéíóúñ -]/gi,'')+'.svg',$('msg7')))){$('msg7').textContent='Esta vista no tiene permiso de descargas; usa “A la hoja” o “Editar”.'}}
 else if(b.dataset.a==='mut'){if(!SMP)return;$('msg7').textContent='Mutando…';try{const r=await SMP.json(`${SVG_RULES}\n\nEste es un sticker SVG:\n${x.svg.slice(0,9000)}\n\nCrea 4 MUTACIONES muy distintas: 1) versión surrealista, 2) cambio total de tratamiento gráfico, 3) convertido en otro objeto relacionado, 4) versión experimental. Responde solo JSON: {"stickers":[{"titulo":"","idea":"","svg":"<svg ...>...</svg>"}]}`,{cache:false});showLab(r.stickers||[]);$('msg7').textContent='Mutaciones listas.'}catch(err){$('msg7').textContent=errCopy(err.code)}}});
$('labGo').addEventListener('click',createLab);$('labStop').addEventListener('click',()=>labCtl&&labCtl.abort());
$('dirGo').addEventListener('click',async()=>{if(!SMP)return;let blob;if(val('dirSrc')==='free'){if(!E.items.length){$('dirOut').textContent='Primero arma algo en el Editor libre.';return}blob=await new Promise(r=>compose(800).toBlob(r,'image/png'))}else{const t=mk(800);render(t.getContext('2d'),800,opts());blob=await new Promise(r=>t.toBlob(r,'image/png'))}
 $('dirOut').textContent='Analizando…';try{const lim=await SMP.limits().catch(()=>null);if(!lim||!lim.images){$('dirOut').textContent='Esta vista no puede enviar imágenes a Claude.';return}
  await SMP(`Eres director de arte de un estudio de stickers independiente. Mira este sticker (se imprimirá en vinilo). En español, breve y concreto, con viñetas: 1) qué funciona, 2) problemas de composición o legibilidad, 3) tres mejoras puntuales (color, tipografía, recorte, contorno), 4) una idea para una versión alternativa. No impongas: sugiere.`,{images:[blob],cache:false,onText:({text})=>{$('dirOut').textContent=text}})}catch(e){$('dirOut').textContent=errCopy(e.code)}});

$('toLz').addEventListener('click',()=>{const c=mk(1200);render(c.getContext('2d'),1200,opts());addImage(c.toDataURL('image/png'),'Sticker del estudio');go('libre')});
$('toPr').addEventListener('click',()=>{const c=mk(1500);render(c.getContext('2d'),1500,opts());const im=new Image();im.onload=()=>{OWN.push({img:im,name:'Sticker del estudio',id:oid++});ownPreview();$('msg').textContent='Agregado a Imprimir y a tu bandeja.'};im.src=c.toDataURL('image/png')});

/* ---------- bandeja compartida entre secciones */
function trayList(){const L=[];(E.lib||[]).forEach((l,i)=>L.push({k:'lib',i,name:l.name,url:l.url,src:'Recorte'}));LABS.forEach((l,i)=>L.push({k:'lab',i,name:l.t,url:l.url,src:'IA'}));OWN.forEach((o,i)=>L.push({k:'own',i,name:o.name,url:o.img.src,src:'Para imprimir'}));return L}
function trayRender(){const L=trayList();$('trayN').textContent=L.length;if($('tray').hidden)return;$('tgrid').innerHTML=L.length?L.map((x,n)=>`<div class="titem" data-n="${n}"><img alt=""><small></small><div class="acts"><button type="button" data-a="lz">Lienzo</button><button type="button" data-a="es">Estudio</button><button type="button" data-a="im">Imprimir</button></div></div>`).join(''):'<p class="note">Aún está vacía. Crea algo con la IA, guarda un recorte en el lienzo o sube archivos en Imprimir.</p>';
 $('tgrid').querySelectorAll('.titem').forEach(el=>{const x=L[+el.dataset.n];el.querySelector('img').src=x.url;el.querySelector('small').textContent=x.src+' · '+x.name})}
$('trayBtn').addEventListener('click',()=>{const t=$('tray');t.hidden=!t.hidden;$('trayBtn').setAttribute('aria-expanded',!t.hidden);trayRender()});
$('tgrid').addEventListener('click',async e=>{const b=e.target.closest('button[data-a]');if(!b)return;const x=trayList()[+b.closest('.titem').dataset.n];if(!x)return;
 const toPng=()=>new Promise(r=>{const im=new Image();im.onload=()=>{const c=mk(1500),g=c.getContext('2d'),s=Math.min(1500/im.width,1500/im.height)||1;g.drawImage(im,(1500-im.width*s)/2,(1500-im.height*s)/2,im.width*s,im.height*s);r(c.toDataURL('image/png'))};im.src=x.url});
 if(b.dataset.a==='lz'){addImage(await toPng(),x.name);go('libre')}
 else if(b.dataset.a==='es'){load(await toPng(),false);go('estudio')}
 else{if(x.k!=='own'){const im=new Image();im.onload=()=>{OWN.push({img:im,name:x.name,id:oid++});ownPreview();trayRender()};im.src=await toPng()}go('imprimir')}
 $('tray').hidden=true;$('trayBtn').setAttribute('aria-expanded','false')});
setInterval(()=>{try{$('trayN').textContent=trayList().length}catch(e){}},1500);

/* ---------- vectorizar: posterizado + trazado de contornos + suavizado → SVG */
const VEC={img:null,svg:'',name:'vector'};
function vkmeans(px,n,k,it=10){const step=Math.max(1,Math.floor(n/5000)),P=[];for(let i=0;i<n;i+=step)if(px[i*4+3]>127)P.push([px[i*4],px[i*4+1],px[i*4+2]]);if(!P.length)return[[0,0,0]];
 let C=[];for(let i=0;i<k;i++)C.push(P[Math.floor((i+.5)*P.length/k)].slice());for(let t=0;t<it;t++){const S=C.map(()=>[0,0,0,0]);for(const p of P){let b=0,bd=1e9;for(let j=0;j<C.length;j++){const c=C[j],d=(p[0]-c[0])**2+(p[1]-c[1])**2+(p[2]-c[2])**2;if(d<bd){bd=d;b=j}}const s=S[b];s[0]+=p[0];s[1]+=p[1];s[2]+=p[2];s[3]++}C=S.map((s,j)=>s[3]?[s[0]/s[3],s[1]/s[3],s[2]/s[3]]:C[j])}return C}
function traceMask(m,W,H){/* aristas dirigidas en los bordes de los píxeles → lazos */
 const nx=new Map();const key=(x,y)=>y*(W+1)+x;const add=(x1,y1,x2,y2)=>{const k=key(x1,y1);let a=nx.get(k);if(!a){a=[];nx.set(k,a)}a.push(key(x2,y2))};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!m[y*W+x])continue;if(y===0||!m[(y-1)*W+x])add(x,y,x+1,y);if(x===W-1||!m[y*W+x+1])add(x+1,y,x+1,y+1);if(y===H-1||!m[(y+1)*W+x])add(x+1,y+1,x,y+1);if(x===0||!m[y*W+x-1])add(x,y+1,x,y)}
 const loops=[];for(const[k0,arr]of nx){while(arr.length){const L=[];let k=k0;let guard=0;do{const a=nx.get(k);if(!a||!a.length)break;const n=a.pop();L.push([k%(W+1),Math.floor(k/(W+1))]);k=n}while(k!==k0&&++guard<1e6);if(L.length>3)loops.push(L)}}return loops}
function rdp(P,eps){if(P.length<3)return P;let dmax=0,idx=0;const[a,b]=[P[0],P[P.length-1]],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;for(let i=1;i<P.length-1;i++){const d=Math.abs(dy*P[i][0]-dx*P[i][1]+b[0]*a[1]-b[1]*a[0])/len;if(d>dmax){dmax=d;idx=i}}if(dmax>eps){const l=rdp(P.slice(0,idx+1),eps),r=rdp(P.slice(idx),eps);return l.slice(0,-1).concat(r)}return[a,b]}
function simplifyLoop(L,eps){const n=L.length,h=Math.floor(n/2);const a=rdp(L.slice(0,h+1),eps),b=rdp(L.slice(h).concat([L[0]]),eps);return a.slice(0,-1).concat(b.slice(0,-1))}
function smoothPath(L,round){const f=v=>+v.toFixed(1);if(!round||L.length<3)return'M'+L.map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z';
 const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];let d='M'+mid(L[L.length-1],L[0]).map(f).join(' ');for(let i=0;i<L.length;i++){const p=L[i],q=L[(i+1)%L.length],m=mid(p,q);d+='Q'+f(p[0])+' '+f(p[1])+' '+f(m[0])+' '+f(m[1])}return d+'Z'}
function vectorize(img,opt){const M=opt.res,s=Math.min(1,M/Math.max(img.naturalWidth||img.width,img.naturalHeight||img.height)),W=Math.max(8,Math.round((img.naturalWidth||img.width)*s)),H=Math.max(8,Math.round((img.naturalHeight||img.height)*s));
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.filter=`blur(${opt.blur}px)`;g.drawImage(img,0,0,W,H);g.filter='none';const px=g.getImageData(0,0,W,H).data,n=W*H;
 let C;if(opt.mode==='ink'){C=[[23,20,15]]}else C=vkmeans(px,n,opt.colors);
 const lab=new Int16Array(n).fill(-1);for(let i=0;i<n;i++){if(px[i*4+3]<128)continue;const r=px[i*4],gg=px[i*4+1],b=px[i*4+2];if(opt.mode==='ink'){const l=(.3*r+.59*gg+.11*b);if(l<opt.thr)lab[i]=0;continue}let best=0,bd=1e9;for(let j=0;j<C.length;j++){const q=C[j],d=(r-q[0])**2+(gg-q[1])**2+(b-q[2])**2;if(d<bd){bd=d;best=j}}lab[i]=best}
 if(opt.dropBg&&opt.mode!=='ink'){const cnt=new Array(C.length).fill(0);for(let x=0;x<W;x++){if(lab[x]>=0)cnt[lab[x]]++;if(lab[(H-1)*W+x]>=0)cnt[lab[(H-1)*W+x]]++}for(let y=0;y<H;y++){if(lab[y*W]>=0)cnt[lab[y*W]]++;if(lab[y*W+W-1]>=0)cnt[lab[y*W+W-1]]++}const bg=cnt.indexOf(Math.max(...cnt));for(let i=0;i<n;i++)if(lab[i]===bg)lab[i]=-1}
 const order=C.map((q,j)=>j).sort((a,b)=>(.3*C[b][0]+.59*C[b][1]+.11*C[b][2])-(.3*C[a][0]+.59*C[a][1]+.11*C[a][2]));
 const minA=opt.speck;let paths='';
 for(const j of order){const m=new Uint8Array(n);let any=0;for(let i=0;i<n;i++)if(lab[i]===j){m[i]=1;any++}if(any<minA)continue;
  /* limpia motas pequeñas */
  const loops=traceMask(m,W,H).filter(L=>L.length>=Math.max(8,minA/4));if(!loops.length)continue;
  const fill=opt.mode==='ink'?opt.ink:'#'+C[j].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
  paths+=`<path fill="${fill}" fill-rule="evenodd" d="${loops.map(L=>smoothPath(simplifyLoop(L,opt.eps),opt.round)).join('')}"/>`}
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W*4}" height="${H*4}">${paths}</svg>`}
const VPRE={ilus:{mode:'color',colors:8,eps:1.2,blur:.6,round:true,speck:12,res:420},poster:{mode:'color',colors:4,eps:1.6,blur:1,round:true,speck:20,res:380},ink:{mode:'ink',thr:110,eps:1.1,blur:.5,round:true,speck:10,res:520,ink:'#17140f'},detalle:{mode:'color',colors:16,eps:.8,blur:.3,round:true,speck:6,res:520}};
function vopts(){const p={...VPRE[val('vPre')]};p.colors=+val('vCol')||p.colors;p.eps=+val('vEps');p.dropBg=$('vBg').checked;p.ink=val('vInk');p.thr=+val('vThr');return p}
function vrun(){if(!VEC.img){$('vMsg').textContent='Sube una imagen o trae una desde tu bandeja.';return}$('vMsg').textContent='Vectorizando…';setTimeout(()=>{try{const t0=performance.now();VEC.svg=vectorize(VEC.img,vopts());const url=URL.createObjectURL(new Blob([VEC.svg],{type:'image/svg+xml'}));$('vOut').src=url;VEC.url=url;const np=(VEC.svg.match(/<path/g)||[]).length;$('vMsg').textContent=`Listo: ${np} capas de color, ${Math.round(VEC.svg.length/1024)} KB, en ${Math.round(performance.now()-t0)} ms. Es vector real: escala sin perder calidad.`}catch(e){$('vMsg').textContent='No se pudo vectorizar esta imagen. Prueba con menos detalle.'}},30)}
function vload(src,name){const im=new Image();im.onload=()=>{VEC.img=im;VEC.name=name||'vector';$('vIn').src=src;vrun()};im.src=src}
$('vPre').addEventListener('change',()=>{const p=VPRE[val('vPre')];$('vCol').value=p.colors||2;$('vEps').value=p.eps;$('vColL').hidden=p.mode==='ink';$('vInkL').hidden=p.mode!=='ink';$('vThrL').hidden=p.mode!=='ink';vrun()});
['vCol','vEps','vBg','vInk','vThr'].forEach(id=>$(id).addEventListener('change',vrun));
const vd=$('vDrop');vd.addEventListener('click',()=>$('vFile').click());vd.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('vFile').click()}});
$('vFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>vload(r.result,f.name.replace(/\.[^.]+$/,''));r.readAsDataURL(f)});
['dragover','dragenter'].forEach(t=>vd.addEventListener(t,e=>{e.preventDefault();vd.classList.add('over')}));['dragleave','drop'].forEach(t=>vd.addEventListener(t,e=>{e.preventDefault();vd.classList.remove('over')}));vd.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(!f)return;const r=new FileReader();r.onload=()=>vload(r.result,f.name);r.readAsDataURL(f)});
$('vFromStudio').addEventListener('click',()=>{const c=mk(900);render(c.getContext('2d'),900,opts());vload(c.toDataURL('image/png'),'sticker-estudio')});
$('vFromCanvas').addEventListener('click',()=>{if(!E.items.length){$('vMsg').textContent='El lienzo está vacío.';return}vload(compose(900).toDataURL('image/png'),'lienzo')});
$('vSvg').addEventListener('click',async()=>{if(!VEC.svg)return;if(!(await saveBlob(new Blob([VEC.svg],{type:'image/svg+xml'}),VEC.name+'.svg',$('vMsg'))))$('vMsg').textContent='No se pudo descargar aquí.'});
$('vLz').addEventListener('click',()=>{if(!VEC.url)return;const im=new Image();im.onload=()=>{const c=mk(1500),g=c.getContext('2d'),s=Math.min(1500/im.width,1500/im.height);g.drawImage(im,(1500-im.width*s)/2,(1500-im.height*s)/2,im.width*s,im.height*s);addImage(c.toDataURL('image/png'),VEC.name+' (vector)');go('libre')};im.src=VEC.url});
$('vTray').addEventListener('click',()=>{if(!VEC.svg)return;LABS.push({svg:VEC.svg,url:VEC.url,t:VEC.name+' (vector)'});$('vMsg').textContent='Guardado en tu bandeja.'});

/* ---------- foto de referencia: neutral por defecto, cada persona pone la suya (se guarda solo en su navegador) */
let REF=null;try{REF=localStorage.getItem('tds-ref')}catch(e){}
const PLACEHOLDER=(()=>{const c=document.createElement('canvas');c.width=800;c.height=1000;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,800,1000);gr.addColorStop(0,'#2f5bff');gr.addColorStop(1,'#1b37c9');g.fillStyle=gr;g.fillRect(0,0,800,1000);
 g.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<1000;y+=40)g.fillRect(0,y,800,2);
 g.fillStyle='#17140f';g.beginPath();g.ellipse(400,1080,330,300,0,Math.PI,0);g.fill();g.beginPath();g.roundRect(345,500,110,120,30);g.fill();g.beginPath();g.ellipse(400,400,150,185,0,0,7);g.fill();
 g.fillStyle='#c8f031';for(let i=0;i<14;i++){const a=Math.PI*(1.05+i/14*0.95);g.beginPath();g.arc(400+150*Math.cos(a),330+150*Math.sin(a),48,0,7);g.fill()}
 g.fillStyle='#ff5a1f';g.beginPath();g.arc(400,430,18,0,7);g.fill();return c.toDataURL('image/png')})();
const refSrc=()=>REF||PLACEHOLDER;
function refThumb(){const t=$('refThumb');if(t)t.src=refSrc();const q=$('refClear');if(q)q.hidden=!REF}
function setRef(src){const im=new Image();im.onload=()=>{const M=1000,s=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',.86);REF=d;try{localStorage.setItem('tds-ref',d)}catch(e){}refThumb()};im.src=src}

$('refFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{setRef(r.result);load(r.result,false)};r.readAsDataURL(f)});
$('refClear').addEventListener('click',()=>{REF=null;try{localStorage.removeItem('tds-ref')}catch(e){}refThumb();load(PLACEHOLDER,true)});
/* ---------- vistas: una herramienta por pantalla */
const VIEWS=['inicio','lab','estudio','libre','vector','catalogo','imprimir'];
function show(v){if(!VIEWS.includes(v))v='inicio';VIEWS.forEach(id=>{$(id).hidden=id!==v});document.querySelectorAll('.topbar .links a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+v));if(v==='estudio')draw();if(v==='catalogo')gallery();if(v==='libre'&&typeof edDraw==='function')edDraw();window.scrollTo({top:0})}
function go(v){if(location.hash==='#'+v)show(v);else location.hash=v}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(['lote','propios','refs'].includes(h))show('imprimir');else show(h)});
document.querySelectorAll('.topbar .links a[href="#inicio"]').forEach(a=>a.setAttribute('aria-current','page'));
/* stickers de portada arrastrables */
document.querySelectorAll('#heroStack .st').forEach(st=>{let d=null;st.addEventListener('pointerdown',e=>{st.setPointerCapture(e.pointerId);st.classList.add('drag');const r=st.getBoundingClientRect(),p=st.parentElement.getBoundingClientRect();d={x:e.clientX,y:e.clientY,l:r.left-p.left,t:r.top-p.top};st.style.left=d.l+'px';st.style.top=d.t+'px';st.style.right='auto';st.style.bottom='auto';st.style.zIndex=5});
 st.addEventListener('pointermove',e=>{if(!d)return;st.style.left=d.l+e.clientX-d.x+'px';st.style.top=d.t+e.clientY-d.y+'px'});['pointerup','pointercancel'].forEach(t=>st.addEventListener(t,()=>{d=null}))});

/* ---------- asistente IA: le hablas y opera la app con herramientas */
const CHAT=[];let aiCtl=null;
const AI_RULES=`Eres el asistente creativo de "Taller de stickers", una app para crear stickers con fotos (estética contemporánea: Y2K, editorial, underground; nunca infantil). Hablas en español, breve y con buena onda. Puedes OPERAR la app con tus herramientas: lee el estado, cambia de pantalla, aplica diseños, textos, colores y tamaño, crea stickers con IA en vector, y vectoriza. Usa las herramientas en vez de explicar cómo hacerlo. Si piden algo que la app no hace, dilo y propone la alternativa más cercana. Nada de personajes, logos o marcas de terceros. Diseños disponibles (plantilla→forma): ${TPLS.map(t=>t[0]+'='+t[1]).join(', ')}. Formas: ${SHAPES.map(s=>s[0]).join(', ')}. Pantallas: inicio, lab, estudio, libre (lienzo), vector, catalogo, imprimir.`;
const AI_TOOLS=[
 {name:'leer_estado',description:'Devuelve la pantalla actual, el diseño, la forma, los textos, los colores, el tamaño en cm y cuántas cosas hay en la bandeja.',execute:()=>({pantalla:VIEWS.find(v=>!$(v).hidden),plantilla:S.tpl,forma:S.shape,textos:{arriba:val('tTop'),abajo:val('tBot'),izquierda:val('tSide'),derecha:val('tNum'),nombre:val('tName')},colores:{acento:val('cA'),aro:val('cB'),texto:val('tc')},cm:cm(),bandeja:trayList().length,lienzo_elementos:E.items.length})},
 {name:'ir_a',description:'Cambia de pantalla.',inputSchema:{type:'object',properties:{pantalla:{type:'string',enum:VIEWS.concat(['vector'])}},required:['pantalla']},execute:({pantalla})=>{go(String(pantalla));return'ok'}},
 {name:'aplicar_diseno',description:'Aplica una plantilla del estudio y opcionalmente una forma. Lleva al estudio.',inputSchema:{type:'object',properties:{plantilla:{type:'string'},forma:{type:'string'}},required:['plantilla']},execute:({plantilla,forma})=>{const t=String(plantilla);if(!TPLS.find(x=>x[0]===t))throw new Error('Plantilla desconocida: '+t);setTpl(t);if(forma&&SHAPES.find(x=>x[0]===forma)&&!FORCE[t]){S.shape=String(forma);pick('.chip[data-k]',S.shape)}go('estudio');draw();return'aplicado'}},
 {name:'cambiar_textos',description:'Cambia los textos del sticker. Cadena vacía borra ese texto.',inputSchema:{type:'object',properties:{arriba:{type:'string'},abajo:{type:'string'},izquierda:{type:'string'},derecha:{type:'string'},nombre:{type:'string'}}},execute:x=>{const m={arriba:'tTop',abajo:'tBot',izquierda:'tSide',derecha:'tNum',nombre:'tName'};for(const k in m)if(x[k]!==undefined)$(m[k]).value=String(x[k]);draw();presetsSoon();return'ok'}},
 {name:'cambiar_colores',description:'Cambia colores en hex (#rrggbb): acento, aro (o sombra) y texto.',inputSchema:{type:'object',properties:{acento:{type:'string'},aro:{type:'string'},texto:{type:'string'}}},execute:x=>{const ok=v=>/^#[0-9a-f]{6}$/i.test(String(v||''));if(ok(x.acento))$('cA').value=x.acento;if(ok(x.aro))$('cB').value=x.aro;if(ok(x.texto))$('tc').value=x.texto;draw();return'ok'}},
 {name:'cambiar_tamano',description:'Tamaño del sticker en centímetros (2 a 40).',inputSchema:{type:'object',properties:{cm:{type:'number'}},required:['cm']},execute:({cm:c})=>{const v=Math.max(2,Math.min(40,Number(c)||4.5));$('size').value='custom';$('cmL').hidden=false;$('cm').value=v;draw();return'ok'}},
 {name:'crear_stickers_ia',description:'Pide al laboratorio 4 stickers vectoriales sobre una idea. Tarda hasta un par de minutos; los resultados aparecen en la pantalla Crear con IA.',inputSchema:{type:'object',properties:{idea:{type:'string'}},required:['idea']},execute:({idea})=>{$('lIdea').value=String(idea);document.querySelector('#labTabs [data-p=lText]').click();go('lab');createLab();return'iniciado: los stickers aparecerán en la pantalla Crear con IA'}},
 {name:'vectorizar_sticker',description:'Vectoriza el sticker actual del estudio y abre la pantalla Vectorizar.',execute:()=>{$('vFromStudio').click();go('vector');return'vectorizado'}}];
function addMsg(who,text){const d=document.createElement('div');d.className='msgb '+who;d.textContent=text;$('aiLog').appendChild(d);$('aiLog').scrollTop=1e6;return d}
async function aiSend(q){if(!q.trim())return;if(!SMP){addMsg('bot','Esta vista no puede usar a Claude. Abre la app desde claude.ai o la app de escritorio.');return}
 addMsg('me',q);CHAT.push({role:'user',content:q});const bub=addMsg('bot','Pensando…');aiCtl=new AbortController();$('aiStop').hidden=false;
 const lim=await SMP.limits().catch(()=>null);const tools=lim&&lim.tools?AI_TOOLS:undefined;
 try{const r=await SMP([{role:'user',content:AI_RULES},...CHAT.slice(-12)],{signal:aiCtl.signal,cache:false,modelTier:'quick',tools,onText:({text})=>{bub.textContent=text}});CHAT.push({role:'assistant',content:r.text});bub.textContent=r.text}
 catch(e){bub.textContent=e.text||errCopy(e.code)}finally{$('aiStop').hidden=true}}
$('aiForm').addEventListener('submit',e=>{e.preventDefault();const q=val('aiIn');$('aiIn').value='';aiSend(q)});
$('aiStop').addEventListener('click',()=>aiCtl&&aiCtl.abort());
document.querySelectorAll('#aiSug button').forEach(b=>b.addEventListener('click',()=>aiSend(b.textContent)));
$('aiBtn').addEventListener('click',()=>{const p=$('aiPanel');p.hidden=!p.hidden;$('aiBtn').setAttribute('aria-expanded',!p.hidden);if(!p.hidden)$('aiIn').focus()});
/* ---------- instalar como app: un toque donde el navegador lo permite; si no, pasos para ese equipo */
const APP_URL='https://claude.ai/artifact/LrhNT5xALz2cUwJRwfEaYd';
const iB=$('installBtn'),iS=$('installSheet');iB.hidden=false;
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(standalone){iB.textContent='App instalada ✓';iB.disabled=true}
let pwaEvt=null,deskInst=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pwaEvt=e});
addEventListener('appinstalled',()=>{iB.textContent='App instalada ✓';iB.disabled=true;iS.hidden=true});
function installSteps(){const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1),and=/Android/.test(ua),inApp=/FBAN|FBAV|Instagram|WhatsApp|Line\//.test(ua)||!!window.claude;
 let h='';
 if(ios)h=(inApp||!/Safari/.test(ua)||/CriOS|FxiOS/.test(ua)?'<li>Abre el enlace en <b>Safari</b> (copia el enlace de abajo y pégalo allí).</li>':'')+'<li>Toca <b>Compartir</b> <span aria-hidden="true">⬆︎</span> en la barra de Safari.</li><li>Elige <b>Agregar a pantalla de inicio</b> y toca <b>Agregar</b>.</li>';
 else if(and)h=(inApp?'<li>Abre el enlace en <b>Chrome</b> (copia el enlace de abajo y pégalo allí).</li>':'')+'<li>Toca los <b>tres puntos ⋮</b> arriba a la derecha.</li><li>Elige <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.</li>';
 else h=(inApp?'<li>Abre el enlace en <b>Chrome</b> o <b>Edge</b> (cópialo abajo).</li>':'')+'<li>Haz clic en el ícono <b>Instalar</b> ⊕ al final de la barra de direcciones.</li><li>O en el menú <b>⋮ → Transmitir, guardar y compartir → Instalar</b>.</li>';
 $('installList').innerHTML=h;iS.hidden=false}
iB.addEventListener('click',async()=>{if(iB.disabled)return;
 if(deskInst){try{const r=await deskInst.request();if(r==='installed'){iB.textContent='App instalada ✓';iB.disabled=true}return}catch(e){}}
 if(pwaEvt){pwaEvt.prompt();const c=await pwaEvt.userChoice.catch(()=>({}));pwaEvt=null;if(c.outcome==='accepted'){iB.textContent='App instalada ✓';iB.disabled=true}return}
 installSteps()});
$('installClose').addEventListener('click',()=>iS.hidden=true);
iS.addEventListener('click',e=>{if(e.target===iS)iS.hidden=true});
$('installCopy').addEventListener('click',async()=>{const u=window.claude?APP_URL:location.href.split('#')[0];try{await navigator.clipboard.writeText(u);$('installCopy').textContent='Enlace copiado ✓'}catch(e){$('installUrl').select();$('installCopy').textContent='Selecciónalo y cópialo'}});
$('installUrl').value=window.claude?APP_URL:location.href.split('#')[0];
(async()=>{let d=null;try{d=window.claude?await window.claude.use('desktop'):null}catch(e){}
 if(d&&d.app){const c=mk(256),g=c.getContext('2d');g.fillStyle='#c8f031';g.beginPath();g.roundRect(0,0,256,256,56);g.fill();g.fillStyle='#17140f';g.beginPath();g.arc(128,128,84,0,7);g.fill();g.fillStyle='#ff5a1f';g.beginPath();g.arc(128,128,34,0,7);g.fill();g.fillStyle='#efe9df';g.beginPath();g.arc(128,128,7,0,7);g.fill();d.app.dock.setIcon(c.toDataURL('image/png')).catch(()=>{})}
 const st=d&&d.install?await d.install.state().catch(()=>'unavailable'):'unavailable';
 if(st==='available')deskInst=d.install;else if(st==='installed'){iB.textContent='App instalada ✓';iB.disabled=true}})();

setFields(BASE);pick('.chip[data-k]',S.shape);pick('.tpl',S.tpl);load(refSrc(),!REF);refThumb();{const h=location.hash.slice(1);if(h)show(['lote','propios','refs'].includes(h)?'imprimir':h)}
document.fonts&&document.fonts.ready.then(()=>Promise.all(['500 20px Montserrat','italic 20px "Instrument Serif"','600 20px "Inter Tight"','700 20px "Inter Tight"','20px "Archivo Black"','700 20px "Space Grotesk"'].map(f=>document.fonts.load(f)))).then(()=>{draw();presets()});
}
