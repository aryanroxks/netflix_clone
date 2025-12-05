const prev = document.querySelector('.fa-arrow-left');
const next = document.querySelector('.fa-arrow-right');
const moviePosters = document.querySelector('.movie-posters');
const scrollPixels = 210;
const allPosters = document.querySelectorAll('.number-of-poster');
const allInnerPosters = document.querySelectorAll('.inner-poster');
const posterDetails = document.querySelector('.poster-details');

allInnerPosters.forEach(poster => {
    poster.style.display = 'none';
});

prev.style.opacity = 0;
prev.addEventListener('click', () => {
    moviePosters.scrollBy({ left: -scrollPixels * 5, behavior: "smooth" })
    prev.style.opacity = 0;
    next.style.opacity = 1;
});

next.addEventListener('click', () => {
    moviePosters.scrollBy({ left: scrollPixels * 5, behavior: "smooth" })
    next.style.opacity = 0;
    prev.style.opacity = 1;
});




allPosters.forEach((poster, index) => {
    poster.addEventListener('click', () => {
        allInnerPosters.forEach(p => p.style.display = 'none');
        allInnerPosters[index].style.display = "flex";
        posterDetails.style.display = "flex";
    })
})
posterDetails.addEventListener('click', (e) => {
    if (e.target === posterDetails) {
        posterDetails.style.display = 'none';
    }
})





/************FREQUNTYLY ASKED QUESTIONS FUNCTIONALITY**************/



const faqbox = document.querySelectorAll('.faqbox');
const answer = document.querySelectorAll('.answer');
const icon=document.querySelectorAll('.fa-plus');
answer.forEach(a => {
    a.style.display = 'none';
});
 icon.forEach(i=>{
            i.style.transform = 'rotate(0deg)';
             i.style.transition = 'transform 0.3s ease';
        });

faqbox.forEach((f, index) => {
    f.addEventListener('click', () => {

        const isVisible = answer[index].style.display === 'flex';
       


        icon.forEach(i=>{
            i.style.transform='rotate(0deg)';
        })
        answer.forEach(a => {
            a.style.display = 'none';
        });
        
        answer[index].style.display = isVisible ? 'none' : 'flex';
        icon[index].style.transform=isVisible? 'rotate(0deg)' : 'rotate(45deg)';
    });
});