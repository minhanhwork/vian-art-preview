import{D as e,E as t,M as n,N as r,O as i,S as a,T as o,_ as s,a as c,b as l,c as u,d,g as f,h as p,i as m,j as h,k as g,l as _,m as v,n as y,o as b,p as x,r as ee,s as S,t as C,v as w,w as T,x as te,y as E}from"./person-D8pQboXh.js";import{n as ne,t as re}from"./index-BD1y7qej.js";var D=[[`#e9a249`,`#99502f`,`#ffe3a1`,`#584168`],[`#65aca4`,`#246067`,`#cee2bd`,`#254664`],[`#db693e`,`#963c2b`,`#ffd295`,`#763d57`],[`#f0cf88`,`#b07744`,`#fff0bd`,`#414465`]].map(e=>e.map(e=>new _(e)));function ie(e,t,n=!1){let r={photo:{value:e},crop:{value:new h(1,1)},reveal:{value:0},seed:{value:t},night:{value:0},shop:{value:0},wall:{value:new _},shade:{value:new _},cap:{value:new _}},a=new i({defines:{VENT_ONLY:+!!n},uniforms:r,vertexShader:`
   varying vec2 v;
   varying vec3 side;
   void main(){
    v=uv;
    side=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 v;
   varying vec3 side;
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
    vec3 ink=vec3(.009,.031,.044);
    vec3 warm=vec3(1.,.52,.106);
    vec3 color=wall;
    float x=v.x,y=v.y;
    if(abs(side.y)>.5){
     color=side.y>0.?mix(wall,cap,.63):shade*.52;
     color=mix(color,shade,.62*(1.-band(y,.043,.957)*band(x,.032,.968)));
    }else{
     // A deep window reveal on the front and back. Side walls get ventilation blocks.
     if(abs(side.z)>.5 && VENT_ONLY==0){
      float left=.103-.066*shop;
      float top=.814-.17*shop;
      float bottom=.142-.077*shop;
      vec2 local=(v-vec2(left,bottom))/vec2(1.-2.*left,top-bottom);
      float frame=band(x,left-.035,1.035-left)*band(y,bottom-.055,top+.047);
      float pane=band(x,left,1.-left)*band(y,bottom,top);
      vec2 uvPhoto=(clamp(local,0.,1.)-.5)*crop+.5;
      vec3 rgb=texture2D(photo,uvPhoto).rgb;
      float luma=dot(rgb,vec3(.27,.62,.11));
      float level=floor(5.*sqrt(luma)+.5)/5.;
      vec3 printInk=mix(vec3(.009,.036,.049),vec3(.065,.22,.203),min(1.,level*1.7));
      printInk=mix(printInk,vec3(1.,.71,.322),smoothstep(.43,1.,level));
      float lit=step(.29,fract(seed*.618+.26));
      vec3 inside=mix(printInk, mix(vec3(.015,.025,.075),warm,level)*(.18+lit*.95),night);
      inside=mix(inside,rgb,.17-.075*night);
      inside*=.67+.33*(1.-edge(top-.108,y));
      // Divider and shade across the glass. Hover lifts both and restores the photograph.
      float mullion=band(y,top-.148,top-.104)+band(x,.488,.512)*step(.5,mod(seed,3.));
      inside=mix(inside,ink,min(1.,mullion)*.92);
      color=mix(color,ink,frame);
      color=mix(color,mix(inside,rgb,reveal),pane);
      color=mix(color,mix(cap,warm,reveal),band(y,bottom-.064,bottom-.025)*band(x,.04,.96));
      float rails=band(y,.17,.334)*band(fract(x*8.),.41,.55)+band(y,.314,.356);
      color=mix(color,ink,min(1.,rails)*(1.-shop)*(1.-reveal)*step(1.,mod(seed+1.,3.)));
      color=mix(color,vec3(1.,.71,.22),reveal*(frame-pane));
     }else{
      color=abs(side.z)>.5?wall:shade;
      float screen=band(x,.15,.85)*band(y,.23,.745);
      float holes=band(fract(x*7.),.18,.82)*band(fract(y*4.),.15,.85);
      color=mix(color,mix(ink,warm,.54*night),screen*holes);
      color=mix(color,wall,band(x,.05,.10));
      if(reveal>.0)color=mix(color,texture2D(photo,(v-.5)*crop+.5).rgb,reveal*band(x,.05,.95)*band(y,.09,.88));
     }
     color=mix(color,shade*.58,band(y,.87,.944));
     color=mix(color,cap,edge(.94,y));
     color=mix(color,ink,1.-edge(.046,y));
    }
    gl_FragColor=vec4(color,1.);
   }`}),o=new _;return{material:a,update:function(n,i,a,s,c,l){let u=D[[1,0,2,3,1,2,0][t%7]],d=D[t%11<3?1:t%11<8?0:2],f=D[[2,3,1,3,0][a]],p=e=>o.copy(u[e]).lerp(f[e],s).lerp(d[e],r.shop.value);if(r.night.value=c,r.reveal.value=l,r.wall.value.copy(p(0)).lerp(p(3),c),r.shade.value.copy(p(1)).lerp(p(3),c).multiplyScalar(1-.52*c),r.cap.value.copy(p(2)).lerp(p(3),c*.68),e.image){let t=e.image,a=n/i/(t.width/t.height);r.crop.value.set(Math.min(1,a),Math.min(1,1/a))}},shop:r.shop}}function ae(e,n,r){let i=document.createElement(`canvas`);i.width=Math.round(e*240),i.height=Math.round(n*240);let a=i.getContext(`2d`);a.scale(i.width/e,i.height/n),r(a);let o=new S(i);return o.colorSpace=t,o.anisotropy=4,new w(new T(e,n),new E({map:o,transparent:!0,depthWrite:!1,side:2}))}function oe(e,t,n){return ae(e,.322,r=>{r.fillStyle=`#152933`,r.fillRect(0,0,e,.322),r.fillStyle=n,r.fillRect(.012,.012,e-.024,.219),r.fillStyle=`#ffe8ad`,r.fillRect(.03,.022,e-.06,.008),r.fillRect(.03,.209,e-.06,.008),r.save(),r.scale(.001,.001),r.font=`900 157px Arial, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(t,e*500,132,e*1e3-120),r.restore();let i=Math.round(e*10);for(let t=0;t<i;t++)r.fillStyle=t%2?`#fff0be`:n,r.fillRect(e*t/i,.239,e/i+.001,.058)})}function O(e){return ae(.36,.245,t=>{t.fillStyle=`#773325`,t.fillRect(.068,.154,.232,.079),t.fillStyle=`#e9753c`,t.fillRect(.049,.147,.277,.036);let n=[`#123f39`,`#356045`,`#468347`,`#a3ae40`,`#f77051`,`#db3938`];for(let r=0;r<32;r++){let i=r*2.39+e,a=.122*Math.sqrt(r/32);t.fillStyle=n[(r+e)%(e%3?4:6)],t.beginPath(),t.ellipse(.18+a*Math.cos(i),.103+.59*a*Math.sin(i),.044,.019,i,0,Math.PI*2),t.fill()}})}function k(e,t){return ae(e,.76,n=>{let r=t+11,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=`#15363b`,o=(e,t,r,i,a)=>{n.fillStyle=a,n.fillRect(e,t,r,i)};function s(e,t,r){o(e-.089,t,.178,.099,`#ab3a22`),o(e-.103,t,.208,.024,`#ffbd6a`);for(let a=0;a<84;a++){let a=i()*6.28,o=r*Math.sqrt(i());n.fillStyle=[`#194840`,`#245b43`,`#49723b`,`#588535`,`#ef523c`,`#c42a28`,`#f67855`][Math.floor(i()*7)],n.beginPath(),n.ellipse(e+Math.cos(a)*o,t-.09+Math.sin(a)*o*.74,.014+i()*.037,.01+i()*.021,a,0,6.29),n.fill()}}if(o(0,.686,e,.074,a),o(0,.671,e,.036,`#ffd58d`),t===0){for(let e=0;e<2;e++)o(.2+e*.31,.52,.025,.168,a);o(.16,.29,.421,.291,`#347073`),o(.19,.301,.12,.277,`#7cb2a5`);for(let e=0;e<5;e++)o(.16,.31+e*.061,.42,.012,`#aad0bc`);o(.16,.28,.42,.026,`#173e4c`),o(.26,.256,.18,.022,a),s(e-.28,.58,.247)}else{let t=e*.68;o(t,.07,.015,.63,a),o(t-.22,.134,.438,.016,a);for(let e=-2;e<=2;e++)o(t+.086*e,.096,.012,.095,a);o(t-.125,.27,.252,.015,a),s(.26,.578,.224),s(.54,.59,.161)}})}function se(t,n){let i=new e,o=new a(-4,4,2.6,0,.1,25);o.position.z=10;let s=new r(704,228),c=C(0xfff2ce);i.add(c.root);let l=new T(.864,.261),u=[0,0,2,0,0],d=t.map((e,t)=>{let r=n[t],a=new w(l,e);return a.position.set((r-2)*.873,.165+.269*u[r]++,0),i.add(a),a}),f=new w(new T(.79,.545),new E({color:0xba3918}));return f.position.set(0,.303,.01),i.add(f),{paint:function(e,t,n,r){let a=re(t),l=Math.min(1,a/31);d.forEach((e,t)=>{e.scale.setScalar(Math.max(1e-4,Math.min(1,l*d.length-t)))}),f.visible=a>26,c.root.position.set(Math.sin(a*.31)*.27-(1-l)*2.35,.04,.55),c.root.scale.setScalar(1.29-.28*l),c.root.rotation.y=.52*Math.sin(a*.32)-Math.PI*r,c.pose(n,a*.61,.28,.022,Math.min(1,Math.max(0,(a-25)/7)),0,.4,r),e.setClearColor(0,0),e.setRenderTarget(s),e.render(i,o),e.setClearColor(0,1)},texture:s.texture}}function A(e,t,n,r,i){let a=1e3*t/n,o=1e3*r,s=a<=1e3;e.setTransform(n/1e3,0,0,n/1e3,0,0);let c=127,l=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296,u=(e,t)=>i?t:e,d=e=>e[Math.floor(l()*e.length)],f=u(`#193742`,`#101634`),p=u(`#ffe7a8`,`#ffd36c`),m=s?Math.min(.76,a/730):Math.min(1,a/1420);function h(t,n,r,i,a){e.fillStyle=a,e.fillRect(t,n,r,i)}function g(t,n,r,i,a,o=0){e.beginPath(),e.ellipse(t,n,r,i,o,0,2*Math.PI),e.fillStyle=a,e.fill()}function _(t,n,...r){e.strokeStyle=t,e.lineWidth=n,e.beginPath(),e.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()}function v(t,n,r,a){if(!i)return;let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,a),o.addColorStop(1,`transparent`),e.fillStyle=o,e.fillRect(t-r,n-r,r*2,r*2)}let y=e.createLinearGradient(0,0,0,o);(i?[`#132442`,`#29345b`,`#53476c`,`#994e69`,`#ef8b68`]:[`#92b4c1`,`#c5d7d7`,`#f0e7d3`,`#ffdaaf`,`#ffac71`]).forEach((e,t)=>y.addColorStop(t/4,e)),e.fillStyle=y,e.fillRect(0,0,a,1e3);for(let e=0;e<300;e++)g(l()*a,l()*o,l()*172,.25+l()**4*9,u(`#fff8dc20`,`#f6a5a30a`),-.028);for(let t of[1,-1]){e.save(),e.translate(t>0?0:a,o),e.scale(m*t,m);for(let e=0;e<3;e++){let t=[u(`#e0b195`,`#b46076`),u(`#96a4a0`,`#643e68`),u(`#627f84`,`#343564`)][e];for(let n=-20;n<a*.52/m;){let r=14+l()*49,i=47+l()*64+(2-e)*23;h(n,-i,r,i,t),h(n,-i,r*.23,i,`#192f501c`);for(let e=0;e<5;e++)h(n+l()*(r-6),-i-l()*9,5,10,t);for(let e=-i+5;e<-59;e+=7)for(let t=n+2;t<n+r-3;t+=6){let n=l()>.74;h(t,e,3,3,n?u(`#fff4cb93`,`#ffca7491`):`#1a37552e`)}n+=r-1}}e.restore()}let b=u(`#528896`,`#293665`),x=u(`#b9c7b9`,`#596092`);function ee(e,t,n,r){h(e,t,n,r,b),h(e,t,n*.34,r,x);for(let i=1;i<n;i+=4)h(e+i,t,1,r,`#10245646`);for(let a=2;a<r;a+=5){h(e,t+a,n,.85,`#fbeaba6e`);for(let r=1;r<n-2;r+=4){let n=l()>.76;i&&n&&h(e+r,t+a,2,2,`#ffed99bc`)}}}e.save(),e.translate(a*(s?.115:.307),o),e.scale(m,m);let S=s?347:246;for(let e=-3;e<=3;e++){let t=S-[0,54,89,114][Math.abs(e)]+e*7;ee(e*12,-t,13,t)}h(4,-S-43,2,45,b),h(2,-S-12,5,12,b),g(5,-S-43,1.6,1.6,`#ff4225`),e.restore(),e.save(),e.translate(a*(s?.892:.856),o),e.scale(m,m);let C=s?362:277;e.save(),e.beginPath(),e.moveTo(-29,0),e.lineTo(-38,-C+93),e.quadraticCurveTo(-40,-C+20,15,-C),e.lineTo(29,-C+2),e.lineTo(30,0),e.closePath(),e.clip(),ee(-38,-C,69,C),e.restore(),_(b,5,-23,-C+111,-52,-C+81,-9,-C+79),g(-37,-C+79,27,4,b),g(-37,-C+77,27,3,x),e.restore();function w(e,t,n){for(let r=0;r<n*2;r++){let r=l()*Math.PI*2,a=l()*n,o=d(i?[`#174251`,`#172a44`,`#345357`]:[`#275e4e`,`#5b863c`,`#1a5551`,`#96a63a`]);g(e+a*Math.cos(r),t+a*.69*Math.sin(r),2+n*.18,1+n*.1,o,r)}}function T(t,n,r,i,a,o){e.fillStyle=o,e.font=`900 `+a+`px Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,r,i)}function te(t,n,r,a,o,s){let c=(i?[`#553556`,`#315372`,`#82425c`,`#433a63`,`#3f4961`]:[`#e6a046`,`#69aea3`,`#e78154`,`#f4d599`,`#b3cac2`])[o%5],d=-52-35*a;if(e.save(),e.translate(t,n),h(0,d,r,-d,c),h(0,d,r*.13,-d,`#19254245`),h(2,d-5,r-4,5,c),h(0,d-2,r,2,p),o%3==1){h(10,d-16,25,15,x);for(let e=1;e<5;e++)h(10,d-16+e*3,25,1,b);g(22.5,d-16,12.5,2,x)}else h(r*.21,d-13,1,14,f),h(r*.17,d-11,r*.5,1,f),w(r*.72,d-4,11);for(let e=0;e<a;e++){let t=d+35*e;h(0,t+1,r,5,`#2516294a`);for(let e=0;e<3;e++){let n=7+e*(r-12)/3,i=(r-17)/3;h(n,t+6,i,24,f);let a=l()>.34;if(h(n+1,t+7,i-2,21,a?u(`#406b68`,`#ffb251`):u(`#23494f`,`#272e53`)),h(n+i*.5,t+6,1,24,f),h(n,t+11,i,1,f),e===2&&o%2)for(let e=0;e<9;e++)h(n,t+8+e*2,i,.86,c)}e===a-1&&(h(r-18,t+8,15,9,u(`#f0dcb4`,`#868790`)),g(r-13,t+12.5,3.3,3.3,f),h(r-8,t+10,4,1,f),h(r-8,t+13,4,1,f)),h(-2,t+31,r+4,4,c),h(-2,t+30,r+4,1.4,p),h(1,t+20,r-2,1.3,f);for(let e=1;e<r;e+=4)h(e,t+20,1,11,f);w(7+l()*(r-18),t+25,8)}h(3,-46,r-6,46,f),h(6,-31,r-12,30,u(`#66402a`,`#f19b47`));for(let e=9;e<r-8;e+=8)h(e,-29,2,29,f);let m=[`#cd321d`,`#117879`,`#f2b422`,`#c93422`,`#195477`][o%5];h(-1,-53,r+2,20,m);let _=o%5==2?`#512720`:`#fff0bd`;h(1,-52,r-2,1,_),h(1,-35,r-2,1,_),T(s,r*.5,-42,r-7,14,_),v(r*.5,-42,27,`#ff922852`);for(let e=0;e<12;e++)h(e*r/12,-32,r/12+.2,6,e%2?m:`#ffe1ac`);h(2,-26,r-4,3,`#19163370`),h(5,-10,r*.58,10,f),h(5,-11,r*.58,2,p),h(r-12,-8,8,8,`#bd4722`),w(r-9,-12,7),e.restore()}let E=[`CƠM TẤM`,`CÀ PHÊ`,`HỚT TÓC`,`TIỆM ẢNH`,`SỬA XE`,`BÁNH MÌ`,`HỦ TIẾU`,`TẠP HÓA`,`PHỞ 24`,`IN MÀU`,`NHÀ SÁCH`,`BÚN BÒ`,`MÌ GÕ`,`CHÈ`,`TIỆM MAY`,`SÂM LẠNH`,`CƠM GÀ`,`GIẶT ỦI`,`TRÀ ĐÁ`,`XÔI MẶN`];for(let t of[1,-1]){e.save(),e.translate(t===1?0:a,o),e.scale(m,m);let n=a*.376/m,r=-3;for(let e=0;r<n;e++){let n=[88,79,76,90,65,83,82][e%7],i=(e+(t===1?0:5))%E.length,a=e<3?(t===1?[4,2,3]:[3,4,2])[e]:Math.floor(1+l()*2);if(e===3||e===6){let n=t===1?r:-r-37;h(n,-40,37,35,f),h(n+11,-21,14,14,x),h(n,-43,37,13,`#195692`),T(e===3?`HẺM 33`:`HẺM 77`,n+18,-36,33,8,`#fff7cb`),r+=37}te(t===1?r:-r-n,-6,n,a,i,E[i]),r+=n+1}e.scale(t,1),h(0,-7,n+70,8,f);for(let e=0;e<n;e+=22)h(e,-6,15,2,`#eeaf68`);for(let e of[65,218,411])e>n||(_(f,5,e,-4,e-1,-48,e+5,-75),_(f,2,e,-42,e-16,-62),w(e-8,-70,21),w(e+9,-81,19),w(e+13,-64,16));let i=s?46:59,c=s?-269:-266;h(i,c,5,-c,f);for(let e=0;e<3;e++){let t=c+14+e*12;h(i-11,t,29,3,f);for(let e=0;e<4;e++)h(i-10+e*8,t-4,3,5,f)}for(let t=0;t<10;t++){let n=c+16+t*5+l()*15;e.strokeStyle=f,e.lineWidth=t%4==0?2.1:.86,e.beginPath(),e.moveTo(-8,n-32+l()*49),e.lineTo(i+1,n),e.quadraticCurveTo(135,n+54+l()*53,332,-106+l()*16),e.stroke()}if(h(i-5,-156,14,26,f),h(i-4,-155,12,22,x),_(f,3,i,-91,i+18,-114,i+40,-114),g(i+41,-113,10,3,f),g(i+41,-111,7,1.8,p),v(i+41,-111,27,`#ffb52abb`),t===1){e.save(),e.translate(148,-157),e.rotate(.12),h(-2,0,2,44,f),h(0,0,35,23,`#da2419`),e.beginPath();for(let t=0;t<10;t++){let n=t%2?2.9:7,r=t*Math.PI/5;e.lineTo(17.5+n*Math.sin(r),11.5-n*Math.cos(r))}e.fillStyle=`#ffdc37`,e.fill(),e.restore()}e.restore()}h(0,o-3,a,3,f)}function ce(){let e=document.createElement(`canvas`);e.width=384,e.height=288;let t=e.getContext(`2d`);t.scale(3,3);let n=`#152434`,r=`#f44621`,i=`#ffdf94`;function a(e,n){t.fillStyle=n,t.fill(new Path2D(e))}function o(e,n,r){t.lineWidth=r,t.strokeStyle=n,t.stroke(new Path2D(e))}function c(e,n,r,i){t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()}t.lineCap=`round`;for(let e of[30,96])c(e,75,15,n),c(e,75,10,`#a9bcbc`),c(e,75,8,n),c(e,75,3,i);o(`M96 75 L84 39 L77 39`,n,5),a(`M11 70 Q12 50 29 48 H55 L68 68 Q88 64 78 40 L90 41 Q98 61 75 76 H53 L39 68 Z`,r),a(`M15 48 L56 47 Q69 57 53 57 H24 Q14 56 15 48`,n),o(`M24 61L43 62 M30 75L51 71`,i,2),o(`M83 41L82 29`,n,2),c(82,29,3,n),c(91,42,6,n),c(93,42,4,`#fff4ab`),a(`M76 68 Q94 47 113 66 Q95 60 76 68`,r),a(`M16 57 L8 59 L8 50 L19 53Z`,`#ff3119`),o(`M43 48 L65 51 L61 69 L70 70`,n,8),a(`M33 45 Q34 21 49 19 Q60 17 59 48Z`,`#107c79`),o(`M51 26 L60 40 L78 40`,n,6),o(`M51 26 L60 38 L71 39`,`#107c79`,6),c(53,16,9,n),a(`M40 16 Q42 -4 61 6 L67 13Z`,i),o(`M48 22 Q34 25 16 18`,`#ff5a2b`,3);let l=new S(e);return l.generateMipmaps=!1,l.minFilter=s,l}function le(){function e(){let e=new S(document.createElement(`canvas`));return e.colorSpace=t,e.generateMipmaps=!1,e.minFilter=s,e}let n=e(),r=e();return{texture:n,nightMap:r,resize:function(e,t,i){for(let a of[n,r]){let n=a.image;n.width=e,n.height=t,A(n.getContext(`2d`),e,t,i,a===r),a.needsUpdate=!0}}}}function ue(){let t=new r(1,1,{samples:2}),n=new e,a=new b,o={back:{value:0},traffic:{value:ce()},picture:{value:t.texture},memory:{value:null},amount:{value:0},roll:{value:0},speed:{value:0},pivot:{value:.5},shore:{value:.27},time:{value:0},storm:{value:0},aspect:{value:1}},s=new i({uniforms:o,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
   varying vec2 v;
   uniform sampler2D picture,memory;
   uniform sampler2D traffic;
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
     float span=min(aspect*.394,.422);
     float bowl=length(vec2(ground.x/span,(s-.305)/.33));
     float patches=noise(ground*vec2(4.7,25.)+17.)-.68-.64*s;
     float sidePool=length(vec2((abs(uv.x-.5)-.413)/.087,(s-.158-sign(ground.x)*.038)/.082));
     float edge=max(max(.83-bowl*.83,patches*1.6),.47*(1.-sidePool))+grain*.46;
     pool=smoothstep(-.024,.024,edge);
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
     vec3 asphalt=mix(vec3(.23,.265,.30),vec3(.026,.048,.071),smoothstep(0.,.76,s));
     float wet=mix(.13,.74,pool)*(1.-smoothstep(.20,.79,s));
     col=mix(asphalt,col,wet);
     col+=max(0.,wave)*.073+pool*vec3(.024,.044,.058);
     float stripe=fract((uv.x-.5)*aspect/(.105+d)*1.31);
     float lane=(1.-smoothstep(.002,.004,abs(d-.036)))*step(.33,stripe);
     float cross=step(.071,d)*step(d,.118)*step(.4,fract((uv.x-.5)*aspect/(.14+d)*3.2))*smoothstep(.25,.38,abs(uv.x-.5));
     col=mix(col,vec3(1.,.78,.43),lane*(.71+wave*.23)*(1.-.82*pool));
     col=mix(col,vec3(.88,.88,.78),cross*(.31+wave*.11)*(1.-.69*pool));
    }
    if(d>0. && amount>.001){
     vec2 q=vec2((uv.x-.5)*aspect/min(.69,aspect*.83)+.5+wave*.014, s/(aspect>1.?.61:.494)+wave*.085);
     vec4 shadow=texture2D(memory,clamp(q,0.,1.));
     float mask=smoothstep(.0,.06,q.x)*smoothstep(.0,.06,1.-q.x)*smoothstep(.0,.08,1.-q.y);
     col=mix(col,pow(shadow.rgb,vec3(.4545)),amount*shadow.a*mask*pool);
    }
    float streetFade=1.-smoothstep(.36,.76,s);
    col+=streetFade*vec3(.78,.88,.96)*(pool*rings.x*.56+rim*.17);
    // Two lanes, each with its own pace and a short reflection on wet asphalt.
    for(int i=0;i<2;i++){
      float dir=i==0?1.:-1.;
      float size=min(.158,(i==0?.071:.094)/aspect);
      float car=fract((i==0?.18:.77)+dir*time*(i==0?.069:.093))*1.36-.18;
      float roadY=i==0?.02:.054;
      vec2 q=vec2(.5+(uv.x-car)*dir/size,.065+(roadY-d)/(size*aspect*.75));
      float reflection=step(q.y,.065);
      if(reflection>.5){q.y=.13-q.y*1.38;q.x+=wave*.09;}
      if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
       vec4 bike=texture2D(traffic,q);
       vec3 color=i==0?bike.rgb:mix(bike.rgb,bike.bgr,.69);
       float opacity=mix(1.,.065+.42*pool,reflection);
       col=mix(col,color,bike.a*opacity);
       col+=opacity*back*vec3(.94,.77,.38)*exp(-length(q-vec2(.73,.56))*14.);
      }
    }
    col*=1.-.135*dot(v-.5,v-.5);
    col=mix(col,col*vec3(1.,.68,.53),storm*.56);
    float turn=1.-smoothstep(.0,1.,(ca+.95)*.57);
    float inFlight=min(1.,turn+abs(sa)*1.6);
    col=mix(col,mix(vec3(.901,.778,.657),vec3(.16,.13,.27),back),smoothstep(0.,.12,outside));
    float roof=aspect>1.?smoothstep(.69,.95,v.y):smoothstep(.66,.84,v.y);
    float base=aspect>1.?1.-smoothstep(.09,.305,v.y):1.-smoothstep(.09,.214,v.y);
    float sides=aspect>1.?smoothstep(.178,.258,abs(v.x-.5))*(1.-smoothstep(.55,.8,abs(v.y-.5))):0.;
    col=mix(col,mix(vec3(.96,.865,.736),vec3(.16,.13,.27),back),max(roof,.94*sides*abs(sa))*inFlight*.96);
    col=mix(col,vec3(.063,.062,.07),base*inFlight);
    vec2 xy=v*asp;
    float rain=.42*drizzle(xy,.62,.042,8.)+.54*drizzle(xy,.87,.074,73.);
    vec3 drop=mix(vec3(.93,.97,1.),vec3(.38,.52,.61),smoothstep(.61,.81,dot(col,vec3(.26,.64,.1))));
    col=mix(col,drop,rain*smoothstep(.105,.33,v.y));
    col+=.05*(hash(gl_FragCoord.xy)-.5)+.017*(hash(floor(gl_FragCoord.xy/2.))-.5);
    gl_FragColor=vec4(col,1.);
   }`});return n.add(new w(new T(2,2),s)),{target:t,scene:n,camera:a,uniforms:o}}var{sin:j,cos:M,PI:N}=Math,P=(e,t,n)=>e+(t-e)*n,F=e=>Math.max(0,Math.min(1,e)),I=(e,t,n)=>{let r=F((n-e)/(t-e));return r*r*(3-2*r)},L=e=>{let t=j(e*212.53+39.942)*4175.4;return t-Math.floor(t)};function de(e,t,n){return e.map((e,r)=>P(e,t[r],n))}var et=[{x:-1.76,h:1.89,z:.51,w:1.32,label:`CÀ PHÊ`,color:`#bf3b20`},{x:0,h:2.34,z:.62,w:2.2,label:`TIỆM ẢNH`,color:`#ac281a`},{x:1.76,h:2.065,z:.47,w:1.32,label:`IN MÀU`,color:`#116564`}],tt=[],nt=[],rt=[6,7,9,7,6];for(let e=0;e<9;e++)for(let t=0;t<5;t++)e>=rt[t]||e<2&&t===2||(nt.push(t),tt.push([(t-2)*.92,.31+.62*e,0,.921,.621,1.03+t%2*.08,0,0,0]));function it(e){let t=2.39996*e+.76,n=1.38+Math.sqrt((e+.5)/33)*1.68,r=.42+1.15*L(e+68);return[M(t)*n,j(t)*n*.92+3.14,2.1*j(e*1.55),r,r*.74,.28+L(e)*.44,e*.64%3-1.5,e%4-2,j(e)*1.29]}function at(r,s,_,b){let S=new y({canvas:r,powerPreference:`high-performance`,alpha:!1});S.setPixelRatio(1);let re=new e,D=new a(-5,5,5,-5,.1,100);D.position.z=30;let ae=le(),A=ue(),ce={value:new h},at=new w(new T(2,2),new i({depthWrite:!1,depthTest:!1,uniforms:{paper:{value:ae.texture},nightMap:{value:ae.nightMap},tint:ce,clock:{value:0},returning:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v;
  uniform vec2 tint;
  uniform float clock,returning;
  uniform sampler2D paper,nightMap;
  float rand(vec2 c){return fract(sin(dot(c,vec2(34.35,94.7)))*983.11);}
  void main(){
    vec3 ink=texture2D(paper,v).rgb;
    float lum=dot(ink,vec3(.26,.66,.08));
    float high=smoothstep(.34,1.,v.y);
    vec3 blue=mix(vec3(.88,.967,1.06),vec3(.415,.673,.965),high);
    vec3 rose=mix(vec3(1.19,.76,.53),vec3(1.16,.53,.59),high);
    vec3 color=mix(ink,lum*(tint.x*blue+tint.y*rose),.65*(tint.x+tint.y));
    color=mix(color,texture2D(nightMap,v).rgb,returning);
    vec2 cell=v*vec2(59.,43.);
    float k=rand(floor(cell));
    vec2 star=fract(cell)-vec2(.21+.58*fract(k*9.3),.2+.6*fract(k*5.1));
    float glint=(1.-smoothstep(.005,.09,length(star)))*step(.896,k);
    color+=vec3(1.,.94,.71)*glint*(.16+.08*sin(clock*1.23+k*36.))*max(tint.x,returning)*high;
    gl_FragColor=vec4(color,1.);
  }`}));at.renderOrder=-1e3,at.frustumCulled=!1,re.add(at);let R=new x,z=new x;re.add(R),R.add(z);let ot=new w(new u(1,144),new i({uniforms:{tint:ce,returning:at.material.uniforms.returning},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform vec2 tint;uniform float returning;
   void main(){
    float h=.55-.48*p.y;
    vec3 red=mix(vec3(.71,.026,.006),vec3(1.,.17,.017),h);
    vec3 moon=mix(vec3(1.,.947,.75),vec3(.96,.604,.203),h);
    vec3 dusk=mix(vec3(.28,.015,.066),vec3(.989,.062,.12),h);
    vec3 base=red*(1.-tint.x-tint.y)+moon*tint.x+dusk*tint.y;
    base=mix(base,vec3(1.,.73,.36),returning*.88);
    float r=length(p),a=atan(p.y,p.x);
    float band=abs(r-.873);
    float saw=abs(fract(a*12.7324)-.5);
    float ornament=(1.-smoothstep(.006,.013,abs(band-.05)))+
       (1.-smoothstep(.004,.013,abs(r-.831-.164*saw)))+
       (1.-smoothstep(.002,.008,abs(r-.955)));
    float ray=1.-smoothstep(.0,.012,r-.28-.91*abs(fract(a*2.22817)-.5));
    gl_FragColor=vec4(mix(base,mix(vec3(1.,.62,.12),vec3(.57,.23,.05),returning),.145*ornament+.063*ray),1.);
   }`})),st=new w(new u(1,128),new E({color:1775897}));R.add(ot,st);let ct=new l({color:2368034}),lt=new E({color:0xf33217}),ut=new E({color:0xffeabb}),B=new ee(1,1,1),dt=new g,en=ne.map((e,n)=>{var r,i,a;let o=new x;z.add(o);let s=dt.load(e.thumbnail,()=>{q=!0});s.colorSpace=t,s.anisotropy=4;let c=ie(s,n),l=new w(B,c.material);o.add(l);let u=[3,7,10,12,16,19,22,27,30].includes(n)?O(n):null;return u&&(u.position.set(n%2?.305:-.305,-.23,.535),o.add(u)),l.userData.id=n,{group:o,body:l,start:(r=n%11,i=et[r<3?0:r<8?1:2],a=i.h/3,[(r-5)*.44,(Math.floor(n/11)+.5)*a-1.13,0,.441,a+.001,i.z*2,0,0,0]),fall:it(n),window:c,planter:u}});re.add(new v(0xfff7ef,0xbba69c,1.55));let tn=new d(0xffedd3,2.38);tn.position.set(-6,9,5),re.add(tn);let nn=new d(0xffc899,2.05);nn.position.set(2,5,-6),re.add(nn);let V=new x;z.add(V);function H(e,t,n,r,i,a,o,s){let c=new w(B,t);return c.scale.set(a,o,s),c.position.set(n,r,i),e.add(c),c}H(V,ct,0,.67,0,.79,1.34,.16),H(V,ut,0,.655,.09,.65,1.25,.014);let rn=new x;rn.position.set(-.332,0,.109),V.add(rn),H(rn,lt,.334,.648,0,.668,1.296,.042),H(rn,ct,.579,.61,.03,.036,.046,.05);let an=new T(1,1,195,1),on=new w(an,new E({color:0xff2911,side:2}));on.frustumCulled=!1,R.add(on);let sn=new c,cn=new m(new Float32Array(504),3);sn.setAttribute(`position`,cn);let ln=new w(sn,new E({color:2170394,side:2}));ln.frustumCulled=!1,R.add(ln);let un=new f(B,ct,182),U=new te;un.frustumCulled=!1,z.add(un);let dn=new o,W=new h,er=0,tr=1,G=!1,K=0,q=!0,J=1,nr=1,rr=0,ir=0,ar=0,or=0,sr=!1,Y=0,cr=-1,lr=0,ur=0;function dr(){lr=r.clientWidth,ur=r.clientHeight,J=lr/ur,nr=J<=1?Math.min(.685,J*1.345):Math.min(1,J*.595);let e=J<=1?.792:.736;R.scale.setScalar(nr),R.position.y=5-e*10,A.uniforms.shore.value=1-e,A.uniforms.aspect.value=J;let t=Math.min(devicePixelRatio,1.8,Math.sqrt(246e4/(lr*ur))),n=Math.round(lr*t),i=Math.round(ur*t);S.setSize(n,i,!1),A.target.setSize(n,i),D.left=-J*5,D.right=J*5,D.updateProjectionMatrix(),ae.resize(n,i,e),q=!0}dr(),addEventListener(`resize`,dr);let ei=se(en.map(e=>e.window.material),nt);A.uniforms.memory.value=ei.texture;let X=C(),ti=C(0xfff1d3);z.add(X.root),R.add(ti.root);let ni=en.slice(0,7).map((e,t)=>ie(e.window.material.uniforms.photo.value,t,!0)),ri=Array.from({length:2},()=>Array.from({length:7},(e,t)=>{let n=new w(B,ni[t].material);return z.add(n),n})),Z=new x;z.add(Z);let ii=new E({color:1205343}),ai=new l({color:0xffb06b,metalness:.26,roughness:.31}),oi=new x;z.add(oi);for(let[e,t]of et.entries()){let n=oe(t.w,t.label,t.color);n.position.set(t.x,-1.13+t.h/3-.138,t.z+.034),Z.add(n),H(Z,ii,t.x,t.h-1.114,0,t.w+.052,.055,t.z*2+.077),H(Z,ai,t.x,t.h-1.091,0,t.w+.07,.018,t.z*2+.081);for(let e=1;e<3;e++)H(Z,ii,t.x,-1.13+t.h*e/3,t.z+.041,t.w+.014,.033,.082);if(e!==1){let n=k(t.w,e);n.position.set(t.x,t.h-.83,t.z*.64),Z.add(n)}}for(let e=0;e<5;e++){let t=(e-2)*.92,n=rt[e]*.62;if(H(oi,ii,t,n+.01,0,.965,.065,1.15),e===0||e===4){let r=k(.94,e);r.position.set(t,n+.295,.475),oi.add(r)}}let si=new T(1,1,320,1),ci=new w(si,new E({color:0xd61d0c,side:2}));ci.frustumCulled=!1,R.add(ci);let li=new f(new p(1,1),ai,33);li.frustumCulled=!1,R.add(li);function ui(e,t,r){if(ci.visible=li.visible=t>.002,!ci.visible)return;let i=si.getAttribute(`position`),a=(i,a)=>{let o=3.12*j(i),s=1.73*M(i)-2.21*Math.exp(-o*o*1.75),c=1.79+.93*j(2*i)+.125*o+.17*j(3*i+e*.81);return new n(o*t,r+t*(c+a),s*t)};for(let t=0;t<=320;t++){let n=2*N*t/320,r=.018+.018*(1+j(3*n-e*.97)),o=a(n,-r),s=a(n,r);i.setXYZ(t,...o.toArray()),i.setXYZ(t+321,...s.toArray())}i.needsUpdate=!0;for(let n=0;n<33;n++){let r=2*N*n/33+e*.23;U.position.copy(a(r,.025)),U.scale.setScalar(t*(.022+.038*(.5+.5*j(r*3+e)))),U.updateMatrix(),li.setMatrixAt(n,U.matrix)}li.instanceMatrix.needsUpdate=!0}let di=0,ea=0,ta=0,na=0,Q=0,ra=0,ia=0,aa=0,oa=0;function sa(){let e=er,t=I(.817,.973,e),r=(di%3+3)%3,i=e=>P(Number(r===e),Number((r+1)%3===e),t);ce.value.set(i(1),i(2)),at.material.uniforms.clock.value=K,at.material.uniforms.returning.value=Q,A.uniforms.back.value=Q;let a=e>.87?e-1:e,o=I(.782,.877,e),s=I(-.105,-.023,a),c=I(.005,.079,a),l=s*(1-c),u=l*(1-Y),d=I(.966,1,l)*(1-Y),f=P(1.193,-1.135,c),p=I(.646,.719,e),m=Math.max(p*(1-o),Y),h=P(tr,Math.round(tr),ea),g=h%1,_=g*g*(3-2*g),v=Math.floor(h)+_,y=I(.306,.36,e)*(1-I(.44,.496,e)),b=I(.47,.583,e)*(1-p),x=(or*.32+j(K*1.76)*.16)*b,ee=.47,C=1.96,w=2.67+.96*b,T=Math.min(w,v*ee),te=ir*(1-Y)+.07*or*(1-o*(1-l)),E=(1-o)*(.034*ta*j(K*8.1)+x*.19);z.rotation.set(P(.118*(1-o),.066,u),te-.083*u,E*(1-u),`XYZ`),Z.visible=d>.001,Z.position.y=f,Z.children.forEach(e=>e.scale.y=Math.max(.001,d)*(e.userData.fullHeight??=e.scale.y));let ne=I(.86,.885,e)*(1-I(.894,.913,e))*(1-Y);oi.visible=ne>.001,oi.children.forEach(e=>e.scale.y=Math.max(.001,ne)*(e.userData.fullHeight??=e.scale.y)),ui(aa,u,f);let ie=I(.08,.5,e),ae=P(P(2.33+ie*.17,2.23,o),2.07,l);ot.scale.setScalar(ae+.14*m),ot.position.set(P(P(.12,-.23,ie),.16,l),P(P(3.48,4.12,o),4.26,l),-9),st.position.copy(ot.position),st.position.z+=.04,st.scale.setScalar(ot.scale.x*(.04+.91*m)),st.visible=m>.003;function oe(e){let t=(e-v)*.447-.23,n=M(t)*C,r=T+(e-v)*ee,i=(ta*.13*j(K*11+e*5)+x*.29)*Math.max(0,Math.min(1,v-e)),a=e>=18&&e<=23?y*.37*j((e-17)*N/7):0;return[j(t)*C+i+a,r-.235+.303,n,1.02,.47,1.01,0,t,0]}for(let t=0;t<33;t++){let{start:n,fall:r,group:i,window:s,planter:c}=en[t],l=t+1,u=I(-.977,-.48-Q*.138,h-l),d=1-u,m=oe(l);m[1]-=d*(.82+Math.max(0,.88*(1-ie))),m[6]+=d*.54,m[8]+=d*.22,l===1&&(m[1]+=j(u*N)*.15);let g=[...r];g[1]+=.14*j(K*.84+t*6.2),g[6]+=.22*j(K+t)+p*.3*(1-o),g[7]+=.19*M(K*.63+t);let _=I(.641+(32-t)*95e-5,.73+(32-t)*44e-5,e),y=I(.774+Math.floor(t/5)*.007,.836+Math.floor(t/5)*.007,e),b=de(de(m,g,_),tt[t],y),x=I(-.105+L(t)*.021,-.03+L(t)*.01,a)*(1-I(.012+L(t)*.021,.064+L(t)*.014,a)),S=[...n];if(S[1]+=f,a>=0&&a<.08){let e=1-x;b[0]=S[0]+j(t+e*N)*1.47,b[1]=-2-L(t),b[2]=1.34*M(t+e*N),b[7]=j(t)*1.46,b[8]=M(t)*.6}b=de(b,S,x),b[2]+=j(N*x)*.73*L(t+32),b=de(b,g,Y);let C=P(P(u*I(-1.18,-.36,T+(l-v)*ee),1,x),1,Math.max(Y,_));cr===t&&!G&&(C*=1.025),i.visible=C>.005,s.shop.value=x*(1-Y),s.update(b[3],b[4],nt[t],y*(1-Y),Q,+(cr===t)),i.visible&&(i.position.set(b[0],b[1],b[2]),i.scale.set(b[3]*C,b[4]*C,b[5]*C),i.rotation.set(b[6],b[7],b[8]),c&&(c.visible=cr!==t,c.scale.set(.96+x*.32,1.32-x*.51,1),c.material.color.setScalar(1-.46*Q)))}y>.001&&ni.forEach(e=>e.update(1,1,0,0,Q,0)),ri.forEach((e,t)=>e.forEach((e,r)=>{let i=t?1:-1,a=y*(1-Y);e.visible=a>.01;let o=r*.49;e.position.set(i*(1.76+.84*M(o)),1.18+.545*r,i*(1.7*j(o)-.32)),e.scale.set(.97*a,.32*a,.87*a),e.rotation.set(.08*j(K+r),i*o,i*.1);let s=I(.38,.98,Math.abs(j(te))),c=(j(te)>0?1:-1)===i;if(c){let t=oe(v+r+1);e.position.lerp(new n(t[0],t[1]+.112,t[2]),s),e.rotation.y=P(e.rotation.y,t[7],s),e.rotation.x*=1-s,e.rotation.z*=1-s}e.material=c&&s>.91?ut:ni[(r+t)%7].material}));let O=oe(Math.floor(h)),k=oe(Math.floor(h)+1),se=new n(P(O[0],k[0],_),P(O[1],k[1],_)+.235,P(O[2],k[2],_)),le=P(-.23,Math.atan2(O[2]-k[2],k[0]-O[0]),j(N*_)**2),ue=Math.hypot(k[0]-O[0],k[2]-O[2]),F=I(.566,.6,e)*(1-I(.65,.705,e)),et=I(.61,.65,e),rt=(F+o*(1-l))*(1-Y);V.visible=rt>.003,V.scale.setScalar(rt*(1+.12*F-.06*o)),V.position.set(P(.35,.65,F)*(1-o),(T+.303)*F,.64*o+1.81*F+.08),V.rotation.y=F*-.32,rn.rotation.y=-.13-1.32*o-1.34*et*(1-o)+.054*j(K*.79);let it=I(.648,.69,e),ct=(1-it+o)*(1-Y),lt=ea*(1-l)*(1-o)*I(.94,1.2,h)*(1-I(.583,.615,e)),B=P(1.04-.176*ie-.105*o,1.04,l);X.root.visible=ct>.002,X.root.position.copy(se),X.root.position.x+=et*(1-o)*1.03,X.root.position.y-=it*(1-o)*1.94,X.root.position.lerp(new n(.076,.011,1.21),o);let dt=I(-.067,.054,a);X.root.position.lerp(new n(-1.06+dt*1.57,f+1.255,.05),l),X.root.rotation.y=P(le*(1-o)+o*.41,.21,l)-N*Q,X.root.rotation.z=-it*(1-o)*1.4,X.root.scale.setScalar(ct*B);let tn=l>.001,nn=et>0&&et<1,H=tn?dt*4:nn?et*3:h,sn=tn?.392:nn?.343/B:h>=33?0:ue/B,ln=tn||nn?.02:h>4&&Math.floor(h)%5==0?.235:.082;X.pose(K,H,sn,tn||nn?0:ee/B,lt,it*(1-o),ia+or,Q,ln);let dn=Math.max(it*(1-o),Y);if(ti.root.visible=on.visible=dn>.003,ti.root.visible){ti.root.scale.setScalar(1.09*dn),ti.root.rotation.y=-N*Q,ti.root.rotation.z=-.4-.38*M(K*.9)+or*.6,ti.root.position.set(-.2+or*.36,2.86+.24*j(K*1.32)-.43*j(I(.65,.784,e)*N*2),3.52),ti.pose(K,0,0,0,0,1,ia);let t=an.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=e%196/195,r=n*12.06+K*.32,i=dn*(.62+2.59*n),a=(e<196?.035:-.035)*(1-n)*dn;t.setXYZ(e,M(r)*i,3.34+j(r)*i*.83+a+.19*j(K*1.8+n*18),3.08*M(r*.7))}t.needsUpdate=!0}for(let e=0;e<28;e++){let t=e/28,n=.035+L(e)*.092,r=(t-.5)*8.4+.29*j(K*.41+e*.4),i=5.87+.56*j(t*5.6)+L(e*5)*.72+.14*M(K*.55+e),a=.52*j(e+K*(3+L(e)*2)+ia)+.34;for(let t=0;t<2;t++){let o=t===0?-1:1,s=e*6+t*3;cn.setXYZ(s,r,i,-1),cn.setXYZ(s+1,r+o*n,i+n*(a+o*.29),-1),cn.setXYZ(s+2,r+o*n*.37,i+n*(.32+o*.12+a*.57),-1)}}cn.needsUpdate=!0;for(let e=0;e<un.count;e++){let t=e*2.39+.065*K+ia*.12,n=.9+1.75*L(e+98)+m*.75,r=L(e*2)*5.6,i=(.009+.072*L(e)**3)*((1-l)*(1-o)*(1-.68*(1-ie))+m*.36);U.position.set(M(t)*n,r+j(K*.8+e)*.11,j(t)*n),U.rotation.set(e,K*.35+e,t),U.scale.setScalar(i),U.updateMatrix(),un.setMatrixAt(e,U.matrix)}un.visible=o<.999||Y>.001,un.instanceMatrix.needsUpdate=!0;let W=I(.682,.74,e)+I(.758,.824,e);A.uniforms.roll.value=G?0:N*W,A.uniforms.pivot.value=1-(.5-R.position.y/10)+3.45*nr/10,A.uniforms.speed.value=ta,A.uniforms.amount.value=(1-l)*(1-p)*(1-Y)*.93,A.uniforms.amount.value>.001&&ei.paint(S,e,K,Q),A.uniforms.time.value=K,A.uniforms.storm.value=m,S.setRenderTarget(A.target),S.render(re,D),S.setRenderTarget(null),S.render(A.scene,A.camera)}let ca=document.getElementById(`tip`),$=document.getElementById(`burst`),la=en.map(e=>e.body);function ua(e){W.set(e.clientX/lr*2-1,1-e.clientY/ur*2);let t=A.uniforms.pivot.value*2-1;return W.x*=J,W.rotateAround(new h(0,t),-A.uniforms.roll.value),W.x/=J,W.y<A.uniforms.shore.value*2-1||Math.abs(W.x)>1||W.y>1?-1:(dn.setFromCamera(W,D),dn.intersectObjects(la,!1).find(e=>e.object.parent?.visible)?.object.userData.id??-1)}let da=!1,eo=0,to=0,no=0,ro=0;r.onpointerdown=e=>{eo=e.clientX,to=e.clientY,no=rr,da=!0,ro=0,r.setPointerCapture(e.pointerId),ca.hidden=!0},r.onpointermove=e=>{if(da){(ro=Math.max(ro,Math.hypot(e.clientX-eo,e.clientY-to)))>4&&(rr=no+(e.clientX-eo)*6/lr,q=!0,cr=-1,r.style.cursor=`grabbing`);return}if(e.pointerType===`touch`)return;ia=F(ia+Math.abs(e.movementX)*.009),ar=e.clientX/lr*2-1;let t=ua(e);t!==cr&&(q=!0,cr=t),r.style.cursor=t<0?`grab`:`pointer`,ca.hidden=t<0,t>=0&&(b(t),ca.textContent=s[t],ca.style.left=Math.max(0,Math.min(lr-ca.offsetWidth-8,e.clientX+18))+`px`,ca.style.top=e.clientY+15+`px`)},r.onpointerup=e=>{if(da&&ro<6&&Math.hypot(e.clientX-eo,e.clientY-to)<6){let t=ua(e);t>=0&&(b(t),_(t,e.clientX,e.clientY))}da=!1,r.style.cursor=`grab`},r.onpointercancel=()=>{da=!1},r.onpointerleave=()=>{cr=-1,ca.hidden=!0,ar=0,q=!0},r.onkeydown=e=>{(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(rr+=e.key===`ArrowRight`?.48:-.48,e.preventDefault(),q=!0),e.key===`Enter`&&document.getElementById(`current`).click()};function io(e){sr!==e&&(sr=e,q=!0,e&&window.dispatchEvent(new Event(`unravel`)),$.setAttribute(`aria-pressed`,String(sr)),$.querySelector(`span`).textContent=sr?`Thả để dựng lại`:`Giữ để buông`)}$.onpointerdown=e=>{$.setPointerCapture(e.pointerId),io(!0)},$.onlostpointercapture=$.onpointercancel=$.onpointerup=()=>io(!1),$.onkeydown=e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),io(!0))},$.onkeyup=$.onblur=()=>io(!1),$.oncontextmenu=e=>e.preventDefault(),addEventListener(`blur`,()=>io(!1));let ao=0;function oo(e){requestAnimationFrame(oo);let t=Math.min(.075,(e-ao)/1e3);if(document.querySelector(`dialog[open]`)||!q&&(G||t<.03))return;ao=e,K=G?0:K+t;let n=G?1:1-Math.exp(-t*9);ir=P(ir,rr,n),or=P(or,ar,n*.65),Y=P(Y,+!!sr,G?1:1-Math.exp(-t*5)),Math.abs(Y-Number(sr))<5e-4&&(Y=Number(sr));let r=G?0:I(1.6,2.63,K-oa);ea=P(ea,r,1-Math.exp(-t*13)),ra=G?na:F(ra+Math.sign(na-ra)*t/.235),Q=I(0,1,ra),aa+=t*(1-2*Q),G&&(aa=0),ta*=Math.exp(-t*3.6),ia*=Math.exp(-t*2.7),q=!1,sa()}return requestAnimationFrame(oo),(e,t,n,r,i,a)=>{na=+(a<0),Math.abs(r)>1e-8&&(n||(ta=Math.min(1,ta+Math.max(0,Math.abs(r)-8e-4)*4.5)),oa=K,cr=-1,ca.hidden=!0,rr*=Math.exp(-Math.abs(r)*(e>.31&&e<.465?3:22))),di=i,er=e,tr=t,G=n,q=!0}}export{at as mount};