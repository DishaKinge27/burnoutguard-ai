export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-8">
          BurnoutGuard AI
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-semibold text-lg">
              Wellness Score
            </h2>
            <p className="text-5xl font-bold mt-4">
              82
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-semibold text-lg">
              Burnout Risk
            </h2>
            <p className="text-3xl font-bold mt-4">
              Moderate
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-semibold text-lg">
              AI Insight
            </h2>
            <p className="mt-4">
              Sleep consistency can improve wellness.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}