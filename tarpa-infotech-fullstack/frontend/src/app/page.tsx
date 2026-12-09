import { fetchSiteBootstrap } from "@/lib/api";
import AgencyExperience from "@/components/AgencyExperience";

export default async function HomePage() {
  const data = await fetchSiteBootstrap();
  return <AgencyExperience data={data} />;
}
