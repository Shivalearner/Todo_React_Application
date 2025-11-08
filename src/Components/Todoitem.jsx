function Todoitem(props) {
    const activityArr=props.activityArr
    const setactivity=props.setactivity
    // Delete Function
    function handleDelete(idDel){
        // filter objects based on condition filtered by filter()
        const newArr=activityArr.filter(function(data){
            if(data.id===idDel){
                return false
            }else{
                return true
            }
        }) 
        setactivity(newArr)
    }
  return (
    <>
      <div className="flex justify-between">
        <p>
          {props.index + 1}.{props.activity}
        </p>
        <button className="text-red-500" onClick={()=>handleDelete(props.id)}>Delete</button>
      </div>
    </>
  );
}
export default Todoitem;
