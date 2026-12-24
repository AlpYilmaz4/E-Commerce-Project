import CategoryImage from "../assets/CategoryCovers/CategoryMan.png";

export default function CategoryCard() {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-4 lg:grid-rows-2 lg:p-12 lg:h-[696px] lg:mx-36">
      <div className="relative h-[500px] lg:h-full lg:col-span-2 lg:row-span-2">
        <img src={CategoryImage} className="h-full w-full object-cover object-top" />
        <button className="absolute bottom-6 left-6 bg-white hover:bg-[#737373] px-10 py-3 font-bold text-[#252B42]">
          MEN
        </button>
      </div>

      <div className="relative h-[500px] lg:h-full lg:row-span-2">
        <img src={CategoryImage} className="h-full w-full object-cover object-top" />
        <button className="absolute bottom-6 left-6 bg-white hover:bg-[#737373] px-10 py-3 font-bold text-[#252B42]">
          WOMEN
        </button>
      </div>

      <div className="relative h-[250px] lg:h-full lg:min-h-0">
        <img src={CategoryImage} className="h-full w-full object-cover object-top" />
        <button className="absolute bottom-6 left-6 bg-white hover:bg-[#737373] px-10 py-3 font-bold text-[#252B42]">
          ACCESSORIES
        </button>
      </div>

      <div className="relative h-[250px] lg:h-full lg:min-h-0">
        <img src={CategoryImage} className="h-full w-full object-cover object-top" />
        <button className="absolute bottom-6 left-6 bg-white hover:bg-[#737373] px-10 py-3 font-bold text-[#252B42]">
          KIDS
        </button>
      </div>
    </div>
  );
}