import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

export const useSocket = () => {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        const s = io(SOCKET_URL);
        setSocket(s);

        s.on('connect', () => {
            console.log('Socket connected:', s.id);
        });

        return () => {
            s.disconnect();
        };
    }, []);

    return socket;
};
