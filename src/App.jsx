import Hero from './components/2-hero/Hero'
import Header from './components/1-header/Header'
import Main from './components/3-main/Main'
import Contact from './components/4-contact/contact'
import Footer from './components/5-footer/Footer'
import ProjectDetails from './components/6-projectDetails/ProjectDetails' // قم بإنشاء هذا الملف كما في الرد السابق
import ScrollToTop from './components/ScrollToTop';
import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// 1. مكون الصفحة الرئيسية الذي يجمع كل العناصر التي كانت تظهر معاً
const Home = () => (
  <>
    <Hero />
    <div className='divider' />
    <Main />
    <div className='divider' />
    <Contact />
  </>
)

function App() {
  const [showScrollBtn, setshowScrollBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setshowScrollBtn(true)
      } else {
        setshowScrollBtn(false)
      }
    };

    window.addEventListener("scroll", handleScroll);
    
    // تنظيف المتابع عند إغلاق المكون لمنع تسريب الذاكرة
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div id="up" className='container'>
        {/* الهيدر يظهر في كل الصفحات */}
        <Header />

        {/* هنا نحدد أي جزء يتغير بناءً على الرابط (URL) */}
        <Routes>
          {/* المسار الرئيسي يعرض عناصر الصفحة بالكامل */}
          <Route path="/" element={<Home />} />
          
          {/* مسار صفحة التفاصيل يعرض فقط تفاصيل المشروع المختار */}
          <Route path="/project/:title" element={<ProjectDetails />} />
        </Routes>

        <div className='divider' />
        {/* الفوتر يظهر في كل الصفحات */}
        <Footer />

        {/* زر العودة للأعلى */}
        <a style={{ opacity: showScrollBtn ? 1 : 0, transition: "1s" }} href="#up">
          <button className='icon-keyboard_arrow_up scroll2Top'></button>
        </a>
      </div>
    </Router>
  )
}

export default App