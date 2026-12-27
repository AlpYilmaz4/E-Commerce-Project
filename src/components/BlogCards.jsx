import BlogImage from "../assets/BlogCovers/BlogCover-1.png";
import { AlarmClock, MessageSquareMore, ChevronRight } from "lucide-react";

export default function ProductCard() {
  return (
    <div className="flex flex-col w-80 shadow-md text-left">
      <img src={BlogImage} className="h-72 object-cover" />
      <div className="flex flex-col gap-3 p-4">
        <div className="flex gap-4">
          <p className="text-[#8EC2F2]">Google</p>
          <p className="text-[#737373]">Trending</p>
          <p className="text-[#737373]">New</p>
        </div>
        <h4 className="text-[#252B42] text-2xl">Loudest à la Madison #1 <br/> (L'integral)</h4>
        <p className="text-[#737373]">We focus on ergonomics and meeting you where you work. It's only a keystroke away.</p>
        <div className="flex items-center gap-2">
          <AlarmClock size={16} className="text-[#23A6F0]"/>
          <p className="text-[#737373]">22 April 2021</p>
          <MessageSquareMore size={16} className="ml-auto text-[#23856D]" />
          <p className="text-[#737373]">10 comments</p>
        </div>
        <div className="flex items-center gap-2">
          <a className="text-[#737373] font-bold">Learn More</a>
          <ChevronRight size={16} />
        </div>
      </div>
    </div>
  );
}