import { useState } from "react";
import "../src/NewRegistration.css";

export const NewRegistration = () => {
  const [user, setUser] = useState({
    organizationId: "",
    departmentId: "",
    firstName: "",
    middleName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    phoneNumber: "",
    personalEmail: "",
    fatherName: "",
    motherName: "",
    maritialStatus: "",
    spouseName: "",
    bloodGroup: "",
    nationality: "",
    category: "",
    religion: "",
    designation: "",
  });

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const response = await fetch("http://localhost:2021/login",
        {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user), 
      });

      if (response.ok) {
        const data = await response.json();
        alert("Registration successful ");
        console.log("Response from backend:", data);
      } else {
        alert("Something went wrong ");
        console.error("Error response:", response.status);
      }
    } catch (error) {
      console.error("Error during API call:", error);
      alert("Server not responding ");
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <form onSubmit={handleFormSubmit}>
        <div className="container">
          <h1>New Registration</h1>
           {/* example field  */}
          <label htmlFor="organizationId">Organization ID</label>
          <input
            type="text"
            placeholder="Organization ID"
            required
            name="organizationId"
            value={user.organizationId}
            onChange={handleInputChange}
          />
          <label htmlFor="departmentId">Department ID</label>{" "}
          <input
            type="text"
            placeholder="Department ID"
            required
            name="departmentId"
            value={user.departmentId}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="firstName">First Name</label>{" "}
          <input
            type="text"
            placeholder="Name"
            required
            name="firstName"
            value={user.firstName}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="middleName">Middle Name</label>{" "}
          <input
            type="text"
            placeholder="Name"
            name="middleName"
            value={user.middleName}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="lastName">Last Name</label>{" "}
          <input
            type="text"
            placeholder="Name"
            required
            name="lastName"
            value={user.lastName}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="dateOfBirth">Date of Birth</label>{" "}
          <input
            type="text"
            placeholder="DOB"
            required
            name="dateOfBirth"
            value={user.dateOfBirth}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="gender">Gender</label>{" "}
          <select
            name="gender"
            value={user.gender}
            onChange={handleInputChange}
            required
          >
            {" "}
            <option value="">-- Select Gender --</option>{" "}
            <option value="male">Male</option>{" "}
            <option value="female">Female</option>{" "}
            <option value="other">Other</option>{" "}
          </select>{" "}
          <label htmlFor="phoneNumber">Phone Number</label>{" "}
          <input
            type="number"
            placeholder="Enter Phone Number"
            required
            name="phoneNumber"
            value={user.phoneNumber}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="personalEmail">Personal Email</label>{" "}
          <input
            type="text"
            placeholder="Enter Email"
            required
            name="personalEmail"
            value={user.personalEmail}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="fatherName">Father's Name</label>{" "}
          <input
            type="text"
            placeholder="Father Name"
            required
            name="fatherName"
            value={user.fatherName}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="motherName">Mother's Name</label>{" "}
          <input
            type="text"
            placeholder="Mother Name"
            required
            name="motherName"
            value={user.motherName}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="maritialStatus">Maritial Status</label>{" "}
          <input
            type="text"
            placeholder="Maritial Status"
            name="maritialStatus"
            value={user.maritialStatus}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="spouseName">Spouse Name</label>{" "}
          <input
            type="text"
            placeholder="Spouse Name"
            name="spouseName"
            value={user.spouseName}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="bloodGroup">Blood Group</label>{" "}
          <input
            type="text"
            placeholder="Blood Group"
            name="bloodGroup"
            value={user.bloodGroup}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="nationality">Nationality</label>{" "}
          <input
            type="text"
            placeholder="Nationality"
            required
            name="nationality"
            value={user.nationality}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="category">Category</label>{" "}
          <input
            type="text"
            placeholder="Category"
            required
            name="category"
            value={user.category}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="religion">Religion</label>{" "}
          <input
            type="text"
            placeholder="Religion"
            name="religion"
            value={user.religion}
            onChange={handleInputChange}
          />{" "}
          <label htmlFor="designation">Designation</label>{" "}
          <input
            type="text"
            placeholder="Designation"
            required
            name="designation"
            value={user.designation}
            onChange={handleInputChange}
          />

          <p> By creating an account you agree to our <a href="#" style={{ color: "dodgerblue" }}> Terms & Privacy </a> </p>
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
