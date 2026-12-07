import { firebaseConfig as defaultFirebaseConfig, isFirebaseConfigured } from "./firebase-config.js";

/* ==================== STORAGE KEYS & CONSTANTS ==================== */
const LEGACY_DATA_KEY = "masroufati_data_v1";
const DB_REGISTRY_KEY = "masroufati_db_registry_v1";
const DB_DATA_PREFIX = "masroufati_db_data_";
const DB_PENDING_PREFIX = "masroufati_db_pending_";
const LOCK_STORAGE_KEY = "masroufati_lock_v1";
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
  "عمل حر": "Freelance",
  "تحويل داخلي": "Internal Transfer"
};

/* ==================== I18N DICTIONARY ==================== */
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
    withdrawDeposit: "سحب / إيداع",
    withdrawDepositSub: "تحويل بين الكاش والمصرف",
    transferDirectionLabel: "نوع التحويل الداخلي",
    withdrawOption: "سحب (مصرف ← كاش)",
    depositOption: "إيداع (كاش ← مصرف)",
    internalTransferLabel: "تحويل داخلي",
    historyTitle: "سجل المعاملات",
    reportsTitle: "التقارير والتحليلات",
    settingsTitle: "الإعدادات",
    clearFilters: "مسح التصفية",
    searchNamePlaceholder: "بحث بالبند، المصدر، الشخص أو التحويل...",
    searchAmountPlaceholder: "المبلغ...",
    searchOptionPlaceholder: "بحث سريع...",
    allTypes: "الكل (العمليات)",
    allMethods: "كل الطرق",
    cash: "كاش",
    card: "بطاقة",
    transfer: "تحويل مصرفي",
    internalMethod: "تحويل داخلي",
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
    initialBalancesTitle: "المدخرات الابتدائية",
    initialBalancesFirstHint: "حدد رصيدك الابتدائي للكاش والمصرف عند البدء. سيختفي هذا القسم تلقائياً بعد الحفظ الأول.",
    initialCashLabel: "الرصيد الابتدائي للكاش (د.ل)",
    initialBankLabel: "الرصيد الابتدائي للمصرف (د.ل)",
    saveInitialBalances: "حفظ المدخرات الابتدائية",
    directAdjustTitle: "تعديل المدخرات مباشرة",
    directAdjustHint: "عدّل الرصيد الحالي للكاش أو المصرف مباشرة دون تسجيل عملية في السجل.",
    currentCashTargetLabel: "رصيد الكاش الحالي (د.ل)",
    currentBankTargetLabel: "رصيد المصرف الحالي (د.ل)",
    applyDirectAdjust: "تحديث الرصيد مباشرة",
    manageListsTitle: "إدارة الأشخاص والأصناف والمصادر",
    tabPeople: "الأشخاص",
    tabExpenseCats: "بنود الصرف",
    tabIncomeSources: "مصادر القبض",
    renameItemTitle: "تعديل الاسم",
    appLockTitle: "قفل التطبيق برمز مرور",
    enablePinBtn: "تفعيل رمز القفل",
    changePinBtn: "تغيير الرمز",
    disablePinBtn: "إلغاء القفل",
    lockEnabledStatus: "القفل مفعّل (رمز من 4–8 أرقام)",
    lockDisabledStatus: "القفل غير مفعّل حالياً",
    lockChipOn: "مفعّل",
    lockChipOff: "مغلق",
    biometricToggleTitle: "القفل بالمقاييس الحيوية (البصمة / الوجه)",
    biometricToggleHint: "يظهر زر البصمة بجانب لوحة الرمز عند توفر دعم الجهاز",
    immediateLockTitle: "قفل فوري عند الخروج أو إغلاق الشاشة",
    immediateLockHint: "عند الإيقاف، يُقفل التطبيق تلقائياً بعد مرور دقيقة واحدة بالخلفية",
    setupPinTitle: "إعداد رمز القفل (4–8 أرقام)",
    newPinLabel: "أدخل الرمز (من 4 إلى 8 أرقام)",
    confirmPinLabel: "تأكيد الرمز",
    askEnableBiometric: "هل تريد تفعيل القفل بالمقاييس الحيوية (البصمة / الوجه)؟",
    lockScreenTitle: "مصروفاتي مقفل",
    lockScreenSub: "أدخل رمز المرور للمتابعة",
    unlockBtn: "فتح التطبيق",
    dbManagerTitle: "إدارة قواعد البيانات والمزامنة",
    addDatabaseBtn: "+ قاعدة جديدة",
    addDatabaseTitle: "إضافة قاعدة بيانات جديدة",
    dbTypeOnline: "أونلاين (Firebase)",
    dbTypeOffline: "محلية (Offline)",
    pasteFirebaseSnippetLabel: "لصق سريع لإعدادات Firebase (اختياري)",
    parseSnippetBtn: "تعبئة الحقول تلقائياً",
    testFbConnBtn: "التحقق من الاتصال بـ Firebase",
    dbNameLabel: "اسم قاعدة البيانات",
    dbNamePlaceholder: "مثلاً: مصاريف المنزل...",
    saveAndSwitchDb: "حفظ وبدء العمل عليها",
    offlineFresh: "قاعدة جديدة",
    offlineFromFile: "استيراد من ملف JSON",
    chooseJsonFileBtn: "اختر ملف JSON من الجهاز",
    createOfflineDbBtn: "إنشاء وبدء العمل",
    syncNowBtn: "مزامنة الآن",
    dbActiveTag: "نشطة",
    dbOnlineTag: "أونلاين",
    dbOfflineTag: "محلية",
    switchDbBtn: "تفعيل",
    themeTitle: "مظهر وألوان التطبيق",
    themePurple: "بنفسجي",
    themeBlue: "أزرق",
    themeEmerald: "زمردي",
    themeRose: "عنابي",
    themeDark: "داكن",
    languageTitle: "لغة التطبيق",
    languageHint: "تبديل فوري مع الحفاظ على الأرقام الإنجليزية",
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
    localMode: "قاعدة محلية (Offline)",
    firebaseConnected: "متصل بـ Firebase والمزامنة نشطة",
    firebaseConnecting: "جاري الاتصال بـ Firebase...",
    firebasePendingMode: "أوفلاين • بانتظار المزامنة",
    firebaseError: "تعذر الاتصال • محفوظ محلياً للمزامنة",
    localModeHint: "تعمل هذه القاعدة محلياً بالكامل بدون إنترنت ويمكنك تصديرها في أي وقت.",
    firebaseConnectedHint: "جميع المعاملات والأصناف متزامنة لحظياً مع قاعدة البيانات السحابية.",
    firebasePendingHint: "سيتم رفع التعديلات المحفوظة تلقائياً فور عودة الاتصال بالإنترنت.",
    noTransactions: "لا توجد معاملات مطابقة للبحث حالياً",
    noDataInPeriod: "لا توجد عمليات في هذه الفترة",
    noDebtsOwedToMe: "لا يوجد أشخاص مدينون لك حالياً",
    noDebtsIOwe: "لا توجد ديون عليك لأحد حالياً",
    noItemsInList: "لا توجد عناصر مضافة في هذه القائمة",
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
    transferWithdrawHint: "يُخصم من المصرف ويُضاف للكاش دون تغيير إجمالي المدخرات.",
    transferDepositHint: "يُخصم من الكاش ويُضاف للمصرف دون تغيير إجمالي المدخرات.",
    protectedSystemItem: "عنصر أساسي محمي",
    toastSaved: "تم حفظ العملية بنجاح",
    toastUpdated: "تم تحديث العملية وإعادة حساب الأرصدة",
    toastDeleted: "تم حذف العملية وإعادة حساب الأرصدة",
    toastItemAdded: "تمت الإضافة بنجاح",
    toastItemExists: "الاسم موجود مسبقاً وتم تحديده",
    toastItemRenamed: "تم تعديل الاسم وتحديث السجل المرتبط",
    toastItemDeleted: "تم حذف العنصر بنجاح",
    toastBalancesSaved: "تم حفظ المدخرات الابتدائية وتحديث الأرصدة",
    toastDirectAdjusted: "تم تعديل الأرصدة مباشرة دون إضافة عمليات",
    toastBackupExported: "تم تصدير النسخة الاحتياطية بنجاح",
    toastBackupRestored: "تمت استعادة النسخة الاحتياطية بنجاح",
    toastInvalidAmount: "الرجاء إدخال مبلغ صحيح أكبر من صفر",
    toastSelectCategory: "الرجاء اختيار البند أو المصدر",
    toastSelectPerson: "الرجاء اختيار الشخص لعملية الدين",
    toastEnterName: "الرجاء إدخال الاسم أولاً",
    toastInvalidBackup: "ملف النسخة الاحتياطية غير صالح",
    toastPinInvalid: "يجب أن يتكون الرمز من 4 إلى 8 أرقام إنجليزية فقط",
    toastPinMismatch: "الرمزان غير متطابقين",
    toastPinWrong: "رمز المرور غير صحيح",
    toastPinEnabled: "تم تفعيل رمز القفل بنجاح",
    toastPinDisabled: "تم إلغاء قفل التطبيق",
    toastBiometricFailed: "تعذر التحقق الحيوي، يمكنك استخدام رمز المرور",
    toastDbSwitched: "تم التبديل إلى قاعدة البيانات بنجاح",
    toastDbCreated: "تم إنشاء قاعدة البيانات وتفعيلها",
    toastDbDeleted: "تم حذف قاعدة البيانات",
    toastCannotDeleteLastDb: "لا يمكن حذف آخر قاعدة بيانات متبقية",
    toastFbMissingFields: "يرجى إدخال apiKey و databaseURL و projectId",
    toastFbChecking: "جاري اختبار الاتصال بـ Firebase...",
    toastFbSuccess: "تم الاتصال بقاعدة Firebase بنجاح! أدخل اسم القاعدة الآن.",
    toastFbFail: "تعذر الاتصال بـ Firebase. تأكد من صحة البيانات وقواعد الوصول.",
    toastSnippetParsed: "تم استخراج بيانات Firebase بنجاح",
    toastSnippetFail: "تعذر استخراج الإعدادات من النص الملصق",
    toastSyncComplete: "تمت المزامنة مع Firebase بنجاح",
    confirmDeleteTitle: "حذف العملية",
    confirmDeleteMsg: "هل أنت متأكد من حذف هذه العملية؟ سيتم إعادة احتساب جميع الأرصدة والديون تلقائياً.",
    confirmImportTitle: "استعادة نسخة احتياطية",
    confirmImportMsg: "سيؤدي استيراد هذا الملف إلى استبدال جميع بيانات قاعدة البيانات النشطة وإعادة احتساب الأرصدة. هل تريد المتابعة؟",
    confirmDeleteItemTitle: "حذف العنصر",
    confirmDeleteItemMsg: "هل أنت متأكد من حذف هذا العنصر؟",
    confirmDeleteDbTitle: "حذف قاعدة البيانات",
    confirmDeleteDbMsg: "سيتم حذف قاعدة البيانات المحلية وبياناتها من هذا الجهاز. هل تريد المتابعة؟",
    confirmDisablePinTitle: "إلغاء قفل التطبيق",
    confirmDisablePinMsg: "هل تريد إيقاف قفل التطبيق برمز المرور؟"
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
    withdrawDeposit: "Withdraw / Deposit",
    withdrawDepositSub: "Transfer between Cash & Bank",
    transferDirectionLabel: "Internal Transfer Type",
    withdrawOption: "Withdraw (Bank → Cash)",
    depositOption: "Deposit (Cash → Bank)",
    internalTransferLabel: "Internal Transfer",
    historyTitle: "Transactions History",
    reportsTitle: "Reports & Analytics",
    settingsTitle: "Settings",
    clearFilters: "Clear Filters",
    searchNamePlaceholder: "Search category, source, person...",
    searchAmountPlaceholder: "Amount...",
    searchOptionPlaceholder: "Quick search...",
    allTypes: "All Types",
    allMethods: "All Methods",
    cash: "Cash",
    card: "Card",
    transfer: "Bank Transfer",
    internalMethod: "Internal Transfer",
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
    initialBalancesTitle: "Initial Balances",
    initialBalancesFirstHint: "Set your starting Cash and Bank balances. This section hides automatically after first save.",
    initialCashLabel: "Initial Cash Balance (LYD)",
    initialBankLabel: "Initial Bank Balance (LYD)",
    saveInitialBalances: "Save Initial Balances",
    directAdjustTitle: "Direct Balance Adjustment",
    directAdjustHint: "Directly set current Cash or Bank balance without adding a transaction to History.",
    currentCashTargetLabel: "Current Cash Balance (LYD)",
    currentBankTargetLabel: "Current Bank Balance (LYD)",
    applyDirectAdjust: "Update Balance Directly",
    manageListsTitle: "Manage People, Categories & Sources",
    tabPeople: "People",
    tabExpenseCats: "Expenses",
    tabIncomeSources: "Income",
    renameItemTitle: "Rename Item",
    appLockTitle: "App Passcode Lock",
    enablePinBtn: "Enable Passcode",
    changePinBtn: "Change Passcode",
    disablePinBtn: "Disable Lock",
    lockEnabledStatus: "Lock enabled (4–8 digit passcode)",
    lockDisabledStatus: "App lock is currently disabled",
    lockChipOn: "Enabled",
    lockChipOff: "Off",
    biometricToggleTitle: "Biometric Unlock (Fingerprint / Face)",
    biometricToggleHint: "Shows biometric button beside keypad when supported",
    immediateLockTitle: "Lock immediately on exit / screen off",
    immediateLockHint: "When off, auto-locks after 1 minute in background",
    setupPinTitle: "Set Passcode (4–8 digits)",
    newPinLabel: "Enter Passcode (4 to 8 digits)",
    confirmPinLabel: "Confirm Passcode",
    askEnableBiometric: "Do you want to enable Biometric Unlock (Fingerprint / Face)?",
    lockScreenTitle: "Masrufati Locked",
    lockScreenSub: "Enter your passcode to continue",
    unlockBtn: "Unlock",
    dbManagerTitle: "Databases & Auto-Sync",
    addDatabaseBtn: "+ New Database",
    addDatabaseTitle: "Add New Database",
    dbTypeOnline: "Online (Firebase)",
    dbTypeOffline: "Local (Offline)",
    pasteFirebaseSnippetLabel: "Quick Paste Firebase Config (Optional)",
    parseSnippetBtn: "Auto-Fill Fields",
    testFbConnBtn: "Test Firebase Connection",
    dbNameLabel: "Database Name",
    dbNamePlaceholder: "e.g., Home Expenses...",
    saveAndSwitchDb: "Save & Switch to DB",
    offlineFresh: "Fresh Database",
    offlineFromFile: "Import from JSON File",
    chooseJsonFileBtn: "Choose JSON File",
    createOfflineDbBtn: "Create & Start Using",
    syncNowBtn: "Sync Now",
    dbActiveTag: "Active",
    dbOnlineTag: "Online",
    dbOfflineTag: "Local",
    switchDbBtn: "Use",
    themeTitle: "App Appearance & Theme",
    themePurple: "Purple",
    themeBlue: "Blue",
    themeEmerald: "Emerald",
    themeRose: "Rose",
    themeDark: "Dark",
    languageTitle: "App Language",
    languageHint: "Instant switch while keeping English digits",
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
    localMode: "Local Database (Offline)",
    firebaseConnected: "Connected to Firebase & Synced",
    firebaseConnecting: "Connecting to Firebase...",
    firebasePendingMode: "Offline • Pending Sync",
    firebaseError: "Offline / Saved locally for sync",
    localModeHint: "This database works 100% locally offline and can be exported anytime.",
    firebaseConnectedHint: "All transactions and lists sync in real time with Firebase RTDB.",
    firebasePendingHint: "Saved changes will automatically sync to Firebase when back online.",
    noTransactions: "No matching transactions found",
    noDataInPeriod: "No transactions in this period",
    noDebtsOwedToMe: "No one owes you money right now",
    noDebtsIOwe: "You don't owe anyone money right now",
    noItemsInList: "No items in this list yet",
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
    transferWithdrawHint: "Deducts from Bank and adds to Cash without changing total savings.",
    transferDepositHint: "Deducts from Cash and adds to Bank without changing total savings.",
    protectedSystemItem: "Protected core item",
    toastSaved: "Transaction saved successfully",
    toastUpdated: "Transaction updated & balances recalculated",
    toastDeleted: "Transaction deleted & balances recalculated",
    toastItemAdded: "Added successfully",
    toastItemExists: "Already exists — selected automatically",
    toastItemRenamed: "Renamed & updated across all linked transactions",
    toastItemDeleted: "Item deleted successfully",
    toastBalancesSaved: "Initial balances saved & updated",
    toastDirectAdjusted: "Balances updated directly without adding transactions",
    toastBackupExported: "Backup JSON exported successfully",
    toastBackupRestored: "Backup restored successfully",
    toastInvalidAmount: "Please enter a valid amount greater than 0",
    toastSelectCategory: "Please select a category or source",
    toastSelectPerson: "Please select a person for the debt entry",
    toastEnterName: "Please enter a name first",
    toastInvalidBackup: "Invalid backup JSON file",
    toastPinInvalid: "Passcode must be 4 to 8 digits (0-9)",
    toastPinMismatch: "Passcodes do not match",
    toastPinWrong: "Incorrect passcode",
    toastPinEnabled: "Passcode lock enabled",
    toastPinDisabled: "App lock disabled",
    toastBiometricFailed: "Biometric verification failed, please use passcode",
    toastDbSwitched: "Switched active database",
    toastDbCreated: "Database created and activated",
    toastDbDeleted: "Database deleted",
    toastCannotDeleteLastDb: "Cannot delete the last remaining database",
    toastFbMissingFields: "Please enter apiKey, databaseURL, and projectId",
    toastFbChecking: "Testing Firebase connection...",
    toastFbSuccess: "Connected to Firebase! Enter a name for this database.",
    toastFbFail: "Failed to connect to Firebase. Check config and RTDB rules.",
    toastSnippetParsed: "Firebase config fields extracted",
    toastSnippetFail: "Could not parse config from pasted snippet",
    toastSyncComplete: "Synced pending changes with Firebase",
    confirmDeleteTitle: "Delete Transaction",
    confirmDeleteMsg: "Are you sure you want to delete this transaction? All balances and debts will be recalculated automatically.",
    confirmImportTitle: "Restore Backup",
    confirmImportMsg: "Importing this file will replace all data in the active database and recalculate balances. Continue?",
    confirmDeleteItemTitle: "Delete Item",
    confirmDeleteItemMsg: "Are you sure you want to delete this item?",
    confirmDeleteDbTitle: "Delete Database",
    confirmDeleteDbMsg: "This will remove the database profile and its local data from this device. Continue?",
    confirmDisablePinTitle: "Disable App Lock",
    confirmDisablePinMsg: "Do you want to turn off the passcode lock?"
  }
};

/* ==================== DEFAULT SEED DATA ==================== */
function createDefaultData() {
  return {
    settings: {
      initialCash: 0,
      initialBank: 0,
      initialBalancesSet: false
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
  registry: { activeDbId: "", profiles: [] },
  data: createDefaultData(),
  pendingSync: [],
  computed: {
    cashBalance: 0,
    bankBalance: 0,
    totalSavings: 0,
    personBalances: {},
    txDebtEffects: {}
  },
  firebase: {
    sdk: null,
    app: null,
    db: null,
    unsubscribeRoot: null,
    unsubscribeConn: null,
    mode: "local", // "local" | "connecting" | "online" | "pending" | "error"
    isConnected: false,
    isFlushing: false
  },
  modal: {
    mode: "add",
    type: "expense",
    editingId: null,
    selectedCategoryId: "",
    selectedPersonId: ""
  },
  transferModal: {
    editingId: null
  },
  filters: {
    type: "all",
    method: "all"
  },
  manageTab: "people",
  renameTarget: null,
  newDbTemp: {
    verifiedConfig: null,
    importedOfflineData: null,
    importedFileName: ""
  },
  lock: {
    enabled: false,
    pinHash: null,
    pinLength: 4,
    biometricEnabled: false,
    credentialId: null,
    immediateLock: false
  },
  isLocked: false,
  lockEntryPin: "",
  biometricSupported: false,
  lastBackgroundAt: null,
  bgLockTimer: null,
  reportPreset: "this_month",
  confirmCallback: null,
  customSelectCallback: null,
  navDepth: 0,
  suppressPopCount: 0
};

/* ==================== HELPERS ==================== */
const $ = (id) => document.getElementById(id);

function roundMoney(num) {
  const n = Number(num) || 0;
  return Math.round((n + Number.EPSILON) * 1000) / 1000;
}

function formatNumber(num) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3
  }).format(roundMoney(num));
}

function formatMoney(num) {
  return `${formatNumber(num)} ${t("currencyShort")}`;
}

function getTodayISO() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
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

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(message, variant = "default") {
  const container = $("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${variant === "success" ? "toast--success" : variant === "error" ? "toast--error" : ""}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function withTimeout(promise, ms = 5000) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("TIMEOUT")), ms))
  ]);
}

/* ==================== NAVIGATION, BACK BUTTON & CAPACITOR ==================== */
function pushNavState() {
  try {
    state.navDepth += 1;
    window.history.pushState({ masroufatiDepth: state.navDepth }, "");
  } catch {
    // Ignore history errors on restricted schemes
  }
}

function popNavStateSilently() {
  if (state.navDepth > 0) {
    state.navDepth -= 1;
    state.suppressPopCount += 1;
    try {
      window.history.back();
    } catch {
      state.suppressPopCount = Math.max(0, state.suppressPopCount - 1);
    }
  }
}

function closeTopmostOverlay(fromPopState = false) {
  const overlayClosers = [
    { id: "confirmOverlay", close: () => closeConfirmDialog(fromPopState) },
    { id: "customSelectOverlay", close: () => closeCustomSelect(fromPopState) },
    { id: "renameItemOverlay", close: () => closeRenameModal(fromPopState) },
    { id: "pinSetupOverlay", close: () => closePinSetupModal(fromPopState) },
    { id: "addDbModalOverlay", close: () => closeAddDbModal(fromPopState) },
    { id: "transferModalOverlay", close: () => closeTransferModal(fromPopState) },
    { id: "txModalOverlay", close: () => closeTransactionModal(fromPopState) }
  ];

  for (const item of overlayClosers) {
    const el = $(item.id);
    if (el && !el.hidden) {
      item.close();
      return true;
    }
  }
  return false;
}

function handleBackAction(fromPopState = false) {
  if (state.isLocked) {
    if (fromPopState) pushNavState();
    return false;
  }

  if (closeTopmostOverlay(fromPopState)) {
    return true;
  }

  if (state.currentScreen !== "home") {
    showScreen("home", { fromBack: true, skipPush: fromPopState });
    return true;
  }

  return false;
}

function setupBackAndLifecycleHandlers() {
  try {
    window.history.replaceState({ masroufatiDepth: 0 }, "");
  } catch {
    // Ignore
  }

  window.addEventListener("popstate", () => {
    if (state.suppressPopCount > 0) {
      state.suppressPopCount -= 1;
      return;
    }
    state.navDepth = Math.max(0, state.navDepth - 1);
    handleBackAction(true);
  });

  // Capacitor / Cordova Android hardware back button
  document.addEventListener("backbutton", (e) => {
    const handled = handleBackAction(false);
    if (handled) {
      e.preventDefault();
    } else if (window.Capacitor?.Plugins?.App?.exitApp) {
      window.Capacitor.Plugins.App.exitApp();
    }
  });

  // Capacitor App plugin backButton if available
  if (window.Capacitor?.Plugins?.App?.addListener) {
    try {
      window.Capacitor.Plugins.App.addListener("backButton", () => {
        const handled = handleBackAction(false);
        if (!handled && window.Capacitor?.Plugins?.App?.exitApp) {
          window.Capacitor.Plugins.App.exitApp();
        }
      });
      window.Capacitor.Plugins.App.addListener("appStateChange", ({ isActive }) => {
        if (isActive) onAppForeground();
        else onAppBackground();
      });
    } catch {
      // Ignore if plugin unavailable
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) onAppBackground();
    else onAppForeground();
  });

  document.addEventListener("pause", onAppBackground);
  document.addEventListener("resume", onAppForeground);
}

/* ==================== MULTI-DATABASE REGISTRY & NORMALIZATION ==================== */
function normalizeData(raw) {
  const defaults = createDefaultData();
  const input = raw && typeof raw === "object" ? raw : {};

  const initialCash = Number(input.settings?.initialCash) || 0;
  const initialBank = Number(input.settings?.initialBank) || 0;
  const hasExplicitSet = typeof input.settings?.initialBalancesSet === "boolean";
  const initialBalancesSet = hasExplicitSet
    ? input.settings.initialBalancesSet
    : initialCash !== 0 || initialBank !== 0;

  const settings = { initialCash, initialBank, initialBalancesSet };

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

    if (v.type === "transfer") {
      transactions[k] = {
        id: v.id || k,
        type: "transfer",
        direction: v.direction === "deposit" ? "deposit" : "withdraw",
        method: "internal",
        amount: roundMoney(Number(v.amount) || 0),
        categoryId: "internal_transfer",
        categoryName: "تحويل داخلي",
        isDebt: false,
        personId: null,
        personName: null,
        date: v.date || getTodayISO(),
        createdAt: Number(v.createdAt) || Date.now()
      };
      continue;
    }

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
      isDebt: Boolean(
        v.isDebt ||
        v.categoryName === "دين" ||
        v.categoryId === DEBT_EXPENSE_ID ||
        v.categoryId === DEBT_INCOME_ID
      ),
      personId: v.personId || null,
      personName: v.personName || null,
      date: v.date || getTodayISO(),
      createdAt: Number(v.createdAt) || Date.now()
    };
  }

  return { settings, expenseCategories, incomeSources, people, transactions };
}

function loadRegistry() {
  try {
    const raw = localStorage.getItem(DB_REGISTRY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to initial migration
  }

  // First-time migration from single DB or fresh install
  let legacyData = createDefaultData();
  try {
    const legRaw = localStorage.getItem(LEGACY_DATA_KEY);
    if (legRaw) legacyData = normalizeData(JSON.parse(legRaw));
  } catch {
    // Ignore
  }

  const hasFb = isFirebaseConfigured();
  const initialId = hasFb ? "db_default_online" : "db_default_offline";
  const initialProfile = {
    id: initialId,
    name: hasFb
      ? (state.lang === "en" ? "Main Database (Firebase)" : "القاعدة الرئيسية (Firebase)")
      : (state.lang === "en" ? "Local Database" : "القاعدة المحلية"),
    mode: hasFb ? "online" : "offline",
    firebaseConfig: hasFb ? { ...defaultFirebaseConfig } : null,
    createdAt: Date.now()
  };

  const registry = { activeDbId: initialId, profiles: [initialProfile] };
  localStorage.setItem(DB_REGISTRY_KEY, JSON.stringify(registry));
  localStorage.setItem(`${DB_DATA_PREFIX}${initialId}`, JSON.stringify(legacyData));
  localStorage.setItem(`${DB_PENDING_PREFIX}${initialId}`, JSON.stringify([]));
  return registry;
}

function saveRegistry() {
  localStorage.setItem(DB_REGISTRY_KEY, JSON.stringify(state.registry));
}

function getActiveProfile() {
  return state.registry.profiles.find((p) => p.id === state.registry.activeDbId) || state.registry.profiles[0];
}

function loadDbData(dbId) {
  try {
    const raw = localStorage.getItem(`${DB_DATA_PREFIX}${dbId}`);
    if (raw) return normalizeData(JSON.parse(raw));
  } catch {
    // Ignore
  }
  return createDefaultData();
}

function saveActiveDbLocal() {
  const profile = getActiveProfile();
  if (!profile) return;
  try {
    localStorage.setItem(`${DB_DATA_PREFIX}${profile.id}`, JSON.stringify(state.data));
  } catch (err) {
    console.warn("Local DB save error:", err);
  }
}

function loadPendingQueue(dbId) {
  try {
    const raw = localStorage.getItem(`${DB_PENDING_PREFIX}${dbId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    // Ignore
  }
  return [];
}

function savePendingQueue() {
  const profile = getActiveProfile();
  if (!profile) return;
  localStorage.setItem(`${DB_PENDING_PREFIX}${profile.id}`, JSON.stringify(state.pendingSync));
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

    if (tx.type === "transfer") {
      if (tx.direction === "withdraw") {
        bankBalance = roundMoney(bankBalance - amt);
        cashBalance = roundMoney(cashBalance + amt);
      } else {
        cashBalance = roundMoney(cashBalance - amt);
        bankBalance = roundMoney(bankBalance + amt);
      }
      continue;
    }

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
          txDebtEffects[tx.id] = amt > Math.abs(prev) ? "debtTagRepayAndNew" : "debtTagRepaidMyDebt";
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
          txDebtEffects[tx.id] = amt > prev ? "debtTagCollectAndLoan" : "debtTagRepaidTheirDebt";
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

/* ==================== FIREBASE SDK & OFFLINE SYNC ENGINE ==================== */
async function ensureFirebaseSdk() {
  if (state.firebase.sdk) return state.firebase.sdk;
  const [appMod, dbMod] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js")
  ]);
  state.firebase.sdk = { ...appMod, ...dbMod };
  return state.firebase.sdk;
}

async function teardownFirebaseConnection() {
  if (state.firebase.unsubscribeRoot) {
    state.firebase.unsubscribeRoot();
    state.firebase.unsubscribeRoot = null;
  }
  if (state.firebase.unsubscribeConn) {
    state.firebase.unsubscribeConn();
    state.firebase.unsubscribeConn = null;
  }
  if (state.firebase.app && state.firebase.sdk?.deleteApp) {
    try {
      await state.firebase.sdk.deleteApp(state.firebase.app);
    } catch {
      // Ignore cleanup errors
    }
  }
  state.firebase.app = null;
  state.firebase.db = null;
  state.firebase.isConnected = false;
}

function updateFirebaseStatusMode() {
  const profile = getActiveProfile();
  if (!profile || profile.mode === "offline") {
    state.firebase.mode = "local";
  } else if (state.pendingSync.length > 0 && (!navigator.onLine || !state.firebase.isConnected)) {
    state.firebase.mode = "pending";
  } else if (!navigator.onLine) {
    state.firebase.mode = "pending";
  } else if (state.firebase.isConnected) {
    state.firebase.mode = "online";
  } else if (state.firebase.mode !== "error") {
    state.firebase.mode = "connecting";
  }
  renderConnectionStatus();
}

async function initActiveDatabaseConnection() {
  await teardownFirebaseConnection();
  const profile = getActiveProfile();
  if (!profile || profile.mode !== "online" || !profile.firebaseConfig) {
    state.firebase.mode = "local";
    renderConnectionStatus();
    return;
  }

  state.firebase.mode = navigator.onLine ? "connecting" : "pending";
  renderConnectionStatus();

  if (!navigator.onLine) {
    return;
  }

  try {
    const sdk = await ensureFirebaseSdk();
    const app = sdk.initializeApp(profile.firebaseConfig, `masroufati_${profile.id}_${Date.now()}`);
    const db = sdk.getDatabase(app);
    state.firebase.app = app;
    state.firebase.db = db;

    const connRef = sdk.ref(db, ".info/connected");
    state.firebase.unsubscribeConn = sdk.onValue(connRef, async (snap) => {
      const connected = Boolean(snap.val());
      state.firebase.isConnected = connected;
      if (connected && state.pendingSync.length > 0) {
        await flushPendingSync(true);
      }
      updateFirebaseStatusMode();
    });

    const rootRef = sdk.ref(db, "masroufati");

    if (state.pendingSync.length > 0) {
      await flushPendingSync(true);
    } else {
      const initialSnap = await withTimeout(sdk.get(rootRef), 7000);
      if (!initialSnap.exists()) {
        await withTimeout(sdk.set(rootRef, state.data), 7000);
      } else {
        state.data = normalizeData(initialSnap.val());
        saveActiveDbLocal();
        recalculateAll();
        renderActiveViews();
      }
    }

    state.firebase.unsubscribeRoot = sdk.onValue(
      rootRef,
      (snapshot) => {
        if (state.pendingSync.length > 0 || state.firebase.isFlushing) return;
        const val = snapshot.val();
        if (val) {
          state.data = normalizeData(val);
          saveActiveDbLocal();
          recalculateAll();
          renderActiveViews();
        }
        state.firebase.mode = "online";
        renderConnectionStatus();
      },
      (error) => {
        console.warn("Firebase onValue error:", error);
        state.firebase.mode = "error";
        renderConnectionStatus();
      }
    );
  } catch (err) {
    console.warn("Firebase connection failed (running offline/pending):", err);
    state.firebase.mode = "error";
    renderConnectionStatus();
  }
}

function enqueuePendingOp(op, path, value = null) {
  if (op === "full") {
    state.pendingSync = [{ id: generateId("sync"), op: "full", path: "", value: state.data, ts: Date.now() }];
  } else {
    state.pendingSync = state.pendingSync.filter((item) => item.op !== "full" && item.path !== path);
    state.pendingSync.push({ id: generateId("sync"), op, path, value, ts: Date.now() });
  }
  savePendingQueue();
  updateFirebaseStatusMode();
}

async function flushPendingSync(silent = false) {
  const profile = getActiveProfile();
  if (!profile || profile.mode !== "online" || state.pendingSync.length === 0) return;
  if (!navigator.onLine) return;

  if (!state.firebase.db) {
    await initActiveDatabaseConnection();
    return;
  }

  if (state.firebase.isFlushing) return;
  state.firebase.isFlushing = true;
  const count = state.pendingSync.length;

  try {
    const sdk = state.firebase.sdk;
    const db = state.firebase.db;
    const queueCopy = [...state.pendingSync];

    for (const item of queueCopy) {
      if (item.op === "full") {
        await withTimeout(sdk.set(sdk.ref(db, "masroufati"), state.data), 6000);
      } else if (item.op === "set") {
        await withTimeout(sdk.set(sdk.ref(db, `masroufati/${item.path}`), item.value), 6000);
      } else if (item.op === "remove") {
        await withTimeout(sdk.remove(sdk.ref(db, `masroufati/${item.path}`)), 6000);
      }
    }

    state.pendingSync = [];
    savePendingQueue();
    state.firebase.mode = "online";
    renderConnectionStatus();
    if (!silent) showToast(t("toastSyncComplete"), "success");
    else if (count > 0) showToast(t("toastSyncComplete"), "success");
  } catch (err) {
    console.warn("Pending sync flush failed:", err);
    state.firebase.mode = "error";
    renderConnectionStatus();
  } finally {
    state.firebase.isFlushing = false;
  }
}

async function syncPath(path, value) {
  saveActiveDbLocal();
  const profile = getActiveProfile();
  if (!profile || profile.mode !== "online") return;

  if (!navigator.onLine || !state.firebase.db || !state.firebase.isConnected) {
    enqueuePendingOp("set", path, value);
    return;
  }

  try {
    const sdk = state.firebase.sdk;
    await withTimeout(sdk.set(sdk.ref(state.firebase.db, `masroufati/${path}`), value), 4000);
  } catch {
    enqueuePendingOp("set", path, value);
  }
}

async function removePath(path) {
  saveActiveDbLocal();
  const profile = getActiveProfile();
  if (!profile || profile.mode !== "online") return;

  if (!navigator.onLine || !state.firebase.db || !state.firebase.isConnected) {
    enqueuePendingOp("remove", path, null);
    return;
  }

  try {
    const sdk = state.firebase.sdk;
    await withTimeout(sdk.remove(sdk.ref(state.firebase.db, `masroufati/${path}`)), 4000);
  } catch {
    enqueuePendingOp("remove", path, null);
  }
}

async function syncFullDatabase() {
  saveActiveDbLocal();
  const profile = getActiveProfile();
  if (!profile || profile.mode !== "online") return;

  if (!navigator.onLine || !state.firebase.db || !state.firebase.isConnected) {
    enqueuePendingOp("full", "", state.data);
    return;
  }

  try {
    const sdk = state.firebase.sdk;
    await withTimeout(sdk.set(sdk.ref(state.firebase.db, "masroufati"), state.data), 5000);
  } catch {
    enqueuePendingOp("full", "", state.data);
  }
}

/* ==================== CUSTOM DROPDOWN SHEET ==================== */
function openCustomSelect({ title, options, selectedValue, searchable = false, onSelect }) {
  $("customSelectTitle").textContent = title;
  $("customSelectSearchWrap").hidden = !searchable;
  $("customSelectSearchInput").value = "";
  state.customSelectCallback = onSelect;

  const renderOptions = (query = "") => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? options.filter((o) => o.label.toLowerCase().includes(q))
      : options;

    const listEl = $("customSelectOptions");
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-inline">${escapeHtml(t("noItemsInList"))}</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((opt) => {
        const isSel = opt.value === selectedValue;
        return `
          <button type="button" class="custom-select-item ${isSel ? "custom-select-item--selected" : ""}" data-select-val="${escapeHtml(opt.value)}" role="option" aria-selected="${isSel}">
            <span>${escapeHtml(opt.label)}</span>
            ${isSel ? `<span class="custom-select-item__check">✓</span>` : ""}
          </button>`;
      })
      .join("");
  };

  renderOptions();
  $("customSelectSearchInput").oninput = (e) => renderOptions(e.target.value);

  $("customSelectOverlay").hidden = false;
  pushNavState();
  if (searchable) {
    setTimeout(() => $("customSelectSearchInput").focus(), 100);
  }
}

function closeCustomSelect(fromPopState = false) {
  if ($("customSelectOverlay").hidden) return;
  $("customSelectOverlay").hidden = true;
  state.customSelectCallback = null;
  if (!fromPopState) popNavStateSilently();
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

  updateFilterSelectLabels();
  renderActiveViews();
  renderConnectionStatus();
}

/* ==================== NAVIGATION ==================== */
function showScreen(name, opts = {}) {
  const prev = state.currentScreen;
  state.currentScreen = name;
  const screens = ["home", "history", "reports", "settings"];
  screens.forEach((s) => {
    const el = $(`screen-${s}`);
    const active = s === name;
    el.hidden = !active;
    el.classList.toggle("screen--active", active);
  });

  if (!opts.skipPush && prev === "home" && name !== "home") {
    pushNavState();
  } else if (opts.fromBack && !opts.skipPush && prev !== "home" && name === "home") {
    popNavStateSilently();
  }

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
  const profile = getActiveProfile();
  const mode = state.firebase.mode;
  const pendingCount = state.pendingSync.length;

  const homeBadge = $("homeSyncBadge");
  const homeText = homeBadge.querySelector(".sync-badge__text");
  const dot = $("settingsConnDot");
  const label = $("settingsConnLabel");
  const hint = $("settingsConnHint");
  const syncBtn = $("syncNowBtn");

  homeBadge.classList.remove("sync-badge--online", "sync-badge--error");
  dot.classList.remove("connection-dot--online", "connection-dot--error");

  const dbLabelPrefix = profile ? `${profile.name} • ` : "";

  if (!profile || profile.mode === "offline") {
    homeText.textContent = `${dbLabelPrefix}${t("localMode")}`;
    label.textContent = t("localMode");
    hint.textContent = t("localModeHint");
    syncBtn.hidden = true;
    return;
  }

  if (mode === "online" && pendingCount === 0) {
    homeBadge.classList.add("sync-badge--online");
    dot.classList.add("connection-dot--online");
    homeText.textContent = `${dbLabelPrefix}${t("firebaseConnected")}`;
    label.textContent = t("firebaseConnected");
    hint.textContent = t("firebaseConnectedHint");
    syncBtn.hidden = true;
  } else if (pendingCount > 0) {
    homeBadge.classList.add("sync-badge--error");
    dot.classList.add("connection-dot--error");
    const pendingBadgeText = `${t("firebasePendingMode")} (${formatNumber(pendingCount)})`;
    homeText.textContent = `${dbLabelPrefix}${pendingBadgeText}`;
    label.textContent = pendingBadgeText;
    hint.textContent = t("firebasePendingHint");
    syncBtn.hidden = !navigator.onLine;
  } else if (mode === "error") {
    homeBadge.classList.add("sync-badge--error");
    dot.classList.add("connection-dot--error");
    homeText.textContent = `${dbLabelPrefix}${t("firebaseError")}`;
    label.textContent = t("firebaseError");
    hint.textContent = t("firebasePendingHint");
    syncBtn.hidden = !navigator.onLine;
  } else if (mode === "connecting") {
    homeText.textContent = `${dbLabelPrefix}${t("firebaseConnecting")}`;
    label.textContent = t("firebaseConnecting");
    hint.textContent = "";
    syncBtn.hidden = true;
  } else {
    homeText.textContent = `${dbLabelPrefix}${t("firebasePendingMode")}`;
    label.textContent = t("firebasePendingMode");
    hint.textContent = t("firebasePendingHint");
    syncBtn.hidden = true;
  }
}

/* ==================== EXPENSE / INCOME MODAL ==================== */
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

  setSelectedCategory(txToEdit ? txToEdit.categoryId : null);
  setSelectedPerson(txToEdit ? txToEdit.personId : null);
  updateDebtSectionVisibility();

  $("txModalOverlay").hidden = false;
  pushNavState();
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

function getSortedCategoryOptions() {
  const map = state.modal.type === "expense" ? state.data.expenseCategories : state.data.incomeSources;
  const locale = state.lang === "en" ? "en" : "ar";
  return Object.values(map)
    .sort((a, b) => displayItemName(a.name).localeCompare(displayItemName(b.name), locale))
    .map((item) => ({ value: item.id, label: displayItemName(item.name) }));
}

function setSelectedCategory(catId = null) {
  const map = state.modal.type === "expense" ? state.data.expenseCategories : state.data.incomeSources;
  const options = getSortedCategoryOptions();
  const chosenId = catId && map[catId] ? catId : (options[0]?.value || "");
  state.modal.selectedCategoryId = chosenId;
  const item = map[chosenId];
  $("txCategoryPickerText").textContent = item ? displayItemName(item.name) : t("choosePersonOption");
}

function getSortedPersonOptions() {
  const locale = state.lang === "en" ? "en" : "ar";
  return Object.values(state.data.people)
    .sort((a, b) => a.name.localeCompare(b.name, locale))
    .map((p) => ({ value: p.id, label: p.name }));
}

function setSelectedPerson(personId = null) {
  const chosen = personId && state.data.people[personId] ? personId : "";
  state.modal.selectedPersonId = chosen;
  $("txPersonPickerText").textContent = chosen
    ? state.data.people[chosen].name
    : t("choosePersonOption");
}

function isSelectedCategoryDebt() {
  const catId = state.modal.selectedCategoryId;
  const map = state.modal.type === "expense" ? state.data.expenseCategories : state.data.incomeSources;
  const item = map[catId];
  return Boolean(item && (item.isDebt || item.name === "دين" || catId === DEBT_EXPENSE_ID || catId === DEBT_INCOME_ID));
}

function updateDebtSectionVisibility() {
  const isDebt = isSelectedCategoryDebt();
  $("debtPersonSection").hidden = !isDebt;
  if (isDebt) updateDebtPreviewBanner();
  else $("debtPreviewBanner").hidden = true;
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
  const personId = state.modal.selectedPersonId;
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
        effectLine = enteredAmt > Math.abs(currentBal) ? t("debtPreviewExpPayAndExtra") : t("debtPreviewExpPayOnly");
      } else {
        effectLine = t("debtPreviewExpNew");
      }
    } else {
      if (currentBal > 0) {
        effectLine = enteredAmt > currentBal ? t("debtPreviewIncCollectAndExtra") : t("debtPreviewIncCollectOnly");
      } else {
        effectLine = t("debtPreviewIncNew");
      }
    }
  }

  banner.innerHTML = effectLine ? `${statusLine}<br/><span>${effectLine}</span>` : statusLine;
  banner.hidden = false;
}

function closeTransactionModal(fromPopState = false) {
  if ($("txModalOverlay").hidden) return;
  $("txModalOverlay").hidden = true;
  state.modal.editingId = null;
  if (!fromPopState) popNavStateSilently();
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
    setSelectedCategory(existing.id);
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

  setSelectedCategory(id);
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
    setSelectedPerson(existing.id);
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

  setSelectedPerson(id);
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

  const categoryId = state.modal.selectedCategoryId;
  const catMap = state.modal.type === "expense" ? state.data.expenseCategories : state.data.incomeSources;
  const category = catMap[categoryId];

  if (!category) {
    showToast(t("toastSelectCategory"), "error");
    return;
  }

  const isDebt = isSelectedCategoryDebt();
  let personId = null;
  let personName = null;

  if (isDebt) {
    personId = state.modal.selectedPersonId;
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

function handleDeleteTransactionById(idToDelete, onDone) {
  openConfirmDialog(t("confirmDeleteTitle"), t("confirmDeleteMsg"), async () => {
    delete state.data.transactions[idToDelete];
    recalculateAll();
    await removePath(`transactions/${idToDelete}`);
    onDone();
    renderActiveViews();
    showToast(t("toastDeleted"), "success");
  });
}

/* ==================== WITHDRAW / DEPOSIT MODAL ==================== */
function openTransferModal(txToEdit = null) {
  state.transferModal.editingId = txToEdit ? txToEdit.id : null;
  const direction = txToEdit ? txToEdit.direction : "withdraw";
  const radio = document.querySelector(`input[name="transferDirection"][value="${direction}"]`);
  if (radio) radio.checked = true;

  $("transferAmountInput").value = txToEdit ? txToEdit.amount : "";
  $("transferDateInput").value = txToEdit ? txToEdit.date : getTodayISO();
  $("transferDeleteBtn").hidden = !txToEdit;
  updateTransferHint();

  $("transferModalOverlay").hidden = false;
  pushNavState();
  if (!txToEdit) {
    setTimeout(() => $("transferAmountInput").focus(), 120);
  }
}

function updateTransferHint() {
  const dir = document.querySelector('input[name="transferDirection"]:checked')?.value || "withdraw";
  $("transferPreviewHint").textContent = dir === "withdraw"
    ? t("transferWithdrawHint")
    : t("transferDepositHint");
}

function closeTransferModal(fromPopState = false) {
  if ($("transferModalOverlay").hidden) return;
  $("transferModalOverlay").hidden = true;
  state.transferModal.editingId = null;
  if (!fromPopState) popNavStateSilently();
}

async function handleTransferSubmit(e) {
  e.preventDefault();
  const amount = roundMoney(Number($("transferAmountInput").value));
  if (!amount || amount <= 0) {
    showToast(t("toastInvalidAmount"), "error");
    $("transferAmountInput").focus();
    return;
  }

  const direction = document.querySelector('input[name="transferDirection"]:checked')?.value === "deposit"
    ? "deposit"
    : "withdraw";
  const date = $("transferDateInput").value || getTodayISO();
  const isEdit = Boolean(state.transferModal.editingId);
  const id = isEdit ? state.transferModal.editingId : generateId("tx");
  const existingCreatedAt = isEdit && state.data.transactions[id]
    ? state.data.transactions[id].createdAt
    : Date.now();

  const txObj = {
    id,
    type: "transfer",
    direction,
    method: "internal",
    amount,
    categoryId: "internal_transfer",
    categoryName: "تحويل داخلي",
    isDebt: false,
    personId: null,
    personName: null,
    date,
    createdAt: existingCreatedAt
  };

  state.data.transactions[id] = txObj;
  recalculateAll();
  await syncPath(`transactions/${id}`, txObj);

  closeTransferModal();
  renderActiveViews();
  showToast(isEdit ? t("toastUpdated") : t("toastSaved"), "success");
}

function formatTransferDescription(tx) {
  const amtStr = formatNumber(tx.amount);
  if (state.lang === "en") {
    return tx.direction === "withdraw"
      ? `Internal transfer of ${amtStr} LYD from Bank to Cash`
      : `Internal transfer of ${amtStr} LYD from Cash to Bank`;
  }
  return tx.direction === "withdraw"
    ? `تحويل أموال بقيمة ${amtStr} د.ل من المصرف إلى الكاش`
    : `تحويل أموال بقيمة ${amtStr} د.ل من الكاش إلى المصرف`;
}

/* ==================== HISTORY SCREEN ==================== */
function getMethodLabel(method) {
  if (method === "cash") return t("cash");
  if (method === "card") return t("card");
  if (method === "internal") return t("internalMethod");
  return t("transfer");
}

function getFilterTypeOptions() {
  return [
    { value: "all", label: t("allTypes") },
    { value: "expense", label: t("expense") },
    { value: "income", label: t("income") },
    { value: "transfer", label: t("withdrawDeposit") }
  ];
}

function getFilterMethodOptions() {
  return [
    { value: "all", label: t("allMethods") },
    { value: "cash", label: t("cash") },
    { value: "card", label: t("card") },
    { value: "transfer", label: t("transfer") }
  ];
}

function updateFilterSelectLabels() {
  const typeOpt = getFilterTypeOptions().find((o) => o.value === state.filters.type);
  const methOpt = getFilterMethodOptions().find((o) => o.value === state.filters.method);
  $("filterTypeLabel").textContent = typeOpt ? typeOpt.label : t("allTypes");
  $("filterMethodLabel").textContent = methOpt ? methOpt.label : t("allMethods");
}

function renderHistory() {
  updateFilterSelectLabels();

  const searchText = $("filterText").value.trim().toLowerCase();
  const searchAmount = $("filterAmount").value.trim();
  const filterType = state.filters.type;
  const filterMethod = state.filters.method;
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
      const transferDesc = tx.type === "transfer" ? formatTransferDescription(tx).toLowerCase() : "";
      const debtTag = state.computed.txDebtEffects[tx.id]
        ? t(state.computed.txDebtEffects[tx.id]).toLowerCase()
        : "";
      if (
        !catRaw.includes(searchText) &&
        !catDisp.includes(searchText) &&
        !person.includes(searchText) &&
        !transferDesc.includes(searchText) &&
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
    if (tx.type === "income") periodNet += tx.amount;
    else if (tx.type === "expense") periodNet -= tx.amount;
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
      if (tx.type === "transfer") {
        const transferSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>`;
        const desc = escapeHtml(formatTransferDescription(tx));
        return `
          <article class="tx-card">
            <div class="tx-card__left">
              <div class="tx-card__badge tx-card__badge--transfer">${transferSvg}</div>
              <div class="tx-card__info">
                <h4 class="tx-card__title">${desc}</h4>
                <div class="tx-card__meta">
                  <span>${escapeHtml(t("internalTransferLabel"))}</span>
                  <span>•</span>
                  <span dir="ltr">${escapeHtml(tx.date)}</span>
                </div>
              </div>
            </div>
            <div class="tx-card__right">
              <span class="tx-card__amount tx-card__amount--transfer" dir="ltr">${formatMoney(tx.amount)}</span>
              <button type="button" class="tx-edit-btn" data-edit-tx="${tx.id}" aria-label="${escapeHtml(t("editTransactionTitle"))}">✏️</button>
            </div>
          </article>`;
      }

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
        </article>`;
    })
    .join("");
}

function resetHistoryFilters() {
  $("filterText").value = "";
  $("filterAmount").value = "";
  state.filters.type = "all";
  state.filters.method = "all";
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
  $("reportTotalSavings").textContent = formatMoney(state.computed.totalSavings);
  $("reportCashBalance").textContent = formatMoney(state.computed.cashBalance);
  $("reportBankBalance").textContent = formatMoney(state.computed.bankBalance);

  const from = $("reportDateFrom").value;
  const to = $("reportDateTo").value;

  const periodTx = Object.values(state.data.transactions).filter((tx) => {
    if (tx.type === "transfer") return false;
    if (from && tx.date < from) return false;
    if (to && tx.date > to) return false;
    return true;
  });

  let expTotal = 0;
  let expCash = 0;
  let expTransfer = 0;
  let expCard = 0;
  const expByCategory = {};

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
    } else if (tx.type === "income") {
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

/* ==================== SETTINGS: INITIAL, DIRECT ADJUST, LISTS, DBs, LOCK ==================== */
function renderSettings() {
  // Initial balances card: visible ONLY until saved for the first time
  const isFirstSetupPending = !state.data.settings.initialBalancesSet;
  $("initialBalancesCard").hidden = !isFirstSetupPending;
  $("initialCashInput").value = state.data.settings.initialCash ?? 0;
  $("initialBankInput").value = state.data.settings.initialBank ?? 0;

  // Direct balance adjustment
  $("directCashInput").value = state.computed.cashBalance;
  $("directBankInput").value = state.computed.bankBalance;

  renderManageItemsList();
  renderDatabaseProfilesList();
  renderLockSettings();
  renderConnectionStatus();
}

async function handleSaveInitialBalances(e) {
  e.preventDefault();
  const initialCash = roundMoney(Number($("initialCashInput").value) || 0);
  const initialBank = roundMoney(Number($("initialBankInput").value) || 0);

  state.data.settings = {
    initialCash,
    initialBank,
    initialBalancesSet: true
  };
  recalculateAll();
  await syncPath("settings", state.data.settings);
  renderActiveViews();
  showToast(t("toastBalancesSaved"), "success");
}

async function handleDirectAdjustSubmit(e) {
  e.preventDefault();
  const targetCash = roundMoney(Number($("directCashInput").value) || 0);
  const targetBank = roundMoney(Number($("directBankInput").value) || 0);

  const cashNetFromTx = roundMoney(state.computed.cashBalance - (Number(state.data.settings.initialCash) || 0));
  const bankNetFromTx = roundMoney(state.computed.bankBalance - (Number(state.data.settings.initialBank) || 0));

  state.data.settings = {
    initialCash: roundMoney(targetCash - cashNetFromTx),
    initialBank: roundMoney(targetBank - bankNetFromTx),
    initialBalancesSet: true
  };

  recalculateAll();
  await syncPath("settings", state.data.settings);
  renderActiveViews();
  showToast(t("toastDirectAdjusted"), "success");
}

/* ----- Manage People / Categories / Sources ----- */
function renderManageItemsList() {
  const tab = state.manageTab;
  document.querySelectorAll(".segmented-tab").forEach((btn) => {
    btn.classList.toggle("segmented-tab--active", btn.dataset.manageTab === tab);
  });

  const map = state.data[tab] || {};
  const locale = state.lang === "en" ? "en" : "ar";
  const items = Object.values(map).sort((a, b) =>
    displayItemName(a.name).localeCompare(displayItemName(b.name), locale)
  );

  const container = $("manageItemsList");
  if (items.length === 0) {
    container.innerHTML = `<div class="empty-inline">${escapeHtml(t("noItemsInList"))}</div>`;
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const isCoreDebt = Boolean(item.isDebt || item.id === DEBT_EXPENSE_ID || item.id === DEBT_INCOME_ID);
      const label = escapeHtml(displayItemName(item.name));
      return `
        <div class="manage-item-row">
          <span class="manage-item-row__name">
            <span>${label}</span>
            ${isCoreDebt ? `<span class="tx-tag">${escapeHtml(t("protectedSystemItem"))}</span>` : ""}
          </span>
          <div class="manage-item-row__actions">
            ${isCoreDebt ? "" : `
              <button type="button" class="icon-mini-btn" data-rename-item="${escapeHtml(item.id)}" aria-label="${escapeHtml(t("renameItemTitle"))}">✏️</button>
              <button type="button" class="icon-mini-btn icon-mini-btn--danger" data-delete-item="${escapeHtml(item.id)}" aria-label="${escapeHtml(t("confirmDeleteItemTitle"))}">🗑️</button>
            `}
          </div>
        </div>`;
    })
    .join("");
}

function openRenameModal(tab, itemId) {
  const item = state.data[tab]?.[itemId];
  if (!item) return;
  state.renameTarget = { tab, id: itemId };
  $("renameItemInput").value = item.name;
  $("renameItemOverlay").hidden = false;
  pushNavState();
  setTimeout(() => $("renameItemInput").focus(), 100);
}

function closeRenameModal(fromPopState = false) {
  if ($("renameItemOverlay").hidden) return;
  $("renameItemOverlay").hidden = true;
  state.renameTarget = null;
  if (!fromPopState) popNavStateSilently();
}

async function handleSaveRename() {
  if (!state.renameTarget) return;
  const { tab, id } = state.renameTarget;
  const newName = $("renameItemInput").value.trim();
  if (!newName) {
    showToast(t("toastEnterName"), "error");
    return;
  }

  const item = state.data[tab]?.[id];
  if (!item) return;

  item.name = newName;

  for (const tx of Object.values(state.data.transactions)) {
    if (tab === "people" && tx.personId === id) {
      tx.personName = newName;
    } else if (tab === "expenseCategories" && tx.type === "expense" && tx.categoryId === id) {
      tx.categoryName = newName;
    } else if (tab === "incomeSources" && tx.type === "income" && tx.categoryId === id) {
      tx.categoryName = newName;
    }
  }

  recalculateAll();
  await syncFullDatabase();
  closeRenameModal();
  renderActiveViews();
  showToast(t("toastItemRenamed"), "success");
}

function handleDeleteManagedItem(tab, itemId) {
  const item = state.data[tab]?.[itemId];
  if (!item) return;

  const linkedTxs = Object.values(state.data.transactions).filter((tx) => {
    if (tab === "people") return tx.personId === itemId;
    if (tab === "expenseCategories") return tx.type === "expense" && tx.categoryId === itemId;
    if (tab === "incomeSources") return tx.type === "income" && tx.categoryId === itemId;
    return false;
  });

  if (linkedTxs.length > 0) {
    const msg = state.lang === "en"
      ? `Cannot delete "${displayItemName(item.name)}": ${linkedTxs.length} transaction(s) are linked to it.`
      : `لا يمكن حذف "${displayItemName(item.name)}": توجد ${formatNumber(linkedTxs.length)} عملية مالية مرتبطة به.`;
    showToast(msg, "error");
    return;
  }

  openConfirmDialog(t("confirmDeleteItemTitle"), t("confirmDeleteItemMsg"), async () => {
    delete state.data[tab][itemId];
    await removePath(`${tab}/${itemId}`);
    renderActiveViews();
    showToast(t("toastItemDeleted"), "success");
  });
}

/* ----- Multi-Database Management & Backup ----- */
function renderDatabaseProfilesList() {
  const listEl = $("databaseProfilesList");
  const activeId = state.registry.activeDbId;
  const canDelete = state.registry.profiles.length > 1;

  listEl.innerHTML = state.registry.profiles
    .map((p) => {
      const isActive = p.id === activeId;
      const modeTag = p.mode === "online" ? t("dbOnlineTag") : t("dbOfflineTag");
      const pendingCount = loadPendingQueue(p.id).length;
      const metaParts = [modeTag];
      if (p.mode === "online" && p.firebaseConfig?.projectId) {
        metaParts.push(p.firebaseConfig.projectId);
      }
      if (pendingCount > 0) {
        metaParts.push(`${t("firebasePendingMode")} (${formatNumber(pendingCount)})`);
      }

      return `
        <div class="db-profile-card ${isActive ? "db-profile-card--active" : ""}">
          <div class="db-profile-card__info">
            <div class="db-profile-card__name">
              <span>${escapeHtml(p.name)}</span>
              ${isActive ? `<span class="status-chip status-chip--active">${escapeHtml(t("dbActiveTag"))}</span>` : ""}
            </div>
            <div class="db-profile-card__meta">${escapeHtml(metaParts.join(" • "))}</div>
          </div>
          <div class="db-profile-card__actions">
            ${isActive ? "" : `<button type="button" class="mini-action-btn" data-switch-db="${escapeHtml(p.id)}">${escapeHtml(t("switchDbBtn"))}</button>`}
            ${canDelete ? `<button type="button" class="icon-mini-btn icon-mini-btn--danger" data-delete-db="${escapeHtml(p.id)}" aria-label="${escapeHtml(t("confirmDeleteDbTitle"))}">🗑️</button>` : ""}
          </div>
        </div>`;
    })
    .join("");
}

async function switchActiveDatabase(dbId) {
  if (dbId === state.registry.activeDbId) return;
  const target = state.registry.profiles.find((p) => p.id === dbId);
  if (!target) return;

  state.registry.activeDbId = dbId;
  saveRegistry();
  state.data = loadDbData(dbId);
  state.pendingSync = loadPendingQueue(dbId);
  recalculateAll();
  renderActiveViews();
  await initActiveDatabaseConnection();
  showToast(t("toastDbSwitched"), "success");
}

function deleteDatabaseProfile(dbId) {
  if (state.registry.profiles.length <= 1) {
    showToast(t("toastCannotDeleteLastDb"), "error");
    return;
  }

  openConfirmDialog(t("confirmDeleteDbTitle"), t("confirmDeleteDbMsg"), async () => {
    const wasActive = state.registry.activeDbId === dbId;
    state.registry.profiles = state.registry.profiles.filter((p) => p.id !== dbId);
    localStorage.removeItem(`${DB_DATA_PREFIX}${dbId}`);
    localStorage.removeItem(`${DB_PENDING_PREFIX}${dbId}`);

    if (wasActive) {
      state.registry.activeDbId = state.registry.profiles[0].id;
      saveRegistry();
      state.data = loadDbData(state.registry.activeDbId);
      state.pendingSync = loadPendingQueue(state.registry.activeDbId);
      recalculateAll();
      await initActiveDatabaseConnection();
    } else {
      saveRegistry();
    }

    renderActiveViews();
    showToast(t("toastDbDeleted"), "success");
  });
}

function openAddDbModal() {
  state.newDbTemp = { verifiedConfig: null, importedOfflineData: null, importedFileName: "" };
  document.querySelector('input[name="newDbMode"][value="online"]').checked = true;
  document.querySelector('input[name="offlineSourceType"][value="fresh"]').checked = true;
  $("newDbOnlinePane").hidden = false;
  $("newDbOfflinePane").hidden = true;
  $("offlineFilePickerWrap").hidden = true;
  $("fbTestStatusBox").hidden = true;
  $("onlineDbNameStep").hidden = true;

  ["fbPasteArea", "fbApiKeyInput", "fbAuthDomainInput", "fbDatabaseUrlInput", "fbProjectIdInput",
   "fbStorageBucketInput", "fbMessagingIdInput", "fbAppIdInput", "onlineDbNameInput", "offlineDbNameInput"].forEach((id) => {
    $(id).value = "";
  });
  $("offlinePickedFileName").textContent = "";

  $("addDbModalOverlay").hidden = false;
  pushNavState();
}

function closeAddDbModal(fromPopState = false) {
  if ($("addDbModalOverlay").hidden) return;
  $("addDbModalOverlay").hidden = true;
  if (!fromPopState) popNavStateSilently();
}

function parseFirebaseSnippet() {
  const raw = $("fbPasteArea").value.trim();
  if (!raw) return;

  const keys = ["apiKey", "authDomain", "databaseURL", "projectId", "storageBucket", "messagingSenderId", "appId"];
  const extracted = {};

  try {
    const parsed = JSON.parse(raw);
    keys.forEach((k) => {
      if (parsed[k]) extracted[k] = String(parsed[k]);
    });
  } catch {
    keys.forEach((k) => {
      const m = raw.match(new RegExp(`["']?${k}["']?\\s*:\\s*["']([^"']+)["']`));
      if (m && m[1]) extracted[k] = m[1].trim();
    });
  }

  if (Object.keys(extracted).length === 0) {
    showToast(t("toastSnippetFail"), "error");
    return;
  }

  if (extracted.apiKey) $("fbApiKeyInput").value = extracted.apiKey;
  if (extracted.authDomain) $("fbAuthDomainInput").value = extracted.authDomain;
  if (extracted.databaseURL) $("fbDatabaseUrlInput").value = extracted.databaseURL;
  if (extracted.projectId) $("fbProjectIdInput").value = extracted.projectId;
  if (extracted.storageBucket) $("fbStorageBucketInput").value = extracted.storageBucket;
  if (extracted.messagingSenderId) $("fbMessagingIdInput").value = extracted.messagingSenderId;
  if (extracted.appId) $("fbAppIdInput").value = extracted.appId;

  showToast(t("toastSnippetParsed"), "success");
}

function readFirebaseInputs() {
  return {
    apiKey: $("fbApiKeyInput").value.trim(),
    authDomain: $("fbAuthDomainInput").value.trim(),
    databaseURL: $("fbDatabaseUrlInput").value.trim(),
    projectId: $("fbProjectIdInput").value.trim(),
    storageBucket: $("fbStorageBucketInput").value.trim(),
    messagingSenderId: $("fbMessagingIdInput").value.trim(),
    appId: $("fbAppIdInput").value.trim()
  };
}

async function handleTestFirebaseConnection() {
  const cfg = readFirebaseInputs();
  if (!cfg.apiKey || !cfg.databaseURL || !cfg.projectId) {
    showToast(t("toastFbMissingFields"), "error");
    return;
  }

  const statusBox = $("fbTestStatusBox");
  statusBox.textContent = t("toastFbChecking");
  statusBox.hidden = false;
  $("onlineDbNameStep").hidden = true;
  state.newDbTemp.verifiedConfig = null;

  let tempApp = null;
  try {
    const sdk = await ensureFirebaseSdk();
    tempApp = sdk.initializeApp(cfg, `test_${Date.now()}`);
    const db = sdk.getDatabase(tempApp);
    await withTimeout(sdk.get(sdk.ref(db, "masroufati/settings")), 7500);

    state.newDbTemp.verifiedConfig = cfg;
    statusBox.textContent = t("toastFbSuccess");
    $("onlineDbNameStep").hidden = false;
    if (!$("onlineDbNameInput").value) {
      $("onlineDbNameInput").value = cfg.projectId;
    }
    $("onlineDbNameInput").focus();
  } catch (err) {
    console.warn("Firebase connection test error:", err);
    statusBox.textContent = t("toastFbFail");
  } finally {
    if (tempApp && state.firebase.sdk?.deleteApp) {
      try {
        await state.firebase.sdk.deleteApp(tempApp);
      } catch {
        // Ignore
      }
    }
  }
}

async function handleCreateOnlineDatabase() {
  if (!state.newDbTemp.verifiedConfig) return;
  const name = $("onlineDbNameInput").value.trim() || state.newDbTemp.verifiedConfig.projectId;
  const id = generateId("db");

  const profile = {
    id,
    name,
    mode: "online",
    firebaseConfig: { ...state.newDbTemp.verifiedConfig },
    createdAt: Date.now()
  };

  state.registry.profiles.push(profile);
  state.registry.activeDbId = id;
  saveRegistry();

  const freshData = createDefaultData();
  localStorage.setItem(`${DB_DATA_PREFIX}${id}`, JSON.stringify(freshData));
  localStorage.setItem(`${DB_PENDING_PREFIX}${id}`, JSON.stringify([]));

  state.data = freshData;
  state.pendingSync = [];
  recalculateAll();

  closeAddDbModal();
  renderActiveViews();
  await initActiveDatabaseConnection();
  showToast(t("toastDbCreated"), "success");
}

function handleOfflineJsonPicked(e) {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      const candidate = parsed && parsed.data ? parsed.data : parsed;
      if (!candidate || typeof candidate !== "object" || (!candidate.transactions && !candidate.settings && !candidate.expenseCategories)) {
        showToast(t("toastInvalidBackup"), "error");
        return;
      }
      state.newDbTemp.importedOfflineData = normalizeData(candidate);
      state.newDbTemp.importedFileName = file.name;
      $("offlinePickedFileName").textContent = file.name;
      if (!$("offlineDbNameInput").value.trim()) {
        $("offlineDbNameInput").value = file.name.replace(/\.json$/i, "");
      }
    } catch {
      showToast(t("toastInvalidBackup"), "error");
    }
  };
  reader.readAsText(file);
}

async function handleCreateOfflineDatabase() {
  const sourceType = document.querySelector('input[name="offlineSourceType"]:checked')?.value || "fresh";
  if (sourceType === "file" && !state.newDbTemp.importedOfflineData) {
    showToast(t("toastInvalidBackup"), "error");
    return;
  }

  const name = $("offlineDbNameInput").value.trim();
  if (!name) {
    showToast(t("toastEnterName"), "error");
    return;
  }

  const id = generateId("db");
  const dbData = sourceType === "file" ? state.newDbTemp.importedOfflineData : createDefaultData();
  const profile = { id, name, mode: "offline", firebaseConfig: null, createdAt: Date.now() };

  state.registry.profiles.push(profile);
  state.registry.activeDbId = id;
  saveRegistry();

  localStorage.setItem(`${DB_DATA_PREFIX}${id}`, JSON.stringify(dbData));
  localStorage.setItem(`${DB_PENDING_PREFIX}${id}`, JSON.stringify([]));

  state.data = dbData;
  state.pendingSync = [];
  recalculateAll();

  closeAddDbModal();
  renderActiveViews();
  await initActiveDatabaseConnection();
  showToast(t("toastDbCreated"), "success");
}

function handleExportBackup() {
  const profile = getActiveProfile();
  const payload = {
    app: "Masrufati",
    version: 2,
    databaseName: profile?.name || "Masrufati",
    exportedAt: new Date().toISOString(),
    data: state.data,
    preferences: { theme: state.theme, lang: state.lang }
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
      if (!candidateData || typeof candidateData !== "object" || (!candidateData.transactions && !candidateData.settings && !candidateData.expenseCategories)) {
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
    } catch {
      showToast(t("toastInvalidBackup"), "error");
    }
  };
  reader.readAsText(file);
}

/* ==================== APP LOCK & BIOMETRICS ==================== */
async function hashPin(pin) {
  if (window.crypto?.subtle) {
    try {
      const buf = new TextEncoder().encode(`masroufati_salt_${pin}`);
      const digest = await window.crypto.subtle.digest("SHA-256", buf);
      return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      // Fallback
    }
  }
  let hash = 2166136261;
  const s = `masroufati_salt_${pin}`;
  for (let i = 0; i < s.length; i++) {
    hash ^= s.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `f_${(hash >>> 0).toString(16)}`;
}

function loadLockSettings() {
  try {
    const raw = localStorage.getItem(LOCK_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        state.lock = {
          enabled: Boolean(parsed.enabled && parsed.pinHash),
          pinHash: parsed.pinHash || null,
          pinLength: Number(parsed.pinLength) || 4,
          biometricEnabled: Boolean(parsed.biometricEnabled),
          credentialId: parsed.credentialId || null,
          immediateLock: Boolean(parsed.immediateLock)
        };
      }
    }
  } catch {
    // Ignore
  }
}

function saveLockSettings() {
  localStorage.setItem(LOCK_STORAGE_KEY, JSON.stringify(state.lock));
}

async function detectBiometricSupport() {
  try {
    if (
      window.isSecureContext &&
      window.PublicKeyCredential &&
      typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === "function"
    ) {
      state.biometricSupported = await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    } else {
      state.biometricSupported = false;
    }
  } catch {
    state.biometricSupported = false;
  }
}

async function registerBiometricCredential() {
  if (!state.biometricSupported) return null;
  try {
    const challenge = new Uint8Array(32);
    window.crypto.getRandomValues(challenge);
    const userId = new Uint8Array(16);
    window.crypto.getRandomValues(userId);

    const cred = await navigator.credentials.create({
      publicKey: {
        challenge,
        rp: { name: "Masrufati" },
        user: { id: userId, name: "masroufati-user", displayName: "Masrufati User" },
        pubKeyCredParams: [
          { type: "public-key", alg: -7 },
          { type: "public-key", alg: -257 }
        ],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "required"
        },
        timeout: 20000
      }
    });

    if (cred && cred.rawId) {
      return btoa(String.fromCharCode(...new Uint8Array(cred.rawId)));
    }
  } catch (err) {
    console.warn("Biometric registration skipped/failed:", err);
  }
  return null;
}

async function triggerBiometricUnlock() {
  if (!state.biometricSupported || !state.lock.biometricEnabled || !state.lock.credentialId) return;
  try {
    const rawBytes = Uint8Array.from(atob(state.lock.credentialId), (c) => c.charCodeAt(0));
    const challenge = new Uint8Array(32);
    window.crypto.getRandomValues(challenge);

    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge,
        allowCredentials: [{ id: rawBytes, type: "public-key" }],
        userVerification: "required",
        timeout: 20000
      }
    });

    if (assertion) {
      unlockApp();
    }
  } catch {
    showToast(t("toastBiometricFailed"), "error");
  }
}

function renderLockSettings() {
  const on = state.lock.enabled;
  $("appLockBadge").textContent = on ? t("lockChipOn") : t("lockChipOff");
  $("appLockBadge").classList.toggle("status-chip--active", on);
  $("appLockStatusText").textContent = on ? t("lockEnabledStatus") : t("lockDisabledStatus");
  $("setupPinBtn").textContent = on ? t("changePinBtn") : t("enablePinBtn");
  $("disablePinBtn").hidden = !on;
  $("lockExtraOptions").hidden = !on;

  $("biometricSettingRow").hidden = !(on && state.biometricSupported);
  $("biometricToggleInput").checked = state.lock.biometricEnabled;
  $("immediateLockInput").checked = state.lock.immediateLock;
}

function openPinSetupModal() {
  $("pinSetupInput").value = "";
  $("pinSetupConfirmInput").value = "";
  const showBioAsk = !state.lock.enabled && state.biometricSupported;
  $("pinSetupBiometricAsk").hidden = !showBioAsk;
  $("pinSetupBiometricCheck").checked = false;

  $("pinSetupOverlay").hidden = false;
  pushNavState();
  setTimeout(() => $("pinSetupInput").focus(), 100);
}

function closePinSetupModal(fromPopState = false) {
  if ($("pinSetupOverlay").hidden) return;
  $("pinSetupOverlay").hidden = true;
  if (!fromPopState) popNavStateSilently();
}

async function handlePinSetupSubmit(e) {
  e.preventDefault();
  const pin = $("pinSetupInput").value.trim();
  const confirmPin = $("pinSetupConfirmInput").value.trim();

  if (!/^\d{4,8}$/.test(pin)) {
    showToast(t("toastPinInvalid"), "error");
    return;
  }
  if (pin !== confirmPin) {
    showToast(t("toastPinMismatch"), "error");
    return;
  }

  const pinHash = await hashPin(pin);
  let bioEnabled = state.lock.biometricEnabled;
  let credId = state.lock.credentialId;

  if (!$("pinSetupBiometricAsk").hidden && $("pinSetupBiometricCheck").checked) {
    const newCred = await registerBiometricCredential();
    if (newCred) {
      bioEnabled = true;
      credId = newCred;
    } else {
      bioEnabled = false;
      showToast(t("toastBiometricFailed"));
    }
  }

  state.lock = {
    ...state.lock,
    enabled: true,
    pinHash,
    pinLength: pin.length,
    biometricEnabled: bioEnabled,
    credentialId: credId
  };
  saveLockSettings();
  closePinSetupModal();
  renderLockSettings();
  showToast(t("toastPinEnabled"), "success");
}

function lockApp() {
  if (!state.lock.enabled || !state.lock.pinHash) return;
  state.isLocked = true;
  state.lockEntryPin = "";
  $("lockErrorMsg").hidden = true;
  renderLockDots();

  const showBio = state.biometricSupported && state.lock.biometricEnabled && Boolean(state.lock.credentialId);
  $("lockBioBtn").hidden = !showBio;
  $("lockEmptyKey").hidden = showBio;

  $("lockScreenOverlay").hidden = false;
}

function unlockApp() {
  state.isLocked = false;
  state.lockEntryPin = "";
  state.lastBackgroundAt = null;
  if (state.bgLockTimer) {
    clearTimeout(state.bgLockTimer);
    state.bgLockTimer = null;
  }
  $("lockScreenOverlay").hidden = true;
}

function renderLockDots() {
  const targetLen = Math.max(state.lock.pinLength || 4, state.lockEntryPin.length);
  const maxDots = Math.min(8, Math.max(4, targetLen));
  const html = [];
  for (let i = 0; i < maxDots; i++) {
    html.push(`<span class="lock-dot ${i < state.lockEntryPin.length ? "lock-dot--filled" : ""}"></span>`);
  }
  $("lockDots").innerHTML = html.join("");
}

async function verifyLockEntry() {
  if (!state.lockEntryPin) return;
  const enteredHash = await hashPin(state.lockEntryPin);
  if (enteredHash === state.lock.pinHash) {
    unlockApp();
  } else {
    state.lockEntryPin = "";
    renderLockDots();
    $("lockErrorMsg").textContent = t("toastPinWrong");
    $("lockErrorMsg").hidden = false;
  }
}

function onAppBackground() {
  if (!state.lock.enabled || state.isLocked) return;
  state.lastBackgroundAt = Date.now();
  if (state.bgLockTimer) clearTimeout(state.bgLockTimer);

  if (state.lock.immediateLock) {
    lockApp();
  } else {
    state.bgLockTimer = setTimeout(() => {
      if (state.lock.enabled && !state.isLocked) {
        lockApp();
      }
    }, 60000);
  }
}

function onAppForeground() {
  if (state.bgLockTimer) {
    clearTimeout(state.bgLockTimer);
    state.bgLockTimer = null;
  }
  if (!state.lock.enabled || state.isLocked) return;

  if (state.lastBackgroundAt !== null) {
    const elapsed = Date.now() - state.lastBackgroundAt;
    if (state.lock.immediateLock || elapsed >= 60000) {
      lockApp();
    }
  }
  state.lastBackgroundAt = null;
}

/* ==================== CONFIRM DIALOG ==================== */
function openConfirmDialog(title, message, onConfirm) {
  $("confirmTitle").textContent = title;
  $("confirmMessage").textContent = message;
  state.confirmCallback = onConfirm;
  $("confirmOverlay").hidden = false;
  pushNavState();
}

function closeConfirmDialog(fromPopState = false) {
  if ($("confirmOverlay").hidden) return;
  $("confirmOverlay").hidden = true;
  state.confirmCallback = null;
  if (!fromPopState) popNavStateSilently();
}

/* ==================== SERVICE WORKER REGISTRATION ==================== */
function registerServiceWorker() {
  if (
    "serviceWorker" in navigator &&
    (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
  ) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Ignore if offline or unsupported
    });
  }
}

/* ==================== EVENT BINDING & BOOTSTRAP ==================== */
function bindEvents() {
  // Home
  $("savingsCardBtn").addEventListener("click", () => {
    state.isSavingsVisible = !state.isSavingsVisible;
    renderHome();
  });
  $("openSettingsBtn").addEventListener("click", () => showScreen("settings"));
  $("btnExpense").addEventListener("click", () => openTransactionModal("expense"));
  $("btnIncome").addEventListener("click", () => openTransactionModal("income"));
  $("btnHistory").addEventListener("click", () => showScreen("history"));
  $("btnReports").addEventListener("click", () => showScreen("reports"));
  $("btnTransfer").addEventListener("click", () => openTransferModal());

  // Back buttons
  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => showScreen(btn.dataset.back, { fromBack: true }));
  });

  // Custom Select Sheet
  $("customSelectCloseBtn").addEventListener("click", () => closeCustomSelect());
  $("customSelectOverlay").addEventListener("click", (e) => {
    if (e.target === $("customSelectOverlay")) closeCustomSelect();
  });
  $("customSelectOptions").addEventListener("click", (e) => {
    const itemBtn = e.target.closest("[data-select-val]");
    if (!itemBtn) return;
    const val = itemBtn.dataset.selectVal;
    const cb = state.customSelectCallback;
    closeCustomSelect();
    if (typeof cb === "function") cb(val);
  });

  // Transaction Modal
  $("txModalCloseX").addEventListener("click", () => closeTransactionModal());
  $("txCancelBtn").addEventListener("click", () => closeTransactionModal());
  $("txModalOverlay").addEventListener("click", (e) => {
    if (e.target === $("txModalOverlay")) closeTransactionModal();
  });

  document.querySelectorAll('input[name="txTypeEdit"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      const newType = e.target.value;
      const currentMethod = document.querySelector('input[name="txMethod"]:checked')?.value;
      configureModalForType(newType, currentMethod);
      setSelectedCategory();
      updateDebtSectionVisibility();
    });
  });

  $("txCategoryPickerBtn").addEventListener("click", () => {
    const options = getSortedCategoryOptions();
    openCustomSelect({
      title: state.modal.type === "expense" ? t("expenseCategory") : t("incomeSource"),
      options,
      selectedValue: state.modal.selectedCategoryId,
      searchable: options.length > 6,
      onSelect: (val) => {
        setSelectedCategory(val);
        updateDebtSectionVisibility();
      }
    });
  });

  $("txPersonPickerBtn").addEventListener("click", () => {
    const options = getSortedPersonOptions();
    openCustomSelect({
      title: t("selectPersonLabel"),
      options,
      selectedValue: state.modal.selectedPersonId,
      searchable: options.length > 5,
      onSelect: (val) => {
        setSelectedPerson(val);
        updateDebtPreviewBanner();
      }
    });
  });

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
  $("txDeleteBtn").addEventListener("click", () => {
    if (state.modal.editingId) {
      handleDeleteTransactionById(state.modal.editingId, () => closeTransactionModal());
    }
  });

  // Transfer Modal (Withdraw / Deposit)
  $("transferModalCloseX").addEventListener("click", () => closeTransferModal());
  $("transferCancelBtn").addEventListener("click", () => closeTransferModal());
  $("transferModalOverlay").addEventListener("click", (e) => {
    if (e.target === $("transferModalOverlay")) closeTransferModal();
  });
  document.querySelectorAll('input[name="transferDirection"]').forEach((r) => {
    r.addEventListener("change", updateTransferHint);
  });
  $("transferForm").addEventListener("submit", handleTransferSubmit);
  $("transferDeleteBtn").addEventListener("click", () => {
    if (state.transferModal.editingId) {
      handleDeleteTransactionById(state.transferModal.editingId, () => closeTransferModal());
    }
  });

  // History Filters & Edit
  $("filterTypeBtn").addEventListener("click", () => {
    openCustomSelect({
      title: t("transactionType"),
      options: getFilterTypeOptions(),
      selectedValue: state.filters.type,
      onSelect: (val) => {
        state.filters.type = val;
        renderHistory();
      }
    });
  });

  $("filterMethodBtn").addEventListener("click", () => {
    openCustomSelect({
      title: t("paymentMethod"),
      options: getFilterMethodOptions(),
      selectedValue: state.filters.method,
      onSelect: (val) => {
        state.filters.method = val;
        renderHistory();
      }
    });
  });

  ["filterText", "filterAmount"].forEach((id) => $(id).addEventListener("input", renderHistory));
  ["filterDateFrom", "filterDateTo"].forEach((id) => $(id).addEventListener("change", renderHistory));
  $("resetFiltersBtn").addEventListener("click", resetHistoryFilters);

  $("historyList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-edit-tx]");
    if (!btn) return;
    const tx = state.data.transactions[btn.dataset.editTx];
    if (!tx) return;
    if (tx.type === "transfer") openTransferModal(tx);
    else openTransactionModal(tx.type, tx);
  });

  // Reports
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

  // Settings: Initial Balances & Direct Adjust
  $("initialBalancesForm").addEventListener("submit", handleSaveInitialBalances);
  $("directAdjustForm").addEventListener("submit", handleDirectAdjustSubmit);

  // Settings: Manage People / Categories / Sources
  document.querySelectorAll(".segmented-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.manageTab = btn.dataset.manageTab;
      renderManageItemsList();
    });
  });

  $("manageItemsList").addEventListener("click", (e) => {
    const renameBtn = e.target.closest("[data-rename-item]");
    if (renameBtn) {
      openRenameModal(state.manageTab, renameBtn.dataset.renameItem);
      return;
    }
    const delBtn = e.target.closest("[data-delete-item]");
    if (delBtn) {
      handleDeleteManagedItem(state.manageTab, delBtn.dataset.deleteItem);
    }
  });

  $("renameItemCancelBtn").addEventListener("click", () => closeRenameModal());
  $("renameItemOverlay").addEventListener("click", (e) => {
    if (e.target === $("renameItemOverlay")) closeRenameModal();
  });
  $("renameItemSaveBtn").addEventListener("click", handleSaveRename);
  $("renameItemInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSaveRename();
    }
  });

  // Settings: Databases & Sync
  $("syncNowBtn").addEventListener("click", () => flushPendingSync(false));
  $("openAddDbBtn").addEventListener("click", openAddDbModal);
  $("addDbCloseBtn").addEventListener("click", () => closeAddDbModal());
  $("addDbModalOverlay").addEventListener("click", (e) => {
    if (e.target === $("addDbModalOverlay")) closeAddDbModal();
  });

  document.querySelectorAll('input[name="newDbMode"]').forEach((r) => {
    r.addEventListener("change", (e) => {
      const online = e.target.value === "online";
      $("newDbOnlinePane").hidden = !online;
      $("newDbOfflinePane").hidden = online;
    });
  });

  document.querySelectorAll('input[name="offlineSourceType"]').forEach((r) => {
    r.addEventListener("change", (e) => {
      $("offlineFilePickerWrap").hidden = e.target.value !== "file";
    });
  });

  $("parseFbSnippetBtn").addEventListener("click", parseFirebaseSnippet);
  $("testFbConnBtn").addEventListener("click", handleTestFirebaseConnection);
  $("createOnlineDbBtn").addEventListener("click", handleCreateOnlineDatabase);
  $("offlinePickJsonBtn").addEventListener("click", () => $("offlineJsonFileInput").click());
  $("offlineJsonFileInput").addEventListener("change", handleOfflineJsonPicked);
  $("createOfflineDbBtn").addEventListener("click", handleCreateOfflineDatabase);

  $("databaseProfilesList").addEventListener("click", (e) => {
    const swBtn = e.target.closest("[data-switch-db]");
    if (swBtn) {
      switchActiveDatabase(swBtn.dataset.switchDb);
      return;
    }
    const delBtn = e.target.closest("[data-delete-db]");
    if (delBtn) {
      deleteDatabaseProfile(delBtn.dataset.deleteDb);
    }
  });

  // Settings: Backup, Themes, Language
  $("exportBackupBtn").addEventListener("click", handleExportBackup);
  $("importBackupTriggerBtn").addEventListener("click", () => $("importBackupInput").click());
  $("importBackupInput").addEventListener("change", handleImportFileSelected);

  document.querySelectorAll(".theme-swatch").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice));
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.langChoice));
  });

  // App Lock & Biometrics
  $("setupPinBtn").addEventListener("click", openPinSetupModal);
  $("pinSetupCancelBtn").addEventListener("click", () => closePinSetupModal());
  $("pinSetupOverlay").addEventListener("click", (e) => {
    if (e.target === $("pinSetupOverlay")) closePinSetupModal();
  });
  $("pinSetupForm").addEventListener("submit", handlePinSetupSubmit);

  $("disablePinBtn").addEventListener("click", () => {
    openConfirmDialog(t("confirmDisablePinTitle"), t("confirmDisablePinMsg"), () => {
      state.lock = {
        enabled: false,
        pinHash: null,
        pinLength: 4,
        biometricEnabled: false,
        credentialId: null,
        immediateLock: false
      };
      saveLockSettings();
      renderLockSettings();
      showToast(t("toastPinDisabled"), "success");
    });
  });

  $("biometricToggleInput").addEventListener("change", async (e) => {
    if (e.target.checked) {
      const cred = await registerBiometricCredential();
      if (cred) {
        state.lock.biometricEnabled = true;
        state.lock.credentialId = cred;
      } else {
        e.target.checked = false;
        state.lock.biometricEnabled = false;
        showToast(t("toastBiometricFailed"), "error");
      }
    } else {
      state.lock.biometricEnabled = false;
    }
    saveLockSettings();
  });

  $("immediateLockInput").addEventListener("change", (e) => {
    state.lock.immediateLock = Boolean(e.target.checked);
    saveLockSettings();
  });

  // Lock Screen Keypad
  document.querySelectorAll("[data-pin-digit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.lockEntryPin.length >= 8) return;
      state.lockEntryPin += btn.dataset.pinDigit;
      $("lockErrorMsg").hidden = true;
      renderLockDots();
      if (state.lockEntryPin.length === state.lock.pinLength) {
        verifyLockEntry();
      }
    });
  });

  $("lockBackspaceBtn").addEventListener("click", () => {
    state.lockEntryPin = state.lockEntryPin.slice(0, -1);
    $("lockErrorMsg").hidden = true;
    renderLockDots();
  });

  $("lockSubmitBtn").addEventListener("click", verifyLockEntry);
  $("lockBioBtn").addEventListener("click", triggerBiometricUnlock);

  // Confirm Dialog
  $("confirmNoBtn").addEventListener("click", () => closeConfirmDialog());
  $("confirmOverlay").addEventListener("click", (e) => {
    if (e.target === $("confirmOverlay")) closeConfirmDialog();
  });
  $("confirmYesBtn").addEventListener("click", async () => {
    const cb = state.confirmCallback;
    closeConfirmDialog();
    if (typeof cb === "function") await cb();
  });

  // Browser Online/Offline Events
  window.addEventListener("online", () => {
    const profile = getActiveProfile();
    if (profile?.mode === "online") {
      if (state.firebase.db) flushPendingSync(false);
      else initActiveDatabaseConnection();
    }
    updateFirebaseStatusMode();
  });

  window.addEventListener("offline", () => {
    state.firebase.isConnected = false;
    updateFirebaseStatusMode();
  });
}

async function bootstrap() {
  state.registry = loadRegistry();
  state.data = loadDbData(state.registry.activeDbId);
  state.pendingSync = loadPendingQueue(state.registry.activeDbId);
  loadLockSettings();
  await detectBiometricSupport();

  recalculateAll();
  bindEvents();
  setupBackAndLifecycleHandlers();
  applyTheme(state.theme);
  applyLanguage(state.lang);
  applyReportPreset("this_month");
  showScreen("home", { skipPush: true });

  if (state.lock.enabled && state.lock.pinHash) {
    lockApp();
  }

  registerServiceWorker();
  initActiveDatabaseConnection();
}

bootstrap();
