import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Button,
  Col,
  Row,
  Input,
  Table,
} from "reactstrap";
import { req } from "../../Helpers/api"; // axios wrapper
import { Link } from "react-router-dom";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ search: "" });
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const debounceRef = useRef(null);

  const fetchUsers = async (pageNumber = 1) => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (filters.search) query.append("q", filters.search);
      query.append("page", pageNumber);
      query.append("limit", limit);

      const res = await req("get", `/users/search_user.php?${query.toString()}`);

      // 🔹 Artificial delay of 500ms
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (res?.data?.success) {
        setUsers(res.data.users);
        setPage(res.data.page);
        setTotalPages(res.data.total_pages);
      }
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(page);
  }, []);

  // Automatic search on typing with debounce
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      fetchUsers(1); // reset to first page
    }, 300);
  }, [filters.search]);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section className="who">
      <section className="user-list py-4">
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
                placeholder="Search by name or email"
                value={filters.search}
                onChange={handleChange}
              />
            </Col>
          </Row>

          {/* Table */}
          <Row>
            <Col>
              <Table bordered hover responsive className="text-center">
                <thead className="table-light">
                  <tr>
                    <th>S.No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Created At</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    // Show "Loading..." rows with artificial delay
                    [...Array(limit)].map((_, idx) => (
                      <tr key={idx}>
                        <td colSpan="7" className="text-center text-muted">
                          Loading...
                        </td>
                      </tr>
                    ))
                  ) : users.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((user, index) => (
                      <tr key={user.user_id}>
                        <td>{(page - 1) * limit + index + 1}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        <td>
                          <span
                            className={`badge ${
                              user.role === "admin"
                                ? "bg-danger"
                                : "bg-secondary"
                            }`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td>
                          {new Date(user.created_at).toLocaleDateString("en-GB")}
                        </td>
                        <td>
                          <Link to={`/users/${user.user_id}`}>
                            <Button size="sm" color="info">
                              View
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>

              {/* Pagination */}
              <div className="d-flex justify-content-center mt-4">
                <Button
                  disabled={page === 1}
                  onClick={() => fetchUsers(page - 1)}
                  className="me-2"
                >
                  Prev
                </Button>

                {[...Array(totalPages)].map((_, idx) => (
                  <Button
                    key={idx + 1}
                    color={page === idx + 1 ? "primary" : "secondary"}
                    onClick={() => fetchUsers(idx + 1)}
                    className="mx-1"
                  >
                    {idx + 1}
                  </Button>
                ))}

                <Button
                  disabled={page === totalPages}
                  onClick={() => fetchUsers(page + 1)}
                  className="ms-2"
                >
                  Next
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </section>
  );
};

export default UserList;
