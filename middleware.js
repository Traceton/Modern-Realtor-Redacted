import { withAuth } from "next-auth/middleware";
// middleware is applied to all routes, use conditionals to select

export default withAuth(function middleware(req) {}, {
  callbacks: {
    authorized: ({ req, session }) => {
      // This is good overall protection, I'd also like to check by user roles here
      if (req.nextUrl.pathname.startsWith("/superAdmin") && session === null) {
        return false;
      }
      if (req.nextUrl.pathname.startsWith("/protected") && session === null) {
        return false;
      }
      return true;
    },
  },
});
