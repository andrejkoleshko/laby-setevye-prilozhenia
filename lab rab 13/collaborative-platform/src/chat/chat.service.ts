import { Injectable } from '@nestjs/common';

interface RoomUser {
  userId: string;
  username: string;
  socketId: string;
}

@Injectable()
export class ChatService {
  private rooms: Map<string, RoomUser[]> = new Map();

  addUserToRoom(room: string, userId: string, username: string, socketId: string): void {
    if (!this.rooms.has(room)) {
      this.rooms.set(room, []);
    }
    const users = this.rooms.get(room);
    if (users) {
      const existing = users.find(u => u.userId === userId);
      if (!existing) {
        users.push({ userId, username, socketId });
      }
    }
  }

  removeUserFromRoom(room: string, userId: string): void {
    if (this.rooms.has(room)) {
      const users = this.rooms.get(room);
      if (users) {
        const index = users.findIndex(u => u.userId === userId);
        if (index > -1) {
          users.splice(index, 1);
        }
        if (users.length === 0) {
          this.rooms.delete(room);
        }
      }
    }
  }

  getRoomUsers(room: string): RoomUser[] {
    return this.rooms.get(room) || [];
  }

  getUserInRoom(room: string, userId: string): RoomUser | undefined {
    const users = this.rooms.get(room);
    return users?.find(u => u.userId === userId);
  }

  getSocketId(room: string, userId: string): string | undefined {
    const user = this.getUserInRoom(room, userId);
    return user?.socketId;
  }

  getAllRooms(): string[] {
    return Array.from(this.rooms.keys());
  }

  getTotalUsers(): number {
    let total = 0;
    this.rooms.forEach(users => {
      total += users.length;
    });
    return total;
  }
}