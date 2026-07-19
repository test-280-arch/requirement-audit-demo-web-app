import assert from "node:assert/strict";
import test from "node:test";

import { handleOrderSubmit } from "../src/order-submit-controller.js";

test("提交期间显示 loading，成功后跳转订单详情", async () => {
  const loadingStates = [];
  const destinations = [];

  await handleOrderSubmit(
    { product_id: "SKU-001", quantity: 1 },
    {
      submit: async () => ({ orderNo: "ORD-001" }),
      setLoading: (value) => loadingStates.push(value),
      navigate: (path) => destinations.push(path),
    },
  );

  assert.deepEqual(loadingStates, [true, false]);
  assert.deepEqual(destinations, ["/orders/ORD-001"]);
});
