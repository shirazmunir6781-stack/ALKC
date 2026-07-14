export type Testimonial = {
  id: string;
  name: string;
  context: string;
  quote: string;
  rating: 5;
};

export const testimonials: Testimonial[] = [
  {
    id: "t-01",
    name: "Client Review",
    context: "Wardrobe & TV Wall",
    quote:
      "Exceptional craftsmanship and a clean finish. The team was professional, punctual, and delivered exactly what we imagined.",
    rating: 5,
  },
  {
    id: "t-02",
    name: "Homeowner",
    context: "Custom Doors",
    quote:
      "Quality woodwork with strong attention to detail. The door feels solid, smooth, and looks premium.",
    rating: 5,
  },
  {
    id: "t-03",
    name: "Project Manager",
    context: "Majlis Seating",
    quote:
      "Reliable, experienced, and easy to coordinate with. The majlis came out elegant and durable.",
    rating: 5,
  },
  {
    id: "t-04",
    name: "Business Owner",
    context: "Meeting Table",
    quote:
      "A standout centerpiece for our office. The finish is refined and the build quality is excellent.",
    rating: 5,
  },
  {
    id: "t-05",
    name: "Client Review",
    context: "Wall Cladding",
    quote:
      "The cladding completely changed the look of the space. Clean installation and strong craftsmanship.",
    rating: 5,
  },
];

