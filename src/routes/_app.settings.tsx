import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/settings")({ component: SettingsPage });

function SettingsPage() {
  return (
    <div className="max-w-3xl">
      <PageHeader title="Settings" subtitle="Configure platform behavior" />
      <Card className="p-6 card-shadow space-y-6">
        <Section label="General">
          <Field label="Platform name"><Input defaultValue="Lumen LMS" /></Field>
          <Field label="Support email"><Input defaultValue="support@lumen.io" /></Field>
        </Section>
        <Section label="Features">
          <Toggle label="Course approval workflow" desc="Require admin approval before courses are published" />
          <Toggle label="Email notifications" desc="Send transactional emails to users" defaultChecked />
          <Toggle label="Public course catalog" desc="Allow non-authenticated users to browse" />
        </Section>
        <Section label="Security">
          <Toggle label="Two-factor authentication" desc="Require 2FA for all admin accounts" defaultChecked />
          <Toggle label="Session timeout" desc="Auto sign-out after 30 minutes of inactivity" />
        </Section>
        <div className="flex justify-end pt-2">
          <Button onClick={() => toast.success("Settings saved")}>Save settings</Button>
        </div>
      </Card>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="label-caption text-muted-foreground mb-3">{label}</div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label>{label}</Label>{children}</div>;
}
function Toggle({ label, desc, defaultChecked }: { label: string; desc: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-muted/30">
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
