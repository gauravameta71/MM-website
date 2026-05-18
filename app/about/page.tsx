import React from 'react';
import Image from 'next/image';
import { 
  Briefcase, 
  GraduationCap, 
  Users, 
  Check, 
  ArrowRight, 
  Award, 
  Heart, 
  TrendingUp, 
  Shield, 
  Globe, 
  Target,
  BookOpen,
  FileText
} from 'lucide-react'; 

const CompanyServicesPage = () => {
    const currentYear = new Date().getFullYear();
    const establishedYear = currentYear - 1;
    
    return (
        <div className="bg-white font-sans">
            
            {/* 1. Hero Section - Modern Gradient with Pattern */}
            <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-blue-900 py-20 md:py-32 px-4 pt-28 overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
                
                <div className="max-w-6xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full text-blue-200 text-sm font-semibold mb-6">
                        <Globe className="w-4 h-4" />
                        Premium Academic Consultancy
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
                        MORYN ANETWORK
                    </h1>
                    <p className="text-xl md:text-2xl lg:text-3xl text-blue-200 font-semibold mb-4">
                        Your Global Academic Guidance Partner
                    </p>
                    <p className="text-base md:text-lg text-slate-300 max-w-3xl mx-auto">
                        A premium international academic consultancy providing structured guidance for students pursuing global education opportunities
                    </p>
                </div>
            </section>

            {/* 2. Mission, Vision, Values - Card Grid */}
            <section className="py-16 md:py-24 px-4 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
                            Our Foundation
                        </h2>
                        <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
                            Built on principles of integrity, structured guidance, and student success
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        {/* Mission */}
                        <div className="group p-8 md:p-10 bg-white rounded-2xl border-2 border-blue-100 hover:border-blue-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                                <Target className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                            <p className="text-slate-600 leading-relaxed">
                                To empower students worldwide with professional academic mentorship, clear pathways to global education, and structured support from admissions through to research completion.
                            </p>
                        </div>
                        
                        {/* Vision */}
                        <div className="group p-8 md:p-10 bg-white rounded-2xl border-2 border-blue-100 hover:border-blue-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                                <TrendingUp className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
                            <p className="text-slate-600 leading-relaxed">
                                To become the most trusted academic consultancy for international students, known for structured guidance, professional mentorship, and transparent support.
                            </p>
                        </div>
                        
                        {/* Values */}
                        <div className="group p-8 md:p-10 bg-white rounded-2xl border-2 border-blue-100 hover:border-blue-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                                <Heart className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Core Values</h3>
                            <div className="space-y-3">
                                <div className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-2 flex-shrink-0"></div>
                                    <p className="text-slate-600"><span className="font-bold text-slate-900">Integrity:</span> Honest, transparent guidance</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-2 flex-shrink-0"></div>
                                    <p className="text-slate-600"><span className="font-bold text-slate-900">Clarity:</span> Structured, clear pathways</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-2 flex-shrink-0"></div>
                                    <p className="text-slate-600"><span className="font-bold text-slate-900">Student Focus:</span> Mentorship, not just advice</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Service Tiers - Compliance Notice */}
            <section className="py-16 md:py-20 bg-white px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="relative bg-gradient-to-br from-blue-600 to-blue-700 p-8 md:p-12 rounded-3xl shadow-2xl overflow-hidden">
                        {/* Decorative */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
                        
                        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl flex-shrink-0">
                                <Shield className="w-10 h-10 md:w-12 md:h-12 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                    Our Structured Service Tiers
                                </h3>
                                <p className="text-blue-100 text-base md:text-lg leading-relaxed mb-4">
                                    MORYN ANETWORK provides <span className="font-bold text-white">four specialised service tiers</span> designed to support students from undergraduate foundation through PhD research.
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
                                        <p className="text-white text-xs font-semibold">Academic Assist™</p>
                                        <p className="text-blue-200 text-xs">Undergraduate</p>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
                                        <p className="text-white text-xs font-semibold">Coursework Advance™</p>
                                        <p className="text-blue-200 text-xs">Master's</p>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
                                        <p className="text-white text-xs font-semibold">Dissertation Mentorship™</p>
                                        <p className="text-blue-200 text-xs">Doctoral</p>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
                                        <p className="text-white text-xs font-semibold">Research Elite™</p>
                                        <p className="text-blue-200 text-xs">PhD & Publication</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Service Divisions - Enhanced Cards */}
            <section className="py-16 md:py-24 bg-slate-50 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
                            Our Specialised Services
                        </h2>
                        <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto">
                            Comprehensive academic guidance for international students
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
                        
                        {/* Service 1: Academic Guidance */}
                        <div className="group bg-white p-8 md:p-10 rounded-3xl shadow-xl border-2 border-blue-100 hover:border-blue-400 transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                                <BookOpen className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                            </div>
                            
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                                Academic Mentorship
                            </h3>
                            <p className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wider">
                                Coursework & Dissertation Support
                            </p>
                            <p className="text-slate-600 mb-6 pb-6 border-b border-slate-200 leading-relaxed">
                                Structured guidance for assignments, coursework, dissertations, and research. Professional mentorship across every stage of your academic journey.
                            </p>
                            
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Academic Assist™</span> — Undergraduate Support
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Coursework Advance™</span> — Master's Support
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Dissertation Mentorship™</span> — Thesis Guidance
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Research Elite™</span> — PhD & Publication
                                    </span>
                                </li>
                            </ul>
                            
                            <a 
                                href="/services" 
                                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                            >
                                Explore Services
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>

                        {/* Service 2: Admissions & Career */}
                        <div className="group bg-white p-8 md:p-10 rounded-3xl shadow-xl border-2 border-blue-100 hover:border-blue-400 transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                                <GraduationCap className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                            </div>
                            
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                                Admissions & Career Guidance
                            </h3>
                            <p className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wider">
                                University Applications & Career Planning
                            </p>
                            <p className="text-slate-600 mb-6 pb-6 border-b border-slate-200 leading-relaxed">
                                Strategic support for university applications, visa documentation, scholarship guidance, and long-term career planning for international students.
                            </p>
                            
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">University Admissions</span> & Application Support
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Student Visa</span> Documentation Guidance
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Scholarship</span> & Financial Aid Guidance
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Career Planning</span> & Professional Development
                                    </span>
                                </li>
                            </ul>
                            
                            <a 
                                href="/contact" 
                                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                            >
                                Book Consultation
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>

                    </div>
                </div>
            </section>
            
            {/* 5. Leadership & Story - Split Layout */}
            <section className="py-16 md:py-24 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
                            Our Journey
                        </h2>
                        <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto">
                            Founded with a vision to provide structured academic guidance for international students
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                        
                        {/* Founding Story */}
                        <div className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200">
                            <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-6 shadow-lg">
                                <Image
                                    src="/assets/mn.png"
                                    alt="MORYN ANETWORK Academic Consultancy Team"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Award className="w-6 h-6 text-blue-600" />
                                Founding Story
                            </h3>
                            <p className="text-slate-700 leading-relaxed">
                                MORYN ANETWORK was established by academic professionals who recognised the need for structured, transparent guidance for international students. Our mission is to provide premium academic consultancy that helps students navigate the complexities of global education with clarity and confidence.
                            </p>
                        </div>
                        
                        {/* Leadership Statement */}
                        <div className="bg-gradient-to-br from-blue-50 to-blue-50 p-8 md:p-10 rounded-3xl border-2 border-blue-200 flex flex-col justify-center">
                            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                                <Users className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Leadership Statement</h3>
                            <blockquote className="text-lg md:text-xl text-slate-700 border-l-4 border-blue-600 pl-6 mb-6 italic leading-relaxed">
                                "Our commitment is simple: providing structured, ethical, and professional academic guidance that empowers students to achieve their global education goals with confidence and clarity."
                            </blockquote>
                            <div className="pt-4 border-t border-blue-200">
                                <p className="font-bold text-blue-900 text-lg">The MORYN ANETWORK Leadership Team</p>
                                <p className="text-sm text-slate-600 mt-1">Focused on Integrity, Clarity, and Student Success</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. CTA Section - Modern Design */}
            <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-900 via-blue-900 to-blue-900 text-white px-4 overflow-hidden">
                {/* Decorative */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
                
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
                        Ready to Begin Your Academic Journey?
                    </h2>
                    <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Book a consultation to discuss your academic goals and discover how our structured guidance can support your success
                    </p>
                    <a href="/contact">
                        <button className="inline-flex items-center gap-3 bg-white text-blue-900 font-bold py-4 px-10 rounded-xl text-lg hover:bg-blue-50 transition-all shadow-2xl hover:shadow-3xl hover:-translate-y-1">
                            Book Consultation
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </a>
                </div>
            </section>
        </div>
    );
};

export default CompanyServicesPage;