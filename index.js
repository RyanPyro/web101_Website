/*** Dark Mode ***
  
  Purpose:
  - Use this starter code to add a dark mode feature to your website.

  When To Modify:
  - [ ] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

// Step 1: Select the theme button
const themeButton = document.getElementById('theme-button');
// Step 2: Write the callback function
let count = 1;
const toggleDarkMode = () => {
    count += 1;
    const body =  document.body;
    if(count % 2 === 0){
        body.classList.add('dark-mode');
    } else{
        body.classList.remove('dark-mode');
    }
}
// Step 3: Register a 'click' event listener for the theme button,
//             and tell it to use toggleDarkMode as its callback function
themeButton.addEventListener('click', toggleDarkMode);

/*** Form Handling [PLACEHOLDER] [ADDED IN UNIT 6] ***/
const form = document.getElementById('rsvp-form');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const stateName = document.getElementById('sName');
const participants = document.getElementById('rsvp-participants');
const rsvpCounter = document.getElementById('RSVP-Counter');
let counter = 3;
 rsvpCounter.textContent = `♟️ ${counter} people have joined! `;
const addParticipant = (person) => {

    const fname = person.firstName;
    const lname = person.lastName;
    const sname = person.homeState;
    // this is to make the new section
    let paragraph = document.createElement('p');
    paragraph.textContent = `🎟️ ${fname} ${lname} from ${sname} has RSVP'd.`;
    participants.appendChild(paragraph);
    counter++;
    rsvpCounter.textContent = `♟️ ${counter} people have joined! `;
}


/*** Form Validation ***
  
  Purpose:
  - Prevents invalid form submissions from being added to the list of participants.

  When To Modify:
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// Step 2: Write the callback function
const validateForm = (event) => {
    event.preventDefault();
  let containsErrors = false;
  var rsvpInputs = document.getElementById("rsvp-form").elements;

   const person = {
            firstName: rsvpInputs[0].value.trim(),
            lastName: rsvpInputs[1].value.trim(),
            homeState: rsvpInputs[2].value.trim(),
            email: rsvpInputs[3].value.trim(),

        };
  // TODO: Loop through all inputs except the last one
    for (let i = 0; i < rsvpInputs.length - 1; i++ ){
        // TODO: Inside loop, validate the value of each input
        if(rsvpInputs[i].value.trim().length < 2){
            containsErrors = true;
            rsvpInputs[i].classList.add('error');
        } else{
            rsvpInputs[i].classList.remove('error');
            
        } 
    }
    if (!containsErrors) {
        console.log("Valid RSVP!");
    }
  const email = document.getElementById('fullEmail');
  if(!(email.value.includes('@'))){
        containsErrors = true;
        email.classList.add('error');
  } else{
        email.classList.remove('error');
  }

  // TODO: If no errors, call addParticipant() and clear fields
     if( containsErrors === false){
                addParticipant(person);
                toggleModal(person);
            for (let i = 0; i < rsvpInputs.length; i++) {
                rsvpInputs[i].value = "";
            }
     }
}

// Step 3: Replace the form button's event listener with a new one that calls validateForm()
form.addEventListener('submit', validateForm);

/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/
/*** Modal ***
  
  Purpose:
  - Use this starter code to add a pop-up modal to your website.

  When To Modify:
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Project 9 (STRETCH FEATURE)
  - [ ] Any time after
***/
//The variable controls the animation's activation
let animationOn = true;

const toggleModal = (person) => {
    const modal = document.getElementById('success-modal');
    const modalContent = document.getElementById('modal-text');
    
    // TODO: Update modal display to flex
    modal.style.display = 'flex';

    // TODO: Update modal text to personalized message
    modalContent.textContent = `Status: accepted☑️! \nThank's for RSVPing ${person.firstName}! \nWe can't wait to see you at the event!`;
    // This code clears the modal when a person clicks it
    const modalClearButton = document.getElementById('modal-clear-button');
    const clearDisplay = () =>{
        modal.style.display = 'none';
    };
    modalClearButton.addEventListener('click', clearDisplay);
    /* The animation activates automatically
    * but the reduce motion button toggles 
    * whether it is true or false
    */
    let intervalId;
    if(animationOn){
        intervalId = setInterval(animateImage, 500);
    } 
    // Set modal timeout to 5 seconds
    setTimeout(() => {
        modal.style.display = 'none';
        if(animationOn){clearInterval(intervalId)};
        }, 5000); 
    
    
}
// TODO: animation variables and animateImage() function
let rotateFactor = 0;
const modalImage = document.getElementById('modal-image');

const animateImage = () => {
    
    if(rotateFactor=== 0){
        rotateFactor = -10;
    } else{
        rotateFactor = 0;
    }
    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
};
const motionToggleButton = document.getElementById('motionToggle');
/* I reused the same counter plus function method 
* that I used for my toggle dark mode function
*/
let motionCount = 1;
const reduceMotion = () => {
    // the button click first makes it even preventing the animation
    motionCount += 1;
    console.log('Toggle animation clicked, motioncount: ' + motionCount);
    //checks whether counter is even or odd
    if(motionCount % 2 === 0 ){
        animationOn = false;
    } else{
        animationOn = true;
    }
}

motionToggleButton.addEventListener('click', reduceMotion);
