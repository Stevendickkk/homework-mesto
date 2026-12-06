const showInputError = (formEl, inputEl, errorMes, settings) => {
    const errorEl = formEl.querySelector(`#${inputEl.id}-error`);
    
    inputEl.classList.add(settings.inputErrorClass);

    errorEl.textContent = errorMes;
    errorEl.classList.add(settings.errorClass);
};

const hideInputError = (formEl, inputEl, settings) => {
    const errorEl = formEl.querySelector(`#${inputEl.id}-error`);
    
    inputEl.classList.remove(settings.inputErrorClass);

    errorEl.textContent = "";
    errorEl.classList.remove(settings.errorClass);
};

const checkInputValidity = (formEl, inputEl, settings) => {
    let message;

    if (!inputEl.validity.valid) {

         if (inputEl.validity.patternMismatch){
             message = inputEl.dataset.errorMessage;
         }else{
         message = inputEl.validationMessage;
    }
    showInputError(formEl,inputEl,message,settings);

    }else{
        hideInputError(formEl,inputEl,settings);
    }
}; 

const hasInvalidInput = (inputList) => {
    return inputList.some((inputEl) => !inputEl.validity.valid);
};

const disableSubmitButton = (buttonEl, settings) => {
    buttonEl.disabled = true;
    buttonEl.classList.add(settings.inactiveButtonClass);

};

const enableSubmitButton = (buttonEl, settings) => {
    buttonEl.disabled = false;
    buttonEl.classList.remove(settings.inactiveButtonClass);    
};

const toggleButtonState = (inputList, buttonEl, settings) => {
    if(hasInvalidInput(inputList)){
        disableSubmitButton(buttonEl,settings);
    }else{
        enableSubmitButton(buttonEl,settings);
    }
};

const setEventListeners = (formEl, settings) => {
    const fields = Array.from(formEl.querySelectorAll(settings.inputSelector));
    const submitButton = formEl.querySelector(settings.submitButtonSelector);

    fields.forEach(field => { 
        field.addEventListener('input', () => {
            checkInputValidity(formEl, field, settings);
            toggleButtonState(fields, submitButton, settings);
        });
    });
};

const clearValidation = (formEl, settings) => {
    const fields = Array.from(formEl.querySelectorAll(settings.inputSelector));
    const submitButton = formEl.querySelector(settings.submitButtonSelector);

    fields.forEach(field => {
        hideInputError(formEl, field, settings);
    });

    disableSubmitButton(submitButton, settings);
};

const enableValidation = (settings) => {
     const forms = document.querySelectorAll(settings.formSelector);

     forms.forEach(form => {
        setEventListeners(form,settings);
     })
};

export { enableValidation, clearValidation};