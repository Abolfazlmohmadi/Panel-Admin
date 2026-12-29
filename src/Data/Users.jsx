import { Users, UserCheck, ShoppingCart, UserRoundCheck } from "lucide-react";

const UsersData = [
  {
    id: 1,
    title: "کل کاربران",
    value: "۸,۷۶۵",
    growth: "+۱۲٪",
    icon: Users,
    color: "purple",
  },
  {
    id: 2,
    title: "کل کاربران",
    value: "۶,۳۲۱",
    growth: "+۸٪",
    icon: UserCheck,
    color: "green",
  },
  {
    id: 3,
    title: "خریداران",
    value: "۲,۴۸۹",
    growth: "+۱۵٪",
    icon: ShoppingCart,
    color: "orange",
  },
  {
    id: 4,
    title: "کاربران فعال",
    value: "۶۴٪",
    growth: "+۳٪",
    icon: UserRoundCheck,
    color: "blue",
  },
];

export default UsersData;
