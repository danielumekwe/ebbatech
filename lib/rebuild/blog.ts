// Where the WordPress blog lives. Change here, or set NEXT_PUBLIC_BLOG_URL at build time.
export const BLOG_URL = (process.env.NEXT_PUBLIC_BLOG_URL || "https://blog.ebbatech.com.ng").replace(/\/$/, "") + "/";
