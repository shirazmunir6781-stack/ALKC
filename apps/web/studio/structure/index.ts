import type { StructureResolver } from "sanity/structure";
import {
  GalleryList,
  ProjectsList,
  ServicesList,
  TestimonialsList,
} from "./FetchDocumentList";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("ALKC Content")
    .items([
      S.listItem()
        .title("Services")
        .id("services")
        .child(S.component(ServicesList).id("services-list").title("Services")),
      S.listItem()
        .title("Projects")
        .id("projects")
        .child(S.component(ProjectsList).id("projects-list").title("Projects")),
      S.listItem()
        .title("Gallery")
        .id("gallery")
        .child(S.component(GalleryList).id("gallery-list").title("Gallery")),
      S.listItem()
        .title("Testimonials")
        .id("testimonials")
        .child(S.component(TestimonialsList).id("testimonials-list").title("Testimonials")),
    ]);
