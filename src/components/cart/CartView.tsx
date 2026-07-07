"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createLead } from "@/lib/api/fence";
import { formatCurrency, formatNumber, stockLabels, stockTone } from "@/lib/format";
import type { FenceEstimate } from "@/types/fence";

const cartStorageKey = "fencecalc:last-estimate";

export function CartView() {
  const [estimate, setEstimate] = useState<FenceEstimate | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const raw = window.localStorage.getItem(cartStorageKey);
    if (raw) {
      window.setTimeout(() => setEstimate(JSON.parse(raw) as FenceEstimate), 0);
    }
  }, []);

  const handleLead = async () => {
    if (!estimate) return;
    if (!name.trim() || !phone.trim()) {
      setStatus("Укажите имя и телефон, чтобы отправить заявку менеджеру.");
      return;
    }
    const result = await createLead({
      name,
      phone,
      comment,
      estimateId: estimate.id,
    });
    setStatus(result.message);
  };

  if (!estimate) {
    return (
      <section className="empty-state">
        <p className="eyebrow">Корзина</p>
        <h1>Здесь появится последний расчет</h1>
        <p>Сейчас корзина работает как черновик заказа. Пройдите подбор, рассчитайте смету и добавьте ее сюда.</p>
        <Link className="primary-button" href="/fence-selector">
          Перейти к подбору
        </Link>
      </section>
    );
  }

  return (
    <div className="cart-layout">
      <section className="cart-summary">
        <p className="eyebrow">Черновик заказа</p>
        <h1>
          {estimate.fenceTypeName}: {estimate.collectionName}
        </h1>
        <dl className="metric-list horizontal">
          <div>
            <dt>Периметр</dt>
            <dd>{formatNumber(estimate.totalLength)} м</dd>
          </div>
          <div>
            <dt>Секции</dt>
            <dd>{estimate.sections}</dd>
          </div>
          <div>
            <dt>Столбы</dt>
            <dd>{estimate.posts}</dd>
          </div>
          <div>
            <dt>Стоимость</dt>
            <dd>{formatCurrency(estimate.total)}</dd>
          </div>
        </dl>
        <div className="line-items expanded">
          {estimate.lineItems.map((item) => (
            <div className="line-item" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <span>
                  {item.quantity} {item.unit} · {item.group}
                </span>
              </div>
              <div>
                <span className={`stock ${stockTone[item.stockStatus]}`}>{stockLabels[item.stockStatus]}</span>
                <strong>{formatCurrency(item.total)}</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      <aside className="lead-card">
        <p className="eyebrow">Заявка менеджеру</p>
        <h2>Отправить расчет</h2>
        <label className="field">
          <span>Имя</span>
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label className="field">
          <span>Телефон</span>
          <input value={phone} onChange={(event) => setPhone(event.target.value)} />
        </label>
        <label className="field">
          <span>Комментарий</span>
          <textarea value={comment} onChange={(event) => setComment(event.target.value)} rows={4} />
        </label>
        <button className="primary-button full" onClick={handleLead} type="button">
          Отправить менеджеру
        </button>
        <Link className="secondary-button full center" href="/fence-selector">
          Изменить расчет
        </Link>
        {status ? <p className="helper warning-text">{status}</p> : null}
      </aside>
    </div>
  );
}
