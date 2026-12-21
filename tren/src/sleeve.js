import * as T from 'three'

// Short, local two-link sleeves. The hands can touch a fixed point on the glass
// or hold an object while the elbow folds, without changing the shared portraits.
export function sleeve(actor,side,color,mitten,parent=actor.body,glove=null){
  const arm=actor.arms[side<0?0:1],shoulder=arm.position
  arm.visible=false
  const wool=new T.MeshLambertMaterial({color})
  const trim=new T.MeshLambertMaterial({color:0x462927})
  const hand=new T.MeshLambertMaterial({color:glove??(mitten?0xf2d7ad:0xd59d77)})
  const part=(geometry,material)=>{
    const mesh=new T.Mesh(geometry,material)
    parent.add(mesh)
    return mesh
  }
  const upper=part(new T.CylinderGeometry(.059,.073,1,12),wool)
  const fore=part(new T.CylinderGeometry(.047,.061,1,12),wool)
  const elbow=part(new T.SphereGeometry(.063,12,8),wool)
  part(new T.SphereGeometry(.073,12,8),wool).position.copy(shoulder)
  const cuff=part(new T.CylinderGeometry(.052,.052,.044,12),trim)
  const palm=part(new T.SphereGeometry(1,12,8),hand)
  palm.scale.set(.043,.076,.029)
  const thumb=part(new T.SphereGeometry(1,10,6),hand)
  thumb.scale.set(.021,.04,.021)
  const direction=new T.Vector3(),bend=new T.Vector3(),axis=new T.Vector3()
  const link=(mesh,a,b)=>{
    mesh.position.lerpVectors(a,b,.5)
    mesh.scale.y=axis.subVectors(b,a).length()
    mesh.quaternion.setFromUnitVectors(T.Object3D.DEFAULT_UP,axis.normalize())
  }
  return (x,y,z,tilt=0,gripping=false)=>{
    palm.visible=thumb.visible=!gripping
    const tip=palm.position.set(x,y,z)
    palm.rotation.z=tilt
    thumb.position.set(-side*.039,-.018,0).applyQuaternion(palm.quaternion).add(tip)
    thumb.rotation.z=tilt+side*.48
    const half=direction.subVectors(tip,shoulder).length()*.5
    direction.normalize()
    bend.set(.36*side,-1,gripping ? .52 : -.3)
    bend.addScaledVector(direction,-direction.dot(bend)).setLength(Math.sqrt(Math.max(0,.291**2-half**2)))
    const mid=elbow.position.lerpVectors(shoulder,tip,.5).add(bend)
    link(upper,shoulder,mid)
    link(fore,mid,tip)
    cuff.position.copy(tip).addScaledVector(axis,-.072)
    cuff.quaternion.copy(fore.quaternion)
  }
}
