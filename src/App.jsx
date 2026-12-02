import { useState } from 'react';
import { Plane, ArrowRight, Menu, X, ClipboardCheck, Monitor, Brain, Sliders, ShieldCheck, Layers } from 'lucide-react';
import Survey from './Survey';
const services=[
{icon:ClipboardCheck,title:'Experimental T&E',text:'Test strategy, experimental design, requirements, planning, analysis and technical reporting.',out:'Evidence that supports engineering decisions.'},
{icon:Monitor,title:'HMI, HCI & ergonomics',text:'Independent evaluation and design guidance for cockpits, ground control stations and operator workstations.',out:'Prioritised usability and interface recommendations.'},
{icon:Brain,title:'Human performance',text:'Assessment of workload, situational awareness, decision-making and human interaction with automation.',out:'A clearer understanding of operator performance.'},
{icon:Sliders,title:'Handling qualities & control',text:'Independent assessment of aircraft handling qualities and human interaction with flight control interfaces, with particular experience in UAS.',out:'Evidence of controllability and human-system limitations.'},
{icon:ShieldCheck,title:'Safety & trial assurance',text:'SORA, Functional Hazard Assessment, MOD Risk-Based Judgement support and independent trial safety reviews.',out:'Proportionate risk assessment and trial readiness.'},
{icon:Layers,title:'Emerging technologies',text:'Human factors evaluation frameworks for AI-enabled systems, advanced automation and complex operator interfaces.',out:'Appropriate assessment methods for emerging technology.'}
];
const stages=[
['Concept or early prototype','Define what needs to be demonstrated.','Requirements review, early human factors review and T&E strategy.','A prioritised evaluation roadmap.'],
['Demonstrating technology','Make your demonstration meaningful and repeatable.','Experimental design, success criteria and evidence requirements.','A structured evaluation plan.'],
['Preparing for a trial','Identify gaps before committing to facility time.','Documentation, readiness and independent safety review.','A trial readiness report.'],
['Improving an interface','Understand what makes the system difficult to use.','HMI, ergonomics, workload and situational awareness evaluation.','Prioritised design recommendations.'],
['Seeking independent evidence','Understand performance and limitations.','Independent analysis, evaluation and technical reporting.','An independent evaluation report.'],
['Ongoing specialist support','Access expertise without a permanent T&E department.','Flexible consultancy and technical review.','A tailored ongoing support arrangement.']
];
const packages=[['T&E readiness review','Gap analysis and recommendations'],['Test strategy','Evaluation roadmap and evidence requirements'],['HMI design review','Usability findings and design recommendations'],['Trial safety review','Independent review of risk and documentation'],['Human performance evaluation','Assessment findings and recommendations'],['Fractional T&E specialist','Flexible ongoing specialist support']];
const section='max-w-7xl mx-auto px-5 sm:px-8 py-20';
const field='w-full bg-white border border-slate-300 rounded-lg p-3 text-[#14263e] focus:outline-none focus:ring-2 focus:ring-[#982038]';
const button='inline-flex items-center justify-center gap-2 bg-[#982038] hover:bg-[#741529] text-white font-bold px-6 py-3 rounded-sm transition-colors';
export default function App(){
 const survey=window.location.pathname==='/survey';
 const [menu,setMenu]=useState(false);
 const [stage,setStage]=useState(0);
 const [interest,setInterest]=useState('');
 const goSurvey=()=>{window.location.assign('/survey')};
 if(survey)return <><div className="bg-slate-50 text-[#14263e] p-3 text-center"><a href="/" className="text-[#982038] underline">Return to Airial Defence T&E</a></div><Survey/></>;
 const enquire=(name)=>{setInterest(name);document.getElementById('enquiry')?.scrollIntoView({behavior:'smooth'});};
 return <div className="bg-white text-slate-700 min-h-screen font-sans selection:bg-red-100 selection:text-[#741529]">
 <header className="sticky top-0 z-50 bg-white/95 border-b border-slate-200 backdrop-blur">
 <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
 <a href="/" className="flex items-center gap-2 text-[#14263e] text-2xl font-bold tracking-tight"><Plane className="text-[#982038] rotate-45"/>AIRIAL<span className="text-[#982038]">.</span></a>
 <div className="hidden lg:flex items-center gap-7 text-sm">{[['Services','services'],['For SMEs','smes'],['Packages','packages'],['About','about']].map(([label,id])=><a key={id} href={'#'+id} className="hover:text-[#982038]">{label}</a>)}<button onClick={goSurvey}>Aerial services</button><a className={button} href="#enquiry">Discuss your project</a></div>
 <button className="lg:hidden p-2" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
 </nav>{menu&&<div className="lg:hidden px-5 pb-5 grid gap-4">{[['Services','services'],['For SMEs','smes'],['Packages','packages'],['About','about'],['Contact','enquiry']].map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}<button className="text-left" onClick={goSurvey}>Aerial services</button></div>}</header>
 <main>
 <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-white to-slate-100">
  <div className={section+' relative grid lg:grid-cols-2 gap-12 items-center lg:py-28'}>
 <div><p className="text-[#982038] text-xs font-semibold tracking-widest uppercase mb-6">Specialist T&E for defence innovators</p><h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#14263e] tracking-tight leading-tight">From innovation to <span className="text-[#982038]">operational capability.</span></h1><p className="text-lg text-slate-600 mt-6 max-w-xl">Independent experimental test, human systems integration and safety expertise for SMEs developing the next generation of defence technology.</p><div className="flex flex-wrap gap-4 mt-8"><a href="#enquiry" className={button}>Discuss your requirements <ArrowRight size={18}/></a><a href="#services" className="border border-slate-300 rounded-sm px-6 py-3 font-semibold">Explore services</a></div></div>
 <div className="overflow-hidden border border-slate-200 bg-white shadow-sm"><img
  src="/imagery/hero-collage.png"
  alt="Representative aerospace research and experimental test environments"
  width="1536"
  height="1024"
  className="block w-full h-auto"
  fetchPriority="high"
/><div className="grid grid-cols-3 border-t border-slate-200 divide-x divide-slate-200">{[['TEST','Generate evidence'],['DESIGN','Improve usability'],['ASSURE','Manage risk']].map(([t,d])=><div key={t} className="p-3 sm:p-5"><p className="text-[#982038] text-xs sm:text-sm font-bold tracking-wider">{t}</p><p className="text-slate-600 text-xs mt-2">{d}</p></div>)}</div></div></div></section>
 <section className="border-b border-slate-200 bg-slate-50"><div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 grid sm:grid-cols-3 gap-5 text-sm"><div><strong className="text-[#14263e] block">Military aviation experience</strong>Former military helicopter pilot</div><div><strong className="text-[#14263e] block">Experimental test expertise</strong>Empire Test Pilots’ School graduate</div><div><strong className="text-[#14263e] block">Human-centred engineering</strong>Industry experience including SkyBridge</div></div></section>
 <section id="services" className={section+' scroll-mt-20'}><p className="text-[#982038] text-xs tracking-widest uppercase mb-3">Capabilities / 01–06</p><h2 className="text-4xl font-bold text-[#14263e]">Your specialist T&E partner</h2><p className="text-slate-600 mt-4 max-w-2xl">Access independent expertise at the point you need it, from early concept development to formal evaluation.</p><p className="text-xs text-slate-500 mt-2">Illustrations depict representative engineering environments, not customer projects.</p><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">{services.map(({icon:Icon,title,text,out},i)=><article key={title} className="p-6 border border-slate-200 rounded-sm bg-white hover:border-[#982038] transition-colors flex flex-col"><img
  src={
    '/imagery/' +
    [
      'experimental-test',
      'hmi',
      'human-performance',
      'handling-qualities',
      'safety',
      'emerging-systems'
    ][i] +
    '.png'
  }
  alt=""
  width="768"
  height="341"
  loading="lazy"
  decoding="async"
  className="w-full aspect-[16/9] object-cover mb-5"
/><div className="flex justify-between items-center mb-5"><Icon className="text-[#982038]" size={28}/><span className="font-mono text-slate-500">0{i+1}</span></div><h3 className="text-xl font-bold text-[#14263e]">{title}</h3><p className="text-slate-600 mt-3 flex-1">{text}</p><p className="border-t border-slate-200 pt-4 mt-5 text-sm text-[#7e1830]">{out}</p><button onClick={()=>enquire(title)} className="mt-4 text-left text-sm text-[#982038] font-semibold">Discuss this service →</button></article>)}</div></section>
 <section id="smes" className="bg-slate-50 border-y border-slate-200 scroll-mt-20"><div className={section}><p className="text-[#982038] text-xs uppercase tracking-widest">Built for SMEs</p><h2 className="text-4xl font-bold text-[#14263e] mt-3">Where are you in your development journey?</h2><p className="text-slate-600 mt-3">Choose your current challenge to find a suitable starting point.</p><div className="grid lg:grid-cols-2 gap-8 mt-8"><div className="grid gap-2">{stages.map((s,i)=><button key={s[0]} aria-pressed={stage===i} onClick={()=>setStage(i)} className={'text-left p-4 rounded-lg border flex justify-between items-center '+(stage===i?'border-[#982038] bg-red-50 text-[#14263e]':'border-slate-300 bg-white text-slate-600')}><span>{s[0]}</span><ArrowRight size={18}/></button>)}</div><div className="p-8 rounded-xl border border-slate-300 bg-white" aria-live="polite"><p className="text-[#982038] text-xs uppercase tracking-widest">Recommended support</p><h3 className="text-2xl font-bold text-[#14263e] mt-3">{stages[stage][1]}</h3><p className="mt-5 text-slate-600">{stages[stage][2]}</p><p className="mt-6 text-sm text-slate-600">Typical deliverable</p><p className="text-[#14263e] mt-1">{stages[stage][3]}</p><button className={button+' mt-8'} onClick={()=>enquire(stages[stage][0])}>Discuss this challenge</button></div></div></div></section>
 <section id="packages" className={section+' scroll-mt-20'}><h2 className="text-4xl font-bold text-[#14263e]">Flexible specialist support</h2><p className="text-slate-600 mt-4">Clearly scoped engagements or ongoing consultancy. Each package is tailored to your objectives, maturity and resources.</p><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">{packages.map(([name,desc])=><article key={name} className="border border-slate-200 rounded-sm p-6"><h3 className="font-bold text-[#14263e] text-lg">{name}</h3><p className="text-slate-600 mt-2">{desc}</p><button className="text-[#982038] mt-5 text-sm font-semibold" onClick={()=>enquire(name)}>Request scope →</button></article>)}</div></section>
 <section className="bg-slate-50 border-y border-slate-200"><div className={section}><h2 className="text-4xl font-bold text-[#14263e]">Test early. Learn continuously.</h2><p className="text-slate-600 mt-4 max-w-3xl">Integrate T&E into engineering development from concept definition onwards. Findings inform the next design iteration and help identify issues when they are less expensive to resolve.</p><div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-8">{['Understand','Design','Evaluate','Analyse','Refine'].map((s,i)=><div key={s} className="bg-white border border-slate-300 p-4 rounded-lg"><span className="text-[#982038] font-mono text-xs">0{i+1}</span><p className="font-semibold text-[#14263e] mt-2">{s}</p></div>)}</div></div></section>
 <section id="about" className={section+' scroll-mt-20'}><div className="grid lg:grid-cols-2 gap-10"><div><p className="text-[#982038] text-xs uppercase tracking-widest">About Airial</p><h2 className="text-4xl font-bold text-[#14263e] mt-3">Operational experience. Experimental expertise.</h2></div><div className="text-slate-600 space-y-4"><p>Airial Ltd is led by a former military helicopter pilot, qualified experimental test pilot and graduate of the Empire Test Pilots’ School (ETPS).</p><p>Professional experience includes SkyBridge and the wider aerospace sector, spanning emerging aviation technologies, flight test and human-machine interaction.</p><p>We bring operational understanding and human-centred engineering together to provide practical, independent support to smaller technology developers.</p></div></div></section>
 <section id="marketplace" className="bg-[#14263e] border-y border-[#14263e] scroll-mt-20"><div className={section}><p className="text-red-200 text-xs uppercase tracking-widest">UK Defence / T&E Marketplace</p><h2 className="text-4xl font-bold text-white mt-3">Make your next trial count.</h2><p className="text-slate-100 mt-4 max-w-3xl">Preparing to use facilities through the MOD T&E Marketplace? Airial offers independent support with evaluation strategy, trial preparation, human factors and safety review. We help you define the evidence you need and understand the results.</p><a href="#enquiry" className={button+' mt-7'}>Discuss your Marketplace requirements</a></div></section>
 <section id="enquiry" className={section+' scroll-mt-20'}><div className="max-w-2xl mx-auto"><h2 className="text-4xl font-bold text-[#14263e]">Discuss your T&E requirements</h2><p className="text-slate-600 mt-3">Tell us about your development stage and the support you need.</p><form className="grid gap-4 mt-8" action="https://formspree.io/f/xnjqwvpd" method="POST"><label>Company<input className={field} name="company" required/></label><label>Contact name<input className={field} name="name" required/></label><label>Business email<input className={field} type="email" name="email" required/></label><label>Development stage<select className={field} name="stage">{['Concept','Prototype','Development testing','Formal trial preparation','Operational evaluation','Other'].map(s=><option key={s}>{s}</option>)}</select></label><label>Support required<input className={field} name="interest" value={interest} onChange={e=>setInterest(e.target.value)} placeholder="Service or challenge"/></label><label>Brief project description<textarea className={field} name="message" rows={4} required/></label><p className="text-sm text-slate-600">Please do not include classified, security-sensitive or export-controlled information. Your enquiry is submitted via Formspree.</p><button className={button} type="submit">Send enquiry <ArrowRight size={18}/></button></form></div></section>
 </main><footer className="border-t border-slate-200"><div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-wrap justify-between gap-4 text-sm text-slate-600"><span>© {new Date().getFullYear()} Airial Limited. Registered in England & Wales.</span><a href="/survey" className="text-[#982038]">Aerial surveying & GSD calculator</a></div></footer></div>;
}
