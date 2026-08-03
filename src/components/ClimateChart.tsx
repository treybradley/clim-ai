import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import type { ForecastPoint } from "@/types/weather";

type ClimateChartPoint = Pick<ForecastPoint, "date" | "label" | "temperature" | "rainProbability">;
type ClimateChartProps = { data: ClimateChartPoint[] };

function conditionLine(point: ClimateChartPoint): string {
  if (point.rainProbability >= 55) return "Likely precip window";
  if (point.rainProbability >= 35) return "Scattered showers possible";
  if (point.temperature >= 92) return "Heat stress elevated";
  if (point.temperature <= 70) return "Cooler air mass";
  return "Mostly settled pattern";
}

export function ClimateChart({ data }: ClimateChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const hoveredRef = useRef<number | null>(null);

  useEffect(() => {
    const svgEl = svgRef.current;
    const svg = d3.select(svgEl);
    svg.selectAll("*").remove();
    if (!svgEl || data.length === 0) return;

    const width = 760;
    const height = 168;
    const margin = { top: 14, right: 20, bottom: 28, left: 34 };
    const x = d3
      .scalePoint<string>()
      .domain(data.map((point) => point.label))
      .range([margin.left, width - margin.right])
      .padding(0.5);
    const temps = data.map((point) => point.temperature);
    const y = d3
      .scaleLinear()
      .domain([Math.min(...temps) - 4, Math.max(...temps) + 4])
      .range([height - margin.bottom, margin.top]);
    const rain = d3.scaleLinear().domain([0, 100]).range([0, 44]);
    const line = d3
      .line<ClimateChartPoint>()
      .x((point) => x(point.label) ?? 0)
      .y((point) => y(point.temperature))
      .curve(d3.curveMonotoneX);

    svg.attr("viewBox", `0 0 ${width} ${height}`).attr("preserveAspectRatio", "none");

    svg
      .append("g")
      .selectAll("line")
      .data([0, 0.5, 1])
      .join("line")
      .attr("x1", margin.left)
      .attr("x2", width - margin.right)
      .attr("y1", (value) => margin.top + value * (height - margin.top - margin.bottom))
      .attr("y2", (value) => margin.top + value * (height - margin.top - margin.bottom))
      .attr("stroke", "#dfe8ed")
      .attr("stroke-dasharray", "3 5");

    const bars = svg
      .append("g")
      .attr("class", "bars")
      .selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", (point) => (x(point.label) ?? 0) - 12)
      .attr("y", (point) => height - margin.bottom - rain(point.rainProbability))
      .attr("width", 24)
      .attr("height", (point) => rain(point.rainProbability))
      .attr("rx", 4)
      .attr("fill", "#b9d8e5")
      .attr("opacity", 0.72);

    const tempLine = svg
      .append("path")
      .datum(data)
      .attr("class", "temp-line")
      .attr("d", line)
      .attr("fill", "none")
      .attr("stroke", "#2778bc")
      .attr("stroke-width", 3)
      .attr("stroke-linecap", "round");

    const guide = svg
      .append("line")
      .attr("class", "guide")
      .attr("y1", margin.top)
      .attr("y2", height - margin.bottom)
      .attr("stroke", "#8fb7cd")
      .attr("stroke-dasharray", "3 4")
      .attr("stroke-width", 1)
      .attr("opacity", 0);

    const dots = svg
      .append("g")
      .attr("class", "dots")
      .selectAll("circle")
      .data(data)
      .join("circle")
      .attr("cx", (point) => x(point.label) ?? 0)
      .attr("cy", (point) => y(point.temperature))
      .attr("r", 4)
      .attr("fill", "#fff")
      .attr("stroke", "#2778bc")
      .attr("stroke-width", 2);

    const labels = svg
      .append("g")
      .attr("class", "labels")
      .selectAll("text")
      .data(data)
      .join("text")
      .attr("x", (point) => x(point.label) ?? 0)
      .attr("y", height - 6)
      .attr("text-anchor", "middle")
      .attr("font-size", 11)
      .attr("font-family", "Roboto Mono, monospace")
      .attr("fill", "#78909e")
      .text((point) => point.label);

    const applyHover = (index: number | null) => {
      hoveredRef.current = index;
      setHovered(index);
      bars.attr("opacity", (_, i) => (index === null || index === i ? 0.72 : 0.28));
      tempLine.attr("opacity", index === null ? 1 : 0.45);
      dots
        .attr("r", (_, i) => (index === i ? 6 : 4))
        .attr("opacity", (_, i) => (index === null || index === i ? 1 : 0.35));
      labels
        .attr("font-weight", (_, i) => (index === i ? 600 : 400))
        .attr("fill", (_, i) => (index === i ? "#14283b" : "#78909e"));
      if (index === null) {
        guide.attr("opacity", 0);
      } else {
        const cx = x(data[index].label) ?? 0;
        guide.attr("x1", cx).attr("x2", cx).attr("opacity", 1);
      }
    };

    svg
      .append("g")
      .selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", (point) => (x(point.label) ?? 0) - (x.step() ?? 40) / 2)
      .attr("y", margin.top)
      .attr("width", x.step() ?? 40)
      .attr("height", height - margin.top - margin.bottom)
      .attr("fill", "transparent")
      .style("cursor", "crosshair")
      .on("pointerenter", (_, point) => applyHover(data.indexOf(point)))
      .on("pointermove", (_, point) => applyHover(data.indexOf(point)));

    svg.on("pointerleave", () => applyHover(null));

    return () => {
      svg.on("pointerleave", null);
      svg.selectAll("*").remove();
    };
  }, [data]);

  const active = hovered !== null ? data[hovered] : null;
  const tooltipLeft = hovered !== null ? `${((hovered + 0.5) / data.length) * 100}%` : "50%";

  return (
    <div className="relative mt-5 h-[210px] w-full rounded-xl border border-white/60 bg-white/45 p-3 backdrop-blur-sm">
      <div className="mb-1 flex items-center justify-between px-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#8499a5]">
        <span>5-day forecast</span>
        <span className="font-medium normal-case tracking-normal text-[#9aafbb]">
          Temp °F · Rain %
        </span>
      </div>
      <svg
        ref={svgRef}
        className="h-[168px] w-full"
        role="img"
        aria-label="Five-day temperature and rain probability chart"
      />
      {active && (
        <div
          className="pointer-events-none absolute top-9 z-10 min-w-[132px] -translate-x-1/2 rounded-lg border border-white/80 bg-[#14283b]/92 px-2.5 py-2 text-white shadow-[0_10px_24px_rgba(20,40,59,.22)] backdrop-blur-md"
          style={{ left: tooltipLeft }}
        >
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#a8c9d9]">
            {active.label}
          </p>
          <p className="mt-1 font-mono text-[15px] font-semibold tracking-[-0.03em]">
            {active.temperature}°F
          </p>
          <p className="mt-0.5 text-[10px] text-[#c5d8e3]">
            {active.rainProbability}% rain · {conditionLine(active)}
          </p>
        </div>
      )}
    </div>
  );
}
