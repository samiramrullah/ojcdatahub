
import { Suspense } from "react";
import DataOverview from "@/components/DataOverview";

type ProfilePageProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

async function ProfileContent({
  searchParams,
}: ProfilePageProps) {
  const params = await searchParams;

  return <DataOverview initialCategory={params.category} />;
}

export default function ProfilePage({
  searchParams,
}: ProfilePageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F8F3]" />}>
      <ProfileContent searchParams={searchParams} />
    </Suspense>
  );
}
