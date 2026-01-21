import CustomButton from "./CustomButton"; 

const CallToAction = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-[75px] px-4 py-[80px] bg-cta">


      {/* Text Content */}
      <div className="flex flex-col justify-center items-center gap-6 max-w-[900px] text-center">
        <div className="px-4 py-2 bg-[#c0b5ff]/[0.29] border border-[#4842fa]">
          <p className="text-xl uppercase text-[#deddff]">WHY CHOOSE ORION STARS</p>
        </div>
        <p className="text-6xl lg:text-8xl uppercase text-white">READY TO PLAY?</p>
        <p className="text-xl text-white">
          Join Orion Stars today and experience the best online social gaming slots, fish games,
          and competitive play — all in one powerful platform.
          <br /><br />
          Play on any device with a single account, enjoy nonstop action, and access the latest games
          whenever you want.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
        <CustomButton
          variant="primary"
          label="Visit Facebook"
        >
        </CustomButton>

        <CustomButton
          variant="secondary"
          label="Play App Version"
        >
        </CustomButton>
      </div>
    </div>
  );
};

export default CallToAction;
