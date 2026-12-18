
import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  HiViewGrid,
  HiBookOpen,
  HiUsers,
  HiLogout
} from 'react-icons/hi'

const AdminSidebar = () => {

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: HiViewGrid },
    { name: 'Books', path: '/admin-books', icon: HiBookOpen },
    { name: 'Users', path: '/admin-users', icon: HiUsers }
  ]

  return (
    <aside className="w-64 h-screen bg-[#F1F2F4] text-gray-800 flex flex-col px-5 py-6 border-r border-gray-200 shadow-sm">

      {/* Logo */}
      <div className="flex items-center gap-3 px-2 mb-12">
        <div className="bg-[#D9DDE2] p-2.5 rounded-xl">
          <HiBookOpen className="text-2xl text-[#414852]" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#30343B]">
            BookStore
          </h2>
          <p className="text-xs text-gray-500">
            Admin Dashboard
          </p>
        </div>
      </div>

      {/* Menu Heading */}
      <p className="text-xs font-bold text-gray-400 uppercase tracking-[2px] px-3 mb-4">
        Main Menu
      </p>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3.5 rounded-xl
                transition-all duration-300
                ${isActive
                  ? 'bg-[#DDE1E6] text-[#252B33] shadow-sm border border-[#D0D5DC] font-semibold'
                  : 'text-gray-500 hover:bg-[#E5E7EB] hover:text-gray-900'
                }`
              }
            >
              <Icon className="text-xl" />
              <span className="font-medium">
                {item.name}
              </span>
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-gray-300 pt-5">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all duration-300">
          <HiLogout className="text-xl" />
          <span className="font-medium">
            Logout
          </span>
        </button>

        <p className="text-xs text-gray-400 text-center mt-5">
          BookStore Admin Panel
        </p>
      </div>

    </aside>
  )
}

export default AdminSidebar
