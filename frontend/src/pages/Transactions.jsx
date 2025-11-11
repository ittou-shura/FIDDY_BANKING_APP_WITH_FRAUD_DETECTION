import { useState } from "react";
import { Search, Download, FileText, Calendar, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const transactions = [
  { id: 1, date: "2024-01-15", description: "Netflix Subscription", category: "Entertainment", amount: -15.99, status: "success" },
  { id: 2, date: "2024-01-14", description: "Salary Deposit", category: "Income", amount: 5240, status: "success" },
  { id: 3, date: "2024-01-13", description: "Grocery Store", category: "Shopping", amount: -85.40, status: "success" },
  { id: 4, date: "2024-01-12", description: "Electric Bill", category: "Utilities", amount: -120, status: "pending" },
  { id: 5, date: "2024-01-11", description: "Online Purchase", category: "Shopping", amount: -250, status: "failed" },
  { id: 6, date: "2024-01-10", description: "Restaurant", category: "Food", amount: -68.50, status: "success" },
  { id: 7, date: "2024-01-09", description: "Freelance Payment", category: "Income", amount: 1500, status: "success" },
  { id: 8, date: "2024-01-08", description: "Gas Station", category: "Transport", amount: -45, status: "success" },
];

export default function Transactions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || transaction.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const variants = {
      success: "bg-success/20 text-success",
      pending: "bg-accent/20 text-accent",
      failed: "bg-destructive/20 text-destructive",
    };
    return variants[status];
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Transactions</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <FileText className="h-4 w-4" />
            Download CSV
          </Button>
          <Button className="gradient-primary hover-glow gap-2">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Filters Section */}
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Income">Income</SelectItem>
                <SelectItem value="Shopping">Shopping</SelectItem>
                <SelectItem value="Food">Food</SelectItem>
                <SelectItem value="Utilities">Utilities</SelectItem>
                <SelectItem value="Entertainment">Entertainment</SelectItem>
                <SelectItem value="Transport">Transport</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              className="gap-2"
              onClick={() => {
                setSearchTerm("");
                setCategoryFilter("all");
                setStatusFilter("all");
              }}
            >
              <Filter className="h-4 w-4" />
              Reset Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>All Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center gap-2 text-muted-foreground min-w-[100px]">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">{transaction.date}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{transaction.description}</p>
                    <Badge variant="outline" className="mt-1 text-xs">
                      {transaction.category}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p
                    className={`font-bold text-lg min-w-[100px] text-right ${
                      transaction.amount > 0 ? "text-success" : "text-destructive"
                    }`}
                  >
                    {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                  </p>
                  <Badge className={`${getStatusBadge(transaction.status)} min-w-[80px] justify-center`}>
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <Button variant="outline" size="sm">
              Previous
            </Button>
            <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              3
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
