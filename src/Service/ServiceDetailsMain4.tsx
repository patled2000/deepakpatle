import React from "react";
import Image from "next/image";
import thumbone from "./Services_image/Print_MediaDesigning.webp";
import thumbtwo from "./Services_image/PrintMediaDesigning_our.webp";

const ServiceDetailsMain4 = () => {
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
                  <h3 className="title-anim  text-black">Printed with Precision. Delivered with Passion</h3>
                  <p className="text-black"> Your offline presence deserves just as much attention as your online one. Our Print Media Design service transforms traditional mediums into brand storytellers. We create visually striking, strategically crafted print collateral that connects, communicates, and converts.</p>
                  
                    <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Brochures & Catalogs:</span> Designed to inform, impress, and influence decision-making.      
                    </p>
                      <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Flyers & Posters:</span> Eye-catching designs that grab attention and leave a lasting impression.
      
                    </p>
                      <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Product Packaging:</span> Smart, stylish, and functional packaging that enhances shelf appeal.      
                    </p>
                      <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Business Stationery:</span>  Letterheads, envelopes, visiting cards – all in perfect brand sync.

                    </p>

                      <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Event & Promotional Material:</span> Custom prints for exhibitions, sales, or launches that speak volumes.
                    </p>
                      <p className="text-black" >
                    <span style={{fontWeight:"700"}}>Let your brand own the spotlight:</span>  even when it's printed on paper. 
                    </p>
                   
                  
                </div>
                <div className="section__content-cta">
                  <div className="row gaper">
                    <div className="col-12 col-lg-7">
                      <div className="details-group">
                        <h3 className="title-anim text-black">Our approach</h3>
                        <p className="text-black">
                         Create what speaks, even off-screen. <br />
We design print assets with clarity, structure, and brand consistency. From brochures and flyers to posters and invites, each piece is crafted with layout precision and strong visual hierarchy. Our focus is on creating tangible touchpoints that communicate effectively, align with your brand, and make a lasting impression, in hand and in memory.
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

export default ServiceDetailsMain4;
