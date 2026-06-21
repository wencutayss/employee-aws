import React, { useEffect, useState } from "react";

const API_BASE_URL = "http://localhost:8080/api/employees";

function EmployeeCrudPage() {
  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    id: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: ""
  });

  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, []);

  // GET ALL
  const fetchEmployees = async () => {
    try {
      const response = await fetch(API_BASE_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch employees");
      }

      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error(error);
    }
  };

  // CREATE
  const createEmployee = async () => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create employee");
      }

      await fetchEmployees();

      resetForm();
    } catch (error) {
      console.error(error);
    }
  };

  // UPDATE
  const updateEmployee = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/${formData.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update employee");
      }

      await fetchEmployees();

      resetForm();
      setIsEditMode(false);
    } catch (error) {
      console.error(error);
    }
  };

  // DELETE
  const deleteEmployee = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete employee");
      }

      await fetchEmployees();
    } catch (error) {
      console.error(error);
    }
  };

  // LOAD EMPLOYEE INTO FORM
  const editEmployee = (employee) => {
    setFormData(employee);
    setIsEditMode(true);
  };

  const resetForm = () => {
    setFormData({
      id: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: ""
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Employee CRUD Application</h1>

      {/* Form */}
      <div
        style={{
          border: "1px solid gray",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <h2>{isEditMode ? "Update Employee" : "Create Employee"}</h2>

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="phone"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />

        <br />
        <br />

        {isEditMode ? (
          <button onClick={updateEmployee}>
            Update Employee
          </button>
        ) : (
          <button onClick={createEmployee}>
            Create Employee
          </button>
        )}

        <button
          onClick={() => {
            resetForm();
            setIsEditMode(false);
          }}
          style={{ marginLeft: "10px" }}
        >
          Clear
        </button>
      </div>

      {/* Table */}
      <h2>Employee List</h2>

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>
              <td>{employee.phone}</td>
              <td>{employee.address}</td>
              <td>
                <button
                  onClick={() => editEmployee(employee)}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteEmployee(employee.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {employees.length === 0 && (
            <tr>
              <td colSpan="5">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeCrudPage;

// GET    /api/employees          // Get all employees
// GET    /api/employees/{id}     // Get employee by id
// POST   /api/employees          // Create employee
// PUT    /api/employees/{id}     // Update employee
// DELETE /api/employees/{id}     // Delete employee