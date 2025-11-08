import { useLocation } from "react-router-dom";
import Header from "../Components/Header";
import Card from "../Components/Card";
import Todolist from "../Components/Todolist";

function Landing() {
  const data = useLocation();
  const username = data?.state?.user; // Safe access ✅

  return (
    <div className="bg-black p-16 min-h-screen">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        
        {/* Header */}
        <Header username={username} />

        {/* Cards */}
        <div className="flex justify-between mt-5 flex-wrap gap-5">
          <Card bgcolor="#8272da" title={24} subtitle="Cuddalore" />
          <Card bgcolor="#fd6663" title="06:00 PM" subtitle="Monday" />
          <Card bgcolor="#fca201" title="Built Using" subtitle="React" />
        </div>

        {/* Todo List */}
        <Todolist />
      </div>
    </div>
  );
}

export default Landing;
