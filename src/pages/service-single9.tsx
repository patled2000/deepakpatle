import React from "react";
import Layout from "@/components/layout/Layout";
import ServiceDetailsMain from "@/components/containers/service-details/ServiceDetailsMain";

import CtaTwo from "@/components/containers/service-details/CtaTwo";
 
import ServiceDetailsBanner9 from "@/Service/ServiceDetailsBanner9";
import ServiceDetailsMain9 from "@/Service/ServiceDetailsMain9";


const ServiceDetails_Copywriting = () => {
  return (
    <Layout header={2} footer={2} video={false}>
     
       <ServiceDetailsBanner9/>
       <ServiceDetailsMain9/>
      
      
    </Layout>
  );
};

export default ServiceDetails_Copywriting;
