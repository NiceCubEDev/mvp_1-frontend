import { AdminTable } from "@/components/admin/AdminTable";
import { fenceCatalog } from "@/lib/mock-data/catalog";
import { formatCurrency, stockLabels } from "@/lib/format";

export default function PricesAdminPage() {
  return (
    <section className="page-shell">
      <AdminTable
        caption="Mock БД"
        columns={["Артикул", "Позиция", "Группа", "Цена", "Остаток", "Статус"]}
        rows={fenceCatalog.inventory.map((item) => [
          item.sku,
          item.name,
          item.group,
          formatCurrency(item.price),
          `${item.stock} ${item.unit}`,
          stockLabels[item.stockStatus],
        ])}
        title="Цены и остатки"
      />
      <AdminTable
        caption="Коэффициенты"
        columns={["Покрытие", "Коэффициент", "Описание"]}
        rows={fenceCatalog.coatings.map((coating) => [coating.name, coating.coefficient, coating.description])}
        title="Покрытия"
      />
    </section>
  );
}
