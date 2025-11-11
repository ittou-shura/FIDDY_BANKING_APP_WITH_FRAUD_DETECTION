import { useState } from "react";
import { Plus, ArrowDownToLine, Send, CreditCard, Building, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const walletTransactions = [
  { id: 1, title: "Money Added", date: "2024-01-15", amount: 500, type: "credit" },
  { id: 2, title: "Payment Sent", date: "2024-01-14", amount: -150, type: "debit" },
  { id: 3, title: "Money Added", date: "2024-01-12", amount: 300, type: "credit" },
  { id: 4, title: "Payment Sent", date: "2024-01-10", amount: -80, type: "debit" },
];

const monthlyData = [
  { name: "Jan", added: 1200, spent: 800 },
  { name: "Feb", added: 1500, spent: 900 },
  { name: "Mar", added: 1300, spent: 1100 },
  { name: "Apr", added: 1800, spent: 950 },
];

export default function Wallet() {
  const [paymentMethod, setPaymentMethod] = useState("upi");

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Wallet</h1>
      </div>

      {/* Wallet Balance Card */}
      <Card className="gradient-primary glow-shadow">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Wallet Balance</p>
              <p className="text-4xl font-bold text-white mt-2">$2,485.50</p>
              <p className="text-white/60 text-sm mt-2">ID: XXXX-XXXX-1234</p>
            </div>
            <div className="space-y-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-white text-primary hover:bg-white/90 w-full">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Money
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-card">
                  <DialogHeader>
                    <DialogTitle>Add Money to Wallet</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div>
                      <Label htmlFor="amount">Amount</Label>
                      <Input id="amount" type="number" placeholder="Enter amount" className="mt-2" />
                    </div>
                    <Button className="w-full gradient-primary">Confirm</Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 w-full">
                    <ArrowDownToLine className="mr-2 h-4 w-4" />
                    Withdraw
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-card">
                  <DialogHeader>
                    <DialogTitle>Withdraw Money</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div>
                      <Label htmlFor="withdraw-amount">Amount</Label>
                      <Input id="withdraw-amount" type="number" placeholder="Enter amount" className="mt-2" />
                    </div>
                    <Button className="w-full gradient-primary">Confirm Withdrawal</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Send Money Section */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Send Money</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="recipient">Recipient</Label>
              <Input id="recipient" placeholder="Enter name or phone" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="send-amount">Amount</Label>
              <Input id="send-amount" type="number" placeholder="Enter amount" className="mt-2" />
            </div>
            <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
              <TabsList className="grid w-full grid-cols-3 bg-secondary">
                <TabsTrigger value="upi">
                  <Smartphone className="h-4 w-4 mr-2" />
                  UPI
                </TabsTrigger>
                <TabsTrigger value="bank">
                  <Building className="h-4 w-4 mr-2" />
                  Bank
                </TabsTrigger>
                <TabsTrigger value="card">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Card
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <Button className="w-full gradient-primary hover-glow">
              <Send className="mr-2 h-4 w-4" />
              Send Payment
            </Button>
          </CardContent>
        </Card>

        {/* Mini Analytics */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Monthly Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyData}>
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
                <Bar dataKey="added" fill="hsl(142, 76%, 36%)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="spent" fill="hsl(0, 84%, 60%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span className="text-sm">Money Added</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <span className="text-sm">Money Spent</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Wallet Transaction History */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {walletTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${transaction.type === "credit" ? "bg-success/20" : "bg-destructive/20"}`}>
                    {transaction.type === "credit" ? (
                      <Plus className="h-5 w-5 text-success" />
                    ) : (
                      <Send className="h-5 w-5 text-destructive" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{transaction.title}</p>
                    <p className="text-sm text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                <p className={`font-bold ${transaction.type === "credit" ? "text-success" : "text-destructive"}`}>
                  {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount)}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
