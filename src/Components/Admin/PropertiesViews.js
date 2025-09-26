import React, { useState, useEffect } from "react";
import { Container, Button, Col, Row, Input, Table } from "reactstrap";
import { req } from "../../Helpers/api"; // axios wrapper
import { Link } from "react-router-dom";

const TopViewedProperties = () => {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({ search: "" });
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProperties = async (pageNumber = 1) => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (filters.search) query.append("q", filters.search);
      query.append("page", pageNumber);
      query.append("limit", limit);

      const res = await req("get", `/views/status.php?${query.toString()}`);

      // Artificial delay for demo effect
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (res?.data?.success) {
        setProperties(res.data.data || []);
        setPage(res.data.page || 1);
        setTotalPages(res.data.total_pages || 1);
      }
    } catch (err) {
      console.error("Error fetching top viewed properties:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch after first paint
  useEffect(() => {
    fetchProperties(page);
  }, []);

  // Refetch on search change
  useEffect(() => {
    fetchProperties(1);
  }, [filters.search]);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section className="top-viewed-properties py-4">
      <Container>
        {/* Search Bar */}
        <Row
          className="justify-content-center mb-4 sticky-top bg-light py-3 shadow-sm"
          style={{ zIndex: 1000 }}
        >
          <Col md={6}>
            <Input
              type="text"
              name="search"
              placeholder="Search by property name"
              value={filters.search}
              onChange={handleChange}
            />
          </Col>
        </Row>

        {/* Table */}
        <Row>
          <Col>
            <Table bordered hover responsive className="text-center mb-0">
              <thead className="table-light">
                <tr>
                  <th>S.No</th>
                  <th>Property Name</th>
                  <th>Total Views</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading
                  ? [...Array(limit)].map((_, idx) => (
                      <tr key={idx}>
                        <td>
                          <div className="skeleton skeleton-text"></div>
                        </td>
                        <td>
                          <div className="skeleton skeleton-text"></div>
                        </td>
                        <td>
                          <div className="skeleton skeleton-text"></div>
                        </td>
                        <td>
                          <div className="skeleton skeleton-button"></div>
                        </td>
                      </tr>
                    ))
                  : properties.length > 0
                  ? properties.map((property, index) => (
                      <tr key={property.property_id}>
                        <td>{(page - 1) * limit + index + 1}</td>
                        <td>{property.property_name}</td>
                        <td>{property.total_views}</td>
                        <td>
                          <Link to={`/property/${property.property_id}`}>
                            <Button size="sm" color="primary">
                              View
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))
                  : (
                      <tr>
                        <td colSpan="4" className="text-center">
                          No properties found.
                        </td>
                      </tr>
                    )}
              </tbody>
            </Table>

            {/* Pagination */}
            <div className="d-flex justify-content-center mt-4">
              <Button
                disabled={page === 1}
                onClick={() => fetchProperties(page - 1)}
                className="me-2"
              >
                Prev
              </Button>

              {[...Array(totalPages)].map((_, idx) => (
                <Button
                  key={idx + 1}
                  color={page === idx + 1 ? "primary" : "secondary"}
                  onClick={() => fetchProperties(idx + 1)}
                  className="mx-1"
                >
                  {idx + 1}
                </Button>
              ))}

              <Button
                disabled={page === totalPages}
                onClick={() => fetchProperties(page + 1)}
                className="ms-2"
              >
                Next
              </Button>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Skeleton CSS */}
      <style>
        {`
          .skeleton {
            display: inline-block;
            height: 1rem;
            background: #e0e0e0;
            border-radius: 4px;
            width: 100%;
            animation: shimmer 1.2s infinite linear;
          }
          .skeleton-button {
            width: 60px;
            height: 28px;
            margin: auto;
          }
          @keyframes shimmer {
            0% { background-position: -200px 0; }
            100% { background-position: 200px 0; }
          }
        `}
      </style>
    </section>
  );
};

export default TopViewedProperties;
