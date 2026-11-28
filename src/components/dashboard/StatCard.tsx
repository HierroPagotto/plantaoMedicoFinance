
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string;
  description?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    positive: boolean;
  };
  className?: string;
}

export function StatCard({ title, value, description, icon, trend, className }: StatCardProps) {
  const shouldShowTrend = trend && trend.value !== 0 && trend.value !== 100 && trend.value !== -100;
  return (
    <Card className={cn("overflow-hidden min-w-0 shadow-none", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-5 pb-3">
        <CardTitle className="text-xs font-medium text-muted-foreground">{title}</CardTitle>
        {icon && <div className="text-primary [&>svg]:h-4 [&>svg]:w-4">{icon}</div>}
      </CardHeader>
      <CardContent className="p-5 pt-0">
        <div className="text-2xl font-semibold tabular-nums break-words">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">
            {description}
          </p>
        )}
        {shouldShowTrend && (
          <p className={
            cn(
              "text-xs mt-1 font-medium",
              trend.value > 0 ? "text-success" : trend.value < 0 ? "text-destructive" : "text-muted-foreground"
            )
          }>
            {trend.value > 0 && '+'}{trend.value}% em relação ao mês anterior
          </p>
        )}
      </CardContent>
    </Card>
  );
}
