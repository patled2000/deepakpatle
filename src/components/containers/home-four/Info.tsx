import React from "react";
import Link from "next/link";
import Image from "next/image";
import outerCircle from "public/images/video-frame-three.png"; // rotating fra

const Info = () => {
  return (
<> 
     <style jsx>{`
        .image-wrapper {
          position: relative;
          display: inline-block;
          width: 70px;
          height: 70px;
          animation: spin 8s linear infinite;
        }

        .image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        .inner-logo {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 30px;
          height: 30px;
          transform: translate(-50%, -50%);
          z-index: 2;
        }
      `}</style>


    <section className="section four-info">
      <div className="container">
        <div className="row gaper align-items-start">
          <div className="col-12 col-lg-6">
            <h3 className="light-title text-uppercase fw-7 title-anim"  style={{ lineHeight: 1.3 }}>
              team of digital
              sorcerers   {" "}
                <Link href="/about-us" className="frame g-ban-frame">
                  <span className="image-wrapper">
                    <Image
                      src={outerCircle}
                      alt="Rotating Frame"
                      width={90}
                      height={90}
                    />
                    
                  </span>
                </Link>{" "}
              
              
               & Visionary
            </h3>
          </div>
          <div className="col-12 col-lg-6">
            <div className="four-info__content">
              <p className="primary-text">
                What began as a humble spark in 2020 has grown into a creative force.
              </p>
              <p>
               Originally a one-person venture in freelance design, Inkcast quickly earned the trust of bold brands - from home bakers and boutique hotels to educational institutes and tech firms. As the demand for purposeful, impactful design continued to rise, so did we. In March 2024, we expanded our vision, built a dedicated team of digital experts, and re-emerged as Inkcast Innovations, proudly based in the vibrant heart of Indore.
Today, we deliver end-to-end digital experiences - bringing ideas to life through striking graphic design, social media strategy, high-impact ads on Google and Facebook, SEO expertise, print solutions, and compelling video storytelling.


              </p>
              <div className="section__content-cta">
                <Link href="about-us" className="btn btn--primary">
                  ABOUT US
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Info;
