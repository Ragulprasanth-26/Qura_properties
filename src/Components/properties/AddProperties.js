import React, { useState, useCallback } from "react";
import { req } from "../../Helpers/api";
import { toast } from "react-toastify";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import loginImg from "../../Assets/images/loginpageImg1.jpg";

const PropertyForm = () => {
  const [categoryId, setCategoryId] = useState("");
  const [typeId, setTypeId] = useState("");
  const [data, setData] = useState({});
  const [disable, setDisable] = useState(false);

  const logic1 = [1, 5, 6, 7]; // home, apartment, villa
  const logic2 = [2, 3, 4]; // land, plot, commercial building

  // Google Maps setup
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "YOUR_GOOGLE_MAPS_API_KEY",
  });

  const mapContainerStyle = { width: "100%", height: "300px", borderRadius: "10px" };
  const defaultCenter = { lat: 37.7749, lng: -122.4194 };
  const [markerPosition, setMarkerPosition] = useState(defaultCenter);

  const onMapClick = useCallback((event) => {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();
    setMarkerPosition({ lat, lng });
    setData((prev) => ({ ...prev, latitude: lat, longitude: lng }));
  }, []);

  const handleChange = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setData((prev) => ({ ...prev, [name]: files }));
  };

  const handleCategoryChange = (e) => {
    setCategoryId(parseInt(e.target.value));
    setData({});
  };

  const handleTypeChange = (e) => {
    setTypeId(parseInt(e.target.value));
  };

  const handleLatLngChange = (e) => {
    const { name, value } = e.target;
    const numValue = parseFloat(value);
    setData((prev) => ({ ...prev, [name]: numValue }));

    if (name === "latitude") setMarkerPosition((prev) => ({ ...prev, lat: numValue }));
    if (name === "longitude") setMarkerPosition((prev) => ({ ...prev, lng: numValue }));
  };

const submit = async (e) => {
  e.preventDefault();
  console.log(data)
  try {
    setDisable(true);

    // Build FormData
    const formData = new FormData();
    formData.append("category_id", categoryId);
    formData.append("type_id", typeId);

    for (const key in data) {
      if (data[key] instanceof FileList) {
        // Handle multiple files (gallery)
        for (let i = 0; i < data[key].length; i++) {
          formData.append(`${key}[]`, data[key][i]);
        }
      } else if (key === "amenities" && data[key]) {
        // Convert comma-separated string to JSON array
        const amenitiesArray = data[key].split(',').map(a => a.trim());
        formData.append("amenities", JSON.stringify(amenitiesArray));
      } else {
        formData.append(key, data[key]);
      }
    }

    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    const res = await req("post", "/properties/add.php", formData);

    if (res?.data?.success) {
      toast.success("Property added successfully!");
      e.target.reset();
      setData({});
      setCategoryId("");
      setTypeId("");
      setMarkerPosition(defaultCenter);
    } else {
      toast.error(res?.data?.msg || "Failed to add property");
    }
    setDisable(false);
  } catch (err) {
    console.error(err);
    toast.error("Something went wrong!");
    setDisable(false);
  }
};

  

  return (
    <section className="recent-properties">
      <div className="title-wrapper">
        <h6 className="mb-3 text-center">Complete the form to showcase your property.</h6>
        <h2 className="text-center fw-bold">ADD YOUR PROPERTY</h2>
        <h3 className="bg-title">Properties</h3>
      </div>
      <div
        style={{

          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "'Nunito', sans-serif",
          padding: "2rem",
        }}
      >
        <div
          style={{
            background: "#07c196",
            backdropFilter: "blur(10px)",
            borderRadius: "15px",
            padding: "2rem",
            width: "100%",
            maxWidth: "1200px",
            maxHeight: "90vh",
            overflowY: "auto",
            color: "white",
          }}
        >
          <h2 className="text-center mb-4">Add Property</h2>
          <form onSubmit={submit}>
            <div className="row g-4">
              {/* Section 1 - General Info */}
              <div className="col-12 col-md-4">
                <h5 className="mb-3">General Info</h5>
                <div className="mb-3">
                  <label className="fw-bold">Category</label>
                  <select
                    className="form-select bg-transparent text-dark border-light"
                    value={categoryId}
                    onChange={handleCategoryChange}
                  >
                    <option value="">Select Category</option>
                    <option value="1">Home</option>
                    <option value="2">Land</option>
                    <option value="3">Plot</option>
                    <option value="4">Commercial Buildings</option>
                    <option value="5">Apartment</option>
                    <option value="6">Individual Home</option>
                    <option value="7">Villa</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="fw-bold">Type</label>
                  <select
                    className="form-select bg-transparent text-dark border-light"
                    value={typeId}
                    onChange={handleTypeChange}
                  >
                    <option value="">Select Type</option>
                    <option value="1">Sales</option>
                    <option value="2">Rent</option>
                    <option value="3">Lease</option>
                  </select>
                </div>

                <div className="mb-2">
                  <label className="fw-bold">Property Name</label>
                  <input
                    type="text"
                    name="property_name"
                    onChange={handleChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>

                <div className="mb-2">
                  <label className="fw-bold">Property Address</label>
                  <input
                    type="text"
                    name="property_address"
                    onChange={handleChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>

                <div className="mb-2">
                  <label className="fw-bold">Description</label>
                  <textarea
                    name="description"
                    onChange={handleChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>

                <div className="mb-2">
                  <label className="fw-bold">Square-Feet</label>
                  <input
                    type="number"
                    name="sqft"
                    onChange={handleChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>
              </div>

              {/* Section 2 - Media Uploads */}
              <div className="col-12 col-md-4">
                <h5 className="mb-3">Media Uploads</h5>
                <div className="mb-3">
                  <label className="fw-bold">Property Thumbnail</label>
                  <input
                    type="file"
                    name="property_thumbnail"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>
                <div className="mb-3">
                  <label className="fw-bold">Gallery Images</label>
                  <input
                    type="file"
                    name="gallery_img"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>
                <div className="mb-3">
                  <label className="fw-bold">Property Document</label>
                  <input
                    type="file"
                    name="property_documents"
                    accept=".pdf,.doc,.docx,image/*"
                    onChange={handleFileChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>
                {categoryId && logic2.includes(categoryId) && (
                  <>


                    <div className="mb-2">
                      <label className="fw-bold">Price</label>
                      <input
                        type="number"
                        name="price"
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                  </>
                )}
                {categoryId && logic1.includes(categoryId) && (
                  <>
                    <div className="col mb-2">
                      <label className="fw-bold">Year Built</label>
                      <input
                        type="number"
                        name="year_built"
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                    <div className="col mb-2">
                      <label className="fw-bold">Parking</label>
                      <input
                        type="number"
                        name="parking"
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                    <div className="row">
                      <div className="col mb-2">
                        <label className="fw-bold">Beds</label>
                        <input
                          type="number"
                          name="beds"
                          onChange={handleChange}
                          className="form-control bg-transparent text-white border-light"
                        />
                      </div>
                      <div className="col mb-2">
                        <label className="fw-bold">Baths</label>
                        <input
                          type="number"
                          name="baths"
                          onChange={handleChange}
                          className="form-control bg-transparent text-white border-light"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Section 3 - Extra Fields */}
              <div className="col-12 col-md-4">
                <h5 className="mb-3">Extra Details</h5>
                {categoryId && logic1.includes(categoryId) && (
                  <>


                    <div className="mb-2">
                      <label className="fw-bold">Price</label>
                      <input
                        type="number"
                        name="price"
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                  </>
                )}

                {categoryId && logic2.includes(categoryId) && (
                  <>
                    <div className="mb-2">
                      <label className="fw-bold">Ownership Details</label>
                      <textarea
                        name="ownership_details"
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                    <div className="mb-2">
                      <label className="fw-bold">Amenities (comma separated)</label>
                      <input
                        type="text"
                        name="amenities"
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                    <div className="mb-2">
                      <label className="fw-bold">Acres</label>
                      <input
                        type="number"
                        name="acres"
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                  </>
                )}

                {/* Location Fields */}
                {categoryId && logic1.includes(categoryId) && (
                  <>
                    <div className="row">
                      <div className="col mb-2">
                        <label className="fw-bold">Latitude</label>
                        <input
                          type="number"
                          name="latitude"
                          value={data.latitude || ""}
                          onChange={handleLatLngChange}
                          className="form-control bg-transparent text-white border-light"
                        />
                      </div>
                      <div className="col mb-2">
                        <label className="fw-bold">Longitude</label>
                        <input
                          type="number"
                          name="longitude"
                          value={data.longitude || ""}
                          onChange={handleLatLngChange}
                          className="form-control bg-transparent text-white border-light"
                        />
                      </div>
                    </div>

                    
                  </>
                )}
              </div>
            </div>

            <div className="d-grid mt-3">
              <button className="btn btn-success btn-lg fw-bold" disabled={disable}>
                {disable ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default PropertyForm;