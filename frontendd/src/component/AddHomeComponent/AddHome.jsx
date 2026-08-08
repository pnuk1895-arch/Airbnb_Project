import React from "react";
import './AddHome.css';
import axios from "axios";

// ---------- React component (static / pre-filled) ----------
function AddHome() {

  // submit form data
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target)

    const formObject = Object.fromEntries(formData.entries());

    console.log(formObject);

    const accurateData = {
      title: formObject.title,
      location: formObject.location,
      price: formObject.price,
      guests: formObject.guests,
      bedrooms: formObject.bedrooms,
      beds: formObject.beds,
      baths: formObject.baths,
      description: formObject.description,
      amenities: {
        wifi: formObject.wifi || "off" ,
        kitchen: formObject.kitchen || "off",
        washer: formObject.washer || "off",
        dryer: formObject.dryer || "off",
        ac: formObject.ac || "off",
        heating: formObject.heating || "off",
        workspace: formObject.workspace || "off",
        tv: formObject.tv || "off",
      },
      hostName: formObject.hostName,
    }
    console.log(accurateData)

    const res = axios.post(`${import.meta.env.VITE_BACKEND_URL}/AddHome`,
      accurateData,
      {
        withCredentials:true
      }
    )
    const data= res.data
    console.log(data)
  };

  // amenity list for checkboxes
  const amenityList = [
    { key: 'wifi', label: 'Wi-Fi' },
    { key: 'kitchen', label: 'Kitchen' },
    { key: 'washer', label: 'Washer' },
    { key: 'dryer', label: 'Dryer' },
    { key: 'ac', label: 'Air conditioning' },
    { key: 'heating', label: 'Heating' },
    { key: 'workspace', label: 'Workspace' },
    { key: 'tv', label: 'TV' },
  ];

  return (
    <div className="FromWrap">
      <form className="form-container" onSubmit={handleSubmit}>

        {/* ---------- header ---------- */}
        <div className="form-header">
          <h1>
            List your property
          </h1>
        </div>
        {/* form-header  */}

        {/* ---------- form grid ---------- */}
        <div className="form-grid">

          {/* Title */}
          <div className="form-group full-width">
            <label>
              Property title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Catchy title..."
            />

            <span className="hint">
              Make it descriptive and inviting.
            </span>
          </div>
          {/* Title */}

          {/* Location */}
          <div className="form-group">
            <label>
              Location
            </label>

            <input
              type="text"
              name="location"
              placeholder="City, neighborhood"
            />
          </div>
          {/* location*/}

          {/* Price */}
          <div className="form-group">
            <label>
              Price per night ($)
            </label>

            <input
              type="number"
              name="price"
              min={1}
            />
          </div>

          {/* Host Name */}
          <div className="form-group">
            <label>
              Host name
            </label>

            <input
              type="text"
              name="hostName"
              placeholder="Your name or host team"
            />
          </div>
          {/* Host name */}

          {/* Guests, Bedrooms, Beds, Baths */}
          <div className="full-width">
            <div className="inline-group">

              <div className="form-group">
                <label>
                  Guests
                </label>

                <input
                  type="number"
                  name="guests"
                  min={1}
                />
              </div>

              <div className="form-group">
                <label>
                  Bedrooms
                </label>

                <input
                  type="number"
                  name="bedrooms"
                  min={0}
                />
              </div>

              <div className="form-group">
                <label>
                  Beds
                </label>

                <input
                  type="number"
                  name="beds"
                  min={0}
                />
              </div>

              <div className="form-group">
                <label>
                  Baths
                </label>

                <input
                  type="number"
                  name="baths"
                  min={0}
                  step={0.5}
                />
              </div>
            </div>
          </div>
          {/* Guests, Bedrooms, Beds, Baths */}

          {/* Description */}
          <div className="form-group full-width">
            <label>
              Description
            </label>

            <textarea
              name="description"
              rows={3}
              placeholder="Describe your space..."
            ></textarea>
          </div>
          {/* Description */}

          {/* Amenities */}
          <div className="form-group full-width">
            <label>
              Amenities
            </label>

            <div className="amenities-check">
              {amenityList.map(({ key, label }) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    name={key}
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
          {/* Amenities */}

          {/* Image Upload */}
          <div className="form-group full-width">
            <label>
              Photos
            </label>

            <div className="image-upload-area">
              <div className="upload-box">
                Upload photos
              </div>

              <div className="image-thumbnails">
                <div className="image-thumb">
                  <img
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=80&h=80&fit=crop&crop=center"
                    alt="thumb1"
                  />
                </div>

                <div className="image-thumb">
                  <img
                    src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=80&h=80&fit=crop&crop=center"
                    alt="thumb2"
                  />
                </div>

                <div className="image-thumb">
                  <img
                    src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=80&h=80&fit=crop&crop=center"
                    alt="thumb3"
                  />
                </div>

                <div
                  className="image-thumb"
                  style={{
                    background: "#f0f0f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                    color: "#999",
                  }}
                >
                  +4
                </div>
              </div>

            </div>

            <span className="hint">
              Upload at least 5 photos. Drag to reorder.
            </span>
          </div>
          {/* Image Upload */}
        </div>
        {/* form-grid  */}
        <div className="form-actions">
          <button type="button" className="btn btn-outline">
            {" "}Back
          </button>

          <button type="submit" className="btn btn-primary">
            {" "}Save & preview
          </button>
        </div>
        {/* form action close */}
      </form>
    </div>
  )
}

export default AddHome