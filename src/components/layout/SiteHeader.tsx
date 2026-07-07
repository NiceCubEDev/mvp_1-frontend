import Link from "next/link";

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О нас" },
  { href: "/fence-selector", label: "Подбор заборов" },
  { href: "/cart", label: "Корзина" },
  { href: "/admin", label: "Админка" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="На главную">
        <span className="brand-mark" aria-hidden="true">
          F
        </span>
        <span>
          Fence<span>Calc</span>
        </span>
      </Link>
      <nav className="site-nav" aria-label="Основная навигация">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
