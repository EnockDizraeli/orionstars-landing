export default function CustomButton({ label, variant = "primary", icon }) {
  const isPrimary = variant === "primary";

  return (
    <div
      className={`
        flex justify-start items-center gap-3 p-3 rounded-md transition-all duration-150 select-none
        ${isPrimary ? "bg-[#4842FA] text-white" : "bg-white text-[#4842FA]"}
        cursor-pointer
        hover:translate-y-[-2px] hover:shadow-lg
        active:translate-y-[1px] active:shadow-none
      `}
      style={{
        boxShadow: isPrimary
          ? "4.645569801330566px 4.645569801330566px 0px 0 #FFFFFF"
          : "4.645569801330566px 4.645569801330566px 0px 0 #4842FA",
      }}
    >
      {/* Icon */}
      {icon && (
        <svg
          width={18}
          height={18}
          viewBox="0 0 18 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[17.42px] h-[17.42px] flex-shrink-0"
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            d={icon} // original path
            stroke={isPrimary ? "#FFFFFF" : "#4842FA"}
            strokeWidth="1.45174"
          />
        </svg>
      )}

      {/* Label */}
      <p className="text-[17.42px] font-semibold uppercase">{label}</p>
    </div>
  );
}
