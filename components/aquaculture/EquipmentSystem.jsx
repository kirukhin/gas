
import React from "react";

const equipment = [
  {
    id: "compressor",
    number: "01",
    title: "Воздушный компрессор",
    subtitle: "Источник сжатого воздуха",
    description:
      "Обеспечивает подачу атмосферного воздуха под давлением, необходимым для работы кислородного генератора. Производительность компрессора подбирается с учетом расхода воздуха генератором и режима его работы.",
    details: [
      "Расход воздуха с учетом требований генератора",
      "Рабочее давление и режим эксплуатации",
      "Резерв по производительности",
    ],
    image: "/assets/oxygen/compressor.png",
    imageAlt: "Промышленный воздушный компрессор для кислородной станции",
  },
  {
    id: "air-treatment",
    number: "02",
    title: "Подготовка сжатого воздуха",
    subtitle: "Фильтры и осушитель",
    description:
      "Удаляет из сжатого воздуха влагу, масло и механические загрязнения. Качество подготовки воздуха напрямую влияет на стабильность работы адсорбентов и ресурс кислородного генератора.",
    details: [
      "Фильтрация механических частиц",
      "Удаление масляных аэрозолей",
      "Осушение до требуемой точки росы",
    ],
    image: "/assets/oxygen/airtreatment.png",
    imageAlt: "Система подготовки сжатого воздуха с фильтрами и осушителем",
  },
  {
    id: "generator",
    number: "03",
    title: "Генератор кислорода",
    subtitle: "Производство кислорода по технологии КЦА",
    description:
      "Выделяет кислород из подготовленного воздуха методом короткоцикловой безнагревной адсорбции. Производительность и чистота газа выбираются по расчетной потребности хозяйства и характеристикам системы насыщения воды.",
    details: [
      "Производительность при заданной чистоте",
      "Автоматическое переключение адсорберов",
      "Контроль давления и параметров газа",
    ],
    image: "/assets/oxygen/generator.png",
    imageAlt: "Промышленный генератор кислорода КЦА с адсорбционными колоннами",
  },
  {
    id: "receiver",
    number: "04",
    title: "Ресивер кислорода",
    subtitle: "Накопление и стабилизация подачи",
    description:
      "Создает запас газообразного кислорода и сглаживает колебания между производительностью генератора и текущим потреблением. Объем ресивера рассчитывается с учетом давления, расхода и допустимых колебаний в системе.",
    details: [
      "Сглаживание кратковременных пиков расхода",
      "Стабилизация давления в магистрали",
      "Запас газа на переходные режимы",
    ],
    image: "/assets/oxygen/receiver.png",
    imageAlt: "Вертикальный промышленный ресивер кислорода",
  },
  {
    id: "distribution",
    number: "05",
    title: "Распределительная система",
    subtitle: "Трубопроводы и регулирование",
    description:
      "Доставляет кислород от генераторной до точек потребления. Система включает трубопроводы, запорную арматуру, редукторы, расходомеры и регулирующие клапаны.",
    details: [
      "Разделение на линии и технологические зоны",
      "Регулирование давления и расхода",
      "Материалы и арматура, совместимые с кислородом",
    ],
    image: "/assets/oxygen/distribution.png",
    imageAlt: "Промышленная система распределения кислорода с арматурой и расходомерами",
  },
  {
    id: "oxygenation",
    number: "06",
    title: "Оборудование насыщения воды",
    subtitle: "Передача кислорода в водный контур",
    description:
      "Обеспечивает контакт газообразного кислорода с водой и его растворение. Конкретное решение выбирается по расходу воды, требуемому приросту растворенного кислорода, гидравлической схеме и условиям эксплуатации.",
    details: [
      "Напорные сатураторы и sidestream-системы",
      "Вентури-инжекторы и контактные устройства",
      "Диффузоры и U-образные контактные колонны",
    ],
    image: "/assets/oxygen/oxygenation.png",
    imageAlt: "Оборудование для насыщения воды кислородом в рыбоводческом хозяйстве",
  },
  {
    id: "monitoring",
    number: "07",
    title: "Контроль и автоматизация",
    subtitle: "Мониторинг параметров газоснабжения и воды",
    description:
      "Контролирует работу генератора и системы подачи, а также состояние водной среды. Датчики растворенного кислорода помогают поддерживать заданный режим и своевременно выявлять отклонения.",
    details: [
      "Контроль растворенного кислорода в воде",
      "Контроль давления и расхода газа",
      "Сигнализация отклонений и аварийных режимов",
    ],
    image: "/assets/oxygen/monitoring.png",
    imageAlt: "Система контроля растворенного кислорода и автоматизации газоснабжения",
  },
  {
    id: "backup",
    number: "08",
    title: "Резервное кислородоснабжение",
    subtitle: "Защита от остановки подачи",
    description:
      "Предусматривает независимый источник кислорода на случай отключения электричества, остановки генератора или отказа основного оборудования. Для хозяйств с высокой плотностью посадки резерв должен быть частью проекта, а не дополнительной опцией.",
    details: [
      "Баллонная рампа или резервная емкость",
      "Автоматическое или оперативное переключение",
      "Аварийное питание критически важных узлов",
    ],
    image: "/assets/oxygen/backup.png",
    imageAlt: "Резервная система кислородоснабжения с баллонной рампой",
  },
];

function EquipmentCard({ item }) {
  return (
    <article
      id={`equipment-${item.id}`}
      className="grid min-h-[280px] grid-cols-[38%_minmax(0,1fr)] overflow-hidden rounded-[14px] border border-[#e1e8eb] bg-white max-[640px]:grid-cols-1"
    >
      <div className="relative min-h-full bg-[#eaf0f2] p-[14px] max-[640px]:min-h-[190px]">
        <img
          src={item.image}
          alt={item.imageAlt}
          className="block h-full min-h-[250px] w-full rounded-sm object-cover max-[640px]:min-h-[160px]"
          loading="lazy"
        />

        <span className="absolute left-6 top-6 grid h-[34px] w-[34px] place-items-center rounded-full bg-white text-xs font-bold text-[#244554] shadow-sm">
          {item.number}
        </span>
      </div>

      <div className="p-[26px_24px] max-[640px]:p-[22px]">
        <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#647985]">
          {item.subtitle}
        </span>

        <h3 className="mb-3 text-xl font-bold leading-tight text-[#1b3541]">
          {item.title}
        </h3>

        <p className="mb-4 text-sm leading-[1.6] text-[#5c6e77]">
          {item.description}
        </p>

        <ul className="m-0 grid list-none gap-2 p-0">
          {item.details.map((detail) => (
            <li
              key={detail}
              className="relative pl-4 text-[13px] leading-[1.45] text-[#344d58] before:absolute before:left-0 before:top-[7px] before:h-[5px] before:w-[5px] before:rounded-full before:bg-[#d94336] before:content-['']"
            >
              {detail}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function EquipmentSystem() {
  return (
    <section
      className="equipment-system section bg-[#f5f7f8] py-[100px] max-[640px]:py-16"
      id="equipment-system"
    >
      <div className="mx-auto w-[min(1200px,calc(100%-48px))] max-[640px]:w-[min(100%-32px,1200px)]">
        {/* Вводная часть */}
        <div className="mb-12 max-w-[760px] max-[640px]:mb-8">
          <span className="mb-3 block text-[13px] font-semibold uppercase tracking-[0.06em] text-[#647985]">
            Комплексное решение
          </span>

          <h2 className="mb-5 text-[clamp(30px,4vw,46px)] font-bold leading-[1.12] tracking-[-0.035em] text-[#172f3b]">
            Из чего состоит система
            <br />
            кислородоснабжения
          </h2>

          <p className="m-0 text-[17px] leading-[1.7] text-[#586b75] max-[640px]:text-[15px]">
            Генератор кислорода — центральный элемент системы, но для
            стабильной подачи газа в рыбоводческий бассейн требуется
            комплекс оборудования. Состав зависит от производительности,
            схемы водооборота, способа насыщения воды и требований к
            надежности хозяйства.
          </p>
        </div>

        {/* Общая технологическая схема */}
        <div className="mb-14">
          <div className="overflow-hidden rounded-2xl border border-[#e1e8eb] bg-white">
            <img
              src="/assets/oxygen/onemorescheme.png"
              alt="Технологическая схема системы кислородоснабжения рыбоводческого хозяйства: компрессор, подготовка воздуха, генератор, ресивер, распределение и насыщение воды"
              className="block h-auto w-full object-contain"
              loading="lazy"
            />
          </div>

          <p className="mb-0 mt-3 text-[13px] leading-[1.5] text-[#778891]">
            Типовая функциональная схема. Фактическая компоновка и состав
            оборудования определяются проектом.
          </p>
        </div>

        {/* Карточки оборудования */}
        <div className="grid grid-cols-2 gap-5 max-[1000px]:grid-cols-1">
          {equipment.map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>

        {/* Информационный блок */}
        <div className="mt-8 flex gap-[18px] rounded-[14px] border border-[#dce5e8] bg-white p-7 max-[640px]:p-[22px]">
          <div className="flex h-[34px] w-[34px] flex-[0_0_34px] items-center justify-center rounded-full bg-[#eaf0f2] text-lg font-bold text-[#31505e]">
            !
          </div>

          <div>
            <h3 className="mb-2 text-lg font-bold text-[#1b3541]">
              Генератор не заменяет систему жизнеобеспечения УЗВ
            </h3>

            <p className="m-0 text-sm leading-[1.65] text-[#5c6e77]">
              Кислородное оборудование решает задачу производства и подачи
              газа. Оно не заменяет циркуляцию воды, механическую фильтрацию,
              биофильтрацию и удаление углекислого газа. Эти подсистемы должны
              проектироваться совместно.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 flex items-center justify-between gap-7 rounded-[14px] bg-[#183744] p-8 max-[640px]:flex-col max-[640px]:items-start max-[640px]:px-[22px] max-[640px]:py-[26px]">
          <div>
            <h3 className="mb-2 text-[22px] font-bold text-white max-[640px]:text-xl">
              Подберем состав оборудования под вашу систему
            </h3>

            <p className="m-0 max-w-[650px] text-sm leading-[1.6] text-[#c3d0d5]">
              Рассчитаем потребность в кислороде и определим конфигурацию
              генератора и вспомогательного оборудования.
            </p>
          </div>

          <a
            href="#aquaculture-calculator"
            className="inline-flex flex-[0_0_auto] items-center gap-4 rounded-lg bg-white px-5 py-[15px] text-sm font-semibold text-[#183744] no-underline transition-colors duration-200 hover:bg-[#e8eef0]"
          >
            Рассчитать систему
            <span aria-hidden="true" className="text-xl">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
