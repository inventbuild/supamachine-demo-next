"use client";

import { Providers } from "./providers";
import { AuthSwitch } from "./auth-switch";

export default function Home() {
  return (
    <Providers>
      <AuthSwitch />
    </Providers>
  );
}
