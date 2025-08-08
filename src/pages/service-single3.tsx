import React from "react";
import Layout from "@/components/layout/Layout";
import ServiceDetailsMain from "@/components/containers/service-details/ServiceDetailsMain";

import CtaTwo from "@/components/containers/service-details/CtaTwo";
import ServiceDetailsBanner1 from "@/Service/ServiceDetailsBanner1";
import ServiceDetailsMain1 from "@/Service/ServiceDetailsMain1";
import ServiceDetailsBanner3 from "@/Service/ServiceDetailsBanner3";
import ServiceDetailsMain3 from "@/Service/ServiceDetailsMain3";


const ServiceDetails_SEO = () => {
  return (
    <Layout header={2} footer={2} video={false}>
       <ServiceDetailsBanner3/>
       <ServiceDetailsMain3/>
    
       
    </Layout>
  );
};

export default ServiceDetails_SEO;
