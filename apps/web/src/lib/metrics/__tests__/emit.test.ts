import { afterEach, describe, expect, it, vi } from "vitest";

import {
  emitCounter,
  emitMetric,
  emitTiming,
  setMetricSink,
  type MetricEvent,
} from "../emit";

describe("metrics emit helpers", () => {
  const sink = vi.fn<(event: MetricEvent) => void>();

  afterEach(() => {
    sink.mockReset();
    setMetricSink(undefined);
  });

  it("emitMetric sends a gauge event to sink", () => {
    setMetricSink(sink);

    const event = emitMetric("rpc.success_rate", 0.99, { chainId: 84532 });

    expect(event.type).toBe("gauge");
    expect(event.value).toBe(0.99);
    expect(event.tags).toEqual({ chainId: 84532 });
    expect(sink).toHaveBeenCalledWith(event);
  });

  it("emitCounter increments with value 1", () => {
    setMetricSink(sink);

    const event = emitCounter("client.error.count", { route: "/news" });

    expect(event.type).toBe("counter");
    expect(event.value).toBe(1);
    expect(sink).toHaveBeenCalledWith(event);
  });

  it("emitTiming captures millisecond durations", () => {
    setMetricSink(sink);

    const event = emitTiming("tx.confirmation.ms", 1234, { operation: "vote" });

    expect(event.type).toBe("timing");
    expect(event.value).toBe(1234);
    expect(sink).toHaveBeenCalledWith(event);
  });
});
