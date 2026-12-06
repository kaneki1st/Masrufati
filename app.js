import { firebaseConfig, isFirebaseConfigured } from "./firebase-config.js";

/* ==================== CONSTANTS & TRANSLATIONS ==================== */
const LOCAL_DATA_KEY = "masroufati_data_v1";
const LOCAL_THEME_KEY = "masroufati_theme";
const LOCAL_LANG_KEY = "masroufati_lang";
const DEBT_EXPENSE_ID = "cat_debt";
const DEBT_INCOME_ID = "src_debt";

const THEME_META_COLORS = {
  purple: "#582C9E",
  blue: "#1E56A0",
  emerald: "#0F766E",
  rose: "#9D174D",
  dark: "#13111C"
};

const DEFAULT_TRANSLATIONS_MAP = {
  "طعام": "Food",
  "مواصلات": "Transport",
  "فواتير": "Bills",
  "تسوق": "Shopping",
  "دين": "Debt",
  "راتب": "Salary",
  "عمل حر": "Freelance"
};

const I18N = {
  ar: {
    appName: "مصروفاتي",
    homeSubtitle: "اختر العملية التي تريدها",
    mySavings: "مدخراتي",
    currencyShort: "د.ل",
    settings: "الإعدادات",
    expense: "صرف",
    income: "قبض",
    history: "السجل",
    reports: "تقرير",
    historyTitle: "سجل المعاملات",
    reportsTitle: "التقارير والتحليلات",
    settingsTitle: "الإعدادات",
    clearFilters: "مسح التصفية",
    searchNamePlaceholder: "بحث بالبند، المصدر أو الشخص...",
    searchAmountPlaceholder: "المبلغ...",
    allTypes: "الكل (صرف وقبض)",
    allMethods: "كل الطرق",
    cash: "كاش",
    card: "بطاقة",
    transfer: "تحويل مصرفي",
    fromDate: "من تاريخ",
    toDate: "إلى تاريخ",
    thisMonth: "هذا الشهر",
    lastMonth: "الشهر السابق",
    allTime: "الكل",
    currentSavingsSummary: "ملخص المدخرات الحالية",
    cashBalance: "رصيد الكاش",
    bankBalance: "رصيد المصرف",
    bankIncludesHint: "يشمل رصيد المصرف التحويلات المصرفية والبطاقة معاً",
    expenseAnalysis: "تحليل المصروفات",
    incomeAnalysis: "تحليل المقبوضات",
    topExpenseCategories: "أكثر ما تم الصرف عليه",
    topIncomeSources: "أكثر مصادر القبض",
    debtsSectionTitle: "ملخص الديون (الدائن والمدين)",
    peopleWhoOweMe: "أشخاص لي عندهم مال (مدينون لي)",
    peopleIOwe: "أشخاص لهم عندي مال (دائنون لي)",
    dbConnectionTitle: "حالة الاتصال بقاعدة البيانات",
    initialBalancesTitle: "المدخرات الابتدائية",
    initialBalancesHint: "الرصيد الحالي = الرصيد الابتدائي + المقبوضات - المصروفات",
    initialCashLabel: "الرصيد الابتدائي للكاش (د.ل)",
    initialBankLabel: "الرصيد الابتدائي للمصرف (د.ل)",
    saveInitialBalances: "حفظ المدخرات الابتدائية",
    themeTitle: "مظهر وألوان التطبيق",
    themePurple: "بنفسجي",
    themeBlue: "أزرق",
    themeEmerald: "زمردي",
    themeRose: "عنابي",
    themeDark: "داكن",
    languageTitle: "لغة التطبيق",
    languageHint: "تبديل فوري مع الحفاظ على الأرقام الإنجليزية",
    backupTitle: "النسخ الاحتياطي واستعادة البيانات",
    backupHint: "تصدير أو استعادة نسخة كاملة بصيغة JSON تشمل كافة المعاملات والأصناف والأشخاص والإعدادات.",
    exportBackup: "تصدير نسخة (JSON)",
    importBackup: "استعادة نسخة (JSON)",
    paymentMethod: "طريقة الدفع",
    receiptMethod: "طريقة القبض",
    amountLabel: "المبلغ",
    expenseCategory: "بند الصرف",
    incomeSource: "من أين تم القبض",
    newItemNamePlaceholder: "أدخل الاسم الجديد...",
    selectPersonLabel: "الشخص",
    choosePersonOption: "-- اختر الشخص --",
    newPersonPlaceholder: "اسم الشخص...",
    dateLabel: "التاريخ",
    save: "حفظ",
    cancel: "إلغاء",
    confirm: "تأكيد",
    deleteTransaction: "حذف العملية",
    transactionType: "نوع العملية",
    addExpenseTitle: "صرف جديد",
    addIncomeTitle: "قبض جديد",
    editTransactionTitle: "تعديل العملية",
    localMode: "وضع التخزين المحلي",
    firebaseConnected: "متصل بـ Firebase Realtime Database",
    firebaseConnecting: "جاري الاتصال بـ Firebase...",
    firebaseError: "تعذر الاتصال بـ Firebase (يعمل محلياً)",
    localModeHint: "لم يتم وضع مفاتيح Firebase في firebase-config.js بعد؛ البيانات محفوظة مؤقتاً في المتصفح.",
    firebaseConnectedHint: "جميع المعاملات والأصناف متزامنة لحظياً مع قاعدة البيانات السحابية.",
    firebaseErrorHint: "تحقق من إعدادات firebase-config.js وصلاحيات القراءة والكتابة في Realtime Database.",
    noTransactions: "لا توجد معاملات مطابقة للبحث حالياً",
    noDataInPeriod: "لا توجد عمليات في هذه الفترة",
    noDebtsOwedToMe: "لا يوجد أشخاص مدينون لك حالياً",
    noDebtsIOwe: "لا توجد ديون عليك لأحد حالياً",
    resultsCount: "عدد العمليات:",
    netPeriod: "الصافي:",
    debtBalanceZero: "لا يوجد دين سابق بينكما",
    debtOwedToMeStatus: "لك عنده حالياً:",
    debtIOweStatus: "له عندك حالياً:",
    debtPreviewExpNew: "سيُسجل هذا المبلغ كدين جديد لك عليه.",
    debtPreviewExpPayOnly: "سيُخصم المبلغ كسداد من دينك له.",
    debtPreviewExpPayAndExtra: "سيُسدد دينك بالكامل ويتحول الفائض إلى دين لك عليه.",
    debtPreviewIncNew: "سيُسجل هذا المبلغ كقرض جديد عليك له.",
    debtPreviewIncCollectOnly: "سيُخصم المبلغ كسداد من دينه معك.",
    debtPreviewIncCollectAndExtra: "سيُسدد دينه بالكامل ويتحول الفائض إلى دين عليك له.",
    debtTagNewToMe: "دين لك عليه",
    debtTagRepaidMyDebt: "سداد دين عليك",
    debtTagRepayAndNew: "سداد + دين جديد",
    debtTagNewOnMe: "دين عليك له",
    debtTagRepaidTheirDebt: "سداد دينه معك",
    debtTagCollectAndLoan: "استرداد + دين عليك",
    toastSaved: "تم حفظ العملية بنجاح",
    toastUpdated: "تم تحديث العملية وإعادة حساب الأرصدة",
    toastDeleted: "تم حذف العملية وإعادة حساب الأرصدة",
    toastItemAdded: "تمت الإضافة بنجاح",
    toastItemExists: "الاسم موجود مسبقاً وتم تحديده",
    toastBalancesSaved: "تم حفظ المدخرات الابتدائية وتحديث الأرصدة",
    toastBackupExported: "تم تصدير النسخة الاحتياطية بنجاح",
    toastBackupRestored: "تمت استعادة النسخة الاحتياطية بنجاح",
    toastInvalidAmount: "الرجاء إدخال مبلغ صحيح أكبر من صفر",
    toastSelectCategory: "الرجاء اختيار البند أو المصدر",
    toastSelectPerson: "الرجاء اختيار الشخص لعملية الدين",
    toastEnterName: "الرجاء إدخال الاسم أولاً",
    toastInvalidBackup: "ملف النسخة الاحتياطية غير صالح",
    confirmDeleteTitle: "حذف العملية",
    confirmDeleteMsg: "هل أنت متأكد من حذف هذه العملية؟ سيتم إعادة احتساب جميع الأرصدة والديون تلقائياً.",
    confirmImportTitle: "استعادة نسخة احتياطية",
    confirmImportMsg: "سيؤدي استيراد هذا الملف إلى استبدال جميع البيانات الحالية وإعادة احتساب الأرصدة. هل تريد المتابعة؟"
  },
  en: {
    appName: "Masrufati",
    homeSubtitle: "Choose the operation you want",
    mySavings: "My Savings",
    currencyShort: "LYD",
    settings: "Settings",
    expense: "Expense",
    income: "Income",
    history: "History",
    reports: "Reports",
    historyTitle: "Transactions History",
    reportsTitle: "Reports & Analytics",
    settingsTitle: "Settings",
    clearFilters: "Clear Filters",
    searchNamePlaceholder: "Search category, source or person...",
    searchAmountPlaceholder: "Amount...",
    allTypes: "All (Expense & Income)",
    allMethods: "All Methods",
    cash: "Cash",
    card: "Card",
    transfer: "Bank Transfer",
    fromDate: "From Date",
    toDate: "To Date",
    thisMonth: "This Month",
    lastMonth: "Last Month",
    allTime: "All Time",
    currentSavingsSummary: "Current Savings Summary",
    cashBalance: "Cash Balance",
    bankBalance: "Bank Balance",
    bankIncludesHint: "Bank balance combines both Bank Transfers and Card payments",
    expenseAnalysis: "Expense Analysis",
    incomeAnalysis: "Income Analysis",
    topExpenseCategories: "Top Expense Categories",
    topIncomeSources: "Top Income Sources",
    debtsSectionTitle: "Debts Summary (Receivable & Payable)",
    peopleWhoOweMe: "People Who Owe Me (Debtors)",
    peopleIOwe: "People I Owe (Creditors)",
    dbConnectionTitle: "Database Connection Status",
    initialBalancesTitle: "Initial Balances",
    initialBalancesHint: "Current Balance = Initial Balance + Incomes - Expenses",
    initialCashLabel: "Initial Cash Balance (LYD)",
    initialBankLabel: "Initial Bank Balance (LYD)",
    saveInitialBalances: "Save Initial Balances",
    themeTitle: "App Appearance & Theme",
    themePurple: "Purple",
    themeBlue: "Blue",
    themeEmerald: "Emerald",
    themeRose: "Rose",
    themeDark: "Dark",
    languageTitle: "App Language",
    languageHint: "Instant switch while keeping English digits",
    backupTitle: "Database Backup & Restore",
    backupHint: "Export or restore a full JSON backup including transactions, categories, people, and settings.",
    exportBackup: "Export Backup (JSON)",
    importBackup: "Restore Backup (JSON)",
    paymentMethod: "Payment Method",
    receiptMethod: "Receipt Method",
    amountLabel: "Amount",
    expenseCategory: "Expense Category",
    incomeSource: "Income Source",
    newItemNamePlaceholder: "Enter new name...",
    selectPersonLabel: "Person",
    choosePersonOption: "-- Select Person --",
    newPersonPlaceholder: "Person name...",
    dateLabel: "Date",
    save: "Save",
    cancel: "Cancel",
    confirm: "Confirm",
    deleteTransaction: "Delete Transaction",
    transactionType: "Transaction Type",
    addExpenseTitle: "New Expense",
    addIncomeTitle: "New Income",
    editTransactionTitle: "Edit Transaction",
    localMode: "Local Storage Mode",
    firebaseConnected: "Connected to Firebase Realtime Database",
    firebaseConnecting: "Connecting to Firebase...",
    firebaseError: "Firebase connection failed (Local Fallback)",
    localModeHint: "Firebase keys are not set in firebase-config.js yet; data is saved locally in your browser.",
    firebaseConnectedHint: "All transactions and lists are synced in real time with Firebase RTDB.",
    firebaseErrorHint: "Check firebase-config.js and your Realtime Database read/write rules.",
    noTransactions: "No matching transactions found",
    noDataInPeriod: "No transactions in this period",
    noDebtsOwedToMe: "No one owes you money right now",
    noDebtsIOwe: "You don't owe anyone money right now",
    resultsCount: "Transactions:",
    netPeriod: "Net:",
    debtBalanceZero: "No prior debt between you",
    debtOwedToMeStatus: "Currently owes you:",
    debtIOweStatus: "You currently owe:",
    debtPreviewExpNew: "This amount will be recorded as new debt owed to you.",
    debtPreviewExpPayOnly: "This will be deducted as a repayment of your debt.",
    debtPreviewExpPayAndExtra: "Clears your debt and records the excess as owed to you.",
    debtPreviewIncNew: "This amount will be recorded as a new loan you owe.",
    debtPreviewIncCollectOnly: "This will be deducted as a repayment of their debt to you.",
    debtPreviewIncCollectAndExtra: "Clears their debt and records the excess as owed by you.",
    debtTagNewToMe: "Lent / Owed to me",
    debtTagRepaidMyDebt: "Repaid my debt",
    debtTagRepayAndNew: "Repaid + Lent extra",
    debtTagNewOnMe: "Borrowed / I owe",
    debtTagRepaidTheirDebt: "Debt collected",
    debtTagCollectAndLoan: "Collected + Borrowed",
    toastSaved: "Transaction saved successfully",
    toastUpdated: "Transaction updated & balances recalculated",
    toastDeleted: "Transaction deleted & balances recalculated",
    toastItemAdded: "Added successfully",
    toastItemExists: "Already exists — selected automatically",
    toastBalancesSaved: "Initial balances saved & updated",
    toastBackupExported: "Backup JSON exported successfully",
    toastBackupRestored: "Backup restored successfully",
    toastInvalidAmount: "Please enter a valid amount greater than 0",
    toastSelectCategory: "Please select a category or source",
    toastSelectPerson: "Please select a person for the debt entry",
    toastEnterName: "Please enter a name first",
    toastInvalidBackup: "Invalid backup JSON file",
    confirmDeleteTitle: "Delete Transaction",
    confirmDeleteMsg: "Are you sure you want to delete this transaction? All balances and debts will be recalculated automatically.",
    confirmImportTitle: "Restore Backup",
    confirmImportMsg: "Importing this file will replace all current data and recalculate balances. Continue?"
  }
};

/* ==================== DEFAULT SEED DATA ==================== */
function createDefaultData() {
  return {
    settings: {
      initialCash: 0,
      initialBank: 0
    },
    expenseCategories: {
      cat_food: { id: "cat_food", name: "طعام", isDebt: false },
      cat_transport: { id: "cat_transport", name: "مواصلات", isDebt: false },
      cat_bills: { id: "cat_bills", name: "فواتير", isDebt: false },
      cat_shopping: { id: "cat_shopping", name: "تسوق", isDebt: false },
      [DEBT_EXPENSE_ID]: { id: DEBT_EXPENSE_ID, name: "دين", isDebt: true }
    },
    incomeSources: {
      src_salary: { id: "src_salary", name: "راتب", isDebt: false },
      src_freelance: { id: "src_freelance", name: "عمل حر", isDebt: false },
      [DEBT_INCOME_ID]: { id: DEBT_INCOME_ID, name: "دين", isDebt: true }
    },
    people: {},
    transactions: {}
  };
}

/* ==================== APPLICATION STATE ==================== */
const state = {
  lang: localStorage.getItem(LOCAL_LANG_KEY) || "ar",
  theme: localStorage.getItem(LOCAL_THEME_KEY) || "purple",
  isSavingsVisible: false,
  currentScreen: "home",
  data: createDefaultData(),
  computed: {
    cashBalance: 0,
    bankBalance: 0,
    totalSavings: 0,
    personBalances: {},
    txDebtEffects: {}
  },
  firebase: {
    mode: "local", // "local" | "connecting" | "online" | "error"
    db: null,
    sdk: null
  },
  modal: {
    mode: "add", // "add" | "edit"
    type: "expense", // "expense" | "income"
    editingId: null
  },
  reportPreset: "this_month",
  confirmCallback: null
};

/* ==================== HELPERS ==================== */
const $ = (id) => document.getElementById(id);

function roundMoney(num) {
  const n = Number(num) || 0;
  return Math.round((n + Number.EPSILON) * 1000) / 1000;
}

function formatNumber(num) {
  const clean = roundMoney(num);
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3
  }).format(clean);
}

function formatMoney(num) {
  return `${formatNumber(num)} ${t("currencyShort")}`;
}

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getMonthBounds(offsetMonths = 0) {
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth() + offsetMonths, 1);
  const y = target.getFullYear();
  const m = target.getMonth();
  const first = `${y}-${String(m + 1).padStart(2, "0")}-01`;
  const lastDate = new Date(y, m + 1, 0).getDate();
  const last = `${y}-${String(m + 1).padStart(2, "0")}-${String(lastDate).padStart(2, "0")}`;
  return { first, last };
}

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ar[key] || key;
}

function displayItemName(name) {
  if (!name) return "";
  if (state.lang === "en" && DEFAULT_TRANSLATIONS_MAP[name]) {
    return DEFAULT_TRANSLATIONS_MAP[name];
  }
  return name;
}

function showToast(message, variant = "default") {
  const container = $("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${variant === "success" ? "toast--success" : variant === "error" ? "toast--error" : ""}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2800);
}

/* ==================== DATA NORMALIZATION & STORAGE ==================== */
function normalizeData(raw) {
  const defaults = createDefaultData();
  const input = raw && typeof raw === "object" ? raw : {};

  const settings = {
    initialCash: Number(input.settings?.initialCash) || 0,
    initialBank: Number(input.settings?.initialBank) || 0
  };

  const expenseCategories = { ...(input.expenseCategories || {}) };
  if (Object.keys(expenseCategories).length === 0) {
    Object.assign(expenseCategories, defaults.expenseCategories);
  }
  if (!expenseCategories[DEBT_EXPENSE_ID]) {
    expenseCategories[DEBT_EXPENSE_ID] = defaults.expenseCategories[DEBT_EXPENSE_ID];
  }

  const incomeSources = { ...(input.incomeSources || {}) };
  if (Object.keys(incomeSources).length === 0) {
    Object.assign(incomeSources, defaults.incomeSources);
  }
  if (!incomeSources[DEBT_INCOME_ID]) {
    incomeSources[DEBT_INCOME_ID] = defaults.incomeSources[DEBT_INCOME_ID];
  }

  const people = {};
  for (const [k, v] of Object.entries(input.people || {})) {
    if (v && v.name) {
      people[k] = { id: v.id || k, name: String(v.name).trim() };
    }
  }

  const transactions = {};
  for (const [k, v] of Object.entries(input.transactions || {})) {
    if (!v) continue;
    const type = v.type === "income" ? "income" : "expense";
    let method = v.method;
    if (type === "income" && method !== "cash" && method !== "transfer") {
      method = "transfer";
    }
    if (type === "expense" && !["cash", "card", "transfer"].includes(method)) {
      method = "cash";
    }
    transactions[k] = {
      id: v.id || k,
      type,
      method,
      amount: roundMoney(Number(v.amount) || 0),
      categoryId: v.categoryId || "",
      categoryName: v.categoryName || "",
      isDebt: Boolean(v.isDebt || v.categoryName === "دين" || v.categoryId === DEBT_EXPENSE_ID || v.categoryId === DEBT_INCOME_ID),
      personId: v.personId || null,
      personName: v.personName || null,
      date: v.date || getTodayISO(),
      createdAt: Number(v.createdAt) || Date.now()
    };
  }

  return { settings, expenseCategories, incomeSources, people, transactions };
}

function saveToLocalCache() {
  try {
    localStorage.setItem(LOCAL_DATA_KEY, JSON.stringify(state.data));
  } catch (err) {
    console.warn("localStorage save failed:", err);
  }
}

function loadFromLocalCache() {
  try {
    const raw = localStorage.getItem(LOCAL_DATA_KEY);
    if (raw) {
      return normalizeData(JSON.parse(raw));
    }
  } catch (err) {
    console.warn("localStorage load failed:", err);
  }
  return createDefaultData();
}

/* ==================== RECALCULATION ENGINE ==================== */
function recalculateAll() {
  let cashBalance = Number(state.data.settings.initialCash) || 0;
  let bankBalance = Number(state.data.settings.initialBank) || 0;
  const personBalances = {};
  const txDebtEffects = {};

  for (const pid of Object.keys(state.data.people)) {
    personBalances[pid] = 0;
  }

  const sortedAsc = Object.values(state.data.transactions).sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    if (a.createdAt !== b.createdAt) return a.createdAt - b.createdAt;
    return String(a.id).localeCompare(String(b.id));
  });

  for (const tx of sortedAsc) {
    const amt = roundMoney(tx.amount);

    if (tx.type === "expense") {
      if (tx.method === "cash") {
        cashBalance = roundMoney(cashBalance - amt);
      } else {
        bankBalance = roundMoney(bankBalance - amt);
      }

      if (tx.isDebt && tx.personId) {
        const prev = personBalances[tx.personId] || 0;
        const next = roundMoney(prev + amt);
        if (prev < 0) {
          const owedAbs = Math.abs(prev);
          if (amt > owedAbs) {
            txDebtEffects[tx.id] = "debtTagRepayAndNew";
          } else {
            txDebtEffects[tx.id] = "debtTagRepaidMyDebt";
          }
        } else {
          txDebtEffects[tx.id] = "debtTagNewToMe";
        }
        personBalances[tx.personId] = next;
      }
    } else {
      if (tx.method === "cash") {
        cashBalance = roundMoney(cashBalance + amt);
      } else {
        bankBalance = roundMoney(bankBalance + amt);
      }

      if (tx.isDebt && tx.personId) {
        const prev = personBalances[tx.personId] || 0;
        const next = roundMoney(prev - amt);
        if (prev > 0) {
          if (amt > prev) {
            txDebtEffects[tx.id] = "debtTagCollectAndLoan";
          } else {
            txDebtEffects[tx.id] = "debtTagRepaidTheirDebt";
          }
        } else {
          txDebtEffects[tx.id] = "debtTagNewOnMe";
        }
        personBalances[tx.personId] = next;
      }
    }
  }

  state.computed = {
    cashBalance: roundMoney(cashBalance),
    bankBalance: roundMoney(bankBalance),
    totalSavings: roundMoney(cashBalance + bankBalance),
    personBalances,
    txDebtEffects
  };
}

/* ==================== FIREBASE INTEGRATION ==================== */
async function initFirebase() {
  if (!isFirebaseConfigured()) {
    state.firebase.mode = "local";
    renderConnectionStatus();
    return;
  }

  state.firebase.mode = "connecting";
  renderConnectionStatus();

  try {
    const [{ initializeApp }, dbMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js")
    ]);

    const app = initializeApp(firebaseConfig);
    const db = dbMod.getDatabase(app);
    state.firebase.db = db;
    state.firebase.sdk = dbMod;

    const rootRef = dbMod.ref(db, "masroufati");
    const initialSnap = await dbMod.get(rootRef);

    if (!initialSnap.exists()) {
      await dbMod.set(rootRef, state.data);
    }

    dbMod.onValue(
      rootRef,
      (snapshot) => {
        const val = snapshot.val();
        if (val) {
          state.data = normalizeData(val);
          saveToLocalCache();
          recalculateAll();
          renderActiveViews();
        }
        state.firebase.mode = "online";
        renderConnectionStatus();
      },
      (error) => {
        console.error("Firebase onValue error:", error);
        state.firebase.mode = "error";
        renderConnectionStatus();
      }
    );
  } catch (err) {
    console.error("Firebase initialization error:", err);
    state.firebase.mode = "error";
    renderConnectionStatus();
  }
}

async function syncPath(path, value) {
  saveToLocalCache();
  if (state.firebase.db && state.firebase.sdk) {
    try {
      const { ref, set } = state.firebase.sdk;
      await set(ref(state.firebase.db, `masroufati/${path}`), value);
    } catch (err) {
      console.error(`Firebase sync error (${path}):`, err);
    }
  }
}

async function syncFullDatabase() {
  saveToLocalCache();
  if (state.firebase.db && state.firebase.sdk) {
    try {
      const { ref, set } = state.firebase.sdk;
      await set(ref(state.firebase.db, "masroufati"), state.data);
    } catch (err) {
      console.error("Firebase full sync error:", err);
    }
  }
}

/* ==================== THEME & LANGUAGE ==================== */
function applyTheme(themeName) {
  const valid = THEME_META_COLORS[themeName] ? themeName : "purple";
  state.theme = valid;
  localStorage.setItem(LOCAL_THEME_KEY, valid);
  document.documentElement.setAttribute("data-theme", valid);
  const meta = $("metaThemeColor");
  if (meta) meta.setAttribute("content", THEME_META_COLORS[valid]);

  document.querySelectorAll(".theme-swatch").forEach((btn) => {
    btn.classList.toggle("theme-swatch--active", btn.dataset.themeChoice === valid);
  });
}

function applyLanguage(lang) {
  state.lang = lang === "en" ? "en" : "ar";
  localStorage.setItem(LOCAL_LANG_KEY, state.lang);
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "en" ? "ltr" : "rtl";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("lang-btn--active", btn.dataset.langChoice === state.lang);
  });

  renderActiveViews();
  renderConnectionStatus();
}

/* ==================== NAVIGATION ==================== */
function showScreen(name) {
  state.currentScreen = name;
  const screens = ["home", "history", "reports", "settings"];
  screens.forEach((s) => {
    const el = $(`screen-${s}`);
    const active = s === name;
    el.hidden = !active;
    el.classList.toggle("screen--active", active);
  });

  if (name === "home") renderHome();
  if (name === "history") renderHistory();
  if (name === "reports") renderReports();
  if (name === "settings") renderSettings();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderActiveViews() {
  renderHome();
  if (state.currentScreen === "history") renderHistory();
  if (state.currentScreen === "reports") renderReports();
  if (state.currentScreen === "settings") renderSettings();
}

/* ==================== HOME RENDERING ==================== */
function renderHome() {
  const display = $("savingsAmountDisplay");
  const eyeWrap = $("savingsEyeIcon");
  const cardBtn = $("savingsCardBtn");

  cardBtn.setAttribute("aria-pressed", String(state.isSavingsVisible));

  if (state.isSavingsVisible) {
    display.textContent = formatMoney(state.computed.totalSavings);
    eyeWrap.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
  } else {
    display.textContent = `•••• ${t("currencyShort")}`;
    eyeWrap.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
        <line x1="2" y1="2" x2="22" y2="22"/>
      </svg>`;
  }
}

function renderConnectionStatus() {
  const mode = state.firebase.mode;
  const homeBadge = $("homeSyncBadge");
  const homeText = homeBadge.querySelector(".sync-badge__text");
  const dot = $("settingsConnDot");
  const label = $("settingsConnLabel");
  const hint = $("settingsConnHint");

  homeBadge.classList.remove("sync-badge--online", "sync-badge--error");
  dot.classList.remove("connection-dot--online", "connection-dot--error");

  if (mode === "online") {
    homeBadge.classList.add("sync-badge--online");
    dot.classList.add("connection-dot--online");
    homeText.textContent = t("firebaseConnected");
    label.textContent = t("firebaseConnected");
    hint.textContent = t("firebaseConnectedHint");
  } else if (mode === "error") {
    homeBadge.classList.add("sync-badge--error");
    dot.classList.add("connection-dot--error");
    homeText.textContent = t("firebaseError");
    label.textContent = t("firebaseError");
    hint.textContent = t("firebaseErrorHint");
  } else if (mode === "connecting") {
    homeText.textContent = t("firebaseConnecting");
    label.textContent = t("firebaseConnecting");
    hint.textContent = "";
  } else {
    homeText.textContent = t("localMode");
    label.textContent = t("localMode");
    hint.textContent = t("localModeHint");
  }
}

/* ==================== TRANSACTION MODAL (EXPENSE / INCOME / EDIT) ==================== */
function openTransactionModal(type, txToEdit = null) {
  state.modal.mode = txToEdit ? "edit" : "add";
  state.modal.type = txToEdit ? txToEdit.type : type;
  state.modal.editingId = txToEdit ? txToEdit.id : null;

  $("editTypeSwitchWrap").hidden = !txToEdit;
  $("txDeleteBtn").hidden = !txToEdit;
  $("addCategoryRow").hidden = true;
  $("addPersonRow").hidden = true;
  $("newCategoryInput").value = "";
  $("newPersonInput").value = "";

  if (txToEdit) {
    const typeRadio = document.querySelector(`input[name="txTypeEdit"][value="${txToEdit.type}"]`);
    if (typeRadio) typeRadio.checked = true;
  }

  configureModalForType(state.modal.type, txToEdit?.method);

  $("txAmountInput").value = txToEdit ? txToEdit.amount : "";
  $("txDateInput").value = txToEdit ? txToEdit.date : getTodayISO();

  populateCategoryDropdown(txToEdit ? txToEdit.categoryId : null);
  populatePersonDropdown(txToEdit ? txToEdit.personId : null);
  updateDebtSectionVisibility();

  $("txModalOverlay").hidden = false;
  if (!txToEdit) {
    setTimeout(() => $("txAmountInput").focus(), 120);
  }
}

function configureModalForType(type, preferredMethod = null) {
  state.modal.type = type;

  if (state.modal.mode === "edit") {
    $("txModalTitle").textContent = t("editTransactionTitle");
  } else {
    $("txModalTitle").textContent = type === "expense" ? t("addExpenseTitle") : t("addIncomeTitle");
  }

  $("txMethodLabel").textContent = type === "expense" ? t("paymentMethod") : t("receiptMethod");
  $("txCategoryLabel").textContent = type === "expense" ? t("expenseCategory") : t("incomeSource");

  const methods = type === "expense"
    ? [
        { value: "cash", label: t("cash") },
        { value: "card", label: t("card") },
        { value: "transfer", label: t("transfer") }
      ]
    : [
        { value: "cash", label: t("cash") },
        { value: "transfer", label: t("transfer") }
      ];

  const defaultMethod = preferredMethod && methods.some((m) => m.value === preferredMethod)
    ? preferredMethod
    : "cash";

  const pillsContainer = $("txMethodPills");
  pillsContainer.className = `radio-pills ${methods.length === 2 ? "radio-pills--two" : ""}`;
  pillsContainer.innerHTML = methods
    .map(
      (m) => `
      <label class="radio-pill">
        <input type="radio" name="txMethod" value="${m.value}" ${m.value === defaultMethod ? "checked" : ""} />
        <span>${m.label}</span>
      </label>`
    )
    .join("");
}

function populateCategoryDropdown(selectedId = null) {
  const map = state.modal.type === "expense"
    ? state.data.expenseCategories
    : state.data.incomeSources;

  const locale = state.lang === "en" ? "en" : "ar";
  const items = Object.values(map).sort((a, b) =>
    displayItemName(a.name).localeCompare(displayItemName(b.name), locale)
  );

  const select = $("txCategorySelect");
  select.innerHTML = items
    .map((item) => `<option value="${item.id}">${escapeHtml(displayItemName(item.name))}</option>`)
    .join("");

  if (selectedId && map[selectedId]) {
    select.value = selectedId;
  } else if (items.length > 0) {
    select.value = items[0].id;
  }
}

function populatePersonDropdown(selectedPersonId = null) {
  const locale = state.lang === "en" ? "en" : "ar";
  const people = Object.values(state.data.people).sort((a, b) =>
    a.name.localeCompare(b.name, locale)
  );

  const select = $("txPersonSelect");
  const placeholderOpt = `<option value="">${escapeHtml(t("choosePersonOption"))}</option>`;
  const opts = people
    .map((p) => `<option value="${p.id}">${escapeHtml(p.name)}</option>`)
    .join("");

  select.innerHTML = placeholderOpt + opts;
  if (selectedPersonId && state.data.people[selectedPersonId]) {
    select.value = selectedPersonId;
  } else {
    select.value = "";
  }
}

function isSelectedCategoryDebt() {
  const catId = $("txCategorySelect").value;
  const map = state.modal.type === "expense"
    ? state.data.expenseCategories
    : state.data.incomeSources;
  const item = map[catId];
  return Boolean(item && (item.isDebt || item.name === "دين" || catId === DEBT_EXPENSE_ID || catId === DEBT_INCOME_ID));
}

function updateDebtSectionVisibility() {
  const isDebt = isSelectedCategoryDebt();
  $("debtPersonSection").hidden = !isDebt;
  if (isDebt) {
    updateDebtPreviewBanner();
  } else {
    $("debtPreviewBanner").hidden = true;
  }
}

function getEffectivePersonBalanceExcludingEditing(personId) {
  if (!personId) return 0;
  let bal = state.computed.personBalances[personId] || 0;

  if (state.modal.mode === "edit" && state.modal.editingId) {
    const oldTx = state.data.transactions[state.modal.editingId];
    if (oldTx && oldTx.isDebt && oldTx.personId === personId) {
      const oldAmt = roundMoney(oldTx.amount);
      bal = oldTx.type === "expense" ? roundMoney(bal - oldAmt) : roundMoney(bal + oldAmt);
    }
  }
  return bal;
}

function updateDebtPreviewBanner() {
  const banner = $("debtPreviewBanner");
  const personId = $("txPersonSelect").value;
  if (!personId) {
    banner.hidden = true;
    return;
  }

  const currentBal = getEffectivePersonBalanceExcludingEditing(personId);
  const enteredAmt = roundMoney(Number($("txAmountInput").value) || 0);

  let statusLine = "";
  if (currentBal > 0) {
    statusLine = `${t("debtOwedToMeStatus")} <strong dir="ltr">${formatMoney(currentBal)}</strong>`;
  } else if (currentBal < 0) {
    statusLine = `${t("debtIOweStatus")} <strong dir="ltr">${formatMoney(Math.abs(currentBal))}</strong>`;
  } else {
    statusLine = t("debtBalanceZero");
  }

  let effectLine = "";
  if (enteredAmt > 0) {
    if (state.modal.type === "expense") {
      if (currentBal < 0) {
        effectLine = enteredAmt > Math.abs(currentBal)
          ? t("debtPreviewExpPayAndExtra")
          : t("debtPreviewExpPayOnly");
      } else {
        effectLine = t("debtPreviewExpNew");
      }
    } else {
      if (currentBal > 0) {
        effectLine = enteredAmt > currentBal
          ? t("debtPreviewIncCollectAndExtra")
          : t("debtPreviewIncCollectOnly");
      } else {
        effectLine = t("debtPreviewIncNew");
      }
    }
  }

  banner.innerHTML = effectLine ? `${statusLine}<br/><span>${effectLine}</span>` : statusLine;
  banner.hidden = false;
}

function closeTransactionModal() {
  $("txModalOverlay").hidden = true;
  state.modal.editingId = null;
}

async function handleAddCategoryOrSource() {
  const rawName = $("newCategoryInput").value.trim();
  if (!rawName) {
    showToast(t("toastEnterName"), "error");
    return;
  }

  const isExp = state.modal.type === "expense";
  const collectionKey = isExp ? "expenseCategories" : "incomeSources";
  const map = state.data[collectionKey];

  const existing = Object.values(map).find(
    (c) => c.name.toLowerCase() === rawName.toLowerCase() || displayItemName(c.name).toLowerCase() === rawName.toLowerCase()
  );

  if (existing) {
    populateCategoryDropdown(existing.id);
    $("addCategoryRow").hidden = true;
    $("newCategoryInput").value = "";
    updateDebtSectionVisibility();
    showToast(t("toastItemExists"));
    return;
  }

  const id = generateId(isExp ? "cat" : "src");
  const newItem = { id, name: rawName, isDebt: rawName === "دين" };
  state.data[collectionKey][id] = newItem;
  await syncPath(`${collectionKey}/${id}`, newItem);

  populateCategoryDropdown(id);
  $("addCategoryRow").hidden = true;
  $("newCategoryInput").value = "";
  updateDebtSectionVisibility();
  showToast(t("toastItemAdded"), "success");
}

async function handleAddPerson() {
  const rawName = $("newPersonInput").value.trim();
  if (!rawName) {
    showToast(t("toastEnterName"), "error");
    return;
  }

  const existing = Object.values(state.data.people).find(
    (p) => p.name.toLowerCase() === rawName.toLowerCase()
  );

  if (existing) {
    populatePersonDropdown(existing.id);
    $("addPersonRow").hidden = true;
    $("newPersonInput").value = "";
    updateDebtPreviewBanner();
    showToast(t("toastItemExists"));
    return;
  }

  const id = generateId("per");
  const newPerson = { id, name: rawName };
  state.data.people[id] = newPerson;
  await syncPath(`people/${id}`, newPerson);

  populatePersonDropdown(id);
  $("addPersonRow").hidden = true;
  $("newPersonInput").value = "";
  updateDebtPreviewBanner();
  showToast(t("toastItemAdded"), "success");
}

async function handleTransactionSubmit(e) {
  e.preventDefault();

  const amount = roundMoney(Number($("txAmountInput").value));
  if (!amount || amount <= 0) {
    showToast(t("toastInvalidAmount"), "error");
    $("txAmountInput").focus();
    return;
  }

  const methodInput = document.querySelector('input[name="txMethod"]:checked');
  const method = methodInput ? methodInput.value : "cash";

  const categoryId = $("txCategorySelect").value;
  const catMap = state.modal.type === "expense"
    ? state.data.expenseCategories
    : state.data.incomeSources;
  const category = catMap[categoryId];

  if (!category) {
    showToast(t("toastSelectCategory"), "error");
    return;
  }

  const isDebt = isSelectedCategoryDebt();
  let personId = null;
  let personName = null;

  if (isDebt) {
    personId = $("txPersonSelect").value;
    if (!personId || !state.data.people[personId]) {
      showToast(t("toastSelectPerson"), "error");
      return;
    }
    personName = state.data.people[personId].name;
  }

  const date = $("txDateInput").value || getTodayISO();

  const isEdit = state.modal.mode === "edit" && state.modal.editingId;
  const id = isEdit ? state.modal.editingId : generateId("tx");
  const existingCreatedAt = isEdit && state.data.transactions[id]
    ? state.data.transactions[id].createdAt
    : Date.now();

  const txObj = {
    id,
    type: state.modal.type,
    method,
    amount,
    categoryId: category.id,
    categoryName: category.name,
    isDebt,
    personId,
    personName,
    date,
    createdAt: existingCreatedAt
  };

  state.data.transactions[id] = txObj;
  recalculateAll();
  await syncPath(`transactions/${id}`, txObj);

  closeTransactionModal();
  renderActiveViews();
  showToast(isEdit ? t("toastUpdated") : t("toastSaved"), "success");
}

function handleDeleteFromModal() {
  if (!state.modal.editingId) return;
  const idToDelete = state.modal.editingId;

  openConfirmDialog(t("confirmDeleteTitle"), t("confirmDeleteMsg"), async () => {
    delete state.data.transactions[idToDelete];
    recalculateAll();
    saveToLocalCache();

    if (state.firebase.db && state.firebase.sdk) {
      try {
        const { ref, remove } = state.firebase.sdk;
        await remove(ref(state.firebase.db, `masroufati/transactions/${idToDelete}`));
      } catch (err) {
        console.error("Firebase delete error:", err);
      }
    }

    closeTransactionModal();
    renderActiveViews();
    showToast(t("toastDeleted"), "success");
  });
}

/* ==================== HISTORY SCREEN ==================== */
function getMethodLabel(method) {
  if (method === "cash") return t("cash");
  if (method === "card") return t("card");
  return t("transfer");
}

function renderHistory() {
  const searchText = $("filterText").value.trim().toLowerCase();
  const searchAmount = $("filterAmount").value.trim();
  const filterType = $("filterType").value;
  const filterMethod = $("filterMethod").value;
  const dateFrom = $("filterDateFrom").value;
  const dateTo = $("filterDateTo").value;

  const hasFilters = Boolean(
    searchText || searchAmount || filterType !== "all" || filterMethod !== "all" || dateFrom || dateTo
  );
  $("resetFiltersBtn").hidden = !hasFilters;

  const allTx = Object.values(state.data.transactions).sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.createdAt - a.createdAt;
  });

  const filtered = allTx.filter((tx) => {
    if (filterType !== "all" && tx.type !== filterType) return false;
    if (filterMethod !== "all" && tx.method !== filterMethod) return false;
    if (dateFrom && tx.date < dateFrom) return false;
    if (dateTo && tx.date > dateTo) return false;

    if (searchText) {
      const catRaw = (tx.categoryName || "").toLowerCase();
      const catDisp = displayItemName(tx.categoryName || "").toLowerCase();
      const person = (tx.personName || "").toLowerCase();
      const debtTag = state.computed.txDebtEffects[tx.id]
        ? t(state.computed.txDebtEffects[tx.id]).toLowerCase()
        : "";
      if (
        !catRaw.includes(searchText) &&
        !catDisp.includes(searchText) &&
        !person.includes(searchText) &&
        !debtTag.includes(searchText)
      ) {
        return false;
      }
    }

    if (searchAmount) {
      const cleanQuery = searchAmount.replace(/,/g, "");
      const rawAmt = String(tx.amount);
      const fmtAmt = formatNumber(tx.amount).replace(/,/g, "");
      const numQ = Number(cleanQuery);
      const matchesString = rawAmt.includes(cleanQuery) || fmtAmt.includes(cleanQuery);
      const matchesExactNum = !Number.isNaN(numQ) && cleanQuery !== "" && tx.amount === numQ;
      if (!matchesString && !matchesExactNum) return false;
    }

    return true;
  });

  let periodNet = 0;
  for (const tx of filtered) {
    periodNet += tx.type === "income" ? tx.amount : -tx.amount;
  }

  $("historySummaryBar").innerHTML = `
    <span>${t("resultsCount")} <strong dir="ltr">${formatNumber(filtered.length)}</strong></span>
    <span>${t("netPeriod")} <strong dir="ltr">${periodNet >= 0 ? "+" : ""}${formatMoney(periodNet)}</strong></span>
  `;

  const listEl = $("historyList");
  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">${escapeHtml(t("noTransactions"))}</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((tx) => {
      const isExp = tx.type === "expense";
      const arrowSvg = isExp
        ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`
        : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="7" x2="7" y2="17"/><polyline points="17 17 7 17 7 7"/></svg>`;

      const catTitle = escapeHtml(displayItemName(tx.categoryName));
      const title = tx.isDebt && tx.personName
        ? `${catTitle} • ${escapeHtml(tx.personName)}`
        : catTitle;

      const debtTagKey = state.computed.txDebtEffects[tx.id];
      const debtBadge = debtTagKey ? `<span class="tx-tag">${escapeHtml(t(debtTagKey))}</span>` : "";

      return `
        <article class="tx-card">
          <div class="tx-card__left">
            <div class="tx-card__badge ${isExp ? "tx-card__badge--expense" : "tx-card__badge--income"}">
              ${arrowSvg}
            </div>
            <div class="tx-card__info">
              <h4 class="tx-card__title">${title}</h4>
              <div class="tx-card__meta">
                <span>${escapeHtml(t(tx.type))}</span>
                <span>•</span>
                <span>${escapeHtml(getMethodLabel(tx.method))}</span>
                <span>•</span>
                <span dir="ltr">${escapeHtml(tx.date)}</span>
                ${debtBadge}
              </div>
            </div>
          </div>
          <div class="tx-card__right">
            <span class="tx-card__amount ${isExp ? "tx-card__amount--expense" : "tx-card__amount--income"}" dir="ltr">
              ${isExp ? "-" : "+"}${formatMoney(tx.amount)}
            </span>
            <button type="button" class="tx-edit-btn" data-edit-tx="${tx.id}" aria-label="${escapeHtml(t("editTransactionTitle"))}">✏️</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function resetHistoryFilters() {
  $("filterText").value = "";
  $("filterAmount").value = "";
  $("filterType").value = "all";
  $("filterMethod").value = "all";
  $("filterDateFrom").value = "";
  $("filterDateTo").value = "";
  renderHistory();
}

/* ==================== REPORTS SCREEN ==================== */
function applyReportPreset(preset) {
  state.reportPreset = preset;
  document.querySelectorAll(".preset-pill").forEach((btn) => {
    btn.classList.toggle("preset-pill--active", btn.dataset.preset === preset);
  });

  if (preset === "this_month") {
    const { first, last } = getMonthBounds(0);
    $("reportDateFrom").value = first;
    $("reportDateTo").value = last;
  } else if (preset === "last_month") {
    const { first, last } = getMonthBounds(-1);
    $("reportDateFrom").value = first;
    $("reportDateTo").value = last;
  } else if (preset === "all") {
    $("reportDateFrom").value = "";
    $("reportDateTo").value = "";
  }
  renderReports();
}

function renderReports() {
  // 1. Current overall savings
  $("reportTotalSavings").textContent = formatMoney(state.computed.totalSavings);
  $("reportCashBalance").textContent = formatMoney(state.computed.cashBalance);
  $("reportBankBalance").textContent = formatMoney(state.computed.bankBalance);

  const from = $("reportDateFrom").value;
  const to = $("reportDateTo").value;

  const periodTx = Object.values(state.data.transactions).filter((tx) => {
    if (from && tx.date < from) return false;
    if (to && tx.date > to) return false;
    return true;
  });

  // 2. Expense analysis
  let expTotal = 0;
  let expCash = 0;
  let expTransfer = 0;
  let expCard = 0;
  const expByCategory = {};

  // 3. Income analysis
  let incTotal = 0;
  let incCash = 0;
  let incTransfer = 0;
  const incBySource = {};

  for (const tx of periodTx) {
    const amt = roundMoney(tx.amount);
    if (tx.type === "expense") {
      expTotal = roundMoney(expTotal + amt);
      if (tx.method === "cash") expCash = roundMoney(expCash + amt);
      else if (tx.method === "card") expCard = roundMoney(expCard + amt);
      else expTransfer = roundMoney(expTransfer + amt);

      const label = displayItemName(tx.categoryName);
      expByCategory[label] = roundMoney((expByCategory[label] || 0) + amt);
    } else {
      incTotal = roundMoney(incTotal + amt);
      if (tx.method === "cash") incCash = roundMoney(incCash + amt);
      else incTransfer = roundMoney(incTransfer + amt);

      const label = displayItemName(tx.categoryName);
      incBySource[label] = roundMoney((incBySource[label] || 0) + amt);
    }
  }

  $("reportExpenseTotal").textContent = formatMoney(expTotal);
  $("reportExpCash").textContent = formatMoney(expCash);
  $("reportExpTransfer").textContent = formatMoney(expTransfer);
  $("reportExpCard").textContent = formatMoney(expCard);
  renderBreakdownList("reportExpenseCategories", expByCategory, expTotal, false);

  $("reportIncomeTotal").textContent = formatMoney(incTotal);
  $("reportIncCash").textContent = formatMoney(incCash);
  $("reportIncTransfer").textContent = formatMoney(incTransfer);
  renderBreakdownList("reportIncomeSources", incBySource, incTotal, true);

  // 4. Debts Summary (Live overall person balances)
  const owedToMe = [];
  const iOwe = [];
  let owedToMeTotal = 0;
  let iOweTotal = 0;

  for (const [pid, bal] of Object.entries(state.computed.personBalances)) {
    const rounded = roundMoney(bal);
    if (rounded === 0) continue;
    const name = state.data.people[pid]?.name || pid;
    if (rounded > 0) {
      owedToMe.push({ name, amount: rounded });
      owedToMeTotal = roundMoney(owedToMeTotal + rounded);
    } else {
      const absAmt = roundMoney(Math.abs(rounded));
      iOwe.push({ name, amount: absAmt });
      iOweTotal = roundMoney(iOweTotal + absAmt);
    }
  }

  owedToMe.sort((a, b) => b.amount - a.amount);
  iOwe.sort((a, b) => b.amount - a.amount);

  $("reportOwedToMeTotal").textContent = formatMoney(owedToMeTotal);
  $("reportIOweTotal").textContent = formatMoney(iOweTotal);

  $("reportOwedToMeList").innerHTML = owedToMe.length
    ? owedToMe
        .map(
          (p) => `
          <div class="debt-person-row">
            <span>${escapeHtml(p.name)}</span>
            <strong class="debt-group__title--owed-to-me" dir="ltr">${formatMoney(p.amount)}</strong>
          </div>`
        )
        .join("")
    : `<div class="empty-inline">${escapeHtml(t("noDebtsOwedToMe"))}</div>`;

  $("reportIOweList").innerHTML = iOwe.length
    ? iOwe
        .map(
          (p) => `
          <div class="debt-person-row">
            <span>${escapeHtml(p.name)}</span>
            <strong class="debt-group__title--i-owe" dir="ltr">${formatMoney(p.amount)}</strong>
          </div>`
        )
        .join("")
    : `<div class="empty-inline">${escapeHtml(t("noDebtsIOwe"))}</div>`;
}

function renderBreakdownList(containerId, mapObj, total, isIncome) {
  const container = $(containerId);
  const entries = Object.entries(mapObj).sort((a, b) => b[1] - a[1]);

  if (entries.length === 0 || total <= 0) {
    container.innerHTML = `<div class="empty-inline">${escapeHtml(t("noDataInPeriod"))}</div>`;
    return;
  }

  container.innerHTML = entries
    .map(([name, amt]) => {
      const pct = Math.round((amt / total) * 1000) / 10;
      return `
        <div class="breakdown-item">
          <div class="breakdown-item__top">
            <span>${escapeHtml(name)}</span>
            <span class="breakdown-item__meta" dir="ltr">
              <span class="breakdown-item__pct">(${formatNumber(pct)}%)</span>
              <strong>${formatMoney(amt)}</strong>
            </span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${isIncome ? "progress-fill--income" : ""}" style="width: ${Math.min(100, pct)}%"></div>
          </div>
        </div>`;
    })
    .join("");
}

/* ==================== SETTINGS SCREEN ==================== */
function renderSettings() {
  $("initialCashInput").value = state.data.settings.initialCash ?? 0;
  $("initialBankInput").value = state.data.settings.initialBank ?? 0;
  renderConnectionStatus();
}

async function handleSaveInitialBalances(e) {
  e.preventDefault();
  const initialCash = roundMoney(Number($("initialCashInput").value) || 0);
  const initialBank = roundMoney(Number($("initialBankInput").value) || 0);

  state.data.settings = { initialCash, initialBank };
  recalculateAll();
  await syncPath("settings", state.data.settings);
  renderActiveViews();
  showToast(t("toastBalancesSaved"), "success");
}

function handleExportBackup() {
  const payload = {
    app: "Masrufati",
    version: 1,
    exportedAt: new Date().toISOString(),
    data: state.data,
    preferences: {
      theme: state.theme,
      lang: state.lang
    }
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `masroufati-backup-${getTodayISO()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(t("toastBackupExported"), "success");
}

function handleImportFileSelected(e) {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      const candidateData = parsed && parsed.data ? parsed.data : parsed;
      if (
        !candidateData ||
        typeof candidateData !== "object" ||
        (!candidateData.transactions && !candidateData.settings && !candidateData.expenseCategories)
      ) {
        showToast(t("toastInvalidBackup"), "error");
        return;
      }

      openConfirmDialog(t("confirmImportTitle"), t("confirmImportMsg"), async () => {
        state.data = normalizeData(candidateData);
        if (parsed.preferences?.theme) applyTheme(parsed.preferences.theme);
        if (parsed.preferences?.lang) applyLanguage(parsed.preferences.lang);

        recalculateAll();
        await syncFullDatabase();
        renderActiveViews();
        showToast(t("toastBackupRestored"), "success");
      });
    } catch (err) {
      console.error("Backup parse error:", err);
      showToast(t("toastInvalidBackup"), "error");
    }
  };
  reader.readAsText(file);
}

/* ==================== CONFIRM DIALOG ==================== */
function openConfirmDialog(title, message, onConfirm) {
  $("confirmTitle").textContent = title;
  $("confirmMessage").textContent = message;
  state.confirmCallback = onConfirm;
  $("confirmOverlay").hidden = false;
}

function closeConfirmDialog() {
  $("confirmOverlay").hidden = true;
  state.confirmCallback = null;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/* ==================== EVENT BINDING & BOOTSTRAP ==================== */
function bindEvents() {
  // Home Actions
  $("savingsCardBtn").addEventListener("click", () => {
    state.isSavingsVisible = !state.isSavingsVisible;
    renderHome();
  });

  $("openSettingsBtn").addEventListener("click", () => showScreen("settings"));
  $("btnExpense").addEventListener("click", () => openTransactionModal("expense"));
  $("btnIncome").addEventListener("click", () => openTransactionModal("income"));
  $("btnHistory").addEventListener("click", () => showScreen("history"));
  $("btnReports").addEventListener("click", () => showScreen("reports"));

  // Back buttons
  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => showScreen(btn.dataset.back));
  });

  // Transaction Modal
  $("txModalCloseX").addEventListener("click", closeTransactionModal);
  $("txCancelBtn").addEventListener("click", closeTransactionModal);
  $("txModalOverlay").addEventListener("click", (e) => {
    if (e.target === $("txModalOverlay")) closeTransactionModal();
  });

  document.querySelectorAll('input[name="txTypeEdit"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      const newType = e.target.value;
      const currentMethod = document.querySelector('input[name="txMethod"]:checked')?.value;
      configureModalForType(newType, currentMethod);
      populateCategoryDropdown();
      updateDebtSectionVisibility();
    });
  });

  $("txCategorySelect").addEventListener("change", updateDebtSectionVisibility);
  $("txPersonSelect").addEventListener("change", updateDebtPreviewBanner);
  $("txAmountInput").addEventListener("input", () => {
    if (isSelectedCategoryDebt()) updateDebtPreviewBanner();
  });

  $("toggleAddCategoryBtn").addEventListener("click", () => {
    const row = $("addCategoryRow");
    row.hidden = !row.hidden;
    if (!row.hidden) $("newCategoryInput").focus();
  });

  $("confirmAddCategoryBtn").addEventListener("click", handleAddCategoryOrSource);
  $("newCategoryInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddCategoryOrSource();
    }
  });

  $("toggleAddPersonBtn").addEventListener("click", () => {
    const row = $("addPersonRow");
    row.hidden = !row.hidden;
    if (!row.hidden) $("newPersonInput").focus();
  });

  $("confirmAddPersonBtn").addEventListener("click", handleAddPerson);
  $("newPersonInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddPerson();
    }
  });

  $("txForm").addEventListener("submit", handleTransactionSubmit);
  $("txDeleteBtn").addEventListener("click", handleDeleteFromModal);

  // History Filters & Edit Delegation
  ["filterText", "filterAmount", "filterType", "filterMethod", "filterDateFrom", "filterDateTo"].forEach((id) => {
    const evt = id === "filterText" || id === "filterAmount" ? "input" : "change";
    $(id).addEventListener(evt, renderHistory);
  });
  $("resetFiltersBtn").addEventListener("click", resetHistoryFilters);

  $("historyList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-edit-tx]");
    if (!btn) return;
    const tx = state.data.transactions[btn.dataset.editTx];
    if (tx) openTransactionModal(tx.type, tx);
  });

  // Reports Presets & Custom Dates
  document.querySelectorAll(".preset-pill").forEach((btn) => {
    btn.addEventListener("click", () => applyReportPreset(btn.dataset.preset));
  });

  ["reportDateFrom", "reportDateTo"].forEach((id) => {
    $(id).addEventListener("change", () => {
      state.reportPreset = "custom";
      document.querySelectorAll(".preset-pill").forEach((b) => b.classList.remove("preset-pill--active"));
      renderReports();
    });
  });

  // Settings
  $("initialBalancesForm").addEventListener("submit", handleSaveInitialBalances);

  document.querySelectorAll(".theme-swatch").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice));
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.langChoice));
  });

  $("exportBackupBtn").addEventListener("click", handleExportBackup);
  $("importBackupTriggerBtn").addEventListener("click", () => $("importBackupInput").click());
  $("importBackupInput").addEventListener("change", handleImportFileSelected);

  // Confirm Dialog
  $("confirmNoBtn").addEventListener("click", closeConfirmDialog);
  $("confirmOverlay").addEventListener("click", (e) => {
    if (e.target === $("confirmOverlay")) closeConfirmDialog();
  });
  $("confirmYesBtn").addEventListener("click", async () => {
    const cb = state.confirmCallback;
    closeConfirmDialog();
    if (typeof cb === "function") await cb();
  });
}

function bootstrap() {
  state.data = loadFromLocalCache();
  recalculateAll();
  bindEvents();
  applyTheme(state.theme);
  applyLanguage(state.lang);
  applyReportPreset("this_month");
  showScreen("home");
  initFirebase();
}

bootstrap();
