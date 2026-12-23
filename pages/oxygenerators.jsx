
import Head from "next/head";
import Link from "next/link";
import data from "../components/data.js";
import Breadcrumbs from "../components/Breadcrumbs";
import PageHero from "../components/PageHero";
import { useState } from "react";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://blitzgas.ru";

export default function Oxygenerators() {
  const canonical = `${SITE}/oxygenerators`;
  const generators = data.oxygen;

  const breadcrumbs = [
    { name: "Главная", href: "/" },
    { name: "Кислородные генераторы", href: "/oxygenerators" },
  ];

  const models = Object.entries(generators).map(([key, model]) => ({
    ...model,
    slug: key.toLowerCase(),
  }));

  const purities = ["90%", "93%"];

  // По умолчанию показываем производительность при чистоте 90%
  const [activePurity, setActivePurity] = useState("90%");

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Кислородные генераторы PSA",
    itemListElement: models.map((m, i) => ({
      "@type": "Product",
      position: i + 1,
      name: m.model,
      image: `${SITE}${m.url}`,
      offers: {
        "@type": "Offer",
        priceCurrency: "RUB",
        price: m.price,
      },
    })),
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
        item: canonical,
      },
    ],
  };

  const formatPrice = (price) =>
    typeof price === "number"
      ? price.toLocaleString("ru-RU") + " ₽"
      : "По запросу";

  return (
    <>
      <Head>
        <title>
          Кислородные генераторы PSA — купить генератор кислорода O₂ | Блицгаз
        </title>

        <meta
          name="description"
          content="Промышленные генераторы кислорода PSA. Производство кислорода на предприятии. Производительность, чистота O₂, расход воздуха и стоимость оборудования."
        />

        <link rel="canonical" href={canonical} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
      </Head>

      <PageHero
        title="Кислородные генераторы PSA"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} theme="light" />}
        image="/assets/oxygen/hero.png"
        imageAlt="Кислородный генератор PSA"
        variant="compact"
      />

      <main className="bg-white text-gray-800">
        <div className="container mx-auto max-w-4xl px-6 pt-25">
          <p className="text-lg leading-relaxed text-gray-700">
            Промышленные генераторы кислорода PSA позволяют получать кислород
            непосредственно на предприятии из атмосферного воздуха. Такая
            технология обеспечивает стабильное снабжение газом без
            использования баллонов или жидкого кислорода.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            Производительность установок может варьироваться в широком
            диапазоне и подбирается в зависимости от требований
            технологического процесса, необходимой чистоты кислорода
            и режима работы предприятия.
          </p>
        </div>

        <section className="container mx-auto px-6 py-12">
          <h2 className="mb-6 text-2xl font-semibold">
            Модельный ряд кислородных генераторов
          </h2>

          <div className="mb-6 flex flex-wrap gap-2">
            {purities.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setActivePurity(p)}
                aria-pressed={activePurity === p}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  activePurity === p
                    ? "bg-red-600 text-white"
                    : "bg-slate-100 text-gray-700 hover:bg-slate-200"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-lg bg-white shadow-md">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-slate-100 text-gray-700">
                <tr>
                  <th className="px-4 py-3 text-left">Модель</th>
                  <th className="px-4 py-3 text-left">Производительность</th>
                  <th className="px-4 py-3 text-left">Чистота</th>
                  <th className="px-4 py-3 text-left">Расход воздуха</th>
                  <th className="px-4 py-3 text-left">Цена</th>
                </tr>
              </thead>

              <tbody>
                {models.map((m) => {
                  const point = m.equipment?.productivity?.find(
                    (p) => p.purity === activePurity
                  );

                  return (
                    <tr
                      key={m.id}
                      className="border-t border-slate-200 transition hover:bg-red-50/40"
                    >
                      <td className="p-0">
                        <Link
                          href={`/oxygenerators/${m.slug}`}
                          className="block h-full min-h-[52px] px-4 py-3 font-semibold text-red-600 transition hover:text-red-700"
                        >
                          {m.model}
                        </Link>
                      </td>

                      <td className="p-0">
                        <Link
                          href={`/oxygenerators/${m.slug}`}
                          className="block h-full min-h-[52px] px-4 py-3 text-gray-700"
                        >
                          {point ? `${point.value} Nm³/ч` : "—"}
                        </Link>
                      </td>

                      <td className="p-0">
                        <Link
                          href={`/oxygenerators/${m.slug}`}
                          className="block h-full min-h-[52px] px-4 py-3 text-gray-700"
                        >
                          {point ? point.purity : "—"}
                        </Link>
                      </td>

                      <td className="p-0">
                        <Link
                          href={`/oxygenerators/${m.slug}`}
                          className="block h-full min-h-[52px] px-4 py-3 text-gray-700"
                        >
                          {m.airNeed != null ? `${m.airNeed} м³/мин` : "—"}
                        </Link>
                      </td>

                      <td className="p-0">
                        <Link
                          href={`/oxygenerators/${m.slug}`}
                          className="block h-full min-h-[52px] px-4 py-3 font-semibold text-gray-900"
                        >
                          {formatPrice(m.price)}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="container mx-auto max-w-4xl px-6">
            <h2 className="mb-6 text-3xl font-bold">
              Промышленные генераторы кислорода
            </h2>

            <p className="mb-4">
              На странице представлен каталог кислородных генераторов PSA
              с указанием основных характеристик оборудования — производительности,
              чистоты кислорода, расхода воздуха и ориентировочной стоимости.
              Таблица моделей позволяет сравнить различные установки
              и подобрать генератор для конкретных производственных задач.
            </p>

            <p className="mb-4">
              Важно учитывать, что генератор кислорода является частью
              комплексной системы производства газа на предприятии.
              Для стабильной и эффективной работы станции требуется
              дополнительное оборудование подготовки воздуха и
              распределения газа.
            </p>

            <h3 className="mb-4 mt-10 text-xl font-semibold">
              Оборудование станции производства кислорода
            </h3>

            <p className="mb-4">
              Основным источником сжатого воздуха для установки служит
              промышленный{" "}
              <a href="/compressors" className="text-blue-600 hover:underline">
                компрессор
              </a>
              . Перед подачей в генератор воздух проходит подготовку
              в системе очистки, включающей{" "}
              <a href="/dryers" className="text-blue-600 hover:underline">
                осушители
              </a>{" "}
              и{" "}
              <a href="/filters" className="text-blue-600 hover:underline">
                фильтры
              </a>
              , которые удаляют влагу, масло и твердые примеси.
            </p>

            <p className="mb-4">
              После подготовки воздуха в генераторе PSA происходит
              разделение газов и получение кислорода требуемой чистоты.
              Полученный кислород может подаваться непосредственно
              в технологический процесс либо накапливаться в системе
              газовых ресиверов.
            </p>

            <p className="mb-4">
              Если в производственном процессе требуется повышенное
              давление кислорода, используются{" "}
              <a href="/dcompressors" className="text-blue-600 hover:underline">
                дожимающие компрессоры
              </a>
              , которые увеличивают давление газа после генератора
              до параметров технологической линии.
            </p>

            <h3 className="mb-4 mt-10 text-xl font-semibold">
              Подбор оборудования
            </h3>

            <p>
              Для проектирования станции производства кислорода
              необходимо учитывать требуемую производительность,
              чистоту газа, давление в системе и режим эксплуатации.
              Для предварительного подбора оборудования можно
              воспользоваться онлайн-инструментом на главной странице —{" "}
              <a
                href="https://blitzgas.ru/#config"
                className="text-blue-600 hover:underline"
              >
                конфигуратором станции производства газа
              </a>
              .
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
