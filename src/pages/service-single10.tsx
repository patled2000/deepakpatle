import React from "react";
import Layout from "@/components/layout/Layout";
import ServiceDetailsMain from "@/components/containers/service-details/ServiceDetailsMain";

import CtaTwo from "@/components/containers/service-details/CtaTwo";
import ServiceDetailsBanner1 from "@/Service/ServiceDetailsBanner1";
import ServiceDetailsMain1 from "@/Service/ServiceDetailsMain1";
import ServiceDetailsBanner10 from "@/Service/ServiceDetailsBanner10";
import ServiceDetailsMain10 from "@/Service/ServiceDetailsMain10";


const ServiceDetails_Cold_Marketing_Design = () => {
  return (
    <Layout header={2} footer={2} video={false}>
      
       <ServiceDetailsBanner10/>
       <ServiceDetailsMain10/>
       
    
     
    </Layout>
  );
};

export default ServiceDetails_Cold_Marketing_Design;
