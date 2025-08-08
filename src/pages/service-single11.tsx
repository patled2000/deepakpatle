import React from "react";
import Layout from "@/components/layout/Layout";
import ServiceDetailsMain from "@/components/containers/service-details/ServiceDetailsMain";

import CtaTwo from "@/components/containers/service-details/CtaTwo";
 
import ServiceDetailsBanner11 from "@/Service/ServiceDetailsBanner11";
import ServiceDetailsMain11 from "@/Service/ServiceDetailsMain11";


const ServiceDetails_Event_Festival_Campaigns = () => {
  return (
    <Layout header={2} footer={2} video={false}>
       <ServiceDetailsBanner11/>
       <ServiceDetailsMain11/>
      
    
       
    </Layout>
  );
};

export default ServiceDetails_Event_Festival_Campaigns;
