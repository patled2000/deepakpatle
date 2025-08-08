import React from "react";
import Layout from "@/components/layout/Layout";
import HomeOneBanner from "@/components/layout/banner/HomeOneBanner";
import Agency from "@/components/containers/home/Agency";
import PortfolioText from "@/components/containers/home/PortfolioText";
import HomeOffer from "@/components/containers/home/HomeOffer";
import HomeTestimonial from "@/components/containers/home/HomeTestimonial";
import HomeBlog from "@/components/containers/home/HomeBlog";
import HomeSponsorLight from "@/components/containers/home/HomeSponsorLight";
import NextPage from "@/components/containers/home/NextPage";
import Info from "@/components/containers/home-four/Info";

const HomeLight = () => {
  return (
    <Layout header={1} footer={1} video={true}>
      <HomeOneBanner />
      <Info/>
      <PortfolioText />
      <HomeOffer />
      <HomeTestimonial />
      <HomeBlog />
      <HomeSponsorLight />
      <NextPage />
    </Layout>
  );
};

export default HomeLight;
