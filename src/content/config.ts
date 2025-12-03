import { defineCollection, z } from 'astro:content';
import { releasesLoader } from './releases-loader';

const doc = defineCollection({
  type: 'content',
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    'short-title': z.string(),
    description: z.string(),
    order: z.number()
  })
});

/** fetches github api to get the list of releases as a content collection */
const releases = defineCollection({
  loader: releasesLoader(),
  schema: z.object({
    url: z.string().url(),
    assets_url: z.string().url(),
    upload_url: z.string().url(),
    html_url: z.string().url(),
    id: z.string(),
    author: z.object({
      login: z.string(),
      id: z.number(),
      node_id: z.string(),
      avatar_url: z.string().url(),
      gravatar_id: z.string(),
      url: z.string().url(),
      html_url: z.string().url(),
      followers_url: z.string().url(),
      following_url: z.string(),
      gists_url: z.string(),
      starred_url: z.string(),
      subscriptions_url: z.string().url(),
      organizations_url: z.string().url(),
      repos_url: z.string().url(),
      events_url: z.string(),
      received_events_url: z.string().url(),
      type: z.string(),
      user_view_type: z.string(),
      site_admin: z.boolean()
    }),
    node_id: z.string(),
    tag_name: z.string(),
    target_commitish: z.string(),
    name: z.string().nullable(),
    draft: z.boolean(),
    immutable: z.boolean(),
    prerelease: z.boolean(),
    created_at: z.string(),
    updated_at: z.string(),
    published_at: z.string().nullable(),
    assets: z.array(
      z.object({
        url: z.string().url(),
        id: z.number(),
        node_id: z.string(),
        name: z.string(),
        label: z.string().nullable(),
        uploader: z.object({
          login: z.string(),
          id: z.number(),
          node_id: z.string(),
          avatar_url: z.string().url(),
          gravatar_id: z.string(),
          url: z.string().url(),
          html_url: z.string().url(),
          followers_url: z.string().url(),
          following_url: z.string(),
          gists_url: z.string(),
          starred_url: z.string(),
          subscriptions_url: z.string().url(),
          organizations_url: z.string().url(),
          repos_url: z.string().url(),
          events_url: z.string(),
          received_events_url: z.string().url(),
          type: z.string(),
          user_view_type: z.string(),
          site_admin: z.boolean()
        }),
        content_type: z.string(),
        state: z.string(),
        size: z.number(),
        digest: z.string().nullable().optional(),
        download_count: z.number(),
        created_at: z.string(),
        updated_at: z.string(),
        browser_download_url: z.string().url()
      })
    ),
    tarball_url: z.string().url(),
    zipball_url: z.string().url(),
    body: z.string().nullable()
  })
});

export const collections = { doc, releases };
