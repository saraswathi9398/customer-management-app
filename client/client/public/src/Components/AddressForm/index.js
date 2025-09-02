// client/src/components/AddressForm.js
import React, { useState } from "react";
import axios from "axios";
import "./index.css";

function AddressForm({ customerId, refresh }) {
  const [address, setAddress] = useState({
    address_details: "",
    city: "",
    state: "",
    pin_code: "",
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`http://localhost:5000/api/customers/${customerId}/addresses`, address)
      .then(() => {
        setAddress({ address_details: "", city: "", state: "", pin_code: "" });
        refresh();
      })
      .catch((err) => console.error(err));
  };

  return (
    <form onSubmit={handleSubmit} className="address-form">
      <input
        type="text"
        name="address_details"
        placeholder="Address"
        value={address.address_details}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="city"
        placeholder="City"
        value={address.city}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="state"
        placeholder="State"
        value={address.state}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="pin_code"
        placeholder="Pin Code"
        value={address.pin_code}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Address</button>
    </form>
  );
}

export default AddressForm;
