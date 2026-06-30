import { CheckCircle } from 'lucide-react';

export default function TrustBanner() {
  const items = ['Verified', 'Trained', 'On-demand'];

  return (
    <div className="flex items-center justify-center gap-3 flex-wrap py-3">
      {items.map((item) => (
        <span
          key={item}
          className="flex items-center gap-1.5 text-sm font-medium text-primary-teal font-body"
        >
          <CheckCircle className="h-4 w-4" />
          {item}
        </span>
      ))}
    </div>
  );
}
