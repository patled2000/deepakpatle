 import React from "react";
import Image from "next/image";
import thumbone from "./Packaging_Design.webp";
import thumbtwo from "./Packaging_Design_our.webp";

const ServiceDetailsMain = () => {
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
                  <h3 className="title-anim text-black">Where first impressions come beautifully boxed.   </h3>
                < p className="text-black" >
                     <span style={{fontWeight:"700"}}>Shelf-Ready Designs:</span> Visually compelling and retail-optimized to grab attention instantly.

                  </p>
                   < p className="text-black" >
                     <span style={{fontWeight:"700"}}>Brand-Driven Aesthetics:</span> Every detail—from colors to fonts—crafted to reflect your unique brand story.
                  </p>
                   < p className="text-black" >
                     <span style={{fontWeight:"700"}}>Smart & Functional Layouts:</span> Designed for ease, durability, and an unforgettable unboxing experience.

                  </p>
                   < p className="text-black" >
                     <span style={{fontWeight:"700"}}>Eco-Friendly Options:</span> Sustainable solutions that impress customers and reduce your footprint.

                  </p>
                 
                   < p className="text-black" >
                     <span style={{fontWeight:"700"}}>Custom Packaging Concepts:</span> From concept to creation—we bring bold packaging ideas to life.
                  </p>   
                  
 
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                        <p className="text-black">
                          Function meets first impression. <br />
Our packaging design process begins with understanding your product, audience, and retail environment. We combine brand storytelling, visual hierarchy, and material considerations to create packaging that’s both aesthetically striking and commercially effective. From dielines to final mockups, every detail is crafted to enhance shelf presence, communicate value, and leave a lasting impression.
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

export default ServiceDetailsMain;
