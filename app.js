/* ==========================================================================
   noc:pilot — Quiet Enterprise Luxury Interactive Engine (Zero Dependencies)
   - Full EN / AR Bilingual Switcher (dir="ltr" | "rtl")
   - Sanitized Local Preview (https://nocpilot.internal, neutral 192.168.10.* IPs)
   - Interactive 24-Port + 4 SFP+ Light Switch Faceplate & Tooltip
   - Compliance Gauge + PDF Export Simulation + Private Network Binding Selector
   - 4-Question FAQ Accordion + Validated Trial / 5-Min Demo Request Generator
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Translations Dictionary (EN & AR — Sanitized, Calm & Executive)
     ------------------------------------------------------------------------ */
  var I18N = {
    en: {
      "nav.version": "v5.9 On-Premise",
      "nav.preview": "Live Preview",
      "nav.features": "Features",
      "nav.pricing": "Comparison & Pricing",
      "nav.faq": "FAQ",
      "nav.demo": "5-Min Demo",
      "nav.trial": "Get Trial License",

      "hero.trust": "Runs locally on Windows Server or VM in minutes \u2022 100% Offline & Zero Cloud",
      "hero.title": "On-Premise Switch Operations. Built for Clarity.",
      "hero.subtitle":
        "Monitor 10\u2013200 multi-vendor switches with live hardware faceplates, stack health, encrypted credentials, and automated compliance reports \u2014 strictly inside your private network.",
      "hero.ctaPrimary": "Get Trial License",
      "hero.ctaDemo": "Book 5-Min Live Demo",

      "stage.chromeStatus": "Local \u2022 48 Switches Online",
      "stage.tabSwitches": "Switches",
      "stage.tabCompliance": "Compliance",
      "stage.tabSettings": "Settings",
      "stage.sidebarNic": "Private Management NIC",
      "stage.sidebarZeroCloud": "Zero Outbound Cloud Calls",
      "stage.faceplateHint":
        "Hover or click any port to inspect VLAN, PoE draw, link speed, and connected device.",
      "stage.badgeEnc": "Encrypted Credentials",
      "stage.colHost": "Switch",
      "stage.colVendor": "Vendor & Model",
      "stage.colIp": "Mgmt IP",
      "stage.colStack": "Ports Up",
      "stage.colStatus": "Status",

      "stage.compTitle": "Automated Switch Compliance Audit",
      "stage.compSub":
        "Continuous verification of encrypted access, unsaved running-configs, hardware health, and err-disabled ports.",
      "stage.exportPdf": "Export PDF Report",
      "stage.auditReady": "Audit Ready",
      "stage.chk1": "Encrypted SNMP & SSH Credentials",
      "stage.chk2": "Unsaved Running-Config Drift",
      "stage.chk3": "Dual PSU, Fans & Thermal (< 55\u00b0C)",
      "stage.chk4": "Err-Disabled Port Watch",
      "stage.chk5": "Reachability & Polling SLA",

      "stage.setTitle": "Local Network Binding & Credential Vault",
      "stage.setSub":
        "Manage encrypted credential profiles and pin the web console strictly to your private management NIC.",
      "stage.vaultTitle": "Encrypted Credential Profiles",
      "stage.bindTitle": "Local Network Interface",
      "stage.bindLabel": "Choose local Windows network interface:",
      "stage.bindBtn": "Save & Apply Binding",

      "vendors.label": "NATIVE MULTI-VENDOR SUPPORT OUT OF THE BOX",

      "feat.kicker": "BUILT FOR SWITCH OPERATIONS",
      "feat.title": "Everything your NOC needs \u2014 zero bloat.",
      "feat.desc":
        "Designed specifically for campus switching teams running 10 to 200+ switches locally on Windows Server or VM.",
      "feat.c1Title": "Multi-Vendor & Stacking",
      "feat.c1Desc":
        "Inspect each stack member\u2019s CPU, temperature, dual PSU health, and live PoE power budget in one unified dashboard.",
      "feat.c2Title": "Encrypted Credential Profiles",
      "feat.c2Desc":
        "Store SNMP and SSH credentials locally with AES-256 encryption and apply updates across dozens of switches in one click.",
      "feat.c3Title": "1-Click Security & Compliance PDF",
      "feat.c3Desc":
        "Automatically catch unsaved running-configs, err-disabled ports, and export audit-ready compliance PDFs anytime.",
      "feat.pdfRow": "Fleet Audit Report",
      "feat.c4Title": "Easy Local Network Binding",
      "feat.c4Desc":
        "Pin the web console to your private management NIC directly from Settings \u2014 zero IIS or complex web server tuning.",
      "feat.bindRow1": "Listen Interface",
      "feat.bindVal1": "Private Management NIC",
      "feat.bindRow2": "Network Scope",
      "feat.bindVal2": "Private & Domain Only",
      "feat.bindRow3": "Storage Engine",

      "cmp.kicker": "COMPARISON & SIZING",
      "cmp.title": "Simpler than legacy NMS. Transparent sizing by switch count.",
      "cmp.desc":
        "Go live on a single Windows Server or VM in minutes \u2014 without database licensing, cloud subscriptions, or per-port fees.",
      "cmp.colCriteria": "Criteria",
      "cmp.badgeRec": "On-Premise",
      "cmp.colLegacy": "Legacy NMS & DIY Tools",
      "cmp.r1Name": "Setup & Time to Value",
      "cmp.r1Brand": "Runs locally on Windows Server or VM in minutes.",
      "cmp.r1Legacy": "Days or weeks tuning MIBs, databases, and complex templates.",
      "cmp.r2Name": "Faceplates & Stacking",
      "cmp.r2Brand": "Live 24/48-port switch faceplates, stack units & PoE budgets included.",
      "cmp.r2Legacy": "Raw interface tables or costly add-on modules.",
      "cmp.r3Name": "Compliance & Config Drift",
      "cmp.r3Brand": "Built-in Unsaved Config & Err-Disabled checks with 1-click PDF export.",
      "cmp.r3Legacy": "Requires external backup tools or higher enterprise tiers.",
      "cmp.r4Name": "Privacy & Licensing",
      "cmp.r4Brand": "100% offline, local SQLite database, and Hardware-ID license key.",
      "cmp.r4Legacy": "Heavy SQL Server licensing or mandatory cloud check-ins.",

      "price.popular": "Most Popular",
      "price.t1Name": "Starter NOC",
      "price.t1Cap": "Up to 25 Switches",
      "price.t1Desc": "Ideal for single-site campuses, clinics, hotels, and branch offices.",
      "price.t1Btn": "Request Starter Trial",
      "price.t2Name": "Growth NOC",
      "price.t2Cap": "Up to 100 Switches",
      "price.t2Desc": "Built for multi-building hospitals, universities, and mid-size enterprise NOCs.",
      "price.t2Btn": "Request Growth Trial",
      "price.t3Name": "Enterprise Campus",
      "price.t3Cap": "Up to 200+ Switches",
      "price.t3Desc": "Designed for high-security, air-gapped government and industrial networks.",
      "price.t3Btn": "Request Enterprise Trial",
      "price.fAll": "All 6 native switch vendors & live faceplates",
      "price.fVault": "Encrypted local SNMP & SSH profiles",
      "price.fOffline": "100% offline Hardware-ID license",
      "price.fStack": "Full stack-member health & PoE budgets",
      "price.fPdf": "Automated compliance & inventory PDF reports",
      "price.fPriority": "Priority engineering onboarding call",
      "price.fScale": "High-scale polling tuned for 200+ switches",
      "price.fAirgap": "Strict air-gapped licensing & offline updates",
      "price.fDirect": "Direct engineering support channel",
      "price.actTitle": "Simple 3-Step Offline Activation \u2014 Zero Internet Needed on Your Server",
      "price.act1Title": "Install Locally",
      "price.act1Desc": "Launch on your Windows Server or VM in minutes and open the local web console in your browser.",
      "price.act2Title": "Copy Hardware ID",
      "price.act2Desc": "Copy your server\u2019s unique Hardware ID directly from the local Settings page.",
      "price.act3Title": "Paste Signed Key",
      "price.act3Desc": "Apply your offline signed license key \u2014 verified locally with zero cloud calls.",

      "faq.kicker": "FREQUENTLY ASKED QUESTIONS",
      "faq.title": "Quick technical answers",
      "faq.desc": "Clear details on offline security, lightweight requirements, and multi-vendor switch support.",
      "faq.q1": "Does noc:pilot require internet access or send data to the cloud?",
      "faq.a1":
        "Never. It runs 100% locally on your Windows Server or VM with an embedded SQLite database and offline Hardware-ID licensing \u2014 built for private and air-gapped networks.",
      "faq.q2": "What server resources and network access are needed?",
      "faq.a2":
        "Any Windows Server 2019/2022 or Windows 10/11 VM with 2 vCPU and 4 GB RAM smoothly handles 10\u2013200 switches. The web console runs strictly over your private management network with no external exposure.",
      "faq.q3": "Can it monitor mixed-vendor switches and stacked chassis together?",
      "faq.a3":
        "Yes. Cisco, Aruba, Huawei, FortiSwitch, MikroTik, and Ubiquiti switches work side-by-side in one inventory with live port faceplates, stack unit health, and PoE monitoring.",
      "faq.q4": "Are credentials encrypted and preserved during upgrades?",
      "faq.a4":
        "Yes. All SNMP and SSH credentials are stored locally with AES-256 encryption, and safe in-place upgrades automatically preserve your database, license, and network settings.",

      "form.title": "Request Trial License or 5-Min Demo",
      "form.titleDemo": "Book Your 5-Min Live Demo",
      "form.titleTrial": "Request Offline Trial License",
      "form.sub":
        "Generate a ready-to-send request locally in your browser \u2014 copy it, send by email, or message on LinkedIn.",
      "form.name": "Full Name",
      "form.namePh": "e.g. Tariq Al-Mansoor",
      "form.email": "Work Email",
      "form.emailPh": "name@company.com",
      "form.company": "Company / Organization",
      "form.companyPh": "e.g. Gulf Medical Campus",
      "form.count": "Managed Switch Count",
      "form.vendors": "Primary Switch Vendors",
      "form.hwid": "Hardware ID (Optional \u2014 for instant offline trial key)",
      "form.hwidPh": "e.g. NOCP-HWID-8F3A-91C2",
      "form.notes": "Notes (Optional)",
      "form.notesPh": "Preferred 5-min demo time, air-gapped environment, or switch models...",
      "form.submit": "Generate Trial / Demo Request",
      "form.hint": "Formatted locally in your browser \u2022 Zero third-party trackers.",
      "form.readyTag": "\u2713 Request Ready",
      "form.readyTitle": "Send Your Trial / Demo Request",
      "form.copyBtn": "Copy Request",
      "form.copiedBtn": "\u2713 Copied",
      "form.emailBtn": "Open in Email",
      "form.linkedinBtn": "Message on LinkedIn",
      "form.editBtn": "Edit Details",
      "form.errName": "Please enter your name.",
      "form.errEmail": "Please enter a valid work email address.",
      "form.errCompany": "Please enter your company or organization.",
      "form.errVendors": "Select at least one switch vendor.",

      "footer.desc":
        "100% on-premise Windows Server switch operations & compliance platform for 10\u2013200 switches. Zero cloud.",
      "footer.contact": "Request Trial / Contact via LinkedIn",
      "footer.copy": "\u00a9 2026 noc:pilot. Built for private on-premise network operations."
    },

    ar: {
      "nav.version": "v5.9 محلي بالكامل",
      "nav.preview": "معاينة حية",
      "nav.features": "المميزات",
      "nav.pricing": "المقارنة والباقات",
      "nav.faq": "الأسئلة الشائعة",
      "nav.demo": "عرض 5 دقائق",
      "nav.trial": "اطلب رخصة تجريبية",

      "hero.trust": "يعمل محلياً على Windows Server أو VM خلال دقائق \u2022 100% بدون إنترنت وبدون سحابة",
      "hero.title": "إدارة سويتشات الشبكة محلياً. بوضوح وبساطة فائقة.",
      "hero.subtitle":
        "راقب من 10 إلى 200 سويتش من مختلف المصنّعين بواجهات منافذ حية، وصحة التكديس Stack، وخزنة صلاحيات مشفرة، وتقارير امتثال تلقائية — بالكامل داخل شبكتك الخاصة.",
      "hero.ctaPrimary": "اطلب رخصة تجريبية",
      "hero.ctaDemo": "احجز عرضاً مباشراً (5 دقائق)",

      "stage.chromeStatus": "محلي \u2022 48 سويتش متصل",
      "stage.tabSwitches": "السويتشات",
      "stage.tabCompliance": "الامتثال",
      "stage.tabSettings": "الإعدادات",
      "stage.sidebarNic": "بطاقة شبكة الإدارة الخاصة",
      "stage.sidebarZeroCloud": "صفر اتصالات سحابية خارجية",
      "stage.faceplateHint":
        "مرّر المؤشر أو انقر على أي منفذ لعرض VLAN واستهلاك PoE والسرعة والجهاز المتصل.",
      "stage.badgeEnc": "صلاحيات مشفرة محلياً",
      "stage.colHost": "السويتش",
      "stage.colVendor": "الشركة والموديل",
      "stage.colIp": "عنوان الإدارة",
      "stage.colStack": "المنافذ النشطة",
      "stage.colStatus": "الحالة",

      "stage.compTitle": "تدقيق الامتثال الآلي للسويتشات",
      "stage.compSub":
        "فحص مستمر للوصول المشفر، الإعدادات غير المحفوظة، سلامة العتاد، والمنافذ المعطّلة.",
      "stage.exportPdf": "تصدير تقرير PDF",
      "stage.auditReady": "جاهز للتدقيق",
      "stage.chk1": "صلاحيات SNMP و SSH المشفرة",
      "stage.chk2": "رصد الإعدادات غير المحفوظة (Unsaved Config)",
      "stage.chk3": "مزودات الطاقة والمراوح والحرارة (< 55\u00b0C)",
      "stage.chk4": "مراقبة منافذ Err-Disabled",
      "stage.chk5": "جاهزية الاتصال والفحص الدوري",

      "stage.setTitle": "ربط الشبكة المحلية وخزنة الصلاحيات",
      "stage.setSub":
        "أدر ملفات الصلاحيات المشفرة واربط لوحة التحكم حصرياً ببطاقة شبكة الإدارة الخاصة بك.",
      "stage.vaultTitle": "ملفات الصلاحيات المشفرة",
      "stage.bindTitle": "واجهة الشبكة المحلية",
      "stage.bindLabel": "اختر واجهة شبكة Windows المحلية:",
      "stage.bindBtn": "حفظ وتطبيق الربط",

      "vendors.label": "دعم أصلي لأهم مصنّعي السويتشات مباشرة",

      "feat.kicker": "مصمم لعمليات السويتشات",
      "feat.title": "كل ما يحتاجه فريق الـ NOC — بدون أي تعقيد.",
      "feat.desc":
        "مبني خصيصاً لفرق الشبكات التي تدير من 10 إلى 200+ سويتش محلياً على Windows Server أو VM.",
      "feat.c1Title": "تعدد المصنّعين والتكديس (Stacking)",
      "feat.c1Desc":
        "راقب المعالج والحرارة ومزودات الطاقة وميزانية PoE لكل وحدة داخل الـ Stack من شاشة واحدة.",
      "feat.c2Title": "ملفات صلاحيات مشفرة محلياً",
      "feat.c2Desc":
        "احفظ بيانات SNMP و SSH محلياً بتشفير AES-256 وطبّق التحديثات على عشرات السويتشات بنقرة واحدة.",
      "feat.c3Title": "تقارير أمن وامتثال PDF بضغطة زر",
      "feat.c3Desc":
        "اكتشف الإعدادات غير المحفوظة ومنافذ Err-Disabled تلقائياً وصدّر تقارير PDF جاهزة للتدقيق.",
      "feat.pdfRow": "تقرير تدقيق الأسطول",
      "feat.c4Title": "ربط سهل بالشبكة المحلية",
      "feat.c4Desc":
        "ثبّت واجهة الويب على بطاقة شبكة الإدارة الخاصة بك مباشرة من الإعدادات — دون ضبط IIS أو خوادم معقدة.",
      "feat.bindRow1": "واجهة الاستماع",
      "feat.bindVal1": "بطاقة شبكة الإدارة الخاصة",
      "feat.bindRow2": "نطاق الشبكة",
      "feat.bindVal2": "خاص ومجال العمل فقط",
      "feat.bindRow3": "محرك التخزين",

      "cmp.kicker": "المقارنة والباقات",
      "cmp.title": "أبسط من الأنظمة التقليدية. باقات واضحة حسب عدد السويتشات.",
      "cmp.desc":
        "ابدأ التشغيل على خادم Windows واحد خلال دقائق — بدون تراخيص قواعد بيانات أو اشتراكات سحابية.",
      "cmp.colCriteria": "المعيار",
      "cmp.badgeRec": "محلي بالكامل",
      "cmp.colLegacy": "أنظمة NMS التقليدية والأدوات اليدوية",
      "cmp.r1Name": "الإعداد وسرعة التشغيل",
      "cmp.r1Brand": "يعمل محلياً على Windows Server أو VM خلال دقائق.",
      "cmp.r1Legacy": "أيام أو أسابيع في ضبط MIBs وقواعد البيانات والقوالب.",
      "cmp.r2Name": "واجهات المنافذ والـ Stacking",
      "cmp.r2Brand": "واجهات حية 24/48 منفذ ووحدات الـ Stack وميزانية PoE مدمجة.",
      "cmp.r2Legacy": "جداول منافذ نصية أو إضافات مدفوعة باهظة الثمن.",
      "cmp.r3Name": "الامتثال وانحراف الإعدادات",
      "cmp.r3Brand": "فحص مدمج للإعدادات غير المحفوظة و Err-Disabled مع تصدير PDF.",
      "cmp.r3Legacy": "يتطلب أدوات نسخ احتياطي خارجية أو باقات أعلى سعراً.",
      "cmp.r4Name": "الخصوصية والترخيص",
      "cmp.r4Brand": "100% غير متصل، قاعدة SQLite محلية، وترخيص عبر Hardware ID.",
      "cmp.r4Legacy": "تراخيص SQL Server ثقيلة أو تحقق إلزامي عبر السحابة.",

      "price.popular": "الأكثر طلباً",
      "price.t1Name": "باقة البداية Starter NOC",
      "price.t1Cap": "حتى 25 سويتش",
      "price.t1Desc": "مثالية للمقرات الرئيسية والعيادات والفنادق والفروع.",
      "price.t1Btn": "اطلب تجربة Starter",
      "price.t2Name": "باقة النمو Growth NOC",
      "price.t2Cap": "حتى 100 سويتش",
      "price.t2Desc": "مبنية للمستشفيات والجامعات والمجمعات متعددة المباني.",
      "price.t2Btn": "اطلب تجربة Growth",
      "price.t3Name": "باقة المؤسسات Enterprise",
      "price.t3Cap": "حتى 200+ سويتش",
      "price.t3Desc": "مصممة للشبكات الحكومية والصناعية عالية الأمان والمعزولة.",
      "price.t3Btn": "اطلب تجربة Enterprise",
      "price.fAll": "دعم جميع المصنّعين الـ 6 وواجهات المنافذ الحية",
      "price.fVault": "ملفات SNMP و SSH مشفرة محلياً",
      "price.fOffline": "ترخيص غير متصل 100% عبر Hardware ID",
      "price.fStack": "مراقبة كاملة لوحدات الـ Stack وميزانية PoE",
      "price.fPdf": "تقارير PDF تلقائية للامتثال والجرد",
      "price.fPriority": "جلسة تهيئة مباشرة مع فريق الهندسة",
      "price.fScale": "فحص عالي الأداء مضبوط لـ 200+ سويتش",
      "price.fAirgap": "ترخيص وتحديثات مخصصة للشبكات المعزولة",
      "price.fDirect": "قناة دعم هندسي مباشرة",
      "price.actTitle": "تفعيل غير متصل في 3 خطوات بسيطة — بدون الحاجة للإنترنت على الخادم",
      "price.act1Title": "التثبيت المحلي",
      "price.act1Desc": "شغّل النظام على Windows Server أو VM خلال دقائق وافتح لوحة الويب المحلية في متصفحك.",
      "price.act2Title": "نسخ Hardware ID",
      "price.act2Desc": "انسخ معرّف الجهاز Hardware ID مباشرة من صفحة الإعدادات المحلية.",
      "price.act3Title": "لصق مفتاح الترخيص",
      "price.act3Desc": "طبّق مفتاحك الموقّع غير المتصل — يتم التحقق منه محلياً دون أي اتصال خارجي.",

      "faq.kicker": "الأسئلة الشائعة",
      "faq.title": "إجابات تقنية مختصرة",
      "faq.desc": "تفاصيل واضحة حول العمل بدون إنترنت والمتطلبات ودعم تعدد المصنّعين.",
      "faq.q1": "هل يحتاج noc:pilot إلى إنترنت أو يرسل أي بيانات للسحابة؟",
      "faq.a1":
        "أبداً. يعمل النظام 100% محلياً على Windows Server أو VM بقاعدة بيانات SQLite مدمجة وترخيص غير متصل عبر Hardware ID، مما يجعله مثالياً للشبكات الخاصة والمعزولة.",
      "faq.q2": "ما موارد الخادم والوصول الشبكي المطلوب؟",
      "faq.a2":
        "يكفي أي جهاز Windows Server 2019/2022 أو Windows 10/11 VM بمعالج 2 vCPU وذاكرة 4 GB لإدارة 10–200 سويتش، وتعمل لوحة الويب حصرياً داخل شبكة الإدارة الخاصة بك دون أي تعرض خارجي.",
      "faq.q3": "هل يدعم سويتشات من عدة مصنّعين معاً بالإضافة للـ Stacks؟",
      "faq.a3":
        "نعم. تعمل سويتشات Cisco و Aruba و Huawei و FortiSwitch و MikroTik و Ubiquiti معاً في لوحة واحدة مع واجهات المنافذ وصحة الـ Stack ومراقبة PoE.",
      "faq.q4": "هل بيانات الصلاحيات مشفرة وتُحفظ بأمان عند الترقية؟",
      "faq.a4":
        "نعم. تُحفظ جميع بيانات SNMP و SSH محلياً بتشفير AES-256، وتحافظ الترقيات الآمنة تلقائياً على قاعدة البيانات والترخيص وإعدادات الشبكة.",

      "form.title": "اطلب رخصة تجريبية أو عرضاً مباشراً (5 دقائق)",
      "form.titleDemo": "احجز عرضاً مباشراً لمدة 5 دقائق",
      "form.titleTrial": "اطلب رخصة تجريبية غير متصلة",
      "form.sub":
        "جهّز طلبك محلياً داخل المتصفح — انسخه، أرسله عبر البريد، أو تواصل مباشرة عبر LinkedIn.",
      "form.name": "الاسم الكامل",
      "form.namePh": "مثال: طارق المنصور",
      "form.email": "البريد الإلكتروني للعمل",
      "form.emailPh": "name@company.com",
      "form.company": "الشركة / الجهة",
      "form.companyPh": "مثال: مجمع الخليج الطبي",
      "form.count": "عدد السويتشات المُدارة",
      "form.vendors": "مصنّعو السويتشات الأساسيون",
      "form.hwid": "معرّف الجهاز Hardware ID (اختياري — لإصدار مفتاح فوري)",
      "form.hwidPh": "مثال: NOCP-HWID-8F3A-91C2",
      "form.notes": "ملاحظات (اختياري)",
      "form.notesPh": "الوقت المناسب لعرض 5 دقائق، شبكة معزولة، أو موديلات السويتشات...",
      "form.submit": "إنشاء طلب التجربة / العرض المباشر",
      "form.hint": "يُنسّق الطلب محلياً في متصفحك \u2022 بدون أي أدوات تتبع.",
      "form.readyTag": "\u2713 الطلب جاهز",
      "form.readyTitle": "أرسل طلب الرخصة التجريبية أو العرض",
      "form.copyBtn": "نسخ الطلب",
      "form.copiedBtn": "\u2713 تم النسخ",
      "form.emailBtn": "فتح في البريد",
      "form.linkedinBtn": "مراسلة عبر LinkedIn",
      "form.editBtn": "تعديل البيانات",
      "form.errName": "يرجى إدخال الاسم الكامل.",
      "form.errEmail": "يرجى إدخال بريد إلكتروني صحيح للعمل.",
      "form.errCompany": "يرجى إدخال اسم الشركة أو الجهة.",
      "form.errVendors": "يرجى اختيار مصنّع سويتش واحد على الأقل.",

      "footer.desc":
        "منصة محلية 100% لإدارة السويتشات وتدقيق الامتثال على Windows Server لـ 10\u2013200 سويتش. بدون سحابة.",
      "footer.contact": "اطلب تجربة / تواصل عبر LinkedIn",
      "footer.copy": "\u00a9 2026 noc:pilot. مصمم لعمليات الشبكات الخاصة والمحلية."
    }
  };

  /* ------------------------------------------------------------------------
     2. 24-Port + 4 SFP+ Switch Telemetry Dataset (Sanitized)
     ------------------------------------------------------------------------ */
  var RJ45_PORTS = [
    { num: 1, iface: "Gi1/0/1", status: "up", vlan: "VLAN 10 (Corp)", speed: "1Gbps", poe: "15.4W", mac: "00:1B:54:8A:11:04", vendor: "Cisco IP Phone 8841" },
    { num: 2, iface: "Gi1/0/2", status: "up", vlan: "VLAN 10 (Corp)", speed: "1Gbps", poe: "18.2W", mac: "94:B4:0F:C2:44:91", vendor: "Aruba AP-635 Wi-Fi 6E" },
    { num: 3, iface: "Gi1/0/3", status: "up", vlan: "VLAN 20 (Voice)", speed: "1Gbps", poe: "7.8W", mac: "00:1B:54:8A:12:A9", vendor: "Cisco IP Phone 7841" },
    { num: 4, iface: "Gi1/0/4", status: "up", vlan: "VLAN 10 (Corp)", speed: "1Gbps", poe: "0.0W", mac: "D4:BE:D9:1F:80:22", vendor: "Dell OptiPlex 7010" },
    { num: 5, iface: "Gi1/0/5", status: "down", vlan: "VLAN 999 (Parked)", speed: "Auto", poe: "0.0W", mac: "--", vendor: "No Link" },
    { num: 6, iface: "Gi1/0/6", status: "up", vlan: "VLAN 30 (CCTV)", speed: "1Gbps", poe: "12.6W", mac: "AC:CC:8E:41:09:B2", vendor: "Axis P3265-LV Camera" },
    { num: 7, iface: "Gi1/0/7", status: "up", vlan: "VLAN 30 (CCTV)", speed: "1Gbps", poe: "12.9W", mac: "AC:CC:8E:41:09:C8", vendor: "Axis P3265-LV Camera" },
    { num: 8, iface: "Gi1/0/8", status: "up", vlan: "VLAN 10 (Corp)", speed: "1Gbps", poe: "21.4W", mac: "94:B4:0F:C2:51:10", vendor: "Aruba AP-635 Wi-Fi 6E" },
    { num: 9, iface: "Gi1/0/9", status: "up", vlan: "VLAN 40 (Clinics)", speed: "1Gbps", poe: "0.0W", mac: "3C:52:82:77:4C:01", vendor: "HP EliteDesk 800 G9" },
    { num: 10, iface: "Gi1/0/10", status: "up", vlan: "VLAN 40 (Clinics)", speed: "1Gbps", poe: "0.0W", mac: "3C:52:82:77:4C:8E", vendor: "HP LaserJet Enterprise" },
    { num: 11, iface: "Gi1/0/11", status: "down", vlan: "VLAN 999 (Parked)", speed: "Auto", poe: "0.0W", mac: "--", vendor: "No Link" },
    { num: 12, iface: "Gi1/0/12", status: "up", vlan: "VLAN 10 (Corp)", speed: "1Gbps", poe: "14.8W", mac: "00:1B:54:8A:19:F0", vendor: "Cisco IP Phone 8861" },
    { num: 13, iface: "Gi1/0/13", status: "up", vlan: "VLAN 20 (Voice)", speed: "1Gbps", poe: "8.1W", mac: "64:16:7F:2B:33:14", vendor: "Poly Edge E350" },
    { num: 14, iface: "Gi1/0/14", status: "up", vlan: "VLAN 10 (Corp)", speed: "1Gbps", poe: "24.6W", mac: "70:3A:0E:91:22:7A", vendor: "Aruba AP-655 Wi-Fi 6E" },
    { num: 15, iface: "Gi1/0/15", status: "up", vlan: "VLAN 50 (Access)", speed: "1Gbps", poe: "11.2W", mac: "00:06:8E:55:10:4C", vendor: "HID Door Controller" },
    { num: 16, iface: "Gi1/0/16", status: "down", vlan: "VLAN 999 (Parked)", speed: "Auto", poe: "0.0W", mac: "--", vendor: "No Link" },
    { num: 17, iface: "Gi1/0/17", status: "up", vlan: "VLAN 10 (Corp)", speed: "1Gbps", poe: "0.0W", mac: "F0:18:98:4A:2E:11", vendor: "Apple MacBook Pro" },
    { num: 18, iface: "Gi1/0/18", status: "err", vlan: "VLAN 10 (Corp)", speed: "Err-Disabled", poe: "0.0W", mac: "B8:27:EB:9C:14:02", vendor: "BPDU Guard Violation" },
    { num: 19, iface: "Gi1/0/19", status: "up", vlan: "VLAN 30 (CCTV)", speed: "1Gbps", poe: "15.1W", mac: "AC:CC:8E:41:0A:19", vendor: "Axis Q3536 Dome" },
    { num: 20, iface: "Gi1/0/20", status: "up", vlan: "VLAN 10 (Corp)", speed: "1Gbps", poe: "19.5W", mac: "94:B4:0F:C2:68:D3", vendor: "Aruba AP-635 Wi-Fi 6E" },
    { num: 21, iface: "Gi1/0/21", status: "down", vlan: "VLAN 999 (Parked)", speed: "Auto", poe: "0.0W", mac: "--", vendor: "No Link" },
    { num: 22, iface: "Gi1/0/22", status: "up", vlan: "VLAN 40 (Clinics)", speed: "1Gbps", poe: "0.0W", mac: "54:BF:64:18:9B:60", vendor: "Dell Precision 3660" },
    { num: 23, iface: "Gi1/0/23", status: "up", vlan: "VLAN 60 (Mgmt)", speed: "1Gbps", poe: "0.0W", mac: "00:50:56:94:10:88", vendor: "Hypervisor Management" },
    { num: 24, iface: "Gi1/0/24", status: "up", vlan: "VLAN 60 (Mgmt)", speed: "1Gbps", poe: "0.0W", mac: "00:15:5D:4A:58:02", vendor: "noc:pilot Local Server" }
  ];

  var SFP_PORTS = [
    { label: "S1", iface: "Te1/1/1", status: "sfp", vlan: "Trunk (All)", speed: "10Gbps SFP+", poe: "Fiber SR", mac: "2C:23:3A:11:90:A1", vendor: "Uplink -> DIST-ARUBA-02" },
    { label: "S2", iface: "Te1/1/2", status: "sfp", vlan: "Trunk (All)", speed: "10Gbps SFP+", poe: "Fiber SR", mac: "90:6C:AC:44:21:08", vendor: "Uplink -> DIST-FORTI-03" },
    { label: "S3", iface: "Te1/1/3", status: "sfp", vlan: "Trunk (Core)", speed: "10Gbps SFP+", poe: "Fiber LR", mac: "00:22:BD:7A:00:1F", vendor: "Firewall HA Active" },
    { label: "S4", iface: "Te1/1/4", status: "down", vlan: "Reserved", speed: "Empty SFP+", poe: "--", mac: "--", vendor: "Spare 10G Bay" }
  ];

  var BIND_PROFILES = {
    mgmt: {
      url: "https://nocpilot.internal",
      en: "Private Management NIC",
      ar: "بطاقة شبكة الإدارة الخاصة"
    },
    oob: {
      url: "https://nocpilot-oob.internal",
      en: "Isolated Out-of-Band NIC",
      ar: "بطاقة الإدارة المعزولة OOB"
    },
    all: {
      url: "https://nocpilot.internal",
      en: "All Local Private Interfaces",
      ar: "جميع الواجهات المحلية الخاصة"
    }
  };

  /* ------------------------------------------------------------------------
     3. State & Bilingual Switcher
     ------------------------------------------------------------------------ */
  var state = {
    lang: "en",
    selectedTier: "26-100",
    requestMode: "trial",
    lastGeneratedText: ""
  };

  function t(key) {
    var dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function applyLanguage(lang) {
    state.lang = lang === "ar" ? "ar" : "en";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    try {
      window.localStorage.setItem("nocpilot_lang", state.lang);
    } catch (_) {
      // Ignore storage restrictions
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.lang === state.lang ? "true" : "false");
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key && I18N[state.lang][key]) {
        el.textContent = I18N[state.lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (key && I18N[state.lang][key]) {
        el.setAttribute("placeholder", I18N[state.lang][key]);
      }
    });

    updateTrialHeading();
  }

  function updateTrialHeading() {
    var titleEl = document.getElementById("trialCardTitle");
    if (!titleEl) return;
    if (state.requestMode === "demo") {
      titleEl.textContent = t("form.titleDemo");
    } else if (state.requestMode === "trial") {
      titleEl.textContent = t("form.titleTrial");
    } else {
      titleEl.textContent = t("form.title");
    }
  }

  /* ------------------------------------------------------------------------
     4. Light-Styled 24-Port + 4 SFP+ Switch Faceplate & Tooltip
     ------------------------------------------------------------------------ */
  function renderSwitchFaceplate() {
    var grid24 = document.getElementById("portsGrid24");
    var grid4 = document.getElementById("sfpGrid4");
    var chassis = document.getElementById("faceplateChassis");
    var tooltip = document.getElementById("portTooltip");
    if (!grid24 || !grid4 || !chassis || !tooltip) return;

    var selectedBtn = null;

    function showTooltip(port, btnEl) {
      if (selectedBtn && selectedBtn !== btnEl) {
        selectedBtn.classList.remove("is-selected");
      }
      selectedBtn = btnEl;
      btnEl.classList.add("is-selected");

      tooltip.textContent = "";

      var head = document.createElement("div");
      head.className = "tt-head";

      var ifaceSpan = document.createElement("span");
      ifaceSpan.textContent = port.iface;

      var statusPill = document.createElement("span");
      statusPill.className =
        "status-pill " +
        (port.status === "err"
          ? "status-pill--err"
          : port.status === "down"
          ? "status-pill--neutral"
          : port.status === "sfp"
          ? "status-pill--info"
          : "status-pill--ok");
      statusPill.textContent =
        port.status === "err"
          ? "Err-Disabled"
          : port.status === "down"
          ? "Down"
          : port.status === "sfp"
          ? "10G Up"
          : "Up / PoE";

      head.appendChild(ifaceSpan);
      head.appendChild(statusPill);
      tooltip.appendChild(head);

      var grid = document.createElement("div");
      grid.className = "tt-grid";

      [
        ["VLAN", port.vlan],
        ["Speed", port.speed],
        ["PoE / Media", port.poe],
        ["MAC", port.mac],
        ["Device", port.vendor]
      ].forEach(function (pair) {
        var k = document.createElement("span");
        k.className = "tt-k";
        k.textContent = pair[0];
        var v = document.createElement("span");
        v.className = "tt-v";
        v.textContent = pair[1];
        grid.appendChild(k);
        grid.appendChild(v);
      });

      tooltip.appendChild(grid);

      var chassisRect = chassis.getBoundingClientRect();
      var btnRect = btnEl.getBoundingClientRect();
      var tipW = 244;
      var left = btnRect.left - chassisRect.left + btnRect.width / 2 - tipW / 2;
      var maxLeft = Math.max(8, chassisRect.width - tipW - 8);
      left = Math.max(8, Math.min(left, maxLeft));

      var top = btnRect.top - chassisRect.top - 134;
      if (top < 6) {
        top = btnRect.bottom - chassisRect.top + 8;
      }

      tooltip.style.left = Math.round(left) + "px";
      tooltip.style.top = Math.round(top) + "px";
      tooltip.classList.add("is-visible");
    }

    function hideTooltip() {
      tooltip.classList.remove("is-visible");
      if (selectedBtn) selectedBtn.classList.remove("is-selected");
    }

    function createPortBtn(port, labelText, extraClass) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hw-port " + extraClass;
      btn.setAttribute("aria-label", port.iface + " " + port.speed + " " + port.vendor);

      var leds = document.createElement("span");
      leds.className = "port-leds";
      leds.setAttribute("aria-hidden", "true");

      var ledLink = document.createElement("span");
      ledLink.className = "port-led port-led--link";
      var ledAct = document.createElement("span");
      ledAct.className = "port-led port-led--act";
      leds.appendChild(ledLink);
      leds.appendChild(ledAct);

      var num = document.createElement("span");
      num.className = "port-num";
      num.textContent = String(labelText);

      btn.appendChild(leds);
      btn.appendChild(num);

      btn.addEventListener("mouseenter", function () {
        showTooltip(port, btn);
      });
      btn.addEventListener("focus", function () {
        showTooltip(port, btn);
      });
      btn.addEventListener("click", function () {
        showTooltip(port, btn);
      });

      return btn;
    }

    RJ45_PORTS.forEach(function (port) {
      var cls =
        port.status === "err"
          ? "hw-port--err"
          : port.status === "up"
          ? "hw-port--up"
          : "";
      grid24.appendChild(createPortBtn(port, port.num, cls));
    });

    SFP_PORTS.forEach(function (port) {
      var cls = port.status === "sfp" ? "hw-port--sfp" : "";
      grid4.appendChild(createPortBtn(port, port.label, cls));
    });

    chassis.addEventListener("mouseleave", hideTooltip);
  }

  /* ------------------------------------------------------------------------
     5. Hero Interactive Preview Tabs (Switches, Compliance, Settings)
     ------------------------------------------------------------------------ */
  function initProductPreview() {
    var tabBtns = document.querySelectorAll("[data-stage-tab]");
    var panels = document.querySelectorAll(".stage-panel");
    var gaugeArc = document.getElementById("complianceGaugeArc");

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-stage-tab");
        tabBtns.forEach(function (b) {
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.id !== "panel-" + target;
        });

        if (target === "compliance" && gaugeArc) {
          gaugeArc.classList.remove("is-animated");
          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
              gaugeArc.classList.add("is-animated");
            });
          });
        }
      });
    });

    var exportPdfBtn = document.getElementById("exportPdfBtn");
    var pdfToast = document.getElementById("pdfToast");
    if (exportPdfBtn && pdfToast) {
      exportPdfBtn.addEventListener("click", function () {
        pdfToast.hidden = false;
        pdfToast.textContent =
          state.lang === "ar"
            ? "\u2713 تم إنشاء تقرير الامتثال بصيغة PDF محلياً"
            : "\u2713 Exported nocpilot_compliance_audit.pdf";
      });
    }

    var bindSelect = document.getElementById("stageBindSelect");
    var saveBindBtn = document.getElementById("stageSaveBindBtn");
    var bindFeedback = document.getElementById("stageBindFeedback");
    var urlText = document.getElementById("stageUrlText");
    var sidebarBind = document.getElementById("sidebarBindReadout");

    if (bindSelect && saveBindBtn && bindFeedback && urlText) {
      saveBindBtn.addEventListener("click", function () {
        var key = bindSelect.value;
        var profile = BIND_PROFILES[key] || BIND_PROFILES.mgmt;
        urlText.textContent = profile.url;
        if (sidebarBind) {
          sidebarBind.textContent = state.lang === "ar" ? profile.ar : profile.en;
        }
        bindFeedback.textContent =
          state.lang === "ar"
            ? "\u2713 تم تطبيق الربط: " + profile.ar
            : "\u2713 Applied binding: " + profile.en;
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    var items = document.querySelectorAll(".faq-item");
    items.forEach(function (item) {
      var trigger = item.querySelector(".faq-trigger");
      var answer = item.querySelector(".faq-answer");
      if (!trigger || !answer) return;

      trigger.addEventListener("click", function () {
        var isOpen = item.getAttribute("data-open") === "true";
        items.forEach(function (other) {
          var oBtn = other.querySelector(".faq-trigger");
          var oAns = other.querySelector(".faq-answer");
          other.setAttribute("data-open", "false");
          if (oBtn) oBtn.setAttribute("aria-expanded", "false");
          if (oAns) oAns.hidden = true;
        });

        if (!isOpen) {
          item.setAttribute("data-open", "true");
          trigger.setAttribute("aria-expanded", "true");
          answer.hidden = false;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Trial & 5-Min Demo Request Form
     ------------------------------------------------------------------------ */
  function selectTier(tierVal) {
    state.selectedTier = tierVal;
    document.querySelectorAll(".tier-pick-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-tier") === tierVal ? "true" : "false");
    });
  }

  function initTrialForm() {
    var form = document.getElementById("trialForm");
    var summaryBox = document.getElementById("trialSummaryBox");
    var summaryPre = document.getElementById("summaryPre");
    var copyReqBtn = document.getElementById("copyRequestBtn");
    var mailtoLink = document.getElementById("mailtoRequestLink");
    var editBtn = document.getElementById("editRequestBtn");

    document.querySelectorAll(".tier-pick-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectTier(btn.getAttribute("data-tier"));
      });
    });

    document.querySelectorAll("[data-select-tier]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.requestMode = "trial";
        updateTrialHeading();
        selectTier(btn.getAttribute("data-select-tier"));
        if (form && summaryBox) {
          form.hidden = false;
          summaryBox.hidden = true;
        }
        var trialSec = document.getElementById("trial");
        if (trialSec) trialSec.scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-prefill-mode]").forEach(function (link) {
      link.addEventListener("click", function () {
        state.requestMode = link.getAttribute("data-prefill-mode") || "trial";
        updateTrialHeading();
      });
    });

    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var nameEl = document.getElementById("reqName");
      var emailEl = document.getElementById("reqEmail");
      var compEl = document.getElementById("reqCompany");
      var hwidEl = document.getElementById("reqHwid");
      var notesEl = document.getElementById("reqNotes");

      var errName = document.getElementById("errName");
      var errEmail = document.getElementById("errEmail");
      var errComp = document.getElementById("errCompany");
      var errVendors = document.getElementById("errVendors");

      [nameEl, emailEl, compEl].forEach(function (el) {
        if (el) el.classList.remove("is-invalid");
      });
      [errName, errEmail, errComp, errVendors].forEach(function (el) {
        if (el) el.textContent = "";
      });

      var name = nameEl.value.trim();
      var email = emailEl.value.trim();
      var company = compEl.value.trim();
      var hwid = hwidEl.value.trim();
      var notes = notesEl.value.trim();

      var checkedVendors = [];
      form.querySelectorAll('input[name="vendors"]:checked').forEach(function (cb) {
        checkedVendors.push(cb.value);
      });

      var valid = true;
      if (name.length < 2) {
        errName.textContent = t("form.errName");
        nameEl.classList.add("is-invalid");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEmail.textContent = t("form.errEmail");
        emailEl.classList.add("is-invalid");
        valid = false;
      }
      if (company.length < 2) {
        errComp.textContent = t("form.errCompany");
        compEl.classList.add("is-invalid");
        valid = false;
      }
      if (checkedVendors.length === 0) {
        errVendors.textContent = t("form.errVendors");
        valid = false;
      }

      if (!valid) return;

      var modeLabel = state.requestMode === "demo" ? "5-Min Live Demo" : "Offline Trial License";
      var lines = [
        "noc:pilot v5.9 On-Premise Request",
        "---------------------------------",
        "Request Type : " + modeLabel,
        "Name         : " + name,
        "Work Email   : " + email,
        "Organization : " + company,
        "Switch Tier  : " + state.selectedTier + " Switches",
        "Vendors      : " + checkedVendors.join(", "),
        "Hardware ID  : " + (hwid || "Will provide after local install"),
        "Notes        : " + (notes || "None")
      ];

      state.lastGeneratedText = lines.join("\n");
      if (summaryPre) summaryPre.textContent = state.lastGeneratedText;

      if (mailtoLink) {
        var subject = encodeURIComponent("[noc:pilot] " + modeLabel + " - " + company);
        var body = encodeURIComponent(state.lastGeneratedText);
        mailtoLink.setAttribute("href", "mailto:?subject=" + subject + "&body=" + body);
      }

      form.hidden = true;
      if (summaryBox) summaryBox.hidden = false;
    });

    if (copyReqBtn) {
      copyReqBtn.addEventListener("click", function () {
        copyToClipboard(state.lastGeneratedText, function () {
          copyReqBtn.textContent = t("form.copiedBtn");
          window.setTimeout(function () {
            copyReqBtn.textContent = t("form.copyBtn");
          }, 2000);
        });
      });
    }

    if (editBtn) {
      editBtn.addEventListener("click", function () {
        if (summaryBox) summaryBox.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Mobile Navigation & Clipboard Helper
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var toggle = document.getElementById("mobileMenuToggle");
    var drawer = document.getElementById("mobileDrawer");
    if (!toggle || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeDrawer);
    });
  }

  function copyToClipboard(text, onSuccess) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      if (onSuccess) onSuccess();
    } catch (_) {
      // Ignore if clipboard blocked
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     9. Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    renderSwitchFaceplate();
    initProductPreview();
    initFaqAccordion();
    initTrialForm();
    initMobileNav();

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.dataset.lang);
      });
    });

    var savedLang = "en";
    try {
      savedLang = window.localStorage.getItem("nocpilot_lang") || "en";
    } catch (_) {
      savedLang = "en";
    }
    applyLanguage(savedLang);
  });
})();
