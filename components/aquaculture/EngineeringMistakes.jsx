
import React from "react";

const mistakes = [
  {
    number: "01",
    title: "Подбор генератора только по биомассе рыбы",
    problem:
      "Масса рыбы сама по себе не определяет требуемую производительность генератора. Потребление кислорода зависит также от вида и размера рыбы, интенсивности кормления, температуры воды, активности биофильтра и технологического режима.",
    solution:
      "Используйте несколько исходных параметров: биомассу, суточную подачу корма, характеристики водообмена и параметры очистки воды. Для предварительной оценки можно применять расчет по кормовой нагрузке, а затем уточнять его технологическими данными.",
    consequence: "Недостаточная или избыточная производительность",
  },
  {
    number: "02",
    title: "Игнорирование пикового потребления",
    problem:
      "Среднесуточный расход не отражает максимальную нагрузку. Потребность может меняться в зависимости от графика кормления, плотности посадки, температуры воды и режима работы оборудования.",
    solution:
      "Рассчитывайте не только средний расход, но и расчетную пиковую нагрузку. Предусматривайте запас производительности и возможность регулирования подачи кислорода.",
    consequence: "Нехватка кислорода в периоды максимальной нагрузки",
  },
  {
    number: "03",
    title: "Путаница между производительностью генератора и растворением кислорода",
    problem:
      "Генератор производит газообразный кислород, но не весь произведенный газ обязательно переходит в воду. Эффективность зависит от типа оборудования насыщения, давления, расхода воды, времени контакта и гидравлики.",
    solution:
      "Разделяйте расчет производства кислорода и расчет его передачи в воду. Учитывайте эффективность массообмена конкретного устройства и проверяйте результат по фактической концентрации растворенного кислорода.",
    consequence: "Фактическая подача кислорода в воду ниже расчетной",
  },
  {
    number: "04",
    title: "Выбор генератора без учета чистоты кислорода",
    problem:
      "Производительность PSA-генератора зависит от заданной чистоты продукта. При повышении концентрации кислорода доступный объемный расход может снижаться.",
    solution:
      "Сопоставляйте потребность хозяйства с паспортной производительностью генератора именно при выбранной концентрации кислорода. Не используйте максимальную производительность модели без проверки условий, при которых она достигается.",
    consequence: "Недооценка требуемой мощности оборудования",
  },
  {
    number: "05",
    title: "Недостаточная подготовка сжатого воздуха",
    problem:
      "Влага, масло и механические загрязнения в сжатом воздухе могут ухудшать работу адсорбентов и снижать стабильность производства кислорода.",
    solution:
      "Подбирайте компрессор, фильтры и осушитель как единую систему. Проверяйте требования производителя генератора к качеству входящего воздуха и точке росы.",
    consequence: "Снижение ресурса и нестабильная работа генератора",
  },
  {
    number: "06",
    title: "Отсутствие аварийного источника кислорода",
    problem:
      "Остановка компрессора, генератора или электроснабжения может привести к прекращению подачи кислорода. Для рыбоводческого хозяйства это критический технологический риск.",
    solution:
      "Предусматривайте независимый резервный источник: баллонную рампу, запас кислорода в емкости или другое решение, соответствующее масштабу хозяйства. Продумайте автоматическое переключение и аварийную сигнализацию.",
    consequence: "Риск потери рыбы при остановке основного оборудования",
  },
  {
    number: "07",
    title: "Отсутствие контроля растворенного кислорода",
    problem:
      "Давление и расход газа в магистрали не показывают, сколько кислорода фактически растворено в воде. При исправной газовой системе в бассейне все равно может возникнуть дефицит.",
    solution:
      "Устанавливайте датчики растворенного кислорода в технологически значимых точках. Определяйте рабочие и аварийные пороги совместно с технологом, учитывая вид рыбы и условия выращивания.",
    consequence: "Позднее обнаружение ухудшения условий содержания рыбы",
  },
  {
    number: "08",
    title: "Расчет только по объему бассейнов",
    problem:
      "Объем воды показывает вместимость системы, но не определяет количество кислорода, которое необходимо производить. Два бассейна одинакового объема могут иметь совершенно разную биомассу, кормовую нагрузку и водообмен.",
    solution:
      "Используйте объем бассейнов как один из параметров гидравлической схемы. Основу расчета потребления формируйте по нагрузке рыбы, кормлению, биофильтрации и параметрам воды.",
    consequence: "Ошибочная оценка потребности в кислороде",
  },
];

export const engineeringMistakesImagePrompt =
  "Premium photorealistic industrial aquaculture engineering scene showing a modern recirculating aquaculture system with circular fish tanks, stainless steel pipes, oxygen supply manifold, dissolved oxygen sensor and compact industrial PSA oxygen generator in the background. A technical engineer inspecting instrumentation and water quality, natural clean industrial lighting, realistic equipment, restrained grey and dark blue palette with subtle red accents, professional B2B engineering photography, no text, landscape 16:9.";

function MistakeCard({ item }) {
  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="text-[13px] font-bold text-slate-400">
          {item.number}
        </span>

        <span className="rounded-md bg-slate-100 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Типичная ошибка
        </span>
      </div>

      <h3 className="mb-5 text-xl font-bold leading-snug tracking-tight text-[#1b3541]">
        {item.title}
      </h3>

      <div className="mb-5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-500">
          В чем проблема
        </span>

        <p className="m-0 text-sm leading-relaxed text-slate-600">
          {item.problem}
        </p>
      </div>

      <div className="mb-5 rounded-lg bg-slate-50 p-4 sm:p-5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#456473]">
          Как правильно
        </span>

        <p className="m-0 text-sm leading-relaxed text-[#344d58]">
          {item.solution}
        </p>
      </div>

      <div className="mt-auto flex flex-col gap-1 border-t border-slate-100 pt-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Возможное последствие
        </span>

        <strong className="text-[13px] font-semibold leading-relaxed text-[#9b5146]">
          {item.consequence}
        </strong>
      </div>
    </article>
  );
}

export default function EngineeringMistakes() {
  return (
    <section
      className="bg-[#f5f7f8] py-16 sm:py-20 lg:py-24"
      id="engineering-mistakes"
    >
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px] sm:w-[calc(100%-48px)]">
        {/* Вступление */}
        <div className="mb-10 max-w-[780px] sm:mb-11">
          <span className="mb-3 block text-[13px] font-semibold uppercase tracking-wider text-[#647985]">
            Инженерный подход
          </span>

          <h2 className="mb-5 text-3xl font-semibold leading-tight tracking-tight text-[#172f3b] sm:text-4xl lg:text-[46px]">
            8 ошибок при проектировании
            <br className="hidden sm:block" />
            кислородоснабжения
          </h2>

          <p className="m-0 text-[15px] leading-relaxed text-[#586b75] sm:text-[17px] sm:leading-7">
            Недостаточно выбрать генератор с подходящей производительностью.
            Нужно рассчитать всю цепочку — от потребности рыбоводческого
            хозяйства до фактического растворения кислорода в воде. Ошибки
            на любом этапе могут повлиять на стабильность технологического
            процесса.
          </p>
        </div>

        {/* Иллюстрация */}
        <div className="mb-10">
          <div className="flex min-h-[200px] items-center justify-center rounded-xl border border-dashed border-[#b7c5cb] bg-[#eaf0f2] p-6 text-center sm:min-h-[300px]">
            <div>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
              </div>

              <span className="block text-sm font-semibold text-[#607681]">
                Изображение инженерного контроля УЗВ
              </span>
            </div>
          </div>

          <p className="mt-2.5 text-[13px] leading-relaxed text-[#778891]">
            Расчет кислородоснабжения должен учитывать и оборудование
            газогенерации, и параметры водной среды.
          </p>
        </div>

        {/* Карточки ошибок */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
          {mistakes.map((item) => (
            <MistakeCard key={item.number} item={item} />
          ))}
        </div>

        {/* Контрольный список */}
        <div className="mt-10 grid grid-cols-1 gap-7 rounded-2xl bg-[#e8eef0] p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <div>
            <span className="mb-2.5 block text-[11px] font-bold uppercase tracking-wider text-[#647985]">
              Перед подбором оборудования
            </span>

            <h3 className="mb-3 text-2xl font-bold leading-tight text-[#1b3541]">
              Что необходимо определить
            </h3>

            <p className="m-0 text-sm leading-relaxed text-[#5c6e77]">
              Минимальный набор исходных данных, который поможет избежать
              ошибок при предварительном расчете системы.
            </p>
          </div>

          <ul className="m-0 grid list-none grid-cols-1 content-center gap-x-6 gap-y-4 p-0 sm:grid-cols-2">
            {[
              "Вид рыбы и максимальная расчетная биомасса",
              "Суточная и максимальная подача корма",
              "Температура воды и целевая концентрация кислорода",
              "Расход воды через бассейны и фильтрационные контуры",
              "Способ насыщения воды кислородом",
              "Требуемая чистота и давление кислорода",
              "Режим работы и требования к резервированию",
            ].map((item) => (
              <li
                key={item}
                className="relative pl-5 text-[13px] leading-relaxed text-[#344d58] before:absolute before:left-0 before:top-[7px] before:h-2 before:w-2 before:rounded-full before:bg-[#d94336] before:content-['']"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#183744] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <h3 className="mb-2 text-xl font-bold leading-snug text-white sm:text-[22px]">
              Начните с расчета потребности в кислороде
            </h3>

            <p className="m-0 max-w-[650px] text-sm leading-relaxed text-[#c3d0d5]">
              Используйте исходные параметры хозяйства, чтобы определить
              предварительную производительность генератора и состав системы.
            </p>
          </div>

          <a
            href="#aquaculture-calculator"
            className="inline-flex shrink-0 items-center gap-4 rounded-lg bg-white px-5 py-4 text-sm font-semibold text-[#183744] no-underline transition-colors hover:bg-[#e8eef0]"
          >
            Рассчитать кислородоснабжение
            <span aria-hidden="true" className="text-xl">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
