import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, Users, ShirtIcon, DollarSign, TrendingUp, Clock } from 'lucide-react';

// Mock data
const stats = [
  {
    title: "Total Orders",
    value: "245",
    icon: ShoppingBag,
    description: "+12% from last month",
    trend: "up"
  },
  {
    title: "Active Customers",
    value: "180",
    icon: Users,
    description: "+8% from last month",
    trend: "up"
  },
  {
    title: "Collections",
    value: "12",
    icon: ShirtIcon,
    description: "3 new this month",
    trend: "up"
  },
  {
    title: "Revenue",
    value: "$24,500",
    icon: DollarSign,
    description: "+15% from last month",
    trend: "up"
  }
];

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Sarah Johnson",
    item: "Evening Gown",
    status: "In Progress",
    amount: "$450",
    date: "2024-01-15"
  },
  {
    id: "ORD-002",
    customer: "Emily Davis",
    item: "Wedding Dress",
    status: "Measurements",
    amount: "$1,200",
    date: "2024-01-14"
  },
  {
    id: "ORD-003",
    customer: "Lisa Brown",
    item: "Cocktail Dress",
    status: "Completed",
    amount: "$380",
    date: "2024-01-13"
  },
  {
    id: "ORD-004",
    customer: "Anna Wilson",
    item: "Formal Suit",
    status: "Pending",
    amount: "$650",
    date: "2024-01-12"
  }
];

const getStatusBadge = (status: string) => {
  const statusColors = {
    "Completed": "default",
    "In Progress": "secondary", 
    "Measurements": "outline",
    "Pending": "destructive"
  };
  return statusColors[status as keyof typeof statusColors] || "default";
};

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your business.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="mr-1 h-3 w-3" />
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest customer orders and their status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium">{order.customer}</p>
                    <p className="text-sm text-muted-foreground">{order.item}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="font-medium">{order.amount}</p>
                    <Badge variant={getStatusBadge(order.status) as any}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center">
                  <Clock className="mr-2 h-4 w-4" />
                  <span className="text-sm">Pending Measurements</span>
                </div>
                <Badge variant="secondary">3</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  <span className="text-sm">Orders Due Today</span>
                </div>
                <Badge variant="destructive">2</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center">
                  <Users className="mr-2 h-4 w-4" />
                  <span className="text-sm">New Customers</span>
                </div>
                <Badge variant="outline">5</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;