import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/store";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { courses } from "@/lib/mock-data";
import { Camera } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/profile")({ component: ProfilePage });

function ProfilePage() {
  const user = useAuth((s) => s.user)!;
  return (
    <div className="max-w-4xl">
      <PageHeader title="Profile" subtitle="Manage your account and preferences" />
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6 card-shadow text-center">
          <div className="relative inline-block">
            <Avatar className="size-24 mx-auto">
              <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground text-2xl font-bold">
                {user.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
              </AvatarFallback>
            </Avatar>
            <button className="absolute bottom-0 right-0 size-8 rounded-full bg-primary text-primary-foreground grid place-items-center hover:scale-105 transition-transform">
              <Camera className="size-4" />
            </button>
          </div>
          <h2 className="text-xl font-bold mt-4">{user.name}</h2>
          <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
          <div className="grid grid-cols-3 gap-2 mt-6 text-center">
            <div><div className="text-lg font-bold">{courses.length}</div><div className="text-[10px] label-caption text-muted-foreground">Courses</div></div>
            <div><div className="text-lg font-bold">12</div><div className="text-[10px] label-caption text-muted-foreground">Submitted</div></div>
            <div><div className="text-lg font-bold">88%</div><div className="text-[10px] label-caption text-muted-foreground">Avg score</div></div>
          </div>
        </Card>
        <Card className="lg:col-span-2 p-6 card-shadow">
          <h3 className="font-bold">Account info</h3>
          <form onSubmit={(e) => { e.preventDefault(); toast.success("Profile updated"); }} className="space-y-4 mt-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue={user.name} /></div>
              <div className="space-y-1.5"><Label>Email</Label><Input defaultValue={user.email} /></div>
              <div className="space-y-1.5"><Label>Phone</Label><Input placeholder="+1 555 0100" /></div>
              <div className="space-y-1.5"><Label>Location</Label><Input placeholder="San Francisco, CA" /></div>
            </div>
            <div className="space-y-1.5"><Label>Bio</Label>
              <textarea rows={3} className="w-full rounded-md border px-3 py-2 text-sm bg-background" placeholder="Tell us about yourself…" /></div>
            <div className="flex justify-end"><Button type="submit">Save changes</Button></div>
          </form>
          <div className="border-t mt-6 pt-6">
            <h3 className="font-bold">Change password</h3>
            <div className="grid sm:grid-cols-3 gap-4 mt-4">
              <div className="space-y-1.5"><Label>Current</Label><Input type="password" /></div>
              <div className="space-y-1.5"><Label>New</Label><Input type="password" /></div>
              <div className="space-y-1.5"><Label>Confirm</Label><Input type="password" /></div>
            </div>
            <div className="flex justify-end mt-4"><Button variant="outline">Update password</Button></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
