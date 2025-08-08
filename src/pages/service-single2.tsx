import React from "react";
import Layout from "@/components/layout/Layout";
import ServiceDetailsMain from "@/components/containers/service-details/ServiceDetailsMain";

import CtaTwo from "@/components/containers/service-details/CtaTwo";

import ServiceDetailsBanner2 from "@/Service/ServiceDetailsBanner2";
import ServiceDetailsMain2 from "@/Service/ServiceDetailsMain2";


const ServiceDetails_Google_Ads = () => {
  return (
    <Layout header={2} footer={2} video={false}>
      <ServiceDetailsBanner2/>
       <ServiceDetailsMain2/>
    
      
    </Layout>
  );
};

export default ServiceDetails_Google_Ads;
