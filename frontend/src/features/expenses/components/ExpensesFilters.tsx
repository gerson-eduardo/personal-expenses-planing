import type { TFunction } from 'i18next'

type ExpensesFiltersProps = {
  years: string[]
  months: string[]
  categories: string[]
  filterYear: string
  filterMonth: string
  filterCategory: string
  searchText: string
  onSearchTextChange: (value: string) => void
  onFilterYearChange: (value: string) => void
  onFilterMonthChange: (value: string) => void
  onFilterCategoryChange: (value: string) => void
  t: TFunction
  getCategoryLabel: (category: string) => string
}

export default function ExpensesFilters({
  years,
  months,
  categories,
  filterYear,
  filterMonth,
  filterCategory,
  searchText,
  onSearchTextChange,
  onFilterYearChange,
  onFilterMonthChange,
  onFilterCategoryChange,
  t,
  getCategoryLabel,
}: ExpensesFiltersProps) {
  return (
    <section className="filters">
      <div className="filter-group">
        <label htmlFor="search">{t('search')}</label>
        <input
          id="search"
          type="text"
          placeholder={t('description')}
          value={searchText}
          onChange={(e) => onSearchTextChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="filterYear">{t('year')}</label>
        <select id="filterYear" value={filterYear} onChange={(e) => onFilterYearChange(e.target.value)}>
          <option value="">{t('all')}</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filterMonth">{t('month')}</label>
        <select id="filterMonth" value={filterMonth} onChange={(e) => onFilterMonthChange(e.target.value)}>
          <option value="">{t('all')}</option>
          {months.map((month) => (
            <option key={month} value={month}>
              {month.padStart(2, '0')}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filterCategory">{t('category')}</label>
        <select id="filterCategory" value={filterCategory} onChange={(e) => onFilterCategoryChange(e.target.value)}>
          <option value="">{t('all')}</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {getCategoryLabel(category)}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}
