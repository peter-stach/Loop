import {
  Activity,
  ArrowLeftRight,
  Building2,
  Coins,
  CreditCard,
  Gift,
  History,
  House,
  Layers,
  LayoutDashboard,
  MapPin,
  Settings,
  ShieldCheck,
  Store,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Environment = "admin" | "business" | "customer";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavSection {
  label?: string;
  items: NavItem[];
}

export const environments: Record<
  Environment,
  { label: string; description: string; href: string; icon: LucideIcon }
> = {
  admin: {
    label: "LOOP Admin",
    description: "Platform administration",
    href: "/admin",
    icon: ShieldCheck,
  },
  business: {
    label: "Business Portal",
    description: "Kaffee Morgenrot",
    href: "/business",
    icon: Store,
  },
  customer: {
    label: "Customer Portal",
    description: "Lena Horváth",
    href: "/customer",
    icon: UserRound,
  },
};

export const adminNavigation: NavSection[] = [
  {
    items: [
      { title: "Overview", href: "/admin", icon: LayoutDashboard },
      { title: "Businesses", href: "/admin/businesses", icon: Building2 },
      { title: "Approvals", href: "/admin/approvals", icon: ShieldCheck },
      { title: "Customers", href: "/admin/customers", icon: Users },
    ],
  },
  {
    label: "Revenue & health",
    items: [
      { title: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
      { title: "Activity", href: "/admin/activity", icon: Activity },
    ],
  },
];

export const businessNavigation: NavSection[] = [
  { items: [{ title: "Overview", href: "/business", icon: LayoutDashboard }] },
  {
    label: "Loyalty",
    items: [
      { title: "Program & tiers", href: "/business/program", icon: Layers },
      { title: "Points & XP", href: "/business/points", icon: Coins },
      { title: "Rewards", href: "/business/rewards", icon: Gift },
    ],
  },
  {
    label: "Customers",
    items: [
      { title: "Customers", href: "/business/customers", icon: Users },
      { title: "Transactions", href: "/business/transactions", icon: ArrowLeftRight },
    ],
  },
  {
    label: "Organisation",
    items: [
      { title: "Locations", href: "/business/locations", icon: MapPin },
      { title: "Subscription", href: "/business/subscription", icon: CreditCard },
      { title: "Settings", href: "/business/settings", icon: Settings },
    ],
  },
];

export const customerNavigation: NavItem[] = [
  { title: "Home", href: "/customer", icon: House },
  { title: "Rewards", href: "/customer/rewards", icon: Gift },
  { title: "Activity", href: "/customer/activity", icon: History },
  { title: "Businesses", href: "/customer/businesses", icon: Store },
  { title: "Profile", href: "/customer/profile", icon: UserRound },
];

export function isActivePath(pathname: string, href: string) {
  const isRoot = href.split("/").filter(Boolean).length === 1;
  return isRoot ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export function findNavItem(pathname: string, sections: NavSection[]) {
  return sections.flatMap((section) => section.items).find((item) => isActivePath(pathname, item.href));
}
