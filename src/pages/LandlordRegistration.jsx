import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LandlordRegistration() {
  const navigate = useNavigate();
  const [landlord, setLandlord] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: ''
  });

  const [property, setProperty] = useState({
    title: '',
    location: '',
    price: '',
    roomType: '',
    availableRooms: '',
    description: ''
  });

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  function handleLandlordChange(e) {
    const { name, value } = e.target;

    setLandlord({
      ...landlord,
      [name]: value
    });
  }

  function handlePropertyChange(e) {
    const { name, value } = e.target;

    setProperty({
      ...property,
      [name]: value
    });
  }

  function handleImageChange(e) {
  const selectedImages = Array.from(e.target.files);

  const validImages = selectedImages.filter((file) =>
    ['image/jpeg', 'image/png', 'image/webp'].includes(file.type)
  );

  if (validImages.length !== selectedImages.length) {
    alert('Only JPG, PNG and WebP images are allowed.');
  }

  const combinedImages = [...images, ...validImages];

  if (combinedImages.length > 5) {
    alert('You can upload a maximum of 5 photographs.');
    e.target.value = '';
    return;
  }

  if (validImages.some((file) => file.size > 5 * 1024 * 1024)) {
    alert('Each photograph must be 5MB or smaller.');
    e.target.value = '';
    return;
  }

  setImages(combinedImages);

  const newPreviews = validImages.map((file) =>
    URL.createObjectURL(file)
  );

  setPreviews((previousPreviews) => [
    ...previousPreviews,
    ...newPreviews
  ]);

  e.target.value = '';
}
  function removeImage(index) {
    URL.revokeObjectURL(previews[index]);

    setImages((previousImages) =>
        previousImages.filter((_, i) => i !== index)
    );

    setPreviews((previousPreviews) =>
        previousPreviews.filter((_, i) => i !== index)
    );
    }
function handleSubmit(e) {
  e.preventDefault();

  if (images.length === 0) {
    alert('Please upload at least one property photograph.');
    return;
  }

  const submission = {
    id: Date.now(),

    landlord: {
      fullName: landlord.fullName,
      email: landlord.email,
      phone: landlord.phone
    },

    property: {
      ...property,
      price: Number(property.price),
      availableRooms: Number(property.availableRooms)
    },

    imageNames: images.map((image) => image.name),

    landlordStatus: 'Pending Verification',
    propertyStatus: 'Pending Verification',

    submittedAt: new Date().toISOString()
  };

  const existingSubmissions = JSON.parse(
    localStorage.getItem('landlordSubmissions') || '[]'
  );

  existingSubmissions.push(submission);

  localStorage.setItem(
    'landlordSubmissions',
    JSON.stringify(existingSubmissions)
  );

  alert('Registration submitted successfully! Await admin verification.');

  navigate('/');
}
  return (
    <div className="registration-page">
      <h1>Become a House Hunt Landlord</h1>

      <p>
        Register your account and submit your first property
        for verification.
      </p>

      <form onSubmit={handleSubmit}>
        <h2>Landlord Details</h2>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={landlord.fullName}
          onChange={handleLandlordChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={landlord.email}
          onChange={handleLandlordChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={landlord.phone}
          onChange={handleLandlordChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Create Password"
          value={landlord.password}
          onChange={handleLandlordChange}
          required
        />

        <h2>First Property Details</h2>

        <input
          type="text"
          name="title"
          placeholder="Property Title"
          value={property.title}
          onChange={handlePropertyChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Property Location"
          value={property.location}
          onChange={handlePropertyChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Monthly Rent (KSh)"
          value={property.price}
          onChange={handlePropertyChange}
          required
        />

        <select
          name="roomType"
          value={property.roomType}
          onChange={handlePropertyChange}
          required
        >
          <option value="">Select Room Type</option>
          <option value="Bedsitter">Bedsitter</option>
          <option value="Single Room">Single Room</option>
          <option value="One Bedroom">One Bedroom</option>
          <option value="Two Bedroom">Two Bedroom</option>
          <option value="Shared Room">Shared Room</option>
        </select>

        <input
          type="number"
          name="availableRooms"
          placeholder="Number of Available Rooms"
          value={property.availableRooms}
          onChange={handlePropertyChange}
          min="1"
          required
        />

        <textarea
          name="description"
          placeholder="Describe your property..."
          value={property.description}
          onChange={handlePropertyChange}
          required
        />

        <h2>Property Photographs</h2>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleImageChange}
        />

        <div className="image-previews">
            {previews.map((preview, index) => (
                <div className="image-preview-item" key={index}>
                <img
                    src={preview}
                    alt={`Property preview ${index + 1}`}
                />

                <button
                    type="button"
                    className="remove-image-btn"
                    onClick={() => removeImage(index)}
                >
                    ×
                </button>
                </div>
            ))}
        </div>

        <p>{images.length} photograph(s) selected.</p>

        <button type="submit">
          Submit for Verification
        </button>
      </form>
    </div>
  );
}

export default LandlordRegistration;