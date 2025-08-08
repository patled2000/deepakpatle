import React from "react";
import Layout from "@/components/layout/Layout";
 

import CtaTwo from "@/components/containers/service-details/CtaTwo";
 
import ServiceDetailsBanner6 from "@/Service/ServiceDetailsBanner6";
import ServiceDetailsMain6 from "@/Service/ServiceDetailsMain6";


const ServiceDetails_Brand_Identity = () => {
  return (
    <Layout header={2} footer={2} video={false}>
       
       <ServiceDetailsBanner6/>
       <ServiceDetailsMain6/>
    
      
    </Layout>
  );
};

export default ServiceDetails_Brand_Identity;
