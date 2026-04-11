function nextStep(step) {
    document.getElementById('step' + step).style.display = 'none';
    document.getElementById('step' + (step + 1)).style.display = 'block';
}


document.querySelectorAll('.btn').forEach((btn , index)=>{
    btn.addEventListener('click',()=>{
nextStep(index + 1);
    })
})

