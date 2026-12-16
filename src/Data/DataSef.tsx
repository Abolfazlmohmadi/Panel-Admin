
export type Order = {
  id: number;
  orderId: string;
  customerName: string;
  orderDate: string;
  totalAmount: number;
  status: string;
  paymentMethod: string;
};

const OrdersData: Order[] = [
  {
    id: 1,
    orderId: "ORD-1001",
    customerName: "علی محمدی",
    orderDate: "۱۴۰۵/۰۹/۲۰",
    totalAmount: 12500000,
    status: "تکمیل شده",
    paymentMethod: "پرداخت آنلاین",
  },
  {
    id: 2,
    orderId: "ORD-1002",
    customerName: "رضا احمدی",
    orderDate: "۱۴۰۵/۰۹/۲۱",
    totalAmount: 8500000,
    status: "در حال ارسال",
    paymentMethod: "پرداخت در محل",
  },
  {
    id: 3,
    orderId: "ORD-1003",
    customerName: "مریم کریمی",
    orderDate: "۱۴۰۵/۰۹/۲۲",
    totalAmount: 6200000,
    status: "در انتظار پرداخت",
    paymentMethod: "پرداخت آنلاین",
  },
  {
    id: 4,
    orderId: "ORD-1004",
    customerName: "محمد رضایی",
    orderDate: "۱۴۰۵/۰۹/۲۳",
    totalAmount: 15000000,
    status: "تکمیل شده",
    paymentMethod: "کارت به کارت",
  },
  {
    id: 5,
    orderId: "ORD-1005",
    customerName: "سارا حسینی",
    orderDate: "۱۴۰۵/۰۹/۲۴",
    totalAmount: 4300000,
    status: "لغو شده",
    paymentMethod: "پرداخت آنلاین",
  },
  {
    id: 6,
    orderId: "ORD-1006",
    customerName: "امیر قاسمی",
    orderDate: "۱۴۰۵/۰۹/۲۵",
    totalAmount: 9800000,
    status: "در حال ارسال",
    paymentMethod: "پرداخت در محل",
  },
  {
    id: 7,
    orderId: "ORD-1007",
    customerName: "فاطمه موسوی",
    orderDate: "۱۴۰۵/۰۹/۲۶",
    totalAmount: 11200000,
    status: "تکمیل شده",
    paymentMethod: "پرداخت آنلاین",
  },
  {
    id: 8,
    orderId: "ORD-1008",
    customerName: "حسین جعفری",
    orderDate: "۱۴۰۵/۰۹/۲۷",
    totalAmount: 7600000,
    status: "در انتظار پرداخت",
    paymentMethod: "کارت به کارت",
  },
  {
    id: 9,
    orderId: "ORD-1009",
    customerName: "نگار احمدی",
    orderDate: "۱۴۰۵/۰۹/۲۸",
    totalAmount: 18500000,
    status: "در حال ارسال",
    paymentMethod: "پرداخت آنلاین",
  },
  {
    id: 10,
    orderId: "ORD-1010",
    customerName: "محمد کریمی",
    orderDate: "۱۴۰۵/۰۹/۲۹",
    totalAmount: 5500000,
    status: "لغو شده",
    paymentMethod: "پرداخت در محل",
  },
];

export default OrdersData;
