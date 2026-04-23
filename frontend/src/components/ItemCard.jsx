function ItemCard({ item, currentUserId, onEdit, onDelete }) {
  const isOwner = item.student?._id === currentUserId;

  return (
    <article className="item-card">
      <div className="item-card-top">
        <div>
          <span className={`tag ${item.type === "Lost" ? "tag-lost" : "tag-found"}`}>{item.type}</span>
          <h3>{item.itemName}</h3>
        </div>
        <p>{new Date(item.date).toLocaleDateString()}</p>
      </div>

      <p className="item-description">{item.description}</p>

      <div className="item-meta">
        <span><strong>Location:</strong> {item.location}</span>
        <span><strong>Contact:</strong> {item.contactInfo}</span>
        <span><strong>Posted by:</strong> {item.student?.name || "Unknown"}</span>
      </div>

      {isOwner ? (
        <div className="card-actions">
          <button className="ghost-btn" onClick={() => onEdit(item)}>
            Edit
          </button>
          <button className="danger-btn" onClick={() => onDelete(item._id)}>
            Delete
          </button>
        </div>
      ) : null}
    </article>
  );
}

export default ItemCard;

