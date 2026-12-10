(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const pe=22,Ds=6.6,ao={1:{id:"1",nest:"a",shape:"seabird",name:"Marbled Murrelet",scientific:"Brachyramphus marmoratus",status:"WA State Endangered",color:"#6b4936",accent:"#f7ebd4",emoji:"🐦",fact:"Nests high in ancient coastal old-growth mossy branches near Bellingham Bay."},2:{id:"2",nest:"b",shape:"puffin",name:"Tufted Puffin",scientific:"Fratercula cirrhata",status:"WA State Endangered",color:"#252834",accent:"#ff8a24",emoji:"🐧",fact:"Golden eyebrow plumes & bright orange beak; nests on Salish Sea sea stacks."},3:{id:"3",nest:"c",shape:"owl",name:"Northern Spotted Owl",scientific:"Strix occidentalis caurina",status:"WA State Endangered",color:"#69442c",accent:"#fff3df",emoji:"🦉",fact:"Iconic quiet predator of ancient Hoh & Olympic old-growth canopies."},4:{id:"4",nest:"d",shape:"fisher",name:"Pacific Fisher",scientific:"Pekania pennanti",status:"WA State Endangered",color:"#4f3524",accent:"#d6a468",emoji:"🦡",fact:"Reintroduced agile rainforest tree-climber with a long plush tail."},5:{id:"5",nest:"e",shape:"frog",name:"Oregon Spotted Frog",scientific:"Rana pretiosa",status:"WA State Endangered",color:"#5fa343",accent:"#e8564a",emoji:"🐸",fact:"WA’s most aquatic wetland frog, basking along cool mountain tarns."},6:{id:"6",nest:"f",shape:"turtle",name:"Western Pond Turtle",scientific:"Actinemys marmorata",status:"WA State Endangered",color:"#4f6d3a",accent:"#f2c14e",emoji:"🐢",fact:"Once nearly lost in Washington; protected along sunlit freshwater lakes."},7:{id:"7",nest:"g",shape:"wolf",name:"Gray Wolf",scientific:"Canis lupus",status:"WA State Endangered",color:"#88949e",accent:"#eef3f7",emoji:"🐺",fact:"Roaming back across Washington Cascade ridges with howling family packs."},8:{id:"8",nest:"h",shape:"butterfly",name:"Taylor's Checkerspot",scientific:"Euphydryas editha taylori",status:"WA & Fed Endangered",color:"#ff6f2c",accent:"#231f20",emoji:"🦋",fact:"Vivid stained-glass orange, black & cream wings of Puget Sound prairies."},9:{id:"9",nest:"i",shape:"rabbit",name:"Pygmy Rabbit",scientific:"Brachylagus idahoensis",status:"WA & Fed Endangered",color:"#9c9288",accent:"#fff5e6",emoji:"🐇",fact:"North America’s smallest rabbit — fits in the palm of Henry’s paw!"},0:{id:"0",nest:"j",shape:"lark",name:"Streaked Horned Lark",scientific:"Eremophila alpestris strigata",status:"WA State Endangered",color:"#c9a66b",accent:"#ffdf4d",emoji:"🐤",fact:'Cheery ground-nester with lemon chest and quirky feather "horns".'},K:{id:"K",nest:"k",shape:"fox",name:"Cascade Red Fox",scientific:"Vulpes vulpes cascadensis",status:"WA State Endangered",color:"#e85427",accent:"#ffffff",emoji:"🦊",fact:"High-elevation snow mountaineer native to Mount Rainier subalpine meadows."},P:{id:"P",nest:"p",shape:"ptarmigan",name:"White-Tailed Ptarmigan",scientific:"Lagopus leucura rainierensis",status:"Fed Threatened (Rainier)",color:"#f2f7fc",accent:"#635147",emoji:"🕊️",fact:"Endemic to Mount Rainier with snowshoe-feathered toes & winter white coat."},Y:{id:"Y",nest:"y",shape:"lynx",name:"Canada Lynx",scientific:"Lynx canadensis",status:"WA State Endangered",color:"#b8a898",accent:"#26211e",emoji:"🐱",fact:"Giant snowshoe paws & tall tufted ears built for deep Cascade powder."},Z:{id:"Z",nest:"z",shape:"bear",name:"Grizzly Bear",scientific:"Ursus arctos horribilis",status:"WA State Endangered",color:"#73482b",accent:"#dec29e",emoji:"🐻",fact:"Silver-tipped Cascade giant slowly recovering in North Cascades alpine wilds."},O:{id:"O",nest:"o",shape:"butterfly",name:"Island Marble Butterfly",scientific:"Euchloe ausonides insulanus",status:"WA & Fed Endangered",color:"#f0f5e8",accent:"#2f7d52",emoji:"🦋",fact:"Found ONLY on San Juan Island in the entire world — marbled emerald & cream wings!"},R:{id:"R",nest:"r",shape:"otter",name:"Northern Sea Otter",scientific:"Enhydra lutris kenyoni",status:"WA State Endangered",color:"#5c3b24",accent:"#ebd9be",emoji:"🦦",fact:"Fluffy kelp-forest paddler recovering along Washington’s Salish Sea & outer coast."},Q:{id:"Q",nest:"q",shape:"plover",name:"Western Snowy Plover",scientific:"Charadrius nivosus",status:"WA End. / Fed Threatened",color:"#d9cbb8",accent:"#24211e",emoji:"🐦",fact:"Tiny sand-camouflaged shorebird nesting along quiet driftwood spits & beaches."},W:{id:"W",nest:"w",shape:"wolverine",name:"North American Wolverine",scientific:"Gulo gulo luscus",status:"Fed Threatened",color:"#3d281c",accent:"#d9a45b",emoji:"🦡",fact:"Fierce snowshoe-pawed mountaineer roaming Mount Baker & North Cascades snowfields."},N:{id:"N",nest:"n",shape:"caribou",name:"Woodland Caribou",scientific:"Rangifer tarandus caribou",status:"WA & Fed Endangered",color:"#786150",accent:"#f5efe6",emoji:"🦌",fact:"Old-growth lichen-grazing mountain reindeer with snowy velvet antlers."},X:{id:"X",nest:"x",shape:"squirrel",name:"Western Gray Squirrel",scientific:"Sciurus griseus",status:"WA State Endangered",color:"#8b96a1",accent:"#f2f5f7",emoji:"🐿️",fact:"Silver-plumed Cascade tree acrobat listed as Washington State Endangered."}},Pt=[{id:1,biomeKey:"chuckanut",name:"Chuckanut Mountains",subtitle:"Bellingham Bay Sandstone & Evergreen Trail",difficulty:"Breezy",description:"Glide smoothly along Puget Sound sandstone ridges! Swipe wild raspberries, stop to pick evergreen blueberries [0.85s], climb Washington apple trees [1.6s], and rescue Marbled Murrelet & Tufted Puffin chicks.",specialMechanic:"Pacific Madrone cliffs & San Juan ferry backdrop; learn picking & tree-climbing!",mapPos:{x:52.5,y:21.5},parTime:135,baseSpeed:23,sprintSpeed:36,hunterPatrolSpeed:12,hunterTrackSpeed:15,hunterFleeSpeed:24.5,hunterFocusRate:.7,hunterVisionRange:38,hunterVisionAngle:.56,berryDensity:2,crowdCount:0,snowfall:!1,theme:{skyTop:"#56bdf0",skyBottom:"#ddf5d8",fogColor:"#b7e3c4",fogNear:34,fogFar:108,groundColor:"#3f7d3a",wallColor:"#255c2e",wallTrim:"#48ab54",trailColor:"#d9b578",trailBorderColor:"#76b543",trunkPrimary:"#944a2a",trunkStripe:"#3ea89c",canopyColors:["#218c6e","#2eb8a6","#d97634","#4ec46a"],sunColor:"#fff5d4",ambientColor:"#98ccaa"},grid:["###########","#S..L..U.1#","#.#.###.#.#","#.A..T..B.#","#.#.#.#.#.#","#U.V.E..M.#","#.#.#.#.#.#","#b..2.#.A.#","#.###.###.#","#C..T..U.a#","###########"]},{id:2,biomeKey:"sanjuan",name:"San Juan Islands",subtitle:"Salish Sea Coves, Lime Kiln Lighthouse & Orca Channel",difficulty:"Playful",description:"Hop across emerald driftwood coves surrounded by leaping Orcas, ferries, and the glowing Lime Kiln Lighthouse! Watch open Salish Sea coves (~) where Hunters spot straight across water, and weave past island sightseers!",specialMechanic:"SALISH SEA COVES (~) + FERRY TOURISTS: Hunters spot across coves & startled tourists alert them!",mapPos:{x:36.5,y:21},parTime:165,baseSpeed:23.6,sprintSpeed:36.8,hunterPatrolSpeed:12.8,hunterTrackSpeed:16,hunterFleeSpeed:25.5,hunterFocusRate:.74,hunterVisionRange:56,hunterVisionAngle:.6,berryDensity:2,crowdCount:8,snowfall:!1,theme:{skyTop:"#3eb6f2",skyBottom:"#fff0c8",fogColor:"#b5e3eb",fogNear:34,fogFar:110,groundColor:"#2c8266",wallColor:"#1d6152",wallTrim:"#57c78e",trailColor:"#e3cc9b",trailBorderColor:"#48b89f",trunkPrimary:"#a64628",trunkStripe:"#49d1b6",canopyColors:["#219c78","#33c4a6","#e38039","#57cf68"],sunColor:"#fff7d6",ambientColor:"#98d6cf"},grid:["#############","#S..L..U.A.o#","#.###~~~###.#","#..O~~~~~.E.#","#.#.##~##.#.#","#T..B...V..R#","###.#.#.#.###","#A..M..U.Q.T#","#.#.###.###.#","#E..~~~...r.#","#.#.#####.#.#","#C..U..A..q.#","#############"]},{id:3,biomeKey:"olympic",name:"Olympic Rainforest",subtitle:"Hoh Moss Spruces & Olympic Mountain Peaks",difficulty:"Playful",description:"Step beneath cathedral Sitka Spruces draped in emerald clubmoss with towering snow-capped Olympic Mountains on the horizon! Two patrolling hunters sniff every footprint.",specialMechanic:"Deep misty Hoh rainforest canopy & Olympic Mountain alpine skyline!",mapPos:{x:25.5,y:61.5},parTime:185,baseSpeed:24.2,sprintSpeed:37.5,hunterPatrolSpeed:13.4,hunterTrackSpeed:16.8,hunterFleeSpeed:26.4,hunterFocusRate:.78,hunterVisionRange:41,hunterVisionAngle:.58,berryDensity:2,crowdCount:0,snowfall:!1,theme:{skyTop:"#3e9eb5",skyBottom:"#d8f2db",fogColor:"#9cd6bd",fogNear:30,fogFar:98,groundColor:"#266939",wallColor:"#194f2b",wallTrim:"#49ba69",trailColor:"#9e7d52",trailBorderColor:"#4da851",trunkPrimary:"#4d3726",trunkStripe:"#68cf7e",canopyColors:["#1c7d4d","#34b86d","#7de082","#269478"],sunColor:"#e8fff0",ambientColor:"#7dc99e"},grid:["#############","#S..L..U..A.#","#.#.#####.#.#","#.#3..T..B#.#","#.#.#####.#.#","#T..V.E..U..#","###.#.#.#.###","#A..M..U.L.T#","#.#.#####.#.#","#.#E...4.U#.#","#.#.#####.#.#","#C..c..A..d.#","#############"]},{id:4,biomeKey:"seattle",name:"Seattle",subtitle:"Space Needle, Monorail & Bustling Emerald City",difficulty:"Tricky",description:"Bigfoot loose downtown! Navigate colorful Seussian skyscrapers beneath the towering Space Needle and elevated Monorail. Dodging Seattleites with [A/D] matters — bumping pedestrians draws Hunters fast!",specialMechanic:"BUSTLING CROWDS: Dodge 24 coffee-sipping pedestrians or their gasps alert Hunters!",mapPos:{x:58,y:55.5},parTime:215,baseSpeed:25,sprintSpeed:38.8,hunterPatrolSpeed:14.4,hunterTrackSpeed:17.8,hunterFleeSpeed:27.6,hunterFocusRate:.82,hunterVisionRange:44,hunterVisionAngle:.62,berryDensity:2,crowdCount:24,snowfall:!1,theme:{skyTop:"#247ba8",skyBottom:"#ffd69e",fogColor:"#b8d7e6",fogNear:36,fogFar:112,groundColor:"#3d695e",wallColor:"#266173",wallTrim:"#42d4c8",trailColor:"#c9c4ba",trailBorderColor:"#48b5a6",trunkPrimary:"#36586e",trunkStripe:"#3de0d2",canopyColors:["#2ec4b6","#ff8261","#ffd166","#4cc9f0"],sunColor:"#fff2d6",ambientColor:"#8dbcd4"},grid:["###############","#S..L..U..A..C#","#.###.###.###.#","#U..8..E...9.T#","#.#.###.###.#.#","#.#A..V..B..#.#","#.#.###.###.#.#","#T..M..E..U..h#","#.#.###.###.#.#","#.#0..L..A..#.#","#.#.###.###.#.#","#U..E..B..T..i#","#.###.###.###.#","#C..A..j...U..#","###############"]},{id:5,biomeKey:"baker",name:"Mount Baker Wilderness",subtitle:"Smoking Volcano, Mt. Shuksan, Picture Lake & Glacier Chutes",difficulty:"Spicy",description:"Brave the steaming North Cascades volcano and jagged Mt. Shuksan spires! Cross-water Picture Lake (~) exposes you to Hunters, while glacier chutes (▲▼▶◀) slow uphill climbs and rocket downhill through falling snow!",specialMechanic:"HYBRID WILDERNESS: Picture Lake (~) cross-water sightlines + Glacier snow slides (^v><) + snowfall!",mapPos:{x:70.5,y:17.5},parTime:225,baseSpeed:25.8,sprintSpeed:39.8,hunterPatrolSpeed:15,hunterTrackSpeed:18.8,hunterFleeSpeed:28.6,hunterFocusRate:.86,hunterVisionRange:54,hunterVisionAngle:.62,berryDensity:2,crowdCount:0,snowfall:!0,theme:{skyTop:"#2e74c9",skyBottom:"#e8f5ff",fogColor:"#bedcf0",fogNear:34,fogFar:110,groundColor:"#a6cad6",wallColor:"#2c595e",wallTrim:"#9be0eb",trailColor:"#cfd8df",trailBorderColor:"#63a9ba",trunkPrimary:"#3b4a54",trunkStripe:"#84e3d6",canopyColors:["#1c7d66","#2aa88a","#dceef7","#7b68ee"],sunColor:"#f7fbff",ambientColor:"#a8cee6"},grid:["###############","#S..L..U..A..C#","#.#.#######.#.#","#.#W.>>>.E.N#.#","#.#.##~~~##.#.#","#^#.B.~~~.V.#v#","#^#.#.~~~.#.#v#","#T..E..X..U..T#","#.#.#######.#.#","#L..U..w..A..B#","#.#.#######.#.#","#.#n.<<<.E.x#.#","#.#.#######.#.#","#C..A..T..U..M#","###############"]},{id:6,biomeKey:"enchantments",name:"The Enchantments",subtitle:"Golden Larches, Granite Spires & Alpine Lakes",difficulty:"Wild",description:"High Cascade wilderness ring of jagged granite peaks and golden Subalpine Larches! Watch the sparkling turquoise alpine lakes (~) — Three patrolling Hunters can spot and photograph Henry straight across open water!",specialMechanic:"CROSS-LAKE SIGHTLINES (~): Water blocks feet, NOT hunter camera cones!",mapPos:{x:86.5,y:42.5},parTime:225,baseSpeed:26.4,sprintSpeed:40.6,hunterPatrolSpeed:15.5,hunterTrackSpeed:19.2,hunterFleeSpeed:29.4,hunterFocusRate:.9,hunterVisionRange:64,hunterVisionAngle:.62,berryDensity:2,crowdCount:0,snowfall:!1,theme:{skyTop:"#2b8ce0",skyBottom:"#f2e8bd",fogColor:"#bfe3ed",fogNear:34,fogFar:108,groundColor:"#567846",wallColor:"#525b66",wallTrim:"#f5b836",trailColor:"#d9c79e",trailBorderColor:"#8ba352",trunkPrimary:"#5e432c",trunkStripe:"#ffbf3f",canopyColors:["#ffbf2e","#f58c2c","#2aa88f","#ffd859"],sunColor:"#fff3cc",ambientColor:"#a6cbe0"},grid:["#############","#S..L..U.A.e#","#.###~~~###.#","#..5~~~~~.E.#","#.#.~~~~~.#.#","#T..B..EV..6#","###.###.#.###","#A..~~~..U.T#","#.#.~~~.###.#","#E..~~~.7..f#","#.#.#####.#.#","#C..U..A..gC#","#############"]},{id:7,biomeKey:"rainier",name:"Mount Rainier",subtitle:"Alpenglow Glaciers, Uphill Trudges & Downhill Slides",difficulty:"Legendary",description:"Conquer Washington’s colossal snowy volcano! Steep slopes (▲▼▶◀) cut your speed climbing uphill—and send you blasting down unstoppable downhill snow slides where you steer with [A/D] and leap logs at 44+ u/s!",specialMechanic:"UPHILL SLOWDOWNS & UNSTOPPABLE DOWNHILL SNOW SLIDES (^ v > <)!",mapPos:{x:76,y:74.5},parTime:255,baseSpeed:27,sprintSpeed:41.5,hunterPatrolSpeed:16,hunterTrackSpeed:19.8,hunterFleeSpeed:30.2,hunterFocusRate:.94,hunterVisionRange:46,hunterVisionAngle:.64,berryDensity:1,crowdCount:0,snowfall:!0,theme:{skyTop:"#3e84d6",skyBottom:"#f2f9ff",fogColor:"#d2e9fa",fogNear:34,fogFar:110,groundColor:"#d6ebf5",wallColor:"#48768f",wallTrim:"#b3e3fa",trailColor:"#cfdce6",trailBorderColor:"#7ebad6",trunkPrimary:"#36586e",trunkStripe:"#a8e6ff",canopyColors:["#2a9d8f","#56cfe1","#eef7ff","#3a7ca5"],sunColor:"#ffffff",ambientColor:"#b8dcf0"},grid:["###############","#S..L..U..A..C#","#.#.#######.#.#","#.#K.>>>.E.P#.#","#.#.#######.#.#","#^#.B..k..V.#v#","#^#.###.###.#v#","#^#.E..Y..T.#v#","#.#.#######.#.#","#L..U..y..Z..B#","#.#.#######.#.#","#.#p.<<<.T.E#.#","#.#.#######.#.#","#C..A..z..E.U.#","###############"]}],co={"^":0,">":1,v:2,"<":3};function _h(r){const e=r.grid.length,t=r.grid[0].length,n=r.grid.map(g=>g.split(""));let i={r:1,c:1};const s=[],o=[],a=[],c={},l=[],h=[],u=[],f=[],d=[];for(let g=0;g<e;g++)for(let x=0;x<t;x++){const m=n[g][x];if(m!=="#"){if(m==="~"){u.push({r:g,c:x});continue}if(co[m]!==void 0&&f.push({r:g,c:x,uphillDir:co[m],symbol:m}),m==="S")i={r:g,c:x};else if(m==="E")s.push({r:g,c:x});else if(m==="C")o.push({r:g,c:x});else if(m==="T")l.push({r:g,c:x});else if(ao[m])a.push({r:g,c:x,species:ao[m]});else if(["L","V","B","M"].includes(m))h.push({r:g,c:x,type:m});else{const p=Object.values(ao).find(y=>y.nest===m);p&&(c[p.id]={r:g,c:x,species:p})}m==="U"?d.push({r:g,c:x,foodType:"blueberry",hasObstacle:!1}):m==="A"?d.push({r:g,c:x,foodType:"apple",hasObstacle:!1}):[".","L","V","B","M","^","v",">","<"].includes(m)&&d.push({r:g,c:x,foodType:"raspberry",hasObstacle:["L","V","B","M"].includes(m),isSlope:co[m]!==void 0})}}return{rows:e,cols:t,grid:n,start:i,hunters:s,cars:o,babies:a,nests:c,hidingTrees:l,obstacles:h,lakes:u,slopes:f,foodTiles:d}}class bu{constructor(){this.ctx=null,this.muted=!1,this.chasePulseTimer=0}ensureContext(){if(this.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=e}toggleMute(){return this.muted=!this.muted,this.muted}playTone(e,t=.14,n="triangle",i=.16,s=null,o=0){const a=this.ensureContext();if(!a)return;const c=a.currentTime+o,l=a.createOscillator(),h=a.createGain();l.type=n,l.frequency.setValueAtTime(e,c),s&&l.frequency.exponentialRampToValueAtTime(Math.max(20,s),c+t),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(i,c+.015),h.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(h),h.connect(a.destination),l.start(c),l.stop(c+t+.02)}playNoise(e=.12,t=.12,n=900){const i=this.ensureContext();if(!i)return;const s=Math.floor(i.sampleRate*e),o=i.createBuffer(1,s,i.sampleRate),a=o.getChannelData(0);for(let u=0;u<s;u++)a[u]=(Math.random()*2-1)*Math.exp(-u/(s*.4));const c=i.createBufferSource();c.buffer=o;const l=i.createBiquadFilter();l.type="highpass",l.frequency.value=n;const h=i.createGain();h.gain.value=t,c.connect(l),l.connect(h),h.connect(i.destination),c.start()}playBerry(e=0){const t=[523.25,587.33,659.25,783.99,880,1046.5],n=t[e%t.length];this.playTone(n,.11,"sine",.14,n*1.18)}playHoney(){this.playTone(523.25,.12,"triangle",.18,null,0),this.playTone(659.25,.12,"triangle",.18,null,.07),this.playTone(783.99,.16,"triangle",.2,null,.14),this.playTone(1046.5,.28,"sine",.2,null,.21)}playJump(){this.playTone(210,.18,"sine",.16,520)}playSlide(){this.playNoise(.18,.11,600),this.playTone(260,.16,"triangle",.08,120)}playTurn(){this.playTone(340,.08,"triangle",.1,460)}playTurnAround(){this.playNoise(.15,.13,1200),this.playTone(420,.12,"sawtooth",.07,220),this.playTone(280,.12,"triangle",.1,520,.08)}playHide(e=!0){this.playNoise(.16,.1,1400),this.playTone(e?320:220,.12,"sine",.1,e?200:360)}playStumble(){this.playTone(150,.22,"sawtooth",.16,70),this.playNoise(.14,.14,300)}playBabyPickup(){this.playTone(660,.1,"sine",.16,880,0),this.playTone(880,.16,"sine",.18,1175,.09)}playBabyReunion(){[523.25,659.25,783.99,1046.5,1318.5].forEach((t,n)=>{this.playTone(t,.24,"triangle",.16,null,n*.075)})}playFocusBeep(e){const t=620+e*540;this.playTone(t,.06,"square",.065)}playCameraSnap(){this.playNoise(.08,.26,1800),this.playTone(1100,.06,"square",.12,320,.02),this.playTone(360,.32,"sawtooth",.14,720,.08)}playChasePulse(){this.playTone(110,.14,"triangle",.15,75),this.playTone(220,.09,"square",.05,null,.12)}playCameraSteal(){this.playNoise(.12,.16,1100),[392,523.25,659.25,783.99,1046.5].forEach((t,n)=>{this.playTone(t,.18,"triangle",.19,null,n*.055)})}playVictory(){[523.25,659.25,783.99,659.25,1046.5,1318.5].forEach((t,n)=>{this.playTone(t,.28,"triangle",.18,null,n*.11)})}playCarEscape(){this.playTone(349.23,.16,"sawtooth",.15,null,0),this.playTone(440,.16,"sawtooth",.15,null,0),this.playTone(349.23,.24,"sawtooth",.15,null,.22),this.playTone(440,.24,"sawtooth",.15,null,.22),this.playTone(180,.55,"sawtooth",.14,90,.5)}playFootstep(e=!1){this.playTone(e?94:76,.1,"sine",e?.2:.14,34)}playTrackAlert(){this.playTone(440,.08,"triangle",.13,560),this.playTone(560,.11,"triangle",.13,720,.08)}playRaspberrySwipe(e=0){const t=[587.33,659.25,783.99,880,987.77,1174.66],n=t[e%t.length];this.playNoise(.08,.09,1600),this.playTone(n,.11,"sine",.15,n*1.24)}playBlueberryPluck(e=0){const t=[493.88,554.37,659.25,739.99],n=t[e%t.length];this.playTone(n,.09,"sine",.14,n*1.15)}playAppleClimbStep(){this.playTone(170,.075,"triangle",.14,240),this.playNoise(.05,.07,900)}playAppleCrunch(){this.playNoise(.11,.16,1300),this.playTone(523.25,.12,"triangle",.18,null,0),this.playTone(659.25,.12,"triangle",.18,null,.06),this.playTone(783.99,.16,"triangle",.18,null,.12),this.playTone(1046.5,.25,"sine",.2,null,.18)}playSnowSlideWhoosh(){this.playNoise(.32,.16,2e3),this.playTone(480,.28,"sine",.11,180)}playCrowdGasp(){this.playTone(520,.12,"triangle",.16,860),this.playTone(410,.1,"sine",.12,620,.06)}playClick(){this.playTone(540,.06,"sine",.1,680)}}class Tu{constructor(e){this.canvas=e,this.ctx=e.getContext("2d"),this.pulse=0,this.cssWidth=216,this.cssHeight=172,this.resize(216,172)}resize(e,t){this.cssWidth=e,this.cssHeight=t;const n=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.ctx.setTransform(n,0,0,n,0,0)}drawHenryMapIcon(e,t,n,i,s,o){const a=Math.max(7.2,i*.52),c=Math.atan2(Math.cos(s),Math.sin(s));e.save(),e.translate(t,n),e.save(),e.rotate(c),e.fillStyle=o.isHiding?"#4effb8":o.isDownhillSliding?"#56e3ff":"#ffd447",e.beginPath(),e.moveTo(a*1.48,0),e.lineTo(a*.72,-a*.55),e.lineTo(a*.72,a*.55),e.closePath(),e.fill(),e.restore(),e.fillStyle=o.isHiding?"#20c997":"#ffcf5c",e.strokeStyle="#1f1008",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,a*.92,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#5c341e",e.beginPath(),e.arc(0,.3,a*.78,0,Math.PI*2),e.fill(),e.fillStyle="#8a5836",e.beginPath(),e.moveTo(-a*.42,-a*.45),e.lineTo(0,-a*.9),e.lineTo(a*.42,-a*.45),e.closePath(),e.fill(),e.fillStyle="#d5b597",e.beginPath(),e.ellipse(0,a*.28,a*.44,a*.24,0,0,Math.PI*2),e.fill(),e.strokeStyle="#29150b",e.lineWidth=Math.max(1.4,a*.14),e.beginPath(),e.moveTo(-a*.42,-a*.16),e.lineTo(-a*.08,-a*.08),e.moveTo(a*.42,-a*.16),e.lineTo(a*.08,-a*.08),e.stroke(),e.fillStyle="#b4d6af";const l=Math.max(1.2,a*.13);e.beginPath(),e.arc(-a*.24,-a*.02,l,0,Math.PI*2),e.arc(a*.24,-a*.02,l,0,Math.PI*2),e.fill(),e.fillStyle="#fff9ee";const h=a*.18;e.fillRect(-h-a*.06,a*.24,a*.12,a*.18),e.fillRect(h-a*.06,a*.24,a*.12,a*.18),e.restore()}render(e,t=.016){this.pulse+=t*5.2;const{parsed:n,collectibles:i,hidingTreeSpots:s,babyEntities:o,nestEntities:a,carEntities:c,hunters:l,pedestrians:h=[],player:u,footprints:f=[]}=e;if(!n)return;const d=this.ctx,g=this.cssWidth,x=this.cssHeight;d.clearRect(0,0,g,x);const m=Math.max(8,Math.min(16,g*.04)),p=(g-m*2)/n.cols,y=(x-m*2)/n.rows,v=Math.min(p,y),_=(g-v*n.cols)/2,b=(x-v*n.rows)/2,w=(M,S)=>({x:_+(M/pe+.5)*v,y:b+(S/pe+.5)*v}),T=new Map;for(const M of n.slopes||[])T.set(`${M.r},${M.c}`,M);for(let M=0;M<n.rows;M++)for(let S=0;S<n.cols;S++){const C=n.grid[M][S],D=_+S*v,B=b+M*v;if(C==="#")d.fillStyle="rgba(18, 46, 31, 0.74)",d.fillRect(D+.4,B+.4,v-.8,v-.8);else if(C==="~")d.fillStyle="rgba(34, 198, 218, 0.72)",d.fillRect(D+.3,B+.3,v-.6,v-.6),d.strokeStyle="rgba(220, 252, 255, 0.6)",d.lineWidth=1,d.beginPath(),d.moveTo(D+v*.25,B+v*.5),d.lineTo(D+v*.75,B+v*.5),d.stroke();else if(T.has(`${M},${S}`)){d.fillStyle="rgba(162, 224, 255, 0.72)",d.fillRect(D,B,v,v);const z=(T.get(`${M},${S}`).uphillDir+2)%4,N=[-Math.PI/2,0,Math.PI/2,Math.PI];d.save(),d.translate(D+v*.5,B+v*.5),d.rotate(N[z]),d.strokeStyle="#0d4e78",d.lineWidth=Math.max(1.2,v*.14),d.beginPath(),d.moveTo(-v*.2,-v*.22),d.lineTo(v*.22,0),d.lineTo(-v*.2,v*.22),d.stroke(),d.restore()}else d.fillStyle="rgba(248, 232, 194, 0.46)",d.fillRect(D,B,v,v)}for(const M of f){const S=w(M.x,M.z),C=Math.max(.1,1-M.age/M.maxAge)*.72;d.fillStyle=`rgba(218, 152, 68, ${C.toFixed(2)})`,d.beginPath(),d.arc(S.x,S.y,Math.max(1.5,v*.12),0,Math.PI*2),d.fill()}for(const M of s){const S=w(M.trailX,M.trailZ);d.fillStyle="#38f2a8",d.beginPath(),d.arc(S.x,S.y,Math.max(2.4,v*.2),0,Math.PI*2),d.fill()}for(const M of i){if(M.collected)continue;const S=w(M.x,M.z);if(M.foodType==="apple"){const C=Math.max(3.4,v*.26);d.fillStyle="#ff2b3a",d.strokeStyle="#a8ff8c",d.lineWidth=1.6,d.beginPath(),d.arc(S.x,S.y,C,0,Math.PI*2),d.fill(),d.stroke()}else if(M.foodType==="blueberry"){const C=Math.max(2.9,v*.22);d.fillStyle="#3d7eff",d.strokeStyle="#d4ebff",d.lineWidth=1.3,d.beginPath(),d.arc(S.x,S.y,C,0,Math.PI*2),d.fill(),d.stroke()}else d.fillStyle="#ff3b7f",d.beginPath(),d.arc(S.x,S.y,Math.max(1.8,v*.13),0,Math.PI*2),d.fill()}for(const M of h){const S=w(M.x,M.z);d.fillStyle="rgba(255, 250, 224, 0.78)",d.beginPath(),d.arc(S.x,S.y,Math.max(1.5,v*.11),0,Math.PI*2),d.fill()}for(const M of c){const S=w(M.x,M.z),C=l.some(B=>B.state==="fleeing");d.save(),d.translate(S.x,S.y),d.fillStyle=C&&Math.sin(this.pulse*2.4)>0?"#ff3b3b":"#26c6da",d.strokeStyle="#ffffff",d.lineWidth=1.4;const D=Math.max(5,v*.46);d.fillRect(-D/2,-D*.36,D,D*.72),d.strokeRect(-D/2,-D*.36,D,D*.72),d.restore()}for(const M of Object.keys(a)){const S=a[M],C=w(S.x,S.z);d.strokeStyle=S.reunited?"rgba(130, 255, 175, 0.5)":"#42ff8a",d.lineWidth=2.2;const D=Math.max(3.6,v*.32)+(S.reunited?0:Math.sin(this.pulse)*1.1);d.beginPath(),d.arc(C.x,C.y,D,0,Math.PI*2),d.stroke()}for(const M of o){if(M.state!=="waiting")continue;const S=w(M.x,M.z),C=Math.max(3.2,v*.26)+Math.sin(this.pulse*1.4)*1.1;d.fillStyle="#fff066",d.strokeStyle="#ff3898",d.lineWidth=2,d.beginPath(),d.arc(S.x,S.y,C,0,Math.PI*2),d.fill(),d.stroke()}for(const M of l)if(M.state==="fleeing"&&M.escapePath&&M.escapePath.length>0){d.save(),d.strokeStyle=Math.sin(this.pulse*2.5)>0?"#ff3b3b":"#ffe14d",d.lineWidth=2.4,d.setLineDash([4,3]),d.beginPath();const S=w(M.x,M.z);d.moveTo(S.x,S.y);for(let C=M.escapeIdx;C<M.escapePath.length;C++){const D=M.escapePath[C],B=w(D.c*pe,D.r*pe);d.lineTo(B.x,B.y)}d.stroke(),d.restore()}for(const M of l){const S=w(M.x,M.z);if(M.state==="patrol"||M.state==="focusing"||M.state==="tracking"){const D=M.visionRange/pe*v,B=Math.atan2(Math.cos(M.yaw),Math.sin(M.yaw));d.save(),d.fillStyle=M.state==="focusing"?"rgba(255, 65, 65, 0.44)":M.state==="tracking"?"rgba(255, 165, 38, 0.36)":"rgba(255, 224, 90, 0.28)",d.beginPath(),d.moveTo(S.x,S.y),d.arc(S.x,S.y,D,B-M.visionAngle,B+M.visionAngle),d.closePath(),d.fill(),d.restore()}d.save(),d.translate(S.x,S.y);const C=Math.max(3.6,v*.34);M.state==="fleeing"?d.fillStyle=Math.sin(this.pulse*3)>0?"#ffe14d":"#ff2e2e":M.state==="tracking"?d.fillStyle="#ff9f1c":M.state==="stunned"?d.fillStyle="#9aa8b8":d.fillStyle="#ff3d3d",d.strokeStyle="#ffffff",d.lineWidth=1.5,d.beginPath(),d.arc(0,0,C,0,Math.PI*2),d.fill(),d.stroke(),d.restore()}const R=w(u.x,u.z);this.drawHenryMapIcon(d,R.x,R.y,v,u.visualYaw,u)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ja="170",Eu=0,Fc=1,Au=2,xh=1,vh=2,On=3,Gn=0,qt=1,ft=2,ci=0,es=1,Bc=2,Oc=3,kc=4,Ru=5,bi=100,Cu=101,Pu=102,Iu=103,Lu=104,Du=200,Nu=201,Uu=202,Fu=203,ta=204,na=205,Bu=206,Ou=207,ku=208,zu=209,Hu=210,Vu=211,Gu=212,Wu=213,Xu=214,ia=0,sa=1,ra=2,ss=3,oa=4,aa=5,ca=6,la=7,yh=0,qu=1,Yu=2,li=0,$u=1,Ku=2,ju=3,Mh=4,Zu=5,Ju=6,Qu=7,zc="attached",ed="detached",Sh=300,rs=301,os=302,ha=303,ua=304,eo=306,Vt=1e3,si=1001,Yr=1002,Ot=1003,wh=1004,Ns=1005,nn=1006,Or=1007,zn=1008,Wn=1009,bh=1010,Th=1011,Xs=1012,Qa=1013,Ei=1014,_n=1015,Qs=1016,ec=1017,tc=1018,as=1020,Eh=35902,Ah=1021,Rh=1022,sn=1023,Ch=1024,Ph=1025,ts=1026,cs=1027,nc=1028,ic=1029,Ih=1030,sc=1031,rc=1033,kr=33776,zr=33777,Hr=33778,Vr=33779,da=35840,fa=35841,pa=35842,ma=35843,ga=36196,_a=37492,xa=37496,va=37808,ya=37809,Ma=37810,Sa=37811,wa=37812,ba=37813,Ta=37814,Ea=37815,Aa=37816,Ra=37817,Ca=37818,Pa=37819,Ia=37820,La=37821,Gr=36492,Da=36494,Na=36495,Lh=36283,Ua=36284,Fa=36285,Ba=36286,td=2200,Oa=2201,nd=2202,qs=2300,Ys=2301,lo=2302,ji=2400,Zi=2401,$r=2402,oc=2500,id=2501,sd=0,Dh=1,ka=2,rd=3200,od=3201,ac=0,ad=1,ii="",Rt="srgb",$t="srgb-linear",to="linear",gt="srgb",Ni=7680,Hc=519,cd=512,ld=513,hd=514,Nh=515,ud=516,dd=517,fd=518,pd=519,za=35044,Vc="300 es",Hn=2e3,Kr=2001;class Ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gc=1234567;const Bs=Math.PI/180,ls=180/Math.PI;function cn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[r&255]+zt[r>>8&255]+zt[r>>16&255]+zt[r>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function It(r,e,t){return Math.max(e,Math.min(t,r))}function cc(r,e){return(r%e+e)%e}function md(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function gd(r,e,t){return r!==e?(t-r)/(e-r):0}function Os(r,e,t){return(1-t)*r+t*e}function _d(r,e,t,n){return Os(r,e,1-Math.exp(-t*n))}function xd(r,e=1){return e-Math.abs(cc(r,e*2)-e)}function vd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function yd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Md(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Sd(r,e){return r+Math.random()*(e-r)}function wd(r){return r*(.5-Math.random())}function bd(r){r!==void 0&&(Gc=r);let e=Gc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Td(r){return r*Bs}function Ed(r){return r*ls}function Ad(r){return(r&r-1)===0&&r!==0}function Rd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Cd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Pd(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*u,c*f,a*l);break;case"YZY":r.set(c*f,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*f,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*d,a*l);break;case"YXY":r.set(c*d,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ce={DEG2RAD:Bs,RAD2DEG:ls,generateUUID:cn,clamp:It,euclideanModulo:cc,mapLinear:md,inverseLerp:gd,lerp:Os,damp:_d,pingpong:xd,smoothstep:vd,smootherstep:yd,randInt:Md,randFloat:Sd,randFloatSpread:wd,seededRandom:bd,degToRad:Td,radToDeg:Ed,isPowerOfTwo:Ad,ceilPowerOfTwo:Rd,floorPowerOfTwo:Cd,setQuaternionFromProperEuler:Pd,normalize:mt,denormalize:pn};class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,n,i,s,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],b=i[2],w=i[5],T=i[8];return s[0]=o*x+a*y+c*b,s[3]=o*m+a*v+c*w,s[6]=o*p+a*_+c*T,s[1]=l*x+h*y+u*b,s[4]=l*m+h*v+u*w,s[7]=l*p+h*_+u*T,s[2]=f*x+d*y+g*b,s[5]=f*m+d*v+g*w,s[8]=f*p+d*_+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ho.makeScale(e,t)),this}rotate(e){return this.premultiply(ho.makeRotation(-e)),this}translate(e,t){return this.premultiply(ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ho=new Ke;function Uh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function $s(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Id(){const r=$s("canvas");return r.style.display="block",r}const Wc={};function Us(r){r in Wc||(Wc[r]=!0,console.warn(r))}function Ld(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Dd(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nd(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const st={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===gt&&(r.r=Vn(r.r),r.g=Vn(r.g),r.b=Vn(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===gt&&(r.r=ns(r.r),r.g=ns(r.g),r.b=ns(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ii?to:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Vn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Xc=[.64,.33,.3,.6,.15,.06],qc=[.2126,.7152,.0722],Yc=[.3127,.329],$c=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[$t]:{primaries:Xc,whitePoint:Yc,transfer:to,toXYZ:$c,fromXYZ:Kc,luminanceCoefficients:qc,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:Xc,whitePoint:Yc,transfer:gt,toXYZ:$c,fromXYZ:Kc,luminanceCoefficients:qc,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}});let Ui;class Ud{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=$s("canvas")),Ui.width=e.width,Ui.height=e.height;const n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$s("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Vn(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fd=0;class Fh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(uo(i[o].image)):s.push(uo(i[o]))}else s=uo(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function uo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ud.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bd=0;class Lt extends Ii{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=si,i=si,s=nn,o=zn,a=sn,c=Wn,l=Lt.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=cn(),this.name="",this.source=new Fh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vt:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vt:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Sh;Lt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,i=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(d+1)/2,b=(p+1)/2,w=(h+f)/4,T=(u+x)/4,R=(g+m)/4;return v>_&&v>b?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=T/n):_>b?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=w/i,s=R/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=T/s,i=R/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends Ii{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Lt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Fh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Od{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bh extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kd extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const b=Math.sqrt(v),w=Math.atan2(b,p*y);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}const _=a*y;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),f=c(n/2),d=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new L,jc=new xn;class Tn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(s,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),ar.subVectors(this.max,bs),Fi.subVectors(e.a,bs),Bi.subVectors(e.b,bs),Oi.subVectors(e.c,bs),$n.subVectors(Bi,Fi),Kn.subVectors(Oi,Bi),mi.subVectors(Fi,Oi);let t=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-mi.z,mi.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,mi.z,0,-mi.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-mi.y,mi.x,0];return!po(t,Fi,Bi,Oi,ar)||(t=[1,0,0,0,1,0,0,0,1],!po(t,Fi,Bi,Oi,ar))?!1:(cr.crossVectors($n,Kn),t=[cr.x,cr.y,cr.z],po(t,Fi,Bi,Oi,ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ln=[new L,new L,new L,new L,new L,new L,new L,new L],un=new L,or=new Tn,Fi=new L,Bi=new L,Oi=new L,$n=new L,Kn=new L,mi=new L,bs=new L,ar=new L,cr=new L,gi=new L;function po(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){gi.fromArray(r,s);const a=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const zd=new Tn,Ts=new L,mo=new L;class En{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):zd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);const t=Ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ts,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(mo)),this.expandByPoint(Ts.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new L,go=new L,lr=new L,jn=new L,_o=new L,hr=new L,xo=new L;class no{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){go.copy(e).add(t).multiplyScalar(.5),lr.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(go);const s=e.distanceTo(t)*.5,o=-this.direction.dot(lr),a=jn.dot(this.direction),c=-jn.dot(lr),l=jn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(go).addScaledVector(lr,f),d}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);const n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,i,s){_o.subVectors(t,e),hr.subVectors(n,e),xo.crossVectors(_o,hr);let o=this.direction.dot(xo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,e);const c=a*this.direction.dot(hr.crossVectors(jn,hr));if(c<0)return null;const l=a*this.direction.dot(_o.cross(jn));if(l<0||c+l>o)return null;const h=-a*jn.dot(xo);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,i,s,o,a,c,l,h,u,f,d,g,x,m){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,i,s,o,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ki.setFromMatrixColumn(e,0).length(),s=1/ki.setFromMatrixColumn(e,1).length(),o=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hd,e,Vd)}lookAt(e,t,n){const i=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Zn.crossVectors(n,Qt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Zn.crossVectors(n,Qt)),Zn.normalize(),ur.crossVectors(Qt,Zn),i[0]=Zn.x,i[4]=ur.x,i[8]=Qt.x,i[1]=Zn.y,i[5]=ur.y,i[9]=Qt.y,i[2]=Zn.z,i[6]=ur.z,i[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],b=n[15],w=i[0],T=i[4],R=i[8],M=i[12],S=i[1],C=i[5],D=i[9],B=i[13],Y=i[2],z=i[6],N=i[10],H=i[14],F=i[3],G=i[7],J=i[11],O=i[15];return s[0]=o*w+a*S+c*Y+l*F,s[4]=o*T+a*C+c*z+l*G,s[8]=o*R+a*D+c*N+l*J,s[12]=o*M+a*B+c*H+l*O,s[1]=h*w+u*S+f*Y+d*F,s[5]=h*T+u*C+f*z+d*G,s[9]=h*R+u*D+f*N+d*J,s[13]=h*M+u*B+f*H+d*O,s[2]=g*w+x*S+m*Y+p*F,s[6]=g*T+x*C+m*z+p*G,s[10]=g*R+x*D+m*N+p*J,s[14]=g*M+x*B+m*H+p*O,s[3]=y*w+v*S+_*Y+b*F,s[7]=y*T+v*C+_*z+b*G,s[11]=y*R+v*D+_*N+b*J,s[15]=y*M+v*B+_*H+b*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*u-i*l*u-s*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+s*o*f-i*o*d+i*l*h-s*c*h)+m*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,b=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=t*y+n*v+i*_+s*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=y*T,e[1]=(x*f*s-u*m*s-x*i*d+n*m*d+u*i*p-n*f*p)*T,e[2]=(a*m*s-x*c*s+x*i*l-n*m*l-a*i*p+n*c*p)*T,e[3]=(u*c*s-a*f*s-u*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=v*T,e[5]=(h*m*s-g*f*s+g*i*d-t*m*d-h*i*p+t*f*p)*T,e[6]=(g*c*s-o*m*s-g*i*l+t*m*l+o*i*p-t*c*p)*T,e[7]=(o*f*s-h*c*s+h*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=_*T,e[9]=(g*u*s-h*x*s-g*n*d+t*x*d+h*n*p-t*u*p)*T,e[10]=(o*x*s-g*a*s+g*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=b*T,e[13]=(h*x*i-g*u*i+g*n*f-t*x*f-h*n*m+t*u*m)*T,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,x=o*h,m=o*u,p=a*u,y=c*l,v=c*h,_=c*u,b=n.x,w=n.y,T=n.z;return i[0]=(1-(x+p))*b,i[1]=(d+_)*b,i[2]=(g-v)*b,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(f+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+v)*T,i[9]=(m-y)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=ki.set(i[0],i[1],i[2]).length();const o=ki.set(i[4],i[5],i[6]).length(),a=ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],dn.copy(this);const l=1/s,h=1/o,u=1/a;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Hn){const c=this.elements,l=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let d,g;if(a===Hn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Kr)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Hn){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-s),f=(t+e)*l,d=(n+i)*h;let g,x;if(a===Hn)g=(o+s)*u,x=-2*u;else if(a===Kr)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ki=new L,dn=new Xe,Hd=new L(0,0,0),Vd=new L(1,1,1),Zn=new L,ur=new L,Qt=new L,Zc=new Xe,Jc=new xn;class bn{constructor(e=0,t=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Oh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gd=0;const Qc=new L,zi=new xn,Nn=new Xe,dr=new L,Es=new L,Wd=new L,Xd=new xn,el=new L(1,0,0),tl=new L(0,1,0),nl=new L(0,0,1),il={type:"added"},qd={type:"removed"},Hi={type:"childadded",child:null},vo={type:"childremoved",child:null};class bt extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new L,t=new bn,n=new xn,i=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ke}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(el,e)}rotateY(e){return this.rotateOnAxis(tl,e)}rotateZ(e){return this.rotateOnAxis(nl,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(el,e)}translateY(e){return this.translateOnAxis(tl,e)}translateZ(e){return this.translateOnAxis(nl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dr.copy(e):dr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Es,dr,this.up):Nn.lookAt(dr,Es,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(Nn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(il),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(il),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}bt.DEFAULT_UP=new L(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new L,Un=new L,yo=new L,Fn=new L,Vi=new L,Gi=new L,sl=new L,Mo=new L,So=new L,wo=new L,bo=new lt,To=new lt,Eo=new lt;class mn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){fn.subVectors(i,t),Un.subVectors(n,t),yo.subVectors(e,t);const o=fn.dot(fn),a=fn.dot(Un),c=fn.dot(yo),l=Un.dot(Un),h=Un.dot(yo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Fn.x),c.addScaledVector(o,Fn.y),c.addScaledVector(a,Fn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return bo.setScalar(0),To.setScalar(0),Eo.setScalar(0),bo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(bo,s.x),o.addScaledVector(To,s.y),o.addScaledVector(Eo,s.z),o}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),Un.subVectors(e,t),fn.cross(Un).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),fn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;Vi.subVectors(i,n),Gi.subVectors(s,n),Mo.subVectors(e,n);const c=Vi.dot(Mo),l=Gi.dot(Mo);if(c<=0&&l<=0)return t.copy(n);So.subVectors(e,i);const h=Vi.dot(So),u=Gi.dot(So);if(h>=0&&u<=h)return t.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Vi,o);wo.subVectors(e,s);const d=Vi.dot(wo),g=Gi.dot(wo);if(g>=0&&d<=g)return t.copy(s);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Gi,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return sl.subVectors(s,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(sl,a);const p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Vi,o).addScaledVector(Gi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Ao(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=cc(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ao(o,s,e+1/3),this.g=Ao(o,s,e),this.b=Ao(o,s,e-1/3)}return st.toWorkingColorSpace(this,i),this}setStyle(e,t=Rt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){const n=kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return st.fromWorkingColorSpace(Ht.copy(this),e),Math.round(It(Ht.r*255,0,255))*65536+Math.round(It(Ht.g*255,0,255))*256+Math.round(It(Ht.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Ht.copy(this),t);const n=Ht.r,i=Ht.g,s=Ht.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Rt){st.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,i=Ht.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(fr);const n=Os(Jn.h,fr.h,t),i=Os(Jn.s,fr.s,t),s=Os(Jn.l,fr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Oe;Oe.NAMES=kh;let Yd=0;class vn extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=cn(),this.name="",this.blending=es,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=na,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pe extends vn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new L,pr=new xe;class Yt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXY(t,pr.x,pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==za&&(e.usage=this.usage),e}}class zh extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hh extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class it extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let $d=0;const on=new Xe,Ro=new bt,Wi=new L,en=new Tn,As=new Tn,Ft=new L;class Ut extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uh(e)?Hh:zh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{for(let n=0,i=t.count;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];en.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(en.min,As.min),en.expandByPoint(Ft),Ft.addVectors(en.max,As.max),en.expandByPoint(Ft)):(en.expandByPoint(As.min),en.expandByPoint(As.max))}en.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Ft.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ft));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ft.fromBufferAttribute(a,l),c&&(Wi.fromBufferAttribute(e,l),Ft.add(Wi)),i=Math.max(i,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;const l=new L,h=new L,u=new L,f=new xe,d=new xe,g=new xe,x=new L,m=new L;function p(R,M,S){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[M].add(x),a[S].add(x),c[R].add(m),c[M].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){const S=y[R],C=S.start,D=S.count;for(let B=C,Y=C+D;B<Y;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const v=new L,_=new L,b=new L,w=new L;function T(R){b.fromBufferAttribute(i,R),w.copy(b);const M=a[R];v.copy(M),v.sub(b.multiplyScalar(b.dot(M))).normalize(),_.crossVectors(w,M);const C=_.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,M=y.length;R<M;++R){const S=y[R],C=S.start,D=S.count;for(let B=C,Y=C+D;B<Y;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,s=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rl=new Xe,_i=new no,mr=new En,ol=new L,gr=new L,_r=new L,xr=new L,Co=new L,vr=new L,al=new L,yr=new L;class P extends bt{constructor(e=new Ut,t=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){vr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(Co.fromBufferAttribute(u,e),o?vr.addScaledVector(Co,h):vr.addScaledVector(Co.sub(t),h))}t.add(vr)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(s),_i.copy(e.ray).recast(e.near),!(mr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(mr,ol)===null||_i.origin.distanceToSquared(ol)>(e.far-e.near)**2))&&(rl.copy(s).invert(),_i.copy(e.ray).applyMatrix4(rl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){const w=a.getX(_),T=a.getX(_+1),R=a.getX(_+2);i=Mr(this,p,e,n,l,h,u,w,T,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=Mr(this,o,e,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){const w=_,T=_+1,R=_+2;i=Mr(this,p,e,n,l,h,u,w,T,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=m,v=m+1,_=m+2;i=Mr(this,o,e,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Kd(r,e,t,n,i,s,o,a){let c;if(e.side===qt?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===Gn,a),c===null)return null;yr.copy(a),yr.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(yr);return l<t.near||l>t.far?null:{distance:l,point:yr.clone(),object:r}}function Mr(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,gr),r.getVertexPosition(c,_r),r.getVertexPosition(l,xr);const h=Kd(r,e,t,n,gr,_r,xr,al);if(h){const u=new L;mn.getBarycoord(al,gr,_r,xr,u),i&&(h.uv=mn.getInterpolatedAttribute(i,a,c,l,u,new xe)),s&&(h.uv1=mn.getInterpolatedAttribute(s,a,c,l,u,new xe)),o&&(h.normal=mn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};mn.getNormal(gr,_r,xr,f.normal),h.face=f,h.barycoord=u}return h}class et extends Ut{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function g(x,m,p,y,v,_,b,w,T,R,M){const S=_/T,C=b/R,D=_/2,B=b/2,Y=w/2,z=T+1,N=R+1;let H=0,F=0;const G=new L;for(let J=0;J<N;J++){const O=J*C-B;for(let q=0;q<z;q++){const re=q*S-D;G[x]=re*y,G[m]=O*v,G[p]=Y,l.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[p]=w>0?1:-1,h.push(G.x,G.y,G.z),u.push(q/T),u.push(1-J/R),H+=1}}for(let J=0;J<R;J++)for(let O=0;O<T;O++){const q=f+O+z*J,re=f+O+z*(J+1),U=f+(O+1)+z*(J+1),j=f+(O+1)+z*J;c.push(q,re,j),c.push(re,U,j),F+=6}a.addGroup(d,F,M),d+=F,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new et(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function hs(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Wt(r){const e={};for(let t=0;t<r.length;t++){const n=hs(r[t]);for(const i in n)e[i]=n[i]}return e}function jd(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Vh(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Zd={clone:hs,merge:Wt};var Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends vn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gh extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Hn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new L,cl=new xe,ll=new xe;class Xt extends Gh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,cl,ll),t.subVectors(ll,cl)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xi=-90,qi=1;class ef extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xt(Xi,qi,e,t);i.layers=this.layers,this.add(i);const s=new Xt(Xi,qi,e,t);s.layers=this.layers,this.add(s);const o=new Xt(Xi,qi,e,t);o.layers=this.layers,this.add(o);const a=new Xt(Xi,qi,e,t);a.layers=this.layers,this.add(a);const c=new Xt(Xi,qi,e,t);c.layers=this.layers,this.add(c);const l=new Xt(Xi,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wh extends Lt{constructor(e,t,n,i,s,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:rs,super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tf extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new et(5,5,5),s=new Xn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:ci});s.uniforms.tEquirect.value=t;const o=new P(i,s),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=nn),new ef(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}const Po=new L,nf=new L,sf=new Ke;class Si{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Po.subVectors(n,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Po),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||sf.getNormalMatrix(e),i=this.coplanarPoint(Po).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new En,Sr=new L;class lc{constructor(e=new Si,t=new Si,n=new Si,i=new Si,s=new Si,o=new Si){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],v=i[14],_=i[15];if(n[0].setComponents(c-s,f-l,m-d,_-p).normalize(),n[1].setComponents(c+s,f+l,m+d,_+p).normalize(),n[2].setComponents(c+o,f+h,m+g,_+y).normalize(),n[3].setComponents(c-o,f-h,m-g,_-y).normalize(),n[4].setComponents(c-a,f-u,m-x,_-v).normalize(),t===Hn)n[5].setComponents(c+a,f+u,m+x,_+v).normalize();else if(t===Kr)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Sr.x=i.normal.x>0?e.max.x:e.min.x,Sr.y=i.normal.y>0?e.max.y:e.min.y,Sr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xh(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function rf(r){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}class ui extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*f-o;for(let v=0;v<l;v++){const _=v*u-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const v=y+l*p,_=y+l*(p+1),b=y+1+l*(p+1),w=y+1+l*p;d.push(v,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.widthSegments,e.heightSegments)}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vf=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Pf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,If=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Jf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,sp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Wp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wm=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Em=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Am=`#define PHONG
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
}`,Rm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Im=`#define TOON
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
}`,Lm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dm=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Fm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:of,alphahash_pars_fragment:af,alphamap_fragment:cf,alphamap_pars_fragment:lf,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:df,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:_f,bsdfs:xf,iridescence_fragment:vf,bumpmap_pars_fragment:yf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:Sf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:bf,color_fragment:Tf,color_pars_fragment:Ef,color_pars_vertex:Af,color_vertex:Rf,common:Cf,cube_uv_reflection_fragment:Pf,defaultnormal_vertex:If,displacementmap_pars_vertex:Lf,displacementmap_vertex:Df,emissivemap_fragment:Nf,emissivemap_pars_fragment:Uf,colorspace_fragment:Ff,colorspace_pars_fragment:Bf,envmap_fragment:Of,envmap_common_pars_fragment:kf,envmap_pars_fragment:zf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:Jf,envmap_vertex:Vf,fog_vertex:Gf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:$f,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:jf,lights_pars_begin:Zf,lights_toon_fragment:Qf,lights_toon_pars_fragment:ep,lights_phong_fragment:tp,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:op,lights_fragment_end:ap,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:up,map_fragment:dp,map_pars_fragment:fp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:_p,morphinstance_vertex:xp,morphcolor_vertex:vp,morphnormal_vertex:yp,morphtarget_pars_vertex:Mp,morphtarget_vertex:Sp,normal_fragment_begin:wp,normal_fragment_maps:bp,normal_pars_fragment:Tp,normal_pars_vertex:Ep,normal_vertex:Ap,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Lp,opaque_fragment:Dp,packing:Np,premultiplied_alpha_fragment:Up,project_vertex:Fp,dithering_fragment:Bp,dithering_pars_fragment:Op,roughnessmap_fragment:kp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:$p,specularmap_fragment:Kp,specularmap_pars_fragment:jp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:Qp,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:om,backgroundCube_vert:am,backgroundCube_frag:cm,cube_vert:lm,cube_frag:hm,depth_vert:um,depth_frag:dm,distanceRGBA_vert:fm,distanceRGBA_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:_m,linedashed_frag:xm,meshbasic_vert:vm,meshbasic_frag:ym,meshlambert_vert:Mm,meshlambert_frag:Sm,meshmatcap_vert:wm,meshmatcap_frag:bm,meshnormal_vert:Tm,meshnormal_frag:Em,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Im,meshtoon_frag:Lm,points_vert:Dm,points_frag:Nm,shadow_vert:Um,shadow_frag:Fm,sprite_vert:Bm,sprite_frag:Om},ge={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Mn={basic:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Wt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Wt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Wt([ge.points,ge.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Wt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Wt([ge.common,ge.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Wt([ge.sprite,ge.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Wt([ge.common,ge.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Wt([ge.lights,ge.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Mn.physical={uniforms:Wt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const wr={r:0,b:0,g:0},vi=new bn,km=new Xe;function zm(r,e,t,n,i,s,o){const a=new Oe(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1;const _=g(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),v=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===eo)?(h===void 0&&(h=new P(new et(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:hs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vi.copy(v.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(vi)),h.material.toneMapped=st.getTransfer(_.colorSpace)!==gt,(u!==_||f!==_.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new P(new ui(2,2),new Xn({name:"BackgroundMaterial",uniforms:hs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(wr,Vh(r)),n.buffers.color.setClear(wr.r,wr.g,wr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m}}function Hm(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(S,C,D,B,Y){let z=!1;const N=u(B,D,C);s!==N&&(s=N,l(s.object)),z=d(S,B,D,Y),z&&g(S,B,D,Y),Y!==null&&e.update(Y,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(S,C,D,B),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,C,D){const B=D.wireframe===!0;let Y=n[S.id];Y===void 0&&(Y={},n[S.id]=Y);let z=Y[C.id];z===void 0&&(z={},Y[C.id]=z);let N=z[B];return N===void 0&&(N=f(c()),z[B]=N),N}function f(S){const C=[],D=[],B=[];for(let Y=0;Y<t;Y++)C[Y]=0,D[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,C,D,B){const Y=s.attributes,z=C.attributes;let N=0;const H=D.getAttributes();for(const F in H)if(H[F].location>=0){const J=Y[F];let O=z[F];if(O===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),J===void 0||J.attribute!==O||O&&J.data!==O.data)return!0;N++}return s.attributesNum!==N||s.index!==B}function g(S,C,D,B){const Y={},z=C.attributes;let N=0;const H=D.getAttributes();for(const F in H)if(H[F].location>=0){let J=z[F];J===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));const O={};O.attribute=J,J&&J.data&&(O.data=J.data),Y[F]=O,N++}s.attributes=Y,s.attributesNum=N,s.index=B}function x(){const S=s.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const D=s.newAttributes,B=s.enabledAttributes,Y=s.attributeDivisors;D[S]=1,B[S]===0&&(r.enableVertexAttribArray(S),B[S]=1),Y[S]!==C&&(r.vertexAttribDivisor(S,C),Y[S]=C)}function y(){const S=s.newAttributes,C=s.enabledAttributes;for(let D=0,B=C.length;D<B;D++)C[D]!==S[D]&&(r.disableVertexAttribArray(D),C[D]=0)}function v(S,C,D,B,Y,z,N){N===!0?r.vertexAttribIPointer(S,C,D,Y,z):r.vertexAttribPointer(S,C,D,B,Y,z)}function _(S,C,D,B){x();const Y=B.attributes,z=D.getAttributes(),N=C.defaultAttributeValues;for(const H in z){const F=z[H];if(F.location>=0){let G=Y[H];if(G===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){const J=G.normalized,O=G.itemSize,q=e.get(G);if(q===void 0)continue;const re=q.buffer,U=q.type,j=q.bytesPerElement,ie=U===r.INT||U===r.UNSIGNED_INT||G.gpuType===Qa;if(G.isInterleavedBufferAttribute){const Q=G.data,ce=Q.stride,Te=G.offset;if(Q.isInstancedInterleavedBuffer){for(let Be=0;Be<F.locationSize;Be++)p(F.location+Be,Q.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Be=0;Be<F.locationSize;Be++)m(F.location+Be);r.bindBuffer(r.ARRAY_BUFFER,re);for(let Be=0;Be<F.locationSize;Be++)v(F.location+Be,O/F.locationSize,U,J,ce*j,(Te+O/F.locationSize*Be)*j,ie)}else{if(G.isInstancedBufferAttribute){for(let Q=0;Q<F.locationSize;Q++)p(F.location+Q,G.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Q=0;Q<F.locationSize;Q++)m(F.location+Q);r.bindBuffer(r.ARRAY_BUFFER,re);for(let Q=0;Q<F.locationSize;Q++)v(F.location+Q,O/F.locationSize,U,J,O*j,O/F.locationSize*Q*j,ie)}}else if(N!==void 0){const J=N[H];if(J!==void 0)switch(J.length){case 2:r.vertexAttrib2fv(F.location,J);break;case 3:r.vertexAttrib3fv(F.location,J);break;case 4:r.vertexAttrib4fv(F.location,J);break;default:r.vertexAttrib1fv(F.location,J)}}}}y()}function b(){R();for(const S in n){const C=n[S];for(const D in C){const B=C[D];for(const Y in B)h(B[Y].object),delete B[Y];delete C[D]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const D in C){const B=C[D];for(const Y in B)h(B[Y].object),delete B[Y];delete C[D]}delete n[S.id]}function T(S){for(const C in n){const D=n[C];if(D[S.id]===void 0)continue;const B=D[S.id];for(const Y in B)h(B[Y].object),delete B[Y];delete D[S.id]}}function R(){M(),o=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Vm(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gm(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==sn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Wn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_n&&!R)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function Wm(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new Si,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const y=s?0:n,v=y*4;let _=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let b=0;b!==v;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Xm(r){let e=new WeakMap;function t(o,a){return a===ha?o.mapping=rs:a===ua&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ha||a===ua)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new tf(c.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class hc extends Gh{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ji=4,hl=[.125,.215,.35,.446,.526,.582],Ti=20,Io=new hc,ul=new Oe;let Lo=null,Do=0,No=0,Uo=!1;const wi=(1+Math.sqrt(5))/2,Yi=1/wi,dl=[new L(-wi,Yi,0),new L(wi,Yi,0),new L(-Yi,0,wi),new L(Yi,0,wi),new L(0,wi,-Yi),new L(0,wi,Yi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class fl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Lo=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Do,No),this._renderer.xr.enabled=Uo,e.scissorTest=!1,br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Qs,format:sn,colorSpace:$t,depthBuffer:!1},i=pl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qm(s)),this._blurMaterial=Ym(s,e,t)}return i}_compileMaterial(e){const t=new P(this._lodPlanes[0],e);this._renderer.compile(t,Io)}_sceneToCubeUV(e,t,n,i){const a=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ul),h.toneMapping=li,h.autoClear=!1;const d=new Pe({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new P(new et,d);let x=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(ul),x=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const v=this._cubeSize;br(i,y*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===rs||e.mapping===os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ml());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new P(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;br(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Io)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=dl[(i-s-1)%dl.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new P(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ti-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Ti;m>Ti&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);const p=[];let y=0;for(let T=0;T<Ti;++T){const R=T/x,M=Math.exp(-R*R/2);p.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const _=this._sizeLods[i],b=3*_*(i>v-Ji?i-v+Ji:0),w=4*(this._cubeSize-_);br(t,b,w,3*_,2*_),c.setRenderTarget(t),c.render(u,Io)}}function qm(r){const e=[],t=[],n=[];let i=r;const s=r-Ji+1+hl.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>r-Ji?c=hl[o-r+Ji-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){const T=w%3*2/3-1,R=w>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(M,x*g*w),v.set(f,m*g*w);const S=[w,w,w,w,w,w];_.set(S,p*g*w)}const b=new Ut;b.setAttribute("position",new Yt(y,x)),b.setAttribute("uv",new Yt(v,m)),b.setAttribute("faceIndex",new Yt(_,p)),e.push(b),i>Ji&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pl(r,e,t){const n=new Ai(r,e,t);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Ym(r,e,t){const n=new Float32Array(Ti),i=new L(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ml(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function gl(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function uc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $m(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ha||c===ua,h=c===rs||c===os;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new fl(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new fl(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Km(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jm(r,e,t,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)e.update(f[g],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],r.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){const b=y[v+0],w=y[v+1],T=y[v+2];f.push(b,w,w,T,T,b)}}else if(g!==void 0){const y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){const b=v+0,w=v+1,T=v+2;f.push(b,w,w,T,T,b)}}else return;const m=new(Uh(f)?Hh:zh)(f,1);m.version=x;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Zm(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Qm(r,e,t){const n=new WeakMap,i=new lt;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let b=a.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const T=new Float32Array(b*w*4*u),R=new Bh(T,b,w,u);R.type=_n,R.needsUpdate=!0;const M=_*4;for(let C=0;C<u;C++){const D=p[C],B=y[C],Y=v[C],z=b*w*4*C;for(let N=0;N<D.count;N++){const H=N*M;g===!0&&(i.fromBufferAttribute(D,N),T[z+H+0]=i.x,T[z+H+1]=i.y,T[z+H+2]=i.z,T[z+H+3]=0),x===!0&&(i.fromBufferAttribute(B,N),T[z+H+4]=i.x,T[z+H+5]=i.y,T[z+H+6]=i.z,T[z+H+7]=0),m===!0&&(i.fromBufferAttribute(Y,N),T[z+H+8]=i.x,T[z+H+9]=i.y,T[z+H+10]=i.z,T[z+H+11]=Y.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new xe(b,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function e0(r,e,t,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}class qh extends Lt{constructor(e,t,n,i,s,o,a,c,l,h=ts){if(h!==ts&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=Ei),n===void 0&&h===cs&&(n=as),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ot,this.minFilter=c!==void 0?c:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Yh=new Lt,_l=new qh(1,1),$h=new Bh,Kh=new kd,jh=new Wh,xl=[],vl=[],yl=new Float32Array(16),Ml=new Float32Array(9),Sl=new Float32Array(4);function ms(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=xl[i];if(s===void 0&&(s=new Float32Array(i),xl[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Dt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Nt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function io(r,e){let t=vl[e];t===void 0&&(t=new Int32Array(e),vl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function t0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function n0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2fv(this.addr,e),Nt(t,e)}}function i0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;r.uniform3fv(this.addr,e),Nt(t,e)}}function s0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4fv(this.addr,e),Nt(t,e)}}function r0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Sl.set(n),r.uniformMatrix2fv(this.addr,!1,Sl),Nt(t,n)}}function o0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Ml.set(n),r.uniformMatrix3fv(this.addr,!1,Ml),Nt(t,n)}}function a0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;yl.set(n),r.uniformMatrix4fv(this.addr,!1,yl),Nt(t,n)}}function c0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function l0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2iv(this.addr,e),Nt(t,e)}}function h0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3iv(this.addr,e),Nt(t,e)}}function u0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4iv(this.addr,e),Nt(t,e)}}function d0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function f0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2uiv(this.addr,e),Nt(t,e)}}function p0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3uiv(this.addr,e),Nt(t,e)}}function m0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4uiv(this.addr,e),Nt(t,e)}}function g0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(_l.compareFunction=Nh,s=_l):s=Yh,t.setTexture2D(e||s,i)}function _0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Kh,i)}function x0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||jh,i)}function v0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||$h,i)}function y0(r){switch(r){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return o0;case 35676:return a0;case 5124:case 35670:return c0;case 35667:case 35671:return l0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return v0}}function M0(r,e){r.uniform1fv(this.addr,e)}function S0(r,e){const t=ms(e,this.size,2);r.uniform2fv(this.addr,t)}function w0(r,e){const t=ms(e,this.size,3);r.uniform3fv(this.addr,t)}function b0(r,e){const t=ms(e,this.size,4);r.uniform4fv(this.addr,t)}function T0(r,e){const t=ms(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function E0(r,e){const t=ms(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function A0(r,e){const t=ms(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function R0(r,e){r.uniform1iv(this.addr,e)}function C0(r,e){r.uniform2iv(this.addr,e)}function P0(r,e){r.uniform3iv(this.addr,e)}function I0(r,e){r.uniform4iv(this.addr,e)}function L0(r,e){r.uniform1uiv(this.addr,e)}function D0(r,e){r.uniform2uiv(this.addr,e)}function N0(r,e){r.uniform3uiv(this.addr,e)}function U0(r,e){r.uniform4uiv(this.addr,e)}function F0(r,e,t){const n=this.cache,i=e.length,s=io(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Yh,s[o])}function B0(r,e,t){const n=this.cache,i=e.length,s=io(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Kh,s[o])}function O0(r,e,t){const n=this.cache,i=e.length,s=io(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||jh,s[o])}function k0(r,e,t){const n=this.cache,i=e.length,s=io(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||$h,s[o])}function z0(r){switch(r){case 5126:return M0;case 35664:return S0;case 35665:return w0;case 35666:return b0;case 35674:return T0;case 35675:return E0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return I0;case 5125:return L0;case 36294:return D0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return k0}}class H0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y0(t.type)}}class V0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}}class G0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function wl(r,e){r.seq.push(e),r.map[e.id]=e}function W0(r,e,t){const n=r.name,i=n.length;for(Fo.lastIndex=0;;){const s=Fo.exec(n),o=Fo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){wl(t,l===void 0?new H0(a,r,e):new V0(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new G0(a),wl(t,u)),t=u}}}class Wr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);W0(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function bl(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const X0=37297;let q0=0;function Y0(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Tl=new Ke;function $0(r){st._getMatrix(Tl,st.workingColorSpace,r);const e=`mat3( ${Tl.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case to:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function El(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Y0(r.getShaderSource(e),o)}else return i}function K0(r,e){const t=$0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j0(r,e){let t;switch(e){case $u:t="Linear";break;case Ku:t="Reinhard";break;case ju:t="Cineon";break;case Mh:t="ACESFilmic";break;case Ju:t="AgX";break;case Qu:t="Neutral";break;case Zu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Tr=new L;function Z0(){st.getLuminanceCoefficients(Tr);const r=Tr.x.toFixed(4),e=Tr.y.toFixed(4),t=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function Q0(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function eg(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Fs(r){return r!==""}function Al(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(r){return r.replace(tg,ig)}const ng=new Map;function ig(r,e){let t=Ze[e];if(t===void 0){const n=ng.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ha(t)}const sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cl(r){return r.replace(sg,rg)}function rg(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Pl(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function og(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function ag(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case rs:case os:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cg(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case os:e="ENVMAP_MODE_REFRACTION";break}return e}function lg(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case yh:e="ENVMAP_BLENDING_MULTIPLY";break;case qu:e="ENVMAP_BLENDING_MIX";break;case Yu:e="ENVMAP_BLENDING_ADD";break}return e}function hg(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ug(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=og(t),l=ag(t),h=cg(t),u=lg(t),f=hg(t),d=J0(t),g=Q0(s),x=i.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(m=[Pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[Pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Ze.tonemapping_pars_fragment:"",t.toneMapping!==li?j0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,K0("linearToOutputTexel",t.outputColorSpace),Z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fs).join(`
`)),o=Ha(o),o=Al(o,t),o=Rl(o,t),a=Ha(a),a=Al(a,t),a=Rl(a,t),o=Cl(o),a=Cl(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+o,_=y+p+a,b=bl(i,i.VERTEX_SHADER,v),w=bl(i,i.FRAGMENT_SHADER,_);i.attachShader(x,b),i.attachShader(x,w),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(C){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(x).trim(),B=i.getShaderInfoLog(b).trim(),Y=i.getShaderInfoLog(w).trim();let z=!0,N=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,b,w);else{const H=El(i,b,"vertex"),F=El(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+H+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||Y==="")&&(N=!1);N&&(C.diagnostics={runnable:z,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(b),i.deleteShader(w),R=new Wr(i,x),M=eg(i,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,X0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}let dg=0;class fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new pg(e),t.set(e,n)),n}}class pg{constructor(e){this.id=dg++,this.code=e,this.usedTimes=0}}function mg(r,e,t,n,i,s,o){const a=new Oh,c=new fg,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,C,D,B){const Y=D.fog,z=B.geometry,N=M.isMeshStandardMaterial?D.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),F=H&&H.mapping===eo?H.image.height:null,G=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,O=J!==void 0?J.length:0;let q=0;z.morphAttributes.position!==void 0&&(q=1),z.morphAttributes.normal!==void 0&&(q=2),z.morphAttributes.color!==void 0&&(q=3);let re,U,j,ie;if(G){const pt=Mn[G];re=pt.vertexShader,U=pt.fragmentShader}else re=M.vertexShader,U=M.fragmentShader,c.update(M),j=c.getVertexShaderID(M),ie=c.getFragmentShaderID(M);const Q=r.getRenderTarget(),ce=r.state.buffers.depth.getReversed(),Te=B.isInstancedMesh===!0,Be=B.isBatchedMesh===!0,Je=!!M.map,Qe=!!M.matcap,_t=!!H,V=!!M.aoMap,wt=!!M.lightMap,ue=!!M.bumpMap,he=!!M.normalMap,fe=!!M.displacementMap,Fe=!!M.emissiveMap,de=!!M.metalnessMap,I=!!M.roughnessMap,E=M.anisotropy>0,$=M.clearcoat>0,te=M.dispersion>0,oe=M.iridescence>0,ne=M.sheen>0,Ie=M.transmission>0,me=E&&!!M.anisotropyMap,Me=$&&!!M.clearcoatMap,qe=$&&!!M.clearcoatNormalMap,ae=$&&!!M.clearcoatRoughnessMap,Ee=oe&&!!M.iridescenceMap,ke=oe&&!!M.iridescenceThicknessMap,Ge=ne&&!!M.sheenColorMap,Ae=ne&&!!M.sheenRoughnessMap,rt=!!M.specularMap,je=!!M.specularColorMap,xt=!!M.specularIntensityMap,k=Ie&&!!M.transmissionMap,ve=Ie&&!!M.thicknessMap,ee=!!M.gradientMap,se=!!M.alphaMap,be=M.alphaTest>0,Se=!!M.alphaHash,Ye=!!M.extensions;let At=li;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(At=r.toneMapping);const kt={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:re,fragmentShader:U,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:ie,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Be,batchingColor:Be&&B._colorsTexture!==null,instancing:Te,instancingColor:Te&&B.instanceColor!==null,instancingMorph:Te&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:$t,alphaToCoverage:!!M.alphaToCoverage,map:Je,matcap:Qe,envMap:_t,envMapMode:_t&&H.mapping,envMapCubeUVHeight:F,aoMap:V,lightMap:wt,bumpMap:ue,normalMap:he,displacementMap:f&&fe,emissiveMap:Fe,normalMapObjectSpace:he&&M.normalMapType===ad,normalMapTangentSpace:he&&M.normalMapType===ac,metalnessMap:de,roughnessMap:I,anisotropy:E,anisotropyMap:me,clearcoat:$,clearcoatMap:Me,clearcoatNormalMap:qe,clearcoatRoughnessMap:ae,dispersion:te,iridescence:oe,iridescenceMap:Ee,iridescenceThicknessMap:ke,sheen:ne,sheenColorMap:Ge,sheenRoughnessMap:Ae,specularMap:rt,specularColorMap:je,specularIntensityMap:xt,transmission:Ie,transmissionMap:k,thicknessMap:ve,gradientMap:ee,opaque:M.transparent===!1&&M.blending===es&&M.alphaToCoverage===!1,alphaMap:se,alphaTest:be,alphaHash:Se,combine:M.combine,mapUv:Je&&x(M.map.channel),aoMapUv:V&&x(M.aoMap.channel),lightMapUv:wt&&x(M.lightMap.channel),bumpMapUv:ue&&x(M.bumpMap.channel),normalMapUv:he&&x(M.normalMap.channel),displacementMapUv:fe&&x(M.displacementMap.channel),emissiveMapUv:Fe&&x(M.emissiveMap.channel),metalnessMapUv:de&&x(M.metalnessMap.channel),roughnessMapUv:I&&x(M.roughnessMap.channel),anisotropyMapUv:me&&x(M.anisotropyMap.channel),clearcoatMapUv:Me&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:qe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(M.sheenRoughnessMap.channel),specularMapUv:rt&&x(M.specularMap.channel),specularColorMapUv:je&&x(M.specularColorMap.channel),specularIntensityMapUv:xt&&x(M.specularIntensityMap.channel),transmissionMapUv:k&&x(M.transmissionMap.channel),thicknessMapUv:ve&&x(M.thicknessMap.channel),alphaMapUv:se&&x(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(he||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(Je||se),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ce,skinning:B.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:At,decodeVideoTexture:Je&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===gt,decodeVideoTextureEmissive:Fe&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ft,flipSided:M.side===qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ye&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&M.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(S,M),v(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const S=g[M.type];let C;if(S){const D=Mn[S];C=Zd.clone(D.uniforms)}else C=M.uniforms;return C}function b(M,S){let C;for(let D=0,B=h.length;D<B;D++){const Y=h[D];if(Y.cacheKey===S){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new ug(r,S,M,s),h.push(C)),C}function w(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:R}}function gg(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function _g(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Il(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ll(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||_g),n.length>1&&n.sort(f||Il),i.length>1&&i.sort(f||Il)}function h(){for(let u=e,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function xg(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new Ll,r.set(n,[o])):i>=s.length?(o=new Ll,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function vg(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Oe};break;case"SpotLight":t={position:new L,direction:new L,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new L,halfWidth:new L,halfHeight:new L};break}return r[e.id]=t,t}}}function yg(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Mg=0;function Sg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function wg(r){const e=new vg,t=yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,s=new Xe,o=new Xe;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,b=0,w=0,T=0;l.sort(Sg);for(let M=0,S=l.length;M<S;M++){const C=l[M],D=C.color,B=C.intensity,Y=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*B,u+=D.g*B,f+=D.b*B;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],B);T++}else if(C.isDirectionalLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const H=C.shadow,F=t.get(C);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=N,d++}else if(C.isSpotLight){const N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(D).multiplyScalar(B),N.distance=Y,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[x]=N;const H=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,H.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=H.matrix,C.castShadow){const F=t.get(C);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=z,_++}x++}else if(C.isRectAreaLight){const N=e.get(C);N.color.copy(D).multiplyScalar(B),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){const H=C.shadow,F=t.get(C);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=N,g++}else if(C.isHemisphereLight){const N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(B),N.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[p]=N,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=T,n.version=Mg++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Dl(r){const e=new wg(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function bg(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new Dl(r),e.set(i,[a])):s>=o.length?(a=new Dl(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Tg extends vn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Eg extends vn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cg(r,e,t){let n=new lc;const i=new xe,s=new xe,o=new lt,a=new Tg({depthPacking:od}),c=new Eg,l={},h=t.maxTextureSize,u={[Gn]:qt,[qt]:Gn,[ft]:ft},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new P(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let p=this.type;this.render=function(w,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=r.getRenderTarget(),S=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),D=r.state;D.setBlending(ci),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=p!==On&&this.type===On,Y=p===On&&this.type!==On;for(let z=0,N=w.length;z<N;z++){const H=w[z],F=H.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const G=F.getFrameExtents();if(i.multiply(G),s.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/G.x),i.x=s.x*G.x,F.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/G.y),i.y=s.y*G.y,F.mapSize.y=s.y)),F.map===null||B===!0||Y===!0){const O=this.type!==On?{minFilter:Ot,magFilter:Ot}:{};F.map!==null&&F.map.dispose(),F.map=new Ai(i.x,i.y,O),F.map.texture.name=H.name+".shadowMap",F.camera.updateProjectionMatrix()}r.setRenderTarget(F.map),r.clear();const J=F.getViewportCount();for(let O=0;O<J;O++){const q=F.getViewport(O);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),D.viewport(o),F.updateMatrices(H,O),n=F.getFrustum(),_(T,R,F.camera,H,this.type)}F.isPointLightShadow!==!0&&this.type===On&&y(F,R),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,S,C)};function y(w,T){const R=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ai(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(T,null,R,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(T,null,R,d,x,null)}function v(w,T,R,M){let S=null;const C=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=S.uuid,B=T.uuid;let Y=l[D];Y===void 0&&(Y={},l[D]=Y);let z=Y[B];z===void 0&&(z=S.clone(),Y[B]=z,T.addEventListener("dispose",b)),S=z}if(S.visible=T.visible,S.wireframe=T.wireframe,M===On?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=r.properties.get(S);D.light=R}return S}function _(w,T,R,M,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===On)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const B=e.update(w),Y=w.material;if(Array.isArray(Y)){const z=B.groups;for(let N=0,H=z.length;N<H;N++){const F=z[N],G=Y[F.materialIndex];if(G&&G.visible){const J=v(w,G,M,S);w.onBeforeShadow(r,w,T,R,B,J,F),r.renderBufferDirect(R,null,B,J,w,F),w.onAfterShadow(r,w,T,R,B,J,F)}}}else if(Y.visible){const z=v(w,Y,M,S);w.onBeforeShadow(r,w,T,R,B,z,null),r.renderBufferDirect(R,null,B,z,w,null),w.onAfterShadow(r,w,T,R,B,z,null)}}const D=w.children;for(let B=0,Y=D.length;B<Y;B++)_(D[B],T,R,M,S)}function b(w){w.target.removeEventListener("dispose",b);for(const R in l){const M=l[R],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Pg={[ia]:sa,[ra]:ca,[oa]:la,[ss]:aa,[sa]:ia,[ca]:ra,[la]:oa,[aa]:ss};function Ig(r,e){function t(){let k=!1;const ve=new lt;let ee=null;const se=new lt(0,0,0,0);return{setMask:function(be){ee!==be&&!k&&(r.colorMask(be,be,be,be),ee=be)},setLocked:function(be){k=be},setClear:function(be,Se,Ye,At,kt){kt===!0&&(be*=At,Se*=At,Ye*=At),ve.set(be,Se,Ye,At),se.equals(ve)===!1&&(r.clearColor(be,Se,Ye,At),se.copy(ve))},reset:function(){k=!1,ee=null,se.set(-1,0,0,0)}}}function n(){let k=!1,ve=!1,ee=null,se=null,be=null;return{setReversed:function(Se){if(ve!==Se){const Ye=e.get("EXT_clip_control");ve?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const At=be;be=null,this.setClear(At)}ve=Se},getReversed:function(){return ve},setTest:function(Se){Se?Q(r.DEPTH_TEST):ce(r.DEPTH_TEST)},setMask:function(Se){ee!==Se&&!k&&(r.depthMask(Se),ee=Se)},setFunc:function(Se){if(ve&&(Se=Pg[Se]),se!==Se){switch(Se){case ia:r.depthFunc(r.NEVER);break;case sa:r.depthFunc(r.ALWAYS);break;case ra:r.depthFunc(r.LESS);break;case ss:r.depthFunc(r.LEQUAL);break;case oa:r.depthFunc(r.EQUAL);break;case aa:r.depthFunc(r.GEQUAL);break;case ca:r.depthFunc(r.GREATER);break;case la:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}se=Se}},setLocked:function(Se){k=Se},setClear:function(Se){be!==Se&&(ve&&(Se=1-Se),r.clearDepth(Se),be=Se)},reset:function(){k=!1,ee=null,se=null,be=null,ve=!1}}}function i(){let k=!1,ve=null,ee=null,se=null,be=null,Se=null,Ye=null,At=null,kt=null;return{setTest:function(pt){k||(pt?Q(r.STENCIL_TEST):ce(r.STENCIL_TEST))},setMask:function(pt){ve!==pt&&!k&&(r.stencilMask(pt),ve=pt)},setFunc:function(pt,ln,Pn){(ee!==pt||se!==ln||be!==Pn)&&(r.stencilFunc(pt,ln,Pn),ee=pt,se=ln,be=Pn)},setOp:function(pt,ln,Pn){(Se!==pt||Ye!==ln||At!==Pn)&&(r.stencilOp(pt,ln,Pn),Se=pt,Ye=ln,At=Pn)},setLocked:function(pt){k=pt},setClear:function(pt){kt!==pt&&(r.clearStencil(pt),kt=pt)},reset:function(){k=!1,ve=null,ee=null,se=null,be=null,Se=null,Ye=null,At=null,kt=null}}}const s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,w=null,T=new Oe(0,0,0),R=0,M=!1,S=null,C=null,D=null,B=null,Y=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,H=0;const F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=H>=2);let G=null,J={};const O=r.getParameter(r.SCISSOR_BOX),q=r.getParameter(r.VIEWPORT),re=new lt().fromArray(O),U=new lt().fromArray(q);function j(k,ve,ee,se){const be=new Uint8Array(4),Se=r.createTexture();r.bindTexture(k,Se),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ye=0;Ye<ee;Ye++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ve,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(ve+Ye,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return Se}const ie={};ie[r.TEXTURE_2D]=j(r.TEXTURE_2D,r.TEXTURE_2D,1),ie[r.TEXTURE_CUBE_MAP]=j(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[r.TEXTURE_2D_ARRAY]=j(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ie[r.TEXTURE_3D]=j(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(r.DEPTH_TEST),o.setFunc(ss),ue(!1),he(Fc),Q(r.CULL_FACE),V(ci);function Q(k){h[k]!==!0&&(r.enable(k),h[k]=!0)}function ce(k){h[k]!==!1&&(r.disable(k),h[k]=!1)}function Te(k,ve){return u[k]!==ve?(r.bindFramebuffer(k,ve),u[k]=ve,k===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ve),k===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ve),!0):!1}function Be(k,ve){let ee=d,se=!1;if(k){ee=f.get(ve),ee===void 0&&(ee=[],f.set(ve,ee));const be=k.textures;if(ee.length!==be.length||ee[0]!==r.COLOR_ATTACHMENT0){for(let Se=0,Ye=be.length;Se<Ye;Se++)ee[Se]=r.COLOR_ATTACHMENT0+Se;ee.length=be.length,se=!0}}else ee[0]!==r.BACK&&(ee[0]=r.BACK,se=!0);se&&r.drawBuffers(ee)}function Je(k){return g!==k?(r.useProgram(k),g=k,!0):!1}const Qe={[bi]:r.FUNC_ADD,[Cu]:r.FUNC_SUBTRACT,[Pu]:r.FUNC_REVERSE_SUBTRACT};Qe[Iu]=r.MIN,Qe[Lu]=r.MAX;const _t={[Du]:r.ZERO,[Nu]:r.ONE,[Uu]:r.SRC_COLOR,[ta]:r.SRC_ALPHA,[Hu]:r.SRC_ALPHA_SATURATE,[ku]:r.DST_COLOR,[Bu]:r.DST_ALPHA,[Fu]:r.ONE_MINUS_SRC_COLOR,[na]:r.ONE_MINUS_SRC_ALPHA,[zu]:r.ONE_MINUS_DST_COLOR,[Ou]:r.ONE_MINUS_DST_ALPHA,[Vu]:r.CONSTANT_COLOR,[Gu]:r.ONE_MINUS_CONSTANT_COLOR,[Wu]:r.CONSTANT_ALPHA,[Xu]:r.ONE_MINUS_CONSTANT_ALPHA};function V(k,ve,ee,se,be,Se,Ye,At,kt,pt){if(k===ci){x===!0&&(ce(r.BLEND),x=!1);return}if(x===!1&&(Q(r.BLEND),x=!0),k!==Ru){if(k!==m||pt!==M){if((p!==bi||_!==bi)&&(r.blendEquation(r.FUNC_ADD),p=bi,_=bi),pt)switch(k){case es:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bc:r.blendFunc(r.ONE,r.ONE);break;case Oc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case kc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case es:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bc:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Oc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case kc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,v=null,b=null,w=null,T.set(0,0,0),R=0,m=k,M=pt}return}be=be||ve,Se=Se||ee,Ye=Ye||se,(ve!==p||be!==_)&&(r.blendEquationSeparate(Qe[ve],Qe[be]),p=ve,_=be),(ee!==y||se!==v||Se!==b||Ye!==w)&&(r.blendFuncSeparate(_t[ee],_t[se],_t[Se],_t[Ye]),y=ee,v=se,b=Se,w=Ye),(At.equals(T)===!1||kt!==R)&&(r.blendColor(At.r,At.g,At.b,kt),T.copy(At),R=kt),m=k,M=!1}function wt(k,ve){k.side===ft?ce(r.CULL_FACE):Q(r.CULL_FACE);let ee=k.side===qt;ve&&(ee=!ee),ue(ee),k.blending===es&&k.transparent===!1?V(ci):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const se=k.stencilWrite;a.setTest(se),se&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Fe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function ue(k){S!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),S=k)}function he(k){k!==Eu?(Q(r.CULL_FACE),k!==C&&(k===Fc?r.cullFace(r.BACK):k===Au?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ce(r.CULL_FACE),C=k}function fe(k){k!==D&&(N&&r.lineWidth(k),D=k)}function Fe(k,ve,ee){k?(Q(r.POLYGON_OFFSET_FILL),(B!==ve||Y!==ee)&&(r.polygonOffset(ve,ee),B=ve,Y=ee)):ce(r.POLYGON_OFFSET_FILL)}function de(k){k?Q(r.SCISSOR_TEST):ce(r.SCISSOR_TEST)}function I(k){k===void 0&&(k=r.TEXTURE0+z-1),G!==k&&(r.activeTexture(k),G=k)}function E(k,ve,ee){ee===void 0&&(G===null?ee=r.TEXTURE0+z-1:ee=G);let se=J[ee];se===void 0&&(se={type:void 0,texture:void 0},J[ee]=se),(se.type!==k||se.texture!==ve)&&(G!==ee&&(r.activeTexture(ee),G=ee),r.bindTexture(k,ve||ie[k]),se.type=k,se.texture=ve)}function $(){const k=J[G];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function te(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qe(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ge(k){re.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),re.copy(k))}function Ae(k){U.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),U.copy(k))}function rt(k,ve){let ee=l.get(ve);ee===void 0&&(ee=new WeakMap,l.set(ve,ee));let se=ee.get(k);se===void 0&&(se=r.getUniformBlockIndex(ve,k.name),ee.set(k,se))}function je(k,ve){const se=l.get(ve).get(k);c.get(ve)!==se&&(r.uniformBlockBinding(ve,se,k.__bindingPointIndex),c.set(ve,se))}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},G=null,J={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,w=null,T=new Oe(0,0,0),R=0,M=!1,S=null,C=null,D=null,B=null,Y=null,re.set(0,0,r.canvas.width,r.canvas.height),U.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:ce,bindFramebuffer:Te,drawBuffers:Be,useProgram:Je,setBlending:V,setMaterial:wt,setFlipSided:ue,setCullFace:he,setLineWidth:fe,setPolygonOffset:Fe,setScissorTest:de,activeTexture:I,bindTexture:E,unbindTexture:$,compressedTexImage2D:te,compressedTexImage3D:oe,texImage2D:Ee,texImage3D:ke,updateUBOMapping:rt,uniformBlockBinding:je,texStorage2D:qe,texStorage3D:ae,texSubImage2D:ne,texSubImage3D:Ie,compressedTexSubImage2D:me,compressedTexSubImage3D:Me,scissor:Ge,viewport:Ae,reset:xt}}function Nl(r,e,t,n){const i=Lg(n);switch(t){case Ah:return r*e;case Ch:return r*e;case Ph:return r*e*2;case nc:return r*e/i.components*i.byteLength;case ic:return r*e/i.components*i.byteLength;case Ih:return r*e*2/i.components*i.byteLength;case sc:return r*e*2/i.components*i.byteLength;case Rh:return r*e*3/i.components*i.byteLength;case sn:return r*e*4/i.components*i.byteLength;case rc:return r*e*4/i.components*i.byteLength;case kr:case zr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Vr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case fa:case ma:return Math.max(r,16)*Math.max(e,8)/4;case da:case pa:return Math.max(r,8)*Math.max(e,8)/2;case ga:case _a:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case xa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case wa:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ba:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case La:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Gr:case Da:case Na:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Lh:case Ua:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Fa:case Ba:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lg(r){switch(r){case Wn:case bh:return{byteLength:1,components:1};case Xs:case Th:case Qs:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case Ei:case Qa:case _n:return{byteLength:4,components:1};case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Dg(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return d?new OffscreenCanvas(I,E):$s("canvas")}function x(I,E,$){let te=1;const oe=de(I);if((oe.width>$||oe.height>$)&&(te=$/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ne=Math.floor(te*oe.width),Ie=Math.floor(te*oe.height);u===void 0&&(u=g(ne,Ie));const me=E?g(ne,Ie):u;return me.width=ne,me.height=Ie,me.getContext("2d").drawImage(I,0,0,ne,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ne+"x"+Ie+")."),me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(I,E,$,te,oe=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ne=E;if(E===r.RED&&($===r.FLOAT&&(ne=r.R32F),$===r.HALF_FLOAT&&(ne=r.R16F),$===r.UNSIGNED_BYTE&&(ne=r.R8)),E===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(ne=r.R8UI),$===r.UNSIGNED_SHORT&&(ne=r.R16UI),$===r.UNSIGNED_INT&&(ne=r.R32UI),$===r.BYTE&&(ne=r.R8I),$===r.SHORT&&(ne=r.R16I),$===r.INT&&(ne=r.R32I)),E===r.RG&&($===r.FLOAT&&(ne=r.RG32F),$===r.HALF_FLOAT&&(ne=r.RG16F),$===r.UNSIGNED_BYTE&&(ne=r.RG8)),E===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(ne=r.RG8UI),$===r.UNSIGNED_SHORT&&(ne=r.RG16UI),$===r.UNSIGNED_INT&&(ne=r.RG32UI),$===r.BYTE&&(ne=r.RG8I),$===r.SHORT&&(ne=r.RG16I),$===r.INT&&(ne=r.RG32I)),E===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(ne=r.RGB8UI),$===r.UNSIGNED_SHORT&&(ne=r.RGB16UI),$===r.UNSIGNED_INT&&(ne=r.RGB32UI),$===r.BYTE&&(ne=r.RGB8I),$===r.SHORT&&(ne=r.RGB16I),$===r.INT&&(ne=r.RGB32I)),E===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(ne=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(ne=r.RGBA16UI),$===r.UNSIGNED_INT&&(ne=r.RGBA32UI),$===r.BYTE&&(ne=r.RGBA8I),$===r.SHORT&&(ne=r.RGBA16I),$===r.INT&&(ne=r.RGBA32I)),E===r.RGB&&$===r.UNSIGNED_INT_5_9_9_9_REV&&(ne=r.RGB9_E5),E===r.RGBA){const Ie=oe?to:st.getTransfer(te);$===r.FLOAT&&(ne=r.RGBA32F),$===r.HALF_FLOAT&&(ne=r.RGBA16F),$===r.UNSIGNED_BYTE&&(ne=Ie===gt?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT_4_4_4_4&&(ne=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(ne=r.RGB5_A1)}return(ne===r.R16F||ne===r.R32F||ne===r.RG16F||ne===r.RG32F||ne===r.RGBA16F||ne===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(I,E){let $;return I?E===null||E===Ei||E===as?$=r.DEPTH24_STENCIL8:E===_n?$=r.DEPTH32F_STENCIL8:E===Xs&&($=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ei||E===as?$=r.DEPTH_COMPONENT24:E===_n?$=r.DEPTH_COMPONENT32F:E===Xs&&($=r.DEPTH_COMPONENT16),$}function b(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ot&&I.minFilter!==nn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){const E=I.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&h.delete(E)}function T(I){const E=I.target;E.removeEventListener("dispose",T),S(E)}function R(I){const E=n.get(I);if(E.__webglInit===void 0)return;const $=I.source,te=f.get($);if(te){const oe=te[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(I),Object.keys(te).length===0&&f.delete($)}n.remove(I)}function M(I){const E=n.get(I);r.deleteTexture(E.__webglTexture);const $=I.source,te=f.get($);delete te[E.__cacheKey],o.memory.textures--}function S(I){const E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let oe=0;oe<E.__webglFramebuffer[te].length;oe++)r.deleteFramebuffer(E.__webglFramebuffer[te][oe]);else r.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)r.deleteFramebuffer(E.__webglFramebuffer[te]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=I.textures;for(let te=0,oe=$.length;te<oe;te++){const ne=n.get($[te]);ne.__webglTexture&&(r.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove($[te])}n.remove(I)}let C=0;function D(){C=0}function B(){const I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function Y(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function z(I,E){const $=n.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){const te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U($,I,E);return}}t.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+E)}function N(I,E){const $=n.get(I);if(I.version>0&&$.__version!==I.version){U($,I,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+E)}function H(I,E){const $=n.get(I);if(I.version>0&&$.__version!==I.version){U($,I,E);return}t.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+E)}function F(I,E){const $=n.get(I);if(I.version>0&&$.__version!==I.version){j($,I,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+E)}const G={[Vt]:r.REPEAT,[si]:r.CLAMP_TO_EDGE,[Yr]:r.MIRRORED_REPEAT},J={[Ot]:r.NEAREST,[wh]:r.NEAREST_MIPMAP_NEAREST,[Ns]:r.NEAREST_MIPMAP_LINEAR,[nn]:r.LINEAR,[Or]:r.LINEAR_MIPMAP_NEAREST,[zn]:r.LINEAR_MIPMAP_LINEAR},O={[cd]:r.NEVER,[pd]:r.ALWAYS,[ld]:r.LESS,[Nh]:r.LEQUAL,[hd]:r.EQUAL,[fd]:r.GEQUAL,[ud]:r.GREATER,[dd]:r.NOTEQUAL};function q(I,E){if(E.type===_n&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===nn||E.magFilter===Or||E.magFilter===Ns||E.magFilter===zn||E.minFilter===nn||E.minFilter===Or||E.minFilter===Ns||E.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,G[E.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,G[E.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,G[E.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,J[E.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,O[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ot||E.minFilter!==Ns&&E.minFilter!==zn||E.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function re(I,E){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",w));const te=E.source;let oe=f.get(te);oe===void 0&&(oe={},f.set(te,oe));const ne=Y(E);if(ne!==I.__cacheKey){oe[ne]===void 0&&(oe[ne]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,$=!0),oe[ne].usedTimes++;const Ie=oe[I.__cacheKey];Ie!==void 0&&(oe[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(E)),I.__cacheKey=ne,I.__webglTexture=oe[ne].texture}return $}function U(I,E,$){let te=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=r.TEXTURE_3D);const oe=re(I,E),ne=E.source;t.bindTexture(te,I.__webglTexture,r.TEXTURE0+$);const Ie=n.get(ne);if(ne.version!==Ie.__version||oe===!0){t.activeTexture(r.TEXTURE0+$);const me=st.getPrimaries(st.workingColorSpace),Me=E.colorSpace===ii?null:st.getPrimaries(E.colorSpace),qe=E.colorSpace===ii||me===Me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ae=x(E.image,!1,i.maxTextureSize);ae=Fe(E,ae);const Ee=s.convert(E.format,E.colorSpace),ke=s.convert(E.type);let Ge=v(E.internalFormat,Ee,ke,E.colorSpace,E.isVideoTexture);q(te,E);let Ae;const rt=E.mipmaps,je=E.isVideoTexture!==!0,xt=Ie.__version===void 0||oe===!0,k=ne.dataReady,ve=b(E,ae);if(E.isDepthTexture)Ge=_(E.format===cs,E.type),xt&&(je?t.texStorage2D(r.TEXTURE_2D,1,Ge,ae.width,ae.height):t.texImage2D(r.TEXTURE_2D,0,Ge,ae.width,ae.height,0,Ee,ke,null));else if(E.isDataTexture)if(rt.length>0){je&&xt&&t.texStorage2D(r.TEXTURE_2D,ve,Ge,rt[0].width,rt[0].height);for(let ee=0,se=rt.length;ee<se;ee++)Ae=rt[ee],je?k&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,Ae.width,Ae.height,Ee,ke,Ae.data):t.texImage2D(r.TEXTURE_2D,ee,Ge,Ae.width,Ae.height,0,Ee,ke,Ae.data);E.generateMipmaps=!1}else je?(xt&&t.texStorage2D(r.TEXTURE_2D,ve,Ge,ae.width,ae.height),k&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ae.width,ae.height,Ee,ke,ae.data)):t.texImage2D(r.TEXTURE_2D,0,Ge,ae.width,ae.height,0,Ee,ke,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){je&&xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,Ge,rt[0].width,rt[0].height,ae.depth);for(let ee=0,se=rt.length;ee<se;ee++)if(Ae=rt[ee],E.format!==sn)if(Ee!==null)if(je){if(k)if(E.layerUpdates.size>0){const be=Nl(Ae.width,Ae.height,E.format,E.type);for(const Se of E.layerUpdates){const Ye=Ae.data.subarray(Se*be/Ae.data.BYTES_PER_ELEMENT,(Se+1)*be/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,Se,Ae.width,Ae.height,1,Ee,Ye)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,Ae.width,Ae.height,ae.depth,Ee,Ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ee,Ge,Ae.width,Ae.height,ae.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?k&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,Ae.width,Ae.height,ae.depth,Ee,ke,Ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ee,Ge,Ae.width,Ae.height,ae.depth,0,Ee,ke,Ae.data)}else{je&&xt&&t.texStorage2D(r.TEXTURE_2D,ve,Ge,rt[0].width,rt[0].height);for(let ee=0,se=rt.length;ee<se;ee++)Ae=rt[ee],E.format!==sn?Ee!==null?je?k&&t.compressedTexSubImage2D(r.TEXTURE_2D,ee,0,0,Ae.width,Ae.height,Ee,Ae.data):t.compressedTexImage2D(r.TEXTURE_2D,ee,Ge,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?k&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,Ae.width,Ae.height,Ee,ke,Ae.data):t.texImage2D(r.TEXTURE_2D,ee,Ge,Ae.width,Ae.height,0,Ee,ke,Ae.data)}else if(E.isDataArrayTexture)if(je){if(xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,Ge,ae.width,ae.height,ae.depth),k)if(E.layerUpdates.size>0){const ee=Nl(ae.width,ae.height,E.format,E.type);for(const se of E.layerUpdates){const be=ae.data.subarray(se*ee/ae.data.BYTES_PER_ELEMENT,(se+1)*ee/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,se,ae.width,ae.height,1,Ee,ke,be)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ee,ke,ae.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ge,ae.width,ae.height,ae.depth,0,Ee,ke,ae.data);else if(E.isData3DTexture)je?(xt&&t.texStorage3D(r.TEXTURE_3D,ve,Ge,ae.width,ae.height,ae.depth),k&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ee,ke,ae.data)):t.texImage3D(r.TEXTURE_3D,0,Ge,ae.width,ae.height,ae.depth,0,Ee,ke,ae.data);else if(E.isFramebufferTexture){if(xt)if(je)t.texStorage2D(r.TEXTURE_2D,ve,Ge,ae.width,ae.height);else{let ee=ae.width,se=ae.height;for(let be=0;be<ve;be++)t.texImage2D(r.TEXTURE_2D,be,Ge,ee,se,0,Ee,ke,null),ee>>=1,se>>=1}}else if(rt.length>0){if(je&&xt){const ee=de(rt[0]);t.texStorage2D(r.TEXTURE_2D,ve,Ge,ee.width,ee.height)}for(let ee=0,se=rt.length;ee<se;ee++)Ae=rt[ee],je?k&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,Ee,ke,Ae):t.texImage2D(r.TEXTURE_2D,ee,Ge,Ee,ke,Ae);E.generateMipmaps=!1}else if(je){if(xt){const ee=de(ae);t.texStorage2D(r.TEXTURE_2D,ve,Ge,ee.width,ee.height)}k&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ee,ke,ae)}else t.texImage2D(r.TEXTURE_2D,0,Ge,Ee,ke,ae);m(E)&&p(te),Ie.__version=ne.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function j(I,E,$){if(E.image.length!==6)return;const te=re(I,E),oe=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+$);const ne=n.get(oe);if(oe.version!==ne.__version||te===!0){t.activeTexture(r.TEXTURE0+$);const Ie=st.getPrimaries(st.workingColorSpace),me=E.colorSpace===ii?null:st.getPrimaries(E.colorSpace),Me=E.colorSpace===ii||Ie===me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const qe=E.isCompressedTexture||E.image[0].isCompressedTexture,ae=E.image[0]&&E.image[0].isDataTexture,Ee=[];for(let se=0;se<6;se++)!qe&&!ae?Ee[se]=x(E.image[se],!0,i.maxCubemapSize):Ee[se]=ae?E.image[se].image:E.image[se],Ee[se]=Fe(E,Ee[se]);const ke=Ee[0],Ge=s.convert(E.format,E.colorSpace),Ae=s.convert(E.type),rt=v(E.internalFormat,Ge,Ae,E.colorSpace),je=E.isVideoTexture!==!0,xt=ne.__version===void 0||te===!0,k=oe.dataReady;let ve=b(E,ke);q(r.TEXTURE_CUBE_MAP,E);let ee;if(qe){je&&xt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ve,rt,ke.width,ke.height);for(let se=0;se<6;se++){ee=Ee[se].mipmaps;for(let be=0;be<ee.length;be++){const Se=ee[be];E.format!==sn?Ge!==null?je?k&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,0,0,Se.width,Se.height,Ge,Se.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,rt,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,0,0,Se.width,Se.height,Ge,Ae,Se.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,rt,Se.width,Se.height,0,Ge,Ae,Se.data)}}}else{if(ee=E.mipmaps,je&&xt){ee.length>0&&ve++;const se=de(Ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ve,rt,se.width,se.height)}for(let se=0;se<6;se++)if(ae){je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ee[se].width,Ee[se].height,Ge,Ae,Ee[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,rt,Ee[se].width,Ee[se].height,0,Ge,Ae,Ee[se].data);for(let be=0;be<ee.length;be++){const Ye=ee[be].image[se].image;je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,0,0,Ye.width,Ye.height,Ge,Ae,Ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,rt,Ye.width,Ye.height,0,Ge,Ae,Ye.data)}}else{je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ge,Ae,Ee[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,rt,Ge,Ae,Ee[se]);for(let be=0;be<ee.length;be++){const Se=ee[be];je?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,0,0,Ge,Ae,Se.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,rt,Ge,Ae,Se.image[se])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),ne.__version=oe.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ie(I,E,$,te,oe,ne){const Ie=s.convert($.format,$.colorSpace),me=s.convert($.type),Me=v($.internalFormat,Ie,me,$.colorSpace),qe=n.get(E),ae=n.get($);if(ae.__renderTarget=E,!qe.__hasExternalTextures){const Ee=Math.max(1,E.width>>ne),ke=Math.max(1,E.height>>ne);oe===r.TEXTURE_3D||oe===r.TEXTURE_2D_ARRAY?t.texImage3D(oe,ne,Me,Ee,ke,E.depth,0,Ie,me,null):t.texImage2D(oe,ne,Me,Ee,ke,0,Ie,me,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),he(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,te,oe,ae.__webglTexture,0,ue(E)):(oe===r.TEXTURE_2D||oe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,te,oe,ae.__webglTexture,ne),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Q(I,E,$){if(r.bindRenderbuffer(r.RENDERBUFFER,I),E.depthBuffer){const te=E.depthTexture,oe=te&&te.isDepthTexture?te.type:null,ne=_(E.stencilBuffer,oe),Ie=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=ue(E);he(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,me,ne,E.width,E.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,me,ne,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ne,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ie,r.RENDERBUFFER,I)}else{const te=E.textures;for(let oe=0;oe<te.length;oe++){const ne=te[oe],Ie=s.convert(ne.format,ne.colorSpace),me=s.convert(ne.type),Me=v(ne.internalFormat,Ie,me,ne.colorSpace),qe=ue(E);$&&he(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe,Me,E.width,E.height):he(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe,Me,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Me,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(E.depthTexture);te.__renderTarget=E,(!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const oe=te.__webglTexture,ne=ue(E);if(E.depthTexture.format===ts)he(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0,ne):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0);else if(E.depthTexture.format===cs)he(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0,ne):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Te(I){const E=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const te=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){const oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=te}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ce(E.__webglFramebuffer,I)}else if($){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=r.createRenderbuffer(),Q(E.__webglDepthbuffer[te],I,!1);else{const oe=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ne=E.__webglDepthbuffer[te];r.bindRenderbuffer(r.RENDERBUFFER,ne),r.framebufferRenderbuffer(r.FRAMEBUFFER,oe,r.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Q(E.__webglDepthbuffer,I,!1);else{const te=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,oe),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,oe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Be(I,E,$){const te=n.get(I);E!==void 0&&ie(te.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&Te(I)}function Je(I){const E=I.texture,$=n.get(I),te=n.get(E);I.addEventListener("dispose",T);const oe=I.textures,ne=I.isWebGLCubeRenderTarget===!0,Ie=oe.length>1;if(Ie||(te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture()),te.__version=E.version,o.memory.textures++),ne){$.__webglFramebuffer=[];for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[me]=[];for(let Me=0;Me<E.mipmaps.length;Me++)$.__webglFramebuffer[me][Me]=r.createFramebuffer()}else $.__webglFramebuffer[me]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let me=0;me<E.mipmaps.length;me++)$.__webglFramebuffer[me]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(Ie)for(let me=0,Me=oe.length;me<Me;me++){const qe=n.get(oe[me]);qe.__webglTexture===void 0&&(qe.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&he(I)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let me=0;me<oe.length;me++){const Me=oe[me];$.__webglColorRenderbuffer[me]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[me]);const qe=s.convert(Me.format,Me.colorSpace),ae=s.convert(Me.type),Ee=v(Me.internalFormat,qe,ae,Me.colorSpace,I.isXRRenderTarget===!0),ke=ue(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,ke,Ee,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,$.__webglColorRenderbuffer[me])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),Q($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ne){t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture),q(r.TEXTURE_CUBE_MAP,E);for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0)for(let Me=0;Me<E.mipmaps.length;Me++)ie($.__webglFramebuffer[me][Me],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Me);else ie($.__webglFramebuffer[me],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(E)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let me=0,Me=oe.length;me<Me;me++){const qe=oe[me],ae=n.get(qe);t.bindTexture(r.TEXTURE_2D,ae.__webglTexture),q(r.TEXTURE_2D,qe),ie($.__webglFramebuffer,I,qe,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,0),m(qe)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let me=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),q(me,E),E.mipmaps&&E.mipmaps.length>0)for(let Me=0;Me<E.mipmaps.length;Me++)ie($.__webglFramebuffer[Me],I,E,r.COLOR_ATTACHMENT0,me,Me);else ie($.__webglFramebuffer,I,E,r.COLOR_ATTACHMENT0,me,0);m(E)&&p(me),t.unbindTexture()}I.depthBuffer&&Te(I)}function Qe(I){const E=I.textures;for(let $=0,te=E.length;$<te;$++){const oe=E[$];if(m(oe)){const ne=y(I),Ie=n.get(oe).__webglTexture;t.bindTexture(ne,Ie),p(ne),t.unbindTexture()}}}const _t=[],V=[];function wt(I){if(I.samples>0){if(he(I)===!1){const E=I.textures,$=I.width,te=I.height;let oe=r.COLOR_BUFFER_BIT;const ne=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ie=n.get(I),me=E.length>1;if(me)for(let Me=0;Me<E.length;Me++)t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Me=0;Me<E.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=r.STENCIL_BUFFER_BIT)),me){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);const qe=n.get(E[Me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qe,0)}r.blitFramebuffer(0,0,$,te,0,0,$,te,oe,r.NEAREST),c===!0&&(_t.length=0,V.length=0,_t.push(r.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(_t.push(ne),V.push(ne),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,V)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),me)for(let Me=0;Me<E.length;Me++){t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);const qe=n.get(E[Me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.TEXTURE_2D,qe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const E=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function ue(I){return Math.min(i.maxSamples,I.samples)}function he(I){const E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function fe(I){const E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Fe(I,E){const $=I.colorSpace,te=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==$t&&$!==ii&&(st.getTransfer($)===gt?(te!==sn||oe!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function de(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=F,this.rebindTextures=Be,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=he}function Ng(r,e){function t(n,i=ii){let s;const o=st.getTransfer(i);if(n===Wn)return r.UNSIGNED_BYTE;if(n===ec)return r.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return r.BYTE;if(n===Th)return r.SHORT;if(n===Xs)return r.UNSIGNED_SHORT;if(n===Qa)return r.INT;if(n===Ei)return r.UNSIGNED_INT;if(n===_n)return r.FLOAT;if(n===Qs)return r.HALF_FLOAT;if(n===Ah)return r.ALPHA;if(n===Rh)return r.RGB;if(n===sn)return r.RGBA;if(n===Ch)return r.LUMINANCE;if(n===Ph)return r.LUMINANCE_ALPHA;if(n===ts)return r.DEPTH_COMPONENT;if(n===cs)return r.DEPTH_STENCIL;if(n===nc)return r.RED;if(n===ic)return r.RED_INTEGER;if(n===Ih)return r.RG;if(n===sc)return r.RG_INTEGER;if(n===rc)return r.RGBA_INTEGER;if(n===kr||n===zr||n===Hr||n===Vr)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===kr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===kr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===fa||n===pa||n===ma)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===da)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ma)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===_a||n===xa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ga||n===_a)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===va||n===ya||n===Ma||n===Sa||n===wa||n===ba||n===Ta||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===va)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ca)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===La)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gr||n===Da||n===Na)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Gr)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===Ua||n===Fa||n===Ba)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Gr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}class Ug extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class _e extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fg={type:"move"};class Bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`;class kg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Lt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Xn({vertexShader:Bg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zg extends Ii{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=new kg,m=t.getContextAttributes();let p=null,y=null;const v=[],_=[],b=new xe;let w=null;const T=new Xt;T.viewport=new lt;const R=new Xt;R.viewport=new lt;const M=[T,R],S=new Ug;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let j=v[U];return j===void 0&&(j=new Bo,v[U]=j),j.getTargetRaySpace()},this.getControllerGrip=function(U){let j=v[U];return j===void 0&&(j=new Bo,v[U]=j),j.getGripSpace()},this.getHand=function(U){let j=v[U];return j===void 0&&(j=new Bo,v[U]=j),j.getHandSpace()};function B(U){const j=_.indexOf(U.inputSource);if(j===-1)return;const ie=v[j];ie!==void 0&&(ie.update(U.inputSource,U.frame,l||o),ie.dispatchEvent({type:U.type,data:U.inputSource}))}function Y(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",z);for(let U=0;U<v.length;U++){const j=_[U];j!==null&&(_[U]=null,v[U].disconnect(j))}C=null,D=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,i=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0){const j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ai(d.framebufferWidth,d.framebufferHeight,{format:sn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ie=null,Q=null;m.depth&&(Q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?cs:ts,ie=m.stencil?as:Ei);const ce={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:s};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(ce),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ai(f.textureWidth,f.textureHeight,{format:sn,type:Wn,depthTexture:new qh(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(U){for(let j=0;j<U.removed.length;j++){const ie=U.removed[j],Q=_.indexOf(ie);Q>=0&&(_[Q]=null,v[Q].disconnect(ie))}for(let j=0;j<U.added.length;j++){const ie=U.added[j];let Q=_.indexOf(ie);if(Q===-1){for(let Te=0;Te<v.length;Te++)if(Te>=_.length){_.push(ie),Q=Te;break}else if(_[Te]===null){_[Te]=ie,Q=Te;break}if(Q===-1)break}const ce=v[Q];ce&&ce.connect(ie)}}const N=new L,H=new L;function F(U,j,ie){N.setFromMatrixPosition(j.matrixWorld),H.setFromMatrixPosition(ie.matrixWorld);const Q=N.distanceTo(H),ce=j.projectionMatrix.elements,Te=ie.projectionMatrix.elements,Be=ce[14]/(ce[10]-1),Je=ce[14]/(ce[10]+1),Qe=(ce[9]+1)/ce[5],_t=(ce[9]-1)/ce[5],V=(ce[8]-1)/ce[0],wt=(Te[8]+1)/Te[0],ue=Be*V,he=Be*wt,fe=Q/(-V+wt),Fe=fe*-V;if(j.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Fe),U.translateZ(fe),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ce[10]===-1)U.projectionMatrix.copy(j.projectionMatrix),U.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const de=Be+fe,I=Je+fe,E=ue-Fe,$=he+(Q-Fe),te=Qe*Je/I*de,oe=_t*Je/I*de;U.projectionMatrix.makePerspective(E,$,te,oe,de,I),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function G(U,j){j===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(j.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let j=U.near,ie=U.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(ie=x.depthFar)),S.near=R.near=T.near=j,S.far=R.far=T.far=ie,(C!==S.near||D!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,D=S.far),T.layers.mask=U.layers.mask|2,R.layers.mask=U.layers.mask|4,S.layers.mask=T.layers.mask|R.layers.mask;const Q=U.parent,ce=S.cameras;G(S,Q);for(let Te=0;Te<ce.length;Te++)G(ce[Te],Q);ce.length===2?F(S,T,R):S.projectionMatrix.copy(T.projectionMatrix),J(U,S,Q)};function J(U,j,ie){ie===null?U.matrix.copy(j.matrixWorld):(U.matrix.copy(ie.matrixWorld),U.matrix.invert(),U.matrix.multiply(j.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(j.projectionMatrix),U.projectionMatrixInverse.copy(j.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ls*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(U){c=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let O=null;function q(U,j){if(h=j.getViewerPose(l||o),g=j,h!==null){const ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Q=!1;ie.length!==S.cameras.length&&(S.cameras.length=0,Q=!0);for(let Te=0;Te<ie.length;Te++){const Be=ie[Te];let Je=null;if(d!==null)Je=d.getViewport(Be);else{const _t=u.getViewSubImage(f,Be);Je=_t.viewport,Te===0&&(e.setRenderTargetTextures(y,_t.colorTexture,f.ignoreDepthValues?void 0:_t.depthStencilTexture),e.setRenderTarget(y))}let Qe=M[Te];Qe===void 0&&(Qe=new Xt,Qe.layers.enable(Te),Qe.viewport=new lt,M[Te]=Qe),Qe.matrix.fromArray(Be.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Be.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(Je.x,Je.y,Je.width,Je.height),Te===0&&(S.matrix.copy(Qe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Q===!0&&S.cameras.push(Qe)}const ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")){const Te=u.getDepthInformation(ie[0]);Te&&Te.isValid&&Te.texture&&x.init(e,Te,i.renderState)}}for(let ie=0;ie<v.length;ie++){const Q=_[ie],ce=v[ie];Q!==null&&ce!==void 0&&ce.update(Q,j,l||o)}O&&O(U,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const re=new Xh;re.setAnimationLoop(q),this.setAnimationLoop=function(U){O=U},this.dispose=function(){}}}const yi=new bn,Hg=new Xe;function Vg(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,yi.copy(_),yi.x*=-1,yi.y*=-1,yi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(yi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gg(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const b=v.program;n.updateUBOMapping(y,b);const w=e.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function h(y){const v=u();y.__bindingPointIndex=v;const _=r.createBuffer(),b=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,b,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=i[y.id],_=y.uniforms,b=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,T=_.length;w<T;w++){const R=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,S=R.length;M<S;M++){const C=R[M];if(d(C,w,M,b)===!0){const D=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let Y=0;for(let z=0;z<B.length;z++){const N=B[z],H=x(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,D+Y,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,Y),Y+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,v,_,b){const w=y.value,T=v+"_"+_;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{const R=b[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return b[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const v=y.uniforms;let _=0;const b=16;for(let T=0,R=v.length;T<R;T++){const M=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,C=M.length;S<C;S++){const D=M[S],B=Array.isArray(D.value)?D.value:[D.value];for(let Y=0,z=B.length;Y<z;Y++){const N=B[Y],H=x(N),F=_%b,G=F%H.boundary,J=F+G;_+=G,J!==0&&b-J<H.storage&&(_+=b-J),D.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=H.storage}}}const w=_%b;return w>0&&(_+=b-w),y.__size=_,y.__cache={},this}function x(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}class Wg{constructor(e={}){const{canvas:t=Id(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this.toneMapping=li,this.toneMappingExposure=1;const _=this;let b=!1,w=0,T=0,R=null,M=-1,S=null;const C=new lt,D=new lt;let B=null;const Y=new Oe(0);let z=0,N=t.width,H=t.height,F=1,G=null,J=null;const O=new lt(0,0,N,H),q=new lt(0,0,N,H);let re=!1;const U=new lc;let j=!1,ie=!1;const Q=new Xe,ce=new Xe,Te=new L,Be=new lt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function _t(){return R===null?F:1}let V=n;function wt(A,W){return t.getContext(A,W)}try{const A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ja}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Se,!1),V===null){const W="webgl2";if(V=wt(W,A),V===null)throw wt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ue,he,fe,Fe,de,I,E,$,te,oe,ne,Ie,me,Me,qe,ae,Ee,ke,Ge,Ae,rt,je,xt,k;function ve(){ue=new Km(V),ue.init(),je=new Ng(V,ue),he=new Gm(V,ue,e,je),fe=new Ig(V,ue),he.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),Fe=new Jm(V),de=new gg,I=new Dg(V,ue,fe,de,he,je,Fe),E=new Xm(_),$=new $m(_),te=new rf(V),xt=new Hm(V,te),oe=new jm(V,te,Fe,xt),ne=new e0(V,oe,te,Fe),Ge=new Qm(V,he,I),ae=new Wm(de),Ie=new mg(_,E,$,ue,he,xt,ae),me=new Vg(_,de),Me=new xg,qe=new bg(ue),ke=new zm(_,E,$,fe,ne,d,c),Ee=new Cg(_,ne,he),k=new Gg(V,Fe,he,fe),Ae=new Vm(V,ue,Fe),rt=new Zm(V,ue,Fe),Fe.programs=Ie.programs,_.capabilities=he,_.extensions=ue,_.properties=de,_.renderLists=Me,_.shadowMap=Ee,_.state=fe,_.info=Fe}ve();const ee=new zg(_,V);this.xr=ee,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(N,H,!1))},this.getSize=function(A){return A.set(N,H)},this.setSize=function(A,W,K=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,H=W,t.width=Math.floor(A*F),t.height=Math.floor(W*F),K===!0&&(t.style.width=A+"px",t.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(N*F,H*F).floor()},this.setDrawingBufferSize=function(A,W,K){N=A,H=W,F=K,t.width=Math.floor(A*K),t.height=Math.floor(W*K),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(O)},this.setViewport=function(A,W,K,Z){A.isVector4?O.set(A.x,A.y,A.z,A.w):O.set(A,W,K,Z),fe.viewport(C.copy(O).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(q)},this.setScissor=function(A,W,K,Z){A.isVector4?q.set(A.x,A.y,A.z,A.w):q.set(A,W,K,Z),fe.scissor(D.copy(q).multiplyScalar(F).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(A){fe.setScissorTest(re=A)},this.setOpaqueSort=function(A){G=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(A=!0,W=!0,K=!0){let Z=0;if(A){let X=!1;if(R!==null){const le=R.texture.format;X=le===rc||le===sc||le===ic}if(X){const le=R.texture.type,we=le===Wn||le===Ei||le===Xs||le===as||le===ec||le===tc,Le=ke.getClearColor(),De=ke.getClearAlpha(),We=Le.r,$e=Le.g,Ne=Le.b;we?(g[0]=We,g[1]=$e,g[2]=Ne,g[3]=De,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=We,x[1]=$e,x[2]=Ne,x[3]=De,V.clearBufferiv(V.COLOR,0,x))}else Z|=V.COLOR_BUFFER_BIT}W&&(Z|=V.DEPTH_BUFFER_BIT),K&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Me.dispose(),qe.dispose(),de.dispose(),E.dispose(),$.dispose(),ne.dispose(),xt.dispose(),k.dispose(),Ie.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Rc),ee.removeEventListener("sessionend",Cc),pi.stop()};function se(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=Fe.autoReset,W=Ee.enabled,K=Ee.autoUpdate,Z=Ee.needsUpdate,X=Ee.type;ve(),Fe.autoReset=A,Ee.enabled=W,Ee.autoUpdate=K,Ee.needsUpdate=Z,Ee.type=X}function Se(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ye(A){const W=A.target;W.removeEventListener("dispose",Ye),At(W)}function At(A){kt(A),de.remove(A)}function kt(A){const W=de.get(A).programs;W!==void 0&&(W.forEach(function(K){Ie.releaseProgram(K)}),A.isShaderMaterial&&Ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,K,Z,X,le){W===null&&(W=Je);const we=X.isMesh&&X.matrixWorld.determinant()<0,Le=Mu(A,W,K,Z,X);fe.setMaterial(Z,we);let De=K.index,We=1;if(Z.wireframe===!0){if(De=oe.getWireframeAttribute(K),De===void 0)return;We=2}const $e=K.drawRange,Ne=K.attributes.position;let ct=$e.start*We,vt=($e.start+$e.count)*We;le!==null&&(ct=Math.max(ct,le.start*We),vt=Math.min(vt,(le.start+le.count)*We)),De!==null?(ct=Math.max(ct,0),vt=Math.min(vt,De.count)):Ne!=null&&(ct=Math.max(ct,0),vt=Math.min(vt,Ne.count));const yt=vt-ct;if(yt<0||yt===1/0)return;xt.setup(X,Z,Le,K,De);let Kt,ht=Ae;if(De!==null&&(Kt=te.get(De),ht=rt,ht.setIndex(Kt)),X.isMesh)Z.wireframe===!0?(fe.setLineWidth(Z.wireframeLinewidth*_t()),ht.setMode(V.LINES)):ht.setMode(V.TRIANGLES);else if(X.isLine){let Ue=Z.linewidth;Ue===void 0&&(Ue=1),fe.setLineWidth(Ue*_t()),X.isLineSegments?ht.setMode(V.LINES):X.isLineLoop?ht.setMode(V.LINE_LOOP):ht.setMode(V.LINE_STRIP)}else X.isPoints?ht.setMode(V.POINTS):X.isSprite&&ht.setMode(V.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ht.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))ht.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ue=X._multiDrawStarts,In=X._multiDrawCounts,ut=X._multiDrawCount,hn=De?te.get(De).bytesPerElement:1,Di=de.get(Z).currentProgram.getUniforms();for(let Jt=0;Jt<ut;Jt++)Di.setValue(V,"_gl_DrawID",Jt),ht.render(Ue[Jt]/hn,In[Jt])}else if(X.isInstancedMesh)ht.renderInstances(ct,yt,X.count);else if(K.isInstancedBufferGeometry){const Ue=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,In=Math.min(K.instanceCount,Ue);ht.renderInstances(ct,yt,In)}else ht.render(ct,yt)};function pt(A,W,K){A.transparent===!0&&A.side===ft&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,rr(A,W,K),A.side=Gn,A.needsUpdate=!0,rr(A,W,K),A.side=ft):rr(A,W,K)}this.compile=function(A,W,K=null){K===null&&(K=A),p=qe.get(K),p.init(W),v.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),A!==K&&A.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const Z=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const le=X.material;if(le)if(Array.isArray(le))for(let we=0;we<le.length;we++){const Le=le[we];pt(Le,K,X),Z.add(Le)}else pt(le,K,X),Z.add(le)}),v.pop(),p=null,Z},this.compileAsync=function(A,W,K=null){const Z=this.compile(A,W,K);return new Promise(X=>{function le(){if(Z.forEach(function(we){de.get(we).currentProgram.isReady()&&Z.delete(we)}),Z.size===0){X(A);return}setTimeout(le,10)}ue.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ln=null;function Pn(A){ln&&ln(A)}function Rc(){pi.stop()}function Cc(){pi.start()}const pi=new Xh;pi.setAnimationLoop(Pn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(A){ln=A,ee.setAnimationLoop(A),A===null?pi.stop():pi.start()},ee.addEventListener("sessionstart",Rc),ee.addEventListener("sessionend",Cc),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(W),W=ee.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,W,R),p=qe.get(A,v.length),p.init(W),v.push(p),ce.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U.setFromProjectionMatrix(ce),ie=this.localClippingEnabled,j=ae.init(this.clippingPlanes,ie),m=Me.get(A,y.length),m.init(),y.push(m),ee.enabled===!0&&ee.isPresenting===!0){const le=_.xr.getDepthSensingMesh();le!==null&&oo(le,W,-1/0,_.sortObjects)}oo(A,W,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(G,J),Qe=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Qe&&ke.addToRenderList(m,A),this.info.render.frame++,j===!0&&ae.beginShadows();const K=p.state.shadowsArray;Ee.render(K,A,W),j===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){const le=W.cameras;if(X.length>0)for(let we=0,Le=le.length;we<Le;we++){const De=le[we];Ic(Z,X,A,De)}Qe&&ke.render(A);for(let we=0,Le=le.length;we<Le;we++){const De=le[we];Pc(m,A,De,De.viewport)}}else X.length>0&&Ic(Z,X,A,W),Qe&&ke.render(A),Pc(m,A,W);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,W),xt.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],j===!0&&ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function oo(A,W,K,Z){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||U.intersectsSprite(A)){Z&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);const we=ne.update(A),Le=A.material;Le.visible&&m.push(A,we,Le,K,Be.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||U.intersectsObject(A))){const we=ne.update(A),Le=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Be.copy(we.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(Le)){const De=we.groups;for(let We=0,$e=De.length;We<$e;We++){const Ne=De[We],ct=Le[Ne.materialIndex];ct&&ct.visible&&m.push(A,we,ct,K,Be.z,Ne)}}else Le.visible&&m.push(A,we,Le,K,Be.z,null)}}const le=A.children;for(let we=0,Le=le.length;we<Le;we++)oo(le[we],W,K,Z)}function Pc(A,W,K,Z){const X=A.opaque,le=A.transmissive,we=A.transparent;p.setupLightsView(K),j===!0&&ae.setGlobalState(_.clippingPlanes,K),Z&&fe.viewport(C.copy(Z)),X.length>0&&sr(X,W,K),le.length>0&&sr(le,W,K),we.length>0&&sr(we,W,K),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ic(A,W,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Ai(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Qs:Wn,minFilter:zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const le=p.state.transmissionRenderTarget[Z.id],we=Z.viewport||C;le.setSize(we.z,we.w);const Le=_.getRenderTarget();_.setRenderTarget(le),_.getClearColor(Y),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Qe&&ke.render(K);const De=_.toneMapping;_.toneMapping=li;const We=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),j===!0&&ae.setGlobalState(_.clippingPlanes,Z),sr(A,K,Z),I.updateMultisampleRenderTarget(le),I.updateRenderTargetMipmap(le),ue.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ne=0,ct=W.length;Ne<ct;Ne++){const vt=W[Ne],yt=vt.object,Kt=vt.geometry,ht=vt.material,Ue=vt.group;if(ht.side===ft&&yt.layers.test(Z.layers)){const In=ht.side;ht.side=qt,ht.needsUpdate=!0,Lc(yt,K,Z,Kt,ht,Ue),ht.side=In,ht.needsUpdate=!0,$e=!0}}$e===!0&&(I.updateMultisampleRenderTarget(le),I.updateRenderTargetMipmap(le))}_.setRenderTarget(Le),_.setClearColor(Y,z),We!==void 0&&(Z.viewport=We),_.toneMapping=De}function sr(A,W,K){const Z=W.isScene===!0?W.overrideMaterial:null;for(let X=0,le=A.length;X<le;X++){const we=A[X],Le=we.object,De=we.geometry,We=Z===null?we.material:Z,$e=we.group;Le.layers.test(K.layers)&&Lc(Le,W,K,De,We,$e)}}function Lc(A,W,K,Z,X,le){A.onBeforeRender(_,W,K,Z,X,le),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(_,W,K,Z,A,le),X.transparent===!0&&X.side===ft&&X.forceSinglePass===!1?(X.side=qt,X.needsUpdate=!0,_.renderBufferDirect(K,W,Z,X,A,le),X.side=Gn,X.needsUpdate=!0,_.renderBufferDirect(K,W,Z,X,A,le),X.side=ft):_.renderBufferDirect(K,W,Z,X,A,le),A.onAfterRender(_,W,K,Z,X,le)}function rr(A,W,K){W.isScene!==!0&&(W=Je);const Z=de.get(A),X=p.state.lights,le=p.state.shadowsArray,we=X.state.version,Le=Ie.getParameters(A,X.state,le,W,K),De=Ie.getProgramCacheKey(Le);let We=Z.programs;Z.environment=A.isMeshStandardMaterial?W.environment:null,Z.fog=W.fog,Z.envMap=(A.isMeshStandardMaterial?$:E).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",Ye),We=new Map,Z.programs=We);let $e=We.get(De);if($e!==void 0){if(Z.currentProgram===$e&&Z.lightsStateVersion===we)return Nc(A,Le),$e}else Le.uniforms=Ie.getUniforms(A),A.onBeforeCompile(Le,_),$e=Ie.acquireProgram(Le,De),We.set(De,$e),Z.uniforms=Le.uniforms;const Ne=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=ae.uniform),Nc(A,Le),Z.needsLights=wu(A),Z.lightsStateVersion=we,Z.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.lightProbe.value=X.state.probe,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.directionalShadowMap.value=X.state.directionalShadowMap,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotShadowMap.value=X.state.spotShadowMap,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMap.value=X.state.pointShadowMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=$e,Z.uniformsList=null,$e}function Dc(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Wr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Nc(A,W){const K=de.get(A);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Mu(A,W,K,Z,X){W.isScene!==!0&&(W=Je),I.resetTextureUnits();const le=W.fog,we=Z.isMeshStandardMaterial?W.environment:null,Le=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:$t,De=(Z.isMeshStandardMaterial?$:E).get(Z.envMap||we),We=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,$e=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!K.morphAttributes.position,ct=!!K.morphAttributes.normal,vt=!!K.morphAttributes.color;let yt=li;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=_.toneMapping);const Kt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ht=Kt!==void 0?Kt.length:0,Ue=de.get(Z),In=p.state.lights;if(j===!0&&(ie===!0||A!==S)){const rn=A===S&&Z.id===M;ae.setState(Z,A,rn)}let ut=!1;Z.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==In.state.version||Ue.outputColorSpace!==Le||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==De||Z.fog===!0&&Ue.fog!==le||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ae.numPlanes||Ue.numIntersection!==ae.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==$e||Ue.morphTargets!==Ne||Ue.morphNormals!==ct||Ue.morphColors!==vt||Ue.toneMapping!==yt||Ue.morphTargetsCount!==ht)&&(ut=!0):(ut=!0,Ue.__version=Z.version);let hn=Ue.currentProgram;ut===!0&&(hn=rr(Z,W,X));let Di=!1,Jt=!1,Ss=!1;const Mt=hn.getUniforms(),yn=Ue.uniforms;if(fe.useProgram(hn.program)&&(Di=!0,Jt=!0,Ss=!0),Z.id!==M&&(M=Z.id,Jt=!0),Di||S!==A){fe.buffers.depth.getReversed()?(Q.copy(A.projectionMatrix),Dd(Q),Nd(Q),Mt.setValue(V,"projectionMatrix",Q)):Mt.setValue(V,"projectionMatrix",A.projectionMatrix),Mt.setValue(V,"viewMatrix",A.matrixWorldInverse);const qn=Mt.map.cameraPosition;qn!==void 0&&qn.setValue(V,Te.setFromMatrixPosition(A.matrixWorld)),he.logarithmicDepthBuffer&&Mt.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Mt.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Jt=!0,Ss=!0)}if(X.isSkinnedMesh){Mt.setOptional(V,X,"bindMatrix"),Mt.setOptional(V,X,"bindMatrixInverse");const rn=X.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Mt.setValue(V,"boneTexture",rn.boneTexture,I))}X.isBatchedMesh&&(Mt.setOptional(V,X,"batchingTexture"),Mt.setValue(V,"batchingTexture",X._matricesTexture,I),Mt.setOptional(V,X,"batchingIdTexture"),Mt.setValue(V,"batchingIdTexture",X._indirectTexture,I),Mt.setOptional(V,X,"batchingColorTexture"),X._colorsTexture!==null&&Mt.setValue(V,"batchingColorTexture",X._colorsTexture,I));const ws=K.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&Ge.update(X,K,hn),(Jt||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,Mt.setValue(V,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(yn.envMap.value=De,yn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&W.environment!==null&&(yn.envMapIntensity.value=W.environmentIntensity),Jt&&(Mt.setValue(V,"toneMappingExposure",_.toneMappingExposure),Ue.needsLights&&Su(yn,Ss),le&&Z.fog===!0&&me.refreshFogUniforms(yn,le),me.refreshMaterialUniforms(yn,Z,F,H,p.state.transmissionRenderTarget[A.id]),Wr.upload(V,Dc(Ue),yn,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Wr.upload(V,Dc(Ue),yn,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Mt.setValue(V,"center",X.center),Mt.setValue(V,"modelViewMatrix",X.modelViewMatrix),Mt.setValue(V,"normalMatrix",X.normalMatrix),Mt.setValue(V,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const rn=Z.uniformsGroups;for(let qn=0,Yn=rn.length;qn<Yn;qn++){const Uc=rn[qn];k.update(Uc,hn),k.bind(Uc,hn)}}return hn}function Su(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function wu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,W,K){de.get(A.texture).__webglTexture=W,de.get(A.depthTexture).__webglTexture=K;const Z=de.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){const K=de.get(A);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,K=0){R=A,w=W,T=K;let Z=!0,X=null,le=!1,we=!1;if(A){const De=de.get(A);if(De.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(V.FRAMEBUFFER,null),Z=!1;else if(De.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(De.__hasExternalTextures)I.rebindTextures(A,de.get(A.texture).__webglTexture,de.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ne=A.depthTexture;if(De.__boundDepthTexture!==Ne){if(Ne!==null&&de.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}const We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(we=!0);const $e=de.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[W])?X=$e[W][K]:X=$e[W],le=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?X=de.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[K]:X=$e,C.copy(A.viewport),D.copy(A.scissor),B=A.scissorTest}else C.copy(O).multiplyScalar(F).floor(),D.copy(q).multiplyScalar(F).floor(),B=re;if(fe.bindFramebuffer(V.FRAMEBUFFER,X)&&Z&&fe.drawBuffers(A,X),fe.viewport(C),fe.scissor(D),fe.setScissorTest(B),le){const De=de.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,De.__webglTexture,K)}else if(we){const De=de.get(A.texture),We=W||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,De.__webglTexture,K||0,We)}M=-1},this.readRenderTargetPixels=function(A,W,K,Z,X,le,we){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=de.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){fe.bindFramebuffer(V.FRAMEBUFFER,Le);try{const De=A.texture,We=De.format,$e=De.type;if(!he.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-Z&&K>=0&&K<=A.height-X&&V.readPixels(W,K,Z,X,je.convert(We),je.convert($e),le)}finally{const De=R!==null?de.get(R).__webglFramebuffer:null;fe.bindFramebuffer(V.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,W,K,Z,X,le,we){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=de.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){const De=A.texture,We=De.format,$e=De.type;if(!he.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-Z&&K>=0&&K<=A.height-X){fe.bindFramebuffer(V.FRAMEBUFFER,Le);const Ne=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ne),V.bufferData(V.PIXEL_PACK_BUFFER,le.byteLength,V.STREAM_READ),V.readPixels(W,K,Z,X,je.convert(We),je.convert($e),0);const ct=R!==null?de.get(R).__webglFramebuffer:null;fe.bindFramebuffer(V.FRAMEBUFFER,ct);const vt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ld(V,vt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ne),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,le),V.deleteBuffer(Ne),V.deleteSync(vt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,K=0){A.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);const Z=Math.pow(2,-K),X=Math.floor(A.image.width*Z),le=Math.floor(A.image.height*Z),we=W!==null?W.x:0,Le=W!==null?W.y:0;I.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,we,Le,X,le),fe.unbindTexture()},this.copyTextureToTexture=function(A,W,K=null,Z=null,X=0){A.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],W=arguments[2],X=arguments[3]||0,K=null);let le,we,Le,De,We,$e,Ne,ct,vt;const yt=A.isCompressedTexture?A.mipmaps[X]:A.image;K!==null?(le=K.max.x-K.min.x,we=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,De=K.min.x,We=K.min.y,$e=K.isBox3?K.min.z:0):(le=yt.width,we=yt.height,Le=yt.depth||1,De=0,We=0,$e=0),Z!==null?(Ne=Z.x,ct=Z.y,vt=Z.z):(Ne=0,ct=0,vt=0);const Kt=je.convert(W.format),ht=je.convert(W.type);let Ue;W.isData3DTexture?(I.setTexture3D(W,0),Ue=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),Ue=V.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),Ue=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);const In=V.getParameter(V.UNPACK_ROW_LENGTH),ut=V.getParameter(V.UNPACK_IMAGE_HEIGHT),hn=V.getParameter(V.UNPACK_SKIP_PIXELS),Di=V.getParameter(V.UNPACK_SKIP_ROWS),Jt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,yt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,yt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,De),V.pixelStorei(V.UNPACK_SKIP_ROWS,We),V.pixelStorei(V.UNPACK_SKIP_IMAGES,$e);const Ss=A.isDataArrayTexture||A.isData3DTexture,Mt=W.isDataArrayTexture||W.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const yn=de.get(A),ws=de.get(W),rn=de.get(yn.__renderTarget),qn=de.get(ws.__renderTarget);fe.bindFramebuffer(V.READ_FRAMEBUFFER,rn.__webglFramebuffer),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Yn=0;Yn<Le;Yn++)Ss&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,de.get(A).__webglTexture,X,$e+Yn),A.isDepthTexture?(Mt&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,de.get(W).__webglTexture,X,vt+Yn),V.blitFramebuffer(De,We,le,we,Ne,ct,le,we,V.DEPTH_BUFFER_BIT,V.NEAREST)):Mt?V.copyTexSubImage3D(Ue,X,Ne,ct,vt+Yn,De,We,le,we):V.copyTexSubImage2D(Ue,X,Ne,ct,vt+Yn,De,We,le,we);fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Mt?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Ue,X,Ne,ct,vt,le,we,Le,Kt,ht,yt.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Ue,X,Ne,ct,vt,le,we,Le,Kt,yt.data):V.texSubImage3D(Ue,X,Ne,ct,vt,le,we,Le,Kt,ht,yt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,X,Ne,ct,le,we,Kt,ht,yt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,X,Ne,ct,yt.width,yt.height,Kt,yt.data):V.texSubImage2D(V.TEXTURE_2D,X,Ne,ct,le,we,Kt,ht,yt);V.pixelStorei(V.UNPACK_ROW_LENGTH,In),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ut),V.pixelStorei(V.UNPACK_SKIP_PIXELS,hn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Di),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Jt),X===0&&W.generateMipmaps&&V.generateMipmap(Ue),fe.unbindTexture()},this.copyTextureToTexture3D=function(A,W,K=null,Z=null,X=0){return A.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],W=arguments[3],X=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,K,Z,X)},this.initRenderTarget=function(A){de.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){w=0,T=0,R=null,fe.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class dc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new dc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xg extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class qg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=za,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gt=new L;class fc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ul=new L,Fl=new lt,Bl=new lt,Yg=new L,Ol=new Xe,Er=new L,Oo=new En,kl=new Xe,ko=new no;class $g extends P{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zc,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Er),this.boundingBox.expandByPoint(Er)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Er),this.boundingSphere.expandByPoint(Er)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(i),e.ray.intersectsSphere(Oo)!==!1&&(kl.copy(i).invert(),ko.copy(e.ray).applyMatrix4(kl),!(this.boundingBox!==null&&ko.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ko)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ed?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Fl.fromBufferAttribute(i.attributes.skinIndex,e),Bl.fromBufferAttribute(i.attributes.skinWeight,e),Ul.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Bl.getComponent(s);if(o!==0){const a=Fl.getComponent(s);Ol.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Yg.copy(Ul).applyMatrix4(Ol),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Zh extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class pc extends Lt{constructor(e=null,t=1,n=1,i,s,o,a,c,l=Ot,h=Ot,u,f){super(null,o,a,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zl=new Xe,Kg=new Xe;class mc{constructor(e=[],t=[]){this.uuid=cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Kg;zl.multiplyMatrices(a,t[s]),zl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new mc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new pc(t,e,e,sn,_n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Zh),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Va extends Yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $i=new Xe,Hl=new Xe,Ar=[],Vl=new Tn,jg=new Xe,Rs=new P,Cs=new En;class Zg extends P{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Vl.copy(e.boundingBox).applyMatrix4($i),this.boundingBox.union(Vl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Cs.copy(e.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,$i),Hl.multiplyMatrices(n,$i),Rs.matrixWorld=Hl,Rs.raycast(e,Ar);for(let o=0,a=Ar.length;o<a;o++){const c=Ar[o];c.instanceId=s,c.object=this,t.push(c)}Ar.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new pc(new Float32Array(i*this.count),i,this.count,nc,_n));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jh extends vn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jr=new L,Zr=new L,Gl=new Xe,Ps=new no,Rr=new En,zo=new L,Wl=new L;class gc extends bt{constructor(e=new Ut,t=new Jh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)jr.fromBufferAttribute(t,i-1),Zr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jr.distanceTo(Zr);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(i),Rr.radius+=s,e.ray.intersectsSphere(Rr)===!1)return;Gl.copy(i).invert(),Ps.copy(e.ray).applyMatrix4(Gl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=h.getX(x),y=h.getX(x+1),v=Cr(this,e,Ps,c,p,y);v&&t.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=Cr(this,e,Ps,c,x,m);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=Cr(this,e,Ps,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=Cr(this,e,Ps,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Cr(r,e,t,n,i,s){const o=r.geometry.attributes.position;if(jr.fromBufferAttribute(o,i),Zr.fromBufferAttribute(o,s),t.distanceSqToSegment(jr,Zr,zo,Wl)>n)return;zo.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(zo);if(!(c<e.near||c>e.far))return{distance:c,point:Wl.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Xl=new L,ql=new L;class Jg extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Xl.fromBufferAttribute(t,i),ql.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xl.distanceTo(ql);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qg extends gc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Qh extends vn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yl=new Xe,Ga=new no,Pr=new En,Ir=new L;class e_ extends bt{constructor(e=new Ut,t=new Qh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Pr.radius+=s,e.ray.intersectsSphere(Pr)===!1)return;Yl.copy(i).invert(),Ga.copy(e.ray).applyMatrix4(Yl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){const m=l.getX(g);Ir.fromBufferAttribute(u,m),$l(Ir,m,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ir.fromBufferAttribute(u,g),$l(Ir,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function $l(r,e,t,n,i,s,o){const a=Ga.distanceSqToPoint(r);if(a<t){const c=new L;Ga.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class er extends Lt{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),c=t||(o.isVector2?new xe:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,i=[],s=[],o=[],a=new L,c=new Xe;for(let d=0;d<=e;d++){const g=d/e;i[d]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(It(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(It(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class _c extends An{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class t_ extends _c{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xc(){let r=0,e=0,t=0,n=0;function i(s,o,a,c){r=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const Lr=new L,Ho=new xc,Vo=new xc,Go=new xc;class Ri extends An{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(Lr.subVectors(i[0],i[1]).add(i[0]),l=Lr);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Lr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ho.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Vo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Go.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Vo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Go.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ho.calc(c),Vo.calc(c),Go.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kl(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,c=r*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*r+t}function n_(r,e){const t=1-r;return t*t*e}function i_(r,e){return 2*(1-r)*r*e}function s_(r,e){return r*r*e}function ks(r,e,t,n){return n_(r,e)+i_(r,t)+s_(r,n)}function r_(r,e){const t=1-r;return t*t*t*e}function o_(r,e){const t=1-r;return 3*t*t*r*e}function a_(r,e){return 3*(1-r)*r*r*e}function c_(r,e){return r*r*r*e}function zs(r,e,t,n,i){return r_(r,e)+o_(r,t)+a_(r,n)+c_(r,i)}class eu extends An{constructor(e=new xe,t=new xe,n=new xe,i=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new xe){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,i.x,s.x,o.x,a.x),zs(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class l_ extends An{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,i.x,s.x,o.x,a.x),zs(e,i.y,s.y,o.y,a.y),zs(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tu extends An{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class h_ extends An{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nu extends An{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(ks(e,i.x,s.x,o.x),ks(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iu extends An{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(ks(e,i.x,s.x,o.x),ks(e,i.y,s.y,o.y),ks(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Kl(a,c.x,l.x,h.x,u.x),Kl(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new xe().fromArray(i))}return this}}var Wa=Object.freeze({__proto__:null,ArcCurve:t_,CatmullRomCurve3:Ri,CubicBezierCurve:eu,CubicBezierCurve3:l_,EllipseCurve:_c,LineCurve:tu,LineCurve3:h_,QuadraticBezierCurve:nu,QuadraticBezierCurve3:iu,SplineCurve:su});class u_ extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Wa[i.type]().fromJSON(i))}return this}}class Xa extends u_{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tu(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new nu(this.currentPoint.clone(),new xe(e,t),new xe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const a=new eu(this.currentPoint.clone(),new xe(e,t),new xe(n,i),new xe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new su(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,o,a,c),this}absellipse(e,t,n,i,s,o,a,c){const l=new _c(e,t,n,i,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class vc extends Ut{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=It(i,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,f=new xe,d=new L,g=new L,x=new L;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=t;y++){const v=n+y*h*i,_=Math.sin(v),b=Math.cos(v);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*b,o.push(u.x,u.y,u.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);const T=c[3*w+0]*_,R=c[3*w+1],M=c[3*w+0]*b;l.push(T,R,M)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){const _=v+y*e.length,b=_,w=_+e.length,T=_+e.length+1,R=_+1;s.push(b,w,R),s.push(T,R,w)}this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.points,e.segments,e.phiStart,e.phiLength)}}class Bt extends vc{constructor(e=1,t=1,n=4,i=8){const s=new Xa;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Bt(e.radius,e.length,e.capSegments,e.radialSegments)}}class Ci extends Ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new L,h=new xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ve extends Ut{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function y(){const _=new L,b=new L;let w=0;const T=(t-e)/n;for(let R=0;R<=s;R++){const M=[],S=R/s,C=S*(t-e)+e;for(let D=0;D<=i;D++){const B=D/i,Y=B*c+a,z=Math.sin(Y),N=Math.cos(Y);b.x=C*z,b.y=-S*n+m,b.z=C*N,u.push(b.x,b.y,b.z),_.set(z,T,N).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-S),M.push(g++)}x.push(M)}for(let R=0;R<i;R++)for(let M=0;M<s;M++){const S=x[M][R],C=x[M+1][R],D=x[M+1][R+1],B=x[M][R+1];(e>0||M!==0)&&(h.push(S,C,B),w+=3),(t>0||M!==s-1)&&(h.push(C,D,B),w+=3)}l.addGroup(p,w,0),p+=w}function v(_){const b=g,w=new xe,T=new L;let R=0;const M=_===!0?e:t,S=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const C=g;for(let D=0;D<=i;D++){const Y=D/i*c+a,z=Math.cos(Y),N=Math.sin(Y);T.x=M*N,T.y=m*S,T.z=M*z,u.push(T.x,T.y,T.z),f.push(0,S,0),w.x=z*.5+.5,w.y=N*.5*S+.5,d.push(w.x,w.y),g++}for(let D=0;D<i;D++){const B=b+D,Y=C+D;_===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ve(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ze extends Ve{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ze(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tr extends Ut{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new L,_=new L,b=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],_),d(t[w+2],b),c(v,_,b,y)}function c(y,v,_,b){const w=b+1,T=[];for(let R=0;R<=w;R++){T[R]=[];const M=y.clone().lerp(_,R/w),S=v.clone().lerp(_,R/w),C=w-R;for(let D=0;D<=C;D++)D===0&&R===w?T[R][D]=M:T[R][D]=M.clone().lerp(S,D/C)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){const S=Math.floor(M/2);M%2===0?(f(T[R][S+1]),f(T[R+1][S]),f(T[R][S])):(f(T[R][S+1]),f(T[R+1][S+1]),f(T[R+1][S]))}}function l(y){const v=new L;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){const y=new L;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];const _=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;o.push(_,1-b)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const v=o[y+0],_=o[y+2],b=o[y+4],w=Math.max(v,_,b),T=Math.min(v,_,b);w>.9&&T<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,v){const _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){const y=new L,v=new L,_=new L,b=new L,w=new xe,T=new xe,R=new xe;for(let M=0,S=0;M<s.length;M+=9,S+=6){y.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),w.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),b.copy(y).add(v).add(_).divideScalar(3);const C=m(b);x(w,S+0,y,C),x(T,S+2,v,C),x(R,S+4,_,C)}}function x(y,v,_,b){b<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.vertices,e.indices,e.radius,e.details)}}class tn extends tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tn(e.radius,e.detail)}}class qa extends Xa{constructor(e){super(e),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Xa().fromJSON(i))}return this}}const d_={triangulate:function(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=ru(r,0,i,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,u,f,d;if(n&&(s=__(r,e,s,t)),r.length>80*t){a=l=r[0],c=h=r[1];for(let g=t;g<i;g+=t)u=r[g],f=r[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ks(s,o,t,a,c,d,0),o}};function ru(r,e,t,n,i){let s,o;if(i===R_(r,e,t,n)>0)for(s=e;s<t;s+=n)o=jl(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=jl(s,r[s],r[s+1],o);return o&&so(o,o.next)&&(Zs(o),o=o.next),o}function Pi(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(so(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Zs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ks(r,e,t,n,i,s,o){if(!r)return;!o&&s&&S_(r,n,i,s);let a=r,c,l;for(;r.prev!==r.next;){if(c=r.prev,l=r.next,s?p_(r,n,i,s):f_(r)){e.push(c.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Zs(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=m_(Pi(r),e,t),Ks(r,e,t,n,i,s,2)):o===2&&g_(r,e,t,n,i,s):Ks(Pi(r),e,t,n,i,s,1);break}}}function f_(r){const e=r.prev,t=r,n=r.next;if(Tt(e,t,n)>=0)return!1;const i=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<c?a<l?a:l:c<l?c:l,f=i>s?i>o?i:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Qi(i,a,s,c,o,l,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p_(r,e,t,n){const i=r.prev,s=r,o=r.next;if(Tt(i,s,o)>=0)return!1;const a=i.x,c=s.x,l=o.x,h=i.y,u=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Ya(d,g,e,t,n),y=Ya(x,m,e,t,n);let v=r.prevZ,_=r.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Qi(a,h,c,u,l,f,v.x,v.y)&&Tt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Qi(a,h,c,u,l,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Qi(a,h,c,u,l,f,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Qi(a,h,c,u,l,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function m_(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!so(i,s)&&ou(i,n,n.next,s)&&js(i,s)&&js(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Zs(n),Zs(n.next),n=r=s),n=n.next}while(n!==r);return Pi(n)}function g_(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T_(o,a)){let c=au(o,a);o=Pi(o,o.next),c=Pi(c,c.next),Ks(o,e,t,n,i,s,0),Ks(c,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function __(r,e,t,n){const i=[];let s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:r.length,l=ru(r,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(b_(l));for(i.sort(x_),s=0;s<i.length;s++)t=v_(i[s],t);return t}function x_(r,e){return r.x-e.x}function v_(r,e){const t=y_(r,e);if(!t)return e;const n=au(t,r);return Pi(n,n.next),Pi(t,t.next)}function y_(r,e){let t=e,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===s))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;t=i;do s>=t.x&&t.x>=c&&s!==t.x&&Qi(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),js(t,r)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&M_(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function M_(r,e){return Tt(r.prev,r,e.prev)<0&&Tt(e.next,r,r.next)<0}function S_(r,e,t,n){let i=r;do i.z===0&&(i.z=Ya(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,w_(i)}function w_(r){let e,t,n,i,s,o,a,c,l=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,l*=2}while(o>1);return r}function Ya(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function b_(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Qi(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function T_(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!E_(r,e)&&(js(r,e)&&js(e,r)&&A_(r,e)&&(Tt(r.prev,r,e.prev)||Tt(r,e.prev,e))||so(r,e)&&Tt(r.prev,r,r.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function so(r,e){return r.x===e.x&&r.y===e.y}function ou(r,e,t,n){const i=Nr(Tt(r,e,t)),s=Nr(Tt(r,e,n)),o=Nr(Tt(t,n,r)),a=Nr(Tt(t,n,e));return!!(i!==s&&o!==a||i===0&&Dr(r,t,e)||s===0&&Dr(r,n,e)||o===0&&Dr(t,r,n)||a===0&&Dr(t,e,n))}function Dr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Nr(r){return r>0?1:r<0?-1:0}function E_(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&ou(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function js(r,e){return Tt(r.prev,r,r.next)<0?Tt(r,e,r.next)>=0&&Tt(r,r.prev,e)>=0:Tt(r,e,r.prev)<0||Tt(r,r.next,e)<0}function A_(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function au(r,e){const t=new $a(r.i,r.x,r.y),n=new $a(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function jl(r,e,t,n){const i=new $a(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Zs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function $a(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function R_(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Hs{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Hs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Zl(e),Jl(n,e);let o=e.length;t.forEach(Zl);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Jl(n,t[c]);const a=d_.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Zl(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Jl(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class jt extends tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jt(e.radius,e.detail)}}class us extends tr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new us(e.radius,e.detail)}}class Zt extends Ut{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/i,d=new L,g=new xe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=s+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,v=y,_=y+n+1,b=y+n+2,w=y+1;a.push(v,_,w),a.push(_,b,w)}}this.setIndex(a),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jr extends Ut{constructor(e=new qa([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new it(i,3)),this.setAttribute("normal",new it(s,3)),this.setAttribute("uv",new it(o,2));function l(h){const u=i.length/3,f=h.extractPoints(t);let d=f.shape;const g=f.holes;Hs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Hs.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=Hs.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){const y=d[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],v=y[0]+u,_=y[1]+u,b=y[2]+u;n.push(v,_,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return C_(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const o=t[e.shapes[i]];n.push(o)}return new Jr(n,e.curveSegments)}}function C_(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class Re extends Ut{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],v=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const w=b/t;u.x=-e*Math.cos(i+w*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+w*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const v=h[p][y+1],_=h[p][y],b=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,w),(p!==n-1||c<Math.PI)&&d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Re(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hi extends Ut{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const x=g/i*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,y=(i+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class di extends Ut{constructor(e=new iu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new xe;let h=new L;const u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),y(),p()}function m(v){h=e.getPointAt(v/t,h);const _=o.normals[v],b=o.binormals[v];for(let w=0;w<=i;w++){const T=w/i*Math.PI*2,R=Math.sin(T),M=-Math.cos(T);c.x=M*_.x+R*b.x,c.y=M*_.y+R*b.y,c.z=M*_.z+R*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){const b=(i+1)*(v-1)+(_-1),w=(i+1)*v+(_-1),T=(i+1)*v+_,R=(i+1)*(v-1)+_;g.push(b,w,R),g.push(w,T,R)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)l.x=v/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new di(new Wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class yc extends vn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rn extends yc{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ri extends vn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}function Ur(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function P_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function I_(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ql(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function cu(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class nr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class L_ extends nr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ji,endingEnd:ji}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zi:s=e,a=2*t-n;break;case $r:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zi:o=e,c=2*n-t;break;case $r:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+y*o[l+b]+v*o[c+b]+_*o[u+b];return s}}class lu extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}}class D_ extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Cn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(t,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new D_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new L_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Ys:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&P_(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===lo,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ys;class gs extends Cn{constructor(e,t,n){super(e,t,n)}}gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=qs;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class hu extends Cn{}hu.prototype.ValueTypeName="color";class ds extends Cn{}ds.prototype.ValueTypeName="number";class N_ extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)xn.slerpFlat(s,0,o,l-a,o,l,c);return s}}class fs extends Cn{InterpolantFactoryMethodLinear(e){return new N_(this.times,this.values,this.getValueSize(),e)}}fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;class _s extends Cn{constructor(e,t,n){super(e,t,n)}}_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=qs;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;class ps extends Cn{}ps.prototype.ValueTypeName="vector";class Js{constructor(e="",t=-1,n=[],i=oc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=cn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(F_(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Cn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=I_(c);c=Ql(c,1,h),l=Ql(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new ds(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,x){if(d.length!==0){const m=[],p=[];cu(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(const x in d){const m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){const v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new ds(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(ps,d+".position",f,"pos",i),n(fs,d+".quaternion",f,"rot",i),n(ps,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function U_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return hu;case"quaternion":return fs;case"bool":case"boolean":return gs;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function F_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=U_(r.type);if(r.times===void 0){const t=[],n=[];cu(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const oi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class B_{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const O_=new B_;class xs{constructor(e){this.manager=e!==void 0?e:O_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}xs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bn={};class k_ extends Error{constructor(e,t){super(e),this.response=t}}class uu extends xs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=oi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Bn[e]!==void 0){Bn[e].push({onLoad:t,onProgress:n,onError:i});return}Bn[e]=[],Bn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Bn[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let x=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;const b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,T=h.length;w<T;w++){const R=h[w];R.onProgress&&R.onProgress(b)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new k_(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{oi.add(e,l);const h=Bn[e];delete Bn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Bn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Bn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class z_ extends xs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=oi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=$s("img");function c(){h(),oi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class H_ extends xs{constructor(e){super(e)}load(e,t,n,i){const s=new Lt,o=new z_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class ro extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class V_ extends ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wo=new Xe,eh=new L,th=new L;class Mc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),Wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class G_ extends Mc{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ls*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class W_ extends ro{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new G_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const nh=new Xe,Is=new L,Xo=new L;class X_ extends Mc{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Is.setFromMatrixPosition(e.matrixWorld),n.position.copy(Is),Xo.copy(n.position),Xo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xo),n.updateMatrixWorld(),i.makeTranslation(-Is.x,-Is.y,-Is.z),nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh)}}class q_ extends ro{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new X_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Y_ extends Mc{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ka extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Y_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Vs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class $_ extends xs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=oi.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),oi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});oi.add(e,c),s.manager.itemStart(e)}}class K_{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){xn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;xn.multiplyQuaternionsFlat(e,o,e,t,e,n),xn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Sc="\\[\\]\\.:\\/",j_=new RegExp("["+Sc+"]","g"),wc="[^"+Sc+"]",Z_="[^"+Sc.replace("\\.","")+"]",J_=/((?:WC+[\/:])*)/.source.replace("WC",wc),Q_=/(WCOD+)?/.source.replace("WCOD",Z_),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),nx=new RegExp("^"+J_+Q_+ex+tx+"$"),ix=["material","materials","bones","map"];class sx{constructor(e,t,n){const i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class dt{constructor(e,t,n){this.path=t,this.parsedPath=n||dt.parseTrackName(t),this.node=dt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new dt.Composite(e,t,n):new dt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j_,"")}static parseTrackName(e){const t=nx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);ix.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=dt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}dt.Composite=sx;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class rx{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,a=new Array(o),c={endingStart:ji,endingEnd:ji};for(let l=0;l!==o;++l){const h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Oa,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case id:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case oc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===nd;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===td){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Zi,i.endingEnd=Zi):(e?i.endingStart=this.zeroSlopeAtStart?Zi:ji:i.endingStart=$r,t?i.endingEnd=this.zeroSlopeAtEnd?Zi:ji:i.endingEnd=$r)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}}const ox=new Float32Array(1);class du extends Ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){const f=i[u],d=f.name;let g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}const x=t&&t._propertyBindings[u].binding.parsedPath;g=new K_(dt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new lu(new Float32Array(2),new Float32Array(2),1,ox),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?Js.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=oc),c!==void 0){const u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new rx(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?Js.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ja);function ih(r,e){if(e===sd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===ka||e===Dh){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===ka)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class fu extends xs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ux(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new Sx(t)}),this.register(function(t){return new wx(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new _x(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new bx(t)}),this.register(function(t){return new Tx(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Vs.extractUrlBase(e);o=Vs.resolveURL(l,this.path)}else o=Vs.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new uu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pu){try{o[tt.KHR_BINARY_GLTF]=new Ex(e)}catch(u){i&&i(u);return}s=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new kx(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new lx;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ax(s,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new Rx;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new Cx;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function ax(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class cx{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new Oe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],$t);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ka(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new q_(h),l.distance=u;break;case"spot":l=new W_(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,kn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class lx{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Pe}extendParams(e,t,n){const i=[];e.color=new Oe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],$t),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Rt))}return Promise.all(i)}}class hx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class ux{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(a,a)}return Promise.all(s)}}class dx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class fx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class px{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],$t)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Rt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class mx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class gx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(a[0],a[1],a[2],$t),Promise.all(s)}}class _x{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class xx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(a[0],a[1],a[2],$t),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Rt)),Promise.all(s)}}class vx{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class yx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Mx{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class Sx{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class wx{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class bx{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class Tx{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==an.TRIANGLES&&l.mode!==an.TRIANGLE_STRIP&&l.mode!==an.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const g of u){const x=new Xe,m=new L,p=new xn,y=new L(1,1,1),v=new Zg(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(m,p,y));for(const _ in c)if(_==="_COLOR_0"){const b=c[_];v.instanceColor=new Va(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);bt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const pu="glTF",Ls=12,sh={JSON:1313821514,BIN:5130562};class Ex{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ls),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ls,s=new DataView(e,Ls);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===sh.JSON){const l=new Uint8Array(e,Ls+o,a);this.content=n.decode(l)}else if(c===sh.BIN){const l=Ls+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ax{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=ja[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=ja[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=is[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const g in d.attributes){const x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,$t,f)})})}}class Rx{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Cx{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class mu extends nr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,y=1-m,v=p-f+u;for(let _=0;_!==a;_++){const b=o[x+_+a],w=o[x+_+c]*h,T=o[g+_+a],R=o[g+_]*h;s[_]=y*b+v*w+m*T+p*R}return s}}const Px=new xn;class Ix extends mu{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Px.fromArray(s).normalize().toArray(s),s}}const an={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},is={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rh={9728:Ot,9729:nn,9984:wh,9985:Or,9986:Ns,9987:zn},oh={33071:si,33648:Yr,10497:Vt},qo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ja={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Lx={CUBICSPLINE:void 0,LINEAR:Ys,STEP:qs},Yo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Dx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new yc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),r.DefaultMaterial}function Mi(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function kn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Nx(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Ux(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fx(r){let e;const t=r.extensions&&r.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$o(t.attributes):e=r.indices+":"+$o(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+$o(r.targets[n]);return e}function $o(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Za(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Bx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ox=new Xe;class kx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ax,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new H_(this.options.manager):this.textureLoader=new $_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Mi(s,a,i),kn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Vs.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=qo[i.type],a=is[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Yt(l,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=qo[i.type],l=is[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,m;if(d&&d!==u){const p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(y);v||(x=new l(a,p*d,i.count*d/h),v=new qg(x,d/h),t.cache.add(y,v)),m=new fc(v,c,f%d/h,g)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),m=new Yt(x,c,g);if(i.sparse!==void 0){const p=qo.SCALAR,y=is[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,b=new y(o[1],v,i.sparse.count*p),w=new l(o[2],_,i.sparse.count*c);a!==null&&(m=new Yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,R=b.length;T<R;T++){const M=b[T];if(m.setX(M,w[T*c]),c>=2&&m.setY(M,w[T*c+1]),c>=3&&m.setZ(M,w[T*c+2]),c>=4&&m.setW(M,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=rh[f.magFilter]||nn,h.minFilter=rh[f.minFilter]||zn,h.wrapS=oh[f.wrapS]||Vt,h.wrapT=oh[f.wrapT]||Vt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ot&&h.minFilter!==nn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){const m=new Lt(x);m.needsUpdate=!0,f(m)}),t.load(Vs.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),kn(u,o),u.userData.mimeType=o.mimeType||Bx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[tt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Qh,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Jh,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return yc}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){const u=i[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],$t),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Rt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=ft);const h=s.alphaMode||Yo.OPAQUE;if(h===Yo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Yo.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Pe&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new xe(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Pe&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Pe){const u=s.emissiveFactor;a.emissive=new Oe().setRGB(u[0],u[1],u[2],$t)}return s.emissiveTexture!==void 0&&o!==Pe&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Rt)),Promise.all(l).then(function(){const u=new o(a);return s.name&&(u.name=s.name),kn(u,s),t.associations.set(u,{materials:e}),s.extensions&&Mi(i,u,s),u})}createUniqueName(e){const t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ah(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=Fx(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=ah(new Ut,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?Dx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const x=h[d],m=o[d];let p;const y=l[d];if(m.mode===an.TRIANGLES||m.mode===an.TRIANGLE_STRIP||m.mode===an.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new $g(x,y):new P(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===an.TRIANGLE_STRIP?p.geometry=ih(p.geometry,Dh):m.mode===an.TRIANGLE_FAN&&(p.geometry=ih(p.geometry,ka));else if(m.mode===an.LINES)p=new Jg(x,y);else if(m.mode===an.LINE_STRIP)p=new gc(x,y);else if(m.mode===an.LINE_LOOP)p=new Qg(x,y);else if(m.mode===an.POINTS)p=new e_(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ux(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),kn(p,s),m.extensions&&Mi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Mi(i,u[0],s),u[0];const f=new _e;s.extensions&&Mi(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(Ce.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Xe;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new mc(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,v=f.length;y<v;y++){const _=f[y],b=d[y],w=g[y],T=x[y],R=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const M=n._createAnimationTracks(_,b,w,T,R);if(M)for(let S=0;S<M.length;S++)p.push(M[S])}return new Js(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Ox)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Zh:l.length>1?h=new _e:l.length===1?h=l[0]:h=new bt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),kn(h,s),s.extensions&&Mi(n,h,s),s.matrix!==void 0){const u=new Xe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new _e;n.name&&(s.name=i.createUniqueName(n.name)),kn(s,n),n.extensions&&Mi(t,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof vn||f instanceof Lt)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,c=[];ei[s.path]===ei.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ei[s.path]){case ei.weights:l=ds;break;case ei.rotation:l=fs;break;case ei.position:case ei.scale:l=ps;break;default:switch(n.itemSize){case 1:l=ds;break;case 2:case 3:default:l=ps;break}break}const h=i.interpolation!==void 0?Lx[i.interpolation]:Ys,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+ei[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Za(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof fs?Ix:mu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function zx(r,e,t){const n=e.attributes,i=new Tn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){const h=Za(is[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new L,c=new L;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const x=Za(is[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new En;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function ah(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=ja[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return st.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),kn(r,e),zx(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Nx(r,e.targets,t):r})}function gu(r){const e=new Map,t=new Map,n=r.clone();return _u(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function _u(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)_u(r.children[n],e.children[n],t)}const Hx=new fu,bc=new Map;let ch={},Fr=null;function Vx(){return Fr||(Fr=(async()=>{try{const r=await fetch("./assets/models/installed_models.json",{cache:"no-cache"});if(!r.ok)return;ch=await r.json()||{};const e=Object.entries(ch);await Promise.all(e.map(([t,n])=>new Promise(i=>{Hx.load(n.url,s=>{bc.set(t,{gltf:s,meta:n}),i()},void 0,()=>i())})))}catch{}})(),Fr)}function Sn(r){return bc.has(r)}function wn(r,e=null){const t=bc.get(r);if(!t)return null;const{gltf:n,meta:i}=t,s=gu(n.scene);s.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)});const o=new Tn().setFromObject(s),a=new L,c=new L;o.getSize(a),o.getCenter(c);const l=e||i.targetHeight||3,h=a.y>.001?l/a.y:1,u=new _e;s.scale.setScalar(h),s.position.set(-c.x*h,-o.min.y*h,-c.z*h),u.add(s);let f=null;if(n.animations&&n.animations.length>0){f=new du(s);const d=n.animations.find(g=>/run|walk/i.test(g.name))||n.animations[0];d&&f.clipAction(d).play()}return{group:u,mixer:f,animations:n.animations||[]}}function Gx(r){const e=new Re(860,28,18),t=new Oe(r.skyTop||"#4fb8f0"),n=new Oe(r.skyBottom||"#e3f5dc"),i=new Oe(r.sunColor||"#fff6d6"),s=new L(.48,.34,-.81).normalize(),o=new Xn({side:qt,depthWrite:!1,fog:!1,uniforms:{uTopColor:{value:t},uBottomColor:{value:n},uSunColor:{value:i},uSunDir:{value:s}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uBottomColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 1.35 + 0.08, 0.0, 1.0);
        float curve = pow(h, 0.62);
        vec3 col = mix(uBottomColor, uTopColor, curve);
        // Warm atmospheric horizon band
        float hBand = exp(-abs(d.y - 0.04) * 10.0) * 0.24;
        col = mix(col, uBottomColor * 1.08 + uSunColor * 0.12, hBand);
        // Stylized storybook sun disc & soft halo
        float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
        float halo = pow(sunDot, 14.0) * 0.38;
        float disc = smoothstep(0.9965, 0.9985, sunDot) * 0.85;
        col += uSunColor * (halo + disc);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),a=new P(e,o);return a.renderOrder=-10,a}function ti(r,e=.22,t=1.6,n=!0,i=1){const s=r.clone(),o=s.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a),l=o.getY(a),h=o.getZ(a);const u=Math.sin(c*t+i*1.7)*Math.cos(l*t*1.15-i)*Math.sin(h*t*.9+i*2.3)+.45*Math.cos((c+h)*t*1.8+i),f=1+u*e;c*=f,h*=f,n&&l<0?l*=.28:l*=1+u*e*.72,o.setXYZ(a,c,l,h)}return s.computeVertexNormals(),s}function Wx(){return{moundA:ti(new jt(6.8,2),.22,.35,!0,1.3),moundB:ti(new jt(5.6,2),.24,.42,!0,3.7),bushLobe:ti(new jt(3.8,1),.24,.7,!0,2.1),rockRound:ti(new jt(3.4,2),.26,.65,!0,5.1),rockCrag:ti(new tn(4.2,1),.32,.55,!0,7.4),sandstoneSlab:ti(new Ve(5.2,6.8,4.4,9,3),.18,.55,!1,4.2),snowDrift:ti(new jt(6.4,2),.18,.3,!0,6.2),iceSerac:ti(new ze(3.4,9.2,6,2),.22,.6,!1,9.1),driftwood:new Ve(.42,.66,8.8,8),pebble:new tn(.75,0),surfPlane:new ui(pe*.96,5.4),sunbeam:new Ve(1.1,3.6,20,10,1,!0),flowerStem:new Ve(.08,.1,1.6,5),flowerHead:new ze(.36,.95,6)}}function nt(r){const e=Math.sin(r*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function xu(r,e,t,n,i=1){const s=new _e,o=n(r);for(let a=0;a<4;a++){const c=a/4*Math.PI*2+.4,l=new P(t.flowerStem,e);l.position.set(Math.cos(c)*.45,.72,Math.sin(c)*.45),l.rotation.z=(a%2===0?1:-1)*.14;const h=new P(t.flowerHead,o);h.position.set(Math.cos(c)*.55,1.55,Math.sin(c)*.55),h.rotation.z=l.rotation.z,s.add(l,h)}return s.scale.setScalar(i),s}function Xx(r){var R,M,S;const{worldGroup:e,r:t,c:n,pos:i,seed:s,parsed:o,level:a,theme:c,barkMat:l,geos:h,toonMat:u,createSeussEvergreen:f,createSwordFern:d,createMushroom:g,animatedProps:x}=r;let m=!1,p=!1;const y=[],v=[[-1,0,0,-1],[1,0,0,1],[0,-1,-1,0],[0,1,1,0]];for(const[C,D,B,Y]of v){const z=t+C,N=n+D;if(z>=0&&z<o.rows&&N>=0&&N<o.cols){const H=o.grid[z][N];H==="~"?p=!0:H!=="#"&&(m=!0,y.push({dr:C,dc:D,nx:B,nz:Y}))}}let _=!1;if(!m&&!p)for(const[C,D]of[[-1,-1],[-1,1],[1,-1],[1,1]]){const B=t+C,Y=n+D;if(B>=0&&B<o.rows&&Y>=0&&Y<o.cols&&o.grid[B][Y]!=="#"){_=!0;break}}if(!m&&!p&&!_){if(a.biomeKey!=="seattle"&&(t+n)%2===0){const C=f(l,c.canopyColors,s+5,{isHidingTree:!1,biomeKey:a.biomeKey});C.scale.setScalar(1.25),C.position.set(i.x+(nt(s)-.5)*6,0,i.z+(nt(s+1)-.5)*6),e.add(C)}return}const b=new _e;b.position.set(i.x,0,i.z),e.add(b);const w=a.biomeKey,T=t===0||n===0;if(t===0||n===0||t===o.rows-1||o.cols-1,w==="sanjuan"){if(T||p){const D=u("#d9c293"),B=u("#3d4954"),Y=u("#5e6b73"),z=u("#b8afa0"),N=u("#5c852e"),H=new P(h.moundB,D);H.scale.set(2.05,.28,2.05),H.position.set(0,.15,0),H.receiveShadow=!0,b.add(H);for(let G=0;G<5;G++){const J=G/5*Math.PI*2+nt(s+G)*.7,O=3.2+nt(s+G*3)*5.2,q=new P(G%2===0?h.rockRound:h.rockCrag,G%2===0?B:Y),re=.62+nt(s+G*7)*.55;q.scale.set(re*1.25,re*(.52+G%3*.16),re*1.1),q.position.set(Math.cos(J)*O,.35,Math.sin(J)*O),q.rotation.y=J*1.7,q.castShadow=!0,q.receiveShadow=!0,b.add(q)}const F=new P(h.driftwood,z);F.rotation.z=Math.PI/2-.08,F.rotation.y=(nt(s+11)-.5)*1.4,F.position.set((nt(s+12)-.5)*4,1.05,(nt(s+13)-.5)*4),F.castShadow=!0,b.add(F);for(let G=0;G<3;G++){const J=d(.85);J.position.set((G-1)*5.2,.35,(nt(s+G*9)-.5)*6.5),b.add(J)}if(T){const G=n===0?-7.744:0,J=t===0?-9.68*.8:0,O=new P(new ui(pe*1.4,pe*1.4),new Pe({color:"#1caad9",transparent:!0,opacity:.78}));O.rotation.x=-Math.PI/2,O.position.set(G*1.6,.18,J*1.6),b.add(O);const q=new P(h.surfPlane,new Pe({color:"#ecfbff",transparent:!0,opacity:.65}));q.rotation.x=-Math.PI/2,n===0&&t!==0&&(q.rotation.z=Math.PI/2),q.position.set(G*.55,.25,J*.55),b.add(q),x.push({type:"surf",mesh:q,baseX:q.position.x,baseZ:q.position.z,axis:n===0&&t!==0?"x":"z",phase:s*.7})}if(s%3===0){const G=new P(h.rockRound,N);G.scale.set(.55,.12,.85),G.position.set(-4.2,.4,3.8),b.add(G)}if(s%4===0&&!p){const G=f(l,["#e38039","#219c78"],s,{biomeKey:"sanjuan"});G.scale.setScalar(.88),G.position.set(n===0?-4.5:3.5,.4,t===0?-4.5:3.5),G.rotation.z=.16,b.add(G)}return}Ko({tileGroup:b,seed:s,biome:"sanjuan",theme:c,barkMat:l,geos:h,toonMat:u,createSeussEvergreen:f,createSwordFern:d,createMushroom:g,moundHex:"#256e4e",bushColors:["#1b6b50","#278a65","#34a36e"],rockHex:"#5c6a6b",madroneRatio:.45,wildflowerHex:"#ffaa47"});return}if(w==="chuckanut"){if(T){const D=u("#d48e4c"),B=u("#9e5932"),Y=u("#4ab052");for(let H=0;H<4;H++){const F=H/4*Math.PI*2+nt(s+H)*.6,G=new P(h.sandstoneSlab,H%2===0?D:B),J=.72+nt(s+H*5)*.75;G.scale.set(.95+H%2*.3,J,.92),G.position.set(Math.cos(F)*4.4,J*1.8,Math.sin(F)*4.4),G.rotation.y=F,G.rotation.z=(H%2===0?1:-1)*.08,G.castShadow=!0,G.receiveShadow=!0,b.add(G);const O=new P(h.bushLobe,Y);O.scale.set(1.15,.32,1.05),O.position.set(Math.cos(F)*4.4,J*3.8,Math.sin(F)*4.4),b.add(O)}const z=f(l,["#d97634","#218c6e","#2eb8a6"],s,{biomeKey:"chuckanut"});z.scale.setScalar(.96),z.position.set((nt(s+9)-.5)*5,2.2,(nt(s+10)-.5)*5),z.rotation.z=(s%2===0?1:-1)*.14,b.add(z);const N=d(1.45);N.position.set(0,1,t===0?7.2:0),b.add(N);return}Ko({tileGroup:b,seed:s,biome:"chuckanut",theme:c,barkMat:l,geos:h,toonMat:u,createSeussEvergreen:f,createSwordFern:d,createMushroom:g,moundHex:"#2f6b32",bushColors:["#1e6e43","#2d8a4b","#3ca358"],rockHex:"#b87642",madroneRatio:.35,wildflowerHex:"#ff7b47"});return}if(w==="olympic"){if(Ko({tileGroup:b,seed:s,biome:"olympic",theme:c,barkMat:l,geos:h,toonMat:u,createSeussEvergreen:f,createSwordFern:d,createMushroom:g,moundHex:"#1f592f",bushColors:["#155e36","#218049","#3ba859"],rockHex:"#4f6b56",extraMoss:!0,wildflowerHex:"#ffe347"}),s%2===0){const C=new P(h.driftwood,l);C.scale.set(1.35,1.05,1.35),C.rotation.z=Math.PI/2,C.rotation.y=(nt(s+4)-.5)*1.2,C.position.set(0,1.3,6.2*(((R=y[0])==null?void 0:R.nz)||1)*.6),C.castShadow=!0,b.add(C)}if(m&&s%5===0){const C=new P(h.sunbeam,new Pe({color:"#dfffc4",transparent:!0,opacity:.11,depthWrite:!1,side:ft}));C.position.set(0,10,0),C.rotation.z=.24,C.rotation.x=.12,b.add(C)}return}if(w==="enchantments"){const C=u("#8e9ba6"),D=u("#5e6b78"),B=u("#edf6ff"),Y=u("#a6cc45"),z=new P(h.moundA,D);z.scale.set(1.75,.92,1.75),z.position.y=1.6,z.castShadow=!0,z.receiveShadow=!0,b.add(z);for(let F=0;F<4;F++){const G=F/4*Math.PI*2+nt(s+F)*.7,J=new P(h.rockCrag,F%2===0?C:D),O=.92+nt(s+F*3)*.65;J.scale.set(O*1.15,O*(p?.85:1.35),O),J.position.set(Math.cos(G)*5,O*2.2,Math.sin(G)*5),J.rotation.set(nt(s+F)*.4,G,(F%2===0?1:-1)*.2),J.castShadow=!0,J.receiveShadow=!0,b.add(J)}const N=new P(h.bushLobe,s%2===0?B:Y);N.scale.set(1.5,.35,1.4),N.position.set(0,p?4.4:6.4,0),b.add(N);const H=p?1:2;for(let F=0;F<H;F++){const G=f(l,c.canopyColors,s+F*13,{isHidingTree:!1,biomeKey:"enchantments"}),J=F*2.8+nt(s+F)*1.4;G.scale.setScalar(.95+F*.18),G.position.set(Math.cos(J)*4.4,2.8,Math.sin(J)*4.4),G.rotation.y=s+F,b.add(G)}return}if(w==="baker"){const C=u("#e6f5ff"),D=u("#384a54"),B=u("#7ee0ff",{emissive:"#1e6e94",emissiveIntensity:.25,transparent:!0,opacity:.86}),Y=new P(h.snowDrift,C);Y.scale.set(1.9,1.05,1.9),Y.position.y=1.6,Y.castShadow=!0,Y.receiveShadow=!0,b.add(Y);for(let z=0;z<4;z++){const N=z/4*Math.PI*2+nt(s+z)*.8,H=z===0,F=new P(H?h.iceSerac:h.rockCrag,H?B:D),G=.8+nt(s+z*5)*.55;H?(F.scale.set(G*.9,G*1.05,G*.9),F.position.set(Math.cos(N)*5.2,4,Math.sin(N)*5.2),F.rotation.z=.18):(F.scale.set(G*1.1,G*1.25,G),F.position.set(Math.cos(N)*5.6,2.2,Math.sin(N)*5.6)),F.castShadow=!0,b.add(F)}for(let z=0;z<2;z++){const N=f(l,c.canopyColors,s+z*11,{isHidingTree:!1,biomeKey:"baker"}),H=z*3.1+nt(s+z);N.scale.setScalar(1+z*.16),N.position.set(Math.cos(H)*4.2,2.4,Math.sin(H)*4.2),b.add(N)}if(m&&s%7===0){const z=new Pe({color:"#ffffff",transparent:!0,opacity:.55}),N=new P(new jt(1.4,1),z);N.position.set(i.x,4.8,i.z),e.add(N),x.push({type:"steam",mesh:N,baseX:i.x,baseY:4.8,phase:nt(s),speed:.45})}return}if(w==="rainier"){const C=u("#eef8ff"),D=u("#ffe8e0"),B=u("#6edcff",{emissive:"#1e7ba6",emissiveIntensity:.28,transparent:!0,opacity:.85}),Y=u("#536878"),z=new P(h.snowDrift,s%3===0?D:C);z.scale.set(1.92,1.15,1.92),z.position.y=2,z.castShadow=!0,z.receiveShadow=!0,b.add(z);for(let N=0;N<3;N++){const H=N/3*Math.PI*2+nt(s+N)*.9,F=N<2,G=new P(F?h.iceSerac:h.rockCrag,F?B:Y),J=.88+nt(s+N*7)*.52;G.scale.set(J,J*(F?1.18:.9),J),G.position.set(Math.cos(H)*5.2,F?4.4:2.1,Math.sin(H)*5.2),G.rotation.z=(N%2===0?1:-1)*.18,G.castShadow=!0,b.add(G)}for(let N=0;N<2;N++){const H=f(l,c.canopyColors,s+N*9,{isHidingTree:!1,biomeKey:"rainier"}),F=N*3.14+nt(s+N);H.scale.setScalar(.95+N*.22),H.position.set(Math.cos(F)*4.5,2.2,Math.sin(F)*4.5),b.add(H)}if(m&&s%2===0){const N=u("#2f8f4e"),H=xu(s%4===0?"#ffffff":"#8d6eff",N,h,u,1.15);H.position.set((((M=y[0])==null?void 0:M.nx)||0)*8.2,.2,(((S=y[0])==null?void 0:S.nz)||1)*8.2),b.add(H)}return}if(w==="seattle"){if(Sn("seattle_storefront_seuss")){const N=wn("seattle_storefront_seuss",15.5);if(N){N.group.rotation.y=s%4*(Math.PI/2),b.add(N.group);return}}const C=["#2a6c7d","#c95647","#4e5d8c","#2e7d67","#c4863b","#6d4b7d"],D=["#e84855","#22b8cf","#ff9f1c","#2ec4b6"],B=u("#f2e6cf"),Y=u("#21303b"),z=new Pe({color:"#fff3a8"});if(T&&s%3===0){const N=new P(new et(pe*.92,1.4,pe*.92),u("#735338"));N.position.y=.7,N.receiveShadow=!0,b.add(N);for(let G=-1;G<=1;G++){const J=new P(new Ve(.75,.85,5.2,8),u("#4f3722"));J.position.set(t===0?G*6.5:4.5,2.6,n===0?G*6.5:4.5),J.castShadow=!0,b.add(J)}const H=new P(new et(7.2,1.8,3.2),u("#9c5c36"));H.position.set(0,2,0),b.add(H);const F=f(l,c.canopyColors,s,{biomeKey:"seattle"});F.scale.setScalar(.68),F.position.set(0,2.6,0),b.add(F);return}for(let N=0;N<2;N++){const H=new _e,F=N===0?11.4:9.4,G=N===0?18.2:17.4,J=11.5+(s+N*5)%4*3.4,O=C[(s+N*2)%C.length];H.position.set(N===0?-4.2:4.8,0,N===0?-.6:.7),H.rotation.z=(N===0?1:-1)*.032;const q=new P(new et(F+.5,2.2,G+.5),Y);q.position.y=1.1,H.add(q);const re=new P(new et(F,J,G),u(O));re.position.y=J*.5+1,re.castShadow=!0,re.receiveShadow=!0,H.add(re);const U=new P(new et(F+1.1,1.1,G+1.1),B);U.position.y=J+1.2,H.add(U);const j=new P(new ze(F*.74,4.2,4),u(N===0?"#2b8a85":"#cf6a4c"));j.position.y=J+3.6,j.rotation.y=Math.PI/4,H.add(j);for(let ie=4.5;ie<J-1.2;ie+=3.6){const Q=new P(new et(F+.25,1.5,G*.72),z);Q.position.y=ie,H.add(Q);const ce=new P(new et(F*.72,1.5,G+.25),z);ce.position.y=ie,H.add(ce)}b.add(H)}if(m&&y.length>0){const N=y[0],H=new P(new et(N.nx!==0?2.8:13.5,.75,N.nz!==0?2.8:13.5),u(D[s%D.length]));if(H.position.set(N.nx*9.8,4.3,N.nz*9.8),H.rotation.x=N.nz*.28,H.rotation.z=-N.nx*.28,b.add(H),s%2===0){const F=N.nx*9.9+(N.nz!==0?6.8:0),G=N.nz*9.9+(N.nx!==0?6.8:0),J=new P(new Ve(.16,.26,6.4,7),Y);J.position.set(F,3.2,G);const O=new P(new Re(.58,10,8),new Pe({color:"#ffea94"}));O.position.set(F,6.65,G),b.add(J,O)}if(s%3===1){const F=new P(new et(3.2,1.2,3.2),u("#8c5330"));F.position.set(N.nx*9.6-(N.nz!==0?6.2:0),.6,N.nz*9.6-(N.nx!==0?6.2:0));const G=new P(h.bushLobe,u("#38b566"));G.scale.setScalar(.42),G.position.set(F.position.x,1.5,F.position.z),b.add(F,G)}}}}function Ko({tileGroup:r,seed:e,biome:t,theme:n,barkMat:i,geos:s,toonMat:o,createSeussEvergreen:a,createSwordFern:c,createMushroom:l,moundHex:h,bushColors:u,rockHex:f,madroneRatio:d=0,extraMoss:g=!1,wildflowerHex:x="#ff6b9d"}){const m=new P(e%2===0?s.moundA:s.moundB,o(h));m.scale.set(1.88,.72,1.88),m.position.set(0,.85,0),m.receiveShadow=!0,r.add(m);for(let _=0;_<4;_++){const b=_/4*Math.PI*2+nt(e+_*3)*.65,w=4.6+nt(e+_*7)*2.6,T=o(u[(e+_)%u.length]),R=new P(s.bushLobe,T),M=1.15+nt(e+_*11)*.45;R.scale.set(M*1.15,M*.92,M*1.1),R.position.set(Math.cos(b)*w,1.8+_%2*.85,Math.sin(b)*w),R.rotation.y=b,R.receiveShadow=!0,r.add(R)}const p=d>0?o("#b84d27"):i,y=[[-4.2,-3.6,1.15],[4.6,-2.4,1],[.2,4.4,1.22]];for(let _=0;_<y.length;_++){const[b,w,T]=y[_],R=d>0&&nt(e+_*19)<d,M=a(R?p:i,n.canopyColors,e+_*17,{isHidingTree:!1,biomeKey:t}),S=(nt(e+_*5)-.5)*2.4,C=(nt(e+_*9)-.5)*2.4;M.scale.setScalar(T*(.9+nt(e+_)*.25)),M.position.set(b+S,.8,w+C),M.rotation.y=e*.7+_*2.1,r.add(M)}const v=new P(s.rockRound,o(f));v.scale.set(.82,.55,.78),v.position.set(Math.sin(e)*6.5,.55,Math.cos(e)*6.5),v.castShadow=!0,r.add(v);for(let _=0;_<(g?3:2);_++){const b=_*2.1+nt(e+_*13)*1.4,w=c(1.25+_%2*.35);w.position.set(Math.cos(b)*7.8,.3,Math.sin(b)*7.8),r.add(w)}if(e%2===0){const _=n.canopyColors[(e+1)%n.canopyColors.length],b=l(_,.95+e%3*.2);b.position.set(-Math.sin(e*1.7)*7.4,.25,Math.cos(e*1.7)*7.4),r.add(b)}else if(e%3===1){const _=xu(x,o("#2d8c46"),s,o,.95);_.position.set(Math.cos(e*2.1)*7.6,.2,Math.sin(e*2.1)*7.6),r.add(_)}}function qx(r,e,t,n,i,s,o,a,c){const l=o.biomeKey==="sanjuan"?"#4a5763":o.biomeKey==="baker"?"#435561":"#7d8a94",h=c(l);for(const[u,f,d,g]of[[-1,0,0,-9.6],[1,0,0,9.6],[0,-1,-9.6,0],[0,1,9.6,0]]){const x=e+u,m=t+f;if(x>=0&&x<s.rows&&m>=0&&m<s.cols){const p=s.grid[x][m];if(p!=="~"&&p!=="#")for(let y=-1;y<=1;y++){const v=new P(a.rockRound,h),_=.24+nt(i+y*7+u*3)*.22;v.scale.set(_*1.3,_*.55,_);const b=u!==0?y*6.2:d+(nt(i+y)-.5)*1.2,w=f!==0?y*6.2:g+(nt(i+y)-.5)*1.2;v.position.set(n.x+b,.24,n.z+w),v.rotation.y=i+y,r.add(v)}}}}function Yx(r,e,t,n){if(e.snowfall)return;const i=e.biomeKey,s={chuckanut:{color:"#fff2a8",count:75,size:.2,speed:1.4,drift:2.2},sanjuan:{color:"#d4f7ff",count:70,size:.18,speed:1.2,drift:2.6},olympic:{color:"#b8ffae",count:95,size:.22,speed:1.1,drift:2},enchantments:{color:"#ffcc3d",count:95,size:.26,speed:2.8,drift:2.8},seattle:{color:"#ffe580",count:65,size:.2,speed:.9,drift:1.8}}[i]||{color:"#fff5b8",count:65,size:.2,speed:1.3,drift:2},o=new us(s.size,0),a=new Pe({color:s.color,transparent:!0,opacity:.72}),c=new _e;r.add(c);const l=t.cols*pe,h=t.rows*pe,u=[];for(let f=0;f<s.count;f++){const d=new P(o,a);d.position.set(Math.random()*l,1.5+Math.random()*14,Math.random()*h),c.add(d),u.push({mesh:d,speed:s.speed*(.65+Math.random()*.7),phase:Math.random()*Math.PI*2,fall:i==="enchantments"})}n.push({type:"ambientMotes",motes:u,maxW:l,maxH:h,drift:s.drift})}let jo=null;function ai(){if(jo)return jo;const r=new Uint8Array([105,105,105,255,165,165,165,255,220,220,220,255,255,255,255,255]),e=new pc(r,4,1,sn);return e.minFilter=Ot,e.magFilter=Ot,e.needsUpdate=!0,jo=e,e}function ye(r,e={}){return new ri({color:r,gradientMap:ai(),...e})}function at(r,e={}){return new ri({color:r,gradientMap:ai(),fog:!1,...e})}function $x(r,e,t=3){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d");i.fillStyle=r,i.fillRect(0,0,128,128),i.strokeStyle=e,i.lineWidth=18;for(let o=-128;o<256;o+=40)i.beginPath(),i.moveTo(o,0),i.lineTo(o+128,128),i.stroke();i.strokeStyle="rgba(30, 18, 10, 0.22)",i.lineWidth=3;for(let o=-128;o<256;o+=40)i.beginPath(),i.moveTo(o+9,0),i.lineTo(o+137,128),i.stroke();const s=new er(n);return s.wrapS=Vt,s.wrapT=Vt,s.repeat.set(1,t),s.colorSpace=Rt,s}function Kx(r,e){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n.fillStyle=r,n.fillRect(0,0,128,128),n.fillStyle=e;const i=[[26,26,12],[84,22,10],[56,60,14],[18,92,11],[100,88,13],[64,112,9]];for(const[o,a,c]of i)n.beginPath(),n.arc(o,a,c,0,Math.PI*2),n.fill();const s=new er(t);return s.wrapS=Vt,s.wrapT=Vt,s.colorSpace=Rt,s}function jx(){const r=document.createElement("canvas");r.width=64,r.height=64;const e=r.getContext("2d");e.fillStyle="#cc3028",e.fillRect(0,0,64,64),e.fillStyle="rgba(30, 14, 14, 0.45)",e.fillRect(0,8,64,10),e.fillRect(0,40,64,10),e.fillRect(8,0,10,64),e.fillRect(40,0,10,64),e.fillStyle="rgba(255, 225, 160, 0.35)",e.fillRect(0,26,64,3),e.fillRect(26,0,3,64);const t=new er(r);return t.wrapS=Vt,t.wrapT=Vt,t.colorSpace=Rt,t}function Zx(r,e){const t=document.createElement("canvas");t.width=256,t.height=256;const n=t.getContext("2d");n.fillStyle=r,n.fillRect(0,0,256,256);for(let s=0;s<160;s++){const o=Math.random()*256,a=Math.random()*256,c=3+Math.random()*8;n.fillStyle=s%2===0?e:"rgba(255,255,255,0.08)",n.beginPath(),n.arc(o,a,c,0,Math.PI*2),n.fill()}const i=new er(t);return i.wrapS=Vt,i.wrapT=Vt,i.repeat.set(22,22),i.colorSpace=Rt,i}function Jx(r,e,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");if(i.fillStyle=r,i.fillRect(0,0,256,256),t==="seattle"){i.strokeStyle="rgba(40, 56, 68, 0.22)",i.lineWidth=3;for(let o=0;o<256;o+=64)i.beginPath(),i.moveTo(0,o),i.lineTo(256,o),i.stroke();i.strokeRect(18,0,220,256),i.fillStyle="rgba(255, 255, 255, 0.14)",i.fillRect(24,16,48,22),i.fillRect(184,144,48,22)}else if(t==="sanjuan"){i.strokeStyle="rgba(110, 76, 38, 0.25)",i.lineWidth=3;for(let o=0;o<256;o+=32)i.beginPath(),i.moveTo(0,o),i.lineTo(256,o),i.stroke();for(let o=0;o<80;o++)i.fillStyle=o%2===0?"rgba(255, 250, 235, 0.42)":"rgba(90, 185, 195, 0.22)",i.beginPath(),i.arc(Math.random()*256,Math.random()*256,1.8+Math.random()*3.5,0,Math.PI*2),i.fill()}else if(t==="rainier"||t==="baker"){i.fillStyle="rgba(255, 255, 255, 0.35)";for(let o=0;o<100;o++)i.beginPath(),i.arc(Math.random()*256,Math.random()*256,2+Math.random()*6,0,Math.PI*2),i.fill()}else{i.fillStyle="rgba(85, 56, 24, 0.16)";for(let o=0;o<120;o++)i.beginPath(),i.ellipse(Math.random()*256,Math.random()*256,3+Math.random()*7,2+Math.random()*4,Math.random()*Math.PI,0,Math.PI*2),i.fill()}i.fillStyle=e;for(let o=0;o<42;o++){const a=o/42*256,c=10+Math.sin(o*1.9)*6+Math.cos(o*3.1)*4,l=10+Math.cos(o*2.3)*6+Math.sin(o*2.9)*4;i.globalAlpha=.24+o%3*.06,i.beginPath(),i.arc(4,a,Math.max(5,c),0,Math.PI*2),i.arc(252,a,Math.max(5,l),0,Math.PI*2),i.fill()}i.globalAlpha=1;const s=new er(n);return s.wrapS=Vt,s.wrapT=Vt,s.colorSpace=Rt,s}let Gs=null,Br=null;function vu(r="./assets/models/henry_sasquatch.glb"){if(Gs)return Promise.resolve(Gs);if(!Br){const e=new fu;Br=new Promise((t,n)=>{e.load(r,i=>{Gs=i,t(i)},void 0,i=>{Br=null,n(i)})})}return Br}function Qx(){const r=new _e,e=new _e;r.add(e);const t=new _e;e.add(t);const n=new _e;e.add(n);const i=ye("#5c341e"),s=ye("#8a5836"),o=ye("#29150b"),a=ye("#d5b597"),c=new Pe({color:"#a8c2a5"}),l=new Pe({color:"#1b120e"}),h=new _e;h.position.set(0,2.35,0),t.add(h);const u=new P(new Bt(.65,1.05,8,12),i);u.castShadow=!0,h.add(u);const f=new _e;f.position.set(0,1.05,.12),h.add(f);const d=new P(new Re(.56,14,12),i);d.castShadow=!0,f.add(d);const g=new P(new et(.64,.2,.28),o);g.position.set(0,.24,.42),f.add(g);const x=new P(new Re(.36,12,10),a);x.scale.set(1.18,.68,.85),x.position.set(0,-.14,.42),f.add(x);const m=new ze(.05,.15,5),p=new P(m,new Pe({color:"#faf3e8"}));p.rotation.x=Math.PI,p.position.set(-.14,-.25,.65);const y=p.clone();y.position.x=.14,f.add(p,y);const v=new Re(.13,10,10),_=new Re(.06,8,8),b=new P(v,c);b.position.set(-.17,.11,.48);const w=new P(_,l);w.position.set(-.17,.11,.59);const T=b.clone();T.position.x=.17;const R=w.clone();R.position.x=.17,f.add(b,w,T,R);function M(G){const J=new _e;J.position.set(G*.74,.58,0);const O=new P(new Bt(.19,.92,6,8),i);O.position.set(G*.08,-.5,0),O.castShadow=!0;const q=new P(new Bt(.17,.88,6,8),s);q.position.set(G*.12,-1.35,.08),q.castShadow=!0;const re=new P(new et(.32,.36,.24),a);return re.position.set(G*.14,-1.92,.16),J.add(O,q,re),J}const S=M(-1),C=M(1);h.add(S,C);function D(G){const J=new _e;J.position.set(G*.34,1.48,0);const O=new P(new Bt(.2,1.15,6,8),i);O.position.set(0,-.68,0);const q=new P(new et(.68,.28,1.48),s);return q.position.set(0,-1.38,.42),J.add(O,q),J}const B=D(-1),Y=D(1);t.add(B,Y);const z=new _e;z.position.set(0,3.05,-.78),e.add(z);const N=new P(new Ci(1.28,16),new Pe({color:"#1b2b14",transparent:!0,opacity:.36}));N.rotation.x=-Math.PI/2,N.position.y=.06,r.add(N);const H={root:r,bodyPivot:e,fallbackGroup:t,glbHolder:n,torso:h,head:f,armL:S,armR:C,legL:B,legR:Y,carryAnchor:z,shadowDisc:N,isGLB:!1,mixer:null,actions:{},activeAction:null,bones:{}};function F(G){if(!G||!G.scene)return;const J=gu(G.scene);J.scale.setScalar(2.55);const O={};J.traverse(Q=>{if(Q.isBone){const ce=Q.name.replace(/^mixamorig:?/i,"");/^Hips$/i.test(ce)?O.hips=Q:/^Spine$/i.test(ce)?O.spine=Q:/^Spine1$/i.test(ce)?O.spine1=Q:/^Spine2$/i.test(ce)?O.spine2=Q:/^Head$/i.test(ce)?O.head=Q:/^LeftArm$/i.test(ce)?O.leftArm=Q:/^LeftForeArm$/i.test(ce)?O.leftForeArm=Q:/^RightArm$/i.test(ce)?O.rightArm=Q:/^RightForeArm$/i.test(ce)?O.rightForeArm=Q:/^LeftUpLeg$/i.test(ce)?O.leftUpLeg=Q:/^LeftLeg$/i.test(ce)?O.leftLeg=Q:/^RightUpLeg$/i.test(ce)?O.rightUpLeg=Q:/^RightLeg$/i.test(ce)&&(O.rightLeg=Q)}if(Q.isMesh){Q.castShadow=!0,Q.receiveShadow=!0,Q.frustumCulled=!1;const ce=Array.isArray(Q.material)?Q.material:[Q.material];for(const Te of ce)Te&&(typeof Te.metalness=="number"&&(Te.metalness=Math.min(Te.metalness,.15)),typeof Te.roughness=="number"&&(Te.roughness=Math.max(Te.roughness,.68)),typeof Te.envMapIntensity=="number"&&(Te.envMapIntensity=.6),Te.needsUpdate=!0)}}),n.add(J),t.visible=!1;const q=new du(J),re=G.animations||[],U=Js.findByName(re,"Walking")||re.find(Q=>/walk/i.test(Q.name))||re[1]||re[0],j=Js.findByName(re,"Running")||re.find(Q=>/run/i.test(Q.name))||re[0],ie={};U&&(ie.walking=q.clipAction(U),ie.walking.setLoop(Oa)),j&&(ie.running=q.clipAction(j),ie.running.setLoop(Oa)),ie.walking?(ie.walking.enabled=!0,ie.walking.setEffectiveWeight(1),ie.walking.play(),ie.walking.time=.25,q.update(0),ie.walking.paused=!0,H.activeAction=ie.walking):ie.running&&(ie.running.enabled=!0,ie.running.setEffectiveWeight(1),ie.running.play(),ie.running.time=.15,q.update(0),ie.running.paused=!0,H.activeAction=ie.running),H.mixer=q,H.actions=ie,H.bones=O,H.isGLB=!0}return Gs?F(Gs):vu().then(F).catch(()=>{}),H}function ev(r=1){const e=new _e,t=new Pe({color:"#5c3a1a",transparent:!0,opacity:.78,depthWrite:!1}),n=new Pe({color:"#ffcf7d",transparent:!0,opacity:.52,depthWrite:!1}),i=new P(new Ci(.76,12),t);i.rotation.x=-Math.PI/2,i.scale.set(.78,1.38,1),e.add(i);const s=new P(new Zt(.73,.9,12),n);s.rotation.x=-Math.PI/2,s.scale.set(.78,1.38,1),e.add(s);for(let o=-2;o<=2;o++){const a=new P(new Ci(.15,8),t);a.rotation.x=-Math.PI/2,a.position.set(o*.22,.01,1.06+(o===0?.12:0)),e.add(a)}return e.rotation.y=r*.12,e.userData={mat:t,rimMat:n},e}function Ki(r,e,t=.18){if(!e)return;if(r.activeAction===e){e.enabled=!0;return}const n=r.activeAction;e.reset(),e.enabled=!0,e.setEffectiveWeight(1),e.play(),n?n.crossFadeTo(e,t,!0):e.fadeIn(t),r.activeAction=e}function lh(r,e){!e||!r.mixer||(Ki(r,e,.05),e.paused=!1,e.time=.25,r.mixer.update(0),e.paused=!0)}function hh(r,e,t){const{isMoving:n,isSprinting:i,isJumping:s,isSliding:o,isDownhillSliding:a=!1,isUphill:c=!1,isHiding:l,stumbleTimer:h,runCycle:u,lateralTilt:f=0,swipeTimer:d=0,swipeSide:g=1,forageAction:x=null}=t;if(r.isGLB&&r.mixer){const y=r.actions.walking||r.actions.running,v=r.actions.running||r.actions.walking,_=r.bones||{};if(x){lh(r,y);const b=x.timer;if(x.type==="blueberry"){const w=Math.sin(b*17);r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,-.35+Math.abs(w)*.12,14*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,.34,14*e),r.bodyPivot.rotation.y=Math.sin(b*6.5)*.18,r.bodyPivot.rotation.z=Ce.lerp(r.bodyPivot.rotation.z,0,12*e),r.bodyPivot.scale.set(1,.94,1),_.spine&&(_.spine.rotation.x+=.28),_.head&&(_.head.rotation.x+=.2+w*.1),_.leftArm&&(_.leftArm.rotation.x-=.85+w*.38),_.rightArm&&(_.rightArm.rotation.x-=.85-w*.38),_.leftForeArm&&(_.leftForeArm.rotation.x-=.72-w*.3),_.rightForeArm&&(_.rightForeArm.rotation.x-=.72+w*.3)}else if(x.type==="apple"){const w=Math.min(1,x.timer/Math.max(.01,x.duration)),T=Math.sin(b*14);if(r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,0,14*e),r.bodyPivot.rotation.x=w>.6&&w<.86?-.14:.1,r.bodyPivot.rotation.y=w>.6&&w<.86?Math.sin(b*24)*.22:Math.sin(b*7)*.08,r.bodyPivot.rotation.z=Math.sin(b*14)*.08,r.bodyPivot.scale.set(1,1,1),w<=.62)_.leftArm&&(_.leftArm.rotation.x-=1.48+T*.62),_.rightArm&&(_.rightArm.rotation.x-=1.48-T*.62),_.leftForeArm&&(_.leftForeArm.rotation.x-=.65-T*.35),_.rightForeArm&&(_.rightForeArm.rotation.x-=.65+T*.35),_.leftUpLeg&&(_.leftUpLeg.rotation.x-=.55-T*.48),_.rightUpLeg&&(_.rightUpLeg.rotation.x-=.55+T*.48),_.leftLeg&&(_.leftLeg.rotation.x+=.68-T*.35),_.rightLeg&&(_.rightLeg.rotation.x+=.68+T*.35);else if(w<=.86){const R=Math.sin(b*28);_.leftArm&&(_.leftArm.rotation.x-=1.85+R*.45),_.rightArm&&(_.rightArm.rotation.x-=1.75-R*.45),_.spine2&&(_.spine2.rotation.z+=R*.16)}else _.leftArm&&(_.leftArm.rotation.z-=.55),_.rightArm&&(_.rightArm.rotation.z+=.55)}return}if(l){r.activeAction&&(r.activeAction.paused=!0),r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,-.55,10*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,.2,10*e),r.bodyPivot.rotation.y=Math.sin(u*.9)*.48,r.bodyPivot.rotation.z=Ce.lerp(r.bodyPivot.rotation.z,0,10*e),r.bodyPivot.scale.set(1,.88,1),r.mixer.update(e);return}if(a){lh(r,y),r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,-.45,14*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,-.24,12*e),r.bodyPivot.rotation.y=Ce.lerp(r.bodyPivot.rotation.y,-f*.65,12*e),r.bodyPivot.rotation.z=Ce.lerp(r.bodyPivot.rotation.z,f*1.45,12*e),r.bodyPivot.scale.set(1,.86,1),_.spine&&(_.spine.rotation.x+=.25),_.leftArm&&(_.leftArm.rotation.z-=.72,_.leftArm.rotation.x-=.45),_.rightArm&&(_.rightArm.rotation.z+=.72,_.rightArm.rotation.x-=.45),_.leftUpLeg&&(_.leftUpLeg.rotation.x-=.42),_.rightUpLeg&&(_.rightUpLeg.rotation.x-=.56),_.leftLeg&&(_.leftLeg.rotation.x+=.62),_.rightLeg&&(_.rightLeg.rotation.x+=.74);return}if(o){Ki(r,v,.12),v&&(v.paused=!1,v.setEffectiveTimeScale(.18)),r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,-1,14*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,-.82,14*e),r.bodyPivot.rotation.y=Ce.lerp(r.bodyPivot.rotation.y,0,14*e),r.bodyPivot.rotation.z=Ce.lerp(r.bodyPivot.rotation.z,f,12*e),r.bodyPivot.scale.set(1,.72,1),r.mixer.update(e);return}if(!n&&!s&&Math.abs(f)<.03)Ki(r,y,.18),y&&(y.setEffectiveTimeScale(0),y.paused=!0),r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,0,10*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,0,10*e),r.bodyPivot.rotation.y=Ce.lerp(r.bodyPivot.rotation.y,0,10*e),r.bodyPivot.rotation.z=Ce.lerp(r.bodyPivot.rotation.z,0,10*e),r.bodyPivot.scale.set(1,1+Math.sin(u*1.2)*.015,1),r.mixer.update(e);else if(s)Ki(r,v,.14),v&&(v.paused=!1,v.setEffectiveTimeScale(.35)),r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,0,12*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,.18,12*e),r.bodyPivot.rotation.y=Ce.lerp(r.bodyPivot.rotation.y,0,12*e),r.bodyPivot.rotation.z=Ce.lerp(r.bodyPivot.rotation.z,f,12*e),r.bodyPivot.scale.set(1,1,1),r.mixer.update(e);else if(i){if(Ki(r,v,.18),v){v.paused=!1;const b=h>0?.75:c?.92:1.38;v.setEffectiveTimeScale(b)}r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,h>0?-.22:c?.28:.16,12*e),r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,0,12*e),r.bodyPivot.rotation.y=Ce.lerp(r.bodyPivot.rotation.y,-f*.45,12*e),r.bodyPivot.rotation.z=h>0?Math.sin(u*4.5)*.2:Ce.lerp(r.bodyPivot.rotation.z,f,12*e),r.bodyPivot.scale.set(1,1,1),r.mixer.update(e)}else{if(Ki(r,y,.18),y){y.paused=!1;const b=h>0?.85:n?c?1.15:1.78:.95;y.setEffectiveTimeScale(b)}r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,h>0?-.22:c?.24:.08,12*e),r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,0,12*e),r.bodyPivot.rotation.y=Ce.lerp(r.bodyPivot.rotation.y,-f*.45,12*e),r.bodyPivot.rotation.z=h>0?Math.sin(u*4.5)*.2:Ce.lerp(r.bodyPivot.rotation.z,f,12*e),r.bodyPivot.scale.set(1,1,1),r.mixer.update(e)}if(d>0){const b=Math.sin(Math.min(1,d/.36)*Math.PI),w=g>=0?_.rightArm:_.leftArm,T=g>=0?_.rightForeArm:_.leftForeArm;w&&(w.rotation.x-=b*1.15,w.rotation.z+=g*b*.55),T&&(T.rotation.x-=b*.72),_.spine2&&(_.spine2.rotation.y+=g*b*.42)}return}if(x){r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,x.type==="blueberry"?-.45:0,12*e),r.bodyPivot.rotation.x=x.type==="blueberry"?.45:.1;const y=Math.sin(x.timer*15);r.armL.rotation.x=-1.2+y*.55,r.armR.rotation.x=-1.2-y*.55;return}if(l){r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,-.55,10*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,.25,10*e),r.torso.rotation.y=Math.sin(u*.9)*.45;return}if(a){r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,-.55,12*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,-.32,12*e),r.bodyPivot.rotation.z=f*1.3,r.armL.rotation.z=-.65,r.armR.rotation.z=.65;return}if(o){r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,-1.15,14*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,-1.1,14*e);return}const m=i?1.4:n?1.15:.2,p=Math.sin(u)*m;r.bodyPivot.position.y=Ce.lerp(r.bodyPivot.position.y,n?Math.abs(Math.sin(u))*.44:0,12*e),r.bodyPivot.rotation.x=Ce.lerp(r.bodyPivot.rotation.x,n?c?.3:.2:.04,12*e),r.bodyPivot.rotation.z=Ce.lerp(r.bodyPivot.rotation.z,f,12*e),r.legL.rotation.x=p,r.legR.rotation.x=-p,r.armL.rotation.x=-p*1.05-(d>0&&g<0?1.1:0),r.armR.rotation.x=p*1.05-(d>0&&g>=0?1.1:0)}function tv(r=25,e=.56){const t=new _e,n=Sn("sasquatch_hunter")?wn("sasquatch_hunter",3.8):null;if(n){const he=new _e;he.add(n.group),t.add(he);const fe=new _e,Fe=new _e,de=new _e;de.position.set(0,1.92,.18),he.add(de);const I=new _e;I.position.set(0,.2,.72);const E=new P(new Re(.18,8,8),new Pe({color:"#fff3a8"})),$=new P(new Zt(.48,.74,18),new Pe({color:"#ffe14d",side:ft,transparent:!0,opacity:.9}));$.position.set(0,.45,0),$.visible=!1,I.add(E,$),de.add(I);const te=new _e;te.position.set(0,4.1,0),te.visible=!1;for(let qe=0;qe<4;qe++){const ae=qe/4*Math.PI*2,Ee=new P(new us(.18,0),new Pe({color:"#ffd93d"}));Ee.position.set(Math.cos(ae)*.65,0,Math.sin(ae)*.65),te.add(Ee)}he.add(te);const oe=new qa;oe.moveTo(0,0);for(let qe=0;qe<=18;qe++){const ae=-e+qe/18*(e*2);oe.lineTo(Math.sin(ae)*r,Math.cos(ae)*r)}oe.closePath();const ne=new Jr(oe);ne.rotateX(Math.PI/2);const Ie=new Pe({color:"#ffe066",transparent:!0,opacity:.25,side:ft,depthWrite:!1}),me=new P(ne,Ie);me.position.y=.18,t.add(me);const Me=new P(new ze(.32,.85,6),new Pe({color:"#ff3b3b"}));return Me.rotation.x=Math.PI,Me.position.set(0,4.4,0),Me.visible=!1,t.add(Me),{root:t,body:he,legL:fe,legR:Fe,armsPivot:de,cameraGroup:I,cameraGlow:$,flashBulb:E,stunGroup:te,visionCone:me,visionMat:Ie,alertBeacon:Me,mixer:n.mixer}}const i=new ri({map:jx(),gradientMap:ai()}),s=ye("#c5a365"),o=ye("#5e6b47"),a=ye("#f2c29b"),c=ye("#d9c27e"),l=ye("#4d321f"),h=ye("#6e4426"),u=ye("#323740"),f=ye("#73d4ff",{emissive:"#1e6e94",emissiveIntensity:.45}),d=new Pe({color:"#fff3a8"}),g=new _e;t.add(g);const x=new P(new Bt(.17,.72,6,8),o);x.position.set(-.24,.62,0),x.castShadow=!0;const m=new P(new et(.28,.22,.44),l);m.position.set(0,-.45,.08),x.add(m);const p=new P(new Bt(.17,.72,6,8),o);p.position.set(.24,.62,0),p.castShadow=!0;const y=new P(new et(.28,.22,.44),l);y.position.set(0,-.45,.08),p.add(y),g.add(x,p);const v=new P(new Ve(.45,.38,1.12,10),i);v.position.set(0,1.56,0),v.castShadow=!0,g.add(v);const _=new P(new Ve(.49,.42,.96,10),s);_.position.set(0,1.56,-.02),g.add(_);const b=new P(new et(.68,.8,.36),ye("#7a6a42"));b.position.set(0,1.62,-.46),b.castShadow=!0,g.add(b);const w=new _e;w.position.set(0,2.45,.04),g.add(w);const T=new P(new Re(.36,12,10),a);T.castShadow=!0,w.add(T);const R=new P(new Re(.26,10,8),h);R.scale.set(1.05,.85,.85),R.position.set(0,-.18,.22),w.add(R);const M=new Re(.08,8,8),S=new P(M,new Pe({color:"#ffffff"}));S.position.set(-.13,.05,.31);const C=S.clone();C.position.x=.13;const D=new Re(.04,6,6),B=new P(D,new Pe({color:"#111"}));B.position.set(-.13,.05,.37);const Y=B.clone();Y.position.x=.13,w.add(S,C,B,Y);const z=new _e;z.position.set(0,.26,0),z.rotation.z=.12;const N=new P(new Re(.42,12,8,0,Math.PI*2,0,Math.PI*.55),c),H=new P(new Ve(.56,.62,.08,14),c);H.position.y=.02;const F=new P(new Ve(.42,.43,.1,12),ye("#b84434"));F.position.y=.09,z.add(N,H,F),w.add(z);const G=new _e;G.position.set(0,1.92,.18),g.add(G);const J=new P(new Bt(.13,.68,6,8),i);J.position.set(-.46,-.15,.35),J.rotation.x=Math.PI*.42;const O=new P(new Bt(.13,.68,6,8),i);O.position.set(.46,-.15,.35),O.rotation.x=Math.PI*.42,G.add(J,O);const q=new _e;q.position.set(0,-.05,.68);const re=new P(new et(.72,.48,.42),u),U=new P(new Ve(.19,.22,.42,12),ye("#1c2026"));U.rotation.x=Math.PI/2,U.position.z=.32;const j=new P(new Ci(.16,12),f);j.position.z=.54;const ie=new P(new Ve(.05,.05,.35,6),ye("#9aa4b2"));ie.position.set(.18,.36,0);const Q=new P(new Re(.22,10,10),d);Q.position.set(.18,.58,0),q.add(re,U,j,ie,Q),G.add(q);const ce=new P(new Zt(.45,.68,18),new Pe({color:"#ffe14d",side:ft,transparent:!0,opacity:.9}));ce.position.set(0,.42,0),ce.visible=!1,q.add(ce);const Te=new _e;Te.position.set(0,3.2,0),Te.visible=!1;for(let he=0;he<4;he++){const fe=he/4*Math.PI*2,Fe=new P(new us(.18,0),new Pe({color:"#ffd93d"}));Fe.position.set(Math.cos(fe)*.65,0,Math.sin(fe)*.65),Te.add(Fe)}g.add(Te);const Be=r,Je=new qa;Je.moveTo(0,0);const Qe=18;for(let he=0;he<=Qe;he++){const fe=-e+he/Qe*(e*2);Je.lineTo(Math.sin(fe)*Be,Math.cos(fe)*Be)}Je.closePath();const _t=new Jr(Je);_t.rotateX(Math.PI/2);const V=new Pe({color:"#ffe066",transparent:!0,opacity:.25,side:ft,depthWrite:!1}),wt=new P(_t,V);wt.position.y=.18,t.add(wt);const ue=new P(new ze(.32,.85,6),new Pe({color:"#ff3b3b"}));return ue.rotation.x=Math.PI,ue.position.set(0,4.1,0),ue.visible=!1,t.add(ue),{root:t,body:g,legL:x,legR:p,armsPivot:G,cameraGroup:q,cameraGlow:ce,flashBulb:Q,stunGroup:Te,visionCone:wt,visionMat:V,alertBeacon:ue}}function nv(){const r=new _e,e=Sn("escape_jeep")?wn("escape_jeep",4.4):null;if(e){e.group.rotation.y=Math.PI/2,r.add(e.group);const b=new _e;b.position.set(0,4.4,.5),r.add(b);const w=new P(new Ve(.4,2.5,16,12,1,!0),new Pe({color:"#ff3b3b",transparent:!0,opacity:.28,side:ft}));return w.position.y=8,w.visible=!1,r.add(w),{group:r,radarPivot:b,dangerBeacon:w}}const t=ye("#28a7ad"),n=ye("#b8743b"),i=ye("#f2e5c6"),s=ye("#9ce6ff"),o=ye("#28282b"),a=ye("#e6d2a2"),c=new P(new et(3.4,1.35,5.4),t);c.position.set(0,1.25,0),c.castShadow=!0,r.add(c);const l=new P(new et(3.52,.72,3.8),n);l.position.set(0,1.18,-.15),r.add(l);const h=new P(new et(3.05,1.3,3.3),i);h.position.set(0,2.52,-.45),h.castShadow=!0,r.add(h);const u=new P(new et(2.75,.9,3.4),s);u.position.set(0,2.5,-.45),r.add(u);const f=new P(new et(3.15,.85,2.75),s);f.position.set(0,2.5,-.45),r.add(f);const d=new P(new et(2.1,.55,1.5),ye("#c45b43"));d.position.set(0,3.42,-.95),r.add(d);const g=new _e;g.position.set(0,3.35,.55);const x=new P(new Ve(.1,.14,.9,8),ye("#7d8791"));x.position.y=.45;const m=new P(new Re(.75,12,8,0,Math.PI*2,0,Math.PI*.45),ye("#dce3ea",{side:ft}));m.rotation.x=Math.PI*.75,m.position.set(0,1.05,.15);const p=new P(new Re(.13,8,8),new Pe({color:"#ff4242"}));p.position.set(0,1.28,.42),g.add(x,m,p),r.add(g);const y=new Ve(.68,.68,.52,14);y.rotateZ(Math.PI/2);const v=new Ve(.32,.32,.56,10);v.rotateZ(Math.PI/2);for(const[b,w,T]of[[-1.78,.7,1.65],[1.78,.7,1.65],[-1.78,.7,-1.65],[1.78,.7,-1.65]]){const R=new P(y,o);R.position.set(b,w,T),R.castShadow=!0;const M=new P(v,a);M.position.set(b,w,T),r.add(R,M)}const _=new P(new Ve(.25,2.4,14,14,1,!0),new Pe({color:"#ff3b3b",transparent:!0,opacity:.24,side:ft,depthWrite:!1}));return _.position.y=7,_.visible=!1,r.add(_),{group:r,radarPivot:g,dangerBeacon:_}}function uh(r,e=!1){const t=new _e,n=e?1.56:.92;t.scale.setScalar(n);const i=ye(r.color),s=ye(r.accent),o=new Pe({color:"#ffffff"}),a=new Pe({color:"#1a120f"}),c=r.shape||"owl";if(c==="butterfly"){const m=new P(new Bt(.18,.95,6,8),s);m.position.y=1.05,m.rotation.x=.2;const p=new P(new Re(.22,8,8),s);p.position.set(0,1.55,.14);const y=new et(.95,.85,.08),v=ye("#ffda47"),_=new _e;_.position.set(-.1,1.15,0);const b=new P(y,i);b.position.set(-.52,.15,0);const w=new P(new Re(.22,6,6),v);w.position.set(-.56,.25,.05),_.add(b,w);const T=new _e;T.position.set(.1,1.15,0);const R=new P(y,i);R.position.set(.52,.15,0);const M=new P(new Re(.22,6,6),v);return M.position.set(.56,.25,.05),T.add(R,M),t.add(m,p,_,T),t.userData={wingL:_,wingR:T},t}if(c==="turtle"){const m=new P(new Re(.82,12,8,0,Math.PI*2,0,Math.PI*.56),i);m.scale.set(1.05,.82,1.2),m.position.y=.42,m.castShadow=!0;const p=new P(new hi(.76,.14,6,14),s);p.rotation.x=Math.PI/2,p.position.y=.42;const y=new P(new Re(.32,10,8),ye("#5c8244"));y.position.set(0,.68,.92);const v=new P(new Re(.09,6,6),o);v.position.set(-.14,.78,1.12);const _=v.clone();return _.position.x=.14,t.add(m,p,y,v,_),t}if(c==="frog"){const m=new P(new Re(.68,12,8),i);m.scale.set(1.12,.75,1.05),m.position.y=.52,m.castShadow=!0;const p=new P(new Re(.5,10,8),s);p.position.set(0,.42,.25);const y=new P(new Re(.22,8,8),o);y.position.set(-.26,.98,.38);const v=new P(new Re(.11,6,6),a);v.position.set(-.26,1,.55);const _=y.clone();_.position.x=.26;const b=v.clone();return b.position.x=.26,t.add(m,p,y,v,_,b),t}const l=new P(new Re(.66,12,10),i);l.scale.set(1,.94,1.08),l.position.y=.65,l.castShadow=!0,t.add(l);const h=new P(new Re(.47,10,8),s);h.position.set(0,.56,.32),t.add(h);const u=new P(new Re(.5,12,10),i);u.position.set(0,1.3,.16),u.castShadow=!0,t.add(u);const f=new P(new Re(.15,8,8),o);f.position.set(-.19,1.38,.54);const d=f.clone();d.position.x=.19;const g=new P(new Re(.08,8,8),a);g.position.set(-.19,1.38,.65);const x=g.clone();if(x.position.x=.19,t.add(f,d,g,x),c==="owl"||c==="seabird"||c==="puffin"||c==="lark"||c==="ptarmigan"||c==="plover"){const m=c==="puffin"?"#ff6f1a":"#ffaa2b",p=new P(new ze(c==="puffin"?.22:.12,c==="puffin"?.42:.28,4),ye(m));p.rotation.x=Math.PI/2,p.position.set(0,1.24,.66);const y=c==="puffin"?"#ffd94a":c==="lark"?"#ffdf4d":r.accent,v=new P(new ze(.13,.36,5),ye(y));v.position.set(-.34,1.74,.1),v.rotation.z=.42;const _=v.clone();_.position.x=.34,_.rotation.z=-.42;const b=new P(new Re(.32,8,6),i);b.scale.set(.45,.9,.7),b.position.set(-.66,.72,.02);const w=b.clone();if(w.position.x=.66,t.add(p,v,_,b,w),c==="plover"){const T=new P(new hi(.42,.08,6,14),s);T.rotation.x=Math.PI/2,T.position.set(0,.98,.12),t.add(T)}}else if(c==="rabbit"){const m=new Bt(.12,.54,4,6),p=new P(m,i);p.position.set(-.22,1.92,.08),p.rotation.z=.18;const y=p.clone();y.position.x=.22,y.rotation.z=-.18;const v=new P(new Re(.24,8,8),s);v.position.set(0,.56,-.68),t.add(p,y,v)}else if(c==="fox"||c==="wolf"||c==="fisher"){const m=new ze(.18,.52,5),p=new P(m,i);p.position.set(-.28,1.84,.1),p.rotation.z=.18;const y=p.clone();y.position.x=.28,y.rotation.z=-.18;const v=new P(new ze(.18,.44,6),s);v.rotation.x=Math.PI/2,v.position.set(0,1.22,.66);const _=new P(new Bt(.24,c==="fisher"?.95:.72,6,8),i);_.position.set(0,.78,-.8),_.rotation.x=-.75;const b=new P(new Re(.24,8,8),s);b.position.set(0,1.12,-1.12),t.add(p,y,v,_,b)}else if(c==="otter"){const m=new Re(.14,8,8),p=new P(m,i);p.position.set(-.34,1.56,.1);const y=p.clone();y.position.x=.34;const v=new P(new Re(.2,8,8),s);v.position.set(-.16,1.18,.52);const _=v.clone();_.position.x=.16;const b=new P(new et(.42,.18,.95),i);b.position.set(0,.42,-.86),b.rotation.x=.25,t.add(p,y,v,_,b)}else if(c==="wolverine"){const m=new Re(.18,8,8),p=new P(m,i);p.position.set(-.32,1.68,.1);const y=p.clone();y.position.x=.32;const v=new Bt(.18,.82,6,8),_=new P(v,s);_.rotation.x=Math.PI/2,_.position.set(-.56,.68,-.04);const b=_.clone();b.position.x=.56;const w=new P(new Re(.22,8,8),s);w.position.set(0,1.2,.56);const T=new P(new Bt(.22,.52,6,8),i);T.position.set(0,.58,-.78),T.rotation.x=-.35,t.add(p,y,_,b,w,T)}else if(c==="caribou"){const m=new P(new Re(.48,10,8),s);m.position.set(0,.92,.34);const p=ye("#f2e6cf");for(const y of[-1,1]){const v=new P(new Ve(.06,.09,.88,6),p);v.position.set(y*.26,2.02,.05),v.rotation.z=y*-.35,v.rotation.x=-.18;const _=new P(new Ve(.04,.06,.48,6),p);_.position.set(y*.36,2.25,.24),_.rotation.x=.55,t.add(v,_)}t.add(m)}else if(c==="squirrel"){const m=new ze(.12,.36,5),p=new P(m,i);p.position.set(-.22,1.82,.08);const y=p.clone();y.position.x=.22;const v=new Ri([new L(0,.45,-.58),new L(0,1.05,-1.05),new L(0,1.75,-.82),new L(0,2.05,-.38)]),_=new P(new di(v,12,.28,8,!1),i),b=new P(new Re(.3,8,8),s);b.position.set(0,2.05,-.36),t.add(p,y,_,b)}else if(c==="lynx"){const m=new P(new ze(.18,.5,5),i);m.position.set(-.3,1.82,.1);const p=new P(new ze(.07,.26,4),s);p.position.set(-.3,2.12,.1);const y=m.clone();y.position.x=.3;const v=p.clone();v.position.x=.3;const _=new P(new ze(.15,.34,4),i);_.rotation.z=1.1,_.position.set(-.48,1.22,.25);const b=_.clone();b.rotation.z=-1.1,b.position.x=.48,t.add(m,p,y,v,_,b)}else{const m=new Re(.21,8,8),p=new P(m,i);p.position.set(-.36,1.72,.1);const y=p.clone();y.position.x=.36;const v=new P(new Re(.24,8,8),s);v.position.set(0,1.2,.58),t.add(p,y,v)}return t}function dh(r,e,t,n={}){const{isHidingTree:i=!1,biomeKey:s="chuckanut"}=n,o=new _e,a=i?.5:Math.sin(t*12.7)*1.45,c=i?.35:Math.cos(t*9.3)*1.45,l=i?10.6:10.5+t%5*1.9,h=new Ri([new L(0,0,0),new L(a*.45,l*.34,c*.35),new L(-a*.35,l*.68,-c*.25),new L(a*.32,l,c*.24)]),u=i?1.15:.62+t%3*.16,f=new di(h,12,u,8,!1),d=new P(f,r);d.castShadow=!0,d.receiveShadow=!0,o.add(d);const g=i?"#26d99a":e[Math.floor(t)%e.length],x=ye(g);if(i||t%4!==0){const p=i?3:3+t%2;for(let _=0;_<p;_++){const b=.46+_/p*.56,w=h.getPoint(Math.min(1,b)),T=(i?3.5:3.2)*(1-_*.22),R=3.6-_*.45,M=new P(new ze(T,R,9),x);if(M.position.set(w.x,w.y+.5,w.z),M.rotation.z=Math.sin(t+_)*.08,M.castShadow=!0,o.add(M),s==="rainier"||s==="baker"){const S=new P(new ze(T*.72,R*.48,9),ye("#eef8ff"));S.position.set(w.x,w.y+R*.28+.5,w.z),o.add(S)}else if(s==="olympic"&&_===0&&!i){const S=new P(new ze(.45,2.2,6),ye("#7ee081"));S.rotation.x=Math.PI,S.position.set(w.x+1.6,w.y-1.2,w.z),o.add(S)}}const y=h.getPoint(1),v=new P(new Re(.58,8,8),x);v.position.set(y.x+.12,y.y+1.42,y.z),o.add(v)}else{const p=h.getPoint(1);for(const[y,v,_,b]of[[0,.5,0,2.9],[1.7,-.3,.8,1.9],[-1.6,-.2,-.8,2],[.4,1.5,-1,1.7]]){const w=new P(new jt(b,1),x);w.position.set(p.x+y,p.y+v,p.z+_),w.castShadow=!0,o.add(w)}}if(i){const p=new P(new Zt(2.1,2.65,24),new Pe({color:"#4effb8",transparent:!0,opacity:.75,side:ft}));p.rotation.x=-Math.PI/2,p.position.y=.16,o.add(p),o.userData.hideRing=p}return o}function Ws(r=1){const e=new _e,t=ye("#38b54a"),n=new ze(.28,1.75,5);for(let i=0;i<6;i++){const s=i/6*Math.PI*2,o=new P(n,t);o.rotation.z=-Math.PI*.34,o.rotation.y=s,o.position.set(Math.cos(s)*.45,.45,Math.sin(s)*.45),e.add(o)}return e.scale.setScalar(r),e}function yu(r,e=1){const t=new _e,n=new P(new Ve(.28,.45,1.3,8),ye("#f7eed8"));n.position.y=.65;const i=new ri({map:Kx(r,"#fff6dc"),gradientMap:ai()}),s=new P(new Re(1.1,12,8,0,Math.PI*2,0,Math.PI*.58),i);return s.position.y=1.15,s.castShadow=!0,t.add(n,s),t.scale.setScalar(e),t}function Zo(r="raspberry",e=null){const t=new _e;if(r==="blueberry"){const d=Sn("pnw_blueberry_bush")?wn("pnw_blueberry_bush",3.2):null,g=Sn("pnw_blueberry_bush_picked")?wn("pnw_blueberry_bush_picked",3.2):null,x=new P(new Zt(2.6,3.15,24),new Pe({color:"#619bff",transparent:!0,opacity:.72,side:ft}));if(x.rotation.x=-Math.PI/2,x.position.y=.14,d){const w=d.group;let T;if(g)T=g.group;else{T=new _e;const R=ye("#1c6e58"),M=new P(new tn(1.45,1),R);M.scale.set(1.15,.88,1.15),M.position.y=1.15,M.castShadow=!0,T.add(M)}return T.visible=!1,t.add(w,T,x),t.userData={fullModel:w,pickedModel:T,progressRing:x},t}const m=ye("#1c6e58"),p=new P(new tn(1.55,1),m);p.scale.set(1.15,.92,1.15),p.position.y=1.2,p.castShadow=!0;const y=new P(new tn(1.05,1),ye("#248c6f"));y.position.set(.65,1.65,-.35);const v=new P(new tn(.95,1),ye("#248c6f"));v.position.set(-.62,1.5,.42),t.add(p,y,v);const _=new _e,b=ye("#3874ff",{emissive:"#1438a8",emissiveIntensity:.48});for(let w=0;w<8;w++){const T=w/8*Math.PI*2,R=new P(new Re(.3,8,8),b);R.position.set(Math.cos(T)*1.15,1.35+w%3*.36,Math.sin(T)*1.15),_.add(R)}return t.add(_,x),t.userData={berriesGroup:_,progressRing:x},t}if(r==="apple"){const d=Sn("pnw_apple_tree")?wn("pnw_apple_tree",9.8):null,g=Sn("pnw_apple_tree_picked")?wn("pnw_apple_tree_picked",9.8):null,x=new P(new Zt(2.8,3.55,24),new Pe({color:"#ff5252",transparent:!0,opacity:.78,side:ft}));if(x.rotation.x=-Math.PI/2,x.position.y=.14,d){const R=new _e,M=d.group;let S;if(g)S=g.group;else{S=new _e;const C=e||ye("#7a4526"),D=new P(new Ve(.45,.75,6.8,8),C);D.position.y=3.4;const B=new P(new jt(2.7,1),ye("#34ba58"));B.position.y=7.4,S.add(D,B)}return S.visible=!1,R.add(M,S),t.add(R,x),t.userData={canopyGroup:R,fullModel:M,pickedModel:S,progressRing:x},t}const m=e||ye("#7a4526"),p=new Ri([new L(0,0,0),new L(.45,2.8,.2),new L(-.3,5.2,-.15),new L(.15,7.2,0)]),y=new P(new di(p,10,.72,8,!1),m);y.castShadow=!0,t.add(y);const v=new _e;v.position.set(.15,7.5,0);const _=ye("#34ba58");for(const[R,M,S,C]of[[0,.4,0,2.75],[1.7,-.35,.85,1.85],[-1.6,-.25,-.8,1.9],[.35,1.5,-.95,1.65]]){const D=new P(new jt(C,1),_);D.position.set(R,M,S),D.castShadow=!0,v.add(D)}const b=new _e,w=ye("#ff2b3a",{emissive:"#a80f1c",emissiveIntensity:.42}),T=ye("#3ed96d");for(let R=0;R<6;R++){const M=R/6*Math.PI*2,S=new P(new Re(.42,10,8),w);S.position.set(Math.cos(M)*2.1,-.4+R%2*.9,Math.sin(M)*2.1);const C=new P(new ze(.14,.25,4),T);C.position.y=.42,S.add(C),b.add(S)}return v.add(b),t.add(v,x),t.userData={canopyGroup:v,applesGroup:b,progressRing:x},t}const n=new _e,i=Sn("pnw_raspberry_bramble")?wn("pnw_raspberry_bramble",1.4):null,s=Sn("pnw_raspberry_bramble_picked")?wn("pnw_raspberry_bramble_picked",1.1):null;let o;if(s)o=s.group;else{o=new _e;const d=ye("#4a6e32"),g=ye("#38d664"),x=new P(new Ve(.06,.09,.72,6),d);x.position.y=.36,x.rotation.z=.18,o.add(x);for(let m=0;m<4;m++){const p=m/4*Math.PI*2,y=new P(new ze(.22,.45,4),g);y.position.set(Math.cos(p)*.22,.62,Math.sin(p)*.22),y.rotation.z=Math.cos(p)*1.15,y.rotation.x=-Math.sin(p)*1.15,o.add(y)}}if(o.visible=!1,i)return i.group.position.y=-.65,n.add(i.group),t.add(n,o),t.userData={fullModel:n,pickedModel:o,berriesGroup:n},t;const a=ye("#ff2b7a",{emissive:"#b81150",emissiveIntensity:.44}),c=new P(new Re(.42,10,8),a),l=new P(new Re(.28,8,6),a);l.position.set(.24,.18,.12);const h=l.clone();h.position.set(-.24,.16,-.1);const u=l.clone();u.position.set(.02,-.16,.24);const f=new P(new ze(.28,.38,4),ye("#38d664"));return f.position.y=.56,f.rotation.x=.22,n.add(c,l,h,u,f),t.add(n,o),t.userData={fullModel:n,pickedModel:o,berriesGroup:n},t}function iv(r=1){const e=new _e,t=Sn("seattle_pedestrian")?wn("seattle_pedestrian",3):null;if(t)return e.add(t.group),e.userData={mixer:t.mixer},e;const n=["#ffbe2e","#22b8cf","#ff6b6b","#51cf66","#9b5de5","#ff922b"],i=ye(n[r%n.length]),s=ye("#2f3a4a"),o=ye("#f2c29b"),a=ye(n[(r+3)%n.length]),c=new P(new Bt(.14,.62,5,6),s);c.position.set(-.18,.52,0);const l=c.clone();l.position.x=.18;const h=new P(new ze(.48,1.35,9),i);h.position.set(0,1.45,0),h.castShadow=!0;const u=new P(new Re(.28,10,8),o);u.position.set(0,2.3,0);const f=new P(new Re(.3,8,6,0,Math.PI*2,0,Math.PI*.55),a);f.position.set(0,2.38,-.02);const d=new P(new Ve(.11,.08,.24,8),ye("#ffffff"));d.position.set(.42,1.55,.34);const g=new P(new Ve(.115,.105,.1,8),ye("#96633b"));return g.position.set(.42,1.54,.34),e.add(c,l,h,u,f,d,g),e.userData={legL:c,legR:l},e}function sv(r,e,t,n="chuckanut",i={},s=1,o=1){const a=new _e;t&&(a.rotation.y=Math.PI/2);const c=n==="rainier"||n==="baker",l=n==="seattle",h=n==="sanjuan",u=n==="enchantments",d=ye(c?"#87c5e8":h?"#485661":u?"#9faab2":l?"#9e4738":"#9c6e46"),g=i.canopyColors&&i.canopyColors[0]||(c?"#dff6ff":"#35a858"),x=ye(g),m=ye(c?"#eff9ff":u?"#e8b93c":h?"#4c7a52":"#58bf4b"),p=h?ye("#9ba1a6"):l?ye("#247885"):e,y=pe*.56;if(r==="L"){const v=new Ri([new L(-y,.92,.25),new L(-pe*.22,.72,-.18),new L(pe*.22,.76,.2),new L(y,.88,-.22)]),_=new P(new di(v,14,.72,10,!1),p);_.castShadow=!0,_.receiveShadow=!0,a.add(_);for(const b of[-1,1]){const w=new P(new tn(b<0?1.85:1.55,1),c?m:b<0?p:d);if(w.scale.set(1.25,.88,1.35),w.position.set(b*(y-.5),.75,0),w.castShadow=!0,a.add(w),!l&&!c){const T=Ws(.82);T.position.set(b*(y-1.5),.1,b*.9),a.add(T)}}for(let b=-5.2;b<=5.2;b+=2.6){const w=new P(new Re(.56,8,6),m);w.scale.set(1.35,.42,.95),w.position.set(b,1.34,Math.sin(b)*.16),a.add(w)}if(!c&&!l&&!h)for(const b of[-2.8,1.9,4.1]){const w=yu("#f2a538",.48);w.position.set(b,1.38,.12),a.add(w)}}else if(r==="V"){const v=new Ri([new L(-y-.6,0,.3),new L(-y+1.4,2.35,.1),new L(-pe*.18,3.05,-.18),new L(pe*.18,3.02,.18),new L(y-1.4,2.35,-.1),new L(y+.6,0,-.3)]),_=new P(new di(v,20,.52,9,!1),p);_.castShadow=!0,a.add(_);for(const w of[-1,1]){const T=new P(new ze(1.5,2.4,7),c?m:p);T.position.set(w*(y-.1),1.15,0),T.rotation.z=w*.25,T.castShadow=!0,a.add(T)}const b=ye(c?"#8be0ff":l?"#ffdf5d":u?"#f7c948":"#ff6996",{emissive:l?"#e69f00":"#7a1f40",emissiveIntensity:l?.5:.18});for(let w=-3;w<=3;w++){const T=w*2.25,R=3.15-Math.abs(w)*.16,M=new P(new jt(.95,1),x);M.scale.set(1.2,.72,1.05),M.position.set(T,R+.35,(w%2===0?1:-1)*.35),M.castShadow=!0,a.add(M);const S=new P(new Re(.32,8,8),b);S.position.set(T,R-.45,0),a.add(S)}}else if(r==="B"){const v=new P(new tn(1.85,1),d);v.scale.set(1.15,1.2,1.05),v.position.set(0,1.4,0),v.castShadow=!0,v.receiveShadow=!0,a.add(v);const _=new P(new tn(2.35,1),d);_.scale.set(1.55,1.15,1.25),_.position.set(o*3.1,1.55,.1),_.castShadow=!0,a.add(_);const b=new P(new tn(2.8,1),d);b.scale.set(1.3,1.45,1.35),b.position.set(o*5.6,2.05,-.15),b.castShadow=!0,a.add(b);const w=new P(new Re(1.55,10,8,0,Math.PI*2,0,Math.PI*.52),m);if(w.position.set(o*.6,2.05,0),w.scale.set(1.5,.72,1.05),a.add(w),!c&&!l){const T=Ws(.88);T.position.set(o*2.2,.1,1.3),a.add(T)}}else if(r==="M"){const v=c?"#d4f1ff":h?"#2c6b66":l?"#3f5d75":"#6b4423",_=c?"#f2fbff":h?"#4d8a5e":l?"#5a7f9c":"#8c5d32",b=ye(v),w=ye(_),T=new P(new Ve(2.45,2.65,.16,16),b);T.position.set(0,.1,0),T.scale.set(1.05,1,1.15),a.add(T);const R=new P(new Ve(2.4,2.8,.18,14),b);R.position.set(o*3.4,.11,.2),R.scale.set(1.45,1,1.25),a.add(R);const M=new P(new Re(.34,8,8),w);M.position.set(-.65,.24,.45);const S=new P(new Re(.24,8,8),w);if(S.position.set(.85,.2,-.5),a.add(M,S),!l){const C=c?new P(new tn(1.1,1),w):Ws(.9);C.position.set(o*4.4,c?.45:.08,-.9),a.add(C)}}return a}function rv(r,e,t,n){const i=t.cols*pe/2-pe/2,s=t.rows*pe/2-pe/2,o=i,a=s,c=e.biomeKey,l=new _e;l.position.set(o,0,a),r.add(l);const h=new Pe({color:"#ffffff",fog:!1,transparent:!0,opacity:.92});for(let x=0;x<12;x++){const m=x/12*Math.PI*2,p=285+x%3*35,y=new _e;y.position.set(Math.cos(m)*p,56+x%3*11,Math.sin(m)*p),y.rotation.y=-m;for(const[v,_,b]of[[0,0,11],[-10,-2,8],[11,-2,8.5]]){const w=new P(new jt(b,1),h);w.position.set(v,_,0),y.add(w)}l.add(y)}function u(x,m,p,y,v,_,b=!0){const w=at(v),T=at(_);for(let R=0;R<x;R++){const M=R/x*Math.PI*2+R%2*.08,S=m+R%3*18,C=p+R*37%100/100*(y-p),D=C*.72,B=new _e;B.position.set(Math.cos(M)*S,-2,Math.sin(M)*S),B.rotation.y=M;const Y=new P(new ze(D,C,7),w);if(Y.position.y=C*.5,Y.rotation.z=Math.sin(R*1.9)*.07,B.add(Y),b){const z=new P(new ze(D*.45,C*.46,7),T);z.position.y=C*.78,z.rotation.z=Y.rotation.z,B.add(z)}l.add(B)}}function f(x,m,p){const y=new _e,v=new P(new et(10,4,24),at("#ffffff"));v.position.y=2;const _=new P(new et(10.4,1.4,24.4),at("#1c8c58"));_.position.y=2.6;const b=new P(new et(7.2,4.5,16),at("#f7f2dc"));b.position.y=5.6;const w=new P(new Ve(1.1,1.3,4.5,8),at("#22a367"));w.position.set(0,9.2,-2),y.add(v,_,b,w),l.add(y),n.push({type:"ferry",mesh:y,orbitRadius:x,angle:m,speed:p})}if(c==="chuckanut"){const x=new P(new Zt(130,560,48),new Pe({color:"#249ed6",fog:!1,side:ft}));x.rotation.x=-Math.PI/2,x.position.y=-1.2,l.add(x);for(let m=0;m<8;m++){const p=.6+m*.58,y=235+m%3*35,v=new P(new Re(26+m%3*9,10,8),at("#2c8c4a"));v.scale.set(1.5,.52,1.1),v.position.set(Math.cos(p)*y,1,Math.sin(p)*y),l.add(v)}u(16,290,42,74,"#2d7a47","#67b863",!1),f(215,.4,.08),f(265,3.6,-.06)}else if(c==="sanjuan"){let Y=function(z,N,H,F){const G=new _e,J=at("#141a21"),O=new Pe({color:"#ffffff",fog:!1}),q=new P(new Bt(3.2,9.5,6,10),J);q.rotation.x=Math.PI/2;const re=new P(new ze(1.3,6.8,5),J);re.position.set(0,4.4,-.6),re.rotation.x=-.25;const U=new P(new et(7.2,.6,2.8),J);U.position.set(0,.2,-6.4);const j=new P(new Re(1.15,8,6),O);j.scale.set(.35,.6,1.35),j.position.set(-2.5,1.2,3.2);const ie=j.clone();ie.position.x=2.5;const Q=new P(new Re(2.6,8,6),O);Q.scale.set(.85,.5,2.2),Q.position.set(0,-1.7,.4),G.add(q,re,U,j,ie,Q),l.add(G),n.push({type:"orca",mesh:G,orbitRadius:z,angle:N,speed:H,phase:F})};var d=Y;const x=new P(new Zt(130,560,48),new Pe({color:"#199ad6",fog:!1,side:ft}));x.rotation.x=-Math.PI/2,x.position.y=-1.2,l.add(x);for(let z=0;z<10;z++){const N=z/10*Math.PI*2+.25,H=225+z%3*38,F=new P(new Re(24+z%3*10,10,8),at(z%2===0?"#2b9454":"#32ad66"));if(F.scale.set(1.55,.48,1.15),F.position.set(Math.cos(N)*H,1,Math.sin(N)*H),l.add(F),z%3===0){const G=new P(new ze(8,28,6),at("#4a545e"));G.position.set(Math.cos(N)*(H-18),12,Math.sin(N)*(H-18)),l.add(G)}}u(14,345,34,58,"#4f7a8f","#eef7ff",!0);const m=new _e;m.position.set(235,0,-65);const p=at("#fffdf5"),y=at("#e63946"),v=new P(new Ve(19,25,10,10),at("#2e8f52"));v.position.y=4;const _=new P(new Ve(7.2,9.6,20,12),p);_.position.y=18;const b=new P(new Ve(6.3,7.2,12,12),y);b.position.y=34;const w=new P(new Ve(5.5,6.3,14,12),p);w.position.y=47;const T=new P(new Ve(8.2,6,3.2,14),at("#1d2d3a"));T.position.y=55;const R=new P(new Ve(5,5,7.5,14),new Pe({color:"#ffea70",fog:!1}));R.position.y=60.5;const M=new P(new ze(6.4,8.5,14),y);M.position.y=68;const S=new _e;S.position.y=60.5;const C=new Pe({color:"#fff49e",transparent:!0,opacity:.34,fog:!1,side:ft,depthWrite:!1}),D=new P(new ze(13,62,14,1,!0),C);D.rotation.z=Math.PI/2,D.position.x=31;const B=D.clone();B.rotation.z=-Math.PI/2,B.position.x=-31,S.add(D,B),m.add(v,_,b,w,T,R,M,S),l.add(m),n.push({type:"spinBeacon",mesh:S,speed:1.15}),Y(185,-.38,.14,0),Y(220,.28,-.11,2.1),Y(250,2.6,.12,4.2),f(205,.7,.08),f(270,3.8,-.06)}else if(c==="olympic"){u(18,285,52,92,"#476b85","#f2f9ff",!0),u(14,220,32,48,"#1d5935","#349454",!1);for(let x=0;x<20;x++){const m=x/20*Math.PI*2,p=38+x%4*10,y=new _e;y.position.set(Math.cos(m)*195,0,Math.sin(m)*195);const v=new P(new Ve(2.4,4,p*.65,7),at("#3d291a"));v.position.y=p*.32;const _=new P(new ze(11,p*.72,8),at("#1c6b3a"));_.position.y=p*.68,y.add(v,_),l.add(y)}}else if(c==="enchantments"){const x=at("#7d8791"),m=at("#f2f8ff"),p=at("#ffb72b");for(let v=0;v<16;v++){const _=v/16*Math.PI*2,b=265+v%2*28,w=58+v%4*14,T=new _e;T.position.set(Math.cos(_)*b,-2,Math.sin(_)*b),T.rotation.y=_;const R=new P(new ze(28,w,5),x);R.position.y=w*.5,R.rotation.z=(v%2===0?1:-1)*.14;const M=new P(new ze(18,w*.72,5),x);M.position.set(18,w*.36,8);const S=new P(new ze(13,w*.35,5),m);S.position.y=w*.84,S.rotation.z=R.rotation.z,T.add(R,M,S);for(let C=-1;C<=1;C++){const D=new P(new ze(8.5,26,6),p);D.position.set(C*16,13,-24),T.add(D)}l.add(T)}const y=new P(new Zt(175,250,36),new Pe({color:"#27d1c6",fog:!1,side:ft}));y.rotation.x=-Math.PI/2,y.position.y=-.8,l.add(y)}else if(c==="seattle"){let m=function(b,w,T=1){const R=new _e;R.position.set(b,0,w),R.scale.setScalar(T);const M=at("#f7f4ea"),S=at("#ffaa28",{emissive:"#e07b10",emissiveIntensity:.3}),C=new Pe({color:"#69f0ff",fog:!1}),D=new Pe({color:"#ff3b3b",fog:!1});for(let O=0;O<3;O++){const q=O/3*Math.PI*2,re=new Ri([new L(Math.cos(q)*16,0,Math.sin(q)*16),new L(Math.cos(q)*4.5,42,Math.sin(q)*4.5),new L(Math.cos(q)*10,62,Math.sin(q)*10)]),U=new P(new di(re,10,1.6,6,!1),M);R.add(U)}const B=new P(new Ve(2.4,3.2,64,10),at("#22a39f"));B.position.y=32,R.add(B);const Y=new _e;Y.position.y=63,Y.rotation.z=.04;const z=new P(new Ve(20,9,6,20),M),N=new P(new Ve(18.5,18.5,4.5,20),C);N.position.y=4.2;const H=new P(new hi(21.5,1.2,8,24),S);H.rotation.x=Math.PI/2,H.position.y=4.2;const F=new P(new ze(20,8.5,20),M);F.position.y=9.8;const G=new P(new Ve(.5,1.3,22,8),M);G.position.y=22;const J=new P(new Re(2,8,8),D);J.position.y=34,Y.add(z,N,H,F,G,J),R.add(Y),l.add(R),n.push({type:"spinY",mesh:H,speed:.65})};var g=m;const x=new P(new Zt(155,520,48),new Pe({color:"#1b85ba",fog:!1,side:ft}));x.rotation.x=-Math.PI/2,x.position.y=-1.4,l.add(x),f(235,1.2,.07),m(245,-75,1);const p=["#2d7591","#429e9d","#73579c","#de6c50","#3d85c6","#e6a837"];for(let b=0;b<20;b++){const w=b/20*Math.PI*2,T=230+b%3*30,R=18+b%4*4,M=38+b*29%36,S=new _e;S.position.set(Math.cos(w)*T,0,Math.sin(w)*T),S.rotation.y=-w,S.rotation.z=(b%2===0?1:-1)*.045;const C=new P(new et(R,M,R*.85),at(p[b%p.length]));C.position.y=M/2;const D=new P(new ze(R*.68,12,4),at("#ffe082"));D.position.y=M+6,D.rotation.y=Math.PI/4;const B=new P(new et(R*.72,M*.65,R*.88),new Pe({color:"#fff3a8",fog:!1}));B.position.y=M*.52,S.add(C,D,B),l.add(S)}const y=205,v=new P(new hi(y,1.6,8,64),at("#dfe6ed"));v.rotation.x=Math.PI/2,v.position.y=26,l.add(v);const _=new _e;for(let b=-1;b<=1;b++){const w=new P(new et(5.5,4.8,14),at(b===0?"#ff6f2c":"#26c6da"));w.position.z=b*15;const T=new P(new et(5.7,1.6,12),new Pe({color:"#fff4a8",fog:!1}));T.position.set(0,.6,b*15),_.add(w,T)}_.position.y=29,l.add(_),n.push({type:"monorail",mesh:_,radius:y,angle:.2,speed:.24})}else if(c==="baker"){const x=at("#4a5f6e"),m=at("#ffffff"),p=at("#cbefff"),y=new _e;y.position.set(240,-4,-120);const v=new P(new Ve(18,128,92,10),x);v.position.y=46;const _=new P(new Ve(20,74,52,10),m);_.position.y=66;const b=new P(new hi(20,3.2,8,16),p);b.rotation.x=Math.PI/2,b.position.y=92,y.add(v,_,b),l.add(y);for(let S=0;S<5;S++){const C=new Pe({color:"#ffffff",transparent:!0,opacity:.78,fog:!1}),D=new P(new jt(9.5+S%2*3,1),C);D.position.set(240+(S-2)*3,92,-120+S%2*4),l.add(D),n.push({type:"steam",mesh:D,baseX:240+(S-2)*3,baseY:92,phase:S/5,speed:.22})}const w=new _e;w.position.set(165,-4,-245);const T=new P(new ze(42,92,5),at("#5a6b78"));T.position.y=46,T.rotation.z=.08;const R=new P(new ze(28,72,5),x);R.position.set(28,36,12),R.rotation.z=-.1;const M=new P(new ze(34,28,6),m);M.position.set(0,62,10),w.add(T,R,M),l.add(w),u(16,290,46,82,"#416375","#eef8ff",!0)}else if(c==="rainier"){const x=at("#6a8296"),m=at("#ffffff"),p=at("#ffded1"),y=new _e;y.position.set(95,-4,-310);const v=new P(new ze(135,96,9),x);v.position.y=48;const _=new P(new ze(78,56,9),m);_.position.y=70;const b=new P(new ze(62,46,9),p);b.position.set(12,74,10);const w=new P(new ze(74,68,7),m);w.position.set(-85,34,24);const T=new P(new ze(70,64,7),m);T.position.set(88,32,20),y.add(v,_,b,w,T),l.add(y),u(16,285,48,82,"#536d82","#eef7ff",!0)}if(e.snowfall){const x=[],m=new us(.32,0),p=new Pe({color:"#ffffff",transparent:!0,opacity:.85}),y=new _e;r.add(y);for(let v=0;v<180;v++){const _=new P(m,p);_.position.set(Math.random()*t.cols*pe,2+Math.random()*44,Math.random()*t.rows*pe),y.add(_),x.push({mesh:_,speed:6+Math.random()*6,drift:Math.random()*6})}n.push({type:"snow",flakes:x,maxW:t.cols*pe,maxH:t.rows*pe})}}function ov(r,e,t){const n=new _e;r.add(n);const i=e.theme,s=t.cols*pe,o=t.rows*pe;r.background=new Oe(i.skyTop),r.fog=new dc(i.fogColor,i.fogNear+8,i.fogFar+28);const a=Gx(i);a.position.set(s/2-pe/2,0,o/2-pe/2),n.add(a);const c=Zx(i.groundColor,i.trailBorderColor),l=new P(new ui(s+280,o+280),new ri({map:c,gradientMap:ai()}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,l.position.set(s/2-pe/2,0,o/2-pe/2),n.add(l);const h=$x(i.trunkPrimary,i.trunkStripe,3),u=new ri({map:h,gradientMap:ai()}),f=Jx(i.trailColor,i.trailBorderColor,e.biomeKey),d=new ri({map:f,gradientMap:ai()}),g=Wx(),x=new ui(pe+.25,pe+.25),m=new ri({color:e.biomeKey==="sanjuan"?"#19aad4":"#20c4d4",emissive:"#0c5c6e",emissiveIntensity:.34,transparent:!0,opacity:.88,gradientMap:ai()}),p=ye("#bce9ff",{emissive:"#1e6e9c",emissiveIntensity:.22}),y=new Pe({color:"#ffffff"}),v=[],_=[],b=[],w=[],T={},R=[],M=[],S=[];rv(n,e,t,S),Yx(n,e,t,S);const C=(O,q)=>new L(q*pe,0,O*pe),D={};for(const O of t.slopes)D[`${O.r},${O.c}`]=O;const B=new Set(["L","V","B","M"]),Y=(O,q)=>O>=0&&O<t.rows&&q>=0&&q<t.cols&&t.grid[O][q]!=="#"&&t.grid[O][q]!=="~",z=(O,q)=>{if(!Y(O,q))return!1;const re=Y(O-1,q),U=Y(O+1,q),j=Y(O,q-1),ie=Y(O,q+1);return re&&U&&!j&&!ie||j&&ie&&!re&&!U},N=(O,q)=>{for(const[re,U]of[[0,0],[-1,0],[1,0],[0,-1],[0,1]]){const j=O+re,ie=q+U;if(j>=0&&j<t.rows&&ie>=0&&ie<t.cols&&B.has(t.grid[j][ie]))return!0}return!1},H=(O,q)=>{if(!z(O,q)||N(O,q))return{safe:!1,shiftAlong:0,nearOneTurn:!1};const re=Y(O,q-1)&&Y(O,q+1),U=re?z(O,q-1):z(O-1,q),j=re?z(O,q+1):z(O+1,q);return!U&&!j?{safe:!1,shiftAlong:0,nearOneTurn:!0}:{safe:!0,shiftAlong:U?j?0:-3.2:3.2,nearOneTurn:!U||!j}},F=new Map,G=[];for(let O=0;O<t.rows;O++)for(let q=0;q<t.cols;q++)t.grid[O][q]==="."&&H(O,q).safe&&G.push({r:O,c:q});const J=new Set;for(let O=0;O<t.rows;O++)for(let q=0;q<t.cols;q++){const re=t.grid[O][q];if(re!=="U"&&re!=="A")continue;if(H(O,q).safe)F.set(`${O},${q}`,re),J.add(`${O},${q}`);else{let j=null,ie=1/0;for(const Q of G){const ce=`${Q.r},${Q.c}`;if(J.has(ce))continue;const Te=H(Q.r,Q.c),Be=Math.hypot(Q.r-O,Q.c-q)+(Te.nearOneTurn?4:0);Be<ie&&(ie=Be,j=Q)}if(j){const Q=`${j.r},${j.c}`;F.set(Q,re),J.add(Q)}}}for(let O=0;O<t.rows;O++)for(let q=0;q<t.cols;q++){const re=t.grid[O][q],U=C(O,q),j=O*31+q*17+e.id*7;if(re==="~"){const ue=new P(x,ye("#12576b"));ue.rotation.x=-Math.PI/2,ue.position.set(U.x,.04,U.z),n.add(ue);const he=new P(x,m);he.rotation.x=-Math.PI/2,he.position.set(U.x,.34,U.z),n.add(he),qx(n,O,q,U,j,t,e,g,ye);const fe=ye(e.biomeKey==="sanjuan"?"#5e8c32":"#3ed96d"),Fe=new P(new Ve(1.6,1.6,.14,12),fe);Fe.position.set(U.x+Math.sin(j)*5.2,.44,U.z+Math.cos(j)*5.2),n.add(Fe);const de=new P(new Zt(1.8,2.3,18),new Pe({color:"#c4f8ff",transparent:!0,opacity:.55,side:ft}));de.rotation.x=-Math.PI/2,de.position.set(U.x-2.4,.42,U.z+2),n.add(de),S.push({type:"ripple",mesh:de,phase:j});continue}if(re==="#"){Xx({worldGroup:n,r:O,c:q,pos:U,seed:j,parsed:t,level:e,theme:i,barkMat:u,geos:g,toonMat:ye,createSeussEvergreen:dh,createSwordFern:Ws,createMushroom:yu,animatedProps:S});continue}const ie=D[`${O},${q}`],Q=new P(x,ie?p:d);if(Q.rotation.x=-Math.PI/2,Q.position.set(U.x,.06,U.z),Q.receiveShadow=!0,n.add(Q),ie){const ue=(ie.uphillDir+2)%4,he=[Math.PI,Math.PI/2,0,-Math.PI/2],fe=new _e;fe.position.set(U.x,.14,U.z),fe.rotation.y=he[ue];for(let Fe=-1;Fe<=1;Fe+=2){const de=new P(new ze(1.7,3.2,3),y);de.rotation.x=Math.PI/2,de.scale.set(1.2,1,.18),de.position.z=Fe*4.2,fe.add(de)}n.add(fe)}const ce=O>0&&t.grid[O-1][q]!=="#"&&t.grid[O-1][q]!=="~",Te=O<t.rows-1&&t.grid[O+1][q]!=="#"&&t.grid[O+1][q]!=="~",Be=q>0&&t.grid[O][q-1]!=="#"&&t.grid[O][q-1]!=="~",Je=q<t.cols-1&&t.grid[O][q+1]!=="#"&&t.grid[O][q+1]!=="~";if((ce?1:0)+(Te?1:0)+(Be?1:0)+(Je?1:0)>=3){const ue=new P(new Zt(3.4,4.3,20),new Pe({color:"#fff3c4",transparent:!0,opacity:.32,side:ft}));ue.rotation.x=-Math.PI/2,ue.position.set(U.x,.09,U.z),n.add(ue)}if(j%2===0&&!ie){const ue=Je||Be?[0,-8.8]:[-8.8,0],he=Ws(.95);he.position.set(U.x+ue[0],.05,U.z+ue[1]),n.add(he)}if(re==="T"){let ue=7.6,he=7.6;ce?Te?Be?Je||(ue=7.8,he=0):(ue=-7.8,he=0):(ue=0,he=7.8):(ue=0,he=-7.8);const fe=dh(u,i.canopyColors,j,{isHidingTree:!0,biomeKey:e.biomeKey});fe.position.set(U.x+ue,0,U.z+he),n.add(fe),v.push({r:O,c:q,x:U.x+ue,z:U.z+he,trailX:U.x,trailZ:U.z,ring:fe.userData.hideRing})}if(["L","V","B","M"].includes(re)){const ue=(Je||Be)&&!(ce&&Te),he=j%2===0?1:-1,fe=ue?-he:he,Fe=sv(re,u,ue,e.biomeKey,i,j,fe);let de=0;re==="B"||re==="M"?(de=he*4.2,ue?Fe.position.set(U.x,0,U.z+de):Fe.position.set(U.x+de,0,U.z)):Fe.position.set(U.x,0,U.z),n.add(Fe),b.push({r:O,c:q,type:re,isHorizontal:ue,x:Fe.position.x,z:Fe.position.z,hitCooldown:0})}const _t=`${O},${q}`,V=F.get(_t),wt=H(O,q);if(V==="U"){const ue=Zo("blueberry",u),he=(Je||Be)&&!(ce&&Te),fe=(j%2===0?1:-1)*4.4,Fe=he?U.x+wt.shiftAlong:U.x+fe,de=he?U.z+fe:U.z+wt.shiftAlong;ue.position.set(Fe,0,de),n.add(ue),_.push({id:`blueberry_${O}_${q}`,foodType:"blueberry",isHoney:!0,x:Fe,z:de,r:O,c:q,collected:!1,mesh:ue,baseY:0,phase:j*.5})}else if(V==="A"){const ue=Zo("apple",u),he=(Je||Be)&&!(ce&&Te),fe=(j%2===0?1:-1)*4.8,Fe=he?U.x+wt.shiftAlong:U.x+fe,de=he?U.z+fe:U.z+wt.shiftAlong;ue.position.set(Fe,0,de),n.add(ue),_.push({id:`apple_${O}_${q}`,foodType:"apple",isHoney:!0,x:Fe,z:de,r:O,c:q,collected:!1,mesh:ue,baseY:0,phase:j*.4})}else if([".","^","v",">","<"].includes(re)&&wt.safe){const he=re!=="."||wt.nearOneTurn?1:e.berryDensity||2,fe=(Je||Be)&&!(ce&&Te),Fe=((O*5+q*3)%5-2)*(Ds*.36);for(let de=0;de<he;de++){const I=he===1?wt.shiftAlong:de===0?-3.4:3.4,E=fe?U.x+I:U.x+Fe,$=fe?U.z+Fe:U.z+I,te=Zo("raspberry",u);te.position.set(E,1.35,$),n.add(te),_.push({id:`rasp_${O}_${q}_${de}`,foodType:"raspberry",isHoney:!1,x:E,z:$,r:O,c:q,collected:!1,mesh:te,baseY:1.35,phase:(j+de)*.7})}}if(re==="C"){const ue=nv();let he=0;Je?he=Math.PI/2:Be?he=-Math.PI/2:ce&&(he=Math.PI),ue.group.position.set(U.x,0,U.z),ue.group.rotation.y=he,n.add(ue.group),R.push({r:O,c:q,x:U.x,z:U.z,group:ue.group,radarPivot:ue.radarPivot,dangerBeacon:ue.dangerBeacon,yaw:he}),S.push({type:"jeep",jeep:ue})}}if((e.crowdCount||0)>0){const O=[];for(let re=0;re<t.rows;re++)for(let U=0;U<t.cols;U++){const j=t.grid[re][U];j!=="#"&&j!=="~"&&j!=="S"&&O.push({r:re,c:U})}const q=Math.min(e.crowdCount,O.length);for(let re=0;re<q;re++){const U=O[(re*7+3)%O.length],j=iv(re),ie=(re%3-1)*4.4;j.position.set(U.c*pe+ie,0,U.r*pe),n.add(j),M.push({id:re,curR:U.r,curC:U.c,nextR:U.r,nextC:U.c,dir:re%4,prog:1,lateral:ie,speed:5.5+re%4*1.1,x:U.c*pe+ie,z:U.r*pe,yaw:0,cycle:re*1.3,cooldown:0,mesh:j})}}for(const O of t.babies){const q=C(O.r,O.c),re=uh(O.species,!1);re.position.set(q.x,.15,q.z);const U=new P(new Ve(.18,1.4,7.5,10,1,!0),new Pe({color:"#ff66b2",transparent:!0,opacity:.28,side:ft,depthWrite:!1}));U.position.y=3.8,re.add(U),n.add(re),w.push({id:O.species.id,species:O.species,r:O.r,c:O.c,x:q.x,z:q.z,state:"waiting",mesh:re,beacon:U})}for(const O of Object.keys(t.nests)){const q=t.nests[O],re=C(q.r,q.c),U=new _e;U.position.set(re.x,0,re.z);const j=new P(new hi(2.5,.42,8,20),ye("#a67844"));j.rotation.x=Math.PI/2,j.position.y=.28,U.add(j);const ie=new P(new Ci(2.4,20),new Pe({color:"#5eff9c",transparent:!0,opacity:.35}));ie.rotation.x=-Math.PI/2,ie.position.y=.12,U.add(ie);const Q=new P(new Ve(.4,2.3,12,14,1,!0),new Pe({color:"#4dff9b",transparent:!0,opacity:.22,side:ft,depthWrite:!1}));Q.position.y=6,U.add(Q);const ce=uh(q.species,!0);ce.position.set(0,.1,-.4),U.add(ce),n.add(U),T[O]={id:O,species:q.species,r:q.r,c:q.c,x:re.x,z:re.z,group:U,parentMesh:ce,pillar:Q,reunited:!1}}return{worldGroup:n,hidingTreeSpots:v,collectibles:_,obstacleItems:b,babyEntities:w,nestEntities:T,carEntities:R,pedestrians:M,animatedProps:S}}const St=[{dr:-1,dc:0,fx:0,fz:-1,yaw:Math.PI},{dr:0,dc:1,fx:1,fz:0,yaw:Math.PI/2},{dr:1,dc:0,fx:0,fz:1,yaw:0},{dr:0,dc:-1,fx:-1,fz:0,yaw:-Math.PI/2}];function ni(r,e,t){let n=(e-r+Math.PI*3)%(Math.PI*2)-Math.PI;return r+n*Math.min(1,t)}class av{constructor(e,t,n,i){this.canvas=e,this.minimap=t,this.audio=n,this.cb=i,this.renderer=new Wg({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vh,this.renderer.toneMapping=Mh,this.renderer.toneMappingExposure=1.08,this.scene=new Xg,this.camera=new Xt(64,window.innerWidth/window.innerHeight,.4,950),this.running=!1,this.paused=!1,this.rafId=null,this.lastTime=0,this.keys={},this.slideLeftHeld=!1,this.slideRightHeld=!1,this.forwardToggled=!1,this.sprintToggled=!1,this.particles=[],this.footprints=[],this.nextFootprintId=1,this.pedestrians=[],this.slopeMap=new Map,this.bindEvents(),this.handleResize()}bindEvents(){this._onResize=()=>this.handleResize(),this._onKeyDown=e=>this.handleKeyDown(e),this._onKeyUp=e=>this.handleKeyUp(e),window.addEventListener("resize",this._onResize),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp)}handleResize(){const e=this.canvas.parentElement?this.canvas.parentElement.clientWidth:window.innerWidth,t=this.canvas.parentElement?this.canvas.parentElement.clientHeight:window.innerHeight;e<=0||t<=0||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1))}loadLevel(e){for(this.stop(),this.level=e,this.parsed=_h(e),this.henryRig&&this.henryRig.mixer&&(this.henryRig.mixer.stopAllAction(),this.henryRig.mixer=null);this.scene.children.length>0;)this.scene.remove(this.scene.children[0]);this.particles=[],this.footprints=[],this.pedestrians=[],this.nextFootprintId=1,this.forwardToggled=!1,this.sprintToggled=!1,this.slideLeftHeld=!1,this.slideRightHeld=!1,this.slopeMap=new Map;for(const d of this.parsed.slopes||[])this.slopeMap.set(`${d.r},${d.c}`,d);const t=this.parsed.cols*pe/2,n=this.parsed.rows*pe/2;this.cameraShake=0;const i=new V_(e.theme.sunColor,e.theme.ambientColor,1.08);this.scene.add(i);const s=new Ka(e.theme.sunColor,1.42);s.position.set(t+60,120,n+48),s.target.position.set(t,0,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.bias=-5e-4,s.shadow.normalBias=.04,s.shadow.camera.near=10,s.shadow.camera.far=320;const o=88;s.shadow.camera.left=-o,s.shadow.camera.right=o,s.shadow.camera.top=o,s.shadow.camera.bottom=-o,this.scene.add(s,s.target),this.sunLight=s;const a=e.snowfall?"#a8e4ff":"#ffd8a8",c=new Ka(a,.55);c.position.set(t-75,68,n-85),this.scene.add(c);const l=ov(this.scene,e,this.parsed);this.hidingTreeSpots=l.hidingTreeSpots,this.collectibles=l.collectibles,this.obstacleItems=l.obstacleItems,this.babyEntities=l.babyEntities,this.nestEntities=l.nestEntities,this.carEntities=l.carEntities,this.pedestrians=l.pedestrians||[],this.animatedProps=l.animatedProps;const h=this.findInitialDirection(this.parsed.start.r,this.parsed.start.c),u=this.stepTile(this.parsed.start.r,this.parsed.start.c,h);this.henryRig=Qx(),this.scene.add(this.henryRig.root),this.player={curR:this.parsed.start.r,curC:this.parsed.start.c,nextR:u.r,nextC:u.c,prog:0,dir:h,visualYaw:St[h].yaw,lateralPos:0,lateralVel:0,lateralTilt:0,x:this.parsed.start.c*pe,z:this.parsed.start.r*pe,y:0,vy:0,curSpeed:0,isMoving:!1,isJumping:!1,isSliding:!1,slideTimer:0,isUphill:!1,isDownhillSliding:!1,wasDownhillSliding:!1,snowSprayTimer:0,isHiding:!1,activeHideSpot:null,nearHideSpot:null,stamina:100,maxStamina:100,windedTimer:0,honeyBoostTimer:0,stumbleTimer:0,mudSlowTimer:0,queuedTurn:0,queuedTurnTimer:0,runCycle:0,stepDist:0,footSide:1,swipeTimer:0,swipeSide:1,forageAction:null,forageCancelCooldown:0,carriedBabies:[]},this.hunters=this.parsed.hunters.map((d,g)=>{const x=this.findInitialDirection(d.r,d.c),m=this.stepTile(d.r,d.c,x),p=tv(e.hunterVisionRange,e.hunterVisionAngle);return p.root.position.set(d.c*pe,0,d.r*pe),p.root.rotation.y=St[x].yaw,this.scene.add(p.root),{id:g,curR:d.r,curC:d.c,nextR:m.r,nextC:m.c,prog:0,dir:x,yaw:St[x].yaw,x:d.c*pe,z:d.r*pe,state:"patrol",focusProgress:0,focusBeepCooldown:0,stunTimer:0,escapePath:null,escapeIdx:0,escapeTotalTiles:1,targetCar:null,trackId:null,trackLostTimer:0,visionRange:e.hunterVisionRange,visionAngle:e.hunterVisionAngle,runCycle:g*1.7,rig:p}}),this.stats={elapsed:0,score:0,berriesCollected:0,berriesTotal:this.collectibles.length,babiesReunited:0,babiesTotal:this.babyEntities.length,photosTaken:0,camerasStolen:0,combo:0,comboTimer:0,chasePulseTimer:0,finished:!1};const f=St[h];this.cameraYaw=f.yaw,this.camera.position.set(this.player.x-f.fx*11.5,6.6,this.player.z-f.fz*11.5),this.camera.lookAt(this.player.x+f.fx*10,2.5,this.player.z+f.fz*10),this.paused=!1,this.running=!0,this.lastTime=performance.now(),this.emitHUD(),this.loop(this.lastTime)}stop(){this.running=!1,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null)}setPaused(e){this.paused=e,e||(this.lastTime=performance.now())}isOpaqueWall(e,t){return e<0||e>=this.parsed.rows||t<0||t>=this.parsed.cols?!0:this.parsed.grid[e][t]==="#"}isWalkable(e,t){return this.isOpaqueWall(e,t)?!1:this.parsed.grid[e][t]!=="~"}stepTile(e,t,n){const i=St[n],s=e+i.dr,o=t+i.dc;return this.isWalkable(s,o)?{r:s,c:o}:{r:e,c:t}}findInitialDirection(e,t){for(const n of[1,2,3,0]){const i=St[n];if(this.isWalkable(e+i.dr,t+i.dc))return n}return 1}computeEscapePath(e,t){const n=new Map;for(const h of this.carEntities)n.set(`${h.r},${h.c}`,h);const i=[{r:e,c:t}],s=new Map;s.set(`${e},${t}`,null);let o=null,a=this.carEntities[0];for(;i.length>0;){const h=i.shift(),u=`${h.r},${h.c}`;if(n.has(u)){o=u,a=n.get(u);break}for(const f of St){const d=h.r+f.dr,g=h.c+f.dc,x=`${d},${g}`;this.isWalkable(d,g)&&!s.has(x)&&(s.set(x,h),i.push({r:d,c:g}))}}if(!o)return{path:[{r:e,c:t}],targetCar:a};const c=[];let l={r:a.r,c:a.c};for(;l;)c.push(l),l=s.get(`${l.r},${l.c}`);return c.reverse(),{path:c,targetCar:a}}cancelForage(e=!1){const t=this.player;if(!t.forageAction)return;const n=t.forageAction;n.type==="apple"&&(n.item.mesh.userData.canopyGroup&&(n.item.mesh.userData.canopyGroup.rotation.z=0),n.startX!==void 0&&(t.x=Ce.lerp(t.x,n.startX,.7),t.z=Ce.lerp(t.z,n.startZ,.7)),t.y>.25&&(t.isJumping=!0,t.vy=e?9:-4)),t.forageAction=null,t.forageCancelCooldown=.85}handleKeyDown(e){if(!this.running)return;const t=e.code;if((t==="Escape"||t==="KeyP")&&!e.repeat){e.preventDefault(),this.cb.onTogglePause&&this.cb.onTogglePause();return}if(t==="KeyM"&&!e.repeat){e.preventDefault(),this.cb.onToggleMapSize&&this.cb.onToggleMapSize();return}if(this.paused||this.stats.finished)return;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t)&&e.preventDefault(),this.keys[t]=!0;const n=this.player;if(this.audio.ensureContext(),n.forageAction&&(t==="Space"||t==="ShiftLeft"||t==="ShiftRight")){this.cancelForage(t==="Space"),t==="Space"&&this.triggerJump();return}if(t==="KeyF"||t==="KeyC"){n.forageAction&&this.cancelForage(!1),this.triggerHideToggle();return}n.isHiding&&["KeyW","ArrowUp","Space","KeyQ","KeyE","KeyX","Tab"].includes(t)&&this.exitHide(),t==="Space"?this.triggerJump():t==="KeyS"||t==="ArrowDown"?this.triggerSlide():t==="KeyQ"?this.triggerTurn(-1):t==="KeyE"?this.triggerTurn(1):(t==="KeyX"||t==="Tab")&&this.triggerTurnAround()}handleKeyUp(e){this.keys[e.code]=!1}triggerJump(){const e=this.player;e.forageAction&&this.cancelForage(!0),e.isHiding&&this.exitHide(),e.isJumping||(e.isJumping=!0,e.isSliding=!1,e.vy=18.8,this.audio.playJump(),this.spawnBurst(e.x,.4,e.z,"#e8d49c",8))}triggerSlide(){const e=this.player;e.forageAction||(e.isHiding&&this.exitHide(),e.isJumping&&(e.vy=-26),e.isSliding=!0,e.slideTimer=.72,this.audio.playSlide())}triggerTurn(e){const t=this.player;if(t.forageAction)return;t.isHiding&&this.exitHide();const n=(t.dir+e+4)%4,i=St[n];if(t.prog<.34&&this.isWalkable(t.curR+i.dr,t.curC+i.dc)){t.dir=n,t.nextR=t.curR+i.dr,t.nextC=t.curC+i.dc,t.prog=Math.min(.15,t.prog),t.queuedTurn=0,t.queuedTurnTimer=0,this.audio.playTurn();return}if(t.prog>.66&&this.isWalkable(t.nextR+i.dr,t.nextC+i.dc)){t.curR=t.nextR,t.curC=t.nextC,t.dir=n,t.nextR=t.curR+i.dr,t.nextC=t.curC+i.dc,t.prog=.05,t.queuedTurn=0,t.queuedTurnTimer=0,this.audio.playTurn();return}t.queuedTurn=e,t.queuedTurnTimer=4,this.audio.playClick()}triggerTurnAround(){const e=this.player;if(e.forageAction||e.isDownhillSliding){e.isDownhillSliding&&this.cb.onToast&&this.cb.onToast("🏂 Sliding downhill fast — can’t turn back yet!","warn");return}e.isHiding&&this.exitHide();const t=e.curR===e.nextR&&e.curC===e.nextC;if(e.dir=(e.dir+2)%4,t){const n=this.stepTile(e.curR,e.curC,e.dir);e.nextR=n.r,e.nextC=n.c,e.prog=0}else{const n=e.curR,i=e.curC;e.curR=e.nextR,e.curC=e.nextC,e.nextR=n,e.nextC=i,e.prog=Math.max(.02,1-e.prog)}e.lateralPos=-e.lateralPos,e.lateralVel=-e.lateralVel,e.queuedTurn=0,e.queuedTurnTimer=0,this.audio.playTurnAround(),this.spawnBurst(e.x,.5,e.z,"#f7d894",10)}triggerHideToggle(){const e=this.player;if(e.isHiding){this.exitHide();return}e.nearHideSpot?(e.isHiding=!0,e.activeHideSpot=e.nearHideSpot,e.isSliding=!1,this.forwardToggled=!1,this.audio.playHide(!0),this.spawnBurst(e.activeHideSpot.x,1.5,e.activeHideSpot.z,"#4effb8",10),this.cb.onToast&&this.cb.onToast("🌲 Hidden behind tree! Hunters lose your trail & Stamina recharges fast!","safe")):this.cb.onToast&&this.cb.onToast("Step next to a glowing green Hiding Tree to hide!","info")}exitHide(){const e=this.player;e.isHiding&&(e.isHiding=!1,e.activeHideSpot=null,this.audio.playHide(!1))}loop(e){if(!this.running)return;this.rafId=requestAnimationFrame(n=>this.loop(n));const t=Math.min(.05,(e-this.lastTime)/1e3);this.lastTime=e,!this.paused&&!this.stats.finished&&this.update(t),this.renderer.render(this.scene,this.camera),this.minimap&&this.minimap.render({parsed:this.parsed,collectibles:this.collectibles,hidingTreeSpots:this.hidingTreeSpots,babyEntities:this.babyEntities,nestEntities:this.nestEntities,carEntities:this.carEntities,hunters:this.hunters,pedestrians:this.pedestrians,player:this.player,footprints:this.footprints},t)}update(e){this.stats.elapsed+=e,this.stats.comboTimer>0&&(this.stats.comboTimer-=e,this.stats.comboTimer<=0&&(this.stats.combo=0)),this.updatePlayer(e),this.updateFootprints(e),this.updateCollectiblesAndRescues(e),this.updateObstacles(e),this.updatePedestrians(e),this.updateHunters(e),this.updateParticles(e),this.updateProps(e),this.updateCamera(e),this.emitHUD()}updateFootprints(e){for(let t=this.footprints.length-1;t>=0;t--){const n=this.footprints[t];if(n.age+=e,n.age>=n.maxAge)this.scene.remove(n.mesh),this.footprints.splice(t,1);else{const i=Math.max(0,1-n.age/n.maxAge);n.mesh.userData.mat.opacity=.78*i,n.mesh.userData.rimMat.opacity=.52*i}}}updatePlayer(e){const t=this.player,n=this.level;t.windedTimer>0&&(t.windedTimer=Math.max(0,t.windedTimer-e)),t.honeyBoostTimer>0&&(t.honeyBoostTimer=Math.max(0,t.honeyBoostTimer-e)),t.stumbleTimer>0&&(t.stumbleTimer=Math.max(0,t.stumbleTimer-e)),t.mudSlowTimer>0&&(t.mudSlowTimer=Math.max(0,t.mudSlowTimer-e)),t.swipeTimer>0&&(t.swipeTimer=Math.max(0,t.swipeTimer-e)),t.forageCancelCooldown>0&&(t.forageCancelCooldown=Math.max(0,t.forageCancelCooldown-e)),t.queuedTurnTimer>0&&(t.queuedTurnTimer-=e,t.queuedTurnTimer<=0&&(t.queuedTurn=0)),t.nearHideSpot=null;let i=pe*.62;for(const g of this.hidingTreeSpots){const x=Math.hypot(t.x-g.trailX,t.z-g.trailZ);x<i&&(i=x,t.nearHideSpot=g)}if(t.forageAction){const g=t.forageAction;g.timer+=e,t.curSpeed=0,t.isMoving=!1,t.isUphill=!1,t.isDownhillSliding=!1,t.lateralVel=Ce.lerp(t.lateralVel,0,16*e),t.lateralTilt=Ce.lerp(t.lateralTilt,0,14*e);const x=Math.atan2(g.item.x-t.x,g.item.z-t.z);if(t.visualYaw=ni(t.visualYaw,x,14*e),g.type==="blueberry")g.timer>=g.nextFxAt&&(g.nextFxAt+=.25,this.audio.playBlueberryPluck(g.fxStep++),this.spawnBurst(g.item.x,1.8,g.item.z,"#4d88ff",6)),g.timer>=g.duration&&this.completeForage(g);else if(g.type==="apple"){const m=Math.min(1,g.timer/g.duration),p=g.trunkX-g.startX,y=g.trunkZ-g.startZ,v=Math.max(.01,Math.hypot(p,y)),_=g.trunkX-p/v*1.45,b=g.trunkZ-y/v*1.45;if(m<=.6){const w=m/.6;t.x=Ce.lerp(g.startX,_,Math.min(1,w*2.2)),t.z=Ce.lerp(g.startZ,b,Math.min(1,w*2.2)),t.y=w*5.2,g.timer>=g.nextFxAt&&(g.nextFxAt+=.22,this.audio.playAppleClimbStep(),this.spawnBurst(_,t.y+1,b,"#78c850",4))}else if(m<=.85)t.x=_,t.z=b,t.y=5.2,g.item.mesh.userData.canopyGroup&&(g.item.mesh.userData.canopyGroup.rotation.z=Math.sin(g.timer*34)*.14),g.timer>=g.nextFxAt&&(g.nextFxAt+=.14,this.spawnBurst(g.trunkX,7.2,g.trunkZ,"#ff3844",6));else{g.item.mesh.userData.canopyGroup&&(g.item.mesh.userData.canopyGroup.rotation.z=0);const w=(m-.85)/.15;t.x=Ce.lerp(_,g.startX,w),t.z=Ce.lerp(b,g.startZ,w),t.y=(1-w)*5.2}g.timer>=g.duration&&(t.x=g.startX,t.z=g.startZ,t.y=0,this.completeForage(g))}this.henryRig.root.position.set(t.x,t.y,t.z),this.henryRig.root.rotation.y=t.visualYaw,this.henryRig.shadowDisc.position.y=-t.y+.06,this.henryRig.shadowDisc.scale.setScalar(Math.max(.45,1-t.y*.09)),hh(this.henryRig,e,{isMoving:!1,isSprinting:!1,isJumping:!1,isSliding:!1,isDownhillSliding:!1,isUphill:!1,isHiding:!1,stumbleTimer:0,runCycle:t.runCycle,lateralTilt:0,swipeTimer:t.swipeTimer,swipeSide:t.swipeSide,forageAction:t.forageAction});return}const s=Math.round(t.z/pe),o=Math.round(t.x/pe),a=this.slopeMap.get(`${s},${o}`);t.isUphill=!1,t.isDownhillSliding=!1,a&&!t.isHiding&&(t.dir===a.uphillDir?t.isUphill=!0:t.dir===(a.uphillDir+2)%4&&(t.isDownhillSliding=!0)),t.isDownhillSliding&&!t.wasDownhillSliding&&(this.audio.playSnowSlideWhoosh(),this.cb.onToast&&this.cb.onToast("🏂 Steep Downhill Snow Slide! Steer [A/D] & Jump [Space]!","info")),t.wasDownhillSliding=t.isDownhillSliding;const c=(!!(this.keys.KeyW||this.keys.ArrowUp||this.forwardToggled)||t.isDownhillSliding)&&!t.isHiding,h=!!(this.keys.ShiftLeft||this.keys.ShiftRight||this.sprintToggled)&&c&&!t.isDownhillSliding&&t.windedTimer<=0&&t.stamina>1;t.isMoving=c;const u=!!(this.keys.KeyA||this.keys.ArrowLeft||this.slideLeftHeld),d=(!!(this.keys.KeyD||this.keys.ArrowRight||this.slideRightHeld)?1:0)-(u?1:0);if(t.isHiding){if(t.curSpeed=0,t.lateralVel=0,t.lateralTilt=Ce.lerp(t.lateralTilt,0,12*e),t.stamina=Math.min(t.maxStamina,t.stamina+28*e),t.runCycle+=e*3,t.activeHideSpot){const g=t.activeHideSpot.x+(t.activeHideSpot.x-t.activeHideSpot.trailX)*.22,x=t.activeHideSpot.z+(t.activeHideSpot.z-t.activeHideSpot.trailZ)*.22;t.x=Ce.lerp(t.x,g,10*e),t.z=Ce.lerp(t.z,x,10*e)}t.y=Ce.lerp(t.y,0,12*e)}else{const g=d*20.5;if(t.lateralVel=Ce.lerp(t.lateralVel,g,(d!==0?18:22)*e),t.lateralPos=Ce.clamp(t.lateralPos+t.lateralVel*e,-Ds,Ds),(t.lateralPos<=-Ds&&t.lateralVel<0||t.lateralPos>=Ds&&t.lateralVel>0)&&(t.lateralVel=0),t.lateralTilt=Ce.lerp(t.lateralTilt,-(t.lateralVel/20.5)*.16,14*e),h){const w=t.isUphill?28:22;t.stamina=Math.max(0,t.stamina-w*e),t.stamina<=.5&&(t.windedTimer=1.7,this.sprintToggled=!1,this.cb.onToast&&this.cb.onToast("😮‍💨 Winded! Grab Berries, Blueberries or climb an Apple Tree!","warn"))}else t.stamina=Math.min(t.maxStamina,t.stamina+(c?5.5:15)*e);let x=0;if(c&&(t.isDownhillSliding?x=Math.max(n.sprintSpeed*1.08,n.baseSpeed*1.62):(x=h?n.sprintSpeed:n.baseSpeed,t.isUphill&&(x*=.54)),t.honeyBoostTimer>0&&(x*=1.18),t.stumbleTimer>0&&(x*=.42),t.mudSlowTimer>0&&(x*=.52)),t.curR===t.nextR&&t.curC===t.nextC)if(t.queuedTurn!==0){const w=(t.dir+t.queuedTurn+4)%4,T=St[w];this.isWalkable(t.curR+T.dr,t.curC+T.dc)?(t.dir=w,t.nextR=t.curR+T.dr,t.nextC=t.curC+T.dc,t.prog=0,t.queuedTurn=0,t.queuedTurnTimer=0,this.audio.playTurn()):(t.curSpeed=0,t.prog=0,t.isMoving=!1)}else t.curSpeed=0,t.prog=0,t.isMoving=!1;else{t.curSpeed=Ce.lerp(t.curSpeed,x,(c?11:14)*e),t.curSpeed<.25&&!c&&(t.curSpeed=0);const w=t.curSpeed*e;if(t.prog+=w/pe,t.isDownhillSliding&&!t.isJumping&&(t.snowSprayTimer-=e,t.snowSprayTimer<=0&&(t.snowSprayTimer=.09,this.spawnBurst(t.x,.35,t.z,"#d9f6ff",5))),t.curSpeed>2&&!t.isJumping&&!t.isSliding&&!t.isDownhillSliding){t.stepDist+=w;const T=h?7.6:6.4;if(t.stepDist>=T){t.stepDist-=T,t.footSide=-t.footSide;const R=St[t.dir],M=t.x+-R.fz*(t.footSide*.95),S=t.z+R.fx*(t.footSide*.95);this.addFootprintAt(M,S,t.visualYaw+t.footSide*.12),this.audio.playFootstep(h),this.spawnBurst(M,.3,S,h?"#f5b867":"#bfa065",h?6:4)}}if(t.prog>=1){if(t.curR=t.nextR,t.curC=t.nextC,t.prog-=1,t.queuedTurn!==0){const R=(t.dir+t.queuedTurn+4)%4,M=St[R];this.isWalkable(t.curR+M.dr,t.curC+M.dc)&&(t.dir=R,t.queuedTurn=0,t.queuedTurnTimer=0,this.audio.playTurn())}const T=this.stepTile(t.curR,t.curC,t.dir);t.nextR=T.r,t.nextC=T.c,t.nextR===t.curR&&t.nextC===t.curC&&(t.prog=0,t.curSpeed=0)}}const p=St[t.dir],y=(t.curC+(t.nextC-t.curC)*t.prog)*pe,v=(t.curR+(t.nextR-t.curR)*t.prog)*pe,_=-p.fz,b=p.fx;t.x=y+_*t.lateralPos,t.z=v+b*t.lateralPos,t.isJumping&&(t.y+=t.vy*e,t.vy-=42*e,t.y<=0&&(t.y=0,t.vy=0,t.isJumping=!1,this.audio.playFootstep(!0),this.spawnBurst(t.x,.3,t.z,"#d9b574",8))),t.isSliding&&(t.slideTimer-=e,t.slideTimer<=0&&(t.isSliding=!1)),t.curSpeed>1?t.runCycle+=e*(t.curSpeed*.44):t.runCycle+=e*2.2}t.visualYaw=ni(t.visualYaw,St[t.dir].yaw,14*e),this.henryRig.root.position.set(t.x,t.y,t.z),this.henryRig.root.rotation.y=t.visualYaw,this.henryRig.shadowDisc.position.y=-t.y+.06,this.henryRig.shadowDisc.scale.setScalar(Math.max(.45,1-t.y*.1)),hh(this.henryRig,e,{isMoving:t.curSpeed>1.2||Math.abs(t.lateralVel)>2.5,isSprinting:h,isJumping:t.isJumping,isSliding:t.isSliding,isDownhillSliding:t.isDownhillSliding,isUphill:t.isUphill,isHiding:t.isHiding,stumbleTimer:t.stumbleTimer,runCycle:t.runCycle,lateralTilt:t.lateralTilt,swipeTimer:t.swipeTimer,swipeSide:t.swipeSide,forageAction:null})}addFootprintAt(e,t,n=0){const i=ev(this.player.footSide||1);if(i.position.set(e,.08,t),i.rotation.y=n,this.scene.add(i),this.footprints.push({id:this.nextFootprintId++,x:e,z:t,age:0,maxAge:22,mesh:i}),this.footprints.length>75){const s=this.footprints.shift();this.scene.remove(s.mesh)}return this.footprints[this.footprints.length-1]}completeForage(e){const t=this.player,n=e.item;n.collected=!0,e.type==="blueberry"?(n.mesh.userData.fullModel&&n.mesh.userData.pickedModel&&(n.mesh.userData.fullModel.visible=!1,n.mesh.userData.pickedModel.visible=!0),n.mesh.userData.berriesGroup&&(n.mesh.userData.berriesGroup.visible=!1),n.mesh.userData.progressRing&&(n.mesh.userData.progressRing.visible=!1),t.stamina=Math.min(t.maxStamina,t.stamina+16),this.stats.score+=75,this.audio.playBlueberryPluck(3),this.spawnBurst(n.x,1.8,n.z,"#5c9bff",16),this.cb.onToast&&this.cb.onToast("🫐 Picked Evergreen Blueberries! +16 Stamina!","good")):e.type==="apple"&&(n.mesh.userData.fullModel&&n.mesh.userData.pickedModel&&(n.mesh.userData.fullModel.visible=!1,n.mesh.userData.pickedModel.visible=!0),n.mesh.userData.applesGroup&&(n.mesh.userData.applesGroup.visible=!1),n.mesh.userData.progressRing&&(n.mesh.userData.progressRing.visible=!1),t.stamina=Math.min(t.maxStamina,t.stamina+45),t.honeyBoostTimer=3.2,t.windedTimer=0,this.stats.score+=150,this.audio.playAppleCrunch(),this.spawnBurst(n.x,6.2,n.z,"#ff4757",22),this.cb.onToast&&this.cb.onToast("🍎 Climbed & picked Washington Apples! +45 Stamina & Speed Boost!","good")),this.stats.berriesCollected+=1,this.stats.combo+=1,this.stats.comboTimer=2.5,t.forageAction=null,this.checkWinCondition()}updateCollectiblesAndRescues(e){const t=this.player,n=this.stats.elapsed,i=St[t.dir],s=-i.fz,o=i.fx;for(const a of this.collectibles)if(!a.collected){if(a.foodType==="raspberry"){if(a.mesh.rotation.y+=1.8*e,a.mesh.position.y=a.baseY+Math.sin(n*3.4+a.phase)*.24,Math.hypot(t.x-a.x,t.z-a.z)<3.6&&t.y<3.9){a.collected=!0,a.mesh.userData.fullModel&&a.mesh.userData.pickedModel?(a.mesh.userData.fullModel.visible=!1,a.mesh.userData.pickedModel.visible=!0,a.mesh.position.y=0):a.mesh.visible=!1,this.stats.berriesCollected+=1,this.stats.combo+=1,this.stats.comboTimer=2.5;const c=(a.x-t.x)*s+(a.z-t.z)*o;t.swipeTimer=.36,t.swipeSide=c>=0?1:-1,t.stamina=Math.min(t.maxStamina,t.stamina+4),this.stats.score+=25,this.audio.playRaspberrySwipe(this.stats.combo),this.spawnBurst(a.x,1.3,a.z,"#ff3b7f",8),this.checkWinCondition()}}else if(a.foodType==="blueberry"||a.foodType==="apple"){if(a.mesh.userData.progressRing){const l=.94+Math.sin(n*4.5+a.phase)*.08;a.mesh.userData.progressRing.scale.setScalar(l)}const c=a.foodType==="apple"?4.9:4.4;!t.forageAction&&!t.isHiding&&!t.isDownhillSliding&&t.forageCancelCooldown<=0&&t.y<2.2&&Math.hypot(t.x-a.x,t.z-a.z)<c&&(t.forageAction={type:a.foodType,item:a,timer:0,duration:a.foodType==="apple"?1.6:.85,nextFxAt:.14,fxStep:0,startX:t.x,startZ:t.z,trunkX:a.x,trunkZ:a.z},t.isSliding=!1)}}for(const a of this.babyEntities){const c=a.id.charCodeAt(0);if(a.mesh.userData&&a.mesh.userData.wingL&&(a.mesh.userData.wingL.rotation.y=Math.sin(n*14+c)*.68,a.mesh.userData.wingR.rotation.y=-Math.sin(n*14+c)*.68),a.state==="waiting"&&(a.mesh.position.y=.18+Math.abs(Math.sin(n*4.5+c))*.55,a.mesh.rotation.y=Math.sin(n*2+c)*.6,Math.hypot(t.x-a.x,t.z-a.z)<4.4)){a.state="carried",a.beacon.visible=!1,this.henryRig.carryAnchor.add(a.mesh);const l=t.carriedBabies.length;a.mesh.position.set(l*.65-(l>0?.3:0),l*.2,0),a.mesh.scale.setScalar(.66),t.carriedBabies.push(a),this.audio.playBabyPickup(),this.spawnBurst(t.x,2.2,t.z,"#ff85c0",14),this.cb.onToast&&this.cb.onToast(`${a.species.emoji} Rescued ${a.species.name} (${a.species.status})! Run to its green Nest!`,"good")}}for(const a of Object.keys(this.nestEntities)){const c=this.nestEntities[a];if(c.parentMesh.userData&&c.parentMesh.userData.wingL&&(c.parentMesh.userData.wingL.rotation.y=Math.sin(n*12)*.6,c.parentMesh.userData.wingR.rotation.y=-Math.sin(n*12)*.6),c.parentMesh.position.y=.1+Math.abs(Math.sin(n*3.2))*.25,c.pillar.rotation.y+=e*.8,!c.reunited){const l=t.carriedBabies.findIndex(h=>h.id===a);if(l!==-1&&Math.hypot(t.x-c.x,t.z-c.z)<5.6){const h=t.carriedBabies.splice(l,1)[0];h.state="reunited",c.reunited=!0,c.pillar.visible=!1,c.group.add(h.mesh),h.mesh.scale.setScalar(.85),h.mesh.position.set(1.1,.15,.45),h.mesh.rotation.y=-.4,this.stats.babiesReunited+=1,this.stats.score+=300,t.stamina=t.maxStamina,t.windedTimer=0,this.audio.playBabyReunion(),this.spawnBurst(c.x,1.8,c.z,"#4dff9b",22),this.cb.onToast&&this.cb.onToast(`💚 ${h.species.name} reunited with Parent! Full Stamina restored!`,"good"),this.checkWinCondition()}}}}updateObstacles(e){const t=this.player;if(!(t.isHiding||t.forageAction||t.curSpeed<1))for(const n of this.obstacleItems){if(n.hitCooldown>0){n.hitCooldown-=e;continue}const i=Math.abs(t.x-n.x),s=Math.abs(t.z-n.z);let o=!1;if(n.type==="L"?(n.isHorizontal?i<1.8&&s<pe*.44:s<1.8&&i<pe*.44)&&t.y<1.1&&(o=!0):n.type==="V"?(n.isHorizontal?i<1.8&&s<pe*.44:s<1.8&&i<pe*.44)&&!t.isSliding&&(o=!0):n.type==="B"?Math.hypot(i,s)<2.6&&t.y<2&&(o=!0):n.type==="M"&&Math.hypot(i,s)<3&&t.y<.6&&(n.hitCooldown=1.6,t.mudSlowTimer=1.45,t.stamina=Math.max(0,t.stamina-10),this.audio.playStumble(),this.spawnBurst(t.x,.4,t.z,"#7a4f2a",10),this.cb.onToast&&this.cb.onToast("💦 Skunk-Cabbage Mud! Jump [Space] or glide [A/D]!","warn")),o){n.hitCooldown=1.4,t.stumbleTimer=.68,t.stamina=Math.max(0,t.stamina-16),this.audio.playStumble(),this.spawnBurst(t.x,1.4,t.z,"#ff9c42",12);const a=n.type==="L"?"Jump [Space] over nurse logs!":n.type==="V"?"Slide [S] under Vine Maple arches!":"Glide [A/D] around boulders!";this.cb.onToast&&this.cb.onToast(`💥 Oof! ${a}`,"warn")}}}updatePedestrians(e){if(!this.pedestrians||this.pedestrians.length===0)return;const t=this.player;for(const n of this.pedestrians){if(n.cooldown>0&&(n.cooldown-=e),n.prog+=n.speed/pe*e,n.prog>=1){n.curR=n.nextR,n.curC=n.nextC,n.prog=0;const a=[],c=(n.dir+2)%4;for(let h=0;h<4;h++)h!==c&&this.isWalkable(n.curR+St[h].dr,n.curC+St[h].dc)&&a.push(h);a.length===0?n.dir=c:(!a.includes(n.dir)||Math.random()<.4)&&(n.dir=a[Math.floor(Math.random()*a.length)]);const l=this.stepTile(n.curR,n.curC,n.dir);n.nextR=l.r,n.nextC=l.c}const i=St[n.dir],s=(n.curC+(n.nextC-n.curC)*n.prog)*pe,o=(n.curR+(n.nextR-n.curR)*n.prog)*pe;if(n.x=s+-i.fz*n.lateral,n.z=o+i.fx*n.lateral,n.yaw=ni(n.yaw,i.yaw,9*e),n.cycle+=e*9.5,n.mesh.position.set(n.x,n.mesh.userData.mixer?0:Math.abs(Math.sin(n.cycle))*.14,n.z),n.mesh.rotation.y=n.yaw,n.mesh.userData.mixer?n.mesh.userData.mixer.update(e):n.mesh.userData.legL&&(n.mesh.userData.legL.rotation.x=Math.sin(n.cycle)*.7,n.mesh.userData.legR.rotation.x=-Math.sin(n.cycle)*.7),!t.isHiding&&!t.isJumping&&n.cooldown<=0&&Math.hypot(t.x-n.x,t.z-n.z)<2.6){n.cooldown=3.5,t.stumbleTimer=Math.max(t.stumbleTimer,.25),this.audio.playCrowdGasp(),this.spawnBurst(n.x,2.2,n.z,"#ffe14d",8);const a=this.level.biomeKey==="sanjuan"?'⛴️ "BIGFOOT ON THE ISLAND!" Sightseer gasped & drew nearby Hunters!':'☕ "THAT’S BIGFOOT!" Pedestrian gasped & drew nearby Hunters!';this.cb.onToast&&this.cb.onToast(a,"warn");const c=this.addFootprintAt(t.x,t.z,t.visualYaw);for(const l of this.hunters)l.state==="patrol"&&Math.hypot(l.x-t.x,l.z-t.z)<82&&(l.state="tracking",l.trackId=c.id,l.trackLostTimer=0)}}}hasLineOfSight(e,t,n,i){const s=Math.hypot(n-e,i-t),o=Math.max(2,Math.ceil(s/(pe*.25)));for(let a=1;a<o;a++){const c=a/o,l=Math.round((e+(n-e)*c)/pe),h=Math.round((t+(i-t)*c)/pe);if(this.isOpaqueWall(h,l))return!1}return!0}updateHunters(e){const t=this.player,n=this.level;let i=!1;for(const s of this.hunters){if(s.state==="stunned"){s.stunTimer-=e,s.rig.stunGroup.visible=!0,s.rig.stunGroup.rotation.y+=e*4.5,s.rig.visionCone.visible=!1,s.rig.cameraGlow.visible=!1,s.rig.alertBeacon.visible=!1,s.rig.body.rotation.z=Math.sin(this.stats.elapsed*8)*.14,s.stunTimer<=0&&(s.state="patrol",s.rig.stunGroup.visible=!1,s.rig.body.rotation.z=0,s.rig.visionCone.visible=!0);continue}if(s.state==="fleeing"){i=!0,s.rig.visionCone.visible=!1,s.rig.cameraGlow.visible=!0,s.rig.cameraGlow.rotation.z+=e*6,s.rig.alertBeacon.visible=!0,s.rig.alertBeacon.material.color.set("#ff3b3b"),s.rig.alertBeacon.position.y=4.2+Math.sin(this.stats.elapsed*12)*.28,s.rig.armsPivot.rotation.x=Ce.lerp(s.rig.armsPivot.rotation.x,-1.65,10*e);const a=n.hunterFleeSpeed;if(s.escapePath&&s.escapeIdx<s.escapePath.length){const c=s.escapePath[s.escapeIdx],l=c.c*pe,h=c.r*pe,u=l-s.x,f=h-s.z,d=Math.hypot(u,f);d<a*e+.5?(s.x=l,s.z=h,s.curR=c.r,s.curC=c.c,s.escapeIdx+=1):(s.x+=u/d*a*e,s.z+=f/d*a*e,s.yaw=ni(s.yaw,Math.atan2(u,f),14*e))}if(s.runCycle+=e*18,s.rig.legL.rotation.x=Math.sin(s.runCycle)*1.1,s.rig.legR.rotation.x=-Math.sin(s.runCycle)*1.1,s.rig.root.position.set(s.x,Math.abs(Math.sin(s.runCycle))*.25,s.z),s.rig.root.rotation.y=s.yaw,!t.isHiding&&Math.hypot(t.x-s.x,t.z-s.z)<5.6){s.state="stunned",s.stunTimer=6.5,s.focusProgress=0,s.escapePath=null,s.trackId=null,s.rig.armsPivot.rotation.x=0,s.nextR=s.curR,s.nextC=s.curC,s.prog=1,this.stats.camerasStolen+=1,this.stats.score+=500,t.stamina=Math.min(t.maxStamina,t.stamina+35),this.cameraShake=Math.max(this.cameraShake,.32),this.audio.playCameraSteal(),this.spawnBurst(s.x,2.2,s.z,"#ffe14d",26),this.cb.onCameraStolen&&this.cb.onCameraStolen();continue}if(s.targetCar&&Math.hypot(s.x-s.targetCar.x,s.z-s.targetCar.z)<5.4){this.triggerGameOver(s.targetCar);return}continue}s.rig.armsPivot.rotation.x=Ce.lerp(s.rig.armsPivot.rotation.x,0,10*e),s.rig.cameraGlow.visible=!1,s.rig.visionCone.visible=!0;let o=!1;if(!t.isHiding){const a=t.x-s.x,c=t.z-s.z,l=Math.hypot(a,c);if(l<s.visionRange){const h=Math.atan2(a,c);(Math.abs((h-s.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)<=s.visionAngle||l<5.8)&&this.hasLineOfSight(s.x,s.z,t.x,t.z)&&(o=!0)}}if(o){if(s.state="focusing",s.trackId=null,s.yaw=ni(s.yaw,Math.atan2(t.x-s.x,t.z-s.z),9*e),s.focusProgress=Math.min(1,s.focusProgress+n.hunterFocusRate*e),s.rig.visionMat.color.set("#ff3b3b"),s.rig.visionMat.opacity=.34+Math.sin(this.stats.elapsed*18)*.1,s.rig.alertBeacon.visible=!0,s.rig.alertBeacon.material.color.set("#ff3b3b"),s.focusBeepCooldown-=e,s.focusBeepCooldown<=0&&(this.audio.playFocusBeep(s.focusProgress),s.focusBeepCooldown=Math.max(.11,.34-s.focusProgress*.22)),s.focusProgress>=1){s.state="fleeing",s.focusProgress=0;const a=Math.round(s.z/pe),c=Math.round(s.x/pe),{path:l,targetCar:h}=this.computeEscapePath(a,c);s.escapePath=l,s.escapeIdx=Math.min(1,l.length-1),s.escapeTotalTiles=Math.max(1,l.length-1),s.targetCar=h,this.stats.photosTaken+=1,this.cameraShake=Math.max(this.cameraShake,.35),this.audio.playCameraSnap(),this.spawnBurst(s.x,2.5,s.z,"#ffffff",20),this.cb.onPhotoSnapped&&this.cb.onPhotoSnapped()}}else{if(s.focusProgress=Math.max(0,s.focusProgress-1.1*e),s.state!=="tracking"){let a=null,c=11.5;for(const l of this.footprints){if(l.age>17)continue;const h=Math.hypot(l.x-s.x,l.z-s.z);h<c&&this.hasLineOfSight(s.x,s.z,l.x,l.z)&&(c=h,a=l)}a&&(s.state="tracking",s.trackId=a.id,s.trackLostTimer=0,this.audio.playTrackAlert(),this.cb.onToast&&this.cb.onToast("👣 A Hunter spotted your Bigfoot tracks and is following them!","warn"))}if(s.state==="tracking"){s.rig.visionMat.color.set("#ff9f1c"),s.rig.visionMat.opacity=.3,s.rig.alertBeacon.visible=!0,s.rig.alertBeacon.material.color.set("#ff9f1c");let a=this.footprints.find(c=>c.id>s.trackId&&Math.hypot(c.x-s.x,c.z-s.z)<pe*1.5&&this.hasLineOfSight(s.x,s.z,c.x,c.z));if(a||(a=this.footprints.find(c=>c.id===s.trackId)),a){const c=a.x-s.x,l=a.z-s.z,h=Math.hypot(c,l);if(h<2.4)s.trackId=a.id,this.footprints.find(f=>f.id>s.trackId&&Math.hypot(f.x-s.x,f.z-s.z)<pe*1.35&&this.hasLineOfSight(s.x,s.z,f.x,f.z))||(s.trackLostTimer+=e,s.trackLostTimer>1.2&&(s.state="patrol",s.trackId=null,s.curR=Math.round(s.z/pe),s.curC=Math.round(s.x/pe),s.nextR=s.curR,s.nextC=s.curC,s.prog=1));else{s.trackLostTimer=0;const u=n.hunterTrackSpeed||n.hunterPatrolSpeed*1.25,f=s.x+c/h*u*e,d=s.z+l/h*u*e;this.isWalkable(Math.round(d/pe),Math.round(f/pe))?(s.x=f,s.z=d):(s.state="patrol",s.trackId=null),s.yaw=ni(s.yaw,Math.atan2(c,l),11*e),s.runCycle+=e*12.5}}else s.state="patrol",s.trackId=null,s.curR=Math.round(s.z/pe),s.curC=Math.round(s.x/pe),s.nextR=s.curR,s.nextC=s.curC,s.prog=1}else{s.state="patrol",s.rig.visionMat.color.set("#ffe066"),s.rig.visionMat.opacity=.22,s.rig.alertBeacon.visible=!1;const a=n.hunterPatrolSpeed;if(s.prog+=a/pe*e,s.prog>=1){s.curR=s.nextR,s.curC=s.nextC,s.prog=0;const c=(s.dir+2)%4,l=[];for(let u=0;u<4;u++)u!==c&&this.isWalkable(s.curR+St[u].dr,s.curC+St[u].dc)&&l.push(u);l.length===0?s.dir=c:l.includes(s.dir)&&Math.random()<.55||(s.dir=l[Math.floor(Math.random()*l.length)]);const h=this.stepTile(s.curR,s.curC,s.dir);s.nextR=h.r,s.nextC=h.c}s.x=(s.curC+(s.nextC-s.curC)*s.prog)*pe,s.z=(s.curR+(s.nextR-s.curR)*s.prog)*pe,s.yaw=ni(s.yaw,St[s.dir].yaw,8*e),s.runCycle+=e*9.5}}if(s.rig.mixer){const a=s.state==="focusing"?.15:s.state==="fleeing"?1.55:s.state==="tracking"?1.25:1;s.rig.mixer.update(e*a)}else s.rig.legL.rotation.x=Math.sin(s.runCycle)*(s.state==="focusing"?.1:.75),s.rig.legR.rotation.x=-Math.sin(s.runCycle)*(s.state==="focusing"?.1:.75);s.rig.root.position.set(s.x,0,s.z),s.rig.root.rotation.y=s.yaw}for(const s of this.carEntities)s.dangerBeacon.visible=i;i&&(this.stats.chasePulseTimer-=e,this.stats.chasePulseTimer<=0&&(this.audio.playChasePulse(),this.stats.chasePulseTimer=.42))}updateProps(e){const t=this.stats.elapsed;for(const n of this.animatedProps)if(n.type==="jeep")n.jeep.radarPivot.rotation.y+=e*2.2;else if(n.type==="spinY")n.mesh.rotation.z+=e*n.speed;else if(n.type==="spinBeacon")n.mesh.rotation.y+=e*n.speed;else if(n.type==="orca"){n.angle+=e*n.speed;const i=Math.sin(t*1.45+n.phase),s=Math.cos(t*1.45+n.phase);n.mesh.position.x=Math.cos(n.angle)*n.orbitRadius,n.mesh.position.z=Math.sin(n.angle)*n.orbitRadius,n.mesh.position.y=-2.2+i*5.8,n.mesh.rotation.y=n.speed>0?-n.angle:-n.angle+Math.PI,n.mesh.rotation.x=-s*.42}else if(n.type==="steam"){const i=(t*n.speed+n.phase)%1;n.mesh.position.y=n.baseY+i*26,n.mesh.position.x=n.baseX+Math.sin(t*1.2+n.phase*5)*6+i*12,n.mesh.scale.setScalar(.65+i*1.25),n.mesh.material&&(n.mesh.material.opacity=Math.max(.05,.78*(1-i)))}else if(n.type==="monorail")n.angle+=e*n.speed,n.mesh.position.x=Math.cos(n.angle)*n.radius,n.mesh.position.z=Math.sin(n.angle)*n.radius,n.mesh.rotation.y=-n.angle;else if(n.type==="ferry")n.angle+=e*n.speed,n.mesh.position.x=Math.cos(n.angle)*n.orbitRadius,n.mesh.position.z=Math.sin(n.angle)*n.orbitRadius,n.mesh.rotation.y=n.speed>0?-n.angle:-n.angle+Math.PI;else if(n.type==="ripple"){const i=.8+(t*.7+n.phase)%1*.7;n.mesh.scale.setScalar(i)}else if(n.type==="surf"){const i=Math.sin(t*2.1+n.phase);n.axis==="x"?n.mesh.position.x=n.baseX+i*1.45:n.mesh.position.z=n.baseZ+i*1.45,n.mesh.material&&(n.mesh.material.opacity=.42+(i*.5+.5)*.36)}else if(n.type==="ambientMotes")for(const i of n.motes)i.fall?(i.mesh.position.y-=i.speed*e,i.mesh.position.x+=Math.sin(t*1.5+i.phase)*n.drift*e,i.mesh.rotation.z+=e*1.8,i.mesh.position.y<.3&&(i.mesh.position.y=15+Math.random()*5,i.mesh.position.x=Math.random()*n.maxW)):(i.mesh.position.y+=Math.sin(t*i.speed+i.phase)*.75*e,i.mesh.position.x+=Math.cos(t*.7+i.phase)*n.drift*.35*e,i.mesh.position.z+=Math.sin(t*.65+i.phase*1.3)*n.drift*.35*e);else if(n.type==="snow")for(const i of n.flakes)i.mesh.position.y-=i.speed*e,i.mesh.position.x+=Math.sin(t*1.8+i.drift)*1.8*e,i.mesh.position.y<.2&&(i.mesh.position.y=42,i.mesh.position.x=Math.random()*n.maxW);for(const n of this.hidingTreeSpots)if(n.ring){const i=this.player.nearHideSpot===n;n.ring.scale.setScalar(i?1.15+Math.sin(t*9)*.1:.95+Math.sin(t*3)*.05)}}spawnBurst(e,t,n,i,s=10){const o=new Re(.22,6,6),a=new Pe({color:i});for(let c=0;c<s;c++){const l=new P(o,a);l.position.set(e,t,n),this.scene.add(l),this.particles.push({mesh:l,vx:(Math.random()-.5)*10,vy:3+Math.random()*7,vz:(Math.random()-.5)*10,life:.45+Math.random()*.35})}}updateParticles(e){for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),this.particles.splice(t,1);continue}n.mesh.position.x+=n.vx*e,n.mesh.position.y+=n.vy*e,n.mesh.position.z+=n.vz*e,n.vy-=18*e,n.mesh.scale.setScalar(Math.max(.01,n.life*1.4))}}updateCamera(e){var g;const t=this.player,n=!!(this.keys.ShiftLeft||this.keys.ShiftRight||this.sprintToggled)&&t.isMoving&&!t.isHiding&&t.windedTimer<=0&&t.stamina>1;this.sunLight&&(this.sunLight.position.set(t.x+56,118,t.z+44),this.sunLight.target.position.set(t.x,0,t.z)),this.cameraYaw=ni(this.cameraYaw,St[t.dir].yaw,8*e);const i=Math.sin(this.cameraYaw),s=Math.cos(this.cameraYaw),o=t.curSpeed>2&&!t.isJumping&&!t.isSliding&&!t.isDownhillSliding?Math.abs(Math.sin(t.runCycle))*.36:0,a=((g=t.forageAction)==null?void 0:g.type)==="apple"?14.2:t.isHiding?9.8:n||t.isDownhillSliding?13.2:11.4,c=(t.isHiding?5.6:6.6)+t.y*.48+o;let l=0,h=0;t.stumbleTimer>.25&&(this.cameraShake=Math.max(this.cameraShake,.22)),this.cameraShake>.005&&(l=(Math.random()-.5)*this.cameraShake*1.4,h=(Math.random()-.5)*this.cameraShake*1.1,this.cameraShake=Math.max(0,this.cameraShake-e*1.5));const u=new L(t.x-i*a+l,c+h,t.z-s*a);this.camera.position.lerp(u,10*e);const f=new L(t.x+i*10.5,2.5+t.y*.45,t.z+s*10.5);this.camera.lookAt(f);const d=t.isDownhillSliding?76:n?72:64;Math.abs(this.camera.fov-d)>.1&&(this.camera.fov=Ce.lerp(this.camera.fov,d,7*e),this.camera.updateProjectionMatrix())}checkWinCondition(){if(!this.stats.finished&&this.stats.berriesCollected>=this.stats.berriesTotal&&this.stats.babiesReunited>=this.stats.babiesTotal){this.stats.finished=!0,this.audio.playVictory();let e=1;const t=this.stats.elapsed<=this.level.parTime,n=this.stats.photosTaken===0;(t||n)&&(e=2),t&&(n||this.stats.camerasStolen>0)&&(e=3);const i=Math.max(0,Math.round((this.level.parTime-this.stats.elapsed)*10));this.stats.score+=i,this.cb.onLevelComplete&&this.cb.onLevelComplete({levelId:this.level.id,stars:e,score:this.stats.score,elapsed:this.stats.elapsed,parTime:this.level.parTime,photosTaken:this.stats.photosTaken,camerasStolen:this.stats.camerasStolen})}}triggerGameOver(e){this.stats.finished||(this.stats.finished=!0,this.audio.playCarEscape(),this.spawnBurst(e.x,1.5,e.z,"#cccccc",18),this.cb.onGameOver&&this.cb.onGameOver({levelId:this.level.id,score:this.stats.score,berriesCollected:this.stats.berriesCollected,berriesTotal:this.stats.berriesTotal,babiesReunited:this.stats.babiesReunited,babiesTotal:this.stats.babiesTotal}))}emitHUD(){if(!this.cb.onHUDUpdate)return;const e=this.player;let t=0,n=null,i=!1;for(const a of this.hunters)a.focusProgress>t&&(t=a.focusProgress),a.state==="fleeing"&&(n=a),a.state==="tracking"&&(i=!0);let s=0,o=0;n&&n.escapePath&&(s=1-Math.max(0,n.escapePath.length-n.escapeIdx)/Math.max(1,n.escapeTotalTiles),o=Math.round(Math.hypot(e.x-n.x,e.z-n.z))),this.cb.onHUDUpdate({levelName:this.level.name,biomeKey:this.level.biomeKey,berriesCollected:this.stats.berriesCollected,berriesTotal:this.stats.berriesTotal,babiesReunited:this.stats.babiesReunited,babiesTotal:this.stats.babiesTotal,score:this.stats.score,elapsed:this.stats.elapsed,stamina:e.stamina,winded:e.windedTimer>0,honeyBoost:e.honeyBoostTimer>0,isMoving:e.isMoving,isHiding:e.isHiding,isUphill:e.isUphill,isDownhillSliding:e.isDownhillSliding,forageAction:e.forageAction?{type:e.forageAction.type,progress:Math.min(1,e.forageAction.timer/Math.max(.01,e.forageAction.duration))}:null,nearHideTree:!!e.nearHideSpot,blockedAhead:e.curR===e.nextR&&e.curC===e.nextC&&!e.isHiding,canTurnLeft:this.isWalkable(e.curR+St[(e.dir+3)%4].dr,e.curC+St[(e.dir+3)%4].dc),canTurnRight:this.isWalkable(e.curR+St[(e.dir+1)%4].dr,e.curC+St[(e.dir+1)%4].dc),queuedTurn:e.queuedTurn,carriedBabies:e.carriedBabies.map(a=>a.species),maxFocus:t,isTracking:i&&!n,isChasing:!!n,chaseProgress:s,hunterDist:o})}}const fh="squatch_out_progress_v2",cv=`
<svg width="20" height="20" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:4px">
  <circle cx="12" cy="12" r="11" fill="#5c341e" stroke="#1f1008" stroke-width="2"/>
  <path d="M7 6 L12 2 L17 6" fill="#8a5836"/>
  <ellipse cx="12" cy="15" rx="6" ry="3.2" fill="#d5b597"/>
  <path d="M6 9 L11 10.5 M18 9 L13 10.5" stroke="#261308" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="9" cy="11.2" r="1.6" fill="#b4d6af"/>
  <circle cx="15" cy="11.2" r="1.6" fill="#b4d6af"/>
  <rect x="8.8" y="14.5" width="1.8" height="2.6" rx="0.5" fill="#fff9ee"/>
  <rect x="13.4" y="14.5" width="1.8" height="2.6" rx="0.5" fill="#fff9ee"/>
</svg>`;class lv{constructor(e,t,n){this.container=e,this.onStartLevel=t,this.audio=n,this.unlockAll=!1,this.selectedLevelId=1,this.progress=this.loadProgress()}loadProgress(){try{const e=localStorage.getItem(fh);if(e){const t=JSON.parse(e);return{unlockedUpTo:Math.max(1,Math.min(Pt.length,t.unlockedUpTo||1)),stars:t.stars||{},bestScores:t.bestScores||{}}}}catch{}return{unlockedUpTo:1,stars:{},bestScores:{}}}saveProgress(){try{localStorage.setItem(fh,JSON.stringify(this.progress))}catch{}}recordCompletion(e,t,n){const i=this.progress.stars[e]||0,s=this.progress.bestScores[e]||0;this.progress.stars[e]=Math.max(i,t),this.progress.bestScores[e]=Math.max(s,n),e>=this.progress.unlockedUpTo&&e<Pt.length&&(this.progress.unlockedUpTo=e+1),this.selectedLevelId=Math.min(Pt.length,e+1),this.saveProgress()}getTotalStars(){return Object.values(this.progress.stars).reduce((e,t)=>e+t,0)}isUnlocked(e){return this.unlockAll||e<=this.progress.unlockedUpTo}render(){const e=this.getTotalStars(),t=Pt.length*3,n=Pt.find(u=>u.id===this.selectedLevelId)||Pt[0],i=_h(n);let s=`M ${Pt[0].mapPos.x} ${Pt[0].mapPos.y}`;for(let u=1;u<Pt.length;u++){const f=Pt[u-1].mapPos,d=Pt[u].mapPos,g=(f.x+d.x)/2,x=(f.y+d.y)/2-4;s+=` Q ${g} ${x} ${d.x} ${d.y}`}const o=Math.min(Pt.length,this.progress.unlockedUpTo),a=i.foodTiles.filter(u=>u.foodType==="blueberry").length,c=i.foodTiles.filter(u=>u.foodType==="apple").length,l=i.babies.map(u=>`
        <div class="species-pill" title="${u.species.scientific} — ${u.species.fact}">
          <span>${u.species.emoji} <strong>${u.species.name}</strong></span>
          <small>${u.species.status}</small>
        </div>`).join("");this.container.innerHTML=`
      <div class="map-topbar">
        <button class="btn btn-wood" id="btn-map-back">← Title</button>
        <div class="map-title-group">
          <h2>🌲 Western Washington Adventure Map</h2>
          <span class="map-subtitle">Explore 7 Pacific Northwest regions &amp; save 20 Endangered Washington Species!</span>
        </div>
        <div class="map-topbar-right">
          <label class="unlock-toggle" title="Unlock all 7 Washington regions for immediate play">
            <input type="checkbox" id="toggle-unlock-all" ${this.unlockAll?"checked":""} />
            <span>Unlock All</span>
          </label>
          <div class="star-bank">⭐ ${e} / ${t}</div>
        </div>
      </div>

      <div class="map-stage-wrapper">
        <div class="map-canvas-frame">
          <img src="./assets/world_map_bg.jpg" alt="Cartoon Western Washington Adventure Map" class="map-bg-img" />
          <svg class="map-trail-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="${s}" class="trail-path-shadow" />
            <path d="${s}" class="trail-path-line" />
          </svg>

          ${Pt.map(u=>{const f=this.isUnlocked(u.id),d=this.progress.stars[u.id]||0,g=u.id===this.selectedLevelId,x=u.id===o,m=[1,2,3].map(p=>`<span class="node-star ${d>=p?"earned":""}">★</span>`).join("");return`
              <button
                class="map-node ${f?"unlocked":"locked"} ${g?"selected":""} ${x?"frontier":""}"
                data-level-id="${u.id}"
                style="left: ${u.mapPos.x}%; top: ${u.mapPos.y}%;"
                title="Stage ${u.id}: ${u.name}"
              >
                ${x?`<div class="henry-pin">${cv}Henry</div>`:""}
                <div class="node-stump">
                  <span class="node-num">${f?u.id:"🔒"}</span>
                </div>
                <div class="node-stars">${m}</div>
                <div class="node-label">${u.name}</div>
              </button>
            `}).join("")}
        </div>

        <aside class="level-preview-card">
          <div class="preview-scroll-body">
            <div class="preview-header">
              <span class="badge-level">Stage ${n.id}</span>
              <span class="badge-diff diff-${n.difficulty.toLowerCase()}">${n.difficulty}</span>
            </div>
            <h3>${n.name}</h3>
            <p class="preview-sub">${n.subtitle}</p>
            <p class="preview-desc">${n.description}</p>

            ${n.specialMechanic?`<div class="preview-mechanic">✨ ${n.specialMechanic}</div>`:""}

            <div class="preview-species-section">
              <div class="species-hdr">🐾 Endangered WA Wildlife (${i.babies.length}):</div>
              <div class="preview-species-list">${l}</div>
            </div>

            <div class="preview-stats">
              <div class="pstat"><span>🗺️ Maze</span><strong>${i.rows}×${i.cols}</strong></div>
              <div class="pstat"><span>📸 Hunters</span><strong>${i.hunters.length}</strong></div>
              <div class="pstat"><span>🫐 Blueberries</span><strong>${a}</strong></div>
              <div class="pstat"><span>🍎 Apple Trees</span><strong>${c}</strong></div>
              <div class="pstat"><span>🚙 Jeeps</span><strong>${i.cars.length}</strong></div>
              <div class="pstat"><span>🏆 Best</span><strong>${this.progress.bestScores[n.id]||0}</strong></div>
            </div>
          </div>

          <button
            class="btn btn-primary btn-play-stage"
            id="btn-play-selected-stage"
            ${this.isUnlocked(n.id)?"":"disabled"}
          >
            ${this.isUnlocked(n.id)?`▶ RUN STAGE ${n.id}`:"🔒 Complete Earlier Stage"}
          </button>
        </aside>
      </div>
    `,this.container.querySelector("#btn-map-back").addEventListener("click",()=>{this.audio.playClick(),document.dispatchEvent(new CustomEvent("squatch:show-title"))}),this.container.querySelector("#toggle-unlock-all").addEventListener("change",u=>{this.audio.playClick(),this.unlockAll=u.target.checked,this.render()}),this.container.querySelectorAll(".map-node").forEach(u=>{u.addEventListener("click",()=>{const f=Number(u.dataset.levelId);this.audio.playClick(),this.selectedLevelId===f&&this.isUnlocked(f)?this.onStartLevel(Pt.find(d=>d.id===f)):(this.selectedLevelId=f,this.render())})});const h=this.container.querySelector("#btn-play-selected-stage");h&&!h.disabled&&h.addEventListener("click",()=>{this.audio.playClick(),this.onStartLevel(n)})}}const hv=vu().catch(()=>null),uv=Vx().catch(()=>null),Tc={title:document.getElementById("screen-title"),map:document.getElementById("screen-map"),game:document.getElementById("screen-game")},gn={pause:document.getElementById("modal-pause"),victory:document.getElementById("modal-victory"),gameover:document.getElementById("modal-gameover"),gallery:document.getElementById("modal-gallery"),howto:document.getElementById("modal-howto")},He={levelName:document.getElementById("hud-level-name"),berries:document.getElementById("hud-berries"),babies:document.getElementById("hud-babies"),score:document.getElementById("hud-score"),time:document.getElementById("hud-time"),staminaFill:document.getElementById("hud-stamina-fill"),staminaLabel:document.getElementById("hud-stamina-label"),forageShell:document.getElementById("forage-shell"),forageFill:document.getElementById("forage-fill"),forageLabel:document.getElementById("forage-label"),topCenter:document.getElementById("hud-top-center"),minimapBox:document.getElementById("minimap-box"),btnMinimapExpand:document.getElementById("btn-minimap-expand"),trackBanner:document.getElementById("track-banner"),chaseBanner:document.getElementById("chase-banner"),chaseFill:document.getElementById("chase-bar-fill"),chaseDist:document.getElementById("chase-dist-label"),viewfinder:document.getElementById("camera-viewfinder"),viewfinderFill:document.getElementById("viewfinder-fill"),flashOverlay:document.getElementById("camera-flash"),polaroidPopup:document.getElementById("polaroid-popup"),promptArea:document.getElementById("hud-prompts"),toastBox:document.getElementById("hud-toast"),btnMute:document.getElementById("btn-hud-mute"),btnOpacity:document.getElementById("btn-hud-opacity"),btnMapSize:document.getElementById("btn-hud-mapsize")},Et=new bu,dv=document.getElementById("minimap-canvas"),Xr=new Tu(dv);let vs=Pt[0],Jo=null,Qo=0;const ph=[.78,.52,.94];let Qr=0;const Ec=["compact","large","expanded"];function Ac(){const r=Ec[Qr];if(He.topCenter.classList.remove("mode-large","mode-expanded"),He.minimapBox.classList.remove("mode-large","mode-expanded"),r==="compact")Xr.resize(216,172),He.btnMinimapExpand.textContent="🔍 Large [M]";else if(r==="large")He.topCenter.classList.add("mode-large"),He.minimapBox.classList.add("mode-large"),Xr.resize(336,266),He.btnMinimapExpand.textContent="🔍 Full [M]";else{He.topCenter.classList.add("mode-expanded"),He.minimapBox.classList.add("mode-expanded");const e=Math.min(540,Math.round(window.innerWidth*.62)),t=Math.min(410,Math.round(window.innerHeight*.5));Xr.resize(e,t),He.btnMinimapExpand.textContent="🔍 Compact [M]"}}let mh=0;function ir(){const r=performance.now();r-mh<150||(mh=r,Qr=(Qr+1)%Ec.length,Ac())}window.addEventListener("resize",()=>{Ec[Qr]==="expanded"&&Ac()});function ys(r){Object.entries(Tc).forEach(([e,t])=>{t.classList.toggle("active",e===r)})}function fi(){Object.values(gn).forEach(r=>r.classList.remove("active"))}function qr(r,e="info"){He.toastBox.textContent=r,He.toastBox.className=`hud-toast show toast-${e}`,Jo&&clearTimeout(Jo),Jo=setTimeout(()=>{He.toastBox.classList.remove("show")},2900)}function ea(r){const e=Math.floor(r/60),t=Math.floor(r%60);return`${e}:${t.toString().padStart(2,"0")}`}const fv=document.getElementById("game-canvas"),ot=new av(fv,Xr,Et,{onToast:(r,e)=>qr(r,e),onToggleMapSize:()=>{Et.playClick(),ir()},onPhotoSnapped:()=>{He.flashOverlay.classList.remove("flash-go"),He.flashOverlay.offsetWidth,He.flashOverlay.classList.add("flash-go"),He.polaroidPopup.classList.add("show"),setTimeout(()=>He.polaroidPopup.classList.remove("show"),2600),qr("📸 SNAP! Hunter got your photo! Hold [W]+[Shift] & tackle them before their Jeep!","danger")},onCameraStolen:()=>{qr("🎉 YOINK! CAMERA STOLEN & PHOTO DELETED! +500 PTS!","good")},onTogglePause:()=>{if(gn.victory.classList.contains("active")||gn.gameover.classList.contains("active"))return;const r=!ot.paused;ot.setPaused(r),gn.pause.classList.toggle("active",r)},onLevelComplete:r=>{Ms.recordCompletion(r.levelId,r.stars,r.score),document.getElementById("victory-title").textContent=`Stage ${r.levelId} Complete!`,document.getElementById("victory-stars").innerHTML=[1,2,3].map(n=>`<span class="big-star ${r.stars>=n?"earned":""}">★</span>`).join(""),document.getElementById("victory-stats").innerHTML=`
      <div><span>Score</span><strong>${r.score}</strong></div>
      <div><span>Time</span><strong>${ea(r.elapsed)} (Par ${ea(r.parTime)})</strong></div>
      <div><span>Cameras Stolen</span><strong>${r.camerasStolen}</strong></div>
      <div><span>Stealth Bonus</span><strong>${r.photosTaken===0?"Unseen Legend!":`${r.photosTaken} Snap(s)`}</strong></div>
    `;const e=document.getElementById("btn-victory-next"),t=r.levelId<Pt.length;e.style.display=t?"inline-flex":"none",gn.victory.classList.add("active")},onGameOver:r=>{document.getElementById("gameover-stats").innerHTML=`
      <div><span>PNW Food</span><strong>${r.berriesCollected} / ${r.berriesTotal}</strong></div>
      <div><span>Endangered Animals Saved</span><strong>${r.babiesReunited} / ${r.babiesTotal}</strong></div>
      <div><span>Score</span><strong>${r.score}</strong></div>
    `,gn.gameover.classList.add("active")},onHUDUpdate:r=>{if(He.levelName.textContent=`Stage ${vs.id}: ${r.levelName}`,He.berries.textContent=`${r.berriesCollected} / ${r.berriesTotal}`,He.babies.textContent=`${r.babiesReunited} / ${r.babiesTotal}`,He.score.textContent=r.score,He.time.textContent=ea(r.elapsed),r.forageAction){He.forageShell.classList.add("active");const n=Math.round(r.forageAction.progress*100);He.forageFill.style.width=`${n}%`,He.forageFill.className=`forage-fill ${r.forageAction.type}`,He.forageLabel.textContent=r.forageAction.type==="apple"?`🍎 Climbing Washington Apple Tree... ${n}% ([Space] to jump off)`:`🫐 Picking Evergreen Blueberries... ${n}% ([Space] to cancel)`}else He.forageShell.classList.remove("active");const e=Math.max(0,Math.min(100,Math.round(r.stamina)));He.staminaFill.style.width=`${e}%`,He.staminaFill.className="stamina-fill"+(r.winded?" winded":r.isHiding?" recharging":r.honeyBoost?" boosted":e<26?" low":""),He.staminaLabel.textContent=r.winded?"WINDED! Catch your breath...":r.isHiding?`🌲 HIDDEN — Recharging Stamina (${e}%)`:r.honeyBoost?`🍎 APPLE SPEED BOOST! (${e}%)`:`⚡ STAMINA ${e}% — Hold [W] Run, [A/D] Glide`,r.maxFocus>.02?(He.viewfinder.classList.add("active"),He.viewfinderFill.style.width=`${Math.round(r.maxFocus*100)}%`):He.viewfinder.classList.remove("active"),He.trackBanner&&He.trackBanner.classList.toggle("active",!!r.isTracking),r.isChasing?(He.chaseBanner.classList.add("active"),He.chaseFill.style.width=`${Math.min(100,Math.round(r.chaseProgress*100))}%`,He.chaseDist.textContent=`Hunter ${r.hunterDist}m away — Tackle to steal camera!`):He.chaseBanner.classList.remove("active");const t=[];if(r.isDownhillSliding?t.push('<span class="prompt-chip chip-slope">🏂 UNSTOPPABLE DOWNHILL SNOW SLIDE! Glide [A/D] &amp; Jump [Space]!</span>'):r.isUphill&&t.push('<span class="prompt-chip chip-turn">⛰️ Steep Uphill Slowdown — Hold [Shift] to power up!</span>'),r.blockedAhead&&!r.forageAction){const n=[];r.canTurnLeft&&n.push("[Q] Turn Left"),r.canTurnRight&&n.push("[E] Turn Right"),n.push("[X] Turn Around"),t.push(`<span class="prompt-chip chip-turn">🧭 Corner! Press ${n.join(" • ")}</span>`)}else!r.isMoving&&!r.isHiding&&!r.forageAction&&r.elapsed<7&&t.push('<span class="prompt-chip chip-turn">🦶 Hold [W/↑] Forward • Hold [A/D] Glide Smoothly!</span>');if(r.isHiding?t.push('<span class="prompt-chip chip-safe">🌲 HIDING BEHIND TREE — Press [F] or [W] to run!</span>'):r.nearHideTree&&t.push('<span class="prompt-chip chip-hide">🌲 Press [F] to HIDE Behind Tree!</span>'),r.queuedTurn===-1?t.push('<span class="prompt-chip chip-turn">↰ TURN LEFT QUEUED</span>'):r.queuedTurn===1&&t.push('<span class="prompt-chip chip-turn">↱ TURN RIGHT QUEUED</span>'),r.carriedBabies.length>0){const n=r.carriedBabies.map(i=>`${i.emoji} ${i.name}`).join(", ");t.push(`<span class="prompt-chip chip-baby">Carrying ${n} → Green Parent Nest!</span>`)}He.promptArea.innerHTML=t.join("")}});let gh=0;async function Li(r){const e=++gh;vs=r,document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur(),fi(),ys("game"),ot.handleResize(),Ac(),await Promise.allSettled([hv,uv]),e===gh&&(ot.loadLevel(r),qr(`🌲 ${r.name}: ${r.specialMechanic||"Hold [W] to run, [A/D] to glide!"}`,"info"))}window.addEventListener("keydown",r=>{r.code==="Escape"&&!ot.running&&(gn.gallery.classList.contains("active")||gn.howto.classList.contains("active"))&&(r.preventDefault(),fi())});const Ms=new lv(Tc.map,Li,Et);window.__SQUATCH_GAME__={engine:ot,levelMap:Ms,LEVELS:Pt,startLevel:Li,cycleMapSize:ir};document.addEventListener("squatch:show-title",()=>{ot.stop(),fi(),ys("title")});document.getElementById("btn-title-play").addEventListener("click",()=>{Et.ensureContext(),Et.playClick(),Ms.render(),ys("map")});document.getElementById("btn-title-quick").addEventListener("click",()=>{Et.ensureContext(),Et.playClick(),Li(Pt[0])});document.getElementById("btn-title-gallery").addEventListener("click",()=>{Et.playClick(),gn.gallery.classList.add("active")});document.getElementById("btn-title-howto").addEventListener("click",()=>{Et.playClick(),gn.howto.classList.add("active")});document.querySelectorAll("[data-close-modal]").forEach(r=>{r.addEventListener("click",()=>{Et.playClick(),fi(),Tc.game.classList.contains("active")&&ot.running&&!ot.stats.finished&&ot.setPaused(!1)})});He.btnMute.addEventListener("click",()=>{const r=Et.toggleMute();He.btnMute.textContent=r?"🔇":"🔊"});He.btnOpacity.addEventListener("click",()=>{Et.playClick(),Qo=(Qo+1)%ph.length,He.minimapBox.style.opacity=ph[Qo]});He.btnMapSize.addEventListener("click",()=>{Et.playClick(),ir()});He.btnMinimapExpand.addEventListener("click",r=>{r.stopPropagation(),Et.playClick(),ir()});document.getElementById("btn-hud-pause").addEventListener("click",()=>{Et.playClick(),ot.setPaused(!0),gn.pause.classList.add("active")});document.getElementById("btn-pause-resume").addEventListener("click",()=>{Et.playClick(),fi(),ot.setPaused(!1)});document.getElementById("btn-pause-restart").addEventListener("click",()=>{Et.playClick(),Li(vs)});document.getElementById("btn-pause-map").addEventListener("click",()=>{Et.playClick(),ot.stop(),fi(),Ms.render(),ys("map")});document.getElementById("btn-victory-next").addEventListener("click",()=>{Et.playClick();const r=Pt.find(e=>e.id===vs.id+1);r&&Li(r)});document.getElementById("btn-victory-replay").addEventListener("click",()=>{Et.playClick(),Li(vs)});document.getElementById("btn-victory-map").addEventListener("click",()=>{Et.playClick(),ot.stop(),fi(),Ms.render(),ys("map")});document.getElementById("btn-gameover-retry").addEventListener("click",()=>{Et.playClick(),Li(vs)});document.getElementById("btn-gameover-map").addEventListener("click",()=>{Et.playClick(),ot.stop(),fi(),Ms.render(),ys("map")});document.querySelectorAll("[data-action]").forEach(r=>{const e=r.dataset.action;if(e==="slide-left"||e==="slide-right"){const t=n=>{e==="slide-left"?ot.slideLeftHeld=n:ot.slideRightHeld=n};r.addEventListener("pointerdown",n=>{n.preventDefault(),ot.running&&!ot.paused&&t(!0)}),["pointerup","pointerleave","pointercancel"].forEach(n=>{r.addEventListener(n,()=>t(!1))});return}r.addEventListener("click",()=>{!ot.running||ot.paused||(e==="fwd-toggle"?(ot.forwardToggled=!ot.forwardToggled,ot.forwardToggled&&ot.player.isHiding&&ot.exitHide()):e==="sprint-toggle"?ot.sprintToggled=!ot.sprintToggled:e==="jump"?ot.triggerJump():e==="slide"?ot.triggerSlide():e==="turn-left"?ot.triggerTurn(-1):e==="turn-right"?ot.triggerTurn(1):e==="turn-around"?ot.triggerTurnAround():e==="hide"?ot.triggerHideToggle():e==="map-size"&&ir())})});
