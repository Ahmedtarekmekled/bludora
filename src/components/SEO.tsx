import { Helmet } from "react-helmet-async";
import { pages } from "../data/routes";
import { site } from "../data/site";
import type { Project } from "../data/projects";

type SEOProps = { page: keyof typeof pages; project?: never } | { project: Project; page?: never };

export default function SEO({ page, project }: SEOProps) {
  const home = page === "home";
  const info = project ? {
    path: `/work/${project.slug}`, title: project.name, description: project.seoDescription ?? project.summary,
  } : pages[page];
  const title = home ? info.title : `${info.title} | Bludora`;
  const url = new URL(info.path, site.url).href;
  const image = new URL(project?.image ?? "/og.png", site.url).href;
  const imageAlt = project ? project.name : "Bludora. Websites, online stores and booking systems.";
  const trail = [
    { name: "Home", item: site.url + "/" },
    ...(project ? [{ name: "Work", item: site.url + pages.work.path }] : []),
    { name: info.title, item: url },
  ];
  const graph = home ? [
    { "@type": "Organization", "@id": site.url + "/#organization", name: site.name, alternateName: site.brandAlternates,
      url: site.url, logo: site.url + "/brand/icon-512.png", email: site.email, sameAs: [site.instagram] },
    { "@type": "WebSite", name: site.name, url: site.url, publisher: { "@id": site.url + "/#organization" } },
  ] : [
    { "@type": "BreadcrumbList", itemListElement: trail.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })) },
    ...(project ? [{ "@type": "CreativeWork", name: project.name, description: project.summary, image, url }] : []),
  ];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={info.description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={page === "notFound" ? "noindex, follow" : "index, follow"} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:type" content={project ? "article" : "website"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={info.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={info.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>
    </Helmet>
  );
}
