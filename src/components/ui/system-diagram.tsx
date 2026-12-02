import type { ReactNode } from 'react'

type System = 'OpsPilot' | 'GulfKnowledge' | 'EvalForge' | 'Tender Intelligence'

function Box({x,y,w=170,h=76,title,detail,accent=false}:{x:number,y:number,w?:number,h?:number,title:string,detail?:string,accent?:boolean}){
  return <g className={accent?'diagram-node diagram-node--accent':'diagram-node'}>
    <rect x={x} y={y} width={w} height={h} rx="4"/>
    <text className="diagram-title" x={x+14} y={y+30}>{title}</text>
    {detail&&<text className="diagram-detail" x={x+14} y={y+52}>{detail}</text>}
  </g>
}

function Wire({d,step=0,feedback=false}:{d:string,step?:number,feedback?:boolean}){
  const begin=`${step*2}s`
  return <g className={feedback?'diagram-wire diagram-wire--feedback':'diagram-wire'}>
    <path d={d} markerEnd="url(#diagram-arrow)"/>
    <circle className="diagram-packet" r="5">
      <animateMotion path={d} dur="12s" begin={begin} repeatCount="indefinite" keyTimes="0;0.15;1" keyPoints="0;1;1" calcMode="linear"/>
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.01;0.14;0.15;1" dur="12s" begin={begin} repeatCount="indefinite"/>
    </circle>
  </g>
}

function Label({x,y,children}:{x:number,y:number,children:ReactNode}){
  return <text className="diagram-label" x={x} y={y}>{children}</text>
}

const gearPoints=Array.from({length:24},(_,i)=>{
  const angle=(i*Math.PI)/12-Math.PI/2
  const radius=i%3===0||i%3===1?23:17
  return `${(Math.cos(angle)*radius).toFixed(1)},${(Math.sin(angle)*radius).toFixed(1)}`
}).join(' ')

function Gear({x,y}:{x:number,y:number}){
  return <g transform={`translate(${x} ${y})`} className="diagram-gear-assembly">
    <circle className="diagram-gear-halo" r="31"/>
    <g className="diagram-gear">
      <polygon points={gearPoints}/><circle r="8"/><circle className="diagram-gear-core" r="3"/>
    </g>
  </g>
}

function PolygonSignal({x,y}:{x:number,y:number}){
  return <g transform={`translate(${x} ${y})`} className="diagram-polygon-signal">
    <polygon points="0,-17 15,-8 15,8 0,17 -15,8 -15,-8"/>
    <circle r="4"/>
  </g>
}

function OpsPilot(){return <>
  <Label x={34} y={82}>01 / OBSERVE</Label><Label x={346} y={82}>02 / INVESTIGATE</Label><Label x={628} y={82}>03 / ACT</Label>
  <Box x={34} y={112} w={180} title="Metrics" detail="error rate / latency"/>
  <Box x={34} y={212} w={180} title="Logs" detail="exceptions / timeouts"/>
  <Box x={34} y={312} w={180} title="Traces" detail="request spans"/>
  <Box x={34} y={412} w={180} title="Deployments" detail="release changes"/>
  <Box x={332} y={188} w={190} h={88} title="Signal correlation" detail="align by time + service" accent/>
  <Box x={332} y={324} w={190} h={88} title="Root cause agent" detail="evidence + hypothesis"/>
  <Box x={608} y={188} w={170} h={88} title="Approval gate" detail="engineer confirms" accent/>
  <Box x={608} y={324} w={170} h={88} title="Safe remediation" detail="rollback / runbook"/>
  <Wire d="M214 150 H272 V232 H332"/><Wire d="M214 250 H332"/><Wire d="M214 350 H272 V232"/><Wire d="M214 450 H272 V232"/>
  <Wire d="M427 276 V324" step={1}/><Wire d="M522 368 H565 V232 H608" step={2}/><Wire d="M693 276 V324" step={3}/>
  <Wire d="M608 368 H557 V505 H427 V412" step={4} feedback/>
  <Gear x={272} y={232}/><PolygonSignal x={693} y={300}/>
  <Label x={345} y={466}>Grounded recommendation</Label><Label x={587} y={492}>Verify recovery ↺</Label>
  </>}

function GulfKnowledge(){return <>
  <Label x={34} y={82}>DOCUMENT PIPELINE</Label><Label x={334} y={82}>HYBRID RETRIEVAL</Label><Label x={620} y={82}>GROUNDED ANSWER</Label>
  <Box x={34} y={140} w={186} title="Arabic sources" detail="OCR / normalization"/>
  <Box x={34} y={326} w={186} title="English sources" detail="parse / metadata"/>
  <Box x={310} y={140} w={190} title="Keyword index" detail="exact terminology"/>
  <Box x={310} y={326} w={190} title="Vector index" detail="semantic similarity"/>
  <Box x={572} y={126} w={192} title="Rerank evidence" detail="bilingual relevance" accent/>
  <Box x={572} y={253} w={192} title="Permission filter" detail="authorized passages"/>
  <Box x={572} y={380} w={192} title="Answer + cites" detail="sentence-level sources" accent/>
  <Wire d="M220 178 H310"/><Wire d="M220 364 H310"/>
  <Wire d="M220 178 H262 V364 H310"/><Wire d="M220 364 H262 V178 H310"/>
  <Wire d="M500 178 H540 V164 H572" step={1}/><Wire d="M500 364 H540 V164 H572" step={1}/>
  <Wire d="M668 202 V253" step={2}/><Wire d="M668 329 V380" step={3}/>
  <Gear x={540} y={164}/><PolygonSignal x={668} y={354}/>
  <Label x={335} y={475}>QUERY → retrieve → rerank → authorize → cite</Label>
  </>}

function EvalForge(){return <>
  <Label x={35} y={82}>TEST INPUTS</Label><Label x={300} y={82}>MODEL × PROMPT MATRIX</Label><Label x={629} y={82}>RELEASE DECISION</Label>
  <Box x={35} y={160} w={180} title="Golden dataset" detail="expected outcomes" accent/>
  <Box x={35} y={300} w={180} title="Prompt versions" detail="candidate changes"/>
  <rect className="diagram-matrix" x="285" y="129" width="282" height="326" rx="4"/>
  <Label x={303} y={157}>GROUND</Label><Label x={392} y={157}>SAFETY</Label><Label x={483} y={157}>COST</Label>
  {[0,1,2].map(row=><g key={row}>
    <Label x={304} y={210+row*83}>M{row+1}</Label>
    {[0,1,2].map(col=><g key={col} className={row===1&&col===0?'diagram-score diagram-score--focus':'diagram-score'}><rect x={348+col*70} y={184+row*83} width="56" height="44" rx="3"/><text x={376+col*70} y={212+row*83} textAnchor="middle">TEST</text></g>)}
  </g>)}
  <Box x={614} y={150} w={166} title="Trace failures" detail="inspect tool calls"/>
  <Box x={614} y={300} w={166} title="Regression gate" detail="approve / reject" accent/>
  <Wire d="M215 198 H250 V265 H285"/><Wire d="M215 338 H250 V265 H285"/>
  <Wire d="M567 240 H592 V188 H614" step={1}/><Wire d="M567 340 H614" step={1}/>
  <Wire d="M697 226 V300" step={2}/><Wire d="M614 338 H590 V496 H150 V376" step={3} feedback/>
  <Gear x={250} y={265}/><PolygonSignal x={592} y={340}/>
  <Label x={288} y={480}>Concept workflow · failed cases return to the dataset</Label>
  </>}

function Tender(){return <>
  <Label x={34} y={82}>01 / INGEST</Label><Label x={268} y={82}>02 / STRUCTURE</Label><Label x={487} y={82}>03 / MATCH</Label><Label x={679} y={82}>04 / VALIDATE</Label>
  <Box x={34} y={150} w={176} title="Tender pack" detail="PDF / DOCX / tables"/>
  <Box x={34} y={352} w={176} title="Company profile" detail="services / past work"/>
  <Box x={258} y={150} w={182} title="Extract criteria" detail="scope / dates / rules" accent/>
  <Box x={258} y={352} w={182} title="Retrieve proof" detail="capability + records"/>
  <path className="diagram-decision" d="M475 260 L520 220 H580 L625 260 V350 L580 390 H520 L475 350 Z"/>
  <text className="diagram-title" x="550" y="309" textAnchor="middle">Match</text><text className="diagram-detail" x="550" y="331" textAnchor="middle">criteria ↔ proof</text>
  <Box x={680} y={130} w={106} h={72} title="Eligible" detail="covered" accent/>
  <Box x={680} y={269} w={106} h={72} title="Review" detail="gaps / risk"/>
  <Box x={680} y={408} w={106} h={72} title="Cited" detail="brief" accent/>
  <Wire d="M210 188 H258"/><Wire d="M210 390 H258"/>
  <Wire d="M440 188 H458 V270 H475" step={1}/><Wire d="M440 390 H458 V340 H475" step={1}/>
  <Wire d="M625 270 H650 V166 H680" step={2}/><Wire d="M625 305 H680" step={2}/><Wire d="M625 340 H650 V444 H680" step={2}/>
  <Gear x={550} y={255}/>
  <Label x={32} y={492}>Tender criteria + company proof → fit decision + source-linked brief.</Label>
  </>}

const diagrams:Record<System,()=>ReactNode>={OpsPilot,GulfKnowledge,EvalForge,'Tender Intelligence':Tender}

export default function SystemDiagram({system}:{system:System}){
  const Diagram=diagrams[system]
  return <svg className="system-diagram" viewBox="0 0 800 550" role="img" aria-label={`${system} internal workflow diagram`} preserveAspectRatio="xMidYMid meet">
    <defs><marker id="diagram-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L7 3.5 L0 7 Z"/></marker></defs>
    <rect className="diagram-ground" width="800" height="550"/>
    <path className="diagram-grid" d="M0 100H800 M0 200H800 M0 300H800 M0 400H800 M0 500H800 M100 0V550 M200 0V550 M300 0V550 M400 0V550 M500 0V550 M600 0V550 M700 0V550"/>
    <Diagram/>
    <text className="diagram-footer" x="34" y="530">{system.toUpperCase()} / SYSTEM FLOW</text>
  </svg>
}
