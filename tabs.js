"use strict";
const radios = document.querySelectorAll('input[name="tab"]');
const contents = document.querySelectorAll('.tab-content');

function showTab() {
    //Hide all
    contents.forEach(c => c.classList.remove('active'));

    //Find which radio is checked
    // first -> tab1, second -> tab2, etc.
    radios.forEach((radio, index) => {
        if (radio.checked) {
            contents[index].classList.add('active');
        }
    });
}

//Run on every change + once on load
radios.forEach(radio => radio.addEventListener('change', showTab));
showTab();