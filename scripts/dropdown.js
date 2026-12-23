const dd = document.getElementById('dropdown');
const ddTop = document.getElementById('dropdown-top');

ddTop.addEventListener('click', e => {
    e.stopPropagation();
    dd.classList.add('open');
});

document.addEventListener('click', e => {
    if (!dd.contains(e.target)) 
        dd.classList.remove('open');
});