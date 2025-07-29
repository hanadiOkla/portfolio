import React from 'react'
import   "./footer.css";

function Footer() {
    return (
        <footer className='flex'>
            <ul className='flex'>
                <li><a href="">About </a></li>
                <li><a href="">Projects</a></li>
                <li><a href="">Speaking</a></li>
                <li><a href="">Content</a></li>
            </ul>
            <p>© 2025 <a style={{color:'var(--blue)'}} href='https://eng-hanadiokla.mystrikingly.com/'>eng.hanadiOkla</a>. All rights reserved.</p>
        </footer>
    )
}

export default Footer
