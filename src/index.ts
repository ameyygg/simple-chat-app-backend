import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 3000 });

interface User {
    socket: WebSocket,
    roomId: string
}

let allSockets: User[] = [];

wss.on('connection', (socket) => {
    socket.on('message', (message) => {
        //@ts-ignore
        let parsedMessage = JSON.parse(message);
        
        if(parsedMessage.type === 'join'){
            allSockets.push({
                socket,
                roomId: parsedMessage.payload.roomId
            })
            console.log(parsedMessage.payload.roomId);
        }

        if(parsedMessage.type === "chat"){
            const currentUserRoomId = allSockets.find((x) => x.socket === socket)?.roomId
            
            for(let i=0; i<allSockets.length; i++) {
                if(allSockets[i]?.roomId === currentUserRoomId){
                    allSockets[i]?.socket.send(parsedMessage.payload.message)
                }
            }
        }

        
    })

    socket.on('disconnect', () => {
        allSockets = allSockets.filter(x => x.socket != socket);
    })
})