import React from "react";
import Layout from "@/components/layout/Layout";
import ServiceDetailsMain from "@/components/containers/service-details/ServiceDetailsMain";

import CtaTwo from "@/components/containers/service-details/CtaTwo";
import ServiceDetailsBanner8 from "@/Service/ServiceDetailsBanner8";
import ServiceDetailsMain8 from "@/Service/ServiceDetailsMain8";


const ServiceDetails_UI_UX_Design = () => {
  return (
    <Layout header={2} footer={2} video={false}>
      
       <ServiceDetailsBanner8/>
       <ServiceDetailsMain8/>
       
    
     
    </Layout>
  );
};

export default ServiceDetails_UI_UX_Design;
