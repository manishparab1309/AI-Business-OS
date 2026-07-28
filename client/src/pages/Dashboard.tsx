import RevenueChart from "../components/RevenueChart";
import Sidebar from "../components/Sidebar";
import "../styles/Dashboard.css";
type DashboardProps ={
    onLogout:() => void;
};
function Dashboard({ onLogout }: DashboardProps){
    return(
       
        <div className="main-container">
            <Sidebar onLogout={onLogout} />
            
        <div className="dashboard-container">

            <div className="top-navbar">
                <div>
                    <h1 className="dashboard-title">Dashboard</h1>
                    <p className="welcome-text">Welcome back! Here's your business overview.</p>
                </div>
                <div className="top-right">
                    <input type="text" placeholder="🔍 Search...." className="search-box" />

                    <button className="notification-btn">🔔</button>

                    <div className="profile">👤 Admin</div>
                </div>
            </div>
            
            <div className="cards-container">

            <div className="card">
                <div className="card-icon">👥</div>
                <h2>Total Users</h2>
                <p>120</p>
            </div>

            <div className="card" >
                <div className="card-icon">📦</div>
                <h2>Products</h2>
                <p>85</p>
            </div>

            <div className="card">
                <div className="card-icon">🛒</div>
                <h2>Orders</h2>
                <p>42</p>
            </div>

            <div className="card">
                <div className="card-icon">💰</div>
                <h2>Revenue</h2>
                <p>₹50,000</p>
            </div>

            </div>

             <RevenueChart />

             <div className="orders-section">
                <h2>Recent Orders</h2>

                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>#1001</td>
                            <td>Rahul</td>
                            <td>Laptop</td>
                            <td>₹45,000</td>
                            <td>Completed</td>
                        </tr>

                        <tr>
                            <td>#1002</td>
                            <td>Priya</td>
                            <td>Mobile</td>
                            <td>₹22,000</td>
                            <td>Pending</td>
                        </tr>

                        <tr>
                            <td>#1003</td>
                            <td>Amit</td>
                            <td>Headphone</td>
                            <td>₹3,500</td>
                            <td>Completed</td>
                        </tr>

                        <tr>
                            <td>#1004</td>
                            <td>Sheha</td>
                            <td>Keyboard</td>
                            <td>₹2,200</td>
                            <td>Pending</td>
                        </tr>
                    </tbody>

                </table>

             </div>

        </div>
        </div>
    );
}
export default Dashboard;