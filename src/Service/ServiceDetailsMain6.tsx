import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/brand.webp";
import thumbtwo from "./Services_image/brand_Our_approach.webp";

const ServiceDetailsMain6 = () => {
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
                  <h3 className="title-anim text-black">Stand out. Stay consistent. Be unforgettable.  </h3>
                  <p className="text-black" >We craft distinctive brand identities that go beyond visuals—they tell your story, reflect your values, and build trust at every touchpoint. Whether you're starting from scratch or refining your presence, we develop assets that position your brand with clarity and impact.

                  </p >
                  <p className="text-black" ><span style={{fontWeight:"700"}}>Logo Design:</span> Unique, scalable logos that capture the essence of your brand and leave a lasting impression.

                    
                  </p>
                  <p className="text-black"><span style={{fontWeight:"700"}}>Color Palettes & Typography:</span> Thoughtfully curated styles that ensure consistency across digital and print.

                    
                  </p>
                  <p className="text-black"><span style={{fontWeight:"700"}}>Brand Guidelines:</span> Clear, easy-to-follow rules for using your brand elements—so your identity stays sharp and cohesive everywhere.

                    
                  </p>
                  <p className="text-black"><span style={{fontWeight:"700"}}>Strategic Positioning:</span> We help define the personality, voice, and messaging framework that sets you apart in a crowded market.

                    
                  </p>
                  <p className="text-black"><span style={{fontWeight:"700"}}>Is your brand instantly recognizable—or just another name in the crowd? Let’s give it an identity that sticks.
</span></p>
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                         
                        <p className="text-black">
                          Build meaning before  <br />
                          Our brand identity process begins with an in-depth discovery call to understand your vision, values, audience, and market. We translate insights into a cohesive identity - from logo and color palette to typography and tone. Every visual element is designed to reflect your story, build recognition, and create a lasting emotional connection.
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

export default ServiceDetailsMain6;
