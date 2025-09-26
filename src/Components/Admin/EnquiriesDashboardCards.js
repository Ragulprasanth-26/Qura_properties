import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, CardBody, CardTitle } from "reactstrap";
import Cookies from "js-cookie";
import { Bar, Pie } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

const EnquiriesDashboardCards = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = Cookies.get("token");

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "http://localhost/qura_properties/reports/enquiries.php",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const res = await response.json();

      // 🔹 Artificial delay so "Loading..." shows for a moment
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (res.status === "success") setData(res.data);
    } catch (err) {
      console.error("Error fetching enquiries:", err);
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
    }));

  return (
    <Container className="py-4">
      <h2 className="text-center mb-4">Enquiries Dashboard</h2>
      <Row>
        {/* Enquiries per Property */}
        <Col xs={12} md={6} lg={4} className="mb-4">
          <Card className="h-100 shadow-sm">
            <CardBody className="d-flex flex-column">
              <CardTitle tag="h5">Enquiries per Property</CardTitle>
              {loading ? (
                <div className="text-center py-5 text-muted">Loading...</div>
              ) : data?.enquiries_per_property ? (
                <Pie
                  data={{
                    ...data.enquiries_per_property,
                    datasets: fixDatasets(
                      data.enquiries_per_property.datasets,
                      "pie"
                    ),
                  }}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: { position: "bottom" },
                      datalabels: {
                        color: "#fff",
                        formatter: (value, context) => {
                          const dataArr =
                            context.chart.data.datasets[0].data;
                          const sum = dataArr.reduce((a, b) => a + b, 0);
                          return ((value / sum) * 100).toFixed(1) + "%";
                        },
                      },
                    },
                  }}
                  plugins={[ChartDataLabels]}
                  height={200}
                />
              ) : (
                <div className="text-center py-5 text-muted">No data available</div>
              )}
            </CardBody>
          </Card>
        </Col>

        {/* Enquiries per Day */}
        <Col xs={12} md={6} lg={4} className="mb-4">
          <Card className="h-100 shadow-sm">
            <CardBody className="d-flex flex-column">
              <CardTitle tag="h5">Enquiries per Day (Last 30 days)</CardTitle>
              {loading ? (
                <div className="text-center py-5 text-muted">Loading...</div>
              ) : data?.enquiries_per_day ? (
                <Bar
                  data={{
                    ...data.enquiries_per_day,
                    datasets: fixDatasets(
                      data.enquiries_per_day.datasets,
                      "bar"
                    ),
                  }}
                  options={{
                    responsive: true,
                    plugins: { legend: { display: true } },
                    scales: { y: { beginAtZero: true } },
                  }}
                  height={200}
                />
              ) : (
                <div className="text-center py-5 text-muted">No data available</div>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default EnquiriesDashboardCards;
