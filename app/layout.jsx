import './globals.css';
import Sidebar from './components/Sidebar';

export const metadata = {
  title: 'Contract Risk Calculator',
  description: 'Compute contract size and risk based on points and price per point.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Sidebar />
          <div className="content">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
