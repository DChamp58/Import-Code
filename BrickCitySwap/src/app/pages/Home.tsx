import { Hero } from "../components/Hero";
import { ListingsPreview } from "../components/ListingsPreview";
import { FinalCTA } from "../components/FinalCTA";

export function Home() {
  return (
    <>
      <Hero />
      <ListingsPreview />
      <FinalCTA />
    </>
  );
}