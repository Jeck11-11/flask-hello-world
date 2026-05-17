const e = React.createElement;

const companySizes = ["1–9", "10–25", "26–50", "51–100", "101–250", "251+"];
const roles = ["Owner / Founder", "Operations Manager", "Office Manager", "IT Manager", "Finance / Admin", "Accidental IT Admin", "Other"];
const urgencyOptions = ["Just exploring", "Need help this quarter", "Need help this month", "Urgent but not an active incident"];

const topics = [
  {
    title: "MFA that employees actually adopt",
    description: "Design low-friction MFA policies your team can follow without constant lockout pain.",
    who: "Owners, ops managers, accidental IT admins",
    takeaway: "A practical MFA rollout checklist with exception handling.",
  },
  {
    title: "Backup testing: prove you can recover",
    description: "Turn backup assumptions into recovery evidence with simple restore drills.",
    who: "IT managers, founders, office managers",
    takeaway: "A monthly restore test process and report template.",
  },
  {
    title: "Phishing-resistant workflows for non-technical teams",
    description: "Improve process design so risky messages are identified and escalated quickly.",
    who: "Office teams, operations, finance/admin",
    takeaway: "A plain-English phishing decision tree for staff.",
  },
  {
    title: "Offboarding checklist that closes security gaps",
    description: "Ensure account, device, and vendor access are removed on time.",
    who: "Ops, HR, internal IT",
    takeaway: "A same-day offboarding runbook with ownership.",
  },
  {
    title: "Minimum viable vulnerability management",
    description: "Adopt right-sized patching and prioritization for small teams.",
    who: "Small IT teams, technical founders",
    takeaway: "A weekly triage cadence and severity rubric.",
  },
  {
    title: "Practical vendor/security questionnaire handling",
    description: "Respond to customer, compliance, and insurance requests without scrambling.",
    who: "Founders, finance/admin, operations",
    takeaway: "A reusable security evidence packet structure.",
  },
];


const frameworkMap = [
  ["ISO 27001", "Translate policy/control requirements into practical SMB operating steps and evidence habits."],
  ["GDPR", "Map data-handling, access, and incident-readiness questions to plain-English operational actions."],
  ["DORA", "Help teams understand resilience expectations, third-party risk, and recovery planning basics."],
  ["NIST 2", "Use a simple Identify-Protect-Detect-Respond-Recover lens to prioritize next actions."]
];

const faq = [
  ["Is this really free?", "Yes. Office Hours are free educational sessions for SMB teams."],
  ["Who should attend?", "SMB owners, operations leaders, office managers, accidental IT admins, and small IT teams."],
  ["Do I need to be technical?", "No. We explain topics in plain English and focus on practical next steps."],
  ["Can I ask about my specific company?", "Yes. You can submit a specific question during registration or live chat."],
  ["Can you help during an active breach?", "No. This is not an incident-response hotline. Contact an incident-response provider immediately for active incidents."],
  ["Will my question be public?", "You can request anonymous discussion in the intake form."],
  ["What kinds of questions are best?", "Questions with real constraints: team size, current tools, timeline, and what you've already tried."],
  ["What happens after I register?", "You receive confirmation, reminders, and a link to submit your question in advance."],
  ["Can vendors or consultants attend?", "Priority is SMB operators. Vendors/consultants may attend if space allows and the session remains practical."],
  ["Do you provide legal or compliance advice?", "No legal advice. We provide educational operational guidance only."],
];

function Field({label, required, children}) {
  return e('label', {className:'block text-sm space-y-1'},
    e('span', {className:'text-slate-200'}, label + (required ? ' *' : '')),
    children
  );
}

function App(){
  const [msg, setMsg] = React.useState('');

  async function onSubmit(ev, type){
    ev.preventDefault();
    const form = ev.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    const required = Array.from(form.querySelectorAll('[required]'));
    const missing = required.filter((x)=>!x.value && x.type !== 'checkbox').length || required.filter((x)=>x.type==='checkbox' && !x.checked).length;
    if (missing) return setMsg('Please complete all required fields.');
    const res = await fetch('/api/submit', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({type, ...payload})});
    if (!res.ok) return setMsg('Something went wrong. Please try again.');
    form.reset();
    setMsg(type === 'registration' ? 'Thanks—your seat is reserved. Check your inbox for confirmation.' : 'Thanks—your question was submitted successfully.');
  }

  return e('main', {className:'max-w-6xl mx-auto px-6 py-10 space-y-14'},
    e('header', {className:'space-y-6'},
      e('p',{className:'text-cyan-300 font-semibold tracking-wide'}, 'Cyrisk Security'),
      e('h1',{className:'text-4xl md:text-6xl font-bold leading-tight'},'Practical IT & Security Office Hours for Small Businesses'),
      e('p',{className:'text-lg md:text-xl text-slate-300 max-w-3xl'},'Bring one real IT or cybersecurity problem. Leave with a practical next step your team can actually use.'),
      e('div',{className:'flex flex-wrap gap-3'},
        e('a',{href:'#register',className:'bg-cyan-400 text-slate-950 font-semibold px-5 py-3 rounded-lg'},'Reserve Your Spot'),
        e('a',{href:'#question',className:'border border-slate-600 px-5 py-3 rounded-lg'},'Submit a Question')
      ),
      e('p',{className:'text-sm text-slate-400'},'Educational guidance only. Not incident response, legal advice, or a replacement for a managed IT/security provider.')
    ),
    e('section',{className:'grid md:grid-cols-3 gap-4'}, ['SMB owners and founders','Operations and office managers','Accidental IT admins and lean IT teams'].map(x=>e('div',{className:'bg-slate-900/70 p-4 rounded-xl border border-slate-800'},x))),
    e('section',{className:'space-y-3'}, e('h2',{className:'text-2xl font-bold'},'How Office Hours Work'), e('ol',{className:'list-decimal pl-6 text-slate-300 space-y-1'},['5 min: What changed this week','15 min: Deep dive topic','20 min: Live problem-solving','5 min: This week\'s checklist + next step CTA','Optional 15 min: Q&A / networking'].map(x=>e('li',null,x)))),
    e('section',{className:'space-y-3'}, e('h2',{className:'text-2xl font-bold'},'Benefits'), e('ul',{className:'grid md:grid-cols-2 gap-3 text-slate-300'},['Get practical next steps fast','Reduce recurring IT management friction','Improve security posture without fear-based messaging','Know what to prioritize this month','Turn ad hoc questions into repeatable process','Identify when outside help is needed'].map(x=>e('li',{className:'bg-slate-900 p-3 rounded-lg border border-slate-800'},x)))),
    e('section',{className:'space-y-4'}, e('h2',{className:'text-2xl font-bold'},'Topic Library: First 6 Sessions'), e('div',{className:'grid md:grid-cols-2 gap-4'}, topics.map(t=>e('article',{className:'bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2'},e('h3',{className:'font-semibold'},t.title), e('p',{className:'text-slate-300'},t.description), e('p',{className:'text-sm text-slate-400'},`Who should attend: ${t.who}`), e('p',{className:'text-sm text-cyan-200'},`Practical takeaway: ${t.takeaway}`))))),
    e('section',{id:'register',className:'space-y-3'}, e('h2',{className:'text-2xl font-bold'},'Register for the Next Office Hour'),
      e('form',{className:'grid md:grid-cols-2 gap-3',onSubmit:(ev)=>onSubmit(ev,'registration')},
        Field({label:'First name',required:true,children:e('input',{name:'first_name',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Last name',required:true,children:e('input',{name:'last_name',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Work email',required:true,children:e('input',{name:'work_email',type:'email',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Company name',required:true,children:e('input',{name:'company_name',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Company website/domain',required:true,children:e('input',{name:'company_domain',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Company size',required:true,children:e('select',{name:'company_size',required:true,className:'w-full bg-slate-900 p-3 rounded'}, [e('option',{value:''},'Select...'), ...companySizes.map(v=>e('option',{value:v},v))])}),
        Field({label:'Role',required:true,children:e('select',{name:'role',required:true,className:'w-full bg-slate-900 p-3 rounded'}, [e('option',{value:''},'Select...'), ...roles.map(v=>e('option',{value:v},v))])}),
        Field({label:'Main IT/security challenge',required:true,children:e('textarea',{name:'main_challenge',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Tools currently used',required:false,children:e('input',{name:'tools_used',className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Urgency level',required:true,children:e('select',{name:'urgency',required:true,className:'w-full bg-slate-900 p-3 rounded'}, [e('option',{value:''},'Select...'), ...urgencyOptions.map(v=>e('option',{value:v},v))])}),
        e('label',{className:'text-sm md:col-span-2'},e('input',{type:'checkbox',name:'followup_consent',required:true,className:'mr-2'}),'Consent to follow-up communication.'),
        e('label',{className:'text-sm md:col-span-2'},e('input',{type:'checkbox',name:'anonymous_consent',className:'mr-2'}),'Optional: allow anonymized use of submitted question.'),
        e('button',{className:'bg-cyan-400 text-slate-950 font-semibold px-5 py-3 rounded-lg md:col-span-2'},'Reserve Your Spot')
      )
    ),
    e('section',{id:'question',className:'space-y-3'}, e('h2',{className:'text-2xl font-bold'},'Submit a Question'),
      e('form',{className:'grid md:grid-cols-2 gap-3',onSubmit:(ev)=>onSubmit(ev,'question')},
        Field({label:'Name',required:true,children:e('input',{name:'name',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Email',required:true,children:e('input',{name:'email',type:'email',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Company',required:true,children:e('input',{name:'company',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'Company size',required:true,children:e('select',{name:'company_size',required:true,className:'w-full bg-slate-900 p-3 rounded'}, [e('option',{value:''},'Select...'), ...companySizes.map(v=>e('option',{value:v},v))])}),
        Field({label:'What problem are you trying to solve?',required:true,children:e('textarea',{name:'problem',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'What tools are involved?',required:true,children:e('input',{name:'tools',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'What have you already tried?',required:true,children:e('textarea',{name:'tried',required:true,className:'w-full bg-slate-900 p-3 rounded'})}),
        Field({label:'How urgent is this?',required:true,children:e('select',{name:'urgency',required:true,className:'w-full bg-slate-900 p-3 rounded'}, [e('option',{value:''},'Select...'), ...urgencyOptions.map(v=>e('option',{value:v},v))])}),
        e('label',{className:'text-sm md:col-span-2'},e('input',{type:'checkbox',name:'anonymous_ok',className:'mr-2'}),'Can we discuss this anonymously during Office Hours?'),
        e('label',{className:'text-sm md:col-span-2'},e('input',{type:'checkbox',name:'contact_consent',required:true,className:'mr-2'}),'Consent to be contacted'),
        e('button',{className:'bg-cyan-400 text-slate-950 font-semibold px-5 py-3 rounded-lg md:col-span-2'},'Submit a Question')
      )
    ),
    e('section',{className:'bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2'}, e('h2',{className:'text-2xl font-bold'},'SMB IT & Security Quick-Check'), e('p',{className:'text-slate-300'},'Lead magnet covering MFA, backups, onboarding/offboarding, email security, password management, device management, vendor access, website/domain basics, and incident readiness.'), e('button',{className:'border border-slate-600 px-4 py-2 rounded'},'Download Checklist')),
    
    e('section',{className:'space-y-3'},
      e('h2',{className:'text-2xl font-bold'},'Framework Mapping Support'),
      e('p',{className:'text-slate-300'},'We map practical Office Hour recommendations to common framework expectations so SMB teams can act faster and document evidence with less confusion.'),
      e('div',{className:'grid md:grid-cols-2 gap-3'}, frameworkMap.map(([name,desc])=>e('div',{className:'bg-slate-900 border border-slate-800 rounded-lg p-4'}, e('h3',{className:'font-semibold text-cyan-200'},name), e('p',{className:'text-slate-300 mt-1'},desc))))
    ),
e('section',{className:'bg-cyan-950/40 border border-cyan-900 rounded-xl p-5 space-y-2'}, e('h2',{className:'text-2xl font-bold'},'Book a 30-minute IT Risk Triage Call'), e('p',{className:'text-slate-200'},'For active concerns, recurring issues, upcoming audits, cyber insurance requirements, vendor questionnaires, or unclear risk.'), e('p',{className:'text-slate-300'},'Identify top risks, practical next steps, first priorities, and whether Cyrisk Security is the right fit.'), e('a',{href:window.APP_CONFIG.calendarBookingUrl,className:'inline-block bg-cyan-400 text-slate-950 font-semibold px-4 py-2 rounded'},'Book IT Risk Triage')),
    e('section',{className:'space-y-3'}, e('h2',{className:'text-2xl font-bold'},'FAQ'), e('div',{className:'space-y-3'}, faq.map(([q,a])=>e('details',{className:'bg-slate-900 border border-slate-800 rounded p-3'}, e('summary',{className:'font-semibold cursor-pointer'},q), e('p',{className:'text-slate-300 mt-2'},a))))),
    e('section',{className:'space-y-2 text-slate-300'}, e('h2',{className:'text-2xl font-bold text-slate-100'},'Follow-up Materials, Content Engine, CRM Model, Analytics'), e('p',null,'Includes templates for confirmation/reminder/recap/checklist/high-intent emails, plus a 4-email nurture sequence and weekly content templates.'), e('p',null,'CRM model: score pain severity, urgency, authority, company-size fit, maturity, and buying signal. Tag pain theme, maturity level, and buying signals.'), e('p',null,'Analytics to track: page views, CTA clicks, registrations, question submissions, checklist downloads, triage bookings, attendance placeholder, MQL/SQL placeholders, and top pain themes.')),
    msg ? e('p',{className:'text-green-300 font-semibold'},msg) : null,
    e('footer',{className:'pt-8 border-t border-slate-800 text-sm text-slate-400'},`Placeholder integrations: CRM ${window.APP_CONFIG.crmWebhookUrl} • Email ${window.APP_CONFIG.emailWebhookUrl}`)
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(e(App));
