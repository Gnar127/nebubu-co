// Both rigs use the same ear section. The front wall folds into a continuous
// concha while the back stays convex. A fillet rounds the tapered tip.
import * as T from 'three'
export function pinna(side,detail,coat,inside,round=false){
  const columns=detail?48:18,rows=detail?37:14
  const pts=[],ix=[],rgb=[],uv=[],shade=coat.clone()
  const {sin,cos,PI}=Math
  for(let row=0;row<=rows;row++){
    const h=sin((row/rows-.5)*3.138),r=Math.sqrt(1-h*h)
    for(let col=0;col<columns;col++){
      const a=col*2*PI/columns,across=sin(a)*r,forward=cos(a)*r
      const x=across*(1-(round?.09:.51)*h)+side*(round?.08:.52)*h
      const bowl=(across/.748)**2+((h-.074)/.76)**2
      const cavity=forward>0?Math.max(0,1-bowl):0
      const rim=forward>0?T.MathUtils.smoothstep(1.055-bowl,0,.39):0
      const depth=forward*(1-.28*h)*(forward<0?.97:1)-.868*cavity**1.52
      // The helix is swept gently back, including the outside edge.
      const z=depth-.205*h-.23*side*across-.12*h*h
      pts.push(x,h,z)
      const warmth=.55+.37*T.MathUtils.smoothstep(h,-.12,.75)-.184*cavity
      shade.copy(coat).lerp(inside,rim).multiplyScalar(1-rim*(1-warmth))
      rgb.push(shade.r,shade.g,shade.b)
      uv.push(rim,warmth)
      if(row){
        const j=row*columns+col,k=row*columns+(col+1)%columns
        ix.push(j-columns,k-columns,j,j,k-columns,k)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ix);g.computeVertexNormals();g.userData.surface=3
  return g
}
