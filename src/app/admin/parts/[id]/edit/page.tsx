'use client';

import PartForm from '@/app/frontend/admin/PartForm';
import { useParams } from 'next/navigation';

export default function EditPartPage() {
  const params = useParams();
  const id = params.id as string;

  return (
      <PartForm partId={id} />
  );
}