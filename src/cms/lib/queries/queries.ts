import { groq } from "next-sanity";

/**
 * Fetch latest blog posts for the homepage blog section.
 * Returns the 4 most recent published posts.
 */
export const latestBlogsQuery = groq`
  *[_type == "post" && coalesce(visibility, status, "published") == "published" && defined(slug.current) && slug.current != "" && slug.current != "null"] | order(coalesce(publishedAt, _createdAt) desc)[0...4] {
    _id,
    title,
    slug,
    excerpt,
    publishedAt,
    categories[]->{ title, slug },
    mainImage { asset->{ url }, alt },
    "bodyCharCount": coalesce(length(pt::text(body)), 0)
  }
`;

/**
 * Fetch blog posts grouped by category for the navbar dropdown.
 * Returns the 3 most recent posts per category (up to 4 categories).
 */
export const navBlogsQuery = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    "posts": *[_type == "post" && references(^._id) && coalesce(visibility, status, "published") == "published" && defined(slug.current) && slug.current != "" && slug.current != "null"] | order(coalesce(publishedAt, _createdAt) desc)[0...3] {
      _id,
      title,
      slug,
      excerpt
    }
  }
`;

/**
 * Fetch published case studies for the navbar dropdown.
 * Grouped by category on the client via buildCaseStudyNavCategories().
 */
export const navCaseStudiesQuery = groq`
  *[_type == "caseStudy" && coalesce(visibility, status, "published") == "published" && defined(slug.current) && slug.current != "" && slug.current != "null"] | order(_updatedAt desc) {
    _id,
    title,
    client,
    slug,
    excerpt,
    clientDetails,
    category,
    useCase,
    storyType,
    heroLayout,
    detailLayout,
    category,
    industry,
    useCase,
    companySize,
    featuredRank,
    mainImage { asset->{ url }, alt },
    mainImageUrl,
    location,
    employees,
    "region": coalesce(region, location),
    "challenge": challengeContent[0].children[0].text,
    "approach": approachContent[0].children[0].text,
    "outcome": outcomeContent[0].children[0].text
  }
`;

/** Featured case studies for homepage and promos (max 6). */
export const featuredCaseStudiesNavQuery = groq`
  *[_type == "caseStudy" && coalesce(visibility, status, "published") == "published" && featuredRank > 0 && defined(slug.current) && slug.current != "" && slug.current != "null"] | order(featuredRank asc, _updatedAt desc)[0...6] {
    _id,
    title,
    client,
    slug,
    excerpt,
    clientDetails,
    storyType,
    heroLayout,
    detailLayout,
    category,
    industry,
    useCase,
    companySize,
    featuredRank,
    mainImage { asset->{ url }, alt },
    mainImageUrl,
    location,
    employees,
    "region": coalesce(region, location),
    "challenge": challengeContent[0].children[0].text,
    "approach": approachContent[0].children[0].text,
    "outcome": outcomeContent[0].children[0].text
  }
`;

/** Shared GROQ projection for page composer sections (case studies + composer blog posts). */
export const composerSectionsProjection = `
  composerSections[] {
    _type,
    _key,
    anchorId,
    label,
    heading,
    "content": coalesce(content, body),
    layout,
    image { asset->{ url }, alt },
    cards[] { _key, title, description },
    showImage,
    metrics[] { _key, value, label, description },
    summary,
    features,
    subheading,
    images[] { _key, asset->{ url }, alt, caption },
    quote,
    name,
    role,
    avatar { asset->{ url } },
    description,
    technologies[] {
      _key,
      name,
      subtitle,
      logo { asset->{ url }, alt }
    },
    rows[] { _key, metric, before, after },
    faqs[] { _key, question, answer },
    componentId,
    minHeight,
    variant,
    items[] { _key, claim, source, sourceUrl }
  }
`;

export const caseStudyBySlugQuery = groq`
  *[_type == "caseStudy" && slug.current == $slug && ($preview == true || coalesce(visibility, status, "published") == "published")][0] {
    _id,
    _updatedAt,
    title,
    heroTitleHighlight,
    slug,
    headerTitle,
    "excerpt": coalesce(excerpt, description),
    storyType,
    heroLayout,
    detailLayout,
    category,
    industry,
    useCase,
    companySize,
    featuredRank,
    client,
    location,
    clientDetails,
    employees,
    scaleOfOperation,
    teamSize,
    accentColor,
    projectType,
    engagementType,
    region,
    endUsers,
    videoUrl,
    challengeCards[] { title, description },
    solutionArchitecture[] { title, description },
    architectureDiagram {
      diagramImage { asset->{ url, metadata }, alt },
      inputs[] { title, subtitle },
      hubTitle,
      hubSteps,
      outputs[] { title, subtitle }
    },
    deliverables[] { title, description },
    myRole,
    servicesProvided,
    solutionSummary,
    solutionFeatures,
    approachSteps[] { title, description },
    workflowsHeading,
    workflowsSummary,
    workflows[] {
      title,
      description,
      image { asset->{ url, metadata }, alt }
    },
    techStackSummary,
    techStackItems[] { name, role },
    businessImpactSummary,
    roadmapHeading,
    roadmapSummary,
    roadmapPhases[] { timeframe, title },
    beforeAfter[] { metric, before, after },
    ctaHeadline,
    ctaSubtext,
    ctaButtonText,
    relatedServicePrefix,
    relatedServiceTitle,
    relatedServiceUrl,
    faqs[] { question, answer },
    mainImage { asset->{ url, metadata }, alt },
    "mainImageUrl": coalesce(mainImageUrl, imageUrl),
    clientLogo { asset->{ url } },
    heroImage { asset->{ url, metadata }, alt },
    "pdfUrl": coalesce(pdfFile.asset->url, pdfUrl),
    liveUrl,
    technologies,
    highlights[] { value, label, icon },
    keyResults[] { value, label, description },
    "rawResults": results,
    pullQuoteImage { asset->{ url, metadata }, alt, caption },
    challengeSummary,
    challenge,
    challengeContent,
    approachSummary,
    approach,
    approachContent,
    outcomeSummary,
    outcome,
    outcomeContent,
    body,
    metrics[] { label, value, description },
    heroEyebrow,
    heroHeadline,
    projectDuration,
    testimonial {
      quote,
      name,
      role,
      company,
      location,
      avatar { asset->{ url } },
      headshot { asset->{ url } }
    },
    gallery[] {
      asset->{ url, metadata },
      alt,
      caption
    },
    galleryUrls[] { url, alt, caption },
    relatedSlugs,
    relatedCaseStudies[]-> {
      _id,
      title,
      slug,
      category,
      industry,
      status,
      "excerpt": coalesce(excerpt, description),
      mainImage { asset->{ url } },
      "mainImageUrl": coalesce(mainImageUrl, imageUrl),
      client
    }[coalesce(visibility, status, "published") == "published" && defined(slug.current) && slug.current != "" && slug.current != "null"],
    metaTitle,
    metaDescription,
    faqSchema[] { question, answer },
    ogImage { asset->{ url } },
    publishedAt,
    ${composerSectionsProjection}
  }
`;

export const relatedCaseStudiesFallbackQuery = groq`
  *[_type == "caseStudy"
    && slug.current != $slug
    && defined(slug.current)
    && slug.current != ""
    && slug.current != "null"
    && coalesce(visibility, status, "published") == "published"
  ] | order(_updatedAt desc)[0...30] {
    _id,
    title,
    slug,
    storyType,
    category,
    industry,
    useCase,
    technologies,
    "excerpt": coalesce(excerpt, description),
    mainImage { asset->{ url } },
    "mainImageUrl": coalesce(mainImageUrl, imageUrl),
    client,
    "keyResults": keyResults[] { value, label, description }
  }
`;

export const allCaseStudySlugsQuery = groq`
  *[_type == "caseStudy" && defined(slug.current) && slug.current != "" && slug.current != "null" && coalesce(visibility, status, "published") == "published"][].slug.current
`;

export const allPostSlugsQuery = groq`
  *[_type == "post" && defined(slug.current) && coalesce(visibility, status, "published") == "published"][].slug.current
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug && ($preview == true || coalesce(visibility, status, "published") == "published")][0] {
    _id,
    _updatedAt,
    title,
    slug,
    excerpt,
    displayMode,
    layoutRecipe,
    heroEyebrow,
    heroHighlights[] { value, label },
    publishedAt,
    readingTime,
    showShareLinks,
    keyTakeaway,
    status,
    author->{ name, bio, image { asset->{ url }, alt } },
    categories[]->{ _id, title, slug },
    mainImage { asset->{ url }, alt },
    body[]{
      ...,
      _type == "image" => {
        ...,
        asset->
      },
      markDefs[]{
        ...,
        _type == "link" => {
          ...,
          href
        }
      }
    },
    metaTitle,
    metaDescription,
    focusKeyword,
    secondaryKeywords,
    faqSchema,
    ogImage { asset->{ url } },
    subpageCta {
      buttonText,
      url,
      subtitle
    },
    pillarCta {
      buttonText,
      url,
      subtitle
    },
    bottomCta {
      headline,
      description,
      buttonText,
      url
    },
    ${composerSectionsProjection}
  }
`;

export const relatedPostsQuery = groq`
  *[_type == "post"
    && slug.current != $slug
    && coalesce(visibility, status, "published") == "published"
    && defined(slug.current)
    && slug.current != ""
    && slug.current != "null"
  ] | order(coalesce(publishedAt, _createdAt) desc)[0...40] {
    _id,
    title,
    slug,
    excerpt,
    publishedAt,
    readingTime,
    "bodyCharCount": coalesce(length(pt::text(body)), 0),
    focusKeyword,
    categories[]->{ _id, title },
    mainImage { asset->{ url }, alt }
  }
`;

export const marketingPageBySlugQuery = groq`
  *[_type == "marketingPage" && slug.current == $slug && ($preview == true || status == "published")][0] {
    _id,
    title,
    slug,
    status,
    sections[] {
      _type,
      _key,
      eyebrow,
      headline,
      subheadline,
      primaryCta { label, href },
      image { asset->{ url }, alt },
      heading,
      features[] { title, description, icon },
      content,
      quote,
      name,
      role,
      avatar { asset->{ url } },
      body,
      buttonLabel,
      buttonHref
    },
    metaTitle,
    metaDescription
  }
`;

export const marketingPageSlugsQuery = groq`
  *[_type == "marketingPage" && status == "published" && defined(slug.current) && slug.current != "" && slug.current != "null"].slug.current
`;

export const homepageCaseStudySliderQuery = groq`
  *[_type == "homepageCaseStudySlider"][0] {
    sectionEnabled,
    slides[] {
      company,
      eyebrow,
      title,
      description,
      ctaText,
      ctaHref,
      image { asset->{ url }, alt },
      badgeImage { asset->{ url }, alt },
      stats[] { value, label },
      caseStudy-> {
        client,
        heroHeadline,
        heroEyebrow,
        headerTitle,
        excerpt,
        "slug": slug.current,
        mainImage { asset->{ url }, alt },
        highlights[] { value, label },
        metrics[] { value, label }
      }
    }
  }
`;

export const globalSettingsQuery = groq`
  *[_type == "globalSettings"][0] {
    siteName,
    siteUrl,
    logo { asset->{ url }, alt },
    defaultMetaTitle,
    defaultMetaDescription,
    socialLinks { linkedin, twitter, github, clutch },
    contactInfo { email, phone, address },
    analytics { gtmId, gaId, posthogKey },
    designTokens { accentPreset, typographyPreset }
  }
`;


/**
 * Fetch the singleton Careers page document. The /careers route reads
 * this once at request time and falls back to defaults whenever a
 * field is missing, so editors can launch with partial content.
 */
export const careersPageQuery = groq`
  *[_type == "careersPage"][0] {
    _id,
    title,
    heroEyebrow,
    heroHeadline,
    heroHeadlineItalic,
    heroSubline,
    heroCyclingRoles,
    heroGallery[]{
      "url": asset->url,
      alt,
      caption
    },
    introBadge,
    introHeading,
    introHighlight,
    introBody,
    introStats,
    introPillars,
    jobsHeading,
    jobsSubheading,
    jobsCategories,
    jobs[]{
      title,
      category,
      location,
      type,
      experience,
      salary,
      badge,
      description,
      tags
    },
    processHeading,
    processSubheading,
    processSteps,
    perksHeading,
    perksSubheading,
    perks,
    cultureHeading,
    cultureSubheading,
    cultureGallery[]{
      "url": asset->url,
      alt,
      caption
    },
    culturePillars,
    talentHeading,
    talentBody,
    talentEmail,
    faqs,
    metaTitle,
    metaDescription
  }
`;
