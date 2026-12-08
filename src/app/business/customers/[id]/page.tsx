import { notFound } from "next/navigation";

import { MemberProfile } from "@/components/business/member-profile";
import { getMember, getMemberIds } from "@/lib/api/business";

export async function generateStaticParams() {
  const ids = await getMemberIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/business/customers/[id]">) {
  const { id } = await params;
  const data = await getMember(id);
  return { title: data?.member.name ?? "Customer" };
}

export default async function CustomerProfilePage({ params }: PageProps<"/business/customers/[id]">) {
  const { id } = await params;
  const data = await getMember(id);
  if (!data) notFound();
  return <MemberProfile {...data} />;
}
