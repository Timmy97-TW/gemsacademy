#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D uPrev, uTxt; uniform vec2 uRes; uniform int uFrame, uSpp; uniform vec2 uTxtSize; out vec4 oC;
#define PI 3.14159265
// 亂數
uvec4 st; void pcg(){ st=st*1664525u+1013904223u; st.x+=st.y*st.w; st.y+=st.z*st.x; st.z+=st.x*st.y; st.w+=st.y*st.z; st^=st>>16u; st.x+=st.y*st.w; st.y+=st.z*st.x; st.z+=st.x*st.y; st.w+=st.y*st.z; }
float rnd(){ pcg(); return float(st.x>>8)/16777216.; }
vec3 rsph(){ float z=rnd()*2.-1.,a=rnd()*2.*PI,r=sqrt(max(0.,1.-z*z)); return vec3(r*cos(a),r*sin(a),z); }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
// 材質
const float GOLD=1.,WHITE=2.,LACQ=3.,TINT=4.,PAGE=5.; const float TEAL=1.,CLEAR=2.,LIQ=3.;
vec3 gCol=vec3(.9); // TINT 用
// 基本形
float box(vec3 p,vec3 b,float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
float box2(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float cap(vec3 p,vec3 a,vec3 b,float r){ vec3 q=p-a,d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r; }
float seg2(vec2 p,vec2 a,vec2 b){ vec2 q=p-a,d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)); }
float cyl(vec3 p,float R,float h,float r){ return box2(vec2(length(p.xz),p.y),vec2(R,h),r); }
float ext(float d,float z,float h,float r){ vec2 w=vec2(d,abs(z)-h)+r; return min(max(w.x,w.y),0.)+length(max(w,0.))-r; }
float rcone(vec2 p,float h,float r1,float r2){ float b=(r1-r2)/h,a=sqrt(1.-b*b); p.x=abs(p.x); float k=dot(p,vec2(-b,a)); if(k<0.)return length(p)-r1; if(k>a*h)return length(p-vec2(0,h))-r2; return dot(p,vec2(a,b))-r1; }
float txt(vec2 p,float h){ vec2 q=p/h*uTxtSize.y, u=q/uTxtSize+.5; vec2 c=clamp(u,.004,.996); return (texture(uTxt,c).r+length((u-c)*uTxtSize))/uTxtSize.y*h; }
void U(inout vec2 a,float d,float m){ if(d<a.x)a=vec2(d,m); }
@@ITEM@@
// 環境：白棚、左上大柔光箱、右側細長燈、低處暗板（玻璃邊緣才有輪廓）
vec3 sky(vec3 d){
  float h=d.y; vec3 c=mix(vec3(.34,.40,.43),vec3(.95,.98,1.),smoothstep(-.05,.75,h));
  float az=atan(d.x,d.z); c*=mix(1.,.16,smoothstep(.55,.0,h)*smoothstep(.35,.95,abs(sin(az))));
  vec3 k=normalize(vec3(-.62,.78,.42)); float kd=dot(d,k); if(kd>0.){ vec3 u=normalize(cross(k,vec3(0,1,0))),v=cross(u,k); vec2 q=vec2(dot(d,u),dot(d,v))/kd; float s=smoothstep(.03,-.03,box2(q,vec2(.62,.42),.06)); c=mix(c,vec3(7.6,7.4,7.1),s); }
  k=normalize(vec3(.22,.16,.96)); kd=dot(d,k); if(kd>0.){ vec3 u=normalize(cross(k,vec3(0,1,0))),v=cross(u,k); vec2 q=vec2(dot(d,u),dot(d,v))/kd; c=mix(c,vec3(2.7,2.65,2.55),smoothstep(.12,-.12,box2(q,vec2(.62,.34),.1))); }
  k=normalize(vec3(.92,.34,.30)); kd=dot(d,k); if(kd>0.){ vec3 u=normalize(cross(k,vec3(0,1,0))),v=cross(u,k); vec2 q=vec2(dot(d,u),dot(d,v))/kd; float s=smoothstep(.02,-.02,box2(q,vec2(.09,.55),.04)); c=mix(c,vec3(6.,6.2,6.4),s); }
  return c;
}
float F(vec3 p,bool ins,out float m,out bool gl){ vec2 s=solid(p),g=glass(p); float dg=ins?-g.x:g.x; if(s.x<dg){m=s.y;gl=false;return s.x;} m=g.y;gl=true;return dg; }
float Fd(vec3 p,bool ins,bool gl){ return gl?(ins?-glass(p).x:glass(p).x):solid(p).x; }
vec3 nrm(vec3 p,bool ins,bool gl){ vec2 e=vec2(1,-1)*.0006; return normalize(e.xyy*Fd(p+e.xyy,ins,gl)+e.yyx*Fd(p+e.yyx,ins,gl)+e.yxy*Fd(p+e.yxy,ins,gl)+e.xxx*Fd(p+e.xxx,ins,gl)); }
const vec3 BC=vec3(0,.92,0); const float BR=1.75;
vec3 path(vec3 ro,vec3 rd){
  vec3 L=vec3(0),T=vec3(1); bool ins=false; float gm=0.; bool spec=true;
  for(int b=0;b<14;b++){
    float tf=(!ins&&rd.y<-1e-4)?-ro.y/rd.y:1e9,t=1e9,m=0.; bool gl=false,hit=false;
    vec3 oc=ro-BC; float B=dot(oc,rd),D=B*B-dot(oc,oc)+BR*BR;
    if(D>0.){ float q=sqrt(D),x=max(0.,-B-q),e=min(-B+q,tf); for(int i=0;i<220&&x<e;i++){ float mm; bool g; float d=F(ro+rd*x,ins,mm,g); if(d<.00035){hit=true;t=x;m=mm;gl=g;break;} x+=d*STEP; } }
    if(ins){ vec3 a=gm==CLEAR?vec3(2.6,1.05,.95):gm==LIQ?vec3(5.2,1.62,1.28):vec3(4.7,1.52,1.24); T*=exp(-a*DENS*(hit?t:0.)); }
    if(!hit){ if(ins)break; if(tf<1e8){ vec3 p=ro+rd*tf; T*=.84; vec3 n=vec3(0,1,0); ro=p+n*.001; rd=normalize(n+rsph()*.999); spec=false; continue; } L+=T*min(sky(rd),spec?vec3(9.):vec3(9.)); break; }
    vec3 p=ro+rd*t,n=nrm(p,ins,gl); if(dot(n,rd)>0.)n=normalize(n-1.01*dot(n,rd)*rd);
    float c=clamp(-dot(n,rd),0.,1.);
    if(gl){ float eta=ins?1.47:1./1.47,k=1.-eta*eta*(1.-c*c),f=1.; if(k>0.){ float ct=sqrt(k),n1=ins?1.47:1.,n2=ins?1.:1.47; float a=(n1*c-n2*ct)/(n1*c+n2*ct),d=(n1*ct-n2*c)/(n1*ct+n2*c); f=.5*(a*a+d*d);} 
      if(rnd()<f){ rd=reflect(rd,n); ro=p+n*.0012; } else { rd=normalize(refract(rd,n,eta)); ro=p-n*.0016; ins=!ins; if(ins)gm=m; } spec=true; continue; }
    ro=p+n*.0012;
    if(m==GOLD){ vec3 F0=vec3(.90,.69,.40); T*=F0+(1.-F0)*pow(1.-c,5.); rd=normalize(reflect(rd,n)+rsph()*GROUGH*sqrt(rnd())); if(dot(rd,n)<=0.)rd=reflect(rd,n)==rd?n:normalize(rd-2.*dot(rd,n)*n); spec=true; continue; }
    float f0=m==PAGE?.0:.045,f=f0+(1.-f0)*pow(1.-c,5.)*(m==PAGE?.05:1.);
    if(rnd()<f){ rd=normalize(reflect(rd,n)+rsph()*.03); spec=true; if(dot(rd,n)<=0.)rd=n; }
    else { T*=m==WHITE?vec3(.86,.875,.88):m==LACQ?vec3(.010,.118,.145):m==PAGE?pageCol(p):tint(p); rd=normalize(n+rsph()*.999); spec=false; }
    if(b>4){ float q=max(T.x,max(T.y,T.z)); if(rnd()>q)break; T/=q; }
  } return L;
}
void main(){
  ivec2 px=ivec2(gl_FragCoord.xy); st=uvec4(px,uint(uFrame),uint(px.x*7919+px.y*104729)^uint(uFrame*6151)); pcg();pcg();
  vec3 acc=vec3(0);
  for(int s=0;s<uSpp;s++){
    vec2 j=vec2(rnd()+rnd()-1.,rnd()+rnd()-1.)*.6,uv=(gl_FragCoord.xy+j-uRes*.5)/uRes.y;
    float az=CAMAZ,el=CAMEL; vec3 dir=vec3(sin(az)*cos(el),sin(el),cos(az)*cos(el)),ta=vec3(CAMX,CAMY,0),ro=ta+dir*11.,f=-dir,r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);
    vec3 rd=normalize(f+(uv.x*r+uv.y*u)*(CAMW/11.)); vec3 c=path(ro,rd); if(any(isnan(c))||any(isinf(c)))c=vec3(0); acc+=min(c,vec3(12.));
  }
  oC=vec4(acc,float(uSpp))+texelFetch(uPrev,px,0);
}
