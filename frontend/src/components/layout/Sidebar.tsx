import {
  LayoutDashboard,
  Users,
  Wallet,
  Boxes,
  FileText,
  BarChart3,
  Settings,
  ClipboardList,
} from "lucide-react";

import {
  NavLink,
} from "react-router-dom";

const links = [

  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    name: "Employees",
    path: "/employees",
    icon: Users,
  },

  {
    name: "Payroll",
    path: "/payroll",
    icon: Wallet,
  },

  {
    name: "Inventory",
    path: "/inventory",
    icon: Boxes,
  },

  {
    name: "Purchase Orders",
    path: "/purchase-orders",
    icon: ClipboardList,
  },

  {
    name: "Reports",
    path: "/reports",
    icon: FileText,
  },

  {
    name: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },

  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

const Sidebar = () => {

  return (

    <aside
    className="w-72 min-h-screen bg-white border-r shadow-sm">

      ////////////////////////////////////////////////////
      // LOGO
      ////////////////////////////////////////////////////

      <div
      className="h-20 flex items-center px-6 border-b">

        <h1
        className="text-2xl font-bold text-blue-600">

          CloudERP

        </h1>
      </div>

      ////////////////////////////////////////////////////
      // LINKS
      ////////////////////////////////////////////////////

      <nav className="p-4 space-y-2">

        {
          links.map((link) => {

            const Icon =
              link.icon;

            return (

              <NavLink

                key={link.name}

                to={link.path}

                className={

                  ({ isActive }) =>

                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200

                    ${

                      isActive

                      ? "bg-blue-600 text-white shadow"

                      : "text-gray-700 hover:bg-gray-100"
                    }`
                }
              >

                <Icon size={20} />

                <span
                className="font-medium">

                  {link.name}

                </span>

              </NavLink>
            );
          })
        }
      </nav>
    </aside>
  );
};

export default Sidebar;