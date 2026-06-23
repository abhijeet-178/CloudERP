import {
  BarChart3,
  Users,
  Boxes,
  Wallet,
} from "lucide-react";

const cards = [

  {
    title: "Revenue",
    value: "₹2.4L",
    icon: Wallet,
  },

  {
    title: "Employees",
    value: "54",
    icon: Users,
  },

  {
    title: "Inventory",
    value: "214",
    icon: Boxes,
  },

  {
    title: "Analytics",
    value: "98%",
    icon: BarChart3,
  },
];

const DashboardPage = () => {

  return (

    <div className="space-y-6">

      ////////////////////////////////////////////////////
      // HEADER
      ////////////////////////////////////////////////////

      <div>

        <h1
        className="text-3xl font-bold">

          Dashboard

        </h1>

        <p
        className="text-gray-500">

          ERP overview

        </p>
      </div>

      ////////////////////////////////////////////////////
      // CARDS
      ////////////////////////////////////////////////////

      <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {
          cards.map((card) => {

            const Icon =
              card.icon;

            return (

              <div
              key={card.title}
              className="bg-white rounded-2xl p-6 shadow">

                <div
                className="flex items-center justify-between">

                  <div>

                    <p
                    className="text-gray-500">

                      {card.title}

                    </p>

                    <h2
                    className="text-3xl font-bold mt-2">

                      {card.value}

                    </h2>
                  </div>

                  <div
                  className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">

                    <Icon
                    className="text-blue-600" />

                  </div>
                </div>
              </div>
            );
          })
        }
      </div>

      ////////////////////////////////////////////////////
      // CHART PLACEHOLDER
      ////////////////////////////////////////////////////

      <div
      className="bg-white rounded-2xl p-6 shadow h-[400px]">

        <h2
        className="text-xl font-bold">

          Revenue Analytics

        </h2>

      </div>
    </div>
  );
};

export default DashboardPage;