import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Eye, Edit, MoreHorizontal } from 'lucide-react';
import { OrderEditDialog } from '@/components/OrderEditDialog';

// Mock orders data
const orders = [
  {
    id: "ORD-001",
    customer: "Sarah Johnson",
    email: "sarah@email.com",
    item: "Evening Gown",
    status: "In Progress",
    amount: "$450",
    date: "2024-01-15",
    dueDate: "2024-02-15",
    measurements: "Completed",
    notes: "Customer prefers silk fabric"
  },
  {
    id: "ORD-002",
    customer: "Emily Davis",
    email: "emily@email.com",
    item: "Wedding Dress",
    status: "Measurements",
    amount: "$1,200",
    date: "2024-01-14",
    dueDate: "2024-03-01",
    measurements: "Pending",
    notes: "Rush order for March wedding"
  },
  {
    id: "ORD-003",
    customer: "Lisa Brown",
    email: "lisa@email.com",
    item: "Cocktail Dress",
    status: "Completed",
    amount: "$380",
    date: "2024-01-13",
    dueDate: "2024-01-20",
    measurements: "Completed",
    notes: "Customer satisfied with final result"
  },
  {
    id: "ORD-004",
    customer: "Anna Wilson",
    email: "anna@email.com",
    item: "Formal Suit",
    status: "Pending",
    amount: "$650",
    date: "2024-01-12",
    dueDate: "2024-02-10",
    measurements: "Not Started",
    notes: "First-time customer"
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

const AdminOrders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [editingOrder, setEditingOrder] = useState<any>(null);
  const [ordersData, setOrdersData] = useState(orders);

  const filteredOrders = ordersData.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedTab === 'all') return matchesSearch;
    return matchesSearch && order.status.toLowerCase().replace(' ', '') === selectedTab;
  });

  const handleSaveOrder = (updatedOrder: any) => {
    setOrdersData(prev => prev.map(order => 
      order.id === updatedOrder.id ? updatedOrder : order
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Orders Management</h1>
          <p className="text-muted-foreground">Manage and track all customer orders</p>
        </div>
        <Button>New Order</Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>All Orders</CardTitle>
              <CardDescription>Track order progress and manage customer requests</CardDescription>
            </div>
            <div className="flex space-x-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList>
              <TabsTrigger value="all">All Orders</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="measurements">Measurements</TabsTrigger>
              <TabsTrigger value="inprogress">In Progress</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
            
            <TabsContent value={selectedTab}>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{order.customer}</div>
                          <div className="text-sm text-muted-foreground">{order.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>{order.item}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadge(order.status) as any}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{order.amount}</TableCell>
                      <TableCell>{order.dueDate}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => setEditingOrder(order)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {editingOrder && (
        <OrderEditDialog
          order={editingOrder}
          open={!!editingOrder}
          onOpenChange={(open) => !open && setEditingOrder(null)}
          onSave={handleSaveOrder}
        />
      )}
    </div>
  );
};

export default AdminOrders;