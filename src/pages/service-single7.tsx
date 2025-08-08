import React from "react";
import Layout from "@/components/layout/Layout";
 

import CtaTwo from "@/components/containers/service-details/CtaTwo";
 
import ServiceDetailsBanner7 from "@/Service/ServiceDetailsBanner7";
import ServiceDetailsMain7 from "@/Service/ServiceDetailsMain7";


const ServiceDetails_Website_Development = () => {
  return (
    <Layout header={2} footer={2} video={false}>
       <ServiceDetailsBanner7/>
       <ServiceDetailsMain7/>
    
    
    </Layout>
  );
};

export default ServiceDetails_Website_Development;
