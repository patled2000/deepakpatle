import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/video_ads.webp";
import thumbtwo from "./Services_image/video_ads_our.webp";

const ServiceDetailsMain5 = () => {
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
                  <h3 className="title-anim text-black">Every frame tells your brand’s story.</h3>
                   
                   
                   <p className="text-black"> <span style={{fontWeight:'500' , fontSize:"25px"}}>Capture attention. Deliver impact. Drive action</span> <br />We produce high-quality video ads—from snappy shorts to compelling long-form content—designed to grab eyeballs and spark engagement across platforms like YouTube, Instagram Reels, Facebook, and beyond.
</p>
                    <p className="text-black"  >
                    <span style={{fontWeight:"700"}}>Platform-Specific Formats:</span> We tailor every video to match the rhythm and style of each platform, ensuring maximum relevance and reach.

                    </p>
                      <p className="text-black"  >
                    <span style={{fontWeight:"700"}}>High-Engagement Editing:</span> From punchy intros to strong CTAs, our videos are crafted to hold attention and inspire action.

                    </p>
                      <p className="text-black"  >
                    <span style={{fontWeight:"700"}}> Concept to Final Cut:</span> We handle everything—scripting, shooting, editing, and motion graphics—so your brand’s story is told the right way.

                    </p>
                      <p className="text-black"  >
                    <span style={{fontWeight:"700"}}>Data-Backed Storytelling:</span> even when it's printed on paper. 
                    </p>
                      <p className="text-black"  >
                    <span style={{fontWeight:"700"}}>Is your content scrollable—or unforgettable? Let your brand speak through motion.
</span> 
                    </p>
                  
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                        <p  className="text-black">
                          Tell stories that stop the scroll.  <br />
We produce video ads that are audience-aware and performance-driven. From scripting and storyboarding to production and editing, each phase is guided by your brand message and campaign goals. Whether for digital, social, or paid media, our videos are designed to engage fast, communicate clearly, and convert with impact -frame by frame.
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

export default ServiceDetailsMain5;
