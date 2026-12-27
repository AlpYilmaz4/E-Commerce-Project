import ProductCarousel from "../components/ProductCarousel";
import ProductCards from "../components/ProductCards";
import CategoryCards from "../components/CategoryCards";
import BlogCards from "../components/BlogCards";

import BannerImage from "../assets/Banner.png";

export default function HomePage() {
  return (
    <div>
      <div>
        <ProductCarousel />
      </div>
      <div className="justify-center items-center text-center">
        <h2 className="text-[#252B42] text-2xl font-bold mt-12">
          EDITOR’S PICK
        </h2>
        <p className="text-[#737373] text-sm mt-2">
          Problems trying to resolve the conflict between{" "}
        </p>
        <div className="m-12"></div>
        <div>
          <CategoryCards />
        </div>
      </div>
      <div className="justify-center items-center text-center ">
        <h2 className="text-[#737373] text-xl">Featured Products</h2>
        <h3 className="text-[#252B42] text-2xl font-bold mt-2">
          BESTSELLER PRODUCTS
        </h3>
        <p className="text-[#737373] text-sm mt-2">
          Problems trying to resolve the conflict between
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 lg:p-12 lg:mx-36">
          <ProductCards />
          <ProductCards />
          <ProductCards />
          <ProductCards />
          <ProductCards />
          <ProductCards />
          <ProductCards />
          <ProductCards />
        </div>
        <div className="mt-16">
          <ProductCarousel height="h-[400px] md:h-[600px]" />
        </div>
        <div className="flex flex-col lg:flex-row mx-12 mt-24 lg:mt-0">
          <div className="flex flex-col gap-4 items-center text-center py-12 lg:items-start lg:text-left lg:justify-center lg:flex-1 lg:mx-36">
            <h5 className="text-[#BDBDBD] font-bold">SUMMER 2020</h5>
            <h1 className="text-[#252B42] text-5xl font-bold">
              Part of the Neural Universe
            </h1>
            <h4 className="text-[#737373] text-xl">
              We know how large objects will act, but things on a small scale.
            </h4>
            <div className="flex flex-col lg:flex-row items-center gap-4">
              <button className="bg-[#23A6F0] text-white font-bold px-8 py-4 w-fit rounded-md">
                BUY NOW
              </button>
              <button className="bg-white text-[#23A6F0] font-bold px-8 py-4 w-fit rounded-md border-1 border-[#23A6F0]">
                Learn More
              </button>
            </div>
          </div>
          <img src={BannerImage} className="lg:order-first mt-4" />
        </div>
        <div>
          <div className="flex flex-col mt-24 mx-12 gap-8">
            <h6 className="text-[#23A6F0] font-bold">Practice Advice</h6>
            <h3 className="text-[#252B42] text-5xl font-bold">
              Featured Posts
            </h3>
            <p className="text-[#737373]">
              Problems trying to resolve the conflict between <br />
              the two major realms of Classical physics: Newtonian mechanics
            </p>
          </div>
          <div className="flex flex-col items-center lg:flex-row lg:justify-center gap-4 mt-24">
            <BlogCards />
            <BlogCards />
            <BlogCards />
          </div>
        </div>
      </div>
    </div>
  );
}
