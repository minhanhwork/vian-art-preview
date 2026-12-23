import{A as e,C as t,D as n,F as r,I as i,M as a,O as o,P as s,S as c,T as l,_ as u,a as d,b as f,c as p,d as m,f as h,g,h as _,i as v,j as y,k as b,m as x,n as ee,o as S,r as C,s as w,t as T,v as te,w as E,x as D,y as ne}from"./person-D33q6kIc.js";import{n as re,t as O}from"./index-DeApz_l6.js";function k(){let t=new e,r=new l(-4,4,2.6,0,.1,25);r.position.z=10;let a=new i(704,228),o=T(0xfff2ce);t.add(o.root);let s=[],u=new C(.82,.303,.1);for(let e=0;e<7;e++){let n=Math.min(5,7-e);for(let r=0;r<n;r++){if(e<2&&r===2)continue;let i=new D(u,new c({color:e>4?0xb94723:(e+r)%2?3680544:4797738}));i.position.set((r-(n-1)*.5)*.873,.245+.34*e,0),i.add(new ne(new h(u),new te({color:0xe5ae75}))),s.push(i),t.add(i)}}let d=new D(new n(.72,.71),new c({color:0xa62913}));return d.position.set(0,.405,.01),t.add(d),{paint:function(e,n,i,c){let l=O(n),u=Math.min(1,l/31);s.forEach((e,t)=>{e.scale.setScalar(Math.max(1e-4,Math.min(1,u*s.length-t)))}),d.visible=l>26,o.root.position.set(Math.sin(l*.31)*.27-(1-u)*2.35,.04,.55),o.root.scale.setScalar(1.29-.28*u),o.root.rotation.y=.52*Math.sin(l*.32)-Math.PI*c,o.pose(i,l*.61,.28,.022,Math.min(1,Math.max(0,(l-25)/7)),0,.4,c),e.setClearColor(0,0),e.setRenderTarget(a),e.render(t,r),e.setClearColor(0,1)},texture:a.texture}}function ie(e,t,n,r,i){let a=1e3*t/n,o=1e3*r,s=a<=1e3;e.setTransform(n/1e3,0,0,n/1e3,0,0);let c=127,l=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296,u=(e,t)=>i?t:e,d=e=>e[Math.floor(l()*e.length)],f=u(`#193742`,`#101634`),p=u(`#ffe7a8`,`#ffd36c`),m=s?Math.min(.76,a/730):Math.min(1,a/1420);function h(t,n,r,i,a){e.fillStyle=a,e.fillRect(t,n,r,i)}function g(t,n,r,i,a,o=0){e.beginPath(),e.ellipse(t,n,r,i,o,0,2*Math.PI),e.fillStyle=a,e.fill()}function _(t,n,...r){e.strokeStyle=t,e.lineWidth=n,e.beginPath(),e.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()}function v(t,n,r,a){if(!i)return;let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,a),o.addColorStop(1,`transparent`),e.fillStyle=o,e.fillRect(t-r,n-r,r*2,r*2)}let y=e.createLinearGradient(0,0,0,o);(i?[`#132442`,`#29345b`,`#53476c`,`#994e69`,`#ef8b68`]:[`#92b4c1`,`#c5d7d7`,`#f0e7d3`,`#ffdaaf`,`#ffac71`]).forEach((e,t)=>y.addColorStop(t/4,e)),e.fillStyle=y,e.fillRect(0,0,a,1e3);for(let e=0;e<300;e++)g(l()*a,l()*o,l()*172,.25+l()**4*9,u(`#fff8dc20`,`#f6a5a30a`),-.028);for(let t of[1,-1]){e.save(),e.translate(t>0?0:a,o),e.scale(m*t,m);for(let e=0;e<3;e++){let t=[u(`#e0b195`,`#b46076`),u(`#96a4a0`,`#643e68`),u(`#627f84`,`#343564`)][e];for(let n=-20;n<a*.52/m;){let r=14+l()*49,i=47+l()*64+(2-e)*23;h(n,-i,r,i,t),h(n,-i,r*.23,i,`#192f501c`);for(let e=0;e<5;e++)h(n+l()*(r-6),-i-l()*9,5,10,t);for(let e=-i+5;e<-59;e+=7)for(let t=n+2;t<n+r-3;t+=6){let n=l()>.74;h(t,e,3,3,n?u(`#fff4cb93`,`#ffca7491`):`#1a37552e`)}n+=r-1}}e.restore()}let b=u(`#528896`,`#293665`),x=u(`#b9c7b9`,`#596092`);function ee(e,t,n,r){h(e,t,n,r,b),h(e,t,n*.34,r,x);for(let i=1;i<n;i+=4)h(e+i,t,1,r,`#10245646`);for(let a=2;a<r;a+=5){h(e,t+a,n,.85,`#fbeaba6e`);for(let r=1;r<n-2;r+=4){let n=l()>.76;i&&n&&h(e+r,t+a,2,2,`#ffed99bc`)}}}e.save(),e.translate(a*(s?.115:.307),o),e.scale(m,m);let S=s?347:246;for(let e=-3;e<=3;e++){let t=S-[0,54,89,114][Math.abs(e)]+e*7;ee(e*12,-t,13,t)}h(4,-S-43,2,45,b),h(2,-S-12,5,12,b),g(5,-S-43,1.6,1.6,`#ff4225`),e.restore(),e.save(),e.translate(a*(s?.892:.856),o),e.scale(m,m);let C=s?362:277;e.save(),e.beginPath(),e.moveTo(-29,0),e.lineTo(-38,-C+93),e.quadraticCurveTo(-40,-C+20,15,-C),e.lineTo(29,-C+2),e.lineTo(30,0),e.closePath(),e.clip(),ee(-38,-C,69,C),e.restore(),_(b,5,-23,-C+111,-52,-C+81,-9,-C+79),g(-37,-C+79,27,4,b),g(-37,-C+77,27,3,x),e.restore();function w(e,t,n){for(let r=0;r<n*2;r++){let r=l()*Math.PI*2,a=l()*n,o=d(i?[`#174251`,`#172a44`,`#345357`]:[`#275e4e`,`#5b863c`,`#1a5551`,`#96a63a`]);g(e+a*Math.cos(r),t+a*.69*Math.sin(r),2+n*.18,1+n*.1,o,r)}}function T(t,n,r,i,a,o){e.fillStyle=o,e.font=`900 `+a+`px Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,r,i)}function te(t,n,r,a,o,s){let c=(i?[`#553556`,`#315372`,`#82425c`,`#433a63`,`#3f4961`]:[`#e6a046`,`#69aea3`,`#e78154`,`#f4d599`,`#b3cac2`])[o%5],d=-52-35*a;if(e.save(),e.translate(t,n),h(0,d,r,-d,c),h(0,d,r*.13,-d,`#19254245`),h(2,d-5,r-4,5,c),h(0,d-2,r,2,p),o%3==1){h(10,d-16,25,15,x);for(let e=1;e<5;e++)h(10,d-16+e*3,25,1,b);g(22.5,d-16,12.5,2,x)}else h(r*.21,d-13,1,14,f),h(r*.17,d-11,r*.5,1,f),w(r*.72,d-4,11);for(let e=0;e<a;e++){let t=d+35*e;h(0,t+1,r,5,`#2516294a`);for(let e=0;e<3;e++){let n=7+e*(r-12)/3,i=(r-17)/3;h(n,t+6,i,24,f);let a=l()>.34;if(h(n+1,t+7,i-2,21,a?u(`#406b68`,`#ffb251`):u(`#23494f`,`#272e53`)),h(n+i*.5,t+6,1,24,f),h(n,t+11,i,1,f),e===2&&o%2)for(let e=0;e<9;e++)h(n,t+8+e*2,i,.86,c)}e===a-1&&(h(r-18,t+8,15,9,u(`#f0dcb4`,`#868790`)),g(r-13,t+12.5,3.3,3.3,f),h(r-8,t+10,4,1,f),h(r-8,t+13,4,1,f)),h(-2,t+31,r+4,4,c),h(-2,t+30,r+4,1.4,p),h(1,t+20,r-2,1.3,f);for(let e=1;e<r;e+=4)h(e,t+20,1,11,f);w(7+l()*(r-18),t+25,8)}h(3,-46,r-6,46,f),h(6,-31,r-12,30,u(`#66402a`,`#f19b47`));for(let e=9;e<r-8;e+=8)h(e,-29,2,29,f);let m=[`#cd321d`,`#117879`,`#f2b422`,`#c93422`,`#195477`][o%5];h(-1,-53,r+2,20,m);let _=o%5==2?`#512720`:`#fff0bd`;h(1,-52,r-2,1,_),h(1,-35,r-2,1,_),T(s,r*.5,-42,r-7,14,_),v(r*.5,-42,27,`#ff922852`);for(let e=0;e<12;e++)h(e*r/12,-32,r/12+.2,6,e%2?m:`#ffe1ac`);h(2,-26,r-4,3,`#19163370`),h(5,-10,r*.58,10,f),h(5,-11,r*.58,2,p),h(r-12,-8,8,8,`#bd4722`),w(r-9,-12,7),e.restore()}let E=[`CƠM TẤM`,`CÀ PHÊ`,`HỚT TÓC`,`TIỆM ẢNH`,`SỬA XE`,`BÁNH MÌ`,`HỦ TIẾU`,`TẠP HÓA`,`PHỞ 24`,`IN MÀU`,`NHÀ SÁCH`,`BÚN BÒ`,`MÌ GÕ`,`CHÈ`,`TIỆM MAY`,`SÂM LẠNH`,`CƠM GÀ`,`GIẶT ỦI`,`TRÀ ĐÁ`,`XÔI MẶN`];for(let t of[1,-1]){e.save(),e.translate(t===1?0:a,o),e.scale(m,m);let n=a*.376/m,r=-3;for(let e=0;r<n;e++){let n=[88,79,76,90,65,83,82][e%7],i=(e+(t===1?0:5))%E.length,a=e<3?(t===1?[4,2,3]:[3,4,2])[e]:Math.floor(1+l()*2);if(e===3||e===6){let n=t===1?r:-r-37;h(n,-40,37,35,f),h(n+11,-21,14,14,x),h(n,-43,37,13,`#195692`),T(e===3?`HẺM 33`:`HẺM 77`,n+18,-36,33,8,`#fff7cb`),r+=37}te(t===1?r:-r-n,-6,n,a,i,E[i]),r+=n+1}e.scale(t,1),h(0,-7,n+70,8,f);for(let e=0;e<n;e+=22)h(e,-6,15,2,`#eeaf68`);for(let e of[65,218,411])e>n||(_(f,5,e,-4,e-1,-48,e+5,-75),_(f,2,e,-42,e-16,-62),w(e-8,-70,21),w(e+9,-81,19),w(e+13,-64,16));let i=s?46:59,c=s?-269:-266;h(i,c,5,-c,f);for(let e=0;e<3;e++){let t=c+14+e*12;h(i-11,t,29,3,f);for(let e=0;e<4;e++)h(i-10+e*8,t-4,3,5,f)}for(let t=0;t<10;t++){let n=c+16+t*5+l()*15;e.strokeStyle=f,e.lineWidth=t%4==0?2.1:.86,e.beginPath(),e.moveTo(-8,n-32+l()*49),e.lineTo(i+1,n),e.quadraticCurveTo(135,n+54+l()*53,332,-106+l()*16),e.stroke()}if(h(i-5,-156,14,26,f),h(i-4,-155,12,22,x),_(f,3,i,-91,i+18,-114,i+40,-114),g(i+41,-113,10,3,f),g(i+41,-111,7,1.8,p),v(i+41,-111,27,`#ffb52abb`),t===1){e.save(),e.translate(148,-157),e.rotate(.12),h(-2,0,2,44,f),h(0,0,35,23,`#da2419`),e.beginPath();for(let t=0;t<10;t++){let n=t%2?2.9:7,r=t*Math.PI/5;e.lineTo(17.5+n*Math.sin(r),11.5-n*Math.cos(r))}e.fillStyle=`#ffdc37`,e.fill(),e.restore()}e.restore()}h(0,o-3,a,3,f)}function ae(){let e=document.createElement(`canvas`);e.width=384,e.height=288;let t=e.getContext(`2d`);t.scale(3,3);let n=`#152434`,r=`#f44621`,i=`#ffdf94`;function a(e,n){t.fillStyle=n,t.fill(new Path2D(e))}function o(e,n,r){t.lineWidth=r,t.strokeStyle=n,t.stroke(new Path2D(e))}function s(e,n,r,i){t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()}t.lineCap=`round`;for(let e of[30,96])s(e,75,15,n),s(e,75,10,`#a9bcbc`),s(e,75,8,n),s(e,75,3,i);o(`M96 75 L84 39 L77 39`,n,5),a(`M11 70 Q12 50 29 48 H55 L68 68 Q88 64 78 40 L90 41 Q98 61 75 76 H53 L39 68 Z`,r),a(`M15 48 L56 47 Q69 57 53 57 H24 Q14 56 15 48`,n),o(`M24 61L43 62 M30 75L51 71`,i,2),o(`M83 41L82 29`,n,2),s(82,29,3,n),s(91,42,6,n),s(93,42,4,`#fff4ab`),a(`M76 68 Q94 47 113 66 Q95 60 76 68`,r),a(`M16 57 L8 59 L8 50 L19 53Z`,`#ff3119`),o(`M43 48 L65 51 L61 69 L70 70`,n,8),a(`M33 45 Q34 21 49 19 Q60 17 59 48Z`,`#107c79`),o(`M51 26 L60 40 L78 40`,n,6),o(`M51 26 L60 38 L71 39`,`#107c79`,6),s(53,16,9,n),a(`M40 16 Q42 -4 61 6 L67 13Z`,i),o(`M48 22 Q34 25 16 18`,`#ff5a2b`,3);let c=new w(e);return c.generateMipmaps=!1,c.minFilter=f,c}function oe(){function e(){let e=new w(document.createElement(`canvas`));return e.colorSpace=b,e.generateMipmaps=!1,e.minFilter=f,e}let t=e(),n=e();return{texture:t,nightMap:n,resize:function(e,r,i){for(let a of[t,n]){let t=a.image;t.width=e,t.height=r,ie(t.getContext(`2d`),e,r,i,a===n),a.needsUpdate=!0}}}}function se(){let t=new i(1,1,{samples:2}),r=new e,a=new S,o={back:{value:0},traffic:{value:ae()},picture:{value:t.texture},memory:{value:null},amount:{value:0},roll:{value:0},speed:{value:0},pivot:{value:.5},shore:{value:.27},time:{value:0},storm:{value:0},aspect:{value:1}},s=new y({uniforms:o,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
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
   }`});return r.add(new D(new n(2,2),s)),{target:t,scene:r,camera:a,uniforms:o}}var{sin:A,cos:j,PI:M}=Math,N=(e,t,n)=>e+(t-e)*n,ce=e=>Math.max(0,Math.min(1,e)),P=(e,t,n)=>{let r=ce((n-e)/(t-e));return r*r*(3-2*r)},F=e=>{let t=A(e*212.53+39.942)*4175.4;return t-Math.floor(t)};function le(e,t,n){return e.map((e,r)=>N(e,t[r],n))}var ue=[];for(let e=0;e<9;e++){let t=Math.min(5,9-e);for(let n=0;n<t;n++)e<2&&n===2||ue.push([(n-(t-1)/2)*1.01,.325+.65*e,0,1,.64,1.15,0,0,0])}function de(e){let t=2.39996*e+.76,n=1.38+Math.sqrt((e+.5)/33)*1.68,r=.42+1.15*F(e+68);return[j(t)*n,A(t)*n*.92+3.14,2.1*A(e*1.55),r,r*.74,.28+F(e)*.44,e*.64%3-1.5,e%4-2,A(e)*1.29]}function I(i,f,S,w){let O=new ee({canvas:i,powerPreference:`high-performance`,alpha:!1});O.setPixelRatio(1);let ie=new e,ae=new l(-5,5,5,-5,.1,100);ae.position.z=30;let I=oe(),L=se(),et={value:new s},tt=new D(new n(2,2),new y({depthWrite:!1,depthTest:!1,uniforms:{paper:{value:I.texture},nightMap:{value:I.nightMap},tint:et,clock:{value:0},returning:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v;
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
  }`}));tt.renderOrder=-1e3,tt.frustumCulled=!1,ie.add(tt);let R=new x,z=new x;ie.add(R),R.add(z);let nt=new D(new p(1,144),new y({uniforms:{tint:et,returning:tt.material.uniforms.returning},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform vec2 tint;uniform float returning;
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
   }`})),rt=new D(new p(1,128),new c({color:1775897}));R.add(nt,rt);let it=new t({color:2368034}),at=new c({color:0xf33217}),ot=new c({color:0xffeabb}),st=new C(1,1,1),ct=new n(1,1),lt=new h(st),ut=new te({color:0xffeac5,transparent:!0,opacity:.46}),dt=new a,en=[3815219,4932925,2696998,4472375].map(e=>new t({color:e})),tn=re.map((e,n)=>{let r=new x;z.add(r);let i=dt.load(n===0?e.photos[0]:e.thumbnail,()=>{K=!0});i.colorSpace=b,i.anisotropy=4;let a=new t({map:i,roughness:.81}),o=new D(st,en[n%4]),s=new D(ct,a),c=new D(ct,a);s.position.z=.502,c.position.z=-.502,c.rotation.y=M;let l=new D(ct,a);l.position.x=.502,l.rotation.y=M/2;let u=l.clone();u.rotation.y=-M/2,u.position.x=-.502;let d=new ne(lt,ut);return r.add(o,s,c,l,u,d),o.userData.id=n,{group:r,body:o,start:[(n%11-5)*.44,(Math.floor(n/11)-1)*.68,.84,.433,.671,.065,0,0,0],fall:de(n),tex:i,print:a}});ie.add(new _(0xfff7ef,0xbba69c,1.55));let nn=new m(0xffedd3,2.38);nn.position.set(-6,9,5),ie.add(nn);let rn=new m(0xffc899,2.05);rn.position.set(2,5,-6),ie.add(rn);let B=new x;z.add(B);function V(e,t,n,r,i,a,o,s){let c=new D(st,t);return c.scale.set(a,o,s),c.position.set(n,r,i),e.add(c),c}V(B,it,0,.67,0,.79,1.34,.16),V(B,ot,0,.655,.09,.65,1.25,.014);let an=new x;an.position.set(-.332,0,.109),B.add(an),V(an,at,.334,.648,0,.668,1.296,.042),V(an,it,.579,.61,.03,.036,.046,.05);let on=new n(1,1,195,1),sn=new D(on,new c({color:0xff2911,side:2}));sn.frustumCulled=!1,R.add(sn);let cn=new d,ln=new v(new Float32Array(504),3);cn.setAttribute(`position`,ln);let un=new D(cn,new c({color:2170394,side:2}));un.frustumCulled=!1,R.add(un);let dn=new u(st,it,182),H=new E;dn.frustumCulled=!1,z.add(dn);let er=new o,U=new s,tr=0,nr=1,W=!1,G=0,K=!0,q=1,rr=1,ir=0,ar=0,or=0,sr=0,cr=!1,J=0,lr=-1,Y=0,ur=0;function dr(){Y=i.clientWidth,ur=i.clientHeight,q=Y/ur,rr=q<=1?Math.min(.685,q*1.345):Math.min(1,q*.595);let e=q<=1?.792:.736;R.scale.setScalar(rr),R.position.y=5-e*10,L.uniforms.shore.value=1-e,L.uniforms.aspect.value=q;let t=Math.min(devicePixelRatio,1.8,Math.sqrt(246e4/(Y*ur))),n=Math.round(Y*t),r=Math.round(ur*t);O.setSize(n,r,!1),L.target.setSize(n,r),ae.left=-q*5,ae.right=q*5,ae.updateProjectionMatrix(),I.resize(n,r,e),K=!0}dr(),addEventListener(`resize`,dr);let ei=k();L.uniforms.memory.value=ei.texture;let X=T(),ti=T(0xfff1d3);z.add(X.root),R.add(ti.root);let ni=Array.from({length:2},(e,t)=>Array.from({length:7},(e,n)=>{let r=new D(st,en[(n+t)%4]);return r.add(new ne(lt,ut)),z.add(r),r})),Z=new x;z.add(Z);let ri=new t({color:7478803,metalness:.33,roughness:.39}),ii=new t({color:0xffb06b,metalness:.26,roughness:.31}),ai=new t({color:2693396,roughness:.52});V(Z,ri,0,0,-.035,4.91,2.11,1.65),V(Z,ai,0,0,.798,4.875,2.055,.026);for(let e of[-1,1]){V(Z,ii,0,e*1.058,0,4.95,.022,1.77),V(Z,ii,e*2.447,0,.863,.024,2.11,.052),V(Z,ri,0,e*1.096,0,4.99,.062,1.79);for(let t=0;t<3;t++)V(Z,ii,e*2.457,0,-.51+t*.23,.014,2.1,.032)}let oi=new n(1,1,320,1),si=new D(oi,new c({color:0xd61d0c,side:2}));si.frustumCulled=!1,R.add(si);let ci=new u(new g(1,1),ii,33);ci.frustumCulled=!1,R.add(ci);function li(e,t,n){if(si.visible=ci.visible=t>.002,!si.visible)return;let i=oi.getAttribute(`position`),a=(i,a)=>{let o=3.12*A(i),s=1.73*j(i)-2.21*Math.exp(-o*o*1.75),c=1.79+.93*A(2*i)+.125*o+.17*A(3*i+e*.81);return new r(o*t,n+t*(c+a),s*t)};for(let t=0;t<=320;t++){let n=2*M*t/320,r=.018+.018*(1+A(3*n-e*.97)),o=a(n,-r),s=a(n,r);i.setXYZ(t,...o.toArray()),i.setXYZ(t+321,...s.toArray())}i.needsUpdate=!0;for(let n=0;n<33;n++){let r=2*M*n/33+e*.23;H.position.copy(a(r,.025)),H.scale.setScalar(t*(.022+.038*(.5+.5*A(r*3+e)))),H.updateMatrix(),ci.setMatrixAt(n,H.matrix)}ci.instanceMatrix.needsUpdate=!0}let ui=0,di=0,ea=0,ta=0,Q=0,na=0,ra=0,ia=0,aa=0;function oa(){let e=tr,t=P(.817,.973,e),n=(ui%3+3)%3,i=e=>N(Number(n===e),Number((n+1)%3===e),t);et.value.set(i(1),i(2)),tt.material.uniforms.clock.value=G,tt.material.uniforms.returning.value=Q,L.uniforms.back.value=Q;let a=e>.87?e-1:e,o=P(.782,.877,e),s=P(-.105,-.023,a),c=P(.005,.079,a),l=s*(1-c),u=l*(1-J),d=P(.63,.994,l)*(1-J),f=N(1.27+.106*j(G*.85),-1.135,c),p=P(.646,.719,e),m=Math.max(p*(1-o),J),h=N(nr,Math.round(nr),di),g=h%1,_=g*g*(3-2*g),v=Math.floor(h)+_,y=P(.306,.36,e)*(1-P(.44,.496,e)),b=P(.47,.583,e)*(1-p),x=(sr*.32+A(G*1.76)*.16)*b,ee=.47,S=1.96,C=2.67+.96*b,w=Math.min(C,v*ee),T=ar*(1-J)+.07*sr*(1-o*(1-l)),te=(1-o)*(.034*ea*A(G*8.1)+x*.19);z.rotation.set(N(.152*(1-o),.218,u),T-.34*u+.06*u*A(G*.49),te*(1-u),`XYZ`),Z.visible=d>.001,Z.position.y=f,Z.scale.set(1,Math.max(.001,d),Math.max(.001,d)),li(ia,u,f);let E=P(.08,.5,e),D=N(N(2.33+E*.17,2.23,o),2.07,l);nt.scale.setScalar(D+.14*m),nt.position.set(N(N(.12,-.23,E),.16,l),N(N(3.48,4.12,o),4.26,l),-9),rt.position.copy(nt.position),rt.position.z+=.04,rt.scale.setScalar(nt.scale.x*(.04+.91*m)),rt.visible=m>.003;function ne(e){let t=(e-v)*.447-.23,n=j(t)*S,r=w+(e-v)*ee,i=(ea*.13*A(G*11+e*5)+x*.29)*Math.max(0,Math.min(1,v-e)),a=e>=18&&e<=23?y*.37*A((e-17)*M/7):0;return[A(t)*S+i+a,r-.284+.303,n,1.02,.568,1.36,0,t,0]}for(let t=0;t<33;t++){let{start:n,fall:r,group:i,tex:s,print:c}=tn[t],l=t+1,u=P(-.977,-.48-Q*.138,h-l),d=1-u,m=ne(l);m[1]-=d*(.82+Math.max(0,.88*(1-E))),m[6]+=d*.54,m[8]+=d*.22,l===1&&(m[1]+=A(u*M)*.15);let g=[...r];g[1]+=.14*A(G*.84+t*6.2),g[6]+=.22*A(G+t)+p*.3*(1-o),g[7]+=.19*j(G*.63+t);let _=P(.641+(32-t)*95e-5,.73+(32-t)*44e-5,e),y=P(.774+Math.floor(t/5)*.007,.836+Math.floor(t/5)*.007,e),b=le(le(m,g,_),ue[t],y),x=P(-.105+F(t)*.021,-.03+F(t)*.01,a)*(1-P(.012+F(t)*.021,.064+F(t)*.014,a)),S=[...n];if(S[1]+=f,a>=0&&a<.08){let e=1-x;b[0]=S[0]+A(t+e*M)*1.47,b[1]=-2-F(t),b[2]=1.34*j(t+e*M),b[7]=A(t)*1.46,b[8]=j(t)*.6}b=le(b,S,x),b[2]+=A(M*x)*.73*F(t+32),b=le(b,g,J);let C=N(N(u*P(-1.18,-.36,w+(l-v)*ee),1,x),1,Math.max(J,_));if(lr===t&&!W&&(C*=1.025),i.visible=C>.005,i.visible){if(i.position.set(b[0],b[1],b[2]),i.scale.set(b[3]*C,b[4]*C,b[5]*C),i.rotation.set(b[6],b[7],b[8]),s.image){let e=s.image.width/s.image.height,t=b[3]/b[4]/e;s.repeat.set(Math.min(1,t),Math.min(1,1/t)),s.offset.set((1-s.repeat.x)/2,(1-s.repeat.y)/2)}c.emissive.setHex(lr===t?3151366:0)}}ni.forEach((e,t)=>e.forEach((e,n)=>{let i=t?1:-1,a=y*(1-J);e.visible=a>.01;let o=n*.49;e.position.set(i*(1.76+.84*j(o)),1.18+.545*n,i*(1.7*A(o)-.32)),e.scale.set(.97*a,.32*a,.87*a),e.rotation.set(.08*A(G+n),i*o,i*.1);let s=P(.38,.98,Math.abs(A(T))),c=(A(T)>0?1:-1)===i;if(c){let t=ne(v+n+1);e.position.lerp(new r(t[0],t[1]+.112,t[2]),s),e.rotation.y=N(e.rotation.y,t[7],s),e.rotation.x*=1-s,e.rotation.z*=1-s}e.material=c&&s>.91?ot:en[(n+t)%4]}));let re=ne(Math.floor(h)),k=ne(Math.floor(h)+1),oe=new r(N(re[0],k[0],_),N(re[1],k[1],_)+.284,N(re[2],k[2],_)),se=N(-.23,Math.atan2(re[2]-k[2],k[0]-re[0]),A(M*_)**2),ce=Math.hypot(k[0]-re[0],k[2]-re[2]),de=P(.566,.6,e)*(1-P(.65,.705,e)),I=P(.61,.65,e),it=(de+o*(1-l))*(1-J);B.visible=it>.003,B.scale.setScalar(it*(1+.12*de-.06*o)),B.position.set(N(.35,.65,de)*(1-o),(w+.303)*de,.64*o+1.81*de+.08),B.rotation.y=de*-.32,an.rotation.y=-.13-1.32*o-1.34*I*(1-o)+.054*A(G*.79);let at=P(.648,.69,e),st=(1-at+o)*(1-J),ct=di*(1-l)*(1-o)*P(.94,1.2,h)*(1-P(.583,.615,e)),lt=N(1.04-.176*E-.105*o,1.04,l);X.root.visible=st>.002,X.root.position.copy(oe),X.root.position.x+=I*(1-o)*1.03,X.root.position.y-=at*(1-o)*1.94,X.root.position.lerp(new r(.076,.011,1.21),o);let ut=P(-.067,.054,a);X.root.position.lerp(new r(-1.06+ut*1.57,f+1.13,.05),l),X.root.rotation.y=N(se*(1-o)+o*.41,.21,l)-M*Q,X.root.rotation.z=-at*(1-o)*1.4,X.root.scale.setScalar(st*lt);let dt=l>.001,nn=I>0&&I<1,rn=dt?ut*4:nn?I*3:h,V=dt?.392:nn?.343/lt:h>=33?0:ce/lt,cn=dt||nn?.02:h>4&&Math.floor(h)%5==0?.235:.082;X.pose(G,rn,V,dt||nn?0:ee/lt,ct,at*(1-o),ra+sr,Q,cn);let un=Math.max(at*(1-o),J);if(ti.root.visible=sn.visible=un>.003,ti.root.visible){ti.root.scale.setScalar(1.09*un),ti.root.rotation.y=-M*Q,ti.root.rotation.z=-.4-.38*j(G*.9)+sr*.6,ti.root.position.set(-.2+sr*.36,2.86+.24*A(G*1.32)-.43*A(P(.65,.784,e)*M*2),3.52),ti.pose(G,0,0,0,0,1,ra);let t=on.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=e%196/195,r=n*12.06+G*.32,i=un*(.62+2.59*n),a=(e<196?.035:-.035)*(1-n)*un;t.setXYZ(e,j(r)*i,3.34+A(r)*i*.83+a+.19*A(G*1.8+n*18),3.08*j(r*.7))}t.needsUpdate=!0}for(let e=0;e<28;e++){let t=e/28,n=.035+F(e)*.092,r=(t-.5)*8.4+.29*A(G*.41+e*.4),i=5.87+.56*A(t*5.6)+F(e*5)*.72+.14*j(G*.55+e),a=.52*A(e+G*(3+F(e)*2)+ra)+.34;for(let t=0;t<2;t++){let o=t===0?-1:1,s=e*6+t*3;ln.setXYZ(s,r,i,-1),ln.setXYZ(s+1,r+o*n,i+n*(a+o*.29),-1),ln.setXYZ(s+2,r+o*n*.37,i+n*(.32+o*.12+a*.57),-1)}}ln.needsUpdate=!0;for(let e=0;e<dn.count;e++){let t=e*2.39+.065*G+ra*.12,n=.9+1.75*F(e+98)+m*.75,r=F(e*2)*5.6,i=(.009+.072*F(e)**3)*((1-l)*(1-o)*(1-.68*(1-E))+m*.36);H.position.set(j(t)*n,r+A(G*.8+e)*.11,A(t)*n),H.rotation.set(e,G*.35+e,t),H.scale.setScalar(i),H.updateMatrix(),dn.setMatrixAt(e,H.matrix)}dn.visible=o<.999||J>.001,dn.instanceMatrix.needsUpdate=!0;let er=P(.682,.74,e)+P(.758,.824,e);L.uniforms.roll.value=W?0:M*er,L.uniforms.pivot.value=1-(.5-R.position.y/10)+3.45*rr/10,L.uniforms.speed.value=ea,L.uniforms.amount.value=(1-l)*(1-p)*(1-J)*.93,L.uniforms.amount.value>.001&&ei.paint(O,e,G,Q),L.uniforms.time.value=G,L.uniforms.storm.value=m,O.setRenderTarget(L.target),O.render(ie,ae),O.setRenderTarget(null),O.render(L.scene,L.camera)}let sa=document.getElementById(`tip`),$=document.getElementById(`burst`),ca=tn.map(e=>e.body);function la(e){U.set(e.clientX/Y*2-1,1-e.clientY/ur*2);let t=L.uniforms.pivot.value*2-1;return U.x*=q,U.rotateAround(new s(0,t),-L.uniforms.roll.value),U.x/=q,U.y<L.uniforms.shore.value*2-1||Math.abs(U.x)>1||U.y>1?-1:(er.setFromCamera(U,ae),er.intersectObjects(ca,!1).find(e=>e.object.parent?.visible)?.object.userData.id??-1)}let ua=!1,da=0,eo=0,to=0,no=0;i.onpointerdown=e=>{da=e.clientX,eo=e.clientY,to=ir,ua=!0,no=0,i.setPointerCapture(e.pointerId),sa.hidden=!0},i.onpointermove=e=>{if(ua){(no=Math.max(no,Math.hypot(e.clientX-da,e.clientY-eo)))>4&&(ir=to+(e.clientX-da)*6/Y,K=!0,lr=-1,i.style.cursor=`grabbing`);return}if(e.pointerType===`touch`)return;ra=ce(ra+Math.abs(e.movementX)*.009),or=e.clientX/Y*2-1;let t=la(e);t!==lr&&(K=!0,lr=t),i.style.cursor=t<0?`grab`:`pointer`,sa.hidden=t<0,t>=0&&(w(t),sa.textContent=f[t],sa.style.left=Math.max(0,Math.min(Y-sa.offsetWidth-8,e.clientX+18))+`px`,sa.style.top=e.clientY+15+`px`)},i.onpointerup=e=>{if(ua&&no<6&&Math.hypot(e.clientX-da,e.clientY-eo)<6){let t=la(e);t>=0&&(w(t),S(t,e.clientX,e.clientY))}ua=!1,i.style.cursor=`grab`},i.onpointercancel=()=>{ua=!1},i.onpointerleave=()=>{lr=-1,sa.hidden=!0,or=0,K=!0},i.onkeydown=e=>{(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(ir+=e.key===`ArrowRight`?.48:-.48,e.preventDefault(),K=!0),e.key===`Enter`&&document.getElementById(`current`).click()};function ro(e){cr!==e&&(cr=e,K=!0,e&&window.dispatchEvent(new Event(`unravel`)),$.setAttribute(`aria-pressed`,String(cr)),$.querySelector(`span`).textContent=cr?`Thả để dựng lại`:`Giữ để buông`)}$.onpointerdown=e=>{$.setPointerCapture(e.pointerId),ro(!0)},$.onlostpointercapture=$.onpointercancel=$.onpointerup=()=>ro(!1),$.onkeydown=e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),ro(!0))},$.onkeyup=$.onblur=()=>ro(!1),$.oncontextmenu=e=>e.preventDefault(),addEventListener(`blur`,()=>ro(!1));let io=0;function ao(e){requestAnimationFrame(ao);let t=Math.min(.075,(e-io)/1e3);if(document.querySelector(`dialog[open]`)||!K&&(W||t<.03))return;io=e,G=W?0:G+t;let n=W?1:1-Math.exp(-t*9);ar=N(ar,ir,n),sr=N(sr,or,n*.65),J=N(J,+!!cr,W?1:1-Math.exp(-t*5)),Math.abs(J-Number(cr))<5e-4&&(J=Number(cr));let r=W?0:P(1.6,2.63,G-aa);di=N(di,r,1-Math.exp(-t*13)),na=W?ta:ce(na+Math.sign(ta-na)*t/.235),Q=P(0,1,na),ia+=t*(1-2*Q),W&&(ia=0),ea*=Math.exp(-t*3.6),ra*=Math.exp(-t*2.7),K=!1,oa()}return requestAnimationFrame(ao),(e,t,n,r,i,a)=>{ta=+(a<0),Math.abs(r)>1e-8&&(n||(ea=Math.min(1,ea+Math.max(0,Math.abs(r)-8e-4)*4.5)),aa=G,lr=-1,sa.hidden=!0,ir*=Math.exp(-Math.abs(r)*(e>.31&&e<.465?3:22))),ui=i,tr=e,nr=t,W=n,K=!0}}export{I as mount};