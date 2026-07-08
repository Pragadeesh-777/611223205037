
function NotificationCard({ notification }) {
    return (
        <div className="card">
            <h3>{notification.title}</h3>
            <p>{notification.message}</p>
        </div>
    );
}
export default NotificationCard;