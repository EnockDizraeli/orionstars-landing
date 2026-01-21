const GameCategories = () => {
  return (
    <div className="bg-[#0f0d36] flex flex-col justify-start items-center gap-[75px] px-6 md:px-16 py-16 md:py-[120px]">
      
      {/* Header */}
      <div className="flex flex-col justify-center items-center gap-3 text-center">
        <div className="inline-flex px-3 py-2 bg-[#c0b5ff]/30 border border-[#4842fa] rounded-md">
          <p className="text-xl uppercase text-[#deddff]">GAME CATEGORIES</p>
        </div>
        <p className="text-[40px] md:text-[64px] uppercase text-white leading-tight">
          A Complete Social Gaming Lineup
        </p>
        <p className="max-w-[770px] text-lg md:text-xl text-white">
          Orion Stars offers a full range of premium games designed for nonstop action, variety, and excitement.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 w-full">
        {/* Row 1 */}
        <div className="lg:col-span-7 flex flex-col items-center py-6 md:py-[30px] rounded-xl text-center"
             style={{
              background:
                "linear-gradient(to bottom, rgba(37,32,194,0.36) 0%, rgba(15,13,54,0.2) 48.08%)",
            }}       
        >
          <img
            src="/src/assets/fish-game.png"
            className="w-[324px] h-[412px] object-cover"
          />
          <div className="flex flex-col gap-3 px-4 py-6 md:py-[35px] w-full">
            <p className="text-[32px] uppercase text-white">Fish Games</p>
            <p className="text-xl text-white">
              The best fish games in the industry, featuring competitive gameplay, smooth mechanics, and high-quality visuals.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center rounded-xl overflow-hidden text-center"
                    style={{
              background:
                "linear-gradient(to bottom, rgba(37,32,194,0.36) 0%, rgba(15,13,54,0.2) 48.08%)",
            }}>
          <img
            src="/src/assets/table-game.png"
            className="w-full h-[403.75px] object-cover"
          />
          <div className="flex flex-col gap-3 px-4 py-6 md:py-[35px] w-full">
            <p className="text-[32px] uppercase text-white">Table Games & Extras</p>
            <p className="text-xl text-white">
              Play table games, keno, and additional game types for even more ways to enjoy social gaming.
            </p>
          </div>
        </div>

        {/* Row 2 */}
        <div className="lg:col-span-8 flex flex-col items-center py-6 md:py-[30px] rounded-xl text-center"
                    style={{
              background:
                "linear-gradient(to bottom, rgba(37,32,194,0.36) 0%, rgba(15,13,54,0.2) 48.08%)",
            }}>
          <img
            src="/src/assets/dragon.png"
            className="w-[627px] h-[296px] object-cover"
          />
          <div className="flex flex-col gap-3 px-4 py-6 md:py-[35px] w-full">
            <p className="text-[32px] uppercase text-white">Links Games</p>
            <p className="text-xl text-white">
              Orion Links delivers our take on popular fire links-style games with fast-paced bonus action.
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col items-center py-6 md:py-[30px] rounded-xl text-center"
                    style={{
              background:
                "linear-gradient(to bottom, rgba(37,32,194,0.36) 0%, rgba(15,13,54,0.2) 48.08%)",
            }}>
          <img
            src="/src/assets/slot-game.png"
            className="w-[196px] h-[299.46px] object-cover"
          />
          <div className="flex flex-col gap-3 px-4 py-6 md:py-[35px] w-full">
            <p className="text-[32px] uppercase text-white">Slot Games</p>
            <p className="text-xl text-white">
              A huge selection of slot and reel games with different styles, themes, and features to explore.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCategories;
