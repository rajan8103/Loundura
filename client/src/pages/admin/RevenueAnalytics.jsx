import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchRevenue } from "../../redux/slices/adminSlice";

import { FaMoneyBillWave, FaChartLine, FaShoppingCart } from "react-icons/fa";

import "./adminStyles/revenueAnalytics.css";

const RevenueAnalytics = () => {
  const dispatch = useDispatch();

  const { revenue, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchRevenue());
  }, [dispatch]);

  if (loading) {
    return <div className="revenue-loading">Loading Revenue...</div>;
  }

  if (error) {
    return <div className="revenue-error">{error}</div>;
  }

  const cards = [
    {
      title: "Total Revenue",

      value: `₹${revenue.totalRevenue || 0}`,

      icon: <FaMoneyBillWave />,

      className: "green",
    },

    {
      title: "Total Orders",

      value: revenue.totalOrders || 0,

      icon: <FaShoppingCart />,

      className: "blue",
    },

    {
      title: "Average Order",

      value: `₹${revenue.averageOrder || 0}`,

      icon: <FaChartLine />,

      className: "purple",
    },
  ];

  return (
    <section className="revenue-page">
      <div className="revenue-container">
        {/* HEADER */}

        <div className="revenue-header">
          <h1>Revenue Analytics</h1>

          <p>Track your business performance</p>
        </div>

        {/* CARDS */}

        <div className="revenue-cards">
          {cards.map((card) => (
            <div key={card.title} className="revenue-card">
              <div className={`revenue-icon ${card.className}`}>
                {card.icon}
              </div>

              <h3>{card.title}</h3>

              <h2>{card.value}</h2>
            </div>
          ))}
        </div>

        {/* MONTHLY */}

        <div className="monthly-box">
          <h2>Monthly Revenue</h2>

          {!revenue.monthly || revenue.monthly.length === 0 ? (
            <p className="empty">No revenue data available.</p>
          ) : (
            <div className="monthly-list">
              {revenue.monthly.map((item, index) => (
                <div key={index} className="monthly-item">
                  <span>{item.month}</span>

                  <strong>₹{item.amount}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RevenueAnalytics;
