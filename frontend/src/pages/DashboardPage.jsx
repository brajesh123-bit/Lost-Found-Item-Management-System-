import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import ItemCard from "../components/ItemCard";
import ItemForm, { initialForm } from "../components/ItemForm";

function DashboardPage() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const fetchItems = async (endpoint = "/api/items") => {
    try {
      const response = await api.get(endpoint);
      setItems(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load items.");
    }
  };

  useEffect(() => {
    const validateSession = async () => {
      try {
        const response = await api.get("/api/me");
        setCurrentUser(response.data.user);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        fetchItems();
      } catch (err) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }
    };

    validateSession();
  }, []);

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setFeedback("");

    try {
      if (editingId) {
        await api.put(`/api/items/${editingId}`, formData);
        setFeedback("Item updated successfully.");
      } else {
        await api.post("/api/items", formData);
        setFeedback("Item added successfully.");
      }

      resetForm();
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save item.");
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData({
      itemName: item.itemName,
      description: item.description,
      type: item.type,
      location: item.location,
      date: item.date ? item.date.split("T")[0] : "",
      contactInfo: item.contactInfo
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/items/${id}`);
      setFeedback("Item deleted successfully.");
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete item.");
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    setError("");

    const params = new URLSearchParams();
    if (searchTerm.trim()) {
      params.append("name", searchTerm.trim());
    }
    if (searchCategory.trim()) {
      params.append("category", searchCategory.trim());
    }

    const query = params.toString();
    await fetchItems(query ? `/api/items/search?${query}` : "/api/items");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="page-shell dashboard-shell">
      <header className="dashboard-header">
        <div>
          <span className="pill">Secure Dashboard</span>
          <h1>Lost & Found Dashboard</h1>
          <p>Welcome, {currentUser?.name || "Student"}. Manage campus item reports in one place.</p>
        </div>
        <button className="danger-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <ItemForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        isEditing={Boolean(editingId)}
        onCancel={resetForm}
      />

      <section className="panel search-panel">
        <div className="section-heading">
          <h2>Search Items</h2>
          <p>Find entries by item name or category.</p>
        </div>

        <form className="search-row" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by item name"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <select value={searchCategory} onChange={(event) => setSearchCategory(event.target.value)}>
            <option value="">All categories</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
          <button className="primary-btn" type="submit">
            Search
          </button>
          <button
            className="ghost-btn"
            type="button"
            onClick={() => {
              setSearchTerm("");
              setSearchCategory("");
              fetchItems();
            }}
          >
            Reset
          </button>
        </form>
      </section>

      {feedback ? <p className="success-text">{feedback}</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <section>
        <div className="section-heading">
          <h2>All Reported Items</h2>
          <p>Update or delete your own entries from the list below.</p>
        </div>

        <div className="items-grid">
          {items.length ? (
            items.map((item) => (
              <ItemCard
                key={item._id}
                item={item}
                currentUserId={currentUser?._id || currentUser?.id}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="panel empty-state">
              <p>No items found yet. Add the first report above.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
