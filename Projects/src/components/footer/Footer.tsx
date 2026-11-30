import { Globe, ChevronDown, ChevronUp } from "lucide-react";
import "./FooterStyle.css";

const mainNavSections = [
  {
    title: "Get to Know Us",
    links: [
      "Careers",
      "Blog",
      "About Amazon",
      "Investor Relations",
      "Amazon Devices",
      "Amazon Science",
    ],
  },
  {
    title: "Make Money with Us",
    links: [
      "Sell products on Amazon",
      "Sell on Amazon Business",
      "Sell apps on Amazon",
      "Become an Affiliate",
      "Advertise Your Products",
      "Self-Publish with Us",
      "Host an Amazon Hub",
      "› See More Make Money with Us",
    ],
  },
  {
    title: "Amazon Payment Products",
    links: [
      "Amazon Business Card",
      "Shop with Points",
      "Reload Your Balance",
      "Amazon Currency Converter",
    ],
  },
  {
    title: "Let Us Help You",
    links: [
      "Your Account",
      "Your Orders",
      "Shipping Rates & Policies",
      "Returns & Replacements",
      "Manage Your Content and Devices",
      "Help",
    ],
  },
];

const bottomAffiliateLinks = [
  { title: "Amazon Music", desc: "Stream millions\nof songs" },
  {
    title: "Amazon Ads",
    desc: "Reach customers\nwherever they\nspend their time",
  },
  { title: "6pm", desc: "Score deals\non fashion brands" },
  { title: "AbeBooks", desc: "Books, art\n& collectibles" },
  { title: "ACX", desc: "Audiobook\nPublishing\nMade Easy" },
  { title: "Sell on Amazon", desc: "Start a Selling\nAccount" },
  { title: "Veeqo", desc: "Shipping Software\nInventory\nManagement" },
  { title: "Amazon Business", desc: "Everything For\nYour Business" },
  { title: "AmazonGlobal", desc: "Ship Orders\nInternationally" },
  { title: "Amazon Web Services", desc: "Scalable Cloud\nComputing\nServices" },
  {
    title: "Audible",
    desc: "Listen to Books &\nOriginal\nAudio\nPerformances",
  },
  { title: "Box Office Mojo", desc: "Find Movie\nBox Office Data" },
  { title: "Goodreads", desc: "Book reviews\n&\nrecommendations" },
  { title: "IMDb", desc: "Movies, TV\n& Celebrities" },
  { title: "IMDbPro", desc: "Get Info\nEntertainment\nProfessionals Need" },
  {
    title: "Kindle Direct Publishing",
    desc: "Indie Digital &\nPrint Publishing\nMade Easy",
  },
  { title: "Prime Video Direct", desc: "Video Distribution\nMade Easy" },
  { title: "Shopbop", desc: "Designer\nFashion Brands" },
  { title: "Woot!", desc: "Deals and\nShenanigans" },
  { title: "Zappos", desc: "Shoes &\nClothing" },
  { title: "Ring", desc: "Smart Home\nSecurity Systems" },
  { title: "eero WiFi", desc: "Stream 4K Video\nin Every Room" },
  { title: "Blink", desc: "Smart Security\nfor Every Home" },
  { title: "Neighbors App", desc: "Real-Time Crime\n& Safety Alerts" },
  { title: "PillPack", desc: "Pharmacy\nSimplified" },
];

export default function App() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    // <div className="w-full font-sans antialiased">
    <div className="w-full font-sans">
      {/* Placeholder content to show scrolling
      <div className="grow bg-[#eaeded] flex items-center justify-center min-h-[55vh]">
          <h1 className="text-2xl text-gray-500">Page Content Above Footer</h1>
      </div> */}

      <footer className="w-full flex flex-col footer-container">
        {}
        {/* 1. Back to top bar */}
        <button
          onClick={scrollToTop}
          className="w-full bg-[#37475A] hover:bg-[#475a6f] text-white text-xs py-2.5 text-center cursor-pointer transition-colors focus:outline-none block"
        >
          Back to top
        </button>

        {}
        {/* 2. Main Navigation */}
        <div className="bg-[#232F3E] w-full flex justify-center px-6 py-8 sm:px-8 sm:py-8 bottom-header-container">
          <div className="main-nav-grid max-w-4xl w-full grid grid-cols-2 sm:grid-cols-4 gap-x-8 sm:gap-x-10 lg:gap-x-12">
            {mainNavSections.map((section, index) => (
              <div key={index} className="flex flex-col gap-3">
                <h3 className="main-nav-title text-white font-bold text-base leading-tight">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-2 text-sm leading-[1.4]">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href="#"
                        className="main-nav-link text-sm leading-[1.35] hover:underline cursor-pointer"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {}
        {/* 3. Localization Row */}
        <div className="bg-[#232F3E] w-full flex justify-center border-t border-[#3a4553] px-5 py-5 md:px-8 bottom-body-container">
          <div className="max-w-3xl w-full flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-12">
            {/* Amazon Logo svg placeholder */}
            <a href="#" aria-label="Amazon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="56"
                height="18"
                viewBox="0 0 106 31"
                fill="none"
              >
                <path
                  d="M68.752 14.887C68.752 9.09605 64.6744 5.37805 58.7495 5.37805C54.4988 5.37805 51.0594 7.55105 49.3361 11.2331L53.7915 13.9161C54.914 11.6041 56.6373 10.3801 58.7231 10.3801C61.4727 10.3801 63.2697 12.1641 63.2697 14.9391L63.2433 15.6501C61.8157 15.0191 59.9126 14.6511 57.7711 14.6511C52.146 14.6511 48.3315 17.0691 48.3315 21.6701C48.3315 25.8241 51.6437 28.5051 56.0262 28.5051C59.6217 28.5051 62.1329 26.6911 63.3755 24.3251V27.9791H68.752V14.887ZM58.0619 23.9571C55.9735 23.9571 53.9117 22.9841 53.9117 21.1701C53.9117 19.0931 56.2378 18.2511 58.7759 18.2511C60.6266 18.2511 62.1864 18.6721 63.2433 19.3031C63.0318 21.7221 60.5489 23.9571 58.0619 23.9571ZM100.28 14.887C100.28 9.09605 96.2023 5.37805 90.2774 5.37805C86.0267 5.37805 82.5874 7.55105 80.8641 11.2331L85.3195 13.9161C86.442 11.6041 88.1653 10.3801 90.251 10.3801C93.0006 10.3801 94.7977 12.1641 94.7977 14.9391L94.7712 15.6501C93.3436 15.0191 91.4405 14.6511 89.299 14.6511C83.6739 14.6511 79.8594 17.0691 79.8594 21.6701C79.8594 25.8241 83.1717 28.5051 87.5541 28.5051C91.1496 28.5051 93.6608 26.6911 94.9034 24.3251V27.9791H100.28V14.887ZM89.5899 23.9571C87.5015 23.9571 85.4396 22.9841 85.4396 21.1701C85.4396 19.0931 87.7657 18.2511 90.3038 18.2511C92.1545 18.2511 93.7144 18.6721 94.7712 19.3031C94.5598 21.7221 92.0768 23.9571 89.5899 23.9571ZM76.7027 10.0381L70.4371 18.9881V5.74605H65.1762V27.9791H70.3314L77.0199 18.5151V27.9791H82.2544V5.74605H76.7027V10.0381ZM22.4632 14.887C22.4632 9.09605 18.3855 5.37805 12.4607 5.37805C8.20993 5.37805 4.7706 7.55105 3.04729 11.2331L7.50274 13.9161C8.62522 11.6041 10.3485 10.3801 12.4343 10.3801C15.1838 10.3801 16.9809 12.1641 16.9809 14.9391L16.9545 15.6501C15.5269 15.0191 13.6237 14.6511 11.4823 14.6511C5.85711 14.6511 2.04264 17.0691 2.04264 21.6701C2.04264 25.8241 5.35487 28.5051 9.73733 28.5051C13.3328 28.5051 15.844 26.6911 17.0866 24.3251V27.9791H22.4632V14.887ZM11.7731 23.9571C9.68472 23.9571 7.62283 22.9841 7.62283 21.1701C7.62283 19.0931 9.94895 18.2511 12.4871 18.2511C14.3378 18.2511 15.8976 18.6721 16.9545 19.3031C16.743 21.7221 14.26 23.9571 11.7731 23.9571ZM32.7483 17.3051C32.7483 15.9371 32.8805 14.6751 33.0127 13.5181C32.8805 13.5181 32.8012 13.4921 32.7483 13.5971L29.1793 21.0121H25.3458L21.7503 13.5971C21.6975 13.4921 21.6181 13.5181 21.4859 13.5181C21.6181 14.6751 21.7503 15.9371 21.7503 17.3051V27.9791H16.6214V5.74605H23.0193L27.2759 14.9391C27.3288 15.0711 27.461 15.0971 27.5139 14.9391L31.7969 5.74605H38.1684V27.9791H32.7483V17.3051ZM47.2889 16.8581C47.2889 23.5891 42.4244 28.5051 35.7885 28.5051V23.5081C39.4633 23.5081 41.8163 20.8261 41.8163 16.8581C41.8163 12.8901 39.4633 10.2341 35.7885 10.2341V5.23705C42.4244 5.23705 47.2889 10.1551 47.2889 16.8581Z"
                  fill="white"
                />
                <path
                  d="M101.442 22.039C86.7423 31.059 66.8623 32.348 50.8142 27.377C34.7661 22.406 24.3755 12.359 23.8203 11.78L22.049 14.883C25.0365 17.671 36.881 27.561 52.3211 31.953C67.7613 36.345 87.8263 35.03 104.298 25.064L101.442 22.039Z"
                  fill="#FF9900"
                />
                <path
                  d="M104.985 19.882L101.389 27.561L105.778 26.246L104.985 19.882Z"
                  fill="#FF9900"
                />
              </svg>
            </a>

            {/* Buttons Container */}
            <div className="flex max-w-2xl flex-wrap justify-center items-center gap-1.5">
              <button className="border border-[#848688] rounded-[3px] text-[#CCCCCC] px-2.5 py-1 text-[10px] flex items-center justify-between gap-3 hover:text-[#dddddd] transition-colors focus:outline-none focus:ring-1 focus:ring-white">
                <div className="flex items-center gap-2">
                  <Globe size={14} className="text-white" />
                  <span>English</span>
                </div>
                <div className="flex flex-col -gap-1 text-[#848688]">
                  <ChevronUp size={10} className="-mb-1" />
                  <ChevronDown size={10} />
                </div>
              </button>

              <button className="border border-[#848688] rounded-[3px] text-[#CCCCCC] px-2.5 py-1 text-[10px] flex items-center gap-2 hover:text-[#dddddd] transition-colors focus:outline-none focus:ring-1 focus:ring-white">
                $ KHR Cambodian Riel
              </button>

              <button className="border border-[#848688] rounded-[3px] text-[#CCCCCC] px-2.5 py-1 text-[10px] flex items-center gap-2 hover:text-[#dddddd] transition-colors focus:outline-none focus:ring-1 focus:ring-white">
                {/* Simple USA flag placeholder */}
                <div className="w-4.5 h-3 border border-gray-600 flex relative overflow-hidden bg-white">
                  <div className="w-2 h-1.5 bg-blue-800 absolute top-0 left-0"></div>
                  <div className="w-full h-px bg-red-600 absolute top-0.5"></div>
                  <div className="w-full h-px bg-red-600 absolute top-1.25"></div>
                  <div className="w-full h-px bg-red-600 absolute top-2"></div>
                  <div className="w-full h-px bg-red-600 absolute top-2.75"></div>
                </div>
                United States
              </button>
            </div>
          </div>
        </div>

        {}
        {/* 4. Bottom Footer */}
        <div className="bg-[#131A22] w-full flex flex-col items-center px-6 pt-5 pb-4 sm:px-8 bottom-footer-container">
          <div className="bottom-footer-inner max-w-5xl w-full">
            <div className="affiliate-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-x-7 gap-y-7">
              {bottomAffiliateLinks.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col group cursor-pointer"
                >
                  <a
                    href="#"
                    className="affiliate-title text-sm leading-tight whitespace-pre-line group-hover:underline"
                  >
                    {item.title}
                  </a>
                  <a
                    href="#"
                    className="affiliate-description text-sm leading-tight whitespace-pre-line group-hover:underline mt-0.5"
                  >
                    {item.desc}
                  </a>
                </div>
              ))}
            </div>

            {}
            {/* Legal Text */}
            <div className="legal-copy flex flex-col items-center gap-1 border-t border-[#2d3742] pt-5 text-xs text-[#DDDDDD]">
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                <a href="#" className="legal-link hover:underline">
                  Conditions of Use
                </a>
                <a href="#" className="legal-link hover:underline">
                  Privacy Notice
                </a>
                <a href="#" className="legal-link hover:underline">
                  Consumer Health Data Privacy Disclosure
                </a>
                <a
                  href="#"
                  className="legal-link hover:underline flex items-center gap-1"
                >
                  Your Ads Privacy Choices
                  {/* Small Ads Privacy Icon Mockup */}
                  <div className="flex items-center">
                    <div className="w-6 h-3 bg-blue-600 rounded-full flex items-center px-0.5 cursor-pointer">
                      <div className="w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
                        <svg
                          width="6"
                          height="6"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div className="mt-1">
                © 1996-2026, Amazon.com, Inc. or its affiliates
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
