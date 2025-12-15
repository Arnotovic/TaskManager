import { startOfDay, differenceInMinutes } from 'date-fns';

/**
 * Calculates the top position and height of an item based on its time.
 * @param {Date} startTime 
 * @param {Date} endTime 
 * @param {number} hourHeight - Height in pixels per hour
 * @returns {object} { top, height }
 */
export const calculateVerticalPosition = (startTime, endTime, hourHeight = 60) => {
    const startOfDayDate = startOfDay(startTime);
    const minutesFromStart = differenceInMinutes(startTime, startOfDayDate);
    const durationMinutes = differenceInMinutes(endTime, startTime);

    const top = (minutesFromStart / 60) * hourHeight;
    const height = (durationMinutes / 60) * hourHeight;

    return { top, height: Math.max(height, 20) }; // Minimum height 20
};

/**
 * Simple collision detection to assign width/left.
 * For MVP, we'll just check for simple overlaps and divide width.
 * This is a simplified "packing" algorithm.
 * @param {Array} items - List of tasks/events sorted by start time
 * @returns {Array} Items with layout properties { ...item, layout: { left, width } }
 */
export const calculateHorizontalLayout = (items) => {
    if (!items || items.length === 0) return [];

    // Clone items
    const layoutItems = items.map(item => ({ ...item }));

    // Helper to check overlap
    const overlaps = (a, b) => {
        return a.start < b.end && b.start < a.end;
    };

    // Group items into connected clusters
    const clusters = [];
    let currentCluster = [];
    let clusterEnd = 0;

    for (const item of layoutItems) {
        if (currentCluster.length === 0) {
            currentCluster.push(item);
            clusterEnd = item.end.getTime();
        } else {
            if (item.start.getTime() < clusterEnd) {
                currentCluster.push(item);
                if (item.end.getTime() > clusterEnd) clusterEnd = item.end.getTime();
            } else {
                clusters.push(currentCluster);
                currentCluster = [item];
                clusterEnd = item.end.getTime();
            }
        }
    }
    if (currentCluster.length > 0) clusters.push(currentCluster);

    // Layout each cluster
    for (const cluster of clusters) {
        const cols = [];
        for (const item of cluster) {
            let placed = false;
            for (let i = 0; i < cols.length; i++) {
                const last = cols[i][cols[i].length - 1];
                if (!overlaps(item, last)) {
                    cols[i].push(item);
                    item._colIndex = i;
                    placed = true;
                    break;
                }
            }
            if (!placed) {
                cols.push([item]);
                item._colIndex = cols.length - 1;
            }
        }

        const width = 100 / cols.length;
        for (const item of cluster) {
            item.layout = {
                width: `${width}%`,
                left: `${item._colIndex * width}%`
            };
        }
    }

    return layoutItems;
};
