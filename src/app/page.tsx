"use client";

import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  CircleDollarSign,
  Download,
  Filter,
  Layers,
  Lock,
  MapPin,
  Radar,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useMemo, useState } from "react";

type View = "explorar" | "evaluar" | "resultado" | "watchlist" | "precios" | "metodologia";
type Metric = "rent" | "sale" | "cap" | "vacancy" | "active";

const money = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 0 });

const zones = [
  {
    id: "LIM-R8-781A",
    district: "Miraflores",
    anchor: "Av. Pardo / Larco",
    rent: 98,
    sale: 14800,
    cap: 7.6,
    vacancy: 26,
    active: 142,
    confidence: "Alta",
    color: "#2171b5",
    x: 20,
    y: 22,
  },
  {
    id: "LIM-R8-8A02",
    district: "San Isidro",
    anchor: "Camino Real",
    rent: 112,
    sale: 17100,
    cap: 7.2,
    vacancy: 31,
    active: 119,
    confidence: "Alta",
    color: "#08306b",
    x: 38,
    y: 18,
  },
  {
    id: "LIM-R8-42BC",
    district: "Surquillo",
    anchor: "Angamos / Aviacion",
    rent: 74,
    sale: 9200,
    cap: 8.9,
    vacancy: 38,
    active: 88,
    confidence: "Media",
    color: "#6baed6",
    x: 53,
    y: 35,
  },
  {
    id: "LIM-R8-71D3",
    district: "La Molina",
    anchor: "Av. La Molina",
    rent: 63,
    sale: 8300,
    cap: 8.2,
    vacancy: 44,
    active: 64,
    confidence: "Media",
    color: "#c6dbef",
    x: 70,
    y: 28,
  },
  {
    id: "LIM-R8-39EF",
    district: "Barranco",
    anchor: "Jiron Union",
    rent: 86,
    sale: 12100,
    cap: 7.8,
    vacancy: 29,
    active: 53,
    confidence: "Alta",
    color: "#2171b5",
    x: 29,
    y: 53,
  },
  {
    id: "LIM-R8-66A1",
    district: "Lince",
    anchor: "Arenales / Canevaro",
    rent: 69,
    sale: 8900,
    cap: 8.5,
    vacancy: 35,
    active: 96,
    confidence: "Media",
    color: "#6baed6",
    x: 49,
    y: 60,
  },
  {
    id: "LIM-R8-992C",
    district: "San Miguel",
    anchor: "La Marina",
    rent: 58,
    sale: 7800,
    cap: 8.1,
    vacancy: 52,
    active: 72,
    confidence: "Media",
    color: "#c6dbef",
    x: 16,
    y: 68,
  },
  {
    id: "LIM-R8-100D",
    district: "Chorrillos",
    anchor: "Guardia Civil",
    rent: 43,
    sale: 6100,
    cap: 7.7,
    vacancy: 69,
    active: 31,
    confidence: "Baja",
    color: "#d8dee6",
    x: 64,
    y: 72,
  },
];

const trend = [
  { month: "Ago", rent: 71 },
  { month: "Set", rent: 73 },
  { month: "Oct", rent: 72 },
  { month: "Nov", rent: 76 },
  { month: "Dic", rent: 78 },
  { month: "Ene", rent: 79 },
  { month: "Feb", rent: 82 },
  { month: "Mar", rent: 84 },
  { month: "Abr", rent: 83 },
  { month: "May", rent: 86 },
  { month: "Jun", rent: 89 },
  { month: "Jul", rent: 91 },
];

const categories = [
  { name: "Farmacias", score: 92 },
  { name: "Cafeterias", score: 81 },
  { name: "Minimarkets", score: 74 },
  { name: "Clinicas dentales", score: 66 },
  { name: "Dark kitchens", score: 58 },
  { name: "Servicios financieros", score: 51 },
];

const comps = [
  { type: "Alquiler", area: 64, price: 6200, distance: 180, age: 18, sim: 94, source: "Broker CSV" },
  { type: "Alquiler", area: 58, price: 5400, distance: 260, age: 31, sim: 89, source: "Portal feed" },
  { type: "Venta", area: 72, price: 905000, distance: 340, age: 45, sim: 86, source: "Broker CSV" },
  { type: "Alquiler", area: 80, price: 6900, distance: 410, age: 62, sim: 78, source: "Portal feed" },
  { type: "Venta", area: 55, price: 690000, distance: 520, age: 88, sim: 73, source: "CSV aliado" },
  { type: "Alquiler", area: 49, price: 4250, distance: 640, age: 29, sim: 71, source: "Portal feed" },
  { type: "Venta", area: 92, price: 1030000, distance: 780, age: 117, sim: 64, source: "Broker CSV" },
];

const watchlist = [
  { name: "Local Angamos 64m2", address: "Av. Angamos Este 1120, Surquillo", rent: 5180, delta: 4.2, vacancy: "Medio" },
  { name: "Esquina Pardo", address: "Av. Pardo 540, Miraflores", rent: 8750, delta: 2.1, vacancy: "Bajo" },
  { name: "La Marina retail", address: "Av. La Marina 2810, San Miguel", rent: 4620, delta: -3.8, vacancy: "Medio" },
];

function AppShell() {
  const [view, setView] = useState<View>("explorar");
  const [selectedMetric, setSelectedMetric] = useState<Metric>("cap");
  const [selectedZone, setSelectedZone] = useState(zones[2]);
  const [area, setArea] = useState(64);
  const [askingPrice, setAskingPrice] = useState(720000);
  const [rentSensitivity, setRentSensitivity] = useState(0);
  const [vacancyMonths, setVacancyMonths] = useState(2.5);
  const [isSaved, setIsSaved] = useState(false);

  const analysis = useMemo(() => {
    const baseRentM2 = selectedZone.rent * 0.96 * 1.12;
    const midpoint = Math.round(baseRentM2 * area);
    const low = Math.round(midpoint * 0.86);
    const high = Math.round(midpoint * 1.14);
    const adjustedRent = midpoint * (1 + rentSensitivity / 100);
    const annualCollected = adjustedRent * (12 - vacancyMonths);
    const grossYield = (annualCollected / askingPrice) * 100;
    const netYield = grossYield * 0.82;

    return { midpoint, low, high, adjustedRent, grossYield, netYield };
  }, [area, askingPrice, rentSensitivity, selectedZone.rent, vacancyMonths]);

  return (
    <main className="min-h-screen">
      <TopNav setView={setView} view={view} />
      {view === "explorar" && (
        <Explorer
          metric={selectedMetric}
          selectedZone={selectedZone}
          setMetric={setSelectedMetric}
          setSelectedZone={setSelectedZone}
          setView={setView}
        />
      )}
      {view === "evaluar" && (
        <Evaluate
          area={area}
          askingPrice={askingPrice}
          selectedZone={selectedZone}
          setArea={setArea}
          setAskingPrice={setAskingPrice}
          setSelectedZone={setSelectedZone}
          setView={setView}
        />
      )}
      {view === "resultado" && (
        <Result
          analysis={analysis}
          area={area}
          askingPrice={askingPrice}
          isSaved={isSaved}
          rentSensitivity={rentSensitivity}
          selectedZone={selectedZone}
          setIsSaved={setIsSaved}
          setRentSensitivity={setRentSensitivity}
          setVacancyMonths={setVacancyMonths}
          vacancyMonths={vacancyMonths}
        />
      )}
      {view === "watchlist" && <Watchlist />}
      {view === "precios" && <Pricing />}
      {view === "metodologia" && <Methodology />}
    </main>
  );
}

function TopNav({ setView, view }: { setView: (view: View) => void; view: View }) {
  const items: { id: View; label: string }[] = [
    { id: "explorar", label: "Explorar" },
    { id: "evaluar", label: "Evaluar" },
    { id: "watchlist", label: "Watchlist" },
    { id: "precios", label: "Precios" },
    { id: "metodologia", label: "Metodologia" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <button className="flex items-center gap-3 focus-ring" onClick={() => setView("explorar")}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0f766e] text-white">
            <Building2 size={21} />
          </span>
          <span>
            <span className="block text-left text-base font-semibold">LocalRentIQ</span>
            <span className="block text-left text-xs text-slate-500">Commercial Asset Finder</span>
          </span>
        </button>
        <nav className="hidden items-center gap-1 md:flex">
          {items.map((item) => (
            <button
              className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                view === item.id ? "bg-teal-50 text-[#0f766e]" : "text-slate-600 hover:bg-slate-100"
              }`}
              key={item.id}
              onClick={() => setView(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            className="hidden rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:inline-flex"
            onClick={() => setView("precios")}
          >
            Pro
          </button>
          <button
            className="rounded-md bg-[#0f766e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#115e59]"
            onClick={() => setView("evaluar")}
          >
            Evaluar local
          </button>
        </div>
      </div>
    </header>
  );
}

function Explorer({
  metric,
  selectedZone,
  setMetric,
  setSelectedZone,
  setView,
}: {
  metric: Metric;
  selectedZone: (typeof zones)[number];
  setMetric: (metric: Metric) => void;
  setSelectedZone: (zone: (typeof zones)[number]) => void;
  setView: (view: View) => void;
}) {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      <div className="absolute inset-0 map-grid bg-[#dcece7]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_45%_40%,rgba(255,255,255,0.15),transparent_20rem)]" />

      <div className="absolute left-4 right-4 top-4 z-10 flex flex-col gap-3 lg:left-6 lg:right-6 lg:flex-row lg:items-center">
        <div className="glass flex min-h-14 flex-1 items-center gap-3 rounded-lg border border-white/70 px-4 shadow-sm">
          <Search className="text-slate-500" size={19} />
          <input
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
            placeholder="Buscar direccion, distrito o micro-zona"
            defaultValue="Av. Angamos Este, Surquillo"
          />
        </div>
        <div className="glass flex items-center gap-2 rounded-lg border border-white/70 p-2 shadow-sm">
          <MetricSelect metric={metric} setMetric={setMetric} />
          <button className="flex h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700">
            <Filter size={16} /> Filtros
          </button>
          <button className="flex h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700">
            <Layers size={16} /> H3 res 8
          </button>
        </div>
      </div>

      <div className="absolute inset-0 top-24">
        {zones.map((zone) => (
          <button
            aria-label={`Seleccionar ${zone.district}`}
            className={`hex absolute h-28 w-32 border-4 border-white/65 shadow-lg transition hover:scale-105 ${
              zone.id === selectedZone.id ? "ring-4 ring-[#0f766e]/25" : ""
            }`}
            key={zone.id}
            onClick={() => setSelectedZone(zone)}
            style={{
              left: `${zone.x}%`,
              top: `${zone.y}%`,
              background: metric === "vacancy" ? vacancyColor(zone.vacancy) : zone.color,
              opacity: zone.confidence === "Baja" ? 0.78 : 0.94,
            }}
          >
            <span className="flex h-full flex-col items-center justify-center text-white drop-shadow">
              <span className="text-xs font-semibold">{zone.district}</span>
              <span className="tabular text-lg font-bold">{metricValue(zone, metric)}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="absolute bottom-5 left-5 z-10 hidden w-72 rounded-lg border border-slate-200 bg-white p-4 shadow-lg md:block">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold">Cuantiles de mercado</p>
          <span className="text-xs text-slate-500">Lima, Jul 2026</span>
        </div>
        <div className="grid grid-cols-5 overflow-hidden rounded-md">
          {["#f7fbff", "#c6dbef", "#6baed6", "#2171b5", "#08306b"].map((color) => (
            <div className="h-3" key={color} style={{ background: color }} />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-slate-500">
          <span>Bajo</span>
          <span>Alto</span>
        </div>
      </div>

      <ZoneSheet selectedZone={selectedZone} setView={setView} />
    </section>
  );
}

function MetricSelect({ metric, setMetric }: { metric: Metric; setMetric: (metric: Metric) => void }) {
  return (
    <label className="relative">
      <select
        className="h-10 appearance-none rounded-md border border-slate-200 bg-white pl-3 pr-9 text-sm font-medium text-slate-800 outline-none"
        onChange={(event) => setMetric(event.target.value as Metric)}
        value={metric}
      >
        <option value="rent">Renta S/m2</option>
        <option value="sale">Venta S/m2</option>
        <option value="cap">Cap rate</option>
        <option value="vacancy">Vacancia</option>
        <option value="active">Avisos activos</option>
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-3 text-slate-500" size={16} />
    </label>
  );
}

function ZoneSheet({ selectedZone, setView }: { selectedZone: (typeof zones)[number]; setView: (view: View) => void }) {
  return (
    <aside className="absolute bottom-0 right-0 top-24 z-20 w-full overflow-auto rounded-t-2xl border-l border-slate-200 bg-white shadow-2xl md:bottom-0 md:top-0 md:w-[430px] md:rounded-none">
      <div className="sticky top-0 border-b border-slate-200 bg-white p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0f766e]">Micro-zona seleccionada</p>
        <h1 className="mt-2 text-2xl font-semibold">{selectedZone.district}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {selectedZone.anchor} · {selectedZone.id} · Confianza {selectedZone.confidence}
        </p>
      </div>
      <div className="space-y-5 p-5">
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Renta/m2" value={`S/ ${selectedZone.rent}`} icon={<CircleDollarSign size={18} />} />
          <StatCard label="Venta/m2" value={`S/ ${number.format(selectedZone.sale)}`} icon={<Store size={18} />} />
          <StatCard label="Cap rate" value={`${selectedZone.cap}%`} icon={<TrendingUp size={18} />} />
          <StatCard label="Vacancia" value={riskLevel(selectedZone.vacancy)} icon={<AlertTriangle size={18} />} />
        </div>
        <div className="rounded-lg border border-slate-200 p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold">Tendencia renta/m2</p>
            <span className="flex items-center gap-1 text-sm font-medium text-emerald-600">
              <ArrowUpRight size={15} /> 8.1%
            </span>
          </div>
          <div className="h-44">
            <ResponsiveContainer height="100%" width="100%">
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="rent" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#0f766e" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#0f766e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="month" fontSize={11} tickLine={false} />
                <YAxis fontSize={11} tickLine={false} width={32} />
                <Tooltip />
                <Area dataKey="rent" fill="url(#rent)" stroke="#0f766e" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <DemandBars />
        <ComparableTable compact />
        <button
          className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0f766e] px-4 py-3 text-sm font-semibold text-white hover:bg-[#115e59]"
          onClick={() => setView("evaluar")}
        >
          <Calculator size={18} /> Evaluar un local aqui
        </button>
      </div>
    </aside>
  );
}

function Evaluate({
  area,
  askingPrice,
  selectedZone,
  setArea,
  setAskingPrice,
  setSelectedZone,
  setView,
}: {
  area: number;
  askingPrice: number;
  selectedZone: (typeof zones)[number];
  setArea: (value: number) => void;
  setAskingPrice: (value: number) => void;
  setSelectedZone: (zone: (typeof zones)[number]) => void;
  setView: (view: View) => void;
}) {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[minmax(0,760px)_1fr]">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0f766e]">Modo Evaluar</p>
        <h1 className="mt-2 text-3xl font-semibold">Analiza un local comercial</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Ingresa una direccion y caracteristicas del activo. El modelo usa comparables geoespaciales,
          ajuste lista-cierre y confianza por muestra.
        </p>

        <div className="mt-7 space-y-6">
          <Field label="Direccion">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-3">
              <MapPin className="text-[#0f766e]" size={18} />
              <input
                className="w-full outline-none"
                defaultValue={`Av. Angamos Este 1120, ${selectedZone.district}`}
              />
            </div>
          </Field>

          <div className="relative h-52 overflow-hidden rounded-xl border border-slate-200 map-grid bg-[#dcece7]">
            <div className="absolute left-[46%] top-[38%] flex h-12 w-12 items-center justify-center rounded-full bg-[#0f766e] text-white shadow-lg">
              <MapPin size={23} />
            </div>
            <div className="absolute bottom-3 left-3 rounded-md bg-white px-3 py-2 text-sm font-medium shadow">
              Pin ajustable · cobertura Lima Metropolitana
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Area techada">
              <input
                className="w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-[#0f766e]"
                max={5000}
                min={10}
                onChange={(event) => setArea(Number(event.target.value))}
                type="number"
                value={area}
              />
            </Field>
            <Field label="Frente en metros">
              <input className="w-full rounded-lg border border-slate-200 px-3 py-3 outline-none" defaultValue={6.5} />
            </Field>
            <Field label="Piso">
              <div className="grid grid-cols-3 rounded-lg border border-slate-200 p-1">
                {["Calle", "2do+", "Sotano"].map((item, index) => (
                  <button
                    className={`rounded-md px-3 py-2 text-sm font-medium ${
                      index === 0 ? "bg-[#0f766e] text-white" : "text-slate-600"
                    }`}
                    key={item}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Estado">
              <select className="w-full rounded-lg border border-slate-200 px-3 py-3 outline-none">
                <option>Bueno</option>
                <option>Estreno</option>
                <option>Remodelar</option>
              </select>
            </Field>
            <Field label="Distrito de referencia">
              <select
                className="w-full rounded-lg border border-slate-200 px-3 py-3 outline-none"
                onChange={(event) => setSelectedZone(zones.find((zone) => zone.id === event.target.value) ?? zones[2])}
                value={selectedZone.id}
              >
                {zones.map((zone) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.district}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Precio pedido">
              <input
                className="w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-[#0f766e]"
                onChange={(event) => setAskingPrice(Number(event.target.value))}
                type="number"
                value={askingPrice}
              />
            </Field>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Free incluye 2 evaluaciones/mes y 3 comparables visibles. Pro desbloquea PDF, screener y alertas.
          </div>

          <button
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0f766e] px-4 py-4 font-semibold text-white hover:bg-[#115e59]"
            onClick={() => setView("resultado")}
          >
            <Sparkles size={19} /> Calcular analisis
          </button>
        </div>
      </div>
      <SideBrief selectedZone={selectedZone} />
    </section>
  );
}

function Result({
  analysis,
  area,
  askingPrice,
  isSaved,
  rentSensitivity,
  selectedZone,
  setIsSaved,
  setRentSensitivity,
  setVacancyMonths,
  vacancyMonths,
}: {
  analysis: { midpoint: number; low: number; high: number; adjustedRent: number; grossYield: number; netYield: number };
  area: number;
  askingPrice: number;
  isSaved: boolean;
  rentSensitivity: number;
  selectedZone: (typeof zones)[number];
  setIsSaved: (value: boolean) => void;
  setRentSensitivity: (value: number) => void;
  setVacancyMonths: (value: number) => void;
  vacancyMonths: number;
}) {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 xl:grid-cols-[minmax(0,1fr)_360px]">
      <div className="space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0f766e]">Evaluacion ejecutada</p>
              <h1 className="mt-2 text-3xl font-semibold">Av. Angamos Este 1120, {selectedZone.district}</h1>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                {[`${area} m2`, "Piso calle", "Esquina", "Estado bueno", `n=${comps.length + 8}`].map((chip) => (
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-700" key={chip}>
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <ActionButton icon={<Save size={16} />} label={isSaved ? "Guardado" : "Guardar"} onClick={() => setIsSaved(true)} />
              <ActionButton icon={<Download size={16} />} label="PDF" />
              <ActionButton icon={<RefreshCw size={16} />} label="Re-ejecutar" />
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <HeroMetric
            detail={`Punto medio ${money.format(analysis.midpoint)}/mes`}
            icon={<CircleDollarSign size={22} />}
            label="Renta estimada"
            value={`${money.format(analysis.low)} - ${money.format(analysis.high)}`}
          />
          <HeroMetric
            detail={`Aprox. ${vacancyMonths.toFixed(1)} meses/ano equivalentes`}
            icon={<AlertTriangle size={22} />}
            label="Riesgo de vacancia"
            tone="amber"
            value={riskLevel(selectedZone.vacancy)}
          />
          <HeroMetric
            detail="1.1 pp sobre promedio Lima comercial"
            icon={<TrendingUp size={22} />}
            label="Cap rate zona"
            tone="green"
            value={`${selectedZone.cap}%`}
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="text-[#0f766e]" />
            <div>
              <h2 className="text-xl font-semibold">Simulador de yield</h2>
              <p className="text-sm text-slate-500">Ajustes client-side para negociar renta, vacancia y retorno.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_280px]">
            <div className="space-y-5">
              <Slider
                label="Sensibilidad de renta"
                max={20}
                min={-20}
                onChange={setRentSensitivity}
                suffix="%"
                value={rentSensitivity}
              />
              <Slider
                label="Meses de vacancia"
                max={6}
                min={0}
                onChange={setVacancyMonths}
                step={0.5}
                suffix=" meses"
                value={vacancyMonths}
              />
              <div className="grid gap-3 sm:grid-cols-3">
                <MiniAssumption label="Mantenimiento" value="5.0%" />
                <MiniAssumption label="Predial" value="1.2%" />
                <MiniAssumption label="Seguro" value="0.8%" />
              </div>
            </div>
            <div className="rounded-lg bg-slate-950 p-5 text-white">
              <p className="text-sm text-slate-300">Renta ajustada</p>
              <p className="tabular mt-1 text-3xl font-semibold">{money.format(analysis.adjustedRent)}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-slate-400">Yield bruto</p>
                  <p className="tabular text-2xl font-semibold">{analysis.grossYield.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Yield neto</p>
                  <p className="tabular text-2xl font-semibold">{analysis.netYield.toFixed(1)}%</p>
                </div>
              </div>
              <p className="mt-5 text-xs leading-5 text-slate-400">
                Precio pedido: {money.format(askingPrice)}. Supuestos editables cargados desde expenses_defaults.
              </p>
            </div>
          </div>
        </div>

        <ComparableTable />
        <DemandBars />
        <Narrative selectedZone={selectedZone} />
      </div>
      <aside className="sticky top-24 hidden h-[calc(100vh-7rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm xl:block">
        <div className="h-full map-grid bg-[#dcece7] p-4">
          <div className="relative h-full rounded-lg border border-white/80 bg-white/20">
            <div className="hex absolute left-[28%] top-[20%] h-52 w-60 bg-[#2171b5]/75" />
            <div className="absolute left-[45%] top-[40%] flex h-12 w-12 items-center justify-center rounded-full bg-[#0f766e] text-white shadow-lg">
              <MapPin />
            </div>
            {comps.slice(0, 6).map((comp, index) => (
              <span
                className={`absolute h-3 w-3 rounded-full ring-4 ring-white ${
                  comp.type === "Alquiler" ? "bg-emerald-500" : "bg-blue-600"
                }`}
                key={`${comp.source}-${index}`}
                style={{ left: `${24 + index * 9}%`, top: `${30 + (index % 3) * 13}%` }}
              />
            ))}
          </div>
        </div>
      </aside>
    </section>
  );
}

function Watchlist() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        kicker="Alertas semanales"
        subtitle="Locales guardados, cambios de mediana y nuevos comparables en radio de 800 m."
        title="Watchlist"
      />
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3" scope="col">Nombre</th>
              <th className="px-4 py-3" scope="col">Renta actual</th>
              <th className="px-4 py-3" scope="col">Delta</th>
              <th className="px-4 py-3" scope="col">Vacancia</th>
              <th className="px-4 py-3" scope="col">Alertas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {watchlist.map((row) => (
              <tr key={row.name}>
                <td className="px-4 py-4">
                  <p className="font-semibold">{row.name}</p>
                  <p className="text-slate-500">{row.address}</p>
                </td>
                <td className="tabular px-4 py-4 font-semibold">{money.format(row.rent)}</td>
                <td className={`px-4 py-4 font-semibold ${row.delta > 0 ? "text-emerald-600" : "text-red-600"}`}>
                  <span className="inline-flex items-center gap-1">
                    {row.delta > 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    {Math.abs(row.delta)}%
                  </span>
                </td>
                <td className="px-4 py-4">{row.vacancy}</td>
                <td className="px-4 py-4">
                  <button className="inline-flex items-center gap-2 rounded-md bg-teal-50 px-3 py-2 font-medium text-[#0f766e]">
                    <Bell size={16} /> Activas
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    { name: "Free", price: "S/ 0", features: ["2 evaluaciones/mes", "Mapa renta alquiler", "3 comparables visibles"] },
    { name: "Inversionista", price: "S/ 149", featured: true, features: ["Evaluaciones ilimitadas", "PDF por local", "Screener basico", "Alertas semanales"] },
    { name: "Broker", price: "S/ 249", features: ["Marca blanca PDF", "Export CSV", "3 asientos", "Screener avanzado"] },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        kicker="Monetizacion"
        subtitle="Planes alineados al PRD con Stripe Checkout, portal y webhooks idempotentes listos para conectar."
        title="Precios"
      />
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            className={`rounded-xl border p-6 shadow-sm ${
              plan.featured ? "border-[#0f766e] bg-[#0f766e] text-white" : "border-slate-200 bg-white"
            }`}
            key={plan.name}
          >
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="tabular mt-4 text-4xl font-semibold">{plan.price}</p>
            <p className={`mt-1 text-sm ${plan.featured ? "text-teal-50" : "text-slate-500"}`}>por mes</p>
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li className="flex items-center gap-2 text-sm" key={feature}>
                  <Check size={17} /> {feature}
                </li>
              ))}
            </ul>
            <button
              className={`mt-6 w-full rounded-md px-4 py-3 text-sm font-semibold ${
                plan.featured ? "bg-white text-[#0f766e]" : "bg-slate-950 text-white"
              }`}
            >
              Iniciar checkout
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function Methodology() {
  const steps = [
    ["Comparables", "Radio 400 a 1500 m, activos o menores a 180 dias, ponderados por distancia, area, piso, esquina y antiguedad."],
    ["Renta sostenible", "Mediana ponderada S/m2, rango p25-p75, ajuste lista-cierre 0.96 y multiplicadores calibrables."],
    ["Vacancia", "Dias en mercado, ratio oferta/stock, tendencia 6 meses y diversidad de rubros en score 0-100."],
    ["Cap rate", "Renta anual cerrada estimada sobre venta cerrada estimada por H3 res 8, heredando padre si falta muestra."],
  ];

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <PageHeader
        kicker="Transparencia"
        subtitle="Ningun numero deberia mostrarse sin n y confianza. Esta pagina publica ayuda a vender confianza y SEO."
        title="Metodologia"
      />
      <div className="space-y-4">
        {steps.map(([title, body], index) => (
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm" key={title}>
            <div className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 font-semibold text-[#0f766e]">
                {index + 1}
              </span>
              <div>
                <h2 className="text-lg font-semibold">{title}</h2>
                <p className="mt-1 text-slate-600">{body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-950 p-5 text-white">
        <p className="font-semibold">Disclaimer</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          LocalRentIQ no constituye asesoria de inversion ni tasacion oficial. Los resultados son estimaciones
          basadas en comparables, supuestos configurables y calidad de muestra disponible.
        </p>
      </div>
    </section>
  );
}

function ComparableTable({ compact = false }: { compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 p-4">
        <div>
          <h2 className="font-semibold">Comparables usados</h2>
          <p className="text-sm text-slate-500">Muestra visible con similitud y fuente.</p>
        </div>
        {!compact && (
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            <Lock size={13} /> Free ve 3
          </span>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3" scope="col">Sim</th>
              <th className="px-4 py-3" scope="col">Tipo</th>
              <th className="px-4 py-3" scope="col">m2</th>
              <th className="px-4 py-3" scope="col">S/m2</th>
              <th className="px-4 py-3" scope="col">Dist.</th>
              {!compact && <th className="px-4 py-3" scope="col">Fuente</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {comps.slice(0, compact ? 4 : comps.length).map((comp, index) => (
              <tr className={index > 2 && !compact ? "blur-[1.5px]" : ""} key={`${comp.type}-${index}`}>
                <td className="px-4 py-3">
                  <span className="rounded-md bg-teal-50 px-2 py-1 font-semibold text-[#0f766e]">{comp.sim}%</span>
                </td>
                <td className="px-4 py-3">{comp.type}</td>
                <td className="tabular px-4 py-3">{comp.area}</td>
                <td className="tabular px-4 py-3">{money.format(comp.price / comp.area)}</td>
                <td className="tabular px-4 py-3">{comp.distance} m</td>
                {!compact && <td className="px-4 py-3 text-slate-500">{comp.source}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DemandBars() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <Users className="text-[#0f766e]" size={18} />
        <h2 className="font-semibold">Demanda por rubro</h2>
      </div>
      <div className="h-48">
        <ResponsiveContainer height="100%" width="100%">
          <BarChart data={categories} layout="vertical" margin={{ left: 16 }}>
            <XAxis hide type="number" />
            <YAxis dataKey="name" fontSize={12} tickLine={false} type="category" width={118} />
            <Tooltip />
            <Bar dataKey="score" fill="#0f766e" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Narrative({ selectedZone }: { selectedZone: (typeof zones)[number] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <Radar className="text-[#0f766e]" />
        <h2 className="text-xl font-semibold">Narrativa Claude</h2>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Insight title="Tesis de inversion">
          {selectedZone.district} muestra cap rate por encima del promedio y demanda diversificada en rubros de
          conveniencia. El activo es defendible si se negocia renta de cierre y meses de gracia.
        </Insight>
        <Insight title="Riesgos">
          La muestra tiene sensibilidad a avisos de lista y rotacion de locales pequenos. Validar flujo peatonal por
          franja horaria antes de ofertar.
        </Insight>
        <Insight title="Que negociar">
          Buscar descuento de 4% a 7% sobre precio pedido, contrato minimo 3 anos y penalidad de salida escalonada.
        </Insight>
      </div>
    </div>
  );
}

function SideBrief({ selectedZone }: { selectedZone: (typeof zones)[number] }) {
  return (
    <aside className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold">Senales cercanas</h2>
        <div className="mt-4 grid gap-3">
          <StatLine icon={<Target size={18} />} label="Confianza" value={selectedZone.confidence} />
          <StatLine icon={<BarChart3 size={18} />} label="Comparables activos" value={String(selectedZone.active)} />
          <StatLine icon={<ShieldCheck size={18} />} label="Modelo" value="v0.7-demo" />
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
        <p className="text-sm text-slate-300">Loading esperado</p>
        <div className="mt-4 space-y-3 text-sm">
          {["Buscando comparables de alquiler", "Calculando riesgo de vacancia", "Estimando cap rate"].map((step) => (
            <div className="flex items-center gap-2" key={step}>
              <Check size={16} className="text-emerald-400" /> {step}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function Field({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

function HeroMetric({
  detail,
  icon,
  label,
  tone = "teal",
  value,
}: {
  detail: string;
  icon: React.ReactNode;
  label: string;
  tone?: "teal" | "amber" | "green";
  value: string;
}) {
  const toneClass = {
    amber: "bg-amber-50 text-amber-700",
    green: "bg-emerald-50 text-emerald-700",
    teal: "bg-teal-50 text-[#0f766e]",
  }[tone];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${toneClass}`}>{icon}</span>
      <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
      <p className="tabular mt-1 text-3xl font-semibold leading-tight">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{detail}</p>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <div className="flex items-center gap-2 text-[#0f766e]">{icon}</div>
      <p className="mt-3 text-xs text-slate-500">{label}</p>
      <p className="tabular mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}

function Slider({
  label,
  max,
  min,
  onChange,
  step = 1,
  suffix,
  value,
}: {
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  step?: number;
  suffix: string;
  value: number;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex justify-between text-sm font-medium">
        {label}
        <span className="tabular text-[#0f766e]">
          {value}
          {suffix}
        </span>
      </span>
      <input
        className="w-full accent-[#0f766e]"
        max={max}
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        step={step}
        type="range"
        value={value}
      />
    </label>
  );
}

function MiniAssumption({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="tabular font-semibold">{value}</p>
    </div>
  );
}

function ActionButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick?: () => void }) {
  return (
    <button
      className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
      onClick={onClick}
    >
      {icon} {label}
    </button>
  );
}

function Insight({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <p className="font-semibold">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{children}</p>
    </div>
  );
}

function StatLine({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
      <span className="flex items-center gap-2 text-sm text-slate-600">
        {icon} {label}
      </span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function PageHeader({ kicker, subtitle, title }: { kicker: string; subtitle: string; title: string }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0f766e]">{kicker}</p>
      <h1 className="mt-2 text-3xl font-semibold">{title}</h1>
      <p className="mt-2 max-w-2xl text-slate-600">{subtitle}</p>
    </div>
  );
}

function metricValue(zone: (typeof zones)[number], metric: Metric) {
  if (metric === "rent") return `S/ ${zone.rent}`;
  if (metric === "sale") return `S/ ${number.format(zone.sale)}`;
  if (metric === "cap") return `${zone.cap}%`;
  if (metric === "vacancy") return riskLevel(zone.vacancy);
  return number.format(zone.active);
}

function riskLevel(value: number) {
  if (value <= 33) return "Bajo";
  if (value <= 66) return "Medio";
  return "Alto";
}

function vacancyColor(value: number) {
  if (value <= 33) return "#16A34A";
  if (value <= 66) return "#F59E0B";
  return "#DC2626";
}

export default function Home() {
  return <AppShell />;
}
