(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const he=22,Ls=6.6,oo={1:{id:"1",nest:"a",shape:"seabird",name:"Marbled Murrelet",scientific:"Brachyramphus marmoratus",status:"WA State Endangered",color:"#6b4936",accent:"#f7ebd4",emoji:"🐦",fact:"Nests high in ancient coastal old-growth mossy branches near Bellingham Bay."},2:{id:"2",nest:"b",shape:"puffin",name:"Tufted Puffin",scientific:"Fratercula cirrhata",status:"WA State Endangered",color:"#252834",accent:"#ff8a24",emoji:"🐧",fact:"Golden eyebrow plumes & bright orange beak; nests on Salish Sea sea stacks."},3:{id:"3",nest:"c",shape:"owl",name:"Northern Spotted Owl",scientific:"Strix occidentalis caurina",status:"WA State Endangered",color:"#69442c",accent:"#fff3df",emoji:"🦉",fact:"Iconic quiet predator of ancient Hoh & Olympic old-growth canopies."},4:{id:"4",nest:"d",shape:"fisher",name:"Pacific Fisher",scientific:"Pekania pennanti",status:"WA State Endangered",color:"#4f3524",accent:"#d6a468",emoji:"🦡",fact:"Reintroduced agile rainforest tree-climber with a long plush tail."},5:{id:"5",nest:"e",shape:"frog",name:"Oregon Spotted Frog",scientific:"Rana pretiosa",status:"WA State Endangered",color:"#5fa343",accent:"#e8564a",emoji:"🐸",fact:"WA’s most aquatic wetland frog, basking along cool mountain tarns."},6:{id:"6",nest:"f",shape:"turtle",name:"Western Pond Turtle",scientific:"Actinemys marmorata",status:"WA State Endangered",color:"#4f6d3a",accent:"#f2c14e",emoji:"🐢",fact:"Once nearly lost in Washington; protected along sunlit freshwater lakes."},7:{id:"7",nest:"g",shape:"wolf",name:"Gray Wolf",scientific:"Canis lupus",status:"WA State Endangered",color:"#88949e",accent:"#eef3f7",emoji:"🐺",fact:"Roaming back across Washington Cascade ridges with howling family packs."},8:{id:"8",nest:"h",shape:"butterfly",name:"Taylor's Checkerspot",scientific:"Euphydryas editha taylori",status:"WA & Fed Endangered",color:"#ff6f2c",accent:"#231f20",emoji:"🦋",fact:"Vivid stained-glass orange, black & cream wings of Puget Sound prairies."},9:{id:"9",nest:"i",shape:"rabbit",name:"Pygmy Rabbit",scientific:"Brachylagus idahoensis",status:"WA & Fed Endangered",color:"#9c9288",accent:"#fff5e6",emoji:"🐇",fact:"North America’s smallest rabbit — fits in the palm of Henry’s paw!"},0:{id:"0",nest:"j",shape:"lark",name:"Streaked Horned Lark",scientific:"Eremophila alpestris strigata",status:"WA State Endangered",color:"#c9a66b",accent:"#ffdf4d",emoji:"🐤",fact:'Cheery ground-nester with lemon chest and quirky feather "horns".'},K:{id:"K",nest:"k",shape:"fox",name:"Cascade Red Fox",scientific:"Vulpes vulpes cascadensis",status:"WA State Endangered",color:"#e85427",accent:"#ffffff",emoji:"🦊",fact:"High-elevation snow mountaineer native to Mount Rainier subalpine meadows."},P:{id:"P",nest:"p",shape:"ptarmigan",name:"White-Tailed Ptarmigan",scientific:"Lagopus leucura rainierensis",status:"Fed Threatened (Rainier)",color:"#f2f7fc",accent:"#635147",emoji:"🕊️",fact:"Endemic to Mount Rainier with snowshoe-feathered toes & winter white coat."},Y:{id:"Y",nest:"y",shape:"lynx",name:"Canada Lynx",scientific:"Lynx canadensis",status:"WA State Endangered",color:"#b8a898",accent:"#26211e",emoji:"🐱",fact:"Giant snowshoe paws & tall tufted ears built for deep Cascade powder."},Z:{id:"Z",nest:"z",shape:"bear",name:"Grizzly Bear",scientific:"Ursus arctos horribilis",status:"WA State Endangered",color:"#73482b",accent:"#dec29e",emoji:"🐻",fact:"Silver-tipped Cascade giant slowly recovering in North Cascades alpine wilds."},O:{id:"O",nest:"o",shape:"butterfly",name:"Island Marble Butterfly",scientific:"Euchloe ausonides insulanus",status:"WA & Fed Endangered",color:"#f0f5e8",accent:"#2f7d52",emoji:"🦋",fact:"Found ONLY on San Juan Island in the entire world — marbled emerald & cream wings!"},R:{id:"R",nest:"r",shape:"otter",name:"Northern Sea Otter",scientific:"Enhydra lutris kenyoni",status:"WA State Endangered",color:"#5c3b24",accent:"#ebd9be",emoji:"🦦",fact:"Fluffy kelp-forest paddler recovering along Washington’s Salish Sea & outer coast."},Q:{id:"Q",nest:"q",shape:"plover",name:"Western Snowy Plover",scientific:"Charadrius nivosus",status:"WA End. / Fed Threatened",color:"#d9cbb8",accent:"#24211e",emoji:"🐦",fact:"Tiny sand-camouflaged shorebird nesting along quiet driftwood spits & beaches."},W:{id:"W",nest:"w",shape:"wolverine",name:"North American Wolverine",scientific:"Gulo gulo luscus",status:"Fed Threatened",color:"#3d281c",accent:"#d9a45b",emoji:"🦡",fact:"Fierce snowshoe-pawed mountaineer roaming Mount Baker & North Cascades snowfields."},N:{id:"N",nest:"n",shape:"caribou",name:"Woodland Caribou",scientific:"Rangifer tarandus caribou",status:"WA & Fed Endangered",color:"#786150",accent:"#f5efe6",emoji:"🦌",fact:"Old-growth lichen-grazing mountain reindeer with snowy velvet antlers."},X:{id:"X",nest:"x",shape:"squirrel",name:"Western Gray Squirrel",scientific:"Sciurus griseus",status:"WA State Endangered",color:"#8b96a1",accent:"#f2f5f7",emoji:"🐿️",fact:"Silver-plumed Cascade tree acrobat listed as Washington State Endangered."}},Ct=[{id:1,biomeKey:"chuckanut",name:"Chuckanut Mountains",subtitle:"Bellingham Bay Sandstone & Evergreen Trail",difficulty:"Breezy",description:"Glide smoothly along Puget Sound sandstone ridges! Swipe wild raspberries, stop to pick evergreen blueberries [0.85s], climb Washington apple trees [1.6s], and rescue Marbled Murrelet & Tufted Puffin chicks.",specialMechanic:"Pacific Madrone cliffs & San Juan ferry backdrop; learn picking & tree-climbing!",mapPos:{x:52.5,y:21.5},parTime:135,baseSpeed:23,sprintSpeed:36,hunterPatrolSpeed:12,hunterTrackSpeed:15,hunterFleeSpeed:24.5,hunterFocusRate:.7,hunterVisionRange:38,hunterVisionAngle:.56,berryDensity:2,crowdCount:0,snowfall:!1,theme:{skyTop:"#56bdf0",skyBottom:"#ddf5d8",fogColor:"#b7e3c4",fogNear:34,fogFar:108,groundColor:"#3f7d3a",wallColor:"#255c2e",wallTrim:"#48ab54",trailColor:"#d9b578",trailBorderColor:"#76b543",trunkPrimary:"#944a2a",trunkStripe:"#3ea89c",canopyColors:["#218c6e","#2eb8a6","#d97634","#4ec46a"],sunColor:"#fff5d4",ambientColor:"#98ccaa"},grid:["###########","#S..L..U.1#","#.#.###.#.#","#.A..T..B.#","#.#.#.#.#.#","#U.V.E..M.#","#.#.#.#.#.#","#b..2.#.A.#","#.###.###.#","#C..T..U.a#","###########"]},{id:2,biomeKey:"sanjuan",name:"San Juan Islands",subtitle:"Salish Sea Coves, Lime Kiln Lighthouse & Orca Channel",difficulty:"Playful",description:"Hop across emerald driftwood coves surrounded by leaping Orcas, ferries, and the glowing Lime Kiln Lighthouse! Watch open Salish Sea coves (~) where Hunters spot straight across water, and weave past island sightseers!",specialMechanic:"SALISH SEA COVES (~) + FERRY TOURISTS: Hunters spot across coves & startled tourists alert them!",mapPos:{x:36.5,y:21},parTime:165,baseSpeed:23.6,sprintSpeed:36.8,hunterPatrolSpeed:12.8,hunterTrackSpeed:16,hunterFleeSpeed:25.5,hunterFocusRate:.74,hunterVisionRange:56,hunterVisionAngle:.6,berryDensity:2,crowdCount:8,snowfall:!1,theme:{skyTop:"#3eb6f2",skyBottom:"#fff0c8",fogColor:"#b5e3eb",fogNear:34,fogFar:110,groundColor:"#2c8266",wallColor:"#1d6152",wallTrim:"#57c78e",trailColor:"#e3cc9b",trailBorderColor:"#48b89f",trunkPrimary:"#a64628",trunkStripe:"#49d1b6",canopyColors:["#219c78","#33c4a6","#e38039","#57cf68"],sunColor:"#fff7d6",ambientColor:"#98d6cf"},grid:["#############","#S..L..U.A.o#","#.###~~~###.#","#..O~~~~~.E.#","#.#.##~##.#.#","#T..B...V..R#","###.#.#.#.###","#A..M..U.Q.T#","#.#.###.###.#","#E..~~~...r.#","#.#.#####.#.#","#C..U..A..q.#","#############"]},{id:3,biomeKey:"olympic",name:"Olympic Rainforest",subtitle:"Hoh Moss Spruces & Olympic Mountain Peaks",difficulty:"Playful",description:"Step beneath cathedral Sitka Spruces draped in emerald clubmoss with towering snow-capped Olympic Mountains on the horizon! Two patrolling hunters sniff every footprint.",specialMechanic:"Deep misty Hoh rainforest canopy & Olympic Mountain alpine skyline!",mapPos:{x:25.5,y:61.5},parTime:185,baseSpeed:24.2,sprintSpeed:37.5,hunterPatrolSpeed:13.4,hunterTrackSpeed:16.8,hunterFleeSpeed:26.4,hunterFocusRate:.78,hunterVisionRange:41,hunterVisionAngle:.58,berryDensity:2,crowdCount:0,snowfall:!1,theme:{skyTop:"#3e9eb5",skyBottom:"#d8f2db",fogColor:"#9cd6bd",fogNear:30,fogFar:98,groundColor:"#266939",wallColor:"#194f2b",wallTrim:"#49ba69",trailColor:"#9e7d52",trailBorderColor:"#4da851",trunkPrimary:"#4d3726",trunkStripe:"#68cf7e",canopyColors:["#1c7d4d","#34b86d","#7de082","#269478"],sunColor:"#e8fff0",ambientColor:"#7dc99e"},grid:["#############","#S..L..U..A.#","#.#.#####.#.#","#.#3..T..B#.#","#.#.#####.#.#","#T..V.E..U..#","###.#.#.#.###","#A..M..U.L.T#","#.#.#####.#.#","#.#E...4.U#.#","#.#.#####.#.#","#C..c..A..d.#","#############"]},{id:4,biomeKey:"seattle",name:"Seattle",subtitle:"Space Needle, Monorail & Bustling Emerald City",difficulty:"Tricky",description:"Bigfoot loose downtown! Navigate colorful Seussian skyscrapers beneath the towering Space Needle and elevated Monorail. Dodging Seattleites with [A/D] matters — bumping pedestrians draws Hunters fast!",specialMechanic:"BUSTLING CROWDS: Dodge 24 coffee-sipping pedestrians or their gasps alert Hunters!",mapPos:{x:58,y:55.5},parTime:215,baseSpeed:25,sprintSpeed:38.8,hunterPatrolSpeed:14.4,hunterTrackSpeed:17.8,hunterFleeSpeed:27.6,hunterFocusRate:.82,hunterVisionRange:44,hunterVisionAngle:.62,berryDensity:2,crowdCount:24,snowfall:!1,theme:{skyTop:"#247ba8",skyBottom:"#ffd69e",fogColor:"#b8d7e6",fogNear:36,fogFar:112,groundColor:"#3d695e",wallColor:"#266173",wallTrim:"#42d4c8",trailColor:"#c9c4ba",trailBorderColor:"#48b5a6",trunkPrimary:"#36586e",trunkStripe:"#3de0d2",canopyColors:["#2ec4b6","#ff8261","#ffd166","#4cc9f0"],sunColor:"#fff2d6",ambientColor:"#8dbcd4"},grid:["###############","#S..L..U..A..C#","#.###.###.###.#","#U..8..E...9.T#","#.#.###.###.#.#","#.#A..V..B..#.#","#.#.###.###.#.#","#T..M..E..U..h#","#.#.###.###.#.#","#.#0..L..A..#.#","#.#.###.###.#.#","#U..E..B..T..i#","#.###.###.###.#","#C..A..j...U..#","###############"]},{id:5,biomeKey:"baker",name:"Mount Baker Wilderness",subtitle:"Smoking Volcano, Mt. Shuksan, Picture Lake & Glacier Chutes",difficulty:"Spicy",description:"Brave the steaming North Cascades volcano and jagged Mt. Shuksan spires! Cross-water Picture Lake (~) exposes you to Hunters, while glacier chutes (▲▼▶◀) slow uphill climbs and rocket downhill through falling snow!",specialMechanic:"HYBRID WILDERNESS: Picture Lake (~) cross-water sightlines + Glacier snow slides (^v><) + snowfall!",mapPos:{x:70.5,y:17.5},parTime:225,baseSpeed:25.8,sprintSpeed:39.8,hunterPatrolSpeed:15,hunterTrackSpeed:18.8,hunterFleeSpeed:28.6,hunterFocusRate:.86,hunterVisionRange:54,hunterVisionAngle:.62,berryDensity:2,crowdCount:0,snowfall:!0,theme:{skyTop:"#2e74c9",skyBottom:"#e8f5ff",fogColor:"#bedcf0",fogNear:34,fogFar:110,groundColor:"#a6cad6",wallColor:"#2c595e",wallTrim:"#9be0eb",trailColor:"#cfd8df",trailBorderColor:"#63a9ba",trunkPrimary:"#3b4a54",trunkStripe:"#84e3d6",canopyColors:["#1c7d66","#2aa88a","#dceef7","#7b68ee"],sunColor:"#f7fbff",ambientColor:"#a8cee6"},grid:["###############","#S..L..U..A..C#","#.#.#######.#.#","#.#W.>>>.E.N#.#","#.#.##~~~##.#.#","#^#.B.~~~.V.#v#","#^#.#.~~~.#.#v#","#T..E..X..U..T#","#.#.#######.#.#","#L..U..w..A..B#","#.#.#######.#.#","#.#n.<<<.E.x#.#","#.#.#######.#.#","#C..A..T..U..M#","###############"]},{id:6,biomeKey:"enchantments",name:"The Enchantments",subtitle:"Golden Larches, Granite Spires & Alpine Lakes",difficulty:"Wild",description:"High Cascade wilderness ring of jagged granite peaks and golden Subalpine Larches! Watch the sparkling turquoise alpine lakes (~) — Three patrolling Hunters can spot and photograph Henry straight across open water!",specialMechanic:"CROSS-LAKE SIGHTLINES (~): Water blocks feet, NOT hunter camera cones!",mapPos:{x:86.5,y:42.5},parTime:225,baseSpeed:26.4,sprintSpeed:40.6,hunterPatrolSpeed:15.5,hunterTrackSpeed:19.2,hunterFleeSpeed:29.4,hunterFocusRate:.9,hunterVisionRange:64,hunterVisionAngle:.62,berryDensity:2,crowdCount:0,snowfall:!1,theme:{skyTop:"#2b8ce0",skyBottom:"#f2e8bd",fogColor:"#bfe3ed",fogNear:34,fogFar:108,groundColor:"#567846",wallColor:"#525b66",wallTrim:"#f5b836",trailColor:"#d9c79e",trailBorderColor:"#8ba352",trunkPrimary:"#5e432c",trunkStripe:"#ffbf3f",canopyColors:["#ffbf2e","#f58c2c","#2aa88f","#ffd859"],sunColor:"#fff3cc",ambientColor:"#a6cbe0"},grid:["#############","#S..L..U.A.e#","#.###~~~###.#","#..5~~~~~.E.#","#.#.~~~~~.#.#","#T..B..EV..6#","###.###.#.###","#A..~~~..U.T#","#.#.~~~.###.#","#E..~~~.7..f#","#.#.#####.#.#","#C..U..A..gC#","#############"]},{id:7,biomeKey:"rainier",name:"Mount Rainier",subtitle:"Alpenglow Glaciers, Uphill Trudges & Downhill Slides",difficulty:"Legendary",description:"Conquer Washington’s colossal snowy volcano! Steep slopes (▲▼▶◀) cut your speed climbing uphill—and send you blasting down unstoppable downhill snow slides where you steer with [A/D] and leap logs at 44+ u/s!",specialMechanic:"UPHILL SLOWDOWNS & UNSTOPPABLE DOWNHILL SNOW SLIDES (^ v > <)!",mapPos:{x:76,y:74.5},parTime:255,baseSpeed:27,sprintSpeed:41.5,hunterPatrolSpeed:16,hunterTrackSpeed:19.8,hunterFleeSpeed:30.2,hunterFocusRate:.94,hunterVisionRange:46,hunterVisionAngle:.64,berryDensity:1,crowdCount:0,snowfall:!0,theme:{skyTop:"#3e84d6",skyBottom:"#f2f9ff",fogColor:"#d2e9fa",fogNear:34,fogFar:110,groundColor:"#d6ebf5",wallColor:"#48768f",wallTrim:"#b3e3fa",trailColor:"#cfdce6",trailBorderColor:"#7ebad6",trunkPrimary:"#36586e",trunkStripe:"#a8e6ff",canopyColors:["#2a9d8f","#56cfe1","#eef7ff","#3a7ca5"],sunColor:"#ffffff",ambientColor:"#b8dcf0"},grid:["###############","#S..L..U..A..C#","#.#.#######.#.#","#.#K.>>>.E.P#.#","#.#.#######.#.#","#^#.B..k..V.#v#","#^#.###.###.#v#","#^#.E..Y..T.#v#","#.#.#######.#.#","#L..U..y..Z..B#","#.#.#######.#.#","#.#p.<<<.T.E#.#","#.#.#######.#.#","#C..A..z..E.U.#","###############"]}],ao={"^":0,">":1,v:2,"<":3};function _h(r){const e=r.grid.length,t=r.grid[0].length,n=r.grid.map(g=>g.split(""));let i={r:1,c:1};const s=[],o=[],a=[],c={},l=[],h=[],u=[],f=[],d=[];for(let g=0;g<e;g++)for(let x=0;x<t;x++){const m=n[g][x];if(m!=="#"){if(m==="~"){u.push({r:g,c:x});continue}if(ao[m]!==void 0&&f.push({r:g,c:x,uphillDir:ao[m],symbol:m}),m==="S")i={r:g,c:x};else if(m==="E")s.push({r:g,c:x});else if(m==="C")o.push({r:g,c:x});else if(m==="T")l.push({r:g,c:x});else if(oo[m])a.push({r:g,c:x,species:oo[m]});else if(["L","V","B","M"].includes(m))h.push({r:g,c:x,type:m});else{const p=Object.values(oo).find(y=>y.nest===m);p&&(c[p.id]={r:g,c:x,species:p})}m==="U"?d.push({r:g,c:x,foodType:"blueberry",hasObstacle:!1}):m==="A"?d.push({r:g,c:x,foodType:"apple",hasObstacle:!1}):[".","L","V","B","M","^","v",">","<"].includes(m)&&d.push({r:g,c:x,foodType:"raspberry",hasObstacle:["L","V","B","M"].includes(m),isSlope:ao[m]!==void 0})}}return{rows:e,cols:t,grid:n,start:i,hunters:s,cars:o,babies:a,nests:c,hidingTrees:l,obstacles:h,lakes:u,slopes:f,foodTiles:d}}class wu{constructor(){this.ctx=null,this.muted=!1,this.chasePulseTimer=0}ensureContext(){if(this.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=e}toggleMute(){return this.muted=!this.muted,this.muted}playTone(e,t=.14,n="triangle",i=.16,s=null,o=0){const a=this.ensureContext();if(!a)return;const c=a.currentTime+o,l=a.createOscillator(),h=a.createGain();l.type=n,l.frequency.setValueAtTime(e,c),s&&l.frequency.exponentialRampToValueAtTime(Math.max(20,s),c+t),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(i,c+.015),h.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(h),h.connect(a.destination),l.start(c),l.stop(c+t+.02)}playNoise(e=.12,t=.12,n=900){const i=this.ensureContext();if(!i)return;const s=Math.floor(i.sampleRate*e),o=i.createBuffer(1,s,i.sampleRate),a=o.getChannelData(0);for(let u=0;u<s;u++)a[u]=(Math.random()*2-1)*Math.exp(-u/(s*.4));const c=i.createBufferSource();c.buffer=o;const l=i.createBiquadFilter();l.type="highpass",l.frequency.value=n;const h=i.createGain();h.gain.value=t,c.connect(l),l.connect(h),h.connect(i.destination),c.start()}playBerry(e=0){const t=[523.25,587.33,659.25,783.99,880,1046.5],n=t[e%t.length];this.playTone(n,.11,"sine",.14,n*1.18)}playHoney(){this.playTone(523.25,.12,"triangle",.18,null,0),this.playTone(659.25,.12,"triangle",.18,null,.07),this.playTone(783.99,.16,"triangle",.2,null,.14),this.playTone(1046.5,.28,"sine",.2,null,.21)}playJump(){this.playTone(210,.18,"sine",.16,520)}playSlide(){this.playNoise(.18,.11,600),this.playTone(260,.16,"triangle",.08,120)}playTurn(){this.playTone(340,.08,"triangle",.1,460)}playTurnAround(){this.playNoise(.15,.13,1200),this.playTone(420,.12,"sawtooth",.07,220),this.playTone(280,.12,"triangle",.1,520,.08)}playHide(e=!0){this.playNoise(.16,.1,1400),this.playTone(e?320:220,.12,"sine",.1,e?200:360)}playStumble(){this.playTone(150,.22,"sawtooth",.16,70),this.playNoise(.14,.14,300)}playBabyPickup(){this.playTone(660,.1,"sine",.16,880,0),this.playTone(880,.16,"sine",.18,1175,.09)}playBabyReunion(){[523.25,659.25,783.99,1046.5,1318.5].forEach((t,n)=>{this.playTone(t,.24,"triangle",.16,null,n*.075)})}playFocusBeep(e){const t=620+e*540;this.playTone(t,.06,"square",.065)}playCameraSnap(){this.playNoise(.08,.26,1800),this.playTone(1100,.06,"square",.12,320,.02),this.playTone(360,.32,"sawtooth",.14,720,.08)}playChasePulse(){this.playTone(110,.14,"triangle",.15,75),this.playTone(220,.09,"square",.05,null,.12)}playCameraSteal(){this.playNoise(.12,.16,1100),[392,523.25,659.25,783.99,1046.5].forEach((t,n)=>{this.playTone(t,.18,"triangle",.19,null,n*.055)})}playVictory(){[523.25,659.25,783.99,659.25,1046.5,1318.5].forEach((t,n)=>{this.playTone(t,.28,"triangle",.18,null,n*.11)})}playCarEscape(){this.playTone(349.23,.16,"sawtooth",.15,null,0),this.playTone(440,.16,"sawtooth",.15,null,0),this.playTone(349.23,.24,"sawtooth",.15,null,.22),this.playTone(440,.24,"sawtooth",.15,null,.22),this.playTone(180,.55,"sawtooth",.14,90,.5)}playFootstep(e=!1){this.playTone(e?94:76,.1,"sine",e?.2:.14,34)}playTrackAlert(){this.playTone(440,.08,"triangle",.13,560),this.playTone(560,.11,"triangle",.13,720,.08)}playRaspberrySwipe(e=0){const t=[587.33,659.25,783.99,880,987.77,1174.66],n=t[e%t.length];this.playNoise(.08,.09,1600),this.playTone(n,.11,"sine",.15,n*1.24)}playBlueberryPluck(e=0){const t=[493.88,554.37,659.25,739.99],n=t[e%t.length];this.playTone(n,.09,"sine",.14,n*1.15)}playAppleClimbStep(){this.playTone(170,.075,"triangle",.14,240),this.playNoise(.05,.07,900)}playAppleCrunch(){this.playNoise(.11,.16,1300),this.playTone(523.25,.12,"triangle",.18,null,0),this.playTone(659.25,.12,"triangle",.18,null,.06),this.playTone(783.99,.16,"triangle",.18,null,.12),this.playTone(1046.5,.25,"sine",.2,null,.18)}playSnowSlideWhoosh(){this.playNoise(.32,.16,2e3),this.playTone(480,.28,"sine",.11,180)}playCrowdGasp(){this.playTone(520,.12,"triangle",.16,860),this.playTone(410,.1,"sine",.12,620,.06)}playClick(){this.playTone(540,.06,"sine",.1,680)}}class bu{constructor(e){this.canvas=e,this.ctx=e.getContext("2d"),this.pulse=0,this.cssWidth=216,this.cssHeight=172,this.resize(216,172)}resize(e,t){this.cssWidth=e,this.cssHeight=t;const n=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.ctx.setTransform(n,0,0,n,0,0)}drawHenryMapIcon(e,t,n,i,s,o){const a=Math.max(7.2,i*.52),c=Math.atan2(Math.cos(s),Math.sin(s));e.save(),e.translate(t,n),e.save(),e.rotate(c),e.fillStyle=o.isHiding?"#4effb8":o.isDownhillSliding?"#56e3ff":"#ffd447",e.beginPath(),e.moveTo(a*1.48,0),e.lineTo(a*.72,-a*.55),e.lineTo(a*.72,a*.55),e.closePath(),e.fill(),e.restore(),e.fillStyle=o.isHiding?"#20c997":"#ffcf5c",e.strokeStyle="#1f1008",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,a*.92,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#5c341e",e.beginPath(),e.arc(0,.3,a*.78,0,Math.PI*2),e.fill(),e.fillStyle="#8a5836",e.beginPath(),e.moveTo(-a*.42,-a*.45),e.lineTo(0,-a*.9),e.lineTo(a*.42,-a*.45),e.closePath(),e.fill(),e.fillStyle="#d5b597",e.beginPath(),e.ellipse(0,a*.28,a*.44,a*.24,0,0,Math.PI*2),e.fill(),e.strokeStyle="#29150b",e.lineWidth=Math.max(1.4,a*.14),e.beginPath(),e.moveTo(-a*.42,-a*.16),e.lineTo(-a*.08,-a*.08),e.moveTo(a*.42,-a*.16),e.lineTo(a*.08,-a*.08),e.stroke(),e.fillStyle="#b4d6af";const l=Math.max(1.2,a*.13);e.beginPath(),e.arc(-a*.24,-a*.02,l,0,Math.PI*2),e.arc(a*.24,-a*.02,l,0,Math.PI*2),e.fill(),e.fillStyle="#fff9ee";const h=a*.18;e.fillRect(-h-a*.06,a*.24,a*.12,a*.18),e.fillRect(h-a*.06,a*.24,a*.12,a*.18),e.restore()}render(e,t=.016){this.pulse+=t*5.2;const{parsed:n,collectibles:i,hidingTreeSpots:s,babyEntities:o,nestEntities:a,carEntities:c,hunters:l,pedestrians:h=[],player:u,footprints:f=[]}=e;if(!n)return;const d=this.ctx,g=this.cssWidth,x=this.cssHeight;d.clearRect(0,0,g,x);const m=Math.max(8,Math.min(16,g*.04)),p=(g-m*2)/n.cols,y=(x-m*2)/n.rows,v=Math.min(p,y),_=(g-v*n.cols)/2,b=(x-v*n.rows)/2,w=(M,S)=>({x:_+(M/he+.5)*v,y:b+(S/he+.5)*v}),E=new Map;for(const M of n.slopes||[])E.set(`${M.r},${M.c}`,M);for(let M=0;M<n.rows;M++)for(let S=0;S<n.cols;S++){const C=n.grid[M][S],B=_+S*v,D=b+M*v;if(C==="#")d.fillStyle="rgba(18, 46, 31, 0.74)",d.fillRect(B+.4,D+.4,v-.8,v-.8);else if(C==="~")d.fillStyle="rgba(34, 198, 218, 0.72)",d.fillRect(B+.3,D+.3,v-.6,v-.6),d.strokeStyle="rgba(220, 252, 255, 0.6)",d.lineWidth=1,d.beginPath(),d.moveTo(B+v*.25,D+v*.5),d.lineTo(B+v*.75,D+v*.5),d.stroke();else if(E.has(`${M},${S}`)){d.fillStyle="rgba(162, 224, 255, 0.72)",d.fillRect(B,D,v,v);const F=(E.get(`${M},${S}`).uphillDir+2)%4,P=[-Math.PI/2,0,Math.PI/2,Math.PI];d.save(),d.translate(B+v*.5,D+v*.5),d.rotate(P[F]),d.strokeStyle="#0d4e78",d.lineWidth=Math.max(1.2,v*.14),d.beginPath(),d.moveTo(-v*.2,-v*.22),d.lineTo(v*.22,0),d.lineTo(-v*.2,v*.22),d.stroke(),d.restore()}else d.fillStyle="rgba(248, 232, 194, 0.46)",d.fillRect(B,D,v,v)}for(const M of f){const S=w(M.x,M.z),C=Math.max(.1,1-M.age/M.maxAge)*.72;d.fillStyle=`rgba(218, 152, 68, ${C.toFixed(2)})`,d.beginPath(),d.arc(S.x,S.y,Math.max(1.5,v*.12),0,Math.PI*2),d.fill()}for(const M of s){const S=w(M.trailX,M.trailZ);d.fillStyle="#38f2a8",d.beginPath(),d.arc(S.x,S.y,Math.max(2.4,v*.2),0,Math.PI*2),d.fill()}for(const M of i){if(M.collected)continue;const S=w(M.x,M.z);if(M.foodType==="apple"){const C=Math.max(3.4,v*.26);d.fillStyle="#ff2b3a",d.strokeStyle="#a8ff8c",d.lineWidth=1.6,d.beginPath(),d.arc(S.x,S.y,C,0,Math.PI*2),d.fill(),d.stroke()}else if(M.foodType==="blueberry"){const C=Math.max(2.9,v*.22);d.fillStyle="#3d7eff",d.strokeStyle="#d4ebff",d.lineWidth=1.3,d.beginPath(),d.arc(S.x,S.y,C,0,Math.PI*2),d.fill(),d.stroke()}else d.fillStyle="#ff3b7f",d.beginPath(),d.arc(S.x,S.y,Math.max(1.8,v*.13),0,Math.PI*2),d.fill()}for(const M of h){const S=w(M.x,M.z);d.fillStyle="rgba(255, 250, 224, 0.78)",d.beginPath(),d.arc(S.x,S.y,Math.max(1.5,v*.11),0,Math.PI*2),d.fill()}for(const M of c){const S=w(M.x,M.z),C=l.some(D=>D.state==="fleeing");d.save(),d.translate(S.x,S.y),d.fillStyle=C&&Math.sin(this.pulse*2.4)>0?"#ff3b3b":"#26c6da",d.strokeStyle="#ffffff",d.lineWidth=1.4;const B=Math.max(5,v*.46);d.fillRect(-B/2,-B*.36,B,B*.72),d.strokeRect(-B/2,-B*.36,B,B*.72),d.restore()}for(const M of Object.keys(a)){const S=a[M],C=w(S.x,S.z);d.strokeStyle=S.reunited?"rgba(130, 255, 175, 0.5)":"#42ff8a",d.lineWidth=2.2;const B=Math.max(3.6,v*.32)+(S.reunited?0:Math.sin(this.pulse)*1.1);d.beginPath(),d.arc(C.x,C.y,B,0,Math.PI*2),d.stroke()}for(const M of o){if(M.state!=="waiting")continue;const S=w(M.x,M.z),C=Math.max(3.2,v*.26)+Math.sin(this.pulse*1.4)*1.1;d.fillStyle="#fff066",d.strokeStyle="#ff3898",d.lineWidth=2,d.beginPath(),d.arc(S.x,S.y,C,0,Math.PI*2),d.fill(),d.stroke()}for(const M of l)if(M.state==="fleeing"&&M.escapePath&&M.escapePath.length>0){d.save(),d.strokeStyle=Math.sin(this.pulse*2.5)>0?"#ff3b3b":"#ffe14d",d.lineWidth=2.4,d.setLineDash([4,3]),d.beginPath();const S=w(M.x,M.z);d.moveTo(S.x,S.y);for(let C=M.escapeIdx;C<M.escapePath.length;C++){const B=M.escapePath[C],D=w(B.c*he,B.r*he);d.lineTo(D.x,D.y)}d.stroke(),d.restore()}for(const M of l){const S=w(M.x,M.z);if(M.state==="patrol"||M.state==="focusing"||M.state==="tracking"){const B=M.visionRange/he*v,D=Math.atan2(Math.cos(M.yaw),Math.sin(M.yaw));d.save(),d.fillStyle=M.state==="focusing"?"rgba(255, 65, 65, 0.44)":M.state==="tracking"?"rgba(255, 165, 38, 0.36)":"rgba(255, 224, 90, 0.28)",d.beginPath(),d.moveTo(S.x,S.y),d.arc(S.x,S.y,B,D-M.visionAngle,D+M.visionAngle),d.closePath(),d.fill(),d.restore()}d.save(),d.translate(S.x,S.y);const C=Math.max(3.6,v*.34);M.state==="fleeing"?d.fillStyle=Math.sin(this.pulse*3)>0?"#ffe14d":"#ff2e2e":M.state==="tracking"?d.fillStyle="#ff9f1c":M.state==="stunned"?d.fillStyle="#9aa8b8":d.fillStyle="#ff3d3d",d.strokeStyle="#ffffff",d.lineWidth=1.5,d.beginPath(),d.arc(0,0,C,0,Math.PI*2),d.fill(),d.stroke(),d.restore()}const R=w(u.x,u.z);this.drawHenryMapIcon(d,R.x,R.y,v,u.visualYaw,u)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Za="170",Tu=0,Uc=1,Eu=2,xh=1,vh=2,Un=3,zn=0,qt=1,ft=2,ri=0,Ji=1,Fc=2,Bc=3,Oc=4,Au=5,Si=100,Ru=101,Cu=102,Pu=103,Iu=104,Lu=200,Du=201,Nu=202,Uu=203,ea=204,ta=205,Fu=206,Bu=207,Ou=208,ku=209,zu=210,Hu=211,Vu=212,Gu=213,Wu=214,na=0,ia=1,sa=2,ns=3,ra=4,oa=5,aa=6,ca=7,yh=0,Xu=1,qu=2,oi=0,Yu=1,Ku=2,$u=3,Mh=4,ju=5,Zu=6,Ju=7,kc="attached",Qu="detached",Sh=300,is=301,ss=302,la=303,ha=304,Qr=306,Vt=1e3,ti=1001,qr=1002,Bt=1003,wh=1004,Ds=1005,en=1006,Br=1007,Bn=1008,Hn=1009,bh=1010,Th=1011,Gs=1012,Ja=1013,Ei=1014,gn=1015,Zs=1016,Qa=1017,ec=1018,rs=1020,Eh=35902,Ah=1021,Rh=1022,tn=1023,Ch=1024,Ph=1025,Qi=1026,os=1027,tc=1028,nc=1029,Ih=1030,ic=1031,sc=1033,Or=33776,kr=33777,zr=33778,Hr=33779,ua=35840,da=35841,fa=35842,pa=35843,ma=36196,ga=37492,_a=37496,xa=37808,va=37809,ya=37810,Ma=37811,Sa=37812,wa=37813,ba=37814,Ta=37815,Ea=37816,Aa=37817,Ra=37818,Ca=37819,Pa=37820,Ia=37821,Vr=36492,La=36494,Da=36495,Lh=36283,Na=36284,Ua=36285,Fa=36286,ed=2200,Ba=2201,td=2202,Ws=2300,Xs=2301,co=2302,Ki=2400,$i=2401,Yr=2402,rc=2500,nd=2501,id=0,Dh=1,Oa=2,sd=3200,rd=3201,oc=0,od=1,ei="",At="srgb",Kt="srgb-linear",eo="linear",_t="srgb",Li=7680,zc=519,ad=512,cd=513,ld=514,Nh=515,hd=516,ud=517,dd=518,fd=519,ka=35044,Hc="300 es",On=2e3,Kr=2001;class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vc=1234567;const Fs=Math.PI/180,as=180/Math.PI;function an(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[r&255]+zt[r>>8&255]+zt[r>>16&255]+zt[r>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Pt(r,e,t){return Math.max(e,Math.min(t,r))}function ac(r,e){return(r%e+e)%e}function pd(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function md(r,e,t){return r!==e?(t-r)/(e-r):0}function Bs(r,e,t){return(1-t)*r+t*e}function gd(r,e,t,n){return Bs(r,e,1-Math.exp(-t*n))}function _d(r,e=1){return e-Math.abs(ac(r,e*2)-e)}function xd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function vd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function yd(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Md(r,e){return r+Math.random()*(e-r)}function Sd(r){return r*(.5-Math.random())}function wd(r){r!==void 0&&(Vc=r);let e=Vc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bd(r){return r*Fs}function Td(r){return r*as}function Ed(r){return(r&r-1)===0&&r!==0}function Ad(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Rd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Cd(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*u,c*f,a*l);break;case"YZY":r.set(c*f,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*f,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*d,a*l);break;case"YXY":r.set(c*d,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Te={DEG2RAD:Fs,RAD2DEG:as,generateUUID:an,clamp:Pt,euclideanModulo:ac,mapLinear:pd,inverseLerp:md,lerp:Bs,damp:gd,pingpong:_d,smoothstep:xd,smootherstep:vd,randInt:yd,randFloat:Md,randFloatSpread:Sd,seededRandom:wd,degToRad:bd,radToDeg:Td,isPowerOfTwo:Ed,ceilPowerOfTwo:Ad,floorPowerOfTwo:Rd,setQuaternionFromProperEuler:Cd,normalize:mt,denormalize:fn};class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,n,i,s,o,a,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],b=i[2],w=i[5],E=i[8];return s[0]=o*x+a*y+c*b,s[3]=o*m+a*v+c*w,s[6]=o*p+a*_+c*E,s[1]=l*x+h*y+u*b,s[4]=l*m+h*v+u*w,s[7]=l*p+h*_+u*E,s[2]=f*x+d*y+g*b,s[5]=f*m+d*v+g*w,s[8]=f*p+d*_+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lo.makeScale(e,t)),this}rotate(e){return this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lo=new Ye;function Uh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function qs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Pd(){const r=qs("canvas");return r.style.display="block",r}const Gc={};function Ns(r){r in Gc||(Gc[r]=!0,console.warn(r))}function Id(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Ld(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dd(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nt={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(r.r=kn(r.r),r.g=kn(r.g),r.b=kn(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ei?eo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function es(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Wc=[.64,.33,.3,.6,.15,.06],Xc=[.2126,.7152,.0722],qc=[.3127,.329],Yc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[Kt]:{primaries:Wc,whitePoint:qc,transfer:eo,toXYZ:Yc,fromXYZ:Kc,luminanceCoefficients:Xc,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:Wc,whitePoint:qc,transfer:_t,toXYZ:Yc,fromXYZ:Kc,luminanceCoefficients:Xc,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});let Di;class Nd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Di===void 0&&(Di=qs("canvas")),Di.width=e.width,Di.height=e.height;const n=Di.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Di}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=kn(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ud=0;class Fh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ho(i[o].image)):s.push(ho(i[o]))}else s=ho(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function ho(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Nd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;class It extends Ci{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=ti,i=ti,s=en,o=Bn,a=tn,c=Hn,l=It.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=an(),this.name="",this.source=new Fh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vt:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vt:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Sh;It.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,i=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(d+1)/2,b=(p+1)/2,w=(h+f)/4,E=(u+x)/4,R=(g+m)/4;return v>_&&v>b?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=E/n):_>b?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=w/i,s=R/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=E/s,i=R/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bd extends Ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new It(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Fh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Bd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bh extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Od extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _n{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const b=Math.sqrt(v),w=Math.atan2(b,p*y);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}const _=a*y;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),f=c(n/2),d=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uo=new N,$c=new _n;class Sn{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(s,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),or.subVectors(this.max,ws),Ni.subVectors(e.a,ws),Ui.subVectors(e.b,ws),Fi.subVectors(e.c,ws),Xn.subVectors(Ui,Ni),qn.subVectors(Fi,Ui),fi.subVectors(Ni,Fi);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-fi.z,fi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,fi.z,0,-fi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-fi.y,fi.x,0];return!fo(t,Ni,Ui,Fi,or)||(t=[1,0,0,0,1,0,0,0,1],!fo(t,Ni,Ui,Fi,or))?!1:(ar.crossVectors(Xn,qn),t=[ar.x,ar.y,ar.z],fo(t,Ni,Ui,Fi,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Cn=[new N,new N,new N,new N,new N,new N,new N,new N],hn=new N,rr=new Sn,Ni=new N,Ui=new N,Fi=new N,Xn=new N,qn=new N,fi=new N,ws=new N,or=new N,ar=new N,pi=new N;function fo(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){pi.fromArray(r,s);const a=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),c=e.dot(pi),l=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const kd=new Sn,bs=new N,po=new N;class wn{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(po)),this.expandByPoint(bs.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new N,mo=new N,cr=new N,Yn=new N,go=new N,lr=new N,_o=new N;class to{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){mo.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(mo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(cr),a=Yn.dot(this.direction),c=-Yn.dot(cr),l=Yn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(mo).addScaledVector(cr,f),d}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);const n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,i,s){go.subVectors(t,e),lr.subVectors(n,e),_o.crossVectors(go,lr);let o=this.direction.dot(_o),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,e);const c=a*this.direction.dot(lr.crossVectors(Yn,lr));if(c<0)return null;const l=a*this.direction.dot(go.cross(Yn));if(l<0||c+l>o)return null;const h=-a*Yn.dot(_o);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ge{constructor(e,t,n,i,s,o,a,c,l,h,u,f,d,g,x,m){Ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,i,s,o,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ge().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,Hd)}lookAt(e,t,n){const i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Kn.crossVectors(n,Jt),Kn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Kn.crossVectors(n,Jt)),Kn.normalize(),hr.crossVectors(Jt,Kn),i[0]=Kn.x,i[4]=hr.x,i[8]=Jt.x,i[1]=Kn.y,i[5]=hr.y,i[9]=Jt.y,i[2]=Kn.z,i[6]=hr.z,i[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],b=n[15],w=i[0],E=i[4],R=i[8],M=i[12],S=i[1],C=i[5],B=i[9],D=i[13],O=i[2],F=i[6],P=i[10],k=i[14],U=i[3],z=i[7],Y=i[11],te=i[15];return s[0]=o*w+a*S+c*O+l*U,s[4]=o*E+a*C+c*F+l*z,s[8]=o*R+a*B+c*P+l*Y,s[12]=o*M+a*D+c*k+l*te,s[1]=h*w+u*S+f*O+d*U,s[5]=h*E+u*C+f*F+d*z,s[9]=h*R+u*B+f*P+d*Y,s[13]=h*M+u*D+f*k+d*te,s[2]=g*w+x*S+m*O+p*U,s[6]=g*E+x*C+m*F+p*z,s[10]=g*R+x*B+m*P+p*Y,s[14]=g*M+x*D+m*k+p*te,s[3]=y*w+v*S+_*O+b*U,s[7]=y*E+v*C+_*F+b*z,s[11]=y*R+v*B+_*P+b*Y,s[15]=y*M+v*D+_*k+b*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*u-i*l*u-s*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+s*o*f-i*o*d+i*l*h-s*c*h)+m*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,b=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=t*y+n*v+i*_+s*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=y*E,e[1]=(x*f*s-u*m*s-x*i*d+n*m*d+u*i*p-n*f*p)*E,e[2]=(a*m*s-x*c*s+x*i*l-n*m*l-a*i*p+n*c*p)*E,e[3]=(u*c*s-a*f*s-u*i*l+n*f*l+a*i*d-n*c*d)*E,e[4]=v*E,e[5]=(h*m*s-g*f*s+g*i*d-t*m*d-h*i*p+t*f*p)*E,e[6]=(g*c*s-o*m*s-g*i*l+t*m*l+o*i*p-t*c*p)*E,e[7]=(o*f*s-h*c*s+h*i*l-t*f*l-o*i*d+t*c*d)*E,e[8]=_*E,e[9]=(g*u*s-h*x*s-g*n*d+t*x*d+h*n*p-t*u*p)*E,e[10]=(o*x*s-g*a*s+g*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=b*E,e[13]=(h*x*i-g*u*i+g*n*f-t*x*f-h*n*m+t*u*m)*E,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,x=o*h,m=o*u,p=a*u,y=c*l,v=c*h,_=c*u,b=n.x,w=n.y,E=n.z;return i[0]=(1-(x+p))*b,i[1]=(d+_)*b,i[2]=(g-v)*b,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(f+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+v)*E,i[9]=(m-y)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Bi.set(i[0],i[1],i[2]).length();const o=Bi.set(i[4],i[5],i[6]).length(),a=Bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],un.copy(this);const l=1/s,h=1/o,u=1/a;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=On){const c=this.elements,l=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let d,g;if(a===On)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Kr)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=On){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-s),f=(t+e)*l,d=(n+i)*h;let g,x;if(a===On)g=(o+s)*u,x=-2*u;else if(a===Kr)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Bi=new N,un=new Ge,zd=new N(0,0,0),Hd=new N(1,1,1),Kn=new N,hr=new N,Jt=new N,jc=new Ge,Zc=new _n;class Mn{constructor(e=0,t=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Oh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vd=0;const Jc=new N,Oi=new _n,In=new Ge,ur=new N,Ts=new N,Gd=new N,Wd=new _n,Qc=new N(1,0,0),el=new N(0,1,0),tl=new N(0,0,1),nl={type:"added"},Xd={type:"removed"},ki={type:"childadded",child:null},xo={type:"childremoved",child:null};class wt extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new N,t=new Mn,n=new _n,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ye}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Qc,e)}rotateY(e){return this.rotateOnAxis(el,e)}rotateZ(e){return this.rotateOnAxis(tl,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qc,e)}translateY(e){return this.translateOnAxis(el,e)}translateZ(e){return this.translateOnAxis(tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ur.copy(e):ur.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Ts,ur,this.up):In.lookAt(ur,Ts,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(In),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nl),ki.child=e,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xd),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nl),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Gd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}wt.DEFAULT_UP=new N(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new N,Ln=new N,vo=new N,Dn=new N,zi=new N,Hi=new N,il=new N,yo=new N,Mo=new N,So=new N,wo=new ct,bo=new ct,To=new ct;class pn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){dn.subVectors(i,t),Ln.subVectors(n,t),vo.subVectors(e,t);const o=dn.dot(dn),a=dn.dot(Ln),c=dn.dot(vo),l=Ln.dot(Ln),h=Ln.dot(vo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return wo.setScalar(0),bo.setScalar(0),To.setScalar(0),wo.fromBufferAttribute(e,t),bo.fromBufferAttribute(e,n),To.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(wo,s.x),o.addScaledVector(bo,s.y),o.addScaledVector(To,s.z),o}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Ln.subVectors(e,t),dn.cross(Ln).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),dn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return pn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;zi.subVectors(i,n),Hi.subVectors(s,n),yo.subVectors(e,n);const c=zi.dot(yo),l=Hi.dot(yo);if(c<=0&&l<=0)return t.copy(n);Mo.subVectors(e,i);const h=zi.dot(Mo),u=Hi.dot(Mo);if(h>=0&&u<=h)return t.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(zi,o);So.subVectors(e,s);const d=zi.dot(So),g=Hi.dot(So);if(g>=0&&d<=g)return t.copy(s);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Hi,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return il.subVectors(s,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(il,a);const p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(zi,o).addScaledVector(Hi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Eo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=ac(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Eo(o,s,e+1/3),this.g=Eo(o,s,e),this.b=Eo(o,s,e-1/3)}return nt.toWorkingColorSpace(this,i),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const n=kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return nt.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Pt(Ht.r*255,0,255))*65536+Math.round(Pt(Ht.g*255,0,255))*256+Math.round(Pt(Ht.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Ht.copy(this),t);const n=Ht.r,i=Ht.g,s=Ht.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=At){nt.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,i=Ht.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(dr);const n=Bs($n.h,dr.h,t),i=Bs($n.s,dr.s,t),s=Bs($n.l,dr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Ne;Ne.NAMES=kh;let qd=0;class xn extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=an(),this.name="",this.blending=Ji,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=ta,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ee extends xn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new N,fr=new pe;class Yt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ka,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ka&&(e.usage=this.usage),e}}class zh extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hh extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class tt extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Yd=0;const sn=new Ge,Ao=new wt,Vi=new N,Qt=new Sn,Es=new Sn,Ut=new N;class Nt extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uh(e)?Hh:zh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Ao.lookAt(e),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{for(let n=0,i=t.count;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(Qt.min,Es.min),Qt.expandByPoint(Ut),Ut.addVectors(Qt.max,Es.max),Qt.expandByPoint(Ut)):(Qt.expandByPoint(Es.min),Qt.expandByPoint(Es.max))}Qt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ut.fromBufferAttribute(a,l),c&&(Vi.fromBufferAttribute(e,l),Ut.add(Vi)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new N,c[R]=new N;const l=new N,h=new N,u=new N,f=new pe,d=new pe,g=new pe,x=new N,m=new N;function p(R,M,S){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[M].add(x),a[S].add(x),c[R].add(m),c[M].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){const S=y[R],C=S.start,B=S.count;for(let D=C,O=C+B;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const v=new N,_=new N,b=new N,w=new N;function E(R){b.fromBufferAttribute(i,R),w.copy(b);const M=a[R];v.copy(M),v.sub(b.multiplyScalar(b.dot(M))).normalize(),_.crossVectors(w,M);const C=_.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,M=y.length;R<M;++R){const S=y[R],C=S.start,B=S.count;for(let D=C,O=C+B;D<O;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new N,s=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sl=new Ge,mi=new to,pr=new wn,rl=new N,mr=new N,gr=new N,_r=new N,Ro=new N,xr=new N,ol=new N,vr=new N;class I extends wt{constructor(e=new Nt,t=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){xr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(Ro.fromBufferAttribute(u,e),o?xr.addScaledVector(Ro,h):xr.addScaledVector(Ro.sub(t),h))}t.add(xr)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),mi.copy(e.ray).recast(e.near),!(pr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(pr,rl)===null||mi.origin.distanceToSquared(rl)>(e.far-e.near)**2))&&(sl.copy(s).invert(),mi.copy(e.ray).applyMatrix4(sl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){const w=a.getX(_),E=a.getX(_+1),R=a.getX(_+2);i=yr(this,p,e,n,l,h,u,w,E,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=yr(this,o,e,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){const w=_,E=_+1,R=_+2;i=yr(this,p,e,n,l,h,u,w,E,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=m,v=m+1,_=m+2;i=yr(this,o,e,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Kd(r,e,t,n,i,s,o,a){let c;if(e.side===qt?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===zn,a),c===null)return null;vr.copy(a),vr.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(vr);return l<t.near||l>t.far?null:{distance:l,point:vr.clone(),object:r}}function yr(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,mr),r.getVertexPosition(c,gr),r.getVertexPosition(l,_r);const h=Kd(r,e,t,n,mr,gr,_r,ol);if(h){const u=new N;pn.getBarycoord(ol,mr,gr,_r,u),i&&(h.uv=pn.getInterpolatedAttribute(i,a,c,l,u,new pe)),s&&(h.uv1=pn.getInterpolatedAttribute(s,a,c,l,u,new pe)),o&&(h.normal=pn.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new N,materialIndex:0};pn.getNormal(mr,gr,_r,f.normal),h.face=f,h.barycoord=u}return h}class Je extends Nt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function g(x,m,p,y,v,_,b,w,E,R,M){const S=_/E,C=b/R,B=_/2,D=b/2,O=w/2,F=E+1,P=R+1;let k=0,U=0;const z=new N;for(let Y=0;Y<P;Y++){const te=Y*C-D;for(let re=0;re<F;re++){const Se=re*S-B;z[x]=Se*y,z[m]=te*v,z[p]=O,l.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[p]=w>0?1:-1,h.push(z.x,z.y,z.z),u.push(re/E),u.push(1-Y/R),k+=1}}for(let Y=0;Y<R;Y++)for(let te=0;te<E;te++){const re=f+te+F*Y,Se=f+te+F*(Y+1),Z=f+(te+1)+F*(Y+1),$=f+(te+1)+F*Y;c.push(re,Se,$),c.push(Se,Z,$),U+=6}a.addGroup(d,U,M),d+=U,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cs(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Wt(r){const e={};for(let t=0;t<r.length;t++){const n=cs(r[t]);for(const i in n)e[i]=n[i]}return e}function $d(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Vh(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const jd={clone:cs,merge:Wt};var Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vn extends xn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=$d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gh extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new N,al=new pe,cl=new pe;class Xt extends Gh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,al,cl),t.subVectors(cl,al)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gi=-90,Wi=1;class Qd extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xt(Gi,Wi,e,t);i.layers=this.layers,this.add(i);const s=new Xt(Gi,Wi,e,t);s.layers=this.layers,this.add(s);const o=new Xt(Gi,Wi,e,t);o.layers=this.layers,this.add(o);const a=new Xt(Gi,Wi,e,t);a.layers=this.layers,this.add(a);const c=new Xt(Gi,Wi,e,t);c.layers=this.layers,this.add(c);const l=new Xt(Gi,Wi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wh extends It{constructor(e,t,n,i,s,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:is,super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ef extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Je(5,5,5),s=new Vn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:ri});s.uniforms.tEquirect.value=t;const o=new I(i,s),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=en),new Qd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}const Co=new N,tf=new N,nf=new Ye;class yi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Co.subVectors(n,t).cross(tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Co),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||nf.getNormalMatrix(e),i=this.coplanarPoint(Co).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new wn,Mr=new N;class cc{constructor(e=new yi,t=new yi,n=new yi,i=new yi,s=new yi,o=new yi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],v=i[14],_=i[15];if(n[0].setComponents(c-s,f-l,m-d,_-p).normalize(),n[1].setComponents(c+s,f+l,m+d,_+p).normalize(),n[2].setComponents(c+o,f+h,m+g,_+y).normalize(),n[3].setComponents(c-o,f-h,m-g,_-y).normalize(),n[4].setComponents(c-a,f-u,m-x,_-v).normalize(),t===On)n[5].setComponents(c+a,f+u,m+x,_+v).normalize();else if(t===Kr)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Mr.x=i.normal.x>0?e.max.x:e.min.x,Mr.y=i.normal.y>0?e.max.y:e.min.y,Mr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xh(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function sf(r){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}class li extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*f-o;for(let v=0;v<l;v++){const _=v*u-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const v=y+l*p,_=y+l*(p+1),b=y+1+l*(p+1),w=y+1+l*p;d.push(v,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.widthSegments,e.heightSegments)}}var rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ff=`#ifdef USE_BATCHING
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
#endif`,pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Cf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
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
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,ip=`struct PhysicalMaterial {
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
}`,sp=`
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pp=`#if defined( USE_POINTS_UV )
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
#endif`,mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ap=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,wm=`#define MATCAP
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
}`,bm=`#define NORMAL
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
}`,Tm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,Am=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Lm=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:rf,alphahash_pars_fragment:of,alphamap_fragment:af,alphamap_pars_fragment:cf,alphatest_fragment:lf,alphatest_pars_fragment:hf,aomap_fragment:uf,aomap_pars_fragment:df,batching_pars_vertex:ff,batching_vertex:pf,begin_vertex:mf,beginnormal_vertex:gf,bsdfs:_f,iridescence_fragment:xf,bumpmap_pars_fragment:vf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:Sf,clipping_planes_vertex:wf,color_fragment:bf,color_pars_fragment:Tf,color_pars_vertex:Ef,color_vertex:Af,common:Rf,cube_uv_reflection_fragment:Cf,defaultnormal_vertex:Pf,displacementmap_pars_vertex:If,displacementmap_vertex:Lf,emissivemap_fragment:Df,emissivemap_pars_fragment:Nf,colorspace_fragment:Uf,colorspace_pars_fragment:Ff,envmap_fragment:Bf,envmap_common_pars_fragment:Of,envmap_pars_fragment:kf,envmap_pars_vertex:zf,envmap_physical_pars_fragment:Zf,envmap_vertex:Hf,fog_vertex:Vf,fog_pars_vertex:Gf,fog_fragment:Wf,fog_pars_fragment:Xf,gradientmap_pars_fragment:qf,lightmap_pars_fragment:Yf,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:$f,lights_pars_begin:jf,lights_toon_fragment:Jf,lights_toon_pars_fragment:Qf,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:sp,lights_fragment_maps:rp,lights_fragment_end:op,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:hp,map_fragment:up,map_pars_fragment:dp,map_particle_fragment:fp,map_particle_pars_fragment:pp,metalnessmap_fragment:mp,metalnessmap_pars_fragment:gp,morphinstance_vertex:_p,morphcolor_vertex:xp,morphnormal_vertex:vp,morphtarget_pars_vertex:yp,morphtarget_vertex:Mp,normal_fragment_begin:Sp,normal_fragment_maps:wp,normal_pars_fragment:bp,normal_pars_vertex:Tp,normal_vertex:Ep,normalmap_pars_fragment:Ap,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Cp,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Ip,opaque_fragment:Lp,packing:Dp,premultiplied_alpha_fragment:Np,project_vertex:Up,dithering_fragment:Fp,dithering_pars_fragment:Bp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Gp,skinbase_vertex:Wp,skinning_pars_vertex:Xp,skinning_vertex:qp,skinnormal_vertex:Yp,specularmap_fragment:Kp,specularmap_pars_fragment:$p,tonemapping_fragment:jp,tonemapping_pars_fragment:Zp,transmission_fragment:Jp,transmission_pars_fragment:Qp,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:om,backgroundCube_frag:am,cube_vert:cm,cube_frag:lm,depth_vert:hm,depth_frag:um,distanceRGBA_vert:dm,distanceRGBA_frag:fm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:_m,meshbasic_vert:xm,meshbasic_frag:vm,meshlambert_vert:ym,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:wm,meshnormal_vert:bm,meshnormal_frag:Tm,meshphong_vert:Em,meshphong_frag:Am,meshphysical_vert:Rm,meshphysical_frag:Cm,meshtoon_vert:Pm,meshtoon_frag:Im,points_vert:Lm,points_frag:Dm,shadow_vert:Nm,shadow_frag:Um,sprite_vert:Fm,sprite_frag:Bm},de={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},yn={basic:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Wt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Wt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Wt([de.points,de.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Wt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Wt([de.common,de.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Wt([de.sprite,de.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Wt([de.common,de.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Wt([de.lights,de.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};yn.physical={uniforms:Wt([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Sr={r:0,b:0,g:0},_i=new Mn,Om=new Ge;function km(r,e,t,n,i,s,o){const a=new Ne(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1;const _=g(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),v=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===Qr)?(h===void 0&&(h=new I(new Je(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:cs(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_i.copy(v.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(_i)),h.material.toneMapped=nt.getTransfer(_.colorSpace)!==_t,(u!==_||f!==_.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new I(new li(2,2),new Vn({name:"BackgroundMaterial",uniforms:cs(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=nt.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Sr,Vh(r)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m}}function zm(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(S,C,B,D,O){let F=!1;const P=u(D,B,C);s!==P&&(s=P,l(s.object)),F=d(S,D,B,O),F&&g(S,D,B,O),O!==null&&e.update(O,r.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(S,C,B,D),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,C,B){const D=B.wireframe===!0;let O=n[S.id];O===void 0&&(O={},n[S.id]=O);let F=O[C.id];F===void 0&&(F={},O[C.id]=F);let P=F[D];return P===void 0&&(P=f(c()),F[D]=P),P}function f(S){const C=[],B=[],D=[];for(let O=0;O<t;O++)C[O]=0,B[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:D,object:S,attributes:{},index:null}}function d(S,C,B,D){const O=s.attributes,F=C.attributes;let P=0;const k=B.getAttributes();for(const U in k)if(k[U].location>=0){const Y=O[U];let te=F[U];if(te===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),Y===void 0||Y.attribute!==te||te&&Y.data!==te.data)return!0;P++}return s.attributesNum!==P||s.index!==D}function g(S,C,B,D){const O={},F=C.attributes;let P=0;const k=B.getAttributes();for(const U in k)if(k[U].location>=0){let Y=F[U];Y===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));const te={};te.attribute=Y,Y&&Y.data&&(te.data=Y.data),O[U]=te,P++}s.attributes=O,s.attributesNum=P,s.index=D}function x(){const S=s.newAttributes;for(let C=0,B=S.length;C<B;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const B=s.newAttributes,D=s.enabledAttributes,O=s.attributeDivisors;B[S]=1,D[S]===0&&(r.enableVertexAttribArray(S),D[S]=1),O[S]!==C&&(r.vertexAttribDivisor(S,C),O[S]=C)}function y(){const S=s.newAttributes,C=s.enabledAttributes;for(let B=0,D=C.length;B<D;B++)C[B]!==S[B]&&(r.disableVertexAttribArray(B),C[B]=0)}function v(S,C,B,D,O,F,P){P===!0?r.vertexAttribIPointer(S,C,B,O,F):r.vertexAttribPointer(S,C,B,D,O,F)}function _(S,C,B,D){x();const O=D.attributes,F=B.getAttributes(),P=C.defaultAttributeValues;for(const k in F){const U=F[k];if(U.location>=0){let z=O[k];if(z===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){const Y=z.normalized,te=z.itemSize,re=e.get(z);if(re===void 0)continue;const Se=re.buffer,Z=re.type,$=re.bytesPerElement,J=Z===r.INT||Z===r.UNSIGNED_INT||z.gpuType===Ja;if(z.isInterleavedBufferAttribute){const j=z.data,ae=j.stride,le=z.offset;if(j.isInstancedInterleavedBuffer){for(let Ve=0;Ve<U.locationSize;Ve++)p(U.location+Ve,j.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ve=0;Ve<U.locationSize;Ve++)m(U.location+Ve);r.bindBuffer(r.ARRAY_BUFFER,Se);for(let Ve=0;Ve<U.locationSize;Ve++)v(U.location+Ve,te/U.locationSize,Z,Y,ae*$,(le+te/U.locationSize*Ve)*$,J)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)p(U.location+j,z.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<U.locationSize;j++)m(U.location+j);r.bindBuffer(r.ARRAY_BUFFER,Se);for(let j=0;j<U.locationSize;j++)v(U.location+j,te/U.locationSize,Z,Y,te*$,te/U.locationSize*j*$,J)}}else if(P!==void 0){const Y=P[k];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(U.location,Y);break;case 3:r.vertexAttrib3fv(U.location,Y);break;case 4:r.vertexAttrib4fv(U.location,Y);break;default:r.vertexAttrib1fv(U.location,Y)}}}}y()}function b(){R();for(const S in n){const C=n[S];for(const B in C){const D=C[B];for(const O in D)h(D[O].object),delete D[O];delete C[B]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const B in C){const D=C[B];for(const O in D)h(D[O].object),delete D[O];delete C[B]}delete n[S.id]}function E(S){for(const C in n){const B=n[C];if(B[S.id]===void 0)continue;const D=B[S.id];for(const O in D)h(D[O].object),delete D[O];delete B[S.id]}}function R(){M(),o=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Hm(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Vm(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==tn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===Zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Hn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==gn&&!R)}function c(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function Gm(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new yi,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const y=s?0:n,v=y*4;let _=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let b=0;b!==v;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Wm(r){let e=new WeakMap;function t(o,a){return a===la?o.mapping=is:a===ha&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===la||a===ha)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ef(c.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class lc extends Gh{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ji=4,ll=[.125,.215,.35,.446,.526,.582],wi=20,Po=new lc,hl=new Ne;let Io=null,Lo=0,Do=0,No=!1;const Mi=(1+Math.sqrt(5))/2,Xi=1/Mi,ul=[new N(-Mi,Xi,0),new N(Mi,Xi,0),new N(-Xi,0,Mi),new N(Xi,0,Mi),new N(0,Mi,-Xi),new N(0,Mi,Xi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class dl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Io=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Io,Lo,Do),this._renderer.xr.enabled=No,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Io=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Zs,format:tn,colorSpace:Kt,depthBuffer:!1},i=fl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xm(s)),this._blurMaterial=qm(s,e,t)}return i}_compileMaterial(e){const t=new I(this._lodPlanes[0],e);this._renderer.compile(t,Po)}_sceneToCubeUV(e,t,n,i){const a=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(hl),h.toneMapping=oi,h.autoClear=!1;const d=new Ee({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new I(new Je,d);let x=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(hl),x=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const v=this._cubeSize;wr(i,y*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===is||e.mapping===ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pl());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new I(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;wr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Po)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ul[(i-s-1)%ul.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new I(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*wi-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):wi;m>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let y=0;for(let E=0;E<wi;++E){const R=E/x,M=Math.exp(-R*R/2);p.push(M),E===0?y+=M:E<m&&(y+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const _=this._sizeLods[i],b=3*_*(i>v-ji?i-v+ji:0),w=4*(this._cubeSize-_);wr(t,b,w,3*_,2*_),c.setRenderTarget(t),c.render(u,Po)}}function Xm(r){const e=[],t=[],n=[];let i=r;const s=r-ji+1+ll.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>r-ji?c=ll[o-r+ji-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){const E=w%3*2/3-1,R=w>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(M,x*g*w),v.set(f,m*g*w);const S=[w,w,w,w,w,w];_.set(S,p*g*w)}const b=new Nt;b.setAttribute("position",new Yt(y,x)),b.setAttribute("uv",new Yt(v,m)),b.setAttribute("faceIndex",new Yt(_,p)),e.push(b),i>ji&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fl(r,e,t){const n=new Ai(r,e,t);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function qm(r,e,t){const n=new Float32Array(wi),i=new N(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function pl(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ml(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function Ym(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===la||c===ha,h=c===is||c===ss;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new dl(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new dl(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Km(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $m(r,e,t,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)e.update(f[g],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],r.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){const b=y[v+0],w=y[v+1],E=y[v+2];f.push(b,w,w,E,E,b)}}else if(g!==void 0){const y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){const b=v+0,w=v+1,E=v+2;f.push(b,w,w,E,E,b)}}else return;const m=new(Uh(f)?Hh:zh)(f,1);m.version=x;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function jm(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Jm(r,e,t){const n=new WeakMap,i=new ct;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let b=a.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const E=new Float32Array(b*w*4*u),R=new Bh(E,b,w,u);R.type=gn,R.needsUpdate=!0;const M=_*4;for(let C=0;C<u;C++){const B=p[C],D=y[C],O=v[C],F=b*w*4*C;for(let P=0;P<B.count;P++){const k=P*M;g===!0&&(i.fromBufferAttribute(B,P),E[F+k+0]=i.x,E[F+k+1]=i.y,E[F+k+2]=i.z,E[F+k+3]=0),x===!0&&(i.fromBufferAttribute(D,P),E[F+k+4]=i.x,E[F+k+5]=i.y,E[F+k+6]=i.z,E[F+k+7]=0),m===!0&&(i.fromBufferAttribute(O,P),E[F+k+8]=i.x,E[F+k+9]=i.y,E[F+k+10]=i.z,E[F+k+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new pe(b,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Qm(r,e,t,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}class qh extends It{constructor(e,t,n,i,s,o,a,c,l,h=Qi){if(h!==Qi&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qi&&(n=Ei),n===void 0&&h===os&&(n=rs),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Bt,this.minFilter=c!==void 0?c:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Yh=new It,gl=new qh(1,1),Kh=new Bh,$h=new Od,jh=new Wh,_l=[],xl=[],vl=new Float32Array(16),yl=new Float32Array(9),Ml=new Float32Array(4);function fs(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=_l[i];if(s===void 0&&(s=new Float32Array(i),_l[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Lt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Dt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function no(r,e){let t=xl[e];t===void 0&&(t=new Int32Array(e),xl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function eg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function tg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2fv(this.addr,e),Dt(t,e)}}function ng(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;r.uniform3fv(this.addr,e),Dt(t,e)}}function ig(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4fv(this.addr,e),Dt(t,e)}}function sg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Ml.set(n),r.uniformMatrix2fv(this.addr,!1,Ml),Dt(t,n)}}function rg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;yl.set(n),r.uniformMatrix3fv(this.addr,!1,yl),Dt(t,n)}}function og(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;vl.set(n),r.uniformMatrix4fv(this.addr,!1,vl),Dt(t,n)}}function ag(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function cg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2iv(this.addr,e),Dt(t,e)}}function lg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3iv(this.addr,e),Dt(t,e)}}function hg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4iv(this.addr,e),Dt(t,e)}}function ug(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function dg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2uiv(this.addr,e),Dt(t,e)}}function fg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3uiv(this.addr,e),Dt(t,e)}}function pg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4uiv(this.addr,e),Dt(t,e)}}function mg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(gl.compareFunction=Nh,s=gl):s=Yh,t.setTexture2D(e||s,i)}function gg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$h,i)}function _g(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||jh,i)}function xg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Kh,i)}function vg(r){switch(r){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(r,e){r.uniform1fv(this.addr,e)}function Mg(r,e){const t=fs(e,this.size,2);r.uniform2fv(this.addr,t)}function Sg(r,e){const t=fs(e,this.size,3);r.uniform3fv(this.addr,t)}function wg(r,e){const t=fs(e,this.size,4);r.uniform4fv(this.addr,t)}function bg(r,e){const t=fs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Tg(r,e){const t=fs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Eg(r,e){const t=fs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ag(r,e){r.uniform1iv(this.addr,e)}function Rg(r,e){r.uniform2iv(this.addr,e)}function Cg(r,e){r.uniform3iv(this.addr,e)}function Pg(r,e){r.uniform4iv(this.addr,e)}function Ig(r,e){r.uniform1uiv(this.addr,e)}function Lg(r,e){r.uniform2uiv(this.addr,e)}function Dg(r,e){r.uniform3uiv(this.addr,e)}function Ng(r,e){r.uniform4uiv(this.addr,e)}function Ug(r,e,t){const n=this.cache,i=e.length,s=no(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Yh,s[o])}function Fg(r,e,t){const n=this.cache,i=e.length,s=no(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$h,s[o])}function Bg(r,e,t){const n=this.cache,i=e.length,s=no(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||jh,s[o])}function Og(r,e,t){const n=this.cache,i=e.length,s=no(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Kh,s[o])}function kg(r){switch(r){case 5126:return yg;case 35664:return Mg;case 35665:return Sg;case 35666:return wg;case 35674:return bg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Og}}class zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vg(t.type)}}class Hg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}}class Vg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function Sl(r,e){r.seq.push(e),r.map[e.id]=e}function Gg(r,e,t){const n=r.name,i=n.length;for(Uo.lastIndex=0;;){const s=Uo.exec(n),o=Uo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Sl(t,l===void 0?new zg(a,r,e):new Hg(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Vg(a),Sl(t,u)),t=u}}}class Gr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Gg(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function wl(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Wg=37297;let Xg=0;function qg(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const bl=new Ye;function Yg(r){nt._getMatrix(bl,nt.workingColorSpace,r);const e=`mat3( ${bl.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(r)){case eo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Tl(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+qg(r.getShaderSource(e),o)}else return i}function Kg(r,e){const t=Yg(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $g(r,e){let t;switch(e){case Yu:t="Linear";break;case Ku:t="Reinhard";break;case $u:t="Cineon";break;case Mh:t="ACESFilmic";break;case Zu:t="AgX";break;case Ju:t="Neutral";break;case ju:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const br=new N;function jg(){nt.getLuminanceCoefficients(br);const r=br.x.toFixed(4),e=br.y.toFixed(4),t=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Jg(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qg(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Us(r){return r!==""}function El(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Al(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(r){return r.replace(e0,n0)}const t0=new Map;function n0(r,e){let t=je[e];if(t===void 0){const n=t0.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return za(t)}const i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rl(r){return r.replace(i0,s0)}function s0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Cl(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function r0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function o0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case Qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a0(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function c0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case yh:e="ENVMAP_BLENDING_MULTIPLY";break;case Xu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function l0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function h0(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=r0(t),l=o0(t),h=a0(t),u=c0(t),f=l0(t),d=Zg(t),g=Jg(s),x=i.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[Cl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[Cl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?je.tonemapping_pars_fragment:"",t.toneMapping!==oi?$g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Kg("linearToOutputTexel",t.outputColorSpace),jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),o=za(o),o=El(o,t),o=Al(o,t),a=za(a),a=El(a,t),a=Al(a,t),o=Rl(o),a=Rl(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+o,_=y+p+a,b=wl(i,i.VERTEX_SHADER,v),w=wl(i,i.FRAGMENT_SHADER,_);i.attachShader(x,b),i.attachShader(x,w),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(C){if(r.debug.checkShaderErrors){const B=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(b).trim(),O=i.getShaderInfoLog(w).trim();let F=!0,P=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,b,w);else{const k=Tl(i,b,"vertex"),U=Tl(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+k+`
`+U)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||O==="")&&(P=!1);P&&(C.diagnostics={runnable:F,programLog:B,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:p}})}i.deleteShader(b),i.deleteShader(w),R=new Gr(i,x),M=Qg(i,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Wg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}let u0=0;class d0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new f0(e),t.set(e,n)),n}}class f0{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}}function p0(r,e,t,n,i,s,o){const a=new Oh,c=new d0,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,C,B,D){const O=B.fog,F=D.geometry,P=M.isMeshStandardMaterial?B.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||P),U=k&&k.mapping===Qr?k.image.height:null,z=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,te=Y!==void 0?Y.length:0;let re=0;F.morphAttributes.position!==void 0&&(re=1),F.morphAttributes.normal!==void 0&&(re=2),F.morphAttributes.color!==void 0&&(re=3);let Se,Z,$,J;if(z){const pt=yn[z];Se=pt.vertexShader,Z=pt.fragmentShader}else Se=M.vertexShader,Z=M.fragmentShader,c.update(M),$=c.getVertexShaderID(M),J=c.getFragmentShaderID(M);const j=r.getRenderTarget(),ae=r.state.buffers.depth.getReversed(),le=D.isInstancedMesh===!0,Ve=D.isBatchedMesh===!0,at=!!M.map,Ze=!!M.matcap,gt=!!k,G=!!M.aoMap,Ot=!!M.lightMap,Ke=!!M.bumpMap,Ue=!!M.normalMap,Ie=!!M.displacementMap,lt=!!M.emissiveMap,De=!!M.metalnessMap,L=!!M.roughnessMap,T=M.anisotropy>0,X=M.clearcoat>0,ne=M.dispersion>0,se=M.iridescence>0,ee=M.sheen>0,Ae=M.transmission>0,ue=T&&!!M.anisotropyMap,ge=X&&!!M.clearcoatMap,We=X&&!!M.clearcoatNormalMap,oe=X&&!!M.clearcoatRoughnessMap,Me=se&&!!M.iridescenceMap,Fe=se&&!!M.iridescenceThicknessMap,ke=ee&&!!M.sheenColorMap,we=ee&&!!M.sheenRoughnessMap,it=!!M.specularMap,$e=!!M.specularColorMap,xt=!!M.specularIntensityMap,H=Ae&&!!M.transmissionMap,me=Ae&&!!M.thicknessMap,Q=!!M.gradientMap,ie=!!M.alphaMap,ve=M.alphaTest>0,_e=!!M.alphaHash,Xe=!!M.extensions;let Et=oi;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Et=r.toneMapping);const kt={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:Z,defines:M.defines,customVertexShaderID:$,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ve,batchingColor:Ve&&D._colorsTexture!==null,instancing:le,instancingColor:le&&D.instanceColor!==null,instancingMorph:le&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?r.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Kt,alphaToCoverage:!!M.alphaToCoverage,map:at,matcap:Ze,envMap:gt,envMapMode:gt&&k.mapping,envMapCubeUVHeight:U,aoMap:G,lightMap:Ot,bumpMap:Ke,normalMap:Ue,displacementMap:f&&Ie,emissiveMap:lt,normalMapObjectSpace:Ue&&M.normalMapType===od,normalMapTangentSpace:Ue&&M.normalMapType===oc,metalnessMap:De,roughnessMap:L,anisotropy:T,anisotropyMap:ue,clearcoat:X,clearcoatMap:ge,clearcoatNormalMap:We,clearcoatRoughnessMap:oe,dispersion:ne,iridescence:se,iridescenceMap:Me,iridescenceThicknessMap:Fe,sheen:ee,sheenColorMap:ke,sheenRoughnessMap:we,specularMap:it,specularColorMap:$e,specularIntensityMap:xt,transmission:Ae,transmissionMap:H,thicknessMap:me,gradientMap:Q,opaque:M.transparent===!1&&M.blending===Ji&&M.alphaToCoverage===!1,alphaMap:ie,alphaTest:ve,alphaHash:_e,combine:M.combine,mapUv:at&&x(M.map.channel),aoMapUv:G&&x(M.aoMap.channel),lightMapUv:Ot&&x(M.lightMap.channel),bumpMapUv:Ke&&x(M.bumpMap.channel),normalMapUv:Ue&&x(M.normalMap.channel),displacementMapUv:Ie&&x(M.displacementMap.channel),emissiveMapUv:lt&&x(M.emissiveMap.channel),metalnessMapUv:De&&x(M.metalnessMap.channel),roughnessMapUv:L&&x(M.roughnessMap.channel),anisotropyMapUv:ue&&x(M.anisotropyMap.channel),clearcoatMapUv:ge&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:We&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(M.sheenRoughnessMap.channel),specularMapUv:it&&x(M.specularMap.channel),specularColorMapUv:$e&&x(M.specularColorMap.channel),specularIntensityMapUv:xt&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:me&&x(M.thicknessMap.channel),alphaMapUv:ie&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ue||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(at||ie),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ae,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Et,decodeVideoTexture:at&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===_t,decodeVideoTextureEmissive:lt&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ft,flipSided:M.side===qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Xe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&M.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(S,M),v(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const S=g[M.type];let C;if(S){const B=yn[S];C=jd.clone(B.uniforms)}else C=M.uniforms;return C}function b(M,S){let C;for(let B=0,D=h.length;B<D;B++){const O=h[B];if(O.cacheKey===S){C=O,++C.usedTimes;break}}return C===void 0&&(C=new h0(r,S,M,s),h.push(C)),C}function w(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function m0(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function g0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Pl(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Il(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||g0),n.length>1&&n.sort(f||Pl),i.length>1&&i.sort(f||Pl)}function h(){for(let u=e,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function _0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new Il,r.set(n,[o])):i>=s.length?(o=new Il,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function x0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ne};break;case"SpotLight":t={position:new N,direction:new N,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new N,halfWidth:new N,halfHeight:new N};break}return r[e.id]=t,t}}}function v0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let y0=0;function M0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function S0(r){const e=new x0,t=v0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,s=new Ge,o=new Ge;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,b=0,w=0,E=0;l.sort(M0);for(let M=0,S=l.length;M<S;M++){const C=l[M],B=C.color,D=C.intensity,O=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*D,u+=B.g*D,f+=B.b*D;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],D);E++}else if(C.isDirectionalLight){const P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const k=C.shadow,U=t.get(C);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=P,d++}else if(C.isSpotLight){const P=e.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(B).multiplyScalar(D),P.distance=O,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[x]=P;const k=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,k.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=k.matrix,C.castShadow){const U=t.get(C);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=F,_++}x++}else if(C.isRectAreaLight){const P=e.get(C);P.color.copy(B).multiplyScalar(D),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=P,m++}else if(C.isPointLight){const P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){const k=C.shadow,U=t.get(C);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=P,g++}else if(C.isHemisphereLight){const P=e.get(C);P.skyColor.copy(C.color).multiplyScalar(D),P.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=P,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=E,n.version=y0++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Ll(r){const e=new S0(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function w0(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new Ll(r),e.set(i,[a])):s>=o.length?(a=new Ll(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class b0 extends xn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class T0 extends xn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const E0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`;function R0(r,e,t){let n=new cc;const i=new pe,s=new pe,o=new ct,a=new b0({depthPacking:rd}),c=new T0,l={},h=t.maxTextureSize,u={[zn]:qt,[qt]:zn,[ft]:ft},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:E0,fragmentShader:A0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new I(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let p=this.type;this.render=function(w,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=r.getRenderTarget(),S=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),B=r.state;B.setBlending(ri),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const D=p!==Un&&this.type===Un,O=p===Un&&this.type!==Un;for(let F=0,P=w.length;F<P;F++){const k=w[F],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const z=U.getFrameExtents();if(i.multiply(z),s.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/z.x),i.x=s.x*z.x,U.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/z.y),i.y=s.y*z.y,U.mapSize.y=s.y)),U.map===null||D===!0||O===!0){const te=this.type!==Un?{minFilter:Bt,magFilter:Bt}:{};U.map!==null&&U.map.dispose(),U.map=new Ai(i.x,i.y,te),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}r.setRenderTarget(U.map),r.clear();const Y=U.getViewportCount();for(let te=0;te<Y;te++){const re=U.getViewport(te);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),B.viewport(o),U.updateMatrices(k,te),n=U.getFrustum(),_(E,R,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===Un&&y(U,R),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,S,C)};function y(w,E){const R=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ai(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(E,null,R,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(E,null,R,d,x,null)}function v(w,E,R,M){let S=null;const C=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?c:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const B=S.uuid,D=E.uuid;let O=l[B];O===void 0&&(O={},l[B]=O);let F=O[D];F===void 0&&(F=S.clone(),O[D]=F,E.addEventListener("dispose",b)),S=F}if(S.visible=E.visible,S.wireframe=E.wireframe,M===Un?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const B=r.properties.get(S);B.light=R}return S}function _(w,E,R,M,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Un)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const D=e.update(w),O=w.material;if(Array.isArray(O)){const F=D.groups;for(let P=0,k=F.length;P<k;P++){const U=F[P],z=O[U.materialIndex];if(z&&z.visible){const Y=v(w,z,M,S);w.onBeforeShadow(r,w,E,R,D,Y,U),r.renderBufferDirect(R,null,D,Y,w,U),w.onAfterShadow(r,w,E,R,D,Y,U)}}}else if(O.visible){const F=v(w,O,M,S);w.onBeforeShadow(r,w,E,R,D,F,null),r.renderBufferDirect(R,null,D,F,w,null),w.onAfterShadow(r,w,E,R,D,F,null)}}const B=w.children;for(let D=0,O=B.length;D<O;D++)_(B[D],E,R,M,S)}function b(w){w.target.removeEventListener("dispose",b);for(const R in l){const M=l[R],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const C0={[na]:ia,[sa]:aa,[ra]:ca,[ns]:oa,[ia]:na,[aa]:sa,[ca]:ra,[oa]:ns};function P0(r,e){function t(){let H=!1;const me=new ct;let Q=null;const ie=new ct(0,0,0,0);return{setMask:function(ve){Q!==ve&&!H&&(r.colorMask(ve,ve,ve,ve),Q=ve)},setLocked:function(ve){H=ve},setClear:function(ve,_e,Xe,Et,kt){kt===!0&&(ve*=Et,_e*=Et,Xe*=Et),me.set(ve,_e,Xe,Et),ie.equals(me)===!1&&(r.clearColor(ve,_e,Xe,Et),ie.copy(me))},reset:function(){H=!1,Q=null,ie.set(-1,0,0,0)}}}function n(){let H=!1,me=!1,Q=null,ie=null,ve=null;return{setReversed:function(_e){if(me!==_e){const Xe=e.get("EXT_clip_control");me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const Et=ve;ve=null,this.setClear(Et)}me=_e},getReversed:function(){return me},setTest:function(_e){_e?j(r.DEPTH_TEST):ae(r.DEPTH_TEST)},setMask:function(_e){Q!==_e&&!H&&(r.depthMask(_e),Q=_e)},setFunc:function(_e){if(me&&(_e=C0[_e]),ie!==_e){switch(_e){case na:r.depthFunc(r.NEVER);break;case ia:r.depthFunc(r.ALWAYS);break;case sa:r.depthFunc(r.LESS);break;case ns:r.depthFunc(r.LEQUAL);break;case ra:r.depthFunc(r.EQUAL);break;case oa:r.depthFunc(r.GEQUAL);break;case aa:r.depthFunc(r.GREATER);break;case ca:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ie=_e}},setLocked:function(_e){H=_e},setClear:function(_e){ve!==_e&&(me&&(_e=1-_e),r.clearDepth(_e),ve=_e)},reset:function(){H=!1,Q=null,ie=null,ve=null,me=!1}}}function i(){let H=!1,me=null,Q=null,ie=null,ve=null,_e=null,Xe=null,Et=null,kt=null;return{setTest:function(pt){H||(pt?j(r.STENCIL_TEST):ae(r.STENCIL_TEST))},setMask:function(pt){me!==pt&&!H&&(r.stencilMask(pt),me=pt)},setFunc:function(pt,cn,An){(Q!==pt||ie!==cn||ve!==An)&&(r.stencilFunc(pt,cn,An),Q=pt,ie=cn,ve=An)},setOp:function(pt,cn,An){(_e!==pt||Xe!==cn||Et!==An)&&(r.stencilOp(pt,cn,An),_e=pt,Xe=cn,Et=An)},setLocked:function(pt){H=pt},setClear:function(pt){kt!==pt&&(r.clearStencil(pt),kt=pt)},reset:function(){H=!1,me=null,Q=null,ie=null,ve=null,_e=null,Xe=null,Et=null,kt=null}}}const s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,w=null,E=new Ne(0,0,0),R=0,M=!1,S=null,C=null,B=null,D=null,O=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,k=0;const U=r.getParameter(r.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),P=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),P=k>=2);let z=null,Y={};const te=r.getParameter(r.SCISSOR_BOX),re=r.getParameter(r.VIEWPORT),Se=new ct().fromArray(te),Z=new ct().fromArray(re);function $(H,me,Q,ie){const ve=new Uint8Array(4),_e=r.createTexture();r.bindTexture(H,_e),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xe=0;Xe<Q;Xe++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(me,0,r.RGBA,1,1,ie,0,r.RGBA,r.UNSIGNED_BYTE,ve):r.texImage2D(me+Xe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ve);return _e}const J={};J[r.TEXTURE_2D]=$(r.TEXTURE_2D,r.TEXTURE_2D,1),J[r.TEXTURE_CUBE_MAP]=$(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[r.TEXTURE_2D_ARRAY]=$(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),J[r.TEXTURE_3D]=$(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(r.DEPTH_TEST),o.setFunc(ns),Ke(!1),Ue(Uc),j(r.CULL_FACE),G(ri);function j(H){h[H]!==!0&&(r.enable(H),h[H]=!0)}function ae(H){h[H]!==!1&&(r.disable(H),h[H]=!1)}function le(H,me){return u[H]!==me?(r.bindFramebuffer(H,me),u[H]=me,H===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=me),H===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=me),!0):!1}function Ve(H,me){let Q=d,ie=!1;if(H){Q=f.get(me),Q===void 0&&(Q=[],f.set(me,Q));const ve=H.textures;if(Q.length!==ve.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let _e=0,Xe=ve.length;_e<Xe;_e++)Q[_e]=r.COLOR_ATTACHMENT0+_e;Q.length=ve.length,ie=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,ie=!0);ie&&r.drawBuffers(Q)}function at(H){return g!==H?(r.useProgram(H),g=H,!0):!1}const Ze={[Si]:r.FUNC_ADD,[Ru]:r.FUNC_SUBTRACT,[Cu]:r.FUNC_REVERSE_SUBTRACT};Ze[Pu]=r.MIN,Ze[Iu]=r.MAX;const gt={[Lu]:r.ZERO,[Du]:r.ONE,[Nu]:r.SRC_COLOR,[ea]:r.SRC_ALPHA,[zu]:r.SRC_ALPHA_SATURATE,[Ou]:r.DST_COLOR,[Fu]:r.DST_ALPHA,[Uu]:r.ONE_MINUS_SRC_COLOR,[ta]:r.ONE_MINUS_SRC_ALPHA,[ku]:r.ONE_MINUS_DST_COLOR,[Bu]:r.ONE_MINUS_DST_ALPHA,[Hu]:r.CONSTANT_COLOR,[Vu]:r.ONE_MINUS_CONSTANT_COLOR,[Gu]:r.CONSTANT_ALPHA,[Wu]:r.ONE_MINUS_CONSTANT_ALPHA};function G(H,me,Q,ie,ve,_e,Xe,Et,kt,pt){if(H===ri){x===!0&&(ae(r.BLEND),x=!1);return}if(x===!1&&(j(r.BLEND),x=!0),H!==Au){if(H!==m||pt!==M){if((p!==Si||_!==Si)&&(r.blendEquation(r.FUNC_ADD),p=Si,_=Si),pt)switch(H){case Ji:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fc:r.blendFunc(r.ONE,r.ONE);break;case Bc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Oc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ji:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fc:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Bc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Oc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,v=null,b=null,w=null,E.set(0,0,0),R=0,m=H,M=pt}return}ve=ve||me,_e=_e||Q,Xe=Xe||ie,(me!==p||ve!==_)&&(r.blendEquationSeparate(Ze[me],Ze[ve]),p=me,_=ve),(Q!==y||ie!==v||_e!==b||Xe!==w)&&(r.blendFuncSeparate(gt[Q],gt[ie],gt[_e],gt[Xe]),y=Q,v=ie,b=_e,w=Xe),(Et.equals(E)===!1||kt!==R)&&(r.blendColor(Et.r,Et.g,Et.b,kt),E.copy(Et),R=kt),m=H,M=!1}function Ot(H,me){H.side===ft?ae(r.CULL_FACE):j(r.CULL_FACE);let Q=H.side===qt;me&&(Q=!Q),Ke(Q),H.blending===Ji&&H.transparent===!1?G(ri):G(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const ie=H.stencilWrite;a.setTest(ie),ie&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(r.SAMPLE_ALPHA_TO_COVERAGE):ae(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(H){S!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),S=H)}function Ue(H){H!==Tu?(j(r.CULL_FACE),H!==C&&(H===Uc?r.cullFace(r.BACK):H===Eu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ae(r.CULL_FACE),C=H}function Ie(H){H!==B&&(P&&r.lineWidth(H),B=H)}function lt(H,me,Q){H?(j(r.POLYGON_OFFSET_FILL),(D!==me||O!==Q)&&(r.polygonOffset(me,Q),D=me,O=Q)):ae(r.POLYGON_OFFSET_FILL)}function De(H){H?j(r.SCISSOR_TEST):ae(r.SCISSOR_TEST)}function L(H){H===void 0&&(H=r.TEXTURE0+F-1),z!==H&&(r.activeTexture(H),z=H)}function T(H,me,Q){Q===void 0&&(z===null?Q=r.TEXTURE0+F-1:Q=z);let ie=Y[Q];ie===void 0&&(ie={type:void 0,texture:void 0},Y[Q]=ie),(ie.type!==H||ie.texture!==me)&&(z!==Q&&(r.activeTexture(Q),z=Q),r.bindTexture(H,me||J[H]),ie.type=H,ie.texture=me)}function X(){const H=Y[z];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ne(){try{r.compressedTexImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{r.compressedTexImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{r.texSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{r.texSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function We(){try{r.texStorage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{r.texStorage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{r.texImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{r.texImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(H){Se.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),Se.copy(H))}function we(H){Z.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),Z.copy(H))}function it(H,me){let Q=l.get(me);Q===void 0&&(Q=new WeakMap,l.set(me,Q));let ie=Q.get(H);ie===void 0&&(ie=r.getUniformBlockIndex(me,H.name),Q.set(H,ie))}function $e(H,me){const ie=l.get(me).get(H);c.get(me)!==ie&&(r.uniformBlockBinding(me,ie,H.__bindingPointIndex),c.set(me,ie))}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},z=null,Y={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,w=null,E=new Ne(0,0,0),R=0,M=!1,S=null,C=null,B=null,D=null,O=null,Se.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:ae,bindFramebuffer:le,drawBuffers:Ve,useProgram:at,setBlending:G,setMaterial:Ot,setFlipSided:Ke,setCullFace:Ue,setLineWidth:Ie,setPolygonOffset:lt,setScissorTest:De,activeTexture:L,bindTexture:T,unbindTexture:X,compressedTexImage2D:ne,compressedTexImage3D:se,texImage2D:Me,texImage3D:Fe,updateUBOMapping:it,uniformBlockBinding:$e,texStorage2D:We,texStorage3D:oe,texSubImage2D:ee,texSubImage3D:Ae,compressedTexSubImage2D:ue,compressedTexSubImage3D:ge,scissor:ke,viewport:we,reset:xt}}function Dl(r,e,t,n){const i=I0(n);switch(t){case Ah:return r*e;case Ch:return r*e;case Ph:return r*e*2;case tc:return r*e/i.components*i.byteLength;case nc:return r*e/i.components*i.byteLength;case Ih:return r*e*2/i.components*i.byteLength;case ic:return r*e*2/i.components*i.byteLength;case Rh:return r*e*3/i.components*i.byteLength;case tn:return r*e*4/i.components*i.byteLength;case sc:return r*e*4/i.components*i.byteLength;case Or:case kr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case zr:case Hr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case da:case pa:return Math.max(r,16)*Math.max(e,8)/4;case ua:case fa:return Math.max(r,8)*Math.max(e,8)/2;case ma:case ga:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case _a:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ya:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ba:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ea:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Pa:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Vr:case La:case Da:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Lh:case Na:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ua:case Fa:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(r){switch(r){case Hn:case bh:return{byteLength:1,components:1};case Gs:case Th:case Zs:return{byteLength:2,components:1};case Qa:case ec:return{byteLength:2,components:4};case Ei:case Ja:case gn:return{byteLength:4,components:1};case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function L0(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return d?new OffscreenCanvas(L,T):qs("canvas")}function x(L,T,X){let ne=1;const se=De(L);if((se.width>X||se.height>X)&&(ne=X/Math.max(se.width,se.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ee=Math.floor(ne*se.width),Ae=Math.floor(ne*se.height);u===void 0&&(u=g(ee,Ae));const ue=T?g(ee,Ae):u;return ue.width=ee,ue.height=Ae,ue.getContext("2d").drawImage(L,0,0,ee,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Ae+")."),ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(L,T,X,ne,se=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ee=T;if(T===r.RED&&(X===r.FLOAT&&(ee=r.R32F),X===r.HALF_FLOAT&&(ee=r.R16F),X===r.UNSIGNED_BYTE&&(ee=r.R8)),T===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(ee=r.R8UI),X===r.UNSIGNED_SHORT&&(ee=r.R16UI),X===r.UNSIGNED_INT&&(ee=r.R32UI),X===r.BYTE&&(ee=r.R8I),X===r.SHORT&&(ee=r.R16I),X===r.INT&&(ee=r.R32I)),T===r.RG&&(X===r.FLOAT&&(ee=r.RG32F),X===r.HALF_FLOAT&&(ee=r.RG16F),X===r.UNSIGNED_BYTE&&(ee=r.RG8)),T===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(ee=r.RG8UI),X===r.UNSIGNED_SHORT&&(ee=r.RG16UI),X===r.UNSIGNED_INT&&(ee=r.RG32UI),X===r.BYTE&&(ee=r.RG8I),X===r.SHORT&&(ee=r.RG16I),X===r.INT&&(ee=r.RG32I)),T===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(ee=r.RGB8UI),X===r.UNSIGNED_SHORT&&(ee=r.RGB16UI),X===r.UNSIGNED_INT&&(ee=r.RGB32UI),X===r.BYTE&&(ee=r.RGB8I),X===r.SHORT&&(ee=r.RGB16I),X===r.INT&&(ee=r.RGB32I)),T===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(ee=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(ee=r.RGBA16UI),X===r.UNSIGNED_INT&&(ee=r.RGBA32UI),X===r.BYTE&&(ee=r.RGBA8I),X===r.SHORT&&(ee=r.RGBA16I),X===r.INT&&(ee=r.RGBA32I)),T===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(ee=r.RGB9_E5),T===r.RGBA){const Ae=se?eo:nt.getTransfer(ne);X===r.FLOAT&&(ee=r.RGBA32F),X===r.HALF_FLOAT&&(ee=r.RGBA16F),X===r.UNSIGNED_BYTE&&(ee=Ae===_t?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(ee=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(ee=r.RGB5_A1)}return(ee===r.R16F||ee===r.R32F||ee===r.RG16F||ee===r.RG32F||ee===r.RGBA16F||ee===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(L,T){let X;return L?T===null||T===Ei||T===rs?X=r.DEPTH24_STENCIL8:T===gn?X=r.DEPTH32F_STENCIL8:T===Gs&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===rs?X=r.DEPTH_COMPONENT24:T===gn?X=r.DEPTH_COMPONENT32F:T===Gs&&(X=r.DEPTH_COMPONENT16),X}function b(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Bt&&L.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){const T=L.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function E(L){const T=L.target;T.removeEventListener("dispose",E),S(T)}function R(L){const T=n.get(L);if(T.__webglInit===void 0)return;const X=L.source,ne=f.get(X);if(ne){const se=ne[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(L),Object.keys(ne).length===0&&f.delete(X)}n.remove(L)}function M(L){const T=n.get(L);r.deleteTexture(T.__webglTexture);const X=L.source,ne=f.get(X);delete ne[T.__cacheKey],o.memory.textures--}function S(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let se=0;se<T.__webglFramebuffer[ne].length;se++)r.deleteFramebuffer(T.__webglFramebuffer[ne][se]);else r.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)r.deleteFramebuffer(T.__webglFramebuffer[ne]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const X=L.textures;for(let ne=0,se=X.length;ne<se;ne++){const ee=n.get(X[ne]);ee.__webglTexture&&(r.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(X[ne])}n.remove(L)}let C=0;function B(){C=0}function D(){const L=C;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),C+=1,L}function O(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function F(L,T){const X=n.get(L);if(L.isVideoTexture&&Ie(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const ne=L.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,L,T);return}}t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+T)}function P(L,T){const X=n.get(L);if(L.version>0&&X.__version!==L.version){Z(X,L,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+T)}function k(L,T){const X=n.get(L);if(L.version>0&&X.__version!==L.version){Z(X,L,T);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+T)}function U(L,T){const X=n.get(L);if(L.version>0&&X.__version!==L.version){$(X,L,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+T)}const z={[Vt]:r.REPEAT,[ti]:r.CLAMP_TO_EDGE,[qr]:r.MIRRORED_REPEAT},Y={[Bt]:r.NEAREST,[wh]:r.NEAREST_MIPMAP_NEAREST,[Ds]:r.NEAREST_MIPMAP_LINEAR,[en]:r.LINEAR,[Br]:r.LINEAR_MIPMAP_NEAREST,[Bn]:r.LINEAR_MIPMAP_LINEAR},te={[ad]:r.NEVER,[fd]:r.ALWAYS,[cd]:r.LESS,[Nh]:r.LEQUAL,[ld]:r.EQUAL,[dd]:r.GEQUAL,[hd]:r.GREATER,[ud]:r.NOTEQUAL};function re(L,T){if(T.type===gn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===en||T.magFilter===Br||T.magFilter===Ds||T.magFilter===Bn||T.minFilter===en||T.minFilter===Br||T.minFilter===Ds||T.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,z[T.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,z[T.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,z[T.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,Y[T.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bt||T.minFilter!==Ds&&T.minFilter!==Bn||T.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Se(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",w));const ne=T.source;let se=f.get(ne);se===void 0&&(se={},f.set(ne,se));const ee=O(T);if(ee!==L.__cacheKey){se[ee]===void 0&&(se[ee]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),se[ee].usedTimes++;const Ae=se[L.__cacheKey];Ae!==void 0&&(se[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(T)),L.__cacheKey=ee,L.__webglTexture=se[ee].texture}return X}function Z(L,T,X){let ne=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=r.TEXTURE_3D);const se=Se(L,T),ee=T.source;t.bindTexture(ne,L.__webglTexture,r.TEXTURE0+X);const Ae=n.get(ee);if(ee.version!==Ae.__version||se===!0){t.activeTexture(r.TEXTURE0+X);const ue=nt.getPrimaries(nt.workingColorSpace),ge=T.colorSpace===ei?null:nt.getPrimaries(T.colorSpace),We=T.colorSpace===ei||ue===ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let oe=x(T.image,!1,i.maxTextureSize);oe=lt(T,oe);const Me=s.convert(T.format,T.colorSpace),Fe=s.convert(T.type);let ke=v(T.internalFormat,Me,Fe,T.colorSpace,T.isVideoTexture);re(ne,T);let we;const it=T.mipmaps,$e=T.isVideoTexture!==!0,xt=Ae.__version===void 0||se===!0,H=ee.dataReady,me=b(T,oe);if(T.isDepthTexture)ke=_(T.format===os,T.type),xt&&($e?t.texStorage2D(r.TEXTURE_2D,1,ke,oe.width,oe.height):t.texImage2D(r.TEXTURE_2D,0,ke,oe.width,oe.height,0,Me,Fe,null));else if(T.isDataTexture)if(it.length>0){$e&&xt&&t.texStorage2D(r.TEXTURE_2D,me,ke,it[0].width,it[0].height);for(let Q=0,ie=it.length;Q<ie;Q++)we=it[Q],$e?H&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,we.width,we.height,Me,Fe,we.data):t.texImage2D(r.TEXTURE_2D,Q,ke,we.width,we.height,0,Me,Fe,we.data);T.generateMipmaps=!1}else $e?(xt&&t.texStorage2D(r.TEXTURE_2D,me,ke,oe.width,oe.height),H&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,oe.width,oe.height,Me,Fe,oe.data)):t.texImage2D(r.TEXTURE_2D,0,ke,oe.width,oe.height,0,Me,Fe,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$e&&xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,ke,it[0].width,it[0].height,oe.depth);for(let Q=0,ie=it.length;Q<ie;Q++)if(we=it[Q],T.format!==tn)if(Me!==null)if($e){if(H)if(T.layerUpdates.size>0){const ve=Dl(we.width,we.height,T.format,T.type);for(const _e of T.layerUpdates){const Xe=we.data.subarray(_e*ve/we.data.BYTES_PER_ELEMENT,(_e+1)*ve/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,_e,we.width,we.height,1,Me,Xe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,we.width,we.height,oe.depth,Me,we.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,ke,we.width,we.height,oe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?H&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,we.width,we.height,oe.depth,Me,Fe,we.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Q,ke,we.width,we.height,oe.depth,0,Me,Fe,we.data)}else{$e&&xt&&t.texStorage2D(r.TEXTURE_2D,me,ke,it[0].width,it[0].height);for(let Q=0,ie=it.length;Q<ie;Q++)we=it[Q],T.format!==tn?Me!==null?$e?H&&t.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,we.width,we.height,Me,we.data):t.compressedTexImage2D(r.TEXTURE_2D,Q,ke,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?H&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,we.width,we.height,Me,Fe,we.data):t.texImage2D(r.TEXTURE_2D,Q,ke,we.width,we.height,0,Me,Fe,we.data)}else if(T.isDataArrayTexture)if($e){if(xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,ke,oe.width,oe.height,oe.depth),H)if(T.layerUpdates.size>0){const Q=Dl(oe.width,oe.height,T.format,T.type);for(const ie of T.layerUpdates){const ve=oe.data.subarray(ie*Q/oe.data.BYTES_PER_ELEMENT,(ie+1)*Q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,Me,Fe,ve)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,Fe,oe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ke,oe.width,oe.height,oe.depth,0,Me,Fe,oe.data);else if(T.isData3DTexture)$e?(xt&&t.texStorage3D(r.TEXTURE_3D,me,ke,oe.width,oe.height,oe.depth),H&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,Fe,oe.data)):t.texImage3D(r.TEXTURE_3D,0,ke,oe.width,oe.height,oe.depth,0,Me,Fe,oe.data);else if(T.isFramebufferTexture){if(xt)if($e)t.texStorage2D(r.TEXTURE_2D,me,ke,oe.width,oe.height);else{let Q=oe.width,ie=oe.height;for(let ve=0;ve<me;ve++)t.texImage2D(r.TEXTURE_2D,ve,ke,Q,ie,0,Me,Fe,null),Q>>=1,ie>>=1}}else if(it.length>0){if($e&&xt){const Q=De(it[0]);t.texStorage2D(r.TEXTURE_2D,me,ke,Q.width,Q.height)}for(let Q=0,ie=it.length;Q<ie;Q++)we=it[Q],$e?H&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,Me,Fe,we):t.texImage2D(r.TEXTURE_2D,Q,ke,Me,Fe,we);T.generateMipmaps=!1}else if($e){if(xt){const Q=De(oe);t.texStorage2D(r.TEXTURE_2D,me,ke,Q.width,Q.height)}H&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me,Fe,oe)}else t.texImage2D(r.TEXTURE_2D,0,ke,Me,Fe,oe);m(T)&&p(ne),Ae.__version=ee.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function $(L,T,X){if(T.image.length!==6)return;const ne=Se(L,T),se=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+X);const ee=n.get(se);if(se.version!==ee.__version||ne===!0){t.activeTexture(r.TEXTURE0+X);const Ae=nt.getPrimaries(nt.workingColorSpace),ue=T.colorSpace===ei?null:nt.getPrimaries(T.colorSpace),ge=T.colorSpace===ei||Ae===ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const We=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,Me=[];for(let ie=0;ie<6;ie++)!We&&!oe?Me[ie]=x(T.image[ie],!0,i.maxCubemapSize):Me[ie]=oe?T.image[ie].image:T.image[ie],Me[ie]=lt(T,Me[ie]);const Fe=Me[0],ke=s.convert(T.format,T.colorSpace),we=s.convert(T.type),it=v(T.internalFormat,ke,we,T.colorSpace),$e=T.isVideoTexture!==!0,xt=ee.__version===void 0||ne===!0,H=se.dataReady;let me=b(T,Fe);re(r.TEXTURE_CUBE_MAP,T);let Q;if(We){$e&&xt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,me,it,Fe.width,Fe.height);for(let ie=0;ie<6;ie++){Q=Me[ie].mipmaps;for(let ve=0;ve<Q.length;ve++){const _e=Q[ve];T.format!==tn?ke!==null?$e?H&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,0,0,_e.width,_e.height,ke,_e.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,it,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,0,0,_e.width,_e.height,ke,we,_e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,it,_e.width,_e.height,0,ke,we,_e.data)}}}else{if(Q=T.mipmaps,$e&&xt){Q.length>0&&me++;const ie=De(Me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,me,it,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(oe){$e?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Me[ie].width,Me[ie].height,ke,we,Me[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,Me[ie].width,Me[ie].height,0,ke,we,Me[ie].data);for(let ve=0;ve<Q.length;ve++){const Xe=Q[ve].image[ie].image;$e?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,0,0,Xe.width,Xe.height,ke,we,Xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,it,Xe.width,Xe.height,0,ke,we,Xe.data)}}else{$e?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ke,we,Me[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,ke,we,Me[ie]);for(let ve=0;ve<Q.length;ve++){const _e=Q[ve];$e?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,0,0,ke,we,_e.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,it,ke,we,_e.image[ie])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),ee.__version=se.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function J(L,T,X,ne,se,ee){const Ae=s.convert(X.format,X.colorSpace),ue=s.convert(X.type),ge=v(X.internalFormat,Ae,ue,X.colorSpace),We=n.get(T),oe=n.get(X);if(oe.__renderTarget=T,!We.__hasExternalTextures){const Me=Math.max(1,T.width>>ee),Fe=Math.max(1,T.height>>ee);se===r.TEXTURE_3D||se===r.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,ge,Me,Fe,T.depth,0,Ae,ue,null):t.texImage2D(se,ee,ge,Me,Fe,0,Ae,ue,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Ue(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ne,se,oe.__webglTexture,0,Ke(T)):(se===r.TEXTURE_2D||se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ne,se,oe.__webglTexture,ee),t.bindFramebuffer(r.FRAMEBUFFER,null)}function j(L,T,X){if(r.bindRenderbuffer(r.RENDERBUFFER,L),T.depthBuffer){const ne=T.depthTexture,se=ne&&ne.isDepthTexture?ne.type:null,ee=_(T.stencilBuffer,se),Ae=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=Ke(T);Ue(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue,ee,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue,ee,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ee,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ae,r.RENDERBUFFER,L)}else{const ne=T.textures;for(let se=0;se<ne.length;se++){const ee=ne[se],Ae=s.convert(ee.format,ee.colorSpace),ue=s.convert(ee.type),ge=v(ee.internalFormat,Ae,ue,ee.colorSpace),We=Ke(T);X&&Ue(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,We,ge,T.width,T.height):Ue(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,We,ge,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ge,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ae(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(T.depthTexture);ne.__renderTarget=T,(!ne.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const se=ne.__webglTexture,ee=Ke(T);if(T.depthTexture.format===Qi)Ue(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0,ee):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0);else if(T.depthTexture.format===os)Ue(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0,ee):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function le(L){const T=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ne=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",se)};ne.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=ne}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ae(T.__webglFramebuffer,L)}else if(X){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=r.createRenderbuffer(),j(T.__webglDepthbuffer[ne],L,!1);else{const se=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[ne];r.bindRenderbuffer(r.RENDERBUFFER,ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),j(T.__webglDepthbuffer,L,!1);else{const ne=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,se),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,se)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ve(L,T,X){const ne=n.get(L);T!==void 0&&J(ne.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&le(L)}function at(L){const T=L.texture,X=n.get(L),ne=n.get(T);L.addEventListener("dispose",E);const se=L.textures,ee=L.isWebGLCubeRenderTarget===!0,Ae=se.length>1;if(Ae||(ne.__webglTexture===void 0&&(ne.__webglTexture=r.createTexture()),ne.__version=T.version,o.memory.textures++),ee){X.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[ue]=[];for(let ge=0;ge<T.mipmaps.length;ge++)X.__webglFramebuffer[ue][ge]=r.createFramebuffer()}else X.__webglFramebuffer[ue]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)X.__webglFramebuffer[ue]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(Ae)for(let ue=0,ge=se.length;ue<ge;ue++){const We=n.get(se[ue]);We.__webglTexture===void 0&&(We.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Ue(L)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ue=0;ue<se.length;ue++){const ge=se[ue];X.__webglColorRenderbuffer[ue]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[ue]);const We=s.convert(ge.format,ge.colorSpace),oe=s.convert(ge.type),Me=v(ge.internalFormat,We,oe,ge.colorSpace,L.isXRRenderTarget===!0),Fe=Ke(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Fe,Me,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,X.__webglColorRenderbuffer[ue])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),j(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ee){t.bindTexture(r.TEXTURE_CUBE_MAP,ne.__webglTexture),re(r.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)J(X.__webglFramebuffer[ue][ge],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else J(X.__webglFramebuffer[ue],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(T)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ue=0,ge=se.length;ue<ge;ue++){const We=se[ue],oe=n.get(We);t.bindTexture(r.TEXTURE_2D,oe.__webglTexture),re(r.TEXTURE_2D,We),J(X.__webglFramebuffer,L,We,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,0),m(We)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let ue=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),re(ue,T),T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)J(X.__webglFramebuffer[ge],L,T,r.COLOR_ATTACHMENT0,ue,ge);else J(X.__webglFramebuffer,L,T,r.COLOR_ATTACHMENT0,ue,0);m(T)&&p(ue),t.unbindTexture()}L.depthBuffer&&le(L)}function Ze(L){const T=L.textures;for(let X=0,ne=T.length;X<ne;X++){const se=T[X];if(m(se)){const ee=y(L),Ae=n.get(se).__webglTexture;t.bindTexture(ee,Ae),p(ee),t.unbindTexture()}}}const gt=[],G=[];function Ot(L){if(L.samples>0){if(Ue(L)===!1){const T=L.textures,X=L.width,ne=L.height;let se=r.COLOR_BUFFER_BIT;const ee=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=n.get(L),ue=T.length>1;if(ue)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=r.STENCIL_BUFFER_BIT)),ue){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);const We=n.get(T[ge]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,We,0)}r.blitFramebuffer(0,0,X,ne,0,0,X,ne,se,r.NEAREST),c===!0&&(gt.length=0,G.length=0,gt.push(r.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.resolveDepthBuffer===!1&&(gt.push(ee),G.push(ee),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,G)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ue)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);const We=n.get(T[ge]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,We,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Ke(L){return Math.min(i.maxSamples,L.samples)}function Ue(L){const T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(L){const T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function lt(L,T){const X=L.colorSpace,ne=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Kt&&X!==ei&&(nt.getTransfer(X)===_t?(ne!==tn||se!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function De(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=F,this.setTexture2DArray=P,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=Ve,this.setupRenderTarget=at,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Ue}function D0(r,e){function t(n,i=ei){let s;const o=nt.getTransfer(i);if(n===Hn)return r.UNSIGNED_BYTE;if(n===Qa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return r.BYTE;if(n===Th)return r.SHORT;if(n===Gs)return r.UNSIGNED_SHORT;if(n===Ja)return r.INT;if(n===Ei)return r.UNSIGNED_INT;if(n===gn)return r.FLOAT;if(n===Zs)return r.HALF_FLOAT;if(n===Ah)return r.ALPHA;if(n===Rh)return r.RGB;if(n===tn)return r.RGBA;if(n===Ch)return r.LUMINANCE;if(n===Ph)return r.LUMINANCE_ALPHA;if(n===Qi)return r.DEPTH_COMPONENT;if(n===os)return r.DEPTH_STENCIL;if(n===tc)return r.RED;if(n===nc)return r.RED_INTEGER;if(n===Ih)return r.RG;if(n===ic)return r.RG_INTEGER;if(n===sc)return r.RGBA_INTEGER;if(n===Or||n===kr||n===zr||n===Hr)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Or)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Or)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ma||n===ga)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_a)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xa||n===va||n===ya||n===Ma||n===Sa||n===wa||n===ba||n===Ta||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ba)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ta)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vr||n===La||n===Da)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Vr)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===La)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===Na||n===Ua||n===Fa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}class N0 extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class fe extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const U0={type:"move"};class Fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const F0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B0=`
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

}`;class O0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new It,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vn({vertexShader:F0,fragmentShader:B0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k0 extends Ci{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=new O0,m=t.getContextAttributes();let p=null,y=null;const v=[],_=[],b=new pe;let w=null;const E=new Xt;E.viewport=new ct;const R=new Xt;R.viewport=new ct;const M=[E,R],S=new N0;let C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=v[Z];return $===void 0&&($=new Fo,v[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=v[Z];return $===void 0&&($=new Fo,v[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=v[Z];return $===void 0&&($=new Fo,v[Z]=$),$.getHandSpace()};function D(Z){const $=_.indexOf(Z.inputSource);if($===-1)return;const J=v[$];J!==void 0&&(J.update(Z.inputSource,Z.frame,l||o),J.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",F);for(let Z=0;Z<v.length;Z++){const $=_[Z];$!==null&&(_[Z]=null,v[Z].disconnect($))}C=null,B=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,i=null,y=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",O),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0){const $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ai(d.framebufferWidth,d.framebufferHeight,{format:tn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let $=null,J=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=m.stencil?os:Qi,J=m.stencil?rs:Ei);const ae={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:s};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(ae),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ai(f.textureWidth,f.textureHeight,{format:tn,type:Hn,depthTexture:new qh(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(Z){for(let $=0;$<Z.removed.length;$++){const J=Z.removed[$],j=_.indexOf(J);j>=0&&(_[j]=null,v[j].disconnect(J))}for(let $=0;$<Z.added.length;$++){const J=Z.added[$];let j=_.indexOf(J);if(j===-1){for(let le=0;le<v.length;le++)if(le>=_.length){_.push(J),j=le;break}else if(_[le]===null){_[le]=J,j=le;break}if(j===-1)break}const ae=v[j];ae&&ae.connect(J)}}const P=new N,k=new N;function U(Z,$,J){P.setFromMatrixPosition($.matrixWorld),k.setFromMatrixPosition(J.matrixWorld);const j=P.distanceTo(k),ae=$.projectionMatrix.elements,le=J.projectionMatrix.elements,Ve=ae[14]/(ae[10]-1),at=ae[14]/(ae[10]+1),Ze=(ae[9]+1)/ae[5],gt=(ae[9]-1)/ae[5],G=(ae[8]-1)/ae[0],Ot=(le[8]+1)/le[0],Ke=Ve*G,Ue=Ve*Ot,Ie=j/(-G+Ot),lt=Ie*-G;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(lt),Z.translateZ(Ie),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ae[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const De=Ve+Ie,L=at+Ie,T=Ke-lt,X=Ue+(j-lt),ne=Ze*at/L*De,se=gt*at/L*De;Z.projectionMatrix.makePerspective(T,X,ne,se,De,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function z(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let $=Z.near,J=Z.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(J=x.depthFar)),S.near=R.near=E.near=$,S.far=R.far=E.far=J,(C!==S.near||B!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,B=S.far),E.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,S.layers.mask=E.layers.mask|R.layers.mask;const j=Z.parent,ae=S.cameras;z(S,j);for(let le=0;le<ae.length;le++)z(ae[le],j);ae.length===2?U(S,E,R):S.projectionMatrix.copy(E.projectionMatrix),Y(Z,S,j)};function Y(Z,$,J){J===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(J.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=as*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let te=null;function re(Z,$){if(h=$.getViewerPose(l||o),g=$,h!==null){const J=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let j=!1;J.length!==S.cameras.length&&(S.cameras.length=0,j=!0);for(let le=0;le<J.length;le++){const Ve=J[le];let at=null;if(d!==null)at=d.getViewport(Ve);else{const gt=u.getViewSubImage(f,Ve);at=gt.viewport,le===0&&(e.setRenderTargetTextures(y,gt.colorTexture,f.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(y))}let Ze=M[le];Ze===void 0&&(Ze=new Xt,Ze.layers.enable(le),Ze.viewport=new ct,M[le]=Ze),Ze.matrix.fromArray(Ve.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Ve.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(at.x,at.y,at.width,at.height),le===0&&(S.matrix.copy(Ze.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),j===!0&&S.cameras.push(Ze)}const ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")){const le=u.getDepthInformation(J[0]);le&&le.isValid&&le.texture&&x.init(e,le,i.renderState)}}for(let J=0;J<v.length;J++){const j=_[J],ae=v[J];j!==null&&ae!==void 0&&ae.update(j,$,l||o)}te&&te(Z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const Se=new Xh;Se.setAnimationLoop(re),this.setAnimationLoop=function(Z){te=Z},this.dispose=function(){}}}const xi=new Mn,z0=new Ge;function H0(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,xi.copy(_),xi.x*=-1,xi.y*=-1,xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(z0.makeRotationFromEuler(xi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function V0(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const b=v.program;n.updateUBOMapping(y,b);const w=e.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function h(y){const v=u();y.__bindingPointIndex=v;const _=r.createBuffer(),b=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,b,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=i[y.id],_=y.uniforms,b=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,E=_.length;w<E;w++){const R=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,S=R.length;M<S;M++){const C=R[M];if(d(C,w,M,b)===!0){const B=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let F=0;F<D.length;F++){const P=D[F],k=x(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,r.bufferSubData(r.UNIFORM_BUFFER,B+O,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,O),O+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,v,_,b){const w=y.value,E=v+"_"+_;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{const R=b[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return b[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const v=y.uniforms;let _=0;const b=16;for(let E=0,R=v.length;E<R;E++){const M=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,C=M.length;S<C;S++){const B=M[S],D=Array.isArray(B.value)?B.value:[B.value];for(let O=0,F=D.length;O<F;O++){const P=D[O],k=x(P),U=_%b,z=U%k.boundary,Y=U+z;_+=z,Y!==0&&b-Y<k.storage&&(_+=b-Y),B.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=k.storage}}}const w=_%b;return w>0&&(_+=b-w),y.__size=_,y.__cache={},this}function x(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}class G0{constructor(e={}){const{canvas:t=Pd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=oi,this.toneMappingExposure=1;const _=this;let b=!1,w=0,E=0,R=null,M=-1,S=null;const C=new ct,B=new ct;let D=null;const O=new Ne(0);let F=0,P=t.width,k=t.height,U=1,z=null,Y=null;const te=new ct(0,0,P,k),re=new ct(0,0,P,k);let Se=!1;const Z=new cc;let $=!1,J=!1;const j=new Ge,ae=new Ge,le=new N,Ve=new ct,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function gt(){return R===null?U:1}let G=n;function Ot(A,V){return t.getContext(A,V)}try{const A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Za}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",_e,!1),G===null){const V="webgl2";if(G=Ot(V,A),G===null)throw Ot(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ke,Ue,Ie,lt,De,L,T,X,ne,se,ee,Ae,ue,ge,We,oe,Me,Fe,ke,we,it,$e,xt,H;function me(){Ke=new Km(G),Ke.init(),$e=new D0(G,Ke),Ue=new Vm(G,Ke,e,$e),Ie=new P0(G,Ke),Ue.reverseDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),lt=new Zm(G),De=new m0,L=new L0(G,Ke,Ie,De,Ue,$e,lt),T=new Wm(_),X=new Ym(_),ne=new sf(G),xt=new zm(G,ne),se=new $m(G,ne,lt,xt),ee=new Qm(G,se,ne,lt),ke=new Jm(G,Ue,L),oe=new Gm(De),Ae=new p0(_,T,X,Ke,Ue,xt,oe),ue=new H0(_,De),ge=new _0,We=new w0(Ke),Fe=new km(_,T,X,Ie,ee,d,c),Me=new R0(_,ee,Ue),H=new V0(G,lt,Ue,Ie),we=new Hm(G,Ke,lt),it=new jm(G,Ke,lt),lt.programs=Ae.programs,_.capabilities=Ue,_.extensions=Ke,_.properties=De,_.renderLists=ge,_.shadowMap=Me,_.state=Ie,_.info=lt}me();const Q=new k0(_,G);this.xr=Q,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const A=Ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(P,k,!1))},this.getSize=function(A){return A.set(P,k)},this.setSize=function(A,V,q=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=A,k=V,t.width=Math.floor(A*U),t.height=Math.floor(V*U),q===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(P*U,k*U).floor()},this.setDrawingBufferSize=function(A,V,q){P=A,k=V,U=q,t.width=Math.floor(A*q),t.height=Math.floor(V*q),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,V,q,K){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,V,q,K),Ie.viewport(C.copy(te).multiplyScalar(U).round())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,V,q,K){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,V,q,K),Ie.scissor(B.copy(re).multiplyScalar(U).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(A){Ie.setScissorTest(Se=A)},this.setOpaqueSort=function(A){z=A},this.setTransparentSort=function(A){Y=A},this.getClearColor=function(A){return A.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(A=!0,V=!0,q=!0){let K=0;if(A){let W=!1;if(R!==null){const ce=R.texture.format;W=ce===sc||ce===ic||ce===nc}if(W){const ce=R.texture.type,xe=ce===Hn||ce===Ei||ce===Gs||ce===rs||ce===Qa||ce===ec,Re=Fe.getClearColor(),Ce=Fe.getClearAlpha(),He=Re.r,qe=Re.g,Pe=Re.b;xe?(g[0]=He,g[1]=qe,g[2]=Pe,g[3]=Ce,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=He,x[1]=qe,x[2]=Pe,x[3]=Ce,G.clearBufferiv(G.COLOR,0,x))}else K|=G.COLOR_BUFFER_BIT}V&&(K|=G.DEPTH_BUFFER_BIT),q&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ge.dispose(),We.dispose(),De.dispose(),T.dispose(),X.dispose(),ee.dispose(),xt.dispose(),H.dispose(),Ae.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ac),Q.removeEventListener("sessionend",Rc),di.stop()};function ie(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=lt.autoReset,V=Me.enabled,q=Me.autoUpdate,K=Me.needsUpdate,W=Me.type;me(),lt.autoReset=A,Me.enabled=V,Me.autoUpdate=q,Me.needsUpdate=K,Me.type=W}function _e(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){const V=A.target;V.removeEventListener("dispose",Xe),Et(V)}function Et(A){kt(A),De.remove(A)}function kt(A){const V=De.get(A).programs;V!==void 0&&(V.forEach(function(q){Ae.releaseProgram(q)}),A.isShaderMaterial&&Ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,q,K,W,ce){V===null&&(V=at);const xe=W.isMesh&&W.matrixWorld.determinant()<0,Re=yu(A,V,q,K,W);Ie.setMaterial(K,xe);let Ce=q.index,He=1;if(K.wireframe===!0){if(Ce=se.getWireframeAttribute(q),Ce===void 0)return;He=2}const qe=q.drawRange,Pe=q.attributes.position;let ot=qe.start*He,vt=(qe.start+qe.count)*He;ce!==null&&(ot=Math.max(ot,ce.start*He),vt=Math.min(vt,(ce.start+ce.count)*He)),Ce!==null?(ot=Math.max(ot,0),vt=Math.min(vt,Ce.count)):Pe!=null&&(ot=Math.max(ot,0),vt=Math.min(vt,Pe.count));const yt=vt-ot;if(yt<0||yt===1/0)return;xt.setup(W,K,Re,q,Ce);let $t,ht=we;if(Ce!==null&&($t=ne.get(Ce),ht=it,ht.setIndex($t)),W.isMesh)K.wireframe===!0?(Ie.setLineWidth(K.wireframeLinewidth*gt()),ht.setMode(G.LINES)):ht.setMode(G.TRIANGLES);else if(W.isLine){let Le=K.linewidth;Le===void 0&&(Le=1),Ie.setLineWidth(Le*gt()),W.isLineSegments?ht.setMode(G.LINES):W.isLineLoop?ht.setMode(G.LINE_LOOP):ht.setMode(G.LINE_STRIP)}else W.isPoints?ht.setMode(G.POINTS):W.isSprite&&ht.setMode(G.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ht.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))ht.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Le=W._multiDrawStarts,Rn=W._multiDrawCounts,ut=W._multiDrawCount,ln=Ce?ne.get(Ce).bytesPerElement:1,Ii=De.get(K).currentProgram.getUniforms();for(let Zt=0;Zt<ut;Zt++)Ii.setValue(G,"_gl_DrawID",Zt),ht.render(Le[Zt]/ln,Rn[Zt])}else if(W.isInstancedMesh)ht.renderInstances(ot,yt,W.count);else if(q.isInstancedBufferGeometry){const Le=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rn=Math.min(q.instanceCount,Le);ht.renderInstances(ot,yt,Rn)}else ht.render(ot,yt)};function pt(A,V,q){A.transparent===!0&&A.side===ft&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,sr(A,V,q),A.side=zn,A.needsUpdate=!0,sr(A,V,q),A.side=ft):sr(A,V,q)}this.compile=function(A,V,q=null){q===null&&(q=A),p=We.get(q),p.init(V),v.push(p),q.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),A!==q&&A.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const K=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ce=W.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){const Re=ce[xe];pt(Re,q,W),K.add(Re)}else pt(ce,q,W),K.add(ce)}),v.pop(),p=null,K},this.compileAsync=function(A,V,q=null){const K=this.compile(A,V,q);return new Promise(W=>{function ce(){if(K.forEach(function(xe){De.get(xe).currentProgram.isReady()&&K.delete(xe)}),K.size===0){W(A);return}setTimeout(ce,10)}Ke.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let cn=null;function An(A){cn&&cn(A)}function Ac(){di.stop()}function Rc(){di.start()}const di=new Xh;di.setAnimationLoop(An),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(A){cn=A,Q.setAnimationLoop(A),A===null?di.stop():di.start()},Q.addEventListener("sessionstart",Ac),Q.addEventListener("sessionend",Rc),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,V,R),p=We.get(A,v.length),p.init(V),v.push(p),ae.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Z.setFromProjectionMatrix(ae),J=this.localClippingEnabled,$=oe.init(this.clippingPlanes,J),m=ge.get(A,y.length),m.init(),y.push(m),Q.enabled===!0&&Q.isPresenting===!0){const ce=_.xr.getDepthSensingMesh();ce!==null&&ro(ce,V,-1/0,_.sortObjects)}ro(A,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(z,Y),Ze=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ze&&Fe.addToRenderList(m,A),this.info.render.frame++,$===!0&&oe.beginShadows();const q=p.state.shadowsArray;Me.render(q,A,V),$===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,W=m.transmissive;if(p.setupLights(),V.isArrayCamera){const ce=V.cameras;if(W.length>0)for(let xe=0,Re=ce.length;xe<Re;xe++){const Ce=ce[xe];Pc(K,W,A,Ce)}Ze&&Fe.render(A);for(let xe=0,Re=ce.length;xe<Re;xe++){const Ce=ce[xe];Cc(m,A,Ce,Ce.viewport)}}else W.length>0&&Pc(K,W,A,V),Ze&&Fe.render(A),Cc(m,A,V);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,V),xt.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],$===!0&&oe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ro(A,V,q,K){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){K&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ae);const xe=ee.update(A),Re=A.material;Re.visible&&m.push(A,xe,Re,q,Ve.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){const xe=ee.update(A),Re=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ve.copy(xe.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(ae)),Array.isArray(Re)){const Ce=xe.groups;for(let He=0,qe=Ce.length;He<qe;He++){const Pe=Ce[He],ot=Re[Pe.materialIndex];ot&&ot.visible&&m.push(A,xe,ot,q,Ve.z,Pe)}}else Re.visible&&m.push(A,xe,Re,q,Ve.z,null)}}const ce=A.children;for(let xe=0,Re=ce.length;xe<Re;xe++)ro(ce[xe],V,q,K)}function Cc(A,V,q,K){const W=A.opaque,ce=A.transmissive,xe=A.transparent;p.setupLightsView(q),$===!0&&oe.setGlobalState(_.clippingPlanes,q),K&&Ie.viewport(C.copy(K)),W.length>0&&ir(W,V,q),ce.length>0&&ir(ce,V,q),xe.length>0&&ir(xe,V,q),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Pc(A,V,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Ai(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?Zs:Hn,minFilter:Bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const ce=p.state.transmissionRenderTarget[K.id],xe=K.viewport||C;ce.setSize(xe.z,xe.w);const Re=_.getRenderTarget();_.setRenderTarget(ce),_.getClearColor(O),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Ze&&Fe.render(q);const Ce=_.toneMapping;_.toneMapping=oi;const He=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),$===!0&&oe.setGlobalState(_.clippingPlanes,K),ir(A,q,K),L.updateMultisampleRenderTarget(ce),L.updateRenderTargetMipmap(ce),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Pe=0,ot=V.length;Pe<ot;Pe++){const vt=V[Pe],yt=vt.object,$t=vt.geometry,ht=vt.material,Le=vt.group;if(ht.side===ft&&yt.layers.test(K.layers)){const Rn=ht.side;ht.side=qt,ht.needsUpdate=!0,Ic(yt,q,K,$t,ht,Le),ht.side=Rn,ht.needsUpdate=!0,qe=!0}}qe===!0&&(L.updateMultisampleRenderTarget(ce),L.updateRenderTargetMipmap(ce))}_.setRenderTarget(Re),_.setClearColor(O,F),He!==void 0&&(K.viewport=He),_.toneMapping=Ce}function ir(A,V,q){const K=V.isScene===!0?V.overrideMaterial:null;for(let W=0,ce=A.length;W<ce;W++){const xe=A[W],Re=xe.object,Ce=xe.geometry,He=K===null?xe.material:K,qe=xe.group;Re.layers.test(q.layers)&&Ic(Re,V,q,Ce,He,qe)}}function Ic(A,V,q,K,W,ce){A.onBeforeRender(_,V,q,K,W,ce),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(_,V,q,K,A,ce),W.transparent===!0&&W.side===ft&&W.forceSinglePass===!1?(W.side=qt,W.needsUpdate=!0,_.renderBufferDirect(q,V,K,W,A,ce),W.side=zn,W.needsUpdate=!0,_.renderBufferDirect(q,V,K,W,A,ce),W.side=ft):_.renderBufferDirect(q,V,K,W,A,ce),A.onAfterRender(_,V,q,K,W,ce)}function sr(A,V,q){V.isScene!==!0&&(V=at);const K=De.get(A),W=p.state.lights,ce=p.state.shadowsArray,xe=W.state.version,Re=Ae.getParameters(A,W.state,ce,V,q),Ce=Ae.getProgramCacheKey(Re);let He=K.programs;K.environment=A.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(A.isMeshStandardMaterial?X:T).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",Xe),He=new Map,K.programs=He);let qe=He.get(Ce);if(qe!==void 0){if(K.currentProgram===qe&&K.lightsStateVersion===xe)return Dc(A,Re),qe}else Re.uniforms=Ae.getUniforms(A),A.onBeforeCompile(Re,_),qe=Ae.acquireProgram(Re,Ce),He.set(Ce,qe),K.uniforms=Re.uniforms;const Pe=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),Dc(A,Re),K.needsLights=Su(A),K.lightsStateVersion=xe,K.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.directionalShadowMap.value=W.state.directionalShadowMap,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotShadowMap.value=W.state.spotShadowMap,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMap.value=W.state.pointShadowMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=qe,K.uniformsList=null,qe}function Lc(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Gr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Dc(A,V){const q=De.get(A);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function yu(A,V,q,K,W){V.isScene!==!0&&(V=at),L.resetTextureUnits();const ce=V.fog,xe=K.isMeshStandardMaterial?V.environment:null,Re=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Kt,Ce=(K.isMeshStandardMaterial?X:T).get(K.envMap||xe),He=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Pe=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,vt=!!q.morphAttributes.color;let yt=oi;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=_.toneMapping);const $t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ht=$t!==void 0?$t.length:0,Le=De.get(K),Rn=p.state.lights;if($===!0&&(J===!0||A!==S)){const nn=A===S&&K.id===M;oe.setState(K,A,nn)}let ut=!1;K.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Rn.state.version||Le.outputColorSpace!==Re||W.isBatchedMesh&&Le.batching===!1||!W.isBatchedMesh&&Le.batching===!0||W.isBatchedMesh&&Le.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Le.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Le.instancing===!1||!W.isInstancedMesh&&Le.instancing===!0||W.isSkinnedMesh&&Le.skinning===!1||!W.isSkinnedMesh&&Le.skinning===!0||W.isInstancedMesh&&Le.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Le.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Le.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Le.instancingMorph===!1&&W.morphTexture!==null||Le.envMap!==Ce||K.fog===!0&&Le.fog!==ce||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==qe||Le.morphTargets!==Pe||Le.morphNormals!==ot||Le.morphColors!==vt||Le.toneMapping!==yt||Le.morphTargetsCount!==ht)&&(ut=!0):(ut=!0,Le.__version=K.version);let ln=Le.currentProgram;ut===!0&&(ln=sr(K,V,W));let Ii=!1,Zt=!1,Ms=!1;const Mt=ln.getUniforms(),vn=Le.uniforms;if(Ie.useProgram(ln.program)&&(Ii=!0,Zt=!0,Ms=!0),K.id!==M&&(M=K.id,Zt=!0),Ii||S!==A){Ie.buffers.depth.getReversed()?(j.copy(A.projectionMatrix),Ld(j),Dd(j),Mt.setValue(G,"projectionMatrix",j)):Mt.setValue(G,"projectionMatrix",A.projectionMatrix),Mt.setValue(G,"viewMatrix",A.matrixWorldInverse);const Gn=Mt.map.cameraPosition;Gn!==void 0&&Gn.setValue(G,le.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&Mt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Mt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Zt=!0,Ms=!0)}if(W.isSkinnedMesh){Mt.setOptional(G,W,"bindMatrix"),Mt.setOptional(G,W,"bindMatrixInverse");const nn=W.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Mt.setValue(G,"boneTexture",nn.boneTexture,L))}W.isBatchedMesh&&(Mt.setOptional(G,W,"batchingTexture"),Mt.setValue(G,"batchingTexture",W._matricesTexture,L),Mt.setOptional(G,W,"batchingIdTexture"),Mt.setValue(G,"batchingIdTexture",W._indirectTexture,L),Mt.setOptional(G,W,"batchingColorTexture"),W._colorsTexture!==null&&Mt.setValue(G,"batchingColorTexture",W._colorsTexture,L));const Ss=q.morphAttributes;if((Ss.position!==void 0||Ss.normal!==void 0||Ss.color!==void 0)&&ke.update(W,q,ln),(Zt||Le.receiveShadow!==W.receiveShadow)&&(Le.receiveShadow=W.receiveShadow,Mt.setValue(G,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(vn.envMap.value=Ce,vn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),Zt&&(Mt.setValue(G,"toneMappingExposure",_.toneMappingExposure),Le.needsLights&&Mu(vn,Ms),ce&&K.fog===!0&&ue.refreshFogUniforms(vn,ce),ue.refreshMaterialUniforms(vn,K,U,k,p.state.transmissionRenderTarget[A.id]),Gr.upload(G,Lc(Le),vn,L)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Gr.upload(G,Lc(Le),vn,L),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Mt.setValue(G,"center",W.center),Mt.setValue(G,"modelViewMatrix",W.modelViewMatrix),Mt.setValue(G,"normalMatrix",W.normalMatrix),Mt.setValue(G,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const nn=K.uniformsGroups;for(let Gn=0,Wn=nn.length;Gn<Wn;Gn++){const Nc=nn[Gn];H.update(Nc,ln),H.bind(Nc,ln)}}return ln}function Mu(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Su(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,V,q){De.get(A.texture).__webglTexture=V,De.get(A.depthTexture).__webglTexture=q;const K=De.get(A);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=q===void 0,K.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){const q=De.get(A);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,q=0){R=A,w=V,E=q;let K=!0,W=null,ce=!1,xe=!1;if(A){const Ce=De.get(A);if(Ce.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(G.FRAMEBUFFER,null),K=!1;else if(Ce.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Ce.__hasExternalTextures)L.rebindTextures(A,De.get(A.texture).__webglTexture,De.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Pe=A.depthTexture;if(Ce.__boundDepthTexture!==Pe){if(Pe!==null&&De.has(Pe)&&(A.width!==Pe.image.width||A.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const He=A.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);const qe=De.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[V])?W=qe[V][q]:W=qe[V],ce=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?W=De.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?W=qe[q]:W=qe,C.copy(A.viewport),B.copy(A.scissor),D=A.scissorTest}else C.copy(te).multiplyScalar(U).floor(),B.copy(re).multiplyScalar(U).floor(),D=Se;if(Ie.bindFramebuffer(G.FRAMEBUFFER,W)&&K&&Ie.drawBuffers(A,W),Ie.viewport(C),Ie.scissor(B),Ie.setScissorTest(D),ce){const Ce=De.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ce.__webglTexture,q)}else if(xe){const Ce=De.get(A.texture),He=V||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ce.__webglTexture,q||0,He)}M=-1},this.readRenderTargetPixels=function(A,V,q,K,W,ce,xe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){Ie.bindFramebuffer(G.FRAMEBUFFER,Re);try{const Ce=A.texture,He=Ce.format,qe=Ce.type;if(!Ue.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-K&&q>=0&&q<=A.height-W&&G.readPixels(V,q,K,W,$e.convert(He),$e.convert(qe),ce)}finally{const Ce=R!==null?De.get(R).__webglFramebuffer:null;Ie.bindFramebuffer(G.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,V,q,K,W,ce,xe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){const Ce=A.texture,He=Ce.format,qe=Ce.type;if(!Ue.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-K&&q>=0&&q<=A.height-W){Ie.bindFramebuffer(G.FRAMEBUFFER,Re);const Pe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Pe),G.bufferData(G.PIXEL_PACK_BUFFER,ce.byteLength,G.STREAM_READ),G.readPixels(V,q,K,W,$e.convert(He),$e.convert(qe),0);const ot=R!==null?De.get(R).__webglFramebuffer:null;Ie.bindFramebuffer(G.FRAMEBUFFER,ot);const vt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Id(G,vt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Pe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ce),G.deleteBuffer(Pe),G.deleteSync(vt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,q=0){A.isTexture!==!0&&(Ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);const K=Math.pow(2,-q),W=Math.floor(A.image.width*K),ce=Math.floor(A.image.height*K),xe=V!==null?V.x:0,Re=V!==null?V.y:0;L.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,xe,Re,W,ce),Ie.unbindTexture()},this.copyTextureToTexture=function(A,V,q=null,K=null,W=0){A.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,A=arguments[1],V=arguments[2],W=arguments[3]||0,q=null);let ce,xe,Re,Ce,He,qe,Pe,ot,vt;const yt=A.isCompressedTexture?A.mipmaps[W]:A.image;q!==null?(ce=q.max.x-q.min.x,xe=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,Ce=q.min.x,He=q.min.y,qe=q.isBox3?q.min.z:0):(ce=yt.width,xe=yt.height,Re=yt.depth||1,Ce=0,He=0,qe=0),K!==null?(Pe=K.x,ot=K.y,vt=K.z):(Pe=0,ot=0,vt=0);const $t=$e.convert(V.format),ht=$e.convert(V.type);let Le;V.isData3DTexture?(L.setTexture3D(V,0),Le=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),Le=G.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),Le=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);const Rn=G.getParameter(G.UNPACK_ROW_LENGTH),ut=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ln=G.getParameter(G.UNPACK_SKIP_PIXELS),Ii=G.getParameter(G.UNPACK_SKIP_ROWS),Zt=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,yt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),G.pixelStorei(G.UNPACK_SKIP_ROWS,He),G.pixelStorei(G.UNPACK_SKIP_IMAGES,qe);const Ms=A.isDataArrayTexture||A.isData3DTexture,Mt=V.isDataArrayTexture||V.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const vn=De.get(A),Ss=De.get(V),nn=De.get(vn.__renderTarget),Gn=De.get(Ss.__renderTarget);Ie.bindFramebuffer(G.READ_FRAMEBUFFER,nn.__webglFramebuffer),Ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Wn=0;Wn<Re;Wn++)Ms&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,De.get(A).__webglTexture,W,qe+Wn),A.isDepthTexture?(Mt&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,De.get(V).__webglTexture,W,vt+Wn),G.blitFramebuffer(Ce,He,ce,xe,Pe,ot,ce,xe,G.DEPTH_BUFFER_BIT,G.NEAREST)):Mt?G.copyTexSubImage3D(Le,W,Pe,ot,vt+Wn,Ce,He,ce,xe):G.copyTexSubImage2D(Le,W,Pe,ot,vt+Wn,Ce,He,ce,xe);Ie.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Mt?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Le,W,Pe,ot,vt,ce,xe,Re,$t,ht,yt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Le,W,Pe,ot,vt,ce,xe,Re,$t,yt.data):G.texSubImage3D(Le,W,Pe,ot,vt,ce,xe,Re,$t,ht,yt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,W,Pe,ot,ce,xe,$t,ht,yt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,W,Pe,ot,yt.width,yt.height,$t,yt.data):G.texSubImage2D(G.TEXTURE_2D,W,Pe,ot,ce,xe,$t,ht,yt);G.pixelStorei(G.UNPACK_ROW_LENGTH,Rn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ut),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ln),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ii),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Zt),W===0&&V.generateMipmaps&&G.generateMipmap(Le),Ie.unbindTexture()},this.copyTextureToTexture3D=function(A,V,q=null,K=null,W=0){return A.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,K=arguments[1]||null,A=arguments[2],V=arguments[3],W=arguments[4]||0),Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,V,q,K,W)},this.initRenderTarget=function(A){De.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Ie.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,Ie.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}class uc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new uc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class W0 extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class X0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ka,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gt=new N;class dc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new dc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Nl=new N,Ul=new ct,Fl=new ct,q0=new N,Bl=new Ge,Tr=new N,Bo=new wn,Ol=new Ge,Oo=new to;class Y0 extends I{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kc,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tr),this.boundingBox.expandByPoint(Tr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tr),this.boundingSphere.expandByPoint(Tr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(i),e.ray.intersectsSphere(Bo)!==!1&&(Ol.copy(i).invert(),Oo.copy(e.ray).applyMatrix4(Ol),!(this.boundingBox!==null&&Oo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Ul.fromBufferAttribute(i.attributes.skinIndex,e),Fl.fromBufferAttribute(i.attributes.skinWeight,e),Nl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Fl.getComponent(s);if(o!==0){const a=Ul.getComponent(s);Bl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(q0.copy(Nl).applyMatrix4(Bl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Zh extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class fc extends It{constructor(e=null,t=1,n=1,i,s,o,a,c,l=Bt,h=Bt,u,f){super(null,o,a,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const kl=new Ge,K0=new Ge;class pc{constructor(e=[],t=[]){this.uuid=an(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:K0;kl.multiplyMatrices(a,t[s]),kl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new pc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new fc(t,e,e,tn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Zh),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Ha extends Yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qi=new Ge,zl=new Ge,Er=[],Hl=new Sn,$0=new Ge,As=new I,Rs=new wn;class j0 extends I{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Hl.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(Hl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Rs.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,qi),zl.multiplyMatrices(n,qi),As.matrixWorld=zl,As.raycast(e,Er);for(let o=0,a=Er.length;o<a;o++){const c=Er[o];c.instanceId=s,c.object=this,t.push(c)}Er.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new fc(new Float32Array(i*this.count),i,this.count,tc,gn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jh extends xn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $r=new N,jr=new N,Vl=new Ge,Cs=new to,Ar=new wn,ko=new N,Gl=new N;class mc extends wt{constructor(e=new Nt,t=new Jh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)$r.fromBufferAttribute(t,i-1),jr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$r.distanceTo(jr);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=s,e.ray.intersectsSphere(Ar)===!1)return;Vl.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(Vl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=h.getX(x),y=h.getX(x+1),v=Rr(this,e,Cs,c,p,y);v&&t.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=Rr(this,e,Cs,c,x,m);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=Rr(this,e,Cs,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=Rr(this,e,Cs,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rr(r,e,t,n,i,s){const o=r.geometry.attributes.position;if($r.fromBufferAttribute(o,i),jr.fromBufferAttribute(o,s),t.distanceSqToSegment($r,jr,ko,Gl)>n)return;ko.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(ko);if(!(c<e.near||c>e.far))return{distance:c,point:Gl.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Wl=new N,Xl=new N;class Z0 extends mc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Wl.fromBufferAttribute(t,i),Xl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wl.distanceTo(Xl);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class J0 extends mc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Qh extends xn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ql=new Ge,Va=new to,Cr=new wn,Pr=new N;class Q0 extends wt{constructor(e=new Nt,t=new Qh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=s,e.ray.intersectsSphere(Cr)===!1)return;ql.copy(i).invert(),Va.copy(e.ray).applyMatrix4(ql);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){const m=l.getX(g);Pr.fromBufferAttribute(u,m),Yl(Pr,m,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Pr.fromBufferAttribute(u,g),Yl(Pr,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Yl(r,e,t,n,i,s,o){const a=Va.distanceSqToPoint(r);if(a<t){const c=new N;Va.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Js extends It{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),c=t||(o.isVector2?new pe:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new N,i=[],s=[],o=[],a=new N,c=new Ge;for(let d=0;d<=e;d++){const g=d/e;i[d]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Pt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Pt(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class gc extends bn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new pe){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class e_ extends gc{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _c(){let r=0,e=0,t=0,n=0;function i(s,o,a,c){r=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const Ir=new N,zo=new _c,Ho=new _c,Vo=new _c;class Qs extends bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(Ir.subVectors(i[0],i[1]).add(i[0]),l=Ir);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Ir.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zo.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Ho.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Vo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ho.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Vo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(zo.calc(c),Ho.calc(c),Vo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kl(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,c=r*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*r+t}function t_(r,e){const t=1-r;return t*t*e}function n_(r,e){return 2*(1-r)*r*e}function i_(r,e){return r*r*e}function Os(r,e,t,n){return t_(r,e)+n_(r,t)+i_(r,n)}function s_(r,e){const t=1-r;return t*t*t*e}function r_(r,e){const t=1-r;return 3*t*t*r*e}function o_(r,e){return 3*(1-r)*r*r*e}function a_(r,e){return r*r*r*e}function ks(r,e,t,n,i){return s_(r,e)+r_(r,t)+o_(r,n)+a_(r,i)}class eu extends bn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ks(e,i.x,s.x,o.x,a.x),ks(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class c_ extends bn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ks(e,i.x,s.x,o.x,a.x),ks(e,i.y,s.y,o.y,a.y),ks(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tu extends bn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class l_ extends bn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nu extends bn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Os(e,i.x,s.x,o.x),Os(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iu extends bn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Os(e,i.x,s.x,o.x),Os(e,i.y,s.y,o.y),Os(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Kl(a,c.x,l.x,h.x,u.x),Kl(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new pe().fromArray(i))}return this}}var Ga=Object.freeze({__proto__:null,ArcCurve:e_,CatmullRomCurve3:Qs,CubicBezierCurve:eu,CubicBezierCurve3:c_,EllipseCurve:gc,LineCurve:tu,LineCurve3:l_,QuadraticBezierCurve:nu,QuadraticBezierCurve3:iu,SplineCurve:su});class h_ extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ga[i.type]().fromJSON(i))}return this}}class Wa extends h_{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tu(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new nu(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const a=new eu(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new su(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,o,a,c),this}absellipse(e,t,n,i,s,o,a,c){const l=new gc(e,t,n,i,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xc extends Nt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Pt(i,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/t,u=new N,f=new pe,d=new N,g=new N,x=new N;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=t;y++){const v=n+y*h*i,_=Math.sin(v),b=Math.cos(v);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*b,o.push(u.x,u.y,u.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);const E=c[3*w+0]*_,R=c[3*w+1],M=c[3*w+0]*b;l.push(E,R,M)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){const _=v+y*e.length,b=_,w=_+e.length,E=_+e.length+1,R=_+1;s.push(b,w,R),s.push(E,R,w)}this.setIndex(s),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.points,e.segments,e.phiStart,e.phiLength)}}class Ft extends xc{constructor(e=1,t=1,n=4,i=8){const s=new Wa;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Ft(e.radius,e.length,e.capSegments,e.radialSegments)}}class hi extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new N,h=new pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Oe extends Nt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function y(){const _=new N,b=new N;let w=0;const E=(t-e)/n;for(let R=0;R<=s;R++){const M=[],S=R/s,C=S*(t-e)+e;for(let B=0;B<=i;B++){const D=B/i,O=D*c+a,F=Math.sin(O),P=Math.cos(O);b.x=C*F,b.y=-S*n+m,b.z=C*P,u.push(b.x,b.y,b.z),_.set(F,E,P).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-S),M.push(g++)}x.push(M)}for(let R=0;R<i;R++)for(let M=0;M<s;M++){const S=x[M][R],C=x[M+1][R],B=x[M+1][R+1],D=x[M][R+1];(e>0||M!==0)&&(h.push(S,C,D),w+=3),(t>0||M!==s-1)&&(h.push(C,B,D),w+=3)}l.addGroup(p,w,0),p+=w}function v(_){const b=g,w=new pe,E=new N;let R=0;const M=_===!0?e:t,S=_===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const C=g;for(let B=0;B<=i;B++){const O=B/i*c+a,F=Math.cos(O),P=Math.sin(O);E.x=M*P,E.y=m*S,E.z=M*F,u.push(E.x,E.y,E.z),f.push(0,S,0),w.x=F*.5+.5,w.y=P*.5*S+.5,d.push(w.x,w.y),g++}for(let B=0;B<i;B++){const D=b+B,O=C+B;_===!0?h.push(O,O+1,D):h.push(O+1,O,D),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ze extends Oe{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ze(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class er extends Nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(s.slice(),3)),this.setAttribute("uv",new tt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new N,_=new N,b=new N;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],_),d(t[w+2],b),c(v,_,b,y)}function c(y,v,_,b){const w=b+1,E=[];for(let R=0;R<=w;R++){E[R]=[];const M=y.clone().lerp(_,R/w),S=v.clone().lerp(_,R/w),C=w-R;for(let B=0;B<=C;B++)B===0&&R===w?E[R][B]=M:E[R][B]=M.clone().lerp(S,B/C)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){const S=Math.floor(M/2);M%2===0?(f(E[R][S+1]),f(E[R+1][S]),f(E[R][S])):(f(E[R][S+1]),f(E[R+1][S+1]),f(E[R+1][S]))}}function l(y){const v=new N;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){const y=new N;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];const _=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;o.push(_,1-b)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const v=o[y+0],_=o[y+2],b=o[y+4],w=Math.max(v,_,b),E=Math.min(v,_,b);w>.9&&E<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,v){const _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){const y=new N,v=new N,_=new N,b=new N,w=new pe,E=new pe,R=new pe;for(let M=0,S=0;M<s.length;M+=9,S+=6){y.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),w.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),b.copy(y).add(v).add(_).divideScalar(3);const C=m(b);x(w,S+0,y,C),x(E,S+2,v,C),x(R,S+4,_,C)}}function x(y,v,_,b){b<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.vertices,e.indices,e.radius,e.details)}}class ai extends er{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ai(e.radius,e.detail)}}class Xa extends Wa{constructor(e){super(e),this.uuid=an(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Wa().fromJSON(i))}return this}}const u_={triangulate:function(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=ru(r,0,i,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,u,f,d;if(n&&(s=g_(r,e,s,t)),r.length>80*t){a=l=r[0],c=h=r[1];for(let g=t;g<i;g+=t)u=r[g],f=r[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ys(s,o,t,a,c,d,0),o}};function ru(r,e,t,n,i){let s,o;if(i===A_(r,e,t,n)>0)for(s=e;s<t;s+=n)o=$l(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=$l(s,r[s],r[s+1],o);return o&&io(o,o.next)&&($s(o),o=o.next),o}function Ri(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(io(t,t.next)||bt(t.prev,t,t.next)===0)){if($s(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ys(r,e,t,n,i,s,o){if(!r)return;!o&&s&&M_(r,n,i,s);let a=r,c,l;for(;r.prev!==r.next;){if(c=r.prev,l=r.next,s?f_(r,n,i,s):d_(r)){e.push(c.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),$s(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=p_(Ri(r),e,t),Ys(r,e,t,n,i,s,2)):o===2&&m_(r,e,t,n,i,s):Ys(Ri(r),e,t,n,i,s,1);break}}}function d_(r){const e=r.prev,t=r,n=r.next;if(bt(e,t,n)>=0)return!1;const i=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<c?a<l?a:l:c<l?c:l,f=i>s?i>o?i:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Zi(i,a,s,c,o,l,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function f_(r,e,t,n){const i=r.prev,s=r,o=r.next;if(bt(i,s,o)>=0)return!1;const a=i.x,c=s.x,l=o.x,h=i.y,u=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=qa(d,g,e,t,n),y=qa(x,m,e,t,n);let v=r.prevZ,_=r.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Zi(a,h,c,u,l,f,v.x,v.y)&&bt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Zi(a,h,c,u,l,f,_.x,_.y)&&bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Zi(a,h,c,u,l,f,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Zi(a,h,c,u,l,f,_.x,_.y)&&bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function p_(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!io(i,s)&&ou(i,n,n.next,s)&&Ks(i,s)&&Ks(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),$s(n),$s(n.next),n=r=s),n=n.next}while(n!==r);return Ri(n)}function m_(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b_(o,a)){let c=au(o,a);o=Ri(o,o.next),c=Ri(c,c.next),Ys(o,e,t,n,i,s,0),Ys(c,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function g_(r,e,t,n){const i=[];let s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:r.length,l=ru(r,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(w_(l));for(i.sort(__),s=0;s<i.length;s++)t=x_(i[s],t);return t}function __(r,e){return r.x-e.x}function x_(r,e){const t=v_(r,e);if(!t)return e;const n=au(t,r);return Ri(n,n.next),Ri(t,t.next)}function v_(r,e){let t=e,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===s))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;t=i;do s>=t.x&&t.x>=c&&s!==t.x&&Zi(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),Ks(t,r)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&y_(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function y_(r,e){return bt(r.prev,r,e.prev)<0&&bt(e.next,r,r.next)<0}function M_(r,e,t,n){let i=r;do i.z===0&&(i.z=qa(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,S_(i)}function S_(r){let e,t,n,i,s,o,a,c,l=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,l*=2}while(o>1);return r}function qa(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function w_(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Zi(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function b_(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!T_(r,e)&&(Ks(r,e)&&Ks(e,r)&&E_(r,e)&&(bt(r.prev,r,e.prev)||bt(r,e.prev,e))||io(r,e)&&bt(r.prev,r,r.next)>0&&bt(e.prev,e,e.next)>0)}function bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function io(r,e){return r.x===e.x&&r.y===e.y}function ou(r,e,t,n){const i=Dr(bt(r,e,t)),s=Dr(bt(r,e,n)),o=Dr(bt(t,n,r)),a=Dr(bt(t,n,e));return!!(i!==s&&o!==a||i===0&&Lr(r,t,e)||s===0&&Lr(r,n,e)||o===0&&Lr(t,r,n)||a===0&&Lr(t,e,n))}function Lr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Dr(r){return r>0?1:r<0?-1:0}function T_(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&ou(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ks(r,e){return bt(r.prev,r,r.next)<0?bt(r,e,r.next)>=0&&bt(r,r.prev,e)>=0:bt(r,e,r.prev)<0||bt(r,r.next,e)<0}function E_(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function au(r,e){const t=new Ya(r.i,r.x,r.y),n=new Ya(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function $l(r,e,t,n){const i=new Ya(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $s(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ya(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function A_(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class zs{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return zs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];jl(e),Zl(n,e);let o=e.length;t.forEach(jl);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Zl(n,t[c]);const a=u_.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function jl(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Zl(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class on extends er{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new on(e.radius,e.detail)}}class ls extends er{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ls(e.radius,e.detail)}}class jt extends Nt{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/i,d=new N,g=new pe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=s+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,v=y,_=y+n+1,b=y+n+2,w=y+1;a.push(v,_,w),a.push(_,b,w)}}this.setIndex(a),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Zr extends Nt{constructor(e=new Xa([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(i,3)),this.setAttribute("normal",new tt(s,3)),this.setAttribute("uv",new tt(o,2));function l(h){const u=i.length/3,f=h.extractPoints(t);let d=f.shape;const g=f.holes;zs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];zs.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=zs.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){const y=d[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],v=y[0]+u,_=y[1]+u,b=y[2]+u;n.push(v,_,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return R_(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const o=t[e.shapes[i]];n.push(o)}return new Zr(n,e.curveSegments)}}function R_(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class be extends Nt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],v=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const w=b/t;u.x=-e*Math.cos(i+w*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+w*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const v=h[p][y+1],_=h[p][y],b=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,w),(p!==n-1||c<Math.PI)&&d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new be(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ci extends Nt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const x=g/i*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,y=(i+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ps extends Nt{constructor(e=new iu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new pe;let h=new N;const u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),y(),p()}function m(v){h=e.getPointAt(v/t,h);const _=o.normals[v],b=o.binormals[v];for(let w=0;w<=i;w++){const E=w/i*Math.PI*2,R=Math.sin(E),M=-Math.cos(E);c.x=M*_.x+R*b.x,c.y=M*_.y+R*b.y,c.z=M*_.z+R*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){const b=(i+1)*(v-1)+(_-1),w=(i+1)*v+(_-1),E=(i+1)*v+_,R=(i+1)*(v-1)+_;g.push(b,w,R),g.push(w,E,R)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)l.x=v/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ps(new Ga[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class vc extends xn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tn extends vc{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ni extends xn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Ne(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}function Nr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function C_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function P_(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Jl(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function cu(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class tr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class I_ extends tr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ki,endingEnd:Ki}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $i:s=e,a=2*t-n;break;case Yr:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $i:o=e,c=2*n-t;break;case Yr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+y*o[l+b]+v*o[c+b]+_*o[u+b];return s}}class lu extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}}class L_ extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class En{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new L_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new I_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&C_(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===co,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Xs;class ms extends En{constructor(e,t,n){super(e,t,n)}}ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Ws;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class hu extends En{}hu.prototype.ValueTypeName="color";class hs extends En{}hs.prototype.ValueTypeName="number";class D_ extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)_n.slerpFlat(s,0,o,l-a,o,l,c);return s}}class us extends En{InterpolantFactoryMethodLinear(e){return new D_(this.times,this.values,this.getValueSize(),e)}}us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends En{constructor(e,t,n){super(e,t,n)}}gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ws;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class ds extends En{}ds.prototype.ValueTypeName="vector";class js{constructor(e="",t=-1,n=[],i=rc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=an(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(U_(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(En.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=P_(c);c=Jl(c,1,h),l=Jl(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new hs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,x){if(d.length!==0){const m=[],p=[];cu(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(const x in d){const m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){const v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new hs(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(ds,d+".position",f,"pos",i),n(us,d+".quaternion",f,"rot",i),n(ds,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function N_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hs;case"vector":case"vector2":case"vector3":case"vector4":return ds;case"color":return hu;case"quaternion":return us;case"bool":case"boolean":return ms;case"string":return gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function U_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=N_(r.type);if(r.times===void 0){const t=[],n=[];cu(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const ii={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class F_{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const B_=new F_;class _s{constructor(e){this.manager=e!==void 0?e:B_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}_s.DEFAULT_MATERIAL_NAME="__DEFAULT";const Nn={};class O_ extends Error{constructor(e,t){super(e),this.response=t}}class uu extends _s{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ii.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Nn[e]!==void 0){Nn[e].push({onLoad:t,onProgress:n,onError:i});return}Nn[e]=[],Nn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Nn[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let x=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;const b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,E=h.length;w<E;w++){const R=h[w];R.onProgress&&R.onProgress(b)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new O_(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ii.add(e,l);const h=Nn[e];delete Nn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Nn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Nn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class k_ extends _s{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ii.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=qs("img");function c(){h(),ii.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class z_ extends _s{constructor(e){super(e)}load(e,t,n,i){const s=new It,o=new k_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class so extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class H_ extends so{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Go=new Ge,Ql=new N,eh=new N;class yc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ql),eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eh),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class V_ extends yc{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=as*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class G_ extends so{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new V_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const th=new Ge,Ps=new N,Wo=new N;class W_ extends yc{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ps),Wo.copy(n.position),Wo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wo),n.updateMatrixWorld(),i.makeTranslation(-Ps.x,-Ps.y,-Ps.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th)}}class X_ extends so{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new W_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class q_ extends yc{constructor(){super(new lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ka extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new q_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Y_ extends _s{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ii.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return ii.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ii.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ii.add(e,c),s.manager.itemStart(e)}}class K_{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){_n.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;_n.multiplyQuaternionsFlat(e,o,e,t,e,n),_n.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Mc="\\[\\]\\.:\\/",$_=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",j_="[^"+Mc.replace("\\.","")+"]",Z_=/((?:WC+[\/:])*)/.source.replace("WC",Sc),J_=/(WCOD+)?/.source.replace("WCOD",j_),Q_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),tx=new RegExp("^"+Z_+J_+Q_+ex+"$"),nx=["material","materials","bones","map"];class ix{constructor(e,t,n){const i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class dt{constructor(e,t,n){this.path=t,this.parsedPath=n||dt.parseTrackName(t),this.node=dt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new dt.Composite(e,t,n):new dt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($_,"")}static parseTrackName(e){const t=tx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);nx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=dt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}dt.Composite=ix;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class sx{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,a=new Array(o),c={endingStart:Ki,endingEnd:Ki};for(let l=0;l!==o;++l){const h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ba,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case nd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case rc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===td;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===ed){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=$i,i.endingEnd=$i):(e?i.endingStart=this.zeroSlopeAtStart?$i:Ki:i.endingStart=Yr,t?i.endingEnd=this.zeroSlopeAtEnd?$i:Ki:i.endingEnd=Yr)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}}const rx=new Float32Array(1);class du extends Ci{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){const f=i[u],d=f.name;let g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}const x=t&&t._propertyBindings[u].binding.parsedPath;g=new K_(dt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new lu(new Float32Array(2),new Float32Array(2),1,rx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?js.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=rc),c!==void 0){const u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new sx(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?js.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);function nh(r,e){if(e===id)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Oa||e===Dh){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Oa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class fu extends _s{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new Sx(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new lx(t)}),this.register(function(t){return new _x(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new wx(t)}),this.register(function(t){return new bx(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Hs.extractUrlBase(e);o=Hs.resolveURL(l,this.path)}else o=Hs.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new uu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pu){try{o[Qe.KHR_BINARY_GLTF]=new Tx(e)}catch(u){i&&i(u);return}s=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Ox(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:o[u]=new cx;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ex(s,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[u]=new Ax;break;case Qe.KHR_MESH_QUANTIZATION:o[u]=new Rx;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function ox(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ax{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new Ne(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Kt);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ka(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new X_(h),l.distance=u;break;case"spot":l=new G_(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Fn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class cx{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ee}extendParams(e,t,n){const i=[];e.color=new Ne(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Kt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,At))}return Promise.all(i)}}class lx{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class hx{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(s)}}class ux{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class dx{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class fx{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class px{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class mx{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],Kt),Promise.all(s)}}class gx{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class _x{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],Kt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(s)}}class xx{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class vx{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class yx{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class Mx{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Sx{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class wx{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class bx{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==rn.TRIANGLES&&l.mode!==rn.TRIANGLE_STRIP&&l.mode!==rn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const g of u){const x=new Ge,m=new N,p=new _n,y=new N(1,1,1),v=new j0(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(m,p,y));for(const _ in c)if(_==="_COLOR_0"){const b=c[_];v.instanceColor=new Ha(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);wt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const pu="glTF",Is=12,ih={JSON:1313821514,BIN:5130562};class Tx{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Is),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Is,s=new DataView(e,Is);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===ih.JSON){const l=new Uint8Array(e,Is+o,a);this.content=n.decode(l)}else if(c===ih.BIN){const l=Is+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ex{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=$a[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=$a[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=ts[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const g in d.attributes){const x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,Kt,f)})})}}class Ax{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Rx{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}}class mu extends tr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,y=1-m,v=p-f+u;for(let _=0;_!==a;_++){const b=o[x+_+a],w=o[x+_+c]*h,E=o[g+_+a],R=o[g+_]*h;s[_]=y*b+v*w+m*E+p*R}return s}}const Cx=new _n;class Px extends mu{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Cx.fromArray(s).normalize().toArray(s),s}}const rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sh={9728:Bt,9729:en,9984:wh,9985:Br,9986:Ds,9987:Bn},rh={33071:ti,33648:qr,10497:Vt},Xo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$a={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ix={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ws},qo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new vc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),r.DefaultMaterial}function vi(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Dx(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Nx(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ux(r){let e;const t=r.extensions&&r.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yo(t.attributes):e=r.indices+":"+Yo(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Yo(r.targets[n]);return e}function Yo(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function ja(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Fx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Bx=new Ge;class Ox{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ox,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new z_(this.options.manager):this.textureLoader=new Y_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return vi(s,a,i),Fn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Hs.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Xo[i.type],a=ts[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Yt(l,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=Xo[i.type],l=ts[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,m;if(d&&d!==u){const p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(y);v||(x=new l(a,p*d,i.count*d/h),v=new X0(x,d/h),t.cache.add(y,v)),m=new dc(v,c,f%d/h,g)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),m=new Yt(x,c,g);if(i.sparse!==void 0){const p=Xo.SCALAR,y=ts[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,b=new y(o[1],v,i.sparse.count*p),w=new l(o[2],_,i.sparse.count*c);a!==null&&(m=new Yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=b.length;E<R;E++){const M=b[E];if(m.setX(M,w[E*c]),c>=2&&m.setY(M,w[E*c+1]),c>=3&&m.setZ(M,w[E*c+2]),c>=4&&m.setW(M,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=sh[f.magFilter]||en,h.minFilter=sh[f.minFilter]||Bn,h.wrapS=rh[f.wrapS]||Vt,h.wrapT=rh[f.wrapT]||Vt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==en,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){const m=new It(x);m.needsUpdate=!0,f(m)}),t.load(Hs.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Fn(u,o),u.userData.mimeType=o.mimeType||Fx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Qe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Qh,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Jh,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return vc}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},l=[];if(c[Qe.KHR_MATERIALS_UNLIT]){const u=i[Qe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Kt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,At)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=ft);const h=s.alphaMode||qo.OPAQUE;if(h===qo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qo.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ee&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new pe(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ee&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ee){const u=s.emissiveFactor;a.emissive=new Ne().setRGB(u[0],u[1],u[2],Kt)}return s.emissiveTexture!==void 0&&o!==Ee&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,At)),Promise.all(l).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Fn(u,s),t.associations.set(u,{materials:e}),s.extensions&&vi(i,u,s),u})}createUniqueName(e){const t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return oh(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=Ux(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=oh(new Nt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?Lx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const x=h[d],m=o[d];let p;const y=l[d];if(m.mode===rn.TRIANGLES||m.mode===rn.TRIANGLE_STRIP||m.mode===rn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Y0(x,y):new I(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===rn.TRIANGLE_STRIP?p.geometry=nh(p.geometry,Dh):m.mode===rn.TRIANGLE_FAN&&(p.geometry=nh(p.geometry,Oa));else if(m.mode===rn.LINES)p=new Z0(x,y);else if(m.mode===rn.LINE_STRIP)p=new mc(x,y);else if(m.mode===rn.LINE_LOOP)p=new J0(x,y);else if(m.mode===rn.POINTS)p=new Q0(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Nx(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Fn(p,s),m.extensions&&vi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&vi(i,u[0],s),u[0];const f=new fe;s.extensions&&vi(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(Te.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new lc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Ge;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new pc(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,v=f.length;y<v;y++){const _=f[y],b=d[y],w=g[y],E=x[y],R=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const M=n._createAnimationTracks(_,b,w,E,R);if(M)for(let S=0;S<M.length;S++)p.push(M[S])}return new js(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Bx)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Zh:l.length>1?h=new fe:l.length===1?h=l[0]:h=new wt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Fn(h,s),s.extensions&&vi(n,h,s),s.matrix!==void 0){const u=new Ge;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new fe;n.name&&(s.name=i.createUniqueName(n.name)),Fn(s,n),n.extensions&&vi(t,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof xn||f instanceof It)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,c=[];Zn[s.path]===Zn.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Zn[s.path]){case Zn.weights:l=hs;break;case Zn.rotation:l=us;break;case Zn.position:case Zn.scale:l=ds;break;default:switch(n.itemSize){case 1:l=hs;break;case 2:case 3:default:l=ds;break}break}const h=i.interpolation!==void 0?Ix[i.interpolation]:Xs,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+Zn[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ja(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof us?Px:mu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function kx(r,e,t){const n=e.attributes,i=new Sn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){const h=ja(ts[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new N,c=new N;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const x=ja(ts[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new wn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function oh(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=$a[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return nt.workingColorSpace!==Kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Fn(r,e),kx(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Dx(r,e.targets,t):r})}function gu(r){const e=new Map,t=new Map,n=r.clone();return _u(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function _u(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)_u(r.children[n],e.children[n],t)}const zx=new fu,wc=new Map;let ah={},Ur=null;function Hx(){return Ur||(Ur=(async()=>{try{const r=await fetch("./assets/models/installed_models.json",{cache:"no-cache"});if(!r.ok)return;ah=await r.json()||{};const e=Object.entries(ah);await Promise.all(e.map(([t,n])=>new Promise(i=>{zx.load(n.url,s=>{wc.set(t,{gltf:s,meta:n}),i()},void 0,()=>i())})))}catch{}})(),Ur)}function bi(r){return wc.has(r)}function Ti(r,e=null){const t=wc.get(r);if(!t)return null;const{gltf:n,meta:i}=t,s=gu(n.scene);s.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)});const o=new Sn().setFromObject(s),a=new N,c=new N;o.getSize(a),o.getCenter(c);const l=e||i.targetHeight||3,h=a.y>.001?l/a.y:1,u=new fe;s.scale.setScalar(h),s.position.set(-c.x*h,-o.min.y*h,-c.z*h),u.add(s);let f=null;if(n.animations&&n.animations.length>0){f=new du(s);const d=n.animations.find(g=>/run|walk/i.test(g.name))||n.animations[0];d&&f.clipAction(d).play()}return{group:u,mixer:f,animations:n.animations||[]}}function Vx(r){const e=new be(860,28,18),t=new Ne(r.skyTop||"#4fb8f0"),n=new Ne(r.skyBottom||"#e3f5dc"),i=new Ne(r.sunColor||"#fff6d6"),s=new N(.48,.34,-.81).normalize(),o=new Vn({side:qt,depthWrite:!1,fog:!1,uniforms:{uTopColor:{value:t},uBottomColor:{value:n},uSunColor:{value:i},uSunDir:{value:s}},vertexShader:`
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
    `}),a=new I(e,o);return a.renderOrder=-10,a}function Jn(r,e=.22,t=1.6,n=!0,i=1){const s=r.clone(),o=s.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a),l=o.getY(a),h=o.getZ(a);const u=Math.sin(c*t+i*1.7)*Math.cos(l*t*1.15-i)*Math.sin(h*t*.9+i*2.3)+.45*Math.cos((c+h)*t*1.8+i),f=1+u*e;c*=f,h*=f,n&&l<0?l*=.28:l*=1+u*e*.72,o.setXYZ(a,c,l,h)}return s.computeVertexNormals(),s}function Gx(){return{moundA:Jn(new on(6.8,2),.22,.35,!0,1.3),moundB:Jn(new on(5.6,2),.24,.42,!0,3.7),bushLobe:Jn(new on(3.8,1),.24,.7,!0,2.1),rockRound:Jn(new on(3.4,2),.26,.65,!0,5.1),rockCrag:Jn(new ai(4.2,1),.32,.55,!0,7.4),sandstoneSlab:Jn(new Oe(5.2,6.8,4.4,9,3),.18,.55,!1,4.2),snowDrift:Jn(new on(6.4,2),.18,.3,!0,6.2),iceSerac:Jn(new ze(3.4,9.2,6,2),.22,.6,!1,9.1),driftwood:new Oe(.42,.66,8.8,8),pebble:new ai(.75,0),surfPlane:new li(he*.96,5.4),sunbeam:new Oe(1.1,3.6,20,10,1,!0),flowerStem:new Oe(.08,.1,1.6,5),flowerHead:new ze(.36,.95,6)}}function et(r){const e=Math.sin(r*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function xu(r,e,t,n,i=1){const s=new fe,o=n(r);for(let a=0;a<4;a++){const c=a/4*Math.PI*2+.4,l=new I(t.flowerStem,e);l.position.set(Math.cos(c)*.45,.72,Math.sin(c)*.45),l.rotation.z=(a%2===0?1:-1)*.14;const h=new I(t.flowerHead,o);h.position.set(Math.cos(c)*.55,1.55,Math.sin(c)*.55),h.rotation.z=l.rotation.z,s.add(l,h)}return s.scale.setScalar(i),s}function Wx(r){var R,M,S;const{worldGroup:e,r:t,c:n,pos:i,seed:s,parsed:o,level:a,theme:c,barkMat:l,geos:h,toonMat:u,createSeussEvergreen:f,createSwordFern:d,createMushroom:g,animatedProps:x}=r;let m=!1,p=!1;const y=[],v=[[-1,0,0,-1],[1,0,0,1],[0,-1,-1,0],[0,1,1,0]];for(const[C,B,D,O]of v){const F=t+C,P=n+B;if(F>=0&&F<o.rows&&P>=0&&P<o.cols){const k=o.grid[F][P];k==="~"?p=!0:k!=="#"&&(m=!0,y.push({dr:C,dc:B,nx:D,nz:O}))}}let _=!1;if(!m&&!p)for(const[C,B]of[[-1,-1],[-1,1],[1,-1],[1,1]]){const D=t+C,O=n+B;if(D>=0&&D<o.rows&&O>=0&&O<o.cols&&o.grid[D][O]!=="#"){_=!0;break}}if(!m&&!p&&!_){if(a.biomeKey!=="seattle"&&(t+n)%2===0){const C=f(l,c.canopyColors,s+5,{isHidingTree:!1,biomeKey:a.biomeKey});C.scale.setScalar(1.25),C.position.set(i.x+(et(s)-.5)*6,0,i.z+(et(s+1)-.5)*6),e.add(C)}return}const b=new fe;b.position.set(i.x,0,i.z),e.add(b);const w=a.biomeKey,E=t===0||n===0;if(t===0||n===0||t===o.rows-1||o.cols-1,w==="sanjuan"){if(E||p){const B=u("#d9c293"),D=u("#3d4954"),O=u("#5e6b73"),F=u("#b8afa0"),P=u("#5c852e"),k=new I(h.moundB,B);k.scale.set(2.05,.28,2.05),k.position.set(0,.15,0),k.receiveShadow=!0,b.add(k);for(let z=0;z<5;z++){const Y=z/5*Math.PI*2+et(s+z)*.7,te=3.2+et(s+z*3)*5.2,re=new I(z%2===0?h.rockRound:h.rockCrag,z%2===0?D:O),Se=.62+et(s+z*7)*.55;re.scale.set(Se*1.25,Se*(.52+z%3*.16),Se*1.1),re.position.set(Math.cos(Y)*te,.35,Math.sin(Y)*te),re.rotation.y=Y*1.7,re.castShadow=!0,re.receiveShadow=!0,b.add(re)}const U=new I(h.driftwood,F);U.rotation.z=Math.PI/2-.08,U.rotation.y=(et(s+11)-.5)*1.4,U.position.set((et(s+12)-.5)*4,1.05,(et(s+13)-.5)*4),U.castShadow=!0,b.add(U);for(let z=0;z<3;z++){const Y=d(.85);Y.position.set((z-1)*5.2,.35,(et(s+z*9)-.5)*6.5),b.add(Y)}if(E){const z=n===0?-7.744:0,Y=t===0?-9.68*.8:0,te=new I(new li(he*1.4,he*1.4),new Ee({color:"#1caad9",transparent:!0,opacity:.78}));te.rotation.x=-Math.PI/2,te.position.set(z*1.6,.18,Y*1.6),b.add(te);const re=new I(h.surfPlane,new Ee({color:"#ecfbff",transparent:!0,opacity:.65}));re.rotation.x=-Math.PI/2,n===0&&t!==0&&(re.rotation.z=Math.PI/2),re.position.set(z*.55,.25,Y*.55),b.add(re),x.push({type:"surf",mesh:re,baseX:re.position.x,baseZ:re.position.z,axis:n===0&&t!==0?"x":"z",phase:s*.7})}if(s%3===0){const z=new I(h.rockRound,P);z.scale.set(.55,.12,.85),z.position.set(-4.2,.4,3.8),b.add(z)}if(s%4===0&&!p){const z=f(l,["#e38039","#219c78"],s,{biomeKey:"sanjuan"});z.scale.setScalar(.88),z.position.set(n===0?-4.5:3.5,.4,t===0?-4.5:3.5),z.rotation.z=.16,b.add(z)}return}Ko({tileGroup:b,seed:s,biome:"sanjuan",theme:c,barkMat:l,geos:h,toonMat:u,createSeussEvergreen:f,createSwordFern:d,createMushroom:g,moundHex:"#256e4e",bushColors:["#1b6b50","#278a65","#34a36e"],rockHex:"#5c6a6b",madroneRatio:.45,wildflowerHex:"#ffaa47"});return}if(w==="chuckanut"){if(E){const B=u("#d48e4c"),D=u("#9e5932"),O=u("#4ab052");for(let k=0;k<4;k++){const U=k/4*Math.PI*2+et(s+k)*.6,z=new I(h.sandstoneSlab,k%2===0?B:D),Y=.72+et(s+k*5)*.75;z.scale.set(.95+k%2*.3,Y,.92),z.position.set(Math.cos(U)*4.4,Y*1.8,Math.sin(U)*4.4),z.rotation.y=U,z.rotation.z=(k%2===0?1:-1)*.08,z.castShadow=!0,z.receiveShadow=!0,b.add(z);const te=new I(h.bushLobe,O);te.scale.set(1.15,.32,1.05),te.position.set(Math.cos(U)*4.4,Y*3.8,Math.sin(U)*4.4),b.add(te)}const F=f(l,["#d97634","#218c6e","#2eb8a6"],s,{biomeKey:"chuckanut"});F.scale.setScalar(.96),F.position.set((et(s+9)-.5)*5,2.2,(et(s+10)-.5)*5),F.rotation.z=(s%2===0?1:-1)*.14,b.add(F);const P=d(1.45);P.position.set(0,1,t===0?7.2:0),b.add(P);return}Ko({tileGroup:b,seed:s,biome:"chuckanut",theme:c,barkMat:l,geos:h,toonMat:u,createSeussEvergreen:f,createSwordFern:d,createMushroom:g,moundHex:"#2f6b32",bushColors:["#1e6e43","#2d8a4b","#3ca358"],rockHex:"#b87642",madroneRatio:.35,wildflowerHex:"#ff7b47"});return}if(w==="olympic"){if(Ko({tileGroup:b,seed:s,biome:"olympic",theme:c,barkMat:l,geos:h,toonMat:u,createSeussEvergreen:f,createSwordFern:d,createMushroom:g,moundHex:"#1f592f",bushColors:["#155e36","#218049","#3ba859"],rockHex:"#4f6b56",extraMoss:!0,wildflowerHex:"#ffe347"}),s%2===0){const C=new I(h.driftwood,l);C.scale.set(1.35,1.05,1.35),C.rotation.z=Math.PI/2,C.rotation.y=(et(s+4)-.5)*1.2,C.position.set(0,1.3,6.2*(((R=y[0])==null?void 0:R.nz)||1)*.6),C.castShadow=!0,b.add(C)}if(m&&s%5===0){const C=new I(h.sunbeam,new Ee({color:"#dfffc4",transparent:!0,opacity:.11,depthWrite:!1,side:ft}));C.position.set(0,10,0),C.rotation.z=.24,C.rotation.x=.12,b.add(C)}return}if(w==="enchantments"){const C=u("#8e9ba6"),B=u("#5e6b78"),D=u("#edf6ff"),O=u("#a6cc45"),F=new I(h.moundA,B);F.scale.set(1.75,.92,1.75),F.position.y=1.6,F.castShadow=!0,F.receiveShadow=!0,b.add(F);for(let U=0;U<4;U++){const z=U/4*Math.PI*2+et(s+U)*.7,Y=new I(h.rockCrag,U%2===0?C:B),te=.92+et(s+U*3)*.65;Y.scale.set(te*1.15,te*(p?.85:1.35),te),Y.position.set(Math.cos(z)*5,te*2.2,Math.sin(z)*5),Y.rotation.set(et(s+U)*.4,z,(U%2===0?1:-1)*.2),Y.castShadow=!0,Y.receiveShadow=!0,b.add(Y)}const P=new I(h.bushLobe,s%2===0?D:O);P.scale.set(1.5,.35,1.4),P.position.set(0,p?4.4:6.4,0),b.add(P);const k=p?1:2;for(let U=0;U<k;U++){const z=f(l,c.canopyColors,s+U*13,{isHidingTree:!1,biomeKey:"enchantments"}),Y=U*2.8+et(s+U)*1.4;z.scale.setScalar(.95+U*.18),z.position.set(Math.cos(Y)*4.4,2.8,Math.sin(Y)*4.4),z.rotation.y=s+U,b.add(z)}return}if(w==="baker"){const C=u("#e6f5ff"),B=u("#384a54"),D=u("#7ee0ff",{emissive:"#1e6e94",emissiveIntensity:.25,transparent:!0,opacity:.86}),O=new I(h.snowDrift,C);O.scale.set(1.9,1.05,1.9),O.position.y=1.6,O.castShadow=!0,O.receiveShadow=!0,b.add(O);for(let F=0;F<4;F++){const P=F/4*Math.PI*2+et(s+F)*.8,k=F===0,U=new I(k?h.iceSerac:h.rockCrag,k?D:B),z=.8+et(s+F*5)*.55;k?(U.scale.set(z*.9,z*1.05,z*.9),U.position.set(Math.cos(P)*5.2,4,Math.sin(P)*5.2),U.rotation.z=.18):(U.scale.set(z*1.1,z*1.25,z),U.position.set(Math.cos(P)*5.6,2.2,Math.sin(P)*5.6)),U.castShadow=!0,b.add(U)}for(let F=0;F<2;F++){const P=f(l,c.canopyColors,s+F*11,{isHidingTree:!1,biomeKey:"baker"}),k=F*3.1+et(s+F);P.scale.setScalar(1+F*.16),P.position.set(Math.cos(k)*4.2,2.4,Math.sin(k)*4.2),b.add(P)}if(m&&s%7===0){const F=new Ee({color:"#ffffff",transparent:!0,opacity:.55}),P=new I(new on(1.4,1),F);P.position.set(i.x,4.8,i.z),e.add(P),x.push({type:"steam",mesh:P,baseX:i.x,baseY:4.8,phase:et(s),speed:.45})}return}if(w==="rainier"){const C=u("#eef8ff"),B=u("#ffe8e0"),D=u("#6edcff",{emissive:"#1e7ba6",emissiveIntensity:.28,transparent:!0,opacity:.85}),O=u("#536878"),F=new I(h.snowDrift,s%3===0?B:C);F.scale.set(1.92,1.15,1.92),F.position.y=2,F.castShadow=!0,F.receiveShadow=!0,b.add(F);for(let P=0;P<3;P++){const k=P/3*Math.PI*2+et(s+P)*.9,U=P<2,z=new I(U?h.iceSerac:h.rockCrag,U?D:O),Y=.88+et(s+P*7)*.52;z.scale.set(Y,Y*(U?1.18:.9),Y),z.position.set(Math.cos(k)*5.2,U?4.4:2.1,Math.sin(k)*5.2),z.rotation.z=(P%2===0?1:-1)*.18,z.castShadow=!0,b.add(z)}for(let P=0;P<2;P++){const k=f(l,c.canopyColors,s+P*9,{isHidingTree:!1,biomeKey:"rainier"}),U=P*3.14+et(s+P);k.scale.setScalar(.95+P*.22),k.position.set(Math.cos(U)*4.5,2.2,Math.sin(U)*4.5),b.add(k)}if(m&&s%2===0){const P=u("#2f8f4e"),k=xu(s%4===0?"#ffffff":"#8d6eff",P,h,u,1.15);k.position.set((((M=y[0])==null?void 0:M.nx)||0)*8.2,.2,(((S=y[0])==null?void 0:S.nz)||1)*8.2),b.add(k)}return}if(w==="seattle"){if(bi("seattle_storefront_seuss")){const P=Ti("seattle_storefront_seuss",15.5);if(P){P.group.rotation.y=s%4*(Math.PI/2),b.add(P.group);return}}const C=["#2a6c7d","#c95647","#4e5d8c","#2e7d67","#c4863b","#6d4b7d"],B=["#e84855","#22b8cf","#ff9f1c","#2ec4b6"],D=u("#f2e6cf"),O=u("#21303b"),F=new Ee({color:"#fff3a8"});if(E&&s%3===0){const P=new I(new Je(he*.92,1.4,he*.92),u("#735338"));P.position.y=.7,P.receiveShadow=!0,b.add(P);for(let z=-1;z<=1;z++){const Y=new I(new Oe(.75,.85,5.2,8),u("#4f3722"));Y.position.set(t===0?z*6.5:4.5,2.6,n===0?z*6.5:4.5),Y.castShadow=!0,b.add(Y)}const k=new I(new Je(7.2,1.8,3.2),u("#9c5c36"));k.position.set(0,2,0),b.add(k);const U=f(l,c.canopyColors,s,{biomeKey:"seattle"});U.scale.setScalar(.68),U.position.set(0,2.6,0),b.add(U);return}for(let P=0;P<2;P++){const k=new fe,U=P===0?11.4:9.4,z=P===0?18.2:17.4,Y=11.5+(s+P*5)%4*3.4,te=C[(s+P*2)%C.length];k.position.set(P===0?-4.2:4.8,0,P===0?-.6:.7),k.rotation.z=(P===0?1:-1)*.032;const re=new I(new Je(U+.5,2.2,z+.5),O);re.position.y=1.1,k.add(re);const Se=new I(new Je(U,Y,z),u(te));Se.position.y=Y*.5+1,Se.castShadow=!0,Se.receiveShadow=!0,k.add(Se);const Z=new I(new Je(U+1.1,1.1,z+1.1),D);Z.position.y=Y+1.2,k.add(Z);const $=new I(new ze(U*.74,4.2,4),u(P===0?"#2b8a85":"#cf6a4c"));$.position.y=Y+3.6,$.rotation.y=Math.PI/4,k.add($);for(let J=4.5;J<Y-1.2;J+=3.6){const j=new I(new Je(U+.25,1.5,z*.72),F);j.position.y=J,k.add(j);const ae=new I(new Je(U*.72,1.5,z+.25),F);ae.position.y=J,k.add(ae)}b.add(k)}if(m&&y.length>0){const P=y[0],k=new I(new Je(P.nx!==0?2.8:13.5,.75,P.nz!==0?2.8:13.5),u(B[s%B.length]));if(k.position.set(P.nx*9.8,4.3,P.nz*9.8),k.rotation.x=P.nz*.28,k.rotation.z=-P.nx*.28,b.add(k),s%2===0){const U=P.nx*9.9+(P.nz!==0?6.8:0),z=P.nz*9.9+(P.nx!==0?6.8:0),Y=new I(new Oe(.16,.26,6.4,7),O);Y.position.set(U,3.2,z);const te=new I(new be(.58,10,8),new Ee({color:"#ffea94"}));te.position.set(U,6.65,z),b.add(Y,te)}if(s%3===1){const U=new I(new Je(3.2,1.2,3.2),u("#8c5330"));U.position.set(P.nx*9.6-(P.nz!==0?6.2:0),.6,P.nz*9.6-(P.nx!==0?6.2:0));const z=new I(h.bushLobe,u("#38b566"));z.scale.setScalar(.42),z.position.set(U.position.x,1.5,U.position.z),b.add(U,z)}}}}function Ko({tileGroup:r,seed:e,biome:t,theme:n,barkMat:i,geos:s,toonMat:o,createSeussEvergreen:a,createSwordFern:c,createMushroom:l,moundHex:h,bushColors:u,rockHex:f,madroneRatio:d=0,extraMoss:g=!1,wildflowerHex:x="#ff6b9d"}){const m=new I(e%2===0?s.moundA:s.moundB,o(h));m.scale.set(1.88,.72,1.88),m.position.set(0,.85,0),m.receiveShadow=!0,r.add(m);for(let _=0;_<4;_++){const b=_/4*Math.PI*2+et(e+_*3)*.65,w=4.6+et(e+_*7)*2.6,E=o(u[(e+_)%u.length]),R=new I(s.bushLobe,E),M=1.15+et(e+_*11)*.45;R.scale.set(M*1.15,M*.92,M*1.1),R.position.set(Math.cos(b)*w,1.8+_%2*.85,Math.sin(b)*w),R.rotation.y=b,R.receiveShadow=!0,r.add(R)}const p=d>0?o("#b84d27"):i,y=[[-4.2,-3.6,1.15],[4.6,-2.4,1],[.2,4.4,1.22]];for(let _=0;_<y.length;_++){const[b,w,E]=y[_],R=d>0&&et(e+_*19)<d,M=a(R?p:i,n.canopyColors,e+_*17,{isHidingTree:!1,biomeKey:t}),S=(et(e+_*5)-.5)*2.4,C=(et(e+_*9)-.5)*2.4;M.scale.setScalar(E*(.9+et(e+_)*.25)),M.position.set(b+S,.8,w+C),M.rotation.y=e*.7+_*2.1,r.add(M)}const v=new I(s.rockRound,o(f));v.scale.set(.82,.55,.78),v.position.set(Math.sin(e)*6.5,.55,Math.cos(e)*6.5),v.castShadow=!0,r.add(v);for(let _=0;_<(g?3:2);_++){const b=_*2.1+et(e+_*13)*1.4,w=c(1.25+_%2*.35);w.position.set(Math.cos(b)*7.8,.3,Math.sin(b)*7.8),r.add(w)}if(e%2===0){const _=n.canopyColors[(e+1)%n.canopyColors.length],b=l(_,.95+e%3*.2);b.position.set(-Math.sin(e*1.7)*7.4,.25,Math.cos(e*1.7)*7.4),r.add(b)}else if(e%3===1){const _=xu(x,o("#2d8c46"),s,o,.95);_.position.set(Math.cos(e*2.1)*7.6,.2,Math.sin(e*2.1)*7.6),r.add(_)}}function Xx(r,e,t,n,i,s,o,a,c){const l=o.biomeKey==="sanjuan"?"#4a5763":o.biomeKey==="baker"?"#435561":"#7d8a94",h=c(l);for(const[u,f,d,g]of[[-1,0,0,-9.6],[1,0,0,9.6],[0,-1,-9.6,0],[0,1,9.6,0]]){const x=e+u,m=t+f;if(x>=0&&x<s.rows&&m>=0&&m<s.cols){const p=s.grid[x][m];if(p!=="~"&&p!=="#")for(let y=-1;y<=1;y++){const v=new I(a.rockRound,h),_=.24+et(i+y*7+u*3)*.22;v.scale.set(_*1.3,_*.55,_);const b=u!==0?y*6.2:d+(et(i+y)-.5)*1.2,w=f!==0?y*6.2:g+(et(i+y)-.5)*1.2;v.position.set(n.x+b,.24,n.z+w),v.rotation.y=i+y,r.add(v)}}}}function qx(r,e,t,n){if(e.snowfall)return;const i=e.biomeKey,s={chuckanut:{color:"#fff2a8",count:75,size:.2,speed:1.4,drift:2.2},sanjuan:{color:"#d4f7ff",count:70,size:.18,speed:1.2,drift:2.6},olympic:{color:"#b8ffae",count:95,size:.22,speed:1.1,drift:2},enchantments:{color:"#ffcc3d",count:95,size:.26,speed:2.8,drift:2.8},seattle:{color:"#ffe580",count:65,size:.2,speed:.9,drift:1.8}}[i]||{color:"#fff5b8",count:65,size:.2,speed:1.3,drift:2},o=new ls(s.size,0),a=new Ee({color:s.color,transparent:!0,opacity:.72}),c=new fe;r.add(c);const l=t.cols*he,h=t.rows*he,u=[];for(let f=0;f<s.count;f++){const d=new I(o,a);d.position.set(Math.random()*l,1.5+Math.random()*14,Math.random()*h),c.add(d),u.push({mesh:d,speed:s.speed*(.65+Math.random()*.7),phase:Math.random()*Math.PI*2,fall:i==="enchantments"})}n.push({type:"ambientMotes",motes:u,maxW:l,maxH:h,drift:s.drift})}let $o=null;function si(){if($o)return $o;const r=new Uint8Array([105,105,105,255,165,165,165,255,220,220,220,255,255,255,255,255]),e=new fc(r,4,1,tn);return e.minFilter=Bt,e.magFilter=Bt,e.needsUpdate=!0,$o=e,e}function ye(r,e={}){return new ni({color:r,gradientMap:si(),...e})}function rt(r,e={}){return new ni({color:r,gradientMap:si(),fog:!1,...e})}function Yx(r,e,t=3){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d");i.fillStyle=r,i.fillRect(0,0,128,128),i.strokeStyle=e,i.lineWidth=18;for(let o=-128;o<256;o+=40)i.beginPath(),i.moveTo(o,0),i.lineTo(o+128,128),i.stroke();i.strokeStyle="rgba(30, 18, 10, 0.22)",i.lineWidth=3;for(let o=-128;o<256;o+=40)i.beginPath(),i.moveTo(o+9,0),i.lineTo(o+137,128),i.stroke();const s=new Js(n);return s.wrapS=Vt,s.wrapT=Vt,s.repeat.set(1,t),s.colorSpace=At,s}function Kx(r,e){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n.fillStyle=r,n.fillRect(0,0,128,128),n.fillStyle=e;const i=[[26,26,12],[84,22,10],[56,60,14],[18,92,11],[100,88,13],[64,112,9]];for(const[o,a,c]of i)n.beginPath(),n.arc(o,a,c,0,Math.PI*2),n.fill();const s=new Js(t);return s.wrapS=Vt,s.wrapT=Vt,s.colorSpace=At,s}function $x(){const r=document.createElement("canvas");r.width=64,r.height=64;const e=r.getContext("2d");e.fillStyle="#cc3028",e.fillRect(0,0,64,64),e.fillStyle="rgba(30, 14, 14, 0.45)",e.fillRect(0,8,64,10),e.fillRect(0,40,64,10),e.fillRect(8,0,10,64),e.fillRect(40,0,10,64),e.fillStyle="rgba(255, 225, 160, 0.35)",e.fillRect(0,26,64,3),e.fillRect(26,0,3,64);const t=new Js(r);return t.wrapS=Vt,t.wrapT=Vt,t.colorSpace=At,t}function jx(r,e){const t=document.createElement("canvas");t.width=256,t.height=256;const n=t.getContext("2d");n.fillStyle=r,n.fillRect(0,0,256,256);for(let s=0;s<160;s++){const o=Math.random()*256,a=Math.random()*256,c=3+Math.random()*8;n.fillStyle=s%2===0?e:"rgba(255,255,255,0.08)",n.beginPath(),n.arc(o,a,c,0,Math.PI*2),n.fill()}const i=new Js(t);return i.wrapS=Vt,i.wrapT=Vt,i.repeat.set(22,22),i.colorSpace=At,i}function Zx(r,e,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");if(i.fillStyle=r,i.fillRect(0,0,256,256),t==="seattle"){i.strokeStyle="rgba(40, 56, 68, 0.22)",i.lineWidth=3;for(let o=0;o<256;o+=64)i.beginPath(),i.moveTo(0,o),i.lineTo(256,o),i.stroke();i.strokeRect(18,0,220,256),i.fillStyle="rgba(255, 255, 255, 0.14)",i.fillRect(24,16,48,22),i.fillRect(184,144,48,22)}else if(t==="sanjuan"){i.strokeStyle="rgba(110, 76, 38, 0.25)",i.lineWidth=3;for(let o=0;o<256;o+=32)i.beginPath(),i.moveTo(0,o),i.lineTo(256,o),i.stroke();for(let o=0;o<80;o++)i.fillStyle=o%2===0?"rgba(255, 250, 235, 0.42)":"rgba(90, 185, 195, 0.22)",i.beginPath(),i.arc(Math.random()*256,Math.random()*256,1.8+Math.random()*3.5,0,Math.PI*2),i.fill()}else if(t==="rainier"||t==="baker"){i.fillStyle="rgba(255, 255, 255, 0.35)";for(let o=0;o<100;o++)i.beginPath(),i.arc(Math.random()*256,Math.random()*256,2+Math.random()*6,0,Math.PI*2),i.fill()}else{i.fillStyle="rgba(85, 56, 24, 0.16)";for(let o=0;o<120;o++)i.beginPath(),i.ellipse(Math.random()*256,Math.random()*256,3+Math.random()*7,2+Math.random()*4,Math.random()*Math.PI,0,Math.PI*2),i.fill()}i.fillStyle=e;for(let o=0;o<42;o++){const a=o/42*256,c=10+Math.sin(o*1.9)*6+Math.cos(o*3.1)*4,l=10+Math.cos(o*2.3)*6+Math.sin(o*2.9)*4;i.globalAlpha=.24+o%3*.06,i.beginPath(),i.arc(4,a,Math.max(5,c),0,Math.PI*2),i.arc(252,a,Math.max(5,l),0,Math.PI*2),i.fill()}i.globalAlpha=1;const s=new Js(n);return s.wrapS=Vt,s.wrapT=Vt,s.colorSpace=At,s}let Vs=null,Fr=null;function vu(r="./assets/models/henry_sasquatch.glb"){if(Vs)return Promise.resolve(Vs);if(!Fr){const e=new fu;Fr=new Promise((t,n)=>{e.load(r,i=>{Vs=i,t(i)},void 0,i=>{Fr=null,n(i)})})}return Fr}function Jx(){const r=new fe,e=new fe;r.add(e);const t=new fe;e.add(t);const n=new fe;e.add(n);const i=ye("#5c341e"),s=ye("#8a5836"),o=ye("#29150b"),a=ye("#d5b597"),c=new Ee({color:"#a8c2a5"}),l=new Ee({color:"#1b120e"}),h=new fe;h.position.set(0,2.35,0),t.add(h);const u=new I(new Ft(.65,1.05,8,12),i);u.castShadow=!0,h.add(u);const f=new fe;f.position.set(0,1.05,.12),h.add(f);const d=new I(new be(.56,14,12),i);d.castShadow=!0,f.add(d);const g=new I(new Je(.64,.2,.28),o);g.position.set(0,.24,.42),f.add(g);const x=new I(new be(.36,12,10),a);x.scale.set(1.18,.68,.85),x.position.set(0,-.14,.42),f.add(x);const m=new ze(.05,.15,5),p=new I(m,new Ee({color:"#faf3e8"}));p.rotation.x=Math.PI,p.position.set(-.14,-.25,.65);const y=p.clone();y.position.x=.14,f.add(p,y);const v=new be(.13,10,10),_=new be(.06,8,8),b=new I(v,c);b.position.set(-.17,.11,.48);const w=new I(_,l);w.position.set(-.17,.11,.59);const E=b.clone();E.position.x=.17;const R=w.clone();R.position.x=.17,f.add(b,w,E,R);function M(z){const Y=new fe;Y.position.set(z*.74,.58,0);const te=new I(new Ft(.19,.92,6,8),i);te.position.set(z*.08,-.5,0),te.castShadow=!0;const re=new I(new Ft(.17,.88,6,8),s);re.position.set(z*.12,-1.35,.08),re.castShadow=!0;const Se=new I(new Je(.32,.36,.24),a);return Se.position.set(z*.14,-1.92,.16),Y.add(te,re,Se),Y}const S=M(-1),C=M(1);h.add(S,C);function B(z){const Y=new fe;Y.position.set(z*.34,1.48,0);const te=new I(new Ft(.2,1.15,6,8),i);te.position.set(0,-.68,0);const re=new I(new Je(.68,.28,1.48),s);return re.position.set(0,-1.38,.42),Y.add(te,re),Y}const D=B(-1),O=B(1);t.add(D,O);const F=new fe;F.position.set(0,3.05,-.78),e.add(F);const P=new I(new hi(1.28,16),new Ee({color:"#1b2b14",transparent:!0,opacity:.36}));P.rotation.x=-Math.PI/2,P.position.y=.06,r.add(P);const k={root:r,bodyPivot:e,fallbackGroup:t,glbHolder:n,torso:h,head:f,armL:S,armR:C,legL:D,legR:O,carryAnchor:F,shadowDisc:P,isGLB:!1,mixer:null,actions:{},activeAction:null,bones:{}};function U(z){if(!z||!z.scene)return;const Y=gu(z.scene);Y.scale.setScalar(2.55);const te={};Y.traverse(j=>{if(j.isBone){const ae=j.name.replace(/^mixamorig:?/i,"");/^Hips$/i.test(ae)?te.hips=j:/^Spine$/i.test(ae)?te.spine=j:/^Spine1$/i.test(ae)?te.spine1=j:/^Spine2$/i.test(ae)?te.spine2=j:/^Head$/i.test(ae)?te.head=j:/^LeftArm$/i.test(ae)?te.leftArm=j:/^LeftForeArm$/i.test(ae)?te.leftForeArm=j:/^RightArm$/i.test(ae)?te.rightArm=j:/^RightForeArm$/i.test(ae)?te.rightForeArm=j:/^LeftUpLeg$/i.test(ae)?te.leftUpLeg=j:/^LeftLeg$/i.test(ae)?te.leftLeg=j:/^RightUpLeg$/i.test(ae)?te.rightUpLeg=j:/^RightLeg$/i.test(ae)&&(te.rightLeg=j)}if(j.isMesh){j.castShadow=!0,j.receiveShadow=!0,j.frustumCulled=!1;const ae=Array.isArray(j.material)?j.material:[j.material];for(const le of ae)le&&(typeof le.metalness=="number"&&(le.metalness=Math.min(le.metalness,.15)),typeof le.roughness=="number"&&(le.roughness=Math.max(le.roughness,.68)),typeof le.envMapIntensity=="number"&&(le.envMapIntensity=.6),le.needsUpdate=!0)}}),n.add(Y),t.visible=!1;const re=new du(Y),Se=z.animations||[],Z=js.findByName(Se,"Walking")||Se.find(j=>/walk/i.test(j.name))||Se[1]||Se[0],$=js.findByName(Se,"Running")||Se.find(j=>/run/i.test(j.name))||Se[0],J={};Z&&(J.walking=re.clipAction(Z),J.walking.setLoop(Ba)),$&&(J.running=re.clipAction($),J.running.setLoop(Ba)),J.walking?(J.walking.enabled=!0,J.walking.setEffectiveWeight(1),J.walking.play(),J.walking.time=.25,re.update(0),J.walking.paused=!0,k.activeAction=J.walking):J.running&&(J.running.enabled=!0,J.running.setEffectiveWeight(1),J.running.play(),J.running.time=.15,re.update(0),J.running.paused=!0,k.activeAction=J.running),k.mixer=re,k.actions=J,k.bones=te,k.isGLB=!0}return Vs?U(Vs):vu().then(U).catch(()=>{}),k}function Qx(r=1){const e=new fe,t=new Ee({color:"#5c3a1a",transparent:!0,opacity:.78,depthWrite:!1}),n=new Ee({color:"#ffcf7d",transparent:!0,opacity:.52,depthWrite:!1}),i=new I(new hi(.76,12),t);i.rotation.x=-Math.PI/2,i.scale.set(.78,1.38,1),e.add(i);const s=new I(new jt(.73,.9,12),n);s.rotation.x=-Math.PI/2,s.scale.set(.78,1.38,1),e.add(s);for(let o=-2;o<=2;o++){const a=new I(new hi(.15,8),t);a.rotation.x=-Math.PI/2,a.position.set(o*.22,.01,1.06+(o===0?.12:0)),e.add(a)}return e.rotation.y=r*.12,e.userData={mat:t,rimMat:n},e}function Yi(r,e,t=.18){if(!e)return;if(r.activeAction===e){e.enabled=!0;return}const n=r.activeAction;e.reset(),e.enabled=!0,e.setEffectiveWeight(1),e.play(),n?n.crossFadeTo(e,t,!0):e.fadeIn(t),r.activeAction=e}function ch(r,e){!e||!r.mixer||(Yi(r,e,.05),e.paused=!1,e.time=.25,r.mixer.update(0),e.paused=!0)}function lh(r,e,t){const{isMoving:n,isSprinting:i,isJumping:s,isSliding:o,isDownhillSliding:a=!1,isUphill:c=!1,isHiding:l,stumbleTimer:h,runCycle:u,lateralTilt:f=0,swipeTimer:d=0,swipeSide:g=1,forageAction:x=null}=t;if(r.isGLB&&r.mixer){const y=r.actions.walking||r.actions.running,v=r.actions.running||r.actions.walking,_=r.bones||{};if(x){ch(r,y);const b=x.timer;if(x.type==="blueberry"){const w=Math.sin(b*17);r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,-.35+Math.abs(w)*.12,14*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,.34,14*e),r.bodyPivot.rotation.y=Math.sin(b*6.5)*.18,r.bodyPivot.rotation.z=Te.lerp(r.bodyPivot.rotation.z,0,12*e),r.bodyPivot.scale.set(1,.94,1),_.spine&&(_.spine.rotation.x+=.28),_.head&&(_.head.rotation.x+=.2+w*.1),_.leftArm&&(_.leftArm.rotation.x-=.85+w*.38),_.rightArm&&(_.rightArm.rotation.x-=.85-w*.38),_.leftForeArm&&(_.leftForeArm.rotation.x-=.72-w*.3),_.rightForeArm&&(_.rightForeArm.rotation.x-=.72+w*.3)}else if(x.type==="apple"){const w=Math.min(1,x.timer/Math.max(.01,x.duration)),E=Math.sin(b*14);if(r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,0,14*e),r.bodyPivot.rotation.x=w>.6&&w<.86?-.14:.1,r.bodyPivot.rotation.y=w>.6&&w<.86?Math.sin(b*24)*.22:Math.sin(b*7)*.08,r.bodyPivot.rotation.z=Math.sin(b*14)*.08,r.bodyPivot.scale.set(1,1,1),w<=.62)_.leftArm&&(_.leftArm.rotation.x-=1.48+E*.62),_.rightArm&&(_.rightArm.rotation.x-=1.48-E*.62),_.leftForeArm&&(_.leftForeArm.rotation.x-=.65-E*.35),_.rightForeArm&&(_.rightForeArm.rotation.x-=.65+E*.35),_.leftUpLeg&&(_.leftUpLeg.rotation.x-=.55-E*.48),_.rightUpLeg&&(_.rightUpLeg.rotation.x-=.55+E*.48),_.leftLeg&&(_.leftLeg.rotation.x+=.68-E*.35),_.rightLeg&&(_.rightLeg.rotation.x+=.68+E*.35);else if(w<=.86){const R=Math.sin(b*28);_.leftArm&&(_.leftArm.rotation.x-=1.85+R*.45),_.rightArm&&(_.rightArm.rotation.x-=1.75-R*.45),_.spine2&&(_.spine2.rotation.z+=R*.16)}else _.leftArm&&(_.leftArm.rotation.z-=.55),_.rightArm&&(_.rightArm.rotation.z+=.55)}return}if(l){r.activeAction&&(r.activeAction.paused=!0),r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,-.55,10*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,.2,10*e),r.bodyPivot.rotation.y=Math.sin(u*.9)*.48,r.bodyPivot.rotation.z=Te.lerp(r.bodyPivot.rotation.z,0,10*e),r.bodyPivot.scale.set(1,.88,1),r.mixer.update(e);return}if(a){ch(r,y),r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,-.45,14*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,-.24,12*e),r.bodyPivot.rotation.y=Te.lerp(r.bodyPivot.rotation.y,-f*.65,12*e),r.bodyPivot.rotation.z=Te.lerp(r.bodyPivot.rotation.z,f*1.45,12*e),r.bodyPivot.scale.set(1,.86,1),_.spine&&(_.spine.rotation.x+=.25),_.leftArm&&(_.leftArm.rotation.z-=.72,_.leftArm.rotation.x-=.45),_.rightArm&&(_.rightArm.rotation.z+=.72,_.rightArm.rotation.x-=.45),_.leftUpLeg&&(_.leftUpLeg.rotation.x-=.42),_.rightUpLeg&&(_.rightUpLeg.rotation.x-=.56),_.leftLeg&&(_.leftLeg.rotation.x+=.62),_.rightLeg&&(_.rightLeg.rotation.x+=.74);return}if(o){Yi(r,v,.12),v&&(v.paused=!1,v.setEffectiveTimeScale(.18)),r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,-1,14*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,-.82,14*e),r.bodyPivot.rotation.y=Te.lerp(r.bodyPivot.rotation.y,0,14*e),r.bodyPivot.rotation.z=Te.lerp(r.bodyPivot.rotation.z,f,12*e),r.bodyPivot.scale.set(1,.72,1),r.mixer.update(e);return}if(!n&&!s&&Math.abs(f)<.03)Yi(r,y,.18),y&&(y.setEffectiveTimeScale(0),y.paused=!0),r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,0,10*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,0,10*e),r.bodyPivot.rotation.y=Te.lerp(r.bodyPivot.rotation.y,0,10*e),r.bodyPivot.rotation.z=Te.lerp(r.bodyPivot.rotation.z,0,10*e),r.bodyPivot.scale.set(1,1+Math.sin(u*1.2)*.015,1),r.mixer.update(e);else if(s)Yi(r,v,.14),v&&(v.paused=!1,v.setEffectiveTimeScale(.35)),r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,0,12*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,.18,12*e),r.bodyPivot.rotation.y=Te.lerp(r.bodyPivot.rotation.y,0,12*e),r.bodyPivot.rotation.z=Te.lerp(r.bodyPivot.rotation.z,f,12*e),r.bodyPivot.scale.set(1,1,1),r.mixer.update(e);else if(i){if(Yi(r,v,.18),v){v.paused=!1;const b=h>0?.75:c?.92:1.38;v.setEffectiveTimeScale(b)}r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,h>0?-.22:c?.28:.16,12*e),r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,0,12*e),r.bodyPivot.rotation.y=Te.lerp(r.bodyPivot.rotation.y,-f*.45,12*e),r.bodyPivot.rotation.z=h>0?Math.sin(u*4.5)*.2:Te.lerp(r.bodyPivot.rotation.z,f,12*e),r.bodyPivot.scale.set(1,1,1),r.mixer.update(e)}else{if(Yi(r,y,.18),y){y.paused=!1;const b=h>0?.85:n?c?1.15:1.78:.95;y.setEffectiveTimeScale(b)}r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,h>0?-.22:c?.24:.08,12*e),r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,0,12*e),r.bodyPivot.rotation.y=Te.lerp(r.bodyPivot.rotation.y,-f*.45,12*e),r.bodyPivot.rotation.z=h>0?Math.sin(u*4.5)*.2:Te.lerp(r.bodyPivot.rotation.z,f,12*e),r.bodyPivot.scale.set(1,1,1),r.mixer.update(e)}if(d>0){const b=Math.sin(Math.min(1,d/.36)*Math.PI),w=g>=0?_.rightArm:_.leftArm,E=g>=0?_.rightForeArm:_.leftForeArm;w&&(w.rotation.x-=b*1.15,w.rotation.z+=g*b*.55),E&&(E.rotation.x-=b*.72),_.spine2&&(_.spine2.rotation.y+=g*b*.42)}return}if(x){r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,x.type==="blueberry"?-.45:0,12*e),r.bodyPivot.rotation.x=x.type==="blueberry"?.45:.1;const y=Math.sin(x.timer*15);r.armL.rotation.x=-1.2+y*.55,r.armR.rotation.x=-1.2-y*.55;return}if(l){r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,-.55,10*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,.25,10*e),r.torso.rotation.y=Math.sin(u*.9)*.45;return}if(a){r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,-.55,12*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,-.32,12*e),r.bodyPivot.rotation.z=f*1.3,r.armL.rotation.z=-.65,r.armR.rotation.z=.65;return}if(o){r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,-1.15,14*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,-1.1,14*e);return}const m=i?1.4:n?1.15:.2,p=Math.sin(u)*m;r.bodyPivot.position.y=Te.lerp(r.bodyPivot.position.y,n?Math.abs(Math.sin(u))*.44:0,12*e),r.bodyPivot.rotation.x=Te.lerp(r.bodyPivot.rotation.x,n?c?.3:.2:.04,12*e),r.bodyPivot.rotation.z=Te.lerp(r.bodyPivot.rotation.z,f,12*e),r.legL.rotation.x=p,r.legR.rotation.x=-p,r.armL.rotation.x=-p*1.05-(d>0&&g<0?1.1:0),r.armR.rotation.x=p*1.05-(d>0&&g>=0?1.1:0)}function ev(r=25,e=.56){const t=new fe,n=bi("sasquatch_hunter")?Ti("sasquatch_hunter",3.8):null;if(n){const Ue=new fe;Ue.add(n.group),t.add(Ue);const Ie=new fe,lt=new fe,De=new fe;De.position.set(0,1.92,.18),Ue.add(De);const L=new fe;L.position.set(0,.2,.72);const T=new I(new be(.18,8,8),new Ee({color:"#fff3a8"})),X=new I(new jt(.48,.74,18),new Ee({color:"#ffe14d",side:ft,transparent:!0,opacity:.9}));X.position.set(0,.45,0),X.visible=!1,L.add(T,X),De.add(L);const ne=new fe;ne.position.set(0,4.1,0),ne.visible=!1;for(let We=0;We<4;We++){const oe=We/4*Math.PI*2,Me=new I(new ls(.18,0),new Ee({color:"#ffd93d"}));Me.position.set(Math.cos(oe)*.65,0,Math.sin(oe)*.65),ne.add(Me)}Ue.add(ne);const se=new Xa;se.moveTo(0,0);for(let We=0;We<=18;We++){const oe=-e+We/18*(e*2);se.lineTo(Math.sin(oe)*r,Math.cos(oe)*r)}se.closePath();const ee=new Zr(se);ee.rotateX(Math.PI/2);const Ae=new Ee({color:"#ffe066",transparent:!0,opacity:.25,side:ft,depthWrite:!1}),ue=new I(ee,Ae);ue.position.y=.18,t.add(ue);const ge=new I(new ze(.32,.85,6),new Ee({color:"#ff3b3b"}));return ge.rotation.x=Math.PI,ge.position.set(0,4.4,0),ge.visible=!1,t.add(ge),{root:t,body:Ue,legL:Ie,legR:lt,armsPivot:De,cameraGroup:L,cameraGlow:X,flashBulb:T,stunGroup:ne,visionCone:ue,visionMat:Ae,alertBeacon:ge,mixer:n.mixer}}const i=new ni({map:$x(),gradientMap:si()}),s=ye("#c5a365"),o=ye("#5e6b47"),a=ye("#f2c29b"),c=ye("#d9c27e"),l=ye("#4d321f"),h=ye("#6e4426"),u=ye("#323740"),f=ye("#73d4ff",{emissive:"#1e6e94",emissiveIntensity:.45}),d=new Ee({color:"#fff3a8"}),g=new fe;t.add(g);const x=new I(new Ft(.17,.72,6,8),o);x.position.set(-.24,.62,0),x.castShadow=!0;const m=new I(new Je(.28,.22,.44),l);m.position.set(0,-.45,.08),x.add(m);const p=new I(new Ft(.17,.72,6,8),o);p.position.set(.24,.62,0),p.castShadow=!0;const y=new I(new Je(.28,.22,.44),l);y.position.set(0,-.45,.08),p.add(y),g.add(x,p);const v=new I(new Oe(.45,.38,1.12,10),i);v.position.set(0,1.56,0),v.castShadow=!0,g.add(v);const _=new I(new Oe(.49,.42,.96,10),s);_.position.set(0,1.56,-.02),g.add(_);const b=new I(new Je(.68,.8,.36),ye("#7a6a42"));b.position.set(0,1.62,-.46),b.castShadow=!0,g.add(b);const w=new fe;w.position.set(0,2.45,.04),g.add(w);const E=new I(new be(.36,12,10),a);E.castShadow=!0,w.add(E);const R=new I(new be(.26,10,8),h);R.scale.set(1.05,.85,.85),R.position.set(0,-.18,.22),w.add(R);const M=new be(.08,8,8),S=new I(M,new Ee({color:"#ffffff"}));S.position.set(-.13,.05,.31);const C=S.clone();C.position.x=.13;const B=new be(.04,6,6),D=new I(B,new Ee({color:"#111"}));D.position.set(-.13,.05,.37);const O=D.clone();O.position.x=.13,w.add(S,C,D,O);const F=new fe;F.position.set(0,.26,0),F.rotation.z=.12;const P=new I(new be(.42,12,8,0,Math.PI*2,0,Math.PI*.55),c),k=new I(new Oe(.56,.62,.08,14),c);k.position.y=.02;const U=new I(new Oe(.42,.43,.1,12),ye("#b84434"));U.position.y=.09,F.add(P,k,U),w.add(F);const z=new fe;z.position.set(0,1.92,.18),g.add(z);const Y=new I(new Ft(.13,.68,6,8),i);Y.position.set(-.46,-.15,.35),Y.rotation.x=Math.PI*.42;const te=new I(new Ft(.13,.68,6,8),i);te.position.set(.46,-.15,.35),te.rotation.x=Math.PI*.42,z.add(Y,te);const re=new fe;re.position.set(0,-.05,.68);const Se=new I(new Je(.72,.48,.42),u),Z=new I(new Oe(.19,.22,.42,12),ye("#1c2026"));Z.rotation.x=Math.PI/2,Z.position.z=.32;const $=new I(new hi(.16,12),f);$.position.z=.54;const J=new I(new Oe(.05,.05,.35,6),ye("#9aa4b2"));J.position.set(.18,.36,0);const j=new I(new be(.22,10,10),d);j.position.set(.18,.58,0),re.add(Se,Z,$,J,j),z.add(re);const ae=new I(new jt(.45,.68,18),new Ee({color:"#ffe14d",side:ft,transparent:!0,opacity:.9}));ae.position.set(0,.42,0),ae.visible=!1,re.add(ae);const le=new fe;le.position.set(0,3.2,0),le.visible=!1;for(let Ue=0;Ue<4;Ue++){const Ie=Ue/4*Math.PI*2,lt=new I(new ls(.18,0),new Ee({color:"#ffd93d"}));lt.position.set(Math.cos(Ie)*.65,0,Math.sin(Ie)*.65),le.add(lt)}g.add(le);const Ve=r,at=new Xa;at.moveTo(0,0);const Ze=18;for(let Ue=0;Ue<=Ze;Ue++){const Ie=-e+Ue/Ze*(e*2);at.lineTo(Math.sin(Ie)*Ve,Math.cos(Ie)*Ve)}at.closePath();const gt=new Zr(at);gt.rotateX(Math.PI/2);const G=new Ee({color:"#ffe066",transparent:!0,opacity:.25,side:ft,depthWrite:!1}),Ot=new I(gt,G);Ot.position.y=.18,t.add(Ot);const Ke=new I(new ze(.32,.85,6),new Ee({color:"#ff3b3b"}));return Ke.rotation.x=Math.PI,Ke.position.set(0,4.1,0),Ke.visible=!1,t.add(Ke),{root:t,body:g,legL:x,legR:p,armsPivot:z,cameraGroup:re,cameraGlow:ae,flashBulb:j,stunGroup:le,visionCone:Ot,visionMat:G,alertBeacon:Ke}}function tv(){const r=new fe,e=bi("escape_jeep")?Ti("escape_jeep",4.4):null;if(e){e.group.rotation.y=Math.PI/2,r.add(e.group);const b=new fe;b.position.set(0,4.4,.5),r.add(b);const w=new I(new Oe(.4,2.5,16,12,1,!0),new Ee({color:"#ff3b3b",transparent:!0,opacity:.28,side:ft}));return w.position.y=8,w.visible=!1,r.add(w),{group:r,radarPivot:b,dangerBeacon:w}}const t=ye("#28a7ad"),n=ye("#b8743b"),i=ye("#f2e5c6"),s=ye("#9ce6ff"),o=ye("#28282b"),a=ye("#e6d2a2"),c=new I(new Je(3.4,1.35,5.4),t);c.position.set(0,1.25,0),c.castShadow=!0,r.add(c);const l=new I(new Je(3.52,.72,3.8),n);l.position.set(0,1.18,-.15),r.add(l);const h=new I(new Je(3.05,1.3,3.3),i);h.position.set(0,2.52,-.45),h.castShadow=!0,r.add(h);const u=new I(new Je(2.75,.9,3.4),s);u.position.set(0,2.5,-.45),r.add(u);const f=new I(new Je(3.15,.85,2.75),s);f.position.set(0,2.5,-.45),r.add(f);const d=new I(new Je(2.1,.55,1.5),ye("#c45b43"));d.position.set(0,3.42,-.95),r.add(d);const g=new fe;g.position.set(0,3.35,.55);const x=new I(new Oe(.1,.14,.9,8),ye("#7d8791"));x.position.y=.45;const m=new I(new be(.75,12,8,0,Math.PI*2,0,Math.PI*.45),ye("#dce3ea",{side:ft}));m.rotation.x=Math.PI*.75,m.position.set(0,1.05,.15);const p=new I(new be(.13,8,8),new Ee({color:"#ff4242"}));p.position.set(0,1.28,.42),g.add(x,m,p),r.add(g);const y=new Oe(.68,.68,.52,14);y.rotateZ(Math.PI/2);const v=new Oe(.32,.32,.56,10);v.rotateZ(Math.PI/2);for(const[b,w,E]of[[-1.78,.7,1.65],[1.78,.7,1.65],[-1.78,.7,-1.65],[1.78,.7,-1.65]]){const R=new I(y,o);R.position.set(b,w,E),R.castShadow=!0;const M=new I(v,a);M.position.set(b,w,E),r.add(R,M)}const _=new I(new Oe(.25,2.4,14,14,1,!0),new Ee({color:"#ff3b3b",transparent:!0,opacity:.24,side:ft,depthWrite:!1}));return _.position.y=7,_.visible=!1,r.add(_),{group:r,radarPivot:g,dangerBeacon:_}}function hh(r,e=!1){const t=new fe,n=e?1.56:.92;t.scale.setScalar(n);const i=ye(r.color),s=ye(r.accent),o=new Ee({color:"#ffffff"}),a=new Ee({color:"#1a120f"}),c=r.shape||"owl";if(c==="butterfly"){const m=new I(new Ft(.18,.95,6,8),s);m.position.y=1.05,m.rotation.x=.2;const p=new I(new be(.22,8,8),s);p.position.set(0,1.55,.14);const y=new Je(.95,.85,.08),v=ye("#ffda47"),_=new fe;_.position.set(-.1,1.15,0);const b=new I(y,i);b.position.set(-.52,.15,0);const w=new I(new be(.22,6,6),v);w.position.set(-.56,.25,.05),_.add(b,w);const E=new fe;E.position.set(.1,1.15,0);const R=new I(y,i);R.position.set(.52,.15,0);const M=new I(new be(.22,6,6),v);return M.position.set(.56,.25,.05),E.add(R,M),t.add(m,p,_,E),t.userData={wingL:_,wingR:E},t}if(c==="turtle"){const m=new I(new be(.82,12,8,0,Math.PI*2,0,Math.PI*.56),i);m.scale.set(1.05,.82,1.2),m.position.y=.42,m.castShadow=!0;const p=new I(new ci(.76,.14,6,14),s);p.rotation.x=Math.PI/2,p.position.y=.42;const y=new I(new be(.32,10,8),ye("#5c8244"));y.position.set(0,.68,.92);const v=new I(new be(.09,6,6),o);v.position.set(-.14,.78,1.12);const _=v.clone();return _.position.x=.14,t.add(m,p,y,v,_),t}if(c==="frog"){const m=new I(new be(.68,12,8),i);m.scale.set(1.12,.75,1.05),m.position.y=.52,m.castShadow=!0;const p=new I(new be(.5,10,8),s);p.position.set(0,.42,.25);const y=new I(new be(.22,8,8),o);y.position.set(-.26,.98,.38);const v=new I(new be(.11,6,6),a);v.position.set(-.26,1,.55);const _=y.clone();_.position.x=.26;const b=v.clone();return b.position.x=.26,t.add(m,p,y,v,_,b),t}const l=new I(new be(.66,12,10),i);l.scale.set(1,.94,1.08),l.position.y=.65,l.castShadow=!0,t.add(l);const h=new I(new be(.47,10,8),s);h.position.set(0,.56,.32),t.add(h);const u=new I(new be(.5,12,10),i);u.position.set(0,1.3,.16),u.castShadow=!0,t.add(u);const f=new I(new be(.15,8,8),o);f.position.set(-.19,1.38,.54);const d=f.clone();d.position.x=.19;const g=new I(new be(.08,8,8),a);g.position.set(-.19,1.38,.65);const x=g.clone();if(x.position.x=.19,t.add(f,d,g,x),c==="owl"||c==="seabird"||c==="puffin"||c==="lark"||c==="ptarmigan"||c==="plover"){const m=c==="puffin"?"#ff6f1a":"#ffaa2b",p=new I(new ze(c==="puffin"?.22:.12,c==="puffin"?.42:.28,4),ye(m));p.rotation.x=Math.PI/2,p.position.set(0,1.24,.66);const y=c==="puffin"?"#ffd94a":c==="lark"?"#ffdf4d":r.accent,v=new I(new ze(.13,.36,5),ye(y));v.position.set(-.34,1.74,.1),v.rotation.z=.42;const _=v.clone();_.position.x=.34,_.rotation.z=-.42;const b=new I(new be(.32,8,6),i);b.scale.set(.45,.9,.7),b.position.set(-.66,.72,.02);const w=b.clone();if(w.position.x=.66,t.add(p,v,_,b,w),c==="plover"){const E=new I(new ci(.42,.08,6,14),s);E.rotation.x=Math.PI/2,E.position.set(0,.98,.12),t.add(E)}}else if(c==="rabbit"){const m=new Ft(.12,.54,4,6),p=new I(m,i);p.position.set(-.22,1.92,.08),p.rotation.z=.18;const y=p.clone();y.position.x=.22,y.rotation.z=-.18;const v=new I(new be(.24,8,8),s);v.position.set(0,.56,-.68),t.add(p,y,v)}else if(c==="fox"||c==="wolf"||c==="fisher"){const m=new ze(.18,.52,5),p=new I(m,i);p.position.set(-.28,1.84,.1),p.rotation.z=.18;const y=p.clone();y.position.x=.28,y.rotation.z=-.18;const v=new I(new ze(.18,.44,6),s);v.rotation.x=Math.PI/2,v.position.set(0,1.22,.66);const _=new I(new Ft(.24,c==="fisher"?.95:.72,6,8),i);_.position.set(0,.78,-.8),_.rotation.x=-.75;const b=new I(new be(.24,8,8),s);b.position.set(0,1.12,-1.12),t.add(p,y,v,_,b)}else if(c==="otter"){const m=new be(.14,8,8),p=new I(m,i);p.position.set(-.34,1.56,.1);const y=p.clone();y.position.x=.34;const v=new I(new be(.2,8,8),s);v.position.set(-.16,1.18,.52);const _=v.clone();_.position.x=.16;const b=new I(new Je(.42,.18,.95),i);b.position.set(0,.42,-.86),b.rotation.x=.25,t.add(p,y,v,_,b)}else if(c==="wolverine"){const m=new be(.18,8,8),p=new I(m,i);p.position.set(-.32,1.68,.1);const y=p.clone();y.position.x=.32;const v=new Ft(.18,.82,6,8),_=new I(v,s);_.rotation.x=Math.PI/2,_.position.set(-.56,.68,-.04);const b=_.clone();b.position.x=.56;const w=new I(new be(.22,8,8),s);w.position.set(0,1.2,.56);const E=new I(new Ft(.22,.52,6,8),i);E.position.set(0,.58,-.78),E.rotation.x=-.35,t.add(p,y,_,b,w,E)}else if(c==="caribou"){const m=new I(new be(.48,10,8),s);m.position.set(0,.92,.34);const p=ye("#f2e6cf");for(const y of[-1,1]){const v=new I(new Oe(.06,.09,.88,6),p);v.position.set(y*.26,2.02,.05),v.rotation.z=y*-.35,v.rotation.x=-.18;const _=new I(new Oe(.04,.06,.48,6),p);_.position.set(y*.36,2.25,.24),_.rotation.x=.55,t.add(v,_)}t.add(m)}else if(c==="squirrel"){const m=new ze(.12,.36,5),p=new I(m,i);p.position.set(-.22,1.82,.08);const y=p.clone();y.position.x=.22;const v=new Qs([new N(0,.45,-.58),new N(0,1.05,-1.05),new N(0,1.75,-.82),new N(0,2.05,-.38)]),_=new I(new ps(v,12,.28,8,!1),i),b=new I(new be(.3,8,8),s);b.position.set(0,2.05,-.36),t.add(p,y,_,b)}else if(c==="lynx"){const m=new I(new ze(.18,.5,5),i);m.position.set(-.3,1.82,.1);const p=new I(new ze(.07,.26,4),s);p.position.set(-.3,2.12,.1);const y=m.clone();y.position.x=.3;const v=p.clone();v.position.x=.3;const _=new I(new ze(.15,.34,4),i);_.rotation.z=1.1,_.position.set(-.48,1.22,.25);const b=_.clone();b.rotation.z=-1.1,b.position.x=.48,t.add(m,p,y,v,_,b)}else{const m=new be(.21,8,8),p=new I(m,i);p.position.set(-.36,1.72,.1);const y=p.clone();y.position.x=.36;const v=new I(new be(.24,8,8),s);v.position.set(0,1.2,.58),t.add(p,y,v)}return t}function uh(r,e,t,n={}){const{isHidingTree:i=!1,biomeKey:s="chuckanut"}=n,o=new fe,a=i?.5:Math.sin(t*12.7)*1.45,c=i?.35:Math.cos(t*9.3)*1.45,l=i?10.6:10.5+t%5*1.9,h=new Qs([new N(0,0,0),new N(a*.45,l*.34,c*.35),new N(-a*.35,l*.68,-c*.25),new N(a*.32,l,c*.24)]),u=i?1.15:.62+t%3*.16,f=new ps(h,12,u,8,!1),d=new I(f,r);d.castShadow=!0,d.receiveShadow=!0,o.add(d);const g=i?"#26d99a":e[Math.floor(t)%e.length],x=ye(g);if(i||t%4!==0){const p=i?3:3+t%2;for(let _=0;_<p;_++){const b=.46+_/p*.56,w=h.getPoint(Math.min(1,b)),E=(i?3.5:3.2)*(1-_*.22),R=3.6-_*.45,M=new I(new ze(E,R,9),x);if(M.position.set(w.x,w.y+.5,w.z),M.rotation.z=Math.sin(t+_)*.08,M.castShadow=!0,o.add(M),s==="rainier"||s==="baker"){const S=new I(new ze(E*.72,R*.48,9),ye("#eef8ff"));S.position.set(w.x,w.y+R*.28+.5,w.z),o.add(S)}else if(s==="olympic"&&_===0&&!i){const S=new I(new ze(.45,2.2,6),ye("#7ee081"));S.rotation.x=Math.PI,S.position.set(w.x+1.6,w.y-1.2,w.z),o.add(S)}}const y=h.getPoint(1),v=new I(new be(.58,8,8),x);v.position.set(y.x+.12,y.y+1.42,y.z),o.add(v)}else{const p=h.getPoint(1);for(const[y,v,_,b]of[[0,.5,0,2.9],[1.7,-.3,.8,1.9],[-1.6,-.2,-.8,2],[.4,1.5,-1,1.7]]){const w=new I(new on(b,1),x);w.position.set(p.x+y,p.y+v,p.z+_),w.castShadow=!0,o.add(w)}}if(i){const p=new I(new jt(2.1,2.65,24),new Ee({color:"#4effb8",transparent:!0,opacity:.75,side:ft}));p.rotation.x=-Math.PI/2,p.position.y=.16,o.add(p),o.userData.hideRing=p}return o}function dh(r=1){const e=new fe,t=ye("#38b54a"),n=new ze(.28,1.75,5);for(let i=0;i<6;i++){const s=i/6*Math.PI*2,o=new I(n,t);o.rotation.z=-Math.PI*.34,o.rotation.y=s,o.position.set(Math.cos(s)*.45,.45,Math.sin(s)*.45),e.add(o)}return e.scale.setScalar(r),e}function nv(r,e=1){const t=new fe,n=new I(new Oe(.28,.45,1.3,8),ye("#f7eed8"));n.position.y=.65;const i=new ni({map:Kx(r,"#fff6dc"),gradientMap:si()}),s=new I(new be(1.1,12,8,0,Math.PI*2,0,Math.PI*.58),i);return s.position.y=1.15,s.castShadow=!0,t.add(n,s),t.scale.setScalar(e),t}function jo(r="raspberry",e=null){const t=new fe;if(r==="blueberry"){const u=bi("pnw_blueberry_bush")?Ti("pnw_blueberry_bush",3.2):null,f=new I(new jt(2.6,3.15,24),new Ee({color:"#619bff",transparent:!0,opacity:.72,side:ft}));if(f.rotation.x=-Math.PI/2,f.position.y=.14,u){t.add(u.group,f);const v=new fe,_=ye("#3874ff",{emissive:"#1438a8",emissiveIntensity:.48});for(let b=0;b<6;b++){const w=b/6*Math.PI*2,E=new I(new be(.24,8,8),_);E.position.set(Math.cos(w)*1.25,1.5+b%2*.45,Math.sin(w)*1.25),v.add(E)}return t.add(v),t.userData={berriesGroup:v,progressRing:f},t}const d=ye("#1c6e58"),g=new I(new ai(1.55,1),d);g.scale.set(1.15,.92,1.15),g.position.y=1.2,g.castShadow=!0;const x=new I(new ai(1.05,1),ye("#248c6f"));x.position.set(.65,1.65,-.35);const m=new I(new ai(.95,1),ye("#248c6f"));m.position.set(-.62,1.5,.42),t.add(g,x,m);const p=new fe,y=ye("#3874ff",{emissive:"#1438a8",emissiveIntensity:.48});for(let v=0;v<8;v++){const _=v/8*Math.PI*2,b=new I(new be(.3,8,8),y);b.position.set(Math.cos(_)*1.15,1.35+v%3*.36,Math.sin(_)*1.15),p.add(b)}return t.add(p,f),t.userData={berriesGroup:p,progressRing:f},t}if(r==="apple"){const u=bi("pnw_apple_tree")?Ti("pnw_apple_tree",9.8):null,f=new I(new jt(2.8,3.55,24),new Ee({color:"#ff5252",transparent:!0,opacity:.78,side:ft}));if(f.rotation.x=-Math.PI/2,f.position.y=.14,u){const b=new fe;b.add(u.group);const w=new fe,E=ye("#ff2b3a",{emissive:"#a80f1c",emissiveIntensity:.42});for(let R=0;R<6;R++){const M=R/6*Math.PI*2,S=new I(new be(.38,8,8),E);S.position.set(Math.cos(M)*2.1,6.8+R%2*.9,Math.sin(M)*2.1),w.add(S)}return b.add(w),t.add(b,f),t.userData={canopyGroup:b,applesGroup:w,progressRing:f},t}const d=e||ye("#7a4526"),g=new Qs([new N(0,0,0),new N(.45,2.8,.2),new N(-.3,5.2,-.15),new N(.15,7.2,0)]),x=new I(new ps(g,10,.72,8,!1),d);x.castShadow=!0,t.add(x);const m=new fe;m.position.set(.15,7.5,0);const p=ye("#34ba58");for(const[b,w,E,R]of[[0,.4,0,2.75],[1.7,-.35,.85,1.85],[-1.6,-.25,-.8,1.9],[.35,1.5,-.95,1.65]]){const M=new I(new on(R,1),p);M.position.set(b,w,E),M.castShadow=!0,m.add(M)}const y=new fe,v=ye("#ff2b3a",{emissive:"#a80f1c",emissiveIntensity:.42}),_=ye("#3ed96d");for(let b=0;b<6;b++){const w=b/6*Math.PI*2,E=new I(new be(.42,10,8),v);E.position.set(Math.cos(w)*2.1,-.4+b%2*.9,Math.sin(w)*2.1);const R=new I(new ze(.14,.25,4),_);R.position.y=.42,E.add(R),y.add(E)}return m.add(y),t.add(m,f),t.userData={canopyGroup:m,applesGroup:y,progressRing:f},t}const n=new fe,i=bi("pnw_raspberry_bramble")?Ti("pnw_raspberry_bramble",1.4):null;if(i)return i.group.position.y=-.65,n.add(i.group),t.add(n),t.userData={berriesGroup:n},t;const s=ye("#ff2b7a",{emissive:"#b81150",emissiveIntensity:.44}),o=new I(new be(.42,10,8),s),a=new I(new be(.28,8,6),s);a.position.set(.24,.18,.12);const c=a.clone();c.position.set(-.24,.16,-.1);const l=a.clone();l.position.set(.02,-.16,.24);const h=new I(new ze(.28,.38,4),ye("#38d664"));return h.position.y=.56,h.rotation.x=.22,n.add(o,a,c,l,h),t.add(n),t.userData={berriesGroup:n},t}function iv(r=1){const e=new fe,t=bi("seattle_pedestrian")?Ti("seattle_pedestrian",3):null;if(t)return e.add(t.group),e.userData={mixer:t.mixer},e;const n=["#ffbe2e","#22b8cf","#ff6b6b","#51cf66","#9b5de5","#ff922b"],i=ye(n[r%n.length]),s=ye("#2f3a4a"),o=ye("#f2c29b"),a=ye(n[(r+3)%n.length]),c=new I(new Ft(.14,.62,5,6),s);c.position.set(-.18,.52,0);const l=c.clone();l.position.x=.18;const h=new I(new ze(.48,1.35,9),i);h.position.set(0,1.45,0),h.castShadow=!0;const u=new I(new be(.28,10,8),o);u.position.set(0,2.3,0);const f=new I(new be(.3,8,6,0,Math.PI*2,0,Math.PI*.55),a);f.position.set(0,2.38,-.02);const d=new I(new Oe(.11,.08,.24,8),ye("#ffffff"));d.position.set(.42,1.55,.34);const g=new I(new Oe(.115,.105,.1,8),ye("#96633b"));return g.position.set(.42,1.54,.34),e.add(c,l,h,u,f,d,g),e.userData={legL:c,legR:l},e}function sv(r,e,t){const n=new fe;if(t&&(n.rotation.y=Math.PI/2),r==="L"){const i=new I(new Oe(.68,.78,he*.76,10),e);i.rotation.z=Math.PI/2,i.position.y=.72,i.castShadow=!0;const s=new hi(.66,10),o=ye("#e8cfa0"),a=new I(s,o);a.position.set(he*.382,.72,0),a.rotation.y=Math.PI/2;const c=a.clone();c.position.x=-he*.382,c.rotation.y=-Math.PI/2,n.add(i,a,c)}else if(r==="V"){const i=ye("#2da65b"),s=ye("#ff6996",{emissive:"#a8224f",emissiveIntensity:.2}),o=new Oe(.36,.46,4.6,8),a=new I(o,e);a.position.set(-he*.4,2.3,0);const c=a.clone();c.position.x=he*.4;const l=new I(new Oe(.45,.45,he*.84,8),i);l.rotation.z=Math.PI/2,l.position.y=2.85,l.castShadow=!0,n.add(a,c,l);for(let h=-4;h<=4;h+=2){const u=new I(new be(.38,8,8),s);u.position.set(h,2.35,0),n.add(u)}}else if(r==="B"){const i=new I(new ai(1.65,1),ye("#7a878f"));i.scale.set(1.05,1.15,.95),i.position.y=1.35,i.castShadow=!0;const s=new I(new be(1.3,10,8,0,Math.PI*2,0,Math.PI*.5),ye("#5ec953"));s.position.y=1.85,n.add(i,s)}else if(r==="M"){const i=new I(new Oe(2.3,2.5,.16,16),ye("#6b4423"));i.position.y=.1;const s=new I(new be(.35,8,8),ye("#8c5d32"));s.position.set(-.7,.25,.4);const o=new I(new be(.24,8,8),ye("#8c5d32"));o.position.set(.85,.2,-.5),n.add(i,s,o)}return n}function rv(r,e,t,n){const i=t.cols*he/2-he/2,s=t.rows*he/2-he/2,o=i,a=s,c=e.biomeKey,l=new fe;l.position.set(o,0,a),r.add(l);const h=new Ee({color:"#ffffff",fog:!1,transparent:!0,opacity:.92});for(let x=0;x<12;x++){const m=x/12*Math.PI*2,p=285+x%3*35,y=new fe;y.position.set(Math.cos(m)*p,56+x%3*11,Math.sin(m)*p),y.rotation.y=-m;for(const[v,_,b]of[[0,0,11],[-10,-2,8],[11,-2,8.5]]){const w=new I(new on(b,1),h);w.position.set(v,_,0),y.add(w)}l.add(y)}function u(x,m,p,y,v,_,b=!0){const w=rt(v),E=rt(_);for(let R=0;R<x;R++){const M=R/x*Math.PI*2+R%2*.08,S=m+R%3*18,C=p+R*37%100/100*(y-p),B=C*.72,D=new fe;D.position.set(Math.cos(M)*S,-2,Math.sin(M)*S),D.rotation.y=M;const O=new I(new ze(B,C,7),w);if(O.position.y=C*.5,O.rotation.z=Math.sin(R*1.9)*.07,D.add(O),b){const F=new I(new ze(B*.45,C*.46,7),E);F.position.y=C*.78,F.rotation.z=O.rotation.z,D.add(F)}l.add(D)}}function f(x,m,p){const y=new fe,v=new I(new Je(10,4,24),rt("#ffffff"));v.position.y=2;const _=new I(new Je(10.4,1.4,24.4),rt("#1c8c58"));_.position.y=2.6;const b=new I(new Je(7.2,4.5,16),rt("#f7f2dc"));b.position.y=5.6;const w=new I(new Oe(1.1,1.3,4.5,8),rt("#22a367"));w.position.set(0,9.2,-2),y.add(v,_,b,w),l.add(y),n.push({type:"ferry",mesh:y,orbitRadius:x,angle:m,speed:p})}if(c==="chuckanut"){const x=new I(new jt(130,560,48),new Ee({color:"#249ed6",fog:!1,side:ft}));x.rotation.x=-Math.PI/2,x.position.y=-1.2,l.add(x);for(let m=0;m<8;m++){const p=.6+m*.58,y=235+m%3*35,v=new I(new be(26+m%3*9,10,8),rt("#2c8c4a"));v.scale.set(1.5,.52,1.1),v.position.set(Math.cos(p)*y,1,Math.sin(p)*y),l.add(v)}u(16,290,42,74,"#2d7a47","#67b863",!1),f(215,.4,.08),f(265,3.6,-.06)}else if(c==="sanjuan"){let O=function(F,P,k,U){const z=new fe,Y=rt("#141a21"),te=new Ee({color:"#ffffff",fog:!1}),re=new I(new Ft(3.2,9.5,6,10),Y);re.rotation.x=Math.PI/2;const Se=new I(new ze(1.3,6.8,5),Y);Se.position.set(0,4.4,-.6),Se.rotation.x=-.25;const Z=new I(new Je(7.2,.6,2.8),Y);Z.position.set(0,.2,-6.4);const $=new I(new be(1.15,8,6),te);$.scale.set(.35,.6,1.35),$.position.set(-2.5,1.2,3.2);const J=$.clone();J.position.x=2.5;const j=new I(new be(2.6,8,6),te);j.scale.set(.85,.5,2.2),j.position.set(0,-1.7,.4),z.add(re,Se,Z,$,J,j),l.add(z),n.push({type:"orca",mesh:z,orbitRadius:F,angle:P,speed:k,phase:U})};var d=O;const x=new I(new jt(130,560,48),new Ee({color:"#199ad6",fog:!1,side:ft}));x.rotation.x=-Math.PI/2,x.position.y=-1.2,l.add(x);for(let F=0;F<10;F++){const P=F/10*Math.PI*2+.25,k=225+F%3*38,U=new I(new be(24+F%3*10,10,8),rt(F%2===0?"#2b9454":"#32ad66"));if(U.scale.set(1.55,.48,1.15),U.position.set(Math.cos(P)*k,1,Math.sin(P)*k),l.add(U),F%3===0){const z=new I(new ze(8,28,6),rt("#4a545e"));z.position.set(Math.cos(P)*(k-18),12,Math.sin(P)*(k-18)),l.add(z)}}u(14,345,34,58,"#4f7a8f","#eef7ff",!0);const m=new fe;m.position.set(235,0,-65);const p=rt("#fffdf5"),y=rt("#e63946"),v=new I(new Oe(19,25,10,10),rt("#2e8f52"));v.position.y=4;const _=new I(new Oe(7.2,9.6,20,12),p);_.position.y=18;const b=new I(new Oe(6.3,7.2,12,12),y);b.position.y=34;const w=new I(new Oe(5.5,6.3,14,12),p);w.position.y=47;const E=new I(new Oe(8.2,6,3.2,14),rt("#1d2d3a"));E.position.y=55;const R=new I(new Oe(5,5,7.5,14),new Ee({color:"#ffea70",fog:!1}));R.position.y=60.5;const M=new I(new ze(6.4,8.5,14),y);M.position.y=68;const S=new fe;S.position.y=60.5;const C=new Ee({color:"#fff49e",transparent:!0,opacity:.34,fog:!1,side:ft,depthWrite:!1}),B=new I(new ze(13,62,14,1,!0),C);B.rotation.z=Math.PI/2,B.position.x=31;const D=B.clone();D.rotation.z=-Math.PI/2,D.position.x=-31,S.add(B,D),m.add(v,_,b,w,E,R,M,S),l.add(m),n.push({type:"spinBeacon",mesh:S,speed:1.15}),O(185,-.38,.14,0),O(220,.28,-.11,2.1),O(250,2.6,.12,4.2),f(205,.7,.08),f(270,3.8,-.06)}else if(c==="olympic"){u(18,285,52,92,"#476b85","#f2f9ff",!0),u(14,220,32,48,"#1d5935","#349454",!1);for(let x=0;x<20;x++){const m=x/20*Math.PI*2,p=38+x%4*10,y=new fe;y.position.set(Math.cos(m)*195,0,Math.sin(m)*195);const v=new I(new Oe(2.4,4,p*.65,7),rt("#3d291a"));v.position.y=p*.32;const _=new I(new ze(11,p*.72,8),rt("#1c6b3a"));_.position.y=p*.68,y.add(v,_),l.add(y)}}else if(c==="enchantments"){const x=rt("#7d8791"),m=rt("#f2f8ff"),p=rt("#ffb72b");for(let v=0;v<16;v++){const _=v/16*Math.PI*2,b=265+v%2*28,w=58+v%4*14,E=new fe;E.position.set(Math.cos(_)*b,-2,Math.sin(_)*b),E.rotation.y=_;const R=new I(new ze(28,w,5),x);R.position.y=w*.5,R.rotation.z=(v%2===0?1:-1)*.14;const M=new I(new ze(18,w*.72,5),x);M.position.set(18,w*.36,8);const S=new I(new ze(13,w*.35,5),m);S.position.y=w*.84,S.rotation.z=R.rotation.z,E.add(R,M,S);for(let C=-1;C<=1;C++){const B=new I(new ze(8.5,26,6),p);B.position.set(C*16,13,-24),E.add(B)}l.add(E)}const y=new I(new jt(175,250,36),new Ee({color:"#27d1c6",fog:!1,side:ft}));y.rotation.x=-Math.PI/2,y.position.y=-.8,l.add(y)}else if(c==="seattle"){let m=function(b,w,E=1){const R=new fe;R.position.set(b,0,w),R.scale.setScalar(E);const M=rt("#f7f4ea"),S=rt("#ffaa28",{emissive:"#e07b10",emissiveIntensity:.3}),C=new Ee({color:"#69f0ff",fog:!1}),B=new Ee({color:"#ff3b3b",fog:!1});for(let te=0;te<3;te++){const re=te/3*Math.PI*2,Se=new Qs([new N(Math.cos(re)*16,0,Math.sin(re)*16),new N(Math.cos(re)*4.5,42,Math.sin(re)*4.5),new N(Math.cos(re)*10,62,Math.sin(re)*10)]),Z=new I(new ps(Se,10,1.6,6,!1),M);R.add(Z)}const D=new I(new Oe(2.4,3.2,64,10),rt("#22a39f"));D.position.y=32,R.add(D);const O=new fe;O.position.y=63,O.rotation.z=.04;const F=new I(new Oe(20,9,6,20),M),P=new I(new Oe(18.5,18.5,4.5,20),C);P.position.y=4.2;const k=new I(new ci(21.5,1.2,8,24),S);k.rotation.x=Math.PI/2,k.position.y=4.2;const U=new I(new ze(20,8.5,20),M);U.position.y=9.8;const z=new I(new Oe(.5,1.3,22,8),M);z.position.y=22;const Y=new I(new be(2,8,8),B);Y.position.y=34,O.add(F,P,k,U,z,Y),R.add(O),l.add(R),n.push({type:"spinY",mesh:k,speed:.65})};var g=m;const x=new I(new jt(155,520,48),new Ee({color:"#1b85ba",fog:!1,side:ft}));x.rotation.x=-Math.PI/2,x.position.y=-1.4,l.add(x),f(235,1.2,.07),m(245,-75,1);const p=["#2d7591","#429e9d","#73579c","#de6c50","#3d85c6","#e6a837"];for(let b=0;b<20;b++){const w=b/20*Math.PI*2,E=230+b%3*30,R=18+b%4*4,M=38+b*29%36,S=new fe;S.position.set(Math.cos(w)*E,0,Math.sin(w)*E),S.rotation.y=-w,S.rotation.z=(b%2===0?1:-1)*.045;const C=new I(new Je(R,M,R*.85),rt(p[b%p.length]));C.position.y=M/2;const B=new I(new ze(R*.68,12,4),rt("#ffe082"));B.position.y=M+6,B.rotation.y=Math.PI/4;const D=new I(new Je(R*.72,M*.65,R*.88),new Ee({color:"#fff3a8",fog:!1}));D.position.y=M*.52,S.add(C,B,D),l.add(S)}const y=205,v=new I(new ci(y,1.6,8,64),rt("#dfe6ed"));v.rotation.x=Math.PI/2,v.position.y=26,l.add(v);const _=new fe;for(let b=-1;b<=1;b++){const w=new I(new Je(5.5,4.8,14),rt(b===0?"#ff6f2c":"#26c6da"));w.position.z=b*15;const E=new I(new Je(5.7,1.6,12),new Ee({color:"#fff4a8",fog:!1}));E.position.set(0,.6,b*15),_.add(w,E)}_.position.y=29,l.add(_),n.push({type:"monorail",mesh:_,radius:y,angle:.2,speed:.24})}else if(c==="baker"){const x=rt("#4a5f6e"),m=rt("#ffffff"),p=rt("#cbefff"),y=new fe;y.position.set(240,-4,-120);const v=new I(new Oe(18,128,92,10),x);v.position.y=46;const _=new I(new Oe(20,74,52,10),m);_.position.y=66;const b=new I(new ci(20,3.2,8,16),p);b.rotation.x=Math.PI/2,b.position.y=92,y.add(v,_,b),l.add(y);for(let S=0;S<5;S++){const C=new Ee({color:"#ffffff",transparent:!0,opacity:.78,fog:!1}),B=new I(new on(9.5+S%2*3,1),C);B.position.set(240+(S-2)*3,92,-120+S%2*4),l.add(B),n.push({type:"steam",mesh:B,baseX:240+(S-2)*3,baseY:92,phase:S/5,speed:.22})}const w=new fe;w.position.set(165,-4,-245);const E=new I(new ze(42,92,5),rt("#5a6b78"));E.position.y=46,E.rotation.z=.08;const R=new I(new ze(28,72,5),x);R.position.set(28,36,12),R.rotation.z=-.1;const M=new I(new ze(34,28,6),m);M.position.set(0,62,10),w.add(E,R,M),l.add(w),u(16,290,46,82,"#416375","#eef8ff",!0)}else if(c==="rainier"){const x=rt("#6a8296"),m=rt("#ffffff"),p=rt("#ffded1"),y=new fe;y.position.set(95,-4,-310);const v=new I(new ze(135,96,9),x);v.position.y=48;const _=new I(new ze(78,56,9),m);_.position.y=70;const b=new I(new ze(62,46,9),p);b.position.set(12,74,10);const w=new I(new ze(74,68,7),m);w.position.set(-85,34,24);const E=new I(new ze(70,64,7),m);E.position.set(88,32,20),y.add(v,_,b,w,E),l.add(y),u(16,285,48,82,"#536d82","#eef7ff",!0)}if(e.snowfall){const x=[],m=new ls(.32,0),p=new Ee({color:"#ffffff",transparent:!0,opacity:.85}),y=new fe;r.add(y);for(let v=0;v<180;v++){const _=new I(m,p);_.position.set(Math.random()*t.cols*he,2+Math.random()*44,Math.random()*t.rows*he),y.add(_),x.push({mesh:_,speed:6+Math.random()*6,drift:Math.random()*6})}n.push({type:"snow",flakes:x,maxW:t.cols*he,maxH:t.rows*he})}}function ov(r,e,t){const n=new fe;r.add(n);const i=e.theme,s=t.cols*he,o=t.rows*he;r.background=new Ne(i.skyTop),r.fog=new uc(i.fogColor,i.fogNear+8,i.fogFar+28);const a=Vx(i);a.position.set(s/2-he/2,0,o/2-he/2),n.add(a);const c=jx(i.groundColor,i.trailBorderColor),l=new I(new li(s+280,o+280),new ni({map:c,gradientMap:si()}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,l.position.set(s/2-he/2,0,o/2-he/2),n.add(l);const h=Yx(i.trunkPrimary,i.trunkStripe,3),u=new ni({map:h,gradientMap:si()}),f=Zx(i.trailColor,i.trailBorderColor,e.biomeKey),d=new ni({map:f,gradientMap:si()}),g=Gx(),x=new li(he+.25,he+.25),m=new ni({color:e.biomeKey==="sanjuan"?"#19aad4":"#20c4d4",emissive:"#0c5c6e",emissiveIntensity:.34,transparent:!0,opacity:.88,gradientMap:si()}),p=ye("#bce9ff",{emissive:"#1e6e9c",emissiveIntensity:.22}),y=new Ee({color:"#ffffff"}),v=[],_=[],b=[],w=[],E={},R=[],M=[],S=[];rv(n,e,t,S),qx(n,e,t,S);const C=(D,O)=>new N(O*he,0,D*he),B={};for(const D of t.slopes)B[`${D.r},${D.c}`]=D;for(let D=0;D<t.rows;D++)for(let O=0;O<t.cols;O++){const F=t.grid[D][O],P=C(D,O),k=D*31+O*17+e.id*7;if(F==="~"){const $=new I(x,ye("#12576b"));$.rotation.x=-Math.PI/2,$.position.set(P.x,.04,P.z),n.add($);const J=new I(x,m);J.rotation.x=-Math.PI/2,J.position.set(P.x,.34,P.z),n.add(J),Xx(n,D,O,P,k,t,e,g,ye);const j=ye(e.biomeKey==="sanjuan"?"#5e8c32":"#3ed96d"),ae=new I(new Oe(1.6,1.6,.14,12),j);ae.position.set(P.x+Math.sin(k)*5.2,.44,P.z+Math.cos(k)*5.2),n.add(ae);const le=new I(new jt(1.8,2.3,18),new Ee({color:"#c4f8ff",transparent:!0,opacity:.55,side:ft}));le.rotation.x=-Math.PI/2,le.position.set(P.x-2.4,.42,P.z+2),n.add(le),S.push({type:"ripple",mesh:le,phase:k});continue}if(F==="#"){Wx({worldGroup:n,r:D,c:O,pos:P,seed:k,parsed:t,level:e,theme:i,barkMat:u,geos:g,toonMat:ye,createSeussEvergreen:uh,createSwordFern:dh,createMushroom:nv,animatedProps:S});continue}const U=B[`${D},${O}`],z=new I(x,U?p:d);if(z.rotation.x=-Math.PI/2,z.position.set(P.x,.06,P.z),z.receiveShadow=!0,n.add(z),U){const $=(U.uphillDir+2)%4,J=[Math.PI,Math.PI/2,0,-Math.PI/2],j=new fe;j.position.set(P.x,.14,P.z),j.rotation.y=J[$];for(let ae=-1;ae<=1;ae+=2){const le=new I(new ze(1.7,3.2,3),y);le.rotation.x=Math.PI/2,le.scale.set(1.2,1,.18),le.position.z=ae*4.2,j.add(le)}n.add(j)}const Y=D>0&&t.grid[D-1][O]!=="#"&&t.grid[D-1][O]!=="~",te=D<t.rows-1&&t.grid[D+1][O]!=="#"&&t.grid[D+1][O]!=="~",re=O>0&&t.grid[D][O-1]!=="#"&&t.grid[D][O-1]!=="~",Se=O<t.cols-1&&t.grid[D][O+1]!=="#"&&t.grid[D][O+1]!=="~";if((Y?1:0)+(te?1:0)+(re?1:0)+(Se?1:0)>=3){const $=new I(new jt(3.4,4.3,20),new Ee({color:"#fff3c4",transparent:!0,opacity:.32,side:ft}));$.rotation.x=-Math.PI/2,$.position.set(P.x,.09,P.z),n.add($)}if(k%2===0&&!U){const $=Se||re?[0,-8.8]:[-8.8,0],J=dh(.95);J.position.set(P.x+$[0],.05,P.z+$[1]),n.add(J)}if(F==="T"){let $=7.6,J=7.6;Y?te?re?Se||($=7.8,J=0):($=-7.8,J=0):($=0,J=7.8):($=0,J=-7.8);const j=uh(u,i.canopyColors,k,{isHidingTree:!0,biomeKey:e.biomeKey});j.position.set(P.x+$,0,P.z+J),n.add(j),v.push({r:D,c:O,x:P.x+$,z:P.z+J,trailX:P.x,trailZ:P.z,ring:j.userData.hideRing})}if(["L","V","B","M"].includes(F)){const $=(Se||re)&&!(Y&&te),J=sv(F,u,$);let j=0;F==="B"||F==="M"?(j=(k%3-1)*4.2,$?J.position.set(P.x,0,P.z+j):J.position.set(P.x+j,0,P.z)):J.position.set(P.x,0,P.z),n.add(J),b.push({r:D,c:O,type:F,isHorizontal:$,x:J.position.x,z:J.position.z,hitCooldown:0})}if(F==="U"){const $=jo("blueberry",u),J=(Se||re)&&!(Y&&te),j=(k%2===0?1:-1)*4.4,ae=J?P.x:P.x+j,le=J?P.z+j:P.z;$.position.set(ae,0,le),n.add($),_.push({id:`blueberry_${D}_${O}`,foodType:"blueberry",isHoney:!0,x:ae,z:le,r:D,c:O,collected:!1,mesh:$,baseY:0,phase:k*.5})}else if(F==="A"){const $=jo("apple",u),J=(Se||re)&&!(Y&&te),j=(k%2===0?1:-1)*4.8,ae=J?P.x:P.x+j,le=J?P.z+j:P.z;$.position.set(ae,0,le),n.add($),_.push({id:`apple_${D}_${O}`,foodType:"apple",isHoney:!0,x:ae,z:le,r:D,c:O,collected:!1,mesh:$,baseY:0,phase:k*.4})}else if([".","L","V","B","M","^","v",">","<"].includes(F)){const J=F!=="."?1:e.berryDensity||2,j=(Se||re)&&!(Y&&te),ae=((D*5+O*3)%5-2)*(Ls*.36);for(let le=0;le<J;le++){const Ve=J===1?0:le===0?-3.4:3.4,at=j?P.x+Ve:P.x+ae,Ze=j?P.z+ae:P.z+Ve,gt=jo("raspberry",u);gt.position.set(at,1.35,Ze),n.add(gt),_.push({id:`rasp_${D}_${O}_${le}`,foodType:"raspberry",isHoney:!1,x:at,z:Ze,r:D,c:O,collected:!1,mesh:gt,baseY:1.35,phase:(k+le)*.7})}}if(F==="C"){const $=tv();let J=0;Se?J=Math.PI/2:re?J=-Math.PI/2:Y&&(J=Math.PI),$.group.position.set(P.x,0,P.z),$.group.rotation.y=J,n.add($.group),R.push({r:D,c:O,x:P.x,z:P.z,group:$.group,radarPivot:$.radarPivot,dangerBeacon:$.dangerBeacon,yaw:J}),S.push({type:"jeep",jeep:$})}}if((e.crowdCount||0)>0){const D=[];for(let F=0;F<t.rows;F++)for(let P=0;P<t.cols;P++){const k=t.grid[F][P];k!=="#"&&k!=="~"&&k!=="S"&&D.push({r:F,c:P})}const O=Math.min(e.crowdCount,D.length);for(let F=0;F<O;F++){const P=D[(F*7+3)%D.length],k=iv(F),U=(F%3-1)*4.4;k.position.set(P.c*he+U,0,P.r*he),n.add(k),M.push({id:F,curR:P.r,curC:P.c,nextR:P.r,nextC:P.c,dir:F%4,prog:1,lateral:U,speed:5.5+F%4*1.1,x:P.c*he+U,z:P.r*he,yaw:0,cycle:F*1.3,cooldown:0,mesh:k})}}for(const D of t.babies){const O=C(D.r,D.c),F=hh(D.species,!1);F.position.set(O.x,.15,O.z);const P=new I(new Oe(.18,1.4,7.5,10,1,!0),new Ee({color:"#ff66b2",transparent:!0,opacity:.28,side:ft,depthWrite:!1}));P.position.y=3.8,F.add(P),n.add(F),w.push({id:D.species.id,species:D.species,r:D.r,c:D.c,x:O.x,z:O.z,state:"waiting",mesh:F,beacon:P})}for(const D of Object.keys(t.nests)){const O=t.nests[D],F=C(O.r,O.c),P=new fe;P.position.set(F.x,0,F.z);const k=new I(new ci(2.5,.42,8,20),ye("#a67844"));k.rotation.x=Math.PI/2,k.position.y=.28,P.add(k);const U=new I(new hi(2.4,20),new Ee({color:"#5eff9c",transparent:!0,opacity:.35}));U.rotation.x=-Math.PI/2,U.position.y=.12,P.add(U);const z=new I(new Oe(.4,2.3,12,14,1,!0),new Ee({color:"#4dff9b",transparent:!0,opacity:.22,side:ft,depthWrite:!1}));z.position.y=6,P.add(z);const Y=hh(O.species,!0);Y.position.set(0,.1,-.4),P.add(Y),n.add(P),E[D]={id:D,species:O.species,r:O.r,c:O.c,x:F.x,z:F.z,group:P,parentMesh:Y,pillar:z,reunited:!1}}return{worldGroup:n,hidingTreeSpots:v,collectibles:_,obstacleItems:b,babyEntities:w,nestEntities:E,carEntities:R,pedestrians:M,animatedProps:S}}const St=[{dr:-1,dc:0,fx:0,fz:-1,yaw:Math.PI},{dr:0,dc:1,fx:1,fz:0,yaw:Math.PI/2},{dr:1,dc:0,fx:0,fz:1,yaw:0},{dr:0,dc:-1,fx:-1,fz:0,yaw:-Math.PI/2}];function Qn(r,e,t){let n=(e-r+Math.PI*3)%(Math.PI*2)-Math.PI;return r+n*Math.min(1,t)}class av{constructor(e,t,n,i){this.canvas=e,this.minimap=t,this.audio=n,this.cb=i,this.renderer=new G0({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vh,this.renderer.toneMapping=Mh,this.renderer.toneMappingExposure=1.08,this.scene=new W0,this.camera=new Xt(64,window.innerWidth/window.innerHeight,.4,950),this.running=!1,this.paused=!1,this.rafId=null,this.lastTime=0,this.keys={},this.slideLeftHeld=!1,this.slideRightHeld=!1,this.forwardToggled=!1,this.sprintToggled=!1,this.particles=[],this.footprints=[],this.nextFootprintId=1,this.pedestrians=[],this.slopeMap=new Map,this.bindEvents(),this.handleResize()}bindEvents(){this._onResize=()=>this.handleResize(),this._onKeyDown=e=>this.handleKeyDown(e),this._onKeyUp=e=>this.handleKeyUp(e),window.addEventListener("resize",this._onResize),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp)}handleResize(){const e=this.canvas.parentElement?this.canvas.parentElement.clientWidth:window.innerWidth,t=this.canvas.parentElement?this.canvas.parentElement.clientHeight:window.innerHeight;e<=0||t<=0||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1))}loadLevel(e){for(this.stop(),this.level=e,this.parsed=_h(e),this.henryRig&&this.henryRig.mixer&&(this.henryRig.mixer.stopAllAction(),this.henryRig.mixer=null);this.scene.children.length>0;)this.scene.remove(this.scene.children[0]);this.particles=[],this.footprints=[],this.pedestrians=[],this.nextFootprintId=1,this.forwardToggled=!1,this.sprintToggled=!1,this.slideLeftHeld=!1,this.slideRightHeld=!1,this.slopeMap=new Map;for(const d of this.parsed.slopes||[])this.slopeMap.set(`${d.r},${d.c}`,d);const t=this.parsed.cols*he/2,n=this.parsed.rows*he/2;this.cameraShake=0;const i=new H_(e.theme.sunColor,e.theme.ambientColor,1.08);this.scene.add(i);const s=new Ka(e.theme.sunColor,1.42);s.position.set(t+60,120,n+48),s.target.position.set(t,0,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.bias=-5e-4,s.shadow.normalBias=.04,s.shadow.camera.near=10,s.shadow.camera.far=320;const o=88;s.shadow.camera.left=-o,s.shadow.camera.right=o,s.shadow.camera.top=o,s.shadow.camera.bottom=-o,this.scene.add(s,s.target),this.sunLight=s;const a=e.snowfall?"#a8e4ff":"#ffd8a8",c=new Ka(a,.55);c.position.set(t-75,68,n-85),this.scene.add(c);const l=ov(this.scene,e,this.parsed);this.hidingTreeSpots=l.hidingTreeSpots,this.collectibles=l.collectibles,this.obstacleItems=l.obstacleItems,this.babyEntities=l.babyEntities,this.nestEntities=l.nestEntities,this.carEntities=l.carEntities,this.pedestrians=l.pedestrians||[],this.animatedProps=l.animatedProps;const h=this.findInitialDirection(this.parsed.start.r,this.parsed.start.c),u=this.stepTile(this.parsed.start.r,this.parsed.start.c,h);this.henryRig=Jx(),this.scene.add(this.henryRig.root),this.player={curR:this.parsed.start.r,curC:this.parsed.start.c,nextR:u.r,nextC:u.c,prog:0,dir:h,visualYaw:St[h].yaw,lateralPos:0,lateralVel:0,lateralTilt:0,x:this.parsed.start.c*he,z:this.parsed.start.r*he,y:0,vy:0,curSpeed:0,isMoving:!1,isJumping:!1,isSliding:!1,slideTimer:0,isUphill:!1,isDownhillSliding:!1,wasDownhillSliding:!1,snowSprayTimer:0,isHiding:!1,activeHideSpot:null,nearHideSpot:null,stamina:100,maxStamina:100,windedTimer:0,honeyBoostTimer:0,stumbleTimer:0,mudSlowTimer:0,queuedTurn:0,queuedTurnTimer:0,runCycle:0,stepDist:0,footSide:1,swipeTimer:0,swipeSide:1,forageAction:null,forageCancelCooldown:0,carriedBabies:[]},this.hunters=this.parsed.hunters.map((d,g)=>{const x=this.findInitialDirection(d.r,d.c),m=this.stepTile(d.r,d.c,x),p=ev(e.hunterVisionRange,e.hunterVisionAngle);return p.root.position.set(d.c*he,0,d.r*he),p.root.rotation.y=St[x].yaw,this.scene.add(p.root),{id:g,curR:d.r,curC:d.c,nextR:m.r,nextC:m.c,prog:0,dir:x,yaw:St[x].yaw,x:d.c*he,z:d.r*he,state:"patrol",focusProgress:0,focusBeepCooldown:0,stunTimer:0,escapePath:null,escapeIdx:0,escapeTotalTiles:1,targetCar:null,trackId:null,trackLostTimer:0,visionRange:e.hunterVisionRange,visionAngle:e.hunterVisionAngle,runCycle:g*1.7,rig:p}}),this.stats={elapsed:0,score:0,berriesCollected:0,berriesTotal:this.collectibles.length,babiesReunited:0,babiesTotal:this.babyEntities.length,photosTaken:0,camerasStolen:0,combo:0,comboTimer:0,chasePulseTimer:0,finished:!1};const f=St[h];this.cameraYaw=f.yaw,this.camera.position.set(this.player.x-f.fx*11.5,6.6,this.player.z-f.fz*11.5),this.camera.lookAt(this.player.x+f.fx*10,2.5,this.player.z+f.fz*10),this.paused=!1,this.running=!0,this.lastTime=performance.now(),this.emitHUD(),this.loop(this.lastTime)}stop(){this.running=!1,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null)}setPaused(e){this.paused=e,e||(this.lastTime=performance.now())}isOpaqueWall(e,t){return e<0||e>=this.parsed.rows||t<0||t>=this.parsed.cols?!0:this.parsed.grid[e][t]==="#"}isWalkable(e,t){return this.isOpaqueWall(e,t)?!1:this.parsed.grid[e][t]!=="~"}stepTile(e,t,n){const i=St[n],s=e+i.dr,o=t+i.dc;return this.isWalkable(s,o)?{r:s,c:o}:{r:e,c:t}}findInitialDirection(e,t){for(const n of[1,2,3,0]){const i=St[n];if(this.isWalkable(e+i.dr,t+i.dc))return n}return 1}computeEscapePath(e,t){const n=new Map;for(const h of this.carEntities)n.set(`${h.r},${h.c}`,h);const i=[{r:e,c:t}],s=new Map;s.set(`${e},${t}`,null);let o=null,a=this.carEntities[0];for(;i.length>0;){const h=i.shift(),u=`${h.r},${h.c}`;if(n.has(u)){o=u,a=n.get(u);break}for(const f of St){const d=h.r+f.dr,g=h.c+f.dc,x=`${d},${g}`;this.isWalkable(d,g)&&!s.has(x)&&(s.set(x,h),i.push({r:d,c:g}))}}if(!o)return{path:[{r:e,c:t}],targetCar:a};const c=[];let l={r:a.r,c:a.c};for(;l;)c.push(l),l=s.get(`${l.r},${l.c}`);return c.reverse(),{path:c,targetCar:a}}cancelForage(e=!1){const t=this.player;if(!t.forageAction)return;const n=t.forageAction;n.type==="apple"&&(n.item.mesh.userData.canopyGroup&&(n.item.mesh.userData.canopyGroup.rotation.z=0),n.startX!==void 0&&(t.x=Te.lerp(t.x,n.startX,.7),t.z=Te.lerp(t.z,n.startZ,.7)),t.y>.25&&(t.isJumping=!0,t.vy=e?9:-4)),t.forageAction=null,t.forageCancelCooldown=.85}handleKeyDown(e){if(!this.running)return;const t=e.code;if((t==="Escape"||t==="KeyP")&&!e.repeat){e.preventDefault(),this.cb.onTogglePause&&this.cb.onTogglePause();return}if(t==="KeyM"&&!e.repeat){e.preventDefault(),this.cb.onToggleMapSize&&this.cb.onToggleMapSize();return}if(this.paused||this.stats.finished)return;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t)&&e.preventDefault(),this.keys[t]=!0;const n=this.player;if(this.audio.ensureContext(),n.forageAction&&(t==="Space"||t==="ShiftLeft"||t==="ShiftRight")){this.cancelForage(t==="Space"),t==="Space"&&this.triggerJump();return}if(t==="KeyF"||t==="KeyC"){n.forageAction&&this.cancelForage(!1),this.triggerHideToggle();return}n.isHiding&&["KeyW","ArrowUp","Space","KeyQ","KeyE","KeyX","Tab"].includes(t)&&this.exitHide(),t==="Space"?this.triggerJump():t==="KeyS"||t==="ArrowDown"?this.triggerSlide():t==="KeyQ"?this.triggerTurn(-1):t==="KeyE"?this.triggerTurn(1):(t==="KeyX"||t==="Tab")&&this.triggerTurnAround()}handleKeyUp(e){this.keys[e.code]=!1}triggerJump(){const e=this.player;e.forageAction&&this.cancelForage(!0),e.isHiding&&this.exitHide(),e.isJumping||(e.isJumping=!0,e.isSliding=!1,e.vy=18.8,this.audio.playJump(),this.spawnBurst(e.x,.4,e.z,"#e8d49c",8))}triggerSlide(){const e=this.player;e.forageAction||(e.isHiding&&this.exitHide(),e.isJumping&&(e.vy=-26),e.isSliding=!0,e.slideTimer=.72,this.audio.playSlide())}triggerTurn(e){const t=this.player;if(t.forageAction)return;t.isHiding&&this.exitHide();const n=(t.dir+e+4)%4,i=St[n];if(t.prog<.34&&this.isWalkable(t.curR+i.dr,t.curC+i.dc)){t.dir=n,t.nextR=t.curR+i.dr,t.nextC=t.curC+i.dc,t.prog=Math.min(.15,t.prog),t.queuedTurn=0,t.queuedTurnTimer=0,this.audio.playTurn();return}if(t.prog>.66&&this.isWalkable(t.nextR+i.dr,t.nextC+i.dc)){t.curR=t.nextR,t.curC=t.nextC,t.dir=n,t.nextR=t.curR+i.dr,t.nextC=t.curC+i.dc,t.prog=.05,t.queuedTurn=0,t.queuedTurnTimer=0,this.audio.playTurn();return}t.queuedTurn=e,t.queuedTurnTimer=4,this.audio.playClick()}triggerTurnAround(){const e=this.player;if(e.forageAction||e.isDownhillSliding){e.isDownhillSliding&&this.cb.onToast&&this.cb.onToast("🏂 Sliding downhill fast — can’t turn back yet!","warn");return}e.isHiding&&this.exitHide();const t=e.curR,n=e.curC;e.curR=e.nextR,e.curC=e.nextC,e.nextR=t,e.nextC=n,e.prog=Math.max(.02,1-e.prog),e.dir=(e.dir+2)%4,e.lateralPos=-e.lateralPos,e.lateralVel=-e.lateralVel,e.queuedTurn=0,this.audio.playTurnAround(),this.spawnBurst(e.x,.5,e.z,"#f7d894",10)}triggerHideToggle(){const e=this.player;if(e.isHiding){this.exitHide();return}e.nearHideSpot?(e.isHiding=!0,e.activeHideSpot=e.nearHideSpot,e.isSliding=!1,this.forwardToggled=!1,this.audio.playHide(!0),this.spawnBurst(e.activeHideSpot.x,1.5,e.activeHideSpot.z,"#4effb8",10),this.cb.onToast&&this.cb.onToast("🌲 Hidden behind tree! Hunters lose your trail & Stamina recharges fast!","safe")):this.cb.onToast&&this.cb.onToast("Step next to a glowing green Hiding Tree to hide!","info")}exitHide(){const e=this.player;e.isHiding&&(e.isHiding=!1,e.activeHideSpot=null,this.audio.playHide(!1))}loop(e){if(!this.running)return;this.rafId=requestAnimationFrame(n=>this.loop(n));const t=Math.min(.05,(e-this.lastTime)/1e3);this.lastTime=e,!this.paused&&!this.stats.finished&&this.update(t),this.renderer.render(this.scene,this.camera),this.minimap&&this.minimap.render({parsed:this.parsed,collectibles:this.collectibles,hidingTreeSpots:this.hidingTreeSpots,babyEntities:this.babyEntities,nestEntities:this.nestEntities,carEntities:this.carEntities,hunters:this.hunters,pedestrians:this.pedestrians,player:this.player,footprints:this.footprints},t)}update(e){this.stats.elapsed+=e,this.stats.comboTimer>0&&(this.stats.comboTimer-=e,this.stats.comboTimer<=0&&(this.stats.combo=0)),this.updatePlayer(e),this.updateFootprints(e),this.updateCollectiblesAndRescues(e),this.updateObstacles(e),this.updatePedestrians(e),this.updateHunters(e),this.updateParticles(e),this.updateProps(e),this.updateCamera(e),this.emitHUD()}updateFootprints(e){for(let t=this.footprints.length-1;t>=0;t--){const n=this.footprints[t];if(n.age+=e,n.age>=n.maxAge)this.scene.remove(n.mesh),this.footprints.splice(t,1);else{const i=Math.max(0,1-n.age/n.maxAge);n.mesh.userData.mat.opacity=.78*i,n.mesh.userData.rimMat.opacity=.52*i}}}updatePlayer(e){const t=this.player,n=this.level;t.windedTimer>0&&(t.windedTimer=Math.max(0,t.windedTimer-e)),t.honeyBoostTimer>0&&(t.honeyBoostTimer=Math.max(0,t.honeyBoostTimer-e)),t.stumbleTimer>0&&(t.stumbleTimer=Math.max(0,t.stumbleTimer-e)),t.mudSlowTimer>0&&(t.mudSlowTimer=Math.max(0,t.mudSlowTimer-e)),t.swipeTimer>0&&(t.swipeTimer=Math.max(0,t.swipeTimer-e)),t.forageCancelCooldown>0&&(t.forageCancelCooldown=Math.max(0,t.forageCancelCooldown-e)),t.queuedTurnTimer>0&&(t.queuedTurnTimer-=e,t.queuedTurnTimer<=0&&(t.queuedTurn=0)),t.nearHideSpot=null;let i=he*.62;for(const g of this.hidingTreeSpots){const x=Math.hypot(t.x-g.trailX,t.z-g.trailZ);x<i&&(i=x,t.nearHideSpot=g)}if(t.forageAction){const g=t.forageAction;g.timer+=e,t.curSpeed=0,t.isMoving=!1,t.isUphill=!1,t.isDownhillSliding=!1,t.lateralVel=Te.lerp(t.lateralVel,0,16*e),t.lateralTilt=Te.lerp(t.lateralTilt,0,14*e);const x=Math.atan2(g.item.x-t.x,g.item.z-t.z);if(t.visualYaw=Qn(t.visualYaw,x,14*e),g.type==="blueberry")g.timer>=g.nextFxAt&&(g.nextFxAt+=.25,this.audio.playBlueberryPluck(g.fxStep++),this.spawnBurst(g.item.x,1.8,g.item.z,"#4d88ff",6)),g.timer>=g.duration&&this.completeForage(g);else if(g.type==="apple"){const m=Math.min(1,g.timer/g.duration),p=g.trunkX-g.startX,y=g.trunkZ-g.startZ,v=Math.max(.01,Math.hypot(p,y)),_=g.trunkX-p/v*1.45,b=g.trunkZ-y/v*1.45;if(m<=.6){const w=m/.6;t.x=Te.lerp(g.startX,_,Math.min(1,w*2.2)),t.z=Te.lerp(g.startZ,b,Math.min(1,w*2.2)),t.y=w*5.2,g.timer>=g.nextFxAt&&(g.nextFxAt+=.22,this.audio.playAppleClimbStep(),this.spawnBurst(_,t.y+1,b,"#78c850",4))}else if(m<=.85)t.x=_,t.z=b,t.y=5.2,g.item.mesh.userData.canopyGroup&&(g.item.mesh.userData.canopyGroup.rotation.z=Math.sin(g.timer*34)*.14),g.timer>=g.nextFxAt&&(g.nextFxAt+=.14,this.spawnBurst(g.trunkX,7.2,g.trunkZ,"#ff3844",6));else{g.item.mesh.userData.canopyGroup&&(g.item.mesh.userData.canopyGroup.rotation.z=0);const w=(m-.85)/.15;t.x=Te.lerp(_,g.startX,w),t.z=Te.lerp(b,g.startZ,w),t.y=(1-w)*5.2}g.timer>=g.duration&&(t.x=g.startX,t.z=g.startZ,t.y=0,this.completeForage(g))}this.henryRig.root.position.set(t.x,t.y,t.z),this.henryRig.root.rotation.y=t.visualYaw,this.henryRig.shadowDisc.position.y=-t.y+.06,this.henryRig.shadowDisc.scale.setScalar(Math.max(.45,1-t.y*.09)),lh(this.henryRig,e,{isMoving:!1,isSprinting:!1,isJumping:!1,isSliding:!1,isDownhillSliding:!1,isUphill:!1,isHiding:!1,stumbleTimer:0,runCycle:t.runCycle,lateralTilt:0,swipeTimer:t.swipeTimer,swipeSide:t.swipeSide,forageAction:t.forageAction});return}const s=Math.round(t.z/he),o=Math.round(t.x/he),a=this.slopeMap.get(`${s},${o}`);t.isUphill=!1,t.isDownhillSliding=!1,a&&!t.isHiding&&(t.dir===a.uphillDir?t.isUphill=!0:t.dir===(a.uphillDir+2)%4&&(t.isDownhillSliding=!0)),t.isDownhillSliding&&!t.wasDownhillSliding&&(this.audio.playSnowSlideWhoosh(),this.cb.onToast&&this.cb.onToast("🏂 Steep Downhill Snow Slide! Steer [A/D] & Jump [Space]!","info")),t.wasDownhillSliding=t.isDownhillSliding;const c=(!!(this.keys.KeyW||this.keys.ArrowUp||this.forwardToggled)||t.isDownhillSliding)&&!t.isHiding,h=!!(this.keys.ShiftLeft||this.keys.ShiftRight||this.sprintToggled)&&c&&!t.isDownhillSliding&&t.windedTimer<=0&&t.stamina>1;t.isMoving=c;const u=!!(this.keys.KeyA||this.keys.ArrowLeft||this.slideLeftHeld),d=(!!(this.keys.KeyD||this.keys.ArrowRight||this.slideRightHeld)?1:0)-(u?1:0);if(t.isHiding){if(t.curSpeed=0,t.lateralVel=0,t.lateralTilt=Te.lerp(t.lateralTilt,0,12*e),t.stamina=Math.min(t.maxStamina,t.stamina+28*e),t.runCycle+=e*3,t.activeHideSpot){const g=t.activeHideSpot.x+(t.activeHideSpot.x-t.activeHideSpot.trailX)*.22,x=t.activeHideSpot.z+(t.activeHideSpot.z-t.activeHideSpot.trailZ)*.22;t.x=Te.lerp(t.x,g,10*e),t.z=Te.lerp(t.z,x,10*e)}t.y=Te.lerp(t.y,0,12*e)}else{const g=d*20.5;if(t.lateralVel=Te.lerp(t.lateralVel,g,(d!==0?18:22)*e),t.lateralPos=Te.clamp(t.lateralPos+t.lateralVel*e,-Ls,Ls),(t.lateralPos<=-Ls&&t.lateralVel<0||t.lateralPos>=Ls&&t.lateralVel>0)&&(t.lateralVel=0),t.lateralTilt=Te.lerp(t.lateralTilt,-(t.lateralVel/20.5)*.16,14*e),h){const w=t.isUphill?28:22;t.stamina=Math.max(0,t.stamina-w*e),t.stamina<=.5&&(t.windedTimer=1.7,this.sprintToggled=!1,this.cb.onToast&&this.cb.onToast("😮‍💨 Winded! Grab Berries, Blueberries or climb an Apple Tree!","warn"))}else t.stamina=Math.min(t.maxStamina,t.stamina+(c?5.5:15)*e);let x=0;c&&(t.isDownhillSliding?x=Math.max(n.sprintSpeed*1.08,n.baseSpeed*1.62):(x=h?n.sprintSpeed:n.baseSpeed,t.isUphill&&(x*=.54)),t.honeyBoostTimer>0&&(x*=1.18),t.stumbleTimer>0&&(x*=.42),t.mudSlowTimer>0&&(x*=.52)),t.curSpeed=Te.lerp(t.curSpeed,x,(c?11:14)*e),t.curSpeed<.25&&!c&&(t.curSpeed=0);const m=t.curSpeed*e;if(t.prog+=m/he,t.isDownhillSliding&&!t.isJumping&&(t.snowSprayTimer-=e,t.snowSprayTimer<=0&&(t.snowSprayTimer=.09,this.spawnBurst(t.x,.35,t.z,"#d9f6ff",5))),t.curSpeed>2&&!t.isJumping&&!t.isSliding&&!t.isDownhillSliding){t.stepDist+=m;const w=h?7.6:6.4;if(t.stepDist>=w){t.stepDist-=w,t.footSide=-t.footSide;const E=St[t.dir],R=t.x+-E.fz*(t.footSide*.95),M=t.z+E.fx*(t.footSide*.95);this.addFootprintAt(R,M,t.visualYaw+t.footSide*.12),this.audio.playFootstep(h),this.spawnBurst(R,.3,M,h?"#f5b867":"#bfa065",h?6:4)}}if(t.prog>=1){t.curR=t.nextR,t.curC=t.nextC,t.prog-=1;let w=t.dir,E=!1;if(t.queuedTurn!==0){const M=(t.dir+t.queuedTurn+4)%4,S=St[M];this.isWalkable(t.curR+S.dr,t.curC+S.dc)&&(w=M,t.queuedTurn=0,t.queuedTurnTimer=0,E=!0)}if(!E){const M=St[t.dir];if(!this.isWalkable(t.curR+M.dr,t.curC+M.dc)){const S=(t.dir+3)%4,C=(t.dir+1)%4,B=this.isWalkable(t.curR+St[S].dr,t.curC+St[S].dc),D=this.isWalkable(t.curR+St[C].dr,t.curC+St[C].dc);B&&!D?(w=S,E=!0):D&&!B?(w=C,E=!0):B&&D?(w=t.lateralPos>0?C:S,E=!0):(w=(t.dir+2)%4,t.lateralPos=-t.lateralPos,t.lateralVel=-t.lateralVel,E=!0)}}E&&(t.dir=w,this.audio.playTurn());const R=this.stepTile(t.curR,t.curC,t.dir);t.nextR=R.r,t.nextC=R.c}const p=St[t.dir],y=(t.curC+(t.nextC-t.curC)*t.prog)*he,v=(t.curR+(t.nextR-t.curR)*t.prog)*he,_=-p.fz,b=p.fx;t.x=y+_*t.lateralPos,t.z=v+b*t.lateralPos,t.isJumping&&(t.y+=t.vy*e,t.vy-=42*e,t.y<=0&&(t.y=0,t.vy=0,t.isJumping=!1,this.audio.playFootstep(!0),this.spawnBurst(t.x,.3,t.z,"#d9b574",8))),t.isSliding&&(t.slideTimer-=e,t.slideTimer<=0&&(t.isSliding=!1)),t.curSpeed>1?t.runCycle+=e*(t.curSpeed*.44):t.runCycle+=e*2.2}t.visualYaw=Qn(t.visualYaw,St[t.dir].yaw,14*e),this.henryRig.root.position.set(t.x,t.y,t.z),this.henryRig.root.rotation.y=t.visualYaw,this.henryRig.shadowDisc.position.y=-t.y+.06,this.henryRig.shadowDisc.scale.setScalar(Math.max(.45,1-t.y*.1)),lh(this.henryRig,e,{isMoving:t.curSpeed>1.2||Math.abs(t.lateralVel)>2.5,isSprinting:h,isJumping:t.isJumping,isSliding:t.isSliding,isDownhillSliding:t.isDownhillSliding,isUphill:t.isUphill,isHiding:t.isHiding,stumbleTimer:t.stumbleTimer,runCycle:t.runCycle,lateralTilt:t.lateralTilt,swipeTimer:t.swipeTimer,swipeSide:t.swipeSide,forageAction:null})}addFootprintAt(e,t,n=0){const i=Qx(this.player.footSide||1);if(i.position.set(e,.08,t),i.rotation.y=n,this.scene.add(i),this.footprints.push({id:this.nextFootprintId++,x:e,z:t,age:0,maxAge:22,mesh:i}),this.footprints.length>75){const s=this.footprints.shift();this.scene.remove(s.mesh)}return this.footprints[this.footprints.length-1]}completeForage(e){const t=this.player,n=e.item;n.collected=!0,e.type==="blueberry"?(n.mesh.userData.berriesGroup&&(n.mesh.userData.berriesGroup.visible=!1),n.mesh.userData.progressRing&&(n.mesh.userData.progressRing.visible=!1),t.stamina=Math.min(t.maxStamina,t.stamina+16),this.stats.score+=75,this.audio.playBlueberryPluck(3),this.spawnBurst(n.x,1.8,n.z,"#5c9bff",16),this.cb.onToast&&this.cb.onToast("🫐 Picked Evergreen Blueberries! +16 Stamina!","good")):e.type==="apple"&&(n.mesh.userData.applesGroup&&(n.mesh.userData.applesGroup.visible=!1),n.mesh.userData.progressRing&&(n.mesh.userData.progressRing.visible=!1),t.stamina=Math.min(t.maxStamina,t.stamina+45),t.honeyBoostTimer=3.2,t.windedTimer=0,this.stats.score+=150,this.audio.playAppleCrunch(),this.spawnBurst(n.x,6.2,n.z,"#ff4757",22),this.cb.onToast&&this.cb.onToast("🍎 Climbed & picked Washington Apples! +45 Stamina & Speed Boost!","good")),this.stats.berriesCollected+=1,this.stats.combo+=1,this.stats.comboTimer=2.5,t.forageAction=null,this.checkWinCondition()}updateCollectiblesAndRescues(e){const t=this.player,n=this.stats.elapsed,i=St[t.dir],s=-i.fz,o=i.fx;for(const a of this.collectibles)if(!a.collected){if(a.foodType==="raspberry"){if(a.mesh.rotation.y+=1.8*e,a.mesh.position.y=a.baseY+Math.sin(n*3.4+a.phase)*.24,Math.hypot(t.x-a.x,t.z-a.z)<3.6&&t.y<3.9){a.collected=!0,a.mesh.visible=!1,this.stats.berriesCollected+=1,this.stats.combo+=1,this.stats.comboTimer=2.5;const c=(a.x-t.x)*s+(a.z-t.z)*o;t.swipeTimer=.36,t.swipeSide=c>=0?1:-1,t.stamina=Math.min(t.maxStamina,t.stamina+4),this.stats.score+=25,this.audio.playRaspberrySwipe(this.stats.combo),this.spawnBurst(a.x,1.3,a.z,"#ff3b7f",8),this.checkWinCondition()}}else if(a.foodType==="blueberry"||a.foodType==="apple"){if(a.mesh.userData.progressRing){const l=.94+Math.sin(n*4.5+a.phase)*.08;a.mesh.userData.progressRing.scale.setScalar(l)}const c=a.foodType==="apple"?4.9:4.4;!t.forageAction&&!t.isHiding&&!t.isDownhillSliding&&t.forageCancelCooldown<=0&&t.y<2.2&&Math.hypot(t.x-a.x,t.z-a.z)<c&&(t.forageAction={type:a.foodType,item:a,timer:0,duration:a.foodType==="apple"?1.6:.85,nextFxAt:.14,fxStep:0,startX:t.x,startZ:t.z,trunkX:a.x,trunkZ:a.z},t.isSliding=!1)}}for(const a of this.babyEntities){const c=a.id.charCodeAt(0);if(a.mesh.userData&&a.mesh.userData.wingL&&(a.mesh.userData.wingL.rotation.y=Math.sin(n*14+c)*.68,a.mesh.userData.wingR.rotation.y=-Math.sin(n*14+c)*.68),a.state==="waiting"&&(a.mesh.position.y=.18+Math.abs(Math.sin(n*4.5+c))*.55,a.mesh.rotation.y=Math.sin(n*2+c)*.6,Math.hypot(t.x-a.x,t.z-a.z)<4.4)){a.state="carried",a.beacon.visible=!1,this.henryRig.carryAnchor.add(a.mesh);const l=t.carriedBabies.length;a.mesh.position.set(l*.65-(l>0?.3:0),l*.2,0),a.mesh.scale.setScalar(.66),t.carriedBabies.push(a),this.audio.playBabyPickup(),this.spawnBurst(t.x,2.2,t.z,"#ff85c0",14),this.cb.onToast&&this.cb.onToast(`${a.species.emoji} Rescued ${a.species.name} (${a.species.status})! Run to its green Nest!`,"good")}}for(const a of Object.keys(this.nestEntities)){const c=this.nestEntities[a];if(c.parentMesh.userData&&c.parentMesh.userData.wingL&&(c.parentMesh.userData.wingL.rotation.y=Math.sin(n*12)*.6,c.parentMesh.userData.wingR.rotation.y=-Math.sin(n*12)*.6),c.parentMesh.position.y=.1+Math.abs(Math.sin(n*3.2))*.25,c.pillar.rotation.y+=e*.8,!c.reunited){const l=t.carriedBabies.findIndex(h=>h.id===a);if(l!==-1&&Math.hypot(t.x-c.x,t.z-c.z)<5.6){const h=t.carriedBabies.splice(l,1)[0];h.state="reunited",c.reunited=!0,c.pillar.visible=!1,c.group.add(h.mesh),h.mesh.scale.setScalar(.85),h.mesh.position.set(1.1,.15,.45),h.mesh.rotation.y=-.4,this.stats.babiesReunited+=1,this.stats.score+=300,t.stamina=t.maxStamina,t.windedTimer=0,this.audio.playBabyReunion(),this.spawnBurst(c.x,1.8,c.z,"#4dff9b",22),this.cb.onToast&&this.cb.onToast(`💚 ${h.species.name} reunited with Parent! Full Stamina restored!`,"good"),this.checkWinCondition()}}}}updateObstacles(e){const t=this.player;if(!(t.isHiding||t.forageAction||t.curSpeed<1))for(const n of this.obstacleItems){if(n.hitCooldown>0){n.hitCooldown-=e;continue}const i=Math.abs(t.x-n.x),s=Math.abs(t.z-n.z);let o=!1;if(n.type==="L"?(n.isHorizontal?i<1.8&&s<he*.44:s<1.8&&i<he*.44)&&t.y<1.1&&(o=!0):n.type==="V"?(n.isHorizontal?i<1.8&&s<he*.44:s<1.8&&i<he*.44)&&!t.isSliding&&(o=!0):n.type==="B"?Math.hypot(i,s)<2.6&&t.y<2&&(o=!0):n.type==="M"&&Math.hypot(i,s)<3&&t.y<.6&&(n.hitCooldown=1.6,t.mudSlowTimer=1.45,t.stamina=Math.max(0,t.stamina-10),this.audio.playStumble(),this.spawnBurst(t.x,.4,t.z,"#7a4f2a",10),this.cb.onToast&&this.cb.onToast("💦 Skunk-Cabbage Mud! Jump [Space] or glide [A/D]!","warn")),o){n.hitCooldown=1.4,t.stumbleTimer=.68,t.stamina=Math.max(0,t.stamina-16),this.audio.playStumble(),this.spawnBurst(t.x,1.4,t.z,"#ff9c42",12);const a=n.type==="L"?"Jump [Space] over nurse logs!":n.type==="V"?"Slide [S] under Vine Maple arches!":"Glide [A/D] around boulders!";this.cb.onToast&&this.cb.onToast(`💥 Oof! ${a}`,"warn")}}}updatePedestrians(e){if(!this.pedestrians||this.pedestrians.length===0)return;const t=this.player;for(const n of this.pedestrians){if(n.cooldown>0&&(n.cooldown-=e),n.prog+=n.speed/he*e,n.prog>=1){n.curR=n.nextR,n.curC=n.nextC,n.prog=0;const a=[],c=(n.dir+2)%4;for(let h=0;h<4;h++)h!==c&&this.isWalkable(n.curR+St[h].dr,n.curC+St[h].dc)&&a.push(h);a.length===0?n.dir=c:(!a.includes(n.dir)||Math.random()<.4)&&(n.dir=a[Math.floor(Math.random()*a.length)]);const l=this.stepTile(n.curR,n.curC,n.dir);n.nextR=l.r,n.nextC=l.c}const i=St[n.dir],s=(n.curC+(n.nextC-n.curC)*n.prog)*he,o=(n.curR+(n.nextR-n.curR)*n.prog)*he;if(n.x=s+-i.fz*n.lateral,n.z=o+i.fx*n.lateral,n.yaw=Qn(n.yaw,i.yaw,9*e),n.cycle+=e*9.5,n.mesh.position.set(n.x,n.mesh.userData.mixer?0:Math.abs(Math.sin(n.cycle))*.14,n.z),n.mesh.rotation.y=n.yaw,n.mesh.userData.mixer?n.mesh.userData.mixer.update(e):n.mesh.userData.legL&&(n.mesh.userData.legL.rotation.x=Math.sin(n.cycle)*.7,n.mesh.userData.legR.rotation.x=-Math.sin(n.cycle)*.7),!t.isHiding&&!t.isJumping&&n.cooldown<=0&&Math.hypot(t.x-n.x,t.z-n.z)<2.6){n.cooldown=3.5,t.stumbleTimer=Math.max(t.stumbleTimer,.25),this.audio.playCrowdGasp(),this.spawnBurst(n.x,2.2,n.z,"#ffe14d",8);const a=this.level.biomeKey==="sanjuan"?'⛴️ "BIGFOOT ON THE ISLAND!" Sightseer gasped & drew nearby Hunters!':'☕ "THAT’S BIGFOOT!" Pedestrian gasped & drew nearby Hunters!';this.cb.onToast&&this.cb.onToast(a,"warn");const c=this.addFootprintAt(t.x,t.z,t.visualYaw);for(const l of this.hunters)l.state==="patrol"&&Math.hypot(l.x-t.x,l.z-t.z)<82&&(l.state="tracking",l.trackId=c.id,l.trackLostTimer=0)}}}hasLineOfSight(e,t,n,i){const s=Math.hypot(n-e,i-t),o=Math.max(2,Math.ceil(s/(he*.25)));for(let a=1;a<o;a++){const c=a/o,l=Math.round((e+(n-e)*c)/he),h=Math.round((t+(i-t)*c)/he);if(this.isOpaqueWall(h,l))return!1}return!0}updateHunters(e){const t=this.player,n=this.level;let i=!1;for(const s of this.hunters){if(s.state==="stunned"){s.stunTimer-=e,s.rig.stunGroup.visible=!0,s.rig.stunGroup.rotation.y+=e*4.5,s.rig.visionCone.visible=!1,s.rig.cameraGlow.visible=!1,s.rig.alertBeacon.visible=!1,s.rig.body.rotation.z=Math.sin(this.stats.elapsed*8)*.14,s.stunTimer<=0&&(s.state="patrol",s.rig.stunGroup.visible=!1,s.rig.body.rotation.z=0,s.rig.visionCone.visible=!0);continue}if(s.state==="fleeing"){i=!0,s.rig.visionCone.visible=!1,s.rig.cameraGlow.visible=!0,s.rig.cameraGlow.rotation.z+=e*6,s.rig.alertBeacon.visible=!0,s.rig.alertBeacon.material.color.set("#ff3b3b"),s.rig.alertBeacon.position.y=4.2+Math.sin(this.stats.elapsed*12)*.28,s.rig.armsPivot.rotation.x=Te.lerp(s.rig.armsPivot.rotation.x,-1.65,10*e);const a=n.hunterFleeSpeed;if(s.escapePath&&s.escapeIdx<s.escapePath.length){const c=s.escapePath[s.escapeIdx],l=c.c*he,h=c.r*he,u=l-s.x,f=h-s.z,d=Math.hypot(u,f);d<a*e+.5?(s.x=l,s.z=h,s.curR=c.r,s.curC=c.c,s.escapeIdx+=1):(s.x+=u/d*a*e,s.z+=f/d*a*e,s.yaw=Qn(s.yaw,Math.atan2(u,f),14*e))}if(s.runCycle+=e*18,s.rig.legL.rotation.x=Math.sin(s.runCycle)*1.1,s.rig.legR.rotation.x=-Math.sin(s.runCycle)*1.1,s.rig.root.position.set(s.x,Math.abs(Math.sin(s.runCycle))*.25,s.z),s.rig.root.rotation.y=s.yaw,!t.isHiding&&Math.hypot(t.x-s.x,t.z-s.z)<5.6){s.state="stunned",s.stunTimer=6.5,s.focusProgress=0,s.escapePath=null,s.trackId=null,s.rig.armsPivot.rotation.x=0,s.nextR=s.curR,s.nextC=s.curC,s.prog=1,this.stats.camerasStolen+=1,this.stats.score+=500,t.stamina=Math.min(t.maxStamina,t.stamina+35),this.cameraShake=Math.max(this.cameraShake,.32),this.audio.playCameraSteal(),this.spawnBurst(s.x,2.2,s.z,"#ffe14d",26),this.cb.onCameraStolen&&this.cb.onCameraStolen();continue}if(s.targetCar&&Math.hypot(s.x-s.targetCar.x,s.z-s.targetCar.z)<5.4){this.triggerGameOver(s.targetCar);return}continue}s.rig.armsPivot.rotation.x=Te.lerp(s.rig.armsPivot.rotation.x,0,10*e),s.rig.cameraGlow.visible=!1,s.rig.visionCone.visible=!0;let o=!1;if(!t.isHiding){const a=t.x-s.x,c=t.z-s.z,l=Math.hypot(a,c);if(l<s.visionRange){const h=Math.atan2(a,c);(Math.abs((h-s.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)<=s.visionAngle||l<5.8)&&this.hasLineOfSight(s.x,s.z,t.x,t.z)&&(o=!0)}}if(o){if(s.state="focusing",s.trackId=null,s.yaw=Qn(s.yaw,Math.atan2(t.x-s.x,t.z-s.z),9*e),s.focusProgress=Math.min(1,s.focusProgress+n.hunterFocusRate*e),s.rig.visionMat.color.set("#ff3b3b"),s.rig.visionMat.opacity=.34+Math.sin(this.stats.elapsed*18)*.1,s.rig.alertBeacon.visible=!0,s.rig.alertBeacon.material.color.set("#ff3b3b"),s.focusBeepCooldown-=e,s.focusBeepCooldown<=0&&(this.audio.playFocusBeep(s.focusProgress),s.focusBeepCooldown=Math.max(.11,.34-s.focusProgress*.22)),s.focusProgress>=1){s.state="fleeing",s.focusProgress=0;const a=Math.round(s.z/he),c=Math.round(s.x/he),{path:l,targetCar:h}=this.computeEscapePath(a,c);s.escapePath=l,s.escapeIdx=Math.min(1,l.length-1),s.escapeTotalTiles=Math.max(1,l.length-1),s.targetCar=h,this.stats.photosTaken+=1,this.cameraShake=Math.max(this.cameraShake,.35),this.audio.playCameraSnap(),this.spawnBurst(s.x,2.5,s.z,"#ffffff",20),this.cb.onPhotoSnapped&&this.cb.onPhotoSnapped()}}else{if(s.focusProgress=Math.max(0,s.focusProgress-1.1*e),s.state!=="tracking"){let a=null,c=11.5;for(const l of this.footprints){if(l.age>17)continue;const h=Math.hypot(l.x-s.x,l.z-s.z);h<c&&this.hasLineOfSight(s.x,s.z,l.x,l.z)&&(c=h,a=l)}a&&(s.state="tracking",s.trackId=a.id,s.trackLostTimer=0,this.audio.playTrackAlert(),this.cb.onToast&&this.cb.onToast("👣 A Hunter spotted your Bigfoot tracks and is following them!","warn"))}if(s.state==="tracking"){s.rig.visionMat.color.set("#ff9f1c"),s.rig.visionMat.opacity=.3,s.rig.alertBeacon.visible=!0,s.rig.alertBeacon.material.color.set("#ff9f1c");let a=this.footprints.find(c=>c.id>s.trackId&&Math.hypot(c.x-s.x,c.z-s.z)<he*1.5&&this.hasLineOfSight(s.x,s.z,c.x,c.z));if(a||(a=this.footprints.find(c=>c.id===s.trackId)),a){const c=a.x-s.x,l=a.z-s.z,h=Math.hypot(c,l);if(h<2.4)s.trackId=a.id,this.footprints.find(f=>f.id>s.trackId&&Math.hypot(f.x-s.x,f.z-s.z)<he*1.35&&this.hasLineOfSight(s.x,s.z,f.x,f.z))||(s.trackLostTimer+=e,s.trackLostTimer>1.2&&(s.state="patrol",s.trackId=null,s.curR=Math.round(s.z/he),s.curC=Math.round(s.x/he),s.nextR=s.curR,s.nextC=s.curC,s.prog=1));else{s.trackLostTimer=0;const u=n.hunterTrackSpeed||n.hunterPatrolSpeed*1.25,f=s.x+c/h*u*e,d=s.z+l/h*u*e;this.isWalkable(Math.round(d/he),Math.round(f/he))?(s.x=f,s.z=d):(s.state="patrol",s.trackId=null),s.yaw=Qn(s.yaw,Math.atan2(c,l),11*e),s.runCycle+=e*12.5}}else s.state="patrol",s.trackId=null,s.curR=Math.round(s.z/he),s.curC=Math.round(s.x/he),s.nextR=s.curR,s.nextC=s.curC,s.prog=1}else{s.state="patrol",s.rig.visionMat.color.set("#ffe066"),s.rig.visionMat.opacity=.22,s.rig.alertBeacon.visible=!1;const a=n.hunterPatrolSpeed;if(s.prog+=a/he*e,s.prog>=1){s.curR=s.nextR,s.curC=s.nextC,s.prog=0;const c=(s.dir+2)%4,l=[];for(let u=0;u<4;u++)u!==c&&this.isWalkable(s.curR+St[u].dr,s.curC+St[u].dc)&&l.push(u);l.length===0?s.dir=c:l.includes(s.dir)&&Math.random()<.55||(s.dir=l[Math.floor(Math.random()*l.length)]);const h=this.stepTile(s.curR,s.curC,s.dir);s.nextR=h.r,s.nextC=h.c}s.x=(s.curC+(s.nextC-s.curC)*s.prog)*he,s.z=(s.curR+(s.nextR-s.curR)*s.prog)*he,s.yaw=Qn(s.yaw,St[s.dir].yaw,8*e),s.runCycle+=e*9.5}}if(s.rig.mixer){const a=s.state==="focusing"?.15:s.state==="fleeing"?1.55:s.state==="tracking"?1.25:1;s.rig.mixer.update(e*a)}else s.rig.legL.rotation.x=Math.sin(s.runCycle)*(s.state==="focusing"?.1:.75),s.rig.legR.rotation.x=-Math.sin(s.runCycle)*(s.state==="focusing"?.1:.75);s.rig.root.position.set(s.x,0,s.z),s.rig.root.rotation.y=s.yaw}for(const s of this.carEntities)s.dangerBeacon.visible=i;i&&(this.stats.chasePulseTimer-=e,this.stats.chasePulseTimer<=0&&(this.audio.playChasePulse(),this.stats.chasePulseTimer=.42))}updateProps(e){const t=this.stats.elapsed;for(const n of this.animatedProps)if(n.type==="jeep")n.jeep.radarPivot.rotation.y+=e*2.2;else if(n.type==="spinY")n.mesh.rotation.z+=e*n.speed;else if(n.type==="spinBeacon")n.mesh.rotation.y+=e*n.speed;else if(n.type==="orca"){n.angle+=e*n.speed;const i=Math.sin(t*1.45+n.phase),s=Math.cos(t*1.45+n.phase);n.mesh.position.x=Math.cos(n.angle)*n.orbitRadius,n.mesh.position.z=Math.sin(n.angle)*n.orbitRadius,n.mesh.position.y=-2.2+i*5.8,n.mesh.rotation.y=n.speed>0?-n.angle:-n.angle+Math.PI,n.mesh.rotation.x=-s*.42}else if(n.type==="steam"){const i=(t*n.speed+n.phase)%1;n.mesh.position.y=n.baseY+i*26,n.mesh.position.x=n.baseX+Math.sin(t*1.2+n.phase*5)*6+i*12,n.mesh.scale.setScalar(.65+i*1.25),n.mesh.material&&(n.mesh.material.opacity=Math.max(.05,.78*(1-i)))}else if(n.type==="monorail")n.angle+=e*n.speed,n.mesh.position.x=Math.cos(n.angle)*n.radius,n.mesh.position.z=Math.sin(n.angle)*n.radius,n.mesh.rotation.y=-n.angle;else if(n.type==="ferry")n.angle+=e*n.speed,n.mesh.position.x=Math.cos(n.angle)*n.orbitRadius,n.mesh.position.z=Math.sin(n.angle)*n.orbitRadius,n.mesh.rotation.y=n.speed>0?-n.angle:-n.angle+Math.PI;else if(n.type==="ripple"){const i=.8+(t*.7+n.phase)%1*.7;n.mesh.scale.setScalar(i)}else if(n.type==="surf"){const i=Math.sin(t*2.1+n.phase);n.axis==="x"?n.mesh.position.x=n.baseX+i*1.45:n.mesh.position.z=n.baseZ+i*1.45,n.mesh.material&&(n.mesh.material.opacity=.42+(i*.5+.5)*.36)}else if(n.type==="ambientMotes")for(const i of n.motes)i.fall?(i.mesh.position.y-=i.speed*e,i.mesh.position.x+=Math.sin(t*1.5+i.phase)*n.drift*e,i.mesh.rotation.z+=e*1.8,i.mesh.position.y<.3&&(i.mesh.position.y=15+Math.random()*5,i.mesh.position.x=Math.random()*n.maxW)):(i.mesh.position.y+=Math.sin(t*i.speed+i.phase)*.75*e,i.mesh.position.x+=Math.cos(t*.7+i.phase)*n.drift*.35*e,i.mesh.position.z+=Math.sin(t*.65+i.phase*1.3)*n.drift*.35*e);else if(n.type==="snow")for(const i of n.flakes)i.mesh.position.y-=i.speed*e,i.mesh.position.x+=Math.sin(t*1.8+i.drift)*1.8*e,i.mesh.position.y<.2&&(i.mesh.position.y=42,i.mesh.position.x=Math.random()*n.maxW);for(const n of this.hidingTreeSpots)if(n.ring){const i=this.player.nearHideSpot===n;n.ring.scale.setScalar(i?1.15+Math.sin(t*9)*.1:.95+Math.sin(t*3)*.05)}}spawnBurst(e,t,n,i,s=10){const o=new be(.22,6,6),a=new Ee({color:i});for(let c=0;c<s;c++){const l=new I(o,a);l.position.set(e,t,n),this.scene.add(l),this.particles.push({mesh:l,vx:(Math.random()-.5)*10,vy:3+Math.random()*7,vz:(Math.random()-.5)*10,life:.45+Math.random()*.35})}}updateParticles(e){for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),this.particles.splice(t,1);continue}n.mesh.position.x+=n.vx*e,n.mesh.position.y+=n.vy*e,n.mesh.position.z+=n.vz*e,n.vy-=18*e,n.mesh.scale.setScalar(Math.max(.01,n.life*1.4))}}updateCamera(e){var g;const t=this.player,n=!!(this.keys.ShiftLeft||this.keys.ShiftRight||this.sprintToggled)&&t.isMoving&&!t.isHiding&&t.windedTimer<=0&&t.stamina>1;this.sunLight&&(this.sunLight.position.set(t.x+56,118,t.z+44),this.sunLight.target.position.set(t.x,0,t.z)),this.cameraYaw=Qn(this.cameraYaw,St[t.dir].yaw,8*e);const i=Math.sin(this.cameraYaw),s=Math.cos(this.cameraYaw),o=t.curSpeed>2&&!t.isJumping&&!t.isSliding&&!t.isDownhillSliding?Math.abs(Math.sin(t.runCycle))*.36:0,a=((g=t.forageAction)==null?void 0:g.type)==="apple"?14.2:t.isHiding?9.8:n||t.isDownhillSliding?13.2:11.4,c=(t.isHiding?5.6:6.6)+t.y*.48+o;let l=0,h=0;t.stumbleTimer>.25&&(this.cameraShake=Math.max(this.cameraShake,.22)),this.cameraShake>.005&&(l=(Math.random()-.5)*this.cameraShake*1.4,h=(Math.random()-.5)*this.cameraShake*1.1,this.cameraShake=Math.max(0,this.cameraShake-e*1.5));const u=new N(t.x-i*a+l,c+h,t.z-s*a);this.camera.position.lerp(u,10*e);const f=new N(t.x+i*10.5,2.5+t.y*.45,t.z+s*10.5);this.camera.lookAt(f);const d=t.isDownhillSliding?76:n?72:64;Math.abs(this.camera.fov-d)>.1&&(this.camera.fov=Te.lerp(this.camera.fov,d,7*e),this.camera.updateProjectionMatrix())}checkWinCondition(){if(!this.stats.finished&&this.stats.berriesCollected>=this.stats.berriesTotal&&this.stats.babiesReunited>=this.stats.babiesTotal){this.stats.finished=!0,this.audio.playVictory();let e=1;const t=this.stats.elapsed<=this.level.parTime,n=this.stats.photosTaken===0;(t||n)&&(e=2),t&&(n||this.stats.camerasStolen>0)&&(e=3);const i=Math.max(0,Math.round((this.level.parTime-this.stats.elapsed)*10));this.stats.score+=i,this.cb.onLevelComplete&&this.cb.onLevelComplete({levelId:this.level.id,stars:e,score:this.stats.score,elapsed:this.stats.elapsed,parTime:this.level.parTime,photosTaken:this.stats.photosTaken,camerasStolen:this.stats.camerasStolen})}}triggerGameOver(e){this.stats.finished||(this.stats.finished=!0,this.audio.playCarEscape(),this.spawnBurst(e.x,1.5,e.z,"#cccccc",18),this.cb.onGameOver&&this.cb.onGameOver({levelId:this.level.id,score:this.stats.score,berriesCollected:this.stats.berriesCollected,berriesTotal:this.stats.berriesTotal,babiesReunited:this.stats.babiesReunited,babiesTotal:this.stats.babiesTotal}))}emitHUD(){if(!this.cb.onHUDUpdate)return;const e=this.player;let t=0,n=null,i=!1;for(const a of this.hunters)a.focusProgress>t&&(t=a.focusProgress),a.state==="fleeing"&&(n=a),a.state==="tracking"&&(i=!0);let s=0,o=0;n&&n.escapePath&&(s=1-Math.max(0,n.escapePath.length-n.escapeIdx)/Math.max(1,n.escapeTotalTiles),o=Math.round(Math.hypot(e.x-n.x,e.z-n.z))),this.cb.onHUDUpdate({levelName:this.level.name,biomeKey:this.level.biomeKey,berriesCollected:this.stats.berriesCollected,berriesTotal:this.stats.berriesTotal,babiesReunited:this.stats.babiesReunited,babiesTotal:this.stats.babiesTotal,score:this.stats.score,elapsed:this.stats.elapsed,stamina:e.stamina,winded:e.windedTimer>0,honeyBoost:e.honeyBoostTimer>0,isMoving:e.isMoving,isHiding:e.isHiding,isUphill:e.isUphill,isDownhillSliding:e.isDownhillSliding,forageAction:e.forageAction?{type:e.forageAction.type,progress:Math.min(1,e.forageAction.timer/Math.max(.01,e.forageAction.duration))}:null,nearHideTree:!!e.nearHideSpot,queuedTurn:e.queuedTurn,carriedBabies:e.carriedBabies.map(a=>a.species),maxFocus:t,isTracking:i&&!n,isChasing:!!n,chaseProgress:s,hunterDist:o})}}const fh="squatch_out_progress_v2",cv=`
<svg width="20" height="20" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:4px">
  <circle cx="12" cy="12" r="11" fill="#5c341e" stroke="#1f1008" stroke-width="2"/>
  <path d="M7 6 L12 2 L17 6" fill="#8a5836"/>
  <ellipse cx="12" cy="15" rx="6" ry="3.2" fill="#d5b597"/>
  <path d="M6 9 L11 10.5 M18 9 L13 10.5" stroke="#261308" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="9" cy="11.2" r="1.6" fill="#b4d6af"/>
  <circle cx="15" cy="11.2" r="1.6" fill="#b4d6af"/>
  <rect x="8.8" y="14.5" width="1.8" height="2.6" rx="0.5" fill="#fff9ee"/>
  <rect x="13.4" y="14.5" width="1.8" height="2.6" rx="0.5" fill="#fff9ee"/>
</svg>`;class lv{constructor(e,t,n){this.container=e,this.onStartLevel=t,this.audio=n,this.unlockAll=!1,this.selectedLevelId=1,this.progress=this.loadProgress()}loadProgress(){try{const e=localStorage.getItem(fh);if(e){const t=JSON.parse(e);return{unlockedUpTo:Math.max(1,Math.min(Ct.length,t.unlockedUpTo||1)),stars:t.stars||{},bestScores:t.bestScores||{}}}}catch{}return{unlockedUpTo:1,stars:{},bestScores:{}}}saveProgress(){try{localStorage.setItem(fh,JSON.stringify(this.progress))}catch{}}recordCompletion(e,t,n){const i=this.progress.stars[e]||0,s=this.progress.bestScores[e]||0;this.progress.stars[e]=Math.max(i,t),this.progress.bestScores[e]=Math.max(s,n),e>=this.progress.unlockedUpTo&&e<Ct.length&&(this.progress.unlockedUpTo=e+1),this.selectedLevelId=Math.min(Ct.length,e+1),this.saveProgress()}getTotalStars(){return Object.values(this.progress.stars).reduce((e,t)=>e+t,0)}isUnlocked(e){return this.unlockAll||e<=this.progress.unlockedUpTo}render(){const e=this.getTotalStars(),t=Ct.length*3,n=Ct.find(u=>u.id===this.selectedLevelId)||Ct[0],i=_h(n);let s=`M ${Ct[0].mapPos.x} ${Ct[0].mapPos.y}`;for(let u=1;u<Ct.length;u++){const f=Ct[u-1].mapPos,d=Ct[u].mapPos,g=(f.x+d.x)/2,x=(f.y+d.y)/2-4;s+=` Q ${g} ${x} ${d.x} ${d.y}`}const o=Math.min(Ct.length,this.progress.unlockedUpTo),a=i.foodTiles.filter(u=>u.foodType==="blueberry").length,c=i.foodTiles.filter(u=>u.foodType==="apple").length,l=i.babies.map(u=>`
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

          ${Ct.map(u=>{const f=this.isUnlocked(u.id),d=this.progress.stars[u.id]||0,g=u.id===this.selectedLevelId,x=u.id===o,m=[1,2,3].map(p=>`<span class="node-star ${d>=p?"earned":""}">★</span>`).join("");return`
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
    `,this.container.querySelector("#btn-map-back").addEventListener("click",()=>{this.audio.playClick(),document.dispatchEvent(new CustomEvent("squatch:show-title"))}),this.container.querySelector("#toggle-unlock-all").addEventListener("change",u=>{this.audio.playClick(),this.unlockAll=u.target.checked,this.render()}),this.container.querySelectorAll(".map-node").forEach(u=>{u.addEventListener("click",()=>{const f=Number(u.dataset.levelId);this.audio.playClick(),this.selectedLevelId===f&&this.isUnlocked(f)?this.onStartLevel(Ct.find(d=>d.id===f)):(this.selectedLevelId=f,this.render())})});const h=this.container.querySelector("#btn-play-selected-stage");h&&!h.disabled&&h.addEventListener("click",()=>{this.audio.playClick(),this.onStartLevel(n)})}}const hv=vu().catch(()=>null),uv=Hx().catch(()=>null),bc={title:document.getElementById("screen-title"),map:document.getElementById("screen-map"),game:document.getElementById("screen-game")},mn={pause:document.getElementById("modal-pause"),victory:document.getElementById("modal-victory"),gameover:document.getElementById("modal-gameover"),gallery:document.getElementById("modal-gallery"),howto:document.getElementById("modal-howto")},Be={levelName:document.getElementById("hud-level-name"),berries:document.getElementById("hud-berries"),babies:document.getElementById("hud-babies"),score:document.getElementById("hud-score"),time:document.getElementById("hud-time"),staminaFill:document.getElementById("hud-stamina-fill"),staminaLabel:document.getElementById("hud-stamina-label"),forageShell:document.getElementById("forage-shell"),forageFill:document.getElementById("forage-fill"),forageLabel:document.getElementById("forage-label"),topCenter:document.getElementById("hud-top-center"),minimapBox:document.getElementById("minimap-box"),btnMinimapExpand:document.getElementById("btn-minimap-expand"),trackBanner:document.getElementById("track-banner"),chaseBanner:document.getElementById("chase-banner"),chaseFill:document.getElementById("chase-bar-fill"),chaseDist:document.getElementById("chase-dist-label"),viewfinder:document.getElementById("camera-viewfinder"),viewfinderFill:document.getElementById("viewfinder-fill"),flashOverlay:document.getElementById("camera-flash"),polaroidPopup:document.getElementById("polaroid-popup"),promptArea:document.getElementById("hud-prompts"),toastBox:document.getElementById("hud-toast"),btnMute:document.getElementById("btn-hud-mute"),btnOpacity:document.getElementById("btn-hud-opacity"),btnMapSize:document.getElementById("btn-hud-mapsize")},Tt=new wu,dv=document.getElementById("minimap-canvas"),Wr=new bu(dv);let xs=Ct[0],Zo=null,Jo=0;const ph=[.78,.52,.94];let Jr=0;const Tc=["compact","large","expanded"];function Ec(){const r=Tc[Jr];if(Be.topCenter.classList.remove("mode-large","mode-expanded"),Be.minimapBox.classList.remove("mode-large","mode-expanded"),r==="compact")Wr.resize(216,172),Be.btnMinimapExpand.textContent="🔍 Large [M]";else if(r==="large")Be.topCenter.classList.add("mode-large"),Be.minimapBox.classList.add("mode-large"),Wr.resize(336,266),Be.btnMinimapExpand.textContent="🔍 Full [M]";else{Be.topCenter.classList.add("mode-expanded"),Be.minimapBox.classList.add("mode-expanded");const e=Math.min(540,Math.round(window.innerWidth*.62)),t=Math.min(410,Math.round(window.innerHeight*.5));Wr.resize(e,t),Be.btnMinimapExpand.textContent="🔍 Compact [M]"}}let mh=0;function nr(){const r=performance.now();r-mh<150||(mh=r,Jr=(Jr+1)%Tc.length,Ec())}window.addEventListener("resize",()=>{Tc[Jr]==="expanded"&&Ec()});function vs(r){Object.entries(bc).forEach(([e,t])=>{t.classList.toggle("active",e===r)})}function ui(){Object.values(mn).forEach(r=>r.classList.remove("active"))}function Xr(r,e="info"){Be.toastBox.textContent=r,Be.toastBox.className=`hud-toast show toast-${e}`,Zo&&clearTimeout(Zo),Zo=setTimeout(()=>{Be.toastBox.classList.remove("show")},2900)}function Qo(r){const e=Math.floor(r/60),t=Math.floor(r%60);return`${e}:${t.toString().padStart(2,"0")}`}const fv=document.getElementById("game-canvas"),st=new av(fv,Wr,Tt,{onToast:(r,e)=>Xr(r,e),onToggleMapSize:()=>{Tt.playClick(),nr()},onPhotoSnapped:()=>{Be.flashOverlay.classList.remove("flash-go"),Be.flashOverlay.offsetWidth,Be.flashOverlay.classList.add("flash-go"),Be.polaroidPopup.classList.add("show"),setTimeout(()=>Be.polaroidPopup.classList.remove("show"),2600),Xr("📸 SNAP! Hunter got your photo! Hold [W]+[Shift] & tackle them before their Jeep!","danger")},onCameraStolen:()=>{Xr("🎉 YOINK! CAMERA STOLEN & PHOTO DELETED! +500 PTS!","good")},onTogglePause:()=>{if(mn.victory.classList.contains("active")||mn.gameover.classList.contains("active"))return;const r=!st.paused;st.setPaused(r),mn.pause.classList.toggle("active",r)},onLevelComplete:r=>{ys.recordCompletion(r.levelId,r.stars,r.score),document.getElementById("victory-title").textContent=`Stage ${r.levelId} Complete!`,document.getElementById("victory-stars").innerHTML=[1,2,3].map(n=>`<span class="big-star ${r.stars>=n?"earned":""}">★</span>`).join(""),document.getElementById("victory-stats").innerHTML=`
      <div><span>Score</span><strong>${r.score}</strong></div>
      <div><span>Time</span><strong>${Qo(r.elapsed)} (Par ${Qo(r.parTime)})</strong></div>
      <div><span>Cameras Stolen</span><strong>${r.camerasStolen}</strong></div>
      <div><span>Stealth Bonus</span><strong>${r.photosTaken===0?"Unseen Legend!":`${r.photosTaken} Snap(s)`}</strong></div>
    `;const e=document.getElementById("btn-victory-next"),t=r.levelId<Ct.length;e.style.display=t?"inline-flex":"none",mn.victory.classList.add("active")},onGameOver:r=>{document.getElementById("gameover-stats").innerHTML=`
      <div><span>PNW Food</span><strong>${r.berriesCollected} / ${r.berriesTotal}</strong></div>
      <div><span>Endangered Animals Saved</span><strong>${r.babiesReunited} / ${r.babiesTotal}</strong></div>
      <div><span>Score</span><strong>${r.score}</strong></div>
    `,mn.gameover.classList.add("active")},onHUDUpdate:r=>{if(Be.levelName.textContent=`Stage ${xs.id}: ${r.levelName}`,Be.berries.textContent=`${r.berriesCollected} / ${r.berriesTotal}`,Be.babies.textContent=`${r.babiesReunited} / ${r.babiesTotal}`,Be.score.textContent=r.score,Be.time.textContent=Qo(r.elapsed),r.forageAction){Be.forageShell.classList.add("active");const n=Math.round(r.forageAction.progress*100);Be.forageFill.style.width=`${n}%`,Be.forageFill.className=`forage-fill ${r.forageAction.type}`,Be.forageLabel.textContent=r.forageAction.type==="apple"?`🍎 Climbing Washington Apple Tree... ${n}% ([Space] to jump off)`:`🫐 Picking Evergreen Blueberries... ${n}% ([Space] to cancel)`}else Be.forageShell.classList.remove("active");const e=Math.max(0,Math.min(100,Math.round(r.stamina)));Be.staminaFill.style.width=`${e}%`,Be.staminaFill.className="stamina-fill"+(r.winded?" winded":r.isHiding?" recharging":r.honeyBoost?" boosted":e<26?" low":""),Be.staminaLabel.textContent=r.winded?"WINDED! Catch your breath...":r.isHiding?`🌲 HIDDEN — Recharging Stamina (${e}%)`:r.honeyBoost?`🍎 APPLE SPEED BOOST! (${e}%)`:`⚡ STAMINA ${e}% — Hold [W] Run, [A/D] Glide`,r.maxFocus>.02?(Be.viewfinder.classList.add("active"),Be.viewfinderFill.style.width=`${Math.round(r.maxFocus*100)}%`):Be.viewfinder.classList.remove("active"),Be.trackBanner&&Be.trackBanner.classList.toggle("active",!!r.isTracking),r.isChasing?(Be.chaseBanner.classList.add("active"),Be.chaseFill.style.width=`${Math.min(100,Math.round(r.chaseProgress*100))}%`,Be.chaseDist.textContent=`Hunter ${r.hunterDist}m away — Tackle to steal camera!`):Be.chaseBanner.classList.remove("active");const t=[];if(r.isDownhillSliding?t.push('<span class="prompt-chip chip-slope">🏂 UNSTOPPABLE DOWNHILL SNOW SLIDE! Glide [A/D] &amp; Jump [Space]!</span>'):r.isUphill&&t.push('<span class="prompt-chip chip-turn">⛰️ Steep Uphill Slowdown — Hold [Shift] to power up!</span>'),!r.isMoving&&!r.isHiding&&!r.forageAction&&r.elapsed<7&&t.push('<span class="prompt-chip chip-turn">🦶 Hold [W/↑] Forward • Hold [A/D] Glide Smoothly!</span>'),r.isHiding?t.push('<span class="prompt-chip chip-safe">🌲 HIDING BEHIND TREE — Press [F] or [W] to run!</span>'):r.nearHideTree&&t.push('<span class="prompt-chip chip-hide">🌲 Press [F] to HIDE Behind Tree!</span>'),r.queuedTurn===-1?t.push('<span class="prompt-chip chip-turn">↰ TURN LEFT QUEUED</span>'):r.queuedTurn===1&&t.push('<span class="prompt-chip chip-turn">↱ TURN RIGHT QUEUED</span>'),r.carriedBabies.length>0){const n=r.carriedBabies.map(i=>`${i.emoji} ${i.name}`).join(", ");t.push(`<span class="prompt-chip chip-baby">Carrying ${n} → Green Parent Nest!</span>`)}Be.promptArea.innerHTML=t.join("")}});let gh=0;async function Pi(r){const e=++gh;xs=r,document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur(),ui(),vs("game"),st.handleResize(),Ec(),await Promise.allSettled([hv,uv]),e===gh&&(st.loadLevel(r),Xr(`🌲 ${r.name}: ${r.specialMechanic||"Hold [W] to run, [A/D] to glide!"}`,"info"))}window.addEventListener("keydown",r=>{r.code==="Escape"&&!st.running&&(mn.gallery.classList.contains("active")||mn.howto.classList.contains("active"))&&(r.preventDefault(),ui())});const ys=new lv(bc.map,Pi,Tt);window.__SQUATCH_GAME__={engine:st,levelMap:ys,LEVELS:Ct,startLevel:Pi,cycleMapSize:nr};document.addEventListener("squatch:show-title",()=>{st.stop(),ui(),vs("title")});document.getElementById("btn-title-play").addEventListener("click",()=>{Tt.ensureContext(),Tt.playClick(),ys.render(),vs("map")});document.getElementById("btn-title-quick").addEventListener("click",()=>{Tt.ensureContext(),Tt.playClick(),Pi(Ct[0])});document.getElementById("btn-title-gallery").addEventListener("click",()=>{Tt.playClick(),mn.gallery.classList.add("active")});document.getElementById("btn-title-howto").addEventListener("click",()=>{Tt.playClick(),mn.howto.classList.add("active")});document.querySelectorAll("[data-close-modal]").forEach(r=>{r.addEventListener("click",()=>{Tt.playClick(),ui(),bc.game.classList.contains("active")&&st.running&&!st.stats.finished&&st.setPaused(!1)})});Be.btnMute.addEventListener("click",()=>{const r=Tt.toggleMute();Be.btnMute.textContent=r?"🔇":"🔊"});Be.btnOpacity.addEventListener("click",()=>{Tt.playClick(),Jo=(Jo+1)%ph.length,Be.minimapBox.style.opacity=ph[Jo]});Be.btnMapSize.addEventListener("click",()=>{Tt.playClick(),nr()});Be.btnMinimapExpand.addEventListener("click",r=>{r.stopPropagation(),Tt.playClick(),nr()});document.getElementById("btn-hud-pause").addEventListener("click",()=>{Tt.playClick(),st.setPaused(!0),mn.pause.classList.add("active")});document.getElementById("btn-pause-resume").addEventListener("click",()=>{Tt.playClick(),ui(),st.setPaused(!1)});document.getElementById("btn-pause-restart").addEventListener("click",()=>{Tt.playClick(),Pi(xs)});document.getElementById("btn-pause-map").addEventListener("click",()=>{Tt.playClick(),st.stop(),ui(),ys.render(),vs("map")});document.getElementById("btn-victory-next").addEventListener("click",()=>{Tt.playClick();const r=Ct.find(e=>e.id===xs.id+1);r&&Pi(r)});document.getElementById("btn-victory-replay").addEventListener("click",()=>{Tt.playClick(),Pi(xs)});document.getElementById("btn-victory-map").addEventListener("click",()=>{Tt.playClick(),st.stop(),ui(),ys.render(),vs("map")});document.getElementById("btn-gameover-retry").addEventListener("click",()=>{Tt.playClick(),Pi(xs)});document.getElementById("btn-gameover-map").addEventListener("click",()=>{Tt.playClick(),st.stop(),ui(),ys.render(),vs("map")});document.querySelectorAll("[data-action]").forEach(r=>{const e=r.dataset.action;if(e==="slide-left"||e==="slide-right"){const t=n=>{e==="slide-left"?st.slideLeftHeld=n:st.slideRightHeld=n};r.addEventListener("pointerdown",n=>{n.preventDefault(),st.running&&!st.paused&&t(!0)}),["pointerup","pointerleave","pointercancel"].forEach(n=>{r.addEventListener(n,()=>t(!1))});return}r.addEventListener("click",()=>{!st.running||st.paused||(e==="fwd-toggle"?(st.forwardToggled=!st.forwardToggled,st.forwardToggled&&st.player.isHiding&&st.exitHide()):e==="sprint-toggle"?st.sprintToggled=!st.sprintToggled:e==="jump"?st.triggerJump():e==="slide"?st.triggerSlide():e==="turn-left"?st.triggerTurn(-1):e==="turn-right"?st.triggerTurn(1):e==="turn-around"?st.triggerTurnAround():e==="hide"?st.triggerHideToggle():e==="map-size"&&nr())})});
