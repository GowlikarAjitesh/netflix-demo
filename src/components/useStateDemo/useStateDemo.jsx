import { useState } from "react";

export default function UseStateDemo() {
    // let userDetails = {
    //     name: "Ajitesh",
    //     age: 24,
    //     occupation: "Developer"
    // };
    // let [name, age, occupation] = userDetails;
    // console.log(name, age, occupation);
    let [val, setVal] = useState(100);
    val =  val + 20;
    console.log(val);
    setVal(val);
    console.log(val);
    // const arr = [1, 2, 3, 4, 5];
    // setTimeout(()=>{
    //     arr.push(6);
    //     console.log(arr);
    // }, 2000);
  return(
    <div>
        <h1>use State DEMO</h1>
        {/* {arr.map((item, index)=>(
            <h2 key={item}>{item}</h2>
        ))} */}
        {/* <h2>Array elements = {arr}</h2> */}
    </div>

  )
}