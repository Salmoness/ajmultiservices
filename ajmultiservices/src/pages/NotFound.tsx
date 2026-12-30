import Shell from "./Shell";

export default function NotFound() {
  return (
    <Shell>
      <div className="bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold">Page not found</h1>
        <p className="mt-2 text-body">That page doesn't exist or has moved.</p>
        <a href="/" className="btn-sun mt-6">Go to the home page</a>
      </div>
    </Shell>
  );
}
