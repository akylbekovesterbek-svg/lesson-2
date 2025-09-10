let array = [];
let newArray = new Array()

console.log(array);
console.log(newArray);
//               0           1          2          3
// let users = [ "esterbek", "akjol ", "altynai", "kalyi"]

// users[2] = "akylai"
// users.push("daniel")
// users.push("aijan")
// users.pop()
// users.unshift("berdian")
// users.unshift("ainyra")
// users.shift()

// console.log(users);

// console.log(users[2] );

// console.log(users.length);

// tapshyrma

// let title = prompt("jemish jazynyz")
// let title1 = [ "alma", "banan",  "badran", " alcha" , "almurut", "ananas",]

// function good(){
//   if (title) {
//      if(confirm("  "  +  title + "koshuunu kaalaisyzby")){
// title1.push(title);
//      }else {
//         let tip = title1.pop();
//         console.log(tip);
//      }
//   }
  
//   } 
//    good()  

// console.log(title1);



// let box = prompt("jemish jazynyz")
// let booc = [ "alma", "banan",  "badran", " alcha" , "almurut", "ananas",]

// function maus(){
//   if (box) {
//      if(confirm("  "  +  box + "koshuunu kaalaisyzby")){
// booc.unshift(box);
//      }else {
//         let but = booc.shift();
//         console.log(but);
//      }
//   }
      
     
//   } 
//    maus()  

// console.log(booc);


let box = prompt("jemish jazynyz")
let booc = [ "alma", "banan",  "badran", " alcha" , "almurut", "ananas",]
 let bal= [ "alma", "banan",  "badran", " alcha" , "almurut", "ananas",]
function hous(){
  if (box) {
     if(confirm("  "  +  box +  "   koshuunu kaalaisyzby")){
booc.unshift(box);
bal.push(box);
     }else {
        let but = booc.shift();
        let bit = bal.pop();
        console.log(but);
        console.log(bit);
     }
  }
  
     
  } 
   hous()  

console.log(booc);
console.log(bal);
















