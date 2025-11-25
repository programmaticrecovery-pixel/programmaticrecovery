
import HomeSection from "../components/HomeSection";
import CryptoRecoverySection from '../components/AboutSection'
import FeaturesSection from '../components/Features'
import GetStartedSection from '../components/getStarted'
import StatusSection from "../components/StatusSection";
import TestimonialsSection from '../components/TestimonialCarousel'
import NewsletterSection from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen items-center justify-center">
      <HomeSection/>
      <CryptoRecoverySection image="https://www.louismaynardsecurities.com/img/about-img.png" title="What We Do" titleSub="Recover Lost Cryptocurrencies" firstParagraph="At  Security, we specialize in the recovery of lost cryptocurrencies. Whether it's Bitcoin, Ethereum, or any other cryptocurrency that was mistakenly transferred or lost, our team of experts is here to help." secondParagraph="Cryptocurrencies have revolutionized the way we handle money, offering unparalleled freedom and convenience in financial transactions. However, with this new kind of money comes new challenges. Mistaken transfers, lost keys, and other issues can result in the loss of your valuable digital assets." thirdParagraph="Our mission is to assist individuals and businesses in recovering their lost cryptocurrencies. Utilizing advanced technology and a deep understanding of blockchain networks, we work tirelessly to retrieve your funds and restore your financial security." buttonText="Read more" buttonLink="/read-more"/>
      <FeaturesSection/>
      <GetStartedSection/>
      <StatusSection/>
      <TestimonialsSection/>
      <NewsletterSection/>
      <Footer/>
    </div>
  );
}
