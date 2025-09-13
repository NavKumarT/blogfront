import { useEffect } from "react";
import { getPostById , postReaction, getUserDetails} from "../utils/authService";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommentBox from "./CommentBox";
import LikeSolid from "./icons/LikeSolid";
import LikeTransparent from "./icons/LikeTransparent";
import DislikeSolid from "./icons/DislikeSolid";
import DislikeTransparent from "./icons/DislikeTransparent";
import { getFormattedDate } from "./utils/utils";


function PostDetails() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const [postDetail, setPostDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [postLiked, setPostLiked] = useState(postDetail?.user_reaction === 'like' ? true : false);
  const [postDisliked, setPostDisliked] = useState(postDetail?.user_reaction === 'dislike' ? true : false);

  const handleReaction = (type) => async () => {
    const response = await postReaction({ post: postId, reaction: type });
    const r = await getUserDetails();
    console.log(response)
    if (response) {
      if (type === 'like') {
        setPostLiked((prev) => !prev);
        if (postDisliked) setPostDisliked(false);
      } else if (type === 'dislike') {
        setPostDisliked((prev) => !prev);
        if (postLiked) setPostLiked(false);
      }
      setPostDetail((prev) => ({
        ...prev,
        likes_count: type === 'like' && postLiked ? prev.likes_count+1 : prev.likes_count,
        dislikes_count: type === 'dislike' && postDisliked ? prev.dislikes_count+1 : prev.dislikes_count,
      }));
    }
  }

  useEffect(() => {
    const fetchAndSetPostDetails = async () => {
      setLoading(true);
      try {
        const fetchedData = await getPostById({ postId });
        setPostDetail(fetchedData);
        setPostLiked(fetchedData?.user_reaction === 'like' ? true : false);
        setPostDisliked(fetchedData?.user_reaction === 'dislike' ? true : false);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAndSetPostDetails();
  }, [postId]);

  // adding a time out for now

  console.log(postDetail);

  const {
    title,
    author,
    created_at,
    tags_detail,
    content,
    likes,
    dislikes,
    comments,
  } = postDetail || {};

  return (
    <article className="bg-white rounded-xl shadow-lg p-6 md:p-10">
      <button
        onClick={() => navigate("/")}
        className="mb-6 flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200"
      >
        &larr; Back to Articles
      </button>
      <header className="pb-6 mb-6 border-b border-gray-200">
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          {title}
        </h1>
        <div className="mt-2 flex flex-wrap gap-2">
          {tags_detail?.map((cat) => (
            <span
              key={cat?.id}
              className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800"
            >
              {cat?.name}
            </span>
          ))}
        </div>
        <div className="text-sm md:text-base text-gray-500 mt-4 flex items-center space-x-4">
          <span>
            By <span className="font-semibold text-gray-700">{author}</span>
          </span>
          <span>&bull;</span>
          <span>{getFormattedDate(created_at)}</span>
        </div>
      </header>

      <section className="prose max-w-none text-gray-700">
        {content?.split("\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>

      <div className="mt-8 flex items-center space-x-4 text-gray-600">
        <button
          className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-200 transition-colors duration-200"
          onClick={handleReaction("like")}
        >
          {/* <span className="text-xl">👍</span> */}
          {postLiked ? <LikeSolid /> : <LikeTransparent />}
          <span className="font-medium">Like ({postDetail?.likes_count})</span>
        </button>
        <button
          className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-200 transition-colors duration-200"
          onClick={handleReaction("dislike")}
        >
          {/* <span className="text-xl">👎</span> */}
          {postDisliked ? <DislikeSolid /> : <DislikeTransparent />}
          <span className="font-medium">Dislike ({postDetail?.dislikes_count})</span>
        </button>
      </div>

      {/* <hr className="my-8 border-gray-200" /> */}

      <section id="comments">
        {/* <h2 className="text-2xl font-bold mb-6 text-gray-900">Comments</h2> */}
        {/* {comments?.length > 0 || true ? (
            <div className="space-y-6">
              {comments?.map((comment) => renderComment(comment))}
            </div>
          ) : (
            <p className="text-gray-500">
              No comments yet. Be the first to comment!
            </p>
          )} */}
        {comments?.length > 0 || true ? (
          <CommentBox postId={postId} comments={comments} />
        ) : (
          <p className="text-gray-500">
            No comments yet. Be the first to comment!
          </p>
        )}
      </section>
    </article>
  );
}

export default PostDetails;
