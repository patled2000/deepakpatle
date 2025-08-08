import React from "react";
import Layout from "@/components/layout/Layout";
import ServiceDetailsMain from "@/components/containers/service-details/ServiceDetailsMain";

import CtaTwo from "@/components/containers/service-details/CtaTwo";
 
import ServiceDetailsBanner5 from "@/Service/ServiceDetailsBanner5";
import ServiceDetailsMain5 from "@/Service/ServiceDetailsMain5";


const ServiceDetails_Video_Ads_Production = () => {
  return (
    <Layout header={2} footer={2} video={false}>
       <ServiceDetailsBanner5/>
       <ServiceDetailsMain5/>
       
    
      
    </Layout>
  );
};

export default ServiceDetails_Video_Ads_Production;
