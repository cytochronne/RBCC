import{b as Me,c as Te,d as Pe,e as jt}from"./chunk-IILMPWWA.js";import{$ as ct,A as V,B as Kt,C as u,F as bt,H as rt,I as kt,Ia as _e,J as de,K as Rt,La as ge,Ma as be,Oa as we,Q as Gt,Ra as Et,S as Ut,Sa as xe,Ta as qt,U as Xt,Ua as Se,V as ue,Va as ve,Wa as Mt,Xa as Tt,Ya as Ee,Z as pe,a as Q,b as et,c as he,fa as Ct,sa as fe,wa as me,xa as ye,z as gt}from"./chunk-3WNQZKAI.js";import{B as vt,e as ce,z as _t}from"./chunk-VJCCQHME.js";import"./chunk-EK7ODJWE.js";var De={type:"change"},$t={type:"start"},Le={type:"end"},Nt=new de,Ae=new Ct,Ie=Math.cos(70*gt.DEG2RAD),z=new u,Z=2*Math.PI,b={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qt=1e-6,Bt=class extends ve{constructor(t,e=null){super(t,e),this.state=b.NONE,this.target=new u,this.cursor=new u,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Q.ROTATE,MIDDLE:Q.DOLLY,RIGHT:Q.PAN},this.touches={ONE:et.ROTATE,TWO:et.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new u,this._lastQuaternion=new Kt,this._lastTargetPosition=new u,this._quat=new Kt().setFromUnitVectors(t.up,new u(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qt,this._sphericalDelta=new qt,this._scale=1,this._panOffset=new u,this._rotateStart=new V,this._rotateEnd=new V,this._rotateDelta=new V,this._panStart=new V,this._panEnd=new V,this._panDelta=new V,this._dollyStart=new V,this._dollyEnd=new V,this._dollyDelta=new V,this._dollyDirection=new u,this._mouse=new V,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=He.bind(this),this._onPointerDown=Ve.bind(this),this._onPointerUp=Fe.bind(this),this._onContextMenu=qe.bind(this),this._onMouseWheel=Ze.bind(this),this._onKeyDown=Ke.bind(this),this._onTouchStart=Ge.bind(this),this._onTouchMove=Xe.bind(this),this._onMouseDown=We.bind(this),this._onMouseMove=Ye.bind(this),this._interceptControlDown=Qe.bind(this),this._interceptControlUp=$e.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(De),this.update(),this.state=b.NONE}update(t=null){let e=this.object.position;z.copy(e).sub(this.target),z.applyQuaternion(this._quat),this._spherical.setFromVector3(z),this.autoRotate&&this.state===b.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=Z:n>Math.PI&&(n-=Z),a<-Math.PI?a+=Z:a>Math.PI&&(a-=Z),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let h=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let p=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),h=p!=this._spherical.radius}if(z.setFromSpherical(this._spherical),z.applyQuaternion(this._quatInverse),e.copy(this.target).add(z),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let p=null;if(this.object.isPerspectiveCamera){let c=z.length();p=this._clampDistance(c*this._scale);let f=c-p;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),h=!!f}else if(this.object.isOrthographicCamera){let c=new u(this._mouse.x,this._mouse.y,0);c.unproject(this.object);let f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),h=f!==this.object.zoom;let y=new u(this._mouse.x,this._mouse.y,0);y.unproject(this.object),this.object.position.sub(y).add(c),this.object.updateMatrixWorld(),p=z.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;p!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(p).add(this.object.position):(Nt.origin.copy(this.object.position),Nt.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nt.direction))<Ie?this.object.lookAt(this.target):(Ae.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nt.intersectPlane(Ae,this.target))))}else if(this.object.isOrthographicCamera){let p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),p!==this.object.zoom&&(this.object.updateProjectionMatrix(),h=!0)}return this._scale=1,this._performCursorZoom=!1,h||this._lastPosition.distanceToSquared(this.object.position)>Qt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qt||this._lastTargetPosition.distanceToSquared(this.target)>Qt?(this.dispatchEvent(De),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Z/60*this.autoRotateSpeed*t:Z/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){z.setFromMatrixColumn(e,0),z.multiplyScalar(-t),this._panOffset.add(z)}_panUp(t,e){this.screenSpacePanning===!0?z.setFromMatrixColumn(e,1):(z.setFromMatrixColumn(e,0),z.crossVectors(this.object.up,z)),z.multiplyScalar(t),this._panOffset.add(z)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;z.copy(a).sub(this.target);let h=z.length();h*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*h/n.clientHeight,this.object.matrix),this._panUp(2*e*h/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),a=t-n.left,h=e-n.top,p=n.width,c=n.height;this._mouse.x=a/p*2-1,this._mouse.y=-(h/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Z*this._rotateDelta.x/e.clientHeight),this._rotateUp(Z*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panStart.set(n,a)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,h=Math.sqrt(n*n+a*a);this._dollyStart.set(0,h)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),h=.5*(t.pageY+n.y);this._rotateEnd.set(a,h)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Z*this._rotateDelta.x/e.clientHeight),this._rotateUp(Z*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,h=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,h),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let p=(t.pageX+e.x)*.5,c=(t.pageY+e.y)*.5;this._updateZoomParameters(p,c)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new V,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ve(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function He(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Fe(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Le),this.state=b.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function We(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Q.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=b.DOLLY;break;case Q.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=b.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=b.ROTATE}break;case Q.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=b.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=b.PAN}break;default:this.state=b.NONE}this.state!==b.NONE&&this.dispatchEvent($t)}function Ye(i){switch(this.state){case b.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case b.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case b.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ze(i){this.enabled===!1||this.enableZoom===!1||this.state!==b.NONE||(i.preventDefault(),this.dispatchEvent($t),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Le))}function Ke(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ge(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case et.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=b.TOUCH_ROTATE;break;case et.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=b.TOUCH_PAN;break;default:this.state=b.NONE}break;case 2:switch(this.touches.TWO){case et.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=b.TOUCH_DOLLY_PAN;break;case et.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=b.TOUCH_DOLLY_ROTATE;break;default:this.state=b.NONE}break;default:this.state=b.NONE}this.state!==b.NONE&&this.dispatchEvent($t)}function Xe(i){switch(this._trackPointer(i),this.state){case b.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case b.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case b.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case b.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=b.NONE}}function qe(i){this.enabled!==!1&&i.preventDefault()}function Qe(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $e(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Je=new Set(["taxi42","taxi48","secD2","secI2","screen44","screen46","sky-stage"]),ti={train:100,parking:100,taxi:100,bus:99,security:98,gate:97,screen:95,wheelchair:94,carousel:93,checkin:92,lift:90,info:88,escalator:87,family:86,wc:85,cafe:84,access:83,food:82,lounge:81,trolley:93,shop:79,walkway:78,door:77};function ei({a:i,b:t},{x:e,y:n,w:a,h}){let p=t.x-i.x,c=t.y-i.y;return Math.abs(e-(i.x+t.x)/2)<=a+Math.abs(p)/2&&Math.abs(n-(i.y+t.y)/2)<=h+Math.abs(c)/2&&Math.abs(p*(n-i.y)-c*(e-i.x))<=Math.abs(p)*h+Math.abs(c)*a}function Jt(i){return i.kind==="wheelchair"||i.kind==="trolley"}function Oe(i){let t=document.createElementNS("http://www.w3.org/2000/svg","svg"),e=document.createElementNS(t.namespaceURI,"use");return e.setAttribute("href","#terminal-"+i),t.setAttribute("aria-hidden","true"),t.append(e),t}function ze(i,t,e){let n=document.createElement("canvas").getContext("2d");n.font='650 12px "PingFang SC", "Microsoft YaHei", system-ui, sans-serif';let a=o=>Math.ceil(n.measureText(vt(o)).width),h=t.t2.points.filter(o=>o.f===t.floor),p=new Map,c=[],f=[],y=o=>(ti[o.kind]??70)+(o.ref===t.gate||Je.has(o.id)?10:0)-(o.id.startsWith("parking-access")?12:0);for(let o of h.sort((r,l)=>y(l)-y(r))){let r="poi:"+o.id;if(p.set(r,o),["wait","board","duty"].includes(o.kind))continue;let l=new u(o.x,0,o.z),D=o.group?.length===1&&(o.kind==="checkin"||o.kind==="bag");if(D&&(f.push({point:l,id:r,desk:!0,title:o.name,name:o.id,width:a(o.id)+12}),!o.label))continue;let S=o.kind==="security"?o.name:o.label??o.name;c.push({point:l,id:r,title:o.name,name:S,kind:D?"checkin":o.kind,width:a(S)+37})}let m=c.filter(Jt),_=f.map(o=>({item:o,d:0}));function w(o,r){o.title=vt(r.title),(r.kind||r.desk)&&o.setAttribute("aria-label",_t("\u67E5\u770B","Show ")+vt(r.title)),r.count!==void 0?o.dataset.count=String(r.count):delete o.dataset.count,o.lastElementChild.textContent=vt(r.name)}function P(o){let{id:r,kind:l,desk:D}=o,S=document.createElement(r?"button":"span");return r&&(S.setAttribute("type","button"),S.onclick=()=>e(r)),S.className=l||D?"scene-poi":"scene-pin route-pin",(l||D)&&(S.dataset.kind=D?"counter":l,l&&S.append(Oe(l)),W.has(r)&&S.classList.add("poi-selected")),S.append(document.createElement("span")),w(S,o),i.append(S),S}let W=new Set,Y=[],st=m,k="",R,H=[],F=[],g=new Set,B;function Pt(o){if(o===R)return!1;R=o;let r=JSON.stringify(o);if(r===k)return!1;k=r;for(let l of Y)l.tag?.remove();return W=new Set(o.map(l=>l.id??"")),Y=[...o].sort((l,D)=>(D.priority??0)-(l.priority??0)).map(l=>{let D=p.get(l.id??"")?.kind;return{point:new u().fromArray(l.point),id:l.id,priority:l.priority,kind:D,title:l.name,name:l.name,width:a(l.name)+(D?40:22)}}),st=[...m,...Y.filter(Jt)],!0}function Wt({pins:o,lines:r,equipment:l,traveler:D},S){if(S){H.length=F.length=0;for(let E of r){let M;for(let U of E){let X=new u;H.push({world:new u().fromArray(U),pixel:X}),M&&F.push({a:M,b:X}),M=X}}}let K=Pt(o);for(let E of st){let M=p.get(E.id),U=Te(l,M.id);if(E.count===U)continue;let X=M.kind==="wheelchair";if(E.count=U,U===void 0)E.name=M.label??M.name,E.title=M.name;else{let ht=U+(X?" \u53F0":" \u8F86");E.name=(X?"\u8F6E\u6905":"\u884C\u674E\u8F66")+" \xB7 "+ht,E.title=M.name+" \xB7 \u53EF\u7528 "+ht}E.width=a(E.name)+37,E.tag&&w(E.tag,E),K=!0}let I=D?l?.carrying:void 0;return I!==B?.dataset.kind&&(B?.remove(),B=void 0,I&&(B=document.createElement("span"),B.className="scene-carrying",B.dataset.kind=I,B.setAttribute("role","img"),B.setAttribute("aria-label",I==="wheelchair"?_t("\u6B63\u5728\u4F7F\u7528\u8F6E\u6905","Wheelchair in use"):_t("\u6B63\u5728\u4F7F\u7528\u884C\u674E\u8F66","Trolley in use")),B.append(Oe(I)),i.append(B)),K=!0),K}let Yt=new u;function Dt(o,r,l,D){let S=d=>{let x=Yt.copy(d).project(o);return x.set((1+x.x)*r/2,(1-x.y)*l/2,0)};for(let{pixel:d,world:x}of H)d.copy(S(x));let K=new Set,I=[];if(D){let{x:d,y:x}=S(D);if(I.push({x:d,y:x,w:10,h:10}),B){let L=Math.max(27,o.zoom*2.6),A=d+L+14>r?-1:1,O=Math.round(d+A*L);B.hidden=d<0||d>r||x<0||x>l,B.style.transform=`translate(${O-12}px,${Math.round(x)-12}px)`,I.push({x:O,y:x,w:12,h:12})}}r<631&&I.push({x:76,y:l-66,w:76,h:12}),r<360&&I.push({x:65,y:73,w:65,h:18});let E=r<631?48:55,M=o.zoom>=10,U=o.zoom<4,X=new Map,ht=Math.max(5,Math.ceil(r*l/(F.length?63e3:49e3))),dt=(d,x)=>{let{x:L,y:A}=S(d.point);if(L<0||L>r||A<E||A>l-48)return!1;let O=Math.min(d.width,r*.62)/2,G=d.desk?10:13,At=Math.min(r-O-5,Math.max(O+5,L)),Lt=x?3:d.desk?2:11,Ot=Jt(d)?Math.max(17,7.6*o.zoom):d.desk?2:d.kind==="checkin"?28:x?14:9,xt=[{x:At,y:A-G-Ot,w:O,h:G}];x&&xt.push({x:At,y:A+G+14,w:O,h:G},{x:L-O-14,y:A,w:O,h:G},{x:L+O+14,y:A,w:O,h:G});let yt=xt.filter(q=>q.y-G>=E&&q.y+G<=l-54&&q.x-O>=5&&q.x+O<=r-5&&!I.some(at=>Math.abs(at.x-q.x)<O+at.w+Lt&&Math.abs(at.y-q.y)<G+at.h+Lt)),ut=yt.find(q=>!F.some(at=>ei(at,{...q,w:O+6,h:G+6})))??((d.priority??0)>1?yt[0]:void 0);if(!ut)return!1;let pt=d.tag??=P(d);return pt.hidden=!1,pt.style.width=Math.ceil(2*O)+"px",pt.style.transform=`translate(${Math.round(ut.x-O)}px,${Math.round(ut.y-G)}px)`,I.push(ut),K.add(d),!0};for(let d of Y)dt(d,!0);let lt=K.size+ht;if(M){for(let d of _){let{x,y:L}=S(d.item.point);d.d=Math.abs(x-r/2)+Math.abs(L-l/2)}_.sort((d,x)=>d.d-x.d);for(let{item:d}of _){if(K.size>=lt*2)break;W.has(d.id)||dt(d,!1)}}let tt=r<600||l<420;for(let d of c){if(K.size>=lt)break;if(W.has(d.id)||M&&d.kind==="checkin")continue;let x=d.kind,L=X.get(x)??0,A=x==="gate"?Math.ceil(ht/3):tt?1:U?2:5;U&&x==="checkin"&&(!tt&&!["D \u5C9B","H \u5C9B","L \u5C9B","P \u5C9B"].includes(d.name)||tt&&d.name!=="H \u5C9B")||(x==="checkin"||L<A)&&dt(d,!1)&&X.set(x,L+1)}for(let d of g)K.has(d)||(d.tag.hidden=!0);g=K}return{update:Wt,draw:Dt}}Mt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new V(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Tt.line={uniforms:Xt.merge([Mt.common,Mt.fog,Mt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var wt=class extends ue{constructor(t){super({type:"LineMaterial",uniforms:Xt.clone(Tt.line.uniforms),vertexShader:Tt.line.vertexShader,fragmentShader:Tt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var ke=new rt,It=new u,ft=class extends we{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Gt(t,3)),this.setAttribute("uv",new Gt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Et(e,6,1);return this.setAttribute("instanceStart",new ct(n,3,0)),this.setAttribute("instanceEnd",new ct(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Et(e,6,1);return this.setAttribute("instanceColorStart",new ct(n,3,0)),this.setAttribute("instanceColorEnd",new ct(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new me(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rt);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),ke.setFromBufferAttribute(e),this.boundingBox.union(ke))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kt),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let a=0;for(let h=0,p=t.count;h<p;h++)It.fromBufferAttribute(t,h),a=Math.max(a,n.distanceToSquared(It)),It.fromBufferAttribute(e,h),a=Math.max(a,n.distanceToSquared(It));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};var te=new bt,Re=new u,Ue=new u,C=new bt,j=new bt,it=new bt,ee=new u,ie=new Rt,N=new Se,Ce=new u,Vt=new rt,Ht=new kt,nt=new bt,ot,mt;function je(i,t,e){return nt.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),nt.multiplyScalar(1/nt.w),nt.x=mt/e.width,nt.y=mt/e.height,nt.applyMatrix4(i.projectionMatrixInverse),nt.multiplyScalar(1/nt.w),Math.abs(Math.max(nt.x,nt.y))}function ii(i,t){let e=i.matrixWorld,n=i.geometry,a=n.attributes.instanceStart,h=n.attributes.instanceEnd,p=Math.min(n.instanceCount,a.count);for(let c=0,f=p;c<f;c++){N.start.fromBufferAttribute(a,c),N.end.fromBufferAttribute(h,c),N.applyMatrix4(e);let y=new u,m=new u;ot.distanceSqToSegment(N.start,N.end,m,y),m.distanceTo(y)<mt*.5&&t.push({point:m,pointOnLine:y,distance:ot.origin.distanceTo(m),object:i,face:null,faceIndex:c,uv:null,uv1:null})}}function ni(i,t,e){let n=t.projectionMatrix,h=i.material.resolution,p=i.matrixWorld,c=i.geometry,f=c.attributes.instanceStart,y=c.attributes.instanceEnd,m=Math.min(c.instanceCount,f.count),_=-t.near;ot.at(1,it),it.w=1,it.applyMatrix4(t.matrixWorldInverse),it.applyMatrix4(n),it.multiplyScalar(1/it.w),it.x*=h.x/2,it.y*=h.y/2,it.z=0,ee.copy(it),ie.multiplyMatrices(t.matrixWorldInverse,p);for(let w=0,P=m;w<P;w++){if(C.fromBufferAttribute(f,w),j.fromBufferAttribute(y,w),C.w=1,j.w=1,C.applyMatrix4(ie),j.applyMatrix4(ie),C.z>_&&j.z>_)continue;if(C.z>_){let H=C.z-j.z,F=(C.z-_)/H;C.lerp(j,F)}else if(j.z>_){let H=j.z-C.z,F=(j.z-_)/H;j.lerp(C,F)}C.applyMatrix4(n),j.applyMatrix4(n),C.multiplyScalar(1/C.w),j.multiplyScalar(1/j.w),C.x*=h.x/2,C.y*=h.y/2,j.x*=h.x/2,j.y*=h.y/2,N.start.copy(C),N.start.z=0,N.end.copy(j),N.end.z=0;let Y=N.closestPointToPointParameter(ee,!0);N.at(Y,Ce);let st=gt.lerp(C.z,j.z,Y),k=st>=-1&&st<=1,R=ee.distanceTo(Ce)<mt*.5;if(k&&R){N.start.fromBufferAttribute(f,w),N.end.fromBufferAttribute(y,w),N.start.applyMatrix4(p),N.end.applyMatrix4(p);let H=new u,F=new u;ot.distanceSqToSegment(N.start,N.end,F,H),e.push({point:F,pointOnLine:H,distance:ot.origin.distanceTo(F),object:i,face:null,faceIndex:w,uv:null,uv1:null})}}}var Ft=class extends Ut{constructor(t=new ft,e=new wt({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,a=new Float32Array(2*e.count);for(let p=0,c=0,f=e.count;p<f;p++,c+=2)Re.fromBufferAttribute(e,p),Ue.fromBufferAttribute(n,p),a[c]=c===0?0:a[c-1],a[c+1]=a[c]+Re.distanceTo(Ue);let h=new Et(a,2,1);return t.setAttribute("instanceDistanceStart",new ct(h,1,0)),t.setAttribute("instanceDistanceEnd",new ct(h,1,1)),this}raycast(t,e){let n=this.material.worldUnits,a=t.camera;a===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let h=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ot=t.ray;let p=this.matrixWorld,c=this.geometry,f=this.material;mt=f.linewidth+h,c.boundingSphere===null&&c.computeBoundingSphere(),Ht.copy(c.boundingSphere).applyMatrix4(p);let y;if(n)y=mt*.5;else{let _=Math.max(a.near,Ht.distanceToPoint(ot.origin));y=je(a,_,f.resolution)}if(Ht.radius+=y,ot.intersectsSphere(Ht)===!1)return;c.boundingBox===null&&c.computeBoundingBox(),Vt.copy(c.boundingBox).applyMatrix4(p);let m;if(n)m=mt*.5;else{let _=Math.max(a.near,Vt.distanceToPoint(ot.origin));m=je(a,_,f.resolution)}Vt.expandByScalar(m),ot.intersectsBox(Vt)!==!1&&(n?ii(this,e):ni(this,a,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(te),this.material.uniforms.resolution.value.set(te.z,te.w))}};function Ne(i,t=!1){let e=new Float32Array(6),n=new ft().setPositions(e);n.instanceCount=0;let a=[16777215,t?1464296:7972827].map((c,f)=>{let y=new Ft(n,new wt({color:c,linewidth:f?t?5:3.5:8,depthTest:!1,depthWrite:!1}));return y.frustumCulled=!1,y.renderOrder=(t?4:2)+f,i.add(y),y}),h=new rt;function p(c){let f=c.reduce((w,P)=>w+Math.max(0,P.length-1),0),y=!1;if(e.length<f*6){n.dispose(),e=new Float32Array(f*12),n=new ft().setPositions(e);for(let w of a)w.geometry=n;y=!0}let m=0;for(let w of c)for(let P=1;P<w.length;P++){let W=w[P-1],Y=w[P];if(!(W[0]===Y[0]&&W[1]===Y[1]&&W[2]===Y[2]))for(let st of[W,Y])for(let k=0;k<3;k++){let R=Math.fround(st[k]);e[m]!==R&&(y=!0),e[m++]=R}}if(!y&&n.instanceCount===m/6)return!1;n.instanceCount=m/6;let _=n.attributes.instanceStart;return _.data.needsUpdate=!0,h.setFromArray(e.subarray(0,m)),!0}return{bounds:h,update:p}}async function Ai(i,t,e,n,a,h,p){let c=Me(e.floor,e.t2,e.gate,[]),f=new rt().setFromObject(c),y=f.getCenter(new u),m=f.getSize(new u).length();if(n.aborted||!m||!Number.isFinite(m))throw jt(c),Error("Floor empty or cancelled");let _;try{_=new Ee({antialias:!0,alpha:!0})}catch(s){throw jt(c),s}let w=new pe,P=new be(16775143,1.86);w.add(c,new _e(16383231,12638714,1.69),P);{_.shadowMap.enabled=!0,_.shadowMap.type=he,_.shadowMap.autoUpdate=!1,_.shadowMap.needsUpdate=!0,P.castShadow=!0;let s=m*.56;P.target.position.copy(y),w.add(P.target),P.position.set(-240,525,230).add(y),Object.assign(P.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:1100}),P.shadow.camera.updateProjectionMatrix();let v=i.clientWidth<640?1024:2048;P.shadow.mapSize.set(v,v),P.shadow.bias=-12e-5,P.shadow.normalBias=.1;let T=new Ut(new fe(m*1.5,m*1.5),new ye({color:3562633,opacity:.24}));T.rotation.x=-Math.PI/2,T.position.set(y.x,f.min.y-5,y.z),T.receiveShadow=!0,w.add(T)}let W=Ne(w),Y=Ne(w,!0),st=Pe(w,e),k=new u;t.hidden=!0;let R=_.domElement;R.tabIndex=0,R.setAttribute("aria-label","3D terminal. Drag to orbit, right-drag or use arrow keys to pan. Scroll or use + and \u2212 to zoom.");let H=document.createElement("div");H.className="scene-labels",i.append(R,H);let F=ze(H,e,a),g=new ge(-1,1,1,-1,.01,m*10),B=new xe,Pt=new V,Wt=new Ct(new u(0,1,0)),Yt=new u,Dt=new u(.16,1.14,1).normalize();g.position.copy(y).addScaledVector(Dt,m*3);let o=new Bt(g,R);o.target.copy(y),o.cursor.copy(y),o.maxTargetRadius=m*.85,o.minPolarAngle=1e-4,o.maxPolarAngle=1.36,o.rotateSpeed=.6,o.zoomToCursor=!0,o.screenSpacePanning=!1,o.keyPanSpeed=28,o.listenToKeyEvents(R),o.update();let r=0,l=0,D=0,S=!1,K=!1,I=!1,E=!1,M=f,U=null,X=1,ht=window.matchMedia("(prefers-reduced-motion: reduce)"),dt=new u,lt=new u,tt=0,d=!0;function x(){t.hidden||(dt.copy(k).project(g),t.style.transform="translate("+Math.round((1+dt.x)*r/2)+"px,"+Math.round((1-dt.y)*l/2)+"px)")}function L(){!S&&!D&&(D=requestAnimationFrame(O))}function A(){d=!0,L()}function O(s){if(D=0,!r||!l||S)return;let v=E&&!t.hidden?k:U;if(v){d=!0,lt.subVectors(v,o.target);let T=U?X-g.zoom:0,$=tt>0&&s>tt&&s-tt<170&&!ht.matches&&(lt.length()*g.zoom>.5||Math.abs(T)*m>.5),J=$?1-Math.exp(-(s-tt)/62):1;g.position.addScaledVector(lt,J),o.target.addScaledVector(lt,J),T&&(g.zoom+=T*J,g.updateProjectionMatrix()),$?L():U=null}tt=s,d&&_.render(w,g),x(),d=!1,F.draw(g,r,l,t.hidden?void 0:k)}function G(s){g.position.add(lt.subVectors(s,o.target)),o.target.copy(s),o.update(),A()}let At=ce(e.floor),Lt=c.userData.apron??[];function Ot(s){let v=g.quaternion.clone().invert();if(s!==f)return s.clone().applyMatrix4(new Rt().makeRotationFromQuaternion(v));let T=new rt,$=new u;for(let[J,zt]of At)T.expandByPoint($.set(J,s.min.y,zt).applyQuaternion(v)),T.expandByPoint($.set(J,s.max.y,zt).applyQuaternion(v));for(let{pos:[J,zt],radius:le}of Lt)$.set(J,3,zt).applyQuaternion(v),T.expandByPoint($.addScalar(le)),T.expandByPoint($.subScalar(2*le));return T}function xt(s,v=Ot(s)){let T=v.getSize(new u);return Math.min(Math.max(1,r-(s===f?34:82))/Math.max(m*.06,T.x),Math.max(1,l-(s===f?112:128))/Math.max(m*.06,T.y))}function yt(s){g.zoom=gt.clamp(s,o.minZoom,o.maxZoom),g.updateProjectionMatrix(),A()}function St(s){U=null,M=s;let v=Ot(s);G(v.getCenter(new u).applyQuaternion(g.quaternion)),yt(xt(s,v))}function ut(){r=i.clientWidth,l=i.clientHeight,!(!r||!l)&&(_.setPixelRatio(Math.min(window.devicePixelRatio,2)),_.setSize(r,l),g.left=-r/2,g.right=r/2,g.top=l/2,g.bottom=-l/2,g.setViewOffset(r,l,0,0,r,l),o.minZoom=Math.min(r,l)*.35/m,o.maxZoom=Math.max(22,Math.max(r,l)*12/m),M&&!M.isEmpty()?St(M):yt(g.zoom))}function pt(){E=!1,U=null,M=null,h()}function q(s){K=s;let v=s||I;o.mouseButtons.LEFT=v?Q.PAN:Q.ROTATE,o.mouseButtons.RIGHT=s&&!I?Q.ROTATE:Q.PAN,o.touches.ONE=v?et.PAN:et.ROTATE}function at(s){I=s,o.enableRotate=!s,q(K);let v=s?new u(0,1,1e-4):Dt;g.position.copy(o.target).addScaledVector(v,m*3),o.update(),M&&!M.isEmpty()&&St(M),A()}function ne(s){U=null,M=null,s?yt(g.zoom*s):(E=!1,q(!1),at(!1),St(f))}function oe(s){s.ctrlKey||s.metaKey||s.altKey||(s.key.startsWith("Arrow")&&pt(),["+","=","-"].includes(s.key)&&(s.preventDefault(),ne(s.key==="-"?1/1.3:1.3)))}function se(s){s.preventDefault(),S||p(_t("\u4E09\u7EF4\u753B\u9762\u5DF2\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u5F53\u524D\u697C\u5C42\u3002","The 3D view stopped. Reload this floor."))}let ae=new ResizeObserver(ut);ae.observe(i),o.addEventListener("change",A),o.addEventListener("start",pt),R.addEventListener("keydown",oe),R.addEventListener("webglcontextlost",se),ut();let Zt;function Be(s){let v=Zt?.lines!==s.lines&&W.update(s.lines);if(v&&A(),Zt?.highlighted!==s.highlighted&&Y.update([s.highlighted])&&A(),F.update(s,v)&&L(),Zt=s,s.traveler){let[T,$,J]=s.traveler;(t.hidden||k.x!==T||k.y!==$||k.z!==J)&&(t.hidden=!1,k.set(T,$,J),L())}else t.hidden||(t.hidden=!0,L());st(s.equipment,t.hidden?void 0:k)&&A()}function re(s){E=!1,M=null,tt=performance.now(),U=new u().fromArray(s),X=Math.min(o.maxZoom,Math.max(g.zoom,xt(f)*2.2,Math.min(13,Math.max(7,Math.min(r,l)/39)))),A()}return{update:Be,zoom:ne,pan:q,top:at,focus:re,ground(s,v){if(!r||!l)return;Pt.set(2*s/r-1,1-2*v/l),B.setFromCamera(Pt,g);let T=B.ray.intersectPlane(Wt,Yt);if(T)return[T.x,T.z]},mode(s){U=null,E=!1,s==="route"&&!W.bounds.isEmpty()&&St(W.bounds),s==="follow"&&!t.hidden&&(re(k.toArray()),E=!0)},dispose(){S||(S=!0,cancelAnimationFrame(D),ae.disconnect(),R.removeEventListener("webglcontextlost",se),R.removeEventListener("keydown",oe),o.removeEventListener("change",A),o.removeEventListener("start",pt),o.dispose(),P.dispose(),jt(w),_.dispose(),_.forceContextLoss(),R.remove(),H.remove(),t.hidden=!0)}}}export{Ai as mount};
