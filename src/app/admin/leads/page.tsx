import { AdminTable } from "@/components/admin/AdminTable";

const mockLeads = [
  ["lead-1201", "Покупатель", "+7 900 000-11-22", "Профнастил, 84 м", "Новая"],
  ["lead-1202", "Монтажная компания", "+7 900 000-33-44", "Жалюзи Milan Slim, 52 м", "В работе"],
  ["lead-1203", "Частный дом", "+7 900 000-55-66", "Панельные секции, 120 м", "Нужно уточнить"],
];

export default function LeadsAdminPage() {
  return (
    <section className="page-shell">
      <AdminTable
        caption="Заявки"
        columns={["ID", "Клиент", "Телефон", "Расчет", "Статус"]}
        rows={mockLeads}
        title="Входящие обращения"
      />
    </section>
  );
}
