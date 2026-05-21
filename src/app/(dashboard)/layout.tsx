import { SidebarNav } from "@/components/shell/sidebar-nav";
import { Topbar } from "@/components/shell/topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 border-r bg-sidebar text-sidebar-foreground p-3">
        <SidebarNav />
      </aside>
      <div className="flex flex-col flex-1 lg:pl-64">
        <Topbar />
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
