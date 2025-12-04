import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import { Footer } from './components/Footer';

// user pages
import HomePage from './pages/HomePage';
import { ContactPage } from './pages/ContactPage';
import AboutPage from './pages/AboutPage';

// static pages
import FellowshipPage from './pages/static/FellowshipPage';
import MasteryPage from './pages/static/MasteryPage';
import ExamCoursesPage from './pages/static/ExamCoursesPage';
import StudentCoursesPage from './pages/static/StudentCoursesPage';
import ShortCoursesPage from './pages/static/ShortCoursesPage';

// fellowship pages
import FixedOrthodonticsPage from './pages/static/fellowships/FixedOrthodonticsPage';


// mastery pages
import FixedOrthodonticsMasteryPage from './pages/static/mastery/FixedOrthodonticsMasteryPage';


// online course pages
import OnlineFixedOrthodonticsPage from './pages/static/online/OnlineFixedOrthodonticsPage';


import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="grow">
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Static Course Categories */}
          <Route path="/courses/fellowship" element={<FellowshipPage />} />
          <Route path="/courses/mastery" element={<MasteryPage />} />
          <Route path="/courses/exam" element={<ExamCoursesPage />} />
          <Route path="/courses/student" element={<StudentCoursesPage />} />
          <Route path="/courses/short-courses" element={<ShortCoursesPage />} />

          {/* Static Course Details */}
          <Route path="/courses/fellowship/fixed-orthodontics" element={<FixedOrthodonticsPage />} />


          <Route path="/courses/mastery/fixed-orthodontics" element={<FixedOrthodonticsMasteryPage />} />


          {/* online courses */}
          <Route path="/courses/online/fixed-orthodontics" element={<OnlineFixedOrthodonticsPage />} />


          {/* static */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

