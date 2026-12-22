import { PROJECT_FILTERS, type ProjectFilter } from '../data/projectCatalog';

type ProjectFiltersProps = {
  selected: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
};

export default function ProjectFilters({ selected, onChange }: ProjectFiltersProps) {
  return (
    <div className="mb-8 overflow-x-auto pb-2">
      <div className="flex min-w-max gap-2" role="group" aria-label="Filter projects">
        {PROJECT_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={selected === filter}
            onClick={() => onChange(filter)}
            className={`min-h-11 rounded-pill border px-4 text-sm font-medium transition-colors duration-fast ${
              selected === filter
                ? 'border-accent bg-accent text-[rgb(var(--color-on-accent))]'
                : 'border-border/12 bg-card text-secondary hover:border-accent/40 hover:text-primary'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}
