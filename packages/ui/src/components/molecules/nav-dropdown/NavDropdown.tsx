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

/**
 * A chapter navigation item that opens a menu of links.
 * The trigger and each link come from the caller.
 * The caret comes from `DropdownMenuTrigger`, so this molecule does not add one.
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
