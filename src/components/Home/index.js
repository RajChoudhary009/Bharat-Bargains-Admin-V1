// import React, { useEffect, useState, useContext } from 'react';
// // import Header from '../Header';
// import { SERVER_API_URL } from '../../server/server';
// import { ToastContainer, toast } from 'react-toastify';
// import Sidebar from '../Sidebar';
// import UserContext from "../../store/userData";

// import './index.css';
// // import { toast } from 'react-toastify';

// const Home = () => {
//     const { user, isLoggedIn, login, logout } = useContext(UserContext);
//     const [products, setProducts] = useState([]);
//     const [additionalInfo, setAdditionalInfo] = useState([]);
//     const [addressInfo, setAddressInfo] = useState([]);
//     const [openCourierPopup, setOpenCourierPopup] = useState(false)
//     const [selectedOrderId, setSelectedOrderId] = useState(null);
//     const [formData, setFormData] = useState({
//         delivery_status: "",
//         slug: "",
//         tracking_number: ""
//     });

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };

//     // Fetch products from the API
//     const fetchProducts = async () => {
//         try {
//             const response = await fetch(`${SERVER_API_URL}/product`);
//             if (!response.ok) {
//                 throw new Error('Failed to fetch products');
//             }
//             const data = await response.json();
//             setProducts(data.result); // Set all products
//             console.log("data.result", data.result)
//             fetchAdditionalInfo(); // Call the second API
//             fetchAddressInfo()
//         } catch (error) {
//             console.error('Error fetching products:', error);
//         }
//     };

//     // Fetch additional information from the second API
//     const fetchAdditionalInfo = async () => {
//         try {
//             const response = await fetch(`${SERVER_API_URL}/api/payment/details`);
//             if (!response.ok) {
//                 throw new Error('Failed to fetch additional info');
//             }
//             const data = await response.json();
//             // console.log("data", data)
//             setAdditionalInfo(data); // Save additional info to state
//         } catch (error) {
//             console.error('Error fetching additional info:', error);
//         }
//     };

//     // Fetch additional Address information from the second API
//     const fetchAddressInfo = async () => {
//         try {
//             const response = await fetch(`${SERVER_API_URL}/getallUserInfo`);
//             if (!response.ok) {
//                 throw new Error('Failed to fetch additional Address info');
//             }
//             const data = await response.json();
//             console.log("Address", data)
//             setAddressInfo(data); // Save additional info to state
//         } catch (error) {
//             console.error('Error fetching additional Address info:', error);
//         }
//     };

//     useEffect(() => {
//         fetchProducts();
//     }, []);

//     const getProductImage = (productId) => {
//         const product = products.find((product) => String(product.product_id) === String(productId));
//         return product && product.product_thumnail_img
//             ? `${SERVER_API_URL}/${product.product_thumnail_img}`
//             : null;
//     };

//     // const getAddress = (mobile_number, id) => {
//     //     const address = addressInfo.find((userAddress) => String(userAddress.mobile_num) === String(mobile_number));
//     //     return address ? (
//     //         <div className='address-td'>
//     //             <p>{address.contact_name}</p>
//     //             <p>{address.address}</p>
//     //             <p>{address.city}, {address.state}, {address.pincode}</p>
//     //         </div>
//     //     ) : 'No Address Found';
//     // };

//     const getAddress = (mobile_number, id) => {
//         console.log("id", id)
//         const address = id
//             ? addressInfo.find(
//                 (userAddress) =>
//                     //   String(userAddress.mobile_num) === String(mobile_number) &&
//                     String(userAddress.addresses_id) === String(id)
//             )
//             : addressInfo.find(
//                 (userAddress) => String(userAddress.mobile_num) === String(mobile_number)
//             );

//         return address ? (
//             <div className='address-td'>
//                 <p>{address.contact_name}</p>
//                 <p>{address.address}</p>
//                 <p>{address.city}, {address.state}, {address.pincode}</p>
//             </div>
//         ) : 'No Address Found';
//     };

//     const updateCourierDetails = (order) => {
//         setSelectedOrderId(order.id)
//         setFormData({
//             tracking_number: order.tracking_number || "",
//             slug: order.slug || "",
//             delivery_status: order.delivery_status || "processing", // default if null
//         });
//         setOpenCourierPopup(true);
//     };

//     const handleUpdate = async () => {
//         try {
//             const response = await fetch(`${SERVER_API_URL}/api/payment/orders/${selectedOrderId}`, {
//                 method: "PUT",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(formData)
//             });
//             const data = await response.json();
//             console.log("✅ Order updated:", data);
//             toast.success("Order updated successfully!");
//             setOpenCourierPopup(false);
//             fetchAdditionalInfo();
//         } catch (error) {
//             console.error("❌ Error updating order:", error);
//             toast.error("❌ Error updating order:", error);
//         }
//     };


//     return (
//         <>
//             {/* <Header /> */}
//             <ToastContainer position="top-right" autoClose={4000} />
//             <div className="main-layout">
//                 <div className="sidebar-layout">
//                     <Sidebar />
//                 </div>
//                 <div className="component-layout" style={{ padding: "0" }}>
//                     <div className="home-dashbord-container" style={{ padding: "0" }}>
//                         {/* Display Additional Info in Table */}
//                         <div className="additional-info-list">
//                             {/* <h2 className="client-heading">Additional Information</h2> */}
//                             <div className="scrollable-table-container">
//                                 <table className="info-table">
//                                     <thead>
//                                         <tr>
//                                             <th>ID</th>
//                                             <th>Mobile Number</th>
//                                             <th>Product Image</th>
//                                             <th>Product ID</th>
//                                             <th>Payment ID</th>
//                                             <th>Address</th>
//                                             <th>Lens/Price</th>
//                                             <th>QTY.</th>
//                                             <th>Lens Type</th>
//                                             <th>Selected Type</th>
//                                             <th>Left Sph</th>
//                                             <th>Left Cyl</th>
//                                             <th>Right Sph</th>
//                                             <th>Right Cyl</th>
//                                             <th>Axis</th>
//                                             <th>Traking Number</th>
//                                             <th>Courier</th>
//                                             <th>Delivery Status</th>
//                                             <th>Date</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {/* {additionalInfo.map((info) => (
//                                             <tr key={info.id}>
//                                                 <td>{info.id}</td>
//                                                 <td>{info.mobile_number}</td>
//                                                 <td>
//                                                     {getProductImage(info.product_id) ? (
//                                                         <img
//                                                             src={getProductImage(info.product_id)}
//                                                             alt="Product"
//                                                             style={{ width: '100%', objectFit: 'cover' }}
//                                                         />
//                                                     ) : (
//                                                         'No Image'
//                                                     )}
//                                                 </td>
//                                                 <td>{info.product_id}</td>
//                                                 <td>{info.paymentId}</td>
//                                                 <td >{getAddress(info.mobile_number, info.addresses_id) ? (
//                                                     getAddress(info.mobile_number, info.selected_address_id)
//                                                 ) : (
//                                                     'Something is missing'
//                                                 )}</td>
//                                                 <td>{info.selectLansType}</td>
//                                                 <td>{info.selected_Lens_Or_ProductPrice}</td>
//                                                 <td>{info.selected_type}</td>
//                                                 <td>{info.left_sph}</td>
//                                                 <td>{info.left_cyl}</td>
//                                                 <td>{info.right_sph}</td>
//                                                 <td>{info.right_cyl}</td>
//                                                 <td>{info.axis || 'N/A'}</td>
//                                                 <td>{info.traking_number || 'N/A'}</td>
//                                                 <td>{info.delivery_status || 'N/A'}</td>
//                                                 <td>{new Date(info.createdAt).toLocaleString()}</td>
//                                             </tr>
//                                         ))} */}
//                                         {[...additionalInfo]
//                                             .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
//                                             .map((info) => (
//                                                 <tr key={info.id}>
//                                                     <td>{info.id}</td>
//                                                     <td>{info.mobile_number}</td>
//                                                     <td>
//                                                         {getProductImage(info.product_id) ? (
//                                                             <img
//                                                                 src={getProductImage(info.product_id)}
//                                                                 alt="Product"
//                                                                 style={{ width: '100%', objectFit: 'cover' }}
//                                                             />
//                                                         ) : (
//                                                             'No Image'
//                                                         )}
//                                                     </td>
//                                                     <td>{info.product_id}</td>
//                                                     <td>{info.paymentId}</td>
//                                                     <td>
//                                                         {getAddress(info.mobile_number, info.addresses_id) ? (
//                                                             getAddress(info.mobile_number, info.selected_address_id)
//                                                         ) : (
//                                                             'Something is missing'
//                                                         )}
//                                                     </td>
//                                                     <td>{info.selected_Lens_Or_ProductPrice}</td>
//                                                     <td>{info.product_quantity ? info.product_quantity : "1"}</td>
//                                                     <td>{info.selectLansType}</td>
//                                                     <td>{info.selected_type}</td>
//                                                     <td>{info.left_sph}</td>
//                                                     <td>{info.left_cyl}</td>
//                                                     <td>{info.right_sph}</td>
//                                                     <td>{info.right_cyl}</td>
//                                                     <td>{info.axis || 'N/A'}</td>
//                                                     <td onClick={() => updateCourierDetails(info)}>{info.tracking_number || 'N/A'}</td>
//                                                     <td onClick={() => updateCourierDetails(info)}>{info.slug || 'N/A'}</td>
//                                                     <td onClick={() => updateCourierDetails(info)}>{info.delivery_status || 'N/A'}</td>
//                                                     <td>{new Date(info.createdAt).toLocaleString()}</td>
//                                                 </tr>
//                                             ))}

//                                     </tbody>
//                                 </table>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {openCourierPopup && (
//                 <div className="courier-popup-overlay">
//                     <div className="courier-popup-container">
//                         <h2 className="courier-popup-title">Update Courier Details</h2>
//                         <input
//                             type="text"
//                             name="tracking_number"
//                             placeholder="Tracking Number"
//                             value={formData.tracking_number}
//                             onChange={handleChange}
//                             className="courier-input"
//                         />
//                         <input
//                             type="text"
//                             name="slug"
//                             placeholder="Courier Slug"
//                             value={formData.slug}
//                             onChange={handleChange}
//                             className="courier-input"
//                         />
//                         <input
//                             type="text"
//                             name="delivery_status"
//                             placeholder="Delivery Status"
//                             value={formData.delivery_status}
//                             onChange={handleChange}
//                             className="courier-input"
//                         />
//                         <div className="courier-popup-actions">
//                             <button className="courier-btn courier-btn-update" onClick={handleUpdate}>
//                                 Update
//                             </button>
//                             <button
//                                 className="courier-btn courier-btn-cancel"
//                                 onClick={() => setOpenCourierPopup(false)}
//                             >
//                                 Cancel
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}


//         </>
//     );
// };

// export default Home;



// BHARAT BARGAIN DASHBOARD

import React, { useContext, useMemo, useState } from "react";
import UserContext from "../../store/userData";
import Sidebar from "../Sidebar";

import "./index.css";

// ---------- Demo data (replace with API data later) ----------
const STATS = [
  { label: "Total sales", value: "₹4,82,350", change: 12.5, icon: "💰", tone: "gold" },
  { label: "Orders", value: "1,284", change: 8.2, icon: "📦", tone: "bronze" },
  { label: "Customers", value: "3,906", change: 4.1, icon: "👥", tone: "green" },
  { label: "Returns", value: "37", change: -2.4, icon: "↩️", tone: "red" },
];

const SALES = {
  Week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [42, 58, 49, 71, 66, 92, 80],
  },
  Month: {
    labels: ["W1", "W2", "W3", "W4"],
    values: [210, 265, 240, 318],
  },
  Year: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    values: [620, 540, 710, 680, 760, 820, 790, 860, 940, 1020, 1180, 1250],
  },
};

const ORDERS = [
  { id: "BB10248", customer: "Ravi Kumar", item: "Wireless Earbuds", amount: 1299, status: "Delivered" },
  { id: "BB10247", customer: "Priya Singh", item: "Cotton Kurta", amount: 499, status: "Shipped" },
  { id: "BB10246", customer: "Amit Yadav", item: "Smart Watch", amount: 1799, status: "Pending" },
  { id: "BB10245", customer: "Sunita Devi", item: "Steel Water Bottle", amount: 249, status: "Delivered" },
  { id: "BB10244", customer: "Rahul Jha", item: "Running Shoes", amount: 899, status: "Cancelled" },
  { id: "BB10243", customer: "Neha Kumari", item: "Backpack", amount: 649, status: "Shipped" },
];

const TOP_PRODUCTS = [
  { name: "Wireless Earbuds", sold: 312, icon: "🎧" },
  { name: "Cotton Kurta", sold: 268, icon: "👕" },
  { name: "Running Shoes", sold: 204, icon: "👟" },
  { name: "Steel Water Bottle", sold: 177, icon: "🍶" },
];

const LOW_STOCK = [
  { name: "Smart Watch", left: 4 },
  { name: "Bluetooth Speaker", left: 7 },
  { name: "LED Desk Lamp", left: 9 },
];

const ACTIONS = [
  { label: "Add product", icon: "➕" },
  { label: "View orders", icon: "🧾" },
  { label: "Manage stock", icon: "📋" },
  { label: "Offers", icon: "🏷️" },
];

const STATUS_CLASS = {
  Delivered: "bbdash-badge-green",
  Shipped: "bbdash-badge-gold",
  Pending: "bbdash-badge-cream",
  Cancelled: "bbdash-badge-red",
};

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

// ---------- Sales bar chart (inline SVG, no library needed) ----------
const SalesChart = ({ labels, values }) => {
  const W = 560;
  const H = 220;
  const PAD = { top: 16, right: 12, bottom: 28, left: 12 };
  const max = Math.max(...values);
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const slot = innerW / values.length;
  const barW = Math.min(36, slot * 0.6);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="bbdash-chart"
      role="img"
      aria-label="Sales chart in thousands of rupees"
    >
      {[0.25, 0.5, 0.75, 1].map((g) => (
        <line
          key={g}
          x1={PAD.left}
          x2={W - PAD.right}
          y1={PAD.top + innerH * (1 - g)}
          y2={PAD.top + innerH * (1 - g)}
          className="bbdash-grid-line"
        />
      ))}
      {values.map((v, i) => {
        const h = (v / max) * innerH;
        const x = PAD.left + slot * i + (slot - barW) / 2;
        const y = PAD.top + innerH - h;
        const isMax = v === max;
        return (
          <g key={labels[i]}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx="3"
              className={isMax ? "bbdash-bar bbdash-bar-top" : "bbdash-bar"}
            >
              <title>{`${labels[i]}: ₹${v}k`}</title>
            </rect>
            <text x={x + barW / 2} y={H - 8} textAnchor="middle" className="bbdash-axis-text">
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const Home = () => {
  const { user } = useContext(UserContext);
  const [range, setRange] = useState("Week");
  const [orderFilter, setOrderFilter] = useState("All");

  const adminName = user?.name || user?.username || "Admin";
  const chart = SALES[range];
  const total = useMemo(() => chart.values.reduce((a, b) => a + b, 0), [chart]);
  

  const filteredOrders =
    orderFilter === "All" ? ORDERS : ORDERS.filter((o) => o.status === orderFilter);

  return (
    <div className="main-layout">
      <div className="sidebar-layout">
        <Sidebar />
      </div>

      <div className="component-layout">
        <div className="bbdash-bg">
          <div className="bbdash-page">
            {/* Header */}
            <header className="bbdash-header">
              <div>
                <h1 className="bbdash-title">Bharat Bargain Admin Seller Hub</h1>
                <p className="bbdash-subtitle">Welcome, {adminName}. Look At Once Today Bussiness.</p>
              </div>
              <div className="bbdash-header-actions">
                {ACTIONS.map((a) => (
                  <button key={a.label} type="button" className="bbdash-action">
                    <span aria-hidden="true">{a.icon}</span> {a.label}
                  </button>
                ))}
              </div>
            </header>

            {/* Stat cards */}
            <section className="bbdash-stats" aria-label="Key numbers">
              {STATS.map((s) => (
                <div key={s.label} className={`bbdash-stat bbdash-tone-${s.tone}`}>
                  <div className="bbdash-stat-icon" aria-hidden="true">
                    {s.icon}
                  </div>
                  <div>
                    <p className="bbdash-stat-label">{s.label}</p>
                    <strong className="bbdash-stat-value">{s.value}</strong>
                    <p className={s.change >= 0 ? "bbdash-change bbdash-up" : "bbdash-change bbdash-down"}>
                      {s.change >= 0 ? "▲" : "▼"} {Math.abs(s.change)}% vs last period
                    </p>
                  </div>
                </div>
              ))}
            </section>

            {/* Chart and top products */}
            <section className="bbdash-row">
              <div className="bbdash-card">
                <div className="bbdash-card-head">
                  <div>
                    <h2 className="bbdash-card-title">Sales overview</h2>
                    <p className="bbdash-muted">
                      Total: ₹{total.toLocaleString("en-IN")}k in this {range.toLowerCase()}
                    </p>
                  </div>
                  <div className="bbdash-tabs" role="tablist">
                    {Object.keys(SALES).map((r) => (
                      <button
                        key={r}
                        type="button"
                        role="tab"
                        aria-selected={range === r}
                        className={range === r ? "bbdash-tab bbdash-tab-active" : "bbdash-tab"}
                        onClick={() => setRange(r)}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
                <SalesChart labels={chart.labels} values={chart.values} />
              </div>

              <div className="bbdash-card">
                <div className="bbdash-card-head">
                  <h2 className="bbdash-card-title">Top selling</h2>
                </div>
                <ul className="bbdash-list">
                  {TOP_PRODUCTS.map((p) => (
                    <li key={p.name}>
                      <span className="bbdash-list-icon" aria-hidden="true">
                        {p.icon}
                      </span>
                      <span className="bbdash-list-name">{p.name}</span>
                      <strong>{p.sold} sold</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Orders and low stock */}
            <section className="bbdash-row">
              <div className="bbdash-card">
                <div className="bbdash-card-head">
                  <h2 className="bbdash-card-title">Recent orders</h2>
                  <select
                    className="bbdash-select"
                    value={orderFilter}
                    onChange={(e) => setOrderFilter(e.target.value)}
                    aria-label="Filter orders by status"
                  >
                    {["All", "Pending", "Shipped", "Delivered", "Cancelled"].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bbdash-table-wrap">
                  <table className="bbdash-table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Customer</th>
                        <th>Product</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="bbdash-empty">
                            No {orderFilter.toLowerCase()} orders right now.
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map((o) => (
                          <tr key={o.id}>
                            <td className="bbdash-order-id">{o.id}</td>
                            <td>{o.customer}</td>
                            <td>{o.item}</td>
                            <td>{rupees(o.amount)}</td>
                            <td>
                              <span className={`bbdash-badge ${STATUS_CLASS[o.status]}`}>{o.status}</span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bbdash-card">
                <div className="bbdash-card-head">
                  <h2 className="bbdash-card-title">Low stock</h2>
                </div>
                <ul className="bbdash-list">
                  {LOW_STOCK.map((p) => (
                    <li key={p.name}>
                      <span className="bbdash-list-name">{p.name}</span>
                      <span className="bbdash-badge bbdash-badge-red">{p.left} left</span>
                    </li>
                  ))}
                </ul>
                <button type="button" className="bbdash-btn-gold">
                  Restock products
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
