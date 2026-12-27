import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
      <div>
        <div className="lg:flex lg:justify-between bg-[#FFFFFF] p-12 lg:px-24 mt-24">
          <a className="text-2xl text-[#252B42] font-bold">Bandage</a>
          <ul className="flex text-[#23A6F0] gap-4">
            <li>
              <a>
                <FaFacebook className="w-6 h-6" />
              </a>
            </li>
            <li>
              <a>
                <FaInstagram className="w-6 h-6" />
              </a>
            </li>
            <li>
              <a>
                <FaTwitter className="w-6 h-6" />
              </a>
            </li>
          </ul>
        </div>
        <div className="w-full lg:flex lg:justify-between">
          <div className="w-full lg:flex lg:justify-between gap-4 p-12 lg:px-24">
            <div className="flex flex-col text-[#737373] font-bold py-4 gap-2  ">
              <h5 className="text-[#252B42] text-xl my-2">Company Info</h5>
              <a>Carrier</a>
              <a>About Us</a>
              <a>We are hiring</a>
              <a>Blog</a>
            </div>
            <div className="flex flex-col text-[#737373] font-bold py-4 gap-2  ">
              <h5 className="text-[#252B42] text-xl my-2">Legal</h5>
              <a>About Us</a>
              <a>Carrier</a>
              <a>We are hiring</a>
              <a>Blog</a>
            </div>
            <div className="flex flex-col text-[#737373] font-bold py-4 gap-2 ">
              <h5 className="text-[#252B42] text-xl my-2">Features</h5>
              <a>Business Marketing</a>
              <a>User Analytic</a>
              <a>Live Chat</a>
              <a>Unlimited Support</a>
            </div>
            <div className="flex flex-col text-[#737373] font-bold py-4 gap-2 ">
              <h5 className="text-[#252B42] text-xl my-2">Resources</h5>
              <a>IOS & Android</a>
              <a>Watch a Demo</a>
              <a>Customers</a>
              <a>API</a>
            </div>

            <div className=" lg:p-4">
              <h5 className="text-[#252B42] text-xl font-bold py-4">
                Get In Touch
              </h5>
              <form>
                <input
                  className="text-[#737373] font-bold border-1 rounded-l-md border-[#E6E6E6] bg-[#F9F9F9] p-4"
                  type="email"
                  placeholder="Your Email"
                />
                <button
                  className="text-white font-bold border-1 rounded-r-md border-[#E6E6E6] bg-[#23A6F0] p-4"
                  type="submit"
                >
                  Subscribe
                </button>
                <p className="text-[#737373] text-sm font-medium mb-16">
                  Lore imp sum dolor Amit
                </p>
              </form>
            </div>
          </div>
        </div>
        <p className="flex justify-center text-center text-[#737373] font-bold py-8 bg-[#FAFAFA]">
          Made With Love By Finland <br /> All Right Reserved{" "}
        </p>
      </div>
    </footer>
  );
}
