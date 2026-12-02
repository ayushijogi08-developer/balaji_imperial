import { redirect } from "next/navigation";

// Floor plans now live inside each project's page. One place for all details.
export default function FloorPlansPage() {
  redirect("/projects");
}
