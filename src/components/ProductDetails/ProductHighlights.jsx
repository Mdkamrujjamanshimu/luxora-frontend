import { LuBadgeCheck, LuTruck, LuRefreshCcw } from "react-icons/lu";

const highlights = [
  {
    title: "Luxury finish",
    text: "Refined styling with high-end textures and a premium handpicked finish.",
    icon: LuBadgeCheck,
  },
  {
    title: "Fast delivery",
    text: "Priority dispatch and curated packaging for a smooth, premium arrival.",
    icon: LuTruck,
  },
  {
    title: "Easy returns",
    text: "14-day exchange support with secure, worry-free after-sales service.",
    icon: LuRefreshCcw,
  },
];

const ProductHighlights = () => {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {highlights.map(({ title, text, icon: Icon }) => (
        <div
          key={title}
          className="rounded-[24px] border border-[#ede3d1] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(246,239,228,0.9))] p-4 shadow-[0_12px_35px_rgba(18,18,18,0.05)]"
        >
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4E8D5] text-[#8B6914]">
            <Icon size={18} />
          </div>
          <h3 className="mb-2 text-base font-semibold text-[#1a1510]">
            {title}
          </h3>
          <p className="text-sm leading-6 text-gray-600">{text}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductHighlights;
