import {v,rot,smooth,at,waist,neck,pelvis} from './model.js'
// Frames at 24 Hz, with the still lead-in trimmed. Distances in metres.
// frame | pelvis xyz, yaw | ribs yaw, bow, tilt | gaze yaw, nod |
// grip relative to pelvis | blade azimuth, elevation, edge roll | cape lift
const guard=[0, 0,.867,0,-27, -19,5,-3, 0,3, -.038,.225,.408, -3,55,5, 0]
const heavy=[guard,
 [6, .002,.845,-.037,-31, -26,8,-5, 0,5, -.062,.213,.384, -7,60,8, .02],
 [13, .022,.865,-.061,-38, -37,6,-4, 0,3, -.096,.38,.409, -6,91,4, .03],
 [19, .047,.882,-.024,-42, -39,3,-2, -1,0, -.094,.615,.388, 3,130,6, .04],
 [23, .061,.889,.015,-40, -35,0,1, 0,1, -.075,.868,.226, 6,177,10, .06],
 [28, .067,.879,.043,-34, -30,-2,3, 0,4, -.074,.994,-.044, 6,232,4, .03],
 // Gather, drive, plant, then catch the weight without a second dip.
 [30, .068,.873,.071,-30, -29,0,3, 1,6, -.072,.998,-.088, 7,243,3,.025],
 [31, .064,.859,.109,-26, -26,3,3, 0,7, -.068,1,-.073, 6,244,2,.05],
 [33, .04,.828,.216,-10, -15,11,1, 0,10, -.056,.973,.081, 4,220,1,.115],
 [35, -.009,.802,.331,9, 0,19,-1, 0,13, -.035,.843,.391, 2,163,0,.19],
 [36.5, -.05,.786,.407,20, 12,26,-3, 1,16, .002,.603,.61, 1,99,0,.28],
 [38, -.083,.759,.465,26, 23,35,-5, 3,22, .068,.267,.702, 4,22,0,.39],
 [39.5, -.097,.731,.5,28, 30,42,-6, 6,32, .141,.035,.644, 11,-27,0,.47],
 [41.5, -.101,.718,.517,27, 32,45,-6, 8,39, .176,-.019,.589, 15,-37,0,.45],
 [45, -.093,.729,.511,25, 30,42,-6, 7,32, .169,-.006,.596, 14,-36,0,.28],
 [52, -.085,.735,.501,23, 28,40,-6, 5,26, .161,.001,.603, 13,-36,0,.08],
 [58, -.077,.739,.493,21, 26,39,-6, 4,22, .145,.001,.598, 12,-36,0,.03],
 [64, -.048,.751,.466,19, 23,37,-6, 3,17, .121,-.007,.584, 10,-36,0,.045],
 [70, .002,.796,.395,12, 23,28,-5, 1,12, .108,.027,.577, 9,-36,0,.025],
 [77, .066,.838,.246,-5, 8,19,-2, 0,8, .047,.083,.549, 3,-23,1,.02],
 [82, .084,.858,.149,-19, -8,13,-1, 0,6, .011,.138,.509, 0,-3,4,.07],
 [90, .018,.844,.018,-30, -23,5,-4, 0,2, -.047,.239,.408, -4,47,6,.12],
 [96, -.007,.872,-.008,-28, -20,4,-3, 0,2, -.044,.236,.395, -3,58,5,.035],
 [104,...guard.slice(1)]]
const pair=[guard,
 [4, .007,.847,-.019,-31, -28,8,-4, -1,4, -.061,.259,.403, -6,70,5,.01],
 [8, .058,.855,.048,-35, -41,6,-1, -2,2, -.193,.569,.335, -12,123,15,.04],
 [12, .087,.824,.147,-26, -37,11,4, -2,5, -.212,.833,.233, -16,169,14,.07],
 [13, .069,.798,.237,-5, -29,14,3, 0,6, -.182,.798,.321, -15,158,12,.14],
 [14.5, .023,.806,.343,14, -5,17,-1, 0,8, -.133,.632,.555, -10,110,10,.24],
 [16, -.044,.79,.445,27, 18,23,-4, 4,13, .009,.298,.721, -2,17,8,.32],
 [17.5, -.092,.737,.506,33, 36,32,-7, 9,22, .225,.073,.561, 19,-30,4,.4],
 [20, -.116,.714,.533,33, 43,37,-8, 12,30, .303,.014,.453, 32,-39,0,.39],
 [23, -.111,.734,.524,29, 40,34,-7, 11,23, .286,.035,.453, 30,-39,0,.23],
 // Recover the hilt first. Turn the edge, open the receiving foot and
 // bring the hands to the hip while the back knee takes the load.
 [26, -.097,.756,.498,19, 24,25,-5, 13,14, .143,.145,.48, 19,-37,-10,.135],
 [29, -.106,.771,.48,5, 2,17,-2, 29,4, -.023,.241,.48, 1,-30,-41,.105],
 [32, -.129,.751,.491,-8, -18,16,2, 36,1, -.212,.274,.426, -30,-22,-78,.198],
 [35, -.16,.698,.512,-11, -34,19,6, 36,1, -.343,.178,.309, -55,-22,-86,.228],
 [38, -.163,.647,.522,1, -31,25,8, 41,0, -.362,.113,.31, -63,-29,-69,.197],
 // The lead sole plants before the push. Hips unwind with the hands
 // still back. Then the rear heel turns and the edge accelerates.
 [40, -.117,.633,.493,27, -15,27,9, 57,-2, -.28,.11,.335, -58,-32,-57,.166],
 [42, -.009,.696,.422,64, 20,21,7, 80,-3, -.062,.148,.49, -34,-34,-54,.19],
 [43, .061,.756,.365,84, 49,15,5, 96,-4, .178,.235,.554, -10,-30,-54,.25],
 [44, .119,.805,.314,101, 82,9,1, 110,-6, .459,.378,.406, 26,-16,-54,.33],
 [45, .151,.825,.28,111, 112,4,-4, 120,-9, .59,.547,.036, 74,14,-53,.41],
 [46, .168,.823,.261,116, 132,1,-8, 127,-12, .495,.697,-.25, 119,42,-54,.5],
 [47.6, .185,.797,.249,119, 149,2,-10, 133,-11, .298,.774,-.41, 154,55,-58,.59],
 [51, .187,.769,.241,118, 152,7,-8, 133,-6, .25,.746,-.445, 159,52,-60,.46],
 [55, .172,.785,.254,113, 143,7,-5, 126,-4, .32,.715,-.424, 148,48,-58,.21],
 [59, .15,.809,.255,103, 130,7,-3, 104,0, .402,.57,-.379, 138,29,-60,.075],
 [63, .13,.823,.279,89, 110,7,-2, 75,3, .471,.389,-.256, 132,0,-63,.065],
 [66, .129,.851,.285,75, 91,7,0, 49,4, .461,.279,-.087, 114,-24,-67,.11],
 [70, .094,.863,.219,41, 51,8,2, 13,5, .302,.163,.275, 75,-34,-41,.19],
 [75, .071,.852,.134,4, 9,9,0, 0,5, .067,.13,.466, 24,-17,-10,.24],
 [81, .008,.84,.017,-26, -21,6,-4, -2,3, -.047,.217,.432, -2,34,5,.17],
 [87, -.008,.874,-.011,-30, -23,4,-4, 0,2, -.055,.238,.387, -5,58,6,.07],
 [95,...guard.slice(1)]]
export const tracks={heavy,pair}
export const length=m=>tracks[m].at(-1)[0]
// Shape-preserving cubic tangents keep the planted intervals and tip reversals flat.
// All the keys are fixed. Cache the slopes once instead of finding them
// again for every sample of the quicker cuts, cape and edge trace.
const slopes=new Map(Object.values(tracks).map(keys=>[keys,keys.map((q,j)=>q.map((_,k)=>{
 if(!j||j===keys.length-1)return 0
 const p=keys[j-1],r=keys[j+1],u=(q[k]-p[k])/(q[0]-p[0]),w=(r[k]-q[k])/(r[0]-q[0])
 return u*w<=0?0:2*u*w/(u+w)
}))]))
// Match acceleration as well as velocity through the drive. Solve the
// cubic spline once, retaining the original entry and recovery velocities.
function continuousSwing(first,last){
 const d=slopes.get(heavy),lo=heavy.findIndex(q=>q[0]===first),hi=heavy.findIndex(q=>q[0]===last)
 for(let k=1;k<heavy[0].length;k++){
  const upper=[],rhs=[]
  upper[lo]=0;rhs[lo]=d[lo][k]
  for(let j=lo+1;j<hi;j++){
   const a=heavy[j-1],b=heavy[j],c=heavy[j+1],h=b[0]-a[0],g=c[0]-b[0]
   const diag=2*(g+h)-g*upper[j-1]
   upper[j]=h/diag
   rhs[j]=(3*(g*(b[k]-a[k])/h+h*(c[k]-b[k])/g)-g*rhs[j-1])/diag
  }
  for(let j=hi-1;j>lo;j--)d[j][k]=rhs[j]-upper[j]*d[j+1][k]
 }
}
continuousSwing(28,45)
function sample(keys,f){
 let i=1
 while(i<keys.length-1&&keys[i][0]<f)i++
 const a=keys[i-1],b=keys[i],d=b[0]-a[0],t=Math.max(0,Math.min(1,(f-a[0])/d))
 const slope=slopes.get(keys),left=slope[i-1],right=slope[i]
 return a.map((x,k)=>x+(b[k]-x)*t*t*(3-2*t)+d*t*(1-t)*((1-t)*left[k]-t*right[k]))
}
export function historyAt(move,f){
 const q=sample(tracks[move],f)
 return {x:q[1],z:q[3],h:q[4],c:q[5],flare:q[16]}
}
export function pose(move,f,breath=0){
 const [_,x,y,z,h,c,b,r,g,n,l,u,w,az,el,roll,flare]=sample(tracks[move],f)
 const root=v(x,y+.004*breath,z),base=rot(h,b*.23,r*.34),plate=rot(c,b-.8*breath,r),face=rot(g,n-.45*breath,r*.39)
 const belt=at(root,base,waist.clone().sub(pelvis)),chin=at(belt,plate,neck.clone().sub(waist))
 const grip=root.clone().add(v(l,u+.009*breath,w)),blade=rot(az,90-el).multiply(rot(90+roll))
 return {root,base,plate,face,belt,chin,grip,blade,flare,c,h,b,az,el}
}
// The generated sole curves up at the toe. Support samples in millimetres,
// measured from the ankle, keep the tread on the floor as the heel rises.
const tread=[[-61,0],[8,1.78],[95,4.68],[110,5.36],[124,6.6],[133,7.62],[147,9.68],[162,12.49],[171,14.97],[178,17.26],[186,20.44],[192,24.35]]
export function step(move,f,s){
 const pair=move==='pair',right=s<0
 let x=s*.135,z=right?-.231:.179,yaw=right?-44:4,lift=0,heel=0
 if(right){
  const a=smooth(pair?8:29,pair?15.5:37.6,f),b=smooth(pair?65:71,pair?81:89,f)
  const k=a-b
  x-=(pair?.012:.059)*k;z+=(pair?.817:.905)*k;yaw+=(pair?73:47)*k
  lift=.108*Math.sin(Math.PI*k)
  heel=19*Math.sin(Math.PI*k)*(1-k)
  if(pair){
   const turn=smooth(38,46,f)-smooth(60,75,f)
   yaw+=55*turn;heel+=41*turn+6*(smooth(40,45,f)-smooth(48,55,f))
  }
 }else if(pair){
  const turn=smooth(30,38,f)-smooth(65,77,f)
  const open=smooth(38,46,f)-smooth(61,69,f)
  yaw+=64*turn+44*open
  // Replant wider. Translate only while the foot is clear of the floor.
  x+=.106*turn;z-=.019*turn
  lift=.068*Math.sin(Math.PI*turn)
  heel=-6*Math.sin(Math.PI*turn)-5*Math.sin(Math.PI*open)
 }else{
  const turn=smooth(32,39,f)-smooth(68,82,f)
  yaw+=31*turn;heel=-6*Math.sin(Math.PI*turn)
 }
 // Rotate the boot about the ball while the heel comes up.
 const q=rot(yaw,heel),pivot=v(0,-.095,right?.161:-.062)
 const p=v(x,.095+lift,z)
 if(!right){
  p.add(pivot.clone().applyQuaternion(rot(4))).sub(pivot.applyQuaternion(q))
 }else if(pair){
  const initial=yaw-55*(smooth(38,46,f)-smooth(60,75,f))
  p.add(pivot.clone().applyQuaternion(rot(initial))).sub(pivot.applyQuaternion(q))
 }
 const t=heel*Math.PI/180
 p.y=lift+Math.max(...tread.map(([z,h])=>((95-h)*Math.cos(t)+z*Math.sin(t))*.001))
 return {p,q}
}
