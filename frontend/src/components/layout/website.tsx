
import { ReactNode } from "react";
import { Header } from "@/components/website/header";

export interface WebsiteLayoutProps {
  children: ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
}

export const WebsiteLayout = ({
  children,
  showHeader = true,
  showFooter = true,
}: WebsiteLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      {showHeader && <Header />}

      <main>{children}</main>

      {showFooter && (
        <footer className="mt-8 border-t bg-muted/50 pt-8">
          <div className="mx-auto max-w-7xl px-4">
            <h4 className="mb-3 font-semibold">
              Python Training Ranchi
            </h4>
            <p className="text-sm text-muted-foreground">
              Comprehensive Python programming courses for all skill levels.
            </p>

            <div className="mt-6 border-t py-6 text-sm text-muted-foreground">
              © 2026 Python Training Ranchi. All rights reserved.
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};
