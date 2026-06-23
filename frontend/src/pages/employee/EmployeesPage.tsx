import {
  useEffect,
  useState,
} from "react";



const EmployeesPage = () => {

  const [
    employees,
    setEmployees,
  ] = useState([]);

  ////////////////////////////////////////////////////
  // FETCH
  ////////////////////////////////////////////////////

  useEffect(() => {

    fetchEmployees();

  }, []);

  const fetchEmployees =
  async () => {

    try {

      const response =
        await getEmployee();

      setEmployees(
        response.data
      );

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="space-y-6">

      <div
      className="flex items-center justify-between">

        <h1
        className="text-3xl font-bold">

          Employees

        </h1>

        <button
        className="bg-blue-600 text-white px-5 py-3 rounded-xl">

          Add Employee

        </button>
      </div>

      ////////////////////////////////////////////////////
      // TABLE
      ////////////////////////////////////////////////////

      <div
      className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead
          className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Salary
              </th>

              <th className="p-4 text-left">
                Department
              </th>

              <th className="p-4 text-left">
                Joining Date
              </th>

            </tr>
          </thead>

          <tbody>

            {
              employees.map(
                (employee: any) => (

                <tr
                key={employee.id}
                className="border-t">

                  <td className="p-4">

                    {
                      employee.firstName
                    }{" "}

                    {
                      employee.lastName
                    }

                  </td>

                  <td className="p-4">

                    ₹
                    {employee.salary}

                  </td>

                  <td className="p-4">

                    {
                      employee.department?.
                      name || "-"
                    }

                  </td>

                  <td className="p-4">

                    {
                      new Date(
                        employee.joiningDate
                      ).toLocaleDateString()
                    }

                  </td>

                </tr>
              ))
            }

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeesPage;