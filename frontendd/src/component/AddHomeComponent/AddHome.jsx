import React from "react";
import './AddHome.css'

// ---------- React component (static / pre-filled) ----------
function AddHome() {
    // All fields are pre-filled with data from the property detail page.
    // The form is static: no state updates, but inputs show the values.
    const formData = {
        title: "Modern loft with panoramic view • Downtown",
        location: "New York, NY",
        price: 189,
        guests: 4,
        bedrooms: 2,
        beds: 2,
        baths: 1.5,
        description: "Enjoy breathtaking city views from this stylish loft. Exposed brick, high ceilings, and a fully equipped kitchen. Walk to galleries, cafes, and subway. Perfect for couples or small groups.",
        amenities: {
            wifi: true,
            kitchen: true,
            washer: true,
            dryer: true,
            ac: true,
            heating: true,
            workspace: true,
            tv: true,
        },
        hostName: "Sophie & Alex",
    };

    // static submit handler (no actual submission)
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('📋 Property listing saved! (static demo)');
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
                        <i
                            className="fas fa-home"
                            style={{ marginRight: "10px", color: "#ff385c" }}
                        ></i>
                        List your property
                    </h1>
                </div>

                {/* ---------- form grid ---------- */}
                <div className="form-grid">

                    {/* Title */}
                    <div className="form-group full-width">
                        <label>
                            <i className="fas fa-heading"></i>
                            Property title
                        </label>

                        <input
                            type="text"
                            name="title"
                            defaultValue={formData.title}
                            placeholder="Catchy title..."
                        />

                        <span className="hint">
                            Make it descriptive and inviting.
                        </span>
                    </div>

                    {/* Location */}
                    <div className="form-group">
                        <label>
                            <i className="fas fa-location-dot"></i>
                            Location
                        </label>

                        <input
                            type="text"
                            name="location"
                            defaultValue={formData.location}
                            placeholder="City, neighborhood"
                        />
                    </div>

                    {/* Price */}
                    <div className="form-group">
                        <label>
                            <i className="fas fa-dollar-sign"></i>
                            Price per night ($)
                        </label>

                        <input
                            type="number"
                            name="price"
                            defaultValue={formData.price}
                            min={1}
                        />
                    </div>

                    {/* Host Name */}
                    <div className="form-group">
                        <label>
                            <i className="fas fa-user"></i>
                            Host name
                        </label>

                        <input
                            type="text"
                            name="hostName"
                            defaultValue={formData.hostName}
                            placeholder="Your name or host team"
                        />
                    </div>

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
                                    defaultValue={formData.guests}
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
                                    defaultValue={formData.bedrooms}
                                    min={0}
                                />
                            </div>

                            <div className="form-group">
                                <label>
                                    <i className="fas fa-bed"></i>
                                    Beds
                                </label>

                                <input
                                    type="number"
                                    name="beds"
                                    defaultValue={formData.beds}
                                    min={0}
                                />
                            </div>

                            <div className="form-group">
                                <label>
                                    <i className="fas fa-shower"></i>
                                    Baths
                                </label>

                                <input
                                    type="number"
                                    name="baths"
                                    defaultValue={formData.baths}
                                    min={0}
                                    step={0.5}
                                />
                            </div>
                        </div>
                    </div>

            {/* Description */}
        <div className="form-group full-width">
          <label>
            <i className="fas fa-align-left"></i>
            Description
          </label>

          <textarea
            name="description"
            defaultValue={formData.description}
            rows={3}
            placeholder="Describe your space..."
          ></textarea>
        </div>

        {/* Amenities */}
        <div className="form-group full-width">
          <label>
            <i className="fas fa-wifi"></i>
            Amenities
          </label>

          <div className="amenities-check">
            {amenityList.map(({ key, label }) => (
              <label key={key}>
                <input
                  type="checkbox"
                  name={key}
                  defaultChecked={formData.amenities[key] || false}
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        {/* Image Upload */}
        <div className="form-group full-width">
          <label>
            <i className="fas fa-image"></i>
            Photos
          </label>

          <div className="image-upload-area">

            <div className="upload-box">
              <i className="fas fa-cloud-upload-alt"></i>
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
      </div>
    </form>
  </div>
  )
}

export default AddHome