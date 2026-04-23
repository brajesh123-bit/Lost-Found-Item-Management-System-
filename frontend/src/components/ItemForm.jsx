const initialForm = {
  itemName: "",
  description: "",
  type: "Lost",
  location: "",
  date: "",
  contactInfo: ""
};

function ItemForm({ formData, setFormData, onSubmit, isEditing, onCancel }) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className="panel form-grid" onSubmit={onSubmit}>
      <div className="section-heading">
        <h2>{isEditing ? "Update item" : "Add new item"}</h2>
        <p>{isEditing ? "Edit your reported item details." : "Share details so others can help."}</p>
      </div>

      <label>
        <span>Item Name</span>
        <input
          type="text"
          name="itemName"
          value={formData.itemName}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        <span>Description</span>
        <textarea
          name="description"
          rows="3"
          value={formData.description}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        <span>Type</span>
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>
      </label>

      <label>
        <span>Location</span>
        <input type="text" name="location" value={formData.location} onChange={handleChange} required />
      </label>

      <label>
        <span>Date</span>
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />
      </label>

      <label>
        <span>Contact Info</span>
        <input
          type="text"
          name="contactInfo"
          value={formData.contactInfo}
          onChange={handleChange}
          required
        />
      </label>

      <div className="form-actions">
        <button className="primary-btn" type="submit">
          {isEditing ? "Update Item" : "Add Item"}
        </button>

        {isEditing ? (
          <button
            className="ghost-btn"
            type="button"
            onClick={() => {
              setFormData(initialForm);
              onCancel();
            }}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

export { initialForm };
export default ItemForm;

