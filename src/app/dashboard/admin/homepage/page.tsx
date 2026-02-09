'use client';
import { HomepageEditor } from "@/components/admin/homepage-editor";
import { LayoutTemplate } from "lucide-react";

export default function AdminHomepageManagementPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <LayoutTemplate className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Homepage Content</h1>
                    <p className="text-muted-foreground mt-1">
                        Manage testimonials and featured categories displayed on the public homepage.
                    </p>
                </div>
            </div>
            <HomepageEditor />
        </div>
    );
}
