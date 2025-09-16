import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FileDown, Send } from "lucide-react";

export default function ReportsPage() {
    return (
        <>
            <Header 
                title="Reports & Complaints"
                subtitle="Submit fraud complaints and generate investigation reports"
            />
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Submit Fraud Complaint</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="txn-id">Transaction ID</Label>
                            <Input id="txn-id" placeholder="Enter transaction ID" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="user-id">User ID</Label>
                            <Input id="user-id" placeholder="Enter user ID" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Complaint Description</Label>
                            <Textarea id="description" placeholder="Describe the fraudulent activity..." rows={5} />
                        </div>
                        <Button className="w-full bg-sky-500 hover:bg-sky-600">
                            <Send className="mr-2 h-4 w-4" /> Submit Complaint
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Generate Reports</CardTitle>
                        <CardDescription>Generate comprehensive fraud investigation reports.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <h4 className="font-semibold">Daily Fraud Summary</h4>
                                <p className="text-sm text-muted-foreground">Overview of today&apos;s flagged transactions</p>
                            </div>
                            <Button variant="outline" size="icon"><FileDown className="h-4 w-4" /></Button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <h4 className="font-semibold">Weekly Risk Analysis</h4>
                                <p className="text-sm text-muted-foreground">Comprehensive weekly fraud patterns</p>
                            </div>
                            <Button variant="outline" size="icon"><FileDown className="h-4 w-4" /></Button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <h4 className="font-semibold">Custom Investigation Report</h4>
                                <p className="text-sm text-muted-foreground">Detailed analysis for specific cases</p>
                            </div>
                            <Button variant="outline" size="icon"><FileDown className="h-4 w-4" /></Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}