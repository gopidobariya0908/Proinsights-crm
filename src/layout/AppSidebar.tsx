"use client";
import React, { useEffect, useRef, useState,useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import {
  BoxCubeIcon,
  CalenderIcon,
  ChevronDownIcon,
  GridIcon,
  HorizontaLDots,
  ListIcon,
  PageIcon,
  PieChartIcon,
  PlugInIcon,
  TableIcon,
  UserCircleIcon,
  UserIcon,
  GroupIcon,
  DollarLineIcon,
  PaperPlaneIcon,
  TaskIcon,
  ShootingStarIcon,
  DocsIcon,
  ChatIcon,
  BoltIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  EyeIcon,
  PencilIcon,
  TrashBinIcon,
  FileIcon,
  DownloadIcon,
  FolderIcon,
  PlusIcon,
  TimeIcon,
  BellIcon,
  LockIcon,
  MailIcon,
  InfoIcon,
  CopyIcon,
  BoxIcon,
  CheckLineIcon,
  CloseLineIcon,
  EnvelopeIcon,
  EyeCloseIcon,
  MoreDotIcon,
  VideoIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from "../icons/index";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: {
    name: string;
    path: string;
    pro?: boolean;
    new?: boolean;
    icon?: React.ReactNode;
  }[];
};

const navItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    subItems: [
      { name: "Overview", path: "/", pro: false, icon: <EyeIcon /> },
      { name: "Sales Summary", path: "/sales-summary", pro: false, icon: <DollarLineIcon /> },
      { name: "Cash Flow Summary", path: "/cash-flow-summary", pro: false, icon: <ArrowRightIcon /> },
      { name: "Profit & Loss Snapshot", path: "/p&l-snapshot", pro: false, icon: <PieChartIcon /> },
      { name: "KPI Tracker", path: "/kpi-tracker", pro: false, icon: <ShootingStarIcon /> },
      { name: "Real-time Analytics", path: "/real-time-analytics", pro: false, icon: <BoltIcon /> },
    ],
  },
  {
    icon: <UserIcon />,
    name: "Leads Management",
    subItems: [
      { name: "All Leads", path: "/all-leads", pro: false, icon: <ListIcon /> },
      { name: "Qualified Leads", path: "/qualified-leads", pro: false, icon: <CheckCircleIcon /> },
      { name: "Demo Given Leads", path: "/demo-given-leads", pro: false, icon: <VideoIcon /> },
      { name: "Lost Leads", path: "/lost-leads", pro: false, icon: <CloseLineIcon /> },
      { name: "Lead Scoring", path: "/lead-scoring", pro: false, icon: <ShootingStarIcon /> },
      { name: "Source Analytics", path: "/source-analytics", pro: false, icon: <PieChartIcon /> },
      { name: "Follow-up Reminders", path: "/follow-up-reminders", pro: false, icon: <BellIcon /> },
    ],
  },
  {
    icon: <GroupIcon />,
    name: "Customers",
    subItems: [
      { name: "Customer Directory", path: "/customer-directory", pro: false, icon: <ListIcon /> },
      { name: "Add / Edit Customer", path: "/add-edit-customer", pro: false, icon: <PlusIcon /> },
      { name: "Customer Segments", path: "/customer-segments", pro: false, icon: <PieChartIcon /> },
      { name: "Losing Customers Tracker", path: "/losing-customers", pro: false, icon: <ArrowDownIcon /> },
      { name: "Customer Lifetime Value", path: "/clv", pro: false, icon: <DollarLineIcon /> },
      { name: "Feedback Notes", path: "/feedback-notes", pro: false, icon: <ChatIcon /> },
      { name: "Region-wise Analysis", path: "/region-analysis", pro: false, icon: <PieChartIcon /> },
    ],
  },
  {
    icon: <DollarLineIcon />,
    name: "Sales",
    subItems: [
      { name: "Opportunities / Deals", path: "/deals", pro: false, icon: <ShootingStarIcon /> },
      { name: "Quotations", path: "/quotations", pro: false, icon: <FileIcon /> },
      { name: "Orders", path: "/orders", pro: false, icon: <BoxIcon /> },
      { name: "Delivery Notes", path: "/delivery-notes", pro: false, icon: <CopyIcon /> },
      { name: "Invoices", path: "/invoices", pro: false, icon: <DocsIcon /> },
      { name: "Receipts", path: "/receipts", pro: false, icon: <CheckLineIcon /> },
      { name: "Credit Notes", path: "/credit-notes", pro: false, icon: <ArrowDownIcon /> },
      { name: "Salesperson Performance", path: "/sales-performance", pro: false, icon: <UserIcon /> },
      { name: "Territory Sales Report", path: "/territory-sales", pro: false, icon: <PieChartIcon /> },
    ],
  },
  {
    icon: <BoxCubeIcon />,
    name: "Products & Inventory",
    subItems: [
      { name: "Product Master", path: "/product-master", pro: false, icon: <BoxIcon /> },
      { name: "Item Groups", path: "/item-groups", pro: false, icon: <GroupIcon /> },
      { name: "Product Pricing", path: "/product-pricing", pro: false, icon: <DollarLineIcon /> },
      { name: "Discounts & Offers", path: "/discounts", pro: false, icon: <BoltIcon /> },
      { name: "Godown-wise Stock", path: "/godown-stock", pro: false, icon: <BoxCubeIcon /> },
      { name: "Non-Moving / Slow-Moving Items", path: "/slow-moving-items", pro: false, icon: <ArrowDownIcon /> },
      { name: "Stock Valuation", path: "/stock-valuation", pro: false, icon: <PieChartIcon /> },
      { name: "Low Stock Alerts", path: "/low-stock-alerts", pro: false, icon: <BellIcon /> },
    ],
  },
  {
    icon: <PieChartIcon />,
    name: "Finance & Accounting",
    subItems: [
      { name: "Chart of Accounts", path: "/chart-of-accounts", pro: false, icon: <ListIcon /> },
      { name: "General Ledger", path: "/general-ledger", pro: false, icon: <DocsIcon /> },
      { name: "Trial Balance", path: "/trial-balance", pro: false, icon: <FileIcon /> },
      { name: "Profit & Loss", path: "/profit-loss", pro: false, icon: <PieChartIcon /> },
      { name: "Balance Sheet", path: "/balance-sheet", pro: false, icon: <TableIcon /> },
      { name: "Journal Entries", path: "/journal-entries", pro: false, icon: <PencilIcon /> },
      { name: "Bank Reconciliation", path: "/bank-reconciliation", pro: false, icon: <CheckCircleIcon /> },
      { name: "Expense Management", path: "/expense-management", pro: false, icon: <DollarLineIcon /> },
      { name: "Petty Cash", path: "/petty-cash", pro: false, icon: <BoxIcon /> },
      { name: "Tax Summary", path: "/tax-summary", pro: false, icon: <FileIcon /> },
      { name: "Year-End Closing", path: "/year-end-closing", pro: false, icon: <LockIcon /> },
    ],
  },
  {
    icon: <UserCircleIcon />,
    name: "HR Management",
    subItems: [
      { name: "Employee Directory", path: "/employee-directory", pro: false, icon: <ListIcon /> },
      { name: "Departments & Roles", path: "/departments-roles", pro: false, icon: <GroupIcon /> },
      { name: "Attendance Management", path: "/attendance", pro: false, icon: <CheckLineIcon /> },
      { name: "Leave Management", path: "/leave-management", pro: false, icon: <CalenderIcon /> },
      { name: "Timesheet Tracking", path: "/timesheet", pro: false, icon: <TimeIcon /> },
      { name: "Performance Appraisal", path: "/performance-appraisal", pro: false, icon: <ShootingStarIcon /> },
      { name: "Employee Onboarding", path: "/onboarding", pro: false, icon: <PlusIcon /> },
      { name: "Exit / Resignation Process", path: "/exit-process", pro: false, icon: <CloseLineIcon /> },
      { name: "Document Vault", path: "/document-vault", pro: false, icon: <FolderIcon /> },
      { name: "HR Reports", path: "/hr-reports", pro: false, icon: <FileIcon /> },
    ],
  },
  {
    icon: <ListIcon />,
    name: "Payroll",
    subItems: [
      { name: "Salary Structure Setup", path: "/salary-structure", pro: false, icon: <ListIcon /> },
      { name: "Employee Payslips", path: "/payslips", pro: false, icon: <FileIcon /> },
      { name: "Overtime Calculations", path: "/overtime", pro: false, icon: <TimeIcon /> },
      { name: "Bonus / Incentives", path: "/bonus-incentives", pro: false, icon: <DollarLineIcon /> },
      { name: "Deductions", path: "/deductions", pro: false, icon: <ArrowDownIcon /> },
      { name: "Payroll Processing", path: "/payroll-processing", pro: false, icon: <BoltIcon /> },
      { name: "Salary Disbursement", path: "/salary-disbursement", pro: false, icon: <PaperPlaneIcon /> },
      { name: "Payroll Reports", path: "/payroll-reports", pro: false, icon: <DocsIcon /> },
      { name: "Compliance Reports", path: "/compliance-reports", pro: false, icon: <CheckCircleIcon /> },
    ],
  },
];

const othersItems: NavItem[] = [
  {
    icon: <PaperPlaneIcon />,
    name: "Marketing Automation",
    subItems: [
      { name: "Email Campaigns", path: "/email-campaigns", pro: false, icon: <MailIcon /> },
      { name: "WhatsApp Campaigns", path: "/whatsapp-campaigns", pro: false, icon: <ChatIcon /> },
      { name: "SMS Campaigns", path: "/sms-campaigns", pro: false, icon: <EnvelopeIcon /> },
      { name: "Auto Follow-up Sequences", path: "/auto-follow-up", pro: false, icon: <BoltIcon /> },
      { name: "Lead Nurture Flow Builder", path: "/lead-nurture", pro: false, icon: <ListIcon /> },
      { name: "Campaign Analytics", path: "/campaign-analytics", pro: false, icon: <PieChartIcon /> },
    ],
  },
  {
    icon: <TaskIcon />,
    name: "Tasks & Activities",
    subItems: [
      { name: "To-do List", path: "/todo-list", pro: false, icon: <CheckLineIcon /> },
      { name: "Meetings Scheduler", path: "/meetings-scheduler", pro: false, icon: <CalenderIcon /> },
      { name: "Calls & Notes", path: "/calls-notes", pro: false, icon: <PencilIcon /> },
      { name: "Follow-up Calendar", path: "/follow-up-calendar", pro: false, icon: <CalenderIcon /> },
      { name: "Task Delegation", path: "/task-delegation", pro: false, icon: <UserIcon /> },
      { name: "Activity Log", path: "/activity-log", pro: false, icon: <ListIcon /> },
    ],
  },
  {
    icon: <PieChartIcon />,
    name: "Reports & Analytics",
    subItems: [
      { name: "Sales Reports", path: "/sales-reports", pro: false, icon: <DocsIcon /> },
      { name: "Customer Reports", path: "/customer-reports", pro: false, icon: <FileIcon /> },
      { name: "Product Reports", path: "/product-reports", pro: false, icon: <BoxIcon /> },
      { name: "Financial Reports", path: "/financial-reports", pro: false, icon: <PieChartIcon /> },
      { name: "HR Reports", path: "/hr-reports-analytics", pro: false, icon: <GroupIcon /> },
      { name: "Payroll Reports", path: "/payroll-reports-analytics", pro: false, icon: <DollarLineIcon /> },
      { name: "BI Dashboards", path: "/bi-dashboards", pro: false, icon: <GridIcon /> },
      { name: "Custom Report Builder", path: "/custom-report-builder", pro: false, icon: <PencilIcon /> },
    ],
  },
  {
    icon: <ShootingStarIcon />,
    name: "Business Insights",
    subItems: [
      { name: "Losing Customers Report", path: "/losing-customers-report", pro: false, icon: <ArrowDownIcon /> },
      { name: "High Interest Cost Items", path: "/high-interest-items", pro: false, icon: <DollarLineIcon /> },
      { name: "Overdue Payments", path: "/overdue-payments", pro: false, icon: <BellIcon /> },
      { name: "Non-Moving Stock", path: "/non-moving-stock", pro: false, icon: <BoxIcon /> },
      { name: "Profitability by Product", path: "/product-profitability", pro: false, icon: <PieChartIcon /> },
      { name: "Region Performance", path: "/region-performance", pro: false, icon: <PieChartIcon /> },
      { name: "Predictive Forecasts", path: "/predictive-forecasts", pro: false, icon: <EyeIcon /> },
    ],
  },
  {
    icon: <ListIcon />,
    name: "Projects / Job Tracking",
    subItems: [
      { name: "Project List", path: "/project-list", pro: false, icon: <ListIcon /> },
      { name: "Gantt Chart View", path: "/gantt-chart", pro: false, icon: <TableIcon /> },
      { name: "Resource Allocation", path: "/resource-allocation", pro: false, icon: <GroupIcon /> },
      { name: "Task Progress Tracker", path: "/task-progress", pro: false, icon: <TaskIcon /> },
      { name: "Cost & Budget Monitoring", path: "/cost-budget", pro: false, icon: <DollarLineIcon /> },
      { name: "Profitability Summary", path: "/profitability-summary", pro: false, icon: <PieChartIcon /> },
    ],
  },
  {
    icon: <DocsIcon />,
    name: "Documents",
    subItems: [
      { name: "File Manager", path: "/file-manager", pro: false, icon: <FolderIcon /> },
      { name: "Contracts", path: "/contracts", pro: false, icon: <FileIcon /> },
      { name: "Quotations & Proposals", path: "/quotations-proposals", pro: false, icon: <DocsIcon /> },
      { name: "Payroll Documents", path: "/payroll-documents", pro: false, icon: <DollarLineIcon /> },
      { name: "HR Policy Files", path: "/hr-policy-files", pro: false, icon: <GroupIcon /> },
      { name: "Product Catalogs", path: "/product-catalogs", pro: false, icon: <BoxIcon /> },
    ],
  },
  {
    icon: <ChatIcon />,
    name: "Support / Helpdesk",
    subItems: [
      { name: "Ticket Dashboard", path: "/ticket-dashboard", pro: false, icon: <GridIcon /> },
      { name: "Assign Agents", path: "/assign-agents", pro: false, icon: <UserIcon /> },
      { name: "SLA Management", path: "/sla-management", pro: false, icon: <TimeIcon /> },
      { name: "Feedback Forms", path: "/feedback-forms", pro: false, icon: <ChatIcon /> },
      { name: "Support Reports", path: "/support-reports", pro: false, icon: <FileIcon /> },
    ],
  },
  {
    icon: <UserIcon />,
    name: "User Management",
    subItems: [
      { name: "Users & Roles", path: "/users-roles", pro: false, icon: <GroupIcon /> },
      { name: "Access Permissions", path: "/access-permissions", pro: false, icon: <LockIcon /> },
      { name: "Audit Logs", path: "/audit-logs", pro: false, icon: <ListIcon /> },
      { name: "Login History", path: "/login-history", pro: false, icon: <TimeIcon /> },
      { name: "Activity Tracking", path: "/activity-tracking", pro: false, icon: <EyeIcon /> },
    ],
  },
  {
    icon: <PlugInIcon />,
    name: "Integrations",
    subItems: [
      { name: "WhatsApp API", path: "/whatsapp-api", pro: false, icon: <ChatIcon /> },
      { name: "Gmail / Outlook Sync", path: "/email-sync", pro: false, icon: <MailIcon /> },
      { name: "Google Maps", path: "/google-maps", pro: false, icon: <PieChartIcon /> },
      { name: "Tally / QuickBooks / Zoho Books", path: "/accounting-sync", pro: false, icon: <PieChartIcon /> },
      { name: "Shopify / WooCommerce", path: "/ecommerce-sync", pro: false, icon: <BoxIcon /> },
      { name: "Telegram Bot", path: "/telegram-bot", pro: false, icon: <PaperPlaneIcon /> },
      { name: "n8n / Zapier Automation", path: "/automation-sync", pro: false, icon: <BoltIcon /> },
    ],
  },
  {
    icon: <BoltIcon />,
    name: "Settings",
    subItems: [
      { name: "Company Profile", path: "/company-profile", pro: false, icon: <InfoIcon /> },
      { name: "Tax Settings", path: "/tax-settings", pro: false, icon: <DollarLineIcon /> },
      { name: "Templates", path: "/templates", pro: false, icon: <DocsIcon /> },
      { name: "Notifications", path: "/notifications", pro: false, icon: <BellIcon /> },
      { name: "Timezone / Currency", path: "/timezone-currency", pro: false, icon: <TimeIcon /> },
      { name: "Custom Fields", path: "/custom-fields", pro: false, icon: <PencilIcon /> },
      { name: "Backup & Restore", path: "/backup-restore", pro: false, icon: <DownloadIcon /> },
      { name: "Subscription Management", path: "/subscription", pro: false, icon: <ShootingStarIcon /> },
    ],
  },
];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();

  const renderMenuItems = (
    navItems: NavItem[],
    menuType: "main" | "others"
  ) => (
    <ul className="flex flex-col gap-4">
      {navItems.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group  ${
                openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "menu-item-active"
                  : "menu-item-inactive"
              } cursor-pointer ${
                !isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
              }`}
            >
              <span
                className={` ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className={`menu-item-text`}>{nav.name}</span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownIcon
                  className={`ml-auto w-5 h-5 transition-transform duration-200  ${
                    openSubmenu?.type === menuType &&
                    openSubmenu?.index === index
                      ? "rotate-180 text-brand-500"
                      : ""
                  }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                href={nav.path}
                className={`menu-item group ${
                  isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`${
                    isActive(nav.path)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className={`menu-item-text`}>{nav.name}</span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`${menuType}-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height:
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? `${subMenuHeight[`${menuType}-${index}`]}px`
                    : "0px",
              }}
            >
              <ul className="mt-2 space-y-1 ml-9">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    <Link
                      href={subItem.path}
                      className={`menu-dropdown-item ${
                        isActive(subItem.path)
                          ? "menu-dropdown-item-active"
                          : "menu-dropdown-item-inactive"
                      }`}
                    >
                      <span className="w-5 h-5">{subItem.icon}</span>
                      {subItem.name}
                      <span className="flex items-center gap-1 ml-auto">
                        {subItem.new && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge `}
                          >
                            new
                          </span>
                        )}
                        {subItem.pro && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge `}
                          >
                            pro
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {}
  );
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // const isActive = (path: string) => path === pathname;
   const isActive = useCallback((path: string) => path === pathname, [pathname]);

  useEffect(() => {
    // Check if the current path matches any submenu item
    let submenuMatched = false;
    ["main", "others"].forEach((menuType) => {
      const items = menuType === "main" ? navItems : othersItems;
      items.forEach((nav, index) => {
        if (nav.subItems) {
          nav.subItems.forEach((subItem) => {
            if (isActive(subItem.path)) {
              setOpenSubmenu({
                type: menuType as "main" | "others",
                index,
              });
              submenuMatched = true;
            }
          });
        }
      });
    });

    // If no submenu item matches, close the open submenu
    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [pathname,isActive]);

  useEffect(() => {
    // Set the height of the submenu items when the submenu is opened
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex  ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link href="/">
          <ProInsightsLogo
            isExpanded={isExpanded || isHovered || isMobileOpen}
          />
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Menu"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>

            <div className="">
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Others"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(othersItems, "others")}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

const ProInsightsLogo = ({ isExpanded }: { isExpanded: boolean }) => {
  const blueColor = "#3B82F6"; // Tailwind's blue-500

  if (isExpanded) {
    return (
      <div className="flex items-center space-x-2">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 28C5.79086 28 4 26.2091 4 24V8C4 5.79086 5.79086 4 8 4H16C20.4183 4 24 7.58172 24 12C24 16.4183 20.4183 20 16 20H10V28H8Z"
            fill={blueColor}
            fillOpacity="0.1"
          />
          <path
            d="M16 12C16 10.8954 15.1046 10 14 10H8V14H14C15.1046 14 16 13.1046 16 12Z"
            fill={blueColor}
          />
          <rect x="22" y="10" width="4" height="18" rx="2" fill={blueColor} />
        </svg>
        <span
          className="font-bold text-2xl"
          style={{ color: blueColor }}
        >
          ProInsights
        </span>
      </div>
    );
  }

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ProInsights Icon"
    >
      <path
        d="M8 28C5.79086 28 4 26.2091 4 24V8C4 5.79086 5.79086 4 8 4H16C20.4183 4 24 7.58172 24 12C24 16.4183 20.4183 20 16 20H10V28H8Z"
        fill={blueColor}
        fillOpacity="0.3"
      />
      <path
        d="M16 12C16 10.8954 15.1046 10 14 10H8V14H14C15.1046 14 16 13.1046 16 12Z"
        fill={blueColor}
      />
      <rect x="22" y="10" width="4" height="18" rx="2" fill={blueColor} />
    </svg>
  );
};

export default AppSidebar;
