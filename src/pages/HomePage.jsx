import {
  Award,
  Users,
  Globe,
  CheckCircle,
  BookOpen,
  Video,
  Clock,
  Star,
  Sparkles,
  Shield,
  Stethoscope,
  ArrowRight,
  GraduationCap
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  const highlights = [
    {
      icon: Star,
      title: "Specialized Focus",
      description:
        "Exclusively dedicated to Fixed Orthodontics education",
    },
    {
      icon: Stethoscope,
      title: "Clinical Excellence",
      description:
        "Hands-on training on patients and typodonts",
    },
    {
      icon: Shield,
      title: "IDA Certified",
      description: "Conducted by Indian Dental Academy",
    },
    {
      icon: BookOpen,
      title: "Comprehensive",
      description: "From basics to advanced wire bending techniques",
    },
  ];

  const programs = [
    {
      title: "Fellowship in Fixed Orthodontics",
      description:
        "A comprehensive 6-month blended program with online theory and intensive on-site clinical training.",
      duration: "6 Months",
      format: "Hybrid",
      features: [
        "Online Theory Modules",
        "Hands-on Patient Training",
        "Case Discussions",
        "Certification",
      ],
      action: () => navigate("/courses/fellowship/fixed-orthodontics"),
      badge: "Most Popular",
      icon: GraduationCap
    },
    {
      title: "Mastery in Fixed Orthodontics",
      description:
        "An intensive 6-day chairside bootcamp focused on procedural excellence and wire bending skills.",
      duration: "6 Days",
      format: "On-site",
      features: [
        "Wire Bending Exercises",
        "Typodont Training",
        "Clinical Tips & Tricks",
        "Fast-track Learning",
      ],
      action: () => navigate("/courses/mastery/fixed-orthodontics"),
      icon: Award
    },
    {
      title: "Online Fixed Orthodontics",
      description:
        "Self-paced video learning library covering the complete theoretical foundation of orthodontics.",
      duration: "1 Year Access",
      format: "Online",
      features: [
        "HD Video Lectures",
        "Case Presentations",
        "Flexible Learning",
        "Global Access",
      ],
      action: () => navigate("/courses/online/fixed-orthodontics"),
      icon: Globe
    },
    {
      title: "Student Orthodontics",
      description:
        "Curated curriculum for dental students to master the fundamentals of orthodontic theory and practice.",
      duration: "Self-paced",
      format: "Online",
      features: [
        "Exam Preparation",
        "Concept Clarity",
        "Visual Demonstrations",
        "Academic Support",
      ],
      action: () => navigate("/courses/student"),
      icon: BookOpen
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-80 bg-[url('/HomePage.png')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-white/5"></div>

        {/* Animated background elements */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[#d4af37]/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#d4af37]/5 rounded-full blur-[80px]"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] mb-8 animate-fade-in-up backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-semibold tracking-wider uppercase">Exclusively for Fixed Orthodontics</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight font-serif drop-shadow-lg">
            Master the Art of <br />
            <span className="text-transparent bg-clip-text bg-[linear-gradient(to_right,#d4af37,#f3e5ab,#d4af37,#f3e5ab,#d4af37)] bg-[length:200%_auto] animate-shine">
              Fixed Orthodontics
            </span>
          </h1>

          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
            Elevate your dental practice with India's premier orthodontic training.
            Conducted by the <span className="text-white font-medium border-b border-[#d4af37]/50">Indian Dental Academy</span>,
            designed for general practitioners seeking clinical precision.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => document.getElementById('programs').scrollIntoView({ behavior: 'smooth' })}
              className="bg-linear-to-r from-[#d4af37] to-[#b4941f] text-[#0f172a] font-bold text-lg px-8 py-4 rounded-xl shadow-lg shadow-[#d4af37]/20 hover:shadow-[#d4af37]/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Explore Courses
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="px-8 py-4 rounded-xl border border-white/20 text-white font-medium hover:bg-white/10 hover:border-white/40 transition-all duration-300 backdrop-blur-sm"
            >
              Contact Admissions
            </button>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/50 hover:border-[#d4af37]/50 hover:shadow-2xl hover:shadow-[#d4af37]/10 transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-slate-50 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-100 group-hover:border-[#d4af37]/30">
                  <item.icon className="h-6 w-6 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 font-serif group-hover:text-[#d4af37] transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-24 bg-slate-50 relative">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 font-serif">Our Specialized Programs</h2>
            <div className="h-1 w-24 bg-linear-to-r from-transparent via-[#d4af37] to-transparent mx-auto mb-6"></div>
            <p className="text-slate-600 text-lg">
              Choose the learning path that fits your career goals. From comprehensive fellowships to intensive bootcamps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program) => (
              <div
                key={program.title}
                className="bg-white rounded-2xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-[#d4af37]/50 hover:shadow-2xl hover:shadow-[#d4af37]/10 transition-all duration-300 flex flex-col group"
              >
                <div className="p-8 grow relative">
                  {/* Glow effect on hover */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-2xl group-hover:bg-[#d4af37]/10 transition-colors"></div>

                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div>
                      <span className="inline-flex items-center gap-2 text-[#d4af37] text-xs font-bold tracking-widest uppercase mb-3">
                        <program.icon className="h-3 w-3" />
                        {program.format} • {program.duration}
                      </span>
                      <h3 className="text-2xl font-bold text-slate-900 font-serif group-hover:text-[#d4af37] transition-colors">
                        {program.title}
                      </h3>
                    </div>
                    {program.badge && (
                      <span className="bg-linear-to-r from-[#d4af37] to-[#b4941f] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        {program.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-slate-600 mb-8 leading-relaxed border-b border-slate-100 pb-6">
                    {program.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {program.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm text-slate-600">
                        <CheckCircle className="h-4 w-4 text-[#d4af37] mr-3 shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 pt-0 mt-auto">
                  <button
                    onClick={program.action}
                    className="w-full py-4 rounded-xl border border-[#d4af37]/30 text-[#d4af37] font-bold hover:bg-[#d4af37] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-[#d4af37]/20"
                  >
                    View Program Details
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#d4af37]/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 font-serif">
            Ready to Transform Your Practice?
          </h2>
          <p className="text-xl text-slate-600 mb-10 font-light max-w-2xl mx-auto">
            Join the elite community of dentists mastering Fixed Orthodontics with the Indian Dental Academy.
          </p>
          <button
            onClick={() => navigate("/contact")}
            className="bg-linear-to-r from-[#d4af37] to-[#b4941f] text-white font-bold text-lg px-12 py-5 rounded-full shadow-xl shadow-[#d4af37]/20 hover:shadow-[#d4af37]/40 hover:scale-105 transition-all duration-300"
          >
            Enroll Now
          </button>
        </div>
      </section>
    </div>
  );
}
