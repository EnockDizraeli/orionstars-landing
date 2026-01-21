import CustomButton from "./CustomButton";

export default function SocialPlay() {
  return (
    <section className="relative bg-[#0f0d36] flex flex-col items-center gap-16 px-6 py-20 md:px-16 md:py-[120px] overflow-hidden">
      {/* Background Illustration */}
      <img
        src="/src/assets/bg-bull.png"
        alt=""
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl opacity-40 pointer-events-none"
      />

 

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center gap-4 text-center max-w-3xl">
        <div className="px-3 py-2 border border-[#4842fa] bg-[#c0b5ff]/30">
          <p className="text-sm uppercase text-white">
            Social & Competitive Play
          </p>
        </div>

        <h2 className="text-3xl md:text-6xl uppercase text-white">
          Play Together. Play Against Others.
        </h2>

        <p className="text-base md:text-xl text-white opacity-90">
          Social gaming is at the heart of Orion Stars, giving players the freedom
          to compete, connect, and enjoy every session their way.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="relative z-10 w-full max-w-7xl flex flex-col gap-10">
        {/* Row 1 */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-10">
          <SocialCard
            title="Play Against Other Players"
            description="Challenge real players in fast-paced games that bring true competitive energy."
            image="/src/assets/social-play-competitive.svg"
            
          />

          <SocialCard
            title="Join Private Rooms"
            description="Create or enter private rooms to play with friends or select opponents."
            image="/src/assets/social-play-private.svg"
          />
        </div>

        {/* Row 2 */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-10">
          <SocialWideCard
            title="Compete, Socialize & Win Together"
            description="Enjoy a shared gaming experience where competition and community come together seamlessly."
            image="/src/assets/social-play-community.svg"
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
/* Components */
/* ---------------------------------- */

function SocialCard({ title, description, image }) {
  return (
    <div
      className="flex flex-col justify-between rounded overflow-hidden flex-1"
      style={{
        background:
          "linear-gradient(to bottom, #090827 50%, rgba(54,52,87,0.3) 100%)",
      }}
    >
      <img
        src={image}
        alt=""
        className="w-full h-[220px] object-cover"
      />

      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-2xl uppercase text-white">{title}</h3>
        <p className="text-base text-white opacity-90">{description}</p>
      </div>
    </div>
  );
}

function SocialWideCard({ title, description, image }) {
  return (
    <div
      className="flex flex-col md:flex-row items-center gap-6 rounded overflow-hidden w-full"
      style={{
        background:
          "linear-gradient(to bottom, #090827 50%, rgba(54,52,87,0.3) 100%)",
      }}
    >
      <div className="flex-1 p-6 flex flex-col gap-4">
        <h3 className="text-2xl md:text-3xl uppercase text-white">
          {title}
        </h3>
        <p className="text-base md:text-xl text-white opacity-90">
          {description}
        </p>
      <div className="flex mt-4">

        <CustomButton label="Play App Version" variant="secondary" />
        </div>
      </div>

      <img
        src={image}
        alt=""
        className="w-full md:w-[45%] object-cover"
      />
    </div>
  );
}
