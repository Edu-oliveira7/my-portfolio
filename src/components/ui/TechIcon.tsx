import { Code2, Database, GitBranch, Github, Server } from 'lucide-react';

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = 'w-4 h-4 shrink-0' }: TechIconProps) {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.6" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M8.5 16V8.5L16.5 18M15.5 8.5V13"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M7 11.5H11.5M9.25 11.5V17M17 12.2C16.4 11.7 15.6 11.5 14.9 11.5C13.7 11.5 13 12.1 13 12.9C13 14.4 17 13.7 17 15.5C17 16.4 16.1 17 14.9 17C14 17 13.2 16.7 12.6 16.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M11 11.5V15.5C11 16.5 10.3 17 9.4 17C8.8 17 8.3 16.8 8 16.4M17 12.2C16.4 11.7 15.7 11.5 15 11.5C13.9 11.5 13.2 12.1 13.2 12.9C13.2 14.4 17 13.7 17 15.5C17 16.4 16.1 17 15 17C14.1 17 13.4 16.7 12.9 16.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'HTML':
    case 'CSS':
      return <Code2 className={className} aria-hidden="true" />;
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.5C8.8 3.5 8.5 5 8.5 6.8V8.8H12.2V9.8H7C5 9.8 3.5 11.2 3.5 13.8C3.5 16.4 4.9 17.5 6.8 17.5H8.5V15.2C8.5 13.3 9.9 12 11.8 12H15.2C16.6 12 17.5 11 17.5 9.6V6.8C17.5 4.8 15.8 3.5 12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 20.5C15.2 20.5 15.5 19 15.5 17.2V15.2H11.8V14.2H17C19 14.2 20.5 12.8 20.5 10.2C20.5 7.6 19.1 6.5 17.2 6.5H15.5V8.8C15.5 10.7 14.1 12 12.2 12H8.8C7.4 12 6.5 13 6.5 14.4V17.2C6.5 19.2 8.2 20.5 12 20.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="6.2" r="0.8" fill="currentColor" />
          <circle cx="13.8" cy="17.8" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'Django':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M10.5 4.5V16.5C10.5 18.2 9.4 19.5 7.6 19.5C6.2 19.5 5 18.5 5 16.8C5 15.1 6.1 14 7.7 14C8.8 14 9.7 14.5 10.5 15.3M15.5 9.2V17.2C15.5 19.2 14.6 20.5 12.8 21.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="5.5" r="1.1" fill="currentColor" />
        </svg>
      );
    case 'Django REST Framework':
      return <Server className={className} aria-hidden="true" />;
    case 'PostgreSQL':
    case 'MySQL':
    case 'SQLite':
      return <Database className={className} aria-hidden="true" />;
    case 'Figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9.5 3.5H12V8.5H9.5C8.1 8.5 7 7.4 7 6C7 4.6 8.1 3.5 9.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12 3.5H14.5C15.9 3.5 17 4.6 17 6C17 7.4 15.9 8.5 14.5 8.5H12V3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M9.5 8.5H12V13.5H9.5C8.1 13.5 7 12.4 7 11C7 9.6 8.1 8.5 9.5 8.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="14.5" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M9.5 13.5H12V16.5C12 17.9 10.9 19 9.5 19C8.1 19 7 17.9 7 16.5C7 15.1 8.1 13.5 9.5 13.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 9.5C8 6.8 9.8 5.5 12.2 5.5C15.8 5.5 16.3 8.2 18.1 8.6C19.3 8.9 20.4 8.4 21.3 7.3C20.3 10 18.5 11.3 16.1 11.3C12.5 11.3 12 8.6 10.2 8.2C9 7.9 7.9 8.4 7 9.5ZM2.7 15.5C3.7 12.8 5.5 11.5 7.9 11.5C11.5 11.5 12 14.2 13.8 14.6C15 14.9 16.1 14.4 17 13.3C16 16 14.2 17.3 11.8 17.3C8.2 17.3 7.7 14.6 5.9 14.2C4.7 13.9 3.6 14.4 2.7 15.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Git':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'GitHub':
      return <Github className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
