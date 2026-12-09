const form = document.querySelector('.feedback-form');
const STORAGE_KEY = 'feedback-form-state';

const formState = {
  email: '',
  message: '',
};

const savedFormState = localStorage.getItem(STORAGE_KEY);

if (savedFormState) {
  const parsedFormState = JSON.parse(savedFormState);

  formState.email = parsedFormState.email || '';
  formState.message = parsedFormState.message || '';

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

form.addEventListener('input', event => {
  const fieldName = event.target.name;

  if (fieldName !== 'email' && fieldName !== 'message') {
    return;
  }

  formState[fieldName] = event.target.value.trim();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  formState.email = form.elements.email.value.trim();
  formState.message = form.elements.message.value.trim();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formState });

  localStorage.removeItem(STORAGE_KEY);

  formState.email = '';
  formState.message = '';

  form.reset();
});
