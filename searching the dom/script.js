 console.log("hy this is my searching dom")

   // document.getElementsByClassName method 
   // let boxes = document.getElementsByClassName("box")
   // console.log(boxes)
   // boxes[2].style.backgroundColor ="red"
    
   // id method how to target a particular id in the java script method
   //document.getElementById("redbox").style.backgroundColor = "red"

   // selector methods
   // document.querySelector(".box").style.backgroundColor= "green";// this selector does not all element are color are green this selector are first  check which selector are match than which selector are match than they are those selector provide  green color
   
     //query selectorAll method
    console.log(document.querySelectorAll(".box")) 
    document.querySelectorAll(".box").forEach(e =>{
    e.style.backgroundColor= "green"
    })

