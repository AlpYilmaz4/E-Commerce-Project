import ProductCards from "../components/ProductCards";

import CardCover1 from "../assets/CardCovers/CardCover-1.jpg";
import CardCover2 from "../assets/CardCovers/CardCover-2.jpg";
import CardCover3 from "../assets/CardCovers/CardCover-3.jpg";
import CardCover4 from "../assets/CardCovers/CardCover-4.jpg";
import CardCover5 from "../assets/CardCovers/CardCover-5.jpg";

const categories = [
  { id: 1, title: "Cloths", count: 5, img: CardCover1 },
  { id: 2, title: "Cloths", count: 5, img: CardCover2 },
  { id: 3, title: "Cloths", count: 5, img: CardCover3 },
  { id: 4, title: "Cloths", count: 5, img: CardCover4 },
  { id: 5, title: "Cloths", count: 5, img: CardCover5 },
];

import { Link } from "react-router-dom";

import {
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  ListChecks,
} from "lucide-react";

import {
  FaLyft,
  FaPiedPiperHat,
  FaStripe,
  FaAws,
  FaRedditAlien,
  FaHooli,
} from "react-icons/fa";

export default function ShopPage() {
  return (
    <div>
      <div className="flex flex-col lg:flex-row items-center lg:justify-between mx-12">
        <h2 className="text-[#252B42] text-2xl font-bold">Shop</h2>
        <div className="flex  items-center mt-12 lg:mt-0">
          <Link to="/" className="text-[#252B42] text-xl  font-bold">
            Home
          </Link>
          <ChevronRight className="text-[#737373]" />
          <h6 className="text-[#737373] text-xl font-bold">Shop</h6>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row items-center lg:justify-center gap-4 mx-12">
        {categories.map((item) => (
          <div key={item.id} className="relative w-fit">
            <img src={item.img} alt={item.title} className="block" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
              <h6 className="font-bold uppercase">{item.title}</h6>
              <h6 className="text-sm font-bold">{item.count} Items</h6>
            </div>
          </div>
        ))}
      </div>
      <main>
        <div className="flex flex-col lg:flex-row items-center lg:justify-between mx-12 mt-12 gap-4">
          <h6 className="text-[#737373] font-bold">Showing all 12 results</h6>
          <div className="flex items-center gap-4 text-[#737373] font-bold">
            <span>Views:</span>
            <button className="p-4 border border-[#ECECEC] rounded-md">
              <LayoutGrid
                className="w-5 h-5 text-[#252B42]"
                fill="currentColor"
              />
            </button>
            <button className="p-4 border border-[#ECECEC] rounded-md">
              <ListChecks className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center gap-4">
            <span className="relative">
              <select className="appearance-none text-[#737373] font-bold rounded-md border-1 border-[#DDDDDD] pr-8 p-3">
                <option>Popularity</option>
                <option>X</option>
                <option>X</option>
              </select>
              <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
            </span>
            <button className="text-white font-bold bg-[#23A6F0] rounded-md p-3 px-6">
              Filter
            </button>
          </div>
        </div>
        <div>
          <ProductCards count={12} />
        </div>
        <div className="flex justify-center my-12">
          <ul className="flex border border-[#BDBDBD] rounded-md overflow-hidden divide-x divide-[#BDBDBD] text-sm font-bold text-[#23A6F0]">
            <li className="px-6 py-6 bg-[#F3F3F3] text-[#BDBDBD]">First</li>
            <li className="px-5 py-6">1</li>
            <li className="px-5 py-6 bg-[#23A6F0] text-white">2</li>
            <li className="px-5 py-6">3</li>
            <li className="px-6 py-6">Next</li>
          </ul>
        </div>
      </main>
      <div className="flex flex-col lg:flex-row items-center lg:justify-center  text-[#737373] bg-[#FAFAFA] gap-4 px-12 py-12">
        <FaHooli className="w-24 h-24" />
        <FaLyft className="w-24 h-24" />
        <FaPiedPiperHat className="w-24 h-24" />
        <FaStripe className="w-24 h-24" />
        <FaAws className="w-24 h-24" />
        <FaRedditAlien className="w-24 h-24" />
      </div>
    </div>
  );
}
