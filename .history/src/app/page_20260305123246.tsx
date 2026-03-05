"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { DemoChart } from "@/components/demo-chart";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Projeto Next.js
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Com Tailwind CSS, shadcn/ui e ECharts
          </p>
        </div>

        {/* Alert */}
        <Alert className="mb-8 border-blue-500 bg-blue-50 dark:bg-blue-950 dark:border-blue-700">
          <AlertDescription className="text-blue-900 dark:text-blue-200">
            ✅ Todos os componentes do shadcn foram instalados com sucesso!
          </AlertDescription>
        </Alert>

        {/* Tabs */}
        <Tabs defaultValue="components" className="mb-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="components">Componentes</TabsTrigger>
            <TabsTrigger value="chart">Gráfico</TabsTrigger>
            <TabsTrigger value="info">Informações</TabsTrigger>
          </TabsList>

          {/* Componentes Tab */}
          <TabsContent value="components" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Componentes Instalados</CardTitle>
                <CardDescription>
                  Todos os componentes do shadcn/ui estão disponíveis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    "Button",
                    "Card",
                    "Dialog",
                    "Dropdown Menu",
                    "Tabs",
                    "Sidebar",
                    "Form",
                    "Table",
                    "Select",
                    "Checkbox",
                    "Radio Group",
                    "Tooltip",
                    "Progress",
                    "Slider",
                    "Switch",
                    "Input",
                    "Textarea",
                    "Badge",
                    "Alert",
                    "Calendar",
                    "Carousel",
                    "Pagination",
                  ].map((component) => (
                    <Badge key={component} variant="secondary" className="px-3 py-2">
                      {component}
                    </Badge>
                  ))}
                </div>

                <div className="pt-6 flex gap-4">
                  <Button variant="default">Padrão</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destrutivo</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Chart Tab */}
          <TabsContent value="chart">
            <Card>
              <CardHeader>
                <CardTitle>Gráfico com ECharts</CardTitle>
                <CardDescription>
                  Exemplo de visualização com echarts-for-react
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DemoChart />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Info Tab */}
          <TabsContent value="info">
            <Card>
              <CardHeader>
                <CardTitle>Informações do Projeto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                    Tecnologias Instaladas:
                  </h3>
                  <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-1">
                    <li>Next.js 16+ com App Router</li>
                    <li>TypeScript</li>
                    <li>Tailwind CSS v4</li>
                    <li>shadcn/ui (46+ componentes)</li>
                    <li>ECharts + echarts-for-react</li>
                    <li>ESLint</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                    Como começar:
                  </h3>
                  <ol className="list-decimal list-inside text-slate-700 dark:text-slate-300 space-y-1">
                    <li>Execute <code className="bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded">npm run dev</code></li>
                    <li>Abra <code className="bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded">http://localhost:3000</code></li>
                    <li>Comece a criar seus componentes!</li>
                  </ol>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                    Estrutura de Pastas:
                  </h3>
                  <pre className="bg-slate-200 dark:bg-slate-800 p-3 rounded text-xs overflow-auto text-slate-900 dark:text-slate-100">
{`src/
  ├── app/
  │   ├── layout.tsx
  │   └── page.tsx
  ├── components/
  │   ├── ui/         (componentes shadcn)
  │   └── demo-chart.tsx
  ├── hooks/
  ├── lib/
  └── globals.css`}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="text-center text-sm text-slate-600 dark:text-slate-400 pt-8 border-t border-slate-200 dark:border-slate-800">
          <p>Pronto para começar seu projeto! 🚀</p>
        </div>
      </div>
    </main>
  );
}
