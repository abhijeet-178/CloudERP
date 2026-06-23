import {
  useEffect,
  useState,
} from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from "recharts";



const FinanceAnalyticsPage = () => {

  ////////////////////////////////////////////////////
  // STATE
  ////////////////////////////////////////////////////

  const [
    analytics,
    setAnalytics,
  ] = useState([]);

  ////////////////////////////////////////////////////
  // FETCH
  ////////////////////////////////////////////////////

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics =
  async () => {

    try {

      const response =
        await getFinanceCharts();

      setAnalytics(
        response.data
      );

    } catch (error) {

      console.log(error);
    }
  };

  ////////////////////////////////////////////////////
  // TOTALS
  ////////////////////////////////////////////////////

  const totalRevenue =
    analytics.reduce(

      (acc: number, item: any) =>

        acc + item.revenue,

      0
    );

  const totalExpense =
    analytics.reduce(

      (acc: number, item: any) =>

        acc + item.expense,

      0
    );

  const totalProfit =
    analytics.reduce(

      (acc: number, item: any) =>

        acc + item.profit,

      0
    );

  return (

    <div className="space-y-8">

      ////////////////////////////////////////////////////
      // HEADER
      ////////////////////////////////////////////////////

      <div>

        <h1
        className="text-3xl font-bold">

          Finance Analytics

        </h1>

        <p
        className="text-gray-500 mt-1">

          Revenue, expenses & profit overview

        </p>
      </div>

      ////////////////////////////////////////////////////
      // KPI CARDS
      ////////////////////////////////////////////////////

      <div
      className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div
        className="bg-white rounded-2xl shadow p-6">

          <p
          className="text-gray-500">

            Total Revenue

          </p>

          <h2
          className="text-3xl font-bold mt-2 text-green-600">

            ₹{totalRevenue}

          </h2>
        </div>

        <div
        className="bg-white rounded-2xl shadow p-6">

          <p
          className="text-gray-500">

            Total Expense

          </p>

          <h2
          className="text-3xl font-bold mt-2 text-red-500">

            ₹{totalExpense}

          </h2>
        </div>

        <div
        className="bg-white rounded-2xl shadow p-6">

          <p
          className="text-gray-500">

            Net Profit

          </p>

          <h2
          className="text-3xl font-bold mt-2 text-blue-600">

            ₹{totalProfit}

          </h2>
        </div>
      </div>

      ////////////////////////////////////////////////////
      // LINE CHART
      ////////////////////////////////////////////////////

      <div
      className="bg-white rounded-2xl shadow p-6">

        <h2
        className="text-2xl font-bold mb-6">

          Finance Trend

        </h2>

        <ResponsiveContainer
        width="100%"
        height={400}>

          <LineChart
          data={analytics}>

            <CartesianGrid
            strokeDasharray="3 3" />

            <XAxis
            dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
            type="monotone"
            dataKey="revenue" />

            <Line
            type="monotone"
            dataKey="expense" />

            <Line
            type="monotone"
            dataKey="profit" />

          </LineChart>
        </ResponsiveContainer>
      </div>

      ////////////////////////////////////////////////////
      // BAR CHART
      ////////////////////////////////////////////////////

      <div
      className="bg-white rounded-2xl shadow p-6">

        <h2
        className="text-2xl font-bold mb-6">

          Monthly Comparison

        </h2>

        <ResponsiveContainer
        width="100%"
        height={400}>

          <BarChart
          data={analytics}>

            <CartesianGrid
            strokeDasharray="3 3" />

            <XAxis
            dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
            dataKey="revenue" />

            <Bar
            dataKey="expense" />

            <Bar
            dataKey="profit" />

          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FinanceAnalyticsPage;