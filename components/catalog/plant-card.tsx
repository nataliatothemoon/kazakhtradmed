import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Plant } from "@/lib/plants/types";

export function PlantCard({ plant }: { plant: Plant }) {
  const lead =
    plant.traditionalUses[0]?.condition ??
    (plant.bioassays.length
      ? "Laboratory enzyme and antioxidant assays only."
      : "Cited catalog record.");
  const preparation = plant.traditionalUses[0]?.preparation;

  return (
    <Card className="h-full gap-5 py-6 transition-colors duration-500 hover:bg-ink-800 hover:ring-sage-400/40">
      <CardHeader className="gap-2 px-6">
        <CardTitle className="font-serif text-xl leading-snug font-normal italic">
          <Link href={`/plants/${plant.id}`} className="hover:underline hover:decoration-ivory-50/30 hover:underline-offset-4">
            {plant.scientificName}
          </Link>
        </CardTitle>
        <CardDescription className="text-ivory-400">
          {[plant.names.english, plant.names.chinese, plant.family]
            .filter(Boolean)
            .join(" · ")}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 px-6">
        <Link href={`/plants/${plant.id}`} className="block space-y-3">
          <p className="line-clamp-3 text-sm text-ivory-300">{lead}</p>
          {preparation ? (
            <p className="line-clamp-2 border-t hairline pt-3 text-sm text-ivory-100">
              <span className="mono-label mb-1 block text-ivory-400">Preparation as published</span>
              {preparation}
            </p>
          ) : null}
        </Link>
        <div className="flex flex-wrap gap-1.5">
          {plant.applicationTags.slice(0, 5).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              render={<Link href={`/plants?tag=${encodeURIComponent(tag)}`} />}
            >
              {tag}
            </Badge>
          ))}
          {plant.bioassays.length > 0 ? (
            <Badge variant="outline">lab assays</Badge>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
