import { useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { Toaster } from "sonner";
import { TemplateCard } from "./components/TemplateCard";
import { FilterSidebar } from "./components/FilterSidebar";
import { TemplateModal } from "./components/TemplateModal";
import { Id } from "../convex/_generated/dataModel";

export default function App() {
  const [filters, setFilters] = useState({
    title: "",
    niche: "",
    seoDifficulty: "",
    listTier: "",
    postType: "",
  });
  const [selectedTemplateId, setSelectedTemplateId] = useState<Id<"blogTemplates"> | null>(null);

  const allTemplates = useQuery(api.blogTemplates.getAllTemplates) || [];
  const seedTemplates = useMutation(api.blogTemplates.seedTemplates);

  // Seed templates if database is empty
  useEffect(() => {
    if (allTemplates.length === 0) {
      seedTemplates();
    }
  }, [allTemplates.length, seedTemplates]);
  
  // Filter templates based on current filters
  const filteredTemplates = allTemplates.filter((template) => {
    return (
      (!filters.title || template.title.toLowerCase().includes(filters.title.toLowerCase())) &&
      (!filters.niche || template.niche === filters.niche) &&
      (!filters.seoDifficulty || template.seoDifficulty === filters.seoDifficulty) &&
      (!filters.listTier || template.listTier === filters.listTier) &&
      (!filters.postType || template.postType === filters.postType)
    );
  });

  const selectedTemplate = useQuery(
    api.blogTemplates.getTemplateById,
    selectedTemplateId ? { id: selectedTemplateId } : "skip"
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Blog Post Template Vault
            </h1>
            <p className="text-xl text-gray-600">
              Discover the perfect template for your next blog post
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <FilterSidebar
              filters={filters}
              onFiltersChange={setFilters}
              templates={allTemplates}
            />
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {filteredTemplates.length} of {allTemplates.length} templates
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredTemplates.map((template) => (
                <TemplateCard
                  key={template._id}
                  template={template}
                  onClick={() => setSelectedTemplateId(template._id)}
                />
              ))}
            </div>

            {filteredTemplates.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No templates found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your filters to see more results.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedTemplate && (
        <TemplateModal
          template={selectedTemplate}
          onClose={() => setSelectedTemplateId(null)}
        />
      )}

      <Toaster />
    </div>
  );
}
