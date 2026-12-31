import { cache } from "react";
import { unstable_cache } from "next/cache";
import { cmsCdnClient, cmsClient } from "@/cms/lib/client";
import { navBlogsQuery, navCaseStudiesQuery } from "@/cms/lib/queries/queries";
import { buildCaseStudyNavCategories } from "@/cms/lib/buildCaseStudyNav";
import type {
  SanityNavCategory,
  SanityNavCaseStudy,
} from "@/cms/lib/types";
import NavigationClient from "./navigation-client";

async function fetchNavigationDataFresh(useCdn: boolean) {
  try {
    const activeClient = useCdn ? cmsCdnClient : cmsClient;
    const [blogCategories, caseStudies] = await Promise.all([
      activeClient.fetch<SanityNavCategory[]>(navBlogsQuery),
      activeClient.fetch<SanityNavCaseStudy[]>(navCaseStudiesQuery),
    ]);

    return {
      blogCategories: blogCategories || [],
      caseStudyCategories: buildCaseStudyNavCategories(caseStudies || []),
    };
  } catch {
    return {
      blogCategories: [],
      caseStudyCategories: [],
    };
  }
}

const loadNavigationData = unstable_cache(
  async () => fetchNavigationDataFresh(true),
  ["navigation-data-v1"],
  {
    revalidate: 300,
    tags: ["post", "caseStudy", "category"],
  },
);

export const getNavigationData = cache(async () =>
  process.env.NODE_ENV === "development"
    ? fetchNavigationDataFresh(true)
    : loadNavigationData(),
);

export default async function NavigationServer() {
  const { blogCategories, caseStudyCategories } = await getNavigationData();

  return (
    <NavigationClient
      initialBlogCategories={blogCategories}
      initialCaseStudyCategories={caseStudyCategories}
    />
  );
}
