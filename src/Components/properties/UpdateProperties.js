import React, { useState, useCallback, useEffect } from "react";
import { req } from "../../Helpers/api";
import { toast } from "react-toastify";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { useParams ,useNavigate } from "react-router-dom";

const UpdatePropertyForm = () => {
  const { property_id } = useParams(); // property_id from URL (/properties/update/:id)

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
  const navigate = useNavigate()
  // Fetch property details
  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await req("get", `/properties/view.php?property_id=${property_id}`);
        if (res?.data?.success) {
          const property = res.data.property;
          setCategoryId(parseInt(property.category_id));
          setTypeId(parseInt(property.type_id));
          setData(property);

          if (property.latitude && property.longitude) {
            setMarkerPosition({ lat: parseFloat(property.latitude), lng: parseFloat(property.longitude) });
          }
        } else {
          toast.error(res?.data?.msg || "Failed to fetch property");
        }
      } catch (err) {
        console.error(err);
        toast.error("Error fetching property");
      }
    };

    fetchProperty();
  }, [property_id]);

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
    try {
      setDisable(true);

      const formData = new FormData();
      formData.append("id", property_id);
      formData.append("category_id", categoryId);
      formData.append("type_id", typeId);

      for (const key in data) {
        if (data[key] instanceof FileList) {
          for (let i = 0; i < data[key].length; i++) {
            formData.append(`${key}[]`, data[key][i]);
          }
        } else {
          formData.append(key, data[key]);
        }
      }

      const res = await req("post", "/properties/update.php", formData);

      if (res?.data?.success) {
        toast.success("Property updated successfully!");
        navigate(-1)
      } else {
        toast.error(res?.data?.msg || "Failed to update property");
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
        <h6 className="mb-3 text-center">Update your property details below.</h6>
        <h2 className="text-center fw-bold">UPDATE PROPERTY</h2>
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
            borderRadius: "15px",
            padding: "2rem",
            width: "100%",
            maxWidth: "1200px",
            maxHeight: "90vh",
            overflowY: "auto",
            color: "white",
          }}
        >
          <h2 className="text-center mb-4">Update Property</h2>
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
                    value={data.property_name || ""}
                    onChange={handleChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>

                <div className="mb-2">
                  <label className="fw-bold">Property Address</label>
                  <input
                    type="text"
                    name="property_address"
                    value={data.property_address || ""}
                    onChange={handleChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>

                <div className="mb-2">
                  <label className="fw-bold">Description</label>
                  <textarea
                    name="description"
                    value={data.description || ""}
                    onChange={handleChange}
                    className="form-control bg-transparent text-white border-light"
                  />
                </div>

                <div className="mb-2">
                  <label className="fw-bold">Square-Feet</label>
                  <input
                    type="number"
                    name="sqft"
                    value={data.sqft || ""}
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
                  <div className="mb-2">
                    <label className="fw-bold">Price</label>
                    <input
                      type="number"
                      name="price"
                      value={data.price || ""}
                      onChange={handleChange}
                      className="form-control bg-transparent text-white border-light"
                    />
                  </div>
                )}
                {categoryId && logic1.includes(categoryId) && (
                  <>
                    <div className="col mb-2">
                      <label className="fw-bold">Year Built</label>
                      <input
                        type="number"
                        name="year_built"
                        value={data.year_built || ""}
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                    <div className="col mb-2">
                      <label className="fw-bold">Parking</label>
                      <input
                        type="number"
                        name="parking"
                        value={data.parking || ""}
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
                          value={data.beds || ""}
                          onChange={handleChange}
                          className="form-control bg-transparent text-white border-light"
                        />
                      </div>
                      <div className="col mb-2">
                        <label className="fw-bold">Baths</label>
                        <input
                          type="number"
                          name="baths"
                          value={data.baths || ""}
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
                  <div className="mb-2">
                    <label className="fw-bold">Price</label>
                    <input
                      type="number"
                      name="price"
                      value={data.price || ""}
                      onChange={handleChange}
                      className="form-control bg-transparent text-white border-light"
                    />
                  </div>
                )}

                {categoryId && logic2.includes(categoryId) && (
                  <>
                    <div className="mb-2">
                      <label className="fw-bold">Ownership Details</label>
                      <textarea
                        name="ownership_details"
                        value={data.ownership_details || ""}
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                    <div className="mb-2">
                      <label className="fw-bold">Amenities (comma separated)</label>
                      <input
                        type="text"
                        name="amenities"
                        value={data.amenities || ""}
                        onChange={handleChange}
                        className="form-control bg-transparent text-white border-light"
                      />
                    </div>
                    <div className="mb-2">
                      <label className="fw-bold">Acres</label>
                      <input
                        type="number"
                        name="acres"
                        value={data.acres || ""}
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

                    <div className="mb-2">
                      <label className="fw-bold">Select Location on Map</label>
                      {isLoaded ? (
                        <GoogleMap
                          mapContainerStyle={mapContainerStyle}
                          center={markerPosition}
                          zoom={12}
                          onClick={onMapClick}
                        >
                          <Marker position={markerPosition} />
                        </GoogleMap>
                      ) : (
                        <p>Loading Map...</p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="d-grid mt-3">
              <button className="btn btn-success btn-lg fw-bold" disabled={disable}>
                {disable ? "Updating..." : "Update"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default UpdatePropertyForm;
