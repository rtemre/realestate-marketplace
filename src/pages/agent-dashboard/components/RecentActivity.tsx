// src/pages/agent-dashboard/components/RecentActivity.tsx
import Icon from "../../../components/AppIcon";
import { defaultActivities, activityColorMap } from "../constants";

interface Activity {
  id?: number;
  type: string;
  message: string;
  timestamp: string | Date;
  icon: string;
  color: string;
}

const RecentActivity = ({
  notifications = [],
}: {
  notifications?: Activity[];
}) => {
  const activities =
    notifications && notifications.length > 0
      ? [...notifications.slice(0, 3), ...defaultActivities.slice(0, 2)]
      : defaultActivities;

  const getColorClasses = (color: string) => {
    return activityColorMap[color] || activityColorMap.primary;
  };

  const formatTimestamp = (timestamp: string | Date) => {
    if (timestamp instanceof Date) {
      const now = new Date();
      const diff = Math.floor((now.getTime() - timestamp.getTime()) / 1000); // seconds

      if (diff < 60) return "Just now";
      if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
      if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
      return `${Math.floor(diff / 86400)} days ago`;
    }
    return timestamp;
  };

  return (
    <div className="bg-surface rounded-lg shadow-elevation-1 border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text-primary font-heading">
            Recent Activity
          </h3>
          <button className="text-text-secondary hover:text-text-primary text-sm font-medium transition-colors duration-200">
            View All
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {activities?.map((activity, index) => (
            <div
              key={activity?.id || index}
              className="flex items-start space-x-3"
            >
              <div
                className={`p-2 rounded-md flex-shrink-0 ${getColorClasses(activity?.color || "primary")}`}
              >
                <Icon name={activity?.icon || "Bell"} size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary">{activity?.message}</p>
                <p className="text-xs text-text-secondary mt-1">
                  {formatTimestamp(activity?.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {activities?.length === 0 && (
          <div className="text-center py-8">
            <Icon
              name="Bell"
              size={48}
              className="mx-auto text-secondary-300 mb-3"
            />
            <p className="text-text-secondary">No recent activity</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;
