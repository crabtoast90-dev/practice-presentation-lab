// The one paint every figure uses. Each piece carries two colours, how metal, rough and bright it is, and what it is made of:
// 0 plain, 1 leaded glass lit from inside, 2 black iron with embers in the cracks, 3 a small rose window, 4 pure light.
import * as T from 'three';
export function paints(W) {
  return () => {
    const m = new T.MeshStandardMaterial({ side: T.DoubleSide, vertexColors: true, envMapIntensity: 1.1 }); m.u = { uFlash: { value: 0 }, uGone: { value: 0 }, uLit: { value: 1 }, uRim: { value: new T.Color(0, 0, 0) }, uFl: { value: new T.Color(1, 1, 1) }, tc: { value: W.cells }, tR: { value: W.roseTex }, uT: W.uni.uT, uSeed: { value: Math.random() * 9 } }; m.customProgramCacheKey = () => 'lightsuit';
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, m.u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aM;attribute vec3 aC;varying vec4 vM;varying vec3 vC2;varying vec2 vW;varying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM;vC2=aC;vW=uv;').replace('#include <project_vertex>', '#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vM;varying vec3 vC2;varying vec2 vW;varying vec3 vWp;uniform float uFlash,uGone,uLit,uT,uSeed;uniform vec3 uRim,uFl;uniform sampler2D tc,tR;')
        .replace('#include <color_fragment>', `float K=floor(vM.w+.5);if(vWp.y<-.02&&vWp.y>-3.&&length(vViewPosition)<0.)discard;diffuseColor.rgb*=vColor.rgb;vec4 cl=texture2D(tc,K==2.?vW*.42:K==1.?vW*vec2(.52,.27)+vec2(0.,uSeed):vW*.60),st=texture2D(tc,vW*2.3+.37);if(uGone>0.&&cl.y*.8+cl.z*.2<uGone)discard;
 float ld=K==1.?1.-smoothstep(.075,.075+.05+fwidth(cl.x)*.8,cl.x):0.;float hg=smoothstep(.10,1.60,vWp.y);vec3 pane=mix(diffuseColor.rgb,vC2,smoothstep(.22,.92,.55*cl.y+.52*hg));if(K==3.){vec4 r=texture2D(tR,vW);ld=1.-smoothstep(.08,.30,r.a);vec3 g=r.rgb*r.rgb;pane=mix(g*1.6,mix(diffuseColor.rgb,vC2,g.b)*(.25+1.5*max(g.r,max(g.g,g.b))),vM.y);}
 vec3 base=diffuseColor.rgb;if(K==1.||K==3.)base=mix(pane*.55+.01,vec3(.80,.50,.19),ld);if(K==0.)base*=.72+.5*st.w;if(K==2.)base*=.10+.34*st.w;if(K==4.)base=vec3(0.);diffuseColor.rgb=base;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=K==1.||K==3.?mix(.09+.12*cl.w,.36,ld):clamp(vM.y+(st.w-.5)*.45,.12,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=K==1.||K==3.?ld:vM.x;')
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
 {vec3 fv=normalize(vViewPosition);if(K==1.){float pxs=clamp(1.4-fwidth(cl.x)*2.5,0.,1.);normal=normalize(normal+(vec3(cl.y,cl.z,fract(cl.y*7.3))-.5)*.34*(1.-ld)*pxs-vec3(dFdx(cl.x),dFdy(cl.x),0.)*ld*2.*pxs);}if(K==2.||K==0.){normal=normalize(normal-vec3(dFdx(st.w),dFdy(st.w),0.)*.9*clamp(1.3-fwidth(vW.x)*40.,0.,1.));}}`)
        .replace('#include <emissivemap_fragment>', `{float nv=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
 if(K==1.||K==3.){float hy=mix(.40,1.12,smoothstep(.05,1.45,vWp.y));float br=hy*(.035+1.05*pow(nv,2.4))*(.16+1.35*cl.z*cl.z+.7*step(.86,cl.y))*(.60+.70*cl.w);vec3 e=pane*br*vM.z*(1.-ld)*uLit;e+=pane*pane*pow(nv,6.)*.55*vM.z*(1.-ld)*uLit;totalEmissiveRadiance+=e+vec3(.9,.5,.18)*ld*.05*uLit;}
 if(K==2.){float cr=1.-smoothstep(.0,.055+.03*cl.z,cl.x);float mk=smoothstep(.42,.66,texture2D(tc,vW*.13+uSeed).w+.30*(cl.y-.5));float pu=.6+.4*sin(uT*2.1+cl.z*9.+uSeed);totalEmissiveRadiance+=vC2*(cr*mk*4.2+mk*.012)*pu*vM.z*uLit;}
 if(K==0.)totalEmissiveRadiance+=vColor.rgb*vM.z*(.35+.65*nv);if(K==4.)totalEmissiveRadiance+=vColor.rgb*vM.z*(.55+.6*nv)*uLit;
 totalEmissiveRadiance+=uFl*uFlash*(.55+.6*nv);totalEmissiveRadiance+=uRim*pow(clamp(1.-nv,0.,1.),2.4);if(uGone>0.){float ed=1.-smoothstep(0.,.10,cl.y*.8+cl.z*.2-uGone);totalEmissiveRadiance+=(uFl*2.+uRim*4.)*ed;}}`); };
    return m;
  };
}
// cloth made of light: long leaded panes that break up toward the hem
export function glassCloth(W, a, b, lead, lit = 1, o = {}) {
  const m = new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.25, metalness: 0, envMapIntensity: 1 }); m.uniformsLit = { value: lit }; m.uGone = { value: 0 };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { tc: { value: W.cells }, cA: { value: new T.Color(a) }, cB: { value: new T.Color(b) }, cL: { value: new T.Color(lead) }, uLit: m.uniformsLit, uGone: m.uGone, uT: W.uni.uT }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;uniform sampler2D tc;uniform vec3 cA,cB,cL;uniform float uLit,uT,uGone;').replace('#include <color_fragment>', `float w=1.-vW.y,u=vW.x;vec4 cl=texture2D(tc,vec2(u*${(o.sx ?? 0.62).toFixed(2)},w*${(o.sy ?? 0.62).toFixed(2)}+.13));if(w>${(o.hem ?? 0.72).toFixed(2)}&&(w-${(o.hem ?? 0.72).toFixed(2)})*${(1 / (1.02 - (o.hem ?? 0.72))).toFixed(2)}>cl.y*1.05+.05)discard;if(uGone>0.&&cl.y<uGone)discard;float side=min(u,1.-u);float ld=max(1.-smoothstep(.08,.14,cl.x),1.-smoothstep(.02,.03,side));vec3 pane=mix(cA,cB,clamp(w*1.1-.15+(cl.y-.5)*.7,0.,1.));diffuseColor.rgb=mix(pane*.5,cL,ld);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.14,.4,ld);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=ld;')
      .replace('#include <emissivemap_fragment>', `{float nv=abs(dot(normalize(vViewPosition),normal));totalEmissiveRadiance+=pane*(1.-ld)*(.25+.75*nv)*(.35+.9*cl.z)*(.35+1.1*w*w)*(.7+.5*cl.w)*uLit;}`); }; m.customProgramCacheKey = () => 'gcloth' + JSON.stringify(o); return m;
}
