import { submitOrder } from "./order-api.js";

export async function handleOrderSubmit(
  input,
  { submit = submitOrder, navigate, setLoading },
) {
  setLoading(true);
  try {
    const result = await submit(input);
    navigate(`/orders/${result.orderNo}`);
    return result;
  } finally {
    setLoading(false);
  }
}
