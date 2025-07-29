import { useEffect, useState } from 'react'
import './header.css'

function Header() {
    const [showModal, setshowModal] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('currentMode') ?? 'darck');
    useEffect(() => {
        if (theme === "light") {
            document.body.classList.remove("darck")
            document.body.classList.add("light")
        } else {
            document.body.classList.remove("light")
            document.body.classList.add("darck")
        }
    }, [theme]);
    return (
        <header className='flex'>
            <button onClick={() => {
                setshowModal(true)
            }} className='menu icon-menu flex' />
            <div />
            <nav>
                <ul className='flex'>
                    <li><a href="">About</a></li>
                    <li><a href="">Articles</a></li>
                    <li><a href="">Projects</a></li>
                    <li><a href="">Speaking</a></li>
                    <li><a href="">Content</a></li>
                </ul>
            </nav>
            <button onClick={() => {
                //Send Value to LocalStorage 
                localStorage.setItem('currentMode', theme === 'darck' ? 'light' : 'darck')
                setTheme(localStorage.getItem('currentMode'))
            }}
                className='mode flex'>
                {theme === 'darck' ? (<span className='icon-moon'></span>) : (<span className='icon-sun'></span>)}
            </button>

            {showModal && (
                <div className='fixed'>
                    <ul className='modal'>
                        <li>
                            <button className='icon-close' onClick={() => {
                                setshowModal(false)
                            }} />
                        </li>
                        <li><a href="">About</a></li>
                        <li><a href="">Articles</a></li>
                        <li><a href="">Projects</a></li>
                        <li><a href="">Speaking</a></li>
                        <li><a href="">Content</a></li>
                    </ul>
                </div>
            )}




        </header>

    )
}

export default Header
