const space =  document.getElementById('space')
  setInterval(function(){
    let date = new Date();
    space.innerHTML = date.toLocaleTimeString();
  },1000)