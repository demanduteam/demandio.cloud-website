'use client';

import { useLang } from '@/components/LangProvider';
import Link from 'next/link';
import { 


  Network, TrendingUp, BarChart3, Briefcase, Car, Wrench, Package, 
  Euro, Landmark, Factory, Leaf, Settings, Link as LinkIcon, 
  CheckCircle2, User, Building2, MapPin, ExternalLink
} from 'lucide-react';
import { useState } from 'react';

export default function Home({ recentArticles = [] }: { recentArticles?: any[] }) {
  const { lang } = useLang();
  const [selectedRole, setSelectedRole] = useState('');

  const t: any = {
    en: {
      hero: {
        title: "The Operating System for the Sustainable Aftermarket",
        subtitle: "Unifying Garages, Networks, and Wholesalers. We turn compliance data into profit, sustainability into strategy, and chaos into clarity.",
        cta: "Explore Ecosystem Solutions",
        trust: "Empowering the entire Dutch automotive chain: From Bay to Boardroom."
      },
      stats: {
        stat1: "€2.4M+ Value Created",
        stat2: "150+ Partners Connected",
        stat3: "CSRD Ready Data"
      },
      roles: {
        title: "Select your position in the ecosystem",
        section_operational: "Operational Excellence (Garage Level)",
        section_strategic: "Strategic Leadership (Network Level)",
        garage_owner: "Garage Owner",
        advisor: "Service Advisor",
        mechanic: "Mechanic",
        warehouse: "Warehouse Mgr.",
        financial: "Accountant/Admin",
        formula_manager: "Formula Manager",
        association: "Association (BOVAG/RAI)",
        wholesaler: "Wholesaler"
      },
      solutions: {
        title: "Your Digital Toolkit",
        back: "Choose a different role",
        cta_button: "Start Pilot",
        cta_desc: "Ready to optimize?"
      },
      pillars: {
        title: "One Platform, Four Pillars of Value",
        subtitle: "How we drive the industry forward aligned with Dutch goals.",
        p1_title: "Profit & Subsidies",
        p1_desc: "Automated scanning for MIA/Vamil, SEBA, and SLIM. Don't leave government money on the table.",
        p2_title: "Sustainability & ESG",
        p2_desc: "VSME & CSRD reporting made easy. Track CO2, waste, and circularity for bank loans and compliance.",
        p3_title: "Operational Efficiency",
        p3_desc: "Digital tools for mechanics and warehouses. Reduce error rates and logistics losses (Cores).",
        p4_title: "Strategic Intelligence",
        p4_desc: "Real-time benchmarking and trend analysis for networks and associations to lead the market."
      },
      news: {
        title: "Market Intelligence & Regulatory Updates",
        subtitle: "Stay ahead of Dutch laws, EU Directives, and Tech Trends.",
        read_more: "Read Analysis"
      },
      roadmap: {
        title: "The Path to a Future-Proof Business",
        subtitle: "Whether you fix cars or manage a network, here is how we upgrade you.",
        step1: "Connect & Scan",
        step1_desc: "Link your DMS or purchasing data. We scan for hidden opportunities (Money/Efficiency).",
        step2: "Analyze & Benchmark",
        step2_desc: "AI compares your performance against the market. Identify gaps in ESG or Profit.",
        step3: "Optimize & Comply",
        step3_desc: "Actionable tools: Auto-generate ESG reports, apply for subsidies, or train staff.",
        step4: "Grow & Report",
        step4_desc: "Showcase your 'Green Score' to customers and banks. Unlock better financing.",
        cta: "Start Your Journey"
      },
      form: {
        title: "Join the Ecosystem",
        subtitle: "Request a tailored demo for your specific role in the aftermarket.",
        name: "Full Name",
        email: "Work Email",
        company: "Company / Organization",
        city: "City",
        role: "Your Role",
        role_placeholder: "Select your role...",
        role_other: "Other",
        custom_role_placeholder: "e.g., Policy Maker",
        newsletter: "Send me the 'Aftermarket 2030' whitepaper.",
        submit: "Request Access",
        submitting: "Processing...",
        success: "Thank you. We will contact you soon."
      }
    },
    nl: {
      hero: {
        title: "Het Besturingssysteem voor de Duurzame Aftermarket",
        subtitle: "Verenigt Garages, Netwerken en Grossiers. Wij zetten compliance data om in winst, duurzaamheid in strategie, en chaos in inzicht.",
        cta: "Ontdek Systeem Oplossingen",
        trust: "Versterkt de hele Nederlandse automotive keten: Van Werkplaats tot Bestuurskamer."
      },
      stats: {
        stat1: "€2.4M+ Waarde Gecreëerd",
        stat2: "150+ Partners Aangesloten",
        stat3: "CSRD-Klaar Data"
      },
      roles: {
        title: "Select your position in the ecosystem",
        section_operational: "Operational Excellence (Garage Level)",
        section_strategic: "Strategic Leadership (Network Level)",
        garage_owner: "Garage Owner",
        advisor: "Service Advisor",
        mechanic: "Mechanic",
        warehouse: "Warehouse Mgr.",
        financial: "Accountant/Admin",
        formula_manager: "Formula Manager",
        association: "Association (BOVAG/RAI)",
        wholesaler: "Wholesaler"
      },
      solutions: {
        title: "Uw Digitale Toolkit",
        back: "Kies een andere rol",
        cta_button: "Start Pilot",
        cta_desc: "Klaar om te optimaliseren?"
      },
      pillars: {
        title: "One Platform, Four Pillars of Value",
        subtitle: "How we drive the industry forward aligned with Dutch goals.",
        p1_title: "Profit & Subsidies",
        p1_desc: "Automated scanning for MIA/Vamil, SEBA, and SLIM. Don't leave government money on the table.",
        p2_title: "Sustainability & ESG",
        p2_desc: "VSME & CSRD reporting made easy. Track CO2, waste, and circularity for bank loans and compliance.",
        p3_title: "Operational Efficiency",
        p3_desc: "Digital tools for mechanics and warehouses. Reduce error rates and logistics losses (Cores).",
        p4_title: "Strategic Intelligence",
        p4_desc: "Real-time benchmarking and trend analysis for networks and associations to lead the market."
      },
      news: {
        title: "Market Intelligence & Regulatory Updates",
        subtitle: "Stay ahead of Dutch laws, EU Directives, and Tech Trends.",
        read_more: "Read Analysis"
      },
      roadmap: {
        title: "The Path to a Future-Proof Business",
        subtitle: "Whether you fix cars or manage a network, here is how we upgrade you.",
        step1: "Connect & Scan",
        step1_desc: "Link your DMS or purchasing data. We scan for hidden opportunities (Money/Efficiency).",
        step2: "Analyze & Benchmark",
        step2_desc: "AI compares your performance against the market. Identify gaps in ESG or Profit.",
        step3: "Optimize & Comply",
        step3_desc: "Actionable tools: Auto-generate ESG reports, apply for subsidies, or train staff.",
        step4: "Grow & Report",
        step4_desc: "Showcase your 'Green Score' to customers and banks. Unlock better financing.",
        cta: "Start Your Journey"
      },
      form: {
        title: "Join the Ecosystem",
        subtitle: "Request a tailored demo for your specific role in the aftermarket.",
        name: "Full Name",
        email: "Work Email",
        company: "Company / Organization",
        city: "City",
        role: "Your Role",
        role_placeholder: "Select your role...",
        role_other: "Other",
        custom_role_placeholder: "e.g., Policy Maker",
        newsletter: "Send me the 'Aftermarket 2030' whitepaper.",
        submit: "Request Access",
        submitting: "Processing...",
        success: "Thank you. We will contact you soon."
      }
    }
  };

  const content = t[lang] || t['nl'];
  const [formData, setFormData] = useState({ name: '', email: '', company: '', city: '', role: '', customRole: '', newsletter: false });
  const [status, setStatus] = useState('');

  const submitForm = (e: any) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  const scrollToRoles = () => {
    document.getElementById('roles')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-[#121c35] text-white text-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Slanted bg effect to match screenshot slightly */}
        <div className="absolute inset-0 z-0">
          <div className="absolute left-0 top-0 w-[45%] h-full bg-[#0a1122] -skew-x-[20deg] origin-bottom -ml-32"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          <h1 className="text-4xl md:text-[3.5rem] font-extrabold tracking-tight leading-tight mb-6">
            {content.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            {content.hero.subtitle}
          </p>
          
          <button onClick={scrollToRoles} className="bg-[#22c55e] text-slate-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-[#16a34a] transition flex items-center justify-center gap-2 mb-20 shadow-lg">
            <Network className="w-5 h-5" />
            {content.hero.cta}
          </button>

          <div className="w-full border-t border-slate-700/50 pt-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="flex items-center gap-3 text-slate-200 font-semibold tracking-wide">
                 <TrendingUp className="w-5 h-5 text-green-400" />
                 {content.stats.stat1}
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="flex items-center gap-3 text-slate-200 font-semibold tracking-wide">
                 <Network className="w-5 h-5 text-blue-400" />
                 {content.stats.stat2}
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="flex items-center gap-3 text-slate-200 font-semibold tracking-wide">
                 <BarChart3 className="w-5 h-5 text-yellow-400" />
                 {content.stats.stat3}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="roles" className="py-20 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-12">{content.roles.title}</h2>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-slate-200 flex-1"></div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{content.roles.section_operational}</span>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
            {[
              { icon: <Briefcase className="w-6 h-6 mb-3 text-slate-400 group-hover:text-blue-500 transition-colors" />, title: content.roles.garage_owner },
              { icon: <Car className="w-6 h-6 mb-3 text-slate-400 group-hover:text-blue-500 transition-colors" />, title: content.roles.advisor },
              { icon: <Wrench className="w-6 h-6 mb-3 text-slate-400 group-hover:text-blue-500 transition-colors" />, title: content.roles.mechanic },
              { icon: <Package className="w-6 h-6 mb-3 text-slate-400 group-hover:text-blue-500 transition-colors" />, title: content.roles.warehouse },
              { icon: <Euro className="w-6 h-6 mb-3 text-slate-400 group-hover:text-blue-500 transition-colors" />, title: content.roles.financial },
            ].map((role, i) => (
              <div key={i} onClick={() => {setSelectedRole(role.title); scrollToContact();}} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-500 hover:shadow-md transition-all group">
                {role.icon}
                <span className="text-sm font-bold text-slate-700">{role.title}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-slate-200 flex-1"></div>
            <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest">{content.roles.section_strategic}</span>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 justify-center max-w-3xl mx-auto">
            {[
              { icon: <Network className="w-6 h-6 mb-3 text-indigo-400 group-hover:text-indigo-600 transition-colors" />, title: content.roles.formula_manager },
              { icon: <Landmark className="w-6 h-6 mb-3 text-indigo-400 group-hover:text-indigo-600 transition-colors" />, title: content.roles.association },
              { icon: <Factory className="w-6 h-6 mb-3 text-indigo-400 group-hover:text-indigo-600 transition-colors" />, title: content.roles.wholesaler },
            ].map((role, i) => (
              <div key={i} onClick={() => {setSelectedRole(role.title); scrollToContact();}} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-indigo-500 hover:shadow-md transition-all group">
                {role.icon}
                <span className="text-sm font-bold text-slate-700">{role.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section id="pillars" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">{content.pillars.title}</h2>
          <p className="text-slate-500 mb-16 font-light">{content.pillars.subtitle}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm text-left hover:shadow-md transition">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Euro className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{content.pillars.p1_title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{content.pillars.p1_desc}</p>
            </div>
            
            <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm text-left hover:shadow-md transition">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Leaf className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{content.pillars.p2_title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{content.pillars.p2_desc}</p>
            </div>
            
            <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm text-left hover:shadow-md transition">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Settings className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{content.pillars.p3_title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{content.pillars.p3_desc}</p>
            </div>
            
            <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm text-left hover:shadow-md transition">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{content.pillars.p4_title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{content.pillars.p4_desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* News Preview Section */}
      <section id="news" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
           <h2 className="text-3xl font-bold text-slate-900 mb-4">{content.news.title}</h2>
           <p className="text-slate-500 mb-16 font-light">{content.news.subtitle}</p>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
             {(recentArticles.length > 0 ? recentArticles : [
               {language: 'en', slug: '', tag: "Demandio / RVO Data", published_at: "2025-12-27", title: "Speed vs. Accuracy: How Demandio Automates Dutch Subsidy Matching", excerpt: "Stop choosing between speed and compliance. Discover how our AI-driven engine scans invoices in real-time to match RVO criteria for MIA/Vamil and SEBA, ensuring you never leave government funding on the table."},
               {language: 'nl', slug: '', tag: "Demandio / VSME Standaarden", published_at: "2025-12-26", title: "The Accountant's Guide to ROI-Driven ESG in the Automotive Sector", excerpt: "ESG is no longer just a marketing buzzword; it is a critical component of credit risk assessment. Learn how adopting the VSME standard can lower your cost of capital, unlock 'Green Loans' from major Dutch banks, and position your garage for growth."},
               {language: 'en', slug: '', tag: "Demandio", published_at: "2025-12-26", title: "The 2025 Dutch Garage Subsidy Handbook: MIA, Vamil, and Your Bottom Line", excerpt: "Discover how the 2025 MIA and Vamil schemes can reduce your workshop investment costs by up to 45%. Learn about qualifying equipment, the critical 90-day application window, and how to seamlessly integrate these benefits."}
             ]).filter(art => art.language === lang).slice(0, 3).map((art, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col h-full hover:shadow-lg transition">
                  <div className="flex justify-between items-center mb-6">
                    <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded">{art.tag || "Demandio"}</span>
                    <span className="text-slate-400 text-[11px] font-medium">{new Date(art.published_at || new Date()).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug">{art.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">{art.excerpt}</p>
                  <Link href={art.slug ? `/news/${art.slug}` : "/news"} className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:underline">
                    {content.news.read_more} <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
             ))}
           </div>
        </div>
      </section>
      
      {/* Roadmap Section */}
      <section id="roadmap" className="py-24 bg-[#1e3a8a] text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">{content.roadmap.title}</h2>
          <p className="text-blue-200 mb-16 font-light">{content.roadmap.subtitle}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
            {[
              {step: "1", title: content.roadmap.step1, desc: content.roadmap.step1_desc, icon: <LinkIcon className="w-6 h-6 text-blue-200 mb-4" /> },
              {step: "2", title: content.roadmap.step2, desc: content.roadmap.step2_desc, icon: <BarChart3 className="w-6 h-6 text-blue-200 mb-4" /> },
              {step: "3", title: content.roadmap.step3, desc: content.roadmap.step3_desc, icon: <Settings className="w-6 h-6 text-blue-200 mb-4" /> },
              {step: "4", title: content.roadmap.step4, desc: content.roadmap.step4_desc, icon: <TrendingUp className="w-6 h-6 text-blue-200 mb-4" /> },
            ].map((s, i) => (
              <div key={i} className="bg-blue-900/40 border border-blue-800 rounded-xl p-6 relative">
                <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-green-500 text-slate-900 flex items-center justify-center font-bold shadow-lg">
                  {s.step}
                </div>
                {s.icon}
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-blue-200 text-sm leading-relaxed font-light">{s.desc}</p>
              </div>
            ))}
          </div>
          
          <button onClick={scrollToContact} className="mt-16 bg-[#22c55e] text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-[#16a34a] transition flex items-center justify-center gap-2 mx-auto">
            <Network className="w-5 h-5" />
            {content.roadmap.cta}
          </button>
        </div>
      </section>

      {/* Form Section */}
      <section id="contact" className="py-24 bg-slate-50">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-slate-100">
            {status === 'success' ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Success!</h2>
                <p className="text-slate-500">{content.form.success}</p>
              </div>
            ) : (
              <form onSubmit={submitForm}>
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">{content.form.title}</h2>
                  <p className="text-slate-500">{content.form.subtitle}</p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">{content.form.name}</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-slate-400" />
                      </div>
                      <input type="text" required className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">{content.form.email}</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-slate-400 font-bold ml-1">@</span>
                      </div>
                      <input type="email" required className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="naam@bedrijf.nl" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">{content.form.company}</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Building2 className="h-5 w-5 text-slate-400" />
                        </div>
                        <input type="text" required className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Garage Name" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">{content.form.city}</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <MapPin className="h-5 w-5 text-slate-400" />
                        </div>
                        <input type="text" required className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Amsterdam" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">{content.form.role}</label>
                    <select required className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition bg-white" value={formData.role || selectedRole} onChange={e => {setFormData({...formData, role: e.target.value}); setSelectedRole(e.target.value)}}>
                      <option value="" disabled>{content.form.role_placeholder}</option>
                      <optgroup label={content.roles.section_operational}>
                        <option value={content.roles.garage_owner}>{content.roles.garage_owner}</option>
                        <option value={content.roles.mechanic}>{content.roles.mechanic}</option>
                        <option value={content.roles.advisor}>{content.roles.advisor}</option>
                        <option value={content.roles.financial}>{content.roles.financial}</option>
                        <option value={content.roles.warehouse}>{content.roles.warehouse}</option>
                      </optgroup>
                      <optgroup label={content.roles.section_strategic}>
                        <option value={content.roles.formula_manager}>{content.roles.formula_manager}</option>
                        <option value={content.roles.association}>{content.roles.association}</option>
                        <option value={content.roles.wholesaler}>{content.roles.wholesaler}</option>
                      </optgroup>
                      <option value="other">{content.form.role_other}</option>
                    </select>
                  </div>
                  
                  {formData.role === 'other' && (
                    <div>
                      <input type="text" required className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder={content.form.custom_role_placeholder} value={formData.customRole} onChange={e => setFormData({...formData, customRole: e.target.value})} />
                    </div>
                  )}
                  
                  <div className="flex items-start gap-3 mt-6">
                    <div className="flex items-center h-5">
                      <input type="checkbox" id="newsletter" className="w-4 h-4 rounded border-slate-300 text-[#1e3a8a] focus:ring-[#1e3a8a]" checked={formData.newsletter} onChange={e => setFormData({...formData, newsletter: e.target.checked})} />
                    </div>
                    <label htmlFor="newsletter" className="text-sm text-slate-700 leading-tight pt-0.5">{content.form.newsletter}</label>
                  </div>
                  
                  <button type="submit" disabled={status === 'submitting'} className="w-full bg-[#1e3a8a] text-white font-bold py-4 rounded-lg hover:bg-blue-900 transition mt-6 disabled:opacity-70 flex items-center justify-center gap-2">
                    {status === 'submitting' ? content.form.submitting : (
                      <>
                        {content.form.submit}
                        <TrendingUp className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
