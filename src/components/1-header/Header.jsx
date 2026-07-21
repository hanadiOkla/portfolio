import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './header.css'

function Header() {
    const [showModal, setshowModal] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('currentMode') ?? 'darck');
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (theme === "light") {
            document.body.classList.remove("darck")
            document.body.classList.add("light")
        } else {
            document.body.classList.remove("light")
            document.body.classList.add("darck")
        }
    }, [theme]);

    // دالة موحدة للتنقل بين الأقسام في الصفحة الرئيسية أو الانتقال إليها من صفحة للتفاصيل
    const scrollToSection = (e, sectionId) => {
        e.preventDefault();
        setshowModal(false);

        if (location.pathname === '/') {
            // إذا كنا بالصفحة الرئيسية: انزل للقسم بسلاسة
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
            // إذا كنا بصفحة التفاصيل: ارجع للهوم مع الـ Hash
            navigate(`/#${sectionId}`);
        }
    };

    return (
        <header className='flex sticky-header'>
            <button onClick={() => setshowModal(true)} className='menu icon-menu flex' />
            <div />
            
            <nav>
                <ul className='flex'>
                    <li>
                        <a href="/#about" onClick={(e) => scrollToSection(e, 'about')}>About</a>
                    </li>
                    <li>
                        <a href="/#projects" onClick={(e) => scrollToSection(e, 'projects')}>Projects</a>
                    </li>
                    <li>
                        <a href="/#contact" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a>
                    </li>
                </ul>
            </nav>

            <button 
                onClick={() => {
                    const nextMode = theme === 'darck' ? 'light' : 'darck';
                    localStorage.setItem('currentMode', nextMode);
                    setTheme(nextMode);
                }}
                className='mode flex'
            >
                {theme === 'darck' ? (<span className='icon-moon'></span>) : (<span className='icon-sun'></span>)}
            </button>

            {showModal && (
                <div className='fixed'>
                    <ul className='modal'>
                        <li>
                            <button className='icon-close' onClick={() => setshowModal(false)} />
                        </li>
                        <li>
                            <a href="/#about" onClick={(e) => scrollToSection(e, 'about')}>About</a>
                        </li>
                        <li>
                            <a href="/#projects" onClick={(e) => scrollToSection(e, 'projects')}>Projects</a>
                        </li>
                        <li>
                            <a href="/#contact" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    )
}

export default Header