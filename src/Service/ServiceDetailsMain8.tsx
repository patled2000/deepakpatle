import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/ui_ux.webp";
import thumbtwo from "./Services_image/ui_ux_our_approach.webp";

const ServiceDetailsMain8 = () => {
  return (
    <section className="section service-details fade-wrapper" style={{background:"white"}}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="service-details__slider">
              <div className="service-details__slider-single">
                <div className="poster fade-top">
                  <Image src={thumbone} alt="Image" />
                </div>
                <div className="details-group section__cta text-start">
                  <h3 className="title-anim text-black">Designing seamless digital experiences that engage, retain, and convert.</h3>
                  <p className="text-black" >
                    We specialize in crafting user-centric interfaces for web and mobile platforms, combining aesthetic precision with functional clarity. Our design process is guided by usability, consistency, and the goal of delivering meaningful interactions that drive results.

                  </p>
                  <p className="text-black">
                    <span style={{fontWeight:"700"}}>User-Centered Approach:</span>  Every design decision is backed by user behavior, ensuring seamless navigation and interaction.

                     
                  </p>
                   <p className="text-black">
                    <span style={{fontWeight:"700"}}>Clean and Functional Interfaces:</span> Clean layouts, smart flows, and thoughtful touchpoints that guide users effortlessly through your platform.

                     
                  </p> <p className="text-black">
                    <span style={{fontWeight:"700"}}>Cross-Platform Consistency:</span> Whether it’s web or mobile, we create cohesive and responsive designs that deliver a unified brand experience.
                     
                  </p> <p className="text-black">
                    <span style={{fontWeight:"700"}}>Interaction-Driven Design:</span>  We focus on micro-interactions and design psychology to enhance usability and keep users engaged.

                     
                  </p>
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                        <p className="text-black">
                          We design with purpose, not just pixels. <br />
                        Our UI/UX process starts with collaborative discovery sessions and a structured
                         questionnaire to understand user behavior, brand goals, and platform needs. 
                         We wireframe user journeys, map intuitive flows, and design interfaces that are visually engaging and functionally seamless. Every screen is crafted to enhance usability, drive interaction, and reflect your brand’s personality.
                        </p>
                      </div>
                    </div>
                    <div className="col-12 col-lg-5">
                      <div className="poster-small">
                        <Image src={thumbtwo} alt="Image" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailsMain8;
