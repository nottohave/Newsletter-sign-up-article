const form = document.getElementById("form");
const header_img = document.querySelector(".header-img");
const article_content = document.querySelector(".article-content");
const dismiss_message = document.querySelector("#leave-message");
const form_success = document.querySelector(".form-success");
const emailInput = document.querySelector("#email");
const error_message = document.querySelector(".error-message");
const btn_subscribe_mobile = document.querySelector(".btn-subscribe-mobile");

form_success.style.display = 'none';
error_message.style.display = 'none';


dismiss_message.addEventListener("click", ()=> {
    header_img.style.display = 'flex';
    article_content.style.display = 'flex';
    form_success.style.display = 'none';
    window.location.reload();
})

function regexValidate (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const string = emailRegex.test(email.trim());
    return string
}

const handleSummit = (e) => {
    e.preventDefault(e);
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const data_value = data.email

    console.log(regexValidate(data_value))
    if (regexValidate(data_value)) {
        form_success.style.display = 'flex';
        console.log("Valid Email");
        header_img.style.display = "none";
        article_content.style.display = "none";
        
    } else {
        console.log("Invalid email");
        form_success.style.display = 'none';
        emailInput.classList.add('incorrect');
        error_message.style.display = 'block';
    }

}


const handleClick = (e) => {
    e.preventDefault(e);
    console.log(e.target)
    // const formData = new FormData($('#email'));
    const formData = new FormData(document.getElementById('form'))
        console.log(formData)

    const data = Object.fromEntries(formData);

    const data_value = data.email

    console.log(regexValidate(data_value))
    if (data_value === '') {
        form_success.style.display = 'none';
        emailInput.classList.add('incorrect');
        error_message.style.display = 'block';

    } else if (regexValidate(data_value)) {
        form_success.style.display = 'flex'
        header_img.style.display = "none";
        article_content.style.display = "none";
        
    } else {
        form_success.style.display = 'none';
        emailInput.classList.add('incorrect');
        error_message.style.display = 'block';
    }

}


btn_subscribe_mobile.addEventListener("click", handleClick)

form.addEventListener("submit", handleSummit);
