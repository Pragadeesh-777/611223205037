
import NotificationCard from "./NotificationCard";
const notifications = [
    {
        id: 1,
        title: "Welcome",
        message: "Notification System Started"
    }
];
function NotificationList() {
    return (
        <>
            {notifications.map((item) => (
                <NotificationCard
                    key={item.id}
                    notification={item}
                />
            ))}
        </>
    );
}

export default NotificationList;