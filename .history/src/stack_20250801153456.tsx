import "server-only";

import { StackServerApp } from "@stackframe/stack";

export const stackServerApp = new StackServerApp({

    productionUrl: "https://storerim.vercel.app",
});
