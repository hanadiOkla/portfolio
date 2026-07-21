import { useState } from "react";
import "./main.css";
import { myProjects } from "./myProjects";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

function Main() {
  const [currentActive, setcurrentActive] = useState("all");
  const [arr, setArr] = useState(myProjects);

  const handleClick = (buttonCategory) => {
    setcurrentActive(buttonCategory);

    if (buttonCategory !== "all") {
      const newArr = myProjects.filter((item) => {
        return item.category.includes(buttonCategory);
      });
      setArr(newArr);
    } else {
      setArr(myProjects);
    }
  };

  return (
    <main id="projects" className="flex">
      {/* قسم الفلترة */}
      <section className="flex left-section">
        <button
          onClick={() => handleClick("all")}
          className={currentActive === "all" ? "active" : null}
        >
          All Projects
        </button>
        <button
          onClick={() => handleClick("mern")}
          className={currentActive === "mern" ? "active" : null}
        >
          MERN
        </button>
        <button
          onClick={() => handleClick("LaravelReact")}
          className={currentActive === "LaravelReact" ? "active" : null}
        >
          Laravel & React
        </button>
        <button
          onClick={() => handleClick("react")}
          className={currentActive === "react" ? "active" : null}
        >
          React & MUI
        </button>
        <button
          onClick={() => handleClick("Bootstrap")}
          className={currentActive === "Bootstrap" ? "active" : null}
        >
          Laravel & Bootstrap
        </button>
      </section>

      {/* قسم عرض المشاريع */}
      <section className="flex right-section">
        <AnimatePresence>
          {arr.map((item) => {
            return (
              <motion.article
                layout="position"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{
                  type: "spring",
                  damping: 12,
                  stiffness: 60,
                }}
                key={item.id}
                className="card popular-movies"
              >
                <img width={266} src={item.imgPath} alt={item.projectTitle} />

                <div style={{ width: "266px" }} className="box">
                  <h1 className="title">{item.projectTitle}</h1>

                  {/* الوصف المختصر الذي يغطي الكارد بطريقة متناسقة */}
                  <p className="sub-title">
                    {item.subTitle}
                  </p>

                  <div className="flex icons">
                    <div style={{ gap: "11px" }} className="flex">
                      {/* يظهر رابط الموقع فقط عند وجود رابط فعال لا يساوي null أو فارغ */}
                      {item.websiteLink && (
                        <a
                          href={item.websiteLink}
                          target="_blank"
                          rel="noreferrer"
                          className="icon-link"
                          title="Visit Website"
                        ></a>
                      )}

                      {/* يظهر زر GitHub فقط عند وجود رابط ينتهي برمز المشروع */}
                      {item.githubLink && (
                        <a
                          href={item.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          className="icon-github"
                          title="View Code on GitHub"
                        ></a>
                      )}
                    </div>

                    <Link
                      className="link flex"
                      to={`/project/${encodeURIComponent(item.projectTitle)}`}
                    >
                      more
                      <span
                        style={{ alignSelf: "end" }}
                        className="icon-arrow-right"
                      ></span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </section>
    </main>
  );
}

export default Main;