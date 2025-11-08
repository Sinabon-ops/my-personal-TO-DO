import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'My To-Do',
  description: 'Organize your tasks with a powerful calendar'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
