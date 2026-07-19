export async function loadOrder(orderId, fetchImpl = fetch) {
  const response = await fetchImpl(`/api/orders/${orderId}`);
  if (!response.ok) {
    throw new Error("加载订单失败");
  }
  return response.json();
}
