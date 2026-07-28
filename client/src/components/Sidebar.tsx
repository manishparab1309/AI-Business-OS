import "../styles/Sidebar.css";
type SidebarProps={
    onLogout:()=> void;
}
function Sidebar({ onLogout}: SidebarProps)
{
    return(
        <div className="sidebar">

            <h2 className="logo">AI Business OS</h2>

            <ul className="menu">
            <li className="active">Dashboard</li>
            <li>Users</li>
            <li>Products</li>
            <li>Orders</li>
            <li>Analystics</li>
            <li>Settings</li>
            </ul>

            <button className="sidebar-logout" 
            onClick={onLogout}
            >Logout</button>
        </div>
    );
}
export default Sidebar;