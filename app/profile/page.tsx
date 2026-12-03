import DataOverview from "@/components/DataOverview";

type ProfilePageProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function ProfilePage({
  searchParams,
}: ProfilePageProps) {
  const params = await searchParams;

  return <DataOverview initialCategory={params.category} />;
}