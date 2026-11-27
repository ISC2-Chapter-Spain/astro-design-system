import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../atoms/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../../atoms/navigation-menu";
import { navigationMenuTriggerStyle } from "../../atoms/navigation-menu/types";
import { type NavDropdownProps, navDropdownVariants } from "./types";

function ChevronMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="relative ml-1 h-3 w-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/**
 * A chapter navigation item that opens a menu of links.
 * The trigger and each link come from the caller.
 */
export function NavDropdown({ label, items, className }: NavDropdownProps) {
  return (
    <div
      data-slot="nav-dropdown"
      className={navDropdownVariants({ className })}
    >
      <NavigationMenu aria-label={label}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                className={navigationMenuTriggerStyle()}
                type="button"
              >
                {label}
                <ChevronMark />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {items.map((item, index) => (
                  <DropdownMenuItem key={`${item.href}-${index}`} asChild>
                    <a href={item.href}>{item.label}</a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
