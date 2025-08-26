import Footer5 from "@/components/footers/Footer5";
import Header5 from "@/components/headers/Header5";
import Blogs from "@/components/homes/home-6/Blogs";
import Brands from "@/components/homes/home-6/Brands";
import HeroFeature from "@/components/innerpages/features/Hero";
import Cta from "@/components/homes/home-6/Cta";
import Brands3 from "@/components/common/Brands2";
import Elements from "@/components/homes/home-6/Elements";
import Faq from "@/components/homes/home-6/Faq";
import Features from "@/components/homes/home-6/Features";
import Hero from "@/components/homes/home-6/Hero";
import KeyFeatures from "@/components/homes/home-6/KeyFeatures";
import Pricing from "@/components/homes/home-6/Pricing";
import Team from "@/components/homes/home-6/Team";
import Testimonials from "@/components/homes/home-6/Testimonials";
import VideoComponent from "@/components/homes/home-6/VideoComponent";
import React, { useState } from "react";
import MetaComponent from "@/components/common/MetaComponent";
import About from "@/components/innerpages/About";
import Contact1 from "@/components/innerpages/Contact1";
const metadata = {
  title:
    "Home 6 || Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function HomePage6() {
  const [activeTab, setActiveTab] = useState(1);
  return (
    <>
      <MetaComponent meta={metadata} />
      <div
        style={{ overflow: "clip" }}
        className="uni-body page-wrapper panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 home-6 bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl-max dom-ready"
      >
        <Header5 />
        <div id="wrapper" className="wrap">
          <Hero />
          <About />
          <div
            id="main_features"
            className="main-features section panel overflow-hidden"
          >
            <div className="section-outer panel pb-6 xl:pb-9">
              <div className="container max-w-xl lg:max-w-lg">
                <div
                  className="section-inner panel"
                  data-anime="onview: -100; targets: >*; translateY: [48, 0]; opacity: [0, 1]; easing: spring(1, 80, 10, 0); duration: 450; delay: anime.stagger(100, {start: 100});"
                >
                  <div className="panel vstack items-center gap-2 xl:gap-3 mb-4 sm:mb-8 xl:mb-9 sm:max-w-600px xl:max-w-700px mx-auto text-center">
                    <h2 className="h3 lg:h2 xl:h1 m-0">
                      Powerful features for smarter land sales
                    </h2>
                    <p className="fs-6 xl:fs-5 text-dark dark:text-white text-opacity-70">
                      List properties, reach buyers, and boost your sales effortlessly.
                    </p>
                  </div>
                  <div className="panel vstack gap-4 xl:gap-6">
                    <div className="panel px-3 rounded-2 bg-secondary dark:bg-gray-800">
                      <ul
                        className="main-features-nav hstack text-center overflow-auto"
                        data-uc-switcher="connect: .main-features-switcher; active: 1; animation: uc-animation-fade;"
                        role="tablist"
                      >
                        <li
                          className={`${activeTab == 1 ? "uc-active" : ""}`}
                          onClick={() => setActiveTab(1)}
                          role="presentation"
                        >
                          <a className="h6 lg:h5 text-nowrap m-0">Property History</a>
                        </li>
                        <li
                          onClick={() => setActiveTab(2)}
                          className={`${activeTab == 2 ? "uc-active" : ""}`}
                          role="presentation"
                        >
                          <a className="h6 lg:h5 text-nowrap m-0">Agent Workflow</a>
                        </li>
                      </ul>
                    </div>
                    <div
                      className="main-features-switcher uc-switcher overflow-hidden"
                      role="presentation"
                      style={{ touchAction: "pan-y pinch-zoom" }}
                    >
                      {activeTab == 1 && (
                        <div className="uc-active">
                          <div className="feature-item panel">
                            <div className="row child-cols col-match justify-between g-4">
                              <div className="col-12 sm:col-6">
                                <figure className="featured-image m-0 rounded ratio ratio-1x1 rounded-2 overflow-hidden">
                                  <img
                                    className="media-cover image"
                                    alt="Share tools quickly and confidently in minutes"
                                    src="/listr_website/assets/images/lands/home_land.jpg"
                                    width="1200"
                                    height="1200"
                                  />
                                </figure>
                              </div>
                              <div className="col-12 sm:col-6">
                                <div className="panel">
                                  <div className="panel vstack justify-center gap-4 h-100 sm:p-3 lg:p-4">
                                    <div>
                                      <div className="panel vstack gap-2">
                                        <h3 className="h4 sm:h3 lg:h2 m-0">
                                          Track every change and update made to your listings.
                                        </h3>
                                        <p className="fs-6 lg:fs-5 opacity-70 dark:opacity-80">
                                          Maintain full transparency between agents, brokers, and clients.
                                          create a custom proposal with dynamic and Ensure accurate records for all transactions.See who viewed, updated, or approved each property.

                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      {activeTab == 2 && (
                        <div className="uc-active">
                          <div className="feature-item panel">
                            <div className="row child-cols col-match justify-between g-4">
                              <div className="col-12 sm:col-6">
                                <figure className="featured-image m-0 rounded ratio ratio-1x1 rounded-2 overflow-hidden">
                                  <img
                                    className="media-cover image"
                                    alt="Connect every part of your entire business"
                                    src="/listr_website/assets/images/lands/manage_property.jpg"
                                    width="1200"
                                    height="1200"
                                  />
                                </figure>
                              </div>
                              <div className="col-12 sm:col-6">
                                <div className="panel">
                                  <div className="panel vstack justify-center gap-4 h-100 sm:p-3 lg:p-4">
                                    <div>
                                      <div className="panel vstack gap-2">
                                        <h3 className="h4 sm:h3 lg:h2 m-0">
                                          Visualize your workflow for better efficiency and clarity.
                                        </h3>
                                        <p className="fs-6 lg:fs-5 opacity-70 dark:opacity-80">
                                          Manage property sales from inquiry to closure seamlessly.Assign tasks to agents,
                                          schedule viewings, and follow-ups.Automate reminders and updates for faster deals
                                        </p>

                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <HeroFeature />
          <div
            id="clients_brands"
            className="clients-brands section panel overflow-hidden"
          >
            <div className="section-outer panel pt-6 pb-8 sm:pt-8 sm:pb-9 xl:py-9">
              <h5
                className="h6 sm:h5 text-center mb-4 sm:mb-6 xl:mb-8"
                data-anime="onview: -100; translateY: [48, 0]; opacity: [0, 1]; easing: spring(1, 80, 10, 0); duration: 450; delay: 200;"
              >
                Trusted by well-known brands.
              </h5>
              <div
                className="block-panel panel"
                data-anime="onview: -100; translateY: [48, 0]; opacity: [0, 1]; easing: spring(1, 80, 10, 0); duration: 450; delay: 250;"
              >
                <div className="element-brands max-w-950px m-auto text-gray-900 dark:text-white">
                  <Brands3 />
                </div>
              </div>
            </div>
          </div>
          {/* <VideoComponent /> */}

          <Pricing />
          <Testimonials />
          <Faq />
          <Contact1 />
        </div>
        <Footer5 />
      </div>
    </>
  );
}
