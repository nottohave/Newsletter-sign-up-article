# Frontend Mentor - Newsletter sign-up form with success message solution

Hi, I have completed the challenge [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). I would love to hear your feedback. Thank you.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./Screenshot%20News%201.png)
![](./Screenshot%20News%202.png)
![](./Screenshot%20News%203.png)


### Links

- Solution URL: [Solution Page](https://github.com/nottohave/Newsletter-sign-up-article)
- Live Site URL: [Live Site Page]()

## My process

### Built with

- Semantic HTML5 markup, CSS custom properties, Flexbox, Mobile-first workflow

### What I learned


```html
<form id="form">
    <label for="user input email address" id="form-label">Email Address</label>
    <div class="error-message">Valid Email Required</div>
    <input type="email" id="email" name="email" placeholder="email@company.com" >
    <span aria-live="polite" id="name-error"><span>
    <button type="button" id="btn-subscribe-mobile" class="btn-subscribe-mobile">Subscribe to monthly newsletter</button>
</form> 
```
```css
  .incorrect {
   background-color: var(---grey-);
   color: var(--red-);
   border: 2px solid var(--red-);
  }

  .error-message {color: var(--red-)}

```
```js
// get the user email from form.
    const formData = new FormData(document.getElementById('form'))

```

If you want more help with writing markdown, we'd recommend checking out [The Markdown Guide](https://www.markdownguide.org/) to learn more.

**Note: Delete this note and the content within this section and replace with your own learnings.**

### Continued development

- I think every areas has been touched. So I won't be coming back to this project.

### Useful resources

- [Example resource 1](https://www.example.com) - This helped me for XYZ reason. I really liked this pattern and will use it going forward.
- [Example resource 2](https://www.example.com) - This is an amazing article which helped me finally understand XYZ. I'd recommend it to anyone still learning this concept.


### AI Collaboration

Describe how you used AI tools (if any) during this project. This helps demonstrate your ability to work effectively with AI assistants.

- What tools did you use (e.g., ChatGPT, Claude, GitHub Copilot)?
- How did you use them (e.g., debugging, generating boilerplate, brainstorming solutions)?
- What worked well? What didn't?

- I use Google search for the solution. The AI reccomend me Stack Overflow. Then it gave it's solution. The AI solution is better than the stack overflow one since they're not 5 years ago. I assume the solution is recently. 

## Author

- Frontend Mentor - [@nottohave](https://www.frontendmentor.io/profile/nottohave)


## Acknowledgments

Frontend Mentor and others.

# Newsletter-sign-up-article
(git push --set-upstream origin main) fatal: The current branch main has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream origin main