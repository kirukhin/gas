
import Head from "next/head";
import Link from "next/link";
import data from "../../components/data.js";
import Breadcrumbs from "../../components/Breadcrumbs";
import PageHero from "../../components/PageHero";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://blitzgas.ru";

const formatPrice = (price) => {
  if (typeof price !== "number") return "По запросу";
  return `${price.toLocaleString("ru-RU")} ₽`;
};

const formatVolume = (volume) => {
  if (typeof volume !== "number") return "—";
  return `${volume.toLocaleString("ru-RU")} л`;
};

export default function NitrogenGeneratorPage({ model, slug }) {
  if (!model) return null;

  const canonical = `${SITE}/nitrogenerators/${slug}`;

  const breadcrumbs = [
    { name: "Главная", href: "/" },
    { name: "Азотные генераторы", href: "/nitrogenerators" },
    { name: model.model, href: `/nitrogenerators/${slug}` },
  ];

  // Характеристики производительности находятся в model.performance
  const performance = model.performance || [];

  // Ресиверы находятся внутри model.equipment
  const airReceiver = model.equipment?.vResiver;
  const nitrogenReceiver = model.equipment?.nResiver;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: model.model,
    description: `Промышленный генератор азота PSA ${model.model}. Производительность и расход воздуха зависят от требуемой чистоты азота.`,
    image: `${SITE}${model.url}`,
    brand: {
      "@type": "Brand",
      name: "Блицгаз",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "RUB",
      price: model.price,
      availability: "https://schema.org/InStock",
      url: canonical,
    },
  };

  const breadcrumbSchema = {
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
        name: "Азотные генераторы",
        item: `${SITE}/nitrogenerators`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: model.model,
        item: canonical,
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{model.model} — характеристики и цена | Блицгаз</title>

        <meta
          name="description"
          content={`${model.model}: промышленный PSA-генератор азота. Производительность, чистота азота, расход воздуха, ресиверы и стоимость оборудования.`}
        />

        <link rel="canonical" href={canonical} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
      </Head>

      <PageHero
        variant="compact"
        title={model.model}
        breadcrumbs={<Breadcrumbs items={breadcrumbs} theme="light" />}
        image="/assets/nitrogen/hero.png"
        imageAlt={model.model}
      />

      <main className="bg-white text-slate-800">
        <section className="container mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            {/* Изображение и цена */}
            <div>
              <div className="flex min-h-[320px] items-center justify-center rounded-2xl bg-slate-50 p-8">
                <img
                  src={model.url}
                  alt={model.model}
                  className="max-h-[360px] w-full object-contain"
                />
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 p-6">
                <div className="text-sm text-slate-500">
                  Стоимость генератора
                </div>

                <div className="mt-2 text-3xl font-bold text-slate-900">
                  {formatPrice(model.price)}
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Итоговая конфигурация станции и стоимость оборудования
                  определяются с учетом требуемой производительности,
                  чистоты и давления азота.
                </p>

                <Link
                  href="/#config"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                  Сконфигурировать газоснабжение
                </Link>
              </div>
            </div>

            {/* Основные характеристики */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-slate-900">
                Основные характеристики
              </h2>

              <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="text-slate-600">Модель</span>
                  <span className="text-right font-semibold text-slate-900">
                    {model.model}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="text-slate-600">Технология</span>
                  <span className="text-right font-semibold text-slate-900">
                    PSA / КЦА
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="text-slate-600">Тип газа</span>
                  <span className="text-right font-semibold text-slate-900">
                    Азот (N₂)
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="text-slate-600">
                    Диапазон чистоты
                  </span>
                  <span className="text-right font-semibold text-slate-900">
                    {performance.length
                      ? `${performance[0].purity} – ${
                          performance[performance.length - 1].purity
                        }`
                      : "—"}
                  </span>
                </div>
              </div>

              {/* Производительность и расход воздуха */}
              <h3 className="mb-4 mt-10 text-xl font-bold text-slate-900">
                Производительность и расход воздуха
              </h3>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[440px] text-sm">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        Чистота азота
                      </th>
                      <th className="px-4 py-3 text-right">
                        Производительность
                      </th>
                      <th className="px-4 py-3 text-right">
                        Расход воздуха
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {performance.map((point) => (
                      <tr
                        key={point.purity}
                        className="border-t border-slate-200"
                      >
                        <td className="px-4 py-3 font-medium text-slate-800">
                          {point.purity}
                        </td>

                        <td className="px-4 py-3 text-right font-semibold text-slate-900">
                          {point.productFlowNm3h} Nm³/ч
                        </td>

                        <td className="px-4 py-3 text-right text-slate-700">
                          {point.airConsumptionNm3min} м³/мин
                        </td>
                      </tr>
                    ))}

                    {performance.length === 0 && (
                      <tr>
                        <td
                          colSpan={3}
                          className="px-4 py-6 text-center text-slate-500"
                        >
                          Данные о производительности отсутствуют
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Производительность генератора и расход сжатого воздуха
                зависят от требуемой чистоты получаемого азота.
              </p>
            </div>
          </div>
        </section>

        {/* Комплектация ресиверами */}
        {(airReceiver || nitrogenReceiver) && (
          <section className="bg-slate-50 py-16">
            <div className="container mx-auto max-w-6xl px-6">
              <h2 className="mb-3 text-2xl font-bold text-slate-900">
                Комплектация ресиверами
              </h2>

              <p className="mb-8 max-w-3xl leading-7 text-slate-600">
                Для стабильной работы станции предусматриваются ресиверы
                сжатого воздуха и произведенного азота. Их объемы указаны
                в базовой комплектации модели.
              </p>

              <div className="grid gap-6 md:grid-cols-2">
                {airReceiver && (
                  <article className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-5 flex min-h-[150px] items-center justify-center bg-slate-50 p-4">
                      <img
                        src={airReceiver.url}
                        alt={airReceiver.model}
                        className="max-h-[150px] w-full object-contain"
                      />
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900">
                      Воздушный ресивер
                    </h3>

                    <p className="mt-2 text-slate-600">
                      {airReceiver.model}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                      <span className="text-sm text-slate-500">
                        Объем
                      </span>
                      <span className="font-semibold text-slate-900">
                        {formatVolume(airReceiver.inputReceiverVolumeL)}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-4">
                      <span className="text-sm text-slate-500">
                        Стоимость
                      </span>
                      <span className="font-semibold text-slate-900">
                        {formatPrice(airReceiver.price)}
                      </span>
                    </div>
                  </article>
                )}

                {nitrogenReceiver && (
                  <article className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-5 flex min-h-[150px] items-center justify-center bg-slate-50 p-4">
                      <img
                        src={nitrogenReceiver.url}
                        alt={nitrogenReceiver.model}
                        className="max-h-[150px] w-full object-contain"
                      />
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900">
                      Азотный ресивер
                    </h3>

                    <p className="mt-2 text-slate-600">
                      {nitrogenReceiver.model}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                      <span className="text-sm text-slate-500">
                        Объем
                      </span>
                      <span className="font-semibold text-slate-900">
                        {formatVolume(
                          nitrogenReceiver.outputReceiverVolumeL
                        )}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-4">
                      <span className="text-sm text-slate-500">
                        Стоимость
                      </span>
                      <span className="font-semibold text-slate-900">
                        {formatPrice(nitrogenReceiver.price)}
                      </span>
                    </div>
                  </article>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Описание технологии */}
        <section className="py-16">
          <div className="container mx-auto max-w-4xl px-6">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              Генератор азота PSA {model.model}
            </h2>

            <p className="mb-4 leading-7 text-slate-700">
              Генератор азота PSA предназначен для получения азота
              непосредственно на предприятии из атмосферного воздуха.
              Разделение газов происходит методом короткоцикловой
              безнагревной адсорбции (КЦА).
            </p>

            <p className="mb-4 leading-7 text-slate-700">
              Подготовленный сжатый воздух поступает в адсорбционные
              колонны, где кислород преимущественно задерживается
              углеродным молекулярным ситом. На выходе получается азот
              с заданной чистотой, который направляется в ресивер
              или непосредственно к потребителю.
            </p>

            <p className="leading-7 text-slate-700">
              При подборе установки необходимо учитывать требуемый
              расход азота, чистоту, рабочее давление и режим
              потребления газа. Для комплексного подбора оборудования
              используйте конфигуратор газоснабжения.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/nitrogenerators"
                className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-3 font-medium text-slate-700 transition hover:border-red-600 hover:text-red-600"
              >
                Все азотные генераторы
              </Link>

              <Link
                href="/#config"
                className="inline-flex items-center rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                Сконфигурировать газоснабжение
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export async function getStaticPaths() {
  const generators = data.nitrogen || {};

  return {
    paths: Object.keys(generators).map((key) => ({
      params: {
        slug: key.toLowerCase(),
      },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const generators = data.nitrogen || {};

  const entry = Object.entries(generators).find(
    ([key]) => key.toLowerCase() === params.slug.toLowerCase()
  );

  if (!entry) {
    return {
      notFound: true,
    };
  }

  const [key, model] = entry;

  return {
    props: {
      model,
      slug: key.toLowerCase(),
    },
  };
}
