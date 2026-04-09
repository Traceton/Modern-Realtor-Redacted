// "use client";
import Pricing from "./components/landingPage/Pricing";
import LandingPageComponent from "./components/landingPage/LandingPageComponent";
import About2 from "./components/landingPage/About2";

export const metadata = {
  title: "Modern Realtor",
  description:
    "Realtors compete with each other for the chance to help you buy or sell a home.",
  icons: {
    icon: "/images/favicon1.ico",
  },
};

export default function Home() {
  return (
    <div>
      <LandingPageComponent />
      <About2 />
    </div>
  );
}
