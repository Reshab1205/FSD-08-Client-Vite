import { useEffect, useState } from "react";
import { createSeller, getAllSellers } from "../services/sellerService";
import axios from "axios";

export default function CreateSeller() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile_number: "",
    password: "",
    aadhar_number: "",
    role: "seller",
  });

  const [sellers, setSellers] = useState([]);

  const fetchSellers = async () => {
    const res = await getAllSellers();
    setSellers(res.data.data);
  };


  useEffect(() => {
    fetchSellers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // await axios.post('/', form)
    

    await createSeller({
      ...form,
      mobile_number: Number(form.mobile_number),
      aadhar_number: Number(form.aadhar_number),
    });

    await fetchSellers();

    setForm({
      first_name: "",
      last_name: "",
      email: "",
      mobile_number: "",
      password: "",
      aadhar_number: "",
      role: "seller",
    });
  };

  return (
    <div>
      <h2>Create Seller</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="first_name"
          name="first_name"
          value={form.first_name}
          onChange={handleChange}
        />

        <input
          placeholder="last_name"
          name="last_name"
          value={form.last_name}
          onChange={handleChange}
        />

        <input
          placeholder="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          placeholder="mobile_number"
          name="mobile_number"
          value={form.mobile_number}
          onChange={handleChange}
        />

        <input
          placeholder="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />

        <input
          placeholder="aadhar_number"
          name="aadhar_number"
          value={form.aadhar_number}
          onChange={handleChange}
        />
        <button type="submit">Create Seller</button>
      </form>

      <h3>All Sellers</h3>

      {sellers.map((seller) => (
        <div key={seller._id}>
          {seller.first_name} {seller.last_name}
        </div>
      ))}
    </div>
  );
}
