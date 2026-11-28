import Link from 'next/link'

type Category = { value: string; label: string }

export function BlogCategoryFilter({
  locale,
  categories,
  activeCategory,
}: {
  locale: 'en' | 'ar'
  categories: Category[]
  activeCategory: string
}) {
  const base = locale === 'ar' ? '/ar/blog' : '/blog'
  const allLabel = locale === 'ar' ? 'الكل' : 'All'
  const options = [{ value: '', label: allLabel }, ...categories]

  return (
    <nav className="blog-category-filter" aria-label={locale === 'ar' ? 'تصنيفات المقالات' : 'Article categories'}>
      {options.map((category) => {
        const href = category.value ? `${base}?category=${encodeURIComponent(category.value)}` : base
        const active = activeCategory === category.value
        return <Link key={category.value || 'all'} href={href} aria-current={active ? 'page' : undefined} className={active ? 'is-active' : undefined}>{category.label}</Link>
      })}
    </nav>
  )
}

export function BlogPagination({
  locale,
  currentPage,
  totalPages,
  category,
}: {
  locale: 'en' | 'ar'
  currentPage: number
  totalPages: number
  category: string
}) {
  if (totalPages <= 1) return null
  const base = locale === 'ar' ? '/ar/blog' : '/blog'
  const href = (page: number) => {
    const query = new URLSearchParams()
    if (category) query.set('category', category)
    query.set('page', String(page))
    return `${base}?${query.toString()}`
  }
  const previousLabel = locale === 'ar' ? 'السابق' : 'Previous'
  const nextLabel = locale === 'ar' ? 'التالي' : 'Next'
  const pageLabel = locale === 'ar' ? 'الصفحة' : 'Page'

  return (
    <nav className="blog-pagination" aria-label={locale === 'ar' ? 'صفحات المقالات' : 'Blog pages'}>
      {currentPage > 1 ? <Link href={href(currentPage - 1)} rel="prev">{previousLabel}</Link> : <span aria-disabled="true">{previousLabel}</span>}
      <span>{pageLabel} {currentPage} / {totalPages}</span>
      {currentPage < totalPages ? <Link href={href(currentPage + 1)} rel="next">{nextLabel}</Link> : <span aria-disabled="true">{nextLabel}</span>}
    </nav>
  )
}
