import { fenceCatalog } from "@/lib/mock-data/catalog";
import type {
  FenceCalculationInput,
  FenceCatalog,
  FenceEstimate,
  LeadRequest,
  LeadResult,
  StockStatus,
} from "@/types/fence";

const roundCurrency = (value: number) => Math.round(value / 10) * 10;

const getStatusByStock = (quantity: number, stock: number): StockStatus => {
  if (stock <= 0) return "preorder";
  if (stock < quantity) return "partial";
  return "in_stock";
};

export async function getFenceCatalog(): Promise<FenceCatalog> {
  return fenceCatalog;
}

export async function calculateFenceEstimate(input: FenceCalculationInput): Promise<FenceEstimate> {
  const collection = fenceCatalog.collections.find((item) => item.id === input.collectionId);
  const fenceType = fenceCatalog.fenceTypes.find((item) => item.id === input.fenceTypeId);
  const coating = fenceCatalog.coatings.find((item) => item.id === input.coatingId);
  const postType = fenceCatalog.postTypes.find((item) => item.id === input.postTypeId);
  const gate = fenceCatalog.accessories.find((item) => item.type === "gate");
  const wicket = fenceCatalog.accessories.find((item) => item.type === "wicket");
  const fasteners = fenceCatalog.accessories.find((item) => item.type === "hardware");

  if (!collection || !fenceType || !coating || !postType || !gate || !wicket || !fasteners) {
    throw new Error("Недостаточно данных каталога для расчета.");
  }

  const totalLength =
    input.mode === "sides"
      ? input.sides.reduce((sum, side) => sum + Number(side || 0), 0)
      : input.sectionsCount * input.sectionWidth;
  const sections = Math.max(1, Math.ceil(totalLength / input.sectionWidth));
  const posts = sections + 1 + input.gates * 2 + input.wickets;
  const materialPrice = roundCurrency(totalLength * collection.basePricePerMeter * coating.coefficient);
  const postPrice = roundCurrency(posts * postType.price);
  const gatePrice = input.gates * gate.price;
  const wicketPrice = input.wickets * wicket.price;
  const fastenerKits = Math.max(1, Math.ceil(sections / 8));
  const fastenerPrice = fastenerKits * fasteners.price;
  const installPrice = input.includeInstall ? roundCurrency(totalLength * 1100) : 0;

  const sectionInventory = fenceCatalog.inventory.find((item) => item.sku === "SEC-001");
  const postInventory = fenceCatalog.inventory.find((item) => item.sku === "POST-060");
  const railInventory = fenceCatalog.inventory.find((item) => item.sku === "RAIL-002");
  const fixInventory = fenceCatalog.inventory.find((item) => item.sku === "FIX-100");

  const lineItems = [
    {
      id: "sections",
      name: `${collection.name}, высота ${input.height} м`,
      group: "Секции",
      quantity: sections,
      unit: "шт",
      unitPrice: roundCurrency(materialPrice / sections),
      total: materialPrice,
      stockStatus: getStatusByStock(sections, sectionInventory?.stock ?? 0),
    },
    {
      id: "posts",
      name: postType.name,
      group: "Столбы",
      quantity: posts,
      unit: "шт",
      unitPrice: postType.price,
      total: postPrice,
      stockStatus: getStatusByStock(posts, postInventory?.stock ?? 0),
    },
    {
      id: "rails",
      name: "Лаги и доборные элементы",
      group: "Каркас",
      quantity: sections * 2,
      unit: "шт",
      unitPrice: railInventory?.price ?? 950,
      total: roundCurrency(sections * 2 * (railInventory?.price ?? 950)),
      stockStatus: getStatusByStock(sections * 2, railInventory?.stock ?? 0),
    },
    {
      id: "fasteners",
      name: fasteners.name,
      group: "Крепеж",
      quantity: fastenerKits,
      unit: "компл",
      unitPrice: fasteners.price,
      total: fastenerPrice,
      stockStatus: getStatusByStock(fastenerKits, fixInventory?.stock ?? 0),
    },
    {
      id: "gates",
      name: gate.name,
      group: "Ворота",
      quantity: input.gates,
      unit: "шт",
      unitPrice: gate.price,
      total: gatePrice,
      stockStatus: gate.stockStatus,
    },
    {
      id: "wickets",
      name: wicket.name,
      group: "Калитки",
      quantity: input.wickets,
      unit: "шт",
      unitPrice: wicket.price,
      total: wicketPrice,
      stockStatus: wicket.stockStatus,
    },
    {
      id: "install",
      name: "Монтажные работы",
      group: "Монтаж",
      quantity: input.includeInstall ? totalLength : 0,
      unit: "м",
      unitPrice: 1100,
      total: installPrice,
      stockStatus: "in_stock" as const,
    },
  ].filter((item) => item.quantity > 0);

  const total = lineItems.reduce((sum, item) => sum + item.total, 0);

  return {
    id: `calc-${Date.now()}`,
    createdAt: new Date().toISOString(),
    input,
    fenceTypeName: fenceType.name,
    collectionName: collection.name,
    totalLength,
    sections,
    posts,
    total,
    lineItems,
    note: "Предварительная смета на mock-данных. Финальные цены и правила расчета уточняются после подключения backend.",
  };
}

export async function createLead(payload: LeadRequest): Promise<LeadResult> {
  return {
    id: `lead-${Date.now()}`,
    status: "created",
    message: `Заявка ${payload.estimateId} сохранена в mock-режиме. Менеджерский backend пока не подключен.`,
  };
}

export async function createPdfRequest(calculationId: string): Promise<{ status: "unavailable"; message: string }> {
  return {
    status: "unavailable",
    message: `PDF для ${calculationId} будет доступен после подключения backend-сервиса генерации.`,
  };
}
