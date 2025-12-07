import React from 'react';
import Image from 'next/image';
import { Briefcase, GraduationCap, Users, Check, ArrowRight, Award, Heart, TrendingUp, Shield, Globe, Target } from 'lucide-react'; 

const CompanyServicesPage = () => {
    const currentYear = new Date().getFullYear();
    const establishedYear = currentYear - 1;
    
    return (
        <div className="bg-white font-sans">
            
            {/* 1. Hero Section - Modern Gradient with Pattern */}
            <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 py-20 md:py-32 px-4 pt-28 overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 rounded-full opacity-10 blur-3xl"></div>
                
                <div className="max-w-6xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full text-blue-200 text-sm font-semibold mb-6">
                        <Globe className="w-4 h-4" />
                        Established {establishedYear}
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
                        Moryn Network
                    </h1>
                    <p className="text-xl md:text-2xl lg:text-3xl text-blue-200 font-semibold mb-4">
                        Your Global Workforce Partner
                    </p>
                    <p className="text-base md:text-lg text-slate-300 max-w-3xl mx-auto">
                        An Indian-based outsourcing provider specializing in UK-centric career and education solutions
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
                            Built on principles of integrity, expertise, and client success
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
                                To revolutionize access to global talent by delivering ethical, efficient, and specialized workforce solutions that drive client growth in the UK market.
                            </p>
                        </div>
                        
                        {/* Vision */}
                        <div className="group p-8 md:p-10 bg-white rounded-2xl border-2 border-indigo-100 hover:border-indigo-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                                <TrendingUp className="w-7 h-7 text-indigo-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
                            <p className="text-slate-600 leading-relaxed">
                                To be the undisputed leader in cross-border career and education outsourcing, known for compliance, quality, and measurable success.
                            </p>
                        </div>
                        
                        {/* Values */}
                        <div className="group p-8 md:p-10 bg-white rounded-2xl border-2 border-red-100 hover:border-red-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-500 transition-colors">
                                <Heart className="w-7 h-7 text-red-500 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Core Values</h3>
                            <div className="space-y-3">
                                <div className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-2 flex-shrink-0"></div>
                                    <p className="text-slate-600"><span className="font-bold text-slate-900">Integrity:</span> Transparent operations</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-2 flex-shrink-0"></div>
                                    <p className="text-slate-600"><span className="font-bold text-slate-900">Specialization:</span> UK expertise</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-2 flex-shrink-0"></div>
                                    <p className="text-slate-600"><span className="font-bold text-slate-900">Client-Focus:</span> Tailored solutions</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Outsourcing Model - Compliance Notice */}
            <section className="py-16 md:py-20 bg-white px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="relative bg-gradient-to-br from-indigo-600 to-indigo-700 p-8 md:p-12 rounded-3xl shadow-2xl overflow-hidden">
                        {/* Decorative */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
                        
                        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl flex-shrink-0">
                                <Shield className="w-10 h-10 md:w-12 md:h-12 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                    Our Operational Structure
                                </h3>
                                <p className="text-indigo-100 text-base md:text-lg leading-relaxed mb-4">
                                    Moryn Network is legally headquartered in <span className="font-bold text-white">India</span>, providing all consulting and support services through our specialized <span className="font-bold text-white">Outsourced Virtual Teams</span>.
                                </p>
                                <p className="text-indigo-50 text-sm md:text-base">
                                    This model ensures global reach and efficiency while maintaining clear corporate and compliance standards required for international partnerships and payments.
                                </p>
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
                            Our Specialized Divisions
                        </h2>
                        <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto">
                            Two core areas critical to your success in the UK market
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
                        
                        {/* Division 1: Career Guidance */}
                        <div className="group bg-white p-8 md:p-10 rounded-3xl shadow-xl border-2 border-blue-100 hover:border-blue-400 transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                                <Briefcase className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                            </div>
                            
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                                Moryn Career Guidance
                            </h3>
                            <p className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wider">
                                Post-Study Work Support
                            </p>
                            <p className="text-slate-600 mb-6 pb-6 border-b border-slate-200 leading-relaxed">
                                Strategic career planning and job readiness solutions for international students seeking Post-Study Work opportunities in the UK Care Sector.
                            </p>
                            
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">PSW Application</span> & Guidance
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Compliance</span> & Document Verification
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Interview Mastery</span> & References
                                    </span>
                                </li>
                            </ul>
                            
                            <a 
                                href="/mcg" 
                                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                            >
                                View Packages 
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>

                        {/* Division 2: Education Consultancy */}
                        <div className="group bg-white p-8 md:p-10 rounded-3xl shadow-xl border-2 border-indigo-100 hover:border-indigo-400 transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                                <GraduationCap className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors" />
                            </div>
                            
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                                Moryn Education Consultancy
                            </h3>
                            <p className="text-sm font-semibold text-indigo-600 mb-4 uppercase tracking-wider">
                                UK University Admissions
                            </p>
                            <p className="text-slate-600 mb-6 pb-6 border-b border-slate-200 leading-relaxed">
                                Expert guidance and end-to-end support for international students applying to top universities across the United Kingdom.
                            </p>
                            
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">University Admissions</span> & Selection
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">Student Visa</span> (Tier 4) Guidance
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="text-slate-700">
                                        <span className="font-semibold text-slate-900">SOP & LOR</span> Writing Assistance
                                    </span>
                                </li>
                            </ul>
                            
                            <a 
                                href="/mec" 
                                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
                            >
                                Start Your Journey 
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
                            Founded on the principle of providing clear pathways for global aspirations
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                        
                        {/* Founding Story */}
                        <div className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200">
                            <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-6 shadow-lg">
                                <Image
                                    src="/assets/mn.png"
                                    alt="Moryn Network Team"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Award className="w-6 h-6 text-blue-600" />
                                Founding Story
                            </h3>
                            <p className="text-slate-700 leading-relaxed">
                                Moryn Network was established in {establishedYear} by a team of international experts who recognized the need for specialized, compliant support for UK-bound students and professionals. Our Indian roots allow us to offer high efficiency and cost-effectiveness, delivering global standards of service.
                            </p>
                        </div>
                        
                        {/* Leadership Statement */}
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 md:p-10 rounded-3xl border-2 border-blue-200 flex flex-col justify-center">
                            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                                <Users className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Leadership Statement</h3>
                            <blockquote className="text-lg md:text-xl text-slate-700 border-l-4 border-blue-600 pl-6 mb-6 italic leading-relaxed">
                                "Our commitment is simple: providing compliant, ethical, and results-driven outsourcing solutions that pave the way for successful UK careers and education for our clients globally."
                            </blockquote>
                            <div className="pt-4 border-t border-blue-200">
                                <p className="font-bold text-blue-900 text-lg">The Moryn Network Leadership Team</p>
                                <p className="text-sm text-slate-600 mt-1">Focused on Integrity and Client Success</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. CTA Section - Modern Design */}
            <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-900 text-white px-4 overflow-hidden">
                {/* Decorative */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
                
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
                        Ready to Partner with Us?
                    </h2>
                    <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Connect with our dedicated virtual teams for specialized guidance and strategic partnership opportunities
                    </p>
                    <a href="/contact">
                        <button className="inline-flex items-center gap-3 bg-white text-blue-900 font-bold py-4 px-10 rounded-xl text-lg hover:bg-blue-50 transition-all shadow-2xl hover:shadow-3xl hover:-translate-y-1">
                            Request a Consultation
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </a>
                </div>
            </section>
        </div>
    );
};

export default CompanyServicesPage;