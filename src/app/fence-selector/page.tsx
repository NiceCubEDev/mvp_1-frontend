import { FenceCalculator } from "@/components/calculator/FenceCalculator";

export default function FenceSelectorPage() {
  return (
    <section className="page-shell">
      <div className="section-heading">
        <p>Подбор заборов</p>
        <h1>Мастер предварительного расчета</h1>
        <span>
          Выберите тип ограждения, размеры и комплектацию. Backend пока отсутствует, поэтому смета строится на
          локальных mock-данных.
        </span>
      </div>
      <FenceCalculator />
    </section>
  );
}
