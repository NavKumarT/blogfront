import React, { useState, useEffect } from "react";
import api from "./utils/api";
import { login, register, logout, getPostById } from "./utils/authService";
import { redirect, Navigate, useNavigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import { getFormattedDate } from "./components/utils/utils";

const App = () => {
  const navigate = useNavigate();
  // State to store all blog posts
  const [posts, setPosts] = useState([]);
  // State for loading status
  const [loading, setLoading] = useState(true);
  // State to manage the current route and selected post ID
  const [route, setRoute] = useState({ page: "list", postId: null });

  const [error, setError] = useState(null);

  const [hasFetched, setHasFetched] = useState(false);
  /**
   * Renders a comment and its replies.
   * @param {object} comment The comment object to render.
   * @param {string} level A string for indentation level (e.g., 'pl-8').
   */
  const renderComment = (comment) => (
    <div key={comment.id} className="comment-card">
      <div className="comment-header">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-semibold">
            {comment.author?.charAt(0)?.toUpperCase()}
          </span>
        </div>
        <div>
          <h4 className="comment-author">{comment.author}</h4>
          <span className="comment-time">{comment.time}</span>
        </div>
      </div>
      
      <p className="comment-content">{comment.text}</p>
      
      <div className="comment-actions">
        <button className="comment-action hover:text-blue-600">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.834a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
          </svg>
          <span>{comment.likes}</span>
        </button>
        <button className="comment-action hover:text-red-600">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.834a2 2 0 00-1.106-1.79l-.05-.025A4 4 0 0011.057 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
          </svg>
          <span>{comment.dislikes}</span>
        </button>
        <button className="comment-action hover:text-blue-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span>Reply</span>
        </button>
      </div>

      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-6 pl-6 border-l-2 border-gray-200 space-y-4">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="comment-card bg-gray-50/50">
              <div className="comment-header">
                <div className="w-6 h-6 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-semibold">
                    {reply.author?.charAt(0)?.toUpperCase()}
                  </span>
                </div>
                <div>
                  <h4 className="comment-author text-sm">{reply.author}</h4>
                  <span className="comment-time text-xs">{reply.time}</span>
                </div>
              </div>
              
              <p className="comment-content text-sm">{reply.text}</p>
              
              <div className="comment-actions">
                <button className="comment-action hover:text-blue-600 text-xs">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.834a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                  <span>{reply.likes}</span>
                </button>
                <button className="comment-action hover:text-red-600 text-xs">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.834a2 2 0 00-1.106-1.79l-.05-.025A4 4 0 0011.057 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
                  </svg>
                  <span>{reply.dislikes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  /**
   * Renders the list of all blog posts in Medium-style layout.
   */
  const renderPostList = () => (
    <div className="max-w-4xl mx-auto">
      {/* Header Section */}
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
          Stories for developers
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Discover insights, tutorials, and stories from the tech community
        </p>
      </div>
      
      {/* Featured Article */}
      {posts.length > 0 && (
        <div className="mb-16">
          <div className="relative bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-blue-700 uppercase tracking-wide">Featured Story</span>
            </div>
            <article 
              className="cursor-pointer group"
              onClick={() => setRoute({ page: "post", postId: posts[0].id })}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-200 leading-tight">
                {posts[0].title}
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed max-w-3xl">
                {posts[0]?.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-white">
                      {posts[0].author?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>
                  <span className="font-medium">{posts[0].author}</span>
                </div>
                <span>•</span>
                <span>{posts[0].date}</span>
                <span>•</span>
                <span>{Math.ceil(posts[0]?.excerpt?.length / 200)} min read</span>
              </div>
            </article>
          </div>
        </div>
      )}
      
      {/* Articles Grid */}
      <div className="space-y-0">
        <div className="flex items-center gap-2 mb-8">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Latest Stories</span>
        </div>
        
        <div className="space-y-6">
          {posts.slice(1).map((post, index) => (
            <article
              key={post.id}
              className="article-card group"
              onClick={() => setRoute({ page: "post", postId: post.id })}
            >
              <div className="flex items-start gap-6">
                <div className="flex-1">
                  <h2 className="article-title text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200 leading-tight">
                    {post.title}
                  </h2>
                  <p className="excerpt text-gray-600 mb-5 leading-relaxed">
                    {post?.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-gray-600">
                            {post.author?.charAt(0)?.toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium">{post.author}</span>
                      </div>
                      <span>•</span>
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{Math.ceil(post?.excerpt?.length / 200)} min read</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.834a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                        </svg>
                        <span>{post.likes}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {post.categories.slice(0, 3).map((cat) => (
                      <span key={cat} className="tag">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );

  /**
   * Renders the full details of a single blog post.
   */
  function renderSinglePost() {
    async function fetchPostDetails({ postId }) {
      return await getPostById({ postId });
    }
    let postDetails = {};
    setTimeout(() => {
      postDetails = fetchPostDetails({ postId: route.postId });
    }, 1000);

    // adding a time out for now

    console.log(postDetails);

    const {
      title,
      author,
      date,
      tags_detail,
      content,
      likes,
      dislikes,
      comments,
    } = postDetails;

    return (
      <article className="modern-card p-8 md:p-12 animate-fade-in">
        <button
          onClick={() => setRoute({ page: "list", postId: null })}
          className="mb-8 flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-all duration-200 group"
        >
          <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Articles
        </button>
        
        <header className="pb-8 mb-8 border-b border-gray-200">
          <h1 className="text-4xl md:text-6xl font-extrabold gradient-text leading-tight mb-6">
            {title}
          </h1>
          
          <div className="flex flex-wrap gap-3 mb-6">
            {tags_detail?.map((cat) => (
              <span key={cat?.id} className="tag">
                {cat?.name}
              </span>
            ))}
          </div>
          
          <div className="flex items-center space-x-6 text-gray-600">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">
                  {author?.charAt(0)?.toUpperCase()}
                </span>
              </div>
              <div>
                <span className="font-semibold text-gray-900">By {author}</span>
                <span className="text-gray-500 ml-2">•</span>
                <span className="text-gray-500 ml-2">{date}</span>
              </div>
            </div>
          </div>
        </header>

        <section className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          {content?.split("\n").map((paragraph, index) => (
            <p key={index} className="mb-6">{paragraph}</p>
          ))}
        </section>

        <div className="mt-12 flex items-center space-x-6">
          <button className="flex items-center space-x-3 px-6 py-3 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 transition-all duration-200 hover:scale-105">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.834a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
            </svg>
            <span className="font-medium">Like ({likes})</span>
          </button>
          <button className="flex items-center space-x-3 px-6 py-3 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-700 transition-all duration-200 hover:scale-105">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.834a2 2 0 00-1.106-1.79l-.05-.025A4 4 0 0011.057 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
            </svg>
            <span className="font-medium">Dislike ({dislikes})</span>
          </button>
        </div>

        <hr className="my-12 border-gray-200" />

        <section id="comments">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Comments</h2>
          {comments?.length > 0 ? (
            <div className="space-y-6">
              {comments.map((comment) => renderComment(comment))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="text-gray-500 text-lg">
                No comments yet. Be the first to comment!
              </p>
            </div>
          )}
        </section>
      </article>
    );
  }

  // Main render logic based on the URL hash
  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col justify-center items-center h-96 space-y-6">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-cyan-400 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
          <div className="text-center">
            <p className="text-xl font-semibold text-gray-700 mb-2">
              Loading amazing content...
            </p>
            <p className="text-gray-500">
              Fetching the latest tech insights for you
            </p>
          </div>
        </div>
      );
    }
    if (error) {
      return (
        <div className="modern-card p-8 text-center animate-scale-in">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-red-700 mb-2">Oops! Something went wrong</h3>
          <p className="text-red-600 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      );
    }
    switch (route.page) {
      case "list":
        return renderPostList();
      case "post":
        navigate(`/post/${route.postId}`);
      default:
        return (
          <div className="modern-card p-8 text-center animate-scale-in">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 6.291A7.962 7.962 0 0012 5c-2.34 0-4.29 1.009-5.824 2.709" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">Page not found</h3>
            <p className="text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
            <button 
              onClick={() => setRoute({ page: "list", postId: null })} 
              className="btn-primary"
            >
              Go Home
            </button>
          </div>
        );
    }
  };

  useEffect(() => {
    const fetchPosts = async () => {
      if (hasFetched) return;
      setHasFetched(true);
      try {
        const posts = await api.get("/posts/");
        let data = posts.data;
        // Map the fetched data to match the expected blog post structure.
        const formattedPosts = data.results.slice(0, 10).map((post) => ({
          id: post.id,
          title: post.title,
          author: post.author, // Placeholder author
          date: getFormattedDate(post?.created_at), // Placeholder date
          categories: post?.tags_detail.map((tag) => tag?.name), // Placeholder categories
          content: post.content,
          likes: posts?.likes_count || Math.floor(Math.random() * 20),
          dislikes: posts?.dislikes_count || Math.floor(Math.random() * 5),
          excerpt: post.excerpt,
          comments: post.comments, // No comments from this API, keeping the structure
        }));

        setPosts(formattedPosts);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
        setError("Failed to load posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [hasFetched]);

  return (
    <div className="min-h-screen bg-[#fcf5ea] text-gray-800 antialiased">
      <NavBar />
      <main className="pt-24 pb-16 px-4">
        <div className="animate-fade-in">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
