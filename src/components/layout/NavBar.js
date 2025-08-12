// src/components/layout/NavBar.js
"use client";

import { useState, useEffect, Fragment, useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import deco from "../../assets/PNG/SPLASH.png";
import { DownOutlined, SettingOutlined, LogoutOutlined } from '@ant-design/icons';
import { Dropdown, Space } from 'antd';

// Importations pour react-intl
import { FormattedMessage, useIntl } from 'react-intl';
import { LocaleContext } from '../IntlProviderClient';

const getLocalStorage = (key) => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(key);
  }
  return null;
};

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [userID, setUserID] = useState(null);
  const [userName, setUserName] = useState(null);

  const intl = useIntl();
  const { currentLocale, changeLocale } = useContext(LocaleContext);

  useEffect(() => {
    setUserID(getLocalStorage("userID"));
    setUserName(getLocalStorage("userName"));
  }, []);

  // IMPORTANT: Set dir attribute on HTML element based on locale for proper RTL handling
  useEffect(() => {
    document.documentElement.lang = currentLocale; // Good for accessibility and browser behavior
    document.documentElement.dir = currentLocale === 'ar' ? 'rtl' : 'ltr';
  }, [currentLocale]);


  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setOpenDropdown(null);
  };

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const handleLanguageChange = (e) => {
    const newLocale = e.target.value;
    changeLocale(newLocale);
  };

  const navItems = [
    {
      nameId: "nav.knowUs",
      defaultName: "Nous connaître",
      href: "/about",
      hasDropdown: true,
      dropdownItems: [
        { nameId: "nav.about", defaultName: "À propos", href: "/about" },
        { nameId: "nav.governance", defaultName: "Gouvernance", href: "/gouvernance" },
        { nameId: "nav.keyDates", defaultName: "Dates clés", href: "/dateCles" },
      ],
    },
    {
      nameId: "nav.ourMissions",
      defaultName: "Nos missions",
      href: "/missions",
      hasDropdown: true,
      dropdownItems: [
        { nameId: "nav.childProtection", defaultName: "Protection de l'enfance", href: "/protection" },
        { nameId: "nav.educationSchooling", defaultName: "Education et scolarité", href: "/education" },
        { nameId: "nav.trainingIntegration", defaultName: "Formation et insertion", href: "/formation" },
      ],
    },
    {
      nameId: "nav.supportUs",
      defaultName: "Nous soutenir",
      href: "#",
      hasDropdown: true,
      dropdownItems: [
        { nameId: "nav.makeDonation", defaultName: "Faire un DON", href: "/donation" },
        { nameId: "nav.sponsorChild", defaultName: "Parrainer un enfant", href: "/parrainage" },
        { nameId: "nav.becomePartner", defaultName: "Devenir partenaire", href: "/devenir_partenaire" },
        { nameId: "nav.becomeVolunteer", defaultName: "Devenir bénévole", href: "/benevole" },
        { nameId: "nav.partners", defaultName: "Partenaires", href: "/partenaires" },
      ],
    },
    {
      nameId: "nav.followUs",
      defaultName: "Nous suivre",
      href: "#",
      hasDropdown: true,
      dropdownItems: [
        { nameId: "nav.news", defaultName: "Actualités", href: "/blog" },
        { nameId: "nav.solidarityActions", defaultName: "Actions Solidaires", href: "/actions-solidaires" },
        { nameId: "nav.mediaPressKit", defaultName: "Kit Média et Presse", href: "/media-press" },
      ],
    },
    { nameId: "nav.contactUs", defaultName: "Nous contacter", href: "/contact_us" },
  ];

  return (
      <header className="shadow-md bg-[#cc2229] font-[sans-serif] relative z-50">
        <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            {/* Left side - Logo */}
            <div className="flex items-center">
              <Link href="/">
                <span className="sr-only">
                  <FormattedMessage id="app.companyName" defaultMessage="Your Company" />
                </span>
                <Image
                    src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/Logo.png?alt=media&token=e5f5173e-6170-4f2f-9037-955c7c199481"
                    alt={intl.formatMessage({ id: "app.logoAlt", defaultMessage: "Logo Bab Rayan" })}
                    width={100}
                    height={100}
                />
              </Link>
              {/* This div for mobile dropdown should be a sibling to the Link, not a child, which it is. */}
              {/* The error `<a>^^^ <MotionComponent> <a>` often comes from a `Link` component wrapping an interactive element that itself might render an `<a>` or is wrapped by an animation component that does. */}
              {/* Given your code, the only 'a' within an 'a' scenario would be if the outer <Link href="/"> somehow encompassed the user dropdown. */}
              {/* This is unlikely given the current structure of siblings inside 'flex items-center justify-between h-24' */}

              {/* REVISION FOR MOBILE DROPDOWN - Ensure no implicit nesting */}
              <div className="absolute left-1/2 transform -translate-x-1/2 lg:hidden">
                {userID && (
                    // The 'a' tag here is the trigger for Ant Design's Dropdown.
                    // It should NOT be wrapped by a Next/Link or any other element
                    // that renders an 'a' tag. The current structure is correct,
                    // as this 'a' is a direct child of the Dropdown, which is a child of a div.
                    <>
                      <Dropdown
                          menu={{
                            items: [
                              {
                                key: '1',
                                onClick: () => window.location.href = '/dashboard',
                                label: intl.formatMessage({ id: "navbar.adminDashboard", defaultMessage: "Admin Dashboard" }),
                                icon: <SettingOutlined />,
                              },
                              {
                                key: '2',
                                label: intl.formatMessage({ id: "navbar.logout", defaultMessage: "Déconnexion" }),
                                onClick: handleLogout,
                                icon: <LogoutOutlined />,
                              }
                            ],
                          }}
                      >
                        {/* This 'a' is the trigger for the Ant Design Dropdown. It is essential it's not nested in another <a> */}
                        {/* Your current code is correct in that this `<a>` is directly within the <Dropdown>, and not wrapped by a Next/Link. */}
                        {/* If the error persists for this part, check if Ant Design itself is updated or if there's a specific `antd` or `next.js` compatibility issue. */}
                        <a
                            className="px-4 py-2 rounded-md text-white text-sm font-semibold hover:bg-red-700 transition duration-150"
                            style={{ cursor: 'pointer' }} onClick={(e) => e.preventDefault()}>
                          <Space>
                            <FormattedMessage id="navbar.hiUser" defaultMessage="Hi," /> {userName}
                            <DownOutlined />
                          </Space>
                        </a>
                      </Dropdown>
                    </>
                )}
              </div>
            </div>

            {/* Center - Navigation */}
            <nav className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2">
              <div className="flex space-x-8">
                {navItems.map((item, index) => (
                    <div key={index} className="relative group">
                      {item.hasDropdown ? (
                          <div className="relative">
                            <button className="text-white text-sm group-hover:text-gray-200 flex items-center">
                              <FormattedMessage id={item.nameId} defaultMessage={item.defaultName} />
                              <svg
                                  className="ml-1 w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                              >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </button>
                            <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                              <div className="py-1">
                                {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                                    // These Links are direct children of a div, which is correct.
                                    <Link
                                        key={dropdownIndex}
                                        href={dropdownItem.href}
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        onClick={closeMenu} // Ensure menu closes on navigation
                                    >
                                      <FormattedMessage id={dropdownItem.nameId} defaultMessage={dropdownItem.defaultName} />
                                    </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                      ) : (
                          // This Link is a direct child of a div, which is correct.
                          <Link
                              href={item.href}
                              className="text-white text-sm hover:text-gray-200"
                              onClick={closeMenu} // Ensure menu closes on navigation
                          >
                            <FormattedMessage id={item.nameId} defaultMessage={item.defaultName} />
                          </Link>
                      )}
                    </div>
                ))}
              </div>
            </nav>
            {/* Right side - Auth Buttons and Language Selector */}
            <div className="hidden lg:flex items-center space-x-4">
              {userID ? (
                  <>
                    <Dropdown
                        menu={{
                          items: [
                            {
                              key: '1',
                              onClick: () => window.location.href = '/dashboard',
                              label: intl.formatMessage({ id: "navbar.adminDashboard", defaultMessage: "Admin Dashboard" }),
                              icon: <SettingOutlined />,
                            },
                            {
                              key: '2',
                              label: intl.formatMessage({ id: "navbar.logout", defaultMessage: "Déconnexion" }),
                              onClick: handleLogout,
                              icon: <LogoutOutlined />,
                            }
                          ],
                        }}
                    >
                      {/* This 'a' is the trigger for the Ant Design Dropdown. It is essential it's not nested in another <a> */}
                      {/* Your current code is correct in that this `<a>` is directly within the <Dropdown>, and not wrapped by a Next/Link. */}
                      <a
                          className=" px-4 py-2 rounded-md text-white text-sm font-semibold hover:bg-red-700 transition duration-150"
                          style={{ cursor: 'pointer' }} onClick={(e) => e.preventDefault()}>
                        <Space>
                          <FormattedMessage id="navbar.hiUser" defaultMessage="Hi," /> {userName}
                          <DownOutlined />
                        </Space>
                      </a>
                    </Dropdown>
                  </>
              ) : (
                  <>
                    {/* These links are commented out in your original code, I leave them as is */}
                  </>
              )}
              {/* SÉLECTEUR DE LANGUE POUR DESKTOP */}
              <select
                  id="locale-select-desktop"
                  onChange={handleLanguageChange}
                  value={currentLocale}
                  className="bg-red-700 text-white border-white border rounded px-3 py-1 text-sm w-fit min-w-[100px] text-center appearance-none cursor-pointer"
              >
                <option value="en">EN</option>
                <option value="fr">FR</option>
                <option value="ar">AR</option>
              </select>

              <Link
                  href="/donation"
                  className="bg-[#f3ca31] px-4 py-2 rounded-md text-[#cc2229] text-sm font-semibold hover:bg-[#e5b82c] transition duration-150"
              >
                <FormattedMessage
                    id="app.makeDonation"
                    defaultMessage="Faire un don"
                />
              </Link>
              {/* Decorative sign - MODIFIED FOR RTL */}
              <Image
                  src={deco}
                  className={
                    currentLocale === 'ar'
                        ? "w-5 md:w-10 absolute top-[-5%] md:top-[-2%] right-[5%] md:right-[5%]"
                        : "w-5 md:w-10 absolute top-[-5%] md:top-[-2%] left-[95%] md:left-[95%]"
                  }
                  alt={intl.formatMessage({ id: "app.decorativeSignAlt", defaultMessage: "Flèche décorative" })}
              />
            </div>
            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                  onClick={toggleMenu}
                  className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-gray-200"
              >
                <span className="sr-only">
                  <FormattedMessage id="navbar.openMainMenu" defaultMessage="Open main menu" />
                </span>
                {!isMenuOpen ? (
                    <svg
                        className="block h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                    >
                      <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                ) : (
                    <svg
                        className="block h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                    >
                      <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
            className={`${isMenuOpen ? "block" : "hidden"
            } lg:hidden bg-[#cc2229] border-t border-white/10`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item, index) => (
                <div key={index}>
                  {item.hasDropdown ? (
                      <>
                        <button
                            onClick={() => toggleDropdown(index)}
                            className="w-full text-left text-white px-3 py-2 text-base font-medium hover:bg-[#b41e24] rounded-md flex items-center justify-between"
                        >
                          <FormattedMessage id={item.nameId} defaultMessage={item.defaultName} />
                          <svg
                              className={`ml-1 w-4 h-4 transform transition-transform ${openDropdown === index ? "rotate-180" : ""
                              }`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                          >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>
                        {openDropdown === index && (
                            <div className="ml-4 mt-2 space-y-1">
                              {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                                  <Link
                                      key={dropdownIndex}
                                      href={dropdownItem.href}
                                      className="block text-white px-3 py-2 text-sm font-medium hover:bg-[#b41e24] rounded-md"
                                      onClick={closeMenu}
                                  >
                                    <FormattedMessage id={dropdownItem.nameId} defaultMessage={dropdownItem.defaultName} />
                                  </Link>
                              ))}
                            </div>
                        )}
                      </>
                  ) : (
                      <Link
                          href={item.href}
                          className="text-white block px-3 py-2 text-base font-medium hover:bg-[#b41e24] rounded-md"
                          onClick={closeMenu}
                      >
                        <FormattedMessage id={item.nameId} defaultMessage={item.defaultName} />
                      </Link>
                  )}
                </div>
            ))}
            {/* SÉLECTEUR DE LANGUE POUR MOBILE */}
            <div className="py-2 flex items-center justify-between">
              <span className="text-white text-base font-semibold block px-3 py-2 whitespace-nowrap">
                <FormattedMessage
                    id="app.selectLanguage"
                    defaultMessage="Select Language:"
                />
              </span>
              <select
                  id="locale-select-mobile"
                  onChange={handleLanguageChange}
                  value={currentLocale}
                  className="block w-fit rounded-md px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50 bg-red-700 text-white border-white border p-1 text-sm appearance-none cursor-pointer"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
              </select>
            </div>
            <div className="mt-4 space-y-2 px-3">
              <Link
                  href="/donation"
                  className="block bg-[#f3ca31] text-center px-3 py-2 rounded-md text-[#cc2229] font-medium hover:bg-[#e5b82c]"
              >
                <FormattedMessage
                    id="app.makeDonation"
                    defaultMessage="Faire un don"
                />
              </Link>
            </div>
          </div>
        </div>
      </header>
  );
}