import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/EventFestival_Campaigns.webp";
import thumbtwo from "./Services_image/EventFestival_Campaigns_our.webp";

const ServiceDetailsMain11 = () => {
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
                  <h3 className="title-anim text-black">Why post just to celebrate—when you can campaign to convert?</h3>
                 
                  <p  className="text-black"> <span style={{fontWeight:"500" ,fontSize:"25px"}}>  Make every moment a marketing opportunity.</span> <br />
                   From festive celebrations to major product launches, we design high-impact campaigns that tap into the emotion and energy of the moment—boosting engagement, visibility, and conversions across all channels.

                  </p>
                  <p className="text-black"><span style={{fontWeight:"700"}}>Seasonal Campaigns:</span> Festive marketing for Diwali, Holi, New Year, and more—crafted to resonate with cultural sentiment and drive festive buying behavior.</p> 
                   <p className="text-black"><span style={{fontWeight:"700"}}>Launch & Promo Campaigns:</span> Strategic creative rollouts for new products, services, or limited-time offers to generate buzz and momentum.</p> 
                    <p className="text-black"><span style={{fontWeight:"700"}}>Multi-Platform Presence:</span> We tailor your campaign visuals, messaging, and formats for social media, email, website, print, and beyond.
</p> 
                     <p className="text-black"><span style={{fontWeight:"700"}}>Engagement-First Approach:</span> Concepts designed not just to look great, but to drive clicks, shares, and action.
</p>  
                  
                        </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                        <p className="text-black">
                        Celebrate with strategy, not just sparkle. <br />
                           Our approach begins with understanding the cultural context, brand objective,
                            and audience mindset around the occasion. We then craft
                             a cohesive campaign - from creative concepts and content calendars
                              to visual identity and platform-specific rollout. Whether it's
                               festive promotions or event-centric storytelling, every element 
                               is designed to maximize relevance, engagement, and emotional resonance.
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

export default ServiceDetailsMain11;
