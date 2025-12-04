import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { FileText, Download, Calendar as CalendarIcon, Sparkles } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { motion } from "motion/react";

export function ReportsPage() {
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();

  const sampleData = [
    {
      id: '1247',
      foodItem: 'Fresh Milk',
      spoilage: '32%',
      shelfLife: '48 hours',
      packagingScore: 'A+',
      date: '2024-11-29',
      risk: 'Low'
    },
    {
      id: '1246',
      foodItem: 'Raw Chicken',
      spoilage: '68%',
      shelfLife: '12 hours',
      packagingScore: 'B',
      date: '2024-11-29',
      risk: 'High'
    },
    {
      id: '1245',
      foodItem: 'Cut Vegetables',
      spoilage: '45%',
      shelfLife: '24 hours',
      packagingScore: 'A',
      date: '2024-11-28',
      risk: 'Medium'
    },
    {
      id: '1244',
      foodItem: 'Paneer',
      spoilage: '28%',
      shelfLife: '72 hours',
      packagingScore: 'A+',
      date: '2024-11-28',
      risk: 'Low'
    },
    {
      id: '1243',
      foodItem: 'Fresh Fish',
      spoilage: '82%',
      shelfLife: '8 hours',
      packagingScore: 'C',
      date: '2024-11-27',
      risk: 'High'
    },
  ];

  return (
    <div className="p-6 md:p-8">
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 bg-clip-text text-transparent flex items-center gap-2">
          Reports & Export
          <Sparkles className="w-8 h-8 text-orange-500 animate-pulse" />
        </h1>
        <p className="text-muted-foreground mt-2">
          Generate and export analysis reports
        </p>
      </motion.div>

      {/* Export Controls */}
      <Card className="p-6 mb-6 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
        <h3 className="mb-6">Export Settings</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Date From */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Date From</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start bg-input-background">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateFrom ? format(dateFrom, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={dateFrom}
                  onSelect={setDateFrom}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Date To */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Date To</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start bg-input-background">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateTo ? format(dateTo, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={dateTo}
                  onSelect={setDateTo}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Export Buttons */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Export Format</label>
            <Button className="w-full bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 hover:from-red-600 hover:via-orange-600 hover:to-yellow-600 text-white shadow-lg">
              <FileText className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted-foreground invisible">Export</label>
            <Button variant="outline" className="w-full hover:bg-gradient-to-r hover:from-green-500/10 hover:to-emerald-500/10 hover:border-green-500">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </div>
      </Card>

      {/* Preview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="p-4 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <div className="text-sm text-muted-foreground mb-1">Total Samples</div>
          <div className="text-3xl mb-2">247</div>
          <div className="text-xs text-muted-foreground">This month</div>
        </Card>

        <Card className="p-4 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <div className="text-sm text-muted-foreground mb-1">High Risk Items</div>
          <div className="text-3xl text-destructive mb-2">23</div>
          <div className="text-xs text-muted-foreground">Requiring attention</div>
        </Card>

        <Card className="p-4 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <div className="text-sm text-muted-foreground mb-1">Avg Accuracy</div>
          <div className="text-3xl text-chart-2 mb-2">94.3%</div>
          <div className="text-xs text-muted-foreground">Model performance</div>
        </Card>
      </div>

      {/* Data Table */}
      <Card className="shadow-lg overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
        <div className="p-6 border-b border-border">
          <h3>Recent Analysis Results</h3>
        </div>
        
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sample ID</TableHead>
                <TableHead>Food Item</TableHead>
                <TableHead>Spoilage Probability</TableHead>
                <TableHead>Shelf-Life</TableHead>
                <TableHead>Packaging Score</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Risk Level</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleData.map((sample) => (
                <TableRow key={sample.id}>
                  <TableCell>#{sample.id}</TableCell>
                  <TableCell>{sample.foodItem}</TableCell>
                  <TableCell>{sample.spoilage}</TableCell>
                  <TableCell>{sample.shelfLife}</TableCell>
                  <TableCell>
                    <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 shadow-md">
                      {sample.packagingScore}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{sample.date}</TableCell>
                  <TableCell>
                    <Badge className={
                      sample.risk === 'Low' 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 shadow-md'
                        : sample.risk === 'Medium' 
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 shadow-md'
                        : 'bg-gradient-to-r from-red-500 to-pink-500 text-white border-0 shadow-md'
                    }>
                      {sample.risk}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
