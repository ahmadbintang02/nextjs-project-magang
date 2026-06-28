'use client';

import PartForm from '@/app/components/admin/PartForm';
import { useParams } from 'next/navigation';

export default function EditPartPage() {
  const params = useParams();
  const id = params.id as string;

  return (
      <PartForm partId={id} />
  );
}