//video 1 
//Async JavaScript is code that we can start now and finish later
//javacript can run one statement at a time

//console.log(1);
//console.log(2);

//setTimeout(() => {
 //  console.log('callback function fired');
//},2000); -- we are waiting 2 seconds before the callback function is fired

//console.log(3);
//console.log(4);
//it consoles: 1,2,3,4 then wait 2 seconds to fire the calleback function

//video 2 
//HTTP Requests: to get data from another server 
//
const request = new XMLHttpRequest();
request.addEventListener('readystatechange', () => {
console.log(request, request.readyState);
});

request.open('GET','https://jsonplaceholder.typicode.com/todos/');
request.send();