import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandsSection } from '@/components/home/BrandsSection';
import { FeaturedSection } from '@/components/home/FeaturedSection';
import { DealsSection } from '@/components/home/DealsSection';
import { NewArrivalsSection } from '@/components/home/NewArrivalsSection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <BrandsSection />
      <FeaturedSection />
      <DealsSection />
      <NewArrivalsSection />
    </Layout>
  );
};

export default Index;
