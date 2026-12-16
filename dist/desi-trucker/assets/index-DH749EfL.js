(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`desi-trucker:v1`,t=1/60,n={wheelbase:3.9,hitchBack:.8,cabLen:6.2,cabWid:2.4,cabCenter:1.9,trailerLen:12.5,trailerWid:2.5,kingpinFromFront:.6,trailerAxle:9.8,jackknife:70*Math.PI/180,accel0:1.9,powerK:14,vmax:24.3,revMax:5,revSlow:2.6,revAccel:2.2,revBrake:5,brake:4.4,brakeTau:.1,handbrake:6,coast:.35,drag:7e-4,engineBrake:.8,steerMax:.6,latAccel:4.5,understeer:.6,steerRate:2.4,steerSlowV:3,steerRateMin:.2,steerCentre:1.6,shiftTime:.4,offroadMax:8,tank:100,fuelPerM:.0165,fuelIdle:.004},r={laneW:3.6,median:1.2,laneEast:[6.6,3],laneWest:[-6.6,-3],shoulderEdge:10.9,railY:11.4,start:0,end:3100,limitKmh:80,ticketKmh:84,bumpAt:[{x:668,amp:.7},{x:676,amp:.7},{x:684,amp:.7},{x:820,amp:.6},{x:828,amp:.6}]},i={idle:600,redline:2400,governor:2250,cylinders:6,ratios:[.1,.16,.24,.35,.49,.66,.84,1],revRatio:.31,upBase:1650,upThrottle:400,downRpm:1e3,shiftCool:.5},a={gap:1.3,minKmh:50,hold:.2,perfectGap:.6,mults:[1,1.2,1.5,2,3],bleed:3,bankBase:500},o={width:4.2,depth:14,zone:25,finishDepth:.9,stillTime:1},s={gameMinPerSec:.25},c={pos:.9,ang:20*Math.PI/180,posEasy:1.7,angEasy:38*Math.PI/180,speed:3},l={loan:44e4,kist:84e3,kistWeek1:55e3,lateFeeRate:.1,loadsPerWeek:4,onTimeRate:.2,lateRatePerMin:.02,lateMaxRate:.6,starBonus:1500,nearMissBonus:600,towFee:4500,towMinutes:60,ticketFee:1500,fuelPrice:40,damageRate:90,cargoRate:120,abandonFee:2500,wreckFee:12e3,startCash:8e3},u={kinds:{hatch:{len:3.7,wid:1.65,w:[4,4],v:null,mult:1,honk:.1},sedan:{len:4.2,wid:1.72,w:[2,3],v:null,mult:1,honk:.1},suv:{len:4.4,wid:1.8,w:[1.5,4],v:null,mult:1,honk:.15},pickup:{len:5,wid:1.75,w:[1.5,.5],v:null,mult:.9,honk:.4},van:{len:4.6,wid:1.65,w:[.4,0],v:null,mult:.85,honk:.2},tempo:{len:4.4,wid:1.7,w:[2.4,0],v:[44,58],mult:1,honk:.35},auto:{len:2.7,wid:1.4,w:[1,0],v:[32,42],mult:1,honk:.4},tractor:{len:9.2,wid:2.2,w:[.5,0],v:[22,30],mult:1,honk:0},bus:{len:11,wid:2.5,w:[1.2,.5],v:[56,70],mult:1,honk:.55},bike:{len:2,wid:.8,w:[3,.5],v:[40,65],mult:1,honk:.05},truck:{len:8.8,wid:2.45,w:[2.4,.6],v:[50,64],mult:1,honk:.55}},carPaint:[0xf4f4f0,0xf4f4f0,0xf4f4f0,0xc4c8cc,0xc4c8cc,0xc62828,8000548,4869973,3104158,1842980],autoPaint:[0xf2c230,3055189],tractorPaint:[0xc0392b,3039144,0xe8731a],truckPaint:[0xf2c230,3055189,3108789,0xe8731a,0xd0342c],tempoPaint:[0xf4f4f0,3108789,3055189,0xf2c230],bikePaint:[0xc62828,1842980,3104158,0xc4c8cc],wrongSideKmh:7,wrongSideChance:.012},d={vmax:.55,accelPct:.1,brake:.5},f=e=>440*2**((e-69)/12),p={air:{notes:[[349,0,0],[440,0,0]],sustain:!0},bhangra:{notes:[[f(67),0,.14],[f(67),.16,.1],[f(72),.3,.22],[f(70),.56,.12],[f(67),.7,.12],[f(65),.84,.12],[f(67),.98,.34]],sustain:!1},trill:{notes:[[f(69),0,.09],[f(71),.1,.09],[f(73),.2,.09],[f(76),.3,.09],[f(73),.42,.09],[f(76),.52,.09],[f(81),.64,.4]],sustain:!1},dhol:{notes:[[f(55),0,.2],[f(55),.26,.12],[f(60),.4,.2],[f(55),.66,.12],[f(60),.8,.12],[f(64),.94,.12],[f(60),1.08,.36]],sustain:!1}},m=[[72,1],[72,1],[79,1],[79,1],[81,1],[81,1],[79,2],[77,1],[77,1],[76,1],[76,1],[74,1],[74,1],[72,2],[0,3]],h=.2,g=new WeakMap;function _(e){let t=g.get(e);if(t)return t;t=e.createBuffer(1,Math.floor(e.sampleRate*2),e.sampleRate);let n=t.getChannelData(0),r=777;for(let e=0;e<n.length;e++)r=r*1664525+0x3c6ef35f>>>0,n[e]=r/4294967296*2-1;return g.set(e,t),t}function v(e,t,n,r,i,a=160){let o=new Float32Array(a+1),s=new Float32Array(a+1);for(let e=1;e<=a;e++){let a=Math.exp(-.5*(2*Math.PI*e*n)**2),c=0,l=0;for(let n=0;n<t;n++){let a=n/t+(i[n]??0),o=r[n%r.length]??1;c+=o*Math.cos(2*Math.PI*e*a),l+=o*Math.sin(2*Math.PI*e*a)}o[e]=c*a,s[e]=l*a}return e.createPeriodicWave(o,s)}var y=class{c;engineGain;engBus;sfxBus;eng=null;constructor(e,t,n=.32){this.c=e,this.engineGain=n,this.engBus=e.createGain(),this.engBus.gain.value=n,this.engBus.connect(t),this.sfxBus=e.createGain(),this.sfxBus.gain.value=1,this.sfxBus.connect(t)}tone(e,t,n,r,i,a,o=this.sfxBus){let s=this.c,c=s.createOscillator(),l=s.createGain();c.type=r,c.frequency.setValueAtTime(e,t),a&&c.frequency.exponentialRampToValueAtTime(a,t+n),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(i,t+.01),l.gain.exponentialRampToValueAtTime(1e-4,t+n),c.connect(l).connect(o),c.start(t),c.stop(t+n+.03)}burst(e,t,n,r,i,a=1,o=`bandpass`,s=this.sfxBus){let c=this.c,l=c.createBufferSource();l.buffer=_(c),l.loop=!0;let u=c.createBiquadFilter();u.type=o,u.Q.value=a,u.frequency.setValueAtTime(r,e),u.frequency.exponentialRampToValueAtTime(Math.max(40,i),e+t);let d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(n,e+t*.25),d.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(u).connect(d).connect(s),l.start(e,e*7.31%1.5),l.stop(e+t+.05)}engineOn(e=this.c.currentTime){if(this.eng)return;let t=this.c,n=[],r=(e,r=100)=>{let i=t.createOscillator();return i.type=e,i.frequency.value=r,n.push(i),i},a=e=>{let n=t.createGain();return n.gain.value=e,n},o=(e,n,r=1)=>{let i=t.createBiquadFilter();return i.type=e,i.frequency.value=n,i.Q.value=r,i},s=()=>{let e=t.createBufferSource();return e.buffer=_(t),e.loop=!0,n.push(e),e},c=r(`sine`);c.setPeriodicWave(v(t,6,.014,[1,.8,.96,.7,1,.86],[0,.004,-.003,.005,-.004,.002]));let l=r(`sine`);l.setPeriodicWave(v(t,6,.006,[1,.9,1,.8,1,.9],[0,0,0,0,0,0],60));let u=o(`highpass`,38,.7);c.connect(u);let d=a(1e-4),f=o(`lowpass`,500,.9),p=a(.9);u.connect(f),f.connect(p),p.connect(d);let m=o(`bandpass`,170,2.2),h=o(`bandpass`,420,2.8),g=o(`bandpass`,900,2.2),y=a(1.1),b=a(.5),x=a(.15);u.connect(m),u.connect(h),u.connect(g),m.connect(y),h.connect(b),g.connect(x),y.connect(d),b.connect(d),x.connect(d);let S=r(`sine`),C=r(`triangle`),w=a(.3),T=a(.18);S.connect(w),C.connect(T),w.connect(d),T.connect(d);let E=r(`sine`,3.3),D=r(`sine`,5.1),O=a(0);E.connect(O),D.connect(O),O.connect(d.gain);let k=a(1);d.connect(k),k.connect(this.engBus);let A=s(),j=o(`bandpass`,2400,1.3),M=a(1e-4),N=a(.5),P=a(.5);l.connect(P),P.connect(N.gain),A.connect(j),j.connect(N),N.connect(M),M.connect(this.engBus);let ee=r(`sine`,2200),F=r(`sine`,4400),te=o(`bandpass`,3e3,1.2),ne=a(1e-4),re=a(.35);ee.connect(te),F.connect(re),re.connect(te),te.connect(ne),ne.connect(this.engBus);let ie=s(),ae=o(`bandpass`,120,2.5),oe=a(.5),I=a(1e-4),se=a(.5);l.connect(se),se.connect(oe.gain),ie.connect(ae),ae.connect(oe),oe.connect(I),I.connect(this.engBus);let L=s(),ce=o(`lowpass`,220,.7),le=a(1e-4);L.connect(ce),ce.connect(le),le.connect(this.engBus);let ue=s(),de=o(`bandpass`,900,.6),fe=a(.5),pe=a(1e-4),me=r(`square`,37),he=a(.5);me.connect(he),he.connect(fe.gain),ue.connect(de),de.connect(fe),fe.connect(pe),pe.connect(this.engBus);let ge=s(),_e=o(`bandpass`,700,.5),ve=a(1e-4);ge.connect(_e),_e.connect(ve),ve.connect(this.engBus);for(let t of n)t.start(e);this.eng={pulse:c,sub:S,sub2:C,tick:l,lopeA:E,lopeB:D,body:f,fm2G:b,fm3G:x,lopeD:O,main:d,dip:k,clatG:M,clatF:j,turboO:ee,turboO2:F,turboG:ne,turboF:te,ebG:I,ebF:ae,roadG:le,roadF:ce,gravG:pe,windG:ve,srcs:n},this.setEngine({rpm:i.idle,throttle:0,speed:0,boost:0,brake:0,rough:!1},e,.005)}engineOff(e=this.c.currentTime){let t=this.eng;if(t){this.eng=null;for(let n of[t.main,t.clatG,t.turboG,t.ebG,t.roadG,t.gravG,t.windG])n.gain.cancelScheduledValues(e),n.gain.setTargetAtTime(1e-4,e,.03);for(let n of t.srcs)try{n.stop(e+.3)}catch{}}}setEngine(e,t=this.c.currentTime,n=.06){let r=this.eng;if(!r)return;let a=Math.max(i.idle*.8,Math.min(i.redline,e.rpm)),o=a/120,s=a/20,c=Math.max(0,1-(a-i.idle)/500),l=(a-i.idle)/(i.redline-i.idle),u=e.throttle,d=(e,r,i=n)=>{e.setTargetAtTime(r,t,i)};d(r.pulse.frequency,o),d(r.tick.frequency,o),d(r.sub.frequency,s),d(r.sub2.frequency,s*2),d(r.body.frequency,330+l*500+u*700),d(r.main.gain,.5+u*.38+l*.2-(e.brake>.3?.1:0)),d(r.fm2G.gain,.4+u*.7),d(r.fm3G.gain,.1+u*.5),d(r.lopeD.gain,c*.16,.1),d(r.lopeA.frequency,3+c*1.4),d(r.lopeB.frequency,4.7+c*.9),d(r.clatG.gain,.05+c*.2+u*.12*(1-l*.6)),d(r.clatF.frequency,1700+l*1600+u*600),d(r.turboG.gain,1e-4+e.boost*e.boost*.045,.12),d(r.turboO.frequency,1800+e.boost*3600+l*600,.1),d(r.turboO2.frequency,3600+e.boost*7200+l*1200,.1),d(r.turboF.frequency,2600+e.boost*3200,.1),d(r.ebG.gain,1e-4+e.brake*(.12+l*.22),.12),d(r.ebF.frequency,90+l*160);let f=Math.abs(e.speed);d(r.roadG.gain,1e-4+Math.min(1,f/24)*(e.rough?.14:.07),.15),d(r.roadF.frequency,160+Math.min(1,f/24)*260),d(r.gravG.gain,1e-4+(e.rough?Math.min(1,f/8)*.1:0),.15),d(r.windG.gain,1e-4+Math.min(.045,f/28*(f/28)*.045),.2)}shift(e=this.c.currentTime,t=!0){let n=this.eng;n&&(n.dip.gain.cancelScheduledValues(e),n.dip.gain.setValueAtTime(1,e),n.dip.gain.linearRampToValueAtTime(.45,e+.06),n.dip.gain.linearRampToValueAtTime(1,e+.4)),this.burst(e+.05,.22,t?.05:.035,3500,1800,1.2,`bandpass`,this.engBus),this.tone(t?95:120,e+.02,.1,`sine`,.05,t?70:90,this.engBus)}hiss(e=this.c.currentTime,t=1){let n=.16+.2*t;this.burst(e,.75+t*.3,n,6500,3500,.7,`highpass`),this.burst(e,.5,n*.7,4200,2200,.9,`bandpass`),this.tone(180,e,.08,`triangle`,.06,120)}bump(e=this.c.currentTime,t=1){this.tone(95,e,.22,`sine`,.34*t,42),this.burst(e,.2,.3*t,700,110,.8,`lowpass`),this.burst(e+.1,.35,.05*t,1400,500,2,`bandpass`),this.burst(e+.36,.18,.2*t,600,90,.8,`lowpass`),this.tone(70,e+.36,.16,`sine`,.16*t,40)}tick(e=this.c.currentTime,t=!0){this.tone(t?1900:1450,e,.012,`square`,.06),this.burst(e,.02,.05,3400,2e3,1,`bandpass`),this.tone(t?700:600,e+.004,.03,`triangle`,.045)}hornVoice(e,t,n){let r=this.c,i=r.createGain(),a=r.createGain();a.gain.value=1;let o=r.createWaveShaper(),s=new Float32Array(257);for(let e=0;e<257;e++){let t=(e-128)/128;s[e]=Math.tanh(t*2.2)/Math.tanh(2.2)}o.curve=s,a.connect(o);let c=r.createBiquadFilter();c.type=`bandpass`,c.frequency.value=760,c.Q.value=2.4;let l=r.createBiquadFilter();l.type=`bandpass`,l.frequency.value=1450,l.Q.value=3;let u=r.createBiquadFilter();u.type=`lowpass`,u.frequency.value=2600,u.Q.value=.6;let d=r.createGain();d.gain.value=1.2;let f=r.createGain();f.gain.value=.9;let p=r.createGain();p.gain.value=.55,o.connect(c),c.connect(d),o.connect(l),l.connect(f),o.connect(u),u.connect(p),d.connect(i),f.connect(i),p.connect(i),i.connect(this.sfxBus);let m=[];for(let n of e)for(let[i,o,s]of[[`sawtooth`,-6,.5],[`square`,5,.32],[`sawtooth`,9,.3]]){let c=r.createOscillator();c.type=i,c.detune.value=o,c.frequency.setValueAtTime(n*.93,t),c.frequency.exponentialRampToValueAtTime(n,t+.07);let l=r.createGain();l.gain.value=s/e.length,c.connect(l),l.connect(a),c.start(t),m.push(c)}return i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(n*1.25,t+.03),i.gain.exponentialRampToValueAtTime(n,t+.09),{stop:e=>{i.gain.cancelScheduledValues(e),i.gain.setValueAtTime(n,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.07);for(let t of m)try{t.stop(e+.1)}catch{}}}}hornTune(e,t=this.c.currentTime,n=1){let r=p[e]??p.air;if(r.sustain)return this.hornVoice(r.notes.map(e=>e[0]),t,.34).stop(t+n),n;let i=0;for(let[e,n,a]of r.notes)this.hornVoice([e,e*1.5],t+n,.26).stop(t+n+a),i=Math.max(i,n+a);return i}hornHold(e,t=this.c.currentTime){let n=p[e]??p.air,r=this.hornVoice(n.notes.map(e=>e[0]),t,.34);return{stop:(e=this.c.currentTime)=>r.stop(e)}}reverseStep(e,t){let[n,r]=m[e%m.length],i=r*h;return n>0&&this.piezo(f(n),t,i*.82),i}piezo(e,t,n){let r=this.c,i=r.createOscillator();i.type=`square`,i.frequency.value=e;let a=r.createOscillator();a.type=`square`,a.frequency.value=e*2.003;let o=r.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.09,t+.006),o.gain.setValueAtTime(.09,t+n-.02),o.gain.exponentialRampToValueAtTime(1e-4,t+n);let s=r.createBiquadFilter();s.type=`bandpass`,s.frequency.value=2300,s.Q.value=1.1;let c=r.createGain();c.gain.value=.3,i.connect(s),a.connect(c),c.connect(s),s.connect(o),o.connect(this.sfxBus),i.start(t),i.stop(t+n+.02),a.start(t),a.stop(t+n+.02)}ambientHonk(e=this.c.currentTime,t=1,n=.5){let r=this.c,i=r.createBiquadFilter();i.type=`lowpass`,i.frequency.value=1800-n*1e3,i.Q.value=.5;let a=r.createGain();if(a.gain.value=.2*(1-n*.6),i.connect(a),a.connect(this.sfxBus),t===0)for(let t of[0,.2])this.tone(1180,e+t,.13,`square`,.35,1120,i);else t===1?(this.tone(410,e,.45,`square`,.4,400,i),this.tone(520,e,.45,`square`,.25,510,i)):(this.tone(311,e,.9,`sawtooth`,.45,305,i),this.tone(392,e,.9,`sawtooth`,.4,385,i),this.tone(622,e,.9,`square`,.12,610,i))}play(e,t=0,n=this.c.currentTime){switch(e){case`near`:this.burst(n,.5,.35,300+t*500,2800+t*1500,1.2),this.tone(500+t*160,n,.18,`triangle`,.12,900+t*250);break;case`crunch`:this.burst(n,.35,.6,2500,200,.6),this.tone(90,n,.3,`sawtooth`,.3,40),this.burst(n+.05,.25,.3,4e3,600,2);break;case`coin`:this.tone(988,n,.1,`square`,.1),this.tone(1319,n+.07,.18,`square`,.1);break;case`total`:[523,659,784,1047].forEach((e,t)=>this.tone(e,n+t*.09,.3,`triangle`,.14));break;case`lost`:this.tone(330,n,.25,`sawtooth`,.13,220),this.tone(247,n+.22,.35,`sawtooth`,.13,150);break;case`perfect`:[523,659,784,1047,1319].forEach((e,t)=>this.tone(e,n+t*.08,.5,`triangle`,.16));break;case`dock`:this.burst(n,.2,.4,300,60,1,`lowpass`),this.tone(70,n,.25,`sine`,.35,45),this.hiss(n+.15,.7);break;case`thunk`:this.tone(120,n,.15,`sine`,.3,60);break;case`siren`:for(let e=0;e<4;e++)this.tone(e%2?700:950,n+e*.14,.14,`square`,.1);break;case`click`:this.tone(660,n,.05,`square`,.07);break;case`radio`:this.tone(1500,n,.04,`square`,.05),this.tone(1100,n+.05,.05,`square`,.04);break;case`moose`:this.tone(140,n,.5,`sawtooth`,.14,100),this.tone(150,n,.5,`square`,.05,90);break;case`tow`:this.tone(400,n,.2,`square`,.1),this.tone(300,n+.25,.3,`square`,.1);break;case`slam`:this.burst(n,.18,.5,600,80,1,`lowpass`),this.tone(110,n,.2,`sine`,.35,55);break;case`unlock`:[392,523,659,784,1047].forEach((e,t)=>this.tone(e,n+t*.07,.4,`triangle`,.14));break;case`bump`:this.bump(n,t||1);break;case`tick`:this.tick(n,!0);break;case`hiss`:this.hiss(n,t||1);break;case`shift`:this.shift(n,!0);break;case`honk`:this.ambientHonk(n,Math.floor(t)%3,.5)}}};function b(e,t){let n=Math.max(0,Math.min(1,(e-900)/1300));return Math.min(1,t*(.25+.85*n))}function x(e){let t=null,n=null,r=null,a=e,o=!1,s=null,c=!1,l=0,u=0,d=0,f=0,m=-1,h=0,g=-1,_=0,v=-1,x=-1,S=()=>t&&r&&t.state===`running`?{c:t,s:r}:null;return{unlock(){try{if(!t){t=new(window.AudioContext??window.webkitAudioContext),n=t.createGain(),n.gain.value=a?0:.85;let e=t.createDynamicsCompressor();e.threshold.value=-16,e.knee.value=12,e.ratio.value=6,e.attack.value=.004,e.release.value=.22,n.connect(e),e.connect(t.destination),r=new y(t,n,.32)}t.state===`suspended`&&t.resume()}catch{}},setMuted(e){a=e,n&&t&&n.gain.setTargetAtTime(e?0:.85,t.currentTime,.02)},isMuted:()=>a,engine(e){let t=S();t&&(e&&!o?(t.s.engineOn(),o=!0,v=t.c.currentTime+5,m=-1,h=0,g=-1,x=-1):!e&&o&&(t.s.engineOff(),o=!1,m=-1,s&&=(s.stop(),null)))},setEngine(e,t,n){let r=S();if(!r||!o||x>r.c.currentTime-.2)return;let a=Math.abs(e),s=i.idle+Math.min(1,a/85)*1400+t*300+(n?100:0);r.s.setEngine({rpm:s,throttle:t,speed:a/3.6,boost:0,brake:0,rough:!1})},drive(e,t){let n=S();if(!n||!o)return;let{c:r,s:i}=n,a=r.currentTime;x=a,l+=(b(e.rpm,e.throttle)-l)*.06;let s=e.throttle<.05&&e.v>4&&e.shiftT<=0?Math.min(1,Math.max(0,(e.rpm-1e3)/1200)):0;if(i.setEngine({rpm:e.rpm,throttle:e.throttle,speed:Math.abs(e.v),boost:l,brake:s,rough:t||e.rough}),e.shifts<u&&(u=e.shifts),e.shifts>u&&(u=e.shifts,i.shift(a,!0)),e.hiss<d&&(d=e.hiss),e.hiss>d&&(d=e.hiss,i.hiss(a,Math.min(1,.5+e.brakeAir))),e.bump<f&&(f=e.bump),e.bump>f&&(f=e.bump,i.bump(a,Math.max(.3,e.bumpAmp))),e.v<-.3)for(m<0&&(m=a);m<a+.25;)m+=i.reverseStep(h++,m);else m=-1,h=0;Math.abs(e.wheel)>.25&&Math.abs(e.v)>.5&&Math.abs(e.v)<15?_+=1/60:_=Math.max(0,_-1/30),_>.5?g<a&&(i.tick(a,!0),i.tick(a+.28,!1),g=a+.62):g=-1,a>v&&(i.ambientHonk(a,Math.floor(Math.random()*3),.35+Math.random()*.5),v=a+6+Math.random()*11)},horn(e,t){let n=S();if(!n)return;let r=p[e]??p.air;if(t){let t=n.c.currentTime;if(r.sustain)s||=n.s.hornHold(e,t);else if(!c){let r=n.s.hornTune(e,t);c=!0,window.setTimeout(()=>{c=!1},r*1e3+100)}}else s&&=(s.stop(),null)},play(e,t=0){let n=S();n&&n.s.play(e,t)}}}var S=e=>{for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e},C=(e,t,n)=>e<t?t:e>n?n:e;function w(e,t){let n=[[Math.cos(e.h),Math.sin(e.h)],[-Math.sin(e.h),Math.cos(e.h)],[Math.cos(t.h),Math.sin(t.h)],[-Math.sin(t.h),Math.cos(t.h)]],r=t.x-e.x,i=t.y-e.y,a=-1/0,o=[1,0];for(let[s,c]of n){let n=e.hl*Math.abs(s*Math.cos(e.h)+c*Math.sin(e.h))+e.hw*Math.abs(-s*Math.sin(e.h)+c*Math.cos(e.h)),l=t.hl*Math.abs(s*Math.cos(t.h)+c*Math.sin(t.h))+t.hw*Math.abs(-s*Math.sin(t.h)+c*Math.cos(t.h)),u=r*s+i*c,d=Math.abs(u)-n-l;d>a&&(a=d,o=u>=0?[s,c]:[-s,-c])}return{sep:a,nx:o[0],ny:o[1]}}function T(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c===0?0:C(((e-n)*o+(t-r)*s)/c,0,1);return Math.hypot(e-(n+l*o),t-(r+l*s))}var E=()=>({gas:0,brake:0,steer:0,horn:!1,hand:!1}),D=()=>({vmax:n.vmax,accel0:n.accel0,brake:n.brake,tank:n.tank});function O(e,t,r){return{x:e,y:t,th:r,v:0,steer:0,hitched:!1,kx:e-20,ky:t,phi:r,jack:!1,fuel:n.tank,gear:1,gearNo:1,rpm:i.idle,shiftT:0,shiftCool:0,shifts:0,throttle:0,brakeAir:0,brakeOn:!1,hiss:0,wheel:0,accLon:0,accLat:0,rough:!1,bump:0,bumpAmp:0}}var k=e=>({x:e.x-n.hitchBack*Math.cos(e.th),y:e.y-n.hitchBack*Math.sin(e.th)});function A(e){let t=Math.abs(e);return t<.5?n.steerMax:Math.min(n.steerMax,Math.atan(n.latAccel*n.wheelbase/(t*t)))}function j(e){return e<1e3?.55+.35*Math.max(0,(e-600)/400):e<1300?.9+.1*((e-1e3)/300):e<1700?1:e<2150?1-.14*((e-1700)/450):.86*Math.max(0,1-(e-2150)/100)}var M=(e,t)=>t*i.ratios[e-1]/i.governor;function N(e,t,r,a,o){if(e.shiftT=Math.max(0,e.shiftT-o),e.shiftCool=Math.max(0,e.shiftCool-o),t<.4){e.shiftT<=0&&(e.gearNo=1);return}let s=t/M(e.gearNo,r);if(s>i.redline-50&&e.gearNo<8){let n=e.gearNo;for(;n<8&&t/M(n,r)>i.upBase+i.upThrottle;)n++;e.gearNo=n,e.shiftT=0}else e.shiftT>0||e.shiftCool>0||(e.gearNo<8&&s>i.upBase+i.upThrottle*a?(e.gearNo++,e.shiftT=n.shiftTime,e.shiftCool=i.shiftCool,e.shifts++):e.gearNo>1&&s<i.downRpm&&(e.gearNo--,e.shiftT=n.shiftTime*.6,e.shiftCool=i.shiftCool*.6,e.shifts++))}function P(e,t,a,o,s,c=n.revMax){let l=e.v,u=e.v,d=e.fuel>0,f=o?s.vmax:n.offroadMax,p=t.gas>.01&&u>-.3&&d&&!t.hand?C(t.gas,0,1):0;e.throttle=p,u>-.3&&N(e,Math.max(0,u),s.vmax,p,a);let m=n.coast+n.drag*u*u+(o?0:1.2),h=!t.hand&&!(t.gas>.01&&u>-.3)&&t.brake>.01&&u>.3?C(t.brake,0,1):0,g=1-Math.exp(-a/(h>e.brakeAir?n.brakeTau:n.brakeTau*.7));if(e.brakeAir+=(h-e.brakeAir)*g,e.brakeOn&&h===0&&e.brakeAir>.3&&e.hiss++,e.brakeOn=h>0,t.hand)u=F(u,n.handbrake*a),e.brakeAir=Math.max(e.brakeAir,.6);else if(t.gas>.01&&u>-.3&&d){let t=Math.max(i.idle,Math.max(0,u)/M(e.gearNo,s.vmax)),r=Math.max(t,1300),o=j(r)*r/1700,c=e.shiftT>0?0:Math.min(s.accel0,s.accel0*n.powerK*o/Math.max(u,2))*p;u+=(c-m)*a,u<0&&l>=0&&(u=0)}else if(t.gas>.01&&u<=-.3)u=Math.min(0,u+n.revBrake*a);else if(t.brake>.01&&u>.3){let t=ee(e,u,s.vmax);u-=(s.brake*e.brakeAir+m+t)*a,u<0&&(u=0)}else t.brake>.01&&d?(u=Math.max(-c,u-n.revAccel*t.brake*a),u>-.05&&(u-=n.revAccel*t.brake*a*.5)):u=u>0?F(u,(m+ee(e,u,s.vmax))*a):F(u,m*a);u>f&&(u=Math.max(f,u-7*a)),u<-c&&(u=Math.min(-c,u+6*a)),!o&&u<-f&&(u+=4*a),e.gear=u<-.1?-1:1;let _=Math.abs(u),v=_<=n.steerSlowV?1:Math.max(n.steerRateMin,(n.steerSlowV/_)**.9),y=n.steerRate/n.steerMax*v*a,b=C(t.steer,-1,1),x=y*(Math.abs(b)<.05||Math.sign(b)!==Math.sign(e.wheel)?n.steerCentre:1);e.wheel+=C(b-e.wheel,-x,x);let S=e.wheel*A(u),w=u*u*Math.tan(S)/n.wheelbase;e.steer=S/(1+n.understeer*(w/n.latAccel)**2);let T=u/n.wheelbase*Math.tan(e.steer),E=n.hitchBack,D=u*Math.cos(e.th)+T*E*Math.sin(e.th),O=u*Math.sin(e.th)-T*E*Math.cos(e.th),P=(D*-Math.sin(e.phi)+O*Math.cos(e.phi))/n.trailerAxle,te=e.x+Math.cos(e.th)*n.wheelbase;e.x+=u*Math.cos(e.th)*a,e.y+=u*Math.sin(e.th)*a,e.th+=T*a,e.v=u;let ne=e.x+Math.cos(e.th)*n.wheelbase;if(r.bumpAt.length&&Math.abs(e.y)<=r.shoulderEdge&&Math.abs(u)>.5)for(let t of r.bumpAt)te<t.x!=ne<t.x&&(e.bump++,e.bumpAmp=t.amp*C(Math.abs(u)/8,.25,1));e.rough=!o,e.accLon=(u-l)/a,e.accLat=u*T;let re;if(u<-.1)re=Math.max(i.idle,-u/(M(8,s.vmax)*i.revRatio))+t.brake*250;else{let t=Math.max(0,u)/M(e.gearNo,s.vmax),n=e.gearNo===1&&t<1200?i.idle+p*800:i.idle+p*120;re=Math.max(t,n,i.idle)}if(e.rpm+=(Math.min(i.redline,re)-e.rpm)*Math.min(1,a*9),e.hitched){e.phi+=P*a;let t=n.jackknife,r=e.th-e.phi;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;e.jack=Math.abs(r)>=t-.01,Math.abs(r)>t&&(r=Math.sign(r)*t,e.phi=e.th-r,e.v<0&&(e.v*=.6));let i=k(e);e.kx=i.x,e.ky=i.y}else e.jack=!1;let ie=Math.abs(u)*a*n.fuelPerM*(.55+.45*Math.min(1,t.gas))+n.fuelIdle*a;e.fuel=Math.max(0,e.fuel-ie)}function ee(e,t,r){if(e.shiftT>0)return 0;let a=t/M(e.gearNo,r);return n.engineBrake*(a/i.redline)*(.5+.5*(1-i.ratios[e.gearNo-1]))}function F(e,t){return e>0?Math.max(0,e-t):Math.min(0,e+t)}function te(e){return{x:e.x+Math.cos(e.th)*n.cabCenter,y:e.y+Math.sin(e.th)*n.cabCenter,h:e.th,hl:n.cabLen/2,hw:n.cabWid/2}}function ne(e){let t=n.trailerLen/2-n.kingpinFromFront;return{x:e.kx-Math.cos(e.phi)*t,y:e.ky-Math.sin(e.phi)*t,h:e.phi,hl:n.trailerLen/2,hw:n.trailerWid/2}}function re(e){let t=n.trailerLen-n.kingpinFromFront;return{x:e.kx-Math.cos(e.phi)*t,y:e.ky-Math.sin(e.phi)*t}}var ie=e=>Math.abs(e)*3.6,ae=class{keys=new Set;held={gas:!1,brake:!1,left:!1,right:!1,horn:!1,hand:!1};pointers=new Map;edges=[];steerAnalog=0;tSteer=0;lastT=0;constructor(){window.addEventListener(`keydown`,e=>{if(e.repeat)return;let t=e.key.toLowerCase();[`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,` `].includes(t)&&e.preventDefault(),this.keys.add(t),t===`c`&&this.edges.push(`camera`),(t===`escape`||t===`p`)&&this.edges.push(`pause`),t===`m`&&this.edges.push(`mute`),t===`enter`&&this.edges.push(`confirm`),(t===`1`||t===`2`||t===`3`)&&this.edges.push(`pick`+(Number(t)-1))}),window.addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),window.addEventListener(`blur`,()=>{this.keys.clear(),this.pointers.clear(),this.recompute()})}bind(e,t){let n=n=>{n.preventDefault(),e.setPointerCapture?.(n.pointerId),this.pointers.set(n.pointerId,t),e.classList.add(`down`),this.recompute()},r=t=>{this.pointers.delete(t.pointerId),e.classList.remove(`down`),this.recompute()};e.addEventListener(`pointerdown`,n),e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r),e.addEventListener(`contextmenu`,e=>e.preventDefault())}recompute(){let e={gas:!1,brake:!1,left:!1,right:!1,horn:!1,hand:!1};for(let t of this.pointers.values())e[t]=!0;this.held=e}consume(){let e=this.edges;return this.edges=[],e}push(e){this.edges.push(e)}actions(){let e=this.keys,t=E();t.gas=e.has(`w`)||e.has(`arrowup`)||this.held.gas?1:0,t.brake=e.has(`s`)||e.has(`arrowdown`)||this.held.brake?1:0,e.has(`a`)||e.has(`arrowleft`)||this.held.left,e.has(`d`)||e.has(`arrowright`)||this.held.right;let n=(e.has(`a`)||e.has(`arrowleft`)?1:0)-(e.has(`d`)||e.has(`arrowright`)?1:0),r=performance.now(),i=Math.min(.1,Math.max(0,(r-this.lastT)/1e3));this.lastT=r;let a=+!!this.held.left-!!this.held.right,o=(a===0||Math.sign(a)!==Math.sign(this.tSteer)?7:3.2)*i;return this.tSteer+=Math.max(-o,Math.min(o,a-this.tSteer)),t.steer=n===0?this.tSteer:n,t.horn=e.has(`h`)||this.held.horn,t.hand=e.has(` `)||this.held.hand,t}},oe=1e3,I=1001,se=1002,L=1003,ce=1004,le=1005,ue=1006,de=1007,fe=1008,pe=1009,me=1010,he=1011,ge=1012,_e=1013,ve=1014,ye=1015,be=1016,xe=1017,Se=1018,Ce=1020,we=35902,Te=35899,Ee=1021,De=1022,Oe=1023,R=1026,ke=1027,Ae=1028,je=1029,Me=1030,Ne=1031,Pe=1033,z=33776,Fe=33777,B=33778,Ie=33779,Le=35840,Re=35841,ze=35842,Be=35843,Ve=36196,He=37492,Ue=37496,We=37488,Ge=37489,Ke=37490,qe=37491,Je=37808,Ye=37809,Xe=37810,Ze=37811,Qe=37812,$e=37813,et=37814,tt=37815,nt=37816,rt=37817,it=37818,at=37819,ot=37820,st=37821,ct=36492,lt=36494,ut=36495,dt=36283,ft=36284,pt=36285,mt=36286,ht=2300,gt=2301,_t=2302,vt=2303,yt=2400,bt=2401,xt=2402,St=3200,Ct=`srgb`,wt=`srgb-linear`,Tt=`linear`,Et=`srgb`,Dt=7680,Ot=35044,kt=2e3;function At(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function jt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Mt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Nt(){let e=Mt(`canvas`);return e.style.display=`block`,e}var Pt={};function Ft(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function It(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=It(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=It(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Lt(...e){let t=e.join(` `);t in Pt||(Pt[t]=!0,V(...e))}function Rt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var zt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Bt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Vt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ht=Math.PI/180,Ut=180/Math.PI;function Wt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Vt[e&255]+Vt[e>>8&255]+Vt[e>>16&255]+Vt[e>>24&255]+`-`+Vt[t&255]+Vt[t>>8&255]+`-`+Vt[t>>16&15|64]+Vt[t>>24&255]+`-`+Vt[n&63|128]+Vt[n>>8&255]+`-`+Vt[n>>16&255]+Vt[n>>24&255]+Vt[r&255]+Vt[r>>8&255]+Vt[r>>16&255]+Vt[r>>24&255]).toLowerCase()}function Gt(e,t,n){return Math.max(t,Math.min(n,e))}function Kt(e,t){return(e%t+t)%t}function qt(e,t,n){return(1-n)*e+n*t}function Jt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Yt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xt(e,t){if(t.constructor===Float32Array)return e;let n=Yt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Zt(e,t){if(t.constructor===Float32Array)return e;let n=Yt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(en.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(en.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $t.copy(this).projectOnVector(e),this.sub($t)}reflect(e){return this.sub($t.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$t=new W,en=new Qt,tn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Lt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(nn.makeScale(e,t)),this}rotate(e){return Lt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(nn.makeRotation(-e)),this}translate(e,t){return Lt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(nn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nn=new tn,rn=new tn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),an=new tn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function on(){let e={enabled:!0,workingColorSpace:wt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=cn(e.r),e.g=cn(e.g),e.b=cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ln(e.r),e.g=ln(e.g),e.b=ln(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wt]:{primaries:t,whitePoint:r,transfer:Tt,toXYZ:rn,fromXYZ:an,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:t,whitePoint:r,transfer:Et,toXYZ:rn,fromXYZ:an,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),e}var sn=on();function cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ln(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var un,dn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{un===void 0&&(un=Mt(`canvas`)),un.width=e.width,un.height=e.height;let t=un.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=un}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Mt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(cn(t[e]/255)*255):t[e]=cn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},fn=0,pn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=Wt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(mn(r[t].image)):e.push(mn(r[t]))}else e=mn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function mn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?dn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var hn=0,gn=new W,_n=class e extends Bt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=I,i=I,a=ue,o=fe,s=Oe,c=pe,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hn++}),this.uuid=Wt(),this.name=``,this.source=new pn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gn).x}get height(){return this.source.getSize(gn).y}get depth(){return this.source.getSize(gn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oe:e.x-=Math.floor(e.x);break;case I:e.x=e.x<0?0:1;break;case se:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case oe:e.y-=Math.floor(e.y);break;case I:e.y=e.y<0?0:1;break;case se:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null,_n.DEFAULT_MAPPING=300,_n.DEFAULT_ANISOTROPY=1;var vn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this.w=Gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this.w=Gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yn=class extends Bt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vn(0,0,e,t),this.scissorTest=!1,this.viewport=new vn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new _n({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new pn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},bn=class extends yn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xn=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=I,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Sn=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=I,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Cn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/wn.setFromMatrixColumn(e,0).length(),i=1/wn.setFromMatrixColumn(e,1).length(),a=1/wn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(En,e,Dn)}lookAt(e,t,n){let r=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),On.crossVectors(n,An),On.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),On.crossVectors(n,An)),On.normalize(),kn.crossVectors(An,On),r[0]=On.x,r[4]=kn.x,r[8]=An.x,r[1]=On.y,r[5]=kn.y,r[9]=An.y,r[2]=On.z,r[6]=kn.z,r[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=wn.set(r[0],r[1],r[2]).length(),o=wn.set(r[4],r[5],r[6]).length(),s=wn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Tn.copy(this);let c=1/a,l=1/o,u=1/s;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=l,Tn.elements[5]*=l,Tn.elements[6]*=l,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=kt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=kt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wn=new W,Tn=new Cn,En=new W(0,0,0),Dn=new W(1,1,1),On=new W,kn=new W,An=new W,jn=new Cn,Mn=new Qt,Nn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Gt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mn.setFromEuler(this),this.setFromQuaternion(Mn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER=`XYZ`;var Pn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Fn=0,In=new W,Ln=new Qt,Rn=new Cn,zn=new W,Bn=new W,Vn=new W,Hn=new Qt,Un=new W(1,0,0),Wn=new W(0,1,0),Gn=new W(0,0,1),Kn={type:`added`},qn={type:`removed`},Jn={type:`childadded`,child:null},Yn={type:`childremoved`,child:null},Xn=class e extends Bt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fn++}),this.uuid=Wt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Nn,r=new Qt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Cn},normalMatrix:{value:new tn}}),this.matrix=new Cn,this.matrixWorld=new Cn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ln.setFromAxisAngle(e,t),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(e,t){return Ln.setFromAxisAngle(e,t),this.quaternion.premultiply(Ln),this}rotateX(e){return this.rotateOnAxis(Un,e)}rotateY(e){return this.rotateOnAxis(Wn,e)}rotateZ(e){return this.rotateOnAxis(Gn,e)}translateOnAxis(e,t){return In.copy(e).applyQuaternion(this.quaternion),this.position.add(In.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Un,e)}translateY(e){return this.translateOnAxis(Wn,e)}translateZ(e){return this.translateOnAxis(Gn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zn.copy(e):zn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Bn,zn,this.up):Rn.lookAt(zn,Bn,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),Ln.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ln.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kn),Jn.child=e,this.dispatchEvent(Jn),Jn.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qn),Yn.child=e,this.dispatchEvent(Yn),Yn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kn),Jn.child=e,this.dispatchEvent(Jn),Jn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,e,Vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,Hn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Xn.DEFAULT_UP=new W(0,1,0),Xn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=class extends Xn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Qn={type:`move`},$n=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},er={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},tr={h:0,s:0,l:0},nr={h:0,s:0,l:0};function rr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=sn.workingColorSpace){if(e=Kt(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=rr(i,r,e+1/3),this.g=rr(i,r,e),this.b=rr(i,r,e-1/3)}return sn.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=er[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}copyLinearToSRGB(e){return this.r=ln(e.r),this.g=ln(e.g),this.b=ln(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return sn.workingToColorSpace(ir.copy(this),e),Math.round(Gt(ir.r*255,0,255))*65536+Math.round(Gt(ir.g*255,0,255))*256+Math.round(Gt(ir.b*255,0,255))}getHexString(e=Ct){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace(ir.copy(this),t);let n=ir.r,r=ir.g,i=ir.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace(ir.copy(this),t),e.r=ir.r,e.g=ir.g,e.b=ir.b,e}getStyle(e=Ct){sn.workingToColorSpace(ir.copy(this),e);let t=ir.r,n=ir.g,r=ir.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(nr);let n=qt(tr.h,nr.h,t),r=qt(tr.s,nr.s,t),i=qt(tr.l,nr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ir=new G;G.NAMES=er;var ar=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends Xn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sr=new W,cr=new W,lr=new W,ur=new W,dr=new W,fr=new W,pr=new W,mr=new W,hr=new W,gr=new W,_r=new vn,vr=new vn,yr=new vn,br=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sr.subVectors(e,t),r.cross(sr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sr.subVectors(r,t),cr.subVectors(n,t),lr.subVectors(e,t);let a=sr.dot(sr),o=sr.dot(cr),s=sr.dot(lr),c=cr.dot(cr),l=cr.dot(lr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ur)!==null&&ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ur)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ur.x),s.addScaledVector(a,ur.y),s.addScaledVector(o,ur.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _r.setScalar(0),vr.setScalar(0),yr.setScalar(0),_r.fromBufferAttribute(e,t),vr.fromBufferAttribute(e,n),yr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_r,i.x),a.addScaledVector(vr,i.y),a.addScaledVector(yr,i.z),a}static isFrontFacing(e,t,n,r){return sr.subVectors(n,t),cr.subVectors(e,t),sr.cross(cr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sr.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),sr.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;dr.subVectors(r,n),fr.subVectors(i,n),mr.subVectors(e,n);let s=dr.dot(mr),c=fr.dot(mr);if(s<=0&&c<=0)return t.copy(n);hr.subVectors(e,r);let l=dr.dot(hr),u=fr.dot(hr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(dr,a);gr.subVectors(e,i);let f=dr.dot(gr),p=fr.dot(gr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xr=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Cr):Cr.fromBufferAttribute(r,t),Cr.applyMatrix4(e.matrixWorld),this.expandByPoint(Cr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cr),Cr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),Mr.subVectors(this.max,jr),Tr.subVectors(e.a,jr),Er.subVectors(e.b,jr),Dr.subVectors(e.c,jr),Or.subVectors(Er,Tr),kr.subVectors(Dr,Er),Ar.subVectors(Tr,Dr);let t=[0,-Or.z,Or.y,0,-kr.z,kr.y,0,-Ar.z,Ar.y,Or.z,0,-Or.x,kr.z,0,-kr.x,Ar.z,0,-Ar.x,-Or.y,Or.x,0,-kr.y,kr.x,0,-Ar.y,Ar.x,0];return!Fr(t,Tr,Er,Dr,Mr)||(t=[1,0,0,0,1,0,0,0,1],!Fr(t,Tr,Er,Dr,Mr))?!1:(Nr.crossVectors(Or,kr),t=[Nr.x,Nr.y,Nr.z],Fr(t,Tr,Er,Dr,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sr=[new W,new W,new W,new W,new W,new W,new W,new W],Cr=new W,wr=new xr,Tr=new W,Er=new W,Dr=new W,Or=new W,kr=new W,Ar=new W,jr=new W,Mr=new W,Nr=new W,Pr=new W;function Fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Pr.fromArray(e,a);let o=i.x*Math.abs(Pr.x)+i.y*Math.abs(Pr.y)+i.z*Math.abs(Pr.z),s=t.dot(Pr),c=n.dot(Pr),l=r.dot(Pr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ir=new W,Lr=new U,Rr=0,zr=class extends Bt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ot,this.updateRanges=[],this.gpuType=ye,this.version=0,this._normalizationScale=e===void 0?void 0:Yt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix4(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyNormalMatrix(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.transformDirection(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Xt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Zt(e,this.array):Math.round(e*t)}},Br=class extends zr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Vr=class extends zr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Hr=class extends zr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ur=new xr,Wr=new W,Gr=new W,Kr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ur.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Wr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(Gr)),this.expandByPoint(Wr.copy(e.center).sub(Gr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qr=0,Jr=new Cn,Yr=new Xn,Xr=new W,Zr=new xr,Qr=new xr,$r=new W,ei=class e extends Bt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qr++}),this.uuid=Wt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(At(e)?Vr:Br)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new tn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jr.makeRotationFromQuaternion(e),this.applyMatrix4(Jr),this}rotateX(e){return Jr.makeRotationX(e),this.applyMatrix4(Jr),this}rotateY(e){return Jr.makeRotationY(e),this.applyMatrix4(Jr),this}rotateZ(e){return Jr.makeRotationZ(e),this.applyMatrix4(Jr),this}translate(e,t,n){return Jr.makeTranslation(e,t,n),this.applyMatrix4(Jr),this}scale(e,t,n){return Jr.makeScale(e,t,n),this.applyMatrix4(Jr),this}lookAt(e){return Yr.lookAt(e),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Hr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Zr.setFromBufferAttribute(n),this.morphTargetsRelative?($r.addVectors(this.boundingBox.min,Zr.min),this.boundingBox.expandByPoint($r),$r.addVectors(this.boundingBox.max,Zr.max),this.boundingBox.expandByPoint($r)):(this.boundingBox.expandByPoint(Zr.min),this.boundingBox.expandByPoint(Zr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Zr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Qr.setFromBufferAttribute(n),this.morphTargetsRelative?($r.addVectors(Zr.min,Qr.min),Zr.expandByPoint($r),$r.addVectors(Zr.max,Qr.max),Zr.expandByPoint($r)):(Zr.expandByPoint(Qr.min),Zr.expandByPoint(Qr.max))}Zr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)$r.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared($r));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)$r.fromBufferAttribute(a,t),o&&(Xr.fromBufferAttribute(e,t),$r.add(Xr)),r=Math.max(r,n.distanceToSquared($r))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new zr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new zr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$r.fromBufferAttribute(e,t),$r.normalize(),e.setXYZ(t,$r.x,$r.y,$r.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new zr(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ti=new W,ni=new W,ri=new tn,ii=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ti.subVectors(n,t).cross(ni.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ti),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ri.getNormalMatrix(e),r=this.coplanarPoint(ti).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ai=0,oi=class extends Bt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=Wt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dt,this.stencilZFail=Dt,this.stencilZPass=Dt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ii().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},si=new W,ci=new W,li=new W,ui=new W,di=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ci.copy(e).add(t).multiplyScalar(.5),li.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(ci);let i=e.distanceTo(t)*.5,a=-this.direction.dot(li),o=ui.dot(this.direction),s=-ui.dot(li),c=ui.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ci).addScaledVector(li,d),f}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),r=si.dot(si)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,I=ae*ie-oe*re,se=te*oe-ne*ae,L=re*ne-ie*te;if(r){if(I<0||se<0||L<0)return null}else if((I<0||se<0||L<0)&&(I>0||se>0||L>0))return null;let ce=I+se+L;if(ce===0)return null;let le=F*(I*D+se*A+L*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pi=new Cn,mi=new di,hi=new Kr,gi=new W,_i=new W,vi=new W,yi=new W,bi=new W,xi=new W,Si=new W,Ci=new W,K=class extends Xn{constructor(e=new ei,t=new fi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){xi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(bi.fromBufferAttribute(s,e),a?xi.addScaledVector(bi,r):xi.addScaledVector(bi.sub(t),r))}t.add(xi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hi.copy(n.boundingSphere),hi.applyMatrix4(i),mi.copy(e.ray).recast(e.near),hi.containsPoint(mi.origin)===!1&&(mi.intersectSphere(hi,gi)===null||mi.origin.distanceToSquared(gi)>(e.far-e.near)**2)||(pi.copy(i).invert(),mi.copy(e.ray).applyMatrix4(pi),(n.boundingBox===null||mi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ci.copy(s),Ci.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ci);return l<n.near||l>n.far?null:{distance:l,point:Ci.clone(),object:e}}function Ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,_i),e.getVertexPosition(c,vi),e.getVertexPosition(l,yi);let u=wi(e,t,n,r,_i,vi,yi,Si);if(u){let e=new W;br.getBarycoord(Si,_i,vi,yi,e),i&&(u.uv=br.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=br.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=br.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};br.getNormal(_i,vi,yi,t.normal),u.face=t,u.barycoord=e}return u}var Ei=class extends _n{constructor(e=null,t=1,n=1,r,i,a,o,s,c=L,l=L,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Di=class extends zr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oi=new Cn,ki=new Cn,Ai=[],ji=new xr,Mi=new Cn,Ni=new K,Pi=new Kr,Fi=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Mi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),ji.copy(e.boundingBox).applyMatrix4(Oi),this.boundingBox.union(ji)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),Pi.copy(e.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(Pi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ni.geometry=this.geometry,Ni.material=this.material,Ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pi.copy(this.boundingSphere),Pi.applyMatrix4(n),e.ray.intersectsSphere(Pi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Oi),ki.multiplyMatrices(n,Oi),Ni.matrixWorld=ki,Ni.raycast(e,Ai);for(let e=0,n=Ai.length;e<n;e++){let n=Ai[e];n.instanceId=i,n.object=this,t.push(n)}Ai.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(r*this.count),r,this.count,Ae,ye));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ii=new Kr,Li=new U(.5,.5),Ri=new W,zi=class{constructor(e=new ii,t=new ii,n=new ii,r=new ii,i=new ii,a=new ii){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476+Li.distanceTo(e.center),Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ri.x=r.normal.x>0?e.max.x:e.min.x,Ri.y=r.normal.y>0?e.max.y:e.min.y,Ri.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ri)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bi=new Cn,Vi=class e{constructor(){this.coordinateSystem=kt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Bi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new zi),n[e].setFromProjectionMatrix(Bi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new zi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Hi=class extends _n{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ui=class extends _n{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class extends _n{constructor(e,t,n=ve,r,i,a,o=L,s=L,c,l=R,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gi=class extends Wi{constructor(e,t=ve,n=301,r,i,a=L,o=L,s,c=R){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ki=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qi=class e extends ei{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Hr(c,3)),this.setAttribute(`normal`,new Hr(l,3)),this.setAttribute(`uv`,new Hr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ji=class e extends ei{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Hr(u,3)),this.setAttribute(`normal`,new Hr(d,3)),this.setAttribute(`uv`,new Hr(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class e extends Ji{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new Cn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Gt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Gt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zi=class extends Xi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qi=class extends Zi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function $i(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ea=new W,ta=new W,na=new $i,ra=new $i,ia=new $i,aa=class extends Xi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ta.subVectors(r[0],r[1]).add(r[0]),c=ta);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ea.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ea),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),na.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ra.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ia.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(na.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ra.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ia.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(na.calc(s),ra.calc(s),ia.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function sa(e,t){let n=1-e;return n*n*t}function ca(e,t){return 2*(1-e)*e*t}function la(e,t){return e*e*t}function ua(e,t,n,r){return sa(e,t)+ca(e,n)+la(e,r)}function da(e,t){let n=1-e;return n*n*n*t}function fa(e,t){let n=1-e;return 3*n*n*e*t}function pa(e,t){return 3*(1-e)*e*e*t}function ma(e,t){return e*e*e*t}function ha(e,t,n,r,i){return da(e,t)+fa(e,n)+pa(e,r)+ma(e,i)}var ga=class extends Xi{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,r.x,i.x,a.x,o.x),ha(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Xi{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,r.x,i.x,a.x,o.x),ha(e,r.y,i.y,a.y,o.y),ha(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Xi{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Xi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Xi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ua(e,r.x,i.x,a.x),ua(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Xi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ua(e,r.x,i.x,a.x),ua(e,r.y,i.y,a.y),ua(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(oa(o,s.x,c.x,l.x,u.x),oa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:Qi,CatmullRomCurve3:aa,CubicBezierCurve:ga,CubicBezierCurve3:_a,EllipseCurve:Zi,LineCurve:va,LineCurve3:ya,QuadraticBezierCurve:ba,QuadraticBezierCurve3:xa,SplineCurve:Sa}),wa=class extends Xi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ca[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ca[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ta=class extends wa{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ba(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ga(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Sa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Zi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ea=class extends Ta{constructor(e){super(e),this.uuid=Wt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ta().fromJSON(n))}return this}};function Da(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Oa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Fa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Aa(a,o,n,s,c,l,0),o}function Oa(e,t,n,r,i){let a;if(i===ao(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=no(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=no(i/r|0,e[i],e[i+1],a);return a&&Ja(a,a.next)&&(ro(a),a=a.next),a}function ka(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ja(n,n.next)||qa(n.prev,n,n.next)===0)){if(ro(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Aa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ba(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ma(e,r,i,a):ja(e))t.push(c.i,e.i,l.i),ro(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Na(ka(e),t),Aa(e,t,n,r,i,a,2)):o===2&&Pa(e,t,n,r,i,a):Aa(ka(e),t,n,r,i,a,1);break}}}function ja(e){let t=e.prev,n=e,r=e.next;if(qa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ga(i,s,a,c,o,l,m.x,m.y)&&qa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ma(e,t,n,r){let i=e.prev,a=e,o=e.next;if(qa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ha(p,m,t,n,r),v=Ha(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ga(s,u,c,d,l,f,y.x,y.y)&&qa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ga(s,u,c,d,l,f,b.x,b.y)&&qa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ga(s,u,c,d,l,f,y.x,y.y)&&qa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ga(s,u,c,d,l,f,b.x,b.y)&&qa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Na(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ja(r,i)&&Ya(r,n,n.next,i)&&$a(r,i)&&$a(i,r)&&(t.push(r.i,n.i,i.i),ro(n),ro(n.next),n=e=i),n=n.next}while(n!==e);return ka(n)}function Pa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ka(o,e)){let s=to(o,e);o=ka(o,o.next),s=ka(s,s.next),Aa(o,t,n,r,i,a,0),Aa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Fa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Oa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ua(o))}i.sort(Ia);for(let e=0;e<i.length;e++)n=La(i[e],n);return n}function Ia(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function La(e,t){let n=Ra(e,t);if(!n)return t;let r=to(n,e);return ka(r,r.next),ka(n,n.next)}function Ra(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ja(e,n))return n;do{if(Ja(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Wa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);$a(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&za(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function za(e,t){return qa(e.prev,e,t.prev)<0&&qa(t.next,e,e.next)<0}function Ba(e,t,n,r){let i=e;do i.z===0&&(i.z=Ha(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Va(i)}function Va(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ha(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ua(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Wa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ga(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Wa(e,t,n,r,i,a,o,s)}function Ka(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Qa(e,t)&&($a(e,t)&&$a(t,e)&&eo(e,t)&&(qa(e.prev,e,t.prev)||qa(e,t.prev,t))||Ja(e,t)&&qa(e.prev,e,e.next)>0&&qa(t.prev,t,t.next)>0)}function qa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ja(e,t){return e.x===t.x&&e.y===t.y}function Ya(e,t,n,r){let i=Za(qa(e,t,n)),a=Za(qa(e,t,r)),o=Za(qa(n,r,e)),s=Za(qa(n,r,t));return!!(i!==a&&o!==s||i===0&&Xa(e,n,t)||a===0&&Xa(e,r,t)||o===0&&Xa(n,e,r)||s===0&&Xa(n,t,r))}function Xa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Za(e){return e>0?1:e<0?-1:0}function Qa(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ya(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function $a(e,t){return qa(e.prev,e,e.next)<0?qa(e,t,e.next)>=0&&qa(e,e.prev,t)>=0:qa(e,t,e.prev)<0||qa(e,e.next,t)<0}function eo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function to(e,t){let n=io(e.i,e.x,e.y),r=io(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function no(e,t,n,r){let i=io(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ro(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function io(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ao(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var oo=class{static triangulate(e,t,n=2){return Da(e,t,n)}},so=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];co(e),lo(n,e);let a=e.length;t.forEach(co);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,lo(n,t[e]);let o=oo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function co(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function lo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var uo=class e extends ei{constructor(e=new Ea([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Hr(r,3)),this.setAttribute(`uv`,new Hr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?fo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!so.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];so.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=so.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=so.triangulateShape(e,t)}let F=ee.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}ne(),re();function ne(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];oe(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function re(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);I(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){se(e),se(t),se(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);L(o[0]),L(o[1]),L(o[2])}function I(e,t,i,a){se(e),se(t),se(a),se(t),se(i),se(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);L(s[0]),L(s[1]),L(s[3]),L(s[1]),L(s[2]),L(s[3])}function se(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function L(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return po(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ca[i.type]().fromJSON(i)),new e(r,t.options)}},fo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function po(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var mo=class e extends ei{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Hr(p,3)),this.setAttribute(`normal`,new Hr(m,3)),this.setAttribute(`uv`,new Hr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ho=class e extends ei{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Hr(s,3)),this.setAttribute(`normal`,new Hr(c,3)),this.setAttribute(`uv`,new Hr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},go=class e extends ei{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Hr(p,3)),this.setAttribute(`normal`,new Hr(m,3)),this.setAttribute(`uv`,new Hr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_o=class e extends ei{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Hr(c,3)),this.setAttribute(`normal`,new Hr(l,3)),this.setAttribute(`uv`,new Hr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bo(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yo(e){let t={};for(let n=0;n<e.length;n++){let r=vo(e[n]);for(let e in r)t[e]=r[e]}return t}function bo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function So(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:sn.workingColorSpace}var Co={clone:vo,merge:yo},wo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,To=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Eo=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wo,this.fragmentShader=To,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=xo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new vn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new tn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Cn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Do=class extends Eo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Oo=class extends oi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new G(0xffffff),this.specular=new G(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ko=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ao=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=St,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jo=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function No(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Po=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Fo=class extends Po{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yt,endingEnd:yt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bt:i=e,o=2*t-n;break;case xt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case bt:a=e,s=2*n-t;break;case xt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Io=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Lo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ro=class extends Po{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Vo(n,t,g,y,r);i[p]=zo(x,o,_,b,m)}return i}};function zo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Bo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Vo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=zo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Bo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ho=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Mo(t,this.TimeBufferType),this.values=Mo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mo(e.times,Array),values:Mo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),No(e.settings)&&(n.settings={inTangents:Mo(e.settings.inTangents,Array),outTangents:Mo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ht:t=this.InterpolantFactoryMethodDiscrete;break;case gt:t=this.InterpolantFactoryMethodLinear;break;case _t:t=this.InterpolantFactoryMethodSmooth;break;case vt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ht;case this.InterpolantFactoryMethodLinear:return gt;case this.InterpolantFactoryMethodSmooth:return _t;case this.InterpolantFactoryMethodBezier:return vt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;No(this.settings)&&(Uo(this.settings.inTangents,e),Uo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;No(this.settings)&&(Wo(this.settings.inTangents,e),Wo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&jt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_t,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,No(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Uo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Wo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ho.prototype.ValueTypeName=``,Ho.prototype.TimeBufferType=Float32Array,Ho.prototype.ValueBufferType=Float32Array,Ho.prototype.DefaultInterpolation=gt;var Go=class extends Ho{constructor(e,t,n){super(e,t,n)}};Go.prototype.ValueTypeName=`bool`,Go.prototype.ValueBufferType=Array,Go.prototype.DefaultInterpolation=ht,Go.prototype.InterpolantFactoryMethodLinear=void 0,Go.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}};Ko.prototype.ValueTypeName=`color`;var qo=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName=`number`;var Jo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Qt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Yo=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};Yo.prototype.ValueTypeName=`quaternion`,Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Ho{constructor(e,t,n){super(e,t,n)}};Xo.prototype.ValueTypeName=`string`,Xo.prototype.ValueBufferType=Array,Xo.prototype.DefaultInterpolation=ht,Xo.prototype.InterpolantFactoryMethodLinear=void 0,Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}};Zo.prototype.ValueTypeName=`vector`;var Qo=class extends Xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$o=class extends Qo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},es=new Cn,ts=new W,ns=new W,rs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=pe,this.map=null,this.mapPass=null,this.matrix=new Cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new vn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ts.setFromMatrixPosition(e.matrixWorld),t.position.copy(ts),ns.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ns),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){es.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(es,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(es)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},is=new W,as=new Qt,os=new W,ss=class extends Xn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Cn,this.projectionMatrix=new Cn,this.projectionMatrixInverse=new Cn,this.coordinateSystem=kt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(is,as,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(is,as,os.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(is,as,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(is,as,os.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new W,ls=new U,us=new U,ds=class extends ss{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ut*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ht*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ut*2*Math.atan(Math.tan(Ht*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,ls,us),t.subVectors(us,ls)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ht*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=class extends ss{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ps=class extends rs{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends Qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new ps}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hs=-90,gs=1,_s=class extends Xn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ds(hs,gs,e,t);r.layers=this.layers,this.add(r);let i=new ds(hs,gs,e,t);i.layers=this.layers,this.add(i);let a=new ds(hs,gs,e,t);a.layers=this.layers,this.add(a);let o=new ds(hs,gs,e,t);o.layers=this.layers,this.add(o);let s=new ds(hs,gs,e,t);s.layers=this.layers,this.add(s);let c=new ds(hs,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vs=class extends ds{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ys=`\\[\\]\\.:\\/`,bs=RegExp(`[\\[\\]\\.:\\/]`,`g`),xs=`[^\\[\\]\\.:\\/]`,Ss=`[^`+ys.replace(`\\.`,``)+`]`,Cs=`((?:WC+[\\/:])*)`.replace(`WC`,xs),ws=`(WCOD+)?`.replace(`WCOD`,Ss),Ts=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xs),Es=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xs),Ds=RegExp(`^`+Cs+ws+Ts+Es+`$`),Os=[`material`,`materials`,`bones`,`map`],ks=class{constructor(e,t,n){let r=n||As.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},As=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bs,``)}static parseTrackName(e){let t=Ds.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Os.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};As.Composite=ks,As.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},As.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},As.prototype.GetterByBindingType=[As.prototype._getValue_direct,As.prototype._getValue_array,As.prototype._getValue_arrayElement,As.prototype._getValue_toArray],As.prototype.SetterByBindingTypeAndVersioning=[[As.prototype._setValue_direct,As.prototype._setValue_direct_setNeedsUpdate,As.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[As.prototype._setValue_array,As.prototype._setValue_array_setNeedsUpdate,As.prototype._setValue_array_setMatrixWorldNeedsUpdate],[As.prototype._setValue_arrayElement,As.prototype._setValue_arrayElement_setNeedsUpdate,As.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[As.prototype._setValue_fromArray,As.prototype._setValue_fromArray_setNeedsUpdate,As.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function js(e,t,n,r){let i=Ms(r);switch(n){case Ee:return e*t;case Ae:case je:return e*t/i.components*i.byteLength;case Me:case Ne:return e*t*2/i.components*i.byteLength;case De:return e*t*3/i.components*i.byteLength;case Oe:case Pe:return e*t*4/i.components*i.byteLength;case z:case Fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case B:case Ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Re:case Be:return Math.max(e,16)*Math.max(t,8)/4;case Le:case ze:return Math.max(e,8)*Math.max(t,8)/2;case Ve:case He:case We:case Ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ue:case Ke:case qe:case Je:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ye:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Xe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ze:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Qe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case $e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case st:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ct:case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pt:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ms(e){switch(e){case pe:case me:return{byteLength:1,components:1};case ge:case he:case be:return{byteLength:2,components:1};case xe:case Se:return{byteLength:2,components:4};case ve:case _e:case ye:return{byteLength:4,components:1};case we:case Te:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ns(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ps(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Fs={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tn}},envmap:{envMap:{value:null},envMapRotation:{value:new tn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tn},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0},uvTransform:{value:new tn}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}}},Is={basic:{uniforms:yo([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:Fs.meshbasic_vert,fragmentShader:Fs.meshbasic_frag},lambert:{uniforms:yo([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Fs.meshlambert_vert,fragmentShader:Fs.meshlambert_frag},phong:{uniforms:yo([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fs.meshphong_vert,fragmentShader:Fs.meshphong_frag},standard:{uniforms:yo([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fs.meshphysical_vert,fragmentShader:Fs.meshphysical_frag},toon:{uniforms:yo([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:Fs.meshtoon_vert,fragmentShader:Fs.meshtoon_frag},matcap:{uniforms:yo([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:Fs.meshmatcap_vert,fragmentShader:Fs.meshmatcap_frag},points:{uniforms:yo([q.points,q.fog]),vertexShader:Fs.points_vert,fragmentShader:Fs.points_frag},dashed:{uniforms:yo([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fs.linedashed_vert,fragmentShader:Fs.linedashed_frag},depth:{uniforms:yo([q.common,q.displacementmap]),vertexShader:Fs.depth_vert,fragmentShader:Fs.depth_frag},normal:{uniforms:yo([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:Fs.meshnormal_vert,fragmentShader:Fs.meshnormal_frag},sprite:{uniforms:yo([q.sprite,q.fog]),vertexShader:Fs.sprite_vert,fragmentShader:Fs.sprite_frag},background:{uniforms:{uvTransform:{value:new tn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fs.background_vert,fragmentShader:Fs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tn}},vertexShader:Fs.backgroundCube_vert,fragmentShader:Fs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fs.cube_vert,fragmentShader:Fs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fs.equirect_vert,fragmentShader:Fs.equirect_frag},distance:{uniforms:yo([q.common,q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fs.distance_vert,fragmentShader:Fs.distance_frag},shadow:{uniforms:yo([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Fs.shadow_vert,fragmentShader:Fs.shadow_frag}};Is.physical={uniforms:yo([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tn},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tn},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tn},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tn},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tn},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tn}}]),vertexShader:Fs.meshphysical_vert,fragmentShader:Fs.meshphysical_frag};var Ls={r:0,b:0,g:0},Rs=new Cn,zs=new tn;zs.set(-1,0,0,0,1,0,0,0,1);function Bs(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new qi(1,1,1),new Eo({name:`BackgroundCubeMaterial`,uniforms:vo(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zs),l.material.toneMapped=sn.getTransfer(i.colorSpace)!==Et,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new mo(2,2),new Eo({name:`BackgroundMaterial`,uniforms:vo(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=sn.getTransfer(i.colorSpace)!==Et,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ls,So(e)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Vs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Hs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Us(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ws(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ii,s=new tn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Gs=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qi(5,5,5),i=new Eo({name:`CubemapFromEquirect`,uniforms:vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ue),new _s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ks=256,qs=3,Js=20,Ys=256,Xs=16,Zs=3,Qs=new W,$s=new G,ec=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _s(1,10,null),this._boxMesh=new K(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Qs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor($s));let h=new _s(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ks,Jt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ks:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tc(e,!1,!1),n=Math.log2(e)-qs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=sc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rc(),this._integrationMaterial=ic());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Xs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Zs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ys*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ac());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function tc(e,t,n){return new Gs(e,{minFilter:fe,generateMipmaps:t,type:be,colorSpace:wt,depthBuffer:n})}function nc(e,t,n){return new Eo({name:e,uniforms:t,vertexShader:Fs.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function rc(){return nc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ys}u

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
	`)}function ic(){return nc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xs}},`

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
	`)}function ac(){return nc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Js}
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
	`)}function oc(){return nc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function sc(){return nc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Gs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ec(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ec(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function lc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Lt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function uc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Vr:Br)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function dc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function fc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function pc(e,t,n){let r=new WeakMap,i=new vn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new xn(h,p,m,u);g.type=ye,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function mc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var hc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function gc(e,t,n,r,i,a){let o=new bn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ei;u.setAttribute(`position`,new Hr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Hr([0,2,0,0,2,0],2));let d=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new fs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new bn(t,n,{type:be,depthBuffer:!1,stencilBuffer:!1}),c=new bn(t,n,{type:be,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Wi(t,n),a===!0&&(l.format=ke,l.type=Ce)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=hc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var _c=new _n,vc=new Wi(1,1),yc=new Gi(1),bc=new xn,xc=new Sn,Sc=new Hi,Cc=[],wc=[],Tc=new Float32Array(16),Ec=new Float32Array(9),Dc=new Float32Array(4);function Oc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Cc[i];if(a===void 0&&(a=new Float32Array(i),Cc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function kc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ac(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function jc(e,t){let n=wc[t];n===void 0&&(n=new Int32Array(t),wc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Mc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(kc(n,t))return;e.uniform2fv(this.addr,t),Ac(n,t)}}function Pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(kc(n,t))return;e.uniform3fv(this.addr,t),Ac(n,t)}}function Fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(kc(n,t))return;e.uniform4fv(this.addr,t),Ac(n,t)}}function Ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(kc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ac(n,t)}else{if(kc(n,r))return;Dc.set(r),e.uniformMatrix2fv(this.addr,!1,Dc),Ac(n,r)}}function Lc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(kc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ac(n,t)}else{if(kc(n,r))return;Ec.set(r),e.uniformMatrix3fv(this.addr,!1,Ec),Ac(n,r)}}function Rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(kc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ac(n,t)}else{if(kc(n,r))return;Tc.set(r),e.uniformMatrix4fv(this.addr,!1,Tc),Ac(n,r)}}function zc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(kc(n,t))return;e.uniform2iv(this.addr,t),Ac(n,t)}}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(kc(n,t))return;e.uniform3iv(this.addr,t),Ac(n,t)}}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(kc(n,t))return;e.uniform4iv(this.addr,t),Ac(n,t)}}function Uc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(kc(n,t))return;e.uniform2uiv(this.addr,t),Ac(n,t)}}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(kc(n,t))return;e.uniform3uiv(this.addr,t),Ac(n,t)}}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(kc(n,t))return;e.uniform4uiv(this.addr,t),Ac(n,t)}}function qc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Jc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?qc(vc):_c,n.setTexture2D(t||a,i)}function Yc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||xc,i)}function Xc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?qc(yc):Sc,n.setTextureCube(t||a,i)}function Zc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||bc,i)}function Qc(e){switch(e){case 5126:return Mc;case 35664:return Nc;case 35665:return Pc;case 35666:return Fc;case 35674:return Ic;case 35675:return Lc;case 35676:return Rc;case 5124:case 35670:return zc;case 35667:case 35671:return Bc;case 35668:case 35672:return Vc;case 35669:case 35673:return Hc;case 5125:return Uc;case 36294:return Wc;case 36295:return Gc;case 36296:return Kc;case 35678:case 36198:case 36298:case 36306:case 35682:return Jc;case 35679:case 36299:case 36307:return Yc;case 35680:case 36300:case 36308:case 36293:return Xc;case 36289:case 36303:case 36311:case 36292:return Zc}}function $c(e,t){e.uniform1fv(this.addr,t)}function el(e,t){let n=Oc(t,this.size,2);e.uniform2fv(this.addr,n)}function tl(e,t){let n=Oc(t,this.size,3);e.uniform3fv(this.addr,n)}function nl(e,t){let n=Oc(t,this.size,4);e.uniform4fv(this.addr,n)}function rl(e,t){let n=Oc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function il(e,t){let n=Oc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function al(e,t){let n=Oc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ol(e,t){e.uniform1iv(this.addr,t)}function sl(e,t){e.uniform2iv(this.addr,t)}function cl(e,t){e.uniform3iv(this.addr,t)}function ll(e,t){e.uniform4iv(this.addr,t)}function ul(e,t){e.uniform1uiv(this.addr,t)}function dl(e,t){e.uniform2uiv(this.addr,t)}function fl(e,t){e.uniform3uiv(this.addr,t)}function pl(e,t){e.uniform4uiv(this.addr,t)}function ml(e,t,n){let r=this.cache,i=t.length,a=jc(n,i);kc(r,a)||(e.uniform1iv(this.addr,a),Ac(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?qc(vc):_c;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hl(e,t,n){let r=this.cache,i=t.length,a=jc(n,i);kc(r,a)||(e.uniform1iv(this.addr,a),Ac(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||xc,a[e])}function gl(e,t,n){let r=this.cache,i=t.length,a=jc(n,i);kc(r,a)||(e.uniform1iv(this.addr,a),Ac(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?qc(yc):Sc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _l(e,t,n){let r=this.cache,i=t.length,a=jc(n,i);kc(r,a)||(e.uniform1iv(this.addr,a),Ac(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||bc,a[e])}function vl(e){switch(e){case 5126:return $c;case 35664:return el;case 35665:return tl;case 35666:return nl;case 35674:return rl;case 35675:return il;case 35676:return al;case 5124:case 35670:return ol;case 35667:case 35671:return sl;case 35668:case 35672:return cl;case 35669:case 35673:return ll;case 5125:return ul;case 36294:return dl;case 36295:return fl;case 36296:return pl;case 35678:case 36198:case 36298:case 36306:case 35682:return ml;case 35679:case 36299:case 36307:return hl;case 35680:case 36300:case 36308:case 36293:return gl;case 36289:case 36303:case 36311:case 36292:return _l}}var yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qc(t.type)}},bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vl(t.type)}},xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Sl=/(\w+)(\])?(\[|\.)?/g;function Cl(e,t){e.seq.push(t),e.map[t.id]=t}function wl(e,t,n){let r=e.name,i=r.length;for(Sl.lastIndex=0;;){let a=Sl.exec(r),o=Sl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Cl(n,l===void 0?new yl(s,e,t):new bl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xl(s),Cl(n,e)),n=e}}}var Tl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);wl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function El(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Dl=37297,Ol=0;function kl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Al=new tn;function jl(e){sn._getMatrix(Al,sn.workingColorSpace,e);let t=`mat3( ${Al.elements.map(e=>e.toFixed(4))} )`;switch(sn.getTransfer(e)){case Tt:return[t,`LinearTransferOETF`];case Et:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ml(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+kl(e.getShaderSource(t),r)}return i}function Nl(e,t){let n=jl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Pl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Fl(e,t){let n=Pl[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Il=new W;function Ll(){return sn.getLuminanceCoefficients(Il),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Il.x.toFixed(4)}, ${Il.y.toFixed(4)}, ${Il.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Rl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Vl).join(`
`)}function zl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Bl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Vl(e){return e!==``}function Hl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ul(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(e){return e.replace(Wl,Kl)}function Kl(e,t){let n=Fs[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Gl(n)}var ql=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(e){return e.replace(ql,Yl)}function Yl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Xl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Zl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ql(e){return Zl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var $l={302:`ENVMAP_MODE_REFRACTION`};function eu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:$l[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var tu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function nu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:tu[e.combine]||`ENVMAP_BLENDING_NONE`}function ru(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ql(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=eu(n),d=nu(n),f=Rl(n),p=zl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vl).join(`
`),g.length>0&&(g+=`
`)):(h=[Xl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Vl).join(`
`),g=[Xl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Fs.tonemapping_pars_fragment,n.toneMapping===0?``:Fl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Fs.colorspace_pars_fragment,Nl(`linearToOutputTexel`,n.outputColorSpace),Ll(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Vl).join(`
`)),o=Gl(o),o=Hl(o,n),o=Ul(o,n),s=Gl(s),s=Hl(s,n),s=Ul(s,n),o=Jl(o),s=Jl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=El(i,i.VERTEX_SHADER,v),x=El(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ml(i,b,`vertex`),n=Ml(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Tl(i,m),w=Bl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Dl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ol++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var iu=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ou(e),t.set(e,n)),n}},ou=class{constructor(e){this.id=iu++,this.code=e,this.usedTimes=0}};function su(e){return e===1030||e===37490||e===36285}function cu(e,t,n,r,i,a){let o=new Pn,s=new au,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Is[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,te=F&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,I=!!i.emissiveMap,se=!!i.metalnessMap,L=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,R=he&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let z=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:te,envMapMaxLod:te?z.length-1:null,envMapSize:te?z[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:I,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&su(i.normalMap.format),metalnessMap:se,roughnessMap:L,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:R,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:I&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:L&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:R&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&i.emissiveMap.isVideoTexture===!0&&sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Is[t];n=Co.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ru(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function lu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function uu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function du(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||uu),r.length>1&&r.sort(t||du),i.length>1&&i.sort(t||du)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function pu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new fu,e.set(t,[i])):n>=r.length?(i=new fu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function mu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new G};break;case`SpotLight`:n={position:new W,direction:new W,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function hu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gu=0;function _u(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vu(e){let t=new mu,n=hu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new Cn,o=new Cn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_u);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function yu(e){let t=new vu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function bu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yu(e),t.set(n,[a])):r>=i.length?(a=new yu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var xu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Su=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cu=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],wu=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Tu=new Cn,Eu=new W,Du=new W;function Ou(e,t,n){let r=new zi,i=new U,a=new U,o=new vn,s=new Ao,c=new jo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Eo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:xu,fragmentShader:Su}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ei;m.setAttribute(`position`,new zr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new bn(i.x,i.y,{format:Me,type:be,minFilter:ue,magFilter:ue,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Wi(i.x,i.y,ye),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=R,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L}else l.isPointLight?(d.map=new Gs(i.x),d.map.depthTexture=new Gi(i.x,ve)):(d.map=new bn(i.x,i.y),d.map.depthTexture=new Wi(i.x,i.y,ve)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=R,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ue,d.map.depthTexture.magFilter=ue):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Eu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Eu),Du.copy(e.position),Du.add(Cu[t]),e.up.copy(wu[t]),e.lookAt(Du),e.updateMatrixWorld(),n.makeTranslation(-Eu.x,-Eu.y,-Eu.z),Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new bn(i.x,i.y,{format:Me,type:be}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ku(e,t){function n(){let t=!1,n=new vn,r=null,i=new vn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=zt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new vn().fromArray(ne),ae=new vn().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),se(e.CULL_FACE),pe(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function L(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(L(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?L(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?L(e.CULL_FACE):(se(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):L(e.POLYGON_OFFSET_FILL)}function ye(t){t?se(e.SCISSOR_TEST):L(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function xe(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)}function Se(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function z(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function B(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:L,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:Ae,texImage3D:je,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Fe,uniformBlockBinding:B,texStorage2D:R,texStorage3D:ke,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Pe,viewport:z,reset:Ie}}function Au(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Mt(`canvas`)}function v(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tt:sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&Te(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[oe]:e.REPEAT,[I]:e.CLAMP_TO_EDGE,[se]:e.MIRRORED_REPEAT},re={[L]:e.NEAREST,[ce]:e.NEAREST_MIPMAP_NEAREST,[le]:e.NEAREST_MIPMAP_LINEAR,[ue]:e.LINEAR,[de]:e.LINEAR_MIPMAP_NEAREST,[fe]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=sn.getPrimaries(sn.workingColorSpace),r=o.colorSpace===``?null:sn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Ee(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ke,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&he(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=js(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=js(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=De(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=De(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=sn.getPrimaries(sn.workingColorSpace),r=o.colorSpace===``?null:sn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ee(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ae(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===ke,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=De(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=Ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(i.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&we(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ju(e,t){function n(n,r=``){let i,a=sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Mu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nu=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ki(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Eo({vertexShader:Mu,fragmentShader:Nu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new mo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends Bt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Pu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new ds;T.viewport=new vn;let E=new ds;E.viewport=new vn;let D=[T,E],O=new vs,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new $n,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new $n,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new $n,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ke:R,a=_.stencil?Ce:ve);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new bn(d.textureWidth,d.textureHeight,{format:Oe,type:pe,depthTexture:new Wi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bn(f.framebufferWidth,f.framebufferHeight,{format:Oe,type:pe,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null;function te(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ds,o.layers.enable(n),o.viewport=new vn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ki,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ne=new Ns;ne.setAnimationLoop(te),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},Iu=new Cn,Lu=new tn;Lu.set(-1,0,0,0,1,0,0,0,1);function Ru(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,So(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Iu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Lu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function zu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Bu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vu=null;function Hu(){return Vu===null&&(Vu=new Ei(Bu,16,16,Me,be),Vu.name=`DFG_LUT`,Vu.minFilter=ue,Vu.magFilter=ue,Vu.wrapS=I,Vu.wrapT=I,Vu.generateMipmaps=!1,Vu.needsUpdate=!0),Vu}var Uu=class{constructor(e={}){let{canvas:t=Nt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pe}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Pe,Ne,je]),g=new Set([pe,ve,ge,Ce,xe,Se]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ct;let j=0,M=0,N=null,P=-1,ee=null,F=new vn,te=new vn,ne=null,re=new G(0),ie=0,ae=t.width,oe=t.height,I=1,se=null,L=null,ce=new vn(0,0,ae,oe),le=new vn(0,0,ae,oe),ue=!1,de=new zi,me=new Vi,he=!1,_e=!1,ye=new Cn,we=new W,Te=new vn,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Oe(){return N===null?I:1}let R=n;function ke(e,n){return t.getContext(e,n)}let Ae,Me,z,Fe,B,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,rt,!1),t.addEventListener(`webglcontextcreationerror`,it,!1),R===null){let t=`webgl2`;if(R=ke(t,e),R===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}et()}catch(e){throw t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),H(`WebGLRenderer: `+e.message),e}function et(){Ae=new lc(R),Ae.init(),Ze=new ju(R,Ae),Me=new Us(R,Ae,e,Ze),z=new ku(R,Ae),Me.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),Fe=new fc(R),B=new lu,Ie=new Au(R,Ae,z,B,Me,Ze,Fe),Le=new cc(T),Re=new Ps(R),Qe=new Vs(R,Re),ze=new uc(R,Re,Fe,Qe),Be=new mc(R,ze,Re,Qe,Fe),Je=new pc(R,Me,Ie),Ge=new Ws(B),Ve=new cu(T,Le,Ae,Me,Qe,Ge),He=new Ru(T,B),Ue=new pu,We=new bu(Ae),qe=new Bs(T,Le,z,Be,p,s),Ke=new Ou(T,Be,Me),$e=new zu(R,Fe,Me,z),Ye=new Hs(R,Ae,Fe),Xe=new dc(R,Ae,Fe),Fe.programs=Ve.programs,T.capabilities=Me,T.extensions=Ae,T.properties=B,T.renderLists=Ue,T.shadowMap=Ke,T.state=z,T.info=Fe}m!==1009&&(w=new gc(m,t.width,t.height,o,r,i));let tt=new Fu(T,R);this.xr=tt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&(I=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){tt.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*I,oe*I).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(F.copy(ce).multiplyScalar(Oe()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(te.copy(le).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){L=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),qe.dispose(),Ue.dispose(),We.dispose(),Ie.dispose(),B.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),Qe.dispose(),$e.dispose(),Ve.dispose(),tt.dispose(),tt.removeEventListener(`sessionstart`,dt),tt.removeEventListener(`sessionend`,ft),pt.stop()};function nt(e){e.preventDefault(),Ft(`WebGLRenderer: Context Lost.`),E=!0}function rt(){Ft(`WebGLRenderer: Context Restored.`),E=!1;let e=Fe.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;et(),Fe.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function it(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),ot(t)}function ot(e){st(e),B.remove(e)}function st(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Qe.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=Re.get(c),g=Xe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*Oe()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*Oe()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ae.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bt(e,t,r),e.side=0,e.needsUpdate=!0,bt(e,t,r),e.side=2):bt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=We.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,he=Ge.init(this.clippingPlanes,_e),he===!0&&Ge.setGlobalState(this.clippingPlanes,t),D!==null&&Ke.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ct(o,n,t,e),r.add(o)}else ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ae.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lt=null;function ut(e){lt&&lt(e)}function dt(){pt.stop()}function ft(){pt.start()}let pt=new Ns;pt.setAnimationLoop(ut),typeof self<`u`&&pt.setContext(self),this.setAnimationLoop=function(e){lt=e,tt.setAnimationLoop(e),e===null?pt.stop():pt.start()},tt.addEventListener(`sessionstart`,dt),tt.addEventListener(`sessionend`,ft),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=tt.enabled===!0&&tt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(t),t=tt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=We.get(e,C.length),x.init(t),x.state.textureUnits=Ie.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):de.setFromProjectionMatrix(ye,kt,t.reversedDepth),_e=this.localClippingEnabled,he=Ge.init(this.clippingPlanes,_e),b=Ue.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&mt(e,t,-1/0,T.sortObjects)}mt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,L),De=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,De&&qe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&Ge.beginShadows();let i=x.state.shadowsArray;if(Ke.render(i,e,t),he===!0&&Ge.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gt(n,r,e,i[t]);De&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ht(b,e,n,n.viewport)}}else r.length>0&&gt(n,r,e,t),De&&qe.render(e),ht(b,e,t)}N!==null&&M===0&&(Ie.updateMultisampleRenderTarget(N),Ie.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Qe.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],Ie.setTextureUnits(x.state.textureUnits),he===!0&&Ge.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function mt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Be.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Te.z,s,t)}}else a.visible&&b.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mt(i[e],t,n,r)}function ht(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&Ge.setGlobalState(T.clippingPlanes,n),r&&z.viewport(F.copy(r)),i.length>0&&_t(i,t,n),a.length>0&&_t(a,t,n),o.length>0&&_t(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function gt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ae.has(`EXT_color_buffer_half_float`)||Ae.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new bn(1,1,{generateMipmaps:!0,type:e?be:pe,minFilter:fe,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),ie=T.getClearAlpha(),ie<1&&T.setClearColor(0xffffff,.5),T.clear(),De&&qe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&Ge.setGlobalState(T.clippingPlanes,r),_t(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Ae.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function _t(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vt(o,t,n,s,l,c)}}function vt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function yt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bt(e,t,n){t.isScene!==!0&&(t=Ee);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=Ve.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),wt(e,s),r.needsLights=Dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xt(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function St(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Tl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Ee),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:sn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(he===!0&&(_e===!0||e!==ee)){let t=e===ee&&r.id===P;Ge.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?xt(r,t,i,s,h):bt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,we.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,Ie),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,Ie),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,Ie),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,Ie)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,Ie),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,Ie),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,Ie));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Je.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Hu()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Et(j,k),a&&r.fog===!0&&He.refreshFogUniforms(j,a),He.refreshMaterialUniforms(j,r,I,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Tl.upload(R,St(v),j,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Tl.upload(R,St(v),j,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];$e.update(n,w),$e.bind(n,w)}}return w}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,z.viewport(F),z.scissor(te),z.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else F.copy(ce).multiplyScalar(I).floor(),te.copy(le).multiplyScalar(I).floor(),ne=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(F),z.scissor(te),z.setScissorTest(ne),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Ot(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Ot(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Ze.convert(c),Ze.convert(l),a)}finally{let e=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Ot(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Ze.convert(l),Ze.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Rt(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ze.convert(t.format),_=Ze.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return kt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}},Wu={x0:-40,y0:40,x1:130,y1:110},Gu={x:57,y:72,th:0},Ku={x:40,y:72,phi:0},qu=[{x:100,y:62},{x:150,y:62},{x:230,y:40},{x:300,y:12},{x:345,y:6.6}];function Ju(e,t,n,r){let i=r+310;return{id:e,name:t,town:n,bx:i,by:420,mouth:{x:i,y:420-o.depth},u:{x:0,y:1},exitX:r}}var Yu={warehouse:Ju(`warehouse`,`Khanna Anaaj Mandi`,`Khanna`,1350),coop:Ju(`coop`,`Phagwara Cold Store`,`Phagwara`,2550)},Xu=[`warehouse`,`coop`];function Zu(e){let t=e.exitX-1350;return[{x:1350+t,y:6.6},{x:1420+t,y:9},{x:1500+t,y:25},{x:1560+t,y:60},{x:1590+t,y:120},{x:1600+t,y:200},{x:1640+t,y:270},{x:e.bx+40,y:e.by-120}]}function Qu(e){return{x0:e.bx-60,y0:e.by-120,x1:e.bx+70,y1:e.by+30}}var $u=(e,t,n)=>e>=n.x0&&e<=n.x1&&t>=n.y0&&t<=n.y1,ed=(e,t,n)=>{let r=1/0;for(let i=0;i+1<n.length;i++)r=Math.min(r,T(e,t,n[i].x,n[i].y,n[i+1].x,n[i+1].y));return r};Zu(Yu.warehouse),Zu(Yu.coop);function td(e,t){if($u(e,t,Wu)||e>=r.start&&e<=r.end&&Math.abs(t)<=r.shoulderEdge||ed(e,t,qu)<4.5)return!0;for(let n of Object.values(Yu))if($u(e,t,Qu(n))||ed(e,t,Zu(n))<4.5)return!0;return!1}var nd=(e,t,n,r,i,a=0)=>({x:e,y:t,h:a,hl:n,hw:r,kind:i}),rd={toll:{x:720},dhaba:{x:880},fuel:{x:1700},shrine:{x:1480,y:-15}},id=r.bumpAt.map(e=>({x:e.x,w:.7,y0:-r.shoulderEdge,y1:r.shoulderEdge,near:e.x<760?`toll`:`dhaba`})),ad=[[450,1330],[1600,2530],[2800,3100]],od=[{x:900,y:9.2},{x:2e3,y:9.2}];function sd(e){let t=[],n=o.width/2+1.25+1.25+0;for(let r of[-1,1])t.push(nd(e.bx+r*n,e.by-6.25,6.15,1.25,`trailer`,Math.PI/2));return t.push(nd(e.bx,e.by+15,62,15,`building`,0)),t}function cd(){let e=[];e.push(nd(45,112,90,.6,`fence`)),e.push(nd(-42,75,.6,38,`fence`)),e.push(nd(132,100,.6,12,`fence`)),e.push(nd(30,42,22,5,`building`));for(let t=0;t<4;t++)e.push(nd(-18+t*18,102,6.25,1.25,`trailer`));for(let t=0;t<2;t++)e.push(nd(0+t*20,86,6.25,1.25,`trailer`));e.push(nd((r.start+r.end)/2,-r.railY,(r.end-r.start)/2,.25,`rail`));for(let[t,n]of ad)e.push(nd((t+n)/2,r.railY,(n-t)/2,.25,`rail`));e.push(nd(r.end+2,0,.6,14,`fence`));for(let t of od)e.push(nd(t.x,t.y,2.4,.95,`cruiser`));for(let t of Object.values(Yu))e.push(...sd(t));return e}function ld(){let e=[],t=(t,n)=>e.push({x:t,y:n,hit:!1,vx:0,vy:0,z:0,vz:0,rot:0,t:0});for(let e=0;e<8;e++)t(120+e*12,49.5);for(let e of Object.values(Yu)){for(let n=0;n<6;n++)t(e.bx-12+n*5,e.by-14.5-n%2);t(e.bx-o.width/2-.2,e.mouth.y-1.2),t(e.bx+o.width/2+.2,e.mouth.y-1.2)}for(let e of[610,1180,1850,2290])for(let n=0;n<5;n++)t(e+n*6,8.6-n*.35);for(let e of[980,1560])for(let n=0;n<6;n++)t(e+n*7,7.2);return e}function ud(e){let t=Yu[e],n=[];for(let e=420;e<t.exitX-20;e+=250)n.push({x:e,y:r.laneEast[0]});let i=Zu(t),a=[{x:56,y:70},{x:100,y:62},...qu.slice(1),...n,...i],o={x:t.bx+40,y:t.by-60};a.push(o);let s=t.bx+22;for(let e=1;e<=8;e++){let n=-(e/8)*Math.PI;a.push({x:s+18*Math.cos(n),y:t.by-60-18*Math.sin(n)})}a.push({x:t.bx,y:t.by-85},{x:t.bx,y:t.by-100});let c=(e,t)=>({x:e.x,y:e.y,th:Math.atan2(t.y-e.y,t.x-e.x)}),l=a.findIndex(e=>e.x>=800&&e.y===r.laneEast[0]),u=a.findIndex(e=>e.x===i[4].x&&e.y===i[4].y);return{dest:e,path:a,cps:[c({x:Gu.x,y:Gu.y},{x:100,y:72}),c(a[2],a[3]),c(a[l],a[l+1]),c(a[u],a[u+1])]}}function dd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ei;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=fd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=fd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function fd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new zr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var pd=class{geos=[];col(e,t,n=0){let r=new G(t);n&&r.offsetHSL(0,0,(Math.random()-.5)*n);let i=e.getAttribute(`position`).count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return e.setAttribute(`color`,new zr(a,3)),e.deleteAttribute(`uv`),e.index,this.geos.push(e),e}box(e,t,n,r,i,a,o,s=0,c=0){let l=new qi(e,t,n);return c&&l.rotateZ(c),s&&l.rotateY(s),l.translate(r,i,a),this.col(l,o),this}cyl(e,t,n,r,i,a,o,s=`y`,c=e){let l=new Ji(c,e,t,n);return s===`x`&&l.rotateZ(Math.PI/2),s===`z`&&l.rotateX(Math.PI/2),l.translate(r,i,a),this.col(l,o),this}sphere(e,t,n,r,i,a=1,o=1,s=1){let c=new go(e,8,6);return c.scale(a,o,s),c.translate(t,n,r),this.col(c,i),this}ground(e,t,n,r,i,a=0,o=.03){let s=new mo(n,r);return s.rotateX(-Math.PI/2),a&&s.rotateY(a),s.translate(e,o,t),this.col(s,i),this}geometry(){let e=dd(this.geos.map(e=>(e.index,e)),!1);for(let e of this.geos)e.dispose();return this.geos=[],e}mesh(e){return new K(this.geometry(),e??new ko({vertexColors:!0}))}},md=(e,t={})=>new fi({color:e,...t}),hd=e=>({s:e>>>0});function J(e){e.s=e.s+0x6d2b79f5>>>0;let t=e.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}var Y=(e,t,n)=>t+(n-t)*J(e),gd=(e,t)=>t[Math.min(t.length-1,Math.floor(J(e)*t.length))];function _d(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}var vd=class{size;c;g;x=12;y=4;rowH=0;constructor(e=2048){this.size=e,[this.c,this.g]=_d(e,e),this.g.fillStyle=`#ffffff`,this.g.fillRect(0,0,8,8)}get white(){return[4/this.size,1-4/this.size]}add(e,t,n,r){let i=e+10,a=t+10;if(this.x+i>this.size&&(this.x=4,this.y+=this.rowH,this.rowH=0),this.y+a>this.size)throw Error(`atlas full`);let o=this.g;o.save(),o.beginPath(),o.rect(this.x,this.y,i,a),o.clip(),o.fillStyle=n,o.fillRect(this.x,this.y,i,a),o.translate(this.x+5,this.y+5),r(o,e,t),o.restore();let s=this.size,c={u0:(this.x+5)/s,u1:(this.x+5+e)/s,v1:1-(this.y+5)/s,v0:1-(this.y+5+t)/s};return this.x+=i,this.rowH=Math.max(this.rowH,a),c}texture(){let e=new Ui(this.c);return e.colorSpace=Ct,e.anisotropy=16,e}},yd=new Cn,bd=new G,xd=class{white;geos=[];stack=[];m=new Cn;constructor(e){this.white=e}at(e,t,n,r,i){return this.stack.push(this.m.clone()),this.m.multiply(yd.makeRotationY(r).setPosition(e,t,n)),i(),this.m=this.stack.pop(),this}add(e,t,n,r){let i=e.index?e.toNonIndexed():e;i!==e&&e.dispose(),i.applyMatrix4(this.m);let a=i.getAttribute(`position`).count,o=new Float32Array(a*3),s=bd.set(t);if(n===void 0)for(let e=0;e<a;e++)o[e*3]=s.r,o[e*3+1]=s.g,o[e*3+2]=s.b;else{i.computeBoundingBox();let e=i.boundingBox,t=new G(n),r=i.getAttribute(`position`),c=e.max.y-e.min.y||1;for(let n=0;n<a;n++){let i=(r.getY(n)-e.min.y)/c;o[n*3]=t.r+(s.r-t.r)*i,o[n*3+1]=t.g+(s.g-t.g)*i,o[n*3+2]=t.b+(s.b-t.b)*i}}i.setAttribute(`color`,new zr(o,3));let c=i.getAttribute(`uv`),l=new Float32Array(a*2);for(let e=0;e<a;e++)r&&c?(l[e*2]=r.u0+c.getX(e)*(r.u1-r.u0),l[e*2+1]=r.v0+c.getY(e)*(r.v1-r.v0)):(l[e*2]=this.white[0],l[e*2+1]=this.white[1]);return i.setAttribute(`uv`,new zr(l,2)),this.geos.push(i),this}box(e,t,n,r,i,a,o,s=0,c){let l=new qi(e,t,n);return s&&l.rotateY(s),l.translate(r,i,a),this.add(l,o,c)}tilt(e,t,n,r,i,a,o,s,c=0){let l=new qi(e,t,n);return l.rotateZ(s),c&&l.rotateY(c),l.translate(r,i,a),this.add(l,o)}cyl(e,t,n,r,i,a,o,s=`y`,c=e,l){let u=new Ji(c,e,t,n);return s===`x`&&u.rotateZ(Math.PI/2),s===`z`&&u.rotateX(Math.PI/2),u.translate(r,i,a),this.add(u,o,l)}sphere(e,t,n,r,i,a=1,o=1,s=1,c,l=7){let u=new go(e,l,Math.max(2,Math.round(l*.6)));return u.scale(a,o,s),u.translate(t,n,r),this.add(u,i,c)}cone(e,t,n,r,i,a,o,s){let c=new Yi(e,t,n);return c.translate(r,i,a),this.add(c,o,s)}gable(e,t,n,r,i,a,o,s=o){let c=t/2,l=e/2,u=(e,t,n)=>[e,t,n],d=[],f=(e,t,n,r)=>{d.push(e,t,n,e,n,r)};f(u(-l,0,c),u(l,0,c),u(l,n,0),u(-l,n,0)),f(u(l,0,-c),u(-l,0,-c),u(-l,n,0),u(l,n,0)),d.push(u(-l,0,-c),u(-l,0,c),u(-l,n,0)),d.push(u(l,0,c),u(l,0,-c),u(l,n,0));let p=new Float32Array(d.flat()),m=new ei;return m.setAttribute(`position`,new zr(p,3)),m.setAttribute(`uv`,new zr(new Float32Array(p.length/3*2),2)),m.computeVertexNormals(),m.translate(r,i,a),this.add(m,o)}beam(e,t,n,r){let i=new qi(e.distanceTo(t),n,n);new Cn().lookAt(new W,t.clone().sub(e),new W(0,1,0));let a=new Qt().setFromUnitVectors(new W(1,0,0),t.clone().sub(e).normalize());return i.applyMatrix4(new Cn().compose(e.clone().add(t).multiplyScalar(.5),a,new W(1,1,1))),this.add(i,r)}wedge(e,t,n,r,i,a,o,s=0){let c=e/2,l=(e,t,n)=>[e,t,n],u=[],d=(e,t,n,r)=>{u.push(e,t,n,e,n,r)};d(l(-c,0,0),l(c,0,0),l(c,n,0),l(-c,n,0)),d(l(-c,n,0),l(c,n,0),l(c,0,t),l(-c,0,t)),u.push(l(-c,0,0),l(-c,n,0),l(-c,0,t)),u.push(l(c,0,0),l(c,0,t),l(c,n,0));for(let e=0;e<u.length;e+=3){let t=u[e+1];u[e+1]=u[e+2],u[e+2]=t}let f=new ei,p=new Float32Array(u.flat());return f.setAttribute(`position`,new zr(p,3)),f.setAttribute(`uv`,new zr(new Float32Array(p.length/3*2),2)),f.computeVertexNormals(),s&&f.rotateY(s),f.translate(r,i,a),this.add(f,o)}flat(e,t,n,r,i,a=.05,o=0,s){let c=new mo(n,r);return c.rotateX(-Math.PI/2),o&&c.rotateY(o),c.translate(e,a,t),this.add(c,i,void 0,s)}panel(e,t,n,r,i,a,o=0xffffff,s=0){let c=new mo(e,t);return s&&c.rotateY(s),c.translate(n,r,i),this.add(c,o,void 0,a)}board(e,t,n,r,i,a,o=4869200){return this.box(e+.16,t+.16,.14,n,r,i-.08,o),this.panel(e,t,n,r,i+0,a)}geometry(){if(!this.geos.length)return null;let e=dd(this.geos,!1);for(let e of this.geos)e.dispose();return this.geos=[],e}},Sd=(e,t=!1,n=16)=>{let r=new Ui(e);return r.colorSpace=Ct,r.anisotropy=n,t&&(r.wrapS=oe,r.wrapT=oe),r};function Cd(e,t,n,r,i,a,o,s=`"Trebuchet MS", Arial, sans-serif`,c=`bold`,l){let u=a;for(e.font=`${c} ${u}px ${s}`;e.measureText(t).width>i&&u>8;)u-=2,e.font=`${c} ${u}px ${s}`;e.textAlign=`center`,e.textBaseline=`middle`,l&&(e.lineJoin=`round`,e.lineWidth=u*.16,e.strokeStyle=l,e.strokeText(t,n,r)),e.fillStyle=o,e.fillText(t,n,r)}function wd(e){try{let[,t]=_d(64,64);t.font=`32px "Trebuchet MS", Arial, sans-serif`;let n=t.measureText(e).width,r=t.measureText(`￿￿￿`).width,i=t.measureText(`͸͸͸`).width;return n>0&&Math.abs(n-r)>.5&&Math.abs(n-i)>.5}catch{return!1}}var Td=21.8;function Ed(e,t,n,r,i,a=.06,o=2){for(let s=0;s<r;s++){let r=J(i)<.5?0:255;e.fillStyle=`rgba(${r},${r},${r},${a*(.4+J(i))})`,e.fillRect(J(i)*t,J(i)*n,o*(.5+J(i)),o*(.5+J(i)))}}function Dd(e,t,n,r,i,a,o,s=.25){e.fillStyle=a,e.beginPath();for(let a=0;a<=14;a++){let c=a/14*Math.PI*2,l=1+(J(o)-.5)*s*2,u=t+Math.cos(c)*r*l,d=n+Math.sin(c)*i*l;a===0?e.moveTo(u,d):e.lineTo(u,d)}e.closePath(),e.fill()}function Od(){let e=hd(77),t=4096,[n,r]=_d(t,512),i=e=>e/72*t,a=e=>(10.9-e)/Td*512,o=t/72,s=512/Td;r.fillStyle=`#7d776b`,r.fillRect(0,0,t,512);for(let n=0;n<90;n++){let n=J(e)<.5?20:200;Dd(r,J(e)*t,J(e)*512,Y(e,60,260),Y(e,20,60),`rgba(${n},${n-4},${n-10},0.05)`,e,.5)}for(let e of[1,-1])for(let n of[3,6.6]){let i=e*n;for(let e of[-.85,.85]){let n=r.createLinearGradient(0,a(i+e+.5),0,a(i+e-.5));n.addColorStop(0,`rgba(25,22,20,0)`),n.addColorStop(.5,`rgba(25,22,20,0.15)`),n.addColorStop(1,`rgba(25,22,20,0)`),r.fillStyle=n,r.fillRect(0,a(i+e+.5),t,+s)}r.fillStyle=`rgba(170,160,145,0.05)`,r.fillRect(0,a(i+.3),t,.6*s)}for(let n=0;n<40;n++){let n=J(e)<.5?6.6:-6.6;Dd(r,J(e)*t,a(n+Y(e,-1,1)),Y(e,6,22),Y(e,4,9),`rgba(15,12,10,0.14)`,e)}Ed(r,t,512,6e4,e,.07,2.2),Ed(r,t,512,6e3,e,.12,3.5);let c=(n,i)=>{r.fillStyle=`#a89873`,r.fillRect(0,a(n),t,a(i)-a(n));for(let o=0;o<900;o++)r.fillStyle=`rgba(${J(e)<.5?`120,105,80`:`210,195,160`},0.18)`,r.fillRect(J(e)*t,a(n)+J(e)*(a(i)-a(n)),Y(e,3,14),Y(e,2,6));for(let o=0;o<260;o++)r.fillStyle=`rgba(95,100,55,0.45)`,r.fillRect(J(e)*t,a(n)+J(e)*(a(i)-a(n)),Y(e,2,6),Y(e,2,4))};c(10.9,8.55),c(-8.55,-10.9);for(let n of[1,-1])for(let i=0;i<70;i++)Dd(r,J(e)*t,a(n*(8.4-J(e)*J(e)*1.6)),Y(e,25,110),Y(e,3,14),`rgba(176,160,122,0.22)`,e,.5);r.fillStyle=`#85774f`,r.fillRect(0,a(1.2),t,a(-1.2)-a(1.2));for(let n=0;n<500;n++)r.fillStyle=J(e)<.6?`rgba(95,110,55,0.5)`:`rgba(180,160,110,0.35)`,r.fillRect(J(e)*t,a(1.1)+J(e)*(a(-1.1)-a(1.1)),Y(e,3,12),Y(e,2,5));for(let n=0;n<9;n++){let n=a((J(e)<.5?1:-1)*Y(e,2.4,7.2)),i=J(e)*t,c=Y(e,1.8,4.6)*o,l=Y(e,.8,1.7)*s;r.fillStyle=`rgba(198,190,176,0.10)`,r.fillRect(i-c/2-3,n-l/2-3,c+6,l+6),r.fillStyle=`rgba(92,88,82,0.9)`,r.beginPath();let u=()=>(J(e)-.5)*6;r.moveTo(i-c/2+u(),n-l/2+u()),r.lineTo(i+u(),n-l/2+u()),r.lineTo(i+c/2+u(),n-l/2+u()),r.lineTo(i+c/2+u(),n+u()),r.lineTo(i+c/2+u(),n+l/2+u()),r.lineTo(i+u(),n+l/2+u()),r.lineTo(i-c/2+u(),n+l/2+u()),r.lineTo(i-c/2+u(),n+u()),r.closePath(),r.fill();for(let t=0;t<120;t++)r.fillStyle=`rgba(255,255,255,${.03+J(e)*.05})`,r.fillRect(i+(J(e)-.5)*c,n+(J(e)-.5)*l,2,2)}for(let n=0;n<14;n++){let n=(J(e)<.5?1:-1)*Y(e,2.4,8);Dd(r,J(e)*t,a(n),Y(e,4,10),Y(e,3,6),`rgba(38,35,32,0.7)`,e,.5)}r.lineCap=`round`;for(let n=0;n<80;n++){let n=J(e)*t,i=J(e)*512;r.strokeStyle=`rgba(30,27,24,${.3+J(e)*.25})`,r.lineWidth=Y(e,1,2.2),r.beginPath(),r.moveTo(n,i);let a=4+Math.floor(J(e)*7),o=J(e)<.7?0:Math.PI/2;for(let t=0;t<a;t++)n+=Math.cos(o+(J(e)-.5)*1.4)*Y(e,12,50),i+=Math.sin(o+(J(e)-.5)*1.4)*Y(e,8,30),r.lineTo(n,i);r.stroke()}let l=(e,n,i)=>{r.fillStyle=n,r.fillRect(0,a(e)-i/2*s,t,i*s)};l(8.4,`#cfa72d`,.16),l(-8.4,`#cfa72d`,.16),l(1.5,`#d9d4c6`,.16),l(-1.5,`#d9d4c6`,.16),r.fillStyle=`#e3ded0`;for(let e of[4.8,-4.8])for(let t=0;t<8;t++)r.fillRect(i(t*9),a(e)-.07*s,3*o,.14*s);for(let n=0;n<6e3;n++){let n=[8.4,-8.4,1.5,-1.5,4.8,-4.8][Math.floor(J(e)*6)];r.fillStyle=`rgba(${86+Math.floor(J(e)*20)},${80+Math.floor(J(e)*20)},72,${.35+J(e)*.4})`,r.fillRect(J(e)*t,a(n)+(J(e)-.5)*.2*s,Y(e,2,9),Y(e,1.5,4))}for(let n=0;n<10;n++)J(e)*512,r.strokeStyle=`rgba(12,10,9,0.5)`,r.lineWidth=2.5,r.beginPath(),r.moveTo(J(e)*t,a(8.2)),r.lineTo(J(e)*t,a(-8.2)),r.globalAlpha=.25,r.stroke(),r.globalAlpha=1;return Sd(n,!0)}function kd(){let e=hd(31),[t,n]=_d(512,512);n.fillStyle=`#b8a27c`,n.fillRect(0,0,512,512);for(let t=0;t<40;t++){let t=J(e)<.5?120:235;Dd(n,J(e)*512,J(e)*512,Y(e,20,90),Y(e,15,60),`rgba(${t},${t-10},${t-40},0.10)`,e,.5)}for(let t=0;t<6;t++){let t=J(e)*512;n.fillStyle=`rgba(70,58,42,0.16)`,n.fillRect(0,t,512,7),n.fillRect(0,t+22,512,7)}for(let t=0;t<8;t++)Dd(n,J(e)*512,J(e)*512,Y(e,6,26),Y(e,5,16),`rgba(40,32,24,0.12)`,e,.5);Ed(n,512,512,9e3,e,.12,2);for(let t=0;t<350;t++)n.fillStyle=`rgba(${J(e)<.5?`240,230,205`:`90,80,62`},0.5)`,n.fillRect(J(e)*512,J(e)*512,Y(e,1.5,3.5),Y(e,1.5,3));return Sd(t,!0)}function Ad(){let e=hd(55),[t,n]=_d(256,256);n.fillStyle=`#8a857b`,n.fillRect(0,0,256,256),Ed(n,256,256,3500,e,.08,2),n.fillStyle=`rgba(25,22,20,0.2)`,n.fillRect(0,70,256,22),n.fillRect(0,164,256,22),n.fillStyle=`#a99a76`,n.fillRect(0,0,256,22),n.fillRect(0,234,256,22);for(let t=0;t<80;t++)n.fillStyle=`rgba(176,160,122,0.3)`,n.fillRect(J(e)*256,J(e)*256<128?J(e)*36:220+J(e)*36,Y(e,4,18),Y(e,2,6));n.fillStyle=`#d9d4c6`,n.fillRect(0,26,256,4),n.fillRect(0,226,256,4),n.fillStyle=`#d9b43a`,n.fillRect(0,126,128,5);for(let t=0;t<6;t++){n.strokeStyle=`rgba(15,12,10,0.5)`,n.lineWidth=1.2,n.beginPath();let t=J(e)*256,r=40+J(e)*170;n.moveTo(t,r);for(let i=0;i<4;i++)t+=Y(e,8,30),r+=Y(e,-12,12),n.lineTo(t,r);n.stroke()}return Sd(t,!0)}function jd(){let e=hd(9),[t,n]=_d(256,256);n.fillStyle=`#e8e8e8`,n.fillRect(0,0,256,256);for(let e=0;e<12;e++)n.fillStyle=`#b4b4b4`,n.fillRect(e*21.3+14,0,7,256),n.fillStyle=`#f8f8f8`,n.fillRect(e*21.3+3,0,8,256);for(let t=0;t<5e3;t++){let t=J(e)<.5?255:120;n.fillStyle=`rgba(${t},${t},${t},0.22)`,n.fillRect(J(e)*256,J(e)*256,2,3)}return Sd(t,!0)}function Md(){let[e,t]=_d(128,32);return t.fillStyle=`#1b1a18`,t.fillRect(0,0,64,32),t.fillStyle=`#e3b72a`,t.fillRect(64,0,64,32),t.fillStyle=`rgba(255,255,255,0.12)`,t.fillRect(0,0,128,5),t.fillStyle=`rgba(0,0,0,0.25)`,t.fillRect(0,27,128,5),Sd(e,!0,8)}function Nd(){let e=hd(12),[t,n]=_d(1024,512),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,`#6fa8d8`),r.addColorStop(.2,`#8fbfe4`),r.addColorStop(.36,`#bcd8e6`),r.addColorStop(.45,`#e6e3cf`),r.addColorStop(.5,`#f0e4c4`),r.addColorStop(1,`#f0e4c4`),n.fillStyle=r,n.fillRect(0,0,1024,512);for(let t=0;t<26;t++){let t=60+J(e)*900,r=Y(e,130,215),i=n.createRadialGradient(t,r,2,t,r,Y(e,60,150));i.addColorStop(0,`rgba(255,250,240,0.38)`),i.addColorStop(1,`rgba(255,250,240,0)`),n.save(),n.translate(t,r),n.scale(1,.14),n.translate(-t,-r),n.fillStyle=i,n.fillRect(t-200,r-200,400,400),n.restore()}let i=n.createLinearGradient(0,200,0,256);i.addColorStop(0,`rgba(244,230,196,0)`),i.addColorStop(1,`rgba(244,230,196,0.85)`),n.fillStyle=i,n.fillRect(0,200,1024,56);let a=new Ui(t);return a.colorSpace=Ct,a.wrapS=oe,a}function Pd(){let[e,t]=_d(256,256),n=t.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,`rgba(255,255,244,1)`),n.addColorStop(.07,`rgba(255,250,225,1)`),n.addColorStop(.12,`rgba(255,238,190,0.9)`),n.addColorStop(.22,`rgba(255,224,160,0.35)`),n.addColorStop(.5,`rgba(255,214,150,0.10)`),n.addColorStop(1,`rgba(255,214,150,0)`),t.fillStyle=n,t.fillRect(0,0,256,256);let r=new Ui(e);return r.colorSpace=Ct,r}function Fd(){let[e,t]=_d(64,64),n=t.createRadialGradient(32,32,2,32,32,32);n.addColorStop(0,`rgba(235,228,215,0.85)`),n.addColorStop(.6,`rgba(210,200,188,0.4)`),n.addColorStop(1,`rgba(200,190,178,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Ui(e);return r.colorSpace=Ct,r}var Id=0xf0e4c4,Ld=38*Math.PI/180,Rd=15*Math.PI/180,zd=new W(Math.cos(Rd)*Math.cos(Ld),Math.sin(Rd),-Math.cos(Rd)*Math.sin(Ld)),Bd=class{sky;disc;hemi;sun;fog;shadowed=[];constructor(e,t,n){e.toneMapping=4,e.toneMappingExposure=1,e.outputColorSpace=Ct,e.shadowMap.enabled=!0,e.shadowMap.type=2,this.fog=new ar(Id,120,n?680:1060),t.fog=this.fog,t.background=new G(Id),this.sky=new K(new go(1350,32,16),new fi({map:Nd(),side:1,fog:!1,depthWrite:!1,toneMapped:!1})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.disc=new K(new mo(1,1),new fi({map:Pd(),transparent:!0,blending:2,depthWrite:!1,fog:!1,toneMapped:!1})),this.disc.scale.setScalar(460),this.disc.renderOrder=-9,this.disc.frustumCulled=!1,this.hemi=new $o(0xd6e6f2,0xb59d72,1.85),this.sun=new ms(0xffd8a0,3.1),this.sun.shadow.mapSize.set(2048,2048);let r=this.sun.shadow.camera;r.left=-30,r.right=30,r.top=30,r.bottom=-30,r.near=1,r.far=220,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.05,this.sun.castShadow=!n,t.add(this.sky,this.disc,this.hemi,this.sun,this.sun.target)}setLow(e){this.sun.castShadow=!e,this.fog.far=e?680:1060}castFrom(e){this.shadowed=e;for(let t of e)t.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!1)})}update(e,t){this.sky.position.copy(e.position),this.disc.position.copy(e.position).addScaledVector(zd,1280),this.disc.quaternion.copy(e.quaternion);let n=60/2048,r=Math.round(t.x/n)*n,i=Math.round(t.z/n)*n;this.sun.target.position.set(r,0,i),this.sun.position.set(r+zd.x*90,zd.y*90,i+zd.z*90),this.shadowed}},Vd=e=>({x:e.x,y:e.y,h:e.th,hl:e.len/2,hw:e.wid/2}),Hd=e=>((Math.imul(Math.floor(e)+7,0x9e3779b1)>>>16)%100+100)%100,Ud=e=>Hd(e.x)<38,Wd=e=>+(Hd(e.x+3)<45),Gd=e=>!Ud(e)&&Hd(e.x+11)<50,Kd=e=>e.id%3==0,qd=e=>e.id%3==1,Jd=e=>Ud(e)?{x:e.x,y:e.y,h:Math.PI/2,hl:2.2,hw:.9}:{x:e.x,y:e.y,h:Math.PI/2,hl:1.1,hw:.55},Yd=Object.keys(u.kinds).map(e=>({kind:e,...u.kinds[e]})),Xd={auto:u.autoPaint,tractor:u.tractorPaint,truck:u.truckPaint,tempo:u.tempoPaint,bike:u.bikePaint},Zd=1.3,Qd=4,$d=2,ef=()=>r.laneEast[0]+Math.sign(r.laneEast[0])*(r.laneW/2+1.3),tf=(e,t)=>e===1?r.laneEast[t]:r.laneWest[t];function nf(e,t,n,r,i){let a=e.rng,o=n===0?0:1,s=Yd[0];if(i)s=Yd.find(e=>e.kind===i);else{let e=e=>e.w[o]*(t===-1&&(e.kind===`tractor`||e.kind===`auto`)?3:1),n=J(a)*Yd.reduce((t,n)=>t+e(n),0);for(let t of Yd)if(n-=e(t),n<=0&&e(t)>0){s=t;break}}let c=t===1?n===0?62:88:n===0?78:96,l=(s.v?Y(a,s.v[0],s.v[1]):(c+Y(a,-8,10))*s.mult)/3.6,d=tf(t,n),f=Xd[s.kind]??u.carPaint;return{id:e.nextCarId++,kind:s.kind,dir:t,lane:n,x:r,y:d,v:l,th:t===1?0:Math.PI,len:s.len,wid:s.wid,color:gd(a,f),fromY:d,toY:d,lc:1,cd:0,vDes:l,spin:0,svx:0,svy:0,w:0,nmT:0,nmMin:9,nmDone:!1,honk:0,dead:!1}}function rf(e,t){let n=nf(e,-1,0,t,`tractor`);return n.lane=2,n.y=n.fromY=n.toY=ef(),n.vDes=n.v=u.wrongSideKmh/3.6,n.cd=1e9,n}function af(e,t){let n=e.truck.x;if(n<120||n>r.end+150)return;let i=[[1,0],[1,1],[-1,0],[-1,1]];if(!t&&n>300&&!e.cars.some(e=>!e.dead&&e.lane===2&&e.dir===-1)&&J(e.rng)<u.wrongSideChance){let t=n+520;t<r.end-60&&!od.some(e=>e.x>n-280&&e.x<t+40)&&e.cars.push(rf(e,t))}let a=(e,t)=>e===1?t===0?85:135:100;for(let[o,s]of i){let i=e.cars.filter(e=>!e.dead&&e.dir===o&&e.lane===s);if(t){let t=n-90+Y(e.rng,0,40);for(;t<n+520;)Math.abs(t-n)>30&&t>r.start+50&&t<r.end-20&&e.cars.push(nf(e,o,s,t)),t+=a(o,s)*Y(e.rng,.6,1.5)}else{let t=o===1?Math.max(n-1e9,...i.map(e=>e.x)):Math.max(...i.map(e=>e.x),-1e9),c=n+520;if(t<c-a(o,s)*.9&&c<r.end&&e.cars.push(nf(e,o,s,c)),o===1&&s===1&&!i.some(e=>e.x<n-40&&e.x>n-200)&&J(e.rng)<.5&&n>250){let t=nf(e,1,1,n-190,gd(e.rng,[`hatch`,`hatch`,`sedan`,`suv`,`suv`]));t.vDes=Y(e.rng,100,118)/3.6,t.v=t.vDes,e.cars.push(t)}}}}function of(e){let t=e.truck,n=[],r=te(t),i=Math.abs(Math.cos(r.h))*r.hl+Math.abs(Math.sin(r.h))*r.hw;if(n.push({x0:r.x-i,x1:r.x+i,y:r.y,v:t.v*Math.cos(t.th)}),t.hitched){let e=ne(t),r=Math.abs(Math.cos(e.h))*e.hl+Math.abs(Math.sin(e.h))*e.hw;n.push({x0:e.x-r,x1:e.x+r,y:e.y,v:t.v*Math.cos(t.th)})}for(let t of e.moose)(t.active&&t.state!==3||t.active&&t.y>-12)&&n.push({x0:t.x-.8,x1:t.x+.8,y:Jd(t).y,v:0});return n}function sf(e,t,n,r){let i=tf(t.dir,n);for(let n of e.cars){if(n===t||n.dead||n.dir!==t.dir||Math.abs(n.y-i)>2.6&&Math.abs(n.toY-i)>2.6)continue;let e=(n.x-t.x)*t.dir;if(e>-16-(n.v-t.v>0?10:0)&&e<24+(t.v-n.v>0?(t.v-n.v)*1.5:0))return!1}for(let e of r){if(Math.abs(e.y-i)>2.8)continue;let n=(e.x0+e.x1)/2-t.x;if(t.dir===1&&n>-18&&n<26)return!1}return!0}function cf(e,t,n,i,o){let s=e.truck,c=of(e);e.spawnT-=t,e.spawnT<=0&&(e.spawnT=.4,af(e,!1));let l=[te(s),...s.hitched?[ne(s)]:[]];for(let d of e.cars){if(d.dead)continue;if(d.cd=Math.max(0,d.cd-t),d.honk=Math.max(0,d.honk-t),d.spin>0){d.spin-=t,d.x+=d.svx*t,d.y+=d.svy*t,d.th+=d.w*t;let e=Math.exp(-.7*t);d.svx*=e,d.svy*=e,d.w*=Math.exp(-.4*t),d.spin<=0&&(d.dead=!0);continue}let f=1e9,p=d.v;for(let t of e.cars){if(t===d||t.dead||t.dir!==d.dir||t.spin>0||Math.abs(t.y-d.y)>2.3)continue;let e=(t.x-d.x)*d.dir;if(e<=0)continue;let n=e-(d.len+t.len)/2;n<f&&(f=n,p=t.v)}for(let e of c){if(Math.abs(e.y-d.y)>2.4)continue;let t=d.dir===1?e.x0-(d.x+d.len/2):d.x-d.len/2-e.x1;(d.dir===1?e.x0>d.x:e.x1<d.x)&&t<f&&(f=t,p=e.v*d.dir)}(f<45&&p<1&&d.cd<=0&&d.lc>=1||d.lane===0&&f<32&&p<d.vDes-4&&d.cd<=0&&d.lc>=1&&d.kind!==`tractor`)&&df(e,d,c,i,!1);let m=d.v-p,h=Qd+Math.max(0,d.v*Zd+d.v*m/(2*Math.sqrt(6))),g=$d*(1-(d.v/d.vDes)**4-(h/Math.max(.5,f))**2);d.v=Math.max(0,d.v+Math.max(-9,g)*t),d.x+=d.v*d.dir*t;let _=0;if(d.lc<1){let e=d.y;d.lc=Math.min(1,d.lc+t/1.3);let n=d.lc*d.lc*(3-2*d.lc);d.y=d.fromY+(d.toY-d.fromY)*n,_=(d.y-e)/t,d.lc>=1&&(d.y=d.toY,d.lane=d.toY===tf(d.dir,0)?0:d.toY===ef()?2:1)}if(d.th=Math.atan2(_,Math.max(.5,d.v)*d.dir),n&&d.dir===1&&d.lc>=1&&d.cd<=0&&d.lane!==2){let t=d.x-s.x;t>5&&t<75&&Math.abs(d.y-s.y)<3.2&&d.v<s.v-1&&(J(e.rng)<(u.kinds[d.kind]?.honk??.1)&&(d.honk=1.2,i({k:`honkBack`,x:d.x,y:d.y})),lf.has(d.kind)&&d.lane===0?uf(d):df(e,d,c,i,!0))}if(d.honk<=0&&d.lane!==2&&d.dir===1&&d.x-s.x>4&&d.x-s.x<60&&Math.abs(d.y-s.y)<4){let n=u.kinds[d.kind]?.honk??0;n>=.3&&J(e.rng)<n*.06*t&&(d.honk=.7)}if(!d.nmDone){let n=99;for(let e of l)n=Math.min(n,w(e,Vd(d)).sep);n>=0&&n<a.gap&&ie(s.v)>a.minKmh&&s.v>0&&e.phase!==`board`?(d.nmT+=t,d.nmMin=Math.min(d.nmMin,n),d.nmT>=a.hold&&(d.nmDone=!0,o(e,d.nmMin))):d.nmT=Math.max(0,d.nmT-t)}(d.x<s.x-260||d.x>s.x+640||d.x<r.start-20||d.x>r.end+40)&&(d.dead=!0)}for(let t of e.moose){if(!t.active||t.state===3&&t.y<-12)continue;let n=t;if(n.nm)continue;let r=99;for(let e of l)r=Math.min(r,w(e,Jd(t)).sep);r>.05&&r<a.gap&&ie(s.v)>a.minKmh&&s.v>0&&(n.nm=!0,o(e,r))}e.cars.some(e=>e.dead)&&(e.cars=e.cars.filter(e=>!e.dead))}var lf=new Set([`auto`,`tractor`]);function uf(e){e.fromY=e.y,e.toY=ef(),e.lc=0,e.cd=3}function df(e,t,n,r,i){let a=+(t.lane===0);return sf(e,t,a,n)?(t.fromY=t.y,t.toY=tf(t.dir,a),t.lc=0,t.cd=3,!0):!1}function ff(e,t){let n=re(e),r=n.x-t.mouth.x,i=n.y-t.mouth.y,a=r*t.u.x+i*t.u.y,o=r*-t.u.y+i*t.u.x,s=Math.atan2(-t.u.y,-t.u.x);return{depth:a,lat:o,angDeg:Math.abs(S(e.phi-s)*180/Math.PI)}}function pf(e,t,n){let r=Math.max(0,o.depth-1-e.depth),i=100-35*Math.abs(e.lat)-1.5*e.angDeg-15*t-6*Math.max(0,n-2)-8*r,a=t===0&&i>=78?3:i>=55?2:1;return{stars:a,score:Math.round(i),lat:e.lat,angDeg:e.angDeg,depth:e.depth,hits:t,shunts:n,perfect:a===3}}var mf=cd(),hf={warehouse:ud(`warehouse`),coop:ud(`coop`)},gf=()=>({min:0,cp:0,truckDmg:0,cargoDmg:0,tickets:0,towFees:0,towCount:0,fuelUsed:0,dist:0,near:{idx:0,meter:0,bank:0,peak:0,count:0,closest:9},dock:{active:!1,shunts:0,hits:0,still:0,sign:0,hitCd:0,result:null},finale:0,crashCd:0,trapDone:[],lateWarned:!1,lateSaid:!1,towT:0,lowFuel:!1,hitchedOnce:!1});function _f(e=1){let t={t:0,rng:hd(e),phase:`board`,truck:O(Gu.x,Gu.y,Gu.th),cars:[],moose:[],cones:ld(),nextCarId:1,spawnT:0,load:null,route:null,m:gf(),events:[],hornPrev:!1,hornCd:0,easy:!1,tune:D(),offroad:!1,seed:e};return vf(t),t}function vf(e){e.truck=O(Gu.x,Gu.y,Gu.th),e.truck.kx=Ku.x,e.truck.ky=Ku.y,e.truck.phi=Ku.phi,e.truck.fuel=e.tune.tank}function yf(e,t,r=0,i,a=!1,o){if(i&&(e.tune=i),e.easy=a,o!==void 0&&(e.seed=o),e.rng=hd(e.seed*7919+r*131+7),e.t=0,e.load=t,e.route=t?hf[t.dest]:null,e.m,e.m=gf(),e.m.cp=r,e.events=[],e.cones=ld(),e.cars=[],e.nextCarId=1,e.spawnT=0,e.offroad=!1,vf(e),e.phase=t?`hitch`:`board`,!t){let t=k(e.truck);e.truck.hitched=!0,e.truck.kx=t.x,e.truck.ky=t.y,e.truck.phi=e.truck.th}if(t&&e.route&&r>0){let t=e.route.cps[Math.min(r,e.route.cps.length-1)],i=e.truck;i.x=t.x+Math.cos(t.th)*n.hitchBack,i.y=t.y+Math.sin(t.th)*n.hitchBack,i.th=t.th,i.phi=t.th,i.hitched=!0;let a=k(i);i.kx=a.x,i.ky=a.y,i.v=0,e.phase=`drive`,e.m.hitchedOnce=!0}if(e.moose=[],t){let n=Yu[t.dest].exitX,r=[Y(e.rng,650,1050),Y(e.rng,1500,2300)].filter(e=>e<n-120);for(let t of r){let n=+(J(e.rng)<.6);e.moose.push({x:t,y:12.5,state:0,wait:0,active:!1,bump:0,lane:n})}af(e,!0)}}var bf=(e,t)=>{e.events.push(t)};function xf(e){let t=e.m.near;(t.idx>0||t.bank>0)&&bf(e,{k:`comboLost`,n:Math.round(t.bank)}),t.idx=0,t.meter=0,t.peak=0,t.bank*=.5}function Sf(e,t,n){if(t<3)return;let r=(t-3)*2.4*n;e.m.truckDmg=Math.min(100,e.m.truckDmg+r);let i=e.load?.fragile?2:1;e.m.cargoDmg=Math.min(100,e.m.cargoDmg+(t-3)*2.2*n*i)}function Cf(e,t){let n=e.m.near;n.idx=Math.min(a.mults.length-1,n.idx+1),n.meter=a.bleed,n.bank+=a.bankBase*a.mults[n.idx],n.peak=Math.max(n.peak,n.idx),n.count++,n.closest=Math.min(n.closest,t),bf(e,{k:`near`,n:n.idx,m:t,x:n.bank})}function wf(e){let t=e.truck,n=e.m,r=[te(t)];t.hitched&&r.push(ne(t));let i=[Math.cos(t.th),Math.sin(t.th)],a=(r,a,o,s=1)=>{let c=w(r,a);if(c.sep>=0)return 0;let l=-c.sep;t.x-=c.nx*l,t.y-=c.ny*l,t.kx-=c.nx*l,t.ky-=c.ny*l;let u=t.v*(i[0]*c.nx+i[1]*c.ny),d=Math.max(0,u);return d>.3&&(t.v*=Math.max(.2,1-.8*Math.abs(i[0]*c.nx+i[1]*c.ny))),(o===`rail`||o===`fence`)&&d<1.5?0:(n.crashCd<=0&&d>1.2&&(n.crashCd=.5,Sf(e,d,s),xf(e),bf(e,{k:`crash`,n:d,s:o,x:a.x,y:a.y})),n.dock.active&&(o===`trailer`||o===`building`)&&n.dock.hitCd<=0&&d>.15&&(n.dock.hits++,n.dock.hitCd=.6,bf(e,{k:`scrape`,x:a.x,y:a.y})),d)};for(let n=0;n<2;n++){let n=[te(t)];t.hitched&&n.push(ne(t));for(let t of n){for(let e of mf)Math.hypot(e.x-t.x,e.y-t.y)>90&&e.h===0&&e.kind!==`rail`||a(t,e,e.kind);for(let n of e.moose)n.active&&n.state!==3&&a(t,Jd(n),`moose`,1.2)>1.2&&(n.bump=1.2,bf(e,{k:`moose`,x:n.x,y:n.y}))}}for(let r of e.cars)if(!(r.dead||r.spin>0))for(let i of[te(t),...t.hitched?[ne(t)]:[]]){let a=w(i,Vd(r));if(a.sep>=0)continue;let o=t.v*Math.cos(t.th),s=t.v*Math.sin(t.th),c=r.v*r.dir,l=(o-c)*a.nx+s*a.ny,u=Math.max(1,l);r.spin=3.4,r.svx=c+a.nx*u*1.1+o*.5,r.svy=a.ny*u*1.1+s*.5+(J(e.rng)-.5)*3,r.w=(J(e.rng)<.5?-1:1)*Y(e.rng,6,10);let d=-a.sep;t.x-=a.nx*d*.3,t.y-=a.ny*d*.3,t.kx-=a.nx*d*.3,t.ky-=a.ny*d*.3,t.v*=.82,n.crashCd<=0&&(n.crashCd=.5,Sf(e,u*.8,.7),xf(e),bf(e,{k:`crash`,n:u,s:`car`,x:r.x,y:r.y}),bf(e,{k:`spin`,x:r.x,y:r.y}));break}for(let n of e.cones)if(!n.hit)for(let r of[te(t),...t.hitched?[ne(t)]:[]]){let i=n.x-r.x,a=n.y-r.y,o=Math.cos(r.h),s=Math.sin(r.h),c=i*o+a*s,l=-i*s+a*o;if(Math.abs(c)<r.hl+.3&&Math.abs(l)<r.hw+.3){n.hit=!0;let r=Math.max(3,Math.abs(t.v));n.vx=Math.cos(t.th)*r*.9+(J(e.rng)-.5)*3,n.vy=Math.sin(t.th)*r*.9+(J(e.rng)-.5)*3,n.vz=4+J(e.rng)*4,bf(e,{k:`cone`,x:n.x,y:n.y});break}}}function Tf(e,t){for(let n of e.cones)n.hit&&(n.t+=t,n.t>4||(n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vz-=14*t,n.rot+=9*t,n.z<0&&(n.z=0,n.vz*=-.35,n.vx*=.7,n.vy*=.7)))}function Ef(e,t){let n=e.truck;for(let i of e.moose){if(i.bump=Math.max(0,i.bump-t),!i.active){n.x>i.x-260&&n.x<i.x+40&&Math.abs(n.y)<14&&(i.active=!0,i.state=1);continue}let e=r.laneEast[i.lane];i.state===1?(i.y-=1.7*t,i.y<=e&&(i.state=2,i.wait=7)):i.state===2?(i.wait-=t,i.wait<=0&&(i.state=3)):i.state===3&&(i.y-=2.2*t,i.y<-13&&(i.active=!1)),i.state===3&&i.y<-13&&(i.state=3)}}function Df(e,t,n){let i=e.truck,a=e.m;a.crashCd=Math.max(0,a.crashCd-t),a.dock.hitCd=Math.max(0,a.dock.hitCd-t);let l=e.phase;if(l===`board`||l===`payout`||l===`failed`)return;a.min+=t*s.gameMinPerSec,a.dist+=Math.abs(i.v)*t;let u=e.load;if(u){if(l===`hitch`&&!i.hitched){let t=k(i),n=Math.hypot(t.x-i.kx,t.y-i.ky),r=e.easy?c.posEasy:c.pos,o=e.easy?c.angEasy:c.ang;n<r&&Math.abs(S(i.th-i.phi))<o&&Math.abs(i.v)<c.speed&&i.v<=.2&&(i.hitched=!0,i.kx=t.x,i.ky=t.y,a.hitchedOnce=!0,a.cp=Math.max(a.cp,1),e.phase=`drive`,bf(e,{k:`hitched`}),bf(e,{k:`cp`,n:1}))}if(e.phase===`drive`||e.phase===`dock`){e.route,a.cp<2&&i.x>800&&Math.abs(i.y)<12&&(a.cp=2,bf(e,{k:`cp`,n:2}));let n=Yu[u.dest];a.cp<3&&Math.hypot(i.x-(n.bx+40),i.y-(n.by-120))<60&&(a.cp=3,bf(e,{k:`cp`,n:3})),od.forEach((t,n)=>{!a.trapDone.includes(n)&&Math.abs(i.x-t.x)<12&&Math.abs(i.y)<12&&(a.trapDone.push(n),ie(i.v)>r.ticketKmh&&(a.tickets++,xf(e),bf(e,{k:`ticket`,n:Math.round(ie(i.v)),x:t.x,y:t.y})))});let o=u.deadlineMin-a.min;!a.lateWarned&&o<5&&o>0&&(a.lateWarned=!0,bf(e,{k:`lateWarn`,n:Math.round(o)})),!a.lateSaid&&o<=0&&(a.lateSaid=!0,bf(e,{k:`late`})),!a.lowFuel&&i.fuel<e.tune.tank*.15&&(a.lowFuel=!0,bf(e,{k:`lowFuel`})),i.fuel<=0&&Math.abs(i.v)<.4?(a.towT+=t,a.towT>2.5&&Of(e)):a.towT=0}if(i.hitched&&(e.phase===`drive`||e.phase===`dock`)){let n=Yu[u.dest],r=re(i),s=Math.hypot(r.x-n.mouth.x,r.y-n.mouth.y);if(s<o.zone){a.dock.active||(a.dock.active=!0,e.phase=`dock`,bf(e,{k:`dockZone`}));let r=a.dock;i.v<-.3?(r.sign===0&&bf(e,{k:`reverseStart`}),r.sign=-1):i.v>.3&&r.sign<0&&(r.shunts++,r.sign=1,bf(e,{k:`shunt`,n:r.shunts}));let s=ff(i,n),c=Math.abs(s.lat)<3.2&&s.depth>0;c&&Math.abs(i.v)<.25&&s.depth>o.depth-4?r.still+=t:r.still=0,(c&&s.depth>=o.depth-o.finishDepth||r.still>=o.stillTime)&&(r.result=pf(s,r.hits,r.shunts),e.phase=`docked`,i.v=0,a.finale=0,bf(e,{k:`docked`,n:r.result.stars}))}else a.dock.active&&s>o.zone+8&&(a.dock.active=!1,a.dock.sign=0,e.phase=`drive`)}}}function Of(e){let t=e.m,r=Math.max(1,t.cp),i=e.route.cps[Math.min(r,e.route.cps.length-1)],a=e.truck;a.x=i.x+Math.cos(i.th)*n.hitchBack,a.y=i.y+Math.sin(i.th)*n.hitchBack,a.th=i.th,a.phi=i.th,a.v=0,a.steer=0,a.jack=!1,a.hitched=!0;let o=k(a);a.kx=o.x,a.ky=o.y,a.fuel=e.tune.tank*.7,t.towCount++,t.towT=0,t.lowFuel=!1,t.towFees+=450,t.min+=60,t.dock.active=!1,e.phase=`drive`,e.cars=[],af(e,!0),bf(e,{k:`tow`})}function kf(e,t){let n=e.truck,r=k(n),i=r.x-n.kx,a=r.y-n.ky,o=Math.hypot(i,a);if(o>14||o<.4)return;let s=i*Math.cos(n.phi)+a*Math.sin(n.phi),c=-i*Math.sin(n.phi)+a*Math.cos(n.phi);if(s<0||Math.abs(c)>4.5)return;let l=n.phi+C(Math.atan2(c,Math.max(3,s))*1.5,-.4,.4);n.th+=C(S(l-n.th),-.5,.5)*t*1.6}function Af(e,t,r){e.t+=r;let i=e.truck,o=e.phase===`docked`||e.phase===`payout`||e.phase===`failed`||e.phase===`board`?{gas:0,brake:+(e.phase===`docked`),steer:0,horn:!1,hand:e.phase===`docked`}:t,s=i.fuel;e.offroad=!td(i.x,i.y);let c=!i.hitched&&Math.hypot(i.x-i.kx,i.y-i.ky)<16;P(i,o,r,!e.offroad,e.tune,e.phase===`dock`||c?n.revSlow:n.revMax),e.phase===`docked`&&(i.v=0),e.easy&&e.phase===`hitch`&&!i.hitched&&i.v<-.2&&kf(e,r),e.m.fuelUsed+=Math.max(0,s-i.fuel),e.hornCd=Math.max(0,e.hornCd-r);let l=o.horn&&!e.hornPrev;e.hornPrev=o.horn;let u=e.m;if(e.phase!==`board`){wf(e),Tf(e,r),Ef(e,r),cf(e,r,l||o.horn&&e.hornCd<=0,t=>bf(e,t),Cf),o.horn&&e.hornCd<=0&&(e.hornCd=1.4);let n=u.near;n.idx>0&&(n.meter-=r,n.meter<=0&&(n.idx--,n.meter=n.idx>0?a.bleed:0)),Df(e,r,t),u.truckDmg>=100&&e.phase!==`failed`&&(e.phase=`failed`,bf(e,{k:`wreck`})),e.phase===`docked`&&(u.finale+=r,u.finale>3.2&&(e.phase=`payout`,bf(e,{k:`finaleDone`})))}}var jf=wd(`ਖੰਨਾ`),Mf=wd(`खन्ना`),Nf=`"Trebuchet MS", "Arial Black", Arial, sans-serif`,Pf=`"Gurmukhi MN", "Noto Sans Gurmukhi", "Raavi", sans-serif`,Ff=`"Devanagari Sangam MN", "Noto Sans Devanagari", "Mangal", sans-serif`,If={KHANNA:[`ਖੰਨਾ`,`खन्ना`],LUDHIANA:[`ਲੁਧਿਆਣਾ`,`लुधियाना`],AMBALA:[`ਅੰਬਾਲਾ`,`अंबाला`],PHAGWARA:[`ਫਗਵਾੜਾ`,`फगवाड़ा`],JALANDHAR:[`ਜਲੰਧਰ`,`जालंधर`]};function Lf(e){let t=If[e.toUpperCase()];return t?jf?t[0]:Mf?t[1]:null:null}var Rf=()=>jf?Pf:Ff,zf=[{key:`gill`,bg:`#f2c230`,fg:`#1b1b1b`,accent:`#c0281d`,t1:`Gill Tyres`,t2:`Tubeless, tension-free. Nitrogen hawa.`,icon:`tyre`},{key:`sukhmani`,bg:`#fff3d1`,fg:`#7a1f1f`,accent:`#2f7a2a`,t1:`Sukhmani Atta Chakki`,t2:`Ghar jaisi chakki da atta`,icon:`atta`},{key:`rangla`,bg:`#c8283c`,fg:`#fff0c0`,accent:`#ffd23f`,t1:`Rangla Punjab Sweets`,t2:`Ladoo, barfi, jalebi. Taaza roz.`,icon:`ladoo`},{key:`dhillon`,bg:`#2e7d32`,fg:`#fff6c8`,accent:`#ffe14a`,t1:`Dhillon Hybrid Seeds`,t2:`Sarson di fasal, double kamai`,icon:`seed`},{key:`saini`,bg:`#17407a`,fg:`#ffffff`,accent:`#ffd23f`,t1:`Saini Motor Finance`,t2:`Truck di kist, asaan kist`,icon:`rupee`},{key:`lassi`,bg:`#ffffff`,fg:`#1b4d8f`,accent:`#e8a0b4`,t1:`Pind Di Lassi`,t2:`Itni gaadhi, chamach khadda reh jaave`,icon:`lassi`},{key:`jaggi`,bg:`#ee7f1c`,fg:`#1a1a1a`,accent:`#ffffff`,t1:`Jaggi & Sons Transport`,t2:`Maal pahunchao, bharosa pao`,icon:`truck`},{key:`satnam`,bg:`#cfe8ff`,fg:`#0d3b66`,accent:`#e63946`,t1:`Satnam Tractor Parts`,t2:`Trolley, tawian, tyre. Sab kujh.`,icon:`tractor`}],Bf=[{key:`w-gill`,bg:`#f6e7b4`,fg:`#b3261e`,accent:`#1b1b1b`,t1:`Gill Tyres`,t2:`Puncture jodo, hawa bharo`,icon:`tyre`},{key:`w-atta`,bg:`#e9f2d8`,fg:`#1d5a2a`,accent:`#c0281d`,t1:`Sukhmani Atta Chakki`,t2:`Taaza pisai, ghar jaisa swaad`,icon:`atta`},{key:`w-mithai`,bg:`#ffe6ea`,fg:`#a3153a`,accent:`#f2a23a`,t1:`Rangla Punjab Sweets`,t2:`Bhaji, ladoo, jalebi`,icon:`ladoo`},{key:`w-bulb`,bg:`#fff9d8`,fg:`#14507a`,accent:`#e8b21c`,t1:`Sandhu Electricals`,t2:`Inverter, battery, wiring`,icon:`bulb`}];function Vf(e,t,n,r,i,a,o){e.save(),e.translate(n,r),e.lineJoin=`round`;let s=(t,n)=>{e.fillStyle=n,e.beginPath(),e.arc(0,0,t,0,7),e.fill()};switch(t){case`tyre`:s(i*.46,`#161616`),s(i*.3,`#8a8a8a`),s(i*.2,`#2b2b2b`),s(i*.07,`#cfcfcf`);break;case`atta`:s(i*.42,`#b9b2a6`),s(i*.3,`#d8d2c6`),s(i*.06,`#5a554c`),e.strokeStyle=o,e.lineWidth=i*.05;for(let t=-1;t<=1;t++)e.beginPath(),e.moveTo(t*i*.18,i*.46),e.lineTo(t*i*.26,-i*.5),e.stroke(),e.fillStyle=`#d9a52a`,e.beginPath(),e.ellipse(t*i*.27,-i*.5,i*.06,i*.13,0,0,7),e.fill();break;case`seed`:for(let t=0;t<8;t++)e.fillStyle=t%2?`#ffe14a`:`#ffd01f`,e.beginPath(),e.ellipse(Math.cos(t*.785)*i*.27,Math.sin(t*.785)*i*.27,i*.18,i*.1,t*.785,0,7),e.fill();s(i*.12,`#7a4a12`);break;case`ladoo`:for(let[t,n]of[[-.22,.16],[.22,.16],[0,-.2]]){e.fillStyle=`#e88a1a`,e.beginPath(),e.arc(t*i,n*i,i*.22,0,7),e.fill(),e.fillStyle=`#ffd77a`;for(let r=0;r<6;r++)e.fillRect(t*i+Math.cos(r)*i*.1,n*i+Math.sin(r*2)*i*.1,3,3)}break;case`lassi`:e.fillStyle=`#fffaf0`,e.beginPath(),e.moveTo(-i*.26,-i*.44),e.lineTo(i*.26,-i*.44),e.lineTo(i*.18,i*.44),e.lineTo(-i*.18,i*.44),e.closePath(),e.fill(),e.strokeStyle=a,e.lineWidth=i*.04,e.stroke(),e.fillStyle=o,e.beginPath(),e.arc(0,-i*.46,i*.2,Math.PI,0),e.fill();break;case`rupee`:s(i*.44,o),e.fillStyle=a,e.font=`bold ${i*.7}px ${Nf}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`₹`,0,i*.03);break;case`truck`:e.fillStyle=`#ffffff`,e.fillRect(-i*.5,-i*.2,i*.72,i*.4),e.fillStyle=`#c0281d`,e.fillRect(i*.24,-i*.12,i*.26,i*.32),e.fillStyle=`#9fd3ee`,e.fillRect(i*.34,-i*.08,i*.12,i*.12),s(0,`#000`),e.fillStyle=`#111`;for(let t of[-.32,-.1,.36])e.beginPath(),e.arc(t*i,i*.22,i*.1,0,7),e.fill();break;case`tractor`:e.fillStyle=`#c0281d`,e.fillRect(-i*.1,-i*.2,i*.4,i*.3),e.fillRect(-i*.5,-i*.02,i*.5,i*.14),e.fillStyle=`#111`,e.beginPath(),e.arc(-i*.25,i*.2,i*.24,0,7),e.fill(),e.beginPath(),e.arc(i*.32,i*.28,i*.14,0,7),e.fill();break;case`bulb`:s(i*.28,`#ffe266`),e.fillStyle=`#8a8a8a`,e.fillRect(-i*.1,i*.26,i*.2,i*.18),e.strokeStyle=`#ffb000`,e.lineWidth=i*.04;for(let t=0;t<8;t++)e.beginPath(),e.moveTo(Math.cos(t*.785)*i*.36,Math.sin(t*.785)*i*.36),e.lineTo(Math.cos(t*.785)*i*.5,Math.sin(t*.785)*i*.5),e.stroke()}e.restore()}function Hf(e,t,n,r,i=!1){e.fillStyle=r.bg,e.fillRect(-6,-6,t+12,n+12),e.fillStyle=r.accent,e.fillRect(0,0,t,n*.07),e.fillRect(0,n*.93,t,n*.07),e.strokeStyle=r.fg,e.lineWidth=n*.035,e.strokeRect(n*.05,n*.05,t-n*.1,n-n*.1),Vf(e,r.icon,n*.52,n*.5,n*.62,r.fg,r.accent);let a=n*.98,o=t-a-n*.1;if(Cd(e,r.t1,a+o/2,n*.4,o,n*.34,r.fg,i?`"Marker Felt", "Comic Sans MS", `+Nf:Nf,`bold`,r.bg),Cd(e,r.t2,a+o/2,n*.72,o,n*.15,r.fg,Nf,`600`),i){e.fillStyle=`rgba(120,100,70,0.10)`;for(let r=0;r<60;r++)e.fillRect(Math.random()*t,Math.random()*n,20+Math.random()*40,2)}}function Uf(e){let t=new Map,n=(n,r,i,a,o)=>{let s=t.get(n);return s||(s=e.add(r,i,a,o),t.set(n,s)),s};return{rect:n,ad:(e,t=!1)=>n(e.key,t?448:512,t?176:256,e.bg,(n,r,i)=>Hf(n,r,i,e,t)),nh:(e,t,r=!0,i=null)=>n(e,448,224,`#0e6b3b`,(e,n,a)=>{e.fillStyle=`#0e6b3b`,e.fillRect(-6,-6,n+12,a+12),e.strokeStyle=`#ffffff`,e.lineWidth=7,e.strokeRect(8,8,n-16,a-16);let o=18;r&&(e.fillStyle=`#ffffff`,e.beginPath(),e.moveTo(24,26),e.lineTo(104,26),e.lineTo(104,92),e.lineTo(64,118),e.lineTo(24,92),e.closePath(),e.fill(),e.fillStyle=`#0e6b3b`,e.font=`bold 20px ${Nf}`,e.textAlign=`center`,e.fillText(`NH`,64,52),e.font=`bold 36px ${Nf}`,e.fillText(`44`,64,86),o=118);let s=t.length,c=a-44;if(t.forEach((t,r)=>{let[i,a]=t.split(`|`),l=22+c*(r+.5)/s,u=i?Lf(i):null,d=Math.min(c/s*.62,44);u&&s<=2?(Cd(e,i,o+(n-o-20)*.42,l-d*.28,(n-o-20)*.55,d,`#fff`,Nf,`bold`),Cd(e,u,o+(n-o-20)*.42,l+d*.62,(n-o-20)*.55,d*.8,`#ffe9a8`,Rf(),`600`)):Cd(e,i??t,o+(n-o-20)*.42,l,(n-o-20)*.55,d,`#fff`,Nf,`bold`),a&&Cd(e,a,n-54,l,90,d*.95,`#fff`,Nf,`bold`)}),i){e.fillStyle=`#fff`,e.beginPath();let t=i===`<`?44:n-44,r=i===`<`?1:-1;e.moveTo(t-22*r,a-40),e.lineTo(t+18*r,a-40-20),e.lineTo(t+18*r,a-40+20),e.closePath(),e.fill()}}),mile:(e,t)=>n(`mile:`+e+t,192,112,`#f6f2e4`,(n,r,i)=>{n.fillStyle=`#f6f2e4`,n.fillRect(-6,-6,r+12,i+12),Cd(n,e,r/2,i*.34,r-16,38,`#1c1c1c`,Nf,`bold`),Cd(n,t,r/2,i*.74,r-16,28,`#1c1c1c`,Nf,`bold`),n.fillStyle=`#c93a1e`,n.fillRect(0,0,r,6)}),plain:(e,t,r,i,a,o,s,c)=>n(e,t,r,i,(e,t,n)=>{e.fillStyle=i,e.fillRect(-6,-6,t+12,n+12),e.strokeStyle=a,e.lineWidth=Math.max(4,n*.04),e.strokeRect(n*.05,n*.05,t-n*.1,n-n*.1);let r=+!!s+ +!!c+1,l=r===1?.5:r===2?.38:.3;Cd(e,o,t/2,n*l,t-n*.3,n*(r===1?.5:.36),a,Nf,`bold`),s&&Cd(e,s,t/2,n*(r===2?.74:.58),t-n*.3,n*.2,a,Nf,`600`),c&&Cd(e,c,t/2,n*.82,t-n*.3,n*.15,a,Nf,`600`)})}}var X=e=>-e,Wf=-Math.PI/2;function Gf(e,t,n){for(let r=0;r<6;r++){let i=r*640-60,a=i+640,o=Math.max(e,i),s=Math.min(t,a);s>o&&n(o,s)}}function Kf(e,t){for(let n of t)Gf(n.x-n.hl,n.x+n.hl,(t,r)=>{let i=e.ch((t+r)/2),a=X(n.y),o=(t+r)/2,s=r-t;i.box(s,.34,.1,o,.62,a,0xaeb0ac).box(s,.08,.18,o,.82,a,9408909).box(s,.34,.1,o,.34,a,0x9a9c97);for(let e=Math.ceil(t/4)*4;e<r;e+=4)i.box(.12,.85,.12,e,.42,a+.12,7369327);for(let e=Math.ceil(t/12)*12;e<r;e+=12)i.box(.1,.1,.04,e,.62,a+(n.y>0?.07:-.07),e/12%2?0xd62b2b:0xf4f4f0)})}function qf(e){let t=[];for(let n=24;n<r.end;n+=38)t.push({x:n+Y(e.R,-1.2,1.2),z:X(13.8+Y(e.R,-.3,.3))});let n=[-1.25,0,1.25];t.forEach((r,i)=>{let a=e.ch(r.x);a.cyl(.11,9,6,r.x,4.5,r.z,0xa5a198,`y`,.16),a.box(.14,.14,3,r.x,8.65,r.z,7236192).box(.1,.1,2.4,r.x-.1,8.2,r.z,7236192,0);for(let e of n)a.cyl(.05,.3,5,r.x,8.95,r.z+e,5147256);i%7==3&&a.cyl(.32,.9,8,r.x,6,r.z+.5,5593696).box(.5,.3,.5,r.x,5.3,r.z+.5,5593696);let o=t[i+1];if(!o)return;let s=Y(e.R,.7,1.15);for(let e of n){let t=new W(r.x,8.95,r.z+e);for(let n=1;n<=5;n++){let i=n/5,c=new W(r.x+(o.x-r.x)*i,8.95-4*s*i*(1-i),r.z+e+(o.z-r.z)*i);a.beam(t,c,.028,2828844),t=c}}})}function Jf(e){for(let t=250,n=0;t<r.end-40;t+=270,n++){let n=11+Math.round(t/110),r=t<1350?`KHANNA `+Math.max(1,Math.round((1520-t)/60)):`AMBALA `+Math.max(1,Math.round(125-t/40)),i=e.sb.mile(`LUDHIANA `+n,r),a=e.ch(t);a.at(t,0,X(12.6),Wf+.45,()=>{a.box(.34,.9,.78,0,.45,0,0xf1ecdc).cyl(.39,.34,10,0,.9,0,0xe3b21c,`x`).box(.36,.14,.8,0,.07,0,2763306),a.panel(.7,.58,0,.5,.18,i,0xffffff,0)})}}function Yf(e){zf.forEach((t,n)=>{let r=330+n*345+Y(e.R,-25,25);if(Math.abs(r-rd.toll.x)<60)return;let i=n%2==0,a=i?21:-21,o=e.ch(r),s=e.sb.ad(t);o.at(r,0,X(a),Wf+(i?.3:-.3),()=>{o.panel(15,7.5,0,8.6,.09,s).box(15.4,7.9,.18,0,8.6,-.03,5198424).box(15.4,.3,1.1,0,4.5,-.5,7172214);for(let e of[-5.5,5.5])o.cyl(.2,8.5,6,e,4.25,-.35,6119526,`y`,.26);for(let e of[-5,0,5])o.box(.2,.2,1.4,e,12.6,.4,3421754).box(.35,.15,.35,e,12.5,1,0xfff1b0)})})}function Xf(e){[[430,15.6],[980,-15.8],[1700,-15.6],[2250,15.8]].forEach(([t,n],r)=>{let i=Bf[r%Bf.length],a=e.sb.ad(i,!0),o=e.ch(t),s=n>0?0:Math.PI;o.at(t,0,X(n),s,()=>{o.box(15,3.1,.4,0,1.55,0,0xe9dfc4).box(15,.7,.44,0,.35,0,0x9a4b35).box(15.4,.2,.6,0,3.2,0,0xc9bf9f);for(let e=-2;e<=2;e++)o.box(.5,3.3,.6,e*3.6,1.65,0,0xd8cdb0);o.panel(7.4,2.9,0,1.75,.22,a)})})}function Zf(e){let t=e.sb,n=(n,r,i,a,o=null)=>{let s=e.ch(n),c=t.nh(i,a,!0,o);s.at(n,0,X(r),Wf+.12,()=>{s.panel(7.6,3.8,0,4.8,.09,c).box(7.8,4,.12,0,4.8,-.03,0xd6d6d0);for(let e of[-3,3])s.cyl(.1,4.2,6,e,2.1,-.1,6975092)})};n(470,14.6,`nh-adv1`,[`KHANNA|24 km`,`AMBALA|118 km`]),n(2150,14.6,`nh-adv2`,[`PHAGWARA|18 km`,`JALANDHAR|47 km`]),n(1760,-14.6,`nh-adv3`,[`AMBALA|96 km`,`AMRITSAR|182 km`]);for(let r of Object.values(Yu)){n(r.exitX-440,14.8,`nh-x1-`+r.id,[r.town.toUpperCase()+`|1 km`,r.town===`Khanna`?`ANAAJ MANDI`:`COLD STORE`],`<`);let i=e.ch(r.exitX-70),a=t.nh(`nh-x0-`+r.id,[`EXIT`,r.town.toUpperCase()],!0,`<`);i.at(r.exitX-70,0,X(13.4),Wf,()=>{i.cyl(.22,8,8,0,4,0,6975092,`y`,.28).box(5.8,.3,.3,2.9,7.6,0,6975092)}),i.at(r.exitX-70,0,X(7.6),Wf,()=>{i.panel(8.2,4.1,0,6.8,.09,a).box(8.4,4.3,.14,0,6.8,-.03,0xd6d6d0),i.box(.12,1.2,.12,-3,8.6,-.05,6975092).box(.12,1.2,.12,3,8.6,-.05,6975092)})}}function Qf(e){for(let t of id){let n=e.ch(t.x),r=Math.round((t.y1-t.y0)/1.1);for(let e=0;e<r;e++){let i=t.y0+(e+.5)*((t.y1-t.y0)/r);Math.abs(i)<1.3||n.box(t.w,.1,(t.y1-t.y0)/r+.01,t.x,.07,X(i),e%2?1710618:e%4==0?0xf2f0e6:0xe9bd22)}}}function $f(e){let t=rd.toll.x,n=e.ch(t),r=e.sb.plain(`toll-main`,384,128,`#0d4f9a`,`#ffffff`,`TOLL PLAZA`,`Heavy vehicles: keep left`),i=(t,n)=>e.sb.plain(`toll-`+t,192,96,`#fff4c8`,`#a0171a`,n,void 0);n.box(15,.9,30,t,10.8,0,0xf4efe0).box(15.4,.3,30.4,t,11.350000000000001,0,0xc9211e);for(let e=0;e<14;e++)n.box(.9,.32,.5,t-7.7,10.600000000000001,X(-14+e*2.15),e%2?1776411:0xe9bd22);for(let e of[-12.4,0,12.4])n.box(1.1,10.4,1.1,t,5.2,X(e),0xcfc8b5).box(1.2,.3,1.2,t,.15,X(e),9341050);n.at(t-7.8,0,0,Wf,()=>{n.panel(10.6,2.6,0,12.700000000000001,.12,r).box(10.8,2.8,.2,0,12.700000000000001,0,1458286);for(let e of[-4,4])n.box(.3,1,.3,e,11.700000000000001,-.05,5855579);[7.2,4.8,3,-3,-4.8,-7.2].forEach((e,t)=>{n.box(.06,.5,.06,X(e),10.350000000000001,.02,5855579),n.panel(1.6,.8,X(e),9.8,.02,i(`l`+t,`LANE `+(t+1)))})});for(let e of[0,10,-10]){n.box(5.2,.35,2,t,.17,X(e),0x9d978a),n.box(3.6,2.7,1.6,t,1.7,X(e),0xe6d6a8).box(3.8,.25,1.9,t,3.2,X(e),0xc9211e),n.box(2.4,.9,.05,t,2,X(e)+.82,2769494).box(2.4,.9,.05,t,2,X(e)-.82,2769494),n.box(.3,3,.3,t-3.2,1.5,X(e),5855579),n.box(.14,3.2,.14,t-3.2,3.3,X(e)+(e>=0?-1.2:1.2),0xf4f0e0);for(let r=0;r<4;r++)n.box(.16,.4,.16,t-3.2,2+r*.8,X(e)+(e>=0?-1.2:1.2),0xc9211e)}}function ep(e){let t=rd.dhaba.x,n=e.ch(t);n.flat(t+10,X(30),96,36,0xb9a47c,.035),n.flat(t-28,X(15.5),18,10,0xb9a47c,.035,.3),n.at(t+12,0,X(40),0,()=>{n.box(26,3.6,7,0,1.8,0,0xf1e1b4).box(26.4,.7,7.4,0,3,0,0xc9473a).box(26.2,.5,7.2,0,.25,0,9271898),n.gable(27,8.4,1.9,0,3.6,0,8293524),n.tilt(26,.12,4.3,0,3.4,5,8030352,0);for(let e=-6;e<=6;e+=3)n.box(.2,3.2,.2,e*2.1,1.6,6.9,5913634);for(let e=-3;e<=3;e++)n.box(.8,.9,.05,e*3.4,1.4,3.55,0x9a2f27).box(.4,.4,.04,e*3.4,1.4,3.6,0xf4d97a)});let r=e.sb.plain(`dhaba-main`,512,192,`#b81f24`,`#ffe39b`,`SHERE PUNJAB DHABA`,`Dal Makhani · Parathe · Chai`,`Truck Parking · Open 24 Hours`),i=e.sb.plain(`dhaba-park`,384,192,`#0d4f9a`,`#ffffff`,`TRUCK PARKING`,`Free charpai · Garam chai`,void 0);n.at(t+12,0,X(36.1),0,()=>{n.panel(14,4.5,0,6.5,0,r).box(14.3,4.8,.2,0,6.5,-.15,4527898);for(let e of[-5.5,0,5.5])n.box(.2,2.4,.2,e,5,-.1,5922146)}),n.at(t-32,0,X(14.8),Wf+.3,()=>{n.panel(8,4,0,5.4,.09,i).box(8.2,4.2,.14,0,5.4,-.03,0xe0e0e0);for(let e of[-3,3])n.cyl(.11,5.4,6,e,2.7,-.08,6975092)}),n.at(t+12,0,X(33.6),0,()=>{n.cyl(.55,1.1,10,-9,.55,0,0xa85a35,`y`,.7).cyl(.4,.12,10,-9,1.12,0,2759186),n.box(.14,2.2,.14,-9.9,1.1,-.8,7031339).box(.14,2.2,.14,-8.1,1.1,-.8,7031339).tilt(2.6,.1,2.2,-9,2.3,-.2,9214626,.08)}),[[-20,24],[-14,24],[-8,24],[-14,28.5],[0,24],[6,24],[12,24],[6,28.5]].forEach(([n,r],i)=>e.charpais.push({x:t+12+n*.9,y:r,yaw:i%2?.1:-.06,c:i%3})),n.cyl(.5,1,10,t+26,.5,X(31),2976947).cyl(.5,1,10,t+27.2,.5,X(31.2),0xc3392e);for(let e=0;e<12;e++)n.sphere(.12,t+2+e*2.1,3.6-Math.sin(e/11*Math.PI)*-.4,X(33),0xffe08a,1,1,1);e.trucks.push({x:t-6,y:25.2,yaw:Math.PI,tint:0xc97a2c,tarp:3115604,cab:!0}),e.trucks.push({x:t+20,y:51,yaw:0,tint:3043253,tarp:0xe8b82a,cab:!0}),e.trucks.push({x:t+46,y:45,yaw:0,tint:0xb23a3a,tarp:3115604,cab:!0})}function tp(e){let t=rd.fuel.x,n=e.ch(t),r=e.sb.plain(`fuel-main`,384,128,`#f08a1c`,`#12385e`,`BHALLA FUEL POINT`,`Diesel · Petrol · Air · 24 hrs`);n.flat(t+5,X(23),46,26,0xb9b3a6,.035),n.flat(t-18,X(13.8),16,8,0xb9b3a6,.035,.3),n.at(t+5,0,X(24),0,()=>{n.box(16,.6,11,0,5.4,0,0xf6f1e2).box(16.2,.5,11.2,0,4.95,0,0xf08a1c).box(16.2,.2,11.2,0,5.8,0,1194078);for(let e of[-6.5,6.5])for(let t of[-4,4])n.box(.5,5,.5,e,2.5,t,0xd9d4c4);for(let e of[-4,4])n.box(1,.3,5,e,.15,0,9275258),n.box(.7,1.7,.5,e,1.1,0,0xc3392e).box(.72,.4,.52,e,1.7,0,2764083);n.panel(7,2.3,0,5.4,5.62,r).panel(7,2.3,0,5.4,-5.62,r,0xffffff,Math.PI),n.box(7,3.2,3.6,12,1.6,-5,0xe9e2cf).box(7.2,.3,3.8,12,3.3,-5,0xf08a1c)});let i=e.sb.plain(`fuel-pole`,192,192,`#12385e`,`#ffd23f`,`FUEL`,`DIESEL`,`PETROL`);n.at(t-28,0,X(14.6),Wf+.3,()=>{n.panel(2.6,2.6,0,7.6,.09,i).box(2.8,2.8,.14,0,7.6,-.03,0xf08a1c).cyl(.14,7,6,0,3.5,-.1,6975092)}),e.trucks.push({x:t+34,y:21,yaw:Math.PI,tint:4099402,tarp:0xe8b82a,cab:!0})}function np(e){let t=rd.shrine.x,n=rd.shrine.y,r=e.ch(t);r.at(t,0,X(n),0,()=>{r.box(4.2,.3,4.2,0,.15,0,0xd8d0be).box(3.4,.3,3.4,0,.45,0,0xe6dfcf),r.box(2,2,2,0,1.6,0,0xf4efe0).box(2.2,.2,2.2,0,2.7,0,0xe58a28),r.sphere(1.05,0,2.7,0,0xf2eadb,1,1.1,1,0xd8cfbb).cone(.12,.5,6,0,4.1,0,0xe3b21c),r.box(.8,1.2,.06,0,1.25,1.02,3811874).box(.5,.7,.04,0,1.2,1.06,0xe8a42a);for(let e=0;e<14;e++)r.sphere(.1,-.9+e*.14,2.45-Math.sin(e/13*Math.PI)*.2,1.12,e%2?0xf08a1c:0xf4c21c,1,1,1,void 0,5);r.cyl(.05,6.4,5,2.4,3.2,1.8,0xcfcab9).box(.04,.9,1.1,2.4,5.8,2.35,0xee7f1a),r.cyl(.6,.12,12,-1.9,.09,1.9,0xd8d0be).cyl(.3,.5,8,-1.9,.3,1.9,0xb5622f)})}function rp(e,t){for(let[n,r]of[[420,-105],[1130,125],[1780,-150],[2380,140],[2980,-120]]){let i=e.ch(n);i.at(n,0,X(r),.3,()=>{i.cyl(1.7,36,10,0,18,0,0xa9573b,`y`,1.05,9128499).cyl(1.25,1.6,10,0,36.8,0,1907482,`y`,1.2).cyl(1.4,.8,10,0,33,0,0xe3d7b8,`y`,1.3).cyl(1.3,.7,10,0,29,0,0xe3d7b8,`y`,1.2),i.box(54,4,14,14,2,8,0xc9a06a).box(54,.6,14,14,4.3,8,8088148);for(let e=0;e<9;e++)i.box(3.4,2.2,1.6,-4+e*4.2,1.1,-9,0xb55b3e).box(3.4,1.6,1.6,-4+e*4.2,3,-9,0xb0553a);for(let e=0;e<6;e++)i.box(6,1.4,2.4,3+e*7,.7,19,0x9d4e37)}),t.push({x:n+Math.cos(.3)*0,y:37,z:X(r)})}}function ip(e){let t=[[560,98,1],[1280,-112,0],[1900,118,1],[2660,-100,0],[2980,92,1]],n=[0xe3c9a3,0xcfd9c0,0xe6b8b0,0xb9d1de,0xe9dc9f,0xd9b3c7];for(let[r,i,a]of t){let t=e.ch(r);for(let a=0;a<12;a++){let a=r+Y(e.R,-42,42),o=i+Y(e.R,-22,22),s=Y(e.R,5.5,8.5),c=Y(e.R,5,7.5),l=J(e.R)<.35?6.5:3.6,u=n[Math.floor(J(e.R)*n.length)];t.at(a,0,X(o),Y(e.R,-.3,.3),()=>{t.box(s,l,c,0,l/2,0,u,0,void 0).box(s+.4,.3,c+.4,0,l+.1,0,0xcfc7b4),t.box(s*.6,.9,.04,0,l*.55,c/2+.03,5196354),J(e.R)<.7&&t.cyl(.75,1.5,10,s*.25,l+1.1,0,1908514).cyl(.78,.18,10,s*.25,l+1.9,0,2829616),J(e.R)<.3&&t.box(.7,.06,.7,-s*.3,l+.8,0,0xcfd2d4).cyl(.03,.8,5,-s*.3,l+.5,0,1638)})}if(a){let e=r+52,n=i+10;t.at(e,0,X(n),0,()=>{t.box(14,.6,14,0,.3,0,0xcfc8b8).box(10,5.2,10,0,3.2,0,0xf3efe2).box(10.4,.5,10.4,0,5.8,0,0xe7dfca),t.sphere(3.4,0,6,0,0xf6f1e4,1,.9,1,0xdcd4c1).sphere(1.4,0,9.5,0,0xe6b422,1,1.25,1).cone(.25,1.2,6,0,11.4,0,0xe6b422);for(let[e,n]of[[-4.2,-4.2],[4.2,-4.2],[-4.2,4.2],[4.2,4.2]])t.cyl(.6,1.4,8,e,6.5,n,0xf3efe2).sphere(.7,e,7.5,n,0xe6b422,1,1,1);t.cyl(.09,14,5,9,7,8,0xd9d4c4).box(.05,1.6,2.2,9,13.2,8.9,0xee7f1a)})}}}function ap(e){for(let t of[520,1150,1980,2780]){let n=e.ch(t);n.box(10,1.3,34,t,6.8,0,0xb9b3a4).box(9.4,.1,34,t,7.5,0,4867906);for(let e of[-1,1]){n.box(.5,1,34,t+e*4.8,8,0,0xc4bdad);for(let r=0;r<17;r++)n.box(.52,.5,1,t+e*4.8,8.2,-16+r*2,r%2?1710618:0xe9bd22)}n.box(.12,.1,34,t,7.56,0,0xe3d9b5),n.box(2.4,6.2,2,t,3.1,0,0xaaa393).box(3.4,.5,2.6,t,6.15,0,0x9d978a);for(let e of[-1,1])n.box(8,6.3,2.4,t,3.15,e*14.2,0xa9a292).box(3,.6,2.6,t-3,6.1,e*14.2,0x9a9486);for(let e of[-1,1])n.wedge(11,38,7.5,t,0,e*17,0x9b8665,e>0?0:Math.PI),n.wedge(9.6,38,7.55,t,.05,e*17,4867906,e>0?0:Math.PI)}}function op(e){let t=r.end+1.6,n=e.ch(t-100);n.box(1,1.2,28,t,.8,0,0xe9e3d3);for(let e=0;e<28;e++)n.box(1.02,.9,1,t,.85,-13.5+e,e%2?0xc3281f:0xf4f0e6);let i=e.sb.plain(`closed`,320,128,`#c3281f`,`#ffffff`,`ROAD WORK`,`Diversion ahead`);n.at(t-2,0,0,Wf,()=>{n.panel(6,2.4,0,3,.05,i).box(6.2,2.6,.12,0,3,-.02,3815994);for(let e of[-2.5,2.5])n.cyl(.08,3.2,6,e,1.6,-.1,5592405)})}function sp(e,t){let n=e.sb.plain(`yard-main`,512,192,`#16345f`,`#ffd76a`,`JAGGI & SONS TRANSPORT CO.`,`Transport Nagar, Ludhiana`,`Maal pahunchao, bharosa pao`),r=e.sb.ad(Bf[0],!0),i=e.sb.ad(Bf[2],!0);for(let r of t){let t=e.ch(r.x);if(r.kind===`fence`){if(r.x>3e3)continue;t.box(r.hl*2,2.6,r.hw*2,r.x,1.3,X(r.y),0xcdbf9d,0,void 0).box(r.hl*2+.2,.25,r.hw*2+.2,r.x,2.7,X(r.y),0xdcd2b8).box(r.hl*2+.05,.7,r.hw*2+.05,r.x,.35,X(r.y),0x9c4d37)}else if(r.kind===`building`&&r.hl<30){t.box(r.hl*2,5.4,r.hw*2,r.x,2.7,X(r.y),0xe0d2aa).box(r.hl*2+.6,.5,r.hw*2+.6,r.x,5.6,X(r.y),0xcfc2a0).box(r.hl*2,.7,r.hw*2+.02,r.x,.35,X(r.y),9136970);for(let e=-4;e<=4;e++)t.box(1.8,1.6,.06,r.x+e*4.6,2.5,X(r.y+r.hw+.03),3493983);t.box(1.6,2.6,.06,r.x+0,1.3,X(r.y+r.hw+.04),6961957),t.at(r.x,0,X(r.y+r.hw+.12),Math.PI,()=>{t.panel(16,3.4,0,7.6,0,n).box(16.3,3.7,.25,0,7.6,-.13,860482);for(let e of[-6.5,0,6.5])t.box(.3,2.2,.3,e,5.9,.12,5593696)})}}let a=e.ch(133);a.box(2.2,7.4,2.2,133,3.7,X(50),0xd9ccaa).box(2.2,7.4,2.2,133,3.7,X(80),0xd9ccaa).box(2.6,.5,2.6,133,7.6,X(50),0x9c4d37).box(2.6,.5,2.6,133,7.6,X(80),0x9c4d37),a.at(131.9,0,X(65),Wf,()=>{a.panel(26,3.2,0,6.2,.1,n).box(28.5,3.6,.3,0,6.2,-.1,860482)}),a.at(80,0,X(111.2),Math.PI,()=>{a.panel(9,3.5,0,1.6,0,r)}),a.at(10,0,X(111.2),Math.PI,()=>{a.panel(9,3.5,0,1.6,0,i)});let o=e.sb.plain(`chai`,192,96,`#f2c230`,`#7a1f1f`,`CHAI`,`Garam · Adrak`);a.at(116,0,X(104),Math.PI*.5,()=>{a.box(3.6,.25,2.4,0,.12,0,0xb8a47a),a.box(3.2,1,1.1,0,.6,.6,8081970).box(3.3,.1,1.3,0,1.12,.6,0xc9a56d);for(let e of[-1.6,1.6])a.box(.12,2.6,.12,e,1.3,1.1,5913634).box(.12,2.6,.12,e,1.3,-.9,5913634);a.tilt(4,.1,2.7,0,2.7,.1,8293010,.06),a.cyl(.22,.5,8,-.8,1.45,.6,0xc9ccd0).cyl(.18,.4,8,.1,1.4,.6,0xb7bbc0),a.panel(2.2,.8,0,2.5,1.32,o).box(2.3,.9,.06,0,2.5,1.28,8003359),a.cyl(.25,.4,7,1,.2,1.8,9067066).cyl(.25,.4,7,2,.2,1.4,0xc3392e),a.box(2.2,.15,.6,-.2,.45,-.7,8081970).box(.1,.45,.5,-1.2,.22,-.7,5913634).box(.1,.45,.5,.8,.22,-.7,5913634)}),e.trucks.push({x:-33,y:62,yaw:Math.PI/2,tint:0xd84b2a,tarp:3115604,cab:!0}),e.trucks.push({x:-33,y:96,yaw:-Math.PI/2,tint:2780083,tarp:0xe8b82a,cab:!0})}function cp(e,t){let n=e.ch(t.bx),r=t.id===`warehouse`,i=r?0xd2aa6e:0xeef0f1,a=r?8161939:0xdfe3e6,o=r?8:10,s=t.by;if(n.box(124,o,30,t.bx,o/2,X(s+15),i,0,void 0),n.box(125,.6,31,t.bx,o+.3,X(s+15),r?0xb8905a:0xc9d0d6),r)n.gable(126,33,4.5,t.bx,o+.6,X(s+15),a),n.box(124,.9,.3,t.bx,1.2,X(s-.05),9132602);else{for(let e=-10;e<=10;e++)n.box(.08,o-.5,.04,t.bx+e*6,o/2,X(s-.02),0xcdd3d8);n.box(124,1.2,.08,t.bx,6.8,X(s-.06),2783672).box(124,.4,.08,t.bx,5.9,X(s-.06),0x9cc8e6);for(let e=-4;e<=4;e++)n.box(4.2,1.8,3,t.bx+e*12,o+1.5,X(s+20),0xb9bfc4),n.cyl(1.2,.2,14,t.bx+e*12,o+2.5,X(s+20),4936022);n.box(124,.4,6.5,t.bx,5.3,X(s-3.1),2783672);for(let e=-10;e<=10;e++)Math.abs(e*6)>9&&n.box(.35,5.3,.35,t.bx+e*6,2.65,X(s-6.3),0xdadfe3)}for(let e=-9;e<=9;e++){let i=t.bx+e*6.7;if(!(Math.abs(e*6.7)>60)&&(n.box(3.4,4.4,.3,i,2.4,X(s+.1),e===0?3066993:r?6175272:3030861),r&&e!==0))for(let e=0;e<6;e++)n.box(3.2,.06,.34,i,.6+e*.7,X(s+.08),8014387)}let c=e.sb.plain(`dock-`+t.id,640,160,r?`#2f2a20`:`#0f3c63`,r?`#ffd23f`:`#ffffff`,t.name.toUpperCase(),`BAY 3  ·  `+(r?`Arhtiya · Bori · Anaaj`:`Aloo · Matar · Dry Fruit`)),l=r?6.5:8.1;n.panel(15,3.75,t.bx,l,X(s-.22),c),n.box(15.3,4.05,.1,t.bx,l,X(s-.12),2236962)}function lp(e,t){let n=e.ch(t.bx),r=t.id===`warehouse`,i=t.by;if(r){for(let r of[-1,1]){let a=t.bx+r*82;for(let e of[-8,8])for(let t of[-7,7])n.box(.45,6,.45,a+e,3,X(i-4+t*1.3),5724768);n.box(19,.25,22,a,6.2,X(i-4),8951197).gable(19.6,22,2.6,a,6.3,X(i-4),8030352);for(let t=0;t<4;t++)e.sacks.push({x:a-6+t%2*6,y:i-2-Math.floor(t/2)*6,yaw:t%2?.1:-.1,s:1})}for(let n=0;n<8;n++){let r=n%2?1:-1;e.sacks.push({x:t.bx+r*(18+Math.floor(n/2)*11),y:i-2.4,yaw:0,s:1})}n.box(14,.25,3.4,t.bx-44,.12,X(i-34),8026746).box(3,2.6,2.6,t.bx-40,1.3,X(i-41),0xc7b78e).box(3.4,.3,3,t.bx-40,2.8,X(i-41),7109250)}else{for(let e of[-1,1])for(let r=0;r<2;r++)n.box(12,2.8,2.6,t.bx+e*(86+r*15),1.9,X(i-14),0xf0f1f1).box(12,.3,2.62,t.bx+e*(86+r*15),1,X(i-14),2783672).box(.1,2.3,2.3,t.bx+e*(86+r*15)-e*6,1.9,X(i-14),0xd7dadc);for(let n=0;n<10;n++){let r=n%2?1:-1;e.crates.push({x:t.bx+r*(20+Math.floor(n/2)*7),y:i-1.8,yaw:0})}n.cyl(2.2,9,12,t.bx-70,4.5,X(i+4),0xe9ecee).cyl(2.4,.5,12,t.bx-70,9.1,X(i+4),2783672)}e.trucks.push({x:t.bx-54,y:i-85,yaw:0,tint:r?0xc2422e:2915254,tarp:r?0xe8b82a:3115604,cab:!0}),e.trucks.push({x:t.bx+58,y:i-101,yaw:Math.PI,tint:r?3836491:0xd1782e,tarp:r?3108789:0xe8b82a,cab:!0})}function up(e,t){let n=o.width,r=-(t.by-o.depth/2);e.flat(t.bx-n/2,r,.18,o.depth,0xffffff,.08),e.flat(t.bx+n/2,r,.18,o.depth,0xffffff,.08),e.flat(t.bx,-(t.by-o.depth),n+.18,.18,0xffffff,.08);for(let n=-2;n<=2;n++)n!==0&&e.flat(t.bx+n*6.7,r,.18,o.depth,0xd5d0c2,.08)}var dp=[0xf2b632,0xf4e2a6,0xffd23f,0xff9f1c,0xfff0f5,0xe9f1ff];function fp(e,t,n){let r=t.tint,i=dp[n%dp.length],a=t.tarp;e.at(t.x,0,X(t.y),t.yaw,()=>{e.box(14.4,.4,1.1,1.2,.85,0,2236966).box(12.5,.2,2.5,0,1.15,0,6965803);for(let t of[-4.9,-3.7])for(let n of[-1.05,1.05])e.cyl(.55,.45,10,t,.55,n,1776415,`z`).cyl(.25,.47,8,t,.55,n,0xc2c4c8,`z`);for(let t of[-1,1]){e.box(12.5,1.15,.12,0,1.82,t*1.19,r).box(12.5,.14,.16,0,1.3,t*1.2,i).box(12.5,.14,.16,0,2.38,t*1.2,i),e.box(8.6,.5,.14,-.5,1.85,t*1.2,0xf6ebc0);for(let n=0;n<6;n++)e.box(.5,.5,.15,-4.4+n*1.75,1.85,t*1.21,n%2?0xc3281f:2068331,Math.PI/4)}e.box(.12,1.15,2.5,-6.2,1.82,0,r).box(.15,1.5,2.5,6.1,1.95,0,r),e.box(11.7,1,2.3,-.2,2.95,0,a);for(let t=0;t<7;t++)e.box(.05,1.02,2.32,-5+t*1.7,2.95,0,2761760);if(t.cab){e.cyl(.55,.45,10,8.3,.55,-1.05,1776415,`z`).cyl(.55,.45,10,8.3,.55,1.05,1776415,`z`),e.box(2.6,2.5,2.4,8.3,2.1,0,r).box(2.62,.14,2.42,8.3,1.2,0,i).box(.05,1.05,2.25,9.62,2.75,0,1780280);for(let t of[-1,1])e.box(1.3,.9,.05,8.2,2.75,t*1.21,1780280).box(.08,.7,.08,9.45,2.7,t*1.62,546).box(.12,.8,.3,9.35,2.7,t*1.78,1908e3);e.box(.25,1.5,2.45,9.35,4,0,0xf7d974).box(.27,1,2,9.36,4,0,0xc3281f).sphere(.38,9.5,4,0,2068331,.3,1,1.3),e.box(.7,.12,2.55,9.7,3.3,0,1710618);for(let t=-2;t<=2;t++)e.box(.12,.14,.25,9.35,3.5,t*.5,0xffb300).box(.06,.3,.06,9.95,3.1,t*.5,7999504);e.box(.4,.4,2.6,9.9,.9,0,0xd9dbde).box(.1,.3,.4,9.66,1.35,-.9,0xfff2b0).box(.1,.3,.4,9.66,1.35,.9,0xfff2b0).box(.05,1,1.4,9.63,1.4,0,2763306)}})}var pp=(e={})=>new ko({vertexColors:!0,...e}),mp=[[835,8,975,62],[1640,8,1770,42],[1465,-24,1500,-8],[695,-30,748,30],...[520,1150,1980,2780].map(e=>[e-9,-66,e+9,66]),...[[560,98],[1280,-112],[1900,118],[2660,-100],[2980,92]].map(([e,t])=>[e-50,t-36,e+80,t+36]),...[[420,-105],[1130,125],[1780,-150],[2380,140],[2980,-120]].map(([e,t])=>[e-34,t-34,e+60,t+44])],hp=(e,t,n,r)=>{let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a||1,s=Math.max(0,Math.min(1,((e-n.x)*i+(t-n.y)*a)/o));return Math.hypot(e-(n.x+i*s),t-(n.y+a*s))},gp=[qu,...Object.values(Yu).map(Zu)];function _p(e,t){let n=1/0;for(let r of gp)for(let i=0;i+1<r.length;i++)n=Math.min(n,hp(e,t,r[i],r[i+1]));return n}function vp(e,t,n=2){if(Math.abs(t)<13+n&&e>-20&&e<r.end+30||e>Wu.x0-n-8&&e<Wu.x1+n+25&&t>Wu.y0-n-8&&t<Wu.y1+n+8)return!1;for(let r of Object.values(Yu)){let i=Qu(r);if(e>i.x0-n-14&&e<i.x1+n+14&&t>i.y0-n-50&&t<i.y1+n+20)return!1}for(let r of mp)if(e>r[0]-n&&e<r[2]+n&&t>r[1]-n&&t<r[3]+n)return!1;return!(_p(e,t)<10+n||e>r.end-20&&Math.abs(t)<40)}function yp(e,t,n,r){for(let i=0;i<=5;i++)for(let a=0;a<=5;a++)if(!vp(e+(n-e)*i/5,t+(r-t)*a/5,1))return!1;for(let i of mp)if(!(i[2]<e||i[0]>n||i[3]<t||i[1]>r))return!1;for(let i of gp)for(let a=0;a+1<i.length;a++){let o=i[a],s=i[a+1],c=Math.ceil(Math.hypot(s.x-o.x,s.y-o.y)/4);for(let i=0;i<=c;i++){let a=o.x+(s.x-o.x)*i/c,l=o.y+(s.y-o.y)*i/c;if(a>e-10&&a<n+10&&l>t-10&&l<r+10)return!1}}return!0}function bp(){let e=new K(new mo(16e3,7e3).rotateX(-Math.PI/2),new ko({color:0xa6a06a}));return e.position.set(1500,-.45,0),e.receiveShadow=!0,e}var xp={sarson:0xe8c424,wheat:6989882,young:9684044,plough:9268294,cane:5078826,berseem:5677123,fallow:0xb5a066};function Sp(e,t,n){let i=[],a=[],o=[],s=[15.6,40,68,105,150,210,290,420,620],c=[`sarson`,`sarson`,`sarson`,`wheat`,`wheat`,`wheat`,`young`,`plough`,`cane`,`berseem`,`fallow`],l=new G;for(let u of[1,-1]){let d=-160;for(;d<r.end+260;){let r=Y(e,34,90),f=d+1.2,p=d+r-1.2;d+=r;for(let r=0;r+1<s.length;r++){if(t&&r>4)continue;let d=s[r]+(r?1.2:0),m=s[r+1]-1.2,h=Math.min(u*d,u*m),g=Math.max(u*d,u*m);if(!yp(f,h,p,g))continue;let _=c[Math.floor(J(e)*c.length)];r===0&&(_===`cane`||_===`plough`)&&(_=`sarson`),l.set(xp[_]),l.offsetHSL(Y(e,-.015,.015),0,Y(e,-.04,.04)),_===`cane`&&n.push({x:(f+p)/2,y:(h+g)/2,w:p-f,d:g-h});let v=J(e)<.5?0:Math.PI/2,y=Math.cos(v),b=Math.sin(v);for(let[e,t]of[[f,h],[p,h],[p,g],[f,h],[p,g],[f,g]])i.push(e,-.2,-t),a.push(l.r,l.g,l.b),o.push((e*y-t*b)/12,(e*b+t*y)/12)}}}let u=new ei;u.setAttribute(`position`,new Hr(i,3)),u.setAttribute(`color`,new Hr(a,3)),u.setAttribute(`uv`,new Hr(o,2)),u.setAttribute(`normal`,new Hr(Array(i.length).fill(0).map((e,t)=>+(t%3==1)),3));let d=new K(u,new ko({vertexColors:!0,map:jd()}));return d.receiveShadow=!0,d}function Cp(e){let t=dd(e,!1);return e.forEach(e=>e.dispose()),t}function wp(e,t,n){let r=[],i=[],a=[],o=0;for(let s=0;s<e.length;s++){let c=e[Math.max(0,s-1)],l=e[Math.min(e.length-1,s+1)],u=l.x-c.x,d=l.y-c.y,f=Math.hypot(u,d)||1,p=-d/f,m=u/f,h=e[s];if(s>0&&(o+=Math.hypot(h.x-e[s-1].x,h.y-e[s-1].y)),r.push(h.x+p*t/2,n,-(h.y+m*t/2),h.x-p*t/2,n,-(h.y-m*t/2)),i.push(o/16,0,o/16,1),s>0){let e=s*2;a.push(e-2,e,e-1,e-1,e,e+1)}}let s=new ei;s.setAttribute(`position`,new Hr(r,3)),s.setAttribute(`uv`,new Hr(i,2)),s.setIndex(a);let c=s.toNonIndexed(),l=new Float32Array(c.getAttribute(`position`).count*3);for(let e=0;e<l.length;e+=3)l[e+1]=1;return c.setAttribute(`normal`,new zr(l,3)),c}function Tp(e){let t=[];for(let n=0;n+1<e.length;n++){let r=e[Math.max(0,n-1)],i=e[n],a=e[n+1],o=e[Math.min(e.length-1,n+2)];for(let e=0;e<1;e+=.2){let n=e*e,s=n*e;t.push({x:.5*(2*i.x+(-r.x+a.x)*e+(2*r.x-5*i.x+4*a.x-o.x)*n+(-r.x+3*i.x-3*a.x+o.x)*s),y:.5*(2*i.y+(-r.y+a.y)*e+(2*r.y-5*i.y+4*a.y-o.y)*n+(-r.y+3*i.y-3*a.y+o.y)*s)})}}return t.push(e[e.length-1]),t}function Ep(e){return Cp(e.map(e=>{let t=new mo(e.x1-e.x0,e.y1-e.y0).rotateX(-Math.PI/2).toNonIndexed();t.translate((e.x0+e.x1)/2,.03,-(e.y0+e.y1)/2);let n=t.getAttribute(`position`),r=t.getAttribute(`uv`);for(let e=0;e<n.count;e++)r.setXY(e,n.getX(e)/24,n.getZ(e)/24);return t}))}function Dp(){let e=[.5,.5],t={},n=(e,t)=>{e.cyl(t,.45,5,0,.225,0,0xf6f3ea).cyl(t,.22,5,0,.56,0,0xc3281f).cyl(t-.01,.45,5,0,.9,0,0xf6f3ea)},r=new xd(e);r.cyl(.3,12.5,6,0,6.25,0,0xe8e1cf,`y`,.14,0xcfc6ae),n(r,.31);for(let[e,t,n,i]of[[.4,9.2,.3,1.5],[-1.4,10.6,-.6,1.3],[1.5,11.4,-.7,1.4],[-.5,12.6,.9,1.2],[.2,13.2,-.4,1],[-1.9,8.6,1,1.1],[2,9.8,1.2,1.1]])r.sphere(i,e,t,n,9086570,.8,1.7,.8,6126156,5);return r.cyl(.1,3.2,4,1,9.4,.4,0xd9d1bc,`y`,.05),r.cyl(.1,3,4,-1,10.2,-.4,0xd9d1bc,`y`,.05),t.safeda=r.geometry(),r=new xd(e),r.cyl(.38,2.8,6,0,1.4,0,6111529,`y`,.22),n(r,.4),r.sphere(3.1,0,3.9,0,7307076,1,.5,1,5003824,6).sphere(2.3,1.9,3.4,.8,6715967,1,.5,1,5003824).sphere(2.4,-1.7,3.5,-.9,6452796,1,.5,1,5003824).sphere(1.8,.2,4.4,-1.4,7571024,1,.5,1,5003824),t.kikar=r.geometry(),r=new xd(e),r.cyl(.42,2.4,6,0,1.2,0,6965810,`y`,.3),n(r,.43),r.sphere(3.4,0,5,0,5082170,1,.86,1,3500588,6).sphere(2.3,2.3,4.3,.9,5543999,1,.9,1,3500588).sphere(2.4,-2.2,4.4,-.8,4621622,1,.9,1,3500588).sphere(2,.4,6.7,.3,5939266,1,.9,1,3500588),t.neem=r.geometry(),r=new xd(e),r.cyl(.2,3.2,6,0,1.6,0,0xe2dccb,`y`,.14),n(r,.22),r.sphere(1.4,0,8.4,0,6986818,.7,3.4,.7,4880946,7).sphere(1.2,.2,5.2,.1,6263096,.8,1.4,.8,4880946),t.poplar=r.geometry(),t}function Op(e){let t=new Zn,n=hd(4242),i=new vd(2048),a=Uf(i),o=Array.from({length:6},()=>new xd(i.white)),s=e=>o[Math.max(0,Math.min(5,Math.floor((e+60)/640)))],c={ch:s,sb:a,R:n,low:e,trucks:[],sacks:[],crates:[],charpais:[]};t.add(bp());let l=[];t.add(Sp(n,e,l));for(let t of l){let r=s(t.x),i=e?2:4;for(let e=0;e<i;e++){let e=Math.min(t.w*.8,38),i=Math.min(t.d*.8,28),a=t.x+Y(n,-t.w*.25,t.w*.25),o=t.y+Y(n,-t.d*.25,t.d*.25);Math.abs(o)<26||(r.box(e,3,i,a,1.5,X(o),5212716,0,4091426),r.box(e*.96,.7,i*.96,a,3.2,X(o),9416778))}}let u=Od();u.repeat.set((r.end-r.start)/72,1);let d=new K(new mo(r.end-r.start,21.8).rotateX(-Math.PI/2),new ko({map:u}));d.position.set((r.end+r.start)/2,0,0),d.receiveShadow=!0,t.add(d);let f=Md();f.repeat.set((r.end-r.start)/1.5,1);let p=[-1,1].map(e=>{let t=new qi(r.end-r.start,.22,.3);return t.translate((r.end+r.start)/2,.11,e*1.05),t});t.add(new K(Cp(p),new ko({map:f})));let m=e=>{let t=new xd([.5,.5]);t.sphere(.62,0,.58,0,5209658,1,.82,1,3430698,6);let n=hd(e);for(let r=0;r<5;r++)t.sphere(.19,Y(n,-.45,.45),Y(n,.7,1.05),Y(n,-.3,.3),e,1,.8,1,void 0,3);return t.geometry()},h=e?9:3.2,g=Math.floor((r.end-20)/h),_=new Fi(m(0xe9689b),pp(),Math.ceil(g/2)+2),v=new Fi(m(0xf7f2ee),pp(),Math.ceil(g/2)+2);{let e=0,t=0,r=new Xn;for(let i=0;i<g;i++){let a=10+i*h+Y(n,-.5,.5),o=Y(n,.85,1.35);r.position.set(a,.18,Y(n,-.18,.18)),r.rotation.set(0,J(n)*6,0),r.scale.set(o,o*Y(n,.9,1.2),o),r.updateMatrix(),i%2?_.setMatrixAt(e++,r.matrix):v.setMatrixAt(t++,r.matrix)}_.count=e,v.count=t}t.add(_,v);let y=Ad(),b=new K(Cp([Tp(qu),...Object.values(Yu).map(e=>Tp(Zu(e)))].map((e,t)=>wp(e,t===0?7:8,.05))),new ko({map:y,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));b.receiveShadow=!0,t.add(b);let x=new K(Ep([Wu,...Object.values(Yu).map(Qu)]),new ko({map:kd()}));x.receiveShadow=!0,t.add(x),Kf(c,mf.filter(e=>e.kind===`rail`).map(e=>({x:e.x,y:e.y,hl:e.hl}))),qf(c),Jf(c),Yf(c),Xf(c),Zf(c),Qf(c),$f(c),ep(c),tp(c),np(c);let S=[];rp(c,S),ip(c),ap(c),op(c),sp(c,mf.map(e=>({kind:e.kind,x:e.x,y:e.y,hl:e.hl,hw:e.hw,h:e.h})));for(let e of Object.values(Yu))cp(c,e),lp(c,e),Mp(s(e.bx),e),t.add(Np(e));Gf(-20,r.end+20,(e,t)=>{let n=s((e+t)/2);for(let r of[1,-1])n.flat((e+t)/2,-r*13.2,t-e,4.6,0xa89873,.03),n.flat((e+t)/2,-r*17.6,t-e,4.2,0x9c9468,.03)});let C=s(40);for(let e=0;e<7;e++)C.flat(-30+e*18,X(100),.2,14,0xf4f4f0,.07);C.flat(34.35,X(72),12.8,2.9,0xf2c230,.06);let w=0,T=[0xd8452b,2908113,2068331,0xc79a1c,8072590,0xe84f8f];for(let e of mf)if(e.kind===`trailer`){let t=e.y>40&&e.y<120&&e.x<140;fp(s(e.x),{x:e.x,y:e.y,yaw:e.h,tint:T[w%T.length],tarp:w%2?3115604:0xe8b82a,cab:t},w),w++}c.trucks.forEach((e,t)=>fp(s(e.x),e,t+w));for(let e of c.sacks)kp(s(e.x),e.x,e.y,e.yaw);for(let e of c.crates)Ap(s(e.x),e.x,e.y);for(let e of c.charpais)jp(s(e.x),e.x,e.y,e.yaw,e.c);let E=new ko({map:i.texture(),vertexColors:!0});for(let e of o){let n=e.geometry();n&&t.add(new K(n,E))}let D=Dp(),O=pp(),k=[`safeda`,`kikar`,`neem`,`poplar`],A=[],j=e?.45:1;for(let e of[1,-1]){let t=-40;for(;t<r.end+60;){let i=Math.floor((t+40)/300),a=(i*7+(e>0?1:3)+Math.floor(i/3))%4;t+=Y(n,8,13);let o=e*Y(n,15.8,19.5);_p(t,o)<9||mp.some(e=>t>e[0]-1&&t<e[2]+1&&o>e[1]-1&&o<e[3]+1)||t>r.end-10||J(n)>j||A.push({s:a,x:t,y:o,sc:Y(n,.85,1.25)})}}let M=e?200:620,N=0;for(;A.length<M&&N++<3e4;){let e=Y(n,-120,r.end+250),t=(J(n)<.5?-1:1)*(22+J(n)**1.7*360);vp(e,t,3)&&A.push({s:Math.floor(J(n)*4),x:e,y:t,sc:Y(n,.8,1.45)})}let P=new Xn;k.forEach((e,r)=>{let i=A.filter(e=>e.s===r),a=new Fi(D[e],O,Math.max(1,i.length));i.forEach((e,t)=>{P.position.set(e.x,0,X(e.y)),P.rotation.set(0,J(n)*6.28,0),P.scale.setScalar(e.sc),P.updateMatrix(),a.setMatrixAt(t,P.matrix);let r=.88+J(n)*.2;a.setColorAt(t,new G(r,r,r))}),a.count=i.length,t.add(a)});let ee=new fi({map:Fd(),transparent:!0,depthWrite:!1,opacity:.8}),F=new Fi(new mo(1,1),ee,Math.max(1,S.length*7));F.frustumCulled=!1;let te=new Xn,ne=(e,t)=>{let n=0;S.forEach((r,i)=>{for(let a=0;a<7;a++){let o=(e*.05+a/7+i*.13)%1;te.position.set(r.x+o*40+Math.sin(a*3+i)*2,r.y+o*34,r.z+Math.sin(a*1.7)*2),te.quaternion.copy(t.quaternion),te.scale.setScalar((5+o*16)*Math.min(1,o*6)*Math.min(1,(1-o)*4)),te.updateMatrix(),F.setMatrixAt(n++,te.matrix)}}),F.count=n,F.instanceMatrix.needsUpdate=!0};return t.add(F),t.userData.tick=ne,t}function kp(e,t,n,r){e.at(t,0,X(n),r,()=>{for(let t=0;t<5;t++){let n=6-t;for(let r=0;r<n;r++)e.box(.8,.5,2,-((n-1)*.42)+r*.84,.27+t*.52,0,(r+t)%2?0xd2b583:0xc4a46e)}e.box(5.2,.12,2.1,0,.06,0,7035452)})}function Ap(e,t,n){e.at(t,0,X(n),0,()=>{for(let t=0;t<3;t++)for(let n=0;n<3-(t>1);n++)e.box(1.2,.9,1,n*1.25-1.2,.45+t*.92,0,(n+t)%2?2783672:0xe8eef2)})}function jp(e,t,n,r,i){let a=[0xc3281f,2912179,0xe0a81c];e.at(t,0,X(n),r,()=>{e.box(2,.07,1.05,0,.5,0,6964519).box(1.8,.03,.88,0,.55,0,a[i%3]);for(let t of[-.9,.9])for(let n of[-.45,.45])e.box(.08,.5,.08,t,.25,n,6964519);for(let t=-2;t<=2;t++)e.box(.04,.04,.9,t*.34,.575,0,0xf2e8c8)})}function Mp(e,t){up(e,t)}function Np(e){let t=new K(new mo(o.width-.2,o.depth).rotateX(-Math.PI/2),new fi({color:3066993,transparent:!0,opacity:.28,depthWrite:!1}));return t.position.set(e.bx,.1,-(e.by-o.depth/2)),t.name=`bay-`+e.id,t}var Pp=Math.PI/180,Fp=(e,t,n)=>Math.max(t,Math.min(n,e)),Ip=class{hz;zeta;x=0;v=0;constructor(e,t){this.hz=e,this.zeta=t}step(e,t){let n=2*Math.PI*this.hz,r=n*n,i=2*this.zeta*n,a=Math.max(1,Math.ceil(t/.008)),o=t/a;for(let t=0;t<a;t++)this.v+=(r*(e-this.x)-i*this.v)*o,this.x+=this.v*o;return this.x}kick(e){this.v+=e}reset(){this.x=0,this.v=0}},Lp=class{roll=new Ip(1.9,.38);pitch=new Ip(2.2,.4);bounceS=new Ip(2.6,.3);tRoll=new Ip(1.5,.3);tSway=new Ip(1.1,.22);tBounce=new Ip(2.2,.3);accLon=0;accLat=0;lastBump=-1;pending=[];clock=0;lastGamma=0;shake=0;cabRoll=0;cabPitch=0;cabBounce=0;trRoll=0;trSway=0;trBounce=0;reset(){for(let e of[this.roll,this.pitch,this.bounceS,this.tRoll,this.tSway,this.tBounce])e.reset();this.accLon=0,this.accLat=0,this.lastBump=-1,this.pending.length=0,this.shake=0,this.clock=0}update(e,t){t=Math.min(t,.05),this.clock+=t,this.lastBump<0&&(this.lastBump=e.bump);let n=1-Math.exp(-t/.12);this.accLon+=(e.accLon-this.accLon)*n,this.accLat+=(e.accLat-this.accLat)*n;let r=Math.abs(e.v),i=Fp(this.accLat*1.2,-4.2,4.2)*Pp;this.cabRoll=this.roll.step(i,t);let a=Fp(this.accLon*.36,-1.7,1.4)*Pp;for(this.cabPitch=this.pitch.step(a,t);this.lastBump<e.bump;)this.lastBump++,this.roll.kick((Math.random()-.5)*.6*e.bumpAmp),this.bounceS.kick(1.4*e.bumpAmp),this.pitch.kick(-.5*e.bumpAmp),this.pending.push({at:this.clock+.38,amp:e.bumpAmp}),this.shake=Math.max(this.shake,.55*e.bumpAmp);for(let e=this.pending.length-1;e>=0;e--)this.pending[e].at<=this.clock&&(this.tBounce.kick(1.3*this.pending[e].amp),this.tRoll.kick(.25*this.pending[e].amp),this.pending.splice(e,1));let o=e.rough?Fp(r/8,.2,1):Fp((r-12)/60,0,.12),s=this.clock,c=Math.sin(s*23.1)*.6+Math.sin(s*37.7+1.3)*.4;this.bounceS.kick(c*o*.07),this.roll.kick(Math.sin(s*17.3+.4)*o*.012),this.cabBounce=this.bounceS.step(0,t)*.09,this.trRoll=this.tRoll.step(Fp(this.accLat*1.05,-4.6,4.6)*Pp,t);let l=e.hitched?Rp(e.th-e.phi):0,u=(l-this.lastGamma)/Math.max(t,.001);this.lastGamma=l,this.trSway=this.tSway.step(Fp(-u*.12+Math.sin(s*1.7)*.004*Fp(r/20,0,1),-.03,.03),t),this.trBounce=this.tBounce.step(0,t)*.09,this.shake=Math.max(0,this.shake-t*2.2);let d=Fp((-this.accLon-2.4)/2.5,0,1)*Fp(r/8,0,1);this.shake=Math.max(this.shake,d*.22,e.rough?Fp(r/8,0,1)*.3:0)}applyCab(e){e.rotation.order=`YXZ`,e.rotation.x=this.cabRoll,e.rotation.z=this.cabPitch,e.position.y=(e.userData.baseY??=e.position.y)+this.cabBounce}applyTrailer(e){e.rotation.order=`YXZ`,e.rotation.x=this.trRoll,e.rotation.z=-this.cabPitch*.7,e.rotation.y+=this.trSway,e.position.y=(e.userData.baseY??=e.position.y)+this.trBounce}};function Rp(e){for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}var zp=[{id:`pindan`,name:`Pindan Wale`,cab:`#f26a10`,trailer:`#1e9e4f`,trim:`#1c4fb8`,accent:`#fff6d6`,slogan:`Pindan Wale`,pattern:`zig`,tarp:`#f5c518`},{id:`rabb`,name:`Rabb Rakha`,cab:`#119c5a`,trailer:`#f7d84a`,trim:`#d8232a`,accent:`#fff6d6`,slogan:`Rabb Rakha`,pattern:`flower`,tarp:`#f5c518`},{id:`hornplease`,name:`Sher-e-Punjab`,cab:`#1b49d6`,trailer:`#ffcf1f`,trim:`#e0262d`,accent:`#ffffff`,slogan:`Horn Please`,pattern:`stripe`,tarp:`#2a9d48`},{id:`buri`,name:`Buri Nazar`,cab:`#d7263d`,trailer:`#ff9a14`,trim:`#6b2fa0`,accent:`#fff3d6`,slogan:`Buri Nazar Wale Tera Moonh Kala`,pattern:`diamond`,tarp:`#f5c518`},{id:`gulabi`,name:`Jatt Di Gaddi`,cab:`#ee3f93`,trailer:`#ffd23f`,trim:`#1e9e4f`,accent:`#ffffff`,slogan:`Pind Di Shaan`,pattern:`flower`,tarp:`#2a9d48`},{id:`neela`,name:`Neela Taara`,cab:`#0f3fb0`,trailer:`#ff7a00`,trim:`#f5c400`,accent:`#ffffff`,slogan:`Chak De Phatte`,pattern:`star`,tarp:`#f5c518`},{id:`sona`,name:`Sona Truck`,cab:`#e0a000`,trailer:`#a01c1c`,trim:`#1b49d6`,accent:`#fff4c2`,slogan:`Truck Hunn Apna`,pattern:`diamond`,tarp:`#2a9d48`}];function Bp(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}var Vp=`"Trebuchet MS", "Arial Black", Impact, sans-serif`,Hp=Math.PI*2;function Up(e,t){let n=new G(e),r={h:0,s:0,l:0};return n.getHSL(r),n.setHSL(r.h,r.s,Math.max(0,Math.min(1,r.l+t))),`#`+n.getHexString()}function Wp(e,t,n,r,i,a,o,s,c=.16){let l=a;for(e.font=`900 ${l}px ${Vp}`;e.measureText(t).width>i&&l>12;)l-=2,e.font=`900 ${l}px ${Vp}`;e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=l*c,e.strokeStyle=s,e.strokeText(t,n,r),e.fillStyle=o,e.fillText(t,n,r)}function Gp(e,t,n,r,i,a,o,s,c){let l=t.split(` `);for(let t=o;t>=14;t-=2){e.font=`900 ${t}px ${Vp}`;let o=[],u=``;for(let t of l){let n=u?u+` `+t:t;e.measureText(n).width>i&&u?(o.push(u),u=t):u=n}if(o.push(u),o.length*t*1.05<=a&&o.every(t=>e.measureText(t).width<=i)){e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,o.forEach((i,a)=>{let l=r+(a-(o.length-1)/2)*t*1.05;e.lineWidth=t*.16,e.strokeStyle=c,e.strokeText(i,n,l),e.fillStyle=s,e.fillText(i,n,l)});return}}}function Kp(e,t,n,r,i,a,o=6){e.fillStyle=i,e.strokeStyle=`rgba(0,0,0,0.35)`,e.lineWidth=Math.max(1,r*.06);for(let i=0;i<o;i++){let a=i*Hp/o;e.beginPath(),e.ellipse(t+Math.cos(a)*r*.55,n+Math.sin(a)*r*.55,r*.5,r*.28,a,0,Hp),e.fill(),e.stroke()}e.fillStyle=a,e.beginPath(),e.arc(t,n,r*.3,0,Hp),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(t,n,r*.1,0,Hp),e.fill()}function qp(e,t,n,r,i,a=`#2f9e44`){e.save(),e.translate(t,n),e.rotate(i),e.fillStyle=a,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(r*.5,-r*.3,r,0),e.quadraticCurveTo(r*.5,r*.3,0,0),e.fill(),e.restore()}function Jp(e,t,n,r,i,a,o,s){e.strokeStyle=`#1c7a36`,e.lineWidth=4,e.beginPath();for(let o=t;o<=n;o+=4){let n=r+Math.sin((o-t)/a*Math.PI)*i;o===t?e.moveTo(o,n):e.lineTo(o,n)}e.stroke();let c=0;for(let l=t+a/2;l<n;l+=a,c++){let n=r+Math.sin((l-t)/a*Math.PI)*i;qp(e,l-4,n,a*.45,c%2?-.5:.5),Kp(e,l,n+(c%2?-i*.2:i*.2),a*.26,o[c%o.length],s,5)}}function Yp(e,t,n,r,i,a,o,s=!0){e.fillStyle=o;for(let o=t;o<n;o+=a)e.beginPath(),s?(e.moveTo(o,r),e.lineTo(o+a/2,r+i),e.lineTo(o+a,r)):(e.moveTo(o,r),e.lineTo(o+a/2,r-i),e.lineTo(o+a,r)),e.fill()}function Xp(e,t,n,r){let i=[`#0e8f8a`,`#1066c9`,`#13a86b`];for(let a=0;a<13;a++){let o=-Math.PI+.18+a*(Math.PI-.36)/12,s=r*(a%2?.92:1);e.save(),e.translate(t,n),e.rotate(o),e.fillStyle=`#d4a017`,e.beginPath(),e.ellipse(s*.6,0,s*.52,r*.15,0,0,Hp),e.fill(),e.fillStyle=i[a%3],e.beginPath(),e.ellipse(s*.6,0,s*.48,r*.115,0,0,Hp),e.fill(),e.fillStyle=`#ffd23f`,e.beginPath(),e.ellipse(s*.93,0,r*.1,r*.085,0,0,Hp),e.fill(),e.fillStyle=`#1844a8`,e.beginPath(),e.arc(s*.93,0,r*.058,0,Hp),e.fill(),e.fillStyle=`#06122a`,e.beginPath(),e.arc(s*.93,0,r*.026,0,Hp),e.fill(),e.restore()}e.fillStyle=`#103fa6`,e.beginPath(),e.ellipse(t,n+r*.06,r*.2,r*.3,0,0,Hp),e.fill(),e.fillStyle=`#1a78d6`,e.beginPath(),e.ellipse(t,n-r*.15,r*.09,r*.2,0,0,Hp),e.fill(),e.fillStyle=`#1a78d6`,e.beginPath(),e.arc(t,n-r*.37,r*.075,0,Hp),e.fill(),e.fillStyle=`#ffd23f`,e.beginPath(),e.moveTo(t-r*.03,n-r*.35),e.lineTo(t,n-r*.27),e.lineTo(t+r*.03,n-r*.35),e.fill(),e.strokeStyle=`#1066c9`,e.lineWidth=3;for(let i of[-1,0,1])e.beginPath(),e.moveTo(t,n-r*.43),e.lineTo(t+i*r*.05,n-r*.54),e.stroke(),e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(t+i*r*.05,n-r*.55,r*.017,0,Hp),e.fill();e.fillStyle=`#fff`,e.beginPath(),e.arc(t-r*.03,n-r*.38,r*.014,0,Hp),e.arc(t+r*.03,n-r*.38,r*.014,0,Hp),e.fill()}function Zp(e,t,n,r){for(let i of[-1,1])qp(e,t+i*r*.15,n+r*.32,r*.9*i,i*.28,`#1f8f3f`);let i=(i,a,o,s)=>{e.save(),e.translate(t,n+r*.34),e.rotate(i),e.fillStyle=s,e.strokeStyle=`#a3174a`,e.lineWidth=2,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(o,-a*.5,0,-a),e.quadraticCurveTo(-o,-a*.5,0,0),e.fill(),e.stroke(),e.restore()};i(-1.15,r*.8,r*.2,`#f15bb5`),i(1.15,r*.8,r*.2,`#f15bb5`),i(-.6,r*.95,r*.22,`#ff7ac6`),i(.6,r*.95,r*.22,`#ff7ac6`),i(0,r*1.05,r*.24,`#ffd1ec`),e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(t,n+r*.26,r*.08,0,Hp),e.fill()}function Qp(e,t,n,r,i,a,o,s){for(let c=0;c<=o;c++){let l=c/o,u=t+(r-t)*l,d=n+(i-n)*l+Math.sin(l*Math.PI)*a,f=Math.atan2(i-n+Math.cos(l*Math.PI)*Math.PI*a,r-t);e.save(),e.translate(u,d),e.rotate(f+(c%2?Math.PI/2:0)),e.strokeStyle=`#2a2a2e`,e.lineWidth=9,e.beginPath(),e.ellipse(0,0,17,8,0,0,Hp),e.stroke(),e.strokeStyle=s,e.lineWidth=5,e.beginPath(),e.ellipse(0,0,17,8,0,0,Hp),e.stroke(),e.restore()}}function $p(e,t,n,r){e.fillStyle=`#fff`,e.strokeStyle=`#101010`,e.lineWidth=r*.07,e.beginPath(),e.moveTo(t-r/2,n),e.quadraticCurveTo(t,n-r*.42,t+r/2,n),e.quadraticCurveTo(t,n+r*.34,t-r/2,n),e.fill(),e.stroke(),e.fillStyle=`#4a2c12`,e.beginPath(),e.arc(t,n-r*.02,r*.17,0,Hp),e.fill(),e.fillStyle=`#000`,e.beginPath(),e.arc(t,n-r*.02,r*.08,0,Hp),e.fill(),e.strokeStyle=`#101010`,e.lineWidth=r*.05;for(let i=-2;i<=2;i++)e.beginPath(),e.moveTo(t+i*r*.18,n-r*.2+Math.abs(i)*r*.05),e.lineTo(t+i*r*.23,n-r*.34+Math.abs(i)*r*.04),e.stroke()}function em(e,t,n,r,i,a){e.fillStyle=a,e.fillRect(t-6,n-6,r+12,i+12);let o=e.createLinearGradient(0,n,0,n+i);o.addColorStop(0,`#6aa7b8`),o.addColorStop(.45,`#27505e`),o.addColorStop(1,`#10242d`),e.fillStyle=o,e.fillRect(t,n,r,i),e.fillStyle=`rgba(255,255,255,0.16)`,e.beginPath(),e.moveTo(t+r*.1,n+i),e.lineTo(t+r*.32,n),e.lineTo(t+r*.46,n),e.lineTo(t+r*.24,n+i),e.fill()}function tm(e,t){let[n,r]=Bp(e,t);return r.fillStyle=`#fff`,r.fillRect(e-8,t-8,8,8),[n,r]}function nm(e,t){let n=new Ui(e);return n.colorSpace=Ct,n.anisotropy=4,{tex:n,w:e.width,h:e.height,r:t}}var rm=(e,t,n)=>{e.save(),e.beginPath(),e.rect(t[0],t[1],t[2],t[3]),e.clip(),e.translate(t[0],t[1]),n(),e.restore()},im=e=>e.id===`pindan`?`Rabb Rakha`:e.slogan;function am(e,t){let[n,r]=tm(1024,1024),i={front:[0,0,512,544],crown:[0,552,512,256],door:[520,0,400,510],sleeper:[520,516,280,470],white:[1016,1016,8,8]},a=Up(e.cab,-.2);return rm(r,i.front,()=>{r.fillStyle=e.cab,r.fillRect(0,0,512,544),r.fillStyle=e.trim,r.fillRect(0,36,512,14),Yp(r,0,512,50,12,24,e.accent),r.fillStyle=a,r.fillRect(14,66,484,208);let n=e=>{let t=r.createLinearGradient(0,74,0,266);t.addColorStop(0,`#7fb7c7`),t.addColorStop(.5,`#2e5b69`),t.addColorStop(1,`#0f232c`),r.fillStyle=t,r.fillRect(e,74,224,192),r.fillStyle=`rgba(255,255,255,0.15)`,r.beginPath(),r.moveTo(e+30,266),r.lineTo(e+96,74),r.lineTo(e+130,74),r.lineTo(e+64,266),r.fill()};n(24),n(264),r.fillStyle=e.trim,r.fillRect(0,276,512,12),Yp(r,0,512,288,14,28,e.accent),Jp(r,8,504,318,9,42,[e.accent,e.trailer,`#ffffff`],e.trim),r.fillStyle=`#17181c`,r.fillRect(146,350,220,150);for(let e=0;e<9;e++)r.fillStyle=t?`#f4f6f8`:`#9aa0a8`,r.fillRect(150,356+e*16,212,7);r.strokeStyle=t?`#ffffff`:`#7b818a`,r.lineWidth=6,r.strokeRect(146,350,220,150),$p(r,62,360,76),$p(r,450,360,76),Kp(r,28,450,24,e.trailer,e.trim),Kp(r,484,450,24,e.trailer,e.trim),Kp(r,100,468,22,e.accent,e.trim),Kp(r,412,468,22,e.accent,e.trim),r.fillStyle=e.trim,r.fillRect(0,512,512,32),Yp(r,0,512,512,14,28,e.trailer,!0)}),rm(r,i.crown,()=>{r.clearRect(0,0,512,256);let t=()=>{r.beginPath(),r.moveTo(4,256),r.lineTo(4,104),r.quadraticCurveTo(14,70,62,20),r.quadraticCurveTo(110,70,124,104),r.quadraticCurveTo(150,90,176,78),r.quadraticCurveTo(224,50,256,4),r.quadraticCurveTo(288,50,336,78),r.quadraticCurveTo(362,90,388,104),r.quadraticCurveTo(402,70,450,20),r.quadraticCurveTo(498,70,508,104),r.lineTo(508,256),r.closePath()};t(),r.fillStyle=e.trailer,r.fill(),r.save(),t(),r.clip(),r.fillStyle=Up(e.trailer,-.08);for(let e=0;e<16;e++)r.beginPath(),r.arc(256,150,60+e*14,Math.PI*1.1,Math.PI*1.9),r.lineWidth=2,r.strokeStyle=`rgba(0,0,0,0.07)`,r.stroke();r.restore();for(let e of[62,256,450])r.fillStyle=`#ffd23f`,r.beginPath(),r.arc(e,e===256?8:20,7,0,Hp),r.fill();Xp(r,256,150,86),Kp(r,70,118,28,e.cab,`#ffd23f`),Kp(r,442,118,28,e.cab,`#ffd23f`),Kp(r,130,150,18,e.trim,`#ffd23f`),Kp(r,382,150,18,e.trim,`#ffd23f`),qp(r,28,150,42,-.7),qp(r,484,150,42,Math.PI+.7),r.fillStyle=e.cab,r.fillRect(8,188,496,60),r.fillStyle=e.trim,r.fillRect(8,188,496,7),r.fillRect(8,241,496,7),Wp(r,im(e),256,218,440,50,`#ffffff`,`#1a0f0f`,.14),t(),r.lineWidth=7,r.strokeStyle=e.trim,r.stroke(),t(),r.lineWidth=2.5,r.strokeStyle=`#ffd23f`,r.stroke()}),rm(r,i.door,()=>{r.fillStyle=e.cab,r.fillRect(0,0,400,510),r.fillStyle=e.trim,r.fillRect(0,22,400,12),Yp(r,0,400,34,10,20,e.accent),em(r,54,56,296,190,a),r.strokeStyle=`rgba(0,0,0,0.4)`,r.lineWidth=3,r.strokeRect(14,40,372,460),r.fillStyle=t?`#f4f6f8`:`#9aa0a8`,r.fillRect(310,268,58,12),r.fillStyle=e.trim,r.fillRect(0,288,400,10),Yp(r,0,400,298,12,24,e.accent),Gp(r,e.slogan,200,392,336,150,76,e.accent,a),Kp(r,44,340,22,e.trailer,e.trim),Kp(r,356,340,22,e.trailer,e.trim),r.fillStyle=e.trim,r.fillRect(0,478,400,32),Yp(r,0,400,478,12,24,e.trailer)}),rm(r,i.sleeper,()=>{r.fillStyle=e.cab,r.fillRect(0,0,280,470),r.fillStyle=e.trim,r.fillRect(0,20,280,12),Yp(r,0,280,32,10,20,e.accent),em(r,50,56,180,120,a);for(let e=0;e<5;e++)r.fillStyle=`rgba(0,0,0,0.35)`,r.fillRect(30,214+e*14,220,5);Xp(r,140,340,50),r.fillStyle=e.trim,r.fillRect(0,392,280,8),Wp(r,`Jaggi & Sons`,140,424,240,40,e.accent,a,.14),Wp(r,`Ludhiana`,140,454,200,24,e.trailer,a,.14)}),nm(n,i)}function om(e){let[t,n]=tm(2048,1024),r={side:[0,0,2048,232],tarp:[0,240,1024,400],rear:[1024,240,1024,716],flapPlain:[0,650,128,144],flapArt:[140,650,192,216],head:[350,650,512,370],white:[2040,1016,8,8]},i=Up(e.cab,-.25);return rm(n,r.side,()=>{let t=2048,r=[e.trailer,e.cab],a=[0,132];for(let e=1;e<9;e++)a.push(132+e*222.6);a.push(t);for(let e=0;e<a.length-1;e++){let t=a[e],i=a[e+1];n.fillStyle=r[e%2],n.fillRect(t,0,i-t,232)}n.fillStyle=e.trailer,n.fillRect(577,0,891,232),n.fillStyle=e.accent,n.fillRect(577,24,891,6),n.fillRect(577,202,891,6);for(let t=0;t<a.length-1;t++){let r=a[t],i=a[t+1],o=(r+i)/2;r>=577&&i<=1468||i-r<200||(n.strokeStyle=e.accent,n.lineWidth=6,n.strokeRect(r+14,18,i-r-28,196),n.strokeStyle=e.trim,n.lineWidth=3,n.strokeRect(r+24,28,i-r-48,176),t%2?Xp(n,o,150,82):(Kp(n,o,116,62,e.trim,e.accent,8),Kp(n,o,116,30,e.cab,`#ffd23f`,6)))}Wp(n,e.slogan,1022,112,760,118,`#ffffff`,i,.16),Kp(n,640,116,34,e.cab,e.accent),Kp(n,1404,116,34,e.cab,e.accent),Yp(n,577,1468,36,20,36,e.trim),Yp(n,577,1468,196,20,36,e.trim,!1);for(let t=0;t<9;t++){if(t>=3&&t<=5)continue;let r=132+t*222.6;n.fillStyle=e.trim,n.fillRect(r-10,0,20,232),n.fillStyle=e.accent,n.fillRect(r-3,0,6,232)}n.fillStyle=e.trim,n.fillRect(0,0,t,12),n.fillRect(0,220,t,12),n.fillStyle=`#ffd23f`,n.fillRect(0,12,t,3)}),rm(n,r.tarp,()=>{let t=1024;n.fillStyle=e.tarp,n.fillRect(0,0,t,400);for(let e=0;e<t;e+=170)n.fillStyle=`rgba(0,0,0,0.07)`,n.fillRect(e,0,4,400),n.fillStyle=`rgba(255,255,255,0.1)`,n.fillRect(e+5,0,3,400);let r=17,i=()=>(r=r*16807%0x7fffffff,r/0x7fffffff);for(let e=0;e<90;e++){let e=i()*t,r=i()*400,a=40+i()*120,o=(i()-.5)*1.2;n.strokeStyle=i()>.5?`rgba(0,0,0,0.10)`:`rgba(255,255,255,0.12)`,n.lineWidth=2+i()*5,n.beginPath(),n.moveTo(e,r),n.lineTo(e+Math.cos(o)*a,r+Math.sin(o)*a),n.stroke()}n.fillStyle=`rgba(70,45,10,0.28)`,n.fillRect(140,90,96,70),n.fillRect(690,210,120,80),n.fillRect(430,40,70,56);let a=(e,t,r,i)=>{n.strokeStyle=`rgba(30,20,10,0.55)`,n.lineWidth=11,n.beginPath(),n.moveTo(e,t+4),n.lineTo(r,i+4),n.stroke(),n.strokeStyle=`#cfa968`,n.lineWidth=7,n.beginPath(),n.moveTo(e,t),n.lineTo(r,i),n.stroke(),n.strokeStyle=`rgba(90,60,20,0.8)`,n.lineWidth=2,n.setLineDash([6,6]),n.beginPath(),n.moveTo(e,t),n.lineTo(r,i),n.stroke(),n.setLineDash([])};for(let e=-400;e<1424;e+=96)a(e,0,e+400,400),a(e+400,0,e,400);for(let e=60;e<t;e+=240)a(e,0,e,400)}),rm(n,r.rear,()=>{let t=1024;n.fillStyle=e.trailer,n.fillRect(0,0,t,532),n.fillStyle=e.trim,n.fillRect(0,0,t,16),n.fillRect(0,516,t,16),Yp(n,0,t,16,18,36,e.cab),Yp(n,0,t,516,18,36,e.cab,!1),n.fillStyle=e.accent,n.fillRect(0,12,t,4),n.fillStyle=e.trim,n.fillRect(0,0,22,532),n.fillRect(1002,0,22,532),Wp(n,`HORN OK PLEASE`,512,108,920,150,e.cab,`#ffffff`,.12),Qp(n,60,210,380,262,58,9,`#d8dde3`),Qp(n,964,210,644,262,58,9,`#d8dde3`),Qp(n,60,262,380,310,48,9,e.accent),Qp(n,964,262,644,310,48,9,e.accent),Zp(n,512,214,118),Kp(n,70,290,26,e.cab,`#ffd23f`),Kp(n,954,290,26,e.cab,`#ffd23f`),n.fillStyle=e.cab,n.fillRect(40,340,944,68),Wp(n,`USE DIPPER AT NIGHT`,512,375,904,56,`#ffffff`,`#101010`,.1),n.fillStyle=e.trim,n.fillRect(40,420,944,84),Wp(n,`Buri Nazar Wale Tera Moonh Kala`,512,462,904,52,`#ffe45e`,`#101010`,.1),n.fillStyle=i,n.fillRect(0,532,t,184),n.fillStyle=e.trim,n.fillRect(0,532,t,8),n.fillStyle=`#ffe14d`,n.fillRect(312,566,400,108),n.strokeStyle=`#101010`,n.lineWidth=6,n.strokeRect(312,566,400,108),Wp(n,`PB 10 JJ 4471`,512,620,360,56,`#101010`,`#ffe14d`,0)}),rm(n,r.head,()=>{n.fillStyle=e.cab,n.fillRect(0,0,512,370),n.fillStyle=e.trim,n.fillRect(0,0,512,22),n.fillRect(0,348,512,22),Yp(n,0,512,22,18,32,e.accent);for(let t of[90,256,422])Kp(n,t,140,56,e.trailer,e.trim,8);n.fillStyle=e.trailer,n.beginPath(),n.arc(256,300,70,Math.PI,0),n.fill(),Wp(n,`Jaggi & Sons`,256,300,400,44,`#ffffff`,i,.14)}),rm(n,r.flapPlain,()=>{n.fillStyle=`#16161a`,n.fillRect(0,0,128,144),n.fillStyle=`#d8d8dc`,n.fillRect(10,14,108,8),n.fillRect(10,36,108,4);for(let e=0;e<8;e++)n.fillStyle=[`#e63946`,`#ffd23f`,`#2ec4b6`,`#ffffff`][e%4],n.fillRect(6+e*15,116,10,28),n.beginPath(),n.arc(11+e*15,116,6,0,Hp),n.fill()}),rm(n,r.flapArt,()=>{n.fillStyle=`#111`,n.fillRect(0,0,192,216),n.strokeStyle=e.trailer,n.lineWidth=5,n.strokeRect(8,8,176,200),n.strokeStyle=e.cab,n.lineWidth=3,n.strokeRect(14,14,164,188),n.fillStyle=e.trailer,n.beginPath(),n.arc(96,80,54,0,Hp),n.fill(),Kp(n,96,80,46,e.cab,`#ffd23f`,8),Wp(n,`Sat Sri Akal`,96,160,164,34,e.accent,`#000`,.1),Wp(n,`Pyar Kar`,96,192,140,24,`#ffd23f`,`#000`,.1)}),nm(t,r)}function sm(){let[e,t]=Bp(64,64),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Ui(e)}var cm=e=>new G(e).getHex();function lm(e,t){let n=new G(e),r={h:0,s:0,l:0};return n.getHSL(r),n.setHSL(r.h,r.s,Math.max(0,Math.min(1,r.l+t))),n.getHex()}var um=[`px`,`nx`,`py`,`ny`,`pz`,`nz`],dm=class{atlas;pos=[];nor=[];uv=[];col=[];constructor(e){this.atlas=e}whiteUV(){let e=this.atlas;if(!e)return[0,0];let t=e.r.white;return[(t[0]+t[2]/2)/e.w,1-(t[1]+t[3]/2)/e.h]}rectUV(e,t,n){let r=this.atlas;return[(e[0]+t*e[2])/r.w,1-(e[1]+(1-n)*e[3])/r.h]}add(e,t,n,r,i,a){let o=e.index?e.toNonIndexed():e;o.getAttribute(`normal`)||o.computeVertexNormals();let s=o.getAttribute(`position`),c=o.getAttribute(`normal`),l=o.getAttribute(`uv`),u=n?new tn().getNormalMatrix(n):null,d=new W,f=new W,p=new G,m=this.whiteUV();for(let e=0;e<s.count;e++){d.fromBufferAttribute(s,e),f.fromBufferAttribute(c,e),n&&(d.applyMatrix4(n),f.applyMatrix3(u).normalize()),this.pos.push(d.x,d.y,d.z),this.nor.push(f.x,f.y,f.z);let o=a?a(e):r;if(o&&l&&this.atlas){let t=this.rectUV(o,l.getX(e),l.getY(e));this.uv.push(t[0],t[1]),p.set(0xffffff)}else this.uv.push(m[0],m[1]),p.set(i?.(e)??t);this.col.push(p.r,p.g,p.b)}o!==e&&o.dispose()}box(e,t,n,r,i,a,o,s={}){let c=new qi(e,t,n).toNonIndexed(),l=[];um.forEach((e,t)=>{if(!s.skip?.includes(e))for(let e=0;e<6;e++)l.push(t*6+e)});let u=new Cn().compose(new W(r,i,a),new Qt().setFromEuler(new Nn(...s.rot??[0,0,0])),new W(1,1,1)),d=new ei;for(let e of[`position`,`normal`,`uv`]){let t=c.getAttribute(e),n=t.itemSize,r=new Float32Array(l.length*n);l.forEach((e,i)=>{for(let a=0;a<n;a++)r[i*n+a]=t.array[e*n+a]}),d.setAttribute(e,new zr(r,n))}let f=e=>um[Math.floor(l[e]/6)];return this.add(d,o,u,void 0,e=>s.face?.[f(e)],e=>s.tex?.[f(e)]),c.dispose(),d.dispose(),this}cyl(e,t,n,r,i,a,o,s=`y`,c=e){let l=new Ji(c,e,t,n),u=new Cn().makeTranslation(r,i,a);return s===`x`&&u.multiply(new Cn().makeRotationZ(Math.PI/2)),s===`z`&&u.multiply(new Cn().makeRotationX(Math.PI/2)),this.add(l,o,u),l.dispose(),this}sphere(e,t,n,r,i,a=1,o=1,s=1){let c=new go(e,8,6),l=new Cn().compose(new W(t,n,r),new Qt,new W(a,o,s));return this.add(c,i,l),c.dispose(),this}quad(e,t,n,r,i){let a=new ei;return a.setAttribute(`position`,new Hr([...e,...t,...n,...e,...n,...r],3)),a.setAttribute(`uv`,new Hr([0,0,1,0,1,1,0,0,1,1,0,1],2)),a.computeVertexNormals(),this.add(a,0xffffff,void 0,i),a.dispose(),this}fender(e,t,n,r,i,a,o=.07){for(let s=0;s<12;s++){let c=s/12*Math.PI,l=(s+1)/12*Math.PI,u=(c+l)/2,d=new qi(n*(l-c)+.02,o,i-r),f=new Cn().compose(new W(e+Math.cos(u)*n,t+Math.sin(u)*n,(r+i)/2),new Qt().setFromEuler(new Nn(0,0,u-Math.PI/2)),new W(1,1,1));this.add(d,a,f),d.dispose()}return this}geometry(){let e=new ei;return e.setAttribute(`position`,new Hr(this.pos,3)),e.setAttribute(`normal`,new Hr(this.nor,3)),e.setAttribute(`uv`,new Hr(this.uv,2)),e.setAttribute(`color`,new Hr(this.col,3)),e}mesh(e){return new K(this.geometry(),e)}},fm=.55;function pm(e,t,n,r){let i=new dm(null),a=Math.min(...e),o=Math.max(...e);r&&i.cyl(.1,o-a+.1,8,0,0,(o+a)/2,3816256,`z`);let s=t?0xf2f4f6:0x9ca1a9;for(let n of e){let e=Math.sign(n)||1;i.cyl(fm,.3,18,0,0,n,1579036,`z`),i.cyl(.43,.31,18,0,0,n,2500140,`z`),i.cyl(.34,.32,14,0,0,n,s,`z`),i.cyl(.27,.03,14,0,0,n+e*.165,0xd91f1f,`z`),i.cyl(.1,.05,10,0,0,n+e*.17,t?0xffffff:0xb8bcc4,`z`);for(let r=0;r<8;r++){let a=r*Math.PI/4;i.box(.06,.06,.05,Math.cos(a)*.19,Math.sin(a)*.19,n+e*.18,t?0xffffff:0xcfd2d8)}for(let t=0;t<3;t++){let r=t*Math.PI*2/3+.4;i.box(.2,.05,.02,Math.cos(r)*.16,Math.sin(r)*.16,n+e*.182,0xffd23f,{rot:[0,0,r]})}}return i.mesh(n)}function mm(e){let t=zp.find(t=>t.id===e.paint)??zp[0],r=e.acc.includes(`chrome`),i=cm(t.cab),a=cm(t.trim),o=cm(t.accent),s=n.trailerLen,c=n.trailerWid,l=[],u=[],d=e=>(u.push(e),e),f=am(t,r),p=om(t);l.push(f.tex,p.tex);let m=d(new ko({map:f.tex,vertexColors:!0,side:2,alphaTest:.5})),h=d(new ko({map:p.tex,vertexColors:!0,side:2,alphaTest:.5})),g=d(new ko({vertexColors:!0,side:2})),_=d(new ko({vertexColors:!0})),v=d(new fi({vertexColors:!0})),y=d(new Oo({vertexColors:!0,shininess:r?110:30,specular:r?0xffffff:3355443})),b=(e,t=!0)=>(e.castShadow=t,e),x=e=>d(new fi({color:e})),S=x(8014341),C=x(8014341),w=x(7016978),T=x(0xa8aaa6),E=(e,t,n)=>{let r=new dm(null);for(let[e,t,i,a,o,s]of n)r.box(e,t,i,a,o,s,0xffffff);let i=new K(r.geometry(),t);return e.add(i),i},D=new Zn,O=new Zn;O.position.set(3.2,1.2,0);let k=new Zn;k.position.set(-3.2,-1.2,0),O.add(k),D.add(O);let A=1842466,j=new dm(null);for(let e of[.55,-.55])j.box(6.1,.22,.14,1.85,.86,e,A);for(let e of[-1,.2,1.4,2.6])j.box(.14,.14,1.2,e,.88,0,A);j.box(1,.12,1.4,-.8,1.06,0,2829362),j.box(.6,.05,.4,-.45,1.13,0,1118484),j.cyl(.33,1.15,12,1.15,.62,.85,r?0xdfe3e8:0xaab0b8,`x`),j.box(.06,.7,.06,1.15,.62,1.2,3355443);for(let e of[.5,.88])j.cyl(.16,.9,10,1,e,-.85,0x9aa0a8,`x`);j.box(.5,.34,.5,1.95,.6,-.9,2303016),j.cyl(.085,2.9,10,1.45,2.4,1,0xc8ccd2),j.cyl(.14,.4,10,1.45,1.1,1,0x9ea3ab),j.box(.22,.1,.2,1.45,3.88,1,6711922,{rot:[0,0,.5]});for(let e of[.88,-.88])j.fender(.6,.55,.72,e-.4,e+.4,i),j.fender(-.6,.55,.72,e-.4,e+.4,i);D.add(b(j.mesh(g)));let M=new dm(f),N=1.6,P=1.15,ee=3.7,F=3.5,te=(e,t)=>{let n=new Ea;e.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t));let r=new uo(n,{depth:2.4,bevelEnabled:!1});r.translate(0,0,-1.2);let a=r.getAttribute(`position`),o=r.getAttribute(`normal`),s=new Float32Array(a.count*2),c=[],l=[],u=t?3:N,d=t?5:3,p=t?ee:F;for(let e=0;e<a.count;e++){let n=a.getX(e),r=a.getY(e),m=a.getZ(e),h=o.getX(e),g=o.getY(e),_=o.getZ(e),v=0,y=0,b,x=i;Math.abs(_)>.9?(b=t?f.r.door:f.r.sleeper,v=(n-u)/(d-u),_<0&&(v=1-v),y=(r-P)/(p-P)):t&&h>.5?(b=f.r.front,v=.5-m/2.4,y=(r-P)/2.5500000000000003):g>.5?x=lm(i,.08):h<-.5&&(x=lm(i,-.06)),s[e*2]=Math.min(1,Math.max(0,v)),s[e*2+1]=Math.min(1,Math.max(0,y)),c.push(b),l.push(x)}r.setAttribute(`uv`,new zr(s,2)),M.add(r,i,void 0,void 0,e=>l[e],e=>c[e]),r.dispose()};te([[3,P],[5,P],[5,3.48],[4.86,ee],[3.1,ee],[3,3.6]],!0),te([[N,P],[3,P],[3,F],[1.7400000000000002,F],[N,3.36]],!1),M.box(.46,.07,2.44,5.18,3.5,0,a,{rot:[0,0,-.16]}),M.box(.1,.07,2.4,3.2,3.73,0,a),M.box(.2,.22,2.38,4.98,1,0,1381657);let ne=1.25,re=3.7,ie=4.85,ae=4.72;M.quad([ae,re,ne],[ae,re,-1.25],[ae,ie,-1.25],[ae,ie,ne],f.r.crown),M.quad([4.68,re,-1.25],[4.68,re,ne],[4.68,ie,ne],[4.68,ie,-1.25],f.r.crown);for(let e of[.9,0,-.9])M.box(.06,.3,.06,4.7,3.8,e,2303018);for(let e of[1,-1]){let t=0xe6e9ee;M.box(.035,.035,.34,4.64,2.95,e*1.62,t),M.box(.035,.035,.34,4.64,2.14,e*1.62,t),M.box(.035,.88,.035,4.64,2.55,e*1.79,t);for(let[n,r,i]of[[2.95,.5,.26],[2.16,.28,.2]]){let a=e*1.79;M.box(.02,r-.04,i-.04,4.585,n,a,0xb4ccd8),M.box(.05,.03,i,4.6,n+r/2,a,t),M.box(.05,.03,i,4.6,n-r/2,a,t),M.box(.05,r,.03,4.6,n,a+i/2,t),M.box(.05,r,.03,4.6,n,a-i/2,t)}for(let t=0;t<5;t++)M.box(.03,.32+t%2*.1,.03,4.56,2.62-t%2*.05-.1,e*(1.66+t*.06),723725),M.sphere(.03,4.56,2.43-t%2*.1,e*(1.66+t*.06),723725)}for(let e=0;e<21;e++)M.box(.035,.2,.035,5.4,3.38,-1.15+e*.115,[0xe63946,0xffd23f,3065014,0xffffff][e%4]);for(let e of[1,-1])M.box(.6,.06,.25,4,.95,e*1.25,2763568),M.box(.6,.06,.25,4,.7,e*1.25,2763568);k.add(b(M.mesh(m)));let oe=new dm(null);for(let e of[.98,-.98])oe.fender(n.wheelbase,.55,.72,e-.22,e+.22,i);k.add(b(oe.mesh(g)));let I=new dm(null),se=r?0xf6f8fa:0xaeb3bb;I.box(.26,.3,2.5,5.14,.74,0,se),I.box(.2,.12,2.5,5.16,.98,0,se),I.box(.2,.7,.14,5.12,.85,1.2,se),I.box(.2,.7,.14,5.12,.85,-1.2,se);for(let e of[.78,-.78])I.cyl(.255,.05,20,5.03,1.78,e,se,`x`);if(I.box(.07,.07,2.4,5.03,2.46,0,se),I.box(.07,.07,2.4,5.03,1.2,0,se),r){for(let e of[1,-1])I.box(2,.07,.04,4,2.5,e*1.22,se),I.box(.07,2.4,.06,5.03,2.3,e*1.2,se);I.box(.07,.07,2.5,4.74,4.86,0,se)}k.add(b(I.mesh(y)));let L=new dm(null);for(let e of[.78,-.78])L.cyl(.22,.06,20,5.05,1.78,e,0xfff3c0,`x`),L.cyl(.1,.07,12,5.07,1.78,e,0xffffff,`x`),L.cyl(.07,.05,10,5.1,1.3,e,0xffe9a0,`x`);for(let e=0;e<9;e++)L.box(.1,.1,.16,4.93,3.6,-1+e*.25,0xffb000);for(let e=0;e<5;e++)L.box(.06,.07,.1,4.76,4.83,-.9+e*.45,0xffb000);for(let e of[1,-1])for(let t=0;t<3;t++)L.sphere(.05,3.2+t*.5,1.2,e*1.21,0xffb000);k.add(L.mesh(v)),E(k,S,[[.1,.22,.3,5.06,1.52,-1.08]]),E(k,C,[[.1,.22,.3,5.06,1.52,1.08]]);let ce=new Zn;ce.position.set(5.4,3.42,0),ce.visible=e.acc.includes(`tassels`);let le=[],ue=[0xe63946,0xffd23f,3065014,0xff7f11,8116567,0xffffff];for(let[e,t,n]of[[0,0,.52],[1,-.07,.36]]){let r=new dm(null);for(let i=0;i<25;i++){let a=-1.18+i*.098+(e?.05:0),o=ue[(i+e*2)%ue.length];r.box(.04,n,.04,t,-n/2,a,o),r.sphere(.07,t,-n,a,o,1,1.3,1),r.sphere(.035,t,-n-.1,a,0xffffff)}let i=new Zn;i.add(b(r.mesh(g))),ce.add(i),le.push(i)}k.add(ce);let de=new Zn;de.position.set(5.26,.92,-.35);{let e=new dm(null);e.cyl(.01,.34,4,0,-.17,0,2236962),e.cyl(.22,.05,20,.02,-.5,0,723770,`x`),e.cyl(.17,.06,20,.04,-.5,0,0xffffff,`x`),e.cyl(.115,.07,18,.06,-.5,0,2784214,`x`),e.cyl(.055,.08,14,.08,-.5,0,328976,`x`),de.add(e.mesh(g))}let fe=new Zn;fe.position.set(5.26,.92,.35);{let e=new dm(null);e.cyl(.01,.2,4,0,-.1,0,2236962),e.sphere(.09,0,-.27,0,0xf4e04d,1,1.15,1);for(let t=0;t<7;t++)e.box(.025,.2,.025,.03,-.45-t%2*.03,-.12+t*.04,t%3?2989370:0xd62828);fe.add(e.mesh(g))}k.add(de,fe);let pe=null;if(e.acc.includes(`bobble`)){let e=new dm(null);e.cyl(.14,.1,8,0,0,0,3355443),e.sphere(.17,0,.3,0,0xf2c9a0),e.box(.36,.14,.36,0,.5,0,0xe85d04),e.sphere(.03,.14,.32,.07,1118481),e.sphere(.03,.14,.32,-.07,1118481),pe=b(e.mesh(g)),pe.position.set(4.3,3.72,0),k.add(pe)}let me=[],he=[];for(let e of[.98,-.98]){let t=new Zn;t.position.set(n.wheelbase,fm,e);let i=b(pm([e],r,_,!1));i.position.z=-e,t.add(i),D.add(t),he.push(t),me.push(i)}for(let e of[.6,-.6]){let t=b(pm([-1.02,-.68,.68,1.02],r,_,!0));t.position.set(e,fm,0),D.add(t),me.push(t)}let ge=(e,t,n)=>{for(let r of[.95,-.95]){e.quad([t,.1,r-.36],[t,.1,r+.36],[t,.98,r+.36],[t,.98,r-.36],n),e.quad([t+.02,.1,r+.36],[t+.02,.1,r-.36],[t+.02,.98,r-.36],[t+.02,.98,r+.36],n);for(let n=0;n<4;n++)e.sphere(.035,t,.1,r-.27+n*.18,0xdddddd)}},_e=new dm(f);ge(_e,-1.35,e.acc.includes(`mudflap`)?f.r.flapArt:f.r.flapPlain),D.add(_e.mesh(m));let ve=new Zn,ye=new Zn;ye.position.set(0,1.1,0);let be=new Zn;be.position.set(0,-1.1,0),ye.add(be),ve.add(ye);let xe=new dm(p),Se=8014370,Ce=4926482,we=s/2,Te=-s/2;xe.box(s,.15,c,0,1.175,0,Se,{face:{py:0x9a6a38}});for(let e of[1,-1]){let t=e>0?{pz:p.r.side}:{nz:p.r.side};xe.box(s-.1,1.3,.12,0,1.9,e*(c/2-.06),Se,{tex:t,face:{py:a,px:Ce,nx:Ce,[e>0?`nz`:`pz`]:Ce}}),xe.box(s,.1,.24,0,2.58,e*(c/2-.02),a);for(let t=0;t<9;t++)(t<3||t>5)&&xe.box(.2,1.5,.12,-5.4+t*1.35,1.95,e*(c/2+.06),a,{face:{pz:o,nz:o}})}xe.box(.12,1.3,c,Te+.06,1.9,0,Ce),xe.box(.14,2.15,c,we-.15,2.325,0,i,{tex:{px:p.r.head},face:{py:a}}),xe.box(.24,.1,c+.1,we-.15,3.42,0,a);let Ee=Te-.03;xe.quad([Ee,.8,-c/2],[Ee,.8,c/2],[Ee,2.55,c/2],[Ee,2.55,-c/2],p.r.rear);{let e=[],t=[],n=[],r=1.3,i=1.05,a=2.6;for(let n=0;n<=48;n++){let o=n/48,s=(o*2-1)*6,c=Math.abs(o*2-1),l=c<.9?1:1-.1*((c-.9)/.1)**2,u=1+.07*Math.sin(s*1.9)+.045*Math.sin(s*4.3+1.3);for(let c=0;c<=24;c++){let d=(c/24*2-1)*(Math.PI/2+.15),f=1+.025*Math.sin(c*1.7+n*.9);e.push(s,a+l*i*u*f*Math.cos(d),l*r*Math.sin(d)),t.push(o,c/24)}}for(let e=0;e<48;e++)for(let t=0;t<24;t++){let r=e*25+t,i=r+1,a=r+25,o=a+1;n.push(r,a,i,i,a,o)}let o=new ei;o.setAttribute(`position`,new Hr(e,3)),o.setAttribute(`uv`,new Hr(t,2)),o.setIndex(n),o.computeVertexNormals(),xe.add(o,0xffffff,void 0,p.r.tarp),o.dispose();for(let e of[1,-1]){let t=[],n=[],o=e*6,s=.9;for(let e=0;e<24;e++){let c=(e/24*2-1)*(Math.PI/2+.15),l=((e+1)/24*2-1)*(Math.PI/2+.15);t.push(o,a,0,o,a+s*i*Math.cos(c),s*r*Math.sin(c),o,a+s*i*Math.cos(l),s*r*Math.sin(l)),n.push(.05,.5,.05,.5,.05,.5)}let c=new ei;c.setAttribute(`position`,new Hr(t,3)),c.setAttribute(`uv`,new Hr(n,2)),c.computeVertexNormals(),xe.add(c,0xffffff,void 0,p.r.tarp),c.dispose()}}be.add(b(xe.mesh(h)));let De=new dm(null);for(let e of[1,-1])for(let t=0;t<7;t++)De.box(.14,.08,.06,-5.4+t*1.8,2.57,e*(c/2+.14),0xffb000);be.add(De.mesh(v));let Oe=Te-.07,R=E(be,w,[[.1,.3,.3,Oe,1,1.1],[.1,.3,.3,Oe,1,-1.1],[.1,.1,.5,Oe,2.66,0]]);E(be,T,[[.1,.16,.16,Oe,1,.56],[.1,.16,.16,Oe,1,-.56]]),E(be,S,[[.1,.18,.26,Oe,1,-.84]]),E(be,C,[[.1,.18,.26,Oe,1,.84]]);let ke=sm();l.push(ke);let Ae=d(new fi({map:ke,color:0xff3030,transparent:!0,depthWrite:!1,blending:2,side:2})),je=[];for(let e of[1.1,-1.1]){let t=new K(new mo(1.1,1.1),Ae);t.rotation.y=-Math.PI/2,t.position.set(Oe-.1,1,e),t.visible=!1,be.add(t),je.push(t)}let Me=new dm(null);for(let e of[.55,-.55])Me.box(s-.4,.2,.14,0,1.01,e,A);for(let e=0;e<8;e++)Me.box(.14,.12,1.3,-5.2+e*1.5,1.02,0,A);for(let e of[.8,-.8])Me.box(.2,.9,.2,3.5,.62,e,5593183);Me.box(.1,.2,2.3,Te+.25,.78,0,0xc9ccd1),Me.cyl(.25,.1,10,we-n.kingpinFromFront,1,0,7829367);for(let e of[.9,-.9])Me.fender(-4.8,.55,.72,e-.4,e+.4,a),Me.fender(-3.5,.55,.72,e-.4,e+.4,a);Me.cyl(.48,.28,14,.5,.65,0,1579036,`z`),Me.cyl(.26,.3,10,.5,.65,0,0x9ca1a9,`z`),ve.add(b(Me.mesh(g)));for(let e of[-4.8,-3.5]){let t=b(pm([-1.02,-.68,.68,1.02],r,_,!0));t.position.set(e,fm,0),ve.add(t),me.push(t)}let Ne=new dm(p);ge(Ne,-5.5,e.acc.includes(`mudflap`)?p.r.flapArt:p.r.flapPlain),ve.add(Ne.mesh(h));let Pe={brake:!1,reverse:!1,left:!1,right:!1},z=0,Fe=0,B=()=>{w.color.setHex(Pe.brake?0xff3434:7016978),T.color.setHex(Pe.reverse?0xffffff:0xa8aaa6);let e=z%1<.5;S.color.setHex(Pe.left&&e?0xffc21a:8014341),C.color.setHex(Pe.right&&e?0xffc21a:8014341),je[0].visible=je[1].visible=Pe.brake};return B(),{cab:D,trailer:ve,cabBody:O,trailerBody:ye,frontWheels:he,wheels:me,bobble:pe,brake:R,tassels:ce,setBrake(e){Pe.brake=e,B()},setLights(e){Object.assign(Pe,e),B()},spin(e){Fe+=e/fm;for(let e of me)e.rotation.z=-Fe},update(e,t){z+=t*1.6,B(),le.forEach((t,n)=>{t.rotation.z=Math.sin(e*2.2+n)*.08,t.rotation.x=Math.cos(e*1.7+n*2)*.05}),de.rotation.z=Math.sin(e*2.6)*.14,de.rotation.x=Math.cos(e*2.1)*.1,fe.rotation.z=Math.sin(e*2.9+1)*.14,fe.rotation.x=Math.cos(e*2.3+1)*.1},dispose(){for(let e of[D,ve])e.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose()});u.forEach(e=>e.dispose()),l.forEach(e=>e.dispose())}}}var hm=1024,gm=160,_m=1024,vm=[{text:`SATLUJ ROADWAYS`,bg:`#e8731a`,fg:`#ffffff`},{text:`LUDHIANA`,bg:`#101010`,fg:`#ffd23f`},{text:`HORN OK PLEASE`,bg:`#ffd23f`,fg:`#161616`},{text:`JAI MATA DI`,bg:`#d0342c`,fg:`#ffe27a`},{text:`HIGHWAY PATROL`,bg:`#1e4fa8`,fg:`#ffffff`},{text:`WAHEGURU MEHAR`,bg:`#2e9e55`,fg:`#ffffff`}],ym=null;function bm(){if(ym)return ym;let e=document.createElement(`canvas`);e.width=hm,e.height=_m;let t=e.getContext(`2d`);return t.fillStyle=`#ffffff`,t.fillRect(0,0,hm,_m),vm.forEach((e,n)=>{let r=n*gm;t.fillStyle=e.bg,t.fillRect(0,r,hm,gm),t.strokeStyle=e.fg,t.lineWidth=6,t.strokeRect(10,r+10,1004,140);let i=110;for(t.font=`900 ${i}px Impact, "Arial Black", Arial, sans-serif`;t.measureText(e.text).width>934&&i>20;)i-=4,t.font=`900 ${i}px Impact, "Arial Black", Arial, sans-serif`;t.fillStyle=e.fg,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.text,hm/2,r+gm/2+4)}),ym=new Ui(e),ym.colorSpace=Ct,ym.anisotropy=4,ym}var xm=.5,Sm=1-1004/_m,Cm=1846332,wm=1908e3,Tm=0xd2d6dc,Em=class{paint=[];det=[];wheels=[];tail=[];head=[];add(e,t,n,r=!1){let i=t.index?t.toNonIndexed():t,a=i.getAttribute(`position`).count;if(!r){let e=new Float32Array(a*2);for(let t=0;t<a;t++)e[t*2]=xm,e[t*2+1]=Sm;i.setAttribute(`uv`,new zr(e,2))}let o=new G(n),s=new Float32Array(a*3);for(let e=0;e<a;e++)s[e*3]=o.r,s[e*3+1]=o.g,s[e*3+2]=o.b;i.setAttribute(`color`,new zr(s,3));for(let e of Object.keys(i.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||i.deleteAttribute(e);return e.push(i),this}target(e){return e?this.paint:this.det}box(e,t,n,r,i,a,o,s=!1,c=0,l=0){let u=new qi(e,t,n);return c&&u.rotateZ(c),l&&u.rotateY(l),u.translate(r,i,a),this.add(this.target(s),u,s?0xffffff:o)}cyl(e,t,n,r,i,a,o,s=`y`,c=!1,l=e){let u=new Ji(l,e,t,n);return s===`x`&&u.rotateZ(Math.PI/2),s===`z`&&u.rotateX(Math.PI/2),u.translate(r,i,a),this.add(this.target(c),u,c?0xffffff:o)}ball(e,t,n,r,i,a=1,o=1,s=1,c=!1){let l=new go(e,8,6);return l.scale(a,o,s),l.translate(t,n,r),this.add(this.target(c),l,c?0xffffff:i)}limb(e,t,n,r,i,a,o,s,c){let l=new W(e,t,n),u=new W(r,i,a).clone().sub(l),d=new Ji(s,o,u.length(),6,1);return d.applyQuaternion(new Qt().setFromUnitVectors(new W(0,1,0),u.normalize())),d.translate((e+r)/2,(t+i)/2,(n+a)/2),this.add(this.det,d,c)}prof(e,t,n,r=!1,i=0){let a=new uo(new Ea(e.map(([e,t])=>new U(e,t))),{depth:t,bevelEnabled:!1,steps:1});return a.translate(0,0,-t/2+i),this.add(this.target(r),a,r?0xffffff:n)}strip(e,t,n,r,i,a,o,s=!1){return this.prof([[e,t],[e+i,t],[n+i,r],[n,r]],a,o,s)}decal(e,t,n,r,i,a,o){let s=new mo(t,n),c=s.getAttribute(`uv`),l=1-e*gm/_m,u=1-(e+1)*gm/_m;for(let e=0;e<c.count;e++)c.setXY(e,c.getX(e)*.98+.01,u+c.getY(e)*(l-u));return o===`-z`&&s.rotateY(Math.PI),o===`x`&&s.rotateY(Math.PI/2),o===`-x`&&s.rotateY(-Math.PI/2),s.translate(r,i,a),this.add(this.det,s,0xffffff,!0)}wheel(e,t,n,r,i=.22){return this.wheels.push({x:e,y:t,z:n,r,w:i}),this}shift(e){for(let t of[...this.paint,...this.det])t.translate(e,0,0);for(let t of this.wheels)t.x+=e;for(let t of[...this.tail,...this.head])t[0]+=e;return this}build(){let e=e=>e.length?dd(e,!1):null;return{paint:e(this.paint),det:e(this.det)}}};function Dm(e,t={}){let n=new Em,{L:r,W:i,y0:a,yh:o,yb:s,yr:c,a:l,b:u,c:d,d:f,yt:p}=e,m=r/2;n.prof([[-m,a],[m,a],[m,o-.12],[m-.28,o],[l,s],[f,s],[-m+.02,p],[-m,p-.18]],i*.97,0,!0),n.prof([[l,s],[u,c],[d,c],[f,s]],i*.9,Cm),n.strip(l,s,u,c,.07,i*.97,0,!0),n.strip(f,s,d,c,-.07,i*.97,0,!0),n.strip((u+d)/2,s,(u+d)/2,c,.07,i*.97,0,!0),n.prof([[u-.04,c],[d+.02,c],[d+.02,c+.07],[u-.04,c+.07]],i*.97,0,!0),t.rails&&n.box(d-u+.4,.05,.05,(u+d)/2,c+.13,i*.34,wm).box(d-u+.4,.05,.05,(u+d)/2,c+.13,-i*.34,wm),n.box(.1,.1,.14,l-.05,s+.12,i/2+.05,0,!0).box(.1,.1,.14,l-.05,s+.12,-i/2-.05,0,!0),n.box(.12,.2,i*.99,m-.03,a+.14,0,2500138).box(.12,.2,i*.99,-m+.03,a+.14,0,2500138),n.box(.06,.2,i*.42,m-.01,o-.2,0,2236966);for(let e of[-1,1])n.box(.1,.14,.34,m-.04,o-.12,e*(i/2-.26),0xe8e8dc),n.box(.1,.18,.2,-m+.04,p-.28,e*(i/2-.16),3804172),n.tail.push([-m-.01,p-.28,e*(i/2-.16)]);n.box(.04,.14,.42,-m-.01,a+.4,0,0xf2f2f2);for(let t of e.wx)for(let r of[-1,1])n.wheel(t,e.wr,r*(i/2-.1),e.wr,.22);return n}var Om=()=>Dm({L:3.7,W:1.65,y0:.26,yh:.8,yb:.96,yr:1.5,a:.72,b:.28,c:-1.1,d:-1.62,yt:.96,wr:.29,wx:[1.15,-1.1]}),km=()=>Dm({L:4.2,W:1.72,y0:.26,yh:.82,yb:.98,yr:1.46,a:.9,b:.4,c:-.8,d:-1.2,yt:1,wr:.3,wx:[1.3,-1.25]}),Am=()=>Dm({L:4.4,W:1.8,y0:.34,yh:1,yb:1.18,yr:1.78,a:.9,b:.55,c:-1.95,d:-2.12,yt:1.18,wr:.36,wx:[1.4,-1.3]},{rails:!0});function jm(){return Dm({L:4.6,W:1.65,y0:.3,yh:.95,yb:1.1,yr:1.85,a:1.6,b:1.35,c:-2,d:-2.25,yt:1.1,wr:.3,wx:[1.45,-1.45]})}function Mm(){let e=new Em,t=1.75,n=2.5;e.prof([[-2.5,.34],[n,.34],[n,.9],[2.15,1.02],[.9,1.05],[.9,1.5],[.2,1.52],[.2,1.05],[-2.5,1.05]],t*.97,0,!0),e.prof([[.9,1.05],[.62,1.5],[.25,1.5],[.2,1.05]],t*.92,Cm),e.box(.06,.5,t*.92,.88,1.3,0,Cm),e.box(2.3,.4,.06,-1.3,1.25,t/2-.03,0,!0).box(2.3,.4,.06,-1.3,1.25,-.845,0,!0).box(.06,.4,1.65,-2.46,1.25,0,0,!0),e.box(.06,.4,1.65,-.12,1.25,0,0,!0),e.box(2.1,.06,1.55,-1.3,1.07,0,7035461),e.box(.7,.4,.5,-.7,1.3,.4,0xd9c79a).box(.7,.4,.5,-1.4,1.3,-.35,0xb8a374).box(.8,.5,.7,-1.9,1.35,.3,0x9a7b4a),e.box(.12,.2,t*.99,2.47,.46,0,2500138).box(.12,.2,t*.99,-2.47,.46,0,2500138);for(let n of[-1,1])e.box(.1,.14,.34,2.46,.84,n*.6,0xe8e8dc),e.box(.1,.16,.2,-2.46,.9,n*(t/2-.16),3804172),e.tail.push([-2.51,.9,n*(t/2-.16)]);for(let n of[1.6,-1.5])for(let r of[-1,1])e.wheel(n,.34,r*(t/2-.1),.34,.24);return e}function Nm(){let e=new Em,t=1.7,n=2.2;e.prof([[n,.34],[n,1.05],[1.9000000000000001,1.5],[.7,1.52],[.65,.34]],t*.97,0,!0),e.prof([[2.18,1],[1.9000000000000001,1.46],[.75,1.48],[.75,1]],t*.9,Cm),e.box(2.6,.7,t*.95,-.7,.8,0,2763310),e.box(2.6,.45,.07,-.7,1.4,t/2-.04,0xa9733c).box(2.6,.45,.07,-.7,1.4,-.85+.04,0xa9733c).box(.07,.45,t*.95,-2.16,1.4,0,0xa9733c),e.prof([[-2,1.15],[.3,1.15],[.3,1.45],[0,1.9],[-1.7,1.95],[-2,1.5]],t*.9,3108789);for(let n of[-1.5,-.8,-.1])e.box(.05,.9,t*.92,n,1.55,0,2826520);e.box(.12,.2,t*.99,2.1700000000000004,.46,0,2500138),e.box(.06,.25,.9,2.1900000000000004,.8,0,2236966);for(let n of[-1,1])e.box(.1,.18,.3,2.1700000000000004,.92,n*(t/2-.28),0xe8e8dc),e.box(.1,.16,.2,-2.2+.03,.82,n*(t/2-.16),3804172),e.tail.push([-2.21,.82,n*(t/2-.16)]);e.box(.04,.14,.4,2.1900000000000004,.5,0,0xffd23f);for(let n of[1.35,-1.4])for(let r of[-1,1])e.wheel(n,.32,r*(t/2-.1),.32,.22);return e}function Pm(){let e=new Em;e.box(2.3,.1,1.1,-.1,.34,0,wm),e.prof([[1.38,.3],[1.38,.72],[1.15,1.1],[.8,1.22],[.75,.3]],.56,0,!0),e.box(1.25,.65,1.3,-.82,.68,0,0,!0),e.box(.7,.18,1,-.2,.62,0,2763310),e.box(.12,.5,1,-.62,1.02,0,2763310),e.box(.06,.06,.6,.78,1.3,0,wm).box(.06,.45,.06,.8,1.05,0,wm,!1,.2),e.prof([[.95,1.7],[-1.35,1.7],[-1.4,1.62],[.88,1.62]],1.34,0xf0c020),e.prof([[1.05,1.74],[.95,1.62],[-1.35,1.62],[-1.42,1.74]],1.34,0xf0c020);for(let t of[-1,1])e.box(.05,.55,.05,.85,1.35,t*.62,wm).box(.05,.9,.05,-1.3,1.2,t*.62,wm);return e.box(.04,.5,1.15,.86,1.42,0,3820636,!1,.25),e.box(.06,.55,1.28,-1.38,1.2,0,4868638),e.cyl(.08,.06,8,1.4,.8,0,0xfff3c0,`x`),e.cyl(.07,.5,6,-1.45,.4,.4,6975093,`x`),e.box(.04,.12,.3,-1.3,.62,-.3,3804172),e.tail.push([-1.47,.7,.45],[-1.47,.7,-.45]),e.head.push([1.42,.82,0]),e.wheel(1.05,.26,0,.26,.12).wheel(-.85,.26,.62,.26,.14).wheel(-.85,.26,-.62,.26,.14),e}function Fm(e){let t=new Em;t.box(1.6,.72,.62,3.2,1,0,0,!0),t.box(.45,.35,.7,4.05,.9,0,1908e3),t.box(.55,.9,.72,2.2,1.12,0,0,!0),t.box(.8,.12,.5,1.45,1.05,0,2763310).box(.5,.4,.5,1.2,1.3,0,2763310),t.box(.9,.5,.7,2.35,.55,0,2763310),t.cyl(.05,.9,6,3.75,1.8,.2,6975093),t.cyl(.18,.04,8,2,1.78,0,2763310,`y`);for(let e of[-1,1])t.box(1.3,.1,.5,1.45,1.5,e*.9,0,!0),t.cyl(.07,.35,6,2,1.4,e*.3,wm,`x`),t.box(.2,.2,.26,4.02,1,e*.2,0xfff3c0),t.wheel(3.9,.38,e*.66,.38,.22).wheel(1.45,.76,e*.92,.76,.38);t.box(2.4,.1,.12,-.2,.55,0,2763310),t.box(4.7,.14,2,-2.6,.98,0,8018486),t.box(4.7,.55,.08,-2.6,1.33,1,3039144).box(4.7,.55,.08,-2.6,1.33,-1,3039144),t.box(.08,.55,2,-4.95,1.33,0,3039144).box(.08,.55,2,-.28,1.33,0,3039144),t.box(4.7,.04,.1,-2.6,1.28,1.01,0xffd23f).box(4.7,.04,.1,-2.6,1.28,-1.01,0xffd23f),t.box(1,.1,2.3,-3.3,.82,0,2763310);for(let e of[-1,1])t.wheel(-3.3,.5,e*1.05,.5,.3);if(e){let e=[8234546,0xc8b83e,9679162,0xb7a73a];for(let n=0;n<4;n++)for(let r=0;r<4;r++){let i=-.7+n*.47,a=1.55+r*.28-(n===0||n===3?.14:0);t.cyl(.11,5.9,5,-2.55-r*.15,a,i,e[(n+r)%4],`x`)}t.cyl(.05,2.3,5,-2.6,2.28,0,3811866,`z`).cyl(.05,2.3,5,-4,2.2,0,3811866,`z`).cyl(.05,2.3,5,-1.2,2.2,0,3811866,`z`)}else t.box(4.4,1.1,2.1,-2.6,1.8,0,0xd9b44a).box(3.8,.6,1.9,-2.6,2.6,0,0xcaa23c).box(2.6,.4,1.5,-2.6,3,0,0xe0c25a),t.box(4.5,.05,.1,-2.6,2.1,1.07,6965802).box(4.5,.05,.1,-2.6,2.1,-1.07,6965802);return t.tail.push([-4.97,1.1,.8],[-4.97,1.1,-.8]),t.head.push([4.12,1,.2],[4.12,1,-.2]),t.shift(.35)}function Im(){let e=new Em,t=0xe8731a,n=0xf4f0e6;e.box(11,.8,2.5,0,.9,0,t),e.box(11,1,2.46,0,1.8,0,n),e.box(10.2,.62,2.53,0,1.78,0,Cm);for(let t=-4;t<=4;t++)e.box(.1,.66,2.55,t*1.15+.2,1.78,0,n);e.box(11.02,.1,2.52,0,2.34,0,t),e.box(10.8,.06,2.3,0,2.38,0,n),e.box(.06,.95,2.2,5.51,1.62,0,Cm),e.box(.08,.1,2.4,5.52,2.12,0,t),e.box(.3,.3,2.54,5.4,.52,0,wm).box(.3,.3,2.54,-5.4,.52,0,wm),e.box(.06,.4,1,5.52,.9,0,2763310),e.box(.06,.5,.9,-5.51,1.3,0,3422013);for(let t of[-1,1])e.box(9.4,.06,.05,-.2,2.78,t*1.05,wm);for(let t of[-4,-1.6,.8,3])for(let n of[-1,1])e.box(.05,.4,.05,t,2.58,n*1.05,wm);e.box(2.2,.55,1.5,-3.2,2.68,0,9071423).box(1.3,.6,1.3,-.6,2.7,.2,3104158).box(1.6,.45,1.4,1.4,2.62,-.1,0xb23a2c).box(.8,.5,.9,2.9,2.65,.1,7244618),e.cyl(.35,1,8,-1.6,2.7,-.55,4025e3,`z`),e.prof([[-5.2,2.42],[-5.5,2.42],[-5.5,3.1],[-5.45,3.1]],.05,wm),e.decal(0,6.2,.97,0,.88,1.27,`z`).decal(0,6.2,.97,0,.88,-1.27,`-z`),e.decal(0,1.9,.3,-5.52,.86,0,`-x`),e.decal(1,1.9,.3,5.54,2.2,0,`x`);for(let t of[-1,1])e.cyl(.13,.06,8,5.53,.86,t*.95,0xfff3c0,`x`),e.box(.06,.12,.3,-5.51,.95,+t,3804172),e.tail.push([-5.53,.95,+t]),e.head.push([5.54,.86,t*.95]),e.wheel(3.2,.5,t*1.15,.5,.3).wheel(-3,.5,t*1.15,.5,.3).wheel(-3,.5,t*.8,.5,.26);return e}function Lm(){let e=new Em,t=2.4;e.box(8.6,.3,1.1,0,.62,0,2368552),e.box(1.35,2.2,t*.95,3.5999999999999996,2,0,0,!0),e.box(.05,.85,2.05,4.27,2.45,0,Cm),e.box(.45,.07,2.2,4.3999999999999995,3,0,0xd0342c,!1,-.2);for(let t=0;t<9;t++)e.box(.05,.28,.05,4.52,2.8,-.9+t*.225,0xffd23f);e.box(.12,.7,2.2,4.1,3.45,0,0xd0342c).box(.14,.5,2,4.109999999999999,3.45,0,0xffd23f),e.decal(3,1.85,.33,4.1899999999999995,3.47,0,`x`);for(let t=0;t<5;t++)e.box(.12,.1,.12,4,3.85,-.7+t*.35,0xffb020);e.box(.22,.28,2.52,4.359999999999999,.6,0,Tm),e.box(.06,.4,1,4.319999999999999,1.2,0,2763310);for(let t of[-1,1])e.box(.35,.65,.07,3.9,2.2,t*1.3,wm),e.box(.08,.1,.2,3.9,1.6,t*1.2,1710618),e.box(.1,.16,.34,4.319999999999999,1.15,t*.82,0xfff3c0),e.head.push([4.35,1.15,t*.82]),e.wheel(3.4,.52,t*1.05,.52,.32).wheel(-2.3,.52,t*1.05,.52,.32).wheel(-3.4,.52,t*1.05,.52,.32),e.box(.06,.55,.5,-4,.6,t*.95,wm),e.box(.04,.12,.34,-4,.3,t*.95,0xd0342c),e.box(.06,.14,.22,-4.32,1.45,t*1.05,3804172),e.tail.push([-4.34,1.45,t*1.05]);e.box(7.2,.14,t,-.5,1.15,0,8018486),e.box(7.2,.8,.07,-.5,1.65,t/2,0xd0342c).box(7.2,.14,.09,-.5,1.95,t/2,0xffd23f).box(7.2,.8,.07,-.5,1.65,-1.2,0xd0342c).box(7.2,.14,.09,-.5,1.95,-1.2,0xffd23f),e.box(.08,.8,t,-4.12,1.65,0,0xd0342c),e.box(.9,.18,.06,-2.4,1.32,1.24,0xffd23f).box(.9,.18,.06,-2.4,1.32,-1.24,0xffd23f),e.prof([[-3.8,1.95],[2.9,1.95],[2.9,2.5],[2.5,2.95],[-3.4,2.95],[-3.8,2.5]],t*.96,0,!0);for(let t of[-3,-1.5,0,1.5,2.7])e.box(.05,1,2.372,t,2.45,0,2826520);return e.decal(2,1.9,.3,-4.17,1.67,0,`-x`),e.decal(5,2.9,.45,-.8,1.65,1.25,`z`).decal(5,2.9,.45,.8,1.65,-1.25,`-z`),e}function Rm(e){let t=new Em;t.box(.5,.22,.28,.3,.92,0,0,!0),t.box(.45,.32,.3,0,.58,0,2763310),t.box(.85,.1,.3,-.38,.82,0,1710618),t.box(.06,.75,.06,.66,.66,0,9080468,!1,.28),t.box(.06,.06,.62,.55,1.1,0,wm),t.cyl(.09,.08,8,.72,.98,0,0xfff3c0,`x`),t.box(.6,.06,.06,-.55,.45,.17,9080468,!1,.1),t.box(.45,.14,.34,-.9,.95,0,2763310);let n=(e,n,r,i,a,o=!1)=>{t.box(.3*r,.55*r,.42*r,e,n+.32*r,0,i),t.box(.46*r,.14*r,.14*r,e+.25*r,n-.02*r,.2*r,2765648).box(.46*r,.14*r,.14*r,e+.25*r,n-.02*r,-.2*r,2765648),t.ball(.13*r,e+.02,n+.78*r,0,0xb07a50),t.ball(.16*r,e+0,n+.86*r,0,a,1,o?1.05:.8,1.05)};return n(.12,.9,1,0xf2f2ee,0xe8731a),n(-.62,.88,1,3829413,1908e3),e&&n(.46,.84,.62,0xd0342c,0xf2c230,!0),t.box(.06,.1,.12,-1,.86,0,3804172),t.tail.push([-1.02,.88,0]),t.head.push([.78,.98,0]),t.wheel(.72,.33,0,.33,.1).wheel(-.72,.33,0,.33,.12),t}var zm=56,Bm=56,Vm={hatch:Om,sedan:km,suv:Am,pickup:Mm,van:jm,tempo:Nm,auto:Pm,tractor:()=>Fm(!1),tractorCane:()=>Fm(!0),bus:Im,bike2:()=>Rm(!1),bike3:()=>Rm(!0),truck:Lm},Hm=e=>e.kind===`tractor`?Kd(e)?`tractorCane`:`tractor`:e.kind===`bike`?qd(e)?`bike3`:`bike2`:e.kind,Um=new Set([`bus`,`truck`,`auto`,`tractor`,`tractorCane`,`bike2`,`bike3`]),Wm=class{group=new Zn;kinds=new Map;wheelMesh;tailMesh;headMesh;shadows;prevV=new Map;d=new Xn;m=new Cn;tm=new Cn;lm=new Cn;col=new G;q=new Qt;qz=new W(0,0,1);v3=new W;seen=new Set;constructor(){let e=new ko({vertexColors:!0,map:bm()}),t=new ko({vertexColors:!0});for(let n of Object.keys(Vm)){let r=Vm[n](),{paint:i,det:a}=r.build(),o=(e,t)=>{if(!e)return null;let n=new Fi(e,t,zm);return n.frustumCulled=!1,n.count=0,n.visible=!1,this.group.add(n),n};this.kinds.set(n,{paint:o(i,t),det:o(a,e),n:0,wheels:r.wheels,tail:r.tail,head:r.head,spec:r})}let n=new Em;n.cyl(1,1,14,0,0,0,1776413,`z`).cyl(.58,1.04,10,0,0,0,0xb9bdc4,`z`).box(1.1,.16,1.07,0,0,0,5922406).box(.16,1.1,1.07,0,0,0,5922406),this.wheelMesh=new Fi(dd(n.det,!1),e,336);let r=new qi(.09,.14,.26);this.tailMesh=new Fi(r,new fi({color:0xffffff}),168),this.headMesh=new Fi(new qi(.09,.18,.3),new fi({color:0xffffff}),112),this.shadows=new Fi(new mo(1,1).rotateX(-Math.PI/2),new fi({color:0,transparent:!0,opacity:.22,depthWrite:!1}),Bm);for(let e of[this.wheelMesh,this.tailMesh,this.headMesh,this.shadows])e.frustumCulled=!1,e.count=0,this.group.add(e)}update(e,t,n){for(let e of this.kinds.values())e.n=0;let r=0,i=0,a=0,o=0,s=this.d,c=this.m;s.rotation.order=`YXZ`,this.seen.clear();for(let l of e){if(o>=Bm)break;let e=Hm(l),u=this.kinds.get(e);if(!u||u.n>=zm)continue;this.seen.add(l.id);let d=this.prevV.get(l.id)??{v:l.v,brake:0};d.brake=(t>0?(l.v-d.v)/t:0)<-.8||l.v<1.5&&l.spin<=0?.35:Math.max(0,d.brake-t),d.v=l.v,this.prevV.set(l.id,d);let f=Math.sin(n*1.7+l.id*1.3),p=l.kind===`bike`||l.kind===`auto`,m=Math.min(1,l.v/5),h=p?f*.12*m:0,g=l.spin>0,_=g?Math.abs(Math.sin(l.spin*5))*1.2:0,v=g?Math.sin(l.spin*4)*.3:l.kind===`bike`?f*.1*m:0;s.position.set(l.x,_,-(l.y+h*l.dir)),s.rotation.set(v,l.th+(p?Math.cos(n*1.7+l.id*1.3)*.03*m:0),0),s.scale.set(1,1,1),s.updateMatrix(),c.copy(s.matrix),u.paint?.setMatrixAt(u.n,c),u.det?.setMatrixAt(u.n,c),u.paint&&u.paint.setColorAt(u.n,this.col.setHex(l.color)),u.n++;let y=l.x*l.dir;for(let e of u.wheels){if(r>=336)break;this.q.setFromAxisAngle(this.qz,-y/e.r),this.lm.compose(this.v3.set(e.x,e.y,e.z),this.q,this.d.scale.set(e.r,e.r,e.w)),this.wheelMesh.setMatrixAt(r++,this.tm.copy(c).multiply(this.lm))}let b=d.brake>0;for(let[e,t,n]of u.tail){if(i>=168)break;this.lm.makeTranslation(e,t,n),this.tailMesh.setMatrixAt(i,this.tm.copy(c).multiply(this.lm)),this.tailMesh.setColorAt(i++,this.col.setHex(b?0xff3a22:7999504))}if(Um.has(e)){let e=l.honk>0&&Math.floor(n*8)%2==0;for(let[t,n,r]of u.head){if(a>=112)break;this.lm.makeTranslation(t,n,r),this.headMesh.setMatrixAt(a,this.tm.copy(c).multiply(this.lm)),this.headMesh.setColorAt(a++,this.col.setHex(e?0xffffff:0xffe9a0))}}s.position.set(l.x,.07,-l.y),s.rotation.set(0,l.th,0),s.scale.set(l.len+.2,1,l.wid+.3),s.updateMatrix(),this.shadows.setMatrixAt(o++,s.matrix)}s.scale.set(1,1,1);for(let e of this.prevV.keys())this.seen.has(e)||this.prevV.delete(e);for(let e of this.kinds.values())for(let t of[e.paint,e.det])t&&(t.count=e.n,t.visible=e.n>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0));for(let[e,t]of[[this.wheelMesh,r],[this.tailMesh,i],[this.headMesh,a],[this.shadows,o]])e.count=t,e.visible=t>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};function Gm(e){let t=new Em,n=0xf3efe4,r=0xe2d9c4,i=0xd6a596,a=0xcfc3a0,o=3024932,s=e?.58:.98;t.ball(1,0,s,0,n,.86,.38,.34),t.ball(1,-.5,s+.02,0,n,.46,.34,.33),t.ball(1,.42,s+.08,0,r,.42,.4,.33),t.ball(1,.45,s+.4,0,r,.26,.24,.2),t.limb(.6,s+.12,0,1.12,s+.1,0,.21,.15,n),t.ball(1,.78,s-.22,0,r,.34,.24,.15),t.limb(1.05,s+.14,0,1.5,s-.1,0,.19,.1,n),t.ball(1,1.53,s-.12,0,i,.13,.11,.12),t.ball(1,1.22,s+.1,.11,2761760,.025,.025,.025).ball(1,1.22,s+.1,-.11,2761760,.025,.025,.025);for(let e of[-1,1])t.limb(1.1,s+.18,e*.1,1,s+.2,e*.34,.05,.035,r),t.limb(1.04,s+.26,e*.08,1.02,s+.38,e*.3,.05,.04,a).limb(1.02,s+.38,e*.3,1.1,s+.62,e*.3,.04,.025,a).limb(1.1,s+.62,e*.3,1.2,s+.74,e*.2,.025,.008,a);if(t.limb(-.82,s+.1,0,-.95,s-.3,0,.035,.022,n).ball(1,-.96,s-.42,0,4864556,.06,.13,.06),e)for(let e of[.26,-.26])t.limb(.45,s-.2,e,.95,.14,e*1.15,.08,.05,n).box(.1,.07,.1,1,.07,e*1.15,o),t.limb(-.5,s-.1,e,-.1,.12,e*1.25,.11,.06,n);else{for(let[e,r]of[[.5,.17],[.5,-.17],[-.55,.17],[-.55,-.17]]){let i=e<0;t.limb(e,s-.1,r,e+(i?.04:0),.4,r,.1,.06,n),t.limb(e+(i?.04:0),.4,r,e,.07,r,.055,.04,n),t.box(.1,.07,.1,e+.01,.035,r,o)}t.ball(1,-.25,s-.3,0,i,.1,.07,.09)}return t}function Km(){let e=new Em,t=3816004,n=5592412,r=6972760,i=.95;e.ball(1,0,i,0,t,.95,.44,.4),e.ball(1,.5,1,0,t,.45,.46,.4),e.ball(1,-.55,i,0,t,.42,.38,.36),e.limb(.7,1,0,1.2,.83,0,.26,.2,t),e.limb(1.12,.87,0,1.55,.57,0,.2,.15,t),e.ball(1,1.58,.5499999999999999,0,n,.16,.13,.16),e.ball(1,1.28,.8099999999999999,.15,1118481,.03,.03,.03).ball(1,1.28,.8099999999999999,-.15,1118481,.03,.03,.03);for(let n of[-1,1])e.limb(1.2,.9299999999999999,n*.12,1.1,1.03,n*.4,.09,.075,r),e.limb(1.1,1.03,n*.4,.74,1.0899999999999999,n*.66,.075,.05,r),e.limb(.74,1.0899999999999999,n*.66,.5,1.29,n*.56,.05,.012,r),e.limb(1.18,.8899999999999999,n*.14,1.04,.85,n*.42,.06,.035,t);e.limb(-.88,1.03,0,-1,.5499999999999999,0,.04,.025,t).ball(1,-1.01,.44999999999999996,0,1381653,.06,.12,.06);for(let[r,i]of[[.55,.19],[.55,-.19],[-.6,.19],[-.6,-.19]])e.limb(r,.7999999999999999,i,r,.3,i,.13,.09,t).limb(r,.3,i,r,.07,i,.09,.07,n).box(.14,.07,.14,r,.035,i,1710618);return e}function qm(){let e=new Em,t=0xece4cf,n=0xa8704a,r=0xe8731a,i=0xf4f0e4;return e.limb(.02,.85,.1,.04,.04,.12,.09,.06,i).limb(.02,.85,-.1,-.06,.04,-.1,.09,.06,i),e.box(.12,.05,.1,.1,.025,.12,3811870).box(.12,.05,.1,0,.025,-.1,3811870),e.limb(0,.82,0,0,1.4,0,.2,.2,t),e.box(.3,.07,.5,0,1.38,0,9086408),e.limb(0,1.36,.22,.28,1.12,.3,.06,.05,t).ball(1,.3,1.1,.3,n,.05,.05,.05),e.limb(0,1.36,-.22,.02,1,-.26,.06,.05,t).ball(1,.02,.97,-.26,n,.05,.05,.05),e.limb(.35,0,.3,.2,1.8,.3,.03,.03,6965802),e.cyl(.07,.1,6,0,1.5,0,n),e.ball(.13,0,1.64,0,n),e.ball(1,0,1.8,0,r,.23,.16,.23).ball(1,0,1.72,0,0xc4560a,.25,.05,.25).ball(1,0,1.9,0,0xf0a030,.12,.07,.12),e.limb(.04,1.8,0,-.2,1.6,0,.05,.03,r),e}var Jm=12,Ym=class{group=new Zn;cowStand;cowSit;buffalo;herder;d=new Xn;col=new G;constructor(){let e=new ko({vertexColors:!0,map:bm()}),t=t=>{let n=new Fi(t.build().det,e,Jm);return n.frustumCulled=!1,n.count=0,n.visible=!1,this.group.add(n),n};this.cowStand=t(Gm(!1)),this.cowSit=t(Gm(!0)),this.buffalo=t(Km()),this.herder=t(qm())}update(e,t){let n=this.d,r=0,i=0,a=0,o=0;for(let s of e){if(!s.active)continue;let e=s.state===1||s.state===3,c=e?Math.abs(Math.sin(t*5+s.x))*.07:0,l=e?Math.sin(t*5+s.x)*.04:Math.sin(t*1.2+s.x)*.012;if(Ud(s)){for(let e=-1;e<=1&&!(a>=Jm);e++)n.position.set(s.x+(e===0?.25:-.1*e),c*(1+e*.3),-(s.y+e*1.85)),n.rotation.set(0,Math.PI/2,l),n.scale.setScalar(e===0?.92:.84),n.updateMatrix(),this.buffalo.setMatrixAt(a++,n.matrix);o<Jm&&(n.position.set(s.x-1.1,e?c*.6:0,-(s.y-3.4)),n.rotation.set(0,Math.PI/2,0),n.scale.setScalar(1),n.updateMatrix(),this.herder.setMatrixAt(o++,n.matrix));continue}let u=s.state===2&&Gd(s);n.position.set(s.x,c,-s.y),n.rotation.set(0,Math.PI/2,l),n.scale.setScalar(s.bump>0?1.06:1),n.updateMatrix(),this.col.setHex(Wd(s)===1?0xd8c8a8:0xffffff),u&&r<Jm?(this.cowSit.setMatrixAt(r,n.matrix),this.cowSit.setColorAt(r++,this.col)):!u&&i<Jm&&(this.cowStand.setMatrixAt(i,n.matrix),this.cowStand.setColorAt(i++,this.col))}for(let[e,t]of[[this.cowSit,r],[this.cowStand,i],[this.buffalo,a],[this.herder,o]])e.count=t,e.visible=t>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};function Xm(){let e=new Em,t=1.7,n=0xf4f4ee;e.box(3.9,.56,t,0,.78,0,n).box(1.25,.3,1.5999999999999999,1.3,1.2,0,n),e.box(3.92,.26,1.72,0,.84,0,1986472),e.box(.06,.34,1,1.96,1.02,0,2500138);for(let t of[-.35,-.2,-.05,.1,.25])e.box(.03,.3,.05,1.98,1.02,t*1.6,0xd2d6dc);e.box(.12,.12,1.78,2.03,.55,0,2500138),e.box(.06,.55,.06,2.05,.8,.4,2500138).box(.06,.55,.06,2.05,.8,-.4,2500138);for(let t of[-1,1])e.cyl(.13,.08,10,1.9,1.12,t*.6,0xfff3c0,`x`),e.cyl(.4,.06,4,1.75,.48,t*.8,2763306,`x`);e.box(.05,.6,1.5999999999999999,.55,1.62,0,Cm,!1,.18),e.box(.07,.07,t,.5,1.93,0,2500138,!1,.18);for(let n of[-1,1])e.box(.06,.65,.06,.6,1.6,n*(t/2-.02),2500138,!1,.18);e.prof([[.2,1.95],[-1.9,1.9],[-1.95,1.2],[.2,1.2]],1.64,0xe4dcc3),e.box(.06,.7,1.64,-1.97,1.55,0,0xd2c9ae),e.box(.4,.4,.55,-.1,1.12,.4,2763310).box(.4,.4,.55,-.1,1.12,-.4,2763310).box(1,.3,1.5,-1.2,1.05,0,2763310),e.cyl(.38,.22,10,-2.1,1,0,1776413,`x`),e.box(.22,.1,1.3,.5,2.03,0,2500138).box(.16,.07,.5,.5,2.1,.33,5902352).box(.16,.07,.5,.5,2.1,-.33,1056858),e.decal(4,1.85,.29,.05,.85,.88,`z`).decal(4,1.85,.29,.05,.85,-.88,`-z`),e.decal(4,.9,.14,1.97,1.2,0,`x`);for(let n of[-1,1])for(let r of[1.2,-1.2])e.cyl(.36,.24,12,r,.36,n*(t/2-.05),1776413,`z`),e.cyl(.2,.26,8,r,.36,n*(t/2-.05),0xb9bdc4,`z`);return e}var Zm=class{group=new Zn;red=[];blue=[];constructor(e){let t=Xm().build().det,n=new ko({vertexColors:!0,map:bm()}),r=new fi({color:0xff2a2a}),i=new fi({color:3828735}),a=new qi(.18,.09,.52);for(let o of e){let e=new Zn;e.add(new K(t,n));let s=new K(a,r);s.position.set(.5,2.11,.33);let c=new K(a,i);c.position.set(.5,2.11,-.33),e.add(s,c),this.red.push(s),this.blue.push(c),e.position.set(o.x,0,-o.y),e.rotation.y=Math.PI,this.group.add(e)}}update(e){let t=Math.floor(e*5)%2==0;for(let e of this.red)e.visible=t;for(let e of this.blue)e.visible=!t}},Qm=(e,t=1,n=1)=>{let r=new Ui(e);return r.colorSpace=Ct,r.anisotropy=4,(t!==1||n!==1)&&(r.wrapS=r.wrapT=oe,r.repeat.set(t,n)),r};function $m(){let[e,t]=Bp(256,256);t.fillStyle=`#8f1d22`,t.fillRect(0,0,256,256);for(let e=0;e<1400;e++)t.fillStyle=`rgba(${e%2?`255,230,200`:`40,0,0`},0.06)`,t.fillRect(Math.random()*256,Math.random()*256,2,1);let n=(e,n,r,i)=>{t.fillStyle=i,t.beginPath(),t.moveTo(e,n-r),t.lineTo(e+r,n),t.lineTo(e,n+r),t.lineTo(e-r,n),t.closePath(),t.fill()};for(let e=0;e<4;e++){let t=32+e*64;for(let e=32;e<256;e+=64)n(e,t,26,`#f2b632`),n(e,t,17,`#1e8a4a`),n(e,t,9,`#fff2c4`),n(e,t,3,`#d8232a`),n(e+32,t+32,10,`#f2b632`),n(e+32,t+32,4,`#1c4fb8`)}t.strokeStyle=`#f2b632`,t.lineWidth=3;for(let e of[0,128])t.beginPath(),t.moveTo(0,e+1),t.lineTo(256,e+1),t.stroke();return Qm(e,22,2.5)}function eh(){let[e,t]=Bp(512,64);t.fillStyle=`#7a4222`,t.fillRect(0,0,512,64);for(let e=0;e<46;e++){t.strokeStyle=e%3?`rgba(40,16,6,0.35)`:`rgba(230,160,90,0.25)`,t.lineWidth=1+e%4*.5,t.beginPath();let n=Math.random()*64;t.moveTo(0,n);for(let r=0;r<=512;r+=64)t.lineTo(r,n+Math.sin(r*.02+e)*3);t.stroke()}return t.fillStyle=`#f2b632`,t.fillRect(0,0,512,5),t.fillRect(0,59,512,5),Qm(e,3,1)}function th(){let[e,t]=Bp(512,96),n=[`#e63946`,`#ffd23f`,`#2ec4b6`,`#ff7f11`,`#7bd957`,`#ffffff`];t.fillStyle=`#a4161a`,t.fillRect(0,0,512,14);for(let e=0;e<512;e+=16)t.fillStyle=`#f2b632`,t.fillRect(e,0,8,14);for(let e=0;e<32;e++){let r=8+e*16,i=n[e%n.length],a=54+e%2*22;t.fillStyle=i,t.fillRect(r-2,14,4,a-10),t.beginPath(),t.ellipse(r,14+a-4,7,10,0,0,7),t.fill(),t.fillStyle=`#ffffff`,t.beginPath(),t.arc(r,14+a+8,3.5,0,7),t.fill()}let r=Qm(e,14,1);return r.wrapT=I,r}function nh(){let[e,t]=Bp(384,256),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`#ff9e3d`),n.addColorStop(1,`#ffd98a`),t.fillStyle=n,t.fillRect(0,0,384,256),t.fillStyle=`#ffe9a8`,t.beginPath(),t.arc(192,120,70,0,7),t.fill();let r=(e,n,r)=>{t.fillStyle=`#1e8a4a`,t.beginPath(),t.ellipse(e,n,30*r,52*r,0,0,7),t.fill(),t.fillStyle=`#2a7bd6`,t.beginPath(),t.ellipse(e,n-6*r,20*r,32*r,0,0,7),t.fill(),t.fillStyle=`#f2b632`,t.beginPath(),t.ellipse(e,n-8*r,11*r,17*r,0,0,7),t.fill(),t.fillStyle=`#1b1b4a`,t.beginPath(),t.ellipse(e,n-8*r,5*r,9*r,0,0,7),t.fill()};r(192,100,1.4),r(104,124,1),r(280,124,1);for(let e=0;e<9;e++){let n=20+e*43;t.fillStyle=e%2?`#ff8c00`:`#ffc400`,t.beginPath(),t.arc(n,196,17,0,7),t.fill(),t.fillStyle=`#c05800`,t.beginPath(),t.arc(n,196,6,0,7),t.fill()}return t.fillStyle=`rgba(120,20,20,0.88)`,t.fillRect(0,205,384,51),t.fillStyle=`#ffe27a`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`900 40px "Trebuchet MS", Arial, sans-serif`,t.fillText(`RABB RAKHA`,192,232),Qm(e)}function rh(){let[e,t]=Bp(900,240);t.fillStyle=`#1a1512`,t.beginPath(),t.roundRect(0,0,900,240,24),t.fill();let n=(e,n,r,i,a)=>{t.fillStyle=`#dfe3e8`,t.beginPath(),t.arc(e,120,108,0,7),t.fill(),t.fillStyle=`#0e1114`,t.beginPath(),t.arc(e,120,96,0,7),t.fill();for(let n=0;n<=r;n+=i){let i=Math.PI*.75+n/r*Math.PI*1.5;t.strokeStyle=n>r*.8?`#ff4a3a`:`#f4f0e0`,t.lineWidth=4,t.beginPath(),t.moveTo(e+Math.cos(i)*74,120+Math.sin(i)*74),t.lineTo(e+Math.cos(i)*90,120+Math.sin(i)*90),t.stroke(),t.fillStyle=`#f4f0e0`,t.font=`700 17px Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,(r>10||n%2==0)&&t.fillText(String(r>10?n:n===0?`E`:n===r?`F`:``),e+Math.cos(i)*58,120+Math.sin(i)*58)}t.fillStyle=`#ffb000`,t.font=`800 20px Arial, sans-serif`,t.fillText(n,e,164),t.fillStyle=`#9aa0a8`,t.font=`700 14px Arial, sans-serif`,t.fillText(a,e,186)};return n(225,`SPEED`,120,20,`km/h`),n(675,`FUEL`,2,1,``),t.fillStyle=`#ffb000`,t.beginPath(),t.arc(450,70,10,0,7),t.fill(),t.fillStyle=`#3ad06a`,t.beginPath(),t.arc(450,120,10,0,7),t.fill(),t.fillStyle=`#e63946`,t.beginPath(),t.arc(450,170,10,0,7),t.fill(),Qm(e)}function ih(){let e=new Zn,t=t=>(t.frustumCulled=!1,e.add(t),t),n=(e,t={})=>new fi({color:e,...t});t(new K(new mo(7,.9).rotateX(-Math.PI/2),n(0xffffff,{map:$m()}))).position.set(0,-.57,-.95),t(new K(new qi(7,.12,.07),n(0xffffff,{map:eh()}))).position.set(0,-.52,-1.4),t(new K(new mo(7,.07).rotateX(-Math.PI/2),n(0xf2b632))).position.set(0,-.459,-1.4);let r=2757646;t(new K(new qi(8,.17,.3),n(r))).position.set(0,.58,-1);let i=t(new K(new qi(.09,1.4,.1),n(r)));i.position.set(-1,0,-1),i.rotation.z=.12;let a=t(new K(new qi(.09,1.4,.1),n(r)));a.position.set(1,0,-1),a.rotation.z=-.12;let o=n(0xffffff,{map:(()=>{let[e,t]=Bp(32,64);return t.fillStyle=`#dfe3e8`,t.fillRect(0,0,32,64),t.fillStyle=`#9fb8c6`,t.fillRect(4,4,24,56),Qm(e)})()}),s=t(new K(new qi(.1,.26,.03),o));s.position.set(-.9,.05,-.99);let c=t(new K(new qi(.1,.26,.03),o));c.position.set(.9,.05,-.99);let l=t(new K(new mo(8,.1),n(0xffffff,{map:th(),transparent:!0,alphaTest:.3,side:2})));l.position.set(0,.45,-.99);let u=new Zn;u.position.set(-.78,-.36,-1.38),u.rotation.x=-.12,e.add(u);let d=t(new K(new qi(.42,.3,.02),n(0xf2b632)));u.add(d);let f=t(new K(new mo(.38,.253),n(0xffffff,{map:nh()})));f.position.z=.012,u.add(f);let p=new Zn;p.position.set(-.62,.52,-.97),e.add(p);let m=t(new K(new Ji(.003,.003,.2,4),n(2236962)));m.position.y=-.1,p.add(m);let h=t(new K(new go(.022,8,6).scale(1,.85,1),n(0xe3dd3a)));h.position.y=-.09,p.add(h);let g=new Yi(.011,.07,5).rotateX(Math.PI);for(let[e,r]of[[-.016,-.17],[.014,-.19],[0,-.2]]){let i=t(new K(g,n(2072890)));i.position.set(e,r,0),p.add(i)}let _=t(new K(new go(.019,8,6).scale(1,.85,1),n(0xe3dd3a)));_.position.y=-.125,p.add(_);let v=new Zn;v.position.set(0,-.4,-1.3),v.rotation.x=-.45,e.add(v);let y=t(new K(new mo(.9,.24),n(0xffffff,{map:rh(),transparent:!0})));v.add(y);let b=new Zn;b.position.set(-.225,0,.003),v.add(b);let x=t(new K(new qi(.007,.085,.002).translate(0,.04,0),n(0xff4a3a)));b.add(x);let S=new Zn;S.position.set(.225,0,.003),S.rotation.z=-Math.PI*.3,v.add(S),S.add(t(new K(new qi(.007,.085,.002).translate(0,.04,0),n(0xffb000))));let C=new Zn;C.position.set(0,-.5,-.9),C.rotation.x=-.8,e.add(C);let w=t(new K(new _o(.185,.026,6,20),n(0xd8302a)));C.add(w);let T=t(new K(new _o(.185,.007,4,20).translate(0,0,.026),n(0xeef1f4)));C.add(T);let E=t(new K(new _o(.16,.006,4,20),n(0xeef1f4)));C.add(E);let D=t(new K(new Ji(.045,.05,.03,10).rotateX(Math.PI/2),n(0xdfe3e8)));C.add(D);let O=t(new K(new Ji(.022,.022,.034,8).rotateX(Math.PI/2),n(0xf2b632)));C.add(O);let k=t(new K(new qi(.36,.022,.012),n(0xdfe3e8)));C.add(k);let A=t(new K(new qi(.022,.17,.012).translate(0,-.085,0),n(0xdfe3e8)));return C.add(A),e.visible=!1,{group:e,update(e,t,n,r){let o=e*.93;i.position.x=-o,a.position.x=o,s.position.x=-o*.86,c.position.x=o*.86,C.rotation.z=-n*1.3,b.rotation.z=Math.PI*.75-Math.min(120,t)/120*Math.PI*1.5,p.rotation.z=Math.sin(r*2.4)*.12,p.rotation.x=Math.cos(r*1.9)*.05,l.position.x=Math.sin(r*2.1)*.01}}}var ah=120,oh=class{canvas;renderer;scene=new or;camera=new ds(62,1,1.2,1700);look={paint:`pindan`,acc:[],horn:`air`};truck;prevV=0;indHeld=0;world;cones;fleet=new Wm;fauna=new Ym;patrol=new Zm(od);arrow;slot;chev;blob;blob2;confetti;debris;parts=[];shake=0;camPos=new W;camYaw=0;camInit=!1;camLook=new W;camModes=4;motion=new Lp;camVel=new W;camYawV=0;camFov=60;cabDash;dash;camMode=0;revBlend=0;garage=!1;orbit=0;garageZoom=1;spin=0;bayMats=[];low;atmos;dummy=new Xn;tmpColor=new G;lookCache=``;constructor(e,t=!1){this.canvas=e,this.low=t,this.renderer=new Uu({canvas:e,antialias:!t,powerPreference:`high-performance`,preserveDrawingBuffer:!1});let n=this.renderer.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);r&&/swiftshader|llvmpipe|software/i.test(String(n.getParameter(r.UNMASKED_RENDERER_WEBGL)))&&(t=!0,this.low=!0),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:1.5)),this.atmos=new Bd(this.renderer,this.scene,t),this.world=Op(t),this.scene.add(this.world),this.world.traverse(e=>{e.name.startsWith(`bay-`)&&this.bayMats.push(e.material)}),this.scene.add(this.fleet.group,this.fauna.group,this.patrol.group);let i=new pd;i.cyl(.05,.6,8,0,.3,0,0xff6a1a,`y`,.22).box(.5,.05,.5,0,.025,0,3355443).cyl(.16,.1,8,0,.35,0,0xffffff,`y`,.18),this.cones=new Fi(i.geometry(),new ko({vertexColors:!0}),ah),this.cones.frustumCulled=!1,this.scene.add(this.cones);let a=new pd;a.box(2.4,.3,.7,-1.2,0,0,0xffd23f).box(.01,.3,.01,0,0,0,0xffd23f);let o=new Yi(1.1,1.8,3);o.rotateZ(-Math.PI/2),o.rotateX(0),this.arrow=new K(a.geometry(),md(0xffd23f,{fog:!1}));let s=new K(o,md(0xffd23f,{fog:!1}));s.position.x=.9,s.scale.set(1,.25,1.3),this.arrow.add(s),this.arrow.renderOrder=5,this.arrow.visible=!1,this.scene.add(this.arrow);let c=new fi({color:0xffe14a,transparent:!0,opacity:.55,depthWrite:!1,blending:2,fog:!1});this.slot=new K(new mo(3.6,2.6).rotateX(-Math.PI/2),c);let l=new K(new ho(.9,1.15,28).rotateX(-Math.PI/2),new fi({color:0xffffff,transparent:!0,opacity:.9,depthWrite:!1,fog:!1}));l.position.y=.02,this.slot.add(l),this.slot.renderOrder=4,this.slot.visible=!1,this.scene.add(this.slot),this.chev=new K(new Yi(1.1,1.8,4).rotateX(Math.PI),md(0xffd23f,{fog:!1})),this.chev.renderOrder=5,this.chev.visible=!1,this.scene.add(this.chev),this.blob=new K(new mo(1,1).rotateX(-Math.PI/2),new fi({color:0,transparent:!0,opacity:.3,depthWrite:!1})),this.blob2=this.blob.clone(),this.scene.add(this.blob,this.blob2),this.buildDash(),this.scene.add(this.camera),this.confetti=new Fi(new mo(.35,.2),new fi({side:2,fog:!1}),160),this.debris=new Fi(new qi(.7,.7,.7),new ko({color:0xb98a4e}),40);for(let e of[this.confetti,this.debris])e.count=0,e.frustumCulled=!1,this.scene.add(e);this.setLook(this.look,!0),this.resize()}setLook(e,t=!1){let n=e.paint+`|`+e.acc.slice().sort().join(`,`);!t&&n===this.lookCache?this.look=e:(this.lookCache=n,this.look=e,this.truck&&(this.scene.remove(this.truck.cab,this.truck.trailer),this.truck.dispose()),this.truck=mm(e),this.scene.add(this.truck.cab,this.truck.trailer),this.atmos.castFrom([this.truck.cab,this.truck.trailer]))}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}burst(e,t,n){if(e===`confetti`)for(let e=0;e<110;e++)this.parts.push({x:t+(Math.random()-.5)*10,y:3,z:-n+(Math.random()-.5)*10,vx:(Math.random()-.5)*9,vy:6+Math.random()*11,vz:(Math.random()-.5)*9,r:Math.random()*6,life:2.6+Math.random(),kind:0});else for(let e=0;e<9;e++)this.parts.push({x:t,y:1.4,z:-n,vx:(Math.random()-.5)*14,vy:4+Math.random()*7,vz:(Math.random()-.5)*14,r:Math.random()*6,life:1.8,kind:1})}update(e,t,n){let r=e.truck,i=this.truck.cab,a=this.truck.trailer;i.position.set(r.x,0,-r.y),i.rotation.y=r.th;let o=ne(r);a.position.set(o.x,0,-o.y),a.rotation.y=r.phi,this.truck.frontWheels.forEach(e=>{e.rotation.y=-r.steer*.8}),this.spin+=r.v*t/.55;for(let e of this.truck.wheels)e.rotation.z=-this.spin;let s=Math.abs(r.v);Math.abs(r.wheel)>.25&&s>.5&&s<15?this.indHeld+=t:this.indHeld=Math.max(0,this.indHeld-t*2);let c=this.indHeld>.5;this.truck.setLights({brake:(r.brakeAir>.05||r.v-this.prevV<-.02)&&r.v>.3,reverse:r.v<-.3,left:c&&r.wheel>0,right:c&&r.wheel<0}),this.prevV=r.v,this.truck.update(n,t),this.motion.update(r,t),this.motion.applyCab(this.truck.cabBody),this.truck.trailerBody.rotation.y=0,this.motion.applyTrailer(this.truck.trailerBody),this.truck.bobble&&(this.truck.bobble.rotation.z=Math.sin(n*6)*.12+r.v*-.01,this.truck.bobble.rotation.x=Math.cos(n*5)*.08),a.visible=!0;let l=te(r);this.blob.position.set(l.x,.06,-l.y),this.blob.rotation.y=r.th,this.blob.scale.set(7.2,1,3.2),this.blob2.position.set(o.x,.06,-o.y),this.blob2.rotation.y=r.phi,this.blob2.scale.set(13.5,1,3.4);let u=this.dummy;this.fleet.update(e.cars,t,n),this.fauna.update(e.moose,n),this.patrol.update(n);let d=0;for(let t of e.cones){if(d>=ah)break;u.position.set(t.x,t.z,-t.y),u.rotation.set(t.hit?t.rot:0,0,t.hit?t.rot*.6:0),u.scale.set(1,1,1),u.updateMatrix(),this.cones.setMatrixAt(d++,u.matrix)}this.cones.count=d,this.cones.instanceMatrix.needsUpdate=!0;let f=.22+.12*Math.sin(n*4);this.bayMats.forEach(e=>{e.opacity=f}),this.stepParticles(t),this.updateArrow(e,n),this.updateCamera(e,t,n)}stepParticles(e){let t=0,n=0,r=this.dummy;this.parts=this.parts.filter(e=>e.life>0);for(let i of this.parts)i.life-=e,i.vy-=(i.kind===0?7:16)*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.r+=e*6,i.y<.2&&(i.y=.2,i.vy*=-.3,i.vx*=.7,i.vz*=.7),r.position.set(i.x,i.y,i.z),r.rotation.set(i.r,i.r*.7,i.r*.3),r.scale.setScalar((i.kind,1)),r.updateMatrix(),i.kind===0&&t<160?(this.confetti.setMatrixAt(t,r.matrix),this.confetti.setColorAt(t,this.tmpColor.setHSL(t*.137%1,.9,.55)),t++):i.kind===1&&n<40&&this.debris.setMatrixAt(n++,r.matrix);this.confetti.count=t,this.debris.count=n,this.confetti.instanceMatrix.needsUpdate=!0,this.debris.instanceMatrix.needsUpdate=!0,this.confetti.instanceColor&&(this.confetti.instanceColor.needsUpdate=!0)}aim(e){let t=e.truck;if(!e.load||!e.route)return null;if(!t.hitched)return{x:t.kx,y:t.ky};let n=Yu[e.load.dest];if(e.phase===`dock`||e.phase===`docked`)return n.mouth;let r=e.route.path,i=0,a=1e9;for(let e=0;e<r.length;e++){let n=r[e],o=Math.hypot(n.x-t.x,n.y-t.y);o<a&&(a=o,i=e)}let o=r[Math.min(r.length-1,i+(a<30?2:1))],s=r[Math.min(r.length-1,i+4)];return Math.hypot(o.x-t.x,o.y-t.y)<60?s:o}updateArrow(e,t){let n=this.aim(e),r=e.truck,i=!!e.load&&!r.hitched&&e.phase===`hitch`&&!this.garage;this.slot.visible=i,this.chev.visible=i,i&&(this.slot.position.set(r.kx-Math.cos(r.phi)*.3,.12,-(r.ky-Math.sin(r.phi)*.3)),this.slot.rotation.y=r.phi,this.slot.material.opacity=.4+.25*Math.sin(t*6),this.chev.position.set(r.kx-Math.cos(r.phi)*2.5,5.2+Math.sin(t*4)*.4,-(r.ky-Math.sin(r.phi)*2.5)),this.chev.rotation.y=t*1.5);let a=!!n&&e.phase!==`docked`&&e.phase!==`board`&&!this.garage&&!i&&r.hitched;if(this.arrow.visible=a,!a||!n)return;let o=Math.atan2(n.y-r.y,n.x-r.x);this.arrow.position.set(r.x+Math.cos(o)*24,4+Math.sin(t*3)*.25,-(r.y+Math.sin(o)*24)),this.arrow.rotation.y=o,this.arrow.scale.setScalar(.55)}setCamMode(e){this.camMode=e}setLow(e){e!==this.low&&(this.low=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1:1.5)),this.scene.remove(this.world),this.world.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose()}),this.world=Op(e),this.scene.add(this.world),this.bayMats=[],this.world.traverse(e=>{e.name.startsWith(`bay-`)&&this.bayMats.push(e.material)}),this.atmos.setLow(e),this.resize())}updateCamera(e,t,r){let i=e.truck,a=this.camera,o=ie(i.v),s=te(i),c=new W,l=new W,u=0;e.load&&!this.garage&&(i.hitched?(e.phase===`dock`||e.phase===`docked`)&&(u=i.v<1.2?1:.2):Math.hypot(i.x-i.kx,i.y-i.ky)<30&&i.v<.6&&(u=1),i.v<-.2&&e.phase===`drive`&&(u=Math.max(u,.5))),this.revBlend+=(u-this.revBlend)*Math.min(1,t*2.2);let d=this.camMode===3&&!this.garage&&this.revBlend<.12&&u===0;this.truck.cab.visible=!d,this.cabDash.visible=d;let f=d?.12:1.2;if(a.near!==f&&(a.near=f,a.updateProjectionMatrix()),this.garage){this.orbit+=t*.35;let e=17*this.garageZoom;c.set(s.x-Math.cos(i.th)*1.5+Math.cos(this.orbit)*e,5.5,-s.y-Math.sin(i.th)*1.5+Math.sin(this.orbit)*e*.9),l.set(s.x-Math.cos(i.th)*3,1.8,-s.y+Math.sin(i.th)*0),a.position.lerp(c,.2),a.lookAt(l),a.fov=45;let n=this.canvas.clientWidth||1,r=this.canvas.clientHeight||1;a.setViewOffset(n,r,0,r*.2,n,r),a.updateProjectionMatrix();return}a.view&&a.view.enabled&&(a.clearViewOffset(),a.updateProjectionMatrix());let p=i.v>1?i.accLat/i.v:0;if(d){let e=Math.cos(i.th),n=Math.sin(i.th),o=i.x+e*1.7+n*.62,s=-i.y+-n*1.7+e*.62,c=3.15+this.motion.cabBounce+this.motion.cabPitch*1.5;a.position.set(o,c,s);let l=i.th+C(p*.5,-.4,.4)-this.motion.cabRoll*.25;this.camPos.copy(a.position),this.camYaw=i.th,this.camInit=!0,this.camVel.set(0,0,0),this.camYawV=0,this.camLook.set(o+Math.cos(l)*40,c+this.motion.cabPitch*40-.6,s-Math.sin(l)*40),a.lookAt(this.camLook),a.rotateZ(-this.motion.cabRoll);let u=this.motion.shake*.05+this.shake*.3;a.position.x+=Math.sin(r*47)*u,a.position.y+=Math.sin(r*53+1)*u,a.fov=66,a.updateProjectionMatrix();let d=Math.tan(a.fov*Math.PI/360)*a.aspect;this.dash.update(d,ie(i.v),i.wheel,r),this.shake=Math.max(0,this.shake-t*2.5);return}let m=Math.min(14,Math.abs(i.v)*.45)*Math.sign(i.v||1),h=i.th;this.camInit||(this.camYaw=h,this.camInit=!0,this.camPos.set(s.x,6,-s.y),this.camVel.set(0,0,0),this.camYawV=0);let g=Math.atan2(Math.sin(h-this.camYaw),Math.cos(h-this.camYaw)),_=i.v<-.3?4.2:2.9;this.camYawV+=(_*_*g-1.8*_*this.camYawV)*Math.min(t,.05),this.camYaw+=this.camYawV*Math.min(t,.05);let v=13+o*.04+C(i.accLon*.35,-1.2,1.2)+(this.camMode===1?6:this.camMode===2?-5:0),y=6.2+o*.012+(this.camMode===1?14:this.camMode===2?-3.4:0),b={x:i.x-Math.cos(i.th)*n.hitchBack,y:i.y-Math.sin(i.th)*n.hitchBack},x=b.x,S=-b.y,w=this.camYaw;c=new W(x-Math.cos(w)*v,y,S+Math.sin(w)*v);let T=i.th+C(p*.8,-.35,.35);l.set(x+Math.cos(T)*(m+9),2.4,S-Math.sin(T)*(m+9));let E=58+8*Math.min(1,o/85);if(this.revBlend>.01){let e=re(i),t=i.hitched?i.phi:Math.atan2(i.ky-i.y,i.kx-i.x)+Math.PI,n=Math.cos(t+Math.PI),r=Math.sin(t+Math.PI),a=i.hitched?s.x:i.x,o=i.hitched?s.y:i.y,u=new W(a-n*-4,17,-(o-r*-4));u.set(a+Math.cos(t)*19,19,-(o+Math.sin(t)*19));let d=new W(e.x+n*4,0,-(e.y+r*4));i.hitched||d.set(i.kx+n*2,0,-(i.ky+r*2)),c.lerp(u,this.revBlend),l.lerp(d,this.revBlend),E+=8*this.revBlend}let D=(this.revBlend>.3?6:5.6)-Math.min(1.2,o/70),O=Math.min(t,.05);for(let e of[`x`,`y`,`z`])this.camVel[e]+=(D*D*(c[e]-this.camPos[e])-1.7*D*this.camVel[e])*O,this.camPos[e]+=this.camVel[e]*O;a.position.copy(this.camPos),this.shake=Math.max(0,this.shake-t*2.5),this.shake>0&&a.position.add(new W((Math.random()-.5)*this.shake*1.4,(Math.random()-.5)*this.shake,(Math.random()-.5)*this.shake*1.4));let k=this.motion.shake*.28;k>.001&&a.position.add(new W(Math.sin(r*47)*k,Math.sin(r*53+1)*k*.8,Math.sin(r*41+2)*k)),this.camLook.lerp(l,Math.min(1,t*6)),r<.05&&this.camLook.copy(l),a.lookAt(this.camLook),this.camFov+=(E-this.camFov)*Math.min(1,t*4),Math.abs(a.fov-this.camFov)>.01&&(a.fov=this.camFov,a.updateProjectionMatrix())}snapCamera(){this.camInit=!1,this.camLook.set(0,0,0),this.revBlend=0,this.camVel.set(0,0,0),this.camYawV=0,this.motion.reset()}buildDash(){this.dash=ih(),this.cabDash=this.dash.group,this.camera.add(this.cabDash)}render(){this.atmos.update(this.camera,this.truck.cab.position),this.blob.visible=this.blob2.visible=this.low,this.world.userData.tick?.(performance.now()/1e3,this.camera),this.renderer.render(this.scene,this.camera)}drawCalls(){return this.renderer.info.render.calls}},sh=[{id:`acc:tassels`,kind:`acc`,name:`Jhalar Tassels kit`,blurb:`Jhalar tassels dangling from the visor`,cost:160},{id:`paint:rabb`,kind:`paint`,name:`"Rabb Rakha" paint`,blurb:`Emerald cab, cream trailer`,cost:320},{id:`horn:bhangra`,kind:`horn`,name:`Bhangra Horn`,blurb:`Tun-tun-tun-tun-tun!`,cost:480},{id:`acc:chrome`,kind:`acc`,name:`Chrome trims`,blurb:`Shiny grille, bumper and sidelines`,cost:650},{id:`paint:hornplease`,kind:`paint`,name:`"Sher-e-Punjab" paint`,blurb:`Blue cab, sunny trailer`,cost:830},{id:`acc:bobble`,kind:`acc`,name:`Bobblehead on the roof`,blurb:`Nods at every bump`,cost:1010},{id:`paint:buri`,kind:`paint`,name:`"Buri Nazar" paint`,blurb:`Purple and orange, protected`,cost:1200},{id:`horn:trill`,kind:`horn`,name:`Shehnai Trill`,blurb:`A cheeky rising shehnai trill`,cost:1400},{id:`acc:mudflap`,kind:`acc`,name:`Mudflap art`,blurb:`Painted, tasselled flaps behind the wheels`,cost:1600},{id:`paint:gulabi`,kind:`paint`,name:`"Jatt Di Gaddi" paint`,blurb:`Pink cab, flowers all over`,cost:1800},{id:`horn:dhol`,kind:`horn`,name:`Dhol Beat`,blurb:`A rolling dhol rhythm`,cost:2e3},{id:`paint:neela`,kind:`paint`,name:`"Neela Taara" paint`,blurb:`Midnight blue with stars`,cost:2200},{id:`paint:sona`,kind:`paint`,name:`"Sona Truck" gold paint`,blurb:`Gold reward for paying off the whole truck`,cost:1e9}],ch=Object.fromEntries(sh.map(e=>[e.id,e])),lh=`pindan`,uh=[{id:`air`,name:`Pressure Horn`},{id:`bhangra`,name:`Bhangra Horn`},{id:`trill`,name:`Shehnai Trill`},{id:`dhol`,name:`Dhol Beat`}];function dh(e,t){let n=0;for(let r of sh){if(r.cost>=1e9)break;if(!t.includes(r.id)){let t=Math.max(0,Math.min(1,(e-n)/(r.cost-n)));return{u:r,have:e,short:Math.max(0,r.cost-e),progress:t}}n=r.cost}return null}var fh=[{id:`atta`,name:`Gehun bori`,mult:1,fragile:!1,minLoads:0},{id:`utensils`,name:`Steel thali sets`,mult:1.06,fragile:!1,minLoads:0},{id:`aloo`,name:`Aloo bori`,mult:.96,fragile:!1,minLoads:0},{id:`basmati`,name:`Basmati bori`,mult:1.1,fragile:!1,minLoads:1},{id:`cotton`,name:`Cotton gaanth`,mult:1.04,fragile:!1,minLoads:1},{id:`pulp`,name:`Sarson tel tins`,mult:1.12,fragile:!1,minLoads:2},{id:`cement`,name:`Cement bags`,mult:1.08,fragile:!1,minLoads:2},{id:`eggs`,name:`Ande trays`,mult:1.2,fragile:!0,minLoads:3},{id:`lassi`,name:`Kinnow crates`,mult:1.15,fragile:!1,minLoads:4},{id:`glass`,name:`Glass bottles`,mult:1.32,fragile:!0,minLoads:6}];function ph(){return{version:2,cash:l.startCash,rp:45,loan:l.loan,tier:1,week:1,loadsInWeek:0,arrears:0,fees:0,streak:0,bestStreak:0,totalLoads:0,unlocked:[],equipped:{paint:`pindan`,horn:`air`,acc:[]},bestDock:{warehouse:0,coop:0},bestPay:{warehouse:0,coop:0},upgrades:{engine:0,brakes:0,tank:0},mute:!1,low:!1,hist:[],active:null,lastLoad:null,introSeen:!1,seed:1}}var mh={engine:{name:`Engine`,unit:`km/h top speed`,costs:[18e3,32e3,5e4],read:e=>Math.round((n.vmax+e*d.vmax)*3.6)},brakes:{name:`Brakes`,unit:`m/s² braking`,costs:[12e3,24e3,38e3],read:e=>+(n.brake+e*d.brake).toFixed(1)},tank:{name:`Fuel tank`,unit:`litres`,costs:[9e3,18e3,28e3],read:e=>Math.round(n.tank*(1+e*.25))}};function hh(e){let t=D();return t.vmax+=e.upgrades.engine*d.vmax,t.accel0*=1+e.upgrades.engine*d.accelPct,t.brake+=e.upgrades.brakes*d.brake,t.tank=Math.round(t.tank*(1+e.upgrades.tank*.25)),t}function gh(e,t){let n=e.upgrades[t],r=mh[t];if(n>=r.costs.length)return!1;let i=r.costs[n];return e.cash<i?!1:(e.cash-=i,e.upgrades[t]=n+1,!0)}var _h=e=>{let t=ud(e).path,n=0;for(let e=1;e<t.length;e++)n+=Math.hypot(t[e].x-t[e-1].x,t[e].y-t[e-1].y);return n},vh={warehouse:_h(`warehouse`),coop:_h(`coop`)},yh={warehouse:14e3,coop:2e4},bh=e=>Math.round((vh[e]/20+97)*s.gameMinPerSec);function xh(e){let t=hd(e.seed*131+e.totalLoads*977+11),n=fh.filter(t=>t.minLoads<=e.totalLoads),r=[`warehouse`,`coop`,J(t)<.5?`warehouse`:`coop`].sort(()=>J(t)-.5),i=n.slice().sort(()=>J(t)-.5);return r.map((r,a)=>{let o=i[a%i.length]??gd(t,n),s=e.totalLoads>=5&&a===2,c=!s&&!o.fragile&&e.totalLoads>=3&&J(t)<.3,l=Math.round(yh[r]*o.mult*Y(t,.95,1.07)*(s?1.4:c?1.12:1)/100)*100,u=bh(r),d=Math.round(u*(s?.95:c?1.13:1.3)),f=s?`Urgent`:o.fragile?`Fragile`:c?`Rush`:`Easy`;return{id:`L${e.totalLoads}-${a}`,cargo:o.id,cargoName:o.name,fragile:o.fragile,dest:r,base:l,deadlineMin:d,risk:f,urgent:s}})}function Sh(e,t,n,r,i){let o=[],s=Math.max(0,t.min-e.deadlineMin),c=s<=0;if(r||!n){let e=-l.wreckFee;return o.push({id:`wreck`,label:`Truck wrecked: tow and repairs`,amount:e,kind:`minus`}),o.push({id:`total`,label:`Total`,amount:e,kind:`total`}),{lines:o,net:e,mult:1,stars:0,rpGain:5,onTime:!1,lateMin:s,failed:!0}}o.push({id:`base`,label:`Base pay, ${e.cargoName}`,amount:e.base,kind:`plus`});let u=0;if(c){let t=Math.round(e.base*l.onTimeRate);u+=t,o.push({id:`ontime`,label:`On-time bonus`,amount:t,kind:`plus`})}else{let t=-Math.round(e.base*Math.min(l.lateMaxRate,s*l.lateRatePerMin));o.push({id:`late`,label:`Late by ${Math.ceil(s)} min`,amount:t,kind:`minus`})}let d=n.stars*l.starBonus;u+=d,o.push({id:`dock`,label:`Dock ${`★`.repeat(n.stars)}${`☆`.repeat(3-n.stars)}`,amount:d,kind:`plus`}),t.nearCount>0&&o.push({id:`near`,label:`Close shaves x${t.nearCount}`,amount:Math.round(t.nearBank),kind:`plus`});let f=a.mults[Math.max(0,Math.min(a.mults.length-1,t.nearPeak))],p=0;f>1&&(p=Math.round(u*(f-1)),o.push({id:`mult`,label:`Combo x${f} on bonuses`,amount:p,kind:`mult`}));let m=Math.round(t.cargoDmg*l.cargoRate);m>0&&o.push({id:`cargo`,label:`Cargo condition ${Math.max(0,Math.round(100-t.cargoDmg))}%`,amount:-m,kind:`minus`});let h=Math.round(t.fuelUsed*l.fuelPrice);o.push({id:`fuel`,label:`Fuel`,amount:-h,kind:`minus`});let g=Math.round(t.truckDmg*l.damageRate);g>0&&o.push({id:`damage`,label:`Truck repairs`,amount:-g,kind:`minus`}),t.tickets>0&&o.push({id:`tickets`,label:`Speeding tickets x${t.tickets}`,amount:-t.tickets*l.ticketFee,kind:`minus`}),t.towFees>0&&o.push({id:`tow`,label:`Tow fee`,amount:-t.towFees,kind:`minus`});let _=o.reduce((e,t)=>e+t.amount,0);o.push({id:`total`,label:`Total`,amount:_,kind:`total`});let v=Math.round(20+40*n.stars+Math.min(8,t.nearCount)*12+(c?30:0)+Math.min(5,i)*10-t.truckDmg*.3);return{lines:o,net:_,mult:f,stars:n.stars,rpGain:Math.max(15,v),onTime:c,lateMin:s,failed:!1}}var Ch=e=>e.week===1?l.kistWeek1:l.kist,wh=e=>Ch(e)+e.arrears;function Th(e,t,n){let r={kistPaid:0,kistMissed:!1,kistDue:wh(e),unlocked:[],truckPaid:!1,newBestDock:!1,newBestPay:!1,prevBestPay:e.bestPay[n.dest],prevBestDock:e.bestDock[n.dest],weekEnded:!1};if(e.cash=Math.max(0,e.cash+t.net),e.rp+=t.rpGain,e.totalLoads++,e.loadsInWeek++,t.failed||(t.stars>e.bestDock[n.dest]&&(e.bestDock[n.dest]=t.stars,r.newBestDock=!0),t.net>e.bestPay[n.dest]&&(e.bestPay[n.dest]=t.net,r.newBestPay=!0)),e.loadsInWeek>=l.loadsPerWeek){r.weekEnded=!0;let t=wh(e);if(r.kistDue=t,e.cash>=t)e.cash-=t,r.kistPaid=t,e.loan=Math.max(0,e.loan-(t-e.fees)),e.arrears=0,e.fees=0,e.streak++,e.bestStreak=Math.max(e.bestStreak,e.streak);else{r.kistMissed=!0;let n=Math.round(Ch(e)*l.lateFeeRate);e.fees+=n,e.arrears=t+n,e.streak=0}e.loadsInWeek=0,e.week++,e.loan<=0&&(r.truckPaid=!0,e.unlocked.includes(`paint:sona`)||(e.unlocked.push(`paint:sona`),r.unlocked.push(`paint:sona`)),e.tier++,e.loan=Math.round(l.loan*(1+.5*(e.tier-1))))}for(let t of sh)e.rp>=t.cost&&!e.unlocked.includes(t.id)&&(e.unlocked.push(t.id),r.unlocked.push(t.id));return r}var Eh=[`pindan`,`rabb`,`hornplease`,`buri`,`gulabi`,`neela`,`sona`],Dh={1:e=>{let t=e=>typeof e==`number`&&Number.isFinite(e)?e*10:e,n=e=>Oh(e)?{...e,base:t(e.base)}:e,r={...e,version:2};for(let n of[`cash`,`loan`,`arrears`,`fees`])r[n]=t(e[n]);return Oh(e.bestPay)&&(r.bestPay={warehouse:t(e.bestPay.warehouse),coop:t(e.bestPay.coop)}),r.lastLoad=n(e.lastLoad),Oh(e.active)&&(r.active={...e.active,load:n(e.active.load),towFees:t(e.active.towFees),nearBank:t(e.active.nearBank)}),r}},Oh=e=>typeof e==`object`&&!!e&&!Array.isArray(e),kh=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,Ah=(e,t,n,r)=>Math.floor(kh(e,t,n,r)),jh=(e,t)=>Array.isArray(e)?e.filter(e=>typeof e==`string`&&t(e)).slice(0,64):[];function Mh(e){if(!Oh(e))return null;let t=Xu.includes(e.dest)?e.dest:null;if(!t)return null;let n=fh.find(t=>t.id===e.cargo)??fh[0];return{id:typeof e.id==`string`?e.id.slice(0,24):`L0`,cargo:n.id,cargoName:n.name,fragile:n.fragile,dest:t,base:Ah(e.base,1e3,4e5,14e3),deadlineMin:Ah(e.deadlineMin,5,400,60),risk:typeof e.risk==`string`?e.risk.slice(0,12):`Easy`,urgent:e.urgent===!0}}function Nh(e){if(!Oh(e))return null;let t=Mh(e.load);return t?{load:t,cp:Ah(e.cp,0,3,0),min:kh(e.min,0,2e3,0),truckDmg:kh(e.truckDmg,0,99,0),cargoDmg:kh(e.cargoDmg,0,100,0),tickets:Ah(e.tickets,0,50,0),towFees:Ah(e.towFees,0,1e6,0),towCount:Ah(e.towCount,0,50,0),nearPeak:Ah(e.nearPeak,0,4,0),nearBank:kh(e.nearBank,0,1e6,0),nearCount:Ah(e.nearCount,0,1e3,0),nearClosest:kh(e.nearClosest,0,99,9),fuelUsed:kh(e.fuelUsed,0,1e3,0),hitchedOnce:e.hitchedOnce===!0}:null}function Ph(e){let t=ph();if(!Oh(e))return t;let n=e,r=typeof n.version==`number`&&Number.isFinite(n.version)?Math.floor(n.version):0;if(r<1)return t;for(;r<2;){let e=Dh[r];if(!e)return t;n=e(n),r++}let i=Oh(n.equipped)?n.equipped:{},a=jh(n.unlocked,e=>sh.some(t=>t.id===e)),o=new Set(a),s=typeof i.paint==`string`&&Eh.includes(i.paint)&&(i.paint===`pindan`||o.has(`paint:`+i.paint))?i.paint:lh,c=typeof i.horn==`string`&&uh.some(e=>e.id===i.horn)&&(i.horn===`air`||o.has(`horn:`+i.horn))?i.horn:`air`,l=jh(i.acc,e=>o.has(`acc:`+e)),u=Oh(n.bestDock)?n.bestDock:{},d=Oh(n.bestPay)?n.bestPay:{},f=Oh(n.upgrades)?n.upgrades:{};return{version:2,cash:Ah(n.cash,0,1e9,t.cash),rp:Ah(n.rp,0,1e7,t.rp),loan:Ah(n.loan,0,1e8,t.loan),tier:Ah(n.tier,1,99,1),week:Ah(n.week,1,9999,1),loadsInWeek:Ah(n.loadsInWeek,0,3,0),arrears:Ah(n.arrears,0,1e8,0),fees:Ah(n.fees,0,1e8,0),streak:Ah(n.streak,0,9999,0),bestStreak:Ah(n.bestStreak,0,9999,0),totalLoads:Ah(n.totalLoads,0,1e6,0),unlocked:a,equipped:{paint:s,horn:c,acc:l},bestDock:{warehouse:Ah(u.warehouse,0,3,0),coop:Ah(u.coop,0,3,0)},bestPay:{warehouse:Ah(d.warehouse,-1e6,1e8,0),coop:Ah(d.coop,-1e6,1e8,0)},upgrades:{engine:Ah(f.engine,0,3,0),brakes:Ah(f.brakes,0,3,0),tank:Ah(f.tank,0,3,0)},mute:n.mute===!0,low:n.low===!0,hist:jh(n.hist,()=>!0).slice(-8),active:Nh(n.active),lastLoad:Mh(n.lastLoad),introSeen:n.introSeen===!0,seed:Ah(n.seed,1,1e9,1)}}function Fh(t=typeof localStorage<`u`?localStorage:null){try{let n=t?.getItem(e);return n?Ph(JSON.parse(n)):ph()}catch{return ph()}}function Ih(t,n=typeof localStorage<`u`?localStorage:null){try{n?.setItem(e,JSON.stringify(t))}catch{}}var Lh=()=>({wp:0,mode:`hitch`,pullT:0}),Rh=[[`mike`,`board`,`Ustaad ji, teen load desk pe hain aur ek thandi chai. Jaldi chuno, chai load se pehle khatam ho jayegi.`],[`mike`,`board`,`Sat Sri Akal, ustaad! Kist sir pe hai, to jo load zyada de wahi chuno. Ya usse bhi zyada wala.`],[`mike`,`board`,`Load bhi hain, bahi khata bhi hai. Inme se sirf ek aapki madad karega.`],[`mike`,`board`,`Ustaad, sabse badhiya load maine upar rakha hai. Badhiya matlab jo mujhe pasand hai.`],[`mike`,`board`,`Munshi ji bol raha hoon. Mujhse 'jaldi' mat bolo, mujhe sirf 'dheere dheere' sunai deta hai.`],[`mike`,`board`,`Taaza load, taaza chai, wahi purana truck. Chalo ustaad, Transport Nagar ka naam roshan karo!`],[`mike`,`board`,`Do load acche hain, ek meri massi ka ladka dekar gaya hai. Batao kaunsa?`],[`mike`,`board`,`Chuno bhai, speaker pe laga diya hai. Poora yard aapka faisla sunega.`],[`mike`,`board`,`Roz ka kaam: roz ek naya trala. Chuno, aur rab traffic pe meharbaan rakhe.`,`Same routine: a new trailer every day. Choose, and may God keep the traffic kind.`],[`mike`,`board`,`Parathe aur chai pehle, load baad mein. Par load abhi chuno, ustaad!`],[`mike`,`accept`,`{cargo}, {dest} ke liye. Aasan kaam hai. Main har cheez ko aasan bolta hoon, aankhein khuli rakhna.`],[`mike`,`accept`,`Pakka! Load aapka. {dest} wale {mins} minute mein maang rahe hain. Unki baat hai, meri nahi.`],[`mike`,`accept`,`Trala fence ke paas khada hai. Reverse mein aaram se, jaise saahab ki gaadi ke paas lagate ho.`],[`mike`,`accept`,`Badhiya chunav, ustaad. {cargo} ko kuch na hone dena, maine apni kalam se sign kiya hai.`],[`mike`,`accept`,`{dest}, hum aa gaye! Matlab aap jao, main yahan chai ke saath ruka hoon.`],[`mike`,`accept`,`Load {dest} ka, maal {cargo}. Overloading mat karna, RTO sab dekhta hai.`],[`mike`,`hitch`,`Khadak! Yeh paison ki awaaz hai. Chalo ustaad.`],[`mike`,`hitch`,`Trala lag gaya! Pehli baar mein? Main sabko bataunga, aur bolunga ki meri salaah thi.`],[`mike`,`hitch`,`Trala lag gaya. Yard ka gate dheere se nikalna, uski bhi apni raay hai.`],[`mike`,`hitch`,`Badhiya hitch. Ab chalo, {cargo} ghabra gaya hai.`],[`mike`,`hitch`,`Load bhi, kaagaz bhi theek. Zyadatar. Chalo!`],[`mike`,`hitch`,`Fit! GT Road udhar hai. Hamesha udhar hi hoti hai.`],[`mike`,`near`,`BAAL BAAL BACHE! Mera dil bhangra pa gaya!`,`Hair's-breadth escape! My heart just did a bhangra.`],[`mike`,`near`,`Oye hoye! Paint ki ek parat ka fasla tha. Phir karke dikhao, main challenge deta hoon.`],[`mike`,`near`,`Dono mirror ek doosre ko 'Sat Sri Akal' bol gaye.`],[`mike`,`near`,`Radio se bhi mehsoos hua. Sundar bhi, dara dene wala bhi.`],[`mike`,`near`,`Seedha nikal gaye, jaise meri bua sui mein dhaaga daalti hain. Dheere, aur commentary ke saath.`],[`mike`,`near`,`Tang jagah! Chalte raho, multiplier bhookha hai.`],[`mike`,`near`,`Us gaadi wale ne apni vasiyat badal li hogi. Shabaash, ustaad!`],[`mike`,`near`,`Khatre ka bhatta hona chahiye. Main likh leta hoon.`],[`mike`,`near`,`Ek aur! Pehle wale mein to meri saans ruk gayi thi.`],[`mike`,`near`,`Thande lassi jaisa dimaag. Agla!`],[`mike`,`near`,`Bach ke, ustaad! Rab Rakha.`],[`mike`,`nearBig`,`{mult} guna! Ustaad, yeh lottery wali kamai hai. Palak mat jhapkana!`],[`mike`,`nearBig`,`Radio hil raha hai. {mult} guna! Kisi ko mat thokna!`],[`mike`,`nearBig`,`{mult} guna, aur main chai ke saath paseene mein hoon. Saaf rakho!`],[`mike`,`nearBig`,`Aag laga di! {mult} guna. Ek bhi cone ko haath mat lagana.`],[`mike`,`nearBig`,`{mult} guna! Taali bajata, par radio pakda hua hai.`],[`mike`,`comboLost`,`Combo gaya! Dimaag mein dhol ki jagah udaas shehnai baj rahi hai.`],[`mike`,`comboLost`,`Oh ho. Poora multiplier gaya, meri pichli tankhwah ki tarah.`],[`mike`,`comboLost`,`Ustaad, combo chhodkar chala gaya.`],[`mike`,`comboLost`,`Thoda laalach ho gaya. Himmat badhiya thi, laalach bhi badhiya.`],[`mike`,`comboLost`,`Khadak! Aur multiplier gaya. Dheere dheere phir shuru karo.`],[`mike`,`comboLost`,`Gehri saans lo. Agla close shave bas ek lane door hai.`],[`mike`,`comboLost`,`Multiplier bas aaram kar raha tha. Jaake jagao.`],[`mike`,`comboLost`,`Combo khatam! Jitna chala, badhiya chala.`],[`mike`,`comboLost`,`Maine multiplier ko bola tha aap dhyan se chaloge. Usne maana nahi.`],[`mike`,`crash`,`Sab theek hai, bas gaadi ladoo ki tarah ghoom gayi. Aaram se, ustaad.`],[`mike`,`crash`,`Yeh to bahut bada 'oops' tha, ustaad.`],[`mike`,`crash`,`Khadak ki awaaz aayi. Main maan raha hoon ki chips tooti hain.`],[`mike`,`crash`,`Bumper wapas ug aata hai. Shayad. Mistri se poochta hoon.`],[`mike`,`crash`,`Oye, aaram se! Truck bumper car nahi hai, bumper truck hai.`],[`mike`,`crash`,`Kisi ko kuch nahi hua, kuch jala nahi. Achchi khabron mein jod lo.`],[`mike`,`crash`,`Mistri ka bill uthkar muskuraya.`],[`mike`,`crash`,`Thok! Meri chai cup se kood gayi.`],[`mike`,`crash`,`Woh divider aapse pehle yahan tha, baad mein bhi rahega. Izzat karo.`],[`mike`,`crash`,`Ustaad, steering wheel gol cheez hoti hai. Zyada istemal karo.`],[`mike`,`crash`,`Hai rabba! Kisi dhaba wale ne dekh liya hoga.`],[`mike`,`lateWarn`,`Paanch minute bache hain, ustaad. Ghadi chai break nahi leti.`],[`mike`,`lateWarn`,`Customer ghadi dekh raha hai. Phir meri, phir aapki.`],[`mike`,`lateWarn`,`Jaldi karo, par itni nahi ki mujhe crash samjhana pade. Paanch minute!`],[`mike`,`lateWarn`,`Tick tick tick. Yeh main hoon, engine nahi.`],[`mike`,`lateWarn`,`Paanch minute! Maths bolta hai tez chalo, safety bolti hai dheere. Main bolta hoon dono.`],[`mike`,`late`,`Late ho gaye, ustaad. Pay har minute ghat rahi hai, meri sabr ki tarah.`],[`mike`,`late`,`Late! Customer thandi saans le raha hai. Mujhe yahan tak sunai de raha hai.`],[`mike`,`late`,`Deadline to nikal gayi. Bas pahunch jao, ustaad.`],[`mike`,`late`,`Har late minute ka nuksaan hai. Chalo, chalo, par dhyan se bhi.`],[`mike`,`late`,`Theek hai, late ho gaye. Ab crash karke aur late mat karo.`],[`mike`,`ticket`,`Siren! Highway Patrol ne pakad liya. {kmh} km/h, {limit} ki limit mein. Challan kat gaya, ustaad.`],[`mike`,`ticket`,`Chirp-chirp, challan aapke naam. Khadi gaadiyon ke paas dheere, ustaad.`],[`mike`,`ticket`,`Patrol ki jeep board ke peeche chhupi thi. Chalaaki, par kanooni.`],[`mike`,`ticket`,`Challan! Maine suna nahi, par bank ne sun liya.`],[`mike`,`ticket`,`Limit {limit} hai. 'Limit aur thodi si' nahi, ustaad.`],[`mike`,`ticket`,`Patrol ki jeep kabhi khali nahi khadi hoti. Dhyan rakho!`],[`mike`,`moose`,`Gaon mata road pe baithi hain, horn se nahi uthengi.`,`A cow is sitting on the road, she will not get up for a horn.`],[`mike`,`moose`,`Gaay lane mein! Brake maaro aur haath jodkar nikal jao.`],[`mike`,`moose`,`Aage gaay hai. Road pe uska haq aapse purana hai.`],[`mike`,`moose`,`Dhyan se, gaay khadi hai. Horn bajao, par woh gaay hai.`],[`mike`,`moose`,`Bhains road paar kar rahi hain. Poora parivar saath. Dheere ji, dheere.`],[`mike`,`moose`,`Gaay ko chhoo diya! Kisi ko kuch nahi hua, bas usne aapko bahut udaas hokar dekha.`],[`mike`,`moose`,`Gaay dikh gayi. Woh apni marzi se chalegi, pehle nahi.`],[`mike`,`moose`,`Is gaay mein mere makaan malik se zyada sabr hai.`],[`mike`,`moose`,`Gaay zaroori sair pe hain. Guzarne do.`],[`mike`,`moose`,`Bhains ka jhund aa gaya. Gwala haath mein danda liye hai, ruk jao.`],[`mike`,`honkBack`,`Us gaadi ne horn ka jawab diya. Lagta hai lane uski hai.`],[`mike`,`honkBack`,`Horn ka muqabla! Kisne shuru kiya, main nahi bataunga. Aapne.`],[`mike`,`honkBack`,`Usne bhi horn maara. Izzat se, par woh hil nahi raha.`],[`mike`,`honkBack`,`Tempo wale hamesha horn ka jawab dete hain. Highway ka kanoon hai.`],[`mike`,`honkBack`,`Gussa mat karo. Nikal jao, close shave kamao.`],[`mike`,`tow`,`Diesel khatam! Crane aa rahi hai. Paise bhi jayenge, izzat bhi.`],[`mike`,`tow`,`Tank khali, ustaad. Time bhi gaya, paise bhi. Agli baar fuel bar dekho.`],[`mike`,`tow`,`Kheench ke laye hain! Maine kaha tha diesel daalo. Matlab, kehna tha.`],[`mike`,`tow`,`Crane wala hello bol raha hai. Aur kehta hai: 'Tank bharo, ustaad.'`],[`mike`,`lowFuel`,`Diesel kam hai, ustaad. Aaram se chalo, aakhri boondein chal jayengi.`],[`mike`,`lowFuel`,`Needle khali ke paas hai. Main pedal poora na dabata.`],[`mike`,`lowFuel`,`Fuel kam! Dheere chalo, hero mat bano, warna crane aayegi.`],[`mike`,`dockPerfect`,`EKDUM PERFECT! Poore yard ko bataunga. Khaaskar chai wale ko.`],[`mike`,`dockPerfect`,`Teen taare! Aap forklift to nahi ho?`],[`mike`,`dockPerfect`,`Jabardast! Yeh bay frame karwa lena chahiye.`],[`mike`,`dockPerfect`,`Perfect! Na khaarosh, na khadak. Wah ustaad!`],[`mike`,`dockPerfect`,`Seedha nishana! Customer taali baja raha hai, mujhe sunai de raha hai.`],[`mike`,`dockPerfect`,`Truck aise ghusa jaise samosa chutney mein. Perfect!`],[`mike`,`dockGood`,`Badhiya dock, ustaad. Thoda hila, par ise style bol lete hain.`],[`mike`,`dockGood`,`Dock ho gaya! Do taare. Teesra taara sharma raha hai.`],[`mike`,`dockGood`,`Customer ke liye theek, mere liye thoda chhota. Phir bhi badhiya!`],[`mike`,`dockGood`,`Bay mein bhi, aur bach ke bhi. Khush hoon.`],[`mike`,`dockGood`,`Pakka dock. Agli baar bilkul beech mein lagao.`],[`mike`,`dockGood`,`Saaf hua. Do-chaar inch aur, to perfect.`],[`mike`,`dockGood`,`Do taare, ek bhi aansu nahi. Mujhe naaz hai.`],[`mike`,`dockGood`,`Pro ki tarah back kiya, thoda wiggle swaad ke liye.`],[`mike`,`dockGood`,`Customer dhanyavaad bol raha hai. Main zor se bolta hoon.`],[`mike`,`dockBad`,`Dock ho gaya. Shayad. Yeh bay hai ya saath wala khet?`],[`mike`,`dockBad`,`Ek taara! Bay naraaz hai. Agli baar beech mein lagana.`],[`mike`,`dockBad`,`Yeh to creative parking thi. Achchi nahi, par creative.`],[`mike`,`dockBad`,`Andar aa gaye! Angle tedha hai, par aa gaye.`],[`mike`,`dockBad`,`Ustaad, bay ki lakeerein suggestion nahi hain, lakeerein hain.`],[`mike`,`dockBad`,`Gina jayega, mushkil se. Saans lo, seedha karo, dheere jao.`],[`mike`,`dockBad`,`Trala bay mein hai, zyadatar. Zyadatar bhi shuruaat hai.`],[`mike`,`dockBad`,`Chhoti bay ke liye bahut steering ho gayi.`],[`mike`,`dockBad`,`Ek taara. Forklift wala chhup gaya.`],[`mike`,`payoutOk`,`Paise bank mein, ustaad! Agla load?`],[`mike`,`payoutOk`,`Customer khush, main khush, chai bhi khush. Agla load?`],[`mike`,`payoutOk`,`Badhiya run! Chai thandi hone se pehle ek aur?`],[`mike`,`payoutOk`,`Aise hota hai kaam. Ek aur, ustaad?`],[`mike`,`payoutOk`,`Wah! Kist thodi paas aa gayi. Chalo phir.`],[`mike`,`payoutOk`,`Aap form mein ho. Ab mat ruko.`],[`mike`,`payoutBad`,`Khair. Run ho gaya. Phir ek baar, thoda shaant hokar?`],[`mike`,`payoutBad`,`Kamayi kam hui, par gaadi hamari hai. Agla!`],[`mike`,`payoutBad`,`Hamara sabse achcha nahi, ustaad. Agla load meharbaan hoga.`],[`mike`,`payoutBad`,`Kharche ne kamayi kha li. Hota hai. Naya load?`],[`mike`,`payoutBad`,`Din bura tha, driver nahi. Phir chalo.`],[`mike`,`kistPaid`,`Kist time pe! Hafte ki line: {streak}. Saini Motor Finance ne thank-you bheja hai.`],[`mike`,`kistPaid`,`Kist bhar di, ustaad. Streak {streak}. Aaj neend badhiya aayegi.`],[`mike`,`kistPaid`,`Kist clear! {streak} hafte lagataar. Chai meri taraf se.`],[`mike`,`kistPaid`,`Phir time pe. {streak} hafte! Truck aap pe naaz karta hai.`],[`mike`,`kistLate`,`Kist kam padi, ustaad. *aah* Late fee lag gayi. Saini ji ko main samjhaunga. Dheere dheere.`],[`mike`,`kistLate`,`Kist miss ho gayi. Late fee. Fikar mat karo, truck koi nahi le ja raha.`],[`mike`,`kistLate`,`Finance wale ka phone aaya tha. Maine kaha aap bahaduri mein busy ho. Late fee lag gayi.`],[`mike`,`kistLate`,`Phir kam... *aah*. Agle hafte pakad lenge, vaada.`],[`mike`,`truckPaid`,`TRUCK AAPKA HAI, ustaad! Ab koi kist nahi! Main chai mein ro raha hoon.`],[`mike`,`truckPaid`,`Poora paid! Yeh truck ab officially aapka hai. Ab naye truck ka time.`],[`mike`,`wreck`,`Truck ab truck nahi, kachumbar hai. Tow aur repair humare zimme.`],[`mike`,`wreck`,`Ustaad, gaadi haar gayi. Gehri saans lo. Theek karwa ke phir chalenge.`],[`mike`,`wreck`,`Wreck ho gaya! Koi zakhmi nahi, par truck ko lambi chai break chahiye.`],[`mike`,`unlock`,`Nayi cheez khuli! Garage jao, ustaad. Truck ko sundar banao.`],[`mike`,`unlock`,`Garage mein nayi look intezaar kar rahi hai. Aapka truck haqdaar hai.`],[`mike`,`unlock`,`Khul gaya! Main apni desk paint karta, par saahab dekh rahe hain.`],[`biji`,`biji`,`Puttar, roti khaadi?`,`Son, did you eat?`],[`biji`,`biji`,`Hauli hauli chala, puttar. Pind wich koi jaldi nahi.`,`Drive slowly, son. There is no hurry in the village.`],[`biji`,`biji`,`Rab tera bhala kare, puttar.`,`May God bless you, son.`],[`biji`,`biji`,`Ghar aake lassi pee jaayi, tere layi rakhi hai.`,`When you come home, drink the lassi I kept for you.`],[`biji`,`biji`,`Thakk gaya hovenga, puttar. Thoda aaram kar lai.`,`You must be tired, son. Take some rest.`],[`biji`,`biji`,`Tere layi ladoo bana ke rakhe ne.`,`I made ladoos for you.`],[`biji`,`biji`,`Seat belt laga lai, puttar.`,`Put your seat belt on, son.`],[`biji`,`biji`,`Paani peeta ke nahi?`,`Did you drink water or not?`],[`biji`,`biji`,`Aaj tere nanke yaad kar rahe si. Fone kar lainda.`,`Your maternal grandparents were remembering you. Give them a call.`],[`biji`,`biji`,`Gaddi da dhyan rakhi, te apna vi.`,`Take care of the truck, and yourself too.`],[`biji`,`biji`,`Mainu pata hai tu changa driver hain.`,`I know you are a good driver.`],[`biji`,`biji`,`Kalle na khaayi, sab nu puchh ke khaayi.`,`Do not eat alone, ask everyone and eat together.`],[`biji`,`biji`,`Rab Rakha, puttar. Chalda reh.`,`God protect you, son. Keep going.`],[`biji`,`biji`,`Pind wich sab theek ne. Tu chinta na kar.`,`Everyone in the village is fine. Do not worry.`],[`biji`,`biji`,`Neend poori kari? Akhan laal ho gaiyan hongiyan.`,`Did you sleep enough? Your eyes must be red.`],[`biji`,`biji`,`Tu jithe vi hove, biji di dua tere naal hai.`,`Wherever you are, Biji blessings are with you.`],[`biji`,`biji`,`Dhaabe de parathe kha laine, par ghar di roti da jawab nahi.`,`Eat parathas at the dhaba if you must, but nothing beats home roti.`],[`biji`,`biji`,`Toll layi khulle paise rakhi, puttar. Munshi kolon na mangi.`,`Keep change ready for the toll, son. Do not borrow it from the munshi.`],[`biji`,`biji`,`Nimbu mirchi taangi hai? Buri nazar ton bacha ke rakhi.`,`Did you hang the nimbu-mirchi? Keep the evil eye away.`],[`biji`,`biji`,`Chaa peeni hove te ik kappi mere layi vi.`,`If you are having chai, one cup for me too.`],[`biji`,`bijiEnd`,`Shabaash puttar! Biji nu pata si tu kar lainda.`,`Well done, son! Biji knew you could do it.`],[`biji`,`bijiEnd`,`Aaj di kamayi da ladoo mera hissa.`,`My share of today earnings is a ladoo.`],[`biji`,`bijiEnd`,`Vadhai ho, puttar. Rab sab theek rakhe.`,`Congratulations, son. May God keep everything well.`],[`biji`,`bijiEnd`,`Thoda roti shoti kha ke agla kam kari.`,`Eat something before the next job.`]].map(([e,t,n,r],i)=>({id:`${t}-${i}`,who:e,cat:t,t:n,en:r})),zh={};for(let e of Rh)(zh[e.cat]??=[]).push(e);var Bh=(e,t)=>e.replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``));function Vh(e,t,n,r){let i=zh[e];if(!i||i.length===0)return null;let a=r.slice(-8),o=i.filter(e=>!a.includes(e.id));if(o.length===0){let e=i[0],t=-1;for(let n of i){let r=a.length-a.lastIndexOf(n.id);r>t&&(t=r,e=n)}o=[e]}let s=o[Math.min(o.length-1,Math.floor(J(t)*o.length))];for(r.push(s.id);r.length>8;)r.shift();return{who:s.who,text:Bh(s.t,n),en:s.en,id:s.id}}var Hh=e=>(e<0?`-₹`:`₹`)+Math.abs(Math.round(e)).toLocaleString(`en-IN`),Uh=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Wh=e=>`★`.repeat(e)+`☆`.repeat(Math.max(0,3-e)),Gh=class{h;onBind;root;hud;screen;toasts;radio;comboEl;timers=[];lastCombo=-1;shaveUntil=0;flashShave(e){this.shaveUntil=performance.now()+1300;let t=this.comboEl.querySelector(`#h-shave`);t&&(t.textContent=e),this.comboEl.classList.remove(`pop`),this.comboEl.offsetWidth,this.comboEl.classList.add(`pop`)}radioT=0;lastAssist=``;site=!1;constructor(e,t,n){this.h=t,this.onBind=n,this.root=e,e.innerHTML=`
      <div class="hud hidden" id="hud">
        <div class="top">
          <div class="pill" id="h-clock"><small>Time</small><span id="h-time">Mon 06:00</span><span id="h-due"></span></div>
          <div class="pill"><small>Fuel</small><div class="bar fuel"><i id="h-fuel"></i></div><small style="margin-top:4px">Truck</small><div class="bar dmg"><i id="h-dmg"></i></div><div id="h-cargo-wrap"><small style="margin-top:4px">Cargo</small><div class="bar"><i id="h-cargo"></i></div></div></div>
          <div class="pill" style="min-width:130px"><small id="h-unl-name">Next unlock</small><div class="bar unlock"><i id="h-unl"></i></div></div>
        </div>
        <div class="hint" id="h-hint"></div>
        <div class="combo" id="h-combo"><b id="h-mult">x1.2</b><span id="h-shave">COMBO</span><div class="meter"><i id="h-meter"></i></div></div>
        <div class="toasts" id="toasts"></div>
        <div class="radio hidden" id="radio"><div class="face" id="r-face">MJ</div><div><b id="r-who">Munshi ji</b><span id="r-txt"></span><div id="r-en" style="opacity:.65;font-size:12px"></div></div></div>
        <div class="assist hidden" id="assist"></div>
        <div class="speed"><b id="h-spd">0</b><span>km/h</span><span class="gear" id="h-gear">D</span></div>
      </div>
      <div class="touch" id="touch">
        <div class="tbtn left" data-a="left">&#9664;</div><div class="tbtn right" data-a="right">&#9654;</div>
        <div class="tbtn brake" data-a="brake">BRAKE<br>REV</div><div class="tbtn gas" data-a="gas">GAS</div>
        <div class="tbtn horn" data-a="horn">HORN</div>
        <div class="tbtn cam" id="t-cam">CAM</div><div class="tbtn pause" id="t-pause">II</div>
      </div>
      <div class="flash" id="flash"></div>
      <div id="screen"></div>
      <div class="fade" id="fade"></div>
      <div class="rotate">Rotate your phone to landscape<br>to drive the truck</div>`,this.hud=e.querySelector(`#hud`),this.screen=e.querySelector(`#screen`),this.toasts=e.querySelector(`#toasts`),this.radio=e.querySelector(`#radio`),this.comboEl=e.querySelector(`#h-combo`),e.querySelectorAll(`.tbtn[data-a]`).forEach(e=>this.onBind(e,e.dataset.a)),e.querySelector(`#t-cam`).addEventListener(`pointerdown`,()=>this.h.camera()),e.querySelector(`#t-pause`).addEventListener(`pointerdown`,()=>this.h.pause()),this.setTouchVisible(!1)}q(e){return this.root.querySelector(e)}setTouchVisible(e){this.q(`#touch`).classList.toggle(`hidden`,!e)}showHud(e){this.hud.classList.toggle(`hidden`,!e)}update(e){this.q(`#h-spd`).textContent=String(Math.round(e.kmh)),this.q(`#h-gear`).textContent=e.gear,this.q(`#h-fuel`).style.width=Math.round(e.fuel*100)+`%`,this.q(`#h-dmg`).style.width=Math.round(e.dmg*100)+`%`,this.q(`#h-cargo-wrap`).classList.toggle(`hidden`,!e.fragile),this.q(`#h-cargo`).style.width=Math.round(Math.max(0,e.cargo)*100)+`%`,this.q(`#h-time`).textContent=e.clock+` `;let t=this.q(`#h-due`);t.textContent=e.late?`LATE`:`due in ${Math.max(0,Math.ceil(e.due))} min`,this.q(`#h-clock`).classList.toggle(`late`,e.late||e.due<5),this.q(`#h-hint`).textContent=e.hint,this.q(`#h-unl`).style.width=Math.round(e.unlockPct*100)+`%`,this.q(`#h-unl-name`).textContent=e.unlockName,this.comboEl.classList.toggle(`show`,e.comboIdx>0),e.comboIdx>0&&(this.q(`#h-mult`).textContent=`x`+e.comboMult,this.q(`#h-meter`).style.width=Math.round(e.comboMeter*100)+`%`,this.shaveUntil&&performance.now()>this.shaveUntil&&(this.shaveUntil=0,this.q(`#h-shave`).textContent=`COMBO`)),this.lastCombo;let n=this.q(`#assist`);n.classList.toggle(`hidden`,!e.assist),e.assist&&e.assist!==this.lastAssist&&(n.innerHTML=e.assist,this.lastAssist=e.assist),this.radioT-=1/60,this.radioT<0&&this.radio.classList.add(`hidden`)}toast(e,t=``,n=!1){let r=document.createElement(`div`);for(r.className=`toast `+t+(n?` big`:``),r.textContent=e,this.toasts.appendChild(r),setTimeout(()=>r.remove(),1700);this.toasts.children.length>3;)this.toasts.firstElementChild.remove()}say(e){this.q(`#r-who`).textContent=e.who===`mike`?`Munshi ji, Jaggi & Sons`:`Biji`,this.q(`#r-face`).textContent=e.who===`mike`?`MJ`:`B`,this.radio.classList.toggle(`biji`,e.who===`biji`),this.q(`#r-txt`).textContent=e.text,this.q(`#r-en`).textContent=e.en?`(`+e.en+`)`:``,this.radio.classList.remove(`hidden`),this.radioT=e.en?6.2:5,this.radioT=e.en?6.5:5}flash(){let e=this.q(`#flash`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`)}fade(e){this.q(`#fade`).classList.toggle(`on`,e)}clearScreen(){this.timers.forEach(e=>clearTimeout(e)),this.timers=[],this.screen.innerHTML=``}panel(e,t=``){this.clearScreen();let n=document.createElement(`div`);return n.className=`screen `+t,n.innerHTML=e,this.screen.appendChild(n),n}bind(e,t){e.querySelectorAll(`[data-do]`).forEach(e=>e.addEventListener(`click`,()=>{t[e.dataset.do]?.()}))}title(e,t){let n=this.site?`<a class="link" href="../">&larr; All games</a>`:``,r=this.panel(`${n}<div class="panel title-art" style="max-width:460px">
      <h1>Desi Trucker</h1><div style="font-size:24px;font-weight:900;margin-top:-6px">Pindan Wale</div>
      <p class="tagline">Hitch the trala. Haul it down GT Road. Shave past the traffic. Back it into the bay. Chalo, Pindan Wale!</p>
      <div class="btns">
        <button class="btn primary" data-do="play" id="b-play">${t?`Continue your load`:`Play`}</button>
        ${t?`<button class="btn" data-do="board">Load board</button>`:``}
        <button class="btn" data-do="garage" id="b-garage">Garage</button>
        <button class="btn small" data-do="mute">${e.mute?`Sound: off`:`Sound: on`}</button>
        <button class="btn small" data-do="quality">${e.low?`Quality: low`:`Quality: high`}</button>
      </div>
      <p class="sub" style="margin-top:12px">W/S or arrows to drive, A/D to steer, hold S to reverse, H horn, C camera, Space handbrake. On a phone: use the on-screen pads.</p>
      <p class="sub">Truck loan left: ${Hh(e.loan)}. Streak: ${e.streak} week${e.streak===1?``:`s`}.</p>
    </div>`,`left`);this.bind(r,{play:()=>this.h.play(),board:()=>this.h.board(),garage:()=>this.h.garage(),mute:()=>this.h.mute(),quality:()=>this.h.quality()})}board(e,t,n,r,i){let a=wh(e),o=Math.min(1,e.cash/a),s=l.loadsPerWeek-e.loadsInWeek,c=t.map((e,t)=>{let n=Yu[e.dest];return`<button class="card" data-do="pick${t}" id="offer-${t}"><h3>${Uh(e.cargoName)}</h3>
        <div class="pay">${Hh(e.base)}</div>
        <div class="meta">To <b>${Uh(n.name)}</b><br>Deadline ${e.deadlineMin} min<br><span class="tag ${e.risk.toLowerCase()}">${Uh(e.risk)}</span> ${Uh(i(e.dest))}</div></button>`}).join(``),u=n?`<div class="kist"><b>Next unlock:</b> ${Uh(n.u.name)} &middot; ${n.short} RP to go<div class="bar unlock" style="background:#ddd;height:10px"><i style="width:${Math.round(n.progress*100)}%"></i></div></div>`:``,d=this.panel(`<div class="panel">
      <h2>Load board &middot; Jaggi &amp; Sons Transport Co.</h2>
      <p class="sub">${r?Uh(r.text)+(r.en?` (`+Uh(r.en)+`)`:``):`Ustaad, pick a load.`}</p>
      <div class="kist"><b>Kist (EMI to Saini Motor Finance)</b> ${Hh(a)} due on Friday &middot; ${s} load${s===1?``:`s`} left this week &middot; you have ${Hh(e.cash)}
        <div class="bar"><i style="width:${Math.round(o*100)}%"></i></div>
        <small>Truck loan left ${Hh(e.loan)} &middot; on-time streak ${e.streak}${e.arrears>0?` &middot; late fees owed `+Hh(e.fees):``}</small></div>
      ${u}
      <div class="offers">${c}</div>
      <div class="row end" style="margin-top:10px"><button class="btn small" data-do="garage">Garage</button><button class="btn small" data-do="title">Menu</button></div>
    </div>`),f={garage:()=>this.h.garage(),title:()=>this.h.resume()};t.forEach((e,t)=>{f[`pick`+t]=()=>this.h.pick(t)}),this.bind(d,f)}payout(e,t,n,r,i,a,o,s){let c=t.failed?``:r.newBestPay?`New personal best here! (was ${r.prevBestPay>0?Hh(r.prevBestPay):`none`})`:`Your best at ${Uh(Yu[n.dest].town)}: ${Hh(r.prevBestPay)} ${Wh(r.prevBestDock)} &middot; this run ${Hh(t.net)} (${Hh(t.net-r.prevBestPay)})`,u=this.panel(`<div class="panel payout" style="max-width:640px"><h2>${t.failed?`Truck wrecked`:`Delivered to `+Uh(Yu[n.dest].name)}</h2>
      <div class="cols"><div class="lines" id="lines"></div>
      <div id="after" class="hidden">
        <p class="sub" style="font-style:italic">${Uh(s)}</p>
        <div class="stat-row"><span>${Uh(c)}</span></div>
        <div class="kist"><b>Kist:</b> ${r.weekEnded?r.kistMissed?`missed (${Hh(r.kistDue)}), late fee added`:`paid ${Hh(r.kistPaid)} on time!`:`${l.loadsPerWeek-e.loadsInWeek} load${l.loadsPerWeek-e.loadsInWeek===1?``:`s`} to Friday, ${Hh(wh(e))} due`} &middot; cash ${Hh(e.cash)}
          <div class="bar"><i style="width:${Math.round(Math.min(1,e.cash/wh(e))*100)}%"></i></div><small>Truck loan left ${Hh(e.loan)}</small></div>
        ${i?`<div class="kist"><b>+${t.rpGain} RP.</b> Next unlock: ${Uh(i.u.name)} &middot; <b>${i.short} RP to go</b><div class="bar unlock" style="background:#ddd;height:10px"><i id="unl-fill" style="width:0%"></i></div></div>`:``}
        ${r.truckPaid?`<div class="kist" style="background:#fff2b3"><b>TRUCK HUNN APNA!</b> The loan is paid off. A new truck tier starts, and the gold Sona Truck paint is waiting in the garage.</div>`:``}
        <div class="row center" style="margin-top:8px"><button class="btn go" data-do="next" id="b-next">Next load</button><button class="btn primary" data-do="again" id="b-again">Run it again</button>${t.failed?``:`<button class="btn small" data-do="share" id="b-share">Share</button>`}<button class="btn small" data-do="garage">Garage</button><span class="share-msg" id="share-msg"></span></div>
      </div></div></div>`);this.bind(u,{next:()=>this.h.next(),again:()=>this.h.again(),share:()=>this.h.share(),garage:()=>this.h.garage()});let d=u.querySelector(`#lines`),f=(e,t)=>{let n=document.createElement(`div`);n.className=`ln `+(e.kind===`minus`||e.amount<0?`neg `:``)+(e.kind===`mult`?`mult `:``)+(e.kind===`total`?`total `:``),n.innerHTML=`<span>${Uh(e.label)}</span><b>${e.kind===`total`?Hh(e.amount):(e.amount>=0?`+`:``)+Hh(e.amount)}</b>`,d.appendChild(n),a(e.kind,t)},p=350;t.lines.forEach((e,t)=>{this.timers.push(window.setTimeout(()=>f(e,t),p)),p+=e.kind===`mult`?700:e.kind===`total`?500:360}),this.timers.push(window.setTimeout(()=>{u.querySelector(`#after`).classList.remove(`hidden`);let e=u.querySelector(`#unl-fill`);e&&i&&(e.style.transition=`width .9s ease-out`,requestAnimationFrame(()=>{e.style.width=Math.round(i.progress*100)+`%`})),o()},p+1e3))}unlockReveal(e,t,n){let r=e[0],i=ch[r],a=e.slice(1),o=this.panel(`<div class="panel unlock-pop" style="max-width:420px"><div class="big">&#127881;</div><h2>Unlocked: ${Uh(i.name)}</h2><p class="sub">${Uh(i.blurb)}</p>
      <p class="sub">Your truck is on the right. Tap Apply now to see it.</p>
      <div class="row center"><button class="btn go" data-do="apply" id="b-apply">Apply now</button><button class="btn" data-do="ok" id="b-ok">Continue</button></div></div>`,`left`);this.bind(o,{apply:()=>{t(r);let e=o.querySelector(`#b-apply`);e.textContent=`Applied!`,e.disabled=!0},ok:()=>{a.length?this.unlockReveal(a,t,n):n()}})}garage(e,t){let n=t=>e.unlocked.includes(t),r=zp.map(t=>{let r=t.id===`pindan`||n(`paint:`+t.id),i=e.equipped.paint===t.id,a=ch[`paint:`+t.id];return`<button class="item ${i?`on`:``} ${r?``:`locked`}" data-do="paint:${t.id}" ${r?``:`disabled`}><span class="swatch" style="background:${t.cab}"></span><span class="swatch" style="background:${t.trailer}"></span>${Uh(t.name)}<small>${r?i?`Applied`:`Tap to apply`:`Locked: `+(a&&a.cost<1e9?a.cost+` RP`:`pay off the truck`)}</small></button>`}).join(``),i=sh.filter(e=>e.kind===`acc`).map(t=>{let r=t.id.split(`:`)[1],i=n(t.id),a=e.equipped.acc.includes(r);return`<button class="item ${a?`on`:``} ${i?``:`locked`}" data-do="acc:${r}" ${i?``:`disabled`}>${Uh(t.name)}<small>${i?a?`On`:`Off`:`Locked: `+t.cost+` RP`}</small></button>`}).join(``),a=uh.map(t=>{let r=t.id===`air`||n(`horn:`+t.id),i=e.equipped.horn===t.id,a=ch[`horn:`+t.id];return`<button class="item ${i?`on`:``} ${r?``:`locked`}" data-do="horn:${t.id}" ${r?``:`disabled`}>${Uh(t.name)}<small>${r?i?`Selected, tap to hear`:`Tap to select`:`Locked: `+(a?.cost??0)+` RP`}</small></button>`}).join(``),o=Object.keys(mh).map(t=>{let n=mh[t],r=e.upgrades[t],i=r>=n.costs.length,a=i?0:n.costs[r],o=n.read(r),s=i?o:n.read(r+1);return`<button class="item ${i||e.cash<a?`locked`:``}" data-do="buy:${t}" ${i||e.cash<a?`disabled`:``}>${n.name} L${r}<small>${o} &rarr; ${s} ${n.unit}</small><small>${i?`Maxed`:Hh(a)}</small></button>`}).join(``),s=this.panel(`<div class="overlay-garage"><div class="panel" style="width:min(96vw,1000px)">
      <div class="row" style="justify-content:space-between"><h2 style="margin:0">Garage</h2><span>Cash ${Hh(e.cash)} &middot; ${e.rp} RP</span><button class="btn go" data-do="close" id="b-close">Done</button></div>
      <p class="sub">${Uh(t)}</p>
      <b>Paint</b><div class="garage-grid">${r}</div>
      <b>Decals and trims</b><div class="garage-grid">${i}</div>
      <b>Horn tune</b><div class="garage-grid">${a}</div>
      <b>Upgrades</b> <small>(paid from your cash, so mind the kist)</small><div class="garage-grid">${o}</div>
    </div></div>`);s.style.background=`none`,s.style.display=`block`,s.style.pointerEvents=`none`;let c={close:()=>this.h.closeGarage()};s.querySelectorAll(`[data-do]`).forEach(e=>{let t=e.dataset.do;if(t.includes(`:`)){let[e,n]=t.split(`:`);c[t]=()=>e===`buy`?this.h.buy(n):this.h.equip(e,n)}}),this.bind(s,c)}pause(e){let t=this.panel(`<div class="panel" style="max-width:420px"><h2>Paused</h2>
      <div class="row"><button class="btn go" data-do="resume" id="b-resume">Resume</button><button class="btn" data-do="restart">Restart load</button><button class="btn" data-do="abandon">Abandon load (-${Hh(l.abandonFee)})</button>
      <button class="btn small" data-do="mute">${e.mute?`Sound: off`:`Sound: on`}</button><button class="btn small" data-do="quality">${e.low?`Quality: low`:`Quality: high`}</button></div></div>`);this.bind(t,{resume:()=>this.h.resume(),restart:()=>this.h.restart(),abandon:()=>this.h.abandon(),mute:()=>this.h.mute(),quality:()=>this.h.quality()})}};new URLSearchParams(location.search);var Kh=!1,qh=!0,Jh=document.getElementById(`game`),Yh=document.getElementById(`ui`),Z=Fh(),Xh=new oh(Jh,Z.low),Zh=new ae,Qh=x(Z.mute),Q=_f(Z.seed),$h=Lh(),eg=hd(Date.now()&65535),tg=Kh,ng=`title`,rg=`title`,ig=[],ag=1,og=null,sg=-99,cg=0,lg=0,ug=70+Math.random()*40,dg=null,fg=[],pg=new Set,mg=0,hg=`ontouchstart`in window||navigator.maxTouchPoints>0||Kh,$=new Gh(Yh,{play:()=>{Qh.unlock(),Z.active?Fg():Dg()},board:()=>{Qh.unlock(),Dg()},garage:()=>Og(),mute:()=>{Z.mute=!Z.mute,Qh.setMuted(Z.mute),Ih(Z),Sg()},quality:()=>{Z.low=!Z.low,Xh.setLow(Z.low),Ih(Z),Sg()},pick:e=>{let t=ig[e];t&&Pg(t)},next:()=>Hg(()=>Dg()),again:()=>Hg(()=>Ig()),share:()=>Ug(),closeGarage:()=>kg(),resume:()=>{ng===`pause`?zg():Eg()},pause:()=>Rg(),abandon:()=>Lg(),restart:()=>{Z.active&&($.clearScreen(),Ig())},equip:(e,t)=>Ag(e,t),buy:e=>{gh(Z,e)&&(Qh.play(`coin`),Ih(Z),Og(!0))},camera:()=>Xh.setCamMode((Xh.camMode+1)%Xh.camModes)},(e,t)=>Zh.bind(e,t));$.site=qh,$.setTouchVisible(!1),hg&&document.body.classList.add(`touch-on`);var gg=()=>{Qh.unlock()};window.addEventListener(`pointerdown`,gg,{passive:!0}),window.addEventListener(`keydown`,gg);var _g=()=>hh(Z),vg=()=>Z.totalLoads<2;function yg(){return{paint:Z.equipped.paint,acc:Z.equipped.acc,horn:Z.equipped.horn}}function bg(){Xh.setLook(yg())}function xg(e,t={},n=!1){let i=Q.load?{cargo:Q.load.cargoName,dest:Yu[Q.load.dest].town,mins:Q.load.deadlineMin}:{},a=Vh(e,eg,{limit:r.limitKmh,...i,...t},Z.hist);return a?(ng===`play`&&(n||cg-sg>4.2)&&($.say(a),Qh.play(`radio`),sg=cg),a):null}function Sg(){ng===`title`?Eg():ng===`pause`&&$.pause(Z)}function Cg(){return dh(Z.rp,Z.unlocked)}function wg(){let e=[`Mon`,`Tue`,`Wed`,`Thu`][Math.min(3,Z.loadsInWeek)],t=Math.floor(360+Q.m.min);return`${e} ${String(Math.floor(t/60)%24).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}var Tg=e=>{let t=e;return Z.bestDock[t]>0?`Your best: ${`★`.repeat(Z.bestDock[t])}${`☆`.repeat(3-Z.bestDock[t])}`:`No best yet`};function Eg(){ng=`title`,yf(Q,null,0,_g(),!1,Z.seed),bg(),Xh.garage=!0,Xh.snapCamera(),$.showHud(!1),$.setTouchVisible(!1),Qh.engine(!1),$.title(Z,!!Z.active)}function Dg(){ng=`board`,ig=xh(Z),yf(Q,null,0,_g(),!1,Z.seed),Xh.garage=!0,$.showHud(!1),$.setTouchVisible(!1),Qh.engine(!1);let e=Vh(`board`,eg,{},Z.hist);$.board(Z,ig,Cg(),e,Tg),Qh.play(`click`)}function Og(e=!1){e||(rg=ng===`play`?`title`:ng);let t=ng;ng=`garage`,t!==`garage`&&t!==`payout`&&yf(Q,null,0,_g(),!1,Z.seed),Xh.garage=!0,$.showHud(!1),$.garage(Z,`Tap a paint, decal or horn. Your truck updates live, Pindan Wale style.`)}function kg(){Ih(Z),rg===`board`?Dg():rg===`payout`&&dg?(ng=`payout`,Vg()):Eg()}function Ag(e,t){if(e===`paint`)Z.equipped.paint=t;else if(e===`horn`)Z.equipped.horn=t,Qh.unlock(),Qh.horn(t,!0),setTimeout(()=>Qh.horn(t,!1),500);else{let e=Z.equipped.acc.indexOf(t);e>=0?Z.equipped.acc.splice(e,1):Z.equipped.acc.push(t)}Qh.play(`click`),bg(),Ih(Z),Og(!0)}function jg(){let e=Q.m;return{load:Q.load,cp:e.cp,min:e.min,truckDmg:e.truckDmg,cargoDmg:e.cargoDmg,tickets:e.tickets,towFees:e.towFees,towCount:e.towCount,nearPeak:e.near.peak,nearBank:e.near.bank,nearCount:e.near.count,nearClosest:e.near.closest,fuelUsed:e.fuelUsed,hitchedOnce:e.hitchedOnce}}function Mg(){Q.load&&Q.phase!==`docked`&&Q.phase!==`payout`&&Q.phase!==`failed`&&(Z.active=jg(),Ih(Z))}function Ng(){ng=`play`,Object.assign($h,Lh()),Xh.garage=!1,Xh.snapCamera(),$.clearScreen(),$.showHud(!0),$.setTouchVisible(hg),Qh.unlock(),Qh.engine(!0),pg=new Set,sg=-99,ug=60+Math.random()*40}function Pg(e){Z.lastLoad=e,yf(Q,e,0,_g(),vg(),Z.seed+Z.totalLoads),Z.active=jg(),Ih(Z),bg(),Ng(),xg(`accept`,{cargo:e.cargoName,dest:Yu[e.dest].town,mins:e.deadlineMin},!0)}function Fg(){let e=Z.active;if(!e)return Dg();yf(Q,e.load,e.cp,_g(),vg(),Z.seed+Z.totalLoads);let t=Q.m;t.min=e.min,t.truckDmg=e.truckDmg,t.cargoDmg=e.cargoDmg,t.tickets=e.tickets,t.towFees=e.towFees,t.towCount=e.towCount,t.near.peak=e.nearPeak,t.near.bank=e.nearBank,t.near.count=e.nearCount,t.near.closest=e.nearClosest,t.fuelUsed=e.fuelUsed,t.hitchedOnce=e.hitchedOnce,bg(),Ng(),$.toast(`Chalo, wapas road pe`,`good`)}function Ig(){let e=Z.lastLoad??Q.load;if(!e)return Dg();yf(Q,e,1,_g(),!1,Z.seed+Z.totalLoads+7),Z.active=jg(),Ih(Z),bg(),Ng(),$.toast(`Ek baar phir!`,`good`)}function Lg(){Q.load&&(Z.cash=Math.max(0,Z.cash-l.abandonFee),Z.active=null,Ih(Z),$.toast(`Load chhod diya, -${Hh(l.abandonFee)}`,`bad`),Eg())}function Rg(){ng===`play`?(ng=`pause`,$.pause(Z),Qh.engine(!1),Qh.horn(Z.equipped.horn,!1),Mg()):ng===`pause`&&zg()}function zg(){ng=`play`,$.clearScreen(),Qh.engine(!0)}function Bg(e){if(!Q.load)return;let t=Q.load,n=Q.m,r=Sh(t,{min:n.min,truckDmg:n.truckDmg,cargoDmg:n.cargoDmg,tickets:n.tickets,towFees:n.towFees,nearBank:n.near.bank,nearCount:n.near.count,nearPeak:n.near.peak,fuelUsed:n.fuelUsed},n.dock.result,e,Z.streak),i=Th(Z,r,t);Z.active=null,Z.lastLoad=t,Ih(Z),dg={po:r,res:i,load:t},fg=i.unlocked.filter(e=>ch[e]),ng=`payout`,$.showHud(!1),$.setTouchVisible(!1),Qh.engine(!1),Vg()}function Vg(){if(!dg)return;let{po:e,res:t,load:n}=dg,r=(Math.random()<.3?Vh(`bijiEnd`,eg,{},Z.hist):null)??Vh(t.kistMissed?`kistLate`:t.weekEnded&&t.kistPaid?`kistPaid`:t.truckPaid?`truckPaid`:e.failed?`wreck`:e.net>18e3?`payoutOk`:`payoutBad`,eg,{streak:Z.streak},Z.hist);Xh.garage=!0,$.payout(Z,e,n,t,Cg(),e=>{Qh.play(e===`mult`?`slam`:e===`total`?`total`:`coin`)},()=>{Qh.play(`click`),fg.length&&$.toast(`New unlock!`,`good`)},r?(r.who===`biji`?`Biji: `:`Munshi ji: `)+r.text+(r.en?` (`+r.en+`)`:``):``)}function Hg(e){if(fg.length){let t=fg.slice();fg=[],Qh.play(`unlock`),$.unlockReveal(t,e=>{let[t,n]=e.split(`:`);t===`paint`?Z.equipped.paint=n:t===`horn`?Z.equipped.horn=n:t===`acc`&&!Z.equipped.acc.includes(n)&&Z.equipped.acc.push(n),bg(),Ih(Z)},e)}else e()}function Ug(){if(!dg)return;let{po:e,load:t}=dg,n=Yu[t.dest],r=`${e.stars===3?`Ekdum perfect dock`:`Docked`} ${`★`.repeat(e.stars)}${e.mult>1?` + x`+e.mult+` combo`:``}, ${Hh(e.net)} load to ${n.town}, Desi Trucker: Pindan Wale!`,i=location.href.split(`?`)[0],a=document.getElementById(`share-msg`),o=navigator;o.share?o.share({text:r,url:i}).catch(()=>void 0):(window.open(`https://wa.me/?text=`+encodeURIComponent(r+` `+i),`_blank`),a&&(a.textContent=`Opening WhatsApp`))}function Wg(e,t){og={scale:e,left:t}}function Gg(e){switch(Q.m.near,e.k){case`near`:{let t=e.n??1;Qh.play(`near`,t/4),$.flashShave(t>=3?`BAAL BAAL BACHE!!`:`BAAL BAAL BACHE!`),Xh.shake=Math.max(Xh.shake,(e.m??1)<a.perfectGap?.5:.2),(e.m??1)<a.perfectGap&&Wg(.35,.08),t>=3?xg(`nearBig`,{mult:a.mults[t]}):Math.random()<.45&&xg(`near`);break}case`comboLost`:Qh.play(`lost`),$.toast(`Combo toot gaya!`,`bad`),xg(`comboLost`);break;case`crash`:Qh.play(`crunch`),Xh.shake=1,$.flash(),Xh.burst(`crash`,e.x??Q.truck.x,e.y??Q.truck.y),e.s===`car`&&$.toast(`Khadak!`,`bad`),xg(`crash`);break;case`hitched`:Qh.play(`thunk`),$.toast(`Trala lag gaya!`,`good`),xg(`hitch`,{},!0),Mg();break;case`cp`:Mg(),e.n===1&&Z.totalLoads<3&&$.toast(`Overtake close for a combo. H is the horn: it moves slow vehicles out of your lane.`,`good`),e.n===3&&Z.totalLoads<3&&$.toast(`Turn round in the yard, then reverse into the bay`,`good`);break;case`dockZone`:$.toast(`Back it into the bay`,`good`);break;case`docked`:{let t=e.n??1;if(Qh.play(`dock`),t===3){Wg(.25,.6),Qh.play(`perfect`),Qh.horn(Z.equipped.horn,!0),setTimeout(()=>Qh.horn(Z.equipped.horn,!1),1100),$.toast(`EKDUM PERFECT!`,`good`,!0);let e=Yu[Q.load.dest];Xh.burst(`confetti`,e.bx,e.by-10),xg(`dockPerfect`,{},!0)}else $.toast(`Docked `+`★`.repeat(t),`good`,!0),xg(t===2?`dockGood`:`dockBad`,{},!0);break}case`ticket`:Qh.play(`siren`),$.toast(`Challan! -`+Hh(l.ticketFee),`bad`,!0),$.flash(),xg(`ticket`,{kmh:e.n??0},!0);break;case`tow`:Qh.play(`tow`),$.toast(`Crane aayi! -`+Hh(l.towFee),`bad`,!0),xg(`tow`,{},!0),$.fade(!0),setTimeout(()=>$.fade(!1),700),Mg();break;case`lateWarn`:xg(`lateWarn`),$.toast(`5 minute bache`,`bad`);break;case`late`:xg(`late`),$.toast(`Late ho rahe ho`,`bad`);break;case`honkBack`:$.toast(`Horn ka jawab!`,`bad`),Qh.play(`moose`,0),xg(`honkBack`);break;case`moose`:Qh.play(`moose`),xg(`moose`,{},!0);break;case`lowFuel`:$.toast(`Diesel kam hai`,`bad`),xg(`lowFuel`);break;case`cone`:cg-mg>.15&&(Qh.play(`thunk`),mg=cg);break;case`wreck`:$.toast(`Truck tut gaya!`,`bad`,!0),Qh.play(`crunch`),xg(`wreck`,{},!0),setTimeout(()=>{ng===`play`&&Bg(!0)},1600);break;case`finaleDone`:Bg(!1)}}function Kg(){let e=Q.truck,t=Cg(),n=Q.load,r=n?Yu[n.dest]:null,i=``;n&&r&&(i=Q.phase===`docked`?`Docked!`:e.hitched?Q.phase===`dock`?`Reverse into the glowing bay, keep the trailer between the lines`:e.y>30&&e.x>r.exitX+60?e.y>r.by-130?`Turn around in the yard, then reverse into the bay`:`Follow the road to `+r.name:e.x<r.exitX-450||e.y<30?`Take the NH-44 highway, then the exit to `+r.town:`Take the exit to `+r.town+` (left lane)`:`Reverse under the trala: hold S, steer to line up the yellow slot`);let o=null;if(Q.phase===`dock`&&n&&r){let t=ff(e,r),n=re(e),i=Math.cos(e.phi+Math.PI),a={x:Math.sin(e.phi+Math.PI),y:-i},s=(r.bx-n.x)*a.x;o=`<span class="arrow">${s>.15?`&rarr;`:s<-.15?`&larr;`:`&#10003;`}</span><span>Offset ${Math.abs(t.lat).toFixed(1)} m</span><span>Angle ${t.angDeg.toFixed(0)}&deg;</span><span>${Math.max(0,t.depth).toFixed(0)} m in</span>`}return{kmh:ie(e.v),gear:e.v<-.1?`R`:`D`+e.gearNo,fuel:e.fuel/Q.tune.tank,dmg:Q.m.truckDmg/100,clock:wg(),due:n?n.deadlineMin-Q.m.min:0,late:n?Q.m.min>n.deadlineMin:!1,hint:i,lowFuel:Q.m.lowFuel,comboMult:a.mults[Q.m.near.idx],comboIdx:Q.m.near.idx,comboMeter:Q.m.near.idx>0?Math.max(0,Q.m.near.meter/a.bleed):0,unlockPct:t?t.progress:1,unlockName:t?`${t.u.name}: ${t.short} RP`:`All unlocked`,cargo:1-Q.m.cargoDmg/100,fragile:!!n?.fragile,assist:o,showHud:!0}}function qg(){let e=Zh.actions();return Xh.revBlend>.55&&Q.truck.v<-.1&&(e.steer=-e.steer),e}var Jg=0,Yg=performance.now(),Xg=!1,Zg={frames:0,sum:0,done:!1};function Qg(e){if(Zg.done||Z.low||tg||(Zg.frames++,Zg.frames<=90)||(Zg.sum+=e,Zg.frames<210))return;let t=Zg.sum/120;Zg.frames=90,Zg.sum=0,t>1/38&&(Zg.done=!0,Z.low=!0,Xh.setLow(!0),Ih(Z),$.toast(`Quality set to low for a smoother drive. Change it on the title screen.`,`good`))}function $g(e){let n=Math.min(.1,(e-Yg)/1e3);Yg=e,cg+=n;for(let e of Zh.consume())if(e===`camera`&&ng===`play`)Xh.setCamMode((Xh.camMode+1)%Xh.camModes);else if(e===`pause`)Rg();else if(e.startsWith(`pick`)&&ng===`board`){let t=ig[Number(e.slice(4))];t&&Pg(t)}else e===`mute`?(Z.mute=!Z.mute,Qh.setMuted(Z.mute),Ih(Z)):e===`confirm`&&Yh.querySelector(`#b-play,#b-next,#b-apply,#b-resume`)?.click();if(og&&(ag=og.scale,og.left-=n,og.left<=0&&(og=null,ag=1)),ng===`play`){Qg(n),Jg+=n*ag;let e=0;for(;Jg>=.016666666666666666&&e<6;){for(let e=0;e<1;e++)Af(Q,qg(),t);Jg-=t,e++}e===6&&(Jg=0),Qh.engine(!0);let r=Zh.actions();r.horn!==Xg&&(Qh.horn(Z.equipped.horn,r.horn),Xg=r.horn),Qh.setEngine(ie(Q.truck.v),r.gas,Q.truck.v<-.1),Qh.drive(Q.truck,Q.offroad);for(let e of Q.events.splice(0))Gg(e);if(Q.moose.forEach((e,t)=>{e.active&&!pg.has(t)&&(pg.add(t),xg(`moose`,{},!0),Qh.play(`moose`))}),lg+=n,ug-=n,lg>30&&(lg=0,Mg()),ug<0&&Q.phase===`drive`){ug=70+Math.random()*50;let e=Vh(`biji`,eg,{},Z.hist);e&&($.say(e),sg=cg,Qh.play(`radio`))}$.update(Kg())}else(ng===`title`||ng===`board`||ng===`garage`||ng===`payout`)&&(Q.events.length=0);Xh.update(Q,+n,cg),Xh.render(),requestAnimationFrame($g)}window.addEventListener(`resize`,()=>Xh.resize()),window.addEventListener(`beforeunload`,()=>{ng===`play`&&Mg()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&ng===`play`&&Rg()});async function e_(){bg(),Eg(),requestAnimationFrame($g)}e_();