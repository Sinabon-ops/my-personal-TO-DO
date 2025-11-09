import NextAuth, { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user?: DefaultSession['user'] & {
      id: string;
      timezone?: string;
      workStartHour?: number;
      workEndHour?: number;
      theme?: string;
      language?: string;
    };
  }

  interface User {
    timezone: string;
    workStartHour: number;
    workEndHour: number;
    theme: string;
    language: string;
  }
}
