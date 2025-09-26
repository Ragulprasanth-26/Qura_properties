import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, CardBody, CardTitle, Spinner } from "reactstrap";
import Cookies from "js-cookie";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js modules
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

const PropertiesDashboardWithCharts = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = Cookies.get("token");

  const fetchData = async () => {
    try {
      const response = await fetch(
        "http://localhost/qura_properties/reports/properties.php",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const res = await response.json();
      if (res.status === "success") setData(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getRandomColors = (count) =>
    Array.from({ length: count }, () =>
      `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(
        Math.random() * 255
      )}, ${Math.floor(Math.random() * 255)}, 0.7)`
    );

  const fixDatasets = (datasets, type = "bar") =>
    datasets.map((ds) => ({
      ...ds,
      backgroundColor: ds.backgroundColor || getRandomColors(ds.data?.length || 1),
      borderColor: type === "bar" ? "rgba(0,0,0,0.3)" : ds.borderColor,
      borderWidth: 1,
      fill: type === "line" ? true : undefined,
    }));

  if (loading)
    return (
      <div className="text-center py-5">
        <Spinner color="primary" />
      </div>
    );

  if (!data) return <div className="text-center py-5 text-muted">No data available</div>;

  return (
    <Container className="py-4">
      <h2 className="text-center mb-4">Properties Dashboard</h2>
      <Row className="g-4">
        {/* Properties by Category */}
        {data.properties_by_category && (
          <Col xs={12} md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <CardBody className="d-flex flex-column">
                <CardTitle tag="h5">Properties by Category</CardTitle>
                <div style={{ flex: 1 }}>
                  <Bar
                    data={{
                      ...data.properties_by_category,
                      datasets: fixDatasets(data.properties_by_category.datasets, "bar"),
                    }}
                    options={{
                      responsive: true,
                      plugins: { legend: { display: false } },
                      scales: { y: { beginAtZero: true } },
                    }}
                    height={200}
                  />
                </div>
              </CardBody>
            </Card>
          </Col>
        )}

        {/* Properties by Type */}
        {data.properties_by_type && (
          <Col xs={12} md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <CardBody className="d-flex flex-column">
                <CardTitle tag="h5">Properties by Type</CardTitle>
                <div style={{ flex: 1 }}>
                  <Pie
                    data={{
                      ...data.properties_by_type,
                      datasets: fixDatasets(data.properties_by_type.datasets, "pie"),
                    }}
                    options={{
                      responsive: true,
                      plugins: { legend: { position: "bottom" } },
                    }}
                    height={200}
                  />
                </div>
              </CardBody>
            </Card>
          </Col>
        )}

        {/* Top Priced Properties */}
        {data.top_priced_properties && (
          <Col xs={12} md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <CardBody className="d-flex flex-column">
                <CardTitle tag="h5">Top Priced Properties</CardTitle>
                <div style={{ flex: 1 }}>
                  <Bar
                    data={{
                      ...data.top_priced_properties,
                      datasets: fixDatasets(data.top_priced_properties.datasets, "bar"),
                    }}
                    options={{
                      indexAxis: "y",
                      responsive: true,
                      plugins: { legend: { display: false } },
                      scales: { x: { beginAtZero: true } },
                    }}
                    height={200}
                  />
                </div>
              </CardBody>
            </Card>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default PropertiesDashboardWithCharts;
