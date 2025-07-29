import { useState } from 'react'
import './main.css'
import { myProjects } from './myProjects';
import { motion, AnimatePresence } from "framer-motion";





function Main() {
    const [currentActive, setcurrentActive] = useState("all");
    const [arr, setArr] = useState(myProjects);
    const handleClick = (buttonCategory) => {
        setcurrentActive(buttonCategory)

        if (buttonCategory != 'all') {
            const newArr = myProjects.filter((item) => {

                const getCat = item.category.find((itemCat) => {
                    return itemCat === buttonCategory
                })


                return getCat === buttonCategory
            })
            setArr(newArr);
        } else {
            setArr(myProjects)
        }


    }

    return (
        <main className='flex'>
            <section className='flex left-section '>
                <button onClick={() => handleClick('all')}
                    className={currentActive === "all" ? "active" : null}>
                    All Projects
                </button>
                <button onClick={() => handleClick('css')}
                    className={currentActive === "css" ? "active" : null}>
                    HTML & CSS
                </button>
                <button onClick={() => handleClick('js')}
                    className={currentActive === "javaScript" ? "active" : null}>
                    JavaScript
                </button>
                <button onClick={() => handleClick('react')}
                    className={currentActive === "react" ? "active" : null}>
                    React & MUI
                </button>
                <button onClick={() => handleClick('node')}
                    className={currentActive === "node" ? "active" : null}>
                    Node & Express
                </button>
            </section>

            <section className='flex right-section'>
                <AnimatePresence>

                    {arr.map((item) => {
                        return (
                            <motion.article
                                layout
                                initial={{ transform: "scale(0)" }}
                                animate={{ transform: "scale(1)" }}
                                transition={{ type: 'spring' ,damping : 8, stiffness:50 }}
                                key={item.imgPath}
                                className='card popular-movies'>

                                <img width={266} src={item.imgPath} alt="" />

                                <div style={{ width: '266px' }} className="box">
                                    <h1 className='title'>{item.projectTitle}</h1>
                                    <p className='sub-title'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis elementum velit sed lorem ultrices hendrerit.</p>
                                    <div className="flex icons">
                                        <div style={{ gap: "11px" }} className='flex '>
                                            <div className="icon-link"></div>
                                            <div className="icon-github"></div>
                                        </div>
                                        <a className='link flex' href="">more
                                            <span style={{ alignSelf: "end" }} className='icon-arrow-right'></span>
                                        </a>
                                    </div>
                                </div>
                            </motion.article>
                        )
                    })}
                </AnimatePresence>
            </section>
        </main>
    )
}

export default Main
