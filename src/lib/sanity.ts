import { createImageUrlBuilder, isImageWithAsset, type SanityImageLike } from '@sanity/image-url';
import { defineQuery } from 'groq';
import { sanityClient } from 'sanity:client';

const imageBuilder = createImageUrlBuilder(sanityClient);

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "page" && slug.current == "home"][0] {
    title,
    body
  }
`);

export const PAGES_QUERY = defineQuery(`
  *[
    _type == "page" &&
    defined(slug.current) &&
    slug.current != "home" &&
    slug.current != "blog"
  ] | order(title asc) {
    "slug": slug.current,
    title,
    body
  }
`);

export const BLOG_ARTICLES_QUERY = defineQuery(`
  *[_type == "blogArticle" && defined(slug.current)]
    | order(publishedAt desc) {
      "slug": slug.current,
      title,
      excerpt,
      publishedAt,
      mainImage {asset->{_id, url}, crop, hotspot}
    }
`);

export const BLOG_ARTICLE_QUERY = defineQuery(`
  *[_type == "blogArticle" && slug.current == $slug][0] {
    title,
    excerpt,
    publishedAt,
    body,
    mainImage {asset->{_id, url}, crop, hotspot}
  }
`);

export function getSanityImageUrl(
  source: SanityImageLike | null | undefined,
  width: number,
) {
  if (!isImageWithAsset(source)) {
    return undefined;
  }

  return imageBuilder.image(source).width(width).auto('format').url();
}

export { sanityClient };
