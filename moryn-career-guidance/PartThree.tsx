'use client'
import React, { useState } from 'react';
import { 
  Star, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle, 
  Gift, 
  ShieldCheck, 
  Users,
  Clock,
  Sparkles
} from 'lucide-react';

const MorynPartThree = () => {
  // Simple state for FAQ toggles
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="font-sans text-slate-900 bg-white selection:bg-indigo-100">

      {/* =========================================
          SECTION 7: TESTIMONIALS (Social Proof)
      ========================================= */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              What Students Say
            </h2>
            <p className="text-lg text-slate-700 font-medium">
              Real results from international students just like you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1: Priya */}
            <div 
              className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex text-yellow-400 mb-4">
                {[1, 2, 3, 4, 5].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-700 mb-6 font-medium italic leading-relaxed">
                "I was completely lost after graduation. MORYN gave me a clear path. Got my job offer in 8 weeks. Highly recommend!"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">P</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Priya S.</h4>
                  <p className="text-xs text-slate-500 font-medium">From India • HCA at London Care Home</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2: Rajesh */}
            <div 
              className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex text-yellow-400 mb-4">
                {[1, 2, 3, 4, 5].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-700 mb-6 font-medium italic leading-relaxed">
                "My CV had no interviews. After MORYN's service, I got 3 interview calls in 2 weeks. Now employed!"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">R</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Rajesh K.</h4>
                  <p className="text-xs text-slate-500 font-medium">From Pakistan • Support Worker</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3: Deepa */}
            <div 
              className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex text-yellow-400 mb-4">
                {[1, 2, 3, 4, 5].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-700 mb-6 font-medium italic leading-relaxed">
                "The mock interviews were SO helpful. I passed real interview with confidence. Thank you!"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">D</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Deepa M.</h4>
                  <p className="text-xs text-slate-500 font-medium">From Nigeria • Care Assistant</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* =========================================
          SECTION 8: FAQ (Objection Handling)
      ========================================= */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Common Questions</h2>
            <p className="text-slate-600">Everything you need to know before starting.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "Do I need Care Certificate before applying?", a: "No. You can start applying while you are completing it. We guide you on how to do this in parallel to save time." },
              { q: "How long does PSW processing take?", a: "Typically 6-8 weeks. We advise starting your job preparation immediately so you are ready when it arrives." },
              { q: "Do you provide immigration advice?", a: "No. We provide career guidance and training only. We are fully compliant with UK laws." },
              { q: "What if I'm not from India?", a: "Our system works for all international students regardless of nationality (Nigeria, Pakistan, Bangladesh, etc)." },
              { q: "Can I upgrade packages?", a: "Yes! You can start with Basic and pay the difference to upgrade to Premium later." },
              { q: "How does the money-back guarantee work?", a: "Email us within the guarantee period (14 or 30 days) and we will refund you fully within 48 hours. No hassle." },
              { q: "Do you guarantee a job?", a: "No ethical company can guarantee a job. We guarantee interviews through our proven method and offer unlimited support." },
              { q: "When can I start?", a: "Now! Even before your graduation ceremony. The earlier you start, the better your chances." }
            ].map((faq, idx) => (
              <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden transition-all hover:border-indigo-300 shadow-sm bg-white">
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex justify-between items-center p-6 bg-white hover:bg-slate-50 text-left transition-colors"
                >
                  <span className="font-bold text-slate-900 text-base pr-4">{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="p-6 bg-slate-50 text-slate-700 leading-relaxed border-t border-slate-200">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* =========================================
          SECTION 9: SPECIAL OFFER (Urgency) - PROFESSIONAL MINIMALIST
      ========================================= */}
      <section className="py-12 px-4 ">
        <div className="max-w-5xl mx-auto">
          
          {/* Limited Time Badge - Minimalist */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-indigo-600  text-lg border-2 border-indigo-600 font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              Limited Time Offer
            </div>
          </div>

          {/* Main Headline - Clean Typography */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold  mb-6 tracking-tight">
              Join This Week & Get
            </h2>
            <div className="text-5xl md:text-6xl font-extrabold text-amber-400 mb-6">
            <span className="text-indigo-600">  £227 </span>Free Bonus
            </div>
            <p className="text-lg  max-w-xl mx-auto leading-relaxed">
              Only for the first 20 students. Claim your spot now to secure these premium resources.
            </p>
          </div>

          {/* Bonus Items - Clean Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[
              { title: "Care Job Roadmap Guide", val: "£19", desc: "7-phase complete timeline" },
              { title: "Care Cert Study Guide", val: "£99", desc: "Easy summaries + visuals" },
              { title: "Interview Masterclass", val: "£199", desc: "Video training + worksheets" }
            ].map((item, i) => (
              <div 
                key={i} 
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-amber-400/40 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-amber-400/10 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="px-3 py-1 rounded-md bg-slate-700 text-slate-200 font-semibold text-sm">
                    {item.val}
                  </div>
                </div>
                <h3 className="font-bold text-xl text-indigo-600 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Total Value - Minimalist Box */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 mb-10 text-center">
            <div className="text-slate-400 text-sm font-semibold mb-2 uppercase tracking-wider">
              Total Bonus Value
            </div>
            <div className=" text-4xl  text-indigo-600 font-bold mb-3">
              £317
            </div>
            <div className="text-amber-400 text-lg font-semibold">
              Yours at £99 Today!
            </div>
          </div>

          {/* CTA Button - Clean Design */}
          <div className="text-center">
            <a 
              href="#packages" 
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-indigo-600 border-2 border-blue-600 hover:bg-indigo-500 font-bold text-base  transition-all shadow-lg shadow-amber-400/20 hover:shadow-xl hover:shadow-amber-400/30"
            >
              <Gift className="w-5 h-5" />
              Claim Your Bonus Now
            </a>
            <p className="text-slate-500 text-sm mt-5 flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              Offer expires when 20 spots are filled
            </p>
          </div>
        </div>
      </section>


      {/* =========================================
          SECTION 10: WHY MORYN (Trust Grid)
      ========================================= */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-8">
              Why Students Choose MORYN
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { text: "Founded by Indian Entrepreneur", icon: Users },
              { text: "500+ Students Trained", icon: CheckCircle },
              { text: "85% Job Placement Rate", icon: ShieldCheck },
              { text: "30-Day Money-Back Guarantee", icon: Clock },
              { text: "Unlimited WhatsApp Support", icon: CheckCircle },
              { text: "Compliant Guidance Only", icon: ShieldCheck },
              { text: "Real People, No Chatbots", icon: Users },
              { text: "Transparent Pricing", icon: CheckCircle }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="flex items-center p-5 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-colors"
              >
                <div className="p-2 bg-green-50 rounded-full mr-3 flex-shrink-0">
                  <item.icon className="w-5 h-5 text-green-600" />
                </div>
                <span className="font-bold text-slate-700 text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default MorynPartThree;