// 16 件學科物件的距離場。solid＝不透明材質，glass＝玻璃與液體。y 向上，地面 y=0，物件約在 2×2 的範圍。
// 相機：az 方位、el 俯角、w 畫面高、x/y 看的中心；step＝步進折扣；dens＝玻璃染色深淺；rough＝金的霧面程度。
const pageCol = 'vec3 pageCol(vec3 p){ return vec3(.90,.89,.86); }', tint = 'vec3 tint(vec3 p){ return vec3(.8); }';
export const ITEMS = {
  caffeine: { cam: { az: -.35, el: .34, w: 2.35, y: .90 }, dens: 1.3, code: (() => {
    const b = .40, cx = -.2, cy = 0, P = (x, y, r, d) => [x + r * Math.cos(d * Math.PI / 180), y + r * Math.sin(d * Math.PI / 180)];
    const h = d => P(cx, cy, b, d), px = h(30)[0] + b / 2 / Math.tan(Math.PI / 5), R = b / 2 / Math.sin(Math.PI / 5), p = d => P(px, cy, R, d), o = (a, d) => P(a[0], a[1], b * .95, d);
    const C6 = h(90), C5 = h(30), C4 = h(-30), N3 = h(-90), C2 = h(-150), N1 = h(150), N7 = p(72), C8 = p(0), N9 = p(-72);
    const A = [C6, C5, C4, C2, C8, o(N1, 150), o(N3, 270), o(N7, 72), N1, N3, N7, N9, o(C6, 90), o(C2, 210)], bonds = [[0, 1], [1, 2], [2, 9], [9, 3], [3, 8], [8, 0], [1, 10], [10, 4], [4, 11], [11, 2], [8, 5], [9, 6], [10, 7], [0, 12], [3, 13]];
    const v = a => `vec2(${a[0].toFixed(4)},${a[1].toFixed(4)})`;
    return `const vec2 A[14]=vec2[14](${A.map(v).join(',')}); const ivec2 Bd[15]=ivec2[15](${bonds.map(x => `ivec2(${x})`).join(',')});
    vec3 M(vec3 p){ p.y-=.98; p.yz*=rot(.34); p.xy*=rot(-.16); return p; }
    vec2 solid(vec3 p){ p=M(p); vec2 r=vec2(1e9,0); for(int i=0;i<15;i++){ U(r,cap(p,vec3(A[Bd[i].x],0),vec3(A[Bd[i].y],0),.030),GOLD);} for(int i=8;i<12;i++)U(r,length(p-vec3(A[i],0))-.155,GOLD); for(int i=12;i<14;i++)U(r,length(p-vec3(A[i],0))-.14,LACQ); return r; }
    vec2 glass(vec3 p){ p=M(p); float d=1e9; for(int i=0;i<8;i++)d=min(d,length(p-vec3(A[i],0))-(i<5?.165:.13)); return vec2(d,TEAL); }${pageCol}${tint}`; })() },
  flask: { cam: { az: -.3, el: .3, w: 2.45, y: .86 }, dens: .8, code: `
    float prof(vec2 q){ float a=1e9; vec2 v[6]=vec2[6](vec2(0,.10),vec2(.62,.10),vec2(.17,1.02),vec2(.17,1.62),vec2(0,1.62),vec2(0,.10)); float d=dot(q-v[0],q-v[0]),s=1.; for(int i=0,j=5;i<6;j=i,i++){ vec2 e=v[j]-v[i],w=q-v[i],b=w-e*clamp(dot(w,e)/max(dot(e,e),1e-6),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(q.y>=v[i].y,q.y<v[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c)))s*=-1.; } return s*sqrt(d); }
    vec2 solid(vec3 p){ vec2 r=vec2(1e9,0); vec2 q=vec2(length(p.xz),p.y); U(r,length(q-vec2(.265,1.66))-.034,GOLD); U(r,length(p-vec3(.16,.36,.22))-.075,GOLD); return r; }
    vec2 glass(vec3 p){ vec2 q=vec2(length(p.xz),p.y); float o=prof(q)-.09; float sh=max(abs(o+.028)-.028,q.y-1.64); vec2 r=vec2(sh,CLEAR); float l=max(o+.066,q.y-.74); l=max(l,-(length(p-vec3(-.2,.44,.25))-.075)); l=max(l,-(length(p-vec3(-.05,.6,.2))-.045)); l=max(l,-(length(p-vec3(.28,.58,.12))-.035)); U(r,l,LIQ); return r; }${pageCol}${tint}` },
  helix: { cam: { az: 0, el: .2, w: 2.5, y: .95 }, step: .7, dens: 1.5, code: `
    vec3 M(vec3 p){ p.y-=.95; p.xy*=rot(-.30); return p; }
    const float R=.40,PT=1.55;
    float st1(vec3 p,float ph){ float a=atan(p.z,p.x)/(2.*PI),y=p.y-PT*(a+ph); y-=PT*round(y/PT); float c=2.*PI*R/length(vec2(2.*PI*R,PT)); float d=length(vec2(length(p.xz)-R,y*c)); return d; }
    vec2 solid(vec3 p){ p=M(p); vec2 r=vec2(1e9,0); float k=round(p.y/.155); for(float i=-1.;i<=1.;i++){ float y=clamp(k+i,-5.,5.)*.155,a=y/PT*2.*PI; vec3 e=vec3(cos(a),0,sin(a))*R,c=vec3(0,y,0); U(r,cap(p,c-e,c+e,.030),GOLD);} return r; }
    vec2 glass(vec3 p){ p=M(p); float d=min(st1(p,0.),st1(p,.5))-.088; float e=abs(p.y)-.93; return vec2(length(max(vec2(d,e)+.03,0.))+min(max(d,e)+.03,0.)-.03,TEAL); }${pageCol}${tint}` },
  ico: { cam: { az: -.25, el: .3, w: 2.45, y: .84 }, step: .8, dens: .38, code: `
    vec3 M(vec3 p){ p.y-=.90; p.xy*=rot(.18); p.xz*=rot(.42); return p; }
    vec2 two(vec3 p){ const float g=.93417,h=.35682; vec3 a=abs(p); const float k=.57735; float v[10]; v[0]=dot(a,vec3(k)); v[1]=a.y*g+a.z*h; v[2]=a.z*g+a.x*h; v[3]=a.x*g+a.y*h; float m1=0.,m2=0.; vec3 s[10]=vec3[10](vec3(k),vec3(-k,k,k),vec3(k,-k,k),vec3(k,k,-k),vec3(0,g,h),vec3(0,g,-h),vec3(h,0,g),vec3(-h,0,g),vec3(g,h,0),vec3(g,-h,0)); for(int i=0;i<10;i++){ float x=abs(dot(p,s[i])); if(x>m1){m2=m1;m1=x;} else if(x>m2)m2=x; } return vec2(m1,m2); }
    vec2 solid(vec3 p){ p=M(p); vec2 r=vec2(length(p)-.24,GOLD); vec2 t=two(p)-.74; float e=length(vec2((t.x+t.y)*.535,(t.x-t.y)*1.4))-.024; U(r,e,GOLD); return r; }
    vec2 glass(vec3 p){ p=M(p); return vec2(two(p).x-.73,TEAL); }${pageCol}${tint}` },

  pipette: { cam: { az: -.2, el: .32, w: 2.5, y: .9 }, dens: 1.3, code: `
    const vec3 TP=vec3(-.34,.44,.06); const vec3 AX=vec3(.5145,.8575,0);
    vec2 ax(vec3 p){ vec3 q=p-TP; float s=dot(q,AX); return vec2(length(q-AX*s),s); }
    vec2 solid(vec3 p){ vec2 q=ax(p),r=vec2(1e9,0); vec2 a=vec2(q.x,q.y-.46); U(r,rcone(a,.30,.052,.075),LACQ); a.y=q.y-.86; U(r,max(rcone(a,.44,.125,.165),-(1e9)),LACQ); U(r,box2(vec2(q.x,q.y-.80),vec2(.112,.022),.012),GOLD); U(r,box2(vec2(q.x,q.y-1.44),vec2(.130,.026),.012),GOLD); U(r,box2(vec2(q.x,q.y-1.56),vec2(.036,.13),.01),GOLD); U(r,box2(vec2(q.x,q.y-1.70),vec2(.098,.035),.025),GOLD);
      vec3 w=p-TP-AX*1.12; vec3 sd=vec3(AX.y,-AX.x,0); vec3 l=vec3(dot(w,sd),dot(w,AX),w.z); U(r,box(l-vec3(.0,.02,.155),vec3(.050,.13,.02),.012),WHITE); U(r,cap(l,vec3(.14,.24,0),vec3(.31,.20,0),.034),LACQ); return r; }
    vec2 glass(vec3 p){ vec2 q=ax(p); vec2 r=vec2(max(rcone(q,.50,.020,.060),q.y-.44),CLEAR); vec3 d=p-vec3(TP.x,.31,TP.z); d.y*=d.y>0.?.72:1.; U(r,(length(d)-.052)*.8,LIQ);
      vec3 c=p-vec3(-.12,.11,0); float R=length(c.xz); float o=box2(vec2(R,c.y),vec2(.80,.11),.05),i=box2(vec2(R,c.y-.10),vec2(.755,.155),.04); U(r,max(o,-i),CLEAR); U(r,box2(vec2(R,c.y+.002),vec2(.748,.042),.03),LIQ); return r; }${pageCol}${tint}` },
  microscope: { cam: { az: .55, el: .24, w: 2.55, y: .92 }, dens: 1.2, code: `
    const vec3 A=vec3(-.30,.80,0),D=vec3(.3746,.9272,0);
    vec2 ax(vec3 p){ vec3 q=p-A; float s=dot(q,D); return vec2(length(q-D*s),s); }
    vec2 solid(vec3 p){ vec2 r=vec2(1e9,0); U(r,ext(box2(p.xz-vec2(-.02,0),vec2(.62,.40),.20),p.y-.075,.075,.035),LACQ);
      vec2 c=p.xy-vec2(-.02,.80); float a=atan(c.y,c.x); float ar=(a>-1.75&&a<.92)?abs(length(c)-.56):min(length(c-.56*vec2(cos(-1.75),sin(-1.75))),length(c-.56*vec2(cos(.92),sin(.92)))); U(r,ext(ar-.085,p.z,.085,.03),LACQ);
      U(r,box(p-vec3(.33,.22,0),vec3(.10,.14,.085),.03),LACQ);
      U(r,box(p-vec3(-.22,.60,0),vec3(.36,.028,.29),.018),LACQ); U(r,box(p-vec3(.24,.54,0),vec3(.20,.045,.06),.02),LACQ); 
      vec2 q=ax(p); U(r,box2(vec2(q.x,q.y-.08),vec2(.060,.09),.012),GOLD); U(r,box2(vec2(q.x,q.y-.21),vec2(.10,.05),.015),GOLD); U(r,box2(vec2(q.x,q.y-.56),vec2(.125,.31),.03),LACQ); U(r,box2(vec2(q.x,q.y-.66),vec2(.133,.022),.01),GOLD); U(r,box2(vec2(q.x,q.y-.95),vec2(.085,.10),.015),GOLD); U(r,box2(vec2(q.x,q.y-1.08),vec2(.115,.06),.025),LACQ);
      U(r,cap(p,vec3(.20,.98,0),vec3(-.05,1.2,0),.07),LACQ);
      vec3 k=p-vec3(.46,.50,0); U(r,box2(vec2(length(k.xy),abs(k.z)-.13),vec2(.115,.045),.015),GOLD); U(r,box2(vec2(length(p.xz-vec2(-.24,0)),p.y-.20),vec2(.15,.06),.02),GOLD); return r; }
    vec2 glass(vec3 p){ vec2 r=vec2(box(p-vec3(-.25,.647,0),vec3(.13,.014,.33),.006),TEAL); vec3 l=p-vec3(-.24,.262,0); U(r,max(length(l+vec3(0,.10,0))-.17,-l.y),CLEAR); return r; }${pageCol}${tint}` },
  notebook: { cam: { az: .42, el: .32, w: 2.4, y: .86 }, dens: 1, code: `
    vec3 M(vec3 p){ p.y-=.05; p.yz*=rot(.26); p.y-=.80; return p; }
    vec2 solid(vec3 p){ p=M(p); vec2 r=vec2(1e9,0); float cv=min(box(p-vec3(0,0,.105),vec3(.62,.80,.022),.02),box(p-vec3(0,0,-.105),vec3(.62,.80,.022),.02)); U(r,cv,LACQ); U(r,box(p-vec3(-.60,0,0),vec3(.028,.80,.127),.02),LACQ); U(r,box(p-vec3(.0,0,0),vec3(.585,.765,.088),.008),PAGE);
      U(r,box(p-vec3(.46,0,.0),vec3(.026,.808,.133),.01),GOLD); 
      vec2 g[7]=vec2[7](vec2(-.42,-.28),vec2(-.28,-.24),vec2(-.16,-.10),vec2(-.04,.12),vec2(.08,.26),vec2(.20,.32),vec2(.33,.34)); float d=1e9; for(int i=0;i<6;i++)d=min(d,seg2(p.xy,g[i],g[i+1])); d=min(d,min(seg2(p.xy,vec2(-.44,.42),vec2(-.44,-.38)),seg2(p.xy,vec2(-.44,-.38),vec2(.34,-.38)))); U(r,ext(d-.017,p.z-.127,.012,.005),GOLD);
      U(r,length(p-vec3(-.04,.12,.135))-.045,GOLD);
      vec3 q=p-vec3(.74,-.06,.06); q.xy*=rot(-.10); float R=length(q.xz); U(r,box2(vec2(R,q.y-.08),vec2(.055,.60),.02),LACQ); U(r,box2(vec2(R,q.y-.10),vec2(.060,.025),.008),GOLD); U(r,box2(vec2(R,q.y-.69),vec2(.052,.03),.015),GOLD); U(r,box(q-vec3(0,.46,.066),vec3(.014,.20,.010),.008),GOLD); vec2 n=vec2(R,-(q.y+.72)); n.y=q.y+.74; U(r,rcone(n,.21,.006,.050),GOLD); return r; }
    vec2 glass(vec3 p){ return vec2(1e9,0); }
    vec3 pageCol(vec3 p){ vec3 q=M(p); return vec3(.92,.905,.87)*(.80+.20*smoothstep(-.4,.4,sin(q.z*260.))); }${tint}` },
  cradle: { cam: { az: -.42, el: .24, w: 2.75, y: .86 }, step: .9, dens: 1.5, code: `
    const float H=1.55; vec2 solid(vec3 p){ vec2 r=vec2(1e9,0); U(r,box(p-vec3(0,.05,0),vec3(1.0,.05,.50),.03),LACQ); vec3 q=vec3(abs(p.x),p.y,abs(p.z)); U(r,cap(q,vec3(.90,.08,.40),vec3(.90,H,.40),.027),GOLD); U(r,cap(q,vec3(0,H,.40),vec3(.90,H,.40),.027),GOLD);
      vec3 b=vec3(.90,.62,0); U(r,length(p-b)-.17,GOLD); U(r,cap(q,b,vec3(.36,H,.40),.0065),GOLD);
      for(int i=0;i<4;i++){ float x=-.68+.345*float(i); U(r,cap(vec3(p.x,p.y,q.z),vec3(x,.60,0),vec3(x,H,.40),.0065),GOLD);} return r; }
    vec2 glass(vec3 p){ float d=1e9; for(int i=0;i<4;i++)d=min(d,length(p-vec3(-.68+.345*float(i),.46,0))-.17); return vec2(d,TEAL); }${pageCol}${tint}` },
  market: { cam: { az: -.42, el: .27, w: 2.55, y: .86 }, step: .9, dens: 1.0, code: `
    float pl(vec2 p,float k){ float d=1e9; vec2 a=vec2(0); for(int i=0;i<=10;i++){ float t=float(i)/10.; float x=-.62+1.36*t; vec2 b=vec2(x,k>0.?.36+1.12*pow(t,1.7):.36+1.12*pow(1.-t,1.7)); if(i>0)d=min(d,seg2(p,a,b)); a=b; } return d; }
    vec2 solid(vec3 p){ vec2 r=vec2(1e9,0); U(r,box(p-vec3(0,.05,0),vec3(.95,.05,.42),.03),LACQ); U(r,cap(p,vec3(-.80,.08,0),vec3(-.80,1.66,0),.028),GOLD); U(r,cap(p,vec3(-.80,.20,0),vec3(.86,.20,0),.028),GOLD); vec2 a=vec2(length(p.xz-vec2(-.80,0)),p.y-1.66); U(r,rcone(a,.12,.065,.004),GOLD); a=vec2(length(p.yz-vec2(.20,0)),p.x-.84); U(r,rcone(a,.12,.065,.004),GOLD); U(r,length(p-vec3(.06,.70,0))-.135,GOLD); return r; }
    vec2 glass(vec3 p){ float a=ext(pl(p.xy,1.)-.052,p.z-.13,.10,.03),b=ext(pl(p.xy,-1.)-.052,p.z+.13,.10,.03); return vec2(min(a,b),TEAL); }${pageCol}${tint}` },
  data: { cam: { az: -.62, el: .42, w: 3.0, y: .60 }, step: .8, dens: .7, code: `
    float ht(vec2 c){ return .16+1.18*exp(-dot(c-vec2(1.,0.),c-vec2(1.,0.))*.50)+.38*exp(-dot(c-vec2(-2.,1.),c-vec2(-2.,1.))*.6); }
    const float N=2.,G=.37; vec2 cell(vec2 q,vec2 o){ return clamp(round(q/G)+o,-N,N); }
    vec2 bars(vec3 p,bool gold){ float d=1e9,m=0.; for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec2 c=cell(p.xz,vec2(i,j)); bool g=c==vec2(1.,0.); if(g!=gold)continue; float h=ht(c)*.5; d=min(d,box(vec3(p.x-c.x*G,p.y-h-.09,p.z-c.y*G),vec3(.140,h,.140),.026)); } return vec2(d,m); }
    vec2 solid(vec3 p){ vec2 r=vec2(1e9,0); U(r,box(p-vec3(0,.04,0),vec3(.98,.04,.98),.03),WHITE); U(r,min(bars(p,true).x,.25),GOLD); return r; }
    vec2 glass(vec3 p){ return vec2(min(bars(p,false).x,.25),TEAL); }${pageCol}${tint}` },
  sat: { cam: { az: -.30, el: .2, w: 2.4, y: .93 }, dens: 1.25, text: '1600', code: `
    vec3 M(vec3 p){ p.y-=.04; p.yz*=rot(.12); p.y-=.90; return p; }
    vec2 solid(vec3 p){ p=M(p); vec2 r=vec2(1e9,0); float a=atan(p.x,p.y),R=length(p.xy); float s=2.0071/6.; float k=clamp(round(a/s),-6.,6.); vec2 q=p.xy*1.; q*=rot(k*s); bool mj=mod(k,6.)==0.; U(r,ext(box2(q-vec2(0,mj?.665:.69),vec2(mj?.022:.013,mj?.095:.07),.008),p.z-.12,.025,.008),GOLD);
      U(r,length(vec2(R-.88,p.z))-.034,GOLD); if(abs(p.z-.13)<.12&&abs(p.x)<.75&&abs(p.y+.03)<.3)U(r,ext(txt(p.xy+vec2(0,.03),.72),p.z-.13,.035,.008),GOLD); else U(r,max(max(abs(p.x)-.64,abs(p.y+.03)-.22),abs(p.z-.13)-.04),GOLD);
      vec2 e=vec2(sin(6.*s),cos(6.*s))*.69; U(r,length(p-vec3(e,.14))-.075,GOLD); return r; }
    vec2 glass(vec3 p){ p=M(p); return vec2(ext(length(p.xy)-.86,p.z,.10,.03),TEAL); }${pageCol}${tint}` },
  ap: { cam: { az: -.50, el: .30, w: 2.6, y: .84 }, dens: 1.0, text: '5', code: `
    vec2 solid(vec3 p){ vec2 r=vec2(1e9,0); vec3 q=p-vec3(.72,1.44,0); float b=box(q,vec3(.3,.36,.08),.0); if(b<.06)U(r,ext(txt(q.xy,.86),q.z,.055,.014),GOLD); else U(r,b,GOLD); float k=clamp(round(p.x/.36+2.),0.,4.); for(float i=-1.;i<=1.;i++){ float j=clamp(k+i,0.,4.); U(r,box(p-vec3((j-2.)*.36,.22+j*.21+.018,0),vec3(.160,.018,.36),.012),GOLD);} return r; }
    vec2 glass(vec3 p){ float d=1e9,k=clamp(round(p.x/.36+2.),0.,4.); for(float i=-1.;i<=1.;i++){ float j=clamp(k+i,0.,4.),h=(.21+j*.21)*.5; d=min(d,box(p-vec3((j-2.)*.36,h+.004,0),vec3(.168,h,.37),.02)); } return vec2(d,TEAL); }${pageCol}${tint}` },
  ib: { cam: { az: -.30, el: .2, w: 2.4, y: .93 }, dens: 1.4, text: '45', code: `
    vec3 M(vec3 p){ p.y-=.04; p.yz*=rot(.12); p.y-=.90; return p; }
    vec2 solid(vec3 p){ p=M(p); vec2 r=vec2(1e9,0); float R=length(p.xy); U(r,ext(R-.36,p.z,.085,.03),LACQ); U(r,length(vec2(R-.365,p.z-.07))-.030,GOLD); if(abs(p.z-.11)<.12&&abs(p.x)<.36&&abs(p.y)<.3)U(r,ext(txt(p.xy,.43),p.z-.10,.03,.008),GOLD); else U(r,max(max(abs(p.x)-.29,abs(p.y)-.20),abs(p.z-.10)-.035),GOLD); return r; }
    vec2 glass(vec3 p){ p=M(p); float a=atan(p.x,p.y),s=PI/3.; a-=s*(floor(a/s)+.5); float R=length(p.xy); vec2 q=R*vec2(sin(a),cos(a)); float d=max(abs(R-.665)-.215,abs(q.x)*cos(s*.5)-q.y*sin(s*.5)+.026); return vec2(ext(d,p.z,.12,.04),TEAL); }${pageCol}${tint}` },
  leaf: { cam: { az: -.25, el: .34, w: 2.45, y: .88 }, step: .6, dens: 1.9, code: `
    vec3 M(vec3 p){ p.y-=.92; p.xy*=rot(.62); p.yz*=rot(-.34); p.z+=.22*p.x*p.x*1.6-.10*p.y*p.y; return p; }
    float ves(vec2 p){ p=abs(p); const float r=1.08,d=.60; float b=sqrt(r*r-d*d); return (p.y-b)*d>p.x*b?length(p-vec2(0,b)):length(p-vec2(-d,0))-r; }
    vec2 solid(vec3 p){ p=M(p); vec2 r=vec2(1e9,0); p.z-=.046; U(r,cap(p,vec3(0,-1.16,0),vec3(0,.84,0),.028-.012*clamp(p.y,-1.,.8)),GOLD); vec3 q=vec3(abs(p.x),p.y,p.z); for(int i=0;i<6;i++){ float y=-.74+.215*float(i),e=y+.30,w=(sqrt(1.1664-e*e)-.60)*.88; U(r,min(cap(q,vec3(0,y,0),vec3(w*.5,y+.115,0),.0165),cap(q,vec3(w*.5,y+.115,0),vec3(w,e,0),.013)),GOLD);} return r; }
    vec2 glass(vec3 p){ p=M(p); return vec2(ext(ves(p.xy),p.z,.045,.035),TEAL); }${pageCol}${tint}` },
  prism: { cam: { az: -.24, el: .22, w: 2.62, y: .78 }, dens: .36, code: `
    float tri(vec2 p,float r){ const float k=1.7320508; p.x=abs(p.x)-r; p.y+=r/k; if(p.x+k*p.y>0.)p=vec2(p.x-k*p.y,-k*p.x-p.y)/2.; p.x-=clamp(p.x,-2.*r,0.); return -length(p)*sign(p.y); }
    float ray(vec3 p,int i){ float t=float(i)/6.; return cap(p,vec3(.41+.055*t,.93-.10*t,.12),vec3(1.14,.90-.52*t,.12),.020); }
    vec2 solid(vec3 p){ vec2 r=vec2(1e9,0); U(r,cap(p,vec3(-1.16,.51,.12),vec3(-.44,.80,.12),.026),GOLD); for(int i=0;i<7;i++)U(r,ray(p,i),TINT); return r; }
    vec2 glass(vec3 p){ return vec2(ext(tri(p.xy-vec2(0,.53),.86)-.03,p.z-.0,.48,.02),TEAL); }${pageCol}
    vec3 tint(vec3 p){ float b=1e9,k=0.; for(int i=0;i<7;i++){ float d=ray(p,i); if(d<b){b=d;k=float(i)/6.;} } vec3 a=vec3(.80,.50,.16),m=vec3(.30,.62,.52),c=vec3(.01,.17,.27); return k<.5?mix(a,m,k*2.):mix(m,c,k*2.-1.); }` },
  book: { cam: { az: -.38, el: .52, w: 2.62, y: .44 }, dens: 1, step: .8, code: `
    vec3 M(vec3 p){ p.y-=.33; p.yz*=rot(-.34); return p; }
    float top(float x){ x=clamp(x,0.,.92); return .05+.30*pow(x/.92,.42)*(1.-.62*pow(x/.92,1.8)); }
    vec2 solid(vec3 p){ p=M(p); float x=abs(p.x); vec2 r=vec2(1e9,0); U(r,box(vec3(x-.49,p.y+.02+.02*x,p.z),vec3(.50,.022,.74),.018),LACQ); U(r,box(p-vec3(0,-.03,0),vec3(.07,.03,.74),.02),LACQ);
      vec2 w=vec2(max(x-.93,-x+.004),max(p.y-top(x),-(p.y-.004))*.62); float d=max(max(w.x,w.y),abs(p.z)-.69); U(r,d,PAGE);
      float ry=top(abs(p.x-.0)); U(r,box(vec3(p.x-.035,p.y-top(.035)-.012,p.z-.06),vec3(.035,.008,.80),.006)*.8,GOLD); U(r,box(vec3(p.x-.035,p.y+.06,p.z-.872),vec3(.035,.17,.008),.006),GOLD); return r; }
    vec2 glass(vec3 p){ return vec2(1e9,0); }
    vec3 pageCol(vec3 p){ vec3 q=M(p); float x=abs(q.x); vec3 c=vec3(.93,.915,.88); if(q.y<top(x)-.02||abs(q.z)>.685||x>.925)return c*(.74+.26*smoothstep(-.3,.5,sin(q.y*300.))); float l=(q.z+.56)/.088,i=floor(l),f=fract(l); float e=.80-.16*fract(sin(i*12.9+(q.x>0.?3.:0.))*43.7)-(i==5.||i==12.?.34:0.); bool on=i>=0.&&i<13.&&f>.30&&f<.62&&x>.13&&(q.x>0.?x<.13+(e-.13):x>.93-e+.0); if(q.x<0.)on=i>=0.&&i<13.&&f>.30&&f<.62&&x<.80&&x>.80-(e-.13); if(q.x<0.&&i<3.&&i>=0.)on=x>.56&&x<.80&&l>.2&&l<2.7; return on?(q.x<0.&&i<3.?vec3(.70,.47,.20):vec3(.12,.33,.38)):c; }${tint}` },
};
