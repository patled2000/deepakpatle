import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/Website_Development.webp";
import thumbtwo from "./Services_image/Website_Development_Our_approach.webp";

const ServiceDetailsMain7 = () => {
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
                  <h3 className="title-anim text-black">Built to impress. Engineered to perform.</h3>
                  <p className="text-black" >
                    We design and develop responsive, conversion-focused websites that not only look great—but work effortlessly across devices. Whether it’s a landing page or a full-scale platform, our websites are built to deliver seamless user experiences and measurable business results.

                  </p>
                  <p className="text-black" >
                     <span style={{fontWeight:"700"}}>Visually Impactful Design:</span>
                      We create clean, modern interfaces that reflect your brand identity and leave a strong first impression.

                  </p>
                  <p className="text-black" ><span style={{fontWeight:"700"}}>User-Friendly Navigation:</span> Clear layouts and intuitive structure guide users smoothly toward key actions—no confusion, no friction.

                  </p>
                   <p className="text-black" ><span style={{fontWeight:"700"}}>Responsive & Mobile-Optimized:</span> Every site we build performs flawlessly across screen sizes to meet users wherever they are.

                  </p>
                   <p className="text-black" ><span style={{fontWeight:"700"}}>Conversion-Focused Development:</span> From fast load times to clear CTAs, we build with one goal in mind—turning visitors into customers.



                  </p >
                   <p className="text-black" ><span style={{fontWeight:"700"}}>Is your website just a digital brochure—or a growth-driving business tool? Let’s build it right.
</span>
                  </p>
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                        
                        <p className="text-black" >
                           We discover needs and deliver experiences. <br />
                         Before a single line of code, we begin with structured discussions and an onboarding questionnaire to map your brand, goals, and user journey. Our approach blends UI/UX planning, responsive development, and technical optimization. Every site is built to perform, SEO-friendly, and aligned with your vision across all platforms.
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

export default ServiceDetailsMain7;
