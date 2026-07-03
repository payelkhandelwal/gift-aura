import type { PropsWithChildren } from "react";

const Container = ({ children }: PropsWithChildren<unknown>) => (
  <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
);

export default Container;
