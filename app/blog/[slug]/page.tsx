import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blog-posts';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from 'react-icons/fa';
import { FiCalendar, FiUser, FiTag, FiStar } from 'react-icons/fi';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Image */}
      <div className="relative h-[60vh] mb-16">
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-12">
          <div className="max-w-4xl">
            <span className="inline-block bg-luxury-gold text-white px-6 py-2 rounded-full text-sm font-semibold mb-4">
              {post.category}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-white">
              <div className="flex items-center gap-2">
                <FiCalendar />
                <span>
                  {new Date(post.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FiUser />
                <span>{post.author}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Article Content */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <div className="article-content prose prose-lg max-w-none">
              {post.content.split('\n').map((paragraph, index) => {
                if (paragraph.trim().startsWith('# ')) {
                  return <h1 key={index}>{paragraph.replace('# ', '')}</h1>;
                } else if (paragraph.trim().startsWith('## ')) {
                  return <h2 key={index}>{paragraph.replace('## ', '')}</h2>;
                } else if (paragraph.trim().startsWith('### ')) {
                  return <h3 key={index}>{paragraph.replace('### ', '')}</h3>;
                } else if (paragraph.trim()) {
                  return <p key={index}>{paragraph}</p>;
                }
                return null;
              })}
            </div>

            {/* Article Images Gallery */}
            {post.images.length > 1 && (
              <div className="mt-12">
                <h3 className="font-serif text-2xl font-bold mb-6">Gallery</h3>
                <div className="grid grid-cols-2 gap-4">
                  {post.images.slice(1, 5).map((image, index) => (
                    <div key={index} className="relative h-64 rounded-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={`${post.title} - Image ${index + 2}`}
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="flex items-center gap-2 mt-12 pt-8 border-t">
              <FiTag className="text-luxury-gold" />
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="bg-luxury-pearl text-luxury-darkGold px-4 py-2 rounded-full text-sm font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share Buttons */}
            <div className="mt-8 pt-8 border-t">
              <h4 className="font-semibold mb-4">Share this article:</h4>
              <div className="flex gap-3">
                <a 
                  href={`https://facebook.com/sharer/sharer.php?u=${typeof window !== 'undefined' ? window.location.href : ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold hover:text-white transition-all"
                >
                  <FaFacebookF />
                </a>
                <a 
                  href={`https://twitter.com/intent/tweet?url=${typeof window !== 'undefined' ? window.location.href : ''}&text=${post.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold hover:text-white transition-all"
                >
                  <FaTwitter />
                </a>
                <a 
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${typeof window !== 'undefined' ? window.location.href : ''}&title=${post.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold hover:text-white transition-all"
                >
                  <FaLinkedinIn />
                </a>
                <a 
                  href={`https://pinterest.com/pin/create/button/?url=${typeof window !== 'undefined' ? window.location.href : ''}&media=${post.featuredImage}&description=${post.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold hover:text-white transition-all"
                >
                  <FaPinterestP />
                </a>
              </div>
            </div>
          </div>

          {/* Product Recommendations */}
          {post.products && post.products.length > 0 && (
            <div className="mb-16">
              <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-8">
                Featured Products & Recommendations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {post.products.map((product) => (
                  <div key={product.id} className="luxury-card group">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-xl font-bold text-luxury-charcoal mb-2 group-hover:text-luxury-gold transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {product.description}
                      </p>
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <FiStar
                            key={i}
                            className={`${
                              i < Math.floor(product.rating)
                                ? 'fill-luxury-gold text-luxury-gold'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-500 ml-2">({product.rating})</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-2xl font-bold text-luxury-gold">
                          {product.price}
                        </span>
                        <a
                          href={product.link}
                          className="bg-luxury-gold text-white px-6 py-2 rounded-full font-semibold hover:bg-luxury-darkGold transition-colors"
                        >
                          View
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div>
              <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-8">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                    <article className="luxury-card group cursor-pointer h-full">
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={relatedPost.featuredImage}
                          alt={relatedPost.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6">
                        <span className="text-xs text-luxury-gold font-semibold">
                          {relatedPost.category}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-luxury-charcoal mt-2 mb-2 group-hover:text-luxury-gold transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {relatedPost.excerpt}
                        </p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

