import
{
LineChart,
Line,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer,
} from "recharts";

const data = [
    { month: "Jan", revenue: 12000 },
    { month: "Feb", revenue: 18000 },
    { month: "Mar", revenue: 15000 },
    { month: "Apr", revenue: 22000 },
    { month: "May", revenue: 28000 },
    { month: "Jun", revenue: 35000 },
]

function RevenueChart()
{
    return (
        <div className="chart-container">

            <h2>Revenue Overview</h2>
            <ResponsiveContainer width="100%"
            height={300}>
                
                <LineChart data={data}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <CartesianGrid strokeDasharray=" 3 3" />
                    <Tooltip />
                    <Line 
                        type="monotone"
                        dataKey="revenue"
                        stroke="#2563eb"
                        strokeWidth={3}
                        />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
export default RevenueChart;