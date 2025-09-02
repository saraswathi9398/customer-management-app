// client/src/pages/CustomerFormPage.js
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";

function CustomerFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({ first_name: "", last_name: "", phone_number: "" });

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/api/customers/${id}`)
        .then((res) => setCustomer(res.data.data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      axios
        .put(`http://localhost:5000/api/customers/${id}`, customer)
        .then(() => navigate("/"))
        .catch((err) => console.error(err));
    } else {
      axios
        .post("http://localhost:5000/api/customers", customer)
        .then(() => navigate("/"))
        .catch((err) => console.error(err));
    }
  };

  return (
    <div className="customer-form-page">
      <h1>{id ? "Edit Customer" : "Add Customer"}</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="first_name"
          placeholder="First Name"
          value={customer.first_name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="last_name"
          placeholder="Last Name"
          value={customer.last_name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone_number"
          placeholder="Phone Number"
          value={customer.phone_number}
          onChange={handleChange}
          required
        />
        <button type="submit">{id ? "Update" : "Add"}</button>
      </form>
    </div>
  );
}

export default CustomerFormPage;
