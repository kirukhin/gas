
import React from "react";

const supplyOptions = [
  {
    id: "generation",
    number: "01",
    title: "Собственная генерация",
    subtitle: "PSA / КЦА",
    description:
      "Кислород производится из атмосферного воздуха непосредственно на территории рыбоводческого хозяйства. Производительность системы подбирается под расчетную потребность предприятия.",
    advantages: [
      "Независимость от регулярных поставок газа",
      "Производство кислорода по мере потребления",
      "Возможность автоматизации газоснабжения",
      "Масштабирование производительности",
    ],
    limitations: [
      "Начальные инвестиции в оборудование",
      "Расход электроэнергии и обслуживание",
      "Необходимость резервного источника кислорода",
    ],
    suitable:
      "Хозяйства с регулярным и прогнозируемым потреблением кислорода, особенно при круглосуточной эксплуатации.",
    featured: true,
  },
  {
    id: "cylinders",
    number: "02",
    title: "Баллонный кислород",
    subtitle: "Поставка в баллонах и моноблоках",
    description:
      "Кислород закупается у внешнего поставщика и доставляется на объект в сжатом газообразном состоянии. Для подачи в систему используются рампы, редукторы и распределительные магистрали.",
    advantages: [
      "Небольшие начальные инвестиции",
      "Не требуется собственный генератор",
      "Подходит для небольшого потребления",
      "Удобен как аварийный резерв",
    ],
    limitations: [
      "Регулярные закупки и логистика",
      "Зависимость от доступности поставок",
      "Замена и хранение баллонов",
      "Стоимость газа и доставки",
    ],
    suitable:
      "Небольшие хозяйства, объекты с эпизодическим потреблением и резервные системы.",
    featured: false,
  },
  {
    id: "liquid",
    number: "03",
    title: "Жидкий кислород",
    subtitle: "Криогенная емкость и газификация",
    description:
      "Кислород поставляется в жидком состоянии специализированным транспортом и хранится в криогенной емкости. Перед подачей потребителю он проходит через испаритель и поступает в газовую магистраль.",
    advantages: [
      "Большой запас кислорода на объекте",
      "Высокая производительность подачи",
      "Подходит для крупных потребителей",
      "Не требуется производство газа на месте",
    ],
    limitations: [
      "Инвестиции в емкость и инфраструктуру",
      "Зависимость от поставок и графика заправки",
      "Требования к размещению и безопасности",
      "Потери и эксплуатационные особенности хранения",
    ],
    suitable:
      "Крупные рыбоводческие комплексы с высоким потреблением и доступной инфраструктурой поставки.",
    featured: false,
  },
];

const comparisonRows = [
  {
    parameter: "Начальные инвестиции",
    generation: "Оборудование и монтаж",
    cylinders: "Низкие",
    liquid: "Емкость и инфраструктура",
  },
  {
    parameter: "Зависимость от поставщика",
    generation: "Низкая, при наличии резерва",
    cylinders: "Высокая",
    liquid: "Высокая",
  },
  {
    parameter: "Логистика кислорода",
    generation: "Не требуется",
    cylinders: "Регулярная доставка",
    liquid: "Периодическая заправка",
  },
  {
    parameter: "Электроэнергия",
    generation: "Требуется",
    cylinders: "Для оборудования подачи",
    liquid: "Для вспомогательных систем",
  },
  {
    parameter: "Эксплуатационное обслуживание",
    generation: "Компрессор, фильтры, генератор",
    cylinders: "Рампы, редукторы, арматура",
    liquid: "Емкость, испаритель, арматура",
  },
  {
    parameter: "Резервирование",
    generation: "Нужен независимый источник",
    cylinders: "Дополнительный запас",
    liquid: "Резерв емкости или второй источник",
  },
];

const costItems = [
  {
    label: "CAPEX",
    title: "Начальные затраты",
    description:
      "Генератор, компрессорное оборудование, монтаж и подключение.",
  },
  {
    label: "OPEX",
    title: "Эксплуатационные расходы",
    description:
      "Электроэнергия, сервис, расходные материалы и техническое обслуживание.",
  },
  {
    label: "SUPPLY",
    title: "Стоимость снабжения",
    description:
      "Закупка газа, транспортировка, аренда емкостей и организация хранения.",
  },
  {
    label: "RISK",
    title: "Риски остановки",
    description:
      "Резервный источник, запас кислорода и последствия перебоев подачи для рыбоводческого процесса.",
  },
];

function SupplyCard({ option }) {
  return (
    <article
      className={`flex min-w-0 flex-col rounded-[14px] border p-[26px] max-[640px]:p-[22px] ${
        option.featured
          ? "border-[#9eb4bd] bg-[#f2f6f7]"
          : "border-[#e0e7ea] bg-white"
      }`}
    >
      <div className="mb-6 flex min-h-[34px] items-center justify-between gap-2.5">
        <span className="text-[13px] font-bold text-[#82939b]">
          {option.number}
        </span>

        {option.featured && (
          <span className="rounded-[5px] bg-[#dce8ec] px-2.5 py-[7px] text-[10px] font-semibold leading-[1.3] text-[#31505e]">
            Собственное производство
          </span>
        )}
      </div>

      <div>
        <span className="mb-[7px] block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#71838c]">
          {option.subtitle}
        </span>

        <h3 className="m-0 text-[23px] leading-[1.2] text-[#1b3541]">
          {option.title}
        </h3>
      </div>

      <p className="mb-6 mt-[18px] min-h-[112px] text-[14px] leading-[1.65] text-[#5c6e77] max-[1000px]:min-h-0">
        {option.description}
      </p>

      <div className="mb-[22px]">
        <h4 className="mb-3 text-[14px] font-semibold text-[#263f4a]">
          Преимущества
        </h4>

        <ul className="m-0 grid list-none gap-2.5 p-0">
          {option.advantages.map((item) => (
            <li
              key={item}
              className="relative pl-[19px] text-[13px] leading-[1.5] text-[#526771]"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-px text-[14px] font-bold text-[#47745f]"
              >
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-[22px]">
        <h4 className="mb-3 text-[14px] font-semibold text-[#263f4a]">
          Что учитывать
        </h4>

        <ul className="m-0 grid list-none gap-2.5 p-0">
          {option.limitations.map((item) => (
            <li
              key={item}
              className="relative pl-[19px] text-[13px] leading-[1.5] text-[#526771]"
            >
              <span
                aria-hidden="true"
                className="absolute left-[3px] top-[7px] h-[6px] w-[6px] rounded-full bg-[#bd7669]"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`mt-auto rounded-[9px] p-[17px] ${
          option.featured ? "bg-[#e4edef]" : "bg-[#f2f5f6]"
        }`}
      >
        <span className="mb-[7px] block text-[11px] font-bold uppercase tracking-[0.05em] text-[#647985]">
          Когда подходит
        </span>

        <p className="m-0 text-[13px] leading-[1.55] text-[#344d58]">
          {option.suitable}
        </p>
      </div>
    </article>
  );
}

export default function GasSupplyComparison() {
  return (
    <section
      id="gas-supply-comparison"
      className="bg-white py-[100px] max-[640px]:py-16"
    >
      <div className="mx-auto w-[calc(100%-48px)] max-w-[1200px] max-[640px]:w-[calc(100%-32px)]">
        {/* Введение */}
        <div className="mb-12 max-w-[760px]">
          <span className="mb-3 block text-[13px] font-semibold uppercase tracking-[0.06em] text-[#647985]">
            Выбор источника кислорода
          </span>

          <h2 className="mb-5 text-[clamp(30px,4vw,46px)] leading-[1.12] tracking-[-0.035em] text-[#172f3b]">
            Генерировать кислород
            <br />
            или закупать?
          </h2>

          <p className="m-0 text-[17px] leading-[1.7] text-[#586b75] max-[640px]:text-[15px]">
            Для рыбоводческого хозяйства важно не только обеспечить нужную
            концентрацию кислорода в воде, но и гарантировать его непрерывную
            подачу. Выбор источника зависит от объема потребления, режима
            работы предприятия, стоимости логистики и требований к резерву.
          </p>
        </div>

        {/* Карточки способов газоснабжения */}
        <div className="grid grid-cols-3 items-stretch gap-[18px] max-[1000px]:grid-cols-1">
          {supplyOptions.map((option) => (
            <SupplyCard key={option.id} option={option} />
          ))}
        </div>

        {/* Сравнительная таблица */}
        <div className="mt-[76px] max-[640px]:mt-[54px]">
          <div className="mb-6">
            <h3 className="mb-[9px] text-[26px] text-[#1b3541] max-[640px]:text-[22px]">
              Сравнение способов газоснабжения
            </h3>

            <p className="m-0 text-[14px] leading-[1.6] text-[#657781]">
              Основные различия между вариантами организации кислородоснабжения
              предприятия.
            </p>
          </div>

          <div className="overflow-x-auto rounded-[12px] border border-[#e1e8eb]">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr>
                  {[
                    "Критерий",
                    "Генерация PSA",
                    "Баллоны",
                    "Жидкий кислород",
                  ].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="border-b border-[#e7edef] bg-[#edf2f4] px-[18px] py-[17px] align-top text-[12px] font-bold leading-[1.5] text-[#294653]"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparisonRows.map((row) => (
                  <tr
                    key={row.parameter}
                    className="border-b border-[#e7edef] last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="w-[22%] px-[18px] py-[17px] align-top text-[13px] font-semibold leading-[1.5] text-[#263f4a]"
                    >
                      {row.parameter}
                    </th>

                    <td className="px-[18px] py-[17px] align-top text-[13px] leading-[1.5] text-[#526771]">
                      {row.generation}
                    </td>

                    <td className="px-[18px] py-[17px] align-top text-[13px] leading-[1.5] text-[#526771]">
                      {row.cylinders}
                    </td>

                    <td className="px-[18px] py-[17px] align-top text-[13px] leading-[1.5] text-[#526771]">
                      {row.liquid}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Экономика кислородоснабжения */}
        <div className="mt-[76px] grid grid-cols-[0.8fr_1.2fr] gap-12 rounded-[14px] bg-[#f2f6f7] p-[38px] max-[1000px]:grid-cols-1 max-[1000px]:gap-7 max-[640px]:mt-[54px] max-[640px]:px-[18px] max-[640px]:py-6">
          <div>
            <span className="mb-3 block text-[13px] font-semibold uppercase tracking-[0.06em] text-[#647985]">
              Экономика кислородоснабжения
            </span>

            <h3 className="mb-4 text-[27px] leading-[1.2] text-[#1b3541] max-[640px]:text-[23px]">
              Сравнивайте полную стоимость владения
            </h3>

            <p className="m-0 text-[14px] leading-[1.7] text-[#5c6e77]">
              Цена одного кубометра кислорода — только часть расходов.
              Для корректного сравнения необходимо учитывать стоимость
              оборудования, электроэнергию, обслуживание, доставку,
              хранение, потери газа и надежность поставок.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 max-[640px]:grid-cols-1">
            {costItems.map((item) => (
              <div
                key={item.label}
                className="rounded-[10px] border border-[#e0e8eb] bg-white p-5"
              >
                <span className="mb-3 block text-[11px] font-bold tracking-[0.06em] text-[#82939b]">
                  {item.label}
                </span>

                <h4 className="mb-2 text-[15px] font-semibold text-[#263f4a]">
                  {item.title}
                </h4>

                <p className="m-0 text-[13px] leading-[1.55] text-[#687a83]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Заключение */}
        <div className="mt-[30px] flex gap-[18px] rounded-[12px] border border-[#e1e8eb] p-[26px] max-[640px]:p-5">
          <div
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#eaf0f2] font-bold text-[#31505e]"
          >
            i
          </div>

          <div>
            <h3 className="mb-2 text-[18px] text-[#1b3541]">
              Универсально лучшего решения нет
            </h3>

            <p className="m-0 text-[14px] leading-[1.7] text-[#5c6e77]">
              При небольшом или нерегулярном потреблении закупка кислорода
              может быть удобнее. При постоянном расходе собственная генерация
              позволяет сократить зависимость от логистики. Для крупных
              комплексов также может быть оправдана поставка жидкого кислорода.
              Окончательный выбор делают на основе расчета потребления и
              стоимости владения за выбранный период.
            </p>
          </div>
        </div>

        {/* Переход к калькулятору */}
        <div className="mt-12 flex items-center justify-between gap-7 rounded-[14px] bg-[#183744] p-8 max-[640px]:flex-col max-[640px]:items-start max-[640px]:px-[22px] max-[640px]:py-[26px]">
          <div>
            <h3 className="mb-2 text-[22px] text-white max-[640px]:text-[20px]">
              Рассчитайте систему производства кислорода
            </h3>

            <p className="m-0 max-w-[650px] text-[14px] leading-[1.6] text-[#c3d0d5]">
              Определите требуемую производительность генератора и получите
              предварительную конфигурацию оборудования.
            </p>
          </div>

          <a
            href="#aquaculture-calculator"
            className="inline-flex shrink-0 items-center gap-4 rounded-lg bg-white px-5 py-[15px] text-[14px] font-semibold text-[#183744] no-underline transition-colors duration-200 hover:bg-[#e8eef0]"
          >
            Перейти к расчету
            <span aria-hidden="true" className="text-[20px]">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
