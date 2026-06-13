import {
  admins,
  brands,
  categories,
  customers,
  orders,
  payments,
  products,
  promotions,
  reviews,
  stockMovements,
} from "@/data/admin";

type ResourceName =
  | "products"
  | "orders"
  | "stock"
  | "customers"
  | "categories"
  | "brands"
  | "payments"
  | "promotions"
  | "reviews"
  | "admins";

type RecordItem = { id: string; [key: string]: unknown };

const store: Record<ResourceName, RecordItem[]> = {
  products: [...products] as unknown as RecordItem[],
  orders: [...orders] as unknown as RecordItem[],
  stock: [...stockMovements] as unknown as RecordItem[],
  customers: [...customers] as unknown as RecordItem[],
  categories: [...categories] as unknown as RecordItem[],
  brands: [...brands] as unknown as RecordItem[],
  payments: [...payments] as unknown as RecordItem[],
  promotions: [...promotions] as unknown as RecordItem[],
  reviews: [...reviews] as unknown as RecordItem[],
  admins: [...admins] as unknown as RecordItem[],
};

export function isResourceName(value: string): value is ResourceName {
  return value in store;
}

export function listRecords(resource: ResourceName) {
  return store[resource];
}

export function createRecord(resource: ResourceName, payload: Record<string, unknown>) {
  const record = {
    id: typeof payload.id === "string" ? payload.id : `${resource}-${Date.now()}`,
    ...payload,
    createdAt: payload.createdAt ?? new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  store[resource].unshift(record);
  return record;
}

export function updateRecord(resource: ResourceName, id: string, payload: Record<string, unknown>) {
  const index = store[resource].findIndex((record) => record.id === id);
  if (index === -1) return null;
  store[resource][index] = {
    ...store[resource][index],
    ...payload,
    id,
    updatedAt: new Date().toISOString(),
  };
  return store[resource][index];
}

export function deleteRecord(resource: ResourceName, id: string) {
  const index = store[resource].findIndex((record) => record.id === id);
  if (index === -1) return false;
  store[resource].splice(index, 1);
  return true;
}
