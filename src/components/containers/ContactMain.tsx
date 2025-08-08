 import React from "react";
import Image from "next/image";
import Link from "next/link";
import phone from "public/images/phone.png";
import mail from "public/images/mail.png";
import location from "public/images/location.png";
import time from "public/images/time.png";

const ContactMain = () => {
  return (
    <section className="section contact-m fade-wrapper"  >
      <div className="container"  >
        <div className="row gaper"  style={{  padding: "10px", minHeight: "auto",  }} >
          <div className="col-12 col-sm-6 col-xl-3"   >
            <div className="contact-m__single topy-tilt fade-top" >
              <div className="thumb">
                <Image src={phone} alt="Image" />
              </div>
              <div className="content"   >
                <h4  >Phone </h4>
                <p >
                  <Link href="tel:8107-520-295">Mobile : +91 8107520295</Link>
                </p>
                <p style={{color:"black"}} >
                  <Link href="tel:9243-660-234">Mobile : +91 9243660234</Link>
                </p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-3" >
            <div className="contact-m__single topy-tilt fade-top"  >
              <div className="thumb">
                <Image src={mail} alt="Image" />
              </div>
              <div className="content">
                <h4>Mail Address</h4>
                 
                <p>
                  <Link href="mailto:grow@inkcast.co.in">
                    grow@inkcast.co.in
                  </Link>
                </p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-3">
            <div className="contact-m__single topy-tilt fade-top"  >
              <div className="thumb">
                <Image src={location} alt="Image" />
              </div>
              <div className="content">
                <h4>Our Location</h4>
                <p>
                  <Link
                    href="https://www.google.com/maps/place/President+Tower,+NH+59,+Chhoti+Gwaltoli,+Indore,+Madhya+Pradesh+452001/@22.7146255,75.8719367,17.39z/data=!4m6!3m5!1s0x3962fd1775a6b0a7:0xf84dd5d31179e58b!8m2!3d22.714378!4d75.8736834!16s%2Fg%2F1hjhfcw2y?entry=ttu&g_ep=EgoyMDI1MDYxNS4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                  >
                    314, PRESIDENT TOWER, INDORE (M.P.) 452001
                  </Link>
                </p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-3">
            <div className="contact-m__single topy-tilt fade-top"  >
              <div className="thumb">
                <Image src={time} alt="Image" />
              </div>
              <div className="content">
                <h4>Office Hour</h4>
                <p>Mon - Sat 10 am - 07pm</p>
              {/**   <p>Fri - Sat 4 pm - 10pm</p>  */}
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="map-wrapper">
              <div className="row gaper">
                <div className="col-12 col-lg-6">
                  <div className="contact__map fade-top">
                    
                   <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2803.733740132572!2d75.87193668589364!3d22.71462551479975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd1775a6b0a7%3A0xf84dd5d31179e58b!2sPresident%20Tower%2C%20NH%2059%2C%20Chhoti%20Gwaltoli%2C%20Indore%2C%20Madhya%20Pradesh%20452001!5e0!3m2!1sen!2sin!4v1750253825504!5m2!1sen!2sin"
                      width="100"
                      height="800"
                      style={{ border: "0px" }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>

                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="contact-main__form  fade-top" >
                    <h3>Leave A Message</h3>
                    <form
                      action="#"
                      method="post"
                      className="section__content-cta"
                    >
                      <div className="group-wrapper">
                        <div className="group-input ">
                          <input
                            type="text"
                            name="contact-name"
                            id="contactName"
                            placeholder="Name"
                          />
                        </div>
                        <div className="group-input ">
                          <input
                            type="email"
                            name="contact-email"
                            id="contactEmail"
                            placeholder="Email"
                          />
                        </div>
                      </div>
                      <div className="group-input drt">
                        <select className="subject">
                          <option data-display="Subject">Subject</option>
                          <option value="1">Account</option>
                          <option value="2">Service</option>
                          <option value="3">Pricing</option>
                          <option value="4">Support</option>
                        </select>
                      </div>
                      <div className="group-input ">
                        <textarea
                          name="contact-message"
                          id="contactMessage"
                          placeholder="Message"
                        ></textarea>
                      </div>
                      <div className="form-cta justify-content-start">
                        <button type="submit" className="btn btn--primary">
                          Send Message
                        </button>
                      </div>
                    </form>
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

export default ContactMain;
