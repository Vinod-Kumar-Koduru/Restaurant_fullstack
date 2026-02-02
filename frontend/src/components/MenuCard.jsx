import React from "react";

const MenuCard = ({ item, onToggle }) => {
  return (
    <div className="card">
      {item.imageUrl ? (
        <img
          src={item.imageUrl}
          alt={item.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              "https://via.placeholder.com/400x300?text=No+Image";
          }}
          style={{
            width: "100%",
            height: "200px",
            objectFit: "cover",
            borderRadius: "4px",
            marginBottom: "12px",
          }}
        />
      ) : (
        <img
          src="https://via.placeholder.com/400x300?text=No+Image"
          alt="no image"
          style={{
            width: "100%",
            height: "200px",
            objectFit: "cover",
            borderRadius: "4px",
            marginBottom: "12px",
          }}
        />
      )}
      <h3>{item.name}</h3>
      <p>{item.category}</p>
      <p>₹{item.price}</p>

      <button onClick={() => onToggle(item._id)}>
        {item.isAvailable ? "Available" : "Unavailable"}
      </button>
    </div>
  );
};

export default MenuCard;
