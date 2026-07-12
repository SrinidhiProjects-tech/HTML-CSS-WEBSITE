document.querySelector('.menu-toggle').addEventListener('click',()=>{
    document.querySelector('.nav-links').classListList.toggle('active');
})
document.getElementById('contactForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    alert("Thank you")
})