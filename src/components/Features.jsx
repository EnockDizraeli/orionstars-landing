import CustomButton from "./CustomButton";

export default function FeaturesSection() {
  return (
    <section className="relative bg-[#0f0d36] flex flex-col items-center gap-20 px-4 py-20 sm:px-8 lg:px-16 lg:py-[120px]">
      {/* Glow SVG */}
      <svg
        viewBox="0 0 388 756"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[280px] sm:w-[340px] lg:w-[388px] opacity-80"
      >
        <g filter="url(#filter0_f)">
          <path
            d="M131.2 131.2C208.824 175.709 256.7 258.349 256.7 347.828V440.237C256.7 521.657 206.934 594.805 131.2 624.7V131.2Z"
            fill="#b7b6d449"
            fillOpacity="0.36"
          />
        </g>
        <defs>
          <filter id="filter0_f" x="0" y="0" width="387.9" height="755.9">
            <feGaussianBlur stdDeviation="105.6" />
          </filter>
        </defs>
      </svg>

      {/* Header */}
      <div className="relative z-10 max-w-3xl text-center space-y-4">
        <div className="inline-block px-3 py-2 border border-[#4842fa] bg-[#c0b5ff]/30">
          <p className="text-sm sm:text-base uppercase text-white">
            Features & Bonuses
          </p>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-[64px] uppercase text-white">
          Built for Maximum Enjoyment
        </h2>

        <p className="text-base sm:text-lg text-white">
          Orion Stars is packed with features players love.
          <br className="hidden sm:block" />
          Every detail is optimized to enhance your experience.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="relative z-10 flex flex-col gap-10 w-full max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon="src/assets/icons/feature_1.png"
            title="Elite Graphics & Sound"
            description="High-quality visuals and immersive sound design that bring every game to life."
            gradient
          />
          <FeatureCard
            icon="src/assets/icons/feature_2.png"

            title="Best-in-Class Game Selection"
            description="Play the most popular fish games, slots, reels, links, and table games — all in one platform."
          />
          <FeatureCard
            icon="src/assets/icons/feature_3.png"
            title="Exciting Bonuses & Multipliers"
            description="Action-packed bonuses and multipliers designed to keep gameplay fresh and rewarding."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon="src/assets/icons/feature_4.png"
            title="Seamless Cross-Platform Play"
            description="Your account and progress stay synced across mobile and web — play anytime."
          />
          <FeatureCard
            icon="src/assets/icons/feature_5.png"
            title="Elite Graphics & Sound"
            description="High-quality visuals and immersive sound design that bring every game to life."
          />
          <FeatureCard
            icon="src/assets/icons/feature_5.png"
            title="Live Tournaments"
            description="Compete in real-time tournaments with players from around the world. Climb the leaderboard, earn exclusive rewards."
          />
        </div>
      </div>

      {/* CTA */}
      <div className="relative z-10">
        <CustomButton label="Play App Version" variant="primary" />
      </div>
    </section>
  );
}

/* ---------------------------------- */
/* Feature Card */
/* ---------------------------------- */
function FeatureCard({ icon, title, description, gradient }) {
  return (
    <div
      className={`flex flex-col gap-8 p-6 lg:p-8 text-white ${
        gradient
          ? "bg-gradient-to-br from-[#4d4a9c] to-[#7d79fb]"
          : "bg-[#26244e]"
      }`}
    >
      {/* Icon */}
      <img
        src={icon}
        alt={title}
        className="w-10 h-10 object-contain"
      />

      <div className="space-y-3">
        <h3 className="text-xl lg:text-2xl uppercase">{title}</h3>
        <p className="text-sm lg:text-base opacity-90">{description}</p>
      </div>
    </div>
  );
}
