import type { Activity } from "../../types/activity";
import ActivityPost from "./ActivityPost";

interface ActivityFeedProps {
    activities: Activity[];
}

export default function ActivityFeed({
    activities,
}: ActivityFeedProps) {
    if (activities.length === 0) {
        return (
            <p className="rounded-xl bg-surface p-6 text-center text-gray-600">
                No hay rutas publicadas.
            </p>
        );
    }

    return (
        <div className="space-y-6">
            {activities.map((activity) => (
                <ActivityPost
                    key={activity.id}
                    activity={activity}
                />
            ))}
        </div>
    );
}