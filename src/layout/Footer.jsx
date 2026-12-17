import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
      <div>
        <div className="lg:flex lg:justify-between bg-[#FAFAFA] p-10">
          <a className="text-2xl text-[#252B42] font-bold">Bandage</a>
          <ul className="flex text-[#23A6F0] gap-5">
            <li>
              <a>
                <FaFacebook className="w-6 h-6" />
              </a>
            </li>
            <li>
              <a>
                <FaInstagram className="w-6 h-6" />{" "}
              </a>
            </li>
            <li>
              <a>
                <FaTwitter className="w-6 h-6" />
              </a>
            </li>
          </ul>
        </div>
        <div>
          <ul>
            <li>
              <h5>Company Info</h5>
              <a href="">About Us</a>
              <a href="">Carrier</a>
              <a href="">We are hiring</a>
              <a href="">Blog</a>
            </li>
            <li>
              <h5>Legal</h5>
              <a href="">About Us</a>
              <a href="">Carrier</a>
              <a href="">We are hiring</a>
              <a href="">Blog</a>
            </li>
            <li>
              <h5>Features</h5>
              <a href="">Business Marketing</a>
              <a href="">User Analytic</a>
              <a href="">Live Chat</a>
              <a href="">Unlimited Support</a>
            </li>
            <li>
              <h5>Resources</h5>
              <a href="">IOS & Android</a>
              <a href="">Watch a Demo</a>
              <a href="">Customers</a>
              <a href="">API</a>
            </li>
          </ul>

          <div>
            <h5>Get In Touch</h5>
            <form>
              <input type="email" placeholder="Your Email" />
              <button type="submit">Send</button>
              <p>Lore imp sum dolor Amit</p>
            </form>
          </div>
        </div>
        <p>Made With Love By Finland All Right Reserved </p>
      </div>
    </footer>
  );
}
