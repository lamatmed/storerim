import "server-only";
import { StackServerApp } from "@stackframe/stack";

export const stackServerApp = new StackServerApp({
  tokenStore: "nextjs-cookie",
import "server-only";
import { StackServerApp } from "@stackframe/stack";

export const stackServerApp = new StackServerApp({
  tokenStore: "nextjs-cookie",
  appName: "storerim",
  // Configuration pour développement et production
  developmentUrl: "http://localhost:3000",
  productionUrl: "https://storerim.vercel.app",
  auth: {
    providers: [
      {
        type: "google",
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      },
      {
        type: "github",
        clientId: process.env.GITHUB_CLIENT_ID!,
        clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      },
    ],
  },
});
  // Configuration pour développement et production
  developmentUrl: "http://localhost:3000",
  productionUrl: "https://storerim.vercel.app",
  auth: {
    providers: [
      {
        type: "google",
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      },
      {
        type: "github",
        clientId: process.env.GITHUB_CLIENT_ID!,
        clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      },
    ],
  },
});