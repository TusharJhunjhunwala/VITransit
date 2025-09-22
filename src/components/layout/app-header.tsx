import Link from "next/link";
import { Button } from "../ui/button";
import { AgentRegistrationForm } from "./agent-registration-form";
import { LogoIcon } from "../icons/logo-icon";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <LogoIcon className="w-10 h-10 text-primary" />
              <span className="text-xl font-bold tracking-tight text-foreground font-headline">
                VITransit
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-1 bg-muted rounded-full"></div>
            <div className="w-4 h-1 bg-accent rounded-full"></div>
            <div className="w-8 h-1 bg-primary rounded-full"></div>
          </div>
        </div>
      </div>
    </header>
  );
}
