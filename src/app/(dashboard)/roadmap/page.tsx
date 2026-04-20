// import RoadmapView from "@/components/roadmap/roadmap-view";
import RoadmapView from "@/src/components/roadmap/roadmap-view";

export default function RoadmapPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <RoadmapView />
      </div>
    </main>
  );
}