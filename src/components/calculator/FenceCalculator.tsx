"use client";

import { useMemo, useState } from "react";
import { calculateFenceEstimate, createLead, createPdfRequest } from "@/lib/api/fence";
import { fenceCatalog } from "@/lib/mock-data/catalog";
import { formatCurrency, formatNumber, stockLabels, stockTone } from "@/lib/format";
import type { CalculationMode, FenceCalculationInput, FenceEstimate } from "@/types/fence";

const initialInput: FenceCalculationInput = {
  fenceTypeId: "prof-sheet",
  collectionId: "standard-c20",
  mode: "sides",
  sides: [18, 24, 18, 24],
  sectionsCount: 28,
  sectionWidth: 2.5,
  height: 2,
  postTypeId: "metal",
  coatingId: "polyester",
  colorId: "ral-7024",
  gates: 1,
  wickets: 1,
  includeInstall: false,
};

const cartStorageKey = "fencecalc:last-estimate";

function syncCollectionForType(input: FenceCalculationInput): FenceCalculationInput {
  const available = fenceCatalog.collections.filter((item) => item.fenceTypeId === input.fenceTypeId);
  if (available.some((item) => item.id === input.collectionId)) {
    return input;
  }
  const first = available[0];
  return {
    ...input,
    collectionId: first?.id ?? input.collectionId,
    height: first?.availableHeights[0] ?? input.height,
    sectionWidth: first?.sectionWidths[0] ?? input.sectionWidth,
  };
}

export function FenceCalculator() {
  const [input, setInput] = useState<FenceCalculationInput>(initialInput);
  const [estimate, setEstimate] = useState<FenceEstimate | null>(null);
  const [error, setError] = useState("");
  const [leadStatus, setLeadStatus] = useState("");
  const [pdfStatus, setPdfStatus] = useState("");

  const collections = useMemo(
    () => fenceCatalog.collections.filter((collection) => collection.fenceTypeId === input.fenceTypeId),
    [input.fenceTypeId],
  );
  const selectedCollection = collections.find((collection) => collection.id === input.collectionId);
  const totalLength =
    input.mode === "sides"
      ? input.sides.reduce((sum, side) => sum + Number(side || 0), 0)
      : input.sectionsCount * input.sectionWidth;
  const previewSections = Math.max(1, Math.ceil(totalLength / input.sectionWidth));

  const updateInput = <K extends keyof FenceCalculationInput>(key: K, value: FenceCalculationInput[K]) => {
    setInput((current) => {
      const next = { ...current, [key]: value };
      return key === "fenceTypeId" ? syncCollectionForType(next) : next;
    });
    setError("");
    setLeadStatus("");
    setPdfStatus("");
  };

  const updateSide = (index: number, value: number) => {
    setInput((current) => ({
      ...current,
      sides: current.sides.map((side, sideIndex) => (sideIndex === index ? value : side)),
    }));
    setError("");
  };

  const validate = () => {
    if (!input.fenceTypeId || !input.collectionId) return "Выберите тип забора и коллекцию.";
    if (input.sectionWidth <= 0) return "Ширина секции должна быть больше нуля.";
    if (input.height <= 0) return "Выберите допустимую высоту.";
    if (input.mode === "sides" && input.sides.some((side) => side <= 0)) {
      return "Все стороны участка должны быть больше нуля.";
    }
    if (input.mode === "sections" && input.sectionsCount <= 0) {
      return "Количество секций должно быть больше нуля.";
    }
    return "";
  };

  const handleCalculate = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setEstimate(null);
      return;
    }
    const result = await calculateFenceEstimate(input);
    setEstimate(result);
    setLeadStatus("");
    setPdfStatus("");
  };

  const handleAddToCart = () => {
    if (!estimate) return;
    window.localStorage.setItem(cartStorageKey, JSON.stringify(estimate));
    setLeadStatus("Расчет сохранен в корзине как черновик заказа.");
  };

  const handleLead = async () => {
    if (!estimate) return;
    const result = await createLead({
      name: "Покупатель",
      phone: "+7 000 000-00-00",
      comment: "Mock-заявка из мастера подбора.",
      estimateId: estimate.id,
    });
    setLeadStatus(result.message);
  };

  const handlePdf = async () => {
    if (!estimate) return;
    const result = await createPdfRequest(estimate.id);
    setPdfStatus(result.message);
  };

  return (
    <div className="calculator-shell">
      <aside className="calc-rail" aria-label="Схема шагов">
        {["Тип", "Метраж", "Опции", "Смета"].map((step, index) => (
          <div className="rail-step" key={step}>
            <span>{index + 1}</span>
            <strong>{step}</strong>
          </div>
        ))}
      </aside>

      <div className="calc-workspace">
        <section className="calc-section">
          <div className="section-heading compact">
            <p>Шаг 1</p>
            <h2>Тип ограждения и коллекция</h2>
          </div>
          <div className="choice-grid">
            {fenceCatalog.fenceTypes.map((type) => (
              <button
                className={input.fenceTypeId === type.id ? "choice-card active" : "choice-card"}
                key={type.id}
                onClick={() => updateInput("fenceTypeId", type.id)}
                type="button"
              >
                <span className="choice-accent" style={{ backgroundColor: type.accent }} />
                <strong>{type.name}</strong>
                <small>{type.description}</small>
              </button>
            ))}
          </div>
          <label className="field">
            <span>Коллекция</span>
            <select value={input.collectionId} onChange={(event) => updateInput("collectionId", event.target.value)}>
              {collections.map((collection) => (
                <option key={collection.id} value={collection.id}>
                  {collection.name}
                </option>
              ))}
            </select>
          </label>
          {selectedCollection ? <p className="helper">{selectedCollection.description}</p> : null}
        </section>

        <section className="calc-section">
          <div className="section-heading compact">
            <p>Шаг 2</p>
            <h2>Размеры участка</h2>
          </div>
          <div className="segmented">
            {(["sides", "sections"] as CalculationMode[]).map((mode) => (
              <button
                className={input.mode === mode ? "active" : ""}
                key={mode}
                onClick={() => updateInput("mode", mode)}
                type="button"
              >
                {mode === "sides" ? "По сторонам" : "По секциям"}
              </button>
            ))}
          </div>

          {input.mode === "sides" ? (
            <div className="side-grid">
              {input.sides.map((side, index) => (
                <label className="field" key={`side-${index}`}>
                  <span>Сторона {index + 1}, м</span>
                  <input min="0" step="0.5" type="number" value={side} onChange={(event) => updateSide(index, Number(event.target.value))} />
                </label>
              ))}
            </div>
          ) : (
            <label className="field">
              <span>Количество секций</span>
              <input
                min="1"
                type="number"
                value={input.sectionsCount}
                onChange={(event) => updateInput("sectionsCount", Number(event.target.value))}
              />
            </label>
          )}

          <div className="side-grid">
            <label className="field">
              <span>Ширина секции, м</span>
              <select value={input.sectionWidth} onChange={(event) => updateInput("sectionWidth", Number(event.target.value))}>
                {(selectedCollection?.sectionWidths ?? [2.5]).map((width) => (
                  <option key={width} value={width}>
                    {width}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Высота, м</span>
              <select value={input.height} onChange={(event) => updateInput("height", Number(event.target.value))}>
                {(selectedCollection?.availableHeights ?? [2]).map((height) => (
                  <option key={height} value={height}>
                    {height}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="calc-section">
          <div className="section-heading compact">
            <p>Шаг 3</p>
            <h2>Комплектация</h2>
          </div>
          <div className="side-grid">
            <label className="field">
              <span>Столбы</span>
              <select value={input.postTypeId} onChange={(event) => updateInput("postTypeId", event.target.value)}>
                {fenceCatalog.postTypes.map((post) => (
                  <option key={post.id} value={post.id}>
                    {post.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Покрытие</span>
              <select value={input.coatingId} onChange={(event) => updateInput("coatingId", event.target.value)}>
                {fenceCatalog.coatings.map((coating) => (
                  <option key={coating.id} value={coating.id}>
                    {coating.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Цвет</span>
              <select value={input.colorId} onChange={(event) => updateInput("colorId", event.target.value)}>
                {fenceCatalog.colors.map((color) => (
                  <option key={color.id} value={color.id}>
                    {color.name} · {color.ral}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Ворота</span>
              <input min="0" type="number" value={input.gates} onChange={(event) => updateInput("gates", Number(event.target.value))} />
            </label>
            <label className="field">
              <span>Калитки</span>
              <input min="0" type="number" value={input.wickets} onChange={(event) => updateInput("wickets", Number(event.target.value))} />
            </label>
            <label className="check-field">
              <input checked={input.includeInstall} type="checkbox" onChange={(event) => updateInput("includeInstall", event.target.checked)} />
              <span>Добавить монтаж в предварительную смету</span>
            </label>
          </div>
        </section>
      </div>

      <aside className="estimate-panel">
        <div className="blueprint">
          {Array.from({ length: Math.min(previewSections, 16) }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
        <p className="eyebrow">Предпросмотр</p>
        <h2>{formatNumber(totalLength)} м периметра</h2>
        <dl className="metric-list">
          <div>
            <dt>Секций</dt>
            <dd>{previewSections}</dd>
          </div>
          <div>
            <dt>Столбов</dt>
            <dd>{previewSections + 1 + input.gates * 2 + input.wickets}</dd>
          </div>
          <div>
            <dt>Ворота / калитки</dt>
            <dd>
              {input.gates} / {input.wickets}
            </dd>
          </div>
        </dl>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="primary-button full" onClick={handleCalculate} type="button">
          Рассчитать смету
        </button>

        {estimate ? (
          <div className="estimate-result">
            <p className="eyebrow">Итого предварительно</p>
            <strong className="price">{formatCurrency(estimate.total)}</strong>
            <p>{estimate.note}</p>
            <div className="line-items">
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
            <div className="action-row">
              <button className="secondary-button" onClick={handleAddToCart} type="button">
                В корзину
              </button>
              <button className="secondary-button" onClick={handleLead} type="button">
                Отправить
              </button>
              <button className="secondary-button" onClick={handlePdf} type="button">
                PDF
              </button>
            </div>
            {leadStatus ? <p className="helper success">{leadStatus}</p> : null}
            {pdfStatus ? <p className="helper warning-text">{pdfStatus}</p> : null}
          </div>
        ) : null}
      </aside>
    </div>
  );
}
