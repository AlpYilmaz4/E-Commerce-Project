import { Link } from "react-router-dom";

import {
  Phone,
  Mail,
  Search,
  ShoppingCart,
  Heart,
  ChevronDown,
  Menu,
} from "lucide-react";

import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaRegUser,
} from "react-icons/fa";

export default function Header() {
  return (
    <header>
      <div className="flex items-center justify-between p-4 bg-[#252B42] text-white font-bold hidden lg:flex ">
        <div className="flex gap-4">
          <a className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            (225) 555-0118
          </a>
          <a className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            michelle.rivera@example.com
          </a>
        </div>

        <div>
          <h6>Follow Us and get a chance to win 80% off</h6>
        </div>

        <div className="flex gap-2">
          <h6>Follow Us :</h6>
          <ul className="flex gap-2 items-center">
            <li>
              <a>
                <FaFacebook className="w-4 h-4" />
              </a>
            </li>
            <li>
              <a>
                <FaInstagram className="w-4 h-4" />{" "}
              </a>
            </li>
            <li>
              <a>
                <FaTwitter className="w-4 h-4" />
              </a>
            </li>
            <li>
              <a>
                <FaYoutube className="w-4 h-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center p-4 font-bold lg:flex-nowrap">
        <a className="flex-1 font-bold text-[#252B42] text-2xl">Bandage</a>

        <ul className="order-last flex w-full flex-col items-center text-[#737373] py-4 gap-4 lg:order-none lg:w-auto lg:flex-row lg:py-0">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li className="lg:hidden">Product</li>
          <li className="lg:hidden">Pricing</li>
          <li className="lg:hidden">Contact</li>

          <li className="hidden items-center text-[#252B42] lg:flex">
            <Link to="/shop">Shop</Link>
            <ChevronDown className="h-4 w-4" />
          </li>
          <li className="hidden lg:block">About</li>
          <li className="hidden lg:block">Blog</li>
          <li className="hidden lg:block">Contact</li>
          <li className="hidden lg:block">Pages</li>
        </ul>

        <ul className="flex flex-1 items-center justify-end gap-6 text-[#23A6F0] px-4">
          <li className="hidden lg:block">
            <button className="flex items-center">
              <FaRegUser className="h-4 w-4" />
              Login / Register
            </button>
          </li>
          <li>
            <Search className="h-4 w-4" />
          </li>
          <li className="flex items-center gap-1 font-normal">
            <ShoppingCart className="h-4 w-4" />1
          </li>
          <li className="flex items-center gap-1 font-normal hidden lg:flex">
            <Heart className="h-4 w-4" />1
          </li>
          <li className="lg:hidden">
            <Menu className="h-4 w-4" />
          </li>
        </ul>
      </div>
    </header>
  );
}
