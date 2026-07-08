
import { useState } from "react";

export default function useNotifications() {

    const [notifications, setNotifications] = useState([]);

    return {
        notifications,
        setNotifications
    };
}