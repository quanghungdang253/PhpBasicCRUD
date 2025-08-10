

// let btnShowData = document.getElementById("showData");

// btnShowData.addEventListener('click', () => {
//     let boxResult = document.getElementById("boxResult");
//     fetch('bai1.php')
//      .then((res) => {
//           return res.json();
//      })
//      .then((data) => {
//         data.forEach(element => {
//             let fullname = document.createElement('h2'); 
//             fullname.className = "fullname";
//             fullname.textContent += element.fullname;
//             let age = document.createElement('h2');
//               age.className = "age";
//               age.textContent += element.age;
//             let btnDel = document.createElement('button');
//             btnDel.className = "btnDel";
//             btnDel.textContent = "Xóa ";
//             btnDel.onclick = function(){
//                     fetch('bai1.php', {
//                         method: "DELETE",
//                         headers: {
//                             'Content-Type': 'application/json'
//                         },
//                         body: JSON.stringify({
//                             "id": element.id
//                         })
//                     })
//                     .then(res => res.json())
//                     .then(res => {
//                       fullname.remove();
//                   age.remove();
//                      btnDel.remove();
//                     })
//             }
//               boxResult.appendChild(fullname);
//               boxResult.appendChild(age);
//               boxResult.appendChild(btnDel);
            
//         });
   

//      })
  
// })


// let btnAddUser = document.getElementById('btnAddUser');

// btnAddUser.addEventListener('click', (e) => {
//     e.preventDefault();
//     let fullname = document.getElementById("fullname").value;

 

//     let age = document.getElementById("age").value;

      
//     fetch('bai1.php', {
//             method: "POST",
            
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 "fullname": fullname,
//                 "age": age
//             })
//     })
//     .then(res =>    res.json())
//     .then(data => {
//         console.log("Xóa thành công " + data);
      
//     })
//     .catch((error) => {
//         console.log("dữ liệu gửi thất bại " + error);
//     })
// })














let btnSubmit = document.getElementById("btnSubmit");
let btnShowValue = document.getElementById("btn");
let listUsers = document.getElementById("listUser");
let btnAdd = document.getElementById("addUser");


btnAdd.addEventListener("click", () => {
        let fullname = document.getElementById("fullname").value;
        let age = document.getElementById("age").value;

        fetch("bai1.php", {
            method:"POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({

                'fullname': fullname,
                'age': age
            })
        })
        .then((res) => {
                 return res.json();
        })
        .then((data) => {
            console.log("Thêm dữ liệu thành công "+data);
        })
        .catch((error) => {
            console.log("Lỗi khi thêm dữ liệu "+error);
        })
})

btnShowValue.addEventListener('click', () => {
        fetch("bai1.php")
            .then(res => {
            // thực hiện lấy dữ liệu về và chuyển sang đối tượng 
                 return res.json();
            })
            .then((data) => {
                data.forEach(element => {

                        let btnDel = document.createElement("button");
                        btnDel.textContent = "Xóa";
                        btnDel.className = "btnDel";

                        let btnUpdate = document.createElement('button');
                        btnUpdate.textContent = "Update";
                        btnUpdate.className = "btnUpdate";



                       let createName = document.createElement('h2');
                       createName.textContent = element.fullname;
                       createName.className = "fullname";

                       let createAge = document.createElement("h2");
                       createAge.textContent = element.age;

                       createAge.className = "age";

                       listUsers.appendChild(createName);
                       listUsers.appendChild(createAge);
                       listUsers.appendChild(btnDel);
                       listUsers.appendChild(btnUpdate);

                     btnUpdate.addEventListener('click', () => {
                         let newFullname = prompt("Nhập tên mới:", element.fullname);
    let newAge = prompt("Nhập tuổi mới:", element.age);
                            fetch("bai1.php", {
                                method: "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                'fullname': newFullname,
                                 'age': newAge,
                                'id': element.id
        })
                            })
                            .then((res) => {
                                return res.json();
                            })
                            .then((data) => {
                                console.log("Dữ liệu cập nhật thành công"+ data);
                            })
                            .catch((error) => {
                                console.log("Lỗi khi cập nhật dữ liệu "+ error);
                            })
                     })


                       btnDel.onclick = function(){
                             fetch("bai1.php", {
                                 method: "DELETE",
                                 headers: {
                                    "Content-Type": "application/json"
                                 },
                                 body: JSON.stringify({
                                        "id": element.id
                                 })
                             })
                             .then((res) => {
                                        return res.json();
                             })
                             .then((data) => {
                                  location.reload();

                                  console.log("dữ liệu sau khi xóa là "+ data);
                             })
                             .catch((error) => {
                                 console.log("Lỗi khi xóa dữ liệu "+ error);
                             })
                       }
                });
            })
            .catch((error) => {
                    console.log("error get data "  + error);
            })
})