import { TrendingUp, TrendingDown, Bitcoin, DollarSign, PieChart as PieChartIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from "recharts";

const portfolioData = [
  { name: "Crypto", value: 35, color: "hsl(330, 81%, 60%)" },
  { name: "Stocks", value: 30, color: "hsl(25, 95%, 53%)" },
  { name: "Bonds", value: 20, color: "hsl(45, 93%, 47%)" },
  { name: "Mutual Funds", value: 15, color: "hsl(142, 76%, 36%)" },
];

const assets = [
  { id: 1, name: "Bitcoin", category: "Crypto", value: "$45,230", change: 12.5, icon: Bitcoin },
  { id: 2, name: "Apple Stock", category: "Stocks", value: "$18,500", change: 8.2, icon: DollarSign },
  { id: 3, name: "Tesla Stock", category: "Stocks", value: "$22,100", change: -3.1, icon: DollarSign },
  { id: 4, name: "Government Bonds", category: "Bonds", value: "$15,000", change: 2.5, icon: DollarSign },
];

const sparklineData = [
  { value: 100 },
  { value: 120 },
  { value: 115 },
  { value: 140 },
  { value: 135 },
  { value: 150 },
];

export default function Investments() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Investments Portfolio</h1>
        <Button className="gradient-primary hover-glow">
          <TrendingUp className="mr-2 h-4 w-4" />
          New Investment
        </Button>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card glow-shadow">
          <CardHeader>
            <CardTitle className="text-lg">Total Portfolio Value</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold gradient-text">$100,830</p>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-success font-semibold">+15.8%</span>
              <span className="text-muted-foreground text-sm">this month</span>
            </div>
            <div className="mt-4 h-16">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sparklineData}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="hsl(330, 81%, 60%)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              Top Gainer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold">Bitcoin</p>
            <p className="text-2xl font-bold text-success mt-2">+12.5%</p>
            <p className="text-muted-foreground text-sm mt-1">$45,230</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-destructive" />
              Top Loser
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold">Tesla Stock</p>
            <p className="text-2xl font-bold text-destructive mt-2">-3.1%</p>
            <p className="text-muted-foreground text-sm mt-1">$22,100</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Investment Allocation */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5" />
              Investment Allocation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={portfolioData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {portfolioData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {portfolioData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}</span>
                  <span className="text-sm font-semibold ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Assets Table */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Assets Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {assets.map((asset) => (
                <div
                  key={asset.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/20">
                      <asset.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{asset.name}</p>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {asset.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{asset.value}</p>
                    <p
                      className={`text-sm font-semibold ${
                        asset.change > 0 ? "text-success" : "text-destructive"
                      }`}
                    >
                      {asset.change > 0 ? "+" : ""}
                      {asset.change}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* New Investment Opportunities */}
      <Card className="glass-card glow-shadow">
        <CardHeader>
          <CardTitle>New Investment Opportunities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
              <h3 className="font-bold mb-2">Tech ETF</h3>
              <p className="text-muted-foreground text-sm mb-3">
                Diversified tech sector fund
              </p>
              <Badge className="bg-success/20 text-success">Low Risk</Badge>
            </div>
            <div className="p-4 rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
              <h3 className="font-bold mb-2">Ethereum</h3>
              <p className="text-muted-foreground text-sm mb-3">
                Leading smart contract platform
              </p>
              <Badge className="bg-accent/20 text-accent">Medium Risk</Badge>
            </div>
            <div className="p-4 rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
              <h3 className="font-bold mb-2">Growth Stocks</h3>
              <p className="text-muted-foreground text-sm mb-3">
                High potential emerging companies
              </p>
              <Badge className="bg-destructive/20 text-destructive">High Risk</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
