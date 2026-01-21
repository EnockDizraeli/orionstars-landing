import CustomButton from "./CustomButton";

export default function AnyPlatform() {
  return (
    <div className="bg-[#0f0d36] flex flex-col md:flex-row justify-center items-start gap-20 px-6 md:px-16 py-16 md:py-[120px]">
      
      {/* Left Content */}
      <div className="flex flex-col justify-start md:justify-end w-full md:w-[681px] gap-10">
        <div className="flex flex-col gap-4">
          {/* Eyebrow */}
          <div className="inline-flex gap-2 px-3 py-2 bg-[#c0b5ff]/30 border border-[#4842fa] rounded-md w-max">
            <p className="text-xl uppercase text-[#deddff]">
              WHY CHOOSE ORION STARS
            </p>
          </div>

          {/* Headline */}
          <p className="text-[48px] md:text-[64px] uppercase text-white leading-tight">
            Unlike Any Other Platform
          </p>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-white">
            Orion Stars delivers a complete social gaming experience built for
            performance, variety, and long-term play.
          </p>
        </div>

        {/* Feature Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            "Best Fish Games in the industry",
            "Massive selection of slots & reels",
            "Reliable, stable platform",
            "Constant new game releases",
          ].map((text) => (
            <div
              key={text}
              className="flex items-center gap-3 px-4 py-3 rounded-md bg-[#27254e] w-full"
            >
              <img
                src="/src/assets/tick.png"
                className="w-[29px] h-[29px]"
                alt="icon"
              />
              <p className="text-lg md:text-xl text-white">{text}</p>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6">
          <CustomButton
            variant="primary"
            icon="facebook"
            label="Visit Facebook"
          />

          <CustomButton variant="outline" label="Play App Version" />
        </div>
      </div>

      {/* Image Stack */}
      <div className="relative w-full md:w-[595px] h-[400px] md:h-[595px] mt-10 md:mt-0">
        <img
          src="/src/assets/any-platform.png"
          className="w-full h-full object-contain"
          alt="Any Platform"
        />
      </div>
    </div>
  );
}
