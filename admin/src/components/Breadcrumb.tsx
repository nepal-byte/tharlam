import { Link } from 'react-router-dom';

interface BreadcrumbProps {
  items: { label: string; path?: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="mb-6 flex items-center gap-2">
      <Link to="/" className="text-sm text-body hover:text-primary dark:text-bodydark font-medium">
        Home
      </Link>
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          <span className="text-body dark:text-bodydark">/</span>
          {item.path ? (
            <Link to={item.path} className="text-sm text-body hover:text-primary dark:text-bodydark">
              {item.label}
            </Link>
          ) : (
            <span className="text-sm font-medium text-black dark:text-white">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
