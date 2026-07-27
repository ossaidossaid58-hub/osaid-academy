// ========================================
// Engineering Hub
// Navbar Navigation Data
// ========================================

import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Library,
  Calculator,
  FolderKanban,
  Phone,
} from "lucide-react";

export const navLinks = [
  {
    id: 1,
    title: "الرئيسية",
    path: "/",
    icon: LayoutDashboard,
  },

  {
    id: 2,
    title: "الكورسات",
    path: "/courses",
    icon: GraduationCap,
  },

  {
    id: 3,
    title: "البرامج",
    path: "/software",
    icon: FolderKanban,
  },

  {
    id: 4,
    title: "المكتبة",
    path: "/library",
    icon: Library,
  },

  {
    id: 5,
    title: "الحاسبات",
    path: "/calculators",
    icon: Calculator,
  },

  {
    id: 6,
    title: "المقالات",
    path: "/blog",
    icon: BookOpen,
  },

  {
    id: 7,
    title: "تواصل معنا",
    path: "/contact",
    icon: Phone,
  },
];

export const authButtons = {
  login: {
    title: "تسجيل الدخول",
    path: "/login",
  },

  register: {
    title: "إنشاء حساب",
    path: "/register",
  },
};