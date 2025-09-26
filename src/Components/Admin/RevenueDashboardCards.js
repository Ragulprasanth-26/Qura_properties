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

const RevenueDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = Cookies.get("token");

  const fetchData = async () => {
    try {
      const response = await fetch(
        "http://localhost/qura_properties/reports/revenue.php",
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
      console.error("Error fetching revenue data:", err);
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
      <h2 className="text-center mb-4">Revenue Dashboard</h2>
      <Row>
        {/* Revenue by Plan - Pie Chart */}
        <Col xs={12} md={6} className="mb-4">
          <Card className="shadow-sm" style={{ height: "100%" }}>
            <CardBody>
              <CardTitle tag="h5">Revenue by Plan</CardTitle>
              {data.revenue_by_plan && data.revenue_by_plan.labels.length > 0 ? (
                <Pie
                  data={{
                    ...data.revenue_by_plan,
                    datasets: fixDatasets(data.revenue_by_plan.datasets, "pie"),
                  }}
                  options={{
                    responsive: true,
                    plugins: { legend: { position: "bottom" } },
                  }}
                  height={200}
                />
              ) : (
                <div className="text-center py-5 text-muted">No data</div>
              )}
            </CardBody>
          </Card>
        </Col>

        {/* Revenue Over Time - Bar Chart */}
        <Col xs={12} md={6} className="mb-4">
          <Card className="shadow-sm" style={{ height: "100%" }}>
            <CardBody>
              <CardTitle tag="h5">Revenue Over Time</CardTitle>
              {data.revenue_over_time && data.revenue_over_time.labels.length > 0 ? (
                <Bar
                  data={{
                    ...data.revenue_over_time,
                    datasets: fixDatasets(data.revenue_over_time.datasets, "bar"),
                  }}
                  options={{
                    responsive: true,
                    plugins: { legend: { display: false } },
                    scales: { y: { beginAtZero: true } },
                  }}
                  height={200}
                />
              ) : (
                <div className="text-center py-5 text-muted">No data</div>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RevenueDashboard;
