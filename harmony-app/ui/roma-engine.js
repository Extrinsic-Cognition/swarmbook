(function () {
  const RQ = (window.RomaQuantica = {});

  /* ---------- geometry, verbatim from the observatory ---------- */
  RQ.buildGoldberg = function () {
    const P = (1 + Math.sqrt(5)) / 2;
    const V = [[0,1,P],[0,1,-P],[0,-1,P],[0,-1,-P],[1,P,0],[1,-P,0],[-1,P,0],[-1,-P,0],[P,0,1],[-P,0,1],[P,0,-1],[-P,0,-1]];
    const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
    const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    const len=a=>Math.hypot(a[0],a[1],a[2]);
    const norm=a=>{const l=len(a)||1;return [a[0]/l,a[1]/l,a[2]/l]};
    const centroid=pts=>{const c=[0,0,0];for(const p of pts){c[0]+=p[0];c[1]+=p[1];c[2]+=p[2]}return c.map(v=>v/pts.length)};
    const adj=V.map(()=>[]);
    for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)if(Math.abs(d2(V[i],V[j])-4)<1e-6){adj[i].push(j);adj[j].push(i);}
    const tris=[];
    for(let i=0;i<12;i++)for(const j of adj[i])if(j>i)for(const k of adj[j])if(k>j&&adj[i].includes(k))tris.push([i,j,k]);
    const tp=(a,b)=>{const A=V[a],B=V[b];return [A[0]+(B[0]-A[0])/3,A[1]+(B[1]-A[1])/3,A[2]+(B[2]-A[2])/3]};
    const orderAround=(pts,axis)=>{
      const n=norm(axis);
      let u=cross(n,[0,0,1]); if(len(u)<1e-6)u=cross(n,[0,1,0]); u=norm(u);
      const w=cross(n,u), c=centroid(pts);
      return pts.slice().sort((p,q)=>{
        const pv=[p[0]-c[0],p[1]-c[1],p[2]-c[2]], qv=[q[0]-c[0],q[1]-c[1],q[2]-c[2]];
        return Math.atan2(dot(pv,w),dot(pv,u))-Math.atan2(dot(qv,w),dot(qv,u));
      });
    };
    let pents=V.map((v,i)=>({verts:orderAround(adj[i].map(j=>tp(i,j)),v)}));
    let hexes=tris.map(([a,b,c])=>{
      const pts=[tp(a,b),tp(b,a),tp(b,c),tp(c,b),tp(c,a),tp(a,c)];
      return {verts:orderAround(pts,centroid(pts))};
    });
    let maxr=0;
    for(const f of [...pents,...hexes])for(const p of f.verts)maxr=Math.max(maxr,Math.hypot(...p));
    for(const f of [...pents,...hexes]){
      f.verts=f.verts.map(p=>p.map(v=>v/maxr));
      f.center=centroid(f.verts); f.normal=norm(f.center);
    }
    const key=f=>(-f.center[1]*10)+Math.atan2(f.center[2],f.center[0])/10;
    pents=pents.slice().sort((a,b)=>key(a)-key(b));
    hexes=hexes.slice().sort((a,b)=>key(a)-key(b));
    return {pents,hexes};
  };
  const GEO = (RQ.GEO = RQ.buildGoldberg());

  /* ---------- the ruin's palette ---------- */
  RQ.COLORS = {
    yes:'#29E35A', no:'#EF334F', abstain:'#C9B895', awaiting:'#F4B400',
    unsworn:'#F2EDE4', vacantP:'#DCC080', hexYes:'#D4AF37', hexNo:'#EF334F',
  };
  RQ.VERDICT_COLOR={RATUM:'#29E35A',REIECTUM:'#EF334F',DISSENSIO:'#78EFFF',PENDET:'#C4B9A2'};
  RQ.VOTE_COLOR={yes:RQ.COLORS.yes,no:RQ.COLORS.no,abstain:RQ.COLORS.abstain,absens:'#DFD8C7'};
  RQ.HEX_COLOR={gold:RQ.COLORS.hexYes,red:RQ.COLORS.hexNo,absens:'#DFD8C7'};
  RQ.V2VOTE={RATUM:'yes',REIECTUM:'no',DISSENSIO:'abstain'};

  /* ---------- DATA: the register and the tree, the full diversity ----------
     The ruin's own grammar (apps/web CONSTITUTIONAL_CURIAE): twelve anchor
     vertices, each with a named epistemic domain. The radix binds all twelve
     on its twelve pentagon seats: ROMA·0 has no free seats — Rome speaks
     only through its organs; one organ's defection deadlocks Rome. The organ
     trees are ASYMMETRIC on purpose: no chamber is a bare ball, no two trees
     rhyme. */
  RQ.CANON = {};
  RQ.CANON.ORGS = [
    {n:'ROMA·0',              d:'radix · XII curiae ligatae · ipsa nondum ligata', v:'PENDET',    py:7, pn:2, pa:3, hy:8,  hn:3,  tile:true},
    {n:'COLLEGIUM·CENSORUM',  d:'testatio civium · who is a citizen',              v:'RATUM',     py:9, pn:1, pa:1, hy:13, hn:3,  tile:true},
    {n:'CURIA·ROGATIONUM',    d:'camera rogationum · where proposals form',        v:'DISSENSIO', py:7, pn:3, pa:1, hy:7,  hn:9,  tile:true},
    {n:'QUAESTURA·AERARII',   d:'cura aerarii · the treasury kept',                v:'REIECTUM',  py:3, pn:8, pa:0, hy:4,  hn:12, tile:true},
    {n:'CUSTODIA·VESTIGIORUM',d:'integritas vestigiorum · traces kept honest',     v:'RATUM',     py:10,pn:0, pa:0, hy:15, hn:2,  tile:true},
    {n:'COLLEGIUM·AUGURUM',   d:'tempora comitiorum · when the vote opens',        v:'RATUM',     py:10,pn:0, pa:0, hy:15, hn:3,  tile:true},
    {n:'COLLEGIUM·TRIBUNORUM',d:'charta iurium · rights held against power',       v:'DISSENSIO', py:5, pn:3, pa:3, hy:10, hn:6,  tile:true},
    {n:'COHORS·VIGILUM',      d:'custodia protocolli · the watch that never sleeps',v:'RATUM',    py:11,pn:0, pa:0, hy:16, hn:2,  tile:true},
    {n:'COLLEGIUM·AEDILIUM',  d:'bona publica · what belongs to all',              v:'RATUM',     py:8, pn:2, pa:0, hy:12, hn:5,  tile:true},
    {n:'COLLEGIUM·PONTIFICUM',d:'ramus sanctus · alignment of the holy branch',    v:'RATUM',     py:9, pn:0, pa:2, hy:14, hn:2,  tile:true},
    {n:'CURIA·CENTUMVIRALIS', d:'litium compositio · where conflicts end',         v:'DISSENSIO', py:7, pn:4, pa:1, hy:8,  hn:9,  tile:true},
    {n:'DECEMVIRATUS',        d:'leges novandae · how the law upgrades itself',    v:'REIECTUM',  py:2, pn:9, pa:1, hy:4,  hn:13, tile:true},
    {n:'TABULARIUM',          d:'memoria historica · what happened, forever',      v:'RATUM',     py:9, pn:1, pa:1, hy:13, hn:4,  tile:true},
    {n:'TRIBUS·PALATINA',     d:'the Palatine tribe',        v:'RATUM',     py:9, pn:1, pa:0, hy:13, hn:3},
    {n:'TRIBUS·COLLINA',      d:'the Hill tribe',            v:'RATUM',     py:8, pn:2, pa:0, hy:12, hn:4},
    {n:'TRIBUS·ESQUILINA',    d:'the Esquiline tribe',       v:'DISSENSIO', py:7, pn:3, pa:0, hy:7,  hn:9},
    {n:'TRIBUS·SUCUSANA',     d:'the Suburan tribe',         v:'RATUM',     py:9, pn:1, pa:0, hy:12, hn:4},
    {n:'TRIBUS·RUSTICAE',     d:'the country tribes',        v:'DISSENSIO', py:7, pn:2, pa:2, hy:6,  hn:10},
    {n:'PAGI',                d:'the villages counted',      v:'RATUM',     py:8, pn:2, pa:0, hy:12, hn:5},
    {n:'VICI',                d:'the hamlets, the last row of the census', v:'RATUM', py:8, pn:1, pa:1, hy:11, hn:5},
    {n:'CONTIO',              d:'the crowd deliberating',    v:'DISSENSIO', py:6, pn:3, pa:2, hy:10, hn:7},
    {n:'SCRIBAE·ROGATIONUM',  d:'the clerks who draft',      v:'RATUM',     py:9, pn:1, pa:0, hy:12, hn:4},
    {n:'PROMULGATIO',         d:'the text posted in public', v:'RATUM',     py:9, pn:0, pa:1, hy:12, hn:4},
    {n:'TRINUNDINUM',         d:'the waiting period · time votes abstain', v:'DISSENSIO', py:6, pn:2, pa:3, hy:9, hn:7},
    {n:'ARCA·PUBLICA',        d:'the chest itself',          v:'REIECTUM',  py:4, pn:7, pa:0, hy:3,  hn:13},
    {n:'AERARIUM·SANCTIUS',   d:'the reserve never touched', v:'REIECTUM',  py:1, pn:10,pa:1, hy:2,  hn:15},
    {n:'STIPENDIUM',          d:'the pay chest',             v:'REIECTUM',  py:4, pn:7, pa:0, hy:4,  hn:13},
    {n:'RATIONES',            d:'the accounts',              v:'REIECTUM',  py:3, pn:8, pa:0, hy:4,  hn:12},
    {n:'CALCULI',             d:'the counting stones · they do not lie', v:'REIECTUM', py:3, pn:8, pa:0, hy:4, hn:12},
    {n:'SIGNATORES',          d:'the witnesses who seal',    v:'RATUM',     py:10,pn:0, pa:0, hy:14, hn:2},
    {n:'LIBRARII',            d:'the copyists who compare',  v:'RATUM',     py:9, pn:1, pa:0, hy:13, hn:3},
    {n:'ANULUS',              d:'the signet ring itself',    v:'RATUM',     py:11,pn:0, pa:0, hy:16, hn:1},
    {n:'CERA',                d:'the wax the ring presses',  v:'RATUM',     py:10,pn:0, pa:0, hy:14, hn:2},
    {n:'PULLARII',            d:'the keepers of the sacred chickens', v:'DISSENSIO', py:6, pn:2, pa:3, hy:9, hn:8},
    {n:'CAVEA·PULLORUM',      d:'the coop · the birds refuse to eat', v:'DISSENSIO', py:5, pn:3, pa:3, hy:9, hn:7},
    {n:'PULLI',               d:'the birds themselves',      v:'DISSENSIO', py:5, pn:3, pa:3, hy:9,  hn:7},
    {n:'TEMPLUM·CAELI',       d:'the marked-out sky',        v:'RATUM',     py:9, pn:0, pa:2, hy:13, hn:3},
    {n:'LITUUS',              d:'the curved staff that marks the sky', v:'RATUM', py:10,pn:0, pa:0, hy:14, hn:2},
    {n:'CONCILIUM·PLEBIS',    d:'the plebs assembled',       v:'DISSENSIO', py:7, pn:3, pa:1, hy:7,  hn:9},
    {n:'PLEBISCITUM',         d:'what the plebs enacted',    v:'RATUM',     py:9, pn:0, pa:1, hy:13, hn:4},
    {n:'SECESSIO·IN·MONTEM',  d:'the walkout · the standing threat', v:'REIECTUM', py:2, pn:9, pa:0, hy:3, hn:14},
    {n:'INTERCESSIO',         d:'the veto incarnate',        v:'REIECTUM',  py:1, pn:10,pa:0, hy:2,  hn:15},
    {n:'EXCUBIAE',            d:'the night watches',         v:'RATUM',     py:10,pn:0, pa:0, hy:14, hn:3},
    {n:'VIGILIA·TERTIA',      d:'the dead of night',         v:'RATUM',     py:9, pn:1, pa:0, hy:13, hn:3},
    {n:'GALLICINIUM',         d:'cockcrow · the hour named for the cry', v:'RATUM', py:8, pn:1, pa:1, hy:12, hn:4},
    {n:'CENTURIA·SIPHONARIORUM', d:'the pump-men at the fire', v:'RATUM',  py:10,pn:0, pa:0, hy:14, hn:3},
    {n:'CURA·ANNONAE',        d:'the grain supply',          v:'DISSENSIO', py:8, pn:2, pa:0, hy:5,  hn:11},
    {n:'HORREA',              d:'the granaries',             v:'DISSENSIO', py:8, pn:2, pa:0, hy:5,  hn:11},
    {n:'MODIUS',              d:'the grain measure itself',  v:'RATUM',     py:8, pn:2, pa:0, hy:11, hn:5},
    {n:'CURA·LUDORUM',        d:'the games given',           v:'RATUM',     py:10,pn:1, pa:0, hy:15, hn:2},
    {n:'CURA·VIARUM',         d:'the roads kept',            v:'RATUM',     py:8, pn:2, pa:0, hy:12, hn:5},
    {n:'FLAMONIUM·DIALE',     d:'Jupiter’s own priest',      v:'DISSENSIO', py:6, pn:2, pa:3, hy:9,  hn:7},
    {n:'APEX',                d:'the cap that must not fall', v:'DISSENSIO', py:6, pn:2, pa:3, hy:9, hn:7},
    {n:'VIRGINES·VESTALES',   d:'the keepers of the hearth', v:'RATUM',     py:9, pn:0, pa:2, hy:13, hn:2},
    {n:'FOCUS·PUBLICUS',      d:'the public hearth · the flame', v:'RATUM', py:10,pn:0, pa:0, hy:14, hn:2},
    {n:'REX·SACRORUM',        d:'the king reduced to rite',  v:'DISSENSIO', py:5, pn:3, pa:3, hy:9,  hn:7},
    {n:'HASTA·PRIMA',         d:'the first panel of the court', v:'RATUM', py:8, pn:3, pa:0, hy:11, hn:6},
    {n:'TESTES',              d:'the witnesses heard',       v:'DISSENSIO', py:6, pn:3, pa:2, hy:9,  hn:7},
    {n:'HASTA·SECUNDA',       d:'the second panel · it disagrees', v:'REIECTUM', py:3, pn:8, pa:0, hy:4, hn:12},
    {n:'SPONSIO',             d:'the wager at law',          v:'RATUM',     py:8, pn:3, pa:0, hy:11, hn:6},
    {n:'TABULAE·DUODECIM',    d:'the twelve tables · they resist', v:'REIECTUM', py:2, pn:9, pa:0, hy:3, hn:14},
    {n:'TABULA·UNDECIMA',     d:'the first wicked table',    v:'REIECTUM',  py:2, pn:9, pa:0, hy:3,  hn:14},
    {n:'TABULA·DUODECIMA',    d:'the second wicked table',   v:'REIECTUM',  py:3, pn:8, pa:0, hy:4,  hn:13},
    {n:'ANNALES·MAXIMI',      d:'the year-books',            v:'RATUM',     py:8, pn:2, pa:2, hy:12, hn:4},
    {n:'FASTI',               d:'the calendar of lawful days', v:'RATUM',   py:8, pn:1, pa:2, hy:12, hn:4},
    {n:'DIES·NEFASTI',        d:'the days when law sleeps',  v:'REIECTUM',  py:1, pn:9, pa:2, hy:2,  hn:15},
    {n:'ACTA·DIURNA',         d:'the daily record',          v:'RATUM',     py:9, pn:1, pa:0, hy:13, hn:3},
  ];
  /* the radix binds curia k on pentagon seat k — the twelve ARE the seats;
     organ children sit on the seat of their own domain in the parent */
  RQ.CANON.CHILDREN = {
    'ROMA·0':[
      {seat:0,to:'COLLEGIUM·CENSORUM'},  {seat:1,to:'CURIA·ROGATIONUM'},
      {seat:2,to:'QUAESTURA·AERARII'},   {seat:3,to:'CUSTODIA·VESTIGIORUM'},
      {seat:4,to:'COLLEGIUM·AUGURUM'},   {seat:5,to:'COLLEGIUM·TRIBUNORUM'},
      {seat:6,to:'COHORS·VIGILUM'},      {seat:7,to:'COLLEGIUM·AEDILIUM'},
      {seat:8,to:'COLLEGIUM·PONTIFICUM'},{seat:9,to:'CURIA·CENTUMVIRALIS'},
      {seat:10,to:'DECEMVIRATUS'},       {seat:11,to:'TABULARIUM'},
    ],
    /* the census: five tribes wide, one branch plunging to the hamlets */
    'COLLEGIUM·CENSORUM':[{seat:0,to:'TRIBUS·PALATINA'},{seat:3,to:'TRIBUS·COLLINA'},{seat:6,to:'TRIBUS·ESQUILINA'},{seat:9,to:'TRIBUS·SUCUSANA'},{seat:11,to:'TRIBUS·RUSTICAE'}],
    'TRIBUS·RUSTICAE':[{seat:3,to:'PAGI'}],
    'PAGI':[{seat:3,to:'VICI'}],
    /* the proposal pipeline: a pure four-deep spike, same seat all the way */
    'CURIA·ROGATIONUM':[{seat:1,to:'CONTIO'}],
    'CONTIO':[{seat:1,to:'SCRIBAE·ROGATIONUM'}],
    'SCRIBAE·ROGATIONUM':[{seat:1,to:'PROMULGATIO'}],
    'PROMULGATIO':[{seat:1,to:'TRINUNDINUM'}],
    /* the treasury: three chests, one counted all the way down */
    'QUAESTURA·AERARII':[{seat:2,to:'ARCA·PUBLICA'},{seat:8,to:'AERARIUM·SANCTIUS'},{seat:5,to:'STIPENDIUM'}],
    'ARCA·PUBLICA':[{seat:2,to:'RATIONES'}],
    'RATIONES':[{seat:2,to:'CALCULI'}],
    /* trace integrity: witnesses to ring to wax, with the copyists aside */
    'CUSTODIA·VESTIGIORUM':[{seat:3,to:'SIGNATORES'},{seat:7,to:'LIBRARII'}],
    'SIGNATORES':[{seat:3,to:'ANULUS'}],
    'ANULUS':[{seat:3,to:'CERA'}],
    /* the augurs: staff and sky shallow, the chickens all the way down */
    'COLLEGIUM·AUGURUM':[{seat:4,to:'PULLARII'},{seat:0,to:'TEMPLUM·CAELI'},{seat:8,to:'LITUUS'}],
    'PULLARII':[{seat:4,to:'CAVEA·PULLORUM'}],
    'CAVEA·PULLORUM':[{seat:4,to:'PULLI'}],
    /* the tribunes: the veto beside, the plebs forking below */
    'COLLEGIUM·TRIBUNORUM':[{seat:5,to:'CONCILIUM·PLEBIS'},{seat:1,to:'INTERCESSIO'}],
    'CONCILIUM·PLEBIS':[{seat:5,to:'PLEBISCITUM'},{seat:9,to:'SECESSIO·IN·MONTEM'}],
    /* the watch: the night descends watch by watch to cockcrow */
    'COHORS·VIGILUM':[{seat:6,to:'EXCUBIAE'},{seat:0,to:'CENTURIA·SIPHONARIORUM'}],
    'EXCUBIAE':[{seat:6,to:'VIGILIA·TERTIA'}],
    'VIGILIA·TERTIA':[{seat:6,to:'GALLICINIUM'}],
    /* the aediles: three cares, the grain measured to the modius */
    'COLLEGIUM·AEDILIUM':[{seat:7,to:'CURA·ANNONAE'},{seat:1,to:'CURA·LUDORUM'},{seat:4,to:'CURA·VIARUM'}],
    'CURA·ANNONAE':[{seat:7,to:'HORREA'}],
    'HORREA':[{seat:7,to:'MODIUS'}],
    /* the pontiffs: three priesthoods, two of them carrying their emblem */
    'COLLEGIUM·PONTIFICUM':[{seat:8,to:'FLAMONIUM·DIALE'},{seat:2,to:'VIRGINES·VESTALES'},{seat:5,to:'REX·SACRORUM'}],
    'FLAMONIUM·DIALE':[{seat:8,to:'APEX'}],
    'VIRGINES·VESTALES':[{seat:8,to:'FOCUS·PUBLICUS'}],
    /* the court: two panels and the wager; only the first panel hears witnesses */
    'CURIA·CENTUMVIRALIS':[{seat:9,to:'HASTA·PRIMA'},{seat:3,to:'HASTA·SECUNDA'},{seat:6,to:'SPONSIO'}],
    'HASTA·PRIMA':[{seat:9,to:'TESTES'}],
    /* upgrade policy: a chain that forks at the bottom into the wicked tables */
    'DECEMVIRATUS':[{seat:10,to:'TABULAE·DUODECIM'}],
    'TABULAE·DUODECIM':[{seat:10,to:'TABULA·UNDECIMA'},{seat:4,to:'TABULA·DUODECIMA'}],
    /* memory: the year-books descend to the days law sleeps; the daily aside */
    'TABULARIUM':[{seat:11,to:'ANNALES·MAXIMI'},{seat:5,to:'ACTA·DIURNA'}],
    'ANNALES·MAXIMI':[{seat:11,to:'FASTI'}],
    'FASTI':[{seat:11,to:'DIES·NEFASTI'}],
  };

  /* ---------- shared helpers ---------- */
  const clamp=(v,a,b)=>v<a?a:v>b?b:v;
  function shade(hex,f){
    const n=parseInt(hex.slice(1),16);
    const r=clamp(((n>>16)&255)*f,0,255),g=clamp(((n>>8)&255)*f,0,255),b=clamp((n&255)*f,0,255);
    return `rgb(${r|0},${g|0},${b|0})`;
  }
  function hexA(hex,a){
    const n=parseInt(hex.slice(1),16);
    return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`;
  }
  const rotP=(p,yaw,pitch)=>{
    const cy=Math.cos(yaw),sy=Math.sin(yaw);
    const x=p[0]*cy+p[2]*sy, z=-p[0]*sy+p[2]*cy, y=p[1];
    const cp=Math.cos(pitch),sp=Math.sin(pitch);
    return [x, y*cp-z*sp, y*sp+z*cp];
  };
  const LIGHT=[0.35,0.55,-0.75];
  const mkRnd=s=>{let x=s;return()=>((x=(x*1103515245+12345)&0x7fffffff)/0x7fffffff)};
  RQ.mkRnd=mkRnd;

  RQ.bootVotes=function(o){
    const pv=new Array(12).fill(null), hv=new Array(20).fill(null);
    for(let i=0;i<12;i++){
      const k=(i*5)%12;
      pv[k]= i<o.py?'yes' : i<o.py+o.pn?'no' : i<o.py+o.pn+o.pa?'abstain' : null;
    }
    for(let i=0;i<20;i++){
      const k=(i*7)%20;
      hv[k]= i<o.hy?'gold' : i<o.hy+o.hn?'red' : null;
    }
    return {pv,hv};
  };
  RQ.subtreeOf=function(children,name,depth,parent,seat,out){
    out.push({name,depth,parent,seat});
    for(const c of (children[name]||[]))RQ.subtreeOf(children,c.to,depth+1,name,c.seat,out);
    return out;
  };
  RQ.extentOf=function(children,name,orbit,childScale){
    const ch=children[name]||[];
    if(!ch.length)return 1;
    let m=1;
    for(const c of ch)m=Math.max(m,orbit+childScale*RQ.extentOf(children,c.to,orbit,childScale));
    return m;
  };

  /* the phase announcer vocabulary */
  const ROMAN_D=['radix','stratum I','stratum II','stratum III','stratum IV','stratum V'];

  /* ---------- ENGINE: mounted instances share one ticker ---------- */
  const INSTANCES=[];
  let tickerOn=false, LASTF=0;

  RQ.mount=function(canvas,o){
    o=o||{};
    const orgs = o.orgs || RQ.CANON.ORGS;
    const children = o.children || RQ.CANON.CHILDREN;
    const byName = Object.fromEntries(orgs.map(x=>[x.n,x]));
    const size = o.size || canvas.width || 440;
    const orbit = o.orbit!=null?o.orbit:2.1;
    const childScale = o.childScale!=null?o.childScale:0.5;
    const EXT = RQ.extentOf(children, o.name, orbit, childScale);
    const inst = {
      cv:canvas, ctx:canvas.getContext('2d'), name:o.name,
      orgs, children, byName,
      observed: o.observed === true, // External observations never manufacture votes or verdicts.
      size, CAM:8, F:0.40*size*8,
      orbit, childScale,
      tetherEnd: o.tetherEnd!=null?o.tetherEnd:Math.min(1.64, orbit-childScale-0.03),
      ink: o.inkScale!=null?o.inkScale:1,   /* stroke-weight scale: 1 = album, ~0.45 = talisman */
      beadAt: o.beadAt!=null?o.beadAt:7,
      dpr: !!o.dpr, dprNow:0,
      scale: o.fitReach ? o.fitReach/(0.40*size*EXT) : (o.extentScale!=null?o.extentScale:1.12)/EXT,
      yaw0: o.yaw0!=null?o.yaw0:0.9, spin: o.spin!=null?o.spin:0.00030, pitch:-0.16,
      W: o.W||2600, LAT:150, MEAN:650, PMISS:0.10, PKT:550,
      waveT: o.waveT!=null?o.waveT:4500, waveLead: o.waveLead!=null?o.waveLead:300,
      waveExp: o.waveExp!=null?o.waveExp:0.65,
      flashDur: o.flashDur!=null?o.flashDur:700,
      solvFrac: o.solvFrac!=null?o.solvFrac:0.5, solvDur: o.solvDur!=null?o.solvDur:650,
      idleMin: o.idleMin!=null?o.idleMin:2200, idleRand: o.idleRand!=null?o.idleRand:6500,
      bootDelay: o.bootDelay!=null?o.bootDelay:700,
      fpsCap: o.fpsCap||0,
      veiled: o.veiled||null, cullOffscreen: !!o.cullOffscreen,
      onChip: o.onChip||null, onStatus: o.onStatus||null,
      rnd: mkRnd(o.seed!=null?o.seed:1077),
      nodes: RQ.subtreeOf(children,o.name,0,null,null,[]),
      st:{}, phase:'idle', tNext:null, t0:0,
      wave:null, flash:null, waveNow:0,
      bursts:[], solvAt:0, solvStarted:false,
      events:[], parts:[], rings:[], animT:0, lastPaint:0, lastStat:'',
    };
    inst.maxD=Math.max(...inst.nodes.map(n=>n.depth));
    inst.maxR=inst.scale*EXT*1.02; /* world radius the IMPERIUM front must reach */
    for(const n of inst.nodes){
      const org=byName[n.name], b=inst.observed ? {pv:new Array(12).fill(null),hv:new Array(20).fill(null)} : RQ.bootVotes(org);
      inst.st[n.name]={pv:b.pv, hv:b.hv, sealed:null, last:inst.observed||org.v==='PENDET'?null:org.v, alba:false};
    }
    if(!inst.dpr){canvas.width=size;canvas.height=size;}
    INSTANCES.push(inst);
    if(!tickerOn){tickerOn=true;requestAnimationFrame(tick);}
    return inst;
  };
  RQ.unmount=function(inst){const i=INSTANCES.indexOf(inst);if(i>=0)INSTANCES.splice(i,1);};

  function setChip(t,txt){if(t.onChip)t.onChip(txt);}

  function statusText(t,now){
    if(t.observed)return 'Observed work';
    if(t.phase==='voting'){
      const el=now-t.t0;
      if(el<520)return 'PROPOSITIO · rogatio nova';
      const sOpen=Math.min(Math.floor(el/t.W),t.maxD);
      const depth=t.maxD-sOpen;
      const rem=Math.max(0,(sOpen+1)*t.W-el)/1000;
      return 'SUFFRAGIA · '+ROMAN_D[depth]+' · '+rem.toFixed(1)+'s';
    }
    if(t.phase==='imperium')return 'IMPERIUM · edictum radiat';
    if(t.solvStarted&&t.wave)return 'SOLUTIO · in album reditus';
    return 'OTIUM · actum stat';
  }

  /* a new proposal: reset the mosaic, schedule every chamber's votes.
     Leaves-first: deepest stratum opens at t=0, the root last. Bound seats
     never get an ordinary vote; their voice arrives as the child's verdict. */
  function planSession(t,now){
    const rnd=t.rnd;
    t.t0=now; t.events=[]; t.phase='voting';
    t.wave=null; t.flash=null; t.waveNow=0; /* the wipe: white is the first frame of the new propositio */
    t.bursts=[]; t.solvAt=0; t.solvStarted=false;
    setChip(t,'SUFFRAGIUM');
    for(const n of t.nodes){
      const s=t.st[n.name], o=t.byName[n.name];
      if(s.sealed){s.last=s.sealed; s.sealed=null}
      s.pv.fill(null); s.hv.fill(null); s.alba=false;
      const start=(t.maxD-n.depth)*t.W;
      const bound=new Set((t.children[n.name]||[]).map(c=>c.seat));
      const jit=v=>Math.max(0,v+((rnd()*3|0)-1));
      const seats=[]; for(let k=0;k<12;k++)if(!bound.has(k))seats.push(k);
      for(let k=seats.length-1;k>0;k--){const j=(rnd()*(k+1))|0; const q=seats[k];seats[k]=seats[j];seats[j]=q}
      let si=0;
      const pput=(count,v)=>{for(let k=0;k<count&&si<seats.length;k++,si++){
        if(rnd()<t.PMISS)continue; /* a missed vote consumes the seat: absens at close */
        t.events.push({t:start+t.LAT-Math.log(1-rnd())*t.MEAN, node:n.name, kind:'pent', i:seats[si], v});
      }};
      pput(jit(o.py),'yes'); pput(jit(o.pn),'no'); if(o.pa)pput(o.pa,'abstain');
      const hseq=[]; for(let k=0;k<20;k++)hseq.push(k);
      for(let k=19;k>0;k--){const j=(rnd()*(k+1))|0; const q=hseq[k];hseq[k]=hseq[j];hseq[j]=q}
      let hi=0;
      const hput=(count,v)=>{for(let k=0;k<count&&hi<20;k++,hi++){
        if(rnd()<t.PMISS)continue;
        t.events.push({t:start+t.LAT-Math.log(1-rnd())*t.MEAN, node:n.name, kind:'hex', i:hseq[hi], v});
      }};
      hput(jit(o.hy),'gold'); hput(jit(o.hn),'red');
      t.events.push({t:start+t.W, node:n.name, kind:'close'});
    }
    t.events.sort((a,b)=>a.t-b.t);
  }

  /* fenestra clausa: the silent go absens, the gate speaks, the chamber seals.
     VII/XII on the seats AND the fasces majority — both arms or no law. */
  function closeNode(t,name,now){
    const s=t.st[name]; if(s.sealed)return;
    for(let i=0;i<12;i++)if(s.pv[i]===null)s.pv[i]='absens';
    for(let i=0;i<20;i++)if(s.hv[i]===null)s.hv[i]='absens';
    let yes=0,no=0,gold=0,red=0;
    for(const v of s.pv){if(v==='yes')yes++; else if(v==='no')no++}
    for(const v of s.hv){if(v==='gold')gold++; else if(v==='red')red++}
    const verdict= yes>=7&&gold>red ? 'RATUM'
      : (no>=7||(yes<7&&gold<=red)) ? 'REIECTUM' : 'DISSENSIO';
    s.sealed=verdict;
    const n=t.nodes.find(x=>x.name===name);
    if(n.parent){
      t.parts.push({pkt:true, from:name, toNode:n.parent, seat:n.seat,
        v:RQ.V2VOTE[verdict], vc:RQ.VERDICT_COLOR[verdict], born:now, dur:t.PKT});
    }else{
      /* the radix has spoken: FULGOR blinds the viewport at the seal
         instant, then the IMPERIUM wave is born and radiates the verdict
         spherically through every organ of Rome */
      setChip(t,verdict);
      t.phase='imperium';
      t.flash={born:now};
      t.wave={born:now+t.waveLead, col:RQ.VERDICT_COLOR[verdict], v:verdict};
    }
  }

  function update(t,now){
    if(t.observed)return; // Keep the canonical motion; only the source may supply activity.
    if(t.phase==='idle'){
      if(t.tNext===null)t.tNext=now+t.bootDelay+t.rnd()*1600;
      solvoStep(t,now);
      if(now>=t.tNext)planSession(t,now);
      return;
    }
    if(t.phase==='voting'){
      const el=now-t.t0;
      while(t.events.length&&t.events[0].t<=el){
        const e=t.events.shift();
        if(e.kind==='close')closeNode(t,e.node,now);
        else t.parts.push({node:e.node, kind:e.kind, i:e.i, v:e.v, born:now,
          dur:300+t.rnd()*170, ang:t.rnd()*6.283, elv:(t.rnd()*2-1)*1.1});
      }
    }else if(t.phase==='imperium'){
      /* imperium ends when the front has reached the outermost hamlet and
         every packet has landed; clean-reset law still holds: the tree KEEPS
         the imperial color through otium, the wipe only at next propositio */
      if(!t.parts.length&&t.wave&&now>=t.wave.born+t.waveT+400){
        t.phase='idle'; t.tNext=now+t.idleMin+t.rnd()*t.idleRand;
        t.solvAt=now+(t.tNext-now)*t.solvFrac; t.solvStarted=false;
      }
    }
  }

  /* SOLUTIO: the counter-rite, ONE instant. Halfway through otium every
     chamber detonates its own concentric micro-burst SIMULTANEOUSLY —
     67 shells born on the same frame, each reaching only a little past its
     own chamber. Reach scales with the chamber, so every front crosses its
     own surface at the same normalized beat: the whole tree is consumed
     from verdict color back to white in a single synchronized bloom.
     Paint only: pv/hv/sealed stay untouched, the record is not the color. */
  function nodeScale(t,depth){let s=t.scale;for(let i=0;i<depth;i++)s*=t.childScale;return s}
  function solvoStep(t,now){
    if(t.solvAt&&!t.solvStarted&&t.wave&&now>=t.solvAt){
      t.solvStarted=true;
      for(const n of t.nodes){
        const own=nodeScale(t,n.depth);
        t.bursts.push({node:n.name, born:now, dur:t.solvDur, R:own*2.4, own});
      }
      if(t.tNext!==null)t.tNext=Math.max(t.tNext, now+t.solvDur+900);
    }
    if(!t.solvStarted)return;
    for(let i=t.bursts.length-1;i>=0;i--){
      const b=t.bursts[i], k=(now-b.born)/b.dur;
      const r=b.R*Math.pow(clamp(k,0,1),0.7);
      /* the front exits its own chamber: the color is consumed */
      if(r>=b.own*1.05)t.st[b.node].alba=true;
      if(k>=1)t.bursts.splice(i,1);
    }
    if(t.wave&&!t.bursts.length){
      let all=true;
      for(const n of t.nodes)if(!t.st[n.name].alba){all=false;break}
      if(all)t.wave=null; /* the imperial override released: Rome rests in album */
    }
  }

  /* per-frame layout of every chamber in the subtree (offsets track the spin) */
  function layoutOrg(t,LP,name,offset,scale,spin,at){
    LP[name]={off:offset, scale, spin};
    for(const c of (t.children[name]||[])){
      const n0=GEO.pents[c.seat].normal;
      const nl=spin?rotP(n0,spin,spin*0.6):n0;
      const anchor=[offset[0]+nl[0]*t.orbit*scale, offset[1]+nl[1]*t.orbit*scale, offset[2]+nl[2]*t.orbit*scale];
      layoutOrg(t,LP,c.to,anchor,scale*t.childScale,(c.to.length*1.7+c.seat)*0.9+at*0.00045,at);
    }
  }

  function drawNode(jobs,t,LP,name,camYaw,camPitch){
    const ctx=t.ctx, SIZE=t.size, CAM=t.CAM, F=t.F;
    const proj=(p)=>{const s=F/(p[2]+CAM);return [SIZE/2+p[0]*s,SIZE/2-p[1]*s]};
    const {off,scale,spin}=LP[name]; const s=t.st[name];
    /* IMPERIUM override: once the blast front has swept past this chamber
       it wears Rome's verdict, whatever its own chamber sealed. SOLUTIO
       (alba) wins over everything: a whitened chamber is at rest. */
    const swept=t.wave&&Math.hypot(off[0],off[1],off[2])<=t.waveNow;
    const flat=s.alba?null:(swept?t.wave.col:(s.sealed?RQ.VERDICT_COLOR[s.sealed]:null));
    /* LOD law: a chamber projected under beadAt px is a bead — the deep
       leaves read as dust grains, honestly, not as 32 faces */
    const offR=rotP(off,camYaw,camPitch);
    const nrs=scale*F/(offR[2]+CAM);
    if(nrs<t.beadAt){
      const pc=proj(offR);
      const col=flat||'#E6DFCE';
      jobs.push({z:offR[2],draw(){
        ctx.beginPath();ctx.arc(pc[0],pc[1],Math.max(1.2,nrs),0,6.283);
        ctx.fillStyle=col;ctx.fill();
        ctx.lineWidth=1;ctx.strokeStyle='rgba(23,20,17,.5)';ctx.stroke();
      }});
    }else
    for(const [type,faces] of [['pent',GEO.pents],['hex',GEO.hexes]]){
      faces.forEach((f,idx)=>{
        const world=f.verts.map(p=>{
          let q=spin?rotP(p,spin,spin*0.6):p;
          q=[q[0]*scale+off[0],q[1]*scale+off[1],q[2]*scale+off[2]];
          return rotP(q,camYaw,camPitch);
        });
        let ctr=[0,0,0];world.forEach(p=>{ctr[0]+=p[0];ctr[1]+=p[1];ctr[2]+=p[2]});
        ctr=ctr.map(v=>v/world.length);
        const nl=spin?rotP(f.normal,spin,spin*0.6):f.normal;
        const nw=rotP(nl,camYaw,camPitch);
        const pts=world.map(p=>proj(p));
        const lam=0.72+0.4*Math.max(0,nw[0]*LIGHT[0]+nw[1]*LIGHT[1]+nw[2]*LIGHT[2]);
        const base= flat ? flat
          : type==='pent' ? ((!s.alba&&RQ.VOTE_COLOR[s.pv[idx]])||(idx%2?RQ.COLORS.unsworn:RQ.COLORS.vacantP))
          : ((!s.alba&&RQ.HEX_COLOR[s.hv[idx]])||(idx%3===0?'#F3EEE4':'#FBF8F1'));
        const fill=shade(base,lam);
        const lw=(name===t.name?2.2:1.5)*t.ink;
        jobs.push({z:ctr[2],draw(){
          ctx.beginPath();
          pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
          ctx.closePath();
          ctx.fillStyle=fill; ctx.fill();
          ctx.lineWidth=lw; ctx.strokeStyle='rgba(23,20,17,.55)'; ctx.stroke();
        }});
      });
    }
    for(const c of (t.children[name]||[])){
      const n0=GEO.pents[c.seat].normal;
      const nl=spin?rotP(n0,spin,spin*0.6):n0;
      const A=rotP([off[0]+nl[0]*1.02*scale,off[1]+nl[1]*1.02*scale,off[2]+nl[2]*1.02*scale],camYaw,camPitch);
      const B=rotP([off[0]+nl[0]*t.tetherEnd*scale,off[1]+nl[1]*t.tetherEnd*scale,off[2]+nl[2]*t.tetherEnd*scale],camYaw,camPitch);
      const pa=proj(A), pb=proj(B);
      const cs=t.st[c.to];
      let tint=cs.sealed?RQ.VERDICT_COLOR[cs.sealed]:cs.last?RQ.VERDICT_COLOR[cs.last]:'#C4B9A2';
      const co=LP[c.to].off;
      if(cs.alba)tint='#C4B9A2';
      else if(t.wave&&Math.hypot(co[0],co[1],co[2])<=t.waveNow)tint=t.wave.col;
      const dw=2*t.ink, dash=Math.max(2,Math.round(7*t.ink));
      jobs.push({z:(A[2]+B[2])/2,draw(){
        ctx.strokeStyle=tint; ctx.globalAlpha=0.55; ctx.lineWidth=dw;
        ctx.setLineDash([dash,dash]);
        ctx.beginPath();ctx.moveTo(pa[0],pa[1]);ctx.lineTo(pb[0],pb[1]);ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha=1;
      }});
      drawNode(jobs,t,LP,c.to,camYaw,camPitch);
    }
  }

  /* law is not paint: a landing commits whether or not anyone is looking */
  function commitLanding(t,p){
    if(p.pkt){t.st[p.toNode].pv[p.seat]=p.v; return p.vc}
    const s=t.st[p.node];
    if(s.sealed)return '#A79A82'; /* serum: landed after the seal, not counted */
    if(p.kind==='pent')s.pv[p.i]=p.v; else s.hv[p.i]=p.v;
    return p.kind==='pent'?RQ.VOTE_COLOR[p.v]:RQ.HEX_COLOR[p.v];
  }

  function drawTile(t,now){
    const ctx=t.ctx, SIZE=t.size, CAM=t.CAM, F=t.F;
    const proj=(p)=>{const s=F/(p[2]+CAM);return [SIZE/2+p[0]*s,SIZE/2-p[1]*s]};
    const yaw=t.yaw0+t.animT*t.spin, pitch=t.pitch;
    ctx.clearRect(0,0,SIZE,SIZE);
    /* IMPERIUM front position: blast-decelerating (waveExp<1) — quick out
       of the radix, then a visible crawl through the orbits toward the
       hamlets; clamps at maxR and holds imperial through all of otium */
    t.waveNow=t.wave?t.maxR*Math.pow(clamp((now-t.wave.born)/t.waveT,0,1),t.waveExp):0;
    const LP={};
    layoutOrg(t,LP,t.name,[0,0,0],t.scale,0,t.animT);
    const jobs=[];
    drawNode(jobs,t,LP,t.name,yaw,pitch);
    jobs.sort((a,b)=>b.z-a.z);
    for(const j of jobs)j.draw();

    /* particles: born on the containing sphere (1.7x), law commits at 1.02x.
       Verdict packets ride from the sealed child to the parent's bound seat. */
    for(let k=t.parts.length-1;k>=0;k--){
      const p=t.parts[k], kk=(now-p.born)/p.dur;
      let A,B,scl,col;
      if(p.pkt){
        const Lf=LP[p.from], Lt=LP[p.toNode];
        const n0=GEO.pents[p.seat].normal;
        const nl=Lt.spin?rotP(n0,Lt.spin,Lt.spin*0.6):n0;
        B=[Lt.off[0]+nl[0]*1.02*Lt.scale, Lt.off[1]+nl[1]*1.02*Lt.scale, Lt.off[2]+nl[2]*1.02*Lt.scale];
        const d=[B[0]-Lf.off[0],B[1]-Lf.off[1],B[2]-Lf.off[2]];
        const dl=Math.hypot(d[0],d[1],d[2])||1;
        A=[Lf.off[0]+d[0]/dl*1.05*Lf.scale, Lf.off[1]+d[1]/dl*1.05*Lf.scale, Lf.off[2]+d[2]/dl*1.05*Lf.scale];
        scl=Lt.scale; col=p.vc;
      }else{
        const L=LP[p.node];
        const dir=[Math.cos(p.elv)*Math.cos(p.ang), Math.sin(p.elv), Math.cos(p.elv)*Math.sin(p.ang)];
        A=[L.off[0]+dir[0]*1.7*L.scale, L.off[1]+dir[1]*1.7*L.scale, L.off[2]+dir[2]*1.7*L.scale];
        B=[L.off[0]+dir[0]*1.02*L.scale, L.off[1]+dir[1]*1.02*L.scale, L.off[2]+dir[2]*1.02*L.scale];
        scl=L.scale; col=p.kind==='pent'?RQ.VOTE_COLOR[p.v]:RQ.HEX_COLOR[p.v];
      }
      const Br=rotP(B,yaw,pitch);
      const rs=scl*F/(Br[2]+CAM);
      const P=r=>{
        const w=[A[0]+(B[0]-A[0])*r, A[1]+(B[1]-A[1])*r, A[2]+(B[2]-A[2])*r];
        const rw=rotP(w,yaw,pitch);
        return proj(rw);
      };
      if(kk>=1){
        const q=P(1);
        col=commitLanding(t,p);
        t.rings.push({x:q[0],y:q[1],col,rs,born:now});
        t.parts.splice(k,1); continue;
      }
      const a=P(kk), b=P(Math.max(0,kk-0.18));
      ctx.strokeStyle=col; ctx.globalAlpha=p.pkt?.5:.22; ctx.lineWidth=(p.pkt?2:1.2)*t.ink;
      ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(a[0],a[1]);ctx.stroke();
      ctx.globalAlpha=p.pkt?1:.9;
      ctx.fillStyle=col;
      ctx.beginPath();ctx.arc(a[0],a[1],Math.max(1.8*t.ink,rs*0.05),0,6.283);ctx.fill();
      ctx.globalAlpha=1;
    }
    for(let k=t.rings.length-1;k>=0;k--){
      const r=t.rings[k], kr=(now-r.born)/240;
      if(kr>=1){t.rings.splice(k,1);continue}
      ctx.strokeStyle=r.col; ctx.globalAlpha=.4*(1-kr); ctx.lineWidth=2*t.ink;
      ctx.beginPath();ctx.arc(r.x,r.y,Math.max(2,r.rs*(0.14+kr*0.4)),0,6.283);ctx.stroke();
      ctx.globalAlpha=1;
    }

    /* SOLUTIO shells: the micro-bursts of the release, parchment glass with
       a white rim, each centered on its detonating chamber */
    for(const b of t.bursts){
      const L=LP[b.node]; if(!L)continue;
      const bk=clamp((now-b.born)/b.dur,0,1);
      if(bk<=0||bk>=1)continue;
      const r=b.R*Math.pow(bk,0.7);
      const C=rotP(L.off,yaw,pitch);
      const pc=proj(C), prs=Math.max(1.5,r*F/(C[2]+CAM));
      const g=ctx.createRadialGradient(pc[0],pc[1],prs*0.62,pc[0],pc[1],prs);
      g.addColorStop(0,'rgba(0,0,0,0)');
      g.addColorStop(0.7,`rgba(255,255,255,${(0.30*(1-bk)).toFixed(3)})`);
      g.addColorStop(1,hexA('#C4B9A2',0.28*(1-bk)));
      ctx.fillStyle=g;
      ctx.beginPath();ctx.arc(pc[0],pc[1],prs,0,6.283);ctx.fill();
      ctx.strokeStyle='#FFFFFF'; ctx.globalAlpha=0.7*(1-bk);
      ctx.lineWidth=Math.max(0.8,2.2*t.ink);
      ctx.beginPath();ctx.arc(pc[0],pc[1],prs,0,6.283);ctx.stroke();
      ctx.strokeStyle='rgba(23,20,17,.35)'; ctx.globalAlpha=(1-bk);
      ctx.lineWidth=Math.max(0.5,0.8*t.ink);
      ctx.beginPath();ctx.arc(pc[0],pc[1],prs*1.02,0,6.283);ctx.stroke();
      ctx.globalAlpha=1;
    }

    /* IMPERIUM shell: the visible spherical front, verdict-colored glass
       with a white-hot rim, drawn only while the blast is still travelling */
    if(t.wave){
      const wk=clamp((now-t.wave.born)/t.waveT,0,1);
      if(wk>0&&wk<1){
        const rs=t.waveNow*F/CAM, cx=SIZE/2, cy=SIZE/2;
        const g=ctx.createRadialGradient(cx,cy,Math.max(0,rs*0.80),cx,cy,rs);
        g.addColorStop(0,'rgba(0,0,0,0)');
        g.addColorStop(0.72,hexA(t.wave.col,0.10*(1-wk*0.5)));
        g.addColorStop(1,hexA(t.wave.col,0.34*(1-wk*0.55)));
        ctx.fillStyle=g;
        ctx.beginPath();ctx.arc(cx,cy,rs,0,6.283);ctx.fill();
        ctx.strokeStyle=t.wave.col; ctx.globalAlpha=0.65*(1-wk*0.7);
        ctx.lineWidth=Math.max(1,(5-3.5*wk)*t.ink*2);
        ctx.beginPath();ctx.arc(cx,cy,rs,0,6.283);ctx.stroke();
        ctx.strokeStyle='#FFFFFF'; ctx.globalAlpha=0.35*(1-wk);
        ctx.lineWidth=Math.max(0.6,1.6*t.ink);
        ctx.beginPath();ctx.arc(cx,cy,rs*0.985,0,6.283);ctx.stroke();
        ctx.globalAlpha=1;
      }
    }

    /* FULGOR: the seal instant blinds the viewport, white-hot core tinted
       with the verdict, risen in a blink and decaying like an afterimage */
    if(t.flash){
      const fk=(now-t.flash.born)/t.flashDur;
      if(fk>=1)t.flash=null;
      else{
        const a=fk<0.16?fk/0.16:Math.pow(1-(fk-0.16)/0.84,1.7);
        const cx=SIZE/2, cy=SIZE/2, R=SIZE*(0.42+0.5*fk);
        const g=ctx.createRadialGradient(cx,cy,0,cx,cy,R);
        g.addColorStop(0,`rgba(255,255,255,${(0.95*a).toFixed(3)})`);
        g.addColorStop(0.45,hexA(t.wave?t.wave.col:'#FFFFFF',0.55*a));
        g.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle=g; ctx.fillRect(0,0,SIZE,SIZE);
        ctx.fillStyle=`rgba(255,255,255,${(0.50*a).toFixed(3)})`;
        ctx.fillRect(0,0,SIZE,SIZE);
      }
    }
  }

  function paintInst(t,now){
    t.lastPaint=now;
    if(t.dpr){
      /* DPR CAP (Sept 26 2026, the same cap swarmgov-wall-engine.js keeps as dprMax 2: an uncapped store on a 3x display is 2.25x the pixels of a 2x one for nothing the eye reads) */
      const d=Math.min(2,Math.max(1,window.devicePixelRatio||1));
      if(d!==t.dprNow){t.dprNow=d;t.cv.width=t.size*d;t.cv.height=t.size*d;}
      t.ctx.setTransform(t.dprNow,0,0,t.dprNow,0,0);
    }
    drawTile(t,now);
  }

  function tick(now){
    if(LASTF&&now-LASTF>2500){
      /* resumed from suspension: abort mid-flight sessions cleanly instead
         of draining them into an instant pathological seal */
      for(const t of INSTANCES){
        if(t.phase!=='idle'){
          t.events.length=0; t.parts.length=0; t.rings.length=0;
          t.wave=null; t.flash=null; t.waveNow=0;
          t.phase='idle'; t.tNext=now+900+t.rnd()*2600;
          const lv=t.st[t.name].sealed||t.st[t.name].last;
          setChip(t,lv||'PENDET');
        }
      }
    }
    const dt=LASTF?now-LASTF:0;
    LASTF=now;
    for(const t of INSTANCES){
      update(t,now);
      t.animT=now-(t.animFrom??=now);   /* THE PAINT LAW: the clock never stops, no eco modes; THE FIRE: a lookup of the time since its first picture */
      let veiled=t.veiled?t.veiled():false;
      if(!veiled&&t.cullOffscreen){
        const rect=t.cv.getBoundingClientRect();
        veiled=!(rect.bottom>-60&&rect.top<innerHeight+60);
      }
      if(veiled){
        /* unseen: the session continues, landings commit, nothing paints */
        for(let k=t.parts.length-1;k>=0;k--){
          const p=t.parts[k];
          if((now-p.born)/p.dur>=1){commitLanding(t,p); t.parts.splice(k,1)}
        }
        t.rings.length=0;
      }else if(!t.fpsCap||now-t.lastPaint>=t.fpsCap){
        paintInst(t,now);
      }
      if(t.onStatus){
        const stx=statusText(t,now);
        if(stx!==t.lastStat){t.lastStat=stx;t.onStatus(stx);}
      }
    }
    requestAnimationFrame(tick);
  }
})();
