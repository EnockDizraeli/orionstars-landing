import CustomButton from "./CustomButton";

export default function WhatIsOrion() {
  return (
    <section className="w-full bg-[#0f0d36] py-16 px-4">
      <div className="w-full max-w-[1440px] mx-auto flex flex-col md:flex-row items-start gap-8 bg-[#8582bf]/[0.36]">
        {/* Left spacer / decorative bar */}
        <div className="lg:w-1/2 sm:w-full h-[372px]">
          <img src="/src/assets/bull.png" alt="Bull Graphic" className="w-full h-full object-contain" />
        </div>

        {/* Main content */}
        <div className="lg:w-1/2 sm:w-full flex-1  p-6 md:p-14 flex flex-col gap-8 relative align-start">
          {/* Tagline */}
          <div className="bg-[#c0b5ff]/[0.29] border-[0.74px] border-[#4842fa] px-3 py-1 inline-block">
            <p className="text-xl uppercase text-[#deddff]">WHAT IS ORION STARS</p>
          </div>

          {/* Heading & Description */}
          <h2 className="text-4xl md:text-6xl uppercase text-white leading-tight">
            A NEW WAY TO PLAY SOCIAL GAMES
          </h2>
          <p className="text-white text-lg md:text-xl max-w-[700px]">
            Orion Stars is a next-generation online social gaming platform featuring premium fish
            games, slots, reels, links, table games, keno, and more.
            <br />
            <br />
            Designed for performance, stability, and entertainment, Orion Stars delivers:
          </p>

{/* Features */}
<div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-4">
  {[
    "Seamless gameplay",
    "Account-based credits",
    "Consistent access across devices",
    "Constantly updated content",
  ].map((feature, idx) => (
    <div
      key={idx}
      className="flex items-center gap-3 py-4 px-3 bg-[#27254e] relative"
    >
      <img
        src="/src/assets/tick.png"
        alt={feature}
        className="w-[29px] h-[29px] flex-shrink-0"
      />
      <p className="text-white text-lg">{feature}</p>
    </div>
  ))}
</div>


          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <CustomButton
              label="Visit Facebook"
              variant="primary"
              icon="M15.9686 8.71045C15.9686 4.70365 12.7167 1.45175 8.70987 1.45175C4.70307 1.45175 1.45117 4.70365 1.45117 8.71045C1.45117 12.2237 3.94817 15.1489 7.25813 15.824V10.8881H5.80639V8.71045H7.25813V6.89578C7.25813 5.49485 8.39775 4.35523 9.79868 4.35523H11.6134V6.53284H10.1616C9.76239 6.53284 9.43574 6.85949 9.43574 7.25871V8.71045H11.6134V10.8881H9.43574V15.9329C13.1014 15.5699 15.9686 12.4777 15.9686 8.71045Z"
            />
            <CustomButton
              label="Play App Version"
              variant="secondary"
              icon="M2.17773 2.17766H7.25883V7.25875H2.17773V2.17766ZM10.1623 10.1622H15.2434V15.2433H10.1623V10.1622ZM2.17773 10.1622H7.25883V15.2433H2.17773V10.1622ZM15.6063 4.71821C15.6063 5.48826 15.3004 6.22677 14.7559 6.77128C14.2114 7.31579 13.4729 7.62169 12.7029 7.62169C11.9328 7.62169 11.1943 7.31579 10.6498 6.77128C10.1053 6.22677 9.79937 5.48826 9.79937 4.71821C9.79937 3.94816 10.1053 3.20965 10.6498 2.66514C11.1943 2.12063 11.9328 1.81473 12.7029 1.81473C13.4729 1.81473 14.2114 2.12063 14.7559 2.66514C15.3004 3.20965 15.6063 3.94816 15.6063 4.71821Z"
            />
          </div>
        </div>



      </div>
    </section>
  );
}
