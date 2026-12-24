import BlogImage from "../assets/BlogCovers/BlogCover-1.png";

export default function ProductCard() {
  return (
    <div className="text-center">
      <img
        src={BlogImage}
        className = "flex flex-col justify-center"
        />
    </div>
  );
}
