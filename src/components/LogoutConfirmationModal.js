// src/components/LogoutConfirmationModal.js
import React from "react";

function LogoutConfirmationModal({ isOpen, onClose, onConfirmLogout }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.content}>
        <h3 style={modalStyles.title}>Confirm Logout</h3>
        <p style={modalStyles.message}>
          Are you sure you want to log out? Your session will end.
        </p>
        <div style={modalStyles.buttonContainer}>
          <button onClick={onClose} style={modalStyles.cancelButton}>
            Cancel
          </button>
          <button onClick={onConfirmLogout} style={modalStyles.confirmButton}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000, // Ensure it's on top of other content
  },
  content: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
    textAlign: "center",
    maxWidth: "400px",
    width: "90%",
  },
  title: {
    marginBottom: "15px",
    color: "#333",
    fontSize: "1.5em",
  },
  message: {
    fontSize: "1.1em",
    color: "#666",
    marginBottom: "25px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "15px", // Space between buttons
  },
  cancelButton: {
    padding: "10px 20px",
    fontSize: "1em",
    color: "#007bff", // Blue for cancel
    backgroundColor: "#fff",
    border: "1px solid #007bff",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s ease, color 0.3s ease",
  },
  confirmButton: {
    padding: "10px 20px",
    fontSize: "1em",
    color: "#fff",
    backgroundColor: "#dc3545", // Red for logout
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
};

export default LogoutConfirmationModal;
