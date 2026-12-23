import{A as e,C as t,D as n,E as r,F as i,N as a,O as o,P as s,S as c,_ as l,a as u,b as d,c as f,d as p,g as m,i as h,j as g,k as _,l as v,m as y,n as b,o as x,p as ee,r as te,s as S,t as ne,u as re,v as ie,w as ae,x as C,y as oe}from"./person-DigCoSMY.js";import{n as se,t as w}from"./index-B_R8ugoB.js";var T=[[`#d78e32`,`#905b27`,`#ffe4a1`,`#254a42`],[`#28735b`,`#103e34`,`#b1c278`,`#0c3c38`],[`#ba6b2c`,`#773c1f`,`#efb551`,`#344935`],[`#e3b762`,`#9a5f27`,`#ffdc88`,`#164334`]].map(e=>e.map(e=>new p(e)));function ce(e,t=!1){let n=new u(1,1,1),r=[],i=[],a=[],o=[],s=[];function c(e,t,c,l,u,d,f){let p=r.length/3,{position:m,normal:h,uv:g}=n.attributes;for(let n=0;n<m.count;n++)r.push(t+m.getX(n)*u,c+m.getY(n)*d,l+m.getZ(n)*f),i.push(g.getX(n),g.getY(n)),a.push(h.getX(n),h.getY(n),h.getZ(n)),o.push(e);for(let e of n.index.array)s.push(p+e)}c(0,0,0,0,1,.994,.804),c(1,0,.423,0,1,.115,.988),c(2,0,.467,0,1.022,.066,1.056),c(1,0,-.437,0,1,.126,.983),c(2,0,-.389,0,1.008,.036,1.022);for(let n of[-1,1])if(c(1,n*.463,0,0,.074,.808,.985),c(3,0,.352,n*.426,.864,.048,.049),!t&&(c(4,0,.381,n*.526,1.011,.045,.12),e)){c(1,0,-.423,n*.565,.984,.085,.248),c(2,0,-.381,n*.582,.992,.029,.231),c(3,0,-.123,n*.674,.956,.031,.017);for(let e=0;e<=7;e++)c(3,(e-3.5)*.134,-.246,n*.675,.014,.265,.014);for(let e of[-1,1])c(3,e*.469,-.124,n*.574,.015,.028,.202)}let l=new S;for(let[e,t,n]of[[`position`,r,3],[`normal`,a,3],[`uv`,i,2],[`part`,o,1]])l.setAttribute(e,new y(t,n));return l.setIndex(s),n.dispose(),l}function E(t,n,r=!1){let i={photo:{value:t},crop:{value:new a(1,1)},reveal:{value:0},seed:{value:n},night:{value:0},shop:{value:0},wall:{value:new p},shade:{value:new p},cap:{value:new p}},o=new e({defines:{VENT_ONLY:+!!r},uniforms:i,vertexShader:`
   varying vec2 v;
   varying vec3 side;
   attribute float part;
   varying float elementId;
   varying vec3 viewNormal;
   void main(){
    v=uv;
    side=normal;
    elementId=part;
    viewNormal=normalize(normalMatrix*normal);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 v;
   varying vec3 side;
   varying float elementId;
   varying vec3 viewNormal;
   uniform vec3 wall,shade,cap;
   uniform float seed,night,shop,reveal;
   uniform sampler2D photo;
   uniform vec2 crop;
   float edge(float t,float x){
    float a=max(.001,.54*fwidth(x));
    return smoothstep(t-a,t+a,x);
   }
   float band(float x,float a,float b){return edge(a,x)-edge(b,x);}
   void main(){
    vec3 ink=vec3(.004,.031,.022);
    vec3 warm=vec3(1.,.52,.106);
    vec3 color=wall;
    float x=v.x,y=v.y;
    float key=max(0.,dot(normalize(viewNormal),normalize(vec3(-.65,.93,.48))));
    if(elementId>.5){
     color=wall;
     if(elementId>1.5)color=cap;
     if(elementId>2.5)color=ink;
     if(elementId>3.5)color=mix(shade,wall,.35);
     // Hard shadow below each projecting slab, warm light on horizontal edges.
     float light=side.y<-.5?.16:abs(side.x)>.5?.39:.77;
     color*=light+key*.77;
     if(side.y>.5)color=mix(color,cap,.5);
    }else if(abs(side.y)>.5){
     color=side.y>0.?mix(wall,cap,.63):shade*.52;
     color=mix(color,shade,.62*(1.-band(y,.043,.957)*band(x,.032,.968)));
    }else{
     // A deep window reveal on the front and back. Side walls get ventilation blocks.
     if(abs(side.z)>.5 && VENT_ONLY==0){
      float left=.112-.015*shop;
      float top=.814-.142*shop;
      float bottom=.142;
      vec2 local=(v-vec2(left,bottom))/vec2(1.-2.*left,top-bottom);
      float frame=band(x,left-.035,1.035-left)*band(y,bottom-.055,top+.047);
      float pane=band(x,left,1.-left)*band(y,bottom,top);
      vec2 uvPhoto=(clamp(local,0.,1.)-.5)*crop+.5;
      vec3 rgb=texture2D(photo,uvPhoto).rgb;
      float luma=dot(rgb,vec3(.27,.62,.11));
      float level=floor(5.*sqrt(luma)+.5)/5.;
      vec3 printInk=mix(vec3(.003,.033,.021),vec3(.03,.155,.089),min(1.,level*1.7));
      printInk=mix(printInk,vec3(1.,.71,.322),smoothstep(.43,1.,level));
      float lit=step(.29,fract(seed*.618+.26));
      vec3 inside=mix(printInk, mix(vec3(.015,.025,.075),warm,level)*(.18+lit*.95),night);
      inside=mix(inside,rgb,.095-.045*night);
      float sunlit=smoothstep(.09,.13,local.x)*smoothstep(.06,.11,1.-local.y);
      inside*=mix(.34+.62*sunlit,.94,night);
      // Divider and shade across the glass. Hover lifts both and restores the photograph.
      float mullion=band(y,top-.148,top-.104)+band(x,.488,.512)*step(.5,mod(seed,3.));
      inside=mix(inside,ink,min(1.,mullion)*.92);
      color=mix(color,ink,frame);
      color=mix(color,mix(inside,rgb,reveal),pane);
      color=mix(color,mix(cap,warm,reveal),band(y,bottom-.064,bottom-.025)*band(x,.04,.96));
      color*=mix(.53,1.,smoothstep(.04,.13,1.-y));
      color=mix(color,vec3(1.,.71,.22),reveal*(frame-pane));
     }else{
      color=abs(side.z)>.5?wall:shade*(.5+.53*key);
      float screen=band(x,.15,.85)*band(y,.23,.745);
      float holes=band(fract(x*6.),.18,.82)*band(fract(y*4.),.15,.85);
      color=mix(color,mix(ink,warm,.54*night),screen*holes);
      color=mix(color,wall,band(x,.05,.10));
      color*=.48+.52*smoothstep(.094,.17,1.-y);
      if(reveal>.0)color=mix(color,texture2D(photo,(v-.5)*crop+.5).rgb,reveal*band(x,.05,.95)*band(y,.09,.88));
     }
     color=mix(color,shade*.58,band(y,.87,.944));
     color=mix(color,cap,edge(.94,y));
     color=mix(color,ink,1.-edge(.046,y));
    }
    gl_FragColor=vec4(color,1.);
   }`}),s=new p;return{material:o,update:function(e,r,a,o,c,l){let u=T[[1,0,2,3,1,2,0][n%7]],d=T[n%11<3?1:n%11<8?0:2],f=T[[2,3,1,3,0][a]],p=e=>s.copy(u[e]).lerp(f[e],o).lerp(d[e],i.shop.value);if(i.night.value=c,i.reveal.value=l,i.wall.value.copy(p(0)).lerp(p(3),c),i.shade.value.copy(p(1)).lerp(p(3),c).multiplyScalar(1-.52*c),i.cap.value.copy(p(2)).lerp(p(3),c*.68),t.image){let n=t.image,a=e/r/(n.width/n.height);i.crop.value.set(Math.min(1,a),Math.min(1,1/a))}},shop:i.shop}}function D(e,t,n){let i=document.createElement(`canvas`);i.width=Math.round(e*240),i.height=Math.round(t*240);let a=i.getContext(`2d`);a.scale(i.width/e,i.height/t),n(a);let s=new v(i);return s.colorSpace=o,s.anisotropy=4,new d(new r(e,t),new C({map:s,transparent:!0,depthWrite:!1,side:2}))}function le(e,t,n){return D(e,.322,r=>{r.fillStyle=`#152933`,r.fillRect(0,0,e,.322),r.fillStyle=n,r.fillRect(.012,.012,e-.024,.219),r.fillStyle=`#ffe8ad`,r.fillRect(.03,.022,e-.06,.008),r.fillRect(.03,.209,e-.06,.008),r.save(),r.scale(.001,.001),r.font=`900 157px Arial, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(t,e*500,132,e*1e3-120),r.restore();let i=Math.round(e*10);for(let t=0;t<i;t++)r.fillStyle=t%2?`#fff0be`:n,r.fillRect(e*t/i,.239,e/i+.001,.058)})}function ue(e){return D(.36,.245,t=>{t.fillStyle=`#773325`,t.fillRect(.068,.154,.232,.079),t.fillStyle=`#e9753c`,t.fillRect(.049,.147,.277,.036);let n=[`#123f39`,`#356045`,`#468347`,`#a3ae40`,`#f77051`,`#db3938`];for(let r=0;r<32;r++){let i=r*2.39+e,a=.122*Math.sqrt(r/32);t.fillStyle=n[(r+e)%(e%3?4:6)],t.beginPath(),t.ellipse(.18+a*Math.cos(i),.103+.59*a*Math.sin(i),.044,.019,i,0,Math.PI*2),t.fill()}})}function de(e,t){return D(e,.76,n=>{let r=t+11,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=`#15363b`,o=(e,t,r,i,a)=>{n.fillStyle=a,n.fillRect(e,t,r,i)};function s(e,t,r){o(e-.089,t,.178,.099,`#ab3a22`),o(e-.103,t,.208,.024,`#ffbd6a`);for(let a=0;a<84;a++){let a=i()*6.28,o=r*Math.sqrt(i());n.fillStyle=[`#194840`,`#245b43`,`#49723b`,`#588535`,`#ef523c`,`#c42a28`,`#f67855`][Math.floor(i()*7)],n.beginPath(),n.ellipse(e+Math.cos(a)*o,t-.09+Math.sin(a)*o*.74,.014+i()*.037,.01+i()*.021,a,0,6.29),n.fill()}}if(o(0,.686,e,.074,a),o(0,.671,e,.036,`#ffd58d`),t===0){for(let e=0;e<2;e++)o(.2+e*.31,.52,.025,.168,a);o(.16,.29,.421,.291,`#347073`),o(.19,.301,.12,.277,`#7cb2a5`);for(let e=0;e<5;e++)o(.16,.31+e*.061,.42,.012,`#aad0bc`);o(.16,.28,.42,.026,`#173e4c`),o(.26,.256,.18,.022,a),s(e-.28,.58,.247)}else{let t=e*.68;o(t,.07,.015,.63,a),o(t-.22,.134,.438,.016,a);for(let e=-2;e<=2;e++)o(t+.086*e,.096,.012,.095,a);o(t-.125,.27,.252,.015,a),s(.26,.578,.224),s(.54,.59,.161)}})}function et(e,t){let n=new _,a=new ae(-4,4,2.6,0,.1,25);a.position.z=10;let o=new i(704,228),s=ne(0xfff2ce);n.add(s.root);let c=new r(.864,.261);c.setAttribute(`part`,new x(new Float32Array(4),1));let l=[0,0,2,0,0],u=e.map((e,r)=>{let i=t[r],a=new d(c,e);return a.position.set((i-2)*.873,.165+.269*l[i]++,0),n.add(a),a}),f=new d(new r(.79,.545),new C({color:0xba3918}));return f.position.set(0,.303,.01),n.add(f),{paint:function(e,t,r,i){let c=w(t),l=Math.min(1,c/31);u.forEach((e,t)=>{e.scale.setScalar(Math.max(1e-4,Math.min(1,l*u.length-t)))}),f.visible=c>26,s.root.position.set(Math.sin(c*.31)*.27-(1-l)*2.35,.04,.55),s.root.scale.setScalar(1.29-.28*l),s.root.rotation.y=.52*Math.sin(c*.32)-Math.PI*i,s.pose(r,c*.61,.28,.022,Math.min(1,Math.max(0,(c-25)/7)),0,.4,i),e.setClearColor(0,0),e.setRenderTarget(o),e.render(n,a),e.setClearColor(0,1)},texture:o.texture}}var O=new URL(`avenue-C8ccTtB2.webp`,import.meta.url).href,tt=new URL(`avenue-tall-zEZgM2Ji.webp`,import.meta.url).href;function nt(e){let t=new g,n={value:null},r={value:1},i=new Map;return{paper:n,ratio:r,resize:function(a,s){r.value=a/s;let c=a<=s?tt:O;if(!i.has(c)){let n=t.load(c,e);n.colorSpace=o,i.set(c,n)}n.value=i.get(c)}}}function rt(){let t=new i(1,1,{samples:2}),n=new _,a=new f,o={back:{value:0},picture:{value:t.texture},memory:{value:null},amount:{value:0},roll:{value:0},speed:{value:0},pivot:{value:.5},shore:{value:.27},time:{value:0},storm:{value:0},aspect:{value:1}},s=new e({uniforms:o,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
   varying vec2 v;
   uniform sampler2D picture,memory;
   uniform float back;
   uniform float amount,roll,speed,pivot;
   uniform float shore,time,storm,aspect;
   float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*.1031);
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
   }
   float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
   }
   // Streaks follow gravity in screen space even when the buildings turn over.
   float drizzle(vec2 xy, float rate, float spacing, float seed){
    vec2 grid=vec2(xy.x-.155*xy.y,xy.y+time*rate)*vec2(1.,.58)/spacing+seed;
    vec2 tile=floor(grid);
    float k=hash(tile);
    vec2 local=fract(grid)-vec2(.08+.84*hash(tile+17.),.2+.6*hash(tile+6.));
    float len=.044+.103*k;
    float width=max(.00046/spacing,.65*fwidth(grid.x));
    return (1.-smoothstep(0.,width,abs(local.x)))*
      (1.-smoothstep(.0,len,abs(local.y)))*smoothstep(.42,.98,k);
   }
   // One impact per cell, with independent placement, delay and a trailing ring.
   vec2 ripples(vec2 xy,float tempo){
    vec2 grid=xy*vec2(11.,36.);
    vec2 tile=floor(grid);
    float t=time*tempo+hash(tile+11.);
    float age=fract(t);
    vec2 id=tile+floor(t)*29.;
    vec2 offset=fract(grid)-.28-.44*vec2(hash(id),hash(id+61.));
    float dist=length(offset)-age*.265;
    float decay=(1.-age)*smoothstep(.12,.85,hash(id+42.));
    float crest=1.-smoothstep(.009,.048,abs(dist));
    float echo=1.-smoothstep(.004,.037,abs(dist+.084));
    return vec2(crest+.42*echo,sign(offset.y)*(crest-echo))*decay;
   }
   void main(){
    vec2 p=v;
    float ca=cos(roll),sa=sin(roll);
    vec2 asp=vec2(aspect,1.);
    vec2 center=vec2(.5,pivot);
    vec2 uv=mat2(ca,-sa,sa,ca)*((v-center)*asp)/asp+center;
    float outside=max(max(abs(uv.x-.5),abs(uv.y-.5))-.5,0.);
    uv=clamp(uv,vec2(.001),vec2(.999));
    p=uv;
    float d=shore-uv.y;
    float s=max(0.,d/shore);
    float wave=0.,pool=0.,rim=0.;
    vec2 rings=vec2(0.);
    if(d>0.){
     vec2 road=vec2((uv.x-.5)*aspect/(d+.16),1./(d+.17));
     vec2 ground=vec2((uv.x-.5)*aspect,d);
     vec2 broken=ground*vec2(9.,48.);
     float grain=noise(broken)+.51*noise(broken*3.6)+.19*noise(broken*10.7)-.85;
     // Leave a broad shallow depression under the steps and smaller patches by the curb.
     float span=min(aspect*.357,.347);
     float bowl=length(vec2(ground.x/span,(s-.305)/.33));
     float patches=noise(ground*vec2(4.7,25.)+17.)-.68-.64*s;
     float edge=max(.83-bowl*.83,patches*1.4)+grain*.46;
     pool=smoothstep(-.024,.024,edge)*(1.-smoothstep(aspect>1.?.153:.242,aspect>1.?.199:.316,abs(uv.x-.5)));
     rim=1.-smoothstep(.0,.038,abs(edge-.018));
     rings=ripples(ground,.82)+.59*ripples(ground*1.36+3.,1.08);
     float rough=noise(road*vec2(10.,68.))+.45*noise(road*vec2(36.,140.))-.725;
     wave=mix(rough,.21*rough+.075*(noise(broken*2.+time*.7)-.5)+.41*rings.y,pool);
     p.x+=wave*(.006+s*.033)/aspect;
     p.y=shore+d*1.32+wave*(.016+s*.14);
    }
    vec3 col=texture2D(picture,p).rgb;
    col=pow(max(col,vec3(0.)),vec3(.454545));
    col=mix(vec3(dot(col,vec3(.26,.64,.1))),col,1.07);
    if(d>0.){
     vec3 asphalt=pow(texture2D(picture,uv).rgb,vec3(.454545));
     float wet=pool*.72*(1.-smoothstep(.18,.76,s));
     col=mix(asphalt,col*vec3(.84,.94,.85),wet);
     col*=1.-.43*exp(-s*24.)*pool;
     col+=max(0.,wave)*.047+pool*vec3(.017,.036,.03);
    }
    if(d>0. && amount>.001){
     vec2 q=vec2((uv.x-.5)*aspect/min(.69,aspect*.83)+.5+wave*.014, s/(aspect>1.?.61:.494)+wave*.085);
     vec4 shadow=texture2D(memory,clamp(q,0.,1.));
     float mask=smoothstep(.0,.06,q.x)*smoothstep(.0,.06,1.-q.x)*smoothstep(.0,.08,1.-q.y);
     col=mix(col,pow(shadow.rgb,vec3(.4545)),amount*shadow.a*mask*pool);
    }
    float streetFade=1.-smoothstep(.36,.76,s);
    col+=streetFade*vec3(.78,.88,.96)*(pool*rings.x*.56+rim*.17);
    col*=1.-.135*dot(v-.5,v-.5);
    col=mix(col,col*vec3(1.,.68,.53),storm*.56);
    float turn=1.-smoothstep(.0,1.,(ca+.95)*.57);
    float inFlight=min(1.,turn+abs(sa)*1.6);
    col=mix(col,vec3(.028,.18,.15),smoothstep(0.,.12,outside));
    float roof=aspect>1.?smoothstep(.69,.95,v.y):smoothstep(.66,.84,v.y);
    float base=aspect>1.?1.-smoothstep(.09,.305,v.y):1.-smoothstep(.09,.214,v.y);
    float sides=aspect>1.?smoothstep(.178,.258,abs(v.x-.5))*(1.-smoothstep(.55,.8,abs(v.y-.5))):0.;
    col=mix(col,vec3(.027,.168,.138),max(roof,.94*sides*abs(sa))*inFlight*.96);
    col=mix(col,vec3(.063,.062,.07),base*inFlight);
    float margins=aspect>1.?smoothstep(.17,.31,abs(v.x-.5))*(1.-smoothstep(.46,.81,abs(v.y-.72))):smoothstep(.685,.78,v.y);
    float foot=1.-smoothstep(.045,.192,v.y);
    col=mix(col,vec3(.008,.10,.087),max(.74*foot,margins*mix(.48,.33,back)*smoothstep(.12,.37,v.y)));
    vec2 xy=v*asp;
    float rain=.28*drizzle(xy,.62,.042,8.)+.42*drizzle(xy,.87,.074,73.);
    vec3 drop=mix(vec3(.93,.97,1.),vec3(.38,.52,.61),smoothstep(.61,.81,dot(col,vec3(.26,.64,.1))));
    col=mix(col,drop,rain*smoothstep(.105,.33,v.y));
    col+=.024*(hash(gl_FragCoord.xy)-.5)+.012*(hash(floor(gl_FragCoord.xy/2.))-.5);
    gl_FragColor=vec4(col,1.);
   }`});return n.add(new d(new r(2,2),s)),{target:t,scene:n,camera:a,uniforms:o}}var{sin:k,cos:A,PI:j}=Math,M=(e,t,n)=>e+(t-e)*n,N=e=>Math.max(0,Math.min(1,e)),P=(e,t,n)=>{let r=N((n-e)/(t-e));return r*r*(3-2*r)},F=e=>{let t=k(e*212.53+39.942)*4175.4;return t-Math.floor(t)};function it(e,t,n){return e.map((e,r)=>M(e,t[r],n))}var at=[{x:-1.76,h:1.89,z:.64,w:1.32,label:`CÀ PHÊ`,color:`#145c45`},{x:0,h:2.34,z:.91,w:2.2,label:`TIỆM ẢNH`,color:`#914522`},{x:1.76,h:2.065,z:.73,w:1.32,label:`IN MÀU`,color:`#114936`}],ot=[],st=[],ct=[6,7,9,7,6],lt=[1.18,1.5,1.74,1.5,1.18];for(let e=0;e<9;e++)for(let t=0;t<5;t++)e>=ct[t]||e<2&&t===2||(st.push(t),ot.push([(t-2)*.92,.31+.62*e,0,.92,.62,lt[t],0,0,0]));function ut(e){let t=2.39996*e+.76,n=1.38+Math.sqrt((e+.5)/33)*1.68,r=.42+1.15*F(e+68);return[A(t)*n,k(t)*n*.92+3.14,2.1*k(e*1.55),r,r*.74,.28+F(e)*.44,e*.64%3-1.5,e%4-2,k(e)*1.29]}function dt(i,f,p,v){let y=new h({canvas:i,powerPreference:`high-performance`,alpha:!1});y.setPixelRatio(1);let w=new _,T=new ae(-5,5,5,-5,.1,100);T.position.z=30;let D=nt(()=>{W=!0}),O=rt(),tt={value:new a},dt=new d(new r(2,2),new e({depthWrite:!0,depthTest:!0,uniforms:{paper:D.paper,ratio:D.ratio,tint:tt,clock:{value:0},returning:{value:0},road:O.uniforms.shore},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v;
  uniform vec2 tint;
  uniform float clock,returning,ratio,road;
  uniform sampler2D paper;
  float rand(vec2 c){return fract(sin(dot(c,vec2(34.35,94.7)))*983.11);}
  void main(){
    vec2 coord=v;
    // Occlude anything below street level before the reflection pass.
    gl_FragDepth=v.y<road?.249:1.;
    float framing=ratio>1.?1.777:.563;
    coord.x=.5+(v.x-.5)*clamp(sqrt(ratio/framing),.88,1.);
    vec3 ink=texture2D(paper,coord).rgb;
    float lum=dot(ink,vec3(.26,.66,.08));
    float high=smoothstep(.34,1.,v.y);
    vec3 blue=mix(vec3(.88,.967,1.06),vec3(.415,.673,.965),high);
    vec3 rose=mix(vec3(1.19,.76,.53),vec3(1.16,.53,.59),high);
    vec3 color=mix(ink,lum*(tint.x*blue+tint.y*rose),.34*(tint.x+tint.y));
    // Preserve the amber spill under the awnings and on the wet road at dusk.
    float ochre=smoothstep(.105,.32,ink.r-ink.g);
    float light=smoothstep(.1,.64,lum);
    vec3 dusk=mix(vec3(.002,.014,.017),vec3(.014,.103,.126),sqrt(lum));
    dusk=mix(dusk,mix(vec3(.81,.43,.14),vec3(.028,.119,.205),smoothstep(.24,.76,v.y)),light);
    dusk=mix(dusk,ink*vec3(1.,.78,.51),ochre*(1.-smoothstep(.4,.71,v.y))*.86);
    color=mix(color,dusk,returning);
    vec2 cell=v*vec2(59.,43.);
    float k=rand(floor(cell));
    vec2 star=fract(cell)-vec2(.21+.58*fract(k*9.3),.2+.6*fract(k*5.1));
    float glint=(1.-smoothstep(.005,.09,length(star)))*step(.896,k);
    color+=vec3(1.,.94,.71)*glint*(.28+.17*sin(clock*1.23+k*36.))*max(tint.x,returning)*high*light;
    gl_FragColor=vec4(color,1.);
  }`}));dt.renderOrder=-1e3,dt.frustumCulled=!1,w.add(dt);let I=new m,L=new m;w.add(I),I.add(L);let en=te();w.add(en.group);let tn=new d(new re(1,144),new e({uniforms:{tint:tt,returning:dt.material.uniforms.returning},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform vec2 tint;uniform float returning;
   void main(){
    float h=.55-.48*p.y;
    vec3 red=mix(vec3(1.,.91,.56),vec3(1.,.69,.194),h);
    vec3 moon=mix(vec3(1.,.947,.75),vec3(.96,.604,.203),h);
    vec3 dusk=mix(vec3(1.,.52,.17),vec3(.97,.28,.045),h);
    vec3 base=red*(1.-tint.x-tint.y)+moon*tint.x+dusk*tint.y;
    base=mix(base,vec3(1.,.9,.61),returning*.9);
    float r=length(p),a=atan(p.y,p.x);
    float band=abs(r-.873);
    float saw=abs(fract(a*12.7324)-.5);
    float ornament=(1.-smoothstep(.006,.013,abs(band-.05)))+
       (1.-smoothstep(.004,.013,abs(r-.831-.164*saw)))+
       (1.-smoothstep(.002,.008,abs(r-.955)));
    float ray=1.-smoothstep(.0,.012,r-.28-.91*abs(fract(a*2.22817)-.5));
    gl_FragColor=vec4(mix(base,vec3(.85,.42,.085),.105*ornament+.055*ray),1.);
   }`})),nn=new d(new re(1,128),new C({color:473904}));I.add(tn,nn);let rn=new c({color:2368034}),an=new C({color:0xf33217}),on=new C({color:0xffeabb}),sn=new u(1,1,1),cn=ce(!1),ln=ce(!0),un=ce(!1,!0),dn=new g,er=se.map((e,t)=>{var n,r,i;let a=new m;L.add(a);let s=dn.load(e.thumbnail,()=>{W=!0});s.colorSpace=o,s.anisotropy=4;let c=E(s,t),l=t>=11&&![14,15,19,21,25,28,32].includes(t),u=new d(l?ln:cn,c.material);a.add(u);let f=[3,7,10,12,16,19,22,27,30].includes(t)?ue(t):null;return f&&(f.position.set(t%2?.257:-.257,-.223,l?.665:.505),a.add(f)),u.userData.id=t,{group:a,body:u,start:(n=t%11,r=at[n<3?0:n<8?1:2],i=r.h/3,[(n-5)*.44,(Math.floor(t/11)+.5)*i-1.13,0,.441,i+.001,r.z*2,0,0,0]),fall:ut(t),window:c,planter:f}});w.add(new l(0xfff7ef,0xbba69c,1.55));let tr=new ee(0xffedd3,2.38);tr.position.set(-6,9,5),w.add(tr);let nr=new ee(0xffc899,2.05);nr.position.set(2,5,-6),w.add(nr);let R=new m;L.add(R);function z(e,t,n,r,i,a,o,s){let c=new d(sn,t);return c.scale.set(a,o,s),c.position.set(n,r,i),e.add(c),c}z(R,rn,0,.67,0,.79,1.34,.16),z(R,on,0,.655,.09,.65,1.25,.014);let rr=new m;rr.position.set(-.332,0,.109),R.add(rr),z(rr,an,.334,.648,0,.668,1.296,.042),z(rr,rn,.579,.61,.03,.036,.046,.05);let ir=new r(1,1,195,1),ar=new d(ir,new C({color:0xff2911,side:2}));ar.frustumCulled=!1,I.add(ar);let or=new S,sr=new x(new Float32Array(504),3);or.setAttribute(`position`,sr);let cr=new d(or,new C({color:2170394,side:2}));cr.frustumCulled=!1,I.add(cr);let lr=new oe(sn,rn,182),B=new t;lr.frustumCulled=!1,L.add(lr);let ur=new n,V=new a,dr=0,ei=1,H=!1,U=0,W=!0,G=1,ti=1,ni=0,ri=0,ii=0,ai=0,oi=!1,K=0,q=-1,J=0,si=0;function ci(){J=i.clientWidth,si=i.clientHeight,G=J/si,ti=G<=1?Math.min(.652,G*1.17):Math.min(.94,G*.524);let e=G<=1?.823:.805;I.scale.setScalar(ti),I.position.y=5-e*10,O.uniforms.shore.value=1-e,O.uniforms.aspect.value=G;let t=Math.min(devicePixelRatio,1.8,Math.sqrt(246e4/(J*si))),n=Math.round(J*t),r=Math.round(si*t);y.setSize(n,r,!1),O.target.setSize(n,r),T.left=-G*5,T.right=G*5,T.updateProjectionMatrix(),D.resize(n,r),W=!0}ci(),addEventListener(`resize`,ci);let li=et(er.map(e=>e.window.material),st);O.uniforms.memory.value=li.texture;let Y=ne(470052),X=ne(0xfff1d3);L.add(Y.root),I.add(X.root);let ui=b(.334,.159,.58);ui.rotation.x=-j/2,L.add(ui);let di=er.slice(0,7).map((e,t)=>E(e.window.material.uniforms.photo.value,t,!0)),ea=Array.from({length:2},()=>Array.from({length:7},(e,t)=>{let n=new d(un,di[t].material);return L.add(n),n})),Z=new m;L.add(Z);let ta=new c({color:1204300,roughness:.9}),na=new c({color:0xce872d,roughness:.92}),ra=new C({color:733225}),ia=new c({color:0xffb06b,metalness:.26,roughness:.31}),aa=new m;L.add(aa);for(let[e,t]of at.entries()){let n=le(t.w,t.label,t.color),r=-1.13+t.h/3;n.position.set(t.x,r-.174,t.z+.236),Z.add(n),z(Z,ra,t.x,r-.17,t.z+.032,t.w,.326,.38);let i=z(Z,e===1?na:ta,t.x,r-.338,t.z+.27,t.w+.045,.048,.238);i.rotation.x=.23,z(Z,ra,t.x,-1.337,0,t.w,.431,t.z*2+.018);for(let e=0;e<3;e++){let n=.11*e+.08;z(Z,ta,t.x,-1.2-.081*e,t.z+n,t.w,.078,.162),z(Z,na,t.x,-1.166-.081*e,t.z+n,t.w,.013,.17)}z(Z,na,t.x,-1.129,0,t.w+.01,.061,t.z*2+.085),z(Z,ta,t.x,t.h-1.114,0,t.w+.069,.076,t.z*2+.108),z(Z,ia,t.x,t.h-1.064,0,t.w+.085,.03,t.z*2+.128),z(Z,ta,t.x,t.h-1.003,-t.z+.04,t.w,.16,.092);for(let e of[-1,1])z(Z,ta,t.x+e*(t.w/2-.05),t.h-1.002,-.024,.086,.152,t.z*1.95),z(Z,na,t.x+e*(t.w/2-.05),t.h-.925,-.024,.095,.027,t.z*1.96);for(let e=1;e<3;e++)z(Z,ta,t.x,-1.13+t.h*e/3,t.z+.041,t.w+.014,.044,.142);if(e!==1){let n=de(t.w,e);n.position.set(t.x,t.h-.83,t.z*.64),Z.add(n)}}for(let e=0;e<5;e++){let t=(e-2)*.92,n=ct[e]*.62;if(z(aa,ta,t,n+.01,0,.963,.082,lt[e]+.116),e===0||e===4){let r=de(.94,e);r.position.set(t,n+.295,.475),aa.add(r)}}let oa=new r(1,1,320,1),sa=new d(oa,new C({color:0xb7431a,side:2}));sa.frustumCulled=!1,I.add(sa);let ca=new oe(new ie(1,1),ia,33);ca.frustumCulled=!1,I.add(ca);function la(e,t,n){if(sa.visible=ca.visible=t>.002,!sa.visible)return;let r=oa.getAttribute(`position`),i=(r,i)=>{let a=3.12*k(r),o=1.73*A(r)-2.21*Math.exp(-a*a*1.75),c=1.79+.93*k(2*r)+.125*a+.17*k(3*r+e*.81);return new s(a*t,n+t*(c+i),o*t)};for(let t=0;t<=320;t++){let n=2*j*t/320,a=.018+.018*(1+k(3*n-e*.97)),o=i(n,-a),s=i(n,a);r.setXYZ(t,...o.toArray()),r.setXYZ(t+321,...s.toArray())}r.needsUpdate=!0;for(let n=0;n<33;n++){let r=2*j*n/33+e*.23;B.position.copy(i(r,.025)),B.scale.setScalar(t*(.022+.038*(.5+.5*k(r*3+e)))),B.updateMatrix(),ca.setMatrixAt(n,B.matrix)}ca.instanceMatrix.needsUpdate=!0}let ua=0,da=0,eo=0,to=0,Q=0,no=0,ro=0,io=0,ao=0;function oo(){let e=dr;en.move(U,G,1-O.uniforms.shore.value);let t=P(.817,.973,e),n=(ua%3+3)%3,r=e=>M(Number(n===e),Number((n+1)%3===e),t);tt.value.set(r(1),r(2)),dt.material.uniforms.clock.value=U,dt.material.uniforms.returning.value=Q,O.uniforms.back.value=Q;let i=e>.87?e-1:e,a=P(.782,.877,e),o=P(-.105,-.023,i),c=P(.005,.079,i),l=o*(1-c),u=l*(1-K),d=P(.966,1,l)*(1-K),f=M(1.368,-1.135,c),p=P(.646,.719,e),m=Math.max(p*(1-a),K),h=M(ei,Math.round(ei),da),g=h%1,_=g*g*(3-2*g),v=Math.floor(h)+_,b=P(.306,.36,e)*(1-P(.44,.496,e)),x=P(.47,.583,e)*(1-p),ee=(ai*.32+k(U*1.76)*.16)*x,te=.47,S=1.96,ne=2.67+.96*x,re=Math.min(ne,v*te),ie=ri*(1-K)+.07*ai*(1-a*(1-l)),ae=(1-a)*(.034*eo*k(U*8.1)+ee*.19);L.rotation.set(M(M(.195,.117,a),.163,u),ie-.374*u-.293*a*(1-u),ae*(1-u),`XYZ`),Z.visible=d>.001,Z.position.y=f,Z.children.forEach(e=>e.scale.y=Math.max(.001,d)*(e.userData.fullHeight??=e.scale.y));let C=P(.86,.885,e)*(1-P(.894,.913,e))*(1-K);aa.visible=C>.001,aa.children.forEach(e=>e.scale.y=Math.max(.001,C)*(e.userData.fullHeight??=e.scale.y)),la(io,u,f);let oe=P(.08,.5,e),se=M(M(1.47+oe*.17,1.51,a),1.23,l);tn.scale.setScalar(se+.14*m),tn.position.set(M(M(.12,-.23,oe),.06,l),M(M(3.8,4.57,a),4.1,l),-9),nn.position.copy(tn.position),nn.position.z+=.04,nn.scale.setScalar(tn.scale.x*(.04+.91*m)),nn.visible=m>.003;function ce(e){let t=(e-v)*.447-.23,n=A(t)*S,r=re+(e-v)*te,i=(eo*.13*k(U*11+e*5)+ee*.29)*Math.max(0,Math.min(1,v-e)),a=e>=18&&e<=23?b*.37*k((e-17)*j/7):0;return[k(t)*S+i+a,r-.235+.413,n,1.07,.47,1.18,0,t,0]}for(let t=0;t<33;t++){let{start:n,fall:r,group:o,window:s,planter:c}=er[t],l=t+1,u=P(-.977,-.48-Q*.138,h-l),d=1-u,m=ce(l);m[1]-=d*(.82+Math.max(0,.88*(1-oe))),m[6]+=d*.54,m[8]+=d*.22,l===1&&(m[1]+=k(u*j)*.15);let g=[...r];g[1]+=.14*k(U*.84+t*6.2),g[6]+=.22*k(U+t)+p*.3*(1-a),g[7]+=.19*A(U*.63+t);let _=P(.641+(32-t)*95e-5,.73+(32-t)*44e-5,e),y=P(.774+Math.floor(t/5)*.007,.836+Math.floor(t/5)*.007,e),b=it(it(m,g,_),ot[t],y),x=P(-.105+F(t)*.021,-.03+F(t)*.01,i)*(1-P(.012+F(t)*.021,.064+F(t)*.014,i)),ee=[...n];if(ee[1]+=f,i>=0&&i<.08){let e=1-x;b[0]=ee[0]+k(t+e*j)*1.47,b[1]=-2-F(t),b[2]=1.34*A(t+e*j),b[7]=k(t)*1.46,b[8]=A(t)*.6}b=it(b,ee,x),b[2]+=k(j*x)*.73*F(t+32),b=it(b,g,K);let S=M(M(u*P(-1.18,-.36,re+(l-v)*te),1,x),1,Math.max(K,_));q===t&&!H&&(S*=1.025),o.visible=S>.005,s.shop.value=x*(1-K),s.update(b[3],b[4],st[t],y*(1-K),Q,+(q===t)),o.visible&&(o.position.set(b[0],b[1],b[2]),o.scale.set(b[3]*S,b[4]*S,b[5]*S),o.rotation.set(b[6],b[7],b[8]),c&&(c.visible=q!==t,c.scale.set(.96+x*.32,1.32-x*.51,1),c.material.color.setScalar(1-.46*Q)))}b>.001&&di.forEach(e=>e.update(1,1,0,0,Q,0)),ea.forEach((e,t)=>e.forEach((e,n)=>{let r=t?1:-1,i=b*(1-K);e.visible=i>.01;let a=n*.49;e.position.set(r*(1.76+.84*A(a)),1.18+.545*n,r*(1.7*k(a)-.32)),e.scale.set(.97*i,.32*i,.87*i),e.rotation.set(.08*k(U+n),r*a,r*.1);let o=P(.38,.98,Math.abs(k(ie))),c=(k(ie)>0?1:-1)===r;if(c){let t=ce(v+n+1);e.position.lerp(new s(t[0],t[1]+.112,t[2]),o),e.rotation.y=M(e.rotation.y,t[7],o),e.rotation.x*=1-o,e.rotation.z*=1-o}e.material=c&&o>.91?on:di[(n+t)%7].material}));let E=ce(Math.floor(h)),D=ce(Math.floor(h)+1),le=new s(M(E[0],D[0],_),M(E[1],D[1],_)+.235,M(E[2],D[2],_)),ue=M(-.23,Math.atan2(E[2]-D[2],D[0]-E[0]),k(j*_)**2),de=Math.hypot(D[0]-E[0],D[2]-E[2]),et=P(.566,.6,e)*(1-P(.65,.705,e)),nt=P(.61,.65,e),rt=(et+a*(1-l))*(1-K);R.visible=rt>.003,R.scale.setScalar(rt*(1+.12*et-.06*a)),R.position.set(M(.35,.65,et)*(1-a),(re+.413)*et,.84*a+1.81*et+.08),R.rotation.y=et*-.32,rr.rotation.y=-.13-1.32*a-1.34*nt*(1-a)+.054*k(U*.79);let N=P(.648,.69,e),at=(1-N+a)*(1-K),ct=da*(1-l)*(1-a)*P(.94,1.2,h)*(1-P(.583,.615,e)),lt=M(1.04-.176*oe-.105*a,1.04,l);Y.root.visible=at>.002,Y.root.position.copy(le),Y.root.position.x+=nt*(1-a)*1.03,Y.root.position.y-=N*(1-a)*1.94,Y.root.position.lerp(new s(.076,.17,1.21),a);let ut=P(-.067,.054,i);Y.root.position.lerp(new s(-1.06+ut*1.57,f+1.289,.05),l),Y.root.rotation.y=M(ue*(1-a)+a*.41,.21,l)-j*Q,Y.root.rotation.z=-N*(1-a)*1.4,Y.root.scale.setScalar(at*lt),ui.visible=at>.99&&a<.05&&h>0||u>.955,ui.position.copy(Y.root.position),ui.position.y+=.008;let rn=l>.001,an=nt>0&&nt<1,sn=rn?ut*4:an?nt*3:h,cn=rn?.392:an?.343/lt:h>=33?0:de/lt,ln=rn||an?.02:h>4&&Math.floor(h)%5==0?.235:.082;Y.pose(U,sn,cn,rn||an?0:te/lt,ct,N*(1-a),ro+ai,Q,ln);let un=Math.max(N*(1-a),K);if(X.root.visible=ar.visible=un>.003,X.root.visible){X.root.scale.setScalar(1.09*un),X.root.rotation.y=-j*Q,X.root.rotation.z=-.4-.38*A(U*.9)+ai*.6,X.root.position.set(-.2+ai*.36,2.86+.24*k(U*1.32)-.43*k(P(.65,.784,e)*j*2),3.52),X.pose(U,0,0,0,0,1,ro);let t=ir.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=e%196/195,r=n*12.06+U*.32,i=un*(.62+2.59*n),a=(e<196?.035:-.035)*(1-n)*un;t.setXYZ(e,A(r)*i,3.34+k(r)*i*.83+a+.19*k(U*1.8+n*18),3.08*A(r*.7))}t.needsUpdate=!0}for(let e=0;e<28;e++){let t=e/28,n=.035+F(e)*.092,r=(t-.5)*5.1+.29*k(U*.41+e*.4),i=5.87+.56*k(t*5.6)+F(e*5)*.72+.14*A(U*.55+e),a=.52*k(e+U*(3+F(e)*2)+ro)+.34;for(let t=0;t<2;t++){let o=t===0?-1:1,s=e*6+t*3,c=e%2?n*.72:0;sr.setXYZ(s,r,i,-1),sr.setXYZ(s+1,r+o*c,i+c*(a+o*.29),-1),sr.setXYZ(s+2,r+o*c*.37,i+c*(.32+o*.12+a*.57),-1)}}sr.needsUpdate=!0;for(let e=0;e<lr.count;e++){let t=e*2.39+.065*U+ro*.12,n=.9+1.75*F(e+98)+m*.75,r=F(e*2)*5.6,i=(.006+.041*F(e)**3)*((1-l)*(1-a)*(1-.68*(1-oe))+m*.36);B.position.set(A(t)*n,r+k(U*.8+e)*.11,k(t)*n),B.rotation.set(e,U*.35+e,t),B.scale.setScalar(i),B.updateMatrix(),lr.setMatrixAt(e,B.matrix)}lr.visible=a<.999||K>.001,lr.instanceMatrix.needsUpdate=!0;let dn=P(.682,.74,e)+P(.758,.824,e);O.uniforms.roll.value=H?0:j*dn,O.uniforms.pivot.value=1-(.5-I.position.y/10)+3.45*ti/10,O.uniforms.speed.value=eo,O.uniforms.amount.value=(1-l)*(1-p)*(1-K)*.93,O.uniforms.amount.value>.001&&li.paint(y,e,U,Q),O.uniforms.time.value=U,O.uniforms.storm.value=m,y.setRenderTarget(O.target),y.render(w,T),y.setRenderTarget(null),y.render(O.scene,O.camera)}let so=document.getElementById(`tip`),$=document.getElementById(`burst`),co=er.map(e=>e.body);function lo(e){V.set(e.clientX/J*2-1,1-e.clientY/si*2);let t=O.uniforms.pivot.value*2-1;return V.x*=G,V.rotateAround(new a(0,t),-O.uniforms.roll.value),V.x/=G,V.y<O.uniforms.shore.value*2-1||Math.abs(V.x)>1||V.y>1?-1:(ur.setFromCamera(V,T),ur.intersectObjects(co,!1).find(e=>e.object.parent?.visible)?.object.userData.id??-1)}let uo=!1,es=0,ts=0,ns=0,rs=0;i.onpointerdown=e=>{es=e.clientX,ts=e.clientY,ns=ni,uo=!0,rs=0,i.setPointerCapture(e.pointerId),so.hidden=!0},i.onpointermove=e=>{if(uo){(rs=Math.max(rs,Math.hypot(e.clientX-es,e.clientY-ts)))>4&&(ni=ns+(e.clientX-es)*6/J,W=!0,q=-1,i.style.cursor=`grabbing`);return}if(e.pointerType===`touch`)return;ro=N(ro+Math.abs(e.movementX)*.009),ii=e.clientX/J*2-1;let t=lo(e);t!==q&&(W=!0,q=t),i.style.cursor=t<0?`grab`:`pointer`,so.hidden=t<0,t>=0&&(v(t),so.textContent=f[t],so.style.left=Math.max(0,Math.min(J-so.offsetWidth-8,e.clientX+18))+`px`,so.style.top=e.clientY+15+`px`)},i.onpointerup=e=>{if(uo&&rs<6&&Math.hypot(e.clientX-es,e.clientY-ts)<6){let t=lo(e);t>=0&&(v(t),p(t,e.clientX,e.clientY))}uo=!1,i.style.cursor=`grab`},i.onpointercancel=()=>{uo=!1},i.onpointerleave=()=>{q=-1,so.hidden=!0,ii=0,W=!0},i.onkeydown=e=>{(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(ni+=e.key===`ArrowRight`?.48:-.48,e.preventDefault(),W=!0),e.key===`Enter`&&document.getElementById(`current`).click()};function is(e){oi!==e&&(oi=e,W=!0,e&&window.dispatchEvent(new Event(`unravel`)),$.setAttribute(`aria-pressed`,String(oi)),$.querySelector(`span`).textContent=oi?`Thả để dựng lại`:`Giữ để buông`)}$.onpointerdown=e=>{$.setPointerCapture(e.pointerId),is(!0)},$.onlostpointercapture=$.onpointercancel=$.onpointerup=()=>is(!1),$.onkeydown=e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),is(!0))},$.onkeyup=$.onblur=()=>is(!1),$.oncontextmenu=e=>e.preventDefault(),addEventListener(`blur`,()=>is(!1));let as=0;function os(e){requestAnimationFrame(os);let t=Math.min(.075,(e-as)/1e3);if(document.querySelector(`dialog[open]`)||!W&&(H||t<.03))return;as=e,U=H?0:U+t;let n=H?1:1-Math.exp(-t*9);ri=M(ri,ni,n),ai=M(ai,ii,n*.65),K=M(K,+!!oi,H?1:1-Math.exp(-t*5)),Math.abs(K-Number(oi))<5e-4&&(K=Number(oi));let r=H?0:P(1.6,2.63,U-ao);da=M(da,r,1-Math.exp(-t*13)),no=H?to:N(no+Math.sign(to-no)*t/.235),Q=P(0,1,no),io+=t*(1-2*Q),H&&(io=0),eo*=Math.exp(-t*3.6),ro*=Math.exp(-t*2.7),W=!1,oo()}return requestAnimationFrame(os),(e,t,n,r,i,a)=>{to=+(a<0),Math.abs(r)>1e-8&&(n||(eo=Math.min(1,eo+Math.max(0,Math.abs(r)-8e-4)*4.5)),ao=U,q=-1,so.hidden=!0,ni*=Math.exp(-Math.abs(r)*(e>.31&&e<.465?3:22))),ua=i,dr=e,ei=t,H=n,W=!0}}export{dt as mount};