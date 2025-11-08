import Todoitem from "./Todoitem";
function Todoactivity(props) {
  const activity=props.activity
  const setactivity=props.setactivity
  return (
    <>
      {/* Todo Activity */}
      <div className="bg-[#BDB4DA] p-2 mt-2 flex-grow border  rounded-md">
        <h1 className="text-2xl font-medium mb-2">Today's Activity</h1>
        {activity.length === 0 ? <p>You did't add Anything</p> : ""}
        {activity.map(function (item, index) {
          return (
            <Todoitem
              key={index}
              id={item.id}
              activity={item.activity}
              index={index}
              activityArr={activity}
              setactivity={setactivity}
            />
          );
        })}
      </div>
    </>
  );
}
export default Todoactivity;
