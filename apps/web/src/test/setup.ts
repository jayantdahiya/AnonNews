import React from "react";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeAll, beforeEach, vi } from "vitest";

export const mockRouterPush = vi.fn();
export const mockNotFound = vi.fn();
export const mockCreateObjectURL = vi.fn(() => "blob:mock-url");

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { fill: _fill, ...rest } = props;
    return React.createElement("img", rest);
  },
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: Record<string, unknown>) => {
    const resolvedHref =
      typeof href === "string"
        ? href
        : href && typeof href === "object" && "pathname" in href
          ? String((href as { pathname?: string }).pathname ?? "")
          : "";
    return React.createElement("a", { href: resolvedHref, ...props }, children as React.ReactNode);
  },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockRouterPush,
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  notFound: mockNotFound,
}));

beforeAll(() => {
  Object.defineProperty(URL, "createObjectURL", {
    writable: true,
    value: mockCreateObjectURL,
  });

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

beforeEach(() => {
  mockRouterPush.mockReset();
  mockNotFound.mockReset();
  mockCreateObjectURL.mockClear();
});

afterEach(() => {
  cleanup();
});
