import AnnouncementBar from '../components/AnnouncementBar';
import Header from '../components/Header';
import Hero from '../components/Hero';
import CategoryCards from '../components/CategoryCards';
import BestSellers from '../components/BestSellers';
import BrandSpotlight from '../components/BrandSpotlight';
import FeatureBar from '../components/FeatureBar';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#efe4d2]">
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <CategoryCards />
        <BestSellers />
        <BrandSpotlight />
        <FeatureBar />
      </main>
      <Footer />
    </div>
  );
}
