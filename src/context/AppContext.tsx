import React, { createContext, useContext, useState } from 'react';
import type {
  Branch,
  BranchId,
  NavigationItem,
  NotificationItem,
  UserProfile,
  PendingPayment,
  PendingService,
  LowStockItem,
  Customer,
  CatalogProduct,
  SaleInvoice,
  SalesSubView,
  CustomersSubView,
  ServicesSubView,
  EmployeesSubView,
  TechniciansSubView,
  ProductsSubView,
  StockSubView,
  SparePartsSubView,
  PurchasesSubView,
  SuppliersSubView,
  ExpensesSubView,
  PaymentsSubView,
  ReportsSubView,
  SettingsSubView,
  BranchesSubView,
  PaymentMethod,
  ServiceJob,
  SparePartUsed,
  Employee,
  Technician,
  ProductItem,
  StockMovementRecord,
  SparePartInventoryItem,
  SparePartUsageRecord,
  PurchaseRecord,
  Supplier,
  ExpenseRecord,
  PaymentTransaction,
  SystemUser,
  RolePermission,
  ActivityLogItem,
  ReportConfig,
  DashboardViewMode
} from '../types';
import {
  mockBranches,
  mockNotifications,
  mockUserProfile,
  mockPendingPayments,
  mockPendingServices,
  mockLowStockItems,
  mockCustomers,
  mockCatalogProducts,
  mockInvoices,
  mockServiceJobs,
  mockEmployees,
  mockTechnicians,
  mockProductItems,
  mockStockMovementRecords,
  mockSparePartInventoryItems,
  mockSparePartsUsageRecords,
  mockPurchaseRecords,
  mockSuppliers,
  mockExpenseRecords,
  mockPaymentTransactions,
  mockSystemUsers,
  mockRolePermissions,
  mockActivityLogs,
  mockReportConfigs
} from '../data/mockData';
import { useToast } from './ToastContext';

interface AppContextType {
  // Navigation & Shell
  activeNav: NavigationItem;
  setActiveNav: (nav: NavigationItem) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
  isMobileDrawerOpen: boolean;
  setIsMobileDrawerOpen: (open: boolean) => void;

  // Subviews
  salesSubView: SalesSubView;
  setSalesSubView: (view: SalesSubView) => void;
  customersSubView: CustomersSubView;
  setCustomersSubView: (view: CustomersSubView) => void;
  servicesSubView: ServicesSubView;
  setServicesSubView: (view: ServicesSubView) => void;
  employeesSubView: EmployeesSubView;
  setEmployeesSubView: (view: EmployeesSubView) => void;
  techniciansSubView: TechniciansSubView;
  setTechniciansSubView: (view: TechniciansSubView) => void;
  productsSubView: ProductsSubView;
  setProductsSubView: (view: ProductsSubView) => void;
  stockSubView: StockSubView;
  setStockSubView: (view: StockSubView) => void;
  sparePartsSubView: SparePartsSubView;
  setSparePartsSubView: (view: SparePartsSubView) => void;
  purchasesSubView: PurchasesSubView;
  setPurchasesSubView: (view: PurchasesSubView) => void;
  suppliersSubView: SuppliersSubView;
  setSuppliersSubView: (view: SuppliersSubView) => void;

  // Phase 5 Subviews
  expensesSubView: ExpensesSubView;
  setExpensesSubView: (view: ExpensesSubView) => void;
  paymentsSubView: PaymentsSubView;
  setPaymentsSubView: (view: PaymentsSubView) => void;
  reportsSubView: ReportsSubView;
  setReportsSubView: (view: ReportsSubView) => void;
  settingsSubView: SettingsSubView;
  setSettingsSubView: (view: SettingsSubView) => void;
  branchesSubView: BranchesSubView;
  setBranchesSubView: (view: BranchesSubView) => void;
  activeReportId: string | null;
  setActiveReportId: (id: string | null) => void;

  // Selected Entities
  selectedInvoice: SaleInvoice | null;
  setSelectedInvoice: (invoice: SaleInvoice | null) => void;
  selectedCustomer: Customer | null;
  setSelectedCustomer: (customer: Customer | null) => void;
  selectedServiceJob: ServiceJob | null;
  setSelectedServiceJob: (job: ServiceJob | null) => void;
  selectedEmployee: Employee | null;
  setSelectedEmployee: (emp: Employee | null) => void;
  selectedTechnician: Technician | null;
  setSelectedTechnician: (tech: Technician | null) => void;
  selectedProduct: ProductItem | null;
  setSelectedProduct: (prod: ProductItem | null) => void;
  selectedSupplier: Supplier | null;
  setSelectedSupplier: (sup: Supplier | null) => void;
  selectedPurchase: PurchaseRecord | null;
  setSelectedPurchase: (pur: PurchaseRecord | null) => void;

  // Navigators
  navigateToInvoice: (invoiceIdOrInvoice: string | SaleInvoice) => void;
  navigateToCustomer: (customerIdOrCustomer: string | Customer) => void;
  navigateToCreateSale: (customer?: Customer | null) => void;
  navigateToServiceDetails: (jobIdOrJob: string | ServiceJob) => void;
  navigateToNewServiceRequest: (customer?: Customer | null) => void;
  navigateToEmployee: (empIdOrEmp: string | Employee) => void;
  navigateToTechnician: (techIdOrTech: string | Technician) => void;
  navigateToProduct: (prodIdOrProd: string | ProductItem) => void;
  navigateToSupplier: (supIdOrSup: string | Supplier) => void;
  navigateToCreatePurchase: (supplier?: Supplier | null) => void;
  navigateToStockTransfer: (product?: ProductItem | null) => void;
  navigateToStockOverview: () => void;
  navigateToReport: (reportId: string) => void;
  navigateToFinancialDashboard: () => void;

  // Global Filters
  selectedBranch: BranchId;
  setSelectedBranch: (branch: BranchId) => void;
  dateRange: string;
  setDateRange: (range: string) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;

  // Notifications
  notifications: NotificationItem[];
  unreadNotificationsCount: number;
  markAllNotificationsAsRead: () => void;
  markNotificationAsRead: (id: string) => void;
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (open: boolean | ((prev: boolean) => boolean)) => void;

  // User Profile
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;

  // Modals
  isExportModalOpen: boolean;
  setIsExportModalOpen: (open: boolean) => void;
  isAddCustomerModalOpen: boolean;
  setIsAddCustomerModalOpen: (open: boolean) => void;
  isAddSparePartModalOpen: boolean;
  setIsAddSparePartModalOpen: (open: boolean) => void;
  isAddEmployeeModalOpen: boolean;
  setIsAddEmployeeModalOpen: (open: boolean) => void;
  isAddProductModalOpen: boolean;
  setIsAddProductModalOpen: (open: boolean) => void;
  isAddSparePartInventoryModalOpen: boolean;
  setIsAddSparePartInventoryModalOpen: (open: boolean) => void;
  isAddSupplierModalOpen: boolean;
  setIsAddSupplierModalOpen: (open: boolean) => void;
  isAddExpenseModalOpen: boolean;
  setIsAddExpenseModalOpen: (open: boolean) => void;
  isRecordPaymentModalOpen: boolean;
  setIsRecordPaymentModalOpen: (open: boolean) => void;
  isAddUserModalOpen: boolean;
  setIsAddUserModalOpen: (open: boolean) => void;
  isProfitLossModalOpen: boolean;
  setIsProfitLossModalOpen: (open: boolean) => void;
  isAddBranchModalOpen: boolean;
  setIsAddBranchModalOpen: (open: boolean) => void;
  
  // Branches
  branches: Branch[];
  addBranch: (newBranch: Omit<Branch, 'id'>) => void;
  
  selectedPayment: PendingPayment | null;
  setSelectedPayment: (payment: PendingPayment | null) => void;
  selectedService: PendingService | null;
  setSelectedService: (service: PendingService | null) => void;
  selectedStockItem: LowStockItem | null;
  setSelectedStockItem: (item: LowStockItem | null) => void;

  // Collections & Handlers
  payments: PendingPayment[];
  recordPayment: (paymentId: string, amount: number) => void;
  services: PendingService[];
  updateServiceStatus: (serviceId: string, status: PendingService['status'], technician?: string) => void;
  stockItems: LowStockItem[];
  reorderStock: (itemId: string, quantity: number) => void;

  // Phase 2 Datasets & Operations
  customers: Customer[];
  addNewCustomer: (customer: Customer) => void;
  updateCustomer: (customer: Customer) => void;
  catalogProducts: CatalogProduct[];
  invoices: SaleInvoice[];
  addNewSale: (invoice: SaleInvoice) => void;
  recordInvoicePayment: (invoiceId: string, amountPaid: number, method: PaymentMethod) => void;

  // Phase 3 Datasets & Operations
  serviceJobs: ServiceJob[];
  addNewServiceJob: (job: ServiceJob) => void;
  updateServiceJob: (job: ServiceJob) => void;
  advanceServiceStage: (jobId: string, nextStage: ServiceJob['status']) => void;
  addSparePartToJob: (jobId: string, part: SparePartUsed) => void;
  recordServiceJobPayment: (jobId: string, amountPaid: number, method: PaymentMethod) => void;
  employees: Employee[];
  addNewEmployee: (employee: Employee) => void;
  updateEmployee: (employee: Employee) => void;
  technicians: Technician[];

  // Phase 4 Datasets & Operations
  productItems: ProductItem[];
  addNewProduct: (product: ProductItem) => void;
  updateProduct: (product: ProductItem) => void;
  stockMovements: StockMovementRecord[];
  executeStockTransfer: (fromBranch: BranchId, toBranch: BranchId, productId: string, quantity: number, reason: string) => void;
  sparePartInventory: SparePartInventoryItem[];
  addNewSparePartInventoryItem: (part: SparePartInventoryItem) => void;
  sparePartsUsage: SparePartUsageRecord[];
  purchases: PurchaseRecord[];
  addNewPurchase: (purchase: PurchaseRecord) => void;
  recordPurchasePayment: (purchaseId: string, amountPaid: number, method: PaymentMethod) => void;
  suppliers: Supplier[];
  addNewSupplier: (supplier: Supplier) => void;
  updateSupplier: (supplier: Supplier) => void;

  // Phase 5 Datasets & Operations
  expenses: ExpenseRecord[];
  addNewExpense: (expense: ExpenseRecord) => void;
  paymentTransactions: PaymentTransaction[];
  recordNewPayment: (payment: PaymentTransaction) => void;
  systemUsers: SystemUser[];
  addNewUser: (user: SystemUser) => void;
  rolePermissions: RolePermission[];
  activityLogs: ActivityLogItem[];
  reportConfigs: ReportConfig[];

  dashboardViewMode: DashboardViewMode;
  setDashboardViewMode: (mode: DashboardViewMode) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();

  // Navigation State
  const [activeNav, setActiveNav] = useState<NavigationItem>('Dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);

  // Subviews
  const [salesSubView, setSalesSubView] = useState<SalesSubView>('list');
  const [customersSubView, setCustomersSubView] = useState<CustomersSubView>('list');
  const [servicesSubView, setServicesSubView] = useState<ServicesSubView>('dashboard');
  const [employeesSubView, setEmployeesSubView] = useState<EmployeesSubView>('list');
  const [techniciansSubView, setTechniciansSubView] = useState<TechniciansSubView>('list');
  const [productsSubView, setProductsSubView] = useState<ProductsSubView>('list');
  const [stockSubView, setStockSubView] = useState<StockSubView>('overview');
  const [sparePartsSubView, setSparePartsSubView] = useState<SparePartsSubView>('list');
  const [purchasesSubView, setPurchasesSubView] = useState<PurchasesSubView>('list');
  const [suppliersSubView, setSuppliersSubView] = useState<SuppliersSubView>('list');

  // Phase 5 Subviews
  const [expensesSubView, setExpensesSubView] = useState<ExpensesSubView>('list');
  const [paymentsSubView, setPaymentsSubView] = useState<PaymentsSubView>('customer');
  const [reportsSubView, setReportsSubView] = useState<ReportsSubView>('hub');
  const [settingsSubView, setSettingsSubView] = useState<SettingsSubView>('business');
  const [branchesSubView, setBranchesSubView] = useState<BranchesSubView>('overview');
  const [activeReportId, setActiveReportId] = useState<string | null>(null);

  // Selected Entities
  const [selectedInvoice, setSelectedInvoice] = useState<SaleInvoice | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedServiceJob, setSelectedServiceJob] = useState<ServiceJob | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [selectedTechnician, setSelectedTechnician] = useState<Technician | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [selectedPurchase, setSelectedPurchase] = useState<PurchaseRecord | null>(null);

  // Global Filters
  const [selectedBranch, setSelectedBranch] = useState<BranchId>('all');
  const [dateRange, setDateRange] = useState<string>('01 May 2024 - 31 May 2024');
  const [dashboardViewMode, setDashboardViewMode] = useState<DashboardViewMode>('standard');

  // Global Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);

  // User Profile
  const [userProfile, setUserProfile] = useState<UserProfile>(mockUserProfile);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);

  // Modals
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isAddCustomerModalOpen, setIsAddCustomerModalOpen] = useState<boolean>(false);
  const [isAddSparePartModalOpen, setIsAddSparePartModalOpen] = useState<boolean>(false);
  const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState<boolean>(false);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState<boolean>(false);
  const [isAddSparePartInventoryModalOpen, setIsAddSparePartInventoryModalOpen] = useState<boolean>(false);
  const [isAddSupplierModalOpen, setIsAddSupplierModalOpen] = useState<boolean>(false);
  const [isAddExpenseModalOpen, setIsAddExpenseModalOpen] = useState<boolean>(false);
  const [isRecordPaymentModalOpen, setIsRecordPaymentModalOpen] = useState<boolean>(false);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState<boolean>(false);
  const [isProfitLossModalOpen, setIsProfitLossModalOpen] = useState<boolean>(false);
  const [isAddBranchModalOpen, setIsAddBranchModalOpen] = useState<boolean>(false);
  const [branches, setBranches] = useState<Branch[]>(mockBranches);

  const [selectedPayment, setSelectedPayment] = useState<PendingPayment | null>(null);
  const [selectedService, setSelectedService] = useState<PendingService | null>(null);
  const [selectedStockItem, setSelectedStockItem] = useState<LowStockItem | null>(null);

  // Datasets
  const [payments, setPayments] = useState<PendingPayment[]>(mockPendingPayments);
  const [services, setServices] = useState<PendingService[]>(mockPendingServices);
  const [stockItems, setStockItems] = useState<LowStockItem[]>(mockLowStockItems);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [catalogProducts, setCatalogProducts] = useState<CatalogProduct[]>(mockCatalogProducts);
  const [invoices, setInvoices] = useState<SaleInvoice[]>(mockInvoices);
  const [serviceJobs, setServiceJobs] = useState<ServiceJob[]>(mockServiceJobs);
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
  const [technicians] = useState<Technician[]>(mockTechnicians);
  const [productItems, setProductItems] = useState<ProductItem[]>(mockProductItems);
  const [stockMovements, setStockMovements] = useState<StockMovementRecord[]>(mockStockMovementRecords);
  const [sparePartInventory, setSparePartInventory] = useState<SparePartInventoryItem[]>(mockSparePartInventoryItems);
  const [sparePartsUsage, setSparePartsUsage] = useState<SparePartUsageRecord[]>(mockSparePartsUsageRecords);
  const [purchases, setPurchases] = useState<PurchaseRecord[]>(mockPurchaseRecords);
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);

  // Phase 5 Collections
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(mockExpenseRecords);
  const [paymentTransactions, setPaymentTransactions] = useState<PaymentTransaction[]>(mockPaymentTransactions);
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>(mockSystemUsers);
  const [rolePermissions] = useState<RolePermission[]>(mockRolePermissions);
  const [activityLogs] = useState<ActivityLogItem[]>(mockActivityLogs);
  const [reportConfigs] = useState<ReportConfig[]>(mockReportConfigs);

  // Notification methods
  const unreadNotificationsCount = notifications.filter((n) => !n.isRead).length;

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast('Notifications Updated', 'All notifications have been marked as read.', 'info');
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const updateUserProfile = (updated: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...updated }));
    showToast('Profile Updated', 'Your profile details have been saved successfully.', 'success');
  };

  // Navigators
  const navigateToInvoice = (invoiceIdOrInvoice: string | SaleInvoice) => {
    if (typeof invoiceIdOrInvoice === 'string') {
      const inv = invoices.find((i) => i.id === invoiceIdOrInvoice || i.invoiceNumber === invoiceIdOrInvoice);
      if (inv) {
        setSelectedInvoice(inv);
      }
    } else {
      setSelectedInvoice(invoiceIdOrInvoice);
    }
    setActiveNav('Sales & Billing');
    setSalesSubView('invoice');
  };

  const navigateToCustomer = (customerIdOrCustomer: string | Customer) => {
    if (typeof customerIdOrCustomer === 'string') {
      const cust = customers.find((c) => c.id === customerIdOrCustomer || c.name.toLowerCase() === customerIdOrCustomer.toLowerCase());
      if (cust) {
        setSelectedCustomer(cust);
      }
    } else {
      setSelectedCustomer(customerIdOrCustomer);
    }
    setActiveNav('Customers');
    setCustomersSubView('details');
  };

  const navigateToCreateSale = (customer?: Customer | null) => {
    if (customer) {
      setSelectedCustomer(customer);
    }
    setActiveNav('Sales & Billing');
    setSalesSubView('create');
  };

  const navigateToServiceDetails = (jobIdOrJob: string | ServiceJob) => {
    if (typeof jobIdOrJob === 'string') {
      const job = serviceJobs.find((j) => j.id === jobIdOrJob);
      if (job) {
        setSelectedServiceJob(job);
      }
    } else {
      setSelectedServiceJob(jobIdOrJob);
    }
    setActiveNav('Services');
    setServicesSubView('details');
  };

  const navigateToNewServiceRequest = (customer?: Customer | null) => {
    if (customer) {
      setSelectedCustomer(customer);
    }
    setActiveNav('Services');
    setServicesSubView('new-request');
  };

  const navigateToEmployee = (empIdOrEmp: string | Employee) => {
    if (typeof empIdOrEmp === 'string') {
      const emp = employees.find((e) => e.id === empIdOrEmp || e.name.toLowerCase() === empIdOrEmp.toLowerCase());
      if (emp) {
        setSelectedEmployee(emp);
      }
    } else {
      setSelectedEmployee(empIdOrEmp);
    }
    setActiveNav('Employees');
    setEmployeesSubView('details');
  };

  const navigateToTechnician = (techIdOrTech: string | Technician) => {
    if (typeof techIdOrTech === 'string') {
      const tech = technicians.find((t) => t.id === techIdOrTech || t.name.toLowerCase() === techIdOrTech.toLowerCase());
      if (tech) {
        setSelectedTechnician(tech);
      }
    } else {
      setSelectedTechnician(techIdOrTech);
    }
    setActiveNav('Technicians');
    setTechniciansSubView('details');
  };

  const navigateToProduct = (prodIdOrProd: string | ProductItem) => {
    if (typeof prodIdOrProd === 'string') {
      const prod = productItems.find((p) => p.id === prodIdOrProd);
      if (prod) setSelectedProduct(prod);
    } else {
      setSelectedProduct(prodIdOrProd);
    }
    setActiveNav('Products');
    setProductsSubView('list');
  };

  const navigateToSupplier = (supIdOrSup: string | Supplier) => {
    if (typeof supIdOrSup === 'string') {
      const sup = suppliers.find((s) => s.id === supIdOrSup || s.name.toLowerCase() === supIdOrSup.toLowerCase());
      if (sup) setSelectedSupplier(sup);
    } else {
      setSelectedSupplier(supIdOrSup);
    }
    setActiveNav('Suppliers');
    setSuppliersSubView('details');
  };

  const navigateToCreatePurchase = (supplier?: Supplier | null) => {
    if (supplier) setSelectedSupplier(supplier);
    setActiveNav('Purchases');
    setPurchasesSubView('create');
  };

  const navigateToStockTransfer = (product?: ProductItem | null) => {
    if (product) setSelectedProduct(product);
    setActiveNav('Stock');
    setStockSubView('transfer');
  };

  const navigateToStockOverview = () => {
    setActiveNav('Stock');
    setStockSubView('overview');
  };

  const navigateToReport = (reportId: string) => {
    setActiveReportId(reportId);
    setActiveNav('Reports');
    setReportsSubView('detail');
  };

  const navigateToFinancialDashboard = () => {
    setActiveNav('Reports');
    setReportsSubView('financial-dashboard');
  };

  // Phase 1 Operations
  const recordPayment = (paymentId: string, amount: number) => {
    setPayments((prev) =>
      prev.map((p) => {
        if (p.id === paymentId) {
          const newPaid = p.paidAmount + amount;
          const newPending = Math.max(0, p.totalAmount - newPaid);
          return {
            ...p,
            paidAmount: newPaid,
            pendingAmount: newPending,
            status: newPending === 0 ? 'Pending' : 'Partially Paid',
          };
        }
        return p;
      })
    );
  };

  const updateServiceStatus = (serviceId: string, status: PendingService['status'], technician?: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, status, ...(technician && { technician }) } : s))
    );
  };

  const reorderStock = (itemId: string, quantity: number) => {
    setStockItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const updatedStock = item.currentStock + quantity;
          return {
            ...item,
            currentStock: updatedStock,
            status: updatedStock >= item.minStock ? 'In Stock' : 'Low Stock',
          };
        }
        return item;
      })
    );
  };

  // Phase 2 Operations
  const addNewCustomer = (customer: Customer) => {
    setCustomers((prev) => [customer, ...prev]);
    showToast('Customer Registered', `${customer.name} has been added to customer directory.`, 'success');
    setIsAddCustomerModalOpen(false);
  };

  const updateCustomer = (customer: Customer) => {
    setCustomers((prev) => prev.map((c) => (c.id === customer.id ? customer : c)));
    showToast('Customer Updated', `${customer.name} details have been updated.`, 'info');
  };

  const addNewSale = (invoice: SaleInvoice) => {
    setInvoices((prev) => [invoice, ...prev]);

    // Decrement stock for sold products
    invoice.items.forEach((lineItem) => {
      setCatalogProducts((prev) =>
        prev.map((p) => (p.id === lineItem.productId ? { ...p, availableStock: Math.max(0, p.availableStock - lineItem.quantity) } : p))
      );
      setProductItems((prev) =>
        prev.map((p) => {
          if (p.id === lineItem.productId || p.name === lineItem.productName) {
            const newStock = Math.max(0, p.currentStock - lineItem.quantity);
            return {
              ...p,
              currentStock: newStock,
              status: newStock === 0 ? 'Out of Stock' : newStock <= p.minStock ? 'Low Stock' : 'In Stock',
            };
          }
          return p;
        })
      );

      // Log movement ledger
      const movement: StockMovementRecord = {
        id: `MOV-${Date.now()}-${Math.floor(Math.random() * 100)}`,
        date: invoice.date,
        productId: lineItem.productId,
        productName: lineItem.productName,
        branch: invoice.branch,
        branchName: invoice.branchName,
        type: 'Sale',
        quantity: -lineItem.quantity,
        previousStock: lineItem.availableStock,
        newStock: Math.max(0, lineItem.availableStock - lineItem.quantity),
        reference: invoice.invoiceNumber,
        user: userProfile.name,
      };
      setStockMovements((prev) => [movement, ...prev]);
    });

    // Update customer total purchases
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === invoice.customerId) {
          return {
            ...c,
            totalPurchases: c.totalPurchases + invoice.grandTotal,
            pendingPayment: c.pendingPayment + invoice.pendingAmount,
            lastActivity: invoice.date,
          };
        }
        return c;
      })
    );

    // If initial payment was made, add payment transaction
    if (invoice.paidAmount > 0) {
      const paymentTxn: PaymentTransaction = {
        id: `PAY${10052 + Math.floor(Math.random() * 900)}`,
        date: invoice.date,
        partyType: 'Customer',
        partyName: invoice.customerName,
        reference: invoice.invoiceNumber,
        amount: invoice.paidAmount,
        method: invoice.paymentMethod,
        status: 'Received',
        branch: invoice.branch,
        branchName: invoice.branchName,
        notes: `Sale payment for ${invoice.invoiceNumber}`,
      };
      setPaymentTransactions((prev) => [paymentTxn, ...prev]);
    }

    setSelectedInvoice(invoice);
    setActiveNav('Sales & Billing');
    setSalesSubView('invoice');
    showToast('Invoice Created', `Invoice ${invoice.invoiceNumber} generated & stock updated successfully!`, 'success');
  };

  const recordInvoicePayment = (invoiceId: string, amountPaid: number, method: PaymentMethod) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id === invoiceId || inv.invoiceNumber === invoiceId) {
          const newPaid = inv.paidAmount + amountPaid;
          const newPending = Math.max(0, inv.grandTotal - newPaid);
          const updated = {
            ...inv,
            paidAmount: newPaid,
            pendingAmount: newPending,
            paymentStatus: (newPending === 0 ? 'Paid' : 'Partial') as any,
            paymentMethod: method,
          };
          if (selectedInvoice && selectedInvoice.id === inv.id) {
            setSelectedInvoice(updated);
          }
          return updated;
        }
        return inv;
      })
    );

    showToast('Payment Recorded', `Payment of ₹${amountPaid.toLocaleString('en-IN')} recorded successfully.`, 'success');
  };

  // Phase 3 Operations
  const addNewServiceJob = (job: ServiceJob) => {
    setServiceJobs((prev) => [job, ...prev]);
    setSelectedServiceJob(job);
    setActiveNav('Services');
    setServicesSubView('details');
    showToast('Service Request Logged', `Job ${job.id} registered for ${job.customerName}.`, 'success');
  };

  const updateServiceJob = (job: ServiceJob) => {
    setServiceJobs((prev) => prev.map((j) => (j.id === job.id ? job : j)));
    if (selectedServiceJob?.id === job.id) {
      setSelectedServiceJob(job);
    }
    showToast('Job Updated', `Service job ${job.id} details have been updated.`, 'info');
  };

  const advanceServiceStage = (jobId: string, nextStage: ServiceJob['status']) => {
    setServiceJobs((prev) =>
      prev.map((job) => {
        if (job.id === jobId) {
          const updatedTimeline = job.timeline.map((step) => {
            if (nextStage === 'Assigned' && step.stage === 'Technician Assigned') return { ...step, completed: true, timestamp: 'Today, Just now' };
            if (nextStage === 'In Progress' && (step.stage === 'In Progress' || step.stage === 'Technician Assigned')) return { ...step, completed: true, timestamp: 'Today, Just now' };
            if (nextStage === 'Parts Used' && (step.stage === 'Parts Used' || step.stage === 'In Progress')) return { ...step, completed: true, timestamp: 'Today, Just now' };
            if (nextStage === 'Completed') return { ...step, completed: true, timestamp: step.timestamp || 'Today, Just now' };
            return step;
          });

          const updatedJob: ServiceJob = {
            ...job,
            status: nextStage,
            timeline: updatedTimeline,
          };

          if (selectedServiceJob?.id === jobId) {
            setSelectedServiceJob(updatedJob);
          }
          return updatedJob;
        }
        return job;
      })
    );
    showToast('Stage Advanced', `Job ${jobId} moved to ${nextStage}.`, 'success');
  };

  const addSparePartToJob = (jobId: string, part: SparePartUsed) => {
    setServiceJobs((prev) =>
      prev.map((job) => {
        if (job.id === jobId) {
          const existingParts = job.spareParts || [];
          const updatedParts = [...existingParts, part];
          const newPartsCost = updatedParts.reduce((acc, p) => acc + p.total, 0);
          const newTotal = job.serviceCharge + newPartsCost;
          const newPending = Math.max(0, newTotal - job.paidAmount);

          const updatedJob: ServiceJob = {
            ...job,
            spareParts: updatedParts,
            partsCost: newPartsCost,
            totalAmount: newTotal,
            pendingAmount: newPending,
            status: job.status === 'Assigned' || job.status === 'In Progress' ? 'Parts Used' : job.status,
          };

          if (selectedServiceJob?.id === jobId) {
            setSelectedServiceJob(updatedJob);
          }
          return updatedJob;
        }
        return job;
      })
    );

    // Decrement spare parts inventory
    setSparePartInventory((prev) =>
      prev.map((p) => {
        if (p.partName.toLowerCase() === part.partName.toLowerCase()) {
          const newStock = Math.max(0, p.stock - part.quantity);
          return {
            ...p,
            stock: newStock,
            status: newStock === 0 ? 'Out of Stock' : newStock <= p.minStock ? 'Low Stock' : 'In Stock',
          };
        }
        return p;
      })
    );

    // Add usage log
    const usageLog: SparePartUsageRecord = {
      id: `USE-${Date.now()}`,
      serviceId: jobId,
      technician: selectedServiceJob?.technician || 'Amit Sharma',
      partName: part.partName,
      quantity: part.quantity,
      date: 'Today',
      cost: part.total,
    };
    setSparePartsUsage((prev) => [usageLog, ...prev]);

    showToast('Spare Part Added', `${part.partName} attached & parts inventory updated.`, 'success');
    setIsAddSparePartModalOpen(false);
  };

  const recordServiceJobPayment = (jobId: string, amountPaid: number, method: PaymentMethod) => {
    setServiceJobs((prev) =>
      prev.map((job) => {
        if (job.id === jobId) {
          const newPaid = job.paidAmount + amountPaid;
          const newPending = Math.max(0, job.totalAmount - newPaid);
          const newPaymentStatus = newPending === 0 ? 'Paid' : ('Partial' as any);

          const updatedTimeline = job.timeline.map((step) =>
            step.stage === 'Payment Received' ? { ...step, completed: true, timestamp: 'Today, Just now' } : step
          );

          const updatedJob: ServiceJob = {
            ...job,
            paidAmount: newPaid,
            pendingAmount: newPending,
            paymentStatus: newPaymentStatus,
            paymentMethod: method,
            timeline: updatedTimeline,
          };

          if (selectedServiceJob?.id === jobId) {
            setSelectedServiceJob(updatedJob);
          }
          return updatedJob;
        }
        return job;
      })
    );

    // Add payment transaction
    const txn: PaymentTransaction = {
      id: `PAY${10053 + Math.floor(Math.random() * 900)}`,
      date: 'Today',
      partyType: 'Service',
      partyName: selectedServiceJob?.customerName || 'Customer',
      reference: jobId,
      amount: amountPaid,
      method,
      status: 'Received',
      branch: selectedServiceJob?.branch || 'branch-1',
      branchName: selectedServiceJob?.branchName || 'Branch 1 - Mumbai Main',
      notes: `Service charges payment for ${jobId}`,
    };
    setPaymentTransactions((prev) => [txn, ...prev]);

    showToast('Payment Received', `₹${amountPaid.toLocaleString('en-IN')} collected for ${jobId}.`, 'success');
  };

  const addNewEmployee = (employee: Employee) => {
    setEmployees((prev) => [employee, ...prev]);
    showToast('Employee Registered', `${employee.name} added to staff roster.`, 'success');
    setIsAddEmployeeModalOpen(false);
  };

  const updateEmployee = (employee: Employee) => {
    setEmployees((prev) => prev.map((e) => (e.id === employee.id ? employee : e)));
    if (selectedEmployee?.id === employee.id) {
      setSelectedEmployee(employee);
    }
    showToast('Employee Updated', `${employee.name} details have been saved.`, 'info');
  };

  // Phase 4 Operations
  const addNewProduct = (product: ProductItem) => {
    setProductItems((prev) => [product, ...prev]);
    showToast('Product Added', `${product.name} registered in inventory catalog.`, 'success');
    setIsAddProductModalOpen(false);
  };

  const updateProduct = (product: ProductItem) => {
    setProductItems((prev) => prev.map((p) => (p.id === product.id ? product : p)));
    showToast('Product Updated', `${product.name} details updated.`, 'info');
  };

  const executeStockTransfer = (fromBranch: BranchId, toBranch: BranchId, productId: string, quantity: number, reason: string) => {
    const prod = productItems.find((p) => p.id === productId);
    if (!prod) return;

    // Source branch deduction & target branch increment
    setProductItems((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newQty = Math.max(0, p.currentStock - quantity);
          return {
            ...p,
            currentStock: newQty,
            status: newQty === 0 ? 'Out of Stock' : newQty <= p.minStock ? 'Low Stock' : 'In Stock',
          };
        }
        return p;
      })
    );

    // Log Stock Movement
    const movement: StockMovementRecord = {
      id: `MOV-TRF-${Date.now()}`,
      date: 'Today',
      productId: prod.id,
      productName: prod.name,
      branch: fromBranch,
      branchName: fromBranch === 'branch-1' ? 'Branch 1' : 'Branch 2',
      type: 'Branch Transfer',
      quantity: -quantity,
      previousStock: prod.currentStock,
      newStock: Math.max(0, prod.currentStock - quantity),
      reference: `TRF-${reason.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      user: userProfile.name,
    };
    setStockMovements((prev) => [movement, ...prev]);

    showToast('Stock Transferred', `Successfully transferred ${quantity} units of ${prod.name} to ${toBranch === 'branch-1' ? 'Branch 1' : 'Branch 2'}.`, 'success');
    setStockSubView('overview');
  };

  const addNewSparePartInventoryItem = (part: SparePartInventoryItem) => {
    setSparePartInventory((prev) => [part, ...prev]);
    showToast('Spare Part Added', `${part.partName} added to spare parts inventory.`, 'success');
    setIsAddSparePartInventoryModalOpen(false);
  };

  const addNewPurchase = (purchase: PurchaseRecord) => {
    setPurchases((prev) => [purchase, ...prev]);

    // Automatically increase product stock for items
    purchase.items.forEach((line) => {
      setProductItems((prev) =>
        prev.map((p) => {
          if (p.id === line.productId || p.name === line.productName) {
            const updatedStock = p.currentStock + line.quantity;
            return {
              ...p,
              currentStock: updatedStock,
              purchaseCost: line.purchaseCost,
              status: updatedStock >= p.minStock ? 'In Stock' : 'Low Stock',
            };
          }
          return p;
        })
      );

      // Log movement
      const movement: StockMovementRecord = {
        id: `MOV-PUR-${Date.now()}-${Math.floor(Math.random() * 100)}`,
        date: purchase.date,
        productId: line.productId,
        productName: line.productName,
        branch: purchase.branch,
        branchName: purchase.branchName,
        type: 'Purchase',
        quantity: line.quantity,
        previousStock: 10,
        newStock: 10 + line.quantity,
        reference: purchase.id,
        user: userProfile.name,
      };
      setStockMovements((prev) => [movement, ...prev]);
    });

    // Update supplier purchases
    setSuppliers((prev) =>
      prev.map((s) => {
        if (s.id === purchase.supplierId || s.name === purchase.supplierName) {
          return {
            ...s,
            totalPurchases: s.totalPurchases + purchase.totalCost,
            paid: s.paid + purchase.paid,
            pending: s.pending + purchase.pending,
            ordersCount: s.ordersCount + 1,
          };
        }
        return s;
      })
    );

    // If payment made, record transaction
    if (purchase.paid > 0) {
      const payTxn: PaymentTransaction = {
        id: `PAY${10054 + Math.floor(Math.random() * 900)}`,
        date: purchase.date,
        partyType: 'Supplier',
        partyName: purchase.supplierName,
        reference: purchase.id,
        amount: purchase.paid,
        method: purchase.paymentMethod,
        status: 'Paid',
        branch: purchase.branch,
        branchName: purchase.branchName,
        notes: `Purchase settlement for ${purchase.invoiceNumber}`,
      };
      setPaymentTransactions((prev) => [payTxn, ...prev]);
    }

    setActiveNav('Purchases');
    setPurchasesSubView('list');
    showToast('Purchase Recorded', `Purchase ${purchase.id} logged & inventory increased automatically.`, 'success');
  };

  const recordPurchasePayment = (purchaseId: string, amountPaid: number, method: PaymentMethod) => {
    setPurchases((prev) =>
      prev.map((pur) => {
        if (pur.id === purchaseId) {
          const newPaid = pur.paid + amountPaid;
          const newPending = Math.max(0, pur.totalCost - newPaid);
          return {
            ...pur,
            paid: newPaid,
            pending: newPending,
            paymentStatus: newPending === 0 ? 'Paid' : 'Partial',
          };
        }
        return pur;
      })
    );

    const payTxn: PaymentTransaction = {
      id: `PAY${10056 + Math.floor(Math.random() * 900)}`,
      date: 'Today',
      partyType: 'Supplier',
      partyName: 'Supplier Payout',
      reference: purchaseId,
      amount: amountPaid,
      method,
      status: 'Paid',
      branch: selectedBranch === 'all' ? 'branch-1' : selectedBranch,
      branchName: selectedBranch === 'branch-2' ? 'Branch 2 - Pune East' : 'Branch 1 - Mumbai Main',
      notes: `Direct payout for ${purchaseId}`,
    };
    setPaymentTransactions((prev) => [payTxn, ...prev]);

    showToast('Supplier Payment Sent', `Payment of ₹${amountPaid.toLocaleString('en-IN')} recorded for ${purchaseId}.`, 'success');
  };

  const addNewSupplier = (supplier: Supplier) => {
    setSuppliers((prev) => [supplier, ...prev]);
    showToast('Supplier Registered', `${supplier.name} added to vendor directory.`, 'success');
    setIsAddSupplierModalOpen(false);
  };

  const updateSupplier = (supplier: Supplier) => {
    setSuppliers((prev) => prev.map((s) => (s.id === supplier.id ? supplier : s)));
    if (selectedSupplier?.id === supplier.id) {
      setSelectedSupplier(supplier);
    }
    showToast('Supplier Updated', `${supplier.name} profile updated.`, 'info');
  };

  // Phase 5 Operations
  const addNewExpense = (expense: ExpenseRecord) => {
    setExpenses((prev) => [expense, ...prev]);
    showToast('Expense Recorded', `${expense.category} expense of ₹${expense.amount.toLocaleString('en-IN')} added.`, 'success');
    setIsAddExpenseModalOpen(false);
  };

  const recordNewPayment = (payment: PaymentTransaction) => {
    setPaymentTransactions((prev) => [payment, ...prev]);
    showToast('Payment Recorded', `Payment transaction ${payment.id} for ${payment.partyName} saved.`, 'success');
    setIsRecordPaymentModalOpen(false);
  };

  const addNewUser = (user: SystemUser) => {
    setSystemUsers((prev) => [user, ...prev]);
    showToast('User Created', `Team member ${user.name} (${user.role}) added successfully.`, 'success');
    setIsAddUserModalOpen(false);
  };

  const addBranch = (newBranchData: Omit<Branch, 'id'>) => {
    const realBranchesCount = branches.filter((b) => b.id !== 'all').length;
    const newId: BranchId = `branch-${realBranchesCount + 1}`;
    const newBranch: Branch = {
      ...newBranchData,
      id: newId,
      totalRevenue: newBranchData.totalRevenue || 0,
      staffCount: newBranchData.staffCount || 1,
    };
    setBranches((prev) => [...prev, newBranch]);
    showToast('Branch Added', `${newBranch.name} has been added to the branch network.`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        activeNav,
        setActiveNav,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        isMobileDrawerOpen,
        setIsMobileDrawerOpen,
        salesSubView,
        setSalesSubView,
        customersSubView,
        setCustomersSubView,
        servicesSubView,
        setServicesSubView,
        employeesSubView,
        setEmployeesSubView,
        techniciansSubView,
        setTechniciansSubView,
        productsSubView,
        setProductsSubView,
        stockSubView,
        setStockSubView,
        sparePartsSubView,
        setSparePartsSubView,
        purchasesSubView,
        setPurchasesSubView,
        suppliersSubView,
        setSuppliersSubView,
        expensesSubView,
        setExpensesSubView,
        paymentsSubView,
        setPaymentsSubView,
        reportsSubView,
        setReportsSubView,
        settingsSubView,
        setSettingsSubView,
        branchesSubView,
        setBranchesSubView,
        activeReportId,
        setActiveReportId,
        selectedInvoice,
        setSelectedInvoice,
        selectedCustomer,
        setSelectedCustomer,
        selectedServiceJob,
        setSelectedServiceJob,
        selectedEmployee,
        setSelectedEmployee,
        selectedTechnician,
        setSelectedTechnician,
        selectedProduct,
        setSelectedProduct,
        selectedSupplier,
        setSelectedSupplier,
        selectedPurchase,
        setSelectedPurchase,
        navigateToInvoice,
        navigateToCustomer,
        navigateToCreateSale,
        navigateToServiceDetails,
        navigateToNewServiceRequest,
        navigateToEmployee,
        navigateToTechnician,
        navigateToProduct,
        navigateToSupplier,
        navigateToCreatePurchase,
        navigateToStockTransfer,
        navigateToStockOverview,
        navigateToReport,
        navigateToFinancialDashboard,
        selectedBranch,
        setSelectedBranch,
        dateRange,
        setDateRange,
        searchQuery,
        setSearchQuery,
        isSearchModalOpen,
        setIsSearchModalOpen,
        notifications,
        unreadNotificationsCount,
        markAllNotificationsAsRead,
        markNotificationAsRead,
        isNotificationsOpen,
        setIsNotificationsOpen,
        userProfile,
        updateUserProfile,
        isProfileModalOpen,
        setIsProfileModalOpen,
        isExportModalOpen,
        setIsExportModalOpen,
        isAddCustomerModalOpen,
        setIsAddCustomerModalOpen,
        isAddSparePartModalOpen,
        setIsAddSparePartModalOpen,
        isAddEmployeeModalOpen,
        setIsAddEmployeeModalOpen,
        isAddProductModalOpen,
        setIsAddProductModalOpen,
        isAddSparePartInventoryModalOpen,
        setIsAddSparePartInventoryModalOpen,
        isAddSupplierModalOpen,
        setIsAddSupplierModalOpen,
        isAddExpenseModalOpen,
        setIsAddExpenseModalOpen,
        isRecordPaymentModalOpen,
        setIsRecordPaymentModalOpen,
        isAddUserModalOpen,
        setIsAddUserModalOpen,
        isProfitLossModalOpen,
        setIsProfitLossModalOpen,
        selectedPayment,
        setSelectedPayment,
        selectedService,
        setSelectedService,
        selectedStockItem,
        setSelectedStockItem,
        payments,
        recordPayment,
        services,
        updateServiceStatus,
        stockItems,
        reorderStock,
        customers,
        addNewCustomer,
        updateCustomer,
        catalogProducts,
        invoices,
        addNewSale,
        recordInvoicePayment,
        serviceJobs,
        addNewServiceJob,
        updateServiceJob,
        advanceServiceStage,
        addSparePartToJob,
        recordServiceJobPayment,
        employees,
        addNewEmployee,
        updateEmployee,
        technicians,
        productItems,
        addNewProduct,
        updateProduct,
        stockMovements,
        executeStockTransfer,
        sparePartInventory,
        addNewSparePartInventoryItem,
        sparePartsUsage,
        purchases,
        addNewPurchase,
        recordPurchasePayment,
        suppliers,
        addNewSupplier,
        updateSupplier,
        expenses,
        addNewExpense,
        paymentTransactions,
        recordNewPayment,
        systemUsers,
        addNewUser,
        rolePermissions,
        activityLogs,
        reportConfigs,
        dashboardViewMode,
        setDashboardViewMode,
        branches,
        addBranch,
        isAddBranchModalOpen,
        setIsAddBranchModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
