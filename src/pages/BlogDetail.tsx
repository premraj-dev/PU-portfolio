import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import SeoMeta from '../components/SeoMeta';
import {
  createStructuredData,
  getCanonicalUrl,
  PERSON_ID,
  SITE_ORIGIN,
} from '../lib/seo';

type Blog = {
  id: string;
  name: string;
  type: string;
  description: string;
  content: string;
  created_at: string;
};

function parseMarkdown(content: string) {
  return content.split('\n').map((line, idx) => {
    if (line.startsWith('# ')) {
      return <h2 key={idx} className="text-3xl font-heading font-semibold gradient-text mb-4 mt-8">{line.slice(2)}</h2>;
    }
    if (line.startsWith('## ')) {
      return <h2 key={idx} className="text-2xl font-heading font-semibold text-text-primary mb-3 mt-6">{line.slice(3)}</h2>;
    }
    if (line.startsWith('### ')) {
      return <h3 key={idx} className="text-xl font-heading font-semibold text-text-primary mb-2 mt-4">{line.slice(4)}</h3>;
    }
    if (!line.trim()) {
      return <div key={idx} className="h-2" />;
    }
    if (line.startsWith('* ') || line.startsWith('- ')) {
      return (
        <ul key={idx} className="mb-2 ml-6 list-disc">
          <li className="text-text-secondary leading-relaxed">{line.slice(2)}</li>
        </ul>
      );
    }
    if (line.match(/^\d+\.\s/)) {
      const text = line.replace(/^\d+\.\s/, '');
      return (
        <ol key={idx} className="mb-2 ml-6 list-decimal">
          <li className="text-text-secondary leading-relaxed">{text}</li>
        </ol>
      );
    }
    return <p key={idx} className="text-text-secondary leading-relaxed mb-4">{line}</p>;
  });
}

export default function BlogDetail() {
  const { id = '' } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8_000);

    async function fetchBlog() {
      setLoading(true);
      setBlog(null);
      setLoadError(false);
      setNotFound(false);

      if (!id) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('blogs')
          .select('id,name,type,description,content,created_at')
          .eq('id', id)
          .abortSignal(controller.signal)
          .maybeSingle();

        if (!active) return;

        if (error) {
          console.error('Unable to load article.', error);
          setLoadError(true);
        } else if (data) {
          setBlog(data as Blog);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        if (!active) return;
        console.error('Unable to load article.', error);
        setLoadError(true);
      } finally {
        window.clearTimeout(timeoutId);
        if (active) setLoading(false);
      }

    }

    void fetchBlog();
    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [id]);

  const path = `/blog/${encodeURIComponent(id)}`;
  const pageTitle = blog
    ? `${blog.name} | Premraj Umap`
    : notFound
      ? 'Article not found | Premraj Umap'
      : 'Technical article | Premraj Umap';
  const pageDescription =
    blog?.description ??
    (notFound
      ? 'This article could not be found.'
      : 'Technical writing by Premraj Umap on AI, software engineering, and automation.');
  const pageUrl = getCanonicalUrl(path);
  const structuredData = blog
    ? createStructuredData(
        {
          '@type': 'BlogPosting',
          '@id': `${pageUrl}#article`,
          url: pageUrl,
          mainEntityOfPage: pageUrl,
          headline: blog.name,
          description: blog.description,
          articleSection: blog.type,
          datePublished: blog.created_at,
          author: { '@id': PERSON_ID },
          publisher: { '@id': PERSON_ID },
          image: 'https://www.premrajumap.dev/og-image.png',
        },
        [
          { name: 'Home', url: `${SITE_ORIGIN}/` },
          { name: 'Technical writing', url: `${SITE_ORIGIN}/#blog` },
          { name: blog.name, url: pageUrl },
        ],
      )
    : createStructuredData({
        '@type': 'WebPage',
        name: pageTitle,
        description: pageDescription,
        url: pageUrl,
      });

  if (loading) {
    return (
      <>
        <SeoMeta
          title={pageTitle}
          description={pageDescription}
          path={path}
          structuredData={structuredData}
        />
        <main className="max-w-3xl mx-auto px-6 py-24">
          <h1 id="main-content" tabIndex={-1} className="sr-only">Loading article</h1>
          <p role="status">Loading article...</p>
        </main>
      </>
    );
  }
  if (loadError) {
    return (
      <>
        <SeoMeta
          title={pageTitle}
          description={pageDescription}
          path={path}
          robots="noindex,nofollow"
          structuredData={structuredData}
        />
        <main className="max-w-3xl mx-auto px-6 py-24">
          <h1 id="main-content" tabIndex={-1} className="mb-4 text-3xl font-heading font-semibold text-primary">Article unavailable</h1>
          <p role="status">This article is temporarily unavailable.</p>
        </main>
      </>
    );
  }
  if (notFound || !blog) {
    return (
      <>
        <SeoMeta
          title="Article not found | Premraj Umap"
          description="This article could not be found."
          path={path}
          robots="noindex,nofollow"
          structuredData={structuredData}
        />
        <main className="max-w-3xl mx-auto px-6 py-24">
          <h1 id="main-content" tabIndex={-1} className="text-3xl font-heading font-semibold text-primary">Article not found</h1>
        </main>
      </>
    );
  }

  const readTime = Math.ceil(blog.content.split(/\s+/).length / 200);

  return (
    <>
      <SeoMeta
        title={pageTitle}
        description={pageDescription}
        path={path}
        pageType="article"
        structuredData={structuredData}
      />
      <main>
        <article className="max-w-3xl mx-auto px-6 py-16 md:py-24">
          <Link to="/" className="text-sm text-text-secondary hover:text-text-primary transition-colors">← Back to portfolio</Link>

          <div className="mt-8 mb-8">
            <span className="tech-pill w-fit mb-4">{blog.type}</span>
            <h1 id="main-content" tabIndex={-1} className="text-3xl md:text-4xl font-heading font-semibold gradient-text mb-4">{blog.name}</h1>
            <div className="flex items-center gap-3 text-sm text-text-secondary">
              <time dateTime={blog.created_at}>{new Date(blog.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</time>
              <span>·</span>
              <span>{readTime} min read</span>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            {parseMarkdown(blog.content)}
          </div>
        </article>
      </main>
    </>
  );
}
