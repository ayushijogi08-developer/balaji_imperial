import { redirect } from "next/navigation";

// Photos now live inside each project's page. One place for all details.
export default function GalleryPage() {
  redirect("/projects");
}
