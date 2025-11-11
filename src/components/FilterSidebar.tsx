import { Doc } from "../../convex/_generated/dataModel";

interface FilterSidebarProps {
  filters: {
    title: string;
    niche: string;
    seoDifficulty: string;
    listTier: string;
    postType: string;
  };
  onFiltersChange: (filters: any) => void;
  templates: Doc<"blogTemplates">[];
}

export function FilterSidebar({ filters, onFiltersChange, templates }: FilterSidebarProps) {
  const updateFilter = (key: string, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      title: "",
      niche: "",
      seoDifficulty: "",
      listTier: "",
      postType: "",
    });
  };

  // Get unique values for filter options
  const uniqueNiches = [...new Set(templates.map(t => t.niche))].sort();
  const seoDifficulties = ["Easy", "Medium", "Hard"];
  const listTiers = ["Interesting", "Must see", "Solid Gem"];
  const postTypes = ["Listicle", "How-To Guide", "Review", "Guest Post"];

  const hasActiveFilters = Object.values(filters).some(value => value !== "");

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Title Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search by Title
          </label>
          <input
            type="text"
            value={filters.title}
            onChange={(e) => updateFilter("title", e.target.value)}
            placeholder="Enter keywords..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Niche Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Niche/Industry
          </label>
          <select
            value={filters.niche}
            onChange={(e) => updateFilter("niche", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Niches</option>
            {uniqueNiches.map((niche) => (
              <option key={niche} value={niche}>
                {niche}
              </option>
            ))}
          </select>
        </div>

        {/* SEO Difficulty Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SEO Difficulty
          </label>
          <select
            value={filters.seoDifficulty}
            onChange={(e) => updateFilter("seoDifficulty", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Difficulties</option>
            {seoDifficulties.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>
        </div>

        {/* List Tier Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            List Tier
          </label>
          <select
            value={filters.listTier}
            onChange={(e) => updateFilter("listTier", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Tiers</option>
            {listTiers.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </div>

        {/* Post Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Post Type
          </label>
          <select
            value={filters.postType}
            onChange={(e) => updateFilter("postType", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Types</option>
            {postTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
