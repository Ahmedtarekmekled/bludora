import SEO from "../components/SEO";
import Hero from "../components/Hero";
import HomeDetails from "../components/HomeDetails";

export default function HomePage() {
  return (
    <>
      <SEO page="home" />
      <Hero />
      <HomeDetails />
    </>
  );
}
