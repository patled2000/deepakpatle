import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/SEO.webp";
import thumbtwo from "./Services_image/SEO_Our_approach.webp";

const ServiceDetailsMain3 = () => {
  return (
    <section className="section service-details fade-wrapper" style={{background:"white" , color:"black"}}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="service-details__slider">
              <div className="service-details__slider-single">
                <div className="poster fade-top">
                  <Image src={thumbone} alt="Image" />
                </div>
                <div className="details-group section__cta text-start ">
                  <h3 className="title-anim  text-black"> Be found. Be trusted. Be chosen
 </h3>
                
                    <p  className="text-black" >
                    <span style={{fontWeight:"700"}}>On-Page SEO:</span> We strategically optimize your website’s content, meta tags, headings, and internal linking structure—ensuring that search engines clearly understand your site’s relevance and value. This helps improve visibility and ranking for targeted search terms and ensure you top the SERPs.
                  </p>
                    <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Off-Page SEO:</span> From backlinks to brand mentions, we build your website’s reputation across the digital ecosystem to boost credibility and authority. 
                  </p>
                    <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Technical SEO:</span> We dig into the backend—site speed, mobile optimization, crawlability—to make sure your site is search-engine friendly from the inside out.                  </p>
                   
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                        
                        <p className="text-black">
                          We start with structure and scale with strategy. <br />
                          Our SEO process begins with a detailed questionnaire and discovery call to understand your business, goals, and target audience. We conduct technical audits, keyword research, and competitor mapping to form a data-driven plan. With consistent optimization across content, on-page, and backlinks, we build organic growth that’s sustainable, measurable, and audience-aligned.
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

export default ServiceDetailsMain3;
