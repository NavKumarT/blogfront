import NavBar from "../components/NavBar";
import PostDetails from "../components/PostDetails";

const PostDetailsPage = () => {
  return (
    <div className="app-container min-h-screen">
      <NavBar />
      <main className="container mx-auto max-w-4xl pt-24 pb-8 px-4">
        <div className="animate-fade-in">
          <PostDetails />
        </div>
      </main>
    </div>
  );
};  

export default PostDetailsPage;   