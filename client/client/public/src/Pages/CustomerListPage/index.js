// client/src/pages/CustomerListPage.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./index.css";

function CustomerListPage() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/customers")
      .then((res) => setCustomers(res.data.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredCustomers = customers.filter((c) =>
    c.first_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="customer-list-page">
      <h1>Customer List</h1>
      <Link to="/customers/new">
        <button className="add-btn">Add Customer</button>
      </Link>
      <input
        type="text"
        placeholder="Search by first name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
      <ul>
        {filteredCustomers.map((customer) => (
          <li key={customer.id}>
            <Link to={`/customers/${customer.id}`}>
              {customer.first_name} {customer.last_name}
            </Link>
            <Link to={`/customers/${customer.id}/edit`}>
              <button className="edit-btn">Edit</button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CustomerListPage;
