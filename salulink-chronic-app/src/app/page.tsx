'use client';

import { AppProvider } from '@/context/AppContext';
import Layout from '@/components/Layout';
import Workflow from '@/components/Workflow';

export default function Home() {
  return (
    <AppProvider>
      <Layout>
        <Workflow />
      </Layout>
    </AppProvider>
  );
}