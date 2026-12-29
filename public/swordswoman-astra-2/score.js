import {v,rot,smooth,at,waist,neck,pelvis} from './model.js'
// Frames at 24 Hz, with the still lead-in trimmed. Distances in metres.
// frame | pelvis xyz, yaw | ribs yaw, bow, tilt | gaze yaw, nod |
// grip relative to pelvis | blade azimuth, elevation, edge roll | cape lift
const guard=[0, 0,.867,0,-27, -19,5,-3, 0,3, -.038,.225,.408, -3,55,5, 0]
const raised=[31, .064,.878,.056,-31, -29,1,3, 1,7, -.066,.991,-.094, 7,244,3, .01]
const heavy=[guard,
 [6, .002,.845,-.037,-31, -26,8,-5, 0,5, -.062,.213,.384, -7,60,8, .02],
 [13, .022,.865,-.061,-38, -37,6,-4, 0,3, -.096,.38,.409, -6,91,4, .03],
 [19, .047,.882,-.024,-42, -39,3,-2, -1,0, -.094,.615,.388, 3,130,6, .04],
 [23, .061,.889,.015,-40, -35,0,1, 0,1, -.075,.868,.226, 6,177,10, .06],
 [28, .067,.879,.043,-34, -30,-2,3, 0,4, -.074,.994,-.044, 6,232,4, .03],
 raised,
 // Push off before the hands move. The point stays behind the shoulder
 // until the stride has taken the hips through. Contact precedes the low.
 [32, .075,.842,.154,-11, -24,9,3, 0,11, -.065,.992,-.037, 6,234,2,.05],
 [34, .047,.797,.307,8, -7,20,0, 0,15, -.059,.963,.255, 3,190,2,.14],
 [36, -.026,.801,.404,23, 11,26,-3, 0,18, -.039,.702,.557, 0,123,0,.25],
 [37, -.066,.784,.42,27, 18,30,-4, 1,19, .014,.433,.724, 1,62,0,.32],
 [38, -.109,.738,.459,28, 23,38,-4, 2,25, .077,.172,.709, 4,-2,0,.41],
 [39, -.13,.705,.515,27, 25,47,-4, 3,36, .11,.029,.682, 8,-28,0,.51],
 [40.5, -.142,.665,.56,25, 25,56,-4, 6,48, .13,-.063,.637, 10,-32,0,.56],
 [42, -.139,.661,.568,24, 24,58,-4, 6,51, .142,-.071,.617, 12,-31,0,.50],
 [45, -.132,.68,.563,23, 23,54,-4, 4,43, .143,-.061,.618, 12,-32,0,.31],
 [52, -.125,.688,.555,22, 23,52,-5, 3,35, .138,-.053,.618, 12,-33,0,.08],
 [58, -.105,.697,.536,21, 22,49,-5, 2,27, .128,-.05,.607, 11,-33,0,.03],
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
 // Draw back low over the bent right knee. Set the left heel, drive up
 // and across it, then let the point overtake the guard in a single plane.
 [27, -.108,.743,.513,18, 20,29,-6, 9,11, .113,.098,.496, 9,-35,-8,.1],
 [31, -.142,.713,.522,3, -8,25,0, 13,5, -.121,.137,.452, -13,-31,-30,.04],
 [34, -.162,.688,.521,4, -24,23,4, 27,1, -.302,.151,.324, -32,-33,-51,.05],
 [36, -.151,.672,.514,18, -22,23,6, 45,-1, -.318,.151,.31, -39,-35,-54,.06],
 [38, -.082,.683,.484,44, 2,21,7, 68,-3, -.184,.168,.45, -37,-36,-55,.12],
 [40, .018,.724,.422,72, 39,16,6, 87,-4, .071,.223,.565, -16,-31,-56,.23],
 [41, .074,.755,.37,83, 65,13,3, 100,-5, .309,.31,.514, 9,-26,-55,.29],
 [42, .109,.795,.312,94, 87,10,1, 111,-7, .518,.424,.308, 43,-8,-54,.36],
 [43, .141,.827,.261,103, 108,8,-2, 118,-9, .583,.558,.006, 81,19,-53,.44],
 [44, .149,.818,.263,109, 125,6,-4, 123,-10, .524,.661,-.23, 113,39,-55,.5],
 [46, .151,.808,.245,114, 141,5,-6, 129,-9, .345,.733,-.378, 143,51,-58,.57],
 [49, .153,.796,.238,115, 146,7,-6, 131,-6, .296,.744,-.415, 152,53,-60,.49],
 [54, .154,.794,.246,113, 143,7,-5, 126,-4, .32,.715,-.424, 148,48,-58,.21],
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
  const a=smooth(pair?8:29,pair?15.5:37,f),b=smooth(pair?65:71,pair?81:89,f)
  const k=a-b
  x-=(pair?.012:.059)*k;z+=(pair?.817:.905)*k;yaw+=(pair?73:47)*k
  lift=.108*Math.sin(Math.PI*k)
  heel=19*Math.sin(Math.PI*k)*(1-k)
  if(pair){
   const turn=smooth(35,45,f)-smooth(60,75,f)
   yaw+=55*turn;heel+=41*turn
  }
 }else if(pair){
  const turn=smooth(26,38,f)-smooth(62,77,f)
  yaw+=108*turn
  heel=-10*Math.sin(Math.PI*turn)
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
  const initial=yaw-55*(smooth(35,45,f)-smooth(60,75,f))
  p.add(pivot.clone().applyQuaternion(rot(initial))).sub(pivot.applyQuaternion(q))
 }
 const t=heel*Math.PI/180
 p.y=lift+Math.max(...tread.map(([z,h])=>((95-h)*Math.cos(t)+z*Math.sin(t))*.001))
 return {p,q}
}
