import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway(3001, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
    credentials: false,
  },
})
export class ChatGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(private readonly chatService: ChatService) {}

  afterInit(server: Server) {
    console.log('📡 WebSocket gateway initialized on port 3001');
  }

  handleConnection(client: Socket) {
    console.log(`🔌 Client connected: ${client.id}`);
    this.server.emit('connectionStatus', {
      message: `User ${client.id} connected`,
      timestamp: new Date(),
    });
  }

  handleDisconnect(client: Socket) {
    console.log(`❌ Client disconnected: ${client.id}`);
    
    // Удаляем пользователя из всех комнат
    const rooms = Array.from(client.rooms);
    rooms.forEach(room => {
      if (room !== client.id) {
        const user = this.chatService.getUserInRoom(room, client.id);
        if (user) {
          this.chatService.removeUserFromRoom(room, client.id);
          this.server.to(room).emit('userLeft', {
            userId: client.id,
            username: user.username,
            room,
            activeUsers: this.chatService.getRoomUsers(room),
            timestamp: new Date(),
          });
        }
      }
    });
  }

  @SubscribeMessage('joinRoom')
  handleJoinRoom(client: Socket, payload: { room: string; username: string; userId: string }) {
    const { room, username, userId } = payload;
    
    client.join(room);
    this.chatService.addUserToRoom(room, userId, username, client.id);

    this.server.to(room).emit('userJoined', {
      userId,
      username,
      room,
      activeUsers: this.chatService.getRoomUsers(room),
      timestamp: new Date(),
    });

    client.emit('joinedRoom', {
      room,
      message: `Вы присоединились к комнате "${room}"`,
      activeUsers: this.chatService.getRoomUsers(room),
    });

    console.log(`👤 ${username} присоединился к комнате "${room}"`);
  }

  @SubscribeMessage('leaveRoom')
  handleLeaveRoom(client: Socket, payload: { room: string; userId: string }) {
    const { room, userId } = payload;
    const user = this.chatService.getUserInRoom(room, userId);

    if (user) {
      client.leave(room);
      this.chatService.removeUserFromRoom(room, userId);

      this.server.to(room).emit('userLeft', {
        userId,
        username: user.username,
        room,
        activeUsers: this.chatService.getRoomUsers(room),
        timestamp: new Date(),
      });

      client.emit('leftRoom', {
        room,
        message: `Вы покинули комнату "${room}"`,
      });

      console.log(`👋 ${user.username} покинул комнату "${room}"`);
    }
  }

  @SubscribeMessage('sendMessage')
  handleSendMessage(client: Socket, payload: { room: string; message: string; userId: string }) {
    const { room, message, userId } = payload;
    const user = this.chatService.getUserInRoom(room, userId);

    if (user) {
      this.server.to(room).emit('receiveMessage', {
        userId,
        username: user.username,
        message,
        room,
        timestamp: new Date(),
      });
      
      console.log(`💬 ${user.username} в "${room}": ${message}`);
    }
  }

  @SubscribeMessage('getRoomUsers')
  handleGetRoomUsers(client: Socket, payload: { room: string }) {
    const users = this.chatService.getRoomUsers(payload.room);
    client.emit('roomUsers', {
      room: payload.room,
      users: users.map(u => ({ userId: u.userId, username: u.username })),
      count: users.length,
    });
  }

  @SubscribeMessage('typing')
  handleTyping(client: Socket, payload: { room: string; userId: string; isTyping: boolean }) {
    const { room, userId, isTyping } = payload;
    const user = this.chatService.getUserInRoom(room, userId);
    
    if (user) {
      client.to(room).emit('userTyping', {
        userId,
        username: user.username,
        isTyping,
        timestamp: new Date(),
      });
    }
  }
}