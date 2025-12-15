// let btn1 = document.getElementById("btn1");
// let btn2 = document.getElementById("btn2");
// let btn3 = document.getElementById("btn3");
// let container = document.getElementById("container");
// btn1.onclick=()=> {
//     document.body.style.backgroundColor = "red";
//     btn2.remove();
// }
// btn3.onclick=()=> {
//     // container.style.display="none";
//     container.style.opacity=0;
// }


let btn = document.getElementById("btn");
btn.addEventListener("click",async ()=> {
    let res = await fetch("http://localhost:3000/Data")
    try{
        if(!res.ok) {
            throw new Error("Something went wrong");
        }
        let data = await res.json();
        showData(data);
    }catch {
        console.log(error.message);
    }
})

function showData(data) {
    let container= document.getElementById("datacontainer");
    data.forEach(obj => {
        let item = document.createElement("div");
        item.className = "card";
        item.innerHTML=`<h3>ID : ${obj.id}</h3>
        <p>Title : ${obj.title}</p>
        <img src= ${obj.image} width=100px height=150px></img>
        <p>Price : ${obj.price}</p>
        <button class='btnR'>remove</button>`

        let btn = item.querySelector(".btnR");
        btn.addEventListener("click", ()=> {
            item.remove();
        })

        // let button = document.createElement("button");
        // button.innerText="remove";
        // button.addEventListener("click" ,()=> {
        //     item.remove();
        // })
        // item.appendChild(button)
        container.appendChild(item)
    })
}
