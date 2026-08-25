export type BranchId = 'all' | 'branch-1' | 'branch-2' | string;

export type UserRole =
  | 'Super Admin'
  | 'Admin'
  | 'Branch Manager'
  | 'Accountant'
  | 'Technician'
  | 'Sales Executive';

export type AuthFlowState =
  | 'login'
  | 'forgot-password'
  | 'otp-verification'
  | 'reset-password'
  | 'login-success'
  | 'account-locked';

export interface RolePermissionConfig {
  canCreateSales: boolean;
  canEditSales: boolean;
  canDeleteSales: boolean;
  canPrintInvoice: boolean;
  canManageServices: boolean;
  canUpdateServiceJob: boolean;
  canAddSpareParts: boolean;
  canManageStock: boolean;
  canExecuteStockTransfer: boolean;
  canViewFinancials: boolean;
  canManageExpenses: boolean;
  canRecordPayments: boolean;
  canManagePurchases: boolean;
  canViewReports: boolean;
  canManageEmployees: boolean;
  canManageSettings: boolean;
  canSwitchBranches: boolean;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: UserRole;
  branchId: BranchId;
  branchName: string;
  avatarUrl: string;
  allowedNavs: NavigationItem[];
  allowedBranches: BranchId[];
  permissions: RolePermissionConfig;
  defaultNav: NavigationItem;
}

export interface Branch {
  id: BranchId;
  name: string;
  location: string;
  address?: string;
  phone?: string;
  manager?: string;
  staffCount?: number;
  totalRevenue?: number;
}

export type NavigationItem =
  | 'Dashboard'
  | 'Branches'
  | 'Sales & Billing'
  | 'Customers'
  | 'Services'
  | 'Employees'
  | 'Technicians'
  | 'Products'
  | 'Stock'
  | 'Spare Parts'
  | 'Purchases'
  | 'Suppliers'
  | 'Expenses'
  | 'Payments'
  | 'Reports'
  | 'Settings';

// Subviews
export type SalesSubView = 'list' | 'create' | 'invoice';
export type CustomersSubView = 'list' | 'details' | 'create';
export type ServicesSubView = 'dashboard' | 'new-request' | 'details';
export type EmployeesSubView = 'list' | 'details';
export type TechniciansSubView = 'list' | 'details';
export type ProductsSubView = 'list' | 'add';
export type StockSubView = 'overview' | 'movement' | 'transfer';
export type SparePartsSubView = 'list' | 'usage';
export type PurchasesSubView = 'list' | 'create';
export type SuppliersSubView = 'list' | 'details';

// Phase 5 Subviews
export type ExpensesSubView = 'list';
export type PaymentsSubView = 'customer' | 'supplier' | 'service';
export type ReportsSubView = 'hub' | 'financial-dashboard' | 'detail';
export type SettingsSubView = 'business' | 'branches' | 'users' | 'roles' | 'system' | 'activity';
export type BranchesSubView = 'overview';
export type DashboardViewMode = 'standard' | 'detailed' | 'overview' | 'sales' | 'services' | 'inventory';

export interface KpiMetric {
  id: string;
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  subtext?: string;
  iconName: string;
  iconBgColor?: string;
  iconTextColor?: string;
}

export interface PendingPayment {
  id: string;
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;
  invoiceNumber: string;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  dueDate: string;
  status: 'Pending' | 'Overdue' | 'Partially Paid';
  branch: BranchId;
}

export type ServiceStatus = 'New' | 'Assigned' | 'In Progress' | 'Parts Used' | 'Completed' | 'Pending Parts';
export type PriorityLevel = 'Low' | 'Medium' | 'High';

export interface PendingService {
  id: string;
  customerName: string;
  customerPhone: string;
  appliance: 'AC' | 'Refrigerator' | 'Washing Machine' | 'LED TV' | 'Microwave';
  modelInfo?: string;
  technician: string;
  status: ServiceStatus;
  priority: PriorityLevel;
  branch: BranchId;
  requestDate: string;
  issueDescription: string;
  estimatedCost?: number;
}

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface LowStockItem {
  id: string;
  productName: string;
  category: string;
  branchName: string;
  branchId: BranchId;
  currentStock: number;
  minStock: number;
  unit: string;
  status: StockStatus;
  unitPrice: number;
  supplier: string;
}

export interface SalesOverviewDataPoint {
  date: string;
  dailySales: number;
  weeklySales: number;
  monthlySales: number;
}

export interface BranchPerformanceDataPoint {
  metric: string;
  branch1: number;
  branch2: number;
}

export interface ExpenseBreakdownDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'warning' | 'payment' | 'service' | 'stock' | 'system' | 'purchase';
  isRead: boolean;
  link?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  time: string;
  type: 'sale' | 'service' | 'payment' | 'stock' | 'expense';
  iconColor: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  role: string;
  avatarUrl: string;
  branch: string;
  theme: 'light' | 'dark' | 'system';
  notificationsEnabled: boolean;
}

// ==========================================
// PHASE 2: SALES, INVOICE & CUSTOMERS
// ==========================================

export interface Customer {
  id: string;
  name: string;
  mobile: string;
  alternateMobile?: string;
  email: string;
  address: string;
  city: string;
  notes?: string;
  branch: BranchId;
  totalPurchases: number;
  totalServices: number;
  pendingPayment: number;
  lastActivity: string;
  createdAt: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  hsn: string;
  unitPrice: number;
  availableStock: number;
  branch: BranchId;
}

export interface SaleProductItem {
  id: string;
  productId: string;
  productName: string;
  brand: string;
  model: string;
  hsn: string;
  availableStock: number;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

export type PaymentMethod = 'Cash' | 'UPI' | 'Card' | 'Bank' | 'Bank Transfer' | 'Cheque';
export type InvoicePaymentStatus = 'Paid' | 'Partial' | 'Unpaid' | 'Pending';

export interface SaleInvoice {
  id: string;
  invoiceNumber: string;
  date: string;
  customerId: string;
  customerName: string;
  customerMobile: string;
  customerAddress: string;
  branch: BranchId;
  branchName: string;
  items: SaleProductItem[];
  itemsCount: number;
  subtotal: number;
  discount: number;
  tax: number;
  grandTotal: number;
  paidAmount: number;
  pendingAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: InvoicePaymentStatus;
  notes?: string;
}

export interface CustomerServiceHistoryItem {
  serviceId: string;
  appliance: string;
  problem: string;
  technician: string;
  date: string;
  status: ServiceStatus;
  charges: number;
}

export interface CustomerPaymentHistoryItem {
  id: string;
  date: string;
  reference: string;
  type: 'Sale Payment' | 'Service Payment' | 'Advance Payment';
  amount: number;
  method: PaymentMethod;
  relatedTo: string;
}

// ==========================================
// PHASE 3: SERVICES, EMPLOYEES & TECHNICIANS
// ==========================================

export interface SparePartUsed {
  id: string;
  partName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface ServiceTimelineStep {
  stage: 'New Request' | 'Technician Assigned' | 'In Progress' | 'Parts Used' | 'Completed' | 'Payment Received';
  timestamp?: string;
  completed: boolean;
  active?: boolean;
}

export interface ServiceJob {
  id: string;
  date: string;
  customerId: string;
  customerName: string;
  customerMobile: string;
  customerAddress: string;
  appliance: 'AC' | 'Refrigerator' | 'Washing Machine' | 'LED TV' | 'Microwave';
  brand: string;
  model: string;
  serialNumber?: string;
  purchaseDate?: string;
  applianceAge?: string;
  problemDescription: string;
  technicianId?: string;
  technician: string;
  technicianPhone?: string;
  branch: BranchId;
  branchName: string;
  priority: PriorityLevel;
  status: ServiceStatus;
  paymentStatus: 'Paid' | 'Pending' | 'Partial';
  paymentMethod?: PaymentMethod;
  serviceCharge: number;
  spareParts: SparePartUsed[];
  partsCost: number;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  paidDate?: string;
  notes?: string;
  timeline: ServiceTimelineStep[];
}

export interface Employee {
  id: string;
  name: string;
  role: 'Technician' | 'Senior Technician' | 'Sales Executive' | 'Accountant' | 'Store Incharge' | 'Manager';
  branch: BranchId;
  branchName: string;
  phone: string;
  email: string;
  address: string;
  joiningDate: string;
  attendance: string;
  salary: number;
  status: 'Active' | 'On Leave' | 'Inactive';
  avatarUrl?: string;
  assignedWorkCount?: number;
  advances?: number;
  bonuses?: number;
  deductions?: number;
}

export interface TechnicianPerformanceDataPoint {
  month: string;
  completedJobs: number;
  revenue: number;
}

export interface Technician {
  id: string;
  name: string;
  role: 'Technician' | 'Senior Technician';
  avatarUrl: string;
  branch: BranchId;
  branchName: string;
  phone: string;
  email: string;
  joiningDate: string;
  assignedJobs: number;
  completedJobs: number;
  pendingJobs: number;
  revenue: number;
  rating: number;
  status: 'Active' | 'On Field' | 'On Leave';
  performanceHistory: TechnicianPerformanceDataPoint[];
}

// ==========================================
// PHASE 4: PRODUCTS, STOCK, SPARE PARTS, PURCHASES & SUPPLIERS
// ==========================================

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  brand: string;
  model: string;
  sku: string;
  sellingPrice: number;
  purchaseCost: number;
  currentStock: number;
  minStock: number;
  branch: BranchId;
  branchName: string;
  status: StockStatus;
  description?: string;
}

export type StockMovementType = 'Purchase' | 'Sale' | 'Service Usage' | 'Adjustment' | 'Branch Transfer';

export interface StockMovementRecord {
  id: string;
  date: string;
  productId: string;
  productName: string;
  branch: BranchId;
  branchName: string;
  type: StockMovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  reference: string;
  user: string;
}

export interface SparePartInventoryItem {
  id: string;
  partName: string;
  category: 'AC Parts' | 'Refrigerator Parts' | 'WM Parts' | 'TV Parts' | 'General';
  brand: string;
  branch: BranchId;
  branchName: string;
  stock: number;
  minStock: number;
  purchaseCost: number;
  sellingPrice: number;
  status: StockStatus;
}

export interface SparePartUsageRecord {
  id: string;
  serviceId: string;
  technician: string;
  partName: string;
  quantity: number;
  date: string;
  cost: number;
}

export interface PurchaseProductLineItem {
  id: string;
  productId: string;
  productName: string;
  category: string;
  quantity: number;
  purchaseCost: number;
  total: number;
}

export interface PurchaseRecord {
  id: string;
  date: string;
  supplierId: string;
  supplierName: string;
  branch: BranchId;
  branchName: string;
  invoiceNumber: string;
  items: PurchaseProductLineItem[];
  itemsCount: number;
  subtotal: number;
  tax: number;
  totalCost: number;
  paid: number;
  pending: number;
  paymentStatus: 'Paid' | 'Partial' | 'Pending';
  paymentMethod: PaymentMethod;
  notes?: string;
}

export interface SupplierPurchaseHistoryItem {
  id: string;
  date: string;
  purchaseId: string;
  itemsCount: number;
  totalAmount: number;
  paidAmount: number;
  status: 'Paid' | 'Partial' | 'Pending';
}

export interface SupplierPaymentHistoryItem {
  id: string;
  date: string;
  purchaseId: string;
  amount: number;
  method: PaymentMethod;
  reference: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  categoriesSupplied: string[];
  totalPurchases: number;
  paid: number;
  pending: number;
  status: 'Active' | 'Inactive';
  ordersCount: number;
  purchaseHistory: SupplierPurchaseHistoryItem[];
  paymentHistory: SupplierPaymentHistoryItem[];
}

// ==========================================
// PHASE 5: EXPENSES, PAYMENTS, REPORTS, FINANCIALS & SETTINGS
// ==========================================

export type ExpenseCategory =
  | 'Salary'
  | 'Rent'
  | 'Electricity'
  | 'Transport'
  | 'Marketing'
  | 'Spare Parts'
  | 'Maintenance'
  | 'Other';

export interface ExpenseRecord {
  id: string; // e.g. EXP10023
  date: string;
  category: ExpenseCategory;
  description: string;
  branch: BranchId;
  branchName: string;
  amount: number;
  addedBy: string;
  paymentMethod: PaymentMethod;
  attachmentUrl?: string;
}

export interface PaymentTransaction {
  id: string; // e.g. PAY10045
  date: string;
  partyType: 'Customer' | 'Supplier' | 'Service';
  partyName: string;
  reference: string; // e.g. INV10045, PUR10046, SRV10035
  amount: number;
  method: PaymentMethod;
  status: 'Received' | 'Paid' | 'Pending';
  branch: BranchId;
  branchName: string;
  notes?: string;
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Manager' | 'Sales Executive' | 'Technician' | 'Accountant';
  branch: string;
  status: 'Active' | 'Inactive';
  lastLogin: string;
  phone?: string;
}

export interface RolePermission {
  roleName: string;
  description: string;
  permissions: {
    dashboard: boolean;
    sales: boolean;
    services: boolean;
    stock: boolean;
    reports: boolean;
    settings: boolean;
  };
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  module: string;
  details: string;
}

export interface ReportConfig {
  id: string;
  suite: 'Sales' | 'Services' | 'Customers' | 'Employees' | 'Financial' | 'Stock';
  title: string;
  description: string;
  iconName: string;
}
