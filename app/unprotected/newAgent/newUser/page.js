import UserForm from "./UserForm";

export const metadata = {
  title: "Modern Realtor",
  description:
    "Realtors compete with each other for the chance to help you buy or sell a home.",
  icons: {
    icon: "/images/favicon1.ico",
  },
};

export default function newBuyer() {
  return <UserForm />;
}
