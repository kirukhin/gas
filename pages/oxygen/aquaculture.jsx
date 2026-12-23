
import Head from "next/head";

import PageLayout from "../../components/PageLayout";
import PageHero from "../../components/PageHero";
import Breadcrumbs from "../../components/Breadcrumbs";

// Компоненты страницы аквакультуры
import Intro from "../../components/aquaculture/Intro";
import AquacultureSystems from "../../components/aquaculture/AquacultureSystems";
import FishApplications from "../../components/aquaculture/FishApplications";
import OxygenRequirements from "../../components/aquaculture/OxygenRequirements";
import OxygenConsumption from "../../components/aquaculture/OxygenConsumption";
import OxygenGeneration from "../../components/aquaculture/OxygenGeneration";
import OxygenDelivery from "../../components/aquaculture/OxygenDelivery";
import EquipmentSystem from "../../components/aquaculture/EquipmentSystem";
import GasSupplyComparison from "../../components/aquaculture/GasSupplyComparison";
import EngineeringMistakes from "../../components/aquaculture/EngineeringMistakes";
import AquacultureFAQ from "../../components/aquaculture/AquacultureFAQ";
import AquacultureCalculator from "../../components/aquaculture/AquacultureCalculator";

// Общая навигация по SEO-страницам
import SectionContents from "../../components/common/SectionContents";
import SectionNavigation from "../../components/common/SectionNavigation";

// Разделы страницы и их якоря
const navigationItems = [
  { id: "intro", title: "Введение" },
  { id: "systems", title: "Типы хозяйств" },
  { id: "fish-applications", title: "Виды рыб" },
  { id: "oxygen-requirements", title: "Требования к O₂" },
  { id: "oxygen-consumption", title: "Расчёт потребления" },
  { id: "oxygen-generation", title: "Генерация кислорода" },
  { id: "oxygen-delivery", title: "Подача кислорода" },
  { id: "equipment-system", title: "Система оборудования" },
  { id: "comparison", title: "Сравнение" },
  { id: "mistakes", title: "Ошибки" },
  { id: "faq", title: "FAQ" },
  { id: "aquaculture-calculator", title: "Калькулятор" },
];

// Унифицированный якорь раздела
function PageAnchor({ id, children }) {
  return (
    <div id={id} className="scroll-mt-24">
      {children}
    </div>
  );
}

export default function AquaculturePage() {
  const SITE =
    process.env.NEXT_PUBLIC_SITE_URL || "https://blitzgas.ru";

  const canonical = `${SITE}/oxygen/aquaculture`;

  const breadcrumbs = [
    { name: "Главная", href: "/" },
    { name: "Генерация кислорода", href: "/oxygen" },
    {
      name: "Кислород для аквакультуры",
      href: "/oxygen/aquaculture",
    },
  ];

  const pageTitle =
    "Кислород для аквакультуры и рыбных хозяйств — расчёт расхода и подбор генератора | Блицгаз";

  const pageDescription =
    "Инженерное руководство по организации кислородного снабжения рыбных хозяйств и УЗВ. Требования к растворённому кислороду, расчёт потребления, PSA-генераторы, способы подачи кислорода в воду и подбор оборудования.";

  const jsonLdBreadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: SITE,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Генерация кислорода",
        item: `${SITE}/oxygen`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Кислород для аквакультуры",
        item: canonical,
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{pageTitle}</title>

        <meta name="description" content={pageDescription} />

        <meta
          name="keywords"
          content="кислород для аквакультуры, кислород для рыбных хозяйств, кислород для УЗВ, генератор кислорода для рыбоводства, кислород для выращивания рыбы, расчёт потребления кислорода рыбами, кислородная станция для рыбного хозяйства, PSA генератор кислорода, промышленный кислород для аквакультуры"
        />

        <link rel="canonical" href={canonical} />

        <meta
          property="og:title"
          content="Кислород для аквакультуры — инженерное руководство | Блицгаз"
        />

        <meta
          property="og:description"
          content="Расчёт потребления кислорода, генерация PSA, способы подачи кислорода в воду и подбор оборудования для рыбных хозяйств."
        />

        <meta
          property="og:image"
          content={`${SITE}/assets/og-aquaculture.jpg`}
        />

        <meta property="og:type" content="article" />

        <meta property="og:url" content={canonical} />
      </Head>

      <PageLayout
        title={pageTitle}
        description={pageDescription}
        canonical={canonical}
        breadcrumb={breadcrumbs}
        jsonLd={jsonLdBreadcrumbs}
        hero={
          <PageHero
            variant="extended"
            eyebrow="Инженерное руководство BlitzGas"
            title="Кислород для аквакультуры"
            breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
            description="Проектирование систем кислородного снабжения для рыбных хозяйств, установок замкнутого водоснабжения и промышленных рыбоводческих комплексов."
            secondaryDescription="Разбираем требования к растворённому кислороду, оцениваем потребление рыб и биосистемы, рассматриваем технологии генерации и подачи кислорода в воду. В конце — предварительный расчёт и подбор оборудования."
            actions={[
              {
                label: "Рассчитать оборудование",
                href: "#aquaculture-calculator",
                variant: "primary",
              },
              {
                label: "Оценить потребление кислорода",
                href: "#oxygen-consumption",
                variant: "secondary",
              },
            ]}
            stats={[
              {
                value: "RAS",
                label: "установки замкнутого водоснабжения",
              },
              {
                value: "PSA",
                label: "генерация кислорода",
              },
              {
                value: "24/7",
                label: "непрерывное снабжение",
              },
              {
                value: "B2B",
                label: "инженерные решения",
              },
            ]}
          />
        }
      >
        {/* Полное содержание страницы */}
        <SectionContents items={navigationItems} />

        {/* Компактная закреплённая навигация */}
        <SectionNavigation
          items={navigationItems}
          topOffset={64}
        />

        {/* Основы кислородного снабжения */}
        <PageAnchor id="intro">
          <Intro />
        </PageAnchor>

        {/* Типы рыбных хозяйств */}
        <AquacultureSystems />

        {/* Применение для разных видов рыб */}
        <FishApplications />

        {/* Требования к растворённому кислороду */}
        <OxygenRequirements />

        {/* Расчёт потребления кислорода */}
        <OxygenConsumption />

        {/* Генерация кислорода PSA */}
        <OxygenGeneration />

        {/* Технологии растворения кислорода в воде */}
        <OxygenDelivery />

        {/* Состав кислородной станции */}
        <PageAnchor id="equipment-system">
          <EquipmentSystem />
        </PageAnchor>

        {/* Сравнение способов газоснабжения */}
        <PageAnchor id="comparison">
          <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-8">
                <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.18em] text-red-600">
                  Выбор системы газоснабжения
                </span>

                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Генератор кислорода, баллоны или жидкий кислород
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-500 sm:text-base">
                  Сравнение вариантов снабжения кислородом с учётом
                  производительности хозяйства, логистики, затрат и требований
                  к резервированию.
                </p>
              </div>

              <GasSupplyComparison />
            </div>
          </section>
        </PageAnchor>

        {/* Типовые инженерные ошибки */}
        <PageAnchor id="mistakes">
          <EngineeringMistakes />
        </PageAnchor>

        {/* FAQ */}
        <PageAnchor id="faq">
          <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-8">
                <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.18em] text-red-600">
                  FAQ
                </span>

                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Часто задаваемые вопросы
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-500 sm:text-base">
                  Ответы на практические вопросы о генерации, потреблении и
                  подаче кислорода в рыбоводческих системах.
                </p>
              </div>

              <AquacultureFAQ />
            </div>
          </section>
        </PageAnchor>

        {/* Калькулятор */}
        <PageAnchor id="aquaculture-calculator">
          <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-8">
                <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.18em] text-red-600">
                  Онлайн-калькулятор
                </span>

                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Рассчитайте потребность в кислороде и подберите оборудование
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-500 sm:text-base">
                  Получите предварительную оценку потребления кислорода для
                  рыбного хозяйства или перейдите к подбору генератора и
                  основного оборудования системы газоснабжения.
                </p>
              </div>

              <AquacultureCalculator />
            </div>
          </section>
        </PageAnchor>
      </PageLayout>
    </>
  );
}
