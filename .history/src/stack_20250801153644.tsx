import "server-only";

import { StackServerApp } from "@stackframe/stack";

export const stackServerApp = new StackServerApp({
  tokenStore: "nextjs-cookie",
     developmentUrl: "http://localhost:3000",
  productionUrl: "https://storerim.vercel.app",
  productionUrl: "https://storerim.vercel.app",
});
