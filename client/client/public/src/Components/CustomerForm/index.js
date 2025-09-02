// client/src/components/CustomerForm.js
import React, { useState } from "react";
import "./index.css";

function CustomerForm({ initialData = { first_name: "", last_name: "", phone_number: "" }, onSubmit }) {
  const [customer, setCustomer] = useState(initialData);

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(customer);
  };

  return (
    <form onSubmit={handleSubmit} className="customer-form">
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
      <button type="submit">Save Customer</button>
    </form>
  );
}

export default CustomerForm;
