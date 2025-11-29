import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FoodApi } from '../lib/api';

const FoodDetailPage = () => {
  const { slug } = useParams();

  const { data: food, isLoading } = useQuery({
    queryKey: ['food', slug],
    queryFn: () => FoodApi.detail(slug || ''),
    enabled: Boolean(slug),
  });

  if (isLoading || !food) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-night/70">
        Đang tải thông tin món ăn...
      </div>
    );
  }

  // Layout Mobile: Tất cả xếp dọc
  const MobileLayout = () => (
    <article className="mx-auto max-w-4xl px-4 py-8 lg:hidden">
      <p className="text-xs uppercase tracking-[0.5em] text-bamboo-500">Ẩm thực</p>
      <h1 className="mt-4 font-display text-3xl text-night">{food.name}</h1>
      <p className="mt-4 text-sm text-night/70">{food.summary}</p>

      {/* Hero Image */}
      {(food.heroImage || food.image) && (
        <div className="mt-8 overflow-hidden rounded-3xl border border-black">
          <img
            src={food.heroImage || food.image}
            alt={food.name}
            className="w-full"
          />
        </div>
      )}

      {/* Food Info */}
      <div className="mt-8 space-y-4 rounded-3xl border-2 border-black bg-white p-6">
        {food.category && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-night/70">Danh mục</span>
            <span className="font-semibold text-night capitalize">{food.category}</span>
          </div>
        )}
        {food.location && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-night/70">Địa điểm</span>
            <span className="font-semibold text-night">{food.location}</span>
          </div>
        )}
        {food.priceRange && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-night/70">Giá</span>
            <span className="font-semibold text-night">{food.priceRange}</span>
          </div>
        )}
        {food.servingSize && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-night/70">Khẩu phần</span>
            <span className="font-semibold text-night">{food.servingSize}</span>
          </div>
        )}
        {food.specialty && (
          <div className="mt-4 rounded-2xl bg-bamboo-50/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-bamboo-700">
              Đặc sản
            </p>
            <p className="mt-2 text-sm text-night">{food.specialty}</p>
          </div>
        )}
      </div>

      {/* Description */}
      {food.description && (
        <div className="prose prose-sm mt-8 max-w-none text-night/80 prose-headings:text-night">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{food.description}</ReactMarkdown>
        </div>
      )}

      {/* Ingredients */}
      {food.ingredients && food.ingredients.length > 0 && (
        <section className="mt-8 rounded-3xl border-2 border-black bg-white p-6">
          <h2 className="font-display text-xl text-night">Nguyên liệu</h2>
          <ul className="mt-4 space-y-2 text-sm text-night/80">
            {food.ingredients.map((ingredient, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-bamboo-500">•</span>
                <span>{ingredient}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Cooking Method */}
      {food.cookingMethod && (
        <section className="mt-8 rounded-3xl border-2 border-black bg-white p-6">
          <h2 className="font-display text-xl text-night">Cách chế biến</h2>
          <div className="prose prose-sm mt-4 max-w-none text-night/80">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{food.cookingMethod}</ReactMarkdown>
          </div>
        </section>
      )}

      {/* Nutrition Info */}
      {food.nutritionInfo && (
        <section className="mt-8 rounded-3xl border-2 border-black bg-white p-6">
          <h2 className="font-display text-xl text-night">Thông tin dinh dưỡng</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            {food.nutritionInfo.calories && (
              <div>
                <span className="text-night/70">Calories</span>
                <p className="font-semibold text-night">{food.nutritionInfo.calories} kcal</p>
              </div>
            )}
            {food.nutritionInfo.protein && (
              <div>
                <span className="text-night/70">Protein</span>
                <p className="font-semibold text-night">{food.nutritionInfo.protein}g</p>
              </div>
            )}
            {food.nutritionInfo.carbs && (
              <div>
                <span className="text-night/70">Carbs</span>
                <p className="font-semibold text-night">{food.nutritionInfo.carbs}g</p>
              </div>
            )}
            {food.nutritionInfo.fat && (
              <div>
                <span className="text-night/70">Fat</span>
                <p className="font-semibold text-night">{food.nutritionInfo.fat}g</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Gallery */}
      {food.gallery && food.gallery.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-xl text-night mb-4">Hình ảnh</h2>
          <div className="grid grid-cols-2 gap-4">
            {food.gallery.map((img, index) => (
              <div key={index} className="overflow-hidden rounded-2xl border border-black">
                <img src={img} alt={`${food.name} ${index + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tags */}
      {food.tags && food.tags.length > 0 && (
        <section className="mt-8">
          <div className="flex flex-wrap gap-2">
            {food.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black bg-white px-3 py-1 text-xs text-black"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}
    </article>
  );

  // Layout Desktop: Nội dung chính bên trái, sidebar bên phải
  const DesktopLayout = () => (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content - Left Side */}
        <article className="lg:col-span-2">
          <p className="text-xs uppercase tracking-[0.5em] text-bamboo-500">Ẩm thực</p>
          <h1 className="mt-4 font-display text-4xl text-night">{food.name}</h1>
          <p className="mt-4 text-lg text-night/70">{food.summary}</p>

          {/* Hero Image */}
          {(food.heroImage || food.image) && (
            <div className="mt-10 overflow-hidden rounded-3xl border-2 border-black">
              <img
                src={food.heroImage || food.image}
                alt={food.name}
                className="w-full"
              />
            </div>
          )}

          {/* Description */}
          {food.description && (
            <div className="prose prose-lg mt-10 max-w-none text-night/80 prose-headings:text-night">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{food.description}</ReactMarkdown>
            </div>
          )}

          {/* Ingredients */}
          {food.ingredients && food.ingredients.length > 0 && (
            <section className="mt-10 rounded-3xl border-2 border-black bg-white p-8">
              <h2 className="font-display text-2xl text-night">Nguyên liệu</h2>
              <ul className="mt-6 space-y-3 text-night/80">
                {food.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-bamboo-500 text-xl">•</span>
                    <span>{ingredient}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Cooking Method */}
          {food.cookingMethod && (
            <section className="mt-10 rounded-3xl border-2 border-black bg-white p-8">
              <h2 className="font-display text-2xl text-night">Cách chế biến</h2>
              <div className="prose prose-lg mt-6 max-w-none text-night/80">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{food.cookingMethod}</ReactMarkdown>
              </div>
            </section>
          )}

          {/* Gallery */}
          {food.gallery && food.gallery.length > 0 && (
            <section className="mt-10">
              <h2 className="font-display text-2xl text-night mb-6">Hình ảnh</h2>
              <div className="grid grid-cols-2 gap-6">
                {food.gallery.map((img, index) => (
                  <div key={index} className="overflow-hidden rounded-2xl border-2 border-black">
                    <img
                      src={img}
                      alt={`${food.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tags */}
          {food.tags && food.tags.length > 0 && (
            <section className="mt-10">
              <div className="flex flex-wrap gap-3">
                {food.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border-2 border-black bg-white px-4 py-2 text-sm text-black hover:bg-black hover:text-white transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Sidebar - Right Side */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            {/* Food Info */}
            <div className="rounded-3xl border-2 border-black bg-white p-6">
              <p className="text-xs uppercase tracking-[0.4em] text-black">Thông tin</p>
              <div className="mt-4 space-y-4 text-sm text-black">
                {food.category && (
                  <div className="flex items-center justify-between">
                    <span className="text-black/70">Danh mục</span>
                    <span className="font-semibold capitalize">{food.category}</span>
                  </div>
                )}
                {food.location && (
                  <div className="flex items-center justify-between">
                    <span className="text-black/70">Địa điểm</span>
                    <span className="font-semibold">{food.location}</span>
                  </div>
                )}
                {food.priceRange && (
                  <div className="flex items-center justify-between">
                    <span className="text-black/70">Giá</span>
                    <span className="font-semibold">{food.priceRange}</span>
                  </div>
                )}
                {food.servingSize && (
                  <div className="flex items-center justify-between">
                    <span className="text-black/70">Khẩu phần</span>
                    <span className="font-semibold">{food.servingSize}</span>
                  </div>
                )}
                {food.region && (
                  <div className="flex items-center justify-between">
                    <span className="text-black/70">Vùng</span>
                    <span className="font-semibold">{food.region}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Specialty */}
            {food.specialty && (
              <div className="rounded-3xl border-2 border-black bg-bamboo-50/60 p-6">
                <p className="text-xs uppercase tracking-[0.4em] text-bamboo-700">Đặc sản</p>
                <p className="mt-4 font-display text-lg text-night">{food.specialty}</p>
              </div>
            )}

            {/* Nutrition Info */}
            {food.nutritionInfo && (
              <div className="rounded-3xl border-2 border-black bg-white p-6">
                <p className="text-xs uppercase tracking-[0.4em] text-black">Dinh dưỡng</p>
                <div className="mt-4 space-y-3 text-sm">
                  {food.nutritionInfo.calories && (
                    <div className="flex items-center justify-between">
                      <span className="text-black/70">Calories</span>
                      <span className="font-semibold">{food.nutritionInfo.calories} kcal</span>
                    </div>
                  )}
                  {food.nutritionInfo.protein && (
                    <div className="flex items-center justify-between">
                      <span className="text-black/70">Protein</span>
                      <span className="font-semibold">{food.nutritionInfo.protein}g</span>
                    </div>
                  )}
                  {food.nutritionInfo.carbs && (
                    <div className="flex items-center justify-between">
                      <span className="text-black/70">Carbs</span>
                      <span className="font-semibold">{food.nutritionInfo.carbs}g</span>
                    </div>
                  )}
                  {food.nutritionInfo.fat && (
                    <div className="flex items-center justify-between">
                      <span className="text-black/70">Fat</span>
                      <span className="font-semibold">{food.nutritionInfo.fat}g</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>{food.name} - Ẩm thực Đồng Tháp</title>
        <meta name="description" content={food.summary || food.description} />
      </Helmet>

      {/* Mobile Layout */}
      <MobileLayout />

      {/* Desktop Layout */}
      <div className="hidden lg:block">
        <DesktopLayout />
      </div>
    </>
  );
};

export default FoodDetailPage;

