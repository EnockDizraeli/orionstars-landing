import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import WhatIsOrion from "./components/WhatIsOrion"
import FeaturesSection from "./components/Features"
import SocialPlay from "./components/SocialPlay"
import AnyPlatform from "./components/AnyPlatform"
import PlayAnywhere from "./components/PlayAnywhere"
import GameCategories from "./components/GameCategories"
import "./App.css"

import SiteFooter from "./components/SiteFooter"
import CallToAction from "./components/calltoaction"

export default function App() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-white">
      <Header />
      <HeroSection />
      <WhatIsOrion />
      <FeaturesSection />
      <SocialPlay />
      <AnyPlatform />
      <PlayAnywhere />
      <GameCategories/>
      <CallToAction/>
      <SiteFooter/>
    </div> 
  )
}
