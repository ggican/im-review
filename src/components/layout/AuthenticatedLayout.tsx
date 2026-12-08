import { Outlet } from "react-router-dom";

import { AppChrome } from "@/components/layout/AppChrome";
import { GoogleGuard } from "@/components/layout/GoogleGuard";
import { TokenGuard } from "@/components/layout/TokenGuard";

/** Authenticated desktop shell: chrome + page content. */
export function AuthenticatedLayout() {
  return (
    <div className="bg-background text-on-background flex min-h-screen flex-col">
      <AppChrome />
      <TokenGuard />
      <GoogleGuard />
      <div className="mx-auto flex w-full max-w-[1140px] flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  );
}
