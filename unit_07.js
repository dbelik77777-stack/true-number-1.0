
   let random = Math.floor(Math.random()* 100)
console.log(random)
function t12() {
    let inp12 = document.querySelector(".inp-12")
    let out12 = document.querySelector(".out-12")
  if(random==inp12.value ){
out12.innerHTML = "правильно✅"
  }else if(random<=inp12.value){
    out12.innerHTML = "треба меньше↡"
  }else if(random>=inp12.value){
    out12.innerHTML = "треба більше↟"
  }


}

document.querySelector('.b-12').onclick = t12 