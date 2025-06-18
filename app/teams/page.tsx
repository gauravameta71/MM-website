import React from "react";
import {
  TrendingUp,
  Video,
  Headphones,
  Building2,
  Megaphone,
  Code,
  Phone,
  FileText,
  Users,
  BarChart3,
  Clock,
  Shield,
  Eye,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import CalendarPopupButton from "../component/CalendarPopupButton";

interface TeamType {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface WorkflowStep {
  step: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Benefit {
  title: string;
  description: string;
}

const TeamBuildingSection: React.FC = () => {
  const teamTypes: TeamType[] = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Business Development & Sales Teams",
      description:
        "Drive revenue growth with dedicated sales professionals and lead generation specialists.",
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Video Editing & Creative Teams",
      description:
        "Bring your content to life with skilled video editors, graphic designers, and creative professionals.",
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Customer Support Teams",
      description:
        "Deliver exceptional customer service with multilingual support agents and help desk specialists.",
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Virtual Back Office Teams",
      description:
        "Streamline operations with administrative support, data entry, and back-office management.",
    },
    {
      icon: <Megaphone className="w-8 h-8" />,
      title: "Marketing Squads",
      description:
        "Amplify your brand with digital marketing experts, content creators, and campaign managers.",
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Tech & IT Teams",
      description:
        "Build and maintain your technology infrastructure with skilled developers and IT specialists.",
    },
  ];

  const workflowSteps: WorkflowStep[] = [
    {
      step: 1,
      title: "Discovery Call",
      description:
        "Understand your goals, requirements, and team specifications through a comprehensive consultation.",
      icon: <Phone className="w-6 h-6" />,
    },
    {
      step: 2,
      title: "Team Blueprint",
      description:
        "Define roles, responsibilities, tools, and workflows tailored to your specific business needs.",
      icon: <FileText className="w-6 h-6" />,
    },
    {
      step: 3,
      title: "Recruit & Onboard",
      description:
        "Carefully select, hire, and train team members to align with your company culture and standards.",
      icon: <Users className="w-6 h-6" />,
    },
    {
      step: 4,
      title: "Manage & Report",
      description:
        "Ongoing performance tracking, KPI monitoring, and transparent reporting for continuous optimization.",
      icon: <BarChart3 className="w-6 h-6" />,
    },
  ];

  const benefits: Benefit[] = [
    {
      title: "Quick Launch (2–4 weeks)",
      description: "Get your offshore team up and running in record time",
    },
    {
      title: "Fully Managed (HR, payroll, KPIs)",
      description:
        "Complete management of all administrative and operational aspects",
    },
    {
      title: "Transparent Reporting",
      description: "Regular updates and detailed performance analytics",
    },
    {
      title: "Flexible Scaling",
      description: "Scale your team up or down based on business requirements",
    },
  ];

  return (
    <section className="py-12 mt-14 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-xl md:text-4xl lg:text-5xl font-bold text-black mb-3 leading-tight whitespace-normal">
            Build Your Dream Team.
          </h2>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 whitespace-normal">
            Remotely. Effortlessly.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-4xl mx-auto mt-4 leading-relaxed px-4">
            Moryn Network helps you launch and manage dedicated offshore teams
            tailored to your goals - fast, flexible, and fully managed.
          </p>
        </div>

        {/* Team Types Grid */}
        <div className="mb-12 sm:mb-16 md:mb-20">
          <h3 className="text-xl sm:text-2xl font-bold text-black text-center mb-6 sm:mb-8 px-4">
            Choose Your Team Type
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {teamTypes.map((team, index) => (
              <div
                key={index}
                className="bg-white p-4 sm:p-6 md:p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="p-2 md:p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {team.icon}
                  </div>
                </div>
                <h4 className="text-sm sm:text-base md:text-lg font-semibold text-black mb-2 leading-tight">
                  {team.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {team.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Workflow */}
        <div className="mb-12 sm:mb-16 md:mb-20">
          <h3 className="text-xl sm:text-2xl font-bold text-black text-center mb-6 sm:mb-8 px-4">
            Our 4-Step Process
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {workflowSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-4 sm:p-6 md:p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 h-full">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-blue-600 text-white rounded-full font-bold text-sm sm:text-base md:text-lg">
                      {step.step}
                    </div>
                    <div className="text-blue-600">{step.icon}</div>
                  </div>
                  <h4 className="text-sm sm:text-base md:text-lg font-semibold text-black mb-2 leading-tight">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {/* Connector Arrow */}
                {index < workflowSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-gray-300">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Benefits and Case Study */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 mb-12 sm:mb-16">
          {/* Benefits List */}
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200">
            <h3 className="text-xl sm:text-2xl font-bold text-black mb-6 flex items-center">
              <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mr-3" />
              Key Benefits
            </h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                  </div>
                  <div className="ml-3 sm:ml-4">
                    <h4 className="text-sm sm:text-base md:text-lg font-semibold text-black mb-1">
                      {benefit.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Case Study Block */}
          <div className="bg-blue-50 p-6 sm:p-8 rounded-xl border border-blue-200">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-blue-600 rounded-full mr-3"></div>
              <h3 className="text-lg font-semibold text-black">
                Success Story
              </h3>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-black">
                US Healthcare Client
              </h4>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Deployed a 6-member RCM billing team specializing in medical
                coding, claims processing, and revenue cycle optimization.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-center p-3 sm:p-4 bg-white rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">
                    60%
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Reduced Overhead
                  </div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-white rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">
                    40%
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Faster Turnaround
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

       

        <div className="text-center bg-white p-8 sm:p-10 md:p-12 rounded-2xl border border-gray-200">
          <h3 className="text-2xl sm:text-3xl font-bold text-black mb-3">
            Ready to Build Your Offshore Team?
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-6 sm:mb-8 max-w-xl sm:max-w-2xl mx-auto">
            Let's discuss your specific requirements and create a custom
            solution that drives your business forward.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Schedule Call Button (with popup) */}
            <CalendarPopupButton
              label="Schedule Your Free Strategy Call"
              url="https://calendar.google.com/calendar/appointments/schedules/AcZssZ1lM4qIaPYddnswrdSRz7bGH9od-q47m_Gt2MO5h6AauhovWnc0bL3LLCzj1J1Sg31QU8QzGn0k?gv=true"
            />

            {/* Other Button */}
           <a href="/proposal-request">
           <button className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 border-2 border-black text-black font-semibold rounded-full hover:bg-black hover:text-white transition-all duration-200 hover:scale-105">
              Request a Custom Team Proposal
            </button>
           </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamBuildingSection;
