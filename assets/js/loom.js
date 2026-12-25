/* ───────────────────────────────────────────────────────────────────────────
   織りかけの朝 — 最初の画面の絵（WebGL 2）。置き場と、描けないときの扱いは hero-loom.jsx。

   1 目ずつの絵を糸の組織に置きかえ、糸 1 本ごとに光を当てる。
     1. 図案：いま見えている布の 1 目ごとに、どの色の緯糸がどれだけ出るかを決める（人は歩きの連続コマ）
     2. 組織：繻子・綾の順番で、経糸と緯糸のどちらが上かを決め、糸のつながりとふくらみを出す
     3. 起伏：布のうねりと、指でなぞった波
     4. 光　：糸の向きで艶を計算する。織り口より上は、染めた経糸だけ
     5. 杼　：金の糸を引いて、経糸のあいだを走る

   window.createLoom(canvas, { dir, still, at, lost }) → { play, pause, on, next }
     dir    型紙（bg.png と fig0〜4.png）のフォルダ
     still  はじめの 1 コマだけ描いて止まる
     at     その秒の 1 コマだけを描く（画像を撮るとき）
     lost   描画が切れたときに呼ぶ
   場面の色と置き方は SCN。人の形は Microsoft Rocketbox（MIT License）から起こした。
   ─────────────────────────────────────────────────────────────────────────── */
(() => {
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
  mix = (a, b, t) => a + (b - a) * t,
  smooth = (a, b, x) => {
    x = clamp((x - a) / (b - a), 0, 1);
    return x * x * (3 - 2 * x);
  },
  TAU = Math.PI * 2,
  mod = (a, n) => (a % n + n) % n;
const lin = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
const VS = `#version 300 es
layout(location=0) in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`;
const HD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform float L,R,ncol,cell,time,td; uniform vec2 size; uniform vec4 tr; const float NS=5.;
float hs(uvec2 v){ v=v*1664525u+1013904223u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; return float(v.x>>8u)/16777216.; }
float h1(float a,float b){ return hs(uvec2(ivec2(int(a)+70000,int(b)+70000))); }
float vn(float x,float s){ float i=floor(x),f=x-i; f=f*f*(3.-2.*f); return mix(h1(i,s),h1(i+1.,s),f); }
// 染め替えの波：杼のうしろに、船の航跡のように広がる。p に届くまでの秒。糸ごとに少しずれる
float wake(vec2 p){ return (td>0.?p.x:size.x-p.x)*tr.y+abs(p.y-tr.w)*tr.z; }
float ageW(float cx,float row){ return tr.x-wake(vec2(cx+.5,row+.5-8.)*cell)-.20*h1(row,211.)-.05*h1(floor(cx/7.),row+212.); }
`;
// 経糸の染め（横 = 糸 1 本、縦 = 5 場面ぶんの長さ）。色の境は糸ごとにずれる（絣）
const DYE = HD + `uniform vec4 st[30]; uniform float DH; out vec4 o;
void main(){ float i=floor(gl_FragCoord.x), Y=gl_FragCoord.y/DH*NS-22./L; Y=mod(Y+(.10*(vn(i/9.,3.)-.5)+.07*(h1(i,5.)-.5))*R/L,NS); int k=int(floor(Y)); float y=(fract(Y)*L+22.)/R;
 vec3 c=st[k*6].rgb; for(int s=1;s<6;s++){ vec4 a=st[k*6+s]; float q=float(s+k*7),f=.16*(vn(i/7.,q)-.5)+.16*(h1(i,q+40.)-.5)-.28*pow(h1(i,q+80.),7.); c=mix(c,a.rgb,smoothstep(a.w-.05,a.w+.05,y+f)); }
 c*=.90+.20*h1(i,17.); o=vec4(sqrt(c),1.); }`;
// 図案（1 画素 = 1 目）。r=色番号＋場面の偶奇×64、g=緯糸の出る割合、b=組織＋厚み×4、a=調子
const PAT = HD + `uniform float S0,LOW; uniform sampler2D figA,figB,bg; uniform vec4 bxA,bxB,orA,orB,cA,cB,kw,sp[44],sr[44]; uniform vec2 ns; layout(location=0) out vec4 o;
struct C{ float id,d,w,t,h; };
const C NONE=C(0.,0.,0.,.5,0.);
C full(float id,float h){ return C(id,1.,0.,.5,h); }
float tx(sampler2D t,vec2 p){ return floor(texelFetch(t,ivec2(p),0).r*255./4.+.5); }
float fig(sampler2D t,vec4 b,vec4 o,vec2 p){ vec2 q=floor(p-o.xy); if(q.x<0.||q.y<0.||q.x>=b.x||q.y>=b.y) return 0.; if(o.z>.5) q.x=b.x-1.-q.x; return tx(t,vec2(q.x+b.x*mod(o.w,b.z),b.y*floor(o.w/b.z)+b.y-1.-q.y)); }
// 綴れ織りのぼかし：段ごとに長さの違う筋で、となりの色へ移る
float hat(vec2 p,float s){ float r=floor(p.y),l=9.+26.*h1(r,s); return h1(r+s*31.,floor((p.x+90.*h1(r,s+1.))/l)); }
// 朝：大きな朝日
C dawn(vec2 p,vec4 q){ C c=NONE; float r=length(p-q.xy),g=1.-smoothstep(0.,q.w,r-q.z); if(g>.02){ c.id=33.; c.d=.50*g*g; } if(r<q.z){ float f=.5+.5*dot(p-q.xy,vec2(.55,-.83))/q.z; c=full(hat(p,3.)<smoothstep(.30,.98,f)?36.:32.,.6); c.t=.5+.04*sin(r*.07-time*.8); } return c; }
void grass(inout C c,vec2 p,float w){ float x=floor(p.x+w),y=p.y-33.5; if(y>12.) return; if(y<0.){ c=full(34.,.8); return; }
 float a=0.; for(int k=-3;k<4;k++){ float cx=x+float(k),r=h1(cx,41.); if(r<.42){ float hh=2.+7.*h1(cx,43.)*h1(cx,44.),ln=(h1(cx,45.)-.5)*5.; float bx=cx+ln*(y/hh)*(y/hh)+sin(time*1.7+cx*.21)*.5*y/hh; if(y<hh&&abs(x-bx)<.62) a=1.; } if(r>.955){ float hh=6.+3.*h1(cx,46.); if(y<hh-1.&&abs(x-cx)<.6) a=max(a,1.); if(length(vec2(x-cx,(y-hh)*1.1))<1.7) a=2.; } } if(a>.5) c=full(a>1.5?35.:34.,.8); }
// 昼の市場：日よけの縞と、くだものの山
C market(vec2 p,float w){ C c=NONE; float x=floor(p.x+w)+.5,y=p.y,s=floor(x/30.),u=(x-s*30.)/15.-1.,ed=207.-10.*sqrt(max(0.,1.-u*u)); if(y>ed&&y<300.){ c=full(mod(s,2.)<.5?36.:37.,.9); if(y<ed+2.6) c.id=38.; else if(abs(y-209.)<1.1) c.id=38.; return c; }
 float k=floor(x/112.),lx=x-k*112.-56.,ty=mod(k,3.); if(y<60.&&abs(lx)<53.){ c=full(39.,.9); if(y>57.||abs(lx)>51.||abs(y-50.)<.6) c.id=40.; return c; }
 for(int j=2;j>=0;j--){ float fj=float(j),n=5.-fj,sx=lx/19.6+(n-1.)*.5,i=clamp(floor(sx+.5),0.,n-1.); vec2 d=vec2((sx-i)*19.6,y-(69.-1.5+fj*16.2)); float r=length(d); if(r<9.5){ c=full(41.+ty,1.); if(length(d-vec2(-3.4,3.6))<2.2) c.id=44.; if(ty<1.5&&length(vec2(d.x-1.,d.y-7.)*vec2(.55,1.))<1.5) c.id=45.; if(r>8.4&&d.y<2.) c.t=.36; } }
 return c; }
void paving(inout C c,vec2 p,float w){ if(p.y>=48.) return; c=full(34.,.5); if(p.y<46.5&&p.y>29.){ c=full(35.,.6); vec2 q=vec2(floor(p.x+w)+.5,p.y-29.5),g=mod(q,vec2(10.,8.5))-vec2(5.,4.25); float l=length(g); if(l<3.) c.id=l<1.3||g.y-g.x>2.?47.:46.; if(mod(q.x,50.)<1.) c.id=46.; } }
// 午後の水槽：水の中の光の筋と泡
C tank(vec2 p,vec4 q){ C c=NONE; float y=p.y,a=p.x+y*.62; float ry=smoothstep(.30,1.,.5+.5*sin(a*.034+.6*sin(time*.19)+time*.13))*(.55+.45*sin(a*.091-time*.21))+.35*smoothstep(.5,1.,.5+.5*sin(a*.061-time*.17+2.)); c.id=33.; c.d=clamp(.50*ry*smoothstep(50.,215.,y)*(1.-.6*smoothstep(215.,300.,y)),0.,.7);
 for(int i=0;i<9;i++){ float f=float(i),t=mod(time*(15.+9.*h1(f,3.))+190.*h1(f,4.),205.),r=1.4+2.2*h1(f,5.)*(.6+.4*t/205.); vec2 d=p-vec2(q.y+190.*h1(floor(f/3.),6.)+7.*(h1(f,7.)-.5)+3.*sin(t*.09+f),46.+t); float l=length(d); if(l<r+.7&&(l>r-.7||r<1.8)) c=full(37.,1.); }
 return c; }
void sill(inout C c,vec2 p,vec4 q){ float e=p.x-q.x; if(p.y<44.){ c=full(34.,.7); if(p.y>40.) c.id=35.; } else if(e<0.) c=full(34.,.7); else if(e<5.) c=full(35.,.9); }
// 夕方の縁側
void deck(inout C c,vec2 p){ float y=p.y; if(y>=44.){ float x=floor(p.x/3.+.5*mod(floor(y/2.),2.)),r=h1(x,floor(y/2.)+7.); if(y<44.+5.*vn(p.x*.045,61.)*(.4+h1(floor(p.x/4.),63.))) c=full(r<.45?37.:r<.85?38.:r<.95?39.:40.,.9); return; } c=full(35.,.7); float b=y>36.?0.:1.; if(y<29.){ c=full(34.,.5); if(mod(p.x+40.,150.)<13.) c=full(36.,.8); } else if(y<32.) c=full(43.,.9); else if(abs(y-38.)<.6||abs(y-34.)<.6||(mod(p.x+b*61.,170.)<1.)) c.id=43.; }
// 夜：雪の街と、つり下げの灯り
C night(vec2 p,vec4 q){ C c=NONE; float x=p.x-q.x,y=p.y,yl=q.y,lo=(yl-y)/(yl-34.),e=mix(q.w,q.z,clamp(lo,0.,1.))-abs(x);
 { float k=floor(p.x/37.),lx=p.x-k*37.-18.5,w=13.+4.*h1(k,51.),hh=62.+34.*h1(k,52.),rf=hh+(w+3.-abs(lx))*.72; if(y<rf&&abs(lx)<w+3.){ if(y>rf-4.5) c=full(37.,1.); else if(abs(lx)<w){ c=full(38.,.8); vec2 g=vec2(mod(lx+w,w)-w*.5,mod(y-hh+16.,17.)-6.); if(y<hh-3.&&abs(g.x)<2.6&&abs(g.y)<3.6&&h1(k*3.+floor((lx+w)/w),floor((y-hh+16.)/17.))>.38) c=full(39.,.9); } } }
 for(int i=0;i<3;i++){ float f=float(i),g=26.-5.*f,vy=time*(9.+5.*f); vec2 z=vec2(p.x+(5.+3.*f)*sin(y*.035+time*.4+f*2.)+f*9.,y+floor(vy)),n=floor(z/g),d=z-(n+.18+.64*vec2(h1(n.x,n.y+f*77.),h1(n.x+300.,n.y+f*77.)))*g; if(h1(n.x+90.,n.y+f*31.)>.34&&abs(d.x)+abs(d.y)<1.1+.75*f) c=full(37.,1.); }
 if(y<yl&&e>-16.){ float f=smoothstep(-16.,5.,e),h=hat(p,5.),g=lo+(h-.5)*.55; if(f>hat(p,9.)*.96+.02||e>5.) { c=full(g<.36?36.:g<.86?32.:33.,.2); if(e<5.) c.id=g<.6?32.:33.; } }
 float dy=(y-yl)/24.; if(dy>-.02&&dy<1.&&abs(x)<33.*sqrt(max(0.,1.-dy*dy))){ c=full(41.,1.); if(y<yl+3.) c.id=42.; if(length(vec2(x+13.,(y-yl-11.)*1.2))<3.4) c.id=42.; } if(y>=yl+23.&&abs(x)<1.6) c=full(42.,1.); if(y>=yl+22.&&y<yl+28.&&abs(x)<5.) c=full(42.,1.); if(y<yl&&length(vec2(x,(y-yl)*1.1))<11.) c=full(37.,.6);
 return c; }
void floorN(inout C c,vec2 p,vec4 q){ if(p.y>=35.) return; float e=q.z*1.06-abs(p.x-q.x)-(35.-p.y)*.9; c=full(e*.04+.5>hat(p,11.)?35.:34.,.6); if(p.y>32.&&c.id>34.5) c.id=36.; if(p.y<29.) c=full(p.y>27.5?24.:34.,.9); }
C sky(float k,vec2 p,vec4 q,float w){ if(k<.5) return dawn(p,q); if(k<1.5) return market(p,w); if(k<2.5) return tank(p,q); if(k<3.5) return NONE; return night(p,q); }
void land(float k,inout C c,vec2 p,vec4 q,float w){ if(k<.5) grass(c,p,w); else if(k<1.5) paving(c,p,w); else if(k<2.5) sill(c,p,q); else if(k<3.5) deck(c,p); else floorN(c,p,q); }
void main(){ vec2 g=floor(gl_FragCoord.xy); float X=g.x+.5-ncol*.5,Yt=g.y+S0,k; vec2 p=vec2(X,Yt+.5-LOW),P=vec2(X,Yt+.5); bool b=ageW(g.x,Yt)>0.; k=b?1.:0.; vec4 q=b?cB:cA; float kd=b?kw.y:kw.x,w=b?kw.w:kw.z;
 C c=sky(kd,p,q,w); int i=0; for(;i<int(ns.x);i++){ vec2 d=floor(P-sp[i].xy); vec4 r=sr[i]; if(d.x<0.||d.y<0.||d.x>=r.z||d.y>=r.w||floor(sp[i].w)!=k) continue; if(sp[i].z>.5) d.x=r.z-1.-d.x; float m=tx(bg,vec2(r.x+d.x,r.y+r.w-1.-d.y)); if(m>.5) c=full(m,.9); }
 land(kd,c,p,q,w);
 float m=b?fig(figB,bxB,orB,p):fig(figA,bxA,orA,p); if(m>.5){ c=full(m,1.); if((m>2.5&&m<6.5)||(m>14.5&&m<18.5)) c.w=1.; }
 for(;i<int(ns.y);i++){ vec2 d=floor(P-sp[i].xy); vec4 r=sr[i]; if(d.x<0.||d.y<0.||d.x>=r.z||d.y>=r.w||floor(sp[i].w)!=k) continue; if(sp[i].z>.5) d.x=r.z-1.-d.x; float m=tx(bg,vec2(r.x+d.x,r.y+r.w-1.-d.y)); if(m>.5) c=full(m,1.); }
 o=vec4((c.id+(b?64.:0.))/255.,c.d,(c.w+4.*floor(c.h*15.+.5))/255.,c.t); }`;
// 組織：r=色番号 g=上の糸とつながり b=調子 a=影 ／ 2 枚目：ふくらみの傾きと高さ
const WEA = HD + `uniform sampler2D tA; uniform float S0; layout(location=0) out vec4 o; layout(location=1) out vec4 o2;
vec4 at(ivec2 c){ return texelFetch(tA,clamp(c,ivec2(0),textureSize(tA,0)-1),0); }
bool top(ivec2 c,vec4 a){ int x=c.x,y=c.y+int(mod(S0,64.)); if((int(a.b*255.+.5)&3)==1) return ((x+y)%4)<3; int p=(x+3*y)%8; float n=a.g<.004?1.:min(7.,1.+floor(a.g*6.+h1(float(x),float(c.y)+S0)*.999)); return float(p)<n; }
float thick(vec4 a){ return floor(a.b*255./4.+.01)/15.; }
void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 a=at(c); bool t=top(c,a); ivec2 e=t?ivec2(1,0):ivec2(0,1); bool m=top(c-e,at(c-e))==t,p=top(c+e,at(c+e))==t; float s=0.; vec2 g=vec2(0.); for(int j=-2;j<3;j++)for(int i=-2;i<3;i++){ float v=thick(at(c+ivec2(i,j))),k=exp(-float(i*i+j*j)*.28); s+=v*k; g+=vec2(i,j)*v*k; }
 float me=thick(a),sh=0.; for(int k=1;k<6;k++) sh+=max(0.,thick(at(c+ivec2(-k,k)))-me)*(.62-.10*float(k)); sh=min(1.,sh*1.1); o=vec4(a.r,float((t?1:0)|(m?2:0)|(p?4:0)|(a.g<.99?8:0))/255.,a.a,min(1.,sh)); o2=vec4(.5+g/18.,s/9.6,1.); }`;
// 起伏：r=高さ、gb=傾き
const HGT = HD + `uniform float fy,un,kick,kr,fold; uniform sampler2D tW; out vec4 o;
float F(vec2 p){ vec2 w=p/un; w+=52.*vec2(sin(w.y*.0039+1.3+.05*sin(time*.17)),sin(w.x*.0031+.4)); float a=dot(w,vec2(.0074,.0046))+.30+.30*sin(time*.21),b=dot(w,vec2(.0040,-.0112))+2.3+.35*sin(time*.29+1.),c=dot(w,vec2(.0158,.0112))+.9+.3*sin(time*.37+2.); float h=22.*sin(a+.55*sin(a))+8.*sin(b+.4*sin(b))+4.6*sin(c+.5*sin(c))+1.2*sin(dot(w,vec2(-.010,.031))+1.2-time*.10); float d=fy-p.y,e=smoothstep(4.,230.,d)*smoothstep(-10.,130.,p.y); h=h*un*fold*mix(.10,1.,e); float z=(d-kr)/(64.*un),s=(tr.x-wake(p)-.06)/.095; return h+un*(kick*exp(-z*z)+44.*exp(-s*s)); }
void main(){ vec2 s=1./vec2(textureSize(tW,0)),u=gl_FragCoord.xy*s,p=u*size; vec2 e=vec2(1.5,0); float w=texture(tW,u).r; vec2 gw=vec2(texture(tW,u+vec2(s.x,0)).r-texture(tW,u-vec2(s.x,0)).r,texture(tW,u+vec2(0,s.y)).r-texture(tW,u-vec2(0,s.y)).r)/(2.*size*s); o=vec4(F(p)+w,(F(p+e.xy)-F(p-e.xy))/3.+gw.x,(F(p+e.yx)-F(p-e.yx))/3.+gw.y,abs(w)); }`;
// 指の波：r=高さ、g=速さ
const WAV = HD + `uniform sampler2D tW; uniform vec4 seg; uniform float push; out vec4 o;
void main(){ ivec2 c=ivec2(gl_FragCoord.xy),m=textureSize(tW,0)-1; vec2 a=texelFetch(tW,c,0).rg; float l=0.; l+=texelFetch(tW,clamp(c+ivec2(1,0),ivec2(0),m),0).r+texelFetch(tW,clamp(c-ivec2(1,0),ivec2(0),m),0).r+texelFetch(tW,clamp(c+ivec2(0,1),ivec2(0),m),0).r+texelFetch(tW,clamp(c-ivec2(0,1),ivec2(0),m),0).r-4.*a.r;
 vec2 p=gl_FragCoord.xy/vec2(m+1)*size,d=seg.zw-seg.xy; float t=clamp(dot(p-seg.xy,d)/max(dot(d,d),1e-3),0.,1.),q=length(p-seg.xy-d*t); float v=a.g+l*.23-a.r*.012-push*exp(-q*q/900.); v*=.955; o=vec4((a.r+v)*.992,v,0.,1.); }`;
const SHARE = `uniform sampler2D tH,tD,tC; uniform float px,S; uniform vec4 fe,ptr,sft; uniform vec3 Lk; uniform vec2 dk; uniform float ramp;
// 経糸を上から下へ走る光。頭は鋭く、尾を引く
float spark(float cx,float y){ float h=h1(cx,11.); if(h<.80) return 0.; float s=(fract(h1(cx,3.)*7.3+time*(.30+.34*h1(cx,9.))+y/size.y)-.5)*size.y; return s>0.?exp(-s/(70.+90.*h)):exp(s/5.); }
vec3 dye(float x,float Yt,float lod){ vec3 c=textureLod(tD,vec2((x+.5)/ncol,(Yt+.5)/(L*NS)),lod).rgb; return c*c; }
// 糸の艶。mt：0 絹と毛、1 金属の糸、2 灯り（みずから明るい）
vec3 lit(vec3 T,vec3 N,vec3 P,vec3 base,float ks,float gl,float mt,float oc){ bool me=mt>.5&&mt<1.5,gw=mt>1.5; vec3 hi=me?vec3(1.30,.86,.20):gw?base*.6:base*2.7+vec3(.075,.062,.045),c=base*(me?vec3(.58,.41,.24):vec3(gw?.84:.26))*oc;
 for(int i=0;i<2;i++){ vec3 D; float I; if(i==0){ D=Lk; I=1.; } else { vec3 d=ptr.xyz-P; float r2=dot(d,d); D=d*inversesqrt(r2); I=ptr.w*ptr.z*ptr.z/r2; } vec3 H=normalize(D+vec3(0,0,1)); float tl=dot(T,D),th=dot(T,H),nl=dot(N,D),df=sqrt(max(0.,1.-tl*tl))*clamp(nl*.9+.10,0.,1.),s2=max(0.,1.-th*th),sp=(.45*pow(s2,gl)+1.05*pow(s2,gl*4.6))*smoothstep(-.05,.5,nl);
  c+=I*oc*((me?base*mix(vec3(1.06,.72,.42),vec3(1.02,1.06,1.10),df):base)*df*(me?1.12:gw?.42:1.46)+hi*sp*ks); } return c; }
// 明るい所の詰め方：色ごとに詰める（金は黄へ寄る）のと、色相を保って詰めるのを混ぜる
vec3 tone(vec3 c){ float m=max(max(c.r,max(c.g,c.b)),1e-4),k=m<.62?m:.62+.38*(1.-exp((.62-m)/.38)); vec3 v=min(c,.62)+.38*(1.-exp(-max(c-.62,0.)/.38)); return pow(max(mix(c*k/m,v,.7),0.),vec3(1./2.2)); }
float lift(float cx){ return mix(step(mod(cx+sft.x,4.),.5),step(mod(cx+sft.y,4.),.5),sft.z); }
// 織り口の上の、開いた経糸。z：上がり具合、返り値は糸の幅の中の位置（-1〜1）
float strand(vec2 q,float ya,out float cx,out float z,out float cv){ cx=floor(q.x/cell); z=lift(cx)*smoothstep(0.,70.,ya)*(1.-.8*smoothstep(90.,240.,ya)); float w=mix(.74,1.02,z),t=(fract(q.x/cell)*2.-1.)/w; cv=smoothstep(1.12,.70,abs(t)); return clamp(t,-1.,1.); }
`;
const SHD = HD + SHARE + `uniform sampler2D tP,tQ; uniform vec2 kn; uniform float S0,RO,SOFT,un; out vec4 o;
vec3 shade(vec2 p){ float yy=p.y,nr=0.; if(p.y<RO){ nr=(RO-p.y)/RO*.90; yy=RO-RO*asin(nr)/.90; } // 画面の下で、布が巻き取りの棒にまわり込む
 vec4 h=texture(tH,p/size); vec2 q=vec2(p.x,yy)+h.yz*cell*3.3; float u=((fe.z-q.x)*fe.w-sft.w)/ramp,F=floor(fe.x+fe.y*smoothstep(.45,1.,u)),Y=q.y/cell+S,row=floor(Y),cx=floor(q.x/cell); vec3 col,P=vec3(p,h.x);
 if(row<F){ ivec2 ts=textureSize(tP,0),c=clamp(ivec2(int(cx),int(row-S0)),ivec2(0),ts-1); vec4 d=texelFetch(tP,c,0),rl=texture(tQ,vec2(q.x/cell,Y-S0)/vec2(ts)); int b=int(d.g*255.+.5),raw=int(d.r*255.+.5),id=raw%64; bool wf=(b&1)!=0,open=(b&8)!=0;
  vec2 f=vec2(fract(q.x/cell),fract(Y))*2.-1.; float t=wf?f.y:f.x,r=wf?f.x:f.y,e=r<0.?((b&2)!=0?0.:1.):((b&4)!=0?0.:1.),tw=h1(wf?row+3000.:cx,3.); t/=1.-.34*e*smoothstep(.2,1.,abs(r)); float aa=.19+.12*max(0.,6.-px*cell),cv=smoothstep(.97+aa,.97-aa,abs(t)); t=clamp(t,-1.,1.); // 沈む端ほど細い。aa：画素が粗いほど、縁をやわらかく
  vec2 sl=h.yz-(rl.xy-.5)*2.9; float al=-sign(r)*e*smoothstep(.05,1.,abs(r))*.62,rk=nr/sqrt(1.-nr*nr); vec3 N,T; if(wf){ N=vec3(-sl.x-al,-sl.y+t*.9-rk,1.); T=vec3(1.,0.,sl.x+al+(tw-.5)*.08); } else { N=vec3(-sl.x+t*.9,-sl.y-al-rk,1.); T=vec3(0.,1.,sl.y+al+rk+(tw-.5)*.10); }
  vec3 wc=dye(cx,row+(raw>63?dk.y:dk.x),0.),base=wc; float ks=.30,gl=12.,mt=0.; vec4 pc=texelFetch(tC,ivec2(id,int(raw>63?kn.y:kn.x)),0); vec3 wv=pc.rgb*pc.rgb;
  if(!wf){ if(!open) base=mix(wc,wv,.90)*.70; } else if(id==0) base=wc*.70; else { base=wv; mt=floor(pc.a*2.+.25); if(mt==1.){ float g1=h1(floor((cx+3.*row)/8.)*1.7,row); base*=.86+.28*g1; T.z+=(g1-.5)*.26; ks=.52; gl=14.; } }
  float ply=sin(6.2832*((wf?q.x/cell:Y)*.85+t*.34+tw)); base*=(.94+.12*tw)*(.4+1.2*d.b)*(1.+.05*ply); // 撚り
  float oc=(1.-.40*pow(abs(t),3.))*(1.-.30*e*r*r)*(1.-.45*d.a)*mix(.36,1.,cv); col=lit(normalize(T),normalize(N),P,base,ks,gl,mt,oc); float dn=F-Y; col*=1.+.30*exp(-dn/7.); col*=1.-.35*exp(-dn*.8); if(!wf) col+=(wc*1.4+vec3(.50,.32,.10))*spark(cx,p.y)*exp(-dn*cell/(70.*un))*cv; if(tr.x>-5.){ float g=ageW(cx,row); if(g>0.) col+=(base*2.1*exp(-g*6.)+vec3(.95,.62,.20)*exp(-g*24.))*cv*(.35+.65*h1(row,214.))*mix(.25,1.,smoothstep(28.,34.,row-8.)); else col*=1.-.55*exp(g*16.); } if(nr>0.) col*=mix(1.,.40,smoothstep(.15,.90,nr)); }
 else { float ya=(Y-F)*cell,z,cv,t=strand(q,ya,cx,z,cv),tw=h1(cx,3.),g=tr.x-wake(vec2((cx+.5)*cell,p.y))-.24*h1(cx,215.),k=row+(tr.x>-5.&&g>0.?dk.y:dk.x); vec3 wc=dye(cx,k,0.),T=normalize(vec3(0.,1.,mix(-.05,.16,z)*(1.-smoothstep(40.,190.,ya))+(tw-.5)*.16+.07*sin(ya*.009+tw*9.+time*.3))),N=normalize(vec3(t*1.05,0.,1.)),c=lit(T,N,P,wc,.46,15.,0.,mix(.62,1.08,z)*(1.-.42*t*t)); float sp=spark(cx,p.y); c+=(wc*1.6+vec3(.74,.48,.17))*sp*(1.-.8*t*t); if(tr.x>-5.&&g>0.) c+=(wc*2.6*exp(-g*6.)+vec3(.80,.52,.18)*exp(-g*16.))*(1.-t*t);
  // これから織る図案が、先に糸の上へ点で現れ、織り口に近いほど埋まる
  float up=ya/cell; if(up<54.){ ivec2 ts=textureSize(tP,0); vec4 d=texelFetch(tP,clamp(ivec2(int(cx),int(row-S0)),ivec2(0),ts-1),0); int b=int(d.g*255.+.5),raw=int(d.r*255.+.5); if((b&1)==0&&raw%64>0){ float pr=((b&8)!=0?.42:.70)*exp(-up/11.),on=step(h1(cx+floor(time*5.+h1(cx,row)*9.)*131.,row),pr); vec4 pc=texelFetch(tC,ivec2(raw%64,int(raw>63?kn.y:kn.x)),0); float fy=fract(Y)*2.-1.; c=mix(c,(pc.rgb*pc.rgb*1.25+.05)*(1.-.5*t*t),on*smoothstep(1.,.55,abs(fy))); } }
  vec3 sh=mix(wc*.05,c,cv),av=dye(cx,k,2.6)*.72; col=mix(av,sh,mix(1.,SOFT,smoothstep(20.,200.,ya))); col*=mix(.42,1.,smoothstep(-6.,40.,ya)); }
 vec2 vg=p/size-.5; col*=1.-.30*dot(vg,vg); return tone(col); }
void main(){ vec2 f=gl_FragCoord.xy,e=vec2(.25,.125); vec3 c=(shade((f+e)/px)+shade((f-e)/px))*.5; o=vec4(c+(h1(f.x,f.y)-.5)/255.,1.); }`; // 1 画素を 2 点で見る：糸の溝が画素より細いので、1 点だと起伏に沿って薄い縞が出る
// 杼と金の糸。前に上がっている経糸の所は描かない
const SHU = HD + SHARE + `uniform vec4 sh; out vec4 o;
vec4 boat(vec2 q){ float X=q.x/sh.y; if(abs(X)>=1.) return vec4(0.); float w=sh.z*pow(1.-pow(abs(X),2.3),.72),d=abs(q.y)-w,a=smoothstep(.6,-.6,d); if(a<=0.) return vec4(0.); float t=q.y/max(w,.01); vec3 N=normalize(vec3(sign(X)*pow(abs(X),3.)*1.3,t*1.05,sqrt(max(1.-t*t*.8,.04)))); vec3 H=normalize(Lk+vec3(0,0,1)); float g=.5+.5*sin(q.y*1.7+3.*sin(q.x*.013)+q.x*.02); vec3 b=mix(vec3(.80,.72,.60),vec3(.90,.84,.74),g); float tip=smoothstep(.80,.83,abs(X)); b=mix(b,vec3(.86,.58,.20),tip); vec3 R=reflect(vec3(0,0,-1),N); float env=smoothstep(.30,.62,R.y)*smoothstep(.98,.75,R.y); vec3 c=b*(.24+.92*max(dot(N,Lk),0.))+env*mix(.30,.75,tip)*mix(vec3(1.),vec3(1.,.82,.45),tip)+pow(max(dot(N,H),0.),60.)*.7;
 vec2 s=vec2(q.x/(sh.y*.46),q.y/(sh.z*.46)); float sl=max(abs(s.y),length(vec2(max(abs(s.x)-.86,0.)/.14,s.y))); if(abs(s.x)>.86) sl=length(vec2((abs(s.x)-.86)/.14,s.y)); float in_=smoothstep(1.06,.96,sl); if(in_>0.){ float ty=clamp(q.y/(sh.z*.40),-1.,1.),k=q.x*1.9+q.y*.35; vec3 n=normalize(vec3(.35*cos(k),ty*1.1,.75)); float dl=max(dot(n,Lk),0.); vec3 gc=mix(vec3(.60,.22,.02),vec3(1.,.60,.12),dl)*(.22+1.15*dl)*(.84+.16*sin(k))+vec3(1.,.82,.45)*pow(max(dot(n,H),0.),24.)*.75; gc*=1.-.75*smoothstep(.55,1.,abs(ty)); c=mix(c,gc,in_); c*=1.-.45*in_*(1.-smoothstep(.0,.35,1.-sl)); }
 return vec4(c,1.)*a; }
void main(){ vec2 p=gl_FragCoord.xy/px; vec4 h=texture(tH,p/size); vec2 q=p+h.yz*cell*3.3; float F0=(fe.x-S)*cell,B=fe.y*cell,ub=(fe.z-q.x)*fe.w-sft.w,u=ub/ramp,k=clamp(1.-u,0.,1.),yT=ub>0.?F0+B+(sh.x-B)*k*k:F0,sl=ub>0.?2.*(sh.x-B)*k/ramp:0.,cs=inversesqrt(1.+sl*sl); vec4 c=vec4(0.); float y0=F0+B*smoothstep(.45,1.,u),ya=q.y-floor(y0/cell+.001)*cell,cx,z,cv; strand(q,max(ya,0.),cx,z,cv);
 float inb=step(ub,0.)*step(-sft.w*1.2,ub); // 杼の胴の中を通る所
 { float ds=(q.y-yT+6.)*cs; c.a=.42*smoothstep(9.,0.,abs(ds))*step(0.,ub); vec2 b=q-vec2(fe.z,F0+sh.x)-vec2(5.,-11.); float X=abs(b.x)/(sh.y*1.02+sh.w*.5); float w=sh.z*pow(max(1.-pow(min(X,1.),2.3),0.),.72); c.a=max(c.a,.60*smoothstep(8.,-6.,abs(b.y)-w)*step(X,1.)); }
 { float rr=2.0,d=(q.y-1.-yT)*cs,t=d/rr,a=smoothstep(1.25,.8,abs(t))*(1.-inb); if(a>0.){ float tw=sin((q.x*fe.w+d*1.1)*1.05); vec3 n=normalize(vec3(.28*tw,clamp(t,-1.,1.)*1.05,.8)),H=normalize(Lk+vec3(0,0,1)); float dl=max(dot(n,Lk),0.); vec3 g=mix(vec3(.62,.22,.02),vec3(1.,.60,.12),dl)*(.34+1.15*dl)*(.88+.12*tw)+vec3(1.,.84,.50)*pow(max(dot(n,H),0.),18.)*.9; c=vec4(g,1.)*a+c*(1.-a); } }
 { vec2 b=q-vec2(fe.z,F0+sh.x); vec4 s=vec4(0.); if(sh.w<2.) s=boat(b*vec2(fe.w,1.)); else { for(int i=0;i<12;i++) s+=boat((b+vec2((float(i)+.5)/12.-.5,0.)*sh.w)*vec2(fe.w,1.)); s/=12.; } c=s+c*(1.-s.a); }
 float fr=cv*smoothstep(.35,.8,z)*smoothstep(4.,16.,ya); c*=1.-fr*.94; o=vec4(c.a>0.?tone(c.rgb/c.a)*c.a:vec3(0.),c.a); }`;

// 型紙の中の位置（x, y, 幅, 高さ）
const BG = {
  tree: [0, 0, 330, 220],
  reef: [0, 220, 262, 128],
  anem: i => [...(i < 3 ? [262 + 64 * i, 220] : i < 11 ? [64 * (i - 3), 348] : [0, 386]), 64, 38],
  leaf: i => [64 + 30 * i, 386, 30, 30],
  tang: i => [244 + 40 * i, 386, 40, 30],
  clown: i => [34 * i, 424, 34, 20],
  blue: i => [204 + 30 * i, 424, 30, 18]
};
const TALL = 165,
  GOLD = 1,
  GLOW = 2,
  sin = Math.sin,
  fr = (x, n) => mod(Math.floor(x), n),
  LINE = {
    62: '#E4533C',
    63: ['#F3A92B', GOLD]
  };
// 5 つの場面。dye：経糸の染め（色と、画面の高さの中の位置）、pal：緯糸の色、fig・box・n：人の連続コマ、sec・adv：1 周の秒と、そのあいだに進む目
// ph：開いた瞬間の歩きの位相。place(h) → 人の左下 ox、左右の反転、背景の寸法 c。sprites(時刻, h, 置く関数, 場面が始まってからの秒)。h は中央から端までの目の数で、小さければ縦の構図
const SCN = [{
  fig: 'fig0.png',
  box: [150, 196],
  n: 108,
  sec: 4.5,
  adv: 385,
  ph: .285,
  place: h => h < TALL ? {
    ox: -75,
    c: [0, 150, clamp(h * .97, 72, 104), 62]
  } : {
    ox: -49,
    c: [26, 152, 112, 84]
  },
  dye: [['#FADCC6', 0], ['#F8C3A2', .16], ['#F0856A', .40], ['#CF4F56', .62], ['#1B488A', .80], ['#0F356B', .92]],
  pal: {
    1: '#141B33',
    2: '#DD946F',
    31: '#B96C4F',
    3: '#14356B',
    4: '#0F2850',
    5: '#0D2145',
    6: '#0A1935',
    7: '#F6EFE0',
    8: '#CFC4B0',
    9: '#E4533C',
    10: '#F6EFE0',
    11: '#4C76B4',
    13: '#2A1D2C',
    14: '#E29D78',
    15: '#E4533C',
    16: '#B83C2D',
    17: '#173C74',
    18: '#102B57',
    19: '#F6EFE0',
    20: '#CFC4B0',
    21: '#FBF5E6',
    22: '#173C74',
    23: '#FF9A80',
    32: ['#F99C1C', GOLD],
    33: ['#FFDC96', GOLD],
    34: '#0F3063',
    35: '#E4533C',
    36: ['#FFC636', GOLD]
  }
}, {
  fig: 'fig1.png',
  box: [170, 190],
  n: 40,
  sec: 1.6,
  adv: 124,
  place: h => ({
    ox: h < TALL ? -78 : -96,
    c: [0, 0, 0, 0]
  }),
  dye: [['#DDE7C4', 0], ['#BFDDB4', .16], ['#69B78F', .40], ['#2A8A72', .62], ['#14605E', .80], ['#0E3D57', .92]],
  pal: {
    1: '#2A1D2C',
    2: '#DD946F',
    31: '#B96C4F',
    3: '#FBF3E0',
    4: '#D8CDB6',
    5: '#12315F',
    6: '#0E2347',
    7: '#F6EFE0',
    8: '#CFC4B0',
    9: '#E4533C',
    10: '#F2A93B',
    11: '#EE8468',
    24: '#F6C04A',
    25: '#1C7A50',
    26: '#F9F6EA',
    27: '#FFFFFF',
    28: '#D98F45',
    29: '#12315F',
    34: '#11434F',
    35: '#F6C23E',
    36: '#EE6B2D',
    37: '#FBF1DC',
    38: '#C24A1C',
    39: '#EBCB97',
    40: '#B77F48',
    41: '#F58A1F',
    42: '#FCC934',
    43: '#D93A2C',
    44: '#FFE9BC',
    45: '#1C6B45',
    46: '#CF8F1E',
    47: '#FFE48A'
  }
}, {
  fig: 'fig2.png',
  box: [92, 184],
  n: 72,
  sec: 6,
  adv: 0,
  place: h => h < TALL ? {
    ox: -78,
    c: [-999, -40, 0, 0]
  } : {
    ox: -156,
    c: [-196, -60, 0, 0]
  },
  dye: [['#125A86', 0], ['#1A7E9C', .16], ['#38B4BC', .40], ['#2A9DBB', .62], ['#1A6299', .80], ['#0E3A78', .92]],
  sprites(t, h, put, age) {
    const tall = h < TALL,
      x0 = tall ? -96 : -38,
      xa = tall ? -94 : -76;
    for (let i = 0; i < 7; i++) {
      const a = -t * .20 - i * .36 - .16 * sin(i * 4.1);
      put(BG.tang(fr(t * 5 + i * 1.7, 6)), (tall ? 62 : 132) + (tall ? 60 : 104) * Math.cos(a) - 20, (tall ? 190 : 172) + 25 * sin(a) + 9 * sin(i * 2.7) + 3 * sin(t * .8 + i), sin(a) > 0);
    }
    for (let i = 0; i < 6; i++) put(BG.blue(fr(t * 8 + i * 2.3, 6)), mod(t * 24 + i * 22 + 9 * sin(i * 3.1), 2 * h + 140) - h - 90, 212 + 9 * sin(i * 1.9) + 3 * sin(t * 1.3 + i));
    put(BG.reef, x0 + 256, 32, 1);
    put(BG.reef, x0, 32);
    put(BG.anem(fr(t * 7, 12)), xa, 42);
    put(BG.clown(fr(t * 6, 6)), xa + 6 + 9 * sin(t * .7), 84 + 4 * sin(t * 1.1), sin(t * .7 + 1.57) < 0);
    put(BG.clown(fr(t * 6 + 3, 6)), xa + 22 + 7 * sin(t * .6 + 2), 68 + 3 * sin(t * .9 + 1), sin(t * .6 + 3.57) < 0);
    put(BG.tang(fr(t * 4, 6)), (tall ? 18 : -52) + 4 * sin(t * .5) + 210 * Math.exp(-age * 1.15), 146 + 5 * sin(t * .9), 1);
  },
  pal: {
    1: '#141B33',
    2: '#DD946F',
    31: '#B96C4F',
    3: '#FBF5E6',
    4: '#D8D2C2',
    5: '#12315F',
    6: '#0C2145',
    7: '#F6EFE0',
    8: '#CFC4B0',
    10: '#F0603F',
    11: '#8FB6D2',
    33: '#D5F5EC',
    34: '#0D2B59',
    35: '#3F7DB8',
    36: '#F2654C',
    37: '#FBE6D8',
    38: '#C73558',
    39: '#F2B441',
    40: '#2E9C86',
    41: '#1C6E62',
    42: '#EADBB8',
    43: '#FFF0BE',
    44: '#CDB98F',
    45: '#FBCB2E',
    46: '#E39A1B',
    47: '#101B33',
    48: '#2150B0'
  }
}, {
  fig: 'fig3.png',
  box: [134, 172],
  n: 96,
  sec: 8,
  adv: 0,
  place: h => ({
    ox: h < TALL ? -62 : 34,
    flip: 1,
    c: [0, 0, 0, 0]
  }),
  dye: [['#FAEFD8', 0], ['#FBE6BE', .16], ['#F7CF8E', .40], ['#E9AC62', .62], ['#2B568C', .82], ['#0F356B', .92]],
  sprites(t, h, put) {
    const tall = h < TALL;
    put(BG.tree, tall ? -176 : -h - 6, tall ? 38 : 18);
    for (let i = 0; i < 11; i++) {
      const p = mod(t * (.055 + .016 * sin(i * 5.1)) + i * .618, 1),
        x = (tall ? -10 : -70) + (tall ? 70 : 150) * sin(i * 3.7 + 1) + 46 * p + 17 * sin(p * 13 + i * 2.4);
      put(BG.leaf(fr(t * 2.6 * (.7 + .3 * sin(i)) + i, 6)), x, 205 - 180 * p, 0, i % 4 === 3);
    }
  },
  pal: {
    1: '#2A1D2C',
    2: '#E2A27F',
    31: '#BC7A5A',
    3: '#28558A',
    4: '#1D406C',
    5: '#14305E',
    6: '#0E2347',
    7: '#3A2A2C',
    8: '#2A1D1F',
    9: '#EDA32B',
    10: '#F6EFE0',
    11: '#7FA6DD',
    12: '#F6F3EA',
    24: '#7A3526',
    28: '#FFFFFF',
    34: '#14305E',
    35: '#DFA95D',
    36: '#3A2430',
    37: '#A32B3E',
    38: '#DB3D27',
    39: '#F26A3A',
    40: '#F4AE32',
    43: '#AF7439'
  }
}, {
  fig: 'fig4.png',
  box: [170, 186],
  n: 96,
  sec: 7,
  adv: 0,
  place: h => h < TALL ? {
    ox: -84,
    c: [4, 216, 96, 34]
  } : {
    ox: -84,
    c: [8, 206, 146, 40]
  },
  dye: [['#2A5C9E', 0], ['#24549A', .16], ['#1D478A', .40], ['#163B74', .62], ['#0F2E60', .80], ['#0B2652', .92]],
  pal: {
    1: '#151A30',
    2: '#E09A76',
    31: '#B96C4F',
    3: '#E2553F',
    4: '#B23C2F',
    5: '#3A6BB0',
    6: '#264E88',
    7: '#F6EFE0',
    8: '#CFC4B0',
    9: '#E2553F',
    10: '#FFFFFF',
    11: '#FF9A80',
    24: '#12305F',
    25: '#8FB0DC',
    26: '#FFFDF4',
    28: '#F6EFE0',
    29: '#17386F',
    30: '#FFFFFF',
    32: ['#FFC54E', GLOW],
    33: ['#F09438', GLOW],
    34: '#0A2148',
    35: ['#D9822C', GLOW],
    36: ['#FFE293', GLOW],
    37: '#F4F3EC',
    38: '#0E2A56',
    39: ['#FFC65A', GLOW],
    41: '#E2553F',
    42: ['#FFF3D6', GLOW]
  }
}];
async function create(cv, o = {}) {
  const base = new URL(o.dir, location.href),
    fixed = o.at != null;
  const g = cv.getContext('webgl2', {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance'
  });
  if (!g) throw Error('WebGL2 が使えない');
  g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float');
  const prog = f => {
    const p = g.createProgram(),
      hs = [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, f]].map(([t, s]) => {
        const h = g.createShader(t);
        g.shaderSource(h, s);
        g.compileShader(h);
        g.attachShader(p, h);
        return h;
      });
    g.linkProgram(p);
    return {
      p,
      hs
    };
  };
  const link = q => {
    if (!g.getProgramParameter(q.p, g.LINK_STATUS)) throw Error(q.hs.map(h => g.getShaderInfoLog(h)).join('') || g.getProgramInfoLog(q.p));
    q.u = {};
    for (let i = g.getProgramParameter(q.p, g.ACTIVE_UNIFORMS); i--;) {
      const a = g.getActiveUniform(q.p, i);
      q.u[a.name.replace('[0]', '')] = {
        l: g.getUniformLocation(q.p, a.name),
        t: a.type
      };
    }
  };
  const tex = (w, h, i, f, t, d, fl = g.NEAREST, mip) => {
    const x = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, x);
    if (d && d.width) g.texImage2D(g.TEXTURE_2D, 0, i, f, t, d);else g.texImage2D(g.TEXTURE_2D, 0, i, w, h, 0, f, t, d || null);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, fl);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : fl);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, mip ? g.REPEAT : g.CLAMP_TO_EDGE);
    return x;
  };
  const rgba = (w, h, fl) => tex(w, h, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, null, fl),
    flt = (w, h) => tex(w, h, g.RGBA16F, g.RGBA, g.HALF_FLOAT, null, g.LINEAR);
  const fbo = (...t) => {
    const f = g.createFramebuffer();
    g.bindFramebuffer(g.FRAMEBUFFER, f);
    t.forEach((x, i) => g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0 + i, g.TEXTURE_2D, x, 0));
    g.drawBuffers(t.map((_, i) => g.COLOR_ATTACHMENT0 + i));
    return f;
  };
  const VEC = {
    [g.FLOAT_VEC2]: 'uniform2fv',
    [g.FLOAT_VEC3]: 'uniform3fv',
    [g.FLOAT_VEC4]: 'uniform4fv'
  };
  const pass = (q, f, w, h) => {
    g.bindFramebuffer(g.FRAMEBUFFER, f);
    g.viewport(0, 0, w, h);
    g.useProgram(q.p);
    let k = 0;
    for (const n in q.u) {
      const v = V[n],
        {
          l,
          t
        } = q.u[n];
      if (v instanceof WebGLTexture) {
        g.activeTexture(g.TEXTURE0 + k);
        g.bindTexture(g.TEXTURE_2D, v);
        g.uniform1i(l, k++);
      } else if (typeof v === 'number') g.uniform1f(l, v);else g[VEC[t]](l, v);
    }
    g.drawArrays(g.TRIANGLES, 0, 3);
  };
  const load = async f => {
    const r = await fetch(new URL(f, base));
    if (!r.ok) throw Error(f);
    const im = await createImageBitmap(await r.blob(), {
        colorSpaceConversion: 'none',
        premultiplyAlpha: 'none'
      }),
      t = tex(0, 0, g.R8, g.RED, g.UNSIGNED_BYTE, im);
    return {
      t,
      w: im.width
    };
  };
  const P = {
      dye: prog(DYE),
      pat: prog(PAT),
      wea: prog(WEA),
      hgt: prog(HGT),
      wav: prog(WAV),
      shd: prog(SHD),
      shu: prog(SHU)
    },
    NS = SCN.length,
    MAX = 44;
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0);
  g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  g.pixelStorei(g.UNPACK_ALIGNMENT, 1);
  const V = {
    fold: 2.3,
    sp: new Float32Array(MAX * 4),
    sr: new Float32Array(MAX * 4),
    bg: tex(1, 1, g.R8, g.RED, g.UNSIGNED_BYTE, new Uint8Array(1)),
    st: SCN.flatMap(s => s.dye.flatMap(([c, p]) => [...lin(c), p]))
  };
  {
    const d = new Uint8Array(64 * NS * 4);
    SCN.forEach((s, k) => {
      for (const [i, c] of Object.entries({
        ...s.pal,
        ...LINE
      })) {
        const [h, m] = [c].flat();
        d.set([...lin(h).map(v => Math.round(Math.sqrt(v) * 255)), (m || 0) * 127], (k * 64 + +i) * 4);
      }
    });
    V.tC = tex(64, NS, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, d);
  } // 色の表（場面 × 番号）
  // はじめに要る絵だけを待ち、残りは描き始めてから取る（来るまでは、次の場面へ進まずに織り続ける）
  let ready = false;
  const first = load(SCN[0].fig),
    rest = async () => {
      const [b, ...f] = await Promise.all([load('bg.png'), ...SCN.slice(1).map(s => load(s.fig))]);
      V.bg = b.t;
      f.forEach((s, i) => {
        SCN[i + 1].sheet = s;
      });
      ready = true;
    };
  Object.values(P).forEach(link);
  const sheet0 = await first,
    sheets = SCN.map(() => sheet0);
  if (fixed || o.t) await rest();else rest().catch(e => console.warn(e));

  // 時間の表（1 場面）：杼が一息に横切り、航跡で布ぜんぶを染め替える → 速く 3 段 → ゆっくり 4 段
  const TP = .95,
    FAST = [.40, .34, .34],
    SLOW = [1.35, 1.35, 1.35, 1.35],
    DUR = [TP, ...FAST, ...SLOW],
    TRD = 2.1,
    sum = a => a.reduce((x, y) => x + y),
    per = sum(DUR),
    T0 = TP + sum(FAST) + .5,
    LOW = 8,
    S0 = LOW - 4;
  let W,
    H,
    R,
    L,
    ncol,
    nr,
    half,
    T,
    passes,
    fEnd,
    cell,
    px,
    un,
    fine = 1;
  function layout() {
    W = cv.clientWidth || 1;
    H = cv.clientHeight || 1;
    // 1 目の大きさ：縦長では幅、横長では高さに合わせる（1/4 画素きざみにして、縞を出さない）。描く画素は、粗い画面では縦横 2 倍に描いて縮め（ちょうど 2 倍だと縞が出ない）、全体で 830 万画素まで
    cell = W < H * .8 ? Math.max(2, Math.min(W / 150, H / 300)) : Math.max(1.75, Math.floor(H / 75) / 4);
    const d = devicePixelRatio;
    px = Math.min(d < 1.6 ? 2 * d : Math.max(2, Math.min(6 / cell, d)), Math.sqrt(83e5 / (W * H))) * fine;
    if (o.px) px = o.px;
    cv.width = Math.round(W * px);
    cv.height = Math.round(H * px);
    un = Math.min(1.25, H / 900);
    R = Math.ceil(H / cell);
    L = R + 48;
    ncol = Math.ceil(W / cell) + 1;
    nr = R + 10;
    half = ncol / 2; // half：画面の中央から端までの目の数。場面の組み立ては、これで変わる
    {
      let t = 0,
        f = Math.round(R * .735);
      passes = DUR.map((d, i) => {
        const p = {
          s: t,
          d,
          b: i ? i > FAST.length ? 4 : 5 : 0,
          f
        };
        t += d;
        f += p.b;
        return p;
      });
      fEnd = f;
    }
    if (T) {
      for (const x of T.tex) g.deleteTexture(x);
      for (const x of T.fb) g.deleteFramebuffer(x);
    }
    const hw = Math.ceil(W / 6),
      hh = Math.ceil(H / 6),
      DH = 1024,
      tA = rgba(ncol, nr),
      tP = rgba(ncol, nr),
      tQ = rgba(ncol, nr, g.LINEAR),
      tH = flt(hw, hh),
      w = [flt(hw, hh), flt(hw, hh)],
      tD = tex(ncol, DH, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, null, g.LINEAR, true),
      fA = fbo(tA),
      fP = fbo(tP, tQ),
      fH = fbo(tH),
      fw = w.map(x => fbo(x)),
      fD = fbo(tD);
    T = {
      hw,
      hh,
      fA,
      fP,
      fH,
      w,
      fw,
      tex: [tA, tP, tQ, tH, tD, ...w],
      fb: [fA, fP, fH, fD, ...fw]
    };
    Object.assign(V, {
      L,
      R,
      LOW,
      ncol,
      cell,
      size: [W, H],
      DH,
      px,
      un,
      RO: 60 * un,
      tA,
      tP,
      tQ,
      tH,
      tD,
      ramp: Math.min(320, W * .42),
      SOFT: clamp(.30 + (d - 1) * .25, .30, .55)
    });
    g.disable(g.BLEND);
    pass(P.dye, fD, ncol, DH);
    g.bindTexture(g.TEXTURE_2D, tD);
    g.generateMipmap(g.TEXTURE_2D);
    for (const f of fw) {
      g.bindFramebuffer(g.FRAMEBUFFER, f);
      g.clearColor(0, 0, 0, 1);
      g.clear(g.COLOR_BUFFER_BIT);
    }
  }
  let raf = 0,
    was = 0,
    wall = o.at ?? (o.t || 0),
    clk = wall + T0,
    rush = 0,
    hold = null,
    off = 0,
    slow = 0,
    seen = 0;
  const M = {
    x: 0,
    y: 0,
    lx: 0,
    ly: 0,
    w: 0,
    on: 0,
    push: 0
  };
  // 出ている場面 A と、染め替えの先の B の、図案の値
  function scenes(two) {
    let n = 0;
    const list = [[], []];
    V.kw = [0, 0, 0, 0];
    V.kn = [0, 0];
    V.dk = [0, 0];
    two.forEach((k, b) => {
      const i = mod(k, NS),
        s = SCN[i],
        c = 'AB'[b],
        q = s.place(half),
        sh = s.sheet || sheets[i];
      V.kw[b] = V.kn[b] = i;
      V.dk[b] = i * L;
      const u = wall / s.sec + (s.ph || 0);
      V.kw[2 + b] = mod(u * s.adv, 8400);
      V['fig' + c] = sh.t;
      V['bx' + c] = [...s.box, Math.floor(sh.w / s.box[0]), s.n];
      V['or' + c] = [q.ox, 28, q.flip || 0, Math.floor(u * s.n) % s.n];
      V['c' + c] = q.c;
      if (ready && (!b || V.tr[0] > -5)) s.sprites?.(wall, half, (r, x, y, flip = 0, front = 0) => list[+front].push([Math.round(x), LOW + Math.round(y), +flip, b, ...r]), clk - k * per);
    });
    for (const a of list.flat().slice(0, MAX)) {
      V.sp.set(a.slice(0, 4), n * 4);
      V.sr.set(a.slice(4), n++ * 4);
    }
    V.ns = [list[0].length, n];
  }
  function draw(now) {
    const gap = was ? now - was : 0,
      dt = fixed ? 0 : clamp(gap / 1000, 0, .1),
      NP = passes.length;
    was = now;
    wall += dt;
    let k = Math.floor(clk / per);
    clk += dt * (rush && clk - k * per > TRD ? 8 : 1);
    if (!ready) clk = Math.min(clk, per - .02);
    k = Math.floor(clk / per);
    let t = clk - k * per;
    const at = t => {
      let j = NP - 1;
      while (j > 0 && passes[j].s > t) j--;
      return j;
    };
    let j = at(t);
    if (rush && t > TRD) {
      if (rush === 1) rush = 2 + k * NP + j;else if (rush !== 2 + k * NP + j) {
        rush = 0;
        if (j) {
          hold = {
            k: k + 1,
            f: passes[j].f
          };
          off -= NP - j;
          clk = ++k * per;
          t = j = 0;
        }
      }
    } // 押されたら、いまの段を走り切ってから染め替える
    if (dt && gap < 200 && ++seen > 20) {
      slow = slow * .96 + (gap > 21 ? .04 : 0);
      if (slow > .6 && fine > .6) {
        fine *= .74;
        layout();
        slow = seen = 0;
      }
    } // 遅い機種では、画素を段々に粗くする
    const a = passes[j],
      u = clamp((t - a.s) / a.d, 0, 1),
      n = k * NP + j + off,
      dir = mod(n, 2) ? -1 : 1,
      calm = j > FAST.length,
      f0 = hold?.k === k ? hold.f : fEnd,
      F = j ? a.f : f0,
      up = j ? a.b : passes[0].f - f0;
    // 杼：len は半分の長さ。画面の外から外へ走る
    const len = Math.min(118 * un, W * .27),
      mg = len * 1.35,
      run = W + 2 * mg,
      X = -mg + run * (calm ? mix(u, smooth(0, 1, u), .35) : u),
      blur = Math.min(run / a.d * (rush > 1 ? 8 : 1) / 60 * .7, 420);
    const S = LOW,
      F0 = F + LOW,
      B = up * cell,
      fy = F * cell,
      SHED = [0, 2, 1, 3],
      az = 2.36 + .30 * sin(wall * .33),
      el = .74;
    M.w += (M.on - M.w) * .08;
    Object.assign(V, {
      time: wall,
      S,
      S0,
      fy,
      tr: [k > 0 && t < TRD ? t - (mg + len * .8) * TP / run : -9, TP / run, .72 / H, f0 * cell],
      td: mod(n - j, 2) ? -1 : 1,
      fe: [F0, up, dir > 0 ? X : W - X, dir],
      sh: [Math.max(46 * un, B * .55 + 44 * un), len, 17.5 * un, blur < 26 ? 0 : blur],
      sft: [SHED[mod(n + 3, 4)], SHED[mod(n, 4)], smooth(0, .22, u), len * .78],
      kick: j ? 15 * Math.exp(-u * a.d * 1.5) : 0,
      kr: u * a.d * 1150 * un - 60 * un,
      Lk: [Math.cos(az) * Math.cos(el), sin(az) * Math.cos(el), sin(el)],
      ptr: [M.x, M.y, 170 * un, M.w * .9],
      tW: T.w[0],
      seg: [M.lx, M.ly, M.x, M.y],
      push: M.push
    });
    scenes(V.tr[0] > -5 ? [k - 1, k] : [k, k + 1]);
    g.disable(g.BLEND);
    pass(P.pat, T.fA, ncol, nr);
    pass(P.wea, T.fP, ncol, nr);
    if (dt) {
      pass(P.wav, T.fw[1], T.hw, T.hh);
      T.w.reverse();
      T.fw.reverse();
      V.tW = T.w[0];
    }
    M.lx = M.x;
    M.ly = M.y;
    M.push *= .6;
    pass(P.hgt, T.fH, T.hw, T.hh);
    pass(P.shd, null, cv.width, cv.height);
    const y0 = fy + Math.min(0, B) - 16,
      y1 = fy + V.sh[0] + 40 * un;
    g.enable(g.SCISSOR_TEST);
    g.scissor(0, Math.max(0, Math.floor(y0 * px)), cv.width, Math.max(0, Math.ceil((y1 - y0) * px)));
    g.enable(g.BLEND);
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    pass(P.shu, null, cv.width, cv.height);
    g.disable(g.SCISSOR_TEST);
    raf = fixed ? 0 : requestAnimationFrame(draw);
  }
  let on = !o.still;
  const halt = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      was = 0;
    },
    go = () => {
      if (!raf && on) raf = requestAnimationFrame(draw);
    },
    once = () => {
      was = 0;
      draw(performance.now());
      if (!on) halt();
    };
  layout();
  once();
  let vis = true;
  new IntersectionObserver(([e]) => {
    vis = e.isIntersecting;
    vis ? go() : halt();
  }).observe(cv);
  new ResizeObserver(() => {
    if (Math.abs(cv.clientWidth - W) > 1 || Math.abs(cv.clientHeight - H) > 1) {
      layout();
      if (!raf) {
        once();
        if (!vis) halt();
      }
    }
  }).observe(cv);
  const move = e => {
      const b = cv.getBoundingClientRect(),
        x = e.clientX - b.left,
        y = H - (e.clientY - b.top);
      if (!M.on) {
        M.lx = x;
        M.ly = y;
      } else M.push = Math.min(1.6, M.push + Math.hypot(x - M.x, y - M.y) * .035);
      M.x = x;
      M.y = y;
      M.on = 1;
    },
    leave = () => {
      M.on = 0;
    };
  addEventListener('pointermove', move, {
    passive: true
  });
  cv.addEventListener('pointerdown', move, {
    passive: true
  });
  addEventListener('pointerup', e => {
    if (e.pointerType !== 'mouse') leave();
  });
  addEventListener('pointercancel', leave);
  document.documentElement.addEventListener('pointerleave', leave);
  cv.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    on = false;
    halt();
    o.lost?.();
  }, {
    once: true
  });
  return {
    play() {
      on = true;
      go();
    },
    pause() {
      on = false;
      halt();
    },
    get on() {
      return on;
    },
    next() {
      rush ||= 1;
      if (!on) {
        on = true;
        go();
      }
    }
  };
}
window.createLoom = create;
})();
