import ProductImage from "../assets/ProductCovers/product-cover-5.png";

function ProductCard() {
    return (
    <div className="text-center">
      <img
        src={ProductImage}
        alt="Product Image"
        className="w-full h-[430px] object-contain"
      />
      <h5 className="text-[#252B42] font-bold">Graphic Design</h5>
      <a href="#" className="text-[#737373] text-sm font-bold">
        English Department
      </a>
      <div className="flex justify-center gap-4">
        <h5 className="text-[#BDBDBD] font-bold">$16.48</h5>
        <h5 className="text-[#23856D] font-bold">$6.48</h5>
      </div>
      <div className="flex justify-center gap-2 m-2">
        <div className="w-4 h-4 rounded-full bg-[#23A6F0]"></div>
        <div className="w-4 h-4 rounded-full bg-[#23856D]"></div>
        <div className="w-4 h-4 rounded-full bg-[#E77C40]"></div>
        <div className="w-4 h-4 rounded-full bg-[#252B42]"></div>
      </div>
    </div>
  );
}

export default function ProductCards({ count }) {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-12 mt-12">
      {Array.from({ length: count }, (_, i) => (
        <ProductCard key={i} />
      ))}
    </div>
  );
}