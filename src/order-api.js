export async function submitOrder(input, fetchImpl = fetch) {
  const response = await fetchImpl("/api/orders", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
  });

  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.message ?? "提交订单失败");
    error.code = payload.code;
    throw error;
  }
  return payload;
}
