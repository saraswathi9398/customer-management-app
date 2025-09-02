// client/src/pages/CustomerDetailPage.js
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import AddressList from "../components/AddressList";
import "./index.css";

function CustomerDetailPage() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/customers/${id}`)
      .then((res) => setCustomer(res.data.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!customer) return <p>Loading...</p>;

  return (
    <div className="customer-detail-page">
      <h1>
        {customer.first_name} {customer.last_name}
      </h1>
      <p>Phone: {customer.phone_number}</p>
      <AddressList customerId={id} />
      <Link to={`/customers/${id}/edit`}>
        <button className="edit-btn">Edit Customer</button>
      </Link>
    </div>
  );
}

export default CustomerDetailPage;
