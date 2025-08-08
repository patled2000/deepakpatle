import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/Social_Media_Management.webp";
import thumbtwo from "./Services_image/Social_Media_Management_Our_approach.webp";

const ServiceDetailsMain1 = () => {
  return (
    <section className="section service-details fade-wrapper"  >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="service-details__slider">
              <div className="service-details__slider-single">
                <div className="poster fade-top">
                  <Image src={thumbone} alt="Image" />
                </div>
                <div className="details-group section__cta text-start" >
                  <h3 className="title-anim "> do you want it to be remembered, talked about, and loved across every scroll?</h3>
                  <p >
                    <span style={{fontWeight:"700"}}>Strategic Content Planning:</span>  Every post is part of a bigger picture. We build monthly content calendars with purpose, aligned with your brand goals and audience pulse.
                  </p>
                  <p >
                   <span style={{fontWeight:"700"}}>Creative Design:</span> Eye-catching, thumb-stopping visuals designed for impact, consistency, and platform-specific aesthetics.
                  </p>
                  <p >
                    <span style={{fontWeight:"700"}}>Community Engagement:</span> It’s not just about talking—it's about listening, responding, and building relationships that last.
                  </p>
                  <p >
                    <span style={{fontWeight:"700"}}>Multi-Platform Expertise:</span>  From Instagram to LinkedIn, we tailor content to speak the native language of every platform your brand lives on.  
                      </p>
                       <p>
                    <span style={{fontWeight:"700"}}>Storytelling that Sticks/Connects/reach:</span>  From reels to captions, we craft narratives that turn scrollers into followers—and followers into fans. Giving words to your unique story is our priority.  
                      </p>
                  
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim " >Our approach</h3>
                        
                        <p >
                            We strategize with insight and execute with intent. <br />
                          Every social media plan begins with a brand discovery session - a combination of kickoff calls, intake forms, and in-depth discussions into your audience and tone. Based on that, we craft monthly content calendars, develop native platform strategies, and maintain a consistent brand voice. From reels to reporting, we manage end-to-end with creativity, structure, and clarity.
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

export default ServiceDetailsMain1;
