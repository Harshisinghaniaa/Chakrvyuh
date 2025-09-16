import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your dashboard, alerts, and security preferences.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Enter your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">About</Label>
              <Textarea id="bio" placeholder="Short bio or team notes" />
            </div>
            <Button className="mt-2">Save Profile</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alert Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="threshold">Suspicion Score Threshold</Label>
              <Input id="threshold" type="number" min={0} max={100} placeholder="e.g., 75" />
              <p className="text-xs text-muted-foreground">Transactions with score above this value will trigger alerts.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="channels">Notification Channels</Label>
              <Input id="channels" placeholder="e.g., Email, Quantum, Webhook" />
            </div>
            <Button className="mt-2">Save Alert Settings</Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="apikey">API Key</Label>
              <Input id="apikey" type="password" placeholder="••••••••••" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="webhook">Webhook URL</Label>
              <Input id="webhook" type="url" placeholder="https://example.com/webhook" />
            </div>
            <Button className="mt-2" variant="default">Update Security</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 