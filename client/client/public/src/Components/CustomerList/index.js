// client/src/components/CustomerList.js
import React from "react";
import { Link } from "react-router-dom";
import "./index.css";

function CustomerList({ customers }) {
  if (!customers || customers.length === 0) return <p>No customers found.</p>;

  return (
    <ul className="customer-list">
      {customers.map((customer) => (
        <li key={customer.id} className="customer-item">
          <Link to={`/customers/${customer.id}`}>
            {customer.first_name} {customer.last_name}
          </Link>
          <Link to={`/customers/${customer.id}/edit`}>
            <button className="edit-btn">Edit</button>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default CustomerList;
