import type { Metadata } from "next";
import EventInviteClient from "./EventInviteClient";

export const metadata: Metadata = {
  title: "Exclusive Launch Invitation | Grandmaster Affan Kutty",
  description: "You are cordially invited to the exclusive website launch of Grandmaster Affan Kutty, powered by Eaz Nexora & Modern Realty.",
  openGraph: {
    title: "Exclusive Launch Invitation | Grandmaster Affan Kutty",
    description: "Join us for the official Website Launch of Grandmaster Affan Kutty on 17th July 2026.",
    type: "website",
  },
};

export default function EventInvitePage() {
  return <EventInviteClient />;
}
