import { lazy, Suspense } from "react";
import Home from "@/Home";

// The admin and review pages load only when someone opens them, so home page visitors don't download them.
const Admin = lazy(() => import("@/pages/Admin"));
const LeaveReview = lazy(() => import("@/pages/LeaveReview"));
const NotFound = lazy(() => import("@/pages/NotFound"));

export default function App({ path }: { path: string }) {
  const clean = path.replace(/\/+$/, "") || "/";
  if (clean === "/") return <Home />;

  const review = clean.match(/^\/review\/([^/]+)$/);
  const page = review ? <LeaveReview token={decodeURIComponent(review[1])} /> : clean === "/admin" ? <Admin /> : <NotFound />;
  return <Suspense fallback={<div className="min-h-screen bg-mist" />}>{page}</Suspense>;
}
