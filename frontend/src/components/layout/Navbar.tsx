import {
  Bell,
  Search,
  LogOut,
} from "lucide-react";

const Navbar = () => {

  return (

    <header
    className="h-20 bg-white border-b px-6 flex items-center justify-between">

      ////////////////////////////////////////////////////
      // SEARCH
      ////////////////////////////////////////////////////

      <div
      className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-xl w-96">

        <Search
        size={18}
        className="text-gray-500" />

        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none w-full"
        />
      </div>

      ////////////////////////////////////////////////////
      // ACTIONS
      ////////////////////////////////////////////////////

      <div
      className="flex items-center gap-6">

        <button
        className="relative">

          <Bell size={22} />

          <span
          className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">

            3

          </span>
        </button>

        <div
        className="flex items-center gap-3">

          <div
          className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">

            A

          </div>

          <div>

            <p className="font-semibold">

              Admin

            </p>

            <p className="text-sm text-gray-500">

              Tenant Admin

            </p>
          </div>
        </div>

        <button
        className="text-red-500">

          <LogOut size={22} />

        </button>
      </div>
    </header>
  );
};

export default Navbar;