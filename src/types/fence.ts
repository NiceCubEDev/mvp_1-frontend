export type StockStatus = "in_stock" | "partial" | "out_of_stock" | "preorder";

export type CalculationMode = "sides" | "sections";

export type FenceType = {
  id: string;
  name: string;
  description: string;
  accent: string;
  parameters: string[];
};

export type FenceCollection = {
  id: string;
  fenceTypeId: string;
  name: string;
  description: string;
  basePricePerMeter: number;
  availableHeights: number[];
  sectionWidths: number[];
};

export type Coating = {
  id: string;
  name: string;
  coefficient: number;
  description: string;
};

export type FenceColor = {
  id: string;
  name: string;
  ral: string;
  hex: string;
  available: boolean;
};

export type PostType = {
  id: string;
  name: string;
  price: number;
  description: string;
};

export type Accessory = {
  id: string;
  name: string;
  type: "gate" | "wicket" | "hardware";
  price: number;
  stockStatus: StockStatus;
};

export type InventoryItem = {
  sku: string;
  name: string;
  group: string;
  unit: string;
  price: number;
  stock: number;
  stockStatus: StockStatus;
};

export type FenceCatalog = {
  fenceTypes: FenceType[];
  collections: FenceCollection[];
  coatings: Coating[];
  colors: FenceColor[];
  postTypes: PostType[];
  accessories: Accessory[];
  inventory: InventoryItem[];
};

export type FenceCalculationInput = {
  fenceTypeId: string;
  collectionId: string;
  mode: CalculationMode;
  sides: number[];
  sectionsCount: number;
  sectionWidth: number;
  height: number;
  postTypeId: string;
  coatingId: string;
  colorId: string;
  gates: number;
  wickets: number;
  includeInstall: boolean;
};

export type EstimateLineItem = {
  id: string;
  name: string;
  group: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
  stockStatus: StockStatus;
};

export type FenceEstimate = {
  id: string;
  createdAt: string;
  input: FenceCalculationInput;
  fenceTypeName: string;
  collectionName: string;
  totalLength: number;
  sections: number;
  posts: number;
  total: number;
  lineItems: EstimateLineItem[];
  note: string;
};

export type LeadRequest = {
  name: string;
  phone: string;
  comment: string;
  estimateId: string;
};

export type LeadResult = {
  id: string;
  status: "created";
  message: string;
};
