import * as XLSX from 'xlsx';

export function exportOrdersToExcel(orders) {
  const orderRows = orders.map((o) => ({
    'Order ID': o.order_id,
    'Customer': o.customer_name,
    'Mobile': o.mobile,
    'Email': o.email || '',
    'City': o.city,
    'State': o.state,
    'Pincode': o.pincode,
    'Address': o.address,
    'Items': Array.isArray(o.items)
      ? o.items.map((i) => `${i.name} x${i.quantity}`).join(', ')
      : JSON.stringify(o.items),
    'Subtotal': o.subtotal,
    'GST': o.gst,
    'Delivery': o.delivery_charge,
    'Total': o.total,
    'Payment': o.payment_method,
    'Payment Status': o.payment_status,
    'Order Status': o.order_status,
    'Date': new Date(o.created_at).toLocaleString('en-IN'),
  }));

  const totalRevenue = orders
    .filter((o) => o.payment_status === 'paid' || o.payment_method === 'COD')
    .reduce((s, o) => s + (o.total || 0), 0);

  const summaryRows = [
    { Metric: 'Total Orders', Value: orders.length },
    { Metric: 'Total Revenue', Value: totalRevenue },
    { Metric: 'COD Orders', Value: orders.filter((o) => o.payment_method === 'COD').length },
    { Metric: 'Online Orders', Value: orders.filter((o) => o.payment_method === 'Online').length },
    { Metric: 'Placed', Value: orders.filter((o) => o.order_status === 'Placed').length },
    { Metric: 'Processing', Value: orders.filter((o) => o.order_status === 'Processing').length },
    { Metric: 'Shipped', Value: orders.filter((o) => o.order_status === 'Shipped').length },
    { Metric: 'Delivered', Value: orders.filter((o) => o.order_status === 'Delivered').length },
    { Metric: 'Cancelled', Value: orders.filter((o) => o.order_status === 'Cancelled').length },
  ];

  const wb = XLSX.utils.book_new();
  const wsOrders = XLSX.utils.json_to_sheet(orderRows);
  const wsSummary = XLSX.utils.json_to_sheet(summaryRows);
  XLSX.utils.book_append_sheet(wb, wsOrders, 'Orders');
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

  const date = new Date().toISOString().split('T')[0];
  XLSX.writeFile(wb, `Aquamedi_Orders_${date}.xlsx`);
}
