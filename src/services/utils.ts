import { gql } from "@apollo/client";

const STRAPI_BASE_URL = import.meta.env.VITE_STRAPI_BASE_URL || "http://localhost:1337";

export const buildStrapiUrl = (path: string) => `${STRAPI_BASE_URL}${path}`;

// GraphQL query for homepage data
export const HOMEPAGE_QUERY = gql`
  query HomePage {
    homePage {
      documentId
      HeroSection {
        id
        video_link
        Header {
          id
          title
          subtitle
        }
        image {
          name
          width
          height
          size
          url
          mime
        }
      }
      AboutSection {
        id
        text
        Header {
          id
          title
          subtitle
        }
        image {
          name
          width
          height
          size
          url
          mime
        }
        Skills {
          id
          title
          percent
        }
      }
      FeaturesSection {
        id
        text
        Header {
          id
          title
          subtitle
        }
        Features {
          id
          title
          description
          image {
            name
            width
            height
            size
            url
            mime
          }
        }
      }
      ServicesSection {
        id
        Items {
          id
          title
          description
          image {
            name
            width
            height
            size
            url
            mime
          }
        }
        Header {
          id
          title
          subtitle
        }
      }
      OffersSection {
        id
        toggle_left
        toggle_right
        Header {
          id
          title
          subtitle
        }
        Items {
          id
          title
          price
          period
          disk_space
          support
          domains
          license
        }
      }
      TestimonialsSection {
        id
        Header {
          id
          title
          subtitle
        }
        Items {
          id
          name
          position
          comment
          avatar {
            name
            width
            height
            size
            url
            mime
          }
        }
      }
    }
  }
`;
