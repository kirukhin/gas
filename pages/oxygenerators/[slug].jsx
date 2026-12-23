
import Head from "next/head";
import data from "../../components/data.js";
import Breadcrumbs from "../../components/Breadcrumbs";
import PageHero from "../../components/PageHero";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://blitzgas.ru";

const formatPrice = (price) => {
  if (typeof price !== "number") return "По запросу";
  return `${price.toLocaleString("ru-RU")} ₽`;
};

export default function OxygenGeneratorPage({ product, slug }) {
  const canonical = `${SITE}/oxygenerators/${slug}`;

  const breadcrumbs = [
    { name: "Главная", href: "/" },
    { name: "Кислородные генераторы", href: "/oxygenerators" },
    { name: product.model, href: canonical },
  ];

  const productivity = product.equipment?.productivity || [];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.model,
    description: `${product.model} — промышленный генератор кислорода PSA для производства кислорода на предприятии.`,
    image: `${SITE}${product.url}`,
    brand: {
      "@type": "Brand",
      name: "Блицгаз",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "RUB",
      price: product.price,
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
        name: "Кислородные генераторы",
        item: `${SITE}/oxygenerators`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.model,
        item: canonical,
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{`${product.model} — промышленный генератор кислорода PSA | Блицгаз`}</title>

        <meta
          name="description"
          content={`${product.model}: производительность ${productivity
            .map((item) => `${item.value} м³/ч при чистоте ${item.purity}`)
            .join(", ")}. Подбор промышленного генератора кислорода PSA.`}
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
        title={product.model}
        breadcrumbs={<Breadcrumbs items={breadcrumbs} theme="light" />}
        image="/assets/oxygen/hero.png"
        imageAlt={product.model}
        variant="compact"
      />

      <main className="bg-white text-gray-800">
        <div className="container mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <img
                  src={product.url || "/assets/adsorber.png"}
                  alt={product.model}
                  className="mx-auto max-h-[420px] w-full object-contain"
                />
              </div>

              <p className="mt-3 text-sm text-slate-500">
                Изображение оборудования носит иллюстративный характер.
                Комплектация установки определяется при подборе.
              </p>
            </div>

            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-700">
                Промышленный генератор кислорода PSA
              </p>

              <h1 className="mb-5 text-3xl font-bold text-slate-900">
                {product.model}
              </h1>

              <p className="mb-6 leading-relaxed text-slate-600">
                Генератор предназначен для получения кислорода из атмосферного
                воздуха методом короткоцикловой безнагревной адсорбции (PSA).
                Производительность зависит от требуемой чистоты кислорода.
              </p>

              <div className="mb-6 rounded-xl border border-slate-200 p-5">
                <div className="mb-2 text-sm text-slate-500">
                  Стоимость генератора
                </div>

                <div className="text-3xl font-bold text-slate-900">
                  {formatPrice(product.price)}
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  Ориентировочная стоимость генератора. Итоговая цена
                  газоснабжения зависит от состава оборудования и условий
                  эксплуатации.
                </p>
              </div>

              <a
                href="/#config"
                className="inline-flex w-full items-center justify-center rounded-lg bg-red-600 px-6 py-4 font-semibold text-white transition hover:bg-red-700 sm:w-auto"
              >
                Сконфигурировать газоснабжение
              </a>

              <a
                href="/oxygenerators"
                className="mt-4 block text-sm font-medium text-slate-600 transition hover:text-red-600"
              >
                ← Все кислородные генераторы
              </a>
            </div>
          </div>

          <section className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              Производительность при разной чистоте кислорода
            </h2>

            <p className="mb-5 max-w-3xl leading-relaxed text-slate-600">
              Производительность генератора зависит от требуемой концентрации
              кислорода. При выборе установки важно учитывать одновременно
              необходимый расход и чистоту газа.
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[520px] text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-5 py-4 text-left">Чистота кислорода</th>
                    <th className="px-5 py-4 text-left">Производительность</th>
                  </tr>
                </thead>

                <tbody>
                  {productivity.map((item) => (
                    <tr
                      key={item.purity}
                      className="border-t border-slate-200"
                    >
                      <td className="px-5 py-4 font-medium">
                        {item.purity}
                      </td>
                      <td className="px-5 py-4">
                        {item.value} м³/ч
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              Основные параметры
            </h2>

            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-slate-200">
                    <td className="w-1/2 bg-slate-50 px-5 py-4 text-slate-600">
                      Модель
                    </td>
                    <td className="px-5 py-4 font-medium">{product.id}</td>
                  </tr>

                  <tr className="border-b border-slate-200">
                    <td className="bg-slate-50 px-5 py-4 text-slate-600">
                      Расход сжатого воздуха
                    </td>
                    <td className="px-5 py-4 font-medium">
                      {product.airNeed} м³/мин
                    </td>
                  </tr>

                  <tr className="border-b border-slate-200">
                    <td className="bg-slate-50 px-5 py-4 text-slate-600">
                      Технология
                    </td>
                    <td className="px-5 py-4 font-medium">
                      PSA — короткоцикловая безнагревная адсорбция
                    </td>
                  </tr>

                  <tr>
                    <td className="bg-slate-50 px-5 py-4 text-slate-600">
                      Стоимость генератора
                    </td>
                    <td className="px-5 py-4 font-medium">
                      {formatPrice(product.price)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-16">
            <h2 className="mb-5 text-2xl font-bold text-slate-900">
              Комплектующие в составе системы
            </h2>

            <p className="mb-6 max-w-3xl leading-relaxed text-slate-600">
              Для стабильной работы генератора предусматриваются ресиверы
              сжатого воздуха и произведённого кислорода. Их объём и состав
              системы уточняются при инженерном подборе.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              {product.equipment?.vResiver && (
                <div className="rounded-xl border border-slate-200 p-5">
                  <h3 className="mb-2 font-semibold text-slate-900">
                    Воздушный ресивер
                  </h3>
                  <p className="text-sm text-slate-600">
                    {product.equipment.vResiver.model}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-800">
                    Объём:{" "}
                    {product.equipment.vResiver.inputReceiverVolumeL} л
                  </p>
                </div>
              )}

              {product.equipment?.oResiver && (
                <div className="rounded-xl border border-slate-200 p-5">
                  <h3 className="mb-2 font-semibold text-slate-900">
                    Кислородный ресивер
                  </h3>
                  <p className="text-sm text-slate-600">
                    {product.equipment.oResiver.model}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-800">
                    Объём:{" "}
                    {product.equipment.oResiver.outputReceiverVolumeL} л
                  </p>
                </div>
              )}
            </div>
          </section>

          <section className="mt-16 rounded-2xl bg-slate-50 p-8">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">
              Подбор системы кислородоснабжения
            </h2>

            <p className="mb-6 max-w-3xl leading-relaxed text-slate-600">
              Для подбора установки необходимо определить требуемую
              производительность, чистоту и давление кислорода, режим работы
              и состав оборудования подготовки сжатого воздуха.
            </p>

            <a
              href="/#config"
              className="inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Сконфигурировать газоснабжение
            </a>
          </section>
        </div>
      </main>
    </>
  );
}

export async function getStaticPaths() {
  const models = Object.keys(data.oxygen || {});

  return {
    paths: models.map((modelKey) => ({
      params: {
        slug: modelKey.toLowerCase(),
      },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const entry = Object.entries(data.oxygen || {}).find(
    ([modelKey]) => modelKey.toLowerCase() === params.slug.toLowerCase()
  );

  if (!entry) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      slug: params.slug,
      product: entry[1],
    },
  };
}
