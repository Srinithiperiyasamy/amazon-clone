import { LocationProvider } from '@/contexts/LocationContext';
import { AuthProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/navbar/Navbar';
import LocationModal from '@/components/LocationModal/LocationModal';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LocationProvider>
          <AuthProvider>
            <Navbar />
            {children}
            <LocationModal />
          </AuthProvider>
        </LocationProvider>
      </body>
    </html>
  );
}
