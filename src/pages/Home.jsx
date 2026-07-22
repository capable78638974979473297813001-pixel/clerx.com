import React from 'react';
import Navbar from '@/components/clerx/Navbar';
import Hero from '@/components/clerx/Hero';
import PermissionPrism from '@/components/clerx/PermissionPrism';
import OracleInterface from '@/components/clerx/OracleInterface';
import IntegrationStack from '@/components/clerx/IntegrationStack';
import Footer from '@/components/clerx/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <PermissionPrism />
        <OracleInterface />
        <IntegrationStack />
      </main>
      <Footer />
    </div>
  );
}