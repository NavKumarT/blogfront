import { useState, useCallback, useMemo, useEffect } from "react";
import { createComment } from "../utils/authService";

export default function CommentBox({
  postId = "default",
  comments = [],
  onCommentAdded,
}) {
  const [localComments, setLocalComments] = useState([]);
  const [formData, setFormData] = useState({
    content: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);

  // // Initialize local comments when props change
  useEffect(() => {
    if(comments?.length === 0) return;
    setLocalComments(comments || []);
  }, [comments]);

  const validateForm = useCallback(() => {
    const newErrors = {};
    if (!formData?.content?.trim()) {
      newErrors.content = "Comment is required";
    } else if (formData?.content?.trim()?.length < 10) {
      newErrors.content = "Comment must be at least 10 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  }, [formData]);

  const handleInputChange = useCallback(
    (e) => {
      const { name, value } = e?.target || {};
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));

      // Clear errors when user types
      if (errors?.[name]) {
        setErrors((prev) => ({
          ...prev,
          [name]: "",
        }));
      }
    },
    [errors]
  );

  const addReplyToComment = useCallback((comments, parentId, newReply) => {
    return (
      comments?.map((comment) => {
        if (comment?.id === parentId) {
          return {
            ...comment,
            replies: [...(comment?.replies || []), newReply],
          };
        } else if (comment?.replies && comment?.replies?.length > 0) {
          return {
            ...comment,
            replies: addReplyToComment(comment?.replies, parentId, newReply),
          };
        }
        return comment;
      }) || []
    );
  }, []);

  const getTotalCommentCount = useCallback((comments) => {
    let count = 0;
    comments?.forEach((comment) => {
      count += 1;
      if (comment?.replies && comment?.replies?.length > 0) {
        count += getTotalCommentCount(comment?.replies);
      }
    });
    return count;
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const commentData = {
        post: postId,
        content: formData?.content?.trim(),
      };

      // Only add parent field for replies
      if (replyingTo) {
        commentData.parent = replyingTo;
      }

      const newComment = await createComment(commentData);

      if (!newComment) {
        throw new Error("No comment returned from API");
      }

      // Since your API handles threading, just refresh the comments
      // You should call your parent component to refetch comments
      // For now, we'll add it optimistically to local state
      if (replyingTo) {
        // For replies, we need to wait for the parent to refetch
        // since the API returns the full nested structure
        setLocalComments((prev) =>
          addReplyToComment(prev || [], replyingTo, newComment)
        );
      } else {
        // For main comments, add to the top
        setLocalComments((prev) => [
          { ...newComment, replies: [] },
          ...(prev || []),
        ]);
      }

      // Clear optimistic updates after successful submission
      // setOptimisticComments([]);

      // Clear form and reset state
      setFormData({ content: "" });
      setReplyingTo(null);
      setErrors({});

      // Call parent callback if provided
      onCommentAdded?.(newComment);
    } catch (error) {
      console.error("Error posting comment:", error);
      setErrors({ submit: "Failed to post comment. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  }, [
    validateForm,
    formData,
    postId,
    replyingTo,
    addReplyToComment,
    onCommentAdded,
  ]);

  const handleReply = useCallback((commentId, authorName) => {
    setReplyingTo(commentId);
    setFormData((prev) => ({
      ...prev,
      content: `@${authorName || "User"} `,
    }));
  }, []);

  const cancelReply = useCallback(() => {
    setReplyingTo(null);
    setFormData((prev) => ({
      ...prev,
      content: "",
    }));
    setErrors({});
  }, []);

  const formatDate = useCallback((dateString) => {
    if (!dateString) return "Just now";

    try {
      const date = new Date(dateString);
      return (
        date?.toLocaleString?.("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }) || "Just now"
      );
    } catch (error) {
      console.warn("Error formatting date:", error);
      return "Just now";
    }
  }, []);

  // Use localComments for display
  const displayComments =
    localComments?.length >= 0 ? localComments : comments || [];
  const totalCount = useMemo(
    () => getTotalCommentCount(displayComments),
    [displayComments, getTotalCommentCount]
  );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          Comments ({totalCount})
        </h3>

        {/* Main Comment Form */}
        {!replyingTo && (
          <div className="mb-8 bg-gray-50 p-6 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              Leave a Comment
            </h4>

            {errors?.submit && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {errors?.submit}
              </div>
            )}

            <div className="mb-4">
              <label
                htmlFor="main-content"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Comment *
              </label>
              <textarea
                id="main-content"
                name="content"
                value={formData?.content || ""}
                onChange={handleInputChange}
                rows={4}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y ${
                  errors?.content ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Share your thoughts..."
                disabled={isSubmitting}
              />
              {errors?.content && (
                <p className="text-red-500 text-xs mt-1">{errors?.content}</p>
              )}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting || !formData?.content?.trim?.()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-6 rounded-md transition duration-200 flex items-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Posting...
                </>
              ) : (
                "Post Comment"
              )}
            </button>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-6">
          {displayComments?.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No comments yet. Be the first to share your thoughts!
            </p>
          ) : (
            displayComments?.map((comment) => (
              <CommentItem
                key={`comment-${comment?.id}`}
                comment={comment}
                replyingTo={replyingTo}
                onReply={handleReply}
                formatDate={formatDate}
                formData={formData}
                onInputChange={handleInputChange}
                onSubmit={handleSubmit}
                onCancelReply={cancelReply}
                errors={errors}
                isSubmitting={isSubmitting}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// Separate CommentItem component to prevent re-creation
function CommentItem({
  comment,
  depth = 0,
  replyingTo,
  onReply,
  formatDate,
  formData,
  onInputChange,
  onSubmit,
  onCancelReply,
  errors,
  isSubmitting,
}) {
  const maxDepth = 3;
  const isMaxDepth = depth >= maxDepth;

  if (!comment) return null;

  const authorName = comment?.author || comment?.user?.name || "Anonymous";
  const authorInitial = authorName?.charAt?.(0)?.toUpperCase?.() || "A";

  return (
    <div className={`${depth > 0 ? "ml-8 mt-4" : ""}`}>
      <div className="border-l-4 border-blue-500 pl-4 py-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-gray-600">
                {authorInitial}
              </span>
            </div>
            <div>
              <h5 className="font-medium text-gray-900">{authorName}</h5>
              <p className="text-xs text-gray-500">
                {formatDate(comment?.created_at || comment?.timestamp)}
              </p>
            </div>
          </div>
          {!isMaxDepth && (
            <button
              onClick={() => onReply(comment?.id, authorName)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Reply
            </button>
          )}
        </div>
        <p className="text-gray-700 leading-relaxed ml-10 mb-2">
          {comment?.content || ""}
        </p>

        {replyingTo === comment?.id && (
          <div className="ml-10 mt-4 bg-blue-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              Reply to Comment
            </h4>

            <div className="mb-4">
              <button
                onClick={onCancelReply}
                className="text-gray-600 hover:text-gray-800 text-sm"
              >
                ✕ Cancel Reply
              </button>
            </div>

            {errors?.submit && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {errors?.submit}
              </div>
            )}

            <div className="mb-4">
              <label
                htmlFor={`reply-content-${comment?.id}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Comment *
              </label>
              <textarea
                id={`reply-content-${comment?.id}`}
                name="content"
                value={formData?.content || ""}
                onChange={onInputChange}
                rows={4}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y ${
                  errors?.content ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Write your reply..."
                disabled={isSubmitting}
                autoFocus
              />
              {errors?.content && (
                <p className="text-red-500 text-xs mt-1">{errors?.content}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onSubmit}
              disabled={isSubmitting || !formData?.content?.trim?.()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-6 rounded-md transition duration-200 flex items-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Posting Reply...
                </>
              ) : (
                "Post Reply"
              )}
            </button>
          </div>
        )}
      </div>

      {comment?.replies && comment?.replies?.length > 0 && (
        <div className="space-y-2">
          {comment?.replies?.map((reply) => (
            <CommentItem
              key={`reply-${reply?.id}`}
              comment={reply}
              depth={depth + 1}
              replyingTo={replyingTo}
              onReply={onReply}
              formatDate={formatDate}
              formData={formData}
              onInputChange={onInputChange}
              onSubmit={onSubmit}
              onCancelReply={onCancelReply}
              errors={errors}
              isSubmitting={isSubmitting}
            />
          ))}
        </div>
      )}
    </div>
  );
}
