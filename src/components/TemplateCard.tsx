import { Doc } from "../../convex/_generated/dataModel";

interface TemplateCardProps {
  template: Doc<"blogTemplates">;
  onClick: () => void;
}

export function TemplateCard({ template, onClick }: TemplateCardProps) {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Must see":
        return "bg-red-100 text-red-800";
      case "Solid Gem":
        return "bg-green-100 text-green-800";
      case "Interesting":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTierColor(template.listTier)}`}>
          {template.listTier}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(template.seoDifficulty)}`}>
          {template.seoDifficulty} SEO
        </span>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
        {template.title}
      </h3>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Niche:</span>
          <span className="font-medium">{template.niche}</span>
        </div>
        <div className="flex justify-between">
          <span>Type:</span>
          <span className="font-medium">{template.postType}</span>
        </div>
        <div className="flex justify-between">
          <span>Words:</span>
          <span className="font-medium">{template.wordsInDescription.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span>Writing Time:</span>
          <span className="font-medium">{template.estimatedWritingTime}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Engagement</span>
          <div className="flex items-center">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full mr-1 ${
                  i < (template.engagementLevel === "High" ? 3 : template.engagementLevel === "Medium" ? 2 : 1)
                    ? "bg-blue-500"
                    : "bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
