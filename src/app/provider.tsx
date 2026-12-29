import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import { MenuProvider } from '@/state/menuContext';

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <MenuProvider>
      <div className='site-background min-h-screen font-primary'>
        <Header />
        <Navigation />
        <main className='site-content site-container'>{children}</main>
      </div>
    </MenuProvider>
  );
}
