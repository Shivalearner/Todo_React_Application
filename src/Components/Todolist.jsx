import Todoform from "./Todoform";
import Todoactivity from "./Todoactivity";
import { useState } from "react";
function Todolist() {
  const [activity, setactivity] = useState([
    {
      id: 1,
      activity: "Wake up at 6AM",
    },
    {
      id: 2,
      activity: "Have Healthy Breakfast",
    },
    {
      id: 3,
      activity: "Take a Shower",
    },
  ]);
  return (
    <>
      <div className="flex align-middle gap-5 flex-wrap">
        <Todoform activity={activity} setactivity={setactivity}/>
        <Todoactivity activity={activity} setactivity={setactivity} />
      </div>
    </>
  );
}
export default Todolist;
