import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enLanding from "./locales/en/landing.en.json";
import uzLanding from "./locales/uz/landing.uz.json";
import ruLanding from "./locales/ru/landing.ru.json";

import enGlobal from "./locales/en/global-problems.en.json";
import uzGlobal from "./locales/uz/global-problems.uz.json";
import ruGlobal from "./locales/ru/global-problems.ru.json";

import enGlobalProblemsSection from "./locales/en/global-problems-section.en.json";
import uzGlobalProblemsSection from "./locales/uz/global-problems-section.uz.json";
import ruGlobalProblemsSection from "./locales/ru/global-problems-section.ru.json";

import enNavbar from "./locales/en/navbar.json";
import uzNavbar from "./locales/uz/navbar.json";
import ruNavbar from "./locales/ru/navbar.json";

import enFooter from "./locales/en/footer.json";
import uzFooter from "./locales/uz/footer.json";
import ruFooter from "./locales/ru/footer.json";

import enLogin from "./locales/en/login.en.json";
import uzLogin from "./locales/uz/login.uz.json";
import ruLogin from "./locales/ru/login.ru.json";

import enRegister from "./locales/en/register.en.json";
import uzRegister from "./locales/uz/register.uz.json";
import ruRegister from "./locales/ru/register.ru.json"; 

import enRegisterIndikator from "./locales/en/register_indikator.en.json";
import uzRegisterIndikator from "./locales/uz/register_indikator.uz.json";
import ruRegisterIndikator from "./locales/ru/register_indikator.ru.json";

i18n
  .use(initReactI18next)
  .init({
    lng: "uz",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, 
    },
    resources: {
      en: {
        landing: enLanding,
        globalProblems: enGlobal,
        globalProblemsSection: enGlobalProblemsSection,
        navbar: enNavbar,
        footer: enFooter,
        login: enLogin,
        register: enRegister,
        registerIndikator: enRegisterIndikator,
      },
      uz: {
        landing: uzLanding,
        globalProblems: uzGlobal,
        globalProblemsSection: uzGlobalProblemsSection,
        navbar: uzNavbar,
        footer: uzFooter,
        login: uzLogin,
        register: uzRegister,
        registerIndikator: uzRegisterIndikator,
      },
      ru: {
        landing: ruLanding,
        globalProblems: ruGlobal,
        globalProblemsSection: ruGlobalProblemsSection,
        navbar: ruNavbar,
        footer: ruFooter,
        login: ruLogin,
        register: ruRegister,
        registerIndikator: ruRegisterIndikator,
      }
    }
  });

export default i18n;
