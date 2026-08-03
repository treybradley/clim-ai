import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { Globe2 } from "lucide-react";
import { GlassPanel } from "@/components/GlassPanel";
import type { WeatherResponse } from "@/types/weather";

type ClimateFeedPanelProps = {
  weather: WeatherResponse;
  clock: string;
};

export function ClimateFeedPanel({ weather, clock }: ClimateFeedPanelProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [chartSize, setChartSize] = useState({ width: 320, height: 56 });
  const { current, forecast } = weather;
  const active = hovered !== null ? forecast[hovered] : null;

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const syncSize = () => {
      const rect = svgEl.getBoundingClientRect();
      const next = {
        width: Math.max(180, Math.round(rect.width)),
        height: Math.max(40, Math.round(rect.height)),
      };
      setChartSize((prev) =>
        prev.width === next.width && prev.height === next.height ? prev : next,
      );
    };

    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(svgEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();
    if (forecast.length === 0) return;

    // Match viewBox to the rendered pixel box so circles stay circular
    // under preserveAspectRatio="none".
    const { width, height } = chartSize;
    const margin = { top: 8, right: 10, bottom: 8, left: 10 };
    const x = d3
      .scalePoint<string>()
      .domain(forecast.map((point) => point.label))
      .range([margin.left, width - margin.right])
      .padding(0.4);
    const temps = forecast.map((point) => point.temperature);
    const y = d3
      .scaleLinear()
      .domain([Math.min(...temps) - 2, Math.max(...temps) + 2])
      .range([height - margin.bottom, margin.top]);
    const line = d3
      .line<(typeof forecast)[number]>()
      .x((point) => x(point.label) ?? 0)
      .y((point) => y(point.temperature))
      .curve(d3.curveMonotoneX);

    svg.attr("viewBox", `0 0 ${width} ${height}`).attr("preserveAspectRatio", "none");

    svg
      .append("path")
      .datum(forecast)
      .attr("d", line)
      .attr("fill", "none")
      .attr("stroke", "#2778bc")
      .attr("stroke-width", 2)
      .attr("stroke-linecap", "round");

    const dots = svg
      .append("g")
      .selectAll("circle")
      .data(forecast)
      .join("circle")
      .attr("cx", (point) => x(point.label) ?? 0)
      .attr("cy", (point) => y(point.temperature))
      .attr("r", 3)
      .attr("fill", "#fff")
      .attr("stroke", "#2778bc")
      .attr("stroke-width", 1.5);

    const applyHover = (index: number | null) => {
      setHovered(index);
      dots
        .attr("r", (_, i) => (index === i ? 4.5 : 3))
        .attr("fill", (_, i) => (index === i ? "#2778bc" : "#fff"));
    };

    svg
      .append("g")
      .selectAll("rect")
      .data(forecast)
      .join("rect")
      .attr("x", (point) => (x(point.label) ?? 0) - (x.step() ?? 40) / 2)
      .attr("y", 0)
      .attr("width", x.step() ?? 40)
      .attr("height", height)
      .attr("fill", "transparent")
      .style("cursor", "crosshair")
      .on("pointerenter", (_, point) => applyHover(forecast.indexOf(point)))
      .on("pointermove", (_, point) => applyHover(forecast.indexOf(point)));

    svg.on("pointerleave", () => applyHover(null));

    return () => {
      svg.on("pointerleave", null);
      svg.selectAll("*").remove();
    };
  }, [forecast, chartSize]);

  return (
    <GlassPanel className="p-5 sm:col-span-2">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg bg-[#dceef5]/80 text-[#2778bc]">
            <Globe2 className="size-4" />
          </span>
          <div>
            <p className="text-[13px] font-semibold">Sample climate data</p>
            <p className="mt-0.5 text-[11px] text-[#78909e]">
              {current.location} · updated {clock}
            </p>
          </div>
        </div>
        <span className="rounded-md bg-white/60 px-2 py-1 font-mono text-[10px] font-medium text-[#587083]">
          STA-{current.location.slice(0, 3).toUpperCase()}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: "Temp", value: `${current.temperature}°F` },
          { label: "Humidity", value: `${current.humidity}%` },
          { label: "Wind", value: `${current.windSpeed} mph` },
          { label: "Precip", value: `${forecast[0]?.rainProbability ?? 0}%` },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-white/70 bg-white/55 px-2.5 py-2"
          >
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#8499a5]">
              {metric.label}
            </p>
            <p className="mt-1 font-mono text-[16px] font-semibold tracking-[-0.03em] text-[#14283b]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="relative mt-4 rounded-lg border border-[#d8e6ec]/90 bg-white/50 px-2 py-2">
        <div className="mb-1 flex items-center justify-between px-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#8499a5]">
          <span>5-day temp</span>
          <span className="font-mono font-medium normal-case tracking-normal text-[#657f8e]">
            {active
              ? `${active.label} ${active.temperature}°F · ${active.rainProbability}% rain`
              : current.description}
          </span>
        </div>
        <svg
          ref={svgRef}
          className="h-14 w-full"
          role="img"
          aria-label="Five-day temperature sparkline"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {["HRRR", "NAM", "GFS", "alerts"].map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-[#d7e4ea] bg-white/70 px-2 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.08em] text-[#5d7485]"
          >
            {tag}
          </span>
        ))}
      </div>
    </GlassPanel>
  );
}
