import { AdminTable } from "@/components/admin/AdminTable";
import { fenceCatalog } from "@/lib/mock-data/catalog";
import { formatCurrency } from "@/lib/format";

export default function CatalogAdminPage() {
  return (
    <section className="page-shell">
      <AdminTable
        caption="Админка"
        columns={["Тип", "Описание", "Параметры"]}
        rows={fenceCatalog.fenceTypes.map((type) => [type.name, type.description, type.parameters.join(", ")])}
        title="Типы заборов"
      />
      <AdminTable
        caption="Справочник"
        columns={["Коллекция", "Тип", "Базовая цена", "Высоты"]}
        rows={fenceCatalog.collections.map((collection) => [
          collection.name,
          fenceCatalog.fenceTypes.find((type) => type.id === collection.fenceTypeId)?.name ?? "—",
          formatCurrency(collection.basePricePerMeter),
          collection.availableHeights.join(", "),
        ])}
        title="Коллекции"
      />
    </section>
  );
}
