import AnyxStudioPreview from "@/components/anyx-studio-preview";

export default function AnyxStudioPage() {
  return <AnyxStudioPreview />;
}

export function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["about"] },
    { slug: ["services"] },
    { slug: ["portfolio"] },
    { slug: ["shop"] },
    { slug: ["shop", "neon-matchday"] },
    { slug: ["shop", "velocity-jersey"] },
    { slug: ["shop", "cyber-arena"] },
    { slug: ["shop", "impact-fx"] },
    { slug: ["shop", "finals-poster"] },
    { slug: ["shop", "team-identity"] },
    { slug: ["contact"] },
    { slug: ["login"] },
    { slug: ["customer"] },
    { slug: ["artist"] },
    { slug: ["admin"] }
  ];
}
