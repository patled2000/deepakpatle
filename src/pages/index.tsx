import React from "react";
import Layout from "@/components/layout/Layout";
import HomeOneBanner from "@/components/layout/banner/HomeOneBanner";
import Agency from "@/components/containers/home/Agency";
import PortfolioText from "@/components/containers/home/PortfolioText";
import HomeOffer from "@/components/containers/home/HomeOffer";
import HomeTestimonial from "@/components/containers/home/HomeTestimonial";
import HomeBlog from "@/components/containers/home/HomeBlog";
import HomeSponsor from "@/components/containers/home/HomeSponsor";
import NextPage from "@/components/containers/home/NextPage";
import Info from "@/components/containers/home-four/Info";

const Home = () => {
  return (
    <Layout header={1} footer={2} video={true}>
      <HomeOneBanner />
      <Info/>
      <PortfolioText />
      <HomeOffer />
      <HomeTestimonial />
      
      <HomeSponsor />
      <NextPage />
    </Layout>
  );
};

export default Home;
