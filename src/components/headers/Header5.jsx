import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { openMobileMenu } from "@/utlis/toggleMobileMenu";
import { navItems } from "@/data/menu";
import addScrollspy from "@/utlis/addScrollSpy";

export default function Header5() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const isScrolledPast = currentScrollPos >= 500;

      setScrolledPast(isScrolledPast);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", addScrollspy);

    return () => {
      window.removeEventListener("scroll", addScrollspy);
    };
  }, []);
  return (
    <header
      className={`uc-header header-six uc-navbar-sticky-wrap z-999 uc-sticky ${scrolledPast ? " uc-sticky-below uc-sticky-fixed headerFixed" : ""
        }`}
      data-uc-sticky="start: 1200px; animation: uc-animation-slide-top; sel-target: .uc-navbar-container; cls-active: uc-navbar-sticky; cls-inactive: uc-navbar-transparent; end: !*;"
    >
      <nav
        className={`uc-navbar-container lg:mt-3 rounded-0 lg:rounded-pill uc-navbar-float ft-tertiary z-1 ${scrolledPast ? "uc-navbar-sticky" : "uc-navbar-transparent"
          } `}
        data-anime="translateY: [-40, 0]; opacity: [0, 1]; easing: easeOutExpo; duration: 750; delay: 0;"
      >
        <div className="uc-navbar-main" style={{ "--uc-nav-height": "80px" }}>
          <div className="container max-w-lg lg:max-w-950px xl:max-w-xl">
            <div
              className="uc-navbar min-h-64px lg:min-h-80px px-2 lg:px-0 text-gray-900 dark:text-white"
              data-uc-navbar="mode: click; animation: uc-animation-slide-top-small; duration: 150;"
            >
              <div className="uc-navbar-left">
                <div className="uc-logo">
                  <Link className="panel text-none" to={`/`}>
                    {(scrolledPast) ? <img
                      className="dark:d-none"
                      alt="Lexend"
                      src="/listr_website/assets/images/listr_black.svg"
                      width="90"
                      height="50"
                    /> : <img
                      className="dark:d-none"
                      alt="Lexend"
                      src="/listr_website/assets/images/Listr.svg"
                      width="90"
                      height="50"
                    />}
                    <img
                      className="d-none dark:d-block"
                      alt="Lexend"
                      src="/listr_website/assets/images/Listr.svg"
                      width="90"
                      height="50"
                    />
                  </Link>
                </div>
              </div>
              <div className="uc-navbar-center">
                <ul className="uc-navbar-nav gap-3 xl:gap-5 d-none lg:d-flex fs-5 fw-medium scrollSpyLinks">
                  {navItems.map((item, index) => (
                    <li key={index}>
                      <a
                        href={item.href}

                        className={item.active === index ? "uc-active" : ""}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="uc-navbar-right">
                <div className="d-none lg:d-block">
                  <a className="text-none fw-medium" href="https://spiderdesk.asia/listr/">
                    <span>Log in</span>
                  </a>
                </div>
                <div className="dropdown">
                  <button className="btn btn-sm btn-primary text-white text-none d-none lg:d-inline-flex dropdown-btn">Start Free Trial ▾</button>
                  <div className="dropdown-content" style={{ color: "black" }}>
                    <a href="https://spiderdesk.asia/listr/agency/signup">Agency Signup</a>
                    <a href="https://spiderdesk.asia/listr/agent/register">Agent Signup</a>
                  </div>
                </div>
                <a
                  className="d-block lg:d-none uc-icon uc-navbar-toggle-icon"
                  onClick={openMobileMenu}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <rect className="line-1" y="3" width="20" height="2"></rect>
                    <rect className="line-2" y="9" width="20" height="2"></rect>
                    <rect className="line-3" y="9" width="20" height="2"></rect>
                    <rect
                      className="line-4"
                      y="15"
                      width="20"
                      height="2"
                    ></rect>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
