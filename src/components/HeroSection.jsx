import CustomButton from "./CustomButton";

export default function HeroSection() {
  return (
    <section className="hero relative w-full min-h-[700px] md:min-h-[1150px] bg-[#904be7] overflow-hidden flex flex-col items-center justify-start pt-48">


  {/* Overlay Graphics */} 
  <img src="/src/assets/hero-insert.png" 
  alt="Graphic Overlay"
  className="absolute left-[30vw] top-[600px] w-[661px] h-[659px] object-contain" 
  style={{ boxShadow: "0px 0px 11.5px -22px #4842fa" }} />

      {/* Text & CTA */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 md:px-0 mt-32 md:mt-0 w-full max-w-[1184px] gap-6">
        {/* Tagline */}
        <div className="bg-[#c0b5ff]/30 border-[0.74px] border-[#4842fa] px-4 py-1 rounded">
          <p className="text-sm md:text-base uppercase text-white">
            ONLINE SOCIAL GAMING — REIMAGINED
          </p>
        </div>

        {/* Heading & Description */}
        <div className="flex flex-col items-center gap-4 w-full px-4 md:px-0">
          <h1 className="text-3xl md:text-8xl uppercase text-white leading-snug md:leading-tight">
            Play the best Fish Games, Slots, and Social Casino Games
          </h1>
          <p className="text-sm md:text-[21px] text-white max-w-[90%] md:max-w-[718px]">
            Orion Stars brings your favorite social gaming experiences into one powerful platform.
            Whether you’re playing at home, at your favorite local spot, or on the go, your credits
            stay connected to your account — across all devices.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mt-6 w-full justify-center">
          <CustomButton label="Visit Facebook" variant="primary" />
          <CustomButton label="Play App Version" variant="secondary" />
        </div>
      </div>
    </section>
  );
}
