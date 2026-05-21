"use client";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        title="Settings"
        description="Configure your studio brand, integrations and notifications."
      />
      <Tabs defaultValue="business" className="space-y-4">
        <TabsList>
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="business">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Business profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="grid gap-2">
                <Label htmlFor="bname">Studio name</Label>
                <Input id="bname" defaultValue="Aperture Photo Studio" />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="email">Contact email</Label>
                  <Input id="email" defaultValue="hello@aperture.studio" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" defaultValue="(512) 555-0142" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="bio">Public bio</Label>
                <Textarea
                  id="bio"
                  rows={3}
                  defaultValue="A boutique real-estate photography studio serving Austin, Brooklyn and Seattle."
                />
              </div>
              <div className="flex justify-end">
                <Button disabled>Save changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branding">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Delivery page branding</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="grid gap-2">
                <Label>Accent color</Label>
                <div className="flex items-center gap-2">
                  {["#0a0a0a", "#1e40af", "#7c2d12", "#065f46", "#831843"].map(
                    (c) => (
                      <button
                        key={c}
                        className="size-7 rounded-full ring-2 ring-offset-2 ring-offset-background ring-transparent hover:ring-foreground"
                        style={{ background: c }}
                      />
                    ),
                  )}
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Logo</Label>
                <div className="flex items-center justify-center rounded-md border border-dashed py-10 text-sm text-muted-foreground">
                  Drop a PNG or SVG logo here
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Email & SMS</CardTitle>
            </CardHeader>
            <CardContent className="divide-y p-0">
              {[
                "New booking received",
                "Photographer schedule conflict",
                "Invoice paid",
                "Invoice overdue",
                "Media delivered to client",
              ].map((label, i) => (
                <div
                  key={label}
                  className="flex items-center justify-between py-3 px-6"
                >
                  <p className="text-sm">{label}</p>
                  <Switch defaultChecked={i !== 4} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Connections</CardTitle>
            </CardHeader>
            <CardContent className="divide-y p-0">
              {[
                { name: "Stripe", state: "Not connected" },
                { name: "QuickBooks", state: "Not connected" },
                { name: "Google Calendar", state: "Not connected" },
                { name: "Twilio SMS", state: "Not connected" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between py-4 px-6"
                >
                  <div>
                    <p className="text-sm font-medium">{row.name}</p>
                    <p className="text-xs text-muted-foreground">{row.state}</p>
                  </div>
                  <Button variant="outline" size="sm" disabled>
                    Connect
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
