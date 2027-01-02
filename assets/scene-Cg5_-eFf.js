import{C as it,M as ge,G as K,S as we,r as ye,V as G,t as Ae,s as Et,u as Bt,v as q,x as Ln,y as ze,z as ct,A as cn,B as On,D as In,F as Cn,I as Dn,T as Ce,J as Un,K as Bn,L as Fn,N as Nn,O as Rn,Q as jn,R as Wn,U as Hn,W as kn,X as yt,Y as ve,Z as zt,_ as Gn,$ as Ft,a0 as Ee,a1 as Xt,a2 as Pe,a3 as Vn,a4 as Dt,a5 as St,a6 as Yn,a7 as Nt,a8 as ln,a9 as dn,aa as $t,ab as Qt,ac as Xn,ad as De,ae as qn,af as fn,ag as Ot,ah as qt,ai as Rt,aj as Te,ak as Ut,al as Kn,am as Zn,an as un,ao as pn,ap as hn,aq as $n,ar as Qn,as as Jn,at as to,au as eo,av as no,aw as Kt,ax as oo,ay as Tt,az as so,aA as Ue,aB as ao,aC as io,aD as ro,aE as be,aF as co,aG as lo,aH as Be,aI as fo,aJ as uo,aK as po,aL as ho,aM as Fe,aN as mo,aO as go,aP as wo,aQ as yo,aR as vo,aS as bo,aT as xo,aU as So}from"./index-DgQWuxDe.js";import{c as xe,f as Mo,a as _o,m as Ao,r as zo,b as mn,F as Eo,d as Po,D as Le,e as Se,s as gn,g as wn,l as yn,i as To,j as It,h as Lo,k as Oo,n as Io,t as Co,o as Do,p as Uo,q as Bo,u as Fo,v as No,w as Ro,x as jo,y as Wo}from"./viewmodel-D9MUfTxQ.js";import{m as vn}from"./GLTFLoader-DonQiLxT.js";const Ho=76,ko=67,Go=160,Ne=20,Vo=120,Yo=38,Xo=24;function bn(e,t){return!e||e.some(([o,s])=>t>=o&&t<s)}function Re(e,{player:t,track:o,gear:s,color:n,mark:a,alive:u,death:r}){const i=t.player_id,c=new it(n),l=new ge({color:c,roughness:.75}),g=new ge({color:c,emissive:c,emissiveIntensity:.55,depthTest:!1,depthWrite:!1}),m=new K,w=xe(l),p=xe(l,!0);m.add(w,p);const d=Mo(),h=a?new we(new ye({map:a,sizeAttenuation:!1,depthWrite:!1,fog:!1})):null,S=_o();e.add(m,d,S),h&&e.add(h);const x=s.shots.filter(F=>F.player_id===i),L=Ao({track:o,shots:x.map(F=>F.t_ms),zoomed:s.zoomed?.[i],reloads:zo(s,i)}),C=mn(),I=new G;let B=null,D=!1,W={delay:NaN,at:new Map};const V=new Ae(new G,Go),Y=r&&r.t_ms-1,$=F=>L(Y==null?F:Math.min(F,Y));function J(F){const H=$(F);return ot(H.now),B?.pose(H,Lo(s,i,F).item,r&&F>=r.t_ms?{clip:r.clip,ms:F-r.t_ms}:null),H}function ot(F){const{x:H,y:st,z:lt}=ct(F.position);m.position.set(H,st,lt),It(m,F.yaw)}function rt(F,H){return W.delay!==H&&(W={delay:H,at:new Map}),!W.at.has(F)&&B&&(J(F.t_ms-H),W.at.set(F,B.muzzle())),W.at.get(F)?.clone()??null}return{muzzle:rt,async load(F){const H=t.agent?await yn(t.agent,To(s,i),F,C).catch(()=>null):null;if(D)return H?.dispose();B=H,W={delay:NaN,at:new Map},H&&m.add(H.object)},draw({time:F,delayMs:H,xray:st,camera:lt,view:vt,height:pt,probes:bt}){const f=x.filter(O=>F>=O.t_ms&&F<O.t_ms+Eo).at(-1),v=f&&rt(f,H);d.visible=!!v,v&&(d.position.copy(v),d.scale.setScalar(45*Po(f.weapon)));const y=F-H,b=Et(o,Y==null?y:Math.min(y,Y));ot(b),V.center.copy(m.position);const A=!!r&&y>=r.t_ms,_=bn(u,y)&&!A,z=A&&y<r.t_ms+Le&&!st&&!!B?.canDie(r.clip);m.visible=(_||z)&&vt.intersectsSphere(V);const T=Bt.clamp((Ho-b.eyeHeight)/Ne,0,1);if(I.copy(m.position).setY(m.position.y-Se+Ne*T),S.visible=m.visible&&!st,S.position.copy(I).setY(I.y+1.5),S.scale.setScalar(Vo*(z?1.4:1)),h&&(h.visible=_,h.position.copy(m.position),h.position.y+=b.eyeHeight+Yo,h.scale.setScalar(2*Xo*Math.tan(Bt.degToRad(lt.fov/2))/Math.max(1,pt)/lt.zoom),h.material.depthTest=!st,h.renderOrder=st?1001:0),!m.visible)return;gn(C,bt?.near(I)??wn,lt);const U=st||!B;U||J(y);const E=z&&B?.hips();E&&S.position.setX(E.x).setZ(E.z),B&&(B.object.visible=!U),p.visible=U&&b.eyeHeight<ko,w.visible=U&&!p.visible;for(const O of[w,p])O.traverse(N=>{N.renderOrder=st?1e3:0,N instanceof q&&(N.material=st?g:l)})},dispose(){D=!0,B?.dispose(),S.material.map?.dispose();for(const F of[l,g,d.material,S.material])F.dispose();h?.material.dispose()}}}function qo(e,t){const s=document.createElement("canvas");s.width=s.height=64;const n=s.getContext("2d");n.beginPath(),n.arc(64/2,64/2,t?64/2-4:64/6,0,Math.PI*2),n.fillStyle=t?"#0b1014":e,n.fill(),t&&(n.save(),n.clip(),n.drawImage(t,4,4,56,56),n.restore(),n.strokeStyle=e,n.lineWidth=6,n.stroke());const a=new Ln(s);return a.colorSpace=ze,a}const Me=["#edf1f3","#9aa8b2"];function Jt(e){return cn(e)??Me[1]}function Oe(e){const[t,o]=[e.subject_id,e.opponent_id].map(s=>cn(e.players.find(n=>n.player_id===s)?.team));return t&&o&&t!==o?[t,o]:[Me[0],Me[1]]}const Ko=50,Zo=34;function $o(e,t,o=[],s=e.players){const[n,a]=Oe(e),u=o.filter(w=>w.round!==null&&w.round===e.round&&w.t_ms<=t+Ko),r=w=>u.some(p=>p.victim_id===w&&p.t_ms>=e.start_ms)||e.hits.some(p=>p.killed&&p.victim_id===w&&p.t_ms<=t),i=[];for(const{player:w,track:p,alive:d}of e.others??[]){const h=bn(d,t)?Et(p,t):null;h&&i.push({id:w.player_id,color:Jt(w.team),at:h,role:"other"})}for(const[w,p,d]of[[e.opponent_id,a,"opponent"],[e.subject_id,n,"viewer"]]){const h=r(w)?null:Et(e.tracks[w],t);h&&i.push({id:w,color:p,at:h,role:d})}const c=new Map(s.map(w=>[w.player_id,w.team])),l=new Set(i.map(w=>w.id)),m=[...new Map(u.map(w=>[w.victim_id,w])).values()].flatMap(({victim_id:w,victim_at:p})=>w&&p&&!l.has(w)?[{color:Jt(c.get(w)),...p}]:[]);return{alive:i,dead:m}}function ua(e,t,o,s,n={}){const a=e.getContext("2d");if(!a||!t)return;const{alive:u,dead:r}=$o(o,s,n.kills,n.players);a.setTransform(e.width/t,0,0,e.height/t,0,0),a.globalAlpha=1,a.clearRect(0,0,t,t);const i=n.map,c=i?On(i,t,t,8):null,l=[...u.map(x=>x.at.position),...r],g=In({min_x:Math.min(...l.map(x=>x.x))-300,max_x:Math.max(...l.map(x=>x.x))+300,min_y:Math.min(...l.map(x=>x.y))-300,max_y:Math.max(...l.map(x=>x.y))+300},t,t,12),m=x=>i&&c?Nn(i.asset,c,x.x,x.y):Rn(g,x.x,x.y),w=x=>i?jn(i.asset,x):Wn(x);i&&c&&Cn(a,i,c,.75);const[p,d]=[m({x:0,y:0}),m({x:1e3,y:0})];n.utility&&Dn(a,n.utility.items,s,{project:m,heading:w,scale:Math.hypot(d.x-p.x,d.y-p.y)/1e3,team:()=>Ce,icon:()=>{},emphasis:()=>1});const h=n.spikes?.find(x=>x.round===o.round&&x.planted_ms<=s&&!(x.defused_ms!==null&&x.defused_ms<=s));if(h?.at){const x=m(h.at);Un(a,x.x,x.y,7)}const S=t<170;for(const x of r){const L=m(x);Bn(a,L.x,L.y,x.color,S?3.5:5)}for(const{id:x,color:L,at:C,role:I}of u){const{x:B,y:D}=m(C.position),W=w(C.yaw),V=Math.atan2(W.y,W.x),Y=I==="other"&&S?void 0:n.icons?.get(x),$=(I==="other"?7:9)*(S?.8:1);I!=="other"?(a.globalAlpha=.35,a.fillStyle=L,a.beginPath(),a.moveTo(B,D),a.arc(B,D,Zo,V-Math.PI/6,V+Math.PI/6),a.fill(),a.globalAlpha=1):Qo(a,B,D,V,Y?$:$/2,L),Fn(a,B,D,L,Y,$),I==="viewer"&&(a.beginPath(),a.arc(B,D,$+2,0,Math.PI*2),a.strokeStyle=Ce,a.lineWidth=1.5,a.stroke())}}function Qo(e,t,o,s,n,a){const u=n+5;e.beginPath(),e.moveTo(t+Math.cos(s)*u,o+Math.sin(s)*u);for(const r of[.7,-.7])e.lineTo(t+Math.cos(s+r)*n,o+Math.sin(s+r)*n);e.closePath(),e.fillStyle=a,e.fill(),e.strokeStyle=Hn,e.lineWidth=.75,e.stroke()}const je=new Ft,Wt=new G;class xn extends kn{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],s=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(s),this.setAttribute("position",new yt(t,3)),this.setAttribute("uv",new yt(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,s=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),s.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const s=new ve(o,6,1);return this.setAttribute("instanceStart",new zt(s,3,0)),this.setAttribute("instanceEnd",new zt(s,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const s=new ve(o,6,1);return this.setAttribute("instanceColorStart",new zt(s,3,0)),this.setAttribute("instanceColorEnd",new zt(s,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Gn(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),je.setFromBufferAttribute(o),this.boundingBox.union(je))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ae),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const s=this.boundingSphere.center;this.boundingBox.getCenter(s);let n=0;for(let a=0,u=t.count;a<u;a++)Wt.fromBufferAttribute(t,a),n=Math.max(n,s.distanceToSquared(Wt)),Wt.fromBufferAttribute(o,a),n=Math.max(n,s.distanceToSquared(Wt));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Dt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Vn(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Xt.line={uniforms:Pe.merge([Dt.common,Dt.fog,Dt.line]),vertexShader:`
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
		`};class Ie extends Ee{constructor(t){super({type:"LineMaterial",uniforms:Pe.clone(Xt.line.uniforms),vertexShader:Xt.line.vertexShader,fragmentShader:Xt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const se=new St,We=new G,He=new G,tt=new St,et=new St,dt=new St,ae=new G,ie=new Nt,nt=new Yn,ke=new G,Ht=new Ft,kt=new Ae,ft=new St;let ut,xt;function Ge(e,t,o){return ft.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),ft.multiplyScalar(1/ft.w),ft.x=xt/o.width,ft.y=xt/o.height,ft.applyMatrix4(e.projectionMatrixInverse),ft.multiplyScalar(1/ft.w),Math.abs(Math.max(ft.x,ft.y))}function Jo(e,t){const o=e.matrixWorld,s=e.geometry,n=s.attributes.instanceStart,a=s.attributes.instanceEnd,u=Math.min(s.instanceCount,n.count);for(let r=0,i=u;r<i;r++){nt.start.fromBufferAttribute(n,r),nt.end.fromBufferAttribute(a,r),nt.applyMatrix4(o);const c=new G,l=new G;ut.distanceSqToSegment(nt.start,nt.end,l,c),l.distanceTo(c)<xt*.5&&t.push({point:l,pointOnLine:c,distance:ut.origin.distanceTo(l),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ts(e,t,o){const s=t.projectionMatrix,a=e.material.resolution,u=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,c=r.attributes.instanceEnd,l=Math.min(r.instanceCount,i.count),g=-t.near;ut.at(1,dt),dt.w=1,dt.applyMatrix4(t.matrixWorldInverse),dt.applyMatrix4(s),dt.multiplyScalar(1/dt.w),dt.x*=a.x/2,dt.y*=a.y/2,dt.z=0,ae.copy(dt),ie.multiplyMatrices(t.matrixWorldInverse,u);for(let m=0,w=l;m<w;m++){if(tt.fromBufferAttribute(i,m),et.fromBufferAttribute(c,m),tt.w=1,et.w=1,tt.applyMatrix4(ie),et.applyMatrix4(ie),tt.z>g&&et.z>g)continue;if(tt.z>g){const L=tt.z-et.z,C=(tt.z-g)/L;tt.lerp(et,C)}else if(et.z>g){const L=et.z-tt.z,C=(et.z-g)/L;et.lerp(tt,C)}tt.applyMatrix4(s),et.applyMatrix4(s),tt.multiplyScalar(1/tt.w),et.multiplyScalar(1/et.w),tt.x*=a.x/2,tt.y*=a.y/2,et.x*=a.x/2,et.y*=a.y/2,nt.start.copy(tt),nt.start.z=0,nt.end.copy(et),nt.end.z=0;const d=nt.closestPointToPointParameter(ae,!0);nt.at(d,ke);const h=Bt.lerp(tt.z,et.z,d),S=h>=-1&&h<=1,x=ae.distanceTo(ke)<xt*.5;if(S&&x){nt.start.fromBufferAttribute(i,m),nt.end.fromBufferAttribute(c,m),nt.start.applyMatrix4(u),nt.end.applyMatrix4(u);const L=new G,C=new G;ut.distanceSqToSegment(nt.start,nt.end,C,L),o.push({point:C,pointOnLine:L,distance:ut.origin.distanceTo(C),object:e,face:null,faceIndex:m,uv:null,uv1:null})}}}class es extends q{constructor(t=new xn,o=new Ie({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,s=t.attributes.instanceEnd,n=new Float32Array(2*o.count);for(let u=0,r=0,i=o.count;u<i;u++,r+=2)We.fromBufferAttribute(o,u),He.fromBufferAttribute(s,u),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+We.distanceTo(He);const a=new ve(n,2,1);return t.setAttribute("instanceDistanceStart",new zt(a,1,0)),t.setAttribute("instanceDistanceEnd",new zt(a,1,1)),this}raycast(t,o){const s=this.material.worldUnits,n=t.camera;n===null&&!s&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const a=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ut=t.ray;const u=this.matrixWorld,r=this.geometry,i=this.material;xt=i.linewidth+a,r.boundingSphere===null&&r.computeBoundingSphere(),kt.copy(r.boundingSphere).applyMatrix4(u);let c;if(s)c=xt*.5;else{const g=Math.max(n.near,kt.distanceToPoint(ut.origin));c=Ge(n,g,i.resolution)}if(kt.radius+=c,ut.intersectsSphere(kt)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),Ht.copy(r.boundingBox).applyMatrix4(u);let l;if(s)l=xt*.5;else{const g=Math.max(n.near,Ht.distanceToPoint(ut.origin));l=Ge(n,g,i.resolution)}Ht.expandByScalar(l),ut.intersectsBox(Ht)!==!1&&(s?Jo(this,o):ts(this,n,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(se),this.material.uniforms.resolution.value.set(se.z,se.w))}}class Sn extends xn{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,s=new Float32Array(2*o);for(let n=0;n<o;n+=3)s[2*n]=t[n],s[2*n+1]=t[n+1],s[2*n+2]=t[n+2],s[2*n+3]=t[n+3],s[2*n+4]=t[n+4],s[2*n+5]=t[n+5];return super.setPositions(s),this}setColors(t){const o=t.length-3,s=new Float32Array(2*o);for(let n=0;n<o;n+=3)s[2*n]=t[n],s[2*n+1]=t[n+1],s[2*n+2]=t[n+2],s[2*n+3]=t[n+3],s[2*n+4]=t[n+4],s[2*n+5]=t[n+5];return super.setColors(s),this}setFromPoints(t){const o=t.length-1,s=new Float32Array(6*o);for(let n=0;n<o;n++)s[6*n]=t[n].x,s[6*n+1]=t[n].y,s[6*n+2]=t[n].z||0,s[6*n+3]=t[n+1].x,s[6*n+4]=t[n+1].y,s[6*n+5]=t[n+1].z||0;return super.setPositions(s),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class ns extends es{constructor(t=new Sn,o=new Ie({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}const os=220,Ve=6e3,_t={forward:50,right:14,down:12},ss=5,as=300,is=16765503,rs=16777215,cs=2,Ye=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),ls=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,ds=(e,t,o)=>({x:e.x+t.x*o,y:e.y+t.y*o,z:e.z+t.z*o});function Xe(e){const t=Math.hypot(e.x,e.y,e.z)||1;return{x:e.x/t,y:e.y/t,z:e.z/t}}function fs(e,t,o){const s=o.flatMap(({attacker_id:n,t_ms:a,impact:u})=>{if(!u||n!==e.player_id||a<e.t_ms||a>e.t_ms+as)return[];const r=Ye(u,e.eye),i=ls(r,t);return i>0&&Math.hypot(...Object.values(Ye(r,ds({x:0,y:0,z:0},t,i))))<ss?[i]:[]});return s.length?Math.min(...s):null}function us(e,t){const o=Math.hypot(t.x,t.y)||1;return{x:e.x+t.x*_t.forward-t.y/o*_t.right,y:e.y+t.y*_t.forward+t.x/o*_t.right,z:e.z+t.z*_t.forward-_t.down}}const te=64,qe=new WeakMap,Zt=(e,t)=>e.index?.getX(t)??t;function Ke(e){const t=qe.get(e);if(t)return t;const o=e.getAttribute("position"),s=e.index?.count??o.count,n=new Float32Array(Math.ceil(s/3/te)*6);for(let a=0;a<n.length;a++)n[a]=a%6<3?1/0:-1/0;for(let a=0;a<s;a++){const u=Zt(e,a),r=Math.floor(a/3/te)*6;for(let i=0;i<3;i++){const c=o.getComponent(u,i);c<n[r+i]&&(n[r+i]=c),c>n[r+3+i]&&(n[r+3+i]=c)}}return qe.set(e,n),n}function Ze(e){e.updateMatrixWorld(!0);const t=[];e.traverse(l=>{if(!(l instanceof q))return;const g=[l.material].flat();if(g.every(d=>d.transparent))return;const m=g.every(d=>d.side===Xn),w=new Ft().setFromArray(Ke(l.geometry)),p=l instanceof Qt?l.count:1;for(let d=0;d<p;d++){const h=new Nt;l instanceof Qt&&l.getMatrixAt(d,h),h.premultiply(l.matrixWorld),t.push({geometry:l.geometry,place:h,back:h.clone().invert(),around:w.clone().applyMatrix4(h),oneSided:m})}});const o=new De,s=new De,n=new Ft,[a,u,r,i,c]=Array.from({length:5},()=>new G);return(l,g,m=0)=>{o.set(l,g);let w=null;for(const[p,d]of t.entries()){const{geometry:h,place:S,back:x,around:L,oneSided:C}=d;if(!o.intersectsBox(L))continue;const I=h.getAttribute("position"),B=h.index?.count??I.count,D=Ke(h);s.copy(o).applyMatrix4(x);for(let W=0;W*6<D.length;W++)if(n.min.fromArray(D,W*6),n.max.fromArray(D,W*6+3),!!s.intersectBox(n,c))for(let V=W*te*3;V<Math.min(B,(W+1)*te*3);V+=3){if(a.fromBufferAttribute(I,Zt(h,V)),u.fromBufferAttribute(I,Zt(h,V+1)),r.fromBufferAttribute(I,Zt(h,V+2)),!s.intersectTriangle(a,u,r,C,i))continue;const Y=i.applyMatrix4(S).distanceTo(l);if(w&&Y>=w.distance)continue;const $=qn.getNormal(a,u,r,new G).transformDirection(S);if(w={distance:Y,normal:$.dot(g)>0?$.negate():$},Y<m)return t.splice(p,1),t.unshift(d),w}}return w}}const re=e=>new G(e.x,e.y,e.z);function ps(e,t){const o=new it(Oe(t)[1]).getHex(),s=new Map(t.others?.map(({player:d})=>[d.player_id,new it(Jt(d.team)).getHex()])),n=new Set(t.other_shots),a=[...t.shots,...n].sort((d,h)=>d.t_ms-h.t_ms).flatMap(d=>{const h=d.player_id===t.subject_id,S=h&&!n.has(d)?Et(t.tracks[t.opponent_id],d.t_ms)?.position:null,x=S?Math.max(100,Math.hypot(S.x-d.eye.x,S.y-d.eye.y,S.z-d.eye.z)):Ve,L=h?d.hit===!1?rs:is:s.get(d.player_id)??o,C=d.directions.length>1;return d.directions.map(I=>{const B=Xe(I),D=new Sn,W=[[C?6:12,.35,L],[C?2:3.5,1,h?L:16777215]].map(([V,Y,$])=>{const J=new Ie({color:$,linewidth:V,transparent:!0,depthWrite:!1,fog:!1});J.depthTest=!h;const ot=new ns(D,J);return ot.visible=!1,ot.frustumCulled=!1,e.add(ot),{line:ot,material:J,strength:Y}});return{shot:d,mine:h,color:L,eye:re(ct(d.eye)),direction:re(ct(B)),hit:fs(d,B,t.hits),range:x,wall:null,followed:!1,geometry:D,layers:W}})}),u=new ln(1,16),r=new dn(1,1.6,20),i=new $t({color:725012,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),c=new $t({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l=[new Qt(u,i,a.length),new Qt(r,c,a.length)],g=new Nt().makeScale(0,0,0);for(const d of l)d.frustumCulled=!1,d.count=0,a.forEach((h,S)=>d.setMatrixAt(S,g)),e.add(d);a.forEach((d,h)=>l[1].setColorAt(h,new it(d.color)));let m=null;const w=new G(0,0,1);function p(d,h){d.followed=!0,d.wall=m(d.eye,d.direction);const{wall:S}=d,L=S&&(d.hit===null||S.distance<d.hit)?new Nt().compose(d.eye.clone().addScaledVector(d.direction,S.distance).addScaledVector(S.normal,.4),new fn().setFromUnitVectors(w,S.normal),new G().setScalar(Math.max(2.5,S.distance*.002))):g;for(const C of l)C.setMatrixAt(h,L),C.instanceMatrix.needsUpdate=!0}return{setWalls(d){m=d;for(const h of a)h.followed=!1},update(d,h,S,x){let L=cs;a.forEach((I,B)=>{const{shot:D,layers:W,geometry:V,eye:Y,direction:$}=I,J=(d-D.t_ms)/os,ot=J>=0&&J<1;m&&!I.followed&&(ot||L-- >0)&&p(I,B);for(const{line:H}of W)H.visible=ot;if(!ot)return;const rt=Y.clone().addScaledVector($,I.hit??I.wall?.distance??(m?Ve:I.range)),F=x(D)??re(ct(us(D.eye,Xe(D.directions[0]))));F.lerp(rt,Math.max(0,(J-.25)/.75)**2*.9),V.setPositions([...F.toArray(),...rt.toArray()]);for(const{material:H,strength:st}of W)H.opacity=st*(1-J)**.7,H.resolution.set(h,S)});const C=a.findIndex(I=>I.shot.t_ms>d);for(const I of l)I.count=C<0?a.length:C},dispose(){for(const{geometry:d,layers:h}of a){d.dispose();for(const{material:S}of h)S.dispose()}for(const d of[u,r,i,c,...l])d.dispose()}}}const Gt={deep:"#0a4a63",mid:"#1c93a8",bright:"#c8fbf4",rim:"#7ff0ea",rimStrength:.7,bend:.12,top:"crest",layers:[["water",.28,.2,.05,-.16],["water",.17,.11,-.04,-.09]],mix:[.75,.55,.3]},Lt={deep:"#0b2410",mid:"#2f8a2c",bright:"#b6f25a",rim:"#8be04a",rimStrength:.5,bend:.2,top:"wisp",layers:[["clouds",.16,.12,.03,-.05],["swirl",.22,.16,-.03,-.08]],mix:[.55,.35,.5]},ce={deep:"#c22a06",mid:"#ff8416",bright:"#fff0a0",bend:.1,top:"flame",layers:[["fire",.45,.3,.02,-.75],["fire",.28,.2,-.03,-.5]],mix:[.5,.5,.2]},$e={deep:"#6fb4cc",mid:"#b4e2ee",bright:"#ffffff",rim:"#ffffff",rimStrength:.6,bend:.02,layers:[["swirl",.22,.4,0,0],["clouds",.3,.6,0,0]],mix:[.6,.5,0]},wt=(e,t,o,s,n,a={})=>({deep:e,mid:t,bright:o,rim:s,rimStrength:.45,bend:.16,mix:[.6,.45,.25],layers:n,...a}),jt={"High Tide":Gt,Cove:{...Gt,top:void 0},Reckoning:{...Gt,top:void 0},"Storm Surge":{...Gt,top:void 0},"Toxic Screen":Lt,"Poison Cloud":{...Lt,top:void 0},"Viper's Pit":{...Lt,top:void 0},"Snake Bite":{...Lt,deep:"#2a5a08",mid:"#6cc41e",bright:"#e6ff7a",top:void 0,layers:[["water",.5,.5,.05,.04],["clouds",.4,.4,-.04,.03]]},Blaze:ce,"Hot Hands":ce,Incendiary:ce,"Mosh Pit":{...Lt,deep:"#2c6b12",mid:"#8fe02c",bright:"#f4ff9a",top:void 0,layers:[["curls",.4,.4,.04,.03],["clouds",.3,.3,-.03,.02]]},"Barrier Orb":$e,"Slow Orb":$e,"Dark Cover":wt("#0c0a20","#2a2560","#7d74e8","#6a5fd0",[["veins",.12,.2,.05,-.01],["clouds",.1,.12,.03,.01]],{mix:[.45,.45,.35]}),Ruse:wt("#4a2a6e","#a45fc4","#ffc4ee","#f59be0",[["curls",.13,.16,.03,-.02],["clouds",.12,.14,-.03,.02]],{mix:[.35,.6,.15]}),Nebula:wt("#0e0828","#4a2596","#d9b8ff","#9a6bff",[["clouds",.11,.13,.02,.01],["swirl",.16,.2,-.02,.01]],{mix:[.4,.3,.5]}),"Sky Smoke":wt("#5a4238","#a8856c","#e8cdb0","#ffb070",[["clouds",.12,.14,.02,.01],["soft",.15,.15,-.02,.01]]),Cloudburst:wt("#8fa6b2","#cfdde2","#ffffff","#ffffff",[["wind",.1,.2,.12,0],["gust",.12,.16,.08,.02]],{mix:[.8,.35,0]}),"Cyber Cage":wt("#0d2c44","#2f86b4","#c4f2ff","#8fe0ff",[["gust",.2,.05,0,-.2],["clouds",.16,.1,.02,-.06]]),Waveform:wt("#241a5c","#7a62dc","#e2d6ff","#a890ff",[["curls",.12,.28,.05,0],["wind",.1,.16,.06,0]],{mix:[.4,.5,.15]}),"Barrier Mesh":{deep:"#1a5f8a",mid:"#58c4ff",bright:"#e8fbff",net:!0,layers:[["soft",.3,.3,.1,.2],["soft",.2,.2,-.1,.1]],mix:[.6,.6,0]}};jt.Dissipate=jt.Nebula;jt.GravNet=jt["Barrier Mesh"];function At(e){const t=jt[e.ability];if(t)return t;const o=new it(qt(e)),s=(n,a)=>`#${o.clone().lerp(new it(a),n).getHexString()}`;return wt(s(.6,0),s(.1,0),s(.6,16777215),s(.4,16777215),[["clouds",.14,.14,.02,.02],["swirl",.2,.2,-.02,.01]])}const hs=`
attribute vec2 place;
varying vec2 vPlace;
varying vec3 vFacing;
varying vec3 vEye;
varying vec2 vMiddle;
varying float vSide;
#include <fog_pars_vertex>
void main() {
  vPlace = place;
  vMiddle = position.xz;
  vSide = uv.x;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vFacing = normalMatrix * normal;
  vEye = -mvPosition.xyz;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,ms=`
uniform sampler2D first, second, flow;
uniform vec4 firstMove, secondMove;
uniform vec3 deep, mid, bright, rim, blend;
uniform float seconds, bend, rimStrength, opacity, tall, disc;
varying vec2 vPlace;
varying vec3 vFacing;
varying vec3 vEye;
varying vec2 vMiddle;
varying float vSide;
#include <common>
#include <fog_pars_fragment>
void main() {
  vec2 pull = (texture2D(flow, vPlace * vec2(firstMove.x, 0.08) + seconds * 0.02).rg - 0.5) * bend;
  float a = texture2D(first, vPlace * firstMove.xy + seconds * firstMove.zw + pull).r;
  float b = texture2D(second, vPlace * secondMove.xy + seconds * secondMove.zw - pull).r;
  float value = a * blend.x + b * blend.y + a * b * blend.z;
  float glow = 0.0;
  #ifdef TALL
    float up = vPlace.y / tall;
    float ragged = texture2D(flow, vec2(vPlace.x * 0.11 + seconds * 0.05, seconds * 0.04)).r;
  #endif
  #ifdef CREST
    float left = tall - vPlace.y - (0.25 + 0.5 * ragged) - 0.3 * b;
    if (left < 0.0) discard;
    glow = smoothstep(0.45, 0.0, left) + 0.7 * smoothstep(0.5 + 0.4 * a, 0.0, vPlace.y);
    value += 0.12 * up;
  #endif
  #ifdef WISP
    float left = (1.0 - up) * 3.0 - (1.0 - value) * 1.2 - 0.5 * ragged;
    if (left < 0.0) discard;
    value *= 0.75 + 0.35 * up;
  #endif
  #ifdef FLAME
    // Hot at the foot, and only the brightest tongues reach the top.
    value = value + 0.5 * (1.0 - up) - 0.62 * up * up;
    #ifdef CARD
      // A tongue: widest low down, bending more towards its tip, so the card's own edges never show.
      float lean = vSide + 2.4 * (ragged - 0.5) * up;
      float wide = 0.45 + 1.1 * up - 1.55 * up * up;
      value += 0.25 - 1.1 * smoothstep(0.1, 1.0, abs(lean) / max(wide, 0.02)) + 0.5 * (a - 0.5) - 1.5 * smoothstep(0.7, 1.0, abs(vSide));
    #endif
    if (value < 0.3) discard;
    value = value * 0.95 - 0.2;
  #endif
  #ifdef DISC
    float out_ = length(vMiddle) / 100.0;
    float reach = disc - 0.35 * a;
    if (out_ > reach) discard;
    glow = smoothstep(0.22, 0.0, reach - out_);
  #endif
  #ifdef NET
    vec2 across = vec2(vPlace.x + vPlace.y, vPlace.x - vPlace.y) * 1.8;
    vec2 wire = abs(fract(across) - 0.5);
    float near = 0.5 - max(wire.x, wire.y);
    float width = 0.035 + fwidth(across.x) * 0.5;
    if (near > width) discard;
    glow = 1.0 - smoothstep(0.0, width, near);
  #endif
  vec3 color = mix(deep, mid, smoothstep(0.12, 0.55, value));
  color = mix(color, bright, max(smoothstep(0.6, 0.95, value), clamp(glow, 0.0, 1.0) * 0.85));
  float edge = 1.0 - abs(dot(normalize(vFacing), normalize(vEye)));
  color += rim * rimStrength * pow(edge, 3.0);
  gl_FragColor = vec4(color, opacity);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function gs(e,t,{tall:o,card:s,disc:n,around:a}={}){const u=g=>a?Math.max(1,Math.round(g*a))/a:g,[r,i]=e.layers,c={};o&&e.top&&(c.TALL=c[e.top.toUpperCase()]=""),s&&(c.CARD=""),n&&(c.DISC=""),e.net&&(c.NET="");const l=e.opacity??1;return new Ee({vertexShader:hs,fragmentShader:ms,defines:c,side:Rt,fog:!0,transparent:l<1,depthWrite:l===1,uniforms:{...Pe.clone(Dt.fog),first:t.uniform(r[0]),second:t.uniform(i[0]),flow:t.uniform("flow"),firstMove:{value:new St(u(r[1]),r[2],r[3],r[4])},secondMove:{value:new St(u(i[1]),i[2],i[3],i[4])},deep:{value:new it(e.deep)},mid:{value:new it(e.mid)},bright:{value:new it(e.bright)},rim:{value:new it(e.rim??"#000000")},rimStrength:{value:e.rim?e.rimStrength??.5:0},blend:{value:new G(...e.mix)},bend:{value:e.bend??0},seconds:{value:0},opacity:{value:l},tall:{value:o??1},disc:{value:n??0}}})}function Ct(e,t){const o=e.getAttribute("position"),s=new Float32Array(o.count*2);for(let n=0;n<o.count;n++)s.set(t(n,o),n*2);return e.setAttribute("place",new Ot(s,2)),e}function R([e,t,o],[s,n,a],u=0){return new Ut(1,20,14).scale(s,n,a).rotateZ(u).translate(e,t,o)}function Q(e,t,o,s=o){const[n,a]=[new G(...e),new G(...t)],u=a.clone().sub(n),r=new Zn(s,o,u.length(),12,1,!0).applyQuaternion(new fn().setFromUnitVectors(new G(0,1,0),u.normalize())).translate(...n.clone().add(a).multiplyScalar(.5).toArray());return vn([r,R(e,[o,o,o]),R(t,[s,s,s])])}function ee([e,t,o],s,n,a=0){return new Kn(s,n,10).rotateZ(a).translate(e,t,o)}function _e([e,t,o],[s,n,a]){return new un(s,n,a).translate(e,t,o)}function X(e,t){const o=vn(e);return new q(Ct(o,(s,n)=>[(n.getX(s)+n.getZ(s)*.5)/25,n.getY(s)/25]),t)}function le({size:e,drop:t,ears:o,tail:s,bulk:n=1}){return({skin:a,light:u})=>{const r=new K,i=40,c=[R([20,i+8,0],[25,16*n,13*n],.12),R([-6,i+8,0],[26,12.5*n,11*n]),R([-28,i+8,0],[17,14*n,12*n]),Q([30,i+12,0],[48,i+27,0],11*n,8.5*n),R([53,i+29,0],[13,10,9.5]),Q([60,i+27,0],[73,i+23,0],6.5,4.2),Q([57,i+20,0],[69,i+17,0],4,2.6),Q([-40,i+13,0],[-40-s*.6,i+20,0],5,3.4),Q([-40-s*.6,i+20,0],[-40-s,i+10,0],3.4,1)];if(o!=="none")for(const m of[-1,1])c.push(ee([47,i+(o==="long"?44:41),m*6.5],4.5,o==="long"?18:10,.25));r.add(X(c,a),X([-1,1].map(m=>R([62,i+32,m*5.5],[2.2,1.7,1.8])),u));const l=[[24,1],[24,-1],[-28,1],[-28,-1]].map(([m,w],p)=>{const d=new K;d.position.set(m,i+2,w*8*n);const h=p>1,S=h?[6,-17,0]:[-3,-18,0],x=h?[-6,-31,0]:[0,-34,0];return d.add(X([Q([0,0,0],S,h?9:7.5,5),Q(S,x,4.6,3.2),Q(x,[h?1:3,-38.5,0],3.2,3.4)],a)),r.add(d),d}),g=new K;return r.position.y=-t,r.scale.setScalar(e),g.add(r),{object:g,top:e*110-t,stride:(m,w)=>{const p=Math.min(.7,w/750);l.forEach((d,h)=>{d.rotation.z=Math.sin(m/60+(h===0||h===3?0:Math.PI))*p}),r.position.y=-t+Math.abs(Math.sin(m/60))*p*7*e}}}}function ws(e,t){return o=>{const s=new K;s.add(...t(o));const n=e.map(([a,u,r])=>{const i=X([_e([0,0,0],[24,.8,2.6]),_e([0,0,0],[2.6,.8,24])],o.metal);i.position.set(a,u,r);const c=new q(new Te(13.5,1.3,8,28).rotateX(Math.PI/2).translate(a,u,r),o.metal);return s.add(i,c),i});return{object:s,top:45,stride:a=>{for(const u of n)u.rotation.y=a/18}}}}const ys=ws([[2,5,27],[2,5,-27]],({skin:e,light:t,metal:o})=>[X([R([0,0,0],[20,9,12]),R([-20,1,0],[12,5,6]),Q([0,3,10],[2,5,20],2.5),Q([0,3,-10],[2,5,-20],2.5)],e),X([Q([12,-7,5],[22,-7,5],1.6),Q([12,-7,-5],[22,-7,-5],1.6)],o),X([R([18,1,0],[4,4,4])],t)]),vs=({skin:e,light:t,metal:o})=>{const s=new K;s.add(X([R([0,0,0],[21,8,14]),R([15,2,0],[9,7,9])],e),X([R([22,3,4],[2.4,2.4,2.4]),R([22,3,-4],[2.4,2.4,2.4])],t));const n=[[12,1],[12,-1],[-12,1],[-12,-1]].map(([a,u])=>{const r=X([Q([0,0,0],[a*.5,9,u*14],2.6,2),Q([a*.5,9,u*14],[a*.9,-14,u*21],2,1.2)],o);return r.position.set(a,0,u*9),s.add(r),r});return{object:s,top:45,stride:(a,u)=>n.forEach((r,i)=>{r.rotation.y=Math.sin(a/50+i*1.7)*Math.min(.35,u/900)})}},bs=e=>({skin:t,light:o,metal:s})=>{const n=new K,a=-50;n.add(X([R([4,a+26,0],[21,13,13]),Q([0,a+17,-20],[0,a+17,20],4),ee([-4,a+44,7],4.5,14,.25),ee([-4,a+44,-7],4.5,14,.25)],t),X([R([22,a+30,6],[3,3.5,3.5]),R([22,a+30,-6],[3,3.5,3.5])],o));const u=[22,-22].map(r=>{const i=X([new Te(13,5,10,28),...[0,1,2].map(c=>_e([0,0,0],[22,3.5,5]).rotateZ(c*Math.PI/3))],s);return i.position.set(0,a+18,r),n.add(i),i});return{object:n,top:a+75,stride:(r,i)=>{for(const c of u)c.rotation.z=i>20?-r/45:0}}},Qe=(e,t)=>({skin:o,light:s})=>{const n=new K;n.scale.setScalar(e),n.position.y=-t;const a=new K;a.add(n),n.add(X([R([0,34,0],[20,18,19]),R([-3,18,0],[13,12,12]),R([-6,50,12],[7,11,4],.4),R([-6,50,-12],[7,11,4],.4),Q([4,20,13],[14,22,17],3.5,2.6),Q([4,20,-13],[14,22,-17],3.5,2.6)],o),X([R([16,38,7.5],[4,5.5,4.5]),R([16,38,-7.5],[4,5.5,4.5])],s));const u=[7,-7].map(r=>{const i=X([Q([0,0,0],[1,-9,0],5,4),R([4,-10,0],[7,3,4.5])],o);return i.position.set(-2,13,r),n.add(i),i});return{object:a,top:80*e-t,stride:(r,i)=>u.forEach((c,l)=>{c.rotation.z=Math.sin(r/55+l*Math.PI)*Math.min(.9,i/500)})}},xs=({skin:e,light:t})=>{const o=new K,s=X([0,1,2].map(n=>new Te(17,2.6,8,16,1.7).rotateZ(n*Math.PI*2/3)),e);return o.add(s,X([R([0,0,0],[7,7,7])],t)),{object:o,top:45,stride:n=>{s.rotation.z=-n/160}}},de={Trailblazer:{look:mt("#1c5b3a","#3fbf78","#d8ffd0","#a8ffc4"),light:"#f6ffb8",build:le({size:1.05,drop:50,ears:"short",tail:46})},Seekers:{look:mt("#1c5b3a","#3fbf78","#d8ffd0","#a8ffc4"),light:"#f6ffb8",build:Qe(.75,80)},Prowler:{look:mt("#0a0912","#2a2046","#8f6ae0","#7a5ae0"),light:"#d6b8ff",build:le({size:1,drop:50,ears:"long",tail:58,bulk:.85})},Wingman:{look:mt("#8a9a10","#d6e82c","#fdffb0","#f4ff8a"),light:"#20301c",build:Qe(.85,50)},Thrash:{look:mt("#1a5a6a","#38c0c8","#d0fff4","#8affee"),light:"#ffe04a",build:le({size:1.15,drop:60,ears:"none",tail:62,bulk:1.35})},"Owl Drone":{look:mt("#24405c","#4f86b4","#d8efff","#9fd4ff"),light:"#7fe0ff",build:ys},"Stealth Drone":{look:mt("#5a3a18","#c07a34","#ffe0b0","#ffc070"),light:"#ff8a3c",build:vs},"Boom Bot":{look:mt("#8a3a08","#f08a1c","#fff0b0","#ffc060"),light:"#fff4c0",build:bs()},GATECRASH:{look:mt("#1c2a9c","#4a6aff","#d8e4ff","#9ab4ff"),light:"#e8f0ff",build:xs}};function mt(e,t,o,s){return{deep:e,mid:t,bright:o,rim:s,rimStrength:.55,bend:.08,mix:[.45,.5,.1],layers:[["water",.3,.3,0,0],["clouds",.35,.35,0,0]]}}function Ss(e,t){const o=new K;o.add(X([R([0,0,0],[17,5.5,5.5]),R([16,3,0],[6.5,5.5,5]),ee([25,2,0],2.4,9,-Math.PI/2),R([-20,0,0],[11,1.4,6.5])],e),X([R([19,5,3.6],[1.2,1.2,1.2]),R([19,5,-3.6],[1.2,1.2,1.2])],t));const s=[1,-1].map(n=>{const a=X([R([0,0,n*16],[9,1.6,18]),R([-6,0,n*36],[7,1.1,15])],e);return o.add(a),{wing:a,side:n}});return{object:o,top:30,stride:n=>{for(const{wing:a,side:u}of s)a.rotation.x=-u*(.15+.45*Math.sin(n/45))}}}const Ms=["water","fire","clouds","wind","gust","veins","flow","swirl","curls","soft"],_s=(e=Qn)=>`${e?"":"/api"}/geometry/abilities.glb`,gt=128;function As(e,t,o,s){const n=(m,w)=>{const p=Math.sin((m%o+o)%o*127.1+(w%o+o)%o*311.7+s*74.7)*43758.5453;return p-Math.floor(p)},[a,u]=[e*o,t*o],[r,i]=[Math.floor(a),Math.floor(u)],c=m=>m*m*(3-2*m),[l,g]=[c(a-r),c(u-i)];return(n(r,i)*(1-l)+n(r+1,i)*l)*(1-g)+(n(r,i+1)*(1-l)+n(r+1,i+1)*l)*g}function Mn(e){return e.wrapS=e.wrapT=Jn,e.colorSpace=to,e.anisotropy=4,e}function zs(e){const t=new Uint8Array(gt*gt*4);for(let s=0;s<gt;s++)for(let n=0;n<gt;n++){const a=u=>255*[4,8,16].reduce((r,i,c)=>r+As(n/gt,s/gt,i,e+u+c*9)/2**(c+1),.06);t.set([a(0),a(31),a(57),255],4*(s*gt+n))}const o=Mn(new pn(t,gt,gt));return o.magFilter=hn,o.minFilter=$n,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Es(e,t){const o=new Map,s=[],n=new Map;let a=t?Promise.resolve():null;const u=()=>Oo(_s(),e).catch(()=>null).then(r=>{r?.scene.traverse(i=>{const c=i instanceof q&&i.material.map;c&&n.set(i.name,Mn(c.clone()))});for(const[i,c]of o)c.value=n.get(i)??c.value});return{ready:()=>a??Promise.resolve(),uniform(r){a??=u();let i=o.get(r);if(!i){let c=n.get(r);c||s.push(c=zs(Ms.indexOf(r))),o.set(r,i={value:c})}return i},dispose(){for(const r of[...s,...n.values()])r.dispose()}}}function Ps(){const t=new Uint8Array(16384);for(let s=0;s<64;s++)for(let n=0;n<64;n++){const a=Math.min(1,Math.hypot(n-31.5,s-31.5)/32);t.set([255,255,255,255*(1-a)**2],4*(s*64+n))}const o=new pn(t,64,64);return o.magFilter=o.minFilter=hn,o.needsUpdate=!0,o}const fe=4,Ts=34,ue=300,Je=300,tn=260,Ls=.18,en=new Set(["Hot Hands","Incendiary"]),Os=new Set(["High Tide"]),Is=400,Vt=150,pe=120,nn="Vandal",Cs=324;function Ds(e,t,{utility:o,catalog:s,players:n=[]},a,u){const r=new K;e.add(r);const i=Es(a,u),c=[],l=[];let g=!1;const m=new Map,w=Ps(),p=new Set,d=new Map,h=new Map,S=f=>(p.add(f),f),x=(f,v,y)=>{const b=S(gs(v,i,y));return m.set(b,f.start_ms),h.set(b,v.opacity??1),b},L=(f,v)=>{const y=new we(S(new ye({map:w,color:f,transparent:!0,blending:ao,depthWrite:!1,fog:!1})));return y.scale.setScalar(v),y},C=(f,v)=>{const y=S(new ge({color:f,roughness:1,side:Rt,transparent:v<1,opacity:v,depthWrite:v===1}));return h.set(y,v),y},I=(f,v=1)=>S(new $t({color:f,transparent:!0,opacity:v,depthWrite:!1,fog:!1,side:Rt})),B=f=>{const v=n.find(_=>_.player_id===f.player_id)?.agent,y=s&&io(s,v,f.slot)?.icon;if(!y)return null;let b=d.get(y);b||(b=new ro().load(y),b.colorSpace=ze,d.set(y,b));const A=new we(S(new ye({map:b,transparent:!0,depthWrite:!1,fog:!1})));return A.scale.setScalar(Ts),A},D=(f,v)=>{const y=ct(v);f.position.set(y.x,y.y,y.z)},W=[];for(const f of o?.items??[]){const v=eo(f);if(v<=t.start_ms||f.start_ms>t.end_ms)continue;const y=V(f);y&&(y.object.visible=!1,r.add(y.object),W.push({item:f,until:v,...y}))}function V(f){const v=qt(f);if(f.line)return rt(f);if(f.size)return F(f);if(f.cells)return ot(f);switch(f.kind){case"smoke":return Y(f);case"fire":case"field":return f.radius?$(f,v):bt(f);case"blast":return H(f,v);case"projectile":case"flash":return st(f,v);case"summon":return lt(f,v);default:return bt(f)}}function Y(f){const v=f.radius??Je,y=v/100,b=2*Math.PI*y,A=new Ut(v,64,40),_=A.getAttribute("uv");Ct(A,T=>[_.getX(T)*b,_.getY(T)*Math.PI*y]);const z=new q(A,x(f,At(f),{around:b}));return D(z,f.at),{object:z,update:T=>z.scale.setScalar(Math.max(.05,Math.min(1,(T-f.start_ms)/ue,(f.end_ms-T)/ue)))}}function $(f,v){const y=new K,b=f.radius,A=new ln(b,64).rotateX(-Math.PI/2),_=new q(Ct(A,(z,T)=>[T.getX(z)/100,T.getZ(z)/100]),x(f,{...At(f),opacity:.8},{disc:b/100}));if(_.position.y=fe,y.add(_),f.kind==="fire"&&en.has(f.ability)){const z=Math.round((b/100)**2*3),T=Array.from({length:z},(U,E)=>{const O=b*.95*Math.sqrt((E+.5)/z);return[O*Math.cos(E*2.39996),0,O*Math.sin(E*2.39996)]});y.add(J(f,T).object)}else{const z=new q(new dn(b-8,b,48,1).rotateX(-Math.PI/2),I(v,no(f)?.3:.9));z.position.y=fe+1,y.add(z)}return D(y,f.at),{object:y}}function J(f,v){const y=[],b=[],A=[];v.forEach(([z,T,U],E)=>{for(const O of[E*1.3,E*1.3+Math.PI/2]){const[N,M]=[Math.cos(O)*Vt/2,Math.sin(O)*Vt/2];for(const[P,j]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])y.push(z+P*N,T+j*pe,U+P*M),b.push(E*.37+O+P*Vt/200,j*pe/100),A.push(P,j)}});const _=new Kt;return _.setAttribute("position",new yt(y,3)),_.setAttribute("place",new yt(b,2)),_.setAttribute("uv",new yt(A,2)),_.computeVertexNormals(),{object:new q(_,x(f,At(f),{tall:pe/100,card:!0})),show:z=>_.setDrawRange(0,z*12)}}function ot(f){const v=[...f.cells].sort((E,O)=>E.t_ms-O.t_ms),y=[],b=v.map(E=>{const O=N=>[E.hull[N][0],E.z+fe,E.hull[N][1]];for(let N=2;N<E.hull.length;N++)y.push(...O(0),...O(N-1),...O(N));return y.length/3}),A=new Kt;A.setAttribute("position",new yt(y,3)),A.computeVertexNormals(),Ct(A,(E,O)=>[O.getX(E)/100,O.getZ(E)/100]);const _=new K;_.add(new q(A,x(f,{...At(f),opacity:.85})));const z=[],T=[];if(en.has(f.ability))for(const E of v){const O=M=>E.hull.reduce((P,j)=>P+j[M],0)/E.hull.length,N=[O(0),E.z,O(1)];z.some(M=>Math.hypot(M[0]-N[0],M[2]-N[2])<Vt*.4)||(z.push(N),T.push(E.t_ms))}const U=z.length?J(f,z):null;return U&&_.add(U.object),{object:_,update:E=>{A.setDrawRange(0,b[v.filter(O=>O.t_ms<=E).length-1]??0),U?.show(T.filter(O=>O<=E).length)}}}function rt(f){const v=f.line,y=f.height??300,b=Os.has(f.ability)?Is:0,A=[],_=[];let z=0;for(let E=1;E<v.length;E++){const[O,N]=[v[E-1],v[E]],M=z+Math.hypot(N[1]-O[1],N[2]-O[2])/100;for(const[P,j,k]of[[O,z,-b],[N,M,-b],[N,M,y],[O,z,-b],[N,M,y],[O,z,y]])A.push(P[1],P[3]+k,P[2]),_.push(j,(k+b)/100);z=M}const T=new Kt;return T.setAttribute("position",new yt(A,3)),T.setAttribute("place",new yt(_,2)),T.computeVertexNormals(),{object:new q(T,x(f,At(f),{tall:(y+b)/100})),update:E=>T.setDrawRange(0,oo(f,E)?6*Math.max(0,v.filter(O=>O[0]<=E).length-1):0)}}function F(f){const[v,y,b]=f.size,A=new un(y,b,v,2,5,5).translate(0,b/2,0),_=A.getAttribute("position");for(let U=0;U<_.count;U++){const[E,O,N]=[_.getX(U),_.getY(U),_.getZ(U)],M=Math.sin(O*.071+N*.093+f.at.x)*Math.cos(N*.057-O*.041+f.at.y),P=Math.abs(N)<v/2-1;_.setX(U,E*(1+.3*M)),O>b-1&&_.setY(U,O-(P?8:26)-10*M)}const z=A.toNonIndexed();z.computeVertexNormals(),Ct(z,(U,E)=>[(E.getZ(U)+E.getX(U))/100+f.at.x,E.getY(U)/100]),A.dispose();const T=new q(z,x(f,At(f)));return D(T,f.at),It(T,f.yaw??0),{object:T,update:U=>T.scale.setY(Math.max(.05,Math.min(1,(U-f.start_ms)/ue)))}}function H(f,v){const y=I(v,.3),b=new q(new Ut(f.radius??Je,32,20),y);return D(b,f.at),{object:b,update:A=>{const _=(A-f.start_ms)/Math.max(1,f.end_ms-f.start_ms);b.scale.setScalar(Math.min(1,.2+2*_)),y.opacity=.35*(1-_)}}}function st(f,v){const y=new K,b=new K,A=f.ability==="Guiding Light"?Ss(x(f,de.Trailblazer.look),I(de.Trailblazer.light)):null;b.add(A?.object??new q(new Ut(5,16,12),I("#ffffff")),L(v,A?60:46));const _=L("#ffffff",tn*2);return y.add(b,_),{object:y,update:z=>{const T=Tt(f,f.pop_ms!==void 0?Math.min(z,f.pop_ms):z);D(y,T),It(y,T.yaw),A?.stride?.(z,0);const U=so(f,z);_.visible=U!==null,b.visible=f.pop_ms===void 0||z<f.pop_ms,U!==null&&(_.scale.setScalar(tn*2*(.4+.6*U)),_.material.opacity=1-U)}}}function lt(f,v){const y=new K;if(f.ability==="FAKEOUT")return pt(f,y);const b=de[f.ability],A=b?.build({skin:x(f,b.look),light:I(b.light),metal:C("#4a5258",1)});A&&y.add(A.object);const _=B(f);return _?(_.position.y=A?.top??0,y.add(_)):A||y.add(new q(new Ue(18),C(v,1))),{object:y,update:z=>{const T=Tt(f,z);D(y,T),It(y,T.yaw),A?.stride?.(z,vt(f,z))}}}const vt=(f,v)=>{const[y,b]=[Tt(f,v),Tt(f,Math.max(f.start_ms,v-100))];return Math.hypot(y.x-b.x,y.y-b.y)*10};function pt(f,v){const y=B(f);y&&(y.position.y=120,v.add(y));let b=null;const A=mn();u||c.push(yn("Yoru",[nn],a,A).catch(()=>null).then(T=>{if(g)return T?.dispose();T&&(b=T,l.push(T),v.add(T.object))}));const _=xe(C(qt(f),1));v.add(_);const z=T=>{const{x:U,y:E,z:O,yaw:N}=Tt(f,T);return{position:{x:U,y:E,z:O},yaw:N,pitch:0,eyeHeight:76}};return{object:v,update:(T,U)=>{const E=z(T);D(v,E.position),It(v,E.yaw),_.visible=!b,U?.(A,v.position);const O=vt(f,T),N=Io({speed:O,heading:0,crouch:0,aim:0});b?.pose({now:E,mix:N,step:(T-f.start_ms)*O/1e3/Cs%1,sinceAir:0,crouch:0,kick:0,reload:null},nn)}}}function bt(f){const v=B(f)??new q(new Ue(10),C(qt(f),1));return D(v,f.at),{object:v}}return{ready:Promise.all([i.ready(),...c]),update(f,v,y){for(const[b,A]of m)b.uniforms.seconds.value=(f-A)/1e3;for(const[b,A]of h){const _=v?Math.min(A,Ls):A;b.opacity!==_&&(b.opacity=_,b instanceof Ee&&(b.uniforms.opacity.value=_),b.transparent=_<1,b.depthWrite=_===1,b.needsUpdate=!0)}for(const{item:b,until:A,object:_,update:z}of W)_.visible=f>=b.start_ms&&f<A,_.visible&&z?.(f,y)},dispose(){g=!0;for(const f of l)f.dispose();i.dispose(),w.dispose();for(const f of p)f.dispose();for(const f of d.values())f.dispose()}}}const Us=400,_n=80,Bs=1,Fs=16,Ns=50,Rs=12;function js(e,t,o){const s=new Uint8Array(t*o);for(let n=0;n<s.length;n++)s[n]=e[n*4+3]>=128?1:0;return{width:t,height:o,inside:s}}function Ws(e){const{width:t,height:o,inside:s}=e,n=(c,l)=>c>=0&&l>=0&&c<t&&l<o&&s[l*t+c]===1,a=[[1,0],[0,1],[-1,0],[0,-1]],u=(c,l,g)=>g===0?n(c,l)&&!n(c,l-1):g===1?n(c-1,l)&&!n(c,l):g===2?n(c-1,l-1)&&!n(c-1,l):n(c,l-1)&&!n(c-1,l-1),r=new Uint8Array((t+1)*(o+1)),i=[];for(let c=0;c<o;c++)for(let l=0;l<t;l++){if(!s[c*t+l]||!u(l,c,0)||r[c*(t+1)+l]&1)continue;const g=[];let[m,w,p]=[l,c,0],d=-1;for(;!(r[w*(t+1)+m]&1<<p);)r[w*(t+1)+m]|=1<<p,p!==d&&g.push([m,w]),d=p,m+=a[p][0],w+=a[p][1],p=[(p+1)%4,p,(p+3)%4].find(h=>u(m,w,h));i.push(g)}return i}function Hs(e){let t=0;return e.forEach(([o,s],n)=>{const[a,u]=e[(n+1)%e.length];t+=o*u-a*s}),Math.abs(t)/2}function ks(e,t){if(e.length<4)return[...e];const o=r=>Math.hypot(r[0]-e[0][0],r[1]-e[0][1]),s=e.reduce((r,i,c)=>o(i)>o(e[r])?c:r,0),n=[...e,e[0]],a=new Set([0,s]),u=[[0,s],[s,e.length]];for(;u.length;){const[r,i]=u.pop(),[c,l]=[n[r],n[i]],g=Math.hypot(l[0]-c[0],l[1]-c[1])||1;let m=t,w=-1;for(let p=r+1;p<i;p++){const d=n[p],h=Math.abs((l[0]-c[0])*(d[1]-c[1])-(l[1]-c[1])*(d[0]-c[0]))/g;h>m&&([m,w]=[h,p])}w<0||(a.add(w),u.push([r,w],[w,i]))}return e.filter((r,i)=>a.has(i))}const on=[[1,0],[-1,0],[0,1],[0,-1]],Gs=[[1,1],[1,-1],[-1,1],[-1,-1]];function Vs(e){const t=(r,i)=>`${r},${i}`,o=new Map(e.x.map((r,i)=>[t(r,e.y[i]),i])),s=(r,i)=>i.map(([c,l])=>o.get(t(e.x[r]+c,e.y[r]+l))).filter(c=>c!==void 0),n=new Set,a=[];for(let r=0;r<e.x.length;r++){if(n.has(r))continue;n.add(r);const i=[r];let c=0;for(const l of i)for(const g of s(l,on)){const m=e.z[l]-e.z[g];Math.abs(m)>_n?c+=m:n.has(g)||(n.add(g),i.push(g))}(i.length>=Fs||c<=0)&&a.push(...i)}const u=new Set(a);return a.filter(r=>{const i=s(r,[...on,...Gs]).filter(l=>u.has(l));return i.filter(l=>e.z[l]>=e.z[r]-Ns).length>1||i.length<3})}function Ys(e,t,o){const{cell:s}=o,n=Array.from({length:e.height},(p,d)=>Math.floor(be(t,0,(d+.5)/e.height).x/s)),a=Array.from({length:e.width},(p,d)=>Math.floor(be(t,(d+.5)/e.width,0).y/s)),u=Math.min(...n),r=Math.min(...a),i=Math.max(...n)-u+1,c=Math.max(...a)-r+1,l=new Uint8Array(i*c);for(let p=0;p<e.height;p++)for(let d=0;d<e.width;d++)e.inside[p*e.width+d]&&(l[(a[d]-r)*i+n[p]-u]=1);const g=new Float32Array(i*c).fill(NaN),m=[];if(Vs(o).forEach(p=>{const[d,h]=[o.x[p]-u,o.y[p]-r];if(d<0||h<0||d>=i||h>=c)return;const S=h*i+d;g[S]=o.z[p],m.push(S)}),!m.length)return null;const w=p=>{const d=[...m];for(let h=0;h<d.length;h++){const S=d[h],x=S%i;for(const L of[x>0?S-1:-1,x<i-1?S+1:-1,S-i,S+i])L<0||L>=g.length||!Number.isNaN(g[L])||!p(L)||(g[L]=g[S],d.push(L),m.push(L))}};w(p=>l[p]===1),w(()=>!0);for(let p=0;p<g.length;p++)l[p]||(g[p]=NaN);return{cell:s,firstX:u,firstY:r,columns:i,rows:c,z:g}}function ne(e,t,o){const[s,n]=[t-e.firstX,o-e.firstY];return s<0||n<0||s>=e.columns||n>=e.rows?NaN:e.z[n*e.columns+s]}function Xs(e,t,o){return ne(e,Math.floor(t/e.cell),Math.floor(o/e.cell))}function An(e){const t=[],o=[],s=[],n=[];return{add(a,u){const r=t.length/3,i=ct({x:u[0],y:u[1],z:u[2]}),c=a.map(([p,d,h])=>ct({x:p,y:d,z:h}));for(const[p,d]of c.entries()){const[h,S]=a[p],{u:x,v:L}=co(e,h,S);t.push(d.x,d.y,d.z),o.push(i.x,i.y,i.z),s.push(x,L)}const[l,g]=[[0,2],[1,3]].map(([p,d])=>({x:c[d].x-c[p].x,y:c[d].y-c[p].y,z:c[d].z-c[p].z})),w=(l.y*g.z-l.z*g.y)*i.x+(l.z*g.x-l.x*g.z)*i.y+(l.x*g.y-l.y*g.x)*i.z>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];n.push(...w.map(p=>r+p))},build:()=>({positions:new Float32Array(t),normals:new Float32Array(o),uvs:new Float32Array(s),indices:new Uint32Array(n)})}}function he(e,t,o,s,n){const a=ne(e,t,o);let u=0,r=0;for(const i of[t,t+2*s-1])for(const c of[o,o+2*n-1]){const l=ne(e,i,c);Math.abs(l-a)<=_n&&(u+=l,r++)}return u/r}function qs(e,t){const o=An(t),{cell:s}=e;for(let n=0;n<e.rows;n++)for(let a=0;a<e.columns;a++){if(Number.isNaN(e.z[n*e.columns+a]))continue;const[u,r]=[e.firstX+a,e.firstY+n],i=(l,g)=>[(u+l)*s,(r+g)*s,he(e,u,r,l,g)];o.add([i(0,0),i(1,0),i(1,1),i(0,1)],[0,0,1]);const c=(l,g)=>{const m=ne(e,u+l,r+g);if(Number.isNaN(m))return;const w=[0,1].map(d=>{const h=l?i(1,d):i(d,1),S=l?he(e,u+1,r,0,d):he(e,u,r+1,d,0);return{here:h,there:[h[0],h[1],S]}});if(w.every(d=>Math.abs(d.here[2]-d.there[2])<1))return;const p=Math.sign(e.z[n*e.columns+a]-m)||1;o.add([w[0].here,w[1].here,w[1].there,w[0].there],[l*p,g*p,0])};c(1,0),c(0,1)}return o.build()}function Ks(e){return Ws(e).filter(t=>Hs(t)>=Rs).map(t=>ks(t,Bs)).flatMap(t=>t.map((o,s)=>[o,t[(s+1)%t.length]]))}function Zs(e,t,o,s){const n=An(o),a=(u,r)=>be(o,u/t.width,r/t.height);for(const[u,r]of e){const[i,c]=[r[0]-u[0],r[1]-u[1]],l=Math.hypot(i,c);if(!l)continue;const g=[-c/l*2,i/l*2];let[m,w]=[1/0,-1/0];const p=Math.ceil(l/4);for(let C=0;C<=p;C++){const I=a(u[0]+i*C/p+g[0],u[1]+c*C/p+g[1]),B=Xs(s,I.x,I.y);Number.isNaN(B)||(m=Math.min(m,B),w=Math.max(w,B))}if(m>w)continue;const[d,h]=[a(...u),a(...r)],S=a(u[0]+g[0],u[1]+g[1]),x=Math.hypot(S.x-d.x,S.y-d.y),L=w+Us;n.add([[d.x,d.y,m],[h.x,h.y,m],[h.x,h.y,L],[d.x,d.y,L]],[(S.x-d.x)/x,(S.y-d.y)/x,0])}return n.build()}const $s=13160660;function sn({positions:e,normals:t,uvs:o,indices:s},n){const a=new Kt;return a.setAttribute("position",new Ot(e,3)),a.setAttribute("normal",new Ot(t,3)),a.setAttribute("uv",new Ot(o,2)),a.setIndex(new Ot(s,1)),new q(a,n)}function Qs(e,t){const{asset:o,image:s}=e,n=document.createElement("canvas");n.width=s.naturalWidth,n.height=s.naturalHeight;const a=n.getContext("2d",{willReadFrequently:!0});if(!a)return null;a.drawImage(s,0,0);const u=a.getImageData(0,0,n.width,n.height),r=js(u.data,u.width,u.height),i=Ys(r,o,t);if(!i)return null;const c=new lo(s);c.flipY=!1,c.colorSpace=ze,c.anisotropy=8,c.needsUpdate=!0;const l=new Be({map:c,alphaTest:.5,side:Rt}),g=new Be({color:$s,side:Rt}),m=new K;return m.add(sn(qs(i,o),l),sn(Zs(Ks(r),r,o,i),g)),m}const an=new WeakMap;function Js({layer:e,terrain:t}){if(!e||!t)return null;let o=an.get(t);if(o===void 0){try{o=Qs(e,t)}catch{o=null}an.set(t,o)}return o}const ta=100,zn=150,ea=70.53,na=90,rn=3359567,oa=35,sa=.9,aa=650,En=Le-100,ia=170,me=12178402,ra=6132676,Yt=e=>new G(e.x,e.y,e.z);function ca(e,t,o={layer:null,terrain:null},s={},n,a=null){const u=t.tracks[t.subject_id],r=t.tracks[t.opponent_id];if(!u?.t_ms.length||!r?.t_ms.length)throw new Error("The subject or opponent has no movement track.");const i=Co();e.append(i.domElement);const c=new fo;c.background=new it(rn);const l=new uo(ea,1,5,5e4),g=new po(12899554,2831936,1.5);c.add(g);const m=new ho(16774890,1.5);m.position.set(.8,1,.35),c.add(m),c.fog=new Fe(rn,2500,9e3);const w=Et(u,t.start_ms),p=new mo(2e4,100,8820643,5860215),d=ct({...w.position,z:w.position.z-Se});p.position.set(d.x,d.y,d.z),c.add(p);const h=new K;c.add(h);const S=ps(h,t),x=Do();let L=null,C=null,I=null;const B=Uo(new it(me),new it(ra));let D=!1;function W(M){L&&c.remove(L),L=M,c.add(L),p.visible=!1}const V=x?Promise.resolve(null):Bo(t.map,i);async function Y(M){const P=So(M.list,u,t.start_ms,t.end_ms),[j,k]=await Promise.all([M.get(P,i),M.light]);if(!j.length)return null;I=k;const Z=new K;return Z.add(...j.map(at=>at.clone())),Z}async function $(){const M=Js(o);M&&W(M.clone());const P=await V;let j=P&&await Y(P);if(!j&&!x&&!D){const at=await Ro(wo(t.map),i).catch(()=>null);at&&(I=jo(at.scene),j=at.scene.clone())}if(D)return"grid";if(j)return j.scale.setScalar(ta),await i.compileAsync(j,l,c).catch(()=>{}),D?"grid":(W(j),S.setWalls(C=Ze(j)),P&&P.sharpen(i),g.color.set(15923199),g.groundColor.set(10129280),g.intensity=3.6,m.intensity=2.6,c.background=new it(me),c.fog=new Fe(me,5e3,22e3),c.add(B),"detail");const k=yo(t.map),Z=k?await vo(k):null;if(D)return"grid";if(Z){const at=Z.clone();W(at),S.setWalls(C=Ze(at))}return Z?"mesh":M?"stand-in":"grid"}const J=$(),ot=({alive:M,track:P})=>{const j=M.at(-1)?.[1];return j!==void 0&&j<P.t_ms.at(-1)?{t_ms:j,clip:"deathBodyFrontLG"}:null},rt=a?.victim_id===t.subject_id?a.t_ms:null,F=[...t.shots,...t.other_shots??[]],H=M=>t.players.find(P=>P.player_id===M)??{player_id:M,agent:null,team:"unknown"},st=H(t.subject_id).team,lt=[],vt=Re(c,{player:H(t.opponent_id),track:r,gear:{held:t.held,zoomed:t.zoomed,reloading:t.reloading,shots:F},color:Oe(t)[1],death:Fo(t,t.opponent_id,a)}),pt=new Map([[t.opponent_id,vt]]);for(const M of t.others??[]){const{player_id:P,team:j}=M.player,k=Jt(j),Z=j===st&&j!=="unknown"?qo(k,n?.get(P)):null;Z&&lt.push(Z),pt.set(P,Re(c,{player:M.player,track:M.track,gear:{held:{[P]:M.held},reloading:t.reloading,shots:F},color:k,mark:Z,alive:M.alive,death:ot(M)}))}const bt=x?Promise.resolve():vt.load(i),f=Promise.all([bt,V,J]).then(async([,M])=>{if(x||D)return;const P=[];for(const{player:j,track:k,alive:Z}of t.others??[]){if(D)return;await go({list:M?.list,walls:C},u,k,Z,t.start_ms,t.end_ms+En,Le)&&P.push(pt.get(j.player_id).load(i))}await Promise.all(P)}),v=x?null:No(i,t),y=new $t({color:16777215}),b=new Ut(5,8,6),A=Ds(c,t,s,i,x),_=t.hits.filter(M=>M.impact&&M.victim_id!==t.subject_id).map(M=>{const P=new q(b,y);return P.position.copy(Yt(ct(M.impact))),h.add(P),{time:M.t_ms,object:P}}),z=new xo,T=M=>I?.probes.near(M)??wn,U=(M,P)=>gn(M,T(P),l);function E(M,P){const j=P.after??0,k=M+j,Z=rt!==null&&k>rt?Bt.smoothstep(k-rt,0,aa):0,at=Et(u,Z?rt:k),Pn=Bt.lerp(at.eyeHeight,oa-Se,Z);l.position.copy(Yt(ct({...at.position,z:at.position.z+Pn}))),l.lookAt(l.position.clone().add(Yt(bo(at.yaw,at.pitch*(1-Z))))),Z&&l.rotateZ(Z*sa),B.position.copy(l.position);const Pt=e.clientWidth,Mt=e.clientHeight;if(Pt&&Mt){l.aspect=Pt/Mt,l.zoom=P.zoom??1,l.updateProjectionMatrix(),l.updateMatrixWorld();const ht=v?.muzzle(k,l.aspect,P.sights),Tn=ht?l.position.clone().addScaledVector(new G(ht.x,ht.y,.5).unproject(l).sub(l.position).normalize(),na):null;S.update(k,Pt,Mt,oe=>oe.player_id===t.subject_id?Tn?.clone()??null:pt.get(oe.player_id)?.muzzle(oe,P.opponentDelayMs)??null)}z.setFromProjectionMatrix(new Nt().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse));for(const ht of pt.values())ht.draw({time:k,delayMs:P.opponentDelayMs,xray:P.xray,camera:l,view:z,height:Mt,probes:I?.probes});A.update(k,P.xray,U);for(const ht of _)ht.object.visible=k>=ht.time&&k<ht.time+zn;Pt&&Mt&&(i.setSize(Pt,Mt,!1),i.render(c,l),v&&!P.scope&&!Z&&(v.shine(T(new G(l.position.x,l.position.y-ia,l.position.z)),l),v.draw(k,l.aspect,P.sights)))}function O(M){const P=Yt(ct(M)).applyMatrix4(l.matrixWorldInverse);return P.z>=-l.near?null:(P.applyMatrix4(l.projectionMatrix),{x:(P.x+1)/2*e.clientWidth,y:(1-P.y)/2*e.clientHeight})}function N(){D=!0;for(const M of pt.values())M.dispose();for(const M of lt)M.dispose();L?.removeFromParent(),c.traverse(M=>{M instanceof q&&M.geometry.dispose()}),B.material.dispose(),B.geometry.dispose(),y.dispose(),S.dispose(),v?.dispose(),A.dispose(),Wo(i)}return{render:E,screen:O,dispose:N,mapKind:J,figureReady:bt,everyoneReady:f,handsReady:v?.ready??Promise.resolve(),sighted:M=>v?.sighted(M)??!1}}const pa=Object.freeze(Object.defineProperty({__proto__:null,AFTER_MS:En,EFFECT_MS:zn,createScene:ca},Symbol.toStringTag,{value:"Module"}));export{En as A,zn as E,ua as a,ca as c,Oe as d,pa as s};
