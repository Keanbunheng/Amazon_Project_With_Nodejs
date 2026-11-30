import React, { useState } from 'react';
import './HeaderComponentStyle.css';
import { useNavigate } from 'react-router-dom';
const MenuFoldOutlined = () => (
  <svg
    viewBox="0 0 24 24"
    width={18}
    height={18}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M4 5h16M4 12h10M4 19h16M17 9l-3 3 3 3" />
  </svg>
);

const MenuUnfoldOutlined = () => (
  <svg
    viewBox="0 0 24 24"
    width={18}
    height={18}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M4 5h16M10 12h10M4 19h16M7 9l3 3-3 3" />
  </svg>
);

/**
 * AmazonNavbar (Desktop Only)
 */

interface AmazonNavbarProps {
  /** Text shown under "Deliver to" (e.g. a country or postal code) */
  deliverToLocation?: string;
  /** Number shown on the cart badge */
  cartCount?: number;
  /** Called when the search form is submitted, with the query and selected department */
  onSearch?: (query: string, department: string) => void;
  /** Current collapsed state of the app's sidebar */
  sidebarCollapsed?: boolean;
  /** Called when the "All" button is clicked, to toggle the sidebar */
  onToggleSidebar?: () => void;
  onClick?: () => void;
}

const LocationPinIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width={20}
    height={20}
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    width={20}
    height={20}
    className="h-5 w-5"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const CartIcon = ({ className = 'h-9 w-9' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width={36}
    height={36}
    className={className}
    aria-hidden="true"
  >
    <path d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.44c-.16.28-.25.61-.25.97 0 1.1.9 2 2 2h12v-2h-11.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1h-14.79l-.94-2zm14.5 4l-3.36 6h-7.03l-3.3-6h13.69zm-13.5 12.5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
  </svg>
);

const NavItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
}> = ({ children, className = '', ariaLabel, onClick }) => (
  <button
    type="button"
    aria-label={ariaLabel}
    onClick={onClick}
    className={
      'flex h-full items-center gap-1 rounded-sm border border-transparent px-2 py-1 text-left outline-none transition-colors hover:border-white focus-visible:border-white focus-visible:ring-1 focus-visible:ring-white ' +
      className
    }
  >
    {children}
  </button>
);

const departments = [
  'All',
  'Arts & Crafts',
  'Automotive',
  'Baby',
  'Beauty & Personal Care',
  'Books',
  'Electronics',
  'Fashion',
  'Home & Kitchen',
  'Toys & Games',
];

const languageOptions = ['Eng', 'Kh'];

const secondaryLinks = [
  'Prime Video',
  'Coupons',
  'Customer Service',
  "Today's Deals",
  'Registry',
  'Gift Cards',
  'Sell',
];

const NAV_FONT_STACK =
  "'Amazon Ember', Arial, 'Helvetica Neue', Helvetica, sans-serif";

const Navbar: React.FC<AmazonNavbarProps> = ({
  deliverToLocation = 'Cambodia',
  cartCount = 0,
  onSearch,
  sidebarCollapsed = false,
  onClick,
}) => {
  const [department, setDepartment] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('Eng');
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query, department);
  };
  const navigate = useNavigate();
  return (
    <nav className="w-full text-white">
      <div className="header-bar-container flex bg-[#131921] w-full h-15 items-center justify-between gap-x-1 px-3">
        {/* Left Section: Logo & Location */}
        <div className="flex items-center gap-x-2 ">
          <NavItem
            className="shrink-0 px-2!"
            ariaLabel="Amazon home"
            onClick={() => navigate('/')}
          >
            <span className="flex flex-col items-start leading-none ">
              <span className="text-2xl font-bold tracking-tight text-white">
                SuperStoreZin
              </span>
            </span>
          </NavItem>

          <NavItem
            className="shrink-0 whitespace-nowrap"
            ariaLabel="Delivery location"
          >
            <LocationPinIcon />
            <span className="flex flex-col leading-tight">
              <span className="text-xs text-gray-300">Deliver to</span>
              <span className="text-sm font-bold text-white">
                {deliverToLocation}
              </span>
            </span>
          </NavItem>
        </div>

        <div className="flex flex-1 justify-center px-2">
          <form
            onSubmit={handleSubmit}
            className="flex h-9 w-full max-w-200 min-w-50 rounded-md"
          >
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              aria-label="Search department"
              style={{ fontFamily: NAV_FONT_STACK }}
              className="h-full max-w-50 text-center shrink-0 cursor-pointer rounded-l-md border-r border-gray-300 bg-gray-100 pl-2 pr-5 text-xs text-black outline-none hover:bg-gray-200"
            >
              {departments.map((d) => (
                <option key={d} className="text">
                  {d}
                </option>
              ))}
            </select>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              aria-label="Search"
              placeholder="Search"
              style={{ fontFamily: NAV_FONT_STACK }}
              className="min-w-0 flex-1 bg-white px-2.5 text-xs text-black outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex w-10 shrink-0 items-center justify-center rounded-r-md bg-[#febd69] text-black transition-colors hover:bg-[#f3a847]"
            >
              <SearchIcon />
            </button>
          </form>
        </div>

        {/* Right Section: Language, Accounts, Orders, Cart */}
        <div className="flex items-center gap-x-2 gap-4">
          <div className="flex shrink-0 whitespace-nowrap">
            <label className="sr-only" htmlFor="language-select">
              Change language
            </label>
            <select
              id="language-select"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              aria-label="Change language"
              style={{ fontFamily: NAV_FONT_STACK }}
              className="min-w-0 border border-transparent bg-transparent px-1 py-1 text-14px font-bold text-white outline-none transition-colors hover:border-white focus-visible:border-white focus-visible:ring-1 focus-visible:ring-white"
            >
              {languageOptions.map((lang) => (
                <option key={lang} value={lang} className="text-black">
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <NavItem
            className="shrink-0 whitespace-nowrap"
            ariaLabel="Account and lists"
          >
            <span className="flex flex-col leading-tight">
              <span className="text-xs text-gray-300">Hello, sign in</span>
              <span className="text-sm font-bold text-white">
                Account &amp; Lists
              </span>
            </span>
          </NavItem>

          <NavItem
            className="shrink-0 whitespace-nowrap"
            ariaLabel="Returns and orders"
          >
            <span className="flex flex-col leading-tight">
              <span className="text-xs text-gray-300">Returns</span>
              <span className="text-sm font-bold text-white">&amp; Orders</span>
            </span>
          </NavItem>

          <NavItem
            className="shrink-0 whitespace-nowrap"
            ariaLabel={`Cart, ${cartCount} items`}
          >
            <span className="relative">
              <CartIcon className="h-9 w-9" />
              <span className="absolute -top-0.5 left-4 min-w-4.5 rounded-full bg-[#f08804] px-1 text-center text-xs font-bold leading-4.5 text-white">
                {cartCount}
              </span>
            </span>
            <span className="text-sm font-bold">Cart</span>
          </NavItem>
        </div>
      </div>

      {/* Secondary row */}
      <div className="sub-header-container flex h-10 w-full items-center gap-1 whitespace-nowrap bg-[#232f3e] text-sm">
        <NavItem
          className="px-2! font-bold"
          ariaLabel={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={onClick}
        >
          {sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          <span>All</span>
        </NavItem>

        {secondaryLinks.map((label) => (
          <NavItem key={label} className="px-2!">
            {label}
          </NavItem>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
