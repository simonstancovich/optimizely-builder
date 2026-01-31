import { Button } from "@repo/ui";

export default function Home() {
  return (
    <main className="p-10 space-y-4">
      <h1 className="text-2xl font-semibold">Optimizely Builder</h1>
      <div className="flex gap-3">
        <Button>Solid</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="outline">Outline</Button>
      </div>
    </main>
  );
}
