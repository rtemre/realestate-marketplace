// src/pages/agent-dashboard/components/QuickActions.tsx
import Icon from "../../../components/AppIcon";
import { quickActions, colorMap } from "../constants";
type ColorVariant = "primary" | "accent" | "success" | "warning";

interface QuickActionsProps {
  onQuickListing: () => void;
}

const QuickActions = ({ onQuickListing }: QuickActionsProps) => {
  const actions = [
    {
      ...quickActions[0],
      onClick: onQuickListing,
    },
    {
      ...quickActions[1],
      onClick: () => console.log("Schedule showing"),
    },
    {
      ...quickActions[2],
      onClick: () => console.log("Import leads"),
    },
    {
      ...quickActions[3],
      onClick: () => console.log("Generate report"),
    },
  ];

  const getColorClasses = (color: ColorVariant) => {
    return colorMap[color] || colorMap.primary;
  };

  return (
    <div className="bg-surface rounded-lg shadow-elevation-1 border border-border">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-text-primary font-heading">
          Quick Actions
        </h3>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions?.map((action) => (
            <button
              key={action?.id}
              onClick={action?.onClick}
              className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-elevation-2 micro-interaction text-left ${getColorClasses(
                action?.color as ColorVariant
              )}`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <Icon name={action?.icon} size={20} />
                <span className="font-medium text-sm">{action?.title}</span>
              </div>
              <p className="text-xs text-text-secondary">
                {action?.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
