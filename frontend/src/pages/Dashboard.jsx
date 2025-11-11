import { useState } from "react";
import { ArrowUpRight, ArrowDownRight, CreditCard, Briefcase, Home, Wallet, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 600 },
  { name: "Mar", value: 550 },
  { name: "Apr", value: 800 },
  { name: "May", value: 750 },
  { name: "Jun", value: 912.83 },
];

const upcomingPayments = [
  { id: 1, title: "Monthly Salary", amount: "$5,240", icon: Briefcase, type: "regular" },
  { id: 2, title: "Laptop Payment", amount: "$1,250", icon: CreditCard, type: "irregular" },
  { id: 3, title: "Rent Payment", amount: "$1,800", icon: Home, type: "regular" },
];

const recentContacts = [
  { id: 1, name: "John", avatar: "J" },
  { id: 2, name: "Sarah", avatar: "S" },
  { id: 3, name: "Mike", avatar: "M" },
];

const lastTransactions = [
  { id: 1, name: "Netflix Subscription", time: "2 hours ago", amount: -15.99, icon: CreditCard },
  { id: 2, name: "Salary Deposit", time: "1 day ago", amount: 5240, icon: Briefcase },
  { id: 3, name: "Grocery Store", time: "2 days ago", amount: -85.40, icon: Wallet },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("full");
  const [chartPeriod, setChartPeriod] = useState("monthly");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Analytics</h1>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-secondary">
            <TabsTrigger value="full" className="data-[state=active]:gradient-primary">
              Full Statistics
            </TabsTrigger>
            <TabsTrigger value="summary" className="data-[state=active]:gradient-primary">
              Result Summary
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Balance Card */}
        <Card className="lg:col-span-2 gradient-primary glow-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">Available Balance</CardTitle>
              <Wallet className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-white/80">Credit Card</p>
              <p className="text-2xl font-bold text-white mt-1">**** **** **** 7095</p>
              <p className="text-sm text-white/70 mt-1">Valid Thru: 12/25</p>
            </div>

            <div className="w-full bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full" style={{ width: "65%" }} />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="space-y-1">
                <p className="text-sm text-white/80 flex items-center gap-2">
                  <ArrowUpRight className="h-4 w-4 text-green-400" />
                  Income
                </p>
                <p className="text-xl font-bold text-white">$8,240</p>
                <p className="text-xs text-green-400">+12.5%</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-white/80 flex items-center gap-2">
                  <ArrowDownRight className="h-4 w-4 text-red-400" />
                  Spending
                </p>
                <p className="text-xl font-bold text-white">$3,150</p>
                <p className="text-xs text-red-400">-8.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right Side Panels */}
        <div className="space-y-6">
          {/* Upcoming Payments */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">Upcoming Payments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/20">
                      <payment.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{payment.title}</p>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {payment.type}
                      </Badge>
                    </div>
                  </div>
                  <p className="font-bold">{payment.amount}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Transaction */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">Quick Send</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                {recentContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary cursor-pointer hover-glow"
                  >
                    {contact.avatar}
                  </div>
                ))}
                <div className="h-12 w-12 rounded-full border-2 border-dashed border-primary/50 flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
                  +
                </div>
              </div>
              <Input placeholder="Amount" type="number" className="bg-background" />
              <Button className="w-full gradient-primary hover-glow">
                <Send className="mr-2 h-4 w-4" />
                Send Money
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Last Transactions */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Last Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {lastTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/20">
                    <transaction.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{transaction.name}</p>
                    <p className="text-sm text-muted-foreground">{transaction.time}</p>
                  </div>
                </div>
                <p className={`font-bold ${transaction.amount > 0 ? "text-success" : "text-destructive"}`}>
                  {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Expenses Statistics Chart */}
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Expenses Statistics</CardTitle>
            <Tabs value={chartPeriod} onValueChange={setChartPeriod}>
              <TabsList className="bg-secondary">
                <TabsTrigger value="daily">Day</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(330, 81%, 60%)" />
                  <stop offset="50%" stopColor="hsl(25, 95%, 53%)" />
                  <stop offset="100%" stopColor="hsl(45, 93%, 47%)" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 20%)" />
              <XAxis dataKey="name" stroke="hsl(0, 0%, 60%)" />
              <YAxis stroke="hsl(0, 0%, 60%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 8%)",
                  border: "1px solid hsl(0, 0%, 20%)",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="url(#colorValue)"
                strokeWidth={3}
                dot={{ fill: "hsl(330, 81%, 60%)", r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
