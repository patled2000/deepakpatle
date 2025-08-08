import React from "react";
import Layout from "@/components/layout/Layout";
import ServiceDetailsMain from "@/components/containers/service-details/ServiceDetailsMain";

import CtaTwo from "@/components/containers/service-details/CtaTwo";
import ServiceDetailsBanner1 from "@/Service/ServiceDetailsBanner1";
import ServiceDetailsMain1 from "@/Service/ServiceDetailsMain1";


const ServiceDetails_Social_Media = () => {
  return (
    <Layout header={2} footer={2} video={false}>
       <ServiceDetailsBanner1/>
       <ServiceDetailsMain1/>
    
      
    </Layout>
  );
};

export default ServiceDetails_Social_Media;
