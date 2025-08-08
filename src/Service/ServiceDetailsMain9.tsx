import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/Copywriting.png";
import thumbtwo from "./Services_image/Copywriting_Our_approach.webp";

const ServiceDetailsMain9 = () => {
  return (
    <section className="section service-details fade-wrapper" style={{background:'white'}}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="service-details__slider">
              <div className="service-details__slider-single">
                <div className="poster fade-top">
                  <Image src={thumbone} alt="Image" />
                </div>
                <div className="details-group section__cta text-start">
                  <h3 className="title-anim text-black">Words that don’t just sound good—they sell, engage, and stick.
</h3>
                  <p className="text-black">
                    Our copywriting goes beyond grammar and fluff. We craft brand-aligned content that tells your story, drives action, and builds lasting connections with your audience.
                  </p>
                  <p className="text-black" >
                     <span style={{fontWeight:"700"}}>Brand-Driven Voice:</span> We define and reflect your brand’s tone, making sure every word feels like you.

                  </p>
                    <p className="text-black" >
                     <span style={{fontWeight:"700"}}> Storytelling that Sells:</span>  Whether it’s a product description, social media post, or landing page—we turn ideas into stories that move people.

                  </p>
                    <p className="text-black" >
                     <span style={{fontWeight:"700"}}>Scroll-Stopping Captions:</span> We create short-form content that captures attention fast and delivers your message with clarity and charm.
                  </p>
                    <p className="text-black" >
                     <span style={{fontWeight:"700"}}>High-Converting Ad Copy:</span> From Google Ads to sponsored posts, our copy drives clicks—and conversions—by speaking directly to user intent.

                  </p>
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                        <p className="text-black">
                         Turn insight into impact, one line at a time. <br />
                        We begin with a discovery call and brand tone questionnaire to
                         understand your voice, audience, and objectives. Next, we research 
                         your industry, competitors, and content landscape. Based on that,
                          we develop messaging frameworks, write with clarity and creativity, and
                           refine through collaborative feedback loops, ensuring every word aligns with 
                           your brand and delivers results.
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

export default ServiceDetailsMain9;
