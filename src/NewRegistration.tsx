import { useState } from "react";
import "../src/NewRegistration.css";
import { api } from "../src/PostApi";

type User = {
  [key: string]: string;
};

const fields = [
  { name: "organizationId", label: "Organization ID", type: "text", required: true },
  { name: "departmentId", label: "Department ID", type: "text", required: true },
  { name: "firstName", label: "First Name", type: "text", required: true },
  { name: "middleName", label: "Middle Name", type: "text", required: false },
  { name: "lastName", label: "Last Name", type: "text", required: true },
  { name: "dateOfBirth", label: "Date of Birth", type: "date", required: true },
  { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"], required: true },
  { name: "phoneNumber", label: "Phone Number", type: "tel", required: true },
  { name: "personalEmail", label: "Personal Email", type: "email", required: true },
  { name: "fatherName", label: "Father's Name", type: "text", required: true },
  { name: "motherName", label: "Mother's Name", type: "text", required: true },
  { name: "maritialStatus", label: "Marital Status", type: "text", required: false },
  { name: "spouseName", label: "Spouse Name", type: "text", required: false },
  { name: "bloodGroup", label: "Blood Group", type: "text", required: false },
  { name: "nationality", label: "Nationality", type: "text", required: true },
  { name: "category", label: "Category", type: "text", required: true },
  { name: "religion", label: "Religion", type: "text", required: false },
  { name: "designation", label: "Designation", type: "text", required: true },
  { name: "password", label: "Password", type: "password", required: true },
];

export const NewRegistration = () => {
  const [user, setUser] = useState<User>(() =>
    fields.reduce((acc, field) => ({ ...acc, [field.name]: "" }), {})
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const response = await api.post("/register", user);
      if (response.status === 200 || response.status === 201) {
        alert("Registration successful!");
        console.log("Response from backend:", response.data);
      } else {
        alert("Something went wrong. Please try again.");
        console.error("Unexpected response:", response);
      }
    } catch (error: any) {
      console.error("Error during API call:", error.response?.data || error.message);
      alert("Server not responding or registration failed.");
    }
  };

  return (
    <div>
      <form onSubmit={handleFormSubmit}>
        <div className="container">
          <h1>New Registration</h1>

          {fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name}>{field.label}</label>
              {field.type === "select" ? (
                <select
                  name={field.name}
                  value={user[field.name]}
                  onChange={handleInputChange}
                  required={field.required}
                >
                  <option value="">-- Select {field.label} --</option>
                  {field.options?.map((option) => (
                    <option key={option} value={option.toLowerCase()}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  placeholder={field.label}
                  name={field.name}
                  value={user[field.name]}
                  onChange={handleInputChange}
                  required={field.required}
                />
              )}
            </div>
          ))}

          <p>
            By creating an account you agree to our{" "}
            <a href="#" style={{ color: "dodgerblue" }}>
              Terms & Privacy
            </a>
          </p>

          <div className="clearfix">
            <button type="submit" className="btn">
              Sign Up
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
