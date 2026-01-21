"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);

  const navItems = [
    { name: "GO Tour", href: "/gotour", testId: "gotour" },
    { name: "News", href: "/news", testId: "news" },
    { name: "Seasons", href: "/seasons", testId: "seasons" },
    { name: "EVENTS", href: "/events", testId: "events" },
    { name: "Community", href: "/find-your-community", testId: "community-map" },
  ];

  const shopItems = [
    { name: "Web Store", href: "https://store.pokemongo.com/?lang=en", testId: "webstore" },
    { name: "Event Ticketing", href: "https://store.pokemongo.com/api/redirect/event-ticketing?lang=en", testId: "event-tickets" },
    { name: "Code Redemption", href: "/code-redemption", testId: "code_redemption" },
    { name: "Reward Road", href: "/reward-road", testId: "reward_road" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-[#1a1a2e] to-[#16213e] z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex items-center justify-between h-16 lg:h-20"
          data-testid="navbar.content.container"
        >
          {/* Logo */}
          <Link href="/" data-testid="navbar.content.logo.container">
            <Image
              src="/Logo-Outline.webp"
              alt="Pokemon GO"
              data-testid="navbar.content.logo.image"
              loading="lazy"
              width={75}
              height={48}
              style={{ color: "transparent" }}
            />
          </Link>

          {/* Desktop Navigation */}
          <div
            className="hidden lg:flex items-center"
            data-testid="navbar.content.desktop.container"
          >
            <nav className="flex items-center space-x-6">
              {navItems.map((item) => (
                <div key={item.name} data-testid="navbar-item.container">
                  <Link
                    href={item.href}
                    className="text-white text-sm font-medium uppercase tracking-wide hover:text-yellow-400 transition-colors"
                    data-testid={`navbar-item.link-${item.testId}`}
                  >
                    <span data-testid="navbar-item.link.label">{item.name}</span>
                  </Link>
                </div>
              ))}

              {/* More Dropdown */}
              <div
                className="relative"
                data-testid="navbar-item.container"
                onMouseEnter={() => setIsMoreOpen(true)}
                onMouseLeave={() => setIsMoreOpen(false)}
              >
                <Link
                  href="#"
                  className="text-white text-sm font-medium uppercase tracking-wide hover:text-yellow-400 transition-colors flex items-center"
                  data-testid="navbar.content.desktop.more-link"
                >
                  <span data-testid="navbar-item.link.label">More</span>
                </Link>
                {isMoreOpen && (
                  <div
                    className="absolute top-full left-0 pt-2 w-48"
                    data-testid="navbar-item.subnav"
                  >
                    <div className="bg-[#1a1a2e] rounded-lg shadow-xl py-2 border border-white/10">
                      <div data-testid="navbar-item.container">
                        <Link
                          href="/account-valuation"
                          className="block px-4 py-2 text-white text-sm hover:bg-yellow-400/10 hover:text-yellow-400 transition-colors"
                          data-testid="navbar-item.link-account-valuation"
                        >
                          <span data-testid="navbar-item.link.label">账号估值</span>
                        </Link>
                      </div>
                      <div data-testid="navbar-item.container">
                        <Link
                          href="/pokemon-photo"
                          className="block px-4 py-2 text-white text-sm hover:bg-yellow-400/10 hover:text-yellow-400 transition-colors"
                          data-testid="navbar-item.link-pokemon-photo"
                        >
                          <span data-testid="navbar-item.link.label">精灵合照</span>
                        </Link>
                      </div>
                      <div data-testid="navbar-item.container">
                        <Link
                          href="/pokemon-mbti"
                          className="block px-4 py-2 text-white text-sm hover:bg-yellow-400/10 hover:text-yellow-400 transition-colors"
                          data-testid="navbar-item.link-pokemon-mbti"
                        >
                          <span data-testid="navbar-item.link.label">你的宝可梦MBTI</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Shop Dropdown */}
              <div
                className="relative"
                data-testid="navbar-item.container"
                onMouseEnter={() => setIsShopOpen(true)}
                onMouseLeave={() => setIsShopOpen(false)}
              >
                <Link
                  href="#"
                  className="text-white text-sm font-medium uppercase tracking-wide hover:text-yellow-400 transition-colors flex items-center"
                  data-testid="navbar-item.link-shop"
                >
                  <span data-testid="navbar-item.link.label">Shop</span>
                </Link>
                {isShopOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-[#1a1a2e] rounded-lg shadow-xl py-2 border border-white/10"
                    data-testid="navbar-item.subnav"
                  >
                    {shopItems.map((item) => (
                      <div key={item.name} data-testid="navbar-item.container">
                        <Link
                          href={item.href}
                          className="block px-4 py-2 text-white text-sm hover:bg-yellow-400/10 hover:text-yellow-400 transition-colors"
                          data-testid={`navbar-item.link-${item.testId}`}
                        >
                          <span data-testid="navbar-item.link.label">{item.name}</span>
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Sign In */}
            <div className="ml-6" data-testid="navbar-item.container">
              <Link
                href="#"
                className="text-white font-medium px-5 py-2 border-2 border-yellow-400 rounded-full hover:bg-yellow-400 hover:text-[#1a1a2e] transition-all"
                data-testid="navbar-item.link-login"
              >
                <span data-testid="navbar-item.link.label">Sign In</span>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
            type="button"
            data-testid="navbar.content.mobile.menu-button.container"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div
              className={`w-6 h-0.5 bg-white transition-all ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
              data-testid={isMenuOpen ? "navbar.content.mobile.menu-button.icon-close" : "navbar.content.mobile.menu-button.icon-open"}
            />
            <div className={`w-6 h-0.5 bg-white transition-all ${isMenuOpen ? "opacity-0" : ""}`} />
            <div className={`w-6 h-0.5 bg-white transition-all ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10">
            {navItems.map((item) => (
              <div key={item.name} data-testid="navbar-item.container">
                <Link
                  href={item.href}
                  className="block py-3 text-white text-sm font-medium uppercase tracking-wide hover:text-yellow-400"
                  data-testid={`navbar-item.link-${item.testId}`}
                >
                  <span data-testid="navbar-item.link.label">{item.name}</span>
                </Link>
              </div>
            ))}
            <div className="pt-2 border-t border-white/10 mt-2">
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">更多</p>
              <div data-testid="navbar-item.container">
                <Link
                  href="/account-valuation"
                  className="block py-2 text-white text-sm hover:text-yellow-400"
                  data-testid="navbar-item.link-account-valuation"
                >
                  <span data-testid="navbar-item.link.label">账号估值</span>
                </Link>
              </div>
              <div data-testid="navbar-item.container">
                <Link
                  href="/pokemon-photo"
                  className="block py-2 text-white text-sm hover:text-yellow-400"
                  data-testid="navbar-item.link-pokemon-photo"
                >
                  <span data-testid="navbar-item.link.label">精灵合照</span>
                </Link>
              </div>
              <div data-testid="navbar-item.container">
                <Link
                  href="/pokemon-mbti"
                  className="block py-2 text-white text-sm hover:text-yellow-400"
                  data-testid="navbar-item.link-pokemon-mbti"
                >
                  <span data-testid="navbar-item.link.label">你的宝可梦MBTI</span>
                </Link>
              </div>
            </div>
            <div className="pt-2 border-t border-white/10 mt-2">
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">Shop</p>
              {shopItems.map((item) => (
                <div key={item.name} data-testid="navbar-item.container">
                  <Link
                    href={item.href}
                    className="block py-2 text-white text-sm hover:text-yellow-400"
                    data-testid={`navbar-item.link-${item.testId}`}
                  >
                    <span data-testid="navbar-item.link.label">{item.name}</span>
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-4" data-testid="navbar-item.container">
              <Link
                href="#"
                className="inline-block text-white font-medium px-5 py-2 border-2 border-yellow-400 rounded-full hover:bg-yellow-400 hover:text-[#1a1a2e] transition-all"
                data-testid="navbar-item.link-login"
              >
                <span data-testid="navbar-item.link.label">Sign In</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
