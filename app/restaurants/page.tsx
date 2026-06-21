import type { Metadata } from "next";
import SiteShell from "../components/layout/SiteShell";
import PageHeader from "../components/sections/PageHeader";
import Categories from "../components/sections/Categories";
import PopularRestaurants from "../components/sections/PopularRestaurants";
import CityCoverage from "../components/sections/CityCoverage";
import FinalCTA from "../components/sections/FinalCTA";
import Button from "../components/ui/Button";
import ComingSoonButton from "../components/ui/ComingSoonButton";

export const metadata: Metadata = {
  title: "Restaurants — QuickBite",
  description:
    "Browse verified restaurants, home kitchens and vendors delivering across Ile-Ife on QuickBite — with more Nigerian cities coming soon.",
};

export default function RestaurantsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Order food"
        title="Find restaurants near you in Ile-Ife"
        subtitle="Verified kitchens across Ile-Ife, one app. Full ordering goes live with the QuickBite app — preview what's cooking below."
      >
        <ComingSoonButton kind="app" size="lg">
          Get the app
        </ComingSoonButton>
        <Button href="/" variant="outline" size="lg">
          Back home
        </Button>
      </PageHeader>
      <Categories />
      <PopularRestaurants />
      <CityCoverage />
      <FinalCTA />
    </SiteShell>
  );
}
