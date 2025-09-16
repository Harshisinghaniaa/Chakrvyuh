import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Users, ChevronsRight, Server } from "lucide-react";

export default function TimelinePage() {
    return (
        <>
            <Header
                title="Fraud Timeline & Analysis"
                subtitle="Visualize fraud patterns and transaction flows"
            />
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Fraud Flow Analysis</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-around p-8">
                    <div className="flex flex-col items-center gap-2">
                        <div className="p-4 rounded-full bg-green-100 text-green-700">
                            <User className="h-8 w-8" />
                        </div>
                        <span className="font-semibold">Victim</span>
                        <span className="text-sm text-muted-foreground">USER123</span>
                    </div>
                    <ChevronsRight className="h-8 w-8 text-muted-foreground mx-4" />
                    <div className="flex flex-col items-center gap-2">
                        <div className="p-4 rounded-full bg-yellow-100 text-yellow-700">
                            <Users className="h-8 w-8" />
                        </div>
                        <span className="font-semibold">Mule Account</span>
                        <span className="text-sm text-muted-foreground">USER456</span>
                    </div>
                    <ChevronsRight className="h-8 w-8 text-muted-foreground mx-4" />
                    <div className="flex flex-col items-center gap-2">
                        <div className="p-4 rounded-full bg-red-100 text-red-700 border-2 border-red-500 shadow-lg shadow-red-500/50">
                            <Server className="h-8 w-8" />
                        </div>
                        <span className="font-semibold">Master Account</span>
                        <span className="text-sm text-muted-foreground">USER789</span>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Transaction Timeline</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-start justify-between p-3 rounded-lg border">
                        <div className="flex gap-4">
                            <div className="font-mono text-sm text-muted-foreground">14:30:15</div>
                            <div>
                                <h4 className="font-semibold">Initial transaction flagged</h4>
                                <p className="text-sm text-muted-foreground">Amount: ₹50,000</p>
                            </div>
                        </div>
                        <Badge variant="destructive">CRITICAL</Badge>
                    </div>
                     <div className="flex items-start justify-between p-3 rounded-lg border">
                        <div className="flex gap-4">
                            <div className="font-mono text-sm text-muted-foreground">14:28:42</div>
                            <div>
                                <h4 className="font-semibold">Unusual location detected</h4>
                                <p className="text-sm text-muted-foreground">Amount: ₹25,000</p>
                            </div>
                        </div>
                        <Badge className="bg-orange-500 text-white hover:bg-orange-600">HIGH</Badge>
                    </div>
                     <div className="flex items-start justify-between p-3 rounded-lg border">
                        <div className="flex gap-4">
                            <div className="font-mono text-sm text-muted-foreground">14:25:39</div>
                            <div>
                                <h4 className="font-semibold">Rapid transaction sequence</h4>
                                <p className="text-sm text-muted-foreground">Amount: ₹15,000</p>
                            </div>
                        </div>
                        <Badge variant="secondary" className="bg-yellow-400 text-black hover:bg-yellow-500">MEDIUM</Badge>
                    </div>
                </CardContent>
            </Card>
        </>
    );
}