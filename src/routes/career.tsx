import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/career")({
  component: Career,
});

function Career() {
  return <div>gege</div>;
}
