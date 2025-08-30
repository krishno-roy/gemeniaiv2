import React, { useState, useEffect } from "react";

export default function PurchaseForm() {
  const [form, setForm] = useState({
    date: "",
    itemName: "",
    quantity: "",
    unit: "pcs",
    singlePrice: "",
    totalPrice: "",
    location: "",
    storeName: "",
    phone: "",
  });

  const [slNo, setSlNo] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // আপনার Google Apps Script ওয়েব অ্যাপ URL এখানে বসান
  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbwkG27hday3bk0u_JpY0Dm29FfqTbmnqw93-_c7sK65882wJrt7EeE9s0EN6qGYKmxF/exec";

  // Form load হলে Serial Number ফেচ করো
  useEffect(() => {
    const fetchSlNo = async () => {
      try {
        const res = await fetch(SCRIPT_URL, {
          method: "GET",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
        });
        const data = await res.json();
        if (data.status === "success") {
          setSlNo(data.slNo + 1);
        }
      } catch (err) {
        console.error("Error fetching SL No:", err);
      }
    };
    fetchSlNo();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...form, [name]: value };

    if (name === "quantity" || name === "singlePrice") {
      const qty = Number(updatedForm.quantity) || 0;
      const price = Number(updatedForm.singlePrice) || 0;
      updatedForm.totalPrice = qty * price;
    }

    setForm(updatedForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const dataToSend = {
        ...form,
        singlePrice: form.singlePrice ? `${form.singlePrice} tk` : "",
        totalPrice: form.totalPrice ? `${form.totalPrice} tk` : "",
      };

      // Content-Type পরিবর্তন করুন
      const res = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(dataToSend),
      });

      const result = await res.json();

      if (result.status === "success") {
        setMessage(`✅ Data saved! SL No: ${result.slNo}`);
        setSlNo(result.slNo + 1);
      } else {
        setMessage("❌ Error saving data!");
      }

      // ফর্ম রিসেট করুন
      setForm({
        date: "",
        itemName: "",
        quantity: "",
        unit: "pcs",
        singlePrice: "",
        totalPrice: "",
        location: "",
        storeName: "",
        phone: "",
      });
    } catch (err) {
      console.error(err);
      setMessage("❌ Error saving data!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-6 rounded-lg shadow-md w-full max-w-lg space-y-4"
      >
        <h2 className="text-xl font-bold text-white text-center mb-4">
          Purchase Form
        </h2>

        {/* Serial Number Display */}
        <p className="text-center text-green-400 font-bold">SL No: {slNo}</p>

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          className="p-3 w-full border border-gray-700 rounded bg-gray-900 text-white"
          required
        />

        <input
          name="itemName"
          type="text"
          placeholder="Item Name"
          value={form.itemName}
          onChange={handleChange}
          className="p-3 w-full border border-gray-700 rounded bg-gray-900 text-white"
          required
        />

        <div className="flex">
          <input
            name="quantity"
            type="number"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            className="p-3 border border-gray-700 rounded-l bg-gray-900 text-white w-2/3"
          />
          <select
            name="unit"
            value={form.unit}
            onChange={handleChange}
            className="p-3 border border-gray-700 rounded-r bg-gray-900 text-white w-1/3"
          >
            <option value="pcs">pcs</option>
            <option value="kg">kg</option>
            <option value="ream">ream</option>
            <option value="liter">liter</option>
            <option value="dozen">dozen</option>
          </select>
        </div>

        <input
          name="singlePrice"
          type="number"
          placeholder="Single Price"
          value={form.singlePrice}
          onChange={handleChange}
          className="p-3 w-full border border-gray-700 rounded bg-gray-900 text-white"
        />

        <input
          name="totalPrice"
          type="text"
          placeholder="Total Price"
          value={form.totalPrice ? `${form.totalPrice} tk` : ""}
          readOnly
          className="p-3 w-full border border-gray-700 rounded bg-gray-700 text-white"
        />

        <input
          name="location"
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          className="p-3 w-full border border-gray-700 rounded bg-gray-900 text-white"
        />

        <input
          name="storeName"
          type="text"
          placeholder="Store Name"
          value={form.storeName}
          onChange={handleChange}
          className="p-3 w-full border border-gray-700 rounded bg-gray-900 text-white"
        />

        <input
          name="phone"
          type="text"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="p-3 w-full border border-gray-700 rounded bg-gray-900 text-white"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {loading ? "Saving..." : "Save Data"}
        </button>

        {message && <p className="text-center text-green-400">{message}</p>}
      </form>
    </div>
  );
}
