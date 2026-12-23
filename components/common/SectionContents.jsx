
import React from "react";

export default function SectionContents({ items, title = "Содержание инженерного руководства" }) {
  return (
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 text-center">
          <h2 className="text-xl font-bold text-gray-800">
            {title}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Используйте быстрые ссылки для перехода к интересующему разделу.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {items.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group rounded-xl border border-gray-200 bg-white p-4 text-center transition duration-200 hover:border-red-500 hover:shadow-md sm:p-5"
            >
              <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-sm font-bold text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                {index + 1}
              </div>

              <div className="text-sm font-semibold text-gray-700 transition group-hover:text-red-600">
                {item.title}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
