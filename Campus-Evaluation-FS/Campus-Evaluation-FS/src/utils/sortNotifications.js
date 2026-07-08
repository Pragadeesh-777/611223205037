
export default function sortNotifications(data) {
    return data.sort((a, b) => b.priority - a.priority);
}