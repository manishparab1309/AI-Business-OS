import RevenueChart from "../components/RevenueChart";
import Sidebar from "../components/Sidebar";
import "../styles/Dashboard.css";
type DashboardProps ={
    onLogout:() => void;
};
function Dashboard({ onLogout }: DashboardProps){
    return(
       
        <div className="main-container">
            <Sidebar />
            
        <div className="dashboard-container">
            <div className="top-navbar">
                <div>
                    <h1 className="dashboard-title">Dashboard</h1>
                    <p className="welcome-text">Welcome back! Here's your business overview.</p>
                </div>
                <div className="top-right">
                    <input type="text" placeholder="🔍 Search...." className="search-box" />

                    <button className="notification-btn"></button>

                    <div className="profile">👤 Admin</div>
                </div>
            </div>

            <h1 className="dashboard-title">AI Business OS Dashboard</h1>
            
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

            <button  className="logout-button" onClick= {onLogout}>Logout</button>
        </div>
        </div>
    );
}
export default Dashboard;