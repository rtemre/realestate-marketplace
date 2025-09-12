// src/pages/agent-dashboard/components/PerformanceMetrics.tsx
import Icon from "../../../components/AppIcon";
import { metrics, colorMap } from "../constants";

type ColorVariant = "primary" | "accent" | "success" | "warning";

const PerformanceMetrics = () => {
  const getColorClasses = (color: ColorVariant) => {
    return colorMap[color] || colorMap.primary;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics?.map((metric) => (
        <div
          key={metric?.id}
          className="bg-surface p-6 rounded-lg shadow-elevation-1 border border-border hover:shadow-elevation-2 transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div
              className={`p-3 rounded-md ${getColorClasses(metric?.color as ColorVariant)}`}
            >
              <Icon name={metric?.icon} size={24} />
            </div>
            <div
              className={`text-sm font-medium px-2 py-1 rounded-md ${
                metric?.changeType === "increase"
                  ? "bg-success-100 text-success"
                  : "bg-error-100 text-error"
              }`}
            >
              {metric?.change}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-text-primary mb-1">
              {metric?.value}
            </h3>
            <p className="text-text-secondary text-sm">{metric?.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PerformanceMetrics;
