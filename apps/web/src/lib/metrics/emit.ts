export type MetricName =
  | "rpc.success_rate"
  | "rpc.failover.count"
  | "tx.confirmation.ms"
  | "client.error.count"
  | "ipfs.metadata.success_rate";

export type MetricType = "gauge" | "counter" | "timing";

export type MetricTags = Record<string, string | number | boolean | undefined>;

export type MetricEvent = {
  name: MetricName;
  type: MetricType;
  value: number;
  tags?: MetricTags;
  timestamp: number;
};

type MetricSink = (event: MetricEvent) => void;

let metricSink: MetricSink | undefined;

function defaultSink(event: MetricEvent): void {
  if (process.env.NODE_ENV !== "test") {
    console.info("[metric]", event);
  }
}

export function setMetricSink(sink?: MetricSink): void {
  metricSink = sink;
}

function emit(event: MetricEvent): MetricEvent {
  const sink = metricSink ?? defaultSink;
  sink(event);
  return event;
}

export function emitMetric(name: MetricName, value: number, tags?: MetricTags): MetricEvent {
  return emit({
    name,
    value,
    tags,
    type: "gauge",
    timestamp: Date.now(),
  });
}

export function emitCounter(name: MetricName, tags?: MetricTags): MetricEvent {
  return emit({
    name,
    value: 1,
    tags,
    type: "counter",
    timestamp: Date.now(),
  });
}

export function emitTiming(name: MetricName, durationMs: number, tags?: MetricTags): MetricEvent {
  return emit({
    name,
    value: durationMs,
    tags,
    type: "timing",
    timestamp: Date.now(),
  });
}
