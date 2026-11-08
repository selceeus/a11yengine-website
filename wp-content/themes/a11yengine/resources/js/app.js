import 'basecoat-css/all';

const hero = document.querySelector('body:not(.wp-admin) .entry-content > .a11y-beta-hero');
const header = hero?.previousElementSibling;

if (header?.matches('.wp-block-a11yengine-header')) {
    const updateHeaderHeight = () => {
        hero.style.setProperty('--a11y-beta-header-height', `${header.getBoundingClientRect().height}px`);
    };

    updateHeaderHeight();
    hero.classList.add('a11y-beta-hero--with-header');
    new ResizeObserver(updateHeaderHeight).observe(header, { box: 'border-box' });
}

window.addEventListener('load', function () {
    let mainNavigation = document.getElementById('primary-navigation')
    let mainNavigationToggle = document.getElementById('primary-menu-toggle')

    if(mainNavigation && mainNavigationToggle) {
        mainNavigationToggle.addEventListener('click', function (e) {
            e.preventDefault()
            mainNavigation.classList.toggle('hidden')
        })
    }
})

console.log('App loaded');
