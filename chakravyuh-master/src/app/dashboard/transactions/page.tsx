import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Filter, RefreshCw, Upload, Search, Eye } from "lucide-react";
import { transactions } from "@/lib/data";

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Flagged':
            return <Badge variant="destructive">Flagged</Badge>;
        case 'Safe':
            return <Badge className="bg-green-500 text-white hover:bg-green-600">Safe</Badge>;
        case 'Under Review':
            return <Badge variant="secondary" className="bg-yellow-400 text-black hover:bg-yellow-500">Under Review</Badge>;
        default:
            return <Badge>{status}</Badge>;
    }
}

export default function TransactionsPage() {
    return (
        <>
            {/* Responsive Header Section */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-black-400">
                        Transaction Monitor
                    </h1>
                    <p className="text-muted-foreground">
                        Real-time analysis of UPI transactions and risk assessment
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline"><RefreshCw className="mr-2 h-4 w-4" /> Refresh</Button>
                    <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> Export</Button>
                </div>
            </div>

            {/* Search and Filter Bar */}
            <div className="p-4 border rounded-lg mb-4">
                 <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="relative w-full md:max-w-md">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by Transaction ID, User ID, or Location..." className="pl-8" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Show Filters</Button>
                        <Button variant="outline" className="hidden md:flex"><RefreshCw className="mr-2 h-4 w-4" /> Refresh</Button>
                        <Button className="hidden md:flex"><Upload className="mr-2 h-4 w-4" /> Export</Button>
                    </div>
                </div>
            </div>
            
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                <span>Showing 5 of 5 transactions</span>
                <div className="flex items-center gap-2">
                    <label>Sort by:</label>
                    <Button variant="ghost" className="pl-2 pr-1">Latest First <span className="text-xs">▼</span></Button>
                </div>
            </div>

            {/* Data Table Card with Responsive Scrolling */}
            <Card>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Transaction ID</TableHead>
                                <TableHead>User ID</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead>Mode</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead className="text-center">Risk Score</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactions.map((tx) => (
                                <TableRow key={tx.id}>
                                    <TableCell className="font-medium">{tx.id}</TableCell>
                                    <TableCell>{tx.userId}</TableCell>
                                    <TableCell className="text-right">₹{tx.amount.toLocaleString()}</TableCell>
                                    <TableCell>{tx.mode}</TableCell>
                                    <TableCell>{tx.location}</TableCell>
                                    <TableCell className="text-center font-semibold" style={{ color: tx.riskScore > 75 ? '#ef4444' : tx.riskScore > 50 ? '#f59e0b' : '#22c55e' }}>{tx.riskScore}</TableCell>
                                    <TableCell>{getStatusBadge(tx.status)}</TableCell>
                                    <TableCell>{tx.timestamp}</TableCell>
                                    <TableCell><Button variant="ghost" size="icon"><Eye className="h-4 w-4" /></Button></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </Card>

            {/* Pagination Controls */}
             <Pagination className="mt-4">
                <PaginationContent>
                    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
                    <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
                    <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
                    <PaginationItem><PaginationNext href="#" /></PaginationItem>
                </PaginationContent>
            </Pagination>
        </>
    );
}