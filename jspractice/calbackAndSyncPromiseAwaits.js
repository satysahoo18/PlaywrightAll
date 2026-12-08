// javascript is asyncronous
console.log('i am 1')
setTimeout(()=>console.log('i am 2'),2000)
console.log('i am 3')

// To resolve this we have callback option old way to handle synchronizatiion

function fetchData (callback){
    setTimeout(()=>{console.log("fetching Data");
    const data = "Satya";
    callback(data)},2000)
    
}

function processData(data){
    console.log("processing Data:"+data)
}
function modifyData(data){
    console.log("modifying Data:"+data)
}

fetchData(processData)
fetchData(modifyData)


// Promise states resolve,pending,rejected
function fetchData1 (){
    return new Promise((resolve)=>{
        setTimeout(()=>{console.log("fetching Data 1");
         const data = "Satya1";
         resolve(data)
        //reject(console.log("rejected") // need reject to be passed
        },2000)
    })
    
    
}





fetchData1().then((data)=>console.log("processing : ", data));  // or we can use await 


// need async fuction to use await
const data = await fetchData1();
console.log("processing : ", data)
