"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Fuel,
  Settings,
  LogOut,
  Leaf,
} from "lucide-react";

const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Refuels", href: "/refuels", icon: Fuel },
    { name: "Profile", href: "/profile", icon: Settings },
  ];

  return (
    <aside className="w-60 bg-[#0d150d] border-r border-gray-800 flex flex-col">
      {/* Logo Section */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
          <Leaf className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg">EcoDrive</h1>
          <p className="text-gray-400 text-sm">Consumption Tracker</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ name, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={name}
              href={href}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? "bg-green-900/40 text-green-400"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  isActive ? "text-green-400" : "text-gray-400"
                }`}
              />
              <span>{name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <a href="/auth" className="mx-3 mb-4 flex items-center gap-3 px-3 py-2.5 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors">
        <LogOut className="w-5 h-5" />
        <span>Log Out</span>
      </a>
    </aside>
  );
};

export default Sidebar;
