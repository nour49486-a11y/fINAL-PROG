import { useEffect, useState } from "react";
import axios from "axios";
import { domain } from "../store";
import { FaSearch } from "react-icons/fa";

export default function Table() {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const searchFilter = search
      ? `&filters[$or][0][FullName][$containsi]=${encodeURIComponent(search)}&filters[$or][1][Email][$containsi]=${encodeURIComponent(search)}`
      : "";

    const url = `${domain}/api/employees?pagination[page]=${page}&pagination[pageSize]=10&sort=id:asc${searchFilter}`;

    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwt")}`,
        },
      })
      .then((res) => {
        setEmployees(res.data.data);
        setPageCount(res.data.meta.pagination.pageCount);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [page, search]);

  const filteredEmployees = employees.filter((employee) =>
    `${employee.FullName} ${employee.Email}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const deleteEmployee = (employee) => {
    if (
      !window.confirm(`Are you sure you want to delete ${employee.FullName}?`)
    ) {
      return;
    }

    axios
      .delete(`${domain}/api/employees/${employee.documentId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwt")}`,
        },
      })
      .then(() => {
        setEmployees((currentEmployees) =>
          currentEmployees.filter(
            (currentEmployee) =>
              currentEmployee.documentId !== employee.documentId,
          ),
        );
      })
      .catch((error) => {
        console.log(error);
        window.alert("Could not delete employee");
      });
  };

  return (
    <>
      <div className="mt-6 mb-3 flex w-[80%] items-center rounded-2xl border border-sky-200/80 bg-[oklch(74%_0.16_232.661/0.22)] p-3 font-sans shadow-sm">
        <div className="flex items-center gap-3 rounded-xl border border-white/70 bg-white/50 px-4 py-2">
          <FaSearch className="ml-1 text-lg text-sky-600" />
          <input
            placeholder="search ..."
            className="w-64 bg-transparent text-base text-slate-700 outline-none"
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            //   وفي حقل البحث، خليه يرجع لأول صفحة مع كل بحث:
            }}
          />
        </div>
      </div>
      <div className="w-[80%] overflow-x-auto rounded-2xl border border-sky-200/80 bg-white/80 font-sans shadow-lg shadow-sky-900/5">
        <table className="table w-full text-sm text-slate-700 md:text-base">
          <thead className="bg-[oklch(74%_0.16_232.661)] text-xs font-semibold uppercase tracking-wide text-[#17466f] md:text-sm">
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Hire Date</th>
              <th>Salary</th>
              <th>depart.</th>
              <th>IsActive</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee, index) => (
              <tr
                key={employee.documentId}
                className="border-b border-slate-100 bg-transparent  last:border-0"
              >
                <td className="px-4 py-4 font-semibold text-[#17466f]">
                  {(page - 1) * 10 + index + 1}
                </td>
                <td>
                  {employee.FullName.length > 17
                    ? `${employee.FullName.slice(0, 17)}...`
                    : employee.FullName}
                </td>
                <td>{employee.Email}</td>
                <td>{`+2${employee.Phone}`}</td>
                <td>{new Date(employee.HireDate).toLocaleDateString()}</td>
                <td>{employee.Salary}</td>
                <td>{employee.Department}</td>
                <td className="text-center">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${
                      employee.IsActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {employee.IsActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-soft btn-info rounded-4xl border border-[#8fd2ed]"
                    onClick={() => deleteEmployee(employee)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="my-4 mb-8 flex w-[80%] items-center justify-center gap-4 rounded-2xl border border-sky-200/80 bg-[oklch(74%_0.16_232.661/0.22)] p-3 font-sans text-sm text-[#17466f] shadow-sm md:text-base">
        <button
          className="rounded-lg px-3 py-2 transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-40"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <span className="font-medium text-slate-600">
          Page {page} of {pageCount}
        </span>

        <button
          className="rounded-lg px-3 py-2 transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-40"
          onClick={() => setPage(page + 1)}
          disabled={page === pageCount}
        >
          Next
        </button>
      </div>
    </>
  );
}
