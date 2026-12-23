import{A as e,C as t,E as n,I as r,L as i,M as a,N as o,O as s,P as c,R as l,S as u,T as d,_ as f,a as p,b as m,c as h,d as g,h as _,i as v,j as y,k as b,l as x,m as S,n as C,o as ee,p as te,r as ne,s as re,t as ie,u as ae,v as oe,w as se,x as ce,y as le,z as w}from"./person-Cyc2OZuW.js";import{n as ue,t as de}from"./index-Dn_D80hp.js";var T=[[`#d78e32`,`#905b27`,`#ffe4a1`,`#254a42`],[`#28735b`,`#103e34`,`#b1c278`,`#0c3c38`],[`#ba6b2c`,`#773c1f`,`#efb551`,`#344935`],[`#e3b762`,`#9a5f27`,`#ffdc88`,`#164334`]].map(e=>e.map(e=>new g(e)));function E(e,t=!1){let n=new p(1,1,1),r=[],i=[],a=[],o=[],s=[];function c(e,t,c,l,u,d,f){let p=r.length/3,{position:m,normal:h,uv:g}=n.attributes;for(let n=0;n<m.count;n++)r.push(t+m.getX(n)*u,c+m.getY(n)*d,l+m.getZ(n)*f),i.push(g.getX(n),g.getY(n)),a.push(h.getX(n),h.getY(n),h.getZ(n)),o.push(e);for(let e of n.index.array)s.push(p+e)}c(0,0,0,0,1,.994,.804),c(1,0,.423,0,1,.115,.988),c(2,0,.467,0,1.022,.066,1.056),c(1,0,-.437,0,1,.126,.983),c(2,0,-.389,0,1.008,.036,1.022);for(let n of[-1,1])if(c(1,n*.463,0,0,.074,.808,.985),c(3,0,.352,n*.426,.864,.048,.049),!t&&(c(4,0,.381,n*.526,1.011,.045,.12),e)){c(1,0,-.423,n*.565,.984,.085,.248),c(2,0,-.381,n*.582,.992,.029,.231),c(3,0,-.123,n*.674,.956,.031,.017);for(let e=0;e<=7;e++)c(3,(e-3.5)*.134,-.246,n*.675,.014,.265,.014);for(let e of[-1,1])c(3,e*.469,-.124,n*.574,.015,.028,.202)}let l=new re;for(let[e,t,n]of[[`position`,r,3],[`normal`,a,3],[`uv`,i,2],[`part`,o,1]])l.setAttribute(e,new _(t,n));return l.setIndex(s),n.dispose(),l}function et(e,t,n=!1){let i={photo:{value:e},crop:{value:new r(1,1)},reveal:{value:0},seed:{value:t},night:{value:0},shop:{value:0},wall:{value:new g},shade:{value:new g},cap:{value:new g}},a=new o({defines:{VENT_ONLY:+!!n},uniforms:i,vertexShader:`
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
   }`}),s=new g;return{material:a,update:function(n,r,a,o,c,l){let u=T[[1,0,2,3,1,2,0][t%7]],d=T[t%11<3?1:t%11<8?0:2],f=T[[2,3,1,3,0][a]],p=e=>s.copy(u[e]).lerp(f[e],o).lerp(d[e],i.shop.value);if(i.night.value=c,i.reveal.value=l,i.wall.value.copy(p(0)).lerp(p(3),c),i.shade.value.copy(p(1)).lerp(p(3),c).multiplyScalar(1-.52*c),i.cap.value.copy(p(2)).lerp(p(3),c*.68),e.image){let t=e.image,a=n/r/(t.width/t.height);i.crop.value.set(Math.min(1,a),Math.min(1,1/a))}},shop:i.shop}}function tt(e,n,r){let i=document.createElement(`canvas`);i.width=Math.round(e*240),i.height=Math.round(n*240);let a=i.getContext(`2d`);a.scale(i.width/e,i.height/n),r(a);let o=new x(i);return o.colorSpace=y,o.anisotropy=4,new u(new s(e,n),new t({map:o,transparent:!0,depthWrite:!1,side:2}))}function nt(e,t,n){return tt(e,.322,r=>{r.fillStyle=`#152933`,r.fillRect(0,0,e,.322),r.fillStyle=n,r.fillRect(.012,.012,e-.024,.219),r.fillStyle=`#ffe8ad`,r.fillRect(.03,.022,e-.06,.008),r.fillRect(.03,.209,e-.06,.008),r.save(),r.scale(.001,.001),r.font=`900 157px Arial, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(t,e*500,132,e*1e3-120),r.restore();let i=Math.round(e*10);for(let t=0;t<i;t++)r.fillStyle=t%2?`#fff0be`:n,r.fillRect(e*t/i,.239,e/i+.001,.058)})}function rt(e){return tt(.36,.245,t=>{t.fillStyle=`#773325`,t.fillRect(.068,.154,.232,.079),t.fillStyle=`#e9753c`,t.fillRect(.049,.147,.277,.036);let n=[`#123f39`,`#356045`,`#468347`,`#a3ae40`,`#f77051`,`#db3938`];for(let r=0;r<32;r++){let i=r*2.39+e,a=.122*Math.sqrt(r/32);t.fillStyle=n[(r+e)%(e%3?4:6)],t.beginPath(),t.ellipse(.18+a*Math.cos(i),.103+.59*a*Math.sin(i),.044,.019,i,0,Math.PI*2),t.fill()}})}function it(e,t){return tt(e,.76,n=>{let r=t+11,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=`#15363b`,o=(e,t,r,i,a)=>{n.fillStyle=a,n.fillRect(e,t,r,i)};function s(e,t,r){o(e-.089,t,.178,.099,`#ab3a22`),o(e-.103,t,.208,.024,`#ffbd6a`);for(let a=0;a<84;a++){let a=i()*6.28,o=r*Math.sqrt(i());n.fillStyle=[`#194840`,`#245b43`,`#49723b`,`#588535`,`#ef523c`,`#c42a28`,`#f67855`][Math.floor(i()*7)],n.beginPath(),n.ellipse(e+Math.cos(a)*o,t-.09+Math.sin(a)*o*.74,.014+i()*.037,.01+i()*.021,a,0,6.29),n.fill()}}if(o(0,.686,e,.074,a),o(0,.671,e,.036,`#ffd58d`),t===0){for(let e=0;e<2;e++)o(.2+e*.31,.52,.025,.168,a);o(.16,.29,.421,.291,`#347073`),o(.19,.301,.12,.277,`#7cb2a5`);for(let e=0;e<5;e++)o(.16,.31+e*.061,.42,.012,`#aad0bc`);o(.16,.28,.42,.026,`#173e4c`),o(.26,.256,.18,.022,a),s(e-.28,.58,.247)}else{let t=e*.68;o(t,.07,.015,.63,a),o(t-.22,.134,.438,.016,a);for(let e=-2;e<=2;e++)o(t+.086*e,.096,.012,.095,a);o(t-.125,.27,.252,.015,a),s(.26,.578,.224),s(.54,.59,.161)}})}function at(e,r){let i=new a,o=new n(-4,4,2.6,0,.1,25);o.position.z=10;let c=new w(704,228),l=ie(0xfff2ce);i.add(l.root);let d=new s(.864,.261);d.setAttribute(`part`,new ee(new Float32Array(4),1));let f=[0,0,2,0,0],p=e.map((e,t)=>{let n=r[t],a=new u(d,e);return a.position.set((n-2)*.873,.165+.269*f[n]++,0),i.add(a),a}),m=new u(new s(.79,.545),new t({color:0xba3918}));return m.position.set(0,.303,.01),i.add(m),{paint:function(e,t,n,r){let a=de(t),s=Math.min(1,a/31);p.forEach((e,t)=>{e.scale.setScalar(Math.max(1e-4,Math.min(1,s*p.length-t)))}),m.visible=a>26,l.root.position.set(Math.sin(a*.31)*.27-(1-s)*2.35,.04,.55),l.root.scale.setScalar(1.29-.28*s),l.root.rotation.y=.52*Math.sin(a*.32)-Math.PI*r,l.pose(n,a*.61,.28,.022,Math.min(1,Math.max(0,(a-25)/7)),0,.4,r),e.setClearColor(0,0),e.setRenderTarget(c),e.render(i,o),e.setClearColor(0,1)},texture:c.texture}}var D=new URL(`park-99dGE6yC.webp`,import.meta.url).href,O=new URL(`park-tall-D3suU30O.webp`,import.meta.url).href;function ot(e){let t=new c,n={value:null},r={value:1},i=new Map;return{paper:n,ratio:r,resize:function(a,o){r.value=a/o;let s=a<=o?O:D;if(!i.has(s)){let n=t.load(s,e);n.colorSpace=y,i.set(s,n)}n.value=i.get(s)}}}function st(){let e=new w(1,1,{samples:2}),t=new a,n=new h,r={back:{value:0},picture:{value:e.texture},memory:{value:null},amount:{value:0},roll:{value:0},speed:{value:0},pivot:{value:.5},shore:{value:.27},time:{value:0},storm:{value:0},aspect:{value:1}},i=new o({uniforms:r,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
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
     vec4 street=texture2D(picture,uv);
     vec3 asphalt=pow(street.rgb,vec3(.454545));
     // Riders occupy the near lane above the water, including at the crossing.
     float wet=pool*.72*(1.-smoothstep(.18,.76,s))*street.a;
     pool*=street.a;
     col=mix(asphalt,col*vec3(.84,.94,.85),wet);
     col*=1.-.43*exp(-s*24.)*pool;
     col+=max(0.,wave)*.047*street.a+pool*vec3(.017,.036,.03);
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
   }`});return t.add(new u(new s(2,2),i)),{target:e,scene:t,camera:n,uniforms:r}}var k=new p,ct=new le(1,0),lt=i,{sin:A,cos:j,PI:ut}=Math;function dt(){let e=[],t=[],n=[],r=[];function i(i,a,o,s,c,l,u,d,f=0,p=0,m=0){let h=i.attributes.position,_=i.attributes.normal,v=e.length/3,y=new g(a),x=new b().setFromEuler(new S(f,p,0,`YXZ`)),C=new lt(l,u,d),ee=new lt(o,s,c),te=new lt;for(let r=0;r<h.count;r++)te.fromBufferAttribute(h,r).multiply(C).applyQuaternion(x).add(ee).toArray(e,e.length),te.fromBufferAttribute(_,r).divide(C).normalize().applyQuaternion(x).toArray(t,t.length),n.push(y.r,y.g,y.b,m);if(i.index)for(let e of i.index.array)r.push(v+e);else for(let e=0;e<h.count;e++)r.push(v+e)}return{box:function(e,t,n,r,a,o,s,c=0,l=0,u=0){i(k,e,t,n,r,a,o,s,c,l,u)},solid:i,finish:function(){let i=new re;return i.setAttribute(`position`,new _(e,3)),i.setAttribute(`normal`,new _(t,3)),i.setAttribute(`ink`,new _(n,4)),i.setIndex(r),i}}}var en=[0xf3af46,0xf2ca80,4032614,0xd37b32,7840110,0xebac52],M=1397832,N=536108,P=2253643,F=0xffd27a,I=0xaa6732;function tn(e,t,n,r){let{box:i,solid:a,finish:o}=dt(),s=en[n],c=r<4,l=n===0,u=3.24,d=u*t,f=47*(r+3)+n*83,p=()=>(f=Math.imul(1664525,f)+0x3c6ef35f>>>0)/4294967296,m=e-.36;i(s,e/2,d/2,-2.88,e,d,5.25),i(N,e/2,.157,.122,e,.314,.91),i(M,e/2,.065,.483,e,.128,.739);for(let t of[.118,e-.118])i(s,t,d/2,.014,.236,d,.635),i(F,t+.062,d/2,.337,.052,d,.052);for(let e=0;e<2;e++){let n=-1.2-e*2.14;for(let e=1;e<t;e++){let t=e*u+1.42;i(N,-.018,t,n,.05,1.69,1.23),i(s,-.08,t+.93,n,.42,.098,1.53),i(P,-.045,t,n,.04,1.53,1.05),i(M,-.09,t,n,.094,1.64,.076)}}function h(e,t,n,r,o){i(N,e,t,n,r,.24,.268),i(I,e,t+.065,n+.05,r+.044,.13,.252);let s=[672310,2057797,4685379,7571507];for(let i=0;i<(c?42:8);i++){let c=(p()-.5)*r,l=(i%4==0&&o?1.17:.19)*p(),u=e+c,d=t+.2+p()*.31-l,f=n+.163+.17*p(),m=.11+.115*p();if(a(ct,s[i%4],u,d,f,m,m*1.4,m,.47,c),o&&i%2==0){let e=.076+.109*p();a(ct,i%3==0?0xff6f26:0xe73318,u+.046,d+.055,f+.19,e*1.24,e,e,.34,c)}}}function g(t,n){let r=e-.5,a=n?1.58:1.01,o=n?1.25:0,c=r-o;i(s,.25+c/2,t+.12,.39,c,.231,2*a-.78),i(F,.25+c/2,t+.238,a-.025,c,.06,.098),i(N,.25+c/2,t-.016,a-.07,c,.061,.14),n&&(i(s,e-.25-o*.5,t+.12,.003,o,.23,.656),i(s,.25+c/2,t+.405,a-.084,c,.37,.15));let l=n?I:M,u=Math.ceil(c/.285);for(let e=0;e<=u;e++)i(l,.25+e*c/u,t+.691,a-.05,.032,.922,.045);for(let e of[.694,.918,1.144])i(l,.25+c/2,t+e,a-.05,c+.041,.039,.055);if(!n){for(let n of[.25,e-.25])i(l,n,t+1.14,.54,.046,.048,.914),i(l,n,t+.687,.54,.04,.039,.92);return}let d=e-.25-o,f=a-o;for(let e=0;e<10;e++){let n=(e+.5)*ut/20,r=A(n),a=j(n),c=(e,o,s,c,l)=>{i(e,d+r*s,t+o,f+a*s,(s+l*.5)*ut/20*1.035,c,l,0,n)};c(s,.117,o*.5,.239,o),c(s,.396,o-.074,.375,.148),c(F,.584,o-.069,.048,.15);for(let e of[.694,.918,1.144])c(I,e,o-.05,.039,.051);e%2==0&&i(I,d+r*(o-.05),t+.837,f+a*(o-.05),.037,.564,.037)}i(F,.25+c*.5,t+.584,a-.067,c,.05,.155)}for(let r=0;r<t;r++){let t=u*r,a=r===0||n===1?3:2,o=m/a,d=l||n===2||n===3;i(r===0?M:s,e/2,t+.222,.005,m,.439,.611),i(s,e/2,t+u-.296,.003,m,.592,.566),i(N,e/2,t+u-.514,.018,m,.213,.588);for(let e=0;e<a;e++){let a=.18+o*(e+.5),l=r===0?.067:.154,u=o-2*l,f=t+(r===0?1.38:1.581),m=r===0?2.435:2.12,h=+(p()<(r===0?.7:.4));if(i(r===0?1395261:N,a,f,-.148,u,m,.232,0,0,h),i(r===0?M:s,a-o/2+l*.5,t+1.493,.033,l*1.33,2.96,.563),i(M,a,f,.011,.067,m,.105),i(P,a,f+m*.284,.025,u,.064,.144),i(N,a,f+m*.449,.075,u,.142,.199),i(F,a,f-m*.5,.083,u+.13,.066,.46),r===0&&c&&(i(M,a,f-.831,.056,u,.483,.129),i(N,a,f-.522,.087,u,.083,.145),i(I,a+.098,f-.139,.151,.031,.23,.042),e===0||e===2)){i(M,a,f+.2,.024,.096,1.11,.111);for(let e=0;e<4;e++)i(P,a,f+.779+.107*e,.146,u,.034,.134)}if(r===0&&n%2==1)for(let e=0;e<6;e++)i(M,a-u*.422+u*e/6,f,.041,.062,m,.139);if(r>0&&d)for(let e of[-1,1]){let t=a+e*u*.381;if(i(P,t,f,.137,u*.264,m,.12,0,-e*.33),c)for(let n=0;n<11;n++)i(M,t,f-.87+.175*n,.216,u*.254,.058,.056,.18,-e*.33)}}if(r>0&&d&&g(t,l),r>0&&!d){let r=n===1?e*.35:e*.184,a=n===1?e-.22-r:.24,o=a+r/2;i(s,e/2,t+.125,.32,e+.066,.254,1.142);let l=n===1?5:3;for(let e=0;e<=l;e++)i(s,a+e*r/l,t+u/2,.54,.069,u,.244);for(let e=0;e<=8;e++)i(s,o,t+.28+e*.337,.54,r,.074,.255);if(c)for(let e=0;e<8;e++)for(let n=0;n<l;n++)i(F,a+(n+.5)*r/l,t+.442+e*.337,.536,.058,.368,.155);let d=m-r-.162;for(let r=0;r<6;r++)i(s,n===1?.22+d/2:e-.22-d/2,t+1.24+.309*r,.476,d,.091,.672,-.179)}c&&r>0&&((r+n)%2==1||l)&&h(e*(l&&r===2?.39:.642),t+.59,d?l?1.58:1.049:.881,e*.31,!0)}let _=n===2||n===4?M:n===3?0xbe5428:0xd98b28,v=l?17:1;for(let t=0;t<v;t++){let n=.15+(e-.3)*(t+.5)/v,r=(e-.3)/v,a=t%2==1?0xffcf73:_;i(a,n,2.805,.916,r+.002,.088,1.862,.535),i(a,n,2.213,1.717,r,.241,.079)}if(i(N,e/2,2.102,1.68,e-.33,.043,.128),i(F,e/2,2.563,.251,e-.64,.046,.19,0,0,1),i(s,e/2,d+.17,-2.397,e+.165,.382,5.933),i(F,e/2,d+.371,-2.397,e+.201,.066,6.033),l){g(d-.16,!0);for(let t=0;t<3;t++){let n=e-.257-.282*t;i(s,n,d*.54,.688,.159,d+1.15-t*.38,.981),i(F,n,d*.54,1.19,.162,d+1.15-t*.38,.041)}}else(n===1||n===4)&&(i(s,e*.237,d+.603,.091,e*.476,.623,.445),i(F,e*.237,d+.931,.104,e*.466,.064,.491));if(r<6&&h(e*.44,d+.462,.212,e*.51,n!==1),c){let t=r===0?e*.396:e-.652;i(I,t,.276,.88,.523,.552,.503),i(F,t,.517,.88,.592,.074,.568);for(let e=0;e<23;e++){let n=p()*6.28,r=p()*.328,i=.29+p()*.47;a(ct,[1397567,5079850,0x9da637][e%3],t+r*A(n),.496+i*.746,.88+r*j(n),.092,i,.066,.36+p()*.81,n)}}return o()}function nn(){let e=new f,t={lens:{value:new l},pan:{value:new r},night:{value:0}},n=new o({uniforms:t,vertexShader:`
   attribute vec4 ink;
   uniform vec4 lens;
   uniform vec2 pan;
   varying vec3 wall,pos;
   varying vec4 pigment;
   void main(){
    vec3 p=(modelMatrix*vec4(position,1.)).xyz;
    pos=p;
    wall=mat3(modelMatrix)*normal;
    pigment=ink;
    float depth=-p.z-pan.y;
    // Perspective projection inside the orthographic stage, with depth
    // reserved for the walkers and the movable portfolio in front.
    gl_Position=vec4(lens.x*(p.x-pan.x)+pan.x*.033*depth,
      lens.y*(p.y-lens.w)+lens.z*depth,.85*depth-6.5,depth);
   }`,fragmentShader:`
   uniform float night;
   uniform vec4 lens;
   uniform vec2 pan;
   varying vec3 wall,pos;
   varying vec4 pigment;
   float noise(vec2 t){
    vec2 id=floor(t),f=fract(t); f=f*f*(3.-2.*f);
    vec4 h=fract(sin(dot(id,vec2(27.1,41.7))+vec4(.0,27.1,41.7,68.8))*3178.37);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
   }
   void main(){
    vec3 n=normalize(wall);
    float z=-pos.z;
    float toward=dot(n,normalize(vec3(-sign(pos.x)*.69,.76,-.72)));
    float band=.12+.52*smoothstep(-.36,-.04,toward)+.72*smoothstep(.46,.65,toward);
    float floorY=mod(pos.y,3.24);
    float shade=1.-smoothstep(1.91,2.93,floorY);
    float fromStreet=abs(pos.x);
    float occlusion=mix(.48,1.,smoothstep(.0,1.4,10.46-fromStreet));
    float shadow=mix(.4,1.,shade)*occlusion;
    if(pos.y<.0 || abs(n.y)>.8)shadow=1.;
    vec3 green=vec3(.002,.031,.023);
    vec3 c=pigment.rgb*band*shadow+green*(1.-.68*shadow);
    float lum=dot(pigment.rgb,vec3(.31,.6,.09));
    float sun=step(.31,lum)*step(.47,toward);
    float edge=step(.968,abs(n.z))*step(0.,n.z);
    c=mix(c,green,.55*edge);
    c=mix(c,vec3(.98,.52,.093),sun*.18);
    if(pos.y<.0||z<19.){
     vec2 ground=vec2(z-.91*pos.y,fromStreet+.67*pos.y);
     float leaf=noise(ground*.86)+.51*noise(ground*3.2)+.26*noise(ground*8.33);
     float sunspots=smoothstep(.82,.87,leaf);
     float sky=pos.y<.0?.22+.57*sunspots:.68+.32*sunspots;
     if(pos.y<.0)sky*=1.-.76*smoothstep(8.,10.,fromStreet);
     c=mix(green,c,sky);
    }
    if(pigment.r>.54&&pigment.g<.18)c=pigment.rgb*max(.53,band);
    // Broken lines of late sunlight on the balcony lips and projecting fins.
    if(pos.y>1.8 && pigment.r>.72 && abs(n.x)>.78){
     float rim=step(.91,pigment.r)*step(.57,pigment.g);
     c=mix(c,pigment.rgb*vec3(1.06,.97,.82),.24+.53*rim);
    }
    vec3 evening=c*vec3(.23,.37,.51)+vec3(.001,.008,.015);
    evening=mix(evening,vec3(1.,.486,.075)*(.58+.36*shade),pigment.a);
    c=mix(c,evening,night);
    float d=-pos.z-pan.y;
    float across=abs(.5*lens.x*(pos.x-pan.x)/d+pan.x*.0165);
    float y=.5+.5*(lens.y*(pos.y-lens.w)/d+lens.z);
    float title=smoothstep(.167,.312,across)*smoothstep(.286,.548,y)*step(1.,lens.y);
    c=mix(c,green,title*.49);
    float haze=smoothstep(18.,71.,z);
    c=mix(c,mix(vec3(1.,.65,.18),vec3(.84,.365,.075),night),haze*haze*.82);
    gl_FragColor=vec4(c,1.);
   }`});function i(t,r){let i=new u(t,n);return i.name=r,i.frustumCulled=!1,i.renderOrder=-900,e.add(i),i}[[[7.85,3,0,0],[5.45,2,2,.76],[6.14,3,1,-.34],[5.9,2,3,.52],[6.55,3,4,.96],[5,2,2,.38],[6,3,3,.78],[7,2,1,.32]],[[6.65,3,1,.34],[5.65,2,3,-.38],[6.11,3,2,.74],[4.99,2,4,-.26],[7.01,2,0,.3],[6.39,3,1,1.12],[5.18,2,2,.35],[6.22,2,3,.74]]].forEach((e,t)=>{let n=t===0?-1:1,r=t===0?8.15:8.52;for(let[a,[o,s,c,l]]of e.entries()){let e=i(tn(o,s,c,a),`Nhà `+(t?`phải `:`trái `)+(a+1));e.position.set(n*(10.1+l),0,-r),e.rotation.y=ut/2,e.scale.z=-n,r+=o+(a===1||a===4?1.17:.31)}let a=dt();a.box(0xbf8f52,n*10,-.132,-33,5.6,.243,52);for(let e=0;e<48;e++)a.box(e%4==0?0xca934b:0xe0af68,n*7.27,-.138,-7.51-e,.39,.225,.982),a.box(7754541,n*7.61,-.014,-7.51-e,.49,.019,.022);i(a.finish(),`Vỉa hè `+t)});let a=dt();for(let e of[12,28,44]){a.box(2115130,7.7,3.84,-e,.142,7.68,.145),a.box(0xcf8c39,7.626,3.82,-e,.014,7.64,.121),a.box(M,7.7,.493,-e,.208,.986,.201),a.box(N,7.7,7.315,-e,.821,.068,.067);for(let t of[7.41,7.94]){a.box(N,t,7.42,-e,.068,.223,.071);let n=t<7.6?1.41:.96,r=e=>7.49-4*e*(1-e)*n;for(let n=0;n<24;n++){let i=r(n/24),o=r((n+1)/24);a.box(N,t,(i+o)/2,-e-16*(n+.5)/24,.025,.026,Math.hypot(16/24,o-i)+.004,Math.atan2(o-i,16/24))}}}return i(a.finish(),`Dây điện`),{group:e,move:function(e,n,r,i,a,o){let s=e<=1,c=ce.clamp(Math.sqrt(e/(s?.563:1.777)),.88,1);t.lens.value.set(1.026/c,s?.684:1.394,s?-.572:-.536,s?1.04:.798),t.night.value=a;let l=2*ut*i;t.pan.value.set(o?0:n*.49+A(r)*1.06+.31*A(l),o?0:.94*(1-j(l))+.26*(1-j(r)))}}}var{sin:L,cos:R,PI:z}=Math,B=(e,t,n)=>e+(t-e)*n,rn=e=>Math.max(0,Math.min(1,e)),V=(e,t,n)=>{let r=rn((n-e)/(t-e));return r*r*(3-2*r)},H=e=>{let t=L(e*212.53+39.942)*4175.4;return t-Math.floor(t)};function an(e,t,n){return e.map((e,r)=>B(e,t[r],n))}var on=[{x:-1.76,h:1.89,z:.64,w:1.32,label:`CÀ PHÊ`,color:`#145c45`},{x:0,h:2.34,z:.91,w:2.2,label:`TIỆM ẢNH`,color:`#914522`},{x:1.76,h:2.065,z:.73,w:1.32,label:`IN MÀU`,color:`#114936`}],sn=[],cn=[],ln=[6,7,9,7,6],un=[1.18,1.5,1.74,1.5,1.18];for(let e=0;e<9;e++)for(let t=0;t<5;t++)e>=ln[t]||e<2&&t===2||(cn.push(t),sn.push([(t-2)*.92,.31+.62*e,0,.92,.62,un[t],0,0,0]));function dn(e){let t=2.39996*e+.76,n=1.38+Math.sqrt((e+.5)/33)*1.68,r=.42+1.15*H(e+68);return[R(t)*n,L(t)*n*.92+3.14,2.1*L(e*1.55),r,r*.74,.28+H(e)*.44,e*.64%3-1.5,e%4-2,L(e)*1.29]}function er(l,h,g,_){let b=new v({canvas:l,powerPreference:`high-performance`,alpha:!1});b.setPixelRatio(1);let x=new a,S=new n(-5,5,5,-5,.1,100);S.position.z=30;let ce=ot(()=>{q=!0}),w=st(),de={value:new r},T=new u(new s(2,2),new o({depthWrite:!0,depthTest:!0,uniforms:{paper:ce.paper,ratio:ce.ratio,tint:de,clock:{value:0},returning:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v;
  uniform vec2 tint;
  uniform float clock,returning,ratio;
  uniform sampler2D paper;
  float rand(vec2 c){return fract(sin(dot(c,vec2(34.35,94.7)))*983.11);}
  void main(){
    vec2 coord=v;
    float framing=ratio>1.?1.777:.563;
    coord.x=.5+(v.x-.5)*clamp(sqrt(ratio/framing),.88,1.);
    // Match the printed kerbs to the sidewalk and leave room for the crossing.
    float horizon=ratio>1.?.232:.214;
    float printH=ratio>1.?.123:.161;
    float below=clamp(v.y/horizon,0.,1.);
    coord.y=v.y<horizon?printH*pow(below,ratio>1.?1.85:1.27):
      printH+(v.y-horizon)*(1.-printH)/(1.-horizon);
    vec3 ink=texture2D(paper,coord).rgb;
    float shade=1.-smoothstep(.055,.52,ink.r);
    ink=mix(ink,ink*vec3(.62,1.08,1.3)+vec3(.002,.013,.012),shade*.83);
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
    // Deep green print under the type. Keep the awnings in the light.
    if(ratio>1.){
      float edge=smoothstep(.161,.351,abs(v.x-.5)+.038*(v.y-.6));
      float type=edge*smoothstep(.305,.54,v.y);
      float cloud=1.-smoothstep(.065,.58,lum);
      color=mix(color,vec3(.001,.031,.021),type*(.75-.24*cloud));
    }
    vec2 cell=v*vec2(59.,43.);
    float k=rand(floor(cell));
    vec2 star=fract(cell)-vec2(.21+.58*fract(k*9.3),.2+.6*fract(k*5.1));
    float glint=(1.-smoothstep(.005,.09,length(star)))*step(.896,k);
    color+=vec3(1.,.94,.71)*glint*(.28+.17*sin(clock*1.23+k*36.))*max(tint.x,returning)*high*light;
    gl_FragColor=vec4(color,1.);
  }`}));T.renderOrder=-1e3,T.frustumCulled=!1,x.add(T);let tt=nn();x.add(tt.group);let D=new u(new s(2,2),new o({colorWrite:!1,uniforms:{shore:w.uniforms.shore},vertexShader:`uniform float shore;
   void main(){gl_Position=vec4(position.x,uv.y*shore*2.-1.,-.502,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`}));D.renderOrder=-500,D.frustumCulled=!1,x.add(D);let O=new f,k=new f;x.add(O),O.add(k);let ct=ne();x.add(ct.group);let lt=new u(new ae(1,144),new o({uniforms:{tint:de,returning:T.material.uniforms.returning},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform vec2 tint;uniform float returning;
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
   }`})),A=new u(new ae(1,128),new t({color:473904}));O.add(lt,A);let j=new se({color:2368034}),ut=new t({color:0xf33217}),dt=new t({color:0xffeabb}),en=new p(1,1,1),M=E(!1),N=E(!0),P=E(!1,!0),F=new c,I=ue.map((e,t)=>{var n,r,i;let a=new f;k.add(a);let o=F.load(e.thumbnail,()=>{q=!0});o.colorSpace=y,o.anisotropy=4;let s=et(o,t),c=t>=11&&![14,15,19,21,25,28,32].includes(t),l=new u(c?N:M,s.material);a.add(l);let d=[3,7,10,12,16,19,22,27,30].includes(t)?rt(t):null;return d&&(d.position.set(t%2?.257:-.257,-.223,c?.665:.505),a.add(d)),l.userData.id=t,{group:a,body:l,start:(n=t%11,r=on[n<3?0:n<8?1:2],i=r.h/3,[(n-5)*.44,(Math.floor(t/11)+.5)*i-1.13,0,.441,i+.001,r.z*2,0,0,0]),fall:dn(t),window:s,planter:d}});x.add(new oe(0xfff7ef,0xbba69c,1.55));let tn=new te(0xffedd3,2.38);tn.position.set(-6,9,5),x.add(tn);let er=new te(0xffc899,2.05);er.position.set(2,5,-6),x.add(er);let tr=new f;k.add(tr);function U(e,t,n,r,i,a,o,s){let c=new u(en,t);return c.scale.set(a,o,s),c.position.set(n,r,i),e.add(c),c}U(tr,j,0,.67,0,.79,1.34,.16),U(tr,dt,0,.655,.09,.65,1.25,.014);let nr=new f;nr.position.set(-.332,0,.109),tr.add(nr),U(nr,ut,.334,.648,0,.668,1.296,.042),U(nr,j,.579,.61,.03,.036,.046,.05);let rr=new s(1,1,195,1),ir=new u(rr,new t({color:0xff2911,side:2}));ir.frustumCulled=!1,O.add(ir);let ar=new re,or=new ee(new Float32Array(504),3);ar.setAttribute(`position`,or);let sr=new u(ar,new t({color:2170394,side:2}));sr.frustumCulled=!1,O.add(sr);let cr=new m(en,j,182),W=new d;cr.frustumCulled=!1,k.add(cr);let lr=new e,ur=new r,dr=0,ei=1,G=!1,K=0,q=!0,J=1,ti=1,ni=0,ri=0,ii=0,ai=0,oi=!1,Y=0,si=-1,ci=0,li=0;function ui(){ci=l.clientWidth,li=l.clientHeight,J=ci/li,ti=J<=1?Math.min(.652,J*1.17):Math.min(.94,J*.524);let e=J<=1?.823:.805;O.scale.setScalar(ti),O.position.y=5-e*10,w.uniforms.shore.value=1-e,w.uniforms.aspect.value=J;let t=Math.min(devicePixelRatio,1.8,Math.sqrt(246e4/(ci*li))),n=Math.round(ci*t),r=Math.round(li*t);b.setSize(n,r,!1),w.target.setSize(n,r),S.left=-J*5,S.right=J*5,S.updateProjectionMatrix(),ce.resize(n,r),q=!0}ui(),addEventListener(`resize`,ui);let di=at(I.map(e=>e.window.material),cn);w.uniforms.memory.value=di.texture;let X=ie(470052),ea=ie(0xfff1d3);k.add(X.root),O.add(ea.root);let ta=C(.334,.159,.58);ta.rotation.x=-z/2,k.add(ta);let na=I.slice(0,7).map((e,t)=>et(e.window.material.uniforms.photo.value,t,!0)),ra=Array.from({length:2},()=>Array.from({length:7},(e,t)=>{let n=new u(P,na[t].material);return k.add(n),n})),Z=new f;k.add(Z);let ia=new se({color:1204300,roughness:.9}),aa=new se({color:0xce872d,roughness:.92}),oa=new t({color:733225}),sa=new se({color:0xffb06b,metalness:.26,roughness:.31}),ca=new f;k.add(ca);for(let[e,t]of on.entries()){let n=nt(t.w,t.label,t.color),r=-1.13+t.h/3;n.position.set(t.x,r-.174,t.z+.236),Z.add(n),U(Z,oa,t.x,r-.17,t.z+.032,t.w,.326,.38);let i=U(Z,e===1?aa:ia,t.x,r-.338,t.z+.27,t.w+.045,.048,.238);i.rotation.x=.23,U(Z,oa,t.x,-1.337,0,t.w,.431,t.z*2+.018);for(let e=0;e<3;e++){let n=.11*e+.08;U(Z,ia,t.x,-1.2-.081*e,t.z+n,t.w,.078,.162),U(Z,aa,t.x,-1.166-.081*e,t.z+n,t.w,.013,.17)}U(Z,aa,t.x,-1.129,0,t.w+.01,.061,t.z*2+.085),U(Z,ia,t.x,t.h-1.114,0,t.w+.069,.076,t.z*2+.108),U(Z,sa,t.x,t.h-1.064,0,t.w+.085,.03,t.z*2+.128),U(Z,ia,t.x,t.h-1.003,-t.z+.04,t.w,.16,.092);for(let e of[-1,1])U(Z,ia,t.x+e*(t.w/2-.05),t.h-1.002,-.024,.086,.152,t.z*1.95),U(Z,aa,t.x+e*(t.w/2-.05),t.h-.925,-.024,.095,.027,t.z*1.96);for(let e=1;e<3;e++)U(Z,ia,t.x,-1.13+t.h*e/3,t.z+.041,t.w+.014,.044,.142);if(e!==1){let n=it(t.w,e);n.position.set(t.x,t.h-.83,t.z*.64),Z.add(n)}}for(let e=0;e<5;e++){let t=(e-2)*.92,n=ln[e]*.62;if(U(ca,ia,t,n+.01,0,.963,.082,un[e]+.116),e===0||e===4){let r=it(.94,e);r.position.set(t,n+.295,.475),ca.add(r)}}let la=new s(1,1,320,1),ua=new u(la,new t({color:0xb7431a,side:2}));ua.frustumCulled=!1,O.add(ua);let da=new m(new le(1,1),sa,33);da.frustumCulled=!1,O.add(da);function eo(e,t,n){if(ua.visible=da.visible=t>.002,!ua.visible)return;let r=la.getAttribute(`position`),a=(r,a)=>{let o=3.12*L(r),s=1.73*R(r)-2.21*Math.exp(-o*o*1.75),c=1.79+.93*L(2*r)+.125*o+.17*L(3*r+e*.81);return new i(o*t,n+t*(c+a),s*t)};for(let t=0;t<=320;t++){let n=2*z*t/320,i=.018+.018*(1+L(3*n-e*.97)),o=a(n,-i),s=a(n,i);r.setXYZ(t,...o.toArray()),r.setXYZ(t+321,...s.toArray())}r.needsUpdate=!0;for(let n=0;n<33;n++){let r=2*z*n/33+e*.23;W.position.copy(a(r,.025)),W.scale.setScalar(t*(.022+.038*(.5+.5*L(r*3+e)))),W.updateMatrix(),da.setMatrixAt(n,W.matrix)}da.instanceMatrix.needsUpdate=!0}let to=0,no=0,ro=0,io=0,Q=0,ao=0,oo=0,so=0,co=0;function lo(){let e=dr;tt.move(J,ai,ri,e,Q,G),ct.move(K,J,1-w.uniforms.shore.value,Q);let t=V(.817,.973,e),n=(to%3+3)%3,r=e=>B(Number(n===e),Number((n+1)%3===e),t);de.value.set(r(1),r(2)),T.material.uniforms.clock.value=K,T.material.uniforms.returning.value=Q,w.uniforms.back.value=Q;let a=e>.87?e-1:e,o=V(.782,.877,e),s=V(-.105,-.023,a),c=V(.005,.079,a),l=s*(1-c),u=l*(1-Y),d=V(.966,1,l)*(1-Y),f=B(1.368,-1.135,c),p=V(.646,.719,e),m=Math.max(p*(1-o),Y),h=B(ei,Math.round(ei),no),g=h%1,_=g*g*(3-2*g),v=Math.floor(h)+_,y=V(.306,.36,e)*(1-V(.44,.496,e)),C=V(.47,.583,e)*(1-p),ee=(ai*.32+L(K*1.76)*.16)*C,te=.47,ne=1.96,re=2.67+.96*C,ie=Math.min(re,v*te),ae=ri*(1-Y)+.07*ai*(1-o*(1-l)),oe=(1-o)*(.034*ro*L(K*8.1)+ee*.19);k.rotation.set(B(B(.195,.117,o),.163,u),ae-.374*u-.293*o*(1-u),oe*(1-u),`XYZ`),Z.visible=d>.001,Z.position.y=f,Z.children.forEach(e=>e.scale.y=Math.max(.001,d)*(e.userData.fullHeight??=e.scale.y));let se=V(.86,.885,e)*(1-V(.894,.913,e))*(1-Y);ca.visible=se>.001,ca.children.forEach(e=>e.scale.y=Math.max(.001,se)*(e.userData.fullHeight??=e.scale.y)),eo(so,u,f);let ce=V(.08,.5,e),le=B(B(1.47+ce*.17,1.51,o),1.23,l);lt.scale.setScalar(le+.14*m),lt.position.set(B(B(.12,-.23,ce),.06,l),B(B(3.8,4.57,o),4.1,l),-9),A.position.copy(lt.position),A.position.z+=.04,A.scale.setScalar(lt.scale.x*(.04+.91*m)),A.visible=m>.003;function ue(e){let t=(e-v)*.447-.23,n=R(t)*ne,r=ie+(e-v)*te,i=(ro*.13*L(K*11+e*5)+ee*.29)*Math.max(0,Math.min(1,v-e)),a=e>=18&&e<=23?y*.37*L((e-17)*z/7):0;return[L(t)*ne+i+a,r-.235+.413,n,1.07,.47,1.18,0,t,0]}for(let t=0;t<33;t++){let{start:n,fall:r,group:i,window:s,planter:c}=I[t],l=t+1,u=V(-.977,-.48-Q*.138,h-l),d=1-u,m=ue(l);m[1]-=d*(.82+Math.max(0,.88*(1-ce))),m[6]+=d*.54,m[8]+=d*.22,l===1&&(m[1]+=L(u*z)*.15);let g=[...r];g[1]+=.14*L(K*.84+t*6.2),g[6]+=.22*L(K+t)+p*.3*(1-o),g[7]+=.19*R(K*.63+t);let _=V(.641+(32-t)*95e-5,.73+(32-t)*44e-5,e),y=V(.774+Math.floor(t/5)*.007,.836+Math.floor(t/5)*.007,e),b=an(an(m,g,_),sn[t],y),x=V(-.105+H(t)*.021,-.03+H(t)*.01,a)*(1-V(.012+H(t)*.021,.064+H(t)*.014,a)),S=[...n];if(S[1]+=f,a>=0&&a<.08){let e=1-x;b[0]=S[0]+L(t+e*z)*1.47,b[1]=-2-H(t),b[2]=1.34*R(t+e*z),b[7]=L(t)*1.46,b[8]=R(t)*.6}b=an(b,S,x),b[2]+=L(z*x)*.73*H(t+32),b=an(b,g,Y);let C=B(B(u*V(-1.18,-.36,ie+(l-v)*te),1,x),1,Math.max(Y,_));si===t&&!G&&(C*=1.025),i.visible=C>.005,s.shop.value=x*(1-Y),s.update(b[3],b[4],cn[t],y*(1-Y),Q,+(si===t)),i.visible&&(i.position.set(b[0],b[1],b[2]),i.scale.set(b[3]*C,b[4]*C,b[5]*C),i.rotation.set(b[6],b[7],b[8]),c&&(c.visible=si!==t,c.scale.set(.96+x*.32,1.32-x*.51,1),c.material.color.setScalar(1-.46*Q)))}y>.001&&na.forEach(e=>e.update(1,1,0,0,Q,0)),ra.forEach((e,t)=>e.forEach((e,n)=>{let r=t?1:-1,a=y*(1-Y);e.visible=a>.01;let o=n*.49;e.position.set(r*(1.76+.84*R(o)),1.18+.545*n,r*(1.7*L(o)-.32)),e.scale.set(.97*a,.32*a,.87*a),e.rotation.set(.08*L(K+n),r*o,r*.1);let s=V(.38,.98,Math.abs(L(ae))),c=(L(ae)>0?1:-1)===r;if(c){let t=ue(v+n+1);e.position.lerp(new i(t[0],t[1]+.112,t[2]),s),e.rotation.y=B(e.rotation.y,t[7],s),e.rotation.x*=1-s,e.rotation.z*=1-s}e.material=c&&s>.91?dt:na[(n+t)%7].material}));let E=ue(Math.floor(h)),et=ue(Math.floor(h)+1),nt=new i(B(E[0],et[0],_),B(E[1],et[1],_)+.235,B(E[2],et[2],_)),rt=B(-.23,Math.atan2(E[2]-et[2],et[0]-E[0]),L(z*_)**2),it=Math.hypot(et[0]-E[0],et[2]-E[2]),at=V(.566,.6,e)*(1-V(.65,.705,e)),D=V(.61,.65,e),ot=(at+o*(1-l))*(1-Y);tr.visible=ot>.003,tr.scale.setScalar(ot*(1+.12*at-.06*o)),tr.position.set(B(.35,.65,at)*(1-o),(ie+.413)*at,.84*o+1.81*at+.08),tr.rotation.y=at*-.32,nr.rotation.y=-.13-1.32*o-1.34*D*(1-o)+.054*L(K*.79);let st=V(.648,.69,e),j=(1-st+o)*(1-Y),ut=no*(1-l)*(1-o)*V(.94,1.2,h)*(1-V(.583,.615,e)),en=B(1.04-.176*ce-.105*o,1.04,l);X.root.visible=j>.002,X.root.position.copy(nt),X.root.position.x+=D*(1-o)*1.03,X.root.position.y-=st*(1-o)*1.94,X.root.position.lerp(new i(.076,.17,1.21),o);let M=V(-.067,.054,a);X.root.position.lerp(new i(-1.06+M*1.57,f+1.289,.05),l),X.root.rotation.y=B(rt*(1-o)+o*.41,.21,l)-z*Q,X.root.rotation.z=-st*(1-o)*1.4,X.root.scale.setScalar(j*en),ta.visible=j>.99&&o<.05&&h>0||u>.955,ta.position.copy(X.root.position),ta.position.y+=.008;let N=l>.001,P=D>0&&D<1,F=N?M*4:P?D*3:h,tn=N?.392:P?.343/en:h>=33?0:it/en,nn=N||P?.02:h>4&&Math.floor(h)%5==0?.235:.082;X.pose(K,F,tn,N||P?0:te/en,ut,st*(1-o),oo+ai,Q,nn);let rn=Math.max(st*(1-o),Y);if(ea.root.visible=ir.visible=rn>.003,ea.root.visible){ea.root.scale.setScalar(1.09*rn),ea.root.rotation.y=-z*Q,ea.root.rotation.z=-.4-.38*R(K*.9)+ai*.6,ea.root.position.set(-.2+ai*.36,2.86+.24*L(K*1.32)-.43*L(V(.65,.784,e)*z*2),3.52),ea.pose(K,0,0,0,0,1,oo);let t=rr.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=e%196/195,r=n*12.06+K*.32,i=rn*(.62+2.59*n),a=(e<196?.035:-.035)*(1-n)*rn;t.setXYZ(e,R(r)*i,3.34+L(r)*i*.83+a+.19*L(K*1.8+n*18),3.08*R(r*.7))}t.needsUpdate=!0}for(let e=0;e<28;e++){let t=e/28,n=.035+H(e)*.092,r=(t-.5)*5.1+.29*L(K*.41+e*.4),i=5.87+.56*L(t*5.6)+H(e*5)*.72+.14*R(K*.55+e),a=.52*L(e+K*(3+H(e)*2)+oo)+.34;for(let t=0;t<2;t++){let o=t===0?-1:1,s=e*6+t*3,c=e%2?n*.72:0;or.setXYZ(s,r,i,-1),or.setXYZ(s+1,r+o*c,i+c*(a+o*.29),-1),or.setXYZ(s+2,r+o*c*.37,i+c*(.32+o*.12+a*.57),-1)}}or.needsUpdate=!0;for(let e=0;e<cr.count;e++){let t=e*2.39+.065*K+oo*.12,n=.9+1.75*H(e+98)+m*.75,r=H(e*2)*5.6,i=(.006+.041*H(e)**3)*((1-l)*(1-o)*(1-.68*(1-ce))+m*.36);W.position.set(R(t)*n,r+L(K*.8+e)*.11,L(t)*n),W.rotation.set(e,K*.35+e,t),W.scale.setScalar(i),W.updateMatrix(),cr.setMatrixAt(e,W.matrix)}cr.visible=o<.999||Y>.001,cr.instanceMatrix.needsUpdate=!0;let on=V(.682,.74,e)+V(.758,.824,e);w.uniforms.roll.value=G?0:z*on,w.uniforms.pivot.value=1-(.5-O.position.y/10)+3.45*ti/10,w.uniforms.speed.value=ro,w.uniforms.amount.value=(1-l)*(1-p)*(1-Y)*.93,w.uniforms.amount.value>.001&&di.paint(b,e,K,Q),w.uniforms.time.value=K,w.uniforms.storm.value=m,b.setRenderTarget(w.target),b.render(x,S),b.setRenderTarget(null),b.render(w.scene,w.camera)}let uo=document.getElementById(`tip`),$=document.getElementById(`burst`),es=I.map(e=>e.body);function ts(e){ur.set(e.clientX/ci*2-1,1-e.clientY/li*2);let t=w.uniforms.pivot.value*2-1;return ur.x*=J,ur.rotateAround(new r(0,t),-w.uniforms.roll.value),ur.x/=J,ur.y<w.uniforms.shore.value*2-1||Math.abs(ur.x)>1||ur.y>1?-1:(lr.setFromCamera(ur,S),lr.intersectObjects(es,!1).find(e=>e.object.parent?.visible)?.object.userData.id??-1)}let ns=!1,rs=0,is=0,as=0,os=0;l.onpointerdown=e=>{rs=e.clientX,is=e.clientY,as=ni,ns=!0,os=0,l.setPointerCapture(e.pointerId),uo.hidden=!0},l.onpointermove=e=>{if(ns){(os=Math.max(os,Math.hypot(e.clientX-rs,e.clientY-is)))>4&&(ni=as+(e.clientX-rs)*6/ci,q=!0,si=-1,l.style.cursor=`grabbing`);return}if(e.pointerType===`touch`)return;oo=rn(oo+Math.abs(e.movementX)*.009),ii=e.clientX/ci*2-1;let t=ts(e);t!==si&&(q=!0,si=t),l.style.cursor=t<0?`grab`:`pointer`,uo.hidden=t<0,t>=0&&(_(t),uo.textContent=h[t],uo.style.left=Math.max(0,Math.min(ci-uo.offsetWidth-8,e.clientX+18))+`px`,uo.style.top=e.clientY+15+`px`)},l.onpointerup=e=>{if(ns&&os<6&&Math.hypot(e.clientX-rs,e.clientY-is)<6){let t=ts(e);t>=0&&(_(t),g(t,e.clientX,e.clientY))}ns=!1,l.style.cursor=`grab`},l.onpointercancel=()=>{ns=!1},l.onpointerleave=()=>{si=-1,uo.hidden=!0,ii=0,q=!0},l.onkeydown=e=>{(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(ni+=e.key===`ArrowRight`?.48:-.48,e.preventDefault(),q=!0),e.key===`Enter`&&document.getElementById(`current`).click()};function ss(e){oi!==e&&(oi=e,q=!0,e&&window.dispatchEvent(new Event(`unravel`)),$.setAttribute(`aria-pressed`,String(oi)),$.querySelector(`span`).textContent=oi?`Thả để dựng lại`:`Giữ để buông`)}$.onpointerdown=e=>{$.setPointerCapture(e.pointerId),ss(!0)},$.onlostpointercapture=$.onpointercancel=$.onpointerup=()=>ss(!1),$.onkeydown=e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),ss(!0))},$.onkeyup=$.onblur=()=>ss(!1),$.oncontextmenu=e=>e.preventDefault(),addEventListener(`blur`,()=>ss(!1));let cs=0;function ls(e){requestAnimationFrame(ls);let t=Math.min(.075,(e-cs)/1e3);if(document.querySelector(`dialog[open]`)||!q&&(G||t<.03))return;cs=e,K=G?0:K+t;let n=G?1:1-Math.exp(-t*9);ri=B(ri,ni,n),ai=B(ai,ii,n*.65),Y=B(Y,+!!oi,G?1:1-Math.exp(-t*5)),Math.abs(Y-Number(oi))<5e-4&&(Y=Number(oi));let r=G?0:V(1.6,2.63,K-co);no=B(no,r,1-Math.exp(-t*13)),ao=G?io:rn(ao+Math.sign(io-ao)*t/.235),Q=V(0,1,ao),so+=t*(1-2*Q),G&&(so=0),ro*=Math.exp(-t*3.6),oo*=Math.exp(-t*2.7),q=!1,lo()}return requestAnimationFrame(ls),(e,t,n,r,i,a)=>{io=+(a<0),Math.abs(r)>1e-8&&(n||(ro=Math.min(1,ro+Math.max(0,Math.abs(r)-8e-4)*4.5)),co=K,si=-1,uo.hidden=!0,ni*=Math.exp(-Math.abs(r)*(e>.31&&e<.465?3:22))),to=i,dr=e,ei=t,G=n,q=!0}}export{er as mount};