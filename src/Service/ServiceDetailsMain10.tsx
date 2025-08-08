import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/Cold_Marketing_Design.webp";
import thumbtwo from "./Services_image/Cold_Marketing_Design_our.webp";

const ServiceDetailsMain10 = () => {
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
                  <h3 className="title-anim text-black">Creatives that catch attention and spark curiosity.</h3>
                  <p className="text-black">
                    Cold marketing is your brand’s handshake to a new audience—make it firm, memorable, and impactful. We design high-converting creatives that not only capture attention but also encourage action. From emails to ads to direct print campaigns, our designs warm up cold leads and turn them into hot prospects.

                  </p>
                  <p className="text-black">
                    <span style={{fontWeight:"700"}}>Lead-Gen Focused Creatives:</span> Visually compelling designs tailored to draw interest and prompt engagement. Each element is crafted to move potential customers from passive viewers to active leads.

                  </p>

                     <p className="text-black">
                    <span style={{fontWeight:"700"}}> Email & DM Visuals:</span> Sleek, brand-aligned graphics for outreach messages that look professional and feel personal. Designed to boost open rates, clicks, and replies in both email and social inboxes.

                  </p>
                     <p className="text-black">
                    <span style={{fontWeight:"700"}}>Ad Banners & Thumbnails:</span> High-impact digital ad designs optimized for performance across platforms like Google, Facebook, Instagram, and LinkedIn. We focus on strong visual hierarchy and persuasive calls to action.



                  </p>
                     <p className="text-black">
                    <span style={{fontWeight:"700"}}>Print Outreach Materials:</span> Direct mailers, postcards, brochures, and flyers designed to stand out in the physical world—smart layouts, crisp copy, and brand-consistent visuals that make people take notice.
                  </p>
                     <p className="text-black">
                    <span style={{fontWeight:"700"}}>A/B Creative Variations:</span> Multiple versions of key creatives to help you test what resonates most. We provide design flexibility for data-driven decision-making and campaign optimization.
                  </p>
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                        <p className="text-black">
                         Crafted to captivate, structured to convert. <br />
                        Our approach to cold marketing design is rooted in strategic 
                        intent and behavioral insight. We begin by analyzing your target
                         segments, value proposition, and communication objective. Based on 
                         this, we develop visually refined layouts and concise, persuasive messaging
                          tailored for cold emails, decks, and outreach creatives - designed to cut through
                           noise, convey credibility, and drive response.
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

export default ServiceDetailsMain10;
