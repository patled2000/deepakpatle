import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/ADS.webp";
import thumbtwo from "./Services_image/ADS_Our_approach.webp";

const ServiceDetailsMain2 = () => {
  return (
    <section className="section service-details fade-wrapper" style={{background:"white"}}>
      <div className="container"  >
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="service-details__slider">
              <div className="service-details__slider-single">
                <div className="poster fade-top">
                  <Image src={thumbone} alt="Image" />
                </div>
                <div className="details-group section__cta text-start">
                  <h3 className="title-anim text-black">Clicks don’t matter if they don’t convert. We make sure they do.
                    
 </h3>
                   <p className="text-black">
                   We build targeted ad campaigns that don’t just get attention—they get results. Whether your goal is brand awareness, lead generation, or sales, our ads are designed to make every rupee count.     
                   </p>
                
             
                   <p className="text-black">
                    <span style={{fontWeight:"700"}}>Smart Campaign Strategy:</span> We identify the right audience, choose the best platforms, and craft messaging that resonates - because timing and targeting are everything.
                  </p>
                   <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Platform Expertise:</span> From Facebook and Instagram to Google Search and YouTube, we tailor each ad to fit the platform and the audience’s mindset.

                  </p>
                  <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Creative That Converts:</span> Visuals and copy are optimized for action—not just aesthetics. We test what works and double down on what delivers.
                  </p>
                   <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Continuous Optimization: </span>  No “set and forget” here. We track performance, tweak variables, and scale what works to keep your ROI growing.


                  </p>
                 
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                       
                       
                        <p className="text-black">
                            
                         We optimize for impact. <br />
                           Our performance marketing approach begins with discovery calls and detailed forms to understand your business goals, audience, and offerings. We build platform-specific strategies for Facebook and Google, combining interest-based and intent-based targeting. With sharp creatives, compelling ad copy, and constant A/B testing, we focus on driving conversions, lowering cost per result, and scaling smart.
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

export default ServiceDetailsMain2;
