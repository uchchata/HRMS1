import i18n from "i18next"
import { initReactI18next } from "react-i18next"

const resources = {
  en: {
    translation: {
      appName: "Government Human Resource Management System",
      subtitle: "Nepal Government Enterprise Platform",
      search: "Search records, employees, modules",
      dashboard: "Dashboard",
      logout: "Sign out",
      language: "Language",
      role: "Role",
      noPending: "No pending approvals.",
      leaveSubmitted: "Leave request submitted for approval.",
      insufficientLeave: "Casual leave balance is insufficient.",
    },
  },
  ne: {
    translation: {
      appName: "सरकारी मानव संसाधन व्यवस्थापन प्रणाली",
      subtitle: "नेपाल सरकारको उद्यम प्लेटफर्म",
      search: "रेकर्ड, कर्मचारी, मोड्युल खोज्नुहोस्",
      dashboard: "ड्यासबोर्ड",
      logout: "साइन आउट",
      language: "भाषा",
      role: "भूमिका",
      noPending: "कुनै बाँकी स्वीकृति छैन।",
      leaveSubmitted: "बिदा अनुरोध स्वीकृतिका लागि पठाइयो।",
      insufficientLeave: "क्याजुअल बिदा मौज्दात अपुग छ।",
    },
  },
} as const

void i18n.use(initReactI18next).init({
  resources,
  fallbackLng: "en",
  lng: "en",
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
