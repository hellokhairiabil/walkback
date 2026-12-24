// Bikin peta awan Bumi sendiri: noise di permukaan bola (nyambung di tepi), pusaran badai di lintang tengah, langit cerah di atas Indonesia (musim kemarau Agustus).
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#define W 1024
#define H 512
static float h3(int x,int y,int z){unsigned n=x*374761393u^y*668265263u^z*1274126177u;n=(n^(n>>13))*1103515245u;n^=n>>16;return n/4294967296.f;}
static float s(float t){return t*t*(3-2*t);}
static float n3(float x,float y,float z){int i=floorf(x),j=floorf(y),k=floorf(z);float a=s(x-i),b=s(y-j),c=s(z-k),v=0;
  for(int d=0;d<8;d++){int p=d&1,q=d>>1&1,r=d>>2;v+=h3(i+p,j+q,k+r)*(p?a:1-a)*(q?b:1-b)*(r?c:1-c);}return v;}
static float fbm(const float*p,float f,int o,float sh){float v=0,a=.5,t=0;for(int i=0;i<o;i++){v+=a*n3(p[0]*f+sh+i*7.1f,p[1]*f+sh*1.7f,p[2]*f-sh);t+=a;a*=.55f;f*=2.03f;}return v/t;}
static float ss(float a,float b,float v){v=(v-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v);}
// lintang, bujur, jari-jari (derajat), kuat putaran
static const float ST[][4]={{-47,72,17,2.9},{-52,118,18,2.7},{-44,165,16,2.6},{-56,20,18,2.6},{-50,-60,17,2.8},{-46,-140,17,2.6},{47,165,14,-2.7},{50,-170,15,-2.6},{54,-30,15,-2.8},{44,-65,12,-2.4},{60,60,14,-2.2},{21,131,8,-3.6},{16,-48,7,-3.2},{-33,95,10,2.2}};
int main(int c,char**v){unsigned char*o=malloc(W*H);const float D=M_PI/180;
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){float la=90-(y+.5f)*180/H,lo=(x+.5f)*360/W-180;
    float p[3]={cosf(la*D)*cosf(lo*D),sinf(la*D),cosf(la*D)*sinf(lo*D)};float eye=0,arm=0;
    for(unsigned i=0;i<sizeof ST/sizeof*ST;i++){const float*S=ST[i];float k[3]={cosf(S[0]*D)*cosf(S[1]*D),sinf(S[0]*D),cosf(S[0]*D)*sinf(S[1]*D)};
      float dt=p[0]*k[0]+p[1]*k[1]+p[2]*k[2],d=acosf(dt>1?1:dt)/D;if(d>S[2]*2.4f)continue;float w=expf(-(d*d)/(S[2]*S[2]*.55f)),an=S[3]*w*1.05f,co=cosf(an),si=sinf(an);
      float cr[3]={k[1]*p[2]-k[2]*p[1],k[2]*p[0]-k[0]*p[2],k[0]*p[1]-k[1]*p[0]};for(int a=0;a<3;a++)p[a]=p[a]*co+cr[a]*si+k[a]*dt*(1-co);arm+=.17f*w;if(S[2]<9)eye+=expf(-d*d/.5f);}
    float q[3];float w1=fbm(p,2.1f,4,3.3f)-.5f,w2=fbm(p,2.3f,4,19.f)-.5f,w3=fbm(p,2.2f,4,41.f)-.5f;q[0]=p[0]+w1*.55f;q[1]=p[1]*1.35f+w2*.38f;q[2]=p[2]+w3*.55f;
    float a=fabsf(la),band=.12f*expf(-powf((la-9)/6.5f,2))-.085f*expf(-powf((a-22)/8,2))+.1f*expf(-powf((a-52)/15,2))+.04f*ss(68,85,a);
    float hole=.2f*expf(-powf((lo-112)/23,2)-powf((la+4.5f)/8.5f,2))+.12f*expf(-powf((lo-134)/15,2)-powf((la+24)/10,2));
    float t=fbm(q,3.1f,7,7.7f)+band+arm-hole,big=ss(.505f,.70f,t),cir=ss(.5f,.78f,fbm(q,6.5f,6,63.f)+band*.6f-hole*.8f)*.34f;
    float tex=.72f+.5f*(fbm(p,34,3,5.f)-.2f),r=(big*tex*(1-.7f*(eye>1?1:eye)))+cir*(1-big);r=r<0?0:r>1?1:r;o[y*W+x]=(unsigned char)(r*255);}
  FILE*f=fopen(v[1],"wb");fprintf(f,"P5 %d %d 255\n",W,H);fwrite(o,1,W*H,f);fclose(f);return 0;}
