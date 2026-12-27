(()=>{var Uc={up:["KeyW"],down:["KeyS"],left:["KeyA"],right:["KeyD"],punch:["KeyJ"],kick:["KeyK"],dodge:["KeyL"],power:["KeyU"],special:["KeyI"],swap:["KeyO"]},g1={punch:["MouseRight"],kick:["KeyQ"],dodge:["Space"],power:["KeyE"],special:["KeyR"],swap:["ShiftLeft","ShiftRight"]},O3=new Set(Object.values(g1).flat()),u1=Object.values(Uc).flat(),x1={up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],punch:["Numpad1","Comma"],kick:["Numpad2","Period"],dodge:["Numpad3","Slash"],power:["Numpad4","Semicolon"],special:["Numpad5","Quote"],swap:["Numpad6","BracketLeft"]},v1={up:["ArrowUp","KeyW"],down:["ArrowDown","KeyS"],left:["ArrowLeft","KeyA"],right:["ArrowRight","KeyD"],ok:["Enter","NumpadEnter","Space"],back:["Escape"],pause:["Escape","KeyP"],map:["KeyG"],skip:["Tab"],mute:["KeyM"],full:["KeyF"]},z3=[{move:"WASD",punch:"J",kick:"K",dodge:"L",power:"U",special:"I",swap:"O"},{move:"Arrows",punch:"Num 1 \xB7 ,",kick:"Num 2 \xB7 .",dodge:"Num 3 \xB7 /",power:"Num 4 \xB7 ;",special:"Num 5 \xB7 '",swap:"Num 6 \xB7 ["}],Hf={punch:2,kick:3,dodge:0,power:1,special:5,swap:4},B3={ok:0,back:1,pause:9,skip:8},ps={up:4096,down:8192,left:16384,right:32768},V3=Object.values(ps).reduce((n,e)=>n|e,0),$o=.2,G3=new Set([...Object.values(Uc).flat(),...Object.values(x1).flat(),...Object.values(v1).flat()]),Ws=new Set,mr=new Set,Fc=new Set,fi=new Map,Gi=[{id:"keys"},null],Ko=!1,Nc=()=>!Ko&&Gi[0]?.id==="keys"&&!Gi[1],y1=n=>Ws.has(n)&&!Fc.has(n),Wf=n=>mr.has(n),qf=(n,e)=>e!==void 0&&(n&1<<e)!==0,H3={x:0,z:0,held:()=>!1,tap:()=>!1};function f1(n){let e=(t,i)=>n[t]?.some(i)||n===Uc&&Nc()&&!!g1[t]?.some(i);return{x:0,z:0,held:t=>e(t,y1),tap:t=>e(t,Wf)}}var _1=[f1(Uc),f1(x1)];function b1(n,e,t){let i=Math.max(1,Math.hypot(e,t));n.x=e/i,n.z=t/i}function d1(){for(let n of _1)b1(n,Number(n.held("right"))-Number(n.held("left")),Number(n.held("down"))-Number(n.held("up")))}function M1(n){return/dualsense|playstation 5|\b0ce6\b|\b0df2\b/i.test(n)?"DualSense":/dualshock|playstation|\b054c\b/i.test(n)?"PlayStation":/xbox|xinput|\b045e\b/i.test(n)?"Xbox":"Gamepad"}function W3(n,e){let t=M1(n.id),i={id:e,index:n.index,fingerprint:n.id,style:t,label:`${t} ${n.index+1}`,buttons:0,blocked:0,pressed:0,stickBlocked:!1,stickDirections:0,navigation:0,navigationPressed:0};return i.player={x:0,z:0,held:s=>qf(i.buttons&~i.blocked,Hf[s]),tap:s=>qf(i.pressed,Hf[s])},i}function q3(n){let e=0;for(let t=0;t<Math.min(n.length,16);t++)n[t]?.pressed&&(e|=1<<t);return e}function Dc(n,e,t){let i=e&t?.42:.6;return n>i?t:0}function S1(n,e,t){let i=q3(e.buttons),s=e.axes[0]||0,r=e.axes[1]||0,a=Math.hypot(s,r);t?(n.blocked=i,n.pressed=0,n.stickBlocked=a>$o,n.navigationPressed=0):(n.blocked&=i,n.pressed|=i&~n.buttons&~n.blocked,a<=$o&&(n.stickBlocked=!1)),n.buttons=i;let o=n.stickDirections;n.stickDirections=n.stickBlocked?0:Dc(-r,o,ps.up)|Dc(r,o,ps.down)|Dc(-s,o,ps.left)|Dc(s,o,ps.right);let l=i&~n.blocked&V3,c=n.stickDirections|l;n.navigationPressed|=c&~n.navigation,n.navigation=c;let h=n.stickBlocked||a<=$o?0:(Math.min(a,1)-$o)/((1-$o)*a),u=+!!(l&ps.right)-+!!(l&ps.left),f=+!!(l&ps.down)-+!!(l&ps.up);b1(n.player,l?u:s*h,l?f:r*h)}function X3(){try{return globalThis.navigator?.getGamepads?.()??[]}catch{return[]}}function Y3(n){let e=new Set,t=[];for(let s of Gi)!s||s.id==="keys"||(s.pad&&fi.get(s.pad.id)===s.pad&&!e.has(s.pad)?e.add(s.pad):(s.pad=null,t.push(s)));let i=(s,r)=>{s.id=r.id,s.pad=r,s.fingerprint=r.fingerprint,e.add(r),S1(r,n[r.index],!0)};for(let s of t){let r=fi.get(s.id);r&&!e.has(r)&&(s.fingerprint==null||s.fingerprint===r.fingerprint)&&i(s,r)}for(let s of t)if(!(s.pad||s.fingerprint==null)){for(let r of fi.values())if(!(e.has(r)||s.fingerprint!==r.fingerprint)){i(s,r);break}}}function Gf(n=!1){let e=X3();for(let[t,i]of fi){let s=e[i.index];(!s?.connected||s.mapping!=="standard"||s.id!==i.fingerprint)&&fi.delete(t)}for(let t of e){if(!t?.connected||t.mapping!=="standard")continue;let i=`pad${t.index}`,s=fi.get(i);s||(s=W3(t,i),fi.set(i,s)),S1(s,t,n||Ko)}Y3(e)}function p1(n){return n===1&&Gi[0]?.id==="keys"?1:0}function m1(n){if(!n)return null;if(n==="keys")return{id:n};let e=fi.get(n);return{id:n,pad:e,fingerprint:e?.fingerprint}}var We={soloKeys:Nc,takeMute(){return mr.delete("KeyM")},classic(){return u1.some(Wf)||u1.some(y1)},mouseStrike(n,e=!1){n&&Nc()?(Ws.add("MouseRight"),mr.add("MouseRight")):(Ws.delete("MouseRight"),e&&mr.delete("MouseRight"))},mouseTap(){return mr.has("MouseRight")},poll(){d1(),Gf()},end(){mr.clear();for(let n of fi.values())n.pressed=0,n.navigationPressed=0},clear(){mr.clear(),Ws.delete("MouseRight");for(let n of Ws)Fc.add(n);d1(),Gf(!0)},assign(n,e=null){Gf(),Gi=[m1(n),n!=="keys"&&e===n?null:m1(e)],We.clear()},devices(){let n=[{id:"keys",label:"Keyboard"}];for(let{id:e,label:t}of fi.values())n.push({id:e,label:t});return n},player(n){let e=Gi[n];return e?.id==="keys"?_1[p1(n)]:e?.pad?.player??H3},tap(n){if(v1[n]?.some(Wf))return!0;let e=ps[n]??0;for(let t of fi.values())if(t.navigationPressed&e||qf(t.pressed,B3[n]))return!0;return!1},lost(){return Gi.some(n=>n&&n.id!=="keys"&&!n.pad)},owner(n){let e=Gi[n];return e?e.id==="keys"?Gi[0]?.id==="keys"&&Gi[1]?.id==="keys"?`Keyboard ${n+1}`:"Keyboard":e.pad?.label??"Controller disconnected":""},label(n,e){let t=Gi[n];return t?t.id==="keys"?z3[p1(n)][e]??"":e==="move"?"Left stick / D-pad":(["DualSense","PlayStation"].includes(t.pad?.style??M1(t.fingerprint))?["Cross","Circle","Square","Triangle","L1","R1"]:["A","B","X","Y","LB","RB"])[Hf[e]]??"":""}},Jo=globalThis.window;Jo?.addEventListener("keydown",n=>{let{code:e,target:t}=n;!G3.has(e)&&!(Nc()&&O3.has(e))||n.metaKey||n.ctrlKey||n.altKey||n.isComposing||t?.isContentEditable||t?.closest?.("input, textarea, select")||["Enter","NumpadEnter","Space"].includes(e)&&t?.closest?.("button, a[href], summary")||(e!=="Tab"&&n.preventDefault(),!(Ko||n.repeat||Ws.has(e))&&(Ws.add(e),mr.add(e)))});Jo?.addEventListener("keyup",({code:n})=>{Ws.delete(n),Fc.delete(n)});Jo?.addEventListener("blur",()=>{Ko=!0,Ws.clear(),Fc.clear(),We.clear()});Jo?.addEventListener("focus",()=>{We.clear(),Ko=!1});Jo?.addEventListener("gamepaddisconnected",({gamepad:n})=>{let e=fi.get(`pad${n.index}`);e?.fingerprint===n.id&&fi.delete(e.id)});function w1(n,e,t){let i=(t-n.h/2)/n.s,s=n.map?n.depth:1/0,r=n.tz+(i*(1+n.sin*n.cy/s)-n.cy*n.cos)/(n.sin+i*n.cos/s);return{x:n.tx+(e-n.w/2)/(n.s*n.factor(r)),z:r}}var ms=(n,e)=>Math.hypot(e.x-n.x,e.z-n.z),Fn=128,Kr=new Int16Array(Fn*Fn),Xf=new Int16Array(Fn*Fn),j3=[1,-1,Fn,-Fn,Fn+1,Fn-1,-Fn+1,-Fn-1];function Z3(n,e,t,i){let s=Math.min(t.x,i.x)-8,r=Math.min(t.z,i.z)-8,a=Math.max(t.x,i.x)+8,o=Math.max(t.z,i.z)+8,l=[];function c(b,A){if(b.x<s-A||b.x>a+A||b.z<r-A||b.z>o+A)return;let T=ms(b,t);l.push({x:b.x,z:b.z,rr:Math.min(A,T)**2})}for(let b of n.blocks)b.hp>0&&b.kind!=="wall"&&c(b,1.1);for(let b of e.level?.scenery??n.nav.scenery??[])c(b,b.r);function h(b,A){if(n.b){if(n.nav.sample(b,A)<.49||n.nav.wallAt(b,A))return!1}else if(Math.abs(b)>10.85||Math.abs(A)>6.8)return!1;for(let T of l)if((b-T.x)**2+(A-T.z)**2<T.rr)return!1;return!0}function u(b,A){let T=Math.ceil(ms(b,A)*6);for(let C=1;C<T;C++)if(!h(b.x+(A.x-b.x)*C/T,b.z+(A.z-b.z)*C/T))return!1;return!0}if(!h(i.x,i.z))return[];if(u(t,i))return[i];let f=Math.min(Fn-1,Math.ceil((a-s)*2)),d=Math.min(Fn-1,Math.ceil((o-r)*2)),p=Math.round((t.x-s)*2),x=Math.round((t.z-r)*2),m=p+x*Fn,g=t.x-p*.5,y=t.z-x*.5;if(p>=f||x>=d)return[];let _=b=>({x:g+b%Fn*.5,z:y+(b>>7)*.5}),S=0,w=1,M=-1;for(Xf[0]=m,Kr.fill(-1),Kr[m]=m;S<w;){let b=Xf[S++],A=_(b);if(ms(A,i)<=.72&&u(A,i)){M=b;break}for(let T of j3){let C=b+T;if(Kr[C]!==-1||C%Fn<=0||C%Fn>=f||C>>7<=0||C>>7>=d)continue;let I=_(C);if(!h(I.x,I.z)){Kr[C]=-2;continue}u(A,I)&&(Kr[C]=b,Xf[w++]=C)}}if(M<0)return[];let v=[i];for(let b=M;b!==m;b=Kr[b])u(_(Kr[b]),v[0])||v.unshift(_(b));return v}var wn,zc,Qo,ri,$t,di=[],ai=!1,qs=!1,el=0,tl=0,Oc=!1,jf,T1,Bc,Jr,A1,Zf;function qa(){ai=!1,di.length=0,$t=null}function $f(){ai=qs=Oc=!1,ri=null,We.mouseStrike(!1,!0)}function Vc(){qa(),$f(),zc=wn=Qo=null}function Yf(n){let e=wn.players[0],t=!$t;$t=n,di=Z3(wn,zc,e,$t),(t||Jr!==!di.length)&&(Bc=wn.t),Jr=!di.length,T1=wn.t,A1=wn.breaks,Zf={x:e.x,z:e.z}}function $3(n,e,t){if(wn&&(n!==wn||n.nav!==Qo||!t||n.mode!=="play")&&Vc(),!t||!We.soloKeys()||n.mode!=="play")return;wn=n,zc=e,Qo=n.nav;let i=n.players[0],s=We.player(0);(s.x||s.z||s.tap("up")||s.tap("down")||s.tap("left")||s.tap("right"))&&qa(),We.classic()&&!ai&&!qs&&!We.mouseTap()&&(Oc=!1),ri=Oc?w1(e,el,tl):null,ai&&ri&&n.t-jf>.13&&n.t-T1>=.05&&(!$t||ms($t,ri)>.15)&&Yf(ri),$t&&(!ai&&Jr&&n.t-Bc>.57?qa():(A1!==n.breaks||!Jr&&ms(i,Zf)>.38)&&Yf($t))}function K3(n,e){if(!wn||wn!==e||e.nav!==Qo||!We.soloKeys())return n;let t=e.players[0],i=n.x,s=n.z;for(;di.length&&ms(t,di[0])<.115;)di.shift(),!di.length&&!ai&&($t=null);if(di.length){let r=di[0],a=Math.max(.15,ms(t,r));i=(r.x-t.x)/a,s=(r.z-t.z)/a,Zf={x:t.x,z:t.z}}else $t&&!Jr&&!ai&&($t=null);return!ri&&!$t?n:{x:i,z:s,held:n.held,tap:n.tap,aim:ri}}function E1(n){if(n.target?.closest?.('#tools, button, a, input, select, textarea, [role="button"]'))return!0;for(let e of document.querySelectorAll(".hud .readouts > *, .hud .mini")){let t=e.getBoundingClientRect();if(n.clientX>=t.left&&n.clientX<=t.right&&n.clientY>=t.top&&n.clientY<=t.bottom)return!0}return!1}function C1(n){el=n.clientX,tl=n.clientY,Oc=!0,ri=w1(zc,el,tl)}var Qr=globalThis.window;Qr?.addEventListener("mousedown",n=>{!wn||n.button!==0&&n.button!==2||n.ctrlKey||n.metaKey||n.altKey||E1(n)||(n.preventDefault(),C1(n),n.button?(ai||qa(),qs=!0,We.mouseStrike(!0)):(ai=!0,jf=Bc=wn.t,Yf(ri)))});Qr?.addEventListener("mousemove",n=>{if(!(!wn||n.clientX===el&&n.clientY===tl)){if(E1(n)){ai&&qa(),$f();return}C1(n),ai&&ms(ri,$t)>.2&&(jf=-1)}});Qr?.addEventListener("mouseup",n=>{n.button===0&&(ai=!1),n.button===2&&(qs=!1,We.mouseStrike(!1))});Qr?.addEventListener("contextmenu",n=>{wn&&n.preventDefault()});Qr?.addEventListener("mouseout",n=>{wn&&!n.relatedTarget&&(ai&&qa(),$f())});for(let n of["blur","pagehide","pointercancel"])Qr?.addEventListener(n,Vc);Qr?.document?.addEventListener("visibilitychange",Vc);function J3(n,e){if(wn!==n||n.nav!==Qo||!ri&&!$t)return;let t=e.ctx,i="#0c1230",s="#6afff0",r=Math.max(.82,Math.min(1.44,e.h/760));function a(o,l=2){t.strokeStyle=i,t.lineWidth=l+2.8,t.stroke(),t.strokeStyle=o,t.lineWidth=l,t.stroke()}if(t.save(),t.lineCap="round",t.lineJoin="round",$t){let o=n.players[0],l=e.X($t.x,$t.z),c=e.Y($t.z);if(di.length&&ms(o,$t)>1.15){t.save(),t.globalAlpha=.62,t.beginPath(),t.moveTo(e.X(o.x,o.z),e.Y(o.z));for(let u of di)t.lineTo(e.X(u.x,u.z),e.Y(u.z));t.setLineDash([1,12*r]),a(s,2.6*r),t.restore()}t.save(),t.translate(l,c),t.scale(r,r);let h=14+(e.reduce?0:7*Math.max(0,1-(n.t-Bc)*6));if(t.beginPath(),Jr){for(let u of[-1,1])t.moveTo(-9,9*u),t.lineTo(9,-9*u);a("#ff575b",3)}else t.ellipse(0,0,h,h*.57,0,0,Math.PI*2),t.moveTo(-5,-19),t.lineTo(0,-14),t.lineTo(5,-19),a(s);t.restore()}if(ri&&(!$t||qs||ms(ri,$t)>.54)){t.translate(el,tl),t.scale(r,r),t.beginPath();for(let o=0;o<4;o++)t.rotate(Math.PI/2),t.moveTo(8,0),t.lineTo(qs?17:13,0);a(qs?"#ffcc4b":"#fff8dc",qs?2.6:1.65)}t.restore()}function Q3(){return{enabled:!!wn,aim:ri,destination:$t,valid:$t?!Jr:null,path:di,held:ai,striking:qs}}var ea={update:$3,wrap:K3,paint:J3,reset:Vc,inspect:Q3};var{hypot:Jf,sin:Kf,cos:Gc,PI:ex,floor:ta,max:Xs,min:Ys}=Math,nl=(n,e)=>Jf(n.x-e.x,n.z-e.z);function Xa(n){let e=n|0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var tx=[[],["Firefly Steps","Shrine of Rain","Old Mill","Fox Garden","The Cedar Throne","Moonlit Hollow","Lantern Run","Reed Crossing","Koi Bend","Windbell Hill","Cloud Fork","Echo Grove","Hidden Spring"],["Monroe Station","Signal Plaza","Flood Market","Reactor Nine","Overpass Zero","The Arcade","Canal Walk","Miso Row","Ghost Track","Rain Exchange","Tower Loop","Sky Bank","Service Pier"],["Ash Landing","Coal Cathedral","Pressure Gate","Copper Works","Heart Furnace","Cinder Vault","Boiler Run","Soot Alley","The Gantry","Steam Spine","Iron Orchard","Slag Pond","Lost Kiln"],["The Vestibule","Veil Library","Broken Stars","Echo Choir","Crown of Night","Secret Stacks","The Long Index","Mirror Garden","The Orrery","Dusk Aisle","Cipher Walk","Silent Bell","Lost Chapter"],["Drowned Chapel","Sable Catacombs","Chain Gallery","The Ossuary","Throne of Chains","Reliquary","Catwalk of Embers","Cistern","Candle Crypt","Sunken Nave","Abbey Stairs","Silent Gaol","The Well"],["Escape Pod 07","Solar Observatory","Flight Deck","Dark Matter Array","The Flagship","Comet Cache","Star Rails","Relay Station","Salvage Bay","Tether Port","Docking Ring","Moon Elevator","Thruster Core"]],R1=[[[0,0,6],[8,-1,4.8],[13,-2.7,3.8],[17,0,3.55],[20,0,3.5]],[[0,0,5],[7,3.2,4],[12,4.2,3.3],[17,0,3.5],[20,0,3.5]],[[0,0,6],[11,0,4.9],[16,0,3.5],[20,0,3.5]],[[0,0,5.4],[9,1.65,5.7],[14,-1.65,3.7],[18,0,3.5],[20,0,3.5]],[[0,0,6],[8,-3,3.3],[13,-3,3.4],[17,0,3.5],[20,0,3.5]]],nx=[[[0,0,5],[10,0,4],[10,5,3.65],[16,5,3.65],[16,0,3.65],[20,0,3.45]],[[0,0,6],[12,0,3.3],[20,0,3.45]],[[0,0,5],[8,5,4],[14,5,3.35],[18,0,3.5],[20,0,3.45]]],ix=[[[0,0,7],[9,-6,3.4],[14,-6,3.3],[20,0,3.5]],[[0,0,6],[10,0,3],[12,0,5],[17,0,3],[20,0,3.5]],[[0,0,5],[9,4,4],[16,-2,3],[20,0,3.5]]],P1=40;function Hc(n,e){let t=Xa((e^Math.imul(n,120918037))>>>0),i=k=>k[ta(t()*k.length)],s=k=>{for(let ie=k.length-1;ie>0;ie--){let ue=ta(t()*(ie+1));[k[ie],k[ue]]=[k[ue],k[ie]]}return k},r=[],a=[],o=[],l=[],c=[],h=[],u=[],f=[],d=(k,ie)=>r.find(ue=>ue.j===k&&ue.k===ie);function p(k,ie){let ue={id:r.length,j:k,k:ie,x:k*P1,z:ie*P1,ports:[],seen:!1,discovered:!1};return r.push(ue),ue}function x(k,ie){k.ports.includes(ie.id)||(k.ports.push(ie.id),ie.ports.push(k.id),a.push({a:k.id,b:ie.id}))}let m=[[0,-1],[-1,0],[1,0],[0,1]],g=p(0,0);for(x(g,p(0,-1)),x(g,p(t()<.5?-1:1,0));r.length<12;){let k=[];for(let P of r)for(let[E,Z]of m){let de=P.j+E,ce=P.k+Z;de<-2||de>2||ce>0||ce<-3||d(de,ce)||(k.push([P,de,ce]),Z<0&&k.push([P,de,ce]))}let[ie,ue,ye]=i(k);x(ie,p(ue,ye))}let y=[];for(let k of r)for(let[ie,ue]of m.slice(2)){let ye=d(k.j+ie,k.k+ue);ye&&!k.ports.includes(ye.id)&&y.push([k,ye])}for(let[k,ie]of s(y).slice(0,3))x(k,ie);function _(k){let ie=r.map(()=>1e3),ue=[k];ie[k.id]=0;for(let ye of ue)for(let P of ye.ports)ie[P]>ie[ye.id]+1&&(ie[P]=ie[ye.id]+1,ue.push(r[P]));return ie}let S=_(g);for(let k of r)k.steps=S[k.id];let w=s(r.slice(1)).sort((k,ie)=>ie.steps-k.steps),M=w.shift();function v(k,ie){let ue=new Set([g]);for(let ye of ue)for(let P of ye.ports)r[P]!==k&&r[P]!==ie&&ue.add(r[P]);return ue.size===r.length-(ie?2:1)}let b=k=>w.splice(w.indexOf(k),1)[0],A=w.slice().sort((k,ie)=>k.ports.length-ie.ports.length),T=b(A.find(k=>k.steps>1&&v(k))||A.find(k=>v(k))||w[0]),C=b(A.find(k=>k!==T&&v(T,k))||w.at(-1)),I=v(T,C),L=I||v(T),N=b(w.find(k=>k.steps===1)||w.at(-1)),D=b(w.slice().sort((k,ie)=>nl(N,ie)-nl(N,k))[0]),G=b(w.find(k=>k.steps===2)||w[0]),z=b(i(w)),j=[g,N,D,G,M,T,z,...w,C];for(let[k,ie]of j.entries()){ie.name=tx[n][k],ie.role=["start","seal","seal","seal","boss","vault","trail"][k]||(ie===C?"cache":"wild"),ie.variant=k,ie.r=ie===M?14:ie===g?11.3:ie.role==="wild"?7.5+t()*2.5:ie===T?10:11,ie.form=ta(t()*4),ie.loot=!1,l.push({x:ie.x,z:ie.z,r:ie.r});for(let ue=0;ue<6;ue++){let ye=ue*ex/3+.35*t(),P=ie.r*(.55+t()*.35);l.push({x:ie.x+Gc(ye)*P,z:ie.z+Kf(ye)*P,r:3+t()*2.25})}}function B(k,ie){let ue=ie.j-k.j,ye=ie.k-k.k,P=i(n===5?nx:n===6?ix:R1),E=t()<.5?-1:1;function Z(de,ce=1){let we;for(let[Ae,re,oe]of de){let Te={x:k.x+ue*Ae-ye*re*E,z:k.z+ye*Ae+ue*re*E,r:oe*ce};we&&o.push({a:we,c:Te}),we=Te}}Z(P),k.form===2&&P!==R1[2]&&Z([[0,0,4],[8,E*6,3],[14,E*6,2.8],[18,0,3]],.85)}for(let k of a){let ie=r[k.a],ue=r[k.b];B(ie,ue),B(ue,ie);let ye=(ie.x+ue.x)/2,P=(ie.z+ue.z)/2,E=ie.k===ue.k;k.x=ye,k.z=P,k.horiz=E,I&&(ie===C||ue===C)||L&&(ie===T||ue===T)?f.push({x:ye,z:P,horiz:E,id:f.length,secret:ie===T||ue===T}):(t()<.68||ie===g)&&u.push({x:ye,z:P,horiz:E})}let q=Ys(...r.map(k=>k.x))-23,O=Ys(...r.map(k=>k.z))-23,X=Xs(...r.map(k=>k.x))-q+24,Q=24-O,V=.5,Y=X*2,$=Q*2,ee=Y*$,te=new Float32Array(ee).fill(-40),me=new Float32Array(ee).fill(45);function Ce(k,ie,ue){let ye=ie.x-k.x,P=ie.z-k.z,E=ye*ye+P*P||1,Z=Xs(0,ta((Ys(k.x,ie.x)-q-20)*2)),de=Ys(Y,(Xs(k.x,ie.x)-q+20)*2),ce=Xs(0,ta((Ys(k.z,ie.z)-O-20)*2)),we=Ys($,(Xs(k.z,ie.z)-O+20)*2);for(let Ae=ce;Ae<we;Ae++)for(let re=Z;re<de;re++){let oe=Ae*Y+re,Te=re*.5+q-k.x,Be=Ae*.5+O-k.z,F=Ys(1,Xs(0,(Te*ye+Be*P)/E)),ae=Math.sqrt((Te-F*ye)**2+(Be-F*P)**2);if(n>=5){let ge=Math.abs(Te-F*ye),Me=Math.abs(Be-F*P),Ee=Xs(ge,Me);ae=n===5?Ee+.06*Ys(ge,Me):Xs(Ee,(ge+Me)*.71)}te[oe]=Xs(te[oe],k.r+(ie.r-k.r)*F-ae),ue&&(me[oe]=Ys(me[oe],ae))}}for(let k of l)Ce(k,k,!1);for(let{a:k,c:ie}of o)Ce(k,ie,!0);for(let k=0;k<$;k++)for(let ie=0;ie<Y;ie++){let ue=k*Y+ie,ye=ie*.5+q,P=k*.5+O;n<5&&(te[ue]+=.43*Kf(ye*.86+Gc(P*1.2))+.39*Gc(P*.75+ye*.51)+.21*Kf(P*2.37+ye*1.3)+.09*Gc(P*4.31-ye*3.42))}let pe=(k,ie,ue=te)=>{if(k=(k-q)*2,ie=(ie-O)*2,k<0||k>=Y-1||ie<0||ie>=$-1)return-30;let ye=k|0,P=ie|0,E=P*Y+ye;return k-=ye,ie-=P,(ue[E]+k*(ue[E+1]-ue[E]))*(1-ie)+(ue[E+Y]+k*(ue[E+Y+1]-ue[E+Y]))*ie},He={W:Y,H:$,minX:q,minZ:O,w:X,d:Q,unit:V,data:te,road:me,sample:pe};function Oe(k,ie){return f.find(ue=>!ue.broken&&Math.abs(k-ue.x)<(ue.horiz?1.02:5.6)&&Math.abs(ie-ue.z)<(ue.horiz?5.6:1.02))}function ne(k){let ie=k.boss?.91:k.rad?.39:.45,ue=pe(k.x,k.z);if(ue<ie){for(let P=0;P<4&&ue<ie;P++){let E=pe(k.x+.34,k.z)-pe(k.x-.34,k.z),Z=pe(k.x,k.z+.34)-pe(k.x,k.z-.34),de=(ie-ue+.018)/(Jf(E,Z)||1);k.x+=E*de,k.z+=Z*de,ue=pe(k.x,k.z)}if(ue<.08)if(k.safeX!=null)k.x=k.safeX,k.z=k.safeZ;else{let P=he(k);k.x=P.x,k.z=P.z}}let ye=Oe(k.x,k.z);if(ye){let P=ye.horiz?"x":"z";k[P]=ye[P]+(k[P]<ye[P]?-1:1)*1.04}k.safeX=k.x,k.safeZ=k.z}function he(k){let ie=g,ue=1/0;for(let ye of r){let P=(k.x-ye.x)**2+(k.z-ye.z)**2;P<ue&&(ue=P,ie=ye)}return ie}let le=X,Ie=Q,ve=new Map,Fe=new Uint8Array(le*Ie);for(let k=0;k<Fe.length;k++)Fe[k]=te[2*(k%le)+2*ta(k/le)*Y]>.83?1:0;let ze=k=>({x:k%le+q,z:ta(k/le)+O}),at=[1,-1,le,-le,1+le,1-le,-1+le,-1-le];function lt(k){let ie=Math.round(k.x-q)+Math.round(k.z-O)*le;if(Fe[ie])return ie;for(let ue of at)if(Fe[ie+ue])return ie+ue;return-1}function mt(k){if(ve.has(k))return ve.get(k);let ie=new Int32Array(Fe.length).fill(-1),ue=new Int32Array(Fe.length),ye=1;ie[k]=k,ue[0]=k;for(let P=0;P<ye;P++){let E=ue[P];for(let Z=0;Z<8;Z++){let de=E+at[Z];Fe[de]&&ie[de]<0&&(ie[de]=E,ue[ye++]=de)}}return ve.size>6&&ve.delete(ve.keys().next().value),ve.set(k,ie),ie}function H(k,ie){let ue=ie.x-k.x,ye=ie.z-k.z,P=Math.ceil(Jf(ue,ye)*1.45);for(let E=1;E<P;E++)if(pe(k.x+ue*E/P,k.z+ye*E/P)<.58)return!1;return!0}function tn(k,ie){if(H(k,ie))return ie;let ue=lt(k),ye=lt(ie);if(ue<0||ye<0)return ie;let P=mt(ye),E=P[ue];if(E<0)return ie;for(let Z=0;Z<7&&E!==ye&&H(k,ze(P[E]));Z++)E=P[E];return ze(E)}let ft=()=>r.filter(k=>k.discovered);function It(k,ie){return mt(lt(ie))[lt(k)]>=0}return{b:n,seed:e,sites:r,edges:a,start:g,boss:M,vault:T,trail:z,stash:C,bridges:u,walls:f,objects:c,decor:h,terrain:He,nearest:he,resolve:ne,steer:tn,sample:pe,wallAt:Oe,seen:ft,connected:It}}var Qf={yard:["Preston","Shuki! Taco! One round of karate, then we play fetch!"],rain:["Preston","Uh, Yuki? The ball stopped. And the rain\u2019s going UP."],city:["Preston","That\u2019s our street! Why is it floating? Wait\u2026 that blue paw print is Shuki\u2019s."],mech:["Preston","That mantle powered up my suit! I call it the Pup Retriever 9000."],orbit:["Preston","We\u2019re in orbit! Those blue jets can launch us across."],reunion:["Preston","Shuki! Taco! Never do that again. Okay, one more hug."],retry:["Preston","Last time got rough. On gold, dodge, then hit back!"],practice:["Yuki","Best of three, Preston. Loser dries both corgis."],jump:["Yuki","He took Shuki and Taco! Come on. We\u2019re going in."],sniff:["Yuki","Shuki found another rift. And I think that\u2019s Taco drool."],magic:["Yuki","Very subtle. I\u2019ll use my starburst to clear a path."],crypt:["Yuki","A dungeon? Watch the floor. Those spikes are moving!"],drift:["Yuki","I see the archive! Hang on, pups. We\u2019re coming!"],bait:["Yuki","Taco hid his ball in the lock! One good hit and they\u2019re free."],home:["Yuki","Back home. Rain\u2019s falling the right way. And you still have to dry the dogs."],portal:["Yuki","Portal open!"],vault:["Yuki","Vault unlocked!"],team2:["Yuki","We linked it!"],rescue:["Yuki","You\u2019re safe!"],secret:["Yuki","A secret path!"],danger:["Yuki","Look out!"],laser:["Preston","Laser up!"],team:["Preston","Right through!"],mechup:["Preston","Mech online!"],counter:["Preston","My turn!"],steal:["Rift Collector","Two noses that can sniff out hidden worlds. Just what my collection needs."],chains:["Rift Collector","Every lock has a key. Yours is buried here."],guard:["Rift Collector","Sit. Stay. Stop opening portals in my archive!"],fall:["Rift Collector","My perfect collection! Is that\u2026 a tennis ball?"],boss4:["Rift Collector","Two more trophies for my collection."],phase4:["Rift Collector","You belong to me!"],boss1:["Briar Crown","My thorns remember every footstep."],phase1:["Briar Crown","Roots, take them!"],boss2:["Overcurrent","Trespassers detected. Initiating blackout."],phase2:["Overcurrent","Voltage limit removed."],boss3:["The Bellows","I smell iron in your bones."],phase3:["The Bellows","Feed the furnace!"],boss5:["The Gaoler","Two empty cells. How convenient."],phase5:["The Gaoler","Lock every door!"],boss6:["Night Admiral","Even the stars obey my orders."],phase6:["Night Admiral","All guns, fire!"],brute:["Brute","Run while you can!"],brute2:["Brute","Time to smash!"],seer:["Seer","I see your fear."],seer2:["Seer","No hiding now."]};var na=document.createElement("div");na.className="subtitle";document.body.append(na);var an,il,I1,e0=new Set,Bt=null,rl=0,sl=1,Ya=.85,ja=0;function L1(){if(an){il?.resume().catch(()=>{});return}if(an=new Audio,an.preload="auto",location.protocol.startsWith("http"))try{il=new AudioContext;let n=il.createMediaElementSource(an);I1=il.createGain(),n.connect(I1).connect(il.destination)}catch{}}function Za(n=!1){ja++,an&&(an.pause(),an.onended=null,an.onerror=null),Bt=null,na.hidden=!0,na.textContent="",n&&(e0.clear(),rl=0)}function k1(){let n=ja;an.play().catch(()=>{n===ja&&Bt&&(Bt.failed=!0)})}function Wc(n,e=1,t=!1){if(!Qf[n]||!an||!t&&(e0.has(n)||e<3&&rl>0||Bt&&Bt.priority>=e))return!1;Za();let[i,s]=Qf[n];if(Bt={id:n,priority:e,panel:t,paused:!1,time:0,limit:Math.max(2.3,s.length*.064)},!t){e0.add(n),na.hidden=!1;let a=document.createElement("strong");a.textContent=i+"  /  ",na.replaceChildren(a,s)}rl=t?0:e<3?6.8:4;let r=ja;return an.onended=()=>{r===ja&&Bt&&(Bt.done=!0)},an.onerror=()=>{r===ja&&Bt&&(Bt.failed=!0)},an.src="assets/vo/"+n+".mp3",an.volume=Ya*.78,k1(),!0}function D1(n,e,t){Ya=e;let i=document.hidden||!["comic","play"].includes(t);i||(rl=Math.max(0,rl-n)),an&&Math.abs(an.volume-Ya*.78)>1e-4&&(an.volume=Ya*.78),Bt&&(Bt.paused!==i&&(Bt.paused=i,i?an.pause():Bt.done||k1()),na.hidden=i||Bt.panel,i||(Bt.time+=n),((Bt.failed||Bt.done)&&Bt.time>Bt.limit||Bt.time>9)&&Za());let s=!i&&Bt&&Ya&&!Bt.failed&&!Bt.done?.64:1;return sl+=(s-sl)*Math.min(1,n*(s<sl?17:3.8)),sl}function t0(){return{id:Bt?.id,playing:!!an&&!an.paused,offset:an?.currentTime,failed:!!Bt?.failed,duck:sl,level:Ya}}var n0=new WeakMap;function sx(n){if(n0.has(n))return n0.get(n);let{W:e,H:t,data:i,road:s}=n.terrain,r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d"),o=a.createImageData(e,t),l=o.data;for(let c=0;c<i.length;c++){let h=i[c],u=s[c],f=4*c,d=h<-4?[12,14,40]:h<-1.95?[22,27,60]:h<0?[31,70,98]:h<1?[114,212,208]:u<1.95?[177,169,137]:[48,103,123],p=h>0?(h-i[c-e-1]||0)*20+c*3319%41*.21:h<-4?Math.sin(h*1.5)*3:0;for(let x=0;x<3;x++)l[f+x]=d[x]+p;l[f+3]=255}return a.putImageData(o,0,0),n0.set(n,r),r}function qc(n,e,t){let i=n.getContext("2d"),s=n.width,r=n.height,a=e.nav,{minX:o,minZ:l,w:c,d:h}=a.terrain,u=e.players[0],f=t?Math.min((s-60)/c,(r-32)/h):s/63,d=t?(s-c*f)*.5-o*f:s*.5-u.x*f,p=t?(r-h*f)*.5-l*f:r*.5-u.z*f,x=y=>d+y*f,m=y=>p+y*f;i.clearRect(0,0,s,r),i.fillStyle="#0d1028",i.fillRect(0,0,s,r),i.drawImage(sx(a),x(o),m(l),c*f,h*f),i.strokeStyle="#a3cbff15",i.lineWidth=1;for(let y=o;y<o+c;y+=10)i.beginPath(),i.moveTo(x(y),0),i.lineTo(x(y),r),i.stroke();for(let y=l;y<l+h;y+=10)i.beginPath(),i.moveTo(0,m(y)),i.lineTo(s,m(y)),i.stroke();i.lineJoin="round",i.textAlign="center",i.textBaseline="middle";function g(y,_,S,w=21){let M=x(y.x),v=m(y.z);i.font="bold "+w+"px system-ui",i.lineWidth=5,i.strokeStyle="#080726",i.strokeText(_,M,v),i.fillStyle=S,i.fillText(_,M,v)}for(let y of a.walls)y.broken||g(y,"\xD7","#ff8e51",t?22:21);for(let y of a.sites){let _=["seal","boss","start"].includes(y.role),S=y.done?"#71ffc9":y.role==="boss"?"#ff537e":y.role==="seal"?"#ffe569":"#c6f5ff",w=y.done?"\u2713":y.role==="boss"?"\u265B":y.role==="seal"?"\u25C6":y.role==="start"?"\u2605":y.discovered?{vault:"\u2726",trail:"\u2724",cache:"\u2727"}[y.role]||"\u2022":"?";if(g(y,w,S,t?28:24),t){i.font="21px Type",i.lineWidth=6,i.strokeStyle="#090822";let M=_||y.discovered?y.name.toUpperCase():"UNEXPLORED",v=x(y.x),b=m(y.z)+26;i.strokeText(M,v,b),i.fillStyle=y.discovered||_?"#fffbea":"#93b5ce",i.fillText(M,v,b)}}for(let y of e.things)!y.gone&&nl(y,u)<32&&["paw","crystal","chest","gear","gate"].includes(y.kind)&&g(y,y.kind==="crystal"?"\u25C8":"\u2726",y.lit?"#62ffc4":"#ffe173");for(let y of e.enemies)t||(i.fillStyle="#ff5773",i.beginPath(),i.arc(x(y.x),m(y.z),4,0,7),i.fill());for(let y of e.players)i.save(),i.translate(x(y.x),m(y.z)),i.rotate(-y.a),i.beginPath(),i.moveTo(0,15),i.lineTo(-10,-9),i.lineTo(0,-6),i.lineTo(10,-9),i.closePath(),i.lineWidth=5,i.strokeStyle="#08051b",i.stroke(),i.fillStyle=y.hero?"#3afff4":"#ff9026",i.fill(),i.restore();if(!t){i.font="19px Type",i.fillStyle="#fff8cb",i.fillText("N",s/2,14);let y=e.objective();if(y&&nl(y,u)>25){let _=Math.atan2(y.z-u.z,y.x-u.x);g({x:u.x+25*Math.cos(_),z:u.z+25*Math.sin(_)},"\u25C6","#ffdd44",19)}}}var N1=["Preston","Yuki"],Zc=["#ff962c","#21f6e8"],sa=["Monroe, WA","Cedarfall","Neon Monroe","Emberworks","The Last Archive","The Hollow Keep","Perihelion Station"],i0=["","stag","volt","forge","king","gaoler","admiral"],s0={stag:"Briar Crown",volt:"Overcurrent",forge:"The Bellows",king:"The Rift Collector",gaoler:"The Gaoler",admiral:"Night Admiral"},r0=[[],["Briar Greaves","Every dodge strikes nearby foes with thorns."],["Dynamo Mantle","Every fourth karate hit releases a lightning burst."],["Ember Heart","Lethal damage ignites a second life once per encounter."],["Chains of Dawn","A perfect evade sends a shockwave through the crowd."],["Orbital Boots","Dodge farther and blast away projectiles on landing."]],ia=[["Iron knuckles","Punches hit 35% harder.","punch",.35,"STRIKE"],["Cyclone heel","Kicks hit 32% harder and reach farther.","kick",.32,"STRIKE"],["Afterburn","Dodge 24% sooner and leave an explosive echo.","dash",1,"SPEED"],["Lunchbox","Gain 26 max health and restore 45 HP.","heart",26,"GUARD"],["Overclock","Laser and portal recharge 20% faster.","speed",1,"TECH"],["Wild spark","Gain 12% critical chance. Critical hits deal double damage.","crit",.12,"POWER"],["Life thread","Recover 2 HP for every eight defeated foes.","leech",2,"GUARD"],["Chain reaction","Defeated foes explode for 12 damage.","pop",12,"MAGIC"],["Star lens","Link beams gain 40% damage and a wider blast.","link",.4,"MAGIC"],["Quick hands","Shorten karate recovery by 12%.","fast",1,"SPEED"],["Force field","Reduce incoming damage by 12%.","guard",.12,"GUARD"],["Flux drive","Karate builds 45% more special charge.","charge",.45,"TECH"]],al=[["Moon tag","Start with 12 extra max HP."],["Copper bell","Gain 6% critical chance."],["Sun tag","Heal 8 more HP after each encounter."],["Cloud bell","Start each world with 40% special charge."],["Twin stars","All karate attacks deal 10% more damage."]],En=(n,e,t)=>Math.max(e,Math.min(t,n)),Ye=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),{PI:Xc,sin:Wi,cos:pi}=Math;function Ft(n,e){return Math.atan2(e.x-n.x,e.z-n.z)}function $a(n){n.yard&&(n.x=En(n.x,-10.85,10.85),n.z=En(n.z,-6.8,6.8))}function Hi(n,e,t){n.x+=Wi(e)*t,n.z+=pi(e)*t,$a(n)}function js(n,e,t=()=>!0){let i=1/0,s=null;for(let r of e)if(r.hp>0&&t(r)){let a=Ye(n,r);a<i&&(i=a,s=r)}return s}function Yc(n,e,t){for(let i of e)n[i]>0&&(n[i]=Math.max(0,n[i]-t))}var jc=class{constructor(e,t,i,s=()=>{},r=!1){Object.assign(this,{duo:e,seed:t,rng:t,save:i,emit:s,hard:r}),this.stats={heart:0,punch:0,kick:0,dash:0,speed:0,crit:.05+(i.rare>=2?.06:0),leech:0,pop:0,link:0,fast:0,guard:0,charge:0},this.discs=0,this.build=[],this.hp=120+(i.rare?12:0),this.t=this.time=this.kills=this.links=this.chests=this.combo=this.chain=this.record=0,this.players=Array.from({length:e?2:1},(a,o)=>({i:o,hero:o,hp:this.hp,run:0,meter:0,strikes:0})),this.counters=this.evades=this.jetFlights=this.traps=this.reverse=this.multi=this.attackHits=0,this.breaks=0,this.cascades=0,this.launches=0,this.slams=0,this.flurries=0,this.rams=0,this.sync=0,this.supers=0,this.miles=0,this.power=!1,this.armor=0,this.room(0,0)}rand(){return(this.rng=Math.imul(this.rng,1664525)+1013904223>>>0)/4294967296}fx(e,t,i={}){this.emit(e,{x:t.x,z:t.z,...i})}say(e,t="",i=2.6){this.emit("notice",{text:e,sub:t,dur:i})}room(e,t,i=0){Object.assign(this,{b:e,r:t,route:i,boss:t===3,mode:"play",elapsed:0,wait:0,stall:0,combo:0,chain:0,gate:!1,enemies:[],shots:[],zones:[],things:[],schedule:[],link:null,clear:!1,tutorial:[0,0,0],vault:!1,crystals:0,wave:0,doneWaves:!1}),this.pendingCue=null,this.lastPriority=0,this.readyTime=0,this.plates=[],this.polar=null,this.relief=0,this.pulseBark=0,this.eliteTime=0,this.tellTime=0,this.memory=e===1&&this.save.lost,this.name=e?this.boss?s0[i0[e]]:t===0?["","The fox steps","Main Street","Boiler bridge","Hall of echoes"][e]:t===1?i?"Nest district":"The long watch":"The hidden trail":"Backyard dojo";for(let s of this.players)s.hp<=0&&(s.hp=this.hp*.5),s.yard=!e,s.safeX=s.safeZ=null,s.counter=s.feedback=s.flight=s.boost=s.escape=0,s.air=0,s.y=0,s.freeze=s.jabs=0,s.lastKey="",Object.assign(s,{x:this.duo?s.i?1.5:-1.5:0,z:e?3.8:1.6,a:Xc,move:0,dash:0,inv:1,hit:0,cd:0,atk:0,kind:"jab",combo:0,seq:0,dodging:0,cast:0,cool:[0,0],mech:0,revive:0,reborn:!1,queued:null}),!t&&this.save.rare>=4&&e>0&&(s.meter=Math.max(s.meter,40));if(this.nav=e?Hc(e,this.seed):{resolve:$a,steer:(s,r)=>r},this.prisons=null,this.hazard=4,this.trail=!1,this.tracked=0,this.field=null,this.seals=0,this.mapTime=0,this.blocks=[],this.residue=[],this.sequence=[],this.active=null,this.seen=0,this.front=null,!e)this.spawn("dummy",-1.6,-.4),this.spawn("dummy",1.6,-.4);else{let s=this.nav;this.field=s.start,this.name=s.start.name;for(let r of s.sites){if(r.pack=[],r.done=!1,r.started=!1,r.wave=0,r.t=0,r.mark=0,r.role==="vault"){for(let a of[-5,5])this.things.push({x:r.x+a,z:r.z,kind:"crystal",hp:1});this.things.push({x:r.x,z:r.z+4,kind:"paw"})}if(r.role==="trail"&&(this.scent=[[-6,3],[-4,-5],[6,-2],[5,5]].map(([a,o])=>[r.x+a,r.z+o]),this.markTrail()),r.role==="cache"&&this.things.push({kind:"cache",x:r.x,z:r.z}),!["boss","vault","trail"].includes(r.role)){let a=r.variant%3-1;for(let o=0;o<3;o++){let l=r.x-5+o*1.36,c=r.z-3.7-a*.65;this.blocks.push({x:l,z:c,hp:26,max:26,rad:.64,kind:o===0?"crate":"tank",hit:0})}}}for(let[r,a]of s.edges.entries())e>=5&&!s.walls.some(o=>Ye(o,a)<1)&&this.plates.push({x:a.x,z:a.z,horiz:a.horiz,pulse:0,cool:0}),!(r%4!==2||s.walls.some(o=>Ye(o,a)<1))&&this.blocks.push({kind:"crate",x:a.x+(a.horiz?1:2.05),z:a.z+(a.horiz?-2.05:1),hp:21,max:21,rad:.56,hit:0});for(let r of s.walls){Object.assign(r,{kind:"wall",rad:1.65,hp:70,max:70,hit:0}),this.blocks.push(r);for(let a of[-1,1]){let o=r.horiz?1:0,l=r.horiz?0:1;this.blocks.push({kind:"tank",x:r.x+o*a*2.35+l*1.5,z:r.z+l*a*2.35+o*1.5,hp:15,max:15,rad:.62,hit:0}),this.things.push({kind:"paw",x:r.x+o*a*5,z:r.z+l*a*5})}}if(e>=5){for(let r of s.sites)if(["start","seal","boss"].includes(r.role))for(let a of[-1,1])this.plates.push({x:r.x+a*4.2,z:r.z+a*2.4,horiz:!1,pulse:0,cool:0})}this.activate(s.start)}this.emit("room",{})}activate(e){this.active=e,this.field=e,this.boss=e.role==="boss",this.trail=e.role==="trail",this.r=this.boss?3:this.trail?4:e.role==="start"?0:e.role==="seal"?1:2,this.route=e.variant===2?1:0,this.name=e.name,this.clear=!1,this.elapsed=e.t,this.wave=e.wave,this.totalWaves=e.role==="start"?2:this.r===1?3+(this.b>=3?1:0):this.trail?99:1,this.variant=(e.variant+this.seed)%3,this.enemies=e.pack,this.schedule=e.scheduled||[],this.hazard=4,this.pulse=0,this.waveIn=.16,this.doneWaves=this.boss||this.wave>=this.totalWaves,e.started||(this.players.forEach(t=>t.reborn=!1),this.boss?(this.spawn(i0[this.b],e.x,e.z-2),this.fx("boss",e),this.emit("voice",{id:"boss"+this.b,priority:4}),this.say(s0[i0[this.b]],"Guardian of "+e.name,1.8)):e.role==="seal"&&(e.variant!==1&&this.spawn("nest",e.x-5.8,e.z-2.9),e.variant!==3&&this.spawn("nest",e.x+5.8,e.z-2.9)),e.started=!0)}release(){if(!this.active)return;let e=this.active;e.pack=this.enemies,e.scheduled=this.schedule,e.wave=this.wave,e.t=this.elapsed,this.active=null,this.enemies=[],this.zones=this.zones.filter(t=>t.detonate),this.sequence=[],this.shots=[],this.schedule=[],this.boss=this.trail=!1}objective(){if(!this.b)return null;let e=this.nav,t=this.players.find(s=>s.hp>0)||this.players[0];if(this.gate)return this.things.find(s=>s.kind==="gate");let i=this.things.find(s=>!s.gone&&s.kind==="gear");if(i)return i;if(this.vault){let s=this.things.find(r=>!r.gone&&r.kind==="chest")||this.things.find(r=>r.kind==="crystal"&&!r.lit);if(s)return s}return this.active?this.trail?this.things.find(s=>s.track):this.active:e.start.done?this.seals>=2?e.boss:e.sites.filter(s=>s.role==="seal"&&!s.done).sort((s,r)=>Ye(t,s)-Ye(t,r))[0]:e.start}explore(e){let t=this.players,i=this.nav,s=t.find(a=>a.hp>0)||t[0],r=t[1];if(this.duo&&t.every(a=>a.hp>0)){let a=t[0],o=Ye(a,r),l=[a,r].find(h=>!h.move&&!h.dodging);if(!a.dodging&&!r.dodging&&o<2.5){let h=a.x-r.x,u=(a.z-r.z)*.68,f=Math.hypot(h,u),d=a.mech||r.mech?1.65:1.27;if(f<d){let p=Math.min(.128,(d-f)*.34),x=f<.02?-1:h/f,m=f<.02?0:u/f;a.x+=x*p,a.z+=m*p,r.x-=x*p,r.z-=m*p,i.resolve(a),i.resolve(r)}}if(o>6.7&&l&&!this.active){let h=l===a?r:a;if(h.move>0){let u=i.steer(l,h);l.a=Ft(l,u),Hi(l,l.a,e*7.7),l.move=.95,l.run+=e*13,i.resolve(l)}}let c=this.boss&&this.prisons;if(o>(c?18.5:12.8)||Math.abs(a.z-r.z)>(c?10.2:8.6)){let h=a.move||!r.move?a:r,u=h===a?r:a;this.fx("swap",u),u.x=h.x-1.3,u.z=h.z+.6,u.safeX=h.x,u.safeZ=h.z,i.resolve(u),this.fx("swap",u),u.inv=.6,this.say("Regrouped","Stay together at forks",1.1)}}if(this.duo&&t.some(a=>a.hp<=0)&&s.hp>0){let a=t[1-s.i];(Ye(a,s)>10||Math.abs(a.z-s.z)>7)&&(a.x=s.x+1.68,a.z=s.z+.51,a.safeX=s.x,a.safeZ=s.z,i.resolve(a),this.fx("swap",a))}this.field=i.nearest(s);for(let a of i.sites)!a.discovered&&t.some(o=>Ye(o,a)<13.4)&&(this.seen++,a.discovered=!0,a.role!=="start"&&a.role!=="boss"&&(this.say(a.name,{vault:"Open a portal beside each diamond",seal:"Recover the seal",trail:"Follow the four golden prints",cache:"Hidden cache"}[a.role]||"Uncharted trail",1.85),this.fx("discover",a),a.role==="vault"&&this.emit("voice",{id:"secret",priority:2})));if(this.vault=t.some(a=>Ye(a,i.vault)<14),this.active&&!this.clear&&t.every(a=>Ye(a,this.active)>19)&&this.release(),!this.active){let a=this.field;this.name=a.name,!a.done&&t.some(o=>Ye(o,a)<(a.role==="boss"?12:10.8))&&!["vault","cache"].includes(a.role)&&(a.role==="boss"&&this.seals<2?a.warned||(this.say("Two seals needed","Find the diamond marks on the map"),a.warned=!0):this.activate(a))}for(let a of this.blocks)if(!(a.hp<=0)&&(a.hit=Math.max(0,a.hit-e),a.kind!=="wall"))for(let o of t){let l=Ye(a,o);l<1&&l>0&&(o.mech||o.dodging?this.smash(a,36,o):(Hi(o,Ft(a,o),1-l),i.resolve(o)))}for(let a of t)i.wallAt(a.x,a.z)&&i.resolve(a)}smash(e,t,i){if(!(e.hp<=0)&&(e.hp-=t,e.hit=.17,this.fx("hit",e,{n:Math.round(t),material:e.kind==="tank"?"metal":e.kind==="wall"?"stone":"wood"}),!(e.hp>0)))if(this.breaks++,e.broken=!0,this.fx("break",e,{a:Ft(i,e),kind:e.kind,big:e.kind==="wall"}),e.kind==="wall"){let s=e.secret?this.nav.vault:this.nav.stash;for(let r=1;r<=3;r++){let a=this.nav.steer(e,s),o=Ft(e,a),l=e.x+Math.sin(o)*1.78*r,c=e.z+Math.cos(o)*1.78*r;this.nav.sample(l,c)>.4&&this.things.push({kind:"paw",x:l,z:c,clue:!0})}this.say("Shortcut open",e.secret?"Follow the paw prints to the diamonds":"Follow the paw prints to a hidden cache",1.6),this.emit("voice",{id:"secret",priority:2}),this.fx("unlock",e),this.things.push({kind:"heart",x:e.x,z:e.z})}else e.kind==="tank"?(this.zones.push({x:e.x,z:e.z,delay:.16,r:3.45,dmg:80,friendly:!0,detonate:!0}),this.fx("pulse",e)):this.things.push({kind:"heart",x:e.x,z:e.z})}spawn(e,t,i){let s=!!s0[e],r=e==="nest",a=this.b,o=({dummy:99999,imp:30,brute:100,hound:42,seer:38,nest:165}[e]||[0,1100,1550,2140,3900,2580,3120][a])*(s?1:1+.147*Math.max(0,(a===4?6:a>4?a-1:a)-1))*(this.duo?s||r?1.65:1.16:1)*(this.hard?1.25:1),l={kind:e,boss:s,nest:r,x:t,z:i,hp:o,max:o,a:0,move:0,run:this.rand()*6,hit:0,stun:0,wind:0,atk:0,phase:!1,cd:s?1.6:r?3:.55+this.rand()*.9,age:0,seq:0,spawn:e==="dummy"?0:.55,rad:s?1.08:r?.9:e==="brute"?.74:.49};return(e==="brute"||e==="seer")&&this.t>this.eliteTime&&!this.boss&&this.r!==0&&(this.eliteTime=this.t+19,this.emit("voice",{id:e+(this.b>=3?"2":""),priority:1})),l.lane=this.enemies.length%3-1,this.nav.resolve(l),this.enemies.push(l),l}markTrail(){let[e,t]=this.scent[this.tracked];this.things.push({x:e,z:t,kind:"paw",track:!0,charge:0})}trailStep(e){let t=this.things.find(s=>s.track);if(!(!t||(this.players.some(s=>s.hp>0&&Ye(s,t)<1.95)&&(t.charge+=e),t.charge<1.35))){if(this.things=this.things.filter(s=>s!==t),this.fx("paw",t),this.fx("ring",t,{c:"#ffdf26",r:3}),++this.tracked<4){this.markTrail();return}this.discs++,this.enemies=[],this.zones=[],this.shots=[],this.schedule=[],this.link=null,this.active.done=!0,this.clear=!0,this.wait=.6,this.say("Sun disc +"+this.discs,"Spin to throw a homing disc",3),this.fx("chest",t)}}danger(e){if(this.boss||this.trail||this.relief>0||(this.hazard-=e,this.hazard>0))return;this.hazard=this.b===4?3.55:4.15,this.pulse++;let t=this.players[this.pulse%this.players.length];if(this.b===2){let i=this.pulse%2?"v":"h";this.zone(t.x,t.z,.98,1.28,12,i),this.r>0&&this.zone(2*this.active.x-t.x,2*this.active.z-t.z,.95,1.58,10,i)}else if(this.b===3)for(let i=-2;i<=2;i++)this.zone(this.active.x+i*4.46,this.active.z+Math.sin(i+this.pulse)*3,1.84,1.46+i*.17,12);else if(this.b===4)for(let i=0;i<3;i++)this.zone(t.x+Math.cos(i*2.09)*1.8,t.z+Math.sin(i*2.09)*1.8,1.8,1.33+i*.25,14);else this.b===6?(this.zone(t.x,t.z,1.1,1.2,12,this.pulse%2?"v":"h"),this.zone(t.x+(this.pulse%2?3:0),t.z+(this.pulse%2?0:3),1.1,1.48,12,this.pulse%2?"v":"h")):this.zone(t.x,t.z,2.32,1.12,this.b===5?13:10);this.cue("unblockableTell",t)}nextWave(){this.lastWave=this.elapsed;let e=++this.wave,t=this.b,i=7+Math.min(4,t)+Math.floor(e/2)+(this.duo?4:0)+(this.r===1&&!this.route?2:0);this.waveIn=this.trail?5.1:this.r===1&&!this.route?3.6:4.05,this.doneWaves=!this.trail&&e===this.totalWaves;let s=[["imp","imp","hound","imp","seer"],["seer","imp","hound","imp","brute"],["hound","imp","brute","seer","imp"]][(e+this.variant)%3];t===5&&(s=["brute","imp","imp","hound","imp"]),t===6&&(s=["hound","imp","seer","imp","hound"]),i=Math.min(i,(this.duo?31:25)-this.enemies.length);for(let r=0;r<(this.trail?6:i);r++){let a=r/i*Xc*2+this.variant+e,o=t===1&&this.r===0&&e===1?"imp":s[r%5];t===1&&o==="brute"&&this.r===0&&(o="hound");let l=this.r===0&&e===1&&r<3;this.schedule.push({at:this.elapsed+r%4*.16,x:this.active.x+(l?(r-1)*2:Wi(a)*8.5),z:this.active.z+(l?.64:pi(a)*6.4),kind:o})}}heal(e,t){let i=e.hp;e.hp=Math.min(this.hp,e.hp+t),e.hp-i>.1&&this.fx("heal",e,{n:Math.ceil(e.hp-i)})}award(e){let[,,t,i]=ia[e];this.stats[t]+=i,this.build.push(e),t==="heart"&&(this.hp+=i,this.players.forEach(s=>this.heal(s,45))),this.mode="play",this.release(),this.clear=!1}draft(){let e=ia.map((t,i)=>i).filter(t=>this.build.filter(i=>i===t).length<2);if(e.length<3)for(let t of[0,1,3])e.includes(t)||e.push(t);this.choices=[];for(let t=0;t<3;t++)this.choices.push(e.splice(Math.floor(this.rand()*e.length),1)[0]);this.mode="draft"}damage(e,t,i,s=0,r=!1){if(e.hp<=0||e.spawn>.3||e.sealed)return!1;e.resist>0&&(t*=.17);let a=r&&this.rand()<this.stats.crit;return t=Math.round(t*(a?2:1)),e.hp-=t,e.hit=.16,e.kind==="king"&&!e.phase&&(e.hp=Math.max(e.hp,e.max*.46)),e.kind==="dummy"&&(e.hp=e.max),!e.boss&&!e.nest&&e.kind!=="dummy"&&(s>.46?(e.force=s*(e.kind==="brute"?6.4:13),e.heading=Ft(i,e),e.ram=s>.86):s&&Hi(e,Ft(i,e),s),!e.wind&&e.kind!=="brute"&&(e.stun=.16)),this.fx("hit",e,{n:t,crit:a,dead:e.hp<=0,material:e.nest?"glass":e.boss||e.kind==="brute"?"armor":"flesh",creature:e.boss||e.nest||e.kind==="dummy"?null:e.kind}),this.b&&i&&(this.combo++,this.chain=2,this.record=Math.max(this.record,this.combo),i.i!=null&&i.mech<=0&&(i.meter=Math.min(100,i.meter+3.8*(1+this.stats.charge)))),e.hp<=0&&(this.fx("kill",e,{big:e.boss||e.nest}),this.kills++,this.kills%8===0&&this.stats.leech&&this.players.forEach(o=>{o.hp>0&&this.heal(o,this.stats.leech)}),(e.nest||this.rand()<.065)&&this.things.push({kind:"heart",x:e.x,z:e.z}),this.stats.pop&&this.zones.push({x:e.x,z:e.z,delay:.1,r:2.5,friendly:!0,dmg:this.stats.pop})),!0}blast(e,t,i,s,r=e){this.fx("ring",e,{r:t,c:s});for(let a of this.blocks)a.hp>0&&Ye(a,e)<t+a.rad&&this.smash(a,i,e);for(let a of this.enemies)Ye(e,a)<t+a.rad&&this.damage(a,i,r||e,.32)}finish(e,t){e.air=0,e.y=0,e.jabs=e.combo=0,e.inv=.41,e.freeze=.06,this.flurries+=t?0:1,this.slams+=t?1:0,e.a=Ft(e,e.aim);let i=Math.min(t?3.7:4.6,Ye(e,e.aim)+(t?0:1.4));for(let s=0;s<9;s++)Hi(e,e.a,i/9),this.nav.resolve(e);if(e.kind=t?"kick":"cross",e.cd=e.length=e.atk=t?.39:.27,this.fx(t?"drop":"lift",e,{i:e.hero,a:e.a}),t){let s=3.6+this.armor*.53;this.blast(e,s,62+this.armor*11,"#ffb225");for(let r of this.enemies)!r.nest&&!r.boss&&Ye(e,r)<s&&(r.force=19,r.heading=Ft(e,r),r.ram=!0,r.lift=0);this.armor>0&&(this.shots=this.shots.filter(r=>Ye(e,r)>s))}else for(let s=0;s<3+this.armor;s++)this.sequence.push({delay:.08*s,kind:"flurry",x:e.x,z:e.z,i:e.i,a:e.a+s*2.4})}aftershocks(e){let t=this.sequence;this.sequence=[];for(let i of t){if(i.delay-=e,i.delay>0){this.sequence.push(i);continue}let s=this.players[i.i];if(i.kind==="flurry"){let r=js(s,this.enemies,a=>!a.sealed&&Ye(s,a)<4.7);this.fx("swing",s,{a:r?Ft(s,r):i.a,i:s.hero,r:2.55,kind:"cross",tier:2}),r&&(this.fx("ricochet",r),this.damage(r,27,s,.1,!0),r.stun=.2)}else{let r=js(i,this.enemies,a=>!a.sealed&&Ye(i,a)<3.5)||i;this.fx("beam",i.from,{end:{x:r.x,z:r.z},link:!0,ultimate:!0}),this.fx("ricochet",r),this.blast(r,3.45,78,"#46faff",s)}}}strike(e,t,i){let s=this.kills;if(e.counter>0){e.counter=0,e.feedback=.65,e.result="COUNTER!",e.inv=Math.max(e.inv,.48),this.counters++,this.blast(e,5.3,58,"#ffe77f",e),this.fx("counterSuccess",e);for(let f of this.enemies)!f.boss&&!f.nest&&Ye(f,e)<5.3&&(f.wind=0,f.stun=.66,f.force=11,f.heading=Ft(e,f))}let r=this.stats,a=e.mech>0;if(e.air){this.finish(e,t);return}e.seq||(e.combo=e.jabs=0);let o=this.b&&!a&&t&&e.jabs>=2;e.jabs=t?0:e.jabs+1,e.combo=e.combo%3+1,e.seq=.87,e.kind=t?e.combo===3?"spin":"kick":e.combo===2?"cross":e.combo===3?"spin":"jab",o&&(e.kind="kick");let l=e.kind==="spin",c=(a?3.35:t?2.51+r.kick*.6:2.14)+(o?1.23:l?.48:0);i&&(e.a=Ft(e,i));let h=js(e,this.enemies,f=>f.spawn<.32&&!f.sealed&&(!i||pi(e.a-Ft(e,f))>.82));h&&Ye(e,h)<c+h.rad+1.25&&(i||(e.a=Ft(e,h)),Hi(e,e.a,Math.min(.64,Math.max(0,Ye(e,h)-1.15)))),e.cd=(l?.36:t?.31:.21)*.88**r.fast,e.atk=e.length=e.cd,e.move=0,this.fx("swing",e,{a:e.a,r:c,kind:e.kind,i:e.hero,m:a,tier:this.armor});let u=!1;for(let f of this.blocks)f.hp>0&&Ye(e,f)<c+f.rad&&(!i||l||pi(e.a-Ft(e,f))>-.06)&&(this.smash(f,(t||l?32:16)*(a?3:1),e),u=!0);for(let f of this.enemies){if(Ye(e,f)>c+f.rad||!l&&!a&&pi(e.a-Ft(e,f))<(t?-.27:-.08))continue;let d=(t?24*(1+r.kick):15*(1+r.punch))*(l?1.7:1)*(a?1.9:1)*(this.save.rare>=5?1.1:1);o&&!f.boss&&!f.nest&&!f.sealed&&f.spawn<.3&&(f.lift=.94,f.force=0,f.stun=.94,f.wind=0,d=Math.min(d*.64,Math.max(1,f.hp-1))),u=this.damage(f,d,e,o?0:a?1.67:l?1.17:t?.65:.13,!0)||u}if(this.discs&&l){let f=js(e,this.enemies,d=>d.spawn<.3&&!d.sealed);f&&(this.fx("disc",e,{end:{x:f.x,z:f.z}}),this.damage(f,20*this.discs,e,.2,!0))}u&&(this.attackHits++,this.kills-s>=2&&this.multi++,this.tutorial[t?1:0]=1,e.freeze=l||o?.043:.014,e.strikes++,this.armor>=3&&(this.sync=Math.min(100,this.sync+(l?15:8))),o&&(e.air=.98,e.inv=.67,e.cd=.15,e.length=e.atk=.44,this.launches++,e.aim={x:e.x+Wi(e.a)*2.08,z:e.z+pi(e.a)*2.08},this.fx("lift",e,{a:e.a,i:e.hero}),this.fx("slamReady",e)),this.armor>=2&&e.strikes%4===0&&this.blast(e,3.5,35,"#74fbff"))}ability(e,t){if(!this.power||e.cool[e.hero]>0)return;e.cast=.36;let i=e.hero===1;e.cool[e.hero]=(i?4.1:2.65)*.8**this.stats.speed;let s=js(e,this.things,u=>u.kind==="crystal"&&!u.lit),r=js(e,this.enemies,u=>!u.sealed);if(i){let u=r?Ft(e,r):e.a;s&&Ye(e,s)<3.6&&(u=Ft(e,s));let f=t?Math.min(6,Ye(e,t)):1.25;if(t&&(u=Ft(e,t)),this.link={x:e.x+Wi(u)*f,z:e.z+pi(u)*f,left:9,anchor:null},t){let d=this.link;d.safeX=e.x,d.safeZ=e.z,this.nav.resolve(d),s=js(d,this.things,p=>p.kind==="crystal"&&!p.lit)}if(s&&Ye(t?this.link:e,s)<(t?2.4:3.6)&&(this.link.anchor=s),this.polar&&!this.link.anchor&&Ye(this.link,this.polar)<9){let d=this.polar;this.reverse++,this.fx("beam",this.link,{end:d,link:!0}),this.blast(d,4.4,69,"#3eebff",e),this.shots=this.shots.filter(p=>Ye(p,d)>4.4),this.fx("link",d),this.say("Flux reversal","Marked target bursts \u2022 shots cleared",1.2)}this.polar=null,$a(this.link),e.a=u,this.fx("portal",this.link),this.blast(this.link,3.3,27,"#ef60ff",e);return}let a=this.link,o=a||e;if(a){if(this.armor>=3&&!a.anchor&&this.sync>=100){this.sync=0,this.supers++,this.shots=[];for(let d of this.players)d.inv=Math.max(d.inv,1.25);this.fx("super",a,{i:e.hero}),this.say("Rift storm","The sky splits open",1.15);let u={x:a.x,z:a.z},f=this.enemies.filter(d=>d.hp>0&&!d.sealed&&Ye(d,a)<22).sort((d,p)=>Ye(d,a)-Ye(p,a)).slice(0,6);f.length||f.push(u);for(let d=0;d<6;d++){let p=f[d%f.length],x=d*2.4,m=f.length===1?2:0,g={x:p.x+m*Wi(x),z:p.z+m*pi(x)};this.sequence.push({...g,from:u,i:e.i,delay:.1+.115*d,kind:"bolt"}),u=g}}else this.armor>=3&&!a.anchor&&(this.sync=Math.min(100,this.sync+21));this.links++,this.fx("beam",e,{end:a,link:!0}),this.fx("link",a),a.anchor&&!a.anchor.lit&&(a.anchor.lit=!0,this.crystals++,this.fx("crystal",a.anchor),this.crystals===2?(this.emit("voice",{id:"vault",priority:3}),this.things.push({kind:"chest",x:this.nav.vault.x,z:this.nav.vault.z-2}),this.say("Vault unlocked","Walk to the gold chest")):this.say("One more crystal","Open a portal beside the other diamond")),this.blast(a,4.6+this.stats.link,Math.round(55*(1+this.stats.link)),"#fe7bff",e)}let l=a?.anchor?[a.anchor]:this.enemies.filter(u=>u.hp>0&&!u.sealed).sort((u,f)=>Ye(u,o)-Ye(f,o)).slice(0,a?4:1);t&&!a&&(l=[t]),l.length||(l=[null]);let c=new Set,h=new Set;for(let u of l){let f=u?Ft(o,u):e.a;e.a=a?Ft(e,a):f;let d=a?.anchor||{x:o.x+Wi(f)*27,z:o.z+pi(f)*27};this.fx("beam",o,{end:d,link:!!a});for(let p of this.blocks)p.hp>0&&!h.has(p)&&Ye(p,o)<14&&pi(f-Ft(o,p))>0&&Math.abs(Wi(f-Ft(o,p))*Ye(p,o))<p.rad+.46&&(h.add(p),this.smash(p,a?90:32,e));for(let p of this.enemies){let x=p.x-o.x,m=p.z-o.z;c.has(p)||x*Wi(f)+m*pi(f)<-.1||Math.abs(x*pi(f)-m*Wi(f))>p.rad+(a?1.05:.48)||(!a&&!c.size&&!p.sealed&&(this.polar={x:p.x,z:p.z,left:5}),this.damage(p,a?90*(1+this.stats.link):47,e,.25),c.add(p))}}a||this.fx("laser",e),this.link=null}control(e,t,i){if(e.hp<=0)return;for(let c of["kick","punch"])t.tap(c)&&(e.queued={key:c,aim:t.aim,until:this.t+.27});if(e.freeze>0&&(e.freeze-=i,!t.tap("dodge")&&!t.tap("power")&&!t.tap("special")&&!t.tap("swap")))return;let s=e.mech,r=e.counter>0,a=e.cool[e.hero]>0;Yc(e,["counter","feedback","boost","flight","escape"],i),r&&!e.counter&&(e.result="WINDOW CLOSED",e.feedback=.38,this.fx("miss",e)),e.flight&&(Hi(e,e.jet,i*9),this.nav.resolve(e)),Yc(e,["inv","hit","cd","atk","seq","dash","dodging","cast","mech","air"],i),s&&!e.mech&&this.fx("mechEnd",e),e.y=e.air?1.56*Math.sin((1-e.air/.98)*Math.PI)**.68:0,e.flight&&(e.y+=1.34*Wi(Xc*e.flight/.59)),a&&e.cool[e.hero]<=i&&this.cue("powerReady",e),e.cool[0]=Math.max(0,e.cool[0]-i),e.cool[1]=Math.max(0,e.cool[1]-i),!this.duo&&t.tap("swap")&&!e.dodging&&(e.hero=1-e.hero,e.air=e.y=e.jabs=0,e.atk=e.cd=0,e.combo=0,e.cast=0,e.queued=null,e.mech=0,this.fx("swap",e));let o=Math.hypot(t.x,t.z);if(o>.05&&!e.dodging&&(!e.atk||e.atk<e.length*.63)&&(e.a=Math.atan2(t.x,t.z)),t.tap("dodge")&&!e.dash){o>.05?e.a=Math.atan2(t.x,t.z):t.aim&&(e.a=Ft(e,t.aim));let c=this.enemies.find(h=>h.gold&&h.wind>0&&h.wind<=.265&&Ye(h,e)<h.radius+.15);c&&(e.counter=.88,this.evades++,this.fx("perfectEvade",e),c.wind=0,c.atk=.24,c.cd=1.6,c.stun=.56,this.armor>=4&&this.blast(e,4.8,40,"#ffd65d",e)),e.dash=.73*.76**this.stats.dash,e.dodging=.19,e.inv=.33,e.atk=e.cd=0,e.queued=null,this.tutorial[2]=1,e.y=e.air=e.jabs=0,this.fx("dodge",e,{a:e.a,i:e.hero}),(this.armor||this.stats.dash)&&this.blast(e,2.7,16*this.stats.dash+(this.armor?22:0),"#ffcd48")}if(e.dodging){Hi(e,e.a,i*(this.armor>=5?23:20)),this.armor>=5&&e.dodging<=i&&(this.shots=this.shots.filter(c=>Ye(e,c)>3),this.fx("ring",e,{r:3,c:"#66ebff"}));return}e.move=o,e.run+=i*o*14;let l=i*(e.atk>0?4.2:7.48);if(e.x+=t.x*l,e.z+=t.z*l,$a(e),t.tap("power")&&this.ability(e,t.aim),t.tap("special")&&this.armor>=2&&e.meter>=99.9&&!e.mech&&(e.meter=0,e.inv=1.15,e.hero?(this.fx("nova",e),this.blast(e,10,165,"#ec8aff"),this.shots=[],this.players.forEach(c=>{c.hp>0&&this.heal(c,18)})):(e.mech=11,this.fx("mech",e),this.blast(e,4,75,"#7cffff"))),!e.cd){let c=e.queued?.until>=this.t?e.queued.key:e.air>.36?"":t.held("kick")?"kick":t.held("punch")?"punch":"";c&&this.strike(e,c==="kick",e.queued?.until>=this.t?e.queued.aim:t.aim),e.queued=null}}hurt(e,t){if(!(e.inv||e.hp<=0)){if(t=Math.ceil(t*(1-this.stats.guard)*(this.hard?1.35:1)*(e.mech?.5:1)),e.hp=Math.max(0,e.hp-t),e.hit=.26,e.inv=.83,this.combo=0,this.chain=0,this.fx("hurt",e,{n:t}),e.hp<this.hp*.35&&!e.escape){this.relief=2.1,e.escape=11,this.waveIn=Math.max(this.waveIn,2.4),this.emit("voice",{id:"danger",priority:2});for(let i of this.enemies)!i.boss&&!i.nest&&!i.wind&&Ye(i,e)<3&&(i.force=9,i.heading=Ft(e,i))}!e.hp&&this.armor>=3&&!e.reborn&&(e.reborn=!0,this.heal(e,this.hp*.4),e.inv=2,this.blast(e,6,100,"#ff7722"),this.say("Ember Heart","Back on your feet!"))}}zone(e,t,i,s,r,a=null){this.zones.push({x:e,z:t,r:i,delay:s,max:s,dmg:r,shape:a})}fire(e,t,i){this.shots.push({x:e.x,z:e.z,a:t,speed:i,dmg:e.boss?14:9,left:4})}enemy(e,t){if(e.hp<=0||e.kind==="dummy")return;if(Yc(e,["hit","stun","spawn","cd","atk","resist"],t),e.age+=t,e.move=0,e.lift>0?(e.lift=Math.max(0,e.lift-t),e.y=1.97*Math.sin((1-e.lift/.94)*Math.PI)**.68):e.y=0,e.force>.5&&(Hi(e,e.heading,e.force*t),e.force*=.912,e.ram)){let h=this.blocks.find(f=>f.hp>0&&Ye(f,e)<f.rad+e.rad+.27),u=h||js(e,this.enemies,f=>f!==e&&!f.sealed&&Ye(f,e)<f.rad+e.rad+.13);u&&(e.ram=!1,e.force=0,this.rams++,this.fx("ricochet",u),h?this.smash(h,80,e):this.damage(u,32,e,.48),this.damage(e,13,u))}if(e.spawn||e.stun||e.lift)return;let i=js(e,this.players);if(!i)return;let s=Ye(e,i),r=e.kind,a=Ft(e,i),o=r==="seer",l=r==="brute",c=r==="hound";if(e.nest){if(e.lock)return;!e.cd&&this.enemies.length<31&&(this.spawn(this.rand()<.26?"hound":"imp",e.x+.55,e.z+.25),e.cd=3.3-.22*this.b,this.fx("ring",e,{c:"#fa55c0",r:1.9}));return}if(e.sealed){if(this.prisons.some(h=>h.hp>0)){e.a=a,e.cd||(this.zone(i.x,i.z,1.92,1.4,13),e.cd=2.6);return}e.sealed=!1,e.resist=0,e.cd=1.35,this.fx("bark",e),this.emit("voice",{id:"rescue",priority:5}),this.say("Free at last!","Finish the Collector!",1.6)}if(e.boss&&e.hp<=e.max*.51&&!e.phase){this.emit("voice",{id:"phase"+this.b,priority:4}),e.phase=!0,e.resist=2.55,this.say("Rift surge","Boss shielded \u2022 dodge the counterattack!",2.4);for(let h=0;h<2+this.b;h++)this.spawn(h%2?"hound":"imp",this.active.x+Math.sin(6.28*h/(2+this.b))*8,this.active.z+Math.cos(6.28*h/(2+this.b))*5);if(r==="king"){e.x=this.active.x,e.z=this.active.z-4,e.sealed=!0,e.wind=0,e.rushing=0,this.prisons=[this.spawn("nest",e.x-7.5,e.z+4),this.spawn("nest",e.x+7.5,e.z+4)];for(let h of this.prisons)h.lock=!0,h.spawn=0;this.say("Break the locks!","Strike the gold padlocks on the ground",2.15),this.fx("yip",e)}this.fx("boss",e)}if(e.wind>0){if(e.gold&&e.wind>.265&&e.wind-t<=.265&&this.cue("counterTell",e,!0),e.wind=Math.max(0,e.wind-t),!e.wind){if(e.atk=.32,e.attack==="bolt"){for(let h=-e.fan;h<=e.fan;h++)this.fire(e,e.a+h*.23,e.boss?7:6.35);this.fx("shot",e)}else if(e.attack==="rush")e.rushing=.27,this.fx("slam",e);else if(e.attack==="smash"){this.fx("slam",e),this.fx("ring",e,{r:e.radius,c:"#ff4f69"});for(let h of this.players)Ye(h,e)<e.radius+.15&&this.hurt(h,e.boss?19:l?14:8)}else if(e.attack==="wheel"){let h=e.spokes;for(let u=0;u<h;u++)this.fire(e,e.a+u*Xc*2/h,5.8);this.fx("shot",e)}e.cd=e.boss?e.phase?.78:1.08:o?2.05:1.15+this.rand()*.35}return}if(e.rushing>0){e.rushing-=t,Hi(e,e.a,t*e.distance/.27);for(let h of this.players)Ye(e,h)<e.rad+.52&&this.hurt(h,e.boss?17:10);return}if(!(e.atk>.1)){if(e.a=a,!e.cd&&(e.boss||s<(l?2.25:c?5.5:o?10:1.46))){if(!e.boss&&this.enemies.filter(u=>u.wind>0||u.rushing>0).length>=(this.duo?6:4))return;e.seq++;let h=o?"bolt":c?"rush":"smash";if(e.boss){let f={gaoler:["grid","smash","rain","rush","grid"],admiral:["wheel","rush","bolt","wheel","grid"],stag:["rush","smash","rain","bolt"],volt:["bolt","grid","rush","wheel"],forge:["rain","smash","grid","rain"],king:["wheel","grid","rush","rain","smash","bolt"]}[r];h=f[(e.seq-1)%f.length],h==="smash"&&s>4.5&&(h="rush")}if(e.attack=h,e.duration=e.wind=e.boss?e.phase?.8:1:l?.86:c?.7:o?.72:.54,e.spokes=e.phase?18:12,e.gold=h==="smash"&&!e.boss,e.radius=e.boss?4.15:l?2.64:1.76,e.distance=Math.min(e.boss?12:6.3,s+1.4),e.fan=e.boss?e.phase?4:2:0,h==="rain")for(let u=0;u<(e.phase?8:5);u++){let f=this.players[u%this.players.length];this.zone(u<this.players.length?f.x:this.active.x+20*this.rand()-10,u<this.players.length?f.z:this.active.z+12*this.rand()-6,r==="forge"?2.55:2.1,e.wind+u*.115,15)}if(h==="grid"){let u=e.seq%3!==0;for(let f=-2;f<=2;f++){let d=f*(u?4.7:3.55)+(this.rand()-.5);this.zone(this.active.x+(u?d:0),this.active.z+(u?0:d),u?1:.79,e.wind+.14,16,u?"v":"h")}}!e.gold&&(e.boss||c||o)&&this.cue("unblockableTell",e)}else if(s>(o?6:l?1.65:e.boss?2.2:1.04)||o&&s<3.6){e.move=1,e.run+=t*11;let h=e.boss||o||s<3.3?0:e.lane*.49;Hi(e,Ft(e,this.nav.steer(e,i))+h,(o&&s<3.6?-1:1)*t*(e.boss?2.85:l?2.05:o?2.42:c?4.15:3.15)*(.99+.045*this.b))}}}detonations(e){let t=this.zones;this.zones=[];for(let i of t){if(!i.detonate){this.zones.push(i);continue}if(i.delay-=e,i.delay>0){this.zones.push(i);continue}this.cascades++,this.blast(i,i.r,i.dmg,"#ffaf3c"),this.fx("slam",i)}}battle(e){if(this.danger(e),this.trail&&(this.trailStep(e),this.clear))return;this.waveIn-=e,this.relief<=0&&this.enemies.length<(this.trail?14:this.duo?26:20)&&!this.doneWaves&&!this.schedule.length&&(this.waveIn<=0||this.wave&&this.enemies.every(i=>i.nest||i.hp<=0)&&this.elapsed-this.lastWave>1.45)&&this.nextWave(),this.schedule=this.schedule.filter(i=>i.at>this.elapsed?!0:(this.spawn(i.kind,i.x,i.z),!1));for(let i of this.enemies)this.enemy(i,e);for(let i=0;i<this.enemies.length;i++){let s=this.enemies[i];for(let r=0;r<i;r++){let a=this.enemies[r],o=s.x-a.x,l=s.z-a.z,c=s.rad+a.rad;if(Math.abs(o)>=c||Math.abs(l)>=c)continue;let h=Math.hypot(o,l)||.001;if(h>=c)continue;let u=(c-h)*.35/h;!s.nest&&!s.wind&&(s.x+=o*u,s.z+=l*u,$a(s)),!a.nest&&!a.wind&&(a.x-=o*u,a.z-=l*u,$a(a))}}for(let i of this.enemies){if(!i.nest&&!i.rushing&&!i.wind)for(let s of this.players){if(s.dodging)continue;let r=Ye(s,i),a=i.rad+(s.mech?.77:.5);r<a&&Hi(i,Ft(s,i),(a-r)*.61)}this.nav.resolve(i)}this.detonations(e),this.zones=this.zones.filter(i=>{if(i.detonate||(i.delay-=e,i.delay>0))return!0;if(i.friendly)this.blast(i,i.r,i.dmg,"#ffc03b",null);else{for(let s of this.players)(i.shape==="v"?Math.abs(s.x-i.x)<i.r&&Math.abs(s.z-i.z)<7:i.shape==="h"?Math.abs(s.z-i.z)<i.r&&Math.abs(s.x-i.x)<11:Ye(i,s)<i.r)&&this.hurt(s,i.dmg);this.fx("slam",i),this.fx("ring",i,{r:i.r,c:"#ff6849",shape:i.shape})}return!1}),this.shots=this.shots.filter(i=>{if(i.left-=e,i.x+=Wi(i.a)*i.speed*e,i.z+=pi(i.a)*i.speed*e,i.left<=0)return!1;for(let s of this.players)if(s.hp>0&&!s.dodging&&Ye(i,s)<.62)return this.hurt(s,i.dmg),!1;return!0});let t=this.enemies.find(i=>i.boss&&i.hp<=0);this.enemies=this.enemies.filter(i=>i.hp>0),(t||!this.enemies.length&&this.doneWaves&&!this.schedule.length)&&(this.active.done=!0,this.pulseBark=this.t+.42,this.active.role==="seal"&&(this.seals++,this.fx("unlock",this.active)),this.clear=!0,this.shots=[],this.zones=this.zones.filter(i=>i.detonate),this.enemies=[],this.link=null,this.wait=.74,this.players.forEach(i=>{i.hp>0&&this.heal(i,12+(this.save.rare>=3?8:0))}),this.boss?this.b!==4?(this.things.push({kind:"gear",x:t.x,z:t.z}),this.say("Armor dropped","Collect the golden armor")):this.say("The cage breaks!","Shuki! Taco!"):this.power?this.say(this.r===1?"Seal recovered":"Trail clear",this.kills+" foes defeated",1.25):(this.power=!0,this.say("Twin gifts","Portal magic & laser gauntlet")))}exitDoors(){this.boss&&(this.gate=!0,this.wait=.6,this.things.push({kind:"gate",label:"Next world",x:this.nav.boss.x,z:this.nav.boss.z-5.5}),this.fx("gate",this.nav.boss)),this.release(),this.clear=!1}pickups(e){for(let t of this.things){if(t.gone)continue;let i=this.players.find(s=>s.hp>0&&Ye(s,t)<1.46);if(t.kind==="gate"&&(t.fill=i?(t.fill||0)+e:0),!!i){if(t.clue&&(t.gone=!0),t.kind==="heart"&&i.hp<this.hp&&(this.heal(i,20),t.gone=!0),t.kind==="gear"&&!this.wait){t.gone=!0,this.armor=this.b>=5?this.b-1:this.b,this.mode="gear",this.fx("armor",t),this.players.forEach(s=>{this.heal(s,this.hp),s.meter=100}),this.b===3&&(this.sync=55);return}if(t.kind==="gate"&&t.fill>.52&&!this.wait){this.mode="story";return}if(t.kind==="cache"&&(this.nav.stash.done=!0,t.gone=!0,this.fx("pickup",t),this.players.forEach(s=>{this.heal(s,45),s.meter=100}),this.say("Hidden cache","Health and special restored")),t.kind==="chest"){this.nav.vault.done=!0,this.chests++,this.fx("chest",t),this.repeatRelic=this.save.rare>=al.length,this.save.rare=Math.min(al.length,this.save.rare+1),this.heal(i,40),this.mode="relic",this.emit("save",{}),t.gone=!0;return}}}this.things=this.things.filter(t=>!t.gone)}cue(e,t,i=!1){let s=Math.min(...this.players.map(o=>Ye(t,o))),r=i?5:e==="trap"?4:e==="powerReady"?1:3;if(r===1&&this.t<this.readyTime||this.t<this.tellTime&&r<=this.lastPriority)return;let a=r*20-s;(!this.pendingCue||a>this.pendingCue.rank)&&(this.pendingCue={name:e,x:t.x,z:t.z,priority:r,rank:a})}soundThreat(){let e=this.pendingCue;e&&(this.pendingCue=null,this.lastPriority=e.priority,e.priority===1?this.readyTime=this.t+.72:this.tellTime=this.t+.26,this.fx(e.name,e))}devices(e){for(let t of this.plates)if(t.cool=Math.max(0,t.cool-e),this.b===6)for(let i of this.players)i.hp>0&&!i.boost&&Ye(i,t)<1.55&&(i.move||i.dodging)&&(i.boost=1.4,i.flight=.59,i.inv=Math.max(i.inv,.59),i.jet=i.a,this.jetFlights++,this.fx("launchPad",t),this.fx("ring",t,{r:1.8,c:"#71efff"}));else if(t.pulse>0){if(t.pulse=Math.max(0,t.pulse-e),!t.pulse){t.cool=3.2,this.fx("slam",t),this.traps++;for(let i of this.players)Ye(i,t)<1.95&&this.hurt(i,14);for(let i of this.enemies)Ye(i,t)<1.95&&this.damage(i,88,t,.62)}}else!t.cool&&this.players.some(i=>i.hp>0&&Ye(i,t)<2.4)&&(t.pulse=.87,this.cue("trap",t))}tick(e,t){if(this.mode==="play"){if(this.stall>0)return this.stall-=e,!1;this.memory&&this.elapsed>.4&&(this.memory=!1,this.save.lost=!1,this.emit("save",{}),this.emit("voice",{id:"retry",priority:3})),this.pulseBark&&this.t>this.pulseBark&&(this.pulseBark=0,this.fx("yip",this.nav.vault)),this.relief=Math.max(this.relief-e,0),this.polar&&(this.polar.left-=e)<=0&&(this.polar=null),this.t+=e,this.elapsed+=e,this.b&&(this.time+=e),this.chain>0&&(this.chain-=e,this.chain<=0&&(this.combo=0)),this.link&&(this.link.left-=e)<=0&&(this.link=null),this.wait=Math.max(0,this.wait-e);for(let i=this.players.length-1;i>=0;i--){let s=this.players[i];this.control(s,t[i],e),this.nav.resolve(s)}if(!this.b)return this.enemies.forEach(i=>Yc(i,["hit"],e)),!this.clear&&this.tutorial.every(Boolean)&&(this.clear=!0,this.wait=.5,this.fx("bark",{x:0,z:0})),this.clear&&!this.wait&&(this.mode="story"),!0;if(this.aftershocks(e),this.explore(e),this.devices(e),this.active&&!this.clear?this.battle(e):this.detonations(e),this.soundThreat(),this.players.every(i=>i.hp<=0))return this.mode="fail",!0;for(let i of this.players)i.hp<=0&&(Ye(i,this.players[1-i.i])<2.3||this.clear?i.revive+=e:i.revive=Math.max(0,i.revive-e*.5),i.revive>=1.4&&(this.heal(i,this.hp*.4),i.inv=2,i.revive=0));return this.active&&this.clear&&!this.wait&&!this.gate&&(this.boss?this.b===4&&(this.mode="story"):this.trail||this.active.role==="wild"?(this.release(),this.clear=!1):this.powerShown?this.draft():(this.mode="power",this.powerShown=!0)),this.mode==="play"&&this.pickups(e),!0}}};var Cn=(n,e)=>"<kbd>"+We.label(n,e)+"</kbd>",rx=(n,e)=>{let t=n.hero,i=n.i,s=n.mech>0,r=En(100*n.hp/e.hp,0,100),a=n.cool[t],o=e.power?Cn(i,"power")+(t?" Portal":" Laser")+(a?" "+a.toFixed(1):""):"";return e.armor>=2&&(o+=" &nbsp; "+Cn(i,"special")+" "+(s?Math.ceil(n.mech)+"s":n.meter>=99.9?t?"Nova":"Mech":Math.floor(n.meter)+"%")),e.duo||(o+=" &nbsp; "+Cn(0,"swap")+" Swap"),'<div class="fighter f'+i+'" style="--c:'+Zc[t]+'"><div class="portrait kid'+t+'"></div><div class="vitals2"><div class="tag2"><b>'+(e.duo?"P"+(i+1)+" \xB7 ":"")+N1[t]+"</b><em>"+Math.ceil(n.hp)+" <span>/ "+e.hp+'</span></em></div><div class="health"><span style="width:'+r+'%"></span></div>'+(e.armor>=2?'<div class="meter"><span style="width:'+n.meter+'%"></span></div>':"")+(o?'<div class="actions">'+o+"</div>":"")+"</div></div>"};function ax(n){return n.b?n.gate?"Enter the world rift":n.prisons?.some(e=>e.hp>0)?"Break the gold padlocks":n.vault?n.crystals===2?"Vault unlocked":"Link the diamonds \u2022 "+n.crystals+" / 2":n.trail?"Stand on the prints \u2022 "+n.tracked+" / 4":n.boss?n.clear?"Collect the armor":n.name:n.active?n.active.role==="wild"?"Road ambush":n.enemies.some(e=>e.nest)?"Destroy the nests":"Wave "+Math.max(1,n.wave)+" / "+n.totalWaves:n.seals>=2?"Find the guardian":"Gather seals \u2022 "+n.seals+" / 2":"Strike both ways & dodge"}function ox(n){let e=n.players[0],t=n.duo?1:0,i=" &nbsp; \xB7 &nbsp; ";if(!n.b&&We.soloKeys()&&!n.duo)return"Click to move \u2022 "+(n.tutorial[0]?"\u2713 ":"")+"RMB / J punch \u2022 "+(n.tutorial[1]?"\u2713 ":"")+"Q / K kick \u2022 "+(n.tutorial[2]?"\u2713 ":"")+"Space / L dodge";if(!n.b)return["punch","kick","dodge"].map((a,o)=>(n.tutorial[o]?"\u2713 ":Cn(0,a)+" ")+["Punch","Kick","Dodge"][o]).join(i)+(t?i+"P2 "+["punch","kick","dodge"].map(a=>Cn(1,a)).join(" "):"");if(n.players.some(a=>a.hp<=0))return"Stay close to revive your sibling";let s=n.players.find(a=>a.counter>0);if(s)return"Perfect dodge \u2022 "+Cn(s.i,"punch")+" or "+Cn(s.i,"kick")+" to counter!";let r=n.players.find(a=>a.air>0);if(r)return"Sky break! &nbsp; "+Cn(r.i,"kick")+" Slam &nbsp; or &nbsp; "+Cn(r.i,"punch")+" Flurry";if(n.b===1&&n.active&&n.elapsed<5.5&&n.active.role==="start")return"\u25C6 Gold fills \u2192 dodge, then strike &nbsp; \u2022 &nbsp; Red lanes \u2192 evade";if(n.link)return"<b>"+Math.ceil(n.link.left)+"s</b> &nbsp; "+(!t&&e.hero?Cn(0,"swap")+" Swap &nbsp; \u2192 &nbsp; ":"")+Cn(0,"power")+" Fire through the portal";if(n.vault&&n.crystals<2)return"Yuki "+Cn(t,"power")+" beside a diamond &nbsp; \u2192 &nbsp; Preston "+Cn(0,"power")+" laser";if(n.polar&&!n.link&&!n.vault)return"Flux mark "+Math.ceil(n.polar.left)+"s \u2022 Yuki can burst the mark with a portal";if(n.nav.walls.some(a=>!a.broken&&Ye(e,a)<6.1))return"Break the cracked wall &nbsp; \u2022 &nbsp; Hit a reactor for a chain blast";if(n.armor>=3&&n.sync>=100)return"Rift storm ready &nbsp; \u2022 &nbsp; Link portal + laser";if(n.active&&n.b===1&&n.active.role==="start")return Cn(0,"punch")+" "+Cn(0,"punch")+" "+Cn(0,"kick")+" &nbsp; Launch"+i+Cn(0,"kick")+" Slam";if(!n.active){let a=n.objective();if(a){let o=n.nav.steer(e,a);return'<span class="smallgem">'+"\u2192\u2198\u2193\u2199\u2190\u2196\u2191\u2197"[(Math.round(Math.atan2(o.z-e.z,o.x-e.x)*4/Math.PI)+8)%8]+"</span> &nbsp; "+(a.label||a.name||(a.kind==="crystal"?"Diamond":a.kind==="gear"?"Armor":"Chest"))+" &nbsp; "+Math.round(Ye(e,a))+" m"}}return""}function U1(n,e,t,i){let s=e.enemies.find(h=>h.boss),r=ox(e);n.querySelector(".readouts")||(n.innerHTML='<div class="readouts"></div><div class="alerts"></div>'+(e.b?'<button class="mini" tabindex="-1" aria-label="Open world map"><canvas width="240" height="240"></canvas><span>G &nbsp; MAP</span></button>':""),e.b&&(n.querySelector(".mini").onclick=i));let a=e.players.map(h=>rx(h,e)).join("")+'<div class="compass"><small>'+sa[e.b]+" &nbsp; / &nbsp; "+(e.boss?"Guardian":e.name)+"</small><h3>"+ax(e)+"</h3>"+(s?'<div class="bossbar"><span style="width:'+100*s.hp/s.max+'%"></span></div>':"")+"</div>";r&&(a+='<div class="help2">'+r+"</div>"),e.combo>=4&&e.chain>0&&(a+='<div class="chain2"><i>'+e.combo+'</i> \xD7<div style="width:'+e.chain*50+'%"></div></div>'),e.armor>=3&&(a+='<div class="resonance">RIFT STORM &nbsp; '+Math.floor(e.sync)+'%<div style="width:'+e.sync+'%"></div></div>');let o=t&&e.t<t.until?'<div class="toast"><h3>'+t.text+"</h3><span>"+t.sub+"</span></div>":"",l=n.firstChild,c=n.children[1];l.last!==a&&(l.innerHTML=a,l.last=a),c.last!==o&&(c.innerHTML=o,c.last=o),e.b&&qc(n.querySelector("canvas"),e,!1)}var $c=new Int8Array(4),ol={castLamps:{value:new Float32Array(16)},castLampColors:{value:new Float32Array(12)},castLampCount:{value:0}};function gs(n){return Object.assign(n.uniforms,ol),n}function F1(n){let e=n?.sparks?.value,t=n?.chroma?.value,i=ol.castLamps.value,s=ol.castLampColors.value,r=0;if(e&&t){for(let a=0;a<Math.min(e.length,t.length);a++){let o=e[a];if(o.w<=.016||o.z<=0)continue;let l=r;for(let c=0;c<r;c++){let h=e[$c[c]],u=o.x-h.x,f=o.y-h.y;if(u*u+f*f<.55){l=c;break}}l<r&&e[$c[l]].w>=o.w||l!==4&&(l===r&&r++,$c[l]=a)}for(let a=0;a<r;a++){let o=$c[a],l=e[o],c=t[o];i[a*4]=l.x,i[a*4+1]=l.y,i[a*4+2]=l.z,i[a*4+3]=Math.min(.85,l.w),s[a*3]=c.r,s[a*3+1]=c.g,s[a*3+2]=c.b}}for(let a=r;a<ol.castLampCount.value;a++)i[a*4+3]=0;ol.castLampCount.value=r}var Kc=`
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
`;var vm=0,H0=1,ym=2;var xa=1,_m=2,Ao=3,Ts=0,gn=1,Tn=2,va=0,Eo=1,rr=2,W0=3,q0=4,bm=5;var ya=100,Mm=101,Sm=102,wm=103,Tm=104,Am=200,Em=201,Cm=202,Rm=203,X0=204,Y0=205,Pm=206,Im=207,Lm=208,km=209,Dm=210,Nm=211,Um=212,Fm=213,Om=214,Ch=0,Rh=1,Ph=2,fo=3,Ih=4,Lh=5,kh=6,Dh=7,Yl=0,zm=1,Bm=2,As=0,j0=1,Z0=2,$0=3,K0=4,J0=5,Q0=6,ed=7;var td=300,ar=301,Er=302,jl=303,Zl=304,po=1e3,ys=1001,Nh=1002,Jt=1003,hu=1004;var nd=1005;var $n=1006,Vm=1007;var or=1008;var Gn=1009,id=1010,sd=1011,Co=1012,uu=1013,$i=1014,_i=1015,bi=1016,fu=1017,du=1018,_a=1020,rd=35902,ad=35899,od=1021,ld=1022,Ki=1023,bs=1026,Es=1027,pu=1028,mu=1029,Cr=1030,gu=1031;var xu=1033,$l=33776,Kl=33777,Jl=33778,Ql=33779,vu=35840,yu=35841,_u=35842,bu=35843,Mu=36196,Su=37492,wu=37496,Tu=37488,Au=37489,ec=37490,Eu=37491,Cu=37808,Ru=37809,Pu=37810,Iu=37811,Lu=37812,ku=37813,Du=37814,Nu=37815,Uu=37816,Fu=37817,Ou=37818,zu=37819,Bu=37820,Vu=37821,Gu=36492,Hu=36494,Wu=36495,qu=36283,Xu=36284,tc=36285,Yu=36286;var xl=2300,Uh=2301,Ah=2302,k0=2303,D0=2400,N0=2401,U0=2402;var Gm=3200;var nc=0,Hm=1,lr="",Rn="srgb",ua="srgb-linear",vl="linear",Pt="srgb";var Eh=7680;var Wm=519,qm=512,Xm=513,Ym=514,cd=515,jm=516,Zm=517,hd=518,ud=519,$m=35044,Ji=35048;var fd="300 es",Ii=2e3,mo=2001;function lx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var cx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cx.Float16Array=Float16Array);function hx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Km(){let n=yl("canvas");return n.style.display="block",n}var O1={},go=null;function dd(...n){let e="THREE."+n.shift();go?go("log",e,...n):console.log(e,...n)}function Jm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=Jm(n);let e="THREE."+n.shift();if(go)go("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=Jm(n);let e="THREE."+n.shift();if(go)go("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _s(...n){let e=n.join(" ");e in O1||(O1[e]=!0,tt(...n))}function Qm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var eg={[Ch]:Ch,[Ph]:kh,[Ih]:Ih,[fo]:Lh,[Rh]:Rh,[kh]:Ph,[Dh]:Dh,[Lh]:fo},Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var a0=Math.PI/180,Fh=180/Math.PI;function Ro(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function ux(n,e){return(n%e+e)%e}function o0(n,e,t){return(1-t)*n+t*e}function ju(n){return Math.pow(2,Math.floor(Math.log2(n)))}function pd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=pd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function dx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=pd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var _d=class _d{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_d.prototype.isVector2=!0;var Se=_d,Qt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,o=Math.sin(o*y)/_,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bd=class bd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(z1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(z1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return l0.copy(this).projectOnVector(e),this.sub(l0)}reflect(e){return this.sub(l0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bd.prototype.isVector3=!0;var U=bd,l0=new U,z1=new Qt,Md=class Md{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],_=s[4],S=s[7],w=s[2],M=s[5],v=s[8];return r[0]=a*x+o*y+l*w,r[3]=a*m+o*_+l*M,r[6]=a*g+o*S+l*v,r[1]=c*x+h*y+u*w,r[4]=c*m+h*_+u*M,r[7]=c*g+h*S+u*v,r[2]=f*x+d*y+p*w,r[5]=f*m+d*_+p*M,r[8]=f*g+d*S+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(c0.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(c0.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(c0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Md.prototype.isMatrix3=!0;var Je=Md,c0=new Je,B1=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),V1=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function px(){let n={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pt&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===lr?vl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ua]:{primaries:e,whitePoint:i,transfer:vl,toXYZ:B1,fromXYZ:V1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:B1,fromXYZ:V1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var yt=px();function er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ka,Oh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ka===void 0&&(Ka=yl("canvas")),Ka.width=e.width,Ka.height=e.height;let s=Ka.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ka}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=er(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(er(t[i]/255)*255):t[i]=er(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mx=0,xo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Ro(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(h0(s[a].image)):r.push(h0(s[a]))}else r=h0(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function h0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var gx=0,u0=new U,Kn=class n extends Ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ys,s=ys,r=$n,a=or,o=Ki,l=Gn,c=n.DEFAULT_ANISOTROPY,h=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Ro(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(u0).x}get height(){return this.source.getSize(u0).y}get depth(){return this.source.getSize(u0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case po:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case Nh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case po:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case Nh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=td;Kn.DEFAULT_ANISOTROPY=1;var Sd=class Sd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,S=(d+1)/2,w=(g+1)/2,M=(h+f)/4,v=(u+x)/4,b=(p+m)/4;return _>S&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=v/i):S>w?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=b/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sd.prototype.isVector4=!0;var Ct=Sd,zh=class extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends zh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_l=class extends Kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bh=class extends Kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var cu=class cu{constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,p,x,m)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ja.setFromMatrixColumn(e,0).length(),r=1/Ja.setFromMatrixColumn(e,1).length(),a=1/Ja.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xx,e,vx)}lookAt(e,t,i){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),gr.crossVectors(i,mi),gr.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),gr.crossVectors(i,mi)),gr.normalize(),Jc.crossVectors(mi,gr),s[0]=gr.x,s[4]=Jc.x,s[8]=mi.x,s[1]=gr.y,s[5]=Jc.y,s[9]=mi.y,s[2]=gr.z,s[6]=Jc.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],_=i[7],S=i[11],w=i[15],M=s[0],v=s[4],b=s[8],A=s[12],T=s[1],C=s[5],I=s[9],L=s[13],N=s[2],D=s[6],G=s[10],z=s[14],j=s[3],B=s[7],q=s[11],O=s[15];return r[0]=a*M+o*T+l*N+c*j,r[4]=a*v+o*C+l*D+c*B,r[8]=a*b+o*I+l*G+c*q,r[12]=a*A+o*L+l*z+c*O,r[1]=h*M+u*T+f*N+d*j,r[5]=h*v+u*C+f*D+d*B,r[9]=h*b+u*I+f*G+d*q,r[13]=h*A+u*L+f*z+d*O,r[2]=p*M+x*T+m*N+g*j,r[6]=p*v+x*C+m*D+g*B,r[10]=p*b+x*I+m*G+g*q,r[14]=p*A+x*L+m*z+g*O,r[3]=y*M+_*T+S*N+w*j,r[7]=y*v+_*C+S*D+w*B,r[11]=y*b+_*I+S*G+w*q,r[15]=y*A+_*L+S*z+w*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*d-c*f,_=o*d-c*u,S=o*f-l*u,w=a*d-c*h,M=a*f-l*h,v=a*u-o*h;return t*(x*y-m*_+g*S)-i*(p*y-m*w+g*M)+s*(p*_-x*w+g*v)-r*(p*S-x*M+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*o-i*a,_=t*l-s*a,S=t*c-r*a,w=i*l-s*o,M=i*c-r*o,v=s*c-r*l,b=h*x-u*p,A=h*m-f*p,T=h*g-d*p,C=u*m-f*x,I=u*g-d*x,L=f*g-d*m,N=y*L-_*I+S*C+w*T-M*A+v*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/N;return e[0]=(o*L-l*I+c*C)*D,e[1]=(s*I-i*L-r*C)*D,e[2]=(x*v-m*M+g*w)*D,e[3]=(f*M-u*v-d*w)*D,e[4]=(l*T-a*L-c*A)*D,e[5]=(t*L-s*T+r*A)*D,e[6]=(m*S-p*v-g*_)*D,e[7]=(h*v-f*S+d*_)*D,e[8]=(a*I-o*T+c*b)*D,e[9]=(i*T-t*I-r*b)*D,e[10]=(p*M-x*S+g*y)*D,e[11]=(u*S-h*M-d*y)*D,e[12]=(o*A-a*C-l*b)*D,e[13]=(t*C-i*A+s*b)*D,e[14]=(x*_-p*w-m*y)*D,e[15]=(h*w-u*_+f*y)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=l*c,_=l*h,S=l*u,w=i.x,M=i.y,v=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+S)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(f+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+_)*v,s[9]=(m-y)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ja.set(s[0],s[1],s[2]).length(),o=Ja.set(s[4],s[5],s[6]).length(),l=Ja.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,u=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,t.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ii,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ii)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===mo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ii,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ii)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===mo)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};cu.prototype.isMatrix4=!0;var Ze=cu,Ja=new U,qi=new Ze,xx=new U(0,0,0),vx=new U(1,1,1),gr=new U,Jc=new U,mi=new U,G1=new Ze,H1=new Qt,mn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return G1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(G1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return H1.setFromEuler(this),this.setFromQuaternion(H1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var bl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yx=0,W1=new U,Qa=new Qt,Zs=new Ze,Qc=new U,ll=new U,_x=new U,bx=new Qt,q1=new U(1,0,0),X1=new U(0,1,0),Y1=new U(0,0,1),j1={type:"added"},Mx={type:"removed"},eo={type:"childadded",child:null},f0={type:"childremoved",child:null},d0=!0,p0=!0,oi=class n extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new mn,i=new Qt,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Je}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=d0,this.matrixWorldAutoUpdate=p0,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qa.setFromAxisAngle(e,t),this.quaternion.multiply(Qa),this}rotateOnWorldAxis(e,t){return Qa.setFromAxisAngle(e,t),this.quaternion.premultiply(Qa),this}rotateX(e){return this.rotateOnAxis(q1,e)}rotateY(e){return this.rotateOnAxis(X1,e)}rotateZ(e){return this.rotateOnAxis(Y1,e)}translateOnAxis(e,t){return W1.copy(e).applyQuaternion(this.quaternion),this.position.add(W1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(q1,e)}translateY(e){return this.translateOnAxis(X1,e)}translateZ(e){return this.translateOnAxis(Y1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qc.copy(e):Qc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zs.lookAt(ll,Qc,this.up):Zs.lookAt(Qc,ll,this.up),this.quaternion.setFromRotationMatrix(Zs),s&&(Zs.extractRotation(s.matrixWorld),Qa.setFromRotationMatrix(Zs),this.quaternion.premultiply(Qa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(j1),eo.child=e,this.dispatchEvent(eo),eo.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mx),f0.child=e,this.dispatchEvent(f0),f0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(j1),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,_x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,bx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),d0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),d0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),p0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),p0=e}};oi.DEFAULT_UP=new U(0,1,0);var ht=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sx={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function m0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=ux(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=m0(a,r,e+1/3),this.g=m0(a,r,e),this.b=m0(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let i=tg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return yt.workingToColorSpace(zn.copy(this),e),Math.round(xt(zn.r*255,0,255))*65536+Math.round(xt(zn.g*255,0,255))*256+Math.round(xt(zn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(zn.copy(this),t);let i=zn.r,s=zn.g,r=zn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Rn){yt.workingToColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,s=zn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(ra),Xi.s===0&&(Xi.h=ra.h),ra.s===0&&(ra.h=Xi.h);let i=o0(Xi.h,ra.h,t),s=o0(Xi.s,ra.s,t),r=o0(Xi.l,ra.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new De;De.NAMES=tg;var Ml=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yi=new U,$s=new U,g0=new U,Ks=new U,to=new U,no=new U,Z1=new U,x0=new U,v0=new U,y0=new U,_0=new Ct,b0=new Ct,M0=new Ct,Sl=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yi.subVectors(e,t),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yi.subVectors(s,t),$s.subVectors(i,t),g0.subVectors(e,t);let a=Yi.dot(Yi),o=Yi.dot($s),l=Yi.dot(g0),c=$s.dot($s),h=$s.dot(g0),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ks)===null?!1:Ks.x>=0&&Ks.y>=0&&Ks.x+Ks.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ks.x),l.addScaledVector(a,Ks.y),l.addScaledVector(o,Ks.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return _0.setScalar(0),b0.setScalar(0),M0.setScalar(0),_0.fromBufferAttribute(e,t),b0.fromBufferAttribute(e,i),M0.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_0,r.x),a.addScaledVector(b0,r.y),a.addScaledVector(M0,r.z),a}static isFrontFacing(e,t,i,s){return Yi.subVectors(i,t),$s.subVectors(e,t),Yi.cross($s).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),$s.subVectors(this.a,this.b),Yi.cross($s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;to.subVectors(s,i),no.subVectors(r,i),x0.subVectors(e,i);let l=to.dot(x0),c=no.dot(x0);if(l<=0&&c<=0)return t.copy(i);v0.subVectors(e,s);let h=to.dot(v0),u=no.dot(v0);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(to,a);y0.subVectors(e,r);let d=to.dot(y0),p=no.dot(y0);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(no,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Z1.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Z1,o);let g=1/(m+x+f);return a=x*g,o=f*g,t.copy(i).addScaledVector(to,a).addScaledVector(no,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ss=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ji):ji.fromBufferAttribute(r,a),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eh.copy(i.boundingBox)),eh.applyMatrix4(e.matrixWorld),this.union(eh)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cl),th.subVectors(this.max,cl),io.subVectors(e.a,cl),so.subVectors(e.b,cl),ro.subVectors(e.c,cl),!S0(wx,io,so,ro,th)))return!1;xr.subVectors(so,io),vr.subVectors(ro,so),aa.subVectors(io,ro);let t=[0,-xr.z,xr.y,0,-vr.z,vr.y,0,-aa.z,aa.y,xr.z,0,-xr.x,vr.z,0,-vr.x,aa.z,0,-aa.x,-xr.y,xr.x,0,-vr.y,vr.x,0,-aa.y,aa.x,0];return S0(t,io,so,ro,th)?(nh.crossVectors(xr,vr),t=[nh.x,nh.y,nh.z],S0(t,io,so,ro,th)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Js),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Js=[new U,new U,new U,new U,new U,new U,new U,new U],ji=new U,eh=new Ss,io=new U,so=new U,ro=new U,xr=new U,vr=new U,aa=new U,cl=new U,th=new U,nh=new U,oa=new U,wx=[1,0,0,0,1,0,0,0,1];function S0(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){oa.fromArray(n,r);let o=s.x*Math.abs(oa.x)+s.y*Math.abs(oa.y)+s.z*Math.abs(oa.z),l=e.dot(oa),c=t.dot(oa),h=i.dot(oa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var un=new U,ih=new Se,Tx=0,Zi=class extends Ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$m,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?pd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ih.fromBufferAttribute(this,t),ih.applyMatrix3(e),this.setXY(t,ih.x,ih.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dx(e,this.array)}};var wl=class extends Zi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tl=class extends Zi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Zi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ax=new Ss,hl=new U,w0=new U,_r=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ax.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);let t=hl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(hl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(w0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(w0)),this.expandByPoint(hl.copy(e.center).sub(w0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ex=0,Pi=new Ze,T0=new oi,ao=new U,gi=new Ss,ul=new Ss,xs=new U,sh=new U,rh=new U,Dt=class n extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lx(e)?Tl:wl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return T0.lookAt(e),T0.updateMatrix(),this.applyMatrix4(T0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(sh.addVectors(this.boundingBox.min,gi.min),rh.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(sh),this.boundingBox.expandByPoint(rh)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ul.setFromBufferAttribute(o),this.morphTargetsRelative?(sh.addVectors(gi.min,ul.min),rh.addVectors(gi.max,ul.max),gi.expandByPoint(sh),gi.expandByPoint(rh)):(gi.expandByPoint(ul.min),gi.expandByPoint(ul.max))}gi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xs.fromBufferAttribute(o,c),l&&(ao.fromBufferAttribute(e,c),xs.add(ao)),s=Math.max(s,i.distanceToSquared(xs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new U,l[A]=new U;let h=new U,u=new U,f=new U,d=new Se,p=new Se,x=new Se,m=new U,g=new U;function y(A,T,C){c[A]=c[T]=c[C]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(I),o[A].add(m),o[T].add(m),o[C].add(m),l[A].add(g),l[T].add(g),l[C].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,T=_.length;A<T;++A){let C=_[A],I=C.start,L=C.count;for(let N=I,D=Math.min(e.count,I+L);N<D;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new U,w=new U,M=new U,v=new U;function b(A){M.fromBufferAttribute(s,A),v.copy(M);let T=o[A];S.copy(T),S.sub(M.multiplyScalar(M.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),w.crossVectors(v,T);let I=w.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,I)}for(let A=0,T=i.count;A<T;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xs.fromBufferAttribute(e,t),xs.normalize(),e.setXYZ(t,xs.x,xs.y,xs.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Zi(f,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var A0=new U,Cx=new U,Rx=new Je,xi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=A0.subVectors(i,t).cross(Cx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(A0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rx.getNormalMatrix(e),s=this.coplanarPoint(A0).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Px=0,tr=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=Eo,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=X0,this.blendDst=Y0,this.blendEquation=ya,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eh,this.stencilZFail=Eh,this.stencilZPass=Eh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qs=new U,E0=new U,ah=new U,oh=new U,Vh=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qs.copy(this.origin).addScaledVector(this.direction,t),Qs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){E0.copy(e).add(t).multiplyScalar(.5),ah.copy(t).sub(e).normalize(),oh.copy(this.origin).sub(E0);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ah),o=oh.dot(this.direction),l=-oh.dot(ah),c=oh.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(E0).addScaledVector(ah,f),d}intersectSphere(e,t){if(e.radius<0)return null;Qs.subVectors(e.center,this.origin);let i=Qs.dot(this.direction),s=Qs.dot(Qs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,y=i.y-a.y,_=i.z-a.z,S=Math.abs(l),w=Math.abs(c),M=Math.abs(h),v,b,A,T,C,I,L,N,D,G,z,j;if(S>=w&&S>=M?(A=l,I=u,D=p,j=g,l>=0?(v=c,b=h,T=f,C=d,L=x,N=m,G=y,z=_):(v=h,b=c,T=d,C=f,L=m,N=x,G=_,z=y)):w>=M?(A=c,I=f,D=x,j=y,c>=0?(v=h,b=l,T=d,C=u,L=m,N=p,G=_,z=g):(v=l,b=h,T=u,C=d,L=p,N=m,G=g,z=_)):(A=h,I=d,D=m,j=_,h>=0?(v=l,b=c,T=u,C=f,L=p,N=x,G=g,z=y):(v=c,b=l,T=f,C=u,L=x,N=p,G=y,z=g)),A===0)return null;let B=v/A,q=b/A,O=1/A,X=T-B*I,Q=C-q*I,V=L-B*D,Y=N-q*D,$=G-B*j,ee=z-q*j,te=$*Y-ee*V,me=X*ee-Q*$,Ce=V*Q-Y*X;if(s){if(te<0||me<0||Ce<0)return null}else if((te<0||me<0||Ce<0)&&(te>0||me>0||Ce>0))return null;let pe=te+me+Ce;if(pe===0)return null;let He=O*(te*I+me*D+Ce*j);return(pe>0?He<0:He>0)?null:this.at(He/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$1=new Ze,la=new Vh,lh=new _r,K1=new U,ch=new U,hh=new U,uh=new U,J1=new U,Q1=new U,em=new U,fh=new Se,dh=new Se,ph=new Se,C0=new Ct,mh=new Ct,tm=new U,gh=new U,St=class extends oi{constructor(e=new Dt,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){mh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(C0.fromBufferAttribute(a[c],t),o?mh.addScaledVector(C0,u):mh.addScaledVector(C0.sub(i),u))}i.add(mh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lh.copy(i.boundingSphere),lh.applyMatrix4(r),la.copy(e.ray).recast(e.near),!(lh.containsPoint(la.origin)===!1&&(la.intersectSphere(lh,K1)===null||la.origin.distanceToSquared(K1)>(e.far-e.near)**2))&&($1.copy(r).invert(),la.copy(e.ray).applyMatrix4($1),!(i.boundingBox!==null&&la.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,la)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=_;S<w;S+=3){let M=o.getX(S),v=o.getX(S+1),b=o.getX(S+2);s=xh(this,g,e,i,c,h,u,M,v,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),_=o.getX(m+1),S=o.getX(m+2);s=xh(this,a,e,i,c,h,u,y,_,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=_;S<w;S+=3){let M=S,v=S+1,b=S+2;s=xh(this,g,e,i,c,h,u,M,v,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,_=m+1,S=m+2;s=xh(this,a,e,i,c,h,u,y,_,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ix(n,e,t,i,s,r,a,o){let l;if(e.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ts,o),l===null)return null;gh.copy(o),gh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(gh);return c<t.near||c>t.far?null:{distance:c,point:gh.clone(),object:n}}function xh(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ch),n.getVertexAttribute("position",l,hh),n.getVertexAttribute("position",c,uh);let h=Ix(n,e,t,i,ch,hh,uh,tm);if(h){let u=new U;Sl.getBarycoord(tm,ch,hh,uh,u),s&&(n.getVertexAttribute("uv",o,fh),n.getVertexAttribute("uv",l,dh),n.getVertexAttribute("uv",c,ph),h.uv=new Se().addScaledVector(fh,u.x).addScaledVector(dh,u.y).addScaledVector(ph,u.z)),r&&(n.getVertexAttribute("uv1",o,fh),n.getVertexAttribute("uv1",l,dh),n.getVertexAttribute("uv1",c,ph),h.uv1=new Se().addScaledVector(fh,u.x).addScaledVector(dh,u.y).addScaledVector(ph,u.z)),a&&(n.getVertexAttribute("normal",o,J1),n.getVertexAttribute("normal",l,Q1),n.getVertexAttribute("normal",c,em),h.normal=new U().addScaledVector(J1,u.x).addScaledVector(Q1,u.y).addScaledVector(em,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Sl.getNormal(ch,hh,uh,f.normal),h.face=f,h.barycoord=u}return h}var nr=class extends Kn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Jt,h=Jt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Al=class extends Zi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oo=new Ze,nm=new Ze,vh=[],im=new Ss,Lx=new Ze,fl=new St,dl=new _r,Bn=class extends St{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Al(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oo),im.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(im)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _r),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oo),dl.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(dl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dl.copy(this.boundingSphere),dl.applyMatrix4(i),e.ray.intersectsSphere(dl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),nm.multiplyMatrices(i,oo),fl.matrixWorld=nm,fl.raycast(e,vh);for(let a=0,o=vh.length;a<o;a++){let l=vh[a];l.instanceId=r,l.object=this,t.push(l)}vh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Al(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,pu,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ca=new _r,kx=new Se(.5,.5),yh=new U,br=class{constructor(e=new xi,t=new xi,i=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],_=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,g-p,w-y).normalize(),s[1].setComponents(c+a,d+h,g+p,w+y).normalize(),s[2].setComponents(c+o,d+u,g+x,w+_).normalize(),s[3].setComponents(c-o,d-u,g-x,w-_).normalize(),i)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,g-m,w-S).normalize();else if(s[4].setComponents(c-l,d-f,g-m,w-S).normalize(),t===Ii)s[5].setComponents(c+l,d+f,g+m,w+S).normalize();else if(t===mo)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ca)}intersectsSprite(e){ca.center.set(0,0,0);let t=kx.distanceTo(e.center);return ca.radius=.7071067811865476+t,ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(ca)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(yh.x=s.normal.x>0?e.max.x:e.min.x,yh.y=s.normal.y>0?e.max.y:e.min.y,yh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sm=new Ze,Gh=class n{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];sm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new br),i[s].setFromProjectionMatrix(sm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new br),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var El=class extends Kn{constructor(e=[],t=ar,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fa=class extends Kn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ir=class extends Kn{constructor(e,t,i=$i,s,r,a,o=Jt,l=Jt,c,h=bs,u=1){if(h!==bs&&h!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cl=class extends ir{constructor(e,t=$i,i=ar,s,r,a=Jt,o=Jt,l,c=bs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rl=class extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},li=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function p(x,m,g,y,_,S,w,M,v,b,A){let T=S/v,C=w/b,I=S/2,L=w/2,N=M/2,D=v+1,G=b+1,z=0,j=0,B=new U;for(let q=0;q<G;q++){let O=q*C-L;for(let X=0;X<D;X++){let Q=X*T-I;B[x]=Q*y,B[m]=O*_,B[g]=N,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[g]=M>0?1:-1,h.push(B.x,B.y,B.z),u.push(X/v),u.push(1-q/b),z+=1}}for(let q=0;q<b;q++)for(let O=0;O<v;O++){let X=f+O+D*q,Q=f+O+D*(q+1),V=f+(O+1)+D*(q+1),Y=f+(O+1)+D*q;l.push(X,Q,Y),l.push(Q,V,Y),j+=6}o.addGroup(d,j,A),d+=j,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pl=class n extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},sr=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=i/2,g=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function y(){let S=new U,w=new U,M=0,v=(t-e)/i;for(let b=0;b<=r;b++){let A=[],T=b/r,C=T*(t-e)+e;for(let I=0;I<=s;I++){let L=I/s,N=L*l+o,D=Math.sin(N),G=Math.cos(N);w.x=C*D,w.y=-T*i+m,w.z=C*G,u.push(w.x,w.y,w.z),S.set(D,v,G).normalize(),f.push(S.x,S.y,S.z),d.push(L,1-T),A.push(p++)}x.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let T=x[A][b],C=x[A+1][b],I=x[A+1][b+1],L=x[A][b+1];(e>0||A!==0)&&(h.push(T,C,L),M+=3),(t>0||A!==r-1)&&(h.push(C,I,L),M+=3)}c.addGroup(g,M,0),g+=M}function _(S){let w=p,M=new Se,v=new U,b=0,A=S===!0?e:t,T=S===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let I=0;I<=s;I++){let N=I/s*l+o,D=Math.cos(N),G=Math.sin(N);v.x=A*G,v.y=m*T,v.z=A*D,u.push(v.x,v.y,v.z),f.push(0,T,0),M.x=D*.5+.5,M.y=G*.5*T+.5,d.push(M.x,M.y),p++}for(let I=0;I<s;I++){let L=w+I,N=C+I;S===!0?h.push(N,N+1,L):h.push(N+1,N,L),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yo=class n extends Dt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new U,S=new U,w=new U;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],S),d(t[M+2],w),l(_,S,w,y)}function l(y,_,S,w){let M=w+1,v=[];for(let b=0;b<=M;b++){v[b]=[];let A=y.clone().lerp(S,b/M),T=_.clone().lerp(S,b/M),C=M-b;for(let I=0;I<=C;I++)I===0&&b===M?v[b][I]=A:v[b][I]=A.clone().lerp(T,I/C)}for(let b=0;b<M;b++)for(let A=0;A<2*(M-b)-1;A++){let T=Math.floor(A/2);A%2===0?(f(v[b][T+1]),f(v[b+1][T]),f(v[b][T])):(f(v[b][T+1]),f(v[b+1][T+1]),f(v[b+1][T]))}}function c(y){let _=new U;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(y),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){let y=new U;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let S=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(S,1-w)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],S=a[y+2],w=a[y+4],M=Math.max(_,S,w),v=Math.min(_,S,w);M>.9&&v<.1&&(_<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let S=y*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function p(){let y=new U,_=new U,S=new U,w=new U,M=new Se,v=new Se,b=new Se;for(let A=0,T=0;A<r.length;A+=9,T+=6){y.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),M.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),w.copy(y).add(_).add(S).divideScalar(3);let C=m(w);x(M,T+0,y,C),x(v,T+2,_,C),x(b,T+4,S,C)}}function x(y,_,S,w){w<0&&y.x===1&&(a[_]=y.x-1),S.x===0&&S.z===0&&(a[_]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Il=class n extends yo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],a=[],o=new U,l=new Ze;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(xt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_o=class extends vi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hh=class extends _o{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var rm=new U,am=new U,R0=new md,P0=new md,I0=new md,Mr=class extends vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(am.subVectors(s[0],s[1]).add(s[0]),c=am);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(rm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),R0.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),P0.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),I0.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(R0.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),P0.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),I0.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(R0.calc(l),P0.calc(l),I0.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function om(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Dx(n,e){let t=1-n;return t*t*e}function Nx(n,e){return 2*(1-n)*n*e}function Ux(n,e){return n*n*e}function ml(n,e,t,i){return Dx(n,e)+Nx(n,t)+Ux(n,i)}function Fx(n,e){let t=1-n;return t*t*t*e}function Ox(n,e){let t=1-n;return 3*t*t*n*e}function zx(n,e){return 3*(1-n)*n*n*e}function Bx(n,e){return n*n*n*e}function gl(n,e,t,i,s){return Fx(n,e)+Ox(n,t)+zx(n,i)+Bx(n,s)}var Ll=class extends vi{constructor(e=new Se,t=new Se,i=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gl(e,s.x,r.x,a.x,o.x),gl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wh=class extends vi{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gl(e,s.x,r.x,a.x,o.x),gl(e,s.y,r.y,a.y,o.y),gl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kl=class extends vi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qh=class extends vi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends vi{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ml(e,s.x,r.x,a.x),ml(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends vi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ml(e,s.x,r.x,a.x),ml(e,s.y,r.y,a.y),ml(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(om(o,l.x,c.x,h.x,u.x),om(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Xh=Object.freeze({__proto__:null,ArcCurve:Hh,CatmullRomCurve3:Mr,CubicBezierCurve:Ll,CubicBezierCurve3:Wh,EllipseCurve:_o,LineCurve:kl,LineCurve3:qh,QuadraticBezierCurve:Dl,QuadraticBezierCurve3:Nl,SplineCurve:Ul}),Yh=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Xh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fl=class extends Yh{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kl(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Dl(this.currentPoint.clone(),new Se(e,t),new Se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ll(this.currentPoint.clone(),new Se(e,t),new Se(i,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ul(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new _o(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},da=class extends Fl{constructor(e){super(e),this.uuid=Ro(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Fl().fromJSON(s))}return this}};function Vx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ng(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Xx(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ol(r,a,t,o,l,c,0),a}function ng(n,e,t,i,s){let r;if(s===iv(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=lm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=lm(a/i|0,n[a],n[a+1],r);return r&&bo(r,r.next)&&(Bl(r),r=r.next),r}function pa(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(bo(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Bl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ol(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Kx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Hx(n,i,s,r):Gx(n)){e.push(l.i,n.i,c.i),Bl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Wx(pa(n),e),Ol(n,e,t,i,s,r,2)):a===2&&qx(n,e,t,i,s,r):Ol(pa(n),e,t,i,s,r,1);break}}}function Gx(n){let e=n.prev,t=n,i=n.next;if(Kt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&pl(s,o,r,l,a,c,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=F0(d,p,e,t,i),y=F0(x,m,e,t,i),_=n.prevZ,S=n.nextZ;for(;_&&_.z>=g&&S&&S.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&pl(o,h,l,u,c,f,_.x,_.y)&&Kt(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&pl(o,h,l,u,c,f,S.x,S.y)&&Kt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&pl(o,h,l,u,c,f,_.x,_.y)&&Kt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&pl(o,h,l,u,c,f,S.x,S.y)&&Kt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Wx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!bo(i,s)&&sg(i,t,t.next,s)&&zl(i,s)&&zl(s,i)&&(e.push(i.i,t.i,s.i),Bl(t),Bl(t.next),t=n=s),t=t.next}while(t!==n);return pa(t)}function qx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ev(a,o)){let l=rg(a,o);a=pa(a,a.next),l=pa(l,l.next),Ol(a,e,t,i,s,r,0),Ol(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Xx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=ng(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Qx(c))}s.sort(Yx);for(let r=0;r<s.length;r++)t=jx(s[r],t);return t}function Yx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function jx(n,e){let t=Zx(n,e);if(!t)return e;let i=rg(t,n);return pa(i,i.next),pa(t,t.next)}function Zx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(bo(n,t))return t;do{if(bo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ig(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);zl(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&$x(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function $x(n,e){return Kt(n.prev,n,e.prev)<0&&Kt(e.next,n,n.next)<0}function Kx(n,e,t,i){let s=n;do s.z===0&&(s.z=F0(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jx(s)}function Jx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function F0(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Qx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ig(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function pl(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&ig(n,e,t,i,s,r,a,o)}function ev(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!tv(n,e)&&(zl(n,e)&&zl(e,n)&&nv(n,e)&&(Kt(n.prev,n,e.prev)||Kt(n,e.prev,e))||bo(n,e)&&Kt(n.prev,n,n.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function bo(n,e){return n.x===e.x&&n.y===e.y}function sg(n,e,t,i){let s=bh(Kt(n,e,t)),r=bh(Kt(n,e,i)),a=bh(Kt(t,i,n)),o=bh(Kt(t,i,e));return!!(s!==r&&a!==o||s===0&&_h(n,t,e)||r===0&&_h(n,i,e)||a===0&&_h(t,n,i)||o===0&&_h(t,e,i))}function _h(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function bh(n){return n>0?1:n<0?-1:0}function tv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function zl(n,e){return Kt(n.prev,n,n.next)<0?Kt(n,e,n.next)>=0&&Kt(n,n.prev,e)>=0:Kt(n,e,n.prev)<0||Kt(n,n.next,e)<0}function nv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rg(n,e){let t=O0(n.i,n.x,n.y),i=O0(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function lm(n,e,t,i){let s=O0(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Bl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function O0(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iv(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var z0=class{static triangulate(e,t,i=2){return Vx(e,t,i)}},ha=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];cm(e),hm(i,e);let a=e.length;t.forEach(cm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,hm(i,t[l]);let o=z0.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function hm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Mo=class n extends Dt{constructor(e=new da([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:sv,_,S=!1,w,M,v,b;if(g){_=g.getSpacedPoints(h),S=!0,f=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ne),M=new U,v=new U,b=new U}f||(m=0,d=0,p=0,x=0);let A=o.extractPoints(c),T=A.shape,C=A.holes;!ha.isClockWise(T)&&(T=T.reverse());for(let ne=0,he=C.length;ne<he;ne++){let le=C[ne];ha.isClockWise(le)&&(C[ne]=le.reverse())}function L(ne){let le=10000000000000001e-36,Ie=ne[0];for(let ve=1;ve<=ne.length;ve++){let Fe=ve%ne.length,ze=ne[Fe],at=ze.x-Ie.x,lt=ze.y-Ie.y,mt=at*at+lt*lt,H=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Ie.x),Math.abs(Ie.y)),tn=le*H*H;if(mt<=tn){ne.splice(Fe,1),ve--;continue}Ie=ze}}L(T),C.forEach(L);let N=C.length,D=T;for(let ne=0;ne<N;ne++){let he=C[ne];T=T.concat(he)}function G(ne,he,le){return he||Ke("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(he,le)}let z=T.length;function j(ne,he,le){let Ie,ve,Fe,ze=ne.x-he.x,at=ne.y-he.y,lt=le.x-ne.x,mt=le.y-ne.y,H=ze*ze+at*at,tn=ze*mt-at*lt;if(Math.abs(tn)>Number.EPSILON){let ft=Math.sqrt(H),It=Math.sqrt(lt*lt+mt*mt),k=he.x-at/ft,ie=he.y+ze/ft,ue=le.x-mt/It,ye=le.y+lt/It,P=((ue-k)*mt-(ye-ie)*lt)/(ze*mt-at*lt);Ie=k+ze*P-ne.x,ve=ie+at*P-ne.y;let E=Ie*Ie+ve*ve;if(E<=2)return new Se(Ie,ve);Fe=Math.sqrt(E/2)}else{let ft=!1;ze>Number.EPSILON?lt>Number.EPSILON&&(ft=!0):ze<-Number.EPSILON?lt<-Number.EPSILON&&(ft=!0):Math.sign(at)===Math.sign(mt)&&(ft=!0),ft?(Ie=-at,ve=ze,Fe=Math.sqrt(H)):(Ie=ze,ve=at,Fe=Math.sqrt(H/2))}return new Se(Ie/Fe,ve/Fe)}let B=[];for(let ne=0,he=D.length,le=he-1,Ie=ne+1;ne<he;ne++,le++,Ie++)le===he&&(le=0),Ie===he&&(Ie=0),B[ne]=j(D[ne],D[le],D[Ie]);let q=[],O,X=B.concat();for(let ne=0,he=N;ne<he;ne++){let le=C[ne];O=[];for(let Ie=0,ve=le.length,Fe=ve-1,ze=Ie+1;Ie<ve;Ie++,Fe++,ze++)Fe===ve&&(Fe=0),ze===ve&&(ze=0),O[Ie]=j(le[Ie],le[Fe],le[ze]);q.push(O),X=X.concat(O)}let Q;if(m===0)Q=ha.triangulateShape(D,C);else{let ne=[],he=[];for(let le=0;le<m;le++){let Ie=le/m,ve=d*Math.cos(Ie*Math.PI/2),Fe=p*Math.sin(Ie*Math.PI/2)+x;for(let ze=0,at=D.length;ze<at;ze++){let lt=G(D[ze],B[ze],Fe);me(lt.x,lt.y,-ve),Ie===0&&ne.push(lt)}for(let ze=0,at=N;ze<at;ze++){let lt=C[ze];O=q[ze];let mt=[];for(let H=0,tn=lt.length;H<tn;H++){let ft=G(lt[H],O[H],Fe);me(ft.x,ft.y,-ve),Ie===0&&mt.push(ft)}Ie===0&&he.push(mt)}}Q=ha.triangulateShape(ne,he)}let V=Q.length,Y=p+x;for(let ne=0;ne<z;ne++){let he=f?G(T[ne],X[ne],Y):T[ne];S?(v.copy(w.normals[0]).multiplyScalar(he.x),M.copy(w.binormals[0]).multiplyScalar(he.y),b.copy(_[0]).add(v).add(M),me(b.x,b.y,b.z)):me(he.x,he.y,0)}for(let ne=1;ne<=h;ne++)for(let he=0;he<z;he++){let le=f?G(T[he],X[he],Y):T[he];S?(v.copy(w.normals[ne]).multiplyScalar(le.x),M.copy(w.binormals[ne]).multiplyScalar(le.y),b.copy(_[ne]).add(v).add(M),me(b.x,b.y,b.z)):me(le.x,le.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let he=ne/m,le=d*Math.cos(he*Math.PI/2),Ie=p*Math.sin(he*Math.PI/2)+x;for(let ve=0,Fe=D.length;ve<Fe;ve++){let ze=G(D[ve],B[ve],Ie);me(ze.x,ze.y,u+le)}for(let ve=0,Fe=C.length;ve<Fe;ve++){let ze=C[ve];O=q[ve];for(let at=0,lt=ze.length;at<lt;at++){let mt=G(ze[at],O[at],Ie);S?me(mt.x,mt.y+_[h-1].y,_[h-1].x+le):me(mt.x,mt.y,u+le)}}}$(),ee();function $(){let ne=s.length/3;if(f){let he=0,le=z*he;for(let Ie=0;Ie<V;Ie++){let ve=Q[Ie];Ce(ve[2]+le,ve[1]+le,ve[0]+le)}he=h+m*2,le=z*he;for(let Ie=0;Ie<V;Ie++){let ve=Q[Ie];Ce(ve[0]+le,ve[1]+le,ve[2]+le)}}else{for(let he=0;he<V;he++){let le=Q[he];Ce(le[2],le[1],le[0])}for(let he=0;he<V;he++){let le=Q[he];Ce(le[0]+z*h,le[1]+z*h,le[2]+z*h)}}i.addGroup(ne,s.length/3-ne,0)}function ee(){let ne=s.length/3,he=0;te(D,he),he+=D.length;for(let le=0,Ie=C.length;le<Ie;le++){let ve=C[le];te(ve,he),he+=ve.length}i.addGroup(ne,s.length/3-ne,1)}function te(ne,he){let le=ne.length;for(;--le>=0;){let Ie=le,ve=le-1;ve<0&&(ve=ne.length-1);for(let Fe=0,ze=h+m*2;Fe<ze;Fe++){let at=z*Fe,lt=z*(Fe+1),mt=he+Ie+at,H=he+ve+at,tn=he+ve+lt,ft=he+Ie+lt;pe(mt,H,tn,ft)}}}function me(ne,he,le){l.push(ne),l.push(he),l.push(le)}function Ce(ne,he,le){He(ne),He(he),He(le);let Ie=s.length/3,ve=y.generateTopUV(i,s,Ie-3,Ie-2,Ie-1);Oe(ve[0]),Oe(ve[1]),Oe(ve[2])}function pe(ne,he,le,Ie){He(ne),He(he),He(Ie),He(he),He(le),He(Ie);let ve=s.length/3,Fe=y.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);Oe(Fe[0]),Oe(Fe[1]),Oe(Fe[3]),Oe(Fe[1]),Oe(Fe[2]),Oe(Fe[3])}function He(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Oe(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return rv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xh[s.type]().fromJSON(s)),new n(i,e.options)}},sv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-u),new Se(f,1-p),new Se(x,1-g)]:[new Se(o,1-l),new Se(h,1-u),new Se(d,1-p),new Se(m,1-g)]}};function rv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Sr=class n extends yo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var So=class n extends yo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Pn=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-a;for(let _=0;_<c;_++){let S=_*u-r;p.push(S,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let _=y+c*g,S=y+c*(g+1),w=y+1+c*(g+1),M=y+1+c*g;d.push(_,S,M),d.push(S,w,M)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ws=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],_=g/i,S=a+_*o,w=e*Math.cos(S),M=Math.sqrt(e*e-w*w),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let A=b/t,T=s+A*r;u.x=-M*Math.cos(T),u.y=w,u.z=M*Math.sin(T),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+v,1-_),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let _=h[g][y+1],S=h[g][y],w=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&d.push(_,S,M),(g!==i-1||l<Math.PI)&&d.push(S,w,M)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ma=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,_=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(g,y,S),l.push(y,_,S)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vl=class n extends Dt{constructor(e=new Nl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Se,h=new U,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),y(),g()}function m(_){h=e.getPointAt(_/t,h);let S=a.normals[_],w=a.binormals[_];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,b=Math.sin(v),A=-Math.cos(v);l.x=A*S.x+b*w.x,l.y=A*S.y+b*w.y,l.z=A*S.z+b*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let S=1;S<=s;S++){let w=(s+1)*(_-1)+(S-1),M=(s+1)*_+(S-1),v=(s+1)*_+S,b=(s+1)*(_-1)+S;p.push(w,M,b),p.push(M,v,b)}}function y(){for(let _=0;_<=t;_++)for(let S=0;S<=s;S++)c.x=_/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Xh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ba(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(um(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(um(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=ba(n[t]);for(let s in i)e[s]=i[s]}return e}function um(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function av(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Zu={clone:ba,merge:Hn},ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ov,this.fragmentShader=lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ba(e.uniforms),this.uniformsGroups=av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(s.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jh=class extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Gl=class extends tr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Vn=class extends tr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zh=class extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$h=class extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Mh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var wr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kh=class extends wr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:D0,endingEnd:D0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case N0:r=e,o=2*t-i;break;case U0:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case N0:a=e,l=2*i-t;break;case U0:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*x+.5*p,S=d*m-d*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+y*a[c+w]+_*a[l+w]+S*a[u+w];return r}},Jh=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Qh=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},eu=class extends wr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,y=u[g],_=u[g+1],S=e*f+p*2,w=h[S],M=h[S+1],v=hv(i,t,y,w,s);r[p]=ag(v,x,_,M,m)}return r}};function ag(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function cv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function hv(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=ag(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=cv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Mh(e.settings)&&(i.settings={inTangents:lo(e.settings.inTangents,Array),outTangents:lo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xl:t=this.InterpolantFactoryMethodDiscrete;break;case Uh:t=this.InterpolantFactoryMethodLinear;break;case Ah:t=this.InterpolantFactoryMethodSmooth;break;case k0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xl;case this.InterpolantFactoryMethodLinear:return Uh;case this.InterpolantFactoryMethodSmooth:return Ah;case this.InterpolantFactoryMethodBezier:return k0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Mh(this.settings)&&(fm(this.settings.inTangents,e),fm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Mh(this.settings)&&(dm(this.settings.inTangents,e),dm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&hx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ah,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function dm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Uh;var Tr=class extends yi{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=xl;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};tu.prototype.ValueTypeName="color";var nu=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};nu.prototype.ValueTypeName="number";var iu=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hl=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};Hl.prototype.ValueTypeName="quaternion";Hl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends yi{constructor(e,t,i){super(e,t,i)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=xl;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};su.prototype.ValueTypeName="vector";var ru=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},og=new ru,au=class{constructor(e){this.manager=e!==void 0?e:og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};au.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wl=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ql=class extends Wl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},L0=new Ze,pm=new U,mm=new U,ou=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pm.setFromMatrixPosition(e.matrixWorld),t.position.copy(pm),mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){L0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(L0,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(L0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=new U,wh=new Qt,vs=new U,Xl=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sh,wh,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,wh,vs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Sh,wh,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,wh,vs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yr=new U,gm=new Se,xm=new Se,Zn=class extends Xl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(a0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fh*2*Math.atan(Math.tan(a0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,gm,xm),t.subVectors(xm,gm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(a0*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ga=class extends Xl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},B0=class extends ou{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends Wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new B0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var co=-90,ho=1,To=class extends oi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(co,ho,e,t);s.layers=this.layers,this.add(s);let r=new Zn(co,ho,e,t);r.layers=this.layers,this.add(r);let a=new Zn(co,ho,e,t);a.layers=this.layers,this.add(a);let o=new Zn(co,ho,e,t);o.layers=this.layers,this.add(o);let l=new Zn(co,ho,e,t);l.layers=this.layers,this.add(l);let c=new Zn(co,ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},lu=class extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xd="\\[\\]\\.:\\/",uv=new RegExp("["+xd+"]","g"),vd="[^"+xd+"]",fv="[^"+xd.replace("\\.","")+"]",dv=/((?:WC+[\/:])*)/.source.replace("WC",vd),pv=/(WCOD+)?/.source.replace("WCOD",fv),mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vd),gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vd),xv=new RegExp("^"+dv+pv+mv+gv+"$"),vv=["material","materials","bones","map"],Th=["__proto__","constructor","prototype"],V0=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uv,"")}static parseTrackName(e){let t=xv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Th.includes(i)||Th.includes(t.objectIndex)||Th.includes(s)||Th.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=V0;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r6=new Float32Array(1);var wd=class wd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};wd.prototype.isMatrix2=!0;var G0=wd;function yd(n,e,t,i){let s=yv(i);switch(t){case od:return n*e;case pu:return n*e/s.components*s.byteLength;case mu:return n*e/s.components*s.byteLength;case Cr:return n*e*2/s.components*s.byteLength;case gu:return n*e*2/s.components*s.byteLength;case ld:return n*e*3/s.components*s.byteLength;case Ki:return n*e*4/s.components*s.byteLength;case xu:return n*e*4/s.components*s.byteLength;case $l:case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yu:case bu:return Math.max(n,16)*Math.max(e,8)/4;case vu:case _u:return Math.max(n,8)*Math.max(e,8)/2;case Mu:case Su:case Tu:case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wu:case ec:case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ku:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gu:case Hu:case Wu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tc:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yv(n){switch(n){case Gn:case id:return{byteLength:1,components:1};case Co:case sd:case bi:return{byteLength:2,components:1};case fu:case du:return{byteLength:2,components:4};case $i:case uu:case _i:return{byteLength:4,components:1};case rd:case ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bv(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sv=`#ifdef USE_ALPHAHASH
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
#endif`,wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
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
#endif`,Rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nv=`#ifdef USE_IRIDESCENCE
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
#endif`,Uv=`#ifdef USE_BUMPMAP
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qv=`#define PI 3.141592653589793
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
} // validated`,Xv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qv=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ly=`#ifdef USE_GRADIENTMAP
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
}`,cy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dy=`#ifdef USE_ANISOTROPY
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
#endif`,py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vy=`PhysicalMaterial material;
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
#endif`,yy=`uniform sampler2D dfgLUT;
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
}`,_y=`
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iy=`#if defined( USE_POINTS_UV )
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
#endif`,Ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ny=`#if defined( USE_MORPHCOLORS )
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
#endif`,Uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,By=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wy=`#ifdef USE_NORMALMAP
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
#endif`,qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a_=`float getShadowMask() {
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
}`,o_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M_=`uniform sampler2D t2D;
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform float backgroundBlurriness;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`#include <common>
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
}`,C_=`#if DEPTH_PACKING == 3200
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
}`,R_=`#define DISTANCE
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
}`,P_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`uniform float scale;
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
}`,D_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#define LAMBERT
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
}`,O_=`#define LAMBERT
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
}`,z_=`#define MATCAP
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
}`,B_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,G_=`#define NORMAL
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
}`,H_=`#define PHONG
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
}`,W_=`#define PHONG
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
}`,q_=`#define STANDARD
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
}`,X_=`#define STANDARD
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
}`,Y_=`#define TOON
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
}`,j_=`#define TOON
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
}`,Z_=`uniform float size;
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
}`,$_=`uniform vec3 diffuse;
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
}`,K_=`#include <common>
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
}`,J_=`uniform vec3 color;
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
}`,Q_=`uniform float rotation;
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
}`,eb=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Mv,alphahash_pars_fragment:Sv,alphamap_fragment:wv,alphamap_pars_fragment:Tv,alphatest_fragment:Av,alphatest_pars_fragment:Ev,aomap_fragment:Cv,aomap_pars_fragment:Rv,batching_pars_vertex:Pv,batching_vertex:Iv,begin_vertex:Lv,beginnormal_vertex:kv,bsdfs:Dv,iridescence_fragment:Nv,bumpmap_pars_fragment:Uv,clipping_planes_fragment:Fv,clipping_planes_pars_fragment:Ov,clipping_planes_pars_vertex:zv,clipping_planes_vertex:Bv,color_fragment:Vv,color_pars_fragment:Gv,color_pars_vertex:Hv,color_vertex:Wv,common:qv,defaultnormal_vertex:Xv,displacementmap_pars_vertex:Yv,displacementmap_vertex:jv,emissivemap_fragment:Zv,emissivemap_pars_fragment:$v,colorspace_fragment:Kv,colorspace_pars_fragment:Jv,envmap_fragment:Qv,envmap_common_pars_fragment:ey,envmap_pars_fragment:ty,envmap_pars_vertex:ny,envmap_physical_pars_fragment:dy,envmap_vertex:iy,fog_vertex:sy,fog_pars_vertex:ry,fog_fragment:ay,fog_pars_fragment:oy,gradientmap_pars_fragment:ly,lightmap_pars_fragment:cy,lights_lambert_fragment:hy,lights_lambert_pars_fragment:uy,lights_pars_begin:fy,lights_toon_fragment:py,lights_toon_pars_fragment:my,lights_phong_fragment:gy,lights_phong_pars_fragment:xy,lights_physical_fragment:vy,lights_physical_pars_fragment:yy,lights_fragment_begin:_y,lights_fragment_maps:by,lights_fragment_end:My,lightprobes_pars_fragment:Sy,logdepthbuf_fragment:wy,logdepthbuf_pars_fragment:Ty,logdepthbuf_pars_vertex:Ay,logdepthbuf_vertex:Ey,map_fragment:Cy,map_pars_fragment:Ry,map_particle_fragment:Py,map_particle_pars_fragment:Iy,metalnessmap_fragment:Ly,metalnessmap_pars_fragment:ky,morphinstance_vertex:Dy,morphcolor_vertex:Ny,morphnormal_vertex:Uy,morphtarget_pars_vertex:Fy,morphtarget_vertex:Oy,normal_fragment_begin:zy,normal_fragment_maps:By,normal_pars_fragment:Vy,normal_pars_vertex:Gy,normal_vertex:Hy,normalmap_pars_fragment:Wy,clearcoat_normal_fragment_begin:qy,clearcoat_normal_fragment_maps:Xy,clearcoat_pars_fragment:Yy,iridescence_pars_fragment:jy,opaque_fragment:Zy,packing:$y,premultiplied_alpha_fragment:Ky,project_vertex:Jy,dithering_fragment:Qy,dithering_pars_fragment:e_,roughnessmap_fragment:t_,roughnessmap_pars_fragment:n_,shadowmap_pars_fragment:i_,shadowmap_pars_vertex:s_,shadowmap_vertex:r_,shadowmask_pars_fragment:a_,skinbase_vertex:o_,skinning_pars_vertex:l_,skinning_vertex:c_,skinnormal_vertex:h_,specularmap_fragment:u_,specularmap_pars_fragment:f_,tonemapping_fragment:d_,tonemapping_pars_fragment:p_,transmission_fragment:m_,transmission_pars_fragment:g_,uv_pars_fragment:x_,uv_pars_vertex:v_,uv_vertex:y_,worldpos_vertex:__,background_vert:b_,background_frag:M_,backgroundCube_vert:S_,backgroundCube_frag:w_,cube_vert:T_,cube_frag:A_,depth_vert:E_,depth_frag:C_,distance_vert:R_,distance_frag:P_,equirect_vert:I_,equirect_frag:L_,linedashed_vert:k_,linedashed_frag:D_,meshbasic_vert:N_,meshbasic_frag:U_,meshlambert_vert:F_,meshlambert_frag:O_,meshmatcap_vert:z_,meshmatcap_frag:B_,meshnormal_vert:V_,meshnormal_frag:G_,meshphong_vert:H_,meshphong_frag:W_,meshphysical_vert:q_,meshphysical_frag:X_,meshtoon_vert:Y_,meshtoon_frag:j_,points_vert:Z_,points_frag:$_,shadow_vert:K_,shadow_frag:J_,sprite_vert:Q_,sprite_frag:eb},rc=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new El(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:ba(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:va});r.uniforms.tEquirect.value=t;let a=new St(s,r),o=t.minFilter;return t.minFilter===or&&(t.minFilter=$n),new To(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ju=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new To(1,10,null),this._boxMesh=new St(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ar||e.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qu(n,e,t){return new rc(n,{minFilter:or,generateMipmaps:e,type:bi,colorSpace:ua,depthBuffer:t})}function Io(n,e,t){return new wt({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:gn,blending:va,depthTest:!1,depthWrite:!1})}function lg(n){return Io(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cg(n){return Io(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tb=256,hg=256,nb=512,Ed=class{constructor(e){this._cubeMapGenerator=new Ju(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ju(6/r),16),tb),o=Math.min(2*a,hg),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Qu(a,!1,!1),i.texture.minFilter=$n);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ib());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ar||e.mapping===Er?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ju(s),hg),nb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ib(){return Io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ne={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Rs={basic:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Hn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Hn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Hn([Ne.points,Ne.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Hn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Hn([Ne.common,Ne.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Hn([Ne.sprite,Ne.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Hn([Ne.common,Ne.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Hn([Ne.lights,Ne.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Rs.physical={uniforms:Hn([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var $u={r:0,b:0,g:0},sb=new Ze,Pg=new Je;Pg.set(-1,0,0,0,1,0,0,0,1);function rb(n,e,t,i,s,r){let a=new De(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let v=M.mapping;(v===ar||v===Er||v===jl||v===Zl)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=e.get(M)}return M}function m(w){let M=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let b=w.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==b){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Ed(n)),v.renderTarget=p.fromTexture(M,b,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(w){let M=!1,v=x(w);v===null?_(a,o):v&&v.isColor&&(_(v,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new St(new li(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:ba(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sb.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pg),c.material.toneMapped=yt.getTransfer(v.colorSpace)!==Pt,(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new St(new Pn(2,2),new wt({name:"BackgroundMaterial",uniforms:ba(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=yt.getTransfer(v.colorSpace)!==Pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,M){w.getRGB($u,gd(n)),t.buffers.color.setClear($u.r,$u.g,$u.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:g,addToRenderList:y,dispose:S}}function ab(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(C,I,L,N,D){let G=!1,z=u(C,N,L,I);r!==z&&(r=z,c(r.object)),G=d(C,N,L,D),G&&p(C,N,L,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(C,I,L,N),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,I,L,N){let D=N.wireframe===!0,G=i[I.id];G===void 0&&(G={},i[I.id]=G);let z=C.isInstancedMesh===!0?C.id:0,j=G[z];j===void 0&&(j={},G[z]=j);let B=j[L.id];B===void 0&&(B={},j[L.id]=B);let q=B[D];return q===void 0&&(q=f(l()),B[D]=q),q}function f(C){let I=[],L=[],N=[];for(let D=0;D<t;D++)I[D]=0,L[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:C,attributes:{},index:null}}function d(C,I,L,N){let D=r.attributes,G=I.attributes,z=0,j=L.getAttributes();for(let B in j)if(j[B].location>=0){let O=D[B],X=G[B];if(X===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),O===void 0||O.attribute!==X||X&&O.data!==X.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(C,I,L,N){let D={},G=I.attributes,z=0,j=L.getAttributes();for(let B in j)if(j[B].location>=0){let O=G[B];O===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(O=C.instanceColor));let X={};X.attribute=O,O&&O.data&&(X.data=O.data),D[B]=X,z++}r.attributes=D,r.attributesNum=z,r.index=N}function x(){let C=r.newAttributes;for(let I=0,L=C.length;I<L;I++)C[I]=0}function m(C){g(C,0)}function g(C,I){let L=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;L[C]=1,N[C]===0&&(n.enableVertexAttribArray(C),N[C]=1),D[C]!==I&&(n.vertexAttribDivisor(C,I),D[C]=I)}function y(){let C=r.newAttributes,I=r.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==C[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function _(C,I,L,N,D,G,z){z===!0?n.vertexAttribIPointer(C,I,L,D,G):n.vertexAttribPointer(C,I,L,N,D,G)}function S(C,I,L,N){x();let D=N.attributes,G=L.getAttributes(),z=I.defaultAttributeValues;for(let j in G){let B=G[j];if(B.location>=0){let q=D[j];if(q===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let O=q.normalized,X=q.itemSize,Q=e.get(q);if(Q===void 0)continue;let V=Q.buffer,Y=Q.type,$=Q.bytesPerElement,ee=Y===n.INT||Y===n.UNSIGNED_INT||q.gpuType===uu;if(q.isInterleavedBufferAttribute){let te=q.data,me=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Ce=q.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let pe=0;pe<B.locationSize;pe++)g(B.location+pe,te.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let pe=0;pe<B.locationSize;pe++)m(B.location+pe);n.bindBuffer(n.ARRAY_BUFFER,V);for(let pe=0;pe<B.locationSize;pe++)_(B.location+pe,X/B.locationSize,Y,O,me*$,(Ce+X/B.locationSize*pe)*$,ee)}else{if(q.isInstancedBufferAttribute){for(let te=0;te<B.locationSize;te++)g(B.location+te,q.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let te=0;te<B.locationSize;te++)m(B.location+te);n.bindBuffer(n.ARRAY_BUFFER,V);for(let te=0;te<B.locationSize;te++)_(B.location+te,X/B.locationSize,Y,O,X*$,X/B.locationSize*te*$,ee)}}else if(z!==void 0){let O=z[j];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(B.location,O);break;case 3:n.vertexAttrib3fv(B.location,O);break;case 4:n.vertexAttrib4fv(B.location,O);break;default:n.vertexAttrib1fv(B.location,O)}}}}y()}function w(){A();for(let C in i){let I=i[C];for(let L in I){let N=I[L];for(let D in N){let G=N[D];for(let z in G)h(G[z].object),delete G[z];delete N[D]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let L in I){let N=I[L];for(let D in N){let G=N[D];for(let z in G)h(G[z].object),delete G[z];delete N[D]}}delete i[C.id]}function v(C){for(let I in i){let L=i[I];for(let N in L){let D=L[N];if(D[C.id]===void 0)continue;let G=D[C.id];for(let z in G)h(G[z].object),delete G[z];delete D[C.id]}}}function b(C){for(let I in i){let L=i[I],N=C.isInstancedMesh===!0?C.id:0,D=L[N];if(D!==void 0){for(let G in D){let z=D[G];for(let j in z)h(z[j].object),delete z[j];delete D[G]}delete L[N],Object.keys(L).length===0&&delete i[I]}}}function A(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ob(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ki&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Gn&&v!==_i&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:S,maxSamples:w,samples:M}}function cb(n){let e=this,t=null,i=0,s=!1,r=!1,a=new xi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,_=y*4,S=g.clippingState||null;l.value=S,S=h(p,f,_,d);for(let w=0;w!==_;++w)S[w]=t[w];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,S=d;_!==x;++_,S+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ug=256,hb=3,ub=20,Ig=256,Lg=16,fb=3,db=new U,pb=new De,ef=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ju(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=db}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(pb));let m=new To(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ug,ju(e))}_fromTexture(e,t){e.mapping===ar||e.mapping===Er?this._setSize(e.image.length===0?ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Qu(e,!1,!1),i=Math.log2(e)-hb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mb(),this._integrationMaterial=gb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-fb)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ig*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function mb(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ig}u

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
	`)}function gb(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lg}},`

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
	`)}function xb(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ub}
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
	`)}function vb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===jl||d===Zl)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new rc(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===jl||d===Zl,x=d===ar||d===Er;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new ef(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new ef(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===jl?f.mapping=ar:d===Zl&&(f.mapping=Er),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function yb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&_s("WebGLRenderer: "+i+" extension not supported."),s}}}function _b(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,_=m.count>=65535?Tl:wl,S=new _(Math.ceil(y/3)*6,1),w=S.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,A=0;b<y;b+=3){let T=v[b+0],C=v[b+1],I=v[b+2];w[A++]=T,w[A++]=C,w[A++]=C,w[A++]=I,w[A++]=I,w[A++]=T}}else{g=m.version;for(let v=0,b=0;v<y;v+=3){let A=v+0,T=v+1,C=v+2;w[b++]=A,w[b++]=T,w[b++]=T,w[b++]=C,w[b++]=C,w[b++]=A}}S.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,S)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function bb(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Sb(n,e,t){let i=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let A=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let S=o.attributes.position.count*_,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*w*4*u),v=new _l(M,S,w,u);v.type=_i,v.needsUpdate=!0;let b=_*4;for(let T=0;T<u;T++){let C=m[T],I=g[T],L=y[T],N=S*w*4*T;for(let D=0;D<C.count;D++){let G=D*b;d===!0&&(s.fromBufferAttribute(C,D),M[N+G+0]=s.x,M[N+G+1]=s.y,M[N+G+2]=s.z,M[N+G+3]=0),p===!0&&(s.fromBufferAttribute(I,D),M[N+G+4]=s.x,M[N+G+5]=s.y,M[N+G+6]=s.z,M[N+G+7]=0),x===!0&&(s.fromBufferAttribute(L,D),M[N+G+8]=s.x,M[N+G+9]=s.y,M[N+G+10]=s.z,M[N+G+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Se(S,w)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function wb(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Tb={[j0]:"LINEAR_TONE_MAPPING",[Z0]:"REINHARD_TONE_MAPPING",[$0]:"CINEON_TONE_MAPPING",[K0]:"ACES_FILMIC_TONE_MAPPING",[Q0]:"AGX_TONE_MAPPING",[ed]:"NEUTRAL_TONE_MAPPING",[J0]:"CUSTOM_TONE_MAPPING"};function Ab(n,e,t,i,s,r){let a=new Jn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Dt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let u=new jh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new St(h,u),d=new ga(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,_=[],S=!1,w=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let b=0;b<_.length;b++){let A=_[b];A.setSize&&A.setSize(M,v)}},this.setEffects=function(M){_=M,S=_.length>0&&_[0].isRenderPass===!0;let v=a.width,b=a.height;_.length>0&&o===null&&(o=new Jn(v,b,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(v,b,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&_.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new ir(v,b),r===!0&&(c.format=Es,c.type=_a)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<_.length;T++){let C=_[T];C.setSize&&C.setSize(v,b),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,v){if(m||M.toneMapping===As&&_.length===0)return!1;if(y=v,v!==null){let b=v.width,A=v.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return S===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=As,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),b=(v-w)/1e3;w=v;let A=a,T=o;for(let C=0;C<_.length;C++){let I=_[C];I.enabled!==!1&&(I.render(M,T,A,b),I.needsSwap!==!1&&(A=T,T=T===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},yt.getTransfer(p)===Pt&&(u.defines.SRGB_TRANSFER="");let C=Tb[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(y),M.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var kg=new Kn,Dg=new ir(1,1),Ng=new Cl(1),Ug=new _l,Fg=new Bh,Og=new El,fg=[],dg=[],pg=new Float32Array(16),mg=new Float32Array(9),gg=new Float32Array(4);function Lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=fg[s];if(r===void 0&&(r=new Float32Array(s),fg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nf(n,e){let t=dg[e];t===void 0&&(t=new Int32Array(e),dg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Eb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function Ib(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,i))return;gg.set(i),n.uniformMatrix2fv(this.addr,!1,gg),vn(t,i)}}function Lb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,i))return;mg.set(i),n.uniformMatrix3fv(this.addr,!1,mg),vn(t,i)}}function kb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,i))return;pg.set(i),n.uniformMatrix4fv(this.addr,!1,pg),vn(t,i)}}function Db(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function Ob(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function Vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function sf(n){return n.version===0&&(n.compareFunction=ud,n.needsUpdate=!0),n}function Gb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=sf(Dg):r=kg,t.setTexture2D(e||r,s)}function Hb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fg,s)}function Wb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=sf(Ng):r=Og,t.setTextureCube(e||r,s)}function qb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ug,s)}function Xb(n){switch(n){case 5126:return Eb;case 35664:return Cb;case 35665:return Rb;case 35666:return Pb;case 35674:return Ib;case 35675:return Lb;case 35676:return kb;case 5124:case 35670:return Db;case 35667:case 35671:return Nb;case 35668:case 35672:return Ub;case 35669:case 35673:return Fb;case 5125:return Ob;case 36294:return zb;case 36295:return Bb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return qb}}function Yb(n,e){n.uniform1fv(this.addr,e)}function jb(n,e){let t=Lo(e,this.size,2);n.uniform2fv(this.addr,t)}function Zb(n,e){let t=Lo(e,this.size,3);n.uniform3fv(this.addr,t)}function $b(n,e){let t=Lo(e,this.size,4);n.uniform4fv(this.addr,t)}function Kb(n,e){let t=Lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jb(n,e){let t=Lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qb(n,e){let t=Lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function e4(n,e){n.uniform1iv(this.addr,e)}function t4(n,e){n.uniform2iv(this.addr,e)}function n4(n,e){n.uniform3iv(this.addr,e)}function i4(n,e){n.uniform4iv(this.addr,e)}function s4(n,e){n.uniform1uiv(this.addr,e)}function r4(n,e){n.uniform2uiv(this.addr,e)}function a4(n,e){n.uniform3uiv(this.addr,e)}function o4(n,e){n.uniform4uiv(this.addr,e)}function l4(n,e,t){let i=this.cache,s=e.length,r=nf(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=sf(Dg):a=kg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function c4(n,e,t){let i=this.cache,s=e.length,r=nf(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Fg,r[a])}function h4(n,e,t){let i=this.cache,s=e.length,r=nf(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=sf(Ng):a=Og;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function u4(n,e,t){let i=this.cache,s=e.length,r=nf(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ug,r[a])}function f4(n){switch(n){case 5126:return Yb;case 35664:return jb;case 35665:return Zb;case 35666:return $b;case 35674:return Kb;case 35675:return Jb;case 35676:return Qb;case 5124:case 35670:return e4;case 35667:case 35671:return t4;case 35668:case 35672:return n4;case 35669:case 35673:return i4;case 5125:return s4;case 36294:return r4;case 36295:return a4;case 36296:return o4;case 35678:case 36198:case 36298:case 36306:case 35682:return l4;case 35679:case 36299:case 36307:return c4;case 35680:case 36300:case 36308:case 36293:return h4;case 36289:case 36303:case 36311:case 36292:return u4}}var Cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xb(t.type)}},Rd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f4(t.type)}},Pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Td=/(\w+)(\])?(\[|\.)?/g;function xg(n,e){n.seq.push(e),n.map[e.id]=e}function d4(n,e,t){let i=n.name,s=i.length;for(Td.lastIndex=0;;){let r=Td.exec(i),a=Td.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xg(t,c===void 0?new Cd(o,n,e):new Rd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Pd(o),xg(t,u)),t=u}}}var Po=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);d4(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function vg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var p4=37297,m4=0;function g4(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var yg=new Je;function x4(n){yt._getMatrix(yg,yt.workingColorSpace,n);let e=`mat3( ${yg.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case vl:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _g(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+g4(n.getShaderSource(e),o)}else return r}function v4(n,e){let t=x4(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y4={[j0]:"Linear",[Z0]:"Reinhard",[$0]:"Cineon",[K0]:"ACESFilmic",[Q0]:"AgX",[ed]:"Neutral",[J0]:"Custom"};function _4(n,e){let t=y4[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ku=new U;function b4(){yt.getLuminanceCoefficients(Ku);let n=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M4(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sc).join(`
`)}function S4(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function w4(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function sc(n){return n!==""}function bg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var T4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(n){return n.replace(T4,A4)}function A4(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Id(t)}var E4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(n){return n.replace(E4,C4)}function C4(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var R4={[xa]:"SHADOWMAP_TYPE_PCF",[Ao]:"SHADOWMAP_TYPE_VSM"};function P4(n){return R4[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I4={[Er]:"ENVMAP_MODE_REFRACTION"};function L4(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":I4[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k4={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[zm]:"ENVMAP_BLENDING_MIX",[Bm]:"ENVMAP_BLENDING_ADD"};function D4(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":k4[n.combine]||"ENVMAP_BLENDING_NONE"}function N4(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=P4(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L4(t),u=D4(t),f=M4(t),d=S4(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),m.length>0&&(m+=`
`)):(x=[wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sc).join(`
`),m=[wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==As?"#define TONE_MAPPING":"",t.toneMapping!==As?pt.tonemapping_pars_fragment:"",t.toneMapping!==As?_4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,v4("linearToOutputTexel",t.outputColorSpace),b4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sc).join(`
`)),a=Id(a),a=bg(a,t),a=Mg(a,t),o=Id(o),o=bg(o,t),o=Mg(o,t),a=Sg(a),o=Sg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,_=g+m+o,S=vg(s,s.VERTEX_SHADER,y),w=vg(s,s.FRAGMENT_SHADER,_);s.attachShader(p,S),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(w)||"",N=C.trim(),D=I.trim(),G=L.trim(),z=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,w);else{let B=_g(s,S,"vertex"),q=_g(s,w,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+B+`
`+q)}else N!==""?tt("WebGLProgram: Program Info Log:",N):(D===""||G==="")&&(j=!1);j&&(T.diagnostics={runnable:z,programLog:N,vertexShader:{log:D,prefix:x},fragmentShader:{log:G,prefix:m}})}s.deleteShader(S),s.deleteShader(w),v=new Po(s,p),b=w4(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,p4)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m4++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}var U4=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kd(e),t.set(e,i)),i}},kd=class{constructor(e){this.id=U4++,this.code=e,this.usedTimes=0}};function F4(n){return n===Cr||n===ec||n===tc}function O4(n,e,t,i,s,r){let a=new bl,o=new Ld,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,A,T,C,I){let L=T.fog,N=C.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||D,G),j=f[v.type],B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&tt("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,O=q!==void 0?q.length:0,X=0;N.morphAttributes.position!==void 0&&(X=1),N.morphAttributes.normal!==void 0&&(X=2),N.morphAttributes.color!==void 0&&(X=3);let Q,V,Y,$;if(j){let ke=Rs[j];Q=ke.vertexShader,V=ke.fragmentShader}else{Q=v.vertexShader,V=v.fragmentShader;let ke=o.getVertexShaderStage(v),dt=o.getFragmentShaderStage(v);o.update(v,ke,dt),Y=ke.id,$=dt.id}let ee=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),me=C.isInstancedMesh===!0,Ce=C.isBatchedMesh===!0,pe=!!v.map,He=!!v.matcap,Oe=!!z,ne=Oe&&z.isPMREMTexture===!0,he=!!v.aoMap,le=!!v.lightMap,Ie=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,Fe=!!v.displacementMap,ze=!!v.emissiveMap,at=!!v.metalnessMap,lt=!!v.roughnessMap,mt=v.anisotropy>0,H=v.clearcoat>0,tn=v.diffuseRoughness>0,ft=v.dispersion>0,It=v.retroreflectivity>0,k=v.iridescence>0,ie=v.sheen>0,ue=v.transmission>0,ye=mt&&!!v.anisotropyMap,P=H&&!!v.clearcoatMap,E=H&&!!v.clearcoatNormalMap,Z=H&&!!v.clearcoatRoughnessMap,de=tn&&!!v.diffuseRoughnessMap,ce=k&&!!v.iridescenceMap,we=k&&!!v.iridescenceThicknessMap,Ae=ie&&!!v.sheenColorMap,re=ie&&!!v.sheenRoughnessMap,oe=!!v.specularMap,Te=!!v.specularColorMap,Be=!!v.specularIntensityMap,F=ue&&!!v.transmissionMap,ae=ue&&!!v.thicknessMap,ge=!!v.gradientMap,Me=!!v.alphaMap,Ee=v.alphaTest>0,Le=!!v.alphaHash,et=!!v.extensions,_e=As;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(_e=n.toneMapping);let ut=ne?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xe={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Q,fragmentShader:V,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:Ce,batchingColor:Ce&&C._colorsTexture!==null,instancing:me,instancingColor:me&&C.instanceColor!==null,instancingMorph:me&&C.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:pe,matcap:He,envMap:Oe,envMapMode:Oe&&z.mapping,envMapPMREM:ne,envMapMaxLod:ne?ut.length-1:null,envMapSize:ne?ut[0].width:null,aoMap:he,lightMap:le,bumpMap:Ie,normalMap:ve,displacementMap:Fe,emissiveMap:ze,normalMapObjectSpace:ve&&v.normalMapType===Hm,normalMapTangentSpace:ve&&v.normalMapType===nc,packedNormalMap:ve&&v.normalMapType===nc&&F4(v.normalMap.format),metalnessMap:at,roughnessMap:lt,anisotropy:mt,anisotropyMap:ye,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:Z,diffuseRoughness:tn,diffuseRoughnessMap:de,dispersion:ft,retroreflection:It,iridescence:k,iridescenceMap:ce,iridescenceThicknessMap:we,sheen:ie,sheenColorMap:Ae,sheenRoughnessMap:re,specularMap:oe,specularColorMap:Te,specularIntensityMap:Be,transmission:ue,transmissionMap:F,thicknessMap:ae,gradientMap:ge,opaque:v.transparent===!1&&v.blending===Eo&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ee,alphaHash:Le,combine:v.combine,mapUv:pe&&d(v.map.channel),aoMapUv:he&&d(v.aoMap.channel),lightMapUv:le&&d(v.lightMap.channel),bumpMapUv:Ie&&d(v.bumpMap.channel),normalMapUv:ve&&d(v.normalMap.channel),displacementMapUv:Fe&&d(v.displacementMap.channel),emissiveMapUv:ze&&d(v.emissiveMap.channel),metalnessMapUv:at&&d(v.metalnessMap.channel),roughnessMapUv:lt&&d(v.roughnessMap.channel),anisotropyMapUv:ye&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(v.sheenRoughnessMap.channel),specularMapUv:oe&&d(v.specularMap.channel),specularColorMapUv:Te&&d(v.specularColorMap.channel),specularIntensityMapUv:Be&&d(v.specularIntensityMap.channel),transmissionMapUv:F&&d(v.transmissionMap.channel),thicknessMapUv:ae&&d(v.thicknessMap.channel),alphaMapUv:Me&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ve||mt),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(pe||Me),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:X,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:pe&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===Pt,decodeVideoTextureEmissive:ze&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===Pt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Tn,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:et&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&v.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)b.push(A),b.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let b=f[v.type],A;if(b){let T=Rs[b];A=Zu.clone(T.uniforms)}else A=v.uniforms;return A}function _(v,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new N4(n,b,v,s),c.push(A),h.set(b,A)),A}function S(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:M}}function z4(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function B4(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ag(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let _=o(f,d,p,x,m,g);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(f,d,p,x,m,g){let y=o(f,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||B4),i.length>1&&i.sort(d||Tg),s.length>1&&s.sort(d||Tg)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function V4(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Ag,n.set(i,[a])):s>=r.length?(a=new Ag,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function G4(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new De};break;case"SpotLight":t={position:new U,direction:new U,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function H4(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var W4=0;function q4(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function X4(n){let e=new G4,t=H4(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ze,a=new Ze;function o(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,y=0,_=0,S=0,w=0,M=0,v=0,b=0,A=0;c.sort(q4);for(let C=0,I=c.length;C<I;C++){let L=c[C],N=L.color,D=L.intensity,G=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Cr?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*D,u+=N.g*D,f+=N.b*D;else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=z;let O=B.getViewportCount();for(let X=0;X<O;X++)i.sunShadowMatrix[x+X]=B.getMatrix(X),i.sunShadowCascade[x+X]=B._cascadeData[X];x+=O,p++}i.sun[d]=j,d++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=L.shadow.matrix,w++}i.directional[m]=j,m++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(N).multiplyScalar(D),j.distance=G,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[y]=j;let B=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,B.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[y]=B.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=z,v++}y++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(N).multiplyScalar(D),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=j,_++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=j,g++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(D),j.groundColor.copy(L.groundColor).multiplyScalar(D),i.hemi[S]=j,S++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==_||T.hemiLength!==S||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=_,i.point.length=g,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,T.sunLength=d,T.directionalLength=m,T.pointLength=g,T.spotLength=y,T.rectAreaLength=_,T.hemiLength=S,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=b,i.version=W4++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let S=c[y];if(S.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(S.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Eg(n){let e=new X4(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Y4(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Eg(n),e.set(s,[o])):r>=a.length?(o=new Eg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var j4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z4=`uniform sampler2D shadow_pass;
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
}`,$4=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],K4=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Cg=new Ze,ic=new U,Ad=new U;function J4(n,e,t){let i=new br,s=new Se,r=new Se,a=new Ct,o=new Zh,l=new $h,c={},h=t.maxTextureSize,u={[Ts]:gn,[gn]:Ts,[Tn]:Tn},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:j4,fragmentShader:Z4}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let g=this.type;this.render=function(M,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===_m&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);let A=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(va),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(D=>D.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,D=M.length;N<D;N++){let G=M[N],z=G.shadow;if(z===void 0){tt("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ao){if(G.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Jn(s.x,s.y,{format:Cr,type:bi,minFilter:$n,magFilter:$n,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new ir(s.x,s.y,_i),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=bs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Jt,z.map.depthTexture.magFilter=Jt}else G.isPointLight?(z.map=new rc(s.x),z.map.depthTexture=new Cl(s.x,$i)):(z.map=new Jn(s.x,s.y),z.map.depthTexture=new ir(s.x,s.y,$i)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=bs,this.type===xa?(z.map.depthTexture.compareFunction=B?hd:cd,z.map.depthTexture.minFilter=$n,z.map.depthTexture.magFilter=$n):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Jt,z.map.depthTexture.magFilter=Jt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,b);let O=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let X=0;X<q;X++){let Q=z.getCamera(X);if(G.isPointLight){let V=z.camera,Y=z.matrix,$=G.distance||V.far;$!==V.far&&(V.far=$,V.updateProjectionMatrix()),ic.setFromMatrixPosition(G.matrixWorld),V.position.copy(ic),Ad.copy(V.position),Ad.add($4[X]),V.up.copy(K4[X]),V.lookAt(Ad),V.updateMatrixWorld(),Y.makeTranslation(-ic.x,-ic.y,-ic.z),Cg.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Cg,V.coordinateSystem,V.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,X),n.clear();else{X===0&&(n.setRenderTarget(z.map),n.clear());let V=z.getViewport(X);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),I.viewport(a)}i=z.getFrustum(X),S(v,b,Q,G,O,this.type)}z.isPointLightShadow!==!0&&this.type===Ao&&y(z,b),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(A,T,C)};function y(M,v){let b=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Jn(s.x,s.y,{format:Cr,type:bi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,b,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,b,d,x,null)}function _(M,v,b,A){let T=null,C=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=T.uuid,L=v.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let D=N[L];D===void 0&&(D=T.clone(),N[L]=D,v.addEventListener("dispose",w)),T=D}if(T.visible=v.visible,T.wireframe=v.wireframe,A===Ao?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:u[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=b}return T}function S(M,v,b,A,T,C){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Ao)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let N=e.update(M),D=M.material;if(Array.isArray(D)){let G=N.groups;for(let z=0,j=G.length;z<j;z++){let B=G[z],q=D[B.materialIndex];if(q&&q.visible){let O=_(M,q,A,C);M.onBeforeShadow(n,M,v,b,N,O,B),n.renderBufferDirect(b,null,N,O,M,B),M.onAfterShadow(n,M,v,b,N,O,B)}}}else if(D.visible){let G=_(M,D,A,C);M.onBeforeShadow(n,M,v,b,N,G,null),n.renderBufferDirect(b,null,N,G,M,null),M.onAfterShadow(n,M,v,b,N,G,null)}}let L=M.children;for(let N=0,D=L.length;N<D;N++)S(L[N],v,b,A,T,C)}function w(M){M.target.removeEventListener("dispose",w);for(let b in c){let A=c[b],T=M.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function Q4(n,e){function t(){let F=!1,ae=new Ct,ge=null,Me=new Ct(0,0,0,0);return{setMask:function(Ee){ge!==Ee&&!F&&(n.colorMask(Ee,Ee,Ee,Ee),ge=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Le,et,_e,ut){ut===!0&&(Ee*=_e,Le*=_e,et*=_e),ae.set(Ee,Le,et,_e),Me.equals(ae)===!1&&(n.clearColor(Ee,Le,et,_e),Me.copy(ae))},reset:function(){F=!1,ge=null,Me.set(-1,0,0,0)}}}function i(){let F=!1,ae=!1,ge=null,Me=null,Ee=null;return{setReversed:function(Le){if(ae!==Le){let et=e.get("EXT_clip_control");Le?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),ae=Le;let _e=Ee;Ee=null,this.setClear(_e)}},getReversed:function(){return ae},setTest:function(Le){Le?te(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(Le){ge!==Le&&!F&&(n.depthMask(Le),ge=Le)},setFunc:function(Le){if(ae&&(Le=eg[Le]),Me!==Le){switch(Le){case Ch:n.depthFunc(n.NEVER);break;case Rh:n.depthFunc(n.ALWAYS);break;case Ph:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case Ih:n.depthFunc(n.EQUAL);break;case Lh:n.depthFunc(n.GEQUAL);break;case kh:n.depthFunc(n.GREATER);break;case Dh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Le}},setLocked:function(Le){F=Le},setClear:function(Le){Ee!==Le&&(Ee=Le,ae&&(Le=1-Le),n.clearDepth(Le))},reset:function(){F=!1,ge=null,Me=null,Ee=null,ae=!1}}}function s(){let F=!1,ae=null,ge=null,Me=null,Ee=null,Le=null,et=null,_e=null,ut=null;return{setTest:function(Xe){F||(Xe?te(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Xe){ae!==Xe&&!F&&(n.stencilMask(Xe),ae=Xe)},setFunc:function(Xe,ke,dt){(ge!==Xe||Me!==ke||Ee!==dt)&&(n.stencilFunc(Xe,ke,dt),ge=Xe,Me=ke,Ee=dt)},setOp:function(Xe,ke,dt){(Le!==Xe||et!==ke||_e!==dt)&&(n.stencilOp(Xe,ke,dt),Le=Xe,et=ke,_e=dt)},setLocked:function(Xe){F=Xe},setClear:function(Xe){ut!==Xe&&(n.clearStencil(Xe),ut=Xe)},reset:function(){F=!1,ae=null,ge=null,Me=null,Ee=null,Le=null,et=null,_e=null,ut=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,S=null,w=null,M=null,v=null,b=new De(0,0,0),A=0,T=!1,C=null,I=null,L=null,N=null,D=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=j>=1):B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=j>=2);let q=null,O={},X=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),V=new Ct().fromArray(X),Y=new Ct().fromArray(Q);function $(F,ae,ge,Me){let Ee=new Uint8Array(4),Le=n.createTexture();n.bindTexture(F,Le),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<ge;et++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ae+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Le}let ee={};ee[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(fo),ve(!1),Fe(H0),te(n.CULL_FACE),le(va);function te(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function me(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ce(F,ae){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ae&&f[n.READ_FRAMEBUFFER]===ae?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ae),f[n.DRAW_FRAMEBUFFER]=ae,f[n.READ_FRAMEBUFFER]=ae,!0):f[F]===ae?!1:(n.bindFramebuffer(F,ae),f[F]=ae,!0)}function pe(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function He(F,ae){let ge=p,Me=!1;if(F){ge=d.get(ae),ge===void 0&&(ge=[],d.set(ae,ge));let Ee=F.textures;if(ge.length!==Ee.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,et=Ee.length;Le<et;Le++)ge[Le]=n.COLOR_ATTACHMENT0+Le;ge.length=Ee.length,Me=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ge)}function Oe(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let ne={[ya]:n.FUNC_ADD,[Mm]:n.FUNC_SUBTRACT,[Sm]:n.FUNC_REVERSE_SUBTRACT};ne[wm]=n.MIN,ne[Tm]=n.MAX;let he={[Am]:n.ZERO,[Em]:n.ONE,[Cm]:n.SRC_COLOR,[X0]:n.SRC_ALPHA,[Dm]:n.SRC_ALPHA_SATURATE,[Lm]:n.DST_COLOR,[Pm]:n.DST_ALPHA,[Rm]:n.ONE_MINUS_SRC_COLOR,[Y0]:n.ONE_MINUS_SRC_ALPHA,[km]:n.ONE_MINUS_DST_COLOR,[Im]:n.ONE_MINUS_DST_ALPHA,[Nm]:n.CONSTANT_COLOR,[Um]:n.ONE_MINUS_CONSTANT_COLOR,[Fm]:n.CONSTANT_ALPHA,[Om]:n.ONE_MINUS_CONSTANT_ALPHA};function le(F,ae,ge,Me,Ee,Le,et,_e,ut,Xe){if(F===va){m===!0&&(me(n.BLEND),m=!1);return}if(m===!1&&(te(n.BLEND),m=!0),F!==bm){if(F!==g||Xe!==T){if((y!==ya||w!==ya)&&(n.blendEquation(n.FUNC_ADD),y=ya,w=ya),Xe)switch(F){case Eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFunc(n.ONE,n.ONE);break;case W0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case q0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",F);break}else switch(F){case Eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case W0:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case q0:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",F);break}_=null,S=null,M=null,v=null,b.set(0,0,0),A=0,g=F,T=Xe}return}Ee=Ee||ae,Le=Le||ge,et=et||Me,(ae!==y||Ee!==w)&&(n.blendEquationSeparate(ne[ae],ne[Ee]),y=ae,w=Ee),(ge!==_||Me!==S||Le!==M||et!==v)&&(n.blendFuncSeparate(he[ge],he[Me],he[Le],he[et]),_=ge,S=Me,M=Le,v=et),(_e.equals(b)===!1||ut!==A)&&(n.blendColor(_e.r,_e.g,_e.b,ut),b.copy(_e),A=ut),g=F,T=!1}function Ie(F,ae){F.side===Tn?me(n.CULL_FACE):te(n.CULL_FACE);let ge=F.side===gn;ae&&(ge=!ge),ve(ge),F.blending===Eo&&F.transparent===!1?le(va):le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Me=F.stencilWrite;o.setTest(Me),Me&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),at(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(F){C!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),C=F)}function Fe(F){F!==vm?(te(n.CULL_FACE),F!==I&&(F===H0?n.cullFace(n.BACK):F===ym?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),I=F}function ze(F){F!==L&&(z&&n.lineWidth(F),L=F)}function at(F,ae,ge){F?(te(n.POLYGON_OFFSET_FILL),(N!==ae||D!==ge)&&(N=ae,D=ge,a.getReversed()&&(ae=-ae,ge=-ge),n.polygonOffset(ae,ge))):me(n.POLYGON_OFFSET_FILL)}function lt(F){F?te(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function mt(F){F===void 0&&(F=n.TEXTURE0+G-1),q!==F&&(n.activeTexture(F),q=F)}function H(F,ae,ge){ge===void 0&&(q===null?ge=n.TEXTURE0+G-1:ge=q);let Me=O[ge];Me===void 0&&(Me={type:void 0,texture:void 0},O[ge]=Me),(Me.type!==F||Me.texture!==ae)&&(q!==ge&&(n.activeTexture(ge),q=ge),n.bindTexture(F,ae||ee[F]),Me.type=F,Me.texture=ae)}function tn(){let F=O[q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ft(){try{n.compressedTexImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function It(){try{n.compressedTexImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function k(){try{n.texSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function ie(){try{n.texSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function ue(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function ye(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function E(){try{n.texStorage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Z(){try{n.texImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function de(){try{n.texImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function ce(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function we(F,ae){u[F]!==ae&&(n.pixelStorei(F,ae),u[F]=ae)}function Ae(F){V.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function re(F){Y.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function oe(F,ae){let ge=c.get(ae);ge===void 0&&(ge=new WeakMap,c.set(ae,ge));let Me=ge.get(F);Me===void 0&&(Me=n.getUniformBlockIndex(ae,F.name),n.uniformBlockBinding(ae,Me,Me),ge.set(F,Me))}function Te(F,ae,ge){let Ee=c.get(ae).get(F);l[Ee]!==ge&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,ge),l[Ee]=ge)}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,O={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,S=null,w=null,M=null,v=null,b=new De(0,0,0),A=0,T=!1,C=null,I=null,L=null,N=null,D=null,V.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:me,bindFramebuffer:Ce,getBoundFramebuffer:pe,drawBuffers:He,useProgram:Oe,setBlending:le,setMaterial:Ie,setFlipSided:ve,setCullFace:Fe,setLineWidth:ze,setPolygonOffset:at,setScissorTest:lt,activeTexture:mt,bindTexture:H,unbindTexture:tn,compressedTexImage2D:ft,compressedTexImage3D:It,texImage2D:Z,texImage3D:de,pixelStorei:we,getParameter:ce,updateUBOMapping:oe,uniformBlockBinding:Te,texStorage2D:P,texStorage3D:E,texSubImage2D:k,texSubImage3D:ie,compressedTexSubImage2D:ue,compressedTexSubImage3D:ye,scissor:Ae,viewport:re,reset:Be}}function eM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):yl("canvas")}function y(P,E,Z){let de=1,ce=ye(P);if((ce.width>Z||ce.height>Z)&&(de=Z/Math.max(ce.width,ce.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let we=Math.floor(de*ce.width),Ae=Math.floor(de*ce.height);f===void 0&&(f=g(we,Ae));let re=E?g(we,Ae):f;return re.width=we,re.height=Ae,re.getContext("2d").drawImage(P,0,0,we,Ae),tt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+we+"x"+Ae+")."),re}else return"data"in P&&tt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function _(P){return P.type===_i&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,E,Z,de,ce,we=!1){if(P!==null){if(n[P]!==void 0)return n[P];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ae;de&&(Ae=e.get("EXT_texture_norm16"),Ae||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=E;if(E===n.RED&&(Z===n.FLOAT&&(re=n.R32F),Z===n.HALF_FLOAT&&(re=n.R16F),Z===n.UNSIGNED_BYTE&&(re=n.R8),Z===n.UNSIGNED_SHORT&&Ae&&(re=Ae.R16_EXT),Z===n.SHORT&&Ae&&(re=Ae.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.R8UI),Z===n.UNSIGNED_SHORT&&(re=n.R16UI),Z===n.UNSIGNED_INT&&(re=n.R32UI),Z===n.BYTE&&(re=n.R8I),Z===n.SHORT&&(re=n.R16I),Z===n.INT&&(re=n.R32I)),E===n.RG&&(Z===n.FLOAT&&(re=n.RG32F),Z===n.HALF_FLOAT&&(re=n.RG16F),Z===n.UNSIGNED_BYTE&&(re=n.RG8),Z===n.UNSIGNED_SHORT&&Ae&&(re=Ae.RG16_EXT),Z===n.SHORT&&Ae&&(re=Ae.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.RG8UI),Z===n.UNSIGNED_SHORT&&(re=n.RG16UI),Z===n.UNSIGNED_INT&&(re=n.RG32UI),Z===n.BYTE&&(re=n.RG8I),Z===n.SHORT&&(re=n.RG16I),Z===n.INT&&(re=n.RG32I)),E===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(re=n.RGB16UI),Z===n.UNSIGNED_INT&&(re=n.RGB32UI),Z===n.BYTE&&(re=n.RGB8I),Z===n.SHORT&&(re=n.RGB16I),Z===n.INT&&(re=n.RGB32I)),E===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),Z===n.UNSIGNED_INT&&(re=n.RGBA32UI),Z===n.BYTE&&(re=n.RGBA8I),Z===n.SHORT&&(re=n.RGBA16I),Z===n.INT&&(re=n.RGBA32I)),E===n.RGB&&(Z===n.UNSIGNED_SHORT&&Ae&&(re=Ae.RGB16_EXT),Z===n.SHORT&&Ae&&(re=Ae.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),E===n.RGBA){let oe=we?vl:yt.getTransfer(ce);Z===n.FLOAT&&(re=n.RGBA32F),Z===n.HALF_FLOAT&&(re=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(re=oe===Pt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Ae&&(re=Ae.RGBA16_EXT),Z===n.SHORT&&Ae&&(re=Ae.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(P,E){let Z;return P?E===null||E===$i||E===_a?Z=n.DEPTH24_STENCIL8:E===_i?Z=n.DEPTH32F_STENCIL8:E===Co&&(Z=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$i||E===_a?Z=n.DEPTH_COMPONENT24:E===_i?Z=n.DEPTH_COMPONENT32F:E===Co&&(Z=n.DEPTH_COMPONENT16),Z}function b(P,E){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jt&&P.minFilter!==$n?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),x.register(P,E,E)}function T(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function C(P){L(P.target)}function I(P){N(P.target)}function L(P){P.removeEventListener("dispose",C),T(P),G(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function N(P){P.removeEventListener("dispose",I),T(P),j(P)}function D(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):L(E))}p.clear(),u.clear()}function G(P){let E=i.get(P);if(E.__webglInit===void 0)return;let Z=P.source,de=d.get(Z);if(de){let ce=de[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&z(P),Object.keys(de).length===0&&d.delete(Z)}i.remove(P)}function z(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let Z=P.source,de=d.get(Z);delete de[E.__cacheKey],a.memory.textures--}function j(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&L(Z),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let we=0;we<E.__webglFramebuffer[ce].length;we++)n.deleteFramebuffer(E.__webglFramebuffer[ce][we]);else n.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)n.deleteFramebuffer(E.__webglFramebuffer[ce]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let de=P.textures;for(let ce=0,we=de.length;ce<we;ce++){let Ae=i.get(de[ce]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(de[ce])}i.remove(P)}let B=0;function q(){B=0}function O(){return B}function X(P){B=P}function Q(){let P=B;return P>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function V(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Y(P,E){let Z=i.get(P);if(P.isVideoTexture&&ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let de=P.image;if(de===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(Z,P,E);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+E)}function $(P,E){let Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){le(Z,P,E);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+E)}function ee(P,E){let Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){le(Z,P,E);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+E)}function te(P,E){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){Ie(Z,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+E)}let me={[po]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[Nh]:n.MIRRORED_REPEAT},Ce={[Jt]:n.NEAREST,[hu]:n.NEAREST_MIPMAP_NEAREST,[nd]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[Vm]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},pe={[qm]:n.NEVER,[ud]:n.ALWAYS,[Xm]:n.LESS,[cd]:n.LEQUAL,[Ym]:n.EQUAL,[hd]:n.GEQUAL,[jm]:n.GREATER,[Zm]:n.NOTEQUAL};function He(P,E){let Z=E.magFilter,de=E.minFilter;if(E.type===_i&&E.format!==bs&&E.format!==Es&&e.has("OES_texture_float_linear")===!1&&((Z!==Jt||de!==Jt&&de!==hu)&&_s("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Jt,de=de!==Jt&&de!==$n&&E.mipmaps.length>0?hu:Jt),n.texParameteri(P,n.TEXTURE_WRAP_S,me[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,me[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,me[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ce[Z]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ce[de]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Jt||E.minFilter!==nd&&E.minFilter!==or||E.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Oe(P,E){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),A(E));let de=E.source,ce=d.get(de);ce===void 0&&(ce={},d.set(de,ce));let we=V(E);if(we!==P.__cacheKey){ce[we]===void 0&&(ce[we]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ce[we].usedTimes++;let Ae=ce[P.__cacheKey];Ae!==void 0&&(ce[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&z(E)),P.__cacheKey=we,P.__webglTexture=ce[we].texture}return Z}function ne(P,E,Z){return Math.floor(Math.floor(P/Z)/E)}function he(P,E,Z,de){let we=P.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Z,de,E.data);else{we.sort((Be,F)=>Be.start-F.start);let Ae=0;for(let Be=1;Be<we.length;Be++){let F=we[Ae],ae=we[Be],ge=F.start+F.count,Me=ne(ae.start,E.width,4),Ee=ne(F.start,E.width,4);ae.start<=ge+1&&Me===Ee&&ne(ae.start+ae.count-1,E.width,4)===Me?F.count=Math.max(F.count,ae.start+ae.count-F.start):(++Ae,we[Ae]=ae)}we.length=Ae+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Be=0,F=we.length;Be<F;Be++){let ae=we[Be],ge=Math.floor(ae.start/4),Me=Math.ceil(ae.count/4),Ee=ge%E.width,Le=Math.floor(ge/E.width),et=Me,_e=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,Ee,Le,et,_e,Z,de,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function le(P,E,Z){let de=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=n.TEXTURE_3D);let ce=Oe(P,E),we=E.source;t.bindTexture(de,P.__webglTexture,n.TEXTURE0+Z);let Ae=i.get(we);if(we.version!==Ae.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let _e=yt.getPrimaries(yt.workingColorSpace),ut=E.colorSpace===lr?null:yt.getPrimaries(E.colorSpace),Xe=E.colorSpace===lr||_e===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let oe=y(E.image,!1,s.maxTextureSize);oe=ue(E,oe);let Te=r.convert(E.format,E.colorSpace),Be=r.convert(E.type),F=M(E.internalFormat,Te,Be,E.normalized,E.colorSpace,E.isVideoTexture);He(de,E);let ae,ge=E.mipmaps,Me=E.isVideoTexture!==!0,Ee=Ae.__version===void 0||ce===!0,Le=we.dataReady,et=b(E,oe);if(E.isDepthTexture)F=v(E.format===Es,E.type),Ee&&(Me?t.texStorage2D(n.TEXTURE_2D,1,F,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,F,oe.width,oe.height,0,Te,Be,null));else if(E.isDataTexture)if(ge.length>0){Me&&Ee&&t.texStorage2D(n.TEXTURE_2D,et,F,ge[0].width,ge[0].height);for(let _e=0,ut=ge.length;_e<ut;_e++)ae=ge[_e],Me?Le&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ae.width,ae.height,Te,Be,ae.data):t.texImage2D(n.TEXTURE_2D,_e,F,ae.width,ae.height,0,Te,Be,ae.data);E.generateMipmaps=!1}else Me?(Ee&&t.texStorage2D(n.TEXTURE_2D,et,F,oe.width,oe.height),Le&&he(E,oe,Te,Be)):t.texImage2D(n.TEXTURE_2D,0,F,oe.width,oe.height,0,Te,Be,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Me&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,F,ge[0].width,ge[0].height,oe.depth);for(let _e=0,ut=ge.length;_e<ut;_e++)if(ae=ge[_e],E.format!==Ki)if(Te!==null)if(Me){if(Le)if(E.layerUpdates.size>0){let Xe=yd(ae.width,ae.height,E.format,E.type);for(let ke of E.layerUpdates){let dt=ae.data.subarray(ke*Xe/ae.data.BYTES_PER_ELEMENT,(ke+1)*Xe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,ke,ae.width,ae.height,1,Te,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ae.width,ae.height,oe.depth,Te,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,F,ae.width,ae.height,oe.depth,0,ae.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ae.width,ae.height,oe.depth,Te,Be,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,F,ae.width,ae.height,oe.depth,0,Te,Be,ae.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Me&&Ee&&t.texStorage2D(n.TEXTURE_2D,et,F,ge[0].width,ge[0].height);for(let _e=0,ut=ge.length;_e<ut;_e++)ae=ge[_e],E.format!==Ki?Te!==null?Me?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,ae.width,ae.height,Te,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,F,ae.width,ae.height,0,ae.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Le&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ae.width,ae.height,Te,Be,ae.data):t.texImage2D(n.TEXTURE_2D,_e,F,ae.width,ae.height,0,Te,Be,ae.data)}else if(E.isDataArrayTexture)if(Me){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,F,oe.width,oe.height,oe.depth),Le)if(E.layerUpdates.size>0){let _e=yd(oe.width,oe.height,E.format,E.type);for(let ut of E.layerUpdates){let Xe=oe.data.subarray(ut*_e/oe.data.BYTES_PER_ELEMENT,(ut+1)*_e/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,oe.width,oe.height,1,Te,Be,Xe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Te,Be,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,oe.width,oe.height,oe.depth,0,Te,Be,oe.data);else if(E.isData3DTexture)Me?(Ee&&t.texStorage3D(n.TEXTURE_3D,et,F,oe.width,oe.height,oe.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Te,Be,oe.data)):t.texImage3D(n.TEXTURE_3D,0,F,oe.width,oe.height,oe.depth,0,Te,Be,oe.data);else if(E.isFramebufferTexture){if(Ee)if(Me)t.texStorage2D(n.TEXTURE_2D,et,F,oe.width,oe.height);else{let _e=oe.width,ut=oe.height;for(let Xe=0;Xe<et;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,F,_e,ut,0,Te,Be,null),_e>>=1,ut>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let _e=n.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==_e){_e.appendChild(oe),u.add(E),_e.onpaint=dt=>{let hn=dt.changedElements;for(let Bi of u)hn.includes(Bi.image)&&(Bi.needsUpdate=!0)},_e.requestPaint();return}let ut;try{ut=_e.getElementImageDefaultSize(oe)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;_e.requestPaint();return}let Xe=Math.ceil(ut.width),ke=Math.ceil(ut.height);if(Xe===0||ke===0)return;(Ee||P.__width!==Xe||P.__height!==ke)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xe,ke,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Xe,P.__height=ke),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,oe,{width:Xe,height:ke}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Me&&Ee){let _e=ye(ge[0]);t.texStorage2D(n.TEXTURE_2D,et,F,_e.width,_e.height)}for(let _e=0,ut=ge.length;_e<ut;_e++)ae=ge[_e],Me?Le&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Te,Be,ae):t.texImage2D(n.TEXTURE_2D,_e,F,Te,Be,ae);E.generateMipmaps=!1}else if(Me){if(Ee){let _e=ye(oe);t.texStorage2D(n.TEXTURE_2D,et,F,_e.width,_e.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Be,oe)}else t.texImage2D(n.TEXTURE_2D,0,F,Te,Be,oe);_(E)&&E.mipmapsAutoUpdate===!0&&S(de),Ae.__version=we.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ie(P,E,Z){if(E.image.length!==6)return;let de=Oe(P,E),ce=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Z);let we=i.get(ce);if(ce.version!==we.__version||de===!0){t.activeTexture(n.TEXTURE0+Z);let Ae=yt.getPrimaries(yt.workingColorSpace),re=E.colorSpace===lr?null:yt.getPrimaries(E.colorSpace),oe=E.colorSpace===lr||Ae===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Te=E.isCompressedTexture||E.image[0].isCompressedTexture,Be=E.image[0]&&E.image[0].isDataTexture,F=[];for(let ke=0;ke<6;ke++)!Te&&!Be?F[ke]=y(E.image[ke],!0,s.maxCubemapSize):F[ke]=Be?E.image[ke].image:E.image[ke],F[ke]=ue(E,F[ke]);let ae=F[0],ge=r.convert(E.format,E.colorSpace),Me=r.convert(E.type),Ee=M(E.internalFormat,ge,Me,E.normalized,E.colorSpace),Le=E.isVideoTexture!==!0,et=we.__version===void 0||de===!0,_e=ce.dataReady,ut=b(E,ae);He(n.TEXTURE_CUBE_MAP,E);let Xe;if(E.isDepthTexture){if(Ee=v(E.format===Es,E.type),et)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ee,ae.width,ae.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ee,ae.width,ae.height,0,ge,Me,null)}else if(Te){Le&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ee,ae.width,ae.height);for(let ke=0;ke<6;ke++){Xe=F[ke].mipmaps;for(let dt=0;dt<Xe.length;dt++){let hn=Xe[dt];E.format!==Ki?ge!==null?Le?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,0,0,hn.width,hn.height,ge,hn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,Ee,hn.width,hn.height,0,hn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,0,0,hn.width,hn.height,ge,Me,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,Ee,hn.width,hn.height,0,ge,Me,hn.data)}}}else{if(Xe=E.mipmaps,Le&&et){Xe.length>0&&ut++;let ke=ye(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ee,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Be){Le?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,F[ke].width,F[ke].height,ge,Me,F[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ee,F[ke].width,F[ke].height,0,ge,Me,F[ke].data);for(let dt=0;dt<Xe.length;dt++){let Bi=Xe[dt].image[ke].image;Le?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,0,0,Bi.width,Bi.height,ge,Me,Bi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,Ee,Bi.width,Bi.height,0,ge,Me,Bi.data)}}else{Le?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ge,Me,F[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ee,ge,Me,F[ke]);for(let dt=0;dt<Xe.length;dt++){let hn=Xe[dt];Le?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,0,0,ge,Me,hn.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,Ee,ge,Me,hn.image[ke])}}}_(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),we.__version=ce.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ve(P,E,Z,de,ce,we){let Ae=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),oe=M(Z.internalFormat,Ae,re,Z.normalized,Z.colorSpace),Te=i.get(E),Be=i.get(Z);if(Be.__renderTarget=E,!Te.__hasExternalTextures){let F=Math.max(1,E.width>>we),ae=Math.max(1,E.height>>we);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,we,oe,F,ae,E.depth,0,Ae,re,null):t.texImage2D(ce,we,oe,F,ae,0,Ae,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),k(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ce,Be.__webglTexture,0,It(E)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,ce,Be.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(P,E,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let de=E.depthTexture,ce=de&&de.isDepthTexture?de.type:null,we=v(E.stencilBuffer,ce),Ae=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;k(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(E),we,E.width,E.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(E),we,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,we,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,P)}else{let de=E.textures;for(let ce=0;ce<de.length;ce++){let we=de[ce],Ae=r.convert(we.format,we.colorSpace),re=r.convert(we.type),oe=M(we.internalFormat,Ae,re,we.normalized,we.colorSpace);k(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(E),oe,E.width,E.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(E),oe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(P,E,Z){let de=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(E.depthTexture);ce.__renderTarget=E;let we=de?E.depthTexture.image[0]:E.depthTexture.image;(!ce.__webglTexture||we.width!==E.width||we.height!==E.height)&&(we.width=E.width,we.height=E.height,E.depthTexture.needsUpdate=!0),de?te(E.depthTexture,0):Y(E.depthTexture,0);let Ae=ce.__webglTexture,re=It(E),oe=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Te=E.depthTexture.format===Es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===bs)k(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,oe,Ae,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,oe,Ae,0);else if(E.depthTexture.format===Es)k(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,oe,Ae,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,oe,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(P){let E=i.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let de=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){let ce=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",ce)};de.addEventListener("dispose",ce),E.__depthDisposeCallback=ce}E.__boundDepthTexture=de}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(Z)for(let de=0;de<6;de++)ze(E.__webglFramebuffer[de],P,de);else P.texture.mipmaps.length>0?ze(E.__webglFramebuffer[0],P,0):ze(E.__webglFramebuffer,P,0);else if(Z){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=n.createRenderbuffer(),Fe(E.__webglDepthbuffer[de],P,!1);else{let ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,we)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Fe(E.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(P,E,Z){let de=i.get(P);E!==void 0&&ve(de.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&at(P)}function mt(P){let E=P.texture,Z=i.get(P),de=i.get(E);P.addEventListener("dispose",I),A(P);let ce=P.textures,we=P.isWebGLCubeRenderTarget===!0,Ae=ce.length>1;if(Ae||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=E.version,a.memory.textures++),we){Z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(E.mipmaps.length>0){Z.__webglFramebuffer[re]=[];for(let oe=0;oe<E.mipmaps.length;oe++)Z.__webglFramebuffer[re][oe]=n.createFramebuffer()}else Z.__webglFramebuffer[re]=n.createFramebuffer()}else{if(E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let re=0;re<E.mipmaps.length;re++)Z.__webglFramebuffer[re]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let re=0,oe=ce.length;re<oe;re++){let Te=i.get(ce[re]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&k(P)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<ce.length;re++){let oe=ce[re];Z.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);let Te=r.convert(oe.format,oe.colorSpace),Be=r.convert(oe.type),F=M(oe.internalFormat,Te,Be,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ae=It(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),He(n.TEXTURE_CUBE_MAP,E);for(let re=0;re<6;re++)if(E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)ve(Z.__webglFramebuffer[re][oe],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else ve(Z.__webglFramebuffer[re],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let re=0,oe=ce.length;re<oe;re++){let Te=ce[re],Be=i.get(Te),F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Be.__webglTexture),He(F,Te),ve(Z.__webglFramebuffer,P,Te,n.COLOR_ATTACHMENT0+re,F,0),_(Te)&&S(F)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,de.__webglTexture),He(re,E),E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)ve(Z.__webglFramebuffer[oe],P,E,n.COLOR_ATTACHMENT0,re,oe);else ve(Z.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,re,0);_(E)?S(re):E.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&at(P)}function H(P){let E=P.textures;for(let Z=0,de=E.length;Z<de;Z++){let ce=E[Z];if(_(ce)&&ce.mipmapsAutoUpdate===!0){let we=w(P),Ae=i.get(ce).__webglTexture;t.bindTexture(we,Ae),S(we),t.unbindTexture()}}}let tn=[];function ft(P){if(P.samples>0){if(k(P)===!1){let E=P.textures,Z=P.width,de=P.height,ce=n.COLOR_BUFFER_BIT,we=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(P),re=E.length>1;if(re)for(let Te=0;Te<E.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Te=0;Te<E.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Te]);let Be=i.get(E[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Be,0)}n.blitFramebuffer(0,0,Z,de,0,0,Z,de,ce,n.NEAREST),l===!0&&(tn.length=0,tn.push(n.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&tn.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Te=0;Te<E.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Te]);let Be=i.get(E[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function It(P){return Math.min(s.maxSamples,P.samples)}function k(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ie(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ue(P,E){let Z=P.colorSpace,de=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==ua&&Z!==lr&&(yt.getTransfer(Z)===Pt?(de!==Ki||ce!==Gn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",Z)),E}function ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=q,this.getTextureUnits=O,this.setTextureUnits=X,this.setTexture2D=Y,this.setTexture2DArray=$,this.setTexture3D=ee,this.setTextureCube=te,this.rebindTextures=lt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=k,this.dispose=D}function tM(n,e){function t(i,s=lr){let r,a=yt.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===du)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===id)return n.BYTE;if(i===sd)return n.SHORT;if(i===Co)return n.UNSIGNED_SHORT;if(i===uu)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===od)return n.ALPHA;if(i===ld)return n.RGB;if(i===Ki)return n.RGBA;if(i===bs)return n.DEPTH_COMPONENT;if(i===Es)return n.DEPTH_STENCIL;if(i===pu)return n.RED;if(i===mu)return n.RED_INTEGER;if(i===Cr)return n.RG;if(i===gu)return n.RG_INTEGER;if(i===xu)return n.RGBA_INTEGER;if(i===$l||i===Kl||i===Jl||i===Ql)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ql)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vu||i===yu||i===_u||i===bu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_u)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mu||i===Su||i===wu||i===Tu||i===Au||i===ec||i===Eu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mu||i===Su)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tu)return r.COMPRESSED_R11_EAC;if(i===Au)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ec)return r.COMPRESSED_RG11_EAC;if(i===Eu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cu||i===Ru||i===Pu||i===Iu||i===Lu||i===ku||i===Du||i===Nu||i===Uu||i===Fu||i===Ou||i===zu||i===Bu||i===Vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ru)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Iu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ku)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Du)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ou)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vu)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gu||i===Hu||i===Wu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Gu)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qu||i===Xu||i===tc||i===Yu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_a?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var nM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iM=`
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

}`,Dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Rl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new wt({vertexShader:nM,fragmentShader:iM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends Ms{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Dd,g={},y=t.getContextAttributes(),_=null,S=null,w=[],M=[],v=new Se,b=null,A=null,T=new Zn;T.viewport=new Ct;let C=new Zn;C.viewport=new Ct;let I=[T,C],L=new lu,N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Y=w[V];return Y===void 0&&(Y=new vo,w[V]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(V){let Y=w[V];return Y===void 0&&(Y=new vo,w[V]=Y),Y.getGripSpace()},this.getHand=function(V){let Y=w[V];return Y===void 0&&(Y=new vo,w[V]=Y),Y.getHandSpace()};function G(V){let Y=M.indexOf(V.inputSource);if(Y===-1)return;let $=w[Y];$!==void 0&&($.update(V.inputSource,V.frame,c||a),$.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let V=0;V<w.length;V++){let Y=M[V];Y!==null&&(M[V]=null,w[V].disconnect(Y))}N=null,D=null,m.reset();for(let V in g)delete g[V];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,S=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),A!==null){let V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ee=null,te=null;y.depth&&(te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=y.stencil?Es:bs,ee=y.stencil?_a:$i);let me={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Jn(f.textureWidth,f.textureHeight,{format:Ki,type:Gn,depthTexture:new ir(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Jn(d.framebufferWidth,d.framebufferHeight,{format:Ki,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(V){for(let Y=0;Y<V.removed.length;Y++){let $=V.removed[Y],ee=M.indexOf($);ee>=0&&(M[ee]=null,w[ee].disconnect($))}for(let Y=0;Y<V.added.length;Y++){let $=V.added[Y],ee=M.indexOf($);if(ee===-1){for(let me=0;me<w.length;me++)if(me>=M.length){M.push($),ee=me;break}else if(M[me]===null){M[me]=$,ee=me;break}if(ee===-1)break}let te=w[ee];te&&te.connect($)}}function B(V,Y){Y===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Y.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let Y=V.near,$=V.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&($=m.depthFar)),L.near=C.near=T.near=Y,L.far=C.far=T.far=$,(N!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,D=L.far),L.layers.mask=V.layers.mask|6,T.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let ee=V.parent,te=L.cameras;B(L,ee);for(let me=0;me<te.length;me++)B(te[me],ee);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),q(V,L,ee)};function q(V,Y,$){$===null?V.matrix.copy(Y.matrixWorld):(V.matrix.copy($.matrixWorld),V.matrix.invert(),V.matrix.multiply(Y.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Fh*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(V){return g[V]};let O=null;function X(V,Y){if(h=Y.getViewerPose(c||a),p=Y,h!==null){let $=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ee=!1;$.length!==L.cameras.length&&(L.cameras.length=0,ee=!0);for(let pe=0;pe<$.length;pe++){let He=$[pe],Oe=null;if(d!==null)Oe=d.getViewport(He);else{let he=u.getViewSubImage(f,He);Oe=he.viewport,pe===0&&(e.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(S))}let ne=I[pe];ne===void 0&&(ne=new Zn,ne.layers.enable(pe),ne.viewport=new Ct,I[pe]=ne),ne.matrix.fromArray(He.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(He.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),pe===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ee===!0&&L.cameras.push(ne)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let pe=u.getDepthInformation($[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,s.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let pe=0;pe<$.length;pe++){let He=$[pe].camera;if(He){let Oe=g[He];Oe||(Oe=new Rl,g[He]=Oe);let ne=u.getCameraImage(He);Oe.sourceTexture=ne}}}}for(let $=0;$<w.length;$++){let ee=M[$],te=w[$];ee!==null&&te!==void 0&&te.update(ee,Y,c||a)}O&&O(V,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),p=null}let Q=new Rg;Q.setAnimationLoop(X),this.setAnimationLoop=function(V){O=V},this.dispose=function(){}}},sM=new Ze,zg=new Je;zg.set(-1,0,0,0,1,0,0,0,1);function rM(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,gd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,_,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),_=y.envMap,S=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(sM.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function aM(n,e,t,i){let s={},r={};function a(y,_){let S=_.program;i.uniformBlockBinding(y,S,s[y.id])}function o(y,_){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(y,w);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let _=n.createBuffer(),S=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],S=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,v=S.length;M<v;M++){let b=S[M];if(Array.isArray(b))for(let A=0,T=b.length;A<T;A++)h(b[A],M,A,w);else h(b,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,_,S,w){if(f(y,_,S,w)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let A=0;A<v.length;A++){let T=v[A],C=x(T,!0);u(T,y.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function u(y,_,S){typeof y=="number"||typeof y=="boolean"?_[S]=y:y.isMatrix3?(_[S]=y.elements[0],_[S+1]=y.elements[1],_[S+2]=y.elements[2],_[S+3]=0,_[S+4]=y.elements[3],_[S+5]=y.elements[4],_[S+6]=y.elements[5],_[S+7]=0,_[S+8]=y.elements[6],_[S+9]=y.elements[7],_[S+10]=y.elements[8],_[S+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-S),S):y.toArray(_,S)}function f(y,_,S,w){let M=y.value,v=_+"_"+S;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let b=w[v],A=!1;for(let T=0;T<M.length;T++)d(M[T],b,T)===!0&&(A=!0);return A}return d(M,w,v)}function d(y,_,S){if(_[S]===void 0)return typeof y=="number"||typeof y=="boolean"?_[S]=y:ArrayBuffer.isView(y)?_[S]=y.slice():_[S]=y.clone(),!0;{let w=_[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let _=y.uniforms,S=0,w=16;for(let v=0,b=_.length;v<b;v++){let A=Array.isArray(_[v])?_[v]:[_[v]];for(let T=0,C=A.length;T<C;T++){let I=A[T],L=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(_[v])||Array.isArray(I.value),D=S;for(let z=0,j=L.length;z<j;z++){let B=L[z],q=x(B,N),O=S%w,X=O%q.boundary,Q=O+X;S+=X,Q!==0&&w-Q<q.storage&&(S+=w-Q),z===0&&(D=S),S+=q.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((S-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let M=S%w;return M>0&&(S+=w-M),y.__size=S,y.__cache={},this}function x(y,_){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let _=y.target;_.removeEventListener("dispose",m),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var oM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cs=null;function lM(){return Cs===null&&(Cs=new nr(oM,16,16,Cr,bi),Cs.name="DFG_LUT",Cs.minFilter=$n,Cs.magFilter=$n,Cs.wrapS=ys,Cs.wrapT=ys,Cs.generateMipmaps=!1,Cs.needsUpdate=!0),Cs}var tf=class{constructor(e={}){let{canvas:t=Km(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Gn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([xu,gu,mu]),g=new Set([Gn,$i,Co,_a,fu,du]),y=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,v=[],b=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,I=null,L=null,N=null,D=null;this._outputColorSpace=Rn;let G=0,z=0,j=null,B=-1,q=null,O=new Ct,X=new Ct,Q=null,V=new De(0),Y=0,$=t.width,ee=t.height,te=1,me=null,Ce=null,pe=new Ct(0,0,$,ee),He=new Ct(0,0,$,ee),Oe=!1,ne=new br,he=new Gh,le=!1,Ie=!1,ve=new Ze,Fe=new U,ze=new Ct,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function mt(){return j===null?te:1}let H=i;function tn(R,W){return t.getContext(R,W)}let ft,It,k,ie,ue,ye,P,E,Z,de,ce,we,Ae,re,oe,Te,Be,F,ae,ge,Me,Ee,Le;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),H===null){let W="webgl2";if(H=tn(W,R),H===null)throw tn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(R){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Ke("WebGLRenderer: "+R.message),R}function et(){ft=new yb(H),ft.init(),Me=new tM(H,ft),It=new lb(H,ft,e,Me),k=new Q4(H,ft),It.reversedDepthBuffer&&f&&k.buffers.depth.setReversed(!0),L=H.createFramebuffer(),N=H.createFramebuffer(),D=H.createFramebuffer(),ie=new Mb(H),ue=new z4,ye=new eM(H,ft,k,ue,It,Me,ie),P=new vb(T),E=new bv(H),Ee=new ab(H,E),Z=new _b(H,E,ie,Ee),de=new wb(H,Z,E,Ee,ie),F=new Sb(H,It,ye),oe=new cb(ue),ce=new O4(T,P,ft,It,Ee,oe),we=new rM(T,ue),Ae=new V4,re=new Y4(ft),Be=new rb(T,P,k,de,p,l),Te=new J4(T,de,It),Le=new aM(H,ie,It,k),ae=new ob(H,ft,ie),ge=new bb(H,ft,ie),ie.programs=ce.programs,T.capabilities=It,T.extensions=ft,T.properties=ue,T.renderLists=Ae,T.shadowMap=Te,T.state=k,T.info=ie}x!==Gn&&(A=new Ab(x,t.width,t.height,o,s,r));let _e=new Nd(T,H);this.xr=_e,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(R){R===void 0||R===te||(te=R,this.setSize($,ee,!1))},this.getSize=function(R){return R.set($,ee)},this.setSize=function(R,W,se=!0){if(_e.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,ee=W,t.width=Math.floor(R*te),t.height=Math.floor(W*te),se===!0&&(t.style.width=R+"px",t.style.height=W+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set($*te,ee*te).floor()},this.setDrawingBufferSize=function(R,W,se){$=R,ee=W,te=se,t.width=Math.floor(R*se),t.height=Math.floor(W*se),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(x===Gn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(pe)},this.setViewport=function(R,W,se,K){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,W,se,K),k.viewport(O.copy(pe).multiplyScalar(mt()).round())},this.getScissor=function(R){return R.copy(He)},this.setScissor=function(R,W,se,K){R.isVector4?He.set(R.x,R.y,R.z,R.w):He.set(R,W,se,K),k.scissor(X.copy(He).multiplyScalar(mt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(R){k.setScissorTest(Oe=R)},this.setOpaqueSort=function(R){me=R},this.setTransparentSort=function(R){Ce=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,se=!0){let K=0;if(R){let J=!1;if(j!==null){let Re=j.texture.format;J=m.has(Re)}if(J){let Re=j.texture.type,Ve=g.has(Re),Pe=Be.getClearColor(),Ue=Be.getClearAlpha(),je=Pe.r,it=Pe.g,vt=Pe.b;Ve?(y[0]=je,y[1]=it,y[2]=vt,y[3]=Ue,H.clearBufferuiv(H.COLOR,0,y)):(_[0]=je,_[1]=it,_[2]=vt,_[3]=Ue,H.clearBufferiv(H.COLOR,0,_))}else K|=H.COLOR_BUFFER_BIT}W&&(K|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(K|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),A!==null&&A.dispose(),Be.dispose(),Ae.dispose(),re.dispose(),ye.dispose(),ue.dispose(),P.dispose(),de.dispose(),Z.dispose(),Ee.dispose(),Le.dispose(),ce.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",t1),_e.removeEventListener("sessionend",n1),jr.stop()};function ut(R){R.preventDefault(),dd("WebGLRenderer: Context Lost."),C=!0}function Xe(){dd("WebGLRenderer: Context Restored."),C=!1;let R=ie.autoReset,W=Te.enabled,se=Te.autoUpdate,K=Te.needsUpdate,J=Te.type;et(),ie.autoReset=R,Te.enabled=W,Te.autoUpdate=se,Te.needsUpdate=K,Te.type=J}function ke(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function dt(R){let W=R.target;W.removeEventListener("dispose",dt),hn(W)}function hn(R){Bi(R),ue.remove(R)}function Bi(R){let W=ue.get(R).programs;W!==void 0&&(W.forEach(function(se){ce.releaseProgram(se)}),(R.isShaderMaterial||R.isNodeMaterial)&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,se,K,J,Re){W===null&&(W=at);let Ve=J.isMesh&&J.matrixWorld.determinantAffine()<0,Pe=N3(R,W,se,K,J);k.setMaterial(K,Ve);let Ue=se.index,je=1;if(K.wireframe===!0){if(Ue=Z.getWireframeAttribute(se),Ue===void 0)return;je=2}let it=se.drawRange,vt=se.attributes.position,qe=it.start*je,gt=(it.start+it.count)*je;Re!==null&&(qe=Math.max(qe,Re.start*je),gt=Math.min(gt,(Re.start+Re.count)*je)),Ue!==null?(qe=Math.max(qe,0),gt=Math.min(gt,Ue.count)):vt!=null&&(qe=Math.max(qe,0),gt=Math.min(gt,vt.count));let nn=gt-qe;if(nn<0||nn===1/0)return;Ee.setup(J,K,Pe,se,Ue);let zt,Ut=ae;if(Ue!==null&&(zt=E.get(Ue),Ut=ge,Ut.setIndex(zt)),J.isMesh)K.wireframe===!0?(k.setLineWidth(K.wireframeLinewidth*mt()),Ut.setMode(H.LINES)):Ut.setMode(H.TRIANGLES);else if(J.isLine){let Nn=K.linewidth;Nn===void 0&&(Nn=1),k.setLineWidth(Nn*mt()),J.isLineSegments?Ut.setMode(H.LINES):J.isLineLoop?Ut.setMode(H.LINE_LOOP):Ut.setMode(H.LINE_STRIP)}else J.isPoints?Ut.setMode(H.POINTS):J.isSprite&&Ut.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Ut.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Nn=J._multiDrawStarts,Ge=J._multiDrawCounts,jn=J._multiDrawCount,Et=Ue?E.get(Ue).bytesPerElement:1,Zr=ue.get(K).currentProgram.getUniforms();for(let Un=0;Un<jn;Un++)Zr.setValue(H,"_gl_DrawID",Un),Ut.render(Nn[Un]/Et,Ge[Un])}else if(J.isInstancedMesh)Ut.renderInstances(qe,nn,J.count);else if(se.isInstancedBufferGeometry){let Nn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ge=Math.min(se.instanceCount,Nn);Ut.renderInstances(qe,nn,Ge)}else Ut.render(qe,nn)};function e1(R,W,se,K){I!==null&&R.isNodeMaterial&&I.setObject(K,R),le===!0&&oe.setState(R,se,!1),R.transparent===!0&&R.side===Tn&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,Zo(R,W,K),R.side=Ts,R.needsUpdate=!0,Zo(R,W,K),R.side=Tn):Zo(R,W,K)}this.compile=function(R,W,se=null){se===null&&(se=R),I!==null&&I.renderStart(R,W,se),M=re.get(se),M.init(W),b.push(M),se.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),R!==se&&R.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Ie=this.localClippingEnabled,le=oe.init(this.clippingPlanes,Ie),le===!0&&oe.setGlobalState(this.clippingPlanes,W),I!==null&&Te.render(M.state.shadowsArray,se,W);let K=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Re=J.material;if(Re)if(Array.isArray(Re))for(let Ve=0;Ve<Re.length;Ve++){let Pe=Re[Ve];e1(Pe,se,W,J),K.add(Pe)}else e1(Re,se,W,J),K.add(Re)}),M=b.pop(),I!==null&&I.renderEnd(),K},this.compileAsync=function(R,W,se=null){let K=this.compile(R,W,se);return new Promise(J=>{function Re(){if(K.forEach(function(Ve){let Ue=ue.get(Ve).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(Ve)}),K.size===0){J(R);return}setTimeout(Re,10)}ft.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Bf=null;function k3(R){Bf&&Bf(R)}function t1(){jr.stop()}function n1(){jr.start()}let jr=new Rg;jr.setAnimationLoop(k3),typeof self<"u"&&jr.setContext(self),this.setAnimationLoop=function(R){Bf=R,_e.setAnimationLoop(R),R===null?jr.stop():jr.start()},_e.addEventListener("sessionstart",t1),_e.addEventListener("sessionend",n1),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(R,W);let se=_e.enabled===!0&&_e.isPresenting===!0,K=A!==null&&(j===null||se)&&A.begin(T,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(W),W=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,W,j),M=re.get(R,b.length),M.init(W),M.state.textureUnits=ye.getTextureUnits(),b.push(M),ve.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?he.setFromArrayCamera(W):ne.setFromProjectionMatrix(ve,Ii,W.reversedDepth),Ie=this.localClippingEnabled,le=oe.init(this.clippingPlanes,Ie),w=Ae.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ve=T.xr.getDepthSensingMesh();Ve!==null&&Vf(Ve,W,-1/0,T.sortObjects)}Vf(R,W,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(M.state.lightsArray),T.sortObjects===!0&&w.sort(me,Ce),lt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,lt&&Be.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),le===!0&&oe.beginShadows();let J=M.state.shadowsArray;if(Te.render(J,R,W),le===!0&&oe.endShadows(),(K&&A.hasRenderPass())===!1){let Ve=w.opaque,Pe=w.transmissive;if(M.setupLights(),W.isArrayCamera){let Ue=W.cameras;if(Pe.length>0)for(let je=0,it=Ue.length;je<it;je++){let vt=Ue[je];s1(Ve,Pe,R,vt)}lt&&Be.render(R);for(let je=0,it=Ue.length;je<it;je++){let vt=Ue[je];i1(w,R,vt,vt.viewport)}}else Pe.length>0&&s1(Ve,Pe,R,W),lt&&Be.render(R),i1(w,R,W)}j!==null&&z===0&&(ye.updateMultisampleRenderTarget(j),ye.updateRenderTargetMipmap(j)),K&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,W),Ee.resetDefaultState(),B=-1,q=null,b.pop(),b.length>0?(M=b[b.length-1],ye.setTextureUnits(M.state.textureUnits),le===!0&&oe.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function Vf(R,W,se,K){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Ve=W.isArrayCamera?he:ne;if(!R.frustumCulled||R.intersectsFrustum(Ve)){K&&ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ve);let Pe=de.update(R),Ue=R.material;Ue.visible&&w.push(R,Pe,Ue,se,ze.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Ve=W.isArrayCamera?he:ne;if(!R.frustumCulled||R.intersectsFrustum(Ve)){let Pe=de.update(R),Ue=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ze.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ze.copy(Pe.boundingSphere.center)),ze.applyMatrix4(R.matrixWorld).applyMatrix4(ve)),Array.isArray(Ue)){let je=Pe.groups;for(let it=0,vt=je.length;it<vt;it++){let qe=je[it],gt=Ue[qe.materialIndex];gt&&gt.visible&&w.push(R,Pe,gt,se,ze.z,qe,W)}}else Ue.visible&&w.push(R,Pe,Ue,se,ze.z,null,W)}}}let Re=R.children;for(let Ve=0,Pe=Re.length;Ve<Pe;Ve++)Vf(Re[Ve],W,se,K)}function i1(R,W,se,K){let{opaque:J,transmissive:Re,transparent:Ve}=R;M.setupLightsView(se),le===!0&&oe.setGlobalState(T.clippingPlanes,se),K&&k.viewport(O.copy(K)),J.length>0&&Lc(J,W,se),Re.length>0&&Lc(Re,W,se),Ve.length>0&&Lc(Ve,W,se),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function s1(R,W,se,K){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let qe=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new Jn(1,1,{generateMipmaps:!0,type:qe?bi:Gn,minFilter:or,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Re=M.state.transmissionRenderTarget[K.id],Ve=K.viewport||O;Re.setSize(Ve.z*T.transmissionResolutionScale,Ve.w*T.transmissionResolutionScale);let Pe=T.getRenderTarget(),Ue=T.getActiveCubeFace(),je=T.getActiveMipmapLevel();T.setRenderTarget(Re),T.getClearColor(V),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),lt&&Be.render(se);let it=T.toneMapping;T.toneMapping=As;let vt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),le===!0&&oe.setGlobalState(T.clippingPlanes,K),Lc(R,se,K),ye.updateMultisampleRenderTarget(Re),ye.updateRenderTargetMipmap(Re),ft.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let gt=0,nn=W.length;gt<nn;gt++){let zt=W[gt],{object:Ut,geometry:Nn,material:Ge,group:jn}=zt;if(Ge.side===Tn&&Ut.layers.test(K.layers)){let Et=Ge.side;Ge.side=gn,Ge.needsUpdate=!0,r1(Ut,se,K,Nn,Ge,jn),Ge.side=Et,Ge.needsUpdate=!0,qe=!0}}qe===!0&&(ye.updateMultisampleRenderTarget(Re),ye.updateRenderTargetMipmap(Re))}T.setRenderTarget(Pe,Ue,je),T.setClearColor(V,Y),vt!==void 0&&(K.viewport=vt),T.toneMapping=it}function Lc(R,W,se){let K=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Re=R.length;J<Re;J++){let Ve=R[J],{object:Pe,geometry:Ue,group:je}=Ve,it=Ve.material;it.allowOverride===!0&&K!==null&&(it=K),Pe.layers.test(se.layers)&&r1(Pe,W,se,Ue,it,je)}}function r1(R,W,se,K,J,Re){I!==null&&J.isNodeMaterial&&I.setObject(R,J),R.onBeforeRender(T,W,se,K,J,Re),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(T,W,se,K,R,Re),J.transparent===!0&&J.side===Tn&&J.forceSinglePass===!1?(J.side=gn,J.needsUpdate=!0,T.renderBufferDirect(se,W,K,J,R,Re),J.side=Ts,J.needsUpdate=!0,T.renderBufferDirect(se,W,K,J,R,Re),J.side=Tn):T.renderBufferDirect(se,W,K,J,R,Re),R.onAfterRender(T,W,se,K,J,Re)}function a1(R){let W=0;for(let se of R)se.texture!==null&&W++;return W}function Zo(R,W,se){W.isScene!==!0&&(W=at);let K=ue.get(R),J=M.state.lights,Re=M.state.shadowsArray,Ve=J.state.version,Pe=ce.getParameters(R,J.state,Re,W,se,M.state.lightProbeGridArray),Ue=ce.getProgramCacheKey(Pe),je=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=P.get(R.envMap||K.environment,it),K.envMapRotation=K.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",dt),je=new Map,K.programs=je,K.programVariants=new Map);let vt=je.get(Ue);if(vt!==void 0){if(K.currentProgram===vt&&K.lightsStateVersion===Ve)return l1(R,Pe),vt}else Pe.uniforms=ce.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,se,Pe),R.onBeforeCompile(Pe,T),vt=ce.acquireProgram(Pe,Ue),je.set(Ue,vt),K.uniforms=Pe.uniforms;let qe=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=oe.uniform),l1(R,Pe),K.needsLights=F3(R),K.lightsStateVersion=Ve,K.needsLights&&(qe.ambientLightColor.value=J.state.ambient,qe.sunLights.value=J.state.sun,qe.sunLightShadows.value=J.state.sunShadow,qe.directionalLights.value=J.state.directional,qe.directionalLightShadows.value=J.state.directionalShadow,qe.spotLights.value=J.state.spot,qe.spotLightShadows.value=J.state.spotShadow,qe.rectAreaLights.value=J.state.rectArea,qe.ltc_1.value=J.state.rectAreaLTC1,qe.ltc_2.value=J.state.rectAreaLTC2,qe.pointLights.value=J.state.point,qe.pointLightShadows.value=J.state.pointShadow,qe.hemisphereLights.value=J.state.hemi,qe.sunShadowMatrix.value=J.state.sunShadowMatrix,qe.sunShadowCascade.value=J.state.sunShadowCascade,qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qe.spotLightMatrix.value=J.state.spotLightMatrix,qe.spotLightMap.value=J.state.spotLightMap,qe.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=a1(M.state.lightProbeGridArray),K.currentProgram=vt,K.uniformsList=null,vt}function D3(R,W,se,K,J){let Re=ue.get(R),Ve=Re.currentProgram.id+","+K+","+J,Pe=Re.programVariants.get(Ve);return Pe===void 0?(Pe=Zo(R,W,se),Re.programVariants.set(Ve,Pe)):(Re.currentProgram=Pe,Re.uniformsList=null,Re.outputColorSpace=K,Re.toneMapping=J),Pe}function o1(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Po.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function l1(R,W){let se=ue.get(R);se.outputColorSpace=W.outputColorSpace,se.batching=W.batching,se.batchingColor=W.batchingColor,se.instancing=W.instancing,se.instancingColor=W.instancingColor,se.instancingMorph=W.instancingMorph,se.skinning=W.skinning,se.morphTargets=W.morphTargets,se.morphNormals=W.morphNormals,se.morphColors=W.morphColors,se.morphTargetsCount=W.morphTargetsCount,se.numClippingPlanes=W.numClippingPlanes,se.numIntersection=W.numClipIntersection,se.vertexAlphas=W.vertexAlphas,se.vertexTangents=W.vertexTangents,se.toneMapping=W.toneMapping}function N3(R,W,se,K,J){W.isScene!==!0&&(W=at),ye.resetTextureUnits();let Re=W.fog,Ve=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Pe=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:yt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,je=P.get(K.envMap||Ve,Ue),it=K.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,vt=!!se.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qe=!!se.morphAttributes.position,gt=!!se.morphAttributes.normal,nn=!!se.morphAttributes.color,zt=As;K.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(zt=T.toneMapping);let Ut=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Nn=Ut!==void 0?Ut.length:0,Ge=ue.get(K),jn=M.state.lights;if(le===!0&&(Ie===!0||R!==q)){let Ht=R===q&&K.id===B;oe.setState(K,R,Ht)}let Et=!1,Zr=!1;K.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==jn.state.version||J.isBatchedMesh&&Ge.batching===!1||!J.isBatchedMesh&&Ge.batching===!0||J.isBatchedMesh&&Ge.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ge.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ge.instancing===!1||!J.isInstancedMesh&&Ge.instancing===!0||J.isSkinnedMesh&&Ge.skinning===!1||!J.isSkinnedMesh&&Ge.skinning===!0||J.isInstancedMesh&&Ge.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ge.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ge.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ge.instancingMorph===!1&&J.morphTexture!==null||Ge.envMap!==je||K.fog===!0&&Ge.fog!==Re||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==it||Ge.vertexTangents!==vt||Ge.morphTargets!==qe||Ge.morphNormals!==gt||Ge.morphColors!==nn||Ge.morphTargetsCount!==Nn||Ge.numLightProbeGrids!==a1(M.state.lightProbeGridArray)?Et=!0:(Ge.outputColorSpace!==Pe||Ge.toneMapping!==zt)&&(Zr=!0):(Et=!0,Ge.__version=K.version);let Un=Ge.currentProgram;(Et===!0||Zr===!0)&&(Un=Zr===!0?D3(K,W,J,Pe,zt):Zo(K,W,J),I&&K.isNodeMaterial&&I.onUpdateProgram(K,Un,Ge));let kc=!1,pr=!1,$r=!1,Mt=Un.getUniforms(),Sn=Ge.uniforms;if(k.useProgram(Un.program)&&(kc=!0,pr=!0,$r=!0),K.id!==B&&(B=K.id,pr=!0),kc||q!==R){k.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(H,"projectionMatrix",R.projectionMatrix),Mt.setValue(H,"viewMatrix",R.matrixWorldInverse);let pn=Mt.map.cameraPosition;pn!==void 0&&pn.setValue(H,Fe.setFromMatrixPosition(R.matrixWorld)),It.logarithmicDepthBuffer&&Mt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Mt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,pr=!0,$r=!0)}if(Ge.needsLights&&(jn.state.sunShadowMap.length>0&&Mt.setValue(H,"sunShadowMap",jn.state.sunShadowMap,ye),jn.state.directionalShadowMap.length>0&&Mt.setValue(H,"directionalShadowMap",jn.state.directionalShadowMap,ye),jn.state.spotShadowMap.length>0&&Mt.setValue(H,"spotShadowMap",jn.state.spotShadowMap,ye),jn.state.pointShadowMap.length>0&&Mt.setValue(H,"pointShadowMap",jn.state.pointShadowMap,ye)),J.isSkinnedMesh){Mt.setOptional(H,J,"bindMatrix"),Mt.setOptional(H,J,"bindMatrixInverse");let Ht=J.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Mt.setValue(H,"boneTexture",Ht.boneTexture,ye))}J.isBatchedMesh&&(Mt.setOptional(H,J,"batchingTexture"),Mt.setValue(H,"batchingTexture",J._matricesTexture,ye),Mt.setOptional(H,J,"batchingIdTexture"),Mt.setValue(H,"batchingIdTexture",J._indirectTexture,ye),Mt.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&Mt.setValue(H,"batchingColorTexture",J._colorsTexture,ye));let Vi=se.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&F.update(J,se,Un),(pr||Ge.receiveShadow!==J.receiveShadow)&&(Ge.receiveShadow=J.receiveShadow,Mt.setValue(H,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(Sn.envMapIntensity.value=W.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=lM()),pr){if(Mt.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ge.needsLights&&U3(Sn,$r),Re&&K.fog===!0&&we.refreshFogUniforms(Sn,Re),we.refreshMaterialUniforms(Sn,K,te,ee,M.state.transmissionRenderTarget[R.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Ht=S,pn=0;for(let ds of M.state.lightProbeGridArray)ds.texture!==null&&(Ht.textures[pn]=ds.texture,Ht.min[pn]=ds.boundingBox.min,Ht.max[pn]=ds.boundingBox.max,Ht.resolution[pn]=ds.resolution,Ht.intensity[pn]=ds.intensity,pn++);for(let ds in Ht)Ht[ds].length=pn;Sn.probesSH.value=Ht.textures,Sn.probesMin.value=Ht.min,Sn.probesMax.value=Ht.max,Sn.probesResolution.value=Ht.resolution,Sn.probesIntensity.value=Ht.intensity}Po.upload(H,o1(Ge),Sn,ye)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Po.upload(H,o1(Ge),Sn,ye),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Mt.setValue(H,"center",J.center),Mt.setValue(H,"modelViewMatrix",J.modelViewMatrix),Mt.setValue(H,"normalMatrix",J.normalMatrix),Mt.setValue(H,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let Ht=K.uniformsGroups;for(let pn=0,ds=Ht.length;pn<ds;pn++){let h1=Ht[pn];Le.update(h1,Un),Le.bind(h1,Un)}}return Un}function U3(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function F3(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,W,se){let K=ue.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ue.get(R.texture).__webglTexture=W,ue.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:se,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let se=ue.get(R);se.__webglFramebuffer=W,se.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,se=0){j=R,G=W,z=se;let K=null,J=!1,Re=!1;if(R){let Pe=ue.get(R);if(Pe.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(H.FRAMEBUFFER,Pe.__webglFramebuffer),O.copy(R.viewport),X.copy(R.scissor),Q=R.scissorTest,k.viewport(O),k.scissor(X),k.setScissorTest(Q),B=-1;return}else if(Pe.__webglFramebuffer===void 0)ye.setupRenderTarget(R);else if(Pe.__hasExternalTextures)ye.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let it=R.depthTexture;if(Pe.__boundDepthTexture!==it){if(it!==null&&ue.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(R)}}let Ue=R.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Re=!0);let je=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[W])?K=je[W][se]:K=je[W],J=!0):R.samples>0&&ye.useMultisampledRTT(R)===!1?K=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?K=je[se]:K=je,O.copy(R.viewport),X.copy(R.scissor),Q=R.scissorTest}else O.copy(pe).multiplyScalar(te).round(),X.copy(He).multiplyScalar(te).round(),Q=Oe;if(se!==0&&(K=L),k.bindFramebuffer(H.FRAMEBUFFER,K)&&k.drawBuffers(R,K),k.viewport(O),k.scissor(X),k.setScissorTest(Q),J){let Pe=ue.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pe.__webglTexture,se)}else if(Re){let Pe=W;for(let Ue=0;Ue<R.textures.length;Ue++){let je=ue.get(R.textures[Ue]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ue,je.__webglTexture,se,Pe)}}else if(R!==null&&se!==0){let Pe=ue.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pe.__webglTexture,se)}B=-1};function c1(R){let W=ue.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=It.textureFormatReadable(R.format),W.__typeReadable=It.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,se,K,J,Re,Ve,Pe=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let je=k.getBoundFramebuffer(H.READ_FRAMEBUFFER);k.bindFramebuffer(H.READ_FRAMEBUFFER,Ue);try{let it=R.textures[Pe],vt=it.format,qe=it.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let gt=c1(it);if(gt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-K&&se>=0&&se<=R.height-J&&H.readPixels(W,se,K,J,Me.convert(vt),Me.convert(qe),Re)}finally{k.bindFramebuffer(H.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,W,se,K,J,Re,Ve,Pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(W>=0&&W<=R.width-K&&se>=0&&se<=R.height-J){let je=k.getBoundFramebuffer(H.READ_FRAMEBUFFER);k.bindFramebuffer(H.READ_FRAMEBUFFER,Ue);let it=R.textures[Pe],vt=it.format,qe=it.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let gt=c1(it);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,nn),H.bufferData(H.PIXEL_PACK_BUFFER,Re.byteLength,H.STREAM_READ),H.readPixels(W,se,K,J,Me.convert(vt),Me.convert(qe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),k.bindFramebuffer(H.READ_FRAMEBUFFER,je);let zt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Qm(H,zt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,nn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Re),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(nn),H.deleteSync(zt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,se=0){let K=Math.pow(2,-se),J=Math.floor(R.image.width*K),Re=Math.floor(R.image.height*K),Ve=W!==null?W.x:0,Pe=W!==null?W.y:0;ye.setTexture2D(R,0),k.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,se,0,0,Ve,Pe,J,Re),k.unbindTexture()},this.copyTextureToTexture=function(R,W,se=null,K=null,J=0,Re=0){let Ve,Pe,Ue,je,it,vt,qe,gt,nn,zt=R.isCompressedTexture?R.mipmaps[Re]:R.image;if(se!==null)Ve=se.max.x-se.min.x,Pe=se.max.y-se.min.y,Ue=se.isBox3?se.max.z-se.min.z:1,je=se.min.x,it=se.min.y,vt=se.isBox3?se.min.z:0;else{let Mt=Math.pow(2,-J);Ve=Math.floor(R.width*Mt),Pe=Math.floor(R.height*Mt),R.isDataArrayTexture?Ue=zt.depth:R.isData3DTexture?Ue=Math.floor(zt.depth*Mt):Ue=1,je=0,it=0,vt=0}K!==null?(qe=K.x,gt=K.y,nn=K.z):(qe=0,gt=0,nn=0);let Ut=Me.convert(W.format),Nn=Me.convert(W.type),Ge;W.isData3DTexture?(ye.setTexture3D(W,0),Ge=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ye.setTexture2DArray(W,0),Ge=H.TEXTURE_2D_ARRAY):(ye.setTexture2D(W,0),Ge=H.TEXTURE_2D),k.activeTexture(H.TEXTURE0),k.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);let jn=k.getParameter(H.UNPACK_ROW_LENGTH),Et=k.getParameter(H.UNPACK_IMAGE_HEIGHT),Zr=k.getParameter(H.UNPACK_SKIP_PIXELS),Un=k.getParameter(H.UNPACK_SKIP_ROWS),kc=k.getParameter(H.UNPACK_SKIP_IMAGES);k.pixelStorei(H.UNPACK_ROW_LENGTH,zt.width),k.pixelStorei(H.UNPACK_IMAGE_HEIGHT,zt.height),k.pixelStorei(H.UNPACK_SKIP_PIXELS,je),k.pixelStorei(H.UNPACK_SKIP_ROWS,it),k.pixelStorei(H.UNPACK_SKIP_IMAGES,vt);let pr=R.isDataArrayTexture||R.isData3DTexture,$r=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Mt=ue.get(R),Sn=ue.get(W),Vi=ue.get(Mt.__renderTarget),Ht=ue.get(Sn.__renderTarget);k.bindFramebuffer(H.READ_FRAMEBUFFER,Vi.__webglFramebuffer),k.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let pn=0;pn<Ue;pn++)pr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,J,vt+pn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ue.get(W).__webglTexture,Re,nn+pn)),H.blitFramebuffer(je,it,je+Ve,it+Pe,qe,gt,qe+Ve,gt+Pe,H.DEPTH_BUFFER_BIT,H.NEAREST);k.bindFramebuffer(H.READ_FRAMEBUFFER,null),k.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||ue.has(R)){let Mt=ue.get(R),Sn=ue.get(W);k.bindFramebuffer(H.READ_FRAMEBUFFER,N),k.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let Vi=0;Vi<Ue;Vi++)pr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.__webglTexture,J,vt+Vi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mt.__webglTexture,J),$r?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Sn.__webglTexture,Re,nn+Vi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Sn.__webglTexture,Re),J!==0?H.blitFramebuffer(je,it,je+Ve,it+Pe,qe,gt,qe+Ve,gt+Pe,H.COLOR_BUFFER_BIT,H.NEAREST):$r?H.copyTexSubImage3D(Ge,Re,qe,gt,nn+Vi,je,it,Ve,Pe):H.copyTexSubImage2D(Ge,Re,qe,gt,je,it,Ve,Pe);k.bindFramebuffer(H.READ_FRAMEBUFFER,null),k.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else $r?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ge,Re,qe,gt,nn,Ve,Pe,Ue,Ut,Nn,zt.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(Ge,Re,qe,gt,nn,zt.width,zt.height,Ue,Ut,zt.data):H.texSubImage3D(Ge,Re,qe,gt,nn,Ve,Pe,Ue,Ut,Nn,zt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Re,qe,gt,Ve,Pe,Ut,Nn,zt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Re,qe,gt,zt.width,zt.height,Ut,zt.data):H.texSubImage2D(H.TEXTURE_2D,Re,qe,gt,Ve,Pe,Ut,Nn,zt);k.pixelStorei(H.UNPACK_ROW_LENGTH,jn),k.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et),k.pixelStorei(H.UNPACK_SKIP_PIXELS,Zr),k.pixelStorei(H.UNPACK_SKIP_ROWS,Un),k.pixelStorei(H.UNPACK_SKIP_IMAGES,kc),Re===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&H.generateMipmap(Ge),k.unbindTexture()},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ye.setTextureCube(R,0):R.isData3DTexture?ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ye.setTexture2DArray(R,0):ye.setTexture2D(R,0),k.unbindTexture()},this.resetState=function(){G=0,z=0,j=null,k.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Tt=1117477,Is=2696771,ki=1052713,rf=3420248,on=16776182,Ps=16717436,Mi=319191,Ls=16738579,Di=16759079,Qi=16757889,es=16764485,cM=16325170,hM=1140479,Bg=16479840,Rr=11651050,{cos:Ni,sin:Yt,PI:en}=Math,Ot=[-1,1],ks=gs(new wt({vertexColors:!0,uniforms:{flash:{value:0}},vertexShader:`
    varying vec3 paint;
    varying float cueMask;
    attribute float finish;
    ${Kc}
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
    }`})),ac=gs(ks.clone());ac.uniforms.flash.value=.78;var Fd=[16753210,2487551].map(n=>{let e=gs(ks.clone());return e.defines={HERO:1},e.uniforms.contour={value:new De(n)},e}),uM=Fd.map(n=>{let e=gs(n.clone());return e.uniforms.flash.value=.78,e}),Ud=new Map,fM=new Set([es,Rr,4347772,4871808,9280963,13202220,9684223]),dM=new Set([16717699,2422783,13565748,12517372,16383231]);function ot(n,e,t,i=0,s=0,r=0){if(!Ud.has(e)){let f=function(S,w,M=!1){let v=S[0].length,b=fM.has(w)?.92:w===Tt||dM.has(w)?-1:w===ki||w===rf?.33:w===Qi?.035:.149;u.setHex(w);function A(C){return o.push(...C),l.push(u.r,u.g,u.b),c.push(b),c.length-1}function T(C,I,L){M?h.push(L,I,C):h.push(C,I,L)}for(let C=0;C<S.length-1;C++){let I=S[C],L=S[C+1];if(v<=4)for(let N=0;N<v;N++){let D=(N+1)%v,G=A(I[N]),z=A(I[D]),j=A(L[N]),B=A(L[D]);T(G,z,j),T(z,B,j)}else{C||I.forEach(A);let N=c.length-v;L.forEach(A);for(let D=0;D<v;D++){let G=N+D,z=N+(D+1)%v;T(G,z,G+v),T(z,z+v,G+v)}}}for(let C of[0,S.length-1]){let I=c.length;S[C].forEach(A);for(let L=1;L<v-1;L++)C?T(I,I+L,I+L+1):T(I,I+L+1,I+L)}},d=function(S,w,M,v,b,A=10,T=0,C=0,I=0,L=0,N=en/A){let D=new mn(I,L,C,"YXZ"),G=new U;function z(j){let B=b.map(([q,O,X,Q=0,V=0],Y)=>Array.from({length:A},($,ee)=>{let te=ee*2*en/A+N;return G.set(Q+(O+j)*Yt(te),q+(Y===0?-j:Y===b.length-1?j:0),V+(X+j)*Ni(te)).applyEuler(D),[G.x+w,G.y+M,G.z+v]}));f(B,j?Tt:S,j>0)}z(0),T&&z(T)},p=function(S,w,M=[0,0,1],v=6,b=2,A=0){let T=new Mr(w.map(D=>new U(...D))),C=(w.length-1)*b,I=new U(...M),L=[];for(let D=0;D<=C;D++){let G=D/C,z=T.getPoint(G),j=T.getTangent(G),B=new U().crossVectors(j,I);B.lengthSq()<.001&&B.crossVectors(j,Math.abs(j.x)<.95?new U(1,0,0):new U(0,1,0)),B.normalize(),I.crossVectors(B,j).normalize();let q=Math.min(w.length-2,Math.floor(D/b)),O=D/b-q,X=w[q],Q=w[q+1];L.push([z,B,I.clone(),X[3]+(Q[3]-X[3])*O,X[4]+(Q[4]-X[4])*O])}function N(D){f(L.map(([G,z,j,B,q])=>Array.from({length:v},(O,X)=>{let Q=2*en*X/v;return G.clone().addScaledVector(z,(B+D)*Yt(Q)).addScaledVector(j,(q+D)*Ni(Q)).toArray()})),D?Tt:S,D>0)}N(0),A&&N(A)},x=function(S,w,M,v,b,A,T,C=0,I=0,L=0,N=0,D=8){d(S,w,M,v,[[-A,.25*b,.25*T],[-.56*A,.86*b,.86*T],[0,b,T],[.56*A,.86*b,.86*T],[A,.25*b,.25*T]],D,C,I,L,N)},m=function(S,w,M,v,b,A,T,C=0,I=0,L=0,N=0,D=8){d(S,w,M,v,[[-A,b,T],[A,b,T]],D,C,I,L,N)},g=function(S,w,M,v,b,A,T,C=0,I=0,L=0,N=0){m(S,w,M,v,b*Math.SQRT2,A,T*Math.SQRT2,C,I,L,N,4)},y=function(S,w,M,v,b,A,T,C,I,L=0){d(S,w,M,v,[[0,b,T],[A*.55,.63*b,.63*T,.36*C,.36*I],[A,.003,.003,C,I]],5,L,0,A<0?en:0)},o=[],l=[],c=[],h=[],u=new De;t({shape:d,ball:x,band:m,box:g,spike:y,sweep:p});let _=new Dt;_.setAttribute("position",new $e(o,3)),_.setAttribute("color",new $e(l,3)),_.setAttribute("finish",new $e(c,1)),_.setIndex(h),_.computeVertexNormals(),Ud.set(e,_)}let a=new St(Ud.get(e),ks);return a.position.set(i,s,r),n.add(a),a}function Od(n){let e=new ht,t=15697458,i=16757326,s=n?cM:hM,r=ot(e,"pup"+n,({ball:l,band:c,shape:h,sweep:u})=>{for(let f of Ot)for(let d=0;d<3;d++){let p=f*(.227+d*.035),x=.141-d*.09;u(d===0?i:on,[[.13*f,x,.181,.087,.107],[p,x+.062,.129,.109,.111],[p+.024*f,x,.03,.079,.094],[p+.083*f,x-.117,-.069,.002,.002]],[1,0,0])}for(let f=-2;f<=2;f++)l(es,.326*Yt(f*.58),.107,.264+.361*Ni(f*.58),.016,.017,.021,0,0,0,0,5);l(t,0,0,-.06,.325,.293,.53,.016),l(on,0,-.082,.06,.303,.244,.44),l(on,0,.006,.241,.351,.322,.281,.01),l(t,0,.132,-.52,.084,.083,.086,.012),l(on,0,.159,-.57,.068,.066,.049),c(s,0,.062,.264,.38,.071,.374,.012,0,-.35),c(es,0,.113,.628,.063,.023,.064,.012,0,en/2),h(s,0,.084,.661,[[-.036,.003,.01],[.009,.032,.012],[.03,.008,.01]],4)},0,.381,0);r.scale.setScalar(.92);let a=ot(r,"snout"+n,({ball:l,shape:c,band:h,box:u,sweep:f})=>{l(t,0,0,0,.367,.301,.304,.011,0,0,0,18);for(let p of Ot){let x=(m,g,y,_,S)=>c(m,.215*p,.122,g,[[0,y,.071],[_*.36,.917*y,.059,.037*p],[_*.691,.609*y,.049,.081*p],[_*.936,.041,.027,.09*p],[_,.017,.013,.093*p]],10,S);x(i,-.066,.157,.307,.015),x(16750465,-.024,.119,.253,0),l(on,.185*p,-.127,.104,.165,.115,.183);for(let m=0;m<2;m++)f(on,[[.183*p,-.09,.129,.099,.109],[.271*p,-.096*m,.099,.054,.053],[.389*p,-.111*m-.056,.039,.004,.004]]);l(8009761,.157*p,.011,.266,.053,.052,.032,0,0,0,.45*p),l(Tt,.152*p,.023,.285,.039,.043,.021,0,0,0,.45*p),l(16383231,.139*p,.044,.312,.015,.018,.014),l(i,.19*p,.141,.192,.06,.017,.032,0,-.427*p,0,.45*p),l(Tt,.157*p,.017,.248,.064,.072,.031,.006,0,0,.42*p),l(16383231,.174*p,-.002,.305,.009,.009,.007,0,0,0,0,5),l(i,.177*p,.107,.208,.057,.024,.024,0,-.36*p,0,.42*p,6)}let d=n?.033:.154;c(on,0,0,0,[[-.09,.118,.312],[.012,d*1.14,.331],[.165,d,.294],[.251,d*.85,.201],[.306,d*.56,.079]],8,0,0,0,0,0),l(Tt,0,-.168,.281,.158,.102,.067),l(16733048,0,-.229,.332,.071,.077,.031,.005,.12);for(let p of Ot)l(on,.079*p,-.086,.296,.127,.078,.086);l(Tt,0,-.036,.371,.087,.055,.047),u(rf,-.017,-.011,.412,.031,.006,.002)},0,.302,.309),o=[];for(let l of Ot)for(let c of Ot)o.push(ot(r,"paw",({shape:h,ball:u})=>{for(let f=-1;f<=1;f++)u(on,.056*f,-.243,.144,.041,.047,.048,0,0,0,0,6);h(on,0,0,0,[[-.293,.109,.131,0,.036],[-.231,.113,.13,0,.032],[-.145,.073,.08],[0,.109,.102]],7,.012)},l*.179,-.117,.303*c-.055));return e.pose=({t:l=0,run:c=0,move:h=0,down:u=!1}={})=>{let f=Yt(c*2)*h;r.position.y=.381+.045*h+.047*f+.009*Yt(5*l)-.141*u,r.rotation.x=.075*h*Ni(c),r.rotation.y=.033*h*Yt(c),a.rotation.set(-.28+.09*Yt(5*l)+.11*f,.2*Yt(2*l+n*4)*(1-h),.104*Ni(2.3*l+n*3));for(let d=0;d<4;d++)o[d].rotation.x=(d===0||d===3?1:-1)*(.84*h*Yt(c)+1.17*u)},e.pose(),e}function Vg(n,e){let t=ot(n,"head"+e,({ball:s,shape:r,band:a,sweep:o})=>{r(Qi,0,0,0,[[-.305,.039,.071,0,.137],[-.277,.144,.149,0,.086],[-.218,.233,.221,0,.077],[-.126,.303,.283,0,.049],[-.043,.327,.306,0,.026],[.087,.336,.313,0,.01],[.192,.317,.294],[.303,.215,.212]],20,.009);for(let c of Ot){s(Qi,.311*c,-.078,.009,.066,.086,.063,.006,.16*c),s(Bg,.331*c,-.078,.049,.033,.051,.02),e&&s(es,.341*c,-.155,.049,.022,.028,.02),s(on,.135*c,-.061,.293,.094,.068,.029,.005,.238*c,0,.391*c,12),s(2626866,.126*c,-.058,.319,.058,.066,.022,0,0,0,.392*c,11),s(10896928,.128*c,-.073,.333,.047,.045,.015,0,0,0,.388*c),s(Tt,.123*c,-.05,.339,.035,.048,.013,0,0,0,.368*c),s(on,.119*c-.012,-.034,.354,.016,.017,.005,0,0,0,0,6),s(on,.14*c,-.085,.351,.008,.008,.004,0,0,0,0,5),o(Tt,[[.044*c,-.031,.327,.003,.003],[.119*c,.003,.321,.014,.008],[.192*c,.017,.284,.018,.012],[.25*c,.028,.24,.002,.003]]),e&&o(Tt,[[.191*c,0,.287,.007,.009],[.227*c,.002,.261,.011,.008],[.244*c,.009,.249,.002,.002]]),o(Tt,[[.036*c,.003,.336,.006,.006],[.1*c,.037,.321,.022,.012],[.189*c,.064,.287,.016,.009],[.236*c,.058,.245,.002,.002]]);for(let h=0;h<3;h++)s(16746859,(.172+.018*h)*c,-.137,.278-.011*h,.005,.014,.007,0,-.42,0,0,5)}s(Qi,0,-.128,.333,.024,.024,.021),s(Bg,-.004,-.143,.339,.012,.006,.007),r(4397106,0,0,0,[[-.247,.026,.008,0,.277],[-.222,.068,.014,0,.294],[-.183,.096,.018,0,.305],[-.176,.034,.007,0,.316]],10,.003,.087),s(on,.016,-.19,.319,.075,.012,.009,0,.093),s(16737410,.016,-.224,.306,.039,.012,.011,0,.087),s(ki,0,.082,-.078,.391,.36,.359,.009,0,0,0,16);for(let c of Ot)o(ki,[[.24*c,.244,.092,.138,.109],[.304*c,.109,.117,.094,.083],[.303*c,-.014,.116,.049,.063],[.289*c,-.143,.158,.002,.003]],[0,0,1],7,2,.005),o(ki,[[.254*c,.159,.036,.153,.136],[.323*c,.049,-.134,.104,.12],[.301*c,-.081,-.223,.066,.071],[.401*c,-.16,-.317,.003,.003]],[1,0,0],7);if(e){for(let c of Ot)o(ki,[[.059*c,.342,.048,.104,.108],[.245*c,.255,.099,.114,.127],[.33*c,.144,.076,.099,.131],[.348*c,-.093,.035,.039,.06],[.425*c,-.183,.091,.002,.002]],[0,0,1],7),o(ki,[[.108*c,.331,.043,.051,.032],[.271*c,.257,.171,.046,.039],[.438*c,.104,.121,.018,.017],[.517*c,-.062,.061,.003,.003]]);s(Ps,0,.334,-.259,.136,.114,.116,.007)}else{for(let c=-2;c<=2;c++){let h=c*.131,u=.536-Math.abs(c)*.049;o(c%2?1710132:ki,[[h*.73,.156,.068,.181,.163],[h*1.12,.324,-.044,.125,.134],[h*1.23-.04,u-.043,-.163,.068,.086],[h*1.36-.143,u,-.292,.003,.004]],[0,1,0],8,2,.006)}for(let c of Ot)for(let h=0;h<3;h++){let u=.193-h*.114;o(h===1?1578545:ki,[[.194*c,u,.069,.142,.179],[.317*c,u+.052,-.092,.13,.143],[.393*c,u+.07,-.219,.067,.073],[(.515-.021*h)*c,u+.153-h*.097,-.315,.004,.004]],[0,1,0],7,2,.006)}r(Ls,0,.13,-.038,[[-.076,.386,.402],[-.036,.413,.424],[.029,.412,.418],[.081,.393,.383]],20,.007,.059),a(Di,0,.157,-.034,.418,.009,.422,0,.062,0,0,20);for(let c of Ot)o(Ls,[[0,.096,-.471,.092,.039],[.23*c,.087,-.39,.089,.043],[.376*c,.083,-.21,.081,.037],[.396*c,.125,.032,.071,.028]],[c,0,-1],7,3,.006),o(es,[[0,.144,-.509,.015,.014],[.253*c,.14,-.421,.017,.018],[.413*c,.141,-.21,.013,.013],[.429*c,.164,.024,.006,.009]],[c,0,-1]);s(Di,0,.126,-.49,.102,.104,.092,.009)}o(ki,[[.115,.366,.086,.119,.106],[.086,.287,.259,.121,.108],[.011,.193,.345,.091,.073],[-.103,.103,.381,.044,.048],[-.194,e?-.061:.03,.336,.002,.002]],[0,0,1],8,2,.005),o(1972791,[[.091,.351,.116,.099,.084],[.149,.287,.242,.075,.076],[.239,.187,.297,.049,.05],[.25,.037,.293,.003,.002]]),o(ki,[[.056,.359,.109,.134,.099],[-.143,.289,.245,.107,.082],[-.248,.169,.262,.067,.051],[-.281,-.004,.213,.004,.004]]),o(rf,[[.037,.358,.272,.002,.002],[.015,.287,.361,.017,.009],[-.053,.205,.405,.021,.007],[-.102,.146,.411,.002,.002]]),e&&o(ki,[[.075,.299,.242,.099,.061],[-.077,.211,.318,.075,.072],[-.248,.118,.279,.051,.046],[-.398,.024,.201,.004,.004]])},0,.834,.012),i=ot(t,"tail"+e,({sweep:s})=>{if(e){for(let r of Ot)s(Ps,[[0,0,0,.063,.061],[.15*r,.149,0,.093,.078],[.239*r,.093,.002,.067,.047],[.02*r,-.027,0,.023,.019]]);for(let r=-2;r<=2;r++){let a=.052*r,o=.212-r*.047,l=-.707+.058*r;s(r%2?1644850:ki,[[0,0,0,.084,.073],[a+.019,.208,-.182,.142,.138],[.155+a,o,-.412,.147,.152],[.271+a,o-.061,l,.122,.105],[.326+1.62*a,o-.271,l-.083,.064,.059],[.588+a,o-.381,l+.048,.003,.003]],[1,0,0],7,2,.005)}s(rf,[[.102,.169,-.114,.004,.003],[.167,.291,-.215,.027,.021],[.342,.327,-.42,.023,.018],[.464,.187,-.61,.002,.002]])}else for(let r of Ot){let a=r*.081;s(Ls,[[0,0,0,.081,.036],[a,.009,-.174,.091,.026],[r*.226,a,-.399,.081,.021],[r*.318,a+.091,-.553,.079,.015],[r*.389,-.039+a,-.832,.068,.007]],[.071,1,0],6,2,.007),s(Di,[[0,.026,0,.008,.009],[a,.045,-.174,.025,.017],[r*.226,a+.022,-.399,.024,.019],[r*.318,a+.111,-.553,.021,.014],[r*.389,-.032+a,-.832,.008,.006]],[.041,1,0],5)}},0,e?.354:.119,e?-.279:-.513);return{head:t,tail:i}}function pM(n,e){let t=e?Mi:Ls,i=e?550791:11480093,s=e?Ps:Di,r=e?8463967:12204329,a=ot(n,"gi"+e,({shape:p,band:x,ball:m,sweep:g})=>{p(t,0,0,0,[[-.168,.337,.246,0,-.036],[-.131,.342,.248,0,-.021],[.026,.232,.181],[.08,.221,.176],[.165,.249,.184],[.348,.315,.212],[.426,.278,.178],[.498,.111,.134]],14,.01),x(Qi,0,.492,0,.129,.096,.114),p(Is,0,0,.112,[[.216,.027,.031,0,.069],[.387,.172,.081],[.445,.206,.071]],6),p(Qi,0,0,.131,[[.339,.014,.015,0,.078],[.478,.125,.08]],6);for(let y of Ot){let _=y>0?.061:.231;g(i,[[.121*y,.474,.059,.045,.036],[.164*y,.408,.148,.068,.026],[.059*y,.257,.216,.071,.031],[(_-.231)*y,_,.205,.042,.017]]),g(t,[[.133*y,.481,.061,.039,.038],[.169*y,.418,.161,.058,.024],[.064*y,.265,.233,.061,.029],[(_-.231)*y,_,.223,.04,.012]]),g(e?7536632:Di,[[.188*y,.412,.188,.006,.006],[.109*y,.268,.249,.009,.009],[.006*y,.154,.222,.003,.003]],void 0,5,1),g(i,[[.217*y,.279,.109,.002,.002],[.164*y,.201,.159,.014,.016],[.087*y,.157,.198,.002,.002]]),g(i,[[.116*y,.031,.147,.001,.001],[.21*y,-.074,.137,.009,.009],[.255*y,-.144,.13,.014,.007]])}x(Tt,0,.061,0,.266,.058,.216,.004,0,0,0,16),x(Is,0,.067,0,.269,.012,.22,0,0,0,0,16),m(Is,0,.052,.219,.096,.062,.046,.006,.17),e&&(m(Ps,0,.481,0,.291,.097,.241,.009,.067,.075,0,14),x(16730760,0,.463,0,.294,.019,.253,0,.086,.038,0,14),g(10359906,[[-.208,.469,.162,.017,.003],[.051,.456,.254,.011,.006],[.246,.494,.101,.004,.004]])),x(Tt,0,.269,-.204,.123,.014,.124,0,0,-1.53,0,12),x(s,0,.269,-.224,.103,.009,.103,0,0,-1.53,0,12);for(let y of Ot)g(Tt,[[.061*y,.301,-.241,.013,.006],[0,.264,-.24,.018,.004],[.043*y,.239,-.238,.006,.004]])}),{head:o,tail:l}=Vg(a,e),c=ot(a,"belt"+e,({sweep:p})=>{for(let x of Ot){let m=x>0?.128:-.069;p(Tt,[[0,0,0,.067,.029],[.131*x,-.112,.035,.049,.027],[.202*x,-.258,.057,.042,.016],[.252*x,-.37+m,.053,.043,.007]],void 0,6,2,.004),p(s,[[.217*x,-.286+m*.126,.064,.006,.01],[.243*x,-.315+m*.52,.071,.015,.014],[.225*x,-.343+m*.782,.064,.002,.003]])}},0,.057,.213),h=e&&ot(a,"scarf",({sweep:p})=>{p(Ps,[[0,0,0,.117,.063],[-.174,.028,-.19,.148,.054],[-.29,.145,-.382,.142,.042],[-.399,.131,-.587,.136,.036],[-.551,.029,-.809,.14,.029],[-.716,.068,-.966,.129,.019]],[.437,1,0],8,2,.006),p(16748218,[[0,.061,0,.017,.012],[-.174,.071,-.19,.028,.017],[-.29,.183,-.382,.022,.014],[-.399,.164,-.587,.022,.018],[-.551,.059,-.809,.026,.013],[-.716,.084,-.966,.017,.012]],[.437,1,0]),p(15077744,[[0,0,0,.104,.057],[-.15,-.044,-.225,.091,.033],[-.35,-.066,-.381,.082,.029],[-.484,-.218,-.473,.076,.021],[-.577,-.193,-.652,.076,.009]],[.4,1,0],6,2,.006)},0,.479,-.197),u=ot(o,"crest",({sweep:p,shape:x,box:m,band:g})=>{g(es,0,.17,-.023,.423,.026,.428,.006,0,0,0,16),m(es,0,.173,.418,.062,.062,.012,.008,.785),m(Ps,0,.177,.437,.043,.043,.009,0,.785);for(let y of Ot)p(es,[[.265*y,.164,.27,.052,.042],[.364*y,.227,.193,.062,.059],[.414*y,.375,.101,.043,.034],[.439*y,.496,-.009,.003,.003]]),p(Di,[[.317*y,.162,.167,.036,.034],[.433*y,.267,.081,.033,.031],[.491*y,.309,.001,.004,.004]]),x(16383231,.355*y,.251,.211,[[-.07,.001,.002],[0,.021,.023],[.066,.003,.003]],4)}),f=[],d=[];for(let p of Ot){let x=ot(a,"sleeve"+e,({shape:w,ball:M,band:v})=>{w(Qi,0,0,0,[[-.351,.048,.055],[-.293,.096,.094],[-.195,.104,.106],[-.139,.123,.122],[.005,.108,.112],[.093,.064,.071]],10,.009),e||(w(Is,0,0,0,[[-.169,.147,.149],[-.112,.143,.152],[.041,.142,.163],[.097,.081,.093]],10,.008),v(4407396,0,-.137,0,.146,.017,.157)),M(t,0,.029,0,.153,.112,.153,.007),v(i,0,.01,0,.16,.017,.158,0,.074)},p*.306,.365,0),m=ot(x,"hand"+e+p,({ball:w,band:M,shape:v,sweep:b})=>{v(Qi,0,0,0,[[-.192,.079,.085],[-.073,.107,.114],[.013,.092,.099],[.077,.047,.047]],9,.006),v(Is,0,0,0,[[-.342,.099,.094],[-.272,.134,.137],[-.19,.106,.109],[-.138,.113,.116]],10,.012),M(e?Ps:2572665,0,-.149,0,.124,.054,.126),e||(M(Di,0,-.174,0,.132,.015,.135),M(Tt,0,-.099,0,.126,.012,.127)),M(e?16742591:16761155,0,-.125,0,.124,.008,.127,0,-.138);for(let A=0;A<4;A++){let T=(A-1.5)*.059;w(Qi,T,-.341+.019*Math.abs(A-1.5),.004,.036,.057,.077,.003,.046*T,0,0,6),w(3617619,T,-.29,.039,.041,.05,.067,0,0,0,0,6)}w(Qi,-p*.117,-.283,-.044,.049,.076,.056,.006,p*.429),b(Tt,[[.095,-.229,.079,.009,.013],[0,-.261,.136,.019,.014],[-.106,-.234,.072,.012,.007]])},0,-.283,0),g=ot(m,"power"+e+p,({band:w,box:M,ball:v,shape:b})=>{if(e){for(let A=0;A<3;A++)w(A===1?es:Ps,0,-.103-A*.054,0,.156,.022,.153,.004,0,.05*A,0,12);M(es,0,-.166,.143,.074,.077,.022,.004,.785),M(Ps,0,-.166,.17,.053,.053,.013,0,.785),v(on,0,-.166,.186,.022,.027,.007)}else{b(4347772,0,0,0,[[-.271,.148,.149],[-.213,.167,.168],[-.091,.164,.169],[-.049,.121,.119]],12,.009);for(let A of Ot)w(12517372,0,-.162+A*.075,0,.173,.021,.179);w(Tt,0,-.161,.157,.103,.015,.103,.005,0,en/2),w(Mi,0,-.161,.178,.079,.013,.079,0,0,en/2),w(on,0,-.161,.192,.044,.004,.044,0,0,en/2),w(Tt,0,-.155,-.151,.095,.022,.094,.003,0,en/2),w(Mi,0,-.155,-.176,.073,.011,.072,0,0,en/2);for(let A=-1;A<=1;A++)M(Rr,p*.153,-.148,.051*A,.024,.069,.019)}}),y=ot(x,"plate"+e,({shape:w,box:M,band:v,sweep:b})=>{w(es,0,0,0,[[-.113,.212,.21],[-.051,.228,.234],[.071,.204,.218],[.135,.164,.163],[.173,.057,.076]],11,.011),v(13202220,0,-.063,0,.231,.017,.235),v(Tt,0,.001,0,.232,.013,.233),M(Di,0,.028,.222,.084,.084,.023,.006,.785),M(e?Ps:Mi,0,.039,.244,.061,.061,.012,.003,.785);for(let A of Ot)b(Rr,[[A*.076,.139,0,.024,.02],[A*.112,.189,-.087,.021,.012],[A*.161,.221,-.175,.002,.002]])});f.push({shoulder:x,fist:m,gear:g,plate:y});let _=ot(a,"thigh"+e,({shape:w,sweep:M})=>{w(Is,0,0,0,[[-.354,.105,.11],[-.276,.145,.146],[-.21,.166,.157],[-.117,.174,.17],[-.023,.162,.142],[.06,.096,.111]],12,.009);for(let v of Ot)M(Tt,[[.156*v,-.127,.038,.002,.003],[.101*v,-.183,.122,.018,.009],[.024*v,-.238,.151,.002,.003]])},p*.139,0,0),S=ot(_,"shoe"+e,({shape:w,box:M,band:v,sweep:b})=>{w(Is,0,0,0,[[-.174,.099,.097],[-.132,.143,.146],[-.094,.129,.136],[-.041,.143,.151],[.029,.132,.128],[.081,.073,.094]],10,.009),v(Tt,0,-.161,0,.11,.021,.105),v(Qi,0,-.211,0,.091,.042,.091),w(s,0,0,0,[[-.356,.122,.192,0,.063],[-.306,.121,.192,0,.063],[-.284,.111,.177,0,.051],[-.248,.102,.129,0,.011],[-.218,.101,.104]],12,.005),w(on,0,0,0,[[-.369,.121,.186,0,.066],[-.338,.132,.196,0,.067],[-.318,.121,.184,0,.066]],12,.004),v(r,0,-.377,.064,.121,.191*.059,.188,0,0,0,0,12);for(let A of Ot)b(r,[[A*.113,-.296,.117,.013,.011],[A*.122,-.287,.057,.024,.017],[A*.084,-.238,-.059,.011,.009]]);for(let A=0;A<3;A++)M(on,0,-.237-.023*A,.113+A*.047,.063,.008,.018,0,A%2?.069:-.06,.251);for(let A=0;A<4;A++)M(Tt,0,-.39,-.021+.062*A,.086,.004,.011)},0,-.293,0);d.push({thigh:_,foot:S})}return{body:a,head:o,tail:l,scarf:h,arms:f,legs:d,crest:u,sash:c}}function mM(n){let i=ot(n,"titan",({shape:c,box:h,band:u,sweep:f,ball:d})=>{for(let p of Ot){f(9280963,[[.14*p,.67,.418,.069,.068],[.38*p,.696,.377,.063,.047],[.663*p,.759,.225,.031,.023]],void 0,8,3,.009),f(Ls,[[.19*p,.384,.35,.099,.062],[.36*p,.401,.337,.098,.062],[.565*p,.513,.289,.029,.057]],void 0,8,3,.007),f(9280963,[[.234*p,.87,-.296,.092,.063],[.463*p,1.043,-.426,.079,.074],[.522*p,1.296,-.65,.024,.012]],void 0,8,3,.009);for(let x=0;x<3;x++)h(Tt,.348*p,.478+x*.062,.382,.082,.018,.035,0,.461*p,0,.59*p),h(Rr,.356*p,.08+x*.087,.212,.079,.024,.091,0,.362*p,0,.722*p)}for(let p=0;p<8;p++)d(Rr,Yt(p*en/4)*.211,.592+Ni(p*en/4)*.211,.552,.02,.02,.019,0,0,0,0,6);c(4871808,0,0,0,[[-.209,.45,.352],[.11,.386,.301],[.42,.514,.358],[.731,.662,.49],[.905,.499,.346]],8,.022),c(Ls,0,0,.033,[[.236,.251,.373],[.431,.496,.454],[.638,.703,.489],[.741,.651,.469],[.799,.595,.449]],12,.013),u(Tt,0,.894,0,.507,.105,.427,.016),u(Tt,0,.592,.491,.231,.052,.232,.016,0,en/2),u(Mi,0,.592,.549,.179,.03,.18,0,0,en/2),u(on,0,.592,.58,.126,.03,.125,0,0,en/2);for(let p of Ot){h(Is,p*.286,.56,-.489,.171,.428,.198,.017,0,-.18),h(Ls,p*.286,.742,-.499,.185,.229,.209,.017,0,-.18);for(let x=0;x<3;x++)h(Mi,p*.286,.638-x*.117,-.742+.024*x,.123,.031,.018);h(Mi,p*.344,.317,-.666,.124,.123,.027,0,.785)}}),s=ot(i,"rotor",({box:c,band:h})=>{for(let u=0;u<6;u++){let f=u*en/3;c(Rr,Yt(f)*.147,Ni(f)*.147,0,.021,.046,.026,0,-f+.414)}h(16383231,0,0,.006,.081,.031,.086,0,0,en/2)},0,.592,.602),{head:r,tail:a}=Vg(i,0);r.position.set(0,1.243,.02),r.scale.setScalar(1.09);let o=[],l=[];for(let c of Ot){let h=ot(i,"titanArm",({shape:p,band:x,box:m,sweep:g})=>{for(let y of Ot){g(9280963,[[.236*y,-.074,.224,.044,.043],[.261*y,.084,.262,.041,.036],[.171*y,.206,.226,.044,.027],[.116*y,.246,.013,.024,.041]],void 0,8);for(let _=0;_<3;_++)m(Tt,y*.326,.012+_*.044,.024,.019,.011,.085)}x(Tt,0,-.111,0,.367,.032,.373),x(Di,0,-.111,0,.368,.011,.376),x(Is,0,-.225,0,.195,.319,.19,.016),p(Ls,0,0,0,[[-.174,.332,.349],[-.022,.361,.361],[.106,.349,.37],[.189,.317,.35],[.258,.241,.264]],12,.014),m(Di,0,.227,0,.09,.034,.274),m(Tt,0,.024,.34,.155,.079,.029,.012),m(Mi,0,.027,.376,.118,.039,.021),x(9280963,0,-.235,0,.237,.087,.241,.009)},c*.714,.684,0),u=ot(h,"titanCannon",({band:p,shape:x,box:m})=>{for(let g=0;g<8;g++){let y=g*en/4;m(Rr,.309*Yt(y),-.347,.309*Ni(y),.047,.142,.023,0,0,0,y),m(Tt,.274*Yt(y),-.746,.274*Ni(y),.069,.068,.029,0,0,0,y),m(on,.274*Yt(y),-.816,.274*Ni(y),.042,.009,.024,0,0,0,y)}p(9280963,0,-.63,0,.323,.024,.323,0,0,0,0,16),p(Mi,0,-.084,0,.322,.021,.322,0,0,0,0,16),p(16383231,0,-.809,0,.092,.021,.092,0,0,0,0,16),x(4871808,0,0,0,[[-.657,.298,.289],[-.538,.326,.323],[-.146,.309,.304],[.021,.222,.215]],8,.02),p(Tt,0,-.68,0,.288,.102,.288,.011),p(Mi,0,-.781,0,.208,.018,.208),p(on,0,-.804,0,.126,.02,.126),p(Mi,0,-.555,0,.337,.038,.332),p(Di,0,-.17,0,.313,.052,.313),m(Ls,0,-.342,.284,.129,.147,.047,.01)},0,-.512,0);o.push({shoulder:h,fist:u});let f=ot(i,"titanLeg",({band:p,box:x})=>{p(Is,0,-.214,0,.216,.319,.196,.02),x(9280963,0,-.226,.17,.158,.17,.071,.012)},c*.26,0,0),d=ot(f,"titanBoot",({shape:p,box:x,band:m,sweep:g})=>{for(let y of Ot)g(9280963,[[.21*y,-.147,.131,.049,.051],[.179*y,-.334,.163,.038,.038],[.201*y,-.468,.299,.061,.06]],void 0,6),x(Di,.131*y,-.484,.397,.084,.061,.059,0,0,0,.246*y);for(let y=0;y<4;y++)x(9280963,0,-.693,.118*y-.063,.229,.027,.04);m(Tt,0,-.236,0,.25,.03,.244),m(Rr,0,-.221,0,.253,.018,.251),p(4871808,0,0,0,[[-.637,.292,.393,0,.108],[-.471,.274,.324,0,.07],[-.319,.211,.196],[-.071,.269,.244],[.089,.171,.177]],8,.022),x(Ls,0,-.121,.219,.174,.173,.088,.016),x(Mi,0,-.081,.315,.128,.037,.018),m(Tt,0,-.617,.082,.302,.071,.431,.012),m(Mi,0,-.544,.093,.297,.019,.398)},0,-.445,0);l.push({thigh:f,foot:d})}return{body:i,head:r,tail:a,arms:o,legs:l,rotor:s}}function zd(n){let e=new ht,t=pM(e,n),i=n?null:mM(e),s=[],r=new ht;e.add(r);for(let o of[t,i])if(o)for(let l of o.legs)r.add(l.thigh);e.traverse(o=>{o.isMesh&&(o.material=Fd[n],s.push(o))});let a=!1;return e.pose=({t:o=0,run:l=0,move:c=0,attack:h=0,kind:u="",dodge:f=0,hit:d=0,power:p=!1,armor:x=0,mech:m=!1,cast:g=0,down:y=!1}={})=>{let _=!!i&&m;if(d>.53!==a){a=!a;for(let Y=0;Y<s.length;Y++)s[Y].material=a?uM[n]:Fd[n]}t.body.visible=!_,t.crest.visible=x>=3,i&&(i.body.visible=_),e.motionRig=_?i:t;let{body:S,head:w,tail:M,scarf:v,arms:b,legs:A}=e.motionRig,T=h&&h<.17?Yt(h/.17*en):0,C=h>.48?Yt((h-.48)/.52*en):0,I=Math.max(0,Math.min(1,(h-.065)*4.37,(1-h)*1.85)),L=I*I*(3-2*I),N=u==="spin"?h:0,D=u==="kick"||u==="spin"?L:0,G=Math.min(1,g*2.4,(1-g)*8),z=Math.max(L-D,G),j=u==="cross"?-1:1,B=c*(1-L)*(1-f)*(1-G),q=Yt(l)*B,O=Yt(o*4+n),X=Yt(f*en),Q=.317*(1-B)-j*z*.953-D*.728+.171*j*T+.1*q,V=.084*T+.039*C;_&&(i.rotor.rotation.z=2.8*o+6*G),t.sash.rotation.set(-.173-.716*B-.282*z+.16*Yt(o*5),.27*q+.201*O,.14*O-.38*Q),D>.01&&(t.sash.rotation.z+=D*.48),S.position.set(0,y?_?.572:.315:(_?1.13:.675)+.011*O-.028*Math.abs(q)-.13*X+.038*D-V,.151*L-.087*T),S.rotation.set(y?-1.57:.066+.31*B+.74*X+.277*z-.411*D-.44*d,Q+N*2*en,.049*q+.31*D-.34*X),r.position.copy(S.position),r.rotation.set(y?-1.57:0,N*2*en+Q*.24,0),w.rotation.set(-.351-.234*B-.144*z+.26*D+.159*d,-.748*Q,.04*O-.18*D),M.rotation.set(.113*O-.107*B+.24*X+.27*C-.183*T,(n?-.415:0)+.167*Yt(4.2*o)+.193*q+.206*L-.332*C,.125*Yt(6*o)+.17*z),M.scale.z=.97+.046*O+.121*B+.171*C,v&&(v.rotation.set(.221*Yt(5*o)+.306*B-.282*z,.341+.212*Yt(5*o+.3)+.124*q+.336*L-.224*C,-.251+.243*O),v.scale.z=.907+.137*B+.083*Ni(6*o)+.152*z);for(let Y=0;Y<2;Y++){let $=Ot[Y],{shoulder:ee,fist:te,gear:me,plate:Ce}=b[Y],{thigh:pe,foot:He}=A[Y],Oe=$===j||G?z:0,ne=$===1?D:0;te.position.y=-(_?.512:.283)-.087*Oe;let he=-.365-$*.344+1.021*$*q+.081*O+.27*T-.221*D;ee.rotation.set(he*(1-Oe)-1.917*Oe+.44*D+.44*d,-.28*$*(1-Oe)-Q*Oe,$*(.49+.62*D+.24*X-.463*Oe+.52*G*n),"YXZ"),te.rotation.set((-2.04+.692*_)*(1-Oe)-.12*Oe+.85*B+.65*D,$*.19*(1-Oe),-.21*$*(1-Oe)),me&&(me.visible=!!p),Ce&&(Ce.visible=x>Y),t.legs[Y].thigh.visible=!_,i&&(i.legs[Y].thigh.visible=_),pe.rotation.set(-.371-.262*$*(1-B)-.752*$*q-1.227*ne-.332*X,-.17*$+.25*ne,(.362-.219*B)*$-.199*ne),He.rotation.set(.396+.178*$*(1-B)+(.321+.581*$*Ni(l))*B+.35*Math.max(0,-q*$)-.417*ne+.465*X,0,(-.241+.213*B)*$)}},e.pose(),e}var{sin:ts,cos:Ma,PI:Ir}=Math,Pr=16166721,Ds=2634834,Bd=1379628,gM=16725796,af=11625767,Sa=5439471,oc=4354534;function Gg(n){let e=new ht,t=n==="admiral",i=t?Sa:16747540,s=t?oc:af,r=ot(e,n+"-hull",({shape:l,box:c,ball:h,spike:u,band:f,sweep:d})=>{l(Ds,0,0,0,[[-1.11,.6,.52],[-.7,.51,.38],[-.3,.43,.36],[.33,.96,.52],[.63,.89,.46],[.8,.41,.32]],10,.05);for(let p of[-1,1]){d(s,[[.95*p,.56,.21,.19,.29],[.61*p,.24,.39,.22,.22],[.21*p,.03,.48,.12,.18]]),d(Pr,[[.85*p,.58,.42,.09,.1],[.6*p,.32,.58,.09,.08],[.18*p,.1,.57,.08,.08]]),d(t?oc:10426419,[[p*.63,.52,-.39,.32,.15],[p*.82,-.22,-.48,.32,.27],[p*1.12,-1.09,-.69,.43,.22],[p*1.39,-1.62,-.85,.02,.02]]);for(let x=0;x<4;x++)c(s,p*(.29+x*.05),-.24-x*.16,.315,.28,.075,.13,.018,.22*p)}h(Pr,0,.12,.58,.29,.32,.16,.03),h(i,0,.14,.7,.18,.24,.11),l(Bd,0,.72,0,[[0,.38,.34],[.26,.52,.48],[.82,.41,.38],[.97,.14,.18]],10,.03);for(let p of[-1,1]){c(i,p*.19,1.18,.463,.148,.054,.05,0,p*.27),c(Pr,p*.25,1.32,.422,.27,.057,.09,.02,p*.29);for(let x=0;x<2;x++)c(Ds,p*(.096+x*.13),.96,.46,.042,.15,.06,.013,0,-.2)}if(t){l(oc,0,1.43,0,[[-.1,.48,.4],[.1,1.16,.64],[.34,.72,.43],[.38,.23,.28]],7,.027),f(Pr,0,1.52,0,1.14,.042,.67,.014,0,0,0,7),c(i,0,1.67,.61,.13,.13,.09,.023,Ir/4);for(let p of[-1,1])for(let x=0;x<3;x++){let m=p*(1.03+.29*x);c(Ds,m,.57-x*.34,-.6,.205,.98,.16,.035,-p*.43),c(Sa,m+p*.15,.94-x*.34,-.43,.051,.47,.036,0,-p*.43),u(16721786,m-p*.25,-.2-x*.34,-.6,.12,-.61,.14,-p*.1,0)}}else{for(let p=0;p<8;p++){let x=p*Ir/4;u(Pr,.46*ts(x),1.46,.38*Ma(x),.15,.32+.4*(p%2),.14,.23*ts(x),.21*Ma(x),.02)}for(let p=0;p<7;p++){let x=p*Ir/3;u(p%2?16728609:16756770,.23*ts(x),1.47,.22*Ma(x),.12,.85-p*.08,.15,.18,0)}}}),a=[-1,1].map(l=>{let c=ot(r,n+"-arm"+l,({shape:u,spike:f,box:d,ball:p,band:x})=>{u(s,0,0,0,[[-1,.27,.31],[-.66,.39,.32],[-.29,.23,.26],[-.14,.56,.51],[.27,.48,.47],[.51,.19,.22]],8,.038),x(Pr,0,-.12,0,.58,.06,.56,.02);for(let m=-1;m<2;m++)f(t?Sa:Ds,.22*l,.26,m*.28,.15,.5,.16,.28*l,.2*m,.016);p(Ds,0,-1.07,.17,.39,.31,.39,.036);for(let m=-1;m<2;m++)d(s,m*.18,-1.11,.45,.09,.13,.11,.012);if(t)x(Ds,0,-1.04,.68,.28,.38,.28,.036,0,Ir/2),x(i,0,-1.04,1.07,.18,.023,.18,.01,0,Ir/2);else{for(let m=0;m<6;m++)d(Pr,.44*l,-.33+m*.134,.52,.063,.08,.067,.014,.29*l);d(Ds,.45*l,.44,.54,.29,.48,.17,.04);for(let m of[-1,1])d(af,.45*l,.44+m*.31,.54,.31,.063,.19,.01);d(i,.45*l,.44,.72,.115,.115,.02,0,.78)}},l*1.02,.4,0),h=ot(r,n+"-leg"+l,({box:u,band:f,spike:d})=>{f(Ds,0,-.35,0,.25,.48,.32,.035),f(s,0,-.49,0,.32,.19,.37,.025),u(Ds,0,-.88,.12,.31,.23,.43,.029),u(i,0,-.81,.54,.21,.03,.03),t&&d(Sa,0,-1.07,.06,.17,-.48,.23,0,0)},l*.39,-.78,0);return{s:l,arm:c,leg:h}}),o=ot(r,n+"-seal",({box:l,ball:c})=>{for(let h=0;h<22;h++){let u=2*Ir*h/22;t?l(h%3?oc:Sa,1.88*ts(u),1.88*Ma(u),0,.22,.045,.09,.01,-u):l(h%2?Pr:af,1.48*ts(u),1.49*Ma(u),0,.175,.085,.081,.016,-u),h%2===0&&c(i,(t?1.88:1.49)*ts(u),(t?1.88:1.49)*Ma(u),.07,.068,.06,.072)}},0,.62,-.72);return e.pose=({t:l,move:c,run:h,attack:u,hit:f,wind:d,phase:p})=>{let x=ts(h)*c,m=ts(Ir*u);r.position.y=t?2.48+.14*ts(l*3):1.91+.12*Math.abs(x),r.rotation.x=.21*m-.19*d,o.rotation.z=l*(p?.82:.3),o.scale.setScalar(1+.17*d);for(let{arm:y,leg:_,s:S}of a)y.rotation.x=-S*x*.42-2.14*d-.84*m-.22,y.rotation.z=S*(.19+.44*d),_.rotation.x=S*x*.67+(t?.31:0);let g=f>.55?ac:ks;r.material!==g&&e.traverse(y=>{y.isMesh&&(y.material=g)})},e}function Hg(n){let e=new ht,t=n?"jet":"trap";ot(e,t+"-rim",({band:s,box:r})=>{s(Bd,0,.06,0,1.54,.052,1.54,0,0,0,0,12),s(n?oc:af,0,.11,0,1.43,.02,1.43,0,0,0,0,12),s(Ds,0,.14,0,1.29,.015,1.29,0,0,0,0,12);for(let a=0;a<12;a++){let o=a*Ir/6;r(n?Sa:gM,1.36*ts(o),.155,1.36*Ma(o),.19,.02,.071,0,0,0,o)}if(!n)for(let a=-2;a<3;a++)r(Bd,a*.4,.177,0,.12,.027,a%2?.87:.76)});let i=ot(e,t+"-core",({band:s,box:r,spike:a})=>{if(n)for(let o=-1;o<=1;o++)for(let l of[-1,1])r(Sa,l*.29,0,o*.51,.34,.05,.09,0,0,0,-l*.46);else for(let o=-2;o<=2;o++)for(let l=-1;l<=1;l++)a(16313563,o*.4,0,l*.56,.125,1.01,.135,0,0,.008)});return e.pose=({t:s,cool:r,pulse:a})=>{i.position.y=n?.25+.05*ts(s*5):.18,n?i.rotation.y=s*.76:i.scale.y=r>2.83?Math.min(1,(r-2.83)*6):a?.14:.015},e}var of=7,xM=.052;function Wg(n){return new wt({name:"Local motion exposure",transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{rim:{value:new De(n)}},vertexShader:`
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
   }`})}function qg(n){let e=new Map,t=[Wg(16747298),Wg(1108735)],i=new U,s=new U,r=new U,a=new Ze,o=0;function l(f=!1){o++;for(let d of e.values())d.mesh.visible=!1,f&&(d.valid=0)}function c(f,d,p,x,m,g){let y=e.get(f);if(!y){let L=new Bn(f.geometry,t[x.hero],of);L.instanceMatrix.setUsage(Ji),L.frustumCulled=L.visible=!1,n.add(L),y={mesh:L,key:d,part:p,head:0,valid:0,poses:Array.from({length:6},()=>({m:new Ze,t:0}))},e.set(f,y)}(y.frame!==o-1||y.hero!==x.hero)&&(y.valid=0),y.frame=o,y.hero=x.hero;let _=y.head,S=y.poses;if(y.valid&&m===S[_].t)return;y.valid&&m-S[_].t>.09&&(y.valid=0),_=y.head=(_+1)%S.length;let w=S[_];if(w.t=m,w.m.copy(f.matrixWorld),y.valid=Math.min(S.length,y.valid+1),!g||y.valid<2)return;let M=L=>S[(_+S.length-L)%S.length],v=Math.min(xM,m-M(y.valid-1).t);if(v<=0)return;let b=p==="body"?.18:p==="fist"&&x.mech?-.74:-.3;i.set(0,b,0).applyMatrix4(w.m),s.set(0,b,0).applyMatrix4(M(1).m);let A=m-M(1).t,T=r.subVectors(i,s).length()/A;if(T<(x.dodging?7:3.6)||T>72)return;y.speed=T;let C=Math.min(v,(x.dodging?1.14:.86)/T),I=1;for(let L=0;L<of;L++){let N=m-(L+.5)*C/of;for(;I<y.valid-1&&M(I).t>N;)I++;let D=M(I-1),G=M(I),z=(D.t-N)/(D.t-G.t);for(let j=0;j<16;j++)a.elements[j]=D.m.elements[j]*(1-z)+G.m.elements[j]*z;y.mesh.setMatrixAt(L,a)}y.mesh.instanceMatrix.needsUpdate=!0,y.mesh.visible=!0,y.exposure=C}function h(f,d,p){if(d.hp<=0)return;let{body:x,arms:m,legs:g}=f.motionRig;f.updateMatrixWorld(!0);let y=d.dodging>0,_=d.kind==="kick"||d.kind==="spin",S=d.atk>0&&d.atk/d.length>.33;c(x,d.i,"body",d,p,y);for(let w=0;w<2;w++)c(m[w].fist,d.i,"fist",d,p,y||S&&!_&&w===(d.kind==="cross"?0:1));c(g[1].foot,d.i,"foot",d,p,y||S&&_)}function u(){return[...e.values()].filter(f=>f.mesh.visible).map(f=>({player:f.key,part:f.part,speed:f.speed,shutter:f.exposure,taps:of}))}return{begin:l,sample:h,inspect:u}}var{sin:kr,cos:lf,PI:ko,max:vM,min:Vd}=Math,wa=Object.freeze({casings:22,fragments:74,debris:78,marks:84}),Lr=1/120;function yM(){let i=[[0,-.239,15644267],[.043,-.239,4595754],[.058,-.234,16164656],[.124,-.234,16772508],[.134,-.221,16772508],[.134,-.181,4595754],[.101,-.171,4595754],[.101,-.137,16772508],[.119,-.126,16164656],[.108,.151,11820570],[.103,.194,16772508],[.105,.229,16772508],[.077,.229,6894109],[.073,.172,4595754],[0,.172,4595754]],s=[],r=[],a=[],o=new De,l=10;for(let h=0;h<i.length-1;h++){o.setHex(i[h][2]);for(let u=0;u<l;u++){let f=u*ko*2/l,d=s.length/3,p=u+1===l?d-2*u:d+2;for(let x=h;x<h+2;x++)s.push(i[x][0]*kr(f),i[x][1],i[x][0]*lf(f)),r.push(o.r,o.g,o.b);i[h][0]&&a.push(d,p,d+1),i[h+1][0]&&a.push(p,p+1,d+1)}}let c=new Dt;return c.setAttribute("position",new $e(s,3)),c.setAttribute("color",new $e(r,3)),c.setIndex(a),c.computeVertexNormals(),c}function Xg(n){let e=new Ze,t=new mn,i=new Qt,s=new U,r=new U;function a(C,I,L){let N=new Bn(C,I,L);return N.frustumCulled=!1,N.count=0,N.instanceMatrix.setUsage(Ji),n.add(N),N}let o=a(yM(),new Gl({vertexColors:!0,emissive:3018241,specular:16768903,shininess:27}),wa.casings),l=a(new Il(.28),new Vn,wa.fragments),c=a(new Pn(1,1).rotateX(-ko*.5),new Li({transparent:!0,depthWrite:!1,color:721956,opacity:.34}),100),h=a(new So(.09),new Li({transparent:!0,depthWrite:!1,opacity:.79}),130),u=a(new So(.035),new Li({transparent:!0,depthWrite:!1,blending:rr}),65),f=[],d=[],p={tank:[16735284,4991305,16758835],wall:[10905938,6377844,13014903],crate:[14981445,10175782,9453091]},x=0,m=0,g=2428257018,y=0;function _(){return g=Math.imul(g,1664525)+1013904223>>>0,g/4294967296}function S(C){f[C].casing&&y--,f.splice(C,1)}function w(){let C={counts:{casings:y,fragments:f.length-y,marks:d.length},limits:wa,casings:[],fragments:[]};for(let I=f.length-1;I>=0;I--){let L=f[I],N=L.casing?C.casings:C.fragments;if(N.length<6){let{id:D,x:G,y:z,z:j,dx:B,dy:q,dz:O,spin:X,rate:Q,bounce:V,resting:Y,life:$}=L;N.push(Object.freeze({id:D,x:G,y:z,z:j,dx:B,dy:q,dz:O,spin:X,rate:Q,bounce:V,resting:Y,life:$}))}}return Object.freeze(C.counts),Object.freeze(C.casings),Object.freeze(C.fragments),Object.freeze(C)}function M(C,I,L){if(L)return;let N=C==="swing"&&!!I.m;if(C==="drop"||C==="break"||C==="super"||C==="slam"){let z=C==="super"?11:5;for(let j=0;j<z;j++){let B=j/z*ko*2+kr(j*3.8)*.28,q=.6+_()*.9;d.length>=wa.marks&&d.shift(),d.push({x:I.x+q*kr(B),z:I.z+q*lf(B),angle:B,r:q,t:1.56})}}if(!N&&C!=="break"&&C!=="mech"&&C!=="drop")return;let D=N?2:C==="mech"?6:I.big?18:9,G=p[I.kind]||p.wall;for(let z=0;z<D;z++){(N?y>=wa.casings:f.length-y>=wa.fragments)?S(f.findIndex(q=>q.casing===N)):f.length>=wa.debris&&S(0),N&&y++;let j=N?(I.a||0)+1.41+z*.68+_()*.23:2*ko*z/D+_()*.45,B=N?3.4+_()*3.6:2.6+_()*5.8;f.push({id:++m,x:I.x,z:I.z,y:N?1.77:.65,dx:B*kr(j),dz:B*lf(j),dy:3+_()*5,spin:_()*ko,rate:(z%2?-1:1)*(N?15+_()*11:_()*21+5),yaw:j,life:N?2.32:1.48,size:.48+_()*.65,bounce:0,resting:!1,pending:0,casing:N,color:G[z%3]})}}function v(C,I,L){C.pending+=L;let N=C.casing?.125:.149;for(;C.pending>=Lr-1e-9&&!C.resting;){C.pending-=Lr;let D=C.x,G=C.z;C.x+=C.dx*Lr,C.z+=C.dz*Lr,C.y+=(C.dy-10*Lr)*Lr,C.dy-=20*Lr,C.spin+=C.rate*Lr;let z=C.y<1.9&&I.wallAt(C.x,C.z);z&&(z.horiz!==!1&&(C.x=D,C.dx*=-.54),z.horiz!==!0&&(C.z=G,C.dz*=-.54)),C.dy<0&&C.y<=N&&I.sample(C.x,C.z)>0&&(C.y=N,C.bounce++,C.bounce>=4||-C.dy<2.05?(C.dx=C.dy=C.dz=C.rate=0,C.resting=!0):(C.dy*=-.49,C.dx*=.64,C.dz*=.64,C.rate*=.66))}}let b=new De;function A(C,I,L,N,D,G,z,j,B,q,O){let X=C.count;X>=C.instanceMatrix.count||(i.setFromEuler(t.set(D,G,z)),e.compose(s.set(I,L,N),i,r.set(j,B,q)),C.setMatrixAt(X,e),O&&C.setColorAt(X,b.setHex(O)),C.count++)}function T(C,I,L,N,D){if(o.count=l.count=c.count=h.count=u.count=0,!C||D){f.length=d.length=y=0;return}x+=I;for(let B=f.length-1;B>=0;B--){let q=f[B];if((q.life-=I)<=0||q.y<-4){S(B);continue}q.resting||v(q,C.nav,I);let O=Vd(1,q.life*3.6);if(q.casing){let X=ko*.5+kr(q.spin)*Vd(1.42,vM(0,q.y-.125)*4.6);A(o,q.x,q.y,q.z,0,q.yaw+.43*q.spin,X,O,O,O)}else A(l,q.x,q.y,q.z,q.spin,q.x,q.spin*.38,O*q.size,.63*O,O*q.size,q.color);q.bounce&&A(c,q.x,.036,q.z,0,q.z,0,.31*O,1,.14*O)}for(let B=d.length-1;B>=0;B--){let q=d[B];if((q.t-=I)<0){d.splice(B,1);continue}C.nav.sample(q.x,q.z)>.3&&A(c,q.x,.022,q.z,0,q.angle,0,.036*Vd(q.t,1),1,q.r*1.12)}let G=C.b,z=x,j=G===2;for(let B=0;B<(j?118:69);B++){let q=11-((z*(j?15:G===3?-1.7:.79)+B*1.9)%11+11)%11,O=L+(B*5.137-L+q*(j?.2:.65)+kr(z+B)*.52+510)%30-15,X=N+(B*11.21-N+.66*kr(B+q*.8)+520)%27-13.5;if(A(h,O,q,X,j?0:B+z,j?0:B,j?-.18:z*2+B,j?.095:.58,j?2.83:1,j?.1:.24,[0,16756679,8901631,16751940,12882687,16762727,8120063][G]),B<49&&!j){let Q=1+.79*kr(z*2.9+B);A(u,O,.72+.61*lf(z+B),X,0,z,0,Q,Q,Q,G===3?16746799:G===4?5433087:16770160)}}for(let B of[l,o,c,h,u])B.visible=!!B.count,B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0)}return{step:T,signal:M,inspect:w}}var{PI:hi,cos:cc,sin:Ta}=Math,ns=[-1,1],Dr=3884900,Nr=1512234;var Gd=13202220,lc=16764485,Yg=16772470,Zg=13655076,jg=12003175,_M=9167317,cf=8273712,hc=8537390,bM=1025439,Hd=[4608880,4212324,6510456,5264760,6182514];function MM(n){ot(n,"barricade",({box:t,shape:i,band:s,sweep:r,spike:a})=>{let o=311,l=()=>((o=o*16807%2147483647)-1)/2147483646;t(Nr,0,.741,0,4.225,.719,.46,.012);for(let c=0;c<2;c++){let h=c?8:7,u=8.55/h;for(let f=0;f<h;f++){let d=u*(f-(h-1)/2),p=u*.722,x=c?.784+l()*.419:.971,m=c?.884:.016,g=.719+l()*.074,y=Hd[Math.floor(l()*Hd.length)];if(i(y,d,m,0,[[0,p*.83,g*.78],[.079,p*.991,g],[x*.78,p,g-.018],[x-.108,p*.954,g*.96],[x,p*.769,g*.78,(l()-.5)*.135]],4,.012,(l()-.5)*.103,0,(l()-.5)*.088),c)for(let _=0;_<4;_++){let S=d+(l()-.5)*u*.76,w=.266*l(),M=.08+l()*.219;if(i(_===0?10733141:5736272,S,m+x-.076,w,[[0,M,M],[.101,M*.92,M*.8],[.163,M*.34,M*.47]],6),_===0)for(let v of ns)a(8632133,S+v*.085,m+x+.023,w,.071,.18+.182*l(),.073,v*.147,l()*.172)}}}for(let c of ns){for(let h=0;h<14;h++){let u=(l()-.5)*8.28,f=c*(.476+l()*.236),d=.119+l()*.256;i(Hd[h%5],u,0,f,[[0,d,d*.83],[d*.67,d*.81,d*.68],[d,d*.43,d*.52,.052]],5,0,0,0,l())}for(let h of ns){let u=h*3.534;t(cf,u,1,c*.581,.252,1.026,.11,.019,-h*.091),t(hc,u,1,c*.682,.179,1.018,.031,0,-h*.091),t(cf,h*2.82,.934,c*.638,.147,1.172,.092,.011,-h*.663),t(hc,h*2.82,.934,c*.729,.107,1.161,.029,0,-h*.663);for(let f=0;f<3;f++){let d=.242+.744*f;t(Gd,u+h*(d-1)*.09,d,c*.737,.272,.097,.051,.009);for(let p of ns)s(lc,u+p*.148+h*(d-1)*.09,d,c*.796,.045,.022,.044,0,0,hi/2,0,6)}for(let f=0;f<3;f++)t(lc,h*(3.193+.06*f),1.454+.072*f,c*.771,.24,.031,.037,0,h*(f===1?.54:-.414))}for(let h of ns){let u=(f,d)=>{for(let p of[1.84,1,.36]){let x=f.map(([m,g,y])=>[m*h,g,c*(p>1?.604:p===1?.654:.687),y*p*d,.024]);r(p>1?Nr:p===1?Zg:Yg,x,[0,0,1],6,1)}};u([[.392,1.067,.087],[.937,1.261,.043],[1.192,.911,.085],[1.762,1.126,.039],[2.023,.685,.052],[2.511,.564,.004]],1),u([[1.196,.915,.058],[1.405,.583,.039],[1.303,.414,.022],[1.692,.183,.006]],.83),u([[1.763,1.112,.053],[1.653,1.381,.028],[1.95,1.736,.007]],.92)}s(Nr,0,1.061,c*.668,.839,.101,.839,.015,0,hi/2),s(Gd,0,1.061,c*.778,.742,.056,.742,0,0,hi/2),s(Dr,0,1.061,c*.844,.607,.049,.607,0,0,hi/2);for(let h=0;h<8;h++){let u=h*hi/4;t(lc,Ta(u)*.693,1.061+cc(u)*.693,c*.849,.076,.088,.027,0,-u)}t(lc,0,1.061,c*.907,.361,.361,.039,.013,.785),t(Nr,0,1.061,c*.949,.293,.293,.021,0,.785)}for(let c of ns)t(cf,c*3.631,2.017,0,.26,.071,.706,.009),t(Gd,c*3.631,2.094,0,.094,.037,.74),s(lc,c*3.631,2.143,0,.061,.013,.061)});let e=ot(n,"fault",({sweep:t})=>{for(let i of ns)t(Yg,[[.217,.427,i*1,.017,.021],[-.149,.007,i*1,.109,.023],[.102,-.023,i*1,.086,.021],[-.211,-.434,i*1,.011,.018]],void 0,5,1)},0,1.061,0);return t=>{e.scale.setScalar(1+.019*Ta(5*t)),e.scale.z=1}}function SM(n){ot(n,"volatile",({band:s,box:r,shape:a})=>{a(10294365,0,.692,0,[[-.61,.394,.394],[-.48,.475,.475],[.487,.475,.475],[.611,.372,.372]],16,.012);for(let o of ns){let l=.691+.507*o;s(Nr,0,l,0,.552,.098,.552,.012,0,0,0,16),s(Zg,0,l,0,.557,.044,.557,0,0,0,0,16),s(Dr,0,l+.122*o,0,.494,.062,.494,.006,0,0,0,12),s(9524024,0,l-.129*o,0,.489,.023,.489,0,0,0,0,16);for(let c=0;c<12;c++){let h=c*hi/6;r(Nr,.546*Ta(h),l,.546*cc(h),.039,.053,.013,0,.49,0,h)}}for(let o=0;o<4;o++){let l=o*hi/2,c=Ta(l),h=cc(l),u=Ta(l+hi/4),f=cc(l+hi/4);r(Dr,.471*u,.692,.471*f,.078,.424,.049,.008,0,0,l+hi/4),r(6386318,.521*u,.692,.521*f,.034,.303,.01,0,0,0,l+hi/4),r(16169799,.472*c,.692,.472*h,.217,.217,.028,.013,.785,0,l),r(Nr,.502*c,.692,.502*h,.176,.176,.02,0,.785,0,l),r(16169799,.53*c,.746,.53*h,.037,.087,.012,0,0,0,l),r(16169799,.531*c,.591,.531*h,.039,.034,.013,0,0,0,l)}s(Nr,0,1.362,0,.39,.013,.39,0,0,0,0,16),s(jg,0,1.389,0,.257,.018,.257,0,0,0,0,16);for(let o=0;o<3;o++){let l=o*hi*2/3;r(16169799,.173*Ta(l),1.415,.173*cc(l),.057,.015,.096,0,0,0,l)}});let i=ot(n,"volatile-core",({band:s})=>{for(let r of ns)s(jg,0,r*.23,0,.485,.138,.485,0,0,0,0,16),s(14966920,0,r*.276,0,.489,.034,.489,0,0,0,0,16)},0,.69,0);return s=>{i.scale.y=.861+.124*Ta(s*7)}}function wM(n){ot(n,"supply",({box:e,band:t})=>{e(cf,0,.492,0,.56,.446,.559,.015);for(let i=-2;i<=2;i++)e(i%2?hc:10771249,i*.203,.939,0,.096,.038,.54);for(let i of ns){for(let s=0;s<4;s++)e(s%2?10379838:hc,0,.194+s*.212,i*.564,.542,.098,.014),e(s%2?hc:9457202,i*.561,.194+s*.212,0,.019,.098,.547);for(let s of ns){e(Dr,s*.472,.511,i*.561,.083,.455,.047),e(Dr,i*.563,.518,s*.472,.048,.458,.079);for(let r of[.136,.878])e(10050617,s*.484,r,i*.568,.11,.119,.057,.006),t(15114839,s*.478,r,i*.631,.047,.019,.047,0,0,hi/2,0,6);e(10050617,i*.591,.507,0,.028,.052,.489,0,0,s*.667)}e(Dr,i*.474,.986,0,.081,.053,.597,.006),e(6386318,i*.475,1.036,0,.021,.011,.596),e(Dr,0,.725,i*.592,.278,.18,.036,.009),e(bM,0,.721,i*.639,.106,.101,.023,0,.785)}e(Dr,0,.982,0,.227,.047,.228,.009,0,0,.785);for(let i=0;i<2;i++)e(_M,0,1.047,0,.169,.011,.052,0,0,0,i*hi/2)})}function $g(n){let e=new ht;return e.tick={wall:MM,tank:SM,crate:wM}[n](e),e}var uc=class n extends St{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new De(t.color):new De(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new xi,u=new U,f=new U,d=new U,p=new Ze,x=new U(0,0,-1),m=new Ct,g=new U,y=new U,_=new Ct,S=new Ze,w=new Jn(r,a,{samples:c,type:bi}),M=new wt({name:l.name!==void 0?l.name:"unspecified",uniforms:Zu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=w.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=S,this.material=M,this.onBeforeRender=function(v,b,A){let T=this.getReflectionCamera(A);if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(A.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(f,d),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(f),p.extractRotation(A.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),y.subVectors(f,x),y.reflect(u).negate(),y.add(f),T.position.copy(g),T.up.set(0,1,0),T.up.applyMatrix4(p),T.up.reflect(u),T.lookAt(y),T.far=A.far,T.updateMatrixWorld(),T.projectionMatrix.copy(A.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(T.projectionMatrix),S.multiply(T.matrixWorldInverse),S.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=T.projectionMatrix;T.isOrthographicCamera?(_.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],_.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],_.z=-A.far,_.w=1):(_.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],_.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],_.z=-1,_.w=(1+I.elements[10])/I.elements[14]),m.multiplyScalar(2/m.dot(_)),I.elements[2]=m.x,I.elements[6]=m.y,T.isOrthographicCamera?(I.elements[10]=m.z-o,I.elements[14]=m.w-1):(I.elements[10]=m.z+1-o,I.elements[14]=m.w),i.visible=!1;let L=v.getRenderTarget(),N=v.xr.enabled,D=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(w),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(b,T),v.xr.enabled=N,v.shadowMap.autoUpdate=D,v.setRenderTarget(L);let G=A.viewport;G!==void 0&&v.state.viewport(G),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=()=>{super.dispose(),w.dispose(),i.material.dispose()},this.getReflectionCamera=function(v){let b=this._reflectionCameras.get(v);return b===void 0&&(b=v.clone(),this._reflectionCameras.set(v,b)),b}}};uc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var fc=`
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
`;function Kg(n,e){let t=new Dt,i=new uc(t,{textureWidth:e,textureHeight:Math.round(e*9/16),multisample:0,clipBias:.0015});i.rotation.x=-Math.PI/2,i.position.y=n,i.updateMatrixWorld(!0);let s=i.getRenderTarget();return s.texture.type=Gn,s.texture.colorSpace=ua,s.texture.minFilter=or,s.texture.generateMipmaps=!0,s.texture.name=n===0?"Wet paving reflection":"Water reflection",{surface:i,empty:t,target:s,maxWidth:e,last:-1/0,tx:1/0,tz:1/0,inverse:i.matrixWorld.clone().invert(),texture:{value:null},matrix:{value:new Ze},strength:{value:0}}}function dc(n){return{mirrorMap:n.texture,mirrorMatrix:n.matrix,mirrorStrength:n.strength}}function Jg(n,e){let t=Kg(0,608),i=Kg(n,416),s=new nr(new Uint8Array([0,0,0,0]),1,1);s.needsUpdate=!0,t.texture.value=i.texture.value=s;let r=new De,a=new Se,o=[],l=new sr(1,1,1,6),c=new Li({toneMapped:!1}),h=new Bn(l,c,14),u=new U(0,1,0),f=new U,d=new U,p=new U,x=new Qt,m=new Ze,g=new De;h.frustumCulled=!1,h.visible=!1,h.instanceMatrix.setUsage(Ji);function y(v){let b=0;for(let A=v.fx.length-1;A>=0&&b<14;A--){let T=v.fx[A];if(T.type!=="beam"||!T.end||T.left<=0)continue;f.set(T.end.x-T.x,0,T.end.z-T.z);let C=f.length();if(C<.12)continue;d.set((T.x+T.end.x)*.5,1.03,(T.z+T.end.z)*.5);let I=(T.ultimate?.19:T.link?.135:.1)*(.34+.66*T.left/T.life);m.compose(d,x.setFromUnitVectors(u,f.divideScalar(C)),p.set(I,C,I)),h.setMatrixAt(b,m),h.setColorAt(b++,g.set(T.link?15436287:7995386))}h.count=b,h.visible=b>0,b&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0)}function _(v){v?.visible&&(o.push(v),v.visible=!1)}let S=!1,w=-1/0;function M(v,b,A){if(!M.enabled){t.strength.value=i.strength.value=0,t.last=i.last=-1/0;return}if(S||v.gl.xr.isPresenting)return;b<w&&(t.last=i.last=-1/0),w=b;let T=v.tx,C=v.tz,I=(te,me)=>Math.max((b-te.last)*me,Math.hypot(te.tx-T,te.tz-C)*.83),L=I(t,e===2?27:22),N=e===6?0:I(i,12);if(Math.max(L,N)<.998)return;let D=L>=N?t:i,G=v.gl,z=v.scene;G.getDrawingBufferSize(a);let j=Math.max(64,Math.min(D.maxWidth,Math.round(a.x*.43))),B=Math.max(48,Math.round(j*a.y/a.x));(j!==D.target.width||B!==D.target.height)&&D.target.setSize(j,B);let q=z.background,O=G.getRenderTarget(),X=G.getActiveCubeFace(),Q=G.getActiveMipmapLevel(),V=G.getClearAlpha(),Y=G.shadowMap.needsUpdate,$=G.shadowMap.autoUpdate,ee=G.xr.enabled;G.getClearColor(r),S=!0;try{t.texture.value=i.texture.value=s;for(let te of A)_(te);_(v.shadows),y(v),z.background=null,G.setClearColor(0,0),G.shadowMap.needsUpdate=!1,G.shadowMap.autoUpdate=!1,v.cam.updateMatrixWorld(!0),D.surface.onBeforeRender(G,z,v.cam),D.matrix.value.copy(D.surface.material.uniforms.textureMatrix.value).multiply(D.inverse),D.last=b,D.tx=T,D.tz=C,D.strength.value=1}finally{z.background=q,G.setClearColor(r,V),G.shadowMap.autoUpdate=$,G.shadowMap.needsUpdate=Y,G.xr.enabled=ee,G.setRenderTarget(O,X,Q),t.texture.value=t.strength.value?t.target.texture:s,i.texture.value=i.strength.value?i.target.texture:s;for(let te of o)te.visible=!0;o.length=0,h.visible=!1,S=!1}}return M.enabled=!0,{road:t,water:i,beams:h,capture:M,dispose(){for(let v of[t,i])v.surface.dispose(),v.empty.dispose();l.dispose(),c.dispose(),h.dispose(),s.dispose()}}}function Qg(n,e,t,i){let s=new ht,r=Xa(n.seed+17*n.b),a=n.b,o=[0,9921346,4608891,7619134,7426987,5464144,5399927][a],l=[0,16101944,6938623,15632961,8322303,12097890,10217197][a],c=new li(1,1,1),h=new Vn,u=420;h.onBeforeCompile=v=>{Object.assign(v.uniforms,dc(i)),v.vertexShader=`varying vec3 bridgePos;varying float bridgeTop;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bridgePos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;bridgeTop=normal.y;`),v.fragmentShader="varying vec3 bridgePos;varying float bridgeTop;"+fc+v.fragmentShader.replace("#include <opaque_fragment>",`
   if(bridgeTop>.65 && bridgePos.y<.15){
     float grain=fract(sin(dot(floor(bridgePos.xz*vec2(14.,1.7)),vec2(7.19,13.61)))*1731.);
     outgoingLight=reflectSurface(outgoingLight,vec3(bridgePos.x,0.,bridgePos.z),vec2(.0,(grain-.5)*.83),${a===1?".19":a===2?".70":".56"},.34+.23*grain,vec3(.96,.97,1.0));
   }
   #include <opaque_fragment>`)};let f=new Bn(c,h,u),d=new U,p=new U,x=new U(0,1,0),m=new Qt,g=new Ze,y=new De,_=[];for(let[v,b]of n.edges.entries()){if(n.walls.some(D=>D.x===b.x&&D.z===b.z))continue;let A=[],T=b.horiz?0:Math.PI/2,C=v%3===0,I=v%3===1,L=(D,G,z,j,B,q,O,X=1)=>{let Q=b.x+(b.horiz?D:z),V=b.z+(b.horiz?z:-D),Y=new Ze().compose(d.set(Q,G,V),m.setFromAxisAngle(x,T),p.set(j,B,q));A.push({matrix:Y,col:new De(O).multiplyScalar(X)})},N=C?8:5;for(let D=-N;D<=N;D++){let G=D*.55;if(!(n.sample(b.x+(b.horiz?G:0),b.z+(b.horiz?0:G))<1.2)){I?L(G,.017,0,.17,.045,3.3,o,.85):L(G,-.065,0,.525,.2,5.35+r()*.32,o,.67+r()*.59);for(let z of[-1,1])L(G,.052,z*(I?1.36:2.33),.54,.07,I?.15:.075,l,.52+r()*.42),(D+N)%4===0&&!I&&(L(G,.42,z*2.82,.22,.91,.22,o,.73),L(G,.88,z*2.82,.28,.1,.28,l))}}if(!I)for(let D of[-1,1])L(0,.6,D*2.82,N*1.1,.13,.13,o,.77);_.push({e:b,center:A})}f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0,s.add(f);let S=new Pn(1,1),w=new wt({transparent:!0,depthWrite:!1,blending:rr,uniforms:{tint:{value:new De(t[7])},t:{value:0}},vertexShader:`varying vec2 uv0;varying float flick;uniform float t;
 void main(){
  uv0=uv-.5;vec4 lamp=instanceMatrix[3];vec4 center=modelViewMatrix*lamp;
  flick=.83+.17*sin(lamp.x+lamp.z*3.+t*4.);
  center.z+=.4;center.xy+=position.xy*instanceMatrix[0][0];gl_Position=projectionMatrix*center;
 }`,fragmentShader:`varying vec2 uv0;varying float flick;uniform vec3 tint;
 void main(){
  float r=length(uv0)*2.;
  float halo=max(0.,1.-r);
  gl_FragColor=vec4(mix(tint,vec3(1.),.16),halo*halo*flick*.43);
 }`}),M=new Bn(S,w,46);return M.frustumCulled=!1,s.add(M),s.focus=(v,b,A)=>{let T=0,C=0;for(let{e:I,center:L}of _)if(Math.abs(I.x-v)<23&&Math.abs(I.z-b)<21)for(let N of L){if(T>=u)break;f.setMatrixAt(T,N.matrix),f.setColorAt(T++,N.col)}f.count=T,f.visible=!!T,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0);for(let I of e)Math.abs(I.x-v)<17&&Math.abs(I.z-b)<16&&C<46&&(g.makeScale(3.7*I.s,1,1),g.setPosition(I.x+(a===2?.48*I.s:0),I.y+I.s*(a===2?2.29:1.88),I.z),M.setMatrixAt(C++,g));M.count=C,w.uniforms.t.value=A,M.instanceMatrix.needsUpdate=!0},s.free=()=>{for(let v of[f,c,h,M,S,w])v.dispose()},s}var yn=Math.PI*2,qt=Math.PI,Wd=new Map;function yc(n,e){if(!Wd.has(n)){let t=e(),i=t.index?t.toNonIndexed():t;i!==t&&t.dispose(),Wd.set(n,i)}return Wd.get(n)}var TM=()=>yc("cube",()=>new li),AM=()=>yc("rock",()=>new Sr(1,0)),EM=()=>yc("crown",()=>new Sr(1,1)),e2=(n,e)=>yc("tube"+n+":"+e,()=>new sr(e,1,1,n)),CM=(n,e)=>yc("ring"+n+":"+e,()=>new ma(1,e,4,n)),qd;function RM(){if(typeof document>"u")return new nr(new Uint8Array([255,255,255,255]),1,1);if(!qd){let l=function(u,f,d,p,x,m,g,y){i.beginPath(),i.moveTo(u,f),i.quadraticCurveTo(d,p,x,m),i.lineCap="round",i.lineWidth=y,i.strokeStyle=g,i.stroke()},c=function(u,f,d,p,x,m,g){i.save(),i.translate(u,f),i.rotate(d),i.fillStyle=m,i.beginPath(),i.moveTo(0,1),i.quadraticCurveTo(-x,-p*.47,1,-p),i.quadraticCurveTo(x,-p*.49,0,1),i.fill(),g&&(i.lineWidth=Math.max(.45,p*.027),i.strokeStyle=g,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(-.5,-p*.43,1,-p*.87),i.stroke()),i.restore()},h=function(u,f,d,p,x){let m=x===0?["#d883a1","#efa3b5","#f7bbbf","#e69bb0"]:x===1?["#e793a8","#ffb4b9","#ffd0c8","#ffe0cd"]:["#bc6b8c","#dc879e","#ed9ca8","#db829b"];i.save(),i.translate(u,f),i.rotate(p);for(let g=0;g<5;g++){i.save(),i.rotate(g*yn/5);let y=d*a(.82,1.13);i.fillStyle=m[(g+(d>6?1:0))%4],i.beginPath(),i.moveTo(-d*.085,0),i.bezierCurveTo(-d*.57,-d*.3,-d*.67,-y*.85,-d*.23,-y),i.quadraticCurveTo(-d*.11,-y*1.01,-d*.02,-y*.82),i.bezierCurveTo(d*.32,-y*1.21,d*.7,-y*.82,d*.46,-y*.46),i.quadraticCurveTo(d*.29,-y*.12,d*.06,0),i.fill(),d>6&&(i.strokeStyle="#b9658073",i.lineWidth=.48,i.beginPath(),i.moveTo(0,-d*.15),i.lineTo(-d*.15,-d*.59),i.stroke()),i.restore()}i.fillStyle="#c66f79",i.beginPath(),i.arc(0,0,d*.2,0,yn),i.fill(),i.fillStyle="#f5cd8b";for(let g=0;g<3;g++){let y=g*yn/3;i.beginPath(),i.arc(d*.17*Math.cos(y),d*.17*Math.sin(y),Math.max(.5,d*.069),0,yn),i.fill()}i.restore()},t=document.createElement("canvas");t.width=256*3,t.height=256*2+16;let i=t.getContext("2d"),s=8306241,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=(u,f)=>u+(f-u)*r(),o=u=>u[Math.floor(r()*u.length)];for(let u=0;u<6;u++){i.save(),i.translate(u%3*256,Math.floor(u/3)*256),i.beginPath(),i.rect(3,3,250,250),i.clip();let f=u<3,d=f?[[63,130,32],[93,87,32],[151,91,41],[179,46,33],[201,113,28],[47,90,22],[126,137,27]]:[[51,108,25],[77,150,33],[114,88,35],[159,54,32],[171,115,34],[205,85,24],[127,149,27]],p=a(-12,12),x=f?"#805064":"#527957";l(119,244,116+p,150,171,48,x,f?4.1:3.3);for(let m=0;m<d.length;m++){let[g,y]=d[m],_=165+m%3*13;l(125+(174-_)*.24,_,114+(g-114)*.57,y+49,g,y,x,2.55),l(g,y+9,g-17,y-6,g-21,y-19,x,1.37)}if(f)for(let m=0;m<d.length;m++){let[g,y,_]=d[m];for(let S=0;S<8;S++){let w=S*2.38,M=_*.54*Math.sqrt(S/7),v=g+Math.cos(w)*M,b=y+Math.sin(w)*M*.67;i.fillStyle=o(u===2?["#ca86a0","#bf789a","#d793a7"]:["#e293a8","#e9a9b3","#d78ba4"]),i.beginPath();for(let A=0;A<=25;A++){let T=A*yn/25,C=_*.4*(.86+.14*Math.cos(T*5+.67*S)),I=v+Math.cos(T)*C,L=b+Math.sin(T)*C*.74;A?i.lineTo(I,L):i.moveTo(I,L)}i.closePath(),i.fill()}}for(let m=0;m<d.length;m++){let[g,y,_]=d[m],S=u===5?["#37716b","#4b8a74","#6b9f7d","#85ad79"]:f?["#8b6e70","#9c8574","#ac9384","#b7a18a"]:["#386d58","#4d8063","#608e68","#77a070","#8aa877"];for(let w=0;w<(f?6:16);w++){let M=w*2.4+u*.8,v=_*Math.sqrt(r()),b=g+Math.cos(M)*v,A=y+Math.sin(M)*v*.72,T=f?a(11,18):a(21,37);l(g,y+12,(b+g)/2,A+5,b,A,x,.92),c(b,A,M+qt/2,T,T*(f?.29:.36),o(S),f?null:"#a6b984")}}if(u===5){i.clearRect(0,0,256,256);let m=[123,245],g=[148,21];l(...m,117,126,...g,"#897762",4);for(let y=0;y<7;y++)for(let _ of[-1,1]){let S=(y+.48)/7,w=126+S*19,M=233-S*194,v=(70*(1-S)+21)*a(.82,1.13),b=w+_*v,A=M-40-12*S,T=w+_*v*.68,C=M-8;l(w,M,T,C,b,A,"#587962",2.1);for(let I=0;I<11;I++){let L=(I+.3)/11,N=(1-L)*(1-L)*w+2*(1-L)*L*T+L*L*b,D=(1-L)*(1-L)*M+2*(1-L)*L*C+L*L*A;for(let G of[-1,1]){let z=(16.8*(1-L)+5.7)*a(.88,1.16),j=_*(1.01+.58*G)-.14;c(N,D,j,z,z*.31,o(["#478477","#538c7b","#629a80","#79a687","#8ab38a"]),null)}}c(b,A,_*.47,9,2.3,"#98b789",null)}}if(f)for(let m=0;m<d.length;m++){let[g,y,_]=d[m],S=12+m%4;for(let w=0;w<S;w++){let M=w*2.4+.61*m,v=_*Math.sqrt((w+.38)/S)*a(.83,1.18);h(g+Math.cos(M)*v,y+Math.sin(M)*v*.72,a(6.1,12.1),a(0,yn),u===2&&m%2===0?2:(m+w+u)%3)}for(let w=0;w<3;w++){let M=w*2.51+m,v=g+Math.cos(M)*_*1.13,b=y+Math.sin(M)*_*.82;l(g,y,v,b+7,v,b,"#855068",1),c(v,b,M*.31,6.9,3.1,"#e79bad")}}else if(u===4)for(let m of[1,3,5]){let[g,y]=d[m];for(let _=0;_<8;_++){let S=_*2.4,w=3+Math.sqrt(_)*3.6;h(g+Math.cos(S)*w,y+Math.sin(S)*w*.73,a(3.1,5.9),S,_%2)}}i.restore()}i.fillStyle="white",i.fillRect(0,256*2,24,16),qd=t}let n=new fa(qd);return n.colorSpace=Rn,n.anisotropy=4,n}function i2(n){let e=n>>>0,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=(O,X)=>O+t()*(X-O),s=O=>O[Math.floor(t()*O.length)],r=[],a=[],o=[],l=[],c=null,h=9/768,u=8/528,f=new Ze,d=new Qt,p=new mn,x=new U,m=new U,g=new Je,y=new U,_=new U,S=new De,w=new Ze,M=[0,0,0],v=new Ze;function b(O,X,Q,V,Y,$=1){let ee=w;w=new Ze().makeRotationY(V),w.scale(new U($,$,$)),w.setPosition(O,X,Q),w.premultiply(ee),Y(),w=ee}function A(O,X,Q,V){let Y=M;M=[O,X,Q],V(),M=Y}function T(O,X,Q,V,Y,$,ee,te,me=0,Ce=0,pe=0,He=0){f.compose(m.set(X,Q,V),d.setFromEuler(p.set(me,Ce,pe,"YXZ")),x.set(Y,$,ee)),v.multiplyMatrices(w,f),g.getNormalMatrix(v),S.setHex(te);let Oe=O.attributes.position,ne=O.attributes.normal;for(let he=0;he<Oe.count;he++)y.fromBufferAttribute(Oe,he).applyMatrix4(v),_.fromBufferAttribute(ne,he).applyNormalMatrix(g),r.push(y.x,y.y,y.z),a.push(_.x,_.y,_.z),o.push(S.r,S.g,S.b),l.push(M[0],M[1],M[2],He),c&&c.push(h,u)}function C(O,X,Q,V,Y=0){let $=[O,X,Q].map(te=>new U(...te).applyMatrix4(w)),ee=new U().subVectors($[1],$[0]).cross(new U().subVectors($[2],$[0])).normalize();S.setHex(V);for(let te of $)r.push(te.x,te.y,te.z),a.push(ee.x,ee.y,ee.z),o.push(S.r,S.g,S.b),l.push(...M,Y),c&&c.push(h,u)}function I(O,X,Q,V,Y,$=0){C(O,X,Q,Y,$),C(O,Q,V,Y,$)}let L=(O,X,Q,V,Y,$,ee,te=0,me=0,Ce=0,pe=0)=>T(TM(),O,X,Q,V,Y,$,ee,me,Ce,te,pe);function N(O,X,Q,V,Y,$,ee,te=8,me=qt/te,Ce=0,pe=0,He=0){let Oe=Math.max(.002,Y),ne=Math.round(V/Oe*1e3)/1e3;T(e2(te,ne),O,X,Q,Oe,$,Oe,ee,pe,me,He,Ce)}function D(O,X,Q,V,Y,$,ee,te,me=ee,Ce=6,pe=0){let He=new U(V-O,Y-X,$-Q),Oe=He.length();if(Oe<.001)return;let ne=new mn().setFromQuaternion(new Qt().setFromUnitVectors(new U(0,1,0),He.divideScalar(Oe)),"YXZ");T(e2(Ce,Math.round(me/ee*1e3)/1e3),(O+V)/2,(X+Y)/2,(Q+$)/2,ee,Oe,ee,te,ne.x,ne.y,ne.z,pe)}let G=(O,X,Q,V,Y,$,ee,te=0,me=0,Ce=0,pe=!1)=>T(pe?EM():AM(),O,X,Q,V,Y,$,ee,0,me,te,Ce);function z(O,X,Q,V,Y,$,ee,te=.09,me=ee){let Ce=Math.min(te,V*.13,$*.19),pe=Math.min(te,Y*.29),He=(he,le)=>[[-he+Ce,le],[he-Ce,le],[he,le-Ce],[he,-le+Ce],[he-Ce,-le],[-he+Ce,-le],[-he,-le+Ce],[-he,le-Ce]],ne=[[V*.5-Ce*.5,$*.5-Ce*.5,X-Y*.5],[V*.5,$*.5,X-Y*.5+pe],[V*.5,$*.5,X+Y*.5-pe],[V*.5-Ce*.65,$*.5-Ce*.65,X+Y*.5]].map(([he,le,Ie])=>He(he,le).map(([ve,Fe])=>[O+ve,Ie,Q+Fe]));for(let he=0;he<3;he++)for(let le=0;le<8;le++){let Ie=(le+1)%8;I(ne[he][le],ne[he][Ie],ne[he+1][Ie],ne[he+1][le],he===2?me:ee)}for(let he=1;he<7;he++)C(ne[3][0],ne[3][he],ne[3][he+1],me)}function j(O,X,Q,V,Y,$,ee=24,te=0,me=0,Ce=0){T(CM(ee,Y),O,X,Q,V,V,V,$,te,me,0,Ce)}function B(O,X,Q,V,Y,$,ee,te,me,Ce=0){if(!c){c=[];for(let ve=0;ve<r.length/3;ve++)c.push(h,u)}let pe=Math.sin(V),He=Math.cos(V),Oe=He,ne=-pe,he=(ve,Fe)=>{let ze=Math.sin(qt*Fe);return[O+pe*$*Fe+Oe*Y*(ve-.5),X+ee*Fe+.11*Y*ze+Ce*(ve-.5)*Y,Q+He*$*Fe+ne*Y*(ve-.5)]},le=(ve,Fe)=>[(te%3+(4+ve*248)/256)/3,1-(Math.floor(te/3)*256+252-Fe*248)/528];function Ie(ve,Fe){C(...ve,me,.24),c.splice(-6,6,...Fe.flat())}for(let ve=0;ve<2;ve++){let Fe=ve*.5,ze=Fe+.5,at=he(0,Fe),lt=he(1,Fe),mt=he(1,ze),H=he(0,ze);Ie([at,H,mt],[le(0,Fe),le(0,ze),le(1,ze)]),Ie([at,mt,lt],[le(0,Fe),le(1,ze),le(1,Fe)])}}function q(){let O=new Dt;for(let[X,Q,V]of[["position",r,3],["normal",a,3],["color",o,3],["scenicMotion",l,4]])O.setAttribute(X,new $e(Q,V));return c&&O.setAttribute("uv",new $e(c,2)),O.computeBoundingSphere(),O.computeBoundingBox(),O}return{add:T,box:L,cyl:N,beam:D,gem:G,slab:z,torus:j,tri:C,quad:I,spray:B,range:i,pick:s,place:b,motion:A,random:t,finish:q}}var PM=6505539;var Jd=14131291,hf=16768396,IM=[5465973,6651267,4349294,7636612],pc=[2185300,3371879,4625025,7577204];function Qd(n,e,t,i,s,r=16755296){n.place(e,t,i,0,()=>{n.cyl(0,.28,0,.14,.26,.09,5783620,8),n.cyl(0,.16,0,.17,.28,.21,r,10,0,.56),n.cyl(0,-.04,0,.28,.28,.2,r,10,0,.65),n.cyl(0,-.23,0,.28,.16,.18,r,10,0,.48),n.cyl(0,-.34,0,.16,.14,.055,7422019,8);for(let a of[-.19,.06,.21])n.cyl(0,a,0,a===.21?.205:.285,a===.21?.205:.285,.022,11627336,10);n.box(0,-.45,0,.052,.18,.05,12143955)},s)}function s2(n,e){let t=5.3+e%3*.43;n.beam(0,.02,0,.1,t,0,.25,PM,.064,7);for(let i=0;i<5;i++){let s=i*yn/5;n.beam(0,.64,0,Math.sin(s)*.61,.04,Math.cos(s)*.65,.15,7558219,.05,5)}for(let i=0;i<7;i++){let s=t*(.22+i*.112),r=t*(.282-i*.033),a=i>4?6:9;for(let o=0;o<a;o++){let l=o*yn/a+i*.69+.13*e,c=n.range(-.16,.12),h=r*n.range(.87,1.1),u=h*.76*Math.sin(l),f=h*.76*Math.cos(l),d=h*(i>4?.33:.25);n.motion(1,i*.5+o*.17,.016,()=>{let w=h*(i>4?.75:.82),M=h*(i>4?.87:.78);for(let v of[-.28,.38])n.spray(u*.52,s+.13,f*.52,l+v,M,w,-.29+c,5,i<2?10337463:13818570,.14*Math.cos(l));n.spray(u*.43,s+.26,f*.43,l+.03,M*.85,w*.68,-.08+c,5,11652803,-.14)});let p=[.07,s+.27,0],x=[u,s-.32+c,f],m=[u*.58,s+.14+c,f*.58],g=[u*.69+Math.cos(l)*d,s-.15+c,f*.69-Math.sin(l)*d],y=[u*.69-Math.cos(l)*d,s-.18+c,f*.69+Math.sin(l)*d],_=pc[Math.min(3,Math.floor(i/3)+1)],S=i%2?pc[0]:pc[1];if(n.tri(p,m,g,_),n.tri(m,x,g,_),n.tri(p,y,m,S),n.tri(m,y,x,S),i<5){let w=[u*1.02,s-.45+c,f*1.02];n.tri(g,x,w,pc[0]),n.tri(x,y,w,pc[0])}}}}function r2(n,e){let r=e%2?1:-1,a=[[-.14,0,.04],[.13,.84,-.06],[-.16,1.8,.04],[.08,2.77,-.01],[-.19,3.69,.07]],o=[.31,.25,.19,.14,.075];for(let l=0;l<a.length-1;l++)n.beam(...a[l],...a[l+1],o[l],l<2?6636369:9002085,o[l+1],7);for(let l=0;l<6;l++){let c=l*yn/6+e*.33;n.beam(-.08,.41,0,Math.sin(c)*.62,.019,Math.cos(c)*.59,.117,6636369,.025,5)}for(let l=0;l<6;l++){let c=.48+l*.3,h=.02+.08*Math.sin(c*3);n.beam(h-.1,c,.192,h+.11,c+.055,.205,.016,5585994,.009,4)}for(let l=0;l<9;l++){let c=l*2.391+e*.36,h=Math.sin(c),u=Math.cos(c),f=2.24+l*.268+l%3*.09,d=(1.19-l*.063)*n.range(.9,1.1),p=l>5?-.1:.02,x=.036,m=h*d*.61+r*.13,g=f-.47,y=u*d*.59,_=h*d+r*.13,S=f+.074,w=u*d,M=l>5?2.98:l>2?2.21:1.71,v=Math.max(.074,.142-l*.006);n.beam(p,M,x,m,g,y,v,6636369,v*.73,6),n.beam(m,g,y,_,S,w,v*.72,9002085,.041,6);for(let b=0;b<4;b++){let A=c+(b-1.5)*.76+n.range(-.14,.14),T=b%2?1:-1,C=.46+b*.14,I=Xd(m,_,C),L=Xd(y,w,C),N=Xd(g,S,C),D=.23+.11*(b%3),G=I+Math.sin(A)*D,z=L+Math.cos(A)*D,j=N+.12+.19*(b%2);n.beam(I,N,L,G,j,z,.048,9002085,.02,5);let B=n.range(.92,1.15)*(l<6?1.16:1.04);n.motion(1,l*.41+b*.113,.026,()=>{n.spray(G,j,z,A-.49,.99*B,.79*B,.06*B,2,12888512,-.21*T),n.spray(G,j+.042,z,A+.33,1.23*B,.83*B,.36*B,(l+b)%2,16772840,.18*T),n.spray(G-.023,j+.09,z,A-.83,.89*B,.38*B,.63*B,(l+b+1)%3,16771807,-.14*T),(l+b)%3===0&&n.spray(G,j+.044,z,A+.96,.69*B,.59*B,-.1*B,0,14795470,.22*T)})}}}var Xd=(n,e,t)=>n+(e-n)*t;function jd(n,e,t=!1){let i=t?.67:1,s=[5467256,6716295,4545397];for(let r=0;r<3;r++){let a=(r-1)*.68*i,o=n.range(-.34,.29),l=(r===1?.57:.32)*i,c=(r===1?.84:.59)*i;n.gem(a,l,o,c,c*n.range(.73,1.08),c*.81,s[(e+r)%3],n.range(-.19,.15),n.range(0,3),0,r===1),n.gem(a-.1*i,l+c*.52,o-.04,c*.85,c*.3,c*.7,n.pick([7375196,6653546]),.09,1);for(let h=0;h<3;h++)n.gem(a+n.range(-c,c),.09,o+n.range(-c*.69,c*.69),.17*i,.12*i,.14*i,9015947)}}function a2(n,e){let t=e%3===2;for(let i=0;i<9;i++){let s=i*2.4+e*.37,r=i<5?.38:.17,a=Math.sin(s)*r,o=Math.cos(s)*r,l=.13+i%3*.072,c=Math.sin(s),h=Math.cos(s);n.beam(a*.4,.04,o*.4,a,l,o,.037,5796180,.021,5),n.beam(a,l,o,a+c*.23,l+.19,o+h*.23,.023,6718303,.011,4);let u=n.range(.91,1.19),f=t?3:i%3?4:3;n.motion(1,i*.21,.01,()=>{n.spray(a,l,o,s-.52,.9*u,.75*u,.1*u,3,11126186,-.18),n.spray(a,l+.014,o,s+.31,.83*u,.54*u,.46*u,f,15790024,.15),n.spray(a+c*.12,l+.09,o+h*.12,s-.2,.69*u,.3*u,.56*u,f,15397844,-.07)})}}function LM(n){n.cyl(0,.13,0,.49,.59,.26,5596022,6),n.cyl(0,.36,0,.26,.41,.2,9147024,6),n.cyl(0,.92,0,.14,.23,1,7569803,6),n.cyl(0,1.44,0,.47,.19,.22,7832973,6),n.cyl(0,1.57,0,.42,.47,.1,5328739,6),n.box(0,1.85,0,.48,.48,.47,16762744,0,0,0,.84);for(let e of[-.26,.26])for(let t of[-.26,.26])n.box(e,1.84,t,.096,.51,.097,6910333);n.cyl(0,2.21,0,.19,.58,.25,5399929,4,qt/4),n.cyl(0,2.39,0,.11,.21,.15,9544863,6),n.gem(0,2.56,0,.13,.17,.13,8293773)}function o2(n,e,t,i,s,r,a,o,l){let h=u=>[e+(s-e)*u,t+(r-t)*u-o*Math.sin(u*qt),i+(a-i)*u];for(let u=0;u<8;u++){let f=h(u/8),d=h((u+1)/8);n.beam(...f,...d,.045,12757627,.043,5),l&&u%2&&(n.box(d[0]-.033,d[1]-.12,d[2],.117,.23,.027,16046512,-.28),n.box(d[0]+.015,d[1]-.27,d[2],.11,.14,.028,15323565,-.28))}}function kM(n){for(let e of[-1,1]){n.cyl(e*2.81,.21,0,.48,.59,.42,4277846,8),n.cyl(e*2.81,.51,0,.39,.47,.21,6639706,8),n.beam(e*2.81,.49,0,e*2.67,4.47,0,.3,12074810,.237,10);for(let t of[1.05,3.36])n.cyl(e*(2.81-t*.034),t,0,.32,.32,.099,7747399,10)}n.slab(0,3.53,0,6.83,.33,.47,12864313,.07,15166022),n.slab(0,4.51,0,7.15,.41,.75,13061691,.064,15627337),n.slab(0,4.77,0,6.27,.15,.84,3813700,.057,6574442);for(let e of[-1,1])n.box(e*3.39,4.91,0,1.15,.165,.87,4667209,e*.21),n.box(e*3.35,4.74,0,1.08,.127,.75,13407550,e*.21),n.box(e*2.78,4.19,0,.87,.19,.86,9779766);n.slab(0,4,0,.6,.81,.41,10043972,.04),n.slab(0,4.05,.34,.75,.91,.14,Jd,.035),n.box(0,4.05,.427,.57,.72,.032,3556184),n.gem(0,4.05,.458,.118,.245,.028,hf),o2(n,-2.7,3.35,.14,2.7,3.35,.14,.45,!0);for(let e of[-1,1])Qd(n,e*2.01,2.96,.22,.9)}function l2(n,e,t,i,s,r=[3160913,5070966,6915219]){for(let a=0;a<4;a++)n.place(0,0,0,a*qt/2,()=>{let o=a%2?t:e,l=a%2?e:t,c=8;function h(u,f){let d=o*.5*(1-.79*f),p=l*.5*(1-.79*f);return[u*d,i+s*(f*.48+f*f*.52)+.26*Math.pow(Math.abs(u),3)*(1-f),p]}for(let u=0;u<c;u++){let f=-1+u*2/c,d=f+2/c,p=h(f,0),x=h(d,0);n.quad([p[0],p[1]-.15,p[2]],[x[0],x[1]-.15,x[2]],x,p,r[0]);for(let m=0;m<3;m++){let g=m/3,y=(m+1)/3;n.quad(h(f,g),h(d,g),h(d,y),h(f,y),r[1])}if(u%2===0)for(let m=0;m<3;m++){let g=h(f,m/3),y=h(f,(m+1)/3);n.beam(g[0],g[1]+.022,g[2],y[0],y[1]+.02,y[2],.038,r[2],.029,4)}}for(let u=-3;u<=3;u++)n.box(u*o*.095,i-.13,l*.47,.13,.23,.27,8868932)});n.slab(0,i+s+.012,0,e*.23,.13,t*.23,r[0],.045,r[2])}function c2(n,e,t,i,s,r=7423814,a=13419948){n.slab(0,i+s*.5,0,e,s,t,a,.082,14470838);for(let o of[-e*.46,0,e*.46])for(let l of[-t*.51,t*.51])n.box(o,i+s*.5,l,.17,s+.09,.18,r);for(let o of[-1,1]){for(let l of[i+.16,i+s*.69,i+s-.1])n.box(0,l,o*t*.507,e+.13,.128,.15,r);n.box(o*e*.505,i+s*.47,0,.13,s*.97,.15,r);for(let l of[-t*.46,t*.46])n.box(o*e*.49,i+s*.53,l,.14,s,.16,r);for(let l of[i+.15,i+s*.69])n.box(o*e*.5,l,0,.145,.11,t,r)}}function Zd(n,e,t,i,s,r){n.box(e,t,i,s+.13,r+.13,.1,5652296),n.box(e,t,i+.061,s,r,.04,15382385,0,0,0,.34);for(let a=-1;a<=1;a++)n.box(e+a*s*.276,t,i+.088,.032,r,.035,6768453);for(let a of[-1,1])n.box(e,t+a*r*.22,i+.091,s,.035,.039,6768453)}function DM(n,e,t,i,s){n.motion(2,e,t,()=>{n.torus(e,t,i,s,.092,4799301,16),n.torus(e,t,i+.27,s,.075,9791303,16);for(let r=0;r<12;r++){let a=r*yn/12,o=Math.sin(a),l=Math.cos(a);n.beam(e+o*.16,t+l*.16,i+.15,e+o*s,t+l*s,i+.15,.068,12356700,.059,4),n.box(e+o*s,t+l*s,i+.14,.32,.12,.47,10185289,-a)}n.cyl(e,t,i+.14,.24,.24,.45,6506304,8,0,0,qt/2),n.cyl(e,t,i+.385,.099,.099,.07,Jd,6,0,0,qt/2)})}function NM(n,e){n.slab(-.28,.24,0,6.28,.49,4.17,6517371,.15,8884618),n.place(-.43,0,-.06,0,()=>{c2(n,4.88,3.74,.5,2.61),l2(n,6.82,5.13,3.16,1.47)});for(let t=-2;t<=2;t++)n.box(t*.51-1.04,.97,1.91,.45,.85,.11,11041873);Zd(n,-1.72,2.28,1.87,1.17,.97),Zd(n,.47,2.28,1.87,1.16,.97),n.slab(-.61,.17,2.34,2.53,.32,.81,8747888,.08,11508604),n.slab(-.61,.31,2.11,2.33,.22,.53,7630699,.064,10918275),n.slab(2.33,1.03,.85,1.2,1.98,2.25,8675418,.06),DM(n,2.22,1.39,1.97,1.2),Qd(n,-2.83,2.66,1.99,1.15,e%2?16754027:16760184),n.box(-.63,2.62,1.94,1.02,.65,.05,4416631),n.box(-.63,2.55,1.975,.06,.5,.024,15589830),n.cyl(-2.7,.46,2.06,.37,.32,.82,12026707,10);for(let t of[.23,.64])n.cyl(-2.7,t,2.06,.375,.375,.063,5852751,10)}function UM(n){for(let e=0;e<3;e++)n.slab(0,.14+e*.23,0,6.49-e*.23,.29,4.72-e*.19,e===2?8619897:6318965,.105,10658964);for(let e=0;e<3;e++)n.slab(0,.12+e*.16,2.85-e*.23,2.85,.21,.63,7832714,.068,11250074);for(let e=0;e<3;e++){let t=[5.76,4.09,2.82][e],i=[4.35,3.3,2.32][e],s=[.69,3.47,5.56][e],r=[1.84,1.2,.96][e];c2(n,t,i,s,r,9846590,13614256);for(let a of[-1,1])Zd(n,a*t*.275,s+r*.51,i*.51+.08,t*.25,r*.54);n.slab(0,s+r+.022,0,t+.51,.2,i+.43,11358280,.057,14779479),l2(n,t+1.73,i+1.39,s+r+.194,e===0?1.22:.92)}n.cyl(0,7.79,0,.15,.23,.53,Jd,8);for(let e=0;e<4;e++)n.cyl(0,8.02+e*.135,0,.185-e*.026,.235-e*.028,.102,hf,8);n.cyl(0,8.54,0,0,.092,.49,hf,6);for(let e of[-1,1])Qd(n,e*2.44,2.11,2.42,1.12)}function FM(n){for(let e of[-1,1]){n.slab(e*1.27,.17,0,.95,.34,.95,5465716,.1,8819080);let t=e===1?4:3;for(let i=0;i<t;i++)n.slab(e*1.27,.53+i*.45,.03*Math.sin(i*2),.76-i*.05,.43,.71,IM[i%4],.075)}n.box(.66,2.42,0,2.22,.42,.68,6650244,.065),n.gem(.44,2.61,-.02,.9,.22,.47,6656615,.13),n.slab(-.61,.37,.72,.92,.55,.83,6387591,.14,10202018);for(let e=0;e<4;e++)n.gem(-1.64+e*.53,.12,.54+n.range(-.23,.33),.29,.21,.24,7833212,.22,e);o2(n,-1.27,1.63,.21,1.27,2.22,.21,.63,!0)}function OM(n,e){let t=e%2?8935499:11488835;for(let i of[-1,1])n.cyl(i*1.87,.44,0,.129,.15,.88,t,6),n.slab(i*1.87,.93,0,.36,.13,.34,4539218,.035);n.box(0,.72,0,3.89,.138,.105,t),n.box(0,.35,0,3.89,.107,.1,t)}function Yd(n,e,t){switch(e){case"tree":t%3===1?r2(n,t):s2(n,t);break;case"shrub":a2(n,t);break;case"rock":jd(n,t);break;case"lamp":LM(n);break;case"building":NM(n,t);break;case"arch":kM(n);break;case"tower":UM(n);break;case"ruin":FM(n);break;case"detail":{jd(n,t,!0);for(let i=0;i<3;i++){let s=.65-i*.43,r=.29+i*.03,a=.41-i*.13;n.cyl(s,r*.5,a,.028,.036,r,6452315,4),n.gem(s,r,a,.1,.072,.11,t%2?16759955:15705537)}break}case"fence":OM(n,t);break}}var is=5502439,uf=16738478,Rt=3361635,In=6718361,No=2108224,zM={A:["010","101","111","101","101"],B:["110","101","110","101","110"],C:["111","100","100","100","111"],D:["110","101","101","101","110"],E:["111","100","110","100","111"],F:["111","100","110","100","100"],G:["111","100","101","101","111"],H:["101","101","111","101","101"],I:["111","010","010","010","111"],J:["011","001","001","101","111"],K:["101","110","100","110","101"],L:["100","100","100","100","111"],M:["101","111","111","101","101"],N:["101","111","111","111","101"],O:["111","101","101","101","111"],P:["110","101","110","100","100"],R:["110","101","110","101","101"],S:["111","100","111","001","111"],T:["111","010","010","010","010"],U:["101","101","101","101","111"],V:["101","101","101","101","010"],W:["101","101","111","111","101"],Y:["101","101","010","010","010"]};function h2(n,e,t,i,s,r,a){for(let o=0;o<e.length;o++){let l=zM[e[o]];if(l)for(let c=0;c<5;c++){let h=-1;for(let u=0;u<=3;u++)if(u<3&&l[c][u]==="1")h<0&&(h=u);else if(h>=0){let f=t+(o*4+h-(e.length*4-2)*.5)*r,d=u-h;n.box(f+(d-1)*r*.5,i+(2-c)*r,s,(d-.08)*r,r*.92,.027,a,0,0,0,.94),h=-1}}}}function $d(n,e,t,i,s,r,a=is){n.slab(e,t,i,s+.12,r+.13,.14,No,.045,In),n.box(e,t,i+.085,s,r,.042,2574425),n.box(e,t-r*.2,i+.11,s,.091,.045,4415597);for(let o of[-1,1])n.box(e+o*s*.2,t+.11,i+.112,.037,r*.52,.031,6918042,-.42),n.box(e+o*s*.29,t,i+.128,.061,r+.045,.045,Rt);n.box(e,t-r*.51,i+.106,s*.97,.041,.058,a,0,0,0,.61)}function t2(n,e,t,i,s){n.place(e,t,i,0,()=>{n.cyl(0,.12,0,.59,.66,.24,Rt,10),n.cyl(0,.28,0,.52,.57,.08,1848388,12);for(let r=0;r<8;r++){let a=r*yn/8;n.box(Math.cos(a)*.25,.33,Math.sin(a)*.25,.38,.05,.11,8165026,0,0,-a+.26)}n.cyl(0,.38,0,.115,.14,.1,12693658,8)},s)}function BM(n,e){let t=["MISO","KITE","ARCADE","NITE","TIDE","KOI"][e],i=e%2?uf:is;n.slab(0,.21,0,6.47,.42,4.7,Rt,.18,In),n.slab(0,1.77,-.05,6.09,2.79,4.26,5202026,.18,6914187),n.slab(0,3.25,-.38,5.75,.3,3.72,Rt,.1),n.slab(-.41,3.67,-.55,4.85,.7,3.1,3890023,.12,6325131),n.slab(-.41,4.065,-.55,5.06,.19,3.31,4685701,.078,7905696),n.slab(.15,.54,2.12,5.46,.25,.66,7831690,.075),$d(n,-1.36,1.54,2.105,2.21,1.49,i),$d(n,1.65,1.58,2.105,1.62,1.4,i),n.box(.19,1.4,2.145,.86,1.89,.11,No),n.box(.19,1.45,2.22,.66,1.61,.06,3760760),n.box(.394,1.39,2.27,.08,.25,.035,hf),n.slab(0,2.79,2.17,6.11,.67,.293,No,.096,4485497),h2(n,t,-.58,2.79,2.348,.099,i),n.gem(2.11,2.81,2.36,.32,.13,.039,16761966,0,0,.88),n.tri([2.32,2.81,2.37],[2.53,2.96,2.37],[2.53,2.68,2.37],16761966,.88);for(let s=0;s<6;s++){let r=-2.42+s*.96;n.box(r,2.37,2.46,.96,.095,.62,s%2?4360329:3696239,0,.17),n.box(r,2.28,2.73,.94,.125,.07,s%2?4955286:4356735)}n.box(0,3.157,2.29,5.82,.043,.055,i,0,0,0,.9);for(let s of[-1,1]){for(let r=0;r<8;r++)n.box(s*3.053,1.29,-1.53+r*.42,.055,1.68,.159,3887198);n.cyl(s*2.82,.96,2.22,.052,.065,1.32,11640195,7)}t2(n,-1.21,4.14,-.61,1.06),t2(n,.69,4.14,-.63,.72),n.slab(1.9,3.58,-.56,.91,.51,1.57,In,.1),n.cyl(2.41,4.39,-1.38,.044,.077,1.61,In,6),n.box(2.41,5.14,-1.38,.73,.039,.061,i,0,0,0,.85),n.beam(-2.74,3.64,1.19,-2.74,3.64,2.41,.066,Rt,.066,6),n.slab(-2.74,3.27,2.47,.49,.89,.15,Rt,.075),n.box(-2.74,3.26,2.562,.32,.65,.036,i,0,0,0,.78),n.box(-2.74,3.28,2.59,.14,.32,.03,No,.4)}function VM(n){for(let e of[-1,1]){n.slab(e*3.27,.19,0,1.17,.38,1.51,Rt,.15,In),n.slab(e*3.27,.56,0,.85,.43,1.16,5399158,.091),n.beam(e*3.27,.76,0,e*3.18,3.54,0,.3,Rt,.22,6),n.beam(e*3.18,3.54,0,e*2.4,4.38,0,.23,Rt,.21,6),n.beam(e*2.4,4.38,0,e*.11,4.89,0,.21,Rt,.22,6),n.beam(e*3.25,1.09,.27,e*3.17,3.52,.27,.053,is,.049,5,.88),n.beam(e*3.17,3.52,.27,e*2.35,4.39,.27,.051,is,.048,5,.88),n.beam(e*2.35,4.39,.27,e*.11,4.87,.27,.05,is,.05,5,.88);for(let t=0;t<4;t++)n.box(e*3.22,1.1+t*.36,.24,.38,.09,.077,7766666);n.box(e*3.45,2.48,0,.32,.91,.44,In),n.box(e*3.45,2.51,.235,.19,.58,.041,uf,0,0,0,.85)}n.slab(0,4.3,.36,3.93,.87,.3,No,.12,6585988),h2(n,"MONROE",0,4.3,.533,.143,13107199),n.box(0,3.89,.52,3.1,.035,.034,uf,0,0,0,.8)}function GM(n){n.slab(0,.29,0,7.88,.58,5.6,Rt,.31,7770778),n.slab(0,1.24,-.04,6.96,1.42,4.78,7896960,.27,11578262),n.slab(0,2.04,-.08,7.21,.28,4.91,Rt,.11,8691107),n.slab(0,3.76,-.31,3.74,3.19,3.49,5533822,.28,9087144),n.slab(0,5.43,-.29,4.04,.26,3.75,Rt,.1,9219238),n.cyl(0,6.19,-.26,1.58,1.75,1.3,4350063,8,qt/8),n.cyl(0,6.95,-.26,1.84,1.66,.27,Rt,8,qt/8),n.cyl(0,7.25,-.26,.93,1.88,.41,3638921,8,qt/8),n.cyl(0,7.64,-.26,.47,.86,.38,In,8),n.cyl(0,8.14,-.26,.055,.123,.82,10137520,7),n.gem(0,8.7,-.26,.2,.33,.2,is,0,0,.88);for(let e of[-1,1])$d(n,e*2.32,1.16,2.38,1.44,.93,is),n.slab(e*1.96,3.15,-.16,.52,2.22,2.58,In,.16),n.box(e*1.63,3.67,1.45,.088,2.69,.064,is,0,0,0,.78),n.box(e*2.83,2.34,.45,.13,.55,.17,9874352);for(let e=0;e<5;e++)n.box(-1.21+e*.604,3.83,1.458,.265,2.27,.057,2703185);for(let e=0;e<4;e++)n.place(0,6.17,-.26,e*qt/2,()=>{n.cyl(0,0,1.54,.524,.524,.14,14794361,12,0,.17,qt/2),n.cyl(0,0,1.63,.44,.44,.066,15197125,12,0,.44,qt/2),n.box(.12,.035,1.677,.268,.052,.035,Rt,-.35),n.box(-.046,.15,1.681,.062,.312,.032,Rt,.31);for(let t=0;t<4;t++){let i=t*qt/2;n.box(.356*Math.sin(i),.356*Math.cos(i),1.677,.035,.091,.03,Rt,-i)}});n.slab(0,1.19,2.55,2.18,1.39,.29,Rt,.12),n.box(0,1.06,2.72,1.48,1.03,.038,2702417),n.box(0,1.82,2.73,1.77,.077,.054,is,0,0,0,.82);for(let e=0;e<3;e++)n.slab(0,.119+e*.14,3.37-e*.23,2.46,.19,.47,In,.059)}function HM(n){n.slab(0,.106,0,.54,.212,.53,Rt,.057,In),n.cyl(0,1.06,0,.066,.134,1.77,Rt,8),n.beam(0,1.91,0,.28,2.37,0,.075,In,.067,6),n.beam(.28,2.37,0,.67,2.43,0,.067,In,.053,6),n.slab(.56,2.36,0,.65,.14,.34,Rt,.049),n.box(.53,2.28,0,.49,.051,.22,is,0,0,0,.92),n.slab(-.13,1.43,0,.53,.24,.12,4289398,.029),n.box(-.13,1.43,.073,.31,.04,.022,12578273)}function WM(n){for(let e of[-1,1])n.slab(e*1.53,.13,0,.54,.26,.65,Rt,.07),n.box(e*1.53,1.18,-.28,.13,2.11,.13,Rt);n.slab(0,2.36,-.12,3.89,.19,1.67,4680313,.09,8296601),n.box(0,2.34,.73,3.51,.063,.046,uf,0,0,0,.84),n.slab(0,.56,.11,2.69,.15,.55,11440246,.045),n.box(-1.01,.28,.09,.15,.44,.32,Rt),n.box(1.01,.28,.09,.15,.44,.32,Rt),n.box(.84,1.42,-.33,.97,1.19,.076,3695222),n.box(.84,1.42,-.275,.69,.86,.048,8627627);for(let e=0;e<3;e++)n.box(.82,1.64-e*.18,-.244,.43-e*.07,.052,.025,Rt);n.tri([-1.39,1.98,-.33],[.13,1.98,-.33],[-.64,1.29,-.33],6324620),n.tri([-1.39,1.98,-.33],[-.64,1.29,-.33],[-1.39,.87,-.33],6324620)}function qM(n,e,t){switch(e){case"tree":n.cyl(0,.1,0,.84,.92,.2,Rt,8),n.place(0,.17,0,0,()=>{t%3===1?r2(n,t):s2(n,t)},.97);break;case"shrub":n.slab(0,.21,0,1.96,.42,1.09,Rt,.096,In),n.place(0,.32,0,0,()=>a2(n,t),.85);break;case"rock":jd(n,t),n.box(.62,.4,.46,.77,.16,.42,In,.29);break;case"lamp":HM(n);break;case"ruin":WM(n);break;case"arch":VM(n);break;case"building":BM(n,t);break;case"tower":GM(n);break;case"detail":n.cyl(-.17,.061,0,.56,.64,.12,In,12),n.cyl(-.17,.128,0,.47,.47,.025,No,10);for(let i=-2;i<=2;i++)n.box(-.17+i*.14,.15,0,.077,.033,.63-Math.abs(i)*.091,In);n.slab(.66,.2,.16,.57,.39,.52,Rt,.05),n.box(.66,.39,.16,.34,.043,.29,9149339);break;case"fence":for(let i of[-1.85,1.85])n.slab(i,.12,0,.45,.24,.61,Rt,.065),n.box(i,.54,0,.19,.78,.22,In),n.box(i,.95,0,.24,.095,.28,is,0,0,0,.83);n.box(0,.65,0,3.67,.2,.135,Rt),n.box(0,.68,.083,3.5,.04,.037,7714743);break}}var ln=4603470,jt=7823723,rn=10841424,Ui=8801607,cr=16755785,Uo=16740396;function Kd(n,e,t,i,s,r=10){n.motion(2,e,t,()=>{n.torus(e,t,i,s,.103,12092770,r*2);for(let a=0;a<r;a++){let o=a*yn/r;n.box(e+Math.sin(o)*s,t+Math.cos(o)*s,i,.27*s,.25*s,.28*s,10449241,-o)}for(let a=0;a<5;a++){let o=a*yn/5;n.beam(e,t,i,e+Math.sin(o)*s*.92,t+Math.cos(o)*s*.92,i,.093*s,jt,.073*s,4)}n.cyl(e,t,i,.26*s,.26*s,.36*s,ln,8,0,0,qt/2),n.cyl(e,t,i+.22*s,.11*s,.11*s,.09*s,cr,6,0,.7,qt/2)})}function u2(n,e,t,i,s,r){n.slab(e,t,i,s+.16,r+.16,.194,ln,.07,jt),n.box(e,t,i+.108,s,r,.061,Uo,0,0,0,.88);let a=Math.max(3,Math.floor(s/.23));for(let o=0;o<a;o++)n.box(e-s*.5+(o+.5)*s/a,t,i+.16,.077,r+.05,.083,ln);n.box(e,t-r*.24,i+.191,s+.03,.06,.043,rn)}function gc(n,e,t,i,s){n.cyl(e,s*.47,t,i*.55,i,s*.94,Ui,9),n.cyl(e,s*.96,t,i*.75,i*.62,s*.075,jt,9),n.cyl(e,s*1.01,t,i*.59,i*.59,s*.034,ln,9),n.cyl(e,s*1.031,t,i*.39,i*.39,.035,cr,9,0,.81);for(let r=0;r<4;r++){let a=.17+r*.2,o=i*(1-.47*a);n.cyl(e,s*a,t,o*1.06,o*1.06,.084,rn,9)}}function XM(n,e){let t=4.69+e*.19;n.cyl(0,.26,0,.6,.81,.52,ln,7),gc(n,0,0,.51,t);for(let i=0;i<4;i++){let s=i*1.93+e*.39,r=Math.sin(s),a=Math.cos(s),o=t*(.38+i*.12);n.beam(0,o-.48,0,r*.84,o,a*.84,.22,Ui,.175,7),n.beam(r*.84,o,a*.84,r*1.12,o+.52,a*1.12,.17,jt,.13,7),n.cyl(r*1.12,o+.62,a*1.12,.2,.18,.21,rn,7),n.cyl(r*1.12,o+.739,a*1.12,.116,.116,.038,cr,7,0,.85)}for(let i=0;i<3;i++){let s=i*2.3;n.motion(1,i*.48,.093,()=>n.gem(Math.sin(s)*.135,t+.16+i*.13,Math.cos(s)*.13,.17,.48-i*.05,.16,i%2?cr:Uo,.11,s,.82))}}function n2(n,e){for(let t=0;t<5;t++){let i=(t-2)*.4,s=.18*Math.sin(t*2.18),r=t===2?.72:.42,a=t===2?1.11:.66;n.gem(i,.37*a,s,r,a*.63,r*.86,[5193297,6439759,5257797][(e+t)%3],.16*t,.49*t),n.gem(i-.14,.35*a,s+r*.52,.052,a*.31,.047,t%2?Uo:cr,-.24,.33,.82)}}function YM(n){n.cyl(0,.13,0,.39,.49,.26,ln,7),n.cyl(0,.78,0,.12,.23,1.08,Ui,8),n.cyl(0,1.39,0,.34,.16,.27,rn,8),n.cyl(0,1.65,0,.4,.34,.25,jt,8);for(let e=0;e<4;e++){let t=e*qt/2,i=.27*Math.cos(t),s=.27*Math.sin(t);n.beam(i,1.64,s,i*1.32,2.16,s*1.32,.053,ln,.04,5)}n.cyl(0,2.08,0,.42,.39,.08,rn,8);for(let e=0;e<3;e++)n.motion(1,e*.67,.035,()=>n.gem((e-1)*.12,1.98+e*.083,.04*Math.cos(e),.16,.37+e*.041,.14,e===1?16768374:Uo,.14*e,0,.9))}function jM(n){n.slab(0,.23,0,6.82,.46,4.83,ln,.21,jt),n.slab(-.42,1.66,-.15,5.67,2.49,3.96,8541776,.21,11828065),n.slab(-.42,3,-.15,5.79,.28,4.06,ln,.08,jt);for(let e of[-1,1]){for(let t=0;t<4;t++)n.slab(-.39+e*2.49,.77+t*.59,1.93,.49,.47,.29,t%2?Ui:rn,.072);n.box(e*2.57,1.56,1.76,.18,2.42,.39,ln)}for(let e=0;e<8;e++){let t=e*qt/7,i=-.52+1.21*Math.cos(t),s=1.48+1.1*Math.sin(t);n.box(i,s,2.02,.49,.39,.42,e%2?rn:12683876,t-qt/2)}n.box(-.52,1.35,1.92,2.08,1.55,.21,ln),u2(n,-.52,1.37,2.066,1.76,1.41),n.slab(-.52,.54,2.28,2.75,.24,.77,jt,.1),n.slab(-.74,3.33,-.51,3.37,.49,2.54,jt,.14,rn),n.place(1.2,3.11,-.67,0,()=>gc(n,0,0,.59,2.42)),n.place(-1.43,3.44,-.71,0,()=>gc(n,0,0,.4,1.49));for(let e=0;e<5;e++)n.box(-2.03+e*.72,3.17,.93,.42,.17,.83,jt,0,-.14);n.slab(2.42,1.06,.03,1.56,1.68,2.57,ln,.16,Ui),Kd(n,2.19,1.39,1.64,.79),Kd(n,2.98,.89,1.71,.42,8);for(let e of[-1,1])n.beam(-2.72,.66,e*.74,-2.72,2.91,e*.74,.14,rn,.14,6),n.beam(-2.72,2.91,e*.74,-1.92,3.41,e*.74,.14,rn,.13,6)}function ZM(n){for(let e of[-1,1]){n.slab(e*3.17,.23,0,1.42,.46,1.58,ln,.13,jt);for(let t of[-.47,.47])n.beam(e*3.17,.41,t,e*2.96,4.37,t,.15,jt,.123,4);for(let t=0;t<4;t++){let i=e*(3.16-t*.048),s=.74+t*.82;n.beam(i,s,-.48,i-e*.043,s+.72,.48,.07,rn,.067,4),n.beam(i,s,.48,i-e*.043,s+.72,-.48,.06,Ui,.062,4),n.box(i,s,0,.31,.15,1.09,ln)}n.box(e*2.65,3.62,.01,.21,1.97,.39,jt,-e*.59),n.slab(e*3.16,1.2,.57,.39,.87,.16,ln,.045),n.box(e*3.16,1.2,.671,.19,.55,.035,cr,0,0,0,.76)}for(let e of[4.07,4.81])for(let t of[-.47,.47])n.box(0,e,t,7.46,.22,.19,jt);for(let e=0;e<9;e++)for(let t of[-.45,.45])n.box(-3.28+e*.82,4.44,t,.102,.99,.112,e%2?rn:Ui,e%2?.77:-.77);n.slab(.34,4.23,0,1.22,.71,1.2,ln,.12,rn),n.cyl(.34,3.66,.12,.068,.068,.59,jt,5),n.torus(.34,3.24,.11,.25,.23,rn,10)}function $M(n){n.slab(0,.23,0,7.09,.45,5.47,ln,.24,jt),n.cyl(0,1.22,-.19,2.08,2.36,1.61,Ui,10),n.cyl(0,2.46,-.19,2.38,2.08,.91,rn,10),n.cyl(0,3.37,-.19,2.18,2.38,.96,Ui,10),n.cyl(0,4.27,-.19,1.35,2.18,.92,11170132,10),n.cyl(0,4.79,-.19,1.38,1.36,.17,jt,10),n.place(0,4.86,-.19,0,()=>gc(n,0,0,1.13,3.16));for(let[e,t]of[[.53,2.42],[1.67,2.22],[2.86,2.45],[3.72,2.25],[4.62,1.54]])n.cyl(0,e,-.19,t,t,.16,ln,10);for(let e=0;e<8;e++){let t=(e+.5)*yn/8,i=Math.sin(t),s=Math.cos(t);n.beam(i*3.11,.38,s*2.3-.19,i*2.03,3.36,s*1.79-.19,.14,jt,.11,6),n.gem(i*2.2,3.28,s*2.2-.19,.115,.27,.115,cr,0,t,.9)}u2(n,0,1.35,2.06,1.77,1.34);for(let e=0;e<4;e++)n.motion(1,e,.068,()=>n.gem(Math.cos(e*2)*.25,8.06+e*.094,-.19+Math.sin(e*2)*.2,.25,.55+e*.025,.24,e%2?Uo:cr,.11*e,.44*e,.86));n.place(-2.58,0,-.78,0,()=>gc(n,0,0,.53,5.03)),n.beam(-2.58,4.12,-.78,-1.1,4.12,-.78,.24,rn,.24,8);for(let e=0;e<9;e++)n.box(1.76,.86+e*.44,1.47,.67,.052,.097,jt);for(let e of[1.4,2.12])n.box(e,2.65,1.47,.062,4.04,.088,rn)}function KM(n,e,t){switch(e){case"tree":XM(n,t);break;case"rock":n2(n,t);break;case"shrub":n2(n,t);for(let i=0;i<3;i++)n.gem(-.51+i*.46,.46,.1,.13,.35,.12,i%2?cr:Uo,.17*i,0,.78);break;case"lamp":YM(n);break;case"building":jM(n);break;case"arch":ZM(n);break;case"tower":$M(n);break;case"ruin":n.slab(0,.16,0,3.56,.32,1.64,ln,.11,jt),n.cyl(-.49,.94,-.08,.69,.69,1.57,Ui,9,0,0,0,qt/2),n.cyl(-1.32,.94,-.08,.74,.74,.15,rn,9,0,0,0,qt/2),Kd(n,.66,1.03,.53,.77),n.beam(.52,1.55,-.08,1.2,2.55,-.13,.16,jt,.13,7),n.beam(1.2,2.55,-.13,1.67,2.55,-.13,.17,rn,.16,7);break;case"detail":n.slab(-.22,.09,0,.93,.18,.69,ln,.06),n.slab(-.22,.34,0,.48,.36,.47,Ui,.055),n.slab(-.12,.57,0,1.21,.22,.48,jt,.063),n.gem(.54,.57,0,.26,.105,.24,jt);for(let i=0;i<3;i++)n.box(.75,.1+i*.09,.39,.47,.089,.19,rn,0,0,.4-i*.19);break;case"fence":for(let i of[-1,1])n.slab(i*1.77,.1,0,.51,.2,.57,ln,.052),n.cyl(i*1.77,.57,0,.12,.16,.81,jt,6),n.cyl(i*1.77,.98,0,.16,.16,.12,rn,6);for(let i of[.41,.78])n.beam(-1.77,i,0,1.77,i,0,.087,i>.5?rn:Ui,.087,6);break}}var Do=3944788,JM=9926344,sn=12034750,ss=6705525,_t=14922871,xc=16770996;function Aa(n,e,t,i,s,r,a,o=0){n.place(e,t,i,o,()=>{n.cyl(0,r*.39,0,s*.92,s*.43,r*.52,a,5,0,.17),n.cyl(0,r*.73,0,0,s*.92,r*.17,13212643,5,0,.28),n.cyl(0,r*.094,0,s*.43,.01,r*.087,7492497,5,0,.12),n.gem(-s*.26,r*.47,s*.69,s*.09,r*.12,.019,16765681,.21,0,.77)})}function vc(n,e,t,i,s){n.cyl(e,s*.18,t,i*.91,i,s*.36,Do,8),n.cyl(e,s*.44,t,i*.79,i*.91,s*.16,_t,8),n.cyl(e,s*.67,t,i*.7,i*.77,s*.31,ss,8),n.cyl(e,s*.9,t,i*.71,i*.72,s*.13,sn,8)}function ff(n,e,t,i,s){vc(n,e,t,s*1.43,i*.19),n.cyl(e,i*.51,t,s*.57,s*.81,i*.64,sn,8);for(let r=0;r<4;r++){let a=r*qt/2;n.beam(e+Math.sin(a)*s*.72,i*.24,t+Math.cos(a)*s*.72,e+Math.sin(a)*s*.53,i*.79,t+Math.cos(a)*s*.53,s*.076,_t,s*.064,5)}n.cyl(e,i*.85,t,s*.99,s*.57,i*.08,ss,8),n.cyl(e,i*.9,t,s*.99,s*.99,i*.027,_t,8),n.cyl(e,i*.955,t,s,s*.88,i*.07,sn,8)}function mc(n,e,t,i,s,r,a,o){for(let l of[-1,1]){let c=[[l*s*.5,0],[l*s*.475,r*.32],[l*s*.395,r*.54],[l*s*.24,r*.79],[0,r]];for(let h=0;h<4;h++)n.beam(e+c[h][0],t+c[h][1],i,e+c[h+1][0],t+c[h+1][1],i,a,o,a*.98,6)}}function QM(n,e,t,i,s,r,a){let o=t-r*.49,l=t+r*.17,c=t+r*.51;n.quad([e-s*.5,o,i],[e+s*.5,o,i],[e+s*.5,l,i],[e-s*.5,l,i],a,.4),n.tri([e-s*.5,l,i],[e+s*.5,l,i],[e,c,i],a,.42),n.tri([e-s*.47,o+.03,i+.01],[e,l,i+.01],[e+s*.17,o+.03,i+.01],8549311,.35);for(let h of[-1,1])n.beam(e+h*s*.5,o,i+.035,e+h*s*.5,l,i+.035,.029,_t,.029,5),n.beam(e+h*s*.5,l,i+.035,e,c,i+.035,.03,_t,.03,5),n.beam(e,o+r*.24,i+.039,e+h*s*.47,l,i+.039,.02,13214637,.019,4);n.box(e,t,i+.036,.03,r*.94,.034,_t)}function f2(n,e,t,i,s){n.cyl(e,t,i,s,s,.075,5327206,16,0,0,qt/2);for(let r=0;r<12;r++){let a=r*yn/12,o=(r+1)*yn/12,l=[e+s*.86*Math.sin(a),t+s*.86*Math.cos(a),i+.055],c=[e+s*.86*Math.sin(o),t+s*.86*Math.cos(o),i+.055];n.tri([e,t,i+.062],c,l,[11038652,7772605,12881831][r%3],.55),n.beam(e,t,i+.091,l[0],l[1],i+.091,.022,_t,.02,4)}n.torus(e,t,i+.076,s,.053,_t,24),n.gem(e,t,i+.11,s*.21,s*.21,.069,xc,0,0,.83)}function eS(n,e){let i=e%2?.14:-.14;n.beam(0,0,0,i,1.45,-.08,.33,Do,.25,7),n.beam(i,1.44,-.08,-.18,2.91,.09,.25,7955331,.145,7),n.beam(-.18,2.89,.09,.1,4.37,.021,.15,sn,.069,7);for(let s=0;s<8;s++){let r=s*2.34+e*.49,a=s<4?1.4:.93,o=2.17+s*.27,l=Math.sin(r)*a,c=Math.cos(r)*a;n.beam(-.1,o-.69,.05,l*.75,o-.37,c*.7,.121,7955331,.074,6),n.beam(l*.75,o-.37,c*.7,l,o+.13,c,.075,sn,.043,6),n.beam(l*.71,o-.34,c*.67,l*1.16,o-.084,c*.63,.051,_t,.019,5),n.motion(1,s*.37,.032,()=>{Aa(n,l,o-.06,c,.21,.91,s%2?11106236:9934542,r),Aa(n,l*.91+.18,o-.25,c*.89,.123,.68,9152972,r+.52)})}Aa(n,.1,4.13,.021,.39,1.44,12815312,.5);for(let s=0;s<5;s++){let r=s*yn/5;n.beam(0,.46,0,.65*Math.cos(r),.034,.71*Math.sin(r),.14,7955338,.045,5)}}function tS(n,e){for(let t=0;t<3;t++){let i=(t-1)*.68,s=.22*Math.sin(t*2.01),r=t===1?.78:.47;n.gem(i,r*.37,s,r,r*.62,r*.82,[5850470,5983349,6444147][t],.19*t,e*.3+t),n.gem(i-.051,r*.5,s+r*.58,r*.61,r*.31,r*.3,9856689,.24),Aa(n,i-.06,r*.49,s+r*.42,r*.26,r*.99,t%2?9790909:11764681,.6*t)}}function nS(n){vc(n,0,0,.41,.47),n.cyl(0,.95,0,.085,.15,1.04,sn,6);for(let e of[-1,1])n.beam(0,1.32,0,e*.39,1.69,0,.065,_t,.055,5),n.beam(e*.39,1.69,0,e*.32,2.11,0,.055,_t,.037,5),n.beam(e*.32,2.11,0,0,2.39,0,.04,_t,.026,5);n.motion(3,.59,.045,()=>{n.gem(0,1.89,0,.14,.31,.13,14922485,0,0,.88)}),n.gem(0,2.44,0,.095,.14,.099,xc)}function iS(n){n.slab(0,.23,0,6.61,.46,4.88,Do,.19,9730974),n.slab(0,.53,0,6.18,.18,4.39,sn,.063),n.slab(0,1.91,-.03,5.73,2.56,3.98,7891333,.15,sn);for(let e of[-1,1]){n.quad([e*3.17,3,2.24],[e*3.17,3,-2.24],[0,4.86,-2.24],[0,4.86,2.24],e===1?4932968:6641277),n.box(e*3.12,3.01,0,.19,.15,4.54,_t),n.beam(e*3.18,3.02,2.23,0,4.88,2.23,.12,sn,.12,6),n.beam(e*3.18,3.02,-2.23,0,4.88,-2.23,.1,_t,.1,6);for(let t=0;t<4;t++){let i=-1.74+t*1.1;n.beam(e*3.13,3.056,i,0,4.9,i,.043,10324380,.042,5)}}n.tri([-3.01,3.01,2.17],[3.01,3.01,2.17],[0,4.81,2.17],8482953),n.tri([3.01,3.01,-2.17],[-3.01,3.01,-2.17],[0,4.81,-2.17],ss),n.beam(0,4.89,-2.31,0,4.89,2.31,.077,_t,.077,6);for(let e of[-1,1]){n.gem(0,5.1,e*2.18,.13,.32,.13,_t),QM(n,e*1.86,1.92,2.036,.74,1.62,e===1?12027576:9475772);for(let t=0;t<3;t++){let i=-1.68+t*1.69;n.slab(e*3,.86,i,.61,.57,.6,Do,.1,sn),n.beam(e*3.2,.91,i,e*2.76,2.73,i,.17,sn,.11,6),n.cyl(e*2.9,3.18,i,.12,.21,.49,_t,5),n.cyl(e*2.9,3.53,i,0,.14,.29,_t,5)}}n.slab(0,1.21,2.071,1.25,1.29,.29,Do,.11),n.tri([-.53,1.8,2.23],[.53,1.8,2.23],[0,2.31,2.23],Do),mc(n,0,1.35,2.32,1.38,1.17,.064,_t);for(let e of[-1,1])n.box(e*.66,1.02,2.32,.112,.7,.14,sn);f2(n,0,3.4,2.23,.58);for(let e=0;e<3;e++)n.slab(0,.13+e*.13,2.76-e*.2,2.22-e*.12,.21,.44,9930652,.057)}function sS(n){for(let e of[-1,1])ff(n,e*3.24,0,2.76,.44),ff(n,e*2.76,.054,2.45,.24),n.cyl(e*3.24,3.1,0,.14,.31,.68,ss,6),n.gem(e*3.24,3.54,0,.17,.32,.16,_t,0,0,.15);mc(n,0,2.41,0,6.47,2.74,.26,ss),mc(n,0,2.41,.248,6.46,2.74,.074,_t),mc(n,0,2.27,.116,5.55,2.44,.094,sn),mc(n,0,2.27,.235,5.55,2.44,.037,xc);for(let e of[-1,1])n.beam(e*2.81,2.43,0,e*3.34,3.15,0,.12,sn,.084,6),n.gem(e*1.23,4.58,.073,.17,.27,.117,14000869,0,0,.54);n.gem(0,5.19,0,.269,.36,.24,_t),n.gem(0,5.19,.205,.125,.2,.067,14858234,0,0,.7)}function rS(n){vc(n,0,0,2.34,.96),n.cyl(0,1.19,0,1.35,1.67,.56,ss,8),n.cyl(0,1.75,0,.9,1.34,.56,sn,8),n.cyl(0,2.17,0,.87,.91,.3,_t,8),n.cyl(0,2.64,0,.51,.87,.72,ss,8);for(let t=0;t<6;t++){let i=t*yn/6+.22,s=3.18*Math.sin(i),r=2.1*Math.cos(i),a=t%2?3.71:4.3;vc(n,s,r,.62,.69),n.beam(s,.65,r,s*.84,a*.55,r*.84,.22,sn,.135,6),n.beam(s*.84,a*.55,r*.84,s*.47,a*.84,r*.47,.16,sn,.107,6),n.beam(s*.47,a*.84,r*.47,0,3.5,0,.13,_t,.079,6),Aa(n,s*.86,a*.49,r*.86,.23,1.08,10383553,i)}n.cyl(0,3.21,0,.31,.59,.64,_t,8);let e=5.46;n.motion(4,.15,0,()=>{n.torus(0,e,0,1.84,.039,_t,40,.4,.25),n.torus(0,e,0,1.66,.023,sn,40,-.54,.72);for(let t=0;t<8;t++){let i=t*yn/8;n.gem(Math.sin(i)*1.85,e+Math.cos(i)*1.63,Math.cos(i)*.7,.123,.123,.123,t%2?JM:xc)}}),n.motion(3,1.24,.1,()=>{n.gem(0,e,0,.77,1.19,.77,10320330,0,.45),n.gem(.17,e+.2,.63,.13,.29,.1,15650047,-.3,.41,.79),n.torus(0,e+.01,0,.92,.03,14991502,24,qt/2-.33,.4)});for(let t of[-1,1])n.beam(t*2.34,1.04,0,t*2.51,3.48,0,.16,ss,.14,6),n.beam(t*2.51,3.48,0,t*2.26,5.89,0,.14,sn,.104,6),n.beam(t*2.26,5.89,0,t*1.01,7.61,0,.107,_t,.081,6),n.beam(t*1.01,7.61,0,0,8.39,0,.081,_t,.047,6);n.gem(0,8.41,0,.18,.35,.18,xc,0,0,.39)}function aS(n,e,t){switch(e){case"tree":eS(n,t);break;case"rock":tS(n,t);break;case"shrub":for(let i=0;i<6;i++){let s=i*2.4;Aa(n,Math.sin(s)*.57,.04,Math.cos(s)*.39,.2+.07*(i%2),.69+.29*(i%3),i%2?10254527:11833277,s)}break;case"lamp":nS(n);break;case"tower":rS(n);break;case"building":iS(n);break;case"arch":sS(n);break;case"ruin":ff(n,-1.27,0,2.36,.36),ff(n,1.32,.04,1.12,.37),n.beam(-1.27,2.29,0,-.63,2.81,0,.145,sn,.113,6),n.beam(-.63,2.81,0,.24,2.96,0,.11,_t,.084,6),f2(n,-.21,1.4,.12,.64),n.slab(.65,.21,.46,.83,.42,.75,ss,.09,sn),n.gem(1.18,.31,.52,.45,.33,.31,10917290,.23,.38);break;case"detail":n.slab(-.39,.081,.06,.81,.162,.61,ss,.05,_t),n.slab(-.39,.19,.06,.78,.068,.6,13350821,.02),n.slab(-.39,.248,.06,.82,.071,.62,7955075,.024),n.gem(-.39,.3,.06,.105,.047,.15,_t),Aa(n,.46,0,-.16,.22,.63,12355796,t*.5),n.cyl(.17,.045,.42,.16,.19,.09,_t,8);break;case"fence":for(let i of[-1,1])vc(n,i*1.76,0,.27,.27),n.cyl(i*1.76,.53,0,.081,.113,.58,sn,6),n.gem(i*1.76,.95,0,.11,.2,.11,_t);for(let i of[.34,.69])n.box(0,i,0,3.52,.057,.08,_t);for(let i=-2;i<=2;i++)n.torus(i*.56,.52,0,.205,.115,ss,8);break}}function df(n){return new wt({vertexColors:!0,side:Tn,uniforms:{clock:n},vertexShader:`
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
    }`})}function pf(n,e=1){let t=new Map,i={value:0},s=df(i),r=null,a=null;function o(){return r||(a=RM(),r=df(i),r.map=a,r.alphaTest=.39,r.shadowSide=Tn,r.uniforms.paintAtlas={value:a},r.vertexShader=`varying vec2 sprayUV;
`+r.vertexShader.replace("vec3 p=position,n=normal;","sprayUV=uv;vec3 p=position,n=normal;"),r.fragmentShader=`uniform sampler2D paintAtlas;varying vec2 sprayUV;
`+r.fragmentShader.replace("gl_FragColor=vec4(paint,1.);","vec4 leaf=texture2D(paintAtlas,sprayUV);if(leaf.a<.39)discard;gl_FragColor=vec4(paint*leaf.rgb,1.);"),r)}function l(c,h=0){let u=((h|0)%6+6)%6,f=c+"/"+u;if(!t.has(f)){let m=(Number(e)||1)^n*29693+u*62563;for(let y=0;y<c.length;y++)m=Math.imul(m^c.charCodeAt(y),16777619);let g=i2(m);([Yd,Yd,qM,KM,aS][n]||Yd)(g,c,u),t.set(f,g.finish())}let d=t.get(f),p=new ht,x=new St(d,d.hasAttribute("uv")?o():s);return x.name=c,p.name="scenery-"+n+"-"+f,p.add(x),p}return{make:l,tick(c){i.value=c},dispose(){for(let c of t.values())c.dispose();t.clear(),s.dispose(),r?.dispose(),a?.dispose()}}}function Fo(n,e){let t=i2(n);return e(t),t.finish()}var{sin:Nt,cos:cn,PI:fn}=Math,hr=fn*2,Wn=5464155,wi=3489347,Si=9080954,Oo=6716756,Us=11699285,Ea=4212299,bn=5465720,_n=11121580,Ur=14078911,Ln=2570055,x2=2502461,rs=15969610,_c=7795691,qn=[-1,1];function ep(n,e,t,i,s,r){let a=[],o=[];for(let c=0;c<7;c++){let h=c*hr/7+.31,u=i*n.range(.84,1.03);a.push([e+Nt(h)*u,.042,t+cn(h)*u*.72]),o.push([e+Nt(h)*u*.83-.08,s*n.range(.72,1.04),t+cn(h)*u*.63])}for(let c=0;c<7;c++){let h=(c+1)%7;n.quad(a[h],a[c],o[c],o[h],[Wn,6517094,4806231][(c+r)%3]),n.tri(o[h],o[c],[e-.11,s*1.07,t+.055],c%3?Oo:7832938)}}function d2(n,e,t,i,s,r=0){for(let a=0;a<7;a++){let o=a*2.4+r,l=Nt(o),c=cn(o),h=c,u=-l,f=s*(.61+.34*(a%3)/2),d=g=>[e+l*f*g,t+s*(.14+.6*Nt(g*2.14))*(1+.19*Nt(o)),i+c*f*g],p=d(0),x=d(.56),m=d(1);n.beam(...p,...x,.014*s,7506785,.012*s,3),n.beam(...x,...m,.012*s,7506785,.005*s,3);for(let g=1;g<7;g++){let y=g/7,_=d(y),S=s*(.056+.19*Nt(y*fn))*(.9+.08*cn(o));for(let w of qn){let M=[_[0]+h*w*S+l*.1*s,_[1]+.092*s,_[2]+u*w*S+c*.1*s],v=[_[0]+h*w*S*.43+l*.092*s,_[1]+.071*s,_[2]+u*w*S*.43+c*.092*s],b=d(y-.083);n.tri(b,M,v,a%2?7116647:8562807),n.tri(_,v,M,a%2?4880738:5865050)}}}}function oS(n,e,t,i,s,r){for(let a=0;a<3;a++){let o=r+a*2.5,l=s*(.96+.29*a),c=s*(.28-.053*a),h=e+Nt(o)*s*.11,u=i+cn(o)*s*.1;n.motion(1,r+a*.54,s*.061,()=>{for(let f=0;f<6;f++){let d=f*hr/6,p=(f+1)*hr/6,x=(S,w,M,v)=>[h+Nt(S)*c*w+v,t+l*M,u+cn(S)*c*w],m=x(d,.69,0,0),g=x(p,.69,0,0),y=x(d,1,.32,s*.015),_=x(p,1,.32,s*.015);n.quad(m,g,_,y,a===2?16770200:16746286,.97),n.tri(y,_,[h+s*.17*Nt(o),t+l,u+s*.09*cn(o)],a===2?16770976:f%3?16752957:16741418,.97)}})}}function Ca(n,e,t,i,s,r=0){n.place(e,t,i,0,()=>{n.cyl(0,.11,0,.35,.46,.22,wi,8),n.cyl(0,.4,0,.19,.24,.42,Wn,6),n.cyl(0,.69,0,.39,.19,.19,Us,8),n.cyl(0,.84,0,.48,.39,.13,Ea,8),n.cyl(0,.92,0,.38,.38,.028,16754765,8,0,.92);for(let a=0;a<5;a++){let o=a*hr/5;n.beam(Nt(o)*.35,.73,cn(o)*.35,Nt(o)*.46,1.13,cn(o)*.46,.046,Us,.022,5)}oS(n,0,.92,0,.44,r)},s)}function zo(n,e,t,i=6,s=.2,r=.073){for(let a=0;a<i;a++){let o=(a+.5)/i,l=e[0]+(t[0]-e[0])*o,c=e[1]+(t[1]-e[1])*o-s*Nt(fn*o),h=e[2]+(t[2]-e[2])*o;n.torus(l,c,h,r,.22,a%2?Us:Ea,6,0,a%2?.66:0)}}function Ns(n,e,t,i,s,r=!1){n.slab(e,.16,t,s*1.34,.32,s*1.28,wi,.13,Si),n.slab(e,.4,t,s*1.12,.19,s*1.1,Wn,.065,Si);let a=Math.max(2,Math.round((i-.69)/.49)),o=(i-.66)/a;for(let l=0;l<a;l++)n.slab(e+(r?.036*Nt(l*1.8):0),.51+(l+.5)*o,t,s*(1-.03*Nt(l)),o-.023,s*.97,[Wn,6451302,5859167,6582886][l%4],.055,l%3===1?Oo:Si);if(i>1.85){n.slab(e,i*.61,t+s*.48,s*.62,.65,.09,wi,.042,Wn),n.slab(e,i*.61,t+s*.54,s*.5,.52,.045,Wn,.029,Si);for(let l of qn)n.beam(e,i*.61+.18,t+s*.568,e+l*s*.15,i*.61,t+s*.568,.026,Us,.02,4);n.gem(e,i*.61-.095,t+s*.57,.048,.086,.018,12493174)}n.slab(e,i-.055,t,s*(r?.91:1.24),.19,s*(r?1:1.22),wi,.073,r?Oo:Si)}function Bo(n,e,t,i,s,r,a,o=11,l=0,c=fn){for(let h=0;h<o;h++){let u=l+(c-l)*(h+.018)/o,f=l+(c-l)*(h+.981)/o,d=(v,b,A)=>[e+cn(v)*b,t+Nt(v)*b,i+A],p=d(u,r,a/2),x=d(f,r,a/2),m=d(u,s,a/2),g=d(f,s,a/2),y=d(u,r,-a/2),_=d(f,r,-a/2),S=d(u,s,-a/2),w=d(f,s,-a/2),M=[8884349,6845802,8161398,7568751][h%4];n.quad(m,p,x,g,M),n.quad(y,S,w,_,Wn),n.quad(p,y,_,x,h%4?Si:Oo),n.quad(S,m,g,w,wi),n.quad(S,y,p,m,Wn),n.quad(g,x,_,w,Wn)}}function lS(n){for(let e of qn)Ns(n,e*3.04,0,2.39,1.06),n.slab(e*3.04,.57,.68,.89,.65,.65,wi,.1,Si),Ca(n,e*3.04,.88,.72,.77,e),n.box(e*2.75,2.1,.29,.16,2.62,.19,Ea);Bo(n,0,2.31,0,2.63,3.49,1.23,13),n.slab(0,5.38,.61,.49,.62,.29,Wn,.065,11838858),n.gem(0,5.38,.82,.112,.192,.048,15186037,0,0,.22);for(let e=-4;e<=4;e++){let t=e*.46,i=2.29+Math.sqrt(Math.max(0,2.68**2-t*t)),s=3.48+Math.abs(e)*.035;n.box(t,(i+s)/2,-.17,.098,i-s,.105,Ea),n.cyl(t,s-.14,-.17,.07,.003,.28,Ea,4)}n.box(0,3.91,-.17,4.32,.12,.17,Us);for(let e of qn)zo(n,[e*3.03,3.14,.66],[e*1.69,4.62,.55],11,.28,.092)}function cS(n){n.slab(0,.21,0,6.83,.42,4.67,wi,.18,Si);for(let e of qn){for(let t=0;t<3;t++){let i=-1.73+t*1.72;Ns(n,e*2.63,i,2.67,.75),n.beam(e*3.18,.39,i,e*2.67,2.08,i,.23,Wn,.17,4)}n.slab(e*2.53,1.56,-.09,.51,2.24,3.82,Wn,.073,Si);for(let t=0;t<5;t++)n.box(e*2.8,.7+t*.41,0,.073,.039,3.65,wi)}for(let e=0;e<5;e++)Bo(n,0,2.38,-1.71+e*.85,2.26,2.87,.82,9);n.slab(0,1.85,-2.04,4.76,2.92,.3,wi,.11),Bo(n,0,2.35,1.94,2.21,2.98,.48,11);for(let e of qn)Ns(n,e*2.59,2,2.47,.75),Ca(n,e*2.38,.3,2.48,.84,e);for(let e=0;e<3;e++)n.slab(0,.085+e*.105,2.66-e*.26,2.68-e*.07,.17,.45,Wn,.047,Si);Ca(n,.21,.24,-1.06,1.33,2.4);for(let e=0;e<3;e++)zo(n,[-2.43,2.49,-.94+e*1.13],[2.43,2.49,-.94+e*1.13],17,.61,.081)}function hS(n){n.slab(0,.23,0,6.49,.46,4.79,wi,.17,Si);for(let e of qn)Ns(n,e*2.58,-.43,3.02,.91),n.slab(e*2.65,.59,1.14,.96,.69,1.21,Wn,.12,Oo),Ca(n,e*2.65,.95,1.16,1.03,e);for(let e=0;e<10;e++){let t=1.87-e*.055;n.cyl(0,.61+e*.48,-.22,t*.995,t,.455,[Wn,6911338,5858399][e%3],9,e%2?.19:.34)}n.cyl(0,5.23,-.22,1.73,1.32,.41,wi,9),n.cyl(0,5.48,-.22,1.76,1.76,.14,Si,9);for(let e=0;e<6;e++){let t=e*hr/6;n.beam(Nt(t)*1.21,5.47,cn(t)*1.21-.22,Nt(t)*1.1,6.96,cn(t)*1.1-.22,.13,Ea,.099,6)}Ca(n,0,5.43,-.22,1.1,1.3),n.cyl(0,7.08,-.22,1.44,1.56,.26,wi,9),n.cyl(0,7.62,-.22,.42,1.47,.83,5399403,9),n.cyl(0,8.15,-.22,.16,.4,.25,Us,8),n.gem(0,8.43,-.22,.16,.28,.16,Us),Bo(n,0,1.46,1.41,.69,1.07,.29,7),n.box(0,1.12,1.56,1.38,.73,.076,Ea);for(let e=-2;e<=2;e++)n.box(e*.21,1.53,1.67,.09,1.29,.057,Us);zo(n,[-2.58,3,-.21],[-1.39,4.63,-.09],14,.38,.089)}function uS(n,e,t){switch(e){case"tower":hS(n);break;case"building":cS(n);break;case"arch":lS(n);break;case"tree":{let i=4.49+.29*(t%4);Ns(n,0,0,i,1,!0);for(let s=0;s<3;s++){let r=t*.8+s*2.28,a=Nt(r),o=cn(r);n.beam(a*.39,i-.24,o*.37,a*.86,i+.45,o*.62,.16,5787465,.083,6),n.beam(a*.86,i+.45,o*.62,a*1.1,i+.61,o*.84,.083,7364177,.028,5),d2(n,a*.41,i-.07,o*.42,.55,r)}zo(n,[.39,i-.07,.47],[.56,i-1.84,.5],13,0,.075);break}case"shrub":d2(n,0,0,0,.91,t*.52);for(let i=0;i<4;i++){let s=(i-1.5)*.29,r=Nt(i*2.1)*.23,a=.21+.11*(i%2);n.cyl(s,a*.5,r,.035,.049,a,13024401,5),n.cyl(s,a+.055,r,.045,.13+.028*(i%2),.107,i%2?12882795:11258272,7)}break;case"rock":ep(n,-.33,0,.82,.94,t),ep(n,.6,.24,.53,.49,t+2);break;case"lamp":Ns(n,0,0,1.19,.48),Ca(n,0,1.21,0,.83,t);break;case"ruin":Ns(n,-1.04,0,1.66,.8,!0),Ns(n,1.25,-.08,.95,.69,!0),Bo(n,-.05,1.62,0,.83,1.26,.73,4,fn*.57,fn),ep(n,.36,.48,.63,.41,t);break;case"detail":n.slab(-.16,.088,0,1.21,.176,.73,wi,.062,Si),n.slab(-.16,.197,0,1.02,.067,.58,Wn,.029,Oo),n.torus(-.16,.24,0,.172,.18,Us,10,fn/2),n.cyl(.64,.22,.18,.13,.15,.41,9732456,7);break;case"fence":for(let i of qn)Ns(n,i*1.69,0,.87,.38),n.gem(i*1.69,.95,0,.112,.18,.112,Us);zo(n,[-1.69,.79,0],[1.69,.79,0],18,.28,.104);break}}function mf(n,e,t,i,s,r,a=0){n.place(e,t,i,a,()=>{n.slab(0,0,0,s,r,.11,bn,.047),n.box(0,0,.073,s-.12,r-.14,.075,Ln);let o=4,l=3,c=(s-.19)/o,h=(r-.2)/l;for(let u=0;u<o;u++)for(let f=0;f<l;f++){let d=(u-(o-1)/2)*c,p=(f-1)*h;n.box(d,p,.128,c-.037,h-.037,.034,[3427189,4744070,5729683,4279160][(u+f*2)%4]),n.box(d,p+.026,.152,c-.08,.012,.016,8558502)}})}function p2(n,e,t,i,s=1){n.place(e,t,i,0,()=>{n.cyl(0,.11,0,.29,.44,.22,bn,8),n.cyl(0,.54,0,.13,.18,.71,Ur,6),n.cyl(0,.95,0,.34,.14,.19,Ln,6),n.cyl(0,1.24,0,.26,.28,.39,_c,6,0,.87),n.cyl(0,1.49,0,.16,.31,.13,_n,8),n.cyl(0,1.55,0,.1,.17,.047,rs,8);for(let r=0;r<3;r++){let a=r*hr/3;n.beam(Nt(a)*.28,.98,cn(a)*.28,Nt(a)*.27,1.47,cn(a)*.27,.025,bn,.021,4)}},s)}function fS(n,e){n.cyl(-.1,2.39,-.16,1.58,1.58,4.79,Ln,10,0,0,0,fn/2);for(let t=-2;t<=2;t++){let i=t*.91;n.cyl(i,2.39,-.16,1.63,1.63,.82,[Ur,12830388,_n,12896189,Ur][t+2],10,0,0,0,fn/2),n.box(i,2.87,1.32,.69,.57,.14,x2,-.06),n.box(i,2.9,1.4,.55,.39,.055,t===1?13021813:4489868,-.06,0,0,.23),n.box(i-.15,2.99,1.43,.17,.056,.031,_c,-.06,0,0,.43),n.box(i,1.95,1.45,.64,.078,.083,rs)}for(let t of qn)for(let i of qn)n.beam(t*1.42,1.49,i*.83,t*2.07,.34,i*1.38,.15,bn,.2,6),n.slab(t*2.1,.19,i*1.4,1.07,.33,.61,Ln,.08,_n);n.cyl(2.66,2.39,-.16,.98,1.48,.77,_n,10,0,0,0,-fn/2);for(let t of qn)n.cyl(-2.7,2.3,t*.61-.16,.56,.31,.87,Ln,9,0,0,0,fn/2),n.cyl(-3.15,2.3,t*.61-.16,.47,.49,.058,5401717,9,0,0,0,fn/2),n.cyl(-3.19,2.3,t*.61-.16,.3,.3,.043,6736076,9,0,.46,0,fn/2);n.slab(-.45,3.99,-.18,1.49,.39,1.2,bn,.15,_n),n.beam(-.37,4.05,-.13,-.99,5.07,-.27,.097,rs),mf(n,-1.23,5,-.29,2.45,1.12,-.15-e*.09)}function dS(n){for(let t of qn){n.slab(t*3.12,.15,0,1.19,.3,1.43,Ln,.11,bn),n.slab(t*3.12,.74,0,.82,1.15,1.04,bn,.12,Ur);for(let i=0;i<3;i++)n.box(t*3.11,.48+i*.22,.544,.57,.074,.042,i===1?rs:x2)}let e=(t,i,s)=>[cn(t)*3.29*i,1.1+Nt(t)*3.76*i,s];for(let t=0;t<16;t++){let i=-.19+(fn+.38)*(t+.018)/16,s=-.19+(fn+.38)*(t+.978)/16,r=.41,a=-.44,o=.895,l=1.1,c=t%4===1?bn:_n,h=(u,f,d)=>e(d,u,f);if(n.quad(h(o,r,i),h(l,r,i),h(l,r,s),h(o,r,s),c),n.quad(h(o,a,s),h(l,a,s),h(l,a,i),h(o,a,i),Ln),n.quad(h(l,r,s),h(l,r,i),h(l,a,i),h(l,a,s),Ur),n.quad(h(o,r,i),h(o,r,s),h(o,a,s),h(o,a,i),Ln),n.quad(h(o,r,i),h(o,a,i),h(l,a,i),h(l,r,i),bn),n.quad(h(o,r,s),h(l,r,s),h(l,a,s),h(o,a,s),bn),n.quad(h(.914,.424,i+.035),h(.945,.424,i+.035),h(.945,.424,s-.035),h(.914,.424,s-.035),t%5===1?rs:_c,.8),t%3===1){let u=(i+s)/2,f=e(u,1.1,0);n.box(...f,.34,.34,.98,Ln,u-fn/2)}}}function pS(n){n.cyl(0,.21,0,2,2.45,.42,Ln,8),n.cyl(0,.59,0,1.33,1.81,.38,bn,8);for(let e=0;e<4;e++){let t=e*fn/2+.62,i=cn(t),s=Nt(t);n.slab(i*2.18,.19,s*2.18,1.12,.38,1.12,_n,.12),n.beam(i*2.18,.43,s*2.18,i*.57,3.94,s*.57,.155,_n,.12,6)}n.cyl(0,2.52,0,.47,.67,3.36,Ln,8);for(let e=0;e<4;e++)n.cyl(0,1.05+e*.77,0,.61,.66,.129,e===2?rs:_n,8);n.cyl(0,4.19,0,.98,.68,.35,bn,10),n.motion(4,.19,0,()=>{n.cyl(0,4.67,0,.53,.82,.58,Ur,8);let e=[0,5.53,-.43],t=14,i=2.45,s=(r,a,o=0)=>{let l=Nt(r)*a,c=.218*a*a+o;return[cn(r)*a,e[1]+l*.73+c*.68,e[2]-l*.68+c*.73]};for(let r=0;r<t;r++){let a=hr*r/t,o=hr*(r+1)/t;for(let l=0;l<3;l++){let c=i*(l+.02)/3,h=i*(l+.984)/3;n.quad(s(a+.004,c),s(a+.004,h),s(o-.004,h),s(o-.004,c),[Ur,12831938,_n,13357247][(r+l)%4])}n.beam(...s(a,0,-.14),...s(a,i,-.03),.042,bn,.053,4),n.beam(...s(a,i),...s(o,i),.037,rs,.037,5),r%5===0&&n.beam(...s(a,i*.83),0,7.7,1.82,.057,_n,.038,5)}n.gem(0,7.7,1.82,.21,.27,.21,rs),n.gem(0,7.85,1.97,.094,.12,.09,_c,0,0,.81)})}function m2(n,e,t,i){n.slab(e,.16,t,.81,.32,.76,Ln,.06,_n),n.cyl(e,i*.51,t,.16,.24,i,bn,6),n.cyl(e,i*.84,t,.24,.24,.21,rs,6)}function mS(n,e,t){switch(e){case"tower":pS(n);break;case"building":fS(n,t);break;case"arch":dS(n);break;case"tree":{m2(n,0,0,4.65);let i=.24*(t-2);for(let s of qn)n.beam(0,3.19,0,s*1.22,4.55,0,.067,Ur),mf(n,s*.93,4.65,-.06,1.72,2.19,i+s*.22);p2(n,0,4.67,.03,.55);break}case"lamp":p2(n,0,0,0,1.51);break;case"fence":for(let i of qn)m2(n,i*1.8,0,1.07);for(let i of[.54,.96])n.beam(-1.78,i,0,1.78,i,0,.057,i>.8?rs:_n);break;case"ruin":n.slab(-.34,.39,-.12,3.41,.76,1.34,bn,.14,_n),n.cyl(-.68,1.08,.46,.86,.99,1.12,Ln,10,0,0,fn/2);for(let i=0;i<9;i++){let s=i*hr/9;n.tri([-.68,1.08,1.05],[-.68+cn(s)*.74,1.08+Nt(s)*.74,1.05],[-.68+cn(s+.49)*.54,1.08+Nt(s+.49)*.54,1.16],i%2?_n:bn)}n.cyl(-.68,1.08,1.1,.2,.23,.21,rs,8,0,0,fn/2),mf(n,1.1,1.8,-.46,1.55,1.71,.49);break;case"shrub":case"rock":{let i=e==="rock",s=i?1:.66;n.place(0,0,0,t*.51,()=>{for(let r=0;r<(i?2:1);r++){let a=r*.75-.28,o=r*.2,l=i?.73:.35,h=[[-.74,.14,-.42],[-.49,.48,-.61],[.22,.93,-.46],[.69,.61,-.15],[.56,.22,.19],[.21,.31,.39],[-.23,.05,.56],[-.65,.08,.25]].map(([d,p,x])=>[a+d,p*l+.037,o+x]),u=h.map(([d,p,x])=>[d,p-.089,x-.026]),f=[a+.047,l*.66,o+.008];for(let d=0;d<h.length;d++){let p=(d+1)%h.length;n.tri(h[p],h[d],f,d===2?7571857:d===3?6848645:d%2?5663093:5926520),n.quad(h[d],h[p],u[p],u[d],Ln)}n.beam(a-.4,.44*l,o-.51,a+.2,.91*l,o-.44,.024,_n,.016,4),n.beam(a+.2,.91*l,o-.44,a+.42,.55*l,o+.02,.022,_n,.016,4)}i&&(n.torus(-.32,.3,.32,.24,.16,Ln,10,.49,0),n.beam(-.24,.19,.38,-.51,.48,.48,.038,bn))},s);break}case"detail":n.slab(0,.021,0,.93,.042,.53,Ln,.019,_n);for(let i=-2;i<=2;i++)n.box(i*.13,.049,.018,.054,.026,.34,i===2?11245682:bn);n.box(.35,.061,.16,.16,.015,.041,_c,0,0,0,.5);break}}var tp=`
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
}`;function gS(n){let e=new ws(76,24,14),t={value:new Se},i=new wt({uniforms:{clock:n,pan:t},side:gn,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 uniform float clock;uniform vec2 pan;varying vec3 ray;
${tp}
 void main(){
  gl_FragColor=vec4(orbitalVista(ray,clock,pan),1.);
  #include <colorspace_fragment>
 }`}),s=new St(e,i);return s.frustumCulled=!1,s.renderOrder=4,s.name="Hesper \u2022 tidal giant",{mesh:s,pan:t}}function xS(n){n.box(0,.17,0,1.64,.61,.88,Ln,-.15,0,.3);for(let e of qn)n.beam(e*.45,.26,0,e*1.97,.48,e*.15,.069,_n),mf(n,e*1.62,.71,0,1.81,.7,e*.32);n.cyl(0,.38,0,.24,.34,.56,bn,8,0,0,fn/2)}function vS(n){for(let e=-1;e<=1;e++)Ns(n,e*3.36,0,3.64,1.03,e===1),e<1&&Bo(n,(e+.5)*3.36,2.7,-.06,1.38,1.91,1.01,9),e!==1&&Ca(n,e*3.36,3.65,0,.82,e+2);zo(n,[-3.36,3.33,.63],[.07,3.33,.63],19,.76,.105)}function g2(n,e){let t=df(n);return t.vertexShader=`varying vec3 objectPos;varying vec3 faceN;varying float etched;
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
 `),t}function v2(n,e=1){let t=n===6,i=new Map,s={value:0},r=g2(s,t),a=new ht;a.name=t?"Orbital drift":"Sunken ossuary galleries",a.userData.reflect=!1;function o(m,g=0){let y=Math.abs(g|0)%6,_=m+"/"+y;if(!i.has(_)){let w=(Number(e)||1)^y*1973+n*181871;for(let M=0;M<m.length;M++)w=Math.imul(w^m.charCodeAt(M),16777619);i.set(_,Fo(w,M=>(t?mS:uS)(M,m,y)))}let S=new ht;return S.add(new St(i.get(_),r)),S}let l=g2(s,t),c=Fo(e,t?xS:vS),h=[],u=t?gS(s):null;u&&a.add(u.mesh);let f=!1;function d(m,g,y,_,S){let w=new St(c,l);w.position.set(m,g,y),w.rotation.y=_,w.scale.setScalar(S),w.userData.start=[m,g,y,_],a.add(w),h.push(w)}function p(m,g){if(s.value=m,!g)return;u&&(u.mesh.position.copy(g.cam.position),u.pan.value.set(g.tx,g.tz));let y=g.map;if(y&&!f){f=!0;for(let _ of y.sites)for(let S of qn){let w=_.x+S*(_.r+(t?5.18:5.79)),M=_.z-_.r*(S===1?.54:.77);y.sample(w,M)>-3.65||d(w,t?-5.51:-2.98,M,S*(.34+_.variant*.21),(t?1.05:1.14)+.13*(_.id%3))}}for(let _ of h){let[S,w,M,v]=_.userData.start;_.visible=Math.abs(S-g.tx)<29&&Math.abs(M-g.tz)<31,t&&_.visible&&(_.rotation.set(.31+.19*Nt(m*.18+v),v+m*.085,.46+.31*cn(m*.16+M)),_.position.y=w+.52*Nt(m*.43+v))}}function x(){for(let m of i.values())m.dispose();i.clear(),c.dispose(),r.dispose(),l.dispose(),u&&(u.mesh.geometry.dispose(),u.mesh.material.dispose())}return{make:o,tick:p,dispose:x,backdrop:a}}var np=[[],["#354775","#72779e","#0a4759","#398556","#17474f","#0a3158","#37d1bf","#ffb156"],["#30345e","#586489","#263f64","#436888","#242847","#132658","#15b8f9","#fe6ad8"],["#643c45","#8c6559","#552537","#c35c2e","#351929","#9d1225","#ff9225","#ff863a"],["#423071","#7d68ae","#3d256c","#644ab0","#311d54","#170d40","#953bea","#5eeeff"],["#344a4c","#818176","#213a36","#52664a","#202d34","#101f28","#3d9187","#ffab54"],["#39425b","#8593a6","#1f3048","#496373","#192039","#060c1b","#627ebe","#55eaff"]],y2=`
float hash21(vec2 p){ vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));p3+=dot(p3,p3.yzx+19.19);return fract((p3.x+p3.y)*p3.z); }
float noise2(vec2 p){vec2 f=fract(p);vec2 i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),f.x),f.y);}
float stripe(float p,float w){return 1.-smoothstep(w,w+.016,abs(p));}
`;function yS(n,e){let t=new Vn({side:Ts});return t.customProgramCacheKey=()=>"terrain"+n,t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=`attribute vec2 field; varying vec2 meta; varying vec3 pos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
meta=field;pos=position;`),i.fragmentShader=`varying vec2 meta; varying vec3 pos;uniform float clock;uniform vec3 tint[8];uniform vec4 sparks[10];uniform vec3 chroma[10];uniform vec2 landmark;uniform vec2 cameraGround;
  ${y2}
  ${n===6?tp:""}
  ${fc}
  `+i.fragmentShader.replace("#include <color_fragment>",`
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
  `)},t}function _S(n,e,t){let i=new wt({uniforms:{...e,...dc(t)},vertexShader:"varying vec2 v;void main(){vec3 p=(modelMatrix*vec4(position,1.)).xyz;v=p.xz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 v;uniform float clock;uniform vec3 tint[8];${y2}
 ${fc}
 void main(){float t=clock;vec2 p=v;
 float n=noise2(p*vec2(.33,.64)-t*.12);float q=noise2(p*.72+vec2(t*.12,n*1.8));
 float r=noise2(p*vec2(1.5,4.9)+vec2(q*6.,t*.4));
 vec3 color=mix(tint[5],tint[6],pow(n*.6+q*.4,2.8));
 ${n===3?"color+=vec3(.93,.24,.016)*smoothstep(.46,.57,q-.11*r);color+=vec3(.82,.29,.04)*stripe(q-.06*r-.49,.03);":n===4?"color+=vec3(.17,.02,.39)*pow(n,3.);color+=vec3(.66,.88,1.)*step(.989,noise2(v*7.));":n===6?"float neb=pow(max(0.,n-.26),2.5);color=vec3(.002,.005,.015)+vec3(.015,.037,.103)*neb+vec3(.72,.87,1.)*step(.992,noise2(v*5.9));":n===5?"color*=.61; color+=vec3(.028,.087,.073)*stripe(r-.75,.016)*q;":"color+=tint[6]*(.26*step(.75,r)+.43*stripe(r-.78,.01))*q; color+=vec3(.11,.21,.3)*pow(q,5.)*r;"}
 vec2 normalWave=vec2(q-r,(r-.5)*1.7+sin(p.y*4.2+n*8.-t*.93)*.48);
 float glass=${n===3?"(.15+.19*(1.-q))":n===4?"(.34+.35*q)":n===6?".0":"(.84+.10*q)"};
 color=reflectSurface(color,vec3(v.x,${n===4||n===6?"-6.0":"-2.2"},v.y),normalWave*${n===3?"2.7":"3.4"},glass,.25+.52*r,${n===3?"vec3(1.1,.69,.42)":n===4?"vec3(.91,.72,1.13)":"vec3(.78,.99,1.11)"});
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`}),s=new Pn(640,640);s.rotateX(-Math.PI/2);let r=new St(s,i);return r.position.y=n===4||n===6?-6:-2.2,r}function _2(n,e){let t=n.b,i=e||(t>=5?v2(t,n.seed):pf(t,n.seed)),s=Xa(n.seed+139*t),r=new ht,a=n.terrain,o=[],l=[],c=[],h=[],u=[],f={value:0},d={clock:f,cameraGround:{value:new Se},tint:{value:np[t].map(O=>new De(O))},landmark:{value:new Se},sparks:{value:Array.from({length:10},()=>new Ct(0,0,1,0))},chroma:{value:Array.from({length:10},()=>new De)}},p=Jg(t===4||t===6?-6:-2.2,t);r.lighting=d,r.mirror=p.road,Object.assign(d,dc(p.road)),r.add(p.beams),i.backdrop&&r.add(i.backdrop);let x=yS(t,d);h.push(x);let m=_S(t,d,p.water);m.visible=t!==6,m.position.x=a.minX+a.w/2,m.position.z=a.minZ+a.d/2,r.add(m),h.push(m.material),c.push(m.geometry);let{W:g,H:y,minX:_,minZ:S,data:w,road:M}=a;for(let O=0;O<y-1;O+=32)for(let X=0;X<g-1;X+=32){let Q=[],V=[],Y=[],$=Math.min(32,g-1-X),ee=Math.min(32,y-1-O);for(let Ce=0;Ce<=ee;Ce++)for(let pe=0;pe<=$;pe++){let He=X+pe+(O+Ce)*g,Oe=w[He],he=Math.min(1,Math.max(0,-Oe*.88))*(-3.64-s()*.6);if(Q.push((X+pe)*.5+_,he,(O+Ce)*.5+S),V.push(Oe,M[He]),pe<$&&Ce<ee&&Oe>-3.2){let le=pe+Ce*($+1),Ie=le+$+1;Y.push(le,Ie,le+1,le+1,Ie,Ie+1)}}if(!Y.length)continue;let te=new Dt;c.push(te),te.setAttribute("position",new $e(Q,3)),te.setAttribute("field",new $e(V,2)),te.setIndex(Y),te.computeVertexNormals(),te.computeBoundingSphere();let me=new St(te,x);me.receiveShadow=!0,r.add(me),u.push(me)}let v=new Map;function b(O,X,Q,V=1,Y=0,$=0,ee=0){let te=O+":"+$,me=v.get(te);me||(me=[],v.set(te,me));let Ce={x:X,z:Q,y:ee,s:V,a:Y,kind:O,high:["tree","tower","building","arch","ruin"].includes(O),list:me};return me.push(Ce),o.push(Ce),O==="lamp"&&l.push(Ce),Ce}for(let O of n.sites){let{x:X,z:Q,r:V,role:Y}=O,$=O.ports.some(me=>n.sites[me].x<X),ee=O.ports.some(me=>n.sites[me].z<Q),te=O.variant%2?-1:1;if(Y==="start"||Y==="seal"||Y==="boss"||ee){b("arch",X,Q-V*.61,Y==="boss"?1.32:.91,0,O.id%3);for(let me of[-1,1])b("lamp",X+me*3.93,Q-V*.55,1.02,0,1)}b(Y==="start"||Y==="boss"||Y==="vault"?"tower":"building",X+te*V*.68,Q-V*.8,1.14,-.31*te,O.id%3,-1.04),b("building",X-te*V*(t===6?1.12:.84),Q-V*(t===6?.94:.76),1.04,.37*te,(O.id+1)%3,-1.2);for(let me of[-1,1])b("tree",X+me*V*.78,Q-V*.51,1.04+s()*.45,s(),1),b("shrub",X+me*(V-2.6),Q-4,1.15,s(),me+2),b("ruin",X+me*V*.91,Q+V*.47,1,s(),me+1,-.68),b("lamp",X+me*(V-1.86),Q+2.3,.93,.42,me+2),b("rock",X+me*(V-.9),Q+4,.85,s(),0,-.15),b("tree",X+me*(V-1.37),Q+V*.67,.85+s()*.35,s(),me>0?1:3,-.7),b("fence",X+me*(V*.57),Q+8.62,1.01,-me*.29,1,-.17)}for(let O of n.edges){let{x:X,z:Q,horiz:V}=O;for(let Y of[-1,1]){b("fence",X+(V?0:3.3)*Y,Q+(V?3.3:0)*Y,1.52,V?0:Math.PI/2,1);for(let $ of[-1,1])(t<5||Y===$)&&b("lamp",X+(V?$*3.2:3.48*Y),Q+(V?3.48*Y:$*3.2),t>=5?.8:.95,0,2)}}let A=Xa(n.seed+3257*t);for(let[O,X]of n.edges.entries()){let{x:Q,z:V,horiz:Y}=X;if(O%3===1)t<5?b("arch",Q,V,.93,Y?Math.PI/2:0,O%3,-.17):t===5&&b("arch",Q+(Y?0:-7.5),V+(Y?-9.1:0),.89,Y?0:.79,O%3,-2),b("ruin",Q+(Y?-3:7),V+(Y?-7:-3),1.4,A(),O%2,-2.7);else if(O%3===0)t!==6&&b(O%2?"building":"tower",Q+(Y?2:-9),V+(Y?-9:2),1.17,.32,O%3,-3.85);else if(t!==6)for(let $=-1;$<=1;$++)b("tree",Q+(Y?$*3.6:7),V+(Y?-7:$*3.6),1+A()*.52,A(),1,-2.34);for(let $ of[-1,1])for(let ee=0;ee<(t>=5?1:3);ee++)b("detail",Q+(Y?A()*4-2:$*2.88),V+(Y?$*2.88:A()*4-2),.7+A()*.5,A()*3,ee)}let T=new Set;for(let O=0;O<13e3;O++){let X=_+s()*g*.5,Q=S+s()*y*.5,V=n.sample(X,Q),Y=Math.round(X/2.55)+","+Math.round(Q/2.55);if(!T.has(Y)){if(V<-2.6&&V>-10){if(t===6||s()<(t===5?.78:.63))continue;let $=s(),ee=$<.27?"rock":$<.91?"tree":t===1?"ruin":"building";b(ee,X,Q,.81+s()*1.05,s()*2,Math.floor(s()*5),-2.6-s()*1.22)}else if(V<.12&&V>-1.75){if(t===6&&s()<.49)continue;b("rock",X,Q,.7+s()*.65,s()*4,Math.floor(s()*3),V-.42),s()<.62&&b("shrub",X,Q,1+s()*.44,s()*4,Math.floor(s()*3),V-.14)}else if(V>=.12&&V<1.93){if(t===6&&s()<.53)continue;let $=s();b($<.36?"shrub":$<.73?"detail":$<.95?"rock":"lamp",X,Q,.54+s()*.48,s()*5,Math.floor(s()*4),-.12)}else continue;T.add(Y)}}let C=Qg(n,l,np[t],p.road);r.add(C);let I=new Ze,L=new Qt,N=new U(0,1,0),D=new U,G=new U;r.scenery=[];let z=(O,X,Q)=>{n.sample(O,X)>.15&&r.scenery.push({x:O,z:X,r:Q})};for(let O of o)if(!(O.y<-1.35))if(O.kind==="arch"){let X=3.22*O.s;for(let Q of[-1,1])z(O.x+Q*Math.cos(O.a)*X,O.z-Q*Math.sin(O.a)*X,.36*O.s+.45)}else{let X={tree:.43,lamp:.21,building:1.95,tower:2.25,ruin:.68}[O.kind];X&&z(O.x,O.z,X*O.s+.45)}let j=[m,...u];i.backdrop?.userData.reflect===!1&&j.push(i.backdrop);let B=[];for(let[O,X]of v){let[Q,V]=O.split(":"),Y=i.make(Q,+V).children[0],$=new Bn(Y.geometry,Y.material,Math.min(180,X.length));if($.castShadow=!["shrub","detail","rock"].includes(Q),$.frustumCulled=!1,$.instanceMatrix.setUsage(Ji),r.add($),B.push({mesh:$,list:X}),(Q==="detail"||Q==="shrub")&&j.push($),!Y.material.userData.instanced){Y.material.userData.instanced=!0;let ee=Y.material;if(!ee.isShaderMaterial)continue;if(!ee.vertexShader.includes("vec3 vn=normalize(normalMatrix*n);")){ee.vertexShader.includes("instanceMatrix")||(ee.vertexShader=ee.vertexShader.replace("vec4(p,1.)","instanceMatrix*vec4(p,1.)"));continue}ee.uniforms.siteLights=d.sparks,ee.uniforms.siteColors=d.chroma,ee.vertexShader=`uniform vec4 siteLights[4];uniform vec3 siteColors[4];
`+ee.vertexShader.replace("vec3 vn=normalize(normalMatrix*n);","vec3 vn=normalize(normalMatrix*(mat3(instanceMatrix)*n));").replace("gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);",`
       vec4 localInstance=instanceMatrix*vec4(p,1.);
       vec3 site=(modelMatrix*localInstance).xyz;
       vec3 bounce=vec3(0.);
       for(int j=0;j<4;j++){
         vec2 v=site.xz-siteLights[j].xy;
         float a=max(0.,1.-(dot(v,v)+.38*(site.y-1.)*(site.y-1.))*siteLights[j].z);
         bounce+=siteColors[j]*a*a*siteLights[j].w;
       }
       paint+=bounce*(.070+.29*color);
       gl_Position=projectionMatrix*modelViewMatrix*localInstance;
     `)}}function q(O,X,Q,V){let Y=0;function $(ee,te,me,Ce,pe){Y>=10||(d.sparks.value[Y].set(ee,te,1/(me*me),pe),d.chroma.value[Y++].set(Ce))}for(let ee of O.fx.slice(-8))if(["portal","ring","swing","slam","hit","nova","link","beam","mech","drop","super","lift","break","ricochet"].includes(ee.type)){if(ee.type==="beam"&&ee.end){let te=ee.end.x-ee.x,me=ee.end.z-ee.z,Ce=Math.hypot(te,me);for(let pe=2;pe<Ce&&pe<12&&Y<6;pe+=3.5)$(ee.x+te*pe/Ce,ee.z+me*pe/Ce,3,"#56faff",.25*ee.left/ee.life)}$(ee.x,ee.z,ee.r||3.65,ee.c||(["beam","link","portal"].includes(ee.type)?"#c667ff":ee.i?"#20ffff":"#ff8337"),(ee.type==="hit"?.14:.51)*ee.left/ee.life)}X.link&&$(X.link.x,X.link.z,4.7,"#be40ff",.57+.13*Math.cos(X.t*5));for(let ee of X.things)["gate","crystal","gear"].includes(ee.kind)&&Math.abs(ee.x-Q)<15&&Math.abs(ee.z-V)<12&&$(ee.x,ee.z,4.5,ee.kind==="gear"?"#ffb824":"#35cfff",.49);for(let ee of X.enemies)ee.nest&&$(ee.x,ee.z,3.6,"#ff2e8c",.41);for(let ee of l)Math.abs(ee.x-Q)<14&&Math.abs(ee.z-V)<12&&$(ee.x,ee.z,4.85,np[t][7],.44+.045*Math.sin(X.t*5+ee.z));for(;Y<10;)d.sparks.value[Y++].w=0}return r.focus=(O,X,Q,V)=>{let Y=n.nearest({x:Q,z:V});d.landmark.value.set(Y.x,Y.z),d.cameraGround.value.set(Q,V),q(O,X,Q,V),C.focus(Q,V,O.reduce?0:X.t);let $=O.width*.78,ee=O.width*.72;for(let{mesh:te,list:me}of B){let Ce=0;for(let pe of me){if(Math.abs(pe.x-Q)>$||pe.z-V<-ee||pe.z-V>ee+8||Ce>=180||t>=5&&pe.y<-1.35&&pe.z>V+3.45&&pe.high)continue;let He=pe.s;if(pe.high&&pe.z>V-5){let Oe=pe.kind==="tree"?3.25:pe.kind==="arch"?3.9:4.7;for(let ne of X.players)if(pe.z>ne.z-2&&pe.z<ne.z+11&&Math.abs(ne.x-pe.x)<Oe){let he=Math.min(1,(pe.z-ne.z+2)/2,(11-pe.z+ne.z)/3,(Oe-Math.abs(ne.x-pe.x))/1.63);He=Math.min(He,pe.s*(1-.94*he*he*(3-2*he)))}}I.compose(D.set(pe.x,pe.y,pe.z),L.setFromAxisAngle(N,pe.a),G.set(pe.s,He,pe.s)),te.setMatrixAt(Ce++,I)}te.count=Ce,te.visible=Ce>0,te.instanceMatrix.needsUpdate=!0}},r.reflect=(O,X)=>{t>=5&&i.tick(X,O),p.capture.enabled=r.reflect.enabled,p.capture(O,X,j)},r.reflect.enabled=!0,r.tick=O=>{f.value=O,t<5&&i.tick(O)},r.free=()=>{p.dispose(),C.free();for(let O of c)O.dispose();for(let O of h)O.dispose();for(let O of B)O.mesh.dispose();i.dispose()},r}var S2="#130822",At="#fffdf1",Ti="#ffe441",Or="#ff7b22",Go="#ff299d",as="#ff78ef",xf="#c339ff",Xn="#39eeff",w2="#57ffb5",bS="#ff314e",{PI:Ia,sin:Vt,cos:Mn,max:Pa,min:La,sqrt:Ho}=Math,vf=Ia*2,b2=new Map;function Fs(n,e,t,i,s,r=1){if(i<1)return;let a=b2.get(s);if(!a){a=document.createElement("canvas"),a.width=a.height=96;let l=a.getContext("2d"),c=l.createRadialGradient(48,48,0,48,48,48);c.addColorStop(0,s),c.addColorStop(.31,s+"96"),c.addColorStop(.7,s+"28"),c.addColorStop(1,s+"00"),l.fillStyle=c,l.fillRect(0,0,96,96),b2.set(s,a)}let o=n.globalAlpha;n.globalAlpha=o*r,n.drawImage(a,e-i,t-i,2*i,2*i),n.globalAlpha=o}function op(n,e,t=0){n.closePath(),t&&(n.lineWidth=t,n.strokeStyle=S2,n.stroke()),n.fillStyle=e,n.fill()}function os(n,e,t,i,s,r,a,o=0){let l=r/(Math.abs(i)+Math.abs(s)+.01),c=l*s,h=-l*i;n.beginPath(),n.moveTo(e,t),n.lineTo(e+.72*i+c,t+.72*s+h),n.lineTo(e+i,t+s),n.lineTo(e+.65*i-c,t+.65*s-h),op(n,a,o)}function Qn(n,e,t,i,s,r=0){n.beginPath();for(let a=0;a<8;a++){let o=r+Ia*a/4,l=a%2?.17*i:i;n.lineTo(e+Mn(o)*l,t+Vt(o)*l)}op(n,s)}function Zt(n,e,t,i,s,r,a=0){if(t<.3)return;let o=Math.ceil(Math.abs(s-i)*4)+4;n.beginPath();for(let l=0;l<=o;l++){let c=i+(s-i)*l/o;n.lineTo(Mn(c)*e,Vt(c)*e)}for(let l=o-1;l>=0;l--){let c=l/o,h=i+(s-i)*c,u=e-t*c*(1-c)*(1.3+5.3*c);n.lineTo(Mn(h)*u,Vt(h)*u)}op(n,r,a)}function Fr(n,e,t,i,s,r,a,o,l=1){let c=Math.hypot(i,s);c<1||r<.21||(l&&(n.save(),n.translate(e+.71*i,t+.71*s),n.rotate(Math.atan2(s,i)),n.scale(c*.58,r*5),Fs(n,0,0,1,a,.49*l),n.restore()),os(n,e,t,i,s,r,a),o&&os(n,e+.34*i,t+.34*s,i*.68,s*.68,r*.39,o))}function MS(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.kind==="spin",h=c||e.kind==="kick",u=e.kind==="cross"?-1:1,f=e.tier||0,d=Ia/2-e.a,p=e.m?Xn:e.i?"#05dbd7":Or,x=e.m?Ti:e.i?"#a5fffa":Ti,m=e.i?as:Or,g=a?.48:1-r*r,y=l*e.r*(.73+.27*g),_=l*(e.m?.55:h?.419:.277)*(.75+.25*Vt(g*Ia))*r**.38,S=d+u*(-(c?2.19:1.2)+.931*g),w=d+u*(c?2.94:h?.528:.325)+u*.85*g;o.save(),o.translate(t,i),o.scale(1,n.sin);let M=Mn(d)*y,v=Vt(d)*y;if(!a){let b=e.m?2.05:1.49;Zt(o,y+.23*_,_*b,S-.38*u,w,p+"45"),Zt(o,y*.849,_*.34,S-.85*u,w-.21*u,x),Zt(o,y+_*.44,_*.18,S+.33*u,w+.27*u,At),c&&(Zt(o,y*.91,_*.63,w-.61*u,w+2.06*u,m,1.5),Zt(o,y*.913,_*.278,w-.44*u,w+2.15*u,At));for(let A=0;A<3+f+(e.m?3:0);A++){let T=(A*.382+.17)%1,C=S+(w-S)*T,I=y+_*(A%2?-.648:.32),L=(.27+.094*(A%4))*l*r,N=Mn(C),D=Vt(C);os(o,N*I,D*I,(N*.42+D*u)*L,(D*.42-N*u)*L,_*(A%3?.071:.159),A%3?x:At),A%3===0&&Qn(o,N*(I+_*.46),D*(I+_*.46),L*.208,At,C)}if((f>0||e.m)&&(Zt(o,y*.719,_*.19,S-u*.782,w-u*.629,e.i?as:Ti),f>1&&Zt(o,y+.789*_,_*.21,S+.115*u,w+.267*u,e.i?as:Xn)),!h||e.m){let A=e.m?7:3;for(let T=0;T<A;T++){let C=(T-(A-1)*.5)*_*.487,I=M*.31-Vt(d)*C,L=v*.31+Mn(d)*C;Fr(o,I,L,M*(.632+T%2*.192),v*(.632+T%2*.192),_*(T%2?.064:.118),T%2?At:p,At,T%2?0:.8)}}if(Fs(o,M,v,_*2.1,p,.684),e.m){o.save(),o.translate(M,v),o.rotate(d),o.scale(.46,1);let A=l*(.48+.632*g);Zt(o,A,_*.48,-2.38,2.012,Xn),Zt(o,A+3,_*.218,-1.932,2.176,At),o.restore()}}Zt(o,y,_,S,w,p,Pa(1,_*.167)),Zt(o,y-.141*_,.59*_,S+.114*u,w,x),Zt(o,y-.12*_,.3*_,S+.35*u,w,At),o.restore()}function SS(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,.76),c=e.z+Mn(e.a)*3.61,h=n.Y(e.z,.76),u=n.X(e.x+Vt(e.a)*3.61,c,.76)-t,f=n.Y(c,.76)-h,d=Math.hypot(u,f),p=e.i?Xn:Or,x=e.i?as:Ti,m=a?d*.76:La(1,s*1.39+.11)*d,g=a?0:d*s*s*.73-.27*l;if(o.save(),o.translate(t,h),o.rotate(Math.atan2(f,u)),a)os(o,g,.451*l,m,0,.053*l,p),os(o,g,-.451*l,m,0,.053*l,p);else{let y=l*(.48+.113*Vt(s*Ia));o.save(),o.translate(.49*(m+g),0),o.scale((m-g)*.771,y*1.58),Fs(o,0,0,1,p,.625),o.restore();for(let _=-5;_<=5;_++){let S=_*y*.24,w=Math.abs(_),M=g-w%3*l*.24,v=(m-M)*(1-w*.072);Fr(o,M,S,v,-S*.237,y*(w%3===1?.17:.051),w%2?x:p,At,w%3===1?.89:0)}for(let _=0;_<2;_++){let S=_?-.951:1.796;o.save(),o.translate(g+.29*l,0),o.scale(.359,1),Zt(o,l*(.61+.182*s),.117*l*r,S,S+1.766,At),o.restore()}}o.restore()}function wS(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=n.X(e.end.x,e.end.z,1)-t,h=n.Y(e.end.z,1)-i,u=Math.hypot(c,h);if(u<2)return;let f=e.link?xf:Xn,d=e.link?as:"#80fff4";o.save(),o.translate(t,i),o.rotate(Math.atan2(h,c));let p=Pa(2,l*(e.ultimate?.618:e.link?.382:.321)*(.18+r*.82));if(!a){let x=o.createLinearGradient(0,-p,0,p);if(x.addColorStop(0,f+"00"),x.addColorStop(.34,f+"7e"),x.addColorStop(.5,d),x.addColorStop(.66,f+"7e"),x.addColorStop(1,f+"00"),o.fillStyle=x,o.fillRect(0,-p,u,2*p),e.ultimate)for(let g=0;g<2;g++){let y=g?1:-1;o.beginPath(),o.moveTo(0,0);for(let _=1;_<16;_++)o.lineTo(_*u/16,p*y*(.539+.284*Vt(6.7*_+13*s)+.116*Vt(10*_)));o.lineTo(u,0),o.strokeStyle=g?Xn:as,o.lineWidth=Pa(1.3,p*.081),o.stroke()}let m=La(9,Math.floor(u/(l*1.8)));for(let g=0;g<m;g++){let y=(g+.75+s)*l*1.55,_=g%2?1:-1;if(y>u)continue;let S=_*p*(.38+.207*Vt(4.1*g+s*8));os(o,y-l*.97,S,La(l*1.11,u-y),0,p*.067,g%3?At:d),g%3===0&&Qn(o,y,S,p*.32,At,.29)}}o.fillStyle=f,o.fillRect(0,-p*.273,u,p*.546),o.fillStyle=d,o.fillRect(0,-p*.174,u,p*.348),o.fillStyle=At,o.fillRect(0,-p*.104,u,p*.208),o.restore(),e.link||(Fs(o,t,i,.83*l,Xn),Qn(o,t,i,p,At))}function TS(n,e,t,i,s,r,a){let o=n.s*n.factor(e.z),l=n.ctx,c=e.c||Xn,h=o*(e.r||2)*(a?1:.264+.736*Ho(s)),u=Pa(1,o*r*.084);if(l.save(),l.translate(t,i),l.scale(1,n.sin),e.shape){let f=e.shape==="v",d=(e.r||1)*o,p=f?d:11*o,x=f?7*o:d;l.fillStyle=c+"3b",l.fillRect(-p,-x,p*2,x*2),l.strokeStyle=c,l.lineWidth=u,l.strokeRect(-p,-x,p*2,x*2)}else if(l.beginPath(),l.arc(0,0,h,0,vf),l.lineWidth=u,l.strokeStyle=c+"72",l.stroke(),!a)for(let f=0;f<5;f++){let d=vf*f/5+s*.29;Zt(l,h+u*.52,u*.88,d,d+.95,At),Zt(l,h-u*1.71,u*1.36,d+.3,d+1.27,c)}l.restore()}function AS(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.type==="lift",h=e.i?Xn:Or,u=e.i?as:Ti,f=Vt(e.a||0)<0?-1:1,d=a?.46:1-r*r*r;if(o.save(),o.translate(t,i),c){o.scale(f,1),o.translate(l*.21,-d*l*.612);let p=1.18-2.63*d,x=-.261-1.58*d,m=l*(1.059+.31*d);if(Zt(o,m,l*.392*r,p,x,h,2),Zt(o,m,l*.142*r,p-.2,x,At),!a){Zt(o,m+.18*l,l*.067*r,p+.46,x-.3,u);for(let g=0;g<7;g++){let y=.59+.23*g;Fr(o,(y-.1)*l,l*(1.052-.9*s),l*(.66-.122*g),-l*(1.486+d*.72+g%3*.258),l*r*(g%2?.093:.034),g%2?h:u,At,g%2)}}}else{Fs(o,0,0,l*1.18,h,.7*r),o.scale(1,n.sin);for(let p=0;p<(a?4:12);p++){let x=p*2.4,m=Mn(x),g=Vt(x),y=l*(.55+1.657*d);Fr(o,m*y,g*y,m*l*r*1.326,g*l*r*1.326,l*r*(p%2?.064:.167),p%3?u:h,At,a?0:.64)}if(o.scale(1,1/n.sin),!a)for(let p=-3;p<=3;p++){let x=l*(2.139+p%2*.46)*r;Fr(o,p*l*.461,-x,-p*l*.247,x,l*r*(p%2?.092:.04),h,At)}}o.restore()}function ES(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.type==="ricochet",h=e.kind==="tank",u=c?Xn:h?Go:Or,f=h?as:Ti,d=l*(c?.82:h?2.31:e.big?1.94:1.007);Fs(o,t,i,d*.768,u,.71*r);let p=e.a||0,x=Math.atan2(Mn(p)*n.sin,Vt(p));if(!a){for(let m=-4;m<=4;m++){let g=x+m*(c?.186:.741)+.069*Vt(m*6.792),y=d*Mn(g),_=d*Vt(g),S=.112+Ho(s)*.61,w=(m%3?.806:1.291)*r;Fr(o,t+y*S,i+_*S,y*w,_*w,d*r*(m%2?.024:.066),m%3?u:f,At,m%2?.55:.94)}if(h||e.big){o.save(),o.translate(t,i);let m=d*(.364+.82*Ho(s));Zt(o,m,d*.129*r,x-.21,x+2.67,u),Zt(o,m,d*.082*r,x+2.113,x+5.07,f),o.restore()}}Qn(o,t,i,d*r*.72,u,x+.53),Qn(o,t,i,d*r*.51,At,x)}function CS(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.i?as:Xn,h=e.i?Xn:Ti,u=a?.6:1-r*r*r,f=(1.096+2.8*u)*l;if(o.save(),o.translate(t,i),Fs(o,0,0,l*1.8,c,r*.753),!a){let d=s<.178;for(let p=0;p<20;p++){let x=p*2.4+s*.158,m=Mn(x),g=Vt(x),y=p%3===0?1.25:.865,_=l*(d?3.76-s*8:.61+s*4.31)*y,S=l*(d?-1.62:2.132*r)*y;Fr(o,_*m,_*g,S*m,S*g,r*l*(p%3?.038:.109),p%2?c:h,At,p%4?.1:.75)}}o.scale(1,n.sin);for(let d=0;d<4;d++){let p=d*Ia*.5+u*2.13;Zt(o,f,r*l*.148,p,p+1.158,d%2?c:h),a||(Zt(o,f*.937,r*l*.059,p+.326,p+1.661,At),Qn(o,f*Mn(p),f*Vt(p),l*r*.412,At,u))}o.restore()}function lp(n,e,t,i,s,r,a,o,l){let c=1-s;for(let h=0;h<o;h++){let u=h*2.39996+l,f=h%4,d=i*(.72+.14*f),p=Mn(u)*d,x=Vt(u)*d,m=.13+.77*Ho(s),g=(.28+.108*f)*c,y=e+p*m,_=t+x*m+.24*i*s*s;os(n,y,_,p*g,x*g,i*c*(f===1?.092:.047),f===1?a:r,f===1?1.7:0),f===0&&Qn(n,y,_,i*c*.117,At,l)}}function RS(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=e.type==="hurt";if(e.type==="heal"){if(a)return;for(let m=0;m<3;m++){let g=m*2.0944,y=t+l*.69*Mn(g),_=i+l*(.54*Vt(g)-s*1.6),S=l*.157*r;o.fillStyle=w2,o.fillRect(y-S,_-S*.32,2*S,.64*S),o.fillRect(y-S*.32,_-S,.64*S,2*S)}return}if(s>.618||e.dead)return;let u=s/.618,f=1-u,d=l*(e.crit?1.46:c?1.13:.86),p=c?bS:e.crit?Ti:Or,x=e.x*4+e.z*3;if(o.globalAlpha=f**.57,!a&&(Fs(o,t,i,d*.86,p,.84),lp(o,t,i,d,u,p,c?Go:Ti,e.crit?13:8,x),e.crit||c))for(let m=0;m<3;m++){let g=x+2.094*m,y=d*Mn(g),_=d*Vt(g);Fr(o,t+y*u,i+_*u,y*f,_*f,.075*d*f,p,At,.45)}u<.53&&(Qn(o,t,i,d*.782*f,p,x+.6),Qn(o,t,i,d*.671*f,At,x-.21))}function PS(n,e,t,i,s,r,a){let o=n.ctx,l=n.s*n.factor(e.z,1),c=l*(e.big?2.34:1.12),h=e.x-e.z;if(!a){Fs(o,t,i,c*.78,xf,.83),lp(o,t,i,c,s,as,Go,e.big?17:9,h);for(let u=0;u<7;u++){let f=h+u*2.38,d=c*Mn(f),p=c*Vt(f),x=Ho(s)*.85;os(o,t+d*x,i+p*x+c*.24*s*s,d*r*.316,p*r*.316,r*c*.139,u%2?S2:xf,1)}}if(s<.525&&(Qn(o,t,i,c*r,Go,h),Qn(o,t,i,c*.58*r,At,h+.65)),e.big&&i>n.h*.22&&i<n.h*.82){for(let f=0;f<Ra;f++)Math.abs(t-cp[f])<l*2.3&&Math.abs(i-bc[f])<l*1.6&&(i=bc[f]+l*1.72);if(i>n.h*.86)return;o.save(),o.translate(t,i),o.rotate(-.147);let u=La(37,l*.81);os(o,-1.43*u,0,2.77*u,0,.48*u,Go,3),n.text("K.O.!",0,0,u,Ti,"Title",5),o.restore()}}function IS(n,e,t,i,s,r,a,o){let l=n.ctx,c=n.s*n.factor(e.z,1),h=e.type==="link",u=e.type==="mech",f=e.type==="swap",d=e.type==="nova",p=c*(f?1.09:d?3.45:u?1.98:1.45),x=h||d?xf:u?Xn:f?Or:Go,m=u?Ti:h?Xn:as;if(Fs(l,t,i,p*.847,x,.39*a),h&&(Qn(l,t,i,c*.65*a,Xn,.24+r*.9),Qn(l,t,i,c*.426*a,At,.61-r)),!o){if((h||d||u)&&lp(l,t,i,p,r,x,m,d?19:10,1.22),u||d)for(let g=0;g<12;g++){let y=g*2.4,_=Mn(y)*p*(.322+r*.88),S=Vt(y)*p*.41;os(l,t+_,s+S-r*c*1.51,0,-p*(.59+g%4*.44)*a,a*c*.063,g%3?m:At)}l.save(),l.translate(t,i),l.scale(1,h?.91:.81);for(let g=0;g<2;g++){let y=vf*r+g*Ia,_=f&&g?Xn:g?m:x,S=p*(.647+.47*r);Zt(l,S,c*.14*a,y,y+2.78,_,1.22),Zt(l,S,c*.058*a,y+.5,y+2.78,At),Qn(l,S*Mn(y+2.63),S*Vt(y+2.63),c*.162*a,At,y)}l.restore()}}var sp=new Float32Array(34),ip=new Float32Array(34),M2=new Float32Array(34),cp=new Float32Array(2),bc=new Float32Array(2),gf=new Float32Array(2),rp=new Float32Array(48),ap=new Float32Array(48),T2=new Float32Array(48),Ra=0,Vo=0;function LS(n){let e=n.s,t=n.ctx;Ra=Vo=0;for(let i of n.current.keys())if(i.hero!=null&&Ra<2){let s=i.hp<=0,r=s?.352:i.mech?2.031:1.391,a=i.a||0,o=i.atk>0&&(i.kind==="cross"||i.kind==="jab"),l=s?-.57:o?.345:i.dodging?.354:.178*(i.move||0),c=i.z+Mn(a)*l,h=r+(i.y||0),u=n.X(i.x+Vt(a)*l,c,h),f=n.Y(c,h),d=e*n.factor(c,h)*(s?.739:i.mech?.955:o?.669:.648);cp[Ra]=u,bc[Ra]=f,gf[Ra++]=d,t.beginPath(),t.rect(0,0,n.w,n.h),t.moveTo(u+d,f),t.ellipse(u,f,d,d*1.112,0,0,vf),t.clip("evenodd")}else if(Vo<rp.length&&(i.nest||i.hp<i.max&&!i.boss&&i.kind!=="dummy")){let s=i.nest?2.9:i.kind==="brute"?2.5:1.9;rp[Vo]=n.X(i.x,i.z,s),ap[Vo]=n.Y(i.z,s),T2[Vo++]=i.nest?33:18}}function kS(n,e,t,i,s){let r=e.type==="heal",a=e.type==="hurt",o=n.s,l=n.ctx,c=r?w2:a?"#ff6c76":e.crit?Ti:e.dead?"#ffc176":At,h=La(24,Pa(15,o*.467))*(e.crit?1.34:a?1.19:1),u=n.reduce?1:1+.31*Pa(0,1-6*t),f=(r?"+":a?"\u2212":"")+e.n,d=(f.length*.255+.16)*h,p=(e.x*17+e.z*7)%1,x=n.X(e.x,e.z,2.203)+p*.3*o,m=n.Y(e.z,2.203)-h*(.64+(n.reduce?.2:1.26*Ho(t)));if(m<n.h*.138&&(m=n.Y(e.z,.44)),x<d||x>n.w-d||m>n.h*.877)return s;for(let g=0;g<Vo;g++)Math.abs(x-rp[g])<T2[g]+d&&Math.abs(m-ap[g])<h*.76+3&&(m=ap[g]-h*.76-3);for(let g=0;g<Ra;g++)Math.abs(x-cp[g])<gf[g]+d&&Math.abs(m-bc[g])<gf[g]*1.112+h*.707&&(m=bc[g]-gf[g]*1.112-h*.707);if(m<n.h*.12)return s;for(let g=0;g<s;g++)if(Math.abs(x-sp[g])<M2[g]+d&&Math.abs(m-ip[g])<h&&(m=ip[g]-h*1.057,m<n.h*.127))return s;return Math.abs(x-n.w/2)<n.w*.23&&m<n.h*(n.notice?.32:.15)?s:(sp[s]=x,ip[s]=m,M2[s]=d,l.globalAlpha=La(1,i*3.6),l.save(),l.translate(x,m),l.rotate(e.crit?-.208:a?.102:-.052),l.scale(u,u),e.crit&&(os(l,-d*1.36,h*.26,d*2.52,-h*.35,h*.44,Or,2),Qn(l,d,-h*.37,h*.24,Ti)),n.text(f,0,0,Math.round(h),c,"Title",Pa(3,h*.218)),l.restore(),s+1)}function A2(n,e){let t=n.fx,i=n.ctx,s=n.s,r=t.length;if(!r)return;i.save(),i.lineJoin="round",LS(n);let a=0,o=0;for(let l=0;l<r;l++){let c=t[l],h=c.type,u=c.left/c.life,f=1-u;if(h==="disc"||u<=0)continue;let d=h==="drop"||h==="ring"?0:h==="dodge"?.76:h==="swing"&&c.m?1.46:1,p=n.X(c.x,c.z,d),x=n.Y(c.z),m=n.Y(c.z,d);if(h!=="beam"&&(p<-s*5||p>n.w+s*5||m<-s*5||m>n.h+s*5))continue;let g=n.reduce||r>27&&l<r-21;i.globalAlpha=La(1,u*2.86),h==="beam"?wS(n,c,p,m,f,u,n.reduce):h==="swing"?MS(n,c,p,m,f,u,n.reduce):h==="ring"?TS(n,c,p,x,f,u,g):h==="dodge"?SS(n,c,p,x,f,u,g):h==="lift"||h==="drop"?AS(n,c,p,m,f,u,g):h==="break"||h==="ricochet"?ES(n,c,p,m,f,u,g):h==="super"?CS(n,c,p,m,f,u,g):h==="kill"?PS(n,c,p,m,f,u,g):h==="heal"||h==="hit"||h==="hurt"?RS(n,c,p,m,f,u,g):(h==="link"||h==="mech"||h==="nova"||h==="swap"||h==="portal")&&IS(n,c,p,m,x,f,u,g)}for(let l=r-1;l>=0&&o<sp.length;l--){let c=t[l];if(c.n!==void 0){let h=c.left/c.life;o=kS(n,c,1-h,h,o)}}for(let l=0;l<r;l++){let c=t[l];c.left-=e,c.left>0&&(t[a++]=c)}t.length=a,i.restore()}var{sin:bt,cos:kn,PI:ti}=Math,nt=[-1,1],C2=1117477,Na=1182761,zr=2365770,ls=4727129,ur=8860075,dn=16717699,Da=16744419,ka=13565748,Fi=2422783,E2=12517372,fr=16774351,ei=16732447,st=16762435,Os=13202220,hp=gs(ks.clone()),up=gs(ks.clone());for(let n of[hp,up])n.fragmentShader=`
    uniform float flash;
    varying vec3 paint;
    varying float cueMask;
    void main(){
      float hot=smoothstep(.006,.25,max(paint.r,paint.b));
      gl_FragColor=vec4(paint+vec3(.53,.043,.021)*hot*flash*cueMask,1.);
      #include <colorspace_fragment>
    }`;hp.uniforms.flash.value=.92;up.uniforms.flash.value=.29;function R2(n,e){let t=n(e,({shape:r,box:a,spike:o,band:l,sweep:c,ball:h})=>{r(zr,0,0,0,[[-.22,.131,.125],[.102,.299,.213],[.314,.065,.082]],6,.017),r(Na,0,.378,.056,[[-.206,.138,.152],[-.164,.251,.239],[-.056,.393,.344],[.101,.434,.363],[.209,.367,.321],[.296,.253,.249],[.333,.086,.092]],12,.01);for(let u of nt)c(dn,[[.037*u,.404,.384,.009,.011],[.143*u,.421,.382,.064,.034],[.237*u,.469,.342,.074,.039],[.316*u,.546,.277,.005,.006]]),c(ur,[[.047*u,.471,.417,.006,.011],[.213*u,.54,.344,.033,.024],[.381*u,.593,.203,.003,.003]]),c(ls,[[.229*u,.33,.045,.116,.125],[.417*u,.429,-.045,.116,.083],[.584*u,.538,-.162,.014,.013]]),c(dn,[[.329*u,.347,.069,.023,.029],[.433*u,.42,.038,.057,.024],[.574*u,.509,-.111,.002,.003]]),c(C2,[[0,.262,.335,.023,.013],[.129*u,.286,.326,.025,.023],[.227*u,.339,.326,.003,.003]]),h(fr,.146*u,.421,.409,.023,.046,.011,0,.39*u,0,.35*u,6),r(ur,.251*u,.527,0,[[0,.152,.125],[.148,.126,.113,.125*u,-.036],[.254,.096,.074,.137*u,-.067],[.393,.003,.003,.069*u,-.192]],8,.009),c(dn,[[.389*u,.737,-.058,.126,.117],[.396*u,.832,-.089,.077,.069],[.302*u,.951,-.202,.003,.003]]),o(fr,.103*u,.297,.347,.034,-.094,.038,-.025*u,0),c(ls,[[.125*u,.091,-.082,.092,.097],[.292*u,.191,-.197,.134,.061],[.439*u,.257,-.304,.094,.024],[.58*u,.321,-.358,.004,.004]]),o(dn,.407*u,.23,-.256,.096,-.193,.038,.149*u,.073);l(dn,0,.162,.034,.316,.043,.242,0,0,-.098,0,6)}),i=[],s=[];for(let r of nt)i.push(n(t,({shape:a,spike:o})=>{a(ls,0,0,0,[[-.39,.164,.18],[-.274,.159,.142],[.027,.107,.104]],5,.009);for(let l of nt)o(Da,.055*l,-.341,0,.049,-.179,.063,0,-.097)},.288*r,.091,0)),s.push(n(t,({shape:a})=>{a(Na,0,0,0,[[-.321,.134,.163,0,.042],[-.246,.122,.162,0,.034],[.036,.082,.071]],6)},.131*r,-.117,0));return(r,a,o,l,c,h)=>{t.position.set(0,.443+.092*o+.015*bt(r*5)-.098*c,.21*l),t.rotation.set(-.165+.11*o-.287*c+.52*l-.449*h,a*.23,.15*a);for(let u=0;u<2;u++)i[u].rotation.set(-.37+nt[u]*a*.71+.626*c-1.94*l,0,nt[u]*(.37+c*1.12)),s[u].rotation.x=-a*nt[u]*1.1+.28*c}}function DS(n,e){let t=n(e,({shape:r,band:a,box:o,ball:l,sweep:c})=>{for(let h of nt)c(ur,[[.323*h,-.241,.032,.046,.058],[.326*h,.14,.107,.107,.073],[.183*h,.329,.169,.086,.064],[.037*h,.563,.19,.002,.003]]),c(st,[[.127*h,-.299,.17,.019,.032],[.303*h,-.136,.258,.049,.044],[.367*h,.11,.212,.023,.024],[.465*h,.271,.208,.004,.004]]);r(ls,0,0,0,[[-.508,.022,.013,0,-.07],[-.139,.368,.253],[.118,.391,.269],[.464,.024,.021]],8,.018),a(st,0,0,.236,.321,.045,.307,.018,0,ti/2),l(fr,0,0,.267,.282,.263,.114,0,0,0,0,14),l(dn,0,0,.348,.172,.199,.074,0,0,0,0,12),r(Na,0,0,.407,[[-.146,.005,.006],[0,.069,.047],[.143,.006,.006]],7),l(16383231,.066,.065,.434,.032,.032,.021)}),i=n(t,({shape:r,box:a})=>{for(let o=0;o<6;o++){let l=o*ti/3,c=bt(l),h=kn(l);r(o%2?dn:st,.5*c,.5*h,-.061,[[-.117,.031,.031],[0,.152,.119],[.207,.021,.014]],4,.01,-l),a(ur,.431*c,.431*h,-.099,.256,.034,.059,0,-l)}}),s=[];for(let r of nt)s.push(n(t,({shape:a,box:o,sweep:l})=>{for(let c=0;c<2;c++){let h=(.36+c*.181)*r;l(c?Da:st,[[0,-.023,0,.069,.061],[.17*r,-.179,-.16,.048,.041],[h,-.436,-.114,.038,.029],[1.121*h,-.568,.019,.025,.02],[h,-.62,.172,.002,.002]],void 0,6),a(c?ur:ls,0,0,-.092,[[-.596,.013,.014,.171*r,-.179-c*.214],[-.256,.153,.112,r*(.133+c*.12),-.056-c*.149],[.068,.097,.069,0,-.015]],4,.016)}o(dn,.113*r,-.203,-.032,.104,.036,.023)},.33*r,0,-.034));return(r,a,o,l,c,h)=>{t.position.set(0,1.019+.114*bt(r*3)+.149*c,.24*l),t.rotation.x=-.517-.19*h+.11*a,t.scale.setScalar(1+.162*c-.16*l),i.rotation.z=.73*r+c*2.09;for(let u=0;u<2;u++)s[u].rotation.z=nt[u]*(.3+.23*bt(5*r)+.613*c)}}function NS(n,e){let t=n(e,({shape:r,box:a,spike:o,sweep:l,ball:c})=>{r(zr,0,0,-.049,[[-.179,.187,.446],[.061,.263,.641],[.231,.171,.384]],6,.015),r(Na,0,.082,.361,[[-.157,.165,.173],[-.034,.308,.342],[.158,.296,.263],[.203,.189,.146]],6,.018),c(zr,0,.014,.656,.163,.115,.166,.009),c(Na,0,.042,.784,.116,.093,.064),l(Fi,[[0,.213,.651,.023,.012],[0,.294,.492,.046,.024],[0,.381,.25,.004,.004]],[0,1,0]);for(let h of nt)o(ls,.165*h,.111,.341,.139,.357,.127,.119*h,-.274,.01),l(Fi,[[.06*h,.115,.669,.004,.004],[.163*h,.138,.616,.041,.034],[.244*h,.217,.536,.031,.031],[.387*h,.264,.381,.003,.002]]),l(ls,[[.213*h,.041,.387,.065,.102],[.292*h,.139,.261,.121,.085],[.414*h,.275,.087,.004,.004]],[1,0,0]),l(1752507,[[.162*h,.176,.376,.051,.032],[.247*h,.336,.238,.046,.032],[.269*h,.414,.173,.002,.003]]),l(ls,[[.197*h,-.096,.139,.063,.072],[.289*h,.066,.016,.099,.113],[.304*h,.163,-.26,.056,.045],[.379*h,.149,-.433,.003,.003]],[1,0,0]),o(fr,.099*h,.013,.739,.039,-.163,.049,.008*h,.011),o(1752507,.199*h,.096,.089,.081,.171,.136,.136*h,-.36);for(let h=0;h<3;h++)o(Fi,0,.145,.116-h*.18,.094,.258-h*.035,.084,0,-.292)}),i=n(t,({shape:r,sweep:a})=>{a(Fi,[[0,.187,-.217,.076,.073],[0,.387,-.386,.056,.066],[0,.496,-.571,.083,.095],[0,.639,-.722,.003,.002]],[1,0,0]),r(ls,0,0,0,[[0,.107,.107],[.124,.138,.111,0,-.25],[.326,.058,.111,0,-.42],[.485,.008,.009,0,-.561]],5,.008)},0,.044,-.437),s=[];for(let r of nt)s.push(n(t,({shape:a,band:o})=>{for(let l of nt)a(zr,l*.145,0,0,[[-.416,.106,.137,0,.061],[-.343,.092,.123,0,.045],[-.203,.062,.066,0,-.068],[.017,.101,.139]],5,.008),o(Fi,l*.145,-.327,.044,.101,.022,.128,0,0,0,0,5)},0,-.025,r*.312));return(r,a,o,l,c,h)=>{t.position.set(0,.447+.076*o+.009*bt(r*6)-.061*c+.094*l,.217*l),t.rotation.x=.165*a-.262*h+.231*c-.308*l,i.rotation.y=.323*bt(r*8);for(let u=0;u<2;u++)s[u].rotation.x=nt[u]*(a*.943-.624*c-1.118*l)}}function US(n,e){let t=n(e,({shape:r,band:a,box:o,spike:l,sweep:c})=>{r(Os,0,.331,.061,[[.08,.419,.349],[.202,.391,.313],[.281,.266,.259],[.319,.073,.119]],12,.01);for(let h of nt){c(Os,[[.056*h,.259,.415,.046,.041],[.223*h,.233,.396,.043,.039],[.366*h,.3,.231,.054,.041],[.396*h,.463,.036,.033,.014]]),c(st,[[.026*h,.438,.441,.049,.035],[.161*h,.485,.421,.044,.038],[.321*h,.639,.302,.036,.041],[.383*h,.83,.187,.002,.003]]);for(let u=0;u<3;u++)o(u===1?ei:Os,h*.138,.164-u*.054,.381-u*.018,.103,.019,.034,0,h*.264)}r(ls,0,0,0,[[-.369,.292,.28],[.206,.549,.406],[.349,.415,.298]],7,.021),r(zr,0,.259,.061,[[-.114,.326,.26],[.217,.403,.338],[.359,.246,.234]],8,.018),a(Os,0,.296,.068,.424,.072,.347,0,0,-.13),o(Na,0,.347,.381,.229,.068,.061),o(dn,0,.347,.441,.184,.031,.021),o(st,0,.403,.453,.028,.114,.026);for(let h of nt)l(st,h*.244,.469,.067,.099,.304,.14,.191*h,-.088),o(ei,.209*h,-.033,.366,.179,.038,.031,0,h*.492,0,.241*h)}),i=[],s=[];for(let r of nt)i.push(n(t,({shape:a,band:o,box:l,spike:c})=>{a(Os,0,0,0,[[-.146,.289,.313],[-.047,.336,.352],[.136,.33,.322],[.24,.23,.23],[.276,.107,.094]],10,.016),o(st,0,-.078,0,.347,.021,.358),o(C2,0,-.049,0,.347,.017,.358);for(let h=-1;h<=1;h++)l(st,.126*h,.031,.31-.038*Math.abs(h),.047,.042,.052,0,.785,h*.162),c(st,h*.102,.146,0,.081,.246-Math.abs(h)*.048,.101,h*.082,-.056);a(zr,0,-.162,0,[[-.589,.287,.292],[-.24,.308,.299],[-.156,.19,.19],[.1,.163,.179]],6,.015),o(Os,0,-.654,0,.327,.064,.321),o(ei,0,-.494,0,.318,.053,.309,0,0,0,0,6);for(let h of nt)c(st,.106*h,-.679,0,.094,-.227,.122,0,-.043),l(Os,.104*h,-.625,.217,.076,.103,.067)},.531*r,.109,0)),s.push(n(t,({shape:a,band:o})=>{a(zr,0,0,0,[[-.429,.182,.224,0,.039],[-.274,.163,.186],[.05,.154,.141]],6),o(Os,0,-.247,0,.177,.048,.196,0,0,0,0,6)},r*.216,-.25,0));return(r,a,o,l,c,h)=>{t.position.set(0,.681+.029*bt(3*r)+.043*o-.047*c,.09*l),t.rotation.set(-.082-.19*c+.336*l-.252*h,.123*a,.103*a);for(let u=0;u<2;u++)i[u].rotation.set(-.48+.371*a*nt[u]-2.446*c-1.196*l,0,nt[u]*(.189+.376*c-.201*l)),s[u].rotation.x=-.708*a*nt[u]}}function FS(n,e){n(e,({band:i,shape:s,sweep:r,box:a})=>{i(ur,0,.347,0,.531,.034,.531,0,0,0,0,16),i(Da,0,.374,0,.415,.051,.415,0,0,0,0,16),i(Na,0,.128,0,.86,.111,.86,.017),i(dn,0,.241,0,.821,.041,.821),i(zr,0,.304,0,.804,.051,.804);for(let o=0;o<6;o++){let l=o*ti/3,c=bt(l),h=kn(l);r(ur,[[c*.698,.226,h*.698,.095,.089],[c*.815,.491,h*.815,.132,.092],[c*.824,.792,h*.824,.071,.059],[c*.67,1.07,h*.67,.012,.003]],[h,0,-c]),a(dn,.804*c,.371,.804*h,.084,.084,.046,0,.785,0,l),s(ls,.589*bt(l),.176,.589*kn(l),[[0,.176,.216],[.309,.132,.157,0,.061],[.78,.007,.013,0,.239]],5,.015,0,0,l),s(st,.589*bt(l),.176,.589*kn(l),[[.384,.123,.149,0,.085],[.49,.107,.11,0,.121]],5,0,0,0,l)}});let t=n(e,({shape:i,band:s,sweep:r})=>{for(let a=0;a<6;a++){let o=bt(a*ti/3),l=kn(a*ti/3);r(fr,[[o*.022,.647,l*.022,.003,.003],[o*.237,.374,l*.237,.032,.021],[o*.342,.164,l*.342,.017,.014]],[l,0,-o]),r(ur,[[o*.338,.134,l*.338,.013,.009],[o*.413,-.142,l*.413,.051,.041],[o*.07,-.594,l*.07,.003,.002]],[l,0,-o])}i(dn,0,0,0,[[-.675,.016,.014],[-.193,.429,.429],[.168,.361,.361],[.74,.009,.009]],6,.013),s(ur,0,0,0,.483,.091,.483,0,0,.147,0,6);for(let a=0;a<3;a++){let o=a*ti*2/3;i(Da,.531*bt(o),0,.531*kn(o),[[-.213,.01,.01],[0,.134,.134],[.229,.008,.008]],4,.01)}});return(i,s,r,a,o,l)=>{t.rotation.y=i,t.position.y=1.121+.085*bt(i*3)+.125*o,t.scale.setScalar(1+.16*o-.17*l)}}function OS(n,e){let a=n(e,({shape:h,band:u,spike:f,box:d,sweep:p,ball:x})=>{for(let m of nt){for(let g=0;g<4;g++){let y=(.829-g*.086)*m,_=.55-g*.205;p(g%2?878185:708524,[[.254*m,.155,-.135,.143,.125],[y*.815,_,-.389,.197,.098],[y,_+.156,-.561,.142,.07],[y*1.29,_+.339,-.842,.005,.003]],[.1,1,.5],7,2,.01),p(st,[[.5*m,_,-.299,.013,.013],[y,_+.174,-.487,.029,.018],[y*1.26,_+.341,-.803,.003,.004]])}p(16331059,[[.327*m,.456,-.084,.104,.049],[.811*m,.437,-.367,.107,.044],[.97*m,.174,-.614,.091,.03],[1.285*m,.063,-.672,.084,.027],[1.509*m,.295,-.683,.003,.003]]),p(fr,[[.216*m,-.104,.206,.117,.062],[.453*m,-.351,.227,.11,.04],[.559*m,-.716,.38,.084,.032]],void 0,6,2,.008);for(let g=0;g<4;g++)x(st,m*(.134+g*.121),.129+.052*g,.453-.039*g,.062,.071,.059)}h(878185,0,0,0,[[-.563,.567,.43,0,-.167],[-.145,.386,.295],[.391,.621,.467],[.714,.314,.309]],8,.027),u(16331059,0,-.126,0,.476,.085,.397),u(st,0,-.121,0,.486,.029,.404),u(16331059,0,.515,0,.637,.122,.476,.014);for(let m of nt)d(st,.237*m,.279,.403,.275,.036,.05,0,.448*m,0,.278*m),f(708524,.46*m,.453,-.073,.285,.67,.289,.451*m,-.494,.013),f(16331059,.242*m,.508,-.329,.227,-.723,.164,.713*m,.38),f(708524,.38*m,-.047,0,.206,-.787,.263,.312*m,.161,.012),d(fr,.294*m,-.395,.377,.083,.207,.014,0,m*.129,0,m*.189),d(16331059,.294*m,-.395,.401,.041,.061,.015,0,.783)}),o=n(a,({shape:h,band:u,box:f,spike:d,sweep:p,ball:x})=>{for(let m of nt){p(st,[[.039*m,.016,.406,.006,.009],[.171*m,.116,.399,.029,.019],[.31*m,.203,.351,.019,.023],[.471*m,.323,.239,.005,.004]]),p(16331059,[[.12*m,-.064,.406,.004,.003],[.24*m,-.101,.337,.017,.021],[.341*m,-.103,.259,.021,.01],[.45*m,-.013,.171,.007,.009]]),p(735551,[[.36*m,.014,.037,.123,.066],[.619*m,.079,-.017,.091,.054],[.827*m,.152,-.16,.004,.005]]);for(let g=0;g<3;g++){let y=m*(.754+.128*g),_=.473+g*.041;u(st,y,_,-.082,.017,.117,.013),x(16331059,y,_-.142,-.084,.041,.053,.039,0,0,0,0,6),d(st,y,_-.146,-.083,.047,-.201,.041,0,.008)}}h(fr,0,0,0,[[-.448,.129,.164,0,.302],[-.261,.28,.23,0,.166],[.104,.497,.407],[.319,.372,.331],[.424,.119,.15]],8,.027),f(735551,0,-.357,.456,.104,.064,.041),f(16331059,0,.183,.381,.107,.109,.033,.011,.785);for(let m of nt)f(735551,m*.22,.004,.346,.164,.072,.037,0,.321*m,0,.412*m),f(708524,m*.21,.008,.395,.126,.029,.017,0,.328*m,0,.412*m),f(16331059,m*.231,-.145,.321,.066,.022,.019,0,.479*m,0,.513*m),d(708524,.371*m,.041,-.073,.183,.286,.171,.436*m,-.158,.012),h(st,0,0,0,[[.182,.123,.133,.273*m,-.025],[.509,.086,.104,.541*m,-.062],[.633,.082,.091,.927*m,-.122],[.971,.053,.056,1.149*m,-.163],[1.302,.008,.008,1.156*m,-.207]],6,.019),d(st,.535*m,.449,-.061,.087,.514,.092,.089*m,-.104,.01),d(st,.84*m,.583,-.126,.082,.604,.086,.107*m,-.132,.01),d(st,1.054*m,.829,-.136,.069,.216,.073,.297*m,-.047,.011),u(16331059,.394*m,.326,-.051,.143,.068,.126,0,-.72*m)},0,.945,.149),l=[],c=[];for(let h of nt)l.push(n(a,({shape:u,band:f,box:d})=>{u(735551,0,0,0,[[-.873,.252,.263],[-.719,.282,.254],[-.287,.226,.187],[.086,.234,.268]],7,.018),u(878185,0,0,0,[[-.26,.331,.37],[.191,.378,.352],[.291,.204,.24]],6,.018),f(st,0,-.154,0,.365,.043,.38),f(16331059,0,-.531,0,.277,.083,.261),d(fr,0,.041,.327,.11,.11,.034,0,.785);for(let p=-1;p<2;p++)d(st,p*.124,-.88,.099,.045,.157,.071,0,p*.149)},.63*h,.4,0)),c.push(n(a,({shape:u,band:f})=>{u(735551,0,0,0,[[-.91,.191,.227,0,.061],[-.636,.112,.134,0,-.064],[-.416,.139,.143,0,.054],[.045,.237,.192]],7,.014),f(st,0,-.773,.021,.179,.058,.197)},.239*h,-.329,0));return(h,u,f,d,p,x,m)=>{a.position.set(0,1.246+.026*bt(3*h)+.11*f-.153*p,.203*d),a.rotation.set(.14*f+.41*d-.13*p-.185*x,.084*u,0),o.rotation.set(-.314+.261*p-.157*d,.14*bt(h*2),.041*kn(h*4));for(let g=0;g<2;g++)l[g].rotation.set(-.31+.45*u*nt[g]-1.168*d,0,nt[g]*(.284+.137*m+1.216*p)),c[g].rotation.x=-u*nt[g]*.839+.304*p}}function zS(n,e){let r=n(e,({shape:l,band:c,box:h,spike:u,sweep:f,ball:d})=>{for(let p of nt){f(9684223,[[.106*p,.482,.301,.053,.033],[.399*p,.529,.221,.092,.076],[.562*p,.462,.094,.041,.066],[.716*p,.244,-.009,.011,.018]],void 0,8,3),f(Fi,[[.196*p,.437,.433,.031,.024],[.454*p,.448,.369,.032,.034],[.627*p,.476,.056,.006,.002]]),l(2442667,.592*p,.123,.182,[[-.4,.052,.071],[-.247,.144,.179],[.193,.183,.19],[.397,.074,.106]],10,.012);for(let x=0;x<3;x++)h(1186121,.647*p,.131-x*.089,.349,.069,.021,.024,0,p*.281);f(ka,[[.218*p,-.495,.28,.047,.036],[.351*p,-.663,.231,.045,.036],[.458*p,-.978,.21,.004,.004]])}for(let p=0;p<10;p++)d(9684223,.218*kn(p*.628),-.298+.218*bt(p*.628),.422,.039,.041,.038,0,0,0,0,6);l(2442667,0,0,0,[[-.862,.216,.237],[-.211,.574,.389],[.378,.682,.476],[.536,.411,.34]],6,.024),c(1186121,0,-.69,0,.457,.123,.391),c(Fi,0,-.838,0,.353,.06,.357),u(Fi,0,-.791,0,.232,-.54,.234,0,0),h(1186121,0,.196,.297,.538,.292,.212,.02,0,-.199);for(let p of nt)h(ka,p*.207,.184,.542,.204,.071,.038,0,.343*p,-.193),h(9684223,p*.54,.223,.192,.104,.292,.197,0,-.146*p),h(ka,p*.337,-.281,.336,.054,.154,.058,0,-.509*p);c(ka,0,-.298,.39,.182,.044,.182,.013,0,ti/2),c(E2,0,-.298,.441,.117,.031,.116,0,0,ti/2)}),a=[],o=[];for(let l of nt)a.push(n(r,({box:c,shape:h,sweep:u})=>{for(let f=0;f<3;f++){let d=-.136-f*.062,p=.24+f*.244;u(f===1?9684223:2442667,[[.124*l,p,d,.126,.091],[.412*l,p-.014,d-.053,.109,.073],[.562*l,p+.164,d-.183,.103,.052],[.673*l,p+.529,d-.266,.017,.011]],void 0,7,2,.009),u(Fi,[[.222*l,p+.043,d+.041,.016,.021],[.429*l,p+.066,d,.027,.028],[.591*l,p+.262,d-.182,.003,.003]])}c(1186121,0,.281,0,.217,.459,.179,.025);for(let f=0;f<3;f++)c(ka,0,.155+f*.175,.185,.157,.042,.036);h(2442667,0,0,0,[[.651,.297,.258],[.823,.263,.22],[1.246,.111,.123]],4,.021),c(Fi,0,1.139,0,.071,.245,.074),c(9684223,-l*.226,.624,-.054,.071,.312,.066)},.329*l,.226,-.364)),o.push(n(r,({box:c,band:h,shape:u})=>{for(let f=0;f<8;f++){let d=f*ti/4;c(9684223,.434*bt(d),-.528,.434*kn(d),.083,.141,.033,0,0,0,d),c(Fi,.42*bt(d),-.046,.42*kn(d),.063,.158,.041,0,0,0,d)}h(9684223,0,-.693,0,.421,.032,.42),h(1186121,0,-.646,0,.431,.03,.435),u(2442667,0,0,0,[[-.763,.339,.343],[-.429,.449,.433],[.272,.461,.442],[.412,.32,.307]],8,.023),h(1186121,0,-.749,0,.383,.165,.373,.018),h(9684223,0,-.284,0,.477,.089,.482),h(ka,0,-.823,0,.394,.051,.386),h(Fi,0,-.93,0,.279,.041,.268),h(E2,0,-.973,0,.153,.038,.154),c(1186121,0,.031,.388,.216,.201,.051),c(ka,0,.031,.449,.091,.091,.033,0,.785)},.899*l,-.062,0));return(l,c,h,u,f,d,p)=>{r.position.set(0,1.896+.131*bt(3.5*l)+.198*f,.216*u),r.rotation.set(-.231+.154*c-.238*d,c*.085,.057*bt(l*2));for(let x=0;x<2;x++)a[x].rotation.z=-nt[x]*(.389+.671*f+.217*p+.084*kn(l*2)),o[x].rotation.set(-.619-.741*f-1.052*u+.094*bt(l*3+x),0,nt[x]*(.198+.943*f-.21*u))}}function BS(n,e){let r=n(e,({shape:c,box:h,band:u,spike:f,sweep:d})=>{for(let p of nt){for(let x=0;x<4;x++){let m=p*(.409+x*.079);d(x%2?5386564:2693940,[[.167*p,-.132,.307,.101,.119],[m,.042+x*.144,.527,.092,.089],[m*1.31,.207+x*.142,.161,.093,.087],[m*1.47,.496+x*.181,-.182,.026,.02]],void 0,7,2,.011),d(st,[[.371*p,-.042,.553,.007,.006],[m,.081+x*.144,.604,.022,.014],[m*1.23,.149+x*.165,.29,.005,.004]])}d(ei,[[.289*p,.427,-.281,.161,.111],[.538*p,.812,-.461,.116,.116],[.693*p,1.3,-.571,.004,.006]])}for(let p=0;p<10;p++){let x=2*ti*p/10;h(Os,.325*bt(x),.041+.325*kn(x),.685,.043,.046,.038,0,-x)}c(ei,0,0,0,[[-.561,.529,.467],[.321,.89,.634],[.769,.531,.42]],8,.026),u(2693940,0,-.319,0,.699,.195,.553),u(5386564,0,.347,0,.902,.203,.648,.016),u(1576742,0,.031,.591,.372,.079,.368,.029,0,ti/2),u(ei,0,.041,.671,.293,.052,.289,0,0,ti/2),u(st,0,.041,.728,.197,.041,.196,0,0,ti/2);for(let p of nt)h(5386564,p*.061,.021,.77,.028,.289,.019,0,0,0),h(st,p*.534,.327,.467,.183,.041,.037,0,.569*p,0,.669*p),f(2693940,p*.491,.264,-.157,.341,.926,.293,.389*p,-.272,.018)}),a=n(r,({shape:c,box:h,spike:u,sweep:f})=>{for(let d of nt){f(ei,[[.174*d,.22,.044,.112,.107],[.283*d,.487,.021,.131,.139],[.225*d,.763,-.039,.073,.069],[.314*d,1.022,-.129,.002,.003]],[0,0,1],7),f(st,[[.213*d,.381,.157,.063,.047],[.293*d,.571,.132,.053,.037],[.201*d,.874,.046,.003,.003]]),f(5386564,[[.04*d,.117,.354,.018,.033],[.179*d,.169,.384,.084,.061],[.351*d,.237,.274,.069,.057],[.563*d,.48,.121,.003,.004]]);for(let p=0;p<3;p++)h(ei,d*(.059+p*.087),-.101,.352,.022,.074,.016,0,.14*d)}c(1576742,0,0,0,[[-.327,.326,.284],[.256,.427,.392],[.398,.259,.284]],7,.019),u(ei,0,.212,-.106,.342,1.029,.299,.072,-.21,.016),u(st,0,.301,.032,.213,.551,.233,-.053,-.139);for(let d of nt)u(ei,.183*d,.227,0,.173,.597,.157,.234*d,-.231),h(ei,.169*d,.043,.317,.167,.069,.039,0,.43*d,0,.32*d),h(st,.159*d,.044,.36,.106,.035,.028,0,.432*d,0,.32*d),h(5386564,.188*d,-.167,.261,.175,.11,.043,0,.187*d,0,.38*d),u(st,.279*d,-.198,.239,.079,.25,.114,.136*d,.063)},0,.764,.212),o=[],l=[];for(let c of nt)o.push(n(r,({shape:h,band:u,box:f,spike:d})=>{for(let p=0;p<8;p++){let x=p*ti/4;f(5386564,.511*bt(x),-.788,.511*kn(x),.091,.193,.032,0,0,0,x),f(st,.499*bt(x),-.857,.499*kn(x),.023,.135,.053,0,0,0,x)}h(ei,0,0,0,[[-1.233,.416,.369],[-.837,.493,.488],[-.48,.302,.294],[.122,.458,.429]],7,.021),u(2693940,0,-.919,0,.531,.127,.518),u(5386564,0,-.553,0,.417,.109,.417),h(2693940,0,0,0,[[-.279,.547,.511],[.246,.593,.578],[.394,.364,.341]],7,.022);for(let p=-1;p<=1;p++)f(5386564,p*.259,-1.221,.149,.123,.213,.267,.017),d(ei,p*.213,.237,0,.127,.458-.094*Math.abs(p),.17,.137*p,-.127);f(ei,0,.043,.521,.129,.129,.042,0,.785),f(st,0,.043,.573,.081,.081,.021,0,.785)},c*.954,.289,0)),l.push(n(r,({shape:h,band:u})=>{h(5386564,0,0,0,[[-.893,.378,.417,0,.076],[-.534,.299,.316],[-.123,.348,.369],[.048,.253,.249]],6,.019),u(ei,0,-.47,0,.336,.093,.339),u(1576742,0,-.821,.064,.403,.084,.433)},c*.421,-.36,0));return(c,h,u,f,d,p,x)=>{r.position.set(0,1.295+.041*bt(c*3)+.084*u-.137*d,.137*f),r.rotation.set(.079+.223*f-.154*p,.077*h,.051*h),a.rotation.x=-.406+.051*bt(c*3),a.scale.y=1+.211*x+.096*d;for(let m=0;m<2;m++)o[m].rotation.set(-.156+.31*h*nt[m]-.864*f-2.98*d,0,nt[m]*(.172+.251*d)),l[m].rotation.x=-.563*h*nt[m]}}function VS(n,e){let a=n(e,({shape:u,band:f,box:d,spike:p,sweep:x,ball:m})=>{for(let g of nt){for(let y=0;y<4;y++){let _=y*.102*g;x(y%2?6763944:2822737,[[.29*g,.436,.28,.152,.11],[_+.051*g,-.189,.35-y*.021,.12,.097],[_*1.48+.091*g,-.948,.23-.02*y,.099,.119],[_*1.91+.186*g,-1.513+y*.073,.24-y*.034,.004,.002]],void 0,7)}x(st,[[.137*g,.136,.514,.018,.021],[.076*g,-.418,.457,.024,.023],[.151*g,-1.142,.392,.017,.015],[.241*g,-1.408,.286,.003,.003]]);for(let y=0;y<6;y++){let _=g*(.192+y*.089),S=.147+y*.04,w=.488-y*.017;m(st,_,S,w,.049,.049,.033,0,0,0,0,6),p(y%2?12532479:dn,_,S-.043,w,.048,-.144,.031,0,.014)}x(6763944,[[.377*g,.31,.091,.184,.209],[.938*g,.561,.032,.169,.109],[1.289*g,.791,-.211,.112,.072],[1.512*g,1.139,-.407,.004,.004]],void 0,8,3,.01),x(st,[[.608*g,.418,.292,.021,.027],[.914*g,.532,.183,.034,.031],[1.233*g,.788,-.074,.039,.028],[1.502*g,1.104,-.381,.003,.004]])}u(2822737,0,0,0,[[-1.43,.736,.491,0,-.21],[-1.029,.587,.414,0,-.127],[-.396,.329,.351],[.23,.601,.457],[.516,.647,.374]],8,.027),u(525344,0,0,0,[[-1.31,.257,.061,0,.224],[-.497,.139,.065,0,.336],[.386,.33,.12,0,.356]],6),f(st,0,-.333,0,.424,.053,.401);for(let g of nt)u(525344,.391*g,0,0,[[.113,.273,.291],[.381,.479,.454,.103*g],[.618,.364,.331,.319*g],[.891,.009,.009,.922*g,-.158]],6,.014),u(6763944,.391*g,0,0,[[.281,.307,.29],[.436,.491,.459,.099*g],[.623,.359,.344,.322*g],[.891,.009,.009,.927*g,-.187]],6),d(st,.449*g,.304,.431,.427,.037,.043,0,g*.378,0,.167*g),d(6763944,.482*g,.168,.429,.494,.057,.052,0,g*.483,0,.184*g),p(12532479,.251*g,-.406,.108,.116,-1.01,.099,.319*g,.08);d(st,0,.073,.486,.184,.184,.064,.012,.785),d(dn,0,.073,.556,.122,.122,.043,0,.785),d(Da,0,.073,.608,.051,.051,.011,0,.785)}),o=n(a,({shape:u,band:f,box:d,spike:p,sweep:x,ball:m})=>{for(let g of nt)x(2822737,[[0,.382,.47,.084,.061],[.345*g,.206,.403,.093,.075],[.514*g,-.113,.306,.137,.136],[.412*g,-.421,.327,.127,.093],[.601*g,-.706,.166,.006,.003]],void 0,9,3,.009),x(12532479,[[0,.349,.466,.018,.014],[.287*g,.197,.447,.013,.021],[.436*g,-.151,.436,.017,.017],[.351*g,-.464,.364,.003,.003]]),x(dn,[[.049*g,-.079,.581,.006,.006],[.136*g,-.072,.577,.035,.021],[.218*g,-.021,.537,.042,.025],[.333*g,.081,.488,.002,.003]]),m(16383231,.187*g,-.033,.589,.027,.022,.014,0,0,0,0,6),x(st,[[.073*g,.413,.512,.041,.07],[.191*g,.532,.495,.031,.036],[.372*g,.717,.431,.054,.057],[.411*g,.995,.459,.003,.004]]);d(st,0,.501,.523,.102,.102,.037,0,.785),d(dn,0,.497,.561,.067,.067,.019,0,.785),u(6763944,0,0,0,[[-.444,.577,.491],[-.139,.579,.541],[.352,.479,.472],[.612,.316,.34,0,-.083]],8,.018),u(525344,0,0,.146,[[-.438,.314,.249],[-.235,.514,.427],[.172,.404,.386],[.444,.036,.192]],8,.019);for(let g of nt)d(dn,.19*g,-.047,.534,.114,.047,.031,0,g*.417,0,g*.362),d(Da,.181*g,-.047,.563,.053,.027,.02,0,g*.417,0,g*.362),p(2822737,.509*g,-.118,.109,.146,-.46,.173,.239*g,.031);f(Os,0,.442,-.021,.546,.097,.524,.011),f(st,0,.393,-.021,.566,.038,.546);for(let g=0;g<8;g++){let y=g*ti/4,_=bt(y),S=kn(y);p(st,_*.469,.452,S*.469,.143,g%2?.277:.433,.143,_*.151,S*.151,.01),d(dn,_*.535,.473,S*.535,.054,.053,.029,.008,.785,0,y)}},0,.895,.059),l=[],c=[],h=[];for(let u of nt){l.push(n(a,({shape:d,box:p})=>{for(let x=0;x<3;x++){let m=u*(.682+x*.277),g=-.264-x*.216;d(x===1?6763944:2822737,0,0,0,[[-1.714+x*.247,.038,.033,m+.29*u,g-.348],[-1.334+x*.261,.283,.102,m,g-.211],[-.314,.421,.191,u*.479,-.201],[.078,.321,.177,.132*u,-.129]],6,.015),p(x===1?dn:12532479,m*.95,-1.192+x*.265,g-.068,.071,.087,.059,0,.784)}},0,.287,-.131));let f=n(a,({shape:d,band:p,box:x,sweep:m})=>{for(let g=-1;g<=1;g++)m(525344,[[g*.129,-.811,.214,.049,.081],[g*.14,-1.013,.202,.049,.067],[g*.097,-1.271,.079,.011,.014]]),x(st,.141*g,-.693,.289,.057,.057,.034,0,.785);p(st,0,-.584,0,.276,.019,.277),d(2822737,0,0,0,[[-.932,.356,.342],[-.811,.331,.316],[-.416,.193,.196],[-.169,.227,.237],[.051,.27,.257]],7,.021),p(st,0,-.856,0,.374,.057,.359),p(6763944,0,-.708,0,.318,.063,.306);for(let g=-1;g<=1;g++)x(525344,g*.148,-1.041,.031,.063,.202,.087,.006,.178*g)},.681*u,.206,0);c.push(f),h.push(n(f,({shape:d,band:p})=>{d(dn,0,0,0,[[-.319,.021,.019],[0,.239,.219],[.277,.026,.027]],6,.011),p(Da,0,0,0,.242,.032,.242)},0,-1.438,0))}return(u,f,d,p,x,m,g)=>{a.position.set(0,1.766+.102*bt(u*3)+.126*x,.189*p),a.rotation.set(.057+.141*d+.246*p-.157*m,.064*bt(u*2),.05*f),o.rotation.set(-.351+.056*bt(u*2),.173*bt(u*1.6),.08*kn(u*2));for(let y=0;y<2;y++)l[y].rotation.set(.283+.129*kn(u*3+y)+.087*f,.092*nt[y],nt[y]*(.121+.46*g+.516*x+.097*bt(u*4))),c[y].rotation.set(-.451+.14*bt(u*3+y)-.818*x-1.47*p,0,nt[y]*(.524+.285*g+.543*x-.508*p),"ZYX"),h[y].rotation.y=u*3,h[y].scale.setScalar(.504+.396*g+.692*x-.281*p)}}var GS={stag:OS,volt:zS,forge:BS,king:VS,imp:R2,hound:NS,brute:US,seer:DS,nest:FS};function P2(n){let e=new ht,t=[];function i(o,l,c,h,u){let f=ot(o,"foe_"+n+"_"+t.length,l,c,h,u);return t.push(f),f}let s=(GS[n]||R2)(i,e),r=ks,a=-1/0;return e.pose=({t:o=0,run:l=0,move:c=0,attack:h=0,hit:u=0,wind:f=0,phase:d=!1}={})=>{f>.65&&(a=o),!f&&h<.25&&o>=a&&o-a<.088&&(f=1-(o-a)/.088);let p=u>.51?ac:f>.6?hp:d?up:ks;if(p!==r){r=p;for(let m=0;m<t.length;m++)t[m].material=p}let x=c*bt(l);s(o,x,Math.abs(x),Math.min(1,h*4,2.08*(1-h)),f,u,d)},e.pose(),e}var Ua=Math.PI*2,Br=Math.PI;function fp(n){let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function k2(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new fa(i);return s.colorSpace=Rn,s.anisotropy=4,s}function HS(){let n=fp(519292),e=512,t=k2(e,e,(i,s,r)=>{i.fillStyle="#557747",i.fillRect(0,0,s,r);for(let o=0;o<125;o++){let l=n()*s,c=n()*r,h=8+n()*45,u=i.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,o%2?"#96a66556":"#224f4754"),u.addColorStop(1,"#77885300"),i.fillStyle=u;for(let f of[-s,0,s])for(let d of[-r,0,r])i.save(),i.translate(f,d),i.fillRect(l-h,c-h,h*2,h*2),i.restore()}let a=["#355e44","#426c4c","#577c4c","#6e914f","#77965b","#90a86a","#adb777"];for(let o=0;o<10800;o++){let l=n()*s,c=n()*r,h=1.3+n()*5.2,u=n()*3-1.7;i.fillStyle=a[Math.floor(n()*a.length)],i.globalAlpha=.35+n()*.44,i.beginPath(),i.moveTo(l,c),i.quadraticCurveTo(l+u*.5,c-h*.62,l+u*1.3,c-h),i.lineTo(l+.7+n(),c+.11),i.fill()}i.globalAlpha=.62;for(let o=0;o<560;o++){let l=n()*s,c=n()*r;for(let h=0;h<3;h++){let u=h*Ua/3;i.beginPath(),i.ellipse(l+Math.cos(u),c+Math.sin(u),1.25,.81,u,0,Ua),i.fillStyle=o%3?"#97a56d":"#406b4c",i.fill()}}i.globalAlpha=1});return t.wrapS=t.wrapT=po,t.repeat.set(11,10),t}function WS(){return k2(1024,626,(n,e,t)=>{let i=fp(9626),s=n.createLinearGradient(0,0,e,t);s.addColorStop(0,"#547a7d"),s.addColorStop(.5,"#3b686f"),s.addColorStop(1,"#547d7c"),n.fillStyle=s,n.fillRect(0,0,e,t);for(let l=0;l<t;l+=4)n.fillStyle=l%8?"#78a19a38":"#2049513a",n.fillRect(0,l,e,1);for(let l=0;l<8e3;l++)n.fillStyle=l%3?"#cadfc317":"#2448532a",n.fillRect(i()*e,i()*t,1+i()*4,1);n.strokeStyle="#304f58",n.lineWidth=5,n.strokeRect(6,6,e-12,t-12),n.strokeStyle="#d6b389",n.lineWidth=2,n.strokeRect(23,23,e-46,t-46),n.strokeStyle="#8da9a2",n.lineWidth=1;for(let l=1;l<6;l++)n.beginPath(),n.moveTo(l*e/6,0),n.lineTo(l*e/6,t),n.stroke();for(let l=1;l<4;l++)n.beginPath(),n.moveTo(0,l*t/4),n.lineTo(e,l*t/4),n.stroke();function r(l,c,h,u=!1){n.beginPath(),l.forEach(([f,d],p)=>p?n.lineTo(f,d):n.moveTo(f,d)),u&&n.closePath(),n.strokeStyle=c,n.lineWidth=h,n.lineJoin="round",n.stroke()}let a=e*.5,o=t*.5;n.beginPath(),n.arc(a,o,94,0,Ua),n.strokeStyle="#b6c5ac",n.lineWidth=3,n.stroke(),n.beginPath(),n.arc(a,o,85,0,Ua),n.strokeStyle="#92aba6",n.lineWidth=1,n.stroke(),r([[a-63,o+27],[a-18,o-31],[a+2,o-4],[a+22,o-30],[a+63,o+27]],"#c5c9a8",5),r([[a-31,o-14],[a-18,o-31],[a-7,o-16]],"#d4ceac",8),r([[a-42,o+39],[a+40,o+39]],"#cabc96",2);for(let l of[-1,1])for(let c of[-1,1]){let h=l<0?37:e-37,u=c<0?37:t-37;r([[h,u-c*61],[h,u],[h-l*83,u]],"#e0b182",7),r([[h-l*13,u-c*75],[h-l*13,u-c*15],[h-l*99,u-c*15]],"#dfa574",2)}n.textAlign="center",n.font="bold 17px sans-serif",n.fillStyle="#d7c3a8",n.fillText("B A C K Y A R D   D O J O",a,t-39)})}function qS(n,e,t,i,s,r){let a=[];for(let o=0;o<13;o++){let l=o*Ua/13;a.push([e+Math.cos(l)*i*(.87+.11*Math.sin(o*3.24)),.014,t+Math.sin(l)*s])}for(let o=0;o<13;o++)n.tri([e,.014,t],a[(o+1)%13],a[o],r)}function XS(n,e,t,i,s){let r=[16764789,15909569,11052260,15852998,15501941][s%5];for(let a=0;a<8;a++){let o=a*2.41,l=i*(.25+.73*n.random()),c=e+Math.cos(o)*l,h=t+Math.sin(o)*l,u=n.range(.16,.43),f=[c+.055,u,h-.04];n.tri([c-.019,.028,h],[c+.025,.028,h],f,5275732),n.tri([c-.1,u*.65,h+.02],[c+.01,u*.49,h],[c-.13,u*.39,h+.047],5802836);for(let d=0;d<5;d++){let p=d*Ua/5,x=p-.63,m=p+.63;n.tri([f[0],u+.008,f[2]],[f[0]+Math.cos(m)*.074,u+.013,f[2]+Math.sin(m)*.074],[f[0]+Math.cos(x)*.074,u+.033,f[2]+Math.sin(x)*.074],r)}n.gem(f[0],u+.027,f[2],.028,.02,.027,16041064)}}function I2(n,e,t,i){for(let s=0;s<5;s++){let r=s*2.4,a=e+.51*i*Math.cos(r),o=t+.42*i*Math.sin(r);n.gem(a,.3*i,o,.6*i,.42*i,.56*i,n.pick([3960912,5211991,6459223]),.2,r,0,s%3===0);for(let l=0;l<3;l++){let c=l*2.14+r;n.gem(a+Math.cos(c)*.29*i,.58*i,o+Math.sin(c)*.29*i,.086*i,.036*i,.1*i,8628584,-.25,c)}}}function L2(n,e,t,i,s,r,a=!1){n.slab(e,t,i,s+.19,r+.21,.14,15522752,.035),n.box(e,t,i+.081,s,r,.04,a?14200181:3759472),n.box(e,t-r*.2,i+.11,s*.95,r*.48,.033,a?14925441:4353660),n.box(e-s*.17,t+r*.13,i+.143,.048,r*.71,.018,a?15783328:7839917,-.38);for(let o of[-.23,.23])n.box(e+s*o,t,i+.159,.036,r,.033,15195072);n.box(e,t+r*.095,i+.17,s,.041,.04,15589320),n.slab(e,t-r*.53-.04,i+.12,s+.36,.1,.25,15128248,.032)}function D2(n,e,t,i,s,r,a,o=4346208){for(let c of[-1,1]){n.quad([e+c*s*.5,t,i+r*.5],[e+c*s*.5,t,i-r*.5],[e,t+a,i-r*.5],[e,t+a,i+r*.5],c<0?o:4873315),n.box(e+c*s*.5,t-.075,i,.12,.16,r,14273450),n.beam(e+c*s*.5,t,i+r*.5,e,t+a,i+r*.5,.11,14273450,.11,4);for(let h=1;h<7;h++){let u=h/7,f=e+c*s*.5*(1-u);n.box(f,t+a*u+.015,i,.06,.024,r-.08,5400171)}}n.tri([e-s*.48,t,i+r*.485],[e+s*.48,t,i+r*.485],[e,t+a*.95,i+r*.485],6788250),n.box(e,t-.02,i+r*.48,s,.14,.1,14273450),n.box(e,t+a*.4,i+r*.499,.11,a*.83,.09,14273450),n.beam(e-s*.26,t+.03,i+r*.49,e,t+a*.51,i+r*.49,.061,14273450,.061,4),n.beam(e+s*.26,t+.03,i+r*.49,e,t+a*.51,i+r*.49,.061,14273450,.061,4),n.beam(e,t+a+.01,i-r*.5,e,t+a+.01,i+r*.5,.093,o,.093,6)}function YS(n){n.place(2.32,0,-10.7,-.044,()=>{n.slab(0,.23,0,8.88+.19,.46,4.7+.18,7898497,.12,10659218),n.box(0,2.32,0,8.88,3.86,4.7,5868441);for(let s=0;s<23;s++){let r=.52+s*.158;n.box(0,r,2.35+.02,8.88,.045,.071,s%4?5211026:6000538);for(let a of[-1,1])n.box(a*(8.88*.5+.013),r,0,.048,.038,4.7,4618629)}for(let s of[-1,1])n.box(s*(8.88*.5-.077),2.34,2.35+.077,.15,3.87,.1,15195589);D2(n,0,4.32,0,9.62,5.4,2.12),n.box(2.64,5.46,-.51,.72,2.04,.82,10448988),n.slab(2.64,6.52,-.51,.91,.17,1,7691863,.05);for(let s=0;s<6;s++)n.box(2.64,4.72+s*.28,-.08,.73,.022,.037,12883064);L2(n,-2.87,2.69,2.35+.086,1.68,1.39),L2(n,2.4,2.66,2.35+.086,2.21,1.42,!0),n.slab(-.52,1.7,2.35+.092,1.39,2.48,.14,14931642,.034),n.box(-.52,1.67,2.35+.174,1.16,2.24,.067,12351573),n.box(-.52,2.06,2.35+.222,.79,.77,.036,5009792);for(let s of[1.76,2.14])n.box(-.52,s,2.35+.248,.82,.038,.03,15452316);n.box(-.52,1.02,2.35+.224,.78,.41,.037,10117706),n.gem(-.12,1.53,2.35+.28,.065,.065,.051,14924918);for(let s=0;s<13;s++)n.box(-.28,.267,2.35+.16+s*.18,6.49,.132,.173,s%3===1?12028517:11173982);n.box(-.28,.14,2.35+2.41,6.61,.28,.11,9334873);for(let s=0;s<2;s++)n.slab(-.64,.088+s*.095,2.35+2.99-s*.31,2.28,.16,.47,11182218,.042,12628375);for(let s of[-1,1])n.box(-.23+s*3.02,1.71,2.35+1.48,.19,2.84,.19,15061943),n.box(-.23+s*3.02,.65,2.35+1.48,.32,.66,.31,9215892),n.beam(-.23+s*3.02,2.6,2.35+1.48,-.23+s*2.57,3.01,2.35+1.48,.082,15325369,.078,4);n.box(-.23,3.12,2.35+.84,6.72,.2,2.29,4875627,0,-.15),n.box(-.23,2.96,2.35+1.98,6.76,.17,.12,13945513);for(let s=0;s<10;s++)n.box(-3.18+s*.64,2.86,2.35+1.85,.11,.17,.39,8550239);for(let s of[-1,1]){let r=s<0?-2.72:2.26;n.slab(r,.55,2.35+1.46,1.18,.47,.52,10121811,.063);for(let a=0;a<6;a++)n.gem(r-.47+a*.19,.86,2.35+1.46,.16,.14,.19,a%3?7444067:14387346)}n.box(.35,2.13,2.35+.27,.22,.44,.16,6441280),n.box(.35,2.13,2.35+.37,.135,.31,.07,16765324)})}function jS(n){n.place(-5.58,0,-5.88,-.16,()=>{n.slab(0,.16,0,1.77,.31,1.45,8283214,.067),n.box(0,.71,0,1.64,1.02,1.36,14132326);for(let l=0;l<6;l++)n.box(-.68+l*.27,.7,.689,.019,.92,.022,12225365);D2(n,0,1.28,0,2.06,1.68,.59,4549234),n.box(0,.53,.709,.73,.62,.035,4142139),n.cyl(0,.84,.723,.365,.365,.038,4208443,16,0,0,Br/2),n.box(0,1.225,.747,.79,.155,.055,15913376);for(let l of[-1,1])n.cyl(l*.57,.116,1.08,.222,.27,.222,l<0?3900352:14243408,10),n.cyl(l*.57,.231,1.08,.167,.167,.018,6646631,10),n.box(l*.57,.14,1.33,.13,.044,.021,15851450);n.torus(1.15,.051,.69,.19,.26,13005169,12,Br/2)});let i=-9.38,s=-3.81,r=-6.99;for(let l of[i,s])n.cyl(l,1.12,r,.073,.091,2.24,9138779,6),n.gem(l,2.26,r,.111,.091,.1,12359793);let a=l=>2.12-.24*Math.sin(l*Br);for(let l=0;l<12;l++){let c=l/12,h=(l+1)/12;n.beam(i+(s-i)*c,a(c),r,i+(s-i)*h,a(h),r,.015,7236183,.014,5)}let o=[7710891,15059113,12942184,13092007,7969712];for(let l=0;l<5;l++){let c=.13+l*.18,h=i+(s-i)*c,u=a(c),f=l===2?.72:.52,d=l%2?.59:.83;for(let p=0;p<3;p++){let x=p/3,m=(p+1)/3,g=y=>[h+(y-.5)*f,u-d+.048*Math.sin(y*8+l),r+.083*Math.sin(y*6+l)+.12];n.quad([h+(x-.5)*f,u,r],[h+(m-.5)*f,u,r],g(m),g(x),o[l])}for(let p of[-1,1])n.box(h+p*f*.36,u+.027,r+.02,.037,.112,.05,13017205,p*.08)}}function ZS(n){YS(n),jS(n);for(let t of[-1,1]){for(let i=0;i<17;i++){let s=t*(5.72+i*.46),r=-7.31-.34*Math.cos(i*.35),a=1.09+.069*Math.sin(i*2.7);n.box(s,a*.5,r,.422,a,.13,i%3?11698784:10975065),n.tri([s-.211,a,r+.067],[s+.211,a,r+.067],[s,a+.105,r+.067],12620912)}for(let i=0;i<32;i++){let s=-8.35+i*.52,r=t*11.21,a=.99+.044*Math.sin(i*3);n.box(r,a*.5,s,.14,a,.48,i%4?10713949:12028262)}for(let i=0;i<7;i++)n.box(t*11.18,.62,-7.3+i*2.42,.22,1.24,.22,7956562)}let e=[[-7.92,-2.7,2.18,1.02],[-6.77,3.16,1.45,.84],[7.56,-2.37,1.85,1.22],[6.96,4.05,1.76,.91],[-3.22,-5.25,.92,.49],[4.56,-5.52,1.05,.62]];for(let t=0;t<e.length;t++){let[i,s,r,a]=e[t];qS(n,i,s,r,a,7234122);for(let o=0;o<13;o++){let l=o*Ua/13,c=i+r*.91*Math.cos(l),h=s+a*Math.sin(l);n.gem(c,.075,h,.15+.047*Math.sin(o),.095,.14,n.pick([11117451,9081726,11183240]),.09,l)}for(let o=0;o<4;o++){let l=o*2.41,c=i+r*.42*Math.cos(l),h=s+a*.42*Math.sin(l);o%2===0&&I2(n,c,h,.61),XS(n,c+.27,h+.13,.35+o%2*.1,(o+t)%5)}}for(let t=0;t<12;t++){let i=t/11,s=4.25+2.03*Math.sin(i*2.65),r=5.15-10.7*i;n.gem(s,.031,r,.56+.09*Math.sin(t),.064,.39,n.pick([10789258,9345673,10593678]),n.range(-.04,.04),t*.76),t%3===0&&n.gem(s-.43,.025,r+.16,.13,.04,.11,7440228)}for(let t=0;t<7;t++){let i=t/6,s=-4.21-i*1.05,r=1.74-i*5.64;n.gem(s,.034,r,.39,.056,.28,n.pick([9279622,10791053]),.03,t*.48)}for(let t=0;t<660;t++){let i=n.range(-10.9,10.9),s=n.range(-7.1,7.3);if(Math.abs(i)<4.16&&Math.abs(s)<2.72||Math.abs(i)<5&&n.random()<.58)continue;let r=n.range(.044,.12),a=n.pick([5999184,7969105,6326615,9218663]);for(let o=0;o<3;o++){let l=i+o*.033+.02*Math.sin(t),c=s+.027*o;n.tri([l-.019,.009,c],[l+.023,.009,c],[l+(o-1)*.054,.019+r*(.79+o*.1),c-.031],a)}}n.place(7.68,0,-5.48,-.19,()=>{n.slab(0,.76,0,1.59,.13,.72,10846047,.047);for(let t of[-1,1])for(let i of[-.25,.25])n.box(t*.62,.38,i,.094,.76,.094,9007449);for(let t of[-1,0,1])n.cyl(t*.47,.97,0,.19,.14,.31,12092259,8),I2(n,t*.47,0,.29);n.cyl(.76,.3,.65,.3,.24,.58,13212520,9);for(let t of[.21,.37,.53])n.cyl(.76,t,.65,.286,.285,.032,10254682,9);for(let t=0;t<3;t++)n.gem(.65+t*.12,.62,.65+Math.sin(t*2)*.084,.099,.099,.099,t===1?15449192:12045155)}),n.place(-7.66,0,-.61,Br*.46,()=>{for(let t of[-1,1])n.box(t*.93,.27,0,.14,.54,.46,6845290);for(let t=0;t<3;t++)n.box(0,.57,-.21+t*.19,2.33,.11,.17,12028772);n.box(-.52,.68,.015,.56,.14,.44,14394238),n.box(-.52,.78,.025,.52,.078,.4,8697528)})}function $S(n){let e=[8105166,4362639,1583182,6369341,1512237][n],t=[13555902,11060657,9994652,12943719,7362435][n];return new St(new ws(57,24,12),new wt({side:gn,depthWrite:!1,uniforms:{hi:{value:new De(e)},lo:{value:new De(t)}},vertexShader:"varying vec3 ray;void main(){ray=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform vec3 hi,lo;void main(){float h=smoothstep(-.10,.66,ray.y);vec3 sky=mix(lo,hi,h);float cloud=sin(ray.x*30.+ray.z*12.+sin(ray.z*36.)*.65)+sin(ray.x*18.-ray.z*35.);sky+=vec3(.035,.042,.048)*smoothstep(.48,1.72,cloud)*(1.-h);
    gl_FragColor=vec4(sky,1.);
    #include <colorspace_fragment>
    }`}))}function KS(n,e,t,i){let s=fp(i+14529),r=[],a=(l,c,h,u=0,f=1,d=0,p=0)=>{let x=e.make(l,d);return x.position.set(c,p,h),x.scale.setScalar(f),x.rotation.y=u,x.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)}),n.add(x),r.push(x),x};if(t===0){for(let l=0;l<20;l++){let c=-23+l*2.46,h=-17-s()*4;a("tree",c,h,s()*3,.93+s()*.67,l%2?0:2)}for(let l of[-1,1])a("tree",l*10.45,-5.29,l*.72,1.02,l<0?1:2),a("tree",l*12.52,-1.62,l*.42,1.25,0),a("tree",l*13.28,-9.55,l*.3,1.47,2),a("tree",l*9.78,3.12,l*.7,.82,l<0?2:1);return}let o=[null,[["tower",-5.7,-10,.17,.88],["building",6.6,-6.93,-.25,.81],["arch",.76,-5.6,.08,.78],["tree",-4.74,-2.69,.58,.84,1],["tree",4.49,-3.55,-.4,.93,1],["ruin",-6.38,-1.93,.44,.73]],[["tower",-4.76,-10.24,.24,.95],["building",3.66,-6.89,-.17,1,2],["arch",-.39,-4.86,.12,.72],["building",-8.49,-5.51,.4,.83,1],["ruin",6.52,-1.88,-.29,.89]],[["tower",3.28,-9.56,-.24,1.06],["building",-5.26,-6.65,.28,.99],["arch",.44,-5.71,.06,.85],["tree",6.16,-2.46,-.34,.9,1],["ruin",-6.11,-2.4,.28,.9]],[["tower",.39,-11.12,.17,1.19],["building",-6.88,-6.54,.31,1.06],["arch",.53,-4.86,.03,.9],["tree",5.39,-2.95,-.42,.92],["ruin",-4.95,-2.94,.45,.87]]][t];for(let[l,c,h,u,f,d]of o)a(l,c,h,u,f,d);for(let l of[-1,1]){for(let c=0;c<5;c++)a("tree",l*(7.9+c*1.51),-7.4-c*1.02,.41*c,.86+s()*.5,c%3);for(let c=0;c<4;c++)a("shrub",l*(3.82+c*1.56),-3.61-c*.83,s()*2,.72+s()*.21,c%3);for(let c of[-3.49,-.71])a("lamp",l*4.27,c,l*.28,.81);a("detail",l*3.23,-1.47,l*.46,.81,1)}}function JS(n,e){let t=[[],[5598068,6847873,7767427],[3557727,4214886,4740715],[5456975,7098451,6442069],[6640239,7429754,6312301]][e];for(let i=-8;i<=8;i++)for(let s=-6;s<=6;s++){let r=(s+i%2*.5)*1.55,a=i*.98;n.slab(r,-.061,a,1.524,.12,.951,t[Math.abs(i*3+s*7)%3],.043)}if(e===1)for(let i=0;i<76;i++){let s=n.range(-8,8),r=n.range(-6.5,5.3);Math.abs(s)<2.72&&n.random()<.76||n.gem(s,.012,r,.069,.014,.041,i%2?14194087:12158624,n.range(0,2),n.range(0,4))}else if(e===2)for(let i of[-1,1])for(let s=0;s<14;s++)n.box(i*2.89,.014,-6.63+s*1.03,.058,.028,.79,s%3?6993341:13206188);else if(e===3)for(let i of[-1,1])for(let s=0;s<9;s++)n.box(i*3.16,.015,-4.8+s*1.18,.23,.028,.48,12224348,0,0,-.42);else{for(let i=0;i<5;i++)n.torus(0,.015,0,1.21+i*.245,.009,12427147,24,Br/2);for(let i of[-1,1])n.box(i*3.04,.013,0,.044,.021,14.6,12228996)}}function N2(n=0,e=0,t=1){let i=new ht,s=pf(n||1,t),r=[],a=[],o=(c,h,u=!0)=>{let f=new St(c,h);return f.castShadow=u,f.receiveShadow=!0,i.add(f),r.push(c,h),f},l=$S(n);if(l.renderOrder=-5,i.add(l),r.push(l.geometry,l.material),n){o(Fo(t+198,h=>JS(h,n)),new Vn({vertexColors:!0,side:Tn}),!1);let c=o(new Pn(56,52),new Vn({color:[0,3561557,1457493,7880256,4341853][n]}),!1);c.rotation.x=-Br/2,c.position.y=-.23}else{let c=HS();a.push(c);let h=new Vn({map:c,color:14806980});h.onBeforeCompile=m=>{m.vertexShader=`varying vec3 groundPos;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPos=(modelMatrix*vec4(transformed,1.)).xyz;`),m.fragmentShader=`varying vec3 groundPos;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 w=groundPos.xz;float mist=.50+.27*sin(w.x*.52+w.y*.29)+.13*sin(w.x*1.10-w.y*.91)+.08*cos(w.y*1.69);
        diffuseColor.rgb*=mix(vec3(.61,.81,.88),vec3(1.28,1.14,.82),mist);
      `)},h.customProgramCacheKey=()=>"painted-backyard";let u=o(new Pn(64,52),h,!1);u.rotation.x=-Br/2,u.position.y=-.021;let f=o(Fo(t+441,ZS),new Vn({vertexColors:!0,side:Tn}));f.receiveShadow=!0,o(new li(7.91,.07,4.86),new Vn({color:3887449})).position.set(0,.02,0);let p=WS();a.push(p);let x=o(new Pn(7.9,4.85),new Vn({map:p}),!1);x.rotation.x=-Br/2,x.position.y=.056}return KS(i,s,n,t),i.tick=c=>s.tick(c),i.free=()=>{for(let c of r)c.dispose();for(let c of a)c.dispose();s.dispose()},i.name=["Backyard dojo","Cedarfall shrine","Monroe transit stop","Emberworks casting yard","Archive chapel"][n],i}var dr=Math.PI*2,dp=new Map,yf=new Map,pp=new Map,mp=new Map,xp={value:0},QS=gs(new wt({vertexColors:!0,vertexShader:`
    varying vec3 paint;
    attribute float finish;
    ${Kc}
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
  }`})),e5=new Li({vertexColors:!0,toneMapped:!1}),Yn=2169395,ni=14395734,zs=16768390,t5=new Set([ni,zs,16764485,11651050,15975789,15251043,14988909,14790237,11895880,16639120,14726252,14725482,14394471]);function cs(n,e){if(!yf.has(n)){let t=e();t.index?(yf.set(n,t.toNonIndexed()),t.dispose()):yf.set(n,t)}return yf.get(n)}var n5=()=>cs("cube",()=>new li),i5=()=>cs("ico",()=>new Sr(1)),s5=()=>cs("sphere",()=>new ws(1,16,10)),_f=(n,e,t=8)=>cs("cyl"+[n,e,t].join("/"),()=>new sr(n,e,1,t));function r5(n,e){if(dp.has(n))return dp.get(n);let t=[{p:[],n:[],c:[],f:[]},{p:[],n:[],c:[]}],i=new Ze,s=new Je,r=new U,a=new Qt,o=new mn,l=new U,c=new U,h=new De;function u(m,g,y,_,S,w,M,v,b=0,A=0,T=0,C=!1){let I=t[C?1:0],L=m.attributes.position,N=m.attributes.normal;i.compose(c.set(g,y,_),a.setFromEuler(o.set(b,A,T)),l.set(S,w,M)),s.getNormalMatrix(i),h.set(v);let D=t5.has(v)?.85:v===Yn?-1:.13;for(let G=0;G<L.count;G++)r.fromBufferAttribute(L,G).applyMatrix4(i),I.p.push(r.x,r.y,r.z),C||(r.fromBufferAttribute(N,G).applyNormalMatrix(s),I.n.push(r.x,r.y,r.z),I.f.push(D)),I.c.push(h.r,h.g,h.b)}e({put:u,box:(m,g,y,_,S,w,M,v=0,b=0,A=0,T=!1)=>u(n5(),m,g,y,_,S,w,M,b,A,v,T),cyl:(m,g,y,_,S,w,M,v=8,b=0,A=0,T=!1)=>u(_f(_,S,v),m,g,y,1,w,1,M,A,b,0,T),gem:(m,g,y,_,S,w,M,v=0,b=0,A=!1)=>u(i5(),m,g,y,_,S,w,M,0,b,v,A)});let x=t.map((m,g)=>{if(!m.p.length)return null;let y=new Dt;return y.setAttribute("position",new $e(m.p,3)),g||(y.setAttribute("normal",new $e(m.n,3)),y.setAttribute("finish",new $e(m.f,1))),y.setAttribute("color",new $e(m.c,3)),y.computeBoundingSphere(),y});return dp.set(n,x),x}function ii(n,e,t){r5(e,t).forEach((i,s)=>{i&&n.add(new St(i,s?e5:QS))})}var U2=()=>cs("portal-disc",()=>new Pn(2,2)),F2=`varying vec2 uv0;
  void main(){uv0=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function a5(n,e){let t=e?"gate"+n:"seal"+n;if(pp.has(t))return pp.get(t);let i=new wt({uniforms:{t:xp,tint:{value:new De(n)}},defines:e?{GATE:1}:{},vertexShader:F2,side:Tn,toneMapped:!1,fragmentShader:`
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
      }`});return pp.set(t,i),i}function Fa(n,e,t,i){mp.has(e)||mp.set(e,new wt({uniforms:{tint:{value:new De(e)}},vertexShader:F2,fragmentShader:`varying vec2 uv0;uniform vec3 tint;
      void main(){float f=max(0.,1.-dot(uv0,uv0));gl_FragColor=vec4(tint,f*f*.33);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:rr}));let s=new St(U2(),mp.get(e));s.rotation.x=-Math.PI/2,s.position.y=.066,s.scale.set(t,i,1),n.add(s)}function o5(n,e,t,i){let s=new ht;n.add(s),s.position.y=t?1.784:1.131,s.rotation.x=t?-.245:-.425;let r=t?1.224:.737,a=t?1.555:.754,o=new St(U2(),a5(e,t));o.scale.set(r,a,1),s.add(o);let l=(t?"gate":"link")+e,c=new De(e).lerp(new De(16777215),.42).getHex(),h=new ht;s.add(h),t?(ot(s,"arch-"+l,({box:u,sweep:f,band:d,ball:p})=>{for(let x of[-1,1]){let m=(g,y,_,S,w,M)=>{let v=[];for(let b=0;b<=8;b++){let A=w+b*(M-w)/8,T=y+.028*Math.sin(6*A);v.push([x*Math.cos(A)*T*r,Math.sin(A)*T*a,_,S*(b===8||b===0?.18:1),S*.794])}f(g,v,[0,0,1],7,2)};m(2564921,1.106,-.054,.163,-1.209,1.513),m(ni,1.135,.057,.057,-1.016,1.488),m(5851271,1.134,.033,.087,-.875,.39),m(e,1.015,.068,.027,-1.019,1.492),m(c,1.161,.107,.029,.172,1.204);for(let g=0;g<5;g++){let y=-.795+g*.471,_=x*r*1.109*Math.cos(y),S=a*1.109*Math.sin(y);u(ni,_,S,.058,.076,.073,.121,0,x*y+.783),u(e,_,S,.195,.04,.04,.019,0,x*y+.783)}f(6313346,[[x*.914,-1.591,.19,.271,.181],[x*1.225,-1.061,.074,.251,.183],[x*1.546,-.391,.03,.124,.128],[x*1.571,.087,-.056,.011,.012]],[0,0,1],8,3,.013),f(zs,[[x*1.027,-1.535,.366,.031,.046],[x*1.232,-1.023,.238,.054,.041],[x*1.537,-.373,.183,.017,.026],[x*1.572,.082,-.021,.004,.003]]),f(ni,[[0,1.536,.086,.091,.062],[x*.373,1.696,.075,.072,.071],[x*.826,1.727,.041,.007,.007]])}u(Yn,0,1.697,.059,.181,.181,.109,.012,.785),u(ni,0,1.697,.157,.156,.156,.087,0,.785),u(e,0,1.697,.241,.102,.102,.016,0,.785),p(c,0,1.697,.26,.032,.081,.021)}),ii(n,"foot-"+l,({cyl:u,box:f,gem:d})=>{for(let p of[-1,1])u(p*1.133,.135,.053,.347,.486,.257,Yn,7),u(p*1.133,.287,.053,.356,.371,.064,ni,7),u(p*1.133,.433,.053,.258,.312,.229,4274286,7),d(p*1.183,.635,.323,.096,.314,.088,e,-.11*p,0,!0),f(p*1.16,.366,.339,.186,.044,.119,zs)})):ot(s,"sakura-"+l,({sweep:u,ball:f})=>{for(let d=0;d<5;d++){let p=d*dr/5+Math.PI*.5,x=Math.cos(p),m=Math.sin(p);for(let g of[-1,1]){let y=(_,S,w,M)=>[x*_-g*m*S,m*_+g*x*S,w,M,M*.62];u(16721023,[y(.555,.213,-.037,.02),y(.694,.173,.009,.088),y(.828,.103,.029,.069),y(.919,.096,.038,.004)]),u(16760523,[y(.621,.191,.026,.003),y(.761,.149,.064,.021),y(.899,.107,.061,.006)])}f(16764242,x*.723,m*.723,.059,.055,.061,.055)}}),ii(h,"floating-"+l,({gem:u})=>{for(let f=0;f<(t?13:7);f++){let d=f*dr/(t?13:7),p=Math.cos(d),x=Math.sin(d),m=1.209+.069*Math.cos(13*d);if(t&&x<-.86)continue;let g=t?.071:.046;u(p*r*m,x*a*m,.04,g*.49,g*(f%3===0?1.873:1.07),g*.617,f%3?c:e,d+.427,0,!0),f%3===0&&u(p*r*m,x*a*m,.04,g*1.141,g*.43,g*.427,c,d+.427,0,!0)}}),Fa(n,e,t?2.03:1.077,t?.913:.466),i.push(u=>{let f=1+.01*Math.sin(2.256*u);o.scale.set(r*f,a*f,1),h.rotation.z=t?.105*Math.sin(u*.92):u*.36,h.position.y=.067*Math.cos(u*1.717),t||(s.position.y=1.126+.054*Math.sin(u*2.11),s.rotation.z=-.083*Math.sin(u*1.261))})}var gp=new Map;function l5(n){if(gp.has(n))return gp.get(n);let e=new wt({uniforms:{t:xp,tint:{value:new De(n)}},vertexShader:`varying vec3 n;varying vec3 p;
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
      }`});return gp.set(n,e),e}function c5(n,e,t){let i=e===6881178,s=new ht;n.add(s);let r=cs("focus",()=>{let a=[],o=[];for(let c=0;c<8;c++){let h=c*dr/8;o.push([Math.sin(h)*.398,.148,Math.cos(h)*.398])}for(let c=0;c<8;c++){let h=o[c],u=o[(c+1)%8];a.push(...h,...u,0,.618,0,...u,...h,0,-.572,0)}let l=new Dt;return l.setAttribute("position",new $e(a,3)),l.computeVertexNormals(),l});s.add(new St(r,l5(e))),ot(n,"reliquary-"+e,({shape:a,band:o,sweep:l,box:c})=>{o(Yn,0,.103,0,.612,.085,.612,.02,0,0,0,8),o(ni,0,.204,0,.577,.02,.577),a(5327220,0,0,0,[[.216,.554,.554],[.351,.444,.444],[.421,.509,.509]],10,.012),o(e,0,.436,0,.43,.031,.43),o(Yn,0,.471,0,.363,.019,.363);for(let h=0;h<5;h++){let u=h*dr/5,f=Math.sin(u),d=Math.cos(u),p=i?.759:.563;l(ni,[[f*.398,.215,d*.398,.083,.089],[f*.533,.442,d*.533,.109,.104],[f*p,.73,d*p,.019,.013]],[d,0,-f]),c(e,f*.568,.169,d*.568,.069,.073,.044,.005,.785,0,u)}}),ii(s,"jewel-"+e,({gem:a,box:o})=>{for(let l=0;l<4;l++){let c=l*dr/4;o(.383*Math.sin(c),.148,.383*Math.cos(c),.302,.026,.026,15859711,0,0,c,!0)}if(a(-.26,.308,.128,.037,.176,.035,16776938,0,0,!0),a(-.26,.308,.128,.13,.031,.028,16776938,0,0,!0),i)for(let l=0;l<3;l++){let c=l*dr/3;a(.597*Math.sin(c),0,.597*Math.cos(c),.084,.2,.081,10878944,0,0,!0)}}),i&&ot(n,"complete-crystal",({sweep:a})=>{a(Yn,[[-.238,-.02,.477,.071,.047],[-.073,-.181,.477,.093,.047],[.24,.188,.477,.074,.047]],void 0,6,1),a(12517372,[[-.238,-.02,.518,.041,.032],[-.073,-.181,.518,.044,.032],[.24,.188,.518,.038,.032]],void 0,6,1)},0,1.299,.024),t.push(a=>{s.position.y=1.264+.078*Math.sin(a*2),s.rotation.y=a*(i?.95:.64)}),Fa(n,e,1.062,.779)}function h5(n,e,t){ot(n,"relicChest"+e,({band:s,box:r,sweep:a,ball:o})=>{for(let l of[-1,1]){a(ni,[[.066*l,1.083,0,.057,.035],[.181*l,1.047,.134,.048,.041],[.313*l,.976,.287,.035,.027],[.406*l,.878,.396,.013,.012]],[0,1,0]);for(let c=0;c<6;c++){let h=c*.492;o(16764485,l*.509,.633+.453*Math.sin(h),.434*Math.cos(h),.043,.043,.041,0,0,0,0,6)}for(let c of[-1,1])r(8011573,.537*l,.129,.346*c,.116,.118,.117,.011);a(zs,[[.096*l,.655,.502,.043,.041],[.26*l,.68,.482,.038,.036],[.367*l,.744,.442,.041,.026],[.408*l,.837,.393,.007,.011]])}s(16764485,0,1.064,0,.147,.039,.147,.01),r(e,0,1.127,0,.09,.031,.09,0,0,0,.785)}),Fa(n,16761162,1.243,.81),ii(n,"chestBase"+e,({box:s,cyl:r,gem:a})=>{s(0,.14,0,1.39,.17,.81,Yn),s(0,.42,0,1.33,.5,.81,8209222),s(0,.51,.424,1.17,.24,.026,10707783);for(let o=0;o<2;o++)s(0,.32+o*.14,.444,1.27,.02,.02,9129542);for(let o of[-1,1])s(o*.31,.445,.47,.2,.03,.022,14726252,o*.46),s(o*.31,.475,.473,.16,.025,.022,14726252,-o*.46);for(let o of[-1,1]){s(o*.52,.4,0,.15,.51,.87,ni),s(o*.62,.21,.41,.22,.14,.1,zs),s(o*.42,.43,.456,.045,.38,.022,3484219);for(let l of[-.34,.34])a(o*.54,.37,l,.041,.055,.05,16639120)}}),ii(n,"chestLid"+e,({put:s,box:r,gem:a})=>{s(_f(1,1,8),0,.63,0,.44,1.37,.42,9984324,0,0,Math.PI/2);for(let o of[-1,1])s(_f(1,1,8),o*.51,.64,0,.454,.157,.434,ni,0,0,Math.PI/2),s(_f(1,1,8),o*.69,.63,0,.427,.037,.407,6373450,0,0,Math.PI/2),r(o*.51,.89,.291,.069,.19,.06,zs,0,-.39);r(0,.64,.437,1.38,.072,.047,Yn),r(0,.626,.465,1.084,.018,.016,16767861,0,0,0,!0),r(0,1.054,.014,.78,.026,.041,14394471);for(let o of[-1,1])r(o*.2,1.057,.1,.29,.023,.035,14725482,0,0,o*.58),r(o*.198,1.057,-.1,.29,.023,.035,14725482,0,0,-o*.58);r(0,.63,.495,.34,.4,.084,Yn,Math.PI/4),r(0,.63,.547,.263,.305,.06,zs,Math.PI/4),a(0,.64,.596,.095,.125,.033,e,0,0,!0)});let i=new ht;n.add(i),ii(i,"chest-glint",({gem:s})=>{s(0,0,0,.052,.182,.035,16773028,0,0,!0),s(0,0,0,.11,.038,.026,16773028,0,0,!0)}),i.position.set(-.47,1.018,.174),t.push(s=>{i.scale.setScalar(Math.pow(Math.max(0,Math.sin(s*2.1+.5)),6))})}function u5(n,e){let t=new ht;n.add(t),Fa(n,16724844,.81,.611);let i=cs("heart",()=>{let s=new da;return s.moveTo(0,-.41),s.bezierCurveTo(-.11,-.27,-.48,-.035,-.48,.19),s.bezierCurveTo(-.48,.46,-.17,.52,0,.29),s.bezierCurveTo(.17,.52,.48,.46,.48,.19),s.bezierCurveTo(.48,-.035,.11,-.27,0,-.41),new Mo(s,{depth:.14,bevelEnabled:!0,bevelSize:.044,bevelThickness:.055,bevelSegments:2,curveSegments:7})});ii(t,"heart",({put:s,gem:r})=>{s(i,0,-.006,-.095,1.11,1.1,1,Yn),s(i,0,0,.004,1,1,1,16724312),r(-.246,.278,.214,.064,.088,.029,16769723,-.67,0,!0),r(-.312,.112,.218,.024,.032,.023,16769723,-.67,0,!0),r(0,.051,.237,.188,.045,.039,16774877,0,0,!0),r(0,.051,.237,.049,.187,.039,16774877,0,0,!0),r(.443,.406,.153,.116,.031,.026,16772749,0,0,!0),r(.443,.406,.153,.026,.132,.036,16772749,0,0,!0)}),e.push(s=>{t.rotation.y=.23*Math.sin(s*1.57),t.rotation.x=-.23,t.position.y=.72+.08*Math.sin(s*2.6);let r=1+.034*Math.pow(Math.max(0,Math.sin(s*4)),4);t.scale.setScalar(r)})}function f5(n,e,t){let i=new ht;n.add(i);let s=new ht;n.add(s),ii(s,"small-paw-flares",({gem:r})=>{for(let a of[-1,1])r(a*.457,.158,a*.176,.017,.103,.023,16772477,0,0,!0),r(a*.457,.158,a*.176,.078,.021,.024,16774856,0,0,!0)}),t.push(r=>{s.position.y=.112+.085*Math.sin(4*r),s.rotation.y=r*.34}),ii(i,"track"+e,({put:r})=>{let a=()=>cs("paw-pad",()=>new ws(1,8,5));for(let[o,l,c,h,u]of[[-.105,.12,.145,.18,-.3],[.105,.12,.145,.18,.3],[0,.015,.17,.16,0],[-.27,-.082,.083,.123,-.7],[-.105,-.22,.083,.131,-.22],[.105,-.22,.083,.131,.22],[.27,-.082,.083,.123,.7]])r(a(),o,.037,l,c*1.15,.025,h*1.15,2828099,0,u),r(a(),o,.056,l,c,.026,h,e,0,u,0,!0)}),i.scale.setScalar(1.44),Fa(n,e,.73,.66),t.push(r=>{let a=1.44+.035*Math.sin(r*2.3);i.scale.set(a,1.44,a)})}function d5(n,e,t){let i=new ht;n.add(i),ii(i,"armor"+e,({put:s,box:r,cyl:a,gem:o})=>{let l=cs("cuirass",()=>{let c=new da,h=[[-.51,.29],[-.29,.35],[-.17,.24],[.17,.24],[.29,.35],[.51,.29],[.43,.1],[.32,-.03],[.31,-.24],[0,-.43],[-.31,-.24],[-.32,-.03],[-.43,.1]];c.moveTo(...h[0]);for(let u of h.slice(1))c.lineTo(...u);return c.closePath(),new Mo(c,{depth:.21,bevelEnabled:!0,bevelSize:.033,bevelThickness:.044,bevelSegments:1})});s(l,0,0,-.1,1.04,1.06,1.02,Yn),s(l,0,0,-.055,1,1,1,11895880),s(l,0,-.005,.088,.78,.77,.62,14790237);for(let c of[-1,1])o(c*.33,.12,.22,.225,.22,.13,15975789,c*.29),o(c*.47,.27,0,.25,.155,.18,15251043,c*.29),r(c*.205,.12,.301,.31,.067,.049,zs,c*.42),r(c*.143,-.185,.167,.27,.056,.04,14988909,c*.4),r(c*.223,.299,0,.13,.11,.23,8478810,c*.49);o(0,.1,.31,.112,.156,.077,e,0,0,!0),a(0,.29,-.016,.173,.23,.063,6639978,8)}),ot(i,"ornate-vault"+e,({sweep:s,box:r,ball:a})=>{for(let o of[-1,1]){for(let l=0;l<3;l++){let c=.114*l;s(l%2?16764485:ni,[[.216*o,.037+c,.149,.081,.076],[.458*o,.027+c,.223,.073,.061],[.576*o,.119+c,.114,.088,.049],[.793*o,.294+c,.012,.006,.005]]),s(l%2?11651050:16764485,[[.082*o,-.278+c,.227,.041,.039],[.228*o,-.204+c,.222,.077,.046],[.363*o,-.112+c,.129,.009,.014]])}a(11651050,.416*o,.216,.166,.043,.062,.046)}r(Yn,0,.086,.299,.147,.147,.03,.006,.785),r(e,0,.096,.333,.103,.106,.026,0,.785),r(12517372,0,.107,.364,.049,.049,.008,0,.785)}),Fa(n,16761694,1.131,.879),t.push(s=>{i.position.y=1.02+.1*Math.sin(s*1.8),i.rotation.y=.48*Math.sin(s*.9),i.rotation.x=-.43})}function p5(n,e){ii(n,"dummy-foot",({cyl:i,box:s})=>{i(0,.07,0,.46,.54,.14,7296337,8),s(0,.2,0,.73,.13,.43,9727314,0,0,.44),i(0,.44,0,.112,.142,.73,9857611)});let t=new ht;n.add(t),t.position.y=.33,ot(t,"dojo-ties",({sweep:i,band:s,ball:r})=>{i(16205347,[[.178,1.424,-.032,.038,.033],[.316,1.429,-.083,.061,.04],[.453,1.369,-.054,.039,.023],[.554,1.399,-.116,.003,.003]]);for(let a of[-1,1])s(16764016,0,.573+a*.136,0,.271,.011,.269),r(6235934,a*.096,1.333,.214,.033,.047,.017),r(14371378,a*.656,.83,.044,.158,.154,.124,.007)}),ii(t,"dummy",({cyl:i,box:s,gem:r})=>{i(0,.67,0,.255,.22,.96,12818024,10,.24);for(let a=0;a<9;a++){let o=a*dr/9;s(.234*Math.sin(o),.67,.234*Math.cos(o),.037,.84,.028,a%2?14792316:10648667,0,0,o)}for(let a of[.34,.46,.89,.99])i(0,a,0,.257,.255,.055,8544337,10,.24);for(let a of[-1,1])s(a*.368,.79,.012,.53,.142,.125,11501654,a*.19),r(a*.624,.835,.018,.18,.16,.13,12212299,-a*.27),s(a*.537,.82,.012,.07,.18,.145,15784360,a*.22);i(0,1.33,0,.212,.245,.39,12950381,9,.22),i(0,1.43,0,.233,.248,.083,11817287,9,.22),s(.229,1.38,-.038,.27,.074,.056,12804685,-.48);for(let a of[-1,1])s(a*.091,1.336,.212,.061,.041,.038,6573644,-a*.22);i(0,.69,.237,.153,.153,.043,8868426,12,0,Math.PI/2),i(0,.69,.271,.092,.092,.034,15847311,12,0,Math.PI/2),i(0,.69,.294,.037,.037,.028,10969680,10,0,Math.PI/2)}),e.push(i=>{t.rotation.z=.019*Math.sin(i*1.21)})}function m5(n,e){let t=new ht;n.add(t),ii(t,"tennis",({put:i})=>{i(s5(),0,0,0,.215,.215,.215,13033287);for(let s of[-1,1]){let r=cs("tennis-seam"+s,()=>{let a=[];for(let o=0;o<=24;o++){let l=dr*o/24,c=s*(.36+.23*Math.cos(2*l)),h=Math.sqrt(1-c*c);a.push(new U(c,h*Math.cos(l),h*Math.sin(l)).multiplyScalar(.215))}return new Vl(new Mr(a),30,.012,4,!0)});i(r,0,0,0,1,1,1,16774088)}}),e.push(i=>{t.position.y=.61+.024*Math.sin(i*1.6),t.rotation.set(.4,.21+i*.22,-.4)})}function g5(n,e,t){let s=e?16755769:6488027;ii(n,e?"padlock":"haven",({put:a,cyl:o,box:l,gem:c})=>{if(o(0,.1,0,1.09,1.23,.25,Yn,12),o(0,.25,0,1.06,1.1,.13,s,12,0,0,!0),o(0,.37,0,.98,1.12,.19,4403825,12),o(0,.47,0,.91,.94,.04,e?11938406:1342345,12,0,0,!0),!e){for(let u=0;u<7;u++){let f=Math.PI*(u/6-.5),d=.99*Math.sin(f),p=-.87*Math.cos(f);o(d,1.34,p,.046,.06,1.76,7273436,5,0,0,!0),c(d,2.19,p,.13,.15,.13,zs)}return}for(let u of[-1,1]){o(.43*u,1.87,0,.135,.135,.79,ni);for(let f=0;f<3;f++)c(.86*u,.74+f*.235,0,.22,.41,.31,f===1?ni:4403825,-u*(.92-.26*f))}let h=cs("hoop",()=>new ma(.43,.139,8,16,Math.PI));a(h,0,2.19,0,1,1,1,zs),l(0,1.31,.05,1.6,1.35,.83,Yn,0,-.42),l(0,1.34,.12,1.51,1.26,.88,ni,0,-.42),l(0,1.56,.58,1.27,1.05,.1,12985946,0,-.42),l(0,1.6,.63,.76,.76,.055,16767864,Math.PI/4,-.42,0,!0),o(0,1.77,.679,.175,.175,.13,Yn,12,0,1.15),l(0,1.55,.78,.184,.35,.107,Yn,0,-.42)}),Fa(n,s,2.9,2.7);let r=new ht;n.add(r),ii(r,e?"sparks":"wisp",({gem:a})=>{for(let o=0;o<7;o++){let l=dr*o/7;a(Math.sin(l)*1.18,1+o*.18,Math.cos(l)*1.18,.058,.116,.058,s,0,0,!0)}}),t.push(a=>{r.rotation.y=a*1.2,r.position.y=.23*Math.sin(a*3)})}function O2(n,e=4648447){let t=new ht,i=[];switch(t.name=n,n){case"padlock":case"haven":g5(t,n==="padlock",i);break;case"gate":case"link":o5(t,e,n==="gate",i);break;case"crystal":c5(t,e,i);break;case"chest":h5(t,e,i);break;case"heart":u5(t,i);break;case"paw":f5(t,e,i);break;case"gear":d5(t,e,i);break;case"dummy":p5(t,i);break;case"ball":m5(t,i);break}return t.tick=s=>{xp.value=s;for(let r of i)r(s)},t.tick(0),t}var Oa=Math.PI*2,{cos:Oi,sin:Ai}=Math,bf=class{constructor(){this.gl=new tf({canvas:document.querySelector("#scene"),antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.scene=new Ml,this.cam=new ga(-1,1,1,-1,.1,110);let e=new wo(16773081,2.64),t=new wo(10018815,.89);e.position.set(-6,10,4),t.position.set(0,4,-6),this.scene.add(new ql(16775935,9074651,1.14),e,t),this.flat=this.cam,this.lens=new Zn(22,1,.3,150),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=xa,this.sun=e,this.scene.add(e.target),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.5,far:84}),e.shadow.camera.updateProjectionMatrix(),e.shadow.mapSize.set(1536,1536),e.shadow.bias=-53e-5,e.shadow.normalBias=.025,e.shadow.radius=2.5,this.pool=new Map,this.current=new Map,this.ink=document.querySelector("#ink"),this.ctx=this.ink.getContext("2d"),this.cx=this.cz=0,this.fx=[],this.time=0,this.kick=0,this.red=0,this.width=26,this.shadowMat=new wt({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q;varying float k;
    void main(){q=position.xz;k=instanceMatrix[1].y;
     gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;varying float k;
    void main(){float r=dot(q,q);float falloff=pow(max(0.,1.-r),2.);
     gl_FragColor=vec4(.018,.009,.054,k*falloff);}`}),this.shadowGeo=new Pl(1,24),this.shadowGeo.rotateX(-Math.PI/2),this.shadows=new Bn(this.shadowGeo,this.shadowMat,192),this.shadows.frustumCulled=!1,this.shadowTransform=new Ze,this.shadows.instanceMatrix.setUsage(Ji),this.scene.add(this.shadows),this.kinetics=Xg(this.scene),this.velocity=qg(this.scene),this.resize()}paths(e){e.b&&this.sceneFor(e.b,0,e.seed,e.nav)}resize(){let e=this.w=innerWidth,t=this.h=innerHeight;this.ratio=Math.min(devicePixelRatio,1.5,1920/e),this.gl.setPixelRatio(this.ratio),this.gl.setSize(e,t,!1),this.ink.width=e*this.ratio,this.ink.height=t*this.ratio,this.ctx.setTransform(this.ratio,0,0,this.ratio,0,0)}sceneFor(e,t,i,s){this.voids&&(this.voids.visible=!1),this.level&&(this.scene.remove(this.level),this.level.free?this.level.free():this.level.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.map?.dispose(),r.material.dispose())})),this.level=s?_2(s):N2(e,t,i),this.map=s,this.scene.add(this.level),this.scene.background=new De([3700868,2629715,534358,7542842,1510709,727588,592423][e]),this.kinetics.step(null),this.velocity.begin(!0),this.fx.length=0,this.red=this.kick=0,this.cx=this.cz=0,this.width=e?21.9:18}start(){this.shadows.count=0;for(let e of this.current.values())e.used=!1}draw(e,t,i,s,r,a={},o=1,l=0,c=0){let h=t+c,u=this.current.get(e);if(u&&u.k!==h&&(this.recycle(e,u),u=null),!u){let x=this.pool.get(h);if(x||this.pool.set(h,x=[]),u=x.pop(),!u){let m=t==="gaoler"||t==="admiral"?Gg(t):t==="jet"||t==="trap"?Hg(t==="jet"):t==="preston"?zd(0):t==="yuki"?zd(1):t==="shuki"?Od(0):t==="taco"?Od(1):["wall","tank","crate"].includes(t)?$g(t):["padlock","haven","gate","link","chest","paw","dummy","crystal","gear","heart","ball"].includes(t)?O2(t,c||3272447):P2(t),g=!["gate","link","paw","jet","trap"].includes(t);m.traverse(y=>{y.isMesh&&!y.material.transparent&&(y.castShadow=!0)}),u={k:h,model:m,shadow:g}}this.current.set(e,u),this.scene.add(u.model)}let{model:f,shadow:d}=u;u.used=!0,f.position.set(i,l,s),f.rotation.y=r,f.scale.setScalar(o);let p=o*(a.boss?1.29:a.mech?1.03:t==="ball"?.16:.59);if(d&&this.shadows.count<190){let x=Math.max(e.y||0,l),m=p*(1.59+x*.19);this.shadowTransform.makeScale(m,.78/(1+x),m*.83),this.shadowTransform.setPosition(i,.042,s),this.shadows.setMatrixAt(this.shadows.count++,this.shadowTransform);let g=.045,y=0,_=0;for(let S of this.level.lighting?.sparks.value||[]){if(!S.w)continue;let w=i-S.x,M=s-S.y,v=w*w+M*M,b=S.w*(1-v*S.z);b>g&&v>.19&&(g=b,y=w/Math.sqrt(v),_=M/Math.sqrt(v))}if(g>.045){let S=m*(1.24+g);this.shadowTransform.set(_*m*.73,0,y*S,i+y*S*.66,0,Math.min(.57,g),0,.048,-y*m*.73,0,_*S,s+_*S*.66,0,0,0,1),this.shadows.setMatrixAt(this.shadows.count++,this.shadowTransform)}}return e.hero!=null&&(f.position.y+=e.y||0),f.pose?.(a),f.tick?.(a.t||0),f}recycle(e,t){this.scene.remove(t.model),this.pool.get(t.k).push(t),this.current.delete(e)}camera(e,t,i,s=.646,r=0){let a=this.w,o=this.h,l=this.s=a/i,c=this.cam=this.map?this.lens:this.flat;if(this.sin=Ai(s),this.cos=Oi(s),this.ox=a*.5-e*l,this.oy=o*.5+(r*this.cos-t*this.sin)*l,this.tx=e,this.tz=t,this.cy=r,this.sun.position.set(e-13,21,t+8),this.sun.target.position.set(e,0,t),this.map){this.depth=i*1.86,c.fov=Math.atan(o/(2*l*this.depth))*360/Math.PI,c.aspect=a/o,c.position.set(e,r+this.sin*this.depth,t+this.cos*this.depth),c.lookAt(e,r,t),c.updateProjectionMatrix();return}Object.assign(c,{left:-i/2,right:i/2,top:o*.5/l,bottom:-o*.5/l}),c.position.set(e,r+this.sin*40,t+this.cos*40),c.lookAt(e,r,t),c.updateProjectionMatrix()}end(e){this.shadows.instanceMatrix.needsUpdate=!0;for(let[t,i]of this.current)i.used||this.recycle(t,i);this.voids&&this.voids.tick(e),this.level.tick(e),F1(this.level.lighting),this.level.reflect?.(this,e),this.gl.render(this.scene,this.cam),this.ctx.clearRect(0,0,this.w,this.h)}step(e,t){this.start();let i=e.t,s=e.players,r=s[0],a=s[1]||r,o=Math.max(Math.abs(r.x-a.x)+7,(Math.abs(r.z-a.z)*.75+6.4)*this.w/this.h),l=e.b?Math.max(e.boss&&e.prisons?25.3:e.boss?23.8:e.duo?21.9:19.7,(e.duo?12.25:11.2)*this.w/this.h,o):Math.max(17,10*this.w/this.h,o),c=this.reduce?1:1-Math.exp(-t*7.2);this.width+=(l-this.width)*c;let h=(r.x+a.x)/2,u=(r.z+a.z)/2,f=h*(e.b?1:.7),d=u*(e.b?1:.7)-(e.b?1.02:.65);(Math.hypot(this.cx-f,this.cz-d)>9||!t)&&(c=1),this.cx+=(f-this.cx)*c,this.cz+=(d-this.cz)*c,this.kick=Math.max(0,this.kick-t*1.65),this.red=Math.max(0,this.red-t*2.5);let p=this.reduce?0:this.kick;this.camera(this.cx+p*Ai(i*170),this.cz+p*Oi(i*209),this.width,e.b?.66:.61),this.level.focus?.(this,e,this.cx,this.cz),e.b&&this.kinetics.step(e,t,this.cx,this.cz,this.reduce);for(let x of e.plates)Math.abs(x.x-h)<14&&Math.abs(x.z-u)<12&&this.draw(x,e.b===6?"jet":"trap",x.x,x.z,0,{t:this.reduce?0:i,cool:x.cool,pulse:x.pulse});if(!e.b){for(let x=0;x<2;x++)this.draw("dog"+x,x?"taco":"shuki",x?3.4:-3.4,2+Ai(i*3+x)*.3,x?-.85:.85,{t:i,run:i*10,move:.32});e.duo||this.draw("bench",r.hero?"preston":"yuki",3.2,-2.4,-.55,{t:i,kind:"kick",attack:i*.65%1}),this.draw("ball","ball",-2.68,2.45,0,{t:i},1,Math.abs(Ai(i*3))*.5)}this.velocity.begin(this.reduce||t===0);for(let x of s){let m=this.draw(x,x.hero?"yuki":"preston",x.x,x.z,x.a,{t:i,move:x.move,run:x.run,attack:x.atk?1-x.atk/x.length:0,kind:x.kind,dodge:x.dodging/.19,hit:x.hit/.26,cast:x.cast/.36,power:e.power,armor:e.armor,mech:x.mech>0,down:x.hp<=0});this.reduce||this.velocity.sample(m,x,i)}for(let x of e.enemies)this.draw(x,x.lock?"padlock":x.kind,x.x,x.z,x.lock?0:x.a,{t:i,boss:x.boss,hit:x.hit/.16,move:x.move,run:x.run,phase:x.phase,wind:x.wind?1-x.wind/x.duration:0,attack:x.atk?1-x.atk/.32:0},x.spawn?Math.min(1,(.57-x.spawn)*4):1,x.y||0);for(let x of e.blocks)x.hp>0&&Math.abs(x.x-h)<21&&Math.abs(x.z-u)<22&&this.draw(x,x.kind,x.x,x.z,x.horiz?Math.PI/2:0,{t:i},1);for(let x of e.things)!x.gone&&Math.abs(x.x-h)<20&&Math.abs(x.z-u)<20&&this.draw(x,x.kind==="cache"?"chest":x.kind,x.x,x.z,0,{t:i},1,0,x.kind==="gate"?x.secret||x.trail?16764737:x.route||e.r===2?16533723:2353919:x.lit?6881178:x.kind==="paw"?16768337:6286063);if(e.prisons&&e.boss)for(let x=0;x<2;x++){let m=e.prisons[x],g=m.x+(x?-1.55:1.55),y=m.z-4.25,_=m.hp>0;_&&this.draw("haven"+x,"haven",g,y,0,{t:i},1.17),this.draw("hostage"+x,x?"taco":"shuki",g,y,x?-.33:.29,{t:i,run:i*7,move:_?.22:.45},1.15,_?.57:.08+.32*Math.abs(Ai(5*i+x)))}e.link&&this.draw("link","link",e.link.x,e.link.z,0,{t:i},1,0,14175487),this.end(i),this.overlay(e,t)}factor(e,t=0){return this.map?this.depth/(this.depth-this.cos*(e-this.tz)-this.sin*(t-this.cy)):1}X(e,t=this.tz,i=0){return this.w*.5+(e-this.tx)*this.s*this.factor(t,i)}Y(e,t=0){return this.h*.5+((e-this.tz)*this.sin-(t-this.cy)*this.cos)*this.s*this.factor(e,t)}ellipse(e,t,i,s=2,r="",a=1){let o=this.ctx;t*=this.factor(e.z),o.beginPath(),o.ellipse(this.X(e.x,e.z),this.Y(e.z),t*this.s,t*this.s*this.sin,0,-Math.PI/2,-Math.PI/2+a*Oa),r&&(o.fillStyle=r,o.fill()),o.strokeStyle=i,o.lineWidth=s,o.stroke()}line(e,t,i,s,r,a){let o=this.ctx;o.beginPath(),o.moveTo(e,t),o.lineTo(i,s),o.lineWidth=a,o.strokeStyle=r,o.stroke()}text(e,t,i,s,r="#fff",a="Title",o=4){let l=this.ctx;l.font=s+"px "+a,l.textAlign="center",l.textBaseline="middle",l.strokeStyle="#100d24",l.lineJoin="round",l.lineWidth=o,l.strokeText(e,t,i),l.fillStyle=r,l.fillText(e,t,i)}signal(e,t){this.map&&this.kinetics.signal(e,t,this.reduce),e==="hurt"&&(this.red=.59),["hit","link","kill","hurt","mech","nova","slam","super","drop","break","ricochet"].includes(e)&&(this.kick=Math.max(this.kick,e==="hit"?.052:e==="kill"?.095:.16));let i={disc:.27,hit:.56,hurt:.72,kill:.48,heal:.8,lift:.34,drop:.39,super:.72,ricochet:.25,break:.38,swing:t.m?.27:.21,ring:.33,beam:t.ultimate?.52:.33,dodge:.26,portal:.4,swap:.36,mech:.45,nova:.5,link:.55}[e];i&&(this.fx.length>110&&this.fx.shift(),this.fx.push({...t,type:e,life:i,left:i}))}overlay(e,t){let i=this.ctx,s=this.s,r=(o,l,c)=>{i.fillStyle=c,i.beginPath();for(let h=0;h<12;h++){let u=h*Oa/12;for(let f=-1;f<=1;f++){let d=l*(f?1:.81),p=o.z+Oi(u+f*.14)*d,x=o.x+Ai(u+f*.14)*d;i[f===-1?"moveTo":"lineTo"](this.X(x,p),this.Y(p))}}i.fill()};for(let o of e.enemies){if((o.resist>0||o.sealed)&&this.ellipse(o,1.68,"#c7efff",3,"#d797ff11",o.sealed?1:o.resist/2.55),o.spawn&&(r(o,o.rad+o.spawn,"#ff4167"),this.ellipse(o,o.rad+o.spawn,"#ff606e",2,"#e0244033")),o.wind&&!o.gold){let l=1-o.wind/o.duration;if(o.attack==="smash"){let c=o.radius||2;r(o,c,"#ff495a"),this.ellipse(o,c,"#ff4657",3,"#ff2c4029"),this.ellipse(o,c*l,"#ffecb6",1.5,"#ff294029")}else if(o.attack==="rush"||o.attack==="bolt"){let c=o.a,h=o.attack==="rush"?o.distance:11,u=this.X(o.x,o.z),f=this.Y(o.z),d=this.X(o.x+Ai(c)*h,o.z+Oi(c)*h),p=this.Y(o.z+Oi(c)*h);this.line(u,f,d,p,"#ff2d4855",s*(o.attack==="rush"?o.rad*1.67:.28)),this.line(u,f,u+(d-u)*l,f+(p-f)*l,"#ffeb99",2)}o.wind<.32&&this.text("!",this.X(o.x,o.z)+s*.35,this.Y(o.z,o.boss?4.2:2),25,"#ffde34")}if(!o.lock&&(o.hp<o.max&&!o.boss&&o.kind!=="dummy"||o.nest)){let l=this.X(o.x,o.z),c=this.Y(o.z,(o.y||0)+(o.nest?2.9:o.kind==="brute"?2.5:1.9)),h=o.nest?64:34;i.fillStyle="#140c25",i.fillRect(l-h/2-2,c-2,h+4,7),i.fillStyle=o.nest?"#ff8dea":"#ff5170",i.fillRect(l-h/2,c,h*o.hp/o.max,3)}}if(e.prisons&&e.boss){for(let[o,l]of e.prisons.entries())if(l.hp>0){this.ellipse(l,1.41,"#ffce49",3,"#ffc01a11");let c=this.X(l.x,l.z),h=this.Y(l.z),u=Math.min(this.h*.88,h+s*1.04),f=En(s*1.8,52,98);if(h>this.h*.905)continue;i.fillStyle="#140c25",i.fillRect(c-f/2-2,u-2,f+4,9),i.fillStyle="#ffbf43",i.fillRect(c-f/2,u,f*l.hp/l.max,5),this.text("LOCK "+(o+1),c,u+18,En(s*.42,14,22),"#ffdd5c")}}for(let o of e.players)this.ellipse(o,o.mech?1:.67,"#12082488",2.8),this.ellipse(o,o.mech?1:.67,Zc[o.hero]+"c9",1.65,"",o.hp?1-o.dash/.73:o.revive/1.4),o.hp<=0&&this.text("RESCUE",this.X(o.x,o.z),this.Y(o.z,1.65),18,"#ffe94b");for(let o of e.things)if(!o.gone&&Math.abs(o.x-this.cx)<15&&Math.abs(o.z-this.cz)<14&&(o.label||["gear","chest","crystal","cache"].includes(o.kind))){o.fill>0&&this.ellipse(o,1.42,"#ffee9c",5,"",Math.min(1,o.fill/.42));let l=o.label||(o.kind==="crystal"?o.lit?"Charged":e.link?.anchor===o?"Fire laser":"Portal here":o.kind==="gear"?"Armor":"Open"),c=this.Y(o.z,o.label?3.9:2.5);e.players.some(h=>Math.abs(h.x-o.x)<1.65&&Math.abs(this.Y(h.z,1.25)-c)<s*1.1)&&(c=this.Y(o.z)+s*.56),this.text(l,this.X(o.x,o.z),c,Math.round(En(s*.47,14,24)),o.lit?"#99ffaf":"#fff1ab")}for(let o of e.shots){let l=this.X(o.x,o.z),c=this.Y(o.z,.78),h=this.reduce?.38:Math.min(1.24,.112*o.speed),u=o.z-Oi(o.a)*h,f=this.X(o.x-Ai(o.a)*h,u,.78),d=this.Y(u,.78);if(!this.reduce){let p=i.createLinearGradient(l,c,f,d);p.addColorStop(0,"#ff805ccc"),p.addColorStop(1,"#ff316200"),this.line(l,c,f,d,p,s*.25)}this.line(l,c,f,d,"#ff4666",4),i.fillStyle="#fff7af",i.strokeStyle="#ff1653",i.lineWidth=4,i.beginPath(),i.arc(l,c,s*.154,0,Oa),i.fill(),i.stroke()}if(i.save(),e.boss&&e.prisons)for(let[o,l]of e.prisons.entries()){let c=l.x+(o?-1.55:1.55),h=l.z-4.25;for(let[u,f,d]of[[c,h,1.16],[l.x,l.z,l.hp>0?1.06:0]])d&&(i.beginPath(),i.rect(0,0,this.w,this.h),i.moveTo(this.X(u,f,1.27)+s*d,this.Y(f,1.27)),i.ellipse(this.X(u,f,1.27),this.Y(f,1.27),s*d,s*d*1.13,0,0,Oa),i.clip("evenodd"))}for(let o of e.zones)if(!o.friendly)if(o.shape){let l=o.shape==="v",c=l?o.r:11,h=l?7:o.r;i.beginPath();for(let[u,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.lineTo(this.X(o.x+c*u,o.z+h*f),this.Y(o.z+h*f));i.closePath(),i.fillStyle="#ff244450",i.fill(),i.strokeStyle=o.delay<.28?"#ffdf66":"#ff416a",i.lineWidth=3,i.stroke()}else r(o,o.r,"#ff4056"),this.ellipse(o,o.r,"#ff374e",3,"#ff425438"),this.ellipse(o,o.r*(1-o.delay/o.max),"#ffe597",2);i.restore();for(let o of e.things)o.track&&Math.abs(o.z-this.cz)<15&&Math.abs(o.x-this.cx)<15&&(this.ellipse(o,1.95,"#ffdc3b",2,"#e999311a"),this.ellipse(o,1.95,"white",5,"",Math.min(1,o.charge/1.35)));for(let o of this.fx)if(o.type==="disc"){let l=1-o.left/o.life,c=this.X(o.x+(o.end.x-o.x)*l),h=this.Y(o.z+(o.end.z-o.z)*l,1+Ai(l*Math.PI));i.beginPath(),i.ellipse(c,h,s*.39,s*.22,-.34,0,Oa),i.strokeStyle="#ff8722",i.lineWidth=7,i.stroke(),i.lineWidth=3,i.strokeStyle="#fff695",i.stroke()}if(this.red&&!this.reduce){let o=i.createRadialGradient(this.w/2,this.h/2,this.h*.32,this.w/2,this.h/2,this.w*.56);o.addColorStop(0,"#ff124000"),o.addColorStop(1,"#ff184c"),i.globalAlpha=this.red,i.fillStyle=o,i.fillRect(0,0,this.w,this.h),i.globalAlpha=1}A2(this,t);let a=(o,l,c,h,u)=>{i.save(),i.translate(o,l),i.rotate(Math.PI/4),i.strokeStyle="#24102b",i.lineWidth=5,i.strokeRect(-c,-c,2*c,2*c),i.strokeStyle=h,i.lineWidth=2.8,i.strokeRect(-c,-c,2*c,2*c),u&&(i.fillStyle=h,i.fillRect(-c*.68,-c*.68,c*1.36,c*1.36)),i.restore()};if(e.polar){let o=e.polar;this.ellipse(o,1.02,"#7dfaff",2,"",o.left/5),this.line(this.X(o.x-.42,o.z),this.Y(o.z),this.X(o.x+.42,o.z),this.Y(o.z),"#afffff",3)}for(let o of e.plates)o.pulse&&(r(o,1.95,"#ff5252"),this.ellipse(o,1.95,"#ff4444",3,"#ff230d55"),this.ellipse(o,1.95*(1-o.pulse/.87),"#fff3bd",2.5));for(let o of e.enemies)if(o.wind){if(o.gold){let l=o.wind<=.265,c=l?"#fff6a3":"#ffbf30";this.ellipse(o,o.radius,c,l?3:1.7,"#ffac1615"),this.ellipse(o,o.radius*(1-o.wind/o.duration),c,1.6),a(this.X(o.x,o.z),this.Y(o.z,o.kind==="brute"?2.82:2.06),l?11:8,c,l)}else if(o.attack==="wheel"||o.attack==="bolt"&&o.fan){let l=o.attack==="wheel",c=l?o.spokes:o.fan*2+1;for(let h=0;h<c;h++){let u=o.a+(l?Oa*h/c:(h-o.fan)*.23),f=l?6.9:10.2,d=o.x+Ai(u)*f,p=o.z+Oi(u)*f,x=this.X(d,p),m=this.Y(p),g=this.X(o.x+Ai(u)*.92,o.z+Oi(u)*.92),y=this.Y(o.z+Oi(u)*.92);this.line(g,y,x,m,"#ff174761",l?5:8);let _=1-o.wind/o.duration;this.line(g,y,g+(x-g)*_,y+(m-y)*_,o.wind<.28?"#ffefd4":"#ff7278",l?1.7:2.6)}}else if(o.attack==="rush"||o.attack==="bolt"){let l=o.attack==="rush"?o.distance:11;for(let c of[-1,1]){let h=c*(o.attack==="rush"?o.rad*.84:.15),u=o.x+Oi(o.a)*h,f=o.z-Ai(o.a)*h;this.line(this.X(u,f),this.Y(f),this.X(u+Ai(o.a)*l,f+Oi(o.a)*l),this.Y(f+Oi(o.a)*l),"#ff5475",2.4)}}}for(let o of e.players){if(o.hp<=0)continue;let l=o.counter>0?"STRIKE!":o.feedback>0?o.result:o.air?"SLAM / FLURRY":null;l&&this.text(l,this.X(o.x,o.z),Math.min(this.h*.89,this.Y(o.z)+s*.81),En(s*.44,15,24),o.result==="WINDOW CLOSED"&&!o.counter&&!o.air?"#ffbeaf":"#ffe471")}if(e.gate&&!this.reduce){let o=e.things.find(l=>l.kind==="gate")?.fill||0;o>0&&this.tunnel(o/.55)}}tunnel(e){let t=this.ctx,i=this.w,s=this.h;t.save(),t.translate(i*.5,s*.5);for(let r=0;r<6;r++){let a=i*(.025+.8*((e+r/6)%1)**2);t.lineWidth=1+a*.115,t.strokeStyle=r%2?"#4ae9ff":"#a977ff",t.globalAlpha=.48*e,t.beginPath(),t.ellipse(0,0,a,a*.78,r*.32+e,0,Oa),t.stroke()}t.globalAlpha=Math.max(0,(e-.52)*2),t.fillStyle="#c1faff",t.fillRect(-i/2,-s/2,i,s),t.restore()}};var wp={home:{file:"home.mp3",loudness:-27.64},chase:{file:"chase.mp3",loudness:-17.87},rift:{file:"rift.mp3",loudness:-15.14},wilds:{file:"wilds.mp3",loudness:-24.2,fallback:"home"},storm:{file:"storm.mp3",loudness:-13,fallback:"rift"},crypt:{file:"crypt.mp3",loudness:-19.3,fallback:"wilds"},orbit:{file:"orbit.mp3",loudness:-15.5,fallback:"chase"}},z2={home:{gain:.85,cutoff:11200},explore:{gain:.79,cutoff:7800},combat:{gain:.94,cutoff:13800},boss:{gain:1,cutoff:17100},win:{gain:.91,cutoff:12300}},H2=new Map,W2=new Set,bp=n=>Number.isFinite(n)?Math.min(1,Math.max(0,n)):0,vp=(n,e,t)=>n<e?Math.min(e,n+t):Math.max(e,n-t),Ci,hs,An,q2=!1,B2=!1,Ei="home",V2="home",yp=0,Wo=0,qo=.7,Mc=0,Mf=0,Mp=!1,_p=0;function x5(n,e,t){let i=e.createMediaElementSource(n),s=e.createBiquadFilter(),r=e.createBiquadFilter(),a=e.createGain();return s.type="lowpass",s.frequency.value=2100,s.Q.value=.3,r.type="highpass",r.frequency.value=38,r.Q.value=.35,a.gain.value=0,i.connect(r),r.connect(s),s.connect(a),a.connect(t),{low:s,gain:a}}function v5(){if(!/^https?:$/.test(location.protocol))return;let n=globalThis.AudioContext??globalThis.webkitAudioContext;if(n)try{let e=new n({latencyHint:"playback"}),t=e.createDynamicsCompressor();return t.threshold.value=-9,t.knee.value=12,t.ratio.value=3.2,t.attack.value=.012,t.release.value=.23,t.connect(e.destination),{audioContext:e,compressor:t}}catch{return}}function G2(){let n=new Audio;n.loop=!0,n.preload="auto",n.volume=hs?1:0;let e=hs?x5(n,hs.audioContext,hs.compressor):void 0,t={media:n,processing:e,track:"",mass:0,ready:!1,generation:0,attempt:!1,failed:!1,mixedGain:0,cutoff:2100};return n.addEventListener("playing",()=>{t.ready=!0}),n.addEventListener("waiting",()=>{t.ready=!1}),n.addEventListener("ended",()=>{t.ready=!1}),n.addEventListener("error",()=>{!t.track||!n.error||(t.ready=!1,t.attempt=!1,t.failed=!0,(n.error.code===2||n.error.code===3||n.error.code===4)&&W2.add(t.track))}),n.addEventListener("loadedmetadata",()=>{let i=H2.get(t.track);i&&Number.isFinite(n.duration)&&n.duration>i+.28&&(n.currentTime=i)}),t}function X2(){let n="home",e=Ei==="explore"||Ei==="combat"||Ei==="boss";for(e&&Wo===5?n="crypt":e&&Wo===6?n="orbit":Ei==="boss"?n=Wo===4?"storm":"rift":Ei==="combat"&&Wo>0?n="chase":Ei==="explore"&&Wo>0&&(n="wilds");n&&W2.has(n);)n=wp[n].fallback??(n==="home"?"":"home");return n}function Y2(n,e){if(n.track&&Number.isFinite(n.media.currentTime)&&n.media.currentTime>.1&&H2.set(n.track,n.media.currentTime),n.media.pause(),n.track=e,n.generation++,n.ready=!1,n.attempt=!1,n.failed=!1,n.mass=0,n.mixedGain=0,n.processing){let t=hs.audioContext.currentTime;n.processing.gain.gain.cancelScheduledValues(t),n.processing.gain.gain.setValueAtTime(0,t)}else n.media.volume=0;n.media.src="assets/"+wp[e].file}function Sp(n,e=!1){if(!n.track||n.failed||!n.media.paused||n.attempt&&!e)return;n.attempt=!0;let t=n.generation;n.media.play()?.then(()=>{t===n.generation&&(n.ready=!n.media.paused&&n.media.readyState>=2,n!==An&&!n.mass&&j2(n))}).catch(s=>{t===n.generation&&(n.ready=!1,s.name==="AbortError"&&(n.attempt=!1))})}function j2(n){n.media.paused||n.media.pause(),n.ready=!1,n.attempt=!1}function Z2(n){if(!n){An=void 0;return}if(An?.track===n&&!An.failed)return;let e=Ci.find(i=>i.track===n&&!i.failed);if(e){An=e;return}let t=Ci[0].mass<=Ci[1].mass?Ci[0]:Ci[1];t.mass>.016&&!t.failed||(Y2(t,n),An=t)}function $2(){if(!(typeof Audio!="function"||(!Ci&&(hs=v5(),Ci=[G2(),G2()]),q2=!0,hs&&hs.audioContext.state!=="running"&&hs.audioContext.resume().catch(()=>{}),!qo))&&(Z2(X2()),An&&Sp(An,!0),!B2)){let e=Ci.find(t=>t!==An&&!t.track);e&&(Y2(e,"home"),Sp(e,!0)),B2=!!An}}function y5(n,e){if(V2!==n&&(V2=n,yp=0),yp+=e,Ei===n)return;yp>=(n==="explore"&&Ei==="combat"?.22:n==="combat"&&Ei==="explore"?.23:0)&&(Ei=n)}function _5(n){let e=hs?.audioContext.currentTime,t=Mp?1880:n.cutoff+2900*Mf;for(let i of Ci){if(!i.track)continue;let s=wp[i.track].loudness,r=10**(((hs?-21.5:-26.7)-s)/20),a=Math.sin(i.mass*Math.PI/2),o=a*Mc*r;(Math.abs(i.mixedGain-o)>.001||o===0&&i.mixedGain!==0)&&(i.mixedGain=o,i.processing?(i.processing.gain.gain.cancelScheduledValues(e),i.processing.gain.gain.setTargetAtTime(o,e,.043)):i.media.volume=bp(o));let l=t*(.47+.53*a);i.processing&&Math.abs(i.cutoff-l)>35&&(i.cutoff=l,i.processing.low.frequency.cancelScheduledValues(e),i.processing.low.frequency.setTargetAtTime(l,e,.1))}}function K2({dt:n=0,mode:e="home",biome:t=0,volume:i=.7,paused:s=!1,threat:r=0}={}){let a=Number.isFinite(n)?Math.max(0,Math.min(.25,n)):0;if(Wo=t,qo=bp(i),Mp=!!s,y5(Object.hasOwn(z2,e)?e:"home",a),Mf=vp(Mf,bp(r),a*1.2),!q2||!Ci)return;qo&&(Z2(X2()),An&&Sp(An));let o=An?.ready&&!An.failed?An:void 0,l=Ei==="explore"?1.67:Ei==="boss"?1.55:1.05;for(let u of Ci){let f=o?+(o===u):+(!!An&&u!==An&&u.mass>0&&!u.failed);u.mass=vp(u.mass,f,a*l)}let c=z2[Ei],h=.87+.13*Mf;Mc=vp(Mc,qo*c.gain*h*(Mp?.46:1),a*(qo?1.7:5.5)),_p+=a,(_p>=.025||!a)&&(_5(c),_p=0);for(let u of Ci)(!qo&&!Mc||u!==An&&!u.mass&&u.ready)&&j2(u)}function J2(){return!!(Mc>.008&&Ci?.some(n=>n.mass>.02&&!n.media.paused&&!n.failed))}var be=(n,e,t,i,s,r={})=>({wave:n,from:e,to:t,duration:i,gain:s,...r}),fe=(n,e,t,i,s,r={})=>({filter:n,from:e,to:t,duration:i,gain:s,...r}),Q2={select:{gap:.06,rank:2,layers:[be("triangle",525,286,.064,.075),fe("bandpass",2050,830,.045,.055)]},accept:{gap:.1,rank:2,layers:[be("triangle",276,645,.155,.082,{attack:.02}),fe("bandpass",650,2160,.185,.135,{attack:.028,q:.85})]},punch:{gap:.044,rank:1,layers:[be("triangle",157,48,.096,.196,{delay:.009}),fe("bandpass",2740,1360,.039,.129,{attack:.009,q:.62,pan:-.24}),fe("bandpass",1530,431,.083,.31,{delay:.009,q:.82}),fe("highpass",4680,2660,.032,.086,{delay:.012,pan:.29})]},kick:{gap:.067,rank:1,layers:[fe("bandpass",1820,422,.135,.24,{attack:.027,q:.6,pan:-.45}),be("triangle",124,34,.172,.231,{delay:.036}),fe("bandpass",2340,560,.083,.263,{delay:.039,pan:.24}),fe("lowpass",1630,385,.12,.132,{delay:.055,attack:.018})]},spin:{gap:.12,rank:2,layers:[fe("bandpass",340,3030,.23,.26,{attack:.07,q:.8,pan:-.64}),fe("bandpass",1950,264,.27,.257,{delay:.095,attack:.046,pan:.64}),be("triangle",173,40,.184,.184,{delay:.137}),fe("highpass",2630,3500,.135,.1,{delay:.19,attack:.014,pan:-.27})]},hit:{gap:.055,rank:0,layers:[be("triangle",173,51,.078,.113),fe("bandpass",3220,734,.059,.245,{q:.63})]},hurt:{gap:.12,rank:2,layers:[be("sawtooth",192,61,.19,.081,{toneFilter:520}),fe("bandpass",530,175,.22,.235,{q:.72}),fe("highpass",2640,1780,.08,.095)]},crit:{gap:.12,rank:2,layers:[be("triangle",1390,848,.22,.057,{pan:.13}),be("sine",795,523,.24,.073),fe("bandpass",3740,1230,.117,.24,{q:1.2,pan:-.46}),be("triangle",143,41,.152,.195),fe("highpass",5680,2910,.116,.098,{delay:.039,attack:.013,pan:.42})]},kill:{gap:.105,rank:1,layers:[fe("bandpass",1930,206,.255,.23,{q:.56}),fe("highpass",2100,4020,.17,.081,{delay:.035,attack:.043}),be("sine",89,32,.21,.113)]},dodge:{gap:.11,rank:1,layers:[fe("bandpass",460,2350,.158,.222,{attack:.042,q:.65}),fe("bandpass",1370,530,.123,.1,{delay:.034,attack:.019})]},swap:{gap:.13,rank:2,layers:[be("triangle",789,282,.135,.078,{attack:.03}),fe("bandpass",340,2850,.218,.234,{attack:.065,q:1.6}),fe("highpass",3680,5950,.093,.068,{delay:.077})]},portal:{gap:.24,rank:3,layers:[be("sine",66,164,.39,.145,{attack:.12,hold:.07}),be("triangle",263,684,.49,.08,{attack:.14}),fe("bandpass",350,2800,.58,.29,{attack:.14,q:1.8,pan:-.45}),fe("highpass",5080,7290,.34,.12,{delay:.106,attack:.06,pan:.54}),fe("bandpass",1830,314,.42,.17,{delay:.26,attack:.037,q:1.08,pan:.19})]},laser:{gap:.085,rank:2,layers:[be("sawtooth",820,176,.215,.134,{toneFilter:1740}),be("triangle",512,218,.215,.122),fe("bandpass",4880,830,.23,.155,{q:.68})]},link:{gap:.32,rank:4,layers:[be("triangle",143,726,.55,.18,{attack:.061,bend:316}),be("sawtooth",1180,142,.58,.13,{delay:.058,toneFilter:2250,toneEnd:350,pan:-.33}),fe("bandpass",260,2950,.72,.308,{attack:.088,hold:.105,q:.82,pan:.22}),fe("bandpass",4220,7500,.4,.154,{delay:.145,attack:.028,pan:.48}),be("sine",99,35,.35,.16,{delay:.17,attack:.014})]},mech:{gap:.36,rank:4,layers:[be("sawtooth",55,133,.48,.129,{toneFilter:455,attack:.07,hold:.1}),fe("bandpass",688,1540,.36,.235,{attack:.06,q:2.25}),be("triangle",128,32,.24,.181,{delay:.25}),fe("bandpass",4180,593,.19,.24,{delay:.25})]},nova:{gap:.4,rank:4,layers:[be("sine",146,29,.54,.246,{attack:.025,hold:.065}),fe("bandpass",2780,193,.61,.24,{attack:.027,q:.69}),fe("highpass",3740,5990,.39,.13,{delay:.09,attack:.063,pan:-.57}),be("triangle",453,137,.42,.076,{delay:.044,pan:.35}),fe("bandpass",850,6080,.48,.14,{delay:.21,attack:.095,q:1.6,pan:.53})]},bark:{gap:.18,rank:3,layers:[be("sawtooth",214,163,.161,.247,{toneFilter:1200,toneEnd:655,formant:!0,q:.77,bend:363,attack:.016,hold:.022}),fe("bandpass",2150,510,.145,.23,{attack:.015,q:.78}),be("triangle",176,107,.146,.071,{attack:.021})]},yip:{gap:.19,rank:3,layers:[be("sawtooth",467,279,.122,.14,{toneFilter:1720,toneEnd:930,formant:!0,q:.8,bend:657,attack:.012}),fe("bandpass",2720,1140,.14,.19,{attack:.02,q:.8}),be("triangle",340,214,.092,.049,{delay:.076})]},chest:{gap:.19,rank:3,layers:[be("triangle",131,46,.11,.153),fe("bandpass",1670,390,.112,.245,{q:1.28}),fe("bandpass",1050,4720,.46,.206,{delay:.08,attack:.096,q:2.4}),be("sine",577,695,.31,.073,{delay:.109,attack:.054})]},armor:{gap:.25,rank:4,layers:[be("triangle",142,50,.17,.192),fe("bandpass",2840,542,.21,.243,{q:1.55}),be("triangle",313,492,.5,.09,{delay:.06,attack:.099}),fe("bandpass",510,3825,.54,.174,{delay:.069,attack:.08,q:1.6})]},warning:{gap:.21,rank:3,layers:[be("triangle",302,198,.29,.137,{bend:411,attack:.027,hold:.065}),fe("bandpass",1240,656,.25,.182,{attack:.032,q:2.3})]},boss:{gap:.47,rank:4,layers:[be("sawtooth",94,33,.77,.176,{attack:.08,toneFilter:432,toneEnd:147,bend:122}),fe("bandpass",490,193,.72,.255,{attack:.084,q:1.8}),be("sine",88,32,.41,.17,{delay:.23}),fe("bandpass",1530,351,.32,.189,{delay:.23,q:.65})]},slam:{gap:.18,rank:3,layers:[be("triangle",99,28,.38,.23),fe("bandpass",1850,150,.42,.287,{q:.6}),fe("highpass",2430,3350,.14,.093,{delay:.025,attack:.018})]},shot:{gap:.08,rank:0,layers:[be("triangle",580,350,.126,.058,{bend:875,attack:.014}),fe("bandpass",570,2105,.141,.135,{q:1.3})]},gate:{gap:.31,rank:4,layers:[be("triangle",75,35,.54,.167,{attack:.057,hold:.13}),fe("bandpass",485,221,.65,.27,{attack:.075,q:.77}),fe("bandpass",785,1465,.43,.178,{delay:.16,attack:.082,q:1.7})]},fail:{gap:.55,rank:4,layers:[be("triangle",240,45,.65,.14,{attack:.061}),fe("bandpass",2050,176,.71,.233,{attack:.09,q:1})]},win:{gap:.56,rank:4,layers:[be("triangle",205,511,.56,.107,{attack:.12}),fe("bandpass",365,2640,.8,.29,{attack:.143,hold:.115,q:.9}),fe("bandpass",5975,2780,.72,.137,{delay:.105,attack:.18,q:1.45})]},heal:{gap:.17,rank:2,layers:[be("sine",368,601,.31,.088,{attack:.067}),fe("bandpass",775,4220,.225,.17,{attack:.048,q:1.48})]},crystal:{gap:.16,rank:3,layers:[be("sine",1295,1226,.31,.074),be("sine",2305,1910,.19,.035),fe("bandpass",4160,1350,.26,.162,{attack:.026,q:2.18})]},break:{gap:.065,rank:0,layers:[fe("bandpass",2300,609,.12,.25,{q:.71}),fe("highpass",3290,2140,.057,.113),be("triangle",162,43,.1,.088)]},paw:{gap:.1,rank:0,layers:[fe("bandpass",563,237,.067,.112,{q:.72}),fe("bandpass",2110,980,.056,.076,{delay:.015})]},mechHit:{gap:.11,rank:3,layers:[be("triangle",108,33,.19,.27,{attack:.009}),fe("bandpass",2430,370,.14,.248,{q:1.6,pan:.22}),be("sawtooth",290,98,.24,.106,{delay:.06,toneFilter:780,pan:-.24}),fe("highpass",2420,3610,.13,.104,{delay:.053,attack:.02})]},mechEnd:{gap:.38,rank:3,layers:[be("sawtooth",295,69,.48,.125,{toneFilter:890,attack:.057,pan:-.22}),fe("bandpass",880,2870,.46,.204,{q:.81,attack:.08,pan:.26}),fe("bandpass",2310,393,.1,.17,{delay:.26}),be("triangle",120,44,.16,.13,{delay:.266})]},pickup:{gap:.087,rank:2,layers:[be("sine",1270,1150,.15,.062),be("sine",2140,2360,.14,.043,{delay:.016,pan:.25}),fe("bandpass",4490,1570,.115,.157,{q:1.82,pan:-.25})]},discover:{gap:.43,rank:4,layers:[fe("bandpass",535,5120,.63,.23,{attack:.18,q:1.68,pan:-.48}),be("sine",533,637,.57,.067,{attack:.13}),be("sine",1920,2356,.42,.049,{delay:.12,attack:.095,pan:.41}),fe("highpass",6410,4380,.42,.118,{delay:.16,attack:.099})]},pulse:{gap:.15,rank:3,layers:[be("sine",133,61,.29,.167,{attack:.018,hold:.03}),be("triangle",337,759,.27,.072,{attack:.042,pan:.28}),fe("bandpass",415,3870,.31,.209,{attack:.048,q:.92,pan:-.26})]},unlock:{gap:.29,rank:4,layers:[fe("bandpass",3850,576,.125,.23,{q:1.84}),be("triangle",167,58,.155,.153,{delay:.042}),fe("bandpass",955,3290,.47,.228,{delay:.09,attack:.077,q:2,pan:-.5}),be("sine",644,830,.36,.077,{delay:.124,attack:.055,pan:.38})]},parry:{gap:.09,rank:3,layers:[be("sine",1771,1486,.18,.073,{pan:-.3}),be("triangle",1090,847,.18,.107,{pan:.34}),fe("bandpass",6430,1820,.123,.207,{q:1.18}),be("triangle",140,46,.1,.18)]},howl:{gap:.4,rank:4,layers:[be("sawtooth",194,147,.77,.165,{toneFilter:1055,toneEnd:430,formant:!0,q:.85,bend:332,attack:.138,hold:.09}),fe("bandpass",1500,505,.64,.17,{attack:.103,q:1.26}),be("triangle",179,138,.71,.075,{bend:326,attack:.11,pan:.24})]},counterTell:{gap:.28,rank:4,layers:[be("triangle",581,1420,.21,.112,{bend:794,attack:.033,pan:-.22}),fe("bandpass",1460,3640,.228,.166,{attack:.036,q:1.73,pan:.23}),fe("highpass",4770,2340,.098,.082,{delay:.075,attack:.009})]},unblockableTell:{gap:.39,rank:4,layers:[be("sawtooth",229,87,.39,.154,{bend:301,attack:.036,toneFilter:640,toneEnd:315}),fe("bandpass",515,1680,.41,.218,{attack:.069,q:1.78,pan:-.25}),be("triangle",173,62,.25,.121,{delay:.12,pan:.23})]},perfectEvade:{gap:.22,rank:4,layers:[fe("bandpass",670,4360,.29,.259,{attack:.065,q:.81,pan:-.46}),be("sine",1435,1151,.2,.073,{delay:.066,attack:.009,pan:.35}),fe("highpass",5780,3290,.16,.088,{delay:.083,attack:.024})]},counterSuccess:{gap:.21,rank:4,layers:[be("triangle",167,35,.206,.226),fe("bandpass",4550,520,.164,.276,{q:.93,pan:.29}),be("triangle",1225,899,.28,.078,{delay:.038,pan:-.23}),be("sine",2030,2190,.18,.05,{delay:.074,attack:.026})]},miss:{gap:.086,rank:0,layers:[fe("bandpass",1010,2370,.148,.143,{attack:.029,q:.62,pan:-.24}),fe("bandpass",1900,647,.085,.08,{delay:.032,q:.91,pan:.25})]},slamReady:{gap:.35,rank:3,layers:[be("sine",54,217,.31,.14,{attack:.074,hold:.052}),fe("bandpass",435,1510,.34,.177,{attack:.084,q:.84,pan:-.21}),fe("bandpass",2260,985,.13,.13,{delay:.146,pan:.28})]},powerReady:{gap:.52,rank:3,layers:[be("triangle",616,921,.33,.072,{attack:.043}),fe("bandpass",1200,3980,.36,.173,{attack:.076,q:1.58,pan:-.32}),be("sine",1275,1710,.23,.067,{delay:.079,attack:.05,pan:.33})]},trap:{gap:.19,rank:3,layers:[fe("bandpass",2840,918,.11,.22,{q:1.36,pan:-.18}),be("triangle",145,45,.21,.198,{delay:.046}),fe("bandpass",2760,563,.22,.269,{delay:.065,attack:.029,q:.73,pan:.31}),be("sine",1650,1170,.23,.049,{delay:.09})]},launchPad:{gap:.29,rank:3,layers:[be("sawtooth",57,308,.55,.126,{attack:.089,bend:128,toneFilter:630,toneEnd:1850}),fe("bandpass",375,2530,.59,.245,{attack:.11,q:.71,pan:-.38}),be("triangle",161,87,.2,.16,{delay:.082,pan:.21}),fe("highpass",2880,5280,.34,.11,{delay:.185,attack:.078,pan:.49})]},cross:{gap:.059,rank:1,layers:[be("triangle",171,56,.112,.194,{delay:.018}),fe("bandpass",570,3280,.067,.128,{attack:.029,q:.59,pan:.29}),fe("bandpass",2690,471,.1,.244,{delay:.02,q:1.04,pan:-.24})]},uppercut:{gap:.13,rank:2,layers:[fe("bandpass",407,3410,.218,.23,{attack:.066,q:.76,pan:-.33}),be("triangle",125,51,.14,.171,{delay:.06}),fe("bandpass",3390,1540,.101,.18,{delay:.072,pan:.33})]},land:{gap:.1,rank:1,layers:[be("triangle",127,39,.165,.171),fe("bandpass",1330,382,.177,.22,{q:.79,pan:-.18}),fe("highpass",3470,1440,.153,.07,{delay:.034,attack:.033,pan:.24})]},skid:{gap:.15,rank:0,layers:[fe("bandpass",2980,531,.23,.206,{attack:.045,q:.63,pan:-.24}),fe("bandpass",1850,485,.151,.105,{delay:.062,attack:.021,pan:.26})]},grunt:{gap:.39,rank:1,layers:[be("sawtooth",187,131,.19,.144,{bend:219,attack:.023,hold:.028,toneFilter:1060,toneEnd:570,formant:!0,q:.82}),fe("bandpass",2280,688,.178,.141,{attack:.029,q:.73})]},gruntHeavy:{gap:.46,rank:2,layers:[be("sawtooth",81,67,.33,.184,{bend:112,attack:.041,hold:.065,toneFilter:532,toneEnd:290,formant:!0,q:.71}),fe("bandpass",970,352,.31,.164,{attack:.067,q:.75})]},gruntHiss:{gap:.41,rank:1,layers:[fe("bandpass",4100,1920,.285,.199,{attack:.045,q:1.48}),be("sawtooth",370,223,.251,.085,{attack:.034,toneFilter:1975,toneEnd:660,formant:!0,q:1.81})]},gruntHound:{gap:.42,rank:1,layers:[be("sawtooth",134,98,.249,.166,{bend:250,attack:.028,toneFilter:972,toneEnd:502,formant:!0,q:.76}),fe("bandpass",2100,710,.24,.161,{delay:.015,attack:.03,q:.79})]},gruntMetal:{gap:.46,rank:1,layers:[be("square",218,97,.263,.118,{attack:.044,toneFilter:910,toneEnd:412}),be("triangle",1150,496,.19,.067,{delay:.031,attack:.018}),fe("bandpass",3050,980,.163,.129,{delay:.016,attack:.026,q:1.71})]},footYard:{gap:.071,rank:0,layers:[fe("bandpass",3200,1010,.077,.177,{q:.68}),be("triangle",105,54,.065,.123)]},footWild:{gap:.071,rank:0,layers:[fe("bandpass",2140,520,.091,.209,{q:.72}),fe("highpass",4540,1860,.07,.065,{delay:.009}),be("triangle",92,46,.068,.12)]},footCity:{gap:.071,rank:0,layers:[be("triangle",465,295,.073,.089),fe("bandpass",3180,805,.067,.187,{q:1.05})]},footForge:{gap:.071,rank:0,layers:[be("triangle",129,68,.093,.137),fe("bandpass",2420,577,.107,.185,{q:.65})]},footRift:{gap:.071,rank:0,layers:[be("sine",837,577,.113,.078),fe("bandpass",3540,917,.106,.128,{q:1.2})]},footCrypt:{gap:.074,rank:0,layers:[fe("bandpass",1830,438,.109,.192,{q:.86}),be("triangle",258,107,.089,.109),fe("bandpass",3080,1440,.057,.075,{delay:.021,q:1.9,pan:.2})]},footOrbit:{gap:.071,rank:0,layers:[be("triangle",385,186,.139,.138),be("sine",1557,1390,.082,.057,{pan:.24}),fe("bandpass",3810,770,.095,.156,{attack:.012,q:1.12,pan:-.2})]},mechStep:{gap:.14,rank:1,layers:[be("triangle",102,31,.18,.224),fe("bandpass",1635,328,.15,.188,{q:.77}),fe("bandpass",3790,1280,.135,.117,{delay:.058,q:1.5})]},rainLift:{gap:.5,rank:0,layers:[fe("highpass",2650,5930,.43,.142,{attack:.29,hold:.07}),fe("bandpass",539,2270,.21,.11,{delay:.19,attack:.106,q:1.1})]},forestLeaf:{gap:.5,rank:0,layers:[fe("bandpass",1330,4320,.4,.173,{attack:.11,q:.68,pan:.22}),fe("highpass",5570,2630,.16,.1,{delay:.15,attack:.034})]},cityAir:{gap:.5,rank:0,layers:[be("sawtooth",294,118,.48,.067,{attack:.064,toneFilter:365}),fe("bandpass",3150,1140,.61,.14,{attack:.12,q:1.18})]},ember:{gap:.43,rank:0,layers:[fe("bandpass",930,287,.33,.15,{attack:.08,q:.92}),fe("highpass",3610,2070,.08,.076,{delay:.123}),fe("bandpass",5410,980,.05,.14,{delay:.19,pan:-.11})]},riftAir:{gap:.5,rank:0,layers:[fe("bandpass",1440,345,.78,.18,{attack:.16,q:1.25,pan:.32}),be("sine",352,516,.58,.075,{attack:.21,pan:-.29})]},cryptDrip:{gap:.58,rank:0,layers:[be("sine",1139,723,.146,.072,{bend:1383,attack:.01}),fe("bandpass",2340,1020,.194,.107,{attack:.039,q:1.91,pan:.24}),be("sine",778,510,.24,.029,{delay:.104,attack:.046,pan:-.45})]},orbitVent:{gap:.58,rank:0,layers:[fe("bandpass",610,3530,.52,.169,{attack:.146,q:.71,pan:-.32}),be("sawtooth",172,101,.47,.044,{attack:.113,toneFilter:490,pan:.34})]}},e3={stone:fe("bandpass",2080,410,.109,.161,{q:.72,delay:.017}),metal:be("triangle",1284,937,.185,.066,{delay:.012,pan:.23}),wood:fe("bandpass",983,278,.092,.172,{q:1.18,delay:.012}),glass:be("sine",2810,1950,.148,.067,{delay:.011,pan:-.21}),armor:be("triangle",819,339,.142,.105,{delay:.011,toneFilter:1820}),energy:fe("bandpass",1350,4470,.196,.142,{attack:.031,q:1.82,pan:.32}),dirt:fe("lowpass",2040,358,.094,.145,{delay:.011}),flesh:be("triangle",141,44,.108,.074,{delay:.013})},b5={crystal:"glass",crate:"wood",tank:"metal",wall:"stone",gear:"armor"},t3=new Set(["hit","crit","break","punch","cross","kick","spin","uppercut","mechHit","slam","land","skid","parry","counterSuccess","trap"]),n3={hound:"gruntHound",brute:"gruntHeavy",stag:"gruntHeavy",forge:"gruntMetal",volt:"gruntMetal",seer:"gruntHiss",nest:"gruntHiss",king:"gruntHeavy",machine:"gruntMetal"},Np=[[{hz:4150,q:.64,gain:.096,rate:.93,curve:"reverseRain",pan:-.42},{hz:690,q:.74,gain:.122,rate:.73,curve:"reverseRain",pan:.43}],[{hz:645,q:.64,gain:.167,rate:.61,curve:"wind",pan:-.45},{hz:2060,q:1.01,gain:.073,rate:.83,curve:"gust",pan:.46}],[{hz:190,q:2.7,gain:.157,rate:.83,curve:"wind",pan:-.34},{hz:1490,q:1.73,gain:.112,rate:.75,curve:"churn",pan:.45}],[{hz:182,q:.58,gain:.273,rate:.78,curve:"gust",pan:-.32},{hz:1020,q:.88,gain:.112,rate:.74,curve:"churn",pan:.38}],[{hz:383,q:1.81,gain:.228,rate:.49,curve:"wind",pan:-.5},{hz:1710,q:2.4,gain:.08,rate:.65,curve:"gust",pan:.53}],[{hz:345,q:1.17,gain:.178,rate:.51,curve:"gust",pan:-.33},{hz:1280,q:2.9,gain:.075,rate:.54,curve:"reverseRain",pan:.49}],[{hz:271,q:1.98,gain:.173,rate:.7,curve:"churn",pan:-.35},{hz:1080,q:1.48,gain:.104,rate:.63,curve:"wind",pan:.38}]],i3={water:{hz:1620,q:.68,gain:.15,rate:.96,curve:"wind"},shrine:{hz:1140,q:2.25,gain:.127,rate:.59,curve:"gust"},market:{hz:910,q:1.1,gain:.121,rate:.97,curve:"churn"},lava:{hz:568,q:.85,gain:.224,rate:.53,curve:"churn",accent:"ember"},mill:{hz:735,q:1.18,gain:.177,rate:.77,curve:"churn"},vault:{hz:2370,q:2.2,gain:.121,rate:.69,curve:"reverseRain",accent:"discover"},dog:{accent:"bark"},portal:{hz:914,q:1.8,gain:.13,rate:.71,curve:"gust"},tower:{hz:1570,q:1.71,gain:.114,rate:.74,curve:"wind"},crypt:{hz:534,q:1.26,gain:.14,rate:.55,curve:"gust",accent:"cryptDrip"},trap:{hz:750,q:2.17,gain:.12,rate:.69,curve:"churn"},vent:{hz:1160,q:1.19,gain:.157,rate:.77,curve:"gust",accent:"orbitVent"},launch:{hz:661,q:1.45,gain:.162,rate:.72,curve:"churn",accent:"orbitVent"}},a3=["rainLift","forestLeaf","cityAir","ember","riftAir","cryptDrip","orbitVent"],M5=new Set(a3),S5=["footYard","footWild","footCity","footForge","footRift","footCrypt","footOrbit"],w5=["dirt","dirt","metal","stone","energy","stone","metal"],T5=11,A5=3,Ep=1e-4,Vs=(n,e,t)=>Number.isFinite(n)?Math.max(e,Math.min(t,n)):0,s3=new Map,Xo=new Set,wf=new Set,Tp=new Map,Ba=new Map,us=new Map,Tc=[],ct,Sf,Tf,Sc,Vr,Cp,Bs=.82,Up=.25,Af=!1,Rp=!1,Ef=-1,Ap,Pp=.62,Ip=-1,Lp=-1,za=0,kp=0;function o3(n,e=()=>1){let t=Math.round(n*ct.sampleRate),i=ct.createBuffer(1,t,ct.sampleRate),s=i.getChannelData(0);for(let r=0;r<t;r++)s[r]=(Math.random()*2-1)*e(r/t);return i}function l3(n){if(Tp.has(n))return Tp.get(n);let e=s=>{if(n==="reverseRain"){let o=s*3%1;return .21+.52*o**2.5*Math.min((1-o)*25,1)}let r=.5-.5*Math.cos(s*Math.PI*2),a=.5-.5*Math.cos(s*Math.PI*6);return n==="churn"?.34+.34*a+.08*Math.sin(s*Math.PI*30):n==="wind"?.41+r*.35:.33+r*a*.43},t=Float32Array.from({length:1024},(s,r)=>e(r/1024)),i=o3(4,s=>{let r=s*t.length,a=Math.floor(r),o=t[(a+1)%t.length];return t[a]+(o-t[a])*(r-a)});return Tp.set(n,i),i}function Cf(n,e,t){let i=ct.createStereoPanner?.();return i?(i.pan.value=t,n.connect(i),i.connect(e)):n.connect(e),i}function E5(n){ct=new n({latencyHint:"interactive"}),Sf=ct.createGain(),Tf=ct.createGain(),Sc=ct.createGain(),Vr=ct.createGain();let e=ct.createDynamicsCompressor();Tf.gain.value=.78,Sc.gain.value=Bs,Vr.gain.value=Ac(),e.threshold.value=-15,e.knee.value=18,e.ratio.value=5,e.attack.value=.004,e.release.value=.12,Tf.connect(e),e.connect(Sc),Sc.connect(Sf),Vr.connect(Sf),Sf.connect(ct.destination),Cp=o3(.92)}function c3(){let n=globalThis.AudioContext??globalThis.webkitAudioContext;if(!ct&&n)try{E5(n)}catch{ct=void 0;return}ct&&ct.state!=="running"&&ct.resume()?.catch(()=>{}),Op()}function Ga(){return!Af&&!Rp&&Up>0}function Ac(){return Ga()?Pp*1.12*Up:0}function Fp(n,e,t,i){if(n.cancelAndHoldAtTime)n.cancelAndHoldAtTime(t);else{let s=n.value;n.cancelScheduledValues(t),n.setValueAtTime(s,t)}n.linearRampToValueAtTime(e,t+i)}function h3(n){ct&&(Fp(Vr.gain,Ac(),ct.currentTime,n),Ga()||p3(),Op())}function u3(n,e){let t=Bs,i=Ac();Number.isFinite(n)&&(Bs=Vs(n,0,1)),Number.isFinite(e)?(Up=Vs(e,0,1),Rp=!1):arguments.length===1&&Number.isFinite(n)&&(Rp=Bs===0),t&&!Bs&&(Tc.length=0),ct&&(t!==Bs&&Fp(Sc.gain,Bs,ct.currentTime,.06),i!==Ac()&&h3(.11))}function f3(n){let e=!!n;Af!==e&&(Af=e,h3(.22))}function d3(n){Xo.delete(n),wf.delete(n),n.output.disconnect(),n.distanceFilter?.disconnect(),n.panner?.disconnect()}function C5(n,e){if(Xo.size<T5)return!0;let t;for(let i of Xo)(!t||i.rank<t.rank)&&(t=i);if(n<t.rank)return!1;if(wf.size>=A5){let i=wf.values().next().value;for(let s of i.sources)s.stop(e);d3(i)}t.output.gain.setTargetAtTime(Ep,e,.005);for(let i of t.sources)i.stop(e+.021);return Xo.delete(t),wf.add(t),!0}function r3(n,e,t,i){let s=t+(e.delay??0),r=s+e.duration,a=s+(e.attack??.004),o=ct.createGain();o.gain.setValueAtTime(Ep,s),o.gain.exponentialRampToValueAtTime(e.gain,a),e.hold&&o.gain.setValueAtTime(e.gain*.86,a+e.hold),o.gain.exponentialRampToValueAtTime(Ep,r);let l=e.pan?Cf(o,n.output,e.pan):void 0;e.pan||o.connect(n.output);let c,h;e.wave?(c=ct.createOscillator(),c.type=e.wave,c.frequency.setValueAtTime(e.from*i,s),e.bend&&c.frequency.exponentialRampToValueAtTime(e.bend*i,s+e.duration*.27),c.frequency.exponentialRampToValueAtTime(e.to*i,r),e.toneFilter&&(h=ct.createBiquadFilter(),h.type=e.formant?"bandpass":"lowpass",h.Q.value=e.q??.25,h.frequency.setValueAtTime(e.toneFilter*i,s),h.frequency.exponentialRampToValueAtTime((e.toneEnd??e.toneFilter)*i,r))):(c=ct.createBufferSource(),c.buffer=Cp,h=ct.createBiquadFilter(),h.type=e.filter,h.Q.value=e.q??.7,h.frequency.setValueAtTime(e.from*i,s),h.frequency.exponentialRampToValueAtTime(e.to*i,r)),h?(c.connect(h),h.connect(o)):c.connect(o),n.sources.add(c),c.onended=()=>{c.disconnect(),h?.disconnect(),o.disconnect(),l?.disconnect(),n.sources.delete(c),n.sources.size||d3(n)},e.wave?c.start(s):c.start(s,Math.random()*Math.max(0,Cp.duration-e.duration)),c.stop(r)}function Va(n,e,t,i=M5.has(n),s={}){if(!ct||t<.02||!Object.hasOwn(Q2,n)||(i?!Ga():!Bs)||i&&[...Xo].filter(g=>g.background).length>=2)return;let r=Q2[n],a=i?-1:r.rank,o=Vs(e,-1,1),l=o<-.35?-1:o>.35?1:0,c=ct.currentTime,h=`${Number(i)}:${n}:${l}`;if(c<(s3.get(h)??-1)||!C5(a,c))return;s3.set(h,c+r.gap);let u=ct.createGain(),f=Math.max(0,Vs(s.distance,0,70)-5);u.gain.value=t/(1+(f/10.5)**1.25);let d=f>0?ct.createBiquadFilter():void 0;d&&(d.type="lowpass",d.Q.value=.33,d.frequency.value=Math.max(890,14300/(1+f*.23)),u.connect(d));let p=Cf(d??u,i?Vr:Tf,o),x={output:u,rank:a,background:i,sources:new Set,panner:p,distanceFilter:d};Xo.add(x);let m=n.startsWith("grunt")?.78+Math.random()*.46:t3.has(n)?.895+Math.random()*.21:.94+Math.random()*.12;for(let g of r.layers)r3(x,g,c+.006,m);if(t3.has(n)){let g=b5[s.material]??s.material;Object.hasOwn(e3,g)&&r3(x,e3[g],c+.006,m)}}function Gs(n,e=0,t={}){let i=t??{},s=n==="grunt"&&Object.hasOwn(n3,i.creature)?n3[i.creature]:n,r=Number.isFinite(i.strength)?Vs(i.strength,0,1):1;Va(s,e,r,void 0,i)}function R5(n,e){if(n){n.output.gain.cancelScheduledValues(e),n.output.gain.setTargetAtTime(0,e,.14);for(let t of n.layers)t.stop(e+.58)}}function P5(n,e){let t=ct.createGain();t.gain.setValueAtTime(0,e),t.gain.linearRampToValueAtTime(1,e+.46),t.connect(Vr);let i=new Set;for(let s of Np[n]){let r=ct.createBufferSource(),a=ct.createBiquadFilter(),o=ct.createGain();r.buffer=l3(s.curve),r.loop=!0,r.playbackRate.value=s.rate,a.type="bandpass",a.frequency.value=s.hz,a.Q.value=s.q,o.gain.value=s.gain,r.connect(a),a.connect(o);let l=Cf(o,t,s.pan);i.add(r),r.onended=()=>{r.disconnect(),a.disconnect(),o.disconnect(),l?.disconnect(),i.delete(r),i.size||t.disconnect()},r.start(e,Math.random()*r.buffer.duration)}return{index:n,output:t,layers:i}}function Op(){if(!ct)return;let n=Ga()?Ef:-1;if((Ap?.index??-1)===n)return;let e=ct.currentTime;R5(Ap,e),Ap=n<0?void 0:P5(n,e)}function Ha(n){Ef=Number.isInteger(n)&&n>=0&&n<Np.length?n:-1,Ef===-1&&m3(),Op()}function I5(n,e,t){let i=ct.createBufferSource();i.buffer=l3(e.curve),i.loop=!0,i.playbackRate.value=e.rate;let s=ct.createBiquadFilter();s.type="bandpass",s.frequency.value=e.hz,s.Q.value=e.q;let r=ct.createGain();r.gain.value=0,i.connect(s),s.connect(r);let a=Cf(r,Vr,0);i.onended=()=>{i.disconnect(),s.disconnect(),r.disconnect(),a?.disconnect()},i.start(t,Math.random()*i.buffer.duration);let o={source:i,filter:s,output:r,panner:a,last:t,aim:0};return Ba.set(n,o),o}function Dp(n,e,t){wc(e.output.gain,0,t,.055),e.source.stop(t+.23),Ba.delete(n)}function p3(){if(ct)for(let[n,e]of Ba)Dp(n,e,ct.currentTime);for(let n of us.keys())n!=="dog"&&us.delete(n);za=0}function m3(){p3(),us.delete("dog"),Tc.length=0,Ip=-1,Lp=-1,kp=0,za=0}function wc(n,e,t,i){n&&(n.cancelScheduledValues(t),n.setTargetAtTime(e,t,i))}function L5(n,e,t,i,s){let r=new Map,a;for(let l of n)if(!(!Object.hasOwn(i3,l.kind)||l.gain<.035)){if(l.kind==="dog"){l.gain>(a?.gain??0)&&(a=l);continue}Ga()&&l.gain>(r.get(l.kind)?.gain??0)&&r.set(l.kind,l)}if(a){let l=us.get("dog")??s+.42;us.has("dog")||us.set("dog",l),s>=l&&a.gain>.23&&(Va(Math.random()>.57?"yip":"bark",a.pan,Vs(a.gain,0,1)*.74*e),us.set("dog",s+3.5+Math.random()*4))}let o=Array.from(r.values()).sort((l,c)=>c.gain-l.gain).slice(0,t?1:2);for(let[l,c]of Ba)o.some(h=>h.kind===l)||(i-c.last>.72?Dp(l,c,i):c.aim&&(c.aim=0,wc(c.output.gain,0,i,.16)));for(let{kind:l,gain:c,pan:h}of o){let u=Vs(c,0,1),f=Vs(h,-1,1),d=i3[l];if(d.hz){let x=Ba.get(l);if(!x&&Ba.size>=3){let m=Array.from(Ba).find(([g])=>!o.some(y=>y.kind===g));m&&Dp(m[0],m[1],i)}x??(x=I5(l,d,i)),x.last=i,x.aim=u,wc(x.output.gain,d.gain*u**1.68*e,i,.16),wc(x.panner?.pan,f*.86,i,.12),wc(x.filter.frequency,d.hz*(.55+.45*u),i,.19)}if(!d.accent)continue;let p=us.get(l)??s+2.3;us.has(l)||us.set(l,p),s>=p&&u>.42&&(Va(d.accent,f,u*.23*e,!0),us.set(l,s+8.2+Math.random()*6))}}function k5(n,e,t){for(let i=0;i<n.length;i++){let s=n[i];if(!s||!Number.isFinite(s.run))continue;let r=!!s.mech,a=Tc[i],o=Math.floor((s.run+.42)/Math.PI),l=s.airborne||s.y>.25;if(!a){Tc[i]={stride:o,mech:r,airborne:l};continue}let c=a.stride<o;if(!r&&a.mech&&Va("mechEnd",s.pan,.85),!l&&a.airborne&&Va("land",s.pan,r?.53:.3,!1,{material:w5[e]}),a.stride=o,a.mech=r,a.airborne=l,!c||s.move<.18||s.dash||l)continue;let h=(o%2?1:-1)*(r?.11:.055);Va(r?"mechStep":S5[e],Vs(s.pan,-1,1)+h,(r?.84:.23+.09*+(s.hero===0))*t*Vs(s.move,0,1))}Tc.length=n.length}function g3({t:n=0,biome:e=-1,combat:t=!1,boss:i=!1,landmarks:s=[],players:r=[],reduce:a=!1}={}){if(!(Number.isInteger(e)&&e>=0&&e<Np.length)){Ha(-1);return}if(Ef!==e&&Ha(e),!ct||Af||ct.state!=="running"||!Bs&&!Ga()||((Ip!==e||n<Lp)&&(m3(),Ip=e,za=n+2.4+Math.random()*2.6),Lp=n,Bs&&k5(r,e,i?.62:t?.78:1),n<kp))return;kp=n+.09;let l=ct.currentTime,c=i?.66:t?.84:1,h=.64*c*(a?.8:1);Pp!==h&&(Pp=h,Fp(Vr.gain,Ac(),l,.22)),L5(s,c*(a?.82:1),a,l,n),!(!Ga()||i)&&(za||(za=n+2.4+Math.random()*2.6),!(n<za)&&(Va(a3[e],(Math.random()*2-1)*.69,c*(a?.14:.23)),za=n+(a?9.5:6.8)+Math.random()*5.6))}var Ec=[[["yard","Preston","Shuki! Taco! One round of karate, then we play fetch!","Monroe, WA"],["practice","Yuki","Best of three, Preston. Loser dries both corgis.","Backyard dojo"]],[["rain","Preston","Uh, Yuki? The ball stopped. And the rain\u2019s going UP.","A second later"],["steal","Rift Collector","Two noses that can sniff out hidden worlds. Just what my collection needs.","An uninvited guest"],["jump","Yuki","He took Shuki and Taco! Come on. We\u2019re going in.","No looking back"]],[["sniff","Yuki","Shuki found another rift. And I think that\u2019s Taco drool.","Somewhere sideways"],["city","Preston","That\u2019s our street! Why is it floating? Wait\u2026 that blue paw print is Shuki\u2019s.","Neon Monroe"]],[["mech","Preston","That mantle powered up my suit! I call it the Pup Retriever 9000.","Dynamo online"],["magic","Yuki","Very subtle. I\u2019ll use my starburst to clear a path.","Emberworks"]],[["guard","Rift Collector","Sit. Stay. Stop opening portals in my archive!","The Last Archive"],["bait","Yuki","Taco hid his ball in the lock! One good hit and they\u2019re free.","One last rift"]],[["fall","Rift Collector","My perfect collection! Is that\u2026 a tennis ball?","The lock shatters"],["reunion","Preston","Shuki! Taco! Never do that again. Okay, one more hug.","Together again"],["home","Yuki","Back home. Rain\u2019s falling the right way. And you still have to dry the dogs.","Monroe, Washington"]],[["crypt","Yuki","A dungeon? Watch the floor. Those spikes are moving!","The Hollow Keep"],["chains","Rift Collector","Every lock has a key. Yours is buried here.","Below the chapel"]],[["orbit","Preston","We\u2019re in orbit! Those blue jets can launch us across.","Perihelion Station"],["drift","Yuki","I see the archive! Hang on, pups. We\u2019re coming!","High above Monroe"]]],{sin:Dn,cos:Yo,PI:Bp}=Math,zp=Bp*2,x3=n=>Math.max(0,Math.min(1,n)),Gt=(n,e,t)=>{let i=x3((n-e)/(t-e));return i*i*(3-2*i)},Lt=(n,e,t)=>n+(e-n)*t,Hs=(n,e,t)=>Dn(Bp*x3((n-e)/t));function D5(n,e,t,i){let s=n.h,r=n.w,a=.91,o=.34,l=t?e<a?e:e<a+o?a:a-(e-a-o)*1.03:e,c=t&&e>a+o,h=n.ctx;for(let u=0;u<(i?21:55);u++){let f=u%3,d=((u*29.137+l*(.31+f*.064))%1+1)%1,p=(d*1.08-.04)*s,x=((u*.618+(f-1)*.031+d*.035)%1.07-.025)*r,m=(c?-1:1)*s*(.012+.004*f),g=m*.17;n.line(x-g,p-m,x,p,f===2?"#ceebff99":"#aacbdf70",.8+f*.31),u%4===0&&(h.fillStyle="#e3f5ffa6",h.beginPath(),h.ellipse(x,p,1.05,1.48,-.17,0,zp),h.fill())}}function N5(n,e,t,i,s){let r=n.ctx,a=n.w,o=n.h,l=n.s,c=(f,d,p)=>[n.X(f,d,p),n.Y(d,p)],h=(f,d,p,x)=>n.line(f[0],f[1],d[0],d[1],p,x),u=(f,d,p,x,m)=>{r.beginPath(),r.moveTo(...f),r.quadraticCurveTo(...d,...p),r.strokeStyle=x,r.lineWidth=m,r.stroke()};r.save(),r.lineCap="round",r.lineJoin="round";for(let f of s){let[d,p,x,m,g,y=1]=f,[_,S]=c(p,x,m),w=g*l;if(d==="scent")for(let M=0;M<2;M++){let v=S-M*w*.41;u([_-w*1.07,v+w*.05],[_-w*.59,v-w*.42],[_-w*.12,v],M?"#c6f8e19c":"#8be1ccac",1.4)}else if(d==="freeze"){r.globalAlpha=y*.85;for(let M=0;M<5;M++){let v=zp*M/5+.31;h([_+Yo(v)*w*1.2,S+Dn(v)*w*1.2],[_+Yo(v)*w*1.49,S+Dn(v)*w*1.49],"#d1ffff",1.7)}r.beginPath(),r.arc(_,S,w*1.04,-1.97,-.44),r.strokeStyle="#a3fff1",r.lineWidth=1.6,r.stroke(),r.globalAlpha=1}else if(d==="tracks"){let M=Math.sign(g),v=Math.abs(w);for(let b=0;b<2;b++)u([_+M*v*(.84+b*.3),S+v*(.19+b*.22)],[_+M*v*.54,S+v*.14],[_+M*v*.22,S],"#fff0c4bf",1.5)}else if(d==="cage"){r.globalAlpha=y;for(let M=0;M<2;M++)r.beginPath(),r.ellipse(_,S+(.21-M*.62)*w,w*(.87+M*.05),w*.17,0,0,zp),r.strokeStyle=M?"#dbadecd4":"#a58aeebd",r.lineWidth=M?1.4:2,r.stroke();for(let M of[-1,1])u([_+M*w*.86,S+w*.18],[_+M*w*1.06,S-w*.09],[_+M*w*.91,S-w*.41],"#b991e8b3",1.2);r.globalAlpha=1}else if(d==="fragment"){r.fillStyle="#ffda88",r.strokeStyle="#a572a1",r.lineWidth=1;for(let M=0;M<(i?5:13);M++){let v=M*2.4+.53,b=(.28+y*(1.2+M%3*.28))*w,A=_+Yo(v)*b,T=S+Dn(v)*b+y*y*w*.47,C=w*(.056+M%3*.017)*(1-.34*y);r.beginPath(),r.moveTo(A+Yo(v)*C*2,T+Dn(v)*C*2),r.lineTo(A-Dn(v)*C,T+Yo(v)*C),r.lineTo(A+Dn(v)*C,T-Yo(v)*C),r.closePath(),r.fill(),r.stroke()}}}if(["yard","practice","rain","home"].includes(e)&&D5(n,t,e==="rain",i),!i&&t<.2){let f=1-Gt(t,0,.2),d=f*(a+100)-100;r.fillStyle="#151125",r.beginPath(),r.moveTo(0,0),r.lineTo(d+69,0),r.lineTo(d,o),r.lineTo(0,o),r.fill(),h([d+69,0],[d,o],"#e6c5a1",2)}r.restore()}function Vp(n,e,t,i,s){let r=s?e==="fall"?1.8:e==="steal"?1.87:2.17:Math.max(0,t),a=Gt(r,.1,3.65),o=[],l=[],c=(M,v,b,A,T=0,C=0,I=1,L={},N)=>n.draw("comic"+M,v,b,A,T,{t:r,...L},I,C,N);function h(M,v=0,b=0){return M&&(M.rotation.x=v,M.rotation.z=b,l.push(M)),M}let u=(M,v,b,A,T={},C=0)=>c(M,M?"yuki":"preston",v,b,A,C,1,{power:i>1,armor:Math.max(0,Math.min(3,i-1)),...T});function f(M,v,b,A=0,{y:T=0,move:C=.1,phase:I=r*10+M,pitch:L=0,roll:N=0,scale:D=1}={}){return h(c(2+M,M?"taco":"shuki",v,b,A,T,D,{move:C,run:I}),L,N)}let d=(M,v,b=1)=>c(5,"gate",M,v,0,0,b,{},12409343),p=(M,v,b,A={},T=.09)=>c(6,"king",M,v,-.16,T,b,{wind:.42,boss:!0,...A});function x(M,v,b,A=r,T=1.06){let C=.61+.024*Dn(A*1.6);return c(7,"ball",M,v,A*1.7,b-T*C,T,{t:A})}let m=(M,v,b,A,T=5430508,C=.65)=>c(16+M,"paw",v,b,A,.045,C,{},T),g=8.2,y=.29,_=.74,S=0,w=0;switch(n.start(),e){case"crypt":case"orbit":case"chains":case"drift":{let M=i===7,v=e==="chains",b=Gt(r,.08,1.6);if(g=Lt(15,10.8,a),y=M?.44:.32,S=M?.46:-.4,_=1.32,d(0,-2.7,1.24+.08*Dn(r*3)),v)p(.14,.12,1.21,{phase:!0,attack:Gt(r,1,1.54)});else{let A=M?.64+.47*Dn(r*1.74):0;h(u(0,-1.44,.34,.39,{move:.54,run:b*8,cast:M?.32:0},A),.17,-.18),h(u(1,1.18,.43,-.37,{move:.4,run:b*8+2,cast:M?0:.4},A*.66),.05,.14)}break}case"yard":{g=Lt(13.15,11.64,a),S=Lt(-.48,.04,a),w=-1.06,_=1,y=.36,u(0,-1.42,-.36,.87,{attack:(.25+r*.46)%1,kind:"cross"}),u(1,1.26,-.41,-.81,{attack:(.67+r*.46)%1,kind:"kick"});let M=Gt(r,.55,2.22),v=r%3.72,b=Hs(v,.93,.66);f(0,-2.7+.46*M,.96,.94,{move:.22,pitch:.12+.06*Dn(r*4.1)}),f(1,3.11-.62*Gt(v,.94,1.64),1.19,-1.04,{y:b*.44,move:.36+b*.54,pitch:-b*.18}),x(1.82,1.28,.24+.14*(1-Gt(r,.1,1.04)));break}case"practice":{g=7.46,S=-.12+.2*a,w=-.08,_=.63,y=.25;let M=Gt(r,.28,.88),v=Hs(r,.85,.81);u(0,-1.31+M*.27,-.2,.96,{attack:(r*.63+.2)%1,kind:"cross"}),u(1,1.16,-.34,-1,{attack:(r*.63+.61)%1,kind:"kick"}),f(0,-2.57,.93,.91,{move:.12,pitch:.16+.07*Dn(r*4.2)}),f(1,2.64-v*.28,1.15,-.65,{y:.42*v,move:.22+v*.65,pitch:-.17*v}),x(1.89,1.19,.23);break}case"rain":{let v=Math.min(r,.91),b=Gt(v,0,.91),A=Lt(.94,-.06,b),T=.35+1.56*b+.31*Dn(Bp*b);g=Lt(8.85,7.38,Gt(r,.3,1.93)),S=Lt(.29,-.04,a),_=1.02,w=-.11,y=.25,u(0,-2.05,-.53,.76,{kind:"jab",attack:.14*(1-b)}),u(1,1.98,-.6,-.72,{kind:"cross",attack:.22*(1-b)}),f(0,-1.07,.62,.71,{move:.12,pitch:Lt(.22,-.34,b),roll:-.08*b});let C=Hs(r,.49,.76);f(1,1.37-.52*Gt(r,.52,1.19),.88,-.86,{y:.58*C,move:.14+.7*C,pitch:-.32*C,roll:.06*b}),x(A,.27,T,v,1.14),r>=.91&&o.push(["freeze",A,.27,T,.27,Gt(r,.91,1.13)]);break}case"steal":{let M=Gt(r,.42,2.31),v=Gt(r,1.7,3.49);g=Lt(10.56,9.6,a),S=.22+.36*a,_=1.31,y=.3,w=-.4,d(1.47,-1.95,1.31),p(2.02,-.88,1.02,{wind:.34+.28*M});for(let b=0;b<2;b++){let A=Lt(b?-.25:-2.24,b?1.81:.58,v),T=Lt(b?.95:.7,-1.15,v),C=(b?.54:.76)*M+.32*v+.055*M*Dn(r*3+b);f(b,A,T,b?-.55:.48,{y:C,move:b?.45:.14,pitch:b?-.22:.11,roll:(b?.09:-.07)*M}),M>.02&&o.push(["cage",A,T,C+.4,.72,M*(1-v*.26)])}break}case"jump":{let M=Gt(r,.4,2.51),v=Gt(r,.76,2.91);d(.55,-2.4,1.39),g=Lt(9.84,8.33,a),S=.05+.4*a,_=1.13,y=.36,w=-1.02,u(0,Lt(-1.85,.16,M),Lt(1.36,-1.77,M),2.62,{move:1-M*.81,run:r*12,kind:"cross"},.38*Hs(r,1.41,1.04)),u(1,Lt(1.85,.93,v),Lt(1.54,-1.82,v),-2.89,{move:1-v*.81,run:r*13+.78,kind:"kick"},.53*Hs(r,1.73,1.01));break}case"sniff":{let M=Gt(r,.14,2.84),v=Hs(r,.99,.76),b=Lt(.37,-1.21,M),A=Lt(.3,-.26,M);g=Lt(6.69,6.14,a),S=Lt(.11,-.56,a),_=.43,y=.31,d(-2.35,-1.39,.79);for(let T=0;T<4;T++)m(T,1.63-T*.64,.66-T*.15,-1.6,5627116,.5);f(0,b,A,-1.79+.11*Dn(r*3),{move:.3,pitch:.27+.085*Dn(r*5.75),roll:-.05,scale:1.11}),f(1,1.78-.6*Gt(r,.97,1.79),.97,-1.23,{y:.53*v,move:.26+.68*v,pitch:-.29*v,scale:1.08}),o.push(["scent",b-.47,A-.03,.42,.41]),v>.13&&o.push(["tracks",1.59,.93,.25,.49]);break}case"city":{g=Lt(12.66,10.81,a),S=Lt(-.6,.04,a),_=.89,w=-.92,y=.24;let M=Gt(r,.12,1.29);u(0,-1.95+.46*M,-.11,.61,{run:r*8,move:.42*(1-M)}),u(1,1.06,-.56,-.59,{cast:.14+.14*Gt(r,1,2.1)});for(let v=0;v<3;v++)m(v,-.65+v*.68,.91-v*.28,.86,5695218,.57);break}case"mech":{let M=Gt(r,.18,1.4);g=Lt(9.52,8.3,a),S=-.28,_=1.1,w=-.22,y=.25,u(0,-1.27,.06,.23,{mech:!0,attack:.1+.31*M,kind:"cross"}),u(1,1.55,-.57,-.55,{cast:.22*(1-M)});break}case"magic":{let M=Gt(r,.22,1.26);g=7.65,S=.31+.16*a,w=-.1,_=.88,y=.27,u(0,-1.62,-.57,.67,{kind:"cross",attack:.13}),u(1,1.28,.18,-.46,{cast:.1+.78*M}),c(12,"link",-.13,.41,-.04,.32,.34+.77*M,{},13462015);break}case"guard":case"bait":case"fall":{let M=e==="fall",v=M?Gt(r,.46,1.56):0,b=e==="bait",A=b?Gt(r,.26,1.45):0;g=M?9.87:b?9.36:10.05,S=b?-.25:.14,_=b?1.4:1.26,w=-.44,y=b?.31:.26,d(1.62,-2.08,1.35-.51*v),(!M||v<.999)&&p(1.74+.17*v,-1.23-.46*v,1.07*(1-v*.98),{wind:.52,hit:M?Hs(r,.44,.41):0},.08+.83*v);for(let T=0;T<2;T++){let C=T?Lt(.28,-.15,A)-.09*v:-1.88-.23*v,I=.22*(1-v)+(T?.26*Hs(r,.72,.76):0);f(T,C,T?.64:.3,T?-1.08:.7,{y:I,move:T?.36:.11,pitch:T?.22*A:.15+.065*Dn(r*3),roll:T?.06:-.05,scale:1}),v<.99&&o.push(["cage",C,T?.64:.3,I+.42,.74,1-v])}if(b||M){(!M||v<.99)&&c(14,"crystal",-.89,.18,0,-.09,.54*(1-v*.92),{},14921593);let T=M?Gt(r,.39,1.67):A;x(M?Lt(-.81,-.07,T):Lt(-.13,-.81,T),.63,M?.37+.84*Hs(r,.42,1.02):.24+.16*T,M?r:Math.min(r,1.45),.95),M&&r>.39&&r<2.03&&o.push(["fragment",-.86,.23,.61,1.19,T])}break}case"reunion":case"home":{let M=e==="home",v=Gt(r,.15,1.73),b=Hs(r,.81,.72);g=M?11.94:7.69,S=-.12+.11*a,_=M?.73:.65,w=M?-.89:.04,y=M?.29:.26,h(u(0,-1.42,-.24,.34,{kind:"jab",attack:.14,cast:.15}),.12*v,-.035*v),h(u(1,1.18,-.36,-.33,{kind:"cross",attack:.18,cast:.17}),.14*v,.062*v),f(0,Lt(-2.03,-1.38,v),Lt(1.12,.49,v),.49,{move:.47*(1-v)+.09,pitch:.13-.23*v,roll:.06,scale:1.09}),f(1,Lt(2.53,1.47,v),Lt(1.08,.54,v),-.56,{y:.48*b,move:.45*(1-v)+.13,pitch:-.23*b,roll:.06*v,scale:1.08}),x(M?.11:-.22,1.27,.23,0);break}}g*=Math.max(.88,n.w/n.h/1.78),n.camera(S,w,g,y,_),n.map&&(n.level.focus(n,{t:r,link:{x:0,z:-2.7},things:[],enemies:[],plates:[],players:[],blocks:[]},S,w),!s&&t<.56&&(n.kick=0)),n.end(r),n.map&&!s&&t<.56&&n.tunnel(1-t/.56);for(let M of l)M.rotation.x=0,M.rotation.z=0;N5(n,e,r,s,o)}var qr=document.querySelector("#ui"),v3=document.querySelector("#tools"),M3="riftkin.v1",Nf=!0,rt={rare:0,wins:0,best:0,music:70,fx:80,ambience:25,voices:85,mute:!1,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches};try{Object.assign(rt,JSON.parse(localStorage.getItem(M3)||"{}"))}catch{Nf=!1}function If(){try{localStorage.setItem(M3,JSON.stringify(rt))}catch{Nf=!1}}var Qe,xe,kt="",Hr=[],Ri=0,Rc=null,Xt=!1,Rf=!1,ui=["keys","keys"],Pc=null,si=0,Wa=0,Gr=0,Pf=0,y3=0,Uf=!1,Lf=0,U5="",S3="home",_3=!1;function Ff(n){S3=n}function qp(n){let e=D1(n,rt.mute?0:rt.voices/100,kt);f3(document.hidden||!["play","comic"].includes(kt)),u3(rt.mute?0:rt.fx/100*(.4+.6*e),rt.mute?0:rt.ambience/100*e);let t=xe?.b&&kt!=="comic",i=t&&xe.active&&!xe.clear,s=kt==="win"?"win":t?i?xe.boss?"boss":"combat":"explore":"home";if(K2({dt:n,mode:s,biome:xe?.b||0,volume:rt.mute||document.hidden?0:rt.music/100*e,paused:!["title","play","comic"].includes(kt),threat:i?Math.min(1,xe.enemies.length*.085+(xe.boss?.58:0)):0}),kt==="play"){let r=[];if(xe.b){let a={x:Qe.cx,z:Qe.cz};for(let o of xe.nav.sites){let l=Math.hypot(o.x-a.x,o.z-a.z);l<22&&r.push({kind:{vault:"vault",boss:"tower",trail:"dog"}[o.role]||(xe.b===1?o.variant===2?"mill":"shrine":xe.b===2?"market":xe.b===3?"lava":xe.b===5?"crypt":xe.b===6?"vent":"tower"),pan:En((o.x-a.x)/12,-1,1),gain:1-l/22})}xe.link&&r.push({kind:"portal",pan:En((xe.link.x-a.x)/10,-1,1),gain:.84}),r.push({kind:xe.b===3?"lava":xe.b===5?"crypt":xe.b===6?"vent":"water",pan:.4,gain:En(1-xe.nav.sample(a.x,a.z)/6,0,1)})}g3({t:xe.t,biome:xe.b,combat:!!i,boss:xe.boss,reduce:rt.reduce,landmarks:r,players:xe.players.map(a=>({...a,pan:En((a.x-Qe.cx)/9,-1,1),dash:a.dodging>0}))})}}function Of(){_3||(_3=!0,c3(),$2(),L1())}function kf(){Qe&&(Qe.reduce=rt.reduce),If(),qp(.12)}function Xp(){rt.mute=!rt.mute,kf(),Of(),w3(),kt==="settings"&&Ic(Ri)}function Yp(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>{}):document.documentElement.webkitRequestFullscreen?.()}addEventListener("pointerdown",Of);addEventListener("keydown",n=>{Of(),n.code==="Tab"&&n.preventDefault(),n.code==="KeyF"&&!n.repeat&&!n.metaKey&&!n.ctrlKey&&Yp()});function w3(){let n=(t,i)=>`<button title="${t}" aria-label="${t}" tabindex="-1"><svg viewBox="0 0 24 24"><path d="${i}"/></svg></button>`;v3.innerHTML=(kt==="play"?n("Pause \xB7 Esc","M8 5v14M16 5v14"):"")+n(rt.mute?"Unmute \xB7 M":"Mute \xB7 M","M3 9h4l5-5v16l-5-5H3z "+(rt.mute?"M16 9l6 6m0-6l-6 6":"M16 8q4 4 0 8M19 4q7 8 0 16"))+n("Fullscreen \xB7 F","M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6");let e=v3.children;e[e.length-1].onclick=Yp,e[e.length-2].onclick=Xp,e.length===3&&(e[0].onclick=Yr);for(let t of e)t.onmousedown=i=>i.preventDefault()}function jo(n,e=""){ea.reset(),(kt==="comic"||n==="comic"||["title","fail","win"].includes(n))&&Za(n==="title"||n==="fail"||n==="win"),["power","draft","gear","relic"].includes(n)&&Za(),kt=n,Gr=0,Hr=[],Rc=null,Pf=0,Ri=0,qr.innerHTML=e,U5="",We.clear(),document.body.dataset.menu=!["play","comic","title"].includes(kt),document.body.dataset.active=kt==="play",w3()}function Cc(n,e=!1){if(!Hr.length)return;n=(n+Hr.length)%Hr.length,Ri!==n&&!e&&Gs("select"),Ri=n;let t=qr.querySelectorAll("[data-choice]");t.forEach((i,s)=>i.classList.toggle("selected",n===s)),t[n]&&t[n].scrollIntoView({block:"nearest"})}function Gp(n=Ri,e=1){Hr[n]&&(Of(),Gs("accept"),Hr[n][1](e))}function jp(n,e,t=0){Hr=n,Rc=e,qr.querySelectorAll("[data-choice]").forEach((i,s)=>{i.onpointermove=()=>{Ri!==s&&Cc(s)},i.onmousedown=r=>r.preventDefault(),i.onclick=r=>{let a=i.querySelector("em");Gp(s,a&&a.textContent.includes("\u2039")&&r.target===a&&r.clientX<a.getBoundingClientRect().x+a.offsetWidth/2?-1:1)}}),Cc(t,!0)}function T3(n){return'<div class="options">'+n.map(([e,,t],i)=>`<button data-choice="${i}" class="option" tabindex="-1">${e}${t?`<em>${t}</em>`:""}</button>`).join("")+"</div>"}function fs(n,e,t,i,s,r=null,a=0,o=!1){jo(n,`<section class="scrim"><div class="panel ${o?"wide":""}"><small>${e}</small><h2>${t}</h2>${i}${T3(s)}</div></section>`),jp(s,r,a)}function Xr(){xe=null,Ha(-1),Ff("home");let n=[["Solo run",()=>Wr(!1),"1P"],["Local co-op",()=>Wr(!0),"2P"],["Field guide",()=>Zp(!1),"Controls + loot"],["Settings",()=>Ic(),"Sound + display"]];jo("title",`<section class="cover"><div class="logo"><h1>RIFT<i>KIN</i></h1><b>The corgi chase</b></div>${T3(n)}<div class="foot">${rt.rare||rt.wins?rt.rare+" / 5 relics   \xB7   "+rt.wins+" rescues":"\u2191 \u2193 &nbsp; Choose &nbsp; &nbsp; <kbd>Enter</kbd> &nbsp; Select"}</div></section>`),jp(n,null)}var A3="";function E3(){return We.devices().map(n=>n.id+n.label).join("|")}function Wr(n,e=0,t=!1){A3=E3(),Xt=n;let i=We.devices();kt!=="lobby"&&kt!=="assign"&&!t&&(ui=Xt?i.length>2?[i[1].id,i[2].id]:["keys",i[1]?.id||"keys"]:[i[1]?.id||"keys","keys"]);function s(l,c){let h=We.devices(),u=h.findIndex(d=>d.id===ui[l]),f=h[(u+c+h.length)%h.length].id;f!=="keys"&&ui[1-l]===f&&(ui[1-l]=ui[l]),ui[l]=f,Wr(Xt,l+1,t)}function r(l){let c=i.find(h=>h.id===ui[l])?.label||"Reconnect";return c==="Keyboard"?l===1&&ui[0]==="keys"?"Arrows + , . /":"WASD + J K L":c}let a=[[t?"Apply & resume":"Start adventure",()=>{if(ui.slice(0,Xt?2:1).some(l=>!We.devices().find(c=>c.id===l)))return Wr(Xt,1,t);We.assign(ui[0],Xt?ui[1]:null),t?zi():Qp()},"\u25B6"],[Xt?"P1 \u2022 Preston":"P1 \u2022 Both heroes",l=>s(0,l),"\u2039 "+r(0)+" \u203A"]];Xt&&a.push(["P2 \u2022 Yuki",l=>s(1,l),"\u2039 "+r(1)+" \u203A"]),t||a.push(["Difficulty",()=>{Rf=!Rf,Wr(Xt,a.length-2)},Rf?"\u2039 Tempest \u203A":"\u2039 Adventure \u203A"]);let o=t?Yr:Xr;a.push(["Back",o]),fs(t?"assign":"lobby","Controller setup",Xt?"Local co-op":"Solo run",`<p>${Xt?"Share the keyboard or choose a controller for each sibling.":"Keyboard or mouse \u2022 Click to travel, hold right to punch. Q kick, Space dodge, E power, R special, Shift swap."} Press any pad button to connect. Use \u2190 \u2192 to change a slot.</p>`,a,o,e)}function Zp(n){let e=n?Yr:Xr,i="<table><tr><th>Action</th><th>Keys 1</th><th>Keys 2</th><th>Xbox / PS5</th></tr>"+[["Move","WASD","Arrows","Left stick / D-pad"],["Punch","J",",  /  Num 1","X / Square"],["Kick","K",".  /  Num 2","Y / Triangle"],["Dodge","L","/  /  Num 3","A / Cross"],["Laser \u2022 Portal","U",";  /  Num 4","B / Circle"],["Mech \u2022 Starburst","I","'  /  Num 5","RB / R1"],["Swap solo","O","\u2014","LB / L1"],["Pause \u2022 Skip","Esc \u2022 Tab","\u2014","Start \u2022 Select"]].map(s=>"<tr>"+s.map(r=>"<td>"+r+"</td>").join("")+"</tr>").join("")+"</table>";fs("guide","Field guide","Controls",i+"<p>Solo mouse \u2022 Left travel, right punch, Q kick, Space dodge, E power, R special, Shift swap. WASD overrides travel.</p><p>Punch twice, kick to launch, then kick to slam or punch for a flurry. Dodge on the gold diamond, then strike to counter. Evade red. Stand close to revive. G or View / Create opens the map.</p>",[["Powers & relics",()=>F5(n)],["Back",e]],e,0,!0)}function F5(n){let e=()=>Zp(n),t="<p>After the first battle, cast as Yuki, then fire as Preston within nine seconds. Reverse the order to detonate a laser mark within five seconds. In solo, swap between those steps. In dog vaults, open a portal beside each dark diamond before firing.</p><p>Defeat the second boss to unlock specials. Strike to fill the gold bar. Preston pilots a mech for 11 seconds. Yuki clears shots, blasts enemies and heals the team.</p>";t+="<table>"+al.map(([i,s],r)=>`<tr><td>${r<rt.rare?i:"Locked"}</td><td>${r<rt.rare?s:"Follow a glowing paw and open a dog vault."}</td></tr>`).join("")+"</table>",n&&(t+='<div class="info">This run &nbsp; '+(xe.discs?"Sun disc \xD7"+xe.discs+" \u2022 ":"")+[...r0.slice(1,xe.armor+1).map(i=>i[0]),...xe.build.map(i=>ia[i][0])].join(" \u2022 ")+"</div>"),fs("guide","Field guide","Rift gear",t,[["Back",e]],e,0,!0)}function Ic(n=0){let e=xe?Yr:Xr;function t(i,s,r){rt[i]=rt[i]===100&&r>0?0:rt[i]===0&&r<0?100:En(rt[i]+r*10,0,100),kf(),Ic(s)}fs("settings","Preferences","Settings","<p>Use \u2190 \u2192 to adjust levels. M toggles sound. F toggles fullscreen.</p>",[["Music",i=>t("music",0,i),"\u2039 "+rt.music+"% \u203A"],["Effects",i=>t("fx",1,i),"\u2039 "+rt.fx+"% \u203A"],["Ambience",i=>t("ambience",2,i),"\u2039 "+rt.ambience+"% \u203A"],["Voices",i=>t("voices",3,i),"\u2039 "+rt.voices+"% \u203A"],["Sound",Xp,rt.mute?"Muted":"On"],["Reduce motion",()=>{rt.reduce=!rt.reduce,kf(),Ic(5)},rt.reduce?"On":"Off"],["Fullscreen",Yp],["Back",e]],e,n)}function Yr(){if(xe){if(We.lost())return $p();fs("pause",sa[xe.b]+"  /  "+xe.name,"Paused",`<p>${We.owner(0)}${Xt?" &nbsp; + &nbsp; "+We.owner(1):""} &nbsp; \u2022 &nbsp; ${Kp(xe.time)}</p>`,[["Resume",zi],["Field guide",()=>Zp(!0),"Controls + gear"],["Controllers",()=>Wr(Xt,0,!0)],["Settings",()=>Ic()],["Restart run",()=>b3(!1)],["Title screen",()=>b3(!0)]],zi)}}function b3(n){fs("confirm","Leave this run?",n?"Return to title":"Restart run","<p>Run upgrades will reset. You keep the rare relics found in dog vaults.</p>",[["Keep playing",zi],[n?"Return to title":"Restart",n?Xr:()=>Qp(!0)]],Yr)}function $p(){fs("lost","Input paused","Controller lost","<p>Reconnect the controller and press a button, or choose another device. Your run is safe.</p>",[["Resume",()=>{We.lost()||zi()}],["Change controllers",()=>Wr(Xt,0,!0)],["Return to title",Xr]])}function Kp(n){return Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")}function O5(){return`<div class="info">${Kp(xe.time)} &nbsp; \u2022 &nbsp; ${xe.kills} foes &nbsp; \u2022 &nbsp; ${xe.links} links &nbsp; \u2022 &nbsp; ${xe.chests} vaults</div>`}var Hp=-2,Wp=-2;function z5(n,e){if(n==="voice"){Wc(e.id,e.priority);return}if(n==="hit"&&xe.t>Wp&&e.creature&&(Wp=xe.t+.89+.99*Math.random(),Gs("grunt",En((e.x-Qe.cx)/12,-1,1),{...e,strength:.75,distance:Math.hypot(e.x-Qe.cx,e.z-Qe.cz)})),n==="hit"&&xe.t-Hp<.052){Qe.signal(n,e);return}n==="hit"&&(Hp=xe.t);let t={super:"team2",link:"team",mech:"mechup",portal:"portal",laser:"laser",counterSuccess:"counter"}[n];if(t&&Wc(t,t==="team2"?3:1),n==="room"){Uf=!0,Pc=null;return}if(n==="notice"){Pc={...e,until:xe.t+e.dur};return}if(n==="save"){If();return}Qe.signal(n,e);let i={lift:"uppercut",drop:"slam",ricochet:"mechHit",super:"howl"}[n]||(n==="swing"?e.m?"mechHit":["kick","spin"].includes(e.kind)?e.kind:e.kind==="cross"?"cross":"punch":n==="hit"&&e.crit?"crit":n);["beam","ring"].includes(i)||Gs(i,En((e.x-Qe.cx)/12,-1,1),{...e,distance:Math.hypot(e.x-Qe.cx,e.z-Qe.cz)})}function Jp(){Uf=!1,Qe.sceneFor(xe.b,xe.r,xe.seed,xe.b?xe.nav:null),Ha(xe.b),Ff(xe.b?xe.boss?"rift":"chase":"home"),xe.boss&&Gs("boss")}function Qp(n=!1){if(!Qe)try{Qe=new bf}catch(e){console.error(e),fs("error","Graphics","WebGL 2 required","<p>Open this game with hardware acceleration in a current desktop browser.</p>",[["Back",Xr]]);return}Za(!0),Wp=Hp=-2,Qe.reduce=rt.reduce,xe=new jc(Xt,Number(new URLSearchParams(location.search).get("seed"))||Math.floor(Math.random()*2147483647),rt,z5,Rf),Jp(),n?(xe.room(1,0),zi()):zf(0)}function zi(){if(We.lost())return $p();Uf&&Jp(),Qe.step(xe,0),Lf=0,jo("play",'<section class="hud"></section>'),xe.mode="play",ea.update(xe,Qe,We.soloKeys()&&!Xt),P3(!0)}function zf(n,e=0){si=n,Wa=e;let[t,i,s,r]=Ec[si][e],a=t==="home"?0:t==="sniff"||t==="city"?2:t==="mech"||t==="magic"?3:t==="guard"||t==="bait"?4:xe.b;n>=6&&(a=n-1),(!Wa||t==="home")&&Qe.sceneFor(a,0,xe.seed,a>=5?Hc(a,xe.seed):null),Ha(a),Ff(si===5||si<2?"home":"chase"),["sniff","yard","reunion","guard"].includes(t)&&Gs("bark"),["jump","steal","fall"].includes(t)&&Gs("gate"),jo("comic",`<section class="comic"><div class="cap">${r}</div><div class="speech"><h3>${i}</h3><p>${s}</p></div><div class="next"><button>Next &nbsp; \u203A</button><button>Skip &nbsp; \xB7 &nbsp; Tab</button></div></section>`),Wc(t,5,!0),qr.querySelector(".next").children[0].onclick=()=>Df(!1),qr.querySelector(".next").children[1].onclick=()=>Df(!0)}function Df(n){if(!n&&Wa<Ec[si].length-1){zf(si,Wa+1);return}if(si===5){C3(!0);return}xe.room(si>=6?si-1:si,0),zi()}function C3(n){n||(rt.lost=!0,If()),n&&(rt.wins++,rt.best=rt.best?Math.min(rt.best,Math.ceil(xe.time)):Math.ceil(xe.time),If()),Ha(-1),Ff("home"),Gs(n?"win":"fail"),fs(n?"win":"fail",n?"Monroe, Washington":sa[xe.b]+" \u2022 "+xe.name,n?"Both pups home!":"Rift closed",O5()+`<p>${n?"Shuki and Taco are safe. Best rescue time "+Kp(rt.best)+".":"The pack needs you. Dodge through red marks and focus the crystal nests first."} ${rt.rare} of 5 rare relics ${Nf?"saved":"held this session"}.</p>`,[[n?"New run":"Retry run",()=>Qp(!0),"Fresh route"],["Title screen",Xr]])}var B5=["M10 27 6 13 11 9 16 18 14 6 21 5 24 17 23 4 30 5 31 18 33 8 39 11 38 28 31 41 15 41Z M15 24 31 20 31 26 23 29","M27 4 39 12 31 30 42 36 39 43 7 38 5 30 17 27Z M18 27 28 30","M5 11 17 11 27 23 17 37 5 37 15 23Z M24 11 35 11 45 23 35 37 24 37 34 23Z","M5 14H43V40H5Z M16 14V8H32V14 M21 19H27V24H32V30H27V35H21V30H16V24H21Z","M27 3 6 27 20 27 17 45 42 17 28 17 36 3Z","M24 2 29 17 44 10 35 24 45 37 29 32 24 46 19 31 3 37 12 24 4 11 19 17Z","M24 42 5 22 5 12 12 6 19 7 24 14 30 7 37 6 43 12 43 22Z M10 22H18L22 16 26 29 30 22H38","M12 4 22 14 29 2 31 17 46 17 34 26 42 41 26 34 18 46 16 31 3 31 12 22 4 12 17 17Z","M24 2 43 23 24 46 5 23Z M5 23H43 M24 2 16 23 24 46 32 23Z","M15 5 42 5 35 15 9 15Z M10 19 37 19 30 29 4 29Z M5 33 32 33 25 43 1 43Z","M24 3 43 10 40 28 34 37 24 45 14 37 8 28 5 10Z M24 9V38L34 27 36 14Z","M24 2 43 13 43 35 24 46 5 35 5 13Z M24 11 35 18 35 30 24 37 13 30 13 18Z"];function V5(n){return'<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true"><path d="'+B5[n]+'"/></svg>'}function R3(){let n=xe.mode;if(n==="story")return zf({3:6,5:7,6:4}[xe.b]||xe.b+1);if(n==="fail")return C3(!1);if(n==="power"){let e=We.label(0,"power"),t=We.label(Xt?1:0,"power");return fs(n,"Power unlocked","Rift link",`<p><strong>Yuki</strong> opens a portal with ${t}. <strong>Preston</strong> fires his new laser gauntlet with ${e}. The portal splits the beam across enemies. Collect two \u25C6 seals to challenge the guardian. Open the map with G or View / Create.</p><div class="info">${Xt?"P2 portal \u2192 P1 laser":"Swap with "+We.label(0,"swap")+(We.soloKeys()?" or Shift":"")+" between casts."} &nbsp; \u2022 &nbsp; 9 second window</div>`,[["Choose upgrade",()=>{xe.draft(),R3()}]])}if(n==="draft"){let e=xe.choices.map((t,i)=>`<button class="card" data-choice="${i}"><small>${ia[t][4]}</small>${V5(t)}<h3>${ia[t][0]}</h3><p>${ia[t][1]}</p></button>`).join("");return jo(n,`<section class="scrim"><div class="panel wide"><small>${sa[xe.b]} &nbsp; / &nbsp; Landmark secured</small><h2>Choose your upgrade</h2><div class="cards">${e}</div><p>${Xt?"Both siblings gain this upgrade.":"Keep it for this run."} &nbsp; \u2190 \u2192 Choose &nbsp; \u2022 &nbsp; Enter / A / Cross</p></div></section>`),jp(xe.choices.map(t=>["",()=>{xe.award(t),zi()}]),null)}if(n==="gear"||n==="relic"){let e=n==="gear",[t,i]=e?r0[xe.armor]:al[rt.rare-1];!e&&xe.repeatRelic&&(t="Relic set complete",i="All five relics are active. This chest restores 40 HP.");let s=e&&xe.armor===2?"Your special is ready! Use "+We.label(0,"special")+" for Preston\u2019s mech or "+We.label(Xt?1:0,"special")+" for Yuki\u2019s starburst. Karate recharges both.":e&&xe.armor===3?"Build Rift Storm with karate and linked beams. At 100%, link again to unleash six storm strikes.":e?"Armor stacks for the rest of this run.":Nf?"Saved for future runs on this browser.":"Browser saving is unavailable. This lasts for this session.";fs(n,e?"Magical armor":"Rare relic  \u2022  "+rt.rare+" / 5",t,`<p>${i}</p><div class="info">${s}</div>`,[["Continue",()=>{xe.exitDoors(),zi()}]])}}function P3(n=!1){!n&&xe.t<Lf||(Lf=xe.t+.075,U1(qr.firstChild,xe,Pc,I3))}function I3(){if(kt!=="play"||!xe.b)return;let n=xe.nav.sites.filter(e=>e.discovered).length;jo("map",`<section class="scrim"><div class="mapbox"><h2>${sa[xe.b]} &nbsp; / &nbsp; ${n} of ${xe.nav.sites.length} discovered</h2><div class="row">\u25C6 Collect two seals &nbsp; \u2022 &nbsp; \u265B Find the guardian &nbsp; \u2022 &nbsp; \u2715 Breakable passage &nbsp; \u2022 &nbsp; Route ${xe.seed}</div><canvas width="1100" height="660"></canvas><button>Return &nbsp; / &nbsp; G</button></div></section>`),qc(qr.querySelector("canvas"),xe,!0),qr.querySelector("button").onclick=Rc=zi,Gs("select")}function G5(n){if(We.poll(),Gr+=n,We.takeMute()&&Xp(),kt==="play"){if(We.lost())return $p();if(We.tap("pause"))return Yr();if(xe.b&&(We.tap("map")||We.tap("skip")))return I3();if(!xe.b&&We.tap("skip")){zf(1);return}for(ea.update(xe,Qe,We.soloKeys()&&!Xt),Pf+=n;Pf>=1/60&&(xe.tick(.016666666666666666,[ea.wrap(We.player(0),xe),We.player(1)])&&We.end(),Pf-=1/60,xe.mode==="play"););Uf&&(Jp(),Lf=0),Qe.notice=Pc&&Pc.until>xe.t,Qe.step(xe,n),ea.paint(xe,Qe),xe.mode!=="play"?R3():P3();return}if(kt==="map"&&["ok","back","map","skip","pause"].some(e=>We.tap(e)))return zi();if(kt==="comic"){if(document.hidden){Gr-=n;return}Vp(Qe,Ec[si][Wa][0],Gr,si,rt.reduce),We.tap("skip")||We.tap("back")?Df(!0):(We.tap("ok")||Gr>6.7&&(!t0().playing||Gr>9))&&Df(!1)}else{if((kt==="lobby"||kt==="assign")&&A3!==E3()){let i=We.devices().map(s=>s.id);kt==="lobby"&&ui[0]==="keys"&&(!Xt||ui[1]==="keys")&&(ui=Xt?i.length>2?[i[1],i[2]]:["keys",i[1]||"keys"]:[i[1]||"keys","keys"]),Wr(Xt,Ri,kt==="assign");return}let e=We.tap("left")?-1:We.tap("right")?1:0;We.tap("back")&&Rc?Rc():kt==="pause"&&We.tap("pause")?zi():We.tap("up")?Cc(Ri-1):We.tap("down")?Cc(Ri+1):e?["lobby","assign","settings"].includes(kt)&&Hr[Ri]?.[2]?.includes("\u2039")?Gp(Ri,e):Cc(Ri+e):We.tap("ok")&&Gp()}We.end()}function L3(n){let e=Math.min(.083,Math.max(0,(n-y3)*.001));y3=n,qp(e),G5(e),requestAnimationFrame(L3)}addEventListener("resize",()=>{Qe&&(Qe.resize(),xe&&(kt==="comic"||kt==="win"?Vp(Qe,Ec[si][Wa][0],Gr,si,rt.reduce):Qe.step(xe,0)))});addEventListener("blur",()=>{kt==="play"&&Yr()});document.addEventListener("visibilitychange",()=>{document.hidden&&kt==="play"&&Yr(),qp(1)});kf();Xr();requestAnimationFrame(L3);location.hash==="#inspect"&&(window.riftSnapshot=()=>({screen:kt,cut:si,panel:Wa,cursor:Ri,age:Gr,duo:Xt,save:{...rt},track:S3,playing:J2(),voice:t0(),pointer:ea.inspect(),camera:Qe?{tx:Qe.tx,tz:Qe.tz,cy:Qe.cy,depth:Qe.map?Qe.depth:0,s:Qe.s,sin:Qe.sin,cos:Qe.cos,w:Qe.w,h:Qe.h}:null,owners:[We.owner(0),We.owner(1)],devices:We.devices(),render:Qe?{...Qe.gl.info.render,...Qe.gl.info.memory,fx:Qe.fx.length}:null,run:xe?JSON.parse(JSON.stringify(xe,(n,e)=>n==="emit"||n==="nav"||n==="pack"||n==="scheduled"?void 0:e)):null}),window.riftMotion=()=>{if(!Qe)return null;let n=Qe.kinetics.inspect(),e=i=>({...i,pixel:[Qe.X(i.x,i.z,i.y),Qe.Y(i.z,i.y)]}),t={...n,casings:n.casings.map(e),fragments:n.fragments.map(e)};return{blur:Qe.velocity.inspect(),debris:t,reduced:!!Qe.reduce}},window.riftAtlas=()=>xe?.nav?.sites?JSON.parse(JSON.stringify({sites:xe.nav.sites,edges:xe.nav.edges,walls:xe.nav.walls},(n,e)=>n==="pack"||n==="scheduled"?void 0:e)):null,window.riftWaypoint=(n,e)=>({...xe.nav.steer(n,e)}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
