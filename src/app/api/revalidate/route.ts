import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

import { CASE_STUDY_CATEGORY_KEYS } from "@/app/case-studies/categoryConfig";
import { notifyPublish } from "@/cms/lib/notifyPublish";

/**
 * Sanity Webhook → On-demand Revalidation + optional publish notifications
 * (Force redeploy to load new SANITY_REVALIDATE_SECRET)
 *
 * Setup in Sanity:
 *   Webhook URL: https://www.softreetechnology.com/api/revalidate
 *   Secret: SANITY_REVALIDATE_SECRET
 *   Trigger on: Create, Update, Delete
 *   Filter: _type in ["post", "caseStudy", "category", "marketingPage", "homepageCaseStudySlider", "globalSettings"]
 *
 * Optional notification env vars (see src/sanity/lib/notifyPublish.ts):
 *   SLACK_WEBHOOK_URL — Slack incoming webhook for publish alerts
 *   NEXT_PUBLIC_SITE_URL — public site origin for Presentation links
 *   SANITY_STUDIO_URL — Studio base URL override (defaults to {site}/studio)
 */

import { createHmac } from "crypto";
import { isValidSignature } from "@sanity/webhook";

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const body = JSON.parse(rawBody);

    const secretHeader = request.headers.get("x-sanity-secret");
    const signatureHeader =
      request.headers.get("sanity-webhook-signature") ||
      request.headers.get("x-sanity-signature");
    const secretQuery = request.nextUrl.searchParams.get("secret");

    const localSecret = process.env.SANITY_REVALIDATE_SECRET?.trim();

    let isValid = false;

    if (localSecret) {
      // 1. Check custom plain-text header or query param
      if (secretHeader === localSecret || secretQuery === localSecret) {
        isValid = true;
      }

      // 2. Check secure signature using official @sanity/webhook
      if (!isValid && signatureHeader) {
        try {
          isValid = await isValidSignature(rawBody, signatureHeader, localSecret);
        } catch (err: unknown) {
          console.error("Signature check error:", err instanceof Error ? err.message : String(err));
        }
      }
    }

    console.log("Revalidation Validation Debug:", {
      isValid,
      hasSecretHeader: !!secretHeader,
      hasSignatureHeader: !!signatureHeader,
      hasSecretQuery: !!secretQuery,
      localSecretLength: localSecret?.length ?? 0
    });

    if (!isValid) {
      return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
    }

    // Wait 3 seconds for Content Lake eventual consistency to prevent race conditions
    // where Next.js fetches stale data from Sanity before the API indexes are updated.
    await new Promise((resolve) => setTimeout(resolve, 3000));

    const { _type, slug, _id } = body;
    const paths: string[] = [];

    if (_type === "post") {
      paths.push("/blog", "/");
      if (slug?.current) paths.push(`/blog/${slug.current}`);
    }

    if (_type === "category") {
      paths.push("/blog", "/");
    }

    if (_type === "caseStudy") {
      paths.push("/case-studies", "/");
      for (const category of CASE_STUDY_CATEGORY_KEYS) {
        paths.push(`/case-studies/${category}`);
      }
      if (slug?.current) paths.push(`/case-studies/${slug.current}`);
      revalidatePath("/case-studies", "layout");
    }

    if (_type === "marketingPage") {
      if (slug?.current) paths.push(`/p/${slug.current}`);
    }

    if (_type === "homepageCaseStudySlider") {
      paths.push("/");
    }

    if (_type === "globalSettings") {
      paths.push("/", "/sitemap.xml", "/blog", "/case-studies");
      revalidatePath("/", "layout");
      revalidatePath("/blog", "layout");
      revalidatePath("/case-studies", "layout");
    }

    paths.push("/sitemap.xml");

    for (const path of [...new Set(paths)]) {
      revalidatePath(path, "page");
    }

    // Immediately expire tag-based caches so the next request after publish fetches fresh data
    revalidateTag("sanity", { expire: 0 });
    revalidateTag("sanity:fetch-sync-tags", { expire: 0 });
    revalidateTag("post", { expire: 0 });
    revalidateTag("caseStudy", { expire: 0 });
    if (_type) {
      revalidateTag(_type, { expire: 0 });
      revalidateTag(`sanity:${_type}`, { expire: 0 });
    }
    if (slug?.current) {
      revalidateTag(`post:${slug.current}`, { expire: 0 });
      revalidateTag(`caseStudy:${slug.current}`, { expire: 0 });
      revalidateTag(`sanity:${slug.current}`, { expire: 0 });
    }
    if (_id) {
      const cleanId = _id.replace(/^drafts\./, "");
      revalidateTag(cleanId, { expire: 0 });
      revalidateTag(`sanity:${cleanId}`, { expire: 0 });
      revalidateTag(`sanity:drafts.${cleanId}`, { expire: 0 });
    }

    try {
      await notifyPublish(body);
    } catch (notifyError) {
      console.error("Publish notification failed:", notifyError);
    }

    // Amplify Hosting does not honor on-demand ISR. Kick a rebuild when
    // AMPLIFY_REBUILD_WEBHOOK_URL is set (Amplify → Incoming webhooks).
    let amplifyRebuild = false;
    const amplifyWebhook = process.env.AMPLIFY_REBUILD_WEBHOOK_URL?.trim();
    if (amplifyWebhook) {
      try {
        const rebuildRes = await fetch(amplifyWebhook, { method: "POST" });
        amplifyRebuild = rebuildRes.ok;
        if (!rebuildRes.ok) {
          console.error("Amplify rebuild webhook failed:", rebuildRes.status);
        }
      } catch (rebuildError) {
        console.error("Amplify rebuild webhook error:", rebuildError);
      }
    }

    return NextResponse.json({
      revalidated: true,
      now: Date.now(),
      type: _type,
      slug: slug?.current,
      paths: [...new Set(paths)],
      amplifyRebuild,
    });
  } catch (err) {
    return NextResponse.json(
      { message: "Error revalidating", error: (err as Error).message },
      { status: 500 },
    );
  }
}
