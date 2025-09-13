import NavBar from "../components/NavBar";
import NeetCodeTracker from "../components/NeetCodeTracker";

const NeetCodePage = () => {
  return (
    <div className="min-h-screen bg-[#fcf5ea]">
      <NavBar />
      <main className="pt-24">
        <NeetCodeTracker />
      </main>
    </div>
  );
};

export default NeetCodePage;

