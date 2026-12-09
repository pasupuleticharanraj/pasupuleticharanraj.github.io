import type { ReactNode } from 'react';
import {
  Bot,
  Boxes,
  BookOpenCheck,
  Database,
  FileSpreadsheet,
  FlaskConical,
  ListChecks,
  MessageSquareCode,
  Quote,
  ShieldCheck,
  Sparkles,
  Waves,
  Webhook,
} from 'lucide-react';
import {
  siDocker,
  siFastapi,
  siGit,
  siGithubactions,
  siJavascript,
  siJsonwebtokens,
  siOpenjdk,
  siPandas,
  siPostgresql,
  siPydantic,
  siPytest,
  siPython,
  siReact,
  siRedis,
  siSqlalchemy,
  siSqlite,
  siTailwindcss,
  siTypescript,
} from 'simple-icons';

const brandIcons: Record<string, { path: string; title: string; hex?: string }> = {
  siPython,
  siJavascript,
  siTypescript,
  siReact,
  siTailwindcss,
  siFastapi,
  siPydantic,
  siSqlalchemy,
  siPostgresql,
  siSqlite,
  siRedis,
  siPandas,
  siDocker,
  siGit,
  siGithubactions,
  siPytest,
  siJsonwebtokens,
  siOpenjdk,
};

const lucideIcons: Record<string, ReactNode> = {
  Database: <Database />,
  BookOpenCheck: <BookOpenCheck />,
  Sparkles: <Sparkles />,
  Boxes: <Boxes />,
  Bot: <Bot />,
  MessageSquareCode: <MessageSquareCode />,
  Quote: <Quote />,
  Webhook: <Webhook />,
  ShieldCheck: <ShieldCheck />,
  Waves: <Waves />,
  FileSpreadsheet: <FileSpreadsheet />,
  ListChecks: <ListChecks />,
  FlaskConical: <FlaskConical />,
};

type TechIconProps = {
  icon?: string;
  lucide?: string;
  size?: number;
};

/** Brand logo (simple-icons path) or a neutral Lucide glyph for general concepts. */
export function TechIcon({ icon, lucide, size = 14 }: TechIconProps) {
  if (icon && brandIcons[icon]) {
    const brand = brandIcons[icon];
    return (
      <svg
        role="img"
        aria-hidden="true"
        focusable="false"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={brand.hex ? `#${brand.hex}` : 'currentColor'}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  const glyph = (lucide && lucideIcons[lucide]) || null;

  if (!glyph) {
    return null;
  }

  return (
    <span
      aria-hidden="true"
      style={{ display: 'inline-flex', width: size, height: size }}
      className="tech-icon"
    >
      {glyph}
    </span>
  );
}
