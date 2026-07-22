export const SERVICES_QUERY = `
  *[_type == "service" && active == true]
  | order(order asc) {
    _id,
    title,
    slug,
    description,
    longDescription,
    mainImage,
    ctaText,
    order
  }
`;

export const FEATURED_PROJECTS_QUERY = `
  *[_type == "project" && featured == true]
  | order(order asc) {
    _id,
    title,
    prestigious,
    client,
    projectType,
    location,
    year,
    contractor,
    consultant,
    scope,
    summary,
    mainImage,
    gallery,
    order
  }
`;

export const ALL_PROJECTS_QUERY = `
  *[_type == "project"]
  | order(year desc, order asc) {
    _id,
    title,
    client,
    projectType,
    location,
    year,
    contractor,
    consultant,
    featured,
    prestigious,
    scope,
    summary,
    mainImage,
    gallery,
    order
  }
`;

export const GALLERY_QUERY = `
  *[_type == "galleryImage" && active == true]
  | order(order asc) {
    _id,
    image,
    alt,
    category,
    featured,
    order
  }
`;

export const FEATURED_GALLERY_QUERY = `
  *[_type == "galleryImage"
    && active == true
    && featured == true]
  | order(order asc) {
    _id,
    image,
    alt,
    category
  }
`;

export const TESTIMONIALS_QUERY = `
  *[_type == "testimonial" && active == true]
  | order(order asc) {
    _id,
    clientName,
    location,
    service,
    quote,
    rating,
    order
  }
`;
