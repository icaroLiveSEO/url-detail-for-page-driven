import { AppSidebar } from '@/components/app-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import UrlDetails from '../url-details';

export default function Page() {
    return (
        <SidebarProvider>
            <div className="flex h-screen bg-gray-50">
                <AppSidebar />
                <SidebarInset className="flex-1 overflow-auto">
                    <div className="min-h-full bg-gray-50">
                        <UrlDetails />
                    </div>
                </SidebarInset>
            </div>
        </SidebarProvider>
    );
}
