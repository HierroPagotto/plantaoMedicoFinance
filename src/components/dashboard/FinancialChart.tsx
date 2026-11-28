import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Button } from '@/components/ui/button';

const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

type ChartType = 'compare' | 'revenue' | 'expenses' | 'shifts' | 'attendances';

interface FinancialChartProps {
  shifts?: Array<{
    paymentDate: Date;
    date?: Date;
    value: string | number;
    status: string;
    expensesTotal?: number;
  }>;
  extraMonthlyExpenses?: number[];
  extraMonthlyRevenue?: number[];
  monthlyShiftAttendances?: number[];
  monthlyPrivateAttendances?: number[];
}

type ChartRow = {
  month: string;
  ganhos: number;
  ganhosPlantao: number;
  particulares: number;
  gastos: number;
  plantoes: number;
  atendimentosPlantao: number;
  atendimentosParticular: number;
};

function parseValue(value: string | number): number {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  const parsed = Number(value.replace(/[^\d,.-]/g, '').replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function FinancialChart({
  shifts,
  extraMonthlyExpenses,
  extraMonthlyRevenue,
  monthlyShiftAttendances,
  monthlyPrivateAttendances,
}: FinancialChartProps) {
  const [data, setData] = useState<ChartRow[]>([]);
  const [chartType, setChartType] = useState<ChartType>('compare');

  useEffect(() => {
    if (!shifts) return;
    const monthlyMap: Record<
      string,
      { ganhos: number; gastos: number; plantoes: number }
    > = {};

    shifts.forEach((shift) => {
      const paymentDate =
        shift.paymentDate && !isNaN(new Date(shift.paymentDate).getTime())
          ? new Date(shift.paymentDate)
          : null;
      const shiftDate =
        shift.date && !isNaN(new Date(shift.date).getTime())
          ? new Date(shift.date)
          : null;

      if (paymentDate) {
        const key = `${paymentDate.getFullYear()}-${paymentDate.getMonth()}`;
        if (!monthlyMap[key]) {
          monthlyMap[key] = { ganhos: 0, gastos: 0, plantoes: 0 };
        }
        monthlyMap[key].ganhos += parseValue(shift.value);
      }

      if (shiftDate) {
        const key = `${shiftDate.getFullYear()}-${shiftDate.getMonth()}`;
        if (!monthlyMap[key]) {
          monthlyMap[key] = { ganhos: 0, gastos: 0, plantoes: 0 };
        }
        monthlyMap[key].plantoes += 1;
        monthlyMap[key].gastos += Number(shift.expensesTotal || 0);
      }
    });

    const currentYear = new Date().getFullYear();
    const fullData: ChartRow[] = [];
    for (let month = 0; month < 12; month++) {
      const key = `${currentYear}-${month}`;
      const personal = extraMonthlyExpenses?.[month] ?? 0;
      const particulares = extraMonthlyRevenue?.[month] ?? 0;
      const ganhosPlantao = monthlyMap[key]?.ganhos || 0;
      fullData.push({
        month: months[month],
        ganhos: ganhosPlantao + particulares,
        ganhosPlantao,
        particulares,
        gastos: (monthlyMap[key]?.gastos || 0) + personal,
        plantoes: monthlyMap[key]?.plantoes || 0,
        atendimentosPlantao: monthlyShiftAttendances?.[month] ?? 0,
        atendimentosParticular: monthlyPrivateAttendances?.[month] ?? 0,
      });
    }
    setData(fullData);
  }, [
    shifts,
    extraMonthlyExpenses,
    extraMonthlyRevenue,
    monthlyShiftAttendances,
    monthlyPrivateAttendances,
  ]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const tabClass = (active: boolean) =>
    `px-3 py-1 rounded-md text-sm font-medium focus:outline-none transition-colors ${active
      ? 'bg-card shadow-soft text-primary'
      : 'text-muted-foreground hover:text-foreground'
    }`;

  return (
    <Card className="col-span-1 md:col-span-2 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between pb-2 gap-2 flex-wrap">
        <CardTitle>Visão financeira</CardTitle>
        <div className="flex bg-muted rounded-md p-1 flex-wrap">
          <Button variant="ghost" size="sm"
            className={tabClass(chartType === 'compare')}
            onClick={() => setChartType('compare')}
            type="button"
          >
            Comparativo
          </Button>
          <Button variant="ghost" size="sm"
            className={tabClass(chartType === 'revenue')}
            onClick={() => setChartType('revenue')}
            type="button"
          >
            Ganhos
          </Button>
          <Button variant="ghost" size="sm"
            className={tabClass(chartType === 'expenses')}
            onClick={() => setChartType('expenses')}
            type="button"
          >
            Gastos
          </Button>
          <Button variant="ghost" size="sm"
            className={tabClass(chartType === 'shifts')}
            onClick={() => setChartType('shifts')}
            type="button"
          >
            Plantões
          </Button>
          <Button variant="ghost" size="sm"
            className={tabClass(chartType === 'attendances')}
            onClick={() => setChartType('attendances')}
            type="button"
          >
            Atendimentos
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {(chartType === 'compare' || chartType === 'revenue' || chartType === 'expenses') && (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart
              data={data}
              margin={{ top: 10, right: 30, left: 24, bottom: 0 }}
            >
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={formatCurrency} width={80} />
              <Tooltip
                formatter={(value: number, name: string) => [formatCurrency(value), name]}
                labelFormatter={(label) => `Mês: ${label}`}
              />
              <Legend />
              {chartType === 'compare' && (
                <Area
                  type="monotone"
                  dataKey="ganhos"
                  name="Ganhos"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1) / 0.08)"
                  strokeWidth={2}
                  activeDot={{ r: 8 }}
                />
              )}
              {chartType === 'revenue' && (
                <Area
                  type="monotone"
                  dataKey="ganhosPlantao"
                  name="Plantões"
                  stackId="revenue"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1) / 0.12)"
                  strokeWidth={2}
                  activeDot={{ r: 8 }}
                />
              )}
              {chartType === 'revenue' && (
                <Area
                  type="monotone"
                  dataKey="particulares"
                  name="Consultas particulares"
                  stackId="revenue"
                  stroke="hsl(var(--chart-2))"
                  fill="hsl(var(--chart-2) / 0.12)"
                  strokeWidth={2}
                  activeDot={{ r: 8 }}
                />
              )}
              {(chartType === 'compare' || chartType === 'expenses') && (
                <Area
                  type="monotone"
                  dataKey="gastos"
                  name="Gastos"
                  stroke="hsl(var(--chart-3))"
                  fill="hsl(var(--chart-3) / 0.08)"
                  strokeWidth={2}
                  activeDot={{ r: 8 }}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        )}

        {chartType === 'shifts' && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value: number) => [`${value} plantões`, 'Quantidade']}
                labelFormatter={(label) => `Mês: ${label}`}
              />
              <Legend />
              <Bar
                dataKey="plantoes"
                name="Quantidade de plantões"
                fill="hsl(var(--chart-4))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}

        {chartType === 'attendances' && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip
                formatter={(value: number, name: string) => [`${value} atendimentos`, name]}
                labelFormatter={(label) => `Mês: ${label}`}
              />
              <Legend />
              <Bar
                dataKey="atendimentosPlantao"
                name="Em plantão"
                stackId="attendances"
                fill="hsl(var(--chart-4))"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="atendimentosParticular"
                name="Consulta particular"
                stackId="attendances"
                fill="hsl(var(--chart-2))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
