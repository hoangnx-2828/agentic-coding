import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import React from 'react';

// Ensure React is the right version
global.React = React;

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// jsdom lacks several browser APIs that layout/animation components rely on
// (the highlight carousel measures width via ResizeObserver, etc.). Stub them
// globally so component tests can render without ReferenceErrors.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
global.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver;
global.IntersectionObserver = IntersectionObserverStub as unknown as typeof IntersectionObserver;
if (!global.matchMedia) {
  global.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false;
    },
  })) as unknown as typeof matchMedia;
}
if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = function () {};
}

// Mock next/image
vi.mock('next/image', () => {
  const MockImage = React.forwardRef(
    (
      { src, alt, width, height, ...props }: any,
      ref: any,
    ) => {
      return React.createElement('img', {
        ref,
        src,
        alt,
        width,
        height,
        ...props,
      });
    },
  );
  MockImage.displayName = 'MockNextImage';
  return { default: MockImage };
});

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
  })),
  usePathname: vi.fn(() => '/'),
  useSearchParams: vi.fn(() => new URLSearchParams()),
  useParams: vi.fn(() => ({})),
}));
