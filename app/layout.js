"use client";
import "./globals.css";
import Provider from "./components/auth/Provider";
import { AppWrapper } from "./components/context/AppWrapper";
import SidebarLayout from "./components/layout/SidebarLayout";
import Footer from "./components/layout/Footer";
import { useSession } from "next-auth/react";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full bg-gray-900">
      <body className="h-full">
        <AppWrapper>
          <Provider>
            {/* We need another solution for pages that aren't shown to logged in users and onboarding pages etc */}
            <SidebarLayout>{children}</SidebarLayout>
            <Footer></Footer>
          </Provider>
        </AppWrapper>
      </body>
    </html>
  );
}
