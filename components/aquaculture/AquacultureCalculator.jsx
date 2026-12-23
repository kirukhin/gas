
import React, { useMemo, useState } from "react";
import data from "../data.js";
import { compressors, dryers, filters } from "../equipment.js";

const OXYGEN_DENSITY = 1.429; // кг O₂ в 1 Nm³ при нормальных условиях

const FEED_FACTORS = {
  low: 0.3,
  base: 0.5,
  high: 1.0,
};

const SYSTEM_OPTIONS = [
  { value: "ras", label: "УЗВ / RAS" },
  { value: "flow", label: "Проточная система" },
  { value: "pond", label: "Прудовое хозяйство" },
  { value: "cage", label: "Садковое хозяйство" },
];

const formatNumber = (value, digits = 1) => {
  if (!Number.isFinite(Number(value))) return "—";

  return Number(value).toLocaleString("ru-RU", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  });
};

const formatMoney = (value) => {
  return Number(value || 0).toLocaleString("ru-RU");
};

const getPerformance = (model, purity) => {
  if (!model) return null;

  // Поддержка нового формата data.js
  if (Array.isArray(model.performance)) {
    const item = model.performance.find(
      (entry) =>
        String(entry.purity).replace("%", "").trim() === String(purity)
    );

    if (!item) return null;

    const productFlow = Number(
      item.productFlowNm3h ?? item.value
    );

    const airNeed = Number(
      item.airConsumptionNm3min ?? model.airNeed
    );

    if (
      !Number.isFinite(productFlow) ||
      productFlow <= 0 ||
      !Number.isFinite(airNeed) ||
      airNeed <= 0
    ) {
      return null;
    }

    return {
      productFlow,
      airNeed,
    };
  }

  // Старый формат data.js
  const productivity = model.equipment?.productivity;

  if (!Array.isArray(productivity)) return null;

  const item = productivity.find(
    (entry) =>
      String(entry.purity).replace("%", "").trim() === String(purity)
  );

  if (!item) return null;

  const productFlow = Number(item.value);
  const airNeed = Number(model.airNeed);

  if (
    !Number.isFinite(productFlow) ||
    productFlow <= 0 ||
    !Number.isFinite(airNeed) ||
    airNeed <= 0
  ) {
    return null;
  }

  return {
    productFlow,
    airNeed,
  };
};

const getGenerator = (requiredFlow, purity) => {
  if (!requiredFlow || requiredFlow <= 0) return null;

  const models = Object.values(data.oxygen || {})
    .map((model) => {
      const performance = getPerformance(model, purity);

      if (!performance) return null;

      return {
        model,
        performance,
      };
    })
    .filter(Boolean)
    .filter(
      (item) => item.performance.productFlow >= requiredFlow
    )
    .sort(
      (a, b) =>
        a.performance.productFlow - b.performance.productFlow
    );

  return models[0] || null;
};

const getCompressor = (requiredAirM3h) => {
  if (!requiredAirM3h) return null;

  const matches = compressors
    .flatMap((compressor) => {
      const spec = compressor.specs?.find(
        (item) =>
          item.pressure === 7 &&
          item.minFlow <= requiredAirM3h &&
          requiredAirM3h <= item.maxFlow
      );

      return spec
        ? [{ ...compressor, selectedSpec: spec }]
        : [];
    })
    .sort(
      (a, b) =>
        a.selectedSpec.power - b.selectedSpec.power
    );

  return matches[0] || null;
};

const getDryer = (requiredAirM3h) => {
  if (!requiredAirM3h) return null;

  const matches = dryers
    .filter(
      (dryer) =>
        dryer.type === "Рефрижираторный осушитель" &&
        Number(dryer.flow) >= requiredAirM3h
    )
    .sort((a, b) => a.flow - b.flow);

  return matches[0] || null;
};

const getFilter = (compressor) => {
  if (!compressor?.selectedSpec) return null;

  const requiredFlow = compressor.selectedSpec.maxFlow;

  const matches = filters
    .filter((filter) => Number(filter.flow) >= requiredFlow)
    .sort((a, b) => a.flow - b.flow);

  return matches[0] || null;
};

const makeEquipmentItem = (item, fallback) => {
  if (!item) {
    return {
      id: `missing-${fallback.id}`,
      model: fallback.model,
      type: fallback.type,
      url: fallback.url || "/assets/base.png",
      price: 0,
      includedInQuote: false,
      missing: true,
    };
  }

  return {
    id: item.id || item.model,
    model: item.model || item.name,
    type: item.type || fallback.type,
    url: item.url || fallback.url || "/assets/base.png",
    price: Number(item.price || 0),
    includedInQuote: true,
    missing: false,
  };
};

export default function AquacultureCalculator() {
  // Режим ввода исходных данных
  const [inputMode, setInputMode] = useState("biomass");

  // Тип хозяйства
  const [systemType, setSystemType] = useState("ras");

  // Исходные данные
  const [biomass, setBiomass] = useState("");
  const [ration, setRation] = useState("1.5");
  const [dailyFeed, setDailyFeed] = useState("");

  // Расчётные параметры
  const [feedFactor, setFeedFactor] = useState("0.5");
  const [transferEfficiency, setTransferEfficiency] = useState("70");
  const [peakFactor, setPeakFactor] = useState("1.3");

  // Параметры генератора
  const [purity, setPurity] = useState("90");

  // Интерфейс
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");

  const [selectedEquipment, setSelectedEquipment] = useState([]);

  // Суточный расход корма
  const feedKgDay = useMemo(() => {
    if (inputMode === "feed") {
      return Number(dailyFeed);
    }

    return (
      Number(biomass) *
      (Number(ration) / 100)
    );
  }, [inputMode, biomass, ration, dailyFeed]);

  const hasValidInput =
    Number.isFinite(feedKgDay) &&
    feedKgDay > 0 &&
    Number(transferEfficiency) > 0 &&
    Number(transferEfficiency) <= 100 &&
    Number(peakFactor) >= 1;

  // Основной расчёт
  const calculation = useMemo(() => {
    if (!hasValidInput) return null;

    const efficiency = Number(transferEfficiency) / 100;
    const peak = Number(peakFactor);
    const selectedFactor = Number(feedFactor);

    const getGasFlow = (factor) => {
      const oxygenKgDay = feedKgDay * factor;
      const oxygenKgHour = (oxygenKgDay / 24) * peak;

      // Необходимая подача чистого кислорода с учётом
      // эффективности передачи кислорода в воду
      const pureOxygenNm3h =
        oxygenKgHour / (OXYGEN_DENSITY * efficiency);

      // Генератор производит газовую смесь,
      // а не чистый кислород
      const productGasNm3h =
        pureOxygenNm3h / (Number(purity) / 100);

      return {
        oxygenKgDay,
        oxygenKgHour,
        pureOxygenNm3h,
        productGasNm3h,
      };
    };

    const low = getGasFlow(FEED_FACTORS.low);
    const base = getGasFlow(selectedFactor);
    const high = getGasFlow(FEED_FACTORS.high);

    const selectedGenerator = getGenerator(
      base.productGasNm3h,
      purity
    );

    if (!selectedGenerator) {
      return {
        low,
        base,
        high,
        selectedGenerator: null,
        equipment: [],
        totalPrice: 0,
        requiredAirM3h: 0,
        complete: false,
      };
    }

    const model = selectedGenerator.model;
    const performance = selectedGenerator.performance;

    const requiredAirM3h = performance.airNeed * 60;

    const compressor = getCompressor(requiredAirM3h);
    const dryer = getDryer(requiredAirM3h);
    const filter = getFilter(compressor);

    const airReceiver = model.equipment?.vResiver;
    const oxygenReceiver = model.equipment?.oResiver;

    const equipment = [
      makeEquipmentItem(
        {
          ...model,
          model: model.model,
          type: "Кислородный генератор PSA",
        },
        {
          id: "generator",
          model: "Генератор не подобран",
          type: "Кислородный генератор",
          url: "/assets/adsorber.png",
        }
      ),

      makeEquipmentItem(
        compressor
          ? {
              ...compressor,
              model: compressor.name,
            }
          : null,
        {
          id: "compressor",
          model: "Компрессор не подобран",
          type: "Винтовой компрессор",
          url: "/assets/compressor.png",
        }
      ),

      makeEquipmentItem(
        dryer
          ? {
              ...dryer,
              model: dryer.name,
            }
          : null,
        {
          id: "dryer",
          model: "Осушитель не подобран",
          type: "Рефрижераторный осушитель",
          url: "/assets/osyshitel.png",
        }
      ),

      makeEquipmentItem(
        filter
          ? {
              ...filter,
              model: filter.name,
            }
          : null,
        {
          id: "filter",
          model: "Фильтр не подобран",
          type: "Трёхступенчатый блок фильтров",
          url: "/assets/filtr.png",
        }
      ),

      makeEquipmentItem(
        airReceiver
          ? {
              ...airReceiver,
              id: "air-receiver",
            }
          : null,
        {
          id: "air-receiver",
          model: "Воздушный ресивер не подобран",
          type: "Воздушный ресивер",
          url: "/assets/reciver.png",
        }
      ),

      makeEquipmentItem(
        oxygenReceiver
          ? {
              ...oxygenReceiver,
              id: "oxygen-receiver",
            }
          : null,
        {
          id: "oxygen-receiver",
          model: "Кислородный ресивер не подобран",
          type: "Кислородный ресивер",
          url: "/assets/reciver.png",
        }
      ),
    ];

    const totalPrice = equipment.reduce(
      (sum, item) =>
        sum +
        (item.includedInQuote ? Number(item.price || 0) : 0),
      0
    );

    const complete =
      Boolean(compressor) &&
      Boolean(dryer) &&
      Boolean(filter) &&
      Boolean(airReceiver) &&
      Boolean(oxygenReceiver);

    return {
      low,
      base,
      high,
      selectedGenerator,
      equipment,
      totalPrice,
      requiredAirM3h,
      complete,
    };
  }, [
    hasValidInput,
    feedKgDay,
    feedFactor,
    transferEfficiency,
    peakFactor,
    purity,
  ]);

  // При изменении исходных параметров синхронизируем комплектацию
  React.useEffect(() => {
    setSelectedEquipment(
      calculation?.equipment?.map((item) => ({
        ...item,
      })) || []
    );
  }, [calculation]);

  const equipmentTotal = selectedEquipment.reduce(
    (sum, item) =>
      sum +
      (item.includedInQuote ? Number(item.price || 0) : 0),
    0
  );

  const toggleInclude = (index) => {
    setSelectedEquipment((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              includedInQuote: !item.includedInQuote,
            }
          : item
      )
    );
  };

  const generatorModel =
    calculation?.selectedGenerator?.model || null;

  const selectedGeneratorFlow =
    calculation?.selectedGenerator?.performance?.productFlow || 0;

  const buildRequestMessage = () => {
    if (!calculation || !generatorModel) {
      return "Запрос на подбор системы генерации кислорода для аквакультуры.";
    }

    const systemLabel =
      SYSTEM_OPTIONS.find((item) => item.value === systemType)?.label ||
      systemType;

    const equipmentText = selectedEquipment
      .filter((item) => item.includedInQuote)
      .map((item) => `— ${item.model}: ${formatMoney(item.price)} ₽`)
      .join("\n");

    return [
      "Запрос на подбор системы генерации кислорода для аквакультуры.",
      "",
      `Тип хозяйства: ${systemLabel}`,
      `Биомасса: ${biomass || "не указана"} кг`,
      `Суточный расход корма: ${formatNumber(feedKgDay)} кг`,
      `Расчётный коэффициент: ${feedFactor} кг O₂/кг корма`,
      `Чистота кислорода: ${purity}%`,
      `Эффективность передачи: ${transferEfficiency}%`,
      `Коэффициент пиковой нагрузки: ${peakFactor}`,
      "",
      `Расчётная потребность: ${formatNumber(calculation.base.oxygenKgDay)} кг O₂/сутки`,
      `Требуемая подача газовой смеси: ${formatNumber(calculation.base.productGasNm3h)} Nm³/ч`,
      `Подобранный генератор: ${generatorModel.model}`,
      `Производительность генератора: ${formatNumber(selectedGeneratorFlow)} Nm³/ч`,
      "",
      "Комплектация:",
      equipmentText || "Не выбрано",
      "",
      `Стоимость выбранного оборудования: ${formatMoney(equipmentTotal)} ₽`,
      "",
      "Прошу проверить расчёт и подготовить инженерное предложение.",
    ].join("\n");
  };

  const openRequestModal = () => {
    setRequestMessage(buildRequestMessage());
    setShowModal(true);
  };

  const hasCalculation = Boolean(calculation && hasValidInput);

  return (
    <>
      <section
        id="aquaculture-calculator"
        className="relative isolate overflow-hidden bg-gradient-to-b from-white via-red-50/30 to-slate-50 py-16 sm:py-20"
      >
        {/* Декоративный фон */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-200/20 blur-3xl" />
          <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-red-200/20 blur-3xl" />

          <svg
            viewBox="0 0 1440 500"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 h-96 w-full opacity-40"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="aquacultureCalcWave" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEE2E2" stopOpacity="0" />
                <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            <path
              d="M0 260 C180 190 350 340 540 260 S850 180 1040 270 S1300 320 1440 220 L1440 500 L0 500 Z"
              fill="url(#aquacultureCalcWave)"
            />
          </svg>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Заголовок */}
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-200/70 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-red-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              Блицгаз · Инженерный подбор
            </div>

            <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              Рассчитайте систему снабжения кислородом
            </h2>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Оцените потребность рыбного хозяйства в кислороде,
              определите ориентировочную производительность генератора
              и получите предварительную комплектацию оборудования.
            </p>
          </div>

          {/* Основная панель */}
          <div className="relative overflow-hidden rounded-3xl border border-white/90 bg-white/75 p-5 shadow-[0_20px_70px_rgba(37,99,235,0.09)] backdrop-blur-xl sm:p-8 md:p-10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-400/70 to-transparent" />

            {/* Шаг 1 */}
            <div className="mb-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-sm font-bold text-red-700">
                  1
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Параметры рыбного хозяйства
                  </h3>
                  <p className="text-xs text-slate-500">
                    Выберите тип системы и способ ввода исходных данных
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Тип хозяйства
                  </label>
                  <select
                    value={systemType}
                    onChange={(e) => setSystemType(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  >
                    {SYSTEM_OPTIONS.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    На основании чего рассчитать потребность?
                  </label>

                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-red-100 bg-red-50/60 p-1.5">
                    <button
                      type="button"
                      onClick={() => setInputMode("biomass")}
                      className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
                        inputMode === "biomass"
                          ? "bg-red-600 text-white shadow-md"
                          : "text-slate-600 hover:bg-white"
                      }`}
                    >
                      Биомасса рыб
                    </button>

                    <button
                      type="button"
                      onClick={() => setInputMode("feed")}
                      className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
                        inputMode === "feed"
                          ? "bg-red-600 text-white shadow-md"
                          : "text-slate-600 hover:bg-white"
                      }`}
                    >
                      Расход корма
                    </button>
                  </div>
                </div>
              </div>

              {inputMode === "biomass" ? (
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Общая биомасса рыбы, кг
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={biomass}
                      onChange={(e) => setBiomass(e.target.value)}
                      placeholder="Например, 10000"
                      className="w-full rounded-xl border border-red-100 bg-white px-4 py-3 text-base font-semibold text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Суточный рацион, % от биомассы
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="0.1"
                      value={ration}
                      onChange={(e) => setRation(e.target.value)}
                      placeholder="Например, 1.5"
                      className="w-full rounded-xl border border-red-100 bg-white px-4 py-3 text-base font-semibold text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    />
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                      Значение зависит от вида и размера рыбы, температуры
                      воды и технологии кормления.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-5">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Суточный расход корма, кг/сутки
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={dailyFeed}
                    onChange={(e) => setDailyFeed(e.target.value)}
                    placeholder="Например, 150"
                    className="w-full rounded-xl border border-red-100 bg-white px-4 py-3 text-base font-semibold text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
                </div>
              )}

              {hasValidInput && (
                <div className="mt-5 flex flex-col gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                      Расчётный расход корма
                    </p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {formatNumber(feedKgDay)} кг
                      <span className="ml-1 text-sm font-medium text-slate-500">
                        в сутки
                      </span>
                    </p>
                  </div>

                  {inputMode === "biomass" && (
                    <p className="max-w-sm text-xs leading-relaxed text-slate-500">
                      Значение получено из биомассы и заданного суточного
                      рациона. При наличии фактического расхода корма
                      используйте соответствующий режим ввода.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />

            {/* Шаг 2 */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-sm font-bold text-red-700">
                  2
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Параметры расчёта кислорода
                  </h3>
                  <p className="text-xs text-slate-500">
                    Настройте допущения для предварительного подбора
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Коэффициент потребления O₂
                  </label>
                  <select
                    value={feedFactor}
                    onChange={(e) => setFeedFactor(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  >
                    <option value="0.3">0,3 — нижняя оценка</option>
                    <option value="0.5">0,5 — базовая оценка</option>
                    <option value="0.7">0,7 — повышенная</option>
                    <option value="1">1,0 — верхняя оценка</option>
                  </select>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    кг O₂ на 1 кг корма. Для разных систем значение
                    может существенно отличаться.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Чистота кислорода
                  </label>
                  <select
                    value={purity}
                    onChange={(e) => setPurity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  >
                    <option value="90">90%</option>
                    <option value="93">93%</option>
                  </select>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    Выбор влияет на доступную производительность
                    конкретной модели генератора.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Запас на пиковую нагрузку
                  </label>
                  <select
                    value={peakFactor}
                    onChange={(e) => setPeakFactor(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  >
                    <option value="1">1,0 — без запаса</option>
                    <option value="1.2">1,2</option>
                    <option value="1.3">1,3 — базовое значение</option>
                    <option value="1.5">1,5</option>
                    <option value="2">2,0</option>
                  </select>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    Это проектное допущение, а не биологическая константа.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAdvanced((value) => !value)}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red-700 transition hover:text-red-800"
              >
                <span>{showAdvanced ? "−" : "+"}</span>
                {showAdvanced
                  ? "Скрыть дополнительные параметры"
                  : "Дополнительные параметры"}
              </button>

              {showAdvanced && (
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
                  <div className="max-w-md">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Эффективность передачи кислорода в воду, %
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      step="1"
                      value={transferEfficiency}
                      onChange={(e) =>
                        setTransferEfficiency(e.target.value)
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-semibold text-slate-900 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    />
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                      Чем ниже эффективность растворения и передачи,
                      тем больший поток газообразного кислорода
                      потребуется. Фактическое значение зависит от
                      оборудования, давления, расхода воды и времени
                      контакта.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />

            {/* Результат предварительного расчёта */}
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-sm font-bold text-red-700">
                  3
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Предварительная оценка потребности
                  </h3>
                  <p className="text-xs text-slate-500">
                    Расчёт по кормлению и заданным проектным допущениям
                  </p>
                </div>
              </div>

              {!hasCalculation ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
                  <p className="font-semibold text-slate-700">
                    Укажите биомассу рыб или суточный расход корма
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    После ввода данных здесь появится предварительная
                    оценка кислородной нагрузки и производительности
                    генератора.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Потребность в O₂
                      </p>
                      <p className="mt-3 text-2xl font-extrabold tabular-nums text-slate-900">
                        {formatNumber(calculation.base.oxygenKgDay)}
                        <span className="ml-1 text-sm font-semibold text-slate-500">
                          кг/сутки
                        </span>
                      </p>
                      <p className="mt-2 text-xs text-slate-500">
                        По выбранному коэффициенту
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Средняя нагрузка с запасом
                      </p>
                      <p className="mt-3 text-2xl font-extrabold tabular-nums text-slate-900">
                        {formatNumber(calculation.base.oxygenKgHour)}
                        <span className="ml-1 text-sm font-semibold text-slate-500">
                          кг/ч
                        </span>
                      </p>
                      <p className="mt-2 text-xs text-slate-500">
                        С учётом коэффициента пиковой нагрузки
                      </p>
                    </div>

                    <div className="rounded-2xl border border-red-200 bg-red-50/60 p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
                        Требуемая подача газа
                      </p>
                      <p className="mt-3 text-2xl font-extrabold tabular-nums text-slate-900">
                        {formatNumber(calculation.base.productGasNm3h)}
                        <span className="ml-1 text-sm font-semibold text-slate-500">
                          Nm³/ч
                        </span>
                      </p>
                      <p className="mt-2 text-xs text-slate-500">
                        При чистоте {purity}% и эффективности передачи{" "}
                        {transferEfficiency}%
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-bold text-slate-900">
                        Диапазон для предварительного планирования
                      </h4>
                      <span className="text-xs font-semibold text-blue-700">
                        0,3–1,0 кг O₂ / кг корма
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-slate-500">
                          Нижняя оценка подачи газа
                        </p>
                        <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                          {formatNumber(calculation.low.productGasNm3h)} Nm³/ч
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">
                          Верхняя оценка подачи газа
                        </p>
                        <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                          {formatNumber(calculation.high.productGasNm3h)} Nm³/ч
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-slate-500">
                      Диапазон показывает чувствительность оценки к
                      коэффициенту потребления кислорода. Это не диапазон
                      гарантированной производительности установки и не
                      замена расчёту кислородного баланса хозяйства.
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />

            {/* Подбор установки */}
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-sm font-bold text-red-700">
                  4
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Подбор оборудования
                  </h3>
                  <p className="text-xs text-slate-500">
                    Выбор генератора по расчётной производительности
                  </p>
                </div>
              </div>

              {!hasCalculation ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center text-sm text-slate-500">
                  Для подбора оборудования сначала укажите исходные данные.
                </div>
              ) : !generatorModel ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <p className="font-bold text-amber-900">
                    В каталоге нет подходящей модели генератора
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-amber-800">
                    Расчётная потребность составляет{" "}
                    {formatNumber(calculation.base.productGasNm3h)} Nm³/ч
                    при чистоте {purity}%. Максимальная производительность
                    доступных моделей недостаточна. Требуется индивидуальная
                    конфигурация или несколько установок.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="relative overflow-hidden rounded-2xl border border-red-200 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
                      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-red-50 blur-2xl" />
                      <div className="relative">
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Модель подобрана
                        </span>

                        <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Кислородный генератор PSA
                        </p>

                        <h4 className="mt-2 text-2xl font-extrabold text-slate-900">
                          {generatorModel.model}
                        </h4>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                          <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs text-slate-500">
                              Производительность
                            </p>
                            <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                              {formatNumber(selectedGeneratorFlow)} Nm³/ч
                            </p>
                          </div>

                          <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs text-slate-500">
                              Чистота продукта
                            </p>
                            <p className="mt-1 text-xl font-bold text-slate-900">
                              {purity}%
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                          <p className="text-xs text-slate-500">
                            Требуемая производительность
                          </p>
                          <p className="mt-1 text-lg font-bold tabular-nums text-slate-900">
                            {formatNumber(calculation.base.productGasNm3h)} Nm³/ч
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            Выбрана минимальная модель из каталога, которая
                            покрывает расчётную потребность при заданной
                            чистоте кислорода.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                      <p className="text-xs font-bold uppercase tracking-wide text-red-700">
                        Воздушная часть установки
                      </p>

                      <div className="mt-4 space-y-4">
                        <div>
                          <p className="text-xs text-slate-500">
                            Расход сжатого воздуха
                          </p>
                          <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
                            {formatNumber(calculation.requiredAirM3h)} Nm³/ч
                          </p>
                        </div>

                        <div className="h-px bg-slate-100" />

                        <div>
                          <p className="text-xs text-slate-500">
                            Рабочее давление компрессора
                          </p>
                          <p className="mt-1 text-xl font-bold text-slate-900">
                            7 бар
                          </p>
                        </div>

                        <div className="h-px bg-slate-100" />

                        <div>
                          <p className="text-xs text-slate-500">
                            Подбор вспомогательного оборудования
                          </p>
                          <p className={`mt-1 text-sm font-semibold ${
                            calculation.complete
                              ? "text-emerald-700"
                              : "text-amber-700"
                          }`}>
                            {calculation.complete
                              ? "Основные компоненты подобраны"
                              : "Требуется уточнение комплектации"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Стоимость */}
                  <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Ориентировочная стоимость комплектации
                      </p>
                      <p className="mt-2 text-3xl font-extrabold tabular-nums text-slate-900">
                        {formatMoney(
                          selectedEquipment.length
                            ? equipmentTotal
                            : calculation.totalPrice
                        )}
                        <span className="ml-2 text-xl font-bold text-red-700">
                          ₽
                        </span>
                      </p>
                      <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-500">
                        Сумма рассчитывается по ценам оборудования из
                        каталога. Не включает систему растворения кислорода
                        в воде, трубопроводы, автоматику хозяйства,
                        аварийный источник кислорода и монтаж.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={openRequestModal}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition hover:-translate-y-0.5 hover:bg-red-700"
                    >
                      Запросить подбор
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="mt-6 flex items-start gap-2 rounded-xl bg-red-50/60 px-4 py-3 text-xs leading-relaxed text-slate-500">
              <svg
                viewBox="0 0 24 24"
                className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 8h.01" />
              </svg>
              Результат является предварительной оценкой. Для проектирования
              необходимо проверить кислородный баланс, пиковое потребление,
              параметры воды, эффективность системы растворения и требования
              к аварийному резервированию.
            </div>
          </div>
        </div>
      </section>

      {/* Подобранное оборудование */}
      {hasCalculation && generatorModel && (
        <section className="relative bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 text-center">
              <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.18em] text-red-600">
                Комплектация установки
              </span>

              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Подобранное оборудование
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
                Основные компоненты системы генерации кислорода,
                рассчитанные по выбранной производительности.
                При необходимости исключите отдельные позиции из запроса.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {selectedEquipment.map((item, index) => {
                const isDisabled = item.missing;

                return (
                  <article
                    key={item.id}
                    className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                      item.includedInQuote
                        ? "border-red-300 shadow-[0_12px_32px_rgba(220,38,38,0.09)]"
                        : "border-slate-200 shadow-[0_5px_20px_rgba(15,23,42,0.035)]"
                    } hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_16px_36px_rgba(15,23,42,0.09)]`}
                  >
                    <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100/80 px-5 py-4">
                      {item.includedInQuote && (
                        <span className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-red-700 shadow-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                          В КП
                        </span>
                      )}

                      <img
                        src={item.url}
                        alt={item.model}
                        className="relative z-10 h-full w-full object-contain drop-shadow-[0_10px_10px_rgba(15,23,42,0.10)] transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                      <div className="mb-5 flex-1">
                        <p className="mb-2 min-h-8 text-[10px] font-bold uppercase leading-relaxed tracking-[0.12em] text-red-700">
                          {item.type || "Оборудование"}
                        </p>

                        <h3 className="min-h-11 text-[15px] font-bold leading-snug text-slate-900">
                          {item.model}
                        </h3>

                        {item.missing ? (
                          <p className="mt-4 text-sm font-medium text-amber-700">
                            Требуется уточнение
                          </p>
                        ) : (
                          <div className="mt-4 flex items-baseline gap-1.5">
                            <p className="text-xl font-extrabold tracking-tight tabular-nums text-slate-900">
                              {formatMoney(item.price)}
                            </p>
                            <span className="text-sm font-bold text-slate-500">
                              ₽
                            </span>
                          </div>
                        )}
                      </div>

                      <label
                        className={`flex min-h-11 items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all ${
                          isDisabled
                            ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400"
                            : item.includedInQuote
                              ? "cursor-pointer border-red-200 bg-red-50 text-red-800"
                              : "cursor-pointer border-slate-200 bg-white text-slate-600 hover:border-red-200 hover:bg-red-50/50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={item.includedInQuote || false}
                          onChange={() => toggleInclude(index)}
                          disabled={isDisabled}
                          className="h-4 w-4 shrink-0 accent-red-600 disabled:cursor-not-allowed"
                        />
                        <span className="font-semibold">
                          Включить в КП
                        </span>
                      </label>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="relative mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.08)]">
              <div className="absolute inset-y-0 left-0 w-1.5 bg-red-600" />

              <div className="relative flex flex-col gap-7 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
                <div className="min-w-0 text-center lg:text-left">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-red-700">
                    Сводка комплектации
                  </p>

                  <p className="mb-1 text-sm font-medium text-slate-500">
                    Стоимость выбранного оборудования
                  </p>

                  <p className="text-4xl font-extrabold tracking-tight tabular-nums text-slate-950 sm:text-5xl">
                    {formatMoney(equipmentTotal)}
                    <span className="ml-2 text-2xl text-red-700">₽</span>
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-slate-500">
                    Стоимость является ориентировочной и требует
                    подтверждения при подготовке коммерческого предложения.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openRequestModal}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-red-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition hover:-translate-y-0.5 hover:bg-red-700"
                >
                  Запросить коммерческое предложение
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Модальное окно */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-md">
          <div className="relative my-auto w-full max-w-lg overflow-hidden rounded-3xl border border-white/80 bg-white/95 p-6 shadow-2xl sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-red-100/70 blur-3xl" />

            <button
              type="button"
              onClick={() => setShowModal(false)}
              aria-label="Закрыть"
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
            >
              ×
            </button>

            <div className="relative">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-700">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M4 5h16v14H4z" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </div>

              <h2 className="mb-3 text-2xl font-bold text-slate-900">
                Запросить инженерный подбор
              </h2>

              <p className="mb-6 text-sm leading-relaxed text-slate-600">
                Оставьте контакты. Передадим исходные данные инженеру
                для проверки расчёта и подготовки предложения.
              </p>

              <form
                method="POST"
                action="https://script.google.com/macros/s/AKfycbz3bh5QgSzyn9mfbc7bQhkN1A6sV7yWM6Kj6IKkZicKiiXeyFmo9h1jBA5E2xV15E-R8w/exec"
                className="relative space-y-4"
              >
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Имя / Компания"
                  className="w-full rounded-xl border border-red-100 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                />

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="E-mail для обратной связи"
                  className="w-full rounded-xl border border-red-100 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                />

                <textarea
                  name="message"
                  required
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  className="min-h-48 w-full resize-y rounded-xl border border-red-100 bg-white px-4 py-3 text-xs leading-relaxed text-slate-900 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                />

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700"
                  >
                    Отправить запрос
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    Отмена
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
