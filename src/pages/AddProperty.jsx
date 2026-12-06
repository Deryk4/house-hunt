import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProperties } from '../data/properties';

function AddProperty() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    roomType: '',
    availableRooms: '',
    description: '',
    landlordName: '',
    landlordPhone: '',
    image: ''
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const properties = getProperties();

    const newProperty = {
      ...formData,
      id: Date.now(),
      price: Number(formData.price),
      availableRooms: Number(formData.availableRooms),
      image: formData.image || '/images/apartment-exterior.webp'
    };

    const updatedProperties = [...properties, newProperty];

    localStorage.setItem(
      'properties',
      JSON.stringify(updatedProperties)
    );

    alert('Property added successfully!');

    navigate('/landlord-dashboard');
  }

  return (
    <div className="add-property-page">

      <h1>Add New Property</h1>

      <p>Provide accommodation details to attract students.</p>

      <form className="add-property-form" onSubmit={handleSubmit}>

        <label>Property Title</label>

        <input
          type="text"
          name="title"
          placeholder="e.g. Modern Bedsitter"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Location</label>

        <input
          type="text"
          name="location"
          placeholder="e.g. Milimani"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <label>Monthly Rent (Ksh)</label>

        <input
          type="number"
          name="price"
          min="1"
          placeholder="e.g. 5000"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <label>Room Type</label>

        <select
          name="roomType"
          value={formData.roomType}
          onChange={handleChange}
          required
        >
          <option value="">Select room type</option>
          <option value="Single Room">Single Room</option>
          <option value="Bedsitter">Bedsitter</option>
          <option value="One Bedroom">One Bedroom</option>
          <option value="Shared">Shared</option>
        </select>

        <label>Available Rooms</label>

        <input
          type="number"
          name="availableRooms"
          min="0"
          placeholder="e.g. 3"
          value={formData.availableRooms}
          onChange={handleChange}
          required
        />

        <label>Property Description</label>

        <textarea
          name="description"
          placeholder="Describe the property and its amenities..."
          value={formData.description}
          onChange={handleChange}
          rows="5"
          required
        />

        <label>Landlord Name</label>

        <input
          type="text"
          name="landlordName"
          placeholder="Enter your name"
          value={formData.landlordName}
          onChange={handleChange}
          required
        />

        <label>Landlord Phone Number</label>

        <input
          type="tel"
          name="landlordPhone"
          placeholder="e.g. 0712345678"
          value={formData.landlordPhone}
          onChange={handleChange}
          required
        />

        <label>Property Image URL (Optional)</label>

        <input
          type="text"
          name="image"
          placeholder="/images/apartment-exterior.webp"
          value={formData.image}
          onChange={handleChange}
        />

        <button type="submit">
          Publish Property
        </button>

      </form>

    </div>
  );
}

export default AddProperty;