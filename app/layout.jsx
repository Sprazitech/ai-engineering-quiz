import './globals.css';

export const metadata = {
  title: 'AI Engineering Assessment Quiz',
  description: 'Practice AI engineering questions across AI, RAG, agents, LLM APIs, Python and machine learning.'
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
