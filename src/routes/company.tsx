import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/company")({
  component: Company,
});

function Company() {
  return <div>Company sss</div>;
}
