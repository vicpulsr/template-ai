"use client";

import React from "react";
import ReactECharts from "echarts-for-react";

export function DemoChart() {
  const option = {
    title: {
      text: "Gráfico de Exemplo",
    },
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["Vendas", "Custos"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "Vendas",
        data: [120, 132, 101, 134, 90, 230],
        type: "line",
        smooth: true,
      },
      {
        name: "Custos",
        data: [220, 182, 191, 234, 290, 330],
        type: "line",
        smooth: true,
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: "400px" }} />;
}
