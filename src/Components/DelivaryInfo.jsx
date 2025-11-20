import React from "react";

export default function DeliveryInfo({ formData, setFormData }) {
  return (
    <div style={{ padding: 20, border: "1px solid #ddd", borderRadius: 8, marginBottom: 20 }}>
      <h3>Delivery Information</h3>

      <label>Name:</label>
      <input
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Enter your name"
        style={inputStyle}
      />

      <label>Phone:</label>
      <input
        type="text"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        placeholder="Enter phone number"
        style={inputStyle}
      />

      <label>Address:</label>
      <textarea
        value={formData.address}
        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        placeholder="Full delivery address"
        style={textareaStyle}
      ></textarea>

      <label>Pincode:</label>
      <input
        type="number"
        value={formData.pincode}
        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
        placeholder="Enter pincode"
        style={inputStyle}
      />
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: 10,
  marginBottom: 12,
  borderRadius: 6,
  border: "1px solid #aaa",
};

const textareaStyle = {
  width: "100%",
  padding: 10,
  height: 80,
  marginBottom: 12,
  borderRadius: 6,
  border: "1px solid #aaa",
};
