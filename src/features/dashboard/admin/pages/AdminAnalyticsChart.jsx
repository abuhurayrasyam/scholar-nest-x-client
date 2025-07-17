import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../components/Loading";
import useDocumentTitle from "../../../../hooks/useDocumentTitle";

const COLORS = ["#F4D58D", "#8E9AAF", "#4C7ED6", "#FF8042", "#A28BE7", "#E86157"];

const AdminAnalyticsChart = () => {
  useDocumentTitle("ScholarNestX | Admin Analytics Chart");
  const axiosSecure = useAxiosSecure();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [userRes, scholarshipRes, appRes, paymentRes] = await Promise.all([
          axiosSecure.get("/analytics/users"),
          axiosSecure.get("/analytics/scholarships/extended"),
          axiosSecure.get("/analytics/applications/extended"),
          axiosSecure.get("/analytics/payments"),
        ]);

        setData({
          ...userRes.data,
          ...scholarshipRes.data,
          ...appRes.data,
          totalPayments: paymentRes.data.totalAmount,
        });
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchAnalytics();

    window.scrollTo(0, 0);
  }, [axiosSecure]);

  if (loading) return <Loading />;

  const userRoleData = [
    { name: "Users", value: data?.users },
    { name: "Moderators", value: data?.moderators },
    { name: "Admins", value: data?.admins },
  ];

  const scholarshipCategoryData = [
    { name: "Full Funded", count: data?.fullFunded },
    { name: "Partial Funded", count: data?.partialFunded },
    { name: "Self Funded", count: data?.selfFunded },
  ];

  const applicationStatusData = [
    { name: "Approved", count: data?.approved },
    { name: "Rejected", count: data?.rejected },
    { name: "Cancelled", count: data?.cancelled },
    { name: "Pending", count: data?.pending },
  ];

  const paymentData = [
    { name: "Total Payments Received", count: data?.totalPayments },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-primary text-center mb-8">Admin Dashboard Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-center mb-4">User Role Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userRoleData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {userRoleData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-center mb-4">Scholarship Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={scholarshipCategoryData}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#4C7ED6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-center mb-4">Application Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={applicationStatusData}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8E9AAF" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-center mb-4">Total Payments</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={paymentData}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#F4D58D" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalyticsChart;
