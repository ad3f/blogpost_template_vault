import { Doc } from "../../convex/_generated/dataModel";

interface TemplateModalProps {
  template: Doc<"blogTemplates">;
  onClose: () => void;
}

export function TemplateModal({ template, onClose }: TemplateModalProps) {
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Template Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTierColor(template.listTier)}`}>
                {template.listTier}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(template.seoDifficulty)}`}>
                {template.seoDifficulty} SEO
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                {template.postType}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {template.title}
            </h1>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">
                {template.wordsInDescription.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Words</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">
                {template.estimatedWritingTime}
              </div>
              <div className="text-sm text-gray-600">Writing Time</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">
                {template.engagementLevel}
              </div>
              <div className="text-sm text-gray-600">Engagement</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-lg font-bold text-gray-900">
                {template.niche}
              </div>
              <div className="text-sm text-gray-600">Niche</div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-8">
            {/* Layout */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Layout</h3>
              <p className="text-gray-700 bg-gray-50 rounded-lg p-4">
                {template.layout}
              </p>
            </div>

            {/* Outline */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Outline</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <ol className="list-decimal list-inside space-y-2">
                  {template.outline.map((item, index) => (
                    <li key={index} className="text-gray-700">
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Potential Audience */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Potential Audience</h3>
              <p className="text-gray-700 bg-gray-50 rounded-lg p-4">
                {template.potentialAudience}
              </p>
            </div>

            {/* Style */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Style</h3>
              <p className="text-gray-700 bg-gray-50 rounded-lg p-4">
                {template.style}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
