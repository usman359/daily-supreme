"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { navCategories } from "@/lib/portal-content";
import { cn } from "@/lib/utils";

export function CategoryNav() {
  return (
    <div className="border-y border-border bg-muted/50">
      <div className="mx-auto flex max-w-7xl justify-end overflow-x-auto px-2 sm:px-4">
        <NavigationMenu viewport={false} className="max-w-none">
          <NavigationMenuList className="flex flex-nowrap justify-end gap-0 sm:flex-wrap">
            {navCategories.map((item) => (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuLink asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "rounded-none px-3 py-2.5 text-sm sm:text-base"
                    )}
                  >
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  );
}
