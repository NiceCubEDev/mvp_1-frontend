import Link from "next/link";

const adminLinks = [
  {
    href: "/admin/catalog",
    title: "Справочники",
    description: "Типы заборов, коллекции, цвета, покрытия, столбы и комплектующие.",
  },
  {
    href: "/admin/prices",
    title: "Цены и остатки",
    description: "Mock-таблица цен, единиц измерения, складских остатков и доступности.",
  },
  {
    href: "/admin/leads",
    title: "Заявки",
    description: "Пример будущего списка расчетов и обращений менеджеру.",
  },
];

export default function AdminPage() {
  return (
    <section className="page-shell">
      <div className="section-heading">
        <p>Админка</p>
        <h1>Frontend-прототип управления MVP</h1>
        <span>Страницы показывают будущую структуру управления, но пока не сохраняют изменения на сервере.</span>
      </div>
      <div className="admin-grid">
        {adminLinks.map((link) => (
          <Link className="admin-link" href={link.href} key={link.href}>
            <strong>{link.title}</strong>
            <span>{link.description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
