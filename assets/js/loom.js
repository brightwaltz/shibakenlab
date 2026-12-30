/* ───────────────────────────────────────────────────────────────────────────
   織りかけの朝 — 最初の画面の絵（WebGL 2）。置き場と、描けないときの扱いは hero-loom.jsx。

   1 目ずつの絵を糸の組織に置きかえ、糸 1 本ごとに光を当てる。
     1. 図案：いま見えている布の 1 目ごとに、どの色の緯糸がどれだけ出るかを決める（人は歩きの連続コマ）
     2. 組織：繻子・綾の順番で、経糸と緯糸のどちらが上かを決め、糸のつながりとふくらみを出す
     3. 起伏：布のうねりと、指でなぞった波
     4. 光　：糸の向きで艶を計算する。織り口より上は、染めた経糸だけ
     5. 杼　：金の糸を引いて、経糸のあいだを走る

   window.createLoom(canvas, { dir, still, at, lost }) → { play, pause, on, next }
     dir    型紙（人の連続コマと、小物の props.png）のフォルダ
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
const PAT = HD + `uniform float S0,LOW; uniform sampler2D figA,figB,bg; uniform vec4 bxA,bxB,orA,orB,cA,cB,sp[44],sr[44]; uniform vec2 ns,ages,nw,kn; uniform vec4 eA0,eA1,eB0,eB1,nd[8],ne[8],wa[14],wb[14],mk; layout(location=0) out vec4 o;
struct C{ float id,d,w,t,h; }; vec4 eA,eB; float age; // age：場面が始まってからの秒（染め替えの前の次の場面では負）
const C NONE=C(0.,0.,0.,.5,0.);
C full(float id,float h){ return C(id,1.,0.,.5,h); }
float tx(sampler2D t,vec2 p){ return floor(texelFetch(t,ivec2(p),0).r*255./4.+.5); }
float fig(sampler2D t,vec4 b,vec4 o,vec2 p){ vec2 q=floor(p-o.xy); if(q.x<0.||q.y<0.||q.x>=b.x||q.y>=b.y) return 0.; if(o.z>.5) q.x=b.x-1.-q.x; return tx(t,vec2(q.x+b.x*mod(o.w,b.z),b.y*floor(o.w/b.z)+b.y-1.-q.y)); }
// 綴れ織りのぼかし：段ごとに長さの違う筋で、となりの色へ移る
float hat(vec2 p,float s){ float r=floor(p.y),l=9.+26.*h1(r,s); return h1(r+s*31.,floor((p.x+90.*h1(r,s+1.))/l)); }
// 朝：大きな朝日
C dawn(vec2 p,vec4 q){ C c=NONE; float r=length(p-q.xy),g=1.-smoothstep(0.,q.w,r-q.z); if(g>.02){ c.id=33.; c.d=.50*g*g; } if(r<q.z){ float f=.5+.5*dot(p-q.xy,vec2(.55,-.83))/q.z; c=full(hat(p,3.)<smoothstep(.30,.98,f)?36.:32.,.6); c.t=.5+.04*sin(r*.07-time*.8); } return c; }
void grass(inout C c,vec2 p){ float x=floor(p.x),y=p.y-33.5; if(y>12.) return; if(y<0.){ c=full(34.,.8); return; }
 float a=0.; for(int k=-3;k<4;k++){ float cx=x+float(k),r=h1(cx,41.); if(r<.42){ float hh=2.+7.*h1(cx,43.)*h1(cx,44.),ln=(h1(cx,45.)-.5)*5.; float bx=cx+ln*(y/hh)*(y/hh)+sin(time*1.7+cx*.21)*.5*y/hh; if(y<hh&&abs(x-bx)<.62) a=1.; } if(r>.955){ float hh=6.+3.*h1(cx,46.); if(y<hh-1.&&abs(x-cx)<.6) a=max(a,1.); if(length(vec2(x-cx,(y-hh)*1.1))<1.7) a=2.; } } if(a>.5) c=full(a>1.5?35.:34.,.8); }
// 水槽：水の中の光の筋と泡
C tank(vec2 p,vec4 q){ C c=NONE; float y=p.y,a=p.x+y*.62; float ry=smoothstep(.30,1.,.5+.5*sin(a*.034+.6*sin(time*.19)+time*.13))*(.55+.45*sin(a*.091-time*.21))+.35*smoothstep(.5,1.,.5+.5*sin(a*.061-time*.17+2.)); c.id=33.; c.d=clamp(.50*ry*smoothstep(50.,215.,y)*(1.-.6*smoothstep(215.,300.,y)),0.,.7);
 for(int i=0;i<9;i++){ float f=float(i),t=mod(time*(15.+9.*h1(f,3.))+190.*h1(f,4.),205.),r=1.4+2.2*h1(f,5.)*(.6+.4*t/205.); vec2 d=p-vec2(q.y+190.*h1(floor(f/3.),6.)+7.*(h1(f,7.)-.5)+3.*sin(t*.09+f),46.+t); float l=length(d); if(l<r+.7&&(l>r-.7||r<1.8)) c=full(37.,1.); }
 return c; }
// 夜：雪の街と、つり下げの灯り
C night(vec2 p,vec4 q){ C c=NONE; float x=p.x-q.x,y=p.y,yl=q.y,lo=(yl-y)/(yl-34.),e=mix(q.w,q.z,clamp(lo,0.,1.))-abs(x);
 { float k=floor(p.x/37.),lx=p.x-k*37.-18.5,w=13.+4.*h1(k,51.),hh=62.+34.*h1(k,52.),rf=hh+(w+3.-abs(lx))*.72; if(y<rf&&abs(lx)<w+3.){ if(y>rf-4.5) c=full(37.,1.); else if(abs(lx)<w){ c=full(38.,.8); vec2 g=vec2(mod(lx+w,w)-w*.5,mod(y-hh+16.,17.)-6.); if(y<hh-3.&&abs(g.x)<2.6&&abs(g.y)<3.6&&h1(k*3.+floor((lx+w)/w),floor((y-hh+16.)/17.))>.38) c=full(39.,.9); } } }
 for(int i=0;i<3;i++){ float f=float(i),g=26.-5.*f,vy=time*(9.+5.*f); vec2 z=vec2(p.x+(5.+3.*f)*sin(y*.035+time*.4+f*2.)+f*9.,y+floor(vy)),n=floor(z/g),d=z-(n+.18+.64*vec2(h1(n.x,n.y+f*77.),h1(n.x+300.,n.y+f*77.)))*g; if(h1(n.x+90.,n.y+f*31.)>.34&&abs(d.x)+abs(d.y)<1.1+.75*f) c=full(37.,1.); }
 if(y<yl&&e>-16.){ float f=smoothstep(-16.,5.,e),h=hat(p,5.),g=lo+(h-.5)*.55; if(f>hat(p,9.)*.96+.02||e>5.) { c=full(g<.36?36.:g<.86?32.:33.,.2); if(e<5.) c.id=g<.6?32.:33.; } }
 float dy=(y-yl)/24.; if(dy>-.02&&dy<1.&&abs(x)<33.*sqrt(max(0.,1.-dy*dy))){ c=full(41.,1.); if(y<yl+3.) c.id=42.; if(length(vec2(x+13.,(y-yl-11.)*1.2))<3.4) c.id=42.; } if(y>=yl+23.&&abs(x)<1.6) c=full(42.,1.); if(y>=yl+22.&&y<yl+28.&&abs(x)<5.) c=full(42.,1.); if(y<yl&&length(vec2(x,(y-yl)*1.1))<11.) c=full(37.,.6);
 return c; }
void floorN(inout C c,vec2 p,vec4 q){ if(p.y>=35.) return; float e=q.z*1.06-abs(p.x-q.x)-(35.-p.y)*.9; c=full(e*.04+.5>hat(p,11.)?35.:34.,.6); if(p.y>32.&&c.id>34.5) c.id=36.; if(p.y<29.) c=full(p.y>27.5?24.:34.,.9); }
// ── 計測した家：LiDAR の点が、高さごとに色を変えながら面になっていく。eA：左の壁・右の壁・軒・棟、eB：階段の左端・踏面・蹴上・段の数
float rampH(float y){ return 50.+clamp(floor((y-34.)/18.+.5*(h1(floor(y),71.)-.5)),0.,6.); }
void dots(inout C c,vec2 p,float D,float id){ if(h1(floor(p.x)+701.,floor(p.y))<D) c=full(id,.8); }
void house(inout C c,vec2 p){ float x=p.x,y=p.y; if(y<34.) return; float mid=.5*(eA.x+eA.y),roof=mix(eA.w,eA.z,abs(x-mid)/(eA.y-mid)); float gr=smoothstep(0.,1.,(age-.25)*1.5-(x-eA.x)/(eA.y-eA.x)*.9),sc=mod(time*34.,330.)-10.; if(gr<=0.) return;
 float o=min(min(abs(x-eA.x),abs(x-eA.y))+(y>eA.z?99.:0.),abs(y-roof)*.86+(x<eA.x-9.||x>eA.y+9.?99.:0.)); if(x>eA.x&&x<eA.y&&y<roof-2.){ float r=mod(floor(y),7.); if(r<1.) dots(c,p,.34*gr,58.); } // 壁の等高線
 if(o<4.4) dots(c,p,gr*(o<3.?1.:.5),rampH(y)); else if(o<14.) dots(c,p,gr*.20*(1.-(o-4.)/10.),rampH(y));
 { bool wide=eA.y>200.; vec2 h=wide?vec2(19.,25.):vec2(10.,12.),d=abs(p-(wide?vec2(eA.x+36.,132.):vec2(58.,176.))); if(eA.x>-240.&&d.x<h.x&&d.y<h.y){ bool bar=d.x>h.x-2.6||d.y>h.y-2.6||d.x<1.3||d.y<1.3; dots(c,p,gr,bar?52.:58.); } } // 窓
 // 階段
 float sx=x-eB.x,i=min(floor(sx/eB.y),eB.w-1.),top=34.+(i+1.)*eB.z; if(sx>=0.&&x<eA.y-2.){ if(y<top){ float a=gr*(.35+.65*smoothstep(0.,1.,(age-.7)*1.2-i*.10)); dots(c,p,a>.98?1.:a,rampH(y)); if(c.id>49.5&&c.id<58.){ if(top-y<3.) c.id=59.; else c.t=mod(floor(y),4.)<1.?.40:.5; } } }
 if(abs(y-sc)<1.6&&c.id>49.5&&c.id<58.) c.id=60.; // 走査の帯
}
// 手すり：下から上へ伸びる朱の線。踊り場で水平になる。mk：手元と、手すりの上の確かめている所
void rail(inout C c,vec2 p){ float x=p.x-eB.x,xm=eB.y*(eB.w-1.),L0=-eB.y*.45,L1=min(xm+64.,eA.y-26.-eB.x),g=mix(L0,L1,smoothstep(.9,2.4,age)); if(age<.9) return;
 float s=x>0.&&x<xm?eB.z/eB.y:0.,yr=110.+eB.z*.5+clamp(x,0.,xm)*eB.z/eB.y,d=(p.y-yr)/sqrt(1.+s*s); if(x>=L0-3.&&x<=g){ if(abs(d)<2.7){ c=full(61.,1.); if(d<-1.2) c.id=57.; }
  else { float k=floor((x-L0)/(eB.y*1.5)+.5),px=L0+k*eB.y*1.5,fl=px<0.?34.:34.+min(floor(px/eB.y)+1.,eB.w)*eB.z; if(abs(x-px)<1.3&&p.y<yr&&p.y>=fl) c=full(57.,1.); } }
 if(age<2.3) return; float r=length(p-mk.zw); if(r<6.6){ c=full(r<3.4?61.:60.,1.); return; } vec2 v=mk.zw-mk.xy; float l=length(v),t=dot(p-mk.xy,v)/l; if(t>1.&&t<l-7.&&length(p-mk.xy-v*t/l)<1.25&&mod(t-time*9.,7.)<3.4) c=full(50.,1.); }
void ground(inout C c,vec2 p){ if(p.y>=36.) return; c=full(34.,.8); if(p.y>33.) { c=full(59.,.9); return; } float r=floor(33.-p.y),n=floor(sqrt(r*3.)); if(r==ceil(n*n/3.)&&p.y>8.&&mod(floor(p.x)+n,3.)<1.) c.id=35.; }
// ── グラフ文書：文の札を、金の糸で結ぶ。nd：札（中心・半分の幅と高さ）、ne：札の色と伸び、wa・wb：糸（両端・曲がり・伸び）
float seg(vec2 p,vec2 a,vec2 b,out float t){ vec2 d=b-a; t=clamp(dot(p-a,d)/max(dot(d,d),1e-3),0.,1.); return length(p-a-d*t); }
void web(inout C c,vec2 p){ for(int i=0;i<int(nw.y);i++){ vec4 a=wa[i],b=wb[i]; if(b.z<=0.) continue; vec2 lo=min(min(a.xy,a.zw),b.xy)-6.,hi=max(max(a.xy,a.zw),b.xy)+6.; if(any(lessThan(p,lo))||any(greaterThan(p,hi))) continue; float D=99.,T=0.; vec2 q=a.xy,e=q,dir=vec2(1.,0.); for(int k=1;k<=14;k++){ float s=b.z*float(k)/14.,t; vec2 r=mix(mix(a.xy,b.xy,s),mix(b.xy,a.zw,s),s); float d=seg(p,q,r,t); if(d<D){ D=d; T=(float(k)-1.+t)/14.; } dir=r-q; q=r; }
  dir=normalize(dir+1e-4); vec2 z=p-q; float al=dot(z,dir),ac=abs(dot(z,vec2(-dir.y,dir.x))); if(b.w<0.){ if(D<.8) c=full(60.,.9); continue; } if(b.z>.99&&b.w>.5&&length(p-a.zw)<3.8){ c=full(61.,1.); continue; } if(D<1.9){ c=full(63.,1.); c.t=.5+.10*sin(T*90.); } else if(D<3.) c=full(59.,.9); } }
// 1 枚の文書が織り込まれる、大きな円
C orb(vec2 p,vec4 q){ C c=NONE; float r=length(p-q.xy),g=1.-smoothstep(0.,q.w,r-q.z); if(g>.02){ c.id=46.; c.d=.46*g*g; } if(r<q.z){ float f=.5+.5*dot(p-q.xy,vec2(-.45,.89))/q.z; c=full(hat(p,13.)<smoothstep(.25,1.,f)?49.:48.,.5); if(r>q.z-3.) c=full(63.,1.); } return c; }
void cards(inout C c,vec2 p){ for(int i=0;i<int(nw.x);i++){ vec4 n=nd[i],m=ne[i]; vec2 d=abs(p-n.xy),h=n.zw*vec2(1.,min(1.,m.y*1.4)); if(m.y<=.02||d.x>h.x||d.y>h.y) continue; vec2 k=max(d-h+4.,0.); if(length(k)>4.3) continue; bool edge=d.x>h.x-1.6||d.y>h.y-1.6||length(k)>3.; c=full(edge?m.w:m.x,1.); if(edge) continue;
  float ly=n.y+n.w-7.-p.y,r=floor(ly/6.),nr=floor((2.*n.w-8.)/6.); if(ly<0.||r>=nr||mod(ly,6.)>=2.2) continue; float w=(2.*n.z-13.)*(r>nr-1.5?.45+.25*h1(float(i),81.):.86+.14*h1(float(i)*7.+r,82.)),wr=clamp((m.y*1.5-.4)*nr-r,0.,1.); if(p.x-(n.x-n.z+6.5)>0.&&p.x-(n.x-n.z+6.5)<w*wr) c.id=m.z; } }
// 点の並び（サンゴ・鍼灸・学習計画で使う）
void beam(inout C c,vec2 p,vec2 a,vec2 b,float id){ vec2 v=b-a; float l=length(v),t=dot(p-a,v)/l; if(l>9.&&t>1.&&t<l-1.&&length(p-a-v*t/l)<1.25&&mod(t-time*9.,7.)<3.4) c=full(id,1.); }
// 水槽の台。人は台の手前の床に立つ。eB.w：台の高さ
void stand(inout C c,vec2 p,vec4 q){ float e=p.x-q.x,T=44.+eB.w; if(p.y<T){ c=full(34.,.7); if(p.y>T-4.) c.id=35.; else if(p.y<34.) c=full(34.,.4); else if(p.y<35.4||(mod(p.x+20.,96.)<1.2&&p.y<T-9.)||abs(p.y-T+9.)<.6) c.id=35.; } else if(e<0.) c=full(34.,.7); else if(e<5.) c=full(35.,.9); }
// 見分けの枠：本物のサンゴを囲み、根拠にした枝先へ輪を付ける。eA：枠、eB：サンゴの型紙の左端、端末の右の縁 x y
void aim(inout C c,vec2 p){ float g=smoothstep(.8,1.5,age); if(g<=0.) return; vec4 e=eA+(1.-g)*vec4(-16.,-12.,16.,12.); vec2 a=p-e.xy,b=e.zw-p; float ex=min(a.x,b.x),ey=min(a.y,b.y);
 if(eA.z>99.) beam(c,p,eB.yz,vec2(e.x-4.,clamp(eB.z-30.,e.y+20.,e.w-12.)),37.);
 if(ex>-1.3&&ey>-1.3&&(ex<4.3||ey<4.3)&&ex<20.3&&ey<18.3){ c=full(ex>=0.&&ey>=0.&&(ex<3.||ey<3.)&&ex<19.&&ey<17.?63.:47.,1.); }
 for(int i=0;i<3;i++){ vec2 q=vec2(eB.x,32.+eB.w)+(i==0?vec2(95.,91.):i==1?vec2(145.,105.):vec2(176.,95.)); float s=smoothstep(0.,.35,age-1.8-.6*float(i)),r=length(p-q)-(1.-s)*9.; if(s<=0.) continue; if(r<8.2&&r>3.6) c=full(r<7.2&&r>4.6?63.:47.,1.); } }
// 夕日の透ける障子。1 マスが 1 つの症例の記録。eA：マスの始まり x y と幅・高さ、eB：記録を書く端末 x y、施術の手 x y
C shoji(vec2 p,vec4 q){ C c=dawn(p,q); if(p.y<eA.y-4.){ c=full(25.,.6); return c; } if(p.y<eA.y) return full(24.,1.);
 vec2 g=p-eA.xy,n=floor(g/eA.zw),f=g-n*eA.zw; if(f.x<2.1||f.y<2.1||(mod(n.x,4.)>2.5&&f.x>eA.z-3.)) return full(24.,1.);
 vec2 N=vec2(1.,1.); bool nw_=n==N,sm=n==vec2(0.,0.)||n==vec2(-1.,1.)||n==vec2(2.,0.)||n==vec2(3.,1.)||n==vec2(-4.,1.)||n==vec2(-1.,2.)||n==vec2(2.,2.); float at=sm?3.7+.35*mod(n.x+8.,5.):0.; bool has=sm||(h1(n.x+53.,n.y+97.)>.66&&n!=vec2(1.,0.)); if(nw_) has=age>2.; if(!has) return c;
 vec2 d=abs(f-vec2(.5*eA.z+1.,.5*eA.w+1.))-vec2(.5*eA.z-4.6,.5*eA.w-4.); if(max(d.x,d.y)>0.) return c; bool ed=max(d.x,d.y)>-1.7,lit=sm&&age>at; float in_=nw_?smoothstep(2.,2.4,age):1.; if(nw_&&-d.y<(1.-in_)*(.5*eA.w-4.)) return c;
 if(ed){ c=full(lit||nw_?63.:58.,1.); return c; } c=full(lit?59.:58.,1.); vec2 u=f-vec2(7.,0.); float r=floor((eA.w-7.-f.y)/5.4),ly=mod(eA.w-7.-f.y,5.4); if(r<0.||r>2.||ly>2.1) return c;
 float w=(eA.z-14.)*(.55+.45*h1(n.x*3.+r,n.y+31.)),wr=nw_?clamp((age-2.4)*2.6-r,0.,1.):1.; if(u.x>0.&&u.x<w*wr) c.id=lit?63.:r<.5?61.:59.; return c; }
void slate(inout C c,vec2 p){ vec2 d=abs(p-eB.xy); if(p.y<eB.y&&p.y>44.&&(d.x<1.4||p.y<47.5&&d.x<11.)) c=full(24.,1.); if(age>.4&&age<2.2) beam(c,p,eB.zw,eB.xy-vec2(18.,0.),63.); if(d.x<18.&&d.y<12.){ c=full(d.x>15.6||d.y>9.6?58.:59.,1.); float r=floor((p.y-eB.y+8.)/5.4); if(d.x<12.&&r>=0.&&r<3.&&mod(p.y-eB.y+8.,5.4)<2.2&&p.x-eB.x+12.<clamp((age-.9)*2.6-(2.-r),0.,1.)*(r==1.?24.:17.)) c.id=63.; } if(age>1.5&&age<3.7) beam(c,p,eB.xy+vec2(0.,13.),vec2(eA.x+1.5*eA.z,eA.y+eA.w+3.),59.); }
void boards(inout C c,vec2 p){ float y=p.y; if(y>=44.) return; c=full(35.,.7); if(y<29.) c=full(34.,.5); else if(y<32.) c=full(43.,.9); else if(abs(y-38.)<.6||mod(p.x+(y>38.?0.:61.),170.)<1.) c.id=43.; }
// 1 週間の予定。空いた所へ、学習の時間が金で入る。eA：紙、eB：列の数、端末 x y
float gap0(float i){ return .35+.03*h1(i,21.); }
void week(inout C c,vec2 p){ vec2 s=eA.zw-eA.xy,q=p-eA.xy; float cw=(s.x-8.)/eB.x,top=s.y-13.; float on=floor(clamp((age-1.1)/1.25,-1.,2.)); if(q.y>=s.y&&(abs(q.x-10.)<.8||abs(q.x-s.x+10.)<.8)) c=full(42.,1.); if(abs(q.y-s.y)<2.&&q.x>-5.&&q.x<s.x+5.) c=full(41.,1.);
 if(q.x>-1.5&&q.y>-1.5&&q.x<s.x+1.5&&q.y<s.y-2.){ if(q.x<0.||q.y<0.||q.x>s.x||q.y>s.y){ c=full(47.,1.); } else { c=full(26.,1.); float i=floor((q.x-4.)/cw),x=q.x-4.-i*cw; if(i>=0.&&i<eB.x){ if(length(vec2(x-.5*cw,q.y-top-6.5))<2.7) c.id=i==5.||i==6.?41.:24.; if(q.y<top&&q.y>4.){ if(x<.9&&i>0.) c.id=25.; float t=(top-q.y)/(top-4.); if(x>2.&&x<cw-1.2){ float a0=.02+.08*h1(i,11.),a1=gap0(i)-.05-.06*h1(i,12.),b0=.71+.06*h1(i,13.),b1=.99-.16*h1(i,14.); float k=h1(i,15.),m=h1(i,16.); if(t>a0&&t<a1) c.id=k<.4?5.:k<.7?25.:41.; if(t>b0&&t<b1) c.id=m<.45?25.:m<.8?5.:41.;
   float o=i==1.?0.:i==3.?1.:i==5.||(eB.x<5.&&i==2.)?2.:9.; float gr=smoothstep(0.,.7,age-1.5-1.25*o); if(gr>0.&&t>gap0(i)&&t<gap0(i)+(.66-gap0(i))*gr) c.id=63.; } } } } }
 if(age>1.1){ float i=on<.5?1.:on<1.5?3.:(eB.x<5.?2.:5.); vec2 z=eA.xy+vec2(4.+(i+.5)*cw+.4,4.+(top-4.)*(1.-.5*(gap0(i)+.66))); if(age<5.3) beam(c,p,eB.yz,z-normalize(z-eB.yz)*7.,c.d>.5&&c.id<63.&&(c.id<36.5&&c.id>23.5||c.id<8.)?24.:63.); float r=length(p-z); if(age<5.3&&r<6.4) c=full(r>5.2?47.:r>2.6?30.:41.,1.); } }
// 場面ごとの、人の後ろ（sky）と前（land）。k は SCN の順
C sky(float k,vec2 p,vec4 q){ C c; if(k<.5){ c=dawn(p,q); house(c,p); } else if(k<1.5){ c=orb(p,q); web(c,p); cards(c,p); } else if(k<2.5) c=tank(p-vec2(0.,eB.w),q); else if(k<3.5){ c=shoji(p,q); slate(c,p); } else { c=night(p,q); week(c,p); } return c; }
void land(float k,inout C c,vec2 p,vec4 q){ if(k<.5){ rail(c,p); ground(c,p); } else if(k<1.5) grass(c,p); else if(k<2.5){ stand(c,p,q); aim(c,p); } else if(k<3.5) boards(c,p); else floorN(c,p,q); }
void main(){ vec2 g=floor(gl_FragCoord.xy); float X=g.x+.5-ncol*.5,Yt=g.y+S0,k; vec2 p=vec2(X,Yt+.5-LOW),P=vec2(X,Yt+.5); bool b=ageW(g.x,Yt)>0.; k=b?1.:0.; vec4 q=b?cB:cA; age=b?ages.y:ages.x; eA=b?eA1:eA0; eB=b?eB1:eB0; float kd=b?kn.y:kn.x;
 C c=sky(kd,p,q); int i=0; for(;i<int(ns.x);i++){ vec2 d=floor(P-sp[i].xy); vec4 r=sr[i]; if(d.x<0.||d.y<0.||d.x>=r.z||d.y>=r.w||floor(sp[i].w)!=k) continue; if(sp[i].z>.5) d.x=r.z-1.-d.x; float m=tx(bg,vec2(r.x+d.x,r.y+r.w-1.-d.y)); if(m>.5) c=full(m,.9); }
 land(kd,c,p,q);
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
  reef: [0, 220, 262, 128],
  anem: i => [...(i < 3 ? [262 + 64 * i, 220] : i < 11 ? [64 * (i - 3), 348] : [0, 386]), 64, 38],
  tang: i => [244 + 40 * i, 386, 40, 30],
  clown: i => [34 * i, 424, 34, 20],
  blue: i => [204 + 30 * i, 424, 30, 18],
  hold: [0, 444, 140, 196],   // 札を持つ人
  bed: [0, 640, 210, 100],    // 寝台と患者（横長の画面）
  bedS: [210, 640, 160, 100], // 同じく縦長の画面
  mini: i => [376 + 44 * (i % 3), 640 + 32 * (i > 2), 42, 31] // 端末に映るサンゴ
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
// 札と糸の置き場所。N：[x, y, 半分の幅, 半分の高さ, 出る秒, 色]、E：[どこから, どこへ, 曲がり, 出る秒, 細い糸なら -1]
const NET = {
  pc: { N: [[-16, 146, 38, 25, .6, 53], [-36, 207, 20, 11, .9, 54], [43, 206, 25, 14, 1.1, 55], [62, 148, 20, 12, 1.7, 53], [34, 92, 27, 15, 2.0, 54], [-46, 86, 22, 13, 2.5, 56]],
    E: [[1, 2, 7, 1.3, -1], [2, 3, 7, 1.9, -1], [3, 4, 8, 2.4, -1], [4, 5, 9, 2.9, -1], [1, 0, 4, 1.3, 1], [2, 0, -7, 1.6, 1], [0, 3, 6, 2.0, 1], [0, 4, 7, 2.3, 1], [0, 5, -5, 2.8, 1]] },
  sp: { N: [[37, 148, 28, 20, .6, 53], [37, 203, 21, 12, 1.0, 55], [15, 97, 19, 12, 1.6, 54], [55, 96, 14, 11, 2.1, 56]], E: [[1, 0, 4, 1.4, 1], [0, 2, 4, 1.9, 1], [0, 3, -4, 2.4, 1], [2, 3, 6, 2.8, -1]] }
};
// 札の縁までの点
const rim = (n, to, gap = 2) => { const dx = to[0] - n[0], dy = to[1] - n[1], k = Math.min((n[2] + gap) / Math.max(Math.abs(dx), 1e-3), (n[3] + gap) / Math.max(Math.abs(dy), 1e-3)); return [n[0] + dx * k, n[1] + dy * k]; };
function net(t, h, age, hand) { // hand：糸を持つ人の左端
  const g = h < TALL ? NET.sp : NET.pc, N = g.N.map((n, i) => [n[0] + .8 * sin(t * .5 + i), n[1] + 1.2 * sin(t * .8 + i * 1.7), n[2], n[3], smooth(n[4], n[4] + .55, age), n[5]]);
  const nd = [], ne = [], wa = [], wb = [], line = (a, b, bend, k, kind) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; wa.push(...a, ...b); wb.push((a[0] + b[0]) / 2 - dy / l * bend, (a[1] + b[1]) / 2 + dx / l * bend, k, kind); };
  for (const n of N) { nd.push(n[0], n[1], n[2], n[3]); ne.push(n[5], n[4], n[5] === 55 ? 53 : 51, 63); }
  for (const [a, b, bend, at, kind] of g.E) line(rim(N[a], N[b], kind < 0 ? -1 : 2), rim(N[b], N[a], kind < 0 ? -1 : 2), bend, smooth(at, at + .7, age), kind);
  // 手に持った糸：糸巻きから、上げた手を通って、札へ
  const w = .5 - .5 * Math.cos(t / 6 * TAU), up = [hand + 104, 205 + 3 * w], to = N[1];
  line([hand + 103, 161 + 2 * w], up, -9, smooth(.3, .7, age), 0); line(up, rim(to, up, 0), 4 + 1.5 * sin(t * 1.3), smooth(.7, 1.1, age), 1);
  return { nd, ne, wa, wb, n: [N.length, wa.length / 4] };
}
// 5 つの場面。fig・box・n：人の連続コマ（1 コマの大きさと枚数）、sec：1 周の秒、ph：開いた瞬間の位相
// dye：経糸の染め（色と、画面の高さの中の位置）、pal：緯糸の色
// place(h) → 人の左下 ox、背景の寸法 c・e・f（意味はシェーダの各関数。e は eA、f は eB）。h は中央から端までの目の数で、TALL より小さければ縦の構図
// sprites(時刻, h, 置く関数, 場面が始まってからの秒)、mark：手元と確かめている所、net：札と糸
const SCN = [{
  fig: 'xr.png', box: [150, 190], n: 72, sec: 7, ph: .36,
  place: h => h < TALL ? { ox: -94, c: [-4, 150, clamp(h * .97, 72, 104), 62], e: [-176, 112, 172, 236], f: [22, 19, 15, 5] } : { ox: -122, c: [-14, 152, 112, 84], e: [-186, 218, 196, 292], f: [42, 28, 16, 4] },
  mark(t, h, q) { const w = .5 - .5 * Math.cos((t / 7 + .36) * TAU), [x, a, b] = q.f, s = a * (h < TALL ? .75 : .25) + (h < TALL ? 1 : 1.5) * a * w; return [q.ox + 118 + 5 * w, 157 + 13 * w, x + s, 110 + b * .5 + s * b / a]; },
  dye: [['#FADCC6', 0], ['#F8C3A2', .16], ['#F0856A', .40], ['#CF4F56', .62], ['#1B488A', .80], ['#0F356B', .92]],
  pal: { 1: '#141B33', 2: '#DD946F', 31: '#B96C4F', 3: '#14356B', 4: '#0F2850', 5: '#F6EFE0', 6: '#CFC4B0', 7: '#E4533C', 8: '#B83C2D', 9: '#E4533C', 11: '#4C76B4', 32: ['#F99C1C', GOLD], 33: ['#FFDC96', GOLD], 36: ['#FFC636', GOLD], 34: '#0F3063', 35: '#4A79B8',
    40: '#FFFDF6', 41: '#C9CCD2', 42: '#F0EADC', 43: '#FFFDF6', 44: '#1B2A4A',
    50: '#12356B', 51: '#17568A', 52: '#1B7C93', 53: '#2FA08F', 54: '#7CC79A', 55: '#CDE8B4', 56: '#FFF6DC', 57: '#B23A2A', 58: '#FFF3D6', 59: '#FFF6E2', 60: '#FFFFFF', 61: '#E4533C' }
}, {
  fig: 'tie.png', box: [150, 214], n: 72, sec: 6,
  place: h => h < TALL ? { ox: -104, c: [6, 150, 76, 40] } : { ox: -176, c: [2, 148, 108, 70] },
  sprites(t, h, put) { put(BG.hold, h < TALL ? 26 : 41, 28, 1, 1); },
  net: (t, h, age) => net(t, h, age, h < TALL ? -104 : -176),
  dye: [['#DDE7C4', 0], ['#BFDDB4', .16], ['#69B78F', .40], ['#2A8A72', .62], ['#14605E', .80], ['#0E3D57', .92]],
  pal: { 1: '#2A1D2C', 2: '#DD946F', 3: '#FBF3E0', 4: '#D8CDB6', 5: '#E4533C', 6: '#B83C2D', 7: '#F6EFE0', 8: '#CFC4B0', 9: '#F6C23E', 10: '#E89A2C', 11: '#EE8468', 31: '#B96C4F',
    12: '#B8691A', 13: '#141B33', 14: '#D08E68', 15: '#EFA032', 16: '#C67A1F', 17: '#14356B', 18: '#0F2850', 19: '#7A3526', 20: '#5A2420', 21: '#E4533C', 22: '#FFFDF6', 23: '#FFFDF6', 34: '#11434F', 35: '#FFD34F',
    46: ['#FFE9B0', GOLD], 48: '#0F2C63', 49: '#1F5797',
    51: '#12315F', 53: '#FFFBEF', 54: '#FFD34F', 55: '#E4533C', 56: '#9FD0EC', 59: '#0A1F4A', 60: ['#F0B848', GOLD], 61: ['#FFE9A8', GOLD], 63: ['#FFC636', GOLD] }
}, {
  fig: 'cam.png', box: [130, 184], n: 72, sec: 6,
  dye: [['#125A86', 0], ['#1A7E9C', .16], ['#38B4BC', .40], ['#2A9DBB', .62], ['#1A6299', .80], ['#0E3A78', .92]],
  pal: { 1: '#141B33', 2: '#DD946F', 31: '#B96C4F', 3: '#FBF5E6', 4: '#D8D2C2', 5: '#12315F', 6: '#0C2145', 7: '#F6EFE0', 8: '#CFC4B0', 10: '#F0603F', 11: '#8FB6D2', 33: '#D5F5EC', 34: '#0D2B59', 35: '#3F7DB8', 36: '#F2654C', 37: '#FBE6D8', 38: '#C73558', 39: '#F2B441', 40: '#2E9C86', 41: '#1C6E62', 42: '#EADBB8', 43: '#FFF0BE', 44: '#CDB98F', 45: '#FBCB2E', 46: '#E39A1B', 47: '#101B33', 48: '#2150B0' },
  place: h => h < TALL ? { ox: -84, c: [-999, -40, 0, 0], e: [-8, 56, 73, 151], f: [-111, 37, 168, 6] } : { ox: -160, c: [-200, -60, 0, 0], e: [28, 74, 178, 174], f: [-36, -37, 168, 24] },
  sprites(t, h, put, age) {
    const T = h < TALL, x0 = T ? -111 : -36;
    for (let i = 0; i < 6; i++) put(BG.tang(fr(t * 5 + i * 1.7, 6)), (T ? -34 : -6) + 45 * i - 7 * age, (T ? 214 : 207) + 8 * sin(i * 2.7) + 3 * sin(t * .8 + i), 1);
    for (let i = 0; i < 6; i++) put(BG.blue(fr(t * 8 + i * 2.3, 6)), mod(t * 24 + i * 22 + 9 * sin(i * 3.1), 2 * h + 140) - h - 90, 182 + 4 * sin(i * 1.9) + 3 * sin(t * 1.3 + i));
    const y0 = T ? 38 : 56; put(BG.reef, x0 + 256, y0, 1); put(BG.reef, x0, y0); if (!T) { put(BG.anem(fr(t * 7, 12)), -84, 66); put(BG.clown(fr(t * 6, 6)), -78 + 9 * sin(t * .7), 108 + 4 * sin(t * 1.1), sin(t * .7 + 1.57) < 0); put(BG.clown(fr(t * 6 + 3, 6)), -62 + 7 * sin(t * .6 + 2), 92 + 3 * sin(t * .9 + 1), sin(t * .6 + 3.57) < 0); }
    put(BG.mini((age > 1.8) + (age > 2.4) + (age > 3)), (T ? -84 : -160) + 77, 155, 0, 1);
  }
}, {
  fig: 'acu.png', box: [130, 190], n: 72, sec: 6,
  place: h => h < TALL ? { ox: -111, c: [36, 196, 60, 46], e: [-12, 156, 40, 32], f: [48, 140, -4, 140] } : { ox: -107, c: [96, 190, 94, 74], e: [31, 146, 50, 38], f: [106, 126, -2, 137] },
  sprites(t, h, put) { h < TALL ? put(BG.bedS, -84, 34, 1, 1) : put(BG.bed, -126, 34, 1, 1); },
  dye: [['#FAEFD8', 0], ['#FBE6BE', .16], ['#F7CF8E', .40], ['#E9AC62', .62], ['#2B568C', .82], ['#0F356B', .92]],
  pal: { 2: '#D08E68', 31: '#A9674A', 3: '#1D6E72', 4: '#135054', 5: '#F3EAD6', 6: '#D3C5A8', 7: '#F6EFE0', 8: '#CFC4B0', 9: '#E4533C', 10: '#FBF3E0', 11: '#7CC3BE', 12: '#AEB6C8', 13: '#2A1D2C', 14: '#E9AB88', 15: '#A9674A', 16: '#C98360', 21: '#F6EFE0', 22: ['#FFC636', GOLD], 23: '#B83C2D',
    24: '#5E2A20', 25: '#1F5688', 30: '#FBF3E0', 32: ['#F07A34', GOLD], 33: ['#FFD08A', GOLD], 36: ['#FFB648', GOLD], 34: '#0E2347', 35: '#C98A4A', 43: '#8A5428', 58: '#FFF6E2', 59: '#12315F', 61: '#D8452F' }
}, {
  fig: 'plan.png', box: [170, 186], n: 72, sec: 7.43, ph: .34, // 1 場面で 1 周：予定表に金が入るあいだ、顔を上げる
  place: h => h < TALL ? { ox: -94, c: [-34, 214, 92, 34], e: [4, 146, 72, 222], f: [4, 42, 141, 0] } : { ox: -156, c: [-64, 206, 146, 40], e: [28, 96, 204, 216], f: [7, -22, 139, 0] },
  dye: [['#2A5C9E', 0], ['#24549A', .16], ['#1D478A', .40], ['#163B74', .62], ['#0F2E60', .80], ['#0B2652', .92]],
  pal: { 1: '#151A30', 2: '#E09A76', 31: '#B96C4F', 3: '#E2553F', 4: '#B23C2F', 5: '#3A6BB0', 6: '#264E88', 7: '#F6EFE0', 8: '#CFC4B0', 9: '#E2553F', 10: '#FFFFFF', 11: '#FF9A80', 24: '#12305F', 25: '#8FB0DC', 26: '#FFFDF4', 28: '#F6EFE0', 29: '#17386F', 30: '#FFFFFF', 32: ['#FFC54E', GLOW], 33: ['#F09438', GLOW], 34: '#0A2148', 35: ['#D9822C', GLOW], 36: ['#FFE293', GLOW], 37: '#F4F3EC', 38: '#0E2A56', 39: ['#FFC65A', GLOW], 41: '#E2553F', 42: ['#FFF3D6', GLOW],
    40: '#E8ECF4', 47: '#0A1F4A' }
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
    nd: new Float32Array(32),
    ne: new Float32Array(32),
    wa: new Float32Array(56),
    wb: new Float32Array(56),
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
      const [b, ...f] = await Promise.all([load('props.png'), ...SCN.slice(1).map(s => load(s.fig))]);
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
    V.kn = [0, 0];
    V.ages = [0, 0];
    V.nw = [0, 0];
    V.mk ||= [0, 0, 0, 0];
    V.dk = [0, 0];
    two.forEach((k, b) => {
      const i = mod(k, NS),
        s = SCN[i],
        c = 'AB'[b],
        q = s.place(half),
        sh = s.sheet || sheets[i];
      V.kn[b] = i;
      V.ages[b] = clk - k * per;
      V.dk[b] = i * L;
      const u = wall / s.sec + (s.ph || 0);
      V['fig' + c] = sh.t;
      V['bx' + c] = [...s.box, Math.floor(sh.w / s.box[0]), s.n];
      V['or' + c] = [q.ox, 28, q.flip || 0, Math.floor(u * s.n) % s.n];
      V['c' + c] = q.c;
      V['eA' + b] = q.e || [0, 0, 0, 0];
      V['eB' + b] = q.f || [0, 0, 0, 0];
      if (s.mark) V.mk = s.mark(wall, half, q);
      if (s.net) {
        const w = s.net(wall, half, clk - k * per);
        for (const x of ['nd', 'ne', 'wa', 'wb']) V[x].set(w[x]);
        V.nw = w.n;
      }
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
