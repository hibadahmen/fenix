"use client";

import { useMemo, useState } from "react";
import {
  admins,
  brands,
  categories,
  customers as initialCustomers,
  dashboardStats,
  orders as initialOrders,
  payments,
  products as initialProducts,
  promotions,
  reviews,
  roleLabels,
  rolePermissions,
  salesSeries,
  stockMovements,
} from "@/data/admin";
import type { Order, OrderStatus, Product, ProductStatus } from "@/types/admin";

const sections = [
  { id: "dashboard", label: "Dashboard", icon: "D" },
  { id: "products", label: "Produits", icon: "P" },
  { id: "orders", label: "Commandes", icon: "C" },
  { id: "stock", label: "Stock", icon: "S" },
  { id: "customers", label: "Clients", icon: "CL" },
  { id: "catalog", label: "Categories & marques", icon: "CM" },
  { id: "payments", label: "Paiements", icon: "PA" },
  { id: "promotions", label: "Promotions", icon: "PR" },
  { id: "reviews", label: "Avis", icon: "A" },
  { id: "reports", label: "Rapports", icon: "R" },
  { id: "admins", label: "Administrateurs", icon: "AD" },
  { id: "settings", label: "Parametres", icon: "SE" },
] as const;

type SectionId = (typeof sections)[number]["id"];
type SortKey = "name" | "regularPrice" | "stock" | "createdAt";
type SalesRange = keyof typeof salesSeries;

const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmee",
  preparing: "En preparation",
  shipped: "Expediee",
  delivered: "Livree",
  cancelled: "Annulee",
  refunded: "Remboursee",
};

const statusTone: Record<string, string> = {
  available: "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200",
  unavailable: "bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-200",
  archived: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",
  paid: "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200",
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200",
  failed: "bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-200",
  refunded: "bg-sky-100 text-sky-800 dark:bg-sky-400/15 dark:text-sky-200",
  confirmed: "bg-indigo-100 text-indigo-800 dark:bg-indigo-400/15 dark:text-indigo-200",
  preparing: "bg-violet-100 text-violet-800 dark:bg-violet-400/15 dark:text-violet-200",
  shipped: "bg-cyan-100 text-cyan-800 dark:bg-cyan-400/15 dark:text-cyan-200",
  delivered: "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-200",
  approved: "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200",
  rejected: "bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-200",
};

const money = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "TND",
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

function formatDate(value: string) {
  return dateFormatter.format(new Date(value));
}

function Badge({ children, tone = "pending" }: { children: React.ReactNode; tone?: string }) {
  return (
    <span className={`inline-flex min-h-7 items-center rounded-full px-3 text-xs font-bold ${statusTone[tone] ?? statusTone.pending}`}>
      {children}
    </span>
  );
}

function Panel({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-slate-950 dark:text-white">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-white/10"
    >
      {children}
    </button>
  );
}

function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`min-h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-fenix-red dark:border-white/10 dark:bg-slate-950 dark:text-white ${props.className ?? ""}`}
    />
  );
}

function SelectInput(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`min-h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-fenix-red dark:border-white/10 dark:bg-slate-950 dark:text-white ${props.className ?? ""}`}
    />
  );
}

function PrimaryButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex min-h-10 items-center justify-center rounded-lg bg-fenix-red px-4 text-sm font-bold text-white transition hover:bg-fenix-green disabled:cursor-not-allowed disabled:opacity-50 ${props.className ?? ""}`}
    />
  );
}

function SecondaryButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-slate-800 transition hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:hover:bg-white/10 ${props.className ?? ""}`}
    />
  );
}

function SalesChart({ range }: { range: SalesRange }) {
  const data = salesSeries[range];
  const max = Math.max(...data);

  return (
    <div className="h-64 rounded-lg border border-slate-200 p-4 dark:border-white/10">
      <div className="flex h-full items-end gap-2">
        {data.map((value, index) => (
          <div key={`${range}-${index}`} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <div
              className="w-full rounded-t-lg bg-fenix-red transition-all dark:bg-fenix-gold"
              style={{ height: `${Math.max(8, (value / max) * 190)}px` }}
              title={`${value} ventes`}
            />
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900">
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-3 text-2xl font-black text-slate-950 dark:text-white">{value}</p>
      <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">{hint}</p>
    </div>
  );
}

function ProductForm({
  onSave,
  product,
}: {
  product?: Product;
  onSave: (product: Product) => void;
}) {
  const [form, setForm] = useState({
    name: product?.name ?? "",
    description: product?.description ?? "",
    category: product?.category ?? categories[0].name,
    brand: product?.brand ?? brands[0].name,
    regularPrice: String(product?.regularPrice ?? ""),
    salePrice: String(product?.salePrice ?? ""),
    stock: String(product?.stock ?? ""),
    sku: product?.sku ?? "",
    images: product?.images.join(", ") ?? "",
    variants: product?.variants.map((variant) => [variant.size, variant.color, variant.model].filter(Boolean).join("/")).join(", ") ?? "",
    status: product?.status ?? "available",
  });
  const [error, setError] = useState("");

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !form.sku.trim()) {
      setError("Le nom et la reference SKU sont obligatoires.");
      return;
    }
    const regularPrice = Number(form.regularPrice);
    const stock = Number(form.stock);
    if (!Number.isFinite(regularPrice) || regularPrice <= 0 || !Number.isFinite(stock) || stock < 0) {
      setError("Le prix normal doit etre positif et le stock ne peut pas etre negatif.");
      return;
    }

    onSave({
      id: product?.id ?? `prd-${Date.now()}`,
      name: form.name,
      description: form.description,
      category: form.category,
      brand: form.brand,
      regularPrice,
      salePrice: form.salePrice ? Number(form.salePrice) : undefined,
      stock,
      images: form.images.split(",").map((image) => image.trim()).filter(Boolean),
      variants: form.variants
        .split(",")
        .map((variant) => variant.trim())
        .filter(Boolean)
        .map((variant) => ({ model: variant })),
      sku: form.sku,
      status: form.status as ProductStatus,
      lowStockThreshold: product?.lowStockThreshold ?? 10,
      createdAt: product?.createdAt ?? new Date().toISOString().slice(0, 10),
      sold: product?.sold ?? 0,
    });
    setError("");
  }

  return (
    <form onSubmit={submit} className="grid gap-3 lg:grid-cols-2">
      {error ? <p className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700 lg:col-span-2 dark:bg-red-400/10 dark:text-red-200">{error}</p> : null}
      <TextInput value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="Nom du produit" />
      <TextInput value={form.sku} onChange={(event) => update("sku", event.target.value)} placeholder="Reference SKU" />
      <TextInput value={form.regularPrice} onChange={(event) => update("regularPrice", event.target.value)} placeholder="Prix normal" type="number" min="0" />
      <TextInput value={form.salePrice} onChange={(event) => update("salePrice", event.target.value)} placeholder="Prix promotionnel" type="number" min="0" />
      <SelectInput value={form.category} onChange={(event) => update("category", event.target.value)}>
        {categories.map((category) => <option key={category.id}>{category.name}</option>)}
      </SelectInput>
      <SelectInput value={form.brand} onChange={(event) => update("brand", event.target.value)}>
        {brands.map((brand) => <option key={brand.id}>{brand.name}</option>)}
      </SelectInput>
      <TextInput value={form.stock} onChange={(event) => update("stock", event.target.value)} placeholder="Quantite en stock" type="number" min="0" />
      <SelectInput value={form.status} onChange={(event) => update("status", event.target.value)}>
        <option value="available">Disponible</option>
        <option value="unavailable">Indisponible</option>
        <option value="archived">Archive</option>
      </SelectInput>
      <TextInput value={form.images} onChange={(event) => update("images", event.target.value)} placeholder="Images multiples separees par virgule" className="lg:col-span-2" />
      <TextInput value={form.variants} onChange={(event) => update("variants", event.target.value)} placeholder="Variantes taille, couleur, modele" className="lg:col-span-2" />
      <textarea
        value={form.description}
        onChange={(event) => update("description", event.target.value)}
        placeholder="Description detaillee"
        className="min-h-24 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-fenix-red lg:col-span-2 dark:border-white/10 dark:bg-slate-950 dark:text-white"
      />
      <PrimaryButton type="submit" className="lg:col-span-2">{product ? "Modifier le produit" : "Ajouter le produit"}</PrimaryButton>
    </form>
  );
}

export function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<SectionId>("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [customers, setCustomers] = useState(initialCustomers);
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [page, setPage] = useState(1);
  const [range, setRange] = useState<SalesRange>("week");
  const [toast, setToast] = useState("3 notifications en temps reel simulees");

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => product.name.toLowerCase().includes(query.toLowerCase()))
      .filter((product) => categoryFilter === "all" || product.category === categoryFilter)
      .filter((product) => brandFilter === "all" || product.brand === brandFilter)
      .filter((product) => availabilityFilter === "all" || product.status === availabilityFilter)
      .sort((a, b) => {
        if (sortKey === "name") return a.name.localeCompare(b.name);
        if (sortKey === "createdAt") return b.createdAt.localeCompare(a.createdAt);
        return Number(b[sortKey]) - Number(a[sortKey]);
      });
  }, [availabilityFilter, brandFilter, categoryFilter, products, query, sortKey]);

  const paginatedProducts = filteredProducts.slice((page - 1) * 5, page * 5);
  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / 5));
  const lowStock = products.filter((product) => product.stock <= product.lowStockThreshold);
  const bestSellers = [...products].sort((a, b) => b.sold - a.sold).slice(0, 4);

  function saveProduct(product: Product) {
    setProducts((current) => {
      const exists = current.some((item) => item.id === product.id);
      return exists ? current.map((item) => (item.id === product.id ? product : item)) : [product, ...current];
    });
    setToast(`Produit ${product.name} enregistre`);
  }

  function archiveProduct(id: string) {
    setProducts((current) => current.map((product) => (product.id === id ? { ...product, status: "archived" } : product)));
    setToast("Produit archive avec succes");
  }

  function updateOrderStatus(id: string, status: OrderStatus) {
    setOrders((current) => current.map((order) => (order.id === id ? { ...order, status } : order)));
    setToast(`Notification envoyee au client pour ${id}`);
  }

  function addStock(productId: string) {
    setProducts((current) => current.map((product) => (product.id === productId ? { ...product, stock: product.stock + 10, status: "available" } : product)));
    setToast("Stock manuel ajoute (+10)");
  }

  function printInvoice(order: Order) {
    setToast(`Facture PDF generee pour ${order.id}`);
    window.print();
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-white">
        <div className="flex">
          <aside className={`sticky top-0 hidden h-screen shrink-0 border-r border-slate-200 bg-white p-3 transition-all lg:block dark:border-white/10 dark:bg-slate-900 ${collapsed ? "w-20" : "w-72"}`}>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-lg bg-fenix-red text-sm font-black text-white">FX</div>
                {!collapsed ? <div><p className="text-sm font-black">Fenix Admin</p><p className="text-xs text-slate-500 dark:text-slate-400">Commerce control</p></div> : null}
              </div>
              <IconButton label="Reduire la sidebar" onClick={() => setCollapsed((value) => !value)}>{collapsed ? ">" : "<"}</IconButton>
            </div>
            <nav className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSection(section.id)}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-bold transition ${activeSection === section.id ? "bg-fenix-red text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"}`}
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-md bg-black/5 text-[11px] dark:bg-white/10">{section.icon}</span>
                  {!collapsed ? <span>{section.label}</span> : null}
                </button>
              ))}
            </nav>
          </aside>

          <div className="min-w-0 flex-1">
            <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-slate-950/90">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-fenix-red dark:text-fenix-gold">Administration e-commerce</p>
                  <h1 className="text-xl font-black text-slate-950 dark:text-white">{sections.find((section) => section.id === activeSection)?.label}</h1>
                </div>
                <div className="flex items-center gap-2">
                  <IconButton label="Mode clair ou sombre" onClick={() => setDark((value) => !value)}>{dark ? "L" : "D"}</IconButton>
                  <IconButton label="Notifications" onClick={() => setToast("Stock faible, 2 commandes a confirmer, 1 avis en attente")}>N</IconButton>
                  <div className="flex min-h-10 items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 dark:border-white/10 dark:bg-slate-900">
                    <div className="grid size-7 place-items-center rounded-full bg-fenix-green text-xs font-black text-white">AF</div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-bold">Admin Fenix</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Super admin</p>
                    </div>
                  </div>
                </div>
              </div>
              {toast ? <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">{toast}</p> : null}
              <div className="mt-3 flex gap-2 overflow-x-auto lg:hidden">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSection(section.id)}
                    className={`min-h-9 shrink-0 rounded-lg px-3 text-xs font-bold ${activeSection === section.id ? "bg-fenix-red text-white" : "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200"}`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </header>

            <main className="space-y-4 p-4 lg:p-6">
              {activeSection === "dashboard" ? (
                <>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                    <StatCard label="Total des ventes" value={String(dashboardStats.totalSales)} hint="+18% ce mois" />
                    <StatCard label="Chiffre d'affaires" value={money.format(dashboardStats.revenue)} hint="+12% vs periode precedente" />
                    <StatCard label="Commandes" value={String(dashboardStats.totalOrders)} hint="2 a confirmer" />
                    <StatCard label="Clients" value={String(dashboardStats.totalCustomers)} hint="+3 nouveaux" />
                    <StatCard label="Produits" value={String(dashboardStats.totalProducts)} hint={`${lowStock.length} alertes stock`} />
                  </div>
                  <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
                    <Panel
                      title="Analyse des ventes"
                      action={
                        <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-white/10">
                          {(["day", "week", "month", "year"] as SalesRange[]).map((item) => (
                            <button key={item} type="button" onClick={() => setRange(item)} className={`min-h-8 rounded-md px-3 text-xs font-bold ${range === item ? "bg-white text-fenix-red shadow-sm dark:bg-slate-900 dark:text-fenix-gold" : "text-slate-500 dark:text-slate-300"}`}>
                              {item === "day" ? "Jour" : item === "week" ? "Semaine" : item === "month" ? "Mois" : "Annee"}
                            </button>
                          ))}
                        </div>
                      }
                    >
                      <SalesChart range={range} />
                    </Panel>
                    <Panel title="Alertes stock">
                      <div className="space-y-3">
                        {lowStock.map((product) => (
                          <div key={product.id} className="flex items-center justify-between gap-3 rounded-lg bg-amber-50 p-3 dark:bg-amber-400/10">
                            <div>
                              <p className="font-bold">{product.name}</p>
                              <p className="text-sm text-slate-600 dark:text-slate-300">{product.stock === 0 ? "Rupture de stock" : `${product.stock} restants`}</p>
                            </div>
                            <SecondaryButton onClick={() => addStock(product.id)}>+ Stock</SecondaryButton>
                          </div>
                        ))}
                      </div>
                    </Panel>
                  </div>
                  <div className="grid gap-4 xl:grid-cols-2">
                    <OrdersTable orders={orders.slice(0, 4)} updateOrderStatus={updateOrderStatus} printInvoice={printInvoice} compact />
                    <Panel title="Produits les plus vendus">
                      <div className="space-y-3">
                        {bestSellers.map((product) => (
                          <div key={product.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3 dark:border-white/10">
                            <div>
                              <p className="font-bold">{product.name}</p>
                              <p className="text-sm text-slate-500 dark:text-slate-400">{product.category}</p>
                            </div>
                            <p className="text-lg font-black">{product.sold}</p>
                          </div>
                        ))}
                      </div>
                    </Panel>
                  </div>
                </>
              ) : null}

              {activeSection === "products" ? (
                <div className="grid gap-4 xl:grid-cols-[1fr_420px]">
                  <Panel
                    title="Liste des produits"
                    action={<PrimaryButton onClick={() => setToast("Formulaire pret pour un nouveau produit")}>Nouveau produit</PrimaryButton>}
                  >
                    <div className="mb-4 grid gap-3 md:grid-cols-5">
                      <TextInput placeholder="Recherche par nom" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} className="md:col-span-2" />
                      <SelectInput value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
                        <option value="all">Toutes categories</option>
                        {categories.map((category) => <option key={category.id} value={category.name}>{category.name}</option>)}
                      </SelectInput>
                      <SelectInput value={brandFilter} onChange={(event) => setBrandFilter(event.target.value)}>
                        <option value="all">Toutes marques</option>
                        {brands.map((brand) => <option key={brand.id} value={brand.name}>{brand.name}</option>)}
                      </SelectInput>
                      <SelectInput value={availabilityFilter} onChange={(event) => setAvailabilityFilter(event.target.value)}>
                        <option value="all">Disponibilite</option>
                        <option value="available">Disponible</option>
                        <option value="unavailable">Indisponible</option>
                        <option value="archived">Archive</option>
                      </SelectInput>
                    </div>
                    <div className="mb-4 flex flex-wrap gap-2">
                      {(["createdAt", "regularPrice", "stock", "name"] as SortKey[]).map((key) => (
                        <SecondaryButton key={key} onClick={() => setSortKey(key)}>Tri {key}</SecondaryButton>
                      ))}
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[760px] text-left text-sm">
                        <thead className="text-xs uppercase text-slate-500 dark:text-slate-400">
                          <tr className="border-b border-slate-200 dark:border-white/10">
                            <th className="py-3">Produit</th>
                            <th>Categorie</th>
                            <th>Marque</th>
                            <th>Prix</th>
                            <th>Stock</th>
                            <th>Etat</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedProducts.map((product) => (
                            <tr key={product.id} className="border-b border-slate-100 dark:border-white/10">
                              <td className="py-3"><p className="font-bold">{product.name}</p><p className="text-xs text-slate-500">{product.sku}</p></td>
                              <td>{product.category}</td>
                              <td>{product.brand}</td>
                              <td>{money.format(product.salePrice ?? product.regularPrice)}</td>
                              <td>{product.stock === 0 ? "Rupture de stock" : product.stock}</td>
                              <td><Badge tone={product.status}>{product.status === "available" ? "Disponible" : product.status === "unavailable" ? "Indisponible" : "Archive"}</Badge></td>
                              <td className="space-x-2"><SecondaryButton onClick={() => setToast(`Edition de ${product.name}`)}>Modifier</SecondaryButton><SecondaryButton onClick={() => archiveProduct(product.id)}>Archiver</SecondaryButton></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-slate-500">Page {page} / {pageCount}</p>
                      <div className="flex gap-2"><SecondaryButton disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>Precedent</SecondaryButton><SecondaryButton disabled={page === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))}>Suivant</SecondaryButton></div>
                    </div>
                  </Panel>
                  <Panel title="Ajouter / modifier">
                    <ProductForm onSave={saveProduct} />
                  </Panel>
                </div>
              ) : null}

              {activeSection === "orders" ? <OrdersTable orders={orders} updateOrderStatus={updateOrderStatus} printInvoice={printInvoice} /> : null}
              {activeSection === "stock" ? (
                <Panel title="Gestion du stock">
                  <div className="grid gap-4 lg:grid-cols-2">
                    {products.map((product) => (
                      <div key={product.id} className="rounded-lg border border-slate-200 p-4 dark:border-white/10">
                        <div className="flex items-center justify-between gap-3">
                          <div><p className="font-bold">{product.name}</p><p className="text-sm text-slate-500">Seuil minimum {product.lowStockThreshold}</p></div>
                          <Badge tone={product.stock === 0 ? "unavailable" : product.stock <= product.lowStockThreshold ? "pending" : "available"}>{product.stock === 0 ? "Rupture" : `${product.stock} en stock`}</Badge>
                        </div>
                        <div className="mt-3 h-2 rounded-full bg-slate-100 dark:bg-white/10"><div className="h-2 rounded-full bg-fenix-green" style={{ width: `${Math.min(100, product.stock * 3)}%` }} /></div>
                        <SecondaryButton onClick={() => addStock(product.id)} className="mt-3">Ajout manuel +10</SecondaryButton>
                      </div>
                    ))}
                  </div>
                  <h3 className="mt-6 text-sm font-black">Historique des mouvements</h3>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-sm">
                      <tbody>{stockMovements.map((movement) => <tr key={movement.id} className="border-b border-slate-100 dark:border-white/10"><td className="py-3 font-bold">{movement.productName}</td><td>{movement.type === "in" ? "Entree" : "Sortie"}</td><td>{movement.quantity}</td><td>{movement.reason}</td><td>{formatDate(movement.createdAt)}</td></tr>)}</tbody>
                    </table>
                  </div>
                </Panel>
              ) : null}

              {activeSection === "customers" ? (
                <Panel title="Gestion des clients">
                  <div className="mb-4 max-w-md"><TextInput placeholder="Rechercher un client" /></div>
                  <div className="grid gap-4 lg:grid-cols-3">
                    {customers.map((customer) => (
                      <div key={customer.id} className="rounded-lg border border-slate-200 p-4 dark:border-white/10">
                        <div className="flex items-start justify-between gap-3"><div><p className="font-black">{customer.name}</p><p className="text-sm text-slate-500">{customer.email}</p><p className="text-sm text-slate-500">{customer.phone}</p></div><Badge tone={customer.active ? "available" : "unavailable"}>{customer.active ? "Actif" : "Desactive"}</Badge></div>
                        <div className="mt-4 grid grid-cols-2 gap-3 text-sm"><p><b>{customer.orderCount}</b><br />commandes</p><p><b>{money.format(customer.totalSpent)}</b><br />depense</p></div>
                        <SecondaryButton className="mt-4" onClick={() => setCustomers((current) => current.map((item) => item.id === customer.id ? { ...item, active: !item.active } : item))}>{customer.active ? "Desactiver" : "Activer"}</SecondaryButton>
                      </div>
                    ))}
                  </div>
                </Panel>
              ) : null}

              {activeSection === "catalog" ? <CatalogSection /> : null}
              {activeSection === "payments" ? <PaymentsSection /> : null}
              {activeSection === "promotions" ? <PromotionsSection /> : null}
              {activeSection === "reviews" ? <ReviewsSectionAdmin /> : null}
              {activeSection === "reports" ? <ReportsSection products={products} /> : null}
              {activeSection === "admins" ? <AdminsSection /> : null}
              {activeSection === "settings" ? <SettingsSection /> : null}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrdersTable({
  orders,
  updateOrderStatus,
  printInvoice,
  compact = false,
}: {
  orders: Order[];
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  printInvoice: (order: Order) => void;
  compact?: boolean;
}) {
  return (
    <Panel title={compact ? "Commandes recentes" : "Gestion des commandes"}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500 dark:text-slate-400">
            <tr className="border-b border-slate-200 dark:border-white/10">
              <th className="py-3">ID</th><th>Client</th><th>Produits</th><th>Total</th><th>Livraison</th><th>Paiement</th><th>Date</th><th>Statut</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-slate-100 dark:border-white/10">
                <td className="py-3 font-black">{order.id}</td>
                <td><p className="font-bold">{order.customer.name}</p><p className="text-xs text-slate-500">{order.customer.email}</p></td>
                <td>{order.items.map((item) => `${item.productName} x${item.quantity}`).join(", ")}</td>
                <td className="font-bold">{money.format(order.total)}</td>
                <td>{order.shippingAddress}</td>
                <td>{order.paymentMethod}</td>
                <td>{formatDate(order.orderedAt)}</td>
                <td><Badge tone={order.status}>{orderStatusLabels[order.status]}</Badge></td>
                <td>
                  <div className="flex gap-2">
                    <SelectInput value={order.status} onChange={(event) => updateOrderStatus(order.id, event.target.value as OrderStatus)} className="w-40">
                      {Object.entries(orderStatusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                    </SelectInput>
                    <SecondaryButton onClick={() => updateOrderStatus(order.id, "confirmed")}>Confirmer</SecondaryButton>
                    <SecondaryButton onClick={() => updateOrderStatus(order.id, "cancelled")}>Annuler</SecondaryButton>
                    <SecondaryButton onClick={() => printInvoice(order)}>PDF</SecondaryButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function CatalogSection() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel title="Categories" action={<PrimaryButton>Ajouter</PrimaryButton>}>
        <div className="space-y-3">{categories.map((category) => <div key={category.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3 dark:border-white/10"><div><p className="font-bold">{category.name}</p><p className="text-sm text-slate-500">{category.productCount} produits associes</p></div><div className="flex gap-2"><SecondaryButton>Modifier</SecondaryButton><SecondaryButton>Supprimer</SecondaryButton></div></div>)}</div>
      </Panel>
      <Panel title="Marques" action={<PrimaryButton>Ajouter</PrimaryButton>}>
        <div className="space-y-3">{brands.map((brand) => <div key={brand.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3 dark:border-white/10"><div><p className="font-bold">{brand.name}</p><p className="text-sm text-slate-500">{brand.productCount} produits associes</p></div><div className="flex gap-2"><SecondaryButton>Modifier</SecondaryButton><SecondaryButton>Supprimer</SecondaryButton></div></div>)}</div>
      </Panel>
    </div>
  );
}

function PaymentsSection() {
  const [filter, setFilter] = useState("all");
  const visible = payments.filter((payment) => filter === "all" || payment.status === filter);
  return (
    <Panel title="Historique des paiements" action={<SelectInput value={filter} onChange={(event) => setFilter(event.target.value)} className="w-44"><option value="all">Tous statuts</option><option value="paid">Paye</option><option value="pending">En attente</option><option value="failed">Echoue</option><option value="refunded">Rembourse</option></SelectInput>}>
      <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><tbody>{visible.map((payment) => <tr key={payment.id} className="border-b border-slate-100 dark:border-white/10"><td className="py-3 font-black">{payment.id}</td><td>{payment.orderId}</td><td>{payment.customerName}</td><td>{money.format(payment.amount)}</td><td>{payment.method}</td><td><Badge tone={payment.status}>{payment.status}</Badge></td><td>{formatDate(payment.paidAt)}</td><td><SecondaryButton>Facture</SecondaryButton></td></tr>)}</tbody></table></div>
    </Panel>
  );
}

function PromotionsSection() {
  return (
    <Panel title="Codes promotionnels" action={<PrimaryButton>Ajouter une promotion</PrimaryButton>}>
      <div className="grid gap-4 lg:grid-cols-2">{promotions.map((promotion) => <div key={promotion.id} className="rounded-lg border border-slate-200 p-4 dark:border-white/10"><div className="flex items-center justify-between"><p className="text-lg font-black">{promotion.code}</p><Badge tone={promotion.active ? "available" : "unavailable"}>{promotion.active ? "Active" : "Inactive"}</Badge></div><p className="mt-2 text-sm text-slate-500">{promotion.type === "percentage" ? `${promotion.value}%` : money.format(promotion.value)} sur {promotion.target}</p><p className="mt-1 text-sm text-slate-500">{formatDate(promotion.startsAt)} - {formatDate(promotion.endsAt)}</p><div className="mt-4 flex gap-2"><SecondaryButton>Modifier</SecondaryButton><SecondaryButton>Desactiver</SecondaryButton></div></div>)}</div>
    </Panel>
  );
}

function ReviewsSectionAdmin() {
  return (
    <Panel title="Avis clients">
      <div className="mb-4 grid gap-3 md:grid-cols-3"><SelectInput><option>Toutes les notes</option><option>5 etoiles</option><option>4 etoiles</option></SelectInput><SelectInput><option>Tous produits</option>{initialProducts.map((product) => <option key={product.id}>{product.name}</option>)}</SelectInput><TextInput placeholder="Rechercher un commentaire" /></div>
      <div className="space-y-3">{reviews.map((review) => <div key={review.id} className="rounded-lg border border-slate-200 p-4 dark:border-white/10"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-black">{review.productName}</p><p className="text-sm text-slate-500">{review.customerName} - {review.rating}/5</p></div><Badge tone={review.status}>{review.status}</Badge></div><p className="mt-3 text-sm">{review.comment}</p><TextInput placeholder="Repondre a l'avis" className="mt-3" defaultValue={review.response} /><div className="mt-3 flex gap-2"><SecondaryButton>Valider</SecondaryButton><SecondaryButton>Supprimer</SecondaryButton><PrimaryButton>Repondre</PrimaryButton></div></div>)}</div>
    </Panel>
  );
}

function ReportsSection({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Panel title="Rapports et analyses" action={<div className="flex gap-2"><SecondaryButton>Export PDF</SecondaryButton><SecondaryButton>Export Excel</SecondaryButton></div>}>
        <SalesChart range="month" />
      </Panel>
      <Panel title="Performance catalogue">
        <div className="space-y-3">{products.map((product) => <div key={product.id} className="rounded-lg border border-slate-200 p-3 dark:border-white/10"><div className="flex items-center justify-between"><p className="font-bold">{product.name}</p><p className="font-black">{product.sold}</p></div><p className="text-sm text-slate-500">{product.sold > 200 ? "Produit le plus vendu" : product.sold < 170 ? "Produit le moins vendu" : "Performance stable"} - {product.category}</p></div>)}</div>
      </Panel>
    </div>
  );
}

function AdminsSection() {
  return (
    <Panel title="Roles et permissions" action={<PrimaryButton>Ajouter employe</PrimaryButton>}>
      <div className="grid gap-4 lg:grid-cols-3">{admins.map((admin) => <div key={admin.id} className="rounded-lg border border-slate-200 p-4 dark:border-white/10"><div className="flex items-center justify-between gap-3"><div><p className="font-black">{admin.name}</p><p className="text-sm text-slate-500">{admin.email}</p></div><Badge tone={admin.active ? "available" : "unavailable"}>{admin.active ? "Actif" : "Inactif"}</Badge></div><p className="mt-4 text-sm font-bold">{roleLabels[admin.role]}</p><div className="mt-3 flex flex-wrap gap-2">{rolePermissions[admin.role].map((permission) => <span key={permission} className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-200">{permission}</span>)}</div></div>)}</div>
    </Panel>
  );
}

function SettingsSection() {
  return (
    <Panel title="Parametres generaux">
      <div className="grid gap-4 lg:grid-cols-2">
        {["Informations entreprise", "Moyens de paiement", "Methodes de livraison", "Taxes", "Emails et notifications", "Profil administrateur", "Mot de passe", "Authentification a deux facteurs"].map((item) => (
          <div key={item} className="rounded-lg border border-slate-200 p-4 dark:border-white/10">
            <p className="font-black">{item}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2"><TextInput placeholder="Valeur" /><SecondaryButton>Enregistrer</SecondaryButton></div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
