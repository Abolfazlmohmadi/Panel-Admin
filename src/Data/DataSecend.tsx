import {
  RotateCcw,
  ShoppingCart,
  Package,
  Clock3,
} from "lucide-react";

const StatsData = [
  {
    id: 1,
    title: "سفارش‌های مرجوعی",
    value: "۲۵",
    icon: RotateCcw,
    color: "purple",
    chart: [12, 8, 15, 10, 18, 22, 16, 11, 14, 20, 17, 24],
  },
  {
    id: 2,
    title: "مجموع فروش",
    value: "۱,۲۸۰,۰۰۰,۰۰۰",
    icon: ShoppingCart,
    color: "green",
    chart: [10, 7, 15, 20, 17, 12, 18, 22, 16, 11, 15, 19],
  },
  {
    id: 3,
    title: "کل سفارشات",
    value: "۴۸۷",
    icon: Package,
    color: "orange",
    chart: [8, 12, 10, 17, 21, 15, 24, 18, 12, 16, 20, 14],
  },
  {
    id: 4,
    title: "در انتظار بررسی",
    value: "۲۳",
    icon: Clock3,
    color: "blue",
    chart: [7, 11, 8, 14, 12, 18, 15, 10, 13, 17, 14, 20],
  },
];

export default StatsData;