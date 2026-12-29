const LOGO_SPRITE_POSITIONS: Record<string, any> = {
  "openai-gpt": [0, 0],
  claude: [1, 0],
  gemini: [2, 0],
  meta: [3, 0],
  xai: [4, 0],
  mistral: [5, 0],
  deepseek: [6, 0],
  kimi: [7, 0],
  zai: [0, 1],
  huggingface: [1, 1],
  ollama: [2, 1],
  azure: [3, 1],
  vercel: [4, 1],
  perplexity: [5, 1],
  "stable-diffusion": [6, 1],
  mermaid: [7, 1],
  slack: [0, 2],
  zapier: [1, 2],
  firecrawl: [2, 2],
  "google-calendar": [3, 2],
  atlassian: [4, 2],
  linear: [5, 2],
  monday: [6, 2],
  sentry: [7, 2],
  cloudflare: [0, 3],
  netlify: [1, 3],
  paypal: [2, 3],
  amplitude: [3, 3],
  notion: [4, 3],
  github: [5, 3],
  "google-drive": [6, 3],
  codepen: [7, 3],
  x: [0, 4],
  facebook: [1, 4],
  instagram: [2, 4],
  threads: [3, 4],
  linkedin: [4, 4],
  openai: [5, 4],
  elevenlabs: [6, 4],
};

interface BrandLogoProps {
  name?: any;
  alt?: string;
  className: string | undefined;
}

export function BrandLogo({ name, alt, className }: BrandLogoProps) {
  const option = LOGO_SPRITE_POSITIONS[name];
  if (!option) return null;
  const [column, row] = option;
  return (
    <span
      role="img"
      aria-label={alt}
      title={alt}
      className={className}
      style={{
        backgroundImage: "url(/assets/sprites/pricing-logos.webp)",
        backgroundSize: "800% 500%",
        backgroundPosition: `${(100 * column) / 7}% ${(100 * row) / 4}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
