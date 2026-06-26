'use client';

import PartForm from '@/components/admin/PartForm';
import { useParams } from 'next/navigation';

export default function EditPartPage() {
  const params = useParams();
  const id = params.id as string;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <PartForm partId={id} />
    </div>
  );
}