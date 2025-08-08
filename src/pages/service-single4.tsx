import React from "react";
import Layout from "@/components/layout/Layout";
import ServiceDetailsMain from "@/components/containers/service-details/ServiceDetailsMain";

import CtaTwo from "@/components/containers/service-details/CtaTwo";
import ServiceDetailsBanner1 from "@/Service/ServiceDetailsBanner1";
import ServiceDetailsMain1 from "@/Service/ServiceDetailsMain1";
import ServiceDetailsBanner4 from "@/Service/ServiceDetailsBanner4";
import ServiceDetailsMain4 from "@/Service/ServiceDetailsMain4";


const ServiceDetails_Print_Media_Designing = () => {
  return (
    <Layout header={2} footer={2} video={false}>
     
       <ServiceDetailsBanner4/>
       <ServiceDetailsMain4/>
       
    
      
    </Layout>
  );
};

export default ServiceDetails_Print_Media_Designing;
