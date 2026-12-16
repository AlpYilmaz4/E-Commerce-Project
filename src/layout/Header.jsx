import { Phone, Mail, Search, ShoppingCart, Heart, ChevronDown } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaRegUser  } from "react-icons/fa";

export default function Header() {
  return (
    <header>
      <div className="flex items-center justify-between p-4">
        <div className="flex gap-4">
          <a className="flex gap-2 items-center">
            <Phone className="w-4 h-4" />
            (225) 555-0118
          </a>
          <a className="flex gap-2 items-center">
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
              <a><FaFacebook className="w-4 h-4" /></a>
            </li>
            <li>
              <a><FaInstagram className="w-4 h-4" />    </a>
            </li>
            <li>
              <a><FaTwitter className="w-4 h-4" /></a>
            </li>
            <li>
              <a><FaYoutube className="w-4 h-4" /></a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex gap-4 p-4 items-center justify-between">
        <div className="flex gap-36 items-center">
          <a>Bandage</a>

          <ul className="flex gap-3 items-center">
            <li>Home</li>
            <li className="flex items-center gap-1">
                Shop
                <ChevronDown className="w-4 h-4" />
            </li>
            <li>About</li>
            <li>Blog</li>
            <li>Contact</li>
            <li>Pages</li>
          </ul>
        </div>

        <ul className="flex gap-2 items-center">
          <li>
            <button className = "flex items-center gap-1">
                <FaRegUser className="w-4 h-4" />
                Login / Register</button>
          </li>
          <li><Search className="w-4 h-4" /></li>
          <li><ShoppingCart className="w-4 h-4" /></li>
          <li><Heart className="w-4 h-4" /></li>
        </ul>
      </div>
    </header>
  );
}
