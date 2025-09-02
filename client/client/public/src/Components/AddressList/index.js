// client/src/components/AddressList.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import AddressForm from "./AddressForm";
import "./index.css";

function AddressList({ customerId }) {
  const [addresses, setAddresses] = useState([]);

  const fetchAddresses = () => {
    axios
      .get(`http://localhost:5000/api/customers/${customerId}/addresses`)
      .then((res) => setAddresses(res.data.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchAddresses();
  }, [customerId]);

  return (
    <div className="address-list">
      <h3>Addresses</h3>
      <AddressForm customerId={customerId} refresh={fetchAddresses} />
      <ul>
        {addresses.map((addr) => (
          <li key={addr.id}>
            {addr.address_details}, {addr.city}, {addr.state} - {addr.pin_code}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AddressList;
