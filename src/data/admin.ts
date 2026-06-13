import type {
  AdminRole,
  AdminUser,
  Brand,
  Category,
  Customer,
  Order,
  Payment,
  Permission,
  Product,
  Promotion,
  Review,
  StockMovement,
} from "@/types/admin";

export const roleLabels: Record<AdminRole, string> = {
  super_admin: "Super administrateur",
  product_manager: "Gestionnaire produits",
  order_manager: "Gestionnaire commandes",
  support_agent: "Service client",
};

export const rolePermissions: Record<AdminRole, Permission[]> = {
  super_admin: [
    "dashboard:read",
    "products:manage",
    "orders:manage",
    "stock:manage",
    "customers:manage",
    "catalog:manage",
    "payments:manage",
    "promotions:manage",
    "reviews:manage",
    "reports:read",
    "admins:manage",
    "settings:manage",
  ],
  product_manager: [
    "dashboard:read",
    "products:manage",
    "stock:manage",
    "catalog:manage",
    "promotions:manage",
    "reports:read",
  ],
  order_manager: [
    "dashboard:read",
    "orders:manage",
    "stock:manage",
    "payments:manage",
    "reports:read",
  ],
  support_agent: [
    "dashboard:read",
    "customers:manage",
    "orders:manage",
    "reviews:manage",
  ],
};

export const categories: Category[] = [
  { id: "cat-pins", name: "Pins", productCount: 18 },
  { id: "cat-gifts", name: "Cadeaux", productCount: 24 },
  { id: "cat-palestine", name: "Solidarite Palestine", productCount: 9 },
  { id: "cat-accessories", name: "Accessoires", productCount: 13 },
];

export const brands: Brand[] = [
  { id: "brand-fenix", name: "Fenix", productCount: 42 },
  { id: "brand-atelier", name: "Atelier Tunis", productCount: 14 },
  { id: "brand-solid", name: "Solid", productCount: 8 },
];

export const customers: Customer[] = [
  {
    id: "cus-101",
    name: "Nour Ben Salem",
    email: "nour@example.com",
    phone: "+216 22 110 450",
    active: true,
    joinedAt: "2026-01-14",
    totalSpent: 1840,
    orderCount: 9,
  },
  {
    id: "cus-102",
    name: "Adam Haddad",
    email: "adam@example.com",
    phone: "+216 55 902 114",
    active: true,
    joinedAt: "2026-02-02",
    totalSpent: 920,
    orderCount: 4,
  },
  {
    id: "cus-103",
    name: "Lina Mansour",
    email: "lina@example.com",
    phone: "+216 26 704 772",
    active: false,
    joinedAt: "2025-11-20",
    totalSpent: 310,
    orderCount: 2,
  },
];

export const products: Product[] = [
  {
    id: "prd-001",
    name: "Pin Palestine emaille",
    description: "Pin premium avec finition emaillee et attache metal.",
    category: "Solidarite Palestine",
    brand: "Fenix",
    regularPrice: 18,
    salePrice: 15,
    stock: 7,
    images: ["/media/products/pin-palestine-01.jpg"],
    variants: [{ color: "Rouge" }, { color: "Vert" }],
    sku: "FEN-PAL-PIN-001",
    status: "available",
    lowStockThreshold: 10,
    createdAt: "2026-05-03",
    sold: 382,
  },
  {
    id: "prd-002",
    name: "Mug cadeau personnalise",
    description: "Mug ceramique avec impression HD et emballage cadeau.",
    category: "Cadeaux",
    brand: "Atelier Tunis",
    regularPrice: 32,
    salePrice: 27,
    stock: 42,
    images: ["/media/products/gift-mug-01.jpg"],
    variants: [{ color: "Blanc" }, { color: "Noir" }],
    sku: "ATL-MUG-032",
    status: "available",
    lowStockThreshold: 12,
    createdAt: "2026-04-22",
    sold: 271,
  },
  {
    id: "prd-003",
    name: "Carnet premium",
    description: "Carnet rigide 120 pages avec couverture personnalisee.",
    category: "Cadeaux",
    brand: "Fenix",
    regularPrice: 24,
    stock: 0,
    images: ["/media/products/gift-notebook-01.jpg"],
    variants: [{ model: "Ligne" }, { model: "Pointille" }],
    sku: "FEN-NOTE-120",
    status: "unavailable",
    lowStockThreshold: 8,
    createdAt: "2026-03-30",
    sold: 196,
  },
  {
    id: "prd-004",
    name: "Gourde acier",
    description: "Gourde isotherme en acier inoxydable, 500 ml.",
    category: "Accessoires",
    brand: "Solid",
    regularPrice: 45,
    salePrice: 39,
    stock: 18,
    images: ["/media/products/gift-bottle-01.jpg"],
    variants: [{ color: "Noir" }, { color: "Argent" }],
    sku: "SOL-BOT-500",
    status: "available",
    lowStockThreshold: 10,
    createdAt: "2026-02-19",
    sold: 155,
  },
];

export const orders: Order[] = [
  {
    id: "ORD-7021",
    customer: customers[0],
    items: [
      { productId: "prd-001", productName: "Pin Palestine emaille", quantity: 4, unitPrice: 15 },
      { productId: "prd-002", productName: "Mug cadeau personnalise", quantity: 1, unitPrice: 27 },
    ],
    total: 87,
    shippingAddress: "12 Rue de Carthage, Tunis",
    paymentMethod: "Carte bancaire",
    orderedAt: "2026-06-12",
    status: "preparing",
  },
  {
    id: "ORD-7020",
    customer: customers[1],
    items: [{ productId: "prd-004", productName: "Gourde acier", quantity: 2, unitPrice: 39 }],
    total: 78,
    shippingAddress: "Avenue Habib Bourguiba, Sousse",
    paymentMethod: "Paiement a la livraison",
    orderedAt: "2026-06-11",
    status: "confirmed",
  },
  {
    id: "ORD-7019",
    customer: customers[2],
    items: [{ productId: "prd-003", productName: "Carnet premium", quantity: 3, unitPrice: 24 }],
    total: 72,
    shippingAddress: "Route de la Marsa, Ariana",
    paymentMethod: "PayPal",
    orderedAt: "2026-06-10",
    status: "shipped",
  },
];

export const stockMovements: StockMovement[] = [
  { id: "stk-01", productId: "prd-001", productName: "Pin Palestine emaille", type: "out", quantity: 4, reason: "Commande ORD-7021", createdAt: "2026-06-12" },
  { id: "stk-02", productId: "prd-004", productName: "Gourde acier", type: "out", quantity: 2, reason: "Commande ORD-7020", createdAt: "2026-06-11" },
  { id: "stk-03", productId: "prd-002", productName: "Mug cadeau personnalise", type: "in", quantity: 30, reason: "Reassort fournisseur", createdAt: "2026-06-09" },
];

export const payments: Payment[] = [
  { id: "pay-901", orderId: "ORD-7021", customerName: "Nour Ben Salem", amount: 87, method: "Carte bancaire", status: "paid", paidAt: "2026-06-12" },
  { id: "pay-900", orderId: "ORD-7020", customerName: "Adam Haddad", amount: 78, method: "Paiement a la livraison", status: "pending", paidAt: "2026-06-11" },
  { id: "pay-899", orderId: "ORD-7019", customerName: "Lina Mansour", amount: 72, method: "PayPal", status: "paid", paidAt: "2026-06-10" },
];

export const promotions: Promotion[] = [
  { id: "promo-01", code: "SUMMER15", type: "percentage", value: 15, startsAt: "2026-06-01", endsAt: "2026-06-30", target: "Cadeaux", active: true },
  { id: "promo-02", code: "WELCOME10", type: "fixed", value: 10, startsAt: "2026-01-01", endsAt: "2026-12-31", target: "Tous les produits", active: true },
];

export const reviews: Review[] = [
  { id: "rev-01", productName: "Pin Palestine emaille", customerName: "Nour Ben Salem", rating: 5, comment: "Belle finition et livraison rapide.", status: "approved", createdAt: "2026-06-08" },
  { id: "rev-02", productName: "Mug cadeau personnalise", customerName: "Adam Haddad", rating: 4, comment: "Impression propre, emballage solide.", status: "pending", createdAt: "2026-06-06" },
];

export const admins: AdminUser[] = [
  { id: "adm-01", name: "Admin Fenix", email: "admin@fenix.tn", role: "super_admin", active: true },
  { id: "adm-02", name: "Meriem Produit", email: "products@fenix.tn", role: "product_manager", active: true },
  { id: "adm-03", name: "Sami Support", email: "support@fenix.tn", role: "support_agent", active: true },
];

export const salesSeries = {
  day: [12, 18, 9, 24, 31, 28, 39],
  week: [120, 180, 220, 170, 260, 310, 285],
  month: [820, 940, 1100, 1320, 1280, 1510, 1690, 1780, 1900, 2050, 2120, 2380],
  year: [7600, 8800, 9700, 11200, 12400],
};

export const dashboardStats = {
  totalSales: products.reduce((sum, product) => sum + product.sold, 0),
  revenue: payments.filter((payment) => payment.status === "paid").reduce((sum, payment) => sum + payment.amount, 0),
  totalOrders: orders.length,
  totalCustomers: customers.length,
  totalProducts: products.length,
};
