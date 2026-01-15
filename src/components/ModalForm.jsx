import { useState, useEffect } from "react";

export default function ModalForm({ isOpen, onClose, mode, onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    job: "",
    rate: "",
    status: false,
  });

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        name: "",
        email: "",
        job: "",
        rate: "",
        status: false,
      });
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      rate: parseFloat(formData.rate),
    });
  };

  return (
    <dialog className="modal" open={isOpen}>
      <div className="modal-box">
        <h3 className="font-bold text-lg">
          {mode === "edit" ? "Edit Client" : "Client Details"}
        </h3>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="input input-bordered w-full"
            value={formData.name}
            onChange={handleChange}
            required
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="input input-bordered w-full"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* Job */}
          <input
            type="text"
            name="job"
            placeholder="Job"
            className="input input-bordered w-full"
            value={formData.job}
            onChange={handleChange}
            required
          />

          {/* Rate */}
          <input
            type="number"
            step="0.01"
            name="rate"
            placeholder="Rate"
            className="input input-bordered w-full"
            value={formData.rate}
            onChange={handleChange}
            required
          />

          {/* Status */}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="status"
              className="checkbox"
              checked={formData.status}
              onChange={handleChange}
            />
            Active
          </label>

          <div className="modal-action">
            <button type="button" className="btn" onClick={onClose}>
              Close
            </button>

            <button type="submit" className="btn btn-success">
              {mode === "edit" ? "Save Changes" : "Add Client"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
