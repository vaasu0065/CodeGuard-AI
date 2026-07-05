import NextAuth, { DefaultSession, DefaultUser } from "next-auth";
import { JWT, DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      githubId?: string;
      subscriptionPlan?: string;
      githubAccessToken?: string;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id: string;
    githubId?: string;
    subscriptionPlan?: string;
    githubAccessToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id?: string;
    githubId?: string;
    subscriptionPlan?: string;
    githubAccessToken?: string;
  }
}
