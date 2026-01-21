export default function PlayAnywhere() {
  const cards = [
    {
      title: "App Version",
      description:
        "Optimized for speed, performance, and smooth touch controls for mobile play.",
      icon: "/src/assets/icons/app-version.png",
    },
    {
      title: "Web Version",
      description:
        "Play instantly from any modern browser — no downloads required.",
      icon: "/src/assets/icons/web-version.png",
    },
    {
      title: "Seamless Account Sync",
      description:
        "Your progress, credits, and experience follow you wherever you play.",
      icon: "/src/assets/icons/account-sync.png",
    },
  ];

  return (
    <section className="bg-[#0f0d36] flex flex-col items-center gap-16 px-6 md:px-16 py-16 md:py-[74px] relative overflow-hidden">

      {/* Header */}
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="inline-flex px-3 py-2 bg-[#c0b5ff]/30 border border-[#4842fa] rounded-md">
          <p className="text-xl uppercase text-[#deddff]">Play Anywhere</p>
        </div>

        <h2 className="text-[40px] md:text-[64px] uppercase text-white leading-tight">
          One Account. Every Device.
        </h2>

        <p className="max-w-[637px] text-lg md:text-xl text-white">
          Enjoy uninterrupted gameplay across both mobile and desktop with a
          single, connected account.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 w-full">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col items-center py-10 rounded-xl"
            style={{
              background:
                "linear-gradient(to bottom, rgba(37,32,194,0.36) 0%, rgba(15,13,54,0.2) 48.08%)",
            }}
          >
            {/* Icon */}
            <img
              src={card.icon}
              alt={card.title}
              className="w-[77px] h-[77px]"
            />

            <div className="flex flex-col gap-3 px-4 py-8 text-center">
              <h3 className="text-2xl md:text-[32px] uppercase text-white">
                {card.title}
              </h3>
              <p className="text-lg md:text-xl text-white">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
