import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowRight, BookOpen, Video, CheckCircle, PlayCircle } from 'lucide-react';

export default function StudentCoursesPage() {
    const navigate = useNavigate();

    const subjects = [
        "Orthodontics", "Dentofacial Orthopedics", "Cephalometrics", "Dental Anatomy",
        "Dental materials", "Oral surgery", "Pedodontics"
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative bg-slate-900 text-white pt-32 pb-20 overflow-hidden">
                <div
                    className="absolute inset-0 opacity-80 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('/StudentCoursesPage.png')" }}
                ></div>
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-white/5 z-10"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/30 text-[#d4af37] mb-6 text-sm font-medium backdrop-blur-sm">
                        <GraduationCap className="h-4 w-4" />
                        Student Programs
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight text-white drop-shadow-lg">
                        Student <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">
                            Courses
                        </span>
                    </h1>

                    <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                        Online & Offline Dental education hub for Dentists and Dental students. We are 100% committed to quality Orthodontics education.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left Column: Content */}
                    <div className="space-y-10">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-2xl font-bold text-[#0f172a] mb-6 font-serif">Comprehensive E-Learning</h2>
                            <div className="space-y-6 text-slate-600 leading-relaxed">
                                <p>
                                    Indian Dental Academy is a leader in continuing dental education and skill enhancement programs. We offer a wide range of formats for dental students, backed by a team of expert dental specialists dedicated to teaching current concepts and trends.
                                </p>
                                <p>
                                    We have prepared highly effective educational videos for dental students covering all subjects from the first to the final year. With over <span className="text-[#d4af37] font-bold">700+ videos</span>, our lectures are presented by top lecturers in a simple yet elaborate way for clarity of concepts.
                                </p>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-10 w-10 rounded-lg bg-[#0f172a] flex items-center justify-center text-[#d4af37]">
                                    <BookOpen className="h-5 w-5" />
                                </div>
                                <h3 className="text-xl font-bold text-[#0f172a]">Subjects Covered</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {subjects.map((subject, index) => (
                                    <span
                                        key={index}
                                        className="inline-flex items-center px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-sm text-slate-600 hover:border-[#d4af37] hover:text-[#d4af37] transition-colors cursor-default"
                                    >
                                        {subject}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Video & Info */}
                    <div className="space-y-8">
                        {/* Video Placeholder */}
                        <div className="relative group rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900 aspect-video">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-50 group-hover:opacity-40 transition-opacity"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <a
                                    href="https://www.youtube.com/playlist?list=PL4GxLqfq0Wle9L4efDGtl_9scEHKqvHqW"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="h-20 w-20 bg-[#d4af37] rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform"
                                >
                                    <PlayCircle className="h-10 w-10 fill-current" />
                                </a>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/80 to-transparent">
                                <p className="text-white font-medium">Watch Sample Lectures</p>
                                <p className="text-slate-300 text-sm">Preview our comprehensive video library</p>
                            </div>
                        </div>

                        <div className="bg-linear-to-br from-[#0f172a] to-[#1e293b] p-8 rounded-2xl text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-4 font-serif flex items-center gap-2">
                                    <Video className="h-5 w-5 text-[#d4af37]" />
                                    Premium Content
                                </h3>
                                <ul className="space-y-4 mb-6">
                                    <li className="flex items-start gap-3 text-slate-300 text-sm">
                                        <CheckCircle className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span>High quality content lectures selected by best instructors</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-300 text-sm">
                                        <CheckCircle className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span>Professional production with expert technicians and editors</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-300 text-sm">
                                        <CheckCircle className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span>Beneficial for both Indian and international dental students</span>
                                    </li>
                                </ul>

                                <button
                                    onClick={() => navigate('/contact')}
                                    className="w-full btn-gold py-3 text-sm font-medium shadow-lg"
                                >
                                    Get Access Now
                                </button>
                            </div>
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
