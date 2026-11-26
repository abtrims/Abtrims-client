// Shown by notFound() in page.tsx, so a missing product answers with a real
// 404 status and drops out of search results
export default function ProductNotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-900">
          Product Not Found
        </h1>
        <p className="text-muted-foreground">
          The product you&apos;re looking for doesn&apos;t exist or has been
          removed.
        </p>
      </div>
    </div>
  );
}
