import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // امنح React فرصة لتركيب العنصر المستهدف قبل التمرير إليه بعد تغيير الصفحة
      const raf = requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      });
      return () => cancelAnimationFrame(raf);
    }

    // تصفير موضع التمرير ونقل الشاشة للأعلى فوراً عند الانتقال
    window.scrollTo(0, 0);

    // الأنميشن أحياناً يحتجز الأوفرفلو، هذا السطر يضمن تحرير الصفحة بالكامل
    const timer = setTimeout(() => {
      document.body.style.overflow = 'auto';
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;