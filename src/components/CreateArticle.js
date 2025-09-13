// import React, { useState } from 'react';
// import { createArticle } from '../utils/authService';

// /**
//  * A single-file React component for creating and publishing new articles.
//  * This component provides a clean, user-friendly form for article creation.
//  */
// const CreateArticle = () => {
//     // State to store the article's title and content
//     const [title, setTitle] = useState('');
//     const [content, setContent] = useState('');
//     // State to manage the button's loading state during submission
//     const [isSubmitting, setIsSubmitting] = useState(false);

//     /**
//      * Handles the form submission.
//      * It prevents the default form action, simulates an API call,
//      * and resets the form after a successful "publish".
//      */
//     const handleSubmit = (e) => {
//         e.preventDefault();
//         setIsSubmitting(true);

//         // Simulate an API call with a delay
//         createArticle({ title, content });
//     };

//     return (
//         <div className="bg-gray-100 min-h-screen text-gray-800 antialiased p-4 sm:p-8">
//             <div className="bg-white rounded-xl shadow-lg p-6 md:p-10 max-w-3xl mx-auto my-8">
//                 <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Create a New Article</h1>
//                 <form className="space-y-6" onSubmit={handleSubmit}>
//                     <div>
//                         <label htmlFor="article-title" className="block text-lg font-medium text-gray-700 mb-1">Title</label>
//                         <input
//                             id="article-title"
//                             type="text"
//                             value={title}
//                             onChange={(e) => setTitle(e.target.value)}
//                             className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
//                             placeholder="A compelling title..."
//                             required
//                         />
//                     </div>
//                     <div>
//                         <label htmlFor="article-content" className="block text-lg font-medium text-gray-700 mb-1">Content</label>
//                         <textarea
//                             id="article-content"
//                             value={content}
//                             onChange={(e) => setContent(e.target.value)}
//                             rows="15"
//                             className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
//                             placeholder="Write your article content here..."
//                             required
//                         ></textarea>
//                     </div>
//                     <div>
//                         <button
//                             type="submit"
//                             className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50"
//                             disabled={isSubmitting}
//                         >
//                             {isSubmitting ? 'Publishing...' : 'Publish Article'}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CreateArticle;



import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTags, createArticle } from '../utils/authService';
/**
 * A single-file React component for creating and publishing new articles.
 * This component provides a clean, user-friendly form for article creation.
 */
const CreateArticle = () => {
    const navigate = useNavigate();
    // State to store the article's title and content
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    // State to manage the button's loading state during submission
    const [isSubmitting, setIsSubmitting] = useState(false);
    // State to store available tags fetched from an API
    const [availableTags, setAvailableTags] = useState([]);
    // State to store the tags selected by the user
    const [selectedTags, setSelectedTags] = useState([]);
    // State to track if tags are being loaded
    const [loadingTags, setLoadingTags] = useState(true);

    // Simulate fetching tags from an API on component mount
    async function fetchTags() {
        const tags = await getTags();
        console.log(tags)
        setAvailableTags(tags?.results || []);
        setLoadingTags(false);
    }
    useEffect(() => {
        fetchTags();
    }, []);

    /**
     * Toggles a tag's selection status.
     * @param {string} tag The tag to add or remove from the selected list.
     */
    const toggleTag = (tag) => {
        if (selectedTags.includes(tag)) {
            setSelectedTags(selectedTags.filter(t => t !== tag));
        } else {
            setSelectedTags([...selectedTags, tag]);
        }
    };

    /**
     * Handles the form submission.
     * It prevents the default form action, simulates an API call,
     * and resets the form after a successful "publish".
     */
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate a POST request to a backend API with a delay
        setTimeout(() => {
            console.log('Publishing article with the following data:');
            console.log('Title:', title);
            console.log('Content:', content);
            console.log('Tags:', selectedTags);
            console.log('Available Tags:', availableTags);
                    e.preventDefault();

        createArticle({ title, content, tags: [...selectedTags] });

            // Here you would typically make a POST request to your backend API
            // For example:
            // fetch('http://your-backend.com/api/articles/', {
            //     method: 'POST',
            //     body: JSON.stringify({ title, content, tags: selectedTags }),
            //     headers: { 'Content-Type': 'application/json' }
            // }).then(response => response.json()).then(data => console.log('Success:', data));

            // Reset the form and submission state
            setTitle('');
            setContent('');
            setSelectedTags([]);
            setIsSubmitting(false);

            // You could also show a success message or redirect the user here
            console.log("Article published successfully!");
        }, 1500); // 1.5 second delay to simulate network latency
    };

    return (
        <div className="app-container min-h-screen text-gray-800 antialiased p-4 sm:p-8">
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => navigate('/')}
                    className="mb-8 flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-all duration-200 group"
                >
                    <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Articles
                </button>
                
                <div className="modern-card p-8 md:p-12 animate-fade-in">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold gradient-text mb-4">
                            Create New Article
                        </h1>
                        <p className="text-lg text-gray-600">
                            Share your tech insights with the community
                        </p>
                    </div>
                    
                    <form className="space-y-8" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="article-title" className="block text-lg font-medium text-gray-700 mb-3">
                                Article Title
                            </label>
                            <input
                                id="article-title"
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="modern-input text-lg py-4"
                                placeholder="Write a compelling title that captures attention..."
                                required
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="article-content" className="block text-lg font-medium text-gray-700 mb-3">
                                Article Content
                            </label>
                            <textarea
                                id="article-content"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                rows="20"
                                className="modern-input resize-none"
                                placeholder="Share your thoughts, insights, and knowledge with the community. Be detailed and engaging..."
                                required
                            ></textarea>
                        </div>

                        {/* Tag selection section */}
                        <div>
                            <label className="block text-lg font-medium text-gray-700 mb-4">
                                Tags
                            </label>
                            <div className="bg-gray-50 rounded-lg p-4">
                                {loadingTags ? (
                                    <div className="flex items-center justify-center py-8">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                                            <p className="text-gray-500">Loading tags...</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-wrap gap-3">
                                        {availableTags?.map(tag => (
                                            <span
                                                key={tag?.id}
                                                onClick={() => toggleTag(tag?.id)}
                                                className={`tag cursor-pointer ${
                                                    selectedTags.includes(tag?.id) ? 'selected' : ''
                                                }`}
                                            >
                                                {tag?.name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <p className="text-sm text-gray-500 mt-2">
                                Select relevant tags to help readers discover your article
                            </p>
                        </div>

                        <div className="pt-6">
                            <button
                                type="submit"
                                className="btn-primary w-full py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center justify-center space-x-3">
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Publishing...</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center space-x-3">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                        </svg>
                                        <span>Publish Article</span>
                                    </div>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

// export default App;
export default CreateArticle;








// import React, { useState } from "react";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
// import { createArticle, getTags } from "../utils/authService";

// export function CreateArticle() {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [tags, setTags] = useState([]);
//   const [tagInput, setTagInput] = useState("");
//   const [coverImage, setCoverImage] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Fetch tags for autocomplete (optional)
//   // useEffect(() => { ... }, []);

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     setCoverImage(file);
//     setPreviewUrl(URL.createObjectURL(file));
//   };

//   const handleAddTag = () => {
//     if (tagInput && !tags.includes(tagInput)) {
//       setTags([...tags, tagInput]);
//       setTagInput("");
//     }
//   };

//   const handleRemoveTag = (tag) => {
//     setTags(tags.filter((t) => t !== tag));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     // Optionally handle image upload separately
//     let imageUrl = "";
//     if (coverImage) {
//       // Upload image logic here, get imageUrl
//     }

//     await createArticle({
//       title,
//       content,
//       tags,
//       coverImage: imageUrl,
//     });
//     setLoading(false);
//   };

//   return (
//     <div className="create-article-container" style={{ maxWidth: 700, margin: "auto", padding: 32 }}>
//       <h1>Create a New Article</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           style={{ fontSize: 28, fontWeight: "bold", width: "100%", marginBottom: 16 }}
//           required
//         />

//         <ReactQuill
//           value={content}
//           onChange={setContent}
//           placeholder="Write your story..."
//           style={{ height: 300, marginBottom: 16 }}
//         />

//         <div style={{ marginBottom: 16 }}>
//           <input
//             type="text"
//             placeholder="Add a tag"
//             value={tagInput}
//             onChange={(e) => setTagInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
//             style={{ marginRight: 8 }}
//           />
//           <button type="button" onClick={handleAddTag}>Add Tag</button>
//           <div>
//             {tags.map((tag) => (
//               <span key={tag} style={{ margin: "0 8px", background: "#eee", padding: "4px 8px", borderRadius: 4 }}>
//                 {tag} <button type="button" onClick={() => handleRemoveTag(tag)}>x</button>
//               </span>
//             ))}
//           </div>
//         </div>

//         <div style={{ marginBottom: 16 }}>
//           <label>Cover Image:</label>
//           <input type="file" accept="image/*" onChange={handleImageChange} />
//           {previewUrl && <img src={previewUrl} alt="cover preview" style={{ width: "100%", marginTop: 8 }} />}
//         </div>

//         <button type="submit" disabled={loading} style={{ fontSize: 18, padding: "8px 24px" }}>
//           {loading ? "Publishing..." : "Publish"}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default CreateArticle;
