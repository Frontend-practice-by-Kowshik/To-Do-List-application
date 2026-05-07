let arr=[
    "i want to eat breakfast @ 8am",
    "i want to write notes @ 9am",
    "i want to meet balayya @ 4pm"
];

function display(){
    let trs="";
    for(let i in arr){
        trs+=`
            <tr>
                <td>${arr[i]}</td>
                <td><button onclick="deleteTask(${i});" class="btn">Delete</button></td>
                <td><button onclick="editTask(${i});">Edit</button></td>
            </tr>
        `
    }
    let table=`
        <table border="1px" class="tab">
           ${trs}
        </table>
    `
    // console.log(table);
    document.getElementById("ref").innerHTML=table;
}
display();

function deleteTask(index){
    let res=confirm("Want to delete?");
    if(res==false){ return; }
    arr.splice(index,1);
    display();
}

function addTask(e){
    e.preventDefault();
    let textBox=document.getElementById("textBox");
    let enteredTask=textBox.value;
    //validate
    if(enteredTask.trim()==""){
        alert("Please enter task");
        return;
    }
    arr.push(enteredTask);
    display();
    textBox.value="";
}

function editTask(index){
    let enteredTask=prompt("Enter the task");
    if(enteredTask.trim()==""){
        alert("Please enter task");
        return;
    }
    let res=confirm("Want to update?");
    if(res==false) return;
    arr[index]=enteredTask;
    display();
}