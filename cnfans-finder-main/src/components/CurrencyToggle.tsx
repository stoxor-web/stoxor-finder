import { Currency, CURRENCY_SYMBOLS } from '@/lib/currency';
import { useCurrency } from '@/contexts/CurrencyContext';
import { cn } from '@/lib/utils';

const currencies: Currency[] = ['EUR', 'GBP', 'CNY'];

interface CurrencyToggleProps {
  className?: string;
}

export function CurrencyToggle({ className }: CurrencyToggleProps) {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className={cn("inline-flex bg-secondary/50 rounded-lg p-1", className)}>
      {currencies.map((curr) => (
        <button
          key={curr}
          onClick={() => setCurrency(curr)}
          className={cn(
            "px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200",
            currency === curr
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {CURRENCY_SYMBOLS[curr]} {curr}
        </button>
      ))}
    </div>
  );
}
