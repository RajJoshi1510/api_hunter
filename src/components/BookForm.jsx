import React, { useEffect, useState } from "react";

function BookForm({ onSubmit, editData, onCancel }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("Available");

  // Safe initialization
  useEffect(() => {
    if (editData) {
      setTitle(String(editData.title || ""));
      setAuthor(String(editData.author || ""));
      setCategory(String(editData.category || ""));
      setPrice(String(editData.price || ""));
      setStatus(String(editData.status || "Available"));
    }
  }, [editData]);

  const handleSubmit = (event) => {
    if (event && typeof event.preventDefault === "function") {
      event.preventDefault();
    }

    // Basic validation
    if (!title.trim()) {
      alert("Title is required");
      return;
    }
    if (!author.trim()) {
      alert("Author is required");
      return;
    }

    // Prepare data
    const bookData = {
      title: title.trim(),
      author: author.trim(),
      category: category.trim(),
      status: status
    };

    // Add price only if it's a valid number
    const priceNum = parseFloat(price);
    if (!isNaN(priceNum) && priceNum >= 0) {
      bookData.price = priceNum;
    }

    // Call onSubmit if it exists
    if (onSubmit && typeof onSubmit === "function") {
      onSubmit(bookData);
    }

    // Clear form if not editing
    if (!editData) {
      setTitle("");
      setAuthor("");
      setCategory("");
      setPrice("");
      setStatus("Available");
    }
  };

  // If there's an issue with props, show fallback
  if (onSubmit === undefined) {
    return (
      <div style={{ padding: "20px", border: "1px solid #ccc" }}>
        <h3>Form Error: onSubmit prop is missing</h3>
        <p>Please check the parent component</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h3 style={{ marginBottom: "20px" }}>
        {editData ? "Edit Book" : "Add New Book"}
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
            Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value || "")}
            placeholder="Enter book title"
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
            Author *
          </label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value || "")}
            placeholder="Enter author name"
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
            Category
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value || "")}
            placeholder="Enter category"
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
            Price
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value || "")}
            placeholder="Enter price"
            min="0"
            step="0.01"
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value || "Available")}
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          >
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            {editData ? "Update Book" : "Add Book"}
          </button>

          {editData && onCancel && (
            <button
              type="button"
              onClick={() => {
                if (onCancel && typeof onCancel === "function") {
                  onCancel();
                }
              }}
              style={{
                padding: "10px 20px",
                backgroundColor: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default BookForm;