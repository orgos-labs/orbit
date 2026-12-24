// Every app on the page. Change `status` to "ready" when an app can really be used.
export const FAMILIES = [
  { name: ["Money and buying", "การเงินและจัดซื้อ"], apps: [
    { id: "invoice", name: "InvoiceOS", color: "#0F5C4D", status: "ready", text: ["Quotations, invoices, payments, tax and books", "ใบเสนอราคา ใบแจ้งหนี้ รับชำระ ภาษี และบัญชี"] },
    { id: "budget", name: "BudgetOS", color: "#3B8C52", status: "ready", text: ["Budgets and spending checks", "งบประมาณและการตรวจวงเงิน"] },
    { id: "procurement", name: "ProcurementOS", color: "#2C7A5B", status: "ready", text: ["Purchase requests, orders and suppliers", "คำขอซื้อ ใบสั่งซื้อ และผู้ขาย"] },
    { id: "contract", name: "ContractOS", color: "#B85572", status: "ready", text: ["Contracts, promises and renewal dates", "สัญญา ข้อผูกพัน และวันต่ออายุ"] }] },
  { name: ["Work and knowledge", "งานและความรู้"], apps: [
    { id: "workflow", name: "WorkflowOS", color: "#1F4FBF", status: "ready", text: ["Issues, boards, sprints and your own workflows", "งาน บอร์ด สปรินต์ และขั้นตอนที่กำหนดเอง"] },
    { id: "knowledge", name: "KnowledgeOS", color: "#8A2846", status: "ready", text: ["Shared pages, guides and meeting notes", "หน้าความรู้ คู่มือ และบันทึกการประชุม"] },
    { id: "document", name: "DocumentOS", color: "#A93E5F", status: "ready", text: ["Official documents and policies", "เอกสารทางการและนโยบาย"] }] },
  { name: ["People", "บุคลากร"], apps: [
    { id: "employee", name: "EmployeeOS", color: "#C75A1B", status: "ready", text: ["Staff records, joining and training", "ข้อมูลพนักงาน การเริ่มงาน และการอบรม"] },
    { id: "attendance", name: "AttendanceOS", color: "#DB7A34", status: "ready", text: ["Attendance, leave and shifts", "การลงเวลา การลา และกะงาน"] },
    { id: "recruitment", name: "RecruitmentOS", color: "#A8481A", status: "ready", text: ["Open jobs, candidates and offers", "ตำแหน่งว่าง ผู้สมัคร และข้อเสนอ"] }] },
  { name: ["Operations", "ปฏิบัติการ"], apps: [
    { id: "inventory", name: "InventoryOS", color: "#136F8A", status: "ready", text: ["Stock, warehouses and counting", "สต็อก คลังสินค้า และการตรวจนับ"] },
    { id: "asset", name: "AssetOS", color: "#0E566B", status: "ready", text: ["Equipment, vehicles and places", "อุปกรณ์ ยานพาหนะ และสถานที่"] },
    { id: "maintenance", name: "MaintenanceOS", color: "#2B8FA8", status: "ready", text: ["Repairs, regular checks and work orders", "งานซ่อม การตรวจตามรอบ และใบสั่งงาน"] }] },
  { name: ["Compliance and insight", "การกำกับดูแลและข้อมูล"], apps: [
    { id: "compliance", name: "ComplianceOS", color: "#B4232A", status: "ready", text: ["Incidents, audits, risks and fixes", "เหตุการณ์ การตรวจสอบ ความเสี่ยง และการแก้ไข"] },
    { id: "analytics", name: "AnalyticsOS", color: "#6B7036", status: "ready", text: ["Reports, dashboards and KPIs", "รายงาน แดชบอร์ด และตัวชี้วัด"] }] },
];
/** Old addresses, and where their contents live now. */
export const MOVED = { vendor: "procurement/", project: "workflow/", policy: "document/", leave: "attendance/", incident: "compliance/", corrective: "compliance/", report: "analytics/", approval: "#included", cron: "#included" };
export const APPS = FAMILIES.flatMap((f) => f.apps);
/** A separate product with a section of its own. It is never counted with the apps. */
export const SCHOOL = { id: "school", name: "SchoolOS", color: "#204F5E", status: "ready" };
/** The ones offered in the picture at the top. At most six fit. */
export const PICK = ["invoice", "workflow", "knowledge", "procurement", "employee", "inventory"];
