'use client';

import { Suspense, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import QuillEditor, { QuillEditorMaterial } from '@/components/QuillEditor';

function DocumentEditorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const materialId = Number(searchParams.get('material_id'));
  const langCode = searchParams.get('lang_code');
  const docPath = searchParams.get('doc');

  const material: QuillEditorMaterial | undefined = useMemo(
    () =>
      materialId && langCode && docPath ? { materialId, langCode, docPath } : undefined,
    [materialId, langCode, docPath]
  );

  const handleClose = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/dashboard');
    }
  };

  return <QuillEditor isOpen onClose={handleClose} material={material} />;
}

export default function DocumentEditorPage() {
  return (
    <Suspense fallback={null}>
      <DocumentEditorContent />
    </Suspense>
  );
}
