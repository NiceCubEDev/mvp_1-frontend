import Link from "next/link";
import { FenceTypeGrid } from "@/components/catalog/FenceTypeGrid";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Расчет заборов без backend</p>
          <h1>Магазин-калькулятор, который считает периметр как монтажная схема.</h1>
          <p>
            Рабочий frontend MVP для подбора профнастила, штакетника, модульных ограждений, жалюзи и
            панельных секций. Пока все цены, остатки и заявки работают на mock-данных.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" href="/fence-selector">
              Подобрать забор
            </Link>
            <Link className="secondary-button" href="/about">
              Как это работает
            </Link>
          </div>
        </div>
        <div className="hero-board" aria-label="Схема периметра">
          <div className="board-ruler">
            {Array.from({ length: 11 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>
          <div className="plot-outline">
            <span className="plot-label top">24 м</span>
            <span className="plot-label right">18 м</span>
            <span className="plot-label bottom">ворота 4 м</span>
            <span className="plot-label left">18 м</span>
          </div>
          <div className="board-total">
            <span>Предварительно</span>
            <strong>от 184 000 ₽</strong>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p>Каталог MVP</p>
          <h2>Типы ограждений, под которые заложены разные профили расчета</h2>
        </div>
        <FenceTypeGrid />
      </section>

      <section className="content-section split">
        <div>
          <p className="eyebrow">Что уже есть</p>
          <h2>Frontend показывает будущий рабочий поток магазина</h2>
        </div>
        <div className="feature-list">
          <article>
            <strong>Мастер расчета</strong>
            <p>Выбор типа, коллекции, размеров, столбов, покрытия, цвета, ворот и калиток.</p>
          </article>
          <article>
            <strong>Смета и наличие</strong>
            <p>Материалы группируются, позиции получают статусы наличия, итог сохраняется в корзину.</p>
          </article>
          <article>
            <strong>Задел под админку</strong>
            <p>Каталог, цены, остатки и заявки вынесены в отдельные страницы для будущего backend.</p>
          </article>
        </div>
      </section>

      <section className="content-section faq">
        <div className="section-heading">
          <p>FAQ</p>
          <h2>Ограничения текущего прототипа</h2>
        </div>
        <details open>
          <summary>Это точная стоимость?</summary>
          <p>Нет. Расчет предварительный и использует mock-формулу до подключения реальных прайсов и правил.</p>
        </details>
        <details>
          <summary>Можно ли скачать PDF?</summary>
          <p>Кнопка есть, но генерация PDF появится после backend-сервиса.</p>
        </details>
        <details>
          <summary>Корзина уже оформляет заказ?</summary>
          <p>Пока это черновик расчета и форма заявки менеджеру без оплаты.</p>
        </details>
      </section>
    </>
  );
}
