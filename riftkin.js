(()=>{var Dh=new WeakMap,nd=new Map,{round:Um,floor:id,ceil:sd,min:Hl,max:Nh,abs:Fm,sin:Kv,cos:Jv}=Math,Qv=17;function ey(n){if(nd.has(n))return nd.get(n);let e=Qv/n,t=[],i=sd(e*10);for(let s=0;s<i;s++){let r=s*2*Math.PI/i,a=Kv(r),o=Jv(r),l=[],c=0,h=0,f=a>0?1:-1,u=o>0?1:-1,d=1/Fm(a),p=1/Fm(o),x=d/2,m=p/2;for(;Hl(x,m)<=e;)x<m?(x+=d,c+=f):(m+=p,h+=u),c*c+h*h<=e*e&&l.push(c,h);t.push(Int16Array.from(l))}return nd.set(n,t),t}function Uh(n,e){let t=Um((e.x-n.minX)/n.unit),i=Um((e.z-n.minZ)/n.unit);return t<0||t>=n.W||i<0||i>=n.H?-1:i*n.W+t}function Bm(n){let e=Dh.get(n);if(e)return e;let{W:t,H:i}=n.terrain;return e={known:new Uint8Array(t*i),visible:new Uint32Array(t*i),wall:new Uint16Array(t*i),hits:new Map,version:0,epoch:0,trail:new Uint32Array(t*i),count:0,x0:t,z0:i,x1:0,z1:0,first:-2,second:-2,broken:-1},Dh.set(n,e),e}function ty(n,e){let{minX:t,minZ:i,unit:s,W:r,H:a}=n.terrain;e.wall.fill(0);for(let o=0;o<n.walls.length;o++){let l=n.walls[o];if(l.broken){e.hits.delete(l);continue}let c=l.horiz?1.02:5.6,h=l.horiz?5.6:1.02,f=Nh(0,sd((l.x-c-t)/s)),u=Hl(r-1,id((l.x+c-t)/s)),d=Nh(0,sd((l.z-h-i)/s)),p=Hl(a-1,id((l.z+h-i)/s));for(let x=d;x<=p;x++)e.wall.fill(o+1,x*r+f,x*r+u+1)}}function zm(n,e,t,i){n.visible[e]=n.epoch,!n.known[e]&&(n.known[e]=1,n.trail[n.count++]=e,n.x0=Hl(n.x0,t),n.x1=Nh(n.x1,t),n.z0=Hl(n.z0,i),n.z1=Nh(n.z1,i))}function Om(n,e,t){if(t<0||n.terrain.data[t]<0)return;let{W:i,H:s,data:r,unit:a,minX:o,minZ:l}=n.terrain,c=t%i,h=id(t/i);zm(e,t,c,h);for(let f of ey(a))for(let u=0;u<f.length;u+=2){let d=c+f[u],p=h+f[u+1];if(d<0||d>=i||p<0||p>=s)break;let x=p*i+d;if(r[x]<0)break;if(e.wall[x]){let m=n.walls[e.wall[x]-1];e.hits.has(m)||e.hits.set(m,{x:o+a*d,z:l+a*p});break}zm(e,x,d,p)}}function rd(n,e){let t=Bm(n),i=n.walls||[],s=e[0]&&(e[0].hp??1)>0?Uh(n.terrain,e[0]):-1,r=e[1]&&(e[1].hp??1)>0?Uh(n.terrain,e[1]):-1,a=0;for(let c of i)c.broken&&a++;let o=a!==t.broken;if(!o&&t.first===s&&t.second===r)return t;o&&i.length&&ty(n,t),t.broken=a,t.first=s,t.second=r,t.epoch++;let l=t.count;return Om(n,t,s),s!==r&&Om(n,t,r),(l!==t.count||o)&&t.version++,t}function gi(n,e){return!!Dh.get(n)?.known[Uh(n.terrain,e)]}function Gm(n,e){let t=Dh.get(n);return!!t&&t.epoch!==0&&t.visible[Uh(n.terrain,e)]===t.epoch}function Fh(n){return Bm(n)}var{hypot:Hm,sin:ql,cos:od,min:zh,max:ld,abs:ny,PI:Wl}=Math,Kt=(n,e)=>Hm(n.x-e.x,n.z-e.z),us=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Wm=(n,e)=>e.reduce((t,i)=>!t||Kt(i,n)<Kt(t,n)?i:t,null),Xi=(n,e,t)=>({x:n.x+ql(e)*t,z:n.z+od(e)*t}),cd=[[],["thorn","kitsune"],["drone","tram"],["cinder","smelter"],["page","wraith"],["skull","jailer"],["comet","magnet"],["sprite","yeti"]],Oh=n=>cd[n.active?.snow?7:n.b],Xl={thorn:[29,3.65,4.4,.64,9427001],kitsune:[95,2.86,7.8,1.13,16745526],sprite:[30,3.45,5.2,.75,7927551],yeti:[114,2.4,5.1,1.03,11066367],drone:[31,3.76,6,.82,7208951],tram:[108,2.92,8.8,1.13,16763430],cinder:[33,3.6,3.9,.75,16737833],smelter:[108,2.41,6.6,1.12,16751927],skull:[30,3.8,5.1,.83,9568174],jailer:[102,2.5,3.7,1.04,16759115],comet:[32,3.86,5.6,.78,8179199],magnet:[99,2.92,6.7,1.06,13146111],page:[29,3.8,4.9,.89,16246181],wraith:[89,3.22,7,.97,15307775]},Lo=n=>Object.hasOwn(Xl,n),hd=n=>Xl[n]?.[0],qm=n=>hd(n)>70,Xm={thorn:"Briar seed",kitsune:"Foxfire",sprite:"Snow sprite",yeti:"Frostback",drone:"Signal drone",tram:"Rail ram",cinder:"Cinder newt",smelter:"Smelter",skull:"Chain skull",jailer:"Lock guard",comet:"Skimmer",magnet:"Gravity eye",page:"Paper fang",wraith:"Ink shade"},Ym=["","Briar seeds leap \u2022 counter their close strikes","Signal drones cross their beams \u2022 sidestep the rail ram","Cinders drop hot coals \u2022 kick twice, then punch to clear them","Paper fangs track your steps \u2022 keep moving past the ink","Skulls hook you onto grates \u2022 kicks break a guard\u2019s shield","Gravity eyes pull you in \u2022 launch off a blue jet","Snow sprites leave ice \u2022 dodge across or shatter it with a slam"],jm=n=>n.active?.snow?7:n.b;function Yi(n,e){let t=n.feats;t[e]=(t[e]||0)+1}var ko=(n,e)=>{let t={x:e.x,z:e.z};return n.nav.resolve(t),{x:t.x,z:t.z}},fs=(n,e,t=0)=>({x:n.x,z:n.z,r:e,hole:t}),mr=(n,e,t,i)=>({...fs(n,i),a:e,len:ld(.02,t)});function gr(n,e){let t=e.x-n.x,i=e.z-n.z;if(n.len){let r=t*ql(n.a)+i*od(n.a);return r>=0&&r<=n.len&&ny(t*od(n.a)-i*ql(n.a))<=n.r}let s=Hm(t,i);return s<=n.r&&s>=n.hole}function iy(n,e,t){let i=e.kind,s=Kt(e,t),r=e.a,a=ko(n,t);if(e.force=0,e.seq++,e.guard=!1,e.gold=i!=="magnet"&&i!=="wraith"&&i!=="tram"&&s<(e.elite?2.26:1.7)&&(!e.elite||e.seq%2===0),e.radius=e.elite?2.68:1.91,e.duration=e.wind=e.gold?e.elite?.77:.54:Xl[i][3],e.attack=e.gold?"counter":"field",e.tell=[],e.dest=null,!e.gold){switch(i){case"thorn":e.dest=a,e.tell=[fs(a,1.41)];break;case"kitsune":for(let o of[-1,0,1])e.tell.push(fs(Xi(a,r+Wl*.5,3.25*o),1.27));break;case"sprite":e.dest=ko(n,Xi(e,r,s+1.9)),e.tell=[mr(e,us(e,e.dest),Kt(e,e.dest),.83)];break;case"yeti":e.tell=[fs(e,5.34,1.93)];break;case"drone":{e.tell=[mr(e,r,s+2.55,.51)],e.seq%2===0&&e.tell.push(mr(Xi(a,r-Wl/2,2.9),r+Wl/2,5.8,.5));break}case"tram":e.dest=ko(n,Xi(e,r,s+2.75)),e.tell=[mr(e,us(e,e.dest),Kt(e,e.dest),1.22)];break;case"cinder":e.tell=[fs(a,1.5)];break;case"smelter":for(let o of[-1,0,1])e.tell.push(mr(e,r+o*.78,7.45,.66));break;case"skull":e.tell=[mr(e,r,6.2,.65)];break;case"jailer":e.tell=[fs(e,3.6)],e.guard=!0;break;case"comet":{let o=Wm(e,n.plates),l=o&&Kt(o,e)<6&&Kt(o,e)>1.1?o:null;e.dest=l?ko(n,Xi(l,us(l,t),zh(8,Kt(l,t)+1.5))):ko(n,Xi(e,r,s+1.9)),e.tell=l?[mr(e,us(e,l),Kt(e,l),.74),mr(l,us(l,e.dest),Kt(l,e.dest),.74)]:[mr(e,us(e,e.dest),Kt(e,e.dest),.77)];break}case"magnet":e.tell=[fs(e,3.25)];break;case"page":e.tell=[fs(a,1.29)],t.move>.3&&e.tell.push(fs(Xi(a,t.a,-2.56),1.08));break;case"wraith":e.dest=ko(n,Xi(a,t.a+Wl,2.27)),e.tell=[fs(a,1.5),fs(e.dest,1.56)];break}n.cue("unblockableTell",e)}}function ad(n,e,t,i){n.tracks.length>=15&&n.tracks.shift(),n.tracks.push({...e,kind:t,left:i,max:i})}function Bh(n,e,t){let i=n.tracks.length;n.tracks=n.tracks.filter(s=>Kt(s,e)<t||(s.len?gr({...s,r:s.r+t},e):Kt(s,e)<s.r+t)||s.len&&Kt(Xi(s,s.a,s.len),e)<t?(n.fx("ring",s,{c:s.kind==="ice"?"#acefff":"#ffbf82",r:1.91}),!1):!0),i>n.tracks.length&&(Yi(n,"shatter"),n.fx("icebreak",e),n.blast(e,t,36,"#79f9ff",e))}function Vm(n,e){!e||e.cool||e.pulse||(e.pulse=e.delay=1.01,n.cue("trap",e),Yi(n,"arm"))}function sy(n,e,t,i,s){let r=s?ld(.14,zh(.86,Kt(n,s)/(Kt(n,s)+Kt(s,e)))):0;n.jump={x:n.x,z:n.z,to:e,elapsed:0,seconds:t,high:i,via:s,turn:r}}function ry(n,e){let t=e.kind;if(e.gold){n.fx("slam",e),n.fx("ring",e,{r:e.radius,c:"#ffcb59"});for(let s of n.players)Kt(e,s)<e.radius+.15&&n.hurt(s,e.elite?13:8);return}Yi(n,t);let i=Xl[t][4];if(n.fx("wild",e,{kind:t,color:i,shapes:e.tell}),t==="sprite"&&ad(n,e.tell[0],"ice",3.3),t==="cinder"&&ad(n,e.tell[0],"coal",2.45),t==="page"&&ad(n,e.tell[0],"ink",1.68),t==="jailer")for(let s of n.plates)Kt(s,e)<10&&Vm(n,s);if(t==="comet"&&e.tell.length>1){let s=e.tell[1];n.fx("launchPad",s),n.fx("ring",s,{r:1.8,c:"#87faff"}),Yi(n,"jetBank")}if(t==="tram"){for(let s of n.blocks)s.hp>0&&gr(e.tell[0],s)&&n.smash(s,62,e);e.stun=1.1}if(t==="smelter")for(let s of n.blocks)s.hp>0&&s.kind==="tank"&&e.tell.some(r=>gr(r,s))&&n.smash(s,34,e);if(t==="wraith"&&(e.x=e.dest.x,e.z=e.dest.z,n.fx("swap",e)),e.dest&&t!=="wraith"){let s=t==="comet"&&e.tell.length>1?e.tell[1]:null;sy(e,e.dest,s?.32:t==="thorn"?.16:.19,t==="thorn"?1.07:t==="comet"?.69:.16,s)}for(let s of n.players)if(!(s.hp<=0||s.inv||s.dodging||s.flight||!e.tell.some(r=>gr(r,s)))){if(t==="skull"){let r=Wm(s,n.plates);r&&Kt(r,s)<5.2?(Vm(n,r),s.drag={a:us(s,r),left:.2,v:zh(11,Kt(r,s)*5)}):s.drag={a:us(s,e),left:.2,v:8},Yi(n,"hook")}n.hurt(s,e.elite?14:t==="skull"?6:9)}e.tell=[],e.guard=!1}function Zm(n,e,t,i){let s=e.kind,[,r,a]=Xl[s];if(e.jump){let l=e.jump,c=zh(1,(l.elapsed+=i)/l.seconds),h=l,f=l.to,u=c;l.via&&(c<=l.turn?(f=l.via,u=c/l.turn):(h=l.via,u=(c-l.turn)/(1-l.turn))),e.x=h.x+(f.x-h.x)*u,e.z=h.z+(f.z-h.z)*u,e.y=ql(u*Wl)*l.high,c>=1&&(e.jump=null,e.y=0);return}if(e.stun)return;if(e.wind>0){if(e.gold&&e.wind>.265&&e.wind-i<=.265&&n.cue("counterTell",e,!0),s==="magnet"&&!e.gold)for(let l of n.players)Kt(e,l)<7&&Kt(e,l)>1.2&&!l.flight&&!l.inv&&!l.dodging&&l.hp>0&&(Object.assign(l,Xi(l,us(l,e),i*2.18)),n.nav.resolve(l));e.wind=ld(0,e.wind-i),e.wind||(e.atk=.32,ry(n,e),e.cd=e.elite?1.76:s==="thorn"?1.09:1.61);return}if(e.atk>.13)return;let o=Kt(t,e);if(e.a=us(e,t),!e.cd&&o<a&&n.relief<=0){let l=0,c=0;for(let h of n.enemies)(h.wind||h.rushing)&&(l++,h.gold||c++);if(l<(n.duo?6:4)&&(c<(n.duo?4:3)||o<1.65)){iy(n,e,t);return}}if(o>1.15){let l=us(e,n.nav.steer(e,t)),c=s==="sprite"||s==="drone"||s==="page";l+=o>2.9?(c?.68:.4)*e.lane:0;let h=i*r*(s==="thorn"?1+.24*ql(e.age*9):1);Object.assign(e,Xi(e,l,h)),e.move=1,e.run+=i*11}}function $m(n,e){n.tracks.length&&(n.tracks=n.tracks.filter(t=>(t.left-=e)>0));for(let t of n.players)if(t.frozen=t.inked=!1,!(t.hp<=0||t.flight||t.dodging)){t.drag&&(Object.assign(t,Xi(t,t.drag.a,t.drag.v*e)),n.nav.resolve(t),(t.drag.left-=e)<=0&&(t.drag=null));for(let i of n.tracks)gr(i,t)&&(i.kind==="ice"&&(t.frozen=!0),i.kind==="ink"&&(t.inked=!0),i.kind==="coal"&&!t.inv&&n.hurt(t,6))}}var Hh={up:["KeyW"],down:["KeyS"],left:["KeyA"],right:["KeyD"],punch:["KeyJ"],kick:["KeyK"],dodge:["KeyL"],power:["KeyU"],special:["KeyI"],swap:["KeyO"]},n2={punch:["MouseRight"],kick:["KeyQ"],dodge:["Space"],power:["KeyE"],special:["KeyR"],swap:["ShiftLeft","ShiftRight"]},ay=new Set(Object.values(n2).flat()),Km=Object.values(Hh).flat(),i2={up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],punch:["Numpad1","Comma"],kick:["Numpad2","Period"],dodge:["Numpad3","Slash"],power:["Numpad4","Semicolon"],special:["Numpad5","Quote"],swap:["Numpad6","BracketLeft"]},s2={up:["ArrowUp","KeyW"],down:["ArrowDown","KeyS"],left:["ArrowLeft","KeyA"],right:["ArrowRight","KeyD"],ok:["Enter","NumpadEnter","Space"],back:["Escape"],pause:["Escape","KeyP"],map:["KeyG"],skip:["Tab"],mute:["KeyM"],full:["KeyF"]},oy=[{move:"WASD",punch:"J",kick:"K",dodge:"L",power:"U",special:"I",swap:"O"},{move:"Arrows",punch:"Num 1 \xB7 ,",kick:"Num 2 \xB7 .",dodge:"Num 3 \xB7 /",power:"Num 4 \xB7 ;",special:"Num 5 \xB7 '",swap:"Num 6 \xB7 ["}],ud={punch:2,kick:3,dodge:0,power:1,special:5,swap:4},ly={ok:0,back:1,pause:9,skip:8},Us={up:4096,down:8192,left:16384,right:32768},cy=Object.values(Us).reduce((n,e)=>n|e,0),Yl=.2,hy=new Set([...Object.values(Hh).flat(),...Object.values(i2).flat(),...Object.values(s2).flat()]),xr=new Set,Yr=new Set,Wh=new Set,Ti=new Map,ds=[{id:"keys"},null],jl=!1,Vh=()=>!jl&&ds[0]?.id==="keys"&&!ds[1],r2=n=>xr.has(n)&&!Wh.has(n),dd=n=>Yr.has(n),pd=(n,e)=>e!==void 0&&(n&1<<e)!==0,fy={x:0,z:0,held:()=>!1,tap:()=>!1};function Jm(n){let e=(t,i)=>n[t]?.some(i)||n===Hh&&Vh()&&!!n2[t]?.some(i);return{x:0,z:0,held:t=>e(t,r2),tap:t=>e(t,dd)}}var a2=[Jm(Hh),Jm(i2)];function o2(n,e,t){let i=Math.max(1,Math.hypot(e,t));n.x=e/i,n.z=t/i}function Qm(){for(let n of a2)o2(n,Number(n.held("right"))-Number(n.held("left")),Number(n.held("down"))-Number(n.held("up")))}function l2(n){return/dualsense|playstation 5|\b0ce6\b|\b0df2\b/i.test(n)?"DualSense":/dualshock|playstation|\b054c\b/i.test(n)?"PlayStation":/xbox|xinput|\b045e\b/i.test(n)?"Xbox":"Gamepad"}function uy(n,e){let t=l2(n.id),i={id:e,index:n.index,fingerprint:n.id,style:t,label:`${t} ${n.index+1}`,buttons:0,blocked:0,pressed:0,stickBlocked:!1,stickDirections:0,navigation:0,navigationPressed:0};return i.player={x:0,z:0,held:s=>pd(i.buttons&~i.blocked,ud[s]),tap:s=>pd(i.pressed,ud[s])},i}function dy(n){let e=0;for(let t=0;t<Math.min(n.length,16);t++)n[t]?.pressed&&(e|=1<<t);return e}function Gh(n,e,t){let i=e&t?.42:.6;return n>i?t:0}function c2(n,e,t){let i=dy(e.buttons),s=e.axes[0]||0,r=e.axes[1]||0,a=Math.hypot(s,r);t?(n.blocked=i,n.pressed=0,n.stickBlocked=a>Yl,n.navigationPressed=0):(n.blocked&=i,n.pressed|=i&~n.buttons&~n.blocked,a<=Yl&&(n.stickBlocked=!1)),n.buttons=i;let o=n.stickDirections;n.stickDirections=n.stickBlocked?0:Gh(-r,o,Us.up)|Gh(r,o,Us.down)|Gh(-s,o,Us.left)|Gh(s,o,Us.right);let l=i&~n.blocked&cy,c=n.stickDirections|l;n.navigationPressed|=c&~n.navigation,n.navigation=c;let h=n.stickBlocked||a<=Yl?0:(Math.min(a,1)-Yl)/((1-Yl)*a),f=+!!(l&Us.right)-+!!(l&Us.left),u=+!!(l&Us.down)-+!!(l&Us.up);o2(n.player,l?f:s*h,l?u:r*h)}function py(){try{return globalThis.navigator?.getGamepads?.()??[]}catch{return[]}}function my(n){let e=new Set,t=[];for(let s of ds)!s||s.id==="keys"||(s.pad&&Ti.get(s.pad.id)===s.pad&&!e.has(s.pad)?e.add(s.pad):(s.pad=null,t.push(s)));let i=(s,r)=>{s.id=r.id,s.pad=r,s.fingerprint=r.fingerprint,e.add(r),c2(r,n[r.index],!0)};for(let s of t){let r=Ti.get(s.id);r&&!e.has(r)&&(s.fingerprint==null||s.fingerprint===r.fingerprint)&&i(s,r)}for(let s of t)if(!(s.pad||s.fingerprint==null)){for(let r of Ti.values())if(!(e.has(r)||s.fingerprint!==r.fingerprint)){i(s,r);break}}}function fd(n=!1){let e=py();for(let[t,i]of Ti){let s=e[i.index];(!s?.connected||s.mapping!=="standard"||s.id!==i.fingerprint)&&Ti.delete(t)}for(let t of e){if(!t?.connected||t.mapping!=="standard")continue;let i=`pad${t.index}`,s=Ti.get(i);s||(s=uy(t,i),Ti.set(i,s)),c2(s,t,n||jl)}my(e)}function e2(n){return n===1&&ds[0]?.id==="keys"?1:0}function t2(n){if(!n)return null;if(n==="keys")return{id:n};let e=Ti.get(n);return{id:n,pad:e,fingerprint:e?.fingerprint}}var qe={soloKeys:Vh,takeMute(){return Yr.delete("KeyM")},classic(){return Km.some(dd)||Km.some(r2)},mouseStrike(n,e=!1){n&&Vh()?(xr.add("MouseRight"),Yr.add("MouseRight")):(xr.delete("MouseRight"),e&&Yr.delete("MouseRight"))},mouseTap(){return Yr.has("MouseRight")},poll(){Qm(),fd()},end(){Yr.clear();for(let n of Ti.values())n.pressed=0,n.navigationPressed=0},clear(){Yr.clear(),xr.delete("MouseRight");for(let n of xr)Wh.add(n);Qm(),fd(!0)},assign(n,e=null){fd(),ds=[t2(n),n!=="keys"&&e===n?null:t2(e)],qe.clear()},devices(){let n=[{id:"keys",label:"Keyboard"}];for(let{id:e,label:t}of Ti.values())n.push({id:e,label:t});return n},player(n){let e=ds[n];return e?.id==="keys"?a2[e2(n)]:e?.pad?.player??fy},tap(n){if(s2[n]?.some(dd))return!0;let e=Us[n]??0;for(let t of Ti.values())if(t.navigationPressed&e||pd(t.pressed,ly[n]))return!0;return!1},lost(){return ds.some(n=>n&&n.id!=="keys"&&!n.pad)},owner(n){let e=ds[n];return e?e.id==="keys"?ds[0]?.id==="keys"&&ds[1]?.id==="keys"?`Keyboard ${n+1}`:"Keyboard":e.pad?.label??"Controller disconnected":""},label(n,e){let t=ds[n];return t?t.id==="keys"?oy[e2(n)][e]??"":e==="move"?"Left stick / D-pad":(["DualSense","PlayStation"].includes(t.pad?.style??l2(t.fingerprint))?["Cross","Circle","Square","Triangle","L1","R1"]:["A","B","X","Y","LB","RB"])[ud[e]]??"":""}},Zl=globalThis.window;Zl?.addEventListener("keydown",n=>{let{code:e,target:t}=n;!hy.has(e)&&!(Vh()&&ay.has(e))||n.metaKey||n.ctrlKey||n.altKey||n.isComposing||t?.isContentEditable||t?.closest?.("input, textarea, select")||["Enter","NumpadEnter","Space"].includes(e)&&t?.closest?.("button, a[href], summary")||(e!=="Tab"&&n.preventDefault(),!(jl||n.repeat||xr.has(e))&&(xr.add(e),Yr.add(e)))});Zl?.addEventListener("keyup",({code:n})=>{xr.delete(n),Wh.delete(n)});Zl?.addEventListener("blur",()=>{jl=!0,xr.clear(),Wh.clear(),qe.clear()});Zl?.addEventListener("focus",()=>{qe.clear(),jl=!1});Zl?.addEventListener("gamepaddisconnected",({gamepad:n})=>{let e=Ti.get(`pad${n.index}`);e?.fingerprint===n.id&&Ti.delete(e.id)});function h2(n,e,t){let i=(t-n.h/2)/n.s,s=n.map?n.depth:1/0,r=n.tz+(i*(1+n.sin*n.cy/s)-n.cy*n.cos)/(n.sin+i*n.cos/s);return{x:n.tx+(e-n.w/2)/(n.s*n.factor(r)),z:r}}var Fs=(n,e)=>Math.hypot(e.x-n.x,e.z-n.z),Wn=128,Da=new Int16Array(Wn*Wn),md=new Int16Array(Wn*Wn),gy=[1,-1,Wn,-Wn,Wn+1,Wn-1,-Wn+1,-Wn-1];function xy(n,e,t,i){let s=Math.min(t.x,i.x)-8,r=Math.min(t.z,i.z)-8,a=Math.max(t.x,i.x)+8,o=Math.max(t.z,i.z)+8,l=[];function c(S,T){if(S.x<s-T||S.x>a+T||S.z<r-T||S.z>o+T)return;let A=Fs(S,t);l.push({x:S.x,z:S.z,rr:Math.min(T,A)**2})}for(let S of n.blocks)S.hp>0&&S.kind!=="wall"&&c(S,1.1);for(let S of e.level?.scenery??n.nav.scenery??[])c(S,S.r);function h(S,T){if(n.b){if(n.nav.sample(S,T)<.49||n.nav.wallAt(S,T))return!1}else if(Math.abs(S)>10.85||Math.abs(T)>6.8)return!1;for(let A of l)if((S-A.x)**2+(T-A.z)**2<A.rr)return!1;return!0}function f(S,T){let A=Math.ceil(Fs(S,T)*6);for(let C=1;C<A;C++)if(!h(S.x+(T.x-S.x)*C/A,S.z+(T.z-S.z)*C/A))return!1;return!0}if(!h(i.x,i.z))return[];if(f(t,i))return[i];let u=Math.min(Wn-1,Math.ceil((a-s)*2)),d=Math.min(Wn-1,Math.ceil((o-r)*2)),p=Math.round((t.x-s)*2),x=Math.round((t.z-r)*2),m=p+x*Wn,g=t.x-p*.5,y=t.z-x*.5;if(p>=u||x>=d)return[];let _=S=>({x:g+S%Wn*.5,z:y+(S>>7)*.5}),b=0,w=1,M=-1;for(md[0]=m,Da.fill(-1),Da[m]=m;b<w;){let S=md[b++],T=_(S);if(Fs(T,i)<=.72&&f(T,i)){M=S;break}for(let A of gy){let C=S+A;if(Da[C]!==-1||C%Wn<=0||C%Wn>=u||C>>7<=0||C>>7>=d)continue;let I=_(C);if(!h(I.x,I.z)){Da[C]=-2;continue}f(T,I)&&(Da[C]=S,md[w++]=C)}}if(M<0)return[];let v=[i];for(let S=M;S!==m;S=Da[S])f(_(Da[S]),v[0])||v.unshift(_(S));return v}var Pn,Xh,$l,xi,sn,Ai=[],vi=!1,vr=!1,Kl=0,Jl=0,qh=!1,xd,f2,Yh,Na,u2,vd;function Do(){vi=!1,Ai.length=0,sn=null}function yd(){vi=vr=qh=!1,xi=null,qe.mouseStrike(!1,!0)}function jh(){Do(),yd(),Xh=Pn=$l=null}function gd(n){let e=Pn.players[0],t=!sn;sn=n,Ai=xy(Pn,Xh,e,sn),(t||Na!==!Ai.length)&&(Yh=Pn.t),Na=!Ai.length,f2=Pn.t,u2=Pn.breaks,vd={x:e.x,z:e.z}}function vy(n,e,t){if(Pn&&(n!==Pn||n.nav!==$l||!t||n.mode!=="play")&&jh(),!t||!qe.soloKeys()||n.mode!=="play")return;Pn=n,Xh=e,$l=n.nav;let i=n.players[0],s=qe.player(0);(s.x||s.z||s.tap("up")||s.tap("down")||s.tap("left")||s.tap("right"))&&Do(),qe.classic()&&!vi&&!vr&&!qe.mouseTap()&&(qh=!1),xi=qh?h2(e,Kl,Jl):null,vi&&xi&&n.t-xd>.13&&n.t-f2>=.05&&(!sn||Fs(sn,xi)>.15)&&gd(xi),sn&&(!vi&&Na&&n.t-Yh>.57?Do():(u2!==n.breaks||!Na&&Fs(i,vd)>.38)&&gd(sn))}function yy(n,e){if(!Pn||Pn!==e||e.nav!==$l||!qe.soloKeys())return n;let t=e.players[0],i=n.x,s=n.z;for(;Ai.length&&Fs(t,Ai[0])<.115;)Ai.shift(),!Ai.length&&!vi&&(sn=null);if(Ai.length){let r=Ai[0],a=Math.max(.15,Fs(t,r));i=(r.x-t.x)/a,s=(r.z-t.z)/a,vd={x:t.x,z:t.z}}else sn&&!Na&&!vi&&(sn=null);return!xi&&!sn?n:{x:i,z:s,held:n.held,tap:n.tap,aim:xi}}function d2(n){if(n.target?.closest?.('#tools, button, a, input, select, textarea, [role="button"]'))return!0;for(let e of document.querySelectorAll(".hud .readouts > *, .hud .mini")){let t=e.getBoundingClientRect();if(n.clientX>=t.left&&n.clientX<=t.right&&n.clientY>=t.top&&n.clientY<=t.bottom)return!0}return!1}function p2(n){Kl=n.clientX,Jl=n.clientY,qh=!0,xi=h2(Xh,Kl,Jl)}var Ua=globalThis.window;Ua?.addEventListener("mousedown",n=>{!Pn||n.button!==0&&n.button!==2||n.ctrlKey||n.metaKey||n.altKey||d2(n)||(n.preventDefault(),p2(n),n.button?(vi||Do(),vr=!0,qe.mouseStrike(!0)):(vi=!0,xd=Yh=Pn.t,gd(xi)))});Ua?.addEventListener("mousemove",n=>{if(!(!Pn||n.clientX===Kl&&n.clientY===Jl)){if(d2(n)){vi&&Do(),yd();return}p2(n),vi&&Fs(xi,sn)>.2&&(xd=-1)}});Ua?.addEventListener("mouseup",n=>{n.button===0&&(vi=!1),n.button===2&&(vr=!1,qe.mouseStrike(!1))});Ua?.addEventListener("contextmenu",n=>{Pn&&n.preventDefault()});Ua?.addEventListener("mouseout",n=>{Pn&&!n.relatedTarget&&(vi&&Do(),yd())});for(let n of["blur","pagehide","pointercancel"])Ua?.addEventListener(n,jh);Ua?.document?.addEventListener("visibilitychange",jh);function _y(n,e){if(Pn!==n||n.nav!==$l||!xi&&!sn)return;let t=e.ctx,i="#0c1230",s="#6afff0",r=Math.max(.82,Math.min(1.44,e.h/760));function a(o,l=2){t.strokeStyle=i,t.lineWidth=l+2.8,t.stroke(),t.strokeStyle=o,t.lineWidth=l,t.stroke()}if(t.save(),t.lineCap="round",t.lineJoin="round",sn){let o=n.players[0],l=e.X(sn.x,sn.z),c=e.Y(sn.z);if(Ai.length&&Fs(o,sn)>1.15){t.save(),t.globalAlpha=.62,t.beginPath(),t.moveTo(e.X(o.x,o.z),e.Y(o.z));for(let f of Ai)t.lineTo(e.X(f.x,f.z),e.Y(f.z));t.setLineDash([1,12*r]),a(s,2.6*r),t.restore()}t.save(),t.translate(l,c),t.scale(r,r);let h=14+(e.reduce?0:7*Math.max(0,1-(n.t-Yh)*6));if(t.beginPath(),Na){for(let f of[-1,1])t.moveTo(-9,9*f),t.lineTo(9,-9*f);a("#ff575b",3)}else t.ellipse(0,0,h,h*.57,0,0,Math.PI*2),t.moveTo(-5,-19),t.lineTo(0,-14),t.lineTo(5,-19),a(s);t.restore()}if(xi&&(!sn||vr||Fs(xi,sn)>.54)){t.translate(Kl,Jl),t.scale(r,r),t.beginPath();for(let o=0;o<4;o++)t.rotate(Math.PI/2),t.moveTo(8,0),t.lineTo(vr?17:13,0);a(vr?"#ffcc4b":"#fff8dc",vr?2.6:1.65)}t.restore()}function by(){return{enabled:!!Pn,aim:xi,destination:sn,valid:sn?!Na:null,path:Ai,held:vi,striking:vr}}var Fa={update:vy,wrap:yy,paint:_y,reset:jh,inspect:by};var{hypot:bd,sin:_d,cos:Zh,PI:My,floor:za,max:yr,min:_r}=Math,m2=(n,e)=>bd(n.x-e.x,n.z-e.z);function jr(n){let e=n|0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Sy=[[],["Firefly Steps","Shrine of Rain","Old Mill","Fox Garden","The Cedar Throne","Moonlit Hollow","Lantern Run","Reed Crossing","Koi Bend","Windbell Hill","Cloud Fork","Echo Grove","Hidden Spring"],["Monroe Station","Signal Plaza","Flood Market","Reactor Nine","Overpass Zero","The Arcade","Canal Walk","Miso Row","Ghost Track","Rain Exchange","Tower Loop","Sky Bank","Service Pier"],["Ash Landing","Coal Cathedral","Pressure Gate","Copper Works","Heart Furnace","Cinder Vault","Boiler Run","Soot Alley","The Gantry","Steam Spine","Iron Orchard","Slag Pond","Lost Kiln"],["The Vestibule","Veil Library","Broken Stars","Echo Choir","Crown of Night","Secret Stacks","The Long Index","Mirror Garden","The Orrery","Dusk Aisle","Cipher Walk","Silent Bell","Lost Chapter"],["Drowned Chapel","Sable Catacombs","Chain Gallery","The Ossuary","Throne of Chains","Reliquary","Catwalk of Embers","Cistern","Candle Crypt","Sunken Nave","Abbey Stairs","Silent Gaol","The Well"],["Escape Pod 07","Solar Observatory","Flight Deck","Dark Matter Array","The Flagship","Comet Cache","Star Rails","Relay Station","Salvage Bay","Tether Port","Docking Ring","Moon Elevator","Thruster Core"]],g2=[[[0,0,6],[8,-1,4.8],[13,-2.7,3.8],[17,0,3.55],[20,0,3.5]],[[0,0,5],[7,3.2,4],[12,4.2,3.3],[17,0,3.5],[20,0,3.5]],[[0,0,6],[11,0,4.9],[16,0,3.5],[20,0,3.5]],[[0,0,5.4],[9,1.65,5.7],[14,-1.65,3.7],[18,0,3.5],[20,0,3.5]],[[0,0,6],[8,-3,3.3],[13,-3,3.4],[17,0,3.5],[20,0,3.5]]],wy=[[[0,0,5],[10,0,4],[10,5,3.65],[16,5,3.65],[16,0,3.65],[20,0,3.45]],[[0,0,6],[12,0,3.3],[20,0,3.45]],[[0,0,5],[8,5,4],[14,5,3.35],[18,0,3.5],[20,0,3.45]]],Ty=[[[0,0,7],[9,-6,3.4],[14,-6,3.3],[20,0,3.5]],[[0,0,6],[10,0,3],[12,0,5],[17,0,3],[20,0,3.5]],[[0,0,5],[9,4,4],[16,-2,3],[20,0,3.5]]],x2=40;function $h(n,e){let t=jr((e^Math.imul(n,120918037))>>>0),i=H=>H[za(t()*H.length)],s=H=>{for(let K=H.length-1;K>0;K--){let ue=za(t()*(K+1));[H[K],H[ue]]=[H[ue],H[K]]}return H},r=[],a=[],o=[],l=[],c=[],h=[],f=[],u=[],d=(H,K)=>r.find(ue=>ue.j===H&&ue.k===K);function p(H,K){let ue={id:r.length,j:H,k:K,x:H*x2,z:K*x2,ports:[],seen:!1,discovered:!1};return r.push(ue),ue}function x(H,K){H.ports.includes(K.id)||(H.ports.push(K.id),K.ports.push(H.id),a.push({a:H.id,b:K.id}))}let m=[[0,-1],[-1,0],[1,0],[0,1]],g=p(0,0);for(x(g,p(0,-1)),x(g,p(t()<.5?-1:1,0));r.length<12;){let H=[];for(let E of r)for(let[W,de]of m){let oe=E.j+W,Me=E.k+de;oe<-2||oe>2||Me>0||Me<-3||d(oe,Me)||(H.push([E,oe,Me]),de<0&&H.push([E,oe,Me]))}let[K,ue,P]=i(H);x(K,p(ue,P))}let y=[];for(let H of r)for(let[K,ue]of m.slice(2)){let P=d(H.j+K,H.k+ue);P&&!H.ports.includes(P.id)&&y.push([H,P])}for(let[H,K]of s(y).slice(0,3))x(H,K);function _(H){let K=r.map(()=>1e3),ue=[H];K[H.id]=0;for(let P of ue)for(let E of P.ports)K[E]>K[P.id]+1&&(K[E]=K[P.id]+1,ue.push(r[E]));return K}let b=_(g);for(let H of r)H.steps=b[H.id];let w=s(r.slice(1)).sort((H,K)=>K.steps-H.steps),M=w.shift();function v(H,K){let ue=new Set([g]);for(let P of ue)for(let E of P.ports)r[E]!==H&&r[E]!==K&&ue.add(r[E]);return ue.size===r.length-(K?2:1)}let S=H=>w.splice(w.indexOf(H),1)[0],T=w.slice().sort((H,K)=>H.ports.length-K.ports.length),A=S(T.find(H=>H.steps>1&&v(H))||T.find(H=>v(H))||w[0]),C=S(T.find(H=>H!==A&&v(A,H))||w.at(-1)),I=v(A,C),k=I||v(A),L=S(w.find(H=>H.steps===1)||w.at(-1)),D=S(w.slice().sort((H,K)=>m2(L,K)-m2(L,H))[0]),O=S(w.find(H=>H.steps===2)||w[0]),z=S(i(w)),Z=[g,L,D,O,M,A,z,...w,C];for(let[H,K]of Z.entries()){K.name=Sy[n][H],K.role=["start","seal","seal","seal","boss","vault","trail"][H]||(K===C?"cache":"wild"),K.variant=H,K.r=K===M?14:K===g?11.3:K.role==="wild"?7.5+t()*2.5:K===A?10:11,K.form=za(t()*4),K.loot=!1,l.push({x:K.x,z:K.z,r:K.r});for(let ue=0;ue<6;ue++){let P=ue*My/3+.35*t(),E=K.r*(.55+t()*.35);l.push({x:K.x+Zh(P)*E,z:K.z+_d(P)*E,r:3+t()*2.25})}}let V=n===1?{x:L.x,z:L.z}:null;V&&(L.snow=!0,L.name="Snowbell Shrine");function $(H,K){let ue=K.j-H.j,P=K.k-H.k,E=i(n===5?wy:n===6?Ty:g2),W=t()<.5?-1:1;function de(oe,Me=1){let Ce;for(let[ce,he,Te]of oe){let Ge={x:H.x+ue*ce-P*he*W,z:H.z+P*ce+ue*he*W,r:Te*Me};Ce&&o.push({a:Ce,c:Ge}),Ce=Ge}}de(E),H.form===2&&E!==g2[2]&&de([[0,0,4],[8,W*6,3],[14,W*6,2.8],[18,0,3]],.85)}for(let H of a){let K=r[H.a],ue=r[H.b];$(K,ue),$(ue,K);let P=(K.x+ue.x)/2,E=(K.z+ue.z)/2,W=K.k===ue.k;H.x=P,H.z=E,H.horiz=W,I&&(K===C||ue===C)||k&&(K===A||ue===A)?u.push({x:P,z:E,horiz:W,id:u.length,secret:K===A||ue===A}):(t()<.68||K===g)&&f.push({x:P,z:E,horiz:W})}let q=_r(...r.map(H=>H.x))-23,te=_r(...r.map(H=>H.z))-23,Y=yr(...r.map(H=>H.x))-q+24,U=24-te,X=.5,j=Y*2,ae=U*2,J=j*ae,se=new Float32Array(J).fill(-40),Ee=new Float32Array(J).fill(45);function ge(H,K,ue){let P=K.x-H.x,E=K.z-H.z,W=P*P+E*E||1,de=yr(0,za((_r(H.x,K.x)-q-20)*2)),oe=_r(j,(yr(H.x,K.x)-q+20)*2),Me=yr(0,za((_r(H.z,K.z)-te-20)*2)),Ce=_r(ae,(yr(H.z,K.z)-te+20)*2);for(let ce=Me;ce<Ce;ce++)for(let he=de;he<oe;he++){let Te=ce*j+he,Ge=he*.5+q-H.x,F=ce*.5+te-H.z,le=_r(1,yr(0,(Ge*P+F*E)/W)),ve=Math.sqrt((Ge-le*P)**2+(F-le*E)**2);if(n>=5){let Se=Math.abs(Ge-le*P),Ie=Math.abs(F-le*E),De=yr(Se,Ie);ve=n===5?De+.06*_r(Se,Ie):yr(De,(Se+Ie)*.71)}se[Te]=yr(se[Te],H.r+(K.r-H.r)*le-ve),ue&&(Ee[Te]=_r(Ee[Te],ve))}}for(let H of l)ge(H,H,!1);for(let{a:H,c:K}of o)ge(H,K,!0);for(let H=0;H<ae;H++)for(let K=0;K<j;K++){let ue=H*j+K,P=K*.5+q,E=H*.5+te;n<5&&(se[ue]+=.43*_d(P*.86+Zh(E*1.2))+.39*Zh(E*.75+P*.51)+.21*_d(E*2.37+P*1.3)+.09*Zh(E*4.31-P*3.42))}let Ae=(H,K,ue=se)=>{if(H=(H-q)*2,K=(K-te)*2,H<0||H>=j-1||K<0||K>=ae-1)return-30;let P=H|0,E=K|0,W=E*j+P;return H-=P,K-=E,(ue[W]+H*(ue[W+1]-ue[W]))*(1-K)+(ue[W+j]+H*(ue[W+j+1]-ue[W+j]))*K},Re={W:j,H:ae,minX:q,minZ:te,w:Y,d:U,unit:X,data:se,road:Ee,sample:Ae};function ie(H,K){return u.find(ue=>!ue.broken&&Math.abs(H-ue.x)<(ue.horiz?1.02:5.6)&&Math.abs(K-ue.z)<(ue.horiz?5.6:1.02))}function ne(H){let K=H.boss?.91:H.rad?.39:.45,ue=Ae(H.x,H.z);if(ue<K){for(let E=0;E<4&&ue<K;E++){let W=Ae(H.x+.34,H.z)-Ae(H.x-.34,H.z),de=Ae(H.x,H.z+.34)-Ae(H.x,H.z-.34),oe=(K-ue+.018)/(bd(W,de)||1);H.x+=W*oe,H.z+=de*oe,ue=Ae(H.x,H.z)}if(ue<.08)if(H.safeX!=null)H.x=H.safeX,H.z=H.safeZ;else{let E=pe(H);H.x=E.x,H.z=E.z}}let P=ie(H.x,H.z);if(P){let E=P.horiz?"x":"z";H[E]=P[E]+(H[E]<P[E]?-1:1)*1.04}H.safeX=H.x,H.safeZ=H.z}function pe(H){let K=g,ue=1/0;for(let P of r){let E=(H.x-P.x)**2+(H.z-P.z)**2;E<ue&&(ue=E,K=P)}return K}let we=Y,xe=U,Ue=new Map,Oe=new Uint8Array(we*xe);for(let H=0;H<Oe.length;H++)Oe[H]=se[2*(H%we)+2*za(H/we)*j]>.83?1:0;let lt=H=>({x:H%we+q,z:za(H/we)+te}),ht=[1,-1,we,-we,1+we,1-we,-1+we,-1-we];function ut(H){let K=Math.round(H.x-q)+Math.round(H.z-te)*we;if(Oe[K])return K;for(let ue of ht)if(Oe[K+ue])return K+ue;return-1}function B(H){if(Ue.has(H))return Ue.get(H);let K=new Int32Array(Oe.length).fill(-1),ue=new Int32Array(Oe.length),P=1;K[H]=H,ue[0]=H;for(let E=0;E<P;E++){let W=ue[E];for(let de=0;de<8;de++){let oe=W+ht[de];Oe[oe]&&K[oe]<0&&(K[oe]=W,ue[P++]=oe)}}return Ue.size>6&&Ue.delete(Ue.keys().next().value),Ue.set(H,K),K}function nn(H,K){let ue=K.x-H.x,P=K.z-H.z,E=Math.ceil(bd(ue,P)*1.45);for(let W=1;W<E;W++)if(Ae(H.x+ue*W/E,H.z+P*W/E)<.58)return!1;return!0}function dt(H,K){if(nn(H,K))return K;let ue=ut(H),P=ut(K);if(ue<0||P<0)return K;let E=B(P),W=E[ue];if(W<0)return K;for(let de=0;de<7&&W!==P&&nn(H,lt(E[W]));de++)W=E[W];return lt(W)}let Lt=()=>r.filter(H=>H.discovered);function Pe(H,K){return B(ut(K))[ut(H)]>=0}return{b:n,seed:e,snowCenter:V,sites:r,edges:a,start:g,boss:M,vault:A,trail:z,stash:C,bridges:f,walls:u,objects:c,decor:h,terrain:Re,nearest:pe,resolve:ne,steer:dt,sample:Ae,wallAt:ie,seen:Lt,connected:Pe}}var Md={yard:["Preston","Shuki! Taco! One round of karate, then we play fetch!"],rain:["Preston","Uh, Yuki? The ball stopped. And the rain\u2019s going UP."],city:["Preston","That\u2019s our street! Why is it floating? Wait\u2026 that blue paw print is Shuki\u2019s."],mech:["Preston","That mantle powered up my suit! I call it the Pup Retriever 9000."],orbit:["Preston","We\u2019re in orbit! Those blue jets can launch us across."],reunion:["Preston","Shuki! Taco! Never do that again. Okay, one more hug."],retry:["Preston","Last time got rough. On gold, dodge, then hit back!"],practice:["Yuki","Best of three, Preston. Loser dries both corgis."],jump:["Yuki","He took Shuki and Taco! Come on. We\u2019re going in."],sniff:["Yuki","Shuki found another rift. And I think that\u2019s Taco drool."],magic:["Yuki","Very subtle. I\u2019ll use my starburst to clear a path."],crypt:["Yuki","A dungeon? Watch the floor. Those spikes are moving!"],drift:["Yuki","I see the archive! Hang on, pups. We\u2019re coming!"],bait:["Yuki","Taco hid his ball in the lock! One good hit and they\u2019re free."],home:["Yuki","Back home. Rain\u2019s falling the right way. And you still have to dry the dogs."],portal:["Yuki","Portal open!"],vault:["Yuki","Vault unlocked!"],team2:["Yuki","We linked it!"],rescue:["Yuki","You\u2019re safe!"],secret:["Yuki","A secret path!"],danger:["Yuki","Look out!"],laser:["Preston","Laser up!"],team:["Preston","Right through!"],mechup:["Preston","Mech online!"],counter:["Preston","My turn!"],steal:["Rift Collector","Two noses that can sniff out hidden worlds. Just what my collection needs."],chains:["Rift Collector","Every lock has a key. Yours is buried here."],guard:["Rift Collector","Sit. Stay. Stop opening portals in my archive!"],fall:["Rift Collector","My perfect collection! Is that\u2026 a tennis ball?"],boss4:["Rift Collector","Two more trophies for my collection."],phase4:["Rift Collector","You belong to me!"],boss1:["Briar Crown","My thorns remember every footstep."],phase1:["Briar Crown","Roots, take them!"],boss2:["Overcurrent","Trespassers detected. Initiating blackout."],phase2:["Overcurrent","Voltage limit removed."],boss3:["The Bellows","I smell iron in your bones."],phase3:["The Bellows","Feed the furnace!"],boss5:["The Gaoler","Two empty cells. How convenient."],phase5:["The Gaoler","Lock every door!"],boss6:["Night Admiral","Even the stars obey my orders."],phase6:["Night Admiral","All guns, fire!"],brute:["Brute","Run while you can!"],brute2:["Brute","Time to smash!"],seer:["Seer","I see your fear."],seer2:["Seer","No hiding now."]};var Oa=document.createElement("div");Oa.className="subtitle";document.body.append(Oa);var fn,Ql,v2,Sd=new Set,Gt=null,tc=0,ec=1,No=.85,Uo=0;function y2(){if(fn){Ql?.resume().catch(()=>{});return}if(fn=new Audio,fn.preload="auto",location.protocol.startsWith("http"))try{Ql=new AudioContext;let n=Ql.createMediaElementSource(fn);v2=Ql.createGain(),n.connect(v2).connect(Ql.destination)}catch{}}function Fo(n=!1){Uo++,fn&&(fn.pause(),fn.onended=null,fn.onerror=null),Gt=null,Oa.hidden=!0,Oa.textContent="",n&&(Sd.clear(),tc=0)}function _2(){let n=Uo;fn.play().catch(()=>{n===Uo&&Gt&&(Gt.failed=!0)})}function Kh(n,e=1,t=!1){if(!Md[n]||!fn||!t&&(Sd.has(n)||e<3&&tc>0||Gt&&Gt.priority>=e))return!1;Fo();let[i,s]=Md[n];if(Gt={id:n,priority:e,panel:t,paused:!1,time:0,limit:Math.max(2.3,s.length*.064)},!t){Sd.add(n),Oa.hidden=!1;let a=document.createElement("strong");a.textContent=i+"  /  ",Oa.replaceChildren(a,s)}tc=t?0:e<3?6.8:4;let r=Uo;return fn.onended=()=>{r===Uo&&Gt&&(Gt.done=!0)},fn.onerror=()=>{r===Uo&&Gt&&(Gt.failed=!0)},fn.src="assets/vo/"+n+".mp3",fn.volume=No*.78,_2(),!0}function b2(n,e,t){No=e;let i=document.hidden||!["comic","play"].includes(t);i||(tc=Math.max(0,tc-n)),fn&&Math.abs(fn.volume-No*.78)>1e-4&&(fn.volume=No*.78),Gt&&(Gt.paused!==i&&(Gt.paused=i,i?fn.pause():Gt.done||_2()),Oa.hidden=i||Gt.panel,i||(Gt.time+=n),((Gt.failed||Gt.done)&&Gt.time>Gt.limit||Gt.time>9)&&Fo());let s=!i&&Gt&&No&&!Gt.failed&&!Gt.done?.64:1;return ec+=(s-ec)*Math.min(1,n*(s<ec?17:3.8)),ec}function wd(){return{id:Gt?.id,playing:!!fn&&!fn.paused,offset:fn?.currentTime,failed:!!Gt?.failed,duck:ec,level:No}}var M2=new WeakMap;function Ay(n,e){let{W:t,H:i,data:s,road:r,minX:a,minZ:o,unit:l}=n.terrain,c=M2.get(n);if(!c){let x=document.createElement("canvas");x.width=t,x.height=i;let m=x.getContext("2d");c={canvas:x,c:m,ink:m.createImageData(t,i),count:0},M2.set(n,c)}if(c.count===e.count)return c.canvas;let h=c.ink.data,f=t,u=0,d=i,p=0;for(let x=c.count;x<e.count;x++){let m=e.trail[x],g=m%t,y=Math.floor(m/t),_=s[m],b=r[m],w=4*m;f=Math.min(f,g),u=Math.max(u,g),d=Math.min(d,y),p=Math.max(p,y);let M=_<.82?8909292:b<1.95?13087619:3702676;n.snowCenter&&Math.hypot(a+g*l-n.snowCenter.x,o+y*l-n.snowCenter.z)<23&&(M=b<2?10207200:13691126);let v=m*3319%41*.24+Math.min(6,_)*1.4;h[w]=(M>>16)+v,h[w+1]=(M>>8&255)+v,h[w+2]=(M&255)+v,h[w+3]=255}return c.count=e.count,c.c.putImageData(c.ink,0,0,f,d,u-f+1,p-d+1),c.canvas}function Jh(n,e,t){let i=n.getContext("2d"),s=n.width,r=n.height,a=e.nav,o=Fh(a),{minX:l,minZ:c,w:h,d:f,unit:u}=a.terrain,d=e.players.find(T=>T.hp>0)||e.players[0],p=t?Math.min(11,(s-194)/Math.max(1,(o.x1-o.x0)*u),(r-130)/Math.max(1,(o.z1-o.z0)*u)):s/54,x=t&&o.count?l+(o.x0+o.x1)*u*.5:d.x,m=t&&o.count?c+(o.z0+o.z1)*u*.5:d.z,g=T=>s*.5+(T-x)*p,y=T=>r*.5+(T-m)*p,_=i.createRadialGradient(s*.46,r*.41,0,s*.46,r*.41,s*.66);_.addColorStop(0,"#291c53"),_.addColorStop(.58,"#13142f"),_.addColorStop(1,"#080a1f"),i.fillStyle=_,i.fillRect(0,0,s,r);let b=10*p;i.beginPath();for(let T=(g(0)%b+b)%b;T<s;T+=b)i.moveTo(T,0),i.lineTo(T,r);for(let T=(y(0)%b+b)%b;T<r;T+=b)i.moveTo(0,T),i.lineTo(s,T);i.strokeStyle="#a393ff21",i.lineWidth=1,i.stroke(),i.fillStyle="#cfc6ff45";for(let T=0;T<(t?96:16);T++){let A=s*((T*139+19)%521)/521,C=r*((T*311+7)%617)/617;i.fillRect(A,C,T%3?1:2,2)}i.drawImage(Ay(a,o),g(l-u*.5),y(c-u*.5),h*p,f*p),i.lineJoin="round",i.textAlign="center",i.textBaseline="middle";let w=t?e.players.map(T=>({x:g(T.x),y:y(T.z),rx:26,ry:26})):null,M=[];function v(T,A,C,I=21){let k=g(T.x),L=y(T.z);t&&w.push({x:k,y:L,rx:I*.53,ry:I*.53}),i.font="bold "+I+"px system-ui",i.lineWidth=5,i.strokeStyle="#080726",i.strokeText(A,k,L),i.fillStyle=C,i.fillText(A,k,L)}for(let[T,A]of o.hits)T.broken||v(A,"\xD7","#ff8e51",t?26:21);for(let T of a.sites){if(!T.discovered||!gi(a,T))continue;let A=T.done?"#71ffc9":T.role==="boss"?"#ff537e":T.role==="seal"?"#ffe569":"#c6f5ff",C=T.done?"\u2713":{boss:"\u265B",seal:"\u25C6",start:"\u2605",vault:"\u2726",trail:"\u2724",cache:"\u2727"}[T.role]||"\u2022",I=e.players.some(k=>Math.hypot(k.x-T.x,k.z-T.z)*p<31);I||v(T,C,A,t?28:23),T.snow&&!I&&gi(a,{x:T.x,z:T.z-4})&&v({x:T.x,z:T.z-4},"\u2744","#aef4ff",t?24:18),t&&M.push({x:g(T.x),y:y(T.z),text:(I?C+"  ":"")+T.name.toUpperCase()})}for(let T of e.things)!T.gone&&gi(a,T)&&["paw","crystal","chest","gear","gate"].includes(T.kind)&&v(T,T.kind==="crystal"?"\u25C8":"\u2726",T.lit?"#62ffc4":"#ffe173");if(!t)for(let T of e.enemies)T.hp>0&&Gm(a,T)&&(i.fillStyle="#ff5773",i.beginPath(),i.arc(g(T.x),y(T.z),4,0,7),i.fill());if(t){i.font="21px Type",i.lineWidth=6,i.strokeStyle="#090822",i.fillStyle="#fffbea";for(let T of M){let A=i.measureText(T.text).width/2+7,C=15,I=Math.min(s-A-4,Math.max(A+4,T.x));for(let k of[33,-33,54,-54,72,-72]){let L=T.y+k;if(!(L<C+3||L>r-C-3||w.some(D=>Math.abs(D.x-I)<A+D.rx&&Math.abs(D.y-L)<C+D.ry))){w.push({x:I,y:L,rx:A,ry:C}),i.strokeText(T.text,I,L),i.fillText(T.text,I,L);break}}}}let S=e.duo&&Math.hypot(e.players[0].x-e.players[1].x,e.players[0].z-e.players[1].z)*p<28;for(let T of e.players){let A=g(T.x),C=y(T.z);i.save(),i.translate(A,C),i.rotate(-T.a),i.scale(t?1.18:1.13,t?1.18:1.13),i.beginPath(),i.arc(0,0,13,0,Math.PI*2),i.fillStyle="#080624ae",i.fill(),i.beginPath(),i.moveTo(0,16),i.lineTo(-10,-9),i.lineTo(0,-6),i.lineTo(10,-9),i.closePath(),i.lineWidth=6,i.strokeStyle="#08051b",i.stroke(),i.lineWidth=1.4,i.strokeStyle="#fff9c9",i.stroke(),i.fillStyle=T.hp<=0?"#aaa2c5":T.hero?"#3afff4":"#ff9026",i.fill(),i.restore()}if(S)for(let T of e.players){let A=T.i?-Math.PI*.45:Math.PI*.55;i.beginPath(),i.arc(g(T.x),y(T.z),19,A,A+.9*Math.PI),i.strokeStyle="#100a20",i.lineWidth=7,i.stroke(),i.strokeStyle=T.hero?"#3afff4":"#ff9026",i.lineWidth=3,i.stroke()}if(i.font=t?"bold 22px Type":"19px Type",i.fillStyle="#fff8cb",i.fillText("N",t?s-32:s/2,t?28:14),t){let A=r-36;i.strokeStyle="#8de7ff",i.lineWidth=2,i.beginPath(),i.moveTo(36,A-5),i.lineTo(36,A),i.lineTo(36+10*p,A),i.lineTo(36+10*p,A-5),i.stroke(),i.font="18px Type",i.fillText("10 m",36+p*5,A-16)}}var S2=["Preston","Yuki"],n0=["#ff962c","#21f6e8"],Zr=["Monroe, WA","Cedarfall","Neon Monroe","Emberworks","The Last Archive","The Hollow Keep","Perihelion Station"],Td=["","stag","volt","forge","king","gaoler","admiral"],Ad={stag:"Briar Crown",volt:"Overcurrent",forge:"The Bellows",king:"The Rift Collector",gaoler:"The Gaoler",admiral:"Night Admiral"},Ed=[[],["Briar Greaves","Every dodge strikes nearby foes with thorns."],["Dynamo Mantle","Every fourth hit releases lightning. Fill the meter for Mech or Starburst."],["Ember Heart","Lethal damage ignites a second life once per encounter."],["Chains of Dawn","A perfect evade sends a shockwave through the crowd."],["Orbital Boots","Dodge farther and blast away projectiles on landing."]],Ba=[["Iron knuckles","Punches hit 35% harder.","punch",.35,"STRIKE"],["Cyclone heel","Kicks hit 32% harder and reach farther.","kick",.32,"STRIKE"],["Afterburn","Dodge 24% sooner and leave an explosive echo.","dash",1,"SPEED"],["Lunchbox","Gain 26 max health and restore 45 HP.","heart",26,"GUARD"],["Overclock","Laser and portal recharge 20% faster.","speed",1,"TECH"],["Wild spark","Gain 12% critical chance. Critical hits deal double damage.","crit",.12,"POWER"],["Life thread","Recover 2 HP for every eight defeated foes.","leech",2,"GUARD"],["Chain reaction","Defeated foes explode for 12 damage.","pop",12,"MAGIC"],["Star lens","Link beams gain 40% damage and a wider blast.","link",.4,"MAGIC"],["Quick hands","Shorten karate recovery by 12%.","fast",1,"SPEED"],["Force field","Reduce incoming damage by 12%.","guard",.12,"GUARD"],["Flux drive","Karate builds 45% more special charge.","charge",.45,"TECH"]],nc=[["Moon tag","Start with 12 extra max HP."],["Copper bell","Gain 6% critical chance."],["Sun tag","Heal 8 more HP after each encounter."],["Cloud bell","Start each world with 40% special charge."],["Twin stars","All karate attacks deal 10% more damage."]],Nn=(n,e,t)=>Math.max(e,Math.min(t,n)),We=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),{PI:Qh,sin:Ei,cos:qn}=Math;function Ct(n,e){return Math.atan2(e.x-n.x,e.z-n.z)}function zo(n){n.yard&&(n.x=Nn(n.x,-10.85,10.85),n.z=Nn(n.z,-6.8,6.8))}function ji(n,e,t){n.x+=Ei(e)*t,n.z+=qn(e)*t,zo(n)}function zs(n,e,t=()=>!0){let i=1/0,s=null;for(let r of e)if(r.hp>0&&t(r)){let a=We(n,r);a<i&&(i=a,s=r)}return s}function e0(n,e,t){for(let i of e)n[i]>0&&(n[i]=Math.max(0,n[i]-t))}var t0=class{constructor(e,t,i,s=()=>{},r=!1){Object.assign(this,{duo:e,seed:t,rng:t,save:i,emit:s,hard:r}),this.feats={},this.lessons=new Set,this.stats={heart:0,punch:0,kick:0,dash:0,speed:0,crit:.05+(i.rare>=2?.06:0),leech:0,pop:0,link:0,fast:0,guard:0,charge:0},this.discs=0,this.build=[],this.hp=120+(i.rare?12:0),this.t=this.time=this.kills=this.links=this.chests=this.combo=this.chain=this.record=0,this.players=Array.from({length:e?2:1},(a,o)=>({i:o,hero:o,hp:this.hp,run:0,meter:0,strikes:0})),this.counters=this.evades=this.jetFlights=this.traps=this.reverse=this.multi=this.attackHits=0,this.breaks=0,this.cascades=0,this.launches=0,this.slams=0,this.flurries=0,this.rams=0,this.sync=0,this.supers=0,this.miles=0,this.power=!1,this.armor=0,this.room(0,0)}rand(){return(this.rng=Math.imul(this.rng,1664525)+1013904223>>>0)/4294967296}fx(e,t,i={}){this.emit(e,{x:t.x,z:t.z,...i})}say(e,t="",i=2.6){this.emit("notice",{text:e,sub:t,dur:i})}room(e,t,i=0){Object.assign(this,{b:e,r:t,route:i,boss:t===3,mode:"play",elapsed:0,wait:0,stall:0,combo:0,chain:0,gate:!1,enemies:[],shots:[],zones:[],things:[],schedule:[],link:null,clear:!1,tutorial:[0,0,0],vault:!1,crystals:0,wave:0,doneWaves:!1}),this.tracks=[],this.lesson=null,this.pendingCue=null,this.lastPriority=0,this.readyTime=0,this.plates=[],this.polar=null,this.relief=0,this.pulseBark=0,this.eliteTime=0,this.tellTime=0,this.memory=e===1&&this.save.lost,this.name=e?this.boss?Ad[Td[e]]:t===0?["","The fox steps","Main Street","Boiler bridge","Hall of echoes"][e]:t===1?i?"Nest district":"The long watch":"The hidden trail":"Backyard dojo";for(let s of this.players)s.hp<=0&&(s.hp=this.hp*.5),s.yard=!e,s.safeX=s.safeZ=null,s.counter=s.feedback=s.flight=s.boost=s.escape=0,s.air=0,s.y=0,s.freeze=s.jabs=0,s.lastKey="",s.chainMoves="",s.heat=s.rail=0,s.drag=null,s.frozen=s.inked=!1,Object.assign(s,{x:this.duo?s.i?1.5:-1.5:0,z:e?3.8:1.6,a:Qh,move:0,dash:0,inv:1,hit:0,cd:0,atk:0,kind:"jab",combo:0,seq:0,dodging:0,cast:0,cool:[0,0],mech:0,revive:0,reborn:!1,queued:null}),!t&&this.save.rare>=4&&e>0&&(s.meter=Math.max(s.meter,40));if(this.nav=e?$h(e,this.seed):{resolve:zo,steer:(s,r)=>r},this.prisons=null,this.hazard=4,this.trail=!1,this.tracked=0,this.field=null,this.seals=0,this.mapTime=0,this.blocks=[],this.residue=[],this.sequence=[],this.active=null,this.seen=0,this.front=null,!e)this.spawn("dummy",-1.6,-.4),this.spawn("dummy",1.6,-.4);else{let s=this.nav;this.field=s.start,this.name=s.start.name;for(let r of s.sites){if(r.pack=[],r.done=!1,r.started=!1,r.wave=0,r.t=0,r.mark=0,r.role==="vault"){for(let a of[-5,5])this.things.push({x:r.x+a,z:r.z,kind:"crystal",hp:1});this.things.push({x:r.x,z:r.z+4,kind:"paw"})}if(r.role==="trail"&&(this.scent=[[-6,3],[-4,-5],[6,-2],[5,5]].map(([a,o])=>[r.x+a,r.z+o]),this.markTrail()),r.role==="cache"&&this.things.push({kind:"cache",x:r.x,z:r.z}),!["boss","vault","trail"].includes(r.role)){let a=r.variant%3-1;for(let o=0;o<3;o++){let l=r.x-5+o*1.36,c=r.z-3.7-a*.65;this.blocks.push({x:l,z:c,hp:26,max:26,rad:.64,kind:o===0?"crate":"tank",hit:0})}}}for(let[r,a]of s.edges.entries())e>=5&&!s.walls.some(o=>We(o,a)<1)&&this.plates.push({x:a.x,z:a.z,horiz:a.horiz,pulse:0,cool:0}),!(r%4!==2||s.walls.some(o=>We(o,a)<1))&&this.blocks.push({kind:"crate",x:a.x+(a.horiz?1:2.05),z:a.z+(a.horiz?-2.05:1),hp:21,max:21,rad:.56,hit:0});for(let r of s.walls){Object.assign(r,{kind:"wall",rad:1.65,hp:70,max:70,hit:0}),this.blocks.push(r);for(let a of[-1,1]){let o=r.horiz?1:0,l=r.horiz?0:1;this.blocks.push({kind:"tank",x:r.x+o*a*2.35+l*1.5,z:r.z+l*a*2.35+o*1.5,hp:15,max:15,rad:.62,hit:0}),this.things.push({kind:"paw",x:r.x+o*a*5,z:r.z+l*a*5})}}if(e>=5){for(let r of s.sites)if(["start","seal","boss"].includes(r.role))for(let a of[-1,1])this.plates.push({x:r.x+a*4.2,z:r.z+a*2.4,horiz:!1,pulse:0,cool:0})}this.activate(s.start),rd(s,this.players),s.start.discovered=!0,this.seen=1}this.emit("room",{})}activate(e){this.active=e,this.field=e,this.boss=e.role==="boss",this.trail=e.role==="trail",this.r=this.boss?3:this.trail?4:e.role==="start"?0:e.role==="seal"?1:2,this.route=e.variant===2?1:0,this.name=e.name,this.clear=!1,this.elapsed=e.t,this.wave=e.wave,this.totalWaves=e.role==="start"?2:this.r===1?3+(this.b>=3?1:0):this.trail?99:1,this.variant=(e.variant+this.seed)%3,this.enemies=e.pack,this.schedule=e.scheduled||[],this.hazard=4,this.pulse=0,this.waveIn=.16,this.doneWaves=this.boss||this.wave>=this.totalWaves;let t=jm(this);!this.boss&&!this.lessons.has(t)&&(this.lessons.add(t),this.lesson={site:e,until:this.t+(t===1?9:5.6),info:Ym[t]}),e.started||(this.players.forEach(i=>i.reborn=!1),this.boss?(this.spawn(Td[this.b],e.x,e.z-2),this.fx("boss",e),this.emit("voice",{id:"boss"+this.b,priority:4}),this.say(Ad[Td[this.b]],"Guardian of "+e.name,1.8)):e.role==="seal"&&(e.variant!==1&&this.spawn("nest",e.x-5.8,e.z-2.9),e.variant!==3&&this.spawn("nest",e.x+5.8,e.z-2.9)),e.started=!0)}release(){if(!this.active)return;let e=this.active;e.pack=this.enemies,e.scheduled=this.schedule,e.wave=this.wave,e.t=this.elapsed,this.tracks=[],this.active=null,this.enemies=[],this.zones=this.zones.filter(t=>t.detonate),this.sequence=[],this.shots=[],this.schedule=[],this.boss=this.trail=!1}objective(){if(!this.b)return null;let e=this.nav,t=this.players.find(s=>s.hp>0)||this.players[0];if(this.gate)return this.things.find(s=>s.kind==="gate");let i=this.things.find(s=>!s.gone&&s.kind==="gear");if(i)return i;if(this.vault){let s=this.things.find(r=>!r.gone&&r.kind==="chest")||this.things.find(r=>r.kind==="crystal"&&!r.lit);if(s)return s}return this.active?this.trail?this.things.find(s=>s.track):this.active:e.start.done?this.seals>=2?e.boss:e.sites.filter(s=>s.role==="seal"&&!s.done).sort((s,r)=>We(t,s)-We(t,r))[0]:e.start}explore(e){let t=this.players,i=this.nav,s=t.find(a=>a.hp>0)||t[0],r=t[1];if(this.duo&&t.every(a=>a.hp>0)){let a=t[0],o=We(a,r),l=[a,r].find(h=>!h.move&&!h.dodging);if(!a.dodging&&!r.dodging&&o<2.5){let h=a.x-r.x,f=(a.z-r.z)*.68,u=Math.hypot(h,f),d=a.mech||r.mech?1.65:1.27;if(u<d){let p=Math.min(.128,(d-u)*.34),x=u<.02?-1:h/u,m=u<.02?0:f/u;a.x+=x*p,a.z+=m*p,r.x-=x*p,r.z-=m*p,i.resolve(a),i.resolve(r)}}if(o>6.7&&l&&!this.active){let h=l===a?r:a;if(h.move>0){let f=i.steer(l,h);l.a=Ct(l,f),ji(l,l.a,e*7.7),l.move=.95,l.run+=e*13,i.resolve(l)}}let c=this.boss&&this.prisons;if(o>(c?18.5:12.8)||Math.abs(a.z-r.z)>(c?10.2:8.6)){let h=a.move||!r.move?a:r,f=h===a?r:a;this.fx("swap",f),f.x=h.x-1.3,f.z=h.z+.6,f.safeX=h.x,f.safeZ=h.z,i.resolve(f),this.fx("swap",f),f.inv=.6,this.say("Regrouped","Stay together at forks",1.1)}}if(this.duo&&t.some(a=>a.hp<=0)&&s.hp>0){let a=t[1-s.i];(We(a,s)>10||Math.abs(a.z-s.z)>7)&&(a.x=s.x+1.68,a.z=s.z+.51,a.safeX=s.x,a.safeZ=s.z,i.resolve(a),this.fx("swap",a))}this.field=i.nearest(s),rd(i,t);for(let a of i.sites)!a.discovered&&gi(i,a)&&t.some(o=>o.hp>0&&We(o,a)<13.4)&&(this.seen++,a.discovered=!0,a.role!=="start"&&a.role!=="boss"&&(this.say(a.name,{vault:"Open a portal beside each diamond",seal:"Recover the seal",trail:"Follow the four golden prints",cache:"Hidden cache"}[a.role]||"Uncharted trail",1.85),this.fx("discover",a),a.role==="vault"&&this.emit("voice",{id:"secret",priority:2})));if(this.vault=gi(i,i.vault)&&t.some(a=>We(a,i.vault)<14),this.active&&!this.clear&&t.every(a=>We(a,this.active)>19)&&this.release(),!this.active){let a=this.field;this.name=a.name,!a.done&&t.some(o=>We(o,a)<(a.role==="boss"?12:10.8))&&!["vault","cache"].includes(a.role)&&(a.role==="boss"&&this.seals<2?a.warned||(this.say("Two seals needed","Find the diamond marks on the map"),a.warned=!0):this.activate(a))}for(let a of this.blocks)if(!(a.hp<=0)&&(a.hit=Math.max(0,a.hit-e),a.kind!=="wall"))for(let o of t){let l=We(a,o);l<1&&l>0&&(o.mech||o.dodging?this.smash(a,36,o):(ji(o,Ct(a,o),1-l),i.resolve(o)))}for(let a of t)i.wallAt(a.x,a.z)&&i.resolve(a)}smash(e,t,i){if(!(e.hp<=0)&&(e.hp-=t,e.hit=.17,this.fx("hit",e,{n:Math.round(t),material:e.kind==="tank"?"metal":e.kind==="wall"?"stone":"wood"}),!(e.hp>0)))if(this.breaks++,e.broken=!0,this.fx("break",e,{a:Ct(i,e),kind:e.kind,big:e.kind==="wall"}),e.kind==="wall"){let s=e.secret?this.nav.vault:this.nav.stash;for(let r=1;r<=3;r++){let a=this.nav.steer(e,s),o=Ct(e,a),l=e.x+Math.sin(o)*1.78*r,c=e.z+Math.cos(o)*1.78*r;this.nav.sample(l,c)>.4&&this.things.push({kind:"paw",x:l,z:c,clue:!0})}this.say("Shortcut open",e.secret?"Follow the paw prints to the diamonds":"Follow the paw prints to a hidden cache",1.6),this.emit("voice",{id:"secret",priority:2}),this.fx("unlock",e),this.things.push({kind:"heart",x:e.x,z:e.z})}else e.kind==="tank"?(this.zones.push({x:e.x,z:e.z,delay:.16,r:3.45,dmg:80,friendly:!0,detonate:!0}),this.fx("pulse",e)):this.things.push({kind:"heart",x:e.x,z:e.z})}spawn(e,t,i){let s=!!Ad[e],r=e==="nest",a=this.b,o=(hd(e)||{dummy:99999,imp:30,brute:100,hound:42,seer:38,nest:165}[e]||[0,1100,1550,2140,3900,2580,3120][a])*(s?1:1+.147*Math.max(0,(a===4?6:a>4?a-1:a)-1))*(this.duo?s||r?1.65:1.16:1)*(this.hard?1.25:1),l={kind:e,boss:s,nest:r,x:t,z:i,hp:o,max:o,a:0,move:0,run:this.rand()*6,hit:0,stun:0,wind:0,atk:0,phase:!1,cd:s?1.6:r?3:.55+this.rand()*.9,age:0,seq:0,spawn:e==="dummy"?0:.55,rad:s?1.08:r?.9:e==="brute"?.74:.49};return Lo(e)&&(l.elite=qm(e),l.elite&&(l.rad=.72),l.cd=.46+this.rand()*.42),(e==="brute"||e==="seer")&&this.t>this.eliteTime&&!this.boss&&this.r!==0&&(this.eliteTime=this.t+19,this.emit("voice",{id:e+(this.b>=3?"2":""),priority:1})),l.lane=this.enemies.length%3-1,this.nav.resolve(l),this.enemies.push(l),l}markTrail(){let[e,t]=this.scent[this.tracked];this.things.push({x:e,z:t,kind:"paw",track:!0,charge:0})}trailStep(e){let t=this.things.find(s=>s.track);if(!(!t||(this.players.some(s=>s.hp>0&&We(s,t)<1.95)&&(t.charge+=e),t.charge<1.35))){if(this.things=this.things.filter(s=>s!==t),this.fx("paw",t),this.fx("ring",t,{c:"#ffdf26",r:3}),++this.tracked<4){this.markTrail();return}this.discs++,this.enemies=[],this.zones=[],this.shots=[],this.schedule=[],this.link=null,this.active.done=!0,this.clear=!0,this.wait=.6,this.say("Sun disc +"+this.discs,"Spin to throw a homing disc",3),this.fx("chest",t)}}danger(e){if(this.boss||this.trail||this.relief>0||(this.hazard-=e,this.hazard>0))return;this.hazard=this.b===4?3.55:4.15,this.pulse++;let t=this.players[this.pulse%this.players.length];if(this.b===2){let i=this.pulse%2?"v":"h";this.zone(t.x,t.z,.98,1.28,12,i),this.r>0&&this.zone(2*this.active.x-t.x,2*this.active.z-t.z,.95,1.58,10,i)}else if(this.b===3)for(let i=-2;i<=2;i++)this.zone(this.active.x+i*4.46,this.active.z+Math.sin(i+this.pulse)*3,1.84,1.46+i*.17,12);else if(this.b===4)for(let i=0;i<3;i++)this.zone(t.x+Math.cos(i*2.09)*1.8,t.z+Math.sin(i*2.09)*1.8,1.8,1.33+i*.25,14);else this.b===6?(this.zone(t.x,t.z,1.1,1.2,12,this.pulse%2?"v":"h"),this.zone(t.x+(this.pulse%2?3:0),t.z+(this.pulse%2?0:3),1.1,1.48,12,this.pulse%2?"v":"h")):this.zone(t.x,t.z,2.32,1.12,this.b===5?13:10);this.cue("unblockableTell",t)}nextWave(){this.lastWave=this.elapsed;let e=++this.wave,t=this.b,i=7+Math.min(4,t)+Math.floor(e/2)+(this.duo?4:0)+(this.r===1&&!this.route?2:0);this.waveIn=this.trail?5.1:this.r===1&&!this.route?3.6:4.05,this.doneWaves=!this.trail&&e===this.totalWaves;let[s,r]=Oh(this);i=Math.min(i,(this.duo?31:25)-this.enemies.length);for(let a=0;a<(this.trail?6:i);a++){let o=a/i*Qh*2+this.variant+e,l=a===4&&(t!==1||this.r||e!==1)||a===10&&e>1?r:s;this.r===1&&e>=2&&a===6&&(l=(e+this.variant)%2?"seer":"brute");let c=this.r===0&&e===1&&a<3;this.schedule.push({at:this.elapsed+a%4*.16,x:this.active.x+(c?(a-1)*2:Ei(o)*8.5),z:this.active.z+(c?.64:qn(o)*6.4),kind:l})}}heal(e,t){let i=e.hp;e.hp=Math.min(this.hp,e.hp+t),e.hp-i>.1&&this.fx("heal",e,{n:Math.ceil(e.hp-i)})}award(e){let[,,t,i]=Ba[e];this.stats[t]+=i,this.build.push(e),t==="heart"&&(this.hp+=i,this.players.forEach(s=>this.heal(s,45))),this.mode="play",this.release(),this.clear=!1}draft(){let e=Ba.map((t,i)=>i).filter(t=>this.build.filter(i=>i===t).length<2);if(e.length<3)for(let t of[0,1,3])e.includes(t)||e.push(t);this.choices=[];for(let t=0;t<3;t++)this.choices.push(e.splice(Math.floor(this.rand()*e.length),1)[0]);this.mode="draft"}damage(e,t,i,s=0,r=!1){if(e.hp<=0||e.spawn>.3||e.sealed)return!1;e.resist>0&&(t*=.17),e.guard&&e.wind&&(s>.46?(e.guard=!1,e.wind=0,e.cd=1.1,e.stun=.65,Yi(this,"shieldBreak"),this.fx("icebreak",e),this.fx("ring",e,{r:1.84,c:"#c1ffff"})):i&&qn(e.a-Ct(e,i))>0&&(t*=.22)),Lo(e.kind)&&e.wind&&!e.gold&&(s=0);let a=r&&this.rand()<this.stats.crit;return t=Math.round(t*(a?2:1)),e.hp-=t,e.hit=.16,e.kind==="king"&&!e.phase&&(e.hp=Math.max(e.hp,e.max*.46)),e.kind==="dummy"&&(e.hp=e.max),!e.boss&&!e.nest&&e.kind!=="dummy"&&(s>.46?(e.force=s*(e.kind==="brute"?6.4:13),e.heading=Ct(i,e),e.ram=s>.86):s&&ji(e,Ct(i,e),s),!e.wind&&e.kind!=="brute"&&(e.stun=Math.max(e.stun,.16))),this.fx("hit",e,{n:t,crit:a,dead:e.hp<=0,material:e.nest||e.kind==="sprite"?"glass":e.elite||["drone","comet","skull"].includes(e.kind)||e.boss||e.kind==="brute"?"armor":"flesh",creature:e.boss||e.nest||e.kind==="dummy"?null:e.kind}),this.b&&i&&(this.combo++,this.chain=2,this.record=Math.max(this.record,this.combo),i.i!=null&&i.mech<=0&&(i.meter=Math.min(100,i.meter+3.8*(1+this.stats.charge)))),e.hp<=0&&(this.fx("kill",e,{big:e.boss||e.nest}),this.kills++,this.kills%8===0&&this.stats.leech&&this.players.forEach(o=>{o.hp>0&&this.heal(o,this.stats.leech)}),(e.nest||this.rand()<.065)&&this.things.push({kind:"heart",x:e.x,z:e.z}),this.stats.pop&&this.zones.push({x:e.x,z:e.z,delay:.1,r:2.5,friendly:!0,dmg:this.stats.pop})),!0}blast(e,t,i,s,r=e){this.fx("ring",e,{r:t,c:s});for(let a of this.blocks)a.hp>0&&We(a,e)<t+a.rad&&this.smash(a,i,e);for(let a of this.enemies)We(e,a)<t+a.rad&&this.damage(a,i,r||e,.32)}finish(e,t){e.chainMoves="",e.air=0,e.y=0,e.jabs=e.combo=0,e.inv=.41,e.freeze=.06,this.flurries+=t?0:1,this.slams+=t?1:0,e.a=Ct(e,e.aim);let i=Math.min(t?3.7:4.6,We(e,e.aim)+(t?0:1.4));for(let s=0;s<9;s++)ji(e,e.a,i/9),this.nav.resolve(e);if(e.kind=t?"kick":"cross",e.cd=e.length=e.atk=t?.39:.27,this.fx(t?"drop":"lift",e,{i:e.hero,a:e.a}),t){let s=3.6+this.armor*.53;this.blast(e,s,62+this.armor*11,"#ffb225"),Bh(this,e,s);for(let r of this.enemies)!r.nest&&!r.boss&&We(e,r)<s&&(r.force=19,r.heading=Ct(e,r),r.ram=!0,r.lift=0);this.armor>0&&(this.shots=this.shots.filter(r=>We(e,r)>s))}else for(let s=0;s<3+this.armor;s++)this.sequence.push({delay:.08*s,kind:"flurry",x:e.x,z:e.z,i:e.i,a:e.a+s*2.4})}aftershocks(e){let t=this.sequence;this.sequence=[];for(let i of t){if(i.delay-=e,i.delay>0){this.sequence.push(i);continue}let s=this.players[i.i];if(i.kind==="rail")this.blast(i,2.35,43,"#ffcf58",s),this.fx("ricochet",i);else if(i.kind==="flurry"){let r=zs(s,this.enemies,a=>!a.sealed&&We(s,a)<4.7);this.fx("swing",s,{a:r?Ct(s,r):i.a,i:s.hero,r:2.55,kind:"cross",tier:2}),r&&(this.fx("ricochet",r),this.damage(r,27,s,.1,!0),r.stun=.2)}else{let r=zs(i,this.enemies,a=>!a.sealed&&We(i,a)<3.5)||i;this.fx("beam",i.from,{end:{x:r.x,z:r.z},link:!0,ultimate:!0}),this.fx("ricochet",r),this.blast(r,3.45,78,"#46faff",s)}}}strike(e,t,i){let s=this.kills;if(e.counter>0){e.counter=0,e.feedback=.65,e.result="COUNTER!",e.inv=Math.max(e.inv,.48),this.counters++,this.blast(e,5.3,58,"#ffe77f",e),Bh(this,e,5.3),this.fx("counterSuccess",e);for(let d of this.enemies)!d.boss&&!d.nest&&We(d,e)<5.3&&(d.wind=0,d.stun=.66,d.force=11,d.heading=Ct(e,d))}let r=this.stats,a=e.mech>0;if(e.air){this.finish(e,t);return}e.seq||(e.combo=e.jabs=0,e.chainMoves=""),e.chainMoves+=t?"K":"J";let o=this.b&&e.chainMoves.length===3?e.chainMoves:null;e.chainMoves.length===3&&(e.chainMoves="");let l=this.b&&!a&&t&&e.jabs>=2;e.jabs=t?0:e.jabs+1,e.combo=e.combo%3+1,e.seq=.87,e.kind=t?e.combo===3?"spin":"kick":e.combo===2?"cross":e.combo===3?"spin":"jab",l&&(e.kind="kick");let c=e.kind==="spin",h=(a?3.35:t?2.51+r.kick*.6:2.14)+(l?1.23:c?.48:0);i&&(e.a=Ct(e,i));let f=zs(e,this.enemies,d=>d.spawn<.32&&!d.sealed&&(!i||qn(e.a-Ct(e,d))>.82));f&&We(e,f)<h+f.rad+1.25&&(i||(e.a=Ct(e,f)),ji(e,e.a,Math.min(.64,Math.max(0,We(e,f)-1.15)))),e.cd=(c?.36:t?.31:.21)*.88**r.fast,e.atk=e.length=e.cd,e.move=0,this.fx("swing",e,{a:e.a,r:h,kind:e.kind,i:e.hero,m:a,tier:this.armor});let u=!1;for(let d of this.blocks)d.hp>0&&We(e,d)<h+d.rad&&(!i||c||qn(e.a-Ct(e,d))>-.06)&&(this.smash(d,(t||c?32:16)*(a?3:1),e),u=!0);for(let d of this.enemies){if(We(e,d)>h+d.rad||!c&&!a&&qn(e.a-Ct(e,d))<(t?-.27:-.08))continue;let p=(t?24*(1+r.kick):15*(1+r.punch))*(c?1.7:1)*(a?1.9:1)*(this.save.rare>=5?1.1:1);l&&!d.boss&&!d.nest&&!d.sealed&&d.spawn<.3&&(d.jump=null,d.guard=!1,d.lift=.94,d.force=0,d.stun=.94,d.wind=0,p=Math.min(p*.64,Math.max(1,d.hp-1))),u=this.damage(d,p,e,l?0:a?1.67:c?1.17:t?.65:.13,!0)||u}if(o==="JKJ"){let d={x:e.x,z:e.z},p=e.a;for(let m=0;m<13;m++)ji(e,p,.33),this.nav.resolve(e);this.fx("gale",e),this.fx("dodge",d,{a:p,i:e.hero});let x={...d,a:Ct(d,e),len:Math.max(.15,We(d,e)),r:1.67};for(let m of this.enemies)(gr(x,m)||We(m,e)<1.7)&&(u=this.damage(m,a?64:32,e,.72,!0)||u,!m.nest&&!m.boss&&(m.wind=0,m.stun=.53,m.cd=.68));this.fx("swing",e,{a:p,r:2.3,kind:"spin",i:e.hero,m:a,tier:2}),e.inv=Math.max(.33,e.inv),e.result="GALE STEP",e.feedback=.56,Yi(this,"gale")}else if(o==="KKJ"){let d=a?6.25:4.75;this.fx("tide",e),this.fx("ring",e,{r:d,c:"#5df9f2"}),Bh(this,e,d),this.shots=this.shots.filter(p=>{if(We(p,e)>d)return!0;let x=zs(p,this.enemies,m=>!m.sealed);return x&&(this.fx("disc",p,{end:{x:x.x,z:x.z}}),this.damage(x,38,e,.64,!0),Yi(this,"redirect")),!1});for(let p of this.enemies)We(e,p)<d&&(u=this.damage(p,a?49:24,e,1.24)||u);e.result="TIDEBREAK",e.feedback=.59,Yi(this,"tide")}else o==="JJK"&&a&&!e.heat&&!e.rail&&(e.rail=1.9,e.cool[0]=0,Yi(this,"railReady"),e.result="RAIL CHARGED",e.feedback=.52,this.fx("railOn",e),this.fx("ring",e,{r:3.82,c:"#ffe383"}));if(this.discs&&c){let d=zs(e,this.enemies,p=>p.spawn<.3&&!p.sealed);d&&(this.fx("disc",e,{end:{x:d.x,z:d.z}}),this.damage(d,20*this.discs,e,.2,!0))}u&&(this.attackHits++,this.kills-s>=2&&this.multi++,this.tutorial[t?1:0]=1,e.freeze=c||l?.043:.014,e.strikes++,this.armor>=3&&(this.sync=Math.min(100,this.sync+(c?15:8))),l&&(e.air=.98,e.inv=.67,e.cd=.15,e.length=e.atk=.44,this.launches++,e.aim={x:e.x+Ei(e.a)*2.08,z:e.z+qn(e.a)*2.08},this.fx("lift",e,{a:e.a,i:e.hero}),this.fx("slamReady",e)),this.armor>=2&&e.strikes%4===0&&this.blast(e,3.5,35,"#74fbff"))}ability(e,t){if(!this.power||e.cool[e.hero]>0)return;e.cast=.36;let i=e.hero===1;e.cool[e.hero]=(i?4.1:2.65)*.8**this.stats.speed;let s=zs(e,this.things,f=>f.kind==="crystal"&&!f.lit),r=zs(e,this.enemies,f=>!f.sealed);if(i){let f=r?Ct(e,r):e.a;s&&We(e,s)<3.6&&(f=Ct(e,s));let u=t?Math.min(6,We(e,t)):1.25;if(t&&(f=Ct(e,t)),this.link={x:e.x+Ei(f)*u,z:e.z+qn(f)*u,left:9,anchor:null},t){let d=this.link;d.safeX=e.x,d.safeZ=e.z,this.nav.resolve(d),s=zs(d,this.things,p=>p.kind==="crystal"&&!p.lit)}if(s&&We(t?this.link:e,s)<(t?2.4:3.6)&&(this.link.anchor=s),this.polar&&!this.link.anchor&&We(this.link,this.polar)<9){let d=this.polar;this.reverse++,this.fx("beam",this.link,{end:d,link:!0}),this.blast(d,4.4,69,"#3eebff",e),this.shots=this.shots.filter(p=>We(p,d)>4.4),this.fx("link",d),this.say("Flux reversal","Marked target bursts \u2022 shots cleared",1.2)}this.polar=null,zo(this.link),e.a=f,this.fx("portal",this.link),this.blast(this.link,3.3,27,"#ef60ff",e);return}let a=this.link,o=a||e;if(a){if(this.armor>=3&&!a.anchor&&this.sync>=100){this.sync=0,this.supers++,this.shots=[];for(let d of this.players)d.inv=Math.max(d.inv,1.25);this.fx("super",a,{i:e.hero}),this.say("Rift storm","The sky splits open",1.15);let f={x:a.x,z:a.z},u=this.enemies.filter(d=>d.hp>0&&!d.sealed&&We(d,a)<22).sort((d,p)=>We(d,a)-We(p,a)).slice(0,6);u.length||u.push(f);for(let d=0;d<6;d++){let p=u[d%u.length],x=d*2.4,m=u.length===1?2:0,g={x:p.x+m*Ei(x),z:p.z+m*qn(x)};this.sequence.push({...g,from:f,i:e.i,delay:.1+.115*d,kind:"bolt"}),f=g}}else this.armor>=3&&!a.anchor&&(this.sync=Math.min(100,this.sync+21));this.links++,this.fx("beam",e,{end:a,link:!0}),this.fx("link",a),a.anchor&&!a.anchor.lit&&(a.anchor.lit=!0,this.crystals++,this.fx("crystal",a.anchor),this.crystals===2?(this.emit("voice",{id:"vault",priority:3}),this.things.push({kind:"chest",x:this.nav.vault.x,z:this.nav.vault.z-2}),this.say("Vault unlocked","Walk to the gold chest")):this.say("One more crystal","Open a portal beside the other diamond")),this.blast(a,4.6+this.stats.link,Math.round(55*(1+this.stats.link)),"#fe7bff",e)}let l=a?.anchor?[a.anchor]:this.enemies.filter(f=>f.hp>0&&!f.sealed).sort((f,u)=>We(f,o)-We(u,o)).slice(0,a?4:1);t&&!a&&(l=[t]),l.length||(l=[null]);let c=new Set,h=new Set;for(let f of l){let u=f?Ct(o,f):e.a;e.a=a?Ct(e,a):u;let d=a?.anchor||{x:o.x+Ei(u)*27,z:o.z+qn(u)*27};this.fx("beam",o,{end:d,link:!!a});for(let p of this.blocks)p.hp>0&&!h.has(p)&&We(p,o)<14&&qn(u-Ct(o,p))>0&&Math.abs(Ei(u-Ct(o,p))*We(p,o))<p.rad+.46&&(h.add(p),this.smash(p,a?90:32,e));for(let p of this.enemies){let x=p.x-o.x,m=p.z-o.z;c.has(p)||x*Ei(u)+m*qn(u)<-.1||Math.abs(x*qn(u)-m*Ei(u))>p.rad+(a?1.05:.48)||(!a&&!c.size&&!p.sealed&&(this.polar={x:p.x,z:p.z,left:5}),this.damage(p,a?90*(1+this.stats.link):47,e,.25),c.add(p))}}if(e.rail>0&&e.mech&&!a?.anchor){e.rail=0,e.heat=2.55,Yi(this,"rail"),e.result="RAIL DRIVER",e.feedback=.72,e.inv=Math.max(e.inv,.39);let f=t?Ct(o,t):l[0]?Ct(o,l[0]):e.a;this.fx("rail",o);for(let u of[-1,0,1]){let d=f+u*.33,p={x:o.x+Ei(d)*16,z:o.z+qn(d)*16};this.fx("beam",o,{end:p,link:!1,ultimate:!0});let x={x:o.x,z:o.z,a:d,r:.86,len:16};for(let m of this.enemies)gr(x,m)&&!m.railHit&&(this.damage(m,98,e,1.42,!0),m.railHit=!0);for(let m of this.blocks)m.hp>0&&gr(x,m)&&this.smash(m,110,e);this.sequence.push({x:o.x+Ei(d)*5.2,z:o.z+qn(d)*5.2,delay:.12+.052*(u+1),kind:"rail",i:e.i})}for(let u of this.enemies)u.railHit=!1}else a||this.fx("laser",e);this.link=null}control(e,t,i){if(e.hp<=0)return;for(let h of["kick","punch"])t.tap(h)&&(e.queued={key:h,aim:t.aim,until:this.t+.27});if(e.freeze>0&&(e.freeze-=i,!t.tap("dodge")&&!t.tap("power")&&!t.tap("special")&&!t.tap("swap")))return;let s=e.mech,r=e.counter>0,a=e.cool[e.hero]>0;e0(e,["counter","feedback","boost","flight","escape","rail","heat"],i),r&&!e.counter&&(e.result="WINDOW CLOSED",e.feedback=.38,this.fx("miss",e)),e.flight&&(ji(e,e.jet,i*9),this.nav.resolve(e)),e0(e,["inv","hit","cd","atk","seq","dash","dodging","cast","mech","air"],i),s&&!e.mech&&(e.rail=0,this.fx("mechEnd",e)),e.y=e.air?1.56*Math.sin((1-e.air/.98)*Math.PI)**.68:0,e.flight&&(e.y+=1.34*Ei(Qh*e.flight/.59)),a&&e.cool[e.hero]<=i&&this.cue("powerReady",e);let o=e.inked?i*.3:i;e.cool[0]=Math.max(0,e.cool[0]-o),e.cool[1]=Math.max(0,e.cool[1]-o),!this.duo&&t.tap("swap")&&!e.dodging&&(e.rail=0,e.chainMoves="",e.hero=1-e.hero,e.air=e.y=e.jabs=0,e.atk=e.cd=0,e.combo=0,e.cast=0,e.queued=null,e.mech=0,this.fx("swap",e));let l=Math.hypot(t.x,t.z);if(l>.05&&!e.dodging&&(!e.atk||e.atk<e.length*.63)&&(e.a=Math.atan2(t.x,t.z)),t.tap("dodge")&&!e.dash){l>.05?e.a=Math.atan2(t.x,t.z):t.aim&&(e.a=Ct(e,t.aim));let h=this.enemies.find(f=>f.gold&&f.wind>0&&f.wind<=.265&&We(f,e)<f.radius+.15);h&&(e.counter=.88,this.evades++,this.fx("perfectEvade",e),h.wind=0,h.atk=.24,h.cd=1.6,h.stun=.56,this.armor>=4&&this.blast(e,4.8,40,"#ffd65d",e)),e.drag=null,e.chainMoves="",e.dash=.73*.76**this.stats.dash,e.dodging=.19,e.inv=.33,e.atk=e.cd=0,e.queued=null,this.tutorial[2]=1,e.y=e.air=e.jabs=0,this.fx("dodge",e,{a:e.a,i:e.hero}),(this.armor||this.stats.dash)&&this.blast(e,2.7,16*this.stats.dash+(this.armor?22:0),"#ffcd48")}if(e.dodging){ji(e,e.a,i*(this.armor>=5?23:20)),this.armor>=5&&e.dodging<=i&&(this.shots=this.shots.filter(h=>We(e,h)>3),this.fx("ring",e,{r:3,c:"#66ebff"}));return}e.move=l,e.run+=i*l*14;let c=i*(e.atk>0?4.2:7.48)*(e.frozen&&!e.mech?.54:1);if(e.x+=t.x*c,e.z+=t.z*c,zo(e),t.tap("power")&&this.ability(e,t.aim),t.tap("special")&&this.armor>=2&&e.meter>=99.9&&!e.mech&&(e.meter=0,e.inv=1.15,e.hero?(this.fx("nova",e),this.blast(e,10,165,"#ec8aff"),this.shots=[],this.players.forEach(h=>{h.hp>0&&this.heal(h,18)})):(e.air=e.jabs=e.combo=e.heat=e.rail=e.y=0,e.chainMoves="",e.mech=11,this.fx("mech",e),this.blast(e,4,75,"#7cffff"))),!e.cd){let h=e.queued?.until>=this.t?e.queued.key:e.air>.36?"":t.held("kick")?"kick":t.held("punch")?"punch":"";h&&this.strike(e,h==="kick",e.queued?.until>=this.t?e.queued.aim:t.aim),e.queued=null}}hurt(e,t){if(!(e.inv||e.hp<=0)){if(t=Math.ceil(t*(1-this.stats.guard)*(this.hard?1.35:1)*(e.mech?.5:1)),e.hp=Math.max(0,e.hp-t),e.hit=.26,e.inv=.83,this.combo=0,this.chain=0,this.fx("hurt",e,{n:t}),e.hp<this.hp*.35&&!e.escape){this.relief=2.1,e.escape=11,this.waveIn=Math.max(this.waveIn,2.4),this.emit("voice",{id:"danger",priority:2});for(let i of this.enemies)!i.boss&&!i.nest&&!i.wind&&We(i,e)<3&&(i.force=9,i.heading=Ct(e,i))}!e.hp&&this.armor>=3&&!e.reborn&&(e.reborn=!0,this.heal(e,this.hp*.4),e.inv=2,this.blast(e,6,100,"#ff7722"),this.say("Ember Heart","Back on your feet!"))}}zone(e,t,i,s,r,a=null){this.zones.push({x:e,z:t,r:i,delay:s,max:s,dmg:r,shape:a})}fire(e,t,i){this.shots.push({x:e.x,z:e.z,a:t,speed:i,dmg:e.boss?14:9,left:4})}enemy(e,t){if(e.hp<=0||e.kind==="dummy")return;if(e0(e,["hit","stun","spawn","cd","atk","resist"],t),e.age+=t,e.move=0,e.lift>0?(e.lift=Math.max(0,e.lift-t),e.y=1.97*Math.sin((1-e.lift/.94)*Math.PI)**.68):e.y=0,e.force>.5&&(ji(e,e.heading,e.force*t),e.force*=.912,e.ram)){let h=this.blocks.find(u=>u.hp>0&&We(u,e)<u.rad+e.rad+.27),f=h||zs(e,this.enemies,u=>u!==e&&!u.sealed&&We(u,e)<u.rad+e.rad+.13);f&&(e.ram=!1,e.force=0,this.rams++,this.fx("ricochet",f),h?this.smash(h,80,e):this.damage(f,32,e,.48),this.damage(e,13,f))}if(e.spawn||e.stun&&!e.jump||e.lift)return;let i=zs(e,this.players);if(!i)return;if(Lo(e.kind)){Zm(this,e,i,t);return}let s=We(e,i),r=e.kind,a=Ct(e,i),o=r==="seer",l=r==="brute",c=r==="hound";if(e.nest){if(e.lock)return;!e.cd&&this.enemies.length<31&&(this.spawn(Oh(this)[0],e.x+.55,e.z+.25),e.cd=3.3-.22*this.b,this.fx("ring",e,{c:"#fa55c0",r:1.9}));return}if(e.sealed){if(this.prisons.some(h=>h.hp>0)){e.a=a,e.cd||(this.zone(i.x,i.z,1.92,1.4,13),e.cd=2.6);return}e.sealed=!1,e.resist=0,e.cd=1.35,this.fx("bark",e),this.emit("voice",{id:"rescue",priority:5}),this.say("Free at last!","Finish the Collector!",1.6)}if(e.boss&&e.hp<=e.max*.51&&!e.phase){this.emit("voice",{id:"phase"+this.b,priority:4}),e.phase=!0,e.resist=2.55,this.say("Rift surge","Boss shielded \u2022 dodge the counterattack!",2.4);for(let h=0;h<2+this.b;h++)this.spawn(Oh(this)[h===0?1:0],this.active.x+Math.sin(6.28*h/(2+this.b))*8,this.active.z+Math.cos(6.28*h/(2+this.b))*5);if(r==="king"){e.x=this.active.x,e.z=this.active.z-4,e.sealed=!0,e.wind=0,e.rushing=0,this.prisons=[this.spawn("nest",e.x-7.5,e.z+4),this.spawn("nest",e.x+7.5,e.z+4)];for(let h of this.prisons)h.lock=!0,h.spawn=0;this.say("Break the locks!","Strike the gold padlocks on the ground",2.15),this.fx("yip",e)}this.fx("boss",e)}if(e.wind>0){if(e.gold&&e.wind>.265&&e.wind-t<=.265&&this.cue("counterTell",e,!0),e.wind=Math.max(0,e.wind-t),!e.wind){if(e.atk=.32,e.attack==="bolt"){for(let h=-e.fan;h<=e.fan;h++)this.fire(e,e.a+h*.23,e.boss?7:6.35);this.fx("shot",e)}else if(e.attack==="rush")e.rushing=.27,this.fx("slam",e);else if(e.attack==="smash"){this.fx("slam",e),this.fx("ring",e,{r:e.radius,c:"#ff4f69"});for(let h of this.players)We(h,e)<e.radius+.15&&this.hurt(h,e.boss?19:l?14:8)}else if(e.attack==="wheel"){let h=e.spokes;for(let f=0;f<h;f++)this.fire(e,e.a+f*Qh*2/h,5.8);this.fx("shot",e)}e.cd=e.boss?e.phase?.78:1.08:o?2.05:1.15+this.rand()*.35}return}if(e.rushing>0){e.rushing-=t,ji(e,e.a,t*e.distance/.27);for(let h of this.players)We(e,h)<e.rad+.52&&this.hurt(h,e.boss?17:10);return}if(!(e.atk>.1)){if(e.a=a,!e.cd&&(e.boss||s<(l?2.25:c?5.5:o?10:1.46))){if(!e.boss&&this.enemies.filter(f=>f.wind>0||f.rushing>0).length>=(this.duo?6:4))return;e.seq++;let h=o?"bolt":c?"rush":"smash";if(e.boss){let u={gaoler:["grid","smash","rain","rush","grid"],admiral:["wheel","rush","bolt","wheel","grid"],stag:["rush","smash","rain","bolt"],volt:["bolt","grid","rush","wheel"],forge:["rain","smash","grid","rain"],king:["wheel","grid","rush","rain","smash","bolt"]}[r];h=u[(e.seq-1)%u.length],h==="smash"&&s>4.5&&(h="rush")}if(e.attack=h,e.duration=e.wind=e.boss?e.phase?.8:1:l?.86:c?.7:o?.72:.54,e.spokes=e.phase?18:12,e.gold=h==="smash"&&!e.boss,e.radius=e.boss?4.15:l?2.64:1.76,e.distance=Math.min(e.boss?12:6.3,s+1.4),e.fan=e.boss?e.phase?4:2:0,h==="rain")for(let f=0;f<(e.phase?8:5);f++){let u=this.players[f%this.players.length];this.zone(f<this.players.length?u.x:this.active.x+20*this.rand()-10,f<this.players.length?u.z:this.active.z+12*this.rand()-6,r==="forge"?2.55:2.1,e.wind+f*.115,15)}if(h==="grid"){let f=e.seq%3!==0;for(let u=-2;u<=2;u++){let d=u*(f?4.7:3.55)+(this.rand()-.5);this.zone(this.active.x+(f?d:0),this.active.z+(f?0:d),f?1:.79,e.wind+.14,16,f?"v":"h")}}!e.gold&&(e.boss||c||o)&&this.cue("unblockableTell",e)}else if(s>(o?6:l?1.65:e.boss?2.2:1.04)||o&&s<3.6){e.move=1,e.run+=t*11;let h=e.boss||o||s<3.3?0:e.lane*.49;ji(e,Ct(e,this.nav.steer(e,i))+h,(o&&s<3.6?-1:1)*t*(e.boss?2.85:l?2.05:o?2.42:c?4.15:3.15)*(.99+.045*this.b))}}}detonations(e){let t=this.zones;this.zones=[];for(let i of t){if(!i.detonate){this.zones.push(i);continue}if(i.delay-=e,i.delay>0){this.zones.push(i);continue}this.cascades++,this.blast(i,i.r,i.dmg,"#ffaf3c"),this.fx("slam",i)}}battle(e){if(this.danger(e),this.trail&&(this.trailStep(e),this.clear))return;this.waveIn-=e,this.relief<=0&&this.enemies.length<(this.trail?14:this.duo?26:20)&&!this.doneWaves&&!this.schedule.length&&(this.waveIn<=0||this.wave&&this.enemies.every(i=>i.nest||i.hp<=0)&&this.elapsed-this.lastWave>1.45)&&this.nextWave(),this.schedule=this.schedule.filter(i=>i.at>this.elapsed?!0:(this.spawn(i.kind,i.x,i.z),!1));for(let i of this.enemies)this.enemy(i,e);for(let i=0;i<this.enemies.length;i++){let s=this.enemies[i];for(let r=0;r<i;r++){let a=this.enemies[r],o=s.x-a.x,l=s.z-a.z,c=s.rad+a.rad;if(Math.abs(o)>=c||Math.abs(l)>=c)continue;let h=Math.hypot(o,l)||.001;if(h>=c)continue;let f=(c-h)*.35/h;!s.nest&&!s.wind&&(s.x+=o*f,s.z+=l*f,zo(s)),!a.nest&&!a.wind&&(a.x-=o*f,a.z-=l*f,zo(a))}}for(let i of this.enemies){if(!i.nest&&!i.rushing&&!i.wind)for(let s of this.players){if(s.dodging)continue;let r=We(s,i),a=i.rad+(s.mech?.77:.5);r<a&&ji(i,Ct(s,i),(a-r)*.61)}this.nav.resolve(i)}this.detonations(e),this.zones=this.zones.filter(i=>{if(i.detonate||(i.delay-=e,i.delay>0))return!0;if(i.friendly)this.blast(i,i.r,i.dmg,"#ffc03b",null);else{for(let s of this.players)(i.shape==="v"?Math.abs(s.x-i.x)<i.r&&Math.abs(s.z-i.z)<7:i.shape==="h"?Math.abs(s.z-i.z)<i.r&&Math.abs(s.x-i.x)<11:We(i,s)<i.r)&&this.hurt(s,i.dmg);this.fx("slam",i),this.fx("ring",i,{r:i.r,c:"#ff6849",shape:i.shape})}return!1}),this.shots=this.shots.filter(i=>{if(i.left-=e,i.x+=Ei(i.a)*i.speed*e,i.z+=qn(i.a)*i.speed*e,i.left<=0)return!1;for(let s of this.players)if(s.hp>0&&!s.dodging&&We(i,s)<.62)return this.hurt(s,i.dmg),!1;return!0});let t=this.enemies.find(i=>i.boss&&i.hp<=0);this.enemies=this.enemies.filter(i=>i.hp>0),(t||!this.enemies.length&&this.doneWaves&&!this.schedule.length)&&(this.active.done=!0,this.pulseBark=this.t+.42,this.active.role==="seal"&&(this.seals++,this.fx("unlock",this.active)),this.clear=!0,this.tracks=[],this.shots=[],this.zones=this.zones.filter(i=>i.detonate),this.enemies=[],this.link=null,this.wait=.74,this.players.forEach(i=>{i.hp>0&&this.heal(i,12+(this.save.rare>=3?8:0))}),this.boss?this.b!==4?(this.things.push({kind:"gear",x:t.x,z:t.z}),this.say("Armor dropped","Collect the golden armor")):this.say("The cage breaks!","Shuki! Taco!"):this.power?this.say(this.r===1?"Seal recovered":"Trail clear",this.kills+" foes defeated",1.25):(this.power=!0,this.say("Twin gifts","Portal magic & laser gauntlet")))}exitDoors(){this.boss&&(this.gate=!0,this.wait=.6,this.things.push({kind:"gate",label:"Next world",x:this.nav.boss.x,z:this.nav.boss.z-5.5}),this.fx("gate",this.nav.boss)),this.release(),this.clear=!1}pickups(e){for(let t of this.things){if(t.gone)continue;let i=this.players.find(s=>s.hp>0&&We(s,t)<1.46);if(t.kind==="gate"&&(t.fill=i?(t.fill||0)+e:0),!!i){if(t.clue&&(t.gone=!0),t.kind==="heart"&&i.hp<this.hp&&(this.heal(i,20),t.gone=!0),t.kind==="gear"&&!this.wait){t.gone=!0,this.armor=this.b>=5?this.b-1:this.b,this.mode="gear",this.fx("armor",t),this.players.forEach(s=>{this.heal(s,this.hp),s.meter=100}),this.b===3&&(this.sync=55);return}if(t.kind==="gate"&&t.fill>.52&&!this.wait){this.mode="story";return}if(t.kind==="cache"&&(this.nav.stash.done=!0,t.gone=!0,this.fx("pickup",t),this.players.forEach(s=>{this.heal(s,45),s.meter=100}),this.say("Hidden cache","Health and special restored")),t.kind==="chest"){this.nav.vault.done=!0,this.chests++,this.fx("chest",t),this.repeatRelic=this.save.rare>=nc.length,this.save.rare=Math.min(nc.length,this.save.rare+1),this.heal(i,40),this.mode="relic",this.emit("save",{}),t.gone=!0;return}}}this.things=this.things.filter(t=>!t.gone)}cue(e,t,i=!1){let s=Math.min(...this.players.map(o=>We(t,o))),r=i?5:e==="trap"?4:e==="powerReady"?1:3;if(r===1&&this.t<this.readyTime||this.t<this.tellTime&&r<=this.lastPriority)return;let a=r*20-s;(!this.pendingCue||a>this.pendingCue.rank)&&(this.pendingCue={name:e,x:t.x,z:t.z,priority:r,rank:a})}soundThreat(){let e=this.pendingCue;e&&(this.pendingCue=null,this.lastPriority=e.priority,e.priority===1?this.readyTime=this.t+.72:this.tellTime=this.t+.26,this.fx(e.name,e))}devices(e){for(let t of this.plates)if(t.cool=Math.max(0,t.cool-e),this.b===6)for(let i of this.players)i.hp>0&&!i.boost&&We(i,t)<1.55&&(i.move||i.dodging)&&(i.boost=1.4,i.flight=.59,i.inv=Math.max(i.inv,.59),i.jet=i.a,this.jetFlights++,this.fx("launchPad",t),this.fx("ring",t,{r:1.8,c:"#71efff"}));else if(t.pulse>0){if(t.pulse=Math.max(0,t.pulse-e),!t.pulse){t.cool=3.2,this.fx("slam",t),this.traps++;for(let i of this.players)We(i,t)<1.95&&this.hurt(i,14);for(let i of this.enemies)We(i,t)<1.95&&this.damage(i,88,t,.62)}}else!t.cool&&this.players.some(i=>i.hp>0&&We(i,t)<2.4)&&(t.pulse=t.delay=.87,this.cue("trap",t))}tick(e,t){if(this.mode==="play"){if(this.stall>0)return this.stall-=e,!1;this.memory&&this.elapsed>.4&&(this.memory=!1,this.save.lost=!1,this.emit("save",{}),this.emit("voice",{id:"retry",priority:3})),this.pulseBark&&this.t>this.pulseBark&&(this.pulseBark=0,this.fx("yip",this.nav.vault)),this.relief=Math.max(this.relief-e,0),this.polar&&(this.polar.left-=e)<=0&&(this.polar=null),this.t+=e,this.elapsed+=e,this.b&&(this.time+=e),this.chain>0&&(this.chain-=e,this.chain<=0&&(this.combo=0)),this.link&&(this.link.left-=e)<=0&&(this.link=null),this.wait=Math.max(0,this.wait-e),this.b&&$m(this,e);for(let i=this.players.length-1;i>=0;i--){let s=this.players[i];this.control(s,t[i],e),this.nav.resolve(s)}if(!this.b)return this.enemies.forEach(i=>e0(i,["hit"],e)),!this.clear&&this.tutorial.every(Boolean)&&(this.clear=!0,this.wait=.5,this.fx("bark",{x:0,z:0})),this.clear&&!this.wait&&(this.mode="story"),!0;if(this.aftershocks(e),this.explore(e),this.devices(e),this.active&&!this.clear?this.battle(e):this.detonations(e),this.soundThreat(),this.players.every(i=>i.hp<=0))return this.mode="fail",!0;for(let i of this.players)i.hp<=0&&(We(i,this.players[1-i.i])<2.3||this.clear?i.revive+=e:i.revive=Math.max(0,i.revive-e*.5),i.revive>=1.4&&(this.heal(i,this.hp*.4),i.inv=2,i.revive=0));return this.active&&this.clear&&!this.wait&&!this.gate&&(this.boss?this.b===4&&(this.mode="story"):this.trail||this.active.role==="wild"?(this.release(),this.clear=!1):this.powerShown?this.draft():(this.mode="power",this.powerShown=!0)),this.mode==="play"&&this.pickups(e),!0}}};var qt=(n,e)=>"<kbd>"+qe.label(n,e)+"</kbd>",Ey=(n,e)=>{let t=n.hero,i=n.i,s=n.mech>0,r=Nn(100*n.hp/e.hp,0,100),a=n.cool[t],o=e.power?qt(i,"power")+(t?" Portal":" Laser")+(a?" "+a.toFixed(1):""):"";return e.armor>=2&&(o+=" &nbsp; "+qt(i,"special")+" "+(s?Math.ceil(n.mech)+"s":n.meter>=99.9?t?"Nova":"Mech":Math.floor(n.meter)+"%")),e.duo||(o+=" &nbsp; "+qt(0,"swap")+" Swap"),'<div class="fighter f'+i+'" style="--c:'+n0[t]+'"><div class="portrait kid'+t+'"></div><div class="vitals2"><div class="tag2"><b>'+(e.duo?"P"+(i+1)+" \xB7 ":"")+S2[t]+"</b><em>"+Math.ceil(n.hp)+" <span>/ "+e.hp+'</span></em></div><div class="health"><span style="width:'+r+'%"></span></div>'+(e.armor>=2?'<div class="meter"><span style="width:'+n.meter+'%"></span></div>':"")+(o?'<div class="actions">'+o+"</div>":"")+"</div></div>"};function Cy(n){return n.b?n.gate?"Enter the world rift":n.prisons?.some(e=>e.hp>0)?"Break the gold padlocks":n.vault?n.crystals===2?"Vault unlocked":"Link the diamonds \u2022 "+n.crystals+" / 2":n.trail?"Stand on the prints \u2022 "+n.tracked+" / 4":n.boss?n.clear?"Collect the armor":n.name:n.active?n.active.role==="wild"?"Road ambush":n.enemies.some(e=>e.nest)?"Destroy the nests":"Wave "+Math.max(1,n.wave)+" / "+n.totalWaves:n.seals>=2?"Find the guardian":"Gather seals \u2022 "+n.seals+" / 2":"Strike both ways & dodge"}function Ry(n){let e=n.players[0],t=n.duo?1:0,i=" &nbsp; \xB7 &nbsp; ";if(!n.b&&qe.soloKeys()&&!n.duo)return"Click to move \u2022 "+(n.tutorial[0]?"\u2713 ":"")+"RMB / J punch \u2022 "+(n.tutorial[1]?"\u2713 ":"")+"Q / K kick \u2022 "+(n.tutorial[2]?"\u2713 ":"")+"Space / L dodge";if(!n.b)return["punch","kick","dodge"].map((o,l)=>(n.tutorial[l]?"\u2713 ":qt(0,o)+" ")+["Punch","Kick","Dodge"][l]).join(i)+(t?i+"P2 "+["punch","kick","dodge"].map(o=>qt(1,o)).join(" "):"");if(n.players.some(o=>o.hp<=0))return"Stay close to revive your sibling";let s=n.players.find(o=>o.counter>0);if(s)return"Perfect dodge \u2022 "+qt(s.i,"punch")+" or "+qt(s.i,"kick")+" to counter!";let r=n.players.find(o=>o.air>0);if(r)return"Sky break! &nbsp; "+qt(r.i,"kick")+" Slam &nbsp; or &nbsp; "+qt(r.i,"punch")+" Flurry";let a=n.players.find(o=>o.mech);if(a?.rail)return qt(a.i,"power")+" Rail Driver &nbsp; \u2022 &nbsp; "+a.rail.toFixed(1)+"s";if(n.players.some(o=>o.frozen&&!o.mech))return"On ice \u2022 dodge out or break it with kick, kick, punch";if(n.players.some(o=>o.inked))return"Ink slows power recovery \u2022 move clear or use Tidebreak";if(n.b===1&&n.active&&n.elapsed<5.5&&n.active.role==="start")return"\u25C6 Gold fills \u2192 dodge, then strike &nbsp; \u2022 &nbsp; Red lanes \u2192 evade";if(n.link)return"<b>"+Math.ceil(n.link.left)+"s</b> &nbsp; "+(!t&&e.hero?qt(0,"swap")+" Swap &nbsp; \u2192 &nbsp; ":"")+qt(0,"power")+" Fire through the portal";if(n.vault&&n.crystals<2)return"Yuki "+qt(t,"power")+" beside a diamond &nbsp; \u2192 &nbsp; Preston "+qt(0,"power")+" laser";if(n.lesson?.site===n.active&&n.lesson?.until>n.t)return n.lesson.info;if(a?.heat)return"Rail Driver \u2022 cooling "+a.heat.toFixed(1)+"s";if(a&&a.mech>6.5)return"Mech \u2022 "+qt(a.i,"punch")+" "+qt(a.i,"punch")+" "+qt(a.i,"kick")+" \u2192 "+qt(a.i,"power")+" Rail Driver";if(n.active&&n.b===1&&n.active.role==="seal"&&n.elapsed>6&&n.elapsed<10)return qt(0,"punch")+" "+qt(0,"kick")+" "+qt(0,"punch")+" &nbsp; Gale Step \u2022 dash through foes";if(n.polar&&!n.link&&!n.vault)return"Flux mark "+Math.ceil(n.polar.left)+"s \u2022 Yuki can burst the mark with a portal";if(n.nav.walls.some(o=>!o.broken&&We(e,o)<6.1))return"Break the cracked wall &nbsp; \u2022 &nbsp; Hit a reactor for a chain blast";if(n.armor>=3&&n.sync>=100)return"Rift storm ready &nbsp; \u2022 &nbsp; Link portal + laser";if(n.active&&n.b===1&&n.active.role==="start")return qt(0,"punch")+" "+qt(0,"punch")+" "+qt(0,"kick")+" &nbsp; Launch"+i+qt(0,"kick")+" Slam";if(!n.active){let o=n.objective();if(o){if(!gi(n.nav,o)||o.role&&!o.discovered)return n.seals>=2?"Explore the uncharted trails for the guardian":"Explore the open trails to find seals";let l=o;return'<span class="smallgem">'+"\u2192\u2198\u2193\u2199\u2190\u2196\u2191\u2197"[(Math.round(Math.atan2(l.z-e.z,l.x-e.x)*4/Math.PI)+8)%8]+"</span> &nbsp; "+(o.label||o.name||(o.kind==="crystal"?"Diamond":o.kind==="gear"?"Armor":"Chest"))+" &nbsp; "+Math.round(We(e,o))+" m"}}return""}function w2(n,e,t,i){let s=e.enemies.find(u=>u.boss),r=Ry(e);n.querySelector(".readouts")||(n.innerHTML='<div class="readouts"></div><div class="alerts"></div>'+(e.b?'<button class="mini" tabindex="-1" aria-label="Open world map"><canvas width="240" height="240"></canvas><span>G &nbsp; MAP</span></button>':""),e.b&&(n.querySelector(".mini").onclick=i));let a=e.active||e.field,o=!e.b||a?.discovered&&gi(e.nav,a)?e.name:"Uncharted trail",l=e.players.map(u=>Ey(u,e)).join("")+'<div class="compass"><small>'+Zr[e.b]+" &nbsp; / &nbsp; "+(e.boss?"Guardian":o)+"</small><h3>"+Cy(e)+"</h3>"+(s?'<div class="bossbar"><span style="width:'+100*s.hp/s.max+'%"></span></div>':"")+"</div>";r&&(l+='<div class="help2">'+r+"</div>"),e.combo>=4&&e.chain>0&&(l+='<div class="chain2"><i>'+e.combo+'</i> \xD7<div style="width:'+e.chain*50+'%"></div></div>'),e.armor>=3&&(l+='<div class="resonance">RIFT STORM &nbsp; '+Math.floor(e.sync)+'%<div style="width:'+e.sync+'%"></div></div>');let c=t&&e.t<t.until?'<div class="toast"><h3>'+t.text+"</h3><span>"+t.sub+"</span></div>":"",h=n.firstChild,f=n.children[1];h.last!==l&&(h.innerHTML=l,h.last=l),f.last!==c&&(f.innerHTML=c,f.last=c),e.b&&Jh(n.querySelector("canvas"),e,!1)}var og=0,u1=1,lg=2;var Qa=1,cg=2,dl=3,js=0,Mn=1,In=2,eo=0,pl=1,Ir=2,d1=3,p1=4,hg=5;var to=100,fg=101,ug=102,dg=103,pg=104,mg=200,gg=201,xg=202,vg=203,m1=204,g1=205,yg=206,_g=207,bg=208,Mg=209,Sg=210,wg=211,Tg=212,Ag=213,Eg=214,N0=0,U0=1,F0=2,el=3,z0=4,O0=5,B0=6,G0=7,Wc=0,Cg=1,Rg=2,Zs=0,x1=1,v1=2,y1=3,_1=4,b1=5,M1=6,S1=7;var w1=300,kr=301,aa=302,qc=303,Xc=304,tl=1e3,Gs=1001,V0=1002,an=1003,vf=1004;var T1=1005;var ii=1006,Pg=1007;var Lr=1008;var Zn=1009,A1=1010,E1=1011,ml=1012,yf=1013,vs=1014,Li=1015,Di=1016,_f=1017,bf=1018,no=1020,C1=35902,R1=35899,P1=1021,I1=1022,ys=1023,Hs=1026,$s=1027,Mf=1028,Sf=1029,oa=1030,wf=1031;var Tf=1033,Yc=33776,jc=33777,Zc=33778,$c=33779,Af=35840,Ef=35841,Cf=35842,Rf=35843,Pf=36196,If=37492,kf=37496,Lf=37488,Df=37489,Kc=37490,Nf=37491,Uf=37808,Ff=37809,zf=37810,Of=37811,Bf=37812,Gf=37813,Vf=37814,Hf=37815,Wf=37816,qf=37817,Xf=37818,Yf=37819,jf=37820,Zf=37821,$f=36492,Kf=36494,Jf=36495,Qf=36283,eu=36284,Jc=36285,tu=36286;var uc=2300,H0=2301,L0=2302,t1=2303,n1=2400,i1=2401,s1=2402;var Ig=3200;var Qc=0,kg=1,Dr="",Un="srgb",Ya="srgb-linear",dc="linear",kt="srgb";var D0=7680;var Lg=519,Dg=512,Ng=513,Ug=514,k1=515,Fg=516,zg=517,L1=518,D1=519,Og=35044,Ji=35048;var N1="300 es",$i=2e3,nl=2001;function Py(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Iy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Iy.Float16Array=Float16Array);function ky(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bg(){let n=pc("canvas");return n.style.display="block",n}var T2={},il=null;function U1(...n){let e="THREE."+n.shift();il?il("log",e,...n):console.log(e,...n)}function Gg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=Gg(n);let e="THREE."+n.shift();if(il)il("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=Gg(n);let e="THREE."+n.shift();if(il)il("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vs(...n){let e=n.join(" ");e in T2||(T2[e]=!0,tt(...n))}function Vg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Hg={[N0]:N0,[F0]:B0,[z0]:z0,[el]:O0,[U0]:U0,[B0]:F0,[G0]:G0,[O0]:el},Ws=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cd=Math.PI/180,W0=180/Math.PI;function gl(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function Ly(n,e){return(n%e+e)%e}function Rd(n,e,t){return(1-t)*n+t*e}function nu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function F1(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dy(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=F1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ny(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=F1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var H1=class H1{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};H1.prototype.isVector2=!0;var be=H1,Yt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,o=Math.sin(o*y)/_,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W1=class W1{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(A2.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(A2.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pd.copy(this).projectOnVector(e),this.sub(Pd)}reflect(e){return this.sub(Pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};W1.prototype.isVector3=!0;var N=W1,Pd=new N,A2=new Yt,q1=class q1{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],_=s[4],b=s[7],w=s[2],M=s[5],v=s[8];return r[0]=a*x+o*y+l*w,r[3]=a*m+o*_+l*M,r[6]=a*g+o*b+l*v,r[1]=c*x+h*y+f*w,r[4]=c*m+h*_+f*M,r[7]=c*g+h*b+f*v,r[2]=u*x+d*y+p*w,r[5]=u*m+d*_+p*M,r[8]=u*g+d*b+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Id.makeScale(e,t)),this}rotate(e){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Id.makeRotation(-e)),this}translate(e,t){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Id.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};q1.prototype.isMatrix3=!0;var Je=q1,Id=new Je,E2=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C2=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uy(){let n={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Qo(s.r),s.g=Qo(s.g),s.b=Qo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dr?dc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ya]:{primaries:e,whitePoint:i,transfer:dc,toXYZ:E2,fromXYZ:C2,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:E2,fromXYZ:C2,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var yt=Uy();function Ar(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Oo,q0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Oo===void 0&&(Oo=pc("canvas")),Oo.width=e.width,Oo.height=e.height;let s=Oo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Oo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ar(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ar(t[i]/255)*255):t[i]=Ar(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fy=0,sl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=gl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kd(s[a].image)):r.push(kd(s[a]))}else r=kd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function kd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?q0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var zy=0,Ld=new N,si=class n extends Ws{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gs,s=Gs,r=ii,a=Lr,o=ys,l=Zn,c=n.DEFAULT_ANISOTROPY,h=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=gl(),this.name="",this.source=new sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ld).x}get height(){return this.source.getSize(Ld).y}get depth(){return this.source.getSize(Ld).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==w1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tl:e.x=e.x-Math.floor(e.x);break;case Gs:e.x=e.x<0?0:1;break;case V0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tl:e.y=e.y-Math.floor(e.y);break;case Gs:e.y=e.y<0?0:1;break;case V0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=w1;si.DEFAULT_ANISOTROPY=1;var X1=class X1{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(d+1)/2,w=(g+1)/2,M=(h+u)/4,v=(f+x)/4,S=(p+m)/4;return _>b&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=v/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};X1.prototype.isVector4=!0;var Rt=X1,X0=class extends Ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new si({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends X0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},mc=class extends si{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Y0=class extends si{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xf=class xf{constructor(e,t,i,s,r,a,o,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,x,m)}set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xf().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Bo.setFromMatrixColumn(e,0).length(),r=1/Bo.setFromMatrixColumn(e,1).length(),a=1/Bo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oy,e,By)}lookAt(e,t,i){let s=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),$r.crossVectors(i,Ci),$r.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),$r.crossVectors(i,Ci)),$r.normalize(),i0.crossVectors(Ci,$r),s[0]=$r.x,s[4]=i0.x,s[8]=Ci.x,s[1]=$r.y,s[5]=i0.y,s[9]=Ci.y,s[2]=$r.z,s[6]=i0.z,s[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],_=i[7],b=i[11],w=i[15],M=s[0],v=s[4],S=s[8],T=s[12],A=s[1],C=s[5],I=s[9],k=s[13],L=s[2],D=s[6],O=s[10],z=s[14],Z=s[3],V=s[7],$=s[11],q=s[15];return r[0]=a*M+o*A+l*L+c*Z,r[4]=a*v+o*C+l*D+c*V,r[8]=a*S+o*I+l*O+c*$,r[12]=a*T+o*k+l*z+c*q,r[1]=h*M+f*A+u*L+d*Z,r[5]=h*v+f*C+u*D+d*V,r[9]=h*S+f*I+u*O+d*$,r[13]=h*T+f*k+u*z+d*q,r[2]=p*M+x*A+m*L+g*Z,r[6]=p*v+x*C+m*D+g*V,r[10]=p*S+x*I+m*O+g*$,r[14]=p*T+x*k+m*z+g*q,r[3]=y*M+_*A+b*L+w*Z,r[7]=y*v+_*C+b*D+w*V,r[11]=y*S+_*I+b*O+w*$,r[15]=y*T+_*k+b*z+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*d-c*u,_=o*d-c*f,b=o*u-l*f,w=a*d-c*h,M=a*u-l*h,v=a*f-o*h;return t*(x*y-m*_+g*b)-i*(p*y-m*w+g*M)+s*(p*_-x*w+g*v)-r*(p*b-x*M+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*o-i*a,_=t*l-s*a,b=t*c-r*a,w=i*l-s*o,M=i*c-r*o,v=s*c-r*l,S=h*x-f*p,T=h*m-u*p,A=h*g-d*p,C=f*m-u*x,I=f*g-d*x,k=u*g-d*m,L=y*k-_*I+b*C+w*A-M*T+v*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=(o*k-l*I+c*C)*D,e[1]=(s*I-i*k-r*C)*D,e[2]=(x*v-m*M+g*w)*D,e[3]=(u*M-f*v-d*w)*D,e[4]=(l*A-a*k-c*T)*D,e[5]=(t*k-s*A+r*T)*D,e[6]=(m*b-p*v-g*_)*D,e[7]=(h*v-u*b+d*_)*D,e[8]=(a*I-o*A+c*S)*D,e[9]=(i*A-t*I-r*S)*D,e[10]=(p*M-x*b+g*y)*D,e[11]=(f*b-h*M-d*y)*D,e[12]=(o*T-a*C-l*S)*D,e[13]=(t*C-i*T+s*S)*D,e[14]=(x*_-p*w-m*y)*D,e[15]=(h*w-f*_+u*y)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,y=l*c,_=l*h,b=l*f,w=i.x,M=i.y,v=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+b)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-b)*M,s[5]=(1-(u+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+_)*v,s[9]=(m-y)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Bo.set(s[0],s[1],s[2]).length(),o=Bo.set(s[4],s[5],s[6]).length(),l=Bo.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ps.copy(this);let c=1/a,h=1/o,f=1/l;return ps.elements[0]*=c,ps.elements[1]*=c,ps.elements[2]*=c,ps.elements[4]*=h,ps.elements[5]*=h,ps.elements[6]*=h,ps.elements[8]*=f,ps.elements[9]*=f,ps.elements[10]*=f,t.setFromRotationMatrix(ps),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=$i,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===$i)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===nl)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=$i,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===$i)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===nl)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};xf.prototype.isMatrix4=!0;var je=xf,Bo=new N,ps=new je,Oy=new N(0,0,0),By=new N(1,1,1),$r=new N,i0=new N,Ci=new N,R2=new je,P2=new Yt,_n=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return R2.makeRotationFromQuaternion(e),this.setFromRotationMatrix(R2,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return P2.setFromEuler(this),this.setFromQuaternion(P2,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var gc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gy=0,I2=new N,Go=new Yt,br=new je,s0=new N,ic=new N,Vy=new N,Hy=new Yt,k2=new N(1,0,0),L2=new N(0,1,0),D2=new N(0,0,1),N2={type:"added"},Wy={type:"removed"},Vo={type:"childadded",child:null},Dd={type:"childremoved",child:null},Nd=!0,Ud=!0,ai=class n extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=gl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new _n,i=new Yt,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Je}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Nd,this.matrixWorldAutoUpdate=Ud,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Go.setFromAxisAngle(e,t),this.quaternion.multiply(Go),this}rotateOnWorldAxis(e,t){return Go.setFromAxisAngle(e,t),this.quaternion.premultiply(Go),this}rotateX(e){return this.rotateOnAxis(k2,e)}rotateY(e){return this.rotateOnAxis(L2,e)}rotateZ(e){return this.rotateOnAxis(D2,e)}translateOnAxis(e,t){return I2.copy(e).applyQuaternion(this.quaternion),this.position.add(I2.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(k2,e)}translateY(e){return this.translateOnAxis(L2,e)}translateZ(e){return this.translateOnAxis(D2,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?s0.copy(e):s0.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(ic,s0,this.up):br.lookAt(s0,ic,this.up),this.quaternion.setFromRotationMatrix(br),s&&(br.extractRotation(s.matrixWorld),Go.setFromRotationMatrix(br),this.quaternion.premultiply(Go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(N2),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wy),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(N2),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,e,Vy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,Hy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ud}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ud=e}};ai.DEFAULT_UP=new N(0,1,0);var at=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},qy={type:"move"},rl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Wg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Fd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=Ly(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fd(a,r,e+1/3),this.g=Fd(a,r,e),this.b=Fd(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let i=Wg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}copyLinearToSRGB(e){return this.r=Qo(e.r),this.g=Qo(e.g),this.b=Qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return yt.workingToColorSpace(Yn.copy(this),e),Math.round(xt(Yn.r*255,0,255))*65536+Math.round(xt(Yn.g*255,0,255))*256+Math.round(xt(Yn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Yn.copy(this),t);let i=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=Un){yt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,i=Yn.g,s=Yn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(Ga),ms.s===0&&(ms.h=Ga.h),Ga.s===0&&(Ga.h=ms.h);let i=Rd(ms.h,Ga.h,t),s=Rd(ms.s,Ga.s,t),r=Rd(ms.l,Ga.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Ne;Ne.NAMES=Wg;var xc=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gs=new N,Mr=new N,zd=new N,Sr=new N,Ho=new N,Wo=new N,U2=new N,Od=new N,Bd=new N,Gd=new N,Vd=new Rt,Hd=new Rt,Wd=new Rt,vc=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gs.subVectors(e,t),s.cross(gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gs.subVectors(s,t),Mr.subVectors(i,t),zd.subVectors(e,t);let a=gs.dot(gs),o=gs.dot(Mr),l=gs.dot(zd),c=Mr.dot(Mr),h=Mr.dot(zd),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sr.x),l.addScaledVector(a,Sr.y),l.addScaledVector(o,Sr.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Vd.setScalar(0),Hd.setScalar(0),Wd.setScalar(0),Vd.fromBufferAttribute(e,t),Hd.fromBufferAttribute(e,i),Wd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vd,r.x),a.addScaledVector(Hd,r.y),a.addScaledVector(Wd,r.z),a}static isFrontFacing(e,t,i,s){return gs.subVectors(i,t),Mr.subVectors(e,t),gs.cross(Mr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gs.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),gs.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ho.subVectors(s,i),Wo.subVectors(r,i),Od.subVectors(e,i);let l=Ho.dot(Od),c=Wo.dot(Od);if(l<=0&&c<=0)return t.copy(i);Bd.subVectors(e,s);let h=Ho.dot(Bd),f=Wo.dot(Bd);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Ho,a);Gd.subVectors(e,r);let d=Ho.dot(Gd),p=Wo.dot(Gd);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Wo,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return U2.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(U2,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(i).addScaledVector(Ho,a).addScaledVector(Wo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qs=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xs):xs.fromBufferAttribute(r,a),xs.applyMatrix4(e.matrixWorld),this.expandByPoint(xs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),r0.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),r0.copy(i.boundingBox)),r0.applyMatrix4(e.matrixWorld),this.union(r0)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xs),xs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sc),a0.subVectors(this.max,sc),qo.subVectors(e.a,sc),Xo.subVectors(e.b,sc),Yo.subVectors(e.c,sc),!qd(Xy,qo,Xo,Yo,a0)))return!1;Kr.subVectors(Xo,qo),Jr.subVectors(Yo,Xo),Va.subVectors(qo,Yo);let t=[0,-Kr.z,Kr.y,0,-Jr.z,Jr.y,0,-Va.z,Va.y,Kr.z,0,-Kr.x,Jr.z,0,-Jr.x,Va.z,0,-Va.x,-Kr.y,Kr.x,0,-Jr.y,Jr.x,0,-Va.y,Va.x,0];return qd(t,qo,Xo,Yo,a0)?(o0.crossVectors(Kr,Jr),t=[o0.x,o0.y,o0.z],qd(t,qo,Xo,Yo,a0)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wr=[new N,new N,new N,new N,new N,new N,new N,new N],xs=new N,r0=new qs,qo=new N,Xo=new N,Yo=new N,Kr=new N,Jr=new N,Va=new N,sc=new N,a0=new N,o0=new N,Ha=new N,Xy=[1,0,0,0,1,0,0,0,1];function qd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ha.fromArray(n,r);let o=s.x*Math.abs(Ha.x)+s.y*Math.abs(Ha.y)+s.z*Math.abs(Ha.z),l=e.dot(Ha),c=t.dot(Ha),h=i.dot(Ha);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gn=new N,l0=new be,Yy=0,yi=class extends Ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Og,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=e!==void 0?F1(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)l0.fromBufferAttribute(this,t),l0.applyMatrix3(e),this.setXY(t,l0.x,l0.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ny(e,this.array)}};var yc=class extends yi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var _c=class extends yi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends yi{constructor(e,t,i){super(new Float32Array(e),t,i)}},jy=new qs,rc=new N,Xd=new N,Er=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rc.subVectors(e,this.center);let t=rc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(rc,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rc.copy(e.center).add(Xd)),this.expandByPoint(rc.copy(e.center).sub(Xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zy=0,Zi=new je,Yd=new ai,jo=new N,Ri=new qs,ac=new qs,Os=new N,c0=new N,h0=new N,Pt=class n extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=gl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Py(e)?_c:yc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zi.makeRotationFromQuaternion(e),this.applyMatrix4(Zi),this}rotateX(e){return Zi.makeRotationX(e),this.applyMatrix4(Zi),this}rotateY(e){return Zi.makeRotationY(e),this.applyMatrix4(Zi),this}rotateZ(e){return Zi.makeRotationZ(e),this.applyMatrix4(Zi),this}translate(e,t,i){return Zi.makeTranslation(e,t,i),this.applyMatrix4(Zi),this}scale(e,t,i){return Zi.makeScale(e,t,i),this.applyMatrix4(Zi),this}lookAt(e){return Yd.lookAt(e),Yd.updateMatrix(),this.applyMatrix4(Yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(c0.addVectors(this.boundingBox.min,Ri.min),h0.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(c0),this.boundingBox.expandByPoint(h0)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ac.setFromBufferAttribute(o),this.morphTargetsRelative?(c0.addVectors(Ri.min,ac.min),h0.addVectors(Ri.max,ac.max),Ri.expandByPoint(c0),Ri.expandByPoint(h0)):(Ri.expandByPoint(ac.min),Ri.expandByPoint(ac.max))}Ri.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Os.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Os));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Os.fromBufferAttribute(o,c),l&&(jo.fromBufferAttribute(e,c),Os.add(jo)),s=Math.max(s,i.distanceToSquared(Os))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new yi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new N,l[T]=new N;let h=new N,f=new N,u=new N,d=new be,p=new be,x=new be,m=new N,g=new N;function y(T,A,C){c[T]=c[A]=c[C]=1,h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),u.fromBufferAttribute(i,C),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,C),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(I),o[T].add(m),o[A].add(m),o[C].add(m),l[T].add(g),l[A].add(g),l[C].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,A=_.length;T<A;++T){let C=_[T],I=C.start,k=C.count;for(let L=I,D=Math.min(e.count,I+k);L<D;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new N,w=new N,M=new N,v=new N;function S(T){M.fromBufferAttribute(s,T),v.copy(M);let A=o[T];b.copy(A),b.sub(M.multiplyScalar(M.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),w.crossVectors(v,A);let I=w.dot(l[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,I)}for(let T=0,A=i.count;T<A;++T)c[T]&&S(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Os.fromBufferAttribute(e,t),Os.normalize(),e.setXYZ(t,Os.x,Os.y,Os.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new yi(u,h,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jd=new N,$y=new N,Ky=new Je,Pi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=jd.subVectors(i,t).cross($y.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(jd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ky.getNormalMatrix(e),s=this.coplanarPoint(jd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jy=0,Xs=class extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=gl(),this.name="",this.type="Material",this.blending=pl,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=m1,this.blendDst=g1,this.blendEquation=to,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=D0,this.stencilZFail=D0,this.stencilZPass=D0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Tr=new N,Zd=new N,f0=new N,u0=new N,bc=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tr.copy(this.origin).addScaledVector(this.direction,t),Tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zd.copy(e).add(t).multiplyScalar(.5),f0.copy(t).sub(e).normalize(),u0.copy(this.origin).sub(Zd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(f0),o=u0.dot(this.direction),l=-u0.dot(f0),c=u0.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zd).addScaledVector(f0,u),d}intersectSphere(e,t){if(e.radius<0)return null;Tr.subVectors(e.center,this.origin);let i=Tr.dot(this.direction),s=Tr.dot(Tr)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Tr)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,y=i.y-a.y,_=i.z-a.z,b=Math.abs(l),w=Math.abs(c),M=Math.abs(h),v,S,T,A,C,I,k,L,D,O,z,Z;if(b>=w&&b>=M?(T=l,I=f,D=p,Z=g,l>=0?(v=c,S=h,A=u,C=d,k=x,L=m,O=y,z=_):(v=h,S=c,A=d,C=u,k=m,L=x,O=_,z=y)):w>=M?(T=c,I=u,D=x,Z=y,c>=0?(v=h,S=l,A=d,C=f,k=m,L=p,O=_,z=g):(v=l,S=h,A=f,C=d,k=p,L=m,O=g,z=_)):(T=h,I=d,D=m,Z=_,h>=0?(v=l,S=c,A=f,C=u,k=p,L=x,O=g,z=y):(v=c,S=l,A=u,C=f,k=x,L=p,O=y,z=g)),T===0)return null;let V=v/T,$=S/T,q=1/T,te=A-V*I,Y=C-$*I,U=k-V*D,X=L-$*D,j=O-V*Z,ae=z-$*Z,J=j*X-ae*U,se=te*ae-Y*j,Ee=U*Y-X*te;if(s){if(J<0||se<0||Ee<0)return null}else if((J<0||se<0||Ee<0)&&(J>0||se>0||Ee>0))return null;let ge=J+se+Ee;if(ge===0)return null;let Ae=q*(J*I+se*D+Ee*Z);return(ge>0?Ae<0:Ae>0)?null:this.at(Ae/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ki=class extends Xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},F2=new je,Wa=new bc,d0=new Er,z2=new N,p0=new N,m0=new N,g0=new N,O2=new N,B2=new N,G2=new N,x0=new be,v0=new be,y0=new be,$d=new Rt,_0=new Rt,V2=new N,b0=new N,wt=class extends ai{constructor(e=new Pt,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){_0.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&($d.fromBufferAttribute(a[c],t),o?_0.addScaledVector($d,f):_0.addScaledVector($d.sub(i),f))}i.add(_0)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),d0.copy(i.boundingSphere),d0.applyMatrix4(r),Wa.copy(e.ray).recast(e.near),!(d0.containsPoint(Wa.origin)===!1&&(Wa.intersectSphere(d0,z2)===null||Wa.origin.distanceToSquared(z2)>(e.far-e.near)**2))&&(F2.copy(r).invert(),Wa.copy(e.ray).applyMatrix4(F2),!(i.boundingBox!==null&&Wa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wa)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,w=_;b<w;b+=3){let M=o.getX(b),v=o.getX(b+1),S=o.getX(b+2);s=M0(this,g,e,i,c,h,f,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);s=M0(this,a,e,i,c,h,f,y,_,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,w=_;b<w;b+=3){let M=b,v=b+1,S=b+2;s=M0(this,g,e,i,c,h,f,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,_=m+1,b=m+2;s=M0(this,a,e,i,c,h,f,y,_,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qy(n,e,t,i,s,r,a,o){let l;if(e.side===Mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===js,o),l===null)return null;b0.copy(o),b0.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(b0);return c<t.near||c>t.far?null:{distance:c,point:b0.clone(),object:n}}function M0(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,p0),n.getVertexAttribute("position",l,m0),n.getVertexAttribute("position",c,g0);let h=Qy(n,e,t,i,p0,m0,g0,V2);if(h){let f=new N;vc.getBarycoord(V2,p0,m0,g0,f),s&&(n.getVertexAttribute("uv",o,x0),n.getVertexAttribute("uv",l,v0),n.getVertexAttribute("uv",c,y0),h.uv=new be().addScaledVector(x0,f.x).addScaledVector(v0,f.y).addScaledVector(y0,f.z)),r&&(n.getVertexAttribute("uv1",o,x0),n.getVertexAttribute("uv1",l,v0),n.getVertexAttribute("uv1",c,y0),h.uv1=new be().addScaledVector(x0,f.x).addScaledVector(v0,f.y).addScaledVector(y0,f.z)),a&&(n.getVertexAttribute("normal",o,O2),n.getVertexAttribute("normal",l,B2),n.getVertexAttribute("normal",c,G2),h.normal=new N().addScaledVector(O2,f.x).addScaledVector(B2,f.y).addScaledVector(G2,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};vc.getNormal(p0,m0,g0,u.normal),h.face=u,h.barycoord=f}return h}var Cr=class extends si{constructor(e=null,t=1,i=1,s,r,a,o,l,c=an,h=an,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mc=class extends yi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zo=new je,H2=new je,S0=[],W2=new qs,e4=new je,oc=new wt,lc=new Er,bn=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,e4)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zo),W2.copy(e.boundingBox).applyMatrix4(Zo),this.boundingBox.union(W2)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zo),lc.copy(e.boundingSphere).applyMatrix4(Zo),this.boundingSphere.union(lc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oc.geometry=this.geometry,oc.material=this.material,oc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(i),e.ray.intersectsSphere(lc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zo),H2.multiplyMatrices(i,Zo),oc.matrixWorld=H2,oc.raycast(e,S0);for(let a=0,o=S0.length;a<o;a++){let l=S0[a];l.instanceId=r,l.object=this,t.push(l)}S0.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(s*this.count),s,this.count,Mf,Li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qa=new Er,t4=new be(.5,.5),w0=new N,ea=class{constructor(e=new Pi,t=new Pi,i=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$i,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],_=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,g-p,w-y).normalize(),s[1].setComponents(c+a,d+h,g+p,w+y).normalize(),s[2].setComponents(c+o,d+f,g+x,w+_).normalize(),s[3].setComponents(c-o,d-f,g-x,w-_).normalize(),i)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,d-u,g-m,w-b).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-b).normalize(),t===$i)s[5].setComponents(c+l,d+u,g+m,w+b).normalize();else if(t===nl)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qa)}intersectsSprite(e){qa.center.set(0,0,0);let t=t4.distanceTo(e.center);return qa.radius=.7071067811865476+t,qa.applyMatrix4(e.matrixWorld),this.intersectsSphere(qa)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(w0.x=s.normal.x>0?e.max.x:e.min.x,w0.y=s.normal.y>0?e.max.y:e.min.y,w0.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(w0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},q2=new je,j0=class n{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];q2.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ea),i[s].setFromProjectionMatrix(q2,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ea),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Z0=class extends Xs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},X2=new je,r1=new bc,T0=new Er,A0=new N,Sc=class extends ai{constructor(e=new Pt,t=new Z0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),T0.copy(i.boundingSphere),T0.applyMatrix4(s),T0.radius+=r,e.ray.intersectsSphere(T0)===!1)return;X2.copy(s).invert(),r1.copy(e.ray).applyMatrix4(X2);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let m=c.getX(p);A0.fromBufferAttribute(f,m),Y2(A0,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)A0.fromBufferAttribute(f,p),Y2(A0,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Y2(n,e,t,i,s,r,a){let o=r1.distanceSqToPoint(n);if(o<t){let l=new N;r1.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wc=class extends si{constructor(e=[],t=kr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends si{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rr=class extends si{constructor(e,t,i=vs,s,r,a,o=an,l=an,c,h=Hs,f=1){if(h!==Hs&&h!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tc=class extends Rr{constructor(e,t=vs,i=kr,s,r,a=an,o=an,l,c=Hs){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ac=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_i=class n extends Pt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(f,2));function p(x,m,g,y,_,b,w,M,v,S,T){let A=b/v,C=w/S,I=b/2,k=w/2,L=M/2,D=v+1,O=S+1,z=0,Z=0,V=new N;for(let $=0;$<O;$++){let q=$*C-k;for(let te=0;te<D;te++){let Y=te*A-I;V[x]=Y*y,V[m]=q*_,V[g]=L,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[g]=M>0?1:-1,h.push(V.x,V.y,V.z),f.push(te/v),f.push(1-$/S),z+=1}}for(let $=0;$<S;$++)for(let q=0;q<v;q++){let te=u+q+D*$,Y=u+q+D*($+1),U=u+(q+1)+D*($+1),X=u+(q+1)+D*$;l.push(te,Y,X),l.push(Y,U,X),Z+=6}o.addGroup(d,Z,T),d+=Z,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ec=class n extends Pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pr=class n extends Pt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=i/2,g=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(d,2));function y(){let b=new N,w=new N,M=0,v=(t-e)/i;for(let S=0;S<=r;S++){let T=[],A=S/r,C=A*(t-e)+e;for(let I=0;I<=s;I++){let k=I/s,L=k*l+o,D=Math.sin(L),O=Math.cos(L);w.x=C*D,w.y=-A*i+m,w.z=C*O,f.push(w.x,w.y,w.z),b.set(D,v,O).normalize(),u.push(b.x,b.y,b.z),d.push(k,1-A),T.push(p++)}x.push(T)}for(let S=0;S<s;S++)for(let T=0;T<r;T++){let A=x[T][S],C=x[T+1][S],I=x[T+1][S+1],k=x[T][S+1];(e>0||T!==0)&&(h.push(A,C,k),M+=3),(t>0||T!==r-1)&&(h.push(C,I,k),M+=3)}c.addGroup(g,M,0),g+=M}function _(b){let w=p,M=new be,v=new N,S=0,T=b===!0?e:t,A=b===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),p++;let C=p;for(let I=0;I<=s;I++){let L=I/s*l+o,D=Math.cos(L),O=Math.sin(L);v.x=T*O,v.y=m*A,v.z=T*D,f.push(v.x,v.y,v.z),u.push(0,A,0),M.x=D*.5+.5,M.y=O*.5*A+.5,d.push(M.x,M.y),p++}for(let I=0;I<s;I++){let k=w+I,L=C+I;b===!0?h.push(L,L+1,k):h.push(L+1,L,k),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var al=class n extends Pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new N,b=new N,w=new N;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],b),d(t[M+2],w),l(_,b,w,y)}function l(y,_,b,w){let M=w+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let T=y.clone().lerp(b,S/M),A=_.clone().lerp(b,S/M),C=M-S;for(let I=0;I<=C;I++)I===0&&S===M?v[S][I]=T:v[S][I]=T.clone().lerp(A,I/C)}for(let S=0;S<M;S++)for(let T=0;T<2*(M-S)-1;T++){let A=Math.floor(T/2);T%2===0?(u(v[S][A+1]),u(v[S+1][A]),u(v[S][A])):(u(v[S][A+1]),u(v[S+1][A+1]),u(v[S+1][A]))}}function c(y){let _=new N;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(y),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let y=new N;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let b=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(b,1-w)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let _=a[y+0],b=a[y+2],w=a[y+4],M=Math.max(_,b,w),v=Math.min(_,b,w);M>.9&&v<.1&&(_<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,_){let b=y*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function p(){let y=new N,_=new N,b=new N,w=new N,M=new be,v=new be,S=new be;for(let T=0,A=0;T<r.length;T+=9,A+=6){y.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),M.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(y).add(_).add(b).divideScalar(3);let C=m(w);x(M,A+0,y,C),x(v,A+2,_,C),x(S,A+4,b,C)}}function x(y,_,b,w){w<0&&y.x===1&&(a[_]=y.x-1),b.x===0&&b.z===0&&(a[_]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Cc=class n extends al{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new je;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(xt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ol=class extends Ii{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$0=class extends ol{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function z1(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var j2=new N,Z2=new N,Kd=new z1,Jd=new z1,Qd=new z1,ta=class extends Ii{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Z2.subVectors(s[0],s[1]).add(s[0]),c=Z2);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(j2.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=j2),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Kd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),Jd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),Qd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Kd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Jd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Qd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Kd.calc(l),Jd.calc(l),Qd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $2(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function n4(n,e){let t=1-n;return t*t*e}function i4(n,e){return 2*(1-n)*n*e}function s4(n,e){return n*n*e}function hc(n,e,t,i){return n4(n,e)+i4(n,t)+s4(n,i)}function r4(n,e){let t=1-n;return t*t*t*e}function a4(n,e){let t=1-n;return 3*t*t*n*e}function o4(n,e){return 3*(1-n)*n*n*e}function l4(n,e){return n*n*n*e}function fc(n,e,t,i,s){return r4(n,e)+a4(n,t)+o4(n,i)+l4(n,s)}var Rc=class extends Ii{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fc(e,s.x,r.x,a.x,o.x),fc(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},K0=class extends Ii{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fc(e,s.x,r.x,a.x,o.x),fc(e,s.y,r.y,a.y,o.y),fc(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pc=class extends Ii{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},J0=class extends Ii{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends Ii{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(hc(e,s.x,r.x,a.x),hc(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Ii{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(hc(e,s.x,r.x,a.x),hc(e,s.y,r.y,a.y),hc(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lc=class extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set($2(o,l.x,c.x,h.x,f.x),$2(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Q0=Object.freeze({__proto__:null,ArcCurve:$0,CatmullRomCurve3:ta,CubicBezierCurve:Rc,CubicBezierCurve3:K0,EllipseCurve:ol,LineCurve:Pc,LineCurve3:J0,QuadraticBezierCurve:Ic,QuadraticBezierCurve3:kc,SplineCurve:Lc}),ef=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Q0[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Q0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Dc=class extends ef{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Pc(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ic(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Rc(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Lc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ol(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Za=class extends Dc{constructor(e){super(e),this.uuid=gl(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Dc().fromJSON(s))}return this}};function c4(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=qg(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=p4(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=n[u],p=n[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Nc(r,a,t,o,l,c,0),a}function qg(n,e,t,i,s){let r;if(s===T4(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=K2(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=K2(a/i|0,n[a],n[a+1],r);return r&&ll(r,r.next)&&(Fc(r),r=r.next),r}function $a(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ll(t,t.next)||rn(t.prev,t,t.next)===0)){if(Fc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Nc(n,e,t,i,s,r,a){if(!n)return;!a&&r&&y4(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?f4(n,i,s,r):h4(n)){e.push(l.i,n.i,c.i),Fc(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=u4($a(n),e),Nc(n,e,t,i,s,r,2)):a===2&&d4(n,e,t,i,s,r):Nc($a(n),e,t,i,s,r,1);break}}}function h4(n){let e=n.prev,t=n,i=n.next;if(rn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&cc(s,o,r,l,a,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function f4(n,e,t,i){let s=n.prev,r=n,a=n.next;if(rn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),m=Math.max(h,f,u),g=a1(d,p,e,t,i),y=a1(x,m,e,t,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=g&&b&&b.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&cc(o,h,l,f,c,u,_.x,_.y)&&rn(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&cc(o,h,l,f,c,u,b.x,b.y)&&rn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&cc(o,h,l,f,c,u,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&cc(o,h,l,f,c,u,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function u4(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ll(i,s)&&Yg(i,t,t.next,s)&&Uc(i,s)&&Uc(s,i)&&(e.push(i.i,t.i,s.i),Fc(t),Fc(t.next),t=n=s),t=t.next}while(t!==n);return $a(t)}function d4(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&M4(a,o)){let l=jg(a,o);a=$a(a,a.next),l=$a(l,l.next),Nc(a,e,t,i,s,r,0),Nc(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function p4(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=qg(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(b4(c))}s.sort(m4);for(let r=0;r<s.length;r++)t=g4(s[r],t);return t}function m4(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function g4(n,e){let t=x4(n,e);if(!t)return e;let i=jg(t,n);return $a(i,i.next),$a(t,t.next)}function x4(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ll(n,t))return t;do{if(ll(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Xg(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);Uc(t,n)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&v4(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function v4(n,e){return rn(n.prev,n,e.prev)<0&&rn(e.next,n,n.next)<0}function y4(n,e,t,i){let s=n;do s.z===0&&(s.z=a1(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_4(s)}function _4(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function a1(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function b4(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Xg(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function cc(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Xg(n,e,t,i,s,r,a,o)}function M4(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!S4(n,e)&&(Uc(n,e)&&Uc(e,n)&&w4(n,e)&&(rn(n.prev,n,e.prev)||rn(n,e.prev,e))||ll(n,e)&&rn(n.prev,n,n.next)>0&&rn(e.prev,e,e.next)>0)}function rn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ll(n,e){return n.x===e.x&&n.y===e.y}function Yg(n,e,t,i){let s=C0(rn(n,e,t)),r=C0(rn(n,e,i)),a=C0(rn(t,i,n)),o=C0(rn(t,i,e));return!!(s!==r&&a!==o||s===0&&E0(n,t,e)||r===0&&E0(n,i,e)||a===0&&E0(t,n,i)||o===0&&E0(t,e,i))}function E0(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function C0(n){return n>0?1:n<0?-1:0}function S4(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Uc(n,e){return rn(n.prev,n,n.next)<0?rn(n,e,n.next)>=0&&rn(n,n.prev,e)>=0:rn(n,e,n.prev)<0||rn(n,n.next,e)<0}function w4(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function jg(n,e){let t=o1(n.i,n.x,n.y),i=o1(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function K2(n,e,t,i){let s=o1(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function o1(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T4(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var l1=class{static triangulate(e,t,i=2){return c4(e,t,i)}},Xa=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];J2(e),Q2(i,e);let a=e.length;t.forEach(J2);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Q2(i,t[l]);let o=l1.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function J2(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Q2(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var cl=class n extends Pt{constructor(e=new Za([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:A4,_,b=!1,w,M,v,S;if(g){_=g.getSpacedPoints(h),b=!0,u=!1;let ie=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ie),M=new N,v=new N,S=new N}u||(m=0,d=0,p=0,x=0);let T=o.extractPoints(c),A=T.shape,C=T.holes;!Xa.isClockWise(A)&&(A=A.reverse());for(let ie=0,ne=C.length;ie<ne;ie++){let pe=C[ie];Xa.isClockWise(pe)&&(C[ie]=pe.reverse())}function k(ie){let pe=10000000000000001e-36,we=ie[0];for(let xe=1;xe<=ie.length;xe++){let Ue=xe%ie.length,Oe=ie[Ue],lt=Oe.x-we.x,ht=Oe.y-we.y,ut=lt*lt+ht*ht,B=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(we.x),Math.abs(we.y)),nn=pe*B*B;if(ut<=nn){ie.splice(Ue,1),xe--;continue}we=Oe}}k(A),C.forEach(k);let L=C.length,D=A;for(let ie=0;ie<L;ie++){let ne=C[ie];A=A.concat(ne)}function O(ie,ne,pe){return ne||Ke("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ne,pe)}let z=A.length;function Z(ie,ne,pe){let we,xe,Ue,Oe=ie.x-ne.x,lt=ie.y-ne.y,ht=pe.x-ie.x,ut=pe.y-ie.y,B=Oe*Oe+lt*lt,nn=Oe*ut-lt*ht;if(Math.abs(nn)>Number.EPSILON){let dt=Math.sqrt(B),Lt=Math.sqrt(ht*ht+ut*ut),Pe=ne.x-lt/dt,H=ne.y+Oe/dt,K=pe.x-ut/Lt,ue=pe.y+ht/Lt,P=((K-Pe)*ut-(ue-H)*ht)/(Oe*ut-lt*ht);we=Pe+Oe*P-ie.x,xe=H+lt*P-ie.y;let E=we*we+xe*xe;if(E<=2)return new be(we,xe);Ue=Math.sqrt(E/2)}else{let dt=!1;Oe>Number.EPSILON?ht>Number.EPSILON&&(dt=!0):Oe<-Number.EPSILON?ht<-Number.EPSILON&&(dt=!0):Math.sign(lt)===Math.sign(ut)&&(dt=!0),dt?(we=-lt,xe=Oe,Ue=Math.sqrt(B)):(we=Oe,xe=lt,Ue=Math.sqrt(B/2))}return new be(we/Ue,xe/Ue)}let V=[];for(let ie=0,ne=D.length,pe=ne-1,we=ie+1;ie<ne;ie++,pe++,we++)pe===ne&&(pe=0),we===ne&&(we=0),V[ie]=Z(D[ie],D[pe],D[we]);let $=[],q,te=V.concat();for(let ie=0,ne=L;ie<ne;ie++){let pe=C[ie];q=[];for(let we=0,xe=pe.length,Ue=xe-1,Oe=we+1;we<xe;we++,Ue++,Oe++)Ue===xe&&(Ue=0),Oe===xe&&(Oe=0),q[we]=Z(pe[we],pe[Ue],pe[Oe]);$.push(q),te=te.concat(q)}let Y;if(m===0)Y=Xa.triangulateShape(D,C);else{let ie=[],ne=[];for(let pe=0;pe<m;pe++){let we=pe/m,xe=d*Math.cos(we*Math.PI/2),Ue=p*Math.sin(we*Math.PI/2)+x;for(let Oe=0,lt=D.length;Oe<lt;Oe++){let ht=O(D[Oe],V[Oe],Ue);se(ht.x,ht.y,-xe),we===0&&ie.push(ht)}for(let Oe=0,lt=L;Oe<lt;Oe++){let ht=C[Oe];q=$[Oe];let ut=[];for(let B=0,nn=ht.length;B<nn;B++){let dt=O(ht[B],q[B],Ue);se(dt.x,dt.y,-xe),we===0&&ut.push(dt)}we===0&&ne.push(ut)}}Y=Xa.triangulateShape(ie,ne)}let U=Y.length,X=p+x;for(let ie=0;ie<z;ie++){let ne=u?O(A[ie],te[ie],X):A[ie];b?(v.copy(w.normals[0]).multiplyScalar(ne.x),M.copy(w.binormals[0]).multiplyScalar(ne.y),S.copy(_[0]).add(v).add(M),se(S.x,S.y,S.z)):se(ne.x,ne.y,0)}for(let ie=1;ie<=h;ie++)for(let ne=0;ne<z;ne++){let pe=u?O(A[ne],te[ne],X):A[ne];b?(v.copy(w.normals[ie]).multiplyScalar(pe.x),M.copy(w.binormals[ie]).multiplyScalar(pe.y),S.copy(_[ie]).add(v).add(M),se(S.x,S.y,S.z)):se(pe.x,pe.y,f/h*ie)}for(let ie=m-1;ie>=0;ie--){let ne=ie/m,pe=d*Math.cos(ne*Math.PI/2),we=p*Math.sin(ne*Math.PI/2)+x;for(let xe=0,Ue=D.length;xe<Ue;xe++){let Oe=O(D[xe],V[xe],we);se(Oe.x,Oe.y,f+pe)}for(let xe=0,Ue=C.length;xe<Ue;xe++){let Oe=C[xe];q=$[xe];for(let lt=0,ht=Oe.length;lt<ht;lt++){let ut=O(Oe[lt],q[lt],we);b?se(ut.x,ut.y+_[h-1].y,_[h-1].x+pe):se(ut.x,ut.y,f+pe)}}}j(),ae();function j(){let ie=s.length/3;if(u){let ne=0,pe=z*ne;for(let we=0;we<U;we++){let xe=Y[we];Ee(xe[2]+pe,xe[1]+pe,xe[0]+pe)}ne=h+m*2,pe=z*ne;for(let we=0;we<U;we++){let xe=Y[we];Ee(xe[0]+pe,xe[1]+pe,xe[2]+pe)}}else{for(let ne=0;ne<U;ne++){let pe=Y[ne];Ee(pe[2],pe[1],pe[0])}for(let ne=0;ne<U;ne++){let pe=Y[ne];Ee(pe[0]+z*h,pe[1]+z*h,pe[2]+z*h)}}i.addGroup(ie,s.length/3-ie,0)}function ae(){let ie=s.length/3,ne=0;J(D,ne),ne+=D.length;for(let pe=0,we=C.length;pe<we;pe++){let xe=C[pe];J(xe,ne),ne+=xe.length}i.addGroup(ie,s.length/3-ie,1)}function J(ie,ne){let pe=ie.length;for(;--pe>=0;){let we=pe,xe=pe-1;xe<0&&(xe=ie.length-1);for(let Ue=0,Oe=h+m*2;Ue<Oe;Ue++){let lt=z*Ue,ht=z*(Ue+1),ut=ne+we+lt,B=ne+xe+lt,nn=ne+xe+ht,dt=ne+we+ht;ge(ut,B,nn,dt)}}}function se(ie,ne,pe){l.push(ie),l.push(ne),l.push(pe)}function Ee(ie,ne,pe){Ae(ie),Ae(ne),Ae(pe);let we=s.length/3,xe=y.generateTopUV(i,s,we-3,we-2,we-1);Re(xe[0]),Re(xe[1]),Re(xe[2])}function ge(ie,ne,pe,we){Ae(ie),Ae(ne),Ae(we),Ae(ne),Ae(pe),Ae(we);let xe=s.length/3,Ue=y.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);Re(Ue[0]),Re(Ue[1]),Re(Ue[3]),Re(Ue[1]),Re(Ue[2]),Re(Ue[3])}function Ae(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Re(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return E4(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Q0[s.type]().fromJSON(s)),new n(i,e.options)}},A4={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-f),new be(u,1-p),new be(x,1-g)]:[new be(o,1-l),new be(h,1-f),new be(d,1-p),new be(m,1-g)]}};function E4(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var na=class n extends al{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var hl=class n extends al{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fn=class n extends Pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let _=0;_<c;_++){let b=_*f-r;p.push(b,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let _=y+c*g,b=y+c*(g+1),w=y+1+c*(g+1),M=y+1+c*g;d.push(_,b,M),d.push(b,w,M)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ys=class n extends Pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],_=g/i,b=a+_*o,w=e*Math.cos(b),M=Math.sqrt(e*e-w*w),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let T=S/t,A=s+T*r;f.x=-M*Math.cos(A),f.y=w,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(T+v,1-_),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let _=h[g][y+1],b=h[g][y],w=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&d.push(_,b,M),(g!==i-1||l<Math.PI)&&d.push(b,w,M)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ka=class n extends Pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,d=new N,p=new N;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,_=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(g,y,b),l.push(y,_,b)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var zc=class n extends Pt{constructor(e=new kc(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new be,h=new N,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(d,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),y(),g()}function m(_){h=e.getPointAt(_/t,h);let b=a.normals[_],w=a.binormals[_];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,S=Math.sin(v),T=-Math.cos(v);l.x=T*b.x+S*w.x,l.y=T*b.y+S*w.y,l.z=T*b.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let b=1;b<=s;b++){let w=(s+1)*(_-1)+(b-1),M=(s+1)*_+(b-1),v=(s+1)*_+b,S=(s+1)*(_-1)+b;p.push(w,M,S),p.push(M,v,S)}}function y(){for(let _=0;_<=t;_++)for(let b=0;b<=s;b++)c.x=_/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Q0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function io(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(eg(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(eg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $n(n){let e={};for(let t=0;t<n.length;t++){let i=io(n[t]);for(let s in i)e[s]=i[s]}return e}function eg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function C4(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function O1(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var iu={clone:io,merge:$n},R4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R4,this.fragmentShader=P4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=C4(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tf=class extends _t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Oc=class extends Xs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jn=class extends Xs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nf=class extends Xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sf=class extends Xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function R0(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ia=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rf=class extends ia{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:n1,endingEnd:n1}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case i1:r=e,o=2*t-i;break;case s1:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case i1:a=e,l=2*i-t;break;case s1:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-d)*m+(1.5+d)*x+.5*p,b=d*m-d*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+y*a[c+w]+_*a[l+w]+b*a[f+w];return r}},af=class extends ia{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},of=class extends ia{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lf=class extends ia{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*u+p*2,y=f[g],_=f[g+1],b=e*u+p*2,w=h[b],M=h[b+1],v=k4(i,t,y,w,s);r[p]=Zg(v,x,_,M,m)}return r}};function Zg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function I4(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function k4(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Zg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=I4(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ki=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),R0(e.settings)&&(i.settings={inTangents:$o(e.settings.inTangents,Array),outTangents:$o(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case uc:t=this.InterpolantFactoryMethodDiscrete;break;case H0:t=this.InterpolantFactoryMethodLinear;break;case L0:t=this.InterpolantFactoryMethodSmooth;break;case t1:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uc;case this.InterpolantFactoryMethodLinear:return H0;case this.InterpolantFactoryMethodSmooth:return L0;case this.InterpolantFactoryMethodBezier:return t1}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;R0(this.settings)&&(tg(this.settings.inTangents,e),tg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;R0(this.settings)&&(ng(this.settings.inTangents,e),ng(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ky(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===L0,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,R0(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ng(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=H0;var sa=class extends ki{constructor(e,t,i){super(e,t,i)}};sa.prototype.ValueTypeName="bool";sa.prototype.ValueBufferType=Array;sa.prototype.DefaultInterpolation=uc;sa.prototype.InterpolantFactoryMethodLinear=void 0;sa.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}};cf.prototype.ValueTypeName="color";var hf=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}};hf.prototype.ValueTypeName="number";var ff=class extends ia{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Yt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Bc=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}};Bc.prototype.ValueTypeName="quaternion";Bc.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends ki{constructor(e,t,i){super(e,t,i)}};ra.prototype.ValueTypeName="string";ra.prototype.ValueBufferType=Array;ra.prototype.DefaultInterpolation=uc;ra.prototype.InterpolantFactoryMethodLinear=void 0;ra.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}};uf.prototype.ValueTypeName="vector";var df=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$g=new df,pf=class{constructor(e){this.manager=e!==void 0?e:$g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gc=class extends ai{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vc=class extends Gc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},e1=new je,ig=new N,sg=new N,mf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(ig),sg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){e1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(e1,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===nl||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(e1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},P0=new N,I0=new Yt,Bs=new N,Hc=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(P0,I0,Bs),Bs.x===1&&Bs.y===1&&Bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(P0,I0,Bs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(P0,I0,Bs),Bs.x===1&&Bs.y===1&&Bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(P0,I0,Bs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qr=new N,rg=new be,ag=new be,ni=class extends Hc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=W0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return W0*2*Math.atan(Math.tan(Cd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,t){return this.getViewBounds(e,rg,ag),t.subVectors(ag,rg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cd*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ja=class extends Hc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},c1=class extends mf{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fl=class extends Gc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.shadow=new c1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ko=-90,Jo=1,ul=class extends ai{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(Ko,Jo,e,t);s.layers=this.layers,this.add(s);let r=new ni(Ko,Jo,e,t);r.layers=this.layers,this.add(r);let a=new ni(Ko,Jo,e,t);a.layers=this.layers,this.add(a);let o=new ni(Ko,Jo,e,t);o.layers=this.layers,this.add(o);let l=new ni(Ko,Jo,e,t);l.layers=this.layers,this.add(l);let c=new ni(Ko,Jo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===$i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},gf=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var B1="\\[\\]\\.:\\/",L4=new RegExp("["+B1+"]","g"),G1="[^"+B1+"]",D4="[^"+B1.replace("\\.","")+"]",N4=/((?:WC+[\/:])*)/.source.replace("WC",G1),U4=/(WCOD+)?/.source.replace("WCOD",D4),F4=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",G1),z4=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",G1),O4=new RegExp("^"+N4+U4+F4+z4+"$"),B4=["material","materials","bones","map"],k0=["__proto__","constructor","prototype"],h1=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(L4,"")}static parseTrackName(e){let t=O4.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B4.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(k0.includes(i)||k0.includes(t.objectIndex)||k0.includes(s)||k0.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=h1;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y8=new Float32Array(1);var Y1=class Y1{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Y1.prototype.isMatrix2=!0;var f1=Y1;function V1(n,e,t,i){let s=G4(i);switch(t){case P1:return n*e;case Mf:return n*e/s.components*s.byteLength;case Sf:return n*e/s.components*s.byteLength;case oa:return n*e*2/s.components*s.byteLength;case wf:return n*e*2/s.components*s.byteLength;case I1:return n*e*3/s.components*s.byteLength;case ys:return n*e*4/s.components*s.byteLength;case Tf:return n*e*4/s.components*s.byteLength;case Yc:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zc:case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ef:case Rf:return Math.max(n,16)*Math.max(e,8)/4;case Af:case Cf:return Math.max(n,8)*Math.max(e,8)/2;case Pf:case If:case Lf:case Df:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kf:case Kc:case Nf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ff:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Of:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Hf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $f:case Kf:case Jf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qf:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Jc:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G4(n){switch(n){case Zn:case A1:return{byteLength:1,components:1};case ml:case E1:case Di:return{byteLength:2,components:1};case _f:case bf:return{byteLength:2,components:4};case vs:case yf:case Li:return{byteLength:4,components:1};case C1:case R1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function v3(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function H4(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var W4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q4=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,X4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$4=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,K4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J4=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Q4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,i_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,s_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,d_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,p_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",__=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,M_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,A_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,I_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,N_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,U_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,G_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,V_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,H_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,W_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,X_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Q_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ib=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ab=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ob=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ub=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_b=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ab=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Eb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Lb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Db=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ub=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$b=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,aM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_M=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,MM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mt={alphahash_fragment:W4,alphahash_pars_fragment:q4,alphamap_fragment:X4,alphamap_pars_fragment:Y4,alphatest_fragment:j4,alphatest_pars_fragment:Z4,aomap_fragment:$4,aomap_pars_fragment:K4,batching_pars_vertex:J4,batching_vertex:Q4,begin_vertex:e_,beginnormal_vertex:t_,bsdfs:n_,iridescence_fragment:i_,bumpmap_pars_fragment:s_,clipping_planes_fragment:r_,clipping_planes_pars_fragment:a_,clipping_planes_pars_vertex:o_,clipping_planes_vertex:l_,color_fragment:c_,color_pars_fragment:h_,color_pars_vertex:f_,color_vertex:u_,common:d_,defaultnormal_vertex:p_,displacementmap_pars_vertex:m_,displacementmap_vertex:g_,emissivemap_fragment:x_,emissivemap_pars_fragment:v_,colorspace_fragment:y_,colorspace_pars_fragment:__,envmap_fragment:b_,envmap_common_pars_fragment:M_,envmap_pars_fragment:S_,envmap_pars_vertex:w_,envmap_physical_pars_fragment:N_,envmap_vertex:T_,fog_vertex:A_,fog_pars_vertex:E_,fog_fragment:C_,fog_pars_fragment:R_,gradientmap_pars_fragment:P_,lightmap_pars_fragment:I_,lights_lambert_fragment:k_,lights_lambert_pars_fragment:L_,lights_pars_begin:D_,lights_toon_fragment:U_,lights_toon_pars_fragment:F_,lights_phong_fragment:z_,lights_phong_pars_fragment:O_,lights_physical_fragment:B_,lights_physical_pars_fragment:G_,lights_fragment_begin:V_,lights_fragment_maps:H_,lights_fragment_end:W_,lightprobes_pars_fragment:q_,logdepthbuf_fragment:X_,logdepthbuf_pars_fragment:Y_,logdepthbuf_pars_vertex:j_,logdepthbuf_vertex:Z_,map_fragment:$_,map_pars_fragment:K_,map_particle_fragment:J_,map_particle_pars_fragment:Q_,metalnessmap_fragment:eb,metalnessmap_pars_fragment:tb,morphinstance_vertex:nb,morphcolor_vertex:ib,morphnormal_vertex:sb,morphtarget_pars_vertex:rb,morphtarget_vertex:ab,normal_fragment_begin:ob,normal_fragment_maps:lb,normal_pars_fragment:cb,normal_pars_vertex:hb,normal_vertex:fb,normalmap_pars_fragment:ub,clearcoat_normal_fragment_begin:db,clearcoat_normal_fragment_maps:pb,clearcoat_pars_fragment:mb,iridescence_pars_fragment:gb,opaque_fragment:xb,packing:vb,premultiplied_alpha_fragment:yb,project_vertex:_b,dithering_fragment:bb,dithering_pars_fragment:Mb,roughnessmap_fragment:Sb,roughnessmap_pars_fragment:wb,shadowmap_pars_fragment:Tb,shadowmap_pars_vertex:Ab,shadowmap_vertex:Eb,shadowmask_pars_fragment:Cb,skinbase_vertex:Rb,skinning_pars_vertex:Pb,skinning_vertex:Ib,skinnormal_vertex:kb,specularmap_fragment:Lb,specularmap_pars_fragment:Db,tonemapping_fragment:Nb,tonemapping_pars_fragment:Ub,transmission_fragment:Fb,transmission_pars_fragment:zb,uv_pars_fragment:Ob,uv_pars_vertex:Bb,uv_vertex:Gb,worldpos_vertex:Vb,background_vert:Hb,background_frag:Wb,backgroundCube_vert:qb,backgroundCube_frag:Xb,cube_vert:Yb,cube_frag:jb,depth_vert:Zb,depth_frag:$b,distance_vert:Kb,distance_frag:Jb,equirect_vert:Qb,equirect_frag:eM,linedashed_vert:tM,linedashed_frag:nM,meshbasic_vert:iM,meshbasic_frag:sM,meshlambert_vert:rM,meshlambert_frag:aM,meshmatcap_vert:oM,meshmatcap_frag:lM,meshnormal_vert:cM,meshnormal_frag:hM,meshphong_vert:fM,meshphong_frag:uM,meshphysical_vert:dM,meshphysical_frag:pM,meshtoon_vert:mM,meshtoon_frag:gM,points_vert:xM,points_frag:vM,shadow_vert:yM,shadow_frag:_M,sprite_vert:bM,sprite_frag:MM},nh=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _i(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:eo});r.uniforms.tEquirect.value=t;let a=new wt(s,r),o=t.minFilter;return t.minFilter===Lr&&(t.minFilter=ii),new ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},au=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ul(1,10,null),this._boxMesh=new wt(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===kr||e.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ou(n,e,t){return new nh(n,{minFilter:Lr,generateMipmaps:e,type:Di,colorSpace:Ya,depthBuffer:t})}function vl(n,e,t){return new _t({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Mn,blending:eo,depthTest:!1,depthWrite:!1})}function Kg(n){return vl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jg(n){return vl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var SM=256,Qg=256,wM=512,$1=class{constructor(e){this._cubeMapGenerator=new au(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nu(6/r),16),SM),o=Math.min(2*a,Qg),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ou(a,!1,!1),i.texture.minFilter=ii);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=TM());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===kr||e.mapping===aa?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nu(s),Qg),wM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ou(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function TM(){return vl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ze={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Js={basic:{uniforms:$n([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:$n([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:$n([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:$n([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:$n([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:$n([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:$n([ze.points,ze.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:$n([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:$n([ze.common,ze.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:$n([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:$n([ze.sprite,ze.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:$n([ze.common,ze.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:$n([ze.lights,ze.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Js.physical={uniforms:$n([Js.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var su={r:0,b:0,g:0},AM=new je,y3=new Je;y3.set(-1,0,0,0,1,0,0,0,1);function EM(n,e,t,i,s,r){let a=new Ne(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let v=M.mapping;(v===kr||v===aa||v===qc||v===Xc)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=e.get(M)}return M}function m(w){let M=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==S){let T=M.image;if(!(T&&(M.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new $1(n)),v.renderTarget=p.fromTexture(M,S,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(w){let M=!1,v=x(w);v===null?_(a,o):v&&v.isColor&&(_(v,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new wt(new _i(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:io(Js.backgroundCube.uniforms),vertexShader:Js.backgroundCube.vertexShader,fragmentShader:Js.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(AM.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(y3),c.material.toneMapped=yt.getTransfer(v.colorSpace)!==kt,(h!==v||f!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new wt(new Fn(2,2),new _t({name:"BackgroundMaterial",uniforms:io(Js.background.uniforms),vertexShader:Js.background.vertexShader,fragmentShader:Js.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=yt.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,M){w.getRGB(su,O1(n)),t.buffers.color.setClear(su.r,su.g,su.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:g,addToRenderList:y,dispose:b}}function CM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(C,I,k,L,D){let O=!1,z=f(C,L,k,I);r!==z&&(r=z,c(r.object)),O=d(C,L,k,D),O&&p(C,L,k,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(C,I,k,L),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function f(C,I,k,L){let D=L.wireframe===!0,O=i[I.id];O===void 0&&(O={},i[I.id]=O);let z=C.isInstancedMesh===!0?C.id:0,Z=O[z];Z===void 0&&(Z={},O[z]=Z);let V=Z[k.id];V===void 0&&(V={},Z[k.id]=V);let $=V[D];return $===void 0&&($=u(l()),V[D]=$),$}function u(C){let I=[],k=[],L=[];for(let D=0;D<t;D++)I[D]=0,k[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:L,object:C,attributes:{},index:null}}function d(C,I,k,L){let D=r.attributes,O=I.attributes,z=0,Z=k.getAttributes();for(let V in Z)if(Z[V].location>=0){let q=D[V],te=O[V];if(te===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),q===void 0||q.attribute!==te||te&&q.data!==te.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function p(C,I,k,L){let D={},O=I.attributes,z=0,Z=k.getAttributes();for(let V in Z)if(Z[V].location>=0){let q=O[V];q===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let te={};te.attribute=q,q&&q.data&&(te.data=q.data),D[V]=te,z++}r.attributes=D,r.attributesNum=z,r.index=L}function x(){let C=r.newAttributes;for(let I=0,k=C.length;I<k;I++)C[I]=0}function m(C){g(C,0)}function g(C,I){let k=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;k[C]=1,L[C]===0&&(n.enableVertexAttribArray(C),L[C]=1),D[C]!==I&&(n.vertexAttribDivisor(C,I),D[C]=I)}function y(){let C=r.newAttributes,I=r.enabledAttributes;for(let k=0,L=I.length;k<L;k++)I[k]!==C[k]&&(n.disableVertexAttribArray(k),I[k]=0)}function _(C,I,k,L,D,O,z){z===!0?n.vertexAttribIPointer(C,I,k,D,O):n.vertexAttribPointer(C,I,k,L,D,O)}function b(C,I,k,L){x();let D=L.attributes,O=k.getAttributes(),z=I.defaultAttributeValues;for(let Z in O){let V=O[Z];if(V.location>=0){let $=D[Z];if($===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let q=$.normalized,te=$.itemSize,Y=e.get($);if(Y===void 0)continue;let U=Y.buffer,X=Y.type,j=Y.bytesPerElement,ae=X===n.INT||X===n.UNSIGNED_INT||$.gpuType===yf;if($.isInterleavedBufferAttribute){let J=$.data,se=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ee=$.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)g(V.location+ge,J.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<V.locationSize;ge++)m(V.location+ge);n.bindBuffer(n.ARRAY_BUFFER,U);for(let ge=0;ge<V.locationSize;ge++)_(V.location+ge,te/V.locationSize,X,q,se*j,(Ee+te/V.locationSize*ge)*j,ae)}else{if($.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)g(V.location+J,$.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let J=0;J<V.locationSize;J++)m(V.location+J);n.bindBuffer(n.ARRAY_BUFFER,U);for(let J=0;J<V.locationSize;J++)_(V.location+J,te/V.locationSize,X,q,te*j,te/V.locationSize*J*j,ae)}}else if(z!==void 0){let q=z[Z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(V.location,q);break;case 3:n.vertexAttrib3fv(V.location,q);break;case 4:n.vertexAttrib4fv(V.location,q);break;default:n.vertexAttrib1fv(V.location,q)}}}}y()}function w(){T();for(let C in i){let I=i[C];for(let k in I){let L=I[k];for(let D in L){let O=L[D];for(let z in O)h(O[z].object),delete O[z];delete L[D]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let k in I){let L=I[k];for(let D in L){let O=L[D];for(let z in O)h(O[z].object),delete O[z];delete L[D]}}delete i[C.id]}function v(C){for(let I in i){let k=i[I];for(let L in k){let D=k[L];if(D[C.id]===void 0)continue;let O=D[C.id];for(let z in O)h(O[z].object),delete O[z];delete D[C.id]}}}function S(C){for(let I in i){let k=i[I],L=C.isInstancedMesh===!0?C.id:0,D=k[L];if(D!==void 0){for(let O in D){let z=D[O];for(let Z in z)h(z[Z].object),delete z[Z];delete D[O]}delete k[L],Object.keys(k).length===0&&delete i[I]}}}function T(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function RM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function PM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ys&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Zn&&v!==Li&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,maxSamples:w,samples:M}}function IM(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Pi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,_=y*4,b=g.clippingState||null;l.value=b,b=h(p,u,_,d);for(let w=0;w!==_;++w)b[w]=t[w];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,b=d;_!==x;++_,b+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var e3=256,kM=3,LM=20,_3=256,b3=16,DM=3,NM=new N,UM=new Ne,lu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new au(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=NM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(UM));let m=new ul(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(e3,nu(e))}_fromTexture(e,t){e.mapping===kr||e.mapping===aa?this._setSize(e.image.length===0?e3:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ou(e,!1,!1),i=Math.log2(e)-kM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ou(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=FM(),this._integrationMaterial=zM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/b3);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-DM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_3*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=OM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function FM(){return vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_3}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zM(){return vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b3}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function OM(){return vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function BM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qc||d===Xc)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new nh(p.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===qc||d===Xc,x=d===kr||d===aa;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new lu(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new lu(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===qc?u.mapping=kr:d===Xc&&(u.mapping=aa),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function GM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vs("WebGLRenderer: "+i+" extension not supported."),s}}}function VM(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,_=m.count>=65535?_c:yc,b=new _(Math.ceil(y/3)*6,1),w=b.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,T=0;S<y;S+=3){let A=v[S+0],C=v[S+1],I=v[S+2];w[T++]=A,w[T++]=C,w[T++]=C,w[T++]=I,w[T++]=I,w[T++]=A}}else{g=m.version;for(let v=0,S=0;v<y;v+=3){let T=v+0,A=v+1,C=v+2;w[S++]=T,w[S++]=A,w[S++]=A,w[S++]=C,w[S++]=C,w[S++]=T}}b.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,b)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function HM(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function WM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qM(n,e,t){let i=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let T=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let b=o.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*w*4*f),v=new mc(M,b,w,f);v.type=Li,v.needsUpdate=!0;let S=_*4;for(let A=0;A<f;A++){let C=m[A],I=g[A],k=y[A],L=b*w*4*A;for(let D=0;D<C.count;D++){let O=D*S;d===!0&&(s.fromBufferAttribute(C,D),M[L+O+0]=s.x,M[L+O+1]=s.y,M[L+O+2]=s.z,M[L+O+3]=0),p===!0&&(s.fromBufferAttribute(I,D),M[L+O+4]=s.x,M[L+O+5]=s.y,M[L+O+6]=s.z,M[L+O+7]=0),x===!0&&(s.fromBufferAttribute(k,D),M[L+O+8]=s.x,M[L+O+9]=s.y,M[L+O+10]=s.z,M[L+O+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new be(b,w)},i.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function XM(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var YM={[x1]:"LINEAR_TONE_MAPPING",[v1]:"REINHARD_TONE_MAPPING",[y1]:"CINEON_TONE_MAPPING",[_1]:"ACES_FILMIC_TONE_MAPPING",[M1]:"AGX_TONE_MAPPING",[S1]:"NEUTRAL_TONE_MAPPING",[b1]:"CUSTOM_TONE_MAPPING"};function jM(n,e,t,i,s,r){let a=new ri(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let f=new tf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new wt(h,f),d=new Ja(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,_=[],b=!1,w=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let S=0;S<_.length;S++){let T=_[S];T.setSize&&T.setSize(M,v)}},this.setEffects=function(M){_=M,b=_.length>0&&_[0].isRenderPass===!0;let v=a.width,S=a.height;_.length>0&&o===null&&(o=new ri(v,S,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new ri(v,S,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&_.some(A=>A.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Rr(v,S),r===!0&&(c.format=$s,c.type=no)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let A=0;A<_.length;A++){let C=_[A];C.setSize&&C.setSize(v,S),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,v){if(m||M.toneMapping===Zs&&_.length===0)return!1;if(y=v,v!==null){let S=v.width,T=v.height;(a.width!==S||a.height!==T)&&this.setSize(S,T)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Zs,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let T=a,A=o;for(let C=0;C<_.length;C++){let I=_[C];I.enabled!==!1&&(I.render(M,A,T,S),I.needsSwap!==!1&&(T=A,A=A===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,f.defines={},yt.getTransfer(p)===kt&&(f.defines.SRGB_TRANSFER="");let C=YM[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(y),M.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var M3=new si,S3=new Rr(1,1),w3=new Tc(1),T3=new mc,A3=new Y0,E3=new wc,t3=[],n3=[],i3=new Float32Array(16),s3=new Float32Array(9),r3=new Float32Array(4);function yl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=t3[s];if(r===void 0&&(r=new Float32Array(s),t3[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hu(n,e){let t=n3[e];t===void 0&&(t=new Int32Array(e),n3[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ZM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function KM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function QM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;r3.set(i),n.uniformMatrix2fv(this.addr,!1,r3),wn(t,i)}}function e5(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;s3.set(i),n.uniformMatrix3fv(this.addr,!1,s3),wn(t,i)}}function t5(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;i3.set(i),n.uniformMatrix4fv(this.addr,!1,i3),wn(t,i)}}function n5(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function s5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function r5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function a5(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function l5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function c5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function fu(n){return n.version===0&&(n.compareFunction=D1,n.needsUpdate=!0),n}function h5(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fu(S3):r=M3,t.setTexture2D(e||r,s)}function f5(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||A3,s)}function u5(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fu(w3):r=E3,t.setTextureCube(e||r,s)}function d5(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||T3,s)}function p5(n){switch(n){case 5126:return ZM;case 35664:return $M;case 35665:return KM;case 35666:return JM;case 35674:return QM;case 35675:return e5;case 35676:return t5;case 5124:case 35670:return n5;case 35667:case 35671:return i5;case 35668:case 35672:return s5;case 35669:case 35673:return r5;case 5125:return a5;case 36294:return o5;case 36295:return l5;case 36296:return c5;case 35678:case 36198:case 36298:case 36306:case 35682:return h5;case 35679:case 36299:case 36307:return f5;case 35680:case 36300:case 36308:case 36293:return u5;case 36289:case 36303:case 36311:case 36292:return d5}}function m5(n,e){n.uniform1fv(this.addr,e)}function g5(n,e){let t=yl(e,this.size,2);n.uniform2fv(this.addr,t)}function x5(n,e){let t=yl(e,this.size,3);n.uniform3fv(this.addr,t)}function v5(n,e){let t=yl(e,this.size,4);n.uniform4fv(this.addr,t)}function y5(n,e){let t=yl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _5(n,e){let t=yl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b5(n,e){let t=yl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function M5(n,e){n.uniform1iv(this.addr,e)}function S5(n,e){n.uniform2iv(this.addr,e)}function w5(n,e){n.uniform3iv(this.addr,e)}function T5(n,e){n.uniform4iv(this.addr,e)}function A5(n,e){n.uniform1uiv(this.addr,e)}function E5(n,e){n.uniform2uiv(this.addr,e)}function C5(n,e){n.uniform3uiv(this.addr,e)}function R5(n,e){n.uniform4uiv(this.addr,e)}function P5(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=fu(S3):a=M3;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function I5(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||A3,r[a])}function k5(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=fu(w3):a=E3;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function L5(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||T3,r[a])}function D5(n){switch(n){case 5126:return m5;case 35664:return g5;case 35665:return x5;case 35666:return v5;case 35674:return y5;case 35675:return _5;case 35676:return b5;case 5124:case 35670:return M5;case 35667:case 35671:return S5;case 35668:case 35672:return w5;case 35669:case 35673:return T5;case 5125:return A5;case 36294:return E5;case 36295:return C5;case 36296:return R5;case 35678:case 36198:case 36298:case 36306:case 35682:return P5;case 35679:case 36299:case 36307:return I5;case 35680:case 36300:case 36308:case 36293:return k5;case 36289:case 36303:case 36311:case 36292:return L5}}var K1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p5(t.type)}},J1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D5(t.type)}},Q1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},j1=/(\w+)(\])?(\[|\.)?/g;function a3(n,e){n.seq.push(e),n.map[e.id]=e}function N5(n,e,t){let i=n.name,s=i.length;for(j1.lastIndex=0;;){let r=j1.exec(i),a=j1.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){a3(t,c===void 0?new K1(o,n,e):new J1(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Q1(o),a3(t,f)),t=f}}}var xl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);N5(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function o3(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var U5=37297,F5=0;function z5(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var l3=new Je;function O5(n){yt._getMatrix(l3,yt.workingColorSpace,n);let e=`mat3( ${l3.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case dc:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function c3(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+z5(n.getShaderSource(e),o)}else return r}function B5(n,e){let t=O5(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G5={[x1]:"Linear",[v1]:"Reinhard",[y1]:"Cineon",[_1]:"ACESFilmic",[M1]:"AgX",[S1]:"Neutral",[b1]:"Custom"};function V5(n,e){let t=G5[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new N;function H5(){yt.getLuminanceCoefficients(ru);let n=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(th).join(`
`)}function q5(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X5(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function th(n){return n!==""}function h3(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function f3(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y5=/^[ \t]*#include +<([\w\d./]+)>/gm;function ep(n){return n.replace(Y5,j5)}function j5(n,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ep(t)}var Z5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u3(n){return n.replace(Z5,$5)}function $5(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function d3(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var K5={[Qa]:"SHADOWMAP_TYPE_PCF",[dl]:"SHADOWMAP_TYPE_VSM"};function J5(n){return K5[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q5={[aa]:"ENVMAP_MODE_REFRACTION"};function eS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Q5[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tS={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[Cg]:"ENVMAP_BLENDING_MIX",[Rg]:"ENVMAP_BLENDING_ADD"};function nS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":tS[n.combine]||"ENVMAP_BLENDING_NONE"}function iS(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=J5(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eS(t),f=nS(t),u=W5(t),d=q5(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(th).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(th).join(`
`),m.length>0&&(m+=`
`)):(x=[d3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(th).join(`
`),m=[d3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zs?"#define TONE_MAPPING":"",t.toneMapping!==Zs?mt.tonemapping_pars_fragment:"",t.toneMapping!==Zs?V5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,B5("linearToOutputTexel",t.outputColorSpace),H5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(th).join(`
`)),a=ep(a),a=h3(a,t),a=f3(a,t),o=ep(o),o=h3(o,t),o=f3(o,t),a=u3(a),o=u3(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===N1?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===N1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,_=g+m+o,b=o3(s,s.VERTEX_SHADER,y),w=o3(s,s.FRAGMENT_SHADER,_);s.attachShader(p,b),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(w)||"",L=C.trim(),D=I.trim(),O=k.trim(),z=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,w);else{let V=c3(s,b,"vertex"),$=c3(s,w,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+V+`
`+$)}else L!==""?tt("WebGLProgram: Program Info Log:",L):(D===""||O==="")&&(Z=!1);Z&&(A.diagnostics={runnable:z,programLog:L,vertexShader:{log:D,prefix:x},fragmentShader:{log:O,prefix:m}})}s.deleteShader(b),s.deleteShader(w),v=new xl(s,p),S=X5(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,U5)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F5++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var sS=0,tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new np(e),t.set(e,i)),i}},np=class{constructor(e){this.id=sS++,this.code=e,this.usedTimes=0}};function rS(n){return n===oa||n===Kc||n===Jc}function aS(n,e,t,i,s,r){let a=new gc,o=new tp,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,T,A,C,I){let k=A.fog,L=C.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||D,O),Z=u[v.type],V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&tt("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=$!==void 0?$.length:0,te=0;L.morphAttributes.position!==void 0&&(te=1),L.morphAttributes.normal!==void 0&&(te=2),L.morphAttributes.color!==void 0&&(te=3);let Y,U,X,j;if(Z){let Fe=Js[Z];Y=Fe.vertexShader,U=Fe.fragmentShader}else{Y=v.vertexShader,U=v.fragmentShader;let Fe=o.getVertexShaderStage(v),pt=o.getFragmentShaderStage(v);o.update(v,Fe,pt),X=Fe.id,j=pt.id}let ae=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),se=C.isInstancedMesh===!0,Ee=C.isBatchedMesh===!0,ge=!!v.map,Ae=!!v.matcap,Re=!!z,ie=Re&&z.isPMREMTexture===!0,ne=!!v.aoMap,pe=!!v.lightMap,we=!!v.bumpMap&&v.wireframe===!1,xe=!!v.normalMap,Ue=!!v.displacementMap,Oe=!!v.emissiveMap,lt=!!v.metalnessMap,ht=!!v.roughnessMap,ut=v.anisotropy>0,B=v.clearcoat>0,nn=v.diffuseRoughness>0,dt=v.dispersion>0,Lt=v.retroreflectivity>0,Pe=v.iridescence>0,H=v.sheen>0,K=v.transmission>0,ue=ut&&!!v.anisotropyMap,P=B&&!!v.clearcoatMap,E=B&&!!v.clearcoatNormalMap,W=B&&!!v.clearcoatRoughnessMap,de=nn&&!!v.diffuseRoughnessMap,oe=Pe&&!!v.iridescenceMap,Me=Pe&&!!v.iridescenceThicknessMap,Ce=H&&!!v.sheenColorMap,ce=H&&!!v.sheenRoughnessMap,he=!!v.specularMap,Te=!!v.specularColorMap,Ge=!!v.specularIntensityMap,F=K&&!!v.transmissionMap,le=K&&!!v.thicknessMap,ve=!!v.gradientMap,Se=!!v.alphaMap,Ie=v.alphaTest>0,De=!!v.alphaHash,et=!!v.extensions,_e=Zs;v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(_e=n.toneMapping);let ft=ie?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ye={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:U,defines:v.defines,customVertexShaderID:X,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Ee,batchingColor:Ee&&C._colorsTexture!==null,instancing:se,instancingColor:se&&C.instanceColor!==null,instancingMorph:se&&C.morphTexture!==null,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ge,matcap:Ae,envMap:Re,envMapMode:Re&&z.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ne,lightMap:pe,bumpMap:we,normalMap:xe,displacementMap:Ue,emissiveMap:Oe,normalMapObjectSpace:xe&&v.normalMapType===kg,normalMapTangentSpace:xe&&v.normalMapType===Qc,packedNormalMap:xe&&v.normalMapType===Qc&&rS(v.normalMap.format),metalnessMap:lt,roughnessMap:ht,anisotropy:ut,anisotropyMap:ue,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:nn,diffuseRoughnessMap:de,dispersion:dt,retroreflection:Lt,iridescence:Pe,iridescenceMap:oe,iridescenceThicknessMap:Me,sheen:H,sheenColorMap:Ce,sheenRoughnessMap:ce,specularMap:he,specularColorMap:Te,specularIntensityMap:Ge,transmission:K,transmissionMap:F,thicknessMap:le,gradientMap:ve,opaque:v.transparent===!1&&v.blending===pl&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ie,alphaHash:De,combine:v.combine,mapUv:ge&&d(v.map.channel),aoMapUv:ne&&d(v.aoMap.channel),lightMapUv:pe&&d(v.lightMap.channel),bumpMapUv:we&&d(v.bumpMap.channel),normalMapUv:xe&&d(v.normalMap.channel),displacementMapUv:Ue&&d(v.displacementMap.channel),emissiveMapUv:Oe&&d(v.emissiveMap.channel),metalnessMapUv:lt&&d(v.metalnessMap.channel),roughnessMapUv:ht&&d(v.roughnessMap.channel),anisotropyMapUv:ue&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(v.sheenRoughnessMap.channel),specularMapUv:he&&d(v.specularMap.channel),specularColorMapUv:Te&&d(v.specularColorMap.channel),specularIntensityMapUv:Ge&&d(v.specularIntensityMap.channel),transmissionMapUv:F&&d(v.transmissionMap.channel),thicknessMapUv:le&&d(v.thicknessMap.channel),alphaMapUv:Se&&d(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xe||ut),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(ge||Se),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:ge&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===kt,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===kt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===In,flipSided:v.side===Mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:et&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&v.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)S.push(T),S.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=u[v.type],T;if(S){let A=Js[S];T=iu.clone(A.uniforms)}else T=v.uniforms;return T}function _(v,S){let T=h.get(S);return T!==void 0?++T.usedTimes:(T=new iS(n,S,v,s),c.push(T),h.set(S,T)),T}function b(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:M}}function oS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function lS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function p3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function m3(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},n[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=g),e++,y}function l(u,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let _=o(u,d,p,x,m,g);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(u,d,p,x,m,g){let y=o(u,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||lS),i.length>1&&i.sort(d||p3),s.length>1&&s.sort(d||p3)}function f(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function cS(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new m3,n.set(i,[a])):s>=r.length?(a=new m3,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function hS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ne};break;case"SpotLight":t={position:new N,direction:new N,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function fS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var uS=0;function dS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pS(n){let e=new hS,t=fS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new je,a=new je;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,y=0,_=0,b=0,w=0,M=0,v=0,S=0,T=0;c.sort(dS);for(let C=0,I=c.length;C<I;C++){let k=c[C],L=k.color,D=k.intensity,O=k.distance,z=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===oa?z=k.shadow.map.texture:z=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=L.r*D,f+=L.g*D,u+=L.b*D;else if(k.isSunLight){let Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let V=k.shadow,$=t.get(k);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=z;let q=V.getViewportCount();for(let te=0;te<q;te++)i.sunShadowMatrix[x+te]=V.getMatrix(te),i.sunShadowCascade[x+te]=V._cascadeData[te];x+=q,p++}i.sun[d]=Z,d++}else if(k.isDirectionalLight){let Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let V=k.shadow,$=t.get(k);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=k.shadow.matrix,w++}i.directional[m]=Z,m++}else if(k.isSpotLight){let Z=e.get(k);Z.position.setFromMatrixPosition(k.matrixWorld),Z.color.copy(L).multiplyScalar(D),Z.distance=O,Z.coneCos=Math.cos(k.angle),Z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Z.decay=k.decay,i.spot[y]=Z;let V=k.shadow;if(k.map&&(i.spotLightMap[S]=k.map,S++,V.updateMatrices(k),k.castShadow&&T++),i.spotLightMatrix[y]=V.matrix,k.castShadow){let $=t.get(k);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=z,v++}y++}else if(k.isRectAreaLight){let Z=e.get(k);Z.color.copy(L).multiplyScalar(D),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),i.rectArea[_]=Z,_++}else if(k.isPointLight){let Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),Z.distance=k.distance,Z.decay=k.decay,k.castShadow){let V=k.shadow,$=t.get(k);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=k.shadow.matrix,M++}i.point[g]=Z,g++}else if(k.isHemisphereLight){let Z=e.get(k);Z.skyColor.copy(k.color).multiplyScalar(D),Z.groundColor.copy(k.groundColor).multiplyScalar(D),i.hemi[b]=Z,b++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==_||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=_,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=_,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=S,i.version=uS++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let b=c[y];if(b.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(b.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function g3(n){let e=new pS(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mS(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new g3(n),e.set(s,[o])):r>=a.length?(o=new g3(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var gS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],yS=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],x3=new je,eh=new N,Z1=new N;function _S(n,e,t){let i=new ea,s=new be,r=new be,a=new Rt,o=new nf,l=new sf,c={},h=t.maxTextureSize,f={[js]:Mn,[Mn]:js,[In]:In},u=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:gS,fragmentShader:xS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let g=this.type;this.render=function(M,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===cg&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let T=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(eo),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let k=g!==this.type;k&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=M.length;L<D;L++){let O=M[L],z=O.shadow;if(z===void 0){tt("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===dl){if(O.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ri(s.x,s.y,{format:oa,type:Di,minFilter:ii,magFilter:ii,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new Rr(s.x,s.y,Li),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=Hs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=an,z.map.depthTexture.magFilter=an}else O.isPointLight?(z.map=new nh(s.x),z.map.depthTexture=new Tc(s.x,vs)):(z.map=new ri(s.x,s.y),z.map.depthTexture=new Rr(s.x,s.y,vs)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=Hs,this.type===Qa?(z.map.depthTexture.compareFunction=V?L1:k1,z.map.depthTexture.minFilter=ii,z.map.depthTexture.magFilter=ii):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=an,z.map.depthTexture.magFilter=an);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,S);let q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let te=0;te<$;te++){let Y=z.getCamera(te);if(O.isPointLight){let U=z.camera,X=z.matrix,j=O.distance||U.far;j!==U.far&&(U.far=j,U.updateProjectionMatrix()),eh.setFromMatrixPosition(O.matrixWorld),U.position.copy(eh),Z1.copy(U.position),Z1.add(vS[te]),U.up.copy(yS[te]),U.lookAt(Z1),U.updateMatrixWorld(),X.makeTranslation(-eh.x,-eh.y,-eh.z),x3.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),z._frustum.setFromProjectionMatrix(x3,U.coordinateSystem,U.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,te),n.clear();else{te===0&&(n.setRenderTarget(z.map),n.clear());let U=z.getViewport(te);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),I.viewport(a)}i=z.getFrustum(te),b(v,S,Y,O,q,this.type)}z.isPointLightShadow!==!0&&this.type===dl&&y(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(T,A,C)};function y(M,v){let S=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new ri(s.x,s.y,{format:oa,type:Di}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,S,u,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,S,d,x,null)}function _(M,v,S,T){let A=null,C=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)A=C;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=A.uuid,k=v.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let D=L[k];D===void 0&&(D=A.clone(),L[k]=D,v.addEventListener("dispose",w)),A=D}if(A.visible=v.visible,A.wireframe=v.wireframe,T===dl?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:f[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=n.properties.get(A);I.light=S}return A}function b(M,v,S,T,A,C){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===dl)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=e.update(M),D=M.material;if(Array.isArray(D)){let O=L.groups;for(let z=0,Z=O.length;z<Z;z++){let V=O[z],$=D[V.materialIndex];if($&&$.visible){let q=_(M,$,T,C);M.onBeforeShadow(n,M,v,S,L,q,V),n.renderBufferDirect(S,null,L,q,M,V),M.onAfterShadow(n,M,v,S,L,q,V)}}}else if(D.visible){let O=_(M,D,T,C);M.onBeforeShadow(n,M,v,S,L,O,null),n.renderBufferDirect(S,null,L,O,M,null),M.onAfterShadow(n,M,v,S,L,O,null)}}let k=M.children;for(let L=0,D=k.length;L<D;L++)b(k[L],v,S,T,A,C)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let T=c[S],A=M.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function bS(n,e){function t(){let F=!1,le=new Rt,ve=null,Se=new Rt(0,0,0,0);return{setMask:function(Ie){ve!==Ie&&!F&&(n.colorMask(Ie,Ie,Ie,Ie),ve=Ie)},setLocked:function(Ie){F=Ie},setClear:function(Ie,De,et,_e,ft){ft===!0&&(Ie*=_e,De*=_e,et*=_e),le.set(Ie,De,et,_e),Se.equals(le)===!1&&(n.clearColor(Ie,De,et,_e),Se.copy(le))},reset:function(){F=!1,ve=null,Se.set(-1,0,0,0)}}}function i(){let F=!1,le=!1,ve=null,Se=null,Ie=null;return{setReversed:function(De){if(le!==De){let et=e.get("EXT_clip_control");De?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),le=De;let _e=Ie;Ie=null,this.setClear(_e)}},getReversed:function(){return le},setTest:function(De){De?J(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(De){ve!==De&&!F&&(n.depthMask(De),ve=De)},setFunc:function(De){if(le&&(De=Hg[De]),Se!==De){switch(De){case N0:n.depthFunc(n.NEVER);break;case U0:n.depthFunc(n.ALWAYS);break;case F0:n.depthFunc(n.LESS);break;case el:n.depthFunc(n.LEQUAL);break;case z0:n.depthFunc(n.EQUAL);break;case O0:n.depthFunc(n.GEQUAL);break;case B0:n.depthFunc(n.GREATER);break;case G0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=De}},setLocked:function(De){F=De},setClear:function(De){Ie!==De&&(Ie=De,le&&(De=1-De),n.clearDepth(De))},reset:function(){F=!1,ve=null,Se=null,Ie=null,le=!1}}}function s(){let F=!1,le=null,ve=null,Se=null,Ie=null,De=null,et=null,_e=null,ft=null;return{setTest:function(Ye){F||(Ye?J(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(Ye){le!==Ye&&!F&&(n.stencilMask(Ye),le=Ye)},setFunc:function(Ye,Fe,pt){(ve!==Ye||Se!==Fe||Ie!==pt)&&(n.stencilFunc(Ye,Fe,pt),ve=Ye,Se=Fe,Ie=pt)},setOp:function(Ye,Fe,pt){(De!==Ye||et!==Fe||_e!==pt)&&(n.stencilOp(Ye,Fe,pt),De=Ye,et=Fe,_e=pt)},setLocked:function(Ye){F=Ye},setClear:function(Ye){ft!==Ye&&(n.clearStencil(Ye),ft=Ye)},reset:function(){F=!1,le=null,ve=null,Se=null,Ie=null,De=null,et=null,_e=null,ft=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,b=null,w=null,M=null,v=null,S=new Ne(0,0,0),T=0,A=!1,C=null,I=null,k=null,L=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=Z>=2);let $=null,q={},te=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),U=new Rt().fromArray(te),X=new Rt().fromArray(Y);function j(F,le,ve,Se){let Ie=new Uint8Array(4),De=n.createTexture();n.bindTexture(F,De),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<ve;et++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(le+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return De}let ae={};ae[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(el),xe(!1),Ue(u1),J(n.CULL_FACE),pe(eo);function J(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function se(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ee(F,le){return F===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===le&&u[n.READ_FRAMEBUFFER]===le?!1:(n.bindFramebuffer(n.FRAMEBUFFER,le),u[n.DRAW_FRAMEBUFFER]=le,u[n.READ_FRAMEBUFFER]=le,!0):u[F]===le?!1:(n.bindFramebuffer(F,le),u[F]=le,!0)}function ge(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),u[F]||null}function Ae(F,le){let ve=p,Se=!1;if(F){ve=d.get(le),ve===void 0&&(ve=[],d.set(le,ve));let Ie=F.textures;if(ve.length!==Ie.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let De=0,et=Ie.length;De<et;De++)ve[De]=n.COLOR_ATTACHMENT0+De;ve.length=Ie.length,Se=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ve)}function Re(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let ie={[to]:n.FUNC_ADD,[fg]:n.FUNC_SUBTRACT,[ug]:n.FUNC_REVERSE_SUBTRACT};ie[dg]=n.MIN,ie[pg]=n.MAX;let ne={[mg]:n.ZERO,[gg]:n.ONE,[xg]:n.SRC_COLOR,[m1]:n.SRC_ALPHA,[Sg]:n.SRC_ALPHA_SATURATE,[bg]:n.DST_COLOR,[yg]:n.DST_ALPHA,[vg]:n.ONE_MINUS_SRC_COLOR,[g1]:n.ONE_MINUS_SRC_ALPHA,[Mg]:n.ONE_MINUS_DST_COLOR,[_g]:n.ONE_MINUS_DST_ALPHA,[wg]:n.CONSTANT_COLOR,[Tg]:n.ONE_MINUS_CONSTANT_COLOR,[Ag]:n.CONSTANT_ALPHA,[Eg]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(F,le,ve,Se,Ie,De,et,_e,ft,Ye){if(F===eo){m===!0&&(se(n.BLEND),m=!1);return}if(m===!1&&(J(n.BLEND),m=!0),F!==hg){if(F!==g||Ye!==A){if((y!==to||w!==to)&&(n.blendEquation(n.FUNC_ADD),y=to,w=to),Ye)switch(F){case pl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ir:n.blendFunc(n.ONE,n.ONE);break;case d1:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case p1:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",F);break}else switch(F){case pl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case d1:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case p1:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",F);break}_=null,b=null,M=null,v=null,S.set(0,0,0),T=0,g=F,A=Ye}return}Ie=Ie||le,De=De||ve,et=et||Se,(le!==y||Ie!==w)&&(n.blendEquationSeparate(ie[le],ie[Ie]),y=le,w=Ie),(ve!==_||Se!==b||De!==M||et!==v)&&(n.blendFuncSeparate(ne[ve],ne[Se],ne[De],ne[et]),_=ve,b=Se,M=De,v=et),(_e.equals(S)===!1||ft!==T)&&(n.blendColor(_e.r,_e.g,_e.b,ft),S.copy(_e),T=ft),g=F,A=!1}function we(F,le){F.side===In?se(n.CULL_FACE):J(n.CULL_FACE);let ve=F.side===Mn;le&&(ve=!ve),xe(ve),F.blending===pl&&F.transparent===!1?pe(eo):pe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Se=F.stencilWrite;o.setTest(Se),Se&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(F){C!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),C=F)}function Ue(F){F!==og?(J(n.CULL_FACE),F!==I&&(F===u1?n.cullFace(n.BACK):F===lg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),I=F}function Oe(F){F!==k&&(z&&n.lineWidth(F),k=F)}function lt(F,le,ve){F?(J(n.POLYGON_OFFSET_FILL),(L!==le||D!==ve)&&(L=le,D=ve,a.getReversed()&&(le=-le,ve=-ve),n.polygonOffset(le,ve))):se(n.POLYGON_OFFSET_FILL)}function ht(F){F?J(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function ut(F){F===void 0&&(F=n.TEXTURE0+O-1),$!==F&&(n.activeTexture(F),$=F)}function B(F,le,ve){ve===void 0&&($===null?ve=n.TEXTURE0+O-1:ve=$);let Se=q[ve];Se===void 0&&(Se={type:void 0,texture:void 0},q[ve]=Se),(Se.type!==F||Se.texture!==le)&&($!==ve&&(n.activeTexture(ve),$=ve),n.bindTexture(F,le||ae[F]),Se.type=F,Se.texture=le)}function nn(){let F=q[$];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function dt(){try{n.compressedTexImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Pe(){try{n.texSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function H(){try{n.texSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function E(){try{n.texStorage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function W(){try{n.texImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function de(){try{n.texImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function oe(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function Me(F,le){f[F]!==le&&(n.pixelStorei(F,le),f[F]=le)}function Ce(F){U.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),U.copy(F))}function ce(F){X.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),X.copy(F))}function he(F,le){let ve=c.get(le);ve===void 0&&(ve=new WeakMap,c.set(le,ve));let Se=ve.get(F);Se===void 0&&(Se=n.getUniformBlockIndex(le,F.name),n.uniformBlockBinding(le,Se,Se),ve.set(F,Se))}function Te(F,le,ve){let Ie=c.get(le).get(F);l[Ie]!==ve&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ie,ve),l[Ie]=ve)}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,q={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,b=null,w=null,M=null,v=null,S=new Ne(0,0,0),T=0,A=!1,C=null,I=null,k=null,L=null,D=null,U.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:se,bindFramebuffer:Ee,getBoundFramebuffer:ge,drawBuffers:Ae,useProgram:Re,setBlending:pe,setMaterial:we,setFlipSided:xe,setCullFace:Ue,setLineWidth:Oe,setPolygonOffset:lt,setScissorTest:ht,activeTexture:ut,bindTexture:B,unbindTexture:nn,compressedTexImage2D:dt,compressedTexImage3D:Lt,texImage2D:W,texImage3D:de,pixelStorei:Me,getParameter:oe,updateUBOMapping:he,uniformBlockBinding:Te,texStorage2D:P,texStorage3D:E,texSubImage2D:Pe,texSubImage3D:H,compressedTexSubImage2D:K,compressedTexSubImage3D:ue,scissor:Ce,viewport:ce,reset:Ge}}function MS(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):pc("canvas")}function y(P,E,W){let de=1,oe=ue(P);if((oe.width>W||oe.height>W)&&(de=W/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Me=Math.floor(de*oe.width),Ce=Math.floor(de*oe.height);u===void 0&&(u=g(Me,Ce));let ce=E?g(Me,Ce):u;return ce.width=Me,ce.height=Ce,ce.getContext("2d").drawImage(P,0,0,Me,Ce),tt("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Me+"x"+Ce+")."),ce}else return"data"in P&&tt("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function _(P){return P.type===Li&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,E,W,de,oe,Me=!1){if(P!==null){if(n[P]!==void 0)return n[P];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ce;de&&(Ce=e.get("EXT_texture_norm16"),Ce||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=E;if(E===n.RED&&(W===n.FLOAT&&(ce=n.R32F),W===n.HALF_FLOAT&&(ce=n.R16F),W===n.UNSIGNED_BYTE&&(ce=n.R8),W===n.UNSIGNED_SHORT&&Ce&&(ce=Ce.R16_EXT),W===n.SHORT&&Ce&&(ce=Ce.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ce=n.R8UI),W===n.UNSIGNED_SHORT&&(ce=n.R16UI),W===n.UNSIGNED_INT&&(ce=n.R32UI),W===n.BYTE&&(ce=n.R8I),W===n.SHORT&&(ce=n.R16I),W===n.INT&&(ce=n.R32I)),E===n.RG&&(W===n.FLOAT&&(ce=n.RG32F),W===n.HALF_FLOAT&&(ce=n.RG16F),W===n.UNSIGNED_BYTE&&(ce=n.RG8),W===n.UNSIGNED_SHORT&&Ce&&(ce=Ce.RG16_EXT),W===n.SHORT&&Ce&&(ce=Ce.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ce=n.RG8UI),W===n.UNSIGNED_SHORT&&(ce=n.RG16UI),W===n.UNSIGNED_INT&&(ce=n.RG32UI),W===n.BYTE&&(ce=n.RG8I),W===n.SHORT&&(ce=n.RG16I),W===n.INT&&(ce=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),W===n.UNSIGNED_INT&&(ce=n.RGB32UI),W===n.BYTE&&(ce=n.RGB8I),W===n.SHORT&&(ce=n.RGB16I),W===n.INT&&(ce=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),W===n.UNSIGNED_INT&&(ce=n.RGBA32UI),W===n.BYTE&&(ce=n.RGBA8I),W===n.SHORT&&(ce=n.RGBA16I),W===n.INT&&(ce=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&Ce&&(ce=Ce.RGB16_EXT),W===n.SHORT&&Ce&&(ce=Ce.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),E===n.RGBA){let he=Me?dc:yt.getTransfer(oe);W===n.FLOAT&&(ce=n.RGBA32F),W===n.HALF_FLOAT&&(ce=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ce=he===kt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&Ce&&(ce=Ce.RGBA16_EXT),W===n.SHORT&&Ce&&(ce=Ce.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(P,E){let W;return P?E===null||E===vs||E===no?W=n.DEPTH24_STENCIL8:E===Li?W=n.DEPTH32F_STENCIL8:E===ml&&(W=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===vs||E===no?W=n.DEPTH_COMPONENT24:E===Li?W=n.DEPTH_COMPONENT32F:E===ml&&(W=n.DEPTH_COMPONENT16),W}function S(P,E){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==ii?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),x.register(P,E,E)}function A(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function C(P){k(P.target)}function I(P){L(P.target)}function k(P){P.removeEventListener("dispose",C),A(P),O(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function L(P){P.removeEventListener("dispose",I),A(P),Z(P)}function D(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):k(E))}p.clear(),f.clear()}function O(P){let E=i.get(P);if(E.__webglInit===void 0)return;let W=P.source,de=d.get(W);if(de){let oe=de[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&z(P),Object.keys(de).length===0&&d.delete(W)}i.remove(P)}function z(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let W=P.source,de=d.get(W);delete de[E.__cacheKey],a.memory.textures--}function Z(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&k(W),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let Me=0;Me<E.__webglFramebuffer[oe].length;Me++)n.deleteFramebuffer(E.__webglFramebuffer[oe][Me]);else n.deleteFramebuffer(E.__webglFramebuffer[oe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[oe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)E.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[oe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let de=P.textures;for(let oe=0,Me=de.length;oe<Me;oe++){let Ce=i.get(de[oe]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),a.memory.textures--),i.remove(de[oe])}i.remove(P)}let V=0;function $(){V=0}function q(){return V}function te(P){V=P}function Y(){let P=V;return P>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function U(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function X(P,E){let W=i.get(P);if(P.isVideoTexture&&H(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let de=P.image;if(de===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(W,P,E);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function j(P,E){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){pe(W,P,E);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function ae(P,E){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){pe(W,P,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function J(P,E){let W=i.get(P);if(P.version>0&&W.__version!==P.version){we(W,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let se={[tl]:n.REPEAT,[Gs]:n.CLAMP_TO_EDGE,[V0]:n.MIRRORED_REPEAT},Ee={[an]:n.NEAREST,[vf]:n.NEAREST_MIPMAP_NEAREST,[T1]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[Pg]:n.LINEAR_MIPMAP_NEAREST,[Lr]:n.LINEAR_MIPMAP_LINEAR},ge={[Dg]:n.NEVER,[D1]:n.ALWAYS,[Ng]:n.LESS,[k1]:n.LEQUAL,[Ug]:n.EQUAL,[L1]:n.GEQUAL,[Fg]:n.GREATER,[zg]:n.NOTEQUAL};function Ae(P,E){let W=E.magFilter,de=E.minFilter;if(E.type===Li&&E.format!==Hs&&E.format!==$s&&e.has("OES_texture_float_linear")===!1&&((W!==an||de!==an&&de!==vf)&&Vs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=an,de=de!==an&&de!==ii&&E.mipmaps.length>0?vf:an),n.texParameteri(P,n.TEXTURE_WRAP_S,se[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,se[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,se[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ee[W]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ee[de]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ge[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===an||E.minFilter!==T1&&E.minFilter!==Lr||E.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Re(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),T(E));let de=E.source,oe=d.get(de);oe===void 0&&(oe={},d.set(de,oe));let Me=U(E);if(Me!==P.__cacheKey){oe[Me]===void 0&&(oe[Me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),oe[Me].usedTimes++;let Ce=oe[P.__cacheKey];Ce!==void 0&&(oe[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&z(E)),P.__cacheKey=Me,P.__webglTexture=oe[Me].texture}return W}function ie(P,E,W){return Math.floor(Math.floor(P/W)/E)}function ne(P,E,W,de){let Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,de,E.data);else{Me.sort((Ge,F)=>Ge.start-F.start);let Ce=0;for(let Ge=1;Ge<Me.length;Ge++){let F=Me[Ce],le=Me[Ge],ve=F.start+F.count,Se=ie(le.start,E.width,4),Ie=ie(F.start,E.width,4);le.start<=ve+1&&Se===Ie&&ie(le.start+le.count-1,E.width,4)===Se?F.count=Math.max(F.count,le.start+le.count-F.start):(++Ce,Me[Ce]=le)}Me.length=Ce+1;let ce=t.getParameter(n.UNPACK_ROW_LENGTH),he=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Ge=0,F=Me.length;Ge<F;Ge++){let le=Me[Ge],ve=Math.floor(le.start/4),Se=Math.ceil(le.count/4),Ie=ve%E.width,De=Math.floor(ve/E.width),et=Se,_e=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,Ie,De,et,_e,W,de,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ce),t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function pe(P,E,W){let de=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=n.TEXTURE_3D);let oe=Re(P,E),Me=E.source;t.bindTexture(de,P.__webglTexture,n.TEXTURE0+W);let Ce=i.get(Me);if(Me.version!==Ce.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let _e=yt.getPrimaries(yt.workingColorSpace),ft=E.colorSpace===Dr?null:yt.getPrimaries(E.colorSpace),Ye=E.colorSpace===Dr||_e===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let he=y(E.image,!1,s.maxTextureSize);he=K(E,he);let Te=r.convert(E.format,E.colorSpace),Ge=r.convert(E.type),F=M(E.internalFormat,Te,Ge,E.normalized,E.colorSpace,E.isVideoTexture);Ae(de,E);let le,ve=E.mipmaps,Se=E.isVideoTexture!==!0,Ie=Ce.__version===void 0||oe===!0,De=Me.dataReady,et=S(E,he);if(E.isDepthTexture)F=v(E.format===$s,E.type),Ie&&(Se?t.texStorage2D(n.TEXTURE_2D,1,F,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,F,he.width,he.height,0,Te,Ge,null));else if(E.isDataTexture)if(ve.length>0){Se&&Ie&&t.texStorage2D(n.TEXTURE_2D,et,F,ve[0].width,ve[0].height);for(let _e=0,ft=ve.length;_e<ft;_e++)le=ve[_e],Se?De&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,le.width,le.height,Te,Ge,le.data):t.texImage2D(n.TEXTURE_2D,_e,F,le.width,le.height,0,Te,Ge,le.data);E.generateMipmaps=!1}else Se?(Ie&&t.texStorage2D(n.TEXTURE_2D,et,F,he.width,he.height),De&&ne(E,he,Te,Ge)):t.texImage2D(n.TEXTURE_2D,0,F,he.width,he.height,0,Te,Ge,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,F,ve[0].width,ve[0].height,he.depth);for(let _e=0,ft=ve.length;_e<ft;_e++)if(le=ve[_e],E.format!==ys)if(Te!==null)if(Se){if(De)if(E.layerUpdates.size>0){let Ye=V1(le.width,le.height,E.format,E.type);for(let Fe of E.layerUpdates){let pt=le.data.subarray(Fe*Ye/le.data.BYTES_PER_ELEMENT,(Fe+1)*Ye/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,Fe,le.width,le.height,1,Te,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,le.width,le.height,he.depth,Te,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,F,le.width,le.height,he.depth,0,le.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,le.width,le.height,he.depth,Te,Ge,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,F,le.width,le.height,he.depth,0,Te,Ge,le.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&Ie&&t.texStorage2D(n.TEXTURE_2D,et,F,ve[0].width,ve[0].height);for(let _e=0,ft=ve.length;_e<ft;_e++)le=ve[_e],E.format!==ys?Te!==null?Se?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,le.width,le.height,Te,le.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,F,le.width,le.height,0,le.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?De&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,le.width,le.height,Te,Ge,le.data):t.texImage2D(n.TEXTURE_2D,_e,F,le.width,le.height,0,Te,Ge,le.data)}else if(E.isDataArrayTexture)if(Se){if(Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,F,he.width,he.height,he.depth),De)if(E.layerUpdates.size>0){let _e=V1(he.width,he.height,E.format,E.type);for(let ft of E.layerUpdates){let Ye=he.data.subarray(ft*_e/he.data.BYTES_PER_ELEMENT,(ft+1)*_e/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,he.width,he.height,1,Te,Ge,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Te,Ge,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,he.width,he.height,he.depth,0,Te,Ge,he.data);else if(E.isData3DTexture)Se?(Ie&&t.texStorage3D(n.TEXTURE_3D,et,F,he.width,he.height,he.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Te,Ge,he.data)):t.texImage3D(n.TEXTURE_3D,0,F,he.width,he.height,he.depth,0,Te,Ge,he.data);else if(E.isFramebufferTexture){if(Ie)if(Se)t.texStorage2D(n.TEXTURE_2D,et,F,he.width,he.height);else{let _e=he.width,ft=he.height;for(let Ye=0;Ye<et;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,F,_e,ft,0,Te,Ge,null),_e>>=1,ft>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let _e=n.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==_e){_e.appendChild(he),f.add(E),_e.onpaint=pt=>{let mn=pt.changedElements;for(let cs of f)mn.includes(cs.image)&&(cs.needsUpdate=!0)},_e.requestPaint();return}let ft;try{ft=_e.getElementImageDefaultSize(he)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;_e.requestPaint();return}let Ye=Math.ceil(ft.width),Fe=Math.ceil(ft.height);if(Ye===0||Fe===0)return;(Ie||P.__width!==Ye||P.__height!==Fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ye,Fe,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ye,P.__height=Fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,he,{width:Ye,height:Fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Se&&Ie){let _e=ue(ve[0]);t.texStorage2D(n.TEXTURE_2D,et,F,_e.width,_e.height)}for(let _e=0,ft=ve.length;_e<ft;_e++)le=ve[_e],Se?De&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Te,Ge,le):t.texImage2D(n.TEXTURE_2D,_e,F,Te,Ge,le);E.generateMipmaps=!1}else if(Se){if(Ie){let _e=ue(he);t.texStorage2D(n.TEXTURE_2D,et,F,_e.width,_e.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Ge,he)}else t.texImage2D(n.TEXTURE_2D,0,F,Te,Ge,he);_(E)&&E.mipmapsAutoUpdate===!0&&b(de),Ce.__version=Me.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function we(P,E,W){if(E.image.length!==6)return;let de=Re(P,E),oe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let Me=i.get(oe);if(oe.version!==Me.__version||de===!0){t.activeTexture(n.TEXTURE0+W);let Ce=yt.getPrimaries(yt.workingColorSpace),ce=E.colorSpace===Dr?null:yt.getPrimaries(E.colorSpace),he=E.colorSpace===Dr||Ce===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Te=E.isCompressedTexture||E.image[0].isCompressedTexture,Ge=E.image[0]&&E.image[0].isDataTexture,F=[];for(let Fe=0;Fe<6;Fe++)!Te&&!Ge?F[Fe]=y(E.image[Fe],!0,s.maxCubemapSize):F[Fe]=Ge?E.image[Fe].image:E.image[Fe],F[Fe]=K(E,F[Fe]);let le=F[0],ve=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),Ie=M(E.internalFormat,ve,Se,E.normalized,E.colorSpace),De=E.isVideoTexture!==!0,et=Me.__version===void 0||de===!0,_e=oe.dataReady,ft=S(E,le);Ae(n.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(Ie=v(E.format===$s,E.type),et)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ie,le.width,le.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ie,le.width,le.height,0,ve,Se,null)}else if(Te){De&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Ie,le.width,le.height);for(let Fe=0;Fe<6;Fe++){Ye=F[Fe].mipmaps;for(let pt=0;pt<Ye.length;pt++){let mn=Ye[pt];E.format!==ys?ve!==null?De?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt,0,0,mn.width,mn.height,ve,mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt,Ie,mn.width,mn.height,0,mn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt,0,0,mn.width,mn.height,ve,Se,mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt,Ie,mn.width,mn.height,0,ve,Se,mn.data)}}}else{if(Ye=E.mipmaps,De&&et){Ye.length>0&&ft++;let Fe=ue(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Ie,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Ge){De?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,F[Fe].width,F[Fe].height,ve,Se,F[Fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ie,F[Fe].width,F[Fe].height,0,ve,Se,F[Fe].data);for(let pt=0;pt<Ye.length;pt++){let cs=Ye[pt].image[Fe].image;De?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt+1,0,0,cs.width,cs.height,ve,Se,cs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt+1,Ie,cs.width,cs.height,0,ve,Se,cs.data)}}else{De?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,ve,Se,F[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ie,ve,Se,F[Fe]);for(let pt=0;pt<Ye.length;pt++){let mn=Ye[pt];De?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt+1,0,0,ve,Se,mn.image[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt+1,Ie,ve,Se,mn.image[Fe])}}}_(E)&&E.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Me.__version=oe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xe(P,E,W,de,oe,Me){let Ce=r.convert(W.format,W.colorSpace),ce=r.convert(W.type),he=M(W.internalFormat,Ce,ce,W.normalized,W.colorSpace),Te=i.get(E),Ge=i.get(W);if(Ge.__renderTarget=E,!Te.__hasExternalTextures){let F=Math.max(1,E.width>>Me),le=Math.max(1,E.height>>Me);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Me,he,F,le,E.depth,0,Ce,ce,null):t.texImage2D(oe,Me,he,F,le,0,Ce,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Pe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,oe,Ge.__webglTexture,0,Lt(E)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,oe,Ge.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(P,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let de=E.depthTexture,oe=de&&de.isDepthTexture?de.type:null,Me=v(E.stencilBuffer,oe),Ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(E),Me,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(E),Me,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Me,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,P)}else{let de=E.textures;for(let oe=0;oe<de.length;oe++){let Me=de[oe],Ce=r.convert(Me.format,Me.colorSpace),ce=r.convert(Me.type),he=M(Me.internalFormat,Ce,ce,Me.normalized,Me.colorSpace);Pe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(E),he,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(E),he,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,he,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(P,E,W){let de=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(E.depthTexture);oe.__renderTarget=E;let Me=de?E.depthTexture.image[0]:E.depthTexture.image;(!oe.__webglTexture||Me.width!==E.width||Me.height!==E.height)&&(Me.width=E.width,Me.height=E.height,E.depthTexture.needsUpdate=!0),de?J(E.depthTexture,0):X(E.depthTexture,0);let Ce=oe.__webglTexture,ce=Lt(E),he=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,Te=E.depthTexture.format===$s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hs)Pe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,he,Ce,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Te,he,Ce,0);else if(E.depthTexture.format===$s)Pe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,he,Ce,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Te,he,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(P){let E=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let de=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){let oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=de}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let de=0;de<6;de++)Oe(E.__webglFramebuffer[de],P,de);else P.texture.mipmaps.length>0?Oe(E.__webglFramebuffer[0],P,0):Oe(E.__webglFramebuffer,P,0);else if(W){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=n.createRenderbuffer(),Ue(E.__webglDepthbuffer[de],P,!1);else{let oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ue(E.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(P,E,W){let de=i.get(P);E!==void 0&&xe(de.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&lt(P)}function ut(P){let E=P.texture,W=i.get(P),de=i.get(E);P.addEventListener("dispose",I),T(P);let oe=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Ce=oe.length>1;if(Ce||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=E.version,a.memory.textures++),Me){W.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0){W.__webglFramebuffer[ce]=[];for(let he=0;he<E.mipmaps.length;he++)W.__webglFramebuffer[ce][he]=n.createFramebuffer()}else W.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ce=0;ce<E.mipmaps.length;ce++)W.__webglFramebuffer[ce]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ce=0,he=oe.length;ce<he;ce++){let Te=i.get(oe[ce]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Pe(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ce=0;ce<oe.length;ce++){let he=oe[ce];W.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ce]);let Te=r.convert(he.format,he.colorSpace),Ge=r.convert(he.type),F=M(he.internalFormat,Te,Ge,he.normalized,he.colorSpace,P.isXRRenderTarget===!0),le=Lt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,W.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,E);for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)xe(W.__webglFramebuffer[ce][he],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else xe(W.__webglFramebuffer[ce],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);_(E)?b(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ce=0,he=oe.length;ce<he;ce++){let Te=oe[ce],Ge=i.get(Te),F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Ge.__webglTexture),Ae(F,Te),xe(W.__webglFramebuffer,P,Te,n.COLOR_ATTACHMENT0+ce,F,0),_(Te)&&b(F)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,de.__webglTexture),Ae(ce,E),E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)xe(W.__webglFramebuffer[he],P,E,n.COLOR_ATTACHMENT0,ce,he);else xe(W.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,ce,0);_(E)?b(ce):E.mipmaps.length>0&&n.texParameteri(ce,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&lt(P)}function B(P){let E=P.textures;for(let W=0,de=E.length;W<de;W++){let oe=E[W];if(_(oe)&&oe.mipmapsAutoUpdate===!0){let Me=w(P),Ce=i.get(oe).__webglTexture;t.bindTexture(Me,Ce),b(Me),t.unbindTexture()}}}let nn=[];function dt(P){if(P.samples>0){if(Pe(P)===!1){let E=P.textures,W=P.width,de=P.height,oe=n.COLOR_BUFFER_BIT,Me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(P),ce=E.length>1;if(ce)for(let Te=0;Te<E.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Te=0;Te<E.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);let Ge=i.get(E[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,W,de,0,0,W,de,oe,n.NEAREST),l===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&nn.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Te=0;Te<E.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);let Ge=i.get(E[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Lt(P){return Math.min(s.maxSamples,P.samples)}function Pe(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function H(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function K(P,E){let W=P.colorSpace,de=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ya&&W!==Dr&&(yt.getTransfer(W)===kt?(de!==ys||oe!==Zn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",W)),E}function ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=$,this.getTextureUnits=q,this.setTextureUnits=te,this.setTexture2D=X,this.setTexture2DArray=j,this.setTexture3D=ae,this.setTextureCube=J,this.rebindTextures=ht,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Pe,this.dispose=D}function SS(n,e){function t(i,s=Dr){let r,a=yt.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===_f)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===C1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===R1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===A1)return n.BYTE;if(i===E1)return n.SHORT;if(i===ml)return n.UNSIGNED_SHORT;if(i===yf)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===Di)return n.HALF_FLOAT;if(i===P1)return n.ALPHA;if(i===I1)return n.RGB;if(i===ys)return n.RGBA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===Mf)return n.RED;if(i===Sf)return n.RED_INTEGER;if(i===oa)return n.RG;if(i===wf)return n.RG_INTEGER;if(i===Tf)return n.RGBA_INTEGER;if(i===Yc||i===jc||i===Zc||i===$c)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$c)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Af||i===Ef||i===Cf||i===Rf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Af)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ef)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pf||i===If||i===kf||i===Lf||i===Df||i===Kc||i===Nf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pf||i===If)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lf)return r.COMPRESSED_R11_EAC;if(i===Df)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Kc)return r.COMPRESSED_RG11_EAC;if(i===Nf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uf||i===Ff||i===zf||i===Of||i===Bf||i===Gf||i===Vf||i===Hf||i===Wf||i===qf||i===Xf||i===Yf||i===jf||i===Zf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ff)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Of)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zf)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$f||i===Kf||i===Jf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$f)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qf||i===eu||i===Jc||i===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var wS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ip=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ac(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _t({vertexShader:wS,fragmentShader:TS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sp=class extends Ws{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new ip,g={},y=t.getContextAttributes(),_=null,b=null,w=[],M=[],v=new be,S=null,T=null,A=new ni;A.viewport=new Rt;let C=new ni;C.viewport=new Rt;let I=[A,C],k=new gf,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let X=w[U];return X===void 0&&(X=new rl,w[U]=X),X.getTargetRaySpace()},this.getControllerGrip=function(U){let X=w[U];return X===void 0&&(X=new rl,w[U]=X),X.getGripSpace()},this.getHand=function(U){let X=w[U];return X===void 0&&(X=new rl,w[U]=X),X.getHandSpace()};function O(U){let X=M.indexOf(U.inputSource);if(X===-1)return;let j=w[X];j!==void 0&&(j.update(U.inputSource,U.frame,c||a),j.dispatchEvent({type:U.type,data:U.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let U=0;U<w.length;U++){let X=M[U];X!==null&&(M[U]=null,w[U].disconnect(X))}L=null,D=null,m.reset();for(let U in g)delete g[U];if(e.setRenderTarget(_),d=null,u=null,f=null,s=null,b=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),T!==null){let U=T.camera;U.fov=T.fov,U.zoom=T.zoom,U.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ae=null,J=null;y.depth&&(J=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=y.stencil?$s:Hs,ae=y.stencil?no:vs);let se={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new ri(u.textureWidth,u.textureHeight,{format:ys,type:Zn,depthTexture:new Rr(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ri(d.framebufferWidth,d.framebufferHeight,{format:ys,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(U){for(let X=0;X<U.removed.length;X++){let j=U.removed[X],ae=M.indexOf(j);ae>=0&&(M[ae]=null,w[ae].disconnect(j))}for(let X=0;X<U.added.length;X++){let j=U.added[X],ae=M.indexOf(j);if(ae===-1){for(let se=0;se<w.length;se++)if(se>=M.length){M.push(j),ae=se;break}else if(M[se]===null){M[se]=j,ae=se;break}if(ae===-1)break}let J=w[ae];J&&J.connect(j)}}function V(U,X){X===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(X.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let X=U.near,j=U.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(j=m.depthFar)),k.near=C.near=A.near=X,k.far=C.far=A.far=j,(L!==k.near||D!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,D=k.far),k.layers.mask=U.layers.mask|6,A.layers.mask=k.layers.mask&-5,C.layers.mask=k.layers.mask&-3;let ae=U.parent,J=k.cameras;V(k,ae);for(let se=0;se<J.length;se++)V(J[se],ae);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&U.isPerspectiveCamera&&(T={camera:U,fov:U.fov,zoom:U.zoom}),$(U,k,ae)};function $(U,X,j){j===null?U.matrix.copy(X.matrixWorld):(U.matrix.copy(j.matrixWorld),U.matrix.invert(),U.matrix.multiply(X.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=W0*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(U){return g[U]};let q=null;function te(U,X){if(h=X.getViewerPose(c||a),p=X,h!==null){let j=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ae=!1;j.length!==k.cameras.length&&(k.cameras.length=0,ae=!0);for(let ge=0;ge<j.length;ge++){let Ae=j[ge],Re=null;if(d!==null)Re=d.getViewport(Ae);else{let ne=f.getViewSubImage(u,Ae);Re=ne.viewport,ge===0&&(e.setRenderTargetTextures(b,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(b))}let ie=I[ge];ie===void 0&&(ie=new ni,ie.layers.enable(ge),ie.viewport=new Rt,I[ge]=ie),ie.matrix.fromArray(Ae.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ae.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Re.x,Re.y,Re.width,Re.height),ge===0&&(k.matrix.copy(ie.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ae===!0&&k.cameras.push(ie)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let ge=f.getDepthInformation(j[0]);ge&&ge.isValid&&ge.texture&&m.init(ge,s.renderState)}if(J&&J.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let ge=0;ge<j.length;ge++){let Ae=j[ge].camera;if(Ae){let Re=g[Ae];Re||(Re=new Ac,g[Ae]=Re);let ie=f.getCameraImage(Ae);Re.sourceTexture=ie}}}}for(let j=0;j<w.length;j++){let ae=M[j],J=w[j];ae!==null&&J!==void 0&&J.update(ae,X,c||a)}q&&q(U,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),p=null}let Y=new v3;Y.setAnimationLoop(te),this.setAnimationLoop=function(U){q=U},this.dispose=function(){}}},AS=new je,C3=new Je;C3.set(-1,0,0,0,1,0,0,0,1);function ES(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,O1(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),_=y.envMap,b=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(AS.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(C3),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function CS(n,e,t,i){let s={},r={};function a(y,_){let b=_.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,_){let b=s[y.id];b===void 0&&(p(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(y,w);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let _=n.createBuffer(),b=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],b=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,v=b.length;M<v;M++){let S=b[M];if(Array.isArray(S))for(let T=0,A=S.length;T<A;T++)h(S[T],M,T,w);else h(S,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,_,b,w){if(u(y,_,b,w)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let T=0;T<v.length;T++){let A=v[T],C=x(A,!0);f(A,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function f(y,_,b){typeof y=="number"||typeof y=="boolean"?_[b]=y:y.isMatrix3?(_[b]=y.elements[0],_[b+1]=y.elements[1],_[b+2]=y.elements[2],_[b+3]=0,_[b+4]=y.elements[3],_[b+5]=y.elements[4],_[b+6]=y.elements[5],_[b+7]=0,_[b+8]=y.elements[6],_[b+9]=y.elements[7],_[b+10]=y.elements[8],_[b+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-b),b):y.toArray(_,b)}function u(y,_,b,w){let M=y.value,v=_+"_"+b;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let S=w[v],T=!1;for(let A=0;A<M.length;A++)d(M[A],S,A)===!0&&(T=!0);return T}return d(M,w,v)}function d(y,_,b){if(_[b]===void 0)return typeof y=="number"||typeof y=="boolean"?_[b]=y:ArrayBuffer.isView(y)?_[b]=y.slice():_[b]=y.clone(),!0;{let w=_[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let _=y.uniforms,b=0,w=16;for(let v=0,S=_.length;v<S;v++){let T=Array.isArray(_[v])?_[v]:[_[v]];for(let A=0,C=T.length;A<C;A++){let I=T[A],k=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(_[v])||Array.isArray(I.value),D=b;for(let z=0,Z=k.length;z<Z;z++){let V=k[z],$=x(V,L),q=b%w,te=q%$.boundary,Y=q+te;b+=te,Y!==0&&w-Y<$.storage&&(b+=w-Y),z===0&&(D=b),b+=$.storage}let O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((b-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let M=b%w;return M>0&&(b+=w-M),y.__size=b,y.__cache={},this}function x(y,_){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let _=y.target;_.removeEventListener("dispose",m),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var RS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ks=null;function PS(){return Ks===null&&(Ks=new Cr(RS,16,16,oa,Di),Ks.name="DFG_LUT",Ks.minFilter=ii,Ks.magFilter=ii,Ks.wrapS=Gs,Ks.wrapT=Gs,Ks.generateMipmaps=!1,Ks.needsUpdate=!0),Ks}var cu=class{constructor(e={}){let{canvas:t=Bg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Tf,wf,Sf]),g=new Set([Zn,vs,ml,no,_f,bf]),y=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,v=[],S=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,I=null,k=null,L=null,D=null;this._outputColorSpace=Un;let O=0,z=0,Z=null,V=-1,$=null,q=new Rt,te=new Rt,Y=null,U=new Ne(0),X=0,j=t.width,ae=t.height,J=1,se=null,Ee=null,ge=new Rt(0,0,j,ae),Ae=new Rt(0,0,j,ae),Re=!1,ie=new ea,ne=new j0,pe=!1,we=!1,xe=new je,Ue=new N,Oe=new Rt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function ut(){return Z===null?J:1}let B=i;function nn(R,G){return t.getContext(R,G)}let dt,Lt,Pe,H,K,ue,P,E,W,de,oe,Me,Ce,ce,he,Te,Ge,F,le,ve,Se,Ie,De;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),B===null){let G="webgl2";if(B=nn(G,R),B===null)throw nn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(R){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Ke("WebGLRenderer: "+R.message),R}function et(){dt=new GM(B),dt.init(),Se=new SS(B,dt),Lt=new PM(B,dt,e,Se),Pe=new bS(B,dt),Lt.reversedDepthBuffer&&u&&Pe.buffers.depth.setReversed(!0),k=B.createFramebuffer(),L=B.createFramebuffer(),D=B.createFramebuffer(),H=new WM(B),K=new oS,ue=new MS(B,dt,Pe,K,Lt,Se,H),P=new BM(A),E=new H4(B),Ie=new CM(B,E),W=new VM(B,E,H,Ie),de=new XM(B,W,E,Ie,H),F=new qM(B,Lt,ue),he=new IM(K),oe=new aS(A,P,dt,Lt,Ie,he),Me=new ES(A,K),Ce=new cS,ce=new mS(dt),Ge=new EM(A,P,Pe,de,p,l),Te=new _S(A,de,Lt),De=new CS(B,H,Lt,Pe),le=new RM(B,dt,H),ve=new HM(B,dt,H),H.programs=oe.programs,A.capabilities=Lt,A.extensions=dt,A.properties=K,A.renderLists=Ce,A.shadowMap=Te,A.state=Pe,A.info=H}x!==Zn&&(T=new jM(x,t.width,t.height,o,s,r));let _e=new sp(A,B);this.xr=_e,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=dt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=dt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R===void 0||R===J||(J=R,this.setSize(j,ae,!1))},this.getSize=function(R){return R.set(j,ae)},this.setSize=function(R,G,re=!0){if(_e.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=R,ae=G,t.width=Math.floor(R*J),t.height=Math.floor(G*J),re===!0&&(t.style.width=R+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(j*J,ae*J).floor()},this.setDrawingBufferSize=function(R,G,re){j=R,ae=G,J=re,t.width=Math.floor(R*re),t.height=Math.floor(G*re),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(x===Zn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(q)},this.getViewport=function(R){return R.copy(ge)},this.setViewport=function(R,G,re,Q){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,G,re,Q),Pe.viewport(q.copy(ge).multiplyScalar(ut()).round())},this.getScissor=function(R){return R.copy(Ae)},this.setScissor=function(R,G,re,Q){R.isVector4?Ae.set(R.x,R.y,R.z,R.w):Ae.set(R,G,re,Q),Pe.scissor(te.copy(Ae).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){Pe.setScissorTest(Re=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){Ee=R},this.getClearColor=function(R){return R.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,re=!0){let Q=0;if(R){let ee=!1;if(Z!==null){let ke=Z.texture.format;ee=m.has(ke)}if(ee){let ke=Z.texture.type,Ve=g.has(ke),Le=Ge.getClearColor(),Be=Ge.getClearAlpha(),Ze=Le.r,it=Le.g,vt=Le.b;Ve?(y[0]=Ze,y[1]=it,y[2]=vt,y[3]=Be,B.clearBufferuiv(B.COLOR,0,y)):(_[0]=Ze,_[1]=it,_[2]=vt,_[3]=Be,B.clearBufferiv(B.COLOR,0,_))}else Q|=B.COLOR_BUFFER_BIT}G&&(Q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),T!==null&&T.dispose(),Ge.dispose(),Ce.dispose(),ce.dispose(),ue.dispose(),K.dispose(),P.dispose(),de.dispose(),W.dispose(),Ie.dispose(),De.dispose(),oe.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Am),_e.removeEventListener("sessionend",Em),Ia.stop()};function ft(R){R.preventDefault(),U1("WebGLRenderer: Context Lost."),C=!0}function Ye(){U1("WebGLRenderer: Context Restored."),C=!1;let R=H.autoReset,G=Te.enabled,re=Te.autoUpdate,Q=Te.needsUpdate,ee=Te.type;et(),H.autoReset=R,Te.enabled=G,Te.autoUpdate=re,Te.needsUpdate=Q,Te.type=ee}function Fe(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pt(R){let G=R.target;G.removeEventListener("dispose",pt),mn(G)}function mn(R){cs(R),K.remove(R)}function cs(R){let G=K.get(R).programs;G!==void 0&&(G.forEach(function(re){oe.releaseProgram(re)}),(R.isShaderMaterial||R.isNodeMaterial)&&oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,re,Q,ee,ke){G===null&&(G=lt);let Ve=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Le=jv(R,G,re,Q,ee);Pe.setMaterial(Q,Ve);let Be=re.index,Ze=1;if(Q.wireframe===!0){if(Be=W.getWireframeAttribute(re),Be===void 0)return;Ze=2}let it=re.drawRange,vt=re.attributes.position,Xe=it.start*Ze,gt=(it.start+it.count)*Ze;ke!==null&&(Xe=Math.max(Xe,ke.start*Ze),gt=Math.min(gt,(ke.start+ke.count)*Ze)),Be!==null?(Xe=Math.max(Xe,0),gt=Math.min(gt,Be.count)):vt!=null&&(Xe=Math.max(Xe,0),gt=Math.min(gt,vt.count));let ln=gt-Xe;if(ln<0||ln===1/0)return;Ie.setup(ee,Q,Le,re,Be);let Bt,zt=le;if(Be!==null&&(Bt=E.get(Be),zt=ve,zt.setIndex(Bt)),ee.isMesh)Q.wireframe===!0?(Pe.setLineWidth(Q.wireframeLinewidth*ut()),zt.setMode(B.LINES)):zt.setMode(B.TRIANGLES);else if(ee.isLine){let Vn=Q.linewidth;Vn===void 0&&(Vn=1),Pe.setLineWidth(Vn*ut()),ee.isLineSegments?zt.setMode(B.LINES):ee.isLineLoop?zt.setMode(B.LINE_LOOP):zt.setMode(B.LINE_STRIP)}else ee.isPoints?zt.setMode(B.POINTS):ee.isSprite&&zt.setMode(B.TRIANGLES);if(ee.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))zt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Vn=ee._multiDrawStarts,He=ee._multiDrawCounts,ti=ee._multiDrawCount,Et=Be?E.get(Be).bytesPerElement:1,ka=K.get(Q).currentProgram.getUniforms();for(let Hn=0;Hn<ti;Hn++)ka.setValue(B,"_gl_DrawID",Hn),zt.render(Vn[Hn]/Et,He[Hn])}else if(ee.isInstancedMesh)zt.renderInstances(Xe,ln,ee.count);else if(re.isInstancedBufferGeometry){let Vn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,He=Math.min(re.instanceCount,Vn);zt.renderInstances(Xe,ln,He)}else zt.render(Xe,ln)};function Tm(R,G,re,Q){I!==null&&R.isNodeMaterial&&I.setObject(Q,R),pe===!0&&he.setState(R,re,!1),R.transparent===!0&&R.side===In&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Vl(R,G,Q),R.side=js,R.needsUpdate=!0,Vl(R,G,Q),R.side=In):Vl(R,G,Q)}this.compile=function(R,G,re=null){re===null&&(re=R),I!==null&&I.renderStart(R,G,re),M=ce.get(re),M.init(G),S.push(M),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),R!==re&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),we=this.localClippingEnabled,pe=he.init(this.clippingPlanes,we),pe===!0&&he.setGlobalState(this.clippingPlanes,G),I!==null&&Te.render(M.state.shadowsArray,re,G);let Q=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ke=ee.material;if(ke)if(Array.isArray(ke))for(let Ve=0;Ve<ke.length;Ve++){let Le=ke[Ve];Tm(Le,re,G,ee),Q.add(Le)}else Tm(ke,re,G,ee),Q.add(ke)}),M=S.pop(),I!==null&&I.renderEnd(),Q},this.compileAsync=function(R,G,re=null){let Q=this.compile(R,G,re);return new Promise(ee=>{function ke(){if(Q.forEach(function(Ve){let Be=K.get(Ve).currentProgram;(Be===void 0||Be.isReady())&&Q.delete(Ve)}),Q.size===0){ee(R);return}setTimeout(ke,10)}dt.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let ed=null;function Xv(R){ed&&ed(R)}function Am(){Ia.stop()}function Em(){Ia.start()}let Ia=new v3;Ia.setAnimationLoop(Xv),typeof self<"u"&&Ia.setContext(self),this.setAnimationLoop=function(R){ed=R,_e.setAnimationLoop(R),R===null?Ia.stop():Ia.start()},_e.addEventListener("sessionstart",Am),_e.addEventListener("sessionend",Em),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(R,G);let re=_e.enabled===!0&&_e.isPresenting===!0,Q=T!==null&&(Z===null||re)&&T.begin(A,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(G),G=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,G,Z),M=ce.get(R,S.length),M.init(G),M.state.textureUnits=ue.getTextureUnits(),S.push(M),xe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ne.setFromArrayCamera(G):ie.setFromProjectionMatrix(xe,$i,G.reversedDepth),we=this.localClippingEnabled,pe=he.init(this.clippingPlanes,we),w=Ce.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ve=A.xr.getDepthSensingMesh();Ve!==null&&td(Ve,G,-1/0,A.sortObjects)}td(R,G,0,A.sortObjects),w.finish(),I!==null&&I.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(se,Ee),ht=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,ht&&Ge.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),pe===!0&&he.beginShadows();let ee=M.state.shadowsArray;if(Te.render(ee,R,G),pe===!0&&he.endShadows(),(Q&&T.hasRenderPass())===!1){let Ve=w.opaque,Le=w.transmissive;if(M.setupLights(),G.isArrayCamera){let Be=G.cameras;if(Le.length>0)for(let Ze=0,it=Be.length;Ze<it;Ze++){let vt=Be[Ze];Rm(Ve,Le,R,vt)}ht&&Ge.render(R);for(let Ze=0,it=Be.length;Ze<it;Ze++){let vt=Be[Ze];Cm(w,R,vt,vt.viewport)}}else Le.length>0&&Rm(Ve,Le,R,G),ht&&Ge.render(R),Cm(w,R,G)}Z!==null&&z===0&&(ue.updateMultisampleRenderTarget(Z),ue.updateRenderTargetMipmap(Z)),Q&&T.end(A),R.isScene===!0&&R.onAfterRender(A,R,G),Ie.resetDefaultState(),V=-1,$=null,S.pop(),S.length>0?(M=S[S.length-1],ue.setTextureUnits(M.state.textureUnits),pe===!0&&he.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function td(R,G,re,Q){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Ve=G.isArrayCamera?ne:ie;if(!R.frustumCulled||R.intersectsFrustum(Ve)){Q&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xe);let Le=de.update(R),Be=R.material;Be.visible&&w.push(R,Le,Be,re,Oe.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let Ve=G.isArrayCamera?ne:ie;if(!R.frustumCulled||R.intersectsFrustum(Ve)){let Le=de.update(R),Be=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Oe.copy(Le.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(xe)),Array.isArray(Be)){let Ze=Le.groups;for(let it=0,vt=Ze.length;it<vt;it++){let Xe=Ze[it],gt=Be[Xe.materialIndex];gt&&gt.visible&&w.push(R,Le,gt,re,Oe.z,Xe,G)}}else Be.visible&&w.push(R,Le,Be,re,Oe.z,null,G)}}}let ke=R.children;for(let Ve=0,Le=ke.length;Ve<Le;Ve++)td(ke[Ve],G,re,Q)}function Cm(R,G,re,Q){let{opaque:ee,transmissive:ke,transparent:Ve}=R;M.setupLightsView(re),pe===!0&&he.setGlobalState(A.clippingPlanes,re),Q&&Pe.viewport(q.copy(Q)),ee.length>0&&kh(ee,G,re),ke.length>0&&kh(ke,G,re),Ve.length>0&&kh(Ve,G,re),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Rm(R,G,re,Q){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let Xe=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new ri(1,1,{generateMipmaps:!0,type:Xe?Di:Zn,minFilter:Lr,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let ke=M.state.transmissionRenderTarget[Q.id],Ve=Q.viewport||q;ke.setSize(Ve.z*A.transmissionResolutionScale,Ve.w*A.transmissionResolutionScale);let Le=A.getRenderTarget(),Be=A.getActiveCubeFace(),Ze=A.getActiveMipmapLevel();A.setRenderTarget(ke),A.getClearColor(U),X=A.getClearAlpha(),X<1&&A.setClearColor(16777215,.5),A.clear(),ht&&Ge.render(re);let it=A.toneMapping;A.toneMapping=Zs;let vt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),pe===!0&&he.setGlobalState(A.clippingPlanes,Q),kh(R,re,Q),ue.updateMultisampleRenderTarget(ke),ue.updateRenderTargetMipmap(ke),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let gt=0,ln=G.length;gt<ln;gt++){let Bt=G[gt],{object:zt,geometry:Vn,material:He,group:ti}=Bt;if(He.side===In&&zt.layers.test(Q.layers)){let Et=He.side;He.side=Mn,He.needsUpdate=!0,Pm(zt,re,Q,Vn,He,ti),He.side=Et,He.needsUpdate=!0,Xe=!0}}Xe===!0&&(ue.updateMultisampleRenderTarget(ke),ue.updateRenderTargetMipmap(ke))}A.setRenderTarget(Le,Be,Ze),A.setClearColor(U,X),vt!==void 0&&(Q.viewport=vt),A.toneMapping=it}function kh(R,G,re){let Q=G.isScene===!0?G.overrideMaterial:null;for(let ee=0,ke=R.length;ee<ke;ee++){let Ve=R[ee],{object:Le,geometry:Be,group:Ze}=Ve,it=Ve.material;it.allowOverride===!0&&Q!==null&&(it=Q),Le.layers.test(re.layers)&&Pm(Le,G,re,Be,it,Ze)}}function Pm(R,G,re,Q,ee,ke){I!==null&&ee.isNodeMaterial&&I.setObject(R,ee),R.onBeforeRender(A,G,re,Q,ee,ke),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(A,G,re,Q,R,ke),ee.transparent===!0&&ee.side===In&&ee.forceSinglePass===!1?(ee.side=Mn,ee.needsUpdate=!0,A.renderBufferDirect(re,G,Q,ee,R,ke),ee.side=js,ee.needsUpdate=!0,A.renderBufferDirect(re,G,Q,ee,R,ke),ee.side=In):A.renderBufferDirect(re,G,Q,ee,R,ke),R.onAfterRender(A,G,re,Q,ee,ke)}function Im(R){let G=0;for(let re of R)re.texture!==null&&G++;return G}function Vl(R,G,re){G.isScene!==!0&&(G=lt);let Q=K.get(R),ee=M.state.lights,ke=M.state.shadowsArray,Ve=ee.state.version,Le=oe.getParameters(R,ee.state,ke,G,re,M.state.lightProbeGridArray),Be=oe.getProgramCacheKey(Le),Ze=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,Q.fog=G.fog;let it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=P.get(R.envMap||Q.environment,it),Q.envMapRotation=Q.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",pt),Ze=new Map,Q.programs=Ze,Q.programVariants=new Map);let vt=Ze.get(Be);if(vt!==void 0){if(Q.currentProgram===vt&&Q.lightsStateVersion===Ve)return Lm(R,Le),vt}else Le.uniforms=oe.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,re,Le),R.onBeforeCompile(Le,A),vt=oe.acquireProgram(Le,Be),Ze.set(Be,vt),Q.uniforms=Le.uniforms;let Xe=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=he.uniform),Lm(R,Le),Q.needsLights=$v(R),Q.lightsStateVersion=Ve,Q.needsLights&&(Xe.ambientLightColor.value=ee.state.ambient,Xe.sunLights.value=ee.state.sun,Xe.sunLightShadows.value=ee.state.sunShadow,Xe.directionalLights.value=ee.state.directional,Xe.directionalLightShadows.value=ee.state.directionalShadow,Xe.spotLights.value=ee.state.spot,Xe.spotLightShadows.value=ee.state.spotShadow,Xe.rectAreaLights.value=ee.state.rectArea,Xe.ltc_1.value=ee.state.rectAreaLTC1,Xe.ltc_2.value=ee.state.rectAreaLTC2,Xe.pointLights.value=ee.state.point,Xe.pointLightShadows.value=ee.state.pointShadow,Xe.hemisphereLights.value=ee.state.hemi,Xe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Xe.sunShadowCascade.value=ee.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ee.state.spotLightMatrix,Xe.spotLightMap.value=ee.state.spotLightMap,Xe.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Im(M.state.lightProbeGridArray),Q.currentProgram=vt,Q.uniformsList=null,vt}function Yv(R,G,re,Q,ee){let ke=K.get(R),Ve=ke.currentProgram.id+","+Q+","+ee,Le=ke.programVariants.get(Ve);return Le===void 0?(Le=Vl(R,G,re),ke.programVariants.set(Ve,Le)):(ke.currentProgram=Le,ke.uniformsList=null,ke.outputColorSpace=Q,ke.toneMapping=ee),Le}function km(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=xl.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Lm(R,G){let re=K.get(R);re.outputColorSpace=G.outputColorSpace,re.batching=G.batching,re.batchingColor=G.batchingColor,re.instancing=G.instancing,re.instancingColor=G.instancingColor,re.instancingMorph=G.instancingMorph,re.skinning=G.skinning,re.morphTargets=G.morphTargets,re.morphNormals=G.morphNormals,re.morphColors=G.morphColors,re.morphTargetsCount=G.morphTargetsCount,re.numClippingPlanes=G.numClippingPlanes,re.numIntersection=G.numClipIntersection,re.vertexAlphas=G.vertexAlphas,re.vertexTangents=G.vertexTangents,re.toneMapping=G.toneMapping}function jv(R,G,re,Q,ee){G.isScene!==!0&&(G=lt),ue.resetTextureUnits();let ke=G.fog,Ve=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?G.environment:null,Le=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:yt.workingColorSpace,Be=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ze=P.get(Q.envMap||Ve,Be),it=Q.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,vt=!!re.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xe=!!re.morphAttributes.position,gt=!!re.morphAttributes.normal,ln=!!re.morphAttributes.color,Bt=Zs;Q.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Bt=A.toneMapping);let zt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Vn=zt!==void 0?zt.length:0,He=K.get(Q),ti=M.state.lights;if(pe===!0&&(we===!0||R!==$)){let Wt=R===$&&Q.id===V;he.setState(Q,R,Wt)}let Et=!1,ka=!1;Q.version===He.__version?He.needsLights&&He.lightsStateVersion!==ti.state.version||ee.isBatchedMesh&&He.batching===!1||!ee.isBatchedMesh&&He.batching===!0||ee.isBatchedMesh&&He.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&He.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&He.instancing===!1||!ee.isInstancedMesh&&He.instancing===!0||ee.isSkinnedMesh&&He.skinning===!1||!ee.isSkinnedMesh&&He.skinning===!0||ee.isInstancedMesh&&He.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&He.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&He.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&He.instancingMorph===!1&&ee.morphTexture!==null||He.envMap!==Ze||Q.fog===!0&&He.fog!==ke||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==he.numPlanes||He.numIntersection!==he.numIntersection)||He.vertexAlphas!==it||He.vertexTangents!==vt||He.morphTargets!==Xe||He.morphNormals!==gt||He.morphColors!==ln||He.morphTargetsCount!==Vn||He.numLightProbeGrids!==Im(M.state.lightProbeGridArray)?Et=!0:(He.outputColorSpace!==Le||He.toneMapping!==Bt)&&(ka=!0):(Et=!0,He.__version=Q.version);let Hn=He.currentProgram;(Et===!0||ka===!0)&&(Hn=ka===!0?Yv(Q,G,ee,Le,Bt):Vl(Q,G,ee),I&&Q.isNodeMaterial&&I.onUpdateProgram(Q,Hn,He));let Lh=!1,Xr=!1,La=!1,St=Hn.getUniforms(),Rn=He.uniforms;if(Pe.useProgram(Hn.program)&&(Lh=!0,Xr=!0,La=!0),Q.id!==V&&(V=Q.id,Xr=!0),Lh||$!==R){Pe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),St.setValue(B,"projectionMatrix",R.projectionMatrix),St.setValue(B,"viewMatrix",R.matrixWorldInverse);let yn=St.map.cameraPosition;yn!==void 0&&yn.setValue(B,Ue.setFromMatrixPosition(R.matrixWorld)),Lt.logarithmicDepthBuffer&&St.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&St.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,Xr=!0,La=!0)}if(He.needsLights&&(ti.state.sunShadowMap.length>0&&St.setValue(B,"sunShadowMap",ti.state.sunShadowMap,ue),ti.state.directionalShadowMap.length>0&&St.setValue(B,"directionalShadowMap",ti.state.directionalShadowMap,ue),ti.state.spotShadowMap.length>0&&St.setValue(B,"spotShadowMap",ti.state.spotShadowMap,ue),ti.state.pointShadowMap.length>0&&St.setValue(B,"pointShadowMap",ti.state.pointShadowMap,ue)),ee.isSkinnedMesh){St.setOptional(B,ee,"bindMatrix"),St.setOptional(B,ee,"bindMatrixInverse");let Wt=ee.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),St.setValue(B,"boneTexture",Wt.boneTexture,ue))}ee.isBatchedMesh&&(St.setOptional(B,ee,"batchingTexture"),St.setValue(B,"batchingTexture",ee._matricesTexture,ue),St.setOptional(B,ee,"batchingIdTexture"),St.setValue(B,"batchingIdTexture",ee._indirectTexture,ue),St.setOptional(B,ee,"batchingColorTexture"),ee._colorsTexture!==null&&St.setValue(B,"batchingColorTexture",ee._colorsTexture,ue));let hs=re.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&F.update(ee,re,Hn),(Xr||He.receiveShadow!==ee.receiveShadow)&&(He.receiveShadow=ee.receiveShadow,St.setValue(B,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&G.environment!==null&&(Rn.envMapIntensity.value=G.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=PS()),Xr){if(St.setValue(B,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&Zv(Rn,La),ke&&Q.fog===!0&&Me.refreshFogUniforms(Rn,ke),Me.refreshMaterialUniforms(Rn,Q,J,ae,M.state.transmissionRenderTarget[R.id]),He.needsLights&&He.numLightProbeGrids>0){let Wt=b,yn=0;for(let Ns of M.state.lightProbeGridArray)Ns.texture!==null&&(Wt.textures[yn]=Ns.texture,Wt.min[yn]=Ns.boundingBox.min,Wt.max[yn]=Ns.boundingBox.max,Wt.resolution[yn]=Ns.resolution,Wt.intensity[yn]=Ns.intensity,yn++);for(let Ns in Wt)Wt[Ns].length=yn;Rn.probesSH.value=Wt.textures,Rn.probesMin.value=Wt.min,Rn.probesMax.value=Wt.max,Rn.probesResolution.value=Wt.resolution,Rn.probesIntensity.value=Wt.intensity}xl.upload(B,km(He),Rn,ue)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xl.upload(B,km(He),Rn,ue),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&St.setValue(B,"center",ee.center),St.setValue(B,"modelViewMatrix",ee.modelViewMatrix),St.setValue(B,"normalMatrix",ee.normalMatrix),St.setValue(B,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let Wt=Q.uniformsGroups;for(let yn=0,Ns=Wt.length;yn<Ns;yn++){let Nm=Wt[yn];De.update(Nm,Hn),De.bind(Nm,Hn)}}return Hn}function Zv(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function $v(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,G,re){let Q=K.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),K.get(R.texture).__webglTexture=G,K.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:re,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let re=K.get(R);re.__webglFramebuffer=G,re.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,re=0){Z=R,O=G,z=re;let Q=null,ee=!1,ke=!1;if(R){let Le=K.get(R);if(Le.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(B.FRAMEBUFFER,Le.__webglFramebuffer),q.copy(R.viewport),te.copy(R.scissor),Y=R.scissorTest,Pe.viewport(q),Pe.scissor(te),Pe.setScissorTest(Y),V=-1;return}else if(Le.__webglFramebuffer===void 0)ue.setupRenderTarget(R);else if(Le.__hasExternalTextures)ue.rebindTextures(R,K.get(R.texture).__webglTexture,K.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let it=R.depthTexture;if(Le.__boundDepthTexture!==it){if(it!==null&&K.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(R)}}let Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ke=!0);let Ze=K.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?Q=Ze[G][re]:Q=Ze[G],ee=!0):R.samples>0&&ue.useMultisampledRTT(R)===!1?Q=K.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?Q=Ze[re]:Q=Ze,q.copy(R.viewport),te.copy(R.scissor),Y=R.scissorTest}else q.copy(ge).multiplyScalar(J).round(),te.copy(Ae).multiplyScalar(J).round(),Y=Re;if(re!==0&&(Q=k),Pe.bindFramebuffer(B.FRAMEBUFFER,Q)&&Pe.drawBuffers(R,Q),Pe.viewport(q),Pe.scissor(te),Pe.setScissorTest(Y),ee){let Le=K.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,re)}else if(ke){let Le=G;for(let Be=0;Be<R.textures.length;Be++){let Ze=K.get(R.textures[Be]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Be,Ze.__webglTexture,re,Le)}}else if(R!==null&&re!==0){let Le=K.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Le.__webglTexture,re)}V=-1};function Dm(R){let G=K.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=Lt.textureFormatReadable(R.format),G.__typeReadable=Lt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,re,Q,ee,ke,Ve,Le=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(Be=Be[Ve]),Array.isArray(Be)&&(Be=Be[0]),Be){let Ze=Pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,Be);try{let it=R.textures[Le],vt=it.format,Xe=it.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le);let gt=Dm(it);if(gt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-Q&&re>=0&&re<=R.height-ee&&B.readPixels(G,re,Q,ee,Se.convert(vt),Se.convert(Xe),ke)}finally{Pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,G,re,Q,ee,ke,Ve,Le=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(Be=Be[Ve]),Array.isArray(Be)&&(Be=Be[0]),Be)if(G>=0&&G<=R.width-Q&&re>=0&&re<=R.height-ee){let Ze=Pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,Be);let it=R.textures[Le],vt=it.format,Xe=it.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le);let gt=Dm(it);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ln),B.bufferData(B.PIXEL_PACK_BUFFER,ke.byteLength,B.STREAM_READ),B.readPixels(G,re,Q,ee,Se.convert(vt),Se.convert(Xe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ze);let Bt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Vg(B,Bt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ln),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ke),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ln),B.deleteSync(Bt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,re=0){let Q=Math.pow(2,-re),ee=Math.floor(R.image.width*Q),ke=Math.floor(R.image.height*Q),Ve=G!==null?G.x:0,Le=G!==null?G.y:0;ue.setTexture2D(R,0),Pe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,re,0,0,Ve,Le,ee,ke),Pe.unbindTexture()},this.copyTextureToTexture=function(R,G,re=null,Q=null,ee=0,ke=0){let Ve,Le,Be,Ze,it,vt,Xe,gt,ln,Bt=R.isCompressedTexture?R.mipmaps[ke]:R.image;if(re!==null)Ve=re.max.x-re.min.x,Le=re.max.y-re.min.y,Be=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,it=re.min.y,vt=re.isBox3?re.min.z:0;else{let St=Math.pow(2,-ee);Ve=Math.floor(R.width*St),Le=Math.floor(R.height*St),R.isDataArrayTexture?Be=Bt.depth:R.isData3DTexture?Be=Math.floor(Bt.depth*St):Be=1,Ze=0,it=0,vt=0}Q!==null?(Xe=Q.x,gt=Q.y,ln=Q.z):(Xe=0,gt=0,ln=0);let zt=Se.convert(G.format),Vn=Se.convert(G.type),He;G.isData3DTexture?(ue.setTexture3D(G,0),He=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ue.setTexture2DArray(G,0),He=B.TEXTURE_2D_ARRAY):(ue.setTexture2D(G,0),He=B.TEXTURE_2D),Pe.activeTexture(B.TEXTURE0),Pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),Pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Pe.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let ti=Pe.getParameter(B.UNPACK_ROW_LENGTH),Et=Pe.getParameter(B.UNPACK_IMAGE_HEIGHT),ka=Pe.getParameter(B.UNPACK_SKIP_PIXELS),Hn=Pe.getParameter(B.UNPACK_SKIP_ROWS),Lh=Pe.getParameter(B.UNPACK_SKIP_IMAGES);Pe.pixelStorei(B.UNPACK_ROW_LENGTH,Bt.width),Pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Bt.height),Pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ze),Pe.pixelStorei(B.UNPACK_SKIP_ROWS,it),Pe.pixelStorei(B.UNPACK_SKIP_IMAGES,vt);let Xr=R.isDataArrayTexture||R.isData3DTexture,La=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let St=K.get(R),Rn=K.get(G),hs=K.get(St.__renderTarget),Wt=K.get(Rn.__renderTarget);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,hs.__webglFramebuffer),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let yn=0;yn<Be;yn++)Xr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,K.get(R).__webglTexture,ee,vt+yn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,K.get(G).__webglTexture,ke,ln+yn)),B.blitFramebuffer(Ze,it,Ze+Ve,it+Le,Xe,gt,Xe+Ve,gt+Le,B.DEPTH_BUFFER_BIT,B.NEAREST);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||K.has(R)){let St=K.get(R),Rn=K.get(G);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,L),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let hs=0;hs<Be;hs++)Xr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,ee,vt+hs):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,ee),La?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rn.__webglTexture,ke,ln+hs):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rn.__webglTexture,ke),ee!==0?B.blitFramebuffer(Ze,it,Ze+Ve,it+Le,Xe,gt,Xe+Ve,gt+Le,B.COLOR_BUFFER_BIT,B.NEAREST):La?B.copyTexSubImage3D(He,ke,Xe,gt,ln+hs,Ze,it,Ve,Le):B.copyTexSubImage2D(He,ke,Xe,gt,Ze,it,Ve,Le);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else La?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(He,ke,Xe,gt,ln,Ve,Le,Be,zt,Vn,Bt.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(He,ke,Xe,gt,ln,Bt.width,Bt.height,Be,zt,Bt.data):B.texSubImage3D(He,ke,Xe,gt,ln,Ve,Le,Be,zt,Vn,Bt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ke,Xe,gt,Ve,Le,zt,Vn,Bt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ke,Xe,gt,Bt.width,Bt.height,zt,Bt.data):B.texSubImage2D(B.TEXTURE_2D,ke,Xe,gt,Ve,Le,zt,Vn,Bt);Pe.pixelStorei(B.UNPACK_ROW_LENGTH,ti),Pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et),Pe.pixelStorei(B.UNPACK_SKIP_PIXELS,ka),Pe.pixelStorei(B.UNPACK_SKIP_ROWS,Hn),Pe.pixelStorei(B.UNPACK_SKIP_IMAGES,Lh),ke===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&B.generateMipmap(He),Pe.unbindTexture()},this.initRenderTarget=function(R){K.get(R).__webglFramebuffer===void 0&&ue.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ue.setTextureCube(R,0):R.isData3DTexture?ue.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ue.setTexture2DArray(R,0):ue.setTexture2D(R,0),Pe.unbindTexture()},this.resetState=function(){O=0,z=0,Z=null,Pe.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var uu=new Int8Array(4),ih={castLamps:{value:new Float32Array(16)},castLampColors:{value:new Float32Array(12)},castLampCount:{value:0}};function Qi(n){return Object.assign(n.uniforms,ih),n}function R3(n){let e=n?.sparks?.value,t=n?.chroma?.value,i=ih.castLamps.value,s=ih.castLampColors.value,r=0;if(e&&t){for(let a=0;a<Math.min(e.length,t.length);a++){let o=e[a];if(o.w<=.016||o.z<=0)continue;let l=r;for(let c=0;c<r;c++){let h=e[uu[c]],f=o.x-h.x,u=o.y-h.y;if(f*f+u*u<.55){l=c;break}}l<r&&e[uu[l]].w>=o.w||l!==4&&(l===r&&r++,uu[l]=a)}for(let a=0;a<r;a++){let o=uu[a],l=e[o],c=t[o];i[a*4]=l.x,i[a*4+1]=l.y,i[a*4+2]=l.z,i[a*4+3]=Math.min(.85,l.w),s[a*3]=c.r,s[a*3+1]=c.g,s[a*3+2]=c.b}}for(let a=r;a<ih.castLampCount.value;a++)i[a*4+3]=0;ih.castLampCount.value=r}var du=`
  uniform vec4 castLamps[4];
  uniform vec3 castLampColors[4];
  uniform int castLampCount;

  vec3 localBounce(vec3 world, vec3 normalWorld, vec3 eyeWorld, vec3 albedo, float finish) {
    vec3 bounce=vec3(0.);
    for(int i=0;i<4;i++){
      if(i>=castLampCount)break;
      vec4 lamp=castLamps[i];
      vec3 ray=vec3(lamp.x-world.x,.72-world.y,lamp.y-world.z);
      float reach=max(0.,1.-(dot(ray.xz,ray.xz)+.42*ray.y*ray.y)*lamp.z);
      if(reach<=0.)continue;
      vec3 direction=ray*inversesqrt(max(.008,dot(ray,ray)));
      float diffuse=.25+.75*max(0.,dot(normalWorld,direction));
      vec3 halfway=normalize(direction+eyeWorld+vec3(.0001));
      float glint=max(0.,dot(normalWorld,halfway));
      glint*=glint;
      glint*=glint;
      glint*=glint;
      glint*=glint;
      vec3 surface=(vec3(.063)+albedo*.37)*diffuse;
      vec3 metal=vec3(.82,.87,1.)*glint*(.03+.59*finish*finish);
      bounce+=castLampColors[i]*(surface+metal)*(reach*reach*lamp.w);
    }
    return min(bounce,vec3(.32,.31,.33));
  }
`;var Tt=1117477,er=2696771,es=1052713,pu=3420248,un=16776182,Qs=16717436,Ni=319191,tr=16738579,ts=16759079,_s=16757889,bs=16764485,IS=16325170,kS=1140479,P3=16479840,la=11651050,{cos:ns,sin:Jt,PI:on}=Math,Ot=[-1,1],bi=Qi(new _t({vertexColors:!0,uniforms:{flash:{value:0}},vertexShader:`
    varying vec3 paint;
    varying float cueMask;
    attribute float finish;
    ${du}
    #ifdef HERO
      uniform vec3 contour;
    #endif
    void main(){
      vec4 v=modelViewMatrix*vec4(position,1.);
      vec3 eye=projectionMatrix[2][3]==0.?vec3(0,0,1):normalize(-v.xyz);
      vec3 n=normalize(normalMatrix*normal);
      vec3 key=mat3(viewMatrix)*normalize(vec3(-.58,1.,.55));
      vec3 rim=mat3(viewMatrix)*normalize(vec3(.78,.54,-.8));
      float f=dot(n,key);
      float soft=smoothstep(-.6,.76,f);
      vec3 light=mix(vec3(.38,.30,.51),vec3(1.14,1.05,1.02),soft);
      light+=.13*smoothstep(.09,.18,f);
      float edge=pow(1.-abs(dot(eye,n)),2.);
      float satin=pow(max(0.,dot(n,normalize(key+eye))),15.+finish*19.);
      float cold=smoothstep(.02,.91,dot(n,rim));
      float glint=smoothstep(.35,.78,satin)*finish;
      vec3 shine=vec3(.07,.19,.37)*cold*(.22+edge)+vec3(.33,.16,.047)*edge*max(0.,f);
      shine+=vec3(.11,.14,.25)*satin*finish+vec3(.59,.51,.39)*glint*finish;
      paint=finish<0.?color:color*light+shine;
      cueMask=finish<0.?0.:.76+.24*finish;
      if(castLampCount>0&&finish>=0.){
        mat3 worldFromView=transpose(mat3(viewMatrix));
        vec3 world=(modelMatrix*vec4(position,1.)).xyz;
        paint+=localBounce(world,worldFromView*n,worldFromView*eye,color,finish);
      }
      #ifdef HERO
        // A narrow colored kicker separates a hero from shaded ground and foes.
        float graze=smoothstep(.031,.8,edge);
        float keySide=smoothstep(-.46,.56,n.y+.29*n.x);
        float amount=graze*(.215+.431*keySide)+.039*keySide*cold;
        if(finish>=0.)paint+=amount*contour;
      #endif
      gl_Position=projectionMatrix*v;
      #ifdef HERO
        // Reproject only depth two units nearer, independent of zoom. Keep x/y
        // anchored to the ground and leave orthographic story cameras alone.
        if(projectionMatrix[2][3]!=0.){
          gl_Position.z+=projectionMatrix[3][2]*(2./max(1.,gl_Position.w-2.));
        }
      #endif
    }`,fragmentShader:`
    uniform float flash;
    varying vec3 paint;
    varying float cueMask;
    void main(){
      vec3 impact=vec3(.42,.22,.13)*cueMask*flash;
      gl_FragColor=vec4(paint+impact,1.);
      #include <colorspace_fragment>
    }`})),so=Qi(bi.clone());so.uniforms.flash.value=.78;var ap=[16753210,2487551].map(n=>{let e=Qi(bi.clone());return e.defines={HERO:1},e.uniforms.contour={value:new Ne(n)},e}),LS=ap.map(n=>{let e=Qi(n.clone());return e.uniforms.flash.value=.78,e}),rp=new Map,DS=new Set([bs,la,4347772,4871808,9280963,13202220,9684223]),NS=new Set([16717699,2422783,13565748,12517372,16383231]);function ot(n,e,t,i=0,s=0,r=0){if(!rp.has(e)){let u=function(b,w,M=!1){let v=b[0].length,S=DS.has(w)?.92:w===Tt||NS.has(w)?-1:w===es||w===pu?.33:w===_s?.035:.149;f.setHex(w);function T(C){return o.push(...C),l.push(f.r,f.g,f.b),c.push(S),c.length-1}function A(C,I,k){M?h.push(k,I,C):h.push(C,I,k)}for(let C=0;C<b.length-1;C++){let I=b[C],k=b[C+1];if(v<=4)for(let L=0;L<v;L++){let D=(L+1)%v,O=T(I[L]),z=T(I[D]),Z=T(k[L]),V=T(k[D]);A(O,z,Z),A(z,V,Z)}else{C||I.forEach(T);let L=c.length-v;k.forEach(T);for(let D=0;D<v;D++){let O=L+D,z=L+(D+1)%v;A(O,z,O+v),A(z,z+v,O+v)}}}for(let C of[0,b.length-1]){let I=c.length;b[C].forEach(T);for(let k=1;k<v-1;k++)C?A(I,I+k,I+k+1):A(I,I+k+1,I+k)}},d=function(b,w,M,v,S,T=10,A=0,C=0,I=0,k=0,L=on/T){let D=new _n(I,k,C,"YXZ"),O=new N;function z(Z){let V=S.map(([$,q,te,Y=0,U=0],X)=>Array.from({length:T},(j,ae)=>{let J=ae*2*on/T+L;return O.set(Y+(q+Z)*Jt(J),$+(X===0?-Z:X===S.length-1?Z:0),U+(te+Z)*ns(J)).applyEuler(D),[O.x+w,O.y+M,O.z+v]}));u(V,Z?Tt:b,Z>0)}z(0),A&&z(A)},p=function(b,w,M=[0,0,1],v=6,S=2,T=0){let A=new ta(w.map(D=>new N(...D))),C=(w.length-1)*S,I=new N(...M),k=[];for(let D=0;D<=C;D++){let O=D/C,z=A.getPoint(O),Z=A.getTangent(O),V=new N().crossVectors(Z,I);V.lengthSq()<.001&&V.crossVectors(Z,Math.abs(Z.x)<.95?new N(1,0,0):new N(0,1,0)),V.normalize(),I.crossVectors(V,Z).normalize();let $=Math.min(w.length-2,Math.floor(D/S)),q=D/S-$,te=w[$],Y=w[$+1];k.push([z,V,I.clone(),te[3]+(Y[3]-te[3])*q,te[4]+(Y[4]-te[4])*q])}function L(D){u(k.map(([O,z,Z,V,$])=>Array.from({length:v},(q,te)=>{let Y=2*on*te/v;return O.clone().addScaledVector(z,(V+D)*Jt(Y)).addScaledVector(Z,($+D)*ns(Y)).toArray()})),D?Tt:b,D>0)}L(0),T&&L(T)},x=function(b,w,M,v,S,T,A,C=0,I=0,k=0,L=0,D=8){d(b,w,M,v,[[-T,.25*S,.25*A],[-.56*T,.86*S,.86*A],[0,S,A],[.56*T,.86*S,.86*A],[T,.25*S,.25*A]],D,C,I,k,L)},m=function(b,w,M,v,S,T,A,C=0,I=0,k=0,L=0,D=8){d(b,w,M,v,[[-T,S,A],[T,S,A]],D,C,I,k,L)},g=function(b,w,M,v,S,T,A,C=0,I=0,k=0,L=0){m(b,w,M,v,S*Math.SQRT2,T,A*Math.SQRT2,C,I,k,L,4)},y=function(b,w,M,v,S,T,A,C,I,k=0){d(b,w,M,v,[[0,S,A],[T*.55,.63*S,.63*A,.36*C,.36*I],[T,.003,.003,C,I]],5,k,0,T<0?on:0)},o=[],l=[],c=[],h=[],f=new Ne;t({shape:d,ball:x,band:m,box:g,spike:y,sweep:p});let _=new Pt;_.setAttribute("position",new $e(o,3)),_.setAttribute("color",new $e(l,3)),_.setAttribute("finish",new $e(c,1)),_.setIndex(h),_.computeVertexNormals(),rp.set(e,_)}let a=new wt(rp.get(e),bi);return a.position.set(i,s,r),n.add(a),a}function op(n){let e=new at,t=15697458,i=16757326,s=n?IS:kS,r=ot(e,"pup"+n,({ball:l,band:c,shape:h,sweep:f})=>{for(let u of Ot)for(let d=0;d<3;d++){let p=u*(.227+d*.035),x=.141-d*.09;f(d===0?i:un,[[.13*u,x,.181,.087,.107],[p,x+.062,.129,.109,.111],[p+.024*u,x,.03,.079,.094],[p+.083*u,x-.117,-.069,.002,.002]],[1,0,0])}for(let u=-2;u<=2;u++)l(bs,.326*Jt(u*.58),.107,.264+.361*ns(u*.58),.016,.017,.021,0,0,0,0,5);l(t,0,0,-.06,.325,.293,.53,.016),l(un,0,-.082,.06,.303,.244,.44),l(un,0,.006,.241,.351,.322,.281,.01),l(t,0,.132,-.52,.084,.083,.086,.012),l(un,0,.159,-.57,.068,.066,.049),c(s,0,.062,.264,.38,.071,.374,.012,0,-.35),c(bs,0,.113,.628,.063,.023,.064,.012,0,on/2),h(s,0,.084,.661,[[-.036,.003,.01],[.009,.032,.012],[.03,.008,.01]],4)},0,.381,0);r.scale.setScalar(.92);let a=ot(r,"snout"+n,({ball:l,shape:c,band:h,box:f,sweep:u})=>{l(t,0,0,0,.367,.301,.304,.011,0,0,0,18);for(let p of Ot){let x=(m,g,y,_,b)=>c(m,.215*p,.122,g,[[0,y,.071],[_*.36,.917*y,.059,.037*p],[_*.691,.609*y,.049,.081*p],[_*.936,.041,.027,.09*p],[_,.017,.013,.093*p]],10,b);x(i,-.066,.157,.307,.015),x(16750465,-.024,.119,.253,0),l(un,.185*p,-.127,.104,.165,.115,.183);for(let m=0;m<2;m++)u(un,[[.183*p,-.09,.129,.099,.109],[.271*p,-.096*m,.099,.054,.053],[.389*p,-.111*m-.056,.039,.004,.004]]);l(8009761,.157*p,.011,.266,.053,.052,.032,0,0,0,.45*p),l(Tt,.152*p,.023,.285,.039,.043,.021,0,0,0,.45*p),l(16383231,.139*p,.044,.312,.015,.018,.014),l(i,.19*p,.141,.192,.06,.017,.032,0,-.427*p,0,.45*p),l(Tt,.157*p,.017,.248,.064,.072,.031,.006,0,0,.42*p),l(16383231,.174*p,-.002,.305,.009,.009,.007,0,0,0,0,5),l(i,.177*p,.107,.208,.057,.024,.024,0,-.36*p,0,.42*p,6)}let d=n?.033:.154;c(un,0,0,0,[[-.09,.118,.312],[.012,d*1.14,.331],[.165,d,.294],[.251,d*.85,.201],[.306,d*.56,.079]],8,0,0,0,0,0),l(Tt,0,-.168,.281,.158,.102,.067),l(16733048,0,-.229,.332,.071,.077,.031,.005,.12);for(let p of Ot)l(un,.079*p,-.086,.296,.127,.078,.086);l(Tt,0,-.036,.371,.087,.055,.047),f(pu,-.017,-.011,.412,.031,.006,.002)},0,.302,.309),o=[];for(let l of Ot)for(let c of Ot)o.push(ot(r,"paw",({shape:h,ball:f})=>{for(let u=-1;u<=1;u++)f(un,.056*u,-.243,.144,.041,.047,.048,0,0,0,0,6);h(un,0,0,0,[[-.293,.109,.131,0,.036],[-.231,.113,.13,0,.032],[-.145,.073,.08],[0,.109,.102]],7,.012)},l*.179,-.117,.303*c-.055));return e.pose=({t:l=0,run:c=0,move:h=0,down:f=!1}={})=>{let u=Jt(c*2)*h;r.position.y=.381+.045*h+.047*u+.009*Jt(5*l)-.141*f,r.rotation.x=.075*h*ns(c),r.rotation.y=.033*h*Jt(c),a.rotation.set(-.28+.09*Jt(5*l)+.11*u,.2*Jt(2*l+n*4)*(1-h),.104*ns(2.3*l+n*3));for(let d=0;d<4;d++)o[d].rotation.x=(d===0||d===3?1:-1)*(.84*h*Jt(c)+1.17*f)},e.pose(),e}function I3(n,e){let t=ot(n,"head"+e,({ball:s,shape:r,band:a,sweep:o})=>{r(_s,0,0,0,[[-.305,.039,.071,0,.137],[-.277,.144,.149,0,.086],[-.218,.233,.221,0,.077],[-.126,.303,.283,0,.049],[-.043,.327,.306,0,.026],[.087,.336,.313,0,.01],[.192,.317,.294],[.303,.215,.212]],20,.009);for(let c of Ot){s(_s,.311*c,-.078,.009,.066,.086,.063,.006,.16*c),s(P3,.331*c,-.078,.049,.033,.051,.02),e&&s(bs,.341*c,-.155,.049,.022,.028,.02),s(un,.135*c,-.061,.293,.094,.068,.029,.005,.238*c,0,.391*c,12),s(2626866,.126*c,-.058,.319,.058,.066,.022,0,0,0,.392*c,11),s(10896928,.128*c,-.073,.333,.047,.045,.015,0,0,0,.388*c),s(Tt,.123*c,-.05,.339,.035,.048,.013,0,0,0,.368*c),s(un,.119*c-.012,-.034,.354,.016,.017,.005,0,0,0,0,6),s(un,.14*c,-.085,.351,.008,.008,.004,0,0,0,0,5),o(Tt,[[.044*c,-.031,.327,.003,.003],[.119*c,.003,.321,.014,.008],[.192*c,.017,.284,.018,.012],[.25*c,.028,.24,.002,.003]]),e&&o(Tt,[[.191*c,0,.287,.007,.009],[.227*c,.002,.261,.011,.008],[.244*c,.009,.249,.002,.002]]),o(Tt,[[.036*c,.003,.336,.006,.006],[.1*c,.037,.321,.022,.012],[.189*c,.064,.287,.016,.009],[.236*c,.058,.245,.002,.002]]);for(let h=0;h<3;h++)s(16746859,(.172+.018*h)*c,-.137,.278-.011*h,.005,.014,.007,0,-.42,0,0,5)}s(_s,0,-.128,.333,.024,.024,.021),s(P3,-.004,-.143,.339,.012,.006,.007),r(4397106,0,0,0,[[-.247,.026,.008,0,.277],[-.222,.068,.014,0,.294],[-.183,.096,.018,0,.305],[-.176,.034,.007,0,.316]],10,.003,.087),s(un,.016,-.19,.319,.075,.012,.009,0,.093),s(16737410,.016,-.224,.306,.039,.012,.011,0,.087),s(es,0,.082,-.078,.391,.36,.359,.009,0,0,0,16);for(let c of Ot)o(es,[[.24*c,.244,.092,.138,.109],[.304*c,.109,.117,.094,.083],[.303*c,-.014,.116,.049,.063],[.289*c,-.143,.158,.002,.003]],[0,0,1],7,2,.005),o(es,[[.254*c,.159,.036,.153,.136],[.323*c,.049,-.134,.104,.12],[.301*c,-.081,-.223,.066,.071],[.401*c,-.16,-.317,.003,.003]],[1,0,0],7);if(e){for(let c of Ot)o(es,[[.059*c,.342,.048,.104,.108],[.245*c,.255,.099,.114,.127],[.33*c,.144,.076,.099,.131],[.348*c,-.093,.035,.039,.06],[.425*c,-.183,.091,.002,.002]],[0,0,1],7),o(es,[[.108*c,.331,.043,.051,.032],[.271*c,.257,.171,.046,.039],[.438*c,.104,.121,.018,.017],[.517*c,-.062,.061,.003,.003]]);s(Qs,0,.334,-.259,.136,.114,.116,.007)}else{for(let c=-2;c<=2;c++){let h=c*.131,f=.536-Math.abs(c)*.049;o(c%2?1710132:es,[[h*.73,.156,.068,.181,.163],[h*1.12,.324,-.044,.125,.134],[h*1.23-.04,f-.043,-.163,.068,.086],[h*1.36-.143,f,-.292,.003,.004]],[0,1,0],8,2,.006)}for(let c of Ot)for(let h=0;h<3;h++){let f=.193-h*.114;o(h===1?1578545:es,[[.194*c,f,.069,.142,.179],[.317*c,f+.052,-.092,.13,.143],[.393*c,f+.07,-.219,.067,.073],[(.515-.021*h)*c,f+.153-h*.097,-.315,.004,.004]],[0,1,0],7,2,.006)}r(tr,0,.13,-.038,[[-.076,.386,.402],[-.036,.413,.424],[.029,.412,.418],[.081,.393,.383]],20,.007,.059),a(ts,0,.157,-.034,.418,.009,.422,0,.062,0,0,20);for(let c of Ot)o(tr,[[0,.096,-.471,.092,.039],[.23*c,.087,-.39,.089,.043],[.376*c,.083,-.21,.081,.037],[.396*c,.125,.032,.071,.028]],[c,0,-1],7,3,.006),o(bs,[[0,.144,-.509,.015,.014],[.253*c,.14,-.421,.017,.018],[.413*c,.141,-.21,.013,.013],[.429*c,.164,.024,.006,.009]],[c,0,-1]);s(ts,0,.126,-.49,.102,.104,.092,.009)}o(es,[[.115,.366,.086,.119,.106],[.086,.287,.259,.121,.108],[.011,.193,.345,.091,.073],[-.103,.103,.381,.044,.048],[-.194,e?-.061:.03,.336,.002,.002]],[0,0,1],8,2,.005),o(1972791,[[.091,.351,.116,.099,.084],[.149,.287,.242,.075,.076],[.239,.187,.297,.049,.05],[.25,.037,.293,.003,.002]]),o(es,[[.056,.359,.109,.134,.099],[-.143,.289,.245,.107,.082],[-.248,.169,.262,.067,.051],[-.281,-.004,.213,.004,.004]]),o(pu,[[.037,.358,.272,.002,.002],[.015,.287,.361,.017,.009],[-.053,.205,.405,.021,.007],[-.102,.146,.411,.002,.002]]),e&&o(es,[[.075,.299,.242,.099,.061],[-.077,.211,.318,.075,.072],[-.248,.118,.279,.051,.046],[-.398,.024,.201,.004,.004]])},0,.834,.012),i=ot(t,"tail"+e,({sweep:s})=>{if(e){for(let r of Ot)s(Qs,[[0,0,0,.063,.061],[.15*r,.149,0,.093,.078],[.239*r,.093,.002,.067,.047],[.02*r,-.027,0,.023,.019]]);for(let r=-2;r<=2;r++){let a=.052*r,o=.212-r*.047,l=-.707+.058*r;s(r%2?1644850:es,[[0,0,0,.084,.073],[a+.019,.208,-.182,.142,.138],[.155+a,o,-.412,.147,.152],[.271+a,o-.061,l,.122,.105],[.326+1.62*a,o-.271,l-.083,.064,.059],[.588+a,o-.381,l+.048,.003,.003]],[1,0,0],7,2,.005)}s(pu,[[.102,.169,-.114,.004,.003],[.167,.291,-.215,.027,.021],[.342,.327,-.42,.023,.018],[.464,.187,-.61,.002,.002]])}else for(let r of Ot){let a=r*.081;s(tr,[[0,0,0,.081,.036],[a,.009,-.174,.091,.026],[r*.226,a,-.399,.081,.021],[r*.318,a+.091,-.553,.079,.015],[r*.389,-.039+a,-.832,.068,.007]],[.071,1,0],6,2,.007),s(ts,[[0,.026,0,.008,.009],[a,.045,-.174,.025,.017],[r*.226,a+.022,-.399,.024,.019],[r*.318,a+.111,-.553,.021,.014],[r*.389,-.032+a,-.832,.008,.006]],[.041,1,0],5)}},0,e?.354:.119,e?-.279:-.513);return{head:t,tail:i}}function US(n,e){let t=e?Ni:tr,i=e?550791:11480093,s=e?Qs:ts,r=e?8463967:12204329,a=ot(n,"gi"+e,({shape:p,band:x,ball:m,sweep:g})=>{p(t,0,0,0,[[-.168,.337,.246,0,-.036],[-.131,.342,.248,0,-.021],[.026,.232,.181],[.08,.221,.176],[.165,.249,.184],[.348,.315,.212],[.426,.278,.178],[.498,.111,.134]],14,.01),x(_s,0,.492,0,.129,.096,.114),p(er,0,0,.112,[[.216,.027,.031,0,.069],[.387,.172,.081],[.445,.206,.071]],6),p(_s,0,0,.131,[[.339,.014,.015,0,.078],[.478,.125,.08]],6);for(let y of Ot){let _=y>0?.061:.231;g(i,[[.121*y,.474,.059,.045,.036],[.164*y,.408,.148,.068,.026],[.059*y,.257,.216,.071,.031],[(_-.231)*y,_,.205,.042,.017]]),g(t,[[.133*y,.481,.061,.039,.038],[.169*y,.418,.161,.058,.024],[.064*y,.265,.233,.061,.029],[(_-.231)*y,_,.223,.04,.012]]),g(e?7536632:ts,[[.188*y,.412,.188,.006,.006],[.109*y,.268,.249,.009,.009],[.006*y,.154,.222,.003,.003]],void 0,5,1),g(i,[[.217*y,.279,.109,.002,.002],[.164*y,.201,.159,.014,.016],[.087*y,.157,.198,.002,.002]]),g(i,[[.116*y,.031,.147,.001,.001],[.21*y,-.074,.137,.009,.009],[.255*y,-.144,.13,.014,.007]])}x(Tt,0,.061,0,.266,.058,.216,.004,0,0,0,16),x(er,0,.067,0,.269,.012,.22,0,0,0,0,16),m(er,0,.052,.219,.096,.062,.046,.006,.17),e&&(m(Qs,0,.481,0,.291,.097,.241,.009,.067,.075,0,14),x(16730760,0,.463,0,.294,.019,.253,0,.086,.038,0,14),g(10359906,[[-.208,.469,.162,.017,.003],[.051,.456,.254,.011,.006],[.246,.494,.101,.004,.004]])),x(Tt,0,.269,-.204,.123,.014,.124,0,0,-1.53,0,12),x(s,0,.269,-.224,.103,.009,.103,0,0,-1.53,0,12);for(let y of Ot)g(Tt,[[.061*y,.301,-.241,.013,.006],[0,.264,-.24,.018,.004],[.043*y,.239,-.238,.006,.004]])}),{head:o,tail:l}=I3(a,e),c=ot(a,"belt"+e,({sweep:p})=>{for(let x of Ot){let m=x>0?.128:-.069;p(Tt,[[0,0,0,.067,.029],[.131*x,-.112,.035,.049,.027],[.202*x,-.258,.057,.042,.016],[.252*x,-.37+m,.053,.043,.007]],void 0,6,2,.004),p(s,[[.217*x,-.286+m*.126,.064,.006,.01],[.243*x,-.315+m*.52,.071,.015,.014],[.225*x,-.343+m*.782,.064,.002,.003]])}},0,.057,.213),h=e&&ot(a,"scarf",({sweep:p})=>{p(Qs,[[0,0,0,.117,.063],[-.174,.028,-.19,.148,.054],[-.29,.145,-.382,.142,.042],[-.399,.131,-.587,.136,.036],[-.551,.029,-.809,.14,.029],[-.716,.068,-.966,.129,.019]],[.437,1,0],8,2,.006),p(16748218,[[0,.061,0,.017,.012],[-.174,.071,-.19,.028,.017],[-.29,.183,-.382,.022,.014],[-.399,.164,-.587,.022,.018],[-.551,.059,-.809,.026,.013],[-.716,.084,-.966,.017,.012]],[.437,1,0]),p(15077744,[[0,0,0,.104,.057],[-.15,-.044,-.225,.091,.033],[-.35,-.066,-.381,.082,.029],[-.484,-.218,-.473,.076,.021],[-.577,-.193,-.652,.076,.009]],[.4,1,0],6,2,.006)},0,.479,-.197),f=ot(o,"crest",({sweep:p,shape:x,box:m,band:g})=>{g(bs,0,.17,-.023,.423,.026,.428,.006,0,0,0,16),m(bs,0,.173,.418,.062,.062,.012,.008,.785),m(Qs,0,.177,.437,.043,.043,.009,0,.785);for(let y of Ot)p(bs,[[.265*y,.164,.27,.052,.042],[.364*y,.227,.193,.062,.059],[.414*y,.375,.101,.043,.034],[.439*y,.496,-.009,.003,.003]]),p(ts,[[.317*y,.162,.167,.036,.034],[.433*y,.267,.081,.033,.031],[.491*y,.309,.001,.004,.004]]),x(16383231,.355*y,.251,.211,[[-.07,.001,.002],[0,.021,.023],[.066,.003,.003]],4)}),u=[],d=[];for(let p of Ot){let x=ot(a,"sleeve"+e,({shape:w,ball:M,band:v})=>{w(_s,0,0,0,[[-.351,.048,.055],[-.293,.096,.094],[-.195,.104,.106],[-.139,.123,.122],[.005,.108,.112],[.093,.064,.071]],10,.009),e||(w(er,0,0,0,[[-.169,.147,.149],[-.112,.143,.152],[.041,.142,.163],[.097,.081,.093]],10,.008),v(4407396,0,-.137,0,.146,.017,.157)),M(t,0,.029,0,.153,.112,.153,.007),v(i,0,.01,0,.16,.017,.158,0,.074)},p*.306,.365,0),m=ot(x,"hand"+e+p,({ball:w,band:M,shape:v,sweep:S})=>{v(_s,0,0,0,[[-.192,.079,.085],[-.073,.107,.114],[.013,.092,.099],[.077,.047,.047]],9,.006),v(er,0,0,0,[[-.342,.099,.094],[-.272,.134,.137],[-.19,.106,.109],[-.138,.113,.116]],10,.012),M(e?Qs:2572665,0,-.149,0,.124,.054,.126),e||(M(ts,0,-.174,0,.132,.015,.135),M(Tt,0,-.099,0,.126,.012,.127)),M(e?16742591:16761155,0,-.125,0,.124,.008,.127,0,-.138);for(let T=0;T<4;T++){let A=(T-1.5)*.059;w(_s,A,-.341+.019*Math.abs(T-1.5),.004,.036,.057,.077,.003,.046*A,0,0,6),w(3617619,A,-.29,.039,.041,.05,.067,0,0,0,0,6)}w(_s,-p*.117,-.283,-.044,.049,.076,.056,.006,p*.429),S(Tt,[[.095,-.229,.079,.009,.013],[0,-.261,.136,.019,.014],[-.106,-.234,.072,.012,.007]])},0,-.283,0),g=ot(m,"power"+e+p,({band:w,box:M,ball:v,shape:S})=>{if(e){for(let T=0;T<3;T++)w(T===1?bs:Qs,0,-.103-T*.054,0,.156,.022,.153,.004,0,.05*T,0,12);M(bs,0,-.166,.143,.074,.077,.022,.004,.785),M(Qs,0,-.166,.17,.053,.053,.013,0,.785),v(un,0,-.166,.186,.022,.027,.007)}else{S(4347772,0,0,0,[[-.271,.148,.149],[-.213,.167,.168],[-.091,.164,.169],[-.049,.121,.119]],12,.009);for(let T of Ot)w(12517372,0,-.162+T*.075,0,.173,.021,.179);w(Tt,0,-.161,.157,.103,.015,.103,.005,0,on/2),w(Ni,0,-.161,.178,.079,.013,.079,0,0,on/2),w(un,0,-.161,.192,.044,.004,.044,0,0,on/2),w(Tt,0,-.155,-.151,.095,.022,.094,.003,0,on/2),w(Ni,0,-.155,-.176,.073,.011,.072,0,0,on/2);for(let T=-1;T<=1;T++)M(la,p*.153,-.148,.051*T,.024,.069,.019)}}),y=ot(x,"plate"+e,({shape:w,box:M,band:v,sweep:S})=>{w(bs,0,0,0,[[-.113,.212,.21],[-.051,.228,.234],[.071,.204,.218],[.135,.164,.163],[.173,.057,.076]],11,.011),v(13202220,0,-.063,0,.231,.017,.235),v(Tt,0,.001,0,.232,.013,.233),M(ts,0,.028,.222,.084,.084,.023,.006,.785),M(e?Qs:Ni,0,.039,.244,.061,.061,.012,.003,.785);for(let T of Ot)S(la,[[T*.076,.139,0,.024,.02],[T*.112,.189,-.087,.021,.012],[T*.161,.221,-.175,.002,.002]])});u.push({shoulder:x,fist:m,gear:g,plate:y});let _=ot(a,"thigh"+e,({shape:w,sweep:M})=>{w(er,0,0,0,[[-.354,.105,.11],[-.276,.145,.146],[-.21,.166,.157],[-.117,.174,.17],[-.023,.162,.142],[.06,.096,.111]],12,.009);for(let v of Ot)M(Tt,[[.156*v,-.127,.038,.002,.003],[.101*v,-.183,.122,.018,.009],[.024*v,-.238,.151,.002,.003]])},p*.139,0,0),b=ot(_,"shoe"+e,({shape:w,box:M,band:v,sweep:S})=>{w(er,0,0,0,[[-.174,.099,.097],[-.132,.143,.146],[-.094,.129,.136],[-.041,.143,.151],[.029,.132,.128],[.081,.073,.094]],10,.009),v(Tt,0,-.161,0,.11,.021,.105),v(_s,0,-.211,0,.091,.042,.091),w(s,0,0,0,[[-.356,.122,.192,0,.063],[-.306,.121,.192,0,.063],[-.284,.111,.177,0,.051],[-.248,.102,.129,0,.011],[-.218,.101,.104]],12,.005),w(un,0,0,0,[[-.369,.121,.186,0,.066],[-.338,.132,.196,0,.067],[-.318,.121,.184,0,.066]],12,.004),v(r,0,-.377,.064,.121,.191*.059,.188,0,0,0,0,12);for(let T of Ot)S(r,[[T*.113,-.296,.117,.013,.011],[T*.122,-.287,.057,.024,.017],[T*.084,-.238,-.059,.011,.009]]);for(let T=0;T<3;T++)M(un,0,-.237-.023*T,.113+T*.047,.063,.008,.018,0,T%2?.069:-.06,.251);for(let T=0;T<4;T++)M(Tt,0,-.39,-.021+.062*T,.086,.004,.011)},0,-.293,0);d.push({thigh:_,foot:b})}return{body:a,head:o,tail:l,scarf:h,arms:u,legs:d,crest:f,sash:c}}function FS(n){let i=ot(n,"titan",({shape:c,box:h,band:f,sweep:u,ball:d})=>{for(let p of Ot){u(9280963,[[.14*p,.67,.418,.069,.068],[.38*p,.696,.377,.063,.047],[.663*p,.759,.225,.031,.023]],void 0,8,3,.009),u(tr,[[.19*p,.384,.35,.099,.062],[.36*p,.401,.337,.098,.062],[.565*p,.513,.289,.029,.057]],void 0,8,3,.007),u(9280963,[[.234*p,.87,-.296,.092,.063],[.463*p,1.043,-.426,.079,.074],[.522*p,1.296,-.65,.024,.012]],void 0,8,3,.009);for(let x=0;x<3;x++)h(Tt,.348*p,.478+x*.062,.382,.082,.018,.035,0,.461*p,0,.59*p),h(la,.356*p,.08+x*.087,.212,.079,.024,.091,0,.362*p,0,.722*p)}for(let p=0;p<8;p++)d(la,Jt(p*on/4)*.211,.592+ns(p*on/4)*.211,.552,.02,.02,.019,0,0,0,0,6);c(4871808,0,0,0,[[-.209,.45,.352],[.11,.386,.301],[.42,.514,.358],[.731,.662,.49],[.905,.499,.346]],8,.022),c(tr,0,0,.033,[[.236,.251,.373],[.431,.496,.454],[.638,.703,.489],[.741,.651,.469],[.799,.595,.449]],12,.013),f(Tt,0,.894,0,.507,.105,.427,.016),f(Tt,0,.592,.491,.231,.052,.232,.016,0,on/2),f(Ni,0,.592,.549,.179,.03,.18,0,0,on/2),f(un,0,.592,.58,.126,.03,.125,0,0,on/2);for(let p of Ot){h(er,p*.286,.56,-.489,.171,.428,.198,.017,0,-.18),h(tr,p*.286,.742,-.499,.185,.229,.209,.017,0,-.18);for(let x=0;x<3;x++)h(Ni,p*.286,.638-x*.117,-.742+.024*x,.123,.031,.018);h(Ni,p*.344,.317,-.666,.124,.123,.027,0,.785)}}),s=ot(i,"rotor",({box:c,band:h})=>{for(let f=0;f<6;f++){let u=f*on/3;c(la,Jt(u)*.147,ns(u)*.147,0,.021,.046,.026,0,-u+.414)}h(16383231,0,0,.006,.081,.031,.086,0,0,on/2)},0,.592,.602),{head:r,tail:a}=I3(i,0);r.position.set(0,1.243,.02),r.scale.setScalar(1.09);let o=[],l=[];for(let c of Ot){let h=ot(i,"titanArm",({shape:p,band:x,box:m,sweep:g})=>{for(let y of Ot){g(9280963,[[.236*y,-.074,.224,.044,.043],[.261*y,.084,.262,.041,.036],[.171*y,.206,.226,.044,.027],[.116*y,.246,.013,.024,.041]],void 0,8);for(let _=0;_<3;_++)m(Tt,y*.326,.012+_*.044,.024,.019,.011,.085)}x(Tt,0,-.111,0,.367,.032,.373),x(ts,0,-.111,0,.368,.011,.376),x(er,0,-.225,0,.195,.319,.19,.016),p(tr,0,0,0,[[-.174,.332,.349],[-.022,.361,.361],[.106,.349,.37],[.189,.317,.35],[.258,.241,.264]],12,.014),m(ts,0,.227,0,.09,.034,.274),m(Tt,0,.024,.34,.155,.079,.029,.012),m(Ni,0,.027,.376,.118,.039,.021),x(9280963,0,-.235,0,.237,.087,.241,.009)},c*.714,.684,0),f=ot(h,"titanCannon",({band:p,shape:x,box:m})=>{for(let g=0;g<8;g++){let y=g*on/4;m(la,.309*Jt(y),-.347,.309*ns(y),.047,.142,.023,0,0,0,y),m(Tt,.274*Jt(y),-.746,.274*ns(y),.069,.068,.029,0,0,0,y),m(un,.274*Jt(y),-.816,.274*ns(y),.042,.009,.024,0,0,0,y)}p(9280963,0,-.63,0,.323,.024,.323,0,0,0,0,16),p(Ni,0,-.084,0,.322,.021,.322,0,0,0,0,16),p(16383231,0,-.809,0,.092,.021,.092,0,0,0,0,16),x(4871808,0,0,0,[[-.657,.298,.289],[-.538,.326,.323],[-.146,.309,.304],[.021,.222,.215]],8,.02),p(Tt,0,-.68,0,.288,.102,.288,.011),p(Ni,0,-.781,0,.208,.018,.208),p(un,0,-.804,0,.126,.02,.126),p(Ni,0,-.555,0,.337,.038,.332),p(ts,0,-.17,0,.313,.052,.313),m(tr,0,-.342,.284,.129,.147,.047,.01)},0,-.512,0);o.push({shoulder:h,fist:f});let u=ot(i,"titanLeg",({band:p,box:x})=>{p(er,0,-.214,0,.216,.319,.196,.02),x(9280963,0,-.226,.17,.158,.17,.071,.012)},c*.26,0,0),d=ot(u,"titanBoot",({shape:p,box:x,band:m,sweep:g})=>{for(let y of Ot)g(9280963,[[.21*y,-.147,.131,.049,.051],[.179*y,-.334,.163,.038,.038],[.201*y,-.468,.299,.061,.06]],void 0,6),x(ts,.131*y,-.484,.397,.084,.061,.059,0,0,0,.246*y);for(let y=0;y<4;y++)x(9280963,0,-.693,.118*y-.063,.229,.027,.04);m(Tt,0,-.236,0,.25,.03,.244),m(la,0,-.221,0,.253,.018,.251),p(4871808,0,0,0,[[-.637,.292,.393,0,.108],[-.471,.274,.324,0,.07],[-.319,.211,.196],[-.071,.269,.244],[.089,.171,.177]],8,.022),x(tr,0,-.121,.219,.174,.173,.088,.016),x(Ni,0,-.081,.315,.128,.037,.018),m(Tt,0,-.617,.082,.302,.071,.431,.012),m(Ni,0,-.544,.093,.297,.019,.398)},0,-.445,0);l.push({thigh:u,foot:d})}return{body:i,head:r,tail:a,arms:o,legs:l,rotor:s}}function lp(n){let e=new at,t=US(e,n),i=n?null:FS(e),s=[],r=new at;e.add(r);for(let o of[t,i])if(o)for(let l of o.legs)r.add(l.thigh);e.traverse(o=>{o.isMesh&&(o.material=ap[n],s.push(o))});let a=!1;return e.pose=({t:o=0,run:l=0,move:c=0,attack:h=0,kind:f="",dodge:u=0,hit:d=0,power:p=!1,armor:x=0,mech:m=!1,cast:g=0,down:y=!1}={})=>{let _=!!i&&m;if(d>.53!==a){a=!a;for(let X=0;X<s.length;X++)s[X].material=a?LS[n]:ap[n]}t.body.visible=!_,t.crest.visible=x>=3,i&&(i.body.visible=_),e.motionRig=_?i:t;let{body:b,head:w,tail:M,scarf:v,arms:S,legs:T}=e.motionRig,A=h&&h<.17?Jt(h/.17*on):0,C=h>.48?Jt((h-.48)/.52*on):0,I=Math.max(0,Math.min(1,(h-.065)*4.37,(1-h)*1.85)),k=I*I*(3-2*I),L=f==="spin"?h:0,D=f==="kick"||f==="spin"?k:0,O=Math.min(1,g*2.4,(1-g)*8),z=Math.max(k-D,O),Z=f==="cross"?-1:1,V=c*(1-k)*(1-u)*(1-O),$=Jt(l)*V,q=Jt(o*4+n),te=Jt(u*on),Y=.317*(1-V)-Z*z*.953-D*.728+.171*Z*A+.1*$,U=.084*A+.039*C;_&&(i.rotor.rotation.z=2.8*o+6*O),t.sash.rotation.set(-.173-.716*V-.282*z+.16*Jt(o*5),.27*$+.201*q,.14*q-.38*Y),D>.01&&(t.sash.rotation.z+=D*.48),b.position.set(0,y?_?.572:.315:(_?1.13:.675)+.011*q-.028*Math.abs($)-.13*te+.038*D-U,.151*k-.087*A),b.rotation.set(y?-1.57:.066+.31*V+.74*te+.277*z-.411*D-.44*d,Y+L*2*on,.049*$+.31*D-.34*te),r.position.copy(b.position),r.rotation.set(y?-1.57:0,L*2*on+Y*.24,0),w.rotation.set(-.351-.234*V-.144*z+.26*D+.159*d,-.748*Y,.04*q-.18*D),M.rotation.set(.113*q-.107*V+.24*te+.27*C-.183*A,(n?-.415:0)+.167*Jt(4.2*o)+.193*$+.206*k-.332*C,.125*Jt(6*o)+.17*z),M.scale.z=.97+.046*q+.121*V+.171*C,v&&(v.rotation.set(.221*Jt(5*o)+.306*V-.282*z,.341+.212*Jt(5*o+.3)+.124*$+.336*k-.224*C,-.251+.243*q),v.scale.z=.907+.137*V+.083*ns(6*o)+.152*z);for(let X=0;X<2;X++){let j=Ot[X],{shoulder:ae,fist:J,gear:se,plate:Ee}=S[X],{thigh:ge,foot:Ae}=T[X],Re=j===Z||O?z:0,ie=j===1?D:0;J.position.y=-(_?.512:.283)-.087*Re;let ne=-.365-j*.344+1.021*j*$+.081*q+.27*A-.221*D;ae.rotation.set(ne*(1-Re)-1.917*Re+.44*D+.44*d,-.28*j*(1-Re)-Y*Re,j*(.49+.62*D+.24*te-.463*Re+.52*O*n),"YXZ"),J.rotation.set((-2.04+.692*_)*(1-Re)-.12*Re+.85*V+.65*D,j*.19*(1-Re),-.21*j*(1-Re)),se&&(se.visible=!!p),Ee&&(Ee.visible=x>X),t.legs[X].thigh.visible=!_,i&&(i.legs[X].thigh.visible=_),ge.rotation.set(-.371-.262*j*(1-V)-.752*j*$-1.227*ie-.332*te,-.17*j+.25*ie,(.362-.219*V)*j-.199*ie),Ae.rotation.set(.396+.178*j*(1-V)+(.321+.581*j*ns(l))*V+.35*Math.max(0,-$*j)-.417*ie+.465*te,0,(-.241+.213*V)*j)}},e.pose(),e}var{sin:Ui,cos:mu,PI:sh}=Math,ha=sh/2,is=[-1,1],Fi=1906996,_l=1117477,Ms=4347772,ro=11651050,Ss=2422783,bl=12517372,Nr=16717699,ca=16759079;function zS(n){let e=n(({shape:i,band:s,box:r})=>{i(Ms,0,0,-.02,[[-.25,.29,.25],[-.15,.49,.39],[.12,.53,.41],[.28,.39,.31]],8,.017),s(2180693,0,-.16,.01,.423,.045,.35,0,0,0,0,8),r(Fi,0,.075,.353,.403,.169,.079,.01),r(Nr,0,.082,.434,.377,.143,.022),r(_l,0,.082,.455,.335,.106,.011);for(let a of is)r(Ss,a*.161,.087,.468,.104,.021,.013,0,a*-.4),r(bl,a*.183,.175,.446,.047,.013,.009),r(Fi,a*.514,.126,.22,.195,.05,.062,0,0,a*-.22),r(Fi,a*.514,.126,-.282,.195,.05,.062,0,0,a*.22),r(Ss,a*.478,.184,.301,.168,.018,.024,0,0,a*-.22),r(5861014,a*.478,.184,-.315,.161,.018,.024,0,0,a*.22),r(ro,a*.282,.278,-.019,.045,.03,.198,0,0,a*.19),r(Ss,a*.337,.196,.257,.031,.019,.088,0,0,a*-.3);r(ca,0,-.112,.433,.086,.019,.011),r(1649477,0,.293,-.039,.202,.028,.197,.012),r(Ss,0,.32,-.015,.08,.018,.115,0,0,.789),r(bl,0,.34,-.015,.037,.011,.04,0,0,.789),r(Nr,0,.246,-.277,.211,.024,.041)},0,.89),t=[];for(let i of is)for(let s of is){let r=n(({band:a,box:o})=>{a(Fi,0,-.027,0,.21,.062,.21,.008,0,0,0,9),a(Ms,0,.034,0,.173,.05,.173,0,0,0,0,9),a(_l,0,.091,0,.159,.016,.159,0,0,0,0,9),a(Nr,0,.104,0,.048,.019,.048,0,0,0,0,7);for(let l=0;l<3;l++){let c=l*sh*2/3;o(l===1?bl:Ss,Ui(c)*.082,.113,mu(c)*.082,.033,.013,.059,0,0,c+.2)}},s*.666,.128,i*.358,e);t.push({fan:r,sense:s*i})}return(i=0,s=0,r=0,a=0,o=0)=>{e.position.y=.89+.046*Ui(i*5.1)+.082*a-.089*r,e.rotation.x=-.11-.183*r+.21*a+.054*s,e.rotation.y=.094*Ui(i*3.2)*(1-a),e.rotation.z=.106*s*o+.054*Ui(i*4.2)*(1-a);for(let{fan:l,sense:c}of t)l.rotation.y=c*(i*16.4+.86*a+.41*r)}}function OS(n){let e=n(({shape:o,band:l,box:c})=>{o(Fi,0,0,.03,[[-.081,.478,.748],[.067,.578,.866],[.33,.608,.77],[.48,.521,.613]],8,.021),c(Ms,0,.117,-.01,.552,.091,.83,.015),o(5582919,0,0,-.174,[[.32,.458,.607],[.496,.497,.614],[.908,.465,.55],[1.028,.361,.442]],8,.018),c(Ms,0,1.027,-.19,.403,.073,.466,.011),c(Fi,0,1.087,-.173,.258,.047,.271,.008);for(let h=-2;h<=2;h++)c(h%2?7177894:3094607,0,1.138,-.172+h*.089,.205,.018,.019);c(Fi,0,.753,.391,.41,.18,.044,.013),c(ca,0,.941,.421,.328,.061,.033);for(let h of is){c(1584213,h*.19,.752,.443,.164,.131,.028,.012),c(4170424,h*.192,.801,.478,.148,.062,.01),c(bl,h*.194,.848,.489,.148,.017,.009),c(Ms,h*.516,.719,-.174,.057,.176,.477),c(Fi,h*.575,.745,-.174,.012,.131,.434);for(let f of[-.443,-.148,.147])c(2581624,h*.589,.761,f-.103,.009,.08,.115),c(6934478,h*.602,.814,f-.103,.008,.014,.105);c(ca,h*.563,.478,-.164,.028,.042,.548),c(Nr,h*.482,.463,-.751,.044,.043,.025),c(Ss,h*.378,1.036,-.22,.031,.027,.383),c(ro,h*.572,.289,-.035,.04,.018,.211)}for(let h of[-.18,0,.18])c(_l,h,.942,.455,.045,.037,.008,0,0,-.16);l(10184539,0,.051,-.905,.087,.063,.062,0,0,.18,0,6)},0,.306),t=n(({shape:o,box:l,band:c})=>{o(Ms,0,0,0,[[-.186,.505,.228,0,.068],[-.089,.637,.337,0,.03],[.103,.545,.235],[.295,.391,.138,0,-.082]],8,.018),l(Fi,0,.012,.308,.342,.118,.044),l(Nr,0,.111,.338,.347,.024,.029);for(let h of is)l(ca,h*.153,.096,.365,.143,.03,.019,0,-h*.54),l(_l,h*.462,.072,.213,.119,.104,.096),c(ca,h*.461,.076,.283,.094,.053,.094,0,0,ha,0,8),c(bl,h*.461,.076,.323,.061,.047,.064,0,0,ha,0,8),l(ca,h*.244,-.106,.362,.041,.042,.033,0,-h*.18);l(ro,0,-.144,.288,.305,.031,.064)},0,.125,.776,e),i=is.map(o=>n(({band:l,box:c})=>{c(Fi,0,0,0,.535,.057,.062);for(let h of is){l(_l,h*.5,0,0,.214,.086,.214,0,ha,0,0,10),l(Ms,h*.584,0,0,.157,.036,.158,0,ha,0,0,10),l(ca,h*.621,0,0,.065,.025,.063,0,ha,0,0,8);for(let f=0;f<3;f++)c(10709334,h*.623,0,0,.009,.129,.023,0,0,f*sh/3)}},0,.222,o*.573)),s=n(({box:o,shape:l})=>{o(Ms,0,.017,-.059,.206,.043,.149);for(let c of is)o(11367756,c*.123,.164,-.103,.024,.163,.031,0,-.43),o(ro,c*.127,.195,-.073,.022,.157,.027,0,.58);l(Fi,0,0,-.043,[[.269,.296,.059],[.34,.312,.062]],6,.009),o(ca,0,.355,-.042,.227,.015,.051),o(Ss,0,.372,-.042,.069,.009,.045)},0,1.112,-.235,e),r=0,a=0;return(o=0,l=0,c=0,h=0,f=0)=>{e.position.y=.321+.018*Ui(o*8.7)*f+.016*h,e.rotation.x=.061*h-.071*c,e.rotation.z=.043*l*f-.032*h,t.rotation.x=-.2*h+.098*c,t.position.z=.776+.11*c,s.rotation.x=.263*h-.2*c,s.position.y=1.112+.153*h,r+=Math.min(.08,Math.max(0,o-a))*(11.6*f+7.2*c),a=o;for(let u of i)u.rotation.x=r}}function BS(n){let e=n(({shape:r,box:a,ball:o})=>{r(2695749,0,0,-.064,[[-.302,.293,.254],[-.176,.446,.39],[.154,.498,.47],[.31,.342,.326],[.402,.142,.204]],10,.019),r(Ms,0,0,-.081,[[.151,.448,.389],[.235,.51,.406],[.314,.408,.352],[.365,.244,.215]],8,.01),a(Fi,0,.31,-.321,.232,.061,.192,.011);for(let l=-2;l<=2;l++)a(l%2?ro:9005734,l*.071,.37,-.288,.028,.023,.141);for(let l of is)a(6641812,l*.452,-.013,-.083,.112,.041,.169),a(ro,l*.378,.147,.186,.099,.027,.185,0,0,l*.36),o(Nr,l*.335,-.166,.306,.041,.036,.018,0,0,0,0,6),a(Ss,l*.367,.282,-.213,.027,.03,.071,0,0,l*.41)},0,1.06),t=n(({band:r,shape:a,ball:o,box:l})=>{a(6639771,0,0,0,[[-.116,.281,.277],[-.062,.396,.367],[.029,.355,.331],[.101,.293,.279]],12,.018,0,ha),r(ro,0,0,.093,.285,.039,.276,0,0,ha,0,10),r(_l,0,0,.129,.247,.024,.225,0,0,ha,0,11),o(10190316,0,0,.159,.21,.195,.087,0,0,0,0,12),o(bl,0,0,.225,.134,.125,.035,0,0,0,0,11),l(3156100,0,.011,.267,.037,.112,.012,0,.51),o(16383231,.052,.075,.26,.04,.027,.014,0,0,0,0,7);for(let c=0;c<6;c++){let h=c*sh/3;l(c%2?Nr:Ss,Ui(h)*.308,mu(h)*.285,.117,.041,.017,.019,0,-h)}},0,.076,.432,e),i=n(({sweep:r,box:a})=>{for(let o=0;o<6;o++){let l=o*sh/3,c=h=>[Ui(h)*.564,.047+.018*Ui(h*2),mu(h)*.565+.108,.064,.039];r(o%2?8679607:Ms,[c(l-.294),c(l),c(l+.294)],[0,1,0],4,2,.009),a(o%2?Nr:Ss,Ui(l+.14)*.562,.092,mu(l+.14)*.564+.108,.075,.021,.033,0,0,l+.14)}},0,.206,-.084,e),s=is.map(r=>n(({shape:a,box:o})=>{o(Ms,r*.099,0,-.093,.129,.039,.075,0,0,r*.23),a(Fi,r*.343,0,-.154,[[-.075,.266,.303,-r*.032],[0,.326,.36],[.061,.289,.327,r*.025]],6,.012),o(4409217,r*.379,.071,-.159,.222,.025,.198,0,0,r*.1);for(let l=0;l<3;l++)for(let c of is)o(l%2?5663908:3243421,r*(.229+l*.117),.101,-.152+c*.078,.044,.012,.056);o(Ss,r*.455,.115,.041,.106,.013,.016,0,0,r*.103),o(Nr,r*.637,.055,-.189,.036,.02,.084)},r*.406,-.017,-.223,e));return(r=0,a=0,o=0,l=0,c=0)=>{e.position.y=1.06+.055*Ui(r*3.7)+.074*l-.12*o,e.rotation.x=-.24+.177*l-.164*o+.041*a,e.rotation.z=.112*a*c+.041*Ui(r*3.2),t.rotation.x=-.2-.18*l+.16*o,t.position.z=.432+.1*l-.064*o,t.scale.setScalar(1+.097*l),i.rotation.y=r*.54+c*.13+l*.613,i.rotation.z=.187*l+.045*Ui(r*3.2);for(let h=0;h<s.length;h++){let f=is[h];s[h].rotation.z=f*(.15+.443*l-.266*o),s[h].rotation.y=f*(.24-.206*l+.061*Ui(r*3.06))}}}function gu(n,e){if(n==="drone")return zS(e);if(n==="tram")return OS(e);if(n==="magnet")return BS(e)}var{PI:z3,sin:kn,cos:Or,min:GS,abs:ua}=Math,Qt=[-1,1],O3=2*z3,ci=1117477,fa=2169138,Fr=4347772,B3=1315635,Sl=12592510,Ur=2522847,cp=11001855,Ml=12517372,ao=16383231,Mi=16764485,li=13202220,zr=16717699,wl=13565748,xu=2422783,nr=16771506,ss=16733986,k3=3573606,G3=Qi(bi.clone());G3.uniforms.flash.value=.4;var Br=(n,e,t,i,s,r,a,o=zr)=>{let{ball:l}=n;for(let c of Qt)l(ci,e*c,t,i,s*1.41,r*1.44,a,0,c*.36),l(o,e*c,t+.022,i+a*.61,s,r,a*.68,0,c*.42)};function L3(n,e){if(n==="sprite"){let s=e(a=>{let{shape:o,ball:l,spike:c,band:h}=a;o(Ur,0,0,0,[[-.67,.03,.02,0,-.21],[-.24,.22,.21],[.13,.26,.23]],7,.02),l(cp,0,0,0,.4,.4,.35,.019),l(B3,0,-.014,.186,.336,.3,.225);for(let f of Qt)l(xu,.135*f,0,.39,.042,.11,.036,0,-f*.22),c(ao,.21*f,.2,-.04,.145,.415,.15,.14*f,-.07,.012),c(Ur,.24*f,-.11,.14,.084,-.33,.12,.14*f,-.09);o(ao,0,.21,.05,[[-.13,.38,.31],[-.01,.35,.32],[.17,.21,.25],[.25,.06,.13]],9,.011),h(Ur,0,-.278,0,.301,.048,.29),l(zr,0,-.31,.3,.065,.084,.04)}),r=e(({box:a,ball:o,shape:l})=>{for(let c=0;c<6;c++){let h=c*z3/3,f=-kn(h),u=Or(h);l(Ml,0,0,0,[[.24,.042,.03],[.62,.077,.071],[.94,.01,.015]],4,.012,h);for(let d of Qt)a(xu,f*.618+Or(h)*.083*d,u*.618+kn(h)*.083*d,0,.031,.15,.039,0,h-d*.74);o(ao,f*.872,u*.872,0,.058,.068,.062)}},0,.08,-.28,s);return(a,o,l,c,h)=>{s.position.y=1+kn(a*5)*.106-.24*c+.13*l,s.rotation.set(-.37+.49*l,-.11*o,.14*o),r.rotation.z=a*1.4+3*c,r.scale.setScalar(.81+.22*c)}}let t=e(s=>{let{ball:r,spike:a,band:o,sweep:l,shape:c}=s;r(Ur,0,-.11,0,.59,.72,.5,.016),r(cp,0,.25,0,.71,.585,.52,.024),r(Fr,0,.28,.324,.47,.368,.26,.016),Br(s,.18,.345,.552,.118,.051,.025,Ml);for(let h of Qt){r(Fr,h*.31,-.72,.06,.29,.224,.38,.012),l(Ur,[[h*.37,.48,.08,.162,.14],[h*.61,.57,.09,.14,.12],[h*.75,.82,.05,.075,.066],[h*.67,1.01,.07,.002,.003]]);for(let f=0;f<3;f++)a(f===1?Ml:ao,h*(.15+f*.16),.55-.063*f,-.13,.168,.54-f*.06,.19,h*(.106+f*.12),-.17,.008);a(ao,h*.21,.09,.51,.066,.19,.046,h*.038,.12),a(Ml,h*.31,.12,.35,.18,-.49,.12,h*.17,.07)}o(Ur,0,-.45,0,.56,.08,.5),r(ci,0,.209,.566,.126,.076,.092)},0,1,0),i=Qt.map(s=>e(({ball:r,spike:a,band:o})=>{r(ao,0,0,0,.364,.373,.326,.016);for(let l=0;l<3;l++)a(cp,(l-1)*.128,.15,.02,.122,.423,.129,.14*s,-.163);o(Ur,0,-.28,.035,.34,.163,.29),r(Fr,0,-.54,.12,.32,.31,.369,.015);for(let l=0;l<3;l++)r(Ml,.154*(l-1),-.63,.398,.073,.121,.077)},s*.684,.22,.026,t));return(s,r,a,o)=>{t.position.y=1.016+ua(r)*.084-o*.126,t.rotation.x=.43*a-.19*o,i.forEach((l,c)=>l.rotation.set(-.33-r*Qt[c]*.51-2.38*o-1.53*a,0,Qt[c]*(.23+.6*o)))}}function D3(n,e){if(n==="thorn"){let s=e(a=>{let{shape:o,ball:l,spike:c}=a;o(6567249,0,0,0,[[-.37,.19,.14],[-.12,.429,.377],[.12,.42,.36],[.32,.2,.16]],9,.021);for(let h of Qt)l(k3,h*.358,.016,-.11,.117,.33,.263,0,-h*.27),c(nr,h*.092,-.135,.35,.034,-.13,.043,.005,.005),l(fa,.21*h,-.35,.064,.13,.135,.192);Br(a,.153,.01,.354,.091,.041,.034,wl),l(wl,0,-.17,.39,.041,.046,.045)}),r=e(({shape:a,spike:o,ball:l})=>{for(let c=0;c<7;c++){let h=O3*c/7;a(c%2?k3:9747254,0,.05,0,[[0,.11,.09,0,.18],[.1,.174,.18,0,.37],[.35,.012,.02,0,.64]],5,.013,0,0,h),o(wl,.24*kn(h),.1,.24*Or(h),.074,.29,.078,.12*kn(h),.12*Or(h))}l(Sl,0,.16,0,.27,.168,.28),o(Mi,0,.27,0,.17,.38,.17,0,-.14,.018)},0,.11,-.021,s);return(a,o,l,c,h)=>{s.position.y=.51+.18*ua(o)+.035*kn(a*5)-.126*c,s.rotation.set(-.22+.36*l,0,o*.22),r.rotation.y=a*.69+2.1*c,r.rotation.x=-.16+.38*o,s.scale.y=1-.2*c+.14*l}}let t=e(s=>{let{ball:r,spike:a,shape:o}=s;r(13712427,0,-.21,-.18,.33,.42,.57,.014),o(ao,0,.106,.213,[[-.335,.115,.194,0,.12],[-.047,.463,.36],[.206,.41,.35],[.323,.2,.27]],8,.018);for(let l of Qt){a(ss,l*.32,.234,.13,.187,.588,.195,.202*l,-.15,.016),a(fa,l*.33,.267,.236,.128,.381,.128,.131*l,-.1),a(nr,.283*l,.072,.322,.115,-.375,.141,.216*l,-.037),r(ss,l*.233,.215,.508,.055,.14,.034,0,.956*l);for(let c of[-1,1])r(fa,.192*l,-.617,.3*c-.041,.103,.26,.132)}Br(s,.186,.08,.555,.089,.034,.023,zr),r(ci,0,-.101,.563,.086,.046,.069),r(Mi,0,.313,.508,.07,.117,.041)},0,.9,0),i=e(({sweep:s,ball:r})=>{for(let a=-2;a<=2;a++){let o=a*.42,l=1.33-.116*ua(a);s(ss,[[0,0,-.17,.096,.095],[o*.51,.143,-.51,.165,.17],[o,.52,-.68,.226,.15],[o,l-.22,-.63,.124,.12]]),s(nr,[[o,l-.268,-.63,.132,.113],[o*1.05,l,-.56,.081,.081],[o*.89,l+.19,-.5,.002,.002]]),r(Mi,o,l-.22,-.6,.132,.062,.127)}},0,-.27,-.16,t);return(s,r,a,o)=>{t.position.y=.918+.092*ua(r)-.092*o,t.rotation.x=-.24+.57*a,i.rotation.set(.16*kn(5*s)-.27*o,0,.19*kn(4*s)),i.scale.x=.86+.25*o}}function N3(n,e){if(n==="cinder"){let s=e(a=>{let{ball:o,shape:l,spike:c}=a;o(Sl,0,0,0,.272,.263,.57,.019),o(fa,0,.12,.37,.45,.317,.358,.018);for(let h of Qt){o(ss,h*.393,.14,.27,.116,.227,.182);for(let f of Qt)o(fa,.281*h,-.161,.285*f,.213,.156,.134,.011,.42*h);c(Mi,.353*h,.17,.223,.069,.26,.073,.17*h,-.106),c(ss,.32*h,.065,.165,.094,.113,.098,.234*h,-.145)}Br(a,.195,.196,.644,.113,.074,.045,Mi);for(let h=0;h<4;h++){let f=.296-h*.21;l(ss,0,.258,f,[[0,.135,.11],[.126,.11,.073],[.306,.004,.006,0,-.141]],6,.01)}o(ci,0,.033,.68,.219,.027,.052),o(ss,0,.013,.69,.138,.018,.06)}),r=e(({sweep:a,spike:o,ball:l})=>{a(fa,[[0,0,0,.17,.17],[.043,.06,-.32,.112,.134],[.07,.33,-.52,.11,.103]]),l(ss,.08,.43,-.55,.194,.216,.19),o(Mi,.067,.43,-.5,.139,.478,.129,.138,-.126)},0,0,-.36,s);return(a,o,l,c)=>{s.position.y=.395+.102*ua(o)+.29*c,s.rotation.x=-.24-.39*c+.72*l,r.rotation.y=.68*kn(a*7)+.28*o}}let t=e(s=>{let{ball:r,shape:a,box:o,band:l}=s;a(Fr,0,0,0,[[-.76,.376,.32],[-.21,.64,.506],[.33,.71,.61],[.69,.428,.38]],8,.022);for(let c of Qt)o(fa,.32*c,-.717,0,.234,.166,.38,.015),l(li,.328*c,.602,-.233,.178,.323,.178,.01),l(ci,.328*c,.947,-.233,.189,.044,.182),l(ss,.328*c,.99,-.233,.139,.025,.137),r(Mi,c*.469,.139,.395,.094,.087,.092);l(li,0,-.358,0,.628,.054,.534),o(ci,0,.01,.509,.385,.304,.058);for(let c=-2;c<=2;c++)o(c%2?ss:Mi,.117*c,-.073,.574,.036,.138-.027*ua(c),.018);Br(s,.167,.316,.529,.133,.051,.023,Mi),l(li,0,.51,0,.639,.063,.54)}),i=Qt.map(s=>e(({band:r,ball:a,box:o})=>{a(li,0,0,0,.321,.298,.331,.013),r(fa,0,-.266,.016,.26,.245,.231),r(li,0,-.403,.105,.336,.169,.33,.015),r(ci,0,-.572,.104,.349,.052,.35),r(ss,0,-.626,.105,.224,.024,.214),r(Mi,0,-.647,.107,.126,.018,.122);for(let l=-1;l<=1;l++)o(ss,.129*l,-.41,.404,.031,.079,.035)},s*.728,.245,.048,t));return(s,r,a,o)=>{t.position.y=.944+.097*ua(r),t.rotation.z=.088*r,i.forEach((l,c)=>l.rotation.set(-.52-.42*r*Qt[c]-1.31*o-.86*a,Qt[c]*(.24+.31*o),.19*Qt[c]))}}function U3(n,e){if(n==="skull"){let s=e(a=>{let{shape:o,ball:l,box:c,spike:h}=a;o(nr,0,0,0,[[-.254,.283,.272],[-.073,.46,.375],[.213,.409,.356],[.332,.268,.223],[.369,.117,.098]],10,.02),Br(a,.187,.04,.345,.064,.084,.061,wl);for(let f of Qt)l(ci,f*.176,.05,.349,.141,.15,.079),l(wl,f*.17,.056,.408,.043,.09,.037),h(li,f*.329,.14,.038,.133,.384,.129,f*.225,-.077,.01),h(nr,f*.19,-.189,.254,.053,-.265,.059,-f*.01,.061);l(ci,0,-.116,.346,.061,.058,.039);for(let f=-1;f<=1;f++)c(nr,.093*f,-.271,.212,.032,.059,.076);c(li,0,.316,.163,.051,.065,.24)}),r=e(({ball:a,band:o,sweep:l})=>{for(let c=0;c<4;c++)o(c%2?Fr:li,.019*c,-.108*c,0,.075,.047,.085);l(11651050,[[.06,-.37,0,.062,.056],[.129,-.538,.116,.073,.06],[.036,-.652,.187,.072,.074],[-.132,-.612,.199,.054,.079],[-.192,-.455,.18,.004,.004]]),a(wl,.05,-.382,.041,.087,.087,.091)},0,-.295,-.018,s);return(a,o,l,c)=>{s.position.y=1.11+.145*kn(a*4.6)+.29*c,s.rotation.set(-.47+.57*l,0,o*.14),r.rotation.x=-.434-.29*Or(6*a)+.86*c-1.2*l,r.scale.y=.81+1.61*l}}let t=e(s=>{let{ball:r,shape:a,band:o,box:l,spike:c}=s;a(8925768,0,0,0,[[-.803,.571,.47],[-.25,.381,.35],[.225,.535,.41]],7,.018),a(Fr,0,.38,0,[[-.27,.41,.35],[.19,.489,.429],[.465,.31,.257],[.528,.11,.08]],8,.019),o(li,0,.58,0,.526,.056,.464),l(ci,0,.47,.365,.302,.082,.049),Br(s,.151,.464,.416,.097,.037,.02,zr);for(let h of Qt)c(li,h*.296,.688,.016,.13,.423,.132,h*.193,-.069),r(Fr,h*.282,-.79,.066,.208,.168,.301),r(li,h*.528,.152,0,.258,.255,.276,.014);o(li,0,-.176,0,.478,.052,.443)}),i=e(({shape:s,box:r,band:a,ball:o})=>{for(let l=-1;l<=1;l+=2){s(li,l*.35,0,0,[[-.61,.052,.067],[-.31,.358,.101],[.371,.365,.095],[.628,.147,.068]],4,.016),r(Fr,.345*l,.048,.088,.205,.361,.026);for(let c=-1;c<=1;c++)r(ci,.34*l+.109*c,.082,.118,.028,.257,.014)}r(Mi,0,.014,.113,.116,.164,.047),o(ci,0,.046,.16,.051,.057,.03),r(ci,0,-.018,.161,.021,.056,.025)},0,-.19,.468,t);return(s,r,a,o)=>{t.position.y=1+.069*ua(r),t.rotation.y=.106*r,i.position.y=-.186+.144*o,i.position.z=.484+.133*o+.47*a,i.scale.x=.93+.53*o}}function VS(n,e){let t=e(s=>{let{ball:r,shape:a,box:o,band:l}=s;a(11651050,0,0,0,[[-.16,.056,.23],[-.068,.246,.557],[.083,.246,.54],[.149,.115,.281]],6,.016),r(B3,0,.129,.023,.188,.139,.263,.01),r(xu,0,.186,.131,.114,.082,.119),l(Ur,0,-.031,.079,.309,.044,.209),o(zr,0,.028,.514,.127,.03,.041)}),i=Qt.map(s=>e(({shape:r,ball:a,box:o,spike:l})=>{r(Ur,0,0,0,[[-.066,.103,.14,.29*s,-.304],[-.009,.346,.481,.254*s,-.18],[.068,.144,.27,.331*s,-.239]],5,.012),l(11651050,s*.294,.052,-.303,.092,.391,.232,.152*s,-.374,.008),o(Fr,s*.194,-.01,-.336,.106,.1,.342,.012),a(xu,s*.194,-.013,-.692,.089,.087,.213),o(Ml,s*.32,.048,-.087,.028,.026,.264,0,0,0,.54*s)},s*.116,0,.053,t));return(s,r,a,o)=>{t.position.y=.83+.082*kn(s*4)+o*.33-.39*a,t.rotation.set(.126+.45*a,0,.34*r),i.forEach((l,c)=>l.rotation.z=Qt[c]*(.12+.636*o+.1*Or(s*3)))}}function F3(n,e){if(n==="page"){let s=e(a=>{let{box:o,ball:l,spike:c}=a;o(Sl,0,.064,.048,.087,.143,.393,.018),l(ci,0,.137,.24,.223,.212,.234,.009),Br(a,.093,.186,.437,.052,.024,.026,zr);for(let h of Qt)c(nr,.067*h,.111,.435,.033,-.167,.038,.004,.025);o(Mi,0,.232,-.286,.067,.034,.095)}),r=Qt.map(a=>e(({box:o,shape:l})=>{o(8134981,.33*a,0,0,.36,.047,.424,.019),o(Mi,.594*a,-.05,0,.047,.041,.397);for(let c=0;c<3;c++)o(c===2?nr:14195037,(.286+c*.01)*a,.063+.042*c,0,.286,.024,.395,0,a*c*.12);for(let c=0;c<4;c++)o(c?li:Sl,.31*a,.227,-.25+c*.095,.172,.016,.016,0,a*.24);l(nr,0,0,0,[[.061,.068,.15,.52*a,0],[.34,.081,.105,.63*a,-.09],[.57,.001,.002,.79*a,-.173]],4)},0,0,0,s));return(a,o,l,c)=>{s.position.y=.835+.114*kn(a*7)+.34*c-.224*l,s.rotation.x=-.219+.52*l,r.forEach((h,f)=>h.rotation.z=Qt[f]*(.17+.45*kn(a*9)+c*.82-.56*l))}}let t=e(s=>{let{shape:r,band:a,ball:o,sweep:l}=s;r(3742020,0,.13,0,[[-.978,.073,.053,0,-.53],[-.642,.247,.181,0,-.14],[-.279,.319,.334],[.046,.584,.417],[.34,.284,.234]],8,.017),o(ci,0,.42,.16,.391,.39,.328,.013),Br(s,.136,.434,.462,.085,.046,.038,zr),a(li,0,.155,0,.514,.05,.44),r(Sl,0,.67,0,[[-.034,.771,.601],[.051,.857,.663],[.184,.524,.425],[.439,.084,.091,0,-.15]],12,.019),a(Mi,0,.779,0,.717,.023,.573),o(zr,0,1.115,-.155,.078,.092,.078);for(let c of Qt)l(7938177,[[.23*c,.09,.04,.163,.14],[.49*c,-.14,-.06,.158,.108],[.516*c,-.46,-.16,.123,.081],[.721*c,-.826,-.25,.004,.003]])}),i=e(({box:s,ball:r})=>{for(let a=0;a<5;a++){let o=a*O3/5,l=kn(o)*.756,c=Or(o)*.756,h=kn(a*15)*.186;s(nr,l,h,c,.128,.239,.018,.01,-.23,-.232,o);for(let f=-1;f<=1;f++)s(Sl,l+kn(o)*.022,h+f*.082,c+Or(o)*.022,.069,.017,.016,0,-.23,-.22,o);r(zr,l*.93,h+.34,c*.93,.052,.053,.057)}},0,-.223,0,t);return(s,r,a,o)=>{t.position.y=1.07+.089*kn(4*s)+.19*o,t.rotation.z=.16*r+.11*Or(2*s),i.rotation.y=s*1.6+o*3,i.scale.setScalar(.94+.43*o-.18*a)}}var HS={thorn:D3,kitsune:D3,sprite:L3,yeti:L3,cinder:N3,smelter:N3,skull:U3,jailer:U3,comet:VS,page:F3,wraith:F3,drone:gu,tram:gu,magnet:gu};function V3(n){let e=new at,t=[];function i(a,o=0,l=0,c=0,h=e){let f=ot(h,"native-"+n+"-"+t.length,a,o,l,c);return t.push(f),f}let s=HS[n](n,i),r=bi;return e.pose=({t:a=0,move:o=0,run:l=0,attack:c=0,wind:h=0,hit:f=0}={})=>{let u=f>.48?so:h>.63?G3:bi;if(u!==r){for(let d of t)d.material=u;r=u}s(a,o*kn(l),GS(c*4,(1-c)*2.2),h,o)},e.pose(),e}var{sin:ir,cos:Tl,PI:WS,min:qS,max:XS}=Math,hp=WS*2;function rh(n,e,t,i,s=2,r=1){let a=n.ctx;if(a.beginPath(),e.len){let o=ir(e.a),l=Tl(e.a);for(let c=0;c<4;c++){let h=(c===1||c===2?1:-1)*e.r,f=c<2?0:e.len*r,u=e.x+o*f+l*h,d=e.z+l*f-o*h;a[c?"lineTo":"moveTo"](n.X(u,d),n.Y(d))}a.closePath()}else{let o=n.s*n.factor(e.z),l=o*(e.hole+(e.r-e.hole)*r);a.ellipse(n.X(e.x,e.z),n.Y(e.z),l,l*n.sin,0,0,hp),e.hole&&(a.moveTo(n.X(e.x,e.z)+o*e.hole,n.Y(e.z)),a.ellipse(n.X(e.x,e.z),n.Y(e.z),o*e.hole,o*e.hole*n.sin,0,0,hp,!0))}i&&(a.fillStyle=i,a.fill("evenodd")),s&&(a.lineWidth=s,a.strokeStyle=t,a.stroke())}function YS(n,e,t){let i=ir(e.a),s=Tl(e.a);for(let r=1;r<e.len;r+=1.95){let a=e.x+i*r,o=e.z+s*r;for(let l of[-1,1]){let c=a+l*s*e.r*.42-.36*i,h=o-l*i*e.r*.42-.36*s;n.line(n.X(a,o),n.Y(o),n.X(c,h),n.Y(h),t,2)}}}function H3(n,e){let t=n.ctx;for(let i of e)if(i.hp>0){let s=(i.y||0)+(i.mech?1.83:1.19),r=n.X(i.x,i.z,s),a=n.Y(i.z,s),o=n.s*n.factor(i.z,s)*(i.mech?.52:.39);t.beginPath(),t.rect(-1,-1,n.w+2,n.h+2),t.moveTo(r+o,a),t.ellipse(r,a,o,o*1.22,0,0,hp),t.clip("evenodd")}}function W3(n,e,t,i){n.ctx.save(),H3(n,i);let s=XS(.001,1-e.wind/e.duration);for(let r of e.tell)rh(n,r,"#d41544","#fe11262e",e.wind<.27?3:2.2),rh(n,r,e.wind<.27?"#fffbd7":"#ffb995","#ff293120",1.5,s),r.len?YS(n,r,e.wind<.25?"#ffe9b4":"#db304e"):t(r,r.r,"#ff4561");n.ctx.restore(),e.guard&&n.text("KICK",n.X(e.x,e.z),n.Y(e.z,2.48),16,"#9ff9ff")}function q3(n,e,t){let i="#"+e.color.toString(16).padStart(6,"0");for(let s of e.shapes)if(rh(n,s,i,i+"26",n.reduce?2:3),s.len){let r=s.x+ir(s.a)*s.len,a=s.z+Tl(s.a)*s.len,o=n.s*s.r*(n.reduce?.12:.32*(1-t));n.line(n.X(s.x,s.z),n.Y(s.z),n.X(r,a),n.Y(a),i+"bb",o),n.line(n.X(s.x,s.z),n.Y(s.z),n.X(r,a),n.Y(a),"#fffadc",1.8)}else rh(n,s,"#fffad9","",2,n.reduce?.89:.47+.53*t)}function X3(n,e){let t=n.ctx;if(e.tracks.length){t.save(),H3(n,e.players);for(let i of e.tracks){t.globalAlpha=qS(.92,i.left*2.5+.19);let s=i.kind==="ice",r=i.kind==="ink",a=s?"#9efaff":r?"#c798ff":"#ff7542";rh(n,i,a,s?"#0c9fed52":r?"#1c0043aa":"#ff331176",1.6);for(let o=0;o<(s?9:6);o++){let l=(i.a||0)+o*2.41,c=i.r*(.52+ir(o*3.54)*.33),h=i.len?i.x+ir(i.a)*i.len*(o+.5)/9+Tl(i.a)*c*ir(o*19):i.x+ir(l)*c,f=i.len?i.z+Tl(i.a)*i.len*(o+.5)/9-ir(i.a)*c*ir(o*19):i.z+Tl(l)*c,u=n.X(h,f),d=n.Y(f),p=n.s*(n.reduce?.14:.14+.036*ir(e.t*7+o));n.line(u-p,d+.38*p,u+p,d-.38*p,s?"#dbffff":r?a:"#ffe07c",1.8),r||n.line(u-.46*p,d-.94*p,u+.46*p,d+.94*p,a,1.6)}}t.restore()}}var{sin:ws,cos:oo,PI:pa}=Math,da=16166721,sr=2634834,fp=1379628,jS=16725796,vu=11625767,lo=5439471,ah=4354534;function Y3(n){let e=new at,t=n==="admiral",i=t?lo:16747540,s=t?ah:vu,r=ot(e,n+"-hull",({shape:l,box:c,ball:h,spike:f,band:u,sweep:d})=>{l(sr,0,0,0,[[-1.11,.6,.52],[-.7,.51,.38],[-.3,.43,.36],[.33,.96,.52],[.63,.89,.46],[.8,.41,.32]],10,.05);for(let p of[-1,1]){d(s,[[.95*p,.56,.21,.19,.29],[.61*p,.24,.39,.22,.22],[.21*p,.03,.48,.12,.18]]),d(da,[[.85*p,.58,.42,.09,.1],[.6*p,.32,.58,.09,.08],[.18*p,.1,.57,.08,.08]]),d(t?ah:10426419,[[p*.63,.52,-.39,.32,.15],[p*.82,-.22,-.48,.32,.27],[p*1.12,-1.09,-.69,.43,.22],[p*1.39,-1.62,-.85,.02,.02]]);for(let x=0;x<4;x++)c(s,p*(.29+x*.05),-.24-x*.16,.315,.28,.075,.13,.018,.22*p)}h(da,0,.12,.58,.29,.32,.16,.03),h(i,0,.14,.7,.18,.24,.11),l(fp,0,.72,0,[[0,.38,.34],[.26,.52,.48],[.82,.41,.38],[.97,.14,.18]],10,.03);for(let p of[-1,1]){c(i,p*.19,1.18,.463,.148,.054,.05,0,p*.27),c(da,p*.25,1.32,.422,.27,.057,.09,.02,p*.29);for(let x=0;x<2;x++)c(sr,p*(.096+x*.13),.96,.46,.042,.15,.06,.013,0,-.2)}if(t){l(ah,0,1.43,0,[[-.1,.48,.4],[.1,1.16,.64],[.34,.72,.43],[.38,.23,.28]],7,.027),u(da,0,1.52,0,1.14,.042,.67,.014,0,0,0,7),c(i,0,1.67,.61,.13,.13,.09,.023,pa/4);for(let p of[-1,1])for(let x=0;x<3;x++){let m=p*(1.03+.29*x);c(sr,m,.57-x*.34,-.6,.205,.98,.16,.035,-p*.43),c(lo,m+p*.15,.94-x*.34,-.43,.051,.47,.036,0,-p*.43),f(16721786,m-p*.25,-.2-x*.34,-.6,.12,-.61,.14,-p*.1,0)}}else{for(let p=0;p<8;p++){let x=p*pa/4;f(da,.46*ws(x),1.46,.38*oo(x),.15,.32+.4*(p%2),.14,.23*ws(x),.21*oo(x),.02)}for(let p=0;p<7;p++){let x=p*pa/3;f(p%2?16728609:16756770,.23*ws(x),1.47,.22*oo(x),.12,.85-p*.08,.15,.18,0)}}}),a=[-1,1].map(l=>{let c=ot(r,n+"-arm"+l,({shape:f,spike:u,box:d,ball:p,band:x})=>{f(s,0,0,0,[[-1,.27,.31],[-.66,.39,.32],[-.29,.23,.26],[-.14,.56,.51],[.27,.48,.47],[.51,.19,.22]],8,.038),x(da,0,-.12,0,.58,.06,.56,.02);for(let m=-1;m<2;m++)u(t?lo:sr,.22*l,.26,m*.28,.15,.5,.16,.28*l,.2*m,.016);p(sr,0,-1.07,.17,.39,.31,.39,.036);for(let m=-1;m<2;m++)d(s,m*.18,-1.11,.45,.09,.13,.11,.012);if(t)x(sr,0,-1.04,.68,.28,.38,.28,.036,0,pa/2),x(i,0,-1.04,1.07,.18,.023,.18,.01,0,pa/2);else{for(let m=0;m<6;m++)d(da,.44*l,-.33+m*.134,.52,.063,.08,.067,.014,.29*l);d(sr,.45*l,.44,.54,.29,.48,.17,.04);for(let m of[-1,1])d(vu,.45*l,.44+m*.31,.54,.31,.063,.19,.01);d(i,.45*l,.44,.72,.115,.115,.02,0,.78)}},l*1.02,.4,0),h=ot(r,n+"-leg"+l,({box:f,band:u,spike:d})=>{u(sr,0,-.35,0,.25,.48,.32,.035),u(s,0,-.49,0,.32,.19,.37,.025),f(sr,0,-.88,.12,.31,.23,.43,.029),f(i,0,-.81,.54,.21,.03,.03),t&&d(lo,0,-1.07,.06,.17,-.48,.23,0,0)},l*.39,-.78,0);return{s:l,arm:c,leg:h}}),o=ot(r,n+"-seal",({box:l,ball:c})=>{for(let h=0;h<22;h++){let f=2*pa*h/22;t?l(h%3?ah:lo,1.88*ws(f),1.88*oo(f),0,.22,.045,.09,.01,-f):l(h%2?da:vu,1.48*ws(f),1.49*oo(f),0,.175,.085,.081,.016,-f),h%2===0&&c(i,(t?1.88:1.49)*ws(f),(t?1.88:1.49)*oo(f),.07,.068,.06,.072)}},0,.62,-.72);return e.pose=({t:l,move:c,run:h,attack:f,hit:u,wind:d,phase:p})=>{let x=ws(h)*c,m=ws(pa*f);r.position.y=t?2.48+.14*ws(l*3):1.91+.12*Math.abs(x),r.rotation.x=.21*m-.19*d,o.rotation.z=l*(p?.82:.3),o.scale.setScalar(1+.17*d);for(let{arm:y,leg:_,s:b}of a)y.rotation.x=-b*x*.42-2.14*d-.84*m-.22,y.rotation.z=b*(.19+.44*d),_.rotation.x=b*x*.67+(t?.31:0);let g=u>.55?so:bi;r.material!==g&&e.traverse(y=>{y.isMesh&&(y.material=g)})},e}function j3(n){let e=new at,t=n?"jet":"trap";ot(e,t+"-rim",({band:s,box:r})=>{s(fp,0,.06,0,1.54,.052,1.54,0,0,0,0,12),s(n?ah:vu,0,.11,0,1.43,.02,1.43,0,0,0,0,12),s(sr,0,.14,0,1.29,.015,1.29,0,0,0,0,12);for(let a=0;a<12;a++){let o=a*pa/6;r(n?lo:jS,1.36*ws(o),.155,1.36*oo(o),.19,.02,.071,0,0,0,o)}if(!n)for(let a=-2;a<3;a++)r(fp,a*.4,.177,0,.12,.027,a%2?.87:.76)});let i=ot(e,t+"-core",({band:s,box:r,spike:a})=>{if(n)for(let o=-1;o<=1;o++)for(let l of[-1,1])r(lo,l*.29,0,o*.51,.34,.05,.09,0,0,0,-l*.46);else for(let o=-2;o<=2;o++)for(let l=-1;l<=1;l++)a(16313563,o*.4,0,l*.56,.125,1.01,.135,0,0,.008)});return e.pose=({t:s,cool:r,pulse:a})=>{i.position.y=n?.25+.05*ws(s*5):.18,n?i.rotation.y=s*.76:i.scale.y=r>2.83?Math.min(1,(r-2.83)*6):a?.14:.015},e}var yu=7,ZS=.052;function Z3(n){return new _t({name:"Local motion exposure",transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{rim:{value:new Ne(n)}},vertexShader:`
   uniform vec3 rim;
   varying vec4 exposureSample;
   void main(){
     float age=(float(gl_InstanceID)+.5)/7.;
     mat4 viewPose=viewMatrix*instanceMatrix;
     vec3 n=normalize(mat3(viewPose)*normal);
     float edge=pow(1.-abs(n.z),2.);
     vec3 ink=mix(color,rim,.42+.42*edge);
     exposureSample=vec4(ink,(1.-age)*(.135+.092*edge));
     gl_Position=projectionMatrix*viewPose*vec4(position,1.);
   }`,fragmentShader:`
   varying vec4 exposureSample;
   void main(){
     gl_FragColor=exposureSample;
     #include <colorspace_fragment>
   }`})}function $3(n){let e=new Map,t=[Z3(16747298),Z3(1108735)],i=new N,s=new N,r=new N,a=new je,o=0;function l(u=!1){o++;for(let d of e.values())d.mesh.visible=!1,u&&(d.valid=0)}function c(u,d,p,x,m,g){let y=e.get(u);if(!y){let k=new bn(u.geometry,t[x.hero],yu);k.instanceMatrix.setUsage(Ji),k.frustumCulled=k.visible=!1,n.add(k),y={mesh:k,key:d,part:p,head:0,valid:0,poses:Array.from({length:6},()=>({m:new je,t:0}))},e.set(u,y)}(y.frame!==o-1||y.hero!==x.hero)&&(y.valid=0),y.frame=o,y.hero=x.hero;let _=y.head,b=y.poses;if(y.valid&&m===b[_].t)return;y.valid&&m-b[_].t>.09&&(y.valid=0),_=y.head=(_+1)%b.length;let w=b[_];if(w.t=m,w.m.copy(u.matrixWorld),y.valid=Math.min(b.length,y.valid+1),!g||y.valid<2)return;let M=k=>b[(_+b.length-k)%b.length],v=Math.min(ZS,m-M(y.valid-1).t);if(v<=0)return;let S=p==="body"?.18:p==="fist"&&x.mech?-.74:-.3;i.set(0,S,0).applyMatrix4(w.m),s.set(0,S,0).applyMatrix4(M(1).m);let T=m-M(1).t,A=r.subVectors(i,s).length()/T;if(A<(x.dodging?7:3.6)||A>72)return;y.speed=A;let C=Math.min(v,(x.dodging?1.14:.86)/A),I=1;for(let k=0;k<yu;k++){let L=m-(k+.5)*C/yu;for(;I<y.valid-1&&M(I).t>L;)I++;let D=M(I-1),O=M(I),z=(D.t-L)/(D.t-O.t);for(let Z=0;Z<16;Z++)a.elements[Z]=D.m.elements[Z]*(1-z)+O.m.elements[Z]*z;y.mesh.setMatrixAt(k,a)}y.mesh.instanceMatrix.needsUpdate=!0,y.mesh.visible=!0,y.exposure=C}function h(u,d,p){if(d.hp<=0)return;let{body:x,arms:m,legs:g}=u.motionRig;u.updateMatrixWorld(!0);let y=d.dodging>0,_=d.kind==="kick"||d.kind==="spin",b=d.atk>0&&d.atk/d.length>.33;c(x,d.i,"body",d,p,y);for(let w=0;w<2;w++)c(m[w].fist,d.i,"fist",d,p,y||b&&!_&&w===(d.kind==="cross"?0:1));c(g[1].foot,d.i,"foot",d,p,y||b&&_)}function f(){return[...e.values()].filter(u=>u.mesh.visible).map(u=>({player:u.key,part:u.part,speed:u.speed,shutter:u.exposure,taps:yu}))}return{begin:l,sample:h,inspect:f}}var{sin:ga,cos:_u,PI:Al,max:$S,min:up}=Math,co=Object.freeze({casings:22,fragments:74,debris:78,marks:84}),ma=1/120;function KS(){let i=[[0,-.239,15644267],[.043,-.239,4595754],[.058,-.234,16164656],[.124,-.234,16772508],[.134,-.221,16772508],[.134,-.181,4595754],[.101,-.171,4595754],[.101,-.137,16772508],[.119,-.126,16164656],[.108,.151,11820570],[.103,.194,16772508],[.105,.229,16772508],[.077,.229,6894109],[.073,.172,4595754],[0,.172,4595754]],s=[],r=[],a=[],o=new Ne,l=10;for(let h=0;h<i.length-1;h++){o.setHex(i[h][2]);for(let f=0;f<l;f++){let u=f*Al*2/l,d=s.length/3,p=f+1===l?d-2*f:d+2;for(let x=h;x<h+2;x++)s.push(i[x][0]*ga(u),i[x][1],i[x][0]*_u(u)),r.push(o.r,o.g,o.b);i[h][0]&&a.push(d,p,d+1),i[h+1][0]&&a.push(p,p+1,d+1)}}let c=new Pt;return c.setAttribute("position",new $e(s,3)),c.setAttribute("color",new $e(r,3)),c.setIndex(a),c.computeVertexNormals(),c}function K3(n){let e=new je,t=new _n,i=new Yt,s=new N,r=new N;function a(C,I,k){let L=new bn(C,I,k);return L.frustumCulled=!1,L.count=0,L.instanceMatrix.setUsage(Ji),n.add(L),L}let o=a(KS(),new Oc({vertexColors:!0,emissive:3018241,specular:16768903,shininess:27}),co.casings),l=a(new Cc(.28),new jn,co.fragments),c=a(new Fn(1,1).rotateX(-Al*.5),new Ki({transparent:!0,depthWrite:!1,color:721956,opacity:.34}),100),h=a(new hl(.09),new Ki({transparent:!0,depthWrite:!1,opacity:.79}),130),f=a(new hl(.035),new Ki({transparent:!0,depthWrite:!1,blending:Ir}),65),u=[],d=[],p={tank:[16735284,4991305,16758835],wall:[10905938,6377844,13014903],crate:[14981445,10175782,9453091]},x=0,m=0,g=2428257018,y=0;function _(){return g=Math.imul(g,1664525)+1013904223>>>0,g/4294967296}function b(C){u[C].casing&&y--,u.splice(C,1)}function w(){let C={counts:{casings:y,fragments:u.length-y,marks:d.length},limits:co,casings:[],fragments:[]};for(let I=u.length-1;I>=0;I--){let k=u[I],L=k.casing?C.casings:C.fragments;if(L.length<6){let{id:D,x:O,y:z,z:Z,dx:V,dy:$,dz:q,spin:te,rate:Y,bounce:U,resting:X,life:j}=k;L.push(Object.freeze({id:D,x:O,y:z,z:Z,dx:V,dy:$,dz:q,spin:te,rate:Y,bounce:U,resting:X,life:j}))}}return Object.freeze(C.counts),Object.freeze(C.casings),Object.freeze(C.fragments),Object.freeze(C)}function M(C,I,k){if(k)return;let L=C==="swing"&&!!I.m;if(C==="drop"||C==="break"||C==="super"||C==="slam"){let z=C==="super"?11:5;for(let Z=0;Z<z;Z++){let V=Z/z*Al*2+ga(Z*3.8)*.28,$=.6+_()*.9;d.length>=co.marks&&d.shift(),d.push({x:I.x+$*ga(V),z:I.z+$*_u(V),angle:V,r:$,t:1.56})}}if(!L&&C!=="break"&&C!=="mech"&&C!=="drop")return;let D=L?2:C==="mech"?6:I.big?18:9,O=p[I.kind]||p.wall;for(let z=0;z<D;z++){(L?y>=co.casings:u.length-y>=co.fragments)?b(u.findIndex($=>$.casing===L)):u.length>=co.debris&&b(0),L&&y++;let Z=L?(I.a||0)+1.41+z*.68+_()*.23:2*Al*z/D+_()*.45,V=L?3.4+_()*3.6:2.6+_()*5.8;u.push({id:++m,x:I.x,z:I.z,y:L?1.77:.65,dx:V*ga(Z),dz:V*_u(Z),dy:3+_()*5,spin:_()*Al,rate:(z%2?-1:1)*(L?15+_()*11:_()*21+5),yaw:Z,life:L?2.32:1.48,size:.48+_()*.65,bounce:0,resting:!1,pending:0,casing:L,color:O[z%3]})}}function v(C,I,k){C.pending+=k;let L=C.casing?.125:.149;for(;C.pending>=ma-1e-9&&!C.resting;){C.pending-=ma;let D=C.x,O=C.z;C.x+=C.dx*ma,C.z+=C.dz*ma,C.y+=(C.dy-10*ma)*ma,C.dy-=20*ma,C.spin+=C.rate*ma;let z=C.y<1.9&&I.wallAt(C.x,C.z);z&&(z.horiz!==!1&&(C.x=D,C.dx*=-.54),z.horiz!==!0&&(C.z=O,C.dz*=-.54)),C.dy<0&&C.y<=L&&I.sample(C.x,C.z)>0&&(C.y=L,C.bounce++,C.bounce>=4||-C.dy<2.05?(C.dx=C.dy=C.dz=C.rate=0,C.resting=!0):(C.dy*=-.49,C.dx*=.64,C.dz*=.64,C.rate*=.66))}}let S=new Ne;function T(C,I,k,L,D,O,z,Z,V,$,q){let te=C.count;te>=C.instanceMatrix.count||(i.setFromEuler(t.set(D,O,z)),e.compose(s.set(I,k,L),i,r.set(Z,V,$)),C.setMatrixAt(te,e),q&&C.setColorAt(te,S.setHex(q)),C.count++)}function A(C,I,k,L,D){if(o.count=l.count=c.count=h.count=f.count=0,!C||D){u.length=d.length=y=0;return}x+=I;for(let $=u.length-1;$>=0;$--){let q=u[$];if((q.life-=I)<=0||q.y<-4){b($);continue}q.resting||v(q,C.nav,I);let te=up(1,q.life*3.6);if(q.casing){let Y=Al*.5+ga(q.spin)*up(1.42,$S(0,q.y-.125)*4.6);T(o,q.x,q.y,q.z,0,q.yaw+.43*q.spin,Y,te,te,te)}else T(l,q.x,q.y,q.z,q.spin,q.x,q.spin*.38,te*q.size,.63*te,te*q.size,q.color);q.bounce&&T(c,q.x,.036,q.z,0,q.z,0,.31*te,1,.14*te)}for(let $=d.length-1;$>=0;$--){let q=d[$];if((q.t-=I)<0){d.splice($,1);continue}C.nav.sample(q.x,q.z)>.3&&T(c,q.x,.022,q.z,0,q.angle,0,.036*up(q.t,1),1,q.r*1.12)}let O=C.b,z=x,Z=O===2,V=C.nav.snowCenter&&Math.hypot(C.nav.snowCenter.x-k,C.nav.snowCenter.z-L)<23;for(let $=0;$<(Z?118:69);$++){let q=11-((z*(Z?15:O===3?-1.7:.79)+$*1.9)%11+11)%11,te=k+($*5.137-k+q*(Z?.2:.65)+ga(z+$)*.52+510)%30-15,Y=L+($*11.21-L+.66*ga($+q*.8)+520)%27-13.5;if(!V&&(T(h,te,q,Y,Z?0:$+z,Z?0:$,Z?-.18:z*2+$,Z?.095:.58,Z?2.83:1,Z?.1:.24,[0,16756679,8901631,16751940,12882687,16762727,8120063][O]),$<49&&!Z)){let U=1+.79*ga(z*2.9+$);T(f,te,.72+.61*_u(z+$),Y,0,z,0,U,U,U,O===3?16746799:O===4?5433087:16770160)}}for(let $ of[l,o,c,h,f])$.visible=!!$.count,$.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0)}return{step:A,signal:M,inspect:w}}var{PI:Si,cos:lh,sin:ho}=Math,Ts=[-1,1],xa=3884900,va=1512234;var dp=13202220,oh=16764485,J3=16772470,ex=13655076,Q3=12003175,JS=9167317,bu=8273712,ch=8537390,QS=1025439,pp=[4608880,4212324,6510456,5264760,6182514];function e6(n){ot(n,"barricade",({box:t,shape:i,band:s,sweep:r,spike:a})=>{let o=311,l=()=>((o=o*16807%2147483647)-1)/2147483646;t(va,0,.741,0,4.225,.719,.46,.012);for(let c=0;c<2;c++){let h=c?8:7,f=8.55/h;for(let u=0;u<h;u++){let d=f*(u-(h-1)/2),p=f*.722,x=c?.784+l()*.419:.971,m=c?.884:.016,g=.719+l()*.074,y=pp[Math.floor(l()*pp.length)];if(i(y,d,m,0,[[0,p*.83,g*.78],[.079,p*.991,g],[x*.78,p,g-.018],[x-.108,p*.954,g*.96],[x,p*.769,g*.78,(l()-.5)*.135]],4,.012,(l()-.5)*.103,0,(l()-.5)*.088),c)for(let _=0;_<4;_++){let b=d+(l()-.5)*f*.76,w=.266*l(),M=.08+l()*.219;if(i(_===0?10733141:5736272,b,m+x-.076,w,[[0,M,M],[.101,M*.92,M*.8],[.163,M*.34,M*.47]],6),_===0)for(let v of Ts)a(8632133,b+v*.085,m+x+.023,w,.071,.18+.182*l(),.073,v*.147,l()*.172)}}}for(let c of Ts){for(let h=0;h<14;h++){let f=(l()-.5)*8.28,u=c*(.476+l()*.236),d=.119+l()*.256;i(pp[h%5],f,0,u,[[0,d,d*.83],[d*.67,d*.81,d*.68],[d,d*.43,d*.52,.052]],5,0,0,0,l())}for(let h of Ts){let f=h*3.534;t(bu,f,1,c*.581,.252,1.026,.11,.019,-h*.091),t(ch,f,1,c*.682,.179,1.018,.031,0,-h*.091),t(bu,h*2.82,.934,c*.638,.147,1.172,.092,.011,-h*.663),t(ch,h*2.82,.934,c*.729,.107,1.161,.029,0,-h*.663);for(let u=0;u<3;u++){let d=.242+.744*u;t(dp,f+h*(d-1)*.09,d,c*.737,.272,.097,.051,.009);for(let p of Ts)s(oh,f+p*.148+h*(d-1)*.09,d,c*.796,.045,.022,.044,0,0,Si/2,0,6)}for(let u=0;u<3;u++)t(oh,h*(3.193+.06*u),1.454+.072*u,c*.771,.24,.031,.037,0,h*(u===1?.54:-.414))}for(let h of Ts){let f=(u,d)=>{for(let p of[1.84,1,.36]){let x=u.map(([m,g,y])=>[m*h,g,c*(p>1?.604:p===1?.654:.687),y*p*d,.024]);r(p>1?va:p===1?ex:J3,x,[0,0,1],6,1)}};f([[.392,1.067,.087],[.937,1.261,.043],[1.192,.911,.085],[1.762,1.126,.039],[2.023,.685,.052],[2.511,.564,.004]],1),f([[1.196,.915,.058],[1.405,.583,.039],[1.303,.414,.022],[1.692,.183,.006]],.83),f([[1.763,1.112,.053],[1.653,1.381,.028],[1.95,1.736,.007]],.92)}s(va,0,1.061,c*.668,.839,.101,.839,.015,0,Si/2),s(dp,0,1.061,c*.778,.742,.056,.742,0,0,Si/2),s(xa,0,1.061,c*.844,.607,.049,.607,0,0,Si/2);for(let h=0;h<8;h++){let f=h*Si/4;t(oh,ho(f)*.693,1.061+lh(f)*.693,c*.849,.076,.088,.027,0,-f)}t(oh,0,1.061,c*.907,.361,.361,.039,.013,.785),t(va,0,1.061,c*.949,.293,.293,.021,0,.785)}for(let c of Ts)t(bu,c*3.631,2.017,0,.26,.071,.706,.009),t(dp,c*3.631,2.094,0,.094,.037,.74),s(oh,c*3.631,2.143,0,.061,.013,.061)});let e=ot(n,"fault",({sweep:t})=>{for(let i of Ts)t(J3,[[.217,.427,i*1,.017,.021],[-.149,.007,i*1,.109,.023],[.102,-.023,i*1,.086,.021],[-.211,-.434,i*1,.011,.018]],void 0,5,1)},0,1.061,0);return t=>{e.scale.setScalar(1+.019*ho(5*t)),e.scale.z=1}}function t6(n){ot(n,"volatile",({band:s,box:r,shape:a})=>{a(10294365,0,.692,0,[[-.61,.394,.394],[-.48,.475,.475],[.487,.475,.475],[.611,.372,.372]],16,.012);for(let o of Ts){let l=.691+.507*o;s(va,0,l,0,.552,.098,.552,.012,0,0,0,16),s(ex,0,l,0,.557,.044,.557,0,0,0,0,16),s(xa,0,l+.122*o,0,.494,.062,.494,.006,0,0,0,12),s(9524024,0,l-.129*o,0,.489,.023,.489,0,0,0,0,16);for(let c=0;c<12;c++){let h=c*Si/6;r(va,.546*ho(h),l,.546*lh(h),.039,.053,.013,0,.49,0,h)}}for(let o=0;o<4;o++){let l=o*Si/2,c=ho(l),h=lh(l),f=ho(l+Si/4),u=lh(l+Si/4);r(xa,.471*f,.692,.471*u,.078,.424,.049,.008,0,0,l+Si/4),r(6386318,.521*f,.692,.521*u,.034,.303,.01,0,0,0,l+Si/4),r(16169799,.472*c,.692,.472*h,.217,.217,.028,.013,.785,0,l),r(va,.502*c,.692,.502*h,.176,.176,.02,0,.785,0,l),r(16169799,.53*c,.746,.53*h,.037,.087,.012,0,0,0,l),r(16169799,.531*c,.591,.531*h,.039,.034,.013,0,0,0,l)}s(va,0,1.362,0,.39,.013,.39,0,0,0,0,16),s(Q3,0,1.389,0,.257,.018,.257,0,0,0,0,16);for(let o=0;o<3;o++){let l=o*Si*2/3;r(16169799,.173*ho(l),1.415,.173*lh(l),.057,.015,.096,0,0,0,l)}});let i=ot(n,"volatile-core",({band:s})=>{for(let r of Ts)s(Q3,0,r*.23,0,.485,.138,.485,0,0,0,0,16),s(14966920,0,r*.276,0,.489,.034,.489,0,0,0,0,16)},0,.69,0);return s=>{i.scale.y=.861+.124*ho(s*7)}}function n6(n){ot(n,"supply",({box:e,band:t})=>{e(bu,0,.492,0,.56,.446,.559,.015);for(let i=-2;i<=2;i++)e(i%2?ch:10771249,i*.203,.939,0,.096,.038,.54);for(let i of Ts){for(let s=0;s<4;s++)e(s%2?10379838:ch,0,.194+s*.212,i*.564,.542,.098,.014),e(s%2?ch:9457202,i*.561,.194+s*.212,0,.019,.098,.547);for(let s of Ts){e(xa,s*.472,.511,i*.561,.083,.455,.047),e(xa,i*.563,.518,s*.472,.048,.458,.079);for(let r of[.136,.878])e(10050617,s*.484,r,i*.568,.11,.119,.057,.006),t(15114839,s*.478,r,i*.631,.047,.019,.047,0,0,Si/2,0,6);e(10050617,i*.591,.507,0,.028,.052,.489,0,0,s*.667)}e(xa,i*.474,.986,0,.081,.053,.597,.006),e(6386318,i*.475,1.036,0,.021,.011,.596),e(xa,0,.725,i*.592,.278,.18,.036,.009),e(QS,0,.721,i*.639,.106,.101,.023,0,.785)}e(xa,0,.982,0,.227,.047,.228,.009,0,0,.785);for(let i=0;i<2;i++)e(JS,0,1.047,0,.169,.011,.052,0,0,0,i*Si/2)})}function tx(n){let e=new at;return e.tick={wall:e6,tank:t6,crate:n6}[n](e),e}var hh=class n extends wt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new Ne(t.color):new Ne(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Pi,f=new N,u=new N,d=new N,p=new je,x=new N(0,0,-1),m=new Rt,g=new N,y=new N,_=new Rt,b=new je,w=new ri(r,a,{samples:c,type:Di}),M=new _t({name:l.name!==void 0?l.name:"unspecified",uniforms:iu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=w.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=b,this.material=M,this.onBeforeRender=function(v,S,T){let A=this.getReflectionCamera(T);if(u.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(T.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),g.subVectors(u,d),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(u),p.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),y.subVectors(u,x),y.reflect(f).negate(),y.add(u),A.position.copy(g),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(f),A.lookAt(y),A.far=T.far,A.updateMatrixWorld(),A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(A.projectionMatrix),b.multiply(A.matrixWorldInverse),b.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=A.projectionMatrix;A.isOrthographicCamera?(_.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],_.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],_.z=-T.far,_.w=1):(_.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],_.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],_.z=-1,_.w=(1+I.elements[10])/I.elements[14]),m.multiplyScalar(2/m.dot(_)),I.elements[2]=m.x,I.elements[6]=m.y,A.isOrthographicCamera?(I.elements[10]=m.z-o,I.elements[14]=m.w-1):(I.elements[10]=m.z+1-o,I.elements[14]=m.w),i.visible=!1;let k=v.getRenderTarget(),L=v.xr.enabled,D=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(w),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(S,A),v.xr.enabled=L,v.shadowMap.autoUpdate=D,v.setRenderTarget(k);let O=T.viewport;O!==void 0&&v.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=()=>{super.dispose(),w.dispose(),i.material.dispose()},this.getReflectionCamera=function(v){let S=this._reflectionCameras.get(v);return S===void 0&&(S=v.clone(),this._reflectionCameras.set(v,S)),S}}};hh.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var fh=`
uniform sampler2D mirrorMap;
uniform mat4 mirrorMatrix;
uniform float mirrorStrength;

// Coverage is stored separately from radiance so empty sky doesn't create a
// grey wash. Mip-filtered alpha and colour blend the edge of the image together.
vec3 reflectSurface(vec3 diffuse,vec3 world,vec2 ripples,float weight,float roughness,vec3 absorption){
  if(weight*mirrorStrength<.012)return diffuse;
  vec4 clip=mirrorMatrix*vec4(world,1.);
  vec2 uv=clip.xy/max(clip.w,.001);
  float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
  float fade=smoothstep(-.005,.034,edge)*step(.001,clip.w);
  vec2 pixel=1./vec2(textureSize(mirrorMap,0));
  vec2 bend=ripples*pixel;
  float lod=.12+roughness*2.2;
  vec4 shine=textureLod(mirrorMap,clamp(uv+bend,.002,.998),lod);
  vec4 broad=textureLod(mirrorMap,clamp(uv+bend*.55+vec2(0.,pixel.y*(1.+2.*roughness)),.002,.998),lod+1.1);
  shine=mix(shine,broad,.12+.24*roughness);
  float grazing=1.-clamp(normalize(cameraPosition-world).y,0.,1.);
  float k=weight*mirrorStrength*fade*(.83+.34*grazing*grazing);
  return diffuse*(1.-min(.88,k*shine.a))+shine.rgb*absorption*k;
}
`;function nx(n,e){let t=new Pt,i=new hh(t,{textureWidth:e,textureHeight:Math.round(e*9/16),multisample:0,clipBias:.0015});i.rotation.x=-Math.PI/2,i.position.y=n,i.updateMatrixWorld(!0);let s=i.getRenderTarget();return s.texture.type=Zn,s.texture.colorSpace=Ya,s.texture.minFilter=Lr,s.texture.generateMipmaps=!0,s.texture.name=n===0?"Wet paving reflection":"Water reflection",{surface:i,empty:t,target:s,maxWidth:e,last:-1/0,tx:1/0,tz:1/0,inverse:i.matrixWorld.clone().invert(),texture:{value:null},matrix:{value:new je},strength:{value:0}}}function uh(n){return{mirrorMap:n.texture,mirrorMatrix:n.matrix,mirrorStrength:n.strength}}function ix(n,e){let t=nx(0,608),i=nx(n,416),s=new Cr(new Uint8Array([0,0,0,0]),1,1);s.needsUpdate=!0,t.texture.value=i.texture.value=s;let r=new Ne,a=new be,o=[],l=new Pr(1,1,1,6),c=new Ki({toneMapped:!1}),h=new bn(l,c,14),f=new N(0,1,0),u=new N,d=new N,p=new N,x=new Yt,m=new je,g=new Ne;h.frustumCulled=!1,h.visible=!1,h.instanceMatrix.setUsage(Ji);function y(v){let S=0;for(let T=v.fx.length-1;T>=0&&S<14;T--){let A=v.fx[T];if(A.type!=="beam"||!A.end||A.left<=0)continue;u.set(A.end.x-A.x,0,A.end.z-A.z);let C=u.length();if(C<.12)continue;d.set((A.x+A.end.x)*.5,1.03,(A.z+A.end.z)*.5);let I=(A.ultimate?.19:A.link?.135:.1)*(.34+.66*A.left/A.life);m.compose(d,x.setFromUnitVectors(f,u.divideScalar(C)),p.set(I,C,I)),h.setMatrixAt(S,m),h.setColorAt(S++,g.set(A.link?15436287:7995386))}h.count=S,h.visible=S>0,S&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0)}function _(v){v?.visible&&(o.push(v),v.visible=!1)}let b=!1,w=-1/0;function M(v,S,T){if(!M.enabled){t.strength.value=i.strength.value=0,t.last=i.last=-1/0;return}if(b||v.gl.xr.isPresenting)return;S<w&&(t.last=i.last=-1/0),w=S;let A=v.tx,C=v.tz,I=(J,se)=>Math.max((S-J.last)*se,Math.hypot(J.tx-A,J.tz-C)*.83),k=I(t,e===2?27:22),L=e===6?0:I(i,12);if(Math.max(k,L)<.998)return;let D=k>=L?t:i,O=v.gl,z=v.scene;O.getDrawingBufferSize(a);let Z=Math.max(64,Math.min(D.maxWidth,Math.round(a.x*.43))),V=Math.max(48,Math.round(Z*a.y/a.x));(Z!==D.target.width||V!==D.target.height)&&D.target.setSize(Z,V);let $=z.background,q=O.getRenderTarget(),te=O.getActiveCubeFace(),Y=O.getActiveMipmapLevel(),U=O.getClearAlpha(),X=O.shadowMap.needsUpdate,j=O.shadowMap.autoUpdate,ae=O.xr.enabled;O.getClearColor(r),b=!0;try{t.texture.value=i.texture.value=s;for(let J of T)_(J);_(v.shadows),y(v),z.background=null,O.setClearColor(0,0),O.shadowMap.needsUpdate=!1,O.shadowMap.autoUpdate=!1,v.cam.updateMatrixWorld(!0),D.surface.onBeforeRender(O,z,v.cam),D.matrix.value.copy(D.surface.material.uniforms.textureMatrix.value).multiply(D.inverse),D.last=S,D.tx=A,D.tz=C,D.strength.value=1}finally{z.background=$,O.setClearColor(r,U),O.shadowMap.autoUpdate=j,O.shadowMap.needsUpdate=X,O.xr.enabled=ae,O.setRenderTarget(q,te,Y),t.texture.value=t.strength.value?t.target.texture:s,i.texture.value=i.strength.value?i.target.texture:s;for(let J of o)J.visible=!0;o.length=0,h.visible=!1,b=!1}}return M.enabled=!0,{road:t,water:i,beams:h,capture:M,dispose(){for(let v of[t,i])v.surface.dispose(),v.empty.dispose();l.dispose(),c.dispose(),h.dispose(),s.dispose()}}}function sx(n,e,t,i){let s=new at,r=jr(n.seed+17*n.b),a=n.b,o=[0,9921346,4608891,7619134,7426987,5464144,5399927][a],l=[0,16101944,6938623,15632961,8322303,12097890,10217197][a],c=new _i(1,1,1),h=new jn,f=420;h.onBeforeCompile=v=>{Object.assign(v.uniforms,uh(i)),v.vertexShader=`varying vec3 bridgePos;varying float bridgeTop;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bridgePos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;bridgeTop=normal.y;`),v.fragmentShader="varying vec3 bridgePos;varying float bridgeTop;"+fh+v.fragmentShader.replace("#include <opaque_fragment>",`
   if(bridgeTop>.65 && bridgePos.y<.15){
     float grain=fract(sin(dot(floor(bridgePos.xz*vec2(14.,1.7)),vec2(7.19,13.61)))*1731.);
     outgoingLight=reflectSurface(outgoingLight,vec3(bridgePos.x,0.,bridgePos.z),vec2(.0,(grain-.5)*.83),${a===1?".19":a===2?".70":".56"},.34+.23*grain,vec3(.96,.97,1.0));
   }
   #include <opaque_fragment>`)};let u=new bn(c,h,f),d=new N,p=new N,x=new N(0,1,0),m=new Yt,g=new je,y=new Ne,_=[];for(let[v,S]of n.edges.entries()){if(n.walls.some(D=>D.x===S.x&&D.z===S.z))continue;let T=[],A=S.horiz?0:Math.PI/2,C=v%3===0,I=v%3===1,k=(D,O,z,Z,V,$,q,te=1)=>{let Y=S.x+(S.horiz?D:z),U=S.z+(S.horiz?z:-D),X=new je().compose(d.set(Y,O,U),m.setFromAxisAngle(x,A),p.set(Z,V,$));T.push({matrix:X,col:new Ne(q).multiplyScalar(te)})},L=C?8:5;for(let D=-L;D<=L;D++){let O=D*.55;if(!(n.sample(S.x+(S.horiz?O:0),S.z+(S.horiz?0:O))<1.2)){I?k(O,.017,0,.17,.045,3.3,o,.85):k(O,-.065,0,.525,.2,5.35+r()*.32,o,.67+r()*.59);for(let z of[-1,1])k(O,.052,z*(I?1.36:2.33),.54,.07,I?.15:.075,l,.52+r()*.42),(D+L)%4===0&&!I&&(k(O,.42,z*2.82,.22,.91,.22,o,.73),k(O,.88,z*2.82,.28,.1,.28,l))}}if(!I)for(let D of[-1,1])k(0,.6,D*2.82,L*1.1,.13,.13,o,.77);_.push({e:S,center:T})}u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,s.add(u);let b=new Fn(1,1),w=new _t({transparent:!0,depthWrite:!1,blending:Ir,uniforms:{tint:{value:new Ne(t[7])},t:{value:0}},vertexShader:`varying vec2 uv0;varying float flick;uniform float t;
 void main(){
  uv0=uv-.5;vec4 lamp=instanceMatrix[3];vec4 center=modelViewMatrix*lamp;
  flick=.83+.17*sin(lamp.x+lamp.z*3.+t*4.);
  center.z+=.4;center.xy+=position.xy*instanceMatrix[0][0];gl_Position=projectionMatrix*center;
 }`,fragmentShader:`varying vec2 uv0;varying float flick;uniform vec3 tint;
 void main(){
  float r=length(uv0)*2.;
  float halo=max(0.,1.-r);
  gl_FragColor=vec4(mix(tint,vec3(1.),.16),halo*halo*flick*.43);
 }`}),M=new bn(b,w,46);return M.frustumCulled=!1,s.add(M),s.focus=(v,S,T)=>{let A=0,C=0;for(let{e:I,center:k}of _)if(Math.abs(I.x-v)<23&&Math.abs(I.z-S)<21)for(let L of k){if(A>=f)break;u.setMatrixAt(A,L.matrix),u.setColorAt(A++,L.col)}u.count=A,u.visible=!!A,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);for(let I of e)Math.abs(I.x-v)<17&&Math.abs(I.z-S)<16&&C<46&&(g.makeScale(3.7*I.s,1,1),g.setPosition(I.x+(a===2?.48*I.s:0),I.y+I.s*(a===2?2.29:1.88),I.z),M.setMatrixAt(C++,g));M.count=C,w.uniforms.t.value=T,M.instanceMatrix.needsUpdate=!0},s.free=()=>{for(let v of[u,c,h,M,b,w])v.dispose()},s}var Tn=Math.PI*2,jt=Math.PI,mp=new Map;function vh(n,e){if(!mp.has(n)){let t=e(),i=t.index?t.toNonIndexed():t;i!==t&&t.dispose(),mp.set(n,i)}return mp.get(n)}var i6=()=>vh("cube",()=>new _i),s6=()=>vh("rock",()=>new na(1,0)),r6=()=>vh("crown",()=>new na(1,1)),rx=(n,e)=>vh("tube"+n+":"+e,()=>new Pr(e,1,1,n)),a6=(n,e)=>vh("ring"+n+":"+e,()=>new Ka(1,e,4,n)),gp;function o6(){if(typeof document>"u")return new Cr(new Uint8Array([255,255,255,255]),1,1);if(!gp){let l=function(f,u,d,p,x,m,g,y){i.beginPath(),i.moveTo(f,u),i.quadraticCurveTo(d,p,x,m),i.lineCap="round",i.lineWidth=y,i.strokeStyle=g,i.stroke()},c=function(f,u,d,p,x,m,g){i.save(),i.translate(f,u),i.rotate(d),i.fillStyle=m,i.beginPath(),i.moveTo(0,1),i.quadraticCurveTo(-x,-p*.47,1,-p),i.quadraticCurveTo(x,-p*.49,0,1),i.fill(),g&&(i.lineWidth=Math.max(.45,p*.027),i.strokeStyle=g,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(-.5,-p*.43,1,-p*.87),i.stroke()),i.restore()},h=function(f,u,d,p,x){let m=x===0?["#d883a1","#efa3b5","#f7bbbf","#e69bb0"]:x===1?["#e793a8","#ffb4b9","#ffd0c8","#ffe0cd"]:["#bc6b8c","#dc879e","#ed9ca8","#db829b"];i.save(),i.translate(f,u),i.rotate(p);for(let g=0;g<5;g++){i.save(),i.rotate(g*Tn/5);let y=d*a(.82,1.13);i.fillStyle=m[(g+(d>6?1:0))%4],i.beginPath(),i.moveTo(-d*.085,0),i.bezierCurveTo(-d*.57,-d*.3,-d*.67,-y*.85,-d*.23,-y),i.quadraticCurveTo(-d*.11,-y*1.01,-d*.02,-y*.82),i.bezierCurveTo(d*.32,-y*1.21,d*.7,-y*.82,d*.46,-y*.46),i.quadraticCurveTo(d*.29,-y*.12,d*.06,0),i.fill(),d>6&&(i.strokeStyle="#b9658073",i.lineWidth=.48,i.beginPath(),i.moveTo(0,-d*.15),i.lineTo(-d*.15,-d*.59),i.stroke()),i.restore()}i.fillStyle="#c66f79",i.beginPath(),i.arc(0,0,d*.2,0,Tn),i.fill(),i.fillStyle="#f5cd8b";for(let g=0;g<3;g++){let y=g*Tn/3;i.beginPath(),i.arc(d*.17*Math.cos(y),d*.17*Math.sin(y),Math.max(.5,d*.069),0,Tn),i.fill()}i.restore()},t=document.createElement("canvas");t.width=256*3,t.height=256*2+16;let i=t.getContext("2d"),s=8306241,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=(f,u)=>f+(u-f)*r(),o=f=>f[Math.floor(r()*f.length)];for(let f=0;f<6;f++){i.save(),i.translate(f%3*256,Math.floor(f/3)*256),i.beginPath(),i.rect(3,3,250,250),i.clip();let u=f<3,d=u?[[63,130,32],[93,87,32],[151,91,41],[179,46,33],[201,113,28],[47,90,22],[126,137,27]]:[[51,108,25],[77,150,33],[114,88,35],[159,54,32],[171,115,34],[205,85,24],[127,149,27]],p=a(-12,12),x=u?"#805064":"#527957";l(119,244,116+p,150,171,48,x,u?4.1:3.3);for(let m=0;m<d.length;m++){let[g,y]=d[m],_=165+m%3*13;l(125+(174-_)*.24,_,114+(g-114)*.57,y+49,g,y,x,2.55),l(g,y+9,g-17,y-6,g-21,y-19,x,1.37)}if(u)for(let m=0;m<d.length;m++){let[g,y,_]=d[m];for(let b=0;b<8;b++){let w=b*2.38,M=_*.54*Math.sqrt(b/7),v=g+Math.cos(w)*M,S=y+Math.sin(w)*M*.67;i.fillStyle=o(f===2?["#ca86a0","#bf789a","#d793a7"]:["#e293a8","#e9a9b3","#d78ba4"]),i.beginPath();for(let T=0;T<=25;T++){let A=T*Tn/25,C=_*.4*(.86+.14*Math.cos(A*5+.67*b)),I=v+Math.cos(A)*C,k=S+Math.sin(A)*C*.74;T?i.lineTo(I,k):i.moveTo(I,k)}i.closePath(),i.fill()}}for(let m=0;m<d.length;m++){let[g,y,_]=d[m],b=f===5?["#37716b","#4b8a74","#6b9f7d","#85ad79"]:u?["#8b6e70","#9c8574","#ac9384","#b7a18a"]:["#386d58","#4d8063","#608e68","#77a070","#8aa877"];for(let w=0;w<(u?6:16);w++){let M=w*2.4+f*.8,v=_*Math.sqrt(r()),S=g+Math.cos(M)*v,T=y+Math.sin(M)*v*.72,A=u?a(11,18):a(21,37);l(g,y+12,(S+g)/2,T+5,S,T,x,.92),c(S,T,M+jt/2,A,A*(u?.29:.36),o(b),u?null:"#a6b984")}}if(f===5){i.clearRect(0,0,256,256);let m=[123,245],g=[148,21];l(...m,117,126,...g,"#897762",4);for(let y=0;y<7;y++)for(let _ of[-1,1]){let b=(y+.48)/7,w=126+b*19,M=233-b*194,v=(70*(1-b)+21)*a(.82,1.13),S=w+_*v,T=M-40-12*b,A=w+_*v*.68,C=M-8;l(w,M,A,C,S,T,"#587962",2.1);for(let I=0;I<11;I++){let k=(I+.3)/11,L=(1-k)*(1-k)*w+2*(1-k)*k*A+k*k*S,D=(1-k)*(1-k)*M+2*(1-k)*k*C+k*k*T;for(let O of[-1,1]){let z=(16.8*(1-k)+5.7)*a(.88,1.16),Z=_*(1.01+.58*O)-.14;c(L,D,Z,z,z*.31,o(["#478477","#538c7b","#629a80","#79a687","#8ab38a"]),null)}}c(S,T,_*.47,9,2.3,"#98b789",null)}}if(u)for(let m=0;m<d.length;m++){let[g,y,_]=d[m],b=12+m%4;for(let w=0;w<b;w++){let M=w*2.4+.61*m,v=_*Math.sqrt((w+.38)/b)*a(.83,1.18);h(g+Math.cos(M)*v,y+Math.sin(M)*v*.72,a(6.1,12.1),a(0,Tn),f===2&&m%2===0?2:(m+w+f)%3)}for(let w=0;w<3;w++){let M=w*2.51+m,v=g+Math.cos(M)*_*1.13,S=y+Math.sin(M)*_*.82;l(g,y,v,S+7,v,S,"#855068",1),c(v,S,M*.31,6.9,3.1,"#e79bad")}}else if(f===4)for(let m of[1,3,5]){let[g,y]=d[m];for(let _=0;_<8;_++){let b=_*2.4,w=3+Math.sqrt(_)*3.6;h(g+Math.cos(b)*w,y+Math.sin(b)*w*.73,a(3.1,5.9),b,_%2)}}i.restore()}i.fillStyle="white",i.fillRect(0,256*2,24,16),gp=t}let n=new ja(gp);return n.colorSpace=Un,n.anisotropy=4,n}function lx(n){let e=n>>>0,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=(q,te)=>q+t()*(te-q),s=q=>q[Math.floor(t()*q.length)],r=[],a=[],o=[],l=[],c=null,h=9/768,f=8/528,u=new je,d=new Yt,p=new _n,x=new N,m=new N,g=new Je,y=new N,_=new N,b=new Ne,w=new je,M=[0,0,0],v=new je;function S(q,te,Y,U,X,j=1){let ae=w;w=new je().makeRotationY(U),w.scale(new N(j,j,j)),w.setPosition(q,te,Y),w.premultiply(ae),X(),w=ae}function T(q,te,Y,U){let X=M;M=[q,te,Y],U(),M=X}function A(q,te,Y,U,X,j,ae,J,se=0,Ee=0,ge=0,Ae=0){u.compose(m.set(te,Y,U),d.setFromEuler(p.set(se,Ee,ge,"YXZ")),x.set(X,j,ae)),v.multiplyMatrices(w,u),g.getNormalMatrix(v),b.setHex(J);let Re=q.attributes.position,ie=q.attributes.normal;for(let ne=0;ne<Re.count;ne++)y.fromBufferAttribute(Re,ne).applyMatrix4(v),_.fromBufferAttribute(ie,ne).applyNormalMatrix(g),r.push(y.x,y.y,y.z),a.push(_.x,_.y,_.z),o.push(b.r,b.g,b.b),l.push(M[0],M[1],M[2],Ae),c&&c.push(h,f)}function C(q,te,Y,U,X=0){let j=[q,te,Y].map(J=>new N(...J).applyMatrix4(w)),ae=new N().subVectors(j[1],j[0]).cross(new N().subVectors(j[2],j[0])).normalize();b.setHex(U);for(let J of j)r.push(J.x,J.y,J.z),a.push(ae.x,ae.y,ae.z),o.push(b.r,b.g,b.b),l.push(...M,X),c&&c.push(h,f)}function I(q,te,Y,U,X,j=0){C(q,te,Y,X,j),C(q,Y,U,X,j)}let k=(q,te,Y,U,X,j,ae,J=0,se=0,Ee=0,ge=0)=>A(i6(),q,te,Y,U,X,j,ae,se,Ee,J,ge);function L(q,te,Y,U,X,j,ae,J=8,se=jt/J,Ee=0,ge=0,Ae=0){let Re=Math.max(.002,X),ie=Math.round(U/Re*1e3)/1e3;A(rx(J,ie),q,te,Y,Re,j,Re,ae,ge,se,Ae,Ee)}function D(q,te,Y,U,X,j,ae,J,se=ae,Ee=6,ge=0){let Ae=new N(U-q,X-te,j-Y),Re=Ae.length();if(Re<.001)return;let ie=new _n().setFromQuaternion(new Yt().setFromUnitVectors(new N(0,1,0),Ae.divideScalar(Re)),"YXZ");A(rx(Ee,Math.round(se/ae*1e3)/1e3),(q+U)/2,(te+X)/2,(Y+j)/2,ae,Re,ae,J,ie.x,ie.y,ie.z,ge)}let O=(q,te,Y,U,X,j,ae,J=0,se=0,Ee=0,ge=!1)=>A(ge?r6():s6(),q,te,Y,U,X,j,ae,0,se,J,Ee);function z(q,te,Y,U,X,j,ae,J=.09,se=ae){let Ee=Math.min(J,U*.13,j*.19),ge=Math.min(J,X*.29),Ae=(ne,pe)=>[[-ne+Ee,pe],[ne-Ee,pe],[ne,pe-Ee],[ne,-pe+Ee],[ne-Ee,-pe],[-ne+Ee,-pe],[-ne,-pe+Ee],[-ne,pe-Ee]],ie=[[U*.5-Ee*.5,j*.5-Ee*.5,te-X*.5],[U*.5,j*.5,te-X*.5+ge],[U*.5,j*.5,te+X*.5-ge],[U*.5-Ee*.65,j*.5-Ee*.65,te+X*.5]].map(([ne,pe,we])=>Ae(ne,pe).map(([xe,Ue])=>[q+xe,we,Y+Ue]));for(let ne=0;ne<3;ne++)for(let pe=0;pe<8;pe++){let we=(pe+1)%8;I(ie[ne][pe],ie[ne][we],ie[ne+1][we],ie[ne+1][pe],ne===2?se:ae)}for(let ne=1;ne<7;ne++)C(ie[3][0],ie[3][ne],ie[3][ne+1],se)}function Z(q,te,Y,U,X,j,ae=24,J=0,se=0,Ee=0){A(a6(ae,X),q,te,Y,U,U,U,j,J,se,0,Ee)}function V(q,te,Y,U,X,j,ae,J,se,Ee=0){if(!c){c=[];for(let xe=0;xe<r.length/3;xe++)c.push(h,f)}let ge=Math.sin(U),Ae=Math.cos(U),Re=Ae,ie=-ge,ne=(xe,Ue)=>{let Oe=Math.sin(jt*Ue);return[q+ge*j*Ue+Re*X*(xe-.5),te+ae*Ue+.11*X*Oe+Ee*(xe-.5)*X,Y+Ae*j*Ue+ie*X*(xe-.5)]},pe=(xe,Ue)=>[(J%3+(4+xe*248)/256)/3,1-(Math.floor(J/3)*256+252-Ue*248)/528];function we(xe,Ue){C(...xe,se,.24),c.splice(-6,6,...Ue.flat())}for(let xe=0;xe<2;xe++){let Ue=xe*.5,Oe=Ue+.5,lt=ne(0,Ue),ht=ne(1,Ue),ut=ne(1,Oe),B=ne(0,Oe);we([lt,B,ut],[pe(0,Ue),pe(0,Oe),pe(1,Oe)]),we([lt,ut,ht],[pe(0,Ue),pe(1,Oe),pe(1,Ue)])}}function $(){let q=new Pt;for(let[te,Y,U]of[["position",r,3],["normal",a,3],["color",o,3],["scenicMotion",l,4]])q.setAttribute(te,new $e(Y,U));return c&&q.setAttribute("uv",new $e(c,2)),q.computeBoundingSphere(),q.computeBoundingBox(),q}return{add:A,box:k,cyl:L,beam:D,gem:O,slab:z,torus:Z,tri:C,quad:I,spray:V,range:i,pick:s,place:S,motion:T,random:t,finish:$}}var l6=6505539;var Sp=14131291,Mu=16768396,c6=[5465973,6651267,4349294,7636612],dh=[2185300,3371879,4625025,7577204];function wp(n,e,t,i,s,r=16755296){n.place(e,t,i,0,()=>{n.cyl(0,.28,0,.14,.26,.09,5783620,8),n.cyl(0,.16,0,.17,.28,.21,r,10,0,.56),n.cyl(0,-.04,0,.28,.28,.2,r,10,0,.65),n.cyl(0,-.23,0,.28,.16,.18,r,10,0,.48),n.cyl(0,-.34,0,.16,.14,.055,7422019,8);for(let a of[-.19,.06,.21])n.cyl(0,a,0,a===.21?.205:.285,a===.21?.205:.285,.022,11627336,10);n.box(0,-.45,0,.052,.18,.05,12143955)},s)}function cx(n,e){let t=5.3+e%3*.43;n.beam(0,.02,0,.1,t,0,.25,l6,.064,7);for(let i=0;i<5;i++){let s=i*Tn/5;n.beam(0,.64,0,Math.sin(s)*.61,.04,Math.cos(s)*.65,.15,7558219,.05,5)}for(let i=0;i<7;i++){let s=t*(.22+i*.112),r=t*(.282-i*.033),a=i>4?6:9;for(let o=0;o<a;o++){let l=o*Tn/a+i*.69+.13*e,c=n.range(-.16,.12),h=r*n.range(.87,1.1),f=h*.76*Math.sin(l),u=h*.76*Math.cos(l),d=h*(i>4?.33:.25);n.motion(1,i*.5+o*.17,.016,()=>{let w=h*(i>4?.75:.82),M=h*(i>4?.87:.78);for(let v of[-.28,.38])n.spray(f*.52,s+.13,u*.52,l+v,M,w,-.29+c,5,i<2?10337463:13818570,.14*Math.cos(l));n.spray(f*.43,s+.26,u*.43,l+.03,M*.85,w*.68,-.08+c,5,11652803,-.14)});let p=[.07,s+.27,0],x=[f,s-.32+c,u],m=[f*.58,s+.14+c,u*.58],g=[f*.69+Math.cos(l)*d,s-.15+c,u*.69-Math.sin(l)*d],y=[f*.69-Math.cos(l)*d,s-.18+c,u*.69+Math.sin(l)*d],_=dh[Math.min(3,Math.floor(i/3)+1)],b=i%2?dh[0]:dh[1];if(n.tri(p,m,g,_),n.tri(m,x,g,_),n.tri(p,y,m,b),n.tri(m,y,x,b),i<5){let w=[f*1.02,s-.45+c,u*1.02];n.tri(g,x,w,dh[0]),n.tri(x,y,w,dh[0])}}}}function hx(n,e){let r=e%2?1:-1,a=[[-.14,0,.04],[.13,.84,-.06],[-.16,1.8,.04],[.08,2.77,-.01],[-.19,3.69,.07]],o=[.31,.25,.19,.14,.075];for(let l=0;l<a.length-1;l++)n.beam(...a[l],...a[l+1],o[l],l<2?6636369:9002085,o[l+1],7);for(let l=0;l<6;l++){let c=l*Tn/6+e*.33;n.beam(-.08,.41,0,Math.sin(c)*.62,.019,Math.cos(c)*.59,.117,6636369,.025,5)}for(let l=0;l<6;l++){let c=.48+l*.3,h=.02+.08*Math.sin(c*3);n.beam(h-.1,c,.192,h+.11,c+.055,.205,.016,5585994,.009,4)}for(let l=0;l<9;l++){let c=l*2.391+e*.36,h=Math.sin(c),f=Math.cos(c),u=2.24+l*.268+l%3*.09,d=(1.19-l*.063)*n.range(.9,1.1),p=l>5?-.1:.02,x=.036,m=h*d*.61+r*.13,g=u-.47,y=f*d*.59,_=h*d+r*.13,b=u+.074,w=f*d,M=l>5?2.98:l>2?2.21:1.71,v=Math.max(.074,.142-l*.006);n.beam(p,M,x,m,g,y,v,6636369,v*.73,6),n.beam(m,g,y,_,b,w,v*.72,9002085,.041,6);for(let S=0;S<4;S++){let T=c+(S-1.5)*.76+n.range(-.14,.14),A=S%2?1:-1,C=.46+S*.14,I=xp(m,_,C),k=xp(y,w,C),L=xp(g,b,C),D=.23+.11*(S%3),O=I+Math.sin(T)*D,z=k+Math.cos(T)*D,Z=L+.12+.19*(S%2);n.beam(I,L,k,O,Z,z,.048,9002085,.02,5);let V=n.range(.92,1.15)*(l<6?1.16:1.04);n.motion(1,l*.41+S*.113,.026,()=>{n.spray(O,Z,z,T-.49,.99*V,.79*V,.06*V,2,12888512,-.21*A),n.spray(O,Z+.042,z,T+.33,1.23*V,.83*V,.36*V,(l+S)%2,16772840,.18*A),n.spray(O-.023,Z+.09,z,T-.83,.89*V,.38*V,.63*V,(l+S+1)%3,16771807,-.14*A),(l+S)%3===0&&n.spray(O,Z+.044,z,T+.96,.69*V,.59*V,-.1*V,0,14795470,.22*A)})}}}var xp=(n,e,t)=>n+(e-n)*t;function yp(n,e,t=!1){let i=t?.67:1,s=[5467256,6716295,4545397];for(let r=0;r<3;r++){let a=(r-1)*.68*i,o=n.range(-.34,.29),l=(r===1?.57:.32)*i,c=(r===1?.84:.59)*i;n.gem(a,l,o,c,c*n.range(.73,1.08),c*.81,s[(e+r)%3],n.range(-.19,.15),n.range(0,3),0,r===1),n.gem(a-.1*i,l+c*.52,o-.04,c*.85,c*.3,c*.7,n.pick([7375196,6653546]),.09,1);for(let h=0;h<3;h++)n.gem(a+n.range(-c,c),.09,o+n.range(-c*.69,c*.69),.17*i,.12*i,.14*i,9015947)}}function fx(n,e){let t=e%3===2;for(let i=0;i<9;i++){let s=i*2.4+e*.37,r=i<5?.38:.17,a=Math.sin(s)*r,o=Math.cos(s)*r,l=.13+i%3*.072,c=Math.sin(s),h=Math.cos(s);n.beam(a*.4,.04,o*.4,a,l,o,.037,5796180,.021,5),n.beam(a,l,o,a+c*.23,l+.19,o+h*.23,.023,6718303,.011,4);let f=n.range(.91,1.19),u=t?3:i%3?4:3;n.motion(1,i*.21,.01,()=>{n.spray(a,l,o,s-.52,.9*f,.75*f,.1*f,3,11126186,-.18),n.spray(a,l+.014,o,s+.31,.83*f,.54*f,.46*f,u,15790024,.15),n.spray(a+c*.12,l+.09,o+h*.12,s-.2,.69*f,.3*f,.56*f,u,15397844,-.07)})}}function h6(n){n.cyl(0,.13,0,.49,.59,.26,5596022,6),n.cyl(0,.36,0,.26,.41,.2,9147024,6),n.cyl(0,.92,0,.14,.23,1,7569803,6),n.cyl(0,1.44,0,.47,.19,.22,7832973,6),n.cyl(0,1.57,0,.42,.47,.1,5328739,6),n.box(0,1.85,0,.48,.48,.47,16762744,0,0,0,.84);for(let e of[-.26,.26])for(let t of[-.26,.26])n.box(e,1.84,t,.096,.51,.097,6910333);n.cyl(0,2.21,0,.19,.58,.25,5399929,4,jt/4),n.cyl(0,2.39,0,.11,.21,.15,9544863,6),n.gem(0,2.56,0,.13,.17,.13,8293773)}function ux(n,e,t,i,s,r,a,o,l){let h=f=>[e+(s-e)*f,t+(r-t)*f-o*Math.sin(f*jt),i+(a-i)*f];for(let f=0;f<8;f++){let u=h(f/8),d=h((f+1)/8);n.beam(...u,...d,.045,12757627,.043,5),l&&f%2&&(n.box(d[0]-.033,d[1]-.12,d[2],.117,.23,.027,16046512,-.28),n.box(d[0]+.015,d[1]-.27,d[2],.11,.14,.028,15323565,-.28))}}function f6(n){for(let e of[-1,1]){n.cyl(e*2.81,.21,0,.48,.59,.42,4277846,8),n.cyl(e*2.81,.51,0,.39,.47,.21,6639706,8),n.beam(e*2.81,.49,0,e*2.67,4.47,0,.3,12074810,.237,10);for(let t of[1.05,3.36])n.cyl(e*(2.81-t*.034),t,0,.32,.32,.099,7747399,10)}n.slab(0,3.53,0,6.83,.33,.47,12864313,.07,15166022),n.slab(0,4.51,0,7.15,.41,.75,13061691,.064,15627337),n.slab(0,4.77,0,6.27,.15,.84,3813700,.057,6574442);for(let e of[-1,1])n.box(e*3.39,4.91,0,1.15,.165,.87,4667209,e*.21),n.box(e*3.35,4.74,0,1.08,.127,.75,13407550,e*.21),n.box(e*2.78,4.19,0,.87,.19,.86,9779766);n.slab(0,4,0,.6,.81,.41,10043972,.04),n.slab(0,4.05,.34,.75,.91,.14,Sp,.035),n.box(0,4.05,.427,.57,.72,.032,3556184),n.gem(0,4.05,.458,.118,.245,.028,Mu),ux(n,-2.7,3.35,.14,2.7,3.35,.14,.45,!0);for(let e of[-1,1])wp(n,e*2.01,2.96,.22,.9)}function dx(n,e,t,i,s,r=[3160913,5070966,6915219]){for(let a=0;a<4;a++)n.place(0,0,0,a*jt/2,()=>{let o=a%2?t:e,l=a%2?e:t,c=8;function h(f,u){let d=o*.5*(1-.79*u),p=l*.5*(1-.79*u);return[f*d,i+s*(u*.48+u*u*.52)+.26*Math.pow(Math.abs(f),3)*(1-u),p]}for(let f=0;f<c;f++){let u=-1+f*2/c,d=u+2/c,p=h(u,0),x=h(d,0);n.quad([p[0],p[1]-.15,p[2]],[x[0],x[1]-.15,x[2]],x,p,r[0]);for(let m=0;m<3;m++){let g=m/3,y=(m+1)/3;n.quad(h(u,g),h(d,g),h(d,y),h(u,y),r[1])}if(f%2===0)for(let m=0;m<3;m++){let g=h(u,m/3),y=h(u,(m+1)/3);n.beam(g[0],g[1]+.022,g[2],y[0],y[1]+.02,y[2],.038,r[2],.029,4)}}for(let f=-3;f<=3;f++)n.box(f*o*.095,i-.13,l*.47,.13,.23,.27,8868932)});n.slab(0,i+s+.012,0,e*.23,.13,t*.23,r[0],.045,r[2])}function px(n,e,t,i,s,r=7423814,a=13419948){n.slab(0,i+s*.5,0,e,s,t,a,.082,14470838);for(let o of[-e*.46,0,e*.46])for(let l of[-t*.51,t*.51])n.box(o,i+s*.5,l,.17,s+.09,.18,r);for(let o of[-1,1]){for(let l of[i+.16,i+s*.69,i+s-.1])n.box(0,l,o*t*.507,e+.13,.128,.15,r);n.box(o*e*.505,i+s*.47,0,.13,s*.97,.15,r);for(let l of[-t*.46,t*.46])n.box(o*e*.49,i+s*.53,l,.14,s,.16,r);for(let l of[i+.15,i+s*.69])n.box(o*e*.5,l,0,.145,.11,t,r)}}function _p(n,e,t,i,s,r){n.box(e,t,i,s+.13,r+.13,.1,5652296),n.box(e,t,i+.061,s,r,.04,15382385,0,0,0,.34);for(let a=-1;a<=1;a++)n.box(e+a*s*.276,t,i+.088,.032,r,.035,6768453);for(let a of[-1,1])n.box(e,t+a*r*.22,i+.091,s,.035,.039,6768453)}function u6(n,e,t,i,s){n.motion(2,e,t,()=>{n.torus(e,t,i,s,.092,4799301,16),n.torus(e,t,i+.27,s,.075,9791303,16);for(let r=0;r<12;r++){let a=r*Tn/12,o=Math.sin(a),l=Math.cos(a);n.beam(e+o*.16,t+l*.16,i+.15,e+o*s,t+l*s,i+.15,.068,12356700,.059,4),n.box(e+o*s,t+l*s,i+.14,.32,.12,.47,10185289,-a)}n.cyl(e,t,i+.14,.24,.24,.45,6506304,8,0,0,jt/2),n.cyl(e,t,i+.385,.099,.099,.07,Sp,6,0,0,jt/2)})}function d6(n,e){n.slab(-.28,.24,0,6.28,.49,4.17,6517371,.15,8884618),n.place(-.43,0,-.06,0,()=>{px(n,4.88,3.74,.5,2.61),dx(n,6.82,5.13,3.16,1.47)});for(let t=-2;t<=2;t++)n.box(t*.51-1.04,.97,1.91,.45,.85,.11,11041873);_p(n,-1.72,2.28,1.87,1.17,.97),_p(n,.47,2.28,1.87,1.16,.97),n.slab(-.61,.17,2.34,2.53,.32,.81,8747888,.08,11508604),n.slab(-.61,.31,2.11,2.33,.22,.53,7630699,.064,10918275),n.slab(2.33,1.03,.85,1.2,1.98,2.25,8675418,.06),u6(n,2.22,1.39,1.97,1.2),wp(n,-2.83,2.66,1.99,1.15,e%2?16754027:16760184),n.box(-.63,2.62,1.94,1.02,.65,.05,4416631),n.box(-.63,2.55,1.975,.06,.5,.024,15589830),n.cyl(-2.7,.46,2.06,.37,.32,.82,12026707,10);for(let t of[.23,.64])n.cyl(-2.7,t,2.06,.375,.375,.063,5852751,10)}function p6(n){for(let e=0;e<3;e++)n.slab(0,.14+e*.23,0,6.49-e*.23,.29,4.72-e*.19,e===2?8619897:6318965,.105,10658964);for(let e=0;e<3;e++)n.slab(0,.12+e*.16,2.85-e*.23,2.85,.21,.63,7832714,.068,11250074);for(let e=0;e<3;e++){let t=[5.76,4.09,2.82][e],i=[4.35,3.3,2.32][e],s=[.69,3.47,5.56][e],r=[1.84,1.2,.96][e];px(n,t,i,s,r,9846590,13614256);for(let a of[-1,1])_p(n,a*t*.275,s+r*.51,i*.51+.08,t*.25,r*.54);n.slab(0,s+r+.022,0,t+.51,.2,i+.43,11358280,.057,14779479),dx(n,t+1.73,i+1.39,s+r+.194,e===0?1.22:.92)}n.cyl(0,7.79,0,.15,.23,.53,Sp,8);for(let e=0;e<4;e++)n.cyl(0,8.02+e*.135,0,.185-e*.026,.235-e*.028,.102,Mu,8);n.cyl(0,8.54,0,0,.092,.49,Mu,6);for(let e of[-1,1])wp(n,e*2.44,2.11,2.42,1.12)}function m6(n){for(let e of[-1,1]){n.slab(e*1.27,.17,0,.95,.34,.95,5465716,.1,8819080);let t=e===1?4:3;for(let i=0;i<t;i++)n.slab(e*1.27,.53+i*.45,.03*Math.sin(i*2),.76-i*.05,.43,.71,c6[i%4],.075)}n.box(.66,2.42,0,2.22,.42,.68,6650244,.065),n.gem(.44,2.61,-.02,.9,.22,.47,6656615,.13),n.slab(-.61,.37,.72,.92,.55,.83,6387591,.14,10202018);for(let e=0;e<4;e++)n.gem(-1.64+e*.53,.12,.54+n.range(-.23,.33),.29,.21,.24,7833212,.22,e);ux(n,-1.27,1.63,.21,1.27,2.22,.21,.63,!0)}function g6(n,e){let t=e%2?8935499:11488835;for(let i of[-1,1])n.cyl(i*1.87,.44,0,.129,.15,.88,t,6),n.slab(i*1.87,.93,0,.36,.13,.34,4539218,.035);n.box(0,.72,0,3.89,.138,.105,t),n.box(0,.35,0,3.89,.107,.1,t)}function vp(n,e,t){switch(e){case"tree":t%3===1?hx(n,t):cx(n,t);break;case"shrub":fx(n,t);break;case"rock":yp(n,t);break;case"lamp":h6(n);break;case"building":d6(n,t);break;case"arch":f6(n);break;case"tower":p6(n);break;case"ruin":m6(n);break;case"detail":{yp(n,t,!0);for(let i=0;i<3;i++){let s=.65-i*.43,r=.29+i*.03,a=.41-i*.13;n.cyl(s,r*.5,a,.028,.036,r,6452315,4),n.gem(s,r,a,.1,.072,.11,t%2?16759955:15705537)}break}case"fence":g6(n,t);break}}var As=5502439,Su=16738478,It=3361635,zn=6718361,Cl=2108224,x6={A:["010","101","111","101","101"],B:["110","101","110","101","110"],C:["111","100","100","100","111"],D:["110","101","101","101","110"],E:["111","100","110","100","111"],F:["111","100","110","100","100"],G:["111","100","101","101","111"],H:["101","101","111","101","101"],I:["111","010","010","010","111"],J:["011","001","001","101","111"],K:["101","110","100","110","101"],L:["100","100","100","100","111"],M:["101","111","111","101","101"],N:["101","111","111","111","101"],O:["111","101","101","101","111"],P:["110","101","110","100","100"],R:["110","101","110","101","101"],S:["111","100","111","001","111"],T:["111","010","010","010","010"],U:["101","101","101","101","111"],V:["101","101","101","101","010"],W:["101","101","111","111","101"],Y:["101","101","010","010","010"]};function mx(n,e,t,i,s,r,a){for(let o=0;o<e.length;o++){let l=x6[e[o]];if(l)for(let c=0;c<5;c++){let h=-1;for(let f=0;f<=3;f++)if(f<3&&l[c][f]==="1")h<0&&(h=f);else if(h>=0){let u=t+(o*4+h-(e.length*4-2)*.5)*r,d=f-h;n.box(u+(d-1)*r*.5,i+(2-c)*r,s,(d-.08)*r,r*.92,.027,a,0,0,0,.94),h=-1}}}}function bp(n,e,t,i,s,r,a=As){n.slab(e,t,i,s+.12,r+.13,.14,Cl,.045,zn),n.box(e,t,i+.085,s,r,.042,2574425),n.box(e,t-r*.2,i+.11,s,.091,.045,4415597);for(let o of[-1,1])n.box(e+o*s*.2,t+.11,i+.112,.037,r*.52,.031,6918042,-.42),n.box(e+o*s*.29,t,i+.128,.061,r+.045,.045,It);n.box(e,t-r*.51,i+.106,s*.97,.041,.058,a,0,0,0,.61)}function ax(n,e,t,i,s){n.place(e,t,i,0,()=>{n.cyl(0,.12,0,.59,.66,.24,It,10),n.cyl(0,.28,0,.52,.57,.08,1848388,12);for(let r=0;r<8;r++){let a=r*Tn/8;n.box(Math.cos(a)*.25,.33,Math.sin(a)*.25,.38,.05,.11,8165026,0,0,-a+.26)}n.cyl(0,.38,0,.115,.14,.1,12693658,8)},s)}function v6(n,e){let t=["MISO","KITE","ARCADE","NITE","TIDE","KOI"][e],i=e%2?Su:As;n.slab(0,.21,0,6.47,.42,4.7,It,.18,zn),n.slab(0,1.77,-.05,6.09,2.79,4.26,5202026,.18,6914187),n.slab(0,3.25,-.38,5.75,.3,3.72,It,.1),n.slab(-.41,3.67,-.55,4.85,.7,3.1,3890023,.12,6325131),n.slab(-.41,4.065,-.55,5.06,.19,3.31,4685701,.078,7905696),n.slab(.15,.54,2.12,5.46,.25,.66,7831690,.075),bp(n,-1.36,1.54,2.105,2.21,1.49,i),bp(n,1.65,1.58,2.105,1.62,1.4,i),n.box(.19,1.4,2.145,.86,1.89,.11,Cl),n.box(.19,1.45,2.22,.66,1.61,.06,3760760),n.box(.394,1.39,2.27,.08,.25,.035,Mu),n.slab(0,2.79,2.17,6.11,.67,.293,Cl,.096,4485497),mx(n,t,-.58,2.79,2.348,.099,i),n.gem(2.11,2.81,2.36,.32,.13,.039,16761966,0,0,.88),n.tri([2.32,2.81,2.37],[2.53,2.96,2.37],[2.53,2.68,2.37],16761966,.88);for(let s=0;s<6;s++){let r=-2.42+s*.96;n.box(r,2.37,2.46,.96,.095,.62,s%2?4360329:3696239,0,.17),n.box(r,2.28,2.73,.94,.125,.07,s%2?4955286:4356735)}n.box(0,3.157,2.29,5.82,.043,.055,i,0,0,0,.9);for(let s of[-1,1]){for(let r=0;r<8;r++)n.box(s*3.053,1.29,-1.53+r*.42,.055,1.68,.159,3887198);n.cyl(s*2.82,.96,2.22,.052,.065,1.32,11640195,7)}ax(n,-1.21,4.14,-.61,1.06),ax(n,.69,4.14,-.63,.72),n.slab(1.9,3.58,-.56,.91,.51,1.57,zn,.1),n.cyl(2.41,4.39,-1.38,.044,.077,1.61,zn,6),n.box(2.41,5.14,-1.38,.73,.039,.061,i,0,0,0,.85),n.beam(-2.74,3.64,1.19,-2.74,3.64,2.41,.066,It,.066,6),n.slab(-2.74,3.27,2.47,.49,.89,.15,It,.075),n.box(-2.74,3.26,2.562,.32,.65,.036,i,0,0,0,.78),n.box(-2.74,3.28,2.59,.14,.32,.03,Cl,.4)}function y6(n){for(let e of[-1,1]){n.slab(e*3.27,.19,0,1.17,.38,1.51,It,.15,zn),n.slab(e*3.27,.56,0,.85,.43,1.16,5399158,.091),n.beam(e*3.27,.76,0,e*3.18,3.54,0,.3,It,.22,6),n.beam(e*3.18,3.54,0,e*2.4,4.38,0,.23,It,.21,6),n.beam(e*2.4,4.38,0,e*.11,4.89,0,.21,It,.22,6),n.beam(e*3.25,1.09,.27,e*3.17,3.52,.27,.053,As,.049,5,.88),n.beam(e*3.17,3.52,.27,e*2.35,4.39,.27,.051,As,.048,5,.88),n.beam(e*2.35,4.39,.27,e*.11,4.87,.27,.05,As,.05,5,.88);for(let t=0;t<4;t++)n.box(e*3.22,1.1+t*.36,.24,.38,.09,.077,7766666);n.box(e*3.45,2.48,0,.32,.91,.44,zn),n.box(e*3.45,2.51,.235,.19,.58,.041,Su,0,0,0,.85)}n.slab(0,4.3,.36,3.93,.87,.3,Cl,.12,6585988),mx(n,"MONROE",0,4.3,.533,.143,13107199),n.box(0,3.89,.52,3.1,.035,.034,Su,0,0,0,.8)}function _6(n){n.slab(0,.29,0,7.88,.58,5.6,It,.31,7770778),n.slab(0,1.24,-.04,6.96,1.42,4.78,7896960,.27,11578262),n.slab(0,2.04,-.08,7.21,.28,4.91,It,.11,8691107),n.slab(0,3.76,-.31,3.74,3.19,3.49,5533822,.28,9087144),n.slab(0,5.43,-.29,4.04,.26,3.75,It,.1,9219238),n.cyl(0,6.19,-.26,1.58,1.75,1.3,4350063,8,jt/8),n.cyl(0,6.95,-.26,1.84,1.66,.27,It,8,jt/8),n.cyl(0,7.25,-.26,.93,1.88,.41,3638921,8,jt/8),n.cyl(0,7.64,-.26,.47,.86,.38,zn,8),n.cyl(0,8.14,-.26,.055,.123,.82,10137520,7),n.gem(0,8.7,-.26,.2,.33,.2,As,0,0,.88);for(let e of[-1,1])bp(n,e*2.32,1.16,2.38,1.44,.93,As),n.slab(e*1.96,3.15,-.16,.52,2.22,2.58,zn,.16),n.box(e*1.63,3.67,1.45,.088,2.69,.064,As,0,0,0,.78),n.box(e*2.83,2.34,.45,.13,.55,.17,9874352);for(let e=0;e<5;e++)n.box(-1.21+e*.604,3.83,1.458,.265,2.27,.057,2703185);for(let e=0;e<4;e++)n.place(0,6.17,-.26,e*jt/2,()=>{n.cyl(0,0,1.54,.524,.524,.14,14794361,12,0,.17,jt/2),n.cyl(0,0,1.63,.44,.44,.066,15197125,12,0,.44,jt/2),n.box(.12,.035,1.677,.268,.052,.035,It,-.35),n.box(-.046,.15,1.681,.062,.312,.032,It,.31);for(let t=0;t<4;t++){let i=t*jt/2;n.box(.356*Math.sin(i),.356*Math.cos(i),1.677,.035,.091,.03,It,-i)}});n.slab(0,1.19,2.55,2.18,1.39,.29,It,.12),n.box(0,1.06,2.72,1.48,1.03,.038,2702417),n.box(0,1.82,2.73,1.77,.077,.054,As,0,0,0,.82);for(let e=0;e<3;e++)n.slab(0,.119+e*.14,3.37-e*.23,2.46,.19,.47,zn,.059)}function b6(n){n.slab(0,.106,0,.54,.212,.53,It,.057,zn),n.cyl(0,1.06,0,.066,.134,1.77,It,8),n.beam(0,1.91,0,.28,2.37,0,.075,zn,.067,6),n.beam(.28,2.37,0,.67,2.43,0,.067,zn,.053,6),n.slab(.56,2.36,0,.65,.14,.34,It,.049),n.box(.53,2.28,0,.49,.051,.22,As,0,0,0,.92),n.slab(-.13,1.43,0,.53,.24,.12,4289398,.029),n.box(-.13,1.43,.073,.31,.04,.022,12578273)}function M6(n){for(let e of[-1,1])n.slab(e*1.53,.13,0,.54,.26,.65,It,.07),n.box(e*1.53,1.18,-.28,.13,2.11,.13,It);n.slab(0,2.36,-.12,3.89,.19,1.67,4680313,.09,8296601),n.box(0,2.34,.73,3.51,.063,.046,Su,0,0,0,.84),n.slab(0,.56,.11,2.69,.15,.55,11440246,.045),n.box(-1.01,.28,.09,.15,.44,.32,It),n.box(1.01,.28,.09,.15,.44,.32,It),n.box(.84,1.42,-.33,.97,1.19,.076,3695222),n.box(.84,1.42,-.275,.69,.86,.048,8627627);for(let e=0;e<3;e++)n.box(.82,1.64-e*.18,-.244,.43-e*.07,.052,.025,It);n.tri([-1.39,1.98,-.33],[.13,1.98,-.33],[-.64,1.29,-.33],6324620),n.tri([-1.39,1.98,-.33],[-.64,1.29,-.33],[-1.39,.87,-.33],6324620)}function S6(n,e,t){switch(e){case"tree":n.cyl(0,.1,0,.84,.92,.2,It,8),n.place(0,.17,0,0,()=>{t%3===1?hx(n,t):cx(n,t)},.97);break;case"shrub":n.slab(0,.21,0,1.96,.42,1.09,It,.096,zn),n.place(0,.32,0,0,()=>fx(n,t),.85);break;case"rock":yp(n,t),n.box(.62,.4,.46,.77,.16,.42,zn,.29);break;case"lamp":b6(n);break;case"ruin":M6(n);break;case"arch":y6(n);break;case"building":v6(n,t);break;case"tower":_6(n);break;case"detail":n.cyl(-.17,.061,0,.56,.64,.12,zn,12),n.cyl(-.17,.128,0,.47,.47,.025,Cl,10);for(let i=-2;i<=2;i++)n.box(-.17+i*.14,.15,0,.077,.033,.63-Math.abs(i)*.091,zn);n.slab(.66,.2,.16,.57,.39,.52,It,.05),n.box(.66,.39,.16,.34,.043,.29,9149339);break;case"fence":for(let i of[-1.85,1.85])n.slab(i,.12,0,.45,.24,.61,It,.065),n.box(i,.54,0,.19,.78,.22,zn),n.box(i,.95,0,.24,.095,.28,As,0,0,0,.83);n.box(0,.65,0,3.67,.2,.135,It),n.box(0,.68,.083,3.5,.04,.037,7714743);break}}var dn=4603470,en=7823723,hn=10841424,rs=8801607,Gr=16755785,Rl=16740396;function Mp(n,e,t,i,s,r=10){n.motion(2,e,t,()=>{n.torus(e,t,i,s,.103,12092770,r*2);for(let a=0;a<r;a++){let o=a*Tn/r;n.box(e+Math.sin(o)*s,t+Math.cos(o)*s,i,.27*s,.25*s,.28*s,10449241,-o)}for(let a=0;a<5;a++){let o=a*Tn/5;n.beam(e,t,i,e+Math.sin(o)*s*.92,t+Math.cos(o)*s*.92,i,.093*s,en,.073*s,4)}n.cyl(e,t,i,.26*s,.26*s,.36*s,dn,8,0,0,jt/2),n.cyl(e,t,i+.22*s,.11*s,.11*s,.09*s,Gr,6,0,.7,jt/2)})}function gx(n,e,t,i,s,r){n.slab(e,t,i,s+.16,r+.16,.194,dn,.07,en),n.box(e,t,i+.108,s,r,.061,Rl,0,0,0,.88);let a=Math.max(3,Math.floor(s/.23));for(let o=0;o<a;o++)n.box(e-s*.5+(o+.5)*s/a,t,i+.16,.077,r+.05,.083,dn);n.box(e,t-r*.24,i+.191,s+.03,.06,.043,hn)}function mh(n,e,t,i,s){n.cyl(e,s*.47,t,i*.55,i,s*.94,rs,9),n.cyl(e,s*.96,t,i*.75,i*.62,s*.075,en,9),n.cyl(e,s*1.01,t,i*.59,i*.59,s*.034,dn,9),n.cyl(e,s*1.031,t,i*.39,i*.39,.035,Gr,9,0,.81);for(let r=0;r<4;r++){let a=.17+r*.2,o=i*(1-.47*a);n.cyl(e,s*a,t,o*1.06,o*1.06,.084,hn,9)}}function w6(n,e){let t=4.69+e*.19;n.cyl(0,.26,0,.6,.81,.52,dn,7),mh(n,0,0,.51,t);for(let i=0;i<4;i++){let s=i*1.93+e*.39,r=Math.sin(s),a=Math.cos(s),o=t*(.38+i*.12);n.beam(0,o-.48,0,r*.84,o,a*.84,.22,rs,.175,7),n.beam(r*.84,o,a*.84,r*1.12,o+.52,a*1.12,.17,en,.13,7),n.cyl(r*1.12,o+.62,a*1.12,.2,.18,.21,hn,7),n.cyl(r*1.12,o+.739,a*1.12,.116,.116,.038,Gr,7,0,.85)}for(let i=0;i<3;i++){let s=i*2.3;n.motion(1,i*.48,.093,()=>n.gem(Math.sin(s)*.135,t+.16+i*.13,Math.cos(s)*.13,.17,.48-i*.05,.16,i%2?Gr:Rl,.11,s,.82))}}function ox(n,e){for(let t=0;t<5;t++){let i=(t-2)*.4,s=.18*Math.sin(t*2.18),r=t===2?.72:.42,a=t===2?1.11:.66;n.gem(i,.37*a,s,r,a*.63,r*.86,[5193297,6439759,5257797][(e+t)%3],.16*t,.49*t),n.gem(i-.14,.35*a,s+r*.52,.052,a*.31,.047,t%2?Rl:Gr,-.24,.33,.82)}}function T6(n){n.cyl(0,.13,0,.39,.49,.26,dn,7),n.cyl(0,.78,0,.12,.23,1.08,rs,8),n.cyl(0,1.39,0,.34,.16,.27,hn,8),n.cyl(0,1.65,0,.4,.34,.25,en,8);for(let e=0;e<4;e++){let t=e*jt/2,i=.27*Math.cos(t),s=.27*Math.sin(t);n.beam(i,1.64,s,i*1.32,2.16,s*1.32,.053,dn,.04,5)}n.cyl(0,2.08,0,.42,.39,.08,hn,8);for(let e=0;e<3;e++)n.motion(1,e*.67,.035,()=>n.gem((e-1)*.12,1.98+e*.083,.04*Math.cos(e),.16,.37+e*.041,.14,e===1?16768374:Rl,.14*e,0,.9))}function A6(n){n.slab(0,.23,0,6.82,.46,4.83,dn,.21,en),n.slab(-.42,1.66,-.15,5.67,2.49,3.96,8541776,.21,11828065),n.slab(-.42,3,-.15,5.79,.28,4.06,dn,.08,en);for(let e of[-1,1]){for(let t=0;t<4;t++)n.slab(-.39+e*2.49,.77+t*.59,1.93,.49,.47,.29,t%2?rs:hn,.072);n.box(e*2.57,1.56,1.76,.18,2.42,.39,dn)}for(let e=0;e<8;e++){let t=e*jt/7,i=-.52+1.21*Math.cos(t),s=1.48+1.1*Math.sin(t);n.box(i,s,2.02,.49,.39,.42,e%2?hn:12683876,t-jt/2)}n.box(-.52,1.35,1.92,2.08,1.55,.21,dn),gx(n,-.52,1.37,2.066,1.76,1.41),n.slab(-.52,.54,2.28,2.75,.24,.77,en,.1),n.slab(-.74,3.33,-.51,3.37,.49,2.54,en,.14,hn),n.place(1.2,3.11,-.67,0,()=>mh(n,0,0,.59,2.42)),n.place(-1.43,3.44,-.71,0,()=>mh(n,0,0,.4,1.49));for(let e=0;e<5;e++)n.box(-2.03+e*.72,3.17,.93,.42,.17,.83,en,0,-.14);n.slab(2.42,1.06,.03,1.56,1.68,2.57,dn,.16,rs),Mp(n,2.19,1.39,1.64,.79),Mp(n,2.98,.89,1.71,.42,8);for(let e of[-1,1])n.beam(-2.72,.66,e*.74,-2.72,2.91,e*.74,.14,hn,.14,6),n.beam(-2.72,2.91,e*.74,-1.92,3.41,e*.74,.14,hn,.13,6)}function E6(n){for(let e of[-1,1]){n.slab(e*3.17,.23,0,1.42,.46,1.58,dn,.13,en);for(let t of[-.47,.47])n.beam(e*3.17,.41,t,e*2.96,4.37,t,.15,en,.123,4);for(let t=0;t<4;t++){let i=e*(3.16-t*.048),s=.74+t*.82;n.beam(i,s,-.48,i-e*.043,s+.72,.48,.07,hn,.067,4),n.beam(i,s,.48,i-e*.043,s+.72,-.48,.06,rs,.062,4),n.box(i,s,0,.31,.15,1.09,dn)}n.box(e*2.65,3.62,.01,.21,1.97,.39,en,-e*.59),n.slab(e*3.16,1.2,.57,.39,.87,.16,dn,.045),n.box(e*3.16,1.2,.671,.19,.55,.035,Gr,0,0,0,.76)}for(let e of[4.07,4.81])for(let t of[-.47,.47])n.box(0,e,t,7.46,.22,.19,en);for(let e=0;e<9;e++)for(let t of[-.45,.45])n.box(-3.28+e*.82,4.44,t,.102,.99,.112,e%2?hn:rs,e%2?.77:-.77);n.slab(.34,4.23,0,1.22,.71,1.2,dn,.12,hn),n.cyl(.34,3.66,.12,.068,.068,.59,en,5),n.torus(.34,3.24,.11,.25,.23,hn,10)}function C6(n){n.slab(0,.23,0,7.09,.45,5.47,dn,.24,en),n.cyl(0,1.22,-.19,2.08,2.36,1.61,rs,10),n.cyl(0,2.46,-.19,2.38,2.08,.91,hn,10),n.cyl(0,3.37,-.19,2.18,2.38,.96,rs,10),n.cyl(0,4.27,-.19,1.35,2.18,.92,11170132,10),n.cyl(0,4.79,-.19,1.38,1.36,.17,en,10),n.place(0,4.86,-.19,0,()=>mh(n,0,0,1.13,3.16));for(let[e,t]of[[.53,2.42],[1.67,2.22],[2.86,2.45],[3.72,2.25],[4.62,1.54]])n.cyl(0,e,-.19,t,t,.16,dn,10);for(let e=0;e<8;e++){let t=(e+.5)*Tn/8,i=Math.sin(t),s=Math.cos(t);n.beam(i*3.11,.38,s*2.3-.19,i*2.03,3.36,s*1.79-.19,.14,en,.11,6),n.gem(i*2.2,3.28,s*2.2-.19,.115,.27,.115,Gr,0,t,.9)}gx(n,0,1.35,2.06,1.77,1.34);for(let e=0;e<4;e++)n.motion(1,e,.068,()=>n.gem(Math.cos(e*2)*.25,8.06+e*.094,-.19+Math.sin(e*2)*.2,.25,.55+e*.025,.24,e%2?Rl:Gr,.11*e,.44*e,.86));n.place(-2.58,0,-.78,0,()=>mh(n,0,0,.53,5.03)),n.beam(-2.58,4.12,-.78,-1.1,4.12,-.78,.24,hn,.24,8);for(let e=0;e<9;e++)n.box(1.76,.86+e*.44,1.47,.67,.052,.097,en);for(let e of[1.4,2.12])n.box(e,2.65,1.47,.062,4.04,.088,hn)}function R6(n,e,t){switch(e){case"tree":w6(n,t);break;case"rock":ox(n,t);break;case"shrub":ox(n,t);for(let i=0;i<3;i++)n.gem(-.51+i*.46,.46,.1,.13,.35,.12,i%2?Gr:Rl,.17*i,0,.78);break;case"lamp":T6(n);break;case"building":A6(n);break;case"arch":E6(n);break;case"tower":C6(n);break;case"ruin":n.slab(0,.16,0,3.56,.32,1.64,dn,.11,en),n.cyl(-.49,.94,-.08,.69,.69,1.57,rs,9,0,0,0,jt/2),n.cyl(-1.32,.94,-.08,.74,.74,.15,hn,9,0,0,0,jt/2),Mp(n,.66,1.03,.53,.77),n.beam(.52,1.55,-.08,1.2,2.55,-.13,.16,en,.13,7),n.beam(1.2,2.55,-.13,1.67,2.55,-.13,.17,hn,.16,7);break;case"detail":n.slab(-.22,.09,0,.93,.18,.69,dn,.06),n.slab(-.22,.34,0,.48,.36,.47,rs,.055),n.slab(-.12,.57,0,1.21,.22,.48,en,.063),n.gem(.54,.57,0,.26,.105,.24,en);for(let i=0;i<3;i++)n.box(.75,.1+i*.09,.39,.47,.089,.19,hn,0,0,.4-i*.19);break;case"fence":for(let i of[-1,1])n.slab(i*1.77,.1,0,.51,.2,.57,dn,.052),n.cyl(i*1.77,.57,0,.12,.16,.81,en,6),n.cyl(i*1.77,.98,0,.16,.16,.12,hn,6);for(let i of[.41,.78])n.beam(-1.77,i,0,1.77,i,0,.087,i>.5?hn:rs,.087,6);break}}var El=3944788,P6=9926344,cn=12034750,Es=6705525,bt=14922871,gh=16770996;function fo(n,e,t,i,s,r,a,o=0){n.place(e,t,i,o,()=>{n.cyl(0,r*.39,0,s*.92,s*.43,r*.52,a,5,0,.17),n.cyl(0,r*.73,0,0,s*.92,r*.17,13212643,5,0,.28),n.cyl(0,r*.094,0,s*.43,.01,r*.087,7492497,5,0,.12),n.gem(-s*.26,r*.47,s*.69,s*.09,r*.12,.019,16765681,.21,0,.77)})}function xh(n,e,t,i,s){n.cyl(e,s*.18,t,i*.91,i,s*.36,El,8),n.cyl(e,s*.44,t,i*.79,i*.91,s*.16,bt,8),n.cyl(e,s*.67,t,i*.7,i*.77,s*.31,Es,8),n.cyl(e,s*.9,t,i*.71,i*.72,s*.13,cn,8)}function wu(n,e,t,i,s){xh(n,e,t,s*1.43,i*.19),n.cyl(e,i*.51,t,s*.57,s*.81,i*.64,cn,8);for(let r=0;r<4;r++){let a=r*jt/2;n.beam(e+Math.sin(a)*s*.72,i*.24,t+Math.cos(a)*s*.72,e+Math.sin(a)*s*.53,i*.79,t+Math.cos(a)*s*.53,s*.076,bt,s*.064,5)}n.cyl(e,i*.85,t,s*.99,s*.57,i*.08,Es,8),n.cyl(e,i*.9,t,s*.99,s*.99,i*.027,bt,8),n.cyl(e,i*.955,t,s,s*.88,i*.07,cn,8)}function ph(n,e,t,i,s,r,a,o){for(let l of[-1,1]){let c=[[l*s*.5,0],[l*s*.475,r*.32],[l*s*.395,r*.54],[l*s*.24,r*.79],[0,r]];for(let h=0;h<4;h++)n.beam(e+c[h][0],t+c[h][1],i,e+c[h+1][0],t+c[h+1][1],i,a,o,a*.98,6)}}function I6(n,e,t,i,s,r,a){let o=t-r*.49,l=t+r*.17,c=t+r*.51;n.quad([e-s*.5,o,i],[e+s*.5,o,i],[e+s*.5,l,i],[e-s*.5,l,i],a,.4),n.tri([e-s*.5,l,i],[e+s*.5,l,i],[e,c,i],a,.42),n.tri([e-s*.47,o+.03,i+.01],[e,l,i+.01],[e+s*.17,o+.03,i+.01],8549311,.35);for(let h of[-1,1])n.beam(e+h*s*.5,o,i+.035,e+h*s*.5,l,i+.035,.029,bt,.029,5),n.beam(e+h*s*.5,l,i+.035,e,c,i+.035,.03,bt,.03,5),n.beam(e,o+r*.24,i+.039,e+h*s*.47,l,i+.039,.02,13214637,.019,4);n.box(e,t,i+.036,.03,r*.94,.034,bt)}function xx(n,e,t,i,s){n.cyl(e,t,i,s,s,.075,5327206,16,0,0,jt/2);for(let r=0;r<12;r++){let a=r*Tn/12,o=(r+1)*Tn/12,l=[e+s*.86*Math.sin(a),t+s*.86*Math.cos(a),i+.055],c=[e+s*.86*Math.sin(o),t+s*.86*Math.cos(o),i+.055];n.tri([e,t,i+.062],c,l,[11038652,7772605,12881831][r%3],.55),n.beam(e,t,i+.091,l[0],l[1],i+.091,.022,bt,.02,4)}n.torus(e,t,i+.076,s,.053,bt,24),n.gem(e,t,i+.11,s*.21,s*.21,.069,gh,0,0,.83)}function k6(n,e){let i=e%2?.14:-.14;n.beam(0,0,0,i,1.45,-.08,.33,El,.25,7),n.beam(i,1.44,-.08,-.18,2.91,.09,.25,7955331,.145,7),n.beam(-.18,2.89,.09,.1,4.37,.021,.15,cn,.069,7);for(let s=0;s<8;s++){let r=s*2.34+e*.49,a=s<4?1.4:.93,o=2.17+s*.27,l=Math.sin(r)*a,c=Math.cos(r)*a;n.beam(-.1,o-.69,.05,l*.75,o-.37,c*.7,.121,7955331,.074,6),n.beam(l*.75,o-.37,c*.7,l,o+.13,c,.075,cn,.043,6),n.beam(l*.71,o-.34,c*.67,l*1.16,o-.084,c*.63,.051,bt,.019,5),n.motion(1,s*.37,.032,()=>{fo(n,l,o-.06,c,.21,.91,s%2?11106236:9934542,r),fo(n,l*.91+.18,o-.25,c*.89,.123,.68,9152972,r+.52)})}fo(n,.1,4.13,.021,.39,1.44,12815312,.5);for(let s=0;s<5;s++){let r=s*Tn/5;n.beam(0,.46,0,.65*Math.cos(r),.034,.71*Math.sin(r),.14,7955338,.045,5)}}function L6(n,e){for(let t=0;t<3;t++){let i=(t-1)*.68,s=.22*Math.sin(t*2.01),r=t===1?.78:.47;n.gem(i,r*.37,s,r,r*.62,r*.82,[5850470,5983349,6444147][t],.19*t,e*.3+t),n.gem(i-.051,r*.5,s+r*.58,r*.61,r*.31,r*.3,9856689,.24),fo(n,i-.06,r*.49,s+r*.42,r*.26,r*.99,t%2?9790909:11764681,.6*t)}}function D6(n){xh(n,0,0,.41,.47),n.cyl(0,.95,0,.085,.15,1.04,cn,6);for(let e of[-1,1])n.beam(0,1.32,0,e*.39,1.69,0,.065,bt,.055,5),n.beam(e*.39,1.69,0,e*.32,2.11,0,.055,bt,.037,5),n.beam(e*.32,2.11,0,0,2.39,0,.04,bt,.026,5);n.motion(3,.59,.045,()=>{n.gem(0,1.89,0,.14,.31,.13,14922485,0,0,.88)}),n.gem(0,2.44,0,.095,.14,.099,gh)}function N6(n){n.slab(0,.23,0,6.61,.46,4.88,El,.19,9730974),n.slab(0,.53,0,6.18,.18,4.39,cn,.063),n.slab(0,1.91,-.03,5.73,2.56,3.98,7891333,.15,cn);for(let e of[-1,1]){n.quad([e*3.17,3,2.24],[e*3.17,3,-2.24],[0,4.86,-2.24],[0,4.86,2.24],e===1?4932968:6641277),n.box(e*3.12,3.01,0,.19,.15,4.54,bt),n.beam(e*3.18,3.02,2.23,0,4.88,2.23,.12,cn,.12,6),n.beam(e*3.18,3.02,-2.23,0,4.88,-2.23,.1,bt,.1,6);for(let t=0;t<4;t++){let i=-1.74+t*1.1;n.beam(e*3.13,3.056,i,0,4.9,i,.043,10324380,.042,5)}}n.tri([-3.01,3.01,2.17],[3.01,3.01,2.17],[0,4.81,2.17],8482953),n.tri([3.01,3.01,-2.17],[-3.01,3.01,-2.17],[0,4.81,-2.17],Es),n.beam(0,4.89,-2.31,0,4.89,2.31,.077,bt,.077,6);for(let e of[-1,1]){n.gem(0,5.1,e*2.18,.13,.32,.13,bt),I6(n,e*1.86,1.92,2.036,.74,1.62,e===1?12027576:9475772);for(let t=0;t<3;t++){let i=-1.68+t*1.69;n.slab(e*3,.86,i,.61,.57,.6,El,.1,cn),n.beam(e*3.2,.91,i,e*2.76,2.73,i,.17,cn,.11,6),n.cyl(e*2.9,3.18,i,.12,.21,.49,bt,5),n.cyl(e*2.9,3.53,i,0,.14,.29,bt,5)}}n.slab(0,1.21,2.071,1.25,1.29,.29,El,.11),n.tri([-.53,1.8,2.23],[.53,1.8,2.23],[0,2.31,2.23],El),ph(n,0,1.35,2.32,1.38,1.17,.064,bt);for(let e of[-1,1])n.box(e*.66,1.02,2.32,.112,.7,.14,cn);xx(n,0,3.4,2.23,.58);for(let e=0;e<3;e++)n.slab(0,.13+e*.13,2.76-e*.2,2.22-e*.12,.21,.44,9930652,.057)}function U6(n){for(let e of[-1,1])wu(n,e*3.24,0,2.76,.44),wu(n,e*2.76,.054,2.45,.24),n.cyl(e*3.24,3.1,0,.14,.31,.68,Es,6),n.gem(e*3.24,3.54,0,.17,.32,.16,bt,0,0,.15);ph(n,0,2.41,0,6.47,2.74,.26,Es),ph(n,0,2.41,.248,6.46,2.74,.074,bt),ph(n,0,2.27,.116,5.55,2.44,.094,cn),ph(n,0,2.27,.235,5.55,2.44,.037,gh);for(let e of[-1,1])n.beam(e*2.81,2.43,0,e*3.34,3.15,0,.12,cn,.084,6),n.gem(e*1.23,4.58,.073,.17,.27,.117,14000869,0,0,.54);n.gem(0,5.19,0,.269,.36,.24,bt),n.gem(0,5.19,.205,.125,.2,.067,14858234,0,0,.7)}function F6(n){xh(n,0,0,2.34,.96),n.cyl(0,1.19,0,1.35,1.67,.56,Es,8),n.cyl(0,1.75,0,.9,1.34,.56,cn,8),n.cyl(0,2.17,0,.87,.91,.3,bt,8),n.cyl(0,2.64,0,.51,.87,.72,Es,8);for(let t=0;t<6;t++){let i=t*Tn/6+.22,s=3.18*Math.sin(i),r=2.1*Math.cos(i),a=t%2?3.71:4.3;xh(n,s,r,.62,.69),n.beam(s,.65,r,s*.84,a*.55,r*.84,.22,cn,.135,6),n.beam(s*.84,a*.55,r*.84,s*.47,a*.84,r*.47,.16,cn,.107,6),n.beam(s*.47,a*.84,r*.47,0,3.5,0,.13,bt,.079,6),fo(n,s*.86,a*.49,r*.86,.23,1.08,10383553,i)}n.cyl(0,3.21,0,.31,.59,.64,bt,8);let e=5.46;n.motion(4,.15,0,()=>{n.torus(0,e,0,1.84,.039,bt,40,.4,.25),n.torus(0,e,0,1.66,.023,cn,40,-.54,.72);for(let t=0;t<8;t++){let i=t*Tn/8;n.gem(Math.sin(i)*1.85,e+Math.cos(i)*1.63,Math.cos(i)*.7,.123,.123,.123,t%2?P6:gh)}}),n.motion(3,1.24,.1,()=>{n.gem(0,e,0,.77,1.19,.77,10320330,0,.45),n.gem(.17,e+.2,.63,.13,.29,.1,15650047,-.3,.41,.79),n.torus(0,e+.01,0,.92,.03,14991502,24,jt/2-.33,.4)});for(let t of[-1,1])n.beam(t*2.34,1.04,0,t*2.51,3.48,0,.16,Es,.14,6),n.beam(t*2.51,3.48,0,t*2.26,5.89,0,.14,cn,.104,6),n.beam(t*2.26,5.89,0,t*1.01,7.61,0,.107,bt,.081,6),n.beam(t*1.01,7.61,0,0,8.39,0,.081,bt,.047,6);n.gem(0,8.41,0,.18,.35,.18,gh,0,0,.39)}function z6(n,e,t){switch(e){case"tree":k6(n,t);break;case"rock":L6(n,t);break;case"shrub":for(let i=0;i<6;i++){let s=i*2.4;fo(n,Math.sin(s)*.57,.04,Math.cos(s)*.39,.2+.07*(i%2),.69+.29*(i%3),i%2?10254527:11833277,s)}break;case"lamp":D6(n);break;case"tower":F6(n);break;case"building":N6(n);break;case"arch":U6(n);break;case"ruin":wu(n,-1.27,0,2.36,.36),wu(n,1.32,.04,1.12,.37),n.beam(-1.27,2.29,0,-.63,2.81,0,.145,cn,.113,6),n.beam(-.63,2.81,0,.24,2.96,0,.11,bt,.084,6),xx(n,-.21,1.4,.12,.64),n.slab(.65,.21,.46,.83,.42,.75,Es,.09,cn),n.gem(1.18,.31,.52,.45,.33,.31,10917290,.23,.38);break;case"detail":n.slab(-.39,.081,.06,.81,.162,.61,Es,.05,bt),n.slab(-.39,.19,.06,.78,.068,.6,13350821,.02),n.slab(-.39,.248,.06,.82,.071,.62,7955075,.024),n.gem(-.39,.3,.06,.105,.047,.15,bt),fo(n,.46,0,-.16,.22,.63,12355796,t*.5),n.cyl(.17,.045,.42,.16,.19,.09,bt,8);break;case"fence":for(let i of[-1,1])xh(n,i*1.76,0,.27,.27),n.cyl(i*1.76,.53,0,.081,.113,.58,cn,6),n.gem(i*1.76,.95,0,.11,.2,.11,bt);for(let i of[.34,.69])n.box(0,i,0,3.52,.057,.08,bt);for(let i=-2;i<=2;i++)n.torus(i*.56,.52,0,.205,.115,Es,8);break}}function uo(n){return new _t({vertexColors:!0,side:In,uniforms:{clock:n},vertexShader:`
      attribute vec4 scenicMotion;uniform float clock;varying vec3 paint;varying float penumbra;
      void main(){
        vec3 p=position,n=normal;float mode=scenicMotion.x;
        if(mode>.5&&mode<1.5){p.x+=sin(clock*1.18+scenicMotion.y*1.7+p.z*.48)*scenicMotion.z;}
        if(mode>1.5&&mode<2.5){
          vec2 center=scenicMotion.yz;float a=clock*.17,c=cos(a),s=sin(a);mat2 r=mat2(c,s,-s,c);
          p.xy=r*(p.xy-center)+center;n.xy=r*n.xy;
        }
        if(mode>2.5&&mode<3.5)p.y+=sin(clock*1.18+scenicMotion.y)*scenicMotion.z;
        if(mode>3.5){float phi=clock*scenicMotion.y;mat2 rot=mat2(cos(phi),sin(phi),-sin(phi),cos(phi));p.xz=rot*p.xz;n.xz=rot*n.xz;}
        vec3 vn=normalize(normalMatrix*n);vec3 dl=normalize(mat3(viewMatrix)*vec3(-.64,.89,.47));
        float key=dot(vn,dl),fill=dot(vn,normalize(mat3(viewMatrix)*vec3(.62,.52,-.70)));
        float lit=smoothstep(-.12,.16,key)*.34+smoothstep(.32,.62,key)*.29+smoothstep(.7,.95,key)*.10;
        vec3 shade=mix(vec3(.39,.42,.62),vec3(1.21,1.12,.98),lit)+max(0.,fill)*vec3(.016,.065,.084);
        float foot=mix(.73,1.,smoothstep(-.05,1.26,p.y));float bright=scenicMotion.w;
        paint=mix(color*shade*foot,color*1.18,bright);penumbra=1.-lit;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec3 paint;varying float penumbra;void main(){
      gl_FragColor=vec4(paint,1.);
      #include <colorspace_fragment>
    }`})}function Tu(n,e=1){let t=new Map,i={value:0},s=uo(i),r=null,a=null;function o(){return r||(a=o6(),r=uo(i),r.map=a,r.alphaTest=.39,r.shadowSide=In,r.uniforms.paintAtlas={value:a},r.vertexShader=`varying vec2 sprayUV;
`+r.vertexShader.replace("vec3 p=position,n=normal;","sprayUV=uv;vec3 p=position,n=normal;"),r.fragmentShader=`uniform sampler2D paintAtlas;varying vec2 sprayUV;
`+r.fragmentShader.replace("gl_FragColor=vec4(paint,1.);","vec4 leaf=texture2D(paintAtlas,sprayUV);if(leaf.a<.39)discard;gl_FragColor=vec4(paint*leaf.rgb,1.);"),r)}function l(c,h=0){let f=((h|0)%6+6)%6,u=c+"/"+f;if(!t.has(u)){let m=(Number(e)||1)^n*29693+f*62563;for(let y=0;y<c.length;y++)m=Math.imul(m^c.charCodeAt(y),16777619);let g=lx(m);([vp,vp,S6,R6,z6][n]||vp)(g,c,f),t.set(u,g.finish())}let d=t.get(u),p=new at,x=new wt(d,d.hasAttribute("uv")?o():s);return x.name=c,p.name="scenery-"+n+"-"+u,p.add(x),p}return{make:l,tick(c){i.value=c},dispose(){for(let c of t.values())c.dispose();t.clear(),s.dispose(),r?.dispose(),a?.dispose()}}}function rr(n,e){let t=lx(n);return e(t),t.finish()}var{sin:Ut,cos:pn,PI:xn}=Math,Vr=xn*2,Kn=5464155,Oi=3489347,zi=9080954,Pl=6716756,or=11699285,po=4212299,En=5465720,An=11121580,ya=14078911,On=2570055,Mx=2502461,Cs=15969610,yh=7795691,Jn=[-1,1];function Tp(n,e,t,i,s,r){let a=[],o=[];for(let c=0;c<7;c++){let h=c*Vr/7+.31,f=i*n.range(.84,1.03);a.push([e+Ut(h)*f,.042,t+pn(h)*f*.72]),o.push([e+Ut(h)*f*.83-.08,s*n.range(.72,1.04),t+pn(h)*f*.63])}for(let c=0;c<7;c++){let h=(c+1)%7;n.quad(a[h],a[c],o[c],o[h],[Kn,6517094,4806231][(c+r)%3]),n.tri(o[h],o[c],[e-.11,s*1.07,t+.055],c%3?Pl:7832938)}}function vx(n,e,t,i,s,r=0){for(let a=0;a<7;a++){let o=a*2.4+r,l=Ut(o),c=pn(o),h=c,f=-l,u=s*(.61+.34*(a%3)/2),d=g=>[e+l*u*g,t+s*(.14+.6*Ut(g*2.14))*(1+.19*Ut(o)),i+c*u*g],p=d(0),x=d(.56),m=d(1);n.beam(...p,...x,.014*s,7506785,.012*s,3),n.beam(...x,...m,.012*s,7506785,.005*s,3);for(let g=1;g<7;g++){let y=g/7,_=d(y),b=s*(.056+.19*Ut(y*xn))*(.9+.08*pn(o));for(let w of Jn){let M=[_[0]+h*w*b+l*.1*s,_[1]+.092*s,_[2]+f*w*b+c*.1*s],v=[_[0]+h*w*b*.43+l*.092*s,_[1]+.071*s,_[2]+f*w*b*.43+c*.092*s],S=d(y-.083);n.tri(S,M,v,a%2?7116647:8562807),n.tri(_,v,M,a%2?4880738:5865050)}}}}function O6(n,e,t,i,s,r){for(let a=0;a<3;a++){let o=r+a*2.5,l=s*(.96+.29*a),c=s*(.28-.053*a),h=e+Ut(o)*s*.11,f=i+pn(o)*s*.1;n.motion(1,r+a*.54,s*.061,()=>{for(let u=0;u<6;u++){let d=u*Vr/6,p=(u+1)*Vr/6,x=(b,w,M,v)=>[h+Ut(b)*c*w+v,t+l*M,f+pn(b)*c*w],m=x(d,.69,0,0),g=x(p,.69,0,0),y=x(d,1,.32,s*.015),_=x(p,1,.32,s*.015);n.quad(m,g,_,y,a===2?16770200:16746286,.97),n.tri(y,_,[h+s*.17*Ut(o),t+l,f+s*.09*pn(o)],a===2?16770976:u%3?16752957:16741418,.97)}})}}function mo(n,e,t,i,s,r=0){n.place(e,t,i,0,()=>{n.cyl(0,.11,0,.35,.46,.22,Oi,8),n.cyl(0,.4,0,.19,.24,.42,Kn,6),n.cyl(0,.69,0,.39,.19,.19,or,8),n.cyl(0,.84,0,.48,.39,.13,po,8),n.cyl(0,.92,0,.38,.38,.028,16754765,8,0,.92);for(let a=0;a<5;a++){let o=a*Vr/5;n.beam(Ut(o)*.35,.73,pn(o)*.35,Ut(o)*.46,1.13,pn(o)*.46,.046,or,.022,5)}O6(n,0,.92,0,.44,r)},s)}function Il(n,e,t,i=6,s=.2,r=.073){for(let a=0;a<i;a++){let o=(a+.5)/i,l=e[0]+(t[0]-e[0])*o,c=e[1]+(t[1]-e[1])*o-s*Ut(xn*o),h=e[2]+(t[2]-e[2])*o;n.torus(l,c,h,r,.22,a%2?or:po,6,0,a%2?.66:0)}}function ar(n,e,t,i,s,r=!1){n.slab(e,.16,t,s*1.34,.32,s*1.28,Oi,.13,zi),n.slab(e,.4,t,s*1.12,.19,s*1.1,Kn,.065,zi);let a=Math.max(2,Math.round((i-.69)/.49)),o=(i-.66)/a;for(let l=0;l<a;l++)n.slab(e+(r?.036*Ut(l*1.8):0),.51+(l+.5)*o,t,s*(1-.03*Ut(l)),o-.023,s*.97,[Kn,6451302,5859167,6582886][l%4],.055,l%3===1?Pl:zi);if(i>1.85){n.slab(e,i*.61,t+s*.48,s*.62,.65,.09,Oi,.042,Kn),n.slab(e,i*.61,t+s*.54,s*.5,.52,.045,Kn,.029,zi);for(let l of Jn)n.beam(e,i*.61+.18,t+s*.568,e+l*s*.15,i*.61,t+s*.568,.026,or,.02,4);n.gem(e,i*.61-.095,t+s*.57,.048,.086,.018,12493174)}n.slab(e,i-.055,t,s*(r?.91:1.24),.19,s*(r?1:1.22),Oi,.073,r?Pl:zi)}function kl(n,e,t,i,s,r,a,o=11,l=0,c=xn){for(let h=0;h<o;h++){let f=l+(c-l)*(h+.018)/o,u=l+(c-l)*(h+.981)/o,d=(v,S,T)=>[e+pn(v)*S,t+Ut(v)*S,i+T],p=d(f,r,a/2),x=d(u,r,a/2),m=d(f,s,a/2),g=d(u,s,a/2),y=d(f,r,-a/2),_=d(u,r,-a/2),b=d(f,s,-a/2),w=d(u,s,-a/2),M=[8884349,6845802,8161398,7568751][h%4];n.quad(m,p,x,g,M),n.quad(y,b,w,_,Kn),n.quad(p,y,_,x,h%4?zi:Pl),n.quad(b,m,g,w,Oi),n.quad(b,y,p,m,Kn),n.quad(g,x,_,w,Kn)}}function B6(n){for(let e of Jn)ar(n,e*3.04,0,2.39,1.06),n.slab(e*3.04,.57,.68,.89,.65,.65,Oi,.1,zi),mo(n,e*3.04,.88,.72,.77,e),n.box(e*2.75,2.1,.29,.16,2.62,.19,po);kl(n,0,2.31,0,2.63,3.49,1.23,13),n.slab(0,5.38,.61,.49,.62,.29,Kn,.065,11838858),n.gem(0,5.38,.82,.112,.192,.048,15186037,0,0,.22);for(let e=-4;e<=4;e++){let t=e*.46,i=2.29+Math.sqrt(Math.max(0,2.68**2-t*t)),s=3.48+Math.abs(e)*.035;n.box(t,(i+s)/2,-.17,.098,i-s,.105,po),n.cyl(t,s-.14,-.17,.07,.003,.28,po,4)}n.box(0,3.91,-.17,4.32,.12,.17,or);for(let e of Jn)Il(n,[e*3.03,3.14,.66],[e*1.69,4.62,.55],11,.28,.092)}function G6(n){n.slab(0,.21,0,6.83,.42,4.67,Oi,.18,zi);for(let e of Jn){for(let t=0;t<3;t++){let i=-1.73+t*1.72;ar(n,e*2.63,i,2.67,.75),n.beam(e*3.18,.39,i,e*2.67,2.08,i,.23,Kn,.17,4)}n.slab(e*2.53,1.56,-.09,.51,2.24,3.82,Kn,.073,zi);for(let t=0;t<5;t++)n.box(e*2.8,.7+t*.41,0,.073,.039,3.65,Oi)}for(let e=0;e<5;e++)kl(n,0,2.38,-1.71+e*.85,2.26,2.87,.82,9);n.slab(0,1.85,-2.04,4.76,2.92,.3,Oi,.11),kl(n,0,2.35,1.94,2.21,2.98,.48,11);for(let e of Jn)ar(n,e*2.59,2,2.47,.75),mo(n,e*2.38,.3,2.48,.84,e);for(let e=0;e<3;e++)n.slab(0,.085+e*.105,2.66-e*.26,2.68-e*.07,.17,.45,Kn,.047,zi);mo(n,.21,.24,-1.06,1.33,2.4);for(let e=0;e<3;e++)Il(n,[-2.43,2.49,-.94+e*1.13],[2.43,2.49,-.94+e*1.13],17,.61,.081)}function V6(n){n.slab(0,.23,0,6.49,.46,4.79,Oi,.17,zi);for(let e of Jn)ar(n,e*2.58,-.43,3.02,.91),n.slab(e*2.65,.59,1.14,.96,.69,1.21,Kn,.12,Pl),mo(n,e*2.65,.95,1.16,1.03,e);for(let e=0;e<10;e++){let t=1.87-e*.055;n.cyl(0,.61+e*.48,-.22,t*.995,t,.455,[Kn,6911338,5858399][e%3],9,e%2?.19:.34)}n.cyl(0,5.23,-.22,1.73,1.32,.41,Oi,9),n.cyl(0,5.48,-.22,1.76,1.76,.14,zi,9);for(let e=0;e<6;e++){let t=e*Vr/6;n.beam(Ut(t)*1.21,5.47,pn(t)*1.21-.22,Ut(t)*1.1,6.96,pn(t)*1.1-.22,.13,po,.099,6)}mo(n,0,5.43,-.22,1.1,1.3),n.cyl(0,7.08,-.22,1.44,1.56,.26,Oi,9),n.cyl(0,7.62,-.22,.42,1.47,.83,5399403,9),n.cyl(0,8.15,-.22,.16,.4,.25,or,8),n.gem(0,8.43,-.22,.16,.28,.16,or),kl(n,0,1.46,1.41,.69,1.07,.29,7),n.box(0,1.12,1.56,1.38,.73,.076,po);for(let e=-2;e<=2;e++)n.box(e*.21,1.53,1.67,.09,1.29,.057,or);Il(n,[-2.58,3,-.21],[-1.39,4.63,-.09],14,.38,.089)}function H6(n,e,t){switch(e){case"tower":V6(n);break;case"building":G6(n);break;case"arch":B6(n);break;case"tree":{let i=4.49+.29*(t%4);ar(n,0,0,i,1,!0);for(let s=0;s<3;s++){let r=t*.8+s*2.28,a=Ut(r),o=pn(r);n.beam(a*.39,i-.24,o*.37,a*.86,i+.45,o*.62,.16,5787465,.083,6),n.beam(a*.86,i+.45,o*.62,a*1.1,i+.61,o*.84,.083,7364177,.028,5),vx(n,a*.41,i-.07,o*.42,.55,r)}Il(n,[.39,i-.07,.47],[.56,i-1.84,.5],13,0,.075);break}case"shrub":vx(n,0,0,0,.91,t*.52);for(let i=0;i<4;i++){let s=(i-1.5)*.29,r=Ut(i*2.1)*.23,a=.21+.11*(i%2);n.cyl(s,a*.5,r,.035,.049,a,13024401,5),n.cyl(s,a+.055,r,.045,.13+.028*(i%2),.107,i%2?12882795:11258272,7)}break;case"rock":Tp(n,-.33,0,.82,.94,t),Tp(n,.6,.24,.53,.49,t+2);break;case"lamp":ar(n,0,0,1.19,.48),mo(n,0,1.21,0,.83,t);break;case"ruin":ar(n,-1.04,0,1.66,.8,!0),ar(n,1.25,-.08,.95,.69,!0),kl(n,-.05,1.62,0,.83,1.26,.73,4,xn*.57,xn),Tp(n,.36,.48,.63,.41,t);break;case"detail":n.slab(-.16,.088,0,1.21,.176,.73,Oi,.062,zi),n.slab(-.16,.197,0,1.02,.067,.58,Kn,.029,Pl),n.torus(-.16,.24,0,.172,.18,or,10,xn/2),n.cyl(.64,.22,.18,.13,.15,.41,9732456,7);break;case"fence":for(let i of Jn)ar(n,i*1.69,0,.87,.38),n.gem(i*1.69,.95,0,.112,.18,.112,or);Il(n,[-1.69,.79,0],[1.69,.79,0],18,.28,.104);break}}function Au(n,e,t,i,s,r,a=0){n.place(e,t,i,a,()=>{n.slab(0,0,0,s,r,.11,En,.047),n.box(0,0,.073,s-.12,r-.14,.075,On);let o=4,l=3,c=(s-.19)/o,h=(r-.2)/l;for(let f=0;f<o;f++)for(let u=0;u<l;u++){let d=(f-(o-1)/2)*c,p=(u-1)*h;n.box(d,p,.128,c-.037,h-.037,.034,[3427189,4744070,5729683,4279160][(f+u*2)%4]),n.box(d,p+.026,.152,c-.08,.012,.016,8558502)}})}function yx(n,e,t,i,s=1){n.place(e,t,i,0,()=>{n.cyl(0,.11,0,.29,.44,.22,En,8),n.cyl(0,.54,0,.13,.18,.71,ya,6),n.cyl(0,.95,0,.34,.14,.19,On,6),n.cyl(0,1.24,0,.26,.28,.39,yh,6,0,.87),n.cyl(0,1.49,0,.16,.31,.13,An,8),n.cyl(0,1.55,0,.1,.17,.047,Cs,8);for(let r=0;r<3;r++){let a=r*Vr/3;n.beam(Ut(a)*.28,.98,pn(a)*.28,Ut(a)*.27,1.47,pn(a)*.27,.025,En,.021,4)}},s)}function W6(n,e){n.cyl(-.1,2.39,-.16,1.58,1.58,4.79,On,10,0,0,0,xn/2);for(let t=-2;t<=2;t++){let i=t*.91;n.cyl(i,2.39,-.16,1.63,1.63,.82,[ya,12830388,An,12896189,ya][t+2],10,0,0,0,xn/2),n.box(i,2.87,1.32,.69,.57,.14,Mx,-.06),n.box(i,2.9,1.4,.55,.39,.055,t===1?13021813:4489868,-.06,0,0,.23),n.box(i-.15,2.99,1.43,.17,.056,.031,yh,-.06,0,0,.43),n.box(i,1.95,1.45,.64,.078,.083,Cs)}for(let t of Jn)for(let i of Jn)n.beam(t*1.42,1.49,i*.83,t*2.07,.34,i*1.38,.15,En,.2,6),n.slab(t*2.1,.19,i*1.4,1.07,.33,.61,On,.08,An);n.cyl(2.66,2.39,-.16,.98,1.48,.77,An,10,0,0,0,-xn/2);for(let t of Jn)n.cyl(-2.7,2.3,t*.61-.16,.56,.31,.87,On,9,0,0,0,xn/2),n.cyl(-3.15,2.3,t*.61-.16,.47,.49,.058,5401717,9,0,0,0,xn/2),n.cyl(-3.19,2.3,t*.61-.16,.3,.3,.043,6736076,9,0,.46,0,xn/2);n.slab(-.45,3.99,-.18,1.49,.39,1.2,En,.15,An),n.beam(-.37,4.05,-.13,-.99,5.07,-.27,.097,Cs),Au(n,-1.23,5,-.29,2.45,1.12,-.15-e*.09)}function q6(n){for(let t of Jn){n.slab(t*3.12,.15,0,1.19,.3,1.43,On,.11,En),n.slab(t*3.12,.74,0,.82,1.15,1.04,En,.12,ya);for(let i=0;i<3;i++)n.box(t*3.11,.48+i*.22,.544,.57,.074,.042,i===1?Cs:Mx)}let e=(t,i,s)=>[pn(t)*3.29*i,1.1+Ut(t)*3.76*i,s];for(let t=0;t<16;t++){let i=-.19+(xn+.38)*(t+.018)/16,s=-.19+(xn+.38)*(t+.978)/16,r=.41,a=-.44,o=.895,l=1.1,c=t%4===1?En:An,h=(f,u,d)=>e(d,f,u);if(n.quad(h(o,r,i),h(l,r,i),h(l,r,s),h(o,r,s),c),n.quad(h(o,a,s),h(l,a,s),h(l,a,i),h(o,a,i),On),n.quad(h(l,r,s),h(l,r,i),h(l,a,i),h(l,a,s),ya),n.quad(h(o,r,i),h(o,r,s),h(o,a,s),h(o,a,i),On),n.quad(h(o,r,i),h(o,a,i),h(l,a,i),h(l,r,i),En),n.quad(h(o,r,s),h(l,r,s),h(l,a,s),h(o,a,s),En),n.quad(h(.914,.424,i+.035),h(.945,.424,i+.035),h(.945,.424,s-.035),h(.914,.424,s-.035),t%5===1?Cs:yh,.8),t%3===1){let f=(i+s)/2,u=e(f,1.1,0);n.box(...u,.34,.34,.98,On,f-xn/2)}}}function X6(n){n.cyl(0,.21,0,2,2.45,.42,On,8),n.cyl(0,.59,0,1.33,1.81,.38,En,8);for(let e=0;e<4;e++){let t=e*xn/2+.62,i=pn(t),s=Ut(t);n.slab(i*2.18,.19,s*2.18,1.12,.38,1.12,An,.12),n.beam(i*2.18,.43,s*2.18,i*.57,3.94,s*.57,.155,An,.12,6)}n.cyl(0,2.52,0,.47,.67,3.36,On,8);for(let e=0;e<4;e++)n.cyl(0,1.05+e*.77,0,.61,.66,.129,e===2?Cs:An,8);n.cyl(0,4.19,0,.98,.68,.35,En,10),n.motion(4,.19,0,()=>{n.cyl(0,4.67,0,.53,.82,.58,ya,8);let e=[0,5.53,-.43],t=14,i=2.45,s=(r,a,o=0)=>{let l=Ut(r)*a,c=.218*a*a+o;return[pn(r)*a,e[1]+l*.73+c*.68,e[2]-l*.68+c*.73]};for(let r=0;r<t;r++){let a=Vr*r/t,o=Vr*(r+1)/t;for(let l=0;l<3;l++){let c=i*(l+.02)/3,h=i*(l+.984)/3;n.quad(s(a+.004,c),s(a+.004,h),s(o-.004,h),s(o-.004,c),[ya,12831938,An,13357247][(r+l)%4])}n.beam(...s(a,0,-.14),...s(a,i,-.03),.042,En,.053,4),n.beam(...s(a,i),...s(o,i),.037,Cs,.037,5),r%5===0&&n.beam(...s(a,i*.83),0,7.7,1.82,.057,An,.038,5)}n.gem(0,7.7,1.82,.21,.27,.21,Cs),n.gem(0,7.85,1.97,.094,.12,.09,yh,0,0,.81)})}function _x(n,e,t,i){n.slab(e,.16,t,.81,.32,.76,On,.06,An),n.cyl(e,i*.51,t,.16,.24,i,En,6),n.cyl(e,i*.84,t,.24,.24,.21,Cs,6)}function Y6(n,e,t){switch(e){case"tower":X6(n);break;case"building":W6(n,t);break;case"arch":q6(n);break;case"tree":{_x(n,0,0,4.65);let i=.24*(t-2);for(let s of Jn)n.beam(0,3.19,0,s*1.22,4.55,0,.067,ya),Au(n,s*.93,4.65,-.06,1.72,2.19,i+s*.22);yx(n,0,4.67,.03,.55);break}case"lamp":yx(n,0,0,0,1.51);break;case"fence":for(let i of Jn)_x(n,i*1.8,0,1.07);for(let i of[.54,.96])n.beam(-1.78,i,0,1.78,i,0,.057,i>.8?Cs:An);break;case"ruin":n.slab(-.34,.39,-.12,3.41,.76,1.34,En,.14,An),n.cyl(-.68,1.08,.46,.86,.99,1.12,On,10,0,0,xn/2);for(let i=0;i<9;i++){let s=i*Vr/9;n.tri([-.68,1.08,1.05],[-.68+pn(s)*.74,1.08+Ut(s)*.74,1.05],[-.68+pn(s+.49)*.54,1.08+Ut(s+.49)*.54,1.16],i%2?An:En)}n.cyl(-.68,1.08,1.1,.2,.23,.21,Cs,8,0,0,xn/2),Au(n,1.1,1.8,-.46,1.55,1.71,.49);break;case"shrub":case"rock":{let i=e==="rock",s=i?1:.66;n.place(0,0,0,t*.51,()=>{for(let r=0;r<(i?2:1);r++){let a=r*.75-.28,o=r*.2,l=i?.73:.35,h=[[-.74,.14,-.42],[-.49,.48,-.61],[.22,.93,-.46],[.69,.61,-.15],[.56,.22,.19],[.21,.31,.39],[-.23,.05,.56],[-.65,.08,.25]].map(([d,p,x])=>[a+d,p*l+.037,o+x]),f=h.map(([d,p,x])=>[d,p-.089,x-.026]),u=[a+.047,l*.66,o+.008];for(let d=0;d<h.length;d++){let p=(d+1)%h.length;n.tri(h[p],h[d],u,d===2?7571857:d===3?6848645:d%2?5663093:5926520),n.quad(h[d],h[p],f[p],f[d],On)}n.beam(a-.4,.44*l,o-.51,a+.2,.91*l,o-.44,.024,An,.016,4),n.beam(a+.2,.91*l,o-.44,a+.42,.55*l,o+.02,.022,An,.016,4)}i&&(n.torus(-.32,.3,.32,.24,.16,On,10,.49,0),n.beam(-.24,.19,.38,-.51,.48,.48,.038,En))},s);break}case"detail":n.slab(0,.021,0,.93,.042,.53,On,.019,An);for(let i=-2;i<=2;i++)n.box(i*.13,.049,.018,.054,.026,.34,i===2?11245682:En);n.box(.35,.061,.16,.16,.015,.041,yh,0,0,0,.5);break}}var Ap=`
 float starHash(vec2 p){return fract(sin(dot(p,vec2(19.61,87.179)))*15391.7);}
 float starField(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(starHash(i),starHash(i+vec2(1,0)),f.x),mix(starHash(i+vec2(0,1)),starHash(i+1.),f.x),f.y);}
 float starMist(vec2 p){return .57*starField(p)+.27*starField(p*2.08+3.)+.12*starField(p*4.13-1.)+.04*starField(p*8.52+7.);}
 vec3 starPoints(vec2 uv,float sc){
   vec2 p=uv*sc,i=floor(p);float v=starHash(i),size=.035+.105*pow(v,12.);
   vec2 f=fract(p)-vec2(.13+.74*starHash(i-17.),.13+.74*starHash(i+31.));
   float lum=(1.-smoothstep(size*.24,size,length(f)))*step(.71,v);
   return lum*mix(vec3(.45,.76,1.0),vec3(1.,.79,.56),starHash(i+94.))*(.42+.47*v);
 }
 vec3 orbitalVista(vec3 ray,float clock,vec2 pan){
  vec3 rayN=normalize(ray);vec3 basis=normalize(vec3(0.,-.613,-.790));
  vec3 vx=vec3(1,0,0),vy=normalize(cross(vx,basis));float facing=dot(rayN,basis);
  vec2 uv=vec2(dot(rayN,vx),dot(rayN,vy))/max(.15,facing);vec2 u=uv+pan*.00038;
  float gas=starMist(u*7.+vec2(4.,3.)),ribbon=exp(-pow((u.y+u.x*.38+.06+gas*.09)/.061,2.));
  vec3 c=vec3(.006,.009,.038)+vec3(.031,.018,.098)*gas+ribbon*gas*vec3(.10,.066,.23);
  c+=starPoints(u+7.,110.)+starPoints(u-.51,184.)*.43;
  vec2 center=vec2(.115+.097*sin(clock*.086),.029+.037*sin(clock*.071+1.));
  vec2 q=(u-center)/.129;float rr=dot(q,q),ang=-.39;
  vec2 k=mat2(cos(ang),sin(ang),-sin(ang),cos(ang))*q;
  float bands=length(vec2(k.x,k.y*3.75));
  float ring=smoothstep(1.09,1.145,bands)*(1.-smoothstep(1.78,1.82,bands));
  ring*=.51+.39*sin(bands*164.)*.5+.24*smoothstep(.02,.06,abs(bands-1.46));
  vec3 rc=mix(vec3(.24,.15,.16),vec3(.86,.60,.36),smoothstep(1.11,1.69,bands));
  c=mix(c,rc,ring*.84);
  c+=vec3(.13,.51,.71)*.43*exp(-abs(sqrt(rr)-1.)*68.);
  if(rr<1.){
   vec3 n=vec3(q,sqrt(1.-rr)),sun=normalize(vec3(-.67,.49,.45));
   float lat=asin(clamp(n.y,-1.,1.)),lon=atan(n.x,n.z)-clock*.082;
   float swirl=starMist(vec2(lon*2.9,lat*5.7)+vec2(sin(lat*12.)*.36,0.));
   float stripes=.5+.5*sin(lat*36.+swirl*6.3+.65*sin(lon*4.+lat*7.));
   vec3 body=mix(vec3(.046,.25,.40),vec3(.29,.76,.78),stripes*.61+swirl*.39);
   body=mix(body,vec3(.81,.73,.53),smoothstep(.54,.82,swirl+.12*sin(lat*18.))* .59);
   float light=smoothstep(-.13,.76,dot(n,sun)),atmo=pow(1.-n.z,3.);
   c=body*(.11+.91*light)+atmo*vec3(.13,.39,.48)*(.2+.8*light);
   if(k.y<0.)c=mix(c,rc,ring*.86);
  }
  vec2 m=(u-vec2(-.161+.044*cos(clock*.135),-.033+.097*sin(clock*.116)))/.032;
  float mr=dot(m,m);if(mr<1.){vec3 mn=vec3(m,sqrt(1.-mr));float l=max(0.,dot(mn,normalize(vec3(-.63,.52,.24))));
   c=vec3(.66,.32,.17)*(.10+l)*(.48+.50*starMist(m*7.));}
 return c;
}`;function j6(n){let e=new Ys(76,24,14),t={value:new be},i=new _t({uniforms:{clock:n,pan:t},side:Mn,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 uniform float clock;uniform vec2 pan;varying vec3 ray;
${Ap}
 void main(){
  gl_FragColor=vec4(orbitalVista(ray,clock,pan),1.);
  #include <colorspace_fragment>
 }`}),s=new wt(e,i);return s.frustumCulled=!1,s.renderOrder=4,s.name="Hesper \u2022 tidal giant",{mesh:s,pan:t}}function Z6(n){n.box(0,.17,0,1.64,.61,.88,On,-.15,0,.3);for(let e of Jn)n.beam(e*.45,.26,0,e*1.97,.48,e*.15,.069,An),Au(n,e*1.62,.71,0,1.81,.7,e*.32);n.cyl(0,.38,0,.24,.34,.56,En,8,0,0,xn/2)}function $6(n){for(let e=-1;e<=1;e++)ar(n,e*3.36,0,3.64,1.03,e===1),e<1&&kl(n,(e+.5)*3.36,2.7,-.06,1.38,1.91,1.01,9),e!==1&&mo(n,e*3.36,3.65,0,.82,e+2);Il(n,[-3.36,3.33,.63],[.07,3.33,.63],19,.76,.105)}function bx(n,e){let t=uo(n);return t.vertexShader=`varying vec3 objectPos;varying vec3 faceN;varying float etched;
`+t.vertexShader.replace("vec3 p=position,n=normal;","objectPos=position;faceN=normal;etched=1.-scenicMotion.w;vec3 p=position,n=normal;"),t.fragmentShader=`varying vec3 objectPos;varying vec3 faceN;varying float etched;
 float ghash(vec2 p){vec3 q=fract(p.xyx*vec3(.1137,.1371,.1029));q+=dot(q,q.yzx+19.41);return fract((q.x+q.y)*q.z);}
 float gnoise(vec2 p){vec2 uv=fract(p),k=floor(p);uv*=uv*(3.-2.*uv);return mix(mix(ghash(k),ghash(k+vec2(1.,0.)),uv.x),mix(ghash(k+vec2(0.,1.)),ghash(k+1.),uv.x),uv.y);}
 `+t.fragmentShader.replace("gl_FragColor=vec4(paint,1.);",`
  vec3 n=abs(faceN);
  vec2 uv=n.y>n.x&&n.y>n.z?objectPos.xz:n.x>n.z?objectPos.zy:objectPos.xy;
  float grain=gnoise(uv*33.),wash=gnoise(uv*4.6+objectPos.zx*.23);
  vec3 c=paint;
  ${e?`
   vec2 panel=fract(uv*vec2(.88,.67)+vec2(.116,.247)),edge=min(panel,1.-panel);
   float line=1.-smoothstep(.001,.012+fwidth(panel.x)*.12,min(edge.x,edge.y));
   float rivet=1.-smoothstep(.009,.021,length((edge-vec2(.053,.077))*vec2(1.,1.16)));
   float abrasion=pow(wash,6.)*(.35+.65*step(.62,grain));
   c*=1.-etched*(.30*line+.075*(1.-grain)+.095*wash);
   c+=etched*(vec3(.090,.098,.092)*rivet+vec3(.15,.128,.097)*abrasion);
   float stamp=step(.077,panel.x)*step(panel.x,.30)*step(.109,panel.y)*step(panel.y,.136);
   c+=etched*vec3(.078,.055,.022)*stamp*step(.46,fract(panel.x*39.+panel.y*8.));
  `:`
   float chips=smoothstep(.58,.80,.52*grain+.58*wash);
   float moss=chips*smoothstep(.18,.75,faceN.y+.26*wash);
   c=mix(c,c*vec3(.62,.92,.64)+vec3(.009,.014,.002),moss*.76*etched);
   float groove=1.-smoothstep(.006,.025+fwidth(uv.x)*.07,abs(wash-.48));
   c*=1.-etched*(.19*groove*step(.45,grain)+.14*(1.-grain)+.12*wash);
   c+=vec3(.034,.031,.016)*etched*chips;
  `}
  gl_FragColor=vec4(c,1.);
 `),t}function Sx(n,e=1){let t=n===6,i=new Map,s={value:0},r=bx(s,t),a=new at;a.name=t?"Orbital drift":"Sunken ossuary galleries",a.userData.reflect=!1;function o(m,g=0){let y=Math.abs(g|0)%6,_=m+"/"+y;if(!i.has(_)){let w=(Number(e)||1)^y*1973+n*181871;for(let M=0;M<m.length;M++)w=Math.imul(w^m.charCodeAt(M),16777619);i.set(_,rr(w,M=>(t?Y6:H6)(M,m,y)))}let b=new at;return b.add(new wt(i.get(_),r)),b}let l=bx(s,t),c=rr(e,t?Z6:$6),h=[],f=t?j6(s):null;f&&a.add(f.mesh);let u=!1;function d(m,g,y,_,b){let w=new wt(c,l);w.position.set(m,g,y),w.rotation.y=_,w.scale.setScalar(b),w.userData.start=[m,g,y,_],a.add(w),h.push(w)}function p(m,g){if(s.value=m,!g)return;f&&(f.mesh.position.copy(g.cam.position),f.pan.value.set(g.tx,g.tz));let y=g.map;if(y&&!u){u=!0;for(let _ of y.sites)for(let b of Jn){let w=_.x+b*(_.r+(t?5.18:5.79)),M=_.z-_.r*(b===1?.54:.77);y.sample(w,M)>-3.65||d(w,t?-5.51:-2.98,M,b*(.34+_.variant*.21),(t?1.05:1.14)+.13*(_.id%3))}}for(let _ of h){let[b,w,M,v]=_.userData.start;_.visible=Math.abs(b-g.tx)<29&&Math.abs(M-g.tz)<31,t&&_.visible&&(_.rotation.set(.31+.19*Ut(m*.18+v),v+m*.085,.46+.31*pn(m*.16+M)),_.position.y=w+.52*Ut(m*.43+v))}}function x(){for(let m of i.values())m.dispose();i.clear(),c.dispose(),r.dispose(),l.dispose(),f&&(f.mesh.geometry.dispose(),f.mesh.material.dispose())}return{make:o,tick:p,dispose:x,backdrop:a}}var Eu=20,wx=27,{cos:Ep,sin:Cu,PI:K6}=Math,Ru=2*K6,Ll=`
  uniform vec2 snowCenter;
  float snowField(vec2 p) {
    return 1.-smoothstep(${Eu.toFixed(1)},${wx.toFixed(1)},length(p-snowCenter));
  }
`,Tx=`
   float snow=snowField(p);
   float ice=0.;
   if(snow>.001){
    float drift=noise2(p*vec2(.37,.91)+vec2(raw*.28,fleck*.07));
    float wind=sin(dot(p,vec2(.85,1.86))+.91*raw)*.5+.5;
    float packed=smoothstep(.27,.63,drift*.72+raw*.23+wind*.05);
    float snowDepth=smoothstep(-1.03,.24,heightMap);
    ice=lane*smoothstep(.14,.8,packed)*smoothstep(.05,.35,heightMap);
    vec3 deep=mix(vec3(.36,.57,.71),vec3(.77,.86,.91),.23+.62*drift);
    vec3 dust=mix(deep,vec3(.93,.96,.94),.22+.46*raw+.11*wind);
    dust*=.87+.12*cloud+.08*fleck;
    dust+=vec3(.09,.16,.20)*step(.962,fleck)*smoothstep(.35,.74,raw);
    vec3 slate=mix(vec3(.18,.32,.49),vec3(.49,.69,.79),.29+.48*raw+.13*cloud);
    slate*=.88+.12*chip;
    float fracture=abs(fract(p.x*.53+p.y*.89+(raw-.5)*.43)-.5);
    float rift=abs(fract(p.x*.36-p.y*.31+(drift-.5)*.28)-.5);
    float veins=stripe(fracture,.006)*smoothstep(.26,.55,drift)
      +stripe(rift,.002)*smoothstep(.49,.73,raw);
    slate+=vec3(.28,.42,.47)*veins*.65+vec3(.055,.11,.15)*smoothstep(.69,.92,fleck);
    slate+=vec3(.25,.17,.059)*motif*.40;
    vec3 lay=mix(dust,slate,ice*.84);
    vec3 frostRock=mix(base,vec3(.19,.34,.46)*(1.1+.24*raw),.29+.42*drift);
    base=mix(base,mix(frostRock,lay,snowDepth),snow);
   }
`,Ax=`
    glaze=mix(glaze, (.052+.53*ice)*smoothstep(-.1,.29,heightMap),snow);
    ripple=mix(ripple,vec2((raw-.5)*.32,(fleck-.5)*.16),snow);
    polish=mix(polish,.56-.34*ice,snow);
`,Ex=`
 float snow=snowField(p);
 if(snow>.001){
  float pressed=noise2(p*vec2(.34,.47)+vec2(11.21,-5.57));
  float slush=smoothstep(.34,.71,pressed);
  float seam=abs(fract(p.x*.47-p.y*.35+(q-.5)*.21)-.50);
  float veins=stripe(seam,.008)*smoothstep(.29,.66,pressed);
  vec3 glazeBlue=mix(vec3(.051,.145,.242),vec3(.20,.37,.52),slush);
  glazeBlue+=vec3(.19,.32,.40)*veins+vec3(.066,.16,.22)*r*.38;
  color=mix(color,glazeBlue,snow*.94);
  normalWave=mix(normalWave,normalWave*.22,snow);
  glass=mix(glass,.26+.28*(1.-slush),snow);
 }
`,Cx=`
       float snow=snowField(site.xz);
       if(snow>.001){
         vec3 top=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*n);
         float ridge=sin(site.x*2.73+site.z*.49)*.11+sin(site.z*4.04+site.x*.78)*.057;
         float cap=smoothstep(.35,.70,top.y+ridge)*(1.-bright);
         float snowKey=smoothstep(-.53,.64,key);
         vec3 frost=mix(vec3(.44,.64,.79),vec3(.85,.93,.97),snowKey);
         frost*=.94+.16*ridge;
         vec3 cold=paint*vec3(.83,.94,1.09)+vec3(.018,.035,.046);
         float green=smoothstep(.018,.13,color.g-color.r)*smoothstep(.012,.09,color.g-color.b);
         float frostTips=green*smoothstep(.06,.75,p.y)*(.12+.23*max(0.,top.y));
         paint=mix(paint,mix(cold,frost,min(.92,cap*.88+frostTips)),snow);
       }
`;function Rx(n){let e=Math.min(1,Math.max(0,(n-Eu)/(wx-Eu)));return 1-e*e*(3-2*e)}function J6(n,e){let t=5.64+e*.35,i=[1654347,2839136,3630701,4947069],s=[10863060,13032678,14937584,15856875];n.beam(-.08,-.08,.01,.09,t*.97,-.03,.23,5064012,.055,7);for(let r=0;r<7;r++){let a=t*(.24+r*.113),o=t*(.285-r*.037),l=r<4?10:8,c=e*.45+r*.81,h=Array.from({length:l},(u,d)=>{let p=c+d*Ru/l,x=o*n.range(.79,1.12);return[Cu(p)*x,a+n.range(-.15,.08),Ep(p)*x]}),f=[.06,a+(.75-r*.044),-.04];for(let u=0;u<l;u++){let d=h[u],p=h[(u+1)%l],x=[(d[0]+p[0])*.3,Math.min(d[1],p[1])-.17,(d[2]+p[2])*.3],m=[(d[0]+p[0])*.26,a+.25+.1*Cu(u*1.9+r),(d[2]+p[2])*.26];n.tri(f,d,x,i[u%4]),n.tri(f,x,p,i[(u+1)%4]),n.tri(x,d,p,i[0]);let g=[d[0]*.92,d[1]+.11,d[2]*.92],y=[p[0]*.92,p[1]+.1,p[2]*.92],_=[x[0]*1.12,x[1]+.11,x[2]*1.12],b=[f[0],f[1]+.11,f[2]];n.tri(b,g,m,s[(u+r)%4]),n.tri(b,m,y,s[(u+r+1)%4]),n.tri(_,m,g,s[1]),n.tri(_,y,m,s[2]),r<4&&(u+r+e)%6===0&&n.beam(d[0]*.81,d[1]+.072,d[2]*.81,d[0]*.83,d[1]-.14,d[2]*.83,.029,10472162,.004,4)}}}function Q6(n){n.slab(0,4.878,0,6.49,.2,.89,11454940,.055,15528429);for(let t of[-1,1]){n.box(t*3.39,5.008,0,1.19,.183,.89,15528429,t*.21);for(let i=0;i<4;i++){let s=t*(2.12+i*.34);n.beam(s,4.879,.439,s+.018,4.849-.065*(i+1),.455,.033,11524074,.005,5)}}}function ew(n,e,t){let i=rr(n.seed+2847,d=>{d.gem(0,-.105,-.12,1.22,.53,.76,11980511,-.07,.41,0,!0),d.gem(-.37,.016,.16,.64,.4,.5,13886442,-.08,0,0,!0),d.gem(.43,.055,-.19,.71,.55,.57,15134448,.19,.26,0,!0),d.gem(.95,-.12,.085,.32,.21,.27,10599894,.08,.36,0,!0)}),{x:s,z:r}=n.snowCenter,a=[];for(let d=0;d<1050&&a.length<42;d++){let p=e()*Ru,x=5.7+Math.sqrt(e())*20.4,m=s+Ep(p)*x,g=r+Cu(p)*x,y=n.sample(m,g),_=n.sample(m,g,n.terrain.road),b=Rx(x);y<.6||y>5.3||_<3.4||e()>b||a.some(w=>(w.x-m)**2+(w.z-g)**2<3)||a.push({x:m,z:g,blend:b})}let o=new bn(i,t,a.length),l=new je,c=new N,h=new N,f=new Yt,u=new N(0,1,0);return a.forEach((d,p)=>{let x=.43+e()*.55,m=Math.sqrt(d.blend);c.set(d.x,.018,d.z),h.set(x*m,(.34+e()*.54)*m,x*.81*m),f.setFromAxisAngle(u,e()*Ru),o.setMatrixAt(p,l.compose(c,f,h))}),o.visible=!1,o.computeBoundingSphere(),o}function tw(n,e,t,i){let s=new Pt,r=460,a=new Float32Array(r*3),o=new Float32Array(r*3);for(let h=0;h<r;h++){let f=Ru*e(),u=Math.sqrt(e())*27.6,d=h*3;a[d]=n.snowCenter.x+Ep(f)*u,a[d+1]=e(),a[d+2]=n.snowCenter.z+Cu(f)*u,o[d]=.07+e()*.06,o[d+1]=.042+e()**2*.101,o[d+2]=e()}s.setAttribute("position",new yi(a,3)),s.setAttribute("flake",new yi(o,3));let l=new _t({transparent:!0,depthWrite:!1,uniforms:{snowCenter:t,clock:i,viewport:{value:540}},vertexShader:`
      attribute vec3 flake;
      uniform float clock,viewport;
      varying float opacity;
      ${Ll}
      void main(){
        float fall=fract(position.y-clock*flake.x);
        float spin=flake.z*6.283;
        vec2 drift=vec2(sin(clock*.72+spin),cos(clock*.61+spin*1.32))*.56;
        vec3 world=vec3(position.x+drift.x+.41*fall,fall*8.2-.18,position.z+drift.y);
        opacity=snowField(world.xz)*sin(fall*3.14159)*(.32+.42*flake.z);
        vec4 view=modelViewMatrix*vec4(world,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(viewport*projectionMatrix[1][1]*flake.y/max(4.,-view.z),1.05,6.0);
      }`,fragmentShader:`
      varying float opacity;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float d=length(p);
        float ray=min(abs(p.x),abs(p.y))*.57+d*.38;
        float edge=(1.-smoothstep(.01,.42,d))*.48+(1.-smoothstep(.045,.25,ray))*.41;
        gl_FragColor=vec4(.77,.88,.96,edge*opacity);
      }`}),c=new Sc(s,l);return c.frustumCulled=!1,c.visible=!1,c}function Px(n,e){if(n.b!==1||!n.snowCenter)return null;let t={value:new be(n.snowCenter.x,n.snowCenter.z)},i=new at,s=jr(n.seed^122164465),r=new Map,a=uo(e);a.userData.bakedSnow=!0;let o=uo(e);o.vertexShader=o.vertexShader.replace("normalMatrix*n","normalMatrix*(mat3(instanceMatrix)*n)").replace("modelViewMatrix*vec4(p,1.)","modelViewMatrix*instanceMatrix*vec4(p,1.)");let l=ew(n,s,o),c=tw(n,s,t,e);i.add(l,c);let h=new Ne(2629715),f=new Ne(4481669);function u(m){let g=m%3;return r.has(g)||r.set(g,rr(n.seed+4169*(g+1),y=>J6(y,g))),{geometry:r.get(g),material:a}}function d(){return r.has("arch")||r.set("arch",rr(n.seed+682,Q6)),{geometry:r.get("arch"),material:a}}function p(m,g,y){let _=Math.hypot(g-t.value.x,y-t.value.y);m.scene.background?.lerpColors(h,f,Rx(_)),l.visible=_<43,c.visible=_<35&&!m.reduce,c.material.uniforms.viewport.value=m.h*(m.ratio||1)}function x(){for(let m of r.values())m.dispose();for(let m of[l,c])m.geometry.dispose();for(let m of[a,o,c.material])m.dispose();l.dispose()}return{group:i,flakes:c,snowCenter:t,tree:u,arch:d,focus:p,free:x,core(m,g){return Math.hypot(m-t.value.x,g-t.value.y)<=Eu}}}var Cp=[[],["#354775","#72779e","#0a4759","#398556","#17474f","#0a3158","#37d1bf","#ffb156"],["#30345e","#586489","#263f64","#436888","#242847","#132658","#15b8f9","#fe6ad8"],["#643c45","#8c6559","#552537","#c35c2e","#351929","#9d1225","#ff9225","#ff863a"],["#423071","#7d68ae","#3d256c","#644ab0","#311d54","#170d40","#953bea","#5eeeff"],["#344a4c","#818176","#213a36","#52664a","#202d34","#101f28","#3d9187","#ffab54"],["#39425b","#8593a6","#1f3048","#496373","#192039","#060c1b","#627ebe","#55eaff"]],Ix=`
float hash21(vec2 p){ vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));p3+=dot(p3,p3.yzx+19.19);return fract((p3.x+p3.y)*p3.z); }
float noise2(vec2 p){vec2 f=fract(p);vec2 i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),f.x),f.y);}
float stripe(float p,float w){return 1.-smoothstep(w,w+.016,abs(p));}
`;function nw(n,e){let t=new jn({side:js}),i=!!e.snowCenter;return t.customProgramCacheKey=()=>"terrain"+n+(i?"snow":""),t.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`attribute vec2 field; varying vec2 meta; varying vec3 pos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
meta=field;pos=position;`),s.fragmentShader=`varying vec2 meta; varying vec3 pos;uniform float clock;uniform vec3 tint[8];uniform vec4 sparks[10];uniform vec3 chroma[10];uniform vec2 landmark;uniform vec2 cameraGround;
  ${Ix}
  ${i?Ll:""}
  ${n===6?Ap:""}
  ${fh}
  `+s.fragmentShader.replace("#include <color_fragment>",`
   vec2 p=pos.xz;
   float raw=noise2(p*1.6);
   float fleck=noise2(p*13.);
   float cloud=noise2(p*.31+vec2(.05*clock,0.));
   float heightMap=meta.x;
   float lane=1.-smoothstep(1.15,2.85,meta.y+(raw-.5)*1.3);
   vec2 local=p-landmark;float r=length(local);
   float town=1.-smoothstep(4.6,7.7,r+raw*1.5);
   lane=max(lane,town);
   // Hand-cut slate paving. Jittered grout, a bevel, diffuse inclusions and wet highlights.
   vec2 grid=p*${n===5?"vec2(.55,.85)":n===6?"vec2(.48,.76)":"vec2(.63,1.04)"};
   grid+=.012*vec2(fleck,raw)+.055*vec2(noise2(p*1.6),noise2(p*.95));
   grid.x+=hash21(vec2(floor(grid.y),1.));
   vec2 st=fract(grid);
   float stone=hash21(floor(grid));
   vec2 edges=min(st,1.-st);
   float edge=min(edges.x,edges.y);
   float chip=smoothstep(.003,.049,edge-.027*fleck);
   vec3 tile=mix(tint[0],tint[1],stone*.55+.16*raw)*(.5+.5*chip);
   tile+=vec3(.041,.04,.056)*stripe(edge-.042,.005)*step(.5,st.y)*(.35+raw);
   float branch=abs(noise2(p*1.25)-.48);
   tile*=1.-.36*stripe(branch,.004)*smoothstep(.57,.9,raw);
   vec3 verge=mix(tint[2],tint[3],smoothstep(.14,.89,.44*cloud+.39*raw+.28*fleck));
   vec3 base=mix(verge,tile,lane);
   ${n===1?`
    float moss=smoothstep(.5,.78,raw*.68+fleck*.22+cloud*.24-lane*.24);
    base=mix(base,tint[3]*.93,moss);
    base+=vec3(.24,.075,.106)*step(.93,fleck)*step(.5,raw);
   `:n===2?`
    float mark=stripe(abs(meta.y)-2.18,.055)+stripe(abs(meta.y)-2.42,.025);
    base+=tint[6]*mark*.24*(1.-town)+vec3(.21,.19,.11)*stripe(meta.y,.089)*step(.5,fract((p.x+p.y)*.41))*(1.-town);
    base+=vec3(.24,.035,.27)*pow(cloud,3.)*smoothstep(.32,.89,raw);
   `:n===3?`
    base*=.83+.17*step(.08,min(fract(7.*p.x),fract(7.*p.y)));
    float hatch=step(.54,fract((p.x+p.y)*1.56));
    base+=tint[6]*stripe(abs(meta.y)-2.37,.13)*hatch*.58;
    base+=tint[6]*stripe(branch,.006)*smoothstep(.74,.95,raw);
   `:n===4?`
    base+=tint[6]*.21*stripe(abs(meta.y)-2.28,.035);
    base+=vec3(.14,.12,.09)*pow(raw,7.);
    base+=vec3(.28,.14,.9)*step(.965,fleck);
   `:""}
   float a=atan(local.y,local.x);
   float motif= stripe(r-4.98,.037)+.6*stripe(r-4.68,.014)+stripe(r-4.37,.029)*step(.72,sin(a*32.));
   float rosette=abs(length(local)-2.04-1.14*cos(a*${n+3}.));
   motif+=stripe(rosette,.039)*.72+stripe(r-.88,.025);
   base=mix(base,tint[7]*.86,min(.53,motif*(.4+.35*raw)));
   ${n===2?`
   // A reflecting junction with paired yellow traffic lines and a zebra crossing.
   vec2 edgeRoad=abs(local);
   float roadway=1.-smoothstep(3.12,3.46,min(edgeRoad.x,edgeRoad.y));
   float crossing=step(.42,fract(p.x*1.24))*step(edgeRoad.x,2.83)*stripe(edgeRoad.y-4.55,.68);
   float paint=stripe(edgeRoad.x-.12,.034)*smoothstep(4.9,5.5,edgeRoad.y);
   base=mix(base,vec3(.04,.048,.103)+vec3(.074,.028,.076)*(cloud+fleck*.26),town*roadway*.69);
   base+=vec3(.21,.24,.26)*crossing*town+vec3(.44,.29,.023)*paint*town;
   `:n===3?`
   float grate=(.16+.27*step(.32,fract(local.y*4.1)))*stripe(r-4.57,.41);
   base*=1.-grate;
   base+=vec3(.39,.076,.009)*stripe(r-4.42,.032)*(.72+.28*sin(clock*1.5));
   base+=vec3(.14,.061,.02)*stripe(r-4.61,.23)*step(.54,fract(a*9.55));
   `:n===4?`
   vec2 sky=vec2(cos(.087*clock)*local.x-sin(.087*clock)*local.y,sin(.087*clock)*local.x+cos(.087*clock)*local.y);
   base+=vec3(.074,.16,.37)*stripe(length(sky*vec2(.85,1.69))-3.9,.013);
   base+=vec3(.26,.1,.39)*stripe(max(abs(sky.x),abs(sky.y))-3.26,.013);
   `:""}
${n===5?`
    float mortar=1.-smoothstep(.012,.066,edge);
    float algae=smoothstep(.42,.80,.55*cloud+.42*raw+.25*mortar);
    base=mix(base,mix(vec3(.028,.064,.048),vec3(.094,.144,.055),fleck),algae*.74);
    vec2 cell=floor(grid);
    float seal=step(.785,hash21(cell+.42))*stripe(length((st-.5)*vec2(1.,1.55))-.26,.009);
    base+=vec3(.12,.075,.027)*seal*lane;
    base*=1.-mortar*.47;
   `:n===6?`
    vec2 panel=fract(p*vec2(.29,.58)+vec2(.23,.09));
    vec2 lip=min(panel,1.-panel);
    float seam=stripe(min(lip.x,lip.y)-.028,.010);
    base=mix(base,vec3(.101,.141,.20)*(.78+.30*stone),lane*.42);
    base*=1.-.57*seam;
    float bolts=1.-smoothstep(.018,.034,length(lip-vec2(.075,.105)));
    base+=vec3(.19,.22,.25)*bolts;
    float diode=stripe(lip.x-.083,.012)*step(.64,fract(panel.y*2.0))*step(.73,stone);
    base+=vec3(.09,.51,.57)*diode*lane;
    float hazard=stripe(abs(meta.y)-2.32,.14)*step(.46,fract((p.x-p.y)*1.19));
    base+=vec3(.40,.23,.054)*hazard;
   `:""}
   float cliff=smoothstep(-1.,.09,heightMap);
   base=mix(tint[4]*(.46+.45*raw+.17*fleck+.22*sin(p.x*6.+p.y*3.)),base,cliff);
   base*=.7+.39*smoothstep(.0,1.62,heightMap);
   base*=.55+.4*cloud+.1*fleck+.14*raw;
   float pool=noise2(vec2((p.x+p.y*.7)*.37-clock*.044,p.y*.15+clock*.026));
   base*=mix(vec3(.42,.61,.85),vec3(1.11,.98,.91),smoothstep(.22,.68,pool));
   base+=vec3(.08,.053,.027)*smoothstep(.66,.92,pool)*fleck;
   ${i?Tx:""}
   diffuseColor.rgb=base;
  `).replace("#include <opaque_fragment>",`
    vec3 added=vec3(0.);
    for(int i=0;i<10;i++){
      vec2 v=pos.xz-sparks[i].xy;
      float k=max(0.,1.-dot(v,v)*sparks[i].z);
      added+=chroma[i]*k*k*sparks[i].w;
    }
    // Water collects in hollows, breaks at joints and leaves the porous
    // verge dry. Metal grain stretches the highlights along the rolling mill.
    float basin=noise2(pos.xz*vec2(.38,.57)+vec2(3.61,-1.82))*.61+raw*.28+cloud*.11;
    float poolEdge=smoothstep(.33,.54,basin);
    float glaze=${n===1?"(.075+.63*smoothstep(.46,.64,basin))*lane*chip":n===2?"(.33+.64*poolEdge*chip)*(.28+.72*max(lane,town))":n===3?"(.27+.58*poolEdge)*(.22+.78*lane)*(.62+.38*chip)":n===5?"(.11+.61*smoothstep(.43,.63,basin))*lane*chip":n===6?"(.42+.43*poolEdge)*(.45+.55*lane)*(.54+.46*chip)":"(.32+.48*poolEdge)*(.50+.50*lane)*chip"};
    glaze*=smoothstep(-.04,.36,heightMap);
    float rain=sin(clock*2.9+pos.z*8.4+raw*8.)*.38+sin(pos.x*5.73-clock*1.8)*.21;
    vec2 ripple=vec2((raw-.5)*1.25,rain*(.51+poolEdge)) * ${n===3?".51":n===4?".34":"1.0"};
    float polish=${n===2?".12+.63*(1.-poolEdge)":n===3?".47+.29*(1.-chip)":n===4?".16+.38*(1.-poolEdge)":n===6?".23+.33*(1.-chip)":".26+.42*(1.-poolEdge)"};
    ${i?Ax:""}
    outgoingLight*=1.-glaze*.28;
    outgoingLight=reflectSurface(outgoingLight,vec3(pos.x,.0,pos.z),ripple,glaze,polish,${n===3?"vec3(1.06,.82,.72)":n===1?"vec3(.83,.99,1.02)":"vec3(.94,.99,1.08)"});
    ${n===6?`
     // Reinforced flight-deck observatory, seen through smoked pressure glass.
     // The planet uses the same view ray, clock and parallax as the exterior sky.
     vec2 frame=abs(local-vec2(3.25,-1.53));
     float bevel=max(max(frame.x-3.70,frame.y-2.48),(frame.x+frame.y-5.21)*.707);
     if(bevel<.18 && heightMap>.18){
      float edgeR=1.-smoothstep(.035,.16,abs(bevel));
      outgoingLight=mix(outgoingLight,vec3(.20,.23,.22)+vec3(.13,.075,.0)*step(.52,fract((p.x-p.y)*1.76)),edgeR*.8);
      if(bevel<-.10){
       vec2 grid=abs(fract((local-vec2(-.45,-4.01))*vec2(.405,.404))-.50);
       float spar=1.-smoothstep(.014,.030,min(grid.x,grid.y)),shine=1.-smoothstep(.01,.030,abs(min(grid.x,grid.y)-.030));
       vec3 sky=orbitalVista(pos-cameraPosition,clock,cameraGround);
       vec3 glass=sky*vec3(.69,.81,.87)+vec3(.010,.025,.041)*(1.+fleck*.25);
       glass=reflectSurface(glass,vec3(pos.x,0.,pos.z),vec2(.0),.70,.12,vec3(.78,.93,.94));
       glass=mix(glass,vec3(.039,.077,.090)+shine*.10,spar);
       outgoingLight=mix(glass,outgoingLight,smoothstep(-.20,-.10,bevel));
      }
     }
    `:""}
    outgoingLight+=added*(.76+raw*.3);
    outgoingLight+=vec3(.008,.013,.034)*(1.-smoothstep(-1.,1.,heightMap));
    #include <opaque_fragment>
  `)},t}function iw(n,e,t){let i=!!e.snowCenter,s=new _t({uniforms:{...e,...uh(t)},vertexShader:"varying vec2 v;void main(){vec3 p=(modelMatrix*vec4(position,1.)).xyz;v=p.xz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 v;uniform float clock;uniform vec3 tint[8];${Ix}
 ${i?Ll:""}
 ${fh}
 void main(){float t=clock;vec2 p=v;
 float n=noise2(p*vec2(.33,.64)-t*.12);float q=noise2(p*.72+vec2(t*.12,n*1.8));
 float r=noise2(p*vec2(1.5,4.9)+vec2(q*6.,t*.4));
 vec3 color=mix(tint[5],tint[6],pow(n*.6+q*.4,2.8));
 ${n===3?"color+=vec3(.93,.24,.016)*smoothstep(.46,.57,q-.11*r);color+=vec3(.82,.29,.04)*stripe(q-.06*r-.49,.03);":n===4?"color+=vec3(.17,.02,.39)*pow(n,3.);color+=vec3(.66,.88,1.)*step(.989,noise2(v*7.));":n===6?"float neb=pow(max(0.,n-.26),2.5);color=vec3(.002,.005,.015)+vec3(.015,.037,.103)*neb+vec3(.72,.87,1.)*step(.992,noise2(v*5.9));":n===5?"color*=.61; color+=vec3(.028,.087,.073)*stripe(r-.75,.016)*q;":"color+=tint[6]*(.26*step(.75,r)+.43*stripe(r-.78,.01))*q; color+=vec3(.11,.21,.3)*pow(q,5.)*r;"}
 vec2 normalWave=vec2(q-r,(r-.5)*1.7+sin(p.y*4.2+n*8.-t*.93)*.48);
 float glass=${n===3?"(.15+.19*(1.-q))":n===4?"(.34+.35*q)":n===6?".0":"(.84+.10*q)"};
 ${i?Ex:""}
 color=reflectSurface(color,vec3(v.x,${n===4||n===6?"-6.0":"-2.2"},v.y),normalWave*${n===3?"2.7":"3.4"},glass,.25+.52*r,${n===3?"vec3(1.1,.69,.42)":n===4?"vec3(.91,.72,1.13)":"vec3(.78,.99,1.11)"});
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`}),r=new Fn(640,640);r.rotateX(-Math.PI/2);let a=new wt(r,s);return a.position.y=n===4||n===6?-6:-2.2,a}function kx(n,e){let t=n.b,i=e||(t>=5?Sx(t,n.seed):Tu(t,n.seed)),s=jr(n.seed+139*t),r=new at,a=n.terrain,o=[],l=[],c=[],h=[],f=[],u={value:0},d={clock:u,cameraGround:{value:new be},tint:{value:Cp[t].map(Y=>new Ne(Y))},landmark:{value:new be},sparks:{value:Array.from({length:10},()=>new Rt(0,0,1,0))},chroma:{value:Array.from({length:10},()=>new Ne)}},p=Px(n,u);p&&(d.snowCenter=p.snowCenter,r.add(p.group));let x=ix(t===4||t===6?-6:-2.2,t);r.lighting=d,r.mirror=x.road,Object.assign(d,uh(x.road)),r.add(x.beams),i.backdrop&&r.add(i.backdrop);let m=nw(t,d);h.push(m);let g=iw(t,d,x.water);g.visible=t!==6,g.position.x=a.minX+a.w/2,g.position.z=a.minZ+a.d/2,r.add(g),h.push(g.material),c.push(g.geometry);let{W:y,H:_,minX:b,minZ:w,data:M,road:v}=a;for(let Y=0;Y<_-1;Y+=32)for(let U=0;U<y-1;U+=32){let X=[],j=[],ae=[],J=Math.min(32,y-1-U),se=Math.min(32,_-1-Y);for(let Ae=0;Ae<=se;Ae++)for(let Re=0;Re<=J;Re++){let ie=U+Re+(Y+Ae)*y,ne=M[ie],we=Math.min(1,Math.max(0,-ne*.88))*(-3.64-s()*.6);if(X.push((U+Re)*.5+b,we,(Y+Ae)*.5+w),j.push(ne,v[ie]),Re<J&&Ae<se&&ne>-3.2){let xe=Re+Ae*(J+1),Ue=xe+J+1;ae.push(xe,Ue,xe+1,xe+1,Ue,Ue+1)}}if(!ae.length)continue;let Ee=new Pt;c.push(Ee),Ee.setAttribute("position",new $e(X,3)),Ee.setAttribute("field",new $e(j,2)),Ee.setIndex(ae),Ee.computeVertexNormals(),Ee.computeBoundingSphere();let ge=new wt(Ee,m);ge.receiveShadow=!0,r.add(ge),f.push(ge)}let S=new Map;function T(Y,U,X,j=1,ae=0,J=0,se=0){let Ee=(Y==="tree"||Y==="arch")&&p?.core(U,X),ge=Y==="tree"&&Ee?"snowfir:"+J%3:Y+":"+J,Ae=S.get(ge);Ae||(Ae=[],S.set(ge,Ae));let Re={x:U,z:X,y:se,s:j,a:ae,kind:Y,snowCore:Ee,high:["tree","tower","building","arch","ruin"].includes(Y),list:Ae};return Ae.push(Re),o.push(Re),Y==="lamp"&&l.push(Re),Re}for(let Y of n.sites){let{x:U,z:X,r:j,role:ae}=Y,J=Y.ports.some(ge=>n.sites[ge].x<U),se=Y.ports.some(ge=>n.sites[ge].z<X),Ee=Y.variant%2?-1:1;if(ae==="start"||ae==="seal"||ae==="boss"||se){T("arch",U,X-j*.61,ae==="boss"?1.32:.91,0,Y.id%3);for(let ge of[-1,1])T("lamp",U+ge*3.93,X-j*.55,1.02,0,1)}T(ae==="start"||ae==="boss"||ae==="vault"?"tower":"building",U+Ee*j*.68,X-j*.8,1.14,-.31*Ee,Y.id%3,-1.04),T("building",U-Ee*j*(t===6?1.12:.84),X-j*(t===6?.94:.76),1.04,.37*Ee,(Y.id+1)%3,-1.2);for(let ge of[-1,1])T("tree",U+ge*j*.78,X-j*.51,1.04+s()*.45,s(),1),T("shrub",U+ge*(j-2.6),X-4,1.15,s(),ge+2),T("ruin",U+ge*j*.91,X+j*.47,1,s(),ge+1,-.68),T("lamp",U+ge*(j-1.86),X+2.3,.93,.42,ge+2),T("rock",U+ge*(j-.9),X+4,.85,s(),0,-.15),T("tree",U+ge*(j-1.37),X+j*.67,.85+s()*.35,s(),ge>0?1:3,-.7),T("fence",U+ge*(j*.57),X+8.62,1.01,-ge*.29,1,-.17)}for(let Y of n.edges){let{x:U,z:X,horiz:j}=Y;for(let ae of[-1,1]){T("fence",U+(j?0:3.3)*ae,X+(j?3.3:0)*ae,1.52,j?0:Math.PI/2,1);for(let J of[-1,1])(t<5||ae===J)&&T("lamp",U+(j?J*3.2:3.48*ae),X+(j?3.48*ae:J*3.2),t>=5?.8:.95,0,2)}}let A=jr(n.seed+3257*t);for(let[Y,U]of n.edges.entries()){let{x:X,z:j,horiz:ae}=U;if(Y%3===1)t<5?T("arch",X,j,.93,ae?Math.PI/2:0,Y%3,-.17):t===5&&T("arch",X+(ae?0:-7.5),j+(ae?-9.1:0),.89,ae?0:.79,Y%3,-2),T("ruin",X+(ae?-3:7),j+(ae?-7:-3),1.4,A(),Y%2,-2.7);else if(Y%3===0)t!==6&&T(Y%2?"building":"tower",X+(ae?2:-9),j+(ae?-9:2),1.17,.32,Y%3,-3.85);else if(t!==6)for(let J=-1;J<=1;J++)T("tree",X+(ae?J*3.6:7),j+(ae?-7:J*3.6),1+A()*.52,A(),1,-2.34);for(let J of[-1,1])for(let se=0;se<(t>=5?1:3);se++)T("detail",X+(ae?A()*4-2:J*2.88),j+(ae?J*2.88:A()*4-2),.7+A()*.5,A()*3,se)}let C=new Set;for(let Y=0;Y<13e3;Y++){let U=b+s()*y*.5,X=w+s()*_*.5,j=n.sample(U,X),ae=Math.round(U/2.55)+","+Math.round(X/2.55);if(!C.has(ae)){if(j<-2.6&&j>-10){if(t===6||s()<(t===5?.78:.63))continue;let J=s(),se=J<.27?"rock":J<.91?"tree":t===1?"ruin":"building";T(se,U,X,.81+s()*1.05,s()*2,Math.floor(s()*5),-2.6-s()*1.22)}else if(j<.12&&j>-1.75){if(t===6&&s()<.49)continue;T("rock",U,X,.7+s()*.65,s()*4,Math.floor(s()*3),j-.42),s()<.62&&T("shrub",U,X,1+s()*.44,s()*4,Math.floor(s()*3),j-.14)}else if(j>=.12&&j<1.93){if(t===6&&s()<.53)continue;let J=s();T(J<.36?"shrub":J<.73?"detail":J<.95?"rock":"lamp",U,X,.54+s()*.48,s()*5,Math.floor(s()*4),-.12)}else continue;C.add(ae)}}let I=sx(n,l,Cp[t],x.road);if(r.add(I),p){let Y=I.children[0].material,U=Y.onBeforeCompile;Y.customProgramCacheKey=()=>"cedarfall-snow-bridge",Y.onBeforeCompile=X=>{U(X),X.uniforms.snowCenter=p.snowCenter,X.fragmentShader=Ll+X.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     float coat=snowField(bridgePos.xz)*smoothstep(.31,.79,bridgeTop);
     float sweep=.69+.31*sin(bridgePos.x*5.42+bridgePos.z*.61);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.65,.81,.90),coat*(.68+.24*sweep));`)}}let k=new je,L=new Yt,D=new N(0,1,0),O=new N,z=new N;r.scenery=[];let Z=(Y,U,X)=>{n.sample(Y,U)>.15&&r.scenery.push({x:Y,z:U,r:X})};for(let Y of o)if(!(Y.y<-1.35))if(Y.kind==="arch"){let U=3.22*Y.s;for(let X of[-1,1])Z(Y.x+X*Math.cos(Y.a)*U,Y.z-X*Math.sin(Y.a)*U,.36*Y.s+.45)}else{let U={tree:.43,lamp:.21,building:1.95,tower:2.25,ruin:.68}[Y.kind];U&&Z(Y.x,Y.z,U*Y.s+.45)}let V=[g,...f];i.backdrop?.userData.reflect===!1&&V.push(i.backdrop),p&&V.push(p.flakes);function $(Y){if(Y.userData.instanced||(Y.userData.instanced=!0,!Y.isShaderMaterial))return;if(!Y.vertexShader.includes("vec3 vn=normalize(normalMatrix*n);")){Y.vertexShader.includes("instanceMatrix")||(Y.vertexShader=Y.vertexShader.replace("vec4(p,1.)","instanceMatrix*vec4(p,1.)"));return}Y.uniforms.siteLights=d.sparks,Y.uniforms.siteColors=d.chroma;let U=p&&!Y.userData.bakedSnow;U&&(Y.uniforms.snowCenter=p.snowCenter),Y.vertexShader=`uniform vec4 siteLights[4];uniform vec3 siteColors[4];
`+(U?Ll:"")+Y.vertexShader.replace("vec3 vn=normalize(normalMatrix*n);","vec3 vn=normalize(normalMatrix*(mat3(instanceMatrix)*n));").replace("gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);",`
      vec4 localInstance=instanceMatrix*vec4(p,1.);
      vec3 site=(modelMatrix*localInstance).xyz;
      ${U?Cx:""}
      vec3 bounce=vec3(0.);
      for(int j=0;j<4;j++){
        vec2 v=site.xz-siteLights[j].xy;
        float a=max(0.,1.-(dot(v,v)+.38*(site.y-1.)*(site.y-1.))*siteLights[j].z);
        bounce+=siteColors[j]*a*a*siteLights[j].w;
      }
      paint+=bounce*(.070+.29*color);
      gl_Position=projectionMatrix*modelViewMatrix*localInstance;
    `)}let q=[];for(let[Y,U]of S){let[X,j]=Y.split(":"),ae=X==="snowfir"?p.tree(+j):i.make(X,+j).children[0],J=new bn(ae.geometry,ae.material,Math.min(180,U.length));J.castShadow=!["shrub","detail","rock"].includes(X),J.frustumCulled=!1,J.instanceMatrix.setUsage(Ji),r.add(J),$(ae.material);let se;if(p&&X==="arch"){let Ee=U.filter(ge=>ge.snowCore).length;if(Ee){let ge=p.arch();se=new bn(ge.geometry,ge.material,Ee),se.frustumCulled=!1,se.count=0,se.instanceMatrix.setUsage(Ji),$(ge.material),r.add(se)}}q.push({mesh:J,list:U,caps:se}),(X==="detail"||X==="shrub")&&V.push(J)}function te(Y,U,X,j){let ae=0;function J(se,Ee,ge,Ae,Re){ae>=10||(d.sparks.value[ae].set(se,Ee,1/(ge*ge),Re),d.chroma.value[ae++].set(Ae))}for(let se of Y.fx.slice(-8))if(["portal","ring","swing","slam","hit","nova","link","beam","mech","drop","super","lift","break","ricochet"].includes(se.type)){if(se.type==="beam"&&se.end){let Ee=se.end.x-se.x,ge=se.end.z-se.z,Ae=Math.hypot(Ee,ge);for(let Re=2;Re<Ae&&Re<12&&ae<6;Re+=3.5)J(se.x+Ee*Re/Ae,se.z+ge*Re/Ae,3,"#56faff",.25*se.left/se.life)}J(se.x,se.z,se.r||3.65,se.c||(["beam","link","portal"].includes(se.type)?"#c667ff":se.i?"#20ffff":"#ff8337"),(se.type==="hit"?.14:.51)*se.left/se.life)}U.link&&J(U.link.x,U.link.z,4.7,"#be40ff",.57+.13*Math.cos(U.t*5));for(let se of U.things)["gate","crystal","gear"].includes(se.kind)&&Math.abs(se.x-X)<15&&Math.abs(se.z-j)<12&&J(se.x,se.z,4.5,se.kind==="gear"?"#ffb824":"#35cfff",.49);for(let se of U.enemies)se.nest&&J(se.x,se.z,3.6,"#ff2e8c",.41);for(let se of l)Math.abs(se.x-X)<14&&Math.abs(se.z-j)<12&&J(se.x,se.z,4.85,Cp[t][7],.44+.045*Math.sin(U.t*5+se.z));for(;ae<10;)d.sparks.value[ae++].w=0}return r.focus=(Y,U,X,j)=>{let ae=n.nearest({x:X,z:j});d.landmark.value.set(ae.x,ae.z),d.cameraGround.value.set(X,j),te(Y,U,X,j),I.focus(X,j,Y.reduce?0:U.t),p?.focus(Y,X,j);let J=Y.width*.78,se=Y.width*.72;for(let{mesh:Ee,list:ge,caps:Ae}of q){let Re=0,ie=0;for(let ne of ge){if(Math.abs(ne.x-X)>J||ne.z-j<-se||ne.z-j>se+8||Re>=180||t>=5&&ne.y<-1.35&&ne.z>j+3.45&&ne.high)continue;let pe=ne.s;if(ne.high&&ne.z>j-5){let we=ne.kind==="tree"?3.25:ne.kind==="arch"?3.9:4.7;for(let xe of U.players)if(ne.z>xe.z-2&&ne.z<xe.z+11&&Math.abs(xe.x-ne.x)<we){let Ue=Math.min(1,(ne.z-xe.z+2)/2,(11-ne.z+xe.z)/3,(we-Math.abs(xe.x-ne.x))/1.63);pe=Math.min(pe,ne.s*(1-.94*Ue*Ue*(3-2*Ue)))}}k.compose(O.set(ne.x,ne.y,ne.z),L.setFromAxisAngle(D,ne.a),z.set(ne.s,pe,ne.s)),Ee.setMatrixAt(Re++,k),Ae&&ne.snowCore&&Ae.setMatrixAt(ie++,k)}Ee.count=Re,Ee.visible=Re>0,Ee.instanceMatrix.needsUpdate=!0,Ae&&(Ae.count=ie,Ae.visible=ie>0,Ae.instanceMatrix.needsUpdate=!0)}},r.reflect=(Y,U)=>{t>=5&&i.tick(U,Y),x.capture.enabled=r.reflect.enabled,x.capture(Y,U,V)},r.reflect.enabled=!0,r.tick=Y=>{u.value=Y,t<5&&i.tick(Y)},r.free=()=>{x.dispose(),I.free();for(let Y of c)Y.dispose();for(let Y of h)Y.dispose();for(let Y of q)Y.mesh.dispose(),Y.caps?.dispose();p?.free(),i.dispose()},r}var Nx="#130822",At="#fffdf1",Bi="#ffe441",ba="#ff7b22",Nl="#ff299d",Rs="#ff78ef",Iu="#c339ff",Qn="#39eeff",Ux="#57ffb5",sw="#ff314e",{PI:vo,sin:Vt,cos:Cn,max:xo,min:yo,sqrt:Ul}=Math,ku=vo*2,Lx=new Map;function lr(n,e,t,i,s,r=1){if(i<1)return;let a=Lx.get(s);if(!a){a=document.createElement("canvas"),a.width=a.height=96;let l=a.getContext("2d"),c=l.createRadialGradient(48,48,0,48,48,48);c.addColorStop(0,s),c.addColorStop(.31,s+"96"),c.addColorStop(.7,s+"28"),c.addColorStop(1,s+"00"),l.fillStyle=c,l.fillRect(0,0,96,96),Lx.set(s,a)}let o=n.globalAlpha;n.globalAlpha=o*r,n.drawImage(a,e-i,t-i,2*i,2*i),n.globalAlpha=o}function Lp(n,e,t=0){n.closePath(),t&&(n.lineWidth=t,n.strokeStyle=Nx,n.stroke()),n.fillStyle=e,n.fill()}function Ps(n,e,t,i,s,r,a,o=0){let l=r/(Math.abs(i)+Math.abs(s)+.01),c=l*s,h=-l*i;n.beginPath(),n.moveTo(e,t),n.lineTo(e+.72*i+c,t+.72*s+h),n.lineTo(e+i,t+s),n.lineTo(e+.65*i-c,t+.65*s-h),Lp(n,a,o)}function hi(n,e,t,i,s,r=0){n.beginPath();for(let a=0;a<8;a++){let o=r+vo*a/4,l=a%2?.17*i:i;n.lineTo(e+Cn(o)*l,t+Vt(o)*l)}Lp(n,s)}function tn(n,e,t,i,s,r,a=0){if(t<.3)return;let o=Math.ceil(Math.abs(s-i)*4)+4;n.beginPath();for(let l=0;l<=o;l++){let c=i+(s-i)*l/o;n.lineTo(Cn(c)*e,Vt(c)*e)}for(let l=o-1;l>=0;l--){let c=l/o,h=i+(s-i)*c,f=e-t*c*(1-c)*(1.3+5.3*c);n.lineTo(Cn(h)*f,Vt(h)*f)}Lp(n,r,a)}function _a(n,e,t,i,s,r,a,o,l=1){let c=Math.hypot(i,s);c<1||r<.21||(l&&(n.save(),n.translate(e+.71*i,t+.71*s),n.rotate(Math.atan2(s,i)),n.scale(c*.58,r*5),lr(n,0,0,1,a,.49*l),n.restore()),Ps(n,e,t,i,s,r,a),o&&Ps(n,e+.34*i,t+.34*s,i*.68,s*.68,r*.39,o))}function rw(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.kind==="spin",h=c||e.kind==="kick",f=e.kind==="cross"?-1:1,u=e.tier||0,d=vo/2-e.a,p=e.m?Qn:e.i?"#05dbd7":ba,x=e.m?Bi:e.i?"#a5fffa":Bi,m=e.i?Rs:ba,g=a?.48:1-r*r,y=l*e.r*(.73+.27*g),_=l*(e.m?.55:h?.419:.277)*(.75+.25*Vt(g*vo))*r**.38,b=d+f*(-(c?2.19:1.2)+.931*g),w=d+f*(c?2.94:h?.528:.325)+f*.85*g;o.save(),o.translate(t,i),o.scale(1,n.sin);let M=Cn(d)*y,v=Vt(d)*y;if(!a){let S=e.m?2.05:1.49;tn(o,y+.23*_,_*S,b-.38*f,w,p+"45"),tn(o,y*.849,_*.34,b-.85*f,w-.21*f,x),tn(o,y+_*.44,_*.18,b+.33*f,w+.27*f,At),c&&(tn(o,y*.91,_*.63,w-.61*f,w+2.06*f,m,1.5),tn(o,y*.913,_*.278,w-.44*f,w+2.15*f,At));for(let T=0;T<3+u+(e.m?3:0);T++){let A=(T*.382+.17)%1,C=b+(w-b)*A,I=y+_*(T%2?-.648:.32),k=(.27+.094*(T%4))*l*r,L=Cn(C),D=Vt(C);Ps(o,L*I,D*I,(L*.42+D*f)*k,(D*.42-L*f)*k,_*(T%3?.071:.159),T%3?x:At),T%3===0&&hi(o,L*(I+_*.46),D*(I+_*.46),k*.208,At,C)}if((u>0||e.m)&&(tn(o,y*.719,_*.19,b-f*.782,w-f*.629,e.i?Rs:Bi),u>1&&tn(o,y+.789*_,_*.21,b+.115*f,w+.267*f,e.i?Rs:Qn)),!h||e.m){let T=e.m?7:3;for(let A=0;A<T;A++){let C=(A-(T-1)*.5)*_*.487,I=M*.31-Vt(d)*C,k=v*.31+Cn(d)*C;_a(o,I,k,M*(.632+A%2*.192),v*(.632+A%2*.192),_*(A%2?.064:.118),A%2?At:p,At,A%2?0:.8)}}if(lr(o,M,v,_*2.1,p,.684),e.m){o.save(),o.translate(M,v),o.rotate(d),o.scale(.46,1);let T=l*(.48+.632*g);tn(o,T,_*.48,-2.38,2.012,Qn),tn(o,T+3,_*.218,-1.932,2.176,At),o.restore()}}tn(o,y,_,b,w,p,xo(1,_*.167)),tn(o,y-.141*_,.59*_,b+.114*f,w,x),tn(o,y-.12*_,.3*_,b+.35*f,w,At),o.restore()}function aw(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,.76),c=e.z+Cn(e.a)*3.61,h=n.Y(e.z,.76),f=n.X(e.x+Vt(e.a)*3.61,c,.76)-t,u=n.Y(c,.76)-h,d=Math.hypot(f,u),p=e.i?Qn:ba,x=e.i?Rs:Bi,m=a?d*.76:yo(1,s*1.39+.11)*d,g=a?0:d*s*s*.73-.27*l;if(o.save(),o.translate(t,h),o.rotate(Math.atan2(u,f)),a)Ps(o,g,.451*l,m,0,.053*l,p),Ps(o,g,-.451*l,m,0,.053*l,p);else{let y=l*(.48+.113*Vt(s*vo));o.save(),o.translate(.49*(m+g),0),o.scale((m-g)*.771,y*1.58),lr(o,0,0,1,p,.625),o.restore();for(let _=-5;_<=5;_++){let b=_*y*.24,w=Math.abs(_),M=g-w%3*l*.24,v=(m-M)*(1-w*.072);_a(o,M,b,v,-b*.237,y*(w%3===1?.17:.051),w%2?x:p,At,w%3===1?.89:0)}for(let _=0;_<2;_++){let b=_?-.951:1.796;o.save(),o.translate(g+.29*l,0),o.scale(.359,1),tn(o,l*(.61+.182*s),.117*l*r,b,b+1.766,At),o.restore()}}o.restore()}function ow(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=n.X(e.end.x,e.end.z,1)-t,h=n.Y(e.end.z,1)-i,f=Math.hypot(c,h);if(f<2)return;let u=e.link?Iu:Qn,d=e.link?Rs:"#80fff4";o.save(),o.translate(t,i),o.rotate(Math.atan2(h,c));let p=xo(2,l*(e.ultimate?.618:e.link?.382:.321)*(.18+r*.82));if(!a){let x=o.createLinearGradient(0,-p,0,p);if(x.addColorStop(0,u+"00"),x.addColorStop(.34,u+"7e"),x.addColorStop(.5,d),x.addColorStop(.66,u+"7e"),x.addColorStop(1,u+"00"),o.fillStyle=x,o.fillRect(0,-p,f,2*p),e.ultimate)for(let g=0;g<2;g++){let y=g?1:-1;o.beginPath(),o.moveTo(0,0);for(let _=1;_<16;_++)o.lineTo(_*f/16,p*y*(.539+.284*Vt(6.7*_+13*s)+.116*Vt(10*_)));o.lineTo(f,0),o.strokeStyle=g?Qn:Rs,o.lineWidth=xo(1.3,p*.081),o.stroke()}let m=yo(9,Math.floor(f/(l*1.8)));for(let g=0;g<m;g++){let y=(g+.75+s)*l*1.55,_=g%2?1:-1;if(y>f)continue;let b=_*p*(.38+.207*Vt(4.1*g+s*8));Ps(o,y-l*.97,b,yo(l*1.11,f-y),0,p*.067,g%3?At:d),g%3===0&&hi(o,y,b,p*.32,At,.29)}}o.fillStyle=u,o.fillRect(0,-p*.273,f,p*.546),o.fillStyle=d,o.fillRect(0,-p*.174,f,p*.348),o.fillStyle=At,o.fillRect(0,-p*.104,f,p*.208),o.restore(),e.link||(lr(o,t,i,.83*l,Qn),hi(o,t,i,p,At))}function lw(n,e,t,i,s,r,a){let o=n.s*n.factor(e.z),l=n.ctx,c=e.c||Qn,h=o*(e.r||2)*(a?1:.264+.736*Ul(s)),f=xo(1,o*r*.084);if(l.save(),l.translate(t,i),l.scale(1,n.sin),e.shape){let u=e.shape==="v",d=(e.r||1)*o,p=u?d:11*o,x=u?7*o:d;l.fillStyle=c+"3b",l.fillRect(-p,-x,p*2,x*2),l.strokeStyle=c,l.lineWidth=f,l.strokeRect(-p,-x,p*2,x*2)}else if(l.beginPath(),l.arc(0,0,h,0,ku),l.lineWidth=f,l.strokeStyle=c+"72",l.stroke(),!a)for(let u=0;u<5;u++){let d=ku*u/5+s*.29;tn(l,h+f*.52,f*.88,d,d+.95,At),tn(l,h-f*1.71,f*1.36,d+.3,d+1.27,c)}l.restore()}function cw(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.type==="lift",h=e.i?Qn:ba,f=e.i?Rs:Bi,u=Vt(e.a||0)<0?-1:1,d=a?.46:1-r*r*r;if(o.save(),o.translate(t,i),c){o.scale(u,1),o.translate(l*.21,-d*l*.612);let p=1.18-2.63*d,x=-.261-1.58*d,m=l*(1.059+.31*d);if(tn(o,m,l*.392*r,p,x,h,2),tn(o,m,l*.142*r,p-.2,x,At),!a){tn(o,m+.18*l,l*.067*r,p+.46,x-.3,f);for(let g=0;g<7;g++){let y=.59+.23*g;_a(o,(y-.1)*l,l*(1.052-.9*s),l*(.66-.122*g),-l*(1.486+d*.72+g%3*.258),l*r*(g%2?.093:.034),g%2?h:f,At,g%2)}}}else{lr(o,0,0,l*1.18,h,.7*r),o.scale(1,n.sin);for(let p=0;p<(a?4:12);p++){let x=p*2.4,m=Cn(x),g=Vt(x),y=l*(.55+1.657*d);_a(o,m*y,g*y,m*l*r*1.326,g*l*r*1.326,l*r*(p%2?.064:.167),p%3?f:h,At,a?0:.64)}if(o.scale(1,1/n.sin),!a)for(let p=-3;p<=3;p++){let x=l*(2.139+p%2*.46)*r;_a(o,p*l*.461,-x,-p*l*.247,x,l*r*(p%2?.092:.04),h,At)}}o.restore()}function hw(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.type==="ricochet",h=e.kind==="tank",f=c?Qn:h?Nl:ba,u=h?Rs:Bi,d=l*(c?.82:h?2.31:e.big?1.94:1.007);lr(o,t,i,d*.768,f,.71*r);let p=e.a||0,x=Math.atan2(Cn(p)*n.sin,Vt(p));if(!a){for(let m=-4;m<=4;m++){let g=x+m*(c?.186:.741)+.069*Vt(m*6.792),y=d*Cn(g),_=d*Vt(g),b=.112+Ul(s)*.61,w=(m%3?.806:1.291)*r;_a(o,t+y*b,i+_*b,y*w,_*w,d*r*(m%2?.024:.066),m%3?f:u,At,m%2?.55:.94)}if(h||e.big){o.save(),o.translate(t,i);let m=d*(.364+.82*Ul(s));tn(o,m,d*.129*r,x-.21,x+2.67,f),tn(o,m,d*.082*r,x+2.113,x+5.07,u),o.restore()}}hi(o,t,i,d*r*.72,f,x+.53),hi(o,t,i,d*r*.51,At,x)}function fw(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.i?Rs:Qn,h=e.i?Qn:Bi,f=a?.6:1-r*r*r,u=(1.096+2.8*f)*l;if(o.save(),o.translate(t,i),lr(o,0,0,l*1.8,c,r*.753),!a){let d=s<.178;for(let p=0;p<20;p++){let x=p*2.4+s*.158,m=Cn(x),g=Vt(x),y=p%3===0?1.25:.865,_=l*(d?3.76-s*8:.61+s*4.31)*y,b=l*(d?-1.62:2.132*r)*y;_a(o,_*m,_*g,b*m,b*g,r*l*(p%3?.038:.109),p%2?c:h,At,p%4?.1:.75)}}o.scale(1,n.sin);for(let d=0;d<4;d++){let p=d*vo*.5+f*2.13;tn(o,u,r*l*.148,p,p+1.158,d%2?c:h),a||(tn(o,u*.937,r*l*.059,p+.326,p+1.661,At),hi(o,u*Cn(p),u*Vt(p),l*r*.412,At,f))}o.restore()}function Dp(n,e,t,i,s,r,a,o,l){let c=1-s;for(let h=0;h<o;h++){let f=h*2.39996+l,u=h%4,d=i*(.72+.14*u),p=Cn(f)*d,x=Vt(f)*d,m=.13+.77*Ul(s),g=(.28+.108*u)*c,y=e+p*m,_=t+x*m+.24*i*s*s;Ps(n,y,_,p*g,x*g,i*c*(u===1?.092:.047),u===1?a:r,u===1?1.7:0),u===0&&hi(n,y,_,i*c*.117,At,l)}}function uw(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.type==="hurt";if(e.type==="heal"){if(a)return;for(let m=0;m<3;m++){let g=m*2.0944,y=t+l*.69*Cn(g),_=i+l*(.54*Vt(g)-s*1.6),b=l*.157*r;o.fillStyle=Ux,o.fillRect(y-b,_-b*.32,2*b,.64*b),o.fillRect(y-b*.32,_-b,.64*b,2*b)}return}if(s>.618||e.dead)return;let f=s/.618,u=1-f,d=l*(e.crit?1.46:c?1.13:.86),p=c?sw:e.crit?Bi:ba,x=e.x*4+e.z*3;if(o.globalAlpha=u**.57,!a&&(lr(o,t,i,d*.86,p,.84),Dp(o,t,i,d,f,p,c?Nl:Bi,e.crit?13:8,x),e.crit||c))for(let m=0;m<3;m++){let g=x+2.094*m,y=d*Cn(g),_=d*Vt(g);_a(o,t+y*f,i+_*f,y*u,_*u,.075*d*u,p,At,.45)}f<.53&&(hi(o,t,i,d*.782*u,p,x+.6),hi(o,t,i,d*.671*u,At,x-.21))}function dw(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=l*(e.big?2.34:1.12),h=e.x-e.z;if(!a){lr(o,t,i,c*.78,Iu,.83),Dp(o,t,i,c,s,Rs,Nl,e.big?17:9,h);for(let f=0;f<7;f++){let u=h+f*2.38,d=c*Cn(u),p=c*Vt(u),x=Ul(s)*.85;Ps(o,t+d*x,i+p*x+c*.24*s*s,d*r*.316,p*r*.316,r*c*.139,f%2?Nx:Iu,1)}}if(s<.525&&(hi(o,t,i,c*r,Nl,h),hi(o,t,i,c*.58*r,At,h+.65)),e.big&&i>n.h*.22&&i<n.h*.82){for(let u=0;u<go;u++)Math.abs(t-Np[u])<l*2.3&&Math.abs(i-_h[u])<l*1.6&&(i=_h[u]+l*1.72);if(i>n.h*.86)return;o.save(),o.translate(t,i),o.rotate(-.147);let f=yo(37,l*.81);Ps(o,-1.43*f,0,2.77*f,0,.48*f,Nl,3),n.text("K.O.!",0,0,f,Bi,"Title",5),o.restore()}}function pw(n,e,t,i,s,r,a,o){let l=n.ctx,c=n.s*n.factor(e.z,1),h=e.type==="link",f=e.type==="mech",u=e.type==="swap",d=e.type==="nova",p=c*(u?1.09:d?3.45:f?1.98:1.45),x=h||d?Iu:f?Qn:u?ba:Nl,m=f?Bi:h?Qn:Rs;if(lr(l,t,i,p*.847,x,.39*a),h&&(hi(l,t,i,c*.65*a,Qn,.24+r*.9),hi(l,t,i,c*.426*a,At,.61-r)),!o){if((h||d||f)&&Dp(l,t,i,p,r,x,m,d?19:10,1.22),f||d)for(let g=0;g<12;g++){let y=g*2.4,_=Cn(y)*p*(.322+r*.88),b=Vt(y)*p*.41;Ps(l,t+_,s+b-r*c*1.51,0,-p*(.59+g%4*.44)*a,a*c*.063,g%3?m:At)}l.save(),l.translate(t,i),l.scale(1,h?.91:.81);for(let g=0;g<2;g++){let y=ku*r+g*vo,_=u&&g?Qn:g?m:x,b=p*(.647+.47*r);tn(l,b,c*.14*a,y,y+2.78,_,1.22),tn(l,b,c*.058*a,y+.5,y+2.78,At),hi(l,b*Cn(y+2.63),b*Vt(y+2.63),c*.162*a,At,y)}l.restore()}}var Pp=new Float32Array(34),Rp=new Float32Array(34),Dx=new Float32Array(34),Np=new Float32Array(2),_h=new Float32Array(2),Pu=new Float32Array(2),Ip=new Float32Array(48),kp=new Float32Array(48),Fx=new Float32Array(48),go=0,Dl=0;function mw(n){let e=n.s,t=n.ctx;go=Dl=0;for(let i of n.current.keys())if(i.hero!=null&&go<2){let s=i.hp<=0,r=s?.352:i.mech?2.031:1.391,a=i.a||0,o=i.atk>0&&(i.kind==="cross"||i.kind==="jab"),l=s?-.57:o?.345:i.dodging?.354:.178*(i.move||0),c=i.z+Cn(a)*l,h=r+(i.y||0),f=n.X(i.x+Vt(a)*l,c,h),u=n.Y(c,h),d=e*n.factor(c,h)*(s?.739:i.mech?.955:o?.669:.648);Np[go]=f,_h[go]=u,Pu[go++]=d,t.beginPath(),t.rect(0,0,n.w,n.h),t.moveTo(f+d,u),t.ellipse(f,u,d,d*1.112,0,0,ku),t.clip("evenodd")}else if(Dl<Ip.length&&(i.nest||i.hp<i.max&&!i.boss&&i.kind!=="dummy")){let s=i.nest?2.9:i.kind==="brute"?2.5:1.9;Ip[Dl]=n.X(i.x,i.z,s),kp[Dl]=n.Y(i.z,s),Fx[Dl++]=i.nest?33:18}}function gw(n,e,t,i,s){let r=e.type==="heal",a=e.type==="hurt",o=n.s,l=n.ctx,c=r?Ux:a?"#ff6c76":e.crit?Bi:e.dead?"#ffc176":At,h=yo(24,xo(15,o*.467))*(e.crit?1.34:a?1.19:1),f=n.reduce?1:1+.31*xo(0,1-6*t),u=(r?"+":a?"\u2212":"")+e.n,d=(u.length*.255+.16)*h,p=(e.x*17+e.z*7)%1,x=n.X(e.x,e.z,2.203)+p*.3*o,m=n.Y(e.z,2.203)-h*(.64+(n.reduce?.2:1.26*Ul(t)));if(m<n.h*.138&&(m=n.Y(e.z,.44)),x<d||x>n.w-d||m>n.h*.877)return s;for(let g=0;g<Dl;g++)Math.abs(x-Ip[g])<Fx[g]+d&&Math.abs(m-kp[g])<h*.76+3&&(m=kp[g]-h*.76-3);for(let g=0;g<go;g++)Math.abs(x-Np[g])<Pu[g]+d&&Math.abs(m-_h[g])<Pu[g]*1.112+h*.707&&(m=_h[g]-Pu[g]*1.112-h*.707);if(m<n.h*.12)return s;for(let g=0;g<s;g++)if(Math.abs(x-Pp[g])<Dx[g]+d&&Math.abs(m-Rp[g])<h&&(m=Rp[g]-h*1.057,m<n.h*.127))return s;return Math.abs(x-n.w/2)<n.w*.23&&m<n.h*(n.notice?.32:.15)?s:(Pp[s]=x,Rp[s]=m,Dx[s]=d,l.globalAlpha=yo(1,i*3.6),l.save(),l.translate(x,m),l.rotate(e.crit?-.208:a?.102:-.052),l.scale(f,f),e.crit&&(Ps(l,-d*1.36,h*.26,d*2.52,-h*.35,h*.44,ba,2),hi(l,d,-h*.37,h*.24,Bi)),n.text(u,0,0,Math.round(h),c,"Title",xo(3,h*.218)),l.restore(),s+1)}function zx(n,e){let t=n.fx,i=n.ctx,s=n.s,r=t.length;if(!r)return;i.save(),i.lineJoin="round",mw(n);let a=0,o=0;for(let l=0;l<r;l++){let c=t[l],h=c.type,f=c.left/c.life,u=1-f;if(h==="disc"||f<=0)continue;let d=h==="drop"||h==="ring"?0:h==="dodge"?.76:h==="swing"&&c.m?1.46:1,p=n.X(c.x,c.z,d),x=n.Y(c.z),m=n.Y(c.z,d);if(h!=="beam"&&(p<-s*5||p>n.w+s*5||m<-s*5||m>n.h+s*5))continue;let g=n.reduce||r>27&&l<r-21;i.globalAlpha=yo(1,f*2.86),h==="wild"?q3(n,c,u):h==="beam"?ow(n,c,p,m,u,f,n.reduce):h==="swing"?rw(n,c,p,m,u,f,n.reduce):h==="ring"?lw(n,c,p,x,u,f,g):h==="dodge"?aw(n,c,p,x,u,f,g):h==="lift"||h==="drop"?cw(n,c,p,m,u,f,g):h==="break"||h==="ricochet"?hw(n,c,p,m,u,f,g):h==="super"?fw(n,c,p,m,u,f,g):h==="kill"?dw(n,c,p,m,u,f,g):h==="heal"||h==="hit"||h==="hurt"?uw(n,c,p,m,u,f,g):(h==="link"||h==="mech"||h==="nova"||h==="swap"||h==="portal")&&pw(n,c,p,m,x,u,f,g)}for(let l=r-1;l>=0&&o<Pp.length;l--){let c=t[l];if(c.n!==void 0){let h=c.left/c.life;o=gw(n,c,1-h,h,o)}}for(let l=0;l<r;l++){let c=t[l];c.left-=e,c.left>0&&(t[a++]=c)}t.length=a,i.restore()}var{sin:Mt,cos:Bn,PI:ui}=Math,nt=[-1,1],Bx=1117477,Mo=1182761,Ma=2365770,Is=4727129,Hr=8860075,vn=16717699,bo=16744419,_o=13565748,as=2422783,Ox=12517372,Wr=16774351,fi=16732447,st=16762435,cr=13202220,Up=Qi(bi.clone()),Fp=Qi(bi.clone());for(let n of[Up,Fp])n.fragmentShader=`
    uniform float flash;
    varying vec3 paint;
    varying float cueMask;
    void main(){
      float hot=smoothstep(.006,.25,max(paint.r,paint.b));
      gl_FragColor=vec4(paint+vec3(.53,.043,.021)*hot*flash*cueMask,1.);
      #include <colorspace_fragment>
    }`;Up.uniforms.flash.value=.92;Fp.uniforms.flash.value=.29;function Gx(n,e){let t=n(e,({shape:r,box:a,spike:o,band:l,sweep:c,ball:h})=>{r(Ma,0,0,0,[[-.22,.131,.125],[.102,.299,.213],[.314,.065,.082]],6,.017),r(Mo,0,.378,.056,[[-.206,.138,.152],[-.164,.251,.239],[-.056,.393,.344],[.101,.434,.363],[.209,.367,.321],[.296,.253,.249],[.333,.086,.092]],12,.01);for(let f of nt)c(vn,[[.037*f,.404,.384,.009,.011],[.143*f,.421,.382,.064,.034],[.237*f,.469,.342,.074,.039],[.316*f,.546,.277,.005,.006]]),c(Hr,[[.047*f,.471,.417,.006,.011],[.213*f,.54,.344,.033,.024],[.381*f,.593,.203,.003,.003]]),c(Is,[[.229*f,.33,.045,.116,.125],[.417*f,.429,-.045,.116,.083],[.584*f,.538,-.162,.014,.013]]),c(vn,[[.329*f,.347,.069,.023,.029],[.433*f,.42,.038,.057,.024],[.574*f,.509,-.111,.002,.003]]),c(Bx,[[0,.262,.335,.023,.013],[.129*f,.286,.326,.025,.023],[.227*f,.339,.326,.003,.003]]),h(Wr,.146*f,.421,.409,.023,.046,.011,0,.39*f,0,.35*f,6),r(Hr,.251*f,.527,0,[[0,.152,.125],[.148,.126,.113,.125*f,-.036],[.254,.096,.074,.137*f,-.067],[.393,.003,.003,.069*f,-.192]],8,.009),c(vn,[[.389*f,.737,-.058,.126,.117],[.396*f,.832,-.089,.077,.069],[.302*f,.951,-.202,.003,.003]]),o(Wr,.103*f,.297,.347,.034,-.094,.038,-.025*f,0),c(Is,[[.125*f,.091,-.082,.092,.097],[.292*f,.191,-.197,.134,.061],[.439*f,.257,-.304,.094,.024],[.58*f,.321,-.358,.004,.004]]),o(vn,.407*f,.23,-.256,.096,-.193,.038,.149*f,.073);l(vn,0,.162,.034,.316,.043,.242,0,0,-.098,0,6)}),i=[],s=[];for(let r of nt)i.push(n(t,({shape:a,spike:o})=>{a(Is,0,0,0,[[-.39,.164,.18],[-.274,.159,.142],[.027,.107,.104]],5,.009);for(let l of nt)o(bo,.055*l,-.341,0,.049,-.179,.063,0,-.097)},.288*r,.091,0)),s.push(n(t,({shape:a})=>{a(Mo,0,0,0,[[-.321,.134,.163,0,.042],[-.246,.122,.162,0,.034],[.036,.082,.071]],6)},.131*r,-.117,0));return(r,a,o,l,c,h)=>{t.position.set(0,.443+.092*o+.015*Mt(r*5)-.098*c,.21*l),t.rotation.set(-.165+.11*o-.287*c+.52*l-.449*h,a*.23,.15*a);for(let f=0;f<2;f++)i[f].rotation.set(-.37+nt[f]*a*.71+.626*c-1.94*l,0,nt[f]*(.37+c*1.12)),s[f].rotation.x=-a*nt[f]*1.1+.28*c}}function xw(n,e){let t=n(e,({shape:r,band:a,box:o,ball:l,sweep:c})=>{for(let h of nt)c(Hr,[[.323*h,-.241,.032,.046,.058],[.326*h,.14,.107,.107,.073],[.183*h,.329,.169,.086,.064],[.037*h,.563,.19,.002,.003]]),c(st,[[.127*h,-.299,.17,.019,.032],[.303*h,-.136,.258,.049,.044],[.367*h,.11,.212,.023,.024],[.465*h,.271,.208,.004,.004]]);r(Is,0,0,0,[[-.508,.022,.013,0,-.07],[-.139,.368,.253],[.118,.391,.269],[.464,.024,.021]],8,.018),a(st,0,0,.236,.321,.045,.307,.018,0,ui/2),l(Wr,0,0,.267,.282,.263,.114,0,0,0,0,14),l(vn,0,0,.348,.172,.199,.074,0,0,0,0,12),r(Mo,0,0,.407,[[-.146,.005,.006],[0,.069,.047],[.143,.006,.006]],7),l(16383231,.066,.065,.434,.032,.032,.021)}),i=n(t,({shape:r,box:a})=>{for(let o=0;o<6;o++){let l=o*ui/3,c=Mt(l),h=Bn(l);r(o%2?vn:st,.5*c,.5*h,-.061,[[-.117,.031,.031],[0,.152,.119],[.207,.021,.014]],4,.01,-l),a(Hr,.431*c,.431*h,-.099,.256,.034,.059,0,-l)}}),s=[];for(let r of nt)s.push(n(t,({shape:a,box:o,sweep:l})=>{for(let c=0;c<2;c++){let h=(.36+c*.181)*r;l(c?bo:st,[[0,-.023,0,.069,.061],[.17*r,-.179,-.16,.048,.041],[h,-.436,-.114,.038,.029],[1.121*h,-.568,.019,.025,.02],[h,-.62,.172,.002,.002]],void 0,6),a(c?Hr:Is,0,0,-.092,[[-.596,.013,.014,.171*r,-.179-c*.214],[-.256,.153,.112,r*(.133+c*.12),-.056-c*.149],[.068,.097,.069,0,-.015]],4,.016)}o(vn,.113*r,-.203,-.032,.104,.036,.023)},.33*r,0,-.034));return(r,a,o,l,c,h)=>{t.position.set(0,1.019+.114*Mt(r*3)+.149*c,.24*l),t.rotation.x=-.517-.19*h+.11*a,t.scale.setScalar(1+.162*c-.16*l),i.rotation.z=.73*r+c*2.09;for(let f=0;f<2;f++)s[f].rotation.z=nt[f]*(.3+.23*Mt(5*r)+.613*c)}}function vw(n,e){let t=n(e,({shape:r,box:a,spike:o,sweep:l,ball:c})=>{r(Ma,0,0,-.049,[[-.179,.187,.446],[.061,.263,.641],[.231,.171,.384]],6,.015),r(Mo,0,.082,.361,[[-.157,.165,.173],[-.034,.308,.342],[.158,.296,.263],[.203,.189,.146]],6,.018),c(Ma,0,.014,.656,.163,.115,.166,.009),c(Mo,0,.042,.784,.116,.093,.064),l(as,[[0,.213,.651,.023,.012],[0,.294,.492,.046,.024],[0,.381,.25,.004,.004]],[0,1,0]);for(let h of nt)o(Is,.165*h,.111,.341,.139,.357,.127,.119*h,-.274,.01),l(as,[[.06*h,.115,.669,.004,.004],[.163*h,.138,.616,.041,.034],[.244*h,.217,.536,.031,.031],[.387*h,.264,.381,.003,.002]]),l(Is,[[.213*h,.041,.387,.065,.102],[.292*h,.139,.261,.121,.085],[.414*h,.275,.087,.004,.004]],[1,0,0]),l(1752507,[[.162*h,.176,.376,.051,.032],[.247*h,.336,.238,.046,.032],[.269*h,.414,.173,.002,.003]]),l(Is,[[.197*h,-.096,.139,.063,.072],[.289*h,.066,.016,.099,.113],[.304*h,.163,-.26,.056,.045],[.379*h,.149,-.433,.003,.003]],[1,0,0]),o(Wr,.099*h,.013,.739,.039,-.163,.049,.008*h,.011),o(1752507,.199*h,.096,.089,.081,.171,.136,.136*h,-.36);for(let h=0;h<3;h++)o(as,0,.145,.116-h*.18,.094,.258-h*.035,.084,0,-.292)}),i=n(t,({shape:r,sweep:a})=>{a(as,[[0,.187,-.217,.076,.073],[0,.387,-.386,.056,.066],[0,.496,-.571,.083,.095],[0,.639,-.722,.003,.002]],[1,0,0]),r(Is,0,0,0,[[0,.107,.107],[.124,.138,.111,0,-.25],[.326,.058,.111,0,-.42],[.485,.008,.009,0,-.561]],5,.008)},0,.044,-.437),s=[];for(let r of nt)s.push(n(t,({shape:a,band:o})=>{for(let l of nt)a(Ma,l*.145,0,0,[[-.416,.106,.137,0,.061],[-.343,.092,.123,0,.045],[-.203,.062,.066,0,-.068],[.017,.101,.139]],5,.008),o(as,l*.145,-.327,.044,.101,.022,.128,0,0,0,0,5)},0,-.025,r*.312));return(r,a,o,l,c,h)=>{t.position.set(0,.447+.076*o+.009*Mt(r*6)-.061*c+.094*l,.217*l),t.rotation.x=.165*a-.262*h+.231*c-.308*l,i.rotation.y=.323*Mt(r*8);for(let f=0;f<2;f++)s[f].rotation.x=nt[f]*(a*.943-.624*c-1.118*l)}}function yw(n,e){let t=n(e,({shape:r,band:a,box:o,spike:l,sweep:c})=>{r(cr,0,.331,.061,[[.08,.419,.349],[.202,.391,.313],[.281,.266,.259],[.319,.073,.119]],12,.01);for(let h of nt){c(cr,[[.056*h,.259,.415,.046,.041],[.223*h,.233,.396,.043,.039],[.366*h,.3,.231,.054,.041],[.396*h,.463,.036,.033,.014]]),c(st,[[.026*h,.438,.441,.049,.035],[.161*h,.485,.421,.044,.038],[.321*h,.639,.302,.036,.041],[.383*h,.83,.187,.002,.003]]);for(let f=0;f<3;f++)o(f===1?fi:cr,h*.138,.164-f*.054,.381-f*.018,.103,.019,.034,0,h*.264)}r(Is,0,0,0,[[-.369,.292,.28],[.206,.549,.406],[.349,.415,.298]],7,.021),r(Ma,0,.259,.061,[[-.114,.326,.26],[.217,.403,.338],[.359,.246,.234]],8,.018),a(cr,0,.296,.068,.424,.072,.347,0,0,-.13),o(Mo,0,.347,.381,.229,.068,.061),o(vn,0,.347,.441,.184,.031,.021),o(st,0,.403,.453,.028,.114,.026);for(let h of nt)l(st,h*.244,.469,.067,.099,.304,.14,.191*h,-.088),o(fi,.209*h,-.033,.366,.179,.038,.031,0,h*.492,0,.241*h)}),i=[],s=[];for(let r of nt)i.push(n(t,({shape:a,band:o,box:l,spike:c})=>{a(cr,0,0,0,[[-.146,.289,.313],[-.047,.336,.352],[.136,.33,.322],[.24,.23,.23],[.276,.107,.094]],10,.016),o(st,0,-.078,0,.347,.021,.358),o(Bx,0,-.049,0,.347,.017,.358);for(let h=-1;h<=1;h++)l(st,.126*h,.031,.31-.038*Math.abs(h),.047,.042,.052,0,.785,h*.162),c(st,h*.102,.146,0,.081,.246-Math.abs(h)*.048,.101,h*.082,-.056);a(Ma,0,-.162,0,[[-.589,.287,.292],[-.24,.308,.299],[-.156,.19,.19],[.1,.163,.179]],6,.015),o(cr,0,-.654,0,.327,.064,.321),o(fi,0,-.494,0,.318,.053,.309,0,0,0,0,6);for(let h of nt)c(st,.106*h,-.679,0,.094,-.227,.122,0,-.043),l(cr,.104*h,-.625,.217,.076,.103,.067)},.531*r,.109,0)),s.push(n(t,({shape:a,band:o})=>{a(Ma,0,0,0,[[-.429,.182,.224,0,.039],[-.274,.163,.186],[.05,.154,.141]],6),o(cr,0,-.247,0,.177,.048,.196,0,0,0,0,6)},r*.216,-.25,0));return(r,a,o,l,c,h)=>{t.position.set(0,.681+.029*Mt(3*r)+.043*o-.047*c,.09*l),t.rotation.set(-.082-.19*c+.336*l-.252*h,.123*a,.103*a);for(let f=0;f<2;f++)i[f].rotation.set(-.48+.371*a*nt[f]-2.446*c-1.196*l,0,nt[f]*(.189+.376*c-.201*l)),s[f].rotation.x=-.708*a*nt[f]}}function _w(n,e){n(e,({band:i,shape:s,sweep:r,box:a})=>{i(Hr,0,.347,0,.531,.034,.531,0,0,0,0,16),i(bo,0,.374,0,.415,.051,.415,0,0,0,0,16),i(Mo,0,.128,0,.86,.111,.86,.017),i(vn,0,.241,0,.821,.041,.821),i(Ma,0,.304,0,.804,.051,.804);for(let o=0;o<6;o++){let l=o*ui/3,c=Mt(l),h=Bn(l);r(Hr,[[c*.698,.226,h*.698,.095,.089],[c*.815,.491,h*.815,.132,.092],[c*.824,.792,h*.824,.071,.059],[c*.67,1.07,h*.67,.012,.003]],[h,0,-c]),a(vn,.804*c,.371,.804*h,.084,.084,.046,0,.785,0,l),s(Is,.589*Mt(l),.176,.589*Bn(l),[[0,.176,.216],[.309,.132,.157,0,.061],[.78,.007,.013,0,.239]],5,.015,0,0,l),s(st,.589*Mt(l),.176,.589*Bn(l),[[.384,.123,.149,0,.085],[.49,.107,.11,0,.121]],5,0,0,0,l)}});let t=n(e,({shape:i,band:s,sweep:r})=>{for(let a=0;a<6;a++){let o=Mt(a*ui/3),l=Bn(a*ui/3);r(Wr,[[o*.022,.647,l*.022,.003,.003],[o*.237,.374,l*.237,.032,.021],[o*.342,.164,l*.342,.017,.014]],[l,0,-o]),r(Hr,[[o*.338,.134,l*.338,.013,.009],[o*.413,-.142,l*.413,.051,.041],[o*.07,-.594,l*.07,.003,.002]],[l,0,-o])}i(vn,0,0,0,[[-.675,.016,.014],[-.193,.429,.429],[.168,.361,.361],[.74,.009,.009]],6,.013),s(Hr,0,0,0,.483,.091,.483,0,0,.147,0,6);for(let a=0;a<3;a++){let o=a*ui*2/3;i(bo,.531*Mt(o),0,.531*Bn(o),[[-.213,.01,.01],[0,.134,.134],[.229,.008,.008]],4,.01)}});return(i,s,r,a,o,l)=>{t.rotation.y=i,t.position.y=1.121+.085*Mt(i*3)+.125*o,t.scale.setScalar(1+.16*o-.17*l)}}function bw(n,e){let a=n(e,({shape:h,band:f,spike:u,box:d,sweep:p,ball:x})=>{for(let m of nt){for(let g=0;g<4;g++){let y=(.829-g*.086)*m,_=.55-g*.205;p(g%2?878185:708524,[[.254*m,.155,-.135,.143,.125],[y*.815,_,-.389,.197,.098],[y,_+.156,-.561,.142,.07],[y*1.29,_+.339,-.842,.005,.003]],[.1,1,.5],7,2,.01),p(st,[[.5*m,_,-.299,.013,.013],[y,_+.174,-.487,.029,.018],[y*1.26,_+.341,-.803,.003,.004]])}p(16331059,[[.327*m,.456,-.084,.104,.049],[.811*m,.437,-.367,.107,.044],[.97*m,.174,-.614,.091,.03],[1.285*m,.063,-.672,.084,.027],[1.509*m,.295,-.683,.003,.003]]),p(Wr,[[.216*m,-.104,.206,.117,.062],[.453*m,-.351,.227,.11,.04],[.559*m,-.716,.38,.084,.032]],void 0,6,2,.008);for(let g=0;g<4;g++)x(st,m*(.134+g*.121),.129+.052*g,.453-.039*g,.062,.071,.059)}h(878185,0,0,0,[[-.563,.567,.43,0,-.167],[-.145,.386,.295],[.391,.621,.467],[.714,.314,.309]],8,.027),f(16331059,0,-.126,0,.476,.085,.397),f(st,0,-.121,0,.486,.029,.404),f(16331059,0,.515,0,.637,.122,.476,.014);for(let m of nt)d(st,.237*m,.279,.403,.275,.036,.05,0,.448*m,0,.278*m),u(708524,.46*m,.453,-.073,.285,.67,.289,.451*m,-.494,.013),u(16331059,.242*m,.508,-.329,.227,-.723,.164,.713*m,.38),u(708524,.38*m,-.047,0,.206,-.787,.263,.312*m,.161,.012),d(Wr,.294*m,-.395,.377,.083,.207,.014,0,m*.129,0,m*.189),d(16331059,.294*m,-.395,.401,.041,.061,.015,0,.783)}),o=n(a,({shape:h,band:f,box:u,spike:d,sweep:p,ball:x})=>{for(let m of nt){p(st,[[.039*m,.016,.406,.006,.009],[.171*m,.116,.399,.029,.019],[.31*m,.203,.351,.019,.023],[.471*m,.323,.239,.005,.004]]),p(16331059,[[.12*m,-.064,.406,.004,.003],[.24*m,-.101,.337,.017,.021],[.341*m,-.103,.259,.021,.01],[.45*m,-.013,.171,.007,.009]]),p(735551,[[.36*m,.014,.037,.123,.066],[.619*m,.079,-.017,.091,.054],[.827*m,.152,-.16,.004,.005]]);for(let g=0;g<3;g++){let y=m*(.754+.128*g),_=.473+g*.041;f(st,y,_,-.082,.017,.117,.013),x(16331059,y,_-.142,-.084,.041,.053,.039,0,0,0,0,6),d(st,y,_-.146,-.083,.047,-.201,.041,0,.008)}}h(Wr,0,0,0,[[-.448,.129,.164,0,.302],[-.261,.28,.23,0,.166],[.104,.497,.407],[.319,.372,.331],[.424,.119,.15]],8,.027),u(735551,0,-.357,.456,.104,.064,.041),u(16331059,0,.183,.381,.107,.109,.033,.011,.785);for(let m of nt)u(735551,m*.22,.004,.346,.164,.072,.037,0,.321*m,0,.412*m),u(708524,m*.21,.008,.395,.126,.029,.017,0,.328*m,0,.412*m),u(16331059,m*.231,-.145,.321,.066,.022,.019,0,.479*m,0,.513*m),d(708524,.371*m,.041,-.073,.183,.286,.171,.436*m,-.158,.012),h(st,0,0,0,[[.182,.123,.133,.273*m,-.025],[.509,.086,.104,.541*m,-.062],[.633,.082,.091,.927*m,-.122],[.971,.053,.056,1.149*m,-.163],[1.302,.008,.008,1.156*m,-.207]],6,.019),d(st,.535*m,.449,-.061,.087,.514,.092,.089*m,-.104,.01),d(st,.84*m,.583,-.126,.082,.604,.086,.107*m,-.132,.01),d(st,1.054*m,.829,-.136,.069,.216,.073,.297*m,-.047,.011),f(16331059,.394*m,.326,-.051,.143,.068,.126,0,-.72*m)},0,.945,.149),l=[],c=[];for(let h of nt)l.push(n(a,({shape:f,band:u,box:d})=>{f(735551,0,0,0,[[-.873,.252,.263],[-.719,.282,.254],[-.287,.226,.187],[.086,.234,.268]],7,.018),f(878185,0,0,0,[[-.26,.331,.37],[.191,.378,.352],[.291,.204,.24]],6,.018),u(st,0,-.154,0,.365,.043,.38),u(16331059,0,-.531,0,.277,.083,.261),d(Wr,0,.041,.327,.11,.11,.034,0,.785);for(let p=-1;p<2;p++)d(st,p*.124,-.88,.099,.045,.157,.071,0,p*.149)},.63*h,.4,0)),c.push(n(a,({shape:f,band:u})=>{f(735551,0,0,0,[[-.91,.191,.227,0,.061],[-.636,.112,.134,0,-.064],[-.416,.139,.143,0,.054],[.045,.237,.192]],7,.014),u(st,0,-.773,.021,.179,.058,.197)},.239*h,-.329,0));return(h,f,u,d,p,x,m)=>{a.position.set(0,1.246+.026*Mt(3*h)+.11*u-.153*p,.203*d),a.rotation.set(.14*u+.41*d-.13*p-.185*x,.084*f,0),o.rotation.set(-.314+.261*p-.157*d,.14*Mt(h*2),.041*Bn(h*4));for(let g=0;g<2;g++)l[g].rotation.set(-.31+.45*f*nt[g]-1.168*d,0,nt[g]*(.284+.137*m+1.216*p)),c[g].rotation.x=-f*nt[g]*.839+.304*p}}function Mw(n,e){let r=n(e,({shape:l,band:c,box:h,spike:f,sweep:u,ball:d})=>{for(let p of nt){u(9684223,[[.106*p,.482,.301,.053,.033],[.399*p,.529,.221,.092,.076],[.562*p,.462,.094,.041,.066],[.716*p,.244,-.009,.011,.018]],void 0,8,3),u(as,[[.196*p,.437,.433,.031,.024],[.454*p,.448,.369,.032,.034],[.627*p,.476,.056,.006,.002]]),l(2442667,.592*p,.123,.182,[[-.4,.052,.071],[-.247,.144,.179],[.193,.183,.19],[.397,.074,.106]],10,.012);for(let x=0;x<3;x++)h(1186121,.647*p,.131-x*.089,.349,.069,.021,.024,0,p*.281);u(_o,[[.218*p,-.495,.28,.047,.036],[.351*p,-.663,.231,.045,.036],[.458*p,-.978,.21,.004,.004]])}for(let p=0;p<10;p++)d(9684223,.218*Bn(p*.628),-.298+.218*Mt(p*.628),.422,.039,.041,.038,0,0,0,0,6);l(2442667,0,0,0,[[-.862,.216,.237],[-.211,.574,.389],[.378,.682,.476],[.536,.411,.34]],6,.024),c(1186121,0,-.69,0,.457,.123,.391),c(as,0,-.838,0,.353,.06,.357),f(as,0,-.791,0,.232,-.54,.234,0,0),h(1186121,0,.196,.297,.538,.292,.212,.02,0,-.199);for(let p of nt)h(_o,p*.207,.184,.542,.204,.071,.038,0,.343*p,-.193),h(9684223,p*.54,.223,.192,.104,.292,.197,0,-.146*p),h(_o,p*.337,-.281,.336,.054,.154,.058,0,-.509*p);c(_o,0,-.298,.39,.182,.044,.182,.013,0,ui/2),c(Ox,0,-.298,.441,.117,.031,.116,0,0,ui/2)}),a=[],o=[];for(let l of nt)a.push(n(r,({box:c,shape:h,sweep:f})=>{for(let u=0;u<3;u++){let d=-.136-u*.062,p=.24+u*.244;f(u===1?9684223:2442667,[[.124*l,p,d,.126,.091],[.412*l,p-.014,d-.053,.109,.073],[.562*l,p+.164,d-.183,.103,.052],[.673*l,p+.529,d-.266,.017,.011]],void 0,7,2,.009),f(as,[[.222*l,p+.043,d+.041,.016,.021],[.429*l,p+.066,d,.027,.028],[.591*l,p+.262,d-.182,.003,.003]])}c(1186121,0,.281,0,.217,.459,.179,.025);for(let u=0;u<3;u++)c(_o,0,.155+u*.175,.185,.157,.042,.036);h(2442667,0,0,0,[[.651,.297,.258],[.823,.263,.22],[1.246,.111,.123]],4,.021),c(as,0,1.139,0,.071,.245,.074),c(9684223,-l*.226,.624,-.054,.071,.312,.066)},.329*l,.226,-.364)),o.push(n(r,({box:c,band:h,shape:f})=>{for(let u=0;u<8;u++){let d=u*ui/4;c(9684223,.434*Mt(d),-.528,.434*Bn(d),.083,.141,.033,0,0,0,d),c(as,.42*Mt(d),-.046,.42*Bn(d),.063,.158,.041,0,0,0,d)}h(9684223,0,-.693,0,.421,.032,.42),h(1186121,0,-.646,0,.431,.03,.435),f(2442667,0,0,0,[[-.763,.339,.343],[-.429,.449,.433],[.272,.461,.442],[.412,.32,.307]],8,.023),h(1186121,0,-.749,0,.383,.165,.373,.018),h(9684223,0,-.284,0,.477,.089,.482),h(_o,0,-.823,0,.394,.051,.386),h(as,0,-.93,0,.279,.041,.268),h(Ox,0,-.973,0,.153,.038,.154),c(1186121,0,.031,.388,.216,.201,.051),c(_o,0,.031,.449,.091,.091,.033,0,.785)},.899*l,-.062,0));return(l,c,h,f,u,d,p)=>{r.position.set(0,1.896+.131*Mt(3.5*l)+.198*u,.216*f),r.rotation.set(-.231+.154*c-.238*d,c*.085,.057*Mt(l*2));for(let x=0;x<2;x++)a[x].rotation.z=-nt[x]*(.389+.671*u+.217*p+.084*Bn(l*2)),o[x].rotation.set(-.619-.741*u-1.052*f+.094*Mt(l*3+x),0,nt[x]*(.198+.943*u-.21*f))}}function Sw(n,e){let r=n(e,({shape:c,box:h,band:f,spike:u,sweep:d})=>{for(let p of nt){for(let x=0;x<4;x++){let m=p*(.409+x*.079);d(x%2?5386564:2693940,[[.167*p,-.132,.307,.101,.119],[m,.042+x*.144,.527,.092,.089],[m*1.31,.207+x*.142,.161,.093,.087],[m*1.47,.496+x*.181,-.182,.026,.02]],void 0,7,2,.011),d(st,[[.371*p,-.042,.553,.007,.006],[m,.081+x*.144,.604,.022,.014],[m*1.23,.149+x*.165,.29,.005,.004]])}d(fi,[[.289*p,.427,-.281,.161,.111],[.538*p,.812,-.461,.116,.116],[.693*p,1.3,-.571,.004,.006]])}for(let p=0;p<10;p++){let x=2*ui*p/10;h(cr,.325*Mt(x),.041+.325*Bn(x),.685,.043,.046,.038,0,-x)}c(fi,0,0,0,[[-.561,.529,.467],[.321,.89,.634],[.769,.531,.42]],8,.026),f(2693940,0,-.319,0,.699,.195,.553),f(5386564,0,.347,0,.902,.203,.648,.016),f(1576742,0,.031,.591,.372,.079,.368,.029,0,ui/2),f(fi,0,.041,.671,.293,.052,.289,0,0,ui/2),f(st,0,.041,.728,.197,.041,.196,0,0,ui/2);for(let p of nt)h(5386564,p*.061,.021,.77,.028,.289,.019,0,0,0),h(st,p*.534,.327,.467,.183,.041,.037,0,.569*p,0,.669*p),u(2693940,p*.491,.264,-.157,.341,.926,.293,.389*p,-.272,.018)}),a=n(r,({shape:c,box:h,spike:f,sweep:u})=>{for(let d of nt){u(fi,[[.174*d,.22,.044,.112,.107],[.283*d,.487,.021,.131,.139],[.225*d,.763,-.039,.073,.069],[.314*d,1.022,-.129,.002,.003]],[0,0,1],7),u(st,[[.213*d,.381,.157,.063,.047],[.293*d,.571,.132,.053,.037],[.201*d,.874,.046,.003,.003]]),u(5386564,[[.04*d,.117,.354,.018,.033],[.179*d,.169,.384,.084,.061],[.351*d,.237,.274,.069,.057],[.563*d,.48,.121,.003,.004]]);for(let p=0;p<3;p++)h(fi,d*(.059+p*.087),-.101,.352,.022,.074,.016,0,.14*d)}c(1576742,0,0,0,[[-.327,.326,.284],[.256,.427,.392],[.398,.259,.284]],7,.019),f(fi,0,.212,-.106,.342,1.029,.299,.072,-.21,.016),f(st,0,.301,.032,.213,.551,.233,-.053,-.139);for(let d of nt)f(fi,.183*d,.227,0,.173,.597,.157,.234*d,-.231),h(fi,.169*d,.043,.317,.167,.069,.039,0,.43*d,0,.32*d),h(st,.159*d,.044,.36,.106,.035,.028,0,.432*d,0,.32*d),h(5386564,.188*d,-.167,.261,.175,.11,.043,0,.187*d,0,.38*d),f(st,.279*d,-.198,.239,.079,.25,.114,.136*d,.063)},0,.764,.212),o=[],l=[];for(let c of nt)o.push(n(r,({shape:h,band:f,box:u,spike:d})=>{for(let p=0;p<8;p++){let x=p*ui/4;u(5386564,.511*Mt(x),-.788,.511*Bn(x),.091,.193,.032,0,0,0,x),u(st,.499*Mt(x),-.857,.499*Bn(x),.023,.135,.053,0,0,0,x)}h(fi,0,0,0,[[-1.233,.416,.369],[-.837,.493,.488],[-.48,.302,.294],[.122,.458,.429]],7,.021),f(2693940,0,-.919,0,.531,.127,.518),f(5386564,0,-.553,0,.417,.109,.417),h(2693940,0,0,0,[[-.279,.547,.511],[.246,.593,.578],[.394,.364,.341]],7,.022);for(let p=-1;p<=1;p++)u(5386564,p*.259,-1.221,.149,.123,.213,.267,.017),d(fi,p*.213,.237,0,.127,.458-.094*Math.abs(p),.17,.137*p,-.127);u(fi,0,.043,.521,.129,.129,.042,0,.785),u(st,0,.043,.573,.081,.081,.021,0,.785)},c*.954,.289,0)),l.push(n(r,({shape:h,band:f})=>{h(5386564,0,0,0,[[-.893,.378,.417,0,.076],[-.534,.299,.316],[-.123,.348,.369],[.048,.253,.249]],6,.019),f(fi,0,-.47,0,.336,.093,.339),f(1576742,0,-.821,.064,.403,.084,.433)},c*.421,-.36,0));return(c,h,f,u,d,p,x)=>{r.position.set(0,1.295+.041*Mt(c*3)+.084*f-.137*d,.137*u),r.rotation.set(.079+.223*u-.154*p,.077*h,.051*h),a.rotation.x=-.406+.051*Mt(c*3),a.scale.y=1+.211*x+.096*d;for(let m=0;m<2;m++)o[m].rotation.set(-.156+.31*h*nt[m]-.864*u-2.98*d,0,nt[m]*(.172+.251*d)),l[m].rotation.x=-.563*h*nt[m]}}function ww(n,e){let a=n(e,({shape:f,band:u,box:d,spike:p,sweep:x,ball:m})=>{for(let g of nt){for(let y=0;y<4;y++){let _=y*.102*g;x(y%2?6763944:2822737,[[.29*g,.436,.28,.152,.11],[_+.051*g,-.189,.35-y*.021,.12,.097],[_*1.48+.091*g,-.948,.23-.02*y,.099,.119],[_*1.91+.186*g,-1.513+y*.073,.24-y*.034,.004,.002]],void 0,7)}x(st,[[.137*g,.136,.514,.018,.021],[.076*g,-.418,.457,.024,.023],[.151*g,-1.142,.392,.017,.015],[.241*g,-1.408,.286,.003,.003]]);for(let y=0;y<6;y++){let _=g*(.192+y*.089),b=.147+y*.04,w=.488-y*.017;m(st,_,b,w,.049,.049,.033,0,0,0,0,6),p(y%2?12532479:vn,_,b-.043,w,.048,-.144,.031,0,.014)}x(6763944,[[.377*g,.31,.091,.184,.209],[.938*g,.561,.032,.169,.109],[1.289*g,.791,-.211,.112,.072],[1.512*g,1.139,-.407,.004,.004]],void 0,8,3,.01),x(st,[[.608*g,.418,.292,.021,.027],[.914*g,.532,.183,.034,.031],[1.233*g,.788,-.074,.039,.028],[1.502*g,1.104,-.381,.003,.004]])}f(2822737,0,0,0,[[-1.43,.736,.491,0,-.21],[-1.029,.587,.414,0,-.127],[-.396,.329,.351],[.23,.601,.457],[.516,.647,.374]],8,.027),f(525344,0,0,0,[[-1.31,.257,.061,0,.224],[-.497,.139,.065,0,.336],[.386,.33,.12,0,.356]],6),u(st,0,-.333,0,.424,.053,.401);for(let g of nt)f(525344,.391*g,0,0,[[.113,.273,.291],[.381,.479,.454,.103*g],[.618,.364,.331,.319*g],[.891,.009,.009,.922*g,-.158]],6,.014),f(6763944,.391*g,0,0,[[.281,.307,.29],[.436,.491,.459,.099*g],[.623,.359,.344,.322*g],[.891,.009,.009,.927*g,-.187]],6),d(st,.449*g,.304,.431,.427,.037,.043,0,g*.378,0,.167*g),d(6763944,.482*g,.168,.429,.494,.057,.052,0,g*.483,0,.184*g),p(12532479,.251*g,-.406,.108,.116,-1.01,.099,.319*g,.08);d(st,0,.073,.486,.184,.184,.064,.012,.785),d(vn,0,.073,.556,.122,.122,.043,0,.785),d(bo,0,.073,.608,.051,.051,.011,0,.785)}),o=n(a,({shape:f,band:u,box:d,spike:p,sweep:x,ball:m})=>{for(let g of nt)x(2822737,[[0,.382,.47,.084,.061],[.345*g,.206,.403,.093,.075],[.514*g,-.113,.306,.137,.136],[.412*g,-.421,.327,.127,.093],[.601*g,-.706,.166,.006,.003]],void 0,9,3,.009),x(12532479,[[0,.349,.466,.018,.014],[.287*g,.197,.447,.013,.021],[.436*g,-.151,.436,.017,.017],[.351*g,-.464,.364,.003,.003]]),x(vn,[[.049*g,-.079,.581,.006,.006],[.136*g,-.072,.577,.035,.021],[.218*g,-.021,.537,.042,.025],[.333*g,.081,.488,.002,.003]]),m(16383231,.187*g,-.033,.589,.027,.022,.014,0,0,0,0,6),x(st,[[.073*g,.413,.512,.041,.07],[.191*g,.532,.495,.031,.036],[.372*g,.717,.431,.054,.057],[.411*g,.995,.459,.003,.004]]);d(st,0,.501,.523,.102,.102,.037,0,.785),d(vn,0,.497,.561,.067,.067,.019,0,.785),f(6763944,0,0,0,[[-.444,.577,.491],[-.139,.579,.541],[.352,.479,.472],[.612,.316,.34,0,-.083]],8,.018),f(525344,0,0,.146,[[-.438,.314,.249],[-.235,.514,.427],[.172,.404,.386],[.444,.036,.192]],8,.019);for(let g of nt)d(vn,.19*g,-.047,.534,.114,.047,.031,0,g*.417,0,g*.362),d(bo,.181*g,-.047,.563,.053,.027,.02,0,g*.417,0,g*.362),p(2822737,.509*g,-.118,.109,.146,-.46,.173,.239*g,.031);u(cr,0,.442,-.021,.546,.097,.524,.011),u(st,0,.393,-.021,.566,.038,.546);for(let g=0;g<8;g++){let y=g*ui/4,_=Mt(y),b=Bn(y);p(st,_*.469,.452,b*.469,.143,g%2?.277:.433,.143,_*.151,b*.151,.01),d(vn,_*.535,.473,b*.535,.054,.053,.029,.008,.785,0,y)}},0,.895,.059),l=[],c=[],h=[];for(let f of nt){l.push(n(a,({shape:d,box:p})=>{for(let x=0;x<3;x++){let m=f*(.682+x*.277),g=-.264-x*.216;d(x===1?6763944:2822737,0,0,0,[[-1.714+x*.247,.038,.033,m+.29*f,g-.348],[-1.334+x*.261,.283,.102,m,g-.211],[-.314,.421,.191,f*.479,-.201],[.078,.321,.177,.132*f,-.129]],6,.015),p(x===1?vn:12532479,m*.95,-1.192+x*.265,g-.068,.071,.087,.059,0,.784)}},0,.287,-.131));let u=n(a,({shape:d,band:p,box:x,sweep:m})=>{for(let g=-1;g<=1;g++)m(525344,[[g*.129,-.811,.214,.049,.081],[g*.14,-1.013,.202,.049,.067],[g*.097,-1.271,.079,.011,.014]]),x(st,.141*g,-.693,.289,.057,.057,.034,0,.785);p(st,0,-.584,0,.276,.019,.277),d(2822737,0,0,0,[[-.932,.356,.342],[-.811,.331,.316],[-.416,.193,.196],[-.169,.227,.237],[.051,.27,.257]],7,.021),p(st,0,-.856,0,.374,.057,.359),p(6763944,0,-.708,0,.318,.063,.306);for(let g=-1;g<=1;g++)x(525344,g*.148,-1.041,.031,.063,.202,.087,.006,.178*g)},.681*f,.206,0);c.push(u),h.push(n(u,({shape:d,band:p})=>{d(vn,0,0,0,[[-.319,.021,.019],[0,.239,.219],[.277,.026,.027]],6,.011),p(bo,0,0,0,.242,.032,.242)},0,-1.438,0))}return(f,u,d,p,x,m,g)=>{a.position.set(0,1.766+.102*Mt(f*3)+.126*x,.189*p),a.rotation.set(.057+.141*d+.246*p-.157*m,.064*Mt(f*2),.05*u),o.rotation.set(-.351+.056*Mt(f*2),.173*Mt(f*1.6),.08*Bn(f*2));for(let y=0;y<2;y++)l[y].rotation.set(.283+.129*Bn(f*3+y)+.087*u,.092*nt[y],nt[y]*(.121+.46*g+.516*x+.097*Mt(f*4))),c[y].rotation.set(-.451+.14*Mt(f*3+y)-.818*x-1.47*p,0,nt[y]*(.524+.285*g+.543*x-.508*p),"ZYX"),h[y].rotation.y=f*3,h[y].scale.setScalar(.504+.396*g+.692*x-.281*p)}}var Tw={stag:bw,volt:Mw,forge:Sw,king:ww,imp:Gx,hound:vw,brute:yw,seer:xw,nest:_w};function Vx(n){let e=new at,t=[];function i(o,l,c,h,f){let u=ot(o,"foe_"+n+"_"+t.length,l,c,h,f);return t.push(u),u}let s=(Tw[n]||Gx)(i,e),r=bi,a=-1/0;return e.pose=({t:o=0,run:l=0,move:c=0,attack:h=0,hit:f=0,wind:u=0,phase:d=!1}={})=>{u>.65&&(a=o),!u&&h<.25&&o>=a&&o-a<.088&&(u=1-(o-a)/.088);let p=f>.51?so:u>.6?Up:d?Fp:bi;if(p!==r){r=p;for(let m=0;m<t.length;m++)t[m].material=p}let x=c*Mt(l);s(o,x,Math.abs(x),Math.min(1,h*4,2.08*(1-h)),u,f,d)},e.pose(),e}var So=Math.PI*2,Sa=Math.PI;function zp(n){let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function qx(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ja(i);return s.colorSpace=Un,s.anisotropy=4,s}function Aw(){let n=zp(519292),e=512,t=qx(e,e,(i,s,r)=>{i.fillStyle="#557747",i.fillRect(0,0,s,r);for(let o=0;o<125;o++){let l=n()*s,c=n()*r,h=8+n()*45,f=i.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,o%2?"#96a66556":"#224f4754"),f.addColorStop(1,"#77885300"),i.fillStyle=f;for(let u of[-s,0,s])for(let d of[-r,0,r])i.save(),i.translate(u,d),i.fillRect(l-h,c-h,h*2,h*2),i.restore()}let a=["#355e44","#426c4c","#577c4c","#6e914f","#77965b","#90a86a","#adb777"];for(let o=0;o<10800;o++){let l=n()*s,c=n()*r,h=1.3+n()*5.2,f=n()*3-1.7;i.fillStyle=a[Math.floor(n()*a.length)],i.globalAlpha=.35+n()*.44,i.beginPath(),i.moveTo(l,c),i.quadraticCurveTo(l+f*.5,c-h*.62,l+f*1.3,c-h),i.lineTo(l+.7+n(),c+.11),i.fill()}i.globalAlpha=.62;for(let o=0;o<560;o++){let l=n()*s,c=n()*r;for(let h=0;h<3;h++){let f=h*So/3;i.beginPath(),i.ellipse(l+Math.cos(f),c+Math.sin(f),1.25,.81,f,0,So),i.fillStyle=o%3?"#97a56d":"#406b4c",i.fill()}}i.globalAlpha=1});return t.wrapS=t.wrapT=tl,t.repeat.set(11,10),t}function Ew(){return qx(1024,626,(n,e,t)=>{let i=zp(9626),s=n.createLinearGradient(0,0,e,t);s.addColorStop(0,"#547a7d"),s.addColorStop(.5,"#3b686f"),s.addColorStop(1,"#547d7c"),n.fillStyle=s,n.fillRect(0,0,e,t);for(let l=0;l<t;l+=4)n.fillStyle=l%8?"#78a19a38":"#2049513a",n.fillRect(0,l,e,1);for(let l=0;l<8e3;l++)n.fillStyle=l%3?"#cadfc317":"#2448532a",n.fillRect(i()*e,i()*t,1+i()*4,1);n.strokeStyle="#304f58",n.lineWidth=5,n.strokeRect(6,6,e-12,t-12),n.strokeStyle="#d6b389",n.lineWidth=2,n.strokeRect(23,23,e-46,t-46),n.strokeStyle="#8da9a2",n.lineWidth=1;for(let l=1;l<6;l++)n.beginPath(),n.moveTo(l*e/6,0),n.lineTo(l*e/6,t),n.stroke();for(let l=1;l<4;l++)n.beginPath(),n.moveTo(0,l*t/4),n.lineTo(e,l*t/4),n.stroke();function r(l,c,h,f=!1){n.beginPath(),l.forEach(([u,d],p)=>p?n.lineTo(u,d):n.moveTo(u,d)),f&&n.closePath(),n.strokeStyle=c,n.lineWidth=h,n.lineJoin="round",n.stroke()}let a=e*.5,o=t*.5;n.beginPath(),n.arc(a,o,94,0,So),n.strokeStyle="#b6c5ac",n.lineWidth=3,n.stroke(),n.beginPath(),n.arc(a,o,85,0,So),n.strokeStyle="#92aba6",n.lineWidth=1,n.stroke(),r([[a-63,o+27],[a-18,o-31],[a+2,o-4],[a+22,o-30],[a+63,o+27]],"#c5c9a8",5),r([[a-31,o-14],[a-18,o-31],[a-7,o-16]],"#d4ceac",8),r([[a-42,o+39],[a+40,o+39]],"#cabc96",2);for(let l of[-1,1])for(let c of[-1,1]){let h=l<0?37:e-37,f=c<0?37:t-37;r([[h,f-c*61],[h,f],[h-l*83,f]],"#e0b182",7),r([[h-l*13,f-c*75],[h-l*13,f-c*15],[h-l*99,f-c*15]],"#dfa574",2)}n.textAlign="center",n.font="bold 17px sans-serif",n.fillStyle="#d7c3a8",n.fillText("B A C K Y A R D   D O J O",a,t-39)})}function Cw(n,e,t,i,s,r){let a=[];for(let o=0;o<13;o++){let l=o*So/13;a.push([e+Math.cos(l)*i*(.87+.11*Math.sin(o*3.24)),.014,t+Math.sin(l)*s])}for(let o=0;o<13;o++)n.tri([e,.014,t],a[(o+1)%13],a[o],r)}function Rw(n,e,t,i,s){let r=[16764789,15909569,11052260,15852998,15501941][s%5];for(let a=0;a<8;a++){let o=a*2.41,l=i*(.25+.73*n.random()),c=e+Math.cos(o)*l,h=t+Math.sin(o)*l,f=n.range(.16,.43),u=[c+.055,f,h-.04];n.tri([c-.019,.028,h],[c+.025,.028,h],u,5275732),n.tri([c-.1,f*.65,h+.02],[c+.01,f*.49,h],[c-.13,f*.39,h+.047],5802836);for(let d=0;d<5;d++){let p=d*So/5,x=p-.63,m=p+.63;n.tri([u[0],f+.008,u[2]],[u[0]+Math.cos(m)*.074,f+.013,u[2]+Math.sin(m)*.074],[u[0]+Math.cos(x)*.074,f+.033,u[2]+Math.sin(x)*.074],r)}n.gem(u[0],f+.027,u[2],.028,.02,.027,16041064)}}function Hx(n,e,t,i){for(let s=0;s<5;s++){let r=s*2.4,a=e+.51*i*Math.cos(r),o=t+.42*i*Math.sin(r);n.gem(a,.3*i,o,.6*i,.42*i,.56*i,n.pick([3960912,5211991,6459223]),.2,r,0,s%3===0);for(let l=0;l<3;l++){let c=l*2.14+r;n.gem(a+Math.cos(c)*.29*i,.58*i,o+Math.sin(c)*.29*i,.086*i,.036*i,.1*i,8628584,-.25,c)}}}function Wx(n,e,t,i,s,r,a=!1){n.slab(e,t,i,s+.19,r+.21,.14,15522752,.035),n.box(e,t,i+.081,s,r,.04,a?14200181:3759472),n.box(e,t-r*.2,i+.11,s*.95,r*.48,.033,a?14925441:4353660),n.box(e-s*.17,t+r*.13,i+.143,.048,r*.71,.018,a?15783328:7839917,-.38);for(let o of[-.23,.23])n.box(e+s*o,t,i+.159,.036,r,.033,15195072);n.box(e,t+r*.095,i+.17,s,.041,.04,15589320),n.slab(e,t-r*.53-.04,i+.12,s+.36,.1,.25,15128248,.032)}function Xx(n,e,t,i,s,r,a,o=4346208){for(let c of[-1,1]){n.quad([e+c*s*.5,t,i+r*.5],[e+c*s*.5,t,i-r*.5],[e,t+a,i-r*.5],[e,t+a,i+r*.5],c<0?o:4873315),n.box(e+c*s*.5,t-.075,i,.12,.16,r,14273450),n.beam(e+c*s*.5,t,i+r*.5,e,t+a,i+r*.5,.11,14273450,.11,4);for(let h=1;h<7;h++){let f=h/7,u=e+c*s*.5*(1-f);n.box(u,t+a*f+.015,i,.06,.024,r-.08,5400171)}}n.tri([e-s*.48,t,i+r*.485],[e+s*.48,t,i+r*.485],[e,t+a*.95,i+r*.485],6788250),n.box(e,t-.02,i+r*.48,s,.14,.1,14273450),n.box(e,t+a*.4,i+r*.499,.11,a*.83,.09,14273450),n.beam(e-s*.26,t+.03,i+r*.49,e,t+a*.51,i+r*.49,.061,14273450,.061,4),n.beam(e+s*.26,t+.03,i+r*.49,e,t+a*.51,i+r*.49,.061,14273450,.061,4),n.beam(e,t+a+.01,i-r*.5,e,t+a+.01,i+r*.5,.093,o,.093,6)}function Pw(n){n.place(2.32,0,-10.7,-.044,()=>{n.slab(0,.23,0,8.88+.19,.46,4.7+.18,7898497,.12,10659218),n.box(0,2.32,0,8.88,3.86,4.7,5868441);for(let s=0;s<23;s++){let r=.52+s*.158;n.box(0,r,2.35+.02,8.88,.045,.071,s%4?5211026:6000538);for(let a of[-1,1])n.box(a*(8.88*.5+.013),r,0,.048,.038,4.7,4618629)}for(let s of[-1,1])n.box(s*(8.88*.5-.077),2.34,2.35+.077,.15,3.87,.1,15195589);Xx(n,0,4.32,0,9.62,5.4,2.12),n.box(2.64,5.46,-.51,.72,2.04,.82,10448988),n.slab(2.64,6.52,-.51,.91,.17,1,7691863,.05);for(let s=0;s<6;s++)n.box(2.64,4.72+s*.28,-.08,.73,.022,.037,12883064);Wx(n,-2.87,2.69,2.35+.086,1.68,1.39),Wx(n,2.4,2.66,2.35+.086,2.21,1.42,!0),n.slab(-.52,1.7,2.35+.092,1.39,2.48,.14,14931642,.034),n.box(-.52,1.67,2.35+.174,1.16,2.24,.067,12351573),n.box(-.52,2.06,2.35+.222,.79,.77,.036,5009792);for(let s of[1.76,2.14])n.box(-.52,s,2.35+.248,.82,.038,.03,15452316);n.box(-.52,1.02,2.35+.224,.78,.41,.037,10117706),n.gem(-.12,1.53,2.35+.28,.065,.065,.051,14924918);for(let s=0;s<13;s++)n.box(-.28,.267,2.35+.16+s*.18,6.49,.132,.173,s%3===1?12028517:11173982);n.box(-.28,.14,2.35+2.41,6.61,.28,.11,9334873);for(let s=0;s<2;s++)n.slab(-.64,.088+s*.095,2.35+2.99-s*.31,2.28,.16,.47,11182218,.042,12628375);for(let s of[-1,1])n.box(-.23+s*3.02,1.71,2.35+1.48,.19,2.84,.19,15061943),n.box(-.23+s*3.02,.65,2.35+1.48,.32,.66,.31,9215892),n.beam(-.23+s*3.02,2.6,2.35+1.48,-.23+s*2.57,3.01,2.35+1.48,.082,15325369,.078,4);n.box(-.23,3.12,2.35+.84,6.72,.2,2.29,4875627,0,-.15),n.box(-.23,2.96,2.35+1.98,6.76,.17,.12,13945513);for(let s=0;s<10;s++)n.box(-3.18+s*.64,2.86,2.35+1.85,.11,.17,.39,8550239);for(let s of[-1,1]){let r=s<0?-2.72:2.26;n.slab(r,.55,2.35+1.46,1.18,.47,.52,10121811,.063);for(let a=0;a<6;a++)n.gem(r-.47+a*.19,.86,2.35+1.46,.16,.14,.19,a%3?7444067:14387346)}n.box(.35,2.13,2.35+.27,.22,.44,.16,6441280),n.box(.35,2.13,2.35+.37,.135,.31,.07,16765324)})}function Iw(n){n.place(-5.58,0,-5.88,-.16,()=>{n.slab(0,.16,0,1.77,.31,1.45,8283214,.067),n.box(0,.71,0,1.64,1.02,1.36,14132326);for(let l=0;l<6;l++)n.box(-.68+l*.27,.7,.689,.019,.92,.022,12225365);Xx(n,0,1.28,0,2.06,1.68,.59,4549234),n.box(0,.53,.709,.73,.62,.035,4142139),n.cyl(0,.84,.723,.365,.365,.038,4208443,16,0,0,Sa/2),n.box(0,1.225,.747,.79,.155,.055,15913376);for(let l of[-1,1])n.cyl(l*.57,.116,1.08,.222,.27,.222,l<0?3900352:14243408,10),n.cyl(l*.57,.231,1.08,.167,.167,.018,6646631,10),n.box(l*.57,.14,1.33,.13,.044,.021,15851450);n.torus(1.15,.051,.69,.19,.26,13005169,12,Sa/2)});let i=-9.38,s=-3.81,r=-6.99;for(let l of[i,s])n.cyl(l,1.12,r,.073,.091,2.24,9138779,6),n.gem(l,2.26,r,.111,.091,.1,12359793);let a=l=>2.12-.24*Math.sin(l*Sa);for(let l=0;l<12;l++){let c=l/12,h=(l+1)/12;n.beam(i+(s-i)*c,a(c),r,i+(s-i)*h,a(h),r,.015,7236183,.014,5)}let o=[7710891,15059113,12942184,13092007,7969712];for(let l=0;l<5;l++){let c=.13+l*.18,h=i+(s-i)*c,f=a(c),u=l===2?.72:.52,d=l%2?.59:.83;for(let p=0;p<3;p++){let x=p/3,m=(p+1)/3,g=y=>[h+(y-.5)*u,f-d+.048*Math.sin(y*8+l),r+.083*Math.sin(y*6+l)+.12];n.quad([h+(x-.5)*u,f,r],[h+(m-.5)*u,f,r],g(m),g(x),o[l])}for(let p of[-1,1])n.box(h+p*u*.36,f+.027,r+.02,.037,.112,.05,13017205,p*.08)}}function kw(n){Pw(n),Iw(n);for(let t of[-1,1]){for(let i=0;i<17;i++){let s=t*(5.72+i*.46),r=-7.31-.34*Math.cos(i*.35),a=1.09+.069*Math.sin(i*2.7);n.box(s,a*.5,r,.422,a,.13,i%3?11698784:10975065),n.tri([s-.211,a,r+.067],[s+.211,a,r+.067],[s,a+.105,r+.067],12620912)}for(let i=0;i<32;i++){let s=-8.35+i*.52,r=t*11.21,a=.99+.044*Math.sin(i*3);n.box(r,a*.5,s,.14,a,.48,i%4?10713949:12028262)}for(let i=0;i<7;i++)n.box(t*11.18,.62,-7.3+i*2.42,.22,1.24,.22,7956562)}let e=[[-7.92,-2.7,2.18,1.02],[-6.77,3.16,1.45,.84],[7.56,-2.37,1.85,1.22],[6.96,4.05,1.76,.91],[-3.22,-5.25,.92,.49],[4.56,-5.52,1.05,.62]];for(let t=0;t<e.length;t++){let[i,s,r,a]=e[t];Cw(n,i,s,r,a,7234122);for(let o=0;o<13;o++){let l=o*So/13,c=i+r*.91*Math.cos(l),h=s+a*Math.sin(l);n.gem(c,.075,h,.15+.047*Math.sin(o),.095,.14,n.pick([11117451,9081726,11183240]),.09,l)}for(let o=0;o<4;o++){let l=o*2.41,c=i+r*.42*Math.cos(l),h=s+a*.42*Math.sin(l);o%2===0&&Hx(n,c,h,.61),Rw(n,c+.27,h+.13,.35+o%2*.1,(o+t)%5)}}for(let t=0;t<12;t++){let i=t/11,s=4.25+2.03*Math.sin(i*2.65),r=5.15-10.7*i;n.gem(s,.031,r,.56+.09*Math.sin(t),.064,.39,n.pick([10789258,9345673,10593678]),n.range(-.04,.04),t*.76),t%3===0&&n.gem(s-.43,.025,r+.16,.13,.04,.11,7440228)}for(let t=0;t<7;t++){let i=t/6,s=-4.21-i*1.05,r=1.74-i*5.64;n.gem(s,.034,r,.39,.056,.28,n.pick([9279622,10791053]),.03,t*.48)}for(let t=0;t<660;t++){let i=n.range(-10.9,10.9),s=n.range(-7.1,7.3);if(Math.abs(i)<4.16&&Math.abs(s)<2.72||Math.abs(i)<5&&n.random()<.58)continue;let r=n.range(.044,.12),a=n.pick([5999184,7969105,6326615,9218663]);for(let o=0;o<3;o++){let l=i+o*.033+.02*Math.sin(t),c=s+.027*o;n.tri([l-.019,.009,c],[l+.023,.009,c],[l+(o-1)*.054,.019+r*(.79+o*.1),c-.031],a)}}n.place(7.68,0,-5.48,-.19,()=>{n.slab(0,.76,0,1.59,.13,.72,10846047,.047);for(let t of[-1,1])for(let i of[-.25,.25])n.box(t*.62,.38,i,.094,.76,.094,9007449);for(let t of[-1,0,1])n.cyl(t*.47,.97,0,.19,.14,.31,12092259,8),Hx(n,t*.47,0,.29);n.cyl(.76,.3,.65,.3,.24,.58,13212520,9);for(let t of[.21,.37,.53])n.cyl(.76,t,.65,.286,.285,.032,10254682,9);for(let t=0;t<3;t++)n.gem(.65+t*.12,.62,.65+Math.sin(t*2)*.084,.099,.099,.099,t===1?15449192:12045155)}),n.place(-7.66,0,-.61,Sa*.46,()=>{for(let t of[-1,1])n.box(t*.93,.27,0,.14,.54,.46,6845290);for(let t=0;t<3;t++)n.box(0,.57,-.21+t*.19,2.33,.11,.17,12028772);n.box(-.52,.68,.015,.56,.14,.44,14394238),n.box(-.52,.78,.025,.52,.078,.4,8697528)})}function Lw(n){let e=[8105166,4362639,1583182,6369341,1512237][n],t=[13555902,11060657,9994652,12943719,7362435][n];return new wt(new Ys(57,24,12),new _t({side:Mn,depthWrite:!1,uniforms:{hi:{value:new Ne(e)},lo:{value:new Ne(t)}},vertexShader:"varying vec3 ray;void main(){ray=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform vec3 hi,lo;void main(){float h=smoothstep(-.10,.66,ray.y);vec3 sky=mix(lo,hi,h);float cloud=sin(ray.x*30.+ray.z*12.+sin(ray.z*36.)*.65)+sin(ray.x*18.-ray.z*35.);sky+=vec3(.035,.042,.048)*smoothstep(.48,1.72,cloud)*(1.-h);
    gl_FragColor=vec4(sky,1.);
    #include <colorspace_fragment>
    }`}))}function Dw(n,e,t,i){let s=zp(i+14529),r=[],a=(l,c,h,f=0,u=1,d=0,p=0)=>{let x=e.make(l,d);return x.position.set(c,p,h),x.scale.setScalar(u),x.rotation.y=f,x.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)}),n.add(x),r.push(x),x};if(t===0){for(let l=0;l<20;l++){let c=-23+l*2.46,h=-17-s()*4;a("tree",c,h,s()*3,.93+s()*.67,l%2?0:2)}for(let l of[-1,1])a("tree",l*10.45,-5.29,l*.72,1.02,l<0?1:2),a("tree",l*12.52,-1.62,l*.42,1.25,0),a("tree",l*13.28,-9.55,l*.3,1.47,2),a("tree",l*9.78,3.12,l*.7,.82,l<0?2:1);return}let o=[null,[["tower",-5.7,-10,.17,.88],["building",6.6,-6.93,-.25,.81],["arch",.76,-5.6,.08,.78],["tree",-4.74,-2.69,.58,.84,1],["tree",4.49,-3.55,-.4,.93,1],["ruin",-6.38,-1.93,.44,.73]],[["tower",-4.76,-10.24,.24,.95],["building",3.66,-6.89,-.17,1,2],["arch",-.39,-4.86,.12,.72],["building",-8.49,-5.51,.4,.83,1],["ruin",6.52,-1.88,-.29,.89]],[["tower",3.28,-9.56,-.24,1.06],["building",-5.26,-6.65,.28,.99],["arch",.44,-5.71,.06,.85],["tree",6.16,-2.46,-.34,.9,1],["ruin",-6.11,-2.4,.28,.9]],[["tower",.39,-11.12,.17,1.19],["building",-6.88,-6.54,.31,1.06],["arch",.53,-4.86,.03,.9],["tree",5.39,-2.95,-.42,.92],["ruin",-4.95,-2.94,.45,.87]]][t];for(let[l,c,h,f,u,d]of o)a(l,c,h,f,u,d);for(let l of[-1,1]){for(let c=0;c<5;c++)a("tree",l*(7.9+c*1.51),-7.4-c*1.02,.41*c,.86+s()*.5,c%3);for(let c=0;c<4;c++)a("shrub",l*(3.82+c*1.56),-3.61-c*.83,s()*2,.72+s()*.21,c%3);for(let c of[-3.49,-.71])a("lamp",l*4.27,c,l*.28,.81);a("detail",l*3.23,-1.47,l*.46,.81,1)}}function Nw(n,e){let t=[[],[5598068,6847873,7767427],[3557727,4214886,4740715],[5456975,7098451,6442069],[6640239,7429754,6312301]][e];for(let i=-8;i<=8;i++)for(let s=-6;s<=6;s++){let r=(s+i%2*.5)*1.55,a=i*.98;n.slab(r,-.061,a,1.524,.12,.951,t[Math.abs(i*3+s*7)%3],.043)}if(e===1)for(let i=0;i<76;i++){let s=n.range(-8,8),r=n.range(-6.5,5.3);Math.abs(s)<2.72&&n.random()<.76||n.gem(s,.012,r,.069,.014,.041,i%2?14194087:12158624,n.range(0,2),n.range(0,4))}else if(e===2)for(let i of[-1,1])for(let s=0;s<14;s++)n.box(i*2.89,.014,-6.63+s*1.03,.058,.028,.79,s%3?6993341:13206188);else if(e===3)for(let i of[-1,1])for(let s=0;s<9;s++)n.box(i*3.16,.015,-4.8+s*1.18,.23,.028,.48,12224348,0,0,-.42);else{for(let i=0;i<5;i++)n.torus(0,.015,0,1.21+i*.245,.009,12427147,24,Sa/2);for(let i of[-1,1])n.box(i*3.04,.013,0,.044,.021,14.6,12228996)}}function Yx(n=0,e=0,t=1){let i=new at,s=Tu(n||1,t),r=[],a=[],o=(c,h,f=!0)=>{let u=new wt(c,h);return u.castShadow=f,u.receiveShadow=!0,i.add(u),r.push(c,h),u},l=Lw(n);if(l.renderOrder=-5,i.add(l),r.push(l.geometry,l.material),n){o(rr(t+198,h=>Nw(h,n)),new jn({vertexColors:!0,side:In}),!1);let c=o(new Fn(56,52),new jn({color:[0,3561557,1457493,7880256,4341853][n]}),!1);c.rotation.x=-Sa/2,c.position.y=-.23}else{let c=Aw();a.push(c);let h=new jn({map:c,color:14806980});h.onBeforeCompile=m=>{m.vertexShader=`varying vec3 groundPos;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPos=(modelMatrix*vec4(transformed,1.)).xyz;`),m.fragmentShader=`varying vec3 groundPos;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 w=groundPos.xz;float mist=.50+.27*sin(w.x*.52+w.y*.29)+.13*sin(w.x*1.10-w.y*.91)+.08*cos(w.y*1.69);
        diffuseColor.rgb*=mix(vec3(.61,.81,.88),vec3(1.28,1.14,.82),mist);
      `)},h.customProgramCacheKey=()=>"painted-backyard";let f=o(new Fn(64,52),h,!1);f.rotation.x=-Sa/2,f.position.y=-.021;let u=o(rr(t+441,kw),new jn({vertexColors:!0,side:In}));u.receiveShadow=!0,o(new _i(7.91,.07,4.86),new jn({color:3887449})).position.set(0,.02,0);let p=Ew();a.push(p);let x=o(new Fn(7.9,4.85),new jn({map:p}),!1);x.rotation.x=-Sa/2,x.position.y=.056}return Dw(i,s,n,t),i.tick=c=>s.tick(c),i.free=()=>{for(let c of r)c.dispose();for(let c of a)c.dispose();s.dispose()},i.name=["Backyard dojo","Cedarfall shrine","Monroe transit stop","Emberworks casting yard","Archive chapel"][n],i}var qr=Math.PI*2,Op=new Map,Lu=new Map,Bp=new Map,Gp=new Map,Hp={value:0},Uw=Qi(new _t({vertexColors:!0,vertexShader:`
    varying vec3 paint;
    attribute float finish;
    ${du}
    void main(){
      vec3 N=normalize(mat3(modelMatrix)*normal);
      float key=dot(N,normalize(vec3(-.57,.85,.54)));
      float glimmer=pow(max(0.,dot(N,normalize(vec3(-.3,.78,.56)))),19.);
      float rim=max(0.,dot(N,normalize(vec3(.5,.45,-.85))));
      vec3 shade=mix(vec3(.34,.248,.428),vec3(1.26,1.17,1.07),smoothstep(-.6,.72,key));
      paint=color*shade+pow(rim,4.)*vec3(.068,.109,.216)+glimmer*vec3(.189,.145,.111);
      if(castLampCount>0&&finish>=0.){
        vec3 world=(modelMatrix*vec4(position,1.)).xyz;
        vec3 eye=normalize(cameraPosition-world);
        paint+=localBounce(world,N,eye,color,finish);
      }
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec3 paint;void main(){gl_FragColor=vec4(paint,1.);
    #include <colorspace_fragment>
  }`})),Fw=new Ki({vertexColors:!0,toneMapped:!1}),ei=2169395,di=14395734,hr=16768390,zw=new Set([di,hr,16764485,11651050,15975789,15251043,14988909,14790237,11895880,16639120,14726252,14725482,14394471]);function ks(n,e){if(!Lu.has(n)){let t=e();t.index?(Lu.set(n,t.toNonIndexed()),t.dispose()):Lu.set(n,t)}return Lu.get(n)}var Ow=()=>ks("cube",()=>new _i),Bw=()=>ks("ico",()=>new na(1)),Gw=()=>ks("sphere",()=>new Ys(1,16,10)),Du=(n,e,t=8)=>ks("cyl"+[n,e,t].join("/"),()=>new Pr(n,e,1,t));function Vw(n,e){if(Op.has(n))return Op.get(n);let t=[{p:[],n:[],c:[],f:[]},{p:[],n:[],c:[]}],i=new je,s=new Je,r=new N,a=new Yt,o=new _n,l=new N,c=new N,h=new Ne;function f(m,g,y,_,b,w,M,v,S=0,T=0,A=0,C=!1){let I=t[C?1:0],k=m.attributes.position,L=m.attributes.normal;i.compose(c.set(g,y,_),a.setFromEuler(o.set(S,T,A)),l.set(b,w,M)),s.getNormalMatrix(i),h.set(v);let D=zw.has(v)?.85:v===ei?-1:.13;for(let O=0;O<k.count;O++)r.fromBufferAttribute(k,O).applyMatrix4(i),I.p.push(r.x,r.y,r.z),C||(r.fromBufferAttribute(L,O).applyNormalMatrix(s),I.n.push(r.x,r.y,r.z),I.f.push(D)),I.c.push(h.r,h.g,h.b)}e({put:f,box:(m,g,y,_,b,w,M,v=0,S=0,T=0,A=!1)=>f(Ow(),m,g,y,_,b,w,M,S,T,v,A),cyl:(m,g,y,_,b,w,M,v=8,S=0,T=0,A=!1)=>f(Du(_,b,v),m,g,y,1,w,1,M,T,S,0,A),gem:(m,g,y,_,b,w,M,v=0,S=0,T=!1)=>f(Bw(),m,g,y,_,b,w,M,0,S,v,T)});let x=t.map((m,g)=>{if(!m.p.length)return null;let y=new Pt;return y.setAttribute("position",new $e(m.p,3)),g||(y.setAttribute("normal",new $e(m.n,3)),y.setAttribute("finish",new $e(m.f,1))),y.setAttribute("color",new $e(m.c,3)),y.computeBoundingSphere(),y});return Op.set(n,x),x}function pi(n,e,t){Vw(e,t).forEach((i,s)=>{i&&n.add(new wt(i,s?Fw:Uw))})}var jx=()=>ks("portal-disc",()=>new Fn(2,2)),Zx=`varying vec2 uv0;
  void main(){uv0=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function Hw(n,e){let t=e?"gate"+n:"seal"+n;if(Bp.has(t))return Bp.get(t);let i=new _t({uniforms:{t:Hp,tint:{value:new Ne(n)}},defines:e?{GATE:1}:{},vertexShader:Zx,side:In,toneMapped:!1,fragmentShader:`
      uniform float t;
      uniform vec3 tint;
      varying vec2 uv0;
      float line(float d,float w,float soft){return 1.-smoothstep(w,w+soft,abs(d));}
      float hash(vec2 p){return fract(sin(dot(p,vec2(173.82,419.14)))*41895.17);}
      float mountain(float x){
        return .045*sin(13.*x)+.084*cos(7.*x)+.023*cos(26.*x)+.017*sin(46.*x);
      }
      void main(){
        vec2 p=uv0;float r=length(p);
        if(r>1.) discard;
        float a=atan(p.y,p.x+.0001);
        float phase=a*3.+r*8.-t*.97;
        vec3 hot=mix(tint,vec3(1.),.67);
        vec3 silk=mix(vec3(.092,.042,.79),tint,.26);
        vec3 col=vec3(.009,.005,.045);
        float arc=a/6.2831853;
        float sweep=phase+.24*sin(4.*a-r*5.+t*1.21);
        float whorl=arc*4.+1.71*log(.28+r)-t*.151+.04*sin(phase);
        vec2 s=p*11.+vec2(.21*t,.24*t);
        float star=smoothstep(.885,.981,hash(floor(s)))*line(length(fract(s)-.5),.017,.135);
        #ifdef GATE
          vec2 v=p*(.84+.38*r*r);
          float horizon=-.144+.027*sin(v.x*5.+.37*t);
          float sky=v.y-horizon;
          float y=abs(sky);
          float shimmer=.037*sin(83.*v.y+.37*t+sin(v.x*48.+.73*t));
          if(sky<0.){v.x+=shimmer;y+=shimmer;}
          vec3 skyCol=mix(silk*.17,vec3(.004,.005,.056),smoothstep(.037,.78,y));
          skyCol+=tint*(.667*exp(-3.7*y)) + vec3(.86,.28,.18)*exp(-14.*y);
          float m=length(v-vec2(.171,.153+.013*cos(t*.54)));
          skyCol+=hot*(.82*line(m,.134,.004)+.396*exp(-5.3*m));
          float farRange=mountain(v.x+.018*sin(.37*t))+.135;
          skyCol=mix(skyCol,vec3(.034,.012,.127)+tint*.119,smoothstep(-.01,.01,farRange-y));
          float nearRange=mountain(v.x*1.378+.575+.043*sin(.19*t))+.099;
          skyCol=mix(skyCol,vec3(.011,.004,.068)+silk*.047,smoothstep(-.01,.01,nearRange-y));
          if(sky<0.){
            skyCol*=.535;
            skyCol+=hot*(.227+.136*sin(93.*sky))*exp(-9.*abs(v.x-.163+shimmer));
          }
          skyCol+=hot*(line(sky,.002,.013)*.9+star*.84);
          col=mix(skyCol,col,smoothstep(.29,.767,r+.047*sin(phase)));
          col+=tint*line(r-.698-.031*sin(phase),.001,.031)*.17;
        #else
          float u=a-1.57+.089*sin(t*1.26);
          float petal=.41+.163*cos(u*5.)-.048*cos(10.*u);
          float pistil=.275+.096*cos(u*5.);
          vec3 cherry=vec3(1.,.115,.48);
          col+=tint*.181+silk*.146+star*.8;
          col+=cherry*(line(r-petal,.006,.046)*.74+line(r-petal,.025,.152)*.42);
          col+=hot*(line(r-petal,.013,.02)*.92+line(r-pistil,.004,.029)*.683);
          col+=vec3(.08,.98,.95)*line(r-.132,.023,.051);
          col+=hot*line(r,.066,.036);
        #endif
        // Broken travelling highlights sweep over the lip. The outer edge
        // stays fine enough to see the player even on top of a linked crystal.
        float orb=smoothstep(.39,.86,r);
        float ripple=.024*sin(4.*a+5.*r-1.13*t)+.012*cos(9.*a-2.*t);
        float trail=fract(whorl)-.5;
        float edge=smoothstep(-.17,.7,sin(sweep));
        float fin=line(trail,.012,.041)+line(trail-.124,.003,.032)*.611;
        col+=orb*(silk*.41+mix(silk,tint,edge)*(.29+line(trail,.045,.171)*.68)+tint*fin*.79);
        col+=hot*orb*line(trail+.111,.001,.023)*smoothstep(.28,.73,cos(17.*a-3.*r+t));
        col+=tint*line(r-.841-ripple,.018,.117)*(.34+.24*edge);
        col+=hot*line(r-.905-ripple,.005,.021)*edge*.966;
        col+=hot*line(r-.968-ripple*.39,.003,.019)*.665;
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`});return Bp.set(t,i),i}function wo(n,e,t,i){Gp.has(e)||Gp.set(e,new _t({uniforms:{tint:{value:new Ne(e)}},vertexShader:Zx,fragmentShader:`varying vec2 uv0;uniform vec3 tint;
      void main(){float f=max(0.,1.-dot(uv0,uv0));gl_FragColor=vec4(tint,f*f*.33);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:Ir}));let s=new wt(jx(),Gp.get(e));s.rotation.x=-Math.PI/2,s.position.y=.066,s.scale.set(t,i,1),n.add(s)}function Ww(n,e,t,i){let s=new at;n.add(s),s.position.y=t?1.784:1.131,s.rotation.x=t?-.245:-.425;let r=t?1.224:.737,a=t?1.555:.754,o=new wt(jx(),Hw(e,t));o.scale.set(r,a,1),s.add(o);let l=(t?"gate":"link")+e,c=new Ne(e).lerp(new Ne(16777215),.42).getHex(),h=new at;s.add(h),t?(ot(s,"arch-"+l,({box:f,sweep:u,band:d,ball:p})=>{for(let x of[-1,1]){let m=(g,y,_,b,w,M)=>{let v=[];for(let S=0;S<=8;S++){let T=w+S*(M-w)/8,A=y+.028*Math.sin(6*T);v.push([x*Math.cos(T)*A*r,Math.sin(T)*A*a,_,b*(S===8||S===0?.18:1),b*.794])}u(g,v,[0,0,1],7,2)};m(2564921,1.106,-.054,.163,-1.209,1.513),m(di,1.135,.057,.057,-1.016,1.488),m(5851271,1.134,.033,.087,-.875,.39),m(e,1.015,.068,.027,-1.019,1.492),m(c,1.161,.107,.029,.172,1.204);for(let g=0;g<5;g++){let y=-.795+g*.471,_=x*r*1.109*Math.cos(y),b=a*1.109*Math.sin(y);f(di,_,b,.058,.076,.073,.121,0,x*y+.783),f(e,_,b,.195,.04,.04,.019,0,x*y+.783)}u(6313346,[[x*.914,-1.591,.19,.271,.181],[x*1.225,-1.061,.074,.251,.183],[x*1.546,-.391,.03,.124,.128],[x*1.571,.087,-.056,.011,.012]],[0,0,1],8,3,.013),u(hr,[[x*1.027,-1.535,.366,.031,.046],[x*1.232,-1.023,.238,.054,.041],[x*1.537,-.373,.183,.017,.026],[x*1.572,.082,-.021,.004,.003]]),u(di,[[0,1.536,.086,.091,.062],[x*.373,1.696,.075,.072,.071],[x*.826,1.727,.041,.007,.007]])}f(ei,0,1.697,.059,.181,.181,.109,.012,.785),f(di,0,1.697,.157,.156,.156,.087,0,.785),f(e,0,1.697,.241,.102,.102,.016,0,.785),p(c,0,1.697,.26,.032,.081,.021)}),pi(n,"foot-"+l,({cyl:f,box:u,gem:d})=>{for(let p of[-1,1])f(p*1.133,.135,.053,.347,.486,.257,ei,7),f(p*1.133,.287,.053,.356,.371,.064,di,7),f(p*1.133,.433,.053,.258,.312,.229,4274286,7),d(p*1.183,.635,.323,.096,.314,.088,e,-.11*p,0,!0),u(p*1.16,.366,.339,.186,.044,.119,hr)})):ot(s,"sakura-"+l,({sweep:f,ball:u})=>{for(let d=0;d<5;d++){let p=d*qr/5+Math.PI*.5,x=Math.cos(p),m=Math.sin(p);for(let g of[-1,1]){let y=(_,b,w,M)=>[x*_-g*m*b,m*_+g*x*b,w,M,M*.62];f(16721023,[y(.555,.213,-.037,.02),y(.694,.173,.009,.088),y(.828,.103,.029,.069),y(.919,.096,.038,.004)]),f(16760523,[y(.621,.191,.026,.003),y(.761,.149,.064,.021),y(.899,.107,.061,.006)])}u(16764242,x*.723,m*.723,.059,.055,.061,.055)}}),pi(h,"floating-"+l,({gem:f})=>{for(let u=0;u<(t?13:7);u++){let d=u*qr/(t?13:7),p=Math.cos(d),x=Math.sin(d),m=1.209+.069*Math.cos(13*d);if(t&&x<-.86)continue;let g=t?.071:.046;f(p*r*m,x*a*m,.04,g*.49,g*(u%3===0?1.873:1.07),g*.617,u%3?c:e,d+.427,0,!0),u%3===0&&f(p*r*m,x*a*m,.04,g*1.141,g*.43,g*.427,c,d+.427,0,!0)}}),wo(n,e,t?2.03:1.077,t?.913:.466),i.push(f=>{let u=1+.01*Math.sin(2.256*f);o.scale.set(r*u,a*u,1),h.rotation.z=t?.105*Math.sin(f*.92):f*.36,h.position.y=.067*Math.cos(f*1.717),t||(s.position.y=1.126+.054*Math.sin(f*2.11),s.rotation.z=-.083*Math.sin(f*1.261))})}var Vp=new Map;function qw(n){if(Vp.has(n))return Vp.get(n);let e=new _t({uniforms:{t:Hp,tint:{value:new Ne(n)}},vertexShader:`varying vec3 n;varying vec3 p;
      void main(){p=position;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec3 n;varying vec3 p;uniform float t;uniform vec3 tint;
      void main(){
        vec3 v=normalize(n);
        float angle=dot(v,normalize(vec3(-.8,.7,1.)));
        float side=smoothstep(-.35,.82,angle);
        float ray=sin(13.*p.y+4.*p.x+v.x*6.+t*2.41);
        float shine=smoothstep(.76,.98,ray);
        vec3 shade=mix(vec3(.01,.015,.16),tint,side*.707+.15);
        shade+=vec3(.72,.86,1.)*(shine*.23+.49*smoothstep(.78,.972,angle));
        shade+=tint*pow(1.-abs(v.z),2.)*.82;
        gl_FragColor=vec4(shade,1.);
        #include <colorspace_fragment>
      }`});return Vp.set(n,e),e}function Xw(n,e,t){let i=e===6881178,s=new at;n.add(s);let r=ks("focus",()=>{let a=[],o=[];for(let c=0;c<8;c++){let h=c*qr/8;o.push([Math.sin(h)*.398,.148,Math.cos(h)*.398])}for(let c=0;c<8;c++){let h=o[c],f=o[(c+1)%8];a.push(...h,...f,0,.618,0,...f,...h,0,-.572,0)}let l=new Pt;return l.setAttribute("position",new $e(a,3)),l.computeVertexNormals(),l});s.add(new wt(r,qw(e))),ot(n,"reliquary-"+e,({shape:a,band:o,sweep:l,box:c})=>{o(ei,0,.103,0,.612,.085,.612,.02,0,0,0,8),o(di,0,.204,0,.577,.02,.577),a(5327220,0,0,0,[[.216,.554,.554],[.351,.444,.444],[.421,.509,.509]],10,.012),o(e,0,.436,0,.43,.031,.43),o(ei,0,.471,0,.363,.019,.363);for(let h=0;h<5;h++){let f=h*qr/5,u=Math.sin(f),d=Math.cos(f),p=i?.759:.563;l(di,[[u*.398,.215,d*.398,.083,.089],[u*.533,.442,d*.533,.109,.104],[u*p,.73,d*p,.019,.013]],[d,0,-u]),c(e,u*.568,.169,d*.568,.069,.073,.044,.005,.785,0,f)}}),pi(s,"jewel-"+e,({gem:a,box:o})=>{for(let l=0;l<4;l++){let c=l*qr/4;o(.383*Math.sin(c),.148,.383*Math.cos(c),.302,.026,.026,15859711,0,0,c,!0)}if(a(-.26,.308,.128,.037,.176,.035,16776938,0,0,!0),a(-.26,.308,.128,.13,.031,.028,16776938,0,0,!0),i)for(let l=0;l<3;l++){let c=l*qr/3;a(.597*Math.sin(c),0,.597*Math.cos(c),.084,.2,.081,10878944,0,0,!0)}}),i&&ot(n,"complete-crystal",({sweep:a})=>{a(ei,[[-.238,-.02,.477,.071,.047],[-.073,-.181,.477,.093,.047],[.24,.188,.477,.074,.047]],void 0,6,1),a(12517372,[[-.238,-.02,.518,.041,.032],[-.073,-.181,.518,.044,.032],[.24,.188,.518,.038,.032]],void 0,6,1)},0,1.299,.024),t.push(a=>{s.position.y=1.264+.078*Math.sin(a*2),s.rotation.y=a*(i?.95:.64)}),wo(n,e,1.062,.779)}function Yw(n,e,t){ot(n,"relicChest"+e,({band:s,box:r,sweep:a,ball:o})=>{for(let l of[-1,1]){a(di,[[.066*l,1.083,0,.057,.035],[.181*l,1.047,.134,.048,.041],[.313*l,.976,.287,.035,.027],[.406*l,.878,.396,.013,.012]],[0,1,0]);for(let c=0;c<6;c++){let h=c*.492;o(16764485,l*.509,.633+.453*Math.sin(h),.434*Math.cos(h),.043,.043,.041,0,0,0,0,6)}for(let c of[-1,1])r(8011573,.537*l,.129,.346*c,.116,.118,.117,.011);a(hr,[[.096*l,.655,.502,.043,.041],[.26*l,.68,.482,.038,.036],[.367*l,.744,.442,.041,.026],[.408*l,.837,.393,.007,.011]])}s(16764485,0,1.064,0,.147,.039,.147,.01),r(e,0,1.127,0,.09,.031,.09,0,0,0,.785)}),wo(n,16761162,1.243,.81),pi(n,"chestBase"+e,({box:s,cyl:r,gem:a})=>{s(0,.14,0,1.39,.17,.81,ei),s(0,.42,0,1.33,.5,.81,8209222),s(0,.51,.424,1.17,.24,.026,10707783);for(let o=0;o<2;o++)s(0,.32+o*.14,.444,1.27,.02,.02,9129542);for(let o of[-1,1])s(o*.31,.445,.47,.2,.03,.022,14726252,o*.46),s(o*.31,.475,.473,.16,.025,.022,14726252,-o*.46);for(let o of[-1,1]){s(o*.52,.4,0,.15,.51,.87,di),s(o*.62,.21,.41,.22,.14,.1,hr),s(o*.42,.43,.456,.045,.38,.022,3484219);for(let l of[-.34,.34])a(o*.54,.37,l,.041,.055,.05,16639120)}}),pi(n,"chestLid"+e,({put:s,box:r,gem:a})=>{s(Du(1,1,8),0,.63,0,.44,1.37,.42,9984324,0,0,Math.PI/2);for(let o of[-1,1])s(Du(1,1,8),o*.51,.64,0,.454,.157,.434,di,0,0,Math.PI/2),s(Du(1,1,8),o*.69,.63,0,.427,.037,.407,6373450,0,0,Math.PI/2),r(o*.51,.89,.291,.069,.19,.06,hr,0,-.39);r(0,.64,.437,1.38,.072,.047,ei),r(0,.626,.465,1.084,.018,.016,16767861,0,0,0,!0),r(0,1.054,.014,.78,.026,.041,14394471);for(let o of[-1,1])r(o*.2,1.057,.1,.29,.023,.035,14725482,0,0,o*.58),r(o*.198,1.057,-.1,.29,.023,.035,14725482,0,0,-o*.58);r(0,.63,.495,.34,.4,.084,ei,Math.PI/4),r(0,.63,.547,.263,.305,.06,hr,Math.PI/4),a(0,.64,.596,.095,.125,.033,e,0,0,!0)});let i=new at;n.add(i),pi(i,"chest-glint",({gem:s})=>{s(0,0,0,.052,.182,.035,16773028,0,0,!0),s(0,0,0,.11,.038,.026,16773028,0,0,!0)}),i.position.set(-.47,1.018,.174),t.push(s=>{i.scale.setScalar(Math.pow(Math.max(0,Math.sin(s*2.1+.5)),6))})}function jw(n,e){let t=new at;n.add(t),wo(n,16724844,.81,.611);let i=ks("heart",()=>{let s=new Za;return s.moveTo(0,-.41),s.bezierCurveTo(-.11,-.27,-.48,-.035,-.48,.19),s.bezierCurveTo(-.48,.46,-.17,.52,0,.29),s.bezierCurveTo(.17,.52,.48,.46,.48,.19),s.bezierCurveTo(.48,-.035,.11,-.27,0,-.41),new cl(s,{depth:.14,bevelEnabled:!0,bevelSize:.044,bevelThickness:.055,bevelSegments:2,curveSegments:7})});pi(t,"heart",({put:s,gem:r})=>{s(i,0,-.006,-.095,1.11,1.1,1,ei),s(i,0,0,.004,1,1,1,16724312),r(-.246,.278,.214,.064,.088,.029,16769723,-.67,0,!0),r(-.312,.112,.218,.024,.032,.023,16769723,-.67,0,!0),r(0,.051,.237,.188,.045,.039,16774877,0,0,!0),r(0,.051,.237,.049,.187,.039,16774877,0,0,!0),r(.443,.406,.153,.116,.031,.026,16772749,0,0,!0),r(.443,.406,.153,.026,.132,.036,16772749,0,0,!0)}),e.push(s=>{t.rotation.y=.23*Math.sin(s*1.57),t.rotation.x=-.23,t.position.y=.72+.08*Math.sin(s*2.6);let r=1+.034*Math.pow(Math.max(0,Math.sin(s*4)),4);t.scale.setScalar(r)})}function Zw(n,e,t){let i=new at;n.add(i);let s=new at;n.add(s),pi(s,"small-paw-flares",({gem:r})=>{for(let a of[-1,1])r(a*.457,.158,a*.176,.017,.103,.023,16772477,0,0,!0),r(a*.457,.158,a*.176,.078,.021,.024,16774856,0,0,!0)}),t.push(r=>{s.position.y=.112+.085*Math.sin(4*r),s.rotation.y=r*.34}),pi(i,"track"+e,({put:r})=>{let a=()=>ks("paw-pad",()=>new Ys(1,8,5));for(let[o,l,c,h,f]of[[-.105,.12,.145,.18,-.3],[.105,.12,.145,.18,.3],[0,.015,.17,.16,0],[-.27,-.082,.083,.123,-.7],[-.105,-.22,.083,.131,-.22],[.105,-.22,.083,.131,.22],[.27,-.082,.083,.123,.7]])r(a(),o,.037,l,c*1.15,.025,h*1.15,2828099,0,f),r(a(),o,.056,l,c,.026,h,e,0,f,0,!0)}),i.scale.setScalar(1.44),wo(n,e,.73,.66),t.push(r=>{let a=1.44+.035*Math.sin(r*2.3);i.scale.set(a,1.44,a)})}function $w(n,e,t){let i=new at;n.add(i),pi(i,"armor"+e,({put:s,box:r,cyl:a,gem:o})=>{let l=ks("cuirass",()=>{let c=new Za,h=[[-.51,.29],[-.29,.35],[-.17,.24],[.17,.24],[.29,.35],[.51,.29],[.43,.1],[.32,-.03],[.31,-.24],[0,-.43],[-.31,-.24],[-.32,-.03],[-.43,.1]];c.moveTo(...h[0]);for(let f of h.slice(1))c.lineTo(...f);return c.closePath(),new cl(c,{depth:.21,bevelEnabled:!0,bevelSize:.033,bevelThickness:.044,bevelSegments:1})});s(l,0,0,-.1,1.04,1.06,1.02,ei),s(l,0,0,-.055,1,1,1,11895880),s(l,0,-.005,.088,.78,.77,.62,14790237);for(let c of[-1,1])o(c*.33,.12,.22,.225,.22,.13,15975789,c*.29),o(c*.47,.27,0,.25,.155,.18,15251043,c*.29),r(c*.205,.12,.301,.31,.067,.049,hr,c*.42),r(c*.143,-.185,.167,.27,.056,.04,14988909,c*.4),r(c*.223,.299,0,.13,.11,.23,8478810,c*.49);o(0,.1,.31,.112,.156,.077,e,0,0,!0),a(0,.29,-.016,.173,.23,.063,6639978,8)}),ot(i,"ornate-vault"+e,({sweep:s,box:r,ball:a})=>{for(let o of[-1,1]){for(let l=0;l<3;l++){let c=.114*l;s(l%2?16764485:di,[[.216*o,.037+c,.149,.081,.076],[.458*o,.027+c,.223,.073,.061],[.576*o,.119+c,.114,.088,.049],[.793*o,.294+c,.012,.006,.005]]),s(l%2?11651050:16764485,[[.082*o,-.278+c,.227,.041,.039],[.228*o,-.204+c,.222,.077,.046],[.363*o,-.112+c,.129,.009,.014]])}a(11651050,.416*o,.216,.166,.043,.062,.046)}r(ei,0,.086,.299,.147,.147,.03,.006,.785),r(e,0,.096,.333,.103,.106,.026,0,.785),r(12517372,0,.107,.364,.049,.049,.008,0,.785)}),wo(n,16761694,1.131,.879),t.push(s=>{i.position.y=1.02+.1*Math.sin(s*1.8),i.rotation.y=.48*Math.sin(s*.9),i.rotation.x=-.43})}function Kw(n,e){pi(n,"dummy-foot",({cyl:i,box:s})=>{i(0,.07,0,.46,.54,.14,7296337,8),s(0,.2,0,.73,.13,.43,9727314,0,0,.44),i(0,.44,0,.112,.142,.73,9857611)});let t=new at;n.add(t),t.position.y=.33,ot(t,"dojo-ties",({sweep:i,band:s,ball:r})=>{i(16205347,[[.178,1.424,-.032,.038,.033],[.316,1.429,-.083,.061,.04],[.453,1.369,-.054,.039,.023],[.554,1.399,-.116,.003,.003]]);for(let a of[-1,1])s(16764016,0,.573+a*.136,0,.271,.011,.269),r(6235934,a*.096,1.333,.214,.033,.047,.017),r(14371378,a*.656,.83,.044,.158,.154,.124,.007)}),pi(t,"dummy",({cyl:i,box:s,gem:r})=>{i(0,.67,0,.255,.22,.96,12818024,10,.24);for(let a=0;a<9;a++){let o=a*qr/9;s(.234*Math.sin(o),.67,.234*Math.cos(o),.037,.84,.028,a%2?14792316:10648667,0,0,o)}for(let a of[.34,.46,.89,.99])i(0,a,0,.257,.255,.055,8544337,10,.24);for(let a of[-1,1])s(a*.368,.79,.012,.53,.142,.125,11501654,a*.19),r(a*.624,.835,.018,.18,.16,.13,12212299,-a*.27),s(a*.537,.82,.012,.07,.18,.145,15784360,a*.22);i(0,1.33,0,.212,.245,.39,12950381,9,.22),i(0,1.43,0,.233,.248,.083,11817287,9,.22),s(.229,1.38,-.038,.27,.074,.056,12804685,-.48);for(let a of[-1,1])s(a*.091,1.336,.212,.061,.041,.038,6573644,-a*.22);i(0,.69,.237,.153,.153,.043,8868426,12,0,Math.PI/2),i(0,.69,.271,.092,.092,.034,15847311,12,0,Math.PI/2),i(0,.69,.294,.037,.037,.028,10969680,10,0,Math.PI/2)}),e.push(i=>{t.rotation.z=.019*Math.sin(i*1.21)})}function Jw(n,e){let t=new at;n.add(t),pi(t,"tennis",({put:i})=>{i(Gw(),0,0,0,.215,.215,.215,13033287);for(let s of[-1,1]){let r=ks("tennis-seam"+s,()=>{let a=[];for(let o=0;o<=24;o++){let l=qr*o/24,c=s*(.36+.23*Math.cos(2*l)),h=Math.sqrt(1-c*c);a.push(new N(c,h*Math.cos(l),h*Math.sin(l)).multiplyScalar(.215))}return new zc(new ta(a),30,.012,4,!0)});i(r,0,0,0,1,1,1,16774088)}}),e.push(i=>{t.position.y=.61+.024*Math.sin(i*1.6),t.rotation.set(.4,.21+i*.22,-.4)})}function Qw(n,e,t){let s=e?16755769:6488027;pi(n,e?"padlock":"haven",({put:a,cyl:o,box:l,gem:c})=>{if(o(0,.1,0,1.09,1.23,.25,ei,12),o(0,.25,0,1.06,1.1,.13,s,12,0,0,!0),o(0,.37,0,.98,1.12,.19,4403825,12),o(0,.47,0,.91,.94,.04,e?11938406:1342345,12,0,0,!0),!e){for(let f=0;f<7;f++){let u=Math.PI*(f/6-.5),d=.99*Math.sin(u),p=-.87*Math.cos(u);o(d,1.34,p,.046,.06,1.76,7273436,5,0,0,!0),c(d,2.19,p,.13,.15,.13,hr)}return}for(let f of[-1,1]){o(.43*f,1.87,0,.135,.135,.79,di);for(let u=0;u<3;u++)c(.86*f,.74+u*.235,0,.22,.41,.31,u===1?di:4403825,-f*(.92-.26*u))}let h=ks("hoop",()=>new Ka(.43,.139,8,16,Math.PI));a(h,0,2.19,0,1,1,1,hr),l(0,1.31,.05,1.6,1.35,.83,ei,0,-.42),l(0,1.34,.12,1.51,1.26,.88,di,0,-.42),l(0,1.56,.58,1.27,1.05,.1,12985946,0,-.42),l(0,1.6,.63,.76,.76,.055,16767864,Math.PI/4,-.42,0,!0),o(0,1.77,.679,.175,.175,.13,ei,12,0,1.15),l(0,1.55,.78,.184,.35,.107,ei,0,-.42)}),wo(n,s,2.9,2.7);let r=new at;n.add(r),pi(r,e?"sparks":"wisp",({gem:a})=>{for(let o=0;o<7;o++){let l=qr*o/7;a(Math.sin(l)*1.18,1+o*.18,Math.cos(l)*1.18,.058,.116,.058,s,0,0,!0)}}),t.push(a=>{r.rotation.y=a*1.2,r.position.y=.23*Math.sin(a*3)})}function $x(n,e=4648447){let t=new at,i=[];switch(t.name=n,n){case"padlock":case"haven":Qw(t,n==="padlock",i);break;case"gate":case"link":Ww(t,e,n==="gate",i);break;case"crystal":Xw(t,e,i);break;case"chest":Yw(t,e,i);break;case"heart":jw(t,i);break;case"paw":Zw(t,e,i);break;case"gear":$w(t,e,i);break;case"dummy":Kw(t,i);break;case"ball":Jw(t,i);break}return t.tick=s=>{Hp.value=s;for(let r of i)r(s)},t.tick(0),t}var To=Math.PI*2,{cos:os,sin:Gi}=Math,Nu=class{constructor(){this.gl=new cu({canvas:document.querySelector("#scene"),antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.scene=new xc,this.cam=new Ja(-1,1,1,-1,.1,110);let e=new fl(16773081,2.64),t=new fl(10018815,.89);e.position.set(-6,10,4),t.position.set(0,4,-6),this.scene.add(new Vc(16775935,9074651,1.14),e,t),this.flat=this.cam,this.lens=new ni(22,1,.3,150),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Qa,this.sun=e,this.scene.add(e.target),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.5,far:84}),e.shadow.camera.updateProjectionMatrix(),e.shadow.mapSize.set(1536,1536),e.shadow.bias=-53e-5,e.shadow.normalBias=.025,e.shadow.radius=2.5,this.pool=new Map,this.current=new Map,this.ink=document.querySelector("#ink"),this.ctx=this.ink.getContext("2d"),this.cx=this.cz=0,this.fx=[],this.time=0,this.kick=0,this.red=0,this.width=26,this.shadowMat=new _t({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q;varying float k;
    void main(){q=position.xz;k=instanceMatrix[1].y;
     gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;varying float k;
    void main(){float r=dot(q,q);float falloff=pow(max(0.,1.-r),2.);
     gl_FragColor=vec4(.018,.009,.054,k*falloff);}`}),this.shadowGeo=new Ec(1,24),this.shadowGeo.rotateX(-Math.PI/2),this.shadows=new bn(this.shadowGeo,this.shadowMat,192),this.shadows.frustumCulled=!1,this.shadowTransform=new je,this.shadows.instanceMatrix.setUsage(Ji),this.scene.add(this.shadows),this.kinetics=K3(this.scene),this.velocity=$3(this.scene),this.resize()}paths(e){e.b&&this.sceneFor(e.b,0,e.seed,e.nav)}resize(){let e=this.w=innerWidth,t=this.h=innerHeight;this.ratio=Math.min(devicePixelRatio,1.5,1920/e),this.gl.setPixelRatio(this.ratio),this.gl.setSize(e,t,!1),this.ink.width=e*this.ratio,this.ink.height=t*this.ratio,this.ctx.setTransform(this.ratio,0,0,this.ratio,0,0)}sceneFor(e,t,i,s){this.voids&&(this.voids.visible=!1),this.level&&(this.scene.remove(this.level),this.level.free?this.level.free():this.level.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.map?.dispose(),r.material.dispose())})),this.level=s?kx(s):Yx(e,t,i),this.map=s,this.scene.add(this.level),this.scene.background=new Ne([3700868,2629715,534358,7542842,1510709,727588,592423][e]),this.kinetics.step(null),this.velocity.begin(!0),this.fx.length=0,this.red=this.kick=0,this.cx=this.cz=0,this.width=e?21.9:18}start(){this.shadows.count=0;for(let e of this.current.values())e.used=!1}draw(e,t,i,s,r,a={},o=1,l=0,c=0){let h=t+c,f=this.current.get(e);if(f&&f.k!==h&&(this.recycle(e,f),f=null),!f){let x=this.pool.get(h);if(x||this.pool.set(h,x=[]),f=x.pop(),!f){let m=t==="gaoler"||t==="admiral"?Y3(t):t==="jet"||t==="trap"?j3(t==="jet"):t==="preston"?lp(0):t==="yuki"?lp(1):t==="shuki"?op(0):t==="taco"?op(1):["wall","tank","crate"].includes(t)?tx(t):["padlock","haven","gate","link","chest","paw","dummy","crystal","gear","heart","ball"].includes(t)?$x(t,c||3272447):Lo(t)?V3(t):Vx(t),g=!["gate","link","paw","jet","trap"].includes(t);m.traverse(y=>{y.isMesh&&!y.material.transparent&&(y.castShadow=!0)}),f={k:h,model:m,shadow:g}}this.current.set(e,f),this.scene.add(f.model)}let{model:u,shadow:d}=f;f.used=!0,u.position.set(i,l,s),u.rotation.y=r,u.scale.setScalar(o);let p=o*(a.boss?1.29:a.mech?1.03:t==="ball"?.16:.59);if(d&&this.shadows.count<190){let x=Math.max(e.y||0,l),m=p*(1.59+x*.19);this.shadowTransform.makeScale(m,.78/(1+x),m*.83),this.shadowTransform.setPosition(i,.042,s),this.shadows.setMatrixAt(this.shadows.count++,this.shadowTransform);let g=.045,y=0,_=0;for(let b of this.level.lighting?.sparks.value||[]){if(!b.w)continue;let w=i-b.x,M=s-b.y,v=w*w+M*M,S=b.w*(1-v*b.z);S>g&&v>.19&&(g=S,y=w/Math.sqrt(v),_=M/Math.sqrt(v))}if(g>.045){let b=m*(1.24+g);this.shadowTransform.set(_*m*.73,0,y*b,i+y*b*.66,0,Math.min(.57,g),0,.048,-y*m*.73,0,_*b,s+_*b*.66,0,0,0,1),this.shadows.setMatrixAt(this.shadows.count++,this.shadowTransform)}}return e.hero!=null&&(u.position.y+=e.y||0),u.pose?.(a),u.tick?.(a.t||0),u}recycle(e,t){this.scene.remove(t.model),this.pool.get(t.k).push(t),this.current.delete(e)}camera(e,t,i,s=.646,r=0){let a=this.w,o=this.h,l=this.s=a/i,c=this.cam=this.map?this.lens:this.flat;if(this.sin=Gi(s),this.cos=os(s),this.ox=a*.5-e*l,this.oy=o*.5+(r*this.cos-t*this.sin)*l,this.tx=e,this.tz=t,this.cy=r,this.sun.position.set(e-13,21,t+8),this.sun.target.position.set(e,0,t),this.map){this.depth=i*1.86,c.fov=Math.atan(o/(2*l*this.depth))*360/Math.PI,c.aspect=a/o,c.position.set(e,r+this.sin*this.depth,t+this.cos*this.depth),c.lookAt(e,r,t),c.updateProjectionMatrix();return}Object.assign(c,{left:-i/2,right:i/2,top:o*.5/l,bottom:-o*.5/l}),c.position.set(e,r+this.sin*40,t+this.cos*40),c.lookAt(e,r,t),c.updateProjectionMatrix()}end(e){this.shadows.instanceMatrix.needsUpdate=!0;for(let[t,i]of this.current)i.used||this.recycle(t,i);this.voids&&this.voids.tick(e),this.level.tick(e),R3(this.level.lighting),this.level.reflect?.(this,e),this.gl.render(this.scene,this.cam),this.ctx.clearRect(0,0,this.w,this.h)}step(e,t){this.start();let i=e.t,s=e.players,r=s[0],a=s[1]||r,o=Math.max(Math.abs(r.x-a.x)+7,(Math.abs(r.z-a.z)*.75+6.4)*this.w/this.h),l=e.b?Math.max(e.boss&&e.prisons?25.3:e.boss?23.8:e.duo?21.9:19.7,(e.duo?12.25:11.2)*this.w/this.h,o):Math.max(17,10*this.w/this.h,o),c=this.reduce?1:1-Math.exp(-t*7.2);this.width+=(l-this.width)*c;let h=(r.x+a.x)/2,f=(r.z+a.z)/2,u=h*(e.b?1:.7),d=f*(e.b?1:.7)-(e.b?1.02:.65);(Math.hypot(this.cx-u,this.cz-d)>9||!t)&&(c=1),this.cx+=(u-this.cx)*c,this.cz+=(d-this.cz)*c,this.kick=Math.max(0,this.kick-t*1.65),this.red=Math.max(0,this.red-t*2.5);let p=this.reduce?0:this.kick;this.camera(this.cx+p*Gi(i*170),this.cz+p*os(i*209),this.width,e.b?.66:.61),this.level.focus?.(this,e,this.cx,this.cz),e.b&&this.kinetics.step(e,t,this.cx,this.cz,this.reduce);for(let x of e.plates)Math.abs(x.x-h)<14&&Math.abs(x.z-f)<12&&this.draw(x,e.b===6?"jet":"trap",x.x,x.z,0,{t:this.reduce?0:i,cool:x.cool,pulse:x.pulse});if(!e.b){for(let x=0;x<2;x++)this.draw("dog"+x,x?"taco":"shuki",x?3.4:-3.4,2+Gi(i*3+x)*.3,x?-.85:.85,{t:i,run:i*10,move:.32});e.duo||this.draw("bench",r.hero?"preston":"yuki",3.2,-2.4,-.55,{t:i,kind:"kick",attack:i*.65%1}),this.draw("ball","ball",-2.68,2.45,0,{t:i},1,Math.abs(Gi(i*3))*.5)}this.velocity.begin(this.reduce||t===0);for(let x of s){let m=this.draw(x,x.hero?"yuki":"preston",x.x,x.z,x.a,{t:i,move:x.move,run:x.run,attack:x.atk?1-x.atk/x.length:0,kind:x.kind,dodge:x.dodging/.19,hit:x.hit/.26,cast:x.cast/.36,power:e.power,armor:e.armor,mech:x.mech>0,down:x.hp<=0});this.reduce||this.velocity.sample(m,x,i)}for(let x of e.enemies)this.draw(x,x.lock?"padlock":x.kind,x.x,x.z,x.lock?0:x.a,{t:i,boss:x.boss,hit:x.hit/.16,move:x.move,run:x.run,phase:x.phase,wind:x.wind?1-x.wind/x.duration:0,attack:x.atk?1-x.atk/.32:0},x.spawn?Math.min(1,(.57-x.spawn)*4):1,x.y||0);for(let x of e.blocks)x.hp>0&&Math.abs(x.x-h)<21&&Math.abs(x.z-f)<22&&this.draw(x,x.kind,x.x,x.z,x.horiz?Math.PI/2:0,{t:i},1);for(let x of e.things)!x.gone&&Math.abs(x.x-h)<20&&Math.abs(x.z-f)<20&&this.draw(x,x.kind==="cache"?"chest":x.kind,x.x,x.z,0,{t:i},1,0,x.kind==="gate"?x.secret||x.trail?16764737:x.route||e.r===2?16533723:2353919:x.lit?6881178:x.kind==="paw"?16768337:6286063);if(e.prisons&&e.boss)for(let x=0;x<2;x++){let m=e.prisons[x],g=m.x+(x?-1.55:1.55),y=m.z-4.25,_=m.hp>0;_&&this.draw("haven"+x,"haven",g,y,0,{t:i},1.17),this.draw("hostage"+x,x?"taco":"shuki",g,y,x?-.33:.29,{t:i,run:i*7,move:_?.22:.45},1.15,_?.57:.08+.32*Math.abs(Gi(5*i+x)))}e.link&&this.draw("link","link",e.link.x,e.link.z,0,{t:i},1,0,14175487),this.end(i),this.overlay(e,t)}factor(e,t=0){return this.map?this.depth/(this.depth-this.cos*(e-this.tz)-this.sin*(t-this.cy)):1}X(e,t=this.tz,i=0){return this.w*.5+(e-this.tx)*this.s*this.factor(t,i)}Y(e,t=0){return this.h*.5+((e-this.tz)*this.sin-(t-this.cy)*this.cos)*this.s*this.factor(e,t)}ellipse(e,t,i,s=2,r="",a=1){let o=this.ctx;t*=this.factor(e.z),o.beginPath(),o.ellipse(this.X(e.x,e.z),this.Y(e.z),t*this.s,t*this.s*this.sin,0,-Math.PI/2,-Math.PI/2+a*To),r&&(o.fillStyle=r,o.fill()),o.strokeStyle=i,o.lineWidth=s,o.stroke()}line(e,t,i,s,r,a){let o=this.ctx;o.beginPath(),o.moveTo(e,t),o.lineTo(i,s),o.lineWidth=a,o.strokeStyle=r,o.stroke()}text(e,t,i,s,r="#fff",a="Title",o=4){let l=this.ctx;l.font=s+"px "+a,l.textAlign="center",l.textBaseline="middle",l.strokeStyle="#100d24",l.lineJoin="round",l.lineWidth=o,l.strokeText(e,t,i),l.fillStyle=r,l.fillText(e,t,i)}signal(e,t){this.map&&this.kinetics.signal(e,t,this.reduce),e==="hurt"&&(this.red=.59),["hit","link","kill","hurt","mech","nova","slam","super","drop","break","ricochet"].includes(e)&&(this.kick=Math.max(this.kick,e==="hit"?.052:e==="kill"?.095:.16));let i={wild:.28,disc:.27,hit:.56,hurt:.72,kill:.48,heal:.8,lift:.34,drop:.39,super:.72,ricochet:.25,break:.38,swing:t.m?.27:.21,ring:.33,beam:t.ultimate?.52:.33,dodge:.26,portal:.4,swap:.36,mech:.45,nova:.5,link:.55}[e];i&&(this.fx.length>110&&this.fx.shift(),this.fx.push({...t,type:e,life:i,left:i}))}overlay(e,t){let i=this.ctx,s=this.s,r=(o,l,c)=>{i.fillStyle=c,i.beginPath();for(let h=0;h<12;h++){let f=h*To/12;for(let u=-1;u<=1;u++){let d=u?l:l-Math.min(.56,.19*l),p=o.z+os(f+u*.14)*d,x=o.x+Gi(f+u*.14)*d;i[u===-1?"moveTo":"lineTo"](this.X(x,p),this.Y(p))}}i.fill()};X3(this,e);for(let o of e.enemies){if((o.resist>0||o.sealed)&&this.ellipse(o,1.68,"#c7efff",3,"#d797ff11",o.sealed?1:o.resist/2.55),o.spawn&&(r(o,o.rad+o.spawn,"#ff4167"),this.ellipse(o,o.rad+o.spawn,"#ff606e",2,"#e0244033")),o.wind&&!o.gold){let l=1-o.wind/o.duration;if(o.attack==="smash"){let c=o.radius||2;r(o,c,"#ff495a"),this.ellipse(o,c,"#ff4657",3,"#ff2c4029"),this.ellipse(o,c*l,"#ffecb6",1.5,"#ff294029")}else if(o.attack==="rush"||o.attack==="bolt"){let c=o.a,h=o.attack==="rush"?o.distance:11,f=this.X(o.x,o.z),u=this.Y(o.z),d=this.X(o.x+Gi(c)*h,o.z+os(c)*h),p=this.Y(o.z+os(c)*h);this.line(f,u,d,p,"#ff2d4855",s*(o.attack==="rush"?o.rad*1.67:.28)),this.line(f,u,f+(d-f)*l,u+(p-u)*l,"#ffeb99",2)}o.wind<.32&&this.text("!",this.X(o.x,o.z)+s*.35,this.Y(o.z,o.boss?4.2:2),25,"#ffde34")}if(!o.lock&&(o.hp<o.max&&!o.boss&&o.kind!=="dummy"||o.nest)){let l=this.X(o.x,o.z),c=this.Y(o.z,(o.y||0)+(o.nest?2.9:o.kind==="brute"||o.elite?2.5:1.9)),h=o.nest?64:34;i.fillStyle="#140c25",i.fillRect(l-h/2-2,c-2,h+4,7),i.fillStyle=o.nest?"#ff8dea":"#ff5170",i.fillRect(l-h/2,c,h*o.hp/o.max,3)}}if(e.prisons&&e.boss){for(let[o,l]of e.prisons.entries())if(l.hp>0){this.ellipse(l,1.41,"#ffce49",3,"#ffc01a11");let c=this.X(l.x,l.z),h=this.Y(l.z),f=Math.min(this.h*.88,h+s*1.04),u=Nn(s*1.8,52,98);if(h>this.h*.905)continue;i.fillStyle="#140c25",i.fillRect(c-u/2-2,f-2,u+4,9),i.fillStyle="#ffbf43",i.fillRect(c-u/2,f,u*l.hp/l.max,5),this.text("LOCK "+(o+1),c,f+18,Nn(s*.42,14,22),"#ffdd5c")}}for(let o of e.players)this.ellipse(o,o.mech?1:.67,"#12082488",2.8),this.ellipse(o,o.mech?1:.67,n0[o.hero]+"c9",1.65,"",o.hp?1-o.dash/.73:o.revive/1.4),o.hp<=0&&this.text("RESCUE",this.X(o.x,o.z),this.Y(o.z,1.65),18,"#ffe94b");for(let o of e.things)if(!o.gone&&Math.abs(o.x-this.cx)<15&&Math.abs(o.z-this.cz)<14&&(o.label||["gear","chest","crystal","cache"].includes(o.kind))){o.fill>0&&this.ellipse(o,1.42,"#ffee9c",5,"",Math.min(1,o.fill/.42));let l=o.label||(o.kind==="crystal"?o.lit?"Charged":e.link?.anchor===o?"Fire laser":"Portal here":o.kind==="gear"?"Armor":"Open"),c=this.Y(o.z,o.label?3.9:2.5);e.players.some(h=>Math.abs(h.x-o.x)<1.65&&Math.abs(this.Y(h.z,1.25)-c)<s*1.1)&&(c=this.Y(o.z)+s*.56),this.text(l,this.X(o.x,o.z),c,Math.round(Nn(s*.47,14,24)),o.lit?"#99ffaf":"#fff1ab")}for(let o of e.shots){let l=this.X(o.x,o.z),c=this.Y(o.z,.78),h=this.reduce?.38:Math.min(1.24,.112*o.speed),f=o.z-os(o.a)*h,u=this.X(o.x-Gi(o.a)*h,f,.78),d=this.Y(f,.78);if(!this.reduce){let p=i.createLinearGradient(l,c,u,d);p.addColorStop(0,"#ff805ccc"),p.addColorStop(1,"#ff316200"),this.line(l,c,u,d,p,s*.25)}this.line(l,c,u,d,"#ff4666",4),i.fillStyle="#fff7af",i.strokeStyle="#ff1653",i.lineWidth=4,i.beginPath(),i.arc(l,c,s*.154,0,To),i.fill(),i.stroke()}if(i.save(),e.boss&&e.prisons)for(let[o,l]of e.prisons.entries()){let c=l.x+(o?-1.55:1.55),h=l.z-4.25;for(let[f,u,d]of[[c,h,1.16],[l.x,l.z,l.hp>0?1.06:0]])d&&(i.beginPath(),i.rect(0,0,this.w,this.h),i.moveTo(this.X(f,u,1.27)+s*d,this.Y(u,1.27)),i.ellipse(this.X(f,u,1.27),this.Y(u,1.27),s*d,s*d*1.13,0,0,To),i.clip("evenodd"))}for(let o of e.zones)if(!o.friendly)if(o.shape){let l=o.shape==="v",c=l?o.r:11,h=l?7:o.r;i.beginPath();for(let[f,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.lineTo(this.X(o.x+c*f,o.z+h*u),this.Y(o.z+h*u));i.closePath(),i.fillStyle="#ff244450",i.fill(),i.strokeStyle=o.delay<.28?"#ffdf66":"#ff416a",i.lineWidth=3,i.stroke()}else r(o,o.r,"#ff4056"),this.ellipse(o,o.r,"#ff374e",3,"#ff425438"),this.ellipse(o,o.r*(1-o.delay/o.max),"#ffe597",2);i.restore();for(let o of e.things)o.track&&Math.abs(o.z-this.cz)<15&&Math.abs(o.x-this.cx)<15&&(this.ellipse(o,1.95,"#ffdc3b",2,"#e999311a"),this.ellipse(o,1.95,"white",5,"",Math.min(1,o.charge/1.35)));for(let o of this.fx)if(o.type==="disc"){let l=1-o.left/o.life,c=this.X(o.x+(o.end.x-o.x)*l),h=this.Y(o.z+(o.end.z-o.z)*l,1+Gi(l*Math.PI));i.beginPath(),i.ellipse(c,h,s*.39,s*.22,-.34,0,To),i.strokeStyle="#ff8722",i.lineWidth=7,i.stroke(),i.lineWidth=3,i.strokeStyle="#fff695",i.stroke()}if(this.red&&!this.reduce){let o=i.createRadialGradient(this.w/2,this.h/2,this.h*.32,this.w/2,this.h/2,this.w*.56);o.addColorStop(0,"#ff124000"),o.addColorStop(1,"#ff184c"),i.globalAlpha=this.red,i.fillStyle=o,i.fillRect(0,0,this.w,this.h),i.globalAlpha=1}zx(this,t);let a=(o,l,c,h,f)=>{i.save(),i.translate(o,l),i.rotate(Math.PI/4),i.strokeStyle="#24102b",i.lineWidth=5,i.strokeRect(-c,-c,2*c,2*c),i.strokeStyle=h,i.lineWidth=2.8,i.strokeRect(-c,-c,2*c,2*c),f&&(i.fillStyle=h,i.fillRect(-c*.68,-c*.68,c*1.36,c*1.36)),i.restore()};if(e.polar){let o=e.polar;this.ellipse(o,1.02,"#7dfaff",2,"",o.left/5),this.line(this.X(o.x-.42,o.z),this.Y(o.z),this.X(o.x+.42,o.z),this.Y(o.z),"#afffff",3)}for(let o of e.plates)o.pulse&&(r(o,1.95,"#ff5252"),this.ellipse(o,1.95,"#ff4444",3,"#ff230d55"),this.ellipse(o,1.95*(1-o.pulse/(o.delay||.87)),"#fff3bd",2.5));for(let o of e.enemies)if(o.wind){if(o.gold){let l=o.wind<=.265,c=l?"#fff6a3":"#ffbf30";this.ellipse(o,o.radius,c,l?3:1.7,"#ffac1615"),this.ellipse(o,o.radius*(1-o.wind/o.duration),c,1.6),a(this.X(o.x,o.z),this.Y(o.z,o.kind==="brute"?2.82:2.06),l?11:8,c,l)}else if(o.attack==="field")W3(this,o,r,e.players);else if(o.attack==="wheel"||o.attack==="bolt"&&o.fan){let l=o.attack==="wheel",c=l?o.spokes:o.fan*2+1;for(let h=0;h<c;h++){let f=o.a+(l?To*h/c:(h-o.fan)*.23),u=l?6.9:10.2,d=o.x+Gi(f)*u,p=o.z+os(f)*u,x=this.X(d,p),m=this.Y(p),g=this.X(o.x+Gi(f)*.92,o.z+os(f)*.92),y=this.Y(o.z+os(f)*.92);this.line(g,y,x,m,"#ff174761",l?5:8);let _=1-o.wind/o.duration;this.line(g,y,g+(x-g)*_,y+(m-y)*_,o.wind<.28?"#ffefd4":"#ff7278",l?1.7:2.6)}}else if(o.attack==="rush"||o.attack==="bolt"){let l=o.attack==="rush"?o.distance:11;for(let c of[-1,1]){let h=c*(o.attack==="rush"?o.rad*.84:.15),f=o.x+os(o.a)*h,u=o.z-Gi(o.a)*h;this.line(this.X(f,u),this.Y(u),this.X(f+Gi(o.a)*l,u+os(o.a)*l),this.Y(u+os(o.a)*l),"#ff5475",2.4)}}}for(let o of e.players){if(o.hp<=0)continue;let l=o.counter>0?"STRIKE!":o.feedback>0?o.result:o.air?"SLAM / FLURRY":null;l&&this.text(l,this.X(o.x,o.z),Math.min(this.h*.89,this.Y(o.z)+s*.81),Nn(s*.44,15,24),o.result==="WINDOW CLOSED"&&!o.counter&&!o.air?"#ffbeaf":"#ffe471")}if(e.gate&&!this.reduce){let o=e.things.find(l=>l.kind==="gate")?.fill||0;o>0&&this.tunnel(o/.55)}}tunnel(e){let t=this.ctx,i=this.w,s=this.h;t.save(),t.translate(i*.5,s*.5);for(let r=0;r<6;r++){let a=i*(.025+.8*((e+r/6)%1)**2);t.lineWidth=1+a*.115,t.strokeStyle=r%2?"#4ae9ff":"#a977ff",t.globalAlpha=.48*e,t.beginPath(),t.ellipse(0,0,a,a*.78,r*.32+e,0,To),t.stroke()}t.globalAlpha=Math.max(0,(e-.52)*2),t.fillStyle="#c1faff",t.fillRect(-i/2,-s/2,i,s),t.restore()}};var $p={home:{file:"home.mp3",loudness:-27.64},chase:{file:"chase.mp3",loudness:-17.87},rift:{file:"rift.mp3",loudness:-15.14},wilds:{file:"wilds.mp3",loudness:-24.2,fallback:"home"},storm:{file:"storm.mp3",loudness:-13,fallback:"rift"},crypt:{file:"crypt.mp3",loudness:-19.3,fallback:"wilds"},orbit:{file:"orbit.mp3",loudness:-15.5,fallback:"chase"}},Kx={home:{gain:.85,cutoff:11200},explore:{gain:.79,cutoff:7800},combat:{gain:.94,cutoff:13800},boss:{gain:1,cutoff:17100},win:{gain:.91,cutoff:12300}},tv=new Map,nv=new Set,Yp=n=>Number.isFinite(n)?Math.min(1,Math.max(0,n)):0,Wp=(n,e,t)=>n<e?Math.min(e,n+t):Math.max(e,n-t),Hi,Ls,Ln,iv=!1,Jx=!1,Vi="home",Qx="home",qp=0,Fl=0,zl=.7,bh=0,Uu=0,jp=!1,Xp=0;function e8(n,e,t){let i=e.createMediaElementSource(n),s=e.createBiquadFilter(),r=e.createBiquadFilter(),a=e.createGain();return s.type="lowpass",s.frequency.value=2100,s.Q.value=.3,r.type="highpass",r.frequency.value=38,r.Q.value=.35,a.gain.value=0,i.connect(r),r.connect(s),s.connect(a),a.connect(t),{low:s,gain:a}}function t8(){if(!/^https?:$/.test(location.protocol))return;let n=globalThis.AudioContext??globalThis.webkitAudioContext;if(n)try{let e=new n({latencyHint:"playback"}),t=e.createDynamicsCompressor();return t.threshold.value=-9,t.knee.value=12,t.ratio.value=3.2,t.attack.value=.012,t.release.value=.23,t.connect(e.destination),{audioContext:e,compressor:t}}catch{return}}function ev(){let n=new Audio;n.loop=!0,n.preload="auto",n.volume=Ls?1:0;let e=Ls?e8(n,Ls.audioContext,Ls.compressor):void 0,t={media:n,processing:e,track:"",mass:0,ready:!1,generation:0,attempt:!1,failed:!1,mixedGain:0,cutoff:2100};return n.addEventListener("playing",()=>{t.ready=!0}),n.addEventListener("waiting",()=>{t.ready=!1}),n.addEventListener("ended",()=>{t.ready=!1}),n.addEventListener("error",()=>{!t.track||!n.error||(t.ready=!1,t.attempt=!1,t.failed=!0,(n.error.code===2||n.error.code===3||n.error.code===4)&&nv.add(t.track))}),n.addEventListener("loadedmetadata",()=>{let i=tv.get(t.track);i&&Number.isFinite(n.duration)&&n.duration>i+.28&&(n.currentTime=i)}),t}function sv(){let n="home",e=Vi==="explore"||Vi==="combat"||Vi==="boss";for(e&&Fl===5?n="crypt":e&&Fl===6?n="orbit":Vi==="boss"?n=Fl===4?"storm":"rift":Vi==="combat"&&Fl>0?n="chase":Vi==="explore"&&Fl>0&&(n="wilds");n&&nv.has(n);)n=$p[n].fallback??(n==="home"?"":"home");return n}function rv(n,e){if(n.track&&Number.isFinite(n.media.currentTime)&&n.media.currentTime>.1&&tv.set(n.track,n.media.currentTime),n.media.pause(),n.track=e,n.generation++,n.ready=!1,n.attempt=!1,n.failed=!1,n.mass=0,n.mixedGain=0,n.processing){let t=Ls.audioContext.currentTime;n.processing.gain.gain.cancelScheduledValues(t),n.processing.gain.gain.setValueAtTime(0,t)}else n.media.volume=0;n.media.src="assets/"+$p[e].file}function Zp(n,e=!1){if(!n.track||n.failed||!n.media.paused||n.attempt&&!e)return;n.attempt=!0;let t=n.generation;n.media.play()?.then(()=>{t===n.generation&&(n.ready=!n.media.paused&&n.media.readyState>=2,n!==Ln&&!n.mass&&av(n))}).catch(s=>{t===n.generation&&(n.ready=!1,s.name==="AbortError"&&(n.attempt=!1))})}function av(n){n.media.paused||n.media.pause(),n.ready=!1,n.attempt=!1}function ov(n){if(!n){Ln=void 0;return}if(Ln?.track===n&&!Ln.failed)return;let e=Hi.find(i=>i.track===n&&!i.failed);if(e){Ln=e;return}let t=Hi[0].mass<=Hi[1].mass?Hi[0]:Hi[1];t.mass>.016&&!t.failed||(rv(t,n),Ln=t)}function lv(){if(!(typeof Audio!="function"||(!Hi&&(Ls=t8(),Hi=[ev(),ev()]),iv=!0,Ls&&Ls.audioContext.state!=="running"&&Ls.audioContext.resume().catch(()=>{}),!zl))&&(ov(sv()),Ln&&Zp(Ln,!0),!Jx)){let e=Hi.find(t=>t!==Ln&&!t.track);e&&(rv(e,"home"),Zp(e,!0)),Jx=!!Ln}}function n8(n,e){if(Qx!==n&&(Qx=n,qp=0),qp+=e,Vi===n)return;qp>=(n==="explore"&&Vi==="combat"?.22:n==="combat"&&Vi==="explore"?.23:0)&&(Vi=n)}function i8(n){let e=Ls?.audioContext.currentTime,t=jp?1880:n.cutoff+2900*Uu;for(let i of Hi){if(!i.track)continue;let s=$p[i.track].loudness,r=10**(((Ls?-21.5:-26.7)-s)/20),a=Math.sin(i.mass*Math.PI/2),o=a*bh*r;(Math.abs(i.mixedGain-o)>.001||o===0&&i.mixedGain!==0)&&(i.mixedGain=o,i.processing?(i.processing.gain.gain.cancelScheduledValues(e),i.processing.gain.gain.setTargetAtTime(o,e,.043)):i.media.volume=Yp(o));let l=t*(.47+.53*a);i.processing&&Math.abs(i.cutoff-l)>35&&(i.cutoff=l,i.processing.low.frequency.cancelScheduledValues(e),i.processing.low.frequency.setTargetAtTime(l,e,.1))}}function cv({dt:n=0,mode:e="home",biome:t=0,volume:i=.7,paused:s=!1,threat:r=0}={}){let a=Number.isFinite(n)?Math.max(0,Math.min(.25,n)):0;if(Fl=t,zl=Yp(i),jp=!!s,n8(Object.hasOwn(Kx,e)?e:"home",a),Uu=Wp(Uu,Yp(r),a*1.2),!iv||!Hi)return;zl&&(ov(sv()),Ln&&Zp(Ln));let o=Ln?.ready&&!Ln.failed?Ln:void 0,l=Vi==="explore"?1.67:Vi==="boss"?1.55:1.05;for(let f of Hi){let u=o?+(o===f):+(!!Ln&&f!==Ln&&f.mass>0&&!f.failed);f.mass=Wp(f.mass,u,a*l)}let c=Kx[Vi],h=.87+.13*Uu;bh=Wp(bh,zl*c.gain*h*(jp?.46:1),a*(zl?1.7:5.5)),Xp+=a,(Xp>=.025||!a)&&(i8(c),Xp=0);for(let f of Hi)(!zl&&!bh||f!==Ln&&!f.mass&&f.ready)&&av(f)}function hv(){return!!(bh>.008&&Hi?.some(n=>n.mass>.02&&!n.media.paused&&!n.failed))}var ye=(n,e,t,i,s,r={})=>({wave:n,from:e,to:t,duration:i,gain:s,...r}),fe=(n,e,t,i,s,r={})=>({filter:n,from:e,to:t,duration:i,gain:s,...r}),Dn=(...n)=>({gap:.17,rank:1,layers:n}),Zt=(n,e,t=.14,i=.17,s=0)=>fe("bandpass",n,e,t,i,{delay:s,q:1.34}),Ft=(n,e,t=.14,i=.085,s=0)=>ye("triangle",n,e,t,i,{delay:s}),fv={thorn:Dn(Zt(4300,620),Ft(181,76,.079,.125),Zt(2290,830,.08,.091,.046)),kitsune:Dn(Ft(460,920,.16),Ft(710,279,.22,.075,.1),Zt(1257,417,.26)),sprite:Dn(Ft(1560,1330,.18,.063),Ft(2040,1790,.22,.042,.053),Zt(6100,2600,.24,.11)),yeti:Dn(Zt(1440,271,.29,.23),Ft(166,48,.33,.134),Zt(4800,2670,.12,.12,.14)),drone:Dn(Ft(870,154,.123),Ft(1070,349,.106,.06,.055),Zt(4312,1588,.095)),tram:Dn(Zt(274,1090,.27,.22),ye("sawtooth",183,47,.32,.052),Ft(485,233,.17,.055,.097)),cinder:Dn(Zt(3860,690,.1),Zt(1920,470,.23,.155,.064),Ft(304,84,.116,.105)),smelter:Dn(Zt(880,220,.36,.27),Zt(2744,770,.17,.21,.041),Ft(109,42,.28,.123)),skull:Dn(Zt(1780,531,.13),Ft(936,815,.094,.04,.034),Ft(1248,1030,.133,.048,.106)),jailer:Dn(Ft(540,257,.169),Ft(491,184,.182,.062,.057),Zt(840,211,.28,.22)),comet:Dn(ye("sine",260,1280,.125,.09),Zt(1342,3707,.134,.183),Ft(601,184,.09,.06,.094)),magnet:Dn(Ft(406,52,.339,.12),Ft(414,44,.317,.082),Zt(2107,365,.28)),page:Dn(Zt(3200,6100,.072,.138),Zt(4610,1170,.106,.194,.06)),wraith:Dn(Zt(317,2297,.18,.171),Ft(689,181,.23,.072),Ft(340,57,.227,.115,.053)),tide:Dn(Zt(2260,320,.244,.32),Ft(243,53,.26,.173),Ft(585,880,.156,.056,.069)),gale:Dn(Zt(680,4780,.151,.205),Ft(193,580,.099,.077),Zt(3160,490,.18,.185,.1)),icebreak:Dn(Zt(5830,837,.178,.22),Ft(1380,1440,.18,.049),Ft(2230,1880,.219,.039,.033)),railOn:Dn(Ft(184,622,.172,.122),Ft(886,887,.193,.085,.12)),rail:{gap:.2,rank:3,layers:[Zt(4114,240,.265,.308),Ft(226,38,.33,.217),ye("sawtooth",1210,81,.18,.078),Zt(910,194,.29,.26,.117)]},select:{gap:.06,rank:2,layers:[ye("triangle",525,286,.064,.075),fe("bandpass",2050,830,.045,.055)]},accept:{gap:.1,rank:2,layers:[ye("triangle",276,645,.155,.082,{attack:.02}),fe("bandpass",650,2160,.185,.135,{attack:.028,q:.85})]},punch:{gap:.044,rank:1,layers:[ye("triangle",157,48,.096,.196,{delay:.009}),fe("bandpass",2740,1360,.039,.129,{attack:.009,q:.62,pan:-.24}),fe("bandpass",1530,431,.083,.31,{delay:.009,q:.82}),fe("highpass",4680,2660,.032,.086,{delay:.012,pan:.29})]},kick:{gap:.067,rank:1,layers:[fe("bandpass",1820,422,.135,.24,{attack:.027,q:.6,pan:-.45}),ye("triangle",124,34,.172,.231,{delay:.036}),fe("bandpass",2340,560,.083,.263,{delay:.039,pan:.24}),fe("lowpass",1630,385,.12,.132,{delay:.055,attack:.018})]},spin:{gap:.12,rank:2,layers:[fe("bandpass",340,3030,.23,.26,{attack:.07,q:.8,pan:-.64}),fe("bandpass",1950,264,.27,.257,{delay:.095,attack:.046,pan:.64}),ye("triangle",173,40,.184,.184,{delay:.137}),fe("highpass",2630,3500,.135,.1,{delay:.19,attack:.014,pan:-.27})]},hit:{gap:.055,rank:0,layers:[ye("triangle",173,51,.078,.113),fe("bandpass",3220,734,.059,.245,{q:.63})]},hurt:{gap:.12,rank:2,layers:[ye("sawtooth",192,61,.19,.081,{toneFilter:520}),fe("bandpass",530,175,.22,.235,{q:.72}),fe("highpass",2640,1780,.08,.095)]},crit:{gap:.12,rank:2,layers:[ye("triangle",1390,848,.22,.057,{pan:.13}),ye("sine",795,523,.24,.073),fe("bandpass",3740,1230,.117,.24,{q:1.2,pan:-.46}),ye("triangle",143,41,.152,.195),fe("highpass",5680,2910,.116,.098,{delay:.039,attack:.013,pan:.42})]},kill:{gap:.105,rank:1,layers:[fe("bandpass",1930,206,.255,.23,{q:.56}),fe("highpass",2100,4020,.17,.081,{delay:.035,attack:.043}),ye("sine",89,32,.21,.113)]},dodge:{gap:.11,rank:1,layers:[fe("bandpass",460,2350,.158,.222,{attack:.042,q:.65}),fe("bandpass",1370,530,.123,.1,{delay:.034,attack:.019})]},swap:{gap:.13,rank:2,layers:[ye("triangle",789,282,.135,.078,{attack:.03}),fe("bandpass",340,2850,.218,.234,{attack:.065,q:1.6}),fe("highpass",3680,5950,.093,.068,{delay:.077})]},portal:{gap:.24,rank:3,layers:[ye("sine",66,164,.39,.145,{attack:.12,hold:.07}),ye("triangle",263,684,.49,.08,{attack:.14}),fe("bandpass",350,2800,.58,.29,{attack:.14,q:1.8,pan:-.45}),fe("highpass",5080,7290,.34,.12,{delay:.106,attack:.06,pan:.54}),fe("bandpass",1830,314,.42,.17,{delay:.26,attack:.037,q:1.08,pan:.19})]},laser:{gap:.085,rank:2,layers:[ye("sawtooth",820,176,.215,.134,{toneFilter:1740}),ye("triangle",512,218,.215,.122),fe("bandpass",4880,830,.23,.155,{q:.68})]},link:{gap:.32,rank:4,layers:[ye("triangle",143,726,.55,.18,{attack:.061,bend:316}),ye("sawtooth",1180,142,.58,.13,{delay:.058,toneFilter:2250,toneEnd:350,pan:-.33}),fe("bandpass",260,2950,.72,.308,{attack:.088,hold:.105,q:.82,pan:.22}),fe("bandpass",4220,7500,.4,.154,{delay:.145,attack:.028,pan:.48}),ye("sine",99,35,.35,.16,{delay:.17,attack:.014})]},mech:{gap:.36,rank:4,layers:[ye("sawtooth",55,133,.48,.129,{toneFilter:455,attack:.07,hold:.1}),fe("bandpass",688,1540,.36,.235,{attack:.06,q:2.25}),ye("triangle",128,32,.24,.181,{delay:.25}),fe("bandpass",4180,593,.19,.24,{delay:.25})]},nova:{gap:.4,rank:4,layers:[ye("sine",146,29,.54,.246,{attack:.025,hold:.065}),fe("bandpass",2780,193,.61,.24,{attack:.027,q:.69}),fe("highpass",3740,5990,.39,.13,{delay:.09,attack:.063,pan:-.57}),ye("triangle",453,137,.42,.076,{delay:.044,pan:.35}),fe("bandpass",850,6080,.48,.14,{delay:.21,attack:.095,q:1.6,pan:.53})]},bark:{gap:.18,rank:3,layers:[ye("sawtooth",214,163,.161,.247,{toneFilter:1200,toneEnd:655,formant:!0,q:.77,bend:363,attack:.016,hold:.022}),fe("bandpass",2150,510,.145,.23,{attack:.015,q:.78}),ye("triangle",176,107,.146,.071,{attack:.021})]},yip:{gap:.19,rank:3,layers:[ye("sawtooth",467,279,.122,.14,{toneFilter:1720,toneEnd:930,formant:!0,q:.8,bend:657,attack:.012}),fe("bandpass",2720,1140,.14,.19,{attack:.02,q:.8}),ye("triangle",340,214,.092,.049,{delay:.076})]},chest:{gap:.19,rank:3,layers:[ye("triangle",131,46,.11,.153),fe("bandpass",1670,390,.112,.245,{q:1.28}),fe("bandpass",1050,4720,.46,.206,{delay:.08,attack:.096,q:2.4}),ye("sine",577,695,.31,.073,{delay:.109,attack:.054})]},armor:{gap:.25,rank:4,layers:[ye("triangle",142,50,.17,.192),fe("bandpass",2840,542,.21,.243,{q:1.55}),ye("triangle",313,492,.5,.09,{delay:.06,attack:.099}),fe("bandpass",510,3825,.54,.174,{delay:.069,attack:.08,q:1.6})]},warning:{gap:.21,rank:3,layers:[ye("triangle",302,198,.29,.137,{bend:411,attack:.027,hold:.065}),fe("bandpass",1240,656,.25,.182,{attack:.032,q:2.3})]},boss:{gap:.47,rank:4,layers:[ye("sawtooth",94,33,.77,.176,{attack:.08,toneFilter:432,toneEnd:147,bend:122}),fe("bandpass",490,193,.72,.255,{attack:.084,q:1.8}),ye("sine",88,32,.41,.17,{delay:.23}),fe("bandpass",1530,351,.32,.189,{delay:.23,q:.65})]},slam:{gap:.18,rank:3,layers:[ye("triangle",99,28,.38,.23),fe("bandpass",1850,150,.42,.287,{q:.6}),fe("highpass",2430,3350,.14,.093,{delay:.025,attack:.018})]},shot:{gap:.08,rank:0,layers:[ye("triangle",580,350,.126,.058,{bend:875,attack:.014}),fe("bandpass",570,2105,.141,.135,{q:1.3})]},gate:{gap:.31,rank:4,layers:[ye("triangle",75,35,.54,.167,{attack:.057,hold:.13}),fe("bandpass",485,221,.65,.27,{attack:.075,q:.77}),fe("bandpass",785,1465,.43,.178,{delay:.16,attack:.082,q:1.7})]},fail:{gap:.55,rank:4,layers:[ye("triangle",240,45,.65,.14,{attack:.061}),fe("bandpass",2050,176,.71,.233,{attack:.09,q:1})]},win:{gap:.56,rank:4,layers:[ye("triangle",205,511,.56,.107,{attack:.12}),fe("bandpass",365,2640,.8,.29,{attack:.143,hold:.115,q:.9}),fe("bandpass",5975,2780,.72,.137,{delay:.105,attack:.18,q:1.45})]},heal:{gap:.17,rank:2,layers:[ye("sine",368,601,.31,.088,{attack:.067}),fe("bandpass",775,4220,.225,.17,{attack:.048,q:1.48})]},crystal:{gap:.16,rank:3,layers:[ye("sine",1295,1226,.31,.074),ye("sine",2305,1910,.19,.035),fe("bandpass",4160,1350,.26,.162,{attack:.026,q:2.18})]},break:{gap:.065,rank:0,layers:[fe("bandpass",2300,609,.12,.25,{q:.71}),fe("highpass",3290,2140,.057,.113),ye("triangle",162,43,.1,.088)]},paw:{gap:.1,rank:0,layers:[fe("bandpass",563,237,.067,.112,{q:.72}),fe("bandpass",2110,980,.056,.076,{delay:.015})]},mechHit:{gap:.11,rank:3,layers:[ye("triangle",108,33,.19,.27,{attack:.009}),fe("bandpass",2430,370,.14,.248,{q:1.6,pan:.22}),ye("sawtooth",290,98,.24,.106,{delay:.06,toneFilter:780,pan:-.24}),fe("highpass",2420,3610,.13,.104,{delay:.053,attack:.02})]},mechEnd:{gap:.38,rank:3,layers:[ye("sawtooth",295,69,.48,.125,{toneFilter:890,attack:.057,pan:-.22}),fe("bandpass",880,2870,.46,.204,{q:.81,attack:.08,pan:.26}),fe("bandpass",2310,393,.1,.17,{delay:.26}),ye("triangle",120,44,.16,.13,{delay:.266})]},pickup:{gap:.087,rank:2,layers:[ye("sine",1270,1150,.15,.062),ye("sine",2140,2360,.14,.043,{delay:.016,pan:.25}),fe("bandpass",4490,1570,.115,.157,{q:1.82,pan:-.25})]},discover:{gap:.43,rank:4,layers:[fe("bandpass",535,5120,.63,.23,{attack:.18,q:1.68,pan:-.48}),ye("sine",533,637,.57,.067,{attack:.13}),ye("sine",1920,2356,.42,.049,{delay:.12,attack:.095,pan:.41}),fe("highpass",6410,4380,.42,.118,{delay:.16,attack:.099})]},pulse:{gap:.15,rank:3,layers:[ye("sine",133,61,.29,.167,{attack:.018,hold:.03}),ye("triangle",337,759,.27,.072,{attack:.042,pan:.28}),fe("bandpass",415,3870,.31,.209,{attack:.048,q:.92,pan:-.26})]},unlock:{gap:.29,rank:4,layers:[fe("bandpass",3850,576,.125,.23,{q:1.84}),ye("triangle",167,58,.155,.153,{delay:.042}),fe("bandpass",955,3290,.47,.228,{delay:.09,attack:.077,q:2,pan:-.5}),ye("sine",644,830,.36,.077,{delay:.124,attack:.055,pan:.38})]},parry:{gap:.09,rank:3,layers:[ye("sine",1771,1486,.18,.073,{pan:-.3}),ye("triangle",1090,847,.18,.107,{pan:.34}),fe("bandpass",6430,1820,.123,.207,{q:1.18}),ye("triangle",140,46,.1,.18)]},howl:{gap:.4,rank:4,layers:[ye("sawtooth",194,147,.77,.165,{toneFilter:1055,toneEnd:430,formant:!0,q:.85,bend:332,attack:.138,hold:.09}),fe("bandpass",1500,505,.64,.17,{attack:.103,q:1.26}),ye("triangle",179,138,.71,.075,{bend:326,attack:.11,pan:.24})]},counterTell:{gap:.28,rank:4,layers:[ye("triangle",581,1420,.21,.112,{bend:794,attack:.033,pan:-.22}),fe("bandpass",1460,3640,.228,.166,{attack:.036,q:1.73,pan:.23}),fe("highpass",4770,2340,.098,.082,{delay:.075,attack:.009})]},unblockableTell:{gap:.39,rank:4,layers:[ye("sawtooth",229,87,.39,.154,{bend:301,attack:.036,toneFilter:640,toneEnd:315}),fe("bandpass",515,1680,.41,.218,{attack:.069,q:1.78,pan:-.25}),ye("triangle",173,62,.25,.121,{delay:.12,pan:.23})]},perfectEvade:{gap:.22,rank:4,layers:[fe("bandpass",670,4360,.29,.259,{attack:.065,q:.81,pan:-.46}),ye("sine",1435,1151,.2,.073,{delay:.066,attack:.009,pan:.35}),fe("highpass",5780,3290,.16,.088,{delay:.083,attack:.024})]},counterSuccess:{gap:.21,rank:4,layers:[ye("triangle",167,35,.206,.226),fe("bandpass",4550,520,.164,.276,{q:.93,pan:.29}),ye("triangle",1225,899,.28,.078,{delay:.038,pan:-.23}),ye("sine",2030,2190,.18,.05,{delay:.074,attack:.026})]},miss:{gap:.086,rank:0,layers:[fe("bandpass",1010,2370,.148,.143,{attack:.029,q:.62,pan:-.24}),fe("bandpass",1900,647,.085,.08,{delay:.032,q:.91,pan:.25})]},slamReady:{gap:.35,rank:3,layers:[ye("sine",54,217,.31,.14,{attack:.074,hold:.052}),fe("bandpass",435,1510,.34,.177,{attack:.084,q:.84,pan:-.21}),fe("bandpass",2260,985,.13,.13,{delay:.146,pan:.28})]},powerReady:{gap:.52,rank:3,layers:[ye("triangle",616,921,.33,.072,{attack:.043}),fe("bandpass",1200,3980,.36,.173,{attack:.076,q:1.58,pan:-.32}),ye("sine",1275,1710,.23,.067,{delay:.079,attack:.05,pan:.33})]},trap:{gap:.19,rank:3,layers:[fe("bandpass",2840,918,.11,.22,{q:1.36,pan:-.18}),ye("triangle",145,45,.21,.198,{delay:.046}),fe("bandpass",2760,563,.22,.269,{delay:.065,attack:.029,q:.73,pan:.31}),ye("sine",1650,1170,.23,.049,{delay:.09})]},launchPad:{gap:.29,rank:3,layers:[ye("sawtooth",57,308,.55,.126,{attack:.089,bend:128,toneFilter:630,toneEnd:1850}),fe("bandpass",375,2530,.59,.245,{attack:.11,q:.71,pan:-.38}),ye("triangle",161,87,.2,.16,{delay:.082,pan:.21}),fe("highpass",2880,5280,.34,.11,{delay:.185,attack:.078,pan:.49})]},cross:{gap:.059,rank:1,layers:[ye("triangle",171,56,.112,.194,{delay:.018}),fe("bandpass",570,3280,.067,.128,{attack:.029,q:.59,pan:.29}),fe("bandpass",2690,471,.1,.244,{delay:.02,q:1.04,pan:-.24})]},uppercut:{gap:.13,rank:2,layers:[fe("bandpass",407,3410,.218,.23,{attack:.066,q:.76,pan:-.33}),ye("triangle",125,51,.14,.171,{delay:.06}),fe("bandpass",3390,1540,.101,.18,{delay:.072,pan:.33})]},land:{gap:.1,rank:1,layers:[ye("triangle",127,39,.165,.171),fe("bandpass",1330,382,.177,.22,{q:.79,pan:-.18}),fe("highpass",3470,1440,.153,.07,{delay:.034,attack:.033,pan:.24})]},skid:{gap:.15,rank:0,layers:[fe("bandpass",2980,531,.23,.206,{attack:.045,q:.63,pan:-.24}),fe("bandpass",1850,485,.151,.105,{delay:.062,attack:.021,pan:.26})]},grunt:{gap:.39,rank:1,layers:[ye("sawtooth",187,131,.19,.144,{bend:219,attack:.023,hold:.028,toneFilter:1060,toneEnd:570,formant:!0,q:.82}),fe("bandpass",2280,688,.178,.141,{attack:.029,q:.73})]},gruntHeavy:{gap:.46,rank:2,layers:[ye("sawtooth",81,67,.33,.184,{bend:112,attack:.041,hold:.065,toneFilter:532,toneEnd:290,formant:!0,q:.71}),fe("bandpass",970,352,.31,.164,{attack:.067,q:.75})]},gruntHiss:{gap:.41,rank:1,layers:[fe("bandpass",4100,1920,.285,.199,{attack:.045,q:1.48}),ye("sawtooth",370,223,.251,.085,{attack:.034,toneFilter:1975,toneEnd:660,formant:!0,q:1.81})]},gruntHound:{gap:.42,rank:1,layers:[ye("sawtooth",134,98,.249,.166,{bend:250,attack:.028,toneFilter:972,toneEnd:502,formant:!0,q:.76}),fe("bandpass",2100,710,.24,.161,{delay:.015,attack:.03,q:.79})]},gruntMetal:{gap:.46,rank:1,layers:[ye("square",218,97,.263,.118,{attack:.044,toneFilter:910,toneEnd:412}),ye("triangle",1150,496,.19,.067,{delay:.031,attack:.018}),fe("bandpass",3050,980,.163,.129,{delay:.016,attack:.026,q:1.71})]},footYard:{gap:.071,rank:0,layers:[fe("bandpass",3200,1010,.077,.177,{q:.68}),ye("triangle",105,54,.065,.123)]},footWild:{gap:.071,rank:0,layers:[fe("bandpass",2140,520,.091,.209,{q:.72}),fe("highpass",4540,1860,.07,.065,{delay:.009}),ye("triangle",92,46,.068,.12)]},footCity:{gap:.071,rank:0,layers:[ye("triangle",465,295,.073,.089),fe("bandpass",3180,805,.067,.187,{q:1.05})]},footForge:{gap:.071,rank:0,layers:[ye("triangle",129,68,.093,.137),fe("bandpass",2420,577,.107,.185,{q:.65})]},footRift:{gap:.071,rank:0,layers:[ye("sine",837,577,.113,.078),fe("bandpass",3540,917,.106,.128,{q:1.2})]},footCrypt:{gap:.074,rank:0,layers:[fe("bandpass",1830,438,.109,.192,{q:.86}),ye("triangle",258,107,.089,.109),fe("bandpass",3080,1440,.057,.075,{delay:.021,q:1.9,pan:.2})]},footOrbit:{gap:.071,rank:0,layers:[ye("triangle",385,186,.139,.138),ye("sine",1557,1390,.082,.057,{pan:.24}),fe("bandpass",3810,770,.095,.156,{attack:.012,q:1.12,pan:-.2})]},mechStep:{gap:.14,rank:1,layers:[ye("triangle",102,31,.18,.224),fe("bandpass",1635,328,.15,.188,{q:.77}),fe("bandpass",3790,1280,.135,.117,{delay:.058,q:1.5})]},rainLift:{gap:.5,rank:0,layers:[fe("highpass",2650,5930,.43,.142,{attack:.29,hold:.07}),fe("bandpass",539,2270,.21,.11,{delay:.19,attack:.106,q:1.1})]},forestLeaf:{gap:.5,rank:0,layers:[fe("bandpass",1330,4320,.4,.173,{attack:.11,q:.68,pan:.22}),fe("highpass",5570,2630,.16,.1,{delay:.15,attack:.034})]},cityAir:{gap:.5,rank:0,layers:[ye("sawtooth",294,118,.48,.067,{attack:.064,toneFilter:365}),fe("bandpass",3150,1140,.61,.14,{attack:.12,q:1.18})]},ember:{gap:.43,rank:0,layers:[fe("bandpass",930,287,.33,.15,{attack:.08,q:.92}),fe("highpass",3610,2070,.08,.076,{delay:.123}),fe("bandpass",5410,980,.05,.14,{delay:.19,pan:-.11})]},riftAir:{gap:.5,rank:0,layers:[fe("bandpass",1440,345,.78,.18,{attack:.16,q:1.25,pan:.32}),ye("sine",352,516,.58,.075,{attack:.21,pan:-.29})]},cryptDrip:{gap:.58,rank:0,layers:[ye("sine",1139,723,.146,.072,{bend:1383,attack:.01}),fe("bandpass",2340,1020,.194,.107,{attack:.039,q:1.91,pan:.24}),ye("sine",778,510,.24,.029,{delay:.104,attack:.046,pan:-.45})]},orbitVent:{gap:.58,rank:0,layers:[fe("bandpass",610,3530,.52,.169,{attack:.146,q:.71,pan:-.32}),ye("sawtooth",172,101,.47,.044,{attack:.113,toneFilter:490,pan:.34})]}},uv={stone:fe("bandpass",2080,410,.109,.161,{q:.72,delay:.017}),metal:ye("triangle",1284,937,.185,.066,{delay:.012,pan:.23}),wood:fe("bandpass",983,278,.092,.172,{q:1.18,delay:.012}),glass:ye("sine",2810,1950,.148,.067,{delay:.011,pan:-.21}),armor:ye("triangle",819,339,.142,.105,{delay:.011,toneFilter:1820}),energy:fe("bandpass",1350,4470,.196,.142,{attack:.031,q:1.82,pan:.32}),dirt:fe("lowpass",2040,358,.094,.145,{delay:.011}),flesh:ye("triangle",141,44,.108,.074,{delay:.013})},s8={crystal:"glass",crate:"wood",tank:"metal",wall:"stone",gear:"armor"},dv=new Set(["hit","crit","break","punch","cross","kick","spin","uppercut","mechHit","slam","land","skid","parry","counterSuccess","trap"]),pv={kitsune:"gruntHound",sprite:"gruntHiss",yeti:"gruntHeavy",drone:"gruntMetal",tram:"gruntMetal",smelter:"gruntHeavy",cinder:"gruntHound",skull:"gruntHiss",jailer:"gruntMetal",comet:"gruntMetal",magnet:"gruntMetal",page:"gruntHiss",wraith:"gruntHeavy",hound:"gruntHound",brute:"gruntHeavy",stag:"gruntHeavy",forge:"gruntMetal",volt:"gruntMetal",seer:"gruntHiss",nest:"gruntHiss",king:"gruntHeavy",machine:"gruntMetal"},om=[[{hz:4150,q:.64,gain:.096,rate:.93,curve:"reverseRain",pan:-.42},{hz:690,q:.74,gain:.122,rate:.73,curve:"reverseRain",pan:.43}],[{hz:645,q:.64,gain:.167,rate:.61,curve:"wind",pan:-.45},{hz:2060,q:1.01,gain:.073,rate:.83,curve:"gust",pan:.46}],[{hz:190,q:2.7,gain:.157,rate:.83,curve:"wind",pan:-.34},{hz:1490,q:1.73,gain:.112,rate:.75,curve:"churn",pan:.45}],[{hz:182,q:.58,gain:.273,rate:.78,curve:"gust",pan:-.32},{hz:1020,q:.88,gain:.112,rate:.74,curve:"churn",pan:.38}],[{hz:383,q:1.81,gain:.228,rate:.49,curve:"wind",pan:-.5},{hz:1710,q:2.4,gain:.08,rate:.65,curve:"gust",pan:.53}],[{hz:345,q:1.17,gain:.178,rate:.51,curve:"gust",pan:-.33},{hz:1280,q:2.9,gain:.075,rate:.54,curve:"reverseRain",pan:.49}],[{hz:271,q:1.98,gain:.173,rate:.7,curve:"churn",pan:-.35},{hz:1080,q:1.48,gain:.104,rate:.63,curve:"wind",pan:.38}]],mv={water:{hz:1620,q:.68,gain:.15,rate:.96,curve:"wind"},shrine:{hz:1140,q:2.25,gain:.127,rate:.59,curve:"gust"},market:{hz:910,q:1.1,gain:.121,rate:.97,curve:"churn"},lava:{hz:568,q:.85,gain:.224,rate:.53,curve:"churn",accent:"ember"},mill:{hz:735,q:1.18,gain:.177,rate:.77,curve:"churn"},vault:{hz:2370,q:2.2,gain:.121,rate:.69,curve:"reverseRain",accent:"discover"},dog:{accent:"bark"},portal:{hz:914,q:1.8,gain:.13,rate:.71,curve:"gust"},tower:{hz:1570,q:1.71,gain:.114,rate:.74,curve:"wind"},crypt:{hz:534,q:1.26,gain:.14,rate:.55,curve:"gust",accent:"cryptDrip"},trap:{hz:750,q:2.17,gain:.12,rate:.69,curve:"churn"},vent:{hz:1160,q:1.19,gain:.157,rate:.77,curve:"gust",accent:"orbitVent"},launch:{hz:661,q:1.45,gain:.162,rate:.72,curve:"churn",accent:"orbitVent"}},vv=["rainLift","forestLeaf","cityAir","ember","riftAir","cryptDrip","orbitVent"],r8=new Set(vv),a8=["footYard","footWild","footCity","footForge","footRift","footCrypt","footOrbit"],o8=["dirt","dirt","metal","stone","energy","stone","metal"],l8=11,c8=3,Qp=1e-4,ur=(n,e,t)=>Number.isFinite(n)?Math.max(e,Math.min(t,n)):0,gv=new Map,Ol=new Set,zu=new Set,Kp=new Map,Eo=new Map,Ds=new Map,wh=[],ct,Fu,Ou,Mh,wa,em,fr=.82,lm=.25,Bu=!1,tm=!1,Gu=-1,Jp,nm=.62,im=-1,sm=-1,Ao=0,rm=0;function yv(n,e=()=>1){let t=Math.round(n*ct.sampleRate),i=ct.createBuffer(1,t,ct.sampleRate),s=i.getChannelData(0);for(let r=0;r<t;r++)s[r]=(Math.random()*2-1)*e(r/t);return i}function _v(n){if(Kp.has(n))return Kp.get(n);let e=s=>{if(n==="reverseRain"){let o=s*3%1;return .21+.52*o**2.5*Math.min((1-o)*25,1)}let r=.5-.5*Math.cos(s*Math.PI*2),a=.5-.5*Math.cos(s*Math.PI*6);return n==="churn"?.34+.34*a+.08*Math.sin(s*Math.PI*30):n==="wind"?.41+r*.35:.33+r*a*.43},t=Float32Array.from({length:1024},(s,r)=>e(r/1024)),i=yv(4,s=>{let r=s*t.length,a=Math.floor(r),o=t[(a+1)%t.length];return t[a]+(o-t[a])*(r-a)});return Kp.set(n,i),i}function Vu(n,e,t){let i=ct.createStereoPanner?.();return i?(i.pan.value=t,n.connect(i),i.connect(e)):n.connect(e),i}function h8(n){ct=new n({latencyHint:"interactive"}),Fu=ct.createGain(),Ou=ct.createGain(),Mh=ct.createGain(),wa=ct.createGain();let e=ct.createDynamicsCompressor();Ou.gain.value=.78,Mh.gain.value=fr,wa.gain.value=Th(),e.threshold.value=-15,e.knee.value=18,e.ratio.value=5,e.attack.value=.004,e.release.value=.12,Ou.connect(e),e.connect(Mh),Mh.connect(Fu),wa.connect(Fu),Fu.connect(ct.destination),em=yv(.92)}function bv(){let n=globalThis.AudioContext??globalThis.webkitAudioContext;if(!ct&&n)try{h8(n)}catch{ct=void 0;return}ct&&ct.state!=="running"&&ct.resume()?.catch(()=>{}),hm()}function Ro(){return!Bu&&!tm&&lm>0}function Th(){return Ro()?nm*1.12*lm:0}function cm(n,e,t,i){if(n.cancelAndHoldAtTime)n.cancelAndHoldAtTime(t);else{let s=n.value;n.cancelScheduledValues(t),n.setValueAtTime(s,t)}n.linearRampToValueAtTime(e,t+i)}function Mv(n){ct&&(cm(wa.gain,Th(),ct.currentTime,n),Ro()||Av(),hm())}function Sv(n,e){let t=fr,i=Th();Number.isFinite(n)&&(fr=ur(n,0,1)),Number.isFinite(e)?(lm=ur(e,0,1),tm=!1):arguments.length===1&&Number.isFinite(n)&&(tm=fr===0),t&&!fr&&(wh.length=0),ct&&(t!==fr&&cm(Mh.gain,fr,ct.currentTime,.06),i!==Th()&&Mv(.11))}function wv(n){let e=!!n;Bu!==e&&(Bu=e,Mv(.22))}function Tv(n){Ol.delete(n),zu.delete(n),n.output.disconnect(),n.distanceFilter?.disconnect(),n.panner?.disconnect()}function f8(n,e){if(Ol.size<l8)return!0;let t;for(let i of Ol)(!t||i.rank<t.rank)&&(t=i);if(n<t.rank)return!1;if(zu.size>=c8){let i=zu.values().next().value;for(let s of i.sources)s.stop(e);Tv(i)}t.output.gain.setTargetAtTime(Qp,e,.005);for(let i of t.sources)i.stop(e+.021);return Ol.delete(t),zu.add(t),!0}function xv(n,e,t,i){let s=t+(e.delay??0),r=s+e.duration,a=s+(e.attack??.004),o=ct.createGain();o.gain.setValueAtTime(Qp,s),o.gain.exponentialRampToValueAtTime(e.gain,a),e.hold&&o.gain.setValueAtTime(e.gain*.86,a+e.hold),o.gain.exponentialRampToValueAtTime(Qp,r);let l=e.pan?Vu(o,n.output,e.pan):void 0;e.pan||o.connect(n.output);let c,h;e.wave?(c=ct.createOscillator(),c.type=e.wave,c.frequency.setValueAtTime(e.from*i,s),e.bend&&c.frequency.exponentialRampToValueAtTime(e.bend*i,s+e.duration*.27),c.frequency.exponentialRampToValueAtTime(e.to*i,r),e.toneFilter&&(h=ct.createBiquadFilter(),h.type=e.formant?"bandpass":"lowpass",h.Q.value=e.q??.25,h.frequency.setValueAtTime(e.toneFilter*i,s),h.frequency.exponentialRampToValueAtTime((e.toneEnd??e.toneFilter)*i,r))):(c=ct.createBufferSource(),c.buffer=em,h=ct.createBiquadFilter(),h.type=e.filter,h.Q.value=e.q??.7,h.frequency.setValueAtTime(e.from*i,s),h.frequency.exponentialRampToValueAtTime(e.to*i,r)),h?(c.connect(h),h.connect(o)):c.connect(o),n.sources.add(c),c.onended=()=>{c.disconnect(),h?.disconnect(),o.disconnect(),l?.disconnect(),n.sources.delete(c),n.sources.size||Tv(n)},e.wave?c.start(s):c.start(s,Math.random()*Math.max(0,em.duration-e.duration)),c.stop(r)}function Co(n,e,t,i=r8.has(n),s={}){if(!ct||t<.02||!Object.hasOwn(fv,n)||(i?!Ro():!fr)||i&&[...Ol].filter(g=>g.background).length>=2)return;let r=fv[n],a=i?-1:r.rank,o=ur(e,-1,1),l=o<-.35?-1:o>.35?1:0,c=ct.currentTime,h=`${Number(i)}:${n}:${l}`;if(c<(gv.get(h)??-1)||!f8(a,c))return;gv.set(h,c+r.gap);let f=ct.createGain(),u=Math.max(0,ur(s.distance,0,70)-5);f.gain.value=t/(1+(u/10.5)**1.25);let d=u>0?ct.createBiquadFilter():void 0;d&&(d.type="lowpass",d.Q.value=.33,d.frequency.value=Math.max(890,14300/(1+u*.23)),f.connect(d));let p=Vu(d??f,i?wa:Ou,o),x={output:f,rank:a,background:i,sources:new Set,panner:p,distanceFilter:d};Ol.add(x);let m=n.startsWith("grunt")?.78+Math.random()*.46:dv.has(n)?.895+Math.random()*.21:.94+Math.random()*.12;for(let g of r.layers)xv(x,g,c+.006,m);if(dv.has(n)){let g=s8[s.material]??s.material;Object.hasOwn(uv,g)&&xv(x,uv[g],c+.006,m)}}function dr(n,e=0,t={}){let i=t??{},s=n==="grunt"&&Object.hasOwn(pv,i.creature)?pv[i.creature]:n,r=Number.isFinite(i.strength)?ur(i.strength,0,1):1;Co(s,e,r,void 0,i)}function u8(n,e){if(n){n.output.gain.cancelScheduledValues(e),n.output.gain.setTargetAtTime(0,e,.14);for(let t of n.layers)t.stop(e+.58)}}function d8(n,e){let t=ct.createGain();t.gain.setValueAtTime(0,e),t.gain.linearRampToValueAtTime(1,e+.46),t.connect(wa);let i=new Set;for(let s of om[n]){let r=ct.createBufferSource(),a=ct.createBiquadFilter(),o=ct.createGain();r.buffer=_v(s.curve),r.loop=!0,r.playbackRate.value=s.rate,a.type="bandpass",a.frequency.value=s.hz,a.Q.value=s.q,o.gain.value=s.gain,r.connect(a),a.connect(o);let l=Vu(o,t,s.pan);i.add(r),r.onended=()=>{r.disconnect(),a.disconnect(),o.disconnect(),l?.disconnect(),i.delete(r),i.size||t.disconnect()},r.start(e,Math.random()*r.buffer.duration)}return{index:n,output:t,layers:i}}function hm(){if(!ct)return;let n=Ro()?Gu:-1;if((Jp?.index??-1)===n)return;let e=ct.currentTime;u8(Jp,e),Jp=n<0?void 0:d8(n,e)}function Po(n){Gu=Number.isInteger(n)&&n>=0&&n<om.length?n:-1,Gu===-1&&Ev(),hm()}function p8(n,e,t){let i=ct.createBufferSource();i.buffer=_v(e.curve),i.loop=!0,i.playbackRate.value=e.rate;let s=ct.createBiquadFilter();s.type="bandpass",s.frequency.value=e.hz,s.Q.value=e.q;let r=ct.createGain();r.gain.value=0,i.connect(s),s.connect(r);let a=Vu(r,wa,0);i.onended=()=>{i.disconnect(),s.disconnect(),r.disconnect(),a?.disconnect()},i.start(t,Math.random()*i.buffer.duration);let o={source:i,filter:s,output:r,panner:a,last:t,aim:0};return Eo.set(n,o),o}function am(n,e,t){Sh(e.output.gain,0,t,.055),e.source.stop(t+.23),Eo.delete(n)}function Av(){if(ct)for(let[n,e]of Eo)am(n,e,ct.currentTime);for(let n of Ds.keys())n!=="dog"&&Ds.delete(n);Ao=0}function Ev(){Av(),Ds.delete("dog"),wh.length=0,im=-1,sm=-1,rm=0,Ao=0}function Sh(n,e,t,i){n&&(n.cancelScheduledValues(t),n.setTargetAtTime(e,t,i))}function m8(n,e,t,i,s){let r=new Map,a;for(let l of n)if(!(!Object.hasOwn(mv,l.kind)||l.gain<.035)){if(l.kind==="dog"){l.gain>(a?.gain??0)&&(a=l);continue}Ro()&&l.gain>(r.get(l.kind)?.gain??0)&&r.set(l.kind,l)}if(a){let l=Ds.get("dog")??s+.42;Ds.has("dog")||Ds.set("dog",l),s>=l&&a.gain>.23&&(Co(Math.random()>.57?"yip":"bark",a.pan,ur(a.gain,0,1)*.74*e),Ds.set("dog",s+3.5+Math.random()*4))}let o=Array.from(r.values()).sort((l,c)=>c.gain-l.gain).slice(0,t?1:2);for(let[l,c]of Eo)o.some(h=>h.kind===l)||(i-c.last>.72?am(l,c,i):c.aim&&(c.aim=0,Sh(c.output.gain,0,i,.16)));for(let{kind:l,gain:c,pan:h}of o){let f=ur(c,0,1),u=ur(h,-1,1),d=mv[l];if(d.hz){let x=Eo.get(l);if(!x&&Eo.size>=3){let m=Array.from(Eo).find(([g])=>!o.some(y=>y.kind===g));m&&am(m[0],m[1],i)}x??(x=p8(l,d,i)),x.last=i,x.aim=f,Sh(x.output.gain,d.gain*f**1.68*e,i,.16),Sh(x.panner?.pan,u*.86,i,.12),Sh(x.filter.frequency,d.hz*(.55+.45*f),i,.19)}if(!d.accent)continue;let p=Ds.get(l)??s+2.3;Ds.has(l)||Ds.set(l,p),s>=p&&f>.42&&(Co(d.accent,u,f*.23*e,!0),Ds.set(l,s+8.2+Math.random()*6))}}function g8(n,e,t){for(let i=0;i<n.length;i++){let s=n[i];if(!s||!Number.isFinite(s.run))continue;let r=!!s.mech,a=wh[i],o=Math.floor((s.run+.42)/Math.PI),l=s.airborne||s.y>.25;if(!a){wh[i]={stride:o,mech:r,airborne:l};continue}let c=a.stride<o;if(!r&&a.mech&&Co("mechEnd",s.pan,.85),!l&&a.airborne&&Co("land",s.pan,r?.53:.3,!1,{material:o8[e]}),a.stride=o,a.mech=r,a.airborne=l,!c||s.move<.18||s.dash||l)continue;let h=(o%2?1:-1)*(r?.11:.055);Co(r?"mechStep":a8[e],ur(s.pan,-1,1)+h,(r?.84:.23+.09*+(s.hero===0))*t*ur(s.move,0,1))}wh.length=n.length}function Cv({t:n=0,biome:e=-1,combat:t=!1,boss:i=!1,landmarks:s=[],players:r=[],reduce:a=!1}={}){if(!(Number.isInteger(e)&&e>=0&&e<om.length)){Po(-1);return}if(Gu!==e&&Po(e),!ct||Bu||ct.state!=="running"||!fr&&!Ro()||((im!==e||n<sm)&&(Ev(),im=e,Ao=n+2.4+Math.random()*2.6),sm=n,fr&&g8(r,e,i?.62:t?.78:1),n<rm))return;rm=n+.09;let l=ct.currentTime,c=i?.66:t?.84:1,h=.64*c*(a?.8:1);nm!==h&&(nm=h,cm(wa.gain,Th(),l,.22)),m8(s,c*(a?.82:1),a,l,n),!(!Ro()||i)&&(Ao||(Ao=n+2.4+Math.random()*2.6),!(n<Ao)&&(Co(vv[e],(Math.random()*2-1)*.69,c*(a?.14:.23)),Ao=n+(a?9.5:6.8)+Math.random()*5.6))}var Ah=[[["yard","Preston","Shuki! Taco! One round of karate, then we play fetch!","Monroe, WA"],["practice","Yuki","Best of three, Preston. Loser dries both corgis.","Backyard dojo"]],[["rain","Preston","Uh, Yuki? The ball stopped. And the rain\u2019s going UP.","A second later"],["steal","Rift Collector","Two noses that can sniff out hidden worlds. Just what my collection needs.","An uninvited guest"],["jump","Yuki","He took Shuki and Taco! Come on. We\u2019re going in.","No looking back"]],[["sniff","Yuki","Shuki found another rift. And I think that\u2019s Taco drool.","Somewhere sideways"],["city","Preston","That\u2019s our street! Why is it floating? Wait\u2026 that blue paw print is Shuki\u2019s.","Neon Monroe"]],[["mech","Preston","That mantle powered up my suit! I call it the Pup Retriever 9000.","Dynamo online"],["magic","Yuki","Very subtle. I\u2019ll use my starburst to clear a path.","Emberworks"]],[["guard","Rift Collector","Sit. Stay. Stop opening portals in my archive!","The Last Archive"],["bait","Yuki","Taco hid his ball in the lock! One good hit and they\u2019re free.","One last rift"]],[["fall","Rift Collector","My perfect collection! Is that\u2026 a tennis ball?","The lock shatters"],["reunion","Preston","Shuki! Taco! Never do that again. Okay, one more hug.","Together again"],["home","Yuki","Back home. Rain\u2019s falling the right way. And you still have to dry the dogs.","Monroe, Washington"]],[["crypt","Yuki","A dungeon? Watch the floor. Those spikes are moving!","The Hollow Keep"],["chains","Rift Collector","Every lock has a key. Yours is buried here.","Below the chapel"]],[["orbit","Preston","We\u2019re in orbit! Those blue jets can launch us across.","Perihelion Station"],["drift","Yuki","I see the archive! Hang on, pups. We\u2019re coming!","High above Monroe"]]],{sin:Gn,cos:Bl,PI:um}=Math,fm=um*2,Rv=n=>Math.max(0,Math.min(1,n)),Ht=(n,e,t)=>{let i=Rv((n-e)/(t-e));return i*i*(3-2*i)},Dt=(n,e,t)=>n+(e-n)*t,pr=(n,e,t)=>Gn(um*Rv((n-e)/t));function x8(n,e,t,i){let s=n.h,r=n.w,a=.91,o=.34,l=t?e<a?e:e<a+o?a:a-(e-a-o)*1.03:e,c=t&&e>a+o,h=n.ctx;for(let f=0;f<(i?21:55);f++){let u=f%3,d=((f*29.137+l*(.31+u*.064))%1+1)%1,p=(d*1.08-.04)*s,x=((f*.618+(u-1)*.031+d*.035)%1.07-.025)*r,m=(c?-1:1)*s*(.012+.004*u),g=m*.17;n.line(x-g,p-m,x,p,u===2?"#ceebff99":"#aacbdf70",.8+u*.31),f%4===0&&(h.fillStyle="#e3f5ffa6",h.beginPath(),h.ellipse(x,p,1.05,1.48,-.17,0,fm),h.fill())}}function v8(n,e,t,i,s){let r=n.ctx,a=n.w,o=n.h,l=n.s,c=(u,d,p)=>[n.X(u,d,p),n.Y(d,p)],h=(u,d,p,x)=>n.line(u[0],u[1],d[0],d[1],p,x),f=(u,d,p,x,m)=>{r.beginPath(),r.moveTo(...u),r.quadraticCurveTo(...d,...p),r.strokeStyle=x,r.lineWidth=m,r.stroke()};r.save(),r.lineCap="round",r.lineJoin="round";for(let u of s){let[d,p,x,m,g,y=1]=u,[_,b]=c(p,x,m),w=g*l;if(d==="scent")for(let M=0;M<2;M++){let v=b-M*w*.41;f([_-w*1.07,v+w*.05],[_-w*.59,v-w*.42],[_-w*.12,v],M?"#c6f8e19c":"#8be1ccac",1.4)}else if(d==="freeze"){r.globalAlpha=y*.85;for(let M=0;M<5;M++){let v=fm*M/5+.31;h([_+Bl(v)*w*1.2,b+Gn(v)*w*1.2],[_+Bl(v)*w*1.49,b+Gn(v)*w*1.49],"#d1ffff",1.7)}r.beginPath(),r.arc(_,b,w*1.04,-1.97,-.44),r.strokeStyle="#a3fff1",r.lineWidth=1.6,r.stroke(),r.globalAlpha=1}else if(d==="tracks"){let M=Math.sign(g),v=Math.abs(w);for(let S=0;S<2;S++)f([_+M*v*(.84+S*.3),b+v*(.19+S*.22)],[_+M*v*.54,b+v*.14],[_+M*v*.22,b],"#fff0c4bf",1.5)}else if(d==="cage"){r.globalAlpha=y;for(let M=0;M<2;M++)r.beginPath(),r.ellipse(_,b+(.21-M*.62)*w,w*(.87+M*.05),w*.17,0,0,fm),r.strokeStyle=M?"#dbadecd4":"#a58aeebd",r.lineWidth=M?1.4:2,r.stroke();for(let M of[-1,1])f([_+M*w*.86,b+w*.18],[_+M*w*1.06,b-w*.09],[_+M*w*.91,b-w*.41],"#b991e8b3",1.2);r.globalAlpha=1}else if(d==="fragment"){r.fillStyle="#ffda88",r.strokeStyle="#a572a1",r.lineWidth=1;for(let M=0;M<(i?5:13);M++){let v=M*2.4+.53,S=(.28+y*(1.2+M%3*.28))*w,T=_+Bl(v)*S,A=b+Gn(v)*S+y*y*w*.47,C=w*(.056+M%3*.017)*(1-.34*y);r.beginPath(),r.moveTo(T+Bl(v)*C*2,A+Gn(v)*C*2),r.lineTo(T-Gn(v)*C,A+Bl(v)*C),r.lineTo(T+Gn(v)*C,A-Bl(v)*C),r.closePath(),r.fill(),r.stroke()}}}if(["yard","practice","rain","home"].includes(e)&&x8(n,t,e==="rain",i),!i&&t<.2){let u=1-Ht(t,0,.2),d=u*(a+100)-100;r.fillStyle="#151125",r.beginPath(),r.moveTo(0,0),r.lineTo(d+69,0),r.lineTo(d,o),r.lineTo(0,o),r.fill(),h([d+69,0],[d,o],"#e6c5a1",2)}r.restore()}function dm(n,e,t,i,s){let r=s?e==="fall"?1.8:e==="steal"?1.87:2.17:Math.max(0,t),a=Ht(r,.1,3.65),o=[],l=[],c=(M,v,S,T,A=0,C=0,I=1,k={},L)=>n.draw("comic"+M,v,S,T,A,{t:r,...k},I,C,L);function h(M,v=0,S=0){return M&&(M.rotation.x=v,M.rotation.z=S,l.push(M)),M}let f=(M,v,S,T,A={},C=0)=>c(M,M?"yuki":"preston",v,S,T,C,1,{power:i>1,armor:Math.max(0,Math.min(3,i-1)),...A});function u(M,v,S,T=0,{y:A=0,move:C=.1,phase:I=r*10+M,pitch:k=0,roll:L=0,scale:D=1}={}){return h(c(2+M,M?"taco":"shuki",v,S,T,A,D,{move:C,run:I}),k,L)}let d=(M,v,S=1)=>c(5,"gate",M,v,0,0,S,{},12409343),p=(M,v,S,T={},A=.09)=>c(6,"king",M,v,-.16,A,S,{wind:.42,boss:!0,...T});function x(M,v,S,T=r,A=1.06){let C=.61+.024*Gn(T*1.6);return c(7,"ball",M,v,T*1.7,S-A*C,A,{t:T})}let m=(M,v,S,T,A=5430508,C=.65)=>c(16+M,"paw",v,S,T,.045,C,{},A),g=8.2,y=.29,_=.74,b=0,w=0;switch(n.start(),e){case"crypt":case"orbit":case"chains":case"drift":{let M=i===7,v=e==="chains",S=Ht(r,.08,1.6);if(g=Dt(15,10.8,a),y=M?.44:.32,b=M?.46:-.4,_=1.32,d(0,-2.7,1.24+.08*Gn(r*3)),v)p(.14,.12,1.21,{phase:!0,attack:Ht(r,1,1.54)});else{let T=M?.64+.47*Gn(r*1.74):0;h(f(0,-1.44,.34,.39,{move:.54,run:S*8,cast:M?.32:0},T),.17,-.18),h(f(1,1.18,.43,-.37,{move:.4,run:S*8+2,cast:M?0:.4},T*.66),.05,.14)}break}case"yard":{g=Dt(13.15,11.64,a),b=Dt(-.48,.04,a),w=-1.06,_=1,y=.36,f(0,-1.42,-.36,.87,{attack:(.25+r*.46)%1,kind:"cross"}),f(1,1.26,-.41,-.81,{attack:(.67+r*.46)%1,kind:"kick"});let M=Ht(r,.55,2.22),v=r%3.72,S=pr(v,.93,.66);u(0,-2.7+.46*M,.96,.94,{move:.22,pitch:.12+.06*Gn(r*4.1)}),u(1,3.11-.62*Ht(v,.94,1.64),1.19,-1.04,{y:S*.44,move:.36+S*.54,pitch:-S*.18}),x(1.82,1.28,.24+.14*(1-Ht(r,.1,1.04)));break}case"practice":{g=7.46,b=-.12+.2*a,w=-.08,_=.63,y=.25;let M=Ht(r,.28,.88),v=pr(r,.85,.81);f(0,-1.31+M*.27,-.2,.96,{attack:(r*.63+.2)%1,kind:"cross"}),f(1,1.16,-.34,-1,{attack:(r*.63+.61)%1,kind:"kick"}),u(0,-2.57,.93,.91,{move:.12,pitch:.16+.07*Gn(r*4.2)}),u(1,2.64-v*.28,1.15,-.65,{y:.42*v,move:.22+v*.65,pitch:-.17*v}),x(1.89,1.19,.23);break}case"rain":{let v=Math.min(r,.91),S=Ht(v,0,.91),T=Dt(.94,-.06,S),A=.35+1.56*S+.31*Gn(um*S);g=Dt(8.85,7.38,Ht(r,.3,1.93)),b=Dt(.29,-.04,a),_=1.02,w=-.11,y=.25,f(0,-2.05,-.53,.76,{kind:"jab",attack:.14*(1-S)}),f(1,1.98,-.6,-.72,{kind:"cross",attack:.22*(1-S)}),u(0,-1.07,.62,.71,{move:.12,pitch:Dt(.22,-.34,S),roll:-.08*S});let C=pr(r,.49,.76);u(1,1.37-.52*Ht(r,.52,1.19),.88,-.86,{y:.58*C,move:.14+.7*C,pitch:-.32*C,roll:.06*S}),x(T,.27,A,v,1.14),r>=.91&&o.push(["freeze",T,.27,A,.27,Ht(r,.91,1.13)]);break}case"steal":{let M=Ht(r,.42,2.31),v=Ht(r,1.7,3.49);g=Dt(10.56,9.6,a),b=.22+.36*a,_=1.31,y=.3,w=-.4,d(1.47,-1.95,1.31),p(2.02,-.88,1.02,{wind:.34+.28*M});for(let S=0;S<2;S++){let T=Dt(S?-.25:-2.24,S?1.81:.58,v),A=Dt(S?.95:.7,-1.15,v),C=(S?.54:.76)*M+.32*v+.055*M*Gn(r*3+S);u(S,T,A,S?-.55:.48,{y:C,move:S?.45:.14,pitch:S?-.22:.11,roll:(S?.09:-.07)*M}),M>.02&&o.push(["cage",T,A,C+.4,.72,M*(1-v*.26)])}break}case"jump":{let M=Ht(r,.4,2.51),v=Ht(r,.76,2.91);d(.55,-2.4,1.39),g=Dt(9.84,8.33,a),b=.05+.4*a,_=1.13,y=.36,w=-1.02,f(0,Dt(-1.85,.16,M),Dt(1.36,-1.77,M),2.62,{move:1-M*.81,run:r*12,kind:"cross"},.38*pr(r,1.41,1.04)),f(1,Dt(1.85,.93,v),Dt(1.54,-1.82,v),-2.89,{move:1-v*.81,run:r*13+.78,kind:"kick"},.53*pr(r,1.73,1.01));break}case"sniff":{let M=Ht(r,.14,2.84),v=pr(r,.99,.76),S=Dt(.37,-1.21,M),T=Dt(.3,-.26,M);g=Dt(6.69,6.14,a),b=Dt(.11,-.56,a),_=.43,y=.31,d(-2.35,-1.39,.79);for(let A=0;A<4;A++)m(A,1.63-A*.64,.66-A*.15,-1.6,5627116,.5);u(0,S,T,-1.79+.11*Gn(r*3),{move:.3,pitch:.27+.085*Gn(r*5.75),roll:-.05,scale:1.11}),u(1,1.78-.6*Ht(r,.97,1.79),.97,-1.23,{y:.53*v,move:.26+.68*v,pitch:-.29*v,scale:1.08}),o.push(["scent",S-.47,T-.03,.42,.41]),v>.13&&o.push(["tracks",1.59,.93,.25,.49]);break}case"city":{g=Dt(12.66,10.81,a),b=Dt(-.6,.04,a),_=.89,w=-.92,y=.24;let M=Ht(r,.12,1.29);f(0,-1.95+.46*M,-.11,.61,{run:r*8,move:.42*(1-M)}),f(1,1.06,-.56,-.59,{cast:.14+.14*Ht(r,1,2.1)});for(let v=0;v<3;v++)m(v,-.65+v*.68,.91-v*.28,.86,5695218,.57);break}case"mech":{let M=Ht(r,.18,1.4);g=Dt(9.52,8.3,a),b=-.28,_=1.1,w=-.22,y=.25,f(0,-1.27,.06,.23,{mech:!0,attack:.1+.31*M,kind:"cross"}),f(1,1.55,-.57,-.55,{cast:.22*(1-M)});break}case"magic":{let M=Ht(r,.22,1.26);g=7.65,b=.31+.16*a,w=-.1,_=.88,y=.27,f(0,-1.62,-.57,.67,{kind:"cross",attack:.13}),f(1,1.28,.18,-.46,{cast:.1+.78*M}),c(12,"link",-.13,.41,-.04,.32,.34+.77*M,{},13462015);break}case"guard":case"bait":case"fall":{let M=e==="fall",v=M?Ht(r,.46,1.56):0,S=e==="bait",T=S?Ht(r,.26,1.45):0;g=M?9.87:S?9.36:10.05,b=S?-.25:.14,_=S?1.4:1.26,w=-.44,y=S?.31:.26,d(1.62,-2.08,1.35-.51*v),(!M||v<.999)&&p(1.74+.17*v,-1.23-.46*v,1.07*(1-v*.98),{wind:.52,hit:M?pr(r,.44,.41):0},.08+.83*v);for(let A=0;A<2;A++){let C=A?Dt(.28,-.15,T)-.09*v:-1.88-.23*v,I=.22*(1-v)+(A?.26*pr(r,.72,.76):0);u(A,C,A?.64:.3,A?-1.08:.7,{y:I,move:A?.36:.11,pitch:A?.22*T:.15+.065*Gn(r*3),roll:A?.06:-.05,scale:1}),v<.99&&o.push(["cage",C,A?.64:.3,I+.42,.74,1-v])}if(S||M){(!M||v<.99)&&c(14,"crystal",-.89,.18,0,-.09,.54*(1-v*.92),{},14921593);let A=M?Ht(r,.39,1.67):T;x(M?Dt(-.81,-.07,A):Dt(-.13,-.81,A),.63,M?.37+.84*pr(r,.42,1.02):.24+.16*A,M?r:Math.min(r,1.45),.95),M&&r>.39&&r<2.03&&o.push(["fragment",-.86,.23,.61,1.19,A])}break}case"reunion":case"home":{let M=e==="home",v=Ht(r,.15,1.73),S=pr(r,.81,.72);g=M?11.94:7.69,b=-.12+.11*a,_=M?.73:.65,w=M?-.89:.04,y=M?.29:.26,h(f(0,-1.42,-.24,.34,{kind:"jab",attack:.14,cast:.15}),.12*v,-.035*v),h(f(1,1.18,-.36,-.33,{kind:"cross",attack:.18,cast:.17}),.14*v,.062*v),u(0,Dt(-2.03,-1.38,v),Dt(1.12,.49,v),.49,{move:.47*(1-v)+.09,pitch:.13-.23*v,roll:.06,scale:1.09}),u(1,Dt(2.53,1.47,v),Dt(1.08,.54,v),-.56,{y:.48*S,move:.45*(1-v)+.13,pitch:-.23*S,roll:.06*v,scale:1.08}),x(M?.11:-.22,1.27,.23,0);break}}g*=Math.max(.88,n.w/n.h/1.78),n.camera(b,w,g,y,_),n.map&&(n.level.focus(n,{t:r,link:{x:0,z:-2.7},things:[],enemies:[],plates:[],players:[],blocks:[]},b,w),!s&&t<.56&&(n.kick=0)),n.end(r),n.map&&!s&&t<.56&&n.tunnel(1-t/.56);for(let M of l)M.rotation.x=0,M.rotation.z=0;v8(n,e,r,s,o)}var Ca=document.querySelector("#ui"),Pv=document.querySelector("#tools"),Dv="riftkin.v1",Zu=!0,rt={rare:0,wins:0,best:0,music:70,fx:80,ambience:25,voices:85,mute:!1,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches};try{Object.assign(rt,JSON.parse(localStorage.getItem(Dv)||"{}"))}catch{Zu=!1}function qu(){try{localStorage.setItem(Dv,JSON.stringify(rt))}catch{Zu=!1}}var Qe,me,Nt="",Aa=[],Wi=0,Ch=null,$t=!1,Hu=!1,wi=["keys","keys"],Rh=null,mi=0,Io=0,Ta=0,Wu=0,Iv=0,$u=!1,Xu=0,y8="",Nv="home",kv=!1;function Ku(n){Nv=n}function xm(n){let e=b2(n,rt.mute?0:rt.voices/100,Nt);wv(document.hidden||!["play","comic"].includes(Nt)),Sv(rt.mute?0:rt.fx/100*(.4+.6*e),rt.mute?0:rt.ambience/100*e);let t=me?.b&&Nt!=="comic",i=t&&me.active&&!me.clear,s=Nt==="win"?"win":t?i?me.boss?"boss":"combat":"explore":"home";if(cv({dt:n,mode:s,biome:me?.b||0,volume:rt.mute||document.hidden?0:rt.music/100*e,paused:!["title","play","comic"].includes(Nt),threat:i?Math.min(1,me.enemies.length*.085+(me.boss?.58:0)):0}),Nt==="play"){let r=[];if(me.b){let a={x:Qe.cx,z:Qe.cz};for(let o of me.nav.sites){let l=Math.hypot(o.x-a.x,o.z-a.z);l<22&&r.push({kind:{vault:"vault",boss:"tower",trail:"dog"}[o.role]||(me.b===1?o.variant===2?"mill":"shrine":me.b===2?"market":me.b===3?"lava":me.b===5?"crypt":me.b===6?"vent":"tower"),pan:Nn((o.x-a.x)/12,-1,1),gain:1-l/22})}me.link&&r.push({kind:"portal",pan:Nn((me.link.x-a.x)/10,-1,1),gain:.84}),r.push({kind:me.b===3?"lava":me.b===5?"crypt":me.b===6?"vent":"water",pan:.4,gain:Nn(1-me.nav.sample(a.x,a.z)/6,0,1)})}Cv({t:me.t,biome:me.b,combat:!!i,boss:me.boss,reduce:rt.reduce,landmarks:r,players:me.players.map(a=>({...a,pan:Nn((a.x-Qe.cx)/9,-1,1),dash:a.dodging>0}))})}}function Ju(){kv||(kv=!0,bv(),lv(),y2())}function Yu(){Qe&&(Qe.reduce=rt.reduce),qu(),xm(.12)}function vm(){rt.mute=!rt.mute,Yu(),Ju(),Uv(),Nt==="settings"&&Ph(Wi)}function ym(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>{}):document.documentElement.webkitRequestFullscreen?.()}addEventListener("pointerdown",Ju);addEventListener("keydown",n=>{Ju(),n.code==="Tab"&&n.preventDefault(),n.code==="KeyF"&&!n.repeat&&!n.metaKey&&!n.ctrlKey&&ym()});function Uv(){let n=(t,i)=>`<button title="${t}" aria-label="${t}" tabindex="-1"><svg viewBox="0 0 24 24"><path d="${i}"/></svg></button>`;Pv.innerHTML=(Nt==="play"?n("Pause \xB7 Esc","M8 5v14M16 5v14"):"")+n(rt.mute?"Unmute \xB7 M":"Mute \xB7 M","M3 9h4l5-5v16l-5-5H3z "+(rt.mute?"M16 9l6 6m0-6l-6 6":"M16 8q4 4 0 8M19 4q7 8 0 16"))+n("Fullscreen \xB7 F","M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6");let e=Pv.children;e[e.length-1].onclick=ym,e[e.length-2].onclick=vm,e.length===3&&(e[0].onclick=Pa);for(let t of e)t.onmousedown=i=>i.preventDefault()}function Gl(n,e=""){Fa.reset(),(Nt==="comic"||n==="comic"||["title","fail","win"].includes(n))&&Fo(n==="title"||n==="fail"||n==="win"),["power","draft","gear","relic"].includes(n)&&Fo(),Nt=n,Ta=0,Aa=[],Ch=null,Wu=0,Wi=0,Ca.innerHTML=e,y8="",qe.clear(),document.body.dataset.menu=!["play","comic","title"].includes(Nt),document.body.dataset.active=Nt==="play",Uv()}function Eh(n,e=!1){if(!Aa.length)return;n=(n+Aa.length)%Aa.length,Wi!==n&&!e&&dr("select"),Wi=n;let t=Ca.querySelectorAll("[data-choice]");t.forEach((i,s)=>i.classList.toggle("selected",n===s)),t[n]&&t[n].scrollIntoView({block:"nearest"})}function pm(n=Wi,e=1){Aa[n]&&(Ju(),dr("accept"),Aa[n][1](e))}function _m(n,e,t=0){Aa=n,Ch=e,Ca.querySelectorAll("[data-choice]").forEach((i,s)=>{i.onpointermove=()=>{Wi!==s&&Eh(s)},i.onmousedown=r=>r.preventDefault(),i.onclick=r=>{let a=i.querySelector("em");pm(s,a&&a.textContent.includes("\u2039")&&r.target===a&&r.clientX<a.getBoundingClientRect().x+a.offsetWidth/2?-1:1)}}),Eh(t,!0)}function Fv(n){return'<div class="options">'+n.map(([e,,t],i)=>`<button data-choice="${i}" class="option" tabindex="-1">${e}${t?`<em>${t}</em>`:""}</button>`).join("")+"</div>"}function qi(n,e,t,i,s,r=null,a=0,o=!1){Gl(n,`<section class="scrim"><div class="panel ${o?"wide":""}"><small>${e}</small><h2>${t}</h2>${i}${Fv(s)}</div></section>`),_m(s,r,a)}function Ra(){me=null,Po(-1),Ku("home");let n=[["Solo run",()=>Ea(!1),"1P"],["Local co-op",()=>Ea(!0),"2P"],["Field guide",()=>Ih(!1),"Controls + loot"],["Settings",()=>Ph(),"Sound + display"]];Gl("title",`<section class="cover"><div class="logo"><h1>RIFT<i>KIN</i></h1><b>The corgi chase</b></div>${Fv(n)}<div class="foot">${rt.rare||rt.wins?rt.rare+" / 5 relics   \xB7   "+rt.wins+" rescues":"\u2191 \u2193 &nbsp; Choose &nbsp; &nbsp; <kbd>Enter</kbd> &nbsp; Select"}</div></section>`),_m(n,null)}var zv="";function Ov(){return qe.devices().map(n=>n.id+n.label).join("|")}function Ea(n,e=0,t=!1){zv=Ov(),$t=n;let i=qe.devices();Nt!=="lobby"&&Nt!=="assign"&&!t&&(wi=$t?i.length>2?[i[1].id,i[2].id]:["keys",i[1]?.id||"keys"]:[i[1]?.id||"keys","keys"]);function s(l,c){let h=qe.devices(),f=h.findIndex(d=>d.id===wi[l]),u=h[(f+c+h.length)%h.length].id;u!=="keys"&&wi[1-l]===u&&(wi[1-l]=wi[l]),wi[l]=u,Ea($t,l+1,t)}function r(l){let c=i.find(h=>h.id===wi[l])?.label||"Reconnect";return c==="Keyboard"?l===1&&wi[0]==="keys"?"Arrows + , . /":"WASD + J K L":c}let a=[[t?"Apply & resume":"Start adventure",()=>{if(wi.slice(0,$t?2:1).some(l=>!qe.devices().find(c=>c.id===l)))return Ea($t,1,t);qe.assign(wi[0],$t?wi[1]:null),t?ls():wm()},"\u25B6"],[$t?"P1 \u2022 Preston":"P1 \u2022 Both heroes",l=>s(0,l),"\u2039 "+r(0)+" \u203A"]];$t&&a.push(["P2 \u2022 Yuki",l=>s(1,l),"\u2039 "+r(1)+" \u203A"]),t||a.push(["Difficulty",()=>{Hu=!Hu,Ea($t,a.length-2)},Hu?"\u2039 Tempest \u203A":"\u2039 Adventure \u203A"]);let o=t?Pa:Ra;a.push(["Back",o]),qi(t?"assign":"lobby","Controller setup",$t?"Local co-op":"Solo run",`<p>${$t?"Share the keyboard or choose a controller for each sibling.":"Keyboard or mouse \u2022 Click to travel, hold right to punch. Q kick, Space dodge, E power, R special, Shift swap."} Press any pad button to connect. Use \u2190 \u2192 to change a slot.</p>`,a,o,e)}function Ih(n){let e=n?Pa:Ra,i="<table><tr><th>Action</th><th>Keys 1</th><th>Keys 2</th><th>Xbox / PS5</th></tr>"+[["Move","WASD","Arrows","Left stick / D-pad"],["Punch","J",",  /  Num 1","X / Square"],["Kick","K",".  /  Num 2","Y / Triangle"],["Dodge","L","/  /  Num 3","A / Cross"],["Laser \u2022 Portal","U",";  /  Num 4","B / Circle"],["Mech \u2022 Starburst","I","'  /  Num 5","RB / R1"],["Swap solo","O","\u2014","LB / L1"],["Pause \u2022 Skip","Esc \u2022 Tab","\u2014","Start \u2022 Select"]].map(s=>"<tr>"+s.map(r=>"<td>"+r+"</td>").join("")+"</tr>").join("")+"</table>";qi("guide","Field guide","Controls",i+"<p>Solo mouse \u2022 Left travel, right punch, Q kick, Space dodge, E power, R special, Shift swap. WASD overrides travel.</p><p>Punch twice, kick to launch, then kick to slam or punch for a flurry. Dodge on the gold diamond, then strike to counter. Evade red. Stand close to revive. G or View / Create opens the map.</p>",[["Combo dojo",()=>_8(n)],["Enemy atlas",()=>Bv(n)],["Powers & relics",()=>b8(n)],["Back",e]],e,0,!0)}function Bv(n,e){let t=[1,7,2,3,5,6,4],i=[["Sidestep a leap. At close range, dodge a gold diamond and strike back.","Its three flame bursts form a wall. Slip through the gaps or dash across."],["A skate leaves ice for 3.3 seconds. Dodge across or shatter it with a slam.","Stay in the clear centre of its frost ring or dodge past the outer teeth."],["Move diagonally when it adds a second beam across the first.","Bait the plow into a barricade. Attack during its one-second recovery."],["Leave the coals quickly. Two kicks and a punch put them out.","Stand between the three plumes. Stay clear of any tanks they might hit."],["A hook drags you onto spikes. Dodge out before the grate fires.","Kick the shield before it arms the grates. Punches from the front glance off."],["Watch for a bend at a blue jet. The turn hits along both lanes.","Ride a jet or dodge away from the gravity pull before the ring erupts."],["Ink delays your laser or portal recharge. Step out or clear it with Tidebreak.","Escape both marks. Turn around to catch it as it reappears behind you."]];e==null&&(e=Math.max(0,t.indexOf(n?me.active?.snow?7:me.b:1)));let s=t[e],r=()=>Ih(n),a='<div class="catalog">'+cd[s].map((o,l)=>'<article><div style="background-position:'+e*100/6+"% "+l*100+'%"></div><small>'+(l?"Elite":"Roamer")+"</small><h3>"+Xm[o]+"</h3><p>"+i[e][l]+"</p></article>").join("")+"</div>";qi("guide","Enemy atlas   /   "+(e+1)+" of 7",s===7?"Snowbell Shrine":Zr[s],a,[["Change area",o=>Bv(n,(e+o+7)%7),"\u2039 "+(e+1)+" / 7 \u203A"],["Back",r]],r,0,!0)}function _8(n){let e=()=>Ih(n),i="<p>Tap each move in order. You have a moment between strikes. Kicks break shields.</p><table>"+[["Punch \u2022 Punch \u2022 Kick","Launch a foe. Kick again to slam or punch to flurry."],["Punch \u2022 Kick \u2022 Punch","Gale Step \u2022 surge through the pack and stun a line."],["Kick \u2022 Kick \u2022 Punch","Tidebreak \u2022 turn shots back and blast away ice, ink and coals."],["Perfect dodge \u2022 Strike","Dodge a full gold diamond and hit back to clear the area. Evade red."],["Mech \u2022 Punch \u2022 Punch \u2022 Kick","Charge Rail Driver. Fire your laser within 1.9 s for three piercing beams."]].map(([s,r])=>"<tr><td>"+s+"</td><td>"+r+"</td></tr>").join("")+"</table><p>After Overcurrent, collect the Dynamo Mantle. With a full meter, use Preston\u2019s special to pilot the mech for 11 seconds. Armor halves damage. Punches and kicks hit all around. Swapping ends the ride.</p>";qi("guide","Field guide","Combo dojo",i,[["Back",e]],e,0,!0)}function b8(n){let e=()=>Ih(n),t="<p>After the first battle, cast as Yuki, then fire as Preston within nine seconds. Reverse the order to detonate a laser mark within five seconds. In solo, swap between those steps. In dog vaults, open a portal beside each dark diamond before firing.</p><p>Defeat the second boss to unlock specials. Strike to fill the gold bar. Preston pilots a mech for 11 seconds. Yuki clears shots, blasts enemies and heals the team.</p>";t+="<table>"+nc.map(([i,s],r)=>`<tr><td>${r<rt.rare?i:"Locked"}</td><td>${r<rt.rare?s:"Follow a glowing paw and open a dog vault."}</td></tr>`).join("")+"</table>",n&&(t+='<div class="info">This run &nbsp; '+(me.discs?"Sun disc \xD7"+me.discs+" \u2022 ":"")+[...Ed.slice(1,me.armor+1).map(i=>i[0]),...me.build.map(i=>Ba[i][0])].join(" \u2022 ")+"</div>"),qi("guide","Field guide","Rift gear",t,[["Back",e]],e,0,!0)}function Ph(n=0){let e=me?Pa:Ra;function t(i,s,r){rt[i]=rt[i]===100&&r>0?0:rt[i]===0&&r<0?100:Nn(rt[i]+r*10,0,100),Yu(),Ph(s)}qi("settings","Preferences","Settings","<p>Use \u2190 \u2192 to adjust levels. M toggles sound. F toggles fullscreen.</p>",[["Music",i=>t("music",0,i),"\u2039 "+rt.music+"% \u203A"],["Effects",i=>t("fx",1,i),"\u2039 "+rt.fx+"% \u203A"],["Ambience",i=>t("ambience",2,i),"\u2039 "+rt.ambience+"% \u203A"],["Voices",i=>t("voices",3,i),"\u2039 "+rt.voices+"% \u203A"],["Sound",vm,rt.mute?"Muted":"On"],["Reduce motion",()=>{rt.reduce=!rt.reduce,Yu(),Ph(5)},rt.reduce?"On":"Off"],["Fullscreen",ym],["Back",e]],e,n)}function Pa(){if(me){if(qe.lost())return bm();qi("pause",Zr[me.b]+"  /  "+me.name,"Paused",`<p>${qe.owner(0)}${$t?" &nbsp; + &nbsp; "+qe.owner(1):""} &nbsp; \u2022 &nbsp; ${Mm(me.time)}</p>`,[["Resume",ls],["Field guide",()=>Ih(!0),"Controls + gear"],["Controllers",()=>Ea($t,0,!0)],["Settings",()=>Ph()],["Restart run",()=>Lv(!1)],["Title screen",()=>Lv(!0)]],ls)}}function Lv(n){qi("confirm","Leave this run?",n?"Return to title":"Restart run","<p>Run upgrades will reset. You keep the rare relics found in dog vaults.</p>",[["Keep playing",ls],[n?"Return to title":"Restart",n?Ra:()=>wm(!0)]],Pa)}function bm(){qi("lost","Input paused","Controller lost","<p>Reconnect the controller and press a button, or choose another device. Your run is safe.</p>",[["Resume",()=>{qe.lost()||ls()}],["Change controllers",()=>Ea($t,0,!0)],["Return to title",Ra]])}function Mm(n){return Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")}function M8(){return`<div class="info">${Mm(me.time)} &nbsp; \u2022 &nbsp; ${me.kills} foes &nbsp; \u2022 &nbsp; ${me.links} links &nbsp; \u2022 &nbsp; ${me.chests} vaults</div>`}var mm=-2,gm=-2;function S8(n,e){if(n==="voice"){Kh(e.id,e.priority);return}if(n==="hit"&&me.t>gm&&e.creature&&(gm=me.t+.89+.99*Math.random(),dr("grunt",Nn((e.x-Qe.cx)/12,-1,1),{...e,strength:.75,distance:Math.hypot(e.x-Qe.cx,e.z-Qe.cz)})),n==="hit"&&me.t-mm<.052){Qe.signal(n,e);return}n==="hit"&&(mm=me.t);let t={super:"team2",link:"team",mech:"mechup",portal:"portal",laser:"laser",counterSuccess:"counter"}[n];if(t&&Kh(t,t==="team2"?3:1),n==="room"){$u=!0,Rh=null;return}if(n==="notice"){Rh={...e,until:me.t+e.dur};return}if(n==="save"){qu();return}Qe.signal(n,e);let i=n==="wild"?e.kind:{lift:"uppercut",drop:"slam",ricochet:"mechHit",super:"howl"}[n]||(n==="swing"?e.m?"mechHit":["kick","spin"].includes(e.kind)?e.kind:e.kind==="cross"?"cross":"punch":n==="hit"&&e.crit?"crit":n);["beam","ring"].includes(i)||dr(i,Nn((e.x-Qe.cx)/12,-1,1),{...e,distance:Math.hypot(e.x-Qe.cx,e.z-Qe.cz)})}function Sm(){$u=!1,Qe.sceneFor(me.b,me.r,me.seed,me.b?me.nav:null),Po(me.b),Ku(me.b?me.boss?"rift":"chase":"home"),me.boss&&dr("boss")}function wm(n=!1){if(!Qe)try{Qe=new Nu}catch(e){console.error(e),qi("error","Graphics","WebGL 2 required","<p>Open this game with hardware acceleration in a current desktop browser.</p>",[["Back",Ra]]);return}Fo(!0),gm=mm=-2,Qe.reduce=rt.reduce,me=new t0($t,Number(new URLSearchParams(location.search).get("seed"))||Math.floor(Math.random()*2147483647),rt,S8,Hu),Sm(),n?(me.room(1,0),ls()):Qu(0)}function ls(){if(qe.lost())return bm();$u&&Sm(),Qe.step(me,0),Xu=0,Gl("play",'<section class="hud"></section>'),me.mode="play",Fa.update(me,Qe,qe.soloKeys()&&!$t),Hv(!0)}function Qu(n,e=0){mi=n,Io=e;let[t,i,s,r]=Ah[mi][e],a=t==="home"?0:t==="sniff"||t==="city"?2:t==="mech"||t==="magic"?3:t==="guard"||t==="bait"?4:me.b;n>=6&&(a=n-1),(!Io||t==="home")&&Qe.sceneFor(a,0,me.seed,a>=5?$h(a,me.seed):null),Po(a),Ku(mi===5||mi<2?"home":"chase"),["sniff","yard","reunion","guard"].includes(t)&&dr("bark"),["jump","steal","fall"].includes(t)&&dr("gate"),Gl("comic",`<section class="comic"><div class="cap">${r}</div><div class="speech"><h3>${i}</h3><p>${s}</p></div><div class="next"><button>Next &nbsp; \u203A</button><button>Skip &nbsp; \xB7 &nbsp; Tab</button></div></section>`),Kh(t,5,!0),Ca.querySelector(".next").children[0].onclick=()=>ju(!1),Ca.querySelector(".next").children[1].onclick=()=>ju(!0)}function ju(n){if(!n&&Io<Ah[mi].length-1){Qu(mi,Io+1);return}if(mi===5){Gv(!0);return}me.room(mi>=6?mi-1:mi,0),ls()}function Gv(n){n||(rt.lost=!0,qu()),n&&(rt.wins++,rt.best=rt.best?Math.min(rt.best,Math.ceil(me.time)):Math.ceil(me.time),qu()),Po(-1),Ku("home"),dr(n?"win":"fail"),qi(n?"win":"fail",n?"Monroe, Washington":Zr[me.b]+" \u2022 "+me.name,n?"Both pups home!":"Rift closed",M8()+`<p>${n?"Shuki and Taco are safe. Best rescue time "+Mm(rt.best)+".":"The pack needs you. Dodge through red marks and focus the crystal nests first."} ${rt.rare} of 5 rare relics ${Zu?"saved":"held this session"}.</p>`,[[n?"New run":"Retry run",()=>wm(!0),"Fresh route"],["Title screen",Ra]])}var w8=["M10 27 6 13 11 9 16 18 14 6 21 5 24 17 23 4 30 5 31 18 33 8 39 11 38 28 31 41 15 41Z M15 24 31 20 31 26 23 29","M27 4 39 12 31 30 42 36 39 43 7 38 5 30 17 27Z M18 27 28 30","M5 11 17 11 27 23 17 37 5 37 15 23Z M24 11 35 11 45 23 35 37 24 37 34 23Z","M5 14H43V40H5Z M16 14V8H32V14 M21 19H27V24H32V30H27V35H21V30H16V24H21Z","M27 3 6 27 20 27 17 45 42 17 28 17 36 3Z","M24 2 29 17 44 10 35 24 45 37 29 32 24 46 19 31 3 37 12 24 4 11 19 17Z","M24 42 5 22 5 12 12 6 19 7 24 14 30 7 37 6 43 12 43 22Z M10 22H18L22 16 26 29 30 22H38","M12 4 22 14 29 2 31 17 46 17 34 26 42 41 26 34 18 46 16 31 3 31 12 22 4 12 17 17Z","M24 2 43 23 24 46 5 23Z M5 23H43 M24 2 16 23 24 46 32 23Z","M15 5 42 5 35 15 9 15Z M10 19 37 19 30 29 4 29Z M5 33 32 33 25 43 1 43Z","M24 3 43 10 40 28 34 37 24 45 14 37 8 28 5 10Z M24 9V38L34 27 36 14Z","M24 2 43 13 43 35 24 46 5 35 5 13Z M24 11 35 18 35 30 24 37 13 30 13 18Z"];function T8(n){return'<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true"><path d="'+w8[n]+'"/></svg>'}function Vv(){let n=me.mode;if(n==="story")return Qu({3:6,5:7,6:4}[me.b]||me.b+1);if(n==="fail")return Gv(!1);if(n==="power"){let e=qe.label(0,"power"),t=qe.label($t?1:0,"power");return qi(n,"Power unlocked","Rift link",`<p><strong>Yuki</strong> opens a portal with ${t}. <strong>Preston</strong> fires his new laser gauntlet with ${e}. The portal splits the beam across enemies. Collect two \u25C6 seals to challenge the guardian. Open the map with G or View / Create.</p><div class="info">${$t?"P2 portal \u2192 P1 laser":"Swap with "+qe.label(0,"swap")+(qe.soloKeys()?" or Shift":"")+" between casts."} &nbsp; \u2022 &nbsp; 9 second window</div>`,[["Choose upgrade",()=>{me.draft(),Vv()}]])}if(n==="draft"){let e=me.choices.map((t,i)=>`<button class="card" data-choice="${i}"><small>${Ba[t][4]}</small>${T8(t)}<h3>${Ba[t][0]}</h3><p>${Ba[t][1]}</p></button>`).join("");return Gl(n,`<section class="scrim"><div class="panel wide"><small>${Zr[me.b]} &nbsp; / &nbsp; Landmark secured</small><h2>Choose your upgrade</h2><div class="cards">${e}</div><p>${$t?"Both siblings gain this upgrade.":"Keep it for this run."} &nbsp; \u2190 \u2192 Choose &nbsp; \u2022 &nbsp; Enter / A / Cross</p></div></section>`),_m(me.choices.map(t=>["",()=>{me.award(t),ls()}]),null)}if(n==="gear"||n==="relic"){let e=n==="gear",[t,i]=e?Ed[me.armor]:nc[rt.rare-1];!e&&me.repeatRelic&&(t="Relic set complete",i="All five relics are active. This chest restores 40 HP.");let s=e&&me.armor===2?"Your special is ready! Use "+qe.label(0,"special")+" for Preston\u2019s mech or "+qe.label($t?1:0,"special")+" for Yuki\u2019s starburst. Karate recharges both.":e&&me.armor===3?"Build Rift Storm with karate and linked beams. At 100%, link again to unleash six storm strikes.":e?"Armor stacks for the rest of this run.":Zu?"Saved for future runs on this browser.":"Browser saving is unavailable. This lasts for this session.";qi(n,e?"Magical armor":"Rare relic  \u2022  "+rt.rare+" / 5",t,`<p>${i}</p><div class="info">${s}</div>`,[["Continue",()=>{me.exitDoors(),ls()}]])}}function Hv(n=!1){!n&&me.t<Xu||(Xu=me.t+.075,w2(Ca.firstChild,me,Rh,Wv))}function Wv(){if(Nt!=="play"||!me.b)return;let n=me.nav.sites.filter(e=>e.discovered&&gi(me.nav,e)).length;Gl("map",`<section class="scrim"><div class="mapbox"><h2>${Zr[me.b]} &nbsp; / &nbsp; ${n} of ${me.nav.sites.length} discovered</h2><div class="row">${me.seals>=2?"\u265B Find the guardian":"\u25C6 Seals "+me.seals+" / 2"} &nbsp; \u2022 &nbsp; \u2715 Breakable passage &nbsp; \u2022 &nbsp; Explore to reveal trails</div><canvas width="1100" height="660"></canvas><button>Return &nbsp; / &nbsp; G</button></div></section>`),Jh(Ca.querySelector("canvas"),me,!0),Ca.querySelector("button").onclick=Ch=ls,dr("select")}function A8(n){if(qe.poll(),Ta+=n,qe.takeMute()&&vm(),Nt==="play"){if(qe.lost())return bm();if(qe.tap("pause"))return Pa();if(me.b&&(qe.tap("map")||qe.tap("skip")))return Wv();if(!me.b&&qe.tap("skip")){Qu(1);return}for(Fa.update(me,Qe,qe.soloKeys()&&!$t),Wu+=n;Wu>=1/60&&(me.tick(.016666666666666666,[Fa.wrap(qe.player(0),me),qe.player(1)])&&qe.end(),Wu-=1/60,me.mode==="play"););$u&&(Sm(),Xu=0),Qe.notice=Rh&&Rh.until>me.t,Qe.step(me,n),Fa.paint(me,Qe),me.mode!=="play"?Vv():Hv();return}if(Nt==="map"&&["ok","back","map","skip","pause"].some(e=>qe.tap(e)))return ls();if(Nt==="comic"){if(document.hidden){Ta-=n;return}dm(Qe,Ah[mi][Io][0],Ta,mi,rt.reduce),qe.tap("skip")||qe.tap("back")?ju(!0):(qe.tap("ok")||Ta>6.7&&(!wd().playing||Ta>9))&&ju(!1)}else{if((Nt==="lobby"||Nt==="assign")&&zv!==Ov()){let i=qe.devices().map(s=>s.id);Nt==="lobby"&&wi[0]==="keys"&&(!$t||wi[1]==="keys")&&(wi=$t?i.length>2?[i[1],i[2]]:["keys",i[1]||"keys"]:[i[1]||"keys","keys"]),Ea($t,Wi,Nt==="assign");return}let e=qe.tap("left")?-1:qe.tap("right")?1:0;qe.tap("back")&&Ch?Ch():Nt==="pause"&&qe.tap("pause")?ls():qe.tap("up")?Eh(Wi-1):qe.tap("down")?Eh(Wi+1):e?["lobby","assign","settings","guide"].includes(Nt)&&Aa[Wi]?.[2]?.includes("\u2039")?pm(Wi,e):Eh(Wi+e):qe.tap("ok")&&pm()}qe.end()}function qv(n){let e=Math.min(.083,Math.max(0,(n-Iv)*.001));Iv=n,xm(e),A8(e),requestAnimationFrame(qv)}addEventListener("resize",()=>{Qe&&(Qe.resize(),me&&(Nt==="comic"||Nt==="win"?dm(Qe,Ah[mi][Io][0],Ta,mi,rt.reduce):Qe.step(me,0)))});addEventListener("blur",()=>{Nt==="play"&&Pa()});document.addEventListener("visibilitychange",()=>{document.hidden&&Nt==="play"&&Pa(),xm(1)});Yu();Ra();requestAnimationFrame(qv);location.hash==="#inspect"&&(window.riftSnapshot=()=>({screen:Nt,cut:mi,panel:Io,cursor:Wi,age:Ta,duo:$t,save:{...rt},track:Nv,playing:hv(),voice:wd(),pointer:Fa.inspect(),camera:Qe?{tx:Qe.tx,tz:Qe.tz,cy:Qe.cy,depth:Qe.map?Qe.depth:0,s:Qe.s,sin:Qe.sin,cos:Qe.cos,w:Qe.w,h:Qe.h}:null,owners:[qe.owner(0),qe.owner(1)],devices:qe.devices(),render:Qe?{...Qe.gl.info.render,...Qe.gl.info.memory,fx:Qe.fx.length}:null,run:me?JSON.parse(JSON.stringify(me,(n,e)=>n==="emit"||n==="nav"||n==="pack"||n==="scheduled"?void 0:e)):null}),window.riftSurvey=()=>{if(!me?.b)return null;let n=me.nav,e=Fh(n);return{floor:e.count,version:e.version,visibleSites:n.sites.filter(t=>t.discovered&&gi(n,t)).map(t=>t.name),heroes:me.players.map(t=>gi(n,t)),bounds:[e.x0,e.z0,e.x1,e.z1],barriers:e.hits.size}},window.riftMotion=()=>{if(!Qe)return null;let n=Qe.kinetics.inspect(),e=i=>({...i,pixel:[Qe.X(i.x,i.z,i.y),Qe.Y(i.z,i.y)]}),t={...n,casings:n.casings.map(e),fragments:n.fragments.map(e)};return{blur:Qe.velocity.inspect(),debris:t,reduced:!!Qe.reduce}},window.riftAtlas=()=>me?.nav?.sites?JSON.parse(JSON.stringify({sites:me.nav.sites,edges:me.nav.edges,walls:me.nav.walls},(n,e)=>n==="pack"||n==="scheduled"?void 0:e)):null,window.riftWaypoint=(n,e)=>({...me.nav.steer(n,e)}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
